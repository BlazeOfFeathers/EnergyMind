/**
 * Turns the linked sensors and Home Assistant's statistics into the numbers on the screen.
 * No drawing here and no Home Assistant objects beyond their data, so it is easy to test.
 */
import type { StatRow, Stats } from "./api";
import { clock, midnight, partsOf } from "./time";
import type { Config, Device, Phase, Range, Source } from "./types";

export const HOUR = 3_600_000;
export const FIVE = 300_000;

/** What to read a quantity from: a meter that counts up, else the average of a power sensor. */
interface Ref { energy: string | null; power: string | null; sign?: 1 | -1; clip?: boolean }

export type Values = (number | null)[]; // null = not yet
export interface Bucket { start: number; end: number; tick: string; title: string }
export interface Series {
  buckets: Bucket[];
  import: Values; export: Values; solar: Values;
  house: Values; solarUsed: Values;
  gas: Values; water: Values;
  devices: Record<string, Values>;
  unmeasured: Values;
  phases: Record<string, Values>;
}
export interface Totals {
  import: number; export: number; solar: number; house: number; solarUsed: number; gas: number; water: number;
  devices: Record<string, number>; unmeasured: number; phases: Record<string, number>;
}
export interface Money { cost: number | null; saved: number | null; perKwh: number | null; gas: number | null; water: number | null }
/** Money per bucket; null as a whole when no price is set. The export is what you earn. */
export interface Costs { import: Values | null; export: Values | null; gas: Values | null; water: Values | null }
export interface Compare { house: number | null; solar: number | null; gas: number | null; water: number | null }
/** An earlier month, day by day. Null = nothing recorded that day. */
export interface Month {
  key: string; // "2026-11"
  house: Values; solar: Values; gas: Values; water: Values; unmeasured: Values;
  devices: Record<string, Values>;
  costs: Costs;
}
export interface Model {
  ranges: Record<Range, Series>;
  totals: Record<Range, Totals>;
  money: { day: Money; month: Money };
  costs: { day: Costs; month: Costs };
  compare: { day: Compare };
  /** Earlier months with anything recorded, newest first. */
  months: Month[];
  /** How far this month is: its day, and the part of that day that has passed. */
  today: { key: string; day: number; part: number };
  hasSun: boolean;
}
export interface RawStats { fine: Stats; hourly: Stats; daily: Stats }

export const total = (v: Values): number => v.reduce<number>((a, b) => a + (b ?? 0), 0);
const plus = (list: Values[], n: number): Values =>
  Array.from({ length: n }, (_, i) => (list.length ? list.reduce<number | null>((a, v) => (v[i] === null ? a : (a ?? 0) + v[i]!), null) : 0));
const zip = (a: Values, b: Values, f: (x: number, y: number) => number): Values => a.map((x, i) => (x === null ? null : f(x, b[i] ?? 0)));

export const importRef = (s: Source): Ref => ({ energy: s.energy_entity, power: s.power_entity, sign: s.power_inverted ? -1 : 1, clip: true });
export const exportRef = (s: Source): Ref =>
  s.export_energy_entity || s.export_power_entity
    ? { energy: s.export_energy_entity, power: s.export_power_entity, clip: true }
    : { energy: null, power: s.energy_entity ? null : s.power_entity, sign: s.power_inverted ? 1 : -1, clip: true };
const plainRef = (x: Source | Device | Phase): Ref => ({ energy: x.energy_entity, power: x.power_entity, clip: true });
const volumeRef = (s: Source): Ref => ({ energy: s.energy_entity, power: null });

/** Every statistic the dashboard needs. */
export const statisticIds = (c: Config): string[] => {
  const ids = new Set<string>();
  const add = (r: Ref) => { const id = r.energy ?? r.power; if (id) ids.add(id); };
  for (const s of c.sources) {
    if (s.kind === "grid") { add(importRef(s)); add(exportRef(s)); }
    else add(s.kind === "solar" ? plainRef(s) : volumeRef(s));
    if (s.price_entity) ids.add(s.price_entity);
    if (s.export_price_entity) ids.add(s.export_price_entity);
  }
  for (const x of [...c.devices, ...c.phases]) add(plainRef(x));
  return [...ids];
};

/** When to fetch from: two hours of five-minute rows, eight days of hours, and days from last month on. */
export const fetchStarts = (now: number, tz: string) => {
  const p = partsOf(now, tz);
  return {
    fine: Math.floor(now / HOUR) * HOUR - HOUR,
    hourly: midnight(p.year, p.month, p.day - 7, tz),
    daily: midnight(p.year, p.month - 1, 1, tz),
  };
};

