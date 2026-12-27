import { describe, expect, it } from "vitest";
import { cardOrder, CARDS, cardView, moveCard } from "./layout";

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
    expect(order.indexOf("costs")).toBe(order.indexOf("tips") + 1);
    expect(order).toHaveLength(usual.length);
  });
  it("move to the place of another card, both ways", () => {
    expect(moveCard(["gas", "water", "flow", "peak"], "gas", "flow")).toEqual(["water", "flow", "gas", "peak"]);
    expect(moveCard(["gas", "water", "flow", "peak"], "peak", "water")).toEqual(["gas", "peak", "water", "flow"]);
  });
  it("open on their own view, else on the default one", () => {
    expect(cardView("gas", { card_views: { gas: "month" }, default_range: "day" })).toBe("month");
    expect(cardView("water", { card_views: { gas: "month" }, default_range: "now" })).toBe("now");
    expect(cardView("costs", { card_views: {}, default_range: "now" })).toBe("day");
    expect(cardView("flow", { card_views: {}, default_range: "month" })).toBe("now");
    expect(cardView("flow", { card_views: { flow: "month" }, default_range: "day" })).toBe("month");
  });
});
