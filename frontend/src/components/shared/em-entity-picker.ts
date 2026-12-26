import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { t } from "../../i18n";
import { cardStyles, tokens } from "../../styles/tokens";
import type { Hass, HassState } from "../../types";

let uid = 0;
const MAX = 40;

/**
 * Search field over the sensors with a fitting unit. Our own, because Home Assistant only loads its
 * picker on some pages. Fires `value-changed` with `{ value }`.
 */
@customElement("em-entity-picker")
export class EmEntityPicker extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property() label = "";
  @property() helper = "";
  @property({ attribute: false }) value: string | null = null;
  @property({ attribute: false }) units: string[] = [];
  @state() private _open = false;
  @state() private _query = "";
  @state() private _index = 0;
  @state() private _all = false;
  private _id = `em-pick-${++uid}`;

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: block; }
      .label { display: block; font-size: 14px; margin-bottom: 6px; color: var(--secondary-text-color); }
      .box { display: flex; align-items: center; border: 1px solid var(--em-border-strong); border-radius: var(--em-radius-sm); min-height: 50px; box-sizing: border-box; }
      .box:focus-within { border-color: var(--primary-color); box-shadow: inset 0 0 0 1px var(--primary-color); }
      input { flex: 1; min-width: 0; font: inherit; font-size: 15px; color: inherit; background: none; border: 0; outline: 0; padding: 0 14px; height: 48px; }
      .chosen { flex: 1; min-width: 0; text-align: left; background: none; border: 0; color: inherit; padding: 6px 14px; cursor: pointer; line-height: 1.3; }
      .chosen span, .opt span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .id { font-size: 12px; color: var(--secondary-text-color); }
      .bad { color: var(--em-err-text); }
      .list { margin: 4px 0 0; padding: 4px; max-height: 270px; overflow: auto; border: 1px solid var(--em-border); border-radius: var(--em-radius-sm); }
      .opt { display: flex; gap: 12px; align-items: center; padding: 7px 10px; border-radius: 6px; cursor: pointer; line-height: 1.3; }
      .opt > div:first-child { flex: 1; min-width: 0; }
      .opt.on { background: var(--em-fill-strong); }
      .val { flex: none; font-size: 14px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
      .foot { padding: 8px 10px; font-size: 13px; color: var(--secondary-text-color); }
      .help { font-size: 13px; color: var(--secondary-text-color); margin-top: 5px; line-height: 1.4; }
    `,
  ];

  private _matches(): HassState[] {
    const words = this._query.toLowerCase().split(/\s+/).filter(Boolean);
    return Object.values(this.hass.states)
      .filter((s) => /^(sensor|input_number|number)\./.test(s.entity_id) && (this._all || !this.units.length || this.units.includes(s.attributes.unit_of_measurement)))
      .filter((s) => { const text = `${s.entity_id} ${s.attributes.friendly_name ?? ""}`.toLowerCase(); return words.every((w) => text.includes(w)); })
      .sort((a, b) => (a.attributes.friendly_name ?? a.entity_id).localeCompare(b.attributes.friendly_name ?? b.entity_id));
  }

  private async _show() {
    this._open = true;
    this._query = "";
    this._index = 0;
    await this.updateComplete;
    this.renderRoot.querySelector("input")?.focus();
  }

  private _set(value: string | null) {
    this._open = false;
    this.value = value;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value }, bubbles: false }));
  }

  private _key(e: KeyboardEvent, list: HassState[]) {
    const last = Math.min(list.length, MAX) - 1;
    if (e.key === "ArrowDown") this._index = Math.min(last, this._index + 1);
    else if (e.key === "ArrowUp") this._index = Math.max(0, this._index - 1);
    else if (e.key === "Enter" && list[this._index]) this._set(list[this._index].entity_id);
    else if (e.key === "Escape") this._open = false;
    else return;
    e.preventDefault();
    e.stopPropagation();
    this.updateComplete.then(() => this.renderRoot.querySelector(".opt.on")?.scrollIntoView({ block: "nearest" }));
  }

  render() {
    const state = this.value ? this.hass.states[this.value] : undefined;
    const reading = (s: HassState) => `${s.state} ${s.attributes.unit_of_measurement ?? ""}`;
    const list = this._open ? this._matches() : [];
    return html`<span class="label" id="${this._id}-l">${this.label}</span>
      <div class="box">
        ${this._open || !this.value
          ? html`<input role="combobox" aria-labelledby="${this._id}-l" aria-expanded=${this._open ? "true" : "false"} aria-controls="${this._id}-o" autocomplete="off" placeholder=${t("pick.search")} .value=${this._query}
              aria-activedescendant=${this._open && list.length ? `${this._id}-${this._index}` : ""}
              @focus=${() => { if (!this._open) { this._open = true; this._index = 0; } }} @blur=${() => (this._open = false)}
              @input=${(e: Event) => { this._query = (e.target as HTMLInputElement).value; this._index = 0; this._open = true; }}
              @keydown=${(e: KeyboardEvent) => this._key(e, list)} />`
          : html`<button class="chosen" aria-labelledby="${this._id}-l ${this._id}-v" id="${this._id}-v" @click=${this._show}>
              <span>${state?.attributes.friendly_name ?? this.value}</span>
              <span class="id ${state ? "" : "bad"}">${state ? `${this.value} · ${reading(state)}` : t("set.missing", { id: this.value })}</span></button>`}
        ${this.value ? html`<button class="icon" title=${t("pick.clear")} aria-label=${t("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : nothing}
      </div>
      ${this._open ? html`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(e: Event) => e.preventDefault()}>
        ${list.slice(0, MAX).map((s, i) => html`<div class="opt ${i === this._index ? "on" : ""}" id="${this._id}-${i}" role="option" aria-selected=${i === this._index ? "true" : "false"}
          @pointermove=${() => (this._index = i)} @click=${() => this._set(s.entity_id)}>
          <div><span>${s.attributes.friendly_name ?? s.entity_id}</span><span class="id">${s.entity_id}</span></div><div class="val">${reading(s)}</div></div>`)}
        ${list.length > MAX ? html`<div class="foot">${t("pick.more", { n: list.length - MAX })}</div>` : nothing}
        ${!list.length ? html`<div class="foot">${t("pick.none")}</div>` : nothing}
        ${this.units.length && !this._all ? html`<button class="text" @click=${() => (this._all = true)}>${t("pick.all")}</button>` : nothing}
      </div>` : nothing}
      ${this.helper ? html`<div class="help">${this.helper}</div>` : nothing}`;
  }
}
