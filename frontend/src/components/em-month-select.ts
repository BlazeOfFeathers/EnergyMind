import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { t } from "../i18n";
import { tokens } from "../styles/tokens";

export interface MonthChoice { key: string; label: string }

/** Which earlier month to compare with. Fires `month-picked` with the key, or "" for none. */
@customElement("em-month-select")
export class EmMonthSelect extends LitElement {
  @property({ attribute: false }) months: MonthChoice[] = [];
  @property() value = "";

  static styles = [
    tokens,
    css`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `,
  ];

  render() {
    if (!this.months.length) return nothing;
    return html`<select aria-label=${t("cmp.with")} title=${t("cmp.with")}
      @change=${(e: Event) => this.dispatchEvent(new CustomEvent("month-picked", { detail: (e.target as HTMLSelectElement).value, bubbles: true, composed: true }))}>
      ${this.months.map((m) => html`<option value=${m.key} .selected=${m.key === this.value}>${m.label}</option>`)}
      <option value="" .selected=${this.value === ""}>${t("cmp.off")}</option></select>`;
  }
}
