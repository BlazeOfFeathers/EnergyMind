"""EnergyMind: an energy dashboard for Home Assistant that you link to your own sensors."""

from __future__ import annotations

import logging
from pathlib import Path

from homeassistant.components.frontend import async_register_built_in_panel, async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType

from .const import DOMAIN, PLATFORMS, STORAGE_KEY, STORAGE_VERSION, VERSION
from .coordinator import EnergyMindCoordinator
from .notifier import async_hand_over
from .store import EnergyMindStore
from .websocket_api import async_register_websocket_commands

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

PANEL_URL = "energymind"
PANEL_JS = "energymind-panel.js"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    hass.data.setdefault(DOMAIN, {})
    async_register_websocket_commands(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    store = EnergyMindStore(hass)
    await store.async_load()
    await async_hand_over(hass, store)
    coordinator = EnergyMindCoordinator(hass, entry, store)
    await coordinator.async_config_entry_first_refresh()
    hass.data[DOMAIN]["coordinator"] = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await _async_register_panel(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        coordinator: EnergyMindCoordinator = hass.data[DOMAIN].pop("coordinator")
        await coordinator.store.async_save()
        if hass.data[DOMAIN].pop("panel", False):
            async_remove_panel(hass, PANEL_URL)
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await Store(hass, STORAGE_VERSION, STORAGE_KEY).async_remove()


async def _async_register_panel(hass: HomeAssistant) -> None:
    panel_js = Path(__file__).parent / "frontend" / PANEL_JS
    stat = await hass.async_add_executor_job(lambda: panel_js.stat() if panel_js.exists() else None)
    if stat is None:
        _LOGGER.error("EnergyMind panel not found at %s", panel_js)
        return
    if not hass.data[DOMAIN].get("static"):
        await hass.http.async_register_static_paths([StaticPathConfig(f"/{PANEL_URL}/{PANEL_JS}", str(panel_js), False)])
        hass.data[DOMAIN]["static"] = True
    async_register_built_in_panel(
        hass,
        component_name="custom",
        sidebar_title="EnergyMind",
        sidebar_icon="mdi:home-lightning-bolt",
        frontend_url_path=PANEL_URL,
        require_admin=False,  # everyone may look; only an admin can change the links
        config={
            "_panel_custom": {
                "name": "energymind-panel",
                "embed_iframe": False,
                "trust_external": False,
                # Version and file time, so a browser never keeps the panel of an older version.
                "module_url": f"/{PANEL_URL}/{PANEL_JS}?v={VERSION}-{int(stat.st_mtime)}",
            }
        },
    )
    hass.data[DOMAIN]["panel"] = True
