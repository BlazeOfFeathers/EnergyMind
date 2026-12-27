/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Et = globalThis, ts = Et.ShadowRoot && (Et.ShadyCSS === void 0 || Et.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ss = Symbol(), ms = /* @__PURE__ */ new WeakMap();
let Ns = class {
  constructor(t, s, i) {
    if (this._$cssResult$ = !0, i !== ss) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (ts && t === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (t = ms.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && ms.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const oi = (e) => new Ns(typeof e == "string" ? e : e + "", void 0, ss), H = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((i, n, o) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + e[o + 1], e[0]);
  return new Ns(s, e, ss);
}, ri = (e, t) => {
  if (ts) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const i = document.createElement("style"), n = Et.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, e.appendChild(i);
  }
}, gs = ts ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const i of t.cssRules) s += i.cssText;
  return oi(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ai, defineProperty: li, getOwnPropertyDescriptor: ci, getOwnPropertyNames: di, getOwnPropertySymbols: hi, getPrototypeOf: pi } = Object, Ae = globalThis, fs = Ae.trustedTypes, ui = fs ? fs.emptyScript : "", Vt = Ae.reactiveElementPolyfillSupport, ht = (e, t) => e, Ot = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ui : null;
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
} }, is = (e, t) => !ai(e, t), vs = { attribute: !0, type: String, converter: Ot, reflect: !1, useDefault: !1, hasChanged: is };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Ae.litPropertyMetadata ?? (Ae.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ke = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = vs) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, s);
      n !== void 0 && li(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, s, i) {
    const { get: n, set: o } = ci(this.prototype, t) ?? { get() {
      return this[s];
    }, set(r) {
      this[s] = r;
    } };
    return { get: n, set(r) {
      const l = n == null ? void 0 : n.call(this);
      o == null || o.call(this, r), this.requestUpdate(t, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? vs;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ht("elementProperties"))) return;
    const t = pi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ht("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ht("properties"))) {
      const s = this.properties, i = [...di(s), ...hi(s)];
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
      for (const n of i) s.unshift(gs(n));
    } else t !== void 0 && s.push(gs(t));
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
    return ri(t, this.constructor.elementStyles), t;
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
    var o;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const r = (((o = i.converter) == null ? void 0 : o.toAttribute) !== void 0 ? i.converter : Ot).toAttribute(s, i.type);
      this._$Em = t, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var o, r;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((o = l.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? l.converter : Ot;
      this._$Em = n;
      const p = c.fromAttribute(s, l.type);
      this[n] = p ?? ((r = this._$Ej) == null ? void 0 : r.get(n)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(t, s, i, n = !1, o) {
    var r;
    if (t !== void 0) {
      const l = this.constructor;
      if (n === !1 && (o = this[t]), i ?? (i = l.getPropertyOptions(t)), !((i.hasChanged ?? is)(o, s) || i.useDefault && i.reflect && o === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(l._$Eu(t, i)))) return;
      this.C(t, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, s, { useDefault: i, reflect: n, wrapped: o }, r) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? s ?? this[t]), o !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (s = void 0), this._$AL.set(t, s)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [o, r] of this._$Ep) this[o] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, r] of n) {
        const { wrapped: l } = r, c = this[o];
        l !== !0 || this._$AL.has(o) || c === void 0 || this.C(o, void 0, r, c);
      }
    }
    let t = !1;
    const s = this._$AL;
    try {
      t = this.shouldUpdate(s), t ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((n) => {
        var o;
        return (o = n.hostUpdate) == null ? void 0 : o.call(n);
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
Ke.elementStyles = [], Ke.shadowRootOptions = { mode: "open" }, Ke[ht("elementProperties")] = /* @__PURE__ */ new Map(), Ke[ht("finalized")] = /* @__PURE__ */ new Map(), Vt == null || Vt({ ReactiveElement: Ke }), (Ae.reactiveElementVersions ?? (Ae.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pt = globalThis, _s = (e) => e, Pt = pt.trustedTypes, ys = Pt ? Pt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Ws = "$lit$", xe = `lit$${Math.random().toFixed(9).slice(2)}$`, Ls = "?" + xe, mi = `<${Ls}>`, We = document, gt = () => We.createComment(""), ft = (e) => e === null || typeof e != "object" && typeof e != "function", ns = Array.isArray, gi = (e) => ns(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Bt = `[ 	
\f\r]`, lt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, bs = /-->/g, $s = />/g, Ce = RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ws = /'/g, xs = /"/g, Us = /^(?:script|style|textarea|title)$/i, Rs = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), d = Rs(1), es = Rs(2), Le = Symbol.for("lit-noChange"), g = Symbol.for("lit-nothing"), ks = /* @__PURE__ */ new WeakMap(), Te = We.createTreeWalker(We, 129);
function Hs(e, t) {
  if (!ns(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ys !== void 0 ? ys.createHTML(t) : t;
}
const fi = (e, t) => {
  const s = e.length - 1, i = [];
  let n, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = lt;
  for (let l = 0; l < s; l++) {
    const c = e[l];
    let p, f, u = -1, h = 0;
    for (; h < c.length && (r.lastIndex = h, f = r.exec(c), f !== null); ) h = r.lastIndex, r === lt ? f[1] === "!--" ? r = bs : f[1] !== void 0 ? r = $s : f[2] !== void 0 ? (Us.test(f[2]) && (n = RegExp("</" + f[2], "g")), r = Ce) : f[3] !== void 0 && (r = Ce) : r === Ce ? f[0] === ">" ? (r = n ?? lt, u = -1) : f[1] === void 0 ? u = -2 : (u = r.lastIndex - f[2].length, p = f[1], r = f[3] === void 0 ? Ce : f[3] === '"' ? xs : ws) : r === xs || r === ws ? r = Ce : r === bs || r === $s ? r = lt : (r = Ce, n = void 0);
    const y = r === Ce && e[l + 1].startsWith("/>") ? " " : "";
    o += r === lt ? c + mi : u >= 0 ? (i.push(p), c.slice(0, u) + Ws + c.slice(u) + xe + y) : c + xe + (u === -2 ? l : y);
  }
  return [Hs(e, o + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class vt {
  constructor({ strings: t, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let o = 0, r = 0;
    const l = t.length - 1, c = this.parts, [p, f] = fi(t, s);
    if (this.el = vt.createElement(p, i), Te.currentNode = this.el.content, s === 2 || s === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (n = Te.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const u of n.getAttributeNames()) if (u.endsWith(Ws)) {
          const h = f[r++], y = n.getAttribute(u).split(xe), v = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: o, name: v[2], strings: y, ctor: v[1] === "." ? _i : v[1] === "?" ? yi : v[1] === "@" ? bi : Nt }), n.removeAttribute(u);
        } else u.startsWith(xe) && (c.push({ type: 6, index: o }), n.removeAttribute(u));
        if (Us.test(n.tagName)) {
          const u = n.textContent.split(xe), h = u.length - 1;
          if (h > 0) {
            n.textContent = Pt ? Pt.emptyScript : "";
            for (let y = 0; y < h; y++) n.append(u[y], gt()), Te.nextNode(), c.push({ type: 2, index: ++o });
            n.append(u[h], gt());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Ls) c.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = n.data.indexOf(xe, u + 1)) !== -1; ) c.push({ type: 7, index: o }), u += xe.length - 1;
      }
      o++;
    }
  }
  static createElement(t, s) {
    const i = We.createElement("template");
    return i.innerHTML = t, i;
  }
}
function et(e, t, s = e, i) {
  var r, l;
  if (t === Le) return t;
  let n = i !== void 0 ? (r = s._$Co) == null ? void 0 : r[i] : s._$Cl;
  const o = ft(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== o && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), o === void 0 ? n = void 0 : (n = new o(e), n._$AT(e, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (t = et(e, n._$AS(e, t.values), n, i)), t;
}
class vi {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? We).importNode(s, !0);
    Te.currentNode = n;
    let o = Te.nextNode(), r = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let p;
        c.type === 2 ? p = new ot(o, o.nextSibling, this, t) : c.type === 1 ? p = new c.ctor(o, c.name, c.strings, this, t) : c.type === 6 && (p = new $i(o, this, t)), this._$AV.push(p), c = i[++l];
      }
      r !== (c == null ? void 0 : c.index) && (o = Te.nextNode(), r++);
    }
    return Te.currentNode = We, n;
  }
  p(t) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, s), s += i.strings.length - 2) : i._$AI(t[s])), s++;
  }
}
class ot {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, s, i, n) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    t = et(this, t, s), ft(t) ? t === g || t == null || t === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : t !== this._$AH && t !== Le && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : gi(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== g && ft(this._$AH) ? this._$AA.nextSibling.data = t : this.T(We.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var o;
    const { values: s, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = vt.createElement(Hs(i.h, i.h[0]), this.options)), i);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === n) this._$AH.p(s);
    else {
      const r = new vi(n, this), l = r.u(this.options);
      r.p(s), this.T(l), this._$AH = r;
    }
  }
  _$AC(t) {
    let s = ks.get(t.strings);
    return s === void 0 && ks.set(t.strings, s = new vt(t)), s;
  }
  k(t) {
    ns(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const o of t) n === s.length ? s.push(i = new ot(this.O(gt()), this.O(gt()), this, this.options)) : i = s[n], i._$AI(o), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); t !== this._$AB; ) {
      const n = _s(t).nextSibling;
      _s(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class Nt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, i, n, o) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = t, this.name = s, this._$AM = n, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = g;
  }
  _$AI(t, s = this, i, n) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) t = et(this, t, s, 0), r = !ft(t) || t !== this._$AH && t !== Le, r && (this._$AH = t);
    else {
      const l = t;
      let c, p;
      for (t = o[0], c = 0; c < o.length - 1; c++) p = et(this, l[i + c], s, c), p === Le && (p = this._$AH[c]), r || (r = !ft(p) || p !== this._$AH[c]), p === g ? t = g : t !== g && (t += (p ?? "") + o[c + 1]), this._$AH[c] = p;
    }
    r && !n && this.j(t);
  }
  j(t) {
    t === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class _i extends Nt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === g ? void 0 : t;
  }
}
class yi extends Nt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== g);
  }
}
class bi extends Nt {
  constructor(t, s, i, n, o) {
    super(t, s, i, n, o), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = et(this, t, s, 0) ?? g) === Le) return;
    const i = this._$AH, n = t === g && i !== g || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, o = t !== g && (i === g || n);
    n && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class $i {
  constructor(t, s, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    et(this, t);
  }
}
const wi = { I: ot }, Ft = pt.litHtmlPolyfillSupport;
Ft == null || Ft(vt, ot), (pt.litHtmlVersions ?? (pt.litHtmlVersions = [])).push("3.3.3");
const xi = (e, t, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const o = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new ot(t.insertBefore(gt(), o), o, void 0, s ?? {});
  }
  return n._$AI(e), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ne = globalThis;
