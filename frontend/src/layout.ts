/** Which cards the overview has, in what order, and what each one shows when it opens. */
import type { Range, Settings } from "./types";

export type Card = "electricity" | "solar" | "gas" | "water" | "flow" | "tips" | "costs" | "peak" | "phases" | "devices";
export type Layout = Pick<Settings, "card_order" | "card_views">;

/** In the usual order. Small ones fit three in a row, medium ones two, large ones fill the row. */
export const CARDS: { id: Card; size: "s" | "m" | "l"; views: Range[] }[] = [
  { id: "electricity", size: "m", views: ["now", "day", "month"] },
  { id: "flow", size: "m", views: ["now", "day", "month"] },
  { id: "solar", size: "s", views: ["now", "day", "month"] },
  { id: "gas", size: "s", views: ["now", "day", "month"] },
  { id: "water", size: "s", views: ["now", "day", "month"] },
  { id: "tips", size: "l", views: [] },
  { id: "costs", size: "l", views: ["day", "month"] },
  { id: "peak", size: "m", views: [] },
  { id: "phases", size: "m", views: ["now", "day", "month"] },
  { id: "devices", size: "l", views: ["now", "day", "month"] },
];
/** These are about the present moment, unless the card itself is set to something else. */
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

/** What a card shows when the panel opens. */
export function cardView(id: Card, settings: Pick<Settings, "card_views" | "default_range">): Range {
  const views = CARDS.find((c) => c.id === id)!.views;
  const own = settings.card_views?.[id];
  if (own && views.includes(own)) return own;
  if (LIVE.includes(id)) return "now";
  return views.includes(settings.default_range) ? settings.default_range : (views[0] ?? "now");
}
