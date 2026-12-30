"""Everything the user links in the panel, in Home Assistant's .storage."""

from __future__ import annotations

import copy
import re
import uuid
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    CARDS,
    COLLECTIONS,
    DEFAULT_PERSON,
    DEFAULT_SETTINGS,
    DEFAULTS,
    DEVICES,
    KIND_GRID,
    KINDS,
    RANGES,
    SOURCES,
    STORAGE_KEY,
    STORAGE_VERSION,
    WIDTHS,
)


def _movable(value: Any) -> bool:
    """Whether this is a card of the overview, or a spot that is left empty on purpose."""
    return isinstance(value, str) and (value in CARDS or re.fullmatch(r"gap-\d{1,4}", value) is not None)


def normalize(collection: str, data: dict[str, Any], existing: dict[str, Any] | None = None) -> dict[str, Any]:
    """Fill in the defaults and drop unknown keys, so older and newer data both load."""
    item = copy.deepcopy(existing or DEFAULTS[collection])
    item.update({key: value for key, value in data.items() if key in DEFAULTS[collection]})
    for key, value in item.items():
        if key.endswith("_entity") and not value:
            item[key] = None
    item["id"] = item["id"] or uuid.uuid4().hex[:10]
    item["name"] = str(item["name"] or "").strip()
    if collection == SOURCES and item["kind"] not in KINDS:
        item["kind"] = KIND_GRID
    return item


class EnergyMindStore:
    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.settings: dict[str, Any] = copy.deepcopy(DEFAULT_SETTINGS)
        self.items: dict[str, list[dict[str, Any]]] = {name: [] for name in COLLECTIONS}
        self.peak: dict[str, Any] = {}
        self.advice: dict[str, Any] = {}
        self.people: dict[str, dict[str, Any]] = {}  # user id -> what that user chose
        self.shared_notifications: dict[str, Any] | None = None  # from 0.4.0, to be handed to the users

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        self._apply_settings(data.get("settings", {}))
        for name in COLLECTIONS:
            self.items[name] = [normalize(name, item) for item in data.get(name, [])]
        self.peak = data.get("peak", {})
        self.advice = data.get("advice", {})
        self.people = {user: {**copy.deepcopy(DEFAULT_PERSON), **x} for user, x in data.get("people", {}).items()}
        old = data.get("settings", {})
        self.shared_notifications = old if "people" not in data and old.get("notify_services") else None

    def _apply_settings(self, changes: dict[str, Any]) -> None:
        self.settings.update({k: v for k, v in changes.items() if k in DEFAULT_SETTINGS})
        if self.settings["default_range"] not in RANGES:
            self.settings["default_range"] = DEFAULT_SETTINGS["default_range"]
        order = self.settings["card_order"]
        self.settings["card_order"] = (
            list(dict.fromkeys(x for x in order if _movable(x))) if isinstance(order, list) else []
        )
        hidden = self.settings["card_hidden"]
        self.settings["card_hidden"] = [x for x in CARDS if x in hidden] if isinstance(hidden, list) else []
        widths = self.settings["card_widths"]
        self.settings["card_widths"] = (
            {card: width for card, width in widths.items() if _movable(card) and width in WIDTHS}
            if isinstance(widths, dict)
            else {}
        )

    def _data(self) -> dict[str, Any]:
        return {"settings": self.settings, **self.items, "peak": self.peak, "advice": self.advice, "people": self.people}

    async def async_save(self) -> None:
        await self._store.async_save(self._data())

    def schedule_save(self, delay: float = 60.0) -> None:
        self._store.async_delay_save(self._data, delay)

    async def async_update_settings(self, changes: dict[str, Any]) -> None:
        self._apply_settings(changes)
        await self.async_save()

    def person(self, user_id: str) -> dict[str, Any]:
        return self.people.get(user_id) or copy.deepcopy(DEFAULT_PERSON)

    async def async_update_person(self, user_id: str, changes: dict[str, Any]) -> None:
        self.people[user_id] = {**self.person(user_id), **{k: v for k, v in changes.items() if k in DEFAULT_PERSON}}
        await self.async_save()

    def _index(self, collection: str, item_id: str) -> int | None:
        return next((i for i, item in enumerate(self.items[collection]) if item["id"] == item_id), None)

    async def async_save_items(self, collection: str, items: list[dict[str, Any]]) -> list[dict[str, Any]]:
        """Add new items and change those whose id is known."""
        saved = []
        for data in items:
            index = self._index(collection, data["id"]) if data.get("id") else None
            item = normalize(collection, data, None if index is None else self.items[collection][index])
            if index is None:
                self.items[collection].append(item)
            else:
                self.items[collection][index] = item
            saved.append(item)
        if collection == DEVICES:
            self._check_parents()
        await self.async_save()
        return saved

    def _check_parents(self) -> None:
        """Drop links to a device that is gone, and links that go round in a circle."""
        by_id = {item["id"]: item for item in self.items[DEVICES]}
        for item in self.items[DEVICES]:
            seen, parent = {item["id"]}, item["parent_id"]
            while parent:
                if parent in seen or parent not in by_id:
                    item["parent_id"] = None
                    break
                seen.add(parent)
                parent = by_id[parent]["parent_id"]

    async def async_delete_item(self, collection: str, item_id: str) -> bool:
        index = self._index(collection, item_id)
        if index is None:
            return False
        del self.items[collection][index]
        if collection == DEVICES:
            self._check_parents()
        await self.async_save()
        return True

    async def async_reorder(self, collection: str, order: list[str]) -> None:
        rank = {item_id: i for i, item_id in enumerate(order)}
        self.items[collection].sort(key=lambda item: rank.get(item["id"], len(rank)))
        await self.async_save()
