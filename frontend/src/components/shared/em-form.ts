import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { cardStyles, tokens } from "../../styles/tokens";
import type { Hass } from "../../types";
import "./em-entity-picker";
import "./em-toggle";

export interface Field {
  key: string;
  kind: "text" | "number" | "bool" | "select" | "entity" | "icon" | "note" | "time" | "multi";
  label: string;
  helper?: string;
  units?: string[];
  unit?: string;
  step?: number;
  options?: { value: string; label: string }[];
  icons?: string[];
  show?: boolean;
}

/** Form from a list of fields. Fires `value-changed` with `{ key, value }`. */
@customElement("em-form")
export class EmForm extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) fields: Field[] = [];
  @property({ attribute: false }) data: Record<string, any> = {};

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: flex; flex-direction: column; gap: 16px; }
      label, .field { display: block; font-size: 14px; color: var(--secondary-text-color); }
      .in { position: relative; display: block; margin-top: 6px; }
      input, select { font: inherit; font-size: 15px; width: 100%; box-sizing: border-box; height: 50px; padding: 0 14px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: var(--em-radius-sm); outline: none; }
      input:focus, select:focus { border-color: var(--primary-color); box-shadow: inset 0 0 0 1px var(--primary-color); }
      .unit { position: absolute; right: 40px; top: 15px; font-size: 14px; pointer-events: none; }
      .help { display: block; font-size: 13px; line-height: 1.4; margin-top: 5px; }
      .bool { display: flex; align-items: center; gap: 16px; }
      .bool > span { flex: 1; font-size: 15px; color: var(--primary-text-color); }
      .bool .help { color: var(--secondary-text-color); margin-top: 2px; }
      .field .bool { margin-top: 10px; }
      .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 4px; margin-top: 6px; }
      .icons button { height: 44px; border: 1px solid transparent; border-radius: 8px; background: none; color: inherit; cursor: pointer; --mdc-icon-size: 24px; }
      .icons button:hover { background: var(--em-fill); }
      .icons button[aria-pressed="true"] { color: var(--primary-text-color); background: var(--em-fill-primary); border-color: var(--primary-color); }
    `,
  ];

  private _emit(key: string, value: unknown) { this.dispatchEvent(new CustomEvent("value-changed", { detail: { key, value } })); }

  private _field(f: Field) {
    if (f.show === false) return nothing;
    const v = this.data[f.key];
    const help = f.helper ? html`<span class="help">${f.helper}</span>` : nothing;
    const text = (e: Event) => (e.target as HTMLInputElement).value;
    switch (f.kind) {
      case "entity":
        return html`<em-entity-picker .hass=${this.hass} .label=${f.label} .helper=${f.helper ?? ""} .units=${f.units ?? []} .value=${v ?? null} @value-changed=${(e: CustomEvent) => this._emit(f.key, e.detail.value)}></em-entity-picker>`;
      case "bool":
        return html`<div class="bool"><span>${f.label}${help}</span><em-toggle .label=${f.label} .checked=${!!v} @change=${(e: CustomEvent) => this._emit(f.key, e.detail.checked)}></em-toggle></div>`;
      case "select":
        return html`<label>${f.label}<span class="in"><select @change=${(e: Event) => this._emit(f.key, text(e) || null)}>
          ${f.options!.map((o) => html`<option value=${o.value} .selected=${(v ?? "") === o.value}>${o.label}</option>`)}</select></span>${help}</label>`;
      case "number":
        return html`<label>${f.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${f.step ?? "any"} .value=${v ?? ""}
          @input=${(e: Event) => { const n = text(e); this._emit(f.key, n === "" || Number.isNaN(Number(n)) ? null : Number(n)); }} />${f.unit ? html`<span class="unit">${f.unit}</span>` : nothing}</span>${help}</label>`;
      case "icon":
        return html`<div class="field">${f.label}<div class="icons">${f.icons!.map((i) => html`<button type="button" title=${i} aria-label=${i.replace("mdi:", "")} aria-pressed=${i === v ? "true" : "false"} @click=${() => this._emit(f.key, i)}><ha-icon .icon=${i}></ha-icon></button>`)}</div></div>`;
      case "time":
        return html`<label>${f.label}<span class="in"><input type="time" .value=${v ?? ""} @change=${(e: Event) => { if (text(e)) this._emit(f.key, text(e)); }} /></span>${help}</label>`;
      case "multi": {
        const on: string[] = v ?? [];
        return html`<div class="field">${f.label}${help}${f.options!.map((o) => html`<div class="bool"><span>${o.label}</span>
          <em-toggle .label=${o.label} .checked=${on.includes(o.value)} @change=${(e: CustomEvent) => this._emit(f.key, e.detail.checked ? [...on, o.value] : on.filter((x) => x !== o.value))}></em-toggle></div>`)}</div>`;
      }
      case "note":
        return html`<div class="field">${f.label}</div>`;
      default:
        return html`<label>${f.label}<span class="in"><input type="text" .value=${v ?? ""} @input=${(e: Event) => this._emit(f.key, text(e))} /></span>${help}</label>`;
    }
  }

  render() { return this.fields.map((f) => this._field(f)); }
}
