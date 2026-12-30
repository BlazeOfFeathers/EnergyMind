import { describe, expect, it } from "vitest";
import { endOf, periodAt, step, switchTo } from "./period";
import { midnight } from "./time";

const TZ = "Europe/Brussels";
const day = (y: number, m: number, d: number) => midnight(y, m, d, TZ);
const NOW = day(2026, 12, 30) + 10 * 3_600_000;

describe("stepping through time", () => {
  it("goes back a day or a month, and forward up to the current one", () => {
    const back = step({ view: "day", at: null }, -1, NOW, TZ);
    expect(back).toEqual({ view: "day", at: day(2026, 12, 29) });
    expect(step(back, 1, NOW, TZ).at).toBeNull();
    expect(step({ view: "day", at: null }, 1, NOW, TZ).at).toBeNull();
    expect(step({ view: "month", at: day(2026, 1, 1) }, -1, NOW, TZ).at).toBe(day(2025, 12, 1));
  });
  it("handles days of 23 and 25 hours", () => {
    expect(step({ view: "day", at: day(2026, 3, 30) }, -1, NOW, TZ).at).toBe(day(2026, 3, 29));
    expect(step({ view: "day", at: day(2026, 10, 25) }, 1, NOW, TZ).at).toBe(day(2026, 10, 26));
    expect(endOf("day", day(2026, 10, 25), TZ) - day(2026, 10, 25)).toBe(25 * 3_600_000);
  });
  it("switches between a day and its month", () => {
    expect(switchTo({ view: "day", at: day(2026, 11, 12) }, "month", NOW, TZ)).toEqual({ view: "month", at: day(2026, 11, 1) });
    expect(switchTo({ view: "day", at: day(2026, 12, 12) }, "month", NOW, TZ)).toEqual({ view: "month", at: null });
    expect(switchTo({ view: "month", at: day(2026, 11, 1) }, "day", NOW, TZ)).toEqual({ view: "day", at: day(2026, 11, 30) });
    expect(switchTo({ view: "month", at: null }, "day", NOW, TZ)).toEqual({ view: "day", at: null });
  });
  it("does not go into the future", () => {
    expect(periodAt("day", day(2027, 2, 1), NOW, TZ).at).toBeNull();
  });
});
