import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { num } from "../format";
import type { MonthChoice } from "./em-month-select";
import "./em-month-select";
import { t } from "../i18n";
import type { Values } from "../model";
import { cardStyles, tokens } from "../styles/tokens";
import type { Range } from "../types";
import "./shared/em-segmented";

let uid = 0;

/** One energy carrier: the present value, today and this month, and a chart up to the card's edge. */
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
  @property({ attribute: false }) values: Record<Range, Values> = { now: [], day: [], month: [] };
  @property({ attribute: false }) compare: { day: number | null; month: number | null } = { day: null, month: null };
  /** The earlier month to compare with: its days, and the choice of months. */
  @property({ attribute: false }) other: Values = [];
  @property({ attribute: false }) months: MonthChoice[] = [];
  @property() picked = "";
  @property() initial: Range = "day";
  @state() private _range: Range = "day";
  private _id = `em-fade-${++uid}`;

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: block; min-width: 0; }
      .card { padding: 16px; overflow: hidden; height: 100%; display: flex; flex-direction: column; }
      .top { display: flex; align-items: center; gap: 9px; --mdc-icon-size: 21px; }
      .top h2 { flex: 1; }
      .status { font-size: 14px; color: var(--secondary-text-color); text-align: right; }
      .status.on { color: var(--em-grid-text); }
      .figures { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; padding-top: 10px; font-variant-numeric: tabular-nums; }
      .now { display: flex; gap: 5px; white-space: nowrap; }
      .now b { font-size: 54px; font-weight: 300; line-height: 1; letter-spacing: -1px; }
      .now span { padding-top: 5px; font-size: 18px; font-weight: 300; color: var(--secondary-text-color); }
      .label { font-size: 13px; color: var(--secondary-text-color); }
      .side { display: flex; gap: 20px; text-align: right; white-space: nowrap; }
      .side b { font-size: 18px; font-weight: 500; }
      .cost { font-size: 14px; color: var(--secondary-text-color); }
      .chart { position: relative; height: 124px; margin: 10px -16px 12px; }
      svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .over { position: absolute; inset: auto 16px 0; display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 13px; }
      .over span { padding: 4px 11px; border-radius: 14px; background: var(--em-surface); }
      .over .note { border: 1px solid var(--em-border); }
      .over .since { margin-left: auto; padding: 2px 6px; color: var(--secondary-text-color); }
      .over .note + em-month-select { margin-left: 0; margin-right: auto; padding: 0; }
      em-segmented { margin-top: auto; }
    `,
  ];

  willUpdate() {
    if (!this.hasUpdated) this._range = this.initial;
  }

  private _note(): string {
    if (this._range === "now") return this.average ? t("cmp.average", { v: this.average }) : "";
    const c = this.compare[this._range];
    if (c === null) return "";
    const pct = Math.round(c * 100);
    if (this._range === "month") { // the name of the month is in the choice beside it
      return pct === 0 ? t("cmp.same_short") : `${pct > 0 ? "▲" : "▼"} ${t(pct > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${num(Math.abs(pct))}%` })}`;
    }
    const what = t("cmp.usual");
    if (pct === 0) return t("cmp.same", { what });
    return `${pct > 0 ? "▲" : "▼"} ${t(pct > 0 ? "cmp.more" : "cmp.less", { pct: `${num(Math.abs(pct))}%`, what })}`;
  }

  private _chart() {
    const v = this.values[this._range].filter((x): x is number => x !== null);
    if (v.length < 2) return nothing;
    const other = this._range === "month" ? this.other.slice(0, v.length) : [];
    const max = Math.max(...v, ...other.map((x) => x ?? 0)) || 1;
    const dashed = other.map((x, i) => (x === null ? "" : `${i && other[i - 1] !== null ? "L" : "M"}${((i / (v.length - 1)) * 100).toFixed(2)} ${(70 - (x / max) * 64).toFixed(2)}`)).join("");
    const line = "M" + v.map((x, i) => `${((i / (v.length - 1)) * 100).toFixed(2)} ${(70 - (x / max) * 64).toFixed(2)}`).join("L");
    return html`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${svg`<defs><linearGradient id=${this._id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.color} stop-opacity="0.38" style="stop-color:${this.color}"></stop>
        <stop offset="1" stop-opacity="0" style="stop-color:${this.color}"></stop></linearGradient></defs>
      <path d="${line}L100 100L0 100Z" fill="url(#${this._id})"></path>
      <path d=${line} fill="none" style="stroke:${this.color}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
      <path d=${dashed} fill="none" style="stroke:var(--secondary-text-color)" stroke-width="1.4" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"></path>`}
    </svg>`;
  }

  render() {
    const note = this._note();
    return html`<section class="card" aria-label=${this.name}>
      <div class="top"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2>
        ${this.status ? html`<span class="status ${this.active ? "on" : ""}">${this.status}</span>` : nothing}</div>
      <div class="figures">
        <div><div class="now"><b>${this.now[0]}</b><span>${this.now[1]}</span></div>${this.nowLabel ? html`<div class="label">${this.nowLabel}</div>` : nothing}</div>
        <div class="side"><div><div class="label">${t("today")}</div><b>${this.day}</b>${this.dayCost ? html`<div class="cost">${this.dayCost}</div>` : nothing}</div><div><div class="label">${t("this_month")}</div><b>${this.month}</b>${this.monthCost ? html`<div class="cost">${this.monthCost}</div>` : nothing}</div></div>
      </div>
      <div class="chart">${this._chart()}<div class="over">${note ? html`<span class="note">${note}</span>` : nothing}
        ${this._range === "month" ? html`<em-month-select class="since" .months=${this.months} .value=${this.picked}></em-month-select>`
          : html`<span class="since">${t(this._range === "now" ? "last_hour" : "since_midnight")}</span>`}</div></div>
      <em-segmented .options=${rangeOptions()} .value=${this._range} @value-changed=${(e: CustomEvent) => (this._range = e.detail.value)}></em-segmented>
    </section>`;
  }
}

export const rangeOptions = () => (["now", "day", "month"] as Range[]).map((r) => ({ value: r, label: t(`range.${r}`) }));