let U = class extends Ke {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = xi(s, this.renderRoot, this.renderOptions);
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
    return Le;
  }
};
var Ts;
U._$litElement$ = !0, U.finalized = !0, (Ts = Ne.litElementHydrateSupport) == null || Ts.call(Ne, { LitElement: U });
const qt = Ne.litElementPolyfillSupport;
qt == null || qt({ LitElement: U });
(Ne.litElementVersions ?? (Ne.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const G = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ki = { attribute: !0, type: String, converter: Ot, reflect: !1, hasChanged: is }, Ei = (e = ki, t, s) => {
  const { kind: i, metadata: n } = s;
  let o = globalThis.litPropertyMetadata.get(n);
  if (o === void 0 && globalThis.litPropertyMetadata.set(n, o = /* @__PURE__ */ new Map()), i === "setter" && ((e = Object.create(e)).wrapped = !0), o.set(s.name, e), i === "accessor") {
    const { name: r } = s;
    return { set(l) {
      const c = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(r, c, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, e, l), l;
    } };
  }
  if (i === "setter") {
    const { name: r } = s;
    return function(l) {
      const c = this[r];
      t.call(this, l), this.requestUpdate(r, c, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function _(e) {
  return (t, s) => typeof s == "object" ? Ei(e, t, s) : ((i, n, o) => {
    const r = n.hasOwnProperty(o);
    return n.constructor.createProperty(o, i), r ? Object.getOwnPropertyDescriptor(n, o) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function C(e) {
  return _({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ai = (e, t, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Wt(e, t) {
  return (s, i, n) => {
    const o = (r) => {
      var l;
      return ((l = r.renderRoot) == null ? void 0 : l.querySelector(e)) ?? null;
    };
    return Ai(s, i, { get() {
      return o(this);
    } });
  };
}
const le = (e, t, s = {}) => e.connection.sendMessagePromise({ type: t, ...s }), Si = (e) => le(e, "energymind/config"), Is = (e, t) => le(e, "energymind/settings/save", { settings: t }), Ge = (e, t, s) => le(e, "energymind/items/save", { collection: t, items: s }), Mi = (e, t, s) => le(e, "energymind/items/delete", { collection: t, item_id: s }), zi = (e, t, s) => le(e, "energymind/items/reorder", { collection: t, order: s }), Ci = (e, t, s) => le(e, "energymind/peaks/set", { month: t, w: s }), Es = (e) => le(e, "energymind/me"), ji = (e, t) => le(e, "energymind/me/save", { ...t, language: e.language }), Oi = (e) => le(e, "energymind/me/test"), Pi = (e, t) => e.connection.subscribeMessage(t, { type: "energymind/subscribe" }), Di = (e) => le(e, "energy/get_prefs"), $t = (e, t, s, i, n) => t.length ? le(e, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...n ? { end_time: n.toISOString() } : {},
  statistic_ids: t,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let He = "nl-BE", Ue = "EUR";
const Ti = (e, t) => {
  He = e.toLowerCase().startsWith("nl") ? "nl-BE" : e || "en-GB", Ue = t || "EUR";
}, Dt = () => He, M = (e, t = 0) => e == null || !Number.isFinite(e) ? "–" : e.toLocaleString(He, { minimumFractionDigits: t, maximumFractionDigits: t }), Pe = (e, t, s = "long") => (/* @__PURE__ */ new Date(`${e}-15T12:00:00Z`)).toLocaleDateString(He, { month: s, ...e.startsWith(t) || s === "short" ? {} : { year: "numeric" } }), Vs = (e) => {
  const t = Math.round(e * 100);
  return t === 0 ? "= 0%" : `${t > 0 ? "▲" : "▼"} ${M(Math.abs(t))}%`;
}, oe = (e) => {
  if (e == null || !Number.isFinite(e)) return "–";
  try {
    return e.toLocaleString(He, { style: "currency", currency: Ue });
  } catch {
    return `${Ue} ${M(e, 2)}`;
  }
}, As = (e) => {
  try {
    return e.toLocaleString(He, { style: "currency", currency: Ue, maximumFractionDigits: 4 });
  } catch {
    return `${Ue} ${M(e, 4)}`;
  }
}, ut = () => {
  try {
    return new Intl.NumberFormat(He, { style: "currency", currency: Ue }).formatToParts(0).find((e) => e.type === "currency").value;
  } catch {
    return Ue;
  }
}, Bs = (e) => e != null && Math.abs(e) >= 1e4 ? [M(e / 1e3, 1), "kW"] : [M(e), "W"], Xe = (e) => Bs(e).join(" ").replace(/^– .*/, "–"), os = (e) => Math.abs(e) >= 100 ? 0 : Math.abs(e) >= 10 ? 1 : 2, ce = (e) => e == null ? "–" : `${M(e, os(e))} kWh`, Ss = (e) => {
  const t = e.lastIndexOf(" ");
  return t < 0 ? [e, ""] : [e.slice(0, t), e.slice(t + 1)];
}, Ni = (e, t) => e == null ? "–" : t && e < 1 ? `${M(e * 1e3)} l` : `${M(e, os(e))} m³`, Fs = {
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
  since_midnight: "sinds 0 u",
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
  "chip.saved": "Zon bespaart deze maand",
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
  "edit.hint": "Versleep de kaders en kies wat elk kader toont bij het openen. Dit geldt voor alle gebruikers.",
  "edit.reset": "Standaardindeling",
  "edit.no_view": "Vaste weergave",
  "flow.title": "Energiestroom",
  "flow.grid": "Net",
  "flow.solar": "Zon",
  "flow.home": "Huis",
  "flow.rest": "Overige",
  "flow.unmeasured": "Niet gemeten",
  "use.title": "Verbruik",
  "use.title_solar": "Verbruik en zonne-energie",
  "use.total": "Totaal verbruik",
  "use.grid": "Van het net",
  "use.solar": "Van de zon",
  "use.export": "Teruggeleverd",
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
  "dev.rest": "Rest",
  "dev.behind": "via {name}",
  "dev.none": "{name} verbruikte niets in deze periode.",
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
  "f.default_range.help": "Wat de grafieken tonen als je EnergyMind opent. Dit geldt voor alle gebruikers. Per kader kies je iets anders met het potlood op het overzicht.",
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
}, Wi = {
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
  since_midnight: "since midnight",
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
  "chip.saved": "Saved by solar this month",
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
  "edit.hint": "Drag the cards and choose what each one shows when it opens. This applies to every user.",
  "edit.reset": "Default layout",
  "edit.no_view": "Fixed view",
  "flow.title": "Energy flow",
  "flow.grid": "Grid",
  "flow.solar": "Solar",
  "flow.home": "Home",
  "flow.rest": "Other",
  "flow.unmeasured": "Not measured",
  "use.title": "Consumption",
  "use.title_solar": "Consumption and solar",
  "use.total": "Total consumption",
  "use.grid": "From the grid",
  "use.solar": "From solar",
  "use.export": "Returned",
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
  "dev.rest": "Rest",
  "dev.behind": "behind {name}",
  "dev.none": "{name} used nothing in this period.",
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
  "f.default_range.help": "What the charts show when you open EnergyMind. This applies to every user. Use the pencil on the overview to choose something else per card.",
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
let qs = Fs;
const Li = (e) => {
  qs = e != null && e.toLowerCase().startsWith("nl") ? Fs : Wi;
}, a = (e, t = {}) => Object.entries(t).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), qs[e] ?? e), Ms = /* @__PURE__ */ new Map(), Ui = (e) => {
  let t = Ms.get(e);
  return t || (t = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), Ms.set(e, t)), t;
}, tt = (e, t) => {
  const s = {};
  for (const i of Ui(t).formatToParts(e)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, ge = (e, t, s, i) => {
  const n = Date.UTC(e, t - 1, s);
  let o = n;
  for (let r = 0; r < 2; r++) {
    const l = tt(o, i);
    o += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return o;
}, Gt = (e, t) => {
  const s = tt(e, t);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, de = 36e5, De = 3e5, F = (e) => e.reduce((t, s) => t + (s ?? 0), 0), Ze = (e, t) => Array.from({ length: t }, (s, i) => e.length ? e.reduce((n, o) => o[i] === null ? n : (n ?? 0) + o[i], null) : 0), wt = (e, t, s) => e.map((i, n) => i === null ? null : s(i, t[n] ?? 0)), Ye = (e) => ({ energy: e.energy_entity, power: e.power_entity, sign: e.power_inverted ? -1 : 1, clip: !0 }), Je = (e) => e.export_energy_entity || e.export_power_entity ? { energy: e.export_energy_entity, power: e.export_power_entity, clip: !0 } : { energy: null, power: e.energy_entity ? null : e.power_entity, sign: e.power_inverted ? 1 : -1, clip: !0 }, me = (e) => ({ energy: e.energy_entity, power: e.power_entity, clip: !0 }), ne = (e) => ({ energy: e.energy_entity, power: null }), Ri = (e) => {
  const t = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && t.add(n);
  };
  for (const i of e.sources)
    i.kind === "grid" ? (s(Ye(i)), s(Je(i))) : s(i.kind === "solar" ? me(i) : ne(i)), i.price_entity && t.add(i.price_entity), i.export_price_entity && t.add(i.export_price_entity);
  for (const i of [...e.devices, ...e.phases]) s(me(i));
  return [...t];
}, Hi = (e, t) => {
  const s = tt(e, t);
  return {
    fine: Math.floor(e / de) * de - de,
    hourly: ge(s.year, s.month, s.day - 7, t),
    daily: ge(s.year, s.month - 1, 1, t)
  };
}, Gs = (e) => {
  const t = (e ?? "").toLowerCase().replace(/ /g, ""), s = t.endsWith("/mwh") ? 1e-3 : t.endsWith("/l") ? 1e3 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(t) ? s * 0.01 : s;
}, At = (e, t) => t.capacity_price_kw_year && e ? Math.max(e, t.peak_min_w || 0) / 1e3 * (t.capacity_price_kw_year / 12) : null, Zs = 12, Ii = (e, t) => {
  const s = tt(e, t);
  return { from: ge(s.year, s.month - Zs, 1, t), to: ge(s.year, s.month - 1, 1, t) };
}, St = (e, t) => {
  const s = Math.min(t.day, e.length);
  let i = 0;
  for (let n = 0; n < s; n++) {
    if (e[n] === null) return null;
    i += e[n] * (n + 1 === t.day ? t.part : 1);
  }
  return i;
}, Qe = (e, t) => t && t > 5e-3 ? e / t - 1 : null, Zt = (e) => Object.fromEntries(Object.entries(e).map(([t, s]) => [t, new Map(s.map((i) => [i.start, i]))]));
class Vi {
  constructor(t, s) {
    this.now = s, this.fine = Zt(t.fine), this.hourly = Zt(t.hourly), this.daily = Zt(t.daily);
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
    var o;
    const i = this.row(t, (o = this.hourly[t.energy ?? t.power]) == null ? void 0 : o.get(s), 1);
    if (i !== null) return i;
    let n = null;
    for (let r = s; r < Math.min(s + de, this.now); r += De) {
      const l = this.fineValue(t, r);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(t, s, i) {
    var n;
    return this.row(t, (n = this.daily[t.energy ?? t.power]) == null ? void 0 : n.get(s), (i - s) / de);
  }
  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(t, s, i) {
    return this.meanAt(t, s.start, i === "month");
  }
  meanAt(t, s, i) {
    var n, o;
    return ((o = (n = (i ? this.daily : this.hourly)[t]) == null ? void 0 : n.get(s)) == null ? void 0 : o.mean) ?? null;
  }
}
const Bi = (e, t) => Array.from({ length: Math.round((t - e) / de) }, (s, i) => e + i * de);
function Fi(e, t, s, i, n, o, r = () => 1) {
  const l = new Vi(t, s), c = tt(s, i), p = ge(c.year, c.month, c.day, i), f = ge(c.year, c.month, c.day + 1, i), u = Bi(p, f), h = new Date(Date.UTC(c.year, c.month, 0)).getUTCDate(), y = (b) => ge(c.year, c.month, b, i), v = Math.floor(s / De) * De, E = {
    now: Array.from({ length: 12 }, (b, x) => {
      const k = v - (12 - x) * De;
      return { start: k, end: k + De, tick: x % 2 ? Gt(k + De, i) : "", title: `${Gt(k, i)}–${Gt(k + De, i)}` };
    }),
    day: u.map((b) => {
      const x = tt(b, i).hour;
      return { start: b, end: b + de, tick: x % 3 === 0 ? `${x}` : "", title: `${x}:00–${(x + 1) % 24}:00` };
    }),
    month: Array.from({ length: h }, (b, x) => ({
      start: y(x + 1),
      end: y(x + 2),
      tick: x === 0 || (x + 1) % 5 === 0 ? `${x + 1}` : "",
      title: `${x + 1} ${n}`
    }))
  }, $ = (b, x) => !b.energy && !b.power ? E[x].map((k) => k.start <= s ? 0 : null) : x === "now" ? E.now.map((k, j) => l.fineValue(b, k.start) ?? (j >= 10 ? null : 0)) : x === "day" ? u.map((k) => k > s ? null : l.hour(b, k) ?? 0) : E.month.map((k, j) => k.start > s ? null : j + 1 === c.day ? u.reduce((V, P) => V + (P > s ? 0 : l.hour(b, P) ?? 0), 0) : l.day(b, k.start, k.end) ?? 0), w = (b) => e.sources.filter((x) => x.kind === b), A = w("grid"), z = w("solar"), D = e.devices.filter((b) => !b.parent_id), m = (b) => {
    const x = E[b].length, k = (N) => Ze(N.map((T) => $(T, b)), x).map((T, ee) => E[b][ee].start > s ? null : T), j = Object.fromEntries(e.devices.map((N) => [N.id, $(me(N), b)])), V = k(A.map(Ye)), P = k(A.map(Je)), R = k(z.map(me)), L = Ze(D.map((N) => j[N.id]), x), B = wt(R, P, (N, Y) => Math.max(0, N - Y)), Q = A.length ? wt(V, B, (N, Y) => N + Y) : E[b].map((N, Y) => N.start > s ? null : L[Y]);
    return {
      buckets: E[b],
      import: V,
      export: P,
      solar: R,
      house: Q,
      solarUsed: B,
      gas: k(w("gas").map(ne)),
      water: k(w("water").map(ne)),
      devices: j,
      unmeasured: wt(Q, L, (N, Y) => Math.max(0, N - Y)),
      phases: Object.fromEntries(e.phases.map((N) => [N.id, $(me(N), b)]))
    };
  }, S = { now: m("now"), day: m("day"), month: m("month") }, O = Object.fromEntries(["now", "day", "month"].map((b) => {
    const x = S[b], k = (j) => Object.fromEntries(Object.entries(j).map(([V, P]) => [V, F(P)]));
    return [b, {
      import: F(x.import),
      export: F(x.export),
      solar: F(x.solar),
      house: F(x.house),
      solarUsed: F(x.solarUsed),
      gas: F(x.gas),
      water: F(x.water),
      devices: k(x.devices),
      unmeasured: F(x.unmeasured),
      phases: k(x.phases)
    }];
  })), K = (b, x) => {
    const k = b ?? o(x) ?? l.meanAt(x, p, !0);
    return k === null ? null : k * r(x);
  }, $e = (b, x, k, j) => x ? K(l.mean(x, k, j), x) : b, Fe = (b, x) => x ? b.export_price !== null || !!b.export_price_entity : b.price !== null || !!b.price_entity, Me = (b, x, k, j = !1) => {
    const V = b.filter((L) => Fe(L, j));
    if (!V.length) return null;
    const P = (L, B, Q, N) => {
      const Y = j ? $e(L.export_price, L.export_price_entity, Q, N) : $e(L.price, L.price_entity, Q, N);
      return B === null || Y === null ? null : B * Y;
    }, R = Ze(V.map((L) => $(x(L), k).map((B, Q) => P(L, B, E[k][Q], k))), E[k].length);
    return k === "month" && (R[c.day - 1] = F(Me(b, x, "day", j))), R;
  }, ls = (b) => ({
    import: Me(A, Ye, b),
    export: Me(A, Je, b, !0),
    gas: Me(w("gas"), ne, b),
    water: Me(w("water"), ne, b)
  }), cs = { day: ls("day"), month: ls("month") }, ds = (b) => {
    const x = (B) => B ? F(B) : null, k = cs[b], j = x(k.import), V = O[b].import, P = A.find((B) => Fe(B, !1)), R = j !== null && V > 0.01 ? j / V : P ? $e(P.price, P.price_entity, E[b][0], b) : null, L = x(k.export);
    return {
      cost: j === null ? null : j - (L ?? 0),
      perKwh: R,
      saved: z.length && R !== null ? O[b].solarUsed * R + (L ?? 0) : null,
      gas: x(k.gas),
      water: x(k.water)
    };
  }, Rt = u.filter((b) => b <= s).length, Qs = (s - u[Rt - 1]) / de, Ht = (b) => {
    let x = 0, k = 0;
    for (let j = 1; j <= 7; j++) {
      const V = ge(c.year, c.month, c.day - j, i);
      let P = null;
      for (let R = 0; R < Rt; R++)
        for (const { ref: L, sign: B } of b) {
          const Q = l.hour(L, V + R * de);
          Q !== null && (P = (P ?? 0) + B * Q * (R === Rt - 1 ? Qs : 1));
        }
      P !== null && (x += P, k++);
    }
    return k >= 3 ? x / k : null;
  }, qe = (b, x = 1) => b.filter((k) => k.energy || k.power).map((k) => ({ ref: k, sign: x })), ei = A.length ? [...qe(A.map(Ye)), ...qe(z.map(me)), ...qe(A.map(Je), -1)] : qe(D.map(me)), ti = {
    house: Qe(O.day.house, Ht(ei)),
    gas: Qe(O.day.gas, Ht(qe(w("gas").map(ne)))),
    water: Qe(O.day.water, Ht(qe(w("water").map(ne))))
  }, si = (b) => {
    const x = new Date(Date.UTC(c.year, c.month - 1 - b, 1)), k = new Date(Date.UTC(c.year, c.month - b, 0)).getUTCDate(), j = Array.from({ length: k + 1 }, (T, ee) => ge(c.year, c.month - b, ee + 1, i)), V = (T) => j.slice(0, -1).map((ee, at) => T.energy || T.power ? l.day(T, ee, j[at + 1]) : null), P = (T) => T.length ? Ze(T.map(V), k) : Array(k).fill(null), R = (T, ee, at = !1) => {
      const hs = T.filter((ze) => Fe(ze, at));
      return hs.length ? Ze(hs.map((ze) => {
        const It = at ? ze.export_price_entity : ze.price_entity;
        return V(ee(ze)).map((ps, ni) => {
          const us = It ? K(l.meanAt(It, j[ni], !0), It) : at ? ze.export_price : ze.price;
          return ps === null || us === null ? null : ps * us;
        });
      }), k) : null;
    }, L = Object.fromEntries(e.devices.map((T) => [T.id, V(me(T))])), B = D.length ? Ze(D.map((T) => L[T.id]), k) : Array(k).fill(null), Q = P(z.map(me)), N = P(A.map(Je)), Y = A.length ? P(A.map(Ye)).map((T, ee) => T === null ? null : T + Math.max(0, (Q[ee] ?? 0) - (N[ee] ?? 0))) : B;
    return {
      key: x.toISOString().slice(0, 7),
      house: Y,
      devices: L,
      unmeasured: wt(Y, B, (T, ee) => Math.max(0, T - ee)),
      gas: P(w("gas").map(ne)),
      water: P(w("water").map(ne)),
      costs: { import: R(A, Ye), export: R(A, Je, !0), gas: R(w("gas"), ne), water: R(w("water"), ne) }
    };
  }, ii = Array.from({ length: Zs }, (b, x) => si(x + 1)).filter((b) => [b.house, b.gas, b.water].some((x) => x.some((k) => k !== null)));
  return {
    ranges: S,
    totals: O,
    costs: cs,
    hasSun: z.length > 0,
    money: { day: ds("day"), month: ds("month") },
    compare: { day: ti },
    months: ii,
    today: { key: `${c.year}-${String(c.month).padStart(2, "0")}`, day: c.day, part: (s - p) / (f - p) }
  };
}
const qi = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, st = (e, t) => {
  const s = t ? e[t] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, ct = (e, t) => {
  const s = st(e, t);
  return s === null ? null : s * (qi[e[t].attributes.unit_of_measurement] ?? 1);
};
function Gi(e, t, s) {
  const i = (v) => {
    const E = (v ?? []).filter(($) => $ !== null);
    return E.length ? E[E.length - 1] * 12e3 : null;
  };
  let n = null, o = 0, r = 0;
  const l = e.sources.filter((v) => v.kind === "grid");
  for (const v of l) {
    const E = ct(t, v.power_entity);
    if (E === null) continue;
    const $ = v.power_inverted ? -E : E;
    n = (n ?? 0) + Math.max(0, $), o += v.export_power_entity ? Math.abs(ct(t, v.export_power_entity) ?? 0) : Math.max(0, -$);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((v) => v.power_entity) && (n = i(c == null ? void 0 : c.import), o = i(c == null ? void 0 : c.export) ?? 0);
  const p = e.sources.filter((v) => v.kind === "solar");
  if (p.some((v) => v.power_entity)) for (const v of p) r += Math.max(0, ct(t, v.power_entity) ?? 0);
  else p.length && (r = i(c == null ? void 0 : c.solar) ?? 0);
  const f = Object.fromEntries(e.devices.map((v) => [v.id, v.power_entity ? ct(t, v.power_entity) : i(c == null ? void 0 : c.devices[v.id])])), u = e.devices.filter((v) => !v.parent_id).reduce((v, E) => v + Math.max(0, f[E.id] ?? 0), 0), h = l.length ? n === null ? null : Math.max(0, n - o + r) : e.devices.length ? u : null, y = Object.fromEntries(e.phases.map((v) => {
    var A;
    const E = st(t, v.voltage_entity);
    let $ = v.power_entity ? ct(t, v.power_entity) : null, w = st(t, v.current_entity);
    return w !== null && ((A = t[v.current_entity]) == null ? void 0 : A.attributes.unit_of_measurement) === "mA" && (w /= 1e3), w === null && $ !== null && (w = Math.abs($) / (E || 230)), $ === null && w !== null && ($ = w * (E || 230)), [v.id, { w: $, a: w, v: E }];
  }));
  return { import: n, export: o, solar: r, house: h, devices: f, unmeasured: h === null ? null : Math.max(0, h - u), phases: y };
}
const Z = H`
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
`, he = H`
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
`, Ks = H`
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
const Zi = { CHILD: 2 }, Ki = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Yi = class {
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
const { I: Ji } = wi, zs = (e) => e, Cs = () => document.createComment(""), dt = (e, t, s) => {
  var o;
  const i = e._$AA.parentNode, n = t === void 0 ? e._$AB : t._$AA;
  if (s === void 0) {
    const r = i.insertBefore(Cs(), n), l = i.insertBefore(Cs(), n);
    s = new Ji(r, l, e, e.options);
  } else {
    const r = s._$AB.nextSibling, l = s._$AM, c = l !== e;
    if (c) {
      let p;
      (o = s._$AQ) == null || o.call(s, e), s._$AM = e, s._$AP !== void 0 && (p = e._$AU) !== l._$AU && s._$AP(p);
    }
    if (r !== n || c) {
      let p = s._$AA;
      for (; p !== r; ) {
        const f = zs(p).nextSibling;
        zs(i).insertBefore(p, n), p = f;
      }
    }
  }
  return s;
}, je = (e, t, s = e) => (e._$AI(t, s), e), Xi = {}, Qi = (e, t = Xi) => e._$AH = t, en = (e) => e._$AH, Kt = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const js = (e, t, s) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = t; n <= s; n++) i.set(e[n], n);
  return i;
}, tn = Ki(class extends Yi {
  constructor(e) {
    if (super(e), e.type !== Zi.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, s) {
    let i;
    s === void 0 ? s = t : t !== void 0 && (i = t);
    const n = [], o = [];
    let r = 0;
    for (const l of e) n[r] = i ? i(l, r) : r, o[r] = s(l, r), r++;
    return { values: o, keys: n };
  }
  render(e, t, s) {
    return this.dt(e, t, s).values;
  }
  update(e, [t, s, i]) {
    const n = en(e), { values: o, keys: r } = this.dt(t, s, i);
    if (!Array.isArray(n)) return this.ut = r, o;
    const l = this.ut ?? (this.ut = []), c = [];
    let p, f, u = 0, h = n.length - 1, y = 0, v = o.length - 1;
    for (; u <= h && y <= v; ) if (n[u] === null) u++;
    else if (n[h] === null) h--;
    else if (l[u] === r[y]) c[y] = je(n[u], o[y]), u++, y++;
    else if (l[h] === r[v]) c[v] = je(n[h], o[v]), h--, v--;
    else if (l[u] === r[v]) c[v] = je(n[u], o[v]), dt(e, c[v + 1], n[u]), u++, v--;
    else if (l[h] === r[y]) c[y] = je(n[h], o[y]), dt(e, n[u], n[h]), h--, y++;
    else if (p === void 0 && (p = js(r, y, v), f = js(l, u, h)), p.has(l[u])) if (p.has(l[h])) {
      const E = f.get(r[y]), $ = E !== void 0 ? n[E] : null;
      if ($ === null) {
        const w = dt(e, n[u]);
        je(w, o[y]), c[y] = w;
      } else c[y] = je($, o[y]), dt(e, n[u], $), n[E] = null;
      y++;
    } else Kt(n[h]), h--;
    else Kt(n[u]), u++;
    for (; y <= v; ) {
      const E = dt(e, c[v + 1]);
      je(E, o[y]), c[y++] = E;
    }
    for (; u <= h; ) {
      const E = n[u++];
      E !== null && Kt(E);
    }
    return this.ut = r, Qi(e, c), Le;
  }
}), mt = [
  { id: "electricity", size: "s", views: ["now", "day", "month"] },
  { id: "gas", size: "s", views: ["now", "day", "month"] },
  { id: "water", size: "s", views: ["now", "day", "month"] },
  { id: "flow", size: "m", views: ["now", "day", "month"] },
  { id: "use", size: "m", views: ["now", "day", "month"] },
  { id: "tips", size: "l", views: [] },
  { id: "costs", size: "l", views: ["day", "month"] },
  { id: "peak", size: "m", views: [] },
  { id: "phases", size: "m", views: ["now", "day", "month"] },
  { id: "devices", size: "l", views: ["now", "day", "month"] }
], sn = ["flow", "phases"], Yt = mt.map((e) => e.id);
function Oe(e) {
  const t = Yt.filter((s) => e == null ? void 0 : e.includes(s)).sort((s, i) => e.indexOf(s) - e.indexOf(i));
  return Yt.forEach((s, i) => {
    t.includes(s) || t.splice(i ? t.indexOf(Yt[i - 1]) + 1 : 0, 0, s);
  }), t;
}
function Os(e, t, s) {
  const i = e.indexOf(s), n = e.filter((o) => o !== t);
  return [...n.slice(0, i), t, ...n.slice(i)];
}
function nn(e, t) {
  var n;
  const s = mt.find((o) => o.id === e).views, i = (n = t.card_views) == null ? void 0 : n[e];
  return i && s.includes(i) ? i : sn.includes(e) ? "now" : s.includes(t.default_range) ? t.default_range : s[0] ?? "now";
}
const Mt = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, Ys = [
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
], Jt = ["mdi:power-plug", ...new Set(Ys.map(([, e]) => e)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], Tt = (e) => {
  var t;
  return ((t = Ys.find(([s]) => s.test(e))) == null ? void 0 : t[1]) ?? "mdi:power-plug";
}, ke = (e) => e.icon || Tt(e.name);
var on = Object.defineProperty, rn = Object.getOwnPropertyDescriptor, pe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? rn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && on(t, s, n), n;
};
const an = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let te = class extends U {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this._at = null, this._sum = (e) => {
      const t = this.stacks.map((s) => s.values[e]);
      return t.every((s) => s == null) ? null : t.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(e) {
    var o;
    const t = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((r) => (r.values[e] ?? 0) > 0).map((r) => `${r.name} ${M(r.values[e], t)}`), i = ((o = this.ghost) == null ? void 0 : o.values[e]) ?? null, n = i === null ? "" : `${this.ghost.name} ${M(i, t)} ${this.unit}`;
    return this._sum(e) === null ? `${this.buckets[e].title}: ${n}` : `${this.buckets[e].title}: ${M(this._sum(e), t)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}${n ? `, ${n}` : ""}`;
  }
  get _digits() {
    return this.decimals !== void 0 ? this.decimals : Math.max(0, ...this.buckets.map((t, s) => this._sum(s) ?? 0)) >= 10 ? 1 : 2;
  }
  render() {
    var v, E;
    const e = this.buckets.map(($, w) => this._sum(w)), t = Math.max(0, ...e.map(($) => $ ?? 0)), s = Math.max(t, ...this.buckets.map(($, w) => {
      var A;
      return ((A = this.ghost) == null ? void 0 : A.values[w]) ?? 0;
    })), i = an.find(($) => s / $ <= 5) ?? 1e3, n = Math.max(1, Math.ceil(s / i - 1e-9)) * i, o = Math.max(0, ...(((v = this.below) == null ? void 0 : v.values) ?? []).map(($) => $ ?? 0)), r = o > 5e-4 ? Math.max(o * 1.15, n * 0.05) : 0, l = ($) => `${$ / (n + r) * 100}%`, c = Array.from({ length: Math.round(n / i) + 1 }, ($, w) => w * i), p = i < 0.1 ? 2 : i < 1 ? 1 : 0, f = this.lead && this.stacks[0] ? this.stacks[0].values : e, u = f.reduce(($, w, A) => (w ?? 0) > (f[$] ?? 0) ? A : $, 0), h = this._at !== null && this._at < e.length && (e[this._at] !== null || (((E = this.ghost) == null ? void 0 : E.values[this._at]) ?? null) !== null) ? this._at : null, y = h !== null ? this._read(h) : this.summary || (t > 0 ? a("bars.highest", { v: this._read(u) }) : "");
    return d`
      <div class="out">${y}</div>
      <div class="grid">
        <div class="y"><b>${M(n, p)}</b>${c.map(($) => d`<span style="bottom:${l(r + $)}">${M($, p)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${y} @pointerleave=${() => this._at = null}>
          ${c.map(($) => d`<div class="line ${$ === 0 ? "zero" : ""}" style="bottom:${l(r + $)}"></div>`)}
          <div class="bars">${this.buckets.map(($, w) => {
      var D, m;
      let A = 0;
      const z = this.stacks.reduce((S, O, K) => (O.values[w] ?? 0) > 0 ? K : S, -1);
      return d`<div class="bar ${h === w ? "on" : ""}" @pointerenter=${() => this._at = w}>
              ${(((D = this.ghost) == null ? void 0 : D.values[w]) ?? 0) > 0 ? d`<i class="ghost" style="bottom:${l(r)};height:${l(this.ghost.values[w])}"></i>` : g}
              ${this.stacks.map((S, O) => {
        const K = S.values[w] ?? 0;
        if (K <= 0) return g;
        const $e = d`<i class=${O === z ? "top" : ""} style="bottom:${l(r + A)};height:${l(K)};background:${S.color}"></i>`;
        return A += K, $e;
      })}
              ${(((m = this.below) == null ? void 0 : m.values[w]) ?? 0) > 0 ? d`<i class="neg" style="top:${l(n)};height:${l(this.below.values[w])};background:${this.below.color}"></i>` : g}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map(($) => d`<span>${$.tick}</span>`)}</div>
      </div>`;
  }
};
te.styles = [
  Z,
  H`
      :host { display: flex; flex-direction: column; gap: 8px; min-height: 280px; font-size: 13px; }
      .out { min-height: 20px; font-size: 14px; font-weight: 500; }
      .grid { flex: 1; display: grid; grid-template: minmax(220px, 1fr) 22px / auto minmax(0, 1fr); column-gap: 8px; color: var(--secondary-text-color); }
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
      .bar i.neg { border-radius: 0 0 3px 3px; }
      .x span { flex: 1 1 0; min-width: 0; display: flex; justify-content: center; padding-top: 5px; white-space: nowrap; }
    `
];
pe([
  _({ attribute: !1 })
], te.prototype, "buckets", 2);
pe([
  _({ attribute: !1 })
], te.prototype, "stacks", 2);
pe([
  _({ attribute: !1 })
], te.prototype, "below", 2);
pe([
  _({ attribute: !1 })
], te.prototype, "ghost", 2);
pe([
  _()
], te.prototype, "unit", 2);
pe([
  _({ type: Number })
], te.prototype, "decimals", 2);
pe([
  _()
], te.prototype, "summary", 2);
pe([
  _({ type: Boolean })
], te.prototype, "lead", 2);
pe([
  C()
], te.prototype, "_at", 2);
te = pe([
  G("em-bars")
], te);
var ln = Object.defineProperty, cn = Object.getOwnPropertyDescriptor, rs = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? cn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && ln(t, s, n), n;
};
let _t = class extends U {
  constructor() {
    super(...arguments), this.months = [], this.value = "";
  }
  render() {
    return this.months.length ? d`<select aria-label=${a("cmp.with")} title=${a("cmp.with")}
      @change=${(e) => this.dispatchEvent(new CustomEvent("month-picked", { detail: e.target.value, bubbles: !0, composed: !0 }))}>
      ${this.months.map((e) => d`<option value=${e.key} .selected=${e.key === this.value}>${e.label}</option>`)}
      <option value="" .selected=${this.value === ""}>${a("cmp.off")}</option></select>` : g;
  }
};
_t.styles = [
  Z,
  H`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
rs([
  _({ attribute: !1 })
], _t.prototype, "months", 2);
rs([
  _()
], _t.prototype, "value", 2);
_t = rs([
  G("em-month-select")
], _t);
var dn = Object.defineProperty, hn = Object.getOwnPropertyDescriptor, bt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? hn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && dn(t, s, n), n;
};
let Re = class extends U {
  constructor() {
    super(...arguments), this.options = [], this.value = null, this.size = "md", this.wrap = !1;
  }
  render() {
    return d`<div class="seg" role="radiogroup">
      ${this.options.map(
      (e) => d`<button role="radio" aria-checked=${e.value === this.value ? "true" : "false"} title=${e.label}
          @click=${(t) => {
        t.stopPropagation(), this._pick(e);
      }}>
          ${e.icon ? d`<ha-icon .icon=${e.icon}></ha-icon>` : g}<span>${e.label}</span>
        </button>`
    )}
    </div>`;
  }
  _pick(e) {
    e.value !== this.value && this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: e.value }, bubbles: !0, composed: !0 }));
  }
};
Re.styles = [
  Z,
  H`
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
bt([
  _({ attribute: !1 })
], Re.prototype, "options", 2);
bt([
  _({ attribute: !1 })
], Re.prototype, "value", 2);
bt([
  _({ reflect: !0 })
], Re.prototype, "size", 2);
bt([
  _({ type: Boolean, reflect: !0 })
], Re.prototype, "wrap", 2);
Re = bt([
  G("em-segmented")
], Re);
var pn = Object.defineProperty, un = Object.getOwnPropertyDescriptor, I = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? un(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && pn(t, s, n), n;
};
let mn = 0, W = class extends U {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.status = "", this.active = !1, this.now = ["–", ""], this.nowLabel = "", this.day = "", this.month = "", this.dayCost = "", this.monthCost = "", this.average = "", this.values = { now: [], day: [], month: [] }, this.compare = { day: null, month: null }, this.other = [], this.months = [], this.picked = "", this.range = "day", this._id = `em-fade-${++mn}`;
  }
  _note() {
    if (this.range === "now") return this.average ? a("cmp.average", { v: this.average }) : "";
    const e = this.compare[this.range];
    if (e === null) return "";
    const t = Math.round(e * 100);
    if (this.range === "month")
      return t === 0 ? a("cmp.same_short") : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${M(Math.abs(t))}%` })}`;
    const s = a("cmp.usual");
    return t === 0 ? a("cmp.same", { what: s }) : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more" : "cmp.less", { pct: `${M(Math.abs(t))}%`, what: s })}`;
  }
  _chart() {
    const e = this.values[this.range].filter((o) => o !== null);
    if (e.length < 2) return g;
    const t = this.range === "month" ? this.other.slice(0, e.length) : [], s = Math.max(...e, ...t.map((o) => o ?? 0)) || 1, i = t.map((o, r) => o === null ? "" : `${r && t[r - 1] !== null ? "L" : "M"}${(r / (e.length - 1) * 100).toFixed(2)} ${(70 - o / s * 64).toFixed(2)}`).join(""), n = "M" + e.map((o, r) => `${(r / (e.length - 1) * 100).toFixed(2)} ${(70 - o / s * 64).toFixed(2)}`).join("L");
    return d`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${es`<defs><linearGradient id=${this._id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.color} stop-opacity="0.38" style="stop-color:${this.color}"></stop>
        <stop offset="1" stop-opacity="0" style="stop-color:${this.color}"></stop></linearGradient></defs>
      <path d="${n}L100 100L0 100Z" fill="url(#${this._id})"></path>
      <path d=${n} fill="none" style="stroke:${this.color}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
      <path d=${i} fill="none" style="stroke:var(--secondary-text-color)" stroke-width="1.4" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"></path>`}
    </svg>`;
  }
  _figure(e) {
    return e === "now" ? { label: this.nowLabel || a("range.now"), value: this.now, cost: "" } : e === "day" ? { label: a("today"), value: Ss(this.day), cost: this.dayCost } : { label: a("this_month"), value: Ss(this.month), cost: this.monthCost };
  }
  render() {
    const e = this._note(), t = this._figure(this.range), s = ["now", "day", "month"].filter((i) => i !== this.range).map((i) => this._figure(i));
    return d`<section class="card" aria-label=${this.name}>
      <div class="top"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2>
        ${this.status ? d`<span class="status ${this.active ? "on" : ""}">${this.status}</span>` : g}</div>
      <div class="figures">
        <div><div class="now"><b>${t.value[0]}</b><span>${t.value[1]}</span></div><div class="label">${t.label}${t.cost ? d` · <span class="cost">${t.cost}</span>` : g}</div></div>
        <div class="side">${s.map((i) => d`<div><div class="label">${i.label}</div><b>${i.value.join(" ").trim()}</b>${i.cost ? d`<div class="cost">${i.cost}</div>` : g}</div>`)}</div>
      </div>
      <div class="chart">${this._chart()}<div class="over">${e ? d`<span class="note">${e}</span>` : g}
        ${this.range === "month" ? d`<em-month-select class="since" .months=${this.months} .value=${this.picked}></em-month-select>` : d`<span class="since">${a(this.range === "now" ? "last_hour" : "since_midnight")}</span>`}</div></div>
      <em-segmented .options=${Ee()} .value=${this.range}></em-segmented>
    </section>`;
  }
};
W.styles = [
  Z,
  he,
  H`
      :host { display: block; min-width: 0; }
      .card { padding: 16px; overflow: hidden; height: 100%; display: flex; flex-direction: column; }
      .top { display: flex; align-items: center; gap: 9px; --mdc-icon-size: 21px; }
      .top h2 { flex: 1; }
      .status { font-size: 14px; color: var(--secondary-text-color); text-align: right; }
      .status.on { color: var(--em-grid-text); }
      .figures { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; padding-top: 10px; font-variant-numeric: tabular-nums; }
      .now { display: flex; gap: 5px; white-space: nowrap; }
      .now b { font-size: 54px; font-weight: 300; line-height: 1; letter-spacing: -1px; }
      .now span { padding-top: 5px; font-size: 18px; font-weight: 300; color: var(--secondary-text-color); }
      .now + .label { padding-top: 4px; }
      .label { font-size: 13px; color: var(--secondary-text-color); }
      .side { display: flex; gap: 20px; text-align: right; white-space: nowrap; }
      .side b { font-size: 18px; font-weight: 500; }
      .cost { font-size: 14px; color: var(--secondary-text-color); }
      .chart { position: relative; height: 124px; margin: 10px -16px 12px; }
      svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .over { position: absolute; inset: auto 16px 0; display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 13px; }
      .over span { padding: 4px 11px; border-radius: 14px; background: var(--em-surface); }
      .over .note { border: 1px solid var(--em-border); }
      .over .since { margin-left: auto; padding: 2px 6px; color: var(--secondary-text-color); }
      .over .note + em-month-select { margin-left: 0; margin-right: auto; padding: 0; }
      em-segmented { margin-top: auto; }
    `
];
I([
  _()
], W.prototype, "name", 2);
I([
  _()
], W.prototype, "icon", 2);
I([
  _()
], W.prototype, "color", 2);
I([
  _()
], W.prototype, "status", 2);
I([
  _({ type: Boolean })
], W.prototype, "active", 2);
I([
  _({ attribute: !1 })
], W.prototype, "now", 2);
I([
  _()
], W.prototype, "nowLabel", 2);
I([
  _()
], W.prototype, "day", 2);
I([
  _()
], W.prototype, "month", 2);
I([
  _()
], W.prototype, "dayCost", 2);
I([
  _()
], W.prototype, "monthCost", 2);
I([
  _()
], W.prototype, "average", 2);
I([
  _({ attribute: !1 })
], W.prototype, "values", 2);
I([
  _({ attribute: !1 })
], W.prototype, "compare", 2);
I([
  _({ attribute: !1 })
], W.prototype, "other", 2);
I([
  _({ attribute: !1 })
], W.prototype, "months", 2);
I([
  _()
], W.prototype, "picked", 2);
I([
  _()
], W.prototype, "range", 2);
W = I([
  G("em-carrier")
], W);
const Ee = () => ["now", "day", "month"].map((e) => ({ value: e, label: a(`range.${e}`) }));
var gn = Object.defineProperty, fn = Object.getOwnPropertyDescriptor, Ie = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? fn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && gn(t, s, n), n;
};
const xt = 72;
let fe = class extends U {
  constructor() {
    super(...arguments), this.range = "now", this.devices = [], this.solar = !1, this.grid = !1, this._narrow = !1, this._resize = new ResizeObserver(([e]) => this._narrow = e.contentRect.width > 0 && e.contentRect.width < 600);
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
    return es`<path d=${e} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? es`<circle r="4.5" style="fill:${s};offset-path:path('${e}');animation-duration:${n.toFixed(1)}s"></circle>` : g}`;
  }
  render() {
    const e = this.live, t = this.range === "now" ? Xe : ce, s = this.range === "now" ? 1 : 5e-3, i = e.house ?? 0, n = this.devices.filter((m) => !m.parent_id && (e.devices[m.id] ?? 0) >= s).sort((m, S) => e.devices[S.id] - e.devices[m.id]), o = n.slice(0, 4), r = Math.max(0, i - o.reduce((m, S) => m + e.devices[S.id], 0)), l = o.map((m) => ({ name: m.name, w: e.devices[m.id], icon: ke(m), rest: !1 }));
    this.grid && e.house !== null && l.push({ name: a(n.length > 4 ? "flow.rest" : "flow.unmeasured"), w: r, icon: "mdi:help-circle-outline", rest: !0 });
    const c = this._narrow, p = c ? 176 : 214, f = c ? 206 : 236, u = c ? 114 : 140, h = c ? 0 : 4, y = c ? 300 : p - (l.length - 1) * xt / 2, v = c ? 316 : 590, E = c ? l.length ? y + (l.length - 1) * xt + 30 : 260 : 400, $ = h + 92, w = (m) => {
      const S = y + m * xt, O = f + 52;
      return c ? `M${O} ${p + 52}L${O} ${S - 18}Q${O} ${S} ${O - 18} ${S}L206 ${S}` : `M340 ${p}C380 ${p} 370 ${S} 410 ${S}`;
    }, A = c ? 24 : 36, z = A + 84, D = `${a("flow.grid")} ${t(e.import)}, ${a("flow.solar")} ${t(e.solar)}, ${a("flow.home")} ${t(e.house)}`;
    return d`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><em-segmented .options=${Ee()} .value=${this.range}></em-segmented></div>
      <div class="scroll"><div class="area" style="width:${v}px;height:${E}px">
        <svg width=${v} height=${E} role="img" aria-label=${D}>
          ${this.grid ? this._wire(`M${$} ${p + 4}L${f} ${p + 4}`, e.import ?? 0, "var(--em-grid)") : g}
          ${this.solar && this.grid ? this._wire(`M${u + 34} ${z}C${u + 34} ${p - 30} ${$ + 40} ${p - 10} ${$} ${p - 10}`, e.export, "var(--em-export)") : g}
          ${this.solar ? this._wire(`M${u + 50} ${z}C${u + 50} ${p - 30} ${f - 40} ${p - 10} ${f} ${p - 10}`, Math.max(0, e.solar - e.export), "var(--em-solar)") : g}
          ${l.map((m, S) => this._wire(w(S), m.w, m.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? d`<div class="node" style="left:${h}px;top:${p - 46}px;width:92px;height:92px;border-color:var(--em-grid)${this.range === "now" ? "" : ";font-size:12.5px"}">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? d`<span>← ${t(e.export)}</span><b>→ ${t(e.import)}</b>` : d`<b>${t(e.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : g}
        ${this.solar ? d`<div class="node" style="left:${u}px;top:${A}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${t(e.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : g}
        <div class="node" style="left:${f}px;top:${p - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${t(e.house)}</b><span class="cap" style=${c ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${l.map((m, S) => d`<div class="use ${c ? "back" : ""}" style="top:${y + S * xt - 24}px;left:${c ? 0 : 410}px;width:${c ? 206 : 180}px">
          <span class="ring" style=${m.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${m.icon} style=${m.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${m.name}</span><b>${t(m.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
fe.styles = [
  Z,
  he,
  H`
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
Ie([
  _({ attribute: !1 })
], fe.prototype, "live", 2);
Ie([
  _()
], fe.prototype, "range", 2);
Ie([
  _({ attribute: !1 })
], fe.prototype, "devices", 2);
Ie([
  _({ type: Boolean })
], fe.prototype, "solar", 2);
Ie([
  _({ type: Boolean })
], fe.prototype, "grid", 2);
Ie([
  C()
], fe.prototype, "_narrow", 2);
fe = Ie([
  G("em-flow")
], fe);
var vn = Object.defineProperty, _n = Object.getOwnPropertyDescriptor, as = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? _n(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && vn(t, s, n), n;
};
let yt = class extends U {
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
    return d`<div class="months">${this.bars.map((t) => d`<button class=${t.current ? "cur" : ""} ?disabled=${!!t.current} aria-pressed=${this.picked === t.key ? "true" : "false"}
      aria-label="${t.name}: ${t.label}" title="${t.name}: ${t.label}" @click=${() => this._pick(t.key)}>
      <span class="fill"><span>${t.text}</span><i style="flex:0 0 ${Math.max(0, t.value) / e * 80}%"></i></span><span class="cap">${t.short}</span></button>`)}</div>`;
  }
};
yt.styles = [
  Z,
  H`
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
as([
  _({ attribute: !1 })
], yt.prototype, "bars", 2);
as([
  _()
], yt.prototype, "picked", 2);
yt = as([
  G("em-months")
], yt);
var yn = Object.defineProperty, bn = Object.getOwnPropertyDescriptor, Ve = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? bn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && yn(t, s, n), n;
};
const we = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }], Ps = (e, t) => !!e && (we.some(({ key: s }) => e.costs.month[s]) || !!t.settings.capacity_price_kw_year), Js = (e, t, s) => we.reduce((i, { key: n, sign: o }) => i + o * F(e.costs.month[n] ?? []), 0) + (At(s == null ? void 0 : s.month_peak_w, t.settings) ?? 0);
let ve = class extends U {
  constructor() {
    super(...arguments), this.other = null, this.months = [], this.range = "day", this._label = (e) => a(e === "import" ? "cost.import" : e === "export" ? "cost.export" : e);
  }
  get _colors() {
    return { import: "var(--em-grid)", export: "var(--em-export)", gas: "var(--em-gas)", water: "var(--em-water)" };
  }
  /** Net cost of each day of an earlier month; null where something was not recorded. */
  _net(e) {
    const t = we.filter(({ key: s }) => e.costs[s]);
    return e.house.map((s, i) => t.reduce((n, { key: o, sign: r }) => {
      const l = e.costs[o][i];
      return n === null || l === null ? null : n + r * l;
    }, t.length ? 0 : null));
  }
  _rows() {
    var r, l, c;
    const { day: e, month: t } = this.model.costs, s = this.other, i = we.filter(({ key: p }) => t[p]).map(({ key: p, sign: f }) => {
      const u = s != null && s.costs[p] ? St(s.costs[p], this.model.today) : null;
      return { label: this._label(p), color: this._colors[p], day: f * F(e[p]), month: f * F(t[p]), then: u === null ? null : f * u };
    }), n = this.config.settings, o = At((r = this.live) == null ? void 0 : r.month_peak_w, n);
    return o !== null && i.push({ label: a("cost.capacity"), color: "var(--em-rest)", day: null, month: o, then: s ? At((c = (l = this.live) == null ? void 0 : l.months[s.key]) == null ? void 0 : c.w, n) : null }), i;
  }
  _table(e) {
    const t = (r) => e.reduce((l, c) => l + (r(c) ?? 0), 0), s = e.length > 0 && e.every((r) => r.then !== null), i = { day: t((r) => r.day), month: t((r) => r.month), then: s ? t((r) => r.then) : null }, n = this.other ? Pe(this.other.key, this.model.today.key.slice(0, 4), "short") : "", o = (r, l) => {
      if (!this.other) return g;
      const c = Qe(Math.abs(r), l === null ? null : Math.abs(l));
      return d`<td>${oe(l)}</td><td>${c === null ? "–" : Vs(c)}</td>`;
    };
    return d`<div class="scroll"><table>
      <thead><tr><th scope="col">${a("cost.item")}</th><th scope="col">${a("today")}</th><th scope="col">${a("this_month")}</th>
        ${this.other ? d`<th scope="col">${a("cost.same_days", { month: n })}</th><th scope="col">${a("cost.diff")}</th>` : g}</tr></thead>
      <tbody>${e.map((r) => d`<tr><th scope="row"><span><i style="background:${r.color}"></i>${r.label}</span></th><td>${oe(r.day)}</td><td>${oe(r.month)}</td>${o(r.month, r.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${a("cost.total")}</th><td>${oe(i.day)}</td><td>${oe(i.month)}</td>${o(i.month, i.then)}</tr></tfoot>
    </table></div>
    ${e.some((r) => r.label === a("cost.capacity")) ? d`<div class="muted note">${a("cost.capacity_note")}</div>` : g}`;
  }
  _past() {
    var r;
    const e = this.model, t = this.config.settings, s = e.today.key.slice(0, 4), i = [...e.months].reverse().filter((l) => we.some(({ key: c }) => {
      var p;
      return (p = l.costs[c]) == null ? void 0 : p.some((f) => f !== null);
    })).map((l) => {
      var u, h;
      const c = At((h = (u = this.live) == null ? void 0 : u.months[l.key]) == null ? void 0 : h.w, t), p = we.reduce((y, { key: v, sign: E }) => y + E * F(l.costs[v] ?? []), 0) + (c ?? 0), f = this._net(l).includes(null) || !!t.capacity_price_kw_year && c === null;
      return { key: l.key, name: Pe(l.key, s), short: Pe(l.key, s, "short"), value: p, text: `${M(p)}${f ? "*" : ""}`, label: oe(p), partial: f };
    });
    if (!i.length) return g;
    const n = Js(e, this.config, this.live), o = [...i, { key: e.today.key, name: Pe(e.today.key, s), short: Pe(e.today.key, s, "short"), value: n, text: M(n), label: oe(n), current: !0 }];
    return d`<em-months .bars=${o} .picked=${((r = this.other) == null ? void 0 : r.key) ?? ""}></em-months>
      <div class="muted note">${a("cost.months")}${i.some((l) => l.partial) ? ` ${a("cost.partial")}` : ""}</div>`;
  }
  render() {
    var c;
    const e = this.range === "month" ? "month" : "day", t = this._rows(), s = this.model, i = s.costs[e], n = e === "month", o = we.some(({ key: p }) => i[p]), r = we.filter(({ key: p, sign: f }) => f > 0 && i[p]).map(({ key: p }) => ({ name: this._label(p), color: this._colors[p], values: i[p] })), l = n && this.other ? { name: Pe(this.other.key, s.today.key.slice(0, 4)), values: this._net(this.other) } : void 0;
    return d`<section class="card pad" aria-label=${a("cost.title")}>
      <div class="head"><h2>${a("cost.title")}</h2><div class="pickers">
        <em-month-select .months=${this.months} .value=${((c = this.other) == null ? void 0 : c.key) ?? ""}></em-month-select>
        <em-segmented .options=${Ee().filter((p) => p.value !== "now")} .value=${e}></em-segmented></div></div>
      <div class="total"><b>${oe(t.reduce((p, f) => p + (f[e] ?? 0), 0))}</b><span class="muted">${a(n ? "this_month" : "today")}</span></div>
      <div class="split">
        ${o ? d`<div class="side"><div class="muted note">${a(n ? "cost.sub.month" : "cost.sub.day")}</div>
          <em-bars .buckets=${s.ranges[e].buckets} .unit=${ut()} .decimals=${2} .stacks=${r} .ghost=${l}
            .below=${i.export ? { name: this._label("export"), color: this._colors.export, values: i.export } : void 0}></em-bars></div>` : g}
        <div class="side">${this._table(t)}${n ? this._past() : g}</div>
      </div>
    </section>`;
  }
};
ve.styles = [
  Z,
  he,
  Ks,
  H`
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
Ve([
  _({ attribute: !1 })
], ve.prototype, "config", 2);
Ve([
  _({ attribute: !1 })
], ve.prototype, "model", 2);
Ve([
  _({ attribute: !1 })
], ve.prototype, "live", 2);
Ve([
  _({ attribute: !1 })
], ve.prototype, "other", 2);
Ve([
  _({ attribute: !1 })
], ve.prototype, "months", 2);
Ve([
  _()
], ve.prototype, "range", 2);
ve = Ve([
  G("em-costs")
], ve);
var $n = Object.defineProperty, wn = Object.getOwnPropertyDescriptor, ie = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? wn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && $n(t, s, n), n;
};
const Xt = "rest";
let J = class extends U {
  constructor() {
    super(...arguments), this.model = null, this.editing = !1, this._ranges = {}, this.layout = { card_order: [], card_views: {} }, this._dragged = null, this._dom = [], this._places = /* @__PURE__ */ new Map(), this._picked = null, this._of = (e) => this.config.sources.filter((t) => t.kind === e), this._cell = (e) => {
      var t;
      return ((t = this._cards) == null ? void 0 : t.querySelector(`[data-card="${e}"]`)) ?? null;
    }, this._shown = () => Oe(this.layout.card_order).filter((e) => this._cell(e)), this._move = (e) => {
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
      const i = this._cards.getBoundingClientRect(), n = e.x - i.left, o = e.y - i.top;
      this._hang(n, o);
      const r = this._shown().find((l) => {
        const c = this._cell(l);
        return n >= c.offsetLeft && n < c.offsetLeft + c.offsetWidth && o >= c.offsetTop && o < c.offsetTop + c.offsetHeight;
      }) ?? null;
      r && r !== e.id && r !== e.over && (this.layout = { ...this.layout, card_order: Os(Oe(this.layout.card_order), e.id, r) }), e.over = r, e.frame = requestAnimationFrame(this._follow);
    }, this._name = (e, t = "long") => Pe(e, this.model.today.key.slice(0, 4), t), this._cost = (e) => e == null ? "" : oe(e), this._pickMonth = (e) => {
      this._month = e.detail;
    };
  }
  _status(e) {
    const t = this.config.devices.filter((s) => !s.parent_id && (e.devices[s.id] ?? 0) > 5).sort((s, i) => e.devices[i.id] - e.devices[s.id])[0];
    return t ? a("most", { name: t.name }) : "";
  }
  willUpdate(e) {
    if (e.has("editing")) {
      this._ranges = {}, this._endDrag();
      const { card_order: t, card_views: s } = this.config.settings;
      this.layout = { card_order: Oe(t), card_views: { ...s } }, this._places.clear();
    }
    this._drag || (this._dom = Oe(this.editing ? this.layout.card_order : this.config.settings.card_order));
  }
  updated() {
    mt.some(({ id: e }) => this._range(e) === "month") && this.dispatchEvent(new CustomEvent("month-view")), this.editing && this._settle();
  }
  /** What a card shows now. */
  _range(e) {
    return (this.editing ? void 0 : this._ranges[e]) ?? nn(e, this.editing ? { ...this.config.settings, ...this.layout } : this.config.settings);
  }
  _setRange(e, t) {
    this.editing ? this.layout = { ...this.layout, card_views: { ...this.layout.card_views, [e]: t } } : this._ranges = { ...this._ranges, [e]: t };
  }
  _step(e, t) {
    const s = this._shown(), i = s[s.indexOf(e) + t];
    i && (this.layout = { ...this.layout, card_order: Os(Oe(this.layout.card_order), e, i) });
  }
  /** With a mouse a card can be held anywhere; with a finger by its bar, so the page still scrolls. */
  _hold(e, t) {
    const s = e.composedPath(), i = s.some((o) => {
      var r;
      return (r = o.classList) == null ? void 0 : r.contains("grip");
    });
    if (!this.editing || this._drag || e.button || s.some((o) => o.localName === "button") || e.pointerType !== "mouse" && !i) return;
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
    for (const { id: s } of mt) {
      const i = this._cell(s);
      if (!i) continue;
      const n = this._places.get(s), o = { x: i.offsetLeft, y: i.offsetTop };
      this._places.set(s, o), n && !e && s !== ((t = this._drag) == null ? void 0 : t.id) && (n.x !== o.x || n.y !== o.y) && i.animate([{ transform: `translate(${n.x - o.x}px, ${n.y - o.y}px)` }, { transform: "none" }], { duration: 180, easing: "ease-out" });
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
    return d`<em-month-select .months=${this._choices} .value=${((e = this._other) == null ? void 0 : e.key) ?? ""}></em-month-select>`;
  }
  /** This month against the same days of the chosen month. */
  _ratio(e, t) {
    return e == null || !t || !this.model ? null : Qe(e, St(t, this.model.today));
  }
  _soFar() {
    const e = this.model, t = this._other;
    if (!e || !t) return g;
    const s = this._name(t.key), i = St(t.house, e.today), n = Qe(e.totals.month.house, i);
    if (i === null) return d`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (n === null) return g;
    const o = Math.round(n * 100);
    return d`<div class="strong">${a(o > 0 ? "cmp.so_far.more" : o < 0 ? "cmp.so_far.less" : "cmp.so_far.same", { pct: `${M(Math.abs(o))}%`, month: s, v: ce(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _past() {
    var n;
    const e = this.model, t = ((e == null ? void 0 : e.months) ?? []).filter((o) => o.house.some((r) => r !== null));
    if (!e || !t.length) return g;
    const s = (o, r, l = "") => ({ key: o, name: this._name(o), short: this._name(o, "short"), value: r, text: `${M(r)}${l}`, label: ce(r) }), i = [...t].reverse().map((o) => s(o.key, F(o.house), o.house.includes(null) ? "*" : ""));
    return d`<em-months .bars=${[...i, { ...s(e.today.key, e.totals.month.house), current: !0 }]} .picked=${((n = this._other) == null ? void 0 : n.key) ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${i.some((o) => o.text.endsWith("*")) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  _electricity(e) {
    var n, o, r;
    const t = this.model, s = (t == null ? void 0 : t.ranges.day.house.filter((l) => l !== null).length) ?? 0, i = (t == null ? void 0 : t.totals.day.house) ?? null;
    return d`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${this._status(e)}
      .now=${Bs(e.house)} .day=${ce(i)} .month=${ce(t == null ? void 0 : t.totals.month.house)} .dayCost=${this._cost(t == null ? void 0 : t.money.day.cost)} .monthCost=${this._cost(t == null ? void 0 : t.money.month.cost)}
      .average=${i !== null && s ? Xe(i / Math.max(0.5, s - 1 + Date.now() % 36e5 / 36e5) * 1e3) : ""}
      .values=${this._values("house")} .compare=${{ day: (t == null ? void 0 : t.compare.day.house) ?? null, month: this._ratio(t == null ? void 0 : t.totals.month.house, (n = this._other) == null ? void 0 : n.house) }}
      .other=${((o = this._other) == null ? void 0 : o.house) ?? []} .months=${this._choices} .picked=${((r = this._other) == null ? void 0 : r.key) ?? ""} .range=${this._range("electricity")}></em-carrier>`;
  }
  _values(e) {
    var s;
    const t = (s = this.model) == null ? void 0 : s.ranges;
    return { now: (t == null ? void 0 : t.now[e]) ?? [], day: (t == null ? void 0 : t.day[e]) ?? [], month: (t == null ? void 0 : t.month[e]) ?? [] };
  }
  _volume(e) {
    var y, v, E, $, w;
    const t = this._of(e);
    if (!t.length) return g;
    const s = this.hass.states, i = this.model, n = t.some((A) => {
      var z;
      return /Wh$/.test(((z = s[A.energy_entity ?? ""]) == null ? void 0 : z.attributes.unit_of_measurement) ?? "");
    }), o = (A) => n ? ce(A) : Ni(A, e === "water"), r = t.map((A) => st(s, A.power_entity)).filter((A) => A !== null), l = ((v = s[((y = t.find((A) => A.power_entity)) == null ? void 0 : y.power_entity) ?? ""]) == null ? void 0 : v.attributes.unit_of_measurement) ?? "", c = r.length ? r.reduce((A, z) => A + z, 0) : null, p = i ? i.totals.now[e] : null, [f, u] = c !== null ? [M(c, c >= 100 ? 0 : 1), l] : o(p).split(" "), h = (c ?? p ?? 0) > 0;
    return d`<em-carrier .name=${a(e)} .icon=${Mt[e]} color="var(--em-${e})" .active=${h} .status=${a(h ? "in_use" : "idle")}
      .now=${[f, u ?? ""]} .nowLabel=${c === null ? a("last_hour") : ""} .day=${o(i == null ? void 0 : i.totals.day[e])} .month=${o(i == null ? void 0 : i.totals.month[e])} .dayCost=${this._cost(i == null ? void 0 : i.money.day[e])} .monthCost=${this._cost(i == null ? void 0 : i.money.month[e])}
      .values=${this._values(e)} .compare=${{ day: (i == null ? void 0 : i.compare.day[e]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[e], (E = this._other) == null ? void 0 : E[e]) }}
      .other=${(($ = this._other) == null ? void 0 : $[e]) ?? []} .months=${this._choices} .picked=${((w = this._other) == null ? void 0 : w.key) ?? ""} .range=${this._range(e)}></em-carrier>`;
  }
  _chips(e) {
    var n;
    const t = this.model, s = (o, r, l, c = "") => d`<div class="chip"><ha-icon .icon=${o} style=${c ? `color:${c}` : ""}></ha-icon><span>${r}</span><span class="strong">${l}</span></div>`, i = this._busiest(e);
    return d`<div class="chips">
      ${e.house !== null ? s("mdi:lightning-bolt", a("chip.now"), Xe(e.house), "var(--em-grid)") : g}
      ${t != null && t.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), ce(t.totals.day.solar), "var(--em-solar)") : g}
      ${(n = this.live) != null && n.month_peak_w ? s("mdi:summit", a("chip.peak"), `${M(this.live.month_peak_w / 1e3, 1)} kW`) : g}
      ${(i == null ? void 0 : i.share) != null ? s("mdi:format-columns", i.name, a("chip.load", { pct: `${M(i.share * 100)}%` })) : g}
      ${t && Ps(t, this.config) ? s("mdi:cash", a("chip.cost"), oe(Js(t, this.config, this.live))) : g}
      ${t && t.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), oe(t.money.month.saved)) : g}
    </div>`;
  }
  _use() {
    const e = this.model, t = this._range("use"), s = e == null ? void 0 : e.ranges[t], i = e == null ? void 0 : e.totals[t], n = t === "now", o = (h) => n ? h.map((y) => y === null ? null : y * 12) : h, r = !!(e != null && e.hasSun), l = (h, y, v, E = !1) => d`<div class=${E ? "main" : ""}><i style="background:${h}"></i><span class="muted">${y}</span><b>${ce(v)}</b></div>`, c = i && i.house > 0 ? `${M(i.solarUsed / i.house * 100)}%` : "0%", p = s ? s.import : [], f = t === "month", u = f ? this._other : null;
    return d`<section class="card pad" aria-label=${a("use.title")}>
      <div class="head"><h2>${a(r ? "use.title_solar" : "use.title")}</h2>
        <div class="pickers">${f ? this._monthSelect() : g}<em-segmented .options=${Ee()} .value=${t}></em-segmented></div></div>
      <div class="legend">
        ${l("var(--primary-text-color)", a("use.total"), i == null ? void 0 : i.house, !0)}
        ${r ? [l("var(--em-grid)", a("use.grid"), i == null ? void 0 : i.import), l("var(--em-solar)", a("use.solar"), i == null ? void 0 : i.solarUsed), l("var(--em-export)", a("use.export"), i == null ? void 0 : i.export)] : g}
      </div>
      ${f ? this._soFar() : g}
      ${s ? d`<em-bars .buckets=${s.buckets} .ghost=${u ? { name: this._name(u.key), values: u.house } : void 0} .unit=${n ? "kW" : "kWh"} .summary=${r ? a(`use.covered.${t}`, { pct: c }) : ""}
        .stacks=${r ? [{ name: a("use.solar"), color: "var(--em-solar)", values: o(s.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: o(p) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: o(s.house) }]}
        .below=${r ? { name: a("use.export"), color: "var(--em-export)", values: o(s.export) } : void 0}></em-bars>` : g}
      ${f ? this._past() : g}
    </section>`;
  }
  _peak() {
    const e = this.live;
    if (!e || !this._of("grid").some((u) => u.power_entity)) return g;
    const t = (u) => u == null ? "–" : M(u / 1e3, 1), s = Object.entries(e.months).sort(([u], [h]) => u.localeCompare(h)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((u, [, h]) => u + Math.max(i, h.w), 0) / s.length : null, r = Math.max(i, e.month_peak_w ?? 0) - (e.projected_w ?? 0), l = e.months[e.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(Dt(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", p = Math.max(1, ...s.map(([, u]) => u.w)), f = (u, h, y) => d`<div><div class="muted strong">${u}</div><div class="big"><b>${h}</b><span class="muted">kW</span></div><div class="muted">${y}</div></div>`;
    return d`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${f(a("peak.quarter"), t(e.quarter_w), e.projected_w !== null ? a("peak.expected", { v: `${t(e.projected_w)} kW` }) : "")}
        ${f(a("peak.month"), t(e.month_peak_w), c || (e.month_peak_w ? "" : a("peak.none")))}
        ${f(a("peak.average"), t(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${e.projected_w !== null ? d`<div class="strong">${r > 0 ? a("peak.room", { v: `${t(r)} kW` }) : a("peak.over")}</div>` : g}
      ${s.length ? d`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([u, h]) => `${u} ${t(h.w)}`).join(", ")}">
        ${s.map(([u, h]) => d`<div class=${u === e.month ? "cur" : ""}><div class="fill"><span>${t(h.w)}</span><i style="flex:0 0 ${h.w / p * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${u}-15T12:00:00Z`)).toLocaleDateString(Dt(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? d`. ${a("peak.min", { v: `${M(i / 1e3, 1)} kW` })}` : g}</div>` : g}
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
    var z, D;
    const t = this.config.phases;
    if (!t.length) return g;
    const s = this._busiest(e), i = this.config.settings.fuse_a, n = i || Math.max(1, ...t.map((m) => Math.abs(e.phases[m.id].a ?? 0))), o = ((z = this.model) == null ? void 0 : z.totals.day.phases) ?? {}, r = ((D = this.model) == null ? void 0 : D.totals.month.phases) ?? {}, l = (m) => t.reduce((S, O) => S + (m(O.id) ?? 0), 0), c = this._phasesMeasured, p = c ? this._range("phases") : "now", f = p === "month" ? r : o, u = Math.max(1e-4, ...t.map((m) => f[m.id] ?? 0)), h = [...t].sort((m, S) => (f[S.id] ?? 0) - (f[m.id] ?? 0))[0], y = p === "now" ? s && (i ? a("phase.busiest", { name: s.name, pct: `${M(s.share * 100)}%`, a: M(i) }) : a("phase.busiest_plain", { name: s.name })) : (f[h.id] ?? 0) > 0 && a(p === "day" ? "phase.most_day" : "phase.most_month", { name: h.name, v: ce(f[h.id]) }), v = (m) => M(m, os(m)), E = [
      { key: "now", label: a("phase.current"), cell: (m) => M(e.phases[m].a, 1), sum: "" },
      { key: "w", label: a("phase.now"), cell: (m) => M(e.phases[m].w), sum: M(l((m) => e.phases[m].w)) },
      { key: "v", label: a("phase.voltage"), cell: (m) => M(e.phases[m].v), sum: "" },
      ...c ? [
        { key: "day", label: a("phase.day"), cell: (m) => v(o[m] ?? 0), sum: M(l((m) => o[m]), 2) },
        { key: "month", label: a("phase.month"), cell: (m) => M(r[m], 1), sum: M(l((m) => r[m]), 1) }
      ] : []
    ], $ = E.find((m) => m.key === p), w = E.filter((m) => m !== $), A = (m) => p === "now" ? Math.abs(e.phases[m].a ?? 0) / n : (f[m] ?? 0) / u;
    return d`<section class="card pad" aria-label=${a("phase.title")}>
      <div class="head"><h2>${a("phase.title")}</h2>${c ? d`<em-segmented .options=${Ee()} .value=${p}></em-segmented>` : g}</div>
      ${y ? d`<div class="strong">${y}</div>` : g}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:34%">${$.label}</th>${w.map((m) => d`<th scope="col">${m.label}</th>`)}</tr></thead>
        <tbody>${t.map((m) => d`<tr><th scope="row">${m.name}</th>
          <td><div class="load"><div class="meter"><i style="width:${Math.min(100, A(m.id) * 100)}%"></i></div><span>${$.cell(m.id)}${p === "now" ? " A" : ""}</span></div></td>
          ${w.map((S) => d`<td>${S.cell(m.id)}</td>`)}</tr>`)}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td>${$.sum}</td>${w.map((m) => d`<td>${m.sum}</td>`)}</tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices(e) {
    const t = this.config;
    if (!t.devices.length) return g;
    const s = this.model, i = this._range("devices"), n = (s == null ? void 0 : s.money.month.perKwh) ?? null, o = this._of("grid").length > 0, r = (m, S, O, K, $e, Fe, Me = "") => ({
      id: m,
      name: S,
      icon: O,
      w: K,
      day: $e,
      month: Fe,
      behind: Me,
      at: (i === "now" ? K : i === "day" ? $e : Fe) ?? 0
    }), l = t.devices.map((m) => {
      var S;
      return r(
        m.id,
        m.name,
        ke(m),
        e.devices[m.id],
        (s == null ? void 0 : s.totals.day.devices[m.id]) ?? null,
        (s == null ? void 0 : s.totals.month.devices[m.id]) ?? null,
        m.parent_id ? a("dev.behind", { name: ((S = t.devices.find((O) => O.id === m.parent_id)) == null ? void 0 : S.name) ?? "" }) : ""
      );
    }).sort((m, S) => S.at - m.at);
    o && l.push(r(Xt, a("dev.unmeasured"), "mdi:help-circle-outline", e.unmeasured, (s == null ? void 0 : s.totals.day.unmeasured) ?? null, (s == null ? void 0 : s.totals.month.unmeasured) ?? null));
    const c = { w: e.house, day: (s == null ? void 0 : s.totals.day.house) ?? null, month: (s == null ? void 0 : s.totals.month.house) ?? null }, p = (i === "now" ? c.w : c[i]) ?? 0, f = Math.max(1e-4, ...l.map((m) => m.at)), u = l.find((m) => m.id === this._picked) ?? null, h = s == null ? void 0 : s.ranges[i], y = (m) => i === "now" ? m.map((S) => S === null ? null : S * 12) : m, v = h && u ? u.id === Xt ? h.unmeasured : h.devices[u.id] : null, E = h && v ? h.house.map((m, S) => m === null ? null : Math.max(0, m - (v[S] ?? 0))) : null, $ = !!v && !v.some((m) => (m ?? 0) > 5e-4), w = i === "month" ? this._other : null, A = (m) => w ? m === null ? w.house : m === Xt ? w.unmeasured : w.devices[m] : void 0, z = (m, S) => {
      if (!w) return g;
      const O = this._ratio(S, A(m)), K = A(m) ? St(A(m), s.today) : null;
      return d`<td class="versus" title=${K === null ? "" : `${this._name(w.key)}: ${ce(K)}`}>${O === null ? "–" : Vs(O)}</td>`;
    }, D = (m) => m === i ? "sel" : "";
    return d`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        <div class="pickers">${i === "month" ? this._monthSelect() : g}<em-segmented .options=${Ee()} .value=${i}></em-segmented></div></div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(u == null ? void 0 : u.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${a(`sub.${i}`)}</div></div>
            ${u ? d`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : g}</div>
          ${h ? d`<em-bars .buckets=${h.buckets} .unit=${i === "now" ? "kW" : "kWh"} .ghost=${w ? { name: this._name(w.key), values: A((u == null ? void 0 : u.id) ?? null) ?? [] } : void 0} .lead=${!!v} .summary=${$ ? a("dev.none", { name: u.name }) : ""}
            .stacks=${v ? [{ name: u.name, color: "var(--em-grid)", values: y(v) }, { name: a("dev.rest"), color: "var(--em-rest)", values: y(E) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: y(h.house) }]}></em-bars>` : g}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:36%">${a("dev.device")}</th><th scope="col">${a("dev.now")}</th><th scope="col">${a("dev.day")}</th><th scope="col">${a("dev.month")}</th>${w ? d`<th scope="col">${a("cmp.to", { month: this._name(w.key, "short") })}</th>` : g}
              ${n !== null ? d`<th scope="col">${a("dev.cost", { c: ut() })}</th>` : g}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${l.map((m) => d`<tr class=${(u == null ? void 0 : u.id) === m.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(u == null ? void 0 : u.id) === m.id ? "true" : "false"} @click=${() => this._picked = this._picked === m.id ? null : m.id}>
                <span class="disc ${(m.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${m.icon}></ha-icon></span><span>${m.name}${m.behind ? d`<small>${m.behind}</small>` : g}</span></button></th>
              <td class=${D("now")}>${M(m.w)}</td><td class=${D("day")}>${M(m.day, 2)}</td><td class=${D("month")}>${M(m.month, 1)}</td>${z(m.id, m.month)}
              ${n !== null ? d`<td class=${D("month")}>${M(m.month === null ? null : m.month * n, 2)}</td>` : g}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${m.at / f * 100}%"></i></div><span>${p > 0 ? `${M(m.at / p * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${M(c.w)}</td><td>${M(c.day, 2)}</td><td>${M(c.month, 1)}</td>${z(null, c.month)}
              ${n !== null ? d`<td>${M(c.month === null ? null : c.month * n, 2)}</td>` : g}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  _costs() {
    var t;
    const e = this.model;
    return e ? Ps(e, this.config) ? d`<em-costs .config=${this.config} .model=${e} .live=${this.live} .other=${this._other} .months=${this._choices} .range=${this._range("costs")}></em-costs>` : (t = this.hass.user) != null && t.is_admin && this.config.sources.some((s) => s.kind !== "solar") ? d`<section class="card pad"><h2>${a("cost.title")}</h2><div class="muted">${a("cost.empty")}</div></section>` : g : g;
  }
  /** The appliances you want to hear about, and what each one is waiting for. */
  _tips() {
    var s;
    const e = ((s = this.live) == null ? void 0 : s.advice) ?? {}, t = this.config.devices.filter((i) => e[i.id]);
    return t.length ? d`<section class="card pad"><h2>${a("tip.title")}</h2><div class="tips">${t.map((i) => {
      const n = e[i.id], o = n.state.startsWith("good"), r = n.need_w * (this.config.settings.advice_solar_pct ?? 80) / 100;
      return d`<div class="tip"><span class="disc ${o ? "go" : n.state === "running" ? "on" : ""}"><ha-icon .icon=${ke(i)}></ha-icon></span>
        <div><div class="strong">${i.name}</div><div class=${o ? "strong" : "muted"}>${a(`tip.${n.state}`, { free: Xe(n.surplus_w ?? 0), need: Xe(r) })}</div></div></div>`;
    })}</div></section>` : g;
  }
  _flow(e) {
    var n;
    const t = this._range("flow"), s = t === "now" ? null : (n = this.model) == null ? void 0 : n.totals[t], i = { import: null, export: 0, solar: 0, house: null, devices: {}, unmeasured: null, phases: {} };
    return d`<em-flow .live=${t === "now" ? e : s ? { ...i, ...s, phases: {} } : i} .range=${t} .devices=${this.config.devices}
      .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>`;
  }
  _card(e, t) {
    const s = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    switch (e) {
      case "electricity":
        return s ? this._electricity(t) : g;
      case "gas":
      case "water":
        return this._volume(e);
      case "flow":
        return s ? this._flow(t) : g;
      case "use":
        return s ? this._use() : g;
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
    var t;
    switch (e) {
      case "electricity":
      case "gas":
      case "water":
        return a(e);
      case "flow":
        return a("flow.title");
      case "use":
        return a((t = this.model) != null && t.hasSun ? "use.title_solar" : "use.title");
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
  _grip(e, t, s, i) {
    const n = this._title(e), o = e === "phases" && !this._phasesMeasured ? [] : t;
    return d`<div class="grip"><ha-icon icon="mdi:drag"></ha-icon><span class="name">${n}</span>
      ${o.length ? g : d`<span class="muted always">${a("edit.no_view")}</span>`}
      <button class="icon" ?disabled=${s} aria-label="${a("set.up")}: ${n}" title=${a("set.up")} @click=${() => this._step(e, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
      <button class="icon" ?disabled=${i} aria-label="${a("set.down")}: ${n}" title=${a("set.down")} @click=${() => this._step(e, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
      ${o.length ? d`<em-segmented aria-label="${a("f.default_range")}: ${n}" .options=${Ee().filter((r) => o.includes(r.value))} .value=${this._range(e)}></em-segmented>` : g}</div>`;
  }
  render() {
    const e = Gi(this.config, this.hass.states, this.model), t = this.editing, s = t ? Oe(this.layout.card_order) : this._dom, i = this._dom.map((o) => ({ ...mt.find((r) => r.id === o), content: this._card(o, e) })).filter((o) => o.content !== g), n = s.filter((o) => i.some((r) => r.id === o));
    return d`
      ${t ? d`<div class="hint"><span>${a("edit.hint")}</span><button class="text" @click=${() => this.layout = { card_order: Oe([]), card_views: {} }}>${a("edit.reset")}</button></div>` : this._chips(e)}
      <div class="cards ${t ? "edit" : ""}">${tn(i, (o) => o.id, ({ id: o, size: r, views: l, content: c }) => d`
        <div class="cell ${r} ${this._dragged === o ? "dragged" : ""}" data-card=${o} style=${this._dragged ? `order:${s.indexOf(o)}` : ""}
          @value-changed=${(p) => this._setRange(o, p.detail.value)} @pointerdown=${(p) => this._hold(p, o)}>
          ${t ? this._grip(o, l, o === n[0], o === n[n.length - 1]) : g}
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
    return t ? [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((i) => Object.entries(i).filter(([n, o]) => n.endsWith("_entity") && o).map(([, n]) => n)).some((i) => t.states[i] !== this.hass.states[i]) : !0;
  }
};
J.styles = [
  Z,
  he,
  Ks,
  H`
      :host { display: flex; flex-direction: column; gap: 14px; font-variant-numeric: tabular-nums; }
      .chips { display: flex; flex-wrap: wrap; gap: 8px; }
      .chip { display: flex; align-items: center; gap: 7px; min-height: 34px; box-sizing: border-box; padding: 5px 14px 5px 10px; border: 1px solid var(--em-border); border-radius: 17px; background: var(--em-surface); font-size: 14px; --mdc-icon-size: 18px; }
      .chip ha-icon { color: var(--secondary-text-color); }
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
      .legend .main b { font-size: 34px; font-weight: 300; line-height: 1.15; }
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
ie([
  _({ attribute: !1 })
], J.prototype, "hass", 2);
ie([
  _({ attribute: !1 })
], J.prototype, "config", 2);
ie([
  _({ attribute: !1 })
], J.prototype, "live", 2);
ie([
  _({ attribute: !1 })
], J.prototype, "model", 2);
ie([
  _({ type: Boolean })
], J.prototype, "editing", 2);
ie([
  C()
], J.prototype, "_ranges", 2);
ie([
  C()
], J.prototype, "layout", 2);
ie([
  C()
], J.prototype, "_dragged", 2);
ie([
  Wt(".cards")
], J.prototype, "_cards", 2);
ie([
  C()
], J.prototype, "_picked", 2);
ie([
  C()
], J.prototype, "_month", 2);
J = ie([
  G("em-overview")
], J);
var xn = Object.defineProperty, kn = Object.getOwnPropertyDescriptor, ue = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? kn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && xn(t, s, n), n;
};
let En = 0;
const kt = 40;
let se = class extends U {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++En}`;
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
    const s = Math.min(t.length, kt) - 1;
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
    return d`<span class="label" id="${this._id}-l">${this.label}</span>
      <div class="box">
        ${this._open || !this.value ? d`<input role="combobox" aria-labelledby="${this._id}-l" aria-expanded=${this._open ? "true" : "false"} aria-controls="${this._id}-o" autocomplete="off" placeholder=${a("pick.search")} .value=${this._query}
              aria-activedescendant=${this._open && s.length ? `${this._id}-${this._index}` : ""}
              @focus=${() => {
      this._open || (this._open = !0, this._index = 0);
    }} @blur=${() => this._open = !1}
              @input=${(i) => {
      this._query = i.target.value, this._index = 0, this._open = !0;
    }}
              @keydown=${(i) => this._key(i, s)} />` : d`<button class="chosen" aria-labelledby="${this._id}-l ${this._id}-v" id="${this._id}-v" @click=${this._show}>
              <span>${(e == null ? void 0 : e.attributes.friendly_name) ?? this.value}</span>
              <span class="id ${e ? "" : "bad"}">${e ? `${this.value} · ${t(e)}` : a("set.missing", { id: this.value })}</span></button>`}
        ${this.value ? d`<button class="icon" title=${a("pick.clear")} aria-label=${a("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : g}
      </div>
      ${this._open ? d`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(i) => i.preventDefault()}>
        ${s.slice(0, kt).map((i, n) => d`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${t(i)}</div></div>`)}
        ${s.length > kt ? d`<div class="foot">${a("pick.more", { n: s.length - kt })}</div>` : g}
        ${s.length ? g : d`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? d`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : g}
      </div>` : g}
      ${this.helper ? d`<div class="help">${this.helper}</div>` : g}`;
  }
};
se.styles = [
  Z,
  he,
  H`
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
ue([
  _({ attribute: !1 })
], se.prototype, "hass", 2);
ue([
  _()
], se.prototype, "label", 2);
ue([
  _()
], se.prototype, "helper", 2);
ue([
  _({ attribute: !1 })
], se.prototype, "value", 2);
ue([
  _({ attribute: !1 })
], se.prototype, "units", 2);
ue([
  C()
], se.prototype, "_open", 2);
ue([
  C()
], se.prototype, "_query", 2);
ue([
  C()
], se.prototype, "_index", 2);
ue([
  C()
], se.prototype, "_all", 2);
se = ue([
  G("em-entity-picker")
], se);
var An = Object.defineProperty, Sn = Object.getOwnPropertyDescriptor, Lt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Sn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && An(t, s, n), n;
};
let it = class extends U {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.label = "";
  }
  render() {
    return d`<button role="switch" aria-label=${this.label} aria-checked=${this.checked ? "true" : "false"} ?disabled=${this.disabled}
      @click=${(e) => {
      e.stopPropagation(), this.checked = !this.checked, this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: !0, composed: !0 }));
    }}></button>`;
  }
};
it.styles = [
  Z,
  H`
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
Lt([
  _({ type: Boolean, reflect: !0 })
], it.prototype, "checked", 2);
Lt([
  _({ type: Boolean, reflect: !0 })
], it.prototype, "disabled", 2);
Lt([
  _()
], it.prototype, "label", 2);
it = Lt([
  G("em-toggle")
], it);
var Mn = Object.defineProperty, zn = Object.getOwnPropertyDescriptor, Ut = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? zn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Mn(t, s, n), n;
};
let nt = class extends U {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(e, t) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: e, value: t } }));
  }
  _field(e) {
    if (e.show === !1) return g;
    const t = this.data[e.key], s = e.helper ? d`<span class="help">${e.helper}</span>` : g, i = (n) => n.target.value;
    switch (e.kind) {
      case "entity":
        return d`<em-entity-picker .hass=${this.hass} .label=${e.label} .helper=${e.helper ?? ""} .units=${e.units ?? []} .value=${t ?? null} @value-changed=${(n) => this._emit(e.key, n.detail.value)}></em-entity-picker>`;
      case "bool":
        return d`<div class="bool"><span>${e.label}${s}</span><em-toggle .label=${e.label} .checked=${!!t} @change=${(n) => this._emit(e.key, n.detail.checked)}></em-toggle></div>`;
      case "select":
        return d`<label>${e.label}<span class="in"><select @change=${(n) => this._emit(e.key, i(n) || null)}>
          ${e.options.map((n) => d`<option value=${n.value} .selected=${(t ?? "") === n.value}>${n.label}</option>`)}</select></span>${s}</label>`;
      case "number":
        return d`<label>${e.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${e.step ?? "any"} .value=${t ?? ""}
          @input=${(n) => {
          const o = i(n);
          this._emit(e.key, o === "" || Number.isNaN(Number(o)) ? null : Number(o));
        }} />${e.unit ? d`<span class="unit">${e.unit}</span>` : g}</span>${s}</label>`;
      case "icon":
        return d`<div class="field">${e.label}<div class="icons">${e.icons.map((n) => d`<button type="button" title=${n} aria-label=${n.replace("mdi:", "")} aria-pressed=${n === t ? "true" : "false"} @click=${() => this._emit(e.key, n)}><ha-icon .icon=${n}></ha-icon></button>`)}</div></div>`;
      case "time":
        return d`<label>${e.label}<span class="in"><input type="time" .value=${t ?? ""} @change=${(n) => {
          i(n) && this._emit(e.key, i(n));
        }} /></span>${s}</label>`;
      case "note":
        return d`<div class="field">${e.label}</div>`;
      default:
        return d`<label>${e.label}<span class="in"><input type="text" .value=${t ?? ""} @input=${(n) => this._emit(e.key, i(n))} /></span>${s}</label>`;
    }
  }
  render() {
    return this.fields.map((e) => this._field(e));
  }
};
nt.styles = [
  Z,
  he,
  H`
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
Ut([
  _({ attribute: !1 })
], nt.prototype, "hass", 2);
Ut([
  _({ attribute: !1 })
], nt.prototype, "fields", 2);
Ut([
  _({ attribute: !1 })
], nt.prototype, "data", 2);
nt = Ut([
  G("em-form")
], nt);
var Cn = Object.defineProperty, jn = Object.getOwnPropertyDescriptor, Be = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? jn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Cn(t, s, n), n;
};
let _e = class extends U {
  constructor() {
    super(...arguments), this.icon = "", this.heading = "", this.secondary = "", this.value = "", this.clickable = !1, this.variant = "";
  }
  render() {
    return d`<div class="row ${this.clickable ? "click" : ""}" @click=${this._click}>
      ${this.icon ? d`<div class="ic"><ha-icon .icon=${this.icon}></ha-icon></div>` : g}
      <div class="text">
        <div class="h">${this.heading}</div>
        ${this.secondary ? d`<div class="s">${this.secondary}</div>` : g}
      </div>
      ${this.value ? d`<div class="v">${this.value}</div>` : g}
      <slot></slot>
      ${this.clickable ? d`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : g}
    </div>`;
  }
  _click() {
    this.clickable && this.dispatchEvent(new CustomEvent("row-click", { bubbles: !0, composed: !0 }));
  }
};
_e.styles = [
  Z,
  H`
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
Be([
  _()
], _e.prototype, "icon", 2);
Be([
  _()
], _e.prototype, "heading", 2);
Be([
  _()
], _e.prototype, "secondary", 2);
Be([
  _()
], _e.prototype, "value", 2);
Be([
  _({ type: Boolean })
], _e.prototype, "clickable", 2);
Be([
  _({ reflect: !0 })
], _e.prototype, "variant", 2);
_e = Be([
  G("em-list-row")
], _e);
var On = Object.defineProperty, Pn = Object.getOwnPropertyDescriptor, rt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Pn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && On(t, s, n), n;
};
let Se = class extends U {
  constructor() {
    super(...arguments), this._error = "", this._tested = "", this._queue = Promise.resolve(), this._toggle = (e, t, s) => s ? [...e.filter((i) => i !== t), t] : e.filter((i) => i !== t);
  }
  async connectedCallback() {
    super.connectedCallback();
    try {
      this._me = await Es(this.hass);
    } catch (e) {
      this._error = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  /** Show it at once and save one change after the other. */
  _save(e) {
    this._me = { ...this._me, ...e }, this._error = this._tested = "", this.dispatchEvent(new CustomEvent("saving")), this._queue = this._queue.then(async () => {
      try {
        await ji(this.hass, e), this.dispatchEvent(new CustomEvent("saved"));
      } catch (t) {
        this._error = (t == null ? void 0 : t.message) ?? String(t), this.dispatchEvent(new CustomEvent("failed")), this._me = await Es(this.hass).catch(() => this._me);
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
      const { sent: e } = await Oi(this.hass);
      this._tested = a(e ? "me.test_ok" : "me.test_none");
    } catch (e) {
      this._tested = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  render() {
    var r;
    const e = this._me, t = this._error ? d`<div class="err" role="alert">${this._error}</div>` : g;
    if (!e) return t;
    const s = this.config.devices.filter((l) => l.advice), i = (r = this.hass.user) == null ? void 0 : r.is_admin, n = e.services.filter((l) => !e.targets.some((c) => c.service === l)).map((l) => ({ service: l, name: l.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " "), mine: !1 })), o = [...e.targets, ...n];
    return d`<section class="card pad">
      <div class="main"><h2>${a("me.title")}</h2><em-toggle .label=${a("me.title")} .checked=${e.enabled} @change=${(l) => this._enable(l.detail.checked)}></em-toggle></div>
      <p class="text">${a("me.text")}</p>
      ${t}
      ${s.length ? g : d`<div class="warn">${a(i ? "me.no_appliances_admin" : "me.no_appliances")}</div>`}
      ${e.enabled ? d`
        ${s.length ? d`<h3>${a("me.appliances")}</h3><div class="rows">${s.map((l) => d`<em-list-row .icon=${ke(l)} .heading=${l.name}>
          <em-toggle .label=${l.name} .checked=${!e.muted.includes(l.id)} @change=${(c) => this._save({ muted: this._toggle(e.muted, l.id, !c.detail.checked) })}></em-toggle></em-list-row>`)}</div>` : g}
        <h3>${a("me.phones")}</h3>
        ${o.length ? d`<div class="rows">${o.map((l) => d`<em-list-row .icon=${l.service.includes("mobile_app_") ? "mdi:cellphone" : "mdi:bell-outline"} .heading=${l.name} .secondary=${l.mine ? a("me.mine") : ""}>
          <em-toggle .label=${l.name} .checked=${e.services.includes(l.service)} @change=${(c) => this._save({ services: this._toggle(e.services, l.service, c.detail.checked) })}></em-toggle></em-list-row>`)}</div>
          ${e.services.length ? g : d`<div class="warn">${a("me.pick_phone")}</div>`}` : d`<div class="warn">${a("me.no_phone")}</div>`}
        <em-form class="hours" .hass=${this.hass} .data=${e} .fields=${[
      { key: "from", kind: "time", label: a("me.from") },
      { key: "until", kind: "time", label: a("me.until") }
    ]} @value-changed=${(l) => this._save({ [l.detail.key]: l.detail.value })}></em-form>
        <div><button class="outline" ?disabled=${!e.services.length} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${a("me.test")}</button></div>
        ${this._tested ? d`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : g}` : g}
    </section>`;
  }
};
Se.styles = [
  Z,
  he,
  H`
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
rt([
  _({ attribute: !1 })
], Se.prototype, "hass", 2);
rt([
  _({ attribute: !1 })
], Se.prototype, "config", 2);
rt([
  C()
], Se.prototype, "_me", 2);
rt([
  C()
], Se.prototype, "_error", 2);
rt([
  C()
], Se.prototype, "_tested", 2);
Se = rt([
  G("em-notifications")
], Se);
const Ds = (e) => new Set(e.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function zt(e, t) {
  var o, r;
  const s = (r = (o = e.entities) == null ? void 0 : o[t]) == null ? void 0 : r.device_id;
  if (!s) return null;
  const i = Ds(t), n = Object.values(e.states).filter((l) => {
    var c, p;
    return l.entity_id !== t && ((p = (c = e.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : p.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = Ds(l.entity_id), p = [...c].filter((f) => i.has(f)).length;
    return { id: l.entity_id, score: p - (c.size - p) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const Qt = (e, t) => {
  var s;
  return String(((s = e.states[t]) == null ? void 0 : s.attributes.friendly_name) ?? t);
}, Ct = (e) => e.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || e;
function Dn(e, t, s, i) {
  var p, f, u;
  const n = /* @__PURE__ */ new Set();
  for (const h of s.sources) for (const y of [h.energy_entity, h.export_energy_entity]) y && n.add(y);
  for (const h of s.devices) h.energy_entity && n.add(h.energy_entity);
  const o = [], r = (h) => ({ price: (h == null ? void 0 : h.number_energy_price) ?? null, price_entity: (h == null ? void 0 : h.entity_energy_price) ?? null }), l = (h) => {
    const y = h.energy_entity ?? h.export_energy_entity;
    y && !n.has(y) && (n.add(y), o.push(h));
  };
  for (const h of (e == null ? void 0 : e.energy_sources) ?? [])
    if (h.type === "grid") {
      const y = h.flow_from ?? (h.stat_energy_from ? [h] : []), v = h.flow_to ?? (h.stat_energy_to ? [{ stat_energy_to: h.stat_energy_to, number_energy_price: h.number_energy_price_export, entity_energy_price: h.entity_energy_price_export }] : []), E = ((p = h.power) == null ? void 0 : p[0]) ?? h, $ = E.power_config ?? {}, w = $.stat_rate_from ? { power_entity: $.stat_rate_from, export_power_entity: $.stat_rate_to } : $.stat_rate_inverted ? { power_entity: $.stat_rate_inverted, power_inverted: !0 } : { power_entity: $.stat_rate ?? E.stat_rate ?? null }, A = Math.max(y.length, v.length);
      for (let z = 0; z < A; z++) {
        const D = ((f = y[z]) == null ? void 0 : f.stat_energy_from) ?? null, m = ((u = v[z]) == null ? void 0 : u.stat_energy_to) ?? null, S = r(v[z]), O = z === 0 ? w.power_entity ? w : { power_entity: D && A === 1 ? zt(t, D) : null } : {};
        l({
          kind: "grid",
          name: A > 1 && D ? Ct(Qt(t, D)) : i("grid"),
          energy_entity: D,
          export_energy_entity: m && !n.has(m) ? m : null,
          ...r(y[z]),
          export_price: S.price,
          export_price_entity: S.price_entity,
          ...O
        });
      }
    } else if (["solar", "gas", "water"].includes(h.type) && h.stat_energy_from) {
      const y = e.energy_sources.filter((v) => v.type === h.type).length > 1;
      l({
        kind: h.type,
        name: y ? Ct(Qt(t, h.stat_energy_from)) : i(h.type),
        energy_entity: h.stat_energy_from,
        power_entity: h.stat_rate ?? (h.type === "solar" ? zt(t, h.stat_energy_from) : null),
        ...h.type === "solar" ? {} : r(h)
      });
    }
  const c = [];
  for (const h of (e == null ? void 0 : e.device_consumption) ?? []) {
    if (!h.stat_consumption || n.has(h.stat_consumption)) continue;
    n.add(h.stat_consumption);
    const y = h.name || Ct(Qt(t, h.stat_consumption));
    c.push({ name: y, icon: Tt(y), energy_entity: h.stat_consumption, power_entity: h.stat_rate ?? zt(t, h.stat_consumption) });
  }
  return { sources: o, devices: c };
}
function Tn(e, t) {
  const s = new Map(t.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (e == null ? void 0 : e.device_consumption) ?? []) {
    const o = s.get(n.stat_consumption), r = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    o && r && !o.parent_id && i.push({ ...o, parent_id: r.id });
  }
  return i;
}
var Nn = Object.defineProperty, Wn = Object.getOwnPropertyDescriptor, ye = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Wn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Nn(t, s, n), n;
};
let re = class extends U {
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
    return d`<dialog aria-label=${this.heading} @cancel=${(e) => {
      e.preventDefault(), this._fire("closed");
    }}>
      <h2>${this.heading}</h2>
      <div class="body"><slot></slot>${this.error ? d`<div class="err" role="alert">${this.error}</div>` : g}</div>
      <div class="actions">
        ${this.removable ? d`<button class="text danger" ?disabled=${this.busy} @click=${() => this._sure ? this._fire("remove") : this._sure = !0}>${a(this._sure ? "delete_sure" : "delete")}</button>` : g}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${a("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || a("save")}</button>
      </div>
    </dialog>`;
  }
};
re.styles = [
  Z,
  he,
  H`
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
ye([
  _()
], re.prototype, "heading", 2);
ye([
  _()
], re.prototype, "saveLabel", 2);
ye([
  _({ type: Boolean })
], re.prototype, "busy", 2);
ye([
  _({ type: Boolean })
], re.prototype, "canSave", 2);
ye([
  _({ type: Boolean })
], re.prototype, "removable", 2);
ye([
  _()
], re.prototype, "error", 2);
ye([
  C()
], re.prototype, "_sure", 2);
ye([
  Wt("dialog")
], re.prototype, "_dialog", 2);
re = ye([
  G("em-dialog")
], re);
var Ln = Object.defineProperty, Un = Object.getOwnPropertyDescriptor, be = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Un(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Ln(t, s, n), n;
};
const jt = ["W", "kW", "MW", "mW"], Xs = ["kWh", "Wh", "MWh", "GJ", "MJ"], Rn = ["m³", "L", "ft³", "CCF", "gal", ...Xs], Hn = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...jt];
let ae = class extends U {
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
    const { collection: e, data: t } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (f, u, h) => ({ key: f, kind: "entity", label: u, helper: h, units: Xs }), n = (f, u, h) => ({ key: f, kind: "entity", label: u, helper: h, units: jt });
    if (e === "devices") {
      const f = this.config.devices.filter((u) => u.id !== t.id && u.parent_id !== t.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: t.icon && !Jt.includes(t.icon) ? [t.icon, ...Jt] : Jt },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: f.length > 0, options: [{ value: "", label: a("f.none") }, ...f.map((u) => ({ value: u.id, label: u.name }))] },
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
    const o = t.kind, r = o === "grid", l = r || o === "solar", c = (f, u) => ({ key: f, kind: "number", label: u, unit: ut(), show: !(f === "price" && o === "solar") && (f === "price" || r) }), p = (f, u, h) => ({ key: f, kind: "entity", label: u, helper: h, units: this._priceUnits(), show: !(f === "price_entity" && o === "solar") && (f === "price_entity" || r) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((f) => ({ value: f, label: a(`kind.${f}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), r ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: Hn },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: r && !!t.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: r },
      l ? i("energy_entity", a(r ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: Rn },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: r },
      c("price", a("f.price", { unit: l ? "kWh" : "m³" })),
      p("price_entity", a("f.price_entity"), a("f.price_entity.help")),
      c("export_price", a("f.export_price")),
      p("export_price_entity", a("f.export_price_entity"))
    ];
  }
  _priceUnits() {
    const e = new Set(Object.values(this.hass.states).map((t) => t.attributes.unit_of_measurement).filter((t) => typeof t == "string" && /\/(kWh|MWh|m³|L)$/.test(t)));
    return e.size ? [...e] : [];
  }
  /** Fill in what follows from the sensor: name, icon, and the power sensor that belongs to a meter. */
  _change(e, t) {
    var o;
    const { collection: s, data: i } = this._edit, n = { ...i, [e]: t };
    if (t && (e === "power_entity" || e === "energy_entity") && s !== "phases") {
      const r = (o = this.hass.states[t]) == null ? void 0 : o.attributes.friendly_name;
      !n.name && r && (n.name = Ct(r)), e === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = zt(this.hass, t));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === Tt(i.name)) && (n.icon = Tt(n.name)), this._edit = { collection: s, data: n };
  }
  get _canSave() {
    var i;
    const { collection: e, data: t } = this._edit;
    return Object.entries(t).some(([n, o]) => n.endsWith("_entity") && !n.includes("price") && o) && (e === "sources" || !!((i = t.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: e, data: t } = this._edit, s = { ...t };
    e === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(Ge(this.hass, e, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: e, data: t } = this._edit;
    await this._run(Mi(this.hass, e, t.id)) && (this._edit = null);
  }
  _move(e, t, s) {
    const i = this.config[e].map((n) => n.id);
    [i[t], i[t + s]] = [i[t + s], i[t]], this._run(zi(this.hass, e, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let e = null;
    try {
      e = await Di(this.hass);
    } catch {
    }
    this._import = { prefs: e, found: Dn(e, this.hass, this.config, (t) => a(`kind.${t}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: e, found: t, off: s } = this._import, i = t.sources.filter((o, r) => !s.has(`s${r}`)), n = t.devices.filter((o, r) => !s.has(`d${r}`));
    if (!(i.length && !await this._run(Ge(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(Ge(this.hass, "devices", n))) return;
        const o = Tn(e, this.config.devices);
        if (o.length && !await this._run(Ge(this.hass, "devices", o))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: e, off: t, prefs: s } = this._import, i = e.sources.length + e.devices.length, n = (r) => {
      const l = new Set(t);
      l.delete(r) || l.add(r), this._import = { ...this._import, off: l };
    }, o = (r, l, c) => d`<label class="pick"><input type="checkbox" .checked=${!t.has(r)} @change=${() => n(r)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? g : d`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return d`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > t.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${e.sources.length ? d`<h3>${a("set.sources")}</h3>${e.sources.map((r, l) => o(`s${l}`, Mt[r.kind], r))}` : g}
      ${e.devices.length ? d`<h3>${a("set.devices")}</h3>${e.devices.map((r, l) => o(`d${l}`, ke(r), r))}` : g}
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
    const o = e.power_entity ?? ("current_entity" in e ? e.current_entity : null) ?? e.energy_entity ?? t[0], r = this.hass.states[o];
    return { text: r ? `${r.attributes.friendly_name ?? o}: ${r.state} ${r.attributes.unit_of_measurement ?? ""}` : o, warn: !1 };
  }
  _list(e, t, s) {
    const i = this.config[e];
    return d`<section class="card pad">
      <h2>${a(`set.${e}`)}</h2>
      <p class="text">${a(`set.${e}_text`)}</p>
      ${i.length ? d`<div class="rows">${i.map((n, o) => {
      var c;
      const r = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((p) => p.id === n.parent_id)) == null ? void 0 : c.name : null;
      return d`<em-list-row .icon=${t(n)} .heading=${n.name} .secondary=${l ? `${r.text} (${a("dev.behind", { name: l })})` : r.text} .variant=${r.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: e, data: { ...n } };
      }}>
          <span class="move" @click=${(p) => p.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${o === 0 || this._busy} @click=${() => this._move(e, o, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${o === i.length - 1 || this._busy} @click=${() => this._move(e, o, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : g}
      <div><button class="outline" @click=${() => this.add(e)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  // ---- prices ----
  /** What a meter costs per kWh or m³, in words. */
  _priceText(e) {
    var r;
    const t = (l, c) => {
      var f;
      if (!c) return l;
      const p = st(this.hass.states, c);
      return p === null ? null : p * Gs((f = this.hass.states[c]) == null ? void 0 : f.attributes.unit_of_measurement);
    };
    if (e.price === null && !e.price_entity) return { text: a("set.no_price"), warn: !1 };
    const s = t(e.price, e.price_entity);
    if (s === null) return { text: a("set.price_waiting"), warn: !0 };
    const i = e.kind !== "grid" && !/Wh$/.test(((r = this.hass.states[e.energy_entity ?? ""]) == null ? void 0 : r.attributes.unit_of_measurement) ?? ""), n = e.kind === "grid" ? t(e.export_price, e.export_price_entity) : null, o = a(e.price_entity ? "set.price_sensor" : "set.price_from", { v: As(s), unit: i ? "m³" : "kWh" });
    return { text: n === null ? o : `${o}; ${a("set.price_export", { v: As(n) })}`, warn: !1 };
  }
  _prices() {
    const e = this.config.sources.filter((i) => i.kind !== "solar"), t = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") }, s = t.price_entity ? e.filter((i) => i.kind === "grid" && i.price_entity !== t.price_entity) : [];
    return d`<section class="card pad">
        <h2>${a("set.prices")}</h2>
        <p class="text">${a("set.prices_text")}</p>
        ${e.length ? d`<div class="rows">${e.map((i) => {
      const n = this._priceText(i);
      return d`<em-list-row .icon=${i.icon || Mt[i.kind]} .heading=${i.name} .secondary=${n.text} .variant=${n.warn ? "warn" : ""} clickable
            @row-click=${() => {
        this._error = "", this._edit = { collection: "sources", data: { ...i } };
      }}></em-list-row>`;
    })}</div>` : g}
        ${s.length ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(Ge(this.hass, "sources", s.map((i) => ({ id: i.id, ...t }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.solarmind")}</button></div>` : g}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
      { key: "capacity_price_kw_year", kind: "number", label: a("f.capacity"), helper: a("f.capacity.help"), unit: ut(), step: 0.01 }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  // ---- smart notifications ----
  _advice() {
    const e = this.config.settings, t = this.config.devices.filter((i) => i.power_entity && (i.advice || /dishwasher|washing-machine|tumble-dryer/.test(ke(i)))), s = this._fromSolarMind("surplus");
    return d`<section class="card pad">
        <h2>${a("set.advice")}</h2>
        <p class="text">${a("set.advice_text")}</p>
        ${t.length ? d`<div class="rows">${t.map((i) => d`<em-list-row .icon=${ke(i)} .heading=${i.name} clickable
            .secondary=${i.advice ? a("set.advice_on", { w: Xe((i.advice_power_w ?? 2e3) * (e.advice_solar_pct ?? 80) / 100) }) : a("set.advice_off")}
            @row-click=${() => {
      this._error = "", this._edit = { collection: "devices", data: { ...i } };
    }}>
            <em-toggle .label="${a("set.advice")}: ${i.name}" .checked=${i.advice} .disabled=${this._busy} @click=${(n) => n.stopPropagation()}
              @change=${(n) => this._run(Ge(this.hass, "devices", [{ id: i.id, advice: n.detail.checked }]))}></em-toggle></em-list-row>`)}</div>` : d`<div class="muted" style="font-size:14px">${a("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "surplus_entity", kind: "entity", label: a("f.surplus"), helper: a("f.surplus.help"), units: jt }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
        ${s && e.surplus_entity !== s ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", s)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.surplus_solarmind")}</button></div>` : g}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "advice_solar_pct", kind: "number", label: a("f.advice_solar_pct"), unit: "%", step: 5 },
      { key: "advice_price", kind: "number", label: a("f.advice_price"), helper: a("f.advice_price.help"), unit: ut(), step: 0.01 },
      { key: "advice_peak", kind: "bool", label: a("f.advice_peak") }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  _general() {
    const e = this.config.settings;
    return d`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...e, _min: e.peak_min_w / 1e3 }} .fields=${[
      { key: "default_range", kind: "select", label: a("f.default_range"), helper: a("f.default_range.help"), options: Ee() },
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: jt },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(t) => this._setting(t.detail.key, t.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var o;
    const e = ((o = this.live) == null ? void 0 : o.month) ?? this.config.live.month, [t, s] = e.split("-").map(Number), i = Array.from({ length: 11 }, (r, l) => new Date(Date.UTC(t, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), n = (this.live ?? this.config.live).months;
    return d`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((r) => d`<label>${(/* @__PURE__ */ new Date(`${r}-15T12:00:00Z`)).toLocaleDateString(Dt(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[r] ? String(n[r].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(Ci(this.hass, r, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(e, t) {
    Object.assign(this._pending, e === "_min" ? { peak_min_w: Math.round((t ?? 0) * 1e3) } : { [e]: t }), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      const s = this._pending;
      this._pending = {}, this._run(Is(this.hass, s));
    }, 600);
  }
  render() {
    const e = this._edit, t = e && !e.data.id, s = (e == null ? void 0 : e.collection) === "sources" ? "source" : (e == null ? void 0 : e.collection) === "phases" ? "phase" : "device";
    return d`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || Mt[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", ke, a("set.add_device"))}
          ${this._prices()}
          ${this._advice()}
          ${this._peaks()}
        </div>
      </div>
      ${e ? d`<em-dialog .heading=${t ? a(`set.new_${s}`) : e.data.name || a("set.edit")} .saveLabel=${t ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!t}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${e.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : g}
      ${this._import ? this._importDialog() : g}`;
  }
};
ae.styles = [
  Z,
  he,
  H`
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
be([
  _({ attribute: !1 })
], ae.prototype, "hass", 2);
be([
  _({ attribute: !1 })
], ae.prototype, "config", 2);
be([
  _({ attribute: !1 })
], ae.prototype, "live", 2);
be([
  _({ attribute: !1 })
], ae.prototype, "noStats", 2);
be([
  C()
], ae.prototype, "_edit", 2);
be([
  C()
], ae.prototype, "_busy", 2);
be([
  C()
], ae.prototype, "_error", 2);
be([
  C()
], ae.prototype, "_import", 2);
ae = be([
  G("em-settings")
], ae);
var In = Object.defineProperty, Vn = Object.getOwnPropertyDescriptor, X = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Vn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && In(t, s, n), n;
};
const Bn = 6e4;
let q = class extends U {
  constructor() {
    super(...arguments), this.narrow = !1, this._model = null, this._tab = "overview", this._save = "", this._editing = !1, this._error = "", this._statsError = "", this._noStats = [], this._started = !1, this._load = 0, this._wantHistory = !1, this._visible = () => {
      document.hidden || this._refresh();
    }, this._monthView = () => {
      this._wantHistory || (this._wantHistory = !0, this._refresh());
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
    this._started = !0, Li(this.hass.language), Ti(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, Bn);
    try {
      this._setConfig(await Si(this.hass));
      const e = await Pi(this.hass, (t) => this._live = t);
      this.isConnected ? this._unsub = e : e();
    } catch (e) {
      this._error = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  _setConfig(e) {
    this._error = "", this._config = e, this._live = e.live, this._refresh();
  }
  /** A year of days is a lot to read, so only once someone looks at a month, and then once: it no longer changes. */
  _earlier(e, t, s) {
    var r;
    if (!this._wantHistory) return Promise.resolve({});
    const { from: i, to: n } = Ii(t, s), o = `${i} ${e.join()}`;
    if (((r = this._history) == null ? void 0 : r.key) !== o) {
      const l = $t(this.hass, e, new Date(i), "day", new Date(n)).catch(() => (this._history = void 0, {}));
      this._history = { key: o, stats: l };
    }
    return this._history.stats;
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const e = this._config;
    if (!e) return;
    const t = ++this._load, s = Ri(e), i = this.hass.config.time_zone, n = Date.now(), o = Hi(n, i);
    try {
      const [r, l, c, p] = await Promise.all([
        $t(this.hass, s, new Date(o.fine), "5minute"),
        $t(this.hass, s, new Date(o.hourly), "hour"),
        $t(this.hass, s, new Date(o.daily), "day"),
        this._earlier(s, n, i)
      ]);
      if (t !== this._load) return;
      const f = Object.fromEntries(s.map((h) => [h, [...p[h] ?? [], ...c[h] ?? []]])), u = new Date(n).toLocaleDateString(Dt(), { month: "long", timeZone: i });
      this._model = Fi(
        e,
        { fine: r, hourly: l, daily: f },
        n,
        i,
        u,
        (h) => st(this.hass.states, h),
        (h) => {
          var y;
          return Gs((y = this.hass.states[h]) == null ? void 0 : y.attributes.unit_of_measurement);
        }
      ), this._noStats = s.filter((h) => !r[h] && !l[h] && !c[h]), this._statsError = "";
    } catch (r) {
      t === this._load && (this._statsError = (r == null ? void 0 : r.message) ?? String(r));
    }
  }
  _flash(e) {
    this._save = e, window.clearTimeout(this._saveTimer), e !== "saving" && (this._saveTimer = window.setTimeout(() => this._save = "", e === "saved" ? 2500 : 6e3));
  }
  async _saveLayout() {
    this._flash("saving");
    try {
      this._setConfig(await Is(this.hass, this._overview.layout)), this._editing = !1, this._flash("saved");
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
    return d`<div class="card empty"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2>${a("empty.title")}</h2>
      <div class="muted">${a(e ? "empty.text" : "empty.user")}</div>
      ${e ? d`<div class="actions"><button class="filled" @click=${() => this._setup("import")}>${a("empty.import")}</button>
        <button class="outline" @click=${() => this._setup("manual")}>${a("empty.manual")}</button></div>` : g}</div>`;
  }
  render() {
    var i, n;
    const e = this._config, t = (n = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : n.is_admin, s = e && !e.sources.length && !e.devices.length && !e.phases.length;
    return d`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? d`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : g}
        <h1>EnergyMind</h1>
        ${this._save ? d`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon><span class="word">${a(`save.${this._save}`)}</span></span>` : g}
        ${this._editing ? d`<button class="text" @click=${() => this._editing = !1}>${a("cancel")}</button><button class="filled" ?disabled=${this._save === "saving"} @click=${this._saveLayout}>${a("save")}</button>` : t && e && !s && this._tab === "overview" ? d`<button class="icon" aria-label=${a("edit.start")} title=${a("edit.start")} @click=${() => this._editing = !0}><ha-icon icon="mdi:pencil"></ha-icon></button>` : g}
      </div>
      ${d`<nav>${["overview", "notifications", ...t ? ["settings"] : []].map((o) => d`<button ?disabled=${this._editing} aria-current=${this._tab === o ? "page" : "false"} @click=${() => this._tab = o}>${a(`tab.${o}`)}</button>`)}</nav>`}</div>
      <main>
        ${e && e.version !== "0.6.0" ? d`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : g}
        ${this._error || this._statsError ? d`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : g}
        ${e ? this._tab === "settings" && t ? d`<em-settings .hass=${this.hass} .config=${e} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(o) => {
      this._flash("saved"), this._setConfig(o.detail);
    }}></em-settings>` : this._tab === "notifications" ? d`<em-notifications .hass=${this.hass} .config=${e}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${() => this._flash("saved")}></em-notifications>` : s ? this._empty() : d`<em-overview .hass=${this.hass} .config=${e} .live=${this._live} .model=${this._model} .editing=${this._editing} @month-view=${this._monthView}></em-overview>` : g}
      </main>`;
  }
};
q.styles = [
  Z,
  he,
  H`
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
X([
  _({ attribute: !1 })
], q.prototype, "hass", 2);
X([
  _({ type: Boolean })
], q.prototype, "narrow", 2);
X([
  C()
], q.prototype, "_config", 2);
X([
  C()
], q.prototype, "_live", 2);
X([
  C()
], q.prototype, "_model", 2);
X([
  C()
], q.prototype, "_tab", 2);
X([
  C()
], q.prototype, "_save", 2);
X([
  C()
], q.prototype, "_editing", 2);
X([
  C()
], q.prototype, "_error", 2);
X([
  C()
], q.prototype, "_statsError", 2);
X([
  C()
], q.prototype, "_noStats", 2);
X([
  Wt("em-overview")
], q.prototype, "_overview", 2);
X([
  Wt("em-settings")
], q.prototype, "_settings", 2);
q = X([
  G("energymind-panel")
], q);
export {
  q as EnergyMindPanel
};
