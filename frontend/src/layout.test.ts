import { describe, expect, it } from "vitest";
import { cardOrder, CARDS, moveCard } from "./layout";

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
});
