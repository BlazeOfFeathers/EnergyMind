"""Set up the integration and link sensors over the websocket, as the panel does."""

from __future__ import annotations

from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_mock_service

from custom_components.energymind.const import DOMAIN
from custom_components.energymind.notifier import async_hand_over
from custom_components.energymind.store import EnergyMindStore


@pytest.fixture
async def entry(hass: HomeAssistant):
    await async_setup_component(hass, "http", {})
    await async_setup_component(hass, "websocket_api", {})
    hass.config.components.add("frontend")  # the real frontend is not installed in the tests
    hass.states.async_set("sensor.grid", "475", {"unit_of_measurement": "W"})
    hass.states.async_set("sensor.solar", "0.2", {"unit_of_measurement": "kW"})
    hass.states.async_set("sensor.fridge", "141", {"unit_of_measurement": "W"})
    hass.states.async_set("sensor.plug", "300", {"unit_of_measurement": "W"})
    config_entry = MockConfigEntry(domain=DOMAIN, data={}, unique_id=DOMAIN)
    config_entry.add_to_hass(hass)
    with patch("custom_components.energymind._async_register_panel"):
        assert await hass.config_entries.async_setup(config_entry.entry_id)
        await hass.async_block_till_done()
        yield config_entry


async def call(client, **msg):
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def save(client, collection, *items):
    response = await call(client, type="energymind/items/save", collection=collection, items=list(items))
    assert response["success"], response
    return response["result"]


async def test_link_sensors_and_add_more(hass: HomeAssistant, hass_ws_client, entry) -> None:
    client = await hass_ws_client(hass)
    empty = (await call(client, type="energymind/config"))["result"]
    assert empty["sources"] == empty["devices"] == empty["phases"] == []
    assert empty["live"]["house_w"] is None

    config = await save(
        client,
        "sources",
        {"kind": "grid", "name": "P1", "power_entity": "sensor.grid"},
        {"kind": "solar", "name": "Zon", "power_entity": "sensor.solar"},
    )
    assert config["live"]["house_w"] == 675

    config = await save(client, "devices", {"name": "Koelkast", "power_entity": "sensor.fridge"})
    fridge = config["devices"][0]["id"]
    assert config["live"]["unmeasured_w"] == 675 - 141

    # A device behind another one is not counted twice.
    config = await save(client, "devices", {"name": "Stekkerdoos", "power_entity": "sensor.plug", "parent_id": fridge})
    assert config["live"]["unmeasured_w"] == 675 - 141
    plug = config["devices"][1]["id"]

    result = (await call(client, type="energymind/items/reorder", collection="devices", order=[plug, fridge]))["result"]
    assert [d["id"] for d in result["devices"]] == [plug, fridge]

    result = (await call(client, type="energymind/items/delete", collection="devices", item_id=fridge))["result"]
    assert result["devices"][0]["parent_id"] is None
    assert result["live"]["unmeasured_w"] == 375
    await hass.async_block_till_done()
    assert float(hass.states.get("sensor.energymind_house_power").state) == 675

    # Everything survives a restart.
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    again = (await call(client, type="energymind/config"))["result"]
    assert [s["name"] for s in again["sources"]] == ["P1", "Zon"]
    assert [d["name"] for d in again["devices"]] == ["Stekkerdoos"]


async def test_grid_signs(hass: HomeAssistant, hass_ws_client, entry) -> None:
    client = await hass_ws_client(hass)
    hass.states.async_set("sensor.grid", "-1500", {"unit_of_measurement": "W"})
    hass.states.async_set("sensor.solar", "2", {"unit_of_measurement": "kW"})
    config = await save(client, "sources", {"id": "", "kind": "grid", "power_entity": "sensor.grid"},
                        {"kind": "solar", "power_entity": "sensor.solar"})
    assert config["live"]["house_w"] == 500
    config = await save(client, "sources", {**config["sources"][0], "power_inverted": True})
    assert config["live"]["house_w"] == 3500
    hass.states.async_set("sensor.grid", "unavailable")
    assert (await save(client, "sources"))["live"]["house_w"] is None


