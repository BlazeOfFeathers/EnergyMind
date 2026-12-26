"""Reads the linked power sensors every few seconds and follows the quarter-hour peak."""

from __future__ import annotations

import logging
import math
from collections.abc import Callable
from datetime import timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import ATTR_UNIT_OF_MEASUREMENT, UnitOfPower
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util
from homeassistant.util.unit_conversion import PowerConverter

from .advice import Advisor
from .const import DEVICES, DOMAIN, KIND_GRID, KIND_SOLAR, SOURCES
from .notifier import async_send, suggestion_message
from .peak import PeakTracker
from .store import EnergyMindStore

_LOGGER = logging.getLogger(__name__)
INTERVAL = timedelta(seconds=10)


def month_of(ts: float) -> str:
    return dt_util.as_local(dt_util.utc_from_timestamp(ts)).strftime("%Y-%m")


def price_scale(unit: str | None) -> float:
    """Factor that turns a price in this unit into a price per kWh (the panel does the same)."""
    text = (unit or "").lower().replace(" ", "")
    per = 0.001 if text.endswith("/mwh") else 1.0
    cents = text.split("/")[0] in ("ct", "cent", "cents", "eurocent", "c", "p", "pence", "øre", "öre")
    return per * 0.01 if cents else per


class EnergyMindCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: EnergyMindStore) -> None:
        super().__init__(hass, _LOGGER, config_entry=entry, name=DOMAIN, update_interval=INTERVAL)
        self.store = store
        self.peak = PeakTracker(month_of)
        self.peak.restore(store.peak)
        self.advisor = Advisor()
        self.advisor.restore(store.advice)

    def power_w(self, entity_id: str | None) -> float | None:
        """A sensor's power in watts, whatever its unit; None when unknown."""
        state = self.hass.states.get(entity_id) if entity_id else None
        if state is None:
            return None
        try:
            value = float(state.state)
            unit = state.attributes.get(ATTR_UNIT_OF_MEASUREMENT) or UnitOfPower.WATT
            value = PowerConverter.convert(value, unit, UnitOfPower.WATT)
        except (ValueError, HomeAssistantError):
            return None
        return value if math.isfinite(value) else None

    def _grid(self) -> tuple[float | None, float]:
        """Import (None when no grid sensor answers) and export in watts."""
        total_import: float | None = None
        total_export = 0.0
        for source in self.store.items[SOURCES]:
            if source["kind"] != KIND_GRID:
                continue
            power = self.power_w(source["power_entity"])
            if power is None:
                continue
            if source["power_inverted"]:
                power = -power
            total_import = (total_import or 0.0) + max(0.0, power)
            if source["export_power_entity"]:
                total_export += abs(self.power_w(source["export_power_entity"]) or 0.0)
            else:
                total_export += max(0.0, -power)
        return total_import, total_export

    def _measured(self) -> float:
        """Power of the devices, leaving out those measured behind another device."""
        return sum(self.power_w(d["power_entity"]) or 0.0 for d in self.store.items[DEVICES] if not d["parent_id"])

    def price_now(self) -> float | None:
        """What a kWh from the grid costs now, in the currency of Home Assistant."""
        for source in self.store.items[SOURCES]:
            if source["kind"] != KIND_GRID:
                continue
            if not source["price_entity"]:
                if source["price"] is not None:
                    return float(source["price"])
                continue
            state = self.hass.states.get(source["price_entity"])
            try:
                value = float(state.state) if state else math.nan
            except ValueError:
                continue
            if math.isfinite(value):
                return value * price_scale(state.attributes.get(ATTR_UNIT_OF_MEASUREMENT))
        return None

    def _advise(self, now: float, grid_import: float | None, grid_export: float) -> None:
        settings = self.store.settings
        if settings["surplus_entity"]:
            surplus = self.power_w(settings["surplus_entity"])
        else:
            surplus = None if grid_import is None else grid_export
        devices = self.store.items[DEVICES]
        before = self.advisor.to_dict()
        suggestions = self.advisor.update(
            now,
            dt_util.as_local(dt_util.utc_from_timestamp(now)),
            devices,
            settings,
            {d["id"]: self.power_w(d["power_entity"]) for d in devices if d["advice"]},
            surplus,
            grid_import,
            self.price_now(),
            max(float(settings["peak_min_w"] or 0), self.peak.month_w(now)),
            self.store.people,
        )
        self.store.advice = self.advisor.to_dict()
        if self.store.advice != before:
            self.store.schedule_save()
        for suggestion in suggestions:
            for user_id in suggestion.users:
                person = self.store.person(user_id)
                message = suggestion_message(self.hass, person, suggestion)
                # Not awaited: a slow phone must not hold up the measurements.
                self.config_entry.async_create_background_task(
                    self.hass, async_send(self.hass, user_id, person, message), "energymind_notify"
                )

    async def _async_update_data(self) -> dict[str, Any]:
        now = dt_util.utcnow().timestamp()
        grid_import, grid_export = self._grid()
        solar = sum(
            max(0.0, self.power_w(s["power_entity"]) or 0.0)
            for s in self.store.items[SOURCES]
            if s["kind"] == KIND_SOLAR
        )
        house = None if grid_import is None else max(0.0, grid_import - grid_export + solar)

        closed = self.peak.update(now, grid_import)
        reported = self.power_w(self.store.settings["month_peak_entity"])
        if reported and reported != self.peak.month_w(now):
            month = self.peak.months.get(month_of(now)) or {}
            # The meter's own value is the one on the bill; keep our time only if it is the same peak.
            same = abs(float(month.get("w") or 0.0) - reported) < 50
            self.peak.months[month_of(now)] = {"w": round(reported, 1), "ts": month.get("ts") if same else None}
            closed = True
        self.store.peak = self.peak.to_dict()
        if closed:
            self.store.schedule_save()

        self._advise(now, grid_import, grid_export)

        average, projected = self.peak.average_w(now), self.peak.projected_w(now)
        return {
            "has_grid": grid_import is not None,
            "house_w": house,
            "unmeasured_w": None if house is None else max(0.0, house - self._measured()),
            "quarter_w": average if grid_import is not None else None,
            "projected_w": projected if grid_import is not None else None,
            "quarter_start": self.peak.start_ts,
            "month": month_of(now),
            "month_peak_w": self.peak.month_w(now) or None,
            "months": self.peak.months,
            "advice": self.advisor.status,
        }

    @callback
    def subscribe(self, send: Callable[[dict[str, Any]], None]) -> Callable[[], None]:
        return self.async_add_listener(lambda: send(self.data))
