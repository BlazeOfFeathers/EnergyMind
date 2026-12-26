/** Take over what is already set up in Home Assistant's Energy dashboard. */
import type { Config, Device, Hass, Source } from "./types";
import { guessIcon } from "./components/icons";

const words = (s: string) => new Set(s.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));

/** The power sensor of the same device that looks most like the energy meter; null when that is a toss-up. */
export function powerSibling(hass: Hass, id: string): string | null {
  const device = hass.entities?.[id]?.device_id;
  if (!device) return null;
  const mine = words(id);
  const list = Object.values(hass.states)
    .filter((s) => s.entity_id !== id && hass.entities?.[s.entity_id]?.device_id === device && s.attributes.device_class === "power")
    .map((s) => {
      const theirs = words(s.entity_id);
      const shared = [...theirs].filter((w) => mine.has(w)).length;
      return { id: s.entity_id, score: shared - (theirs.size - shared) * 0.5 };
    })
    .sort((a, b) => b.score - a.score);
  if (!list.length || (list.length > 1 && list[0].score === list[1].score)) return null;
  return list[0].id;
}

const nameOf = (hass: Hass, id: string) => String(hass.states[id]?.attributes.friendly_name ?? id);
/** "Vaatwasser Energy" -> "Vaatwasser" */
export const shortName = (name: string) =>
  name.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || name;

export interface Found { sources: Partial<Source>[]; devices: Partial<Device>[] }

export function fromEnergyPrefs(prefs: any, hass: Hass, config: Config, label: (kind: Source["kind"]) => string): Found {
  const known = new Set<string>();
  for (const s of config.sources) for (const id of [s.energy_entity, s.export_energy_entity]) if (id) known.add(id);
  for (const d of config.devices) if (d.energy_entity) known.add(d.energy_entity);

  const sources: Partial<Source>[] = [];
  const priced = (p: any) => ({ price: p?.number_energy_price ?? null, price_entity: p?.entity_energy_price ?? null });
  const add = (s: Partial<Source>) => {
    const id = s.energy_entity ?? s.export_energy_entity;
    if (id && !known.has(id)) { known.add(id); sources.push(s); }
  };
  for (const e of prefs?.energy_sources ?? []) {
    if (e.type === "grid") {
      // Older versions list import and export registers apart; newer ones pair them in one meter.
      const from: any[] = e.flow_from ?? (e.stat_energy_from ? [e] : []);
      const to: any[] = e.flow_to ?? (e.stat_energy_to ? [{ stat_energy_to: e.stat_energy_to, number_energy_price: e.number_energy_price_export, entity_energy_price: e.entity_energy_price_export }] : []);
      const power = e.power?.[0] ?? e;
      const pc = power.power_config ?? {};
      // Whatever Home Assistant was told: one sensor, one with the opposite sign, or two sensors.
      const link: Partial<Source> = pc.stat_rate_from
        ? { power_entity: pc.stat_rate_from, export_power_entity: pc.stat_rate_to }
        : pc.stat_rate_inverted ? { power_entity: pc.stat_rate_inverted, power_inverted: true } : { power_entity: pc.stat_rate ?? power.stat_rate ?? null };
      const registers = Math.max(from.length, to.length);
      for (let i = 0; i < registers; i++) {
        const imported = from[i]?.stat_energy_from ?? null;
        const exported = to[i]?.stat_energy_to ?? null;
        const back = priced(to[i]);
        // The registers of one meter share its power sensor: link that once, or it would count double.
        const first = i === 0 ? (link.power_entity ? link : { power_entity: imported && registers === 1 ? powerSibling(hass, imported) : null }) : {};
        add({
          kind: "grid", name: registers > 1 && imported ? shortName(nameOf(hass, imported)) : label("grid"), energy_entity: imported,
          export_energy_entity: exported && !known.has(exported) ? exported : null, ...priced(from[i]), export_price: back.price, export_price_entity: back.price_entity, ...first,
        });
      }
    } else if (["solar", "gas", "water"].includes(e.type) && e.stat_energy_from) {
      const same = prefs.energy_sources.filter((x: any) => x.type === e.type).length > 1;
      add({
        kind: e.type, name: same ? shortName(nameOf(hass, e.stat_energy_from)) : label(e.type), energy_entity: e.stat_energy_from,
        power_entity: e.stat_rate ?? (e.type === "solar" ? powerSibling(hass, e.stat_energy_from) : null), ...(e.type === "solar" ? {} : priced(e)),
      });
    }
  }

  const devices: Partial<Device>[] = [];
  for (const d of prefs?.device_consumption ?? []) {
    if (!d.stat_consumption || known.has(d.stat_consumption)) continue;
    known.add(d.stat_consumption);
    const name = d.name || shortName(nameOf(hass, d.stat_consumption));
    devices.push({ name, icon: guessIcon(name), energy_entity: d.stat_consumption, power_entity: d.stat_rate ?? powerSibling(hass, d.stat_consumption) });
  }
  return { sources, devices };
}

/** `included_in_stat` names the outer device's meter; turn that into our ids once the devices exist. */
export function parentLinks(prefs: any, devices: Device[]): Device[] {
  const byMeter = new Map(devices.map((d) => [d.energy_entity, d]));
  const out: Device[] = [];
  for (const d of prefs?.device_consumption ?? []) {
    const child = byMeter.get(d.stat_consumption);
    const parent = d.included_in_stat ? byMeter.get(d.included_in_stat) : undefined;
    if (child && parent && !child.parent_id) out.push({ ...child, parent_id: parent.id });
  }
  return out;
}
