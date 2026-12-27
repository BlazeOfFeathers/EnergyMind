import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { num, split } from "../format";
import type { MonthChoice } from "./em-month-select";
import "./em-month-select";
import { t } from "../i18n";
import type { Bucket, Values } from "../model";
import { cardStyles, tokens } from "../styles/tokens";
import type { Range } from "../types";
import "./em-bars";
import type { Stack } from "./em-bars";
import "./shared/em-segmented";

/** What the bars show. */
export interface Chart { buckets: Bucket[]; stacks: Stack[]; below?: Stack; ghost?: { name: string; values: Values }; unit: string; decimals?: number; summary?: string; light?: boolean }

/** One energy carrier: the value of the chosen view in large, the other two below it, and bars. Slots: `parts` above and `past` below the bars. */
@customElement("em-carrier")
export class EmCarrier extends LitElement {
  @property() name = "";
  @property() icon = "";
  @property() color = "";
  @property() status = "";
  @property({ type: Boolean }) active = false;
  @property({ attribute: false }) now: [string, string] = ["–", ""];
  @property() nowLabel = "";
  @property() day = "";
  @property() month = "";
  @property() dayCost = "";
  @property() monthCost = "";
  @property() average = "";
  @property({ attribute: false }) chart?: Chart;
  @property({ attribute: false }) compare: { day: number | null; month: number | null } = { day: null, month: null };
  /** The choice of earlier months to compare with. */
  @property({ attribute: false }) months: MonthChoice[] = [];
  @property() picked = "";
  @property() range: Range = "day";

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: block; min-width: 0; }
      .card { height: 100%; }
      .top { display: flex; justify-content: space-between; gap: 8px 16px; }
      .title { display: flex; align-items: center; gap: 9px; min-height: 36px; --mdc-icon-size: 21px; }
      .status { font-size: 14px; color: var(--secondary-text-color); }
      .status.on { color: var(--em-grid-text); }
      .main { text-align: right; font-variant-numeric: tabular-nums; }
      .now { display: flex; justify-content: flex-end; gap: 5px; white-space: nowrap; }
      .now b { font-size: 46px; font-weight: 300; line-height: 1; letter-spacing: -1px; }
      .now span { padding-top: 3px; font-size: 17px; font-weight: 300; color: var(--secondary-text-color); }
      .label { font-size: 13px; color: var(--secondary-text-color); }
      .now + .label { padding-top: 4px; }
      .row { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px 20px; }
      .side { display: flex; gap: 24px; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .side b { font-size: 18px; font-weight: 500; }
      .cost { font-size: 14px; color: var(--secondary-text-color); }
      .compare { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 32px; font-size: 13px; }
      .note { padding: 4px 11px; border-radius: 14px; border: 1px solid var(--em-border); }
      em-bars { flex: 1; }
      @media (max-width: 600px) { .row em-segmented { flex: 1 1 100%; } }
      @media (max-width: 360px) { .now b { font-size: 36px; } }
    `,
  ];

  private _note(): string {
    if (this.range === "now") return this.average ? t("cmp.average", { v: this.average }) : "";
    const c = this.compare[this.range];
    if (c === null) return "";
    const pct = Math.round(c * 100);
    if (this.range === "month") { // the name of the month is in the choice beside it
      return pct === 0 ? t("cmp.same_short") : `${pct > 0 ? "▲" : "▼"} ${t(pct > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${num(Math.abs(pct))}%` })}`;
    }
    const what = t("cmp.usual");
    if (pct === 0) return t("cmp.same", { what });
    return `${pct > 0 ? "▲" : "▼"} ${t(pct > 0 ? "cmp.more" : "cmp.less", { pct: `${num(Math.abs(pct))}%`, what })}`;
  }

  private _figure(r: Range): { label: string; value: [string, string]; cost: string } {
    if (r === "now") return { label: this.nowLabel || t("range.now"), value: this.now, cost: "" };
    return r === "day" ? { label: t("today"), value: split(this.day), cost: this.dayCost } : { label: t("this_month"), value: split(this.month), cost: this.monthCost };
  }

  render() {
    const note = this._note();
    const main = this._figure(this.range);
    const others = (["now", "day", "month"] as Range[]).filter((r) => r !== this.range).map((r) => this._figure(r));
    const c = this.chart;
    const month = this.range === "month" && this.months.length > 0;
    return html`<section class="card pad" aria-label=${this.name}>
      <div class="top">
        <div><div class="title"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2></div>
          ${this.status ? html`<div class="status ${this.active ? "on" : ""}">${this.status}</div>` : nothing}</div>
        <div class="main"><div class="now"><b>${main.value[0]}</b><span>${main.value[1]}</span></div><div class="label">${main.label}${main.cost ? html` · <span class="cost">${main.cost}</span>` : nothing}</div></div>
      </div>
      <div class="row">
        <div class="side">${others.map((x) => html`<div><div class="label">${x.label}</div><b>${x.value.join(" ").trim()}</b>${x.cost ? html`<div class="cost">${x.cost}</div>` : nothing}</div>`)}</div>
        <em-segmented .options=${rangeOptions()} .value=${this.range}></em-segmented>
      </div>
      <slot name="parts"></slot>
      ${note || month ? html`<div class="compare">${note ? html`<span class="note">${note}</span>` : nothing}
        ${month ? html`<em-month-select .months=${this.months} .value=${this.picked}></em-month-select>` : nothing}</div>` : nothing}
      ${c ? html`<em-bars .buckets=${c.buckets} .stacks=${c.stacks} .below=${c.below} .ghost=${c.ghost} .unit=${c.unit} .decimals=${c.decimals} .summary=${c.summary ?? ""} .light=${!!c.light}></em-bars>` : nothing}
      <slot name="past"></slot>
    </section>`;
  }
}

export const rangeOptions = () => (["now", "day", "month"] as Range[]).map((r) => ({ value: r, label: t(`range.${r}`) }));
