import type { Collection, Config, Hass, Live, Me, Settings } from "./types";

const send = <T = Config>(hass: Hass, type: string, data: Record<string, any> = {}) =>
  hass.connection.sendMessagePromise<T>({ type, ...data });

export const getConfig = (hass: Hass) => send(hass, "energymind/config");
export const saveSettings = (hass: Hass, settings: Partial<Settings>) => send(hass, "energymind/settings/save", { settings });
export const saveItems = (hass: Hass, collection: Collection, items: Record<string, any>[]) =>
  send(hass, "energymind/items/save", { collection, items });
export const deleteItem = (hass: Hass, collection: Collection, item_id: string) =>
  send(hass, "energymind/items/delete", { collection, item_id });
export const reorder = (hass: Hass, collection: Collection, order: string[]) =>
  send(hass, "energymind/items/reorder", { collection, order });
export const setPeak = (hass: Hass, month: string, w: number | null) => send(hass, "energymind/peaks/set", { month, w });
/** The signed-in user's own notifications. */
export const getMe = (hass: Hass) => send<Me>(hass, "energymind/me");
export const saveMe = (hass: Hass, changes: Partial<Omit<Me, "targets">>) => send<Me>(hass, "energymind/me/save", { ...changes, language: hass.language });
export const testNotification = (hass: Hass) => send<{ sent: number }>(hass, "energymind/me/test");
export const subscribeLive = (hass: Hass, cb: (live: Live) => void) =>
  hass.connection.subscribeMessage<Live>(cb, { type: "energymind/subscribe" });

/** Home Assistant's own Energy dashboard settings. */
export const getEnergyPrefs = (hass: Hass) => send<any>(hass, "energy/get_prefs");

export interface StatRow { start: number; end: number; change?: number | null; mean?: number | null }
export type Stats = Record<string, StatRow[]>;

export const getStatistics = (hass: Hass, ids: string[], start: Date, period: "5minute" | "hour" | "day", end?: Date) =>
  ids.length
    ? send<Stats>(hass, "recorder/statistics_during_period", {
        start_time: start.toISOString(), ...(end ? { end_time: end.toISOString() } : {}), statistic_ids: ids, period, types: ["change", "mean"],
        units: { energy: "kWh", power: "W", volume: "m³" },
      })
    : Promise.resolve({} as Stats);
