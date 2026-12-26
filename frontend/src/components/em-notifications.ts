import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { getMe, saveMe, testNotification } from "../api";
import { t } from "../i18n";
import { cardStyles, tokens } from "../styles/tokens";
import type { Config, Hass, Me } from "../types";
import { deviceIcon } from "./icons";
import "./shared/em-form";
import type { Field } from "./shared/em-form";
import "./shared/em-list-row";
import "./shared/em-toggle";

/** The notifications of the signed-in user. Everyone sees and changes only their own. */
@customElement("em-notifications")
export class EmNotifications extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) config!: Config;
  @state() private _me?: Me;
  @state() private _error = "";
  @state() private _tested = "";
  private _queue: Promise<unknown> = Promise.resolve();

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: block; max-width: 640px; margin: 0 auto; }
      .rows { margin: 0 -16px; }
      .text { font-size: 14px; line-height: 1.45; color: var(--secondary-text-color); margin: -8px 0 0; }
      .main { display: flex; align-items: center; gap: 16px; }
      .main h2 { flex: 1; }
      h3 { font-size: 14px; font-weight: 500; margin: 6px 0 -8px; color: var(--secondary-text-color); }
      .hours { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .warn { color: var(--em-warn-text); }
      .err { color: var(--em-err-text); }
    `,
  ];

  async connectedCallback() {
    super.connectedCallback();
    try {
      this._me = await getMe(this.hass);
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    }
  }

  /** Show it at once and save one change after the other. */
  private _save(changes: Partial<Omit<Me, "targets">>) {
    this._me = { ...this._me!, ...changes };
    this._error = this._tested = "";
    this.dispatchEvent(new CustomEvent("saving"));
    this._queue = this._queue.then(async () => {
      try {
        await saveMe(this.hass, changes);
        this.dispatchEvent(new CustomEvent("saved"));
      } catch (err: any) {
        this._error = err?.message ?? String(err);
        this.dispatchEvent(new CustomEvent("failed"));
        this._me = await getMe(this.hass).catch(() => this._me);
      }
    });
  }

  private _enable(enabled: boolean) {
    const me = this._me!;
    const mine = me.targets.filter((x) => x.mine).map((x) => x.service);
    // The first time: your own phones.
    this._save(enabled && !me.services.length && mine.length ? { enabled, services: mine } : { enabled });
  }

  private async _test() {
    this._tested = "";
    await this._queue;
    try {
      const { sent } = await testNotification(this.hass);
      this._tested = t(sent ? "me.test_ok" : "me.test_none");
    } catch (err: any) {
      this._tested = err?.message ?? String(err);
    }
  }

  private _toggle = (list: string[], id: string, on: boolean) => (on ? [...list.filter((x) => x !== id), id] : list.filter((x) => x !== id));

  render() {
    const me = this._me;
    const error = this._error ? html`<div class="err" role="alert">${this._error}</div>` : nothing;
    if (!me) return error;
    const appliances = this.config.devices.filter((d) => d.advice);
    const admin = this.hass.user?.is_admin;
    // One that is gone stays in the list, so it can be switched off.
    const gone = me.services.filter((x) => !me.targets.some((y) => y.service === x)).map((service) => ({ service, name: service.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " "), mine: false }));
    const places = [...me.targets, ...gone];
    return html`<section class="card pad">
      <div class="main"><h2>${t("me.title")}</h2><em-toggle .label=${t("me.title")} .checked=${me.enabled} @change=${(e: CustomEvent) => this._enable(e.detail.checked)}></em-toggle></div>
      <p class="text">${t("me.text")}</p>
      ${error}
      ${!appliances.length ? html`<div class="warn">${t(admin ? "me.no_appliances_admin" : "me.no_appliances")}</div>` : nothing}
      ${me.enabled ? html`
        ${appliances.length ? html`<h3>${t("me.appliances")}</h3><div class="rows">${appliances.map((d) => html`<em-list-row .icon=${deviceIcon(d)} .heading=${d.name}>
          <em-toggle .label=${d.name} .checked=${!me.muted.includes(d.id)} @change=${(e: CustomEvent) => this._save({ muted: this._toggle(me.muted, d.id, !e.detail.checked) })}></em-toggle></em-list-row>`)}</div>` : nothing}
        <h3>${t("me.phones")}</h3>
        ${places.length ? html`<div class="rows">${places.map((x) => html`<em-list-row .icon=${x.service.includes("mobile_app_") ? "mdi:cellphone" : "mdi:bell-outline"} .heading=${x.name} .secondary=${x.mine ? t("me.mine") : ""}>
          <em-toggle .label=${x.name} .checked=${me.services.includes(x.service)} @change=${(e: CustomEvent) => this._save({ services: this._toggle(me.services, x.service, e.detail.checked) })}></em-toggle></em-list-row>`)}</div>
          ${me.services.length ? nothing : html`<div class="warn">${t("me.pick_phone")}</div>`}`
          : html`<div class="warn">${t("me.no_phone")}</div>`}
        <em-form class="hours" .hass=${this.hass} .data=${me} .fields=${[
          { key: "from", kind: "time", label: t("me.from") }, { key: "until", kind: "time", label: t("me.until") },
        ] as Field[]} @value-changed=${(e: CustomEvent) => this._save({ [e.detail.key]: e.detail.value })}></em-form>
        <div><button class="outline" ?disabled=${!me.services.length} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${t("me.test")}</button></div>
        ${this._tested ? html`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : nothing}` : nothing}
    </section>`;
  }
}
