/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const jt = globalThis, os = jt.ShadowRoot && (jt.ShadyCSS === void 0 || jt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, rs = Symbol(), _s = /* @__PURE__ */ new WeakMap();
let Vs = class {
  constructor(t, s, i) {
    if (this._$cssResult$ = !0, i !== rs) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (os && t === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (t = _s.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && _s.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const pi = (e) => new Vs(typeof e == "string" ? e : e + "", void 0, rs), U = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + e[r + 1], e[0]);
  return new Vs(s, e, rs);
}, ui = (e, t) => {
  if (os) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const i = document.createElement("style"), n = jt.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, e.appendChild(i);
  }
}, ys = os ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const i of t.cssRules) s += i.cssText;
  return pi(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: mi, defineProperty: gi, getOwnPropertyDescriptor: vi, getOwnPropertyNames: fi, getOwnPropertySymbols: _i, getPrototypeOf: yi } = Object, Pe = globalThis, bs = Pe.trustedTypes, bi = bs ? bs.emptyScript : "", Gt = Pe.reactiveElementPolyfillSupport, ft = (e, t) => e, Lt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? bi : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let s = e;
  switch (t) {
    case Boolean:
      s = e !== null;
      break;
    case Number:
      s = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(e);
      } catch {
        s = null;
      }
  }
  return s;
} }, as = (e, t) => !mi(e, t), $s = { attribute: !0, type: String, converter: Lt, reflect: !1, useDefault: !1, hasChanged: as };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Pe.litPropertyMetadata ?? (Pe.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Xe = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = $s) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, s);
      n !== void 0 && gi(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, s, i) {
    const { get: n, set: r } = vi(this.prototype, t) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: n, set(o) {
      const l = n == null ? void 0 : n.call(this);
      r == null || r.call(this, o), this.requestUpdate(t, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? $s;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ft("elementProperties"))) return;
    const t = yi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ft("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ft("properties"))) {
      const s = this.properties, i = [...fi(s), ..._i(s)];
      for (const n of i) this.createProperty(n, s[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const s = litPropertyMetadata.get(t);
      if (s !== void 0) for (const [i, n] of s) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, i] of this.elementProperties) {
      const n = this._$Eu(s, i);
      n !== void 0 && this._$Eh.set(n, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const s = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const n of i) s.unshift(ys(n));
    } else t !== void 0 && s.push(ys(t));
    return s;
  }
  static _$Eu(t, s) {
    const i = s.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((s) => this.enableUpdating = s), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((s) => s(this));
  }
  addController(t) {
    var s;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((s = t.hostConnected) == null || s.call(t));
  }
  removeController(t) {
    var s;
    (s = this._$EO) == null || s.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const i of s.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ui(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((s) => {
      var i;
      return (i = s.hostConnected) == null ? void 0 : i.call(s);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
      var i;
      return (i = s.hostDisconnected) == null ? void 0 : i.call(s);
    });
  }
  attributeChangedCallback(t, s, i) {
    this._$AK(t, i);
  }
  _$ET(t, s) {
    var r;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : Lt).toAttribute(s, i.type);
      this._$Em = t, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var r, o;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((r = l.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? l.converter : Lt;
      this._$Em = n;
      const d = c.fromAttribute(s, l.type);
      this[n] = d ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, s, i, n = !1, r) {
    var o;
    if (t !== void 0) {
      const l = this.constructor;
      if (n === !1 && (r = this[t]), i ?? (i = l.getPropertyOptions(t)), !((i.hasChanged ?? as)(r, s) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(l._$Eu(t, i)))) return;
      this.C(t, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, s, { useDefault: i, reflect: n, wrapped: r }, o) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? s ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (s = void 0), this._$AL.set(t, s)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, o] of n) {
        const { wrapped: l } = o, c = this[r];
        l !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, o, c);
      }
    }
    let t = !1;
    const s = this._$AL;
    try {
      t = this.shouldUpdate(s), t ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((n) => {
        var r;
        return (r = n.hostUpdate) == null ? void 0 : r.call(n);
      }), this.update(s)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(s);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var s;
    (s = this._$EO) == null || s.forEach((i) => {
      var n;
      return (n = i.hostUpdated) == null ? void 0 : n.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((s) => this._$ET(s, this[s]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Xe.elementStyles = [], Xe.shadowRootOptions = { mode: "open" }, Xe[ft("elementProperties")] = /* @__PURE__ */ new Map(), Xe[ft("finalized")] = /* @__PURE__ */ new Map(), Gt == null || Gt({ ReactiveElement: Xe }), (Pe.reactiveElementVersions ?? (Pe.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _t = globalThis, ws = (e) => e, Ut = _t.trustedTypes, xs = Ut ? Ut.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Bs = "$lit$", ze = `lit$${Math.random().toFixed(9).slice(2)}$`, Fs = "?" + ze, $i = `<${Fs}>`, Ve = document, $t = () => Ve.createComment(""), wt = (e) => e === null || typeof e != "object" && typeof e != "function", ls = Array.isArray, wi = (e) => ls(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Zt = `[ 	
\f\r]`, mt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ks = /-->/g, Es = />/g, Te = RegExp(`>|${Zt}(?:([^\\s"'>=/]+)(${Zt}*=${Zt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ss = /'/g, As = /"/g, qs = /^(?:script|style|textarea|title)$/i, Gs = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), h = Gs(1), zs = Gs(2), Be = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), Ms = /* @__PURE__ */ new WeakMap(), He = Ve.createTreeWalker(Ve, 129);
function Zs(e, t) {
  if (!ls(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return xs !== void 0 ? xs.createHTML(t) : t;
}
const xi = (e, t) => {
  const s = e.length - 1, i = [];
  let n, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = mt;
  for (let l = 0; l < s; l++) {
    const c = e[l];
    let d, g, u = -1, m = 0;
    for (; m < c.length && (o.lastIndex = m, g = o.exec(c), g !== null); ) m = o.lastIndex, o === mt ? g[1] === "!--" ? o = ks : g[1] !== void 0 ? o = Es : g[2] !== void 0 ? (qs.test(g[2]) && (n = RegExp("</" + g[2], "g")), o = Te) : g[3] !== void 0 && (o = Te) : o === Te ? g[0] === ">" ? (o = n ?? mt, u = -1) : g[1] === void 0 ? u = -2 : (u = o.lastIndex - g[2].length, d = g[1], o = g[3] === void 0 ? Te : g[3] === '"' ? As : Ss) : o === As || o === Ss ? o = Te : o === ks || o === Es ? o = mt : (o = Te, n = void 0);
    const _ = o === Te && e[l + 1].startsWith("/>") ? " " : "";
    r += o === mt ? c + $i : u >= 0 ? (i.push(d), c.slice(0, u) + Bs + c.slice(u) + ze + _) : c + ze + (u === -2 ? l : _);
  }
  return [Zs(e, r + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class xt {
  constructor({ strings: t, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const l = t.length - 1, c = this.parts, [d, g] = xi(t, s);
    if (this.el = xt.createElement(d, i), He.currentNode = this.el.content, s === 2 || s === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (n = He.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const u of n.getAttributeNames()) if (u.endsWith(Bs)) {
          const m = g[o++], _ = n.getAttribute(u).split(ze), y = /([.?@])?(.*)/.exec(m);
          c.push({ type: 1, index: r, name: y[2], strings: _, ctor: y[1] === "." ? Ei : y[1] === "?" ? Si : y[1] === "@" ? Ai : It }), n.removeAttribute(u);
        } else u.startsWith(ze) && (c.push({ type: 6, index: r }), n.removeAttribute(u));
        if (qs.test(n.tagName)) {
          const u = n.textContent.split(ze), m = u.length - 1;
          if (m > 0) {
            n.textContent = Ut ? Ut.emptyScript : "";
            for (let _ = 0; _ < m; _++) n.append(u[_], $t()), He.nextNode(), c.push({ type: 2, index: ++r });
            n.append(u[m], $t());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Fs) c.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = n.data.indexOf(ze, u + 1)) !== -1; ) c.push({ type: 7, index: r }), u += ze.length - 1;
      }
      r++;
    }
  }
  static createElement(t, s) {
    const i = Ve.createElement("template");
    return i.innerHTML = t, i;
  }
}
function nt(e, t, s = e, i) {
  var o, l;
  if (t === Be) return t;
  let n = i !== void 0 ? (o = s._$Co) == null ? void 0 : o[i] : s._$Cl;
  const r = wt(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== r && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), r === void 0 ? n = void 0 : (n = new r(e), n._$AT(e, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (t = nt(e, n._$AS(e, t.values), n, i)), t;
}
class ki {
  constructor(t, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: s }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? Ve).importNode(s, !0);
    He.currentNode = n;
    let r = He.nextNode(), o = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let d;
        c.type === 2 ? d = new lt(r, r.nextSibling, this, t) : c.type === 1 ? d = new c.ctor(r, c.name, c.strings, this, t) : c.type === 6 && (d = new zi(r, this, t)), this._$AV.push(d), c = i[++l];
      }
      o !== (c == null ? void 0 : c.index) && (r = He.nextNode(), o++);
    }
    return He.currentNode = Ve, n;
  }
  p(t) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, s), s += i.strings.length - 2) : i._$AI(t[s])), s++;
  }
}
class lt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, s, i, n) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = s.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, s = this) {
    t = nt(this, t, s), wt(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== Be && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : wi(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && wt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Ve.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: s, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = xt.createElement(Zs(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === n) this._$AH.p(s);
    else {
      const o = new ki(n, this), l = o.u(this.options);
      o.p(s), this.T(l), this._$AH = o;
    }
  }
  _$AC(t) {
    let s = Ms.get(t.strings);
    return s === void 0 && Ms.set(t.strings, s = new xt(t)), s;
  }
  k(t) {
    ls(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const r of t) n === s.length ? s.push(i = new lt(this.O($t()), this.O($t()), this, this.options)) : i = s[n], i._$AI(r), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); t !== this._$AB; ) {
      const n = ws(t).nextSibling;
      ws(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class It {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, i, n, r) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = s, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = p;
  }
  _$AI(t, s = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = nt(this, t, s, 0), o = !wt(t) || t !== this._$AH && t !== Be, o && (this._$AH = t);
    else {
      const l = t;
      let c, d;
      for (t = r[0], c = 0; c < r.length - 1; c++) d = nt(this, l[i + c], s, c), d === Be && (d = this._$AH[c]), o || (o = !wt(d) || d !== this._$AH[c]), d === p ? t = p : t !== p && (t += (d ?? "") + r[c + 1]), this._$AH[c] = d;
    }
    o && !n && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ei extends It {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class Si extends It {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class Ai extends It {
  constructor(t, s, i, n, r) {
    super(t, s, i, n, r), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = nt(this, t, s, 0) ?? p) === Be) return;
    const i = this._$AH, n = t === p && i !== p || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== p && (i === p || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class zi {
  constructor(t, s, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    nt(this, t);
  }
}
const Mi = { I: lt }, Kt = _t.litHtmlPolyfillSupport;
Kt == null || Kt(xt, lt), (_t.litHtmlVersions ?? (_t.litHtmlVersions = [])).push("3.3.3");
const Pi = (e, t, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new lt(t.insertBefore($t(), r), r, void 0, s ?? {});
  }
  return n._$AI(e), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ie = globalThis;
let W = class extends Xe {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var s;
    const t = super.createRenderRoot();
    return (s = this.renderOptions).renderBefore ?? (s.renderBefore = t.firstChild), t;
  }
  update(t) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Pi(s, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return Be;
  }
};
var Is;
W._$litElement$ = !0, W.finalized = !0, (Is = Ie.litElementHydrateSupport) == null || Is.call(Ie, { LitElement: W });
const Yt = Ie.litElementPolyfillSupport;
Yt == null || Yt({ LitElement: W });
(Ie.litElementVersions ?? (Ie.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Z = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Oi = { attribute: !0, type: String, converter: Lt, reflect: !1, hasChanged: as }, ji = (e = Oi, t, s) => {
  const { kind: i, metadata: n } = s;
  let r = globalThis.litPropertyMetadata.get(n);
  if (r === void 0 && globalThis.litPropertyMetadata.set(n, r = /* @__PURE__ */ new Map()), i === "setter" && ((e = Object.create(e)).wrapped = !0), r.set(s.name, e), i === "accessor") {
    const { name: o } = s;
    return { set(l) {
      const c = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, c, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, e, l), l;
    } };
  }
  if (i === "setter") {
    const { name: o } = s;
    return function(l) {
      const c = this[o];
      t.call(this, l), this.requestUpdate(o, c, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function v(e) {
  return (t, s) => typeof s == "object" ? ji(e, t, s) : ((i, n, r) => {
    const o = n.hasOwnProperty(r);
    return n.constructor.createProperty(r, i), o ? Object.getOwnPropertyDescriptor(n, r) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function P(e) {
  return v({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ci = (e, t, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Vt(e, t) {
  return (s, i, n) => {
    const r = (o) => {
      var l;
      return ((l = o.renderRoot) == null ? void 0 : l.querySelector(e)) ?? null;
    };
    return Ci(s, i, { get() {
      return r(this);
    } });
  };
}
const me = (e, t, s = {}) => e.connection.sendMessagePromise({ type: t, ...s }), Di = (e) => me(e, "energymind/config"), Ks = (e, t) => me(e, "energymind/settings/save", { settings: t }), Ke = (e, t, s) => me(e, "energymind/items/save", { collection: t, items: s }), Ti = (e, t, s) => me(e, "energymind/items/delete", { collection: t, item_id: s }), Ni = (e, t, s) => me(e, "energymind/items/reorder", { collection: t, order: s }), Wi = (e, t, s) => me(e, "energymind/peaks/set", { month: t, w: s }), Ps = (e) => me(e, "energymind/me"), Li = (e, t) => me(e, "energymind/me/save", { ...t, language: e.language }), Ui = (e) => me(e, "energymind/me/test"), Hi = (e, t) => e.connection.subscribeMessage(t, { type: "energymind/subscribe" }), Ri = (e) => me(e, "energy/get_prefs"), Ye = (e, t, s, i, n) => t.length ? me(e, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...n ? { end_time: n.toISOString() } : {},
  statistic_ids: t,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let Ge = "nl-BE", Fe = "EUR";
const Ii = (e, t) => {
  Ge = e.toLowerCase().startsWith("nl") ? "nl-BE" : e || "en-GB", Fe = t || "EUR";
}, st = () => Ge, z = (e, t = 0) => e == null || !Number.isFinite(e) ? "–" : e.toLocaleString(Ge, { minimumFractionDigits: t, maximumFractionDigits: t }), Le = (e, t, s = "long") => (/* @__PURE__ */ new Date(`${e}-15T12:00:00Z`)).toLocaleDateString(Ge, { month: s, ...e.startsWith(t) || s === "short" ? {} : { year: "numeric" } }), Ys = (e) => {
  const t = Math.round(e * 100);
  return t === 0 ? "= 0%" : `${t > 0 ? "▲" : "▼"} ${z(Math.abs(t))}%`;
}, ce = (e) => {
  if (e == null || !Number.isFinite(e)) return "–";
  try {
    return e.toLocaleString(Ge, { style: "currency", currency: Fe });
  } catch {
    return `${Fe} ${z(e, 2)}`;
  }
}, Os = (e) => {
  try {
    return e.toLocaleString(Ge, { style: "currency", currency: Fe, maximumFractionDigits: 4 });
  } catch {
    return `${Fe} ${z(e, 4)}`;
  }
}, it = () => {
  try {
    return new Intl.NumberFormat(Ge, { style: "currency", currency: Fe }).formatToParts(0).find((e) => e.type === "currency").value;
  } catch {
    return Fe;
  }
}, Js = (e) => e != null && Math.abs(e) >= 1e4 ? [z(e / 1e3, 1), "kW"] : [z(e), "W"], tt = (e) => Js(e).join(" ").replace(/^– .*/, "–"), cs = (e) => Math.abs(e) >= 100 ? 0 : Math.abs(e) >= 10 ? 1 : 2, fe = (e) => e == null ? "–" : `${z(e, cs(e))} kWh`, Jt = (e) => {
  const t = e.lastIndexOf(" ");
  return t < 0 ? [e, ""] : [e.slice(0, t), e.slice(t + 1)];
}, Vi = (e, t) => e == null ? "–" : t && e < 1 ? `${z(e * 1e3)} l` : `${z(e, cs(e))} m³`, Xs = {
  "tab.overview": "Overzicht",
  "tab.notifications": "Meldingen",
  "tab.settings": "Instellingen",
  "save.saving": "Opslaan…",
  "save.saved": "Opgeslagen",
  "save.error": "Niet opgeslagen",
  "panel.stale": "EnergyMind is bijgewerkt. Herlaad om de nieuwe versie te zien.",
  "panel.reload": "Herladen",
  "panel.no_stats": "De historiek kon niet geladen worden: {error}",
  "range.now": "Nu",
  "range.day": "Vandaag",
  "range.month": "Maand",
  "period.day": "Dag",
  "period.back_day": "Vorige dag",
  "period.next_day": "Volgende dag",
  "period.back_month": "Vorige maand",
  "period.next_month": "Volgende maand",
  "period.current": "Terug naar nu",
  "period.pick": "Kies een datum",
  "period.empty_day": "Van deze dag heeft Home Assistant geen metingen bewaard.",
  "period.empty_month": "Van deze maand heeft Home Assistant geen metingen bewaard.",
  "kind.grid": "Elektriciteitsmeter",
  "kind.solar": "Zonnepanelen",
  "kind.gas": "Gas",
  "kind.water": "Water",
  electricity: "Elektriciteit",
  gas: "Gas",
  water: "Water",
  today: "Vandaag",
  this_month: "Deze maand",
  last_hour: "laatste uur",
  most: "Meest: {name}",
  in_use: "In gebruik",
  idle: "Geen verbruik",
  "cmp.more": "{pct} meer dan {what}",
  "cmp.less": "{pct} minder dan {what}",
  "cmp.same": "Zoals {what}",
  "cmp.usual": "gebruikelijk",
  "cmp.with": "Vergelijk met",
  "cmp.off": "Niet vergelijken",
  "cmp.more_short": "{pct} meer dan",
  "cmp.less_short": "{pct} minder dan",
  "cmp.same_short": "Zoals",
  "cmp.so_far.more": "Tot nu toe {pct} meer dan in dezelfde dagen van {month} ({v}).",
  "cmp.so_far.less": "Tot nu toe {pct} minder dan in dezelfde dagen van {month} ({v}).",
  "cmp.so_far.same": "Tot nu toe evenveel als in dezelfde dagen van {month} ({v}).",
  "cmp.whole.more": "{pct} meer dan in {month} ({v}).",
  "cmp.whole.less": "{pct} minder dan in {month} ({v}).",
  "cmp.whole.same": "Evenveel als in {month} ({v}).",
  "cmp.gaps": "Van {month} zijn niet alle dagen gemeten, dus een eerlijke vergelijking kan niet.",
  "cmp.months": "Verbruik per maand in kWh. Kies een maand om mee te vergelijken.",
  "cmp.partial": "* Niet alle dagen gemeten.",
  "cmp.to": "T.o.v. {month}",
  "cmp.average": "Gemiddeld vandaag {v}",
  "chip.now": "Nu",
  "chip.solar": "Zon vandaag",
  "chip.peak": "Maandpiek",
  "chip.load": "{pct} belast",
  "chip.cost": "Kosten deze maand",
  "chip.saved": "Bespaard deze maand",
  "chip.saved_short": "Bespaard",
  "chip.peak_short": "Piek",
  "cost.title": "Kosten",
  "cost.import": "Stroom van het net",
  "cost.export": "Vergoeding teruglevering",
  "cost.capacity": "Capaciteitstarief",
  "cost.total": "Totaal",
  "cost.item": "Kost",
  "cost.same_days": "Zelfde dagen {month}",
  "cost.diff": "Verschil",
  "cost.sub.day": "Vandaag, kosten per uur",
  "cost.sub.month": "Deze maand, kosten per dag",
  "cost.past.day": "{when}, kosten per uur",
  "cost.past.month": "{when}, kosten per dag",
  "cost.months": "Kosten per maand. Kies een maand om mee te vergelijken.",
  "cost.partial": "* Onvolledig: van die maand ontbreken dagen of de maandpiek.",
  "cost.capacity_note": "Het capaciteitstarief geldt voor de hele maand en zit niet in de grafiek per dag.",
  "cost.empty": "Vul bij Instellingen je prijzen in om hier de kosten van stroom, gas en water te zien.",
  "tip.title": "Goed moment om te starten",
  "tip.good_sun": "Nu aanzetten: {free} zon over",
  "tip.good_price": "Nu aanzetten: stroom is goedkoop",
  "tip.wait_sun": "Wacht op meer zon: {free} over, {need} nodig",
  "tip.wait_peak": "Wachten: nu starten kan een nieuwe maandpiek geven",
  "tip.running": "Bezig",
  "tip.done": "Heeft pas gedraaid",
  "tip.no_data": "Nog te weinig metingen",
  "me.title": "Mijn meldingen",
  "me.text": "Krijg een bericht op je gsm als het een goed moment is om een toestel te starten, hoogstens één keer per dag per toestel. Deze keuzes gelden alleen voor jou.",
  "me.appliances": "Over welke toestellen",
  "me.phones": "Waar je ze krijgt",
  "me.mine": "Jouw toestel",
  "me.from": "Vanaf",
  "me.until": "Tot",
  "me.no_appliances": "Er doen nog geen toestellen mee. Een beheerder kan ze aanzetten bij Instellingen.",
  "me.no_appliances_admin": "Er doen nog geen toestellen mee. Zet ze aan bij Instellingen → Slimme meldingen.",
  "me.no_phone": "Installeer de Home Assistant-app op je gsm en meld je aan met je eigen account. Daarna verschijnt je gsm hier.",
  "me.pick_phone": "Kies minstens één toestel, anders krijg je niets.",
  "me.test": "Testmelding sturen",
  "me.test_ok": "Verstuurd.",
  "me.test_none": "Niet verstuurd: het gekozen toestel is niet bereikbaar.",
  "edit.start": "Indeling aanpassen",
  "edit.hint": "Versleep de kaders en kies waarop het overzicht opent. Dit geldt voor alle gebruikers.",
  "edit.reset": "Standaardindeling",
  "edit.period": "Dag of maand",
  "edit.follows": "Dag of maand",
  "edit.no_view": "Vaste weergave",
  "solar.title": "Zonneproductie",
  "solar.active": "Produceert nu",
  "solar.idle": "Geen productie",
  "flow.title": "Energiestroom",
  "flow.grid": "Net",
  "flow.solar": "Zon",
  "flow.home": "Huis",
  "flow.rest": "Overige",
  "flow.unmeasured": "Niet gemeten",
  "use.total": "Totaal verbruik",
  "use.grid": "Van het net",
  "use.solar": "Van de zon",
  "use.export": "Teruggeleverd",
  "use.covered.past": "De zon dekte {pct} van je verbruik.",
  "use.covered.now": "De zon dekte {pct} van je verbruik in het laatste uur.",
  "use.covered.day": "De zon dekte {pct} van je verbruik vandaag.",
  "use.covered.month": "De zon dekte {pct} van je verbruik deze maand.",
  "bars.highest": "Hoogste: {v}",
  "peak.title": "Piekvermogen",
  "peak.quarter": "Dit kwartier",
  "peak.expected": "Verwacht {v}",
  "peak.month": "Hoogste deze maand",
  "peak.average": "Gemiddelde maandpiek",
  "peak.months": "Laatste {n} maanden",
  "peak.one_month": "Nog maar 1 maand gemeten",
  "peak.room": "Nog {v} vrij voor je een nieuwe maandpiek zet.",
  "peak.over": "Let op: dit kwartier wordt een nieuwe maandpiek.",
  "peak.min": "Een maand telt voor minstens {v}.",
  "peak.per_month": "Hoogste kwartiervermogen per maand in kW",
  "peak.none": "nog geen",
  "phase.title": "Verbruik per fase",
  "phase.phase": "Fase",
  "phase.current": "Stroom nu",
  "phase.now": "Nu (W)",
  "phase.voltage": "Spanning (V)",
  "phase.day": "Vandaag (kWh)",
  "phase.month": "Maand (kWh)",
  "phase.busiest": "{name} is het zwaarst belast: {pct} van {a} A.",
  "phase.most": "{name} verbruikte het meest: {v}.",
  "phase.most_day": "{name} verbruikte vandaag het meest: {v}.",
  "phase.most_month": "{name} verbruikte deze maand het meest: {v}.",
  "phase.busiest_plain": "{name} is het zwaarst belast.",
  total: "Totaal",
  "dev.title": "Elektriciteit per apparaat",
  "dev.device": "Apparaat",
  "dev.now": "Nu (W)",
  "dev.day": "Vandaag (kWh)",
  "dev.month": "Maand (kWh)",
  "dev.cost": "Maand ({c})",
  "dev.share": "Aandeel",
  "dev.unmeasured": "Niet gemeten (rest van huis)",
  "dev.all": "Toon alle apparaten",
  "dev.all_title": "Alle apparaten",
  "dev.hint": "Kies een apparaat om het in de grafiek uit te lichten. Een gekleurd icoon betekent dat het nu verbruikt.",
  "dev.hint_past": "Kies een apparaat om het in de grafiek uit te lichten.",
  "dev.rest": "Rest",
  "dev.behind": "via {name}",
  "dev.none": "{name} verbruikte niets in deze periode.",
  "sub.past_day": "{when}, verbruik per uur in kWh",
  "sub.past_month": "{when}, verbruik per dag in kWh",
  "sub.now": "Laatste 60 minuten, gemiddeld vermogen per 5 minuten in kW",
  "sub.day": "Vandaag, verbruik per uur in kWh",
  "sub.month": "Deze maand, verbruik per dag in kWh",
  "empty.title": "Koppel je sensoren",
  "empty.text": "EnergyMind heeft nog geen sensoren. Neem ze over uit het Energiedashboard van Home Assistant, of koppel ze zelf. Je kan later altijd toevoegen en wijzigen.",
  "empty.user": "Een beheerder moet eerst de sensoren koppelen.",
  "empty.import": "Overnemen uit Energiedashboard",
  "empty.manual": "Zelf koppelen",
  "import.title": "Overnemen uit het Energiedashboard",
  "import.text": "Meters en apparaten die je daar al hebt ingesteld. Wat je hier al gekoppeld hebt, blijft staan.",
  "import.nothing": "Er is niets nieuws om over te nemen.",
  "import.add": "Toevoegen",
  "import.none": "Het Energiedashboard van Home Assistant is nog niet ingesteld.",
  "import.no_power": "Geen vermogenssensor gevonden; je kan die later toevoegen",
  "set.sources": "Meters en bronnen",
  "set.sources_text": "Heb je een dag- en een nachtteller, voeg dan elk apart toe. Ze worden opgeteld.",
  "set.phases": "Fasen",
  "set.phases_text": "Alleen nodig als je meter per fase meet.",
  "set.devices": "Apparaten",
  "set.devices_text": "De rest van je verbruik verschijnt vanzelf als niet gemeten.",
  "set.general": "Algemeen",
  "set.peaks": "Maandpieken",
  "set.peaks_text": "EnergyMind meet zelf verder vanaf nu. Vul vorige maanden aan van je factuur voor een juist gemiddelde.",
  "set.add_source": "Meter of bron toevoegen",
  "set.add_phase": "Fase toevoegen",
  "set.add_device": "Apparaat toevoegen",
  "set.edit": "Wijzigen",
  "set.new_device": "Nieuw apparaat",
  "set.new_source": "Nieuwe meter of bron",
  "set.new_phase": "Nieuwe fase",
  "set.prices": "Prijzen en kosten",
  "set.prices_text": "Kies een meter om de prijs in te vullen, als vast bedrag of uit een prijssensor.",
  "set.no_price": "Nog geen prijs",
  "set.price_from": "{v} per {unit}",
  "set.price_sensor": "{v} per {unit}, uit een prijssensor",
  "set.price_waiting": "Prijssensor geeft nu geen waarde",
  "set.price_export": "teruglevering {v}",
  "set.solarmind": "Prijzen van SolarMind gebruiken",
  "set.advice": "Slimme meldingen",
  "set.advice_text": "Kies welke toestellen meedoen en wat een goed moment is. Elke gebruiker stelt de eigen meldingen in bij het tabblad Meldingen. EnergyMind schakelt zelf niets.",
  "set.advice_none": "Koppel eerst een vaatwasser, wasmachine of droogkast met een vermogenssensor bij Apparaten.",
  "set.advice_on": "Melden vanaf {w} zon over",
  "set.advice_off": "Doet niet mee",
  "set.surplus_solarmind": "Overschot van SolarMind gebruiken",
  "set.unlinked": "Nog geen sensor gekoppeld",
  "set.missing": "Sensor niet gevonden: {id}",
  "set.no_stats": "Bewaart geen statistieken: {id}",
  "set.up": "Omhoog",
  "set.down": "Omlaag",
  cancel: "Annuleren",
  save: "Opslaan",
  add: "Toevoegen",
  delete: "Verwijderen",
  delete_sure: "Zeker verwijderen?",
  back: "Terug",
  "f.kind": "Soort",
  "f.name": "Naam",
  "f.icon": "Icoon",
  "f.power_entity": "Vermogen nu",
  "f.power_entity.grid": "Positief is afname, negatief is teruglevering.",
  "f.power_inverted": "Teken omkeren",
  "f.power_inverted.help": "Voor een sensor die negatief is terwijl je afneemt.",
  "f.export_power_entity": "Vermogen teruglevering",
  "f.export_power_entity.help": "Alleen als je meter hiervoor een aparte sensor heeft.",
  "f.energy_entity": "Energieteller",
  "f.energy_entity.help": "Een teller in kWh die altijd oploopt.",
  "f.energy_entity.grid": "Teller afname",
  "f.export_energy_entity": "Teller teruglevering",
  "f.energy_entity.volume": "Meterstand",
  "f.energy_entity.volume.help": "Een teller in m³ of liter die altijd oploopt.",
  "f.flow_entity": "Debiet nu",
  "f.flow_entity.help": "Niet verplicht, bijvoorbeeld in l/min.",
  "f.energy_or_power": "Eén van beide volstaat. Zonder teller wordt het verbruik berekend uit het vermogen.",
  "f.price": "Prijs per {unit}",
  "f.price_entity": "Prijssensor",
  "f.price_entity.help": "Voor een dynamisch tarief. Gaat voor op de vaste prijs.",
  "f.export_price": "Vergoeding per kWh teruglevering",
  "f.export_price_entity": "Prijssensor teruglevering",
  "f.current_entity": "Stroom",
  "f.voltage_entity": "Spanning",
  "f.parent_id": "Gemeten achter",
  "f.parent_id.help": "Zit dit apparaat achter een ander gemeten apparaat, dan telt het niet dubbel.",
  "f.none": "Geen",
  "f.capacity": "Capaciteitstarief per kW per jaar",
  "f.capacity.help": "Btw inbegrepen. EnergyMind rekent je maandpiek × dit bedrag ÷ 12. Laat leeg als het niet voor jou geldt.",
  "f.advice": "Doet mee aan slimme meldingen",
  "f.advice.help": "Gebruikers kunnen dan een melding krijgen als het een goed moment is om te starten.",
  "f.advice_power_w": "Vermogen tijdens het opwarmen",
  "f.advice_power_w.help": "Voor de meeste vaatwassers en wasmachines ongeveer 2000 W; een droogkast met warmtepomp neemt vaak minder dan 1000 W.",
  "f.advice_every_days": "Niet melden tot zoveel dagen na de laatste keer",
  "f.advice_every_days.help": "1 = elke dag dat het toestel nog niet draaide.",
  "f.surplus": "Sensor zonne-overschot",
  "f.surplus.help": "Leeg = wat je teruglevert. Stuurt SolarMind je boiler of laadpaal, kies dan zijn overschot. Zo telt de zon die daar nu naartoe gaat ook mee.",
  "f.advice_solar_pct": "Zon moet minstens dit deel dekken",
  "f.advice_price": "Ook melden als een kWh hoogstens dit kost",
  "f.advice_price.help": "Voor een dynamisch tarief. Leeg = alleen bij zon.",
  "f.advice_peak": "Niet melden als het je maandpiek kan verhogen",
  "f.default_range": "Standaardweergave",
  "f.default_range.help": "Waarop het overzicht opent. Dit geldt voor alle gebruikers.",
  "f.fuse_a": "Hoofdzekering per fase",
  "f.month_peak_entity": "Maandpiek van je meter",
  "f.month_peak_entity.help": "Geeft je digitale meter de maandpiek zelf door, dan gebruikt EnergyMind die.",
  "f.peak_min_w": "Minimum per maand",
  "f.peak_min_w.help": "In het Vlaamse capaciteitstarief telt elke maand voor minstens 2,5 kW.",
  "pick.search": "Zoek op naam of entity",
  "pick.none": "Geen passende sensor gevonden",
  "pick.all": "Toon alle sensoren",
  "pick.clear": "Sensor loskoppelen",
  "pick.more": "Nog {n} andere. Typ verder om te zoeken."
}, Bi = {
  "tab.overview": "Overview",
  "tab.notifications": "Notifications",
  "tab.settings": "Settings",
  "save.saving": "Saving…",
  "save.saved": "Saved",
  "save.error": "Not saved",
  "panel.stale": "EnergyMind was updated. Reload to see the new version.",
  "panel.reload": "Reload",
  "panel.no_stats": "The history could not be loaded: {error}",
  "range.now": "Now",
  "range.day": "Today",
  "range.month": "Month",
  "period.day": "Day",
  "period.back_day": "Previous day",
  "period.next_day": "Next day",
  "period.back_month": "Previous month",
  "period.next_month": "Next month",
  "period.current": "Back to now",
  "period.pick": "Pick a date",
  "period.empty_day": "Home Assistant kept no measurements of this day.",
  "period.empty_month": "Home Assistant kept no measurements of this month.",
  "kind.grid": "Electricity meter",
  "kind.solar": "Solar panels",
  "kind.gas": "Gas",
  "kind.water": "Water",
  electricity: "Electricity",
  gas: "Gas",
  water: "Water",
  today: "Today",
  this_month: "This month",
  last_hour: "last hour",
  most: "Most: {name}",
  in_use: "In use",
  idle: "Not in use",
  "cmp.more": "{pct} more than {what}",
  "cmp.less": "{pct} less than {what}",
  "cmp.same": "Same as {what}",
  "cmp.usual": "usual",
  "cmp.with": "Compare with",
  "cmp.off": "Do not compare",
  "cmp.more_short": "{pct} more than",
  "cmp.less_short": "{pct} less than",
  "cmp.same_short": "Same as",
  "cmp.so_far.more": "So far {pct} more than in the same days of {month} ({v}).",
  "cmp.so_far.less": "So far {pct} less than in the same days of {month} ({v}).",
  "cmp.so_far.same": "So far the same as in the same days of {month} ({v}).",
  "cmp.whole.more": "{pct} more than in {month} ({v}).",
  "cmp.whole.less": "{pct} less than in {month} ({v}).",
  "cmp.whole.same": "The same as in {month} ({v}).",
  "cmp.gaps": "Not every day of {month} was measured, so a fair comparison is not possible.",
  "cmp.months": "Consumption per month in kWh. Pick a month to compare with.",
  "cmp.partial": "* Not every day was measured.",
  "cmp.to": "Vs. {month}",
  "cmp.average": "Average today {v}",
  "chip.now": "Now",
  "chip.solar": "Solar today",
  "chip.peak": "Monthly peak",
  "chip.load": "{pct} loaded",
  "chip.cost": "Costs this month",
  "chip.saved": "Saved this month",
  "chip.saved_short": "Saved",
  "chip.peak_short": "Peak",
  "cost.title": "Costs",
  "cost.import": "Electricity from the grid",
  "cost.export": "Paid for returned power",
  "cost.capacity": "Capacity tariff",
  "cost.total": "Total",
  "cost.item": "Cost",
  "cost.same_days": "Same days {month}",
  "cost.diff": "Difference",
  "cost.sub.day": "Today, costs per hour",
  "cost.sub.month": "This month, costs per day",
  "cost.past.day": "{when}, costs per hour",
  "cost.past.month": "{when}, costs per day",
  "cost.months": "Costs per month. Pick a month to compare with.",
  "cost.partial": "* Incomplete: days or the monthly peak of that month are missing.",
  "cost.capacity_note": "The capacity tariff is for the whole month and is not in the chart per day.",
  "cost.empty": "Fill in your prices under Settings to see the costs of electricity, gas and water here.",
  "tip.title": "Good moment to start",
  "tip.good_sun": "Start it now: {free} of solar surplus",
  "tip.good_price": "Start it now: electricity is cheap",
  "tip.wait_sun": "Waiting for more sun: {free} left over, {need} needed",
  "tip.wait_peak": "Waiting: starting now may set a new monthly peak",
  "tip.running": "Running",
  "tip.done": "It ran recently",
  "tip.no_data": "Not enough measurements yet",
  "me.title": "My notifications",
  "me.text": "Get a message on your phone when it is a good moment to start an appliance, at most once a day per appliance. These choices are only yours.",
  "me.appliances": "About which appliances",
  "me.phones": "Where you get them",
  "me.mine": "Your device",
  "me.from": "From",
  "me.until": "Until",
  "me.no_appliances": "No appliances take part yet. An administrator can switch them on under Settings.",
  "me.no_appliances_admin": "No appliances take part yet. Switch them on under Settings → Smart notifications.",
  "me.no_phone": "Install the Home Assistant app on your phone and sign in with your own account. Your phone then shows up here.",
  "me.pick_phone": "Pick at least one device, or you will not get anything.",
  "me.test": "Send a test notification",
  "me.test_ok": "Sent.",
  "me.test_none": "Not sent: the chosen device cannot be reached.",
  "edit.start": "Change the layout",
  "edit.hint": "Drag the cards and choose what the overview opens on. This applies to every user.",
  "edit.reset": "Default layout",
  "edit.period": "Day or month",
  "edit.follows": "Day or month",
  "edit.no_view": "Fixed view",
  "solar.title": "Solar production",
  "solar.active": "Producing now",
  "solar.idle": "Not producing",
  "flow.title": "Energy flow",
  "flow.grid": "Grid",
  "flow.solar": "Solar",
  "flow.home": "Home",
  "flow.rest": "Other",
  "flow.unmeasured": "Not measured",
  "use.total": "Total consumption",
  "use.grid": "From the grid",
  "use.solar": "From solar",
  "use.export": "Returned",
  "use.covered.past": "Solar covered {pct} of your consumption.",
  "use.covered.now": "Solar covered {pct} of your consumption in the last hour.",
  "use.covered.day": "Solar covered {pct} of your consumption today.",
  "use.covered.month": "Solar covered {pct} of your consumption this month.",
  "bars.highest": "Highest: {v}",
  "peak.title": "Peak power",
  "peak.quarter": "This quarter-hour",
  "peak.expected": "Expected {v}",
  "peak.month": "Highest this month",
  "peak.average": "Average monthly peak",
  "peak.months": "Last {n} months",
  "peak.one_month": "Only 1 month measured",
  "peak.room": "{v} left before you set a new monthly peak.",
  "peak.over": "Careful: this quarter-hour becomes a new monthly peak.",
  "peak.min": "A month counts for at least {v}.",
  "peak.per_month": "Highest quarter-hour power per month in kW",
  "peak.none": "none yet",
  "phase.title": "Consumption per phase",
  "phase.phase": "Phase",
  "phase.current": "Current now",
  "phase.now": "Now (W)",
  "phase.voltage": "Voltage (V)",
  "phase.day": "Today (kWh)",
  "phase.month": "Month (kWh)",
  "phase.busiest": "{name} carries the most: {pct} of {a} A.",
  "phase.most": "{name} used the most: {v}.",
  "phase.most_day": "{name} used the most today: {v}.",
  "phase.most_month": "{name} used the most this month: {v}.",
  "phase.busiest_plain": "{name} carries the most.",
  total: "Total",
  "dev.title": "Electricity per device",
  "dev.device": "Device",
  "dev.now": "Now (W)",
  "dev.day": "Today (kWh)",
  "dev.month": "Month (kWh)",
  "dev.cost": "Month ({c})",
  "dev.share": "Share",
  "dev.unmeasured": "Not measured (rest of the house)",
  "dev.all": "Show all devices",
  "dev.all_title": "All devices",
  "dev.hint": "Pick a device to highlight it in the chart. A coloured icon means it is using power now.",
  "dev.hint_past": "Pick a device to highlight it in the chart.",
  "dev.rest": "Rest",
  "dev.behind": "behind {name}",
  "dev.none": "{name} used nothing in this period.",
  "sub.past_day": "{when}, consumption per hour in kWh",
  "sub.past_month": "{when}, consumption per day in kWh",
  "sub.now": "Last 60 minutes, average power per 5 minutes in kW",
  "sub.day": "Today, consumption per hour in kWh",
  "sub.month": "This month, consumption per day in kWh",
  "empty.title": "Link your sensors",
  "empty.text": "EnergyMind has no sensors yet. Take them over from Home Assistant's Energy dashboard, or link them yourself. You can always add and change them later.",
  "empty.user": "An administrator has to link the sensors first.",
  "empty.import": "Import from the Energy dashboard",
  "empty.manual": "Link them myself",
  "import.title": "Import from the Energy dashboard",
  "import.text": "Meters and devices you already set up there. What you linked here stays as it is.",
  "import.nothing": "There is nothing new to import.",
  "import.add": "Add",
  "import.none": "Home Assistant's Energy dashboard has not been set up yet.",
  "import.no_power": "No power sensor found; you can add it later",
  "set.sources": "Meters and sources",
  "set.sources_text": "If you have a day and a night register, add each one. They are added up.",
  "set.phases": "Phases",
  "set.phases_text": "Only needed if your meter measures per phase.",
  "set.devices": "Devices",
  "set.devices_text": "The rest of your consumption shows up by itself as not measured.",
  "set.general": "General",
  "set.peaks": "Monthly peaks",
  "set.peaks_text": "EnergyMind measures from now on. Fill in earlier months from your bill for a correct average.",
  "set.add_source": "Add a meter or source",
  "set.add_phase": "Add a phase",
  "set.add_device": "Add a device",
  "set.edit": "Edit",
  "set.new_device": "New device",
  "set.new_source": "New meter or source",
  "set.new_phase": "New phase",
  "set.prices": "Prices and costs",
  "set.prices_text": "Pick a meter to fill in its price, as a fixed amount or from a price sensor.",
  "set.no_price": "No price yet",
  "set.price_from": "{v} per {unit}",
  "set.price_sensor": "{v} per {unit}, from a price sensor",
  "set.price_waiting": "The price sensor has no value now",
  "set.price_export": "return {v}",
  "set.solarmind": "Use the prices of SolarMind",
  "set.advice": "Smart notifications",
  "set.advice_text": "Choose which appliances take part and what a good moment is. Every user sets up their own notifications in the Notifications tab. EnergyMind does not switch anything itself.",
  "set.advice_none": "First link a dishwasher, washing machine or dryer with a power sensor under Devices.",
  "set.advice_on": "Notifies from {w} of solar surplus",
  "set.advice_off": "Does not take part",
  "set.surplus_solarmind": "Use the surplus of SolarMind",
  "set.unlinked": "No sensor linked yet",
  "set.missing": "Sensor not found: {id}",
  "set.no_stats": "Keeps no statistics: {id}",
  "set.up": "Move up",
  "set.down": "Move down",
  cancel: "Cancel",
  save: "Save",
  add: "Add",
  delete: "Delete",
  delete_sure: "Really delete?",
  back: "Back",
  "f.kind": "Type",
  "f.name": "Name",
  "f.icon": "Icon",
  "f.power_entity": "Power now",
  "f.power_entity.grid": "Positive is import, negative is return.",
  "f.power_inverted": "Invert the sign",
  "f.power_inverted.help": "For a sensor that is negative while you import.",
  "f.export_power_entity": "Return power",
  "f.export_power_entity.help": "Only if your meter has a separate sensor for it.",
  "f.energy_entity": "Energy meter",
  "f.energy_entity.help": "A meter in kWh that only goes up.",
  "f.energy_entity.grid": "Import meter",
  "f.export_energy_entity": "Return meter",
  "f.energy_entity.volume": "Meter reading",
  "f.energy_entity.volume.help": "A meter in m³ or litres that only goes up.",
  "f.flow_entity": "Flow now",
  "f.flow_entity.help": "Optional, for example in L/min.",
  "f.energy_or_power": "One of the two is enough. Without a meter the consumption is calculated from the power.",
  "f.price": "Price per {unit}",
  "f.price_entity": "Price sensor",
  "f.price_entity.help": "For a dynamic tariff. Goes before the fixed price.",
  "f.export_price": "Compensation per kWh returned",
  "f.export_price_entity": "Return price sensor",
  "f.current_entity": "Current",
  "f.voltage_entity": "Voltage",
  "f.parent_id": "Measured behind",
  "f.parent_id.help": "If this device sits behind another measured device, it is not counted twice.",
  "f.none": "None",
  "f.capacity": "Capacity tariff per kW per year",
  "f.capacity.help": "Including VAT. EnergyMind counts your monthly peak × this amount ÷ 12. Leave empty if it does not apply to you.",
  "f.advice": "Takes part in smart notifications",
  "f.advice.help": "Users can then get a notification when it is a good moment to start it.",
  "f.advice_power_w": "Power while heating",
  "f.advice_power_w.help": "About 2000 W for most dishwashers and washing machines; a heat pump dryer often takes less than 1000 W.",
  "f.advice_every_days": "Stay quiet this many days after it ran",
  "f.advice_every_days.help": "1 = every day the appliance has not run yet.",
  "f.surplus": "Solar surplus sensor",
  "f.surplus.help": "Empty = what you return to the grid. If SolarMind controls your boiler or car charger, pick its surplus, so the sun that goes there now counts too.",
  "f.advice_solar_pct": "The sun has to cover at least",
  "f.advice_price": "Also when a kWh costs this or less",
  "f.advice_price.help": "For a dynamic tariff. Empty = only with sun.",
  "f.advice_peak": "Not when it may raise the monthly peak",
  "f.default_range": "Default view",
  "f.default_range.help": "What the overview opens on. This applies to every user.",
  "f.fuse_a": "Main fuse per phase",
  "f.month_peak_entity": "Monthly peak of your meter",
  "f.month_peak_entity.help": "If your digital meter reports the monthly peak itself, EnergyMind uses that.",
  "f.peak_min_w": "Minimum per month",
  "f.peak_min_w.help": "In the Flemish capacity tariff every month counts for at least 2.5 kW.",
  "pick.search": "Search by name or entity",
  "pick.none": "No matching sensor found",
  "pick.all": "Show all sensors",
  "pick.clear": "Unlink the sensor",
  "pick.more": "{n} more. Keep typing to search."
};
let Qs = Xs;
const Fi = (e) => {
  Qs = e != null && e.toLowerCase().startsWith("nl") ? Xs : Bi;
}, a = (e, t = {}) => Object.entries(t).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), Qs[e] ?? e), js = /* @__PURE__ */ new Map(), qi = (e) => {
  let t = js.get(e);
  return t || (t = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), js.set(e, t)), t;
}, he = (e, t) => {
  const s = {};
  for (const i of qi(t).formatToParts(e)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, ie = (e, t, s, i) => {
  const n = Date.UTC(e, t - 1, s);
  let r = n;
  for (let o = 0; o < 2; o++) {
    const l = he(r, i);
    r += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return r;
}, Xt = (e, t) => {
  const s = he(e, t);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, ye = 36e5, Ue = 3e5, Y = (e) => e.reduce((t, s) => t + (s ?? 0), 0), Je = (e, t) => Array.from({ length: t }, (s, i) => e.length ? e.reduce((n, r) => r[i] === null ? n : (n ?? 0) + r[i], null) : 0), Mt = (e, t, s) => e.map((i, n) => i === null ? null : s(i, t[n] ?? 0)), Qe = (e) => ({ energy: e.energy_entity, power: e.power_entity, sign: e.power_inverted ? -1 : 1, clip: !0 }), et = (e) => e.export_energy_entity || e.export_power_entity ? { energy: e.export_energy_entity, power: e.export_power_entity, clip: !0 } : { energy: null, power: e.energy_entity ? null : e.power_entity, sign: e.power_inverted ? 1 : -1, clip: !0 }, _e = (e) => ({ energy: e.energy_entity, power: e.power_entity, clip: !0 }), le = (e) => ({ energy: e.energy_entity, power: null }), Cs = (e) => {
  const t = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && t.add(n);
  };
  for (const i of e.sources)
    i.kind === "grid" ? (s(Qe(i)), s(et(i))) : s(i.kind === "solar" ? _e(i) : le(i)), i.price_entity && t.add(i.price_entity), i.export_price_entity && t.add(i.export_price_entity);
  for (const i of [...e.devices, ...e.phases]) s(_e(i));
  return [...t];
}, Ds = (e, t) => {
  const s = he(e, t);
  return {
    fine: Math.floor(e / ye) * ye - ye,
    hourly: ie(s.year, s.month, s.day - 7, t),
    daily: ie(s.year, s.month - 1, 1, t)
  };
}, ei = (e) => {
  const t = (e ?? "").toLowerCase().replace(/ /g, ""), s = t.endsWith("/mwh") ? 1e-3 : t.endsWith("/l") ? 1e3 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(t) ? s * 0.01 : s;
}, Ct = (e, t) => t.capacity_price_kw_year && e ? Math.max(e, t.peak_min_w || 0) / 1e3 * (t.capacity_price_kw_year / 12) : null, ti = 12, Ts = (e, t) => {
  const s = he(e, t);
  return { from: ie(s.year, s.month - ti, 1, t), to: ie(s.year, s.month - 1, 1, t) };
}, Dt = (e, t) => {
  const s = Math.min(t.day, e.length);
  let i = 0;
  for (let n = 0; n < s; n++) {
    if (e[n] === null) return null;
    i += e[n] * (n + 1 === t.day ? t.part : 1);
  }
  return i;
}, Re = (e, t) => t && t > 5e-3 ? e / t - 1 : null, Qt = (e) => Object.fromEntries(Object.entries(e).map(([t, s]) => [t, new Map(s.map((i) => [i.start, i]))]));
class Gi {
  constructor(t, s) {
    this.now = s, this.fine = Qt(t.fine), this.hourly = Qt(t.hourly), this.daily = Qt(t.daily);
  }
  row(t, s, i) {
    if (!s) return null;
    const n = t.energy ? s.change : s.mean === null || s.mean === void 0 ? null : s.mean * (t.sign ?? 1) / 1e3 * i;
    return n == null ? null : Math.max(0, n);
  }
  fineValue(t, s) {
    var i;
    return this.row(t, (i = this.fine[t.energy ?? t.power]) == null ? void 0 : i.get(s), 1 / 12);
  }
  /** An hour; the newest one is not in the hourly statistics yet, so add up its five-minute rows. */
  hour(t, s) {
    var r;
    const i = this.row(t, (r = this.hourly[t.energy ?? t.power]) == null ? void 0 : r.get(s), 1);
    if (i !== null) return i;
    let n = null;
    for (let o = s; o < Math.min(s + ye, this.now); o += Ue) {
      const l = this.fineValue(t, o);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(t, s, i) {
    var n;
    return this.row(t, (n = this.daily[t.energy ?? t.power]) == null ? void 0 : n.get(s), (i - s) / ye);
  }
  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(t, s, i) {
    return this.meanAt(t, s.start, i === "month");
  }
  meanAt(t, s, i) {
    var n, r;
    return ((r = (n = (i ? this.daily : this.hourly)[t]) == null ? void 0 : n.get(s)) == null ? void 0 : r.mean) ?? null;
  }
}
const Zi = (e, t) => Array.from({ length: Math.round((t - e) / ye) }, (s, i) => e + i * ye);
function Ki(e, t, s, i, n, r, o = () => 1) {
  const l = new Gi(t, s), c = he(s, i), d = ie(c.year, c.month, c.day, i), g = ie(c.year, c.month, c.day + 1, i), u = Zi(d, g), m = new Date(Date.UTC(c.year, c.month, 0)).getUTCDate(), _ = (w) => ie(c.year, c.month, w, i), y = Math.floor(s / Ue) * Ue, b = {
    now: Array.from({ length: 12 }, (w, k) => {
      const E = y - (12 - k) * Ue;
      return { start: E, end: E + Ue, tick: k % 2 ? Xt(E + Ue, i) : "", title: `${Xt(E, i)}–${Xt(E + Ue, i)}` };
    }),
    day: u.map((w) => {
      const k = he(w, i).hour;
      return { start: w, end: w + ye, tick: k % 3 === 0 ? `${k}` : "", title: `${k}:00–${(k + 1) % 24}:00` };
    }),
    month: Array.from({ length: m }, (w, k) => ({
      start: _(k + 1),
      end: _(k + 2),
      tick: k === 0 || (k + 1) % 5 === 0 ? `${k + 1}` : "",
      title: `${k + 1} ${n}`
    }))
  }, $ = (w, k) => !w.energy && !w.power ? b[k].map((E) => E.start <= s ? 0 : null) : k === "now" ? b.now.map((E, O) => l.fineValue(w, E.start) ?? (O >= 10 ? null : 0)) : k === "day" ? u.map((E) => E > s ? null : l.hour(w, E) ?? 0) : b.month.map((E, O) => E.start > s ? null : O + 1 === c.day ? u.reduce((I, C) => I + (C > s ? 0 : l.hour(w, C) ?? 0), 0) : l.day(w, E.start, E.end) ?? 0), S = (w) => e.sources.filter((k) => k.kind === w), A = S("grid"), j = S("solar"), H = e.devices.filter((w) => !w.parent_id), f = (w) => {
    const k = b[w].length, E = (N) => Je(N.map((T) => $(T, w)), k).map((T, re) => b[w][re].start > s ? null : T), O = Object.fromEntries(e.devices.map((N) => [N.id, $(_e(N), w)])), I = E(A.map(Qe)), C = E(A.map(et)), R = E(j.map(_e)), L = Je(H.map((N) => O[N.id]), k), F = Mt(R, C, (N, ee) => Math.max(0, N - ee)), se = A.length ? Mt(I, F, (N, ee) => N + ee) : b[w].map((N, ee) => N.start > s ? null : L[ee]);
    return {
      buckets: b[w],
      import: I,
      export: C,
      solar: R,
      house: se,
      solarUsed: F,
      gas: E(S("gas").map(le)),
      water: E(S("water").map(le)),
      devices: O,
      unmeasured: Mt(se, L, (N, ee) => Math.max(0, N - ee)),
      phases: Object.fromEntries(e.phases.map((N) => [N.id, $(_e(N), w)]))
    };
  }, M = { now: f("now"), day: f("day"), month: f("month") }, D = Object.fromEntries(["now", "day", "month"].map((w) => {
    const k = M[w], E = (O) => Object.fromEntries(Object.entries(O).map(([I, C]) => [I, Y(C)]));
    return [w, {
      import: Y(k.import),
      export: Y(k.export),
      solar: Y(k.solar),
      house: Y(k.house),
      solarUsed: Y(k.solarUsed),
      gas: Y(k.gas),
      water: Y(k.water),
      devices: E(k.devices),
      unmeasured: Y(k.unmeasured),
      phases: E(k.phases)
    }];
  })), te = (w, k) => {
    const E = w ?? r(k) ?? l.meanAt(k, d, !0);
    return E === null ? null : E * o(k);
  }, x = (w, k, E, O) => k ? te(l.mean(k, E, O), k) : w, B = (w, k) => k ? w.export_price !== null || !!w.export_price_entity : w.price !== null || !!w.price_entity, oe = (w, k, E, O = !1) => {
    const I = w.filter((L) => B(L, O));
    if (!I.length) return null;
    const C = (L, F, se, N) => {
      const ee = O ? x(L.export_price, L.export_price_entity, se, N) : x(L.price, L.price_entity, se, N);
      return F === null || ee === null ? null : F * ee;
    }, R = Je(I.map((L) => $(k(L), E).map((F, se) => C(L, F, b[E][se], E))), b[E].length);
    return E === "month" && (R[c.day - 1] = Y(oe(w, k, "day", O))), R;
  }, Se = (w) => ({
    import: oe(A, Qe, w),
    export: oe(A, et, w, !0),
    gas: oe(S("gas"), le, w),
    water: oe(S("water"), le, w)
  }), ht = { day: Se("day"), month: Se("month") }, dt = (w) => {
    const k = (F) => F ? Y(F) : null, E = ht[w], O = k(E.import), I = D[w].import, C = A.find((F) => B(F, !1)), R = O !== null && I > 0.01 ? O / I : C ? x(C.price, C.price_entity, b[w][0], w) : null, L = k(E.export);
    return {
      cost: O === null ? null : O - (L ?? 0),
      perKwh: R,
      saved: j.length && R !== null ? D[w].solarUsed * R + (L ?? 0) : null,
      gas: k(E.gas),
      water: k(E.water)
    };
  }, pt = u.filter((w) => w <= s).length, ri = (s - u[pt - 1]) / ye, zt = (w) => {
    let k = 0, E = 0;
    for (let O = 1; O <= 7; O++) {
      const I = ie(c.year, c.month, c.day - O, i);
      let C = null;
      for (let R = 0; R < pt; R++)
        for (const { ref: L, sign: F } of w) {
          const se = l.hour(L, I + R * ye);
          se !== null && (C = (C ?? 0) + F * se * (R === pt - 1 ? ri : 1));
        }
      C !== null && (k += C, E++);
    }
    return E >= 3 ? k / E : null;
  }, Ce = (w, k = 1) => w.filter((E) => E.energy || E.power).map((E) => ({ ref: E, sign: k })), ai = A.length ? [...Ce(A.map(Qe)), ...Ce(j.map(_e)), ...Ce(A.map(et), -1)] : Ce(H.map(_e)), li = {
    house: Re(D.day.house, zt(ai)),
    solar: Re(D.day.solar, zt(Ce(j.map(_e)))),
    gas: Re(D.day.gas, zt(Ce(S("gas").map(le)))),
    water: Re(D.day.water, zt(Ce(S("water").map(le))))
  }, ci = (w) => {
    const k = new Date(Date.UTC(c.year, c.month - 1 - w, 1)), E = new Date(Date.UTC(c.year, c.month - w, 0)).getUTCDate(), O = Array.from({ length: E + 1 }, (T, re) => ie(c.year, c.month - w, re + 1, i)), I = (T) => O.slice(0, -1).map((re, ut) => T.energy || T.power ? l.day(T, re, O[ut + 1]) : null), C = (T) => T.length ? Je(T.map(I), E) : Array(E).fill(null), R = (T, re, ut = !1) => {
      const gs = T.filter((De) => B(De, ut));
      return gs.length ? Je(gs.map((De) => {
        const qt = ut ? De.export_price_entity : De.price_entity;
        return I(re(De)).map((vs, di) => {
          const fs = qt ? te(l.meanAt(qt, O[di], !0), qt) : ut ? De.export_price : De.price;
          return vs === null || fs === null ? null : vs * fs;
        });
      }), E) : null;
    }, L = Object.fromEntries(e.devices.map((T) => [T.id, I(_e(T))])), F = H.length ? Je(H.map((T) => L[T.id]), E) : Array(E).fill(null), se = C(j.map(_e)), N = C(A.map(et)), ee = A.length ? C(A.map(Qe)).map((T, re) => T === null ? null : T + Math.max(0, (se[re] ?? 0) - (N[re] ?? 0))) : F;
    return {
      key: k.toISOString().slice(0, 7),
      house: ee,
      solar: se,
      devices: L,
      unmeasured: Mt(ee, F, (T, re) => Math.max(0, T - re)),
      gas: C(S("gas").map(le)),
      water: C(S("water").map(le)),
      costs: { import: R(A, Qe), export: R(A, et, !0), gas: R(S("gas"), le), water: R(S("water"), le) }
    };
  }, hi = Array.from({ length: ti }, (w, k) => ci(k + 1)).filter((w) => [w.house, w.solar, w.gas, w.water].some((k) => k.some((E) => E !== null)));
  return {
    ranges: M,
    totals: D,
    costs: ht,
    hasSun: j.length > 0,
    money: { day: dt("day"), month: dt("month") },
    compare: { day: li },
    months: hi,
    today: { key: `${c.year}-${String(c.month).padStart(2, "0")}`, day: c.day, part: (s - d) / (g - d) }
  };
}
const Yi = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, ot = (e, t) => {
  const s = t ? e[t] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, gt = (e, t) => {
  const s = ot(e, t);
  return s === null ? null : s * (Yi[e[t].attributes.unit_of_measurement] ?? 1);
};
function Ji(e, t, s) {
  const i = (y) => {
    const b = (y ?? []).filter(($) => $ !== null);
    return b.length ? b[b.length - 1] * 12e3 : null;
  };
  let n = null, r = 0, o = 0;
  const l = e.sources.filter((y) => y.kind === "grid");
  for (const y of l) {
    const b = gt(t, y.power_entity);
    if (b === null) continue;
    const $ = y.power_inverted ? -b : b;
    n = (n ?? 0) + Math.max(0, $), r += y.export_power_entity ? Math.abs(gt(t, y.export_power_entity) ?? 0) : Math.max(0, -$);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((y) => y.power_entity) && (n = i(c == null ? void 0 : c.import), r = i(c == null ? void 0 : c.export) ?? 0);
  const d = e.sources.filter((y) => y.kind === "solar");
  if (d.some((y) => y.power_entity)) for (const y of d) o += Math.max(0, gt(t, y.power_entity) ?? 0);
  else d.length && (o = i(c == null ? void 0 : c.solar) ?? 0);
  const g = Object.fromEntries(e.devices.map((y) => [y.id, y.power_entity ? gt(t, y.power_entity) : i(c == null ? void 0 : c.devices[y.id])])), u = e.devices.filter((y) => !y.parent_id).reduce((y, b) => y + Math.max(0, g[b.id] ?? 0), 0), m = l.length ? n === null ? null : Math.max(0, n - r + o) : e.devices.length ? u : null, _ = Object.fromEntries(e.phases.map((y) => {
    var A;
    const b = ot(t, y.voltage_entity);
    let $ = y.power_entity ? gt(t, y.power_entity) : null, S = ot(t, y.current_entity);
    return S !== null && ((A = t[y.current_entity]) == null ? void 0 : A.attributes.unit_of_measurement) === "mA" && (S /= 1e3), S === null && $ !== null && (S = Math.abs($) / (b || 230)), $ === null && S !== null && ($ = S * (b || 230)), [y.id, { w: $, a: S, v: b }];
  }));
  return { import: n, export: r, solar: o, house: m, devices: g, unmeasured: m === null ? null : Math.max(0, m - u), phases: _ };
}
const Ht = (e, t, s) => {
  const i = he(t, s);
  return ie(i.year, i.month, e === "day" ? i.day : 1, s);
}, hs = (e, t, s) => {
  const i = he(t, s);
  return e === "day" ? ie(i.year, i.month, i.day + 1, s) : ie(i.year, i.month + 1, 1, s);
}, ds = (e, t, s, i) => {
  const n = Ht(e, t, i);
  return { view: e, at: n >= Ht(e, s, i) ? null : n };
}, Xi = (e, t, s, i) => {
  const n = e.at ?? Ht(e.view, s, i);
  return ds(e.view, t < 0 ? n - 1 : hs(e.view, n, i), s, i);
}, Qi = (e, t, s, i) => e.at === null || e.view === t ? { view: t, at: e.view === t ? e.at : null } : ds(t, hs(e.view, e.at, i) - 1, s, i), K = U`
  :host {
    --em-radius: var(--ha-card-border-radius, 12px);
    --em-radius-sm: 8px;
    --em-fill: color-mix(in srgb, var(--secondary-text-color) 8%, transparent);
    --em-fill-strong: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    --em-fill-primary: color-mix(in srgb, var(--primary-color) 10%, transparent);
    --em-grid: var(--energy-grid-consumption-color, #488fc2);
    --em-solar: var(--energy-solar-color, #ff9800);
    --em-export: #d56bb5;
    --em-gas: #9278e8;
    --em-water: #21a695;
    --em-rest: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    --em-ok: var(--success-color, #43a047);
    --em-warn: var(--warning-color, #ffa600);
    --em-err: var(--error-color, #db4437);
    --em-grid-text: color-mix(in srgb, var(--em-grid) 50%, var(--primary-text-color));
    --em-ok-text: color-mix(in srgb, var(--em-ok) 50%, var(--primary-text-color));
    --em-warn-text: color-mix(in srgb, var(--em-warn) 50%, var(--primary-text-color));
    --em-err-text: color-mix(in srgb, var(--em-err) 50%, var(--primary-text-color));
    --em-border: var(--divider-color);
    --em-border-strong: color-mix(in srgb, var(--primary-text-color) 22%, transparent);
    --em-surface: var(--card-background-color, var(--ha-card-background, #fff));
    --em-shadow-pop: 0 1px 3px rgb(0 0 0 / 12%), 0 8px 24px rgb(0 0 0 / 22%);
  }
`, ge = U`
  .card {
    background: var(--em-surface);
    border-radius: var(--em-radius);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--em-border));
    box-shadow: var(--ha-card-box-shadow, none);
    box-sizing: border-box;
    min-width: 0;
  }
  .pad { padding: 16px; display: flex; flex-direction: column; gap: 14px; }
  .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 16px; }
  h2 { margin: 0; font-size: 17px; font-weight: 500; line-height: 24px; }
  .muted { color: var(--secondary-text-color); }
  .strong { font-weight: 500; }
  button { font: inherit; }
  button.text, button.filled, button.outline {
    font-size: 14px; font-weight: 500; min-height: 40px; padding: 0 16px; border-radius: var(--em-radius-sm); cursor: pointer;
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; --mdc-icon-size: 18px;
  }
  button.text { color: var(--primary-color); background: none; border: none; }
  button.text:hover { background: var(--em-fill-primary); }
  button.text.danger { color: var(--em-err-text); }
  button.outline { color: inherit; background: none; border: 1px solid var(--em-border-strong); }
  button.outline:hover { background: var(--em-fill); }
  button.filled { color: var(--text-primary-color, #fff); background: var(--primary-color); border: none; }
  button:disabled { opacity: 0.5; cursor: default; }
  button.icon {
    width: 40px; height: 40px; border-radius: 50%; border: none; background: none; color: inherit; cursor: pointer;
    display: inline-grid; place-items: center; flex: none; --mdc-icon-size: 22px;
  }
  button.icon:hover:not(:disabled) { background: var(--em-fill); }
  button.icon:disabled { opacity: 0.3; }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
`, si = U`
  .scroll { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; text-align: right; font-variant-numeric: tabular-nums; }
  th { font-weight: 500; }
  thead th { font-size: 13px; color: var(--secondary-text-color); padding: 0 8px 10px; border-bottom: 1px solid var(--em-border-strong); }
  th:first-child { text-align: left; }
  tbody th, tbody td { border-bottom: 1px solid var(--em-border); }
  td { padding: 0 8px; }
  tfoot th, tfoot td { padding: 12px 8px 0; font-weight: 500; }
  .meter { flex: 1 1 0; min-width: 40px; height: 9px; border-radius: 2px; background: var(--em-fill-strong); overflow: hidden; }
  .meter i { display: block; height: 100%; background: var(--em-grid); }
`;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const en = { CHILD: 2 }, tn = (e) => (...t) => ({ _$litDirective$: e, values: t });
let sn = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, s, i) {
    this._$Ct = t, this._$AM = s, this._$Ci = i;
  }
  _$AS(t, s) {
    return this.update(t, s);
  }
  update(t, s) {
    return this.render(...s);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: nn } = Mi, Ns = (e) => e, Ws = () => document.createComment(""), vt = (e, t, s) => {
  var r;
  const i = e._$AA.parentNode, n = t === void 0 ? e._$AB : t._$AA;
  if (s === void 0) {
    const o = i.insertBefore(Ws(), n), l = i.insertBefore(Ws(), n);
    s = new nn(o, l, e, e.options);
  } else {
    const o = s._$AB.nextSibling, l = s._$AM, c = l !== e;
    if (c) {
      let d;
      (r = s._$AQ) == null || r.call(s, e), s._$AM = e, s._$AP !== void 0 && (d = e._$AU) !== l._$AU && s._$AP(d);
    }
    if (o !== n || c) {
      let d = s._$AA;
      for (; d !== o; ) {
        const g = Ns(d).nextSibling;
        Ns(i).insertBefore(d, n), d = g;
      }
    }
  }
  return s;
}, Ne = (e, t, s = e) => (e._$AI(t, s), e), on = {}, rn = (e, t = on) => e._$AH = t, an = (e) => e._$AH, es = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ls = (e, t, s) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = t; n <= s; n++) i.set(e[n], n);
  return i;
}, ln = tn(class extends sn {
  constructor(e) {
    if (super(e), e.type !== en.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, s) {
    let i;
    s === void 0 ? s = t : t !== void 0 && (i = t);
    const n = [], r = [];
    let o = 0;
    for (const l of e) n[o] = i ? i(l, o) : o, r[o] = s(l, o), o++;
    return { values: r, keys: n };
  }
  render(e, t, s) {
    return this.dt(e, t, s).values;
  }
  update(e, [t, s, i]) {
    const n = an(e), { values: r, keys: o } = this.dt(t, s, i);
    if (!Array.isArray(n)) return this.ut = o, r;
    const l = this.ut ?? (this.ut = []), c = [];
    let d, g, u = 0, m = n.length - 1, _ = 0, y = r.length - 1;
    for (; u <= m && _ <= y; ) if (n[u] === null) u++;
    else if (n[m] === null) m--;
    else if (l[u] === o[_]) c[_] = Ne(n[u], r[_]), u++, _++;
    else if (l[m] === o[y]) c[y] = Ne(n[m], r[y]), m--, y--;
    else if (l[u] === o[y]) c[y] = Ne(n[u], r[y]), vt(e, c[y + 1], n[u]), u++, y--;
    else if (l[m] === o[_]) c[_] = Ne(n[m], r[_]), vt(e, n[u], n[m]), m--, _++;
    else if (d === void 0 && (d = Ls(o, _, y), g = Ls(l, u, m)), d.has(l[u])) if (d.has(l[m])) {
      const b = g.get(o[_]), $ = b !== void 0 ? n[b] : null;
      if ($ === null) {
        const S = vt(e, n[u]);
        Ne(S, r[_]), c[_] = S;
      } else c[_] = Ne($, r[_]), vt(e, n[u], $), n[b] = null;
      _++;
    } else es(n[m]), m--;
    else es(n[u]), u++;
    for (; _ <= y; ) {
      const b = vt(e, c[y + 1]);
      Ne(b, r[_]), c[_++] = b;
    }
    for (; u <= m; ) {
      const b = n[u++];
      b !== null && es(b);
    }
    return this.ut = o, rn(e, c), Be;
  }
}), yt = [
  { id: "electricity", size: "m", live: !0 },
  { id: "flow", size: "m", live: !0 },
  { id: "solar", size: "s" },
  { id: "gas", size: "s" },
  { id: "water", size: "s" },
  { id: "tips", size: "l" },
  { id: "costs", size: "l" },
  { id: "peak", size: "m" },
  { id: "phases", size: "m", live: !0 },
  { id: "devices", size: "l", live: !0 }
], cn = ["flow", "phases"], ts = yt.map((e) => e.id);
function We(e) {
  const t = ts.filter((s) => e == null ? void 0 : e.includes(s)).sort((s, i) => e.indexOf(s) - e.indexOf(i));
  return ts.forEach((s, i) => {
    t.includes(s) || t.splice(i ? t.indexOf(ts[i - 1]) + 1 : 0, 0, s);
  }), t;
}
function Us(e, t, s) {
  const i = e.indexOf(s), n = e.filter((r) => r !== t);
  return [...n.slice(0, i), t, ...n.slice(i)];
}
function hn(e, t) {
  var i;
  if (!yt.find((n) => n.id === e).live) return !1;
  const s = (i = t.card_views) == null ? void 0 : i[e];
  return s ? s === "now" : cn.includes(e);
}
const bt = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, ii = [
  [/laadpaal|laadstation|charger|wallbox|\bev\b|tesla|auto/i, "mdi:ev-station"],
  [/warmtepomp|heat.?pump/i, "mdi:heat-pump"],
  [/boiler|warm water|water.?heater/i, "mdi:water-boiler"],
  [/airco|air.?con|koeling|cooling/i, "mdi:air-conditioner"],
  [/droog|dryer/i, "mdi:tumble-dryer"],
  [/vaatwas|afwas|dishwash/i, "mdi:dishwasher"],
  [/wasmachine|washing|washer/i, "mdi:washing-machine"],
  [/diepvries|koelkast|vriezer|fridge|freezer/i, "mdi:fridge"],
  [/server|nas|rack|netwerk|network/i, "mdi:server"],
  [/ventil|\bfan\b|vmc/i, "mdi:fan"],
  [/oven|microgolf|magnetron|microwave/i, "mdi:microwave"],
  [/kook|inductie|stove|cook/i, "mdi:stove"],
  [/licht|verlichting|lamp|light/i, "mdi:lightbulb"],
  [/tv|televisie|media/i, "mdi:television"],
  [/computer|pc|bureau|desk/i, "mdi:desktop-tower-monitor"],
  [/pomp|pump|zwembad|pool/i, "mdi:pump"],
  [/verwarming|radiator|heater/i, "mdi:radiator"]
], ss = ["mdi:power-plug", ...new Set(ii.map(([, e]) => e)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], Rt = (e) => {
  var t;
  return ((t = ii.find(([s]) => s.test(e))) == null ? void 0 : t[1]) ?? "mdi:power-plug";
}, Me = (e) => e.icon || Rt(e.name);
var dn = Object.defineProperty, pn = Object.getOwnPropertyDescriptor, ve = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? pn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && dn(t, s, n), n;
};
const un = [1e-3, 2e-3, 5e-3, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let ne = class extends W {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this.light = !1, this._at = null, this._sum = (e) => {
      const t = this.stacks.map((s) => s.values[e]);
      return t.every((s) => s == null) ? null : t.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(e) {
    var r;
    const t = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((o) => (o.values[e] ?? 0) > 0).map((o) => `${o.name} ${z(o.values[e], t)}`), i = ((r = this.ghost) == null ? void 0 : r.values[e]) ?? null, n = i === null ? "" : `${this.ghost.name} ${z(i, t)} ${this.unit}`;
    return this._sum(e) === null ? `${this.buckets[e].title}: ${n}` : `${this.buckets[e].title}: ${z(this._sum(e), t)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}${n ? `, ${n}` : ""}`;
  }
  get _digits() {
    if (this.decimals !== void 0) return this.decimals;
    const e = Math.max(0, ...this.buckets.map((t, s) => this._sum(s) ?? 0));
    return e >= 10 ? 1 : e >= 0.1 ? 2 : 3;
  }
  render() {
    var y, b;
    const e = this.buckets.map(($, S) => this._sum(S)), t = Math.max(0, ...e.map(($) => $ ?? 0)), s = Math.max(t, ...this.buckets.map(($, S) => {
      var A;
      return ((A = this.ghost) == null ? void 0 : A.values[S]) ?? 0;
    })), i = s > 0 ? un.find(($) => s / $ <= 5) ?? 1e3 : 1, n = Math.max(1, Math.ceil(s / i - 1e-9)) * i, r = Math.max(0, ...(((y = this.below) == null ? void 0 : y.values) ?? []).map(($) => $ ?? 0)), o = r > 5e-4 ? Math.max(r * 1.15, n * 0.05) : 0, l = ($) => `${$ / (n + o) * 100}%`, c = Array.from({ length: Math.round(n / i) + 1 }, ($, S) => S * i), d = i < 0.01 ? 3 : i < 0.1 ? 2 : i < 1 ? 1 : 0, g = this.lead && this.stacks[0] ? this.stacks[0].values : e, u = g.reduce(($, S, A) => (S ?? 0) > (g[$] ?? 0) ? A : $, 0), m = this._at !== null && this._at < e.length && (e[this._at] !== null || (((b = this.ghost) == null ? void 0 : b.values[this._at]) ?? null) !== null) ? this._at : null, _ = m !== null ? this._read(m) : this.summary || (t > 0 ? a("bars.highest", { v: this._read(u) }) : "");
    return h`
      <div class="out">${_}</div>
      <div class="grid">
        <div class="unit">${this.unit}</div><div></div>
        <div class="y"><b>${z(n, d)}</b>${c.map(($) => h`<span style="bottom:${l(o + $)}">${z($, d)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${_} @pointerleave=${() => this._at = null}>
          ${c.map(($) => h`<div class="line ${$ === 0 ? "zero" : ""}" style="bottom:${l(o + $)}"></div>`)}
          <div class="bars">${this.buckets.map(($, S) => {
      var H, f;
      let A = 0;
      const j = this.stacks.reduce((M, D, te) => (D.values[S] ?? 0) > 0 ? te : M, -1);
      return h`<div class="bar ${m === S ? "on" : ""}" @pointerenter=${() => this._at = S}>
              ${(((H = this.ghost) == null ? void 0 : H.values[S]) ?? 0) > 0 ? h`<i class="ghost" style="bottom:${l(o)};height:${l(this.ghost.values[S])}"></i>` : p}
              ${this.stacks.map((M, D) => {
        const te = M.values[S] ?? 0;
        if (te <= 0) return p;
        const x = h`<i class=${D === j ? "top" : ""} style="bottom:${l(o + A)};height:${l(te)};--c:${M.color};background:${M.color}"></i>`;
        return A += te, x;
      })}
              ${(((f = this.below) == null ? void 0 : f.values[S]) ?? 0) > 0 ? h`<i class="neg" style="top:${l(n)};height:${l(this.below.values[S])};background:${this.below.color}"></i>` : p}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map(($) => h`<span>${$.tick}</span>`)}</div>
      </div>`;
  }
};
ne.styles = [
  K,
  U`
      :host { display: flex; flex-direction: column; gap: 8px; min-height: 280px; font-size: 13px; }
      .out { min-height: 20px; font-size: 14px; font-weight: 500; }
      .grid { flex: 1; display: grid; grid-template: 24px minmax(220px, 1fr) 22px / auto minmax(0, 1fr); column-gap: 8px; color: var(--secondary-text-color); }
      .unit { text-align: right; font-size: 12px; line-height: 14px; }
      .y { position: relative; min-width: 22px; }
      .y span { position: absolute; right: 0; transform: translateY(50%); }
      .y b { visibility: hidden; font-weight: 400; }
      .plot { position: relative; }
      .line { position: absolute; inset-inline: 0; height: 1px; background: var(--em-border); }
      .line.zero { background: var(--em-border-strong); }
      .bars, .x { display: flex; }
      .bars { position: absolute; inset: 0; }
      .bar { flex: 1 1 0; min-width: 0; position: relative; }
      .bar.on { background: var(--em-fill); }
      .bar i { position: absolute; inset-inline: 12%; }
      .bar i.ghost { inset-inline: 0; background: var(--em-fill-strong); border-top: 2px solid var(--em-rest); box-sizing: border-box; }
      .bar i.ghost ~ i { inset-inline: 22%; }
      .bar i.top { border-radius: 3px 3px 0 0; }
      :host([light]) .bar i:not(.ghost) { border: 1.5px solid var(--c); border-bottom: 0; box-sizing: border-box; min-height: 2px; background: color-mix(in srgb, var(--c) 50%, transparent) !important; }
      :host([light]) .bar i.top { border-radius: 5px 5px 0 0; }
      .bar i.neg { border-radius: 0 0 3px 3px; }
      .x span { flex: 1 1 0; min-width: 0; display: flex; justify-content: center; padding-top: 5px; white-space: nowrap; }
    `
];
ve([
  v({ attribute: !1 })
], ne.prototype, "buckets", 2);
ve([
  v({ attribute: !1 })
], ne.prototype, "stacks", 2);
ve([
  v({ attribute: !1 })
], ne.prototype, "below", 2);
ve([
  v({ attribute: !1 })
], ne.prototype, "ghost", 2);
ve([
  v()
], ne.prototype, "unit", 2);
ve([
  v({ type: Number })
], ne.prototype, "decimals", 2);
ve([
  v()
], ne.prototype, "summary", 2);
ve([
  v({ type: Boolean })
], ne.prototype, "lead", 2);
ve([
  v({ type: Boolean, reflect: !0 })
], ne.prototype, "light", 2);
ve([
  P()
], ne.prototype, "_at", 2);
ne = ve([
  Z("em-bars")
], ne);
var mn = Object.defineProperty, gn = Object.getOwnPropertyDescriptor, ps = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? gn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && mn(t, s, n), n;
};
let kt = class extends W {
  constructor() {
    super(...arguments), this.months = [], this.value = "";
  }
  render() {
    return this.months.length ? h`<select aria-label=${a("cmp.with")} title=${a("cmp.with")}
      @change=${(e) => this.dispatchEvent(new CustomEvent("month-picked", { detail: e.target.value, bubbles: !0, composed: !0 }))}>
      ${this.months.map((e) => h`<option value=${e.key} .selected=${e.key === this.value}>${e.label}</option>`)}
      <option value="" .selected=${this.value === ""}>${a("cmp.off")}</option></select>` : p;
  }
};
kt.styles = [
  K,
  U`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
ps([
  v({ attribute: !1 })
], kt.prototype, "months", 2);
ps([
  v()
], kt.prototype, "value", 2);
kt = ps([
  Z("em-month-select")
], kt);
var vn = Object.defineProperty, fn = Object.getOwnPropertyDescriptor, At = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? fn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && vn(t, s, n), n;
};
let qe = class extends W {
  constructor() {
    super(...arguments), this.options = [], this.value = null, this.size = "md", this.wrap = !1;
  }
  render() {
    return h`<div class="seg" role="radiogroup">
      ${this.options.map(
      (e) => h`<button role="radio" aria-checked=${e.value === this.value ? "true" : "false"} title=${e.label}
          @click=${(t) => {
        t.stopPropagation(), this._pick(e);
      }}>
          ${e.icon ? h`<ha-icon .icon=${e.icon}></ha-icon>` : p}<span>${e.label}</span>
        </button>`
    )}
    </div>`;
  }
  _pick(e) {
    e.value !== this.value && this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: e.value }, bubbles: !0, composed: !0 }));
  }
};
qe.styles = [
  K,
  U`
      :host { display: block; min-width: 0; }
      .seg { display: flex; gap: 3px; padding: 3px; border-radius: 10px; background: var(--em-fill); }
      :host([wrap]) .seg { flex-wrap: wrap; }
      :host([wrap]) button { flex: 1 0 auto; }
      button {
        flex: 1 1 auto; min-width: 0; height: 38px; padding: 0 14px; border: 1px solid transparent; border-radius: 8px;
        background: none; color: var(--secondary-text-color); font: inherit; font-size: 13px; font-weight: 500;
        display: flex; align-items: center; justify-content: center; gap: 5px; cursor: pointer; white-space: nowrap;
        --mdc-icon-size: 16px; transition: background-color 0.15s ease, color 0.15s ease;
      }
      :host([size="sm"]) button { height: 28px; padding: 0 10px; font-size: 12px; }
      button span { overflow: hidden; text-overflow: ellipsis; }
      button:hover:not([aria-checked="true"]) { color: var(--primary-text-color); background: var(--em-fill); }
      button[aria-checked="true"] {
        background: color-mix(in srgb, var(--primary-color) 16%, var(--em-surface));
        border-color: color-mix(in srgb, var(--primary-color) 45%, transparent);
        color: var(--primary-text-color);
      }
      button[aria-checked="true"] ha-icon { color: var(--primary-color); }
    `
];
At([
  v({ attribute: !1 })
], qe.prototype, "options", 2);
At([
  v({ attribute: !1 })
], qe.prototype, "value", 2);
At([
  v({ reflect: !0 })
], qe.prototype, "size", 2);
At([
  v({ type: Boolean, reflect: !0 })
], qe.prototype, "wrap", 2);
qe = At([
  Z("em-segmented")
], qe);
var _n = Object.defineProperty, yn = Object.getOwnPropertyDescriptor, X = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? yn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && _n(t, s, n), n;
};
let q = class extends W {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.status = "", this.active = !1, this.main = { label: "", value: ["–", ""] }, this.others = [], this.options = [], this.average = "", this.compare = { day: null, month: null }, this.months = [], this.picked = "", this.range = "day";
  }
  _note() {
    if (this.range === "now") return this.average ? a("cmp.average", { v: this.average }) : "";
    const e = this.compare[this.range];
    if (e === null) return "";
    const t = Math.round(e * 100);
    if (this.range === "month")
      return t === 0 ? a("cmp.same_short") : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${z(Math.abs(t))}%` })}`;
    const s = a("cmp.usual");
    return t === 0 ? a("cmp.same", { what: s }) : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more" : "cmp.less", { pct: `${z(Math.abs(t))}%`, what: s })}`;
  }
  render() {
    const e = this._note(), { main: t, others: s } = this, i = this.chart, n = this.range === "month" && this.months.length > 0;
    return h`<section class="card pad" aria-label=${this.name}>
      <div class="top">
        <div><div class="title"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2></div>
          ${this.status ? h`<div class="status ${this.active ? "on" : ""}">${this.status}</div>` : p}</div>
        <div class="main"><div class="now"><b>${t.value[0]}</b><span>${t.value[1]}</span></div><div class="label">${t.label}${t.cost ? h` · <span class="cost">${t.cost}</span>` : p}</div></div>
      </div>
      ${s.length || this.options.length ? h`<div class="row">
        <div class="side">${s.map((r) => h`<div><div class="label">${r.label}</div><b>${r.value.join(" ").trim()}</b>${r.cost ? h`<div class="cost">${r.cost}</div>` : p}</div>`)}</div>
        ${this.options.length ? h`<em-segmented .options=${this.options} .value=${this.range === "now" ? "now" : "period"}></em-segmented>` : p}
      </div>` : p}
      <slot name="parts"></slot>
      ${e || n ? h`<div class="compare">${e ? h`<span class="note">${e}</span>` : p}
        ${n ? h`<em-month-select .months=${this.months} .value=${this.picked}></em-month-select>` : p}</div>` : p}
      ${i ? h`<em-bars .buckets=${i.buckets} .stacks=${i.stacks} .below=${i.below} .ghost=${i.ghost} .unit=${i.unit} .decimals=${i.decimals} .summary=${i.summary ?? ""} .light=${!!i.light}></em-bars>` : p}
      <slot name="past"></slot>
    </section>`;
  }
};
q.styles = [
  K,
  ge,
  U`
      :host { display: block; min-width: 0; }
      .card { height: 100%; }
      .top { display: flex; justify-content: space-between; gap: 8px 16px; }
      .title { display: flex; align-items: center; gap: 9px; min-height: 36px; --mdc-icon-size: 21px; }
      .status { font-size: 14px; color: var(--secondary-text-color); }
      .status.on { color: var(--em-grid-text); }
      .main { text-align: right; font-variant-numeric: tabular-nums; }
      .now { display: flex; justify-content: flex-end; gap: 5px; white-space: nowrap; }
      .now b { font-size: 46px; font-weight: 300; line-height: 1; letter-spacing: -1px; }
      .now span { padding-top: 3px; font-size: 17px; font-weight: 300; color: var(--secondary-text-color); }
      .label { font-size: 13px; color: var(--secondary-text-color); }
      .now + .label { padding-top: 4px; }
      .row { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 12px 20px; }
      .side { display: flex; gap: 24px; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .side b { font-size: 18px; font-weight: 500; }
      .cost { font-size: 14px; color: var(--secondary-text-color); }
      .compare { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 32px; font-size: 13px; }
      .note { padding: 4px 11px; border-radius: 14px; border: 1px solid var(--em-border); }
      em-bars { flex: 1; }
      @media (max-width: 600px) { .row em-segmented { flex: 1 1 100%; } }
      @media (max-width: 360px) { .now b { font-size: 36px; } }
    `
];
X([
  v()
], q.prototype, "name", 2);
X([
  v()
], q.prototype, "icon", 2);
X([
  v()
], q.prototype, "color", 2);
X([
  v()
], q.prototype, "status", 2);
X([
  v({ type: Boolean })
], q.prototype, "active", 2);
X([
  v({ attribute: !1 })
], q.prototype, "main", 2);
X([
  v({ attribute: !1 })
], q.prototype, "others", 2);
X([
  v({ attribute: !1 })
], q.prototype, "options", 2);
X([
  v()
], q.prototype, "average", 2);
X([
  v({ attribute: !1 })
], q.prototype, "chart", 2);
X([
  v({ attribute: !1 })
], q.prototype, "compare", 2);
X([
  v({ attribute: !1 })
], q.prototype, "months", 2);
X([
  v()
], q.prototype, "picked", 2);
X([
  v()
], q.prototype, "range", 2);
q = X([
  Z("em-carrier")
], q);
var bn = Object.defineProperty, $n = Object.getOwnPropertyDescriptor, je = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? $n(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && bn(t, s, n), n;
};
const Pt = 72;
let be = class extends W {
  constructor() {
    super(...arguments), this.range = "now", this.options = [], this.devices = [], this.solar = !1, this.grid = !1, this._narrow = !1, this._resize = new ResizeObserver(([e]) => this._narrow = e.contentRect.width > 0 && e.contentRect.width < 600);
  }
  connectedCallback() {
    super.connectedCallback(), this._resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resize.disconnect();
  }
  _wire(e, t, s) {
    this.range !== "now" && (t *= 100);
    const i = t >= (this.range === "now" ? 1 : 0.5), n = Math.max(1.2, 6 - Math.log10(Math.max(t, 1)) * 1.4);
    return zs`<path d=${e} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? zs`<circle r="4.5" style="fill:${s};offset-path:path('${e}');animation-duration:${n.toFixed(1)}s"></circle>` : p}`;
  }
  render() {
    const e = this.live, t = this.range === "now" ? tt : fe, s = this.range === "now" ? 1 : 5e-3, i = e.house ?? 0, n = this.devices.filter((f) => !f.parent_id && (e.devices[f.id] ?? 0) >= s).sort((f, M) => e.devices[M.id] - e.devices[f.id]), r = n.slice(0, 4), o = Math.max(0, i - r.reduce((f, M) => f + e.devices[M.id], 0)), l = r.map((f) => ({ name: f.name, w: e.devices[f.id], icon: Me(f), rest: !1 }));
    this.grid && e.house !== null && l.push({ name: a(n.length > 4 ? "flow.rest" : "flow.unmeasured"), w: o, icon: "mdi:help-circle-outline", rest: !0 });
    const c = this._narrow, d = c ? 176 : 214, g = c ? 206 : 236, u = c ? 114 : 140, m = c ? 0 : 4, _ = c ? 300 : d - (l.length - 1) * Pt / 2, y = c ? 316 : 590, b = c ? l.length ? _ + (l.length - 1) * Pt + 30 : 260 : 400, $ = m + 92, S = (f) => {
      const M = _ + f * Pt, D = g + 52;
      return c ? `M${D} ${d + 52}L${D} ${M - 18}Q${D} ${M} ${D - 18} ${M}L206 ${M}` : `M340 ${d}C380 ${d} 370 ${M} 410 ${M}`;
    }, A = c ? 24 : 36, j = A + 84, H = `${a("flow.grid")} ${t(e.import)}, ${a("flow.solar")} ${t(e.solar)}, ${a("flow.home")} ${t(e.house)}`;
    return h`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><em-segmented .options=${this.options} .value=${this.range === "now" ? "now" : "period"}></em-segmented></div>
      <div class="scroll"><div class="area" style="width:${y}px;height:${b}px">
        <svg width=${y} height=${b} role="img" aria-label=${H}>
          ${this.grid ? this._wire(`M${$} ${d + 4}L${g} ${d + 4}`, e.import ?? 0, "var(--em-grid)") : p}
          ${this.solar && this.grid ? this._wire(`M${u + 34} ${j}C${u + 34} ${d - 30} ${$ + 40} ${d - 10} ${$} ${d - 10}`, e.export, "var(--em-export)") : p}
          ${this.solar ? this._wire(`M${u + 50} ${j}C${u + 50} ${d - 30} ${g - 40} ${d - 10} ${g} ${d - 10}`, Math.max(0, e.solar - e.export), "var(--em-solar)") : p}
          ${l.map((f, M) => this._wire(S(M), f.w, f.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? h`<div class="node" style="left:${m}px;top:${d - 46}px;width:92px;height:92px;border-color:var(--em-grid)${this.range === "now" ? "" : ";font-size:12.5px"}">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? h`<span>← ${t(e.export)}</span><b>→ ${t(e.import)}</b>` : h`<b>${t(e.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : p}
        ${this.solar ? h`<div class="node" style="left:${u}px;top:${A}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${t(e.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : p}
        <div class="node" style="left:${g}px;top:${d - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${t(e.house)}</b><span class="cap" style=${c ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${l.map((f, M) => h`<div class="use ${c ? "back" : ""}" style="top:${_ + M * Pt - 24}px;left:${c ? 0 : 410}px;width:${c ? 206 : 180}px">
          <span class="ring" style=${f.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${f.icon} style=${f.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${f.name}</span><b>${t(f.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
be.styles = [
  K,
  ge,
  U`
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
    `
];
je([
  v({ attribute: !1 })
], be.prototype, "live", 2);
je([
  v()
], be.prototype, "range", 2);
je([
  v({ attribute: !1 })
], be.prototype, "options", 2);
je([
  v({ attribute: !1 })
], be.prototype, "devices", 2);
je([
  v({ type: Boolean })
], be.prototype, "solar", 2);
je([
  v({ type: Boolean })
], be.prototype, "grid", 2);
je([
  P()
], be.prototype, "_narrow", 2);
be = je([
  Z("em-flow")
], be);
var wn = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, us = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? xn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && wn(t, s, n), n;
};
let Et = class extends W {
  constructor() {
    super(...arguments), this.bars = [], this.picked = "", this._shown = 0;
  }
  /** On a narrow screen the row scrolls: begin at the newest. */
  updated() {
    this.bars.length !== this._shown && (this.scrollLeft = this.scrollWidth), this._shown = this.bars.length;
  }
  _pick(e) {
    this.dispatchEvent(new CustomEvent("month-picked", { detail: e === this.picked ? "" : e, bubbles: !0, composed: !0 }));
  }
  render() {
    const e = Math.max(1e-3, ...this.bars.map((t) => t.value));
    return h`<div class="months">${this.bars.map((t) => h`<button class=${t.current ? "cur" : ""} ?disabled=${!!t.current} aria-pressed=${this.picked === t.key ? "true" : "false"}
      aria-label="${t.name}: ${t.label}" title="${t.name}: ${t.label}" @click=${() => this._pick(t.key)}>
      <span class="fill"><span>${t.text}</span><i style="flex:0 0 ${Math.max(0, t.value) / e * 80}%"></i></span><span class="cap">${t.short}</span></button>`)}</div>`;
  }
};
Et.styles = [
  K,
  U`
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
    `
];
us([
  v({ attribute: !1 })
], Et.prototype, "bars", 2);
us([
  v()
], Et.prototype, "picked", 2);
Et = us([
  Z("em-months")
], Et);
var kn = Object.defineProperty, En = Object.getOwnPropertyDescriptor, xe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? En(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && kn(t, s, n), n;
};
const Ae = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }], Hs = (e, t) => !!e && (Ae.some(({ key: s }) => e.costs.month[s]) || !!t.settings.capacity_price_kw_year), ni = (e, t, s) => Ae.reduce((i, { key: n, sign: r }) => i + r * Y(e.costs.month[n] ?? []), 0) + (Ct(s == null ? void 0 : s.month_peak_w, t.settings) ?? 0);
let de = class extends W {
  constructor() {
    super(...arguments), this.other = null, this.months = [], this.range = "day", this.label = "", this.past = !1, this._label = (e) => a(e === "import" ? "cost.import" : e === "export" ? "cost.export" : e);
  }
  get _colors() {
    return { import: "var(--em-grid)", export: "var(--em-export)", gas: "var(--em-gas)", water: "var(--em-water)" };
  }
  /** Net cost of each day of an earlier month; null where something was not recorded. */
  _net(e) {
    const t = Ae.filter(({ key: s }) => e.costs[s]);
    return e.house.map((s, i) => t.reduce((n, { key: r, sign: o }) => {
      const l = e.costs[r][i];
      return n === null || l === null ? null : n + o * l;
    }, t.length ? 0 : null));
  }
  _rows() {
    var o, l, c;
    const { day: e, month: t } = this.model.costs, s = this.other, i = Ae.filter(({ key: d }) => t[d]).map(({ key: d, sign: g }) => {
      const u = s != null && s.costs[d] ? Dt(s.costs[d], this.model.today) : null;
      return { label: this._label(d), color: this._colors[d], day: g * Y(e[d]), month: g * Y(t[d]), then: u === null ? null : g * u };
    }), n = this.config.settings, r = Ct((o = this.live) == null ? void 0 : o.month_peak_w, n);
    return r !== null && !(this.past && this.range !== "month") && i.push({ label: a("cost.capacity"), color: "var(--em-rest)", day: null, month: r, then: s ? Ct((c = (l = this.live) == null ? void 0 : l.months[s.key]) == null ? void 0 : c.w, n) : null }), i;
  }
  _table(e) {
    const t = (c) => e.reduce((d, g) => d + (c(g) ?? 0), 0), s = !this.past || this.range !== "month", i = !this.past || this.range === "month", n = e.length > 0 && e.every((c) => c.then !== null), r = { day: t((c) => c.day), month: t((c) => c.month), then: n ? t((c) => c.then) : null }, o = this.other ? Le(this.other.key, this.model.today.key.slice(0, 4), "short") : "", l = (c, d) => {
      if (!this.other || !i) return p;
      const g = Re(Math.abs(c), d === null ? null : Math.abs(d));
      return h`<td>${ce(d)}</td><td>${g === null ? "–" : Ys(g)}</td>`;
    };
    return h`<div class="scroll"><table>
      <thead><tr><th scope="col">${a("cost.item")}</th>${s ? h`<th scope="col">${this.past ? this.label : a("today")}</th>` : p}${i ? h`<th scope="col">${this.past ? this.label : a("this_month")}</th>` : p}
        ${this.other && i ? h`<th scope="col">${this.past ? o : a("cost.same_days", { month: o })}</th><th scope="col">${a("cost.diff")}</th>` : p}</tr></thead>
      <tbody>${e.map((c) => h`<tr><th scope="row"><span><i style="background:${c.color}"></i>${c.label}</span></th>${s ? h`<td>${ce(c.day)}</td>` : p}${i ? h`<td>${ce(c.month)}</td>` : p}${l(c.month, c.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${a("cost.total")}</th>${s ? h`<td>${ce(r.day)}</td>` : p}${i ? h`<td>${ce(r.month)}</td>` : p}${l(r.month, r.then)}</tr></tfoot>
    </table></div>
    ${e.some((c) => c.label === a("cost.capacity")) ? h`<div class="muted note">${a("cost.capacity_note")}</div>` : p}`;
  }
  _past() {
    var o;
    const e = this.model, t = this.config.settings, s = e.today.key.slice(0, 4), i = [...e.months].reverse().filter((l) => Ae.some(({ key: c }) => {
      var d;
      return (d = l.costs[c]) == null ? void 0 : d.some((g) => g !== null);
    })).map((l) => {
      var u, m;
      const c = Ct((m = (u = this.live) == null ? void 0 : u.months[l.key]) == null ? void 0 : m.w, t), d = Ae.reduce((_, { key: y, sign: b }) => _ + b * Y(l.costs[y] ?? []), 0) + (c ?? 0), g = this._net(l).includes(null) || !!t.capacity_price_kw_year && c === null;
      return { key: l.key, name: Le(l.key, s), short: Le(l.key, s, "short"), value: d, text: `${z(d)}${g ? "*" : ""}`, label: ce(d), partial: g };
    });
    if (!i.length) return p;
    const n = ni(e, this.config, this.live), r = [...i, { key: e.today.key, name: Le(e.today.key, s), short: Le(e.today.key, s, "short"), value: n, text: z(n), label: ce(n), current: !0 }];
    return h`<em-months .bars=${r} .picked=${((o = this.other) == null ? void 0 : o.key) ?? ""}></em-months>
      <div class="muted note">${a("cost.months")}${i.some((l) => l.partial) ? ` ${a("cost.partial")}` : ""}</div>`;
  }
  render() {
    var c;
    const e = this.range === "month" ? "month" : "day", t = this._rows(), s = this.model, i = s.costs[e], n = e === "month", r = Ae.some(({ key: d }) => i[d]), o = Ae.filter(({ key: d, sign: g }) => g > 0 && i[d]).map(({ key: d }) => ({ name: this._label(d), color: this._colors[d], values: i[d] })), l = n && this.other ? { name: Le(this.other.key, s.today.key.slice(0, 4)), values: this._net(this.other) } : void 0;
    return h`<section class="card pad" aria-label=${a("cost.title")}>
      <div class="head"><h2>${a("cost.title")}</h2><div class="pickers">
        ${n || !this.past ? h`<em-month-select .months=${this.months} .value=${((c = this.other) == null ? void 0 : c.key) ?? ""}></em-month-select>` : p}</div></div>
      <div class="total"><b>${ce(t.reduce((d, g) => d + (g[e] ?? 0), 0))}</b><span class="muted">${this.label}</span></div>
      <div class="split">
        ${r ? h`<div class="side"><div class="muted note">${a(this.past ? n ? "cost.past.month" : "cost.past.day" : n ? "cost.sub.month" : "cost.sub.day", { when: this.label })}</div>
          <em-bars .buckets=${s.ranges[e].buckets} .unit=${it()} .decimals=${2} .stacks=${o} .ghost=${l}
            .below=${i.export ? { name: this._label("export"), color: this._colors.export, values: i.export } : void 0}></em-bars></div>` : p}
        <div class="side">${this._table(t)}${n ? this._past() : p}</div>
      </div>
    </section>`;
  }
};
de.styles = [
  K,
  ge,
  si,
  U`
      :host { display: block; min-width: 0; }
      .split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 36px; }
      @media (max-width: 1000px) { .split { grid-template-columns: minmax(0, 1fr); } }
      .side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
      .pickers { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
      .note { font-size: 14px; }
      .total { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; font-variant-numeric: tabular-nums; }
      .total b { font-size: 42px; font-weight: 300; line-height: 1.15; }
      tbody th { height: 46px; padding: 0 8px; }
      tbody th span { display: flex; align-items: center; gap: 10px; }
      tbody th i { flex: none; width: 11px; height: 11px; border-radius: 3px; }
      td { white-space: nowrap; }
      thead th { vertical-align: bottom; }
    `
];
xe([
  v({ attribute: !1 })
], de.prototype, "config", 2);
xe([
  v({ attribute: !1 })
], de.prototype, "model", 2);
xe([
  v({ attribute: !1 })
], de.prototype, "live", 2);
xe([
  v({ attribute: !1 })
], de.prototype, "other", 2);
xe([
  v({ attribute: !1 })
], de.prototype, "months", 2);
xe([
  v()
], de.prototype, "range", 2);
xe([
  v()
], de.prototype, "label", 2);
xe([
  v({ type: Boolean })
], de.prototype, "past", 2);
de = xe([
  Z("em-costs")
], de);
var Sn = Object.defineProperty, An = Object.getOwnPropertyDescriptor, ms = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? An(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Sn(t, s, n), n;
};
let St = class extends W {
  constructor() {
    super(...arguments), this.tz = "UTC";
  }
  _go(e) {
    this.dispatchEvent(new CustomEvent("period", { detail: e, bubbles: !0, composed: !0 }));
  }
  _iso(e) {
    const t = he(e, this.tz);
    return `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
  }
  _pick(e) {
    const [t, s, i] = e.target.value.split("-").map(Number);
    t > 1999 && s && i && this._go(ds(this.period.view, ie(t, s, i, this.tz), Date.now(), this.tz));
  }
  render() {
    const e = this.period, t = Date.now(), s = e.at ?? Ht(e.view, t, this.tz), i = he(s, this.tz).year === he(t, this.tz).year ? {} : { year: "numeric" }, n = new Date(s).toLocaleDateString(st(), {
      timeZone: this.tz,
      ...e.view === "day" ? { weekday: "short", day: "numeric", month: "short", ...i } : { month: "long", year: "numeric" }
    }), r = (l) => () => this._go(Xi(e, l, t, this.tz)), o = (l) => a(`period.${l}_${e.view}`);
    return h`
      <em-segmented size="sm" .value=${e.view} .options=${[{ value: "day", label: a(e.at === null ? "range.day" : "period.day") }, { value: "month", label: a("range.month") }]}
        @value-changed=${(l) => {
      l.stopPropagation(), this._go(Qi(e, l.detail.value, t, this.tz));
    }}></em-segmented>
      <div class="step">
        ${e.at === null ? p : h`<button class="icon" aria-label=${a("period.current")} title=${a("period.current")} @click=${() => this._go({ view: e.view, at: null })}><ha-icon icon="mdi:calendar-today"></ha-icon></button>`}
        <button class="icon" aria-label=${o("back")} title=${o("back")} @click=${r(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <label class="date"><span aria-live="polite">${n}</span><input type="date" aria-label=${a("period.pick")} .value=${this._iso(s)} max=${this._iso(t)} @change=${this._pick}></label>
        <button class="icon" ?disabled=${e.at === null} aria-label=${o("next")} title=${o("next")} @click=${r(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
      </div>`;
  }
};
St.styles = [
  K,
  ge,
  U`
      :host { display: flex; align-items: center; gap: 8px; }
      em-segmented { flex: 0 1 auto; }
      .step { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: flex-end; }
      button.icon { width: 36px; height: 36px; }
      .date { position: relative; min-width: 0; padding: 6px 4px; border-radius: 8px; text-align: center; font-size: 14px; font-weight: 500; white-space: nowrap; }
      .date:hover { background: var(--em-fill); }
      .date:focus-within { outline: 2px solid var(--primary-color); }
      /* The whole label opens the date picker of the phone or browser. */
      input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }
      input::-webkit-calendar-picker-indicator { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
    `
];
ms([
  v({ attribute: !1 })
], St.prototype, "period", 2);
ms([
  v()
], St.prototype, "tz", 2);
St = ms([
  Z("em-period")
], St);
var zn = Object.defineProperty, Mn = Object.getOwnPropertyDescriptor, Q = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Mn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && zn(t, s, n), n;
};
const is = "rest";
let G = class extends W {
  constructor() {
    super(...arguments), this.present = null, this.model = null, this.shown = { view: "day", at: null }, this.period = { view: "day", at: null }, this.editing = !1, this._live = {}, this.layout = { card_order: [], card_views: {}, default_range: "day" }, this._dragged = null, this._dom = [], this._places = /* @__PURE__ */ new Map(), this._picked = null, this._of = (e) => this.config.sources.filter((t) => t.kind === e), this._cell = (e) => {
      var t;
      return ((t = this._cards) == null ? void 0 : t.querySelector(`[data-card="${e}"]`)) ?? null;
    }, this._shown = () => We(this.layout.card_order).filter((e) => this._cell(e)), this._move = (e) => {
      this._drag && (this._drag.x = e.clientX, this._drag.y = e.clientY);
    }, this._drop = () => this._endDrag(), this._cancel = () => {
      this._drag && (this.layout = { ...this.layout, card_order: this._drag.before }), this._endDrag();
    }, this._escape = (e) => {
      e.key === "Escape" && this._cancel();
    }, this._follow = () => {
      const e = this._drag;
      if (!e || !this._cards) return;
      const t = 120, s = e.y < t ? e.y - t : e.y > innerHeight - t ? e.y - innerHeight + t : 0;
      (s < 0 || s > 0 && this._cards.getBoundingClientRect().bottom > innerHeight - 40) && window.scrollBy(0, s / 8);
      const i = this._cards.getBoundingClientRect(), n = e.x - i.left, r = e.y - i.top;
      this._hang(n, r);
      const o = this._shown().find((l) => {
        const c = this._cell(l);
        return n >= c.offsetLeft && n < c.offsetLeft + c.offsetWidth && r >= c.offsetTop && r < c.offsetTop + c.offsetHeight;
      }) ?? null;
      o && o !== e.id && o !== e.over && (this.layout = { ...this.layout, card_order: Us(We(this.layout.card_order), e.id, o) }), e.over = o, e.frame = requestAnimationFrame(this._follow);
    }, this._name = (e, t = "long") => Le(e, this.model.today.key.slice(0, 4), t), this._cost = (e) => e == null ? "" : ce(e), this._pickMonth = (e) => {
      this._month = e.detail;
    };
  }
  _status(e) {
    const t = this.config.devices.filter((s) => !s.parent_id && (e.devices[s.id] ?? 0) > 5).sort((s, i) => e.devices[i.id] - e.devices[s.id])[0];
    return t ? a("most", { name: t.name }) : "";
  }
  willUpdate(e) {
    if (e.has("editing")) {
      this._live = {}, this._endDrag();
      const { card_order: s, card_views: i, default_range: n } = this.config.settings;
      this.layout = { card_order: We(s), card_views: { ...i }, default_range: n }, this._places.clear();
    }
    const t = e.get("shown");
    t && t.at === null != (this.shown.at === null) && (this._live = {}), this._drag || (this._dom = We(this.editing ? this.layout.card_order : this.config.settings.card_order));
  }
  updated() {
    this.editing && this._settle();
  }
  /** What a card shows: the present, or the day or month chosen at the top. */
  _range(e) {
    return (this.editing ? void 0 : this._live[e]) ?? (!this._past && hn(e, this.editing ? this.layout : this.config.settings)) ? "now" : this.shown.view;
  }
  _setView(e, t) {
    this.editing ? this.layout = { ...this.layout, card_views: { ...this.layout.card_views, [e]: t } } : this._live = { ...this._live, [e]: t === "now" };
  }
  get _past() {
    return this.shown.at !== null;
  }
  /** "Vandaag", "Deze maand", "29 december" or "november". */
  _when(e = "long") {
    const { view: t, at: s } = this.shown;
    if (s === null) return a(e === "short" ? `range.${t}` : t === "day" ? "today" : "this_month");
    const i = this.hass.config.time_zone;
    return new Date(s).toLocaleDateString(st(), t === "day" ? { timeZone: i, day: "numeric", month: e } : { timeZone: i, month: e });
  }
  get _options() {
    return [{ value: "now", label: a("range.now") }, { value: "period", label: this._when("short") }];
  }
  _step(e, t) {
    const s = this._shown(), i = s[s.indexOf(e) + t];
    i && (this.layout = { ...this.layout, card_order: Us(We(this.layout.card_order), e, i) });
  }
  /** With a mouse a card can be held anywhere; with a finger by its bar, so the page still scrolls. */
  _hold(e, t) {
    const s = e.composedPath(), i = s.some((r) => {
      var o;
      return (o = r.classList) == null ? void 0 : o.contains("grip");
    });
    if (!this.editing || this._drag || e.button || s.some((r) => r.localName === "button") || e.pointerType !== "mouse" && !i) return;
    e.preventDefault();
    const n = this._cell(t).getBoundingClientRect();
    this._drag = { id: t, grabX: e.clientX - n.left, grabY: e.clientY - n.top, x: e.clientX, y: e.clientY, over: null, before: this.layout.card_order, frame: 0 }, this._dragged = t, window.addEventListener("pointermove", this._move), window.addEventListener("pointerup", this._drop), window.addEventListener("pointercancel", this._cancel), window.addEventListener("keydown", this._escape), this._drag.frame = requestAnimationFrame(this._follow);
  }
  _endDrag() {
    const e = this._drag;
    if (!e) return;
    cancelAnimationFrame(e.frame), window.removeEventListener("pointermove", this._move), window.removeEventListener("pointerup", this._drop), window.removeEventListener("pointercancel", this._cancel), window.removeEventListener("keydown", this._escape);
    const t = this._cell(e.id);
    t && (t.style.transform = ""), this._drag = void 0, this._dragged = null;
  }
  _hang(e, t) {
    const s = this._drag, i = this._cell(s.id);
    i && (i.style.transform = `translate(${e - s.grabX - i.offsetLeft}px, ${t - s.grabY - i.offsetTop}px)`);
  }
  /** Let the other cards slide to their new place. */
  _settle() {
    var t;
    const e = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const { id: s } of yt) {
      const i = this._cell(s);
      if (!i) continue;
      const n = this._places.get(s), r = { x: i.offsetLeft, y: i.offsetTop };
      this._places.set(s, r), n && !e && s !== ((t = this._drag) == null ? void 0 : t.id) && (n.x !== r.x || n.y !== r.y) && i.animate([{ transform: `translate(${n.x - r.x}px, ${n.y - r.y}px)` }, { transform: "none" }], { duration: 180, easing: "ease-out" });
    }
    if (this._drag && this._cards) {
      const s = this._cards.getBoundingClientRect();
      this._hang(this._drag.x - s.left, this._drag.y - s.top);
    }
  }
  // ---- comparing with an earlier month ----
  get _other() {
    var t;
    const e = ((t = this.model) == null ? void 0 : t.months) ?? [];
    return this._month === "" ? null : e.find((s) => s.key === this._month) ?? e[0] ?? null;
  }
  get _choices() {
    var e;
    return (((e = this.model) == null ? void 0 : e.months) ?? []).map((t) => ({ key: t.key, label: this._name(t.key) }));
  }
  _monthSelect() {
    var e;
    return h`<em-month-select .months=${this._choices} .value=${((e = this._other) == null ? void 0 : e.key) ?? ""}></em-month-select>`;
  }
  /** This month against the same days of the chosen month. */
  _ratio(e, t) {
    return e == null || !t || !this.model ? null : Re(e, Dt(t, this.model.today));
  }
  _soFar() {
    const e = this.model, t = this._other;
    if (!e || !t) return p;
    const s = this._name(t.key), i = Dt(t.house, e.today), n = Re(e.totals.month.house, i);
    if (i === null) return h`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (n === null) return p;
    const r = Math.round(n * 100);
    return h`<div class="strong">${a(`cmp.${this._past ? "whole" : "so_far"}.${r > 0 ? "more" : r < 0 ? "less" : "same"}`, { pct: `${z(Math.abs(r))}%`, month: s, v: fe(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _allMonths() {
    var n;
    const e = this.model, t = ((e == null ? void 0 : e.months) ?? []).filter((r) => r.house.some((o) => o !== null));
    if (!e || !t.length) return p;
    const s = (r, o, l = "") => ({ key: r, name: this._name(r), short: this._name(r, "short"), value: o, text: `${z(o)}${l}`, label: fe(o) }), i = [...t].reverse().map((r) => s(r.key, Y(r.house), r.house.includes(null) ? "*" : ""));
    return h`<em-months .bars=${[...i, { ...s(e.today.key, e.totals.month.house), current: !0 }]} .picked=${((n = this._other) == null ? void 0 : n.key) ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${i.some((r) => r.text.endsWith("*")) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  /** The chosen view in large and the others beside it; a day or month in the past stands on its own. */
  _figures(e, t, s, i) {
    const n = (o) => ({ label: a(o === "day" ? "today" : "this_month"), value: t(o), cost: s(o) });
    if (e !== "now" && this._past) return { main: { ...n(e), label: this._when() }, others: [] };
    const r = [...i ? [["now", i]] : [], ["day", n("day")], ["month", n("month")]];
    return { main: r.find(([o]) => o === e)[1], others: r.filter(([o]) => o !== e).map(([, o]) => o) };
  }
  _electricity(e) {
    var c;
    const t = this._range("electricity"), s = t === "now" ? this.present : this.model, i = s == null ? void 0 : s.totals[t], n = (d, g, u) => h`<div><i style="background:${d}"></i><span class="muted">${g}</span><b>${fe(u)}</b></div>`, r = (s == null ? void 0 : s.ranges.day.house.filter((d) => d !== null).length) ?? 0, o = (s == null ? void 0 : s.totals.day.house) ?? null, l = this._figures(t, (d) => Jt(fe(s == null ? void 0 : s.totals[d].house)), (d) => this._cost(s == null ? void 0 : s.money[d].cost), { label: a("range.now"), value: Js(e.house) });
    return h`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${t === "now" || !this._past ? this._status(e) : ""}
      .main=${l.main} .others=${l.others} .options=${this._options}
      .average=${o !== null && r ? tt(o / Math.max(0.5, r - 1 + Date.now() % 36e5 / 36e5) * 1e3) : ""}
      .compare=${{ day: (s == null ? void 0 : s.compare.day.house) ?? null, month: null }} .chart=${this._use(t)}
      .months=${this._choices} .picked=${((c = this._other) == null ? void 0 : c.key) ?? ""} .range=${t}>
      ${s != null && s.hasSun && i ? h`<div class="legend" slot="parts">
        ${n("var(--em-grid)", a("use.grid"), i.import)}${n("var(--em-solar)", a("use.solar"), i.solarUsed)}${n("var(--em-export)", a("use.export"), i.export)}</div>` : p}
      ${t === "month" ? h`<div slot="parts">${this._soFar()}</div><div class="past" slot="past">${this._allMonths()}</div>` : p}</em-carrier>`;
  }
  /** What the house used, from the sun and from the grid, with what went back below it. */
  _use(e) {
    const t = e === "now" ? this.present : this.model;
    if (!t) return;
    const s = t.ranges[e], i = t.totals[e], n = e === "now", r = (c) => n ? c.map((d) => d === null ? null : d * 12) : c, o = e === "month" ? this._other : null, l = i.house > 0 ? `${z(i.solarUsed / i.house * 100)}%` : "0%";
    return {
      buckets: s.buckets,
      unit: n ? "kW" : "kWh",
      summary: t.hasSun ? a(`use.covered.${e !== "now" && this._past ? "past" : e}`, { pct: l }) : "",
      ghost: o ? { name: this._name(o.key), values: o.house } : void 0,
      stacks: t.hasSun ? [{ name: a("use.solar"), color: "var(--em-solar)", values: r(s.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: r(s.import) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: r(s.house) }],
      below: t.hasSun ? { name: a("use.export"), color: "var(--em-export)", values: r(s.export) } : void 0
    };
  }
  /** What the panels yield, whether the house used it or it went back. */
  _solar(e) {
    var c, d;
    if (!this._of("solar").length) return p;
    const t = this.model, s = this.shown.view, i = s === "month" ? this._other : null, n = e.solar >= 1, r = t ? {
      buckets: t.ranges[s].buckets,
      unit: "kWh",
      light: !0,
      stacks: [{ name: a("solar.title"), color: "var(--em-solar)", values: t.ranges[s].solar }],
      ghost: i ? { name: this._name(i.key), values: i.solar } : void 0
    } : void 0, { main: o, others: l } = this._figures(s, (g) => Jt(fe(t == null ? void 0 : t.totals[g].solar)), () => "");
    return h`<em-carrier .name=${a("solar.title")} .icon=${bt.solar} color="var(--em-solar)" .active=${n} .status=${this._past ? "" : a(n ? "solar.active" : "solar.idle")}
      .main=${o} .others=${l}
      .chart=${r} .compare=${{ day: (t == null ? void 0 : t.compare.day.solar) ?? null, month: this._ratio(t == null ? void 0 : t.totals.month.solar, (c = this._other) == null ? void 0 : c.solar) }}
      .months=${this._choices} .picked=${((d = this._other) == null ? void 0 : d.key) ?? ""} .range=${s}></em-carrier>`;
  }
  _volume(e) {
    var g, u, m;
    const t = this._of(e);
    if (!t.length) return p;
    const s = this.hass.states, i = this.model, n = t.some((_) => {
      var y;
      return /Wh$/.test(((y = s[_.energy_entity ?? ""]) == null ? void 0 : y.attributes.unit_of_measurement) ?? "");
    }), r = (_) => n ? fe(_) : Vi(_, e === "water"), o = t.map((_) => ot(s, _.power_entity)).filter((_) => _ !== null), l = o.length ? o.some((_) => _ > 0) : (((g = this.present) == null ? void 0 : g.totals.now[e]) ?? 0) > 0, { main: c, others: d } = this._figures(this.shown.view, (_) => Jt(r(i == null ? void 0 : i.totals[_][e])), (_) => this._cost(i == null ? void 0 : i.money[_][e]));
    return h`<em-carrier .name=${a(e)} .icon=${bt[e]} color="var(--em-${e})" .active=${l} .status=${this._past ? "" : a(l ? "in_use" : "idle")}
      .main=${c} .others=${d}
      .chart=${this._volumeChart(e, n)} .compare=${{ day: (i == null ? void 0 : i.compare.day[e]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[e], (u = this._other) == null ? void 0 : u[e]) }}
      .months=${this._choices} .picked=${((m = this._other) == null ? void 0 : m.key) ?? ""} .range=${this.shown.view}></em-carrier>`;
  }
  _volumeChart(e, t) {
    const s = this.model;
    if (!s) return;
    const i = this.shown.view, n = i === "month" ? this._other : null, r = s.ranges[i][e], o = e === "water" && [...r, ...(n == null ? void 0 : n.water) ?? []].every((c) => (c ?? 0) < 1), l = (c) => o ? c.map((d) => d === null ? null : d * 1e3) : c;
    return {
      buckets: s.ranges[i].buckets,
      unit: t ? "kWh" : o ? "l" : "m³",
      decimals: o ? 0 : void 0,
      light: !0,
      stacks: [{ name: a(e), color: `var(--em-${e})`, values: l(r) }],
      ghost: n ? { name: this._name(n.key), values: l(n[e]) } : void 0
    };
  }
  _chips(e) {
    var r;
    const t = this.present, s = (o, l, c, d, g = "", u = d) => h`<div class="chip" title="${l}: ${d}"><ha-icon .icon=${o} style=${g ? `color:${g}` : ""}></ha-icon><span class="long">${l}</span><span class="short">${c}</span>
        <span class="strong long">${d}</span><span class="strong short">${u}</span></div>`, i = this._busiest(e), n = (i == null ? void 0 : i.share) != null ? `${z(i.share * 100)}%` : "";
    return h`<div class="chips">
      ${e.house !== null ? s("mdi:lightning-bolt", a("chip.now"), a("chip.now"), tt(e.house), "var(--em-grid)") : p}
      ${t != null && t.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), a("flow.solar"), fe(t.totals.day.solar), "var(--em-solar)") : p}
      ${(r = this.live) != null && r.month_peak_w ? s("mdi:summit", a("chip.peak"), a("chip.peak_short"), `${z(this.live.month_peak_w / 1e3, 1)} kW`) : p}
      ${n ? s("mdi:format-columns", i.name, i.name, a("chip.load", { pct: n }), "", n) : p}
      ${t && Hs(t, this.config) ? s("mdi:cash", a("chip.cost"), a("cost.title"), ce(ni(t, this.config, this.live))) : p}
      ${t && t.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), a("chip.saved_short"), ce(t.money.month.saved), "var(--em-solar)") : p}
    </div>`;
  }
  _peak() {
    const e = this.live;
    if (!e || !this._of("grid").some((u) => u.power_entity)) return p;
    const t = (u) => u == null ? "–" : z(u / 1e3, 1), s = Object.entries(e.months).sort(([u], [m]) => u.localeCompare(m)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((u, [, m]) => u + Math.max(i, m.w), 0) / s.length : null, o = Math.max(i, e.month_peak_w ?? 0) - (e.projected_w ?? 0), l = e.months[e.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(st(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", d = Math.max(1, ...s.map(([, u]) => u.w)), g = (u, m, _) => h`<div><div class="muted strong">${u}</div><div class="big"><b>${m}</b><span class="muted">kW</span></div><div class="muted">${_}</div></div>`;
    return h`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${g(a("peak.quarter"), t(e.quarter_w), e.projected_w !== null ? a("peak.expected", { v: `${t(e.projected_w)} kW` }) : "")}
        ${g(a("peak.month"), t(e.month_peak_w), c || (e.month_peak_w ? "" : a("peak.none")))}
        ${g(a("peak.average"), t(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${e.projected_w !== null ? h`<div class="strong">${o > 0 ? a("peak.room", { v: `${t(o)} kW` }) : a("peak.over")}</div>` : p}
      ${s.length ? h`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([u, m]) => `${u} ${t(m.w)}`).join(", ")}">
        ${s.map(([u, m]) => h`<div class=${u === e.month ? "cur" : ""}><div class="fill"><span>${t(m.w)}</span><i style="flex:0 0 ${m.w / d * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${u}-15T12:00:00Z`)).toLocaleDateString(st(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? h`. ${a("peak.min", { v: `${z(i / 1e3, 1)} kW` })}` : p}</div>` : p}
    </section>`;
  }
  _busiest(e) {
    const t = this.config.phases.map((i) => ({ name: i.name, a: e.phases[i.id].a })).filter((i) => i.a !== null).sort((i, n) => Math.abs(n.a) - Math.abs(i.a));
    if (!t.length) return null;
    const s = this.config.settings.fuse_a;
    return { ...t[0], share: s ? Math.abs(t[0].a) / s : null };
  }
  get _phasesMeasured() {
    return this.config.phases.some((e) => e.power_entity || e.energy_entity);
  }
  _phases(e) {
    const t = this.config.phases;
    if (!t.length) return p;
    const s = this._busiest(e), i = this.config.settings.fuse_a, n = i || Math.max(1, ...t.map((f) => Math.abs(e.phases[f.id].a ?? 0))), r = (f) => t.reduce((M, D) => M + (f(D.id) ?? 0), 0), o = this._phasesMeasured, l = o ? this._range("phases") : "now", c = this._past && l !== "now", d = l === "now" ? this.present : this.model, g = (d == null ? void 0 : d.totals.day.phases) ?? {}, u = (d == null ? void 0 : d.totals.month.phases) ?? {}, m = l === "month" ? u : g, _ = Math.max(1e-4, ...t.map((f) => m[f.id] ?? 0)), y = [...t].sort((f, M) => (m[M.id] ?? 0) - (m[f.id] ?? 0))[0], b = l === "now" ? s && (i ? a("phase.busiest", { name: s.name, pct: `${z(s.share * 100)}%`, a: z(i) }) : a("phase.busiest_plain", { name: s.name })) : (m[y.id] ?? 0) > 0 && a(c ? "phase.most" : l === "day" ? "phase.most_day" : "phase.most_month", { name: y.name, v: fe(m[y.id]) }), $ = (f) => z(f, cs(f)), S = [
      { key: "now", label: a("phase.current"), cell: (f) => z(e.phases[f].a, 1), sum: "" },
      { key: "w", label: a("phase.now"), cell: (f) => z(e.phases[f].w), sum: z(r((f) => e.phases[f].w)) },
      { key: "v", label: a("phase.voltage"), cell: (f) => z(e.phases[f].v), sum: "" },
      ...o ? [
        { key: "day", label: a("phase.day"), cell: (f) => $(g[f] ?? 0), sum: z(r((f) => g[f]), 2) },
        { key: "month", label: a("phase.month"), cell: (f) => z(u[f], 1), sum: z(r((f) => u[f]), 1) }
      ] : []
    ], A = S.find((f) => f.key === l), j = c ? [] : S.filter((f) => f !== A), H = (f) => l === "now" ? Math.abs(e.phases[f].a ?? 0) / n : (m[f] ?? 0) / _;
    return h`<section class="card pad" aria-label=${a("phase.title")}>
      <div class="head"><h2>${a("phase.title")}</h2>${o ? h`<em-segmented .options=${this._options} .value=${l === "now" ? "now" : "period"}></em-segmented>` : p}</div>
      ${b ? h`<div class="strong">${b}</div>` : p}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:${c ? 80 : 34}%">${c ? `${this._when()} (kWh)` : A.label}</th>${j.map((f) => h`<th scope="col">${f.label}</th>`)}</tr></thead>
        <tbody>${t.map((f) => h`<tr><th scope="row">${f.name}</th>
          <td><div class="load"><div class="meter"><i style="width:${Math.min(100, H(f.id) * 100)}%"></i></div><span>${A.cell(f.id)}${l === "now" ? " A" : ""}</span></div></td>
          ${j.map((M) => h`<td>${M.cell(f.id)}</td>`)}</tr>`)}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td>${A.sum}</td>${j.map((f) => h`<td>${f.sum}</td>`)}</tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices(e) {
    const t = this.config;
    if (!t.devices.length) return p;
    const s = this._range("devices"), i = this._past && s !== "now", n = s === "now" ? this.present : this.model, r = i ? this.shown.view : "month", o = (n == null ? void 0 : n.money[r].perKwh) ?? null, l = (x) => !i || x === s, c = (x) => i ? `${this._when("short")} (kWh)` : a(x === "day" ? "dev.day" : "dev.month"), d = this._of("grid").length > 0, g = (x, B, oe, Se, ht, dt, pt = "") => ({
      id: x,
      name: B,
      icon: oe,
      w: Se,
      day: ht,
      month: dt,
      behind: pt,
      at: (s === "now" ? Se : s === "day" ? ht : dt) ?? 0
    }), u = t.devices.map((x) => {
      var B;
      return g(
        x.id,
        x.name,
        Me(x),
        e.devices[x.id],
        (n == null ? void 0 : n.totals.day.devices[x.id]) ?? null,
        (n == null ? void 0 : n.totals.month.devices[x.id]) ?? null,
        x.parent_id ? a("dev.behind", { name: ((B = t.devices.find((oe) => oe.id === x.parent_id)) == null ? void 0 : B.name) ?? "" }) : ""
      );
    }).sort((x, B) => B.at - x.at);
    d && u.push(g(is, a("dev.unmeasured"), "mdi:help-circle-outline", e.unmeasured, (n == null ? void 0 : n.totals.day.unmeasured) ?? null, (n == null ? void 0 : n.totals.month.unmeasured) ?? null));
    const m = { w: e.house, day: (n == null ? void 0 : n.totals.day.house) ?? null, month: (n == null ? void 0 : n.totals.month.house) ?? null }, _ = (s === "now" ? m.w : m[s]) ?? 0, y = Math.max(1e-4, ...u.map((x) => x.at)), b = u.find((x) => x.id === this._picked) ?? null, $ = n == null ? void 0 : n.ranges[s], S = (x) => s === "now" ? x.map((B) => B === null ? null : B * 12) : x, A = $ && b ? b.id === is ? $.unmeasured : $.devices[b.id] : null, j = $ && A ? $.house.map((x, B) => x === null ? null : Math.max(0, x - (A[B] ?? 0))) : null, H = !!A && !A.some((x) => (x ?? 0) > 5e-4), f = s === "month" ? this._other : null, M = (x) => f ? x === null ? f.house : x === is ? f.unmeasured : f.devices[x] : void 0, D = (x, B) => {
      if (!f) return p;
      const oe = this._ratio(B, M(x)), Se = M(x) ? Dt(M(x), n.today) : null;
      return h`<td class="versus" title=${Se === null ? "" : `${this._name(f.key)}: ${fe(Se)}`}>${oe === null ? "–" : Ys(oe)}</td>`;
    }, te = (x) => x === s ? "sel" : "";
    return h`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        <div class="pickers">${s === "month" ? this._monthSelect() : p}<em-segmented .options=${this._options} .value=${s === "now" ? "now" : "period"}></em-segmented></div></div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(b == null ? void 0 : b.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${i ? a(s === "day" ? "sub.past_day" : "sub.past_month", { when: this._when() }) : a(`sub.${s}`)}</div></div>
            ${b ? h`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : p}</div>
          ${$ ? h`<em-bars .buckets=${$.buckets} .unit=${s === "now" ? "kW" : "kWh"} .ghost=${f ? { name: this._name(f.key), values: M((b == null ? void 0 : b.id) ?? null) ?? [] } : void 0} .lead=${!!A} .summary=${H ? a("dev.none", { name: b.name }) : ""}
            .stacks=${A ? [{ name: b.name, color: "var(--em-grid)", values: S(A) }, { name: a("dev.rest"), color: "var(--em-rest)", values: S(j) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: S($.house) }]}></em-bars>` : p}
        </div>
        <div>
          <div class="scroll"><table class="devs" style=${i ? "min-width:0" : ""}>
            <thead><tr><th scope="col" style="width:36%">${a("dev.device")}</th>${l("now") ? h`<th scope="col">${a("dev.now")}</th>` : p}${l("day") ? h`<th scope="col">${c("day")}</th>` : p}${l("month") ? h`<th scope="col">${c("month")}</th>` : p}${f ? h`<th scope="col">${a("cmp.to", { month: this._name(f.key, "short") })}</th>` : p}
              ${o !== null ? h`<th scope="col">${i ? `${this._when("short")} (${it()})` : a("dev.cost", { c: it() })}</th>` : p}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${u.map((x) => h`<tr class=${(b == null ? void 0 : b.id) === x.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(b == null ? void 0 : b.id) === x.id ? "true" : "false"} @click=${() => this._picked = this._picked === x.id ? null : x.id}>
                <span class="disc ${!i && (x.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${x.icon}></ha-icon></span><span>${x.name}${x.behind ? h`<small>${x.behind}</small>` : p}</span></button></th>
              ${l("now") ? h`<td class=${te("now")}>${z(x.w)}</td>` : p}${l("day") ? h`<td class=${te("day")}>${z(x.day, 2)}</td>` : p}${l("month") ? h`<td class=${te("month")}>${z(x.month, 1)}</td>` : p}${D(x.id, x.month)}
              ${o !== null ? h`<td class=${te("month")}>${z(x[r] === null ? null : x[r] * o, 2)}</td>` : p}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${x.at / y * 100}%"></i></div><span>${_ > 0 ? `${z(x.at / _ * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th>${l("now") ? h`<td>${z(m.w)}</td>` : p}${l("day") ? h`<td>${z(m.day, 2)}</td>` : p}${l("month") ? h`<td>${z(m.month, 1)}</td>` : p}${D(null, m.month)}
              ${o !== null ? h`<td>${z(m[r] === null ? null : m[r] * o, 2)}</td>` : p}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a(i ? "dev.hint_past" : "dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  _costs() {
    var s, i;
    const e = this.model;
    if (!e) return p;
    if (!Hs(e, this.config))
      return (s = this.hass.user) != null && s.is_admin && this.config.sources.some((n) => n.kind !== "solar") ? h`<section class="card pad"><h2>${a("cost.title")}</h2><div class="muted">${a("cost.empty")}</div></section>` : p;
    const t = this.live && this._past ? { ...this.live, month_peak_w: ((i = this.live.months[e.today.key]) == null ? void 0 : i.w) ?? null } : this.live;
    return h`<em-costs .config=${this.config} .model=${e} .live=${t} .label=${this._when()} .past=${this._past} .other=${this._other} .months=${this._choices} .range=${this.shown.view}></em-costs>`;
  }
  /** The appliances you want to hear about, and what each one is waiting for. */
  _tips() {
    var s;
    const e = ((s = this.live) == null ? void 0 : s.advice) ?? {}, t = this.config.devices.filter((i) => e[i.id]);
    return t.length ? h`<section class="card pad"><h2>${a("tip.title")}</h2><div class="tips">${t.map((i) => {
      const n = e[i.id], r = n.state.startsWith("good"), o = n.need_w * (this.config.settings.advice_solar_pct ?? 80) / 100;
      return h`<div class="tip"><span class="disc ${r ? "go" : n.state === "running" ? "on" : ""}"><ha-icon .icon=${Me(i)}></ha-icon></span>
        <div><div class="strong">${i.name}</div><div class=${r ? "strong" : "muted"}>${a(`tip.${n.state}`, { free: tt(n.surplus_w ?? 0), need: tt(o) })}</div></div></div>`;
    })}</div></section>` : p;
  }
  _flow(e) {
    var n;
    const t = this._range("flow"), s = t === "now" ? null : (n = this.model) == null ? void 0 : n.totals[t], i = { import: null, export: 0, solar: 0, house: null, devices: {}, unmeasured: null, phases: {} };
    return h`<em-flow .live=${t === "now" ? e : s ? { ...i, ...s, phases: {} } : i} .range=${t} .options=${this._options} .devices=${this.config.devices}
      .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>`;
  }
  _card(e, t) {
    const s = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    switch (e) {
      case "electricity":
        return s ? this._electricity(t) : p;
      case "solar":
        return this._solar(t);
      case "gas":
      case "water":
        return this._volume(e);
      case "flow":
        return s ? this._flow(t) : p;
      case "tips":
        return this._tips();
      case "costs":
        return this._costs();
      case "peak":
        return this._peak();
      case "phases":
        return this._phases(t);
      case "devices":
        return this._devices(t);
    }
  }
  _title(e) {
    switch (e) {
      case "electricity":
      case "gas":
      case "water":
        return a(e);
      case "solar":
        return a("solar.title");
      case "flow":
        return a("flow.title");
      case "tips":
        return a("tip.title");
      case "costs":
        return a("cost.title");
      case "peak":
        return a("peak.title");
      case "phases":
        return a("phase.title");
      case "devices":
        return a("dev.title");
    }
  }
  _grip(e, t, s) {
    const i = this._title(e), n = e === "phases" ? this._phasesMeasured : yt.find((o) => o.id === e).live;
    return h`<div class="grip"><ha-icon icon="mdi:drag"></ha-icon><span class="name">${i}</span>
      ${n ? p : h`<span class="muted always">${a(e === "tips" || e === "peak" || e === "phases" ? "edit.no_view" : "edit.follows")}</span>`}
      <button class="icon" ?disabled=${t} aria-label="${a("set.up")}: ${i}" title=${a("set.up")} @click=${() => this._step(e, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
      <button class="icon" ?disabled=${s} aria-label="${a("set.down")}: ${i}" title=${a("set.down")} @click=${() => this._step(e, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
      ${n ? h`<em-segmented aria-label="${a("f.default_range")}: ${i}" .options=${[{ value: "now", label: a("range.now") }, { value: "period", label: a("edit.period") }]} .value=${this._range(e) === "now" ? "now" : "period"}></em-segmented>` : p}</div>`;
  }
  render() {
    const e = Ji(this.config, this.hass.states, this.present), t = this.editing, s = this.period.at !== this.shown.at || this.period.view !== this.shown.view, i = t ? We(this.layout.card_order) : this._dom, n = this._dom.map((o) => ({ ...yt.find((l) => l.id === o), content: this._card(o, e) })).filter((o) => o.content !== p), r = i.filter((o) => n.some((l) => l.id === o));
    return h`
      ${t ? h`<div class="hint"><span>${a("edit.hint")}</span>
          <em-segmented size="sm" aria-label=${a("f.default_range")} .options=${[{ value: "day", label: a("range.day") }, { value: "month", label: a("range.month") }]} .value=${this.layout.default_range}
            @value-changed=${(o) => this.layout = { ...this.layout, default_range: o.detail.value }}></em-segmented>
          <button class="text" @click=${() => this.layout = { card_order: We([]), card_views: {}, default_range: "day" }}>${a("edit.reset")}</button></div>` : h`${this._chips(e)}<em-period .period=${this.period} .tz=${this.hass.config.time_zone}></em-period>`}
      <div class="cards ${t ? "edit" : ""} ${s ? "busy" : ""}" aria-busy=${s ? "true" : "false"}>${ln(n, (o) => o.id, ({ id: o, size: l, content: c }) => h`
        <div class="cell ${l} ${this._dragged === o ? "dragged" : ""}" data-card=${o} style=${this._dragged ? `order:${i.indexOf(o)}` : ""}
          @value-changed=${(d) => this._setView(o, d.detail.value)} @pointerdown=${(d) => this._hold(d, o)}>
          ${t ? this._grip(o, o === r[0], o === r[r.length - 1]) : p}
          <div class="body" ?inert=${t}>${c}</div></div>`)}</div>`;
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("month-picked", this._pickMonth);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("month-picked", this._pickMonth);
  }
  /** Only draw again when one of our own sensors changed, not on every state change in the house. */
  shouldUpdate(e) {
    if (e.size > 1 || !e.has("hass")) return !0;
    const t = e.get("hass");
    return t ? [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((i) => Object.entries(i).filter(([n, r]) => n.endsWith("_entity") && r).map(([, n]) => n)).some((i) => t.states[i] !== this.hass.states[i]) : !0;
  }
};
G.styles = [
  K,
  ge,
  si,
  U`
      :host { display: flex; flex-direction: column; gap: 14px; font-variant-numeric: tabular-nums; }
      .chips { display: flex; flex-wrap: wrap; gap: 8px; }
      .chip { display: flex; align-items: center; gap: 7px; min-height: 34px; box-sizing: border-box; padding: 5px 14px 5px 10px; border: 1px solid var(--em-border); border-radius: 17px; background: var(--em-surface); font-size: 14px; --mdc-icon-size: 18px; }
      .chip ha-icon { color: var(--secondary-text-color); }
      .chip .short { display: none; }
      /* On a phone: one low strip with short names. It never wraps; what does not fit scrolls sideways. */
      @media (max-width: 600px) {
        .chips { flex-wrap: nowrap; gap: 0; overflow-x: auto; scrollbar-width: none; border: 1px solid var(--em-border); border-radius: var(--em-radius); background: var(--em-surface); }
        .chips::-webkit-scrollbar { display: none; }
        .chip { flex: 1 0 auto; flex-direction: column; justify-content: center; gap: 0; min-height: 0; padding: 5px 7px; border: 0; border-radius: 0; background: none; white-space: nowrap; }
        .chip ha-icon, .chip .long { display: none; }
        .chip .short { display: inline; }
        .chip span { font-size: 11px; line-height: 14px; color: var(--secondary-text-color); }
        .chip .strong { font-size: 14px; line-height: 18px; color: var(--primary-text-color); }
      }
      /* Stays below the header, so you can step through time from any card. */
      em-period { position: sticky; top: 102px; z-index: 2; margin: -6px -24px; padding: 6px 24px; background: var(--primary-background-color); }
      @media (max-width: 600px) { em-period { margin: -6px -12px; padding: 6px 12px; } }
      .cards.busy { opacity: 0.55; transition: opacity 0.15s 0.15s; }
      .cards { position: relative; display: flex; flex-wrap: wrap; gap: 14px; }
      .cell { box-sizing: border-box; min-width: 0; display: flex; flex-direction: column; flex: 1 1 100%; }
      .cell.s { flex-basis: min(100%, max(340px, 30%)); }
      .cell.m { flex-basis: min(100%, max(480px, 45%)); }
      .body { flex: 1; min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); }
      .edit .cell { --ha-card-border-width: 0; border: 1px solid var(--em-border-strong); border-radius: var(--em-radius); background: var(--em-surface); overflow: hidden; cursor: grab; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
      .edit .cell.dragged { z-index: 3; cursor: grabbing; border-color: var(--primary-color); box-shadow: var(--em-shadow-pop); }
      .edit .body { flex: none; max-height: 150px; overflow: hidden; pointer-events: none; opacity: 0.6; border-top: 1px solid var(--em-border); -webkit-mask-image: linear-gradient(#000 50%, transparent); mask-image: linear-gradient(#000 50%, transparent); }
      .grip { flex: 1; display: flex; flex-wrap: wrap; align-items: center; align-content: center; gap: 8px; padding: 8px; touch-action: none; }
      .grip > ha-icon { color: var(--secondary-text-color); }
      .grip .name { flex: 1 1 120px; font-weight: 500; }
      .grip em-segmented { flex: 0 1 auto; }
      .grip .always { font-size: 13px; padding-right: 8px; }
      .hint { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 8px 8px 8px 16px; border-radius: var(--em-radius); background: var(--em-fill-primary); font-size: 14px; }
      .hint span { flex: 1 1 240px; }
      @media (max-width: 600px) { .edit .body { display: none; } .grip em-segmented, .grip .always { flex: 1 1 100%; order: 1; } .grip .always { padding: 0 8px 4px 32px; box-sizing: border-box; } }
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
    `
];
Q([
  v({ attribute: !1 })
], G.prototype, "hass", 2);
Q([
  v({ attribute: !1 })
], G.prototype, "config", 2);
Q([
  v({ attribute: !1 })
], G.prototype, "live", 2);
Q([
  v({ attribute: !1 })
], G.prototype, "present", 2);
Q([
  v({ attribute: !1 })
], G.prototype, "model", 2);
Q([
  v({ attribute: !1 })
], G.prototype, "shown", 2);
Q([
  v({ attribute: !1 })
], G.prototype, "period", 2);
Q([
  v({ type: Boolean })
], G.prototype, "editing", 2);
Q([
  P()
], G.prototype, "_live", 2);
Q([
  P()
], G.prototype, "layout", 2);
Q([
  P()
], G.prototype, "_dragged", 2);
Q([
  Vt(".cards")
], G.prototype, "_cards", 2);
Q([
  P()
], G.prototype, "_picked", 2);
Q([
  P()
], G.prototype, "_month", 2);
G = Q([
  Z("em-overview")
], G);
var Pn = Object.defineProperty, On = Object.getOwnPropertyDescriptor, $e = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? On(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Pn(t, s, n), n;
};
let jn = 0;
const Ot = 40;
let ae = class extends W {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++jn}`;
  }
  _matches() {
    const e = this._query.toLowerCase().split(/\s+/).filter(Boolean);
    return Object.values(this.hass.states).filter((t) => /^(sensor|input_number|number)\./.test(t.entity_id) && (this._all || !this.units.length || this.units.includes(t.attributes.unit_of_measurement))).filter((t) => {
      const s = `${t.entity_id} ${t.attributes.friendly_name ?? ""}`.toLowerCase();
      return e.every((i) => s.includes(i));
    }).sort((t, s) => (t.attributes.friendly_name ?? t.entity_id).localeCompare(s.attributes.friendly_name ?? s.entity_id));
  }
  async _show() {
    var e;
    this._open = !0, this._query = "", this._index = 0, await this.updateComplete, (e = this.renderRoot.querySelector("input")) == null || e.focus();
  }
  _set(e) {
    this._open = !1, this.value = e, this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: e }, bubbles: !1 }));
  }
  _key(e, t) {
    const s = Math.min(t.length, Ot) - 1;
    if (e.key === "ArrowDown") this._index = Math.min(s, this._index + 1);
    else if (e.key === "ArrowUp") this._index = Math.max(0, this._index - 1);
    else if (e.key === "Enter" && t[this._index]) this._set(t[this._index].entity_id);
    else if (e.key === "Escape") this._open = !1;
    else return;
    e.preventDefault(), e.stopPropagation(), this.updateComplete.then(() => {
      var i;
      return (i = this.renderRoot.querySelector(".opt.on")) == null ? void 0 : i.scrollIntoView({ block: "nearest" });
    });
  }
  render() {
    const e = this.value ? this.hass.states[this.value] : void 0, t = (i) => `${i.state} ${i.attributes.unit_of_measurement ?? ""}`, s = this._open ? this._matches() : [];
    return h`<span class="label" id="${this._id}-l">${this.label}</span>
      <div class="box">
        ${this._open || !this.value ? h`<input role="combobox" aria-labelledby="${this._id}-l" aria-expanded=${this._open ? "true" : "false"} aria-controls="${this._id}-o" autocomplete="off" placeholder=${a("pick.search")} .value=${this._query}
              aria-activedescendant=${this._open && s.length ? `${this._id}-${this._index}` : ""}
              @focus=${() => {
      this._open || (this._open = !0, this._index = 0);
    }} @blur=${() => this._open = !1}
              @input=${(i) => {
      this._query = i.target.value, this._index = 0, this._open = !0;
    }}
              @keydown=${(i) => this._key(i, s)} />` : h`<button class="chosen" aria-labelledby="${this._id}-l ${this._id}-v" id="${this._id}-v" @click=${this._show}>
              <span>${(e == null ? void 0 : e.attributes.friendly_name) ?? this.value}</span>
              <span class="id ${e ? "" : "bad"}">${e ? `${this.value} · ${t(e)}` : a("set.missing", { id: this.value })}</span></button>`}
        ${this.value ? h`<button class="icon" title=${a("pick.clear")} aria-label=${a("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : p}
      </div>
      ${this._open ? h`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(i) => i.preventDefault()}>
        ${s.slice(0, Ot).map((i, n) => h`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${t(i)}</div></div>`)}
        ${s.length > Ot ? h`<div class="foot">${a("pick.more", { n: s.length - Ot })}</div>` : p}
        ${s.length ? p : h`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? h`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : p}
      </div>` : p}
      ${this.helper ? h`<div class="help">${this.helper}</div>` : p}`;
  }
};
ae.styles = [
  K,
  ge,
  U`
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
    `
];
$e([
  v({ attribute: !1 })
], ae.prototype, "hass", 2);
$e([
  v()
], ae.prototype, "label", 2);
$e([
  v()
], ae.prototype, "helper", 2);
$e([
  v({ attribute: !1 })
], ae.prototype, "value", 2);
$e([
  v({ attribute: !1 })
], ae.prototype, "units", 2);
$e([
  P()
], ae.prototype, "_open", 2);
$e([
  P()
], ae.prototype, "_query", 2);
$e([
  P()
], ae.prototype, "_index", 2);
$e([
  P()
], ae.prototype, "_all", 2);
ae = $e([
  Z("em-entity-picker")
], ae);
var Cn = Object.defineProperty, Dn = Object.getOwnPropertyDescriptor, Bt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Dn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Cn(t, s, n), n;
};
let rt = class extends W {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.label = "";
  }
  render() {
    return h`<button role="switch" aria-label=${this.label} aria-checked=${this.checked ? "true" : "false"} ?disabled=${this.disabled}
      @click=${(e) => {
      e.stopPropagation(), this.checked = !this.checked, this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: !0, composed: !0 }));
    }}></button>`;
  }
};
rt.styles = [
  K,
  U`
      :host { display: inline-flex; flex: none; }
      button {
        position: relative; width: 48px; height: 28px; border-radius: 14px; padding: 0; cursor: pointer;
        border: 2px solid var(--em-border-strong); background: var(--em-fill-strong); transition: all 0.15s ease;
      }
      button::after {
        content: ""; position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; border-radius: 50%;
        background: var(--secondary-text-color); transition: all 0.15s ease;
      }
      :host([checked]) button { background: color-mix(in srgb, var(--primary-color) 35%, transparent); border-color: var(--primary-color); }
      :host([checked]) button::after { left: 22px; top: 2px; width: 20px; height: 20px; background: var(--primary-color); }
      :host([disabled]) button { opacity: 0.4; cursor: default; }
    `
];
Bt([
  v({ type: Boolean, reflect: !0 })
], rt.prototype, "checked", 2);
Bt([
  v({ type: Boolean, reflect: !0 })
], rt.prototype, "disabled", 2);
Bt([
  v()
], rt.prototype, "label", 2);
rt = Bt([
  Z("em-toggle")
], rt);
var Tn = Object.defineProperty, Nn = Object.getOwnPropertyDescriptor, Ft = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Nn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Tn(t, s, n), n;
};
let at = class extends W {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(e, t) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: e, value: t } }));
  }
  _field(e) {
    if (e.show === !1) return p;
    const t = this.data[e.key], s = e.helper ? h`<span class="help">${e.helper}</span>` : p, i = (n) => n.target.value;
    switch (e.kind) {
      case "entity":
        return h`<em-entity-picker .hass=${this.hass} .label=${e.label} .helper=${e.helper ?? ""} .units=${e.units ?? []} .value=${t ?? null} @value-changed=${(n) => this._emit(e.key, n.detail.value)}></em-entity-picker>`;
      case "bool":
        return h`<div class="bool"><span>${e.label}${s}</span><em-toggle .label=${e.label} .checked=${!!t} @change=${(n) => this._emit(e.key, n.detail.checked)}></em-toggle></div>`;
      case "select":
        return h`<label>${e.label}<span class="in"><select @change=${(n) => this._emit(e.key, i(n) || null)}>
          ${e.options.map((n) => h`<option value=${n.value} .selected=${(t ?? "") === n.value}>${n.label}</option>`)}</select></span>${s}</label>`;
      case "number":
        return h`<label>${e.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${e.step ?? "any"} .value=${t ?? ""}
          @input=${(n) => {
          const r = i(n);
          this._emit(e.key, r === "" || Number.isNaN(Number(r)) ? null : Number(r));
        }} />${e.unit ? h`<span class="unit">${e.unit}</span>` : p}</span>${s}</label>`;
      case "icon":
        return h`<div class="field">${e.label}<div class="icons">${e.icons.map((n) => h`<button type="button" title=${n} aria-label=${n.replace("mdi:", "")} aria-pressed=${n === t ? "true" : "false"} @click=${() => this._emit(e.key, n)}><ha-icon .icon=${n}></ha-icon></button>`)}</div></div>`;
      case "time":
        return h`<label>${e.label}<span class="in"><input type="time" .value=${t ?? ""} @change=${(n) => {
          i(n) && this._emit(e.key, i(n));
        }} /></span>${s}</label>`;
      case "note":
        return h`<div class="field">${e.label}</div>`;
      default:
        return h`<label>${e.label}<span class="in"><input type="text" .value=${t ?? ""} @input=${(n) => this._emit(e.key, i(n))} /></span>${s}</label>`;
    }
  }
  render() {
    return this.fields.map((e) => this._field(e));
  }
};
at.styles = [
  K,
  ge,
  U`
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
      .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 4px; margin-top: 6px; }
      .icons button { height: 44px; border: 1px solid transparent; border-radius: 8px; background: none; color: inherit; cursor: pointer; --mdc-icon-size: 24px; }
      .icons button:hover { background: var(--em-fill); }
      .icons button[aria-pressed="true"] { color: var(--primary-text-color); background: var(--em-fill-primary); border-color: var(--primary-color); }
    `
];
Ft([
  v({ attribute: !1 })
], at.prototype, "hass", 2);
Ft([
  v({ attribute: !1 })
], at.prototype, "fields", 2);
Ft([
  v({ attribute: !1 })
], at.prototype, "data", 2);
at = Ft([
  Z("em-form")
], at);
var Wn = Object.defineProperty, Ln = Object.getOwnPropertyDescriptor, Ze = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ln(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Wn(t, s, n), n;
};
let we = class extends W {
  constructor() {
    super(...arguments), this.icon = "", this.heading = "", this.secondary = "", this.value = "", this.clickable = !1, this.variant = "";
  }
  render() {
    return h`<div class="row ${this.clickable ? "click" : ""}" @click=${this._click}>
      ${this.icon ? h`<div class="ic"><ha-icon .icon=${this.icon}></ha-icon></div>` : p}
      <div class="text">
        <div class="h">${this.heading}</div>
        ${this.secondary ? h`<div class="s">${this.secondary}</div>` : p}
      </div>
      ${this.value ? h`<div class="v">${this.value}</div>` : p}
      <slot></slot>
      ${this.clickable ? h`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : p}
    </div>`;
  }
  _click() {
    this.clickable && this.dispatchEvent(new CustomEvent("row-click", { bubbles: !0, composed: !0 }));
  }
};
we.styles = [
  K,
  U`
      :host { display: block; --row-icon: var(--secondary-text-color); }
      :host([variant="primary"]) { --row-icon: var(--primary-color); }
      :host([variant="danger"]) { --row-icon: var(--em-err); }
      :host([variant="warn"]) { --row-icon: var(--em-warn); }
      :host([variant="solar"]) { --row-icon: var(--em-solar); }
      .row { display: flex; align-items: center; gap: 16px; min-height: 56px; padding: 0 16px; box-sizing: border-box; }
      .row.click { cursor: pointer; }
      .row.click:hover { background: var(--em-fill); }
      .ic {
        width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center;
        background: var(--em-fill); color: var(--row-icon); --mdc-icon-size: 22px;
      }
      :host([variant="primary"]) .ic { background: var(--em-fill-primary); }
      .text { flex: 1; min-width: 0; padding: 8px 0; }
      .h { font-size: 15px; line-height: 1.3; }
      :host([variant="primary"]) .h { color: var(--primary-color); font-weight: 500; }
      :host([variant="danger"]) .h { color: var(--em-err-text); }
      .s { font-size: 13px; color: var(--secondary-text-color); line-height: 1.35; margin-top: 1px; }
      .v { font-size: 14px; color: var(--secondary-text-color); text-align: end; white-space: nowrap; font-variant-numeric: tabular-nums; }
      .chev { color: var(--secondary-text-color); --mdc-icon-size: 20px; flex: none; }
    `
];
Ze([
  v()
], we.prototype, "icon", 2);
Ze([
  v()
], we.prototype, "heading", 2);
Ze([
  v()
], we.prototype, "secondary", 2);
Ze([
  v()
], we.prototype, "value", 2);
Ze([
  v({ type: Boolean })
], we.prototype, "clickable", 2);
Ze([
  v({ reflect: !0 })
], we.prototype, "variant", 2);
we = Ze([
  Z("em-list-row")
], we);
var Un = Object.defineProperty, Hn = Object.getOwnPropertyDescriptor, ct = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Hn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Un(t, s, n), n;
};
let Oe = class extends W {
  constructor() {
    super(...arguments), this._error = "", this._tested = "", this._queue = Promise.resolve(), this._toggle = (e, t, s) => s ? [...e.filter((i) => i !== t), t] : e.filter((i) => i !== t);
  }
  async connectedCallback() {
    super.connectedCallback();
    try {
      this._me = await Ps(this.hass);
    } catch (e) {
      this._error = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  /** Show it at once and save one change after the other. */
  _save(e) {
    this._me = { ...this._me, ...e }, this._error = this._tested = "", this.dispatchEvent(new CustomEvent("saving")), this._queue = this._queue.then(async () => {
      try {
        await Li(this.hass, e), this.dispatchEvent(new CustomEvent("saved"));
      } catch (t) {
        this._error = (t == null ? void 0 : t.message) ?? String(t), this.dispatchEvent(new CustomEvent("failed")), this._me = await Ps(this.hass).catch(() => this._me);
      }
    });
  }
  _enable(e) {
    const t = this._me, s = t.targets.filter((i) => i.mine).map((i) => i.service);
    this._save(e && !t.services.length && s.length ? { enabled: e, services: s } : { enabled: e });
  }
  async _test() {
    this._tested = "", await this._queue;
    try {
      const { sent: e } = await Ui(this.hass);
      this._tested = a(e ? "me.test_ok" : "me.test_none");
    } catch (e) {
      this._tested = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  render() {
    var o;
    const e = this._me, t = this._error ? h`<div class="err" role="alert">${this._error}</div>` : p;
    if (!e) return t;
    const s = this.config.devices.filter((l) => l.advice), i = (o = this.hass.user) == null ? void 0 : o.is_admin, n = e.services.filter((l) => !e.targets.some((c) => c.service === l)).map((l) => ({ service: l, name: l.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " "), mine: !1 })), r = [...e.targets, ...n];
    return h`<section class="card pad">
      <div class="main"><h2>${a("me.title")}</h2><em-toggle .label=${a("me.title")} .checked=${e.enabled} @change=${(l) => this._enable(l.detail.checked)}></em-toggle></div>
      <p class="text">${a("me.text")}</p>
      ${t}
      ${s.length ? p : h`<div class="warn">${a(i ? "me.no_appliances_admin" : "me.no_appliances")}</div>`}
      ${e.enabled ? h`
        ${s.length ? h`<h3>${a("me.appliances")}</h3><div class="rows">${s.map((l) => h`<em-list-row .icon=${Me(l)} .heading=${l.name}>
          <em-toggle .label=${l.name} .checked=${!e.muted.includes(l.id)} @change=${(c) => this._save({ muted: this._toggle(e.muted, l.id, !c.detail.checked) })}></em-toggle></em-list-row>`)}</div>` : p}
        <h3>${a("me.phones")}</h3>
        ${r.length ? h`<div class="rows">${r.map((l) => h`<em-list-row .icon=${l.service.includes("mobile_app_") ? "mdi:cellphone" : "mdi:bell-outline"} .heading=${l.name} .secondary=${l.mine ? a("me.mine") : ""}>
          <em-toggle .label=${l.name} .checked=${e.services.includes(l.service)} @change=${(c) => this._save({ services: this._toggle(e.services, l.service, c.detail.checked) })}></em-toggle></em-list-row>`)}</div>
          ${e.services.length ? p : h`<div class="warn">${a("me.pick_phone")}</div>`}` : h`<div class="warn">${a("me.no_phone")}</div>`}
        <em-form class="hours" .hass=${this.hass} .data=${e} .fields=${[
      { key: "from", kind: "time", label: a("me.from") },
      { key: "until", kind: "time", label: a("me.until") }
    ]} @value-changed=${(l) => this._save({ [l.detail.key]: l.detail.value })}></em-form>
        <div><button class="outline" ?disabled=${!e.services.length} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${a("me.test")}</button></div>
        ${this._tested ? h`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : p}` : p}
    </section>`;
  }
};
Oe.styles = [
  K,
  ge,
  U`
      :host { display: block; max-width: 640px; margin: 0 auto; }
      .rows { margin: 0 -16px; }
      .text { font-size: 14px; line-height: 1.45; color: var(--secondary-text-color); margin: -8px 0 0; }
      .main { display: flex; align-items: center; gap: 16px; }
      .main h2 { flex: 1; }
      h3 { font-size: 14px; font-weight: 500; margin: 6px 0 -8px; color: var(--secondary-text-color); }
      .hours { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .warn { color: var(--em-warn-text); }
      .err { color: var(--em-err-text); }
    `
];
ct([
  v({ attribute: !1 })
], Oe.prototype, "hass", 2);
ct([
  v({ attribute: !1 })
], Oe.prototype, "config", 2);
ct([
  P()
], Oe.prototype, "_me", 2);
ct([
  P()
], Oe.prototype, "_error", 2);
ct([
  P()
], Oe.prototype, "_tested", 2);
Oe = ct([
  Z("em-notifications")
], Oe);
const Rs = (e) => new Set(e.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function Tt(e, t) {
  var r, o;
  const s = (o = (r = e.entities) == null ? void 0 : r[t]) == null ? void 0 : o.device_id;
  if (!s) return null;
  const i = Rs(t), n = Object.values(e.states).filter((l) => {
    var c, d;
    return l.entity_id !== t && ((d = (c = e.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : d.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = Rs(l.entity_id), d = [...c].filter((g) => i.has(g)).length;
    return { id: l.entity_id, score: d - (c.size - d) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const ns = (e, t) => {
  var s;
  return String(((s = e.states[t]) == null ? void 0 : s.attributes.friendly_name) ?? t);
}, Nt = (e) => e.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || e;
function Rn(e, t, s, i) {
  var d, g, u;
  const n = /* @__PURE__ */ new Set();
  for (const m of s.sources) for (const _ of [m.energy_entity, m.export_energy_entity]) _ && n.add(_);
  for (const m of s.devices) m.energy_entity && n.add(m.energy_entity);
  const r = [], o = (m) => ({ price: (m == null ? void 0 : m.number_energy_price) ?? null, price_entity: (m == null ? void 0 : m.entity_energy_price) ?? null }), l = (m) => {
    const _ = m.energy_entity ?? m.export_energy_entity;
    _ && !n.has(_) && (n.add(_), r.push(m));
  };
  for (const m of (e == null ? void 0 : e.energy_sources) ?? [])
    if (m.type === "grid") {
      const _ = m.flow_from ?? (m.stat_energy_from ? [m] : []), y = m.flow_to ?? (m.stat_energy_to ? [{ stat_energy_to: m.stat_energy_to, number_energy_price: m.number_energy_price_export, entity_energy_price: m.entity_energy_price_export }] : []), b = ((d = m.power) == null ? void 0 : d[0]) ?? m, $ = b.power_config ?? {}, S = $.stat_rate_from ? { power_entity: $.stat_rate_from, export_power_entity: $.stat_rate_to } : $.stat_rate_inverted ? { power_entity: $.stat_rate_inverted, power_inverted: !0 } : { power_entity: $.stat_rate ?? b.stat_rate ?? null }, A = Math.max(_.length, y.length);
      for (let j = 0; j < A; j++) {
        const H = ((g = _[j]) == null ? void 0 : g.stat_energy_from) ?? null, f = ((u = y[j]) == null ? void 0 : u.stat_energy_to) ?? null, M = o(y[j]), D = j === 0 ? S.power_entity ? S : { power_entity: H && A === 1 ? Tt(t, H) : null } : {};
        l({
          kind: "grid",
          name: A > 1 && H ? Nt(ns(t, H)) : i("grid"),
          energy_entity: H,
          export_energy_entity: f && !n.has(f) ? f : null,
          ...o(_[j]),
          export_price: M.price,
          export_price_entity: M.price_entity,
          ...D
        });
      }
    } else if (["solar", "gas", "water"].includes(m.type) && m.stat_energy_from) {
      const _ = e.energy_sources.filter((y) => y.type === m.type).length > 1;
      l({
        kind: m.type,
        name: _ ? Nt(ns(t, m.stat_energy_from)) : i(m.type),
        energy_entity: m.stat_energy_from,
        power_entity: m.stat_rate ?? (m.type === "solar" ? Tt(t, m.stat_energy_from) : null),
        ...m.type === "solar" ? {} : o(m)
      });
    }
  const c = [];
  for (const m of (e == null ? void 0 : e.device_consumption) ?? []) {
    if (!m.stat_consumption || n.has(m.stat_consumption)) continue;
    n.add(m.stat_consumption);
    const _ = m.name || Nt(ns(t, m.stat_consumption));
    c.push({ name: _, icon: Rt(_), energy_entity: m.stat_consumption, power_entity: m.stat_rate ?? Tt(t, m.stat_consumption) });
  }
  return { sources: r, devices: c };
}
function In(e, t) {
  const s = new Map(t.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (e == null ? void 0 : e.device_consumption) ?? []) {
    const r = s.get(n.stat_consumption), o = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    r && o && !r.parent_id && i.push({ ...r, parent_id: o.id });
  }
  return i;
}
var Vn = Object.defineProperty, Bn = Object.getOwnPropertyDescriptor, ke = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Bn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Vn(t, s, n), n;
};
let pe = class extends W {
  constructor() {
    super(...arguments), this.heading = "", this.saveLabel = "", this.busy = !1, this.canSave = !0, this.removable = !1, this.error = "", this._sure = !1;
  }
  firstUpdated() {
    this._dialog.showModal();
  }
  _fire(e) {
    this.dispatchEvent(new CustomEvent(e));
  }
  render() {
    return h`<dialog aria-label=${this.heading} @cancel=${(e) => {
      e.preventDefault(), this._fire("closed");
    }}>
      <h2>${this.heading}</h2>
      <div class="body"><slot></slot>${this.error ? h`<div class="err" role="alert">${this.error}</div>` : p}</div>
      <div class="actions">
        ${this.removable ? h`<button class="text danger" ?disabled=${this.busy} @click=${() => this._sure ? this._fire("remove") : this._sure = !0}>${a(this._sure ? "delete_sure" : "delete")}</button>` : p}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${a("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || a("save")}</button>
      </div>
    </dialog>`;
  }
};
pe.styles = [
  K,
  ge,
  U`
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
    `
];
ke([
  v()
], pe.prototype, "heading", 2);
ke([
  v()
], pe.prototype, "saveLabel", 2);
ke([
  v({ type: Boolean })
], pe.prototype, "busy", 2);
ke([
  v({ type: Boolean })
], pe.prototype, "canSave", 2);
ke([
  v({ type: Boolean })
], pe.prototype, "removable", 2);
ke([
  v()
], pe.prototype, "error", 2);
ke([
  P()
], pe.prototype, "_sure", 2);
ke([
  Vt("dialog")
], pe.prototype, "_dialog", 2);
pe = ke([
  Z("em-dialog")
], pe);
var Fn = Object.defineProperty, qn = Object.getOwnPropertyDescriptor, Ee = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? qn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Fn(t, s, n), n;
};
const Wt = ["W", "kW", "MW", "mW"], oi = ["kWh", "Wh", "MWh", "GJ", "MJ"], Gn = ["m³", "L", "ft³", "CCF", "gal", ...oi], Zn = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...Wt];
let ue = class extends W {
  constructor() {
    super(...arguments), this.noStats = [], this._edit = null, this._busy = !1, this._error = "", this._import = null, this._fromSolarMind = (e) => {
      var t;
      return ((t = Object.entries(this.hass.entities ?? {}).find(([, s]) => s.platform === "solarmind" && s.translation_key === e)) == null ? void 0 : t[0]) ?? null;
    }, this._pending = {};
  }
  /** Run a change; the answer is the new configuration. */
  async _run(e) {
    this._busy = !0, this._error = "", this.dispatchEvent(new CustomEvent("saving"));
    try {
      const t = await e;
      return this.config = t, this.dispatchEvent(new CustomEvent("saved", { detail: t })), !0;
    } catch (t) {
      return this._error = (t == null ? void 0 : t.message) ?? String(t), this.dispatchEvent(new CustomEvent("failed")), !1;
    } finally {
      this._busy = !1;
    }
  }
  // ---- add and change ----
  add(e, t = {}) {
    this._error = "";
    const s = { ...this.config.defaults[e], ...t };
    e === "phases" && (s.name = `L${this.config.phases.length + 1}`), this._edit = { collection: e, data: s };
  }
  _fields() {
    const { collection: e, data: t } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (g, u, m) => ({ key: g, kind: "entity", label: u, helper: m, units: oi }), n = (g, u, m) => ({ key: g, kind: "entity", label: u, helper: m, units: Wt });
    if (e === "devices") {
      const g = this.config.devices.filter((u) => u.id !== t.id && u.parent_id !== t.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: t.icon && !ss.includes(t.icon) ? [t.icon, ...ss] : ss },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: g.length > 0, options: [{ value: "", label: a("f.none") }, ...g.map((u) => ({ value: u.id, label: u.name }))] },
        { key: "advice", kind: "bool", label: a("f.advice"), helper: a("f.advice.help"), show: !!t.power_entity },
        { key: "advice_power_w", kind: "number", label: a("f.advice_power_w"), helper: a("f.advice_power_w.help"), unit: "W", step: 50, show: !!t.power_entity && t.advice },
        { key: "advice_every_days", kind: "number", label: a("f.advice_every_days"), helper: a("f.advice_every_days.help"), step: 1, show: !!t.power_entity && t.advice }
      ];
    }
    if (e === "phases")
      return [
        s,
        n("power_entity", a("f.power_entity")),
        { key: "current_entity", kind: "entity", label: a("f.current_entity"), units: ["A", "mA"] },
        { key: "voltage_entity", kind: "entity", label: a("f.voltage_entity"), units: ["V", "mV", "kV"] },
        i("energy_entity", a("f.energy_entity"), a("f.energy_or_power"))
      ];
    const r = t.kind, o = r === "grid", l = o || r === "solar", c = (g, u) => ({ key: g, kind: "number", label: u, unit: it(), show: !(g === "price" && r === "solar") && (g === "price" || o) }), d = (g, u, m) => ({ key: g, kind: "entity", label: u, helper: m, units: this._priceUnits(), show: !(g === "price_entity" && r === "solar") && (g === "price_entity" || o) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((g) => ({ value: g, label: a(`kind.${g}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), o ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: Zn },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: o && !!t.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: o },
      l ? i("energy_entity", a(o ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: Gn },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: o },
      c("price", a("f.price", { unit: l ? "kWh" : "m³" })),
      d("price_entity", a("f.price_entity"), a("f.price_entity.help")),
      c("export_price", a("f.export_price")),
      d("export_price_entity", a("f.export_price_entity"))
    ];
  }
  _priceUnits() {
    const e = new Set(Object.values(this.hass.states).map((t) => t.attributes.unit_of_measurement).filter((t) => typeof t == "string" && /\/(kWh|MWh|m³|L)$/.test(t)));
    return e.size ? [...e] : [];
  }
  /** Fill in what follows from the sensor: name, icon, and the power sensor that belongs to a meter. */
  _change(e, t) {
    var r;
    const { collection: s, data: i } = this._edit, n = { ...i, [e]: t };
    if (t && (e === "power_entity" || e === "energy_entity") && s !== "phases") {
      const o = (r = this.hass.states[t]) == null ? void 0 : r.attributes.friendly_name;
      !n.name && o && (n.name = Nt(o)), e === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = Tt(this.hass, t));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === Rt(i.name)) && (n.icon = Rt(n.name)), this._edit = { collection: s, data: n };
  }
  get _canSave() {
    var i;
    const { collection: e, data: t } = this._edit;
    return Object.entries(t).some(([n, r]) => n.endsWith("_entity") && !n.includes("price") && r) && (e === "sources" || !!((i = t.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: e, data: t } = this._edit, s = { ...t };
    e === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(Ke(this.hass, e, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: e, data: t } = this._edit;
    await this._run(Ti(this.hass, e, t.id)) && (this._edit = null);
  }
  _move(e, t, s) {
    const i = this.config[e].map((n) => n.id);
    [i[t], i[t + s]] = [i[t + s], i[t]], this._run(Ni(this.hass, e, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let e = null;
    try {
      e = await Ri(this.hass);
    } catch {
    }
    this._import = { prefs: e, found: Rn(e, this.hass, this.config, (t) => a(`kind.${t}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: e, found: t, off: s } = this._import, i = t.sources.filter((r, o) => !s.has(`s${o}`)), n = t.devices.filter((r, o) => !s.has(`d${o}`));
    if (!(i.length && !await this._run(Ke(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(Ke(this.hass, "devices", n))) return;
        const r = In(e, this.config.devices);
        if (r.length && !await this._run(Ke(this.hass, "devices", r))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: e, off: t, prefs: s } = this._import, i = e.sources.length + e.devices.length, n = (o) => {
      const l = new Set(t);
      l.delete(o) || l.add(o), this._import = { ...this._import, off: l };
    }, r = (o, l, c) => h`<label class="pick"><input type="checkbox" .checked=${!t.has(o)} @change=${() => n(o)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? p : h`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return h`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > t.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${e.sources.length ? h`<h3>${a("set.sources")}</h3>${e.sources.map((o, l) => r(`s${l}`, bt[o.kind], o))}` : p}
      ${e.devices.length ? h`<h3>${a("set.devices")}</h3>${e.devices.map((o, l) => r(`d${l}`, Me(o), o))}` : p}
    </em-dialog>`;
  }
  // ---- lists ----
  _summary(e) {
    const t = Object.entries(e).filter(([l, c]) => l.endsWith("_entity") && c).map(([, l]) => l);
    if (!t.length) return { text: a("set.unlinked"), warn: !0 };
    const s = [e.energy_entity, "export_energy_entity" in e ? e.export_energy_entity : null], i = t.find((l) => !this.hass.states[l] && !l.includes(":"));
    if (i) return { text: a("set.missing", { id: i }), warn: !0 };
    const n = this.noStats.find((l) => s.includes(l) || !e.energy_entity && l === e.power_entity);
    if (n) return { text: a("set.no_stats", { id: n }), warn: !0 };
    const r = e.power_entity ?? ("current_entity" in e ? e.current_entity : null) ?? e.energy_entity ?? t[0], o = this.hass.states[r];
    return { text: o ? `${o.attributes.friendly_name ?? r}: ${o.state} ${o.attributes.unit_of_measurement ?? ""}` : r, warn: !1 };
  }
  _list(e, t, s) {
    const i = this.config[e];
    return h`<section class="card pad">
      <h2>${a(`set.${e}`)}</h2>
      <p class="text">${a(`set.${e}_text`)}</p>
      ${i.length ? h`<div class="rows">${i.map((n, r) => {
      var c;
      const o = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((d) => d.id === n.parent_id)) == null ? void 0 : c.name : null;
      return h`<em-list-row .icon=${t(n)} .heading=${n.name} .secondary=${l ? `${o.text} (${a("dev.behind", { name: l })})` : o.text} .variant=${o.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: e, data: { ...n } };
      }}>
          <span class="move" @click=${(d) => d.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${r === 0 || this._busy} @click=${() => this._move(e, r, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${r === i.length - 1 || this._busy} @click=${() => this._move(e, r, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : p}
      <div><button class="outline" @click=${() => this.add(e)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  // ---- prices ----
  /** What a meter costs per kWh or m³, in words. */
  _priceText(e) {
    var o;
    const t = (l, c) => {
      var g;
      if (!c) return l;
      const d = ot(this.hass.states, c);
      return d === null ? null : d * ei((g = this.hass.states[c]) == null ? void 0 : g.attributes.unit_of_measurement);
    };
    if (e.price === null && !e.price_entity) return { text: a("set.no_price"), warn: !1 };
    const s = t(e.price, e.price_entity);
    if (s === null) return { text: a("set.price_waiting"), warn: !0 };
    const i = e.kind !== "grid" && !/Wh$/.test(((o = this.hass.states[e.energy_entity ?? ""]) == null ? void 0 : o.attributes.unit_of_measurement) ?? ""), n = e.kind === "grid" ? t(e.export_price, e.export_price_entity) : null, r = a(e.price_entity ? "set.price_sensor" : "set.price_from", { v: Os(s), unit: i ? "m³" : "kWh" });
    return { text: n === null ? r : `${r}; ${a("set.price_export", { v: Os(n) })}`, warn: !1 };
  }
  _prices() {
    const e = this.config.sources.filter((i) => i.kind !== "solar"), t = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") }, s = t.price_entity ? e.filter((i) => i.kind === "grid" && i.price_entity !== t.price_entity) : [];
    return h`<section class="card pad">
        <h2>${a("set.prices")}</h2>
        <p class="text">${a("set.prices_text")}</p>
        ${e.length ? h`<div class="rows">${e.map((i) => {
      const n = this._priceText(i);
      return h`<em-list-row .icon=${i.icon || bt[i.kind]} .heading=${i.name} .secondary=${n.text} .variant=${n.warn ? "warn" : ""} clickable
            @row-click=${() => {
        this._error = "", this._edit = { collection: "sources", data: { ...i } };
      }}></em-list-row>`;
    })}</div>` : p}
        ${s.length ? h`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(Ke(this.hass, "sources", s.map((i) => ({ id: i.id, ...t }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.solarmind")}</button></div>` : p}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
      { key: "capacity_price_kw_year", kind: "number", label: a("f.capacity"), helper: a("f.capacity.help"), unit: it(), step: 0.01 }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  // ---- smart notifications ----
  _advice() {
    const e = this.config.settings, t = this.config.devices.filter((i) => i.power_entity && (i.advice || /dishwasher|washing-machine|tumble-dryer/.test(Me(i)))), s = this._fromSolarMind("surplus");
    return h`<section class="card pad">
        <h2>${a("set.advice")}</h2>
        <p class="text">${a("set.advice_text")}</p>
        ${t.length ? h`<div class="rows">${t.map((i) => h`<em-list-row .icon=${Me(i)} .heading=${i.name} clickable
            .secondary=${i.advice ? a("set.advice_on", { w: tt((i.advice_power_w ?? 2e3) * (e.advice_solar_pct ?? 80) / 100) }) : a("set.advice_off")}
            @row-click=${() => {
      this._error = "", this._edit = { collection: "devices", data: { ...i } };
    }}>
            <em-toggle .label="${a("set.advice")}: ${i.name}" .checked=${i.advice} .disabled=${this._busy} @click=${(n) => n.stopPropagation()}
              @change=${(n) => this._run(Ke(this.hass, "devices", [{ id: i.id, advice: n.detail.checked }]))}></em-toggle></em-list-row>`)}</div>` : h`<div class="muted" style="font-size:14px">${a("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "surplus_entity", kind: "entity", label: a("f.surplus"), helper: a("f.surplus.help"), units: Wt }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
        ${s && e.surplus_entity !== s ? h`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", s)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.surplus_solarmind")}</button></div>` : p}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "advice_solar_pct", kind: "number", label: a("f.advice_solar_pct"), unit: "%", step: 5 },
      { key: "advice_price", kind: "number", label: a("f.advice_price"), helper: a("f.advice_price.help"), unit: it(), step: 0.01 },
      { key: "advice_peak", kind: "bool", label: a("f.advice_peak") }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  _general() {
    const e = this.config.settings;
    return h`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...e, _min: e.peak_min_w / 1e3 }} .fields=${[
      { key: "default_range", kind: "select", label: a("f.default_range"), helper: a("f.default_range.help"), options: [{ value: "day", label: a("range.day") }, { value: "month", label: a("range.month") }] },
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: Wt },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(t) => this._setting(t.detail.key, t.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var r;
    const e = ((r = this.live) == null ? void 0 : r.month) ?? this.config.live.month, [t, s] = e.split("-").map(Number), i = Array.from({ length: 11 }, (o, l) => new Date(Date.UTC(t, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), n = (this.live ?? this.config.live).months;
    return h`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((o) => h`<label>${(/* @__PURE__ */ new Date(`${o}-15T12:00:00Z`)).toLocaleDateString(st(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[o] ? String(n[o].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(Wi(this.hass, o, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(e, t) {
    Object.assign(this._pending, e === "_min" ? { peak_min_w: Math.round((t ?? 0) * 1e3) } : { [e]: t }), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      const s = this._pending;
      this._pending = {}, this._run(Ks(this.hass, s));
    }, 600);
  }
  render() {
    const e = this._edit, t = e && !e.data.id, s = (e == null ? void 0 : e.collection) === "sources" ? "source" : (e == null ? void 0 : e.collection) === "phases" ? "phase" : "device";
    return h`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || bt[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", Me, a("set.add_device"))}
          ${this._prices()}
          ${this._advice()}
          ${this._peaks()}
        </div>
      </div>
      ${e ? h`<em-dialog .heading=${t ? a(`set.new_${s}`) : e.data.name || a("set.edit")} .saveLabel=${t ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!t}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${e.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : p}
      ${this._import ? this._importDialog() : p}`;
  }
};
ue.styles = [
  K,
  ge,
  U`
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
    `
];
Ee([
  v({ attribute: !1 })
], ue.prototype, "hass", 2);
Ee([
  v({ attribute: !1 })
], ue.prototype, "config", 2);
Ee([
  v({ attribute: !1 })
], ue.prototype, "live", 2);
Ee([
  v({ attribute: !1 })
], ue.prototype, "noStats", 2);
Ee([
  P()
], ue.prototype, "_edit", 2);
Ee([
  P()
], ue.prototype, "_busy", 2);
Ee([
  P()
], ue.prototype, "_error", 2);
Ee([
  P()
], ue.prototype, "_import", 2);
ue = Ee([
  Z("em-settings")
], ue);
var Kn = Object.defineProperty, Yn = Object.getOwnPropertyDescriptor, J = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Yn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Kn(t, s, n), n;
};
const Jn = 6e4;
let V = class extends W {
  constructor() {
    super(...arguments), this.narrow = !1, this._model = null, this._tab = "overview", this._save = "", this._editing = !1, this._error = "", this._statsError = "", this._noStats = [], this._started = !1, this._load = 0, this._wantHistory = !1, this._period = { view: "day", at: null }, this._shown = { view: "day", at: null, model: null, empty: !1 }, this._opened = !1, this._read = /* @__PURE__ */ new Map(), this._visible = () => {
      document.hidden || this._refresh();
    };
  }
  updated() {
    this.hass && !this._started && this.isConnected && this._start();
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("visibilitychange", this._visible), this.requestUpdate();
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this._visible), (e = this._unsub) == null || e.call(this), this._unsub = void 0, window.clearInterval(this._timer), this._started = !1;
  }
  async _start() {
    this._started = !0, Fi(this.hass.language), Ii(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, Jn);
    try {
      this._setConfig(await Di(this.hass));
      const e = await Hi(this.hass, (t) => this._live = t);
      this.isConnected ? this._unsub = e : e();
    } catch (e) {
      this._error = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  _setConfig(e) {
    this._error = "", this._config = e, this._live = e.live, this._read.clear(), this._opened ? this._go(this._period) : this._open(), this._refresh();
  }
  /** A year of days is a lot to read, so only once someone looks at a month, and then once: it no longer changes. */
  _earlier(e, t, s) {
    var o;
    if (!this._wantHistory) return Promise.resolve({});
    const { from: i, to: n } = Ts(t, s), r = `${i} ${e.join()}`;
    if (((o = this._history) == null ? void 0 : o.key) !== r) {
      const l = Ye(this.hass, e, new Date(i), "day", new Date(n)).catch(() => (this._history = void 0, {}));
      this._history = { key: r, stats: l };
    }
    return this._history.stats;
  }
  /** What the panel opens on. */
  _open() {
    this._opened = !0, this._go({ view: this._config.settings.default_range === "month" ? "month" : "day", at: null });
  }
  /** Show another day or month. What is on the screen stays there until the new one has been read. */
  async _go(e) {
    if (this._period = e, e.view === "month" && !this._wantHistory && (this._wantHistory = !0, this._model && this._refresh()), e.at === null) {
      this._shown = { ...e, model: null, empty: !1 };
      return;
    }
    try {
      const t = await this._readPast(e.view, e.at);
      this._period === e && (this._shown = { ...e, ...t });
    } catch (t) {
      if (this._period !== e) return;
      this._statsError = (t == null ? void 0 : t.message) ?? String(t), this._period = { view: this._shown.view, at: this._shown.at };
    }
  }
  /** A day or month in the past, worked out as if it were its last moment. */
  async _readPast(e, t) {
    const s = this._config, i = `${e} ${t}`, n = this._read.get(i);
    if (n) return n;
    const r = Cs(s), o = this.hass.config.time_zone, l = hs(e, t, o), c = l - 1, d = Ds(c, o), g = e === "month" ? Ts(c, o).from : d.daily, [u, m] = await Promise.all([
      Ye(this.hass, r, new Date(d.hourly), "hour", new Date(l)),
      Ye(this.hass, r, new Date(g), "day", new Date(l))
    ]), _ = new Set(s.sources.flatMap(($) => [$.price_entity, $.export_price_entity])), y = !r.some(($) => {
      var S;
      return !_.has($) && ((S = (e === "day" ? u : m)[$]) == null ? void 0 : S.some((A) => A.start >= t));
    }), b = { model: this._build(s, { fine: {}, hourly: u, daily: m }, c), empty: y };
    return this._config === s && this._read.set(i, b), b;
  }
  _build(e, t, s) {
    const i = this.hass.config.time_zone, n = new Date(s).toLocaleDateString(st(), { month: "long", timeZone: i });
    return Ki(e, t, s, i, n, (r) => ot(this.hass.states, r), (r) => {
      var o;
      return ei((o = this.hass.states[r]) == null ? void 0 : o.attributes.unit_of_measurement);
    });
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const e = this._config;
    if (!e) return;
    const t = ++this._load, s = Cs(e), i = this.hass.config.time_zone, n = Date.now(), r = Ds(n, i);
    try {
      const [o, l, c, d] = await Promise.all([
        Ye(this.hass, s, new Date(r.fine), "5minute"),
        Ye(this.hass, s, new Date(r.hourly), "hour"),
        Ye(this.hass, s, new Date(r.daily), "day"),
        this._earlier(s, n, i)
      ]);
      if (t !== this._load) return;
      const g = Object.fromEntries(s.map((u) => [u, [...d[u] ?? [], ...c[u] ?? []]]));
      this._model = this._build(e, { fine: o, hourly: l, daily: g }, n), this._noStats = s.filter((u) => !o[u] && !l[u] && !c[u]), this._statsError = "";
    } catch (o) {
      t === this._load && (this._statsError = (o == null ? void 0 : o.message) ?? String(o));
    }
  }
  _flash(e) {
    this._save = e, window.clearTimeout(this._saveTimer), e !== "saving" && (this._saveTimer = window.setTimeout(() => this._save = "", e === "saved" ? 2500 : 6e3));
  }
  async _saveLayout() {
    this._flash("saving");
    try {
      this._setConfig(await Ks(this.hass, this._overview.layout)), this._editing = !1, this._open(), this._flash("saved");
    } catch (e) {
      this._error = (e == null ? void 0 : e.message) ?? String(e), this._flash("error");
    }
  }
  async _setup(e) {
    var t, s;
    this._tab = "settings", await this.updateComplete, e === "import" ? (t = this._settings) == null || t.openImport() : (s = this._settings) == null || s.add("sources");
  }
  _empty() {
    var t;
    const e = (t = this.hass.user) == null ? void 0 : t.is_admin;
    return h`<div class="card empty"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2>${a("empty.title")}</h2>
      <div class="muted">${a(e ? "empty.text" : "empty.user")}</div>
      ${e ? h`<div class="actions"><button class="filled" @click=${() => this._setup("import")}>${a("empty.import")}</button>
        <button class="outline" @click=${() => this._setup("manual")}>${a("empty.manual")}</button></div>` : p}</div>`;
  }
  render() {
    var i, n;
    const e = this._config, t = (n = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : n.is_admin, s = e && !e.sources.length && !e.devices.length && !e.phases.length;
    return h`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? h`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : p}
        <h1>EnergyMind</h1>
        ${this._save ? h`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon><span class="word">${a(`save.${this._save}`)}</span></span>` : p}
        ${this._editing ? h`<button class="text" @click=${() => this._editing = !1}>${a("cancel")}</button><button class="filled" ?disabled=${this._save === "saving"} @click=${this._saveLayout}>${a("save")}</button>` : t && e && !s && this._tab === "overview" ? h`<button class="icon" aria-label=${a("edit.start")} title=${a("edit.start")} @click=${() => this._editing = !0}><ha-icon icon="mdi:pencil"></ha-icon></button>` : p}
      </div>
      ${h`<nav>${["overview", "notifications", ...t ? ["settings"] : []].map((r) => h`<button ?disabled=${this._editing} aria-current=${this._tab === r ? "page" : "false"} @click=${() => this._tab = r}>${a(`tab.${r}`)}</button>`)}</nav>`}</div>
      <main>
        ${e && e.version !== "0.9.0" ? h`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : p}
        ${this._error || this._statsError ? h`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : p}
        ${this._tab === "overview" && this._shown.at !== null && this._shown.empty ? h`<div class="note" role="status"><span>${a(this._shown.view === "day" ? "period.empty_day" : "period.empty_month")}</span></div>` : p}
        ${e ? this._tab === "settings" && t ? h`<em-settings .hass=${this.hass} .config=${e} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(r) => {
      this._flash("saved"), this._setConfig(r.detail);
    }}></em-settings>` : this._tab === "notifications" ? h`<em-notifications .hass=${this.hass} .config=${e}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${() => this._flash("saved")}></em-notifications>` : s ? this._empty() : h`<em-overview .hass=${this.hass} .config=${e} .live=${this._live} .present=${this._model} .model=${this._shown.at === null ? this._model : this._shown.model}
              .shown=${this._shown} .period=${this._period} .editing=${this._editing} @period=${(r) => this._go(r.detail)}></em-overview>` : p}
      </main>`;
  }
};
V.styles = [
  K,
  ge,
  U`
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
    `
];
J([
  v({ attribute: !1 })
], V.prototype, "hass", 2);
J([
  v({ type: Boolean })
], V.prototype, "narrow", 2);
J([
  P()
], V.prototype, "_config", 2);
J([
  P()
], V.prototype, "_live", 2);
J([
  P()
], V.prototype, "_model", 2);
J([
  P()
], V.prototype, "_tab", 2);
J([
  P()
], V.prototype, "_save", 2);
J([
  P()
], V.prototype, "_editing", 2);
J([
  P()
], V.prototype, "_error", 2);
J([
  P()
], V.prototype, "_statsError", 2);
J([
  P()
], V.prototype, "_noStats", 2);
J([
  Vt("em-overview")
], V.prototype, "_overview", 2);
J([
  Vt("em-settings")
], V.prototype, "_settings", 2);
J([
  P()
], V.prototype, "_period", 2);
J([
  P()
], V.prototype, "_shown", 2);
V = J([
  Z("energymind-panel")
], V);
export {
  V as EnergyMindPanel
};
