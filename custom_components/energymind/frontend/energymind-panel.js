/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const At = globalThis, ts = At.ShadowRoot && (At.ShadyCSS === void 0 || At.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ss = Symbol(), fs = /* @__PURE__ */ new WeakMap();
let Rs = class {
  constructor(t, s, i) {
    if (this._$cssResult$ = !0, i !== ss) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (ts && t === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (t = fs.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && fs.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const hi = (e) => new Rs(typeof e == "string" ? e : e + "", void 0, ss), W = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + e[r + 1], e[0]);
  return new Rs(s, e, ss);
}, pi = (e, t) => {
  if (ts) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const i = document.createElement("style"), n = At.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, e.appendChild(i);
  }
}, vs = ts ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const i of t.cssRules) s += i.cssText;
  return hi(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ui, defineProperty: mi, getOwnPropertyDescriptor: gi, getOwnPropertyNames: fi, getOwnPropertySymbols: vi, getPrototypeOf: _i } = Object, Se = globalThis, _s = Se.trustedTypes, yi = _s ? _s.emptyScript : "", Bt = Se.reactiveElementPolyfillSupport, pt = (e, t) => e, jt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? yi : null;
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
} }, is = (e, t) => !ui(e, t), ys = { attribute: !0, type: String, converter: jt, reflect: !1, useDefault: !1, hasChanged: is };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Se.litPropertyMetadata ?? (Se.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ke = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = ys) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, s);
      n !== void 0 && mi(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, s, i) {
    const { get: n, set: r } = gi(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? ys;
  }
  static _$Ei() {
    if (this.hasOwnProperty(pt("elementProperties"))) return;
    const t = _i(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(pt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(pt("properties"))) {
      const s = this.properties, i = [...fi(s), ...vi(s)];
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
      for (const n of i) s.unshift(vs(n));
    } else t !== void 0 && s.push(vs(t));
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
    return pi(t, this.constructor.elementStyles), t;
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
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : jt).toAttribute(s, i.type);
      this._$Em = t, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var r, o;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((r = l.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? l.converter : jt;
      this._$Em = n;
      const p = c.fromAttribute(s, l.type);
      this[n] = p ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? p, this._$Em = null;
    }
  }
  requestUpdate(t, s, i, n = !1, r) {
    var o;
    if (t !== void 0) {
      const l = this.constructor;
      if (n === !1 && (r = this[t]), i ?? (i = l.getPropertyOptions(t)), !((i.hasChanged ?? is)(r, s) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(l._$Eu(t, i)))) return;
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
Ke.elementStyles = [], Ke.shadowRootOptions = { mode: "open" }, Ke[pt("elementProperties")] = /* @__PURE__ */ new Map(), Ke[pt("finalized")] = /* @__PURE__ */ new Map(), Bt == null || Bt({ ReactiveElement: Ke }), (Se.reactiveElementVersions ?? (Se.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ut = globalThis, bs = (e) => e, Dt = ut.trustedTypes, $s = Dt ? Dt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Is = "$lit$", Ee = `lit$${Math.random().toFixed(9).slice(2)}$`, Vs = "?" + Ee, bi = `<${Vs}>`, Ue = document, ft = () => Ue.createComment(""), vt = (e) => e === null || typeof e != "object" && typeof e != "function", ns = Array.isArray, $i = (e) => ns(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Ft = `[ 	
\f\r]`, ct = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ws = /-->/g, xs = />/g, Ce = RegExp(`>|${Ft}(?:([^\\s"'>=/]+)(${Ft}*=${Ft}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ks = /'/g, Es = /"/g, Bs = /^(?:script|style|textarea|title)$/i, Fs = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), d = Fs(1), Ss = Fs(2), He = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), As = /* @__PURE__ */ new WeakMap(), Ne = Ue.createTreeWalker(Ue, 129);
function qs(e, t) {
  if (!ns(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return $s !== void 0 ? $s.createHTML(t) : t;
}
const wi = (e, t) => {
  const s = e.length - 1, i = [];
  let n, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ct;
  for (let l = 0; l < s; l++) {
    const c = e[l];
    let p, g, h = -1, u = 0;
    for (; u < c.length && (o.lastIndex = u, g = o.exec(c), g !== null); ) u = o.lastIndex, o === ct ? g[1] === "!--" ? o = ws : g[1] !== void 0 ? o = xs : g[2] !== void 0 ? (Bs.test(g[2]) && (n = RegExp("</" + g[2], "g")), o = Ce) : g[3] !== void 0 && (o = Ce) : o === Ce ? g[0] === ">" ? (o = n ?? ct, h = -1) : g[1] === void 0 ? h = -2 : (h = o.lastIndex - g[2].length, p = g[1], o = g[3] === void 0 ? Ce : g[3] === '"' ? Es : ks) : o === Es || o === ks ? o = Ce : o === ws || o === xs ? o = ct : (o = Ce, n = void 0);
    const y = o === Ce && e[l + 1].startsWith("/>") ? " " : "";
    r += o === ct ? c + bi : h >= 0 ? (i.push(p), c.slice(0, h) + Is + c.slice(h) + Ee + y) : c + Ee + (h === -2 ? l : y);
  }
  return [qs(e, r + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class _t {
  constructor({ strings: t, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const l = t.length - 1, c = this.parts, [p, g] = wi(t, s);
    if (this.el = _t.createElement(p, i), Ne.currentNode = this.el.content, s === 2 || s === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (n = Ne.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const h of n.getAttributeNames()) if (h.endsWith(Is)) {
          const u = g[o++], y = n.getAttribute(h).split(Ee), _ = /([.?@])?(.*)/.exec(u);
          c.push({ type: 1, index: r, name: _[2], strings: y, ctor: _[1] === "." ? ki : _[1] === "?" ? Ei : _[1] === "@" ? Si : Wt }), n.removeAttribute(h);
        } else h.startsWith(Ee) && (c.push({ type: 6, index: r }), n.removeAttribute(h));
        if (Bs.test(n.tagName)) {
          const h = n.textContent.split(Ee), u = h.length - 1;
          if (u > 0) {
            n.textContent = Dt ? Dt.emptyScript : "";
            for (let y = 0; y < u; y++) n.append(h[y], ft()), Ne.nextNode(), c.push({ type: 2, index: ++r });
            n.append(h[u], ft());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Vs) c.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = n.data.indexOf(Ee, h + 1)) !== -1; ) c.push({ type: 7, index: r }), h += Ee.length - 1;
      }
      r++;
    }
  }
  static createElement(t, s) {
    const i = Ue.createElement("template");
    return i.innerHTML = t, i;
  }
}
function et(e, t, s = e, i) {
  var o, l;
  if (t === He) return t;
  let n = i !== void 0 ? (o = s._$Co) == null ? void 0 : o[i] : s._$Cl;
  const r = vt(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== r && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), r === void 0 ? n = void 0 : (n = new r(e), n._$AT(e, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (t = et(e, n._$AS(e, t.values), n, i)), t;
}
class xi {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? Ue).importNode(s, !0);
    Ne.currentNode = n;
    let r = Ne.nextNode(), o = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let p;
        c.type === 2 ? p = new it(r, r.nextSibling, this, t) : c.type === 1 ? p = new c.ctor(r, c.name, c.strings, this, t) : c.type === 6 && (p = new Ai(r, this, t)), this._$AV.push(p), c = i[++l];
      }
      o !== (c == null ? void 0 : c.index) && (r = Ne.nextNode(), o++);
    }
    return Ne.currentNode = Ue, n;
  }
  p(t) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, s), s += i.strings.length - 2) : i._$AI(t[s])), s++;
  }
}
class it {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, s, i, n) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = s, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    t = et(this, t, s), vt(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== He && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : $i(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && vt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Ue.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: s, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = _t.createElement(qs(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === n) this._$AH.p(s);
    else {
      const o = new xi(n, this), l = o.u(this.options);
      o.p(s), this.T(l), this._$AH = o;
    }
  }
  _$AC(t) {
    let s = As.get(t.strings);
    return s === void 0 && As.set(t.strings, s = new _t(t)), s;
  }
  k(t) {
    ns(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const r of t) n === s.length ? s.push(i = new it(this.O(ft()), this.O(ft()), this, this.options)) : i = s[n], i._$AI(r), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); t !== this._$AB; ) {
      const n = bs(t).nextSibling;
      bs(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class Wt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, i, n, r) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = s, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = m;
  }
  _$AI(t, s = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = et(this, t, s, 0), o = !vt(t) || t !== this._$AH && t !== He, o && (this._$AH = t);
    else {
      const l = t;
      let c, p;
      for (t = r[0], c = 0; c < r.length - 1; c++) p = et(this, l[i + c], s, c), p === He && (p = this._$AH[c]), o || (o = !vt(p) || p !== this._$AH[c]), p === m ? t = m : t !== m && (t += (p ?? "") + r[c + 1]), this._$AH[c] = p;
    }
    o && !n && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ki extends Wt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class Ei extends Wt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class Si extends Wt {
  constructor(t, s, i, n, r) {
    super(t, s, i, n, r), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = et(this, t, s, 0) ?? m) === He) return;
    const i = this._$AH, n = t === m && i !== m || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== m && (i === m || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ai {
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
const zi = { I: it }, qt = ut.litHtmlPolyfillSupport;
qt == null || qt(_t, it), (ut.litHtmlVersions ?? (ut.litHtmlVersions = [])).push("3.3.3");
const Mi = (e, t, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new it(t.insertBefore(ft(), r), r, void 0, s ?? {});
  }
  return n._$AI(e), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Le = globalThis;
let T = class extends Ke {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Mi(s, this.renderRoot, this.renderOptions);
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
    return He;
  }
};
var Hs;
T._$litElement$ = !0, T.finalized = !0, (Hs = Le.litElementHydrateSupport) == null || Hs.call(Le, { LitElement: T });
const Zt = Le.litElementPolyfillSupport;
Zt == null || Zt({ LitElement: T });
(Le.litElementVersions ?? (Le.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = (e) => (t, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Pi = { attribute: !0, type: String, converter: jt, reflect: !1, hasChanged: is }, Ci = (e = Pi, t, s) => {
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
function f(e) {
  return (t, s) => typeof s == "object" ? Ci(e, t, s) : ((i, n, r) => {
    const o = n.hasOwnProperty(r);
    return n.constructor.createProperty(r, i), o ? Object.getOwnPropertyDescriptor(n, r) : void 0;
  })(e, t, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function M(e) {
  return f({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Oi = (e, t, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Lt(e, t) {
  return (s, i, n) => {
    const r = (o) => {
      var l;
      return ((l = o.renderRoot) == null ? void 0 : l.querySelector(e)) ?? null;
    };
    return Oi(s, i, { get() {
      return r(this);
    } });
  };
}
const ce = (e, t, s = {}) => e.connection.sendMessagePromise({ type: t, ...s }), ji = (e) => ce(e, "energymind/config"), Zs = (e, t) => ce(e, "energymind/settings/save", { settings: t }), qe = (e, t, s) => ce(e, "energymind/items/save", { collection: t, items: s }), Di = (e, t, s) => ce(e, "energymind/items/delete", { collection: t, item_id: s }), Ti = (e, t, s) => ce(e, "energymind/items/reorder", { collection: t, order: s }), Ni = (e, t, s) => ce(e, "energymind/peaks/set", { month: t, w: s }), zs = (e) => ce(e, "energymind/me"), Wi = (e, t) => ce(e, "energymind/me/save", { ...t, language: e.language }), Li = (e) => ce(e, "energymind/me/test"), Ui = (e, t) => e.connection.subscribeMessage(t, { type: "energymind/subscribe" }), Hi = (e) => ce(e, "energy/get_prefs"), Ze = (e, t, s, i, n) => t.length ? ce(e, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...n ? { end_time: n.toISOString() } : {},
  statistic_ids: t,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let Be = "nl-BE", Re = "EUR";
const Ri = (e, t) => {
  Be = e.toLowerCase().startsWith("nl") ? "nl-BE" : e || "en-GB", Re = t || "EUR";
}, Xe = () => Be, z = (e, t = 0) => e == null || !Number.isFinite(e) ? "–" : e.toLocaleString(Be, { minimumFractionDigits: t, maximumFractionDigits: t }), De = (e, t, s = "long") => (/* @__PURE__ */ new Date(`${e}-15T12:00:00Z`)).toLocaleDateString(Be, { month: s, ...e.startsWith(t) || s === "short" ? {} : { year: "numeric" } }), Gs = (e) => {
  const t = Math.round(e * 100);
  return t === 0 ? "= 0%" : `${t > 0 ? "▲" : "▼"} ${z(Math.abs(t))}%`;
}, _e = (e) => {
  if (e == null || !Number.isFinite(e)) return "–";
  try {
    return (Math.abs(e) < 5e-3 ? 0 : e).toLocaleString(Be, { style: "currency", currency: Re });
  } catch {
    return `${Re} ${z(e, 2)}`;
  }
}, Ms = (e) => {
  try {
    return e.toLocaleString(Be, { style: "currency", currency: Re, maximumFractionDigits: 4 });
  } catch {
    return `${Re} ${z(e, 4)}`;
  }
}, mt = () => {
  try {
    return new Intl.NumberFormat(Be, { style: "currency", currency: Re }).formatToParts(0).find((e) => e.type === "currency").value;
  } catch {
    return Re;
  }
}, Ks = (e) => e != null && Math.abs(e) >= 1e4 ? [z(e / 1e3, 1), "kW"] : [z(e), "W"], Y = (e) => Ks(e).join(" ").replace(/^– .*/, "–"), Ys = (e) => Math.abs(e) >= 100 ? 0 : Math.abs(e) >= 10 ? 1 : 2, ve = (e) => e == null ? "–" : `${z(e, Ys(e))} kWh`, Ii = (e) => {
  const t = e.lastIndexOf(" ");
  return t < 0 ? [e, ""] : [e.slice(0, t), e.slice(t + 1)];
}, Vi = (e, t) => e == null ? "–" : t && e < 1 ? `${z(e * 1e3)} l` : `${z(e, Ys(e))} m³`, Js = {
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
  "period.title": "Periode",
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
  "edit.hint": "Versleep de kaders, ook de keuze van de periode, en kies waarop het overzicht opent. Dit geldt voor alle gebruikers.",
  "edit.reset": "Standaardindeling",
  "edit.period": "Volgt de periode",
  "edit.now": "Toont nu",
  "solar.title": "Zonneproductie",
  "live.title": "Verbruik op dit moment",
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
  "phase.title": "Belasting per fase",
  "phase.per": "Per fase",
  "phase.phase": "Fase",
  "phase.current": "Stroom nu",
  "phase.now": "Nu (W)",
  "phase.voltage": "Spanning (V)",
  "phase.busiest": "{name} is het zwaarst belast: {pct} van {a} A.",
  "phase.busiest_plain": "{name} is het zwaarst belast.",
  total: "Totaal",
  "dev.title": "Elektriciteit per apparaat",
  "dev.device": "Apparaat",
  "dev.share": "Aandeel",
  "dev.unmeasured": "Niet gemeten (rest van huis)",
  "dev.all": "Toon alle apparaten",
  "dev.all_title": "Alle apparaten",
  "dev.hint": "Kies een apparaat om het in de grafiek uit te lichten.",
  "dev.rest": "Rest",
  "dev.behind": "via {name}",
  "dev.none": "{name} verbruikte niets in deze periode.",
  "sub.now": "Laatste 60 minuten, gemiddeld vermogen per 5 minuten in kW",
  "sub.day": "{when}, verbruik per uur in kWh",
  "sub.month": "{when}, verbruik per dag in kWh",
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
  "period.title": "Period",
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
  "edit.hint": "Drag the cards, the choice of period too, and choose what the overview opens on. This applies to every user.",
  "edit.reset": "Default layout",
  "edit.period": "Follows the period",
  "edit.now": "Shows now",
  "solar.title": "Solar production",
  "live.title": "Consumption right now",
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
  "phase.title": "Load per phase",
  "phase.per": "Per phase",
  "phase.phase": "Phase",
  "phase.current": "Current now",
  "phase.now": "Now (W)",
  "phase.voltage": "Voltage (V)",
  "phase.busiest": "{name} carries the most: {pct} of {a} A.",
  "phase.busiest_plain": "{name} carries the most.",
  total: "Total",
  "dev.title": "Electricity per device",
  "dev.device": "Device",
  "dev.share": "Share",
  "dev.unmeasured": "Not measured (rest of the house)",
  "dev.all": "Show all devices",
  "dev.all_title": "All devices",
  "dev.hint": "Pick a device to highlight it in the chart.",
  "dev.rest": "Rest",
  "dev.behind": "behind {name}",
  "dev.none": "{name} used nothing in this period.",
  "sub.now": "Last 60 minutes, average power per 5 minutes in kW",
  "sub.day": "{when}, consumption per hour in kWh",
  "sub.month": "{when}, consumption per day in kWh",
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
let Xs = Js;
const Fi = (e) => {
  Xs = e != null && e.toLowerCase().startsWith("nl") ? Js : Bi;
}, a = (e, t = {}) => Object.entries(t).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), Xs[e] ?? e), Ps = /* @__PURE__ */ new Map(), qi = (e) => {
  let t = Ps.get(e);
  return t || (t = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), Ps.set(e, t)), t;
}, oe = (e, t) => {
  const s = {};
  for (const i of qi(t).formatToParts(e)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, Q = (e, t, s, i) => {
  const n = Date.UTC(e, t - 1, s);
  let r = n;
  for (let o = 0; o < 2; o++) {
    const l = oe(r, i);
    r += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return r;
}, Gt = (e, t) => {
  const s = oe(e, t);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, me = 36e5, Te = 3e5, B = (e) => e.reduce((t, s) => t + (s ?? 0), 0), Ge = (e, t) => Array.from({ length: t }, (s, i) => e.length ? e.reduce((n, r) => r[i] === null ? n : (n ?? 0) + r[i], null) : 0), kt = (e, t, s) => e.map((i, n) => i === null ? null : s(i, t[n] ?? 0)), Ye = (e) => ({ energy: e.energy_entity, power: e.power_entity, sign: e.power_inverted ? -1 : 1, clip: !0 }), Je = (e) => e.export_energy_entity || e.export_power_entity ? { energy: e.export_energy_entity, power: e.export_power_entity, clip: !0 } : { energy: null, power: e.energy_entity ? null : e.power_entity, sign: e.power_inverted ? 1 : -1, clip: !0 }, ue = (e) => ({ energy: e.energy_entity, power: e.power_entity, clip: !0 }), ne = (e) => ({ energy: e.energy_entity, power: null }), Cs = (e) => {
  const t = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && t.add(n);
  };
  for (const i of e.sources)
    i.kind === "grid" ? (s(Ye(i)), s(Je(i))) : s(i.kind === "solar" ? ue(i) : ne(i)), i.price_entity && t.add(i.price_entity), i.export_price_entity && t.add(i.export_price_entity);
  for (const i of [...e.devices, ...e.phases]) s(ue(i));
  return [...t];
}, Os = (e, t) => {
  const s = oe(e, t);
  return {
    fine: Math.floor(e / me) * me - me,
    hourly: Q(s.year, s.month, s.day - 7, t),
    daily: Q(s.year, s.month - 1, 1, t)
  };
}, Qs = (e) => {
  const t = (e ?? "").toLowerCase().replace(/ /g, ""), s = t.endsWith("/mwh") ? 1e-3 : t.endsWith("/l") ? 1e3 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(t) ? s * 0.01 : s;
}, zt = (e, t) => t.capacity_price_kw_year && e ? Math.max(e, t.peak_min_w || 0) / 1e3 * (t.capacity_price_kw_year / 12) : null, ei = 12, js = (e, t) => {
  const s = oe(e, t);
  return { from: Q(s.year, s.month - ei, 1, t), to: Q(s.year, s.month - 1, 1, t) };
}, Mt = (e, t) => {
  const s = Math.min(t.day, e.length);
  let i = 0;
  for (let n = 0; n < s; n++) {
    if (e[n] === null) return null;
    i += e[n] * (n + 1 === t.day ? t.part : 1);
  }
  return i;
}, We = (e, t) => t && t > 5e-3 ? e / t - 1 : null, Kt = (e) => Object.fromEntries(Object.entries(e).map(([t, s]) => [t, new Map(s.map((i) => [i.start, i]))]));
class Zi {
  constructor(t, s) {
    this.now = s, this.fine = Kt(t.fine), this.hourly = Kt(t.hourly), this.daily = Kt(t.daily);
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
    for (let o = s; o < Math.min(s + me, this.now); o += Te) {
      const l = this.fineValue(t, o);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(t, s, i) {
    var n;
    return this.row(t, (n = this.daily[t.energy ?? t.power]) == null ? void 0 : n.get(s), (i - s) / me);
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
const Gi = (e, t) => Array.from({ length: Math.round((t - e) / me) }, (s, i) => e + i * me);
function Ki(e, t, s, i, n, r, o = () => 1) {
  const l = new Zi(t, s), c = oe(s, i), p = Q(c.year, c.month, c.day, i), g = Q(c.year, c.month, c.day + 1, i), h = Gi(p, g), u = new Date(Date.UTC(c.year, c.month, 0)).getUTCDate(), y = ($) => Q(c.year, c.month, $, i), _ = Math.floor(s / Te) * Te, E = {
    now: Array.from({ length: 12 }, ($, w) => {
      const x = _ - (12 - w) * Te;
      return { start: x, end: x + Te, tick: w % 2 ? Gt(x + Te, i) : "", title: `${Gt(x, i)}–${Gt(x + Te, i)}` };
    }),
    day: h.map(($) => {
      const w = oe($, i).hour;
      return { start: $, end: $ + me, tick: w % 3 === 0 ? `${w}` : "", title: `${w}:00–${(w + 1) % 24}:00` };
    }),
    month: Array.from({ length: u }, ($, w) => ({
      start: y(w + 1),
      end: y(w + 2),
      tick: w === 0 || (w + 1) % 5 === 0 ? `${w + 1}` : "",
      title: `${w + 1} ${n}`
    }))
  }, b = ($, w) => !$.energy && !$.power ? E[w].map((x) => x.start <= s ? 0 : null) : w === "now" ? E.now.map((x, P) => l.fineValue($, x.start) ?? (P >= 10 ? null : 0)) : w === "day" ? h.map((x) => x > s ? null : l.hour($, x) ?? 0) : E.month.map((x, P) => x.start > s ? null : P + 1 === c.day ? h.reduce((R, O) => R + (O > s ? 0 : l.hour($, O) ?? 0), 0) : l.day($, x.start, x.end) ?? 0), k = ($) => e.sources.filter((w) => w.kind === $), A = k("grid"), S = k("solar"), v = e.devices.filter(($) => !$.parent_id), C = ($) => {
    const w = E[$].length, x = (D) => Ge(D.map((j) => b(j, $)), w).map((j, te) => E[$][te].start > s ? null : j), P = Object.fromEntries(e.devices.map((D) => [D.id, b(ue(D), $)])), R = x(A.map(Ye)), O = x(A.map(Je)), L = x(S.map(ue)), N = Ge(v.map((D) => P[D.id]), w), V = kt(L, O, (D, K) => Math.max(0, D - K)), X = A.length ? kt(R, V, (D, K) => D + K) : E[$].map((D, K) => D.start > s ? null : N[K]);
    return {
      buckets: E[$],
      import: R,
      export: O,
      solar: L,
      house: X,
      solarUsed: V,
      gas: x(k("gas").map(ne)),
      water: x(k("water").map(ne)),
      devices: P,
      unmeasured: kt(X, N, (D, K) => Math.max(0, D - K)),
      phases: Object.fromEntries(e.phases.map((D) => [D.id, b(ue(D), $)]))
    };
  }, U = { now: C("now"), day: C("day"), month: C("month") }, H = Object.fromEntries(["now", "day", "month"].map(($) => {
    const w = U[$], x = (P) => Object.fromEntries(Object.entries(P).map(([R, O]) => [R, B(O)]));
    return [$, {
      import: B(w.import),
      export: B(w.export),
      solar: B(w.solar),
      house: B(w.house),
      solarUsed: B(w.solarUsed),
      gas: B(w.gas),
      water: B(w.water),
      devices: x(w.devices),
      unmeasured: B(w.unmeasured),
      phases: x(w.phases)
    }];
  })), pe = ($, w) => {
    const x = $ ?? r(w) ?? l.meanAt(w, p, !0);
    return x === null ? null : x * o(w);
  }, rt = ($, w, x, P) => w ? pe(l.mean(w, x, P), w) : $, Rt = ($, w) => w ? $.export_price !== null || !!$.export_price_entity : $.price !== null || !!$.price_entity, at = ($, w, x, P = !1) => {
    const R = $.filter((N) => Rt(N, P));
    if (!R.length) return null;
    const O = (N, V, X, D) => {
      const K = P ? rt(N.export_price, N.export_price_entity, X, D) : rt(N.price, N.price_entity, X, D);
      return V === null || K === null ? null : V * K;
    }, L = Ge(R.map((N) => b(w(N), x).map((V, X) => O(N, V, E[x][X], x))), E[x].length);
    return x === "month" && (L[c.day - 1] = B(at($, w, "day", P))), L;
  }, ds = ($) => ({
    import: at(A, Ye, $),
    export: at(A, Je, $, !0),
    gas: at(k("gas"), ne, $),
    water: at(k("water"), ne, $)
  }), hs = { day: ds("day"), month: ds("month") }, ps = ($) => {
    const w = (V) => V ? B(V) : null, x = hs[$], P = w(x.import), R = H[$].import, O = A.find((V) => Rt(V, !1)), L = P !== null && R > 0.01 ? P / R : O ? rt(O.price, O.price_entity, E[$][0], $) : null, N = w(x.export);
    return {
      cost: P === null ? null : P - (N ?? 0),
      perKwh: L,
      saved: S.length && L !== null ? H[$].solarUsed * L + (N ?? 0) : null,
      gas: w(x.gas),
      water: w(x.water)
    };
  }, It = h.filter(($) => $ <= s).length, oi = (s - h[It - 1]) / me, xt = ($) => {
    let w = 0, x = 0;
    for (let P = 1; P <= 7; P++) {
      const R = Q(c.year, c.month, c.day - P, i);
      let O = null;
      for (let L = 0; L < It; L++)
        for (const { ref: N, sign: V } of $) {
          const X = l.hour(N, R + L * me);
          X !== null && (O = (O ?? 0) + V * X * (L === It - 1 ? oi : 1));
        }
      O !== null && (w += O, x++);
    }
    return x >= 3 ? w / x : null;
  }, Me = ($, w = 1) => $.filter((x) => x.energy || x.power).map((x) => ({ ref: x, sign: w })), ri = A.length ? [...Me(A.map(Ye)), ...Me(S.map(ue)), ...Me(A.map(Je), -1)] : Me(v.map(ue)), ai = {
    house: We(H.day.house, xt(ri)),
    solar: We(H.day.solar, xt(Me(S.map(ue)))),
    gas: We(H.day.gas, xt(Me(k("gas").map(ne)))),
    water: We(H.day.water, xt(Me(k("water").map(ne))))
  }, li = ($) => {
    const w = new Date(Date.UTC(c.year, c.month - 1 - $, 1)), x = new Date(Date.UTC(c.year, c.month - $, 0)).getUTCDate(), P = Array.from({ length: x + 1 }, (j, te) => Q(c.year, c.month - $, te + 1, i)), R = (j) => P.slice(0, -1).map((te, lt) => j.energy || j.power ? l.day(j, te, P[lt + 1]) : null), O = (j) => j.length ? Ge(j.map(R), x) : Array(x).fill(null), L = (j, te, lt = !1) => {
      const us = j.filter((Pe) => Rt(Pe, lt));
      return us.length ? Ge(us.map((Pe) => {
        const Vt = lt ? Pe.export_price_entity : Pe.price_entity;
        return R(te(Pe)).map((ms, di) => {
          const gs = Vt ? pe(l.meanAt(Vt, P[di], !0), Vt) : lt ? Pe.export_price : Pe.price;
          return ms === null || gs === null ? null : ms * gs;
        });
      }), x) : null;
    }, N = Object.fromEntries(e.devices.map((j) => [j.id, R(ue(j))])), V = v.length ? Ge(v.map((j) => N[j.id]), x) : Array(x).fill(null), X = O(S.map(ue)), D = O(A.map(Je)), K = A.length ? O(A.map(Ye)).map((j, te) => j === null ? null : j + Math.max(0, (X[te] ?? 0) - (D[te] ?? 0))) : V;
    return {
      key: w.toISOString().slice(0, 7),
      house: K,
      solar: X,
      devices: N,
      unmeasured: kt(K, V, (j, te) => Math.max(0, j - te)),
      gas: O(k("gas").map(ne)),
      water: O(k("water").map(ne)),
      costs: { import: L(A, Ye), export: L(A, Je, !0), gas: L(k("gas"), ne), water: L(k("water"), ne) }
    };
  }, ci = Array.from({ length: ei }, ($, w) => li(w + 1)).filter(($) => [$.house, $.solar, $.gas, $.water].some((w) => w.some((x) => x !== null)));
  return {
    ranges: U,
    totals: H,
    costs: hs,
    hasSun: S.length > 0,
    money: { day: ps("day"), month: ps("month") },
    compare: { day: ai },
    months: ci,
    today: { key: `${c.year}-${String(c.month).padStart(2, "0")}`, day: c.day, part: (s - p) / (g - p) }
  };
}
const Yi = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, Ie = (e, t) => {
  const s = t ? e[t] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, dt = (e, t) => {
  const s = Ie(e, t);
  return s === null ? null : s * (Yi[e[t].attributes.unit_of_measurement] ?? 1);
};
function Ji(e, t, s) {
  const i = (_) => {
    const E = (_ ?? []).filter((b) => b !== null);
    return E.length ? E[E.length - 1] * 12e3 : null;
  };
  let n = null, r = 0, o = 0;
  const l = e.sources.filter((_) => _.kind === "grid");
  for (const _ of l) {
    const E = dt(t, _.power_entity);
    if (E === null) continue;
    const b = _.power_inverted ? -E : E;
    n = (n ?? 0) + Math.max(0, b), r += _.export_power_entity ? Math.abs(dt(t, _.export_power_entity) ?? 0) : Math.max(0, -b);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((_) => _.power_entity) && (n = i(c == null ? void 0 : c.import), r = i(c == null ? void 0 : c.export) ?? 0);
  const p = e.sources.filter((_) => _.kind === "solar");
  if (p.some((_) => _.power_entity)) for (const _ of p) o += Math.max(0, dt(t, _.power_entity) ?? 0);
  else p.length && (o = i(c == null ? void 0 : c.solar) ?? 0);
  const g = Object.fromEntries(e.devices.map((_) => [_.id, _.power_entity ? dt(t, _.power_entity) : i(c == null ? void 0 : c.devices[_.id])])), h = e.devices.filter((_) => !_.parent_id).reduce((_, E) => _ + Math.max(0, g[E.id] ?? 0), 0), u = l.length ? n === null ? null : Math.max(0, n - r + o) : e.devices.length ? h : null, y = Object.fromEntries(e.phases.map((_) => {
    var A;
    const E = Ie(t, _.voltage_entity);
    let b = _.power_entity ? dt(t, _.power_entity) : null, k = Ie(t, _.current_entity);
    return k !== null && ((A = t[_.current_entity]) == null ? void 0 : A.attributes.unit_of_measurement) === "mA" && (k /= 1e3), k === null && b !== null && (k = Math.abs(b) / (E || 230)), b === null && k !== null && (b = k * (E || 230)), [_.id, { w: b, a: k, v: E }];
  }));
  return { import: n, export: r, solar: o, house: u, devices: g, unmeasured: u === null ? null : Math.max(0, u - h), phases: y };
}
const Tt = (e, t, s) => {
  const i = oe(t, s);
  return Q(i.year, i.month, e === "day" ? i.day : 1, s);
}, os = (e, t, s) => {
  const i = oe(t, s);
  return e === "day" ? Q(i.year, i.month, i.day + 1, s) : Q(i.year, i.month + 1, 1, s);
}, rs = (e, t, s, i) => {
  const n = Tt(e, t, i);
  return { view: e, at: n >= Tt(e, s, i) ? null : n };
}, Xi = (e, t, s, i) => {
  const n = e.at ?? Tt(e.view, s, i);
  return rs(e.view, t < 0 ? n - 1 : os(e.view, n, i), s, i);
}, Qi = (e, t, s, i) => e.at === null || e.view === t ? { view: t, at: e.view === t ? e.at : null } : rs(t, os(e.view, e.at, i) - 1, s, i), q = W`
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
`, de = W`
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
  .live { flex: none; display: inline-flex; align-items: center; gap: 7px; padding: 4px 11px; border-radius: 14px; background: var(--em-fill); font-size: 13px; font-weight: 500; }
  .live::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--em-ok); }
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
`, ti = W`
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
const { I: nn } = zi, Ds = (e) => e, Ts = () => document.createComment(""), ht = (e, t, s) => {
  var r;
  const i = e._$AA.parentNode, n = t === void 0 ? e._$AB : t._$AA;
  if (s === void 0) {
    const o = i.insertBefore(Ts(), n), l = i.insertBefore(Ts(), n);
    s = new nn(o, l, e, e.options);
  } else {
    const o = s._$AB.nextSibling, l = s._$AM, c = l !== e;
    if (c) {
      let p;
      (r = s._$AQ) == null || r.call(s, e), s._$AM = e, s._$AP !== void 0 && (p = e._$AU) !== l._$AU && s._$AP(p);
    }
    if (o !== n || c) {
      let p = s._$AA;
      for (; p !== o; ) {
        const g = Ds(p).nextSibling;
        Ds(i).insertBefore(p, n), p = g;
      }
    }
  }
  return s;
}, Oe = (e, t, s = e) => (e._$AI(t, s), e), on = {}, rn = (e, t = on) => e._$AH = t, an = (e) => e._$AH, Yt = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ns = (e, t, s) => {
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
    let p, g, h = 0, u = n.length - 1, y = 0, _ = r.length - 1;
    for (; h <= u && y <= _; ) if (n[h] === null) h++;
    else if (n[u] === null) u--;
    else if (l[h] === o[y]) c[y] = Oe(n[h], r[y]), h++, y++;
    else if (l[u] === o[_]) c[_] = Oe(n[u], r[_]), u--, _--;
    else if (l[h] === o[_]) c[_] = Oe(n[h], r[_]), ht(e, c[_ + 1], n[h]), h++, _--;
    else if (l[u] === o[y]) c[y] = Oe(n[u], r[y]), ht(e, n[h], n[u]), u--, y++;
    else if (p === void 0 && (p = Ns(o, y, _), g = Ns(l, h, u)), p.has(l[h])) if (p.has(l[u])) {
      const E = g.get(o[y]), b = E !== void 0 ? n[E] : null;
      if (b === null) {
        const k = ht(e, n[h]);
        Oe(k, r[y]), c[y] = k;
      } else c[y] = Oe(b, r[y]), ht(e, n[h], b), n[E] = null;
      y++;
    } else Yt(n[u]), u--;
    else Yt(n[h]), h++;
    for (; y <= _; ) {
      const E = ht(e, c[_ + 1]);
      Oe(E, r[y]), c[y++] = E;
    }
    for (; h <= u; ) {
      const E = n[h++];
      E !== null && Yt(E);
    }
    return this.ut = o, rn(e, c), He;
  }
}), gt = [
  { id: "flow", size: "m", shows: "now" },
  { id: "live", size: "m", shows: "now" },
  { id: "tips", size: "l", shows: "now" },
  { id: "period", size: "l" },
  // where the day or month is chosen
  { id: "electricity", size: "m", shows: "period" },
  { id: "solar", size: "s", shows: "period" },
  { id: "gas", size: "s", shows: "period" },
  { id: "water", size: "s", shows: "period" },
  { id: "costs", size: "l", shows: "period" },
  { id: "devices", size: "l", shows: "period" },
  { id: "peak", size: "m" },
  { id: "phases", size: "m", shows: "now" }
], Jt = gt.map((e) => e.id);
function je(e) {
  const t = Jt.filter((s) => e == null ? void 0 : e.includes(s)).sort((s, i) => e.indexOf(s) - e.indexOf(i));
  return Jt.forEach((s, i) => {
    if (t.includes(s)) return;
    const n = s === "period" ? t.findIndex((r) => gt.find((o) => o.id === r).shows === "period") : -1;
    t.splice(n >= 0 ? n : i ? t.indexOf(Jt[i - 1]) + 1 : 0, 0, s);
  }), t;
}
function Ws(e, t, s) {
  const i = e.indexOf(s), n = e.filter((r) => r !== t);
  return [...n.slice(0, i), t, ...n.slice(i)];
}
const Qe = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, si = [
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
], Xt = ["mdi:power-plug", ...new Set(si.map(([, e]) => e)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], Nt = (e) => {
  var t;
  return ((t = si.find(([s]) => s.test(e))) == null ? void 0 : t[1]) ?? "mdi:power-plug";
}, ye = (e) => e.icon || Nt(e.name);
var cn = Object.defineProperty, dn = Object.getOwnPropertyDescriptor, he = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? dn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && cn(t, s, n), n;
};
const hn = [1e-3, 2e-3, 5e-3, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let ee = class extends T {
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
    var _, E;
    const e = this.buckets.map((b, k) => this._sum(k)), t = Math.max(0, ...e.map((b) => b ?? 0)), s = Math.max(t, ...this.buckets.map((b, k) => {
      var A;
      return ((A = this.ghost) == null ? void 0 : A.values[k]) ?? 0;
    })), i = s > 0 ? hn.find((b) => s / b <= 5) ?? 1e3 : 1, n = Math.max(1, Math.ceil(s / i - 1e-9)) * i, r = Math.max(0, ...(((_ = this.below) == null ? void 0 : _.values) ?? []).map((b) => b ?? 0)), o = r > 5e-4 ? Math.max(r * 1.15, n * 0.05) : 0, l = (b) => `${b / (n + o) * 100}%`, c = Array.from({ length: Math.round(n / i) + 1 }, (b, k) => k * i), p = i < 0.01 ? 3 : i < 0.1 ? 2 : i < 1 ? 1 : 0, g = this.lead && this.stacks[0] ? this.stacks[0].values : e, h = g.reduce((b, k, A) => (k ?? 0) > (g[b] ?? 0) ? A : b, 0), u = this._at !== null && this._at < e.length && (e[this._at] !== null || (((E = this.ghost) == null ? void 0 : E.values[this._at]) ?? null) !== null) ? this._at : null, y = u !== null ? this._read(u) : this.summary || (t > 0 ? a("bars.highest", { v: this._read(h) }) : "");
    return d`
      <div class="out">${y}</div>
      <div class="grid">
        <div class="unit">${this.unit}</div><div></div>
        <div class="y"><b>${z(n, p)}</b>${c.map((b) => d`<span style="bottom:${l(o + b)}">${z(b, p)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${y} @pointerleave=${() => this._at = null}>
          ${c.map((b) => d`<div class="line ${b === 0 ? "zero" : ""}" style="bottom:${l(o + b)}"></div>`)}
          <div class="bars">${this.buckets.map((b, k) => {
      var v, C;
      let A = 0;
      const S = this.stacks.reduce((U, H, pe) => (H.values[k] ?? 0) > 0 ? pe : U, -1);
      return d`<div class="bar ${u === k ? "on" : ""}" @pointerenter=${() => this._at = k}>
              ${(((v = this.ghost) == null ? void 0 : v.values[k]) ?? 0) > 0 ? d`<i class="ghost" style="bottom:${l(o)};height:${l(this.ghost.values[k])}"></i>` : m}
              ${this.stacks.map((U, H) => {
        const pe = U.values[k] ?? 0;
        if (pe <= 0) return m;
        const rt = d`<i class=${H === S ? "top" : ""} style="bottom:${l(o + A)};height:${l(pe)};--c:${U.color};background:${U.color}"></i>`;
        return A += pe, rt;
      })}
              ${(((C = this.below) == null ? void 0 : C.values[k]) ?? 0) > 0 ? d`<i class="neg" style="top:${l(n)};height:${l(this.below.values[k])};background:${this.below.color}"></i>` : m}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map((b) => d`<span>${b.tick}</span>`)}</div>
      </div>`;
  }
};
ee.styles = [
  q,
  W`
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
he([
  f({ attribute: !1 })
], ee.prototype, "buckets", 2);
he([
  f({ attribute: !1 })
], ee.prototype, "stacks", 2);
he([
  f({ attribute: !1 })
], ee.prototype, "below", 2);
he([
  f({ attribute: !1 })
], ee.prototype, "ghost", 2);
he([
  f()
], ee.prototype, "unit", 2);
he([
  f({ type: Number })
], ee.prototype, "decimals", 2);
he([
  f()
], ee.prototype, "summary", 2);
he([
  f({ type: Boolean })
], ee.prototype, "lead", 2);
he([
  f({ type: Boolean, reflect: !0 })
], ee.prototype, "light", 2);
he([
  M()
], ee.prototype, "_at", 2);
ee = he([
  F("em-bars")
], ee);
var pn = Object.defineProperty, un = Object.getOwnPropertyDescriptor, as = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? un(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && pn(t, s, n), n;
};
let yt = class extends T {
  constructor() {
    super(...arguments), this.months = [], this.value = "";
  }
  render() {
    return this.months.length ? d`<select aria-label=${a("cmp.with")} title=${a("cmp.with")}
      @change=${(e) => this.dispatchEvent(new CustomEvent("month-picked", { detail: e.target.value, bubbles: !0, composed: !0 }))}>
      ${this.months.map((e) => d`<option value=${e.key} .selected=${e.key === this.value}>${e.label}</option>`)}
      <option value="" .selected=${this.value === ""}>${a("cmp.off")}</option></select>` : m;
  }
};
yt.styles = [
  q,
  W`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
as([
  f({ attribute: !1 })
], yt.prototype, "months", 2);
as([
  f()
], yt.prototype, "value", 2);
yt = as([
  F("em-month-select")
], yt);
var mn = Object.defineProperty, gn = Object.getOwnPropertyDescriptor, ge = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? gn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && mn(t, s, n), n;
};
let se = class extends T {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.main = { label: "", value: ["–", ""] }, this.compare = { day: null, month: null }, this.months = [], this.picked = "", this.range = "day";
  }
  _note() {
    const e = this.compare[this.range];
    if (e === null) return "";
    const t = Math.round(e * 100);
    if (this.range === "month")
      return t === 0 ? a("cmp.same_short") : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${z(Math.abs(t))}%` })}`;
    const s = a("cmp.usual");
    return t === 0 ? a("cmp.same", { what: s }) : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more" : "cmp.less", { pct: `${z(Math.abs(t))}%`, what: s })}`;
  }
  render() {
    const e = this._note(), { main: t } = this, s = this.chart, i = this.range === "month" && this.months.length > 0;
    return d`<section class="card pad" aria-label=${this.name}>
      <div class="top">
        <div class="title"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2></div>
        <div class="main"><div class="now"><b>${t.value[0]}</b><span>${t.value[1]}</span></div><div class="label">${t.label}${t.cost ? d` · <span class="cost">${t.cost}</span>` : m}</div></div>
      </div>
      <slot name="parts"></slot>
      ${e || i ? d`<div class="compare">${e ? d`<span class="note">${e}</span>` : m}
        ${i ? d`<em-month-select .months=${this.months} .value=${this.picked}></em-month-select>` : m}</div>` : m}
      ${s ? d`<em-bars .buckets=${s.buckets} .stacks=${s.stacks} .below=${s.below} .ghost=${s.ghost} .unit=${s.unit} .decimals=${s.decimals} .summary=${s.summary ?? ""} .light=${!!s.light}></em-bars>` : m}
      <slot name="past"></slot>
    </section>`;
  }
};
se.styles = [
  q,
  de,
  W`
      :host { display: block; min-width: 0; }
      .card { height: 100%; }
      .top { display: flex; justify-content: space-between; gap: 8px 16px; }
      .title { display: flex; align-items: center; gap: 9px; min-height: 36px; --mdc-icon-size: 21px; }
      .main { text-align: right; font-variant-numeric: tabular-nums; }
      .now { display: flex; justify-content: flex-end; gap: 5px; white-space: nowrap; }
      .now b { font-size: 46px; font-weight: 300; line-height: 1; letter-spacing: -1px; }
      .now span { padding-top: 3px; font-size: 17px; font-weight: 300; color: var(--secondary-text-color); }
      .label { font-size: 13px; color: var(--secondary-text-color); }
      .now + .label { padding-top: 4px; }
      .cost { font-size: 14px; color: var(--secondary-text-color); }
      .compare { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 32px; font-size: 13px; }
      .note { padding: 4px 11px; border-radius: 14px; border: 1px solid var(--em-border); }
      em-bars { flex: 1; }
      @media (max-width: 360px) { .now b { font-size: 36px; } }
    `
];
ge([
  f()
], se.prototype, "name", 2);
ge([
  f()
], se.prototype, "icon", 2);
ge([
  f()
], se.prototype, "color", 2);
ge([
  f({ attribute: !1 })
], se.prototype, "main", 2);
ge([
  f({ attribute: !1 })
], se.prototype, "chart", 2);
ge([
  f({ attribute: !1 })
], se.prototype, "compare", 2);
ge([
  f({ attribute: !1 })
], se.prototype, "months", 2);
ge([
  f()
], se.prototype, "picked", 2);
ge([
  f()
], se.prototype, "range", 2);
se = ge([
  F("em-carrier")
], se);
var fn = Object.defineProperty, vn = Object.getOwnPropertyDescriptor, nt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? vn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && fn(t, s, n), n;
};
const Et = 72;
let Ae = class extends T {
  constructor() {
    super(...arguments), this.devices = [], this.solar = !1, this.grid = !1, this._narrow = !1, this._resize = new ResizeObserver(([e]) => this._narrow = e.contentRect.width > 0 && e.contentRect.width < 600);
  }
  connectedCallback() {
    super.connectedCallback(), this._resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resize.disconnect();
  }
  _wire(e, t, s) {
    const i = t >= 1, n = Math.max(1.2, 6 - Math.log10(Math.max(t, 1)) * 1.4);
    return Ss`<path d=${e} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? Ss`<circle r="4.5" style="fill:${s};offset-path:path('${e}');animation-duration:${n.toFixed(1)}s"></circle>` : m}`;
  }
  render() {
    const e = this.live, t = e.house ?? 0, s = this.devices.filter((S) => !S.parent_id && (e.devices[S.id] ?? 0) >= 1).sort((S, v) => e.devices[v.id] - e.devices[S.id]), i = s.slice(0, 4), n = Math.max(0, t - i.reduce((S, v) => S + e.devices[v.id], 0)), r = i.map((S) => ({ name: S.name, w: e.devices[S.id], icon: ye(S), rest: !1 }));
    this.grid && e.house !== null && r.push({ name: a(s.length > 4 ? "flow.rest" : "flow.unmeasured"), w: n, icon: "mdi:help-circle-outline", rest: !0 });
    const o = this._narrow, l = o ? 176 : 214, c = o ? 206 : 236, p = o ? 114 : 140, g = o ? 0 : 4, h = o ? 300 : l - (r.length - 1) * Et / 2, u = o ? 316 : 590, y = o ? r.length ? h + (r.length - 1) * Et + 30 : 260 : 400, _ = g + 92, E = (S) => {
      const v = h + S * Et, C = c + 52;
      return o ? `M${C} ${l + 52}L${C} ${v - 18}Q${C} ${v} ${C - 18} ${v}L206 ${v}` : `M340 ${l}C380 ${l} 370 ${v} 410 ${v}`;
    }, b = o ? 24 : 36, k = b + 84, A = `${a("flow.grid")} ${Y(e.import)}, ${a("flow.solar")} ${Y(e.solar)}, ${a("flow.home")} ${Y(e.house)}`;
    return d`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><span class="live">${a("range.now")}</span></div>
      <div class="scroll"><div class="area" style="width:${u}px;height:${y}px">
        <svg width=${u} height=${y} role="img" aria-label=${A}>
          ${this.grid ? this._wire(`M${_} ${l + 4}L${c} ${l + 4}`, e.import ?? 0, "var(--em-grid)") : m}
          ${this.solar && this.grid ? this._wire(`M${p + 34} ${k}C${p + 34} ${l - 30} ${_ + 40} ${l - 10} ${_} ${l - 10}`, e.export, "var(--em-export)") : m}
          ${this.solar ? this._wire(`M${p + 50} ${k}C${p + 50} ${l - 30} ${c - 40} ${l - 10} ${c} ${l - 10}`, Math.max(0, e.solar - e.export), "var(--em-solar)") : m}
          ${r.map((S, v) => this._wire(E(v), S.w, S.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? d`<div class="node" style="left:${g}px;top:${l - 46}px;width:92px;height:92px;border-color:var(--em-grid)">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? d`<span>← ${Y(e.export)}</span><b>→ ${Y(e.import)}</b>` : d`<b>${Y(e.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : m}
        ${this.solar ? d`<div class="node" style="left:${p}px;top:${b}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${Y(e.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : m}
        <div class="node" style="left:${c}px;top:${l - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${Y(e.house)}</b><span class="cap" style=${o ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${r.map((S, v) => d`<div class="use ${o ? "back" : ""}" style="top:${h + v * Et - 24}px;left:${o ? 0 : 410}px;width:${o ? 206 : 180}px">
          <span class="ring" style=${S.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${S.icon} style=${S.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${S.name}</span><b>${Y(S.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
Ae.styles = [
  q,
  de,
  W`
      :host { display: block; min-width: 0; }
      .card { height: 100%; }
      .scroll { flex: 1; display: flex; align-items: flex-start; }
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
nt([
  f({ attribute: !1 })
], Ae.prototype, "live", 2);
nt([
  f({ attribute: !1 })
], Ae.prototype, "devices", 2);
nt([
  f({ type: Boolean })
], Ae.prototype, "solar", 2);
nt([
  f({ type: Boolean })
], Ae.prototype, "grid", 2);
nt([
  M()
], Ae.prototype, "_narrow", 2);
Ae = nt([
  F("em-flow")
], Ae);
var _n = Object.defineProperty, yn = Object.getOwnPropertyDescriptor, ls = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? yn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && _n(t, s, n), n;
};
let bt = class extends T {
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
bt.styles = [
  q,
  W`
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
ls([
  f({ attribute: !1 })
], bt.prototype, "bars", 2);
ls([
  f()
], bt.prototype, "picked", 2);
bt = ls([
  F("em-months")
], bt);
var bn = Object.defineProperty, $n = Object.getOwnPropertyDescriptor, $e = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? $n(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && bn(t, s, n), n;
};
const ke = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }], Ls = (e, t) => !!e && (ke.some(({ key: s }) => e.costs.month[s]) || !!t.settings.capacity_price_kw_year), ii = (e, t, s) => ke.reduce((i, { key: n, sign: r }) => i + r * B(e.costs.month[n] ?? []), 0) + (zt(s == null ? void 0 : s.month_peak_w, t.settings) ?? 0);
let re = class extends T {
  constructor() {
    super(...arguments), this.other = null, this.months = [], this.range = "day", this.label = "", this.past = !1, this._label = (e) => a(e === "import" ? "cost.import" : e === "export" ? "cost.export" : e);
  }
  get _colors() {
    return { import: "var(--em-grid)", export: "var(--em-export)", gas: "var(--em-gas)", water: "var(--em-water)" };
  }
  /** Net cost of each day of an earlier month; null where something was not recorded. */
  _net(e) {
    const t = ke.filter(({ key: s }) => e.costs[s]);
    return e.house.map((s, i) => t.reduce((n, { key: r, sign: o }) => {
      const l = e.costs[r][i];
      return n === null || l === null ? null : n + o * l;
    }, t.length ? 0 : null));
  }
  _rows() {
    var o, l, c;
    const { day: e, month: t } = this.model.costs, s = this.other, i = ke.filter(({ key: p }) => t[p]).map(({ key: p, sign: g }) => {
      const h = s != null && s.costs[p] ? Mt(s.costs[p], this.model.today) : null;
      return { label: this._label(p), color: this._colors[p], day: g * B(e[p]), month: g * B(t[p]), then: h === null ? null : g * h };
    }), n = this.config.settings, r = zt((o = this.live) == null ? void 0 : o.month_peak_w, n);
    return r !== null && this.range === "month" && i.push({ label: a("cost.capacity"), color: "var(--em-rest)", day: null, month: r, then: s ? zt((c = (l = this.live) == null ? void 0 : l.months[s.key]) == null ? void 0 : c.w, n) : null }), i;
  }
  _table(e) {
    const t = (l) => e.reduce((c, p) => c + (l(p) ?? 0), 0), s = this.range === "month", i = e.length > 0 && e.every((l) => l.then !== null), n = { day: t((l) => l.day), month: t((l) => l.month), then: i ? t((l) => l.then) : null }, r = this.other ? De(this.other.key, this.model.today.key.slice(0, 4), "short") : "", o = (l, c) => {
      if (!this.other || !s) return m;
      const p = We(Math.abs(l), c === null ? null : Math.abs(c));
      return d`<td>${_e(c)}</td><td>${p === null ? "–" : Gs(p)}</td>`;
    };
    return d`<div class="scroll"><table>
      <thead><tr><th scope="col">${a("cost.item")}</th><th scope="col">${this.label}</th>
        ${this.other && s ? d`<th scope="col">${this.past ? r : a("cost.same_days", { month: r })}</th><th scope="col">${a("cost.diff")}</th>` : m}</tr></thead>
      <tbody>${e.map((l) => d`<tr><th scope="row"><span><i style="background:${l.color}"></i>${l.label}</span></th><td>${_e(s ? l.month : l.day)}</td>${o(l.month, l.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${a("cost.total")}</th><td>${_e(s ? n.month : n.day)}</td>${o(n.month, n.then)}</tr></tfoot>
    </table></div>
    ${e.some((l) => l.label === a("cost.capacity")) ? d`<div class="muted note">${a("cost.capacity_note")}</div>` : m}`;
  }
  _past() {
    var o;
    const e = this.model, t = this.config.settings, s = e.today.key.slice(0, 4), i = [...e.months].reverse().filter((l) => ke.some(({ key: c }) => {
      var p;
      return (p = l.costs[c]) == null ? void 0 : p.some((g) => g !== null);
    })).map((l) => {
      var h, u;
      const c = zt((u = (h = this.live) == null ? void 0 : h.months[l.key]) == null ? void 0 : u.w, t), p = ke.reduce((y, { key: _, sign: E }) => y + E * B(l.costs[_] ?? []), 0) + (c ?? 0), g = this._net(l).includes(null) || !!t.capacity_price_kw_year && c === null;
      return { key: l.key, name: De(l.key, s), short: De(l.key, s, "short"), value: p, text: `${z(p)}${g ? "*" : ""}`, label: _e(p), partial: g };
    });
    if (!i.length) return m;
    const n = ii(e, this.config, this.live), r = [...i, { key: e.today.key, name: De(e.today.key, s), short: De(e.today.key, s, "short"), value: n, text: z(n), label: _e(n), current: !0 }];
    return d`<em-months .bars=${r} .picked=${((o = this.other) == null ? void 0 : o.key) ?? ""}></em-months>
      <div class="muted note">${a("cost.months")}${i.some((l) => l.partial) ? ` ${a("cost.partial")}` : ""}</div>`;
  }
  render() {
    var c;
    const e = this.range === "month" ? "month" : "day", t = this._rows(), s = this.model, i = s.costs[e], n = e === "month", r = ke.some(({ key: p }) => i[p]), o = ke.filter(({ key: p, sign: g }) => g > 0 && i[p]).map(({ key: p }) => ({ name: this._label(p), color: this._colors[p], values: i[p] })), l = n && this.other ? { name: De(this.other.key, s.today.key.slice(0, 4)), values: this._net(this.other) } : void 0;
    return d`<section class="card pad" aria-label=${a("cost.title")}>
      <div class="head"><h2>${a("cost.title")}</h2><div class="pickers">
        ${n ? d`<em-month-select .months=${this.months} .value=${((c = this.other) == null ? void 0 : c.key) ?? ""}></em-month-select>` : m}</div></div>
      <div class="total"><b>${_e(t.reduce((p, g) => p + (g[e] ?? 0), 0))}</b><span class="muted">${this.label}</span></div>
      <div class="split">
        ${r ? d`<div class="side"><div class="muted note">${a(this.past ? n ? "cost.past.month" : "cost.past.day" : n ? "cost.sub.month" : "cost.sub.day", { when: this.label })}</div>
          <em-bars .buckets=${s.ranges[e].buckets} .unit=${mt()} .decimals=${2} .stacks=${o} .ghost=${l}
            .below=${i.export ? { name: this._label("export"), color: this._colors.export, values: i.export } : void 0}></em-bars></div>` : m}
        <div class="side">${this._table(t)}${n ? this._past() : m}</div>
      </div>
    </section>`;
  }
};
re.styles = [
  q,
  de,
  ti,
  W`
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
$e([
  f({ attribute: !1 })
], re.prototype, "config", 2);
$e([
  f({ attribute: !1 })
], re.prototype, "model", 2);
$e([
  f({ attribute: !1 })
], re.prototype, "live", 2);
$e([
  f({ attribute: !1 })
], re.prototype, "other", 2);
$e([
  f({ attribute: !1 })
], re.prototype, "months", 2);
$e([
  f()
], re.prototype, "range", 2);
$e([
  f()
], re.prototype, "label", 2);
$e([
  f({ type: Boolean })
], re.prototype, "past", 2);
re = $e([
  F("em-costs")
], re);
var wn = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, wt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? xn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && wn(t, s, n), n;
};
let Ve = class extends T {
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
          ${e.icon ? d`<ha-icon .icon=${e.icon}></ha-icon>` : m}<span>${e.label}</span>
        </button>`
    )}
    </div>`;
  }
  _pick(e) {
    e.value !== this.value && this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: e.value }, bubbles: !0, composed: !0 }));
  }
};
Ve.styles = [
  q,
  W`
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
wt([
  f({ attribute: !1 })
], Ve.prototype, "options", 2);
wt([
  f({ attribute: !1 })
], Ve.prototype, "value", 2);
wt([
  f({ reflect: !0 })
], Ve.prototype, "size", 2);
wt([
  f({ type: Boolean, reflect: !0 })
], Ve.prototype, "wrap", 2);
Ve = wt([
  F("em-segmented")
], Ve);
var kn = Object.defineProperty, En = Object.getOwnPropertyDescriptor, cs = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? En(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && kn(t, s, n), n;
};
let $t = class extends T {
  constructor() {
    super(...arguments), this.tz = "UTC", this._narrow = matchMedia("(max-width: 600px)"), this._resized = () => this.requestUpdate();
  }
  _go(e) {
    this.dispatchEvent(new CustomEvent("period", { detail: e, bubbles: !0, composed: !0 }));
  }
  _iso(e) {
    const t = oe(e, this.tz);
    return `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
  }
  _pick(e) {
    const [t, s, i] = e.target.value.split("-").map(Number);
    t > 1999 && s && i && this._go(rs(this.period.view, Q(t, s, i, this.tz), Date.now(), this.tz));
  }
  connectedCallback() {
    super.connectedCallback(), this._narrow.addEventListener("change", this._resized);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._narrow.removeEventListener("change", this._resized);
  }
  render() {
    const e = this._narrow.matches, t = this.period, s = Date.now(), i = t.at ?? Tt(t.view, s, this.tz), n = oe(i, this.tz).year === oe(s, this.tz).year ? {} : { year: "numeric" }, r = new Date(i).toLocaleDateString(Xe(), {
      timeZone: this.tz,
      ...t.view === "day" ? { weekday: "short", day: "numeric", month: "short", ...n } : { month: e ? "short" : "long", year: "numeric" }
    }), o = (c) => () => this._go(Xi(t, c, s, this.tz)), l = (c) => a(`period.${c}_${t.view}`);
    return d`
      <em-segmented .size=${e ? "sm" : "md"} .value=${t.view} .options=${[{ value: "day", label: a(t.at === null ? "range.day" : "period.day") }, { value: "month", label: a("range.month") }]}
        @value-changed=${(c) => {
      c.stopPropagation(), this._go(Qi(t, c.detail.value, s, this.tz));
    }}></em-segmented>
      <div class="step">
        <button class="icon" aria-label=${l("back")} title=${l("back")} @click=${o(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <label class="date"><span aria-live="polite">${r}</span><input type="date" aria-label=${a("period.pick")} .value=${this._iso(i)} max=${this._iso(s)} @change=${this._pick}></label>
        <button class="icon" ?disabled=${t.at === null} aria-label=${l("next")} title=${l("next")} @click=${o(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        ${t.at === null ? m : d`<button class="icon" aria-label=${a("period.current")} title=${a("period.current")} @click=${() => this._go({ view: t.view, at: null })}><ha-icon icon="mdi:calendar-today"></ha-icon></button>`}
      </div>`;
  }
};
$t.styles = [
  q,
  de,
  W`
      :host { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 20px; }
      em-segmented { flex: 0 1 auto; }
      .step { min-width: 0; display: flex; align-items: center; }
      button.icon { width: 36px; height: 36px; }
      .date { position: relative; min-width: 0; padding: 6px 4px; min-width: 92px; border-radius: 8px; text-align: center; font-size: 15px; font-weight: 500; white-space: nowrap; }
      .date:hover { background: var(--em-fill); }
      .date:focus-within { outline: 2px solid var(--primary-color); }
      /* The whole label opens the date picker of the phone or browser. */
      input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }
      input::-webkit-calendar-picker-indicator { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
      @media (max-width: 600px) { :host { gap: 0 4px; justify-content: space-between; } .date { min-width: 72px; padding: 6px 0; font-size: 14px; } }
    `
];
cs([
  f({ attribute: !1 })
], $t.prototype, "period", 2);
cs([
  f()
], $t.prototype, "tz", 2);
$t = cs([
  F("em-period")
], $t);
var Sn = Object.defineProperty, An = Object.getOwnPropertyDescriptor, J = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? An(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Sn(t, s, n), n;
};
const Qt = "rest";
let Z = class extends T {
  constructor() {
    super(...arguments), this.present = null, this.model = null, this.shown = { view: "day", at: null }, this.period = { view: "day", at: null }, this.editing = !1, this.layout = { card_order: [], default_range: "day" }, this._dragged = null, this._dom = [], this._places = /* @__PURE__ */ new Map(), this._picked = null, this._of = (e) => this.config.sources.filter((t) => t.kind === e), this._cell = (e) => {
      var t;
      return ((t = this._cards) == null ? void 0 : t.querySelector(`[data-card="${e}"]`)) ?? null;
    }, this._shown = () => je(this.layout.card_order).filter((e) => this._cell(e)), this._move = (e) => {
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
      o && o !== e.id && o !== e.over && (this.layout = { ...this.layout, card_order: Ws(je(this.layout.card_order), e.id, o) }), e.over = o, e.frame = requestAnimationFrame(this._follow);
    }, this._name = (e, t = "long") => De(e, this.model.today.key.slice(0, 4), t), this._cost = (e) => e == null ? "" : _e(e), this._figure = (e, t = "") => ({ label: this._when(), value: Ii(e), cost: t }), this._pickMonth = (e) => {
      this._month = e.detail;
    };
  }
  willUpdate(e) {
    if (e.has("editing")) {
      this._endDrag();
      const { card_order: t, default_range: s } = this.config.settings;
      this.layout = { card_order: je(t), default_range: s }, this._places.clear();
    }
    this._drag || (this._dom = je(this.editing ? this.layout.card_order : this.config.settings.card_order));
  }
  updated() {
    this.editing && this._settle();
  }
  get _past() {
    return this.shown.at !== null;
  }
  /** "Vandaag", "Deze maand", "29 december" or "november". */
  _when(e = "long") {
    const { view: t, at: s } = this.shown;
    if (s === null) return a(e === "short" ? `range.${t}` : t === "day" ? "today" : "this_month");
    const i = this.hass.config.time_zone;
    return new Date(s).toLocaleDateString(Xe(), t === "day" ? { timeZone: i, day: "numeric", month: e } : { timeZone: i, month: e });
  }
  _step(e, t) {
    const s = this._shown(), i = s[s.indexOf(e) + t];
    i && (this.layout = { ...this.layout, card_order: Ws(je(this.layout.card_order), e, i) });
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
    for (const { id: s } of gt) {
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
    return d`<em-month-select .months=${this._choices} .value=${((e = this._other) == null ? void 0 : e.key) ?? ""}></em-month-select>`;
  }
  /** This month against the same days of the chosen month. */
  _ratio(e, t) {
    return e == null || !t || !this.model ? null : We(e, Mt(t, this.model.today));
  }
  _soFar() {
    const e = this.model, t = this._other;
    if (!e || !t) return m;
    const s = this._name(t.key), i = Mt(t.house, e.today), n = We(e.totals.month.house, i);
    if (i === null) return d`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (n === null) return m;
    const r = Math.round(n * 100);
    return d`<div class="strong">${a(`cmp.${this._past ? "whole" : "so_far"}.${r > 0 ? "more" : r < 0 ? "less" : "same"}`, { pct: `${z(Math.abs(r))}%`, month: s, v: ve(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _allMonths() {
    var n;
    const e = this.model, t = ((e == null ? void 0 : e.months) ?? []).filter((r) => r.house.some((o) => o !== null));
    if (!e || !t.length) return m;
    const s = (r, o, l = "") => ({ key: r, name: this._name(r), short: this._name(r, "short"), value: o, text: `${z(o)}${l}`, label: ve(o) }), i = [...t].reverse().map((r) => s(r.key, B(r.house), r.house.includes(null) ? "*" : ""));
    return d`<em-months .bars=${[...i, { ...s(e.today.key, e.totals.month.house), current: !0 }]} .picked=${((n = this._other) == null ? void 0 : n.key) ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${i.some((r) => r.text.endsWith("*")) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  _electricity() {
    var r;
    const e = this.shown.view, t = this.model, s = t == null ? void 0 : t.totals[e], i = (o, l, c) => d`<div><i style="background:${o}"></i><span class="muted">${l}</span><b>${ve(c)}</b></div>`, n = this.config.phases.filter((o) => o.power_entity || o.energy_entity);
    return d`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .main=${this._figure(ve(s == null ? void 0 : s.house), this._cost(t == null ? void 0 : t.money[e].cost))}
      .compare=${{ day: (t == null ? void 0 : t.compare.day.house) ?? null, month: null }} .chart=${this._use(e)}
      .months=${this._choices} .picked=${((r = this._other) == null ? void 0 : r.key) ?? ""} .range=${e}>
      ${t != null && t.hasSun && s ? d`<div class="legend" slot="parts">
        ${i("var(--em-grid)", a("use.grid"), s.import)}${i("var(--em-solar)", a("use.solar"), s.solarUsed)}${i("var(--em-export)", a("use.export"), s.export)}</div>` : m}
      ${n.length && s ? d`<div class="per" slot="parts"><span class="muted">${a("phase.per")}</span>${n.map((o) => d`<span>${o.name} <b>${ve(s.phases[o.id])}</b></span>`)}</div>` : m}
      ${e === "month" ? d`<div slot="parts">${this._soFar()}</div><div class="past" slot="past">${this._allMonths()}</div>` : m}</em-carrier>`;
  }
  /** What the house uses at this moment, the last hour, and which devices take it. */
  _liveUse(e) {
    const t = this.config.devices.filter((c) => (e.devices[c.id] ?? 0) >= 1).map((c) => ({ name: c.name, icon: ye(c), w: e.devices[c.id] })).sort((c, p) => p.w - c.w);
    this._of("grid").length && (e.unmeasured ?? 0) >= 1 && t.push({ name: a("dev.unmeasured"), icon: "mdi:help-circle-outline", w: e.unmeasured });
    const s = Math.max(1, ...t.map((c) => c.w)), i = this._use("now"), n = i != null && i.stacks.some((c) => c.values.some(Boolean)) ? i : void 0, [r, o] = Ks(e.house), l = ["gas", "water"].flatMap((c) => {
      const p = this._of(c).map((h) => h.power_entity).filter((h) => Ie(this.hass.states, h) !== null), g = p.reduce((h, u) => h + Ie(this.hass.states, u), 0);
      return p.length ? [d`<span><ha-icon .icon=${Qe[c]} style="color:var(--em-${c})"></ha-icon>${a(c)} <b>${z(g, g >= 100 ? 0 : 1)} ${this.hass.states[p[0]].attributes.unit_of_measurement ?? ""}</b></span>`] : [];
    });
    return d`<section class="card pad" aria-label=${a("live.title")}>
      <div class="head"><h2>${a("live.title")}</h2><span class="live">${a("range.now")}</span></div>
      <div class="facts"><div class="big"><b>${r}</b><span class="muted">${o}</span></div></div>
      ${l.length ? d`<div class="per">${l}</div>` : m}
      ${t.length ? d`<div class="using">${t.map((c) => d`<ha-icon .icon=${c.icon}></ha-icon><span>${c.name}</span><div class="meter"><i style="width:${c.w / s * 100}%"></i></div><b>${Y(c.w)}</b>`)}</div>` : m}
      ${n ? d`<div class="muted" style="font-size:14px">${a("sub.now")}</div>
        <em-bars .buckets=${n.buckets} .stacks=${n.stacks} .below=${n.below} .unit=${n.unit} .summary=${n.summary ?? ""}></em-bars>` : m}
    </section>`;
  }
  /** What the house used, from the sun and from the grid, with what went back below it. */
  _use(e) {
    const t = e === "now" ? this.present : this.model;
    if (!t) return;
    const s = t.ranges[e], i = t.totals[e], n = e === "now", r = (c) => n ? c.map((p) => p === null ? null : p * 12) : c, o = e === "month" ? this._other : null, l = i.house > 0 ? `${z(i.solarUsed / i.house * 100)}%` : "0%";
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
  _solar() {
    var n, r;
    if (!this._of("solar").length) return m;
    const e = this.model, t = this.shown.view, s = t === "month" ? this._other : null, i = e ? {
      buckets: e.ranges[t].buckets,
      unit: "kWh",
      light: !0,
      stacks: [{ name: a("solar.title"), color: "var(--em-solar)", values: e.ranges[t].solar }],
      ghost: s ? { name: this._name(s.key), values: s.solar } : void 0
    } : void 0;
    return d`<em-carrier .name=${a("solar.title")} .icon=${Qe.solar} color="var(--em-solar)" .main=${this._figure(ve(e == null ? void 0 : e.totals[t].solar))}
      .chart=${i} .compare=${{ day: (e == null ? void 0 : e.compare.day.solar) ?? null, month: this._ratio(e == null ? void 0 : e.totals.month.solar, (n = this._other) == null ? void 0 : n.solar) }}
      .months=${this._choices} .picked=${((r = this._other) == null ? void 0 : r.key) ?? ""} .range=${t}></em-carrier>`;
  }
  _volume(e) {
    var l, c;
    const t = this._of(e);
    if (!t.length) return m;
    const s = this.hass.states, i = this.model, n = t.some((p) => {
      var g;
      return /Wh$/.test(((g = s[p.energy_entity ?? ""]) == null ? void 0 : g.attributes.unit_of_measurement) ?? "");
    }), r = (p) => n ? ve(p) : Vi(p, e === "water"), o = this.shown.view;
    return d`<em-carrier .name=${a(e)} .icon=${Qe[e]} color="var(--em-${e})" .main=${this._figure(r(i == null ? void 0 : i.totals[o][e]), this._cost(i == null ? void 0 : i.money[o][e]))}
      .chart=${this._volumeChart(e, n)} .compare=${{ day: (i == null ? void 0 : i.compare.day[e]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[e], (l = this._other) == null ? void 0 : l[e]) }}
      .months=${this._choices} .picked=${((c = this._other) == null ? void 0 : c.key) ?? ""} .range=${this.shown.view}></em-carrier>`;
  }
  _volumeChart(e, t) {
    const s = this.model;
    if (!s) return;
    const i = this.shown.view, n = i === "month" ? this._other : null, r = s.ranges[i][e], o = e === "water" && [...r, ...(n == null ? void 0 : n.water) ?? []].every((c) => (c ?? 0) < 1), l = (c) => o ? c.map((p) => p === null ? null : p * 1e3) : c;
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
    const t = this.present, s = (o, l, c, p, g = "", h = p) => d`<div class="chip" title="${l}: ${p}"><ha-icon .icon=${o} style=${g ? `color:${g}` : ""}></ha-icon><span class="long">${l}</span><span class="short">${c}</span>
        <span class="strong long">${p}</span><span class="strong short">${h}</span></div>`, i = this._busiest(e), n = (i == null ? void 0 : i.share) != null ? `${z(i.share * 100)}%` : "";
    return d`<div class="chips">
      ${e.house !== null ? s("mdi:lightning-bolt", a("chip.now"), a("chip.now"), Y(e.house), "var(--em-grid)") : m}
      ${t != null && t.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), a("flow.solar"), ve(t.totals.day.solar), "var(--em-solar)") : m}
      ${(r = this.live) != null && r.month_peak_w ? s("mdi:summit", a("chip.peak"), a("chip.peak_short"), `${z(this.live.month_peak_w / 1e3, 1)} kW`) : m}
      ${n ? s("mdi:format-columns", i.name, i.name, a("chip.load", { pct: n }), "", n) : m}
      ${t && Ls(t, this.config) ? s("mdi:cash", a("chip.cost"), a("cost.title"), _e(ii(t, this.config, this.live))) : m}
      ${t && t.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), a("chip.saved_short"), _e(t.money.month.saved), "var(--em-solar)") : m}
    </div>`;
  }
  _peak() {
    const e = this.live;
    if (!e || !this._of("grid").some((h) => h.power_entity)) return m;
    const t = (h) => h == null ? "–" : z(h / 1e3, 1), s = Object.entries(e.months).sort(([h], [u]) => h.localeCompare(u)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((h, [, u]) => h + Math.max(i, u.w), 0) / s.length : null, o = Math.max(i, e.month_peak_w ?? 0) - (e.projected_w ?? 0), l = e.months[e.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(Xe(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", p = Math.max(1, ...s.map(([, h]) => h.w)), g = (h, u, y) => d`<div><div class="muted strong">${h}</div><div class="big"><b>${u}</b><span class="muted">kW</span></div><div class="muted">${y}</div></div>`;
    return d`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${g(a("peak.quarter"), t(e.quarter_w), e.projected_w !== null ? a("peak.expected", { v: `${t(e.projected_w)} kW` }) : "")}
        ${g(a("peak.month"), t(e.month_peak_w), c || (e.month_peak_w ? "" : a("peak.none")))}
        ${g(a("peak.average"), t(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${e.projected_w !== null ? d`<div class="strong">${o > 0 ? a("peak.room", { v: `${t(o)} kW` }) : a("peak.over")}</div>` : m}
      ${s.length ? d`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([h, u]) => `${h} ${t(u.w)}`).join(", ")}">
        ${s.map(([h, u]) => d`<div class=${h === e.month ? "cur" : ""}><div class="fill"><span>${t(u.w)}</span><i style="flex:0 0 ${u.w / p * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${h}-15T12:00:00Z`)).toLocaleDateString(Xe(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? d`. ${a("peak.min", { v: `${z(i / 1e3, 1)} kW` })}` : m}</div>` : m}
    </section>`;
  }
  _busiest(e) {
    const t = this.config.phases.map((i) => ({ name: i.name, a: e.phases[i.id].a })).filter((i) => i.a !== null).sort((i, n) => Math.abs(n.a) - Math.abs(i.a));
    if (!t.length) return null;
    const s = this.config.settings.fuse_a;
    return { ...t[0], share: s ? Math.abs(t[0].a) / s : null };
  }
  _phases(e) {
    const t = this.config.phases;
    if (!t.length) return m;
    const s = this._busiest(e), i = this.config.settings.fuse_a, n = i || Math.max(1, ...t.map((r) => Math.abs(e.phases[r.id].a ?? 0)));
    return d`<section class="card pad" aria-label=${a("phase.title")}>
      <div class="head"><h2>${a("phase.title")}</h2><span class="live">${a("range.now")}</span></div>
      ${s ? d`<div class="strong">${i ? a("phase.busiest", { name: s.name, pct: `${z(s.share * 100)}%`, a: z(i) }) : a("phase.busiest_plain", { name: s.name })}</div>` : m}
      <div class="scroll"><table class="phase">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:45%">${a("phase.current")}</th><th scope="col">${a("phase.now")}</th><th scope="col">${a("phase.voltage")}</th></tr></thead>
        <tbody>${t.map((r) => {
      const o = e.phases[r.id];
      return d`<tr><th scope="row">${r.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, Math.abs(o.a ?? 0) / n * 100)}%"></i></div><span>${z(o.a, 1)} A</span></div></td>
            <td>${z(o.w)}</td><td>${z(o.v)}</td></tr>`;
    })}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td></td><td>${z(t.reduce((r, o) => r + (e.phases[o.id].w ?? 0), 0))}</td><td></td></tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices() {
    const e = this.config;
    if (!e.devices.length) return m;
    const t = this.model, s = this.shown.view, i = s === "day" ? 2 : 1, n = t == null ? void 0 : t.totals[s], r = t != null && t.costs[s].import ? B(t.costs[s].import) : null, o = r !== null && (n != null && n.house) ? r / n.house : null, l = (v, C, U, H, pe = "") => ({ id: v, name: C, icon: U, v: H, behind: pe }), c = e.devices.map((v) => {
      var C;
      return l(v.id, v.name, ye(v), (n == null ? void 0 : n.devices[v.id]) ?? null, v.parent_id ? a("dev.behind", { name: ((C = e.devices.find((U) => U.id === v.parent_id)) == null ? void 0 : C.name) ?? "" }) : "");
    }).sort((v, C) => (C.v ?? 0) - (v.v ?? 0));
    this._of("grid").length && c.push(l(Qt, a("dev.unmeasured"), "mdi:help-circle-outline", (n == null ? void 0 : n.unmeasured) ?? null));
    const p = (n == null ? void 0 : n.house) ?? null, g = Math.max(1e-4, ...c.map((v) => v.v ?? 0)), h = c.find((v) => v.id === this._picked) ?? null, u = t == null ? void 0 : t.ranges[s], y = u && h ? h.id === Qt ? u.unmeasured : u.devices[h.id] : null, _ = u && y ? u.house.map((v, C) => v === null ? null : Math.max(0, v - (y[C] ?? 0))) : null, E = !!y && !y.some((v) => (v ?? 0) > 5e-4), b = s === "month" ? this._other : null, k = (v) => b ? v === null ? b.house : v === Qt ? b.unmeasured : b.devices[v] : void 0, A = (v, C) => {
      if (!b) return m;
      const U = this._ratio(C, k(v)), H = k(v) ? Mt(k(v), t.today) : null;
      return d`<td class="versus" title=${H === null ? "" : `${this._name(b.key)}: ${ve(H)}`}>${U === null ? "–" : Gs(U)}</td>`;
    }, S = (v) => o === null ? m : d`<td>${z(v === null ? null : v * o, 2)}</td>`;
    return d`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        ${s === "month" ? this._monthSelect() : m}</div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(h == null ? void 0 : h.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${a(`sub.${s}`, { when: this._when() })}</div></div>
            ${h ? d`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : m}</div>
          ${u ? d`<em-bars .buckets=${u.buckets} .unit=${"kWh"} .ghost=${b ? { name: this._name(b.key), values: k((h == null ? void 0 : h.id) ?? null) ?? [] } : void 0} .lead=${!!y} .summary=${E ? a("dev.none", { name: h.name }) : ""}
            .stacks=${y ? [{ name: h.name, color: "var(--em-grid)", values: y }, { name: a("dev.rest"), color: "var(--em-rest)", values: _ }] : [{ name: a("use.total"), color: "var(--em-grid)", values: u.house }]}></em-bars>` : m}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:40%">${a("dev.device")}</th><th scope="col">kWh</th>${b ? d`<th scope="col">${a("cmp.to", { month: this._name(b.key, "short") })}</th>` : m}
              ${o !== null ? d`<th scope="col">${mt()}</th>` : m}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${c.map((v) => d`<tr class=${(h == null ? void 0 : h.id) === v.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(h == null ? void 0 : h.id) === v.id ? "true" : "false"} @click=${() => this._picked = this._picked === v.id ? null : v.id}>
                <span class="disc"><ha-icon .icon=${v.icon}></ha-icon></span><span>${v.name}${v.behind ? d`<small>${v.behind}</small>` : m}</span></button></th>
              <td class="sel">${z(v.v, i)}</td>${A(v.id, v.v)}${S(v.v)}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${(v.v ?? 0) / g * 100}%"></i></div><span>${p ? `${z((v.v ?? 0) / p * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${z(p, i)}</td>${A(null, p)}${S(p)}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  _costs() {
    var s, i;
    const e = this.model;
    if (!e) return m;
    if (!Ls(e, this.config))
      return (s = this.hass.user) != null && s.is_admin && this.config.sources.some((n) => n.kind !== "solar") ? d`<section class="card pad"><h2>${a("cost.title")}</h2><div class="muted">${a("cost.empty")}</div></section>` : m;
    const t = this.live && this._past ? { ...this.live, month_peak_w: ((i = this.live.months[e.today.key]) == null ? void 0 : i.w) ?? null } : this.live;
    return d`<em-costs .config=${this.config} .model=${e} .live=${t} .label=${this._when()} .past=${this._past} .other=${this._other} .months=${this._choices} .range=${this.shown.view}></em-costs>`;
  }
  /** The appliances you want to hear about, and what each one is waiting for. */
  _tips() {
    var s;
    const e = ((s = this.live) == null ? void 0 : s.advice) ?? {}, t = this.config.devices.filter((i) => e[i.id]);
    return t.length ? d`<section class="card pad"><div class="head"><h2>${a("tip.title")}</h2><span class="live">${a("range.now")}</span></div><div class="tips">${t.map((i) => {
      const n = e[i.id], r = n.state.startsWith("good"), o = n.need_w * (this.config.settings.advice_solar_pct ?? 80) / 100;
      return d`<div class="tip"><span class="disc ${r ? "go" : n.state === "running" ? "on" : ""}"><ha-icon .icon=${ye(i)}></ha-icon></span>
        <div><div class="strong">${i.name}</div><div class=${r ? "strong" : "muted"}>${a(`tip.${n.state}`, { free: Y(n.surplus_w ?? 0), need: Y(o) })}</div></div></div>`;
    })}</div></section>` : m;
  }
  _card(e, t) {
    const s = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    switch (e) {
      case "electricity":
        return s ? this._electricity() : m;
      case "solar":
        return this._solar();
      case "gas":
      case "water":
        return this._volume(e);
      case "flow":
        return s ? d`<em-flow .live=${t} .devices=${this.config.devices} .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>` : m;
      case "live":
        return s ? this._liveUse(t) : m;
      case "period":
        return d`<section class="card bar" aria-label=${a("period.title")}><em-period .period=${this.period} .tz=${this.hass.config.time_zone}></em-period></section>`;
      case "tips":
        return this._tips();
      case "costs":
        return this._costs();
      case "peak":
        return this._peak();
      case "phases":
        return this._phases(t);
      case "devices":
        return this._devices();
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
      case "live":
        return a("live.title");
      case "period":
        return a("period.title");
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
    const i = this._title(e), n = gt.find((r) => r.id === e).shows;
    return d`<div class="grip"><ha-icon icon="mdi:drag"></ha-icon><span class="name">${i}</span>
      ${n ? d`<span class="muted always">${a(n === "now" ? "edit.now" : "edit.period")}</span>` : m}
      <button class="icon" ?disabled=${t} aria-label="${a("set.up")}: ${i}" title=${a("set.up")} @click=${() => this._step(e, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
      <button class="icon" ?disabled=${s} aria-label="${a("set.down")}: ${i}" title=${a("set.down")} @click=${() => this._step(e, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button></div>`;
  }
  render() {
    const e = Ji(this.config, this.hass.states, this.present), t = this.editing, s = this.period.at !== this.shown.at || this.period.view !== this.shown.view, i = t ? je(this.layout.card_order) : this._dom, n = this._dom.map((o) => ({ ...gt.find((l) => l.id === o), content: this._card(o, e) })).filter((o) => o.content !== m), r = i.filter((o) => n.some((l) => l.id === o));
    return d`
      ${t ? d`<div class="hint"><span>${a("edit.hint")}</span>
          <em-segmented size="sm" aria-label=${a("f.default_range")} .options=${[{ value: "day", label: a("range.day") }, { value: "month", label: a("range.month") }]} .value=${this.layout.default_range}
            @value-changed=${(o) => this.layout = { ...this.layout, default_range: o.detail.value }}></em-segmented>
          <button class="text" @click=${() => this.layout = { card_order: je([]), default_range: "day" }}>${a("edit.reset")}</button></div>` : this._chips(e)}
      <div class="cards ${t ? "edit" : ""} ${s ? "busy" : ""}" aria-busy=${s ? "true" : "false"}>${ln(n, (o) => o.id, ({ id: o, size: l, content: c }) => d`
        <div class="cell ${l} ${this._dragged === o ? "dragged" : ""}" data-card=${o} style=${this._dragged ? `order:${i.indexOf(o)}` : ""} @pointerdown=${(p) => this._hold(p, o)}>
          ${t ? this._grip(o, o === r[0], o === r[r.length - 1]) : m}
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
Z.styles = [
  q,
  de,
  ti,
  W`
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
      /* Stays below the header, so you can step through time from every card that follows. */
      .cards:not(.edit) > [data-card="period"] { position: sticky; top: 102px; z-index: 2; border-radius: var(--em-radius); background: var(--primary-background-color); }
      .bar { padding: 7px 10px; }
      @media (max-width: 600px) { .bar { padding: 4px 6px; } .legend { gap: 8px 14px; } }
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
    `
];
J([
  f({ attribute: !1 })
], Z.prototype, "hass", 2);
J([
  f({ attribute: !1 })
], Z.prototype, "config", 2);
J([
  f({ attribute: !1 })
], Z.prototype, "live", 2);
J([
  f({ attribute: !1 })
], Z.prototype, "present", 2);
J([
  f({ attribute: !1 })
], Z.prototype, "model", 2);
J([
  f({ attribute: !1 })
], Z.prototype, "shown", 2);
J([
  f({ attribute: !1 })
], Z.prototype, "period", 2);
J([
  f({ type: Boolean })
], Z.prototype, "editing", 2);
J([
  M()
], Z.prototype, "layout", 2);
J([
  M()
], Z.prototype, "_dragged", 2);
J([
  Lt(".cards")
], Z.prototype, "_cards", 2);
J([
  M()
], Z.prototype, "_picked", 2);
J([
  M()
], Z.prototype, "_month", 2);
Z = J([
  F("em-overview")
], Z);
var zn = Object.defineProperty, Mn = Object.getOwnPropertyDescriptor, fe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Mn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && zn(t, s, n), n;
};
let Pn = 0;
const St = 40;
let ie = class extends T {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++Pn}`;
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
    const s = Math.min(t.length, St) - 1;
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
        ${this.value ? d`<button class="icon" title=${a("pick.clear")} aria-label=${a("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : m}
      </div>
      ${this._open ? d`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(i) => i.preventDefault()}>
        ${s.slice(0, St).map((i, n) => d`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${t(i)}</div></div>`)}
        ${s.length > St ? d`<div class="foot">${a("pick.more", { n: s.length - St })}</div>` : m}
        ${s.length ? m : d`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? d`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : m}
      </div>` : m}
      ${this.helper ? d`<div class="help">${this.helper}</div>` : m}`;
  }
};
ie.styles = [
  q,
  de,
  W`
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
fe([
  f({ attribute: !1 })
], ie.prototype, "hass", 2);
fe([
  f()
], ie.prototype, "label", 2);
fe([
  f()
], ie.prototype, "helper", 2);
fe([
  f({ attribute: !1 })
], ie.prototype, "value", 2);
fe([
  f({ attribute: !1 })
], ie.prototype, "units", 2);
fe([
  M()
], ie.prototype, "_open", 2);
fe([
  M()
], ie.prototype, "_query", 2);
fe([
  M()
], ie.prototype, "_index", 2);
fe([
  M()
], ie.prototype, "_all", 2);
ie = fe([
  F("em-entity-picker")
], ie);
var Cn = Object.defineProperty, On = Object.getOwnPropertyDescriptor, Ut = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? On(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Cn(t, s, n), n;
};
let tt = class extends T {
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
tt.styles = [
  q,
  W`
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
Ut([
  f({ type: Boolean, reflect: !0 })
], tt.prototype, "checked", 2);
Ut([
  f({ type: Boolean, reflect: !0 })
], tt.prototype, "disabled", 2);
Ut([
  f()
], tt.prototype, "label", 2);
tt = Ut([
  F("em-toggle")
], tt);
var jn = Object.defineProperty, Dn = Object.getOwnPropertyDescriptor, Ht = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Dn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && jn(t, s, n), n;
};
let st = class extends T {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(e, t) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: e, value: t } }));
  }
  _field(e) {
    if (e.show === !1) return m;
    const t = this.data[e.key], s = e.helper ? d`<span class="help">${e.helper}</span>` : m, i = (n) => n.target.value;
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
          const r = i(n);
          this._emit(e.key, r === "" || Number.isNaN(Number(r)) ? null : Number(r));
        }} />${e.unit ? d`<span class="unit">${e.unit}</span>` : m}</span>${s}</label>`;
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
st.styles = [
  q,
  de,
  W`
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
Ht([
  f({ attribute: !1 })
], st.prototype, "hass", 2);
Ht([
  f({ attribute: !1 })
], st.prototype, "fields", 2);
Ht([
  f({ attribute: !1 })
], st.prototype, "data", 2);
st = Ht([
  F("em-form")
], st);
var Tn = Object.defineProperty, Nn = Object.getOwnPropertyDescriptor, Fe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Nn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Tn(t, s, n), n;
};
let be = class extends T {
  constructor() {
    super(...arguments), this.icon = "", this.heading = "", this.secondary = "", this.value = "", this.clickable = !1, this.variant = "";
  }
  render() {
    return d`<div class="row ${this.clickable ? "click" : ""}" @click=${this._click}>
      ${this.icon ? d`<div class="ic"><ha-icon .icon=${this.icon}></ha-icon></div>` : m}
      <div class="text">
        <div class="h">${this.heading}</div>
        ${this.secondary ? d`<div class="s">${this.secondary}</div>` : m}
      </div>
      ${this.value ? d`<div class="v">${this.value}</div>` : m}
      <slot></slot>
      ${this.clickable ? d`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : m}
    </div>`;
  }
  _click() {
    this.clickable && this.dispatchEvent(new CustomEvent("row-click", { bubbles: !0, composed: !0 }));
  }
};
be.styles = [
  q,
  W`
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
Fe([
  f()
], be.prototype, "icon", 2);
Fe([
  f()
], be.prototype, "heading", 2);
Fe([
  f()
], be.prototype, "secondary", 2);
Fe([
  f()
], be.prototype, "value", 2);
Fe([
  f({ type: Boolean })
], be.prototype, "clickable", 2);
Fe([
  f({ reflect: !0 })
], be.prototype, "variant", 2);
be = Fe([
  F("em-list-row")
], be);
var Wn = Object.defineProperty, Ln = Object.getOwnPropertyDescriptor, ot = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ln(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Wn(t, s, n), n;
};
let ze = class extends T {
  constructor() {
    super(...arguments), this._error = "", this._tested = "", this._queue = Promise.resolve(), this._toggle = (e, t, s) => s ? [...e.filter((i) => i !== t), t] : e.filter((i) => i !== t);
  }
  async connectedCallback() {
    super.connectedCallback();
    try {
      this._me = await zs(this.hass);
    } catch (e) {
      this._error = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  /** Show it at once and save one change after the other. */
  _save(e) {
    this._me = { ...this._me, ...e }, this._error = this._tested = "", this.dispatchEvent(new CustomEvent("saving")), this._queue = this._queue.then(async () => {
      try {
        await Wi(this.hass, e), this.dispatchEvent(new CustomEvent("saved"));
      } catch (t) {
        this._error = (t == null ? void 0 : t.message) ?? String(t), this.dispatchEvent(new CustomEvent("failed")), this._me = await zs(this.hass).catch(() => this._me);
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
      const { sent: e } = await Li(this.hass);
      this._tested = a(e ? "me.test_ok" : "me.test_none");
    } catch (e) {
      this._tested = (e == null ? void 0 : e.message) ?? String(e);
    }
  }
  render() {
    var o;
    const e = this._me, t = this._error ? d`<div class="err" role="alert">${this._error}</div>` : m;
    if (!e) return t;
    const s = this.config.devices.filter((l) => l.advice), i = (o = this.hass.user) == null ? void 0 : o.is_admin, n = e.services.filter((l) => !e.targets.some((c) => c.service === l)).map((l) => ({ service: l, name: l.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " "), mine: !1 })), r = [...e.targets, ...n];
    return d`<section class="card pad">
      <div class="main"><h2>${a("me.title")}</h2><em-toggle .label=${a("me.title")} .checked=${e.enabled} @change=${(l) => this._enable(l.detail.checked)}></em-toggle></div>
      <p class="text">${a("me.text")}</p>
      ${t}
      ${s.length ? m : d`<div class="warn">${a(i ? "me.no_appliances_admin" : "me.no_appliances")}</div>`}
      ${e.enabled ? d`
        ${s.length ? d`<h3>${a("me.appliances")}</h3><div class="rows">${s.map((l) => d`<em-list-row .icon=${ye(l)} .heading=${l.name}>
          <em-toggle .label=${l.name} .checked=${!e.muted.includes(l.id)} @change=${(c) => this._save({ muted: this._toggle(e.muted, l.id, !c.detail.checked) })}></em-toggle></em-list-row>`)}</div>` : m}
        <h3>${a("me.phones")}</h3>
        ${r.length ? d`<div class="rows">${r.map((l) => d`<em-list-row .icon=${l.service.includes("mobile_app_") ? "mdi:cellphone" : "mdi:bell-outline"} .heading=${l.name} .secondary=${l.mine ? a("me.mine") : ""}>
          <em-toggle .label=${l.name} .checked=${e.services.includes(l.service)} @change=${(c) => this._save({ services: this._toggle(e.services, l.service, c.detail.checked) })}></em-toggle></em-list-row>`)}</div>
          ${e.services.length ? m : d`<div class="warn">${a("me.pick_phone")}</div>`}` : d`<div class="warn">${a("me.no_phone")}</div>`}
        <em-form class="hours" .hass=${this.hass} .data=${e} .fields=${[
      { key: "from", kind: "time", label: a("me.from") },
      { key: "until", kind: "time", label: a("me.until") }
    ]} @value-changed=${(l) => this._save({ [l.detail.key]: l.detail.value })}></em-form>
        <div><button class="outline" ?disabled=${!e.services.length} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${a("me.test")}</button></div>
        ${this._tested ? d`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : m}` : m}
    </section>`;
  }
};
ze.styles = [
  q,
  de,
  W`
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
ot([
  f({ attribute: !1 })
], ze.prototype, "hass", 2);
ot([
  f({ attribute: !1 })
], ze.prototype, "config", 2);
ot([
  M()
], ze.prototype, "_me", 2);
ot([
  M()
], ze.prototype, "_error", 2);
ot([
  M()
], ze.prototype, "_tested", 2);
ze = ot([
  F("em-notifications")
], ze);
const Us = (e) => new Set(e.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function Pt(e, t) {
  var r, o;
  const s = (o = (r = e.entities) == null ? void 0 : r[t]) == null ? void 0 : o.device_id;
  if (!s) return null;
  const i = Us(t), n = Object.values(e.states).filter((l) => {
    var c, p;
    return l.entity_id !== t && ((p = (c = e.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : p.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = Us(l.entity_id), p = [...c].filter((g) => i.has(g)).length;
    return { id: l.entity_id, score: p - (c.size - p) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const es = (e, t) => {
  var s;
  return String(((s = e.states[t]) == null ? void 0 : s.attributes.friendly_name) ?? t);
}, Ct = (e) => e.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || e;
function Un(e, t, s, i) {
  var p, g, h;
  const n = /* @__PURE__ */ new Set();
  for (const u of s.sources) for (const y of [u.energy_entity, u.export_energy_entity]) y && n.add(y);
  for (const u of s.devices) u.energy_entity && n.add(u.energy_entity);
  const r = [], o = (u) => ({ price: (u == null ? void 0 : u.number_energy_price) ?? null, price_entity: (u == null ? void 0 : u.entity_energy_price) ?? null }), l = (u) => {
    const y = u.energy_entity ?? u.export_energy_entity;
    y && !n.has(y) && (n.add(y), r.push(u));
  };
  for (const u of (e == null ? void 0 : e.energy_sources) ?? [])
    if (u.type === "grid") {
      const y = u.flow_from ?? (u.stat_energy_from ? [u] : []), _ = u.flow_to ?? (u.stat_energy_to ? [{ stat_energy_to: u.stat_energy_to, number_energy_price: u.number_energy_price_export, entity_energy_price: u.entity_energy_price_export }] : []), E = ((p = u.power) == null ? void 0 : p[0]) ?? u, b = E.power_config ?? {}, k = b.stat_rate_from ? { power_entity: b.stat_rate_from, export_power_entity: b.stat_rate_to } : b.stat_rate_inverted ? { power_entity: b.stat_rate_inverted, power_inverted: !0 } : { power_entity: b.stat_rate ?? E.stat_rate ?? null }, A = Math.max(y.length, _.length);
      for (let S = 0; S < A; S++) {
        const v = ((g = y[S]) == null ? void 0 : g.stat_energy_from) ?? null, C = ((h = _[S]) == null ? void 0 : h.stat_energy_to) ?? null, U = o(_[S]), H = S === 0 ? k.power_entity ? k : { power_entity: v && A === 1 ? Pt(t, v) : null } : {};
        l({
          kind: "grid",
          name: A > 1 && v ? Ct(es(t, v)) : i("grid"),
          energy_entity: v,
          export_energy_entity: C && !n.has(C) ? C : null,
          ...o(y[S]),
          export_price: U.price,
          export_price_entity: U.price_entity,
          ...H
        });
      }
    } else if (["solar", "gas", "water"].includes(u.type) && u.stat_energy_from) {
      const y = e.energy_sources.filter((_) => _.type === u.type).length > 1;
      l({
        kind: u.type,
        name: y ? Ct(es(t, u.stat_energy_from)) : i(u.type),
        energy_entity: u.stat_energy_from,
        power_entity: u.stat_rate ?? (u.type === "solar" ? Pt(t, u.stat_energy_from) : null),
        ...u.type === "solar" ? {} : o(u)
      });
    }
  const c = [];
  for (const u of (e == null ? void 0 : e.device_consumption) ?? []) {
    if (!u.stat_consumption || n.has(u.stat_consumption)) continue;
    n.add(u.stat_consumption);
    const y = u.name || Ct(es(t, u.stat_consumption));
    c.push({ name: y, icon: Nt(y), energy_entity: u.stat_consumption, power_entity: u.stat_rate ?? Pt(t, u.stat_consumption) });
  }
  return { sources: r, devices: c };
}
function Hn(e, t) {
  const s = new Map(t.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (e == null ? void 0 : e.device_consumption) ?? []) {
    const r = s.get(n.stat_consumption), o = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    r && o && !r.parent_id && i.push({ ...r, parent_id: o.id });
  }
  return i;
}
var Rn = Object.defineProperty, In = Object.getOwnPropertyDescriptor, we = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? In(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Rn(t, s, n), n;
};
let ae = class extends T {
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
      <div class="body"><slot></slot>${this.error ? d`<div class="err" role="alert">${this.error}</div>` : m}</div>
      <div class="actions">
        ${this.removable ? d`<button class="text danger" ?disabled=${this.busy} @click=${() => this._sure ? this._fire("remove") : this._sure = !0}>${a(this._sure ? "delete_sure" : "delete")}</button>` : m}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${a("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || a("save")}</button>
      </div>
    </dialog>`;
  }
};
ae.styles = [
  q,
  de,
  W`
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
we([
  f()
], ae.prototype, "heading", 2);
we([
  f()
], ae.prototype, "saveLabel", 2);
we([
  f({ type: Boolean })
], ae.prototype, "busy", 2);
we([
  f({ type: Boolean })
], ae.prototype, "canSave", 2);
we([
  f({ type: Boolean })
], ae.prototype, "removable", 2);
we([
  f()
], ae.prototype, "error", 2);
we([
  M()
], ae.prototype, "_sure", 2);
we([
  Lt("dialog")
], ae.prototype, "_dialog", 2);
ae = we([
  F("em-dialog")
], ae);
var Vn = Object.defineProperty, Bn = Object.getOwnPropertyDescriptor, xe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Bn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Vn(t, s, n), n;
};
const Ot = ["W", "kW", "MW", "mW"], ni = ["kWh", "Wh", "MWh", "GJ", "MJ"], Fn = ["m³", "L", "ft³", "CCF", "gal", ...ni], qn = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...Ot];
let le = class extends T {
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
    const { collection: e, data: t } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (g, h, u) => ({ key: g, kind: "entity", label: h, helper: u, units: ni }), n = (g, h, u) => ({ key: g, kind: "entity", label: h, helper: u, units: Ot });
    if (e === "devices") {
      const g = this.config.devices.filter((h) => h.id !== t.id && h.parent_id !== t.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: t.icon && !Xt.includes(t.icon) ? [t.icon, ...Xt] : Xt },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: g.length > 0, options: [{ value: "", label: a("f.none") }, ...g.map((h) => ({ value: h.id, label: h.name }))] },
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
    const r = t.kind, o = r === "grid", l = o || r === "solar", c = (g, h) => ({ key: g, kind: "number", label: h, unit: mt(), show: !(g === "price" && r === "solar") && (g === "price" || o) }), p = (g, h, u) => ({ key: g, kind: "entity", label: h, helper: u, units: this._priceUnits(), show: !(g === "price_entity" && r === "solar") && (g === "price_entity" || o) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((g) => ({ value: g, label: a(`kind.${g}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), o ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: qn },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: o && !!t.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: o },
      l ? i("energy_entity", a(o ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: Fn },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: o },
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
    var r;
    const { collection: s, data: i } = this._edit, n = { ...i, [e]: t };
    if (t && (e === "power_entity" || e === "energy_entity") && s !== "phases") {
      const o = (r = this.hass.states[t]) == null ? void 0 : r.attributes.friendly_name;
      !n.name && o && (n.name = Ct(o)), e === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = Pt(this.hass, t));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === Nt(i.name)) && (n.icon = Nt(n.name)), this._edit = { collection: s, data: n };
  }
  get _canSave() {
    var i;
    const { collection: e, data: t } = this._edit;
    return Object.entries(t).some(([n, r]) => n.endsWith("_entity") && !n.includes("price") && r) && (e === "sources" || !!((i = t.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: e, data: t } = this._edit, s = { ...t };
    e === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(qe(this.hass, e, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: e, data: t } = this._edit;
    await this._run(Di(this.hass, e, t.id)) && (this._edit = null);
  }
  _move(e, t, s) {
    const i = this.config[e].map((n) => n.id);
    [i[t], i[t + s]] = [i[t + s], i[t]], this._run(Ti(this.hass, e, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let e = null;
    try {
      e = await Hi(this.hass);
    } catch {
    }
    this._import = { prefs: e, found: Un(e, this.hass, this.config, (t) => a(`kind.${t}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: e, found: t, off: s } = this._import, i = t.sources.filter((r, o) => !s.has(`s${o}`)), n = t.devices.filter((r, o) => !s.has(`d${o}`));
    if (!(i.length && !await this._run(qe(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(qe(this.hass, "devices", n))) return;
        const r = Hn(e, this.config.devices);
        if (r.length && !await this._run(qe(this.hass, "devices", r))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: e, off: t, prefs: s } = this._import, i = e.sources.length + e.devices.length, n = (o) => {
      const l = new Set(t);
      l.delete(o) || l.add(o), this._import = { ...this._import, off: l };
    }, r = (o, l, c) => d`<label class="pick"><input type="checkbox" .checked=${!t.has(o)} @change=${() => n(o)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? m : d`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return d`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > t.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${e.sources.length ? d`<h3>${a("set.sources")}</h3>${e.sources.map((o, l) => r(`s${l}`, Qe[o.kind], o))}` : m}
      ${e.devices.length ? d`<h3>${a("set.devices")}</h3>${e.devices.map((o, l) => r(`d${l}`, ye(o), o))}` : m}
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
    return d`<section class="card pad">
      <h2>${a(`set.${e}`)}</h2>
      <p class="text">${a(`set.${e}_text`)}</p>
      ${i.length ? d`<div class="rows">${i.map((n, r) => {
      var c;
      const o = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((p) => p.id === n.parent_id)) == null ? void 0 : c.name : null;
      return d`<em-list-row .icon=${t(n)} .heading=${n.name} .secondary=${l ? `${o.text} (${a("dev.behind", { name: l })})` : o.text} .variant=${o.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: e, data: { ...n } };
      }}>
          <span class="move" @click=${(p) => p.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${r === 0 || this._busy} @click=${() => this._move(e, r, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${r === i.length - 1 || this._busy} @click=${() => this._move(e, r, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : m}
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
      const p = Ie(this.hass.states, c);
      return p === null ? null : p * Qs((g = this.hass.states[c]) == null ? void 0 : g.attributes.unit_of_measurement);
    };
    if (e.price === null && !e.price_entity) return { text: a("set.no_price"), warn: !1 };
    const s = t(e.price, e.price_entity);
    if (s === null) return { text: a("set.price_waiting"), warn: !0 };
    const i = e.kind !== "grid" && !/Wh$/.test(((o = this.hass.states[e.energy_entity ?? ""]) == null ? void 0 : o.attributes.unit_of_measurement) ?? ""), n = e.kind === "grid" ? t(e.export_price, e.export_price_entity) : null, r = a(e.price_entity ? "set.price_sensor" : "set.price_from", { v: Ms(s), unit: i ? "m³" : "kWh" });
    return { text: n === null ? r : `${r}; ${a("set.price_export", { v: Ms(n) })}`, warn: !1 };
  }
  _prices() {
    const e = this.config.sources.filter((i) => i.kind !== "solar"), t = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") }, s = t.price_entity ? e.filter((i) => i.kind === "grid" && i.price_entity !== t.price_entity) : [];
    return d`<section class="card pad">
        <h2>${a("set.prices")}</h2>
        <p class="text">${a("set.prices_text")}</p>
        ${e.length ? d`<div class="rows">${e.map((i) => {
      const n = this._priceText(i);
      return d`<em-list-row .icon=${i.icon || Qe[i.kind]} .heading=${i.name} .secondary=${n.text} .variant=${n.warn ? "warn" : ""} clickable
            @row-click=${() => {
        this._error = "", this._edit = { collection: "sources", data: { ...i } };
      }}></em-list-row>`;
    })}</div>` : m}
        ${s.length ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(qe(this.hass, "sources", s.map((i) => ({ id: i.id, ...t }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.solarmind")}</button></div>` : m}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
      { key: "capacity_price_kw_year", kind: "number", label: a("f.capacity"), helper: a("f.capacity.help"), unit: mt(), step: 0.01 }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  // ---- smart notifications ----
  _advice() {
    const e = this.config.settings, t = this.config.devices.filter((i) => i.power_entity && (i.advice || /dishwasher|washing-machine|tumble-dryer/.test(ye(i)))), s = this._fromSolarMind("surplus");
    return d`<section class="card pad">
        <h2>${a("set.advice")}</h2>
        <p class="text">${a("set.advice_text")}</p>
        ${t.length ? d`<div class="rows">${t.map((i) => d`<em-list-row .icon=${ye(i)} .heading=${i.name} clickable
            .secondary=${i.advice ? a("set.advice_on", { w: Y((i.advice_power_w ?? 2e3) * (e.advice_solar_pct ?? 80) / 100) }) : a("set.advice_off")}
            @row-click=${() => {
      this._error = "", this._edit = { collection: "devices", data: { ...i } };
    }}>
            <em-toggle .label="${a("set.advice")}: ${i.name}" .checked=${i.advice} .disabled=${this._busy} @click=${(n) => n.stopPropagation()}
              @change=${(n) => this._run(qe(this.hass, "devices", [{ id: i.id, advice: n.detail.checked }]))}></em-toggle></em-list-row>`)}</div>` : d`<div class="muted" style="font-size:14px">${a("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "surplus_entity", kind: "entity", label: a("f.surplus"), helper: a("f.surplus.help"), units: Ot }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
        ${s && e.surplus_entity !== s ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", s)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.surplus_solarmind")}</button></div>` : m}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "advice_solar_pct", kind: "number", label: a("f.advice_solar_pct"), unit: "%", step: 5 },
      { key: "advice_price", kind: "number", label: a("f.advice_price"), helper: a("f.advice_price.help"), unit: mt(), step: 0.01 },
      { key: "advice_peak", kind: "bool", label: a("f.advice_peak") }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  _general() {
    const e = this.config.settings;
    return d`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...e, _min: e.peak_min_w / 1e3 }} .fields=${[
      { key: "default_range", kind: "select", label: a("f.default_range"), helper: a("f.default_range.help"), options: [{ value: "day", label: a("range.day") }, { value: "month", label: a("range.month") }] },
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: Ot },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(t) => this._setting(t.detail.key, t.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var r;
    const e = ((r = this.live) == null ? void 0 : r.month) ?? this.config.live.month, [t, s] = e.split("-").map(Number), i = Array.from({ length: 11 }, (o, l) => new Date(Date.UTC(t, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), n = (this.live ?? this.config.live).months;
    return d`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((o) => d`<label>${(/* @__PURE__ */ new Date(`${o}-15T12:00:00Z`)).toLocaleDateString(Xe(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[o] ? String(n[o].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(Ni(this.hass, o, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(e, t) {
    Object.assign(this._pending, e === "_min" ? { peak_min_w: Math.round((t ?? 0) * 1e3) } : { [e]: t }), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      const s = this._pending;
      this._pending = {}, this._run(Zs(this.hass, s));
    }, 600);
  }
  render() {
    const e = this._edit, t = e && !e.data.id, s = (e == null ? void 0 : e.collection) === "sources" ? "source" : (e == null ? void 0 : e.collection) === "phases" ? "phase" : "device";
    return d`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || Qe[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", ye, a("set.add_device"))}
          ${this._prices()}
          ${this._advice()}
          ${this._peaks()}
        </div>
      </div>
      ${e ? d`<em-dialog .heading=${t ? a(`set.new_${s}`) : e.data.name || a("set.edit")} .saveLabel=${t ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!t}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${e.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : m}
      ${this._import ? this._importDialog() : m}`;
  }
};
le.styles = [
  q,
  de,
  W`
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
xe([
  f({ attribute: !1 })
], le.prototype, "hass", 2);
xe([
  f({ attribute: !1 })
], le.prototype, "config", 2);
xe([
  f({ attribute: !1 })
], le.prototype, "live", 2);
xe([
  f({ attribute: !1 })
], le.prototype, "noStats", 2);
xe([
  M()
], le.prototype, "_edit", 2);
xe([
  M()
], le.prototype, "_busy", 2);
xe([
  M()
], le.prototype, "_error", 2);
xe([
  M()
], le.prototype, "_import", 2);
le = xe([
  F("em-settings")
], le);
var Zn = Object.defineProperty, Gn = Object.getOwnPropertyDescriptor, G = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Gn(t, s) : t, r = e.length - 1, o; r >= 0; r--)
    (o = e[r]) && (n = (i ? o(t, s, n) : o(n)) || n);
  return i && n && Zn(t, s, n), n;
};
const Kn = 6e4;
let I = class extends T {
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
    this._started = !0, Fi(this.hass.language), Ri(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, Kn);
    try {
      this._setConfig(await ji(this.hass));
      const e = await Ui(this.hass, (t) => this._live = t);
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
    const { from: i, to: n } = js(t, s), r = `${i} ${e.join()}`;
    if (((o = this._history) == null ? void 0 : o.key) !== r) {
      const l = Ze(this.hass, e, new Date(i), "day", new Date(n)).catch(() => (this._history = void 0, {}));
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
    const r = Cs(s), o = this.hass.config.time_zone, l = os(e, t, o), c = l - 1, p = Os(c, o), g = e === "month" ? js(c, o).from : p.daily, [h, u] = await Promise.all([
      Ze(this.hass, r, new Date(p.hourly), "hour", new Date(l)),
      Ze(this.hass, r, new Date(g), "day", new Date(l))
    ]), y = new Set(s.sources.flatMap((b) => [b.price_entity, b.export_price_entity])), _ = !r.some((b) => {
      var k;
      return !y.has(b) && ((k = (e === "day" ? h : u)[b]) == null ? void 0 : k.some((A) => A.start >= t));
    }), E = { model: this._build(s, { fine: {}, hourly: h, daily: u }, c), empty: _ };
    return this._config === s && this._read.set(i, E), E;
  }
  _build(e, t, s) {
    const i = this.hass.config.time_zone, n = new Date(s).toLocaleDateString(Xe(), { month: "long", timeZone: i });
    return Ki(e, t, s, i, n, (r) => Ie(this.hass.states, r), (r) => {
      var o;
      return Qs((o = this.hass.states[r]) == null ? void 0 : o.attributes.unit_of_measurement);
    });
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const e = this._config;
    if (!e) return;
    const t = ++this._load, s = Cs(e), i = this.hass.config.time_zone, n = Date.now(), r = Os(n, i);
    try {
      const [o, l, c, p] = await Promise.all([
        Ze(this.hass, s, new Date(r.fine), "5minute"),
        Ze(this.hass, s, new Date(r.hourly), "hour"),
        Ze(this.hass, s, new Date(r.daily), "day"),
        this._earlier(s, n, i)
      ]);
      if (t !== this._load) return;
      const g = Object.fromEntries(s.map((h) => [h, [...p[h] ?? [], ...c[h] ?? []]]));
      this._model = this._build(e, { fine: o, hourly: l, daily: g }, n), this._noStats = s.filter((h) => !o[h] && !l[h] && !c[h]), this._statsError = "";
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
      this._setConfig(await Zs(this.hass, this._overview.layout)), this._editing = !1, this._open(), this._flash("saved");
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
        <button class="outline" @click=${() => this._setup("manual")}>${a("empty.manual")}</button></div>` : m}</div>`;
  }
  render() {
    var i, n;
    const e = this._config, t = (n = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : n.is_admin, s = e && !e.sources.length && !e.devices.length && !e.phases.length;
    return d`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? d`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : m}
        <h1>EnergyMind</h1>
        ${this._save ? d`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon><span class="word">${a(`save.${this._save}`)}</span></span>` : m}
        ${this._editing ? d`<button class="text" @click=${() => this._editing = !1}>${a("cancel")}</button><button class="filled" ?disabled=${this._save === "saving"} @click=${this._saveLayout}>${a("save")}</button>` : t && e && !s && this._tab === "overview" ? d`<button class="icon" aria-label=${a("edit.start")} title=${a("edit.start")} @click=${() => this._editing = !0}><ha-icon icon="mdi:pencil"></ha-icon></button>` : m}
      </div>
      ${d`<nav>${["overview", "notifications", ...t ? ["settings"] : []].map((r) => d`<button ?disabled=${this._editing} aria-current=${this._tab === r ? "page" : "false"} @click=${() => this._tab = r}>${a(`tab.${r}`)}</button>`)}</nav>`}</div>
      <main>
        ${e && e.version !== "0.10.0" ? d`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : m}
        ${this._error || this._statsError ? d`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : m}
        ${this._tab === "overview" && this._shown.at !== null && this._shown.empty ? d`<div class="note" role="status"><span>${a(this._shown.view === "day" ? "period.empty_day" : "period.empty_month")}</span></div>` : m}
        ${e ? this._tab === "settings" && t ? d`<em-settings .hass=${this.hass} .config=${e} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(r) => {
      this._flash("saved"), this._setConfig(r.detail);
    }}></em-settings>` : this._tab === "notifications" ? d`<em-notifications .hass=${this.hass} .config=${e}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${() => this._flash("saved")}></em-notifications>` : s ? this._empty() : d`<em-overview .hass=${this.hass} .config=${e} .live=${this._live} .present=${this._model} .model=${this._shown.at === null ? this._model : this._shown.model}
              .shown=${this._shown} .period=${this._period} .editing=${this._editing} @period=${(r) => this._go(r.detail)}></em-overview>` : m}
      </main>`;
  }
};
I.styles = [
  q,
  de,
  W`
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
G([
  f({ attribute: !1 })
], I.prototype, "hass", 2);
G([
  f({ type: Boolean })
], I.prototype, "narrow", 2);
G([
  M()
], I.prototype, "_config", 2);
G([
  M()
], I.prototype, "_live", 2);
G([
  M()
], I.prototype, "_model", 2);
G([
  M()
], I.prototype, "_tab", 2);
G([
  M()
], I.prototype, "_save", 2);
G([
  M()
], I.prototype, "_editing", 2);
G([
  M()
], I.prototype, "_error", 2);
G([
  M()
], I.prototype, "_statsError", 2);
G([
  M()
], I.prototype, "_noStats", 2);
G([
  Lt("em-overview")
], I.prototype, "_overview", 2);
G([
  Lt("em-settings")
], I.prototype, "_settings", 2);
G([
  M()
], I.prototype, "_period", 2);
G([
  M()
], I.prototype, "_shown", 2);
I = G([
  F("energymind-panel")
], I);
export {
  I as EnergyMindPanel
};
