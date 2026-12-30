/** Which cards the overview has and in what order. A card shows either the present or the chosen period, never both. */
import type { Settings } from "./types";

export type Card = "flow" | "live" | "tips" | "period" | "electricity" | "solar" | "gas" | "water" | "costs" | "devices" | "peak" | "phases";
export type Layout = Pick<Settings, "card_order" | "default_range">;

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
export function cardOrder(saved: string[] | undefined): Card[] {
  const order = usual.filter((id) => saved?.includes(id)).sort((a, b) => saved!.indexOf(a) - saved!.indexOf(b));
  usual.forEach((id, i) => {
    if (order.includes(id)) return;
    const first = id === "period" ? order.findIndex((x) => CARDS.find((c) => c.id === x)!.shows === "period") : -1;
    order.splice(first >= 0 ? first : i ? order.indexOf(usual[i - 1]) + 1 : 0, 0, id);
  });
  return order;
}

/** Put a card where another one is; the rest moves up. */
export function moveCard(order: Card[], id: Card, to: Card): Card[] {
  const at = order.indexOf(to);
  const rest = order.filter((x) => x !== id);
  return [...rest.slice(0, at), id, ...rest.slice(at)];
}
