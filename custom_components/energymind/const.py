"""Constants and the data model of EnergyMind."""

from __future__ import annotations

from typing import Any

DOMAIN = "energymind"
VERSION = "0.12.0"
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
    "advice": False,  # follow it, so users can hear when it is a good moment to start it
    "advice_power_w": 2000,  # what it takes while heating
    "advice_every_days": 1,  # stay quiet this many days after it ran
}

DEFAULTS: dict[str, dict[str, Any]] = {
    SOURCES: DEFAULT_SOURCE,
    PHASES: DEFAULT_PHASE,
    DEVICES: DEFAULT_DEVICE,
}

RANGES = ["day", "month"]
WIDTHS = ["third", "half", "two_thirds", "full"]

# The cards of the overview, in their usual order.
CARDS = [
    "flow", "live", "tips", "period", "electricity", "solar", "gas", "water", "costs", "devices", "peak", "phases",
]

DEFAULT_SETTINGS: dict[str, Any] = {
    "fuse_a": None,  # main fuse per phase
    "month_peak_entity": None,  # e.g. the P1 meter's own monthly peak
    "peak_min_w": 2500,  # a month counts for at least this much in the capacity tariff
    "capacity_price_kw_year": None,  # capacity tariff: price per kW of the monthly peak, per year
    "default_range": "day",  # what the panel opens on: today or this month
    "card_widths": {},  # card id -> one of WIDTHS; a card that is not in it fills its row
    "card_hidden": [],  # ids from CARDS that nobody gets to see
    "card_order": [],  # ids from CARDS; one that is not in it keeps its usual place
    # Suggestions to start an appliance (advice.py)
    "surplus_entity": None,  # None: what the grid meter returns
    "advice_solar_pct": 80,  # the sun has to cover this much of the appliance
    "advice_price": None,  # also when a kWh costs this or less
    "advice_peak": True,  # never when it would raise the monthly peak
}

# What each user chooses for themselves. Only that user can read or change it.
DEFAULT_PERSON: dict[str, Any] = {
    "enabled": False,
    "services": [],  # notify.* actions, usually the user's own phones
    "muted": [],  # ids of the appliances this user does not want to hear about
    "from": "08:00",
    "until": "21:00",
    "language": None,  # of the user's panel; None: the language of Home Assistant
}
