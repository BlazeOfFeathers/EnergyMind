/** The day or month the overview shows, and stepping through time. */
import { midnight, partsOf } from "./time";
import type { View } from "./types";

/** `at` is where the day or month starts; null = the current one, which moves along with the clock. */
export interface Period { view: View; at: number | null }

export const startOf = (view: View, ts: number, tz: string): number => {
  const p = partsOf(ts, tz);
  return midnight(p.year, p.month, view === "day" ? p.day : 1, tz);
};
/** The first moment after it. */
export const endOf = (view: View, start: number, tz: string): number => {
  const p = partsOf(start, tz);
  return view === "day" ? midnight(p.year, p.month, p.day + 1, tz) : midnight(p.year, p.month + 1, 1, tz);
};
/** The day or month that holds a moment; never one in the future. */
export const periodAt = (view: View, ts: number, now: number, tz: string): Period => {
  const start = startOf(view, ts, tz);
  return { view, at: start >= startOf(view, now, tz) ? null : start };
};
export const step = (p: Period, by: 1 | -1, now: number, tz: string): Period => {
  const start = p.at ?? startOf(p.view, now, tz);
  return periodAt(p.view, by < 0 ? start - 1 : endOf(p.view, start, tz), now, tz);
};
/** From a day to its month, and from a month to its last day. */
export const switchTo = (p: Period, view: View, now: number, tz: string): Period =>
  p.at === null || p.view === view ? { view, at: p.view === view ? p.at : null } : periodAt(view, endOf(p.view, p.at, tz) - 1, now, tz);
