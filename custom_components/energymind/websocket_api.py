"""Websocket API of the EnergyMind panel. Everyone may read, and choose their own notifications; the rest is for admins."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import COLLECTIONS, DEFAULT_SETTINGS, DEFAULTS, DOMAIN, KINDS, VERSION
from .coordinator import EnergyMindCoordinator
from .notifier import async_send, targets, test_message

TIME = vol.Match(r"^([01]\d|2[0-3]):[0-5]\d(:\d\d)?$")


def _coordinator(hass: HomeAssistant, connection, msg) -> EnergyMindCoordinator | None:
    coordinator = hass.data.get(DOMAIN, {}).get("coordinator")
    if coordinator is None:
        connection.send_error(msg["id"], "not_ready", "EnergyMind is not set up yet")
    return coordinator


def _payload(coordinator: EnergyMindCoordinator) -> dict[str, Any]:
    return {
        "version": VERSION,
        "settings": coordinator.store.settings,
        **coordinator.store.items,
        "defaults": {**DEFAULTS, "settings": DEFAULT_SETTINGS},
        "kinds": KINDS,
        "live": coordinator.data,
    }


async def _done(coordinator: EnergyMindCoordinator, connection, msg) -> None:
    """Answer a change with the whole new configuration."""
    await coordinator.async_refresh()
    connection.send_result(msg["id"], _payload(coordinator))


@websocket_api.websocket_command({vol.Required("type"): "energymind/config"})
@callback
def ws_config(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        connection.send_result(msg["id"], _payload(coordinator))


@websocket_api.websocket_command({vol.Required("type"): "energymind/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):

        @callback
        def send(live: dict[str, Any]) -> None:
            connection.send_message(websocket_api.event_message(msg["id"], live))

        connection.subscriptions[msg["id"]] = coordinator.subscribe(send)
        connection.send_result(msg["id"])
        send(coordinator.data)


@websocket_api.websocket_command({vol.Required("type"): "energymind/settings/save", vol.Required("settings"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_settings_save(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        await coordinator.store.async_update_settings(msg["settings"])
        await _done(coordinator, connection, msg)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "energymind/items/save",
        vol.Required("collection"): vol.In(COLLECTIONS),
        vol.Required("items"): [dict],
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_items_save(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        await coordinator.store.async_save_items(msg["collection"], msg["items"])
        await _done(coordinator, connection, msg)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "energymind/items/delete",
        vol.Required("collection"): vol.In(COLLECTIONS),
        vol.Required("item_id"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_items_delete(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        if not await coordinator.store.async_delete_item(msg["collection"], msg["item_id"]):
            connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Item not found")
            return
        await _done(coordinator, connection, msg)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "energymind/items/reorder",
        vol.Required("collection"): vol.In(COLLECTIONS),
        vol.Required("order"): [str],
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_items_reorder(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        await coordinator.store.async_reorder(msg["collection"], msg["order"])
        await _done(coordinator, connection, msg)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "energymind/peaks/set",
        vol.Required("month"): vol.Match(r"^\d{4}-(0[1-9]|1[0-2])$"),
        vol.Required("w"): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0, max=1_000_000))),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_peaks_set(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        coordinator.peak.set_month(msg["month"], msg["w"])
        coordinator.store.peak = coordinator.peak.to_dict()
        await coordinator.store.async_save()
        await _done(coordinator, connection, msg)


# ---- a user's own notifications: everyone, and only ever their own ----


def _me(hass: HomeAssistant, coordinator: EnergyMindCoordinator, connection) -> dict[str, Any]:
    return {**coordinator.store.person(connection.user.id), "targets": targets(hass, connection.user)}


@websocket_api.websocket_command({vol.Required("type"): "energymind/me"})
@callback
def ws_me(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        connection.send_result(msg["id"], _me(hass, coordinator, connection))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "energymind/me/save",
        vol.Optional("enabled"): bool,
        vol.Optional("services"): [str],
        vol.Optional("muted"): [str],
        vol.Optional("from"): TIME,
        vol.Optional("until"): TIME,
        vol.Optional("language"): vol.Any(None, str),
    }
)
@websocket_api.async_response
async def ws_me_save(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        chosen = coordinator.store.person(connection.user.id)["services"]
        allowed = {x["service"] for x in targets(hass, connection.user)}
        if any(x not in allowed and x not in chosen for x in msg.get("services", [])):
            connection.send_error(msg["id"], websocket_api.ERR_UNAUTHORIZED, "That is not your phone")
            return
        changes = {k: v for k, v in msg.items() if k not in ("id", "type")}
        await coordinator.store.async_update_person(connection.user.id, changes)
        connection.send_result(msg["id"], _me(hass, coordinator, connection))


@websocket_api.websocket_command({vol.Required("type"): "energymind/me/test"})
@websocket_api.async_response
async def ws_me_test(hass: HomeAssistant, connection, msg) -> None:
    if coordinator := _coordinator(hass, connection, msg):
        person = coordinator.store.person(connection.user.id)
        sent = await async_send(hass, connection.user.id, person, test_message(hass, person))
        connection.send_result(msg["id"], {"sent": sent})


@callback
def async_register_websocket_commands(hass: HomeAssistant) -> None:
    for command in (
        ws_config,
        ws_subscribe,
        ws_settings_save,
        ws_items_save,
        ws_items_delete,
        ws_items_reorder,
        ws_peaks_set,
        ws_me,
        ws_me_save,
        ws_me_test,
    ):
        websocket_api.async_register_command(hass, command)
