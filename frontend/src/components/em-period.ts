import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { locale } from "../format";
import { t } from "../i18n";
import { periodAt, startOf, step, switchTo, type Period } from "../period";
import { cardStyles, tokens } from "../styles/tokens";
import { midnight, partsOf } from "../time";
import type { View } from "../types";
import "./em-month-select";
import type { MonthChoice } from "./em-month-select";
import "./shared/em-segmented";

/** Today or the month, back in time, and which earlier month to compare with. Fires `period` and `month-picked`. */
@customElement("em-period")
export class EmPeriod extends LitElement {
  @property({ attribute: false }) period!: Period;
  @property() tz = "UTC";
  /** The earlier months to compare with, and the chosen one. */
  @property({ attribute: false }) months: MonthChoice[] = [];
  @property() picked = "";

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 20px; }
      em-segmented { flex: 0 1 auto; }
      .with { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-text-color); }
      .step { min-width: 0; display: flex; align-items: center; }
      button.icon { width: 36px; height: 36px; }
      .date { position: relative; min-width: 0; padding: 6px 4px; min-width: 92px; border-radius: 8px; text-align: center; font-size: 15px; font-weight: 500; white-space: nowrap; }
      .date:hover { background: var(--em-fill); }
      .date:focus-within { outline: 2px solid var(--primary-color); }
      /* The whole label opens the date picker of the phone or browser. */
      input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }
      input::-webkit-calendar-picker-indicator { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
      @container (max-width: 440px) { :host { gap: 4px; justify-content: space-between; } .date { min-width: 72px; padding: 6px 0; font-size: 14px; } .with { flex: 1 1 100%; justify-content: space-between; padding: 0 2px 2px 8px; } }
    `,
  ];

  private _go(period: Period) {
    this.dispatchEvent(new CustomEvent("period", { detail: period, bubbles: true, composed: true }));
  }

  private _iso(ts: number) {
    const p = partsOf(ts, this.tz);
    return `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
  }

  private _pick(e: Event) {
    const [y, m, d] = (e.target as HTMLInputElement).value.split("-").map(Number);
    if (y > 1999 && m && d) this._go(periodAt(this.period.view, midnight(y, m, d, this.tz), Date.now(), this.tz));
  }

  @state() private _narrow = false;
  private _resize = new ResizeObserver(([e]) => (this._narrow = e.contentRect.width > 0 && e.contentRect.width < 420));
  connectedCallback() { super.connectedCallback(); this._resize.observe(this); }
  disconnectedCallback() { super.disconnectedCallback(); this._resize.disconnect(); }

  render() {
    const narrow = this._narrow;
    const p = this.period;
    const now = Date.now();
    const start = p.at ?? startOf(p.view, now, this.tz);
    const year = partsOf(start, this.tz).year === partsOf(now, this.tz).year ? {} : { year: "numeric" as const };
    const text = new Date(start).toLocaleDateString(locale(), {
      timeZone: this.tz, ...(p.view === "day" ? { weekday: "short", day: "numeric", month: "short", ...year } : { month: narrow ? "short" : "long", year: "numeric" }),
    });
    const go = (by: 1 | -1) => () => this._go(step(p, by, now, this.tz));
    const label = (by: string) => t(`period.${by}_${p.view}` as "period.back_day");
    return html`
      <em-segmented .size=${narrow ? "sm" : "md"} .value=${p.view} .options=${[{ value: "day", label: t(p.at === null ? "range.day" : "period.day") }, { value: "month", label: t("range.month") }]}
        @value-changed=${(e: CustomEvent) => { e.stopPropagation(); this._go(switchTo(p, e.detail.value as View, now, this.tz)); }}></em-segmented>
      <div class="step">
        <button class="icon" aria-label=${label("back")} title=${label("back")} @click=${go(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <label class="date"><span aria-live="polite">${text}</span><input type="date" aria-label=${t("period.pick")} .value=${this._iso(start)} max=${this._iso(now)} @change=${this._pick}></label>
        <button class="icon" ?disabled=${p.at === null} aria-label=${label("next")} title=${label("next")} @click=${go(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        ${p.at === null ? nothing : html`<button class="icon" aria-label=${t("period.current")} title=${t("period.current")} @click=${() => this._go({ view: p.view, at: null })}><ha-icon icon="mdi:calendar-today"></ha-icon></button>`}
      </div>
      ${p.view === "month" && this.months.length ? html`<div class="with"><span aria-hidden="true">${t("cmp.with")}</span><em-month-select .months=${this.months} .value=${this.picked}></em-month-select></div>` : nothing}`;
  }
}