async def test_circular_parents_are_dropped(hass: HomeAssistant, hass_ws_client, entry) -> None:
    client = await hass_ws_client(hass)
    config = await save(client, "devices", {"name": "A"}, {"name": "B"})
    a, b = config["devices"]
    config = await save(client, "devices", {**a, "parent_id": b["id"]}, {**b, "parent_id": a["id"]})
    assert None in [d["parent_id"] for d in config["devices"]]


async def test_peaks_and_settings(hass: HomeAssistant, hass_ws_client, entry) -> None:
    client = await hass_ws_client(hass)
    result = (await call(client, type="energymind/peaks/set", month="2026-01", w=7400))["result"]
    assert result["live"]["months"]["2026-01"]["w"] == 7400
    assert not (await call(client, type="energymind/peaks/set", month="2026-13", w=1))["success"]
    hass.states.async_set("sensor.month_peak", "6.9", {"unit_of_measurement": "kW"})
    result = (await call(client, type="energymind/settings/save",
                         settings={"month_peak_entity": "sensor.month_peak", "fuse_a": 40, "unknown": 1}))["result"]
    assert result["live"]["month_peak_w"] == 6900
    assert result["settings"]["fuse_a"] == 40
    assert "unknown" not in result["settings"]
    assert result["settings"]["default_range"] == "day"
    assert result["settings"]["capacity_price_kw_year"] is None
    for value, stored in (("month", "month"), ("year", "day"), ("now", "day")):
        result = (await call(client, type="energymind/settings/save", settings={"default_range": value}))["result"]
        assert result["settings"]["default_range"] == stored
    order = ["flow", "gap-1", "gas", "flow", "nope", "gap-x", 3, "period"]
    result = (await call(client, type="energymind/settings/save", settings={"card_order": order}))["result"]
    assert result["settings"]["card_order"] == ["flow", "gap-1", "gas", "period"]
    result = (await call(client, type="energymind/settings/save", settings={"card_order": None}))["result"]
    assert result["settings"]["card_order"] == []
    result = (await call(client, type="energymind/settings/save", settings={"card_hidden": ["live", "gap-1", 3]}))["result"]
    assert result["settings"]["card_hidden"] == ["live"]
    widths = {"flow": "third", "gap-1": "half", "gas": "huge", "nope": "half"}
    result = (await call(client, type="energymind/settings/save", settings={"card_widths": widths}))["result"]
    assert result["settings"]["card_widths"] == {"flow": "third", "gap-1": "half"}


