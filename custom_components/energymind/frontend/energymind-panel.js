/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const yt = globalThis, Gt = yt.ShadowRoot && (yt.ShadyCSS === void 0 || yt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, qt = Symbol(), ns = /* @__PURE__ */ new WeakMap();
let $s = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== qt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (Gt && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = ns.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ns.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Bs = (t) => new $s(typeof t == "string" ? t : t + "", void 0, qt), V = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, o, r) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + t[r + 1], t[0]);
  return new $s(s, t, qt);
}, Fs = (t, e) => {
  if (Gt) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), o = yt.litNonce;
    o !== void 0 && i.setAttribute("nonce", o), i.textContent = s.cssText, t.appendChild(i);
  }
}, rs = Gt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Bs(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Gs, defineProperty: qs, getOwnPropertyDescriptor: Zs, getOwnPropertyNames: Ks, getOwnPropertySymbols: Js, getPrototypeOf: Ys } = Object, ke = globalThis, as = ke.trustedTypes, Qs = as ? as.emptyScript : "", Tt = ke.reactiveElementPolyfillSupport, ot = (t, e) => t, St = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Qs : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let s = t;
  switch (e) {
    case Boolean:
      s = t !== null;
      break;
    case Number:
      s = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        s = JSON.parse(t);
      } catch {
        s = null;
      }
  }
  return s;
} }, Zt = (t, e) => !Gs(t, e), ls = { attribute: !0, type: String, converter: St, reflect: !1, useDefault: !1, hasChanged: Zt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ke.litPropertyMetadata ?? (ke.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Be = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = ls) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), o = this.getPropertyDescriptor(e, i, s);
      o !== void 0 && qs(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: o, set: r } = Zs(this.prototype, e) ?? { get() {
      return this[s];
    }, set(n) {
      this[s] = n;
    } };
    return { get: o, set(n) {
      const l = o == null ? void 0 : o.call(this);
      r == null || r.call(this, n), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ls;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ot("elementProperties"))) return;
    const e = Ys(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ot("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ot("properties"))) {
      const s = this.properties, i = [...Ks(s), ...Js(s)];
      for (const o of i) this.createProperty(o, s[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [i, o] of s) this.elementProperties.set(i, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, i] of this.elementProperties) {
      const o = this._$Eu(s, i);
      o !== void 0 && this._$Eh.set(o, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const o of i) s.unshift(rs(o));
    } else e !== void 0 && s.push(rs(e));
    return s;
  }
  static _$Eu(e, s) {
    const i = s.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((s) => this.enableUpdating = s), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((s) => s(this));
  }
  addController(e) {
    var s;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((s = e.hostConnected) == null || s.call(e));
  }
  removeController(e) {
    var s;
    (s = this._$EO) == null || s.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), s = this.constructor.elementProperties;
    for (const i of s.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Fs(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((s) => {
      var i;
      return (i = s.hostConnected) == null ? void 0 : i.call(s);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var i;
      return (i = s.hostDisconnected) == null ? void 0 : i.call(s);
    });
  }
  attributeChangedCallback(e, s, i) {
    this._$AK(e, i);
  }
  _$ET(e, s) {
    var r;
    const i = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, i);
    if (o !== void 0 && i.reflect === !0) {
      const n = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : St).toAttribute(s, i.type);
      this._$Em = e, n == null ? this.removeAttribute(o) : this.setAttribute(o, n), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var r, n;
    const i = this.constructor, o = i._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const l = i.getPropertyOptions(o), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((r = l.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? l.converter : St;
      this._$Em = o;
      const m = c.fromAttribute(s, l.type);
      this[o] = m ?? ((n = this._$Ej) == null ? void 0 : n.get(o)) ?? m, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, o = !1, r) {
    var n;
    if (e !== void 0) {
      const l = this.constructor;
      if (o === !1 && (r = this[e]), i ?? (i = l.getPropertyOptions(e)), !((i.hasChanged ?? Zt)(r, s) || i.useDefault && i.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(l._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: o, wrapped: r }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, n ?? s ?? this[e]), r !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), o === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (s) {
      Promise.reject(s);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [r, n] of o) {
        const { wrapped: l } = n, c = this[r];
        l !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, n, c);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((o) => {
        var r;
        return (r = o.hostUpdate) == null ? void 0 : r.call(o);
      }), this.update(s)) : this._$EM();
    } catch (o) {
      throw e = !1, this._$EM(), o;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var s;
    (s = this._$EO) == null || s.forEach((i) => {
      var o;
      return (o = i.hostUpdated) == null ? void 0 : o.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((s) => this._$ET(s, this[s]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
Be.elementStyles = [], Be.shadowRootOptions = { mode: "open" }, Be[ot("elementProperties")] = /* @__PURE__ */ new Map(), Be[ot("finalized")] = /* @__PURE__ */ new Map(), Tt == null || Tt({ ReactiveElement: Be }), (ke.reactiveElementVersions ?? (ke.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const nt = globalThis, cs = (t) => t, At = nt.trustedTypes, ds = At ? At.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, ws = "$lit$", xe = `lit$${Math.random().toFixed(9).slice(2)}$`, xs = "?" + xe, Xs = `<${xs}>`, We = document, at = () => We.createComment(""), lt = (t) => t === null || typeof t != "object" && typeof t != "function", Kt = Array.isArray, ei = (t) => Kt(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", Dt = `[ 	
\f\r]`, st = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, hs = /-->/g, ps = />/g, Ce = RegExp(`>|${Dt}(?:([^\\s"'>=/]+)(${Dt}*=${Dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), us = /'/g, ms = /"/g, ks = /^(?:script|style|textarea|title)$/i, Es = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), d = Es(1), Ft = Es(2), Ze = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), gs = /* @__PURE__ */ new WeakMap(), Oe = We.createTreeWalker(We, 129);
function Ss(t, e) {
  if (!Kt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ds !== void 0 ? ds.createHTML(e) : e;
}
const ti = (t, e) => {
  const s = t.length - 1, i = [];
  let o, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = st;
  for (let l = 0; l < s; l++) {
    const c = t[l];
    let m, g, h = -1, p = 0;
    for (; p < c.length && (n.lastIndex = p, g = n.exec(c), g !== null); ) p = n.lastIndex, n === st ? g[1] === "!--" ? n = hs : g[1] !== void 0 ? n = ps : g[2] !== void 0 ? (ks.test(g[2]) && (o = RegExp("</" + g[2], "g")), n = Ce) : g[3] !== void 0 && (n = Ce) : n === Ce ? g[0] === ">" ? (n = o ?? st, h = -1) : g[1] === void 0 ? h = -2 : (h = n.lastIndex - g[2].length, m = g[1], n = g[3] === void 0 ? Ce : g[3] === '"' ? ms : us) : n === ms || n === us ? n = Ce : n === hs || n === ps ? n = st : (n = Ce, o = void 0);
    const x = n === Ce && t[l + 1].startsWith("/>") ? " " : "";
    r += n === st ? c + Xs : h >= 0 ? (i.push(m), c.slice(0, h) + ws + c.slice(h) + xe + x) : c + xe + (h === -2 ? l : x);
  }
  return [Ss(t, r + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class ct {
  constructor({ strings: e, _$litType$: s }, i) {
    let o;
    this.parts = [];
    let r = 0, n = 0;
    const l = e.length - 1, c = this.parts, [m, g] = ti(e, s);
    if (this.el = ct.createElement(m, i), Oe.currentNode = this.el.content, s === 2 || s === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (o = Oe.nextNode()) !== null && c.length < l; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const h of o.getAttributeNames()) if (h.endsWith(ws)) {
          const p = g[n++], x = o.getAttribute(h).split(xe), y = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: r, name: y[2], strings: x, ctor: y[1] === "." ? ii : y[1] === "?" ? oi : y[1] === "@" ? ni : zt }), o.removeAttribute(h);
        } else h.startsWith(xe) && (c.push({ type: 6, index: r }), o.removeAttribute(h));
        if (ks.test(o.tagName)) {
          const h = o.textContent.split(xe), p = h.length - 1;
          if (p > 0) {
            o.textContent = At ? At.emptyScript : "";
            for (let x = 0; x < p; x++) o.append(h[x], at()), Oe.nextNode(), c.push({ type: 2, index: ++r });
            o.append(h[p], at());
          }
        }
      } else if (o.nodeType === 8) if (o.data === xs) c.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = o.data.indexOf(xe, h + 1)) !== -1; ) c.push({ type: 7, index: r }), h += xe.length - 1;
      }
      r++;
    }
  }
  static createElement(e, s) {
    const i = We.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Ke(t, e, s = t, i) {
  var n, l;
  if (e === Ze) return e;
  let o = i !== void 0 ? (n = s._$Co) == null ? void 0 : n[i] : s._$Cl;
  const r = lt(e) ? void 0 : e._$litDirective$;
  return (o == null ? void 0 : o.constructor) !== r && ((l = o == null ? void 0 : o._$AO) == null || l.call(o, !1), r === void 0 ? o = void 0 : (o = new r(t), o._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = o : s._$Cl = o), o !== void 0 && (e = Ke(t, o._$AS(t, e.values), o, i)), e;
}
class si {
  constructor(e, s) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = s;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: s }, parts: i } = this._$AD, o = ((e == null ? void 0 : e.creationScope) ?? We).importNode(s, !0);
    Oe.currentNode = o;
    let r = Oe.nextNode(), n = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (n === c.index) {
        let m;
        c.type === 2 ? m = new ut(r, r.nextSibling, this, e) : c.type === 1 ? m = new c.ctor(r, c.name, c.strings, this, e) : c.type === 6 && (m = new ri(r, this, e)), this._$AV.push(m), c = i[++l];
      }
      n !== (c == null ? void 0 : c.index) && (r = Oe.nextNode(), n++);
    }
    return Oe.currentNode = We, o;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class ut {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, i, o) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = i, this.options = o, this._$Cv = (o == null ? void 0 : o.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const s = this._$AM;
    return s !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = s.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, s = this) {
    e = Ke(this, e, s), lt(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== Ze && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ei(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && lt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(We.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var r;
    const { values: s, _$litType$: i } = e, o = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = ct.createElement(Ss(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === o) this._$AH.p(s);
    else {
      const n = new si(o, this), l = n.u(this.options);
      n.p(s), this.T(l), this._$AH = n;
    }
  }
  _$AC(e) {
    let s = gs.get(e.strings);
    return s === void 0 && gs.set(e.strings, s = new ct(e)), s;
  }
  k(e) {
    Kt(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, o = 0;
    for (const r of e) o === s.length ? s.push(i = new ut(this.O(at()), this.O(at()), this, this.options)) : i = s[o], i._$AI(r), o++;
    o < s.length && (this._$AR(i && i._$AB.nextSibling, o), s.length = o);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const o = cs(e).nextSibling;
      cs(e).remove(), e = o;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class zt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, o, r) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = o, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, o) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) e = Ke(this, e, s, 0), n = !lt(e) || e !== this._$AH && e !== Ze, n && (this._$AH = e);
    else {
      const l = e;
      let c, m;
      for (e = r[0], c = 0; c < r.length - 1; c++) m = Ke(this, l[i + c], s, c), m === Ze && (m = this._$AH[c]), n || (n = !lt(m) || m !== this._$AH[c]), m === u ? e = u : e !== u && (e += (m ?? "") + r[c + 1]), this._$AH[c] = m;
    }
    n && !o && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ii extends zt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class oi extends zt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class ni extends zt {
  constructor(e, s, i, o, r) {
    super(e, s, i, o, r), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = Ke(this, e, s, 0) ?? u) === Ze) return;
    const i = this._$AH, o = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== u && (i === u || o);
    o && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ri {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Ke(this, e);
  }
}
const Rt = nt.litHtmlPolyfillSupport;
Rt == null || Rt(ct, ut), (nt.litHtmlVersions ?? (nt.litHtmlVersions = [])).push("3.3.3");
const ai = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let o = i._$litPart$;
  if (o === void 0) {
    const r = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = o = new ut(e.insertBefore(at(), r), r, void 0, s ?? {});
  }
  return o._$AI(t), o;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ne = globalThis;
class H extends Be {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var s;
    const e = super.createRenderRoot();
    return (s = this.renderOptions).renderBefore ?? (s.renderBefore = e.firstChild), e;
  }
  update(e) {
    const s = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ai(s, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return Ze;
  }
}
var bs;
H._$litElement$ = !0, H.finalized = !0, (bs = Ne.litElementHydrateSupport) == null || bs.call(Ne, { LitElement: H });
const Ut = Ne.litElementPolyfillSupport;
Ut == null || Ut({ LitElement: H });
(Ne.litElementVersions ?? (Ne.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const G = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const li = { attribute: !0, type: String, converter: St, reflect: !1, hasChanged: Zt }, ci = (t = li, e, s) => {
  const { kind: i, metadata: o } = s;
  let r = globalThis.litPropertyMetadata.get(o);
  if (r === void 0 && globalThis.litPropertyMetadata.set(o, r = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(s.name, t), i === "accessor") {
    const { name: n } = s;
    return { set(l) {
      const c = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(n, c, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(n, void 0, t, l), l;
    } };
  }
  if (i === "setter") {
    const { name: n } = s;
    return function(l) {
      const c = this[n];
      e.call(this, l), this.requestUpdate(n, c, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function v(t) {
  return (e, s) => typeof s == "object" ? ci(t, e, s) : ((i, o, r) => {
    const n = o.hasOwnProperty(r);
    return o.constructor.createProperty(r, i), n ? Object.getOwnPropertyDescriptor(o, r) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function j(t) {
  return v({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const di = (t, e, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function As(t, e) {
  return (s, i, o) => {
    const r = (n) => {
      var l;
      return ((l = n.renderRoot) == null ? void 0 : l.querySelector(t)) ?? null;
    };
    return di(s, i, { get() {
      return r(this);
    } });
  };
}
const ve = (t, e, s = {}) => t.connection.sendMessagePromise({ type: e, ...s }), hi = (t) => ve(t, "energymind/config"), pi = (t, e) => ve(t, "energymind/settings/save", { settings: e }), Ie = (t, e, s) => ve(t, "energymind/items/save", { collection: e, items: s }), ui = (t, e, s) => ve(t, "energymind/items/delete", { collection: e, item_id: s }), mi = (t, e, s) => ve(t, "energymind/items/reorder", { collection: e, order: s }), gi = (t, e, s) => ve(t, "energymind/peaks/set", { month: e, w: s }), vi = (t) => ve(t, "energymind/notify/test"), fi = (t, e) => t.connection.subscribeMessage(e, { type: "energymind/subscribe" }), _i = (t) => ve(t, "energy/get_prefs"), gt = (t, e, s, i, o) => e.length ? ve(t, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...o ? { end_time: o.toISOString() } : {},
  statistic_ids: e,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let Re = "nl-BE", Te = "EUR";
const yi = (t, e) => {
  Re = t.toLowerCase().startsWith("nl") ? "nl-BE" : t || "en-GB", Te = e || "EUR";
}, Mt = () => Re, A = (t, e = 0) => t == null || !Number.isFinite(t) ? "–" : t.toLocaleString(Re, { minimumFractionDigits: e, maximumFractionDigits: e }), ze = (t, e, s = "long") => (/* @__PURE__ */ new Date(`${t}-15T12:00:00Z`)).toLocaleDateString(Re, { month: s, ...t.startsWith(e) || s === "short" ? {} : { year: "numeric" } }), Ms = (t) => {
  const e = Math.round(t * 100);
  return e === 0 ? "= 0%" : `${e > 0 ? "▲" : "▼"} ${A(Math.abs(e))}%`;
}, ae = (t) => {
  if (t == null || !Number.isFinite(t)) return "–";
  try {
    return t.toLocaleString(Re, { style: "currency", currency: Te });
  } catch {
    return `${Te} ${A(t, 2)}`;
  }
}, vs = (t) => {
  try {
    return t.toLocaleString(Re, { style: "currency", currency: Te, maximumFractionDigits: 4 });
  } catch {
    return `${Te} ${A(t, 4)}`;
  }
}, rt = () => {
  try {
    return new Intl.NumberFormat(Re, { style: "currency", currency: Te }).formatToParts(0).find((t) => t.type === "currency").value;
  } catch {
    return Te;
  }
}, Cs = (t) => t != null && Math.abs(t) >= 1e4 ? [A(t / 1e3, 1), "kW"] : [A(t), "W"], J = (t) => Cs(t).join(" ").replace(/^– .*/, "–"), Jt = (t) => Math.abs(t) >= 100 ? 0 : Math.abs(t) >= 10 ? 1 : 2, $e = (t) => t == null ? "–" : `${A(t, Jt(t))} kWh`, bi = (t, e) => t == null ? "–" : e && t < 1 ? `${A(t * 1e3)} l` : `${A(t, Jt(t))} m³`, zs = {
  "tab.overview": "Overzicht",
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
  "tip.off_hours": "Buiten de ingestelde uren",
  "tip.no_data": "Nog te weinig metingen",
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
  "set.advice_text": "Krijg een melding als het een goed moment is om een toestel te starten. EnergyMind schakelt zelf niets.",
  "set.advice_none": "Koppel eerst een vaatwasser, wasmachine of droogkast met een vermogenssensor bij Apparaten.",
  "set.advice_on": "Melden vanaf {w} zon over",
  "set.advice_off": "Geen meldingen",
  "set.test": "Testmelding sturen",
  "set.test_ok": "Verstuurd naar {n} toestel(len).",
  "set.test_none": "Niet verstuurd: geen enkel gekozen toestel is bereikbaar.",
  "set.no_phone": "Installeer de Home Assistant-app op je gsm en meld je aan; daarna verschijnt je gsm hier.",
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
  "f.advice": "Melden als het een goed moment is",
  "f.advice.help": "Je krijgt hoogstens één melding per dag voor dit toestel.",
  "f.advice_power_w": "Vermogen tijdens het opwarmen",
  "f.advice_power_w.help": "Voor de meeste vaatwassers en wasmachines ongeveer 2000 W; een droogkast met warmtepomp neemt vaak minder dan 1000 W.",
  "f.advice_every_days": "Niet melden tot zoveel dagen na de laatste keer",
  "f.advice_every_days.help": "1 = elke dag dat het toestel nog niet draaide.",
  "f.notify": "Wie krijgt de meldingen",
  "f.surplus": "Sensor zonne-overschot",
  "f.surplus.help": "Leeg = wat je teruglevert. Stuurt SolarMind je boiler of laadpaal, kies dan zijn overschot. Zo telt de zon die daar nu naartoe gaat ook mee.",
  "f.advice_solar_pct": "Zon moet minstens dit deel dekken",
  "f.advice_price": "Ook melden als een kWh hoogstens dit kost",
  "f.advice_price.help": "Voor een dynamisch tarief. Leeg = alleen bij zon.",
  "f.advice_peak": "Niet melden als het je maandpiek kan verhogen",
  "f.advice_from": "Melden vanaf",
  "f.advice_until": "Melden tot",
  "f.default_range": "Standaardweergave",
  "f.default_range.help": "Wat de grafieken tonen als je EnergyMind opent. Dit geldt voor alle gebruikers.",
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
}, $i = {
  "tab.overview": "Overview",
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
  "tip.off_hours": "Outside the hours you set",
  "tip.no_data": "Not enough measurements yet",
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
  "set.advice_text": "Get a notification when it is a good moment to start an appliance. EnergyMind does not switch anything itself.",
  "set.advice_none": "First link a dishwasher, washing machine or dryer with a power sensor under Devices.",
  "set.advice_on": "Notifies from {w} of solar surplus",
  "set.advice_off": "No notifications",
  "set.test": "Send a test notification",
  "set.test_ok": "Sent to {n} device(s).",
  "set.test_none": "Not sent: none of the chosen devices can be reached.",
  "set.no_phone": "Install the Home Assistant app on your phone and sign in; your phone then shows up here.",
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
  "f.advice": "Tell me when it is a good moment",
  "f.advice.help": "You get at most one notification a day for this appliance.",
  "f.advice_power_w": "Power while heating",
  "f.advice_power_w.help": "About 2000 W for most dishwashers and washing machines; a heat pump dryer often takes less than 1000 W.",
  "f.advice_every_days": "Stay quiet this many days after it ran",
  "f.advice_every_days.help": "1 = every day the appliance has not run yet.",
  "f.notify": "Who gets the notifications",
  "f.surplus": "Solar surplus sensor",
  "f.surplus.help": "Empty = what you return to the grid. If SolarMind controls your boiler or car charger, pick its surplus, so the sun that goes there now counts too.",
  "f.advice_solar_pct": "The sun has to cover at least",
  "f.advice_price": "Also when a kWh costs this or less",
  "f.advice_price.help": "For a dynamic tariff. Empty = only with sun.",
  "f.advice_peak": "Not when it may raise the monthly peak",
  "f.advice_from": "Notify from",
  "f.advice_until": "Notify until",
  "f.default_range": "Default view",
  "f.default_range.help": "What the charts show when you open EnergyMind. This applies to every user.",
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
let js = zs;
const wi = (t) => {
  js = t != null && t.toLowerCase().startsWith("nl") ? zs : $i;
}, a = (t, e = {}) => Object.entries(e).reduce((s, [i, o]) => s.replace(`{${i}}`, String(o)), js[t] ?? t), fs = /* @__PURE__ */ new Map(), xi = (t) => {
  let e = fs.get(t);
  return e || (e = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), fs.set(t, e)), e;
}, Je = (t, e) => {
  const s = {};
  for (const i of xi(e).formatToParts(t)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, me = (t, e, s, i) => {
  const o = Date.UTC(t, e - 1, s);
  let r = o;
  for (let n = 0; n < 2; n++) {
    const l = Je(r, i);
    r += o - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return r;
}, Lt = (t, e) => {
  const s = Je(t, e);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, le = 36e5, je = 3e5, F = (t) => t.reduce((e, s) => e + (s ?? 0), 0), Ve = (t, e) => Array.from({ length: e }, (s, i) => t.length ? t.reduce((o, r) => r[i] === null ? o : (o ?? 0) + r[i], null) : 0), vt = (t, e, s) => t.map((i, o) => i === null ? null : s(i, e[o] ?? 0)), Fe = (t) => ({ energy: t.energy_entity, power: t.power_entity, sign: t.power_inverted ? -1 : 1, clip: !0 }), Ge = (t) => t.export_energy_entity || t.export_power_entity ? { energy: t.export_energy_entity, power: t.export_power_entity, clip: !0 } : { energy: null, power: t.energy_entity ? null : t.power_entity, sign: t.power_inverted ? 1 : -1, clip: !0 }, ue = (t) => ({ energy: t.energy_entity, power: t.power_entity, clip: !0 }), oe = (t) => ({ energy: t.energy_entity, power: null }), ki = (t) => {
  const e = /* @__PURE__ */ new Set(), s = (i) => {
    const o = i.energy ?? i.power;
    o && e.add(o);
  };
  for (const i of t.sources)
    i.kind === "grid" ? (s(Fe(i)), s(Ge(i))) : s(i.kind === "solar" ? ue(i) : oe(i)), i.price_entity && e.add(i.price_entity), i.export_price_entity && e.add(i.export_price_entity);
  for (const i of [...t.devices, ...t.phases]) s(ue(i));
  return [...e];
}, Ei = (t, e) => {
  const s = Je(t, e);
  return {
    fine: Math.floor(t / le) * le - le,
    hourly: me(s.year, s.month, s.day - 7, e),
    daily: me(s.year, s.month - 1, 1, e)
  };
}, Os = (t) => {
  const e = (t ?? "").toLowerCase().replace(/ /g, ""), s = e.endsWith("/mwh") ? 1e-3 : e.endsWith("/l") ? 1e3 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(e) ? s * 0.01 : s;
}, bt = (t, e) => e.capacity_price_kw_year && t ? Math.max(t, e.peak_min_w || 0) / 1e3 * (e.capacity_price_kw_year / 12) : null, Ps = 12, Si = (t, e) => {
  const s = Je(t, e);
  return { from: me(s.year, s.month - Ps, 1, e), to: me(s.year, s.month - 1, 1, e) };
}, $t = (t, e) => {
  const s = Math.min(e.day, t.length);
  let i = 0;
  for (let o = 0; o < s; o++) {
    if (t[o] === null) return null;
    i += t[o] * (o + 1 === e.day ? e.part : 1);
  }
  return i;
}, qe = (t, e) => e && e > 5e-3 ? t / e - 1 : null, Ht = (t) => Object.fromEntries(Object.entries(t).map(([e, s]) => [e, new Map(s.map((i) => [i.start, i]))]));
class Ai {
  constructor(e, s) {
    this.now = s, this.fine = Ht(e.fine), this.hourly = Ht(e.hourly), this.daily = Ht(e.daily);
  }
  row(e, s, i) {
    if (!s) return null;
    const o = e.energy ? s.change : s.mean === null || s.mean === void 0 ? null : s.mean * (e.sign ?? 1) / 1e3 * i;
    return o == null ? null : Math.max(0, o);
  }
  fineValue(e, s) {
    var i;
    return this.row(e, (i = this.fine[e.energy ?? e.power]) == null ? void 0 : i.get(s), 1 / 12);
  }
  /** An hour; the newest one is not in the hourly statistics yet, so add up its five-minute rows. */
  hour(e, s) {
    var r;
    const i = this.row(e, (r = this.hourly[e.energy ?? e.power]) == null ? void 0 : r.get(s), 1);
    if (i !== null) return i;
    let o = null;
    for (let n = s; n < Math.min(s + le, this.now); n += je) {
      const l = this.fineValue(e, n);
      l !== null && (o = (o ?? 0) + l);
    }
    return o;
  }
  day(e, s, i) {
    var o;
    return this.row(e, (o = this.daily[e.energy ?? e.power]) == null ? void 0 : o.get(s), (i - s) / le);
  }
  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(e, s, i) {
    return this.meanAt(e, s.start, i === "month");
  }
  meanAt(e, s, i) {
    var o, r;
    return ((r = (o = (i ? this.daily : this.hourly)[e]) == null ? void 0 : o.get(s)) == null ? void 0 : r.mean) ?? null;
  }
}
const Mi = (t, e) => Array.from({ length: Math.round((e - t) / le) }, (s, i) => t + i * le);
function Ci(t, e, s, i, o, r, n = () => 1) {
  const l = new Ai(e, s), c = Je(s, i), m = me(c.year, c.month, c.day, i), g = me(c.year, c.month, c.day + 1, i), h = Mi(m, g), p = new Date(Date.UTC(c.year, c.month, 0)).getUTCDate(), x = (_) => me(c.year, c.month, _, i), y = Math.floor(s / je) * je, M = {
    now: Array.from({ length: 12 }, (_, b) => {
      const $ = y - (12 - b) * je;
      return { start: $, end: $ + je, tick: b % 2 ? Lt($ + je, i) : "", title: `${Lt($, i)}–${Lt($ + je, i)}` };
    }),
    day: h.map((_) => {
      const b = Je(_, i).hour;
      return { start: _, end: _ + le, tick: b % 3 === 0 ? `${b}` : "", title: `${b}:00–${(b + 1) % 24}:00` };
    }),
    month: Array.from({ length: p }, (_, b) => ({
      start: x(b + 1),
      end: x(b + 2),
      tick: b === 0 || (b + 1) % 5 === 0 ? `${b + 1}` : "",
      title: `${b + 1} ${o}`
    }))
  }, k = (_, b) => !_.energy && !_.power ? M[b].map(($) => $.start <= s ? 0 : null) : b === "now" ? M.now.map(($, z) => l.fineValue(_, $.start) ?? (z >= 10 ? null : 0)) : b === "day" ? h.map(($) => $ > s ? null : l.hour(_, $) ?? 0) : M.month.map(($, z) => $.start > s ? null : z + 1 === c.day ? h.reduce((I, P) => I + (P > s ? 0 : l.hour(_, P) ?? 0), 0) : l.day(_, $.start, $.end) ?? 0), w = (_) => t.sources.filter((b) => b.kind === _), E = w("grid"), S = w("solar"), C = t.devices.filter((_) => !_.parent_id), f = (_) => {
    const b = M[_].length, $ = (W) => Ve(W.map((N) => k(N, _)), b).map((N, X) => M[_][X].start > s ? null : N), z = Object.fromEntries(t.devices.map((W) => [W.id, k(ue(W), _)])), I = $(E.map(Fe)), P = $(E.map(Ge)), L = $(S.map(ue)), D = Ve(C.map((W) => z[W.id]), b), B = vt(L, P, (W, K) => Math.max(0, W - K)), Q = E.length ? vt(I, B, (W, K) => W + K) : M[_].map((W, K) => W.start > s ? null : D[K]);
    return {
      buckets: M[_],
      import: I,
      export: P,
      solar: L,
      house: Q,
      solarUsed: B,
      gas: $(w("gas").map(oe)),
      water: $(w("water").map(oe)),
      devices: z,
      unmeasured: vt(Q, D, (W, K) => Math.max(0, W - K)),
      phases: Object.fromEntries(t.phases.map((W) => [W.id, k(ue(W), _)]))
    };
  }, O = { now: f("now"), day: f("day"), month: f("month") }, U = Object.fromEntries(["now", "day", "month"].map((_) => {
    const b = O[_], $ = (z) => Object.fromEntries(Object.entries(z).map(([I, P]) => [I, F(P)]));
    return [_, {
      import: F(b.import),
      export: F(b.export),
      solar: F(b.solar),
      house: F(b.house),
      solarUsed: F(b.solarUsed),
      gas: F(b.gas),
      water: F(b.water),
      devices: $(b.devices),
      unmeasured: F(b.unmeasured),
      phases: $(b.phases)
    }];
  })), Z = (_, b) => {
    const $ = _ ?? r(b) ?? l.meanAt(b, m, !0);
    return $ === null ? null : $ * n(b);
  }, be = (_, b, $, z) => b ? Z(l.mean(b, $, z), b) : _, Le = (_, b) => b ? _.export_price !== null || !!_.export_price_entity : _.price !== null || !!_.price_entity, Ae = (_, b, $, z = !1) => {
    const I = _.filter((D) => Le(D, z));
    if (!I.length) return null;
    const P = (D, B, Q, W) => {
      const K = z ? be(D.export_price, D.export_price_entity, Q, W) : be(D.price, D.price_entity, Q, W);
      return B === null || K === null ? null : B * K;
    }, L = Ve(I.map((D) => k(b(D), $).map((B, Q) => P(D, B, M[$][Q], $))), M[$].length);
    return $ === "month" && (L[c.day - 1] = F(Ae(_, b, "day", z))), L;
  }, Xt = (_) => ({
    import: Ae(E, Fe, _),
    export: Ae(E, Ge, _, !0),
    gas: Ae(w("gas"), oe, _),
    water: Ae(w("water"), oe, _)
  }), es = { day: Xt("day"), month: Xt("month") }, ts = (_) => {
    const b = (B) => B ? F(B) : null, $ = es[_], z = b($.import), I = U[_].import, P = E.find((B) => Le(B, !1)), L = z !== null && I > 0.01 ? z / I : P ? be(P.price, P.price_entity, M[_][0], _) : null, D = b($.export);
    return {
      cost: z === null ? null : z - (D ?? 0),
      perKwh: L,
      saved: S.length && L !== null ? U[_].solarUsed * L + (D ?? 0) : null,
      gas: b($.gas),
      water: b($.water)
    };
  }, Pt = h.filter((_) => _ <= s).length, Rs = (s - h[Pt - 1]) / le, Nt = (_) => {
    let b = 0, $ = 0;
    for (let z = 1; z <= 7; z++) {
      const I = me(c.year, c.month, c.day - z, i);
      let P = null;
      for (let L = 0; L < Pt; L++)
        for (const { ref: D, sign: B } of _) {
          const Q = l.hour(D, I + L * le);
          Q !== null && (P = (P ?? 0) + B * Q * (L === Pt - 1 ? Rs : 1));
        }
      P !== null && (b += P, $++);
    }
    return $ >= 3 ? b / $ : null;
  }, He = (_, b = 1) => _.filter(($) => $.energy || $.power).map(($) => ({ ref: $, sign: b })), Us = E.length ? [...He(E.map(Fe)), ...He(S.map(ue)), ...He(E.map(Ge), -1)] : He(C.map(ue)), Ls = {
    house: qe(U.day.house, Nt(Us)),
    gas: qe(U.day.gas, Nt(He(w("gas").map(oe)))),
    water: qe(U.day.water, Nt(He(w("water").map(oe))))
  }, Hs = (_) => {
    const b = new Date(Date.UTC(c.year, c.month - 1 - _, 1)), $ = new Date(Date.UTC(c.year, c.month - _, 0)).getUTCDate(), z = Array.from({ length: $ + 1 }, (N, X) => me(c.year, c.month - _, X + 1, i)), I = (N) => z.slice(0, -1).map((X, tt) => N.energy || N.power ? l.day(N, X, z[tt + 1]) : null), P = (N) => N.length ? Ve(N.map(I), $) : Array($).fill(null), L = (N, X, tt = !1) => {
      const ss = N.filter((Me) => Le(Me, tt));
      return ss.length ? Ve(ss.map((Me) => {
        const Wt = tt ? Me.export_price_entity : Me.price_entity;
        return I(X(Me)).map((is, Vs) => {
          const os = Wt ? Z(l.meanAt(Wt, z[Vs], !0), Wt) : tt ? Me.export_price : Me.price;
          return is === null || os === null ? null : is * os;
        });
      }), $) : null;
    }, D = Object.fromEntries(t.devices.map((N) => [N.id, I(ue(N))])), B = C.length ? Ve(C.map((N) => D[N.id]), $) : Array($).fill(null), Q = P(S.map(ue)), W = P(E.map(Ge)), K = E.length ? P(E.map(Fe)).map((N, X) => N === null ? null : N + Math.max(0, (Q[X] ?? 0) - (W[X] ?? 0))) : B;
    return {
      key: b.toISOString().slice(0, 7),
      house: K,
      devices: D,
      unmeasured: vt(K, B, (N, X) => Math.max(0, N - X)),
      gas: P(w("gas").map(oe)),
      water: P(w("water").map(oe)),
      costs: { import: L(E, Fe), export: L(E, Ge, !0), gas: L(w("gas"), oe), water: L(w("water"), oe) }
    };
  }, Is = Array.from({ length: Ps }, (_, b) => Hs(b + 1)).filter((_) => [_.house, _.gas, _.water].some((b) => b.some(($) => $ !== null)));
  return {
    ranges: O,
    totals: U,
    costs: es,
    hasSun: S.length > 0,
    money: { day: ts("day"), month: ts("month") },
    compare: { day: Ls },
    months: Is,
    today: { key: `${c.year}-${String(c.month).padStart(2, "0")}`, day: c.day, part: (s - m) / (g - m) }
  };
}
const zi = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, Ye = (t, e) => {
  const s = e ? t[e] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, it = (t, e) => {
  const s = Ye(t, e);
  return s === null ? null : s * (zi[t[e].attributes.unit_of_measurement] ?? 1);
};
function ji(t, e, s) {
  const i = (y) => {
    const M = (y ?? []).filter((k) => k !== null);
    return M.length ? M[M.length - 1] * 12e3 : null;
  };
  let o = null, r = 0, n = 0;
  const l = t.sources.filter((y) => y.kind === "grid");
  for (const y of l) {
    const M = it(e, y.power_entity);
    if (M === null) continue;
    const k = y.power_inverted ? -M : M;
    o = (o ?? 0) + Math.max(0, k), r += y.export_power_entity ? Math.abs(it(e, y.export_power_entity) ?? 0) : Math.max(0, -k);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((y) => y.power_entity) && (o = i(c == null ? void 0 : c.import), r = i(c == null ? void 0 : c.export) ?? 0);
  const m = t.sources.filter((y) => y.kind === "solar");
  if (m.some((y) => y.power_entity)) for (const y of m) n += Math.max(0, it(e, y.power_entity) ?? 0);
  else m.length && (n = i(c == null ? void 0 : c.solar) ?? 0);
  const g = Object.fromEntries(t.devices.map((y) => [y.id, y.power_entity ? it(e, y.power_entity) : i(c == null ? void 0 : c.devices[y.id])])), h = t.devices.filter((y) => !y.parent_id).reduce((y, M) => y + Math.max(0, g[M.id] ?? 0), 0), p = l.length ? o === null ? null : Math.max(0, o - r + n) : t.devices.length ? h : null, x = Object.fromEntries(t.phases.map((y) => {
    var E;
    const M = Ye(e, y.voltage_entity);
    let k = y.power_entity ? it(e, y.power_entity) : null, w = Ye(e, y.current_entity);
    return w !== null && ((E = e[y.current_entity]) == null ? void 0 : E.attributes.unit_of_measurement) === "mA" && (w /= 1e3), w === null && k !== null && (w = Math.abs(k) / (M || 230)), k === null && w !== null && (k = w * (M || 230)), [y.id, { w: k, a: w, v: M }];
  }));
  return { import: o, export: r, solar: n, house: p, devices: g, unmeasured: p === null ? null : Math.max(0, p - h), phases: x };
}
const q = V`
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
`, fe = V`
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
`, Ns = V`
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
`, wt = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, Ws = [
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
], It = ["mdi:power-plug", ...new Set(Ws.map(([, t]) => t)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], Ct = (t) => {
  var e;
  return ((e = Ws.find(([s]) => s.test(t))) == null ? void 0 : e[1]) ?? "mdi:power-plug";
}, Pe = (t) => t.icon || Ct(t.name);
var Oi = Object.defineProperty, Pi = Object.getOwnPropertyDescriptor, de = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Pi(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Oi(e, s, o), o;
};
const Ni = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let ee = class extends H {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this._at = null, this._sum = (t) => {
      const e = this.stacks.map((s) => s.values[t]);
      return e.every((s) => s == null) ? null : e.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(t) {
    var r;
    const e = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((n) => (n.values[t] ?? 0) > 0).map((n) => `${n.name} ${A(n.values[t], e)}`), i = ((r = this.ghost) == null ? void 0 : r.values[t]) ?? null, o = i === null ? "" : `${this.ghost.name} ${A(i, e)} ${this.unit}`;
    return this._sum(t) === null ? `${this.buckets[t].title}: ${o}` : `${this.buckets[t].title}: ${A(this._sum(t), e)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}${o ? `, ${o}` : ""}`;
  }
  get _digits() {
    return this.decimals !== void 0 ? this.decimals : Math.max(0, ...this.buckets.map((e, s) => this._sum(s) ?? 0)) >= 10 ? 1 : 2;
  }
  render() {
    var y, M;
    const t = this.buckets.map((k, w) => this._sum(w)), e = Math.max(0, ...t.map((k) => k ?? 0)), s = Math.max(e, ...this.buckets.map((k, w) => {
      var E;
      return ((E = this.ghost) == null ? void 0 : E.values[w]) ?? 0;
    })), i = Ni.find((k) => s / k <= 5) ?? 1e3, o = Math.max(1, Math.ceil(s / i - 1e-9)) * i, r = Math.max(0, ...(((y = this.below) == null ? void 0 : y.values) ?? []).map((k) => k ?? 0)), n = r > 5e-4 ? Math.max(r * 1.15, o * 0.05) : 0, l = (k) => `${k / (o + n) * 100}%`, c = Array.from({ length: Math.round(o / i) + 1 }, (k, w) => w * i), m = i < 0.1 ? 2 : i < 1 ? 1 : 0, g = this.lead && this.stacks[0] ? this.stacks[0].values : t, h = g.reduce((k, w, E) => (w ?? 0) > (g[k] ?? 0) ? E : k, 0), p = this._at !== null && this._at < t.length && (t[this._at] !== null || (((M = this.ghost) == null ? void 0 : M.values[this._at]) ?? null) !== null) ? this._at : null, x = p !== null ? this._read(p) : this.summary || (e > 0 ? a("bars.highest", { v: this._read(h) }) : "");
    return d`
      <div class="out">${x}</div>
      <div class="grid">
        <div class="y"><b>${A(o, m)}</b>${c.map((k) => d`<span style="bottom:${l(n + k)}">${A(k, m)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${x} @pointerleave=${() => this._at = null}>
          ${c.map((k) => d`<div class="line ${k === 0 ? "zero" : ""}" style="bottom:${l(n + k)}"></div>`)}
          <div class="bars">${this.buckets.map((k, w) => {
      var C, f;
      let E = 0;
      const S = this.stacks.reduce((O, U, Z) => (U.values[w] ?? 0) > 0 ? Z : O, -1);
      return d`<div class="bar ${p === w ? "on" : ""}" @pointerenter=${() => this._at = w}>
              ${(((C = this.ghost) == null ? void 0 : C.values[w]) ?? 0) > 0 ? d`<i class="ghost" style="bottom:${l(n)};height:${l(this.ghost.values[w])}"></i>` : u}
              ${this.stacks.map((O, U) => {
        const Z = O.values[w] ?? 0;
        if (Z <= 0) return u;
        const be = d`<i class=${U === S ? "top" : ""} style="bottom:${l(n + E)};height:${l(Z)};background:${O.color}"></i>`;
        return E += Z, be;
      })}
              ${(((f = this.below) == null ? void 0 : f.values[w]) ?? 0) > 0 ? d`<i class="neg" style="top:${l(o)};height:${l(this.below.values[w])};background:${this.below.color}"></i>` : u}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map((k) => d`<span>${k.tick}</span>`)}</div>
      </div>`;
  }
};
ee.styles = [
  q,
  V`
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
de([
  v({ attribute: !1 })
], ee.prototype, "buckets", 2);
de([
  v({ attribute: !1 })
], ee.prototype, "stacks", 2);
de([
  v({ attribute: !1 })
], ee.prototype, "below", 2);
de([
  v({ attribute: !1 })
], ee.prototype, "ghost", 2);
de([
  v()
], ee.prototype, "unit", 2);
de([
  v({ type: Number })
], ee.prototype, "decimals", 2);
de([
  v()
], ee.prototype, "summary", 2);
de([
  v({ type: Boolean })
], ee.prototype, "lead", 2);
de([
  j()
], ee.prototype, "_at", 2);
ee = de([
  G("em-bars")
], ee);
var Wi = Object.defineProperty, Ti = Object.getOwnPropertyDescriptor, Yt = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Ti(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Wi(e, s, o), o;
};
let dt = class extends H {
  constructor() {
    super(...arguments), this.months = [], this.value = "";
  }
  render() {
    return this.months.length ? d`<select aria-label=${a("cmp.with")} title=${a("cmp.with")}
      @change=${(t) => this.dispatchEvent(new CustomEvent("month-picked", { detail: t.target.value, bubbles: !0, composed: !0 }))}>
      ${this.months.map((t) => d`<option value=${t.key} .selected=${t.key === this.value}>${t.label}</option>`)}
      <option value="" .selected=${this.value === ""}>${a("cmp.off")}</option></select>` : u;
  }
};
dt.styles = [
  q,
  V`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
Yt([
  v({ attribute: !1 })
], dt.prototype, "months", 2);
Yt([
  v()
], dt.prototype, "value", 2);
dt = Yt([
  G("em-month-select")
], dt);
var Di = Object.defineProperty, Ri = Object.getOwnPropertyDescriptor, mt = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Ri(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Di(e, s, o), o;
};
let De = class extends H {
  constructor() {
    super(...arguments), this.options = [], this.value = null, this.size = "md", this.wrap = !1;
  }
  render() {
    return d`<div class="seg" role="radiogroup">
      ${this.options.map(
      (t) => d`<button role="radio" aria-checked=${t.value === this.value ? "true" : "false"} title=${t.label}
          @click=${(e) => {
        e.stopPropagation(), this._pick(t);
      }}>
          ${t.icon ? d`<ha-icon .icon=${t.icon}></ha-icon>` : u}<span>${t.label}</span>
        </button>`
    )}
    </div>`;
  }
  _pick(t) {
    t.value !== this.value && this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: t.value }, bubbles: !0, composed: !0 }));
  }
};
De.styles = [
  q,
  V`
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
mt([
  v({ attribute: !1 })
], De.prototype, "options", 2);
mt([
  v({ attribute: !1 })
], De.prototype, "value", 2);
mt([
  v({ reflect: !0 })
], De.prototype, "size", 2);
mt([
  v({ type: Boolean, reflect: !0 })
], De.prototype, "wrap", 2);
De = mt([
  G("em-segmented")
], De);
var Ui = Object.defineProperty, Li = Object.getOwnPropertyDescriptor, R = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Li(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Ui(e, s, o), o;
};
let Hi = 0, T = class extends H {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.status = "", this.active = !1, this.now = ["–", ""], this.nowLabel = "", this.day = "", this.month = "", this.dayCost = "", this.monthCost = "", this.average = "", this.values = { now: [], day: [], month: [] }, this.compare = { day: null, month: null }, this.other = [], this.months = [], this.picked = "", this.initial = "day", this._range = "day", this._id = `em-fade-${++Hi}`;
  }
  willUpdate() {
    this.hasUpdated || (this._range = this.initial);
  }
  _note() {
    if (this._range === "now") return this.average ? a("cmp.average", { v: this.average }) : "";
    const t = this.compare[this._range];
    if (t === null) return "";
    const e = Math.round(t * 100);
    if (this._range === "month")
      return e === 0 ? a("cmp.same_short") : `${e > 0 ? "▲" : "▼"} ${a(e > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${A(Math.abs(e))}%` })}`;
    const s = a("cmp.usual");
    return e === 0 ? a("cmp.same", { what: s }) : `${e > 0 ? "▲" : "▼"} ${a(e > 0 ? "cmp.more" : "cmp.less", { pct: `${A(Math.abs(e))}%`, what: s })}`;
  }
  _chart() {
    const t = this.values[this._range].filter((r) => r !== null);
    if (t.length < 2) return u;
    const e = this._range === "month" ? this.other.slice(0, t.length) : [], s = Math.max(...t, ...e.map((r) => r ?? 0)) || 1, i = e.map((r, n) => r === null ? "" : `${n && e[n - 1] !== null ? "L" : "M"}${(n / (t.length - 1) * 100).toFixed(2)} ${(70 - r / s * 64).toFixed(2)}`).join(""), o = "M" + t.map((r, n) => `${(n / (t.length - 1) * 100).toFixed(2)} ${(70 - r / s * 64).toFixed(2)}`).join("L");
    return d`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${Ft`<defs><linearGradient id=${this._id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.color} stop-opacity="0.38" style="stop-color:${this.color}"></stop>
        <stop offset="1" stop-opacity="0" style="stop-color:${this.color}"></stop></linearGradient></defs>
      <path d="${o}L100 100L0 100Z" fill="url(#${this._id})"></path>
      <path d=${o} fill="none" style="stroke:${this.color}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
      <path d=${i} fill="none" style="stroke:var(--secondary-text-color)" stroke-width="1.4" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"></path>`}
    </svg>`;
  }
  render() {
    const t = this._note();
    return d`<section class="card" aria-label=${this.name}>
      <div class="top"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2>
        ${this.status ? d`<span class="status ${this.active ? "on" : ""}">${this.status}</span>` : u}</div>
      <div class="figures">
        <div><div class="now"><b>${this.now[0]}</b><span>${this.now[1]}</span></div>${this.nowLabel ? d`<div class="label">${this.nowLabel}</div>` : u}</div>
        <div class="side"><div><div class="label">${a("today")}</div><b>${this.day}</b>${this.dayCost ? d`<div class="cost">${this.dayCost}</div>` : u}</div><div><div class="label">${a("this_month")}</div><b>${this.month}</b>${this.monthCost ? d`<div class="cost">${this.monthCost}</div>` : u}</div></div>
      </div>
      <div class="chart">${this._chart()}<div class="over">${t ? d`<span class="note">${t}</span>` : u}
        ${this._range === "month" ? d`<em-month-select class="since" .months=${this.months} .value=${this.picked}></em-month-select>` : d`<span class="since">${a(this._range === "now" ? "last_hour" : "since_midnight")}</span>`}</div></div>
      <em-segmented .options=${ht()} .value=${this._range} @value-changed=${(e) => this._range = e.detail.value}></em-segmented>
    </section>`;
  }
};
T.styles = [
  q,
  fe,
  V`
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
R([
  v()
], T.prototype, "name", 2);
R([
  v()
], T.prototype, "icon", 2);
R([
  v()
], T.prototype, "color", 2);
R([
  v()
], T.prototype, "status", 2);
R([
  v({ type: Boolean })
], T.prototype, "active", 2);
R([
  v({ attribute: !1 })
], T.prototype, "now", 2);
R([
  v()
], T.prototype, "nowLabel", 2);
R([
  v()
], T.prototype, "day", 2);
R([
  v()
], T.prototype, "month", 2);
R([
  v()
], T.prototype, "dayCost", 2);
R([
  v()
], T.prototype, "monthCost", 2);
R([
  v()
], T.prototype, "average", 2);
R([
  v({ attribute: !1 })
], T.prototype, "values", 2);
R([
  v({ attribute: !1 })
], T.prototype, "compare", 2);
R([
  v({ attribute: !1 })
], T.prototype, "other", 2);
R([
  v({ attribute: !1 })
], T.prototype, "months", 2);
R([
  v()
], T.prototype, "picked", 2);
R([
  v()
], T.prototype, "initial", 2);
R([
  j()
], T.prototype, "_range", 2);
T = R([
  G("em-carrier")
], T);
const ht = () => ["now", "day", "month"].map((t) => ({ value: t, label: a(`range.${t}`) }));
var Ii = Object.defineProperty, Vi = Object.getOwnPropertyDescriptor, et = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Vi(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Ii(e, s, o), o;
};
const ft = 72;
let Ee = class extends H {
  constructor() {
    super(...arguments), this.devices = [], this.solar = !1, this.grid = !1, this._narrow = !1, this._resize = new ResizeObserver(([t]) => this._narrow = t.contentRect.width > 0 && t.contentRect.width < 600);
  }
  connectedCallback() {
    super.connectedCallback(), this._resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resize.disconnect();
  }
  _wire(t, e, s) {
    const i = e >= 1, o = Math.max(1.2, 6 - Math.log10(Math.max(e, 1)) * 1.4);
    return Ft`<path d=${t} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? Ft`<circle r="4.5" style="fill:${s};offset-path:path('${t}');animation-duration:${o.toFixed(1)}s"></circle>` : u}`;
  }
  render() {
    const t = this.live, e = t.house ?? 0, s = this.devices.filter((S) => !S.parent_id && (t.devices[S.id] ?? 0) >= 1).sort((S, C) => t.devices[C.id] - t.devices[S.id]), i = s.slice(0, 4), o = Math.max(0, e - i.reduce((S, C) => S + t.devices[C.id], 0)), r = i.map((S) => ({ name: S.name, w: t.devices[S.id], icon: Pe(S), rest: !1 }));
    this.grid && t.house !== null && r.push({ name: a(s.length > 4 ? "flow.rest" : "flow.unmeasured"), w: o, icon: "mdi:help-circle-outline", rest: !0 });
    const n = this._narrow, l = n ? 176 : 214, c = n ? 206 : 236, m = n ? 114 : 140, g = n ? 0 : 4, h = n ? 300 : l - (r.length - 1) * ft / 2, p = n ? 316 : 590, x = n ? r.length ? h + (r.length - 1) * ft + 30 : 260 : 400, y = g + 92, M = (S) => {
      const C = h + S * ft, f = c + 52;
      return n ? `M${f} ${l + 52}L${f} ${C - 18}Q${f} ${C} ${f - 18} ${C}L206 ${C}` : `M340 ${l}C380 ${l} 370 ${C} 410 ${C}`;
    }, k = n ? 24 : 36, w = k + 84, E = `${a("flow.grid")} ${J(t.import)}, ${a("flow.solar")} ${J(t.solar)}, ${a("flow.home")} ${J(t.house)}`;
    return d`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><span class="muted">${a("range.now")}</span></div>
      <div class="scroll"><div class="area" style="width:${p}px;height:${x}px">
        <svg width=${p} height=${x} role="img" aria-label=${E}>
          ${this.grid ? this._wire(`M${y} ${l + 4}L${c} ${l + 4}`, t.import ?? 0, "var(--em-grid)") : u}
          ${this.solar && this.grid ? this._wire(`M${m + 34} ${w}C${m + 34} ${l - 30} ${y + 40} ${l - 10} ${y} ${l - 10}`, t.export, "var(--em-export)") : u}
          ${this.solar ? this._wire(`M${m + 50} ${w}C${m + 50} ${l - 30} ${c - 40} ${l - 10} ${c} ${l - 10}`, Math.max(0, t.solar - t.export), "var(--em-solar)") : u}
          ${r.map((S, C) => this._wire(M(C), S.w, S.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? d`<div class="node" style="left:${g}px;top:${l - 46}px;width:92px;height:92px;border-color:var(--em-grid)">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? d`<span>← ${J(t.export)}</span><b>→ ${J(t.import)}</b>` : d`<b>${J(t.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : u}
        ${this.solar ? d`<div class="node" style="left:${m}px;top:${k}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${J(t.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : u}
        <div class="node" style="left:${c}px;top:${l - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${J(t.house)}</b><span class="cap" style=${n ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${r.map((S, C) => d`<div class="use ${n ? "back" : ""}" style="top:${h + C * ft - 24}px;left:${n ? 0 : 410}px;width:${n ? 206 : 180}px">
          <span class="ring" style=${S.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${S.icon} style=${S.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${S.name}</span><b>${J(S.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
Ee.styles = [
  q,
  fe,
  V`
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
et([
  v({ attribute: !1 })
], Ee.prototype, "live", 2);
et([
  v({ attribute: !1 })
], Ee.prototype, "devices", 2);
et([
  v({ type: Boolean })
], Ee.prototype, "solar", 2);
et([
  v({ type: Boolean })
], Ee.prototype, "grid", 2);
et([
  j()
], Ee.prototype, "_narrow", 2);
Ee = et([
  G("em-flow")
], Ee);
var Bi = Object.defineProperty, Fi = Object.getOwnPropertyDescriptor, Qt = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Fi(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Bi(e, s, o), o;
};
let pt = class extends H {
  constructor() {
    super(...arguments), this.bars = [], this.picked = "", this._shown = 0;
  }
  /** On a narrow screen the row scrolls: begin at the newest. */
  updated() {
    this.bars.length !== this._shown && (this.scrollLeft = this.scrollWidth), this._shown = this.bars.length;
  }
  _pick(t) {
    this.dispatchEvent(new CustomEvent("month-picked", { detail: t === this.picked ? "" : t, bubbles: !0, composed: !0 }));
  }
  render() {
    const t = Math.max(1e-3, ...this.bars.map((e) => e.value));
    return d`<div class="months">${this.bars.map((e) => d`<button class=${e.current ? "cur" : ""} ?disabled=${!!e.current} aria-pressed=${this.picked === e.key ? "true" : "false"}
      aria-label="${e.name}: ${e.label}" title="${e.name}: ${e.label}" @click=${() => this._pick(e.key)}>
      <span class="fill"><span>${e.text}</span><i style="flex:0 0 ${Math.max(0, e.value) / t * 80}%"></i></span><span class="cap">${e.short}</span></button>`)}</div>`;
  }
};
pt.styles = [
  q,
  V`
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
Qt([
  v({ attribute: !1 })
], pt.prototype, "bars", 2);
Qt([
  v()
], pt.prototype, "picked", 2);
pt = Qt([
  G("em-months")
], pt);
var Gi = Object.defineProperty, qi = Object.getOwnPropertyDescriptor, Se = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? qi(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Gi(e, s, o), o;
};
const we = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }], _s = (t, e) => !!t && (we.some(({ key: s }) => t.costs.month[s]) || !!e.settings.capacity_price_kw_year), Ts = (t, e, s) => we.reduce((i, { key: o, sign: r }) => i + r * F(t.costs.month[o] ?? []), 0) + (bt(s == null ? void 0 : s.month_peak_w, e.settings) ?? 0);
let ce = class extends H {
  constructor() {
    super(...arguments), this.other = null, this.months = [], this.initial = "day", this._range = "day", this._label = (t) => a(t === "import" ? "cost.import" : t === "export" ? "cost.export" : t);
  }
  willUpdate() {
    !this.hasUpdated && this.initial === "month" && (this._range = "month");
  }
  get _colors() {
    return { import: "var(--em-grid)", export: "var(--em-export)", gas: "var(--em-gas)", water: "var(--em-water)" };
  }
  /** Net cost of each day of an earlier month; null where something was not recorded. */
  _net(t) {
    const e = we.filter(({ key: s }) => t.costs[s]);
    return t.house.map((s, i) => e.reduce((o, { key: r, sign: n }) => {
      const l = t.costs[r][i];
      return o === null || l === null ? null : o + n * l;
    }, e.length ? 0 : null));
  }
  _rows() {
    var n, l, c;
    const { day: t, month: e } = this.model.costs, s = this.other, i = we.filter(({ key: m }) => e[m]).map(({ key: m, sign: g }) => {
      const h = s != null && s.costs[m] ? $t(s.costs[m], this.model.today) : null;
      return { label: this._label(m), color: this._colors[m], day: g * F(t[m]), month: g * F(e[m]), then: h === null ? null : g * h };
    }), o = this.config.settings, r = bt((n = this.live) == null ? void 0 : n.month_peak_w, o);
    return r !== null && i.push({ label: a("cost.capacity"), color: "var(--em-rest)", day: null, month: r, then: s ? bt((c = (l = this.live) == null ? void 0 : l.months[s.key]) == null ? void 0 : c.w, o) : null }), i;
  }
  _table() {
    const t = this._rows(), e = (n) => t.reduce((l, c) => l + (n(c) ?? 0), 0), s = t.length > 0 && t.every((n) => n.then !== null), i = { day: e((n) => n.day), month: e((n) => n.month), then: s ? e((n) => n.then) : null }, o = this.other ? ze(this.other.key, this.model.today.key.slice(0, 4), "short") : "", r = (n, l) => {
      if (!this.other) return u;
      const c = qe(Math.abs(n), l === null ? null : Math.abs(l));
      return d`<td>${ae(l)}</td><td>${c === null ? "–" : Ms(c)}</td>`;
    };
    return d`<div class="scroll"><table>
      <thead><tr><th scope="col">${a("cost.item")}</th><th scope="col">${a("today")}</th><th scope="col">${a("this_month")}</th>
        ${this.other ? d`<th scope="col">${a("cost.same_days", { month: o })}</th><th scope="col">${a("cost.diff")}</th>` : u}</tr></thead>
      <tbody>${t.map((n) => d`<tr><th scope="row"><span><i style="background:${n.color}"></i>${n.label}</span></th><td>${ae(n.day)}</td><td>${ae(n.month)}</td>${r(n.month, n.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${a("cost.total")}</th><td>${ae(i.day)}</td><td>${ae(i.month)}</td>${r(i.month, i.then)}</tr></tfoot>
    </table></div>
    ${t.some((n) => n.label === a("cost.capacity")) ? d`<div class="muted note">${a("cost.capacity_note")}</div>` : u}`;
  }
  _past() {
    var n;
    const t = this.model, e = this.config.settings, s = t.today.key.slice(0, 4), i = [...t.months].reverse().filter((l) => we.some(({ key: c }) => {
      var m;
      return (m = l.costs[c]) == null ? void 0 : m.some((g) => g !== null);
    })).map((l) => {
      var h, p;
      const c = bt((p = (h = this.live) == null ? void 0 : h.months[l.key]) == null ? void 0 : p.w, e), m = we.reduce((x, { key: y, sign: M }) => x + M * F(l.costs[y] ?? []), 0) + (c ?? 0), g = this._net(l).includes(null) || !!e.capacity_price_kw_year && c === null;
      return { key: l.key, name: ze(l.key, s), short: ze(l.key, s, "short"), value: m, text: `${A(m)}${g ? "*" : ""}`, label: ae(m), partial: g };
    });
    if (!i.length) return u;
    const o = Ts(t, this.config, this.live), r = [...i, { key: t.today.key, name: ze(t.today.key, s), short: ze(t.today.key, s, "short"), value: o, text: A(o), label: ae(o), current: !0 }];
    return d`<em-months .bars=${r} .picked=${((n = this.other) == null ? void 0 : n.key) ?? ""}></em-months>
      <div class="muted note">${a("cost.months")}${i.some((l) => l.partial) ? ` ${a("cost.partial")}` : ""}</div>`;
  }
  render() {
    var l;
    const t = this._range, e = this.model, s = e.costs[t], i = t === "month", o = we.some(({ key: c }) => s[c]), r = we.filter(({ key: c, sign: m }) => m > 0 && s[c]).map(({ key: c }) => ({ name: this._label(c), color: this._colors[c], values: s[c] })), n = i && this.other ? { name: ze(this.other.key, e.today.key.slice(0, 4)), values: this._net(this.other) } : void 0;
    return d`<section class="card pad" aria-label=${a("cost.title")}>
      <div class="head"><h2>${a("cost.title")}</h2><div class="pickers">
        <em-month-select .months=${this.months} .value=${((l = this.other) == null ? void 0 : l.key) ?? ""}></em-month-select>
        <em-segmented .options=${ht().filter((c) => c.value !== "now")} .value=${t} @value-changed=${(c) => this._range = c.detail.value}></em-segmented></div></div>
      <div class="split">
        ${o ? d`<div class="side"><div class="muted note">${a(i ? "cost.sub.month" : "cost.sub.day")}</div>
          <em-bars .buckets=${e.ranges[t].buckets} .unit=${rt()} .decimals=${2} .stacks=${r} .ghost=${n}
            .below=${s.export ? { name: this._label("export"), color: this._colors.export, values: s.export } : void 0}></em-bars></div>` : u}
        <div class="side">${this._table()}${i ? this._past() : u}</div>
      </div>
    </section>`;
  }
};
ce.styles = [
  q,
  fe,
  Ns,
  V`
      :host { display: block; min-width: 0; }
      .split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 36px; }
      @media (max-width: 1000px) { .split { grid-template-columns: minmax(0, 1fr); } }
      .side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
      .pickers { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
      .note { font-size: 14px; }
      tbody th { height: 46px; padding: 0 8px; }
      tbody th span { display: flex; align-items: center; gap: 10px; }
      tbody th i { flex: none; width: 11px; height: 11px; border-radius: 3px; }
      td { white-space: nowrap; }
      thead th { vertical-align: bottom; }
    `
];
Se([
  v({ attribute: !1 })
], ce.prototype, "config", 2);
Se([
  v({ attribute: !1 })
], ce.prototype, "model", 2);
Se([
  v({ attribute: !1 })
], ce.prototype, "live", 2);
Se([
  v({ attribute: !1 })
], ce.prototype, "other", 2);
Se([
  v({ attribute: !1 })
], ce.prototype, "months", 2);
Se([
  v()
], ce.prototype, "initial", 2);
Se([
  j()
], ce.prototype, "_range", 2);
ce = Se([
  G("em-costs")
], ce);
var Zi = Object.defineProperty, Ki = Object.getOwnPropertyDescriptor, _e = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Ki(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Zi(e, s, o), o;
};
const Vt = "rest";
let ne = class extends H {
  constructor() {
    super(...arguments), this.model = null, this._useRange = "day", this._devRange = "day", this._picked = null, this._of = (t) => this.config.sources.filter((e) => e.kind === t), this._name = (t, e = "long") => ze(t, this.model.today.key.slice(0, 4), e), this._cost = (t) => t == null ? "" : ae(t), this._wantMonth = (t) => {
      t.detail.value === "month" && this._monthView();
    }, this._pickMonth = (t) => {
      this._month = t.detail;
    };
  }
  _status(t) {
    const e = this.config.devices.filter((s) => !s.parent_id && (t.devices[s.id] ?? 0) > 5).sort((s, i) => t.devices[i.id] - t.devices[s.id])[0];
    return e ? a("most", { name: e.name }) : "";
  }
  willUpdate() {
    this.hasUpdated || (this._useRange = this._devRange = this.config.settings.default_range);
  }
  firstUpdated() {
    this.config.settings.default_range === "month" && this._monthView();
  }
  _monthView() {
    this.dispatchEvent(new CustomEvent("month-view"));
  }
  _setRange(t, e) {
    this[t] = e, e === "month" && this._monthView();
  }
  // ---- comparing with an earlier month ----
  get _other() {
    var e;
    const t = ((e = this.model) == null ? void 0 : e.months) ?? [];
    return this._month === "" ? null : t.find((s) => s.key === this._month) ?? t[0] ?? null;
  }
  get _choices() {
    var t;
    return (((t = this.model) == null ? void 0 : t.months) ?? []).map((e) => ({ key: e.key, label: this._name(e.key) }));
  }
  _monthSelect() {
    var t;
    return d`<em-month-select .months=${this._choices} .value=${((t = this._other) == null ? void 0 : t.key) ?? ""}></em-month-select>`;
  }
  /** This month against the same days of the chosen month. */
  _ratio(t, e) {
    return t == null || !e || !this.model ? null : qe(t, $t(e, this.model.today));
  }
  _soFar() {
    const t = this.model, e = this._other;
    if (!t || !e) return u;
    const s = this._name(e.key), i = $t(e.house, t.today), o = qe(t.totals.month.house, i);
    if (i === null) return d`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (o === null) return u;
    const r = Math.round(o * 100);
    return d`<div class="strong">${a(r > 0 ? "cmp.so_far.more" : r < 0 ? "cmp.so_far.less" : "cmp.so_far.same", { pct: `${A(Math.abs(r))}%`, month: s, v: $e(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _past() {
    var o;
    const t = this.model, e = ((t == null ? void 0 : t.months) ?? []).filter((r) => r.house.some((n) => n !== null));
    if (!t || !e.length) return u;
    const s = (r, n, l = "") => ({ key: r, name: this._name(r), short: this._name(r, "short"), value: n, text: `${A(n)}${l}`, label: $e(n) }), i = [...e].reverse().map((r) => s(r.key, F(r.house), r.house.includes(null) ? "*" : ""));
    return d`<em-months .bars=${[...i, { ...s(t.today.key, t.totals.month.house), current: !0 }]} .picked=${((o = this._other) == null ? void 0 : o.key) ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${i.some((r) => r.text.endsWith("*")) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  _electricity(t) {
    var o, r, n;
    const e = this.model, s = (e == null ? void 0 : e.ranges.day.house.filter((l) => l !== null).length) ?? 0, i = (e == null ? void 0 : e.totals.day.house) ?? null;
    return d`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${this._status(t)}
      .now=${Cs(t.house)} .day=${$e(i)} .month=${$e(e == null ? void 0 : e.totals.month.house)} .dayCost=${this._cost(e == null ? void 0 : e.money.day.cost)} .monthCost=${this._cost(e == null ? void 0 : e.money.month.cost)}
      .average=${i !== null && s ? J(i / Math.max(0.5, s - 1 + Date.now() % 36e5 / 36e5) * 1e3) : ""}
      .values=${this._values("house")} .compare=${{ day: (e == null ? void 0 : e.compare.day.house) ?? null, month: this._ratio(e == null ? void 0 : e.totals.month.house, (o = this._other) == null ? void 0 : o.house) }}
      .other=${((r = this._other) == null ? void 0 : r.house) ?? []} .months=${this._choices} .picked=${((n = this._other) == null ? void 0 : n.key) ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }
  _values(t) {
    var s;
    const e = (s = this.model) == null ? void 0 : s.ranges;
    return { now: (e == null ? void 0 : e.now[t]) ?? [], day: (e == null ? void 0 : e.day[t]) ?? [], month: (e == null ? void 0 : e.month[t]) ?? [] };
  }
  _volume(t) {
    var x, y, M, k, w;
    const e = this._of(t);
    if (!e.length) return u;
    const s = this.hass.states, i = this.model, o = e.some((E) => {
      var S;
      return /Wh$/.test(((S = s[E.energy_entity ?? ""]) == null ? void 0 : S.attributes.unit_of_measurement) ?? "");
    }), r = (E) => o ? $e(E) : bi(E, t === "water"), n = e.map((E) => Ye(s, E.power_entity)).filter((E) => E !== null), l = ((y = s[((x = e.find((E) => E.power_entity)) == null ? void 0 : x.power_entity) ?? ""]) == null ? void 0 : y.attributes.unit_of_measurement) ?? "", c = n.length ? n.reduce((E, S) => E + S, 0) : null, m = i ? i.totals.now[t] : null, [g, h] = c !== null ? [A(c, c >= 100 ? 0 : 1), l] : r(m).split(" "), p = (c ?? m ?? 0) > 0;
    return d`<em-carrier .name=${a(t)} .icon=${wt[t]} color="var(--em-${t})" .active=${p} .status=${a(p ? "in_use" : "idle")}
      .now=${[g, h ?? ""]} .nowLabel=${c === null ? a("last_hour") : ""} .day=${r(i == null ? void 0 : i.totals.day[t])} .month=${r(i == null ? void 0 : i.totals.month[t])} .dayCost=${this._cost(i == null ? void 0 : i.money.day[t])} .monthCost=${this._cost(i == null ? void 0 : i.money.month[t])}
      .values=${this._values(t)} .compare=${{ day: (i == null ? void 0 : i.compare.day[t]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[t], (M = this._other) == null ? void 0 : M[t]) }}
      .other=${((k = this._other) == null ? void 0 : k[t]) ?? []} .months=${this._choices} .picked=${((w = this._other) == null ? void 0 : w.key) ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }
  _chips(t) {
    var o;
    const e = this.model, s = (r, n, l, c = "") => d`<div class="chip"><ha-icon .icon=${r} style=${c ? `color:${c}` : ""}></ha-icon><span>${n}</span><span class="strong">${l}</span></div>`, i = this._busiest(t);
    return d`<div class="chips">
      ${t.house !== null ? s("mdi:lightning-bolt", a("chip.now"), J(t.house), "var(--em-grid)") : u}
      ${e != null && e.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), $e(e.totals.day.solar), "var(--em-solar)") : u}
      ${(o = this.live) != null && o.month_peak_w ? s("mdi:summit", a("chip.peak"), `${A(this.live.month_peak_w / 1e3, 1)} kW`) : u}
      ${(i == null ? void 0 : i.share) != null ? s("mdi:format-columns", i.name, a("chip.load", { pct: `${A(i.share * 100)}%` })) : u}
      ${e && _s(e, this.config) ? s("mdi:cash", a("chip.cost"), ae(Ts(e, this.config, this.live))) : u}
      ${e && e.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), ae(e.money.month.saved)) : u}
    </div>`;
  }
  _use() {
    const t = this.model, e = t == null ? void 0 : t.ranges[this._useRange], s = t == null ? void 0 : t.totals[this._useRange], i = this._useRange === "now", o = (h) => i ? h.map((p) => p === null ? null : p * 12) : h, r = !!(t != null && t.hasSun), n = (h, p, x) => d`<div><i style="background:${h}"></i><span class="muted">${p}</span><b>${$e(x)}</b></div>`, l = s && s.house > 0 ? `${A(s.solarUsed / s.house * 100)}%` : "0%", c = e ? e.import : [], m = this._useRange === "month", g = m ? this._other : null;
    return d`<section class="card pad" aria-label=${a("use.title")}>
      <div class="head"><h2>${a(r ? "use.title_solar" : "use.title")}</h2>
        <div class="pickers">${m ? this._monthSelect() : u}<em-segmented .options=${ht()} .value=${this._useRange} @value-changed=${(h) => this._setRange("_useRange", h.detail.value)}></em-segmented></div></div>
      <div class="legend">
        ${n("var(--primary-text-color)", a("use.total"), s == null ? void 0 : s.house)}
        ${r ? [n("var(--em-grid)", a("use.grid"), s == null ? void 0 : s.import), n("var(--em-solar)", a("use.solar"), s == null ? void 0 : s.solarUsed), n("var(--em-export)", a("use.export"), s == null ? void 0 : s.export)] : u}
      </div>
      ${m ? this._soFar() : u}
      ${e ? d`<em-bars .buckets=${e.buckets} .ghost=${g ? { name: this._name(g.key), values: g.house } : void 0} .unit=${i ? "kW" : "kWh"} .summary=${r ? a(`use.covered.${this._useRange}`, { pct: l }) : ""}
        .stacks=${r ? [{ name: a("use.solar"), color: "var(--em-solar)", values: o(e.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: o(c) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: o(e.house) }]}
        .below=${r ? { name: a("use.export"), color: "var(--em-export)", values: o(e.export) } : void 0}></em-bars>` : u}
      ${m ? this._past() : u}
    </section>`;
  }
  _peak() {
    const t = this.live;
    if (!t || !this._of("grid").some((h) => h.power_entity)) return u;
    const e = (h) => h == null ? "–" : A(h / 1e3, 1), s = Object.entries(t.months).sort(([h], [p]) => h.localeCompare(p)).slice(-12), i = this.config.settings.peak_min_w || 0, o = s.length ? s.reduce((h, [, p]) => h + Math.max(i, p.w), 0) / s.length : null, n = Math.max(i, t.month_peak_w ?? 0) - (t.projected_w ?? 0), l = t.months[t.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(Mt(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", m = Math.max(1, ...s.map(([, h]) => h.w)), g = (h, p, x) => d`<div><div class="muted strong">${h}</div><div class="big"><b>${p}</b><span class="muted">kW</span></div><div class="muted">${x}</div></div>`;
    return d`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${g(a("peak.quarter"), e(t.quarter_w), t.projected_w !== null ? a("peak.expected", { v: `${e(t.projected_w)} kW` }) : "")}
        ${g(a("peak.month"), e(t.month_peak_w), c || (t.month_peak_w ? "" : a("peak.none")))}
        ${g(a("peak.average"), e(o), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${t.projected_w !== null ? d`<div class="strong">${n > 0 ? a("peak.room", { v: `${e(n)} kW` }) : a("peak.over")}</div>` : u}
      ${s.length ? d`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([h, p]) => `${h} ${e(p.w)}`).join(", ")}">
        ${s.map(([h, p]) => d`<div class=${h === t.month ? "cur" : ""}><div class="fill"><span>${e(p.w)}</span><i style="flex:0 0 ${p.w / m * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${h}-15T12:00:00Z`)).toLocaleDateString(Mt(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? d`. ${a("peak.min", { v: `${A(i / 1e3, 1)} kW` })}` : u}</div>` : u}
    </section>`;
  }
  _busiest(t) {
    const e = this.config.phases.map((i) => ({ name: i.name, a: t.phases[i.id].a })).filter((i) => i.a !== null).sort((i, o) => Math.abs(o.a) - Math.abs(i.a));
    if (!e.length) return null;
    const s = this.config.settings.fuse_a;
    return { ...e[0], share: s ? Math.abs(e[0].a) / s : null };
  }
  _phases(t) {
    var m, g;
    const e = this.config.phases;
    if (!e.length) return u;
    const s = this._busiest(t), i = this.config.settings.fuse_a, o = i || Math.max(1, ...e.map((h) => Math.abs(t.phases[h.id].a ?? 0))), r = ((m = this.model) == null ? void 0 : m.totals.day.phases) ?? {}, n = ((g = this.model) == null ? void 0 : g.totals.month.phases) ?? {}, l = (h) => e.reduce((p, x) => p + (h(x.id) ?? 0), 0), c = e.some((h) => h.power_entity || h.energy_entity);
    return d`<section class="card pad" aria-label=${a("phase.title")}>
      <h2>${a("phase.title")}</h2>
      ${s ? d`<div class="strong">${i ? a("phase.busiest", { name: s.name, pct: `${A(s.share * 100)}%`, a: A(i) }) : a("phase.busiest_plain", { name: s.name })}</div>` : u}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:34%">${a("phase.current")}</th><th scope="col">${a("phase.now")}</th><th scope="col">${a("phase.voltage")}</th>
          ${c ? d`<th scope="col">${a("phase.day")}</th><th scope="col">${a("phase.month")}</th>` : u}</tr></thead>
        <tbody>${e.map((h) => {
      const p = t.phases[h.id];
      return d`<tr><th scope="row">${h.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, Math.abs(p.a ?? 0) / o * 100)}%"></i></div><span>${A(p.a, 1)} A</span></div></td>
            <td>${A(p.w)}</td><td>${A(p.v)}</td>
            ${c ? d`<td>${A(r[h.id], Jt(r[h.id] ?? 0))}</td><td>${A(n[h.id], 1)}</td>` : u}</tr>`;
    })}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td></td><td>${A(l((h) => t.phases[h].w))}</td><td></td>
          ${c ? d`<td>${A(l((h) => r[h]), 2)}</td><td>${A(l((h) => n[h]), 1)}</td>` : u}</tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices(t) {
    const e = this.config;
    if (!e.devices.length) return u;
    const s = this.model, i = this._devRange, o = (s == null ? void 0 : s.money.month.perKwh) ?? null, r = this._of("grid").length > 0, n = (f, O, U, Z, be, Le, Ae = "") => ({
      id: f,
      name: O,
      icon: U,
      w: Z,
      day: be,
      month: Le,
      behind: Ae,
      at: (i === "now" ? Z : i === "day" ? be : Le) ?? 0
    }), l = e.devices.map((f) => {
      var O;
      return n(
        f.id,
        f.name,
        Pe(f),
        t.devices[f.id],
        (s == null ? void 0 : s.totals.day.devices[f.id]) ?? null,
        (s == null ? void 0 : s.totals.month.devices[f.id]) ?? null,
        f.parent_id ? a("dev.behind", { name: ((O = e.devices.find((U) => U.id === f.parent_id)) == null ? void 0 : O.name) ?? "" }) : ""
      );
    }).sort((f, O) => O.at - f.at);
    r && l.push(n(Vt, a("dev.unmeasured"), "mdi:help-circle-outline", t.unmeasured, (s == null ? void 0 : s.totals.day.unmeasured) ?? null, (s == null ? void 0 : s.totals.month.unmeasured) ?? null));
    const c = { w: t.house, day: (s == null ? void 0 : s.totals.day.house) ?? null, month: (s == null ? void 0 : s.totals.month.house) ?? null }, m = (i === "now" ? c.w : c[i]) ?? 0, g = Math.max(1e-4, ...l.map((f) => f.at)), h = l.find((f) => f.id === this._picked) ?? null, p = s == null ? void 0 : s.ranges[i], x = (f) => i === "now" ? f.map((O) => O === null ? null : O * 12) : f, y = p && h ? h.id === Vt ? p.unmeasured : p.devices[h.id] : null, M = p && y ? p.house.map((f, O) => f === null ? null : Math.max(0, f - (y[O] ?? 0))) : null, k = !!y && !y.some((f) => (f ?? 0) > 5e-4), w = i === "month" ? this._other : null, E = (f) => w ? f === null ? w.house : f === Vt ? w.unmeasured : w.devices[f] : void 0, S = (f, O) => {
      if (!w) return u;
      const U = this._ratio(O, E(f)), Z = E(f) ? $t(E(f), s.today) : null;
      return d`<td class="versus" title=${Z === null ? "" : `${this._name(w.key)}: ${$e(Z)}`}>${U === null ? "–" : Ms(U)}</td>`;
    }, C = (f) => f === i ? "sel" : "";
    return d`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        <div class="pickers">${i === "month" ? this._monthSelect() : u}<em-segmented .options=${ht()} .value=${i} @value-changed=${(f) => this._setRange("_devRange", f.detail.value)}></em-segmented></div></div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(h == null ? void 0 : h.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${a(`sub.${i}`)}</div></div>
            ${h ? d`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : u}</div>
          ${p ? d`<em-bars .buckets=${p.buckets} .unit=${i === "now" ? "kW" : "kWh"} .ghost=${w ? { name: this._name(w.key), values: E((h == null ? void 0 : h.id) ?? null) ?? [] } : void 0} .lead=${!!y} .summary=${k ? a("dev.none", { name: h.name }) : ""}
            .stacks=${y ? [{ name: h.name, color: "var(--em-grid)", values: x(y) }, { name: a("dev.rest"), color: "var(--em-rest)", values: x(M) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: x(p.house) }]}></em-bars>` : u}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:36%">${a("dev.device")}</th><th scope="col">${a("dev.now")}</th><th scope="col">${a("dev.day")}</th><th scope="col">${a("dev.month")}</th>${w ? d`<th scope="col">${a("cmp.to", { month: this._name(w.key, "short") })}</th>` : u}
              ${o !== null ? d`<th scope="col">${a("dev.cost", { c: rt() })}</th>` : u}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${l.map((f) => d`<tr class=${(h == null ? void 0 : h.id) === f.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(h == null ? void 0 : h.id) === f.id ? "true" : "false"} @click=${() => this._picked = this._picked === f.id ? null : f.id}>
                <span class="disc ${(f.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${f.icon}></ha-icon></span><span>${f.name}${f.behind ? d`<small>${f.behind}</small>` : u}</span></button></th>
              <td class=${C("now")}>${A(f.w)}</td><td class=${C("day")}>${A(f.day, 2)}</td><td class=${C("month")}>${A(f.month, 1)}</td>${S(f.id, f.month)}
              ${o !== null ? d`<td class=${C("month")}>${A(f.month === null ? null : f.month * o, 2)}</td>` : u}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${f.at / g * 100}%"></i></div><span>${m > 0 ? `${A(f.at / m * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${A(c.w)}</td><td>${A(c.day, 2)}</td><td>${A(c.month, 1)}</td>${S(null, c.month)}
              ${o !== null ? d`<td>${A(c.month === null ? null : c.month * o, 2)}</td>` : u}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  _costs() {
    var e;
    const t = this.model;
    return t ? _s(t, this.config) ? d`<em-costs .config=${this.config} .model=${t} .live=${this.live} .other=${this._other} .months=${this._choices} .initial=${this.config.settings.default_range}
      @value-changed=${this._wantMonth}></em-costs>` : (e = this.hass.user) != null && e.is_admin && this.config.sources.some((s) => s.kind !== "solar") ? d`<section class="card pad"><h2>${a("cost.title")}</h2><div class="muted">${a("cost.empty")}</div></section>` : u : u;
  }
  /** The appliances you want to hear about, and what each one is waiting for. */
  _tips() {
    var s;
    const t = ((s = this.live) == null ? void 0 : s.advice) ?? {}, e = this.config.devices.filter((i) => t[i.id]);
    return e.length ? d`<section class="card pad"><h2>${a("tip.title")}</h2><div class="tips">${e.map((i) => {
      const o = t[i.id], r = o.state.startsWith("good"), n = o.need_w * (this.config.settings.advice_solar_pct ?? 80) / 100;
      return d`<div class="tip"><span class="disc ${r ? "go" : o.state === "running" ? "on" : ""}"><ha-icon .icon=${Pe(i)}></ha-icon></span>
        <div><div class="strong">${i.name}</div><div class=${r ? "strong" : "muted"}>${a(`tip.${o.state}`, { free: J(o.surplus_w ?? 0), need: J(n) })}</div></div></div>`;
    })}</div></section>` : u;
  }
  render() {
    const t = ji(this.config, this.hass.states, this.model), e = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    return d`
      ${this._chips(t)}
      <div class="row" style="--min:340px" @value-changed=${this._wantMonth}>${e ? this._electricity(t) : u}${this._volume("gas")}${this._volume("water")}</div>
      ${e ? d`<div class="row" style="--min:520px">
        <em-flow .live=${t} .devices=${this.config.devices} .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>${this._use()}</div>` : u}
      ${this._tips()}
      ${this._costs()}
      <div class="row" style="--min:480px">${this._peak()}${this._phases(t)}</div>
      ${this._devices(t)}`;
  }
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("month-picked", this._pickMonth);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.removeEventListener("month-picked", this._pickMonth);
  }
  /** Only draw again when one of our own sensors changed, not on every state change in the house. */
  shouldUpdate(t) {
    if (t.size > 1 || !t.has("hass")) return !0;
    const e = t.get("hass");
    return e ? [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((i) => Object.entries(i).filter(([o, r]) => o.endsWith("_entity") && r).map(([, o]) => o)).some((i) => e.states[i] !== this.hass.states[i]) : !0;
  }
};
ne.styles = [
  q,
  fe,
  Ns,
  V`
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
    `
];
_e([
  v({ attribute: !1 })
], ne.prototype, "hass", 2);
_e([
  v({ attribute: !1 })
], ne.prototype, "config", 2);
_e([
  v({ attribute: !1 })
], ne.prototype, "live", 2);
_e([
  v({ attribute: !1 })
], ne.prototype, "model", 2);
_e([
  j()
], ne.prototype, "_useRange", 2);
_e([
  j()
], ne.prototype, "_devRange", 2);
_e([
  j()
], ne.prototype, "_picked", 2);
_e([
  j()
], ne.prototype, "_month", 2);
ne = _e([
  G("em-overview")
], ne);
const ys = (t) => new Set(t.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function xt(t, e) {
  var r, n;
  const s = (n = (r = t.entities) == null ? void 0 : r[e]) == null ? void 0 : n.device_id;
  if (!s) return null;
  const i = ys(e), o = Object.values(t.states).filter((l) => {
    var c, m;
    return l.entity_id !== e && ((m = (c = t.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : m.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = ys(l.entity_id), m = [...c].filter((g) => i.has(g)).length;
    return { id: l.entity_id, score: m - (c.size - m) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !o.length || o.length > 1 && o[0].score === o[1].score ? null : o[0].id;
}
const Bt = (t, e) => {
  var s;
  return String(((s = t.states[e]) == null ? void 0 : s.attributes.friendly_name) ?? e);
}, kt = (t) => t.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || t;
function Ji(t, e, s, i) {
  var m, g, h;
  const o = /* @__PURE__ */ new Set();
  for (const p of s.sources) for (const x of [p.energy_entity, p.export_energy_entity]) x && o.add(x);
  for (const p of s.devices) p.energy_entity && o.add(p.energy_entity);
  const r = [], n = (p) => ({ price: (p == null ? void 0 : p.number_energy_price) ?? null, price_entity: (p == null ? void 0 : p.entity_energy_price) ?? null }), l = (p) => {
    const x = p.energy_entity ?? p.export_energy_entity;
    x && !o.has(x) && (o.add(x), r.push(p));
  };
  for (const p of (t == null ? void 0 : t.energy_sources) ?? [])
    if (p.type === "grid") {
      const x = p.flow_from ?? (p.stat_energy_from ? [p] : []), y = p.flow_to ?? (p.stat_energy_to ? [{ stat_energy_to: p.stat_energy_to, number_energy_price: p.number_energy_price_export, entity_energy_price: p.entity_energy_price_export }] : []), M = ((m = p.power) == null ? void 0 : m[0]) ?? p, k = M.power_config ?? {}, w = k.stat_rate_from ? { power_entity: k.stat_rate_from, export_power_entity: k.stat_rate_to } : k.stat_rate_inverted ? { power_entity: k.stat_rate_inverted, power_inverted: !0 } : { power_entity: k.stat_rate ?? M.stat_rate ?? null }, E = Math.max(x.length, y.length);
      for (let S = 0; S < E; S++) {
        const C = ((g = x[S]) == null ? void 0 : g.stat_energy_from) ?? null, f = ((h = y[S]) == null ? void 0 : h.stat_energy_to) ?? null, O = n(y[S]), U = S === 0 ? w.power_entity ? w : { power_entity: C && E === 1 ? xt(e, C) : null } : {};
        l({
          kind: "grid",
          name: E > 1 && C ? kt(Bt(e, C)) : i("grid"),
          energy_entity: C,
          export_energy_entity: f && !o.has(f) ? f : null,
          ...n(x[S]),
          export_price: O.price,
          export_price_entity: O.price_entity,
          ...U
        });
      }
    } else if (["solar", "gas", "water"].includes(p.type) && p.stat_energy_from) {
      const x = t.energy_sources.filter((y) => y.type === p.type).length > 1;
      l({
        kind: p.type,
        name: x ? kt(Bt(e, p.stat_energy_from)) : i(p.type),
        energy_entity: p.stat_energy_from,
        power_entity: p.stat_rate ?? (p.type === "solar" ? xt(e, p.stat_energy_from) : null),
        ...p.type === "solar" ? {} : n(p)
      });
    }
  const c = [];
  for (const p of (t == null ? void 0 : t.device_consumption) ?? []) {
    if (!p.stat_consumption || o.has(p.stat_consumption)) continue;
    o.add(p.stat_consumption);
    const x = p.name || kt(Bt(e, p.stat_consumption));
    c.push({ name: x, icon: Ct(x), energy_entity: p.stat_consumption, power_entity: p.stat_rate ?? xt(e, p.stat_consumption) });
  }
  return { sources: r, devices: c };
}
function Yi(t, e) {
  const s = new Map(e.map((o) => [o.energy_entity, o])), i = [];
  for (const o of (t == null ? void 0 : t.device_consumption) ?? []) {
    const r = s.get(o.stat_consumption), n = o.included_in_stat ? s.get(o.included_in_stat) : void 0;
    r && n && !r.parent_id && i.push({ ...r, parent_id: n.id });
  }
  return i;
}
var Qi = Object.defineProperty, Xi = Object.getOwnPropertyDescriptor, ye = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? Xi(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && Qi(e, s, o), o;
};
let re = class extends H {
  constructor() {
    super(...arguments), this.heading = "", this.saveLabel = "", this.busy = !1, this.canSave = !0, this.removable = !1, this.error = "", this._sure = !1;
  }
  firstUpdated() {
    this._dialog.showModal();
  }
  _fire(t) {
    this.dispatchEvent(new CustomEvent(t));
  }
  render() {
    return d`<dialog aria-label=${this.heading} @cancel=${(t) => {
      t.preventDefault(), this._fire("closed");
    }}>
      <h2>${this.heading}</h2>
      <div class="body"><slot></slot>${this.error ? d`<div class="err" role="alert">${this.error}</div>` : u}</div>
      <div class="actions">
        ${this.removable ? d`<button class="text danger" ?disabled=${this.busy} @click=${() => this._sure ? this._fire("remove") : this._sure = !0}>${a(this._sure ? "delete_sure" : "delete")}</button>` : u}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${a("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || a("save")}</button>
      </div>
    </dialog>`;
  }
};
re.styles = [
  q,
  fe,
  V`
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
  v()
], re.prototype, "heading", 2);
ye([
  v()
], re.prototype, "saveLabel", 2);
ye([
  v({ type: Boolean })
], re.prototype, "busy", 2);
ye([
  v({ type: Boolean })
], re.prototype, "canSave", 2);
ye([
  v({ type: Boolean })
], re.prototype, "removable", 2);
ye([
  v()
], re.prototype, "error", 2);
ye([
  j()
], re.prototype, "_sure", 2);
ye([
  As("dialog")
], re.prototype, "_dialog", 2);
re = ye([
  G("em-dialog")
], re);
var eo = Object.defineProperty, to = Object.getOwnPropertyDescriptor, he = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? to(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && eo(e, s, o), o;
};
let so = 0;
const _t = 40;
let te = class extends H {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++so}`;
  }
  _matches() {
    const t = this._query.toLowerCase().split(/\s+/).filter(Boolean);
    return Object.values(this.hass.states).filter((e) => /^(sensor|input_number|number)\./.test(e.entity_id) && (this._all || !this.units.length || this.units.includes(e.attributes.unit_of_measurement))).filter((e) => {
      const s = `${e.entity_id} ${e.attributes.friendly_name ?? ""}`.toLowerCase();
      return t.every((i) => s.includes(i));
    }).sort((e, s) => (e.attributes.friendly_name ?? e.entity_id).localeCompare(s.attributes.friendly_name ?? s.entity_id));
  }
  async _show() {
    var t;
    this._open = !0, this._query = "", this._index = 0, await this.updateComplete, (t = this.renderRoot.querySelector("input")) == null || t.focus();
  }
  _set(t) {
    this._open = !1, this.value = t, this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: t }, bubbles: !1 }));
  }
  _key(t, e) {
    const s = Math.min(e.length, _t) - 1;
    if (t.key === "ArrowDown") this._index = Math.min(s, this._index + 1);
    else if (t.key === "ArrowUp") this._index = Math.max(0, this._index - 1);
    else if (t.key === "Enter" && e[this._index]) this._set(e[this._index].entity_id);
    else if (t.key === "Escape") this._open = !1;
    else return;
    t.preventDefault(), t.stopPropagation(), this.updateComplete.then(() => {
      var i;
      return (i = this.renderRoot.querySelector(".opt.on")) == null ? void 0 : i.scrollIntoView({ block: "nearest" });
    });
  }
  render() {
    const t = this.value ? this.hass.states[this.value] : void 0, e = (i) => `${i.state} ${i.attributes.unit_of_measurement ?? ""}`, s = this._open ? this._matches() : [];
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
              <span>${(t == null ? void 0 : t.attributes.friendly_name) ?? this.value}</span>
              <span class="id ${t ? "" : "bad"}">${t ? `${this.value} · ${e(t)}` : a("set.missing", { id: this.value })}</span></button>`}
        ${this.value ? d`<button class="icon" title=${a("pick.clear")} aria-label=${a("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : u}
      </div>
      ${this._open ? d`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(i) => i.preventDefault()}>
        ${s.slice(0, _t).map((i, o) => d`<div class="opt ${o === this._index ? "on" : ""}" id="${this._id}-${o}" role="option" aria-selected=${o === this._index ? "true" : "false"}
          @pointermove=${() => this._index = o} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${e(i)}</div></div>`)}
        ${s.length > _t ? d`<div class="foot">${a("pick.more", { n: s.length - _t })}</div>` : u}
        ${s.length ? u : d`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? d`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : u}
      </div>` : u}
      ${this.helper ? d`<div class="help">${this.helper}</div>` : u}`;
  }
};
te.styles = [
  q,
  fe,
  V`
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
he([
  v({ attribute: !1 })
], te.prototype, "hass", 2);
he([
  v()
], te.prototype, "label", 2);
he([
  v()
], te.prototype, "helper", 2);
he([
  v({ attribute: !1 })
], te.prototype, "value", 2);
he([
  v({ attribute: !1 })
], te.prototype, "units", 2);
he([
  j()
], te.prototype, "_open", 2);
he([
  j()
], te.prototype, "_query", 2);
he([
  j()
], te.prototype, "_index", 2);
he([
  j()
], te.prototype, "_all", 2);
te = he([
  G("em-entity-picker")
], te);
var io = Object.defineProperty, oo = Object.getOwnPropertyDescriptor, jt = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? oo(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && io(e, s, o), o;
};
let Qe = class extends H {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.label = "";
  }
  render() {
    return d`<button role="switch" aria-label=${this.label} aria-checked=${this.checked ? "true" : "false"} ?disabled=${this.disabled}
      @click=${(t) => {
      t.stopPropagation(), this.checked = !this.checked, this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: !0, composed: !0 }));
    }}></button>`;
  }
};
Qe.styles = [
  q,
  V`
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
jt([
  v({ type: Boolean, reflect: !0 })
], Qe.prototype, "checked", 2);
jt([
  v({ type: Boolean, reflect: !0 })
], Qe.prototype, "disabled", 2);
jt([
  v()
], Qe.prototype, "label", 2);
Qe = jt([
  G("em-toggle")
], Qe);
var no = Object.defineProperty, ro = Object.getOwnPropertyDescriptor, Ot = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? ro(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && no(e, s, o), o;
};
let Xe = class extends H {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(t, e) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: t, value: e } }));
  }
  _field(t) {
    if (t.show === !1) return u;
    const e = this.data[t.key], s = t.helper ? d`<span class="help">${t.helper}</span>` : u, i = (o) => o.target.value;
    switch (t.kind) {
      case "entity":
        return d`<em-entity-picker .hass=${this.hass} .label=${t.label} .helper=${t.helper ?? ""} .units=${t.units ?? []} .value=${e ?? null} @value-changed=${(o) => this._emit(t.key, o.detail.value)}></em-entity-picker>`;
      case "bool":
        return d`<div class="bool"><span>${t.label}${s}</span><em-toggle .label=${t.label} .checked=${!!e} @change=${(o) => this._emit(t.key, o.detail.checked)}></em-toggle></div>`;
      case "select":
        return d`<label>${t.label}<span class="in"><select @change=${(o) => this._emit(t.key, i(o) || null)}>
          ${t.options.map((o) => d`<option value=${o.value} .selected=${(e ?? "") === o.value}>${o.label}</option>`)}</select></span>${s}</label>`;
      case "number":
        return d`<label>${t.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${t.step ?? "any"} .value=${e ?? ""}
          @input=${(o) => {
          const r = i(o);
          this._emit(t.key, r === "" || Number.isNaN(Number(r)) ? null : Number(r));
        }} />${t.unit ? d`<span class="unit">${t.unit}</span>` : u}</span>${s}</label>`;
      case "icon":
        return d`<div class="field">${t.label}<div class="icons">${t.icons.map((o) => d`<button type="button" title=${o} aria-label=${o.replace("mdi:", "")} aria-pressed=${o === e ? "true" : "false"} @click=${() => this._emit(t.key, o)}><ha-icon .icon=${o}></ha-icon></button>`)}</div></div>`;
      case "time":
        return d`<label>${t.label}<span class="in"><input type="time" .value=${e ?? ""} @change=${(o) => {
          i(o) && this._emit(t.key, i(o));
        }} /></span>${s}</label>`;
      case "multi": {
        const o = e ?? [];
        return d`<div class="field">${t.label}${s}${t.options.map((r) => d`<div class="bool"><span>${r.label}</span>
          <em-toggle .label=${r.label} .checked=${o.includes(r.value)} @change=${(n) => this._emit(t.key, n.detail.checked ? [...o, r.value] : o.filter((l) => l !== r.value))}></em-toggle></div>`)}</div>`;
      }
      case "note":
        return d`<div class="field">${t.label}</div>`;
      default:
        return d`<label>${t.label}<span class="in"><input type="text" .value=${e ?? ""} @input=${(o) => this._emit(t.key, i(o))} /></span>${s}</label>`;
    }
  }
  render() {
    return this.fields.map((t) => this._field(t));
  }
};
Xe.styles = [
  q,
  fe,
  V`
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
      .field .bool { margin-top: 10px; }
      .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 4px; margin-top: 6px; }
      .icons button { height: 44px; border: 1px solid transparent; border-radius: 8px; background: none; color: inherit; cursor: pointer; --mdc-icon-size: 24px; }
      .icons button:hover { background: var(--em-fill); }
      .icons button[aria-pressed="true"] { color: var(--primary-text-color); background: var(--em-fill-primary); border-color: var(--primary-color); }
    `
];
Ot([
  v({ attribute: !1 })
], Xe.prototype, "hass", 2);
Ot([
  v({ attribute: !1 })
], Xe.prototype, "fields", 2);
Ot([
  v({ attribute: !1 })
], Xe.prototype, "data", 2);
Xe = Ot([
  G("em-form")
], Xe);
var ao = Object.defineProperty, lo = Object.getOwnPropertyDescriptor, Ue = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? lo(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && ao(e, s, o), o;
};
let ge = class extends H {
  constructor() {
    super(...arguments), this.icon = "", this.heading = "", this.secondary = "", this.value = "", this.clickable = !1, this.variant = "";
  }
  render() {
    return d`<div class="row ${this.clickable ? "click" : ""}" @click=${this._click}>
      ${this.icon ? d`<div class="ic"><ha-icon .icon=${this.icon}></ha-icon></div>` : u}
      <div class="text">
        <div class="h">${this.heading}</div>
        ${this.secondary ? d`<div class="s">${this.secondary}</div>` : u}
      </div>
      ${this.value ? d`<div class="v">${this.value}</div>` : u}
      <slot></slot>
      ${this.clickable ? d`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : u}
    </div>`;
  }
  _click() {
    this.clickable && this.dispatchEvent(new CustomEvent("row-click", { bubbles: !0, composed: !0 }));
  }
};
ge.styles = [
  q,
  V`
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
Ue([
  v()
], ge.prototype, "icon", 2);
Ue([
  v()
], ge.prototype, "heading", 2);
Ue([
  v()
], ge.prototype, "secondary", 2);
Ue([
  v()
], ge.prototype, "value", 2);
Ue([
  v({ type: Boolean })
], ge.prototype, "clickable", 2);
Ue([
  v({ reflect: !0 })
], ge.prototype, "variant", 2);
ge = Ue([
  G("em-list-row")
], ge);
var co = Object.defineProperty, ho = Object.getOwnPropertyDescriptor, pe = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? ho(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && co(e, s, o), o;
};
const Et = ["W", "kW", "MW", "mW"], Ds = ["kWh", "Wh", "MWh", "GJ", "MJ"], po = ["m³", "L", "ft³", "CCF", "gal", ...Ds], uo = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...Et];
let se = class extends H {
  constructor() {
    super(...arguments), this.noStats = [], this._edit = null, this._busy = !1, this._error = "", this._tested = "", this._import = null, this._fromSolarMind = (t) => {
      var e;
      return ((e = Object.entries(this.hass.entities ?? {}).find(([, s]) => s.platform === "solarmind" && s.translation_key === t)) == null ? void 0 : e[0]) ?? null;
    }, this._pending = {};
  }
  /** Run a change; the answer is the new configuration. */
  async _run(t) {
    this._busy = !0, this._error = "", this.dispatchEvent(new CustomEvent("saving"));
    try {
      const e = await t;
      return this.config = e, this.dispatchEvent(new CustomEvent("saved", { detail: e })), !0;
    } catch (e) {
      return this._error = (e == null ? void 0 : e.message) ?? String(e), this.dispatchEvent(new CustomEvent("failed")), !1;
    } finally {
      this._busy = !1;
    }
  }
  // ---- add and change ----
  add(t, e = {}) {
    this._error = "";
    const s = { ...this.config.defaults[t], ...e };
    t === "phases" && (s.name = `L${this.config.phases.length + 1}`), this._edit = { collection: t, data: s };
  }
  _fields() {
    const { collection: t, data: e } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (g, h, p) => ({ key: g, kind: "entity", label: h, helper: p, units: Ds }), o = (g, h, p) => ({ key: g, kind: "entity", label: h, helper: p, units: Et });
    if (t === "devices") {
      const g = this.config.devices.filter((h) => h.id !== e.id && h.parent_id !== e.id);
      return [
        o("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: e.icon && !It.includes(e.icon) ? [e.icon, ...It] : It },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: g.length > 0, options: [{ value: "", label: a("f.none") }, ...g.map((h) => ({ value: h.id, label: h.name }))] },
        { key: "advice", kind: "bool", label: a("f.advice"), helper: a("f.advice.help"), show: !!e.power_entity },
        { key: "advice_power_w", kind: "number", label: a("f.advice_power_w"), helper: a("f.advice_power_w.help"), unit: "W", step: 50, show: !!e.power_entity && e.advice },
        { key: "advice_every_days", kind: "number", label: a("f.advice_every_days"), helper: a("f.advice_every_days.help"), step: 1, show: !!e.power_entity && e.advice }
      ];
    }
    if (t === "phases")
      return [
        s,
        o("power_entity", a("f.power_entity")),
        { key: "current_entity", kind: "entity", label: a("f.current_entity"), units: ["A", "mA"] },
        { key: "voltage_entity", kind: "entity", label: a("f.voltage_entity"), units: ["V", "mV", "kV"] },
        i("energy_entity", a("f.energy_entity"), a("f.energy_or_power"))
      ];
    const r = e.kind, n = r === "grid", l = n || r === "solar", c = (g, h) => ({ key: g, kind: "number", label: h, unit: rt(), show: !(g === "price" && r === "solar") && (g === "price" || n) }), m = (g, h, p) => ({ key: g, kind: "entity", label: h, helper: p, units: this._priceUnits(), show: !(g === "price_entity" && r === "solar") && (g === "price_entity" || n) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((g) => ({ value: g, label: a(`kind.${g}`) })) },
      s,
      l ? o("power_entity", a("f.power_entity"), n ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: uo },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: n && !!e.power_entity },
      { ...o("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: n },
      l ? i("energy_entity", a(n ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: po },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: n },
      c("price", a("f.price", { unit: l ? "kWh" : "m³" })),
      m("price_entity", a("f.price_entity"), a("f.price_entity.help")),
      c("export_price", a("f.export_price")),
      m("export_price_entity", a("f.export_price_entity"))
    ];
  }
  _priceUnits() {
    const t = new Set(Object.values(this.hass.states).map((e) => e.attributes.unit_of_measurement).filter((e) => typeof e == "string" && /\/(kWh|MWh|m³|L)$/.test(e)));
    return t.size ? [...t] : [];
  }
  /** Fill in what follows from the sensor: name, icon, and the power sensor that belongs to a meter. */
  _change(t, e) {
    var r;
    const { collection: s, data: i } = this._edit, o = { ...i, [t]: e };
    if (e && (t === "power_entity" || t === "energy_entity") && s !== "phases") {
      const n = (r = this.hass.states[e]) == null ? void 0 : r.attributes.friendly_name;
      !o.name && n && (o.name = kt(n)), t === "energy_entity" && !o.power_entity && !["gas", "water"].includes(o.kind) && (o.power_entity = xt(this.hass, e));
    }
    s === "devices" && o.name !== i.name && (!i.icon || i.icon === Ct(i.name)) && (o.icon = Ct(o.name)), this._edit = { collection: s, data: o };
  }
  get _canSave() {
    var i;
    const { collection: t, data: e } = this._edit;
    return Object.entries(e).some(([o, r]) => o.endsWith("_entity") && !o.includes("price") && r) && (t === "sources" || !!((i = e.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: t, data: e } = this._edit, s = { ...e };
    t === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(Ie(this.hass, t, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: t, data: e } = this._edit;
    await this._run(ui(this.hass, t, e.id)) && (this._edit = null);
  }
  _move(t, e, s) {
    const i = this.config[t].map((o) => o.id);
    [i[e], i[e + s]] = [i[e + s], i[e]], this._run(mi(this.hass, t, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let t = null;
    try {
      t = await _i(this.hass);
    } catch {
    }
    this._import = { prefs: t, found: Ji(t, this.hass, this.config, (e) => a(`kind.${e}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: t, found: e, off: s } = this._import, i = e.sources.filter((r, n) => !s.has(`s${n}`)), o = e.devices.filter((r, n) => !s.has(`d${n}`));
    if (!(i.length && !await this._run(Ie(this.hass, "sources", i)))) {
      if (o.length) {
        if (!await this._run(Ie(this.hass, "devices", o))) return;
        const r = Yi(t, this.config.devices);
        if (r.length && !await this._run(Ie(this.hass, "devices", r))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: t, off: e, prefs: s } = this._import, i = t.sources.length + t.devices.length, o = (n) => {
      const l = new Set(e);
      l.delete(n) || l.add(n), this._import = { ...this._import, off: l };
    }, r = (n, l, c) => d`<label class="pick"><input type="checkbox" .checked=${!e.has(n)} @change=${() => o(n)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? u : d`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return d`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > e.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${t.sources.length ? d`<h3>${a("set.sources")}</h3>${t.sources.map((n, l) => r(`s${l}`, wt[n.kind], n))}` : u}
      ${t.devices.length ? d`<h3>${a("set.devices")}</h3>${t.devices.map((n, l) => r(`d${l}`, Pe(n), n))}` : u}
    </em-dialog>`;
  }
  // ---- lists ----
  _summary(t) {
    const e = Object.entries(t).filter(([l, c]) => l.endsWith("_entity") && c).map(([, l]) => l);
    if (!e.length) return { text: a("set.unlinked"), warn: !0 };
    const s = [t.energy_entity, "export_energy_entity" in t ? t.export_energy_entity : null], i = e.find((l) => !this.hass.states[l] && !l.includes(":"));
    if (i) return { text: a("set.missing", { id: i }), warn: !0 };
    const o = this.noStats.find((l) => s.includes(l) || !t.energy_entity && l === t.power_entity);
    if (o) return { text: a("set.no_stats", { id: o }), warn: !0 };
    const r = t.power_entity ?? ("current_entity" in t ? t.current_entity : null) ?? t.energy_entity ?? e[0], n = this.hass.states[r];
    return { text: n ? `${n.attributes.friendly_name ?? r}: ${n.state} ${n.attributes.unit_of_measurement ?? ""}` : r, warn: !1 };
  }
  _list(t, e, s) {
    const i = this.config[t];
    return d`<section class="card pad">
      <h2>${a(`set.${t}`)}</h2>
      <p class="text">${a(`set.${t}_text`)}</p>
      ${i.length ? d`<div class="rows">${i.map((o, r) => {
      var c;
      const n = this._summary(o), l = "parent_id" in o && o.parent_id ? (c = this.config.devices.find((m) => m.id === o.parent_id)) == null ? void 0 : c.name : null;
      return d`<em-list-row .icon=${e(o)} .heading=${o.name} .secondary=${l ? `${n.text} (${a("dev.behind", { name: l })})` : n.text} .variant=${n.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: t, data: { ...o } };
      }}>
          <span class="move" @click=${(m) => m.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${o.name}" ?disabled=${r === 0 || this._busy} @click=${() => this._move(t, r, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${o.name}" ?disabled=${r === i.length - 1 || this._busy} @click=${() => this._move(t, r, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : u}
      <div><button class="outline" @click=${() => this.add(t)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  // ---- prices ----
  /** What a meter costs per kWh or m³, in words. */
  _priceText(t) {
    var n;
    const e = (l, c) => {
      var g;
      if (!c) return l;
      const m = Ye(this.hass.states, c);
      return m === null ? null : m * Os((g = this.hass.states[c]) == null ? void 0 : g.attributes.unit_of_measurement);
    };
    if (t.price === null && !t.price_entity) return { text: a("set.no_price"), warn: !1 };
    const s = e(t.price, t.price_entity);
    if (s === null) return { text: a("set.price_waiting"), warn: !0 };
    const i = t.kind !== "grid" && !/Wh$/.test(((n = this.hass.states[t.energy_entity ?? ""]) == null ? void 0 : n.attributes.unit_of_measurement) ?? ""), o = t.kind === "grid" ? e(t.export_price, t.export_price_entity) : null, r = a(t.price_entity ? "set.price_sensor" : "set.price_from", { v: vs(s), unit: i ? "m³" : "kWh" });
    return { text: o === null ? r : `${r}; ${a("set.price_export", { v: vs(o) })}`, warn: !1 };
  }
  _prices() {
    const t = this.config.sources.filter((i) => i.kind !== "solar"), e = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") }, s = e.price_entity ? t.filter((i) => i.kind === "grid" && i.price_entity !== e.price_entity) : [];
    return d`<section class="card pad">
        <h2>${a("set.prices")}</h2>
        <p class="text">${a("set.prices_text")}</p>
        ${t.length ? d`<div class="rows">${t.map((i) => {
      const o = this._priceText(i);
      return d`<em-list-row .icon=${i.icon || wt[i.kind]} .heading=${i.name} .secondary=${o.text} .variant=${o.warn ? "warn" : ""} clickable
            @row-click=${() => {
        this._error = "", this._edit = { collection: "sources", data: { ...i } };
      }}></em-list-row>`;
    })}</div>` : u}
        ${s.length ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(Ie(this.hass, "sources", s.map((i) => ({ id: i.id, ...e }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.solarmind")}</button></div>` : u}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
      { key: "capacity_price_kw_year", kind: "number", label: a("f.capacity"), helper: a("f.capacity.help"), unit: rt(), step: 0.01 }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  // ---- smart notifications ----
  _advice() {
    var r;
    const t = this.config.settings, e = this.config.devices.filter((n) => n.power_entity && (n.advice || /dishwasher|washing-machine|tumble-dryer/.test(Pe(n)))), s = Object.keys(((r = this.hass.services) == null ? void 0 : r.notify) ?? {}).filter((n) => !["send_message", "persistent_notification"].includes(n)).sort((n, l) => Number(l.startsWith("mobile_app_")) - Number(n.startsWith("mobile_app_")) || n.localeCompare(l)), i = [.../* @__PURE__ */ new Set([...s.map((n) => `notify.${n}`), ...t.notify_services])].map((n) => ({ value: n, label: n.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " ") })), o = this._fromSolarMind("surplus");
    return d`<section class="card pad">
        <h2>${a("set.advice")}</h2>
        <p class="text">${a("set.advice_text")}</p>
        ${e.length ? d`<div class="rows">${e.map((n) => d`<em-list-row .icon=${Pe(n)} .heading=${n.name} clickable
            .secondary=${n.advice ? a("set.advice_on", { w: J((n.advice_power_w ?? 2e3) * (t.advice_solar_pct ?? 80) / 100) }) : a("set.advice_off")}
            @row-click=${() => {
      this._error = "", this._edit = { collection: "devices", data: { ...n } };
    }}>
            <em-toggle .label="${a("set.advice")}: ${n.name}" .checked=${n.advice} .disabled=${this._busy} @click=${(l) => l.stopPropagation()}
              @change=${(l) => this._run(Ie(this.hass, "devices", [{ id: n.id, advice: l.detail.checked }]))}></em-toggle></em-list-row>`)}</div>` : d`<div class="muted" style="font-size:14px">${a("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${t} .fields=${[
      i.length ? { key: "notify_services", kind: "multi", label: a("f.notify"), options: i } : { key: "_n", kind: "note", label: a("set.no_phone") },
      { key: "surplus_entity", kind: "entity", label: a("f.surplus"), helper: a("f.surplus.help"), units: Et }
    ]} @value-changed=${(n) => this._setting(n.detail.key, n.detail.value)}></em-form>
        ${o && t.surplus_entity !== o ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", o)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.surplus_solarmind")}</button></div>` : u}
        <em-form .hass=${this.hass} .data=${t} .fields=${[
      { key: "advice_solar_pct", kind: "number", label: a("f.advice_solar_pct"), unit: "%", step: 5 },
      { key: "advice_price", kind: "number", label: a("f.advice_price"), helper: a("f.advice_price.help"), unit: rt(), step: 0.01 },
      { key: "advice_peak", kind: "bool", label: a("f.advice_peak") },
      { key: "advice_from", kind: "time", label: a("f.advice_from") },
      { key: "advice_until", kind: "time", label: a("f.advice_until") }
    ]} @value-changed=${(n) => this._setting(n.detail.key, n.detail.value)}></em-form>
        <div><button class="outline" ?disabled=${!t.notify_services.length || this._busy} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${a("set.test")}</button></div>
        ${this._tested ? d`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : u}
      </section>`;
  }
  async _test() {
    this._tested = "";
    try {
      await this._flush();
      const { sent: t } = await vi(this.hass);
      this._tested = t ? a("set.test_ok", { n: t }) : a("set.test_none");
    } catch (t) {
      this._tested = (t == null ? void 0 : t.message) ?? String(t);
    }
  }
  _general() {
    const t = this.config.settings;
    return d`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...t, _min: t.peak_min_w / 1e3 }} .fields=${[
      { key: "default_range", kind: "select", label: a("f.default_range"), helper: a("f.default_range.help"), options: ht() },
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: Et },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(e) => this._setting(e.detail.key, e.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var r;
    const t = ((r = this.live) == null ? void 0 : r.month) ?? this.config.live.month, [e, s] = t.split("-").map(Number), i = Array.from({ length: 11 }, (n, l) => new Date(Date.UTC(e, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), o = (this.live ?? this.config.live).months;
    return d`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((n) => d`<label>${(/* @__PURE__ */ new Date(`${n}-15T12:00:00Z`)).toLocaleDateString(Mt(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${o[n] ? String(o[n].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(gi(this.hass, n, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(t, e) {
    Object.assign(this._pending, t === "_min" ? { peak_min_w: Math.round((e ?? 0) * 1e3) } : { [t]: e }), t === "notify_services" && (this._pending.notify_language = this.hass.language), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => this._flush(), 600);
  }
  async _flush() {
    window.clearTimeout(this._timer);
    const t = this._pending;
    this._pending = {}, Object.keys(t).length && await this._run(pi(this.hass, t));
  }
  render() {
    const t = this._edit, e = t && !t.data.id, s = (t == null ? void 0 : t.collection) === "sources" ? "source" : (t == null ? void 0 : t.collection) === "phases" ? "phase" : "device";
    return d`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || wt[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", Pe, a("set.add_device"))}
          ${this._prices()}
          ${this._advice()}
          ${this._peaks()}
        </div>
      </div>
      ${t ? d`<em-dialog .heading=${e ? a(`set.new_${s}`) : t.data.name || a("set.edit")} .saveLabel=${e ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!e}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${t.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : u}
      ${this._import ? this._importDialog() : u}`;
  }
};
se.styles = [
  q,
  fe,
  V`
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
pe([
  v({ attribute: !1 })
], se.prototype, "hass", 2);
pe([
  v({ attribute: !1 })
], se.prototype, "config", 2);
pe([
  v({ attribute: !1 })
], se.prototype, "live", 2);
pe([
  v({ attribute: !1 })
], se.prototype, "noStats", 2);
pe([
  j()
], se.prototype, "_edit", 2);
pe([
  j()
], se.prototype, "_busy", 2);
pe([
  j()
], se.prototype, "_error", 2);
pe([
  j()
], se.prototype, "_tested", 2);
pe([
  j()
], se.prototype, "_import", 2);
se = pe([
  G("em-settings")
], se);
var mo = Object.defineProperty, go = Object.getOwnPropertyDescriptor, ie = (t, e, s, i) => {
  for (var o = i > 1 ? void 0 : i ? go(e, s) : e, r = t.length - 1, n; r >= 0; r--)
    (n = t[r]) && (o = (i ? n(e, s, o) : n(o)) || o);
  return i && o && mo(e, s, o), o;
};
const vo = 6e4;
let Y = class extends H {
  constructor() {
    super(...arguments), this.narrow = !1, this._model = null, this._tab = "overview", this._save = "", this._error = "", this._statsError = "", this._noStats = [], this._started = !1, this._load = 0, this._wantHistory = !1, this._visible = () => {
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
    var t;
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this._visible), (t = this._unsub) == null || t.call(this), this._unsub = void 0, window.clearInterval(this._timer), this._started = !1;
  }
  async _start() {
    this._started = !0, wi(this.hass.language), yi(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, vo);
    try {
      this._setConfig(await hi(this.hass));
      const t = await fi(this.hass, (e) => this._live = e);
      this.isConnected ? this._unsub = t : t();
    } catch (t) {
      this._error = (t == null ? void 0 : t.message) ?? String(t);
    }
  }
  _setConfig(t) {
    this._error = "", this._config = t, this._live = t.live, this._refresh();
  }
  /** A year of days is a lot to read, so only once someone looks at a month, and then once: it no longer changes. */
  _earlier(t, e, s) {
    var n;
    if (!this._wantHistory) return Promise.resolve({});
    const { from: i, to: o } = Si(e, s), r = `${i} ${t.join()}`;
    if (((n = this._history) == null ? void 0 : n.key) !== r) {
      const l = gt(this.hass, t, new Date(i), "day", new Date(o)).catch(() => (this._history = void 0, {}));
      this._history = { key: r, stats: l };
    }
    return this._history.stats;
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const t = this._config;
    if (!t) return;
    const e = ++this._load, s = ki(t), i = this.hass.config.time_zone, o = Date.now(), r = Ei(o, i);
    try {
      const [n, l, c, m] = await Promise.all([
        gt(this.hass, s, new Date(r.fine), "5minute"),
        gt(this.hass, s, new Date(r.hourly), "hour"),
        gt(this.hass, s, new Date(r.daily), "day"),
        this._earlier(s, o, i)
      ]);
      if (e !== this._load) return;
      const g = Object.fromEntries(s.map((p) => [p, [...m[p] ?? [], ...c[p] ?? []]])), h = new Date(o).toLocaleDateString(Mt(), { month: "long", timeZone: i });
      this._model = Ci(
        t,
        { fine: n, hourly: l, daily: g },
        o,
        i,
        h,
        (p) => Ye(this.hass.states, p),
        (p) => {
          var x;
          return Os((x = this.hass.states[p]) == null ? void 0 : x.attributes.unit_of_measurement);
        }
      ), this._noStats = s.filter((p) => !n[p] && !l[p] && !c[p]), this._statsError = "";
    } catch (n) {
      e === this._load && (this._statsError = (n == null ? void 0 : n.message) ?? String(n));
    }
  }
  _flash(t) {
    this._save = t, window.clearTimeout(this._saveTimer), t !== "saving" && (this._saveTimer = window.setTimeout(() => this._save = "", t === "saved" ? 2500 : 6e3));
  }
  async _setup(t) {
    var e, s;
    this._tab = "settings", await this.updateComplete, t === "import" ? (e = this._settings) == null || e.openImport() : (s = this._settings) == null || s.add("sources");
  }
  _empty() {
    var e;
    const t = (e = this.hass.user) == null ? void 0 : e.is_admin;
    return d`<div class="card empty"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2>${a("empty.title")}</h2>
      <div class="muted">${a(t ? "empty.text" : "empty.user")}</div>
      ${t ? d`<div class="actions"><button class="filled" @click=${() => this._setup("import")}>${a("empty.import")}</button>
        <button class="outline" @click=${() => this._setup("manual")}>${a("empty.manual")}</button></div>` : u}</div>`;
  }
  render() {
    var i, o;
    const t = this._config, e = (o = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : o.is_admin, s = t && !t.sources.length && !t.devices.length && !t.phases.length;
    return d`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? d`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : u}
        <h1>EnergyMind</h1>
        ${this._save ? d`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>${a(`save.${this._save}`)}</span>` : u}
      </div>
      ${e ? d`<nav>${["overview", "settings"].map((r) => d`<button aria-current=${this._tab === r ? "page" : "false"} @click=${() => this._tab = r}>${a(`tab.${r}`)}</button>`)}</nav>` : u}</div>
      <main>
        ${t && t.version !== "0.4.0" ? d`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : u}
        ${this._error || this._statsError ? d`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : u}
        ${t ? this._tab === "settings" ? d`<em-settings .hass=${this.hass} .config=${t} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(r) => {
      this._flash("saved"), this._setConfig(r.detail);
    }}></em-settings>` : s ? this._empty() : d`<em-overview .hass=${this.hass} .config=${t} .live=${this._live} .model=${this._model} @month-view=${this._monthView}></em-overview>` : u}
      </main>`;
  }
};
Y.styles = [
  q,
  fe,
  V`
      :host { display: block; min-height: 100vh; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif)); font-size: 15px; line-height: 1.35; -webkit-font-smoothing: antialiased; }
      .bar { position: sticky; top: 0; z-index: 4; background: var(--app-header-background-color, var(--primary-background-color)); color: var(--app-header-text-color, var(--primary-text-color)); }
      .toolbar { display: flex; align-items: center; height: 56px; padding: 0 12px; box-sizing: border-box; border-bottom: 1px solid var(--divider-color); }
      h1 { margin: 0 0 0 12px; font-size: 20px; font-weight: 400; flex: 1; }
      .save { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; margin-right: 8px; --mdc-icon-size: 18px; }
      .save.error { color: var(--em-err-text); }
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
ie([
  v({ attribute: !1 })
], Y.prototype, "hass", 2);
ie([
  v({ type: Boolean })
], Y.prototype, "narrow", 2);
ie([
  j()
], Y.prototype, "_config", 2);
ie([
  j()
], Y.prototype, "_live", 2);
ie([
  j()
], Y.prototype, "_model", 2);
ie([
  j()
], Y.prototype, "_tab", 2);
ie([
  j()
], Y.prototype, "_save", 2);
ie([
  j()
], Y.prototype, "_error", 2);
ie([
  j()
], Y.prototype, "_statsError", 2);
ie([
  j()
], Y.prototype, "_noStats", 2);
ie([
  As("em-settings")
], Y.prototype, "_settings", 2);
Y = ie([
  G("energymind-panel")
], Y);
export {
  Y as EnergyMindPanel
};
