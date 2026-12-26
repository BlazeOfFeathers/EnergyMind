"""Sends the suggestions of the advisor to the phones each user chose (notify.* actions)."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.auth.models import User
from homeassistant.core import HomeAssistant
from homeassistant.util import slugify

from .advice import GOOD_SUN, Suggestion
from .const import DEFAULT_PERSON
from .store import EnergyMindStore

_LOGGER = logging.getLogger(__name__)

TEXTS = {
    "nl": {
        "title": "{name} aanzetten?",
        "sun_all": "Goed moment: er is nu {surplus} zon over, genoeg voor het hele verbruik.",
        "sun_part": "Goed moment: er is nu {surplus} zon over, goed voor {pct}% van het verbruik.",
        "price": "Goed moment: stroom kost nu {price} per kWh.",
        "test": "Testmelding: de meldingen werken.",
    },
    "en": {
        "title": "Start the {name}?",
        "sun_all": "Good moment: there is {surplus} of solar surplus, enough for all it uses.",
        "sun_part": "Good moment: there is {surplus} of solar surplus, enough for {pct}% of what it uses.",
        "price": "Good moment: electricity costs {price} per kWh now.",
        "test": "Test notification: the notifications work.",
    },
}


def _texts(hass: HomeAssistant, person: dict[str, Any]) -> tuple[dict[str, str], str]:
    dutch = (person.get("language") or hass.config.language or "").lower().startswith("nl")
    return TEXTS["nl" if dutch else "en"], "," if dutch else "."


def _phones(hass: HomeAssistant) -> dict[str, tuple[str, str | None]]:
    """The phones with the Home Assistant app: action -> name and the user who signed in on it."""
    return {
        f"notify.{slugify(f'mobile_app_{entry.data["device_name"]}')}": (entry.data["device_name"], entry.data.get("user_id"))
        for entry in hass.config_entries.async_entries("mobile_app")
        if entry.data.get("device_name")
    }


def targets(hass: HomeAssistant, user: User) -> list[dict[str, Any]]:
    """Where this user may send notifications: their own phones, and for an admin everything else too."""
    phones = _phones(hass)
    out = []
    for service in hass.services.async_services_for_domain("notify"):
        if service in ("send_message", "persistent_notification", "notify"):
            continue
        action = f"notify.{service}"
        name, owner = phones.get(action, (service.removeprefix("mobile_app_").replace("_", " "), None))
        if user.is_admin or owner == user.id:
            out.append({"service": action, "name": name, "mine": owner == user.id})
    return sorted(out, key=lambda x: (not x["mine"], x["name"].lower()))


async def async_hand_over(hass: HomeAssistant, store: EnergyMindStore) -> None:
    """Version 0.4.0 had one list of phones for everybody: give each phone to its own user."""
    old, store.shared_notifications = store.shared_notifications, None
    if not old:
        return
    phones = _phones(hass)
    owner = await hass.auth.async_get_owner()
    services: dict[str, list[str]] = {}
    for action in old["notify_services"]:
        user_id = phones.get(action, (None, None))[1] or (owner.id if owner else None)
        if user_id:
            services.setdefault(user_id, []).append(action)
    for user_id, actions in services.items():
        store.people[user_id] = {
            **store.person(user_id),
            "enabled": True,
            "services": actions,
            "from": old.get("advice_from") or DEFAULT_PERSON["from"],
            "until": old.get("advice_until") or DEFAULT_PERSON["until"],
            "language": old.get("notify_language"),
        }
    await store.async_save()


def suggestion_message(hass: HomeAssistant, person: dict[str, Any], s: Suggestion) -> dict[str, str]:
    texts, comma = _texts(hass, person)
    name = s.device["name"]
    if s.reason == GOOD_SUN:
        key = "sun_all" if s.share >= 0.995 else "sun_part"
        text = texts[key].format(surplus=f"{s.surplus_w / 1000:.1f} kW".replace(".", comma), pct=round(s.share * 100))
    else:
        price = f"{s.price or 0:.2f} {hass.config.currency}".replace(".", comma)
        text = texts["price"].format(price=price)
    return {"title": texts["title"].format(name=name), "message": text, "tag": f"energymind_{s.device['id']}"}


def test_message(hass: HomeAssistant, person: dict[str, Any]) -> dict[str, str]:
    return {"title": "EnergyMind", "message": _texts(hass, person)[0]["test"], "tag": "energymind_test"}


async def async_send(hass: HomeAssistant, user_id: str, person: dict[str, Any], message: dict[str, str]) -> int:
    """Send to every place this user chose; returns how many it could be handed to."""
    user = await hass.auth.async_get_user(user_id)
    if user is None or not user.is_active:
        return 0
    allowed = {x["service"] for x in targets(hass, user)}
    sent = 0
    for action in person["services"]:
        if action not in allowed:
            _LOGGER.warning("%s is gone or belongs to someone else; choose another one in EnergyMind", action)
            continue
        service = action.removeprefix("notify.")
        data: dict[str, Any] = {"title": message["title"], "message": message["message"]}
        if service.startswith("mobile_app_"):
            # The same tag replaces the previous notification about this appliance.
            data["data"] = {"tag": message["tag"], "group": "energymind"}
        try:
            await hass.services.async_call("notify", service, data, blocking=True)
            sent += 1
        except Exception:
            _LOGGER.exception("Sending a notification with %s failed", action)
    return sent
