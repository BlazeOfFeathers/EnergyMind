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

from .const import DEVICES, DOMAIN, KIND_GRID, KIND_SOLAR, SOURCES
from .peak import PeakTracker
from .store import EnergyMindStore

_LOGGER = logging.getLogger(__name__)
INTERVAL = timedelta(seconds=10)


def month_of(ts: float) -> str:
    return dt_util.as_local(dt_util.utc_from_timestamp(ts)).strftime("%Y-%m")


class EnergyMindCoordinator(DataUpdateCoordinator[dict[str, Any]]):
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: EnergyMindStore) -> None:
        super().__init__(hass, _LOGGER, config_entry=entry, name=DOMAIN, update_interval=INTERVAL)
        self.store = store
        self.peak = PeakTracker(month_of)
        self.peak.restore(store.peak)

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
        }

    @callback
    def subscribe(self, send: Callable[[dict[str, Any]], None]) -> Callable[[], None]:
        return self.async_add_listener(lambda: send(self.data))
