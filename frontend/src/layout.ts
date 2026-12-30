/** Which cards the overview has and in what order. A card shows either the present or the chosen period, never both. */
import type { Settings } from "./types";

export type Card = "flow" | "live" | "tips" | "period" | "electricity" | "solar" | "gas" | "water" | "costs" | "devices" | "peak" | "phases";
/** A spot that is left empty on purpose. */
export type Gap = `gap-${number}`;
export type Item = Card | Gap;
export const isGap = (id: string): id is Gap => id.startsWith("gap-");
export type Layout = Pick<Settings, "card_order" | "card_widths" | "card_hidden" | "default_range">;
/** How much of a row a card takes; without a choice it shares the row with its neighbours. */
export const WIDTHS = ["third", "half", "two_thirds", "full"] as const;

/** In the usual order. Small ones fit three in a row, medium ones two, large ones fill the row. */
export const CARDS: { id: Card; size: "s" | "m" | "l"; shows?: "now" | "period" }[] = [
  { id: "flow", size: "m", shows: "now" },
  { id: "live", size: "m", shows: "now" },
  { id: "tips", size: "l", shows: "now" },
  { id: "period", size: "l" }, // where the day or month is chosen
  { id: "electricity", size: "m", shows: "period" },
  { id: "solar", size: "s", shows: "period" },
  { id: "gas", size: "s", shows: "period" },
  { id: "water", size: "s", shows: "period" },
  { id: "costs", size: "l", shows: "period" },
  { id: "devices", size: "l", shows: "period" },
  { id: "peak", size: "m" },
  { id: "phases", size: "m", shows: "now" },
];
const usual = CARDS.map((c) => c.id);

/** The saved order. A card that is not in it comes after the one it usually follows; the choice of period above the first card that uses it. */
export function cardOrder(saved: string[] | undefined): Item[] {
  const order = [...new Set(saved)].filter((id): id is Item => isGap(id) || usual.includes(id as Card));
  usual.forEach((id, i) => {
    if (order.includes(id)) return;
    const first = id === "period" ? order.findIndex((x) => CARDS.find((c) => c.id === x)?.shows === "period") : -1;
    order.splice(first >= 0 ? first : i ? order.indexOf(usual[i - 1]) + 1 : 0, 0, id);
  });
  return order;
}

/** Put a card where another one is; the rest moves up. */
export function moveCard(order: Item[], id: Item, to: Item): Item[] {
  const at = order.indexOf(to);
  const rest = order.filter((x) => x !== id);
  return [...rest.slice(0, at), id, ...rest.slice(at)];
}

/** Leave a spot empty after a card. */
export function addGap(layout: Layout, after: Item): Layout {
  const order = cardOrder(layout.card_order);
  const id: Gap = `gap-${1 + Math.max(0, ...order.filter(isGap).map((x) => Number(x.slice(4))))}`;
  order.splice(order.indexOf(after) + 1, 0, id);
  return { ...layout, card_order: order, card_widths: { ...layout.card_widths, [id]: "third" } };
}

export function removeGap(layout: Layout, id: Item): Layout {
  const { [id]: _, ...card_widths } = layout.card_widths;
  return { ...layout, card_order: layout.card_order.filter((x) => x !== id), card_widths };
}