@pytest.mark.parametrize(
    "command",
    [
        {"type": "energymind/settings/save", "settings": {"fuse_a": 40}},
        {"type": "energymind/items/save", "collection": "devices", "items": [{"name": "X"}]},
        {"type": "energymind/items/delete", "collection": "devices", "item_id": "x"},
        {"type": "energymind/items/reorder", "collection": "devices", "order": []},
        {"type": "energymind/peaks/set", "month": "2026-01", "w": 7400},
    ],
    ids=lambda command: command["type"],
)
async def test_only_an_admin_can_change(
    hass: HomeAssistant, hass_ws_client, hass_read_only_access_token, entry, command
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    before = (await call(client, type="energymind/config"))["result"]
    response = await call(client, **command)
    assert response["error"]["code"] == "unauthorized"
    assert (await call(client, type="energymind/config"))["result"] == before


async def test_a_phone_hears_about_the_sun(hass: HomeAssistant, hass_ws_client, entry, freezer) -> None:
    client = await hass_ws_client(hass)
    calls = async_mock_service(hass, "notify", "mobile_app_phone")
    async_mock_service(hass, "notify", "gone")
    await hass.config.async_set_time_zone("Europe/Brussels")
    freezer.move_to("2026-06-10T10:00:00+00:00")
    hass.states.async_set("sensor.grid", "-2500", {"unit_of_measurement": "W"})
    hass.states.async_set("sensor.fridge", "1", {"unit_of_measurement": "W"})
    services = ["notify.mobile_app_phone", "notify.gone"]
    assert (await call(client, type="energymind/me/save", enabled=True, services=services, language="nl-BE"))["success"]
    hass.services.async_remove("notify", "gone")
    await save(client, "sources", {"kind": "grid", "power_entity": "sensor.grid"})
    config = await save(client, "devices", {"name": "Vaatwasser", "power_entity": "sensor.fridge", "advice": True})
    device = config["devices"][0]["id"]
    assert (await call(client, type="energymind/me/test"))["result"] == {"sent": 1}
    assert calls.pop().data["title"] == "EnergyMind"
    coordinator = hass.data[DOMAIN]["coordinator"]
    for _ in range(70):
        freezer.tick(10)
        await coordinator.async_refresh()
    await hass.async_block_till_done(wait_background_tasks=True)
    assert len(calls) == 1  # once, however long the sun shines
    assert calls[0].data["title"] == "Vaatwasser aanzetten?"
    assert "2,5 kW" in calls[0].data["message"]
    assert coordinator.data["advice"][device]["state"] == "good_sun"


async def test_everyone_can_watch_live(hass: HomeAssistant, hass_ws_client, hass_read_only_access_token, entry) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    assert (await call(client, type="energymind/subscribe"))["success"]
    assert "house_w" in (await client.receive_json())["event"]


async def test_users_manage_only_their_own_notifications(
    hass: HomeAssistant, hass_ws_client, hass_admin_user, hass_read_only_user, hass_read_only_access_token, entry
) -> None:
    for name, user in (("Phone A", hass_admin_user), ("Phone B", hass_read_only_user)):
        MockConfigEntry(domain="mobile_app", data={"device_name": name, "user_id": user.id}).add_to_hass(hass)
    phone_a = async_mock_service(hass, "notify", "mobile_app_phone_a")
    phone_b = async_mock_service(hass, "notify", "mobile_app_phone_b")
    admin = await hass_ws_client(hass)
    user = await hass_ws_client(hass, hass_read_only_access_token)

    me = (await call(user, type="energymind/me"))["result"]
    assert me["targets"] == [{"service": "notify.mobile_app_phone_b", "name": "Phone B", "mine": True}]
    assert not me["enabled"]
    assert [x["mine"] for x in (await call(admin, type="energymind/me"))["result"]["targets"]] == [True, False]

    refused = await call(user, type="energymind/me/save", services=["notify.mobile_app_phone_a"])
    assert refused["error"]["code"] == "unauthorized"
    assert not (await call(user, type="energymind/me/save", **{"from": "25:00"}))["success"]
    saved = await call(user, type="energymind/me/save", enabled=True, services=["notify.mobile_app_phone_b"], muted=["x"])
    assert saved["result"]["muted"] == ["x"]
    assert not (await call(admin, type="energymind/me"))["result"]["enabled"]
    assert "people" not in (await call(admin, type="energymind/config"))["result"]
    assert (await call(user, type="energymind/me/test"))["result"] == {"sent": 1}
    assert (len(phone_a), len(phone_b)) == (0, 1)

    assert await hass.config_entries.async_reload(entry.entry_id)
    assert (await call(user, type="energymind/me"))["result"]["enabled"]


async def test_the_shared_phones_of_0_4_go_to_their_users(hass: HomeAssistant, hass_admin_user, hass_read_only_user) -> None:
    MockConfigEntry(domain="mobile_app", data={"device_name": "Phone B", "user_id": hass_read_only_user.id}).add_to_hass(hass)
    store = EnergyMindStore(hass)
    store.shared_notifications = {"notify_services": ["notify.mobile_app_phone_b"], "advice_from": "10:00", "notify_language": "nl"}
    await async_hand_over(hass, store)
    assert list(store.people) == [hass_read_only_user.id]
    assert store.people[hass_read_only_user.id] == {
        "enabled": True, "services": ["notify.mobile_app_phone_b"], "muted": [], "from": "10:00", "until": "21:00", "language": "nl",
    }
