import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { change, currencySymbol, money, monthName, num } from "../format";
import { t } from "../i18n";
import { capacityCost, relative, soFar, total, type Costs, type Model, type Month, type Values } from "../model";
import { cardStyles, tableStyles, tokens } from "../styles/tokens";
import type { Config, Live, Range } from "../types";
import "./em-bars";
import "./em-month-select";
import type { MonthChoice } from "./em-month-select";
import "./em-months";

type Part = keyof Costs;
const PARTS: { key: Part; sign: 1 | -1 }[] = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }];

export const hasPrices = (m: Model | null, c: Config): boolean =>
  !!m && (PARTS.some(({ key }) => m.costs.month[key]) || !!c.settings.capacity_price_kw_year);

/** Everything that has a price, minus what returned power earns, plus the capacity tariff. */
export const monthTotal = (m: Model, c: Config, live: Live | undefined): number =>
  PARTS.reduce((a, { key, sign }) => a + sign * total(m.costs.month[key] ?? []), 0) + (capacityCost(live?.month_peak_w, c.settings) ?? 0);

/** What electricity, gas and water cost: today, this month and against an earlier month. */
@customElement("em-costs")
export class EmCosts extends LitElement {
  @property({ attribute: false }) config!: Config;
  @property({ attribute: false }) model!: Model;
  @property({ attribute: false }) live?: Live;
  @property({ attribute: false }) other: Month | null = null;
  @property({ attribute: false }) months: MonthChoice[] = [];
  @property() range: Range = "day";
  /** What the period is called; `past` when it is over. */
  @property() label = "";
  @property({ type: Boolean }) past = false;

  static styles = [
    tokens,
    cardStyles,
    tableStyles,
    css`
      :host { display: block; min-width: 0; }
      .split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 36px; }
      @media (max-width: 1000px) { .split { grid-template-columns: minmax(0, 1fr); } }
      .side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
      .pickers { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
      .note { font-size: 14px; }
      .total { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; font-variant-numeric: tabular-nums; }
      .total b { font-size: 42px; font-weight: 300; line-height: 1.15; }
      tbody th { height: 46px; padding: 0 8px; }
      tbody th span { display: flex; align-items: center; gap: 10px; }
      tbody th i { flex: none; width: 11px; height: 11px; border-radius: 3px; }
      td { white-space: nowrap; }
      thead th { vertical-align: bottom; }
    `,
  ];

  private get _colors(): Record<Part, string> { return { import: "var(--em-grid)", export: "var(--em-export)", gas: "var(--em-gas)", water: "var(--em-water)" }; }
  private _label = (key: Part) => t(key === "import" ? "cost.import" : key === "export" ? "cost.export" : key);

  /** Net cost of each day of an earlier month; null where something was not recorded. */
  private _net(x: Month): Values {
    const used = PARTS.filter(({ key }) => x.costs[key]);
    return x.house.map((_, i) => used.reduce<number | null>((a, { key, sign }) => {
      const v = x.costs[key]![i];
      return a === null || v === null ? null : a + sign * v;
    }, used.length ? 0 : null));
  }

  private _rows() {
    const { day, month } = this.model.costs;
    const then = this.other;
    const rows = PARTS.filter(({ key }) => month[key]).map(({ key, sign }) => {
      const before = then?.costs[key] ? soFar(then.costs[key]!, this.model.today) : null;
      return { label: this._label(key), color: this._colors[key], day: sign * total(day[key]!) as number | null, month: sign * total(month[key]!), then: before === null ? null : sign * before };
    });
    const s = this.config.settings;
    const capacity = capacityCost(this.live?.month_peak_w, s);
    if (capacity !== null && !(this.past && this.range !== "month")) {
      rows.push({ label: t("cost.capacity"), color: "var(--em-rest)", day: null, month: capacity, then: then ? capacityCost(this.live?.months[then.key]?.w, s) : null });
    }
    return rows;
  }

