import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { num } from "../format";
import type { Bucket, Values } from "../model";
import { t } from "../i18n";
import { tokens } from "../styles/tokens";

export interface Stack { name: string; color: string; values: Values }

const STEPS = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];

/** Stacked bars with an optional series below zero. Pointing at a bar reads it out above the chart. */
@customElement("em-bars")
export class EmBars extends LitElement {
  @property({ attribute: false }) buckets: Bucket[] = [];
  @property({ attribute: false }) stacks: Stack[] = []; // from the zero line up
  @property({ attribute: false }) below?: Stack;
  /** The same days of another month, drawn behind the bars. */
  @property({ attribute: false }) ghost?: { name: string; values: Values };
  @property() unit = "kWh";
  /** Fixed number of decimals when reading out, as for money. */
  @property({ type: Number }) decimals?: number;
  @property() summary = "";
  /** Name the highest bar of the first series instead of that of the whole stack. */
  @property({ type: Boolean }) lead = false;
  /** Light bars with an outline, as in Home Assistant's own energy charts. */
  @property({ type: Boolean, reflect: true }) light = false;
  @state() private _at: number | null = null;

  static styles = [
    tokens,
    css`
      :host { display: flex; flex-direction: column; gap: 8px; min-height: 280px; font-size: 13px; }
      .out { min-height: 20px; font-size: 14px; font-weight: 500; }
      .grid { flex: 1; display: grid; grid-template: 24px minmax(220px, 1fr) 22px / auto minmax(0, 1fr); column-gap: 8px; color: var(--secondary-text-color); }
      .unit { text-align: right; font-size: 12px; line-height: 14px; }
      .y { position: relative; min-width: 22px; }
      .y span { position: absolute; right: 0; transform: translateY(50%); }
      .y b { visibility: hidden; font-weight: 400; }
      .plot { position: relative; }
      .line { position: absolute; inset-inline: 0; height: 1px; background: var(--em-border); }
      .line.zero { background: var(--em-border-strong); }
      .bars, .x { display: flex; }
      .bars { position: absolute; inset: 0; }
      .bar { flex: 1 1 0; min-width: 0; position: relative; }
      .bar.on { background: var(--em-fill); }
      .bar i { position: absolute; inset-inline: 12%; }
      .bar i.ghost { inset-inline: 0; background: var(--em-fill-strong); border-top: 2px solid var(--em-rest); box-sizing: border-box; }
      .bar i.ghost ~ i { inset-inline: 22%; }
      .bar i.top { border-radius: 3px 3px 0 0; }
      :host([light]) .bar i:not(.ghost) { border: 1.5px solid var(--c); border-bottom: 0; box-sizing: border-box; min-height: 2px; background: color-mix(in srgb, var(--c) 50%, transparent) !important; }
      :host([light]) .bar i.top { border-radius: 5px 5px 0 0; }
      .bar i.neg { border-radius: 0 0 3px 3px; }
      .x span { flex: 1 1 0; min-width: 0; display: flex; justify-content: center; padding-top: 5px; white-space: nowrap; }
    `,
  ];

  private _sum = (i: number): number | null => {
    const v = this.stacks.map((s) => s.values[i]);
    return v.every((x) => x === null || x === undefined) ? null : v.reduce<number>((a, x) => a + (x ?? 0), 0);
  };

  private _read(i: number): string {
    const d = this._digits;
    const parts = [...this.stacks, ...(this.below ? [this.below] : [])].filter((s) => (s.values[i] ?? 0) > 0).map((s) => `${s.name} ${num(s.values[i], d)}`);
    const other = this.ghost?.values[i] ?? null;
    const than = other === null ? "" : `${this.ghost!.name} ${num(other, d)} ${this.unit}`;
    if (this._sum(i) === null) return `${this.buckets[i].title}: ${than}`;
    return `${this.buckets[i].title}: ${num(this._sum(i), d)} ${this.unit}${parts.length > 1 ? ` (${parts.join(", ")})` : ""}${than ? `, ${than}` : ""}`;
  }

  private get _digits() {
    if (this.decimals !== undefined) return this.decimals;
    const peak = Math.max(0, ...this.buckets.map((_, i) => this._sum(i) ?? 0));
    return peak >= 10 ? 1 : peak >= 0.1 ? 2 : 3;
  }

  render() {
    const sums = this.buckets.map((_, i) => this._sum(i));
    const peak = Math.max(0, ...sums.map((v) => v ?? 0));
    const high = Math.max(peak, ...this.buckets.map((_, i) => this.ghost?.values[i] ?? 0));
    const step = high > 0 ? (STEPS.find((s) => high / s <= 5) ?? 1000) : 1;
    const max = Math.max(1, Math.ceil(high / step - 1e-9)) * step;
    const low = Math.max(0, ...(this.below?.values ?? []).map((v) => v ?? 0));
    const neg = low > 0.0005 ? Math.max(low * 1.15, max * 0.05) : 0;
    const pct = (v: number) => `${(v / (max + neg)) * 100}%`;
    const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
    const digits = step < 0.01 ? 3 : step < 0.1 ? 2 : step < 1 ? 1 : 0;
    const main = this.lead && this.stacks[0] ? this.stacks[0].values : sums;
    const top = main.reduce<number>((a, v, i) => ((v ?? 0) > (main[a] ?? 0) ? i : a), 0);
    const at = this._at !== null && this._at < sums.length && (sums[this._at] !== null || (this.ghost?.values[this._at] ?? null) !== null) ? this._at : null;
    const text = at !== null ? this._read(at) : this.summary || (peak > 0 ? t("bars.highest", { v: this._read(top) }) : "");
    return html`
      <div class="out">${text}</div>
      <div class="grid">
        <div class="unit">${this.unit}</div><div></div>
        <div class="y"><b>${num(max, digits)}</b>${ticks.map((v) => html`<span style="bottom:${pct(neg + v)}">${num(v, digits)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${text} @pointerleave=${() => (this._at = null)}>
          ${ticks.map((v) => html`<div class="line ${v === 0 ? "zero" : ""}" style="bottom:${pct(neg + v)}"></div>`)}
          <div class="bars">${this.buckets.map((_, i) => {
            let base = 0;
            const last = this.stacks.reduce((a, s, k) => ((s.values[i] ?? 0) > 0 ? k : a), -1);
            return html`<div class="bar ${at === i ? "on" : ""}" @pointerenter=${() => (this._at = i)}>
              ${(this.ghost?.values[i] ?? 0) > 0 ? html`<i class="ghost" style="bottom:${pct(neg)};height:${pct(this.ghost!.values[i]!)}"></i>` : nothing}
              ${this.stacks.map((s, k) => {
                const v = s.values[i] ?? 0;
                if (v <= 0) return nothing;
                const bar = html`<i class=${k === last ? "top" : ""} style="bottom:${pct(neg + base)};height:${pct(v)};--c:${s.color};background:${s.color}"></i>`;
                base += v;
                return bar;
              })}
              ${(this.below?.values[i] ?? 0) > 0 ? html`<i class="neg" style="top:${pct(max)};height:${pct(this.below!.values[i]!)};background:${this.below!.color}"></i>` : nothing}
            </div>`;
          })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map((b) => html`<span>${b.tick}</span>`)}</div>
      </div>`;
  }
}
