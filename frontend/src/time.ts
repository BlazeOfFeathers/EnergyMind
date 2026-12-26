/** Calendar arithmetic in Home Assistant's time zone, which can differ from the browser's. */
const cache = new Map<string, Intl.DateTimeFormat>();
const formatter = (tz: string) => {
  let f = cache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
    });
    cache.set(tz, f);
  }
  return f;
};

export interface Parts { year: number; month: number; day: number; hour: number; minute: number; second: number }

export const partsOf = (ts: number, tz: string): Parts => {
  const out: Record<string, number> = {};
  for (const p of formatter(tz).formatToParts(ts)) if (p.type !== "literal") out[p.type] = Number(p.value);
  return out as unknown as Parts;
};

/** Timestamp of midnight; day and month may run over (day 0 = last day of the month before). */
export const midnight = (year: number, month: number, day: number, tz: string): number => {
  const wanted = Date.UTC(year, month - 1, day);
  let ts = wanted;
  for (let i = 0; i < 2; i++) {
    const p = partsOf(ts, tz);
    ts += wanted - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  }
  return ts;
};

export const clock = (ts: number, tz: string): string => {
  const p = partsOf(ts, tz);
  return `${p.hour}:${String(p.minute).padStart(2, "0")}`;
};
