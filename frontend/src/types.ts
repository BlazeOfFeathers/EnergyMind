export interface HassState { entity_id: string; state: string; attributes: Record<string, any> }

export interface Hass {
  language: string;
  states: Record<string, HassState>;
  config: { time_zone: string; currency: string };
  user?: { is_admin: boolean };
  entities?: Record<string, { device_id?: string | null; platform?: string; translation_key?: string }>;
  connection: {
    sendMessagePromise<T = any>(msg: Record<string, any>): Promise<T>;
    subscribeMessage<T = any>(cb: (msg: T) => void, msg: Record<string, any>): Promise<() => void>;
  };
}

export type Kind = "grid" | "solar" | "gas" | "water";
export type Collection = "sources" | "phases" | "devices";
export type Range = "now" | "day" | "month";

export interface Source {
  id: string; kind: Kind; name: string; icon: string;
  power_entity: string | null; power_inverted: boolean; export_power_entity: string | null;
  energy_entity: string | null; export_energy_entity: string | null;
  price: number | null; price_entity: string | null; export_price: number | null; export_price_entity: string | null;
}
export interface Phase {
  id: string; name: string;
  power_entity: string | null; current_entity: string | null; voltage_entity: string | null; energy_entity: string | null;
}
export interface Device {
  id: string; name: string; icon: string; power_entity: string | null; energy_entity: string | null; parent_id: string | null;
}
export interface Settings { fuse_a: number | null; month_peak_entity: string | null; peak_min_w: number; capacity_price_kw_year: number | null; default_range: Range }

export interface Live {
  quarter_w: number | null; projected_w: number | null; quarter_start: number;
  month: string; month_peak_w: number | null;
  months: Record<string, { w: number; ts: number | null }>;
}
export interface Config {
  version: string; settings: Settings; sources: Source[]; phases: Phase[]; devices: Device[];
  defaults: { sources: Source; phases: Phase; devices: Device; settings: Settings };
  live: Live;
}
