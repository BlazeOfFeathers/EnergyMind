import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { tokens } from "../styles/tokens";

export interface MonthBar { key: string; name: string; short: string; value: number; text: string; label: string; current?: boolean }

/** The total of every month side by side; press one to compare with it. Fires `month-picked`. */
@customElement("em-months")
export class EmMonths extends LitElement {
  @property({ attribute: false }) bars: MonthBar[] = [];
  @property() picked = "";
  private _shown = 0;

  static styles = [
    tokens,
    css`
      :host { display: block; overflow-x: auto; font-size: 13px; color: var(--secondary-text-color); }
      .months { min-height: 150px; display: flex; gap: 4px; }
      button { flex: 1 0 40px; max-width: 72px; padding: 0; display: flex; flex-direction: column; align-items: center; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; cursor: pointer; }
      button:hover, button[aria-pressed="true"] { background: var(--em-fill-strong); color: var(--primary-text-color); }
      button:disabled { cursor: default; background: none; }
      button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
      .fill { flex: 1; width: 80%; display: flex; flex-direction: column; justify-content: flex-end; text-align: center; }
      .fill i { border-radius: 3px 3px 0 0; background: color-mix(in srgb, var(--em-grid) 45%, var(--em-surface)); }
      .cur i { background: var(--em-grid); }
      .cap { align-self: stretch; text-align: center; border-top: 1px solid var(--em-border-strong); padding-top: 4px; }
    `,
  ];

  /** On a narrow screen the row scrolls: begin at the newest. */
  updated() {
    if (this.bars.length !== this._shown) this.scrollLeft = this.scrollWidth;
    this._shown = this.bars.length;
  }

  private _pick(key: string) {
    this.dispatchEvent(new CustomEvent("month-picked", { detail: key === this.picked ? "" : key, bubbles: true, composed: true }));
  }

  render() {
    const top = Math.max(0.001, ...this.bars.map((x) => x.value));
    return html`<div class="months">${this.bars.map((x) => html`<button class=${x.current ? "cur" : ""} ?disabled=${!!x.current} aria-pressed=${this.picked === x.key ? "true" : "false"}
      aria-label="${x.name}: ${x.label}" title="${x.name}: ${x.label}" @click=${() => this._pick(x.key)}>
      <span class="fill"><span>${x.text}</span><i style="flex:0 0 ${(Math.max(0, x.value) / top) * 80}%"></i></span><span class="cap">${x.short}</span></button>`)}</div>`;
  }
}
