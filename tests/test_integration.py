"""Set up the integration and link sensors over the websocket, as the panel does."""

from __future__ import annotations

from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_mock_service

from custom_components.energymind.const import DOMAIN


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
    for value, stored in (("month", "month"), ("year", "day")):
        result = (await call(client, type="energymind/settings/save", settings={"default_range": value}))["result"]
        assert result["settings"]["default_range"] == stored


@pytest.mark.parametrize(
    "command",
    [
        {"type": "energymind/settings/save", "settings": {"fuse_a": 40}},
        {"type": "energymind/items/save", "collection": "devices", "items": [{"name": "X"}]},
        {"type": "energymind/items/delete", "collection": "devices", "item_id": "x"},
        {"type": "energymind/items/reorder", "collection": "devices", "order": []},
        {"type": "energymind/peaks/set", "month": "2026-01", "w": 7400},
        {"type": "energymind/notify/test"},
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
    await hass.config.async_set_time_zone("Europe/Brussels")
    freezer.move_to("2026-06-10T10:00:00+00:00")
    hass.states.async_set("sensor.grid", "-2500", {"unit_of_measurement": "W"})
    hass.states.async_set("sensor.fridge", "1", {"unit_of_measurement": "W"})
    await call(client, type="energymind/settings/save", settings={"notify_services": ["notify.mobile_app_phone", "notify.gone"], "notify_language": "nl-BE"})
    await save(client, "sources", {"kind": "grid", "power_entity": "sensor.grid"})
    config = await save(client, "devices", {"name": "Vaatwasser", "power_entity": "sensor.fridge", "advice": True})
    device = config["devices"][0]["id"]
    assert (await call(client, type="energymind/notify/test"))["result"] == {"sent": 1}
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
