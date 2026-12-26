"""Sensors EnergyMind adds, for your own dashboards and automations."""

from __future__ import annotations

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import UnitOfPower
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN
from .coordinator import EnergyMindCoordinator

SENSORS = {
    "house_power": "house_w",
    "unmeasured_power": "unmeasured_w",
    "quarter_average": "quarter_w",
    "quarter_projected": "projected_w",
    "month_peak": "month_peak_w",
}


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    coordinator: EnergyMindCoordinator = hass.data[DOMAIN]["coordinator"]
    async_add_entities(EnergyMindSensor(coordinator, key, field) for key, field in SENSORS.items())


class EnergyMindSensor(CoordinatorEntity[EnergyMindCoordinator], SensorEntity):
    _attr_has_entity_name = True

    def __init__(self, coordinator: EnergyMindCoordinator, key: str, field: str) -> None:
        super().__init__(coordinator)
        self._field = field
        self.entity_description = SensorEntityDescription(
            key=key,
            translation_key=key,
            device_class=SensorDeviceClass.POWER,
            state_class=SensorStateClass.MEASUREMENT,
            native_unit_of_measurement=UnitOfPower.WATT,
            suggested_display_precision=0,
        )
        self._attr_unique_id = f"{DOMAIN}_{key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, DOMAIN)}, name="EnergyMind", entry_type=DeviceEntryType.SERVICE
        )

    @property
    def native_value(self) -> float | None:
        value = self.coordinator.data[self._field]
        return None if value is None else round(value, 1)
