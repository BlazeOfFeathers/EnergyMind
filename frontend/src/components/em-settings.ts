import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { deleteItem, getEnergyPrefs, reorder, saveItems, saveSettings, setPeak, testNotification } from "../api";
import { currencySymbol, locale, unitPrice, watts } from "../format";
import { t } from "../i18n";
import { fromEnergyPrefs, parentLinks, powerSibling, shortName, type Found } from "../import";
import { priceScale, stateNumber } from "../model";
import { cardStyles, tokens } from "../styles/tokens";
import type { Collection, Config, Device, Hass, Kind, Live, Phase, Source } from "../types";
import { rangeOptions } from "./em-carrier";
import { DEVICE_ICONS, deviceIcon, guessIcon, KIND_ICONS } from "./icons";
import "./shared/em-dialog";
import "./shared/em-form";
import type { Field } from "./shared/em-form";
import "./shared/em-list-row";
import "./shared/em-toggle";

const POWER = ["W", "kW", "MW", "mW"];
const ENERGY = ["kWh", "Wh", "MWh", "GJ", "MJ"];
const VOLUME = ["m³", "L", "ft³", "CCF", "gal", ...ENERGY];
const FLOW = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...POWER];

type Item = Source | Phase | Device;

/** Link, change, reorder and remove everything the dashboard shows. */
@customElement("em-settings")
export class EmSettings extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) config!: Config;
  @property({ attribute: false }) live?: Live;
  @property({ attribute: false }) noStats: string[] = [];
  @state() private _edit: { collection: Collection; data: Record<string, any> } | null = null;
  @state() private _busy = false;
  @state() private _error = "";
  @state() private _tested = "";
  @state() private _import: { prefs: any; found: Found; off: Set<string> } | null = null;

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: flex; flex-direction: column; gap: 14px; }
      .cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 460px), 1fr)); gap: 14px; align-items: start; }
      .col { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
      .rows { margin: 0 -16px; }
      .move { display: flex; }
      .text { font-size: 14px; line-height: 1.45; color: var(--secondary-text-color); margin: -8px 0 0; }
      .warn { color: var(--em-warn-text); }
      .months { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px; }
      .months label { font-size: 13px; color: var(--secondary-text-color); }
      .months input { font: inherit; font-size: 15px; display: block; margin-top: 4px; width: 100%; box-sizing: border-box; height: 44px; padding: 0 10px; color: var(--primary-text-color); background: none; border: 1px solid var(--em-border-strong); border-radius: 8px; }
      .pick { display: flex; align-items: center; gap: 14px; min-height: 52px; }
      .pick > div { flex: 1; min-width: 0; line-height: 1.35; }
      .pick small { display: block; font-size: 13px; color: var(--secondary-text-color); overflow-wrap: anywhere; }
      .pick input { width: 20px; height: 20px; flex: none; accent-color: var(--primary-color); }
      h3 { font-size: 14px; font-weight: 500; margin: 14px 0 4px; color: var(--secondary-text-color); }
    `,
  ];

  /** Run a change; the answer is the new configuration. */
  private async _run(change: Promise<Config>): Promise<boolean> {
    this._busy = true;
    this._error = "";
    this.dispatchEvent(new CustomEvent("saving"));
    try {
      const config = await change;
      this.config = config;
      this.dispatchEvent(new CustomEvent("saved", { detail: config }));
      return true;
    } catch (err: any) {
      this._error = err?.message ?? String(err);
      this.dispatchEvent(new CustomEvent("failed"));
      return false;
    } finally {
      this._busy = false;
    }
  }

  // ---- add and change ----
  public add(collection: Collection, preset: Record<string, any> = {}) {
    this._error = "";
    const data: Record<string, any> = { ...this.config.defaults[collection], ...preset };
    if (collection === "phases") data.name = `L${this.config.phases.length + 1}`;
    this._edit = { collection, data };
  }

  private _fields(): Field[] {
    const { collection, data: d } = this._edit!;
    const name: Field = { key: "name", kind: "text", label: t("f.name") };
    const energy = (key: string, label: string, helper?: string): Field => ({ key, kind: "entity", label, helper, units: ENERGY });
    const power = (key: string, label: string, helper?: string): Field => ({ key, kind: "entity", label, helper, units: POWER });
    if (collection === "devices") {
      const parents = this.config.devices.filter((x) => x.id !== d.id && x.parent_id !== d.id);
      return [
        power("power_entity", t("f.power_entity")), energy("energy_entity", t("f.energy_entity"), t("f.energy_entity.help")),
        { key: "_n", kind: "note", label: t("f.energy_or_power") }, name,
        { key: "icon", kind: "icon", label: t("f.icon"), icons: d.icon && !DEVICE_ICONS.includes(d.icon) ? [d.icon, ...DEVICE_ICONS] : DEVICE_ICONS },
        { key: "parent_id", kind: "select", label: t("f.parent_id"), helper: t("f.parent_id.help"), show: parents.length > 0, options: [{ value: "", label: t("f.none") }, ...parents.map((x) => ({ value: x.id, label: x.name }))] },
        { key: "advice", kind: "bool", label: t("f.advice"), helper: t("f.advice.help"), show: !!d.power_entity },
        { key: "advice_power_w", kind: "number", label: t("f.advice_power_w"), helper: t("f.advice_power_w.help"), unit: "W", step: 50, show: !!d.power_entity && d.advice },
        { key: "advice_every_days", kind: "number", label: t("f.advice_every_days"), helper: t("f.advice_every_days.help"), step: 1, show: !!d.power_entity && d.advice },
      ];
    }
    if (collection === "phases") {
      return [
        name, power("power_entity", t("f.power_entity")), { key: "current_entity", kind: "entity", label: t("f.current_entity"), units: ["A", "mA"] },
        { key: "voltage_entity", kind: "entity", label: t("f.voltage_entity"), units: ["V", "mV", "kV"] }, energy("energy_entity", t("f.energy_entity"), t("f.energy_or_power")),
      ];
    }
    const kind = d.kind as Kind;
    const grid = kind === "grid";
    const electric = grid || kind === "solar";
    const price = (key: string, label: string): Field => ({ key, kind: "number", label, unit: currencySymbol(), show: !(key === "price" && kind === "solar") && (key === "price" || grid) });
    const priceEntity = (key: string, label: string, helper?: string): Field => ({ key, kind: "entity", label, helper, units: this._priceUnits(), show: !(key === "price_entity" && kind === "solar") && (key === "price_entity" || grid) });
    return [
      { key: "kind", kind: "select", label: t("f.kind"), options: (["grid", "solar", "gas", "water"] as Kind[]).map((k) => ({ value: k, label: t(`kind.${k}`) })) },
      name,
      electric ? power("power_entity", t("f.power_entity"), grid ? t("f.power_entity.grid") : undefined) : { key: "power_entity", kind: "entity", label: t("f.flow_entity"), helper: t("f.flow_entity.help"), units: FLOW },
      { key: "power_inverted", kind: "bool", label: t("f.power_inverted"), helper: t("f.power_inverted.help"), show: grid && !!d.power_entity },
      { ...power("export_power_entity", t("f.export_power_entity"), t("f.export_power_entity.help")), show: grid },
      electric ? energy("energy_entity", t(grid ? "f.energy_entity.grid" : "f.energy_entity"), t("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: t("f.energy_entity.volume"), helper: t("f.energy_entity.volume.help"), units: VOLUME },
      { ...energy("export_energy_entity", t("f.export_energy_entity")), show: grid },
      price("price", t("f.price", { unit: electric ? "kWh" : "m³" })), priceEntity("price_entity", t("f.price_entity"), t("f.price_entity.help")),
      price("export_price", t("f.export_price")), priceEntity("export_price_entity", t("f.export_price_entity")),
    ];
  }

  private _priceUnits(): string[] {
    const units = new Set(Object.values(this.hass.states).map((s) => s.attributes.unit_of_measurement).filter((u) => typeof u === "string" && /\/(kWh|MWh|m³|L)$/.test(u)));
    return units.size ? [...units] : [];
  }

  /** Fill in what follows from the sensor: name, icon, and the power sensor that belongs to a meter. */
  private _change(key: string, value: any) {
    const { collection, data } = this._edit!;
    const next = { ...data, [key]: value };
    if (value && (key === "power_entity" || key === "energy_entity") && collection !== "phases") {
      const friendly = this.hass.states[value]?.attributes.friendly_name;
      if (!next.name && friendly) next.name = shortName(friendly);
      if (key === "energy_entity" && !next.power_entity && !["gas", "water"].includes(next.kind)) next.power_entity = powerSibling(this.hass, value);
    }
    if (collection === "devices" && next.name !== data.name && (!data.icon || data.icon === guessIcon(data.name))) next.icon = guessIcon(next.name);
    this._edit = { collection, data: next };
  }

  private get _canSave() {
    const { collection, data: d } = this._edit!;
    const linked = Object.entries(d).some(([k, v]) => k.endsWith("_entity") && !k.includes("price") && v);
    return linked && (collection === "sources" || !!d.name?.trim());
  }

  private async _save() {
    const { collection, data } = this._edit!;
    const item = { ...data };
    if (collection === "sources" && !item.name?.trim()) item.name = t(`kind.${item.kind as Kind}`);
    if (await this._run(saveItems(this.hass, collection, [item]))) this._edit = null;
  }

  private async _delete() {
    const { collection, data } = this._edit!;
    if (await this._run(deleteItem(this.hass, collection, data.id))) this._edit = null;
  }

  private _move(collection: Collection, index: number, by: number) {
    const order = this.config[collection].map((x) => x.id);
    [order[index], order[index + by]] = [order[index + by], order[index]];
    this._run(reorder(this.hass, collection, order));
  }

  // ---- import ----
  public async openImport() {
    this._error = "";
    let prefs: any = null;
    try {
      prefs = await getEnergyPrefs(this.hass);
    } catch {
      /* never set up: Home Assistant answers with an error */
    }
    this._import = { prefs, found: fromEnergyPrefs(prefs, this.hass, this.config, (k) => t(`kind.${k}`)), off: new Set() };
  }

  private async _doImport() {
    const { prefs, found, off } = this._import!;
    const sources = found.sources.filter((_, i) => !off.has(`s${i}`));
    const devices = found.devices.filter((_, i) => !off.has(`d${i}`));
    if (sources.length && !(await this._run(saveItems(this.hass, "sources", sources)))) return;
    if (devices.length) {
      if (!(await this._run(saveItems(this.hass, "devices", devices)))) return;
      const links = parentLinks(prefs, this.config.devices);
      if (links.length && !(await this._run(saveItems(this.hass, "devices", links)))) return;
    }
    this._import = null;
  }

  private _importDialog() {
    const { found, off, prefs } = this._import!;
    const count = found.sources.length + found.devices.length;
    const toggle = (id: string) => { const next = new Set(off); if (!next.delete(id)) next.add(id); this._import = { ...this._import!, off: next }; };
    const row = (id: string, icon: string, x: Partial<Source & Device>) => html`<label class="pick"><input type="checkbox" .checked=${!off.has(id)} @change=${() => toggle(id)} />
      <ha-icon .icon=${icon}></ha-icon><div>${x.name}<small>${[x.energy_entity, x.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${x.kind === "gas" || x.kind === "water" ? nothing : html`<small>${x.power_entity ?? t("import.no_power")}</small>`}</div></label>`;
    return html`<em-dialog .heading=${t("import.title")} .saveLabel=${t("import.add")} .busy=${this._busy} .canSave=${count > off.size} .error=${this._error}
      @closed=${() => (this._import = null)} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${!prefs ? t("import.none") : count ? t("import.text") : t("import.nothing")}</div>
      ${found.sources.length ? html`<h3>${t("set.sources")}</h3>${found.sources.map((s, i) => row(`s${i}`, KIND_ICONS[s.kind!], s))}` : nothing}
      ${found.devices.length ? html`<h3>${t("set.devices")}</h3>${found.devices.map((d, i) => row(`d${i}`, deviceIcon(d as Device), d))}` : nothing}
    </em-dialog>`;
  }

  // ---- lists ----
  private _summary(x: Item): { text: string; warn: boolean } {
    const ids = Object.entries(x).filter(([k, v]) => k.endsWith("_entity") && v).map(([, v]) => v as string);
    if (!ids.length) return { text: t("set.unlinked"), warn: true };
    const meters = [x.energy_entity, "export_energy_entity" in x ? x.export_energy_entity : null];
    const gone = ids.find((id) => !this.hass.states[id] && !id.includes(":")); // an id with a colon is a statistic without entity
    if (gone) return { text: t("set.missing", { id: gone }), warn: true };
    const silent = this.noStats.find((id) => meters.includes(id) || (!x.energy_entity && id === x.power_entity));
    if (silent) return { text: t("set.no_stats", { id: silent }), warn: true };
    const show = x.power_entity ?? ("current_entity" in x ? x.current_entity : null) ?? x.energy_entity ?? ids[0];
    const s = this.hass.states[show];
    return { text: s ? `${s.attributes.friendly_name ?? show}: ${s.state} ${s.attributes.unit_of_measurement ?? ""}` : show, warn: false };
  }

  private _list(collection: Collection, icon: (x: any) => string, addLabel: string) {
    const items = this.config[collection] as Item[];
    return html`<section class="card pad">
      <h2>${t(`set.${collection}`)}</h2>
      <p class="text">${t(`set.${collection}_text`)}</p>
      ${items.length ? html`<div class="rows">${items.map((x, i) => {
        const s = this._summary(x);
        const parent = "parent_id" in x && x.parent_id ? this.config.devices.find((d) => d.id === x.parent_id)?.name : null;
        return html`<em-list-row .icon=${icon(x)} .heading=${x.name} .secondary=${parent ? `${s.text} (${t("dev.behind", { name: parent })})` : s.text} .variant=${s.warn ? "warn" : ""} clickable
          @row-click=${() => { this._error = ""; this._edit = { collection, data: { ...x } }; }}>
          <span class="move" @click=${(e: Event) => e.stopPropagation()}>
            <button class="icon" title=${t("set.up")} aria-label="${t("set.up")}: ${x.name}" ?disabled=${i === 0 || this._busy} @click=${() => this._move(collection, i, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${t("set.down")} aria-label="${t("set.down")}: ${x.name}" ?disabled=${i === items.length - 1 || this._busy} @click=${() => this._move(collection, i, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
      })}</div>` : nothing}
      <div><button class="outline" @click=${() => this.add(collection)}><ha-icon icon="mdi:plus"></ha-icon>${addLabel}</button></div>
    </section>`;
  }

  // ---- prices ----
  /** What a meter costs per kWh or m³, in words. */
  private _priceText(s: Source): { text: string; warn: boolean } {
    const now = (fixed: number | null, entity: string | null) => {
      if (!entity) return fixed;
      const v = stateNumber(this.hass.states, entity);
      return v === null ? null : v * priceScale(this.hass.states[entity]?.attributes.unit_of_measurement);
    };
    if (s.price === null && !s.price_entity) return { text: t("set.no_price"), warn: false };
    const v = now(s.price, s.price_entity);
    if (v === null) return { text: t("set.price_waiting"), warn: true };
    const volume = s.kind !== "grid" && !/Wh$/.test(this.hass.states[s.energy_entity ?? ""]?.attributes.unit_of_measurement ?? "");
    const back = s.kind === "grid" ? now(s.export_price, s.export_price_entity) : null;
    const text = t(s.price_entity ? "set.price_sensor" : "set.price_from", { v: unitPrice(v), unit: volume ? "m³" : "kWh" });
    return { text: back === null ? text : `${text}; ${t("set.price_export", { v: unitPrice(back) })}`, warn: false };
  }

  /** A sensor of SolarMind, whatever the user named it. */
  private _fromSolarMind = (key: string) =>
    Object.entries(this.hass.entities ?? {}).find(([, x]) => x.platform === "solarmind" && x.translation_key === key)?.[0] ?? null;


  private _prices() {
    const meters = this.config.sources.filter((s) => s.kind !== "solar");
    const sm = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") };
    const open = sm.price_entity ? meters.filter((s) => s.kind === "grid" && s.price_entity !== sm.price_entity) : [];
    return html`<section class="card pad">
        <h2>${t("set.prices")}</h2>
        <p class="text">${t("set.prices_text")}</p>
        ${meters.length ? html`<div class="rows">${meters.map((s) => {
          const p = this._priceText(s);
          return html`<em-list-row .icon=${s.icon || KIND_ICONS[s.kind]} .heading=${s.name} .secondary=${p.text} .variant=${p.warn ? "warn" : ""} clickable
            @row-click=${() => { this._error = ""; this._edit = { collection: "sources", data: { ...s } }; }}></em-list-row>`;
        })}</div>` : nothing}
        ${open.length ? html`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(saveItems(this.hass, "sources", open.map((s) => ({ id: s.id, ...sm }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${t("set.solarmind")}</button></div>` : nothing}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
          { key: "capacity_price_kw_year", kind: "number", label: t("f.capacity"), helper: t("f.capacity.help"), unit: currencySymbol(), step: 0.01 },
        ] as Field[]} @value-changed=${(e: CustomEvent) => this._setting(e.detail.key, e.detail.value)}></em-form>
      </section>`;
  }

  // ---- smart notifications ----
  private _advice() {
    const s = this.config.settings;
    const appliances = this.config.devices.filter((d) => d.power_entity && (d.advice || /dishwasher|washing-machine|tumble-dryer/.test(deviceIcon(d))));
    const phones = Object.keys(this.hass.services?.notify ?? {}).filter((x) => !["send_message", "persistent_notification"].includes(x))
      .sort((a, b) => Number(b.startsWith("mobile_app_")) - Number(a.startsWith("mobile_app_")) || a.localeCompare(b));
    // One that is gone stays in the list, so it can be switched off.
    const options = [...new Set([...phones.map((x) => `notify.${x}`), ...s.notify_services])].map((value) => ({ value, label: value.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " ") }));
    const surplus = this._fromSolarMind("surplus");
    return html`<section class="card pad">
        <h2>${t("set.advice")}</h2>
        <p class="text">${t("set.advice_text")}</p>
        ${appliances.length ? html`<div class="rows">${appliances.map((d) => html`<em-list-row .icon=${deviceIcon(d)} .heading=${d.name} clickable
            .secondary=${d.advice ? t("set.advice_on", { w: watts(((d.advice_power_w ?? 2000) * (s.advice_solar_pct ?? 80)) / 100) }) : t("set.advice_off")}
            @row-click=${() => { this._error = ""; this._edit = { collection: "devices", data: { ...d } }; }}>
            <em-toggle .label="${t("set.advice")}: ${d.name}" .checked=${d.advice} .disabled=${this._busy} @click=${(e: Event) => e.stopPropagation()}
              @change=${(e: CustomEvent) => this._run(saveItems(this.hass, "devices", [{ id: d.id, advice: e.detail.checked }]))}></em-toggle></em-list-row>`)}</div>`
          : html`<div class="muted" style="font-size:14px">${t("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${s} .fields=${[
          options.length ? { key: "notify_services", kind: "multi", label: t("f.notify"), options } : { key: "_n", kind: "note", label: t("set.no_phone") },
          { key: "surplus_entity", kind: "entity", label: t("f.surplus"), helper: t("f.surplus.help"), units: POWER },
        ] as Field[]} @value-changed=${(e: CustomEvent) => this._setting(e.detail.key, e.detail.value)}></em-form>
        ${surplus && s.surplus_entity !== surplus ? html`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", surplus)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${t("set.surplus_solarmind")}</button></div>` : nothing}
        <em-form .hass=${this.hass} .data=${s} .fields=${[
          { key: "advice_solar_pct", kind: "number", label: t("f.advice_solar_pct"), unit: "%", step: 5 },
          { key: "advice_price", kind: "number", label: t("f.advice_price"), helper: t("f.advice_price.help"), unit: currencySymbol(), step: 0.01 },
          { key: "advice_peak", kind: "bool", label: t("f.advice_peak") },
          { key: "advice_from", kind: "time", label: t("f.advice_from") },
          { key: "advice_until", kind: "time", label: t("f.advice_until") },
        ] as Field[]} @value-changed=${(e: CustomEvent) => this._setting(e.detail.key, e.detail.value)}></em-form>
        <div><button class="outline" ?disabled=${!s.notify_services.length || this._busy} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${t("set.test")}</button></div>
        ${this._tested ? html`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : nothing}
      </section>`;
  }

  private async _test() {
    this._tested = "";
    try {
      await this._flush(); // a phone chosen a moment ago
      const { sent } = await testNotification(this.hass);
      this._tested = sent ? t("set.test_ok", { n: sent }) : t("set.test_none");
    } catch (err: any) {
      this._tested = err?.message ?? String(err);
    }
  }

  private _general() {
    const s = this.config.settings;
    return html`<section class="card pad">
        <h2>${t("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...s, _min: s.peak_min_w / 1000 }} .fields=${[
          { key: "default_range", kind: "select", label: t("f.default_range"), helper: t("f.default_range.help"), options: rangeOptions() },
          { key: "fuse_a", kind: "number", label: t("f.fuse_a"), unit: "A" },
          { key: "month_peak_entity", kind: "entity", label: t("f.month_peak_entity"), helper: t("f.month_peak_entity.help"), units: POWER },
          { key: "_min", kind: "number", label: t("f.peak_min_w"), helper: t("f.peak_min_w.help"), unit: "kW", step: 0.1 },
        ] as Field[]} @value-changed=${(e: CustomEvent) => this._setting(e.detail.key, e.detail.value)}></em-form>
      </section>`;
  }

  private _peaks() {
    const month = this.live?.month ?? this.config.live.month;
    const [y, m] = month.split("-").map(Number);
    const keys = Array.from({ length: 11 }, (_, i) => { const d = new Date(Date.UTC(y, m - 1 - (11 - i), 1)); return d.toISOString().slice(0, 7); });
    const known = (this.live ?? this.config.live).months;
    return html`<section class="card pad">
        <h2>${t("set.peaks")}</h2>
        <p class="text">${t("set.peaks_text")}</p>
        <div class="months">${keys.map((key) => html`<label>${new Date(`${key}-15T12:00:00Z`).toLocaleDateString(locale(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${known[key] ? String(known[key].w / 1000) : ""}
            @change=${(e: Event) => { const v = (e.target as HTMLInputElement).value; this._run(setPeak(this.hass, key, v === "" ? null : Number(v) * 1000)); }} /></label>`)}</div>
      </section>`;
  }

  private _timer?: number;
  private _pending: Record<string, any> = {};
  /** Typing a number saves once you stop, not at every key. */
  private _setting(key: string, value: any) {
    Object.assign(this._pending, key === "_min" ? { peak_min_w: Math.round((value ?? 0) * 1000) } : { [key]: value });
    if (key === "notify_services") this._pending.notify_language = this.hass.language;
    this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } };
    window.clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this._flush(), 600);
  }

  private async _flush() {
    window.clearTimeout(this._timer);
    const changes = this._pending;
    this._pending = {};
    if (Object.keys(changes).length) await this._run(saveSettings(this.hass, changes));
  }

  render() {
    const e = this._edit;
    const fresh = e && !e.data.id;
    const kind = e?.collection === "sources" ? "source" : e?.collection === "phases" ? "phase" : "device";
    return html`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${t("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (s: Source) => s.icon || KIND_ICONS[s.kind], t("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", t("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", deviceIcon, t("set.add_device"))}
          ${this._prices()}
          ${this._advice()}
          ${this._peaks()}
        </div>
      </div>
      ${e ? html`<em-dialog .heading=${fresh ? t(`set.new_${kind}`) : e.data.name || t("set.edit")} .saveLabel=${fresh ? t("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!fresh}
        @closed=${() => (this._edit = null)} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${e.data} @value-changed=${(ev: CustomEvent) => this._change(ev.detail.key, ev.detail.value)}></em-form></em-dialog>` : nothing}
      ${this._import ? this._importDialog() : nothing}`;
  }
}
