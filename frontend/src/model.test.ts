import { describe, expect, it } from "vitest";
import type { StatRow, Stats } from "./api";
import { fromEnergyPrefs, parentLinks, powerSibling, shortName } from "./import";
import { buildModel, capacityCost, FIVE, fetchStarts, historySpan, HOUR, liveValues, priceScale, relative, soFar, statisticIds, total, type RawStats } from "./model";
import { midnight, partsOf } from "./time";
import type { Config, Device, Source } from "./types";

const TZ = "Europe/Brussels";
const source = (x: Partial<Source>): Source => ({
  id: x.energy_entity ?? x.kind ?? "s", kind: "grid", name: "", icon: "", power_entity: null, power_inverted: false, export_power_entity: null, energy_entity: null,
  export_energy_entity: null, price: null, price_entity: null, export_price: null, export_price_entity: null, ...x,
});
const device = (x: Partial<Device>): Device => ({ id: "d", name: "", icon: "", power_entity: null, energy_entity: null, parent_id: null, advice: false, advice_power_w: 2000, advice_every_days: 1, ...x });
const config = (x: Partial<Config>): Config => ({ sources: [], phases: [], devices: [], settings: { fuse_a: null, month_peak_entity: null, peak_min_w: 2500 }, ...x }) as Config;

/** Statistics as Home Assistant gives them, from a function kWh(ts) per hour. */
function stats(now: number, of: Record<string, { change?: (ts: number) => number; mean?: (ts: number) => number }>, since?: number): RawStats {
  const from = fetchStarts(now, TZ);
  if (since) from.daily = since;
  const make = (start: number, end: number, step: number) => {
    const out: Stats = {};
    for (const [id, f] of Object.entries(of)) {
      const rows: StatRow[] = [];
      for (let t = start; t + step <= end; t += step) rows.push({ start: t, end: t + step, change: f.change ? (f.change(t) * step) / HOUR : null, mean: f.mean ? f.mean(t) : null });
      out[id] = rows;
    }
    return out;
  };
  const daily: Stats = {};
  for (const [id, f] of Object.entries(of)) {
    daily[id] = [];
    const p = partsOf(from.daily, TZ);
    for (let d = 1; ; d++) {
      const start = midnight(p.year, p.month, d, TZ);
      const end = midnight(p.year, p.month, d + 1, TZ);
      if (start > now) break;
      let change = 0;
      for (let t = start; t < Math.min(end, now); t += HOUR) change += f.change?.(t) ?? 0;
      daily[id].push({ start, end, change: f.change ? change : null, mean: f.mean ? f.mean(start) : null });
    }
  }
  const hour = Math.floor(now / HOUR) * HOUR;
  return { fine: make(from.fine, now, FIVE), hourly: make(from.hourly, hour, HOUR), daily };
}
const at = (s: string) => new Date(s).getTime();
const NOW = at("2026-12-26T16:30:00+01:00");
const build = (c: Config, raw: RawStats, now = NOW) => buildModel(c, raw, now, TZ, "december", () => null);

describe("time", () => {
  it("finds midnight, also around the change of the clock", () => {
    expect(midnight(2026, 12, 26, TZ)).toBe(at("2026-12-26T00:00:00+01:00"));
    expect(midnight(2026, 3, 29, TZ)).toBe(at("2026-03-29T00:00:00+01:00"));
    expect(midnight(2026, 3, 30, TZ)).toBe(at("2026-03-30T00:00:00+02:00"));
    expect(midnight(2027, 1, 0, TZ)).toBe(at("2026-12-31T00:00:00+01:00"));
  });
});

