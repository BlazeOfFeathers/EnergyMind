import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { change, currencySymbol, kwh, locale, money, monthName, num, power, split, volume, watts } from "../format";
import { t } from "../i18n";
import { addGap, cardOrder, CARDS, isGap, moveCard, removeGap, WIDTHS, type Item, type Layout } from "../layout";
import { liveValues, relative, soFar, stateNumber, total, type LiveValues, type Model, type Month, type Values } from "../model";
import { cardStyles, tableStyles, tokens } from "../styles/tokens";
import type { Period } from "../period";
import type { Config, Hass, Kind, Live, Range } from "../types";
import { deviceIcon, KIND_ICONS } from "./icons";
import "./em-bars";
import "./em-carrier";
import type { Chart, Figure } from "./em-carrier";
import "./em-flow";
import { hasPrices, monthTotal } from "./em-costs";
import "./em-months";
import "./em-period";
import "./shared/em-segmented";

const REST = "rest";

@customElement("em-overview")
export class EmOverview extends LitElement {
  @property({ attribute: false }) hass!: Hass;
  @property({ attribute: false }) config!: Config;
  @property({ attribute: false }) live?: Live;
  /** The present: today and this month so far. */
  @property({ attribute: false }) present: Model | null = null;
  /** The day or month on the screen; the same as `present` unless it lies in the past. */
  @property({ attribute: false }) model: Model | null = null;
  /** What `model` shows. */
  @property({ attribute: false }) shown: Period = { view: "day", at: null };
  /** What was chosen; it differs from `shown` while that is being read. */
  @property({ attribute: false }) period: Period = { view: "day", at: null };
  /** Whether the cards are being arranged. */
  @property({ type: Boolean }) editing = false;
  /** The arrangement while editing; the panel saves it. */
  @state() layout: Layout = { card_order: [], card_widths: {}, card_hidden: [], default_range: "day" };
  @state() private _dragged: Item | null = null;
  @query(".cards") private _cards?: HTMLElement;
  /** The order of the elements. It stays put during a drag: a phone loses the touch on an element that moves. */
  private _dom: Item[] = [];
  private _places = new Map<Item, { x: number; y: number }>();
  private _drag?: { id: Item; grabX: number; grabY: number; x: number; y: number; over: Item | null; before: string[]; frame: number };
  @state() private _picked: string | null = null;
  /** The month to compare with; undefined = the one before this month, "" = none. */
  @state() private _month?: string;

