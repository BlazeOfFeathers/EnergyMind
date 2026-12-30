/** Which cards the overview has, in what order, and which ones open on the present. */
import type { Settings } from "./types";

export type Card = "electricity" | "solar" | "gas" | "water" | "flow" | "tips" | "costs" | "peak" | "phases" | "devices";
export type Layout = Pick<Settings, "card_order" | "card_views" | "default_range">;

/** In the usual order. Small ones fit three in a row, medium ones two, large ones fill the row. `live`: can show the present too. */
export const CARDS: { id: Card; size: "s" | "m" | "l"; live?: true }[] = [
  { id: "electricity", size: "m", live: true },
  { id: "flow", size: "m", live: true },
  { id: "solar", size: "s" },
  { id: "gas", size: "s" },
  { id: "water", size: "s" },
  { id: "tips", size: "l" },
  { id: "costs", size: "l" },
  { id: "peak", size: "m" },
  { id: "phases", size: "m", live: true },
  { id: "devices", size: "l", live: true },
];
/** These open on the present, unless the card itself is set to follow the period. */
const LIVE: Card[] = ["flow", "phases"];
const usual = CARDS.map((c) => c.id);

/** The saved order; a card that is not in it comes after the one it usually follows. */
export function cardOrder(saved: string[] | undefined): Card[] {
  const order = usual.filter((id) => saved?.includes(id)).sort((a, b) => saved!.indexOf(a) - saved!.indexOf(b));
  usual.forEach((id, i) => {
    if (!order.includes(id)) order.splice(i ? order.indexOf(usual[i - 1]) + 1 : 0, 0, id);
  });
  return order;
}

/** Put a card where another one is; the rest moves up. */
export function moveCard(order: Card[], id: Card, to: Card): Card[] {
  const at = order.indexOf(to);
  const rest = order.filter((x) => x !== id);
  return [...rest.slice(0, at), id, ...rest.slice(at)];
}

/** Whether a card opens on the present instead of on the chosen day or month. */
export function opensLive(id: Card, settings: Pick<Settings, "card_views">): boolean {
  if (!CARDS.find((c) => c.id === id)!.live) return false; // also when it was set to "now" before 0.9.0
  const own = settings.card_views?.[id];
  return own ? own === "now" : LIVE.includes(id);
}
