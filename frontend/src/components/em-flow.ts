import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { kwh, watts } from "../format";
import { t } from "../i18n";
import type { LiveValues } from "../model";
import { cardStyles, tokens } from "../styles/tokens";
import type { Device, Range } from "../types";
import "./shared/em-segmented";
import type { SegOption } from "./shared/em-segmented";
import { deviceIcon } from "./icons";

const GAP = 72;

/** Where the power comes from and goes to: right now in watts, or over today or this month in kWh. Dots run along every line that carries power. */
@customElement("em-flow")
export class EmFlow extends LitElement {
  /** In watts for "now", else in kWh. */
  @property({ attribute: false }) live!: LiveValues;
  @property() range: Range = "now";
  @property({ attribute: false }) options: SegOption[] = [];
  @property({ attribute: false }) devices: Device[] = [];
  @property({ type: Boolean }) solar = false;
  @property({ type: Boolean }) grid = false;

  @state() private _narrow = false;
  private _resize = new ResizeObserver(([e]) => (this._narrow = e.contentRect.width > 0 && e.contentRect.width < 600));

  connectedCallback() { super.connectedCallback(); this._resize.observe(this); }
  disconnectedCallback() { super.disconnectedCallback(); this._resize.disconnect(); }

  static styles = [
    tokens,
    cardStyles,
    css`
      :host { display: block; min-width: 0; }
      .card { height: 100%; }
      .scroll { flex: 1; display: flex; align-items: center; }
      .area { position: relative; flex: none; margin: 0 auto; font-variant-numeric: tabular-nums; }
      svg { position: absolute; inset: 0; }
      path { fill: none; stroke-width: 2; stroke-opacity: 0.22; }
      path.on { stroke-opacity: 0.75; }
      circle { offset-distance: 50%; animation: run linear infinite; }
      @keyframes run { from { offset-distance: 0%; } to { offset-distance: 100%; } }
      @media (prefers-reduced-motion: reduce) { circle { animation: none; } }
      .node {
        position: absolute; box-sizing: border-box; border: 2px solid; border-radius: 50%; background: var(--em-surface); --mdc-icon-size: 24px;
        display: flex; flex-direction: column; align-items: center; justify-content: center; white-space: nowrap; font-size: 14px; line-height: 1.25;
      }
      .node > * { color: var(--primary-text-color); }
      .node b, .use b { font-weight: 500; }
      .node .cap { position: absolute; color: var(--secondary-text-color); }
      .use { position: absolute; height: 48px; display: flex; align-items: center; gap: 10px; line-height: 1.25; }
      .use.back { flex-direction: row-reverse; text-align: right; }
      .use .ring { flex: none; box-sizing: border-box; width: 48px; height: 48px; border-radius: 50%; border: 2px solid var(--em-grid); display: grid; place-items: center; background: var(--em-surface); --mdc-icon-size: 22px; }
      .use .name { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-size: 14px; color: var(--secondary-text-color); }
      .use b { font-size: 16px; }
    `,
  ];

  private _wire(d: string, w: number, color: string) {
    if (this.range !== "now") w *= 100; // kWh: only for how fast the dots run
    const on = w >= (this.range === "now" ? 1 : 0.5);
    // More power runs faster: 6 s for a few watts, 1.2 s from some kilowatts on.
    const seconds = Math.max(1.2, 6 - Math.log10(Math.max(w, 1)) * 1.4);
    return svg`<path d=${d} class=${on ? "on" : ""} style="stroke:${color}"></path>
      ${on ? svg`<circle r="4.5" style="fill:${color};offset-path:path('${d}');animation-duration:${seconds.toFixed(1)}s"></circle>` : nothing}`;
  }