/** Turns a price sensor's unit into a price per kWh or m³: per MWh, per litre, or in cents. */
export const priceScale = (unit: string | undefined): number => {
  const u = (unit ?? "").toLowerCase().replace(/ /g, "");
  const per = u.endsWith("/mwh") ? 0.001 : u.endsWith("/l") ? 1000 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(u) ? per * 0.01 : per;
};
/** A month's capacity tariff: its peak, or the minimum, times the yearly price over twelve months. */
export const capacityCost = (peakW: number | null | undefined, s: Config["settings"]): number | null =>
  s.capacity_price_kw_year && peakW ? (Math.max(peakW, s.peak_min_w || 0) / 1000) * (s.capacity_price_kw_year / 12) : null;

/** The earlier months to compare with: a year back, up to where the regular statistics start. */
export const HISTORY = 12;
export const historySpan = (now: number, tz: string) => {
  const p = partsOf(now, tz);
  return { from: midnight(p.year, p.month - HISTORY, 1, tz), to: midnight(p.year, p.month - 1, 1, tz) };
};

/** The same days of an earlier month as have passed this month; null when one of them was not recorded. */
export const soFar = (v: Values, today: Model["today"]): number | null => {
  const until = Math.min(today.day, v.length);
  let sum = 0;
  for (let i = 0; i < until; i++) {
    if (v[i] === null) return null;
    sum += v[i]! * (i + 1 === today.day ? today.part : 1);
  }
  return sum;
};
export const relative = (mine: number, usual: number | null) => (usual && usual > 0.005 ? mine / usual - 1 : null);

type Lookup = Record<string, Map<number, StatRow>>;
const lookup = (stats: Stats): Lookup =>
  Object.fromEntries(Object.entries(stats).map(([id, rows]) => [id, new Map(rows.map((r) => [r.start, r]))]));

class Reader {
  private fine: Lookup;
  private hourly: Lookup;
  private daily: Lookup;
  constructor(raw: RawStats, private now: number) {
    this.fine = lookup(raw.fine);
    this.hourly = lookup(raw.hourly);
    this.daily = lookup(raw.daily);
  }

  private row(ref: Ref, row: StatRow | undefined, hours: number): number | null {
    if (!row) return null;
    const v = ref.energy ? row.change : row.mean === null || row.mean === undefined ? null : ((row.mean * (ref.sign ?? 1)) / 1000) * hours;
    if (v === null || v === undefined) return null;
    return Math.max(0, v); // a meter that was reset or corrected must not draw a bar downwards
  }

  fineValue(ref: Ref, start: number): number | null {
    return this.row(ref, this.fine[(ref.energy ?? ref.power)!]?.get(start), 1 / 12);
  }

  /** An hour; the newest one is not in the hourly statistics yet, so add up its five-minute rows. */
  hour(ref: Ref, start: number): number | null {
    const known = this.row(ref, this.hourly[(ref.energy ?? ref.power)!]?.get(start), 1);
    if (known !== null) return known;
    let sum: number | null = null;
    for (let t = start; t < Math.min(start + HOUR, this.now); t += FIVE) {
      const v = this.fineValue(ref, t);
      if (v !== null) sum = (sum ?? 0) + v;
    }
    return sum;
  }

  day(ref: Ref, start: number, end: number): number | null {
    return this.row(ref, this.daily[(ref.energy ?? ref.power)!]?.get(start), (end - start) / HOUR);
  }

  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(id: string, bucket: Bucket, range: Range): number | null {
    return this.meanAt(id, bucket.start, range === "month");
  }

  meanAt(id: string, start: number, daily: boolean): number | null {
    return (daily ? this.daily : this.hourly)[id]?.get(start)?.mean ?? null;
  }
}

const dayHours = (start: number, end: number): number[] => Array.from({ length: Math.round((end - start) / HOUR) }, (_, i) => start + i * HOUR);

