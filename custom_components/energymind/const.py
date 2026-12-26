"""Constants and the data model of EnergyMind."""

from __future__ import annotations

from typing import Any

DOMAIN = "energymind"
VERSION = "0.3.0"
PLATFORMS = ["sensor"]

STORAGE_KEY = DOMAIN
STORAGE_VERSION = 1

KIND_GRID = "grid"
KIND_SOLAR = "solar"
KIND_GAS = "gas"
KIND_WATER = "water"
KINDS = [KIND_GRID, KIND_SOLAR, KIND_GAS, KIND_WATER]

SOURCES = "sources"
PHASES = "phases"
DEVICES = "devices"
COLLECTIONS = [SOURCES, PHASES, DEVICES]

# A meter. Several of one kind are added up (e.g. a day and a night register, two inverters).
DEFAULT_SOURCE: dict[str, Any] = {
    "id": "",
    "kind": KIND_GRID,
    "name": "",
    "icon": "",
    "power_entity": None,  # W (grid, solar) or a flow such as L/min (gas, water)
    "power_inverted": False,  # grid: the sensor is negative while importing
    "export_power_entity": None,  # grid: separate sensor; without it a negative power is export
    "energy_entity": None,  # kWh or m³, ever increasing
    "export_energy_entity": None,
    "price": None,  # per kWh or m³
    "price_entity": None,
    "export_price": None,
    "export_price_entity": None,
}

DEFAULT_PHASE: dict[str, Any] = {
    "id": "",
    "name": "",
    "power_entity": None,
    "current_entity": None,
    "voltage_entity": None,
    "energy_entity": None,
}

DEFAULT_DEVICE: dict[str, Any] = {
    "id": "",
    "name": "",
    "icon": "",
    "power_entity": None,
    "energy_entity": None,
    "parent_id": None,  # measured behind another device: not counted twice
}

DEFAULTS: dict[str, dict[str, Any]] = {
    SOURCES: DEFAULT_SOURCE,
    PHASES: DEFAULT_PHASE,
    DEVICES: DEFAULT_DEVICE,
}

RANGES = ["now", "day", "month"]

DEFAULT_SETTINGS: dict[str, Any] = {
    "fuse_a": None,  # main fuse per phase
    "month_peak_entity": None,  # e.g. the P1 meter's own monthly peak
    "peak_min_w": 2500,  # a month counts for at least this much in the capacity tariff
    "capacity_price_kw_year": None,  # capacity tariff: price per kW of the monthly peak, per year
    "default_range": "day",  # what the charts show when the panel opens
}
