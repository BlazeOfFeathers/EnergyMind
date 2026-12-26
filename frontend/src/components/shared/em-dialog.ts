import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { cardStyles, tokens } from "../../styles/tokens";
import { t } from "../../i18n";

/** Modal dialog on the native <dialog>, which keeps the focus inside. Fires `closed`, `save` and `remove`. */
@customElement("em-dialog")
export class EmDialog extends LitElement {
  @property() heading = "";
  @property() saveLabel = "";
  @property({ type: Boolean }) busy = false;
  @property({ type: Boolean }) canSave = true;
  @property({ type: Boolean }) removable = false;
  @property() error = "";
  @state() private _sure = false;
  @query("dialog") private _dialog!: HTMLDialogElement;

  static styles = [
    tokens,
    cardStyles,
    css`
      dialog {
        background: var(--em-surface); color: var(--primary-text-color); border: 1px solid var(--em-border); border-radius: 20px; box-shadow: var(--em-shadow-pop);
        width: min(580px, calc(100vw - 24px)); height: fit-content; max-height: calc(100dvh - 24px); padding: 0; box-sizing: border-box; overflow: hidden;
      }
      dialog[open] { display: flex; flex-direction: column; }
      dialog::backdrop { background: rgb(0 0 0 / 55%); }
      h2 { padding: 22px 24px 10px; font-size: 20px; }
      .body { flex: 1 1 auto; min-height: 0; padding: 8px 24px 16px; overflow: auto; }
      .actions { display: flex; gap: 8px; padding: 12px 24px 20px; border-top: 1px solid var(--em-border); }
      .space { flex: 1; }
      .err { margin-top: 12px; padding: 10px 12px; border-radius: var(--em-radius-sm); background: color-mix(in srgb, var(--em-err) 14%, transparent); color: var(--em-err-text); font-size: 14px; }
    `,
  ];

  firstUpdated() { this._dialog.showModal(); }

  private _fire(name: string) { this.dispatchEvent(new CustomEvent(name)); }

  render() {
    return html`<dialog aria-label=${this.heading} @cancel=${(e: Event) => { e.preventDefault(); this._fire("closed"); }}>
      <h2>${this.heading}</h2>
      <div class="body"><slot></slot>${this.error ? html`<div class="err" role="alert">${this.error}</div>` : nothing}</div>
      <div class="actions">
        ${this.removable ? html`<button class="text danger" ?disabled=${this.busy} @click=${() => (this._sure ? this._fire("remove") : (this._sure = true))}>${t(this._sure ? "delete_sure" : "delete")}</button>` : nothing}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${t("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || t("save")}</button>
      </div>
    </dialog>`;
  }
}
