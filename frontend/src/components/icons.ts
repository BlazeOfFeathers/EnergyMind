import type { Device, Kind } from "../types";

export const KIND_ICONS: Record<Kind, string> = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" };

const GUESSES: [RegExp, string][] = [
  [/laadpaal|laadstation|charger|wallbox|\bev\b|tesla|auto/i, "mdi:ev-station"],
  [/warmtepomp|heat.?pump/i, "mdi:heat-pump"],
  [/boiler|warm water|water.?heater/i, "mdi:water-boiler"],
  [/airco|air.?con|koeling|cooling/i, "mdi:air-conditioner"],
  [/droog|dryer/i, "mdi:tumble-dryer"],
  [/vaatwas|afwas|dishwash/i, "mdi:dishwasher"],
  [/wasmachine|washing|washer/i, "mdi:washing-machine"],
  [/diepvries|koelkast|vriezer|fridge|freezer/i, "mdi:fridge"],
  [/server|nas|rack|netwerk|network/i, "mdi:server"],
  [/ventil|\bfan\b|vmc/i, "mdi:fan"],
  [/oven|microgolf|magnetron|microwave/i, "mdi:microwave"],
  [/kook|inductie|stove|cook/i, "mdi:stove"],
  [/licht|verlichting|lamp|light/i, "mdi:lightbulb"],
  [/tv|televisie|media/i, "mdi:television"],
  [/computer|pc|bureau|desk/i, "mdi:desktop-tower-monitor"],
  [/pomp|pump|zwembad|pool/i, "mdi:pump"],
  [/verwarming|radiator|heater/i, "mdi:radiator"],
];
export const DEVICE_ICONS = ["mdi:power-plug", ...new Set(GUESSES.map(([, icon]) => icon)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"];

export const guessIcon = (name: string) => GUESSES.find(([re]) => re.test(name))?.[1] ?? "mdi:power-plug";
export const deviceIcon = (d: Pick<Device, "name" | "icon">) => d.icon || guessIcon(d.name);
