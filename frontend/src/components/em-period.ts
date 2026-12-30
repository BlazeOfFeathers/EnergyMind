import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { locale } from "../format";
import { t } from "../i18n";
import { periodAt, startOf, step, switchTo, type Period } from "../period";
import { cardStyles, tokens } from "../styles/tokens";
import { midnight, partsOf } from "../time";
import type { View } from "../types";
import "./shared/em-segmented";

/** Today or the month, and back in time. Fires `period` with the new choice. */
@customElement("em-period")
export class EmPeriod extends LitElement {
  @property({ attribute: false }) period!: Period;
  @property() tz = "UTC";

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 20px; }
      em-segmented { flex: 0 1 auto; }
      .step { min-width: 0; display: flex; align-items: center; }
      button.icon { width: 36px; height: 36px; }
      .date { position: relative; min-width: 0; padding: 6px 4px; min-width: 92px; border-radius: 8px; text-align: center; font-size: 15px; font-weight: 500; white-space: nowrap; }
      .date:hover { background: var(--em-fill); }
      .date:focus-within { outline: 2px solid var(--primary-color); }
      /* The whole label opens the date picker of the phone or browser. */
      input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }
      input::-webkit-calendar-picker-indicator { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
      @media (max-width: 600px) { :host { gap: 0 4px; justify-content: space-between; } .date { min-width: 72px; padding: 6px 0; font-size: 14px; } }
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

  private _narrow = matchMedia("(max-width: 600px)");
  private _resized = () => this.requestUpdate();
  connectedCallback() { super.connectedCallback(); this._narrow.addEventListener("change", this._resized); }
  disconnectedCallback() { super.disconnectedCallback(); this._narrow.removeEventListener("change", this._resized); }

  render() {
    const narrow = this._narrow.matches;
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
      </div>`;
  }
}
