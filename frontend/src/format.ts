let LOCALE = "nl-BE";
let CURRENCY = "EUR";
export const setLocale = (language: string, currency?: string) => {
  LOCALE = language.toLowerCase().startsWith("nl") ? "nl-BE" : language || "en-GB";
  CURRENCY = currency || "EUR";
};
export const locale = () => LOCALE;

export const num = (v: number | null | undefined, digits = 0): string =>
  v === null || v === undefined || !Number.isFinite(v)
    ? "–"
    : v.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** "november", or "december 2025" when it is not in the given year. */
export const monthName = (key: string, year: string, style: "long" | "short" = "long"): string =>
  new Date(`${key}-15T12:00:00Z`).toLocaleDateString(LOCALE, { month: style, ...(key.startsWith(year) || style === "short" ? {} : { year: "numeric" }) });
/** "▲ 12%" */
export const change = (ratio: number): string => {
  const pct = Math.round(ratio * 100);
  return pct === 0 ? "= 0%" : `${pct > 0 ? "▲" : "▼"} ${num(Math.abs(pct))}%`;
};

export const money = (v: number | null | undefined): string => {
  if (v === null || v === undefined || !Number.isFinite(v)) return "–";
  try {
    return (Math.abs(v) < 0.005 ? 0 : v).toLocaleString(LOCALE, { style: "currency", currency: CURRENCY });
  } catch {
    return `${CURRENCY} ${num(v, 2)}`;
  }
};
/** A price per kWh or m³, with up to four decimals. */
export const unitPrice = (v: number): string => {
  try {
    return v.toLocaleString(LOCALE, { style: "currency", currency: CURRENCY, maximumFractionDigits: 4 });
  } catch {
    return `${CURRENCY} ${num(v, 4)}`;
  }
};
export const currencySymbol = (): string => {
  try {
    return new Intl.NumberFormat(LOCALE, { style: "currency", currency: CURRENCY }).formatToParts(0).find((p) => p.type === "currency")!.value;
  } catch {
    return CURRENCY;
  }
};

/** Watts as [number, unit]: kW from 10 kW, so the number does not jump while you watch it. */
export const power = (w: number | null | undefined): [string, string] =>
  w !== null && w !== undefined && Math.abs(w) >= 10000 ? [num(w / 1000, 1), "kW"] : [num(w), "W"];
export const watts = (w: number | null | undefined) => power(w).join(" ").replace(/^– .*/, "–");

export const energyDigits = (v: number) => (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2);
export const kwh = (v: number | null | undefined) => (v === null || v === undefined ? "–" : `${num(v, energyDigits(v))} kWh`);

/** "8,2 kWh" as ["8,2", "kWh"], to show the number large. */
export const split = (text: string): [string, string] => {
  const at = text.lastIndexOf(" ");
  return at < 0 ? [text, ""] : [text.slice(0, at), text.slice(at + 1)];
};

/** m³, or litres for small amounts of water. */
export const volume = (v: number | null | undefined, water: boolean): string => {
  if (v === null || v === undefined) return "–";
  return water && v < 1 ? `${num(v * 1000)} l` : `${num(v, energyDigits(v))} m³`;
};
