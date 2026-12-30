import { describe, expect, it } from "vitest";
import { cardOrder, CARDS, addGap, moveCard, removeGap } from "./layout";

const usual = CARDS.map((c) => c.id);

describe("the cards of the overview", () => {
  it("keep their usual order until someone changes it", () => {
    expect(cardOrder([])).toEqual(usual);
    expect(cardOrder(undefined)).toEqual(usual);
  });
  it("follow the saved order, and a new card goes behind its usual neighbour", () => {
    expect(cardOrder([...usual].reverse())).toEqual([...usual].reverse());
    const saved = ["devices", ...usual.filter((x) => x !== "devices" && x !== "costs"), "unknown"];
    const order = cardOrder(saved);
    expect(order[0]).toBe("devices");
    expect(order.indexOf("costs")).toBe(order.indexOf("water") + 1);
    expect(order).toHaveLength(usual.length);
  });
  it("move to the place of another card, both ways", () => {
    expect(moveCard(["gas", "water", "flow", "peak"], "gas", "flow")).toEqual(["water", "flow", "gas", "peak"]);
    expect(moveCard(["gas", "water", "flow", "peak"], "peak", "water")).toEqual(["gas", "peak", "water", "flow"]);
  });
  it("put the choice of period above the first card that uses it", () => {
    const saved = ["flow", "peak", "gas", "electricity", "costs"]; // from before there was such a card
    const order = cardOrder(saved);
    expect(order.indexOf("period")).toBe(order.indexOf("gas") - 1);
    expect(order.indexOf("live")).toBe(1);
    expect(cardOrder(["period", ...usual.filter((x) => x !== "period")])[0]).toBe("period");
  });

  it("keeps spots empty where they were put", () => {
    const start = { card_order: ["flow", "live"], card_widths: {}, card_hidden: [], default_range: "day" as const };
    const one = addGap(start, "flow");
    expect(one.card_order.slice(0, 3)).toEqual(["flow", "gap-1", "live"]);
    expect(one.card_widths).toEqual({ "gap-1": "third" });
    expect(cardOrder(one.card_order)).toEqual(one.card_order);
    const two = addGap(one, "live");
    expect(two.card_order.indexOf("gap-2")).toBe(3);
    expect(removeGap(two, "gap-1").card_order).not.toContain("gap-1");
    expect(removeGap(two, "gap-1").card_widths).toEqual({ "gap-2": "third" });
  });
});
