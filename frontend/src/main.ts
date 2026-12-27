import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { getConfig, getStatistics, saveSettings, subscribeLive, type Stats } from "./api";
import { setLocale } from "./format";
import { setLanguage, t } from "./i18n";
import { buildModel, fetchStarts, historySpan, priceScale, statisticIds, stateNumber, type Model } from "./model";
import { locale } from "./format";
import { cardStyles, tokens } from "./styles/tokens";
import type { Config, Hass, Live } from "./types";
import "./components/em-overview";
import "./components/em-notifications";
import "./components/em-settings";
import type { EmOverview } from "./components/em-overview";
import type { EmSettings } from "./components/em-settings";

type Tab = "overview" | "notifications" | "settings";
const REFRESH = 60_000;

@customElement("energymind-panel")
export class EnergyMindPanel extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ type: Boolean }) narrow = false;
  @state() private _config?: Config;
  @state() private _live?: Live;
  @state() private _model: Model | null = null;
  @state() private _tab: Tab = "overview";
  @state() private _save: "" | "saving" | "saved" | "error" = "";
  @state() private _editing = false;
  @state() private _error = "";
  @state() private _statsError = "";
  @state() private _noStats: string[] = [];
  @query("em-overview") private _overview?: EmOverview;
  @query("em-settings") private _settings?: EmSettings;
  private _unsub?: () => void;
  private _started = false;
  private _timer?: number;
  private _saveTimer?: number;
  private _load = 0;
  private _wantHistory = false;
  private _history?: { key: string; stats: Promise<Stats> };

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: block; min-height: 100vh; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif)); font-size: 15px; line-height: 1.35; -webkit-font-smoothing: antialiased; }
      .bar { position: sticky; top: 0; z-index: 4; background: var(--app-header-background-color, var(--primary-background-color)); color: var(--app-header-text-color, var(--primary-text-color)); }
      .toolbar { display: flex; align-items: center; height: 56px; padding: 0 12px; box-sizing: border-box; border-bottom: 1px solid var(--divider-color); }
      h1 { margin: 0 0 0 12px; font-size: 20px; font-weight: 400; flex: 1; }
      .save { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; margin-right: 8px; --mdc-icon-size: 18px; }
      .save.error { color: var(--em-err-text); }
      .toolbar button.text, .toolbar button.filled { min-height: 36px; padding: 0 14px; }
      nav button:disabled { opacity: 0.4; cursor: default; }
      nav { display: flex; padding: 0 16px; background: var(--primary-background-color); color: var(--primary-text-color); border-bottom: 1px solid var(--divider-color); }
      nav button { font-size: 14px; font-weight: 500; padding: 0 22px; height: 46px; border: 0; border-bottom: 2px solid transparent; background: none; color: var(--secondary-text-color); cursor: pointer; }
      nav button:hover { color: var(--primary-text-color); }
      nav button[aria-current="page"] { color: var(--primary-color); border-color: var(--primary-color); }
      main { max-width: 1520px; margin: 0 auto; padding: 20px 24px 32px; box-sizing: border-box; }
      @media (max-width: 600px) { main { padding: 12px; } }
      .note { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; padding: 10px 14px; border-radius: 12px; background: color-mix(in srgb, var(--em-warn) 14%, transparent); font-size: 14px; }
      .note span { flex: 1; }
      .empty { max-width: 560px; margin: 8vh auto 0; padding: 32px; text-align: center; --mdc-icon-size: 44px; }
      .empty > ha-icon { color: var(--primary-color); }
      .empty h2 { font-size: 22px; font-weight: 400; margin: 12px 0 8px; line-height: 1.3; }
      .empty .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 22px; }
    `,
  ];

  updated() {
    if (this.hass && !this._started && this.isConnected) this._start();
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this._visible);
    this.requestUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this._visible);
    this._unsub?.();
    this._unsub = undefined;
    window.clearInterval(this._timer);
    this._started = false;
  }

  private _visible = () => { if (!document.hidden) this._refresh(); };

  private async _start() {
    this._started = true;
    setLanguage(this.hass.language);
    setLocale(this.hass.language, this.hass.config.currency);
    this._timer = window.setInterval(() => { if (!document.hidden) this._refresh(); }, REFRESH);
    try {
      this._setConfig(await getConfig(this.hass));
      const unsub = await subscribeLive(this.hass, (live) => (this._live = live));
      if (this.isConnected) this._unsub = unsub;
      else unsub();
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    }
  }

  private _setConfig(config: Config) {
    this._error = "";
    this._config = config;
    this._live = config.live;
    this._refresh();
  }

  /** A year of days is a lot to read, so only once someone looks at a month, and then once: it no longer changes. */
  private _earlier(ids: string[], now: number, tz: string): Promise<Stats> {
    if (!this._wantHistory) return Promise.resolve({});
    const { from, to } = historySpan(now, tz);
    const key = `${from} ${ids.join()}`;
    if (this._history?.key !== key) {
      const stats = getStatistics(this.hass, ids, new Date(from), "day", new Date(to)).catch(() => {
        this._history = undefined; // try again at the next refresh
        return {};
      });
      this._history = { key, stats };
    }
    return this._history.stats;
  }

  private _monthView = () => {
    if (this._wantHistory) return;
    this._wantHistory = true;
    this._refresh();
  };

  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  private async _refresh() {
    const c = this._config;
    if (!c) return;
    const turn = ++this._load;
    const ids = statisticIds(c);
    const tz = this.hass.config.time_zone;
    const now = Date.now();
    const from = fetchStarts(now, tz);
    try {
      const [fine, hourly, recent, earlier] = await Promise.all([
        getStatistics(this.hass, ids, new Date(from.fine), "5minute"),
        getStatistics(this.hass, ids, new Date(from.hourly), "hour"),
        getStatistics(this.hass, ids, new Date(from.daily), "day"),
        this._earlier(ids, now, tz),
      ]);
      if (turn !== this._load) return;
      const daily = Object.fromEntries(ids.map((id) => [id, [...(earlier[id] ?? []), ...(recent[id] ?? [])]]));
      const month = new Date(now).toLocaleDateString(locale(), { month: "long", timeZone: tz });
      this._model = buildModel(c, { fine, hourly, daily }, now, tz, month, (id) => stateNumber(this.hass.states, id),
        (id) => priceScale(this.hass.states[id]?.attributes.unit_of_measurement));
      this._noStats = ids.filter((id) => !fine[id] && !hourly[id] && !recent[id]);
      this._statsError = "";
    } catch (err: any) {
      if (turn === this._load) this._statsError = err?.message ?? String(err);
    }
  }

  private _flash(state: "saving" | "saved" | "error") {
    this._save = state;
    window.clearTimeout(this._saveTimer);
    if (state !== "saving") this._saveTimer = window.setTimeout(() => (this._save = ""), state === "saved" ? 2500 : 6000);
  }

  private async _saveLayout() {
    this._flash("saving");
    try {
      this._setConfig(await saveSettings(this.hass, this._overview!.layout));
      this._editing = false;
      this._flash("saved");
    } catch (err: any) {
      this._error = err?.message ?? String(err);
      this._flash("error");
    }
  }

  private async _setup(action: "import" | "manual") {
    this._tab = "settings";
    await this.updateComplete;
    if (action === "import") this._settings?.openImport();
    else this._settings?.add("sources");
  }

  private _empty() {
    const admin = this.hass.user?.is_admin;
    return html`<div class="card empty"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2>${t("empty.title")}</h2>
      <div class="muted">${t(admin ? "empty.text" : "empty.user")}</div>
      ${admin ? html`<div class="actions"><button class="filled" @click=${() => this._setup("import")}>${t("empty.import")}</button>
        <button class="outline" @click=${() => this._setup("manual")}>${t("empty.manual")}</button></div>` : nothing}</div>`;
  }

  render() {
    const c = this._config;
    const admin = this.hass?.user?.is_admin;
    const nothingLinked = c && !c.sources.length && !c.devices.length && !c.phases.length;
    return html`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : nothing}
        <h1>EnergyMind</h1>
        ${this._save ? html`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon><span class="word">${t(`save.${this._save}`)}</span></span>` : nothing}
        ${this._editing ? html`<button class="text" @click=${() => (this._editing = false)}>${t("cancel")}</button><button class="filled" ?disabled=${this._save === "saving"} @click=${this._saveLayout}>${t("save")}</button>`
          : admin && c && !nothingLinked && this._tab === "overview" ? html`<button class="icon" aria-label=${t("edit.start")} title=${t("edit.start")} @click=${() => (this._editing = true)}><ha-icon icon="mdi:pencil"></ha-icon></button>` : nothing}
      </div>
      ${html`<nav>${(["overview", "notifications", ...(admin ? ["settings"] : [])] as Tab[]).map((x) => html`<button ?disabled=${this._editing} aria-current=${this._tab === x ? "page" : "false"} @click=${() => (this._tab = x)}>${t(`tab.${x}`)}</button>`)}</nav>`}</div>
      <main>
        ${c && c.version !== __PANEL_VERSION__ ? html`<div class="note"><span>${t("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${t("panel.reload")}</button></div>` : nothing}
        ${this._error || this._statsError ? html`<div class="note" role="alert"><span>${this._error || t("panel.no_stats", { error: this._statsError })}</span></div>` : nothing}
        ${!c ? nothing
          : this._tab === "settings" && admin ? html`<em-settings .hass=${this.hass} .config=${c} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(e: CustomEvent) => { this._flash("saved"); this._setConfig(e.detail); }}></em-settings>`
          : this._tab === "notifications" ? html`<em-notifications .hass=${this.hass} .config=${c}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${() => this._flash("saved")}></em-notifications>`
          : nothingLinked ? this._empty()
          : html`<em-overview .hass=${this.hass} .config=${c} .live=${this._live} .model=${this._model} .editing=${this._editing} @month-view=${this._monthView}></em-overview>`}
      </main>`;
  }
}