describe("model", () => {
  const c = config({
    sources: [
      source({ energy_entity: "day", export_energy_entity: "back", price: 0.3, export_price: 0.05 }),
      source({ energy_entity: "night", price: 0.2 }), source({ kind: "solar", energy_entity: "sun" }),
    ],
    devices: [device({ id: "a", energy_entity: "dev" }), device({ id: "b", power_entity: "watt", parent_id: "a" })],
  });
  const raw = stats(NOW, { day: { change: () => 1 }, night: { change: () => 0.5 }, back: { change: () => 0.25 }, sun: { change: () => 0.75 }, dev: { change: () => 0.4 }, watt: { mean: () => 200 } });
  const m = build(c, raw);

  it("adds up today, with the running hour from the five-minute rows", () => {
    expect(m.totals.day.import).toBeCloseTo(1.5 * 16.5);
    expect(m.totals.day.solarUsed).toBeCloseTo(0.5 * 16.5);
    expect(m.totals.day.house).toBeCloseTo(2 * 16.5);
    expect(m.ranges.day.house[17]).toBeNull();
    expect(m.ranges.day.buckets).toHaveLength(24);
  });
  it("adds up the month", () => {
    expect(m.ranges.month.buckets).toHaveLength(31);
    expect(m.totals.month.house).toBeCloseTo(2 * (25 * 24 + 16.5));
  });
  it("calculates energy from power and does not count a nested device twice", () => {
    expect(m.totals.day.devices.b).toBeCloseTo(0.2 * 16.5);
    expect(m.totals.day.unmeasured).toBeCloseTo(1.6 * 16.5);
  });
  it("prices each register apart", () => {
    expect(m.money.day.cost).toBeCloseTo(16.5 * (0.3 + 0.1 - 0.0125));
    expect(m.money.day.perKwh).toBeCloseTo(0.4 / 1.5);
    expect(m.money.day.saved).toBeCloseTo(16.5 * (0.5 * (0.4 / 1.5) + 0.0125));
  });
  it("equals the usual when every hour is the same", () => {
    expect(m.compare.day.house).toBeCloseTo(0);
    expect(relative(m.totals.month.house, soFar(m.months[0].house, m.today))).toBeCloseTo(0, 5);
  });
  it("compares with every earlier month of a year", () => {
    const year = historySpan(NOW, TZ);
    expect(year).toEqual({ from: at("2025-12-01T00:00:00+01:00"), to: at("2026-11-01T00:00:00+01:00") });
    // November used twice as much as every other month.
    const twice = (ts: number) => (partsOf(ts, TZ).month === 11 ? 2 : 1);
    const y = build(c, stats(NOW, { day: { change: twice }, dev: { change: () => 0.4 } }, year.from));
    expect(y.months.map((x) => x.key).slice(0, 2)).toEqual(["2026-11", "2026-10"]);
    expect(y.months).toHaveLength(12);
    expect(y.months[11].key).toBe("2025-12");
    expect(y.months[0].house).toHaveLength(30);
    expect(total(y.months[0].house)).toBeCloseTo(2 * 720);
    expect(total(y.months[1].house)).toBeCloseTo(31 * 24 + 1); // the clock went back
    expect(relative(y.totals.month.house, soFar(y.months[0].house, y.today))).toBeCloseTo(-0.5);
    expect(relative(y.totals.month.house, soFar(y.months[2].house, y.today))).toBeCloseTo(0);
    expect(relative(y.totals.month.devices.a, soFar(y.months[0].devices.a, y.today))).toBeCloseTo(0);
    expect(y.months[0].unmeasured[0]).toBeCloseTo(1.6 * 24);
  });
  it("does not compare with days that were not recorded, and leaves empty months out", () => {
    // The helper starts its days at the first of the month, so drop the ones before the 10th.
    const raw10 = stats(NOW, { day: { change: () => 1 } }, at("2026-10-01T00:00:00+02:00"));
    raw10.daily.day = raw10.daily.day.filter((x) => x.start >= at("2026-10-10T00:00:00+02:00"));
    const gap = build(c, raw10);
    expect(gap.months.map((x) => x.key)).toEqual(["2026-11", "2026-10"]);
    expect(soFar(gap.months[1].house, gap.today)).toBeNull();
    expect(soFar(gap.months[0].house, gap.today)).toBeCloseTo(25 * 24 + 16.5);
  });
  it("compares the 31st with a whole shorter month", () => {
    expect(soFar(Array(30).fill(2), { key: "2026-12", day: 31, part: 0.5 })).toBe(60);
    expect(soFar(Array(31).fill(2), { key: "2026-12", day: 31, part: 0.5 })).toBe(61);
  });
  it("prices gas, water and earlier months, each day at its own price", () => {
    const p = config({ sources: [
      source({ energy_entity: "day", price_entity: "spot", export_energy_entity: "back", export_price: 0.05 }),
      source({ id: "g", kind: "gas", energy_entity: "gas", price: 1.2 }), source({ id: "w", kind: "water", energy_entity: "water" }),
    ] });
    // In cents: 30 in November, 20 in every other month.
    const spot = (ts: number) => (partsOf(ts, TZ).month === 11 ? 30 : 20);
    const y = buildModel(p, stats(NOW, { day: { change: () => 1 }, back: { change: () => 0.5 }, gas: { change: () => 0.1 }, water: { change: () => 0.1 }, spot: { mean: spot } }, historySpan(NOW, TZ).from),
      NOW, TZ, "december", () => null, () => 0.01);
    expect(y.money.month.gas).toBeCloseTo(0.12 * (25 * 24 + 16.5));
    expect(y.costs.month.water).toBeNull();
    // The running hour has no price of its own yet and takes today's average.
    expect(total(y.costs.month.import!)).toBeCloseTo(0.2 * (25 * 24 + 16.5));
    expect(total(y.months[0].costs.import!)).toBeCloseTo(0.3 * 720);
    expect(total(y.months[0].costs.export!)).toBeCloseTo(0.025 * 720);
    expect(total(y.months[2].costs.gas!)).toBeCloseTo(0.12 * 720);
  });
  it("compares the solar yield with usual and with an earlier month", () => {
    const p = config({ sources: [source({ energy_entity: "grid" }), source({ id: "z", kind: "solar", energy_entity: "sun" })] });
    const sun = (ts: number) => (partsOf(ts, TZ).month === 11 ? 2 : 1);
    const y = buildModel(p, stats(NOW, { grid: { change: () => 1 }, sun: { change: sun } }, historySpan(NOW, TZ).from), NOW, TZ, "december", () => null);
    expect(total(y.months[0].solar)).toBeCloseTo(2 * 720);
    expect(relative(y.totals.month.solar, soFar(y.months[0].solar, y.today))).toBeCloseTo(-0.5);
    expect(y.compare.day.solar).toBeCloseTo(0);
  });
  it("reads the unit of a price, and counts the capacity tariff", () => {
    expect(["EUR/kWh", "EUR/MWh", "ct/kWh", "EUR/m³", "EUR/L", undefined].map(priceScale)).toEqual([1, 0.001, 0.01, 1, 1000, 1]);
    const s = { peak_min_w: 2500, capacity_price_kw_year: 48 } as Config["settings"];
    expect(capacityCost(6000, s)).toBeCloseTo(24);
    expect(capacityCost(1000, s)).toBeCloseTo(10);
    expect(capacityCost(null, s)).toBeNull();
    expect(capacityCost(6000, { ...s, capacity_price_kw_year: null })).toBeNull();
  });
  it("asks for exactly the linked statistics", () => {
    expect(statisticIds(c).sort()).toEqual(["back", "day", "dev", "night", "sun", "watt"]);
  });
  it("draws 25 hours on the long day", () => {
    const now = at("2026-10-25T23:30:00+01:00");
    const long = build(c, stats(now, { day: { change: () => 1 } }), now);
    expect(long.ranges.day.buckets).toHaveLength(25);
    expect(long.totals.day.import).toBeCloseTo(24.5);
  });
  it("works with devices only, and with nothing at all", () => {
    const d = build(config({ devices: [device({ id: "a", energy_entity: "dev" })] }), raw);
    expect(d.totals.day.house).toBeCloseTo(0.4 * 16.5);
    expect(d.totals.day.unmeasured).toBeCloseTo(0);
    expect(build(config({}), { fine: {}, hourly: {}, daily: {} }).totals.day.house).toBe(0);
  });
  it("prefers a dynamic price", () => {
    const dyn = config({ sources: [source({ energy_entity: "day", price: 9, price_entity: "spot" })] });
    expect(build(dyn, stats(NOW, { day: { change: () => 1 }, spot: { mean: () => 0.1 } })).money.month.cost).toBeCloseTo(0.1 * (25 * 24 + 16.5));
  });
});