export function buildModel(c: Config, raw: RawStats, now: number, tz: string, monthName: string, states: (id: string) => number | null, scale: (id: string) => number = () => 1): Model {
  const read = new Reader(raw, now);
  const p = partsOf(now, tz);
  const today = midnight(p.year, p.month, p.day, tz);
  const tomorrow = midnight(p.year, p.month, p.day + 1, tz);
  const hours = dayHours(today, tomorrow);
  const daysInMonth = new Date(Date.UTC(p.year, p.month, 0)).getUTCDate();
  const dayStart = (d: number) => midnight(p.year, p.month, d, tz);

  const lastFive = Math.floor(now / FIVE) * FIVE;
  const buckets: Record<Range, Bucket[]> = {
    now: Array.from({ length: 12 }, (_, i) => {
      const start = lastFive - (12 - i) * FIVE;
      return { start, end: start + FIVE, tick: i % 2 ? clock(start + FIVE, tz) : "", title: `${clock(start, tz)}–${clock(start + FIVE, tz)}` };
    }),
    day: hours.map((start) => {
      const h = partsOf(start, tz).hour;
      return { start, end: start + HOUR, tick: h % 3 === 0 ? `${h}` : "", title: `${h}:00–${(h + 1) % 24}:00` };
    }),
    month: Array.from({ length: daysInMonth }, (_, i) => ({
      start: dayStart(i + 1), end: dayStart(i + 2), tick: i === 0 || (i + 1) % 5 === 0 ? `${i + 1}` : "", title: `${i + 1} ${monthName}`,
    })),
  };

  const values = (ref: Ref, range: Range): Values => {
    if (!ref.energy && !ref.power) return buckets[range].map((b) => (b.start <= now ? 0 : null));
    if (range === "now") {
      // The newest five minutes may still be on their way: leave them open rather than drawing a zero.
      return buckets.now.map((b, i) => read.fineValue(ref, b.start) ?? (i >= 10 ? null : 0));
    }
    if (range === "day") return hours.map((h) => (h > now ? null : (read.hour(ref, h) ?? 0)));
    return buckets.month.map((b, i) => {
      if (b.start > now) return null;
      if (i + 1 === p.day) return hours.reduce((a, h) => a + (h > now ? 0 : (read.hour(ref, h) ?? 0)), 0);
      return read.day(ref, b.start, b.end) ?? 0;
    });
  };

  const of = (kind: Source["kind"]) => c.sources.filter((s) => s.kind === kind);
  const grid = of("grid");
  const solar = of("solar");
  const top = c.devices.filter((d) => !d.parent_id);

  const series = (range: Range): Series => {
    const n = buckets[range].length;
    const sum = (refs: Ref[]) => {
      const s = plus(refs.map((r) => values(r, range)), n);
      return s.map((v, i) => (buckets[range][i].start > now ? null : v));
    };
    const devices = Object.fromEntries(c.devices.map((d) => [d.id, values(plainRef(d), range)]));
    const imp = sum(grid.map(importRef));
    const exp = sum(grid.map(exportRef));
    const sun = sum(solar.map(plainRef));
    const measured = plus(top.map((d) => devices[d.id]), n);
    const solarUsed = zip(sun, exp, (s, e) => Math.max(0, s - e));
    // Without a grid meter the devices are all we know of the house.
    const house = grid.length ? zip(imp, solarUsed, (i, s) => i + s) : buckets[range].map((b, i) => (b.start > now ? null : measured[i]));
    return {
      buckets: buckets[range], import: imp, export: exp, solar: sun, house, solarUsed,
      gas: sum(of("gas").map(volumeRef)), water: sum(of("water").map(volumeRef)),
      devices, unmeasured: zip(house, measured, (h, m) => Math.max(0, h - m)),
      phases: Object.fromEntries(c.phases.map((f) => [f.id, values(plainRef(f), range)])),
    };
  };
  const ranges: Record<Range, Series> = { now: series("now"), day: series("day"), month: series("month") };

  const totals = Object.fromEntries((["now", "day", "month"] as Range[]).map((r) => {
    const s = ranges[r];
    const each = (x: Record<string, Values>) => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, total(v)]));
    return [r, {
      import: total(s.import), export: total(s.export), solar: total(s.solar), house: total(s.house), solarUsed: total(s.solarUsed),
      gas: total(s.gas), water: total(s.water), devices: each(s.devices), unmeasured: total(s.unmeasured), phases: each(s.phases),
    }];
  })) as Record<Range, Totals>;

  // ---- money ----
  const known = (mean: number | null, entity: string): number | null => {
    const v = mean ?? states(entity) ?? read.meanAt(entity, today, true);
    return v === null ? null : v * scale(entity);
  };
  const price = (fixed: number | null, entity: string | null, b: Bucket, range: Range): number | null =>
    entity ? known(read.mean(entity, b, range), entity) : fixed;
  const priced = (s: Source, exported: boolean) => (exported ? s.export_price !== null || !!s.export_price_entity : s.price !== null || !!s.price_entity);
  /** Every kWh or m³ at the price of its own hour or day; today at its hours, also in the month. */
  const costs = (sources: Source[], refOf: (s: Source) => Ref, range: "day" | "month", exported = false): Values | null => {
    const list = sources.filter((s) => priced(s, exported));
    if (!list.length) return null;
    const of = (s: Source, v: number | null, b: Bucket, r: Range) => {
      const each = exported ? price(s.export_price, s.export_price_entity, b, r) : price(s.price, s.price_entity, b, r);
      return v === null || each === null ? null : v * each;
    };
    const out = plus(list.map((s) => values(refOf(s), range).map((v, i) => of(s, v, buckets[range][i], range))), buckets[range].length);
    if (range === "month") out[p.day - 1] = total(costs(sources, refOf, "day", exported)!);
    return out;
  };
  const costsOf = (range: "day" | "month"): Costs => ({
    import: costs(grid, importRef, range), export: costs(grid, exportRef, range, true),
    gas: costs(of("gas"), volumeRef, range), water: costs(of("water"), volumeRef, range),
  });
  const allCosts = { day: costsOf("day"), month: costsOf("month") };
  const moneyOf = (range: "day" | "month"): Money => {
    const sum = (v: Values | null) => (v ? total(v) : null);
    const k = allCosts[range];
    const paid = sum(k.import);
    const bought = totals[range].import;
    // Average price per kWh; without any import the plain price of the first priced meter.
    const first = grid.find((s) => priced(s, false));
    const perKwh = paid !== null && bought > 0.01 ? paid / bought : first ? price(first.price, first.price_entity, buckets[range][0], range) : null;
    const earned = sum(k.export);
    return {
      cost: paid === null ? null : paid - (earned ?? 0), perKwh,
      saved: solar.length && perKwh !== null ? totals[range].solarUsed * perKwh + (earned ?? 0) : null,
      gas: sum(k.gas), water: sum(k.water),
    };
  };

  // ---- "compared with usual": the same hours of the last seven days ----
  const elapsedHours = hours.filter((h) => h <= now).length;
  const partHour = (now - hours[elapsedHours - 1]) / HOUR;
  const usualDay = (refs: { ref: Ref; sign: 1 | -1 }[]): number | null => {
    let sum = 0;
    let days = 0;
    for (let back = 1; back <= 7; back++) {
      const start = midnight(p.year, p.month, p.day - back, tz);
      let day: number | null = null;
      for (let i = 0; i < elapsedHours; i++) {
        for (const { ref, sign } of refs) {
          const v = read.hour(ref, start + i * HOUR);
          if (v !== null) day = (day ?? 0) + sign * v * (i === elapsedHours - 1 ? partHour : 1);
        }
      }
      if (day !== null) { sum += day; days++; }
    }
    return days >= 3 ? sum / days : null;
  };
  const signed = (refs: Ref[], sign: 1 | -1 = 1) => refs.filter((r) => r.energy || r.power).map((ref) => ({ ref, sign }));
  const houseRefs = grid.length
    ? [...signed(grid.map(importRef)), ...signed(solar.map(plainRef)), ...signed(grid.map(exportRef), -1)]
    : signed(top.map(plainRef));
  const compareDay: Compare = {
    house: relative(totals.day.house, usualDay(houseRefs)),
    solar: relative(totals.day.solar, usualDay(signed(solar.map(plainRef)))),
    gas: relative(totals.day.gas, usualDay(signed(of("gas").map(volumeRef)))),
    water: relative(totals.day.water, usualDay(signed(of("water").map(volumeRef)))),
  };

  // ---- earlier months ----
  const month = (back: number): Month => {
    const first = new Date(Date.UTC(p.year, p.month - 1 - back, 1));
    const length = new Date(Date.UTC(p.year, p.month - back, 0)).getUTCDate();
    const starts = Array.from({ length: length + 1 }, (_, i) => midnight(p.year, p.month - back, i + 1, tz));
    const days = (ref: Ref): Values => starts.slice(0, -1).map((start, i) => (ref.energy || ref.power ? read.day(ref, start, starts[i + 1]) : null));
    const recorded = (refs: Ref[]): Values => (refs.length ? plus(refs.map(days), length) : Array(length).fill(null));
    const paid = (sources: Source[], refOf: (s: Source) => Ref, exported = false): Values | null => {
      const list = sources.filter((s) => priced(s, exported));
      return !list.length ? null : plus(list.map((s) => {
        const entity = exported ? s.export_price_entity : s.price_entity;
        return days(refOf(s)).map((v, i) => {
          const each = entity ? known(read.meanAt(entity, starts[i], true), entity) : exported ? s.export_price : s.price;
          return v === null || each === null ? null : v * each;
        });
      }), length);
    };
    const devices = Object.fromEntries(c.devices.map((d) => [d.id, days(plainRef(d))]));
    const measured: Values = top.length ? plus(top.map((d) => devices[d.id]), length) : Array(length).fill(null);
    const sun = recorded(solar.map(plainRef));
    const returned = recorded(grid.map(exportRef));
    const house = grid.length ? recorded(grid.map(importRef)).map((v, i) => (v === null ? null : v + Math.max(0, (sun[i] ?? 0) - (returned[i] ?? 0)))) : measured;
    return {
      key: first.toISOString().slice(0, 7), house, solar: sun, devices, unmeasured: zip(house, measured, (h, m) => Math.max(0, h - m)),
      gas: recorded(of("gas").map(volumeRef)), water: recorded(of("water").map(volumeRef)),
      costs: { import: paid(grid, importRef), export: paid(grid, exportRef, true), gas: paid(of("gas"), volumeRef), water: paid(of("water"), volumeRef) },
    };
  };
  const months = Array.from({ length: HISTORY }, (_, i) => month(i + 1))
    .filter((x) => [x.house, x.solar, x.gas, x.water].some((v) => v.some((d) => d !== null)));

  return {
    ranges, totals, costs: allCosts, hasSun: solar.length > 0,
    money: { day: moneyOf("day"), month: moneyOf("month") },
    compare: { day: compareDay }, months,
    today: { key: `${p.year}-${String(p.month).padStart(2, "0")}`, day: p.day, part: (now - today) / (tomorrow - today) },
  };
}

