import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { change, currencySymbol, energyDigits, kwh, locale, money, monthName, num, power, volume, watts } from "../format";
import { t } from "../i18n";
import { liveValues, relative, soFar, stateNumber, total, type LiveValues, type Model, type Month, type Values } from "../model";
import { cardStyles, tableStyles, tokens } from "../styles/tokens";
import type { Config, Hass, Kind, Live, Range } from "../types";
import { deviceIcon, KIND_ICONS } from "./icons";
import "./em-bars";
import { rangeOptions } from "./em-carrier";
import "./em-flow";
import { hasPrices, monthTotal } from "./em-costs";
import "./em-month-select";
import "./em-months";
import "./shared/em-segmented";

const REST = "rest";

@customElement("em-overview")
export class EmOverview extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) config!: Config;
  @property({ attribute: false }) live?: Live;
  @property({ attribute: false }) model: Model | null = null;
  @state() private _useRange: Range = "day";
  @state() private _devRange: Range = "day";
  @state() private _picked: string | null = null;
  /** The month to compare with; undefined = the one before this month, "" = none. */
  @state() private _month?: string;

  static styles = [
    tokens,
    cardStyles,
    tableStyles,
    css`
      :host { display: flex; flex-direction: column; gap: 14px; font-variant-numeric: tabular-nums; }
      .chips { display: flex; flex-wrap: wrap; gap: 8px; }
      .chip { display: flex; align-items: center; gap: 7px; min-height: 34px; box-sizing: border-box; padding: 5px 14px 5px 10px; border: 1px solid var(--em-border); border-radius: 17px; background: var(--em-surface); font-size: 14px; --mdc-icon-size: 18px; }
      .chip ha-icon { color: var(--secondary-text-color); }
      .row { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--min, 340px)), 1fr)); gap: 14px; }
      .legend { display: flex; flex-wrap: wrap; gap: 8px 26px; }
      .legend > div { display: grid; grid-template-columns: 11px auto; column-gap: 8px; align-items: center; font-size: 14px; }
      .legend i { width: 11px; height: 11px; border-radius: 3px; }
      .legend b { grid-column: 2; font-size: 18px; font-weight: 500; }
      em-bars { flex: 1; }
      .facts { display: flex; flex-wrap: wrap; gap: 16px 24px; }
      .facts > div { flex: 1 1 140px; font-size: 14px; }
      .facts .big { display: flex; align-items: baseline; gap: 6px; }
      .facts .big b { font-size: 42px; font-weight: 300; line-height: 1.15; }
      .months { flex: 1; min-height: 170px; display: flex; gap: 6px; font-size: 13px; color: var(--secondary-text-color); }
      .months > div { flex: 1 1 0; max-width: 72px; min-width: 0; display: flex; flex-direction: column; align-items: center; }
      .months .fill { flex: 1; width: 80%; display: flex; flex-direction: column; justify-content: flex-end; text-align: center; }
      .months .fill i { border-radius: 3px 3px 0 0; background: color-mix(in srgb, var(--em-grid) 45%, var(--em-surface)); }
      .months .cur i { background: var(--em-grid); }
      .months .cap { align-self: stretch; text-align: center; border-top: 1px solid var(--em-border-strong); padding-top: 4px; }
      td.versus { white-space: nowrap; }
      .pickers { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
      .phase th, .phase td { height: 52px; }
      .phase tbody th { font-size: 18px; padding: 0 8px; }
      .phase thead th, .phase tfoot * { height: auto; }
      .load { display: flex; align-items: center; gap: 12px; }
      .load span { flex: none; min-width: 58px; font-weight: 500; }
      .split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 32px 36px; }
      @media (max-width: 1000px) { .split { grid-template-columns: minmax(0, 1fr); } }
      .left { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
      .devs { min-width: 600px; }
      .devs tbody tr:hover { background: var(--em-fill); }
      .devs tbody tr.on { background: color-mix(in srgb, var(--primary-color) 16%, transparent); }
      .devs th button { width: 100%; min-height: 48px; padding: 0 8px; display: flex; align-items: center; gap: 12px; border: 0; background: none; color: inherit; font-weight: 500; text-align: left; cursor: pointer; }
      .devs small { display: block; font-size: 12px; font-weight: 400; color: var(--secondary-text-color); }
      .disc { flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--em-fill); color: var(--secondary-text-color); --mdc-icon-size: 20px; }
      .disc.on { background: color-mix(in srgb, var(--em-grid) 22%, transparent); color: var(--em-grid-text); }
      .disc.go { background: color-mix(in srgb, var(--em-solar) 26%, transparent); color: color-mix(in srgb, var(--em-solar) 60%, var(--primary-text-color)); }
      .tips { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 14px 24px; }
      .tip { display: flex; align-items: center; gap: 12px; font-size: 14px; line-height: 1.4; }
      .share { display: flex; align-items: center; gap: 10px; min-width: 100px; }
      .share span { flex: none; width: 40px; }
      .devs tfoot th { padding-left: 56px; }
      td.sel { font-weight: 500; }
    `,
  ];

  private _of = (kind: Kind) => this.config.sources.filter((s) => s.kind === kind);

  private _status(l: LiveValues): string {
    const best = this.config.devices.filter((d) => !d.parent_id && (l.devices[d.id] ?? 0) > 5).sort((a, b) => l.devices[b.id]! - l.devices[a.id]!)[0];
    return best ? t("most", { name: best.name }) : "";
  }

  willUpdate() {
    if (!this.hasUpdated) this._useRange = this._devRange = this.config.settings.default_range;
  }

  firstUpdated() {
    if (this.config.settings.default_range === "month") this._monthView();
  }

  private _monthView() { this.dispatchEvent(new CustomEvent("month-view")); }

  private _setRange(which: "_useRange" | "_devRange", range: Range) {
    this[which] = range;
    if (range === "month") this._monthView();
  }

  // ---- comparing with an earlier month ----
  private get _other(): Month | null {
    const months = this.model?.months ?? [];
    if (this._month === "") return null;
    return months.find((m) => m.key === this._month) ?? months[0] ?? null;
  }
  private _name = (key: string, style: "long" | "short" = "long") => monthName(key, this.model!.today.key.slice(0, 4), style);
  private get _choices() { return (this.model?.months ?? []).map((m) => ({ key: m.key, label: this._name(m.key) })); }
  private _monthSelect() { return html`<em-month-select .months=${this._choices} .value=${this._other?.key ?? ""}></em-month-select>`; }

  /** This month against the same days of the chosen month. */
  private _ratio(mine: number | null | undefined, values: Values | undefined): number | null {
    return mine === null || mine === undefined || !values || !this.model ? null : relative(mine, soFar(values, this.model.today));
  }

  private _soFar() {
    const m = this.model;
    const other = this._other;
    if (!m || !other) return nothing;
    const month = this._name(other.key);
    const then = soFar(other.house, m.today);
    const ratio = relative(m.totals.month.house, then);
    if (then === null) return html`<div class="muted" style="font-size:14px">${t("cmp.gaps", { month })}</div>`;
    if (ratio === null) return nothing;
    const pct = Math.round(ratio * 100);
    return html`<div class="strong">${t(pct > 0 ? "cmp.so_far.more" : pct < 0 ? "cmp.so_far.less" : "cmp.so_far.same", { pct: `${num(Math.abs(pct))}%`, month, v: kwh(then) })}</div>`;
  }

  /** The total of every month; press one to compare with it. */
  private _past() {
    const m = this.model;
    const list = (m?.months ?? []).filter((x) => x.house.some((v) => v !== null));
    if (!m || !list.length) return nothing;
    const bar = (key: string, v: number, mark = "") => ({ key, name: this._name(key), short: this._name(key, "short"), value: v, text: `${num(v)}${mark}`, label: kwh(v) });
    const bars = [...list].reverse().map((x) => bar(x.key, total(x.house), x.house.includes(null) ? "*" : ""));
    return html`<em-months .bars=${[...bars, { ...bar(m.today.key, m.totals.month.house), current: true }]} .picked=${this._other?.key ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${t("cmp.months")}${bars.some((x) => x.text.endsWith("*")) ? ` ${t("cmp.partial")}` : ""}</div>`;
  }

  private _cost = (v: number | null | undefined) => (v === null || v === undefined ? "" : money(v));

  private _electricity(l: LiveValues) {
    const m = this.model;
    const elapsed = m?.ranges.day.house.filter((v) => v !== null).length ?? 0;
    const day = m?.totals.day.house ?? null;
    return html`<em-carrier .name=${t("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${this._status(l)}
      .now=${power(l.house)} .day=${kwh(day)} .month=${kwh(m?.totals.month.house)} .dayCost=${this._cost(m?.money.day.cost)} .monthCost=${this._cost(m?.money.month.cost)}
      .average=${day !== null && elapsed ? watts((day / Math.max(0.5, elapsed - 1 + (Date.now() % 3_600_000) / 3_600_000)) * 1000) : ""}
      .values=${this._values("house")} .compare=${{ day: m?.compare.day.house ?? null, month: this._ratio(m?.totals.month.house, this._other?.house) }}
      .other=${this._other?.house ?? []} .months=${this._choices} .picked=${this._other?.key ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }

  private _values(key: "house" | "gas" | "water"): Record<Range, Values> {
    const r = this.model?.ranges;
    return { now: r?.now[key] ?? [], day: r?.day[key] ?? [], month: r?.month[key] ?? [] };
  }

  private _volume(kind: "gas" | "water") {
    const sources = this._of(kind);
    if (!sources.length) return nothing;
    const states = this.hass.states;
    const m = this.model;
    const inKwh = sources.some((s) => /Wh$/.test(states[s.energy_entity ?? ""]?.attributes.unit_of_measurement ?? ""));
    const show = (v: number | null | undefined) => (inKwh ? kwh(v) : volume(v, kind === "water"));
    const flows = sources.map((s) => stateNumber(states, s.power_entity)).filter((v): v is number => v !== null);
    const unit = states[sources.find((s) => s.power_entity)?.power_entity ?? ""]?.attributes.unit_of_measurement ?? "";
    const flow = flows.length ? flows.reduce((a, b) => a + b, 0) : null;
    const hour = m ? m.totals.now[kind] : null;
    const [value, per] = flow !== null ? [num(flow, flow >= 100 ? 0 : 1), unit] : (show(hour).split(" ") as [string, string]);
    const active = (flow ?? hour ?? 0) > 0;
    return html`<em-carrier .name=${t(kind)} .icon=${KIND_ICONS[kind]} color="var(--em-${kind})" .active=${active} .status=${t(active ? "in_use" : "idle")}
      .now=${[value, per ?? ""]} .nowLabel=${flow === null ? t("last_hour") : ""} .day=${show(m?.totals.day[kind])} .month=${show(m?.totals.month[kind])} .dayCost=${this._cost(m?.money.day[kind])} .monthCost=${this._cost(m?.money.month[kind])}
      .values=${this._values(kind)} .compare=${{ day: m?.compare.day[kind] ?? null, month: this._ratio(m?.totals.month[kind], this._other?.[kind]) }}
      .other=${this._other?.[kind] ?? []} .months=${this._choices} .picked=${this._other?.key ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }

  private _chips(l: LiveValues) {
    const m = this.model;
    const chip = (icon: string, label: string, value: string, color = "") =>
      html`<div class="chip"><ha-icon .icon=${icon} style=${color ? `color:${color}` : ""}></ha-icon><span>${label}</span><span class="strong">${value}</span></div>`;
    const busiest = this._busiest(l);
    return html`<div class="chips">
      ${l.house !== null ? chip("mdi:lightning-bolt", t("chip.now"), watts(l.house), "var(--em-grid)") : nothing}
      ${m?.hasSun ? chip("mdi:white-balance-sunny", t("chip.solar"), kwh(m.totals.day.solar), "var(--em-solar)") : nothing}
      ${this.live?.month_peak_w ? chip("mdi:summit", t("chip.peak"), `${num(this.live.month_peak_w / 1000, 1)} kW`) : nothing}
      ${busiest?.share != null ? chip("mdi:format-columns", busiest.name, t("chip.load", { pct: `${num(busiest.share * 100)}%` })) : nothing}
      ${m && hasPrices(m, this.config) ? chip("mdi:cash", t("chip.cost"), money(monthTotal(m, this.config, this.live))) : nothing}
      ${m && m.money.month.saved !== null ? chip("mdi:piggy-bank-outline", t("chip.saved"), money(m.money.month.saved)) : nothing}
    </div>`;
  }

  private _use() {
    const m = this.model;
    const s = m?.ranges[this._useRange];
    const sum = m?.totals[this._useRange];
    const now = this._useRange === "now";
    const scale = (v: Values) => (now ? v.map((x) => (x === null ? null : x * 12)) : v);
    const solar = !!m?.hasSun;
    const item = (color: string, label: string, v: number | undefined) => html`<div><i style="background:${color}"></i><span class="muted">${label}</span><b>${kwh(v)}</b></div>`;
    const pct = sum && sum.house > 0 ? `${num((sum.solarUsed / sum.house) * 100)}%` : "0%";
    const fromGrid = s ? s.import : [];
    const month = this._useRange === "month";
    const other = month ? this._other : null;
    return html`<section class="card pad" aria-label=${t("use.title")}>
      <div class="head"><h2>${t(solar ? "use.title_solar" : "use.title")}</h2>
        <div class="pickers">${month ? this._monthSelect() : nothing}<em-segmented .options=${rangeOptions()} .value=${this._useRange} @value-changed=${(e: CustomEvent) => this._setRange("_useRange", e.detail.value)}></em-segmented></div></div>
      <div class="legend">
        ${item("var(--primary-text-color)", t("use.total"), sum?.house)}
        ${solar ? [item("var(--em-grid)", t("use.grid"), sum?.import), item("var(--em-solar)", t("use.solar"), sum?.solarUsed), item("var(--em-export)", t("use.export"), sum?.export)] : nothing}
      </div>
      ${month ? this._soFar() : nothing}
      ${s ? html`<em-bars .buckets=${s.buckets} .ghost=${other ? { name: this._name(other.key), values: other.house } : undefined} .unit=${now ? "kW" : "kWh"} .summary=${solar ? t(`use.covered.${this._useRange}`, { pct }) : ""}
        .stacks=${solar ? [{ name: t("use.solar"), color: "var(--em-solar)", values: scale(s.solarUsed) }, { name: t("use.grid"), color: "var(--em-grid)", values: scale(fromGrid) }]
          : [{ name: t("use.total"), color: "var(--em-grid)", values: scale(s.house) }]}
        .below=${solar ? { name: t("use.export"), color: "var(--em-export)", values: scale(s.export) } : undefined}></em-bars>` : nothing}
      ${month ? this._past() : nothing}
    </section>`;
  }

  private _peak() {
    const l = this.live;
    if (!l || !this._of("grid").some((s) => s.power_entity)) return nothing;
    const kw = (w: number | null | undefined) => (w === null || w === undefined ? "–" : num(w / 1000, 1));
    const months = Object.entries(l.months).sort(([a], [b]) => a.localeCompare(b)).slice(-12);
    const min = this.config.settings.peak_min_w || 0;
    const average = months.length ? months.reduce((a, [, p]) => a + Math.max(min, p.w), 0) / months.length : null;
    const goal = Math.max(min, l.month_peak_w ?? 0);
    const room = goal - (l.projected_w ?? 0);
    const cur = l.months[l.month];
    const when = cur?.ts ? new Date(cur.ts * 1000).toLocaleString(locale(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "";
    const top = Math.max(1, ...months.map(([, p]) => p.w));
    const fact = (label: string, value: string, note: string) =>
      html`<div><div class="muted strong">${label}</div><div class="big"><b>${value}</b><span class="muted">kW</span></div><div class="muted">${note}</div></div>`;
    return html`<section class="card pad" aria-label=${t("peak.title")}>
      <h2>${t("peak.title")}</h2>
      <div class="facts">
        ${fact(t("peak.quarter"), kw(l.quarter_w), l.projected_w !== null ? t("peak.expected", { v: `${kw(l.projected_w)} kW` }) : "")}
        ${fact(t("peak.month"), kw(l.month_peak_w), when || (l.month_peak_w ? "" : t("peak.none")))}
        ${fact(t("peak.average"), kw(average), months.length > 1 ? t("peak.months", { n: months.length }) : months.length ? t("peak.one_month") : "")}
      </div>
      ${l.projected_w !== null ? html`<div class="strong">${room > 0 ? t("peak.room", { v: `${kw(room)} kW` }) : t("peak.over")}</div>` : nothing}
      ${months.length ? html`<div class="months" role="img" aria-label="${t("peak.per_month")}: ${months.map(([m, p]) => `${m} ${kw(p.w)}`).join(", ")}">
        ${months.map(([key, p]) => html`<div class=${key === l.month ? "cur" : ""}><div class="fill"><span>${kw(p.w)}</span><i style="flex:0 0 ${(p.w / top) * 82}%"></i></div>
          <span class="cap">${new Date(`${key}-15T12:00:00Z`).toLocaleDateString(locale(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${t("peak.per_month")}${min ? html`. ${t("peak.min", { v: `${num(min / 1000, 1)} kW` })}` : nothing}</div>` : nothing}
    </section>`;
  }

  private _busiest(l: LiveValues) {
    const list = this.config.phases.map((p) => ({ name: p.name, a: l.phases[p.id].a })).filter((p) => p.a !== null).sort((x, y) => Math.abs(y.a!) - Math.abs(x.a!));
    if (!list.length) return null;
    const fuse = this.config.settings.fuse_a;
    return { ...list[0], share: fuse ? Math.abs(list[0].a!) / fuse : null };
  }

  private _phases(l: LiveValues) {
    const list = this.config.phases;
    if (!list.length) return nothing;
    const best = this._busiest(l);
    const fuse = this.config.settings.fuse_a;
    const scale = fuse || Math.max(1, ...list.map((p) => Math.abs(l.phases[p.id].a ?? 0)));
    const day = this.model?.totals.day.phases ?? {};
    const month = this.model?.totals.month.phases ?? {};
    const add = (f: (id: string) => number | null | undefined) => list.reduce((a, p) => a + (f(p.id) ?? 0), 0);
    const measured = list.some((p) => p.power_entity || p.energy_entity);
    return html`<section class="card pad" aria-label=${t("phase.title")}>
      <h2>${t("phase.title")}</h2>
      ${best ? html`<div class="strong">${fuse ? t("phase.busiest", { name: best.name, pct: `${num(best.share! * 100)}%`, a: num(fuse) }) : t("phase.busiest_plain", { name: best.name })}</div>` : nothing}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${t("phase.phase")}</th><th scope="col" style="text-align:left;width:34%">${t("phase.current")}</th><th scope="col">${t("phase.now")}</th><th scope="col">${t("phase.voltage")}</th>
          ${measured ? html`<th scope="col">${t("phase.day")}</th><th scope="col">${t("phase.month")}</th>` : nothing}</tr></thead>
        <tbody>${list.map((p) => {
          const v = l.phases[p.id];
          return html`<tr><th scope="row">${p.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, (Math.abs(v.a ?? 0) / scale) * 100)}%"></i></div><span>${num(v.a, 1)} A</span></div></td>
            <td>${num(v.w)}</td><td>${num(v.v)}</td>
            ${measured ? html`<td>${num(day[p.id], energyDigits(day[p.id] ?? 0))}</td><td>${num(month[p.id], 1)}</td>` : nothing}</tr>`;
        })}</tbody>
        <tfoot><tr><th scope="row">${t("total")}</th><td></td><td>${num(add((id) => l.phases[id].w))}</td><td></td>
          ${measured ? html`<td>${num(add((id) => day[id]), 2)}</td><td>${num(add((id) => month[id]), 1)}</td>` : nothing}</tr></tfoot>
      </table></div>
    </section>`;
  }

  private _devices(l: LiveValues) {
    const c = this.config;
    if (!c.devices.length) return nothing;
    const m = this.model;
    const r = this._devRange;
    const perKwh = m?.money.month.perKwh ?? null;
    const grid = this._of("grid").length > 0;
    const row = (id: string, name: string, icon: string, w: number | null, day: number | null, month: number | null, behind = "") => ({
      id, name, icon, w, day, month, behind, at: (r === "now" ? w : r === "day" ? day : month) ?? 0,
    });
    const rows = c.devices
      .map((d) => row(d.id, d.name, deviceIcon(d), l.devices[d.id], m?.totals.day.devices[d.id] ?? null, m?.totals.month.devices[d.id] ?? null,
        d.parent_id ? t("dev.behind", { name: c.devices.find((x) => x.id === d.parent_id)?.name ?? "" }) : ""))
      .sort((a, b) => b.at - a.at);
    if (grid) rows.push(row(REST, t("dev.unmeasured"), "mdi:help-circle-outline", l.unmeasured, m?.totals.day.unmeasured ?? null, m?.totals.month.unmeasured ?? null));
    const all = { w: l.house, day: m?.totals.day.house ?? null, month: m?.totals.month.house ?? null };
    const whole = (r === "now" ? all.w : all[r]) ?? 0;
    const top = Math.max(0.0001, ...rows.map((x) => x.at));
    const picked = rows.find((x) => x.id === this._picked) ?? null;

    const s = m?.ranges[r];
    const scale = (v: Values) => (r === "now" ? v.map((x) => (x === null ? null : x * 12)) : v);
    const mine = s && picked ? (picked.id === REST ? s.unmeasured : s.devices[picked.id]) : null;
    const rest = s && mine ? s.house.map((h, i) => (h === null ? null : Math.max(0, h - (mine[i] ?? 0)))) : null;
    const nothingUsed = !!mine && !mine.some((v) => (v ?? 0) > 0.0005);
    const other = r === "month" ? this._other : null;
    const then = (id: string | null) => (!other ? undefined : id === null ? other.house : id === REST ? other.unmeasured : other.devices[id]);
    const versus = (id: string | null, mine: number | null) => {
      if (!other) return nothing;
      const ratio = this._ratio(mine, then(id));
      const before = then(id) ? soFar(then(id)!, m!.today) : null;
      return html`<td class="versus" title=${before === null ? "" : `${this._name(other.key)}: ${kwh(before)}`}>${ratio === null ? "–" : change(ratio)}</td>`;
    };
    const cls = (x: Range) => (x === r ? "sel" : "");
    return html`<section class="card pad" aria-label=${t("dev.title")}>
      <div class="head"><h2>${t("dev.title")}</h2>
        <div class="pickers">${r === "month" ? this._monthSelect() : nothing}<em-segmented .options=${rangeOptions()} .value=${r} @value-changed=${(e: CustomEvent) => this._setRange("_devRange", e.detail.value)}></em-segmented></div></div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${picked?.name ?? t("dev.all_title")}</div><div class="muted" style="font-size:14px">${t(`sub.${r}`)}</div></div>
            ${picked ? html`<button class="outline" @click=${() => (this._picked = null)}>${t("dev.all")}</button>` : nothing}</div>
          ${s ? html`<em-bars .buckets=${s.buckets} .unit=${r === "now" ? "kW" : "kWh"} .ghost=${other ? { name: this._name(other.key), values: then(picked?.id ?? null) ?? [] } : undefined} .lead=${!!mine} .summary=${nothingUsed ? t("dev.none", { name: picked!.name }) : ""}
            .stacks=${mine ? [{ name: picked!.name, color: "var(--em-grid)", values: scale(mine) }, { name: t("dev.rest"), color: "var(--em-rest)", values: scale(rest!) }]
              : [{ name: t("use.total"), color: "var(--em-grid)", values: scale(s.house) }]}></em-bars>` : nothing}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:36%">${t("dev.device")}</th><th scope="col">${t("dev.now")}</th><th scope="col">${t("dev.day")}</th><th scope="col">${t("dev.month")}</th>${other ? html`<th scope="col">${t("cmp.to", { month: this._name(other.key, "short") })}</th>` : nothing}
              ${perKwh !== null ? html`<th scope="col">${t("dev.cost", { c: currencySymbol() })}</th>` : nothing}<th scope="col" style="text-align:left;padding-left:16px">${t("dev.share")}</th></tr></thead>
            <tbody>${rows.map((x) => html`<tr class=${picked?.id === x.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${picked?.id === x.id ? "true" : "false"} @click=${() => (this._picked = this._picked === x.id ? null : x.id)}>
                <span class="disc ${(x.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${x.icon}></ha-icon></span><span>${x.name}${x.behind ? html`<small>${x.behind}</small>` : nothing}</span></button></th>
              <td class=${cls("now")}>${num(x.w)}</td><td class=${cls("day")}>${num(x.day, 2)}</td><td class=${cls("month")}>${num(x.month, 1)}</td>${versus(x.id, x.month)}
              ${perKwh !== null ? html`<td class=${cls("month")}>${num(x.month === null ? null : x.month * perKwh, 2)}</td>` : nothing}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${(x.at / top) * 100}%"></i></div><span>${whole > 0 ? `${num((x.at / whole) * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${t("total")}</th><td>${num(all.w)}</td><td>${num(all.day, 2)}</td><td>${num(all.month, 1)}</td>${versus(null, all.month)}
              ${perKwh !== null ? html`<td>${num(all.month === null ? null : all.month * perKwh, 2)}</td>` : nothing}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${t("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }

  private _costs() {
    const m = this.model;
    if (!m) return nothing;
    if (!hasPrices(m, this.config)) {
      return this.hass.user?.is_admin && this.config.sources.some((s) => s.kind !== "solar")
        ? html`<section class="card pad"><h2>${t("cost.title")}</h2><div class="muted">${t("cost.empty")}</div></section>` : nothing;
    }
    return html`<em-costs .config=${this.config} .model=${m} .live=${this.live} .other=${this._other} .months=${this._choices} .initial=${this.config.settings.default_range}
      @value-changed=${this._wantMonth}></em-costs>`;
  }

  /** The appliances you want to hear about, and what each one is waiting for. */
  private _tips() {
    const advice = this.live?.advice ?? {};
    const list = this.config.devices.filter((d) => advice[d.id]);
    if (!list.length) return nothing;
    return html`<section class="card pad"><h2>${t("tip.title")}</h2><div class="tips">${list.map((d) => {
      const a = advice[d.id];
      const good = a.state.startsWith("good");
      const need = (a.need_w * (this.config.settings.advice_solar_pct ?? 80)) / 100;
      return html`<div class="tip"><span class="disc ${good ? "go" : a.state === "running" ? "on" : ""}"><ha-icon .icon=${deviceIcon(d)}></ha-icon></span>
        <div><div class="strong">${d.name}</div><div class=${good ? "strong" : "muted"}>${t(`tip.${a.state}`, { free: watts(a.surplus_w ?? 0), need: watts(need) })}</div></div></div>`;
    })}</div></section>`;
  }

  private _wantMonth = (e: CustomEvent) => { if (e.detail.value === "month") this._monthView(); };

  render() {
    const l = liveValues(this.config, this.hass.states, this.model);
    const electric = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    return html`
      ${this._chips(l)}
      <div class="row" style="--min:340px" @value-changed=${this._wantMonth}>${electric ? this._electricity(l) : nothing}${this._volume("gas")}${this._volume("water")}</div>
      ${electric ? html`<div class="row" style="--min:520px">
        <em-flow .live=${l} .devices=${this.config.devices} .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>${this._use()}</div>` : nothing}
      ${this._tips()}
      ${this._costs()}
      <div class="row" style="--min:480px">${this._peak()}${this._phases(l)}</div>
      ${this._devices(l)}`;
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener("month-picked", this._pickMonth);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener("month-picked", this._pickMonth);
  }

  private _pickMonth = (e: Event) => { this._month = (e as CustomEvent<string>).detail; };

  /** Only draw again when one of our own sensors changed, not on every state change in the house. */
  shouldUpdate(changed: Map<string, unknown>) {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const old = changed.get("hass") as Hass | undefined;
    if (!old) return true;
    const ids = [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((x) =>
      Object.entries(x).filter(([k, v]) => k.endsWith("_entity") && v).map(([, v]) => v as string));
    return ids.some((id) => old.states[id] !== this.hass.states[id]);
  }
}