describe("live", () => {
  const s = (state: string, unit = "W") => ({ state, attributes: { unit_of_measurement: unit } });
  it("splits net power and leaves nested devices out", () => {
    const c = config({
      sources: [source({ power_entity: "g" }), source({ kind: "solar", power_entity: "z" })],
      devices: [device({ id: "a", power_entity: "a" }), device({ id: "b", power_entity: "b", parent_id: "a" })],
      phases: [{ id: "1", name: "L1", power_entity: "a", current_entity: null, voltage_entity: "v", energy_entity: null }],
    });
    const l = liveValues(c, { g: s("-1.5", "kW"), z: s("2", "kW"), a: s("230"), b: s("100"), v: s("230", "V") }, null);
    expect(l).toMatchObject({ import: 0, export: 1500, solar: 2000, house: 500, unmeasured: 270 });
    expect(l.phases["1"].a).toBeCloseTo(1);
    expect(liveValues(c, { g: s("unavailable") }, null).house).toBeNull();
  });
});

describe("import", () => {
  const st = (id: string, name: string, cls: string) => ({ entity_id: id, state: "1", attributes: { friendly_name: name, device_class: cls } });
  const hass: any = {
    states: Object.fromEntries([st("sensor.plug_energy", "Vaatwasser Energy", "energy"), st("sensor.plug_power", "Vaatwasser Power", "power"), st("sensor.p1_t1", "P1 Import dag", "energy")].map((x) => [x.entity_id, x])),
    entities: { "sensor.plug_energy": { device_id: "x" }, "sensor.plug_power": { device_id: "x" } },
  };
  const label = (k: string) => k;
  it("finds the matching power sensor and a clean name", () => {
    expect(powerSibling(hass, "sensor.plug_energy")).toBe("sensor.plug_power");
    expect(shortName("Vaatwasser Energy")).toBe("Vaatwasser");
    expect(shortName("Energy")).toBe("Energy");
  });
  it("reads the older layout with two registers and links the power once", () => {
    const prefs = {
      energy_sources: [{ type: "grid", flow_from: [{ stat_energy_from: "sensor.p1_t1", number_energy_price: 0.3 }, { stat_energy_from: "t2" }], flow_to: [{ stat_energy_to: "r1" }], power: [{ stat_rate: "p" }] }],
      device_consumption: [{ stat_consumption: "sensor.plug_energy", name: null }, { stat_consumption: "c2", name: "Kast", included_in_stat: "sensor.plug_energy" }],
    };
    const f = fromEnergyPrefs(prefs, hass, config({}), label);
    expect(f.sources.map((s) => [s.energy_entity, s.export_energy_entity, s.power_entity ?? null, s.price])).toEqual([["sensor.p1_t1", "r1", "p", 0.3], ["t2", null, null, null]]);
    expect(f.devices[0]).toMatchObject({ name: "Vaatwasser", power_entity: "sensor.plug_power", icon: "mdi:dishwasher" });
    const saved = f.devices.map((d, i) => device({ ...d, id: `n${i}` }));
    expect(parentLinks(prefs, saved)).toMatchObject([{ id: "n1", parent_id: "n0" }]);
    expect(fromEnergyPrefs(prefs, hass, config({ sources: f.sources.map((x) => source(x)), devices: saved }), label)).toEqual({ sources: [], devices: [] });
  });
  it("reads one meter per grid source and inverted power", () => {
    const f = fromEnergyPrefs({ energy_sources: [{ type: "grid", stat_energy_from: "i", stat_energy_to: "e", power_config: { stat_rate_inverted: "p" } }] }, hass, config({}), label);
    expect(f.sources).toMatchObject([{ energy_entity: "i", export_energy_entity: "e", power_entity: "p", power_inverted: true }]);
    expect(fromEnergyPrefs(null, hass, config({}), label).sources).toEqual([]);
  });
});