  private _table(rows: ReturnType<EmCosts["_rows"]>) {
    const add = (f: (x: (typeof rows)[number]) => number | null) => rows.reduce((a, x) => a + (f(x) ?? 0), 0);
    const day = !this.past || this.range !== "month";
    const whole = !this.past || this.range === "month";
    const comparable = rows.length > 0 && rows.every((x) => x.then !== null);
    const sum = { day: add((x) => x.day), month: add((x) => x.month), then: comparable ? add((x) => x.then) : null };
    const name = this.other ? monthName(this.other.key, this.model.today.key.slice(0, 4), "short") : "";
    const versus = (now: number, then: number | null) => {
      if (!this.other || !whole) return nothing;
      const ratio = relative(Math.abs(now), then === null ? null : Math.abs(then));
      return html`<td>${money(then)}</td><td>${ratio === null ? "–" : change(ratio)}</td>`;
    };
    return html`<div class="scroll"><table>
      <thead><tr><th scope="col">${t("cost.item")}</th>${day ? html`<th scope="col">${this.past ? this.label : t("today")}</th>` : nothing}${whole ? html`<th scope="col">${this.past ? this.label : t("this_month")}</th>` : nothing}
        ${this.other && whole ? html`<th scope="col">${this.past ? name : t("cost.same_days", { month: name })}</th><th scope="col">${t("cost.diff")}</th>` : nothing}</tr></thead>
      <tbody>${rows.map((x) => html`<tr><th scope="row"><span><i style="background:${x.color}"></i>${x.label}</span></th>${day ? html`<td>${money(x.day)}</td>` : nothing}${whole ? html`<td>${money(x.month)}</td>` : nothing}${versus(x.month, x.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${t("cost.total")}</th>${day ? html`<td>${money(sum.day)}</td>` : nothing}${whole ? html`<td>${money(sum.month)}</td>` : nothing}${versus(sum.month, sum.then)}</tr></tfoot>
    </table></div>
    ${rows.some((x) => x.label === t("cost.capacity")) ? html`<div class="muted note">${t("cost.capacity_note")}</div>` : nothing}`;
  }

  private _past() {
    const m = this.model;
    const s = this.config.settings;
    const year = m.today.key.slice(0, 4);
    const bars = [...m.months].reverse().filter((x) => PARTS.some(({ key }) => x.costs[key]?.some((v) => v !== null))).map((x) => {
      const capacity = capacityCost(this.live?.months[x.key]?.w, s);
      const value = PARTS.reduce((a, { key, sign }) => a + sign * total(x.costs[key] ?? []), 0) + (capacity ?? 0);
      const partial = this._net(x).includes(null) || (!!s.capacity_price_kw_year && capacity === null);
      return { key: x.key, name: monthName(x.key, year), short: monthName(x.key, year, "short"), value, text: `${num(value)}${partial ? "*" : ""}`, label: money(value), partial };
    });
    if (!bars.length) return nothing;
    const now = monthTotal(m, this.config, this.live);
    const all = [...bars, { key: m.today.key, name: monthName(m.today.key, year), short: monthName(m.today.key, year, "short"), value: now, text: num(now), label: money(now), current: true }];
    return html`<em-months .bars=${all} .picked=${this.other?.key ?? ""}></em-months>
      <div class="muted note">${t("cost.months")}${bars.some((x) => x.partial) ? ` ${t("cost.partial")}` : ""}</div>`;
  }

  render() {
    const r = this.range === "month" ? "month" : "day";
    const rows = this._rows();
    const m = this.model;
    const c = m.costs[r];
    const month = r === "month";
    const charted = PARTS.some(({ key }) => c[key]);
    const stacks = PARTS.filter(({ key, sign }) => sign > 0 && c[key]).map(({ key }) => ({ name: this._label(key), color: this._colors[key], values: c[key]! }));
    const other = month && this.other ? { name: monthName(this.other.key, m.today.key.slice(0, 4)), values: this._net(this.other) } : undefined;
    return html`<section class="card pad" aria-label=${t("cost.title")}>
      <div class="head"><h2>${t("cost.title")}</h2><div class="pickers">
        ${month || !this.past ? html`<em-month-select .months=${this.months} .value=${this.other?.key ?? ""}></em-month-select>` : nothing}</div></div>
      <div class="total"><b>${money(rows.reduce((a, x) => a + (x[r] ?? 0), 0))}</b><span class="muted">${this.label}</span></div>
      <div class="split">
        ${charted ? html`<div class="side"><div class="muted note">${t(this.past ? (month ? "cost.past.month" : "cost.past.day") : month ? "cost.sub.month" : "cost.sub.day", { when: this.label })}</div>
          <em-bars .buckets=${m.ranges[r].buckets} .unit=${currencySymbol()} .decimals=${2} .stacks=${stacks} .ghost=${other}
            .below=${c.export ? { name: this._label("export"), color: this._colors.export, values: c.export } : undefined}></em-bars></div>` : nothing}
        <div class="side">${this._table(rows)}${month ? this._past() : nothing}</div>
      </div>
    </section>`;
  }
}