  static styles = [
    tokens,
    cardStyles,
    tableStyles,
    css`
      :host { container-type: inline-size; display: flex; flex-direction: column; gap: 14px; font-variant-numeric: tabular-nums; }
      .chips { display: flex; flex-wrap: wrap; gap: 8px; }
      .chip { display: flex; align-items: center; gap: 7px; min-height: 34px; box-sizing: border-box; padding: 5px 14px 5px 10px; border: 1px solid var(--em-border); border-radius: 17px; background: var(--em-surface); font-size: 14px; --mdc-icon-size: 18px; }
      .chip ha-icon { color: var(--secondary-text-color); }
      .chip .short { display: none; }
      /* On a phone: one low strip with short names. It never wraps; what does not fit scrolls sideways. */
      @media (max-width: 600px) {
        .chips { flex-wrap: nowrap; gap: 0; overflow-x: auto; scrollbar-width: none; border: 1px solid var(--em-border); border-radius: var(--em-radius); background: var(--em-surface); }
        .chips::-webkit-scrollbar { display: none; }
        .chips .chip { flex: 1 0 auto; flex-direction: column; justify-content: center; gap: 0; min-height: 0; padding: 5px 7px; border: 0; border-radius: 0; background: none; white-space: nowrap; }
        .chips .chip ha-icon, .chip .long { display: none; }
        .chip .short { display: inline; }
        .chip span { font-size: 11px; line-height: 14px; color: var(--secondary-text-color); }
        .chip .strong { font-size: 14px; line-height: 18px; color: var(--primary-text-color); }
      }
      /* Stays below the header, so you can step through time from every card that follows. */
      .cards:not(.edit) > [data-card="period"] { top: 102px; z-index: 2; border-radius: var(--em-radius); background: var(--primary-background-color); }
      .cards:not(.edit) > [data-card="period"]:is(.l, .full) { position: sticky; } /* beside other cards it would cover them */
      @container (max-width: 640px) { .cards:not(.edit) > [data-card="period"] { position: sticky; } }
      .bar { padding: 7px 10px; }
      @container (max-width: 420px) { .bar { padding: 4px 6px; } .legend { gap: 8px 14px; } }
      .per { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; font-size: 14px; --mdc-icon-size: 18px; }
      .per b { font-weight: 500; }
      .per ha-icon { margin-right: 5px; }
      .using { display: grid; grid-template-columns: auto minmax(0, auto) minmax(40px, 1fr) auto; align-items: center; gap: 8px 12px; font-size: 14px; --mdc-icon-size: 20px; }
      .using ha-icon { color: var(--secondary-text-color); }
      .using b { font-weight: 500; text-align: right; }
      .cards.busy > :not([data-card="period"]) { opacity: 0.55; transition: opacity 0.15s 0.15s; }
      .cards { position: relative; display: flex; flex-wrap: wrap; gap: 14px; }
      .cell { box-sizing: border-box; min-width: 0; display: flex; flex-direction: column; flex: 1 1 100%; }
      .cell.s { flex-basis: min(100%, max(340px, 30%)); }
      .cell.m { flex-basis: min(100%, max(480px, 45%)); }
      /* A chosen width. The rows hold less on a tablet, and one card on a phone. */
      .cell.third { flex: 0 0 calc((100% - 28.1px) / 3); }
      .cell.half { flex: 0 0 calc((100% - 14.1px) / 2); }
      .cell.two_thirds { flex: 0 0 calc((100% - 28.1px) * 2 / 3 + 14px); }
      /* A spot left empty: nothing to see, except while arranging. Where the rows hold less, the cards close up. */
      [data-gap] { min-height: 60px; }
      .cards.edit [data-gap] { border-style: dashed; background: none; }
      .cards.edit [data-gap] .body { display: none; }
      .only-wide { --mdc-icon-size: 18px; }
      @container (max-width: 920px) { [data-gap], .gaps, .only-wide { display: none !important; } .cell.third { flex-basis: calc((100% - 14.1px) / 2); } .cell.two_thirds { flex-basis: 100%; } }
      @container (max-width: 640px) { .cell.third, .cell.half { flex-basis: 100%; } .grip em-segmented { display: none; } }
      .body { container-type: inline-size; flex: 1; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); }
      .edit .cell { --ha-card-border-width: 0; border: 1px solid var(--em-border-strong); border-radius: var(--em-radius); background: var(--em-surface); overflow: hidden; cursor: grab; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
      .edit .cell.dragged { z-index: 3; cursor: grabbing; border-color: var(--primary-color); box-shadow: var(--em-shadow-pop); }
      .edit .body { flex: none; max-height: 150px; overflow: hidden; pointer-events: none; opacity: 0.6; border-top: 1px solid var(--em-border); -webkit-mask-image: linear-gradient(#000 50%, transparent); mask-image: linear-gradient(#000 50%, transparent); }
      .grip { flex: 1; display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 8px; padding: 8px; touch-action: none; }
      .grip > ha-icon { color: var(--secondary-text-color); }
      .grip .name { flex: 1 1 90px; font-weight: 500; }
      .tools { flex: none; display: flex; margin-right: -4px; }
      .tools button.icon { width: 36px; height: 36px; }
      .hidden { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 14px; }
      button.chip { color: inherit; font: inherit; font-size: 14px; cursor: pointer; }
      button.chip:hover { border-color: var(--primary-color); }
      .grip em-segmented { flex: 1 1 100%; }
      .grip .always { font-size: 13px; padding-right: 8px; }
      .cell.third .always { display: none; } /* else the arrows wrap */
      .hint { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 8px 8px 8px 16px; border-radius: var(--em-radius); background: var(--em-fill-primary); font-size: 14px; }
      .hint span { flex: 1 1 240px; }
      @media (max-width: 600px) { .edit .body { display: none; } .grip .always { flex: 1 1 100%; order: 1; } .grip .always { padding: 0 8px 4px 32px; box-sizing: border-box; } }
      .legend { display: flex; flex-wrap: wrap; gap: 8px 26px; }
      .legend > div { display: grid; grid-template-columns: 11px auto; column-gap: 8px; align-items: center; font-size: 14px; }
      .legend i { width: 11px; height: 11px; border-radius: 3px; }
      .legend b { grid-column: 2; font-size: 18px; font-weight: 500; }
      .past { display: flex; flex-direction: column; gap: 14px; }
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
      .phase th, .phase td { height: 52px; }
      .phase tbody th { font-size: 18px; padding: 0 8px; }
      .phase thead th, .phase tfoot * { height: auto; }
      .load { display: flex; align-items: center; gap: 12px; }
      .load span { flex: none; min-width: 58px; font-weight: 500; }
      .split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 32px 36px; }
      @container (max-width: 820px) { .split { grid-template-columns: minmax(0, 1fr); } }
      .left { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
      .devs { min-width: 440px; }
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

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has("editing")) {
      this._endDrag();
      const { card_order, card_widths, card_hidden, default_range } = this.config.settings;
      this.layout = { card_order: cardOrder(card_order), card_widths: { ...card_widths }, card_hidden: [...(card_hidden ?? [])], default_range };
      this._places.clear();
    }
    if (!this._drag) this._dom = cardOrder(this.editing ? this.layout.card_order : this.config.settings.card_order);
  }

  updated() {
    if (this.editing) this._settle();
  }

  private get _past() { return this.shown.at !== null; }
  /** "Vandaag", "Deze maand", "29 december" or "november". */
  private _when(style: "long" | "short" = "long"): string {
    const { view, at } = this.shown;
    if (at === null) return style === "short" ? t(`range.${view}`) : t(view === "day" ? "today" : "this_month");
    const timeZone = this.hass.config.time_zone;
    return new Date(at).toLocaleDateString(locale(), view === "day" ? { timeZone, day: "numeric", month: style } : { timeZone, month: style });
  }

  // ---- arranging the cards
  private _cell = (id: Item) => this._cards?.querySelector<HTMLElement>(`[data-card="${id}"]`) ?? null;
  private _shown = () => cardOrder(this.layout.card_order).filter((id) => this._cell(id)?.offsetWidth);

  private _step(id: Item, by: 1 | -1) {
    const shown = this._shown();
    const to = shown[shown.indexOf(id) + by];
    if (to) this.layout = { ...this.layout, card_order: moveCard(cardOrder(this.layout.card_order), id, to) };
  }

  /** With a mouse a card can be held anywhere; with a finger by its bar, so the page still scrolls. */
  private _hold(e: PointerEvent, id: Item) {
    const path = e.composedPath() as HTMLElement[];
    const bar = path.some((x) => x.classList?.contains("grip"));
    if (!this.editing || this._drag || e.button || path.some((x) => x.localName === "button") || (e.pointerType !== "mouse" && !bar)) return;
    e.preventDefault();
    const box = this._cell(id)!.getBoundingClientRect();
    this._drag = { id, grabX: e.clientX - box.left, grabY: e.clientY - box.top, x: e.clientX, y: e.clientY, over: null, before: this.layout.card_order, frame: 0 };
    this._dragged = id;
    window.addEventListener("pointermove", this._move);
    window.addEventListener("pointerup", this._drop);
    window.addEventListener("pointercancel", this._cancel);
    window.addEventListener("keydown", this._escape);
    this._drag.frame = requestAnimationFrame(this._follow);
  }

  private _move = (e: PointerEvent) => { if (this._drag) { this._drag.x = e.clientX; this._drag.y = e.clientY; } };
  private _drop = () => this._endDrag();
  private _cancel = () => { if (this._drag) this.layout = { ...this.layout, card_order: this._drag.before }; this._endDrag(); };
  private _escape = (e: KeyboardEvent) => { if (e.key === "Escape") this._cancel(); };

  private _endDrag() {
    const d = this._drag;
    if (!d) return;
    cancelAnimationFrame(d.frame);
    window.removeEventListener("pointermove", this._move);
    window.removeEventListener("pointerup", this._drop);
    window.removeEventListener("pointercancel", this._cancel);
    window.removeEventListener("keydown", this._escape);
    const cell = this._cell(d.id);
    if (cell) cell.style.transform = "";
    this._drag = undefined;
    this._dragged = null;
  }

  /** Every frame of a drag: scroll near the edges, keep the card under the pointer, and make room where it is. */
  private _follow = () => {
    const d = this._drag;
    if (!d || !this._cards) return;
    const edge = 120;
    const speed = d.y < edge ? d.y - edge : d.y > innerHeight - edge ? d.y - innerHeight + edge : 0;
    // The card under the pointer makes the page longer, so stop where the cards end.
    if (speed < 0 || (speed > 0 && this._cards.getBoundingClientRect().bottom > innerHeight - 40)) window.scrollBy(0, speed / 8);
    const box = this._cards.getBoundingClientRect();
    const x = d.x - box.left;
    const y = d.y - box.top;
    this._hang(x, y);
    const over = this._shown().find((id) => {
      const c = this._cell(id)!;
      return x >= c.offsetLeft && x < c.offsetLeft + c.offsetWidth && y >= c.offsetTop && y < c.offsetTop + c.offsetHeight;
    }) ?? null;
    // Cards differ in size, so after a swap the pointer can still be over the same one: wait until it has left.
    if (over && over !== d.id && over !== d.over) this.layout = { ...this.layout, card_order: moveCard(cardOrder(this.layout.card_order), d.id, over) };
    d.over = over;
    d.frame = requestAnimationFrame(this._follow);
  };

  private _hang(x: number, y: number) {
    const d = this._drag!;
    const c = this._cell(d.id);
    if (c) c.style.transform = `translate(${x - d.grabX - c.offsetLeft}px, ${y - d.grabY - c.offsetTop}px)`;
  }

  /** Let the other cards slide to their new place. */
  private _settle() {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const id of this._dom) {
      const c = this._cell(id);
      if (!c) continue;
      const was = this._places.get(id);
      const at = { x: c.offsetLeft, y: c.offsetTop };
      this._places.set(id, at);
      if (was && !still && id !== this._drag?.id && (was.x !== at.x || was.y !== at.y)) {
        c.animate([{ transform: `translate(${was.x - at.x}px, ${was.y - at.y}px)` }, { transform: "none" }], { duration: 180, easing: "ease-out" });
      }
    }
    if (this._drag && this._cards) {
      const box = this._cards.getBoundingClientRect();
      this._hang(this._drag.x - box.left, this._drag.y - box.top);
    }
  }

  // ---- comparing with an earlier month ----
  private get _other(): Month | null {
    const months = this.model?.months ?? [];
    if (this._month === "") return null;
    return months.find((m) => m.key === this._month) ?? months[0] ?? null;
  }
  private _name = (key: string, style: "long" | "short" = "long") => monthName(key, this.model!.today.key.slice(0, 4), style);
  private get _than() { return this._other ? this._name(this._other.key) : ""; }
  private get _choices() { return (this.model?.months ?? []).map((m) => ({ key: m.key, label: this._name(m.key) })); }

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
    return html`<div class="strong">${t(`cmp.${this._past ? "whole" : "so_far"}.${pct > 0 ? "more" : pct < 0 ? "less" : "same"}`, { pct: `${num(Math.abs(pct))}%`, month, v: kwh(then) })}</div>`;
  }

  /** The total of every month; press one to compare with it. */
  private _allMonths() {
    const m = this.model;
    const list = (m?.months ?? []).filter((x) => x.house.some((v) => v !== null));
    if (!m || !list.length) return nothing;
    const bar = (key: string, v: number, mark = "") => ({ key, name: this._name(key), short: this._name(key, "short"), value: v, text: `${num(v)}${mark}`, label: kwh(v) });
    const bars = [...list].reverse().map((x) => bar(x.key, total(x.house), x.house.includes(null) ? "*" : ""));
    return html`<em-months .bars=${[...bars, { ...bar(m.today.key, m.totals.month.house), current: true }]} .picked=${this._other?.key ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${t("cmp.months")}${bars.some((x) => x.text.endsWith("*")) ? ` ${t("cmp.partial")}` : ""}</div>`;
  }

  private _cost = (v: number | null | undefined) => (v === null || v === undefined ? "" : money(v));

  private _figure = (value: string, cost = ""): Figure => ({ label: this._when(), value: split(value), cost });

  private _electricity() {
    const r = this.shown.view;
    const m = this.model;
    const sum = m?.totals[r];
    const part = (color: string, label: string, v: number) => html`<div><i style="background:${color}"></i><span class="muted">${label}</span><b>${kwh(v)}</b></div>`;
    const phases = this.config.phases.filter((p) => p.power_entity || p.energy_entity);
    return html`<em-carrier .name=${t("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .main=${this._figure(kwh(sum?.house), this._cost(m?.money[r].cost))}
      .compare=${{ day: m?.compare.day.house ?? null, month: null }} .chart=${this._use(r)}
      .than=${this._than} .range=${r}>
      ${m?.hasSun && sum ? html`<div class="legend" slot="parts">
        ${part("var(--em-grid)", t("use.grid"), sum.import)}${part("var(--em-solar)", t("use.solar"), sum.solarUsed)}${part("var(--em-export)", t("use.export"), sum.export)}</div>` : nothing}
      ${phases.length && sum ? html`<div class="per" slot="parts"><span class="muted">${t("phase.per")}</span>${phases.map((p) => html`<span>${p.name} <b>${kwh(sum.phases[p.id])}</b></span>`)}</div>` : nothing}
      ${r === "month" ? html`<div slot="parts">${this._soFar()}</div><div class="past" slot="past">${this._allMonths()}</div>` : nothing}</em-carrier>`;
  }

  /** What the house uses at this moment, the last hour, and which devices take it. */
  private _liveUse(l: LiveValues) {
    const using = this.config.devices.filter((d) => (l.devices[d.id] ?? 0) >= 1).map((d) => ({ name: d.name, icon: deviceIcon(d), w: l.devices[d.id]! })).sort((a, b) => b.w - a.w);
    if (this._of("grid").length && (l.unmeasured ?? 0) >= 1) using.push({ name: t("dev.unmeasured"), icon: "mdi:help-circle-outline", w: l.unmeasured! });
    const top = Math.max(1, ...using.map((x) => x.w));
    const hour = this._use("now");
    const chart = hour?.stacks.some((x) => x.values.some(Boolean)) ? hour : undefined;
    const [value, unit] = power(l.house);
    const flows = (["gas", "water"] as const).flatMap((kind) => {
      const linked = this._of(kind).map((s) => s.power_entity).filter((id) => stateNumber(this.hass.states, id) !== null) as string[];
      const v = linked.reduce((a, id) => a + stateNumber(this.hass.states, id)!, 0);
      return linked.length ? [html`<span><ha-icon .icon=${KIND_ICONS[kind]} style="color:var(--em-${kind})"></ha-icon>${t(kind)} <b>${num(v, v >= 100 ? 0 : 1)} ${this.hass.states[linked[0]].attributes.unit_of_measurement ?? ""}</b></span>`] : [];
    });
    return html`<section class="card pad" aria-label=${t("live.title")}>
      <div class="head"><h2>${t("live.title")}</h2><span class="live">${t("range.now")}</span></div>
      <div class="facts"><div class="big"><b>${value}</b><span class="muted">${unit}</span></div></div>
      ${flows.length ? html`<div class="per">${flows}</div>` : nothing}
      ${using.length ? html`<div class="using">${using.map((x) => html`<ha-icon .icon=${x.icon}></ha-icon><span>${x.name}</span><div class="meter"><i style="width:${(x.w / top) * 100}%"></i></div><b>${watts(x.w)}</b>`)}</div>` : nothing}
      ${chart ? html`<div class="muted" style="font-size:14px">${t("sub.now")}</div>
        <em-bars .buckets=${chart.buckets} .stacks=${chart.stacks} .below=${chart.below} .unit=${chart.unit} .summary=${chart.summary ?? ""}></em-bars>` : nothing}
    </section>`;
  }

  /** What the house used, from the sun and from the grid, with what went back below it. */
  private _use(r: Range): Chart | undefined {
    const m = r === "now" ? this.present : this.model;
    if (!m) return undefined;
    const s = m.ranges[r];
    const sum = m.totals[r];
    const now = r === "now";
    const scale = (v: Values) => (now ? v.map((x) => (x === null ? null : x * 12)) : v);
    const other = r === "month" ? this._other : null;
    const pct = sum.house > 0 ? `${num((sum.solarUsed / sum.house) * 100)}%` : "0%";
    return {
      buckets: s.buckets, unit: now ? "kW" : "kWh", summary: m.hasSun ? t(`use.covered.${r !== "now" && this._past ? "past" : r}`, { pct }) : "",
      ghost: other ? { name: this._name(other.key), values: other.house } : undefined,
      stacks: m.hasSun
        ? [{ name: t("use.solar"), color: "var(--em-solar)", values: scale(s.solarUsed) }, { name: t("use.grid"), color: "var(--em-grid)", values: scale(s.import) }]
        : [{ name: t("use.total"), color: "var(--em-grid)", values: scale(s.house) }],
      below: m.hasSun ? { name: t("use.export"), color: "var(--em-export)", values: scale(s.export) } : undefined,
    };
  }

  /** What the panels yield, whether the house used it or it went back. */
  private _solar() {
    if (!this._of("solar").length) return nothing;
    const m = this.model;
    const r = this.shown.view;
    const other = r === "month" ? this._other : null;
    const chart: Chart | undefined = !m ? undefined : {
      buckets: m.ranges[r].buckets, unit: "kWh", light: true,
      stacks: [{ name: t("solar.title"), color: "var(--em-solar)", values: m.ranges[r].solar }],
      ghost: other ? { name: this._name(other.key), values: other.solar } : undefined,
    };
    return html`<em-carrier .name=${t("solar.title")} .icon=${KIND_ICONS.solar} color="var(--em-solar)" .main=${this._figure(kwh(m?.totals[r].solar))}
      .chart=${chart} .compare=${{ day: m?.compare.day.solar ?? null, month: this._ratio(m?.totals.month.solar, this._other?.solar) }}
      .than=${this._than} .range=${r}></em-carrier>`;
  }

  private _volume(kind: "gas" | "water") {
    const sources = this._of(kind);
    if (!sources.length) return nothing;
    const states = this.hass.states;
    const m = this.model;
    const inKwh = sources.some((s) => /Wh$/.test(states[s.energy_entity ?? ""]?.attributes.unit_of_measurement ?? ""));
    const show = (v: number | null | undefined) => (inKwh ? kwh(v) : volume(v, kind === "water"));
    const r = this.shown.view;
    return html`<em-carrier .name=${t(kind)} .icon=${KIND_ICONS[kind]} color="var(--em-${kind})" .main=${this._figure(show(m?.totals[r][kind]), this._cost(m?.money[r][kind]))}
      .chart=${this._volumeChart(kind, inKwh)} .compare=${{ day: m?.compare.day[kind] ?? null, month: this._ratio(m?.totals.month[kind], this._other?.[kind]) }}
      .than=${this._than} .range=${this.shown.view}></em-carrier>`;
  }

  private _volumeChart(kind: "gas" | "water", inKwh: boolean): Chart | undefined {
    const m = this.model;
    if (!m) return undefined;
    const r = this.shown.view;
    const other = r === "month" ? this._other : null;
    const mine = m.ranges[r][kind];
    // Water in litres, as long as no bar reaches a cubic metre.
    const litres = kind === "water" && [...mine, ...(other?.water ?? [])].every((v) => (v ?? 0) < 1);
    const scale = (v: Values) => (litres ? v.map((x) => (x === null ? null : x * 1000)) : v);
    return {
      buckets: m.ranges[r].buckets, unit: inKwh ? "kWh" : litres ? "l" : "m³", decimals: litres ? 0 : undefined, light: true,
      stacks: [{ name: t(kind), color: `var(--em-${kind})`, values: scale(mine) }],
      ghost: other ? { name: this._name(other.key), values: scale(other[kind]) } : undefined,
    };
  }

  private _chips(l: LiveValues) {
    const m = this.present;
    const chip = (icon: string, label: string, short: string, value: string, color = "", brief = value) =>
      html`<div class="chip" title="${label}: ${value}"><ha-icon .icon=${icon} style=${color ? `color:${color}` : ""}></ha-icon><span class="long">${label}</span><span class="short">${short}</span>
        <span class="strong long">${value}</span><span class="strong short">${brief}</span></div>`;
    const busiest = this._busiest(l);
    const load = busiest?.share != null ? `${num(busiest.share * 100)}%` : "";
    return html`<div class="chips">
      ${l.house !== null ? chip("mdi:lightning-bolt", t("chip.now"), t("chip.now"), watts(l.house), "var(--em-grid)") : nothing}
      ${m?.hasSun ? chip("mdi:white-balance-sunny", t("chip.solar"), t("flow.solar"), kwh(m.totals.day.solar), "var(--em-solar)") : nothing}
      ${this.live?.month_peak_w ? chip("mdi:summit", t("chip.peak"), t("chip.peak_short"), `${num(this.live.month_peak_w / 1000, 1)} kW`) : nothing}
      ${load ? chip("mdi:format-columns", busiest!.name, busiest!.name, t("chip.load", { pct: load }), "", load) : nothing}
      ${m && hasPrices(m, this.config) ? chip("mdi:cash", t("chip.cost"), t("cost.title"), money(monthTotal(m, this.config, this.live))) : nothing}
      ${m && m.money.month.saved !== null ? chip("mdi:piggy-bank-outline", t("chip.saved"), t("chip.saved_short"), money(m.money.month.saved), "var(--em-solar)") : nothing}
    </div>`;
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
    return html`<section class="card pad" aria-label=${t("phase.title")}>
      <div class="head"><h2>${t("phase.title")}</h2><span class="live">${t("range.now")}</span></div>
      ${best ? html`<div class="strong">${fuse ? t("phase.busiest", { name: best.name, pct: `${num(best.share! * 100)}%`, a: num(fuse) }) : t("phase.busiest_plain", { name: best.name })}</div>` : nothing}
      <div class="scroll"><table class="phase">
        <thead><tr><th scope="col">${t("phase.phase")}</th><th scope="col" style="text-align:left;width:45%">${t("phase.current")}</th><th scope="col">${t("phase.now")}</th><th scope="col">${t("phase.voltage")}</th></tr></thead>
        <tbody>${list.map((p) => {
          const v = l.phases[p.id];
          return html`<tr><th scope="row">${p.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, (Math.abs(v.a ?? 0) / scale) * 100)}%"></i></div><span>${num(v.a, 1)} A</span></div></td>
            <td>${num(v.w)}</td><td>${num(v.v)}</td></tr>`;
        })}</tbody>
        <tfoot><tr><th scope="row">${t("total")}</th><td></td><td>${num(list.reduce((a, p) => a + (l.phases[p.id].w ?? 0), 0))}</td><td></td></tr></tfoot>
      </table></div>
    </section>`;
  }

  private _devices() {
    const c = this.config;
    if (!c.devices.length) return nothing;
    const m = this.model;
    const r = this.shown.view;
    const digits = r === "day" ? 2 : 1;
    const used = m?.totals[r];
    // What the grid cost, spread over everything used, so the total is the one on the costs card.
    const paid = m?.costs[r].import ? total(m.costs[r].import!) : null;
    const perKwh = paid !== null && used?.house ? paid / used.house : null;
    const row = (id: string, name: string, icon: string, v: number | null, behind = "") => ({ id, name, icon, v, behind });
    const rows = c.devices
      .map((d) => row(d.id, d.name, deviceIcon(d), used?.devices[d.id] ?? null, d.parent_id ? t("dev.behind", { name: c.devices.find((x) => x.id === d.parent_id)?.name ?? "" }) : ""))
      .sort((a, b) => (b.v ?? 0) - (a.v ?? 0));
    if (this._of("grid").length) rows.push(row(REST, t("dev.unmeasured"), "mdi:help-circle-outline", used?.unmeasured ?? null));
    const all = used?.house ?? null;
    const top = Math.max(0.0001, ...rows.map((x) => x.v ?? 0));
    const picked = rows.find((x) => x.id === this._picked) ?? null;

    const s = m?.ranges[r];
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
    const cost = (v: number | null) => (perKwh === null ? nothing : html`<td>${num(v === null ? null : v * perKwh, 2)}</td>`);
    return html`<section class="card pad" aria-label=${t("dev.title")}>
      <div class="head"><h2>${t("dev.title")}</h2>
</div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${picked?.name ?? t("dev.all_title")}</div><div class="muted" style="font-size:14px">${t(`sub.${r}`, { when: this._when() })}</div></div>
            ${picked ? html`<button class="outline" @click=${() => (this._picked = null)}>${t("dev.all")}</button>` : nothing}</div>
          ${s ? html`<em-bars .buckets=${s.buckets} .unit=${"kWh"} .ghost=${other ? { name: this._name(other.key), values: then(picked?.id ?? null) ?? [] } : undefined} .lead=${!!mine} .summary=${nothingUsed ? t("dev.none", { name: picked!.name }) : ""}
            .stacks=${mine ? [{ name: picked!.name, color: "var(--em-grid)", values: mine }, { name: t("dev.rest"), color: "var(--em-rest)", values: rest! }]
              : [{ name: t("use.total"), color: "var(--em-grid)", values: s.house }]}></em-bars>` : nothing}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:40%">${t("dev.device")}</th><th scope="col">kWh</th>${other ? html`<th scope="col">${t("cmp.to", { month: this._name(other.key, "short") })}</th>` : nothing}
              ${perKwh !== null ? html`<th scope="col">${currencySymbol()}</th>` : nothing}<th scope="col" style="text-align:left;padding-left:16px">${t("dev.share")}</th></tr></thead>
            <tbody>${rows.map((x) => html`<tr class=${picked?.id === x.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${picked?.id === x.id ? "true" : "false"} @click=${() => (this._picked = this._picked === x.id ? null : x.id)}>
                <span class="disc"><ha-icon .icon=${x.icon}></ha-icon></span><span>${x.name}${x.behind ? html`<small>${x.behind}</small>` : nothing}</span></button></th>
              <td class="sel">${num(x.v, digits)}</td>${versus(x.id, x.v)}${cost(x.v)}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${((x.v ?? 0) / top) * 100}%"></i></div><span>${all ? `${num(((x.v ?? 0) / all) * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${t("total")}</th><td>${num(all, digits)}</td>${versus(null, all)}${cost(all)}<td></td></tr></tfoot>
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
    // The capacity tariff of a month in the past goes by the peak of that month.
    const live = this.live && this._past ? { ...this.live, month_peak_w: this.live.months[m.today.key]?.w ?? null } : this.live;
    return html`<em-costs .config=${this.config} .model=${m} .live=${live} .label=${this._when()} .past=${this._past} .other=${this._other} .range=${this.shown.view}></em-costs>`;
  }

  /** The appliances you want to hear about, and what each one is waiting for. */
  private _tips() {
    const advice = this.live?.advice ?? {};
    const list = this.config.devices.filter((d) => advice[d.id]);
    if (!list.length) return nothing;
    return html`<section class="card pad"><div class="head"><h2>${t("tip.title")}</h2><span class="live">${t("range.now")}</span></div><div class="tips">${list.map((d) => {
      const a = advice[d.id];
      const good = a.state.startsWith("good");
      const need = (a.need_w * (this.config.settings.advice_solar_pct ?? 80)) / 100;
      return html`<div class="tip"><span class="disc ${good ? "go" : a.state === "running" ? "on" : ""}"><ha-icon .icon=${deviceIcon(d)}></ha-icon></span>
        <div><div class="strong">${d.name}</div><div class=${good ? "strong" : "muted"}>${t(`tip.${a.state}`, { free: watts(a.surplus_w ?? 0), need: watts(need) })}</div></div></div>`;
    })}</div></section>`;
  }

  private _card(id: Item, l: LiveValues) {
    const electric = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    if (isGap(id)) return "";
    switch (id) {
      case "electricity": return electric ? this._electricity() : nothing;
      case "solar": return this._solar();
      case "gas": case "water": return this._volume(id);
      case "flow": return electric ? html`<em-flow .live=${l} .devices=${this.config.devices} .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>` : nothing;
      case "live": return electric ? this._liveUse(l) : nothing;
      case "period": return html`<section class="card bar" aria-label=${t("period.title")}><em-period .months=${this._choices} .picked=${this._other?.key ?? ""} .period=${this.period} .tz=${this.hass.config.time_zone}></em-period></section>`;
      case "tips": return this._tips();
      case "costs": return this._costs();
      case "peak": return this._peak();
      case "phases": return this._phases(l);
      case "devices": return this._devices();
    }
  }

  private _title(id: Item): string {
    if (isGap(id)) return t("edit.gap");
    switch (id) {
      case "electricity": case "gas": case "water": return t(id);
      case "solar": return t("solar.title");
      case "flow": return t("flow.title");
      case "live": return t("live.title");
      case "period": return t("period.title");
      case "tips": return t("tip.title");
      case "costs": return t("cost.title");
      case "peak": return t("peak.title");
      case "phases": return t("phase.title");
      case "devices": return t("dev.title");
    }
  }

  private _setWidth(id: Item, width: string) {
    const { [id]: _, ...rest } = this.layout.card_widths;
    this.layout = { ...this.layout, card_widths: width ? { ...rest, [id]: width } : rest };
  }

  private _hide(id: Item, hide: boolean) {
    const rest = this.layout.card_hidden.filter((x) => x !== id);
    this.layout = { ...this.layout, card_hidden: hide ? [...rest, id] : rest };
    this._places.delete(id); // it comes back in place, not sliding in from where it was
  }

  private _grip(id: Item, first: boolean, last: boolean) {
    const name = this._title(id);
    const shows = CARDS.find((c) => c.id === id)?.shows;
    const gap = isGap(id);
    const add = t(gap ? "edit.gap_remove" : "edit.gap_add");
    return html`<div class="grip"><ha-icon icon="mdi:drag"></ha-icon><span class="name">${name}</span>
      ${shows ? html`<span class="muted always">${t(shows === "now" ? "edit.now" : "edit.period")}</span>` : nothing}
      <span class="tools">
      ${gap ? nothing : html`<button class="icon" aria-label="${t("edit.hide")}: ${name}" title=${t("edit.hide")} @click=${() => this._hide(id, true)}><ha-icon icon="mdi:eye-off-outline"></ha-icon></button>`}
      <button class="icon gaps" aria-label="${add}: ${name}" title=${add} @click=${() => (this.layout = gap ? removeGap(this.layout, id) : addGap(this.layout, id))}><ha-icon icon=${gap ? "mdi:close" : "mdi:plus-box-outline"}></ha-icon></button>
      <button class="icon" ?disabled=${first} aria-label="${t("set.up")}: ${name}" title=${t("set.up")} @click=${() => this._step(id, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
      <button class="icon" ?disabled=${last} aria-label="${t("set.down")}: ${name}" title=${t("set.down")} @click=${() => this._step(id, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button></span>
      <em-segmented size="sm" role="group" aria-label="${t("edit.width")}: ${name}" .value=${this.layout.card_widths[id] ?? ""} .options=${[...(gap ? [] : [""]), ...WIDTHS].map((value) => ({ value, label: t(`width.${value || "auto"}` as "width.auto") }))}
        @value-changed=${(e: CustomEvent) => this._setWidth(id, e.detail.value)}></em-segmented></div>`;
  }

  render() {
    const l = liveValues(this.config, this.hass.states, this.present);
    const edit = this.editing;
    const busy = this.period.at !== this.shown.at || this.period.view !== this.shown.view;
    const order = edit ? cardOrder(this.layout.card_order) : this._dom;
    const hidden = new Set<string>(edit ? this.layout.card_hidden : this.config.settings.card_hidden ?? []);
    const cards = this._dom.filter((id) => !hidden.has(id)).map((id) => ({ id, size: CARDS.find((c) => c.id === id)?.size ?? "", content: this._card(id, l) })).filter((c) => c.content !== nothing);
    const away = edit ? this._dom.filter((id) => hidden.has(id) && this._card(id, l) !== nothing) : [];
    const widths = edit ? this.layout.card_widths : this.config.settings.card_widths ?? {};
    const shown = order.filter((id) => cards.some((c) => c.id === id));
    return html`
      ${edit ? html`<div class="hint"><span>${t("edit.hint")} <span class="only-wide"><ha-icon icon="mdi:plus-box-outline"></ha-icon> ${t("edit.hint_gap")}</span></span>
          <em-segmented size="sm" aria-label=${t("f.default_range")} .options=${[{ value: "day", label: t("range.day") }, { value: "month", label: t("range.month") }]} .value=${this.layout.default_range}
            @value-changed=${(e: CustomEvent) => (this.layout = { ...this.layout, default_range: e.detail.value })}></em-segmented>
          <button class="text" @click=${() => (this.layout = { card_order: cardOrder([]), card_widths: {}, card_hidden: [], default_range: "day" })}>${t("edit.reset")}</button></div>
        ${away.length ? html`<div class="hidden" role="group" aria-label=${t("edit.hidden")}><span class="muted">${t("edit.hidden")}</span>${away.map((id) => html`<button class="chip" aria-label="${t("edit.show")}: ${this._title(id)}" title=${t("edit.show")} @click=${() => this._hide(id, false)}><ha-icon icon="mdi:eye-outline"></ha-icon>${this._title(id)}</button>`)}</div>` : nothing}`
        : this._chips(l)}
      <div class="cards ${edit ? "edit" : ""} ${busy ? "busy" : ""}" aria-busy=${busy ? "true" : "false"}>${repeat(cards, (c) => c.id, ({ id, size, content }) => html`
        <div class="cell ${widths[id] ?? size} ${this._dragged === id ? "dragged" : ""}" data-card=${id} ?data-gap=${isGap(id)} style=${this._dragged ? `order:${order.indexOf(id)}` : ""} @pointerdown=${(e: PointerEvent) => this._hold(e, id)}>
          ${edit ? this._grip(id, id === shown[0], id === shown[shown.length - 1]) : nothing}
          <div class="body" ?inert=${edit}>${content}</div></div>`)}</div>`;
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