  render() {
    const l = this.live;
    const show = this.range === "now" ? watts : kwh;
    const least = this.range === "now" ? 1 : 0.005;
    const home = l.house ?? 0;
    const using = this.devices.filter((d) => !d.parent_id && (l.devices[d.id] ?? 0) >= least).sort((a, b) => l.devices[b.id]! - l.devices[a.id]!);
    const shown = using.slice(0, 4);
    const rest = Math.max(0, home - shown.reduce((a, d) => a + l.devices[d.id]!, 0));
    const ends = shown.map((d) => ({ name: d.name, w: l.devices[d.id]!, icon: deviceIcon(d), rest: false }));
    if (this.grid && l.house !== null) ends.push({ name: t(using.length > 4 ? "flow.rest" : "flow.unmeasured"), w: rest, icon: "mdi:help-circle-outline", rest: true });
    // Wide: the devices to the right of the house. Narrow (phone): below it, on one line going down.
    const n = this._narrow;
    const mid = n ? 176 : 214;
    const home0 = n ? 206 : 236;
    const sun0 = n ? 114 : 140;
    const grid0 = n ? 0 : 4;
    const y0 = n ? 300 : mid - ((ends.length - 1) * GAP) / 2;
    const width = n ? 316 : 590;
    const height = n ? (ends.length ? y0 + (ends.length - 1) * GAP + 30 : 260) : 400;
    const gridEdge = grid0 + 92;
    const wireTo = (i: number) => {
      const y = y0 + i * GAP;
      const x = home0 + 52;
      return n ? `M${x} ${mid + 52}L${x} ${y - 18}Q${x} ${y} ${x - 18} ${y}L206 ${y}` : `M340 ${mid}C380 ${mid} 370 ${y} 410 ${y}`;
    };
    const sun1 = n ? 24 : 36;
    const sunEnd = sun1 + 84;
    const summary = `${t("flow.grid")} ${show(l.import)}, ${t("flow.solar")} ${show(l.solar)}, ${t("flow.home")} ${show(l.house)}`;
    return html`<section class="card pad" aria-label=${t("flow.title")}>
      <div class="head"><h2>${t("flow.title")}</h2><em-segmented .options=${this.options} .value=${this.range === "now" ? "now" : "period"}></em-segmented></div>
      <div class="scroll"><div class="area" style="width:${width}px;height:${height}px">
        <svg width=${width} height=${height} role="img" aria-label=${summary}>
          ${this.grid ? this._wire(`M${gridEdge} ${mid + 4}L${home0} ${mid + 4}`, l.import ?? 0, "var(--em-grid)") : nothing}
          ${this.solar && this.grid ? this._wire(`M${sun0 + 34} ${sunEnd}C${sun0 + 34} ${mid - 30} ${gridEdge + 40} ${mid - 10} ${gridEdge} ${mid - 10}`, l.export, "var(--em-export)") : nothing}
          ${this.solar ? this._wire(`M${sun0 + 50} ${sunEnd}C${sun0 + 50} ${mid - 30} ${home0 - 40} ${mid - 10} ${home0} ${mid - 10}`, Math.max(0, l.solar - l.export), "var(--em-solar)") : nothing}
          ${ends.map((e, i) => this._wire(wireTo(i), e.w, e.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? html`<div class="node" style="left:${grid0}px;top:${mid - 46}px;width:92px;height:92px;border-color:var(--em-grid)${this.range === "now" ? "" : ";font-size:12.5px"}">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? html`<span>← ${show(l.export)}</span><b>→ ${show(l.import)}</b>` : html`<b>${show(l.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${t("flow.grid")}</span></div>` : nothing}
        ${this.solar ? html`<div class="node" style="left:${sun0}px;top:${sun1}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${show(l.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${t("flow.solar")}</span></div>` : nothing}
        <div class="node" style="left:${home0}px;top:${mid - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${show(l.house)}</b><span class="cap" style=${n ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${t("flow.home")}</span></div>
        ${ends.map((e, i) => html`<div class="use ${n ? "back" : ""}" style="top:${y0 + i * GAP - 24}px;left:${n ? 0 : 410}px;width:${n ? 206 : 180}px">
          <span class="ring" style=${e.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${e.icon} style=${e.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${e.name}</span><b>${show(e.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
}
