"""Sends the suggestions of the advisor to the phones chosen in the settings (notify.* actions)."""

from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import HomeAssistant

from .advice import GOOD_SUN, Suggestion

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


def _texts(hass: HomeAssistant, settings: dict[str, Any]) -> tuple[dict[str, str], str]:
    dutch = (settings.get("notify_language") or hass.config.language or "").lower().startswith("nl")
    return TEXTS["nl" if dutch else "en"], "," if dutch else "."


def suggestion_message(hass: HomeAssistant, settings: dict[str, Any], s: Suggestion) -> dict[str, str]:
    texts, comma = _texts(hass, settings)
    name = s.device["name"]
    if s.reason == GOOD_SUN:
        key = "sun_all" if s.share >= 0.995 else "sun_part"
        text = texts[key].format(surplus=f"{s.surplus_w / 1000:.1f} kW".replace(".", comma), pct=round(s.share * 100))
    else:
        price = f"{s.price or 0:.2f} {hass.config.currency}".replace(".", comma)
        text = texts["price"].format(price=price)
    return {"title": texts["title"].format(name=name), "message": text, "tag": f"energymind_{s.device['id']}"}


def test_message(hass: HomeAssistant, settings: dict[str, Any]) -> dict[str, str]:
    return {"title": "EnergyMind", "message": _texts(hass, settings)[0]["test"], "tag": "energymind_test"}


async def async_send(hass: HomeAssistant, settings: dict[str, Any], message: dict[str, str]) -> int:
    """Send to every chosen phone; returns how many it could be handed to."""
    sent = 0
    for target in settings.get("notify_services") or []:
        service = str(target).removeprefix("notify.")
        if not hass.services.has_service("notify", service):
            _LOGGER.warning("notify.%s does not exist (any more); choose another one in EnergyMind", service)
            continue
        data: dict[str, Any] = {"title": message["title"], "message": message["message"]}
        if service.startswith("mobile_app_"):
            # The same tag replaces the previous notification about this appliance.
            data["data"] = {"tag": message["tag"], "group": "energymind"}
        try:
            await hass.services.async_call("notify", service, data, blocking=True)
            sent += 1
        except Exception:
            _LOGGER.exception("Sending a notification with notify.%s failed", service)
    return sent