// ---- live values ----
const POWER_UNITS: Record<string, number> = { mW: 0.001, W: 1, kW: 1000, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 };
type States = Record<string, { state: string; attributes: Record<string, any> } | undefined>;

export const stateNumber = (states: States, id: string | null | undefined): number | null => {
  const s = id ? states[id] : undefined;
  if (!s || s.state === "" || Number.isNaN(Number(s.state))) return null;
  return Number(s.state);
};
export const statePower = (states: States, id: string | null | undefined): number | null => {
  const v = stateNumber(states, id);
  return v === null ? null : v * (POWER_UNITS[states[id!]!.attributes.unit_of_measurement] ?? 1);
};

export interface LiveValues {
  import: number | null; export: number; solar: number; house: number | null;
  devices: Record<string, number | null>; unmeasured: number | null;
  phases: Record<string, { w: number | null; a: number | null; v: number | null }>;
}

/** The present power of everything; a meter without power sensor falls back on its newest five minutes. */
export function liveValues(c: Config, states: States, model: Model | null): LiveValues {
  const recent = (v?: Values): number | null => {
    const known = (v ?? []).filter((x): x is number => x !== null);
    return known.length ? known[known.length - 1] * 12000 : null;
  };
  let imp: number | null = null;
  let exp = 0;
  let solar = 0;
  const grid = c.sources.filter((s) => s.kind === "grid");
  for (const s of grid) {
    const raw = statePower(states, s.power_entity);
    if (raw === null) continue;
    const w = s.power_inverted ? -raw : raw;
    imp = (imp ?? 0) + Math.max(0, w);
    exp += s.export_power_entity ? Math.abs(statePower(states, s.export_power_entity) ?? 0) : Math.max(0, -w);
  }
  const now = model?.ranges.now;
  if (grid.length && !grid.some((s) => s.power_entity)) { imp = recent(now?.import); exp = recent(now?.export) ?? 0; }
  const suns = c.sources.filter((s) => s.kind === "solar");
  if (suns.some((s) => s.power_entity)) for (const s of suns) solar += Math.max(0, statePower(states, s.power_entity) ?? 0);
  else if (suns.length) solar = recent(now?.solar) ?? 0;

  const devices = Object.fromEntries(c.devices.map((d) => [d.id, d.power_entity ? statePower(states, d.power_entity) : recent(now?.devices[d.id])]));
  const measured = c.devices.filter((d) => !d.parent_id).reduce((a, d) => a + Math.max(0, devices[d.id] ?? 0), 0);
  const house = grid.length ? (imp === null ? null : Math.max(0, imp - exp + solar)) : c.devices.length ? measured : null;
  const phases = Object.fromEntries(c.phases.map((f) => {
    const v = stateNumber(states, f.voltage_entity);
    let w = f.power_entity ? statePower(states, f.power_entity) : null;
    let a = stateNumber(states, f.current_entity);
    if (a !== null && states[f.current_entity!]?.attributes.unit_of_measurement === "mA") a /= 1000;
    if (a === null && w !== null) a = Math.abs(w) / (v || 230);
    if (w === null && a !== null) w = a * (v || 230);
    return [f.id, { w, a, v }];
  }));
  return { import: imp, export: exp, solar, house, devices, unmeasured: house === null ? null : Math.max(0, house - measured), phases };
}
