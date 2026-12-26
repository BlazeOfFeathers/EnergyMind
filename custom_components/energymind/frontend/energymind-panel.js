/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $t = globalThis, Zt = $t.ShadowRoot && ($t.ShadyCSS === void 0 || $t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Kt = Symbol(), as = /* @__PURE__ */ new WeakMap();
let ks = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== Kt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (Zt && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = as.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && as.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Gs = (t) => new ks(typeof t == "string" ? t : t + "", void 0, Kt), I = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + t[r + 1], t[0]);
  return new ks(s, t, Kt);
}, Zs = (t, e) => {
  if (Zt) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), n = $t.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, t.appendChild(i);
  }
}, ls = Zt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return Gs(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ks, defineProperty: Ys, getOwnPropertyDescriptor: Js, getOwnPropertyNames: Qs, getOwnPropertySymbols: Xs, getPrototypeOf: ei } = Object, Ee = globalThis, cs = Ee.trustedTypes, ti = cs ? cs.emptyScript : "", Rt = Ee.reactiveElementPolyfillSupport, rt = (t, e) => t, Mt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ti : null;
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
} }, Yt = (t, e) => !Ks(t, e), ds = { attribute: !0, type: String, converter: Mt, reflect: !1, useDefault: !1, hasChanged: Yt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Ee.litPropertyMetadata ?? (Ee.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Be = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = ds) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, s);
      n !== void 0 && Ys(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: n, set: r } = Js(this.prototype, e) ?? { get() {
      return this[s];
    }, set(o) {
      this[s] = o;
    } };
    return { get: n, set(o) {
      const l = n == null ? void 0 : n.call(this);
      r == null || r.call(this, o), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ds;
  }
  static _$Ei() {
    if (this.hasOwnProperty(rt("elementProperties"))) return;
    const e = ei(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(rt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(rt("properties"))) {
      const s = this.properties, i = [...Qs(s), ...Xs(s)];
      for (const n of i) this.createProperty(n, s[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const s = litPropertyMetadata.get(e);
      if (s !== void 0) for (const [i, n] of s) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [s, i] of this.elementProperties) {
      const n = this._$Eu(s, i);
      n !== void 0 && this._$Eh.set(n, s);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const s = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const n of i) s.unshift(ls(n));
    } else e !== void 0 && s.push(ls(e));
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
    return Zs(e, this.constructor.elementStyles), e;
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
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : Mt).toAttribute(s, i.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var r, o;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((r = l.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? l.converter : Mt;
      this._$Em = n;
      const m = c.fromAttribute(s, l.type);
      this[n] = m ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? m, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, n = !1, r) {
    var o;
    if (e !== void 0) {
      const l = this.constructor;
      if (n === !1 && (r = this[e]), i ?? (i = l.getPropertyOptions(e)), !((i.hasChanged ?? Yt)(r, s) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(l._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: n, wrapped: r }, o) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? s ?? this[e]), r !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, o] of n) {
        const { wrapped: l } = o, c = this[r];
        l !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, o, c);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((n) => {
        var r;
        return (r = n.hostUpdate) == null ? void 0 : r.call(n);
      }), this.update(s)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(s);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var s;
    (s = this._$EO) == null || s.forEach((i) => {
      var n;
      return (n = i.hostUpdated) == null ? void 0 : n.call(i);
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
Be.elementStyles = [], Be.shadowRootOptions = { mode: "open" }, Be[rt("elementProperties")] = /* @__PURE__ */ new Map(), Be[rt("finalized")] = /* @__PURE__ */ new Map(), Rt == null || Rt({ ReactiveElement: Be }), (Ee.reactiveElementVersions ?? (Ee.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const at = globalThis, hs = (t) => t, jt = at.trustedTypes, ps = jt ? jt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Es = "$lit$", xe = `lit$${Math.random().toFixed(9).slice(2)}$`, Ss = "?" + xe, si = `<${Ss}>`, Te = document, ct = () => Te.createComment(""), dt = (t) => t === null || typeof t != "object" && typeof t != "function", Jt = Array.isArray, ii = (t) => Jt(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", Ut = `[ 	
\f\r]`, nt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, us = /-->/g, ms = />/g, Ce = RegExp(`>|${Ut}(?:([^\\s"'>=/]+)(${Ut}*=${Ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), gs = /'/g, vs = /"/g, As = /^(?:script|style|textarea|title)$/i, Ms = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), d = Ms(1), Gt = Ms(2), Ke = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), fs = /* @__PURE__ */ new WeakMap(), De = Te.createTreeWalker(Te, 129);
function js(t, e) {
  if (!Jt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ps !== void 0 ? ps.createHTML(e) : e;
}
const ni = (t, e) => {
  const s = t.length - 1, i = [];
  let n, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = nt;
  for (let l = 0; l < s; l++) {
    const c = t[l];
    let m, g, h = -1, p = 0;
    for (; p < c.length && (o.lastIndex = p, g = o.exec(c), g !== null); ) p = o.lastIndex, o === nt ? g[1] === "!--" ? o = us : g[1] !== void 0 ? o = ms : g[2] !== void 0 ? (As.test(g[2]) && (n = RegExp("</" + g[2], "g")), o = Ce) : g[3] !== void 0 && (o = Ce) : o === Ce ? g[0] === ">" ? (o = n ?? nt, h = -1) : g[1] === void 0 ? h = -2 : (h = o.lastIndex - g[2].length, m = g[1], o = g[3] === void 0 ? Ce : g[3] === '"' ? vs : gs) : o === vs || o === gs ? o = Ce : o === us || o === ms ? o = nt : (o = Ce, n = void 0);
    const x = o === Ce && t[l + 1].startsWith("/>") ? " " : "";
    r += o === nt ? c + si : h >= 0 ? (i.push(m), c.slice(0, h) + Es + c.slice(h) + xe + x) : c + xe + (h === -2 ? l : x);
  }
  return [js(t, r + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class ht {
  constructor({ strings: e, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const l = e.length - 1, c = this.parts, [m, g] = ni(e, s);
    if (this.el = ht.createElement(m, i), De.currentNode = this.el.content, s === 2 || s === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (n = De.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const h of n.getAttributeNames()) if (h.endsWith(Es)) {
          const p = g[o++], x = n.getAttribute(h).split(xe), y = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: r, name: y[2], strings: x, ctor: y[1] === "." ? ri : y[1] === "?" ? ai : y[1] === "@" ? li : Pt }), n.removeAttribute(h);
        } else h.startsWith(xe) && (c.push({ type: 6, index: r }), n.removeAttribute(h));
        if (As.test(n.tagName)) {
          const h = n.textContent.split(xe), p = h.length - 1;
          if (p > 0) {
            n.textContent = jt ? jt.emptyScript : "";
            for (let x = 0; x < p; x++) n.append(h[x], ct()), De.nextNode(), c.push({ type: 2, index: ++r });
            n.append(h[p], ct());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Ss) c.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = n.data.indexOf(xe, h + 1)) !== -1; ) c.push({ type: 7, index: r }), h += xe.length - 1;
      }
      r++;
    }
  }
  static createElement(e, s) {
    const i = Te.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Ye(t, e, s = t, i) {
  var o, l;
  if (e === Ke) return e;
  let n = i !== void 0 ? (o = s._$Co) == null ? void 0 : o[i] : s._$Cl;
  const r = dt(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== r && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), r === void 0 ? n = void 0 : (n = new r(t), n._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (e = Ye(t, n._$AS(t, e.values), n, i)), e;
}
class oi {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? Te).importNode(s, !0);
    De.currentNode = n;
    let r = De.nextNode(), o = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let m;
        c.type === 2 ? m = new gt(r, r.nextSibling, this, e) : c.type === 1 ? m = new c.ctor(r, c.name, c.strings, this, e) : c.type === 6 && (m = new ci(r, this, e)), this._$AV.push(m), c = i[++l];
      }
      o !== (c == null ? void 0 : c.index) && (r = De.nextNode(), o++);
    }
    return De.currentNode = Te, n;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class gt {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, i, n) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    e = Ye(this, e, s), dt(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== Ke && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ii(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && dt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Te.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var r;
    const { values: s, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = ht.createElement(js(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === n) this._$AH.p(s);
    else {
      const o = new oi(n, this), l = o.u(this.options);
      o.p(s), this.T(l), this._$AH = o;
    }
  }
  _$AC(e) {
    let s = fs.get(e.strings);
    return s === void 0 && fs.set(e.strings, s = new ht(e)), s;
  }
  k(e) {
    Jt(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const r of e) n === s.length ? s.push(i = new gt(this.O(ct()), this.O(ct()), this, this.options)) : i = s[n], i._$AI(r), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const n = hs(e).nextSibling;
      hs(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class Pt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, n, r) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = Ye(this, e, s, 0), o = !dt(e) || e !== this._$AH && e !== Ke, o && (this._$AH = e);
    else {
      const l = e;
      let c, m;
      for (e = r[0], c = 0; c < r.length - 1; c++) m = Ye(this, l[i + c], s, c), m === Ke && (m = this._$AH[c]), o || (o = !dt(m) || m !== this._$AH[c]), m === u ? e = u : e !== u && (e += (m ?? "") + r[c + 1]), this._$AH[c] = m;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ri extends Pt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class ai extends Pt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class li extends Pt {
  constructor(e, s, i, n, r) {
    super(e, s, i, n, r), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = Ye(this, e, s, 0) ?? u) === Ke) return;
    const i = this._$AH, n = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== u && (i === u || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ci {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Ye(this, e);
  }
}
const Lt = at.litHtmlPolyfillSupport;
Lt == null || Lt(ht, gt), (at.litHtmlVersions ?? (at.litHtmlVersions = [])).push("3.3.3");
const di = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new gt(e.insertBefore(ct(), r), r, void 0, s ?? {});
  }
  return n._$AI(t), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ne = globalThis;
class R extends Be {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = di(s, this.renderRoot, this.renderOptions);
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
    return Ke;
  }
}
var xs;
R._$litElement$ = !0, R.finalized = !0, (xs = Ne.litElementHydrateSupport) == null || xs.call(Ne, { LitElement: R });
const Ht = Ne.litElementPolyfillSupport;
Ht == null || Ht({ LitElement: R });
(Ne.litElementVersions ?? (Ne.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const q = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const hi = { attribute: !0, type: String, converter: Mt, reflect: !1, hasChanged: Yt }, pi = (t = hi, e, s) => {
  const { kind: i, metadata: n } = s;
  let r = globalThis.litPropertyMetadata.get(n);
  if (r === void 0 && globalThis.litPropertyMetadata.set(n, r = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(s.name, t), i === "accessor") {
    const { name: o } = s;
    return { set(l) {
      const c = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(o, c, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, t, l), l;
    } };
  }
  if (i === "setter") {
    const { name: o } = s;
    return function(l) {
      const c = this[o];
      e.call(this, l), this.requestUpdate(o, c, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function v(t) {
  return (e, s) => typeof s == "object" ? pi(t, e, s) : ((i, n, r) => {
    const o = n.hasOwnProperty(r);
    return n.constructor.createProperty(r, i), o ? Object.getOwnPropertyDescriptor(n, r) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function z(t) {
  return v({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ui = (t, e, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function zs(t, e) {
  return (s, i, n) => {
    const r = (o) => {
      var l;
      return ((l = o.renderRoot) == null ? void 0 : l.querySelector(t)) ?? null;
    };
    return ui(s, i, { get() {
      return r(this);
    } });
  };
}
const ae = (t, e, s = {}) => t.connection.sendMessagePromise({ type: e, ...s }), mi = (t) => ae(t, "energymind/config"), gi = (t, e) => ae(t, "energymind/settings/save", { settings: e }), Ve = (t, e, s) => ae(t, "energymind/items/save", { collection: e, items: s }), vi = (t, e, s) => ae(t, "energymind/items/delete", { collection: e, item_id: s }), fi = (t, e, s) => ae(t, "energymind/items/reorder", { collection: e, order: s }), _i = (t, e, s) => ae(t, "energymind/peaks/set", { month: e, w: s }), _s = (t) => ae(t, "energymind/me"), yi = (t, e) => ae(t, "energymind/me/save", { ...e, language: t.language }), bi = (t) => ae(t, "energymind/me/test"), $i = (t, e) => t.connection.subscribeMessage(e, { type: "energymind/subscribe" }), wi = (t) => ae(t, "energy/get_prefs"), ft = (t, e, s, i, n) => e.length ? ae(t, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...n ? { end_time: n.toISOString() } : {},
  statistic_ids: e,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let Ue = "nl-BE", We = "EUR";
const xi = (t, e) => {
  Ue = t.toLowerCase().startsWith("nl") ? "nl-BE" : t || "en-GB", We = e || "EUR";
}, zt = () => Ue, A = (t, e = 0) => t == null || !Number.isFinite(t) ? "–" : t.toLocaleString(Ue, { minimumFractionDigits: e, maximumFractionDigits: e }), Pe = (t, e, s = "long") => (/* @__PURE__ */ new Date(`${t}-15T12:00:00Z`)).toLocaleDateString(Ue, { month: s, ...t.startsWith(e) || s === "short" ? {} : { year: "numeric" } }), Cs = (t) => {
  const e = Math.round(t * 100);
  return e === 0 ? "= 0%" : `${e > 0 ? "▲" : "▼"} ${A(Math.abs(e))}%`;
}, le = (t) => {
  if (t == null || !Number.isFinite(t)) return "–";
  try {
    return t.toLocaleString(Ue, { style: "currency", currency: We });
  } catch {
    return `${We} ${A(t, 2)}`;
  }
}, ys = (t) => {
  try {
    return t.toLocaleString(Ue, { style: "currency", currency: We, maximumFractionDigits: 4 });
  } catch {
    return `${We} ${A(t, 4)}`;
  }
}, lt = () => {
  try {
    return new Intl.NumberFormat(Ue, { style: "currency", currency: We }).formatToParts(0).find((t) => t.type === "currency").value;
  } catch {
    return We;
  }
}, Ps = (t) => t != null && Math.abs(t) >= 1e4 ? [A(t / 1e3, 1), "kW"] : [A(t), "W"], Y = (t) => Ps(t).join(" ").replace(/^– .*/, "–"), Qt = (t) => Math.abs(t) >= 100 ? 0 : Math.abs(t) >= 10 ? 1 : 2, $e = (t) => t == null ? "–" : `${A(t, Qt(t))} kWh`, ki = (t, e) => t == null ? "–" : e && t < 1 ? `${A(t * 1e3)} l` : `${A(t, Qt(t))} m³`, Os = {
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
}, Ei = {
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
let Ds = Os;
const Si = (t) => {
  Ds = t != null && t.toLowerCase().startsWith("nl") ? Os : Ei;
}, a = (t, e = {}) => Object.entries(e).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), Ds[t] ?? t), bs = /* @__PURE__ */ new Map(), Ai = (t) => {
  let e = bs.get(t);
  return e || (e = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), bs.set(t, e)), e;
}, Je = (t, e) => {
  const s = {};
  for (const i of Ai(e).formatToParts(t)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, ge = (t, e, s, i) => {
  const n = Date.UTC(t, e - 1, s);
  let r = n;
  for (let o = 0; o < 2; o++) {
    const l = Je(r, i);
    r += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return r;
}, It = (t, e) => {
  const s = Je(t, e);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, ce = 36e5, Oe = 3e5, B = (t) => t.reduce((e, s) => e + (s ?? 0), 0), Fe = (t, e) => Array.from({ length: e }, (s, i) => t.length ? t.reduce((n, r) => r[i] === null ? n : (n ?? 0) + r[i], null) : 0), _t = (t, e, s) => t.map((i, n) => i === null ? null : s(i, e[n] ?? 0)), qe = (t) => ({ energy: t.energy_entity, power: t.power_entity, sign: t.power_inverted ? -1 : 1, clip: !0 }), Ge = (t) => t.export_energy_entity || t.export_power_entity ? { energy: t.export_energy_entity, power: t.export_power_entity, clip: !0 } : { energy: null, power: t.energy_entity ? null : t.power_entity, sign: t.power_inverted ? 1 : -1, clip: !0 }, me = (t) => ({ energy: t.energy_entity, power: t.power_entity, clip: !0 }), ie = (t) => ({ energy: t.energy_entity, power: null }), Mi = (t) => {
  const e = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && e.add(n);
  };
  for (const i of t.sources)
    i.kind === "grid" ? (s(qe(i)), s(Ge(i))) : s(i.kind === "solar" ? me(i) : ie(i)), i.price_entity && e.add(i.price_entity), i.export_price_entity && e.add(i.export_price_entity);
  for (const i of [...t.devices, ...t.phases]) s(me(i));
  return [...e];
}, ji = (t, e) => {
  const s = Je(t, e);
  return {
    fine: Math.floor(t / ce) * ce - ce,
    hourly: ge(s.year, s.month, s.day - 7, e),
    daily: ge(s.year, s.month - 1, 1, e)
  };
}, Ns = (t) => {
  const e = (t ?? "").toLowerCase().replace(/ /g, ""), s = e.endsWith("/mwh") ? 1e-3 : e.endsWith("/l") ? 1e3 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(e) ? s * 0.01 : s;
}, wt = (t, e) => e.capacity_price_kw_year && t ? Math.max(t, e.peak_min_w || 0) / 1e3 * (e.capacity_price_kw_year / 12) : null, Ts = 12, zi = (t, e) => {
  const s = Je(t, e);
  return { from: ge(s.year, s.month - Ts, 1, e), to: ge(s.year, s.month - 1, 1, e) };
}, xt = (t, e) => {
  const s = Math.min(e.day, t.length);
  let i = 0;
  for (let n = 0; n < s; n++) {
    if (t[n] === null) return null;
    i += t[n] * (n + 1 === e.day ? e.part : 1);
  }
  return i;
}, Ze = (t, e) => e && e > 5e-3 ? t / e - 1 : null, Vt = (t) => Object.fromEntries(Object.entries(t).map(([e, s]) => [e, new Map(s.map((i) => [i.start, i]))]));
class Ci {
  constructor(e, s) {
    this.now = s, this.fine = Vt(e.fine), this.hourly = Vt(e.hourly), this.daily = Vt(e.daily);
  }
  row(e, s, i) {
    if (!s) return null;
    const n = e.energy ? s.change : s.mean === null || s.mean === void 0 ? null : s.mean * (e.sign ?? 1) / 1e3 * i;
    return n == null ? null : Math.max(0, n);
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
    let n = null;
    for (let o = s; o < Math.min(s + ce, this.now); o += Oe) {
      const l = this.fineValue(e, o);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(e, s, i) {
    var n;
    return this.row(e, (n = this.daily[e.energy ?? e.power]) == null ? void 0 : n.get(s), (i - s) / ce);
  }
  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(e, s, i) {
    return this.meanAt(e, s.start, i === "month");
  }
  meanAt(e, s, i) {
    var n, r;
    return ((r = (n = (i ? this.daily : this.hourly)[e]) == null ? void 0 : n.get(s)) == null ? void 0 : r.mean) ?? null;
  }
}
const Pi = (t, e) => Array.from({ length: Math.round((e - t) / ce) }, (s, i) => t + i * ce);
function Oi(t, e, s, i, n, r, o = () => 1) {
  const l = new Ci(e, s), c = Je(s, i), m = ge(c.year, c.month, c.day, i), g = ge(c.year, c.month, c.day + 1, i), h = Pi(m, g), p = new Date(Date.UTC(c.year, c.month, 0)).getUTCDate(), x = (_) => ge(c.year, c.month, _, i), y = Math.floor(s / Oe) * Oe, M = {
    now: Array.from({ length: 12 }, (_, b) => {
      const $ = y - (12 - b) * Oe;
      return { start: $, end: $ + Oe, tick: b % 2 ? It($ + Oe, i) : "", title: `${It($, i)}–${It($ + Oe, i)}` };
    }),
    day: h.map((_) => {
      const b = Je(_, i).hour;
      return { start: _, end: _ + ce, tick: b % 3 === 0 ? `${b}` : "", title: `${b}:00–${(b + 1) % 24}:00` };
    }),
    month: Array.from({ length: p }, (_, b) => ({
      start: x(b + 1),
      end: x(b + 2),
      tick: b === 0 || (b + 1) % 5 === 0 ? `${b + 1}` : "",
      title: `${b + 1} ${n}`
    }))
  }, k = (_, b) => !_.energy && !_.power ? M[b].map(($) => $.start <= s ? 0 : null) : b === "now" ? M.now.map(($, C) => l.fineValue(_, $.start) ?? (C >= 10 ? null : 0)) : b === "day" ? h.map(($) => $ > s ? null : l.hour(_, $) ?? 0) : M.month.map(($, C) => $.start > s ? null : C + 1 === c.day ? h.reduce((V, O) => V + (O > s ? 0 : l.hour(_, O) ?? 0), 0) : l.day(_, $.start, $.end) ?? 0), w = (_) => t.sources.filter((b) => b.kind === _), E = w("grid"), S = w("solar"), j = t.devices.filter((_) => !_.parent_id), f = (_) => {
    const b = M[_].length, $ = (N) => Fe(N.map((D) => k(D, _)), b).map((D, X) => M[_][X].start > s ? null : D), C = Object.fromEntries(t.devices.map((N) => [N.id, k(me(N), _)])), V = $(E.map(qe)), O = $(E.map(Ge)), H = $(S.map(me)), W = Fe(j.map((N) => C[N.id]), b), F = _t(H, O, (N, K) => Math.max(0, N - K)), Q = E.length ? _t(V, F, (N, K) => N + K) : M[_].map((N, K) => N.start > s ? null : W[K]);
    return {
      buckets: M[_],
      import: V,
      export: O,
      solar: H,
      house: Q,
      solarUsed: F,
      gas: $(w("gas").map(ie)),
      water: $(w("water").map(ie)),
      devices: C,
      unmeasured: _t(Q, W, (N, K) => Math.max(0, N - K)),
      phases: Object.fromEntries(t.phases.map((N) => [N.id, k(me(N), _)]))
    };
  }, P = { now: f("now"), day: f("day"), month: f("month") }, L = Object.fromEntries(["now", "day", "month"].map((_) => {
    const b = P[_], $ = (C) => Object.fromEntries(Object.entries(C).map(([V, O]) => [V, B(O)]));
    return [_, {
      import: B(b.import),
      export: B(b.export),
      solar: B(b.solar),
      house: B(b.house),
      solarUsed: B(b.solarUsed),
      gas: B(b.gas),
      water: B(b.water),
      devices: $(b.devices),
      unmeasured: B(b.unmeasured),
      phases: $(b.phases)
    }];
  })), Z = (_, b) => {
    const $ = _ ?? r(b) ?? l.meanAt(b, m, !0);
    return $ === null ? null : $ * o(b);
  }, be = (_, b, $, C) => b ? Z(l.mean(b, $, C), b) : _, He = (_, b) => b ? _.export_price !== null || !!_.export_price_entity : _.price !== null || !!_.price_entity, je = (_, b, $, C = !1) => {
    const V = _.filter((W) => He(W, C));
    if (!V.length) return null;
    const O = (W, F, Q, N) => {
      const K = C ? be(W.export_price, W.export_price_entity, Q, N) : be(W.price, W.price_entity, Q, N);
      return F === null || K === null ? null : F * K;
    }, H = Fe(V.map((W) => k(b(W), $).map((F, Q) => O(W, F, M[$][Q], $))), M[$].length);
    return $ === "month" && (H[c.day - 1] = B(je(_, b, "day", C))), H;
  }, ts = (_) => ({
    import: je(E, qe, _),
    export: je(E, Ge, _, !0),
    gas: je(w("gas"), ie, _),
    water: je(w("water"), ie, _)
  }), ss = { day: ts("day"), month: ts("month") }, is = (_) => {
    const b = (F) => F ? B(F) : null, $ = ss[_], C = b($.import), V = L[_].import, O = E.find((F) => He(F, !1)), H = C !== null && V > 0.01 ? C / V : O ? be(O.price, O.price_entity, M[_][0], _) : null, W = b($.export);
    return {
      cost: C === null ? null : C - (W ?? 0),
      perKwh: H,
      saved: S.length && H !== null ? L[_].solarUsed * H + (W ?? 0) : null,
      gas: b($.gas),
      water: b($.water)
    };
  }, Nt = h.filter((_) => _ <= s).length, Hs = (s - h[Nt - 1]) / ce, Tt = (_) => {
    let b = 0, $ = 0;
    for (let C = 1; C <= 7; C++) {
      const V = ge(c.year, c.month, c.day - C, i);
      let O = null;
      for (let H = 0; H < Nt; H++)
        for (const { ref: W, sign: F } of _) {
          const Q = l.hour(W, V + H * ce);
          Q !== null && (O = (O ?? 0) + F * Q * (H === Nt - 1 ? Hs : 1));
        }
      O !== null && (b += O, $++);
    }
    return $ >= 3 ? b / $ : null;
  }, Ie = (_, b = 1) => _.filter(($) => $.energy || $.power).map(($) => ({ ref: $, sign: b })), Is = E.length ? [...Ie(E.map(qe)), ...Ie(S.map(me)), ...Ie(E.map(Ge), -1)] : Ie(j.map(me)), Vs = {
    house: Ze(L.day.house, Tt(Is)),
    gas: Ze(L.day.gas, Tt(Ie(w("gas").map(ie)))),
    water: Ze(L.day.water, Tt(Ie(w("water").map(ie))))
  }, Fs = (_) => {
    const b = new Date(Date.UTC(c.year, c.month - 1 - _, 1)), $ = new Date(Date.UTC(c.year, c.month - _, 0)).getUTCDate(), C = Array.from({ length: $ + 1 }, (D, X) => ge(c.year, c.month - _, X + 1, i)), V = (D) => C.slice(0, -1).map((X, it) => D.energy || D.power ? l.day(D, X, C[it + 1]) : null), O = (D) => D.length ? Fe(D.map(V), $) : Array($).fill(null), H = (D, X, it = !1) => {
      const ns = D.filter((ze) => He(ze, it));
      return ns.length ? Fe(ns.map((ze) => {
        const Wt = it ? ze.export_price_entity : ze.price_entity;
        return V(X(ze)).map((os, qs) => {
          const rs = Wt ? Z(l.meanAt(Wt, C[qs], !0), Wt) : it ? ze.export_price : ze.price;
          return os === null || rs === null ? null : os * rs;
        });
      }), $) : null;
    }, W = Object.fromEntries(t.devices.map((D) => [D.id, V(me(D))])), F = j.length ? Fe(j.map((D) => W[D.id]), $) : Array($).fill(null), Q = O(S.map(me)), N = O(E.map(Ge)), K = E.length ? O(E.map(qe)).map((D, X) => D === null ? null : D + Math.max(0, (Q[X] ?? 0) - (N[X] ?? 0))) : F;
    return {
      key: b.toISOString().slice(0, 7),
      house: K,
      devices: W,
      unmeasured: _t(K, F, (D, X) => Math.max(0, D - X)),
      gas: O(w("gas").map(ie)),
      water: O(w("water").map(ie)),
      costs: { import: H(E, qe), export: H(E, Ge, !0), gas: H(w("gas"), ie), water: H(w("water"), ie) }
    };
  }, Bs = Array.from({ length: Ts }, (_, b) => Fs(b + 1)).filter((_) => [_.house, _.gas, _.water].some((b) => b.some(($) => $ !== null)));
  return {
    ranges: P,
    totals: L,
    costs: ss,
    hasSun: S.length > 0,
    money: { day: is("day"), month: is("month") },
    compare: { day: Vs },
    months: Bs,
    today: { key: `${c.year}-${String(c.month).padStart(2, "0")}`, day: c.day, part: (s - m) / (g - m) }
  };
}
const Di = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, Qe = (t, e) => {
  const s = e ? t[e] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, ot = (t, e) => {
  const s = Qe(t, e);
  return s === null ? null : s * (Di[t[e].attributes.unit_of_measurement] ?? 1);
};
function Ni(t, e, s) {
  const i = (y) => {
    const M = (y ?? []).filter((k) => k !== null);
    return M.length ? M[M.length - 1] * 12e3 : null;
  };
  let n = null, r = 0, o = 0;
  const l = t.sources.filter((y) => y.kind === "grid");
  for (const y of l) {
    const M = ot(e, y.power_entity);
    if (M === null) continue;
    const k = y.power_inverted ? -M : M;
    n = (n ?? 0) + Math.max(0, k), r += y.export_power_entity ? Math.abs(ot(e, y.export_power_entity) ?? 0) : Math.max(0, -k);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((y) => y.power_entity) && (n = i(c == null ? void 0 : c.import), r = i(c == null ? void 0 : c.export) ?? 0);
  const m = t.sources.filter((y) => y.kind === "solar");
  if (m.some((y) => y.power_entity)) for (const y of m) o += Math.max(0, ot(e, y.power_entity) ?? 0);
  else m.length && (o = i(c == null ? void 0 : c.solar) ?? 0);
  const g = Object.fromEntries(t.devices.map((y) => [y.id, y.power_entity ? ot(e, y.power_entity) : i(c == null ? void 0 : c.devices[y.id])])), h = t.devices.filter((y) => !y.parent_id).reduce((y, M) => y + Math.max(0, g[M.id] ?? 0), 0), p = l.length ? n === null ? null : Math.max(0, n - r + o) : t.devices.length ? h : null, x = Object.fromEntries(t.phases.map((y) => {
    var E;
    const M = Qe(e, y.voltage_entity);
    let k = y.power_entity ? ot(e, y.power_entity) : null, w = Qe(e, y.current_entity);
    return w !== null && ((E = e[y.current_entity]) == null ? void 0 : E.attributes.unit_of_measurement) === "mA" && (w /= 1e3), w === null && k !== null && (w = Math.abs(k) / (M || 230)), k === null && w !== null && (k = w * (M || 230)), [y.id, { w: k, a: w, v: M }];
  }));
  return { import: n, export: r, solar: o, house: p, devices: g, unmeasured: p === null ? null : Math.max(0, p - h), phases: x };
}
const G = I`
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
`, he = I`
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
`, Ws = I`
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
`, kt = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, Rs = [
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
], Ft = ["mdi:power-plug", ...new Set(Rs.map(([, t]) => t)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], Ct = (t) => {
  var e;
  return ((e = Rs.find(([s]) => s.test(t))) == null ? void 0 : e[1]) ?? "mdi:power-plug";
}, ke = (t) => t.icon || Ct(t.name);
var Ti = Object.defineProperty, Wi = Object.getOwnPropertyDescriptor, pe = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Wi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Ti(e, s, n), n;
};
const Ri = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let ee = class extends R {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this._at = null, this._sum = (t) => {
      const e = this.stacks.map((s) => s.values[t]);
      return e.every((s) => s == null) ? null : e.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(t) {
    var r;
    const e = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((o) => (o.values[t] ?? 0) > 0).map((o) => `${o.name} ${A(o.values[t], e)}`), i = ((r = this.ghost) == null ? void 0 : r.values[t]) ?? null, n = i === null ? "" : `${this.ghost.name} ${A(i, e)} ${this.unit}`;
    return this._sum(t) === null ? `${this.buckets[t].title}: ${n}` : `${this.buckets[t].title}: ${A(this._sum(t), e)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}${n ? `, ${n}` : ""}`;
  }
  get _digits() {
    return this.decimals !== void 0 ? this.decimals : Math.max(0, ...this.buckets.map((e, s) => this._sum(s) ?? 0)) >= 10 ? 1 : 2;
  }
  render() {
    var y, M;
    const t = this.buckets.map((k, w) => this._sum(w)), e = Math.max(0, ...t.map((k) => k ?? 0)), s = Math.max(e, ...this.buckets.map((k, w) => {
      var E;
      return ((E = this.ghost) == null ? void 0 : E.values[w]) ?? 0;
    })), i = Ri.find((k) => s / k <= 5) ?? 1e3, n = Math.max(1, Math.ceil(s / i - 1e-9)) * i, r = Math.max(0, ...(((y = this.below) == null ? void 0 : y.values) ?? []).map((k) => k ?? 0)), o = r > 5e-4 ? Math.max(r * 1.15, n * 0.05) : 0, l = (k) => `${k / (n + o) * 100}%`, c = Array.from({ length: Math.round(n / i) + 1 }, (k, w) => w * i), m = i < 0.1 ? 2 : i < 1 ? 1 : 0, g = this.lead && this.stacks[0] ? this.stacks[0].values : t, h = g.reduce((k, w, E) => (w ?? 0) > (g[k] ?? 0) ? E : k, 0), p = this._at !== null && this._at < t.length && (t[this._at] !== null || (((M = this.ghost) == null ? void 0 : M.values[this._at]) ?? null) !== null) ? this._at : null, x = p !== null ? this._read(p) : this.summary || (e > 0 ? a("bars.highest", { v: this._read(h) }) : "");
    return d`
      <div class="out">${x}</div>
      <div class="grid">
        <div class="y"><b>${A(n, m)}</b>${c.map((k) => d`<span style="bottom:${l(o + k)}">${A(k, m)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${x} @pointerleave=${() => this._at = null}>
          ${c.map((k) => d`<div class="line ${k === 0 ? "zero" : ""}" style="bottom:${l(o + k)}"></div>`)}
          <div class="bars">${this.buckets.map((k, w) => {
      var j, f;
      let E = 0;
      const S = this.stacks.reduce((P, L, Z) => (L.values[w] ?? 0) > 0 ? Z : P, -1);
      return d`<div class="bar ${p === w ? "on" : ""}" @pointerenter=${() => this._at = w}>
              ${(((j = this.ghost) == null ? void 0 : j.values[w]) ?? 0) > 0 ? d`<i class="ghost" style="bottom:${l(o)};height:${l(this.ghost.values[w])}"></i>` : u}
              ${this.stacks.map((P, L) => {
        const Z = P.values[w] ?? 0;
        if (Z <= 0) return u;
        const be = d`<i class=${L === S ? "top" : ""} style="bottom:${l(o + E)};height:${l(Z)};background:${P.color}"></i>`;
        return E += Z, be;
      })}
              ${(((f = this.below) == null ? void 0 : f.values[w]) ?? 0) > 0 ? d`<i class="neg" style="top:${l(n)};height:${l(this.below.values[w])};background:${this.below.color}"></i>` : u}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map((k) => d`<span>${k.tick}</span>`)}</div>
      </div>`;
  }
};
ee.styles = [
  G,
  I`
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
  v({ attribute: !1 })
], ee.prototype, "buckets", 2);
pe([
  v({ attribute: !1 })
], ee.prototype, "stacks", 2);
pe([
  v({ attribute: !1 })
], ee.prototype, "below", 2);
pe([
  v({ attribute: !1 })
], ee.prototype, "ghost", 2);
pe([
  v()
], ee.prototype, "unit", 2);
pe([
  v({ type: Number })
], ee.prototype, "decimals", 2);
pe([
  v()
], ee.prototype, "summary", 2);
pe([
  v({ type: Boolean })
], ee.prototype, "lead", 2);
pe([
  z()
], ee.prototype, "_at", 2);
ee = pe([
  q("em-bars")
], ee);
var Ui = Object.defineProperty, Li = Object.getOwnPropertyDescriptor, Xt = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Li(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Ui(e, s, n), n;
};
let pt = class extends R {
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
pt.styles = [
  G,
  I`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
Xt([
  v({ attribute: !1 })
], pt.prototype, "months", 2);
Xt([
  v()
], pt.prototype, "value", 2);
pt = Xt([
  q("em-month-select")
], pt);
var Hi = Object.defineProperty, Ii = Object.getOwnPropertyDescriptor, vt = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ii(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Hi(e, s, n), n;
};
let Re = class extends R {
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
Re.styles = [
  G,
  I`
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
vt([
  v({ attribute: !1 })
], Re.prototype, "options", 2);
vt([
  v({ attribute: !1 })
], Re.prototype, "value", 2);
vt([
  v({ reflect: !0 })
], Re.prototype, "size", 2);
vt([
  v({ type: Boolean, reflect: !0 })
], Re.prototype, "wrap", 2);
Re = vt([
  q("em-segmented")
], Re);
var Vi = Object.defineProperty, Fi = Object.getOwnPropertyDescriptor, U = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Fi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Vi(e, s, n), n;
};
let Bi = 0, T = class extends R {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.status = "", this.active = !1, this.now = ["–", ""], this.nowLabel = "", this.day = "", this.month = "", this.dayCost = "", this.monthCost = "", this.average = "", this.values = { now: [], day: [], month: [] }, this.compare = { day: null, month: null }, this.other = [], this.months = [], this.picked = "", this.initial = "day", this._range = "day", this._id = `em-fade-${++Bi}`;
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
    const e = this._range === "month" ? this.other.slice(0, t.length) : [], s = Math.max(...t, ...e.map((r) => r ?? 0)) || 1, i = e.map((r, o) => r === null ? "" : `${o && e[o - 1] !== null ? "L" : "M"}${(o / (t.length - 1) * 100).toFixed(2)} ${(70 - r / s * 64).toFixed(2)}`).join(""), n = "M" + t.map((r, o) => `${(o / (t.length - 1) * 100).toFixed(2)} ${(70 - r / s * 64).toFixed(2)}`).join("L");
    return d`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${Gt`<defs><linearGradient id=${this._id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.color} stop-opacity="0.38" style="stop-color:${this.color}"></stop>
        <stop offset="1" stop-opacity="0" style="stop-color:${this.color}"></stop></linearGradient></defs>
      <path d="${n}L100 100L0 100Z" fill="url(#${this._id})"></path>
      <path d=${n} fill="none" style="stroke:${this.color}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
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
      <em-segmented .options=${ut()} .value=${this._range} @value-changed=${(e) => this._range = e.detail.value}></em-segmented>
    </section>`;
  }
};
T.styles = [
  G,
  he,
  I`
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
U([
  v()
], T.prototype, "name", 2);
U([
  v()
], T.prototype, "icon", 2);
U([
  v()
], T.prototype, "color", 2);
U([
  v()
], T.prototype, "status", 2);
U([
  v({ type: Boolean })
], T.prototype, "active", 2);
U([
  v({ attribute: !1 })
], T.prototype, "now", 2);
U([
  v()
], T.prototype, "nowLabel", 2);
U([
  v()
], T.prototype, "day", 2);
U([
  v()
], T.prototype, "month", 2);
U([
  v()
], T.prototype, "dayCost", 2);
U([
  v()
], T.prototype, "monthCost", 2);
U([
  v()
], T.prototype, "average", 2);
U([
  v({ attribute: !1 })
], T.prototype, "values", 2);
U([
  v({ attribute: !1 })
], T.prototype, "compare", 2);
U([
  v({ attribute: !1 })
], T.prototype, "other", 2);
U([
  v({ attribute: !1 })
], T.prototype, "months", 2);
U([
  v()
], T.prototype, "picked", 2);
U([
  v()
], T.prototype, "initial", 2);
U([
  z()
], T.prototype, "_range", 2);
T = U([
  q("em-carrier")
], T);
const ut = () => ["now", "day", "month"].map((t) => ({ value: t, label: a(`range.${t}`) }));
var qi = Object.defineProperty, Gi = Object.getOwnPropertyDescriptor, tt = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Gi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && qi(e, s, n), n;
};
const yt = 72;
let Se = class extends R {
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
    const i = e >= 1, n = Math.max(1.2, 6 - Math.log10(Math.max(e, 1)) * 1.4);
    return Gt`<path d=${t} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? Gt`<circle r="4.5" style="fill:${s};offset-path:path('${t}');animation-duration:${n.toFixed(1)}s"></circle>` : u}`;
  }
  render() {
    const t = this.live, e = t.house ?? 0, s = this.devices.filter((S) => !S.parent_id && (t.devices[S.id] ?? 0) >= 1).sort((S, j) => t.devices[j.id] - t.devices[S.id]), i = s.slice(0, 4), n = Math.max(0, e - i.reduce((S, j) => S + t.devices[j.id], 0)), r = i.map((S) => ({ name: S.name, w: t.devices[S.id], icon: ke(S), rest: !1 }));
    this.grid && t.house !== null && r.push({ name: a(s.length > 4 ? "flow.rest" : "flow.unmeasured"), w: n, icon: "mdi:help-circle-outline", rest: !0 });
    const o = this._narrow, l = o ? 176 : 214, c = o ? 206 : 236, m = o ? 114 : 140, g = o ? 0 : 4, h = o ? 300 : l - (r.length - 1) * yt / 2, p = o ? 316 : 590, x = o ? r.length ? h + (r.length - 1) * yt + 30 : 260 : 400, y = g + 92, M = (S) => {
      const j = h + S * yt, f = c + 52;
      return o ? `M${f} ${l + 52}L${f} ${j - 18}Q${f} ${j} ${f - 18} ${j}L206 ${j}` : `M340 ${l}C380 ${l} 370 ${j} 410 ${j}`;
    }, k = o ? 24 : 36, w = k + 84, E = `${a("flow.grid")} ${Y(t.import)}, ${a("flow.solar")} ${Y(t.solar)}, ${a("flow.home")} ${Y(t.house)}`;
    return d`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><span class="muted">${a("range.now")}</span></div>
      <div class="scroll"><div class="area" style="width:${p}px;height:${x}px">
        <svg width=${p} height=${x} role="img" aria-label=${E}>
          ${this.grid ? this._wire(`M${y} ${l + 4}L${c} ${l + 4}`, t.import ?? 0, "var(--em-grid)") : u}
          ${this.solar && this.grid ? this._wire(`M${m + 34} ${w}C${m + 34} ${l - 30} ${y + 40} ${l - 10} ${y} ${l - 10}`, t.export, "var(--em-export)") : u}
          ${this.solar ? this._wire(`M${m + 50} ${w}C${m + 50} ${l - 30} ${c - 40} ${l - 10} ${c} ${l - 10}`, Math.max(0, t.solar - t.export), "var(--em-solar)") : u}
          ${r.map((S, j) => this._wire(M(j), S.w, S.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? d`<div class="node" style="left:${g}px;top:${l - 46}px;width:92px;height:92px;border-color:var(--em-grid)">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? d`<span>← ${Y(t.export)}</span><b>→ ${Y(t.import)}</b>` : d`<b>${Y(t.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : u}
        ${this.solar ? d`<div class="node" style="left:${m}px;top:${k}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${Y(t.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : u}
        <div class="node" style="left:${c}px;top:${l - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${Y(t.house)}</b><span class="cap" style=${o ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${r.map((S, j) => d`<div class="use ${o ? "back" : ""}" style="top:${h + j * yt - 24}px;left:${o ? 0 : 410}px;width:${o ? 206 : 180}px">
          <span class="ring" style=${S.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${S.icon} style=${S.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${S.name}</span><b>${Y(S.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
Se.styles = [
  G,
  he,
  I`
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
tt([
  v({ attribute: !1 })
], Se.prototype, "live", 2);
tt([
  v({ attribute: !1 })
], Se.prototype, "devices", 2);
tt([
  v({ type: Boolean })
], Se.prototype, "solar", 2);
tt([
  v({ type: Boolean })
], Se.prototype, "grid", 2);
tt([
  z()
], Se.prototype, "_narrow", 2);
Se = tt([
  q("em-flow")
], Se);
var Zi = Object.defineProperty, Ki = Object.getOwnPropertyDescriptor, es = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ki(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Zi(e, s, n), n;
};
let mt = class extends R {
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
mt.styles = [
  G,
  I`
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
es([
  v({ attribute: !1 })
], mt.prototype, "bars", 2);
es([
  v()
], mt.prototype, "picked", 2);
mt = es([
  q("em-months")
], mt);
var Yi = Object.defineProperty, Ji = Object.getOwnPropertyDescriptor, Me = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ji(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Yi(e, s, n), n;
};
const we = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }], $s = (t, e) => !!t && (we.some(({ key: s }) => t.costs.month[s]) || !!e.settings.capacity_price_kw_year), Us = (t, e, s) => we.reduce((i, { key: n, sign: r }) => i + r * B(t.costs.month[n] ?? []), 0) + (wt(s == null ? void 0 : s.month_peak_w, e.settings) ?? 0);
let de = class extends R {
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
    return t.house.map((s, i) => e.reduce((n, { key: r, sign: o }) => {
      const l = t.costs[r][i];
      return n === null || l === null ? null : n + o * l;
    }, e.length ? 0 : null));
  }
  _rows() {
    var o, l, c;
    const { day: t, month: e } = this.model.costs, s = this.other, i = we.filter(({ key: m }) => e[m]).map(({ key: m, sign: g }) => {
      const h = s != null && s.costs[m] ? xt(s.costs[m], this.model.today) : null;
      return { label: this._label(m), color: this._colors[m], day: g * B(t[m]), month: g * B(e[m]), then: h === null ? null : g * h };
    }), n = this.config.settings, r = wt((o = this.live) == null ? void 0 : o.month_peak_w, n);
    return r !== null && i.push({ label: a("cost.capacity"), color: "var(--em-rest)", day: null, month: r, then: s ? wt((c = (l = this.live) == null ? void 0 : l.months[s.key]) == null ? void 0 : c.w, n) : null }), i;
  }
  _table() {
    const t = this._rows(), e = (o) => t.reduce((l, c) => l + (o(c) ?? 0), 0), s = t.length > 0 && t.every((o) => o.then !== null), i = { day: e((o) => o.day), month: e((o) => o.month), then: s ? e((o) => o.then) : null }, n = this.other ? Pe(this.other.key, this.model.today.key.slice(0, 4), "short") : "", r = (o, l) => {
      if (!this.other) return u;
      const c = Ze(Math.abs(o), l === null ? null : Math.abs(l));
      return d`<td>${le(l)}</td><td>${c === null ? "–" : Cs(c)}</td>`;
    };
    return d`<div class="scroll"><table>
      <thead><tr><th scope="col">${a("cost.item")}</th><th scope="col">${a("today")}</th><th scope="col">${a("this_month")}</th>
        ${this.other ? d`<th scope="col">${a("cost.same_days", { month: n })}</th><th scope="col">${a("cost.diff")}</th>` : u}</tr></thead>
      <tbody>${t.map((o) => d`<tr><th scope="row"><span><i style="background:${o.color}"></i>${o.label}</span></th><td>${le(o.day)}</td><td>${le(o.month)}</td>${r(o.month, o.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${a("cost.total")}</th><td>${le(i.day)}</td><td>${le(i.month)}</td>${r(i.month, i.then)}</tr></tfoot>
    </table></div>
    ${t.some((o) => o.label === a("cost.capacity")) ? d`<div class="muted note">${a("cost.capacity_note")}</div>` : u}`;
  }
  _past() {
    var o;
    const t = this.model, e = this.config.settings, s = t.today.key.slice(0, 4), i = [...t.months].reverse().filter((l) => we.some(({ key: c }) => {
      var m;
      return (m = l.costs[c]) == null ? void 0 : m.some((g) => g !== null);
    })).map((l) => {
      var h, p;
      const c = wt((p = (h = this.live) == null ? void 0 : h.months[l.key]) == null ? void 0 : p.w, e), m = we.reduce((x, { key: y, sign: M }) => x + M * B(l.costs[y] ?? []), 0) + (c ?? 0), g = this._net(l).includes(null) || !!e.capacity_price_kw_year && c === null;
      return { key: l.key, name: Pe(l.key, s), short: Pe(l.key, s, "short"), value: m, text: `${A(m)}${g ? "*" : ""}`, label: le(m), partial: g };
    });
    if (!i.length) return u;
    const n = Us(t, this.config, this.live), r = [...i, { key: t.today.key, name: Pe(t.today.key, s), short: Pe(t.today.key, s, "short"), value: n, text: A(n), label: le(n), current: !0 }];
    return d`<em-months .bars=${r} .picked=${((o = this.other) == null ? void 0 : o.key) ?? ""}></em-months>
      <div class="muted note">${a("cost.months")}${i.some((l) => l.partial) ? ` ${a("cost.partial")}` : ""}</div>`;
  }
  render() {
    var l;
    const t = this._range, e = this.model, s = e.costs[t], i = t === "month", n = we.some(({ key: c }) => s[c]), r = we.filter(({ key: c, sign: m }) => m > 0 && s[c]).map(({ key: c }) => ({ name: this._label(c), color: this._colors[c], values: s[c] })), o = i && this.other ? { name: Pe(this.other.key, e.today.key.slice(0, 4)), values: this._net(this.other) } : void 0;
    return d`<section class="card pad" aria-label=${a("cost.title")}>
      <div class="head"><h2>${a("cost.title")}</h2><div class="pickers">
        <em-month-select .months=${this.months} .value=${((l = this.other) == null ? void 0 : l.key) ?? ""}></em-month-select>
        <em-segmented .options=${ut().filter((c) => c.value !== "now")} .value=${t} @value-changed=${(c) => this._range = c.detail.value}></em-segmented></div></div>
      <div class="split">
        ${n ? d`<div class="side"><div class="muted note">${a(i ? "cost.sub.month" : "cost.sub.day")}</div>
          <em-bars .buckets=${e.ranges[t].buckets} .unit=${lt()} .decimals=${2} .stacks=${r} .ghost=${o}
            .below=${s.export ? { name: this._label("export"), color: this._colors.export, values: s.export } : void 0}></em-bars></div>` : u}
        <div class="side">${this._table()}${i ? this._past() : u}</div>
      </div>
    </section>`;
  }
};
de.styles = [
  G,
  he,
  Ws,
  I`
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
Me([
  v({ attribute: !1 })
], de.prototype, "config", 2);
Me([
  v({ attribute: !1 })
], de.prototype, "model", 2);
Me([
  v({ attribute: !1 })
], de.prototype, "live", 2);
Me([
  v({ attribute: !1 })
], de.prototype, "other", 2);
Me([
  v({ attribute: !1 })
], de.prototype, "months", 2);
Me([
  v()
], de.prototype, "initial", 2);
Me([
  z()
], de.prototype, "_range", 2);
de = Me([
  q("em-costs")
], de);
var Qi = Object.defineProperty, Xi = Object.getOwnPropertyDescriptor, fe = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Xi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Qi(e, s, n), n;
};
const Bt = "rest";
let ne = class extends R {
  constructor() {
    super(...arguments), this.model = null, this._useRange = "day", this._devRange = "day", this._picked = null, this._of = (t) => this.config.sources.filter((e) => e.kind === t), this._name = (t, e = "long") => Pe(t, this.model.today.key.slice(0, 4), e), this._cost = (t) => t == null ? "" : le(t), this._wantMonth = (t) => {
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
    return t == null || !e || !this.model ? null : Ze(t, xt(e, this.model.today));
  }
  _soFar() {
    const t = this.model, e = this._other;
    if (!t || !e) return u;
    const s = this._name(e.key), i = xt(e.house, t.today), n = Ze(t.totals.month.house, i);
    if (i === null) return d`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (n === null) return u;
    const r = Math.round(n * 100);
    return d`<div class="strong">${a(r > 0 ? "cmp.so_far.more" : r < 0 ? "cmp.so_far.less" : "cmp.so_far.same", { pct: `${A(Math.abs(r))}%`, month: s, v: $e(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _past() {
    var n;
    const t = this.model, e = ((t == null ? void 0 : t.months) ?? []).filter((r) => r.house.some((o) => o !== null));
    if (!t || !e.length) return u;
    const s = (r, o, l = "") => ({ key: r, name: this._name(r), short: this._name(r, "short"), value: o, text: `${A(o)}${l}`, label: $e(o) }), i = [...e].reverse().map((r) => s(r.key, B(r.house), r.house.includes(null) ? "*" : ""));
    return d`<em-months .bars=${[...i, { ...s(t.today.key, t.totals.month.house), current: !0 }]} .picked=${((n = this._other) == null ? void 0 : n.key) ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${i.some((r) => r.text.endsWith("*")) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  _electricity(t) {
    var n, r, o;
    const e = this.model, s = (e == null ? void 0 : e.ranges.day.house.filter((l) => l !== null).length) ?? 0, i = (e == null ? void 0 : e.totals.day.house) ?? null;
    return d`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${this._status(t)}
      .now=${Ps(t.house)} .day=${$e(i)} .month=${$e(e == null ? void 0 : e.totals.month.house)} .dayCost=${this._cost(e == null ? void 0 : e.money.day.cost)} .monthCost=${this._cost(e == null ? void 0 : e.money.month.cost)}
      .average=${i !== null && s ? Y(i / Math.max(0.5, s - 1 + Date.now() % 36e5 / 36e5) * 1e3) : ""}
      .values=${this._values("house")} .compare=${{ day: (e == null ? void 0 : e.compare.day.house) ?? null, month: this._ratio(e == null ? void 0 : e.totals.month.house, (n = this._other) == null ? void 0 : n.house) }}
      .other=${((r = this._other) == null ? void 0 : r.house) ?? []} .months=${this._choices} .picked=${((o = this._other) == null ? void 0 : o.key) ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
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
    const s = this.hass.states, i = this.model, n = e.some((E) => {
      var S;
      return /Wh$/.test(((S = s[E.energy_entity ?? ""]) == null ? void 0 : S.attributes.unit_of_measurement) ?? "");
    }), r = (E) => n ? $e(E) : ki(E, t === "water"), o = e.map((E) => Qe(s, E.power_entity)).filter((E) => E !== null), l = ((y = s[((x = e.find((E) => E.power_entity)) == null ? void 0 : x.power_entity) ?? ""]) == null ? void 0 : y.attributes.unit_of_measurement) ?? "", c = o.length ? o.reduce((E, S) => E + S, 0) : null, m = i ? i.totals.now[t] : null, [g, h] = c !== null ? [A(c, c >= 100 ? 0 : 1), l] : r(m).split(" "), p = (c ?? m ?? 0) > 0;
    return d`<em-carrier .name=${a(t)} .icon=${kt[t]} color="var(--em-${t})" .active=${p} .status=${a(p ? "in_use" : "idle")}
      .now=${[g, h ?? ""]} .nowLabel=${c === null ? a("last_hour") : ""} .day=${r(i == null ? void 0 : i.totals.day[t])} .month=${r(i == null ? void 0 : i.totals.month[t])} .dayCost=${this._cost(i == null ? void 0 : i.money.day[t])} .monthCost=${this._cost(i == null ? void 0 : i.money.month[t])}
      .values=${this._values(t)} .compare=${{ day: (i == null ? void 0 : i.compare.day[t]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[t], (M = this._other) == null ? void 0 : M[t]) }}
      .other=${((k = this._other) == null ? void 0 : k[t]) ?? []} .months=${this._choices} .picked=${((w = this._other) == null ? void 0 : w.key) ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }
  _chips(t) {
    var n;
    const e = this.model, s = (r, o, l, c = "") => d`<div class="chip"><ha-icon .icon=${r} style=${c ? `color:${c}` : ""}></ha-icon><span>${o}</span><span class="strong">${l}</span></div>`, i = this._busiest(t);
    return d`<div class="chips">
      ${t.house !== null ? s("mdi:lightning-bolt", a("chip.now"), Y(t.house), "var(--em-grid)") : u}
      ${e != null && e.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), $e(e.totals.day.solar), "var(--em-solar)") : u}
      ${(n = this.live) != null && n.month_peak_w ? s("mdi:summit", a("chip.peak"), `${A(this.live.month_peak_w / 1e3, 1)} kW`) : u}
      ${(i == null ? void 0 : i.share) != null ? s("mdi:format-columns", i.name, a("chip.load", { pct: `${A(i.share * 100)}%` })) : u}
      ${e && $s(e, this.config) ? s("mdi:cash", a("chip.cost"), le(Us(e, this.config, this.live))) : u}
      ${e && e.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), le(e.money.month.saved)) : u}
    </div>`;
  }
  _use() {
    const t = this.model, e = t == null ? void 0 : t.ranges[this._useRange], s = t == null ? void 0 : t.totals[this._useRange], i = this._useRange === "now", n = (h) => i ? h.map((p) => p === null ? null : p * 12) : h, r = !!(t != null && t.hasSun), o = (h, p, x) => d`<div><i style="background:${h}"></i><span class="muted">${p}</span><b>${$e(x)}</b></div>`, l = s && s.house > 0 ? `${A(s.solarUsed / s.house * 100)}%` : "0%", c = e ? e.import : [], m = this._useRange === "month", g = m ? this._other : null;
    return d`<section class="card pad" aria-label=${a("use.title")}>
      <div class="head"><h2>${a(r ? "use.title_solar" : "use.title")}</h2>
        <div class="pickers">${m ? this._monthSelect() : u}<em-segmented .options=${ut()} .value=${this._useRange} @value-changed=${(h) => this._setRange("_useRange", h.detail.value)}></em-segmented></div></div>
      <div class="legend">
        ${o("var(--primary-text-color)", a("use.total"), s == null ? void 0 : s.house)}
        ${r ? [o("var(--em-grid)", a("use.grid"), s == null ? void 0 : s.import), o("var(--em-solar)", a("use.solar"), s == null ? void 0 : s.solarUsed), o("var(--em-export)", a("use.export"), s == null ? void 0 : s.export)] : u}
      </div>
      ${m ? this._soFar() : u}
      ${e ? d`<em-bars .buckets=${e.buckets} .ghost=${g ? { name: this._name(g.key), values: g.house } : void 0} .unit=${i ? "kW" : "kWh"} .summary=${r ? a(`use.covered.${this._useRange}`, { pct: l }) : ""}
        .stacks=${r ? [{ name: a("use.solar"), color: "var(--em-solar)", values: n(e.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: n(c) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: n(e.house) }]}
        .below=${r ? { name: a("use.export"), color: "var(--em-export)", values: n(e.export) } : void 0}></em-bars>` : u}
      ${m ? this._past() : u}
    </section>`;
  }
  _peak() {
    const t = this.live;
    if (!t || !this._of("grid").some((h) => h.power_entity)) return u;
    const e = (h) => h == null ? "–" : A(h / 1e3, 1), s = Object.entries(t.months).sort(([h], [p]) => h.localeCompare(p)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((h, [, p]) => h + Math.max(i, p.w), 0) / s.length : null, o = Math.max(i, t.month_peak_w ?? 0) - (t.projected_w ?? 0), l = t.months[t.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(zt(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", m = Math.max(1, ...s.map(([, h]) => h.w)), g = (h, p, x) => d`<div><div class="muted strong">${h}</div><div class="big"><b>${p}</b><span class="muted">kW</span></div><div class="muted">${x}</div></div>`;
    return d`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${g(a("peak.quarter"), e(t.quarter_w), t.projected_w !== null ? a("peak.expected", { v: `${e(t.projected_w)} kW` }) : "")}
        ${g(a("peak.month"), e(t.month_peak_w), c || (t.month_peak_w ? "" : a("peak.none")))}
        ${g(a("peak.average"), e(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${t.projected_w !== null ? d`<div class="strong">${o > 0 ? a("peak.room", { v: `${e(o)} kW` }) : a("peak.over")}</div>` : u}
      ${s.length ? d`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([h, p]) => `${h} ${e(p.w)}`).join(", ")}">
        ${s.map(([h, p]) => d`<div class=${h === t.month ? "cur" : ""}><div class="fill"><span>${e(p.w)}</span><i style="flex:0 0 ${p.w / m * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${h}-15T12:00:00Z`)).toLocaleDateString(zt(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? d`. ${a("peak.min", { v: `${A(i / 1e3, 1)} kW` })}` : u}</div>` : u}
    </section>`;
  }
  _busiest(t) {
    const e = this.config.phases.map((i) => ({ name: i.name, a: t.phases[i.id].a })).filter((i) => i.a !== null).sort((i, n) => Math.abs(n.a) - Math.abs(i.a));
    if (!e.length) return null;
    const s = this.config.settings.fuse_a;
    return { ...e[0], share: s ? Math.abs(e[0].a) / s : null };
  }
  _phases(t) {
    var m, g;
    const e = this.config.phases;
    if (!e.length) return u;
    const s = this._busiest(t), i = this.config.settings.fuse_a, n = i || Math.max(1, ...e.map((h) => Math.abs(t.phases[h.id].a ?? 0))), r = ((m = this.model) == null ? void 0 : m.totals.day.phases) ?? {}, o = ((g = this.model) == null ? void 0 : g.totals.month.phases) ?? {}, l = (h) => e.reduce((p, x) => p + (h(x.id) ?? 0), 0), c = e.some((h) => h.power_entity || h.energy_entity);
    return d`<section class="card pad" aria-label=${a("phase.title")}>
      <h2>${a("phase.title")}</h2>
      ${s ? d`<div class="strong">${i ? a("phase.busiest", { name: s.name, pct: `${A(s.share * 100)}%`, a: A(i) }) : a("phase.busiest_plain", { name: s.name })}</div>` : u}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:34%">${a("phase.current")}</th><th scope="col">${a("phase.now")}</th><th scope="col">${a("phase.voltage")}</th>
          ${c ? d`<th scope="col">${a("phase.day")}</th><th scope="col">${a("phase.month")}</th>` : u}</tr></thead>
        <tbody>${e.map((h) => {
      const p = t.phases[h.id];
      return d`<tr><th scope="row">${h.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, Math.abs(p.a ?? 0) / n * 100)}%"></i></div><span>${A(p.a, 1)} A</span></div></td>
            <td>${A(p.w)}</td><td>${A(p.v)}</td>
            ${c ? d`<td>${A(r[h.id], Qt(r[h.id] ?? 0))}</td><td>${A(o[h.id], 1)}</td>` : u}</tr>`;
    })}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td></td><td>${A(l((h) => t.phases[h].w))}</td><td></td>
          ${c ? d`<td>${A(l((h) => r[h]), 2)}</td><td>${A(l((h) => o[h]), 1)}</td>` : u}</tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices(t) {
    const e = this.config;
    if (!e.devices.length) return u;
    const s = this.model, i = this._devRange, n = (s == null ? void 0 : s.money.month.perKwh) ?? null, r = this._of("grid").length > 0, o = (f, P, L, Z, be, He, je = "") => ({
      id: f,
      name: P,
      icon: L,
      w: Z,
      day: be,
      month: He,
      behind: je,
      at: (i === "now" ? Z : i === "day" ? be : He) ?? 0
    }), l = e.devices.map((f) => {
      var P;
      return o(
        f.id,
        f.name,
        ke(f),
        t.devices[f.id],
        (s == null ? void 0 : s.totals.day.devices[f.id]) ?? null,
        (s == null ? void 0 : s.totals.month.devices[f.id]) ?? null,
        f.parent_id ? a("dev.behind", { name: ((P = e.devices.find((L) => L.id === f.parent_id)) == null ? void 0 : P.name) ?? "" }) : ""
      );
    }).sort((f, P) => P.at - f.at);
    r && l.push(o(Bt, a("dev.unmeasured"), "mdi:help-circle-outline", t.unmeasured, (s == null ? void 0 : s.totals.day.unmeasured) ?? null, (s == null ? void 0 : s.totals.month.unmeasured) ?? null));
    const c = { w: t.house, day: (s == null ? void 0 : s.totals.day.house) ?? null, month: (s == null ? void 0 : s.totals.month.house) ?? null }, m = (i === "now" ? c.w : c[i]) ?? 0, g = Math.max(1e-4, ...l.map((f) => f.at)), h = l.find((f) => f.id === this._picked) ?? null, p = s == null ? void 0 : s.ranges[i], x = (f) => i === "now" ? f.map((P) => P === null ? null : P * 12) : f, y = p && h ? h.id === Bt ? p.unmeasured : p.devices[h.id] : null, M = p && y ? p.house.map((f, P) => f === null ? null : Math.max(0, f - (y[P] ?? 0))) : null, k = !!y && !y.some((f) => (f ?? 0) > 5e-4), w = i === "month" ? this._other : null, E = (f) => w ? f === null ? w.house : f === Bt ? w.unmeasured : w.devices[f] : void 0, S = (f, P) => {
      if (!w) return u;
      const L = this._ratio(P, E(f)), Z = E(f) ? xt(E(f), s.today) : null;
      return d`<td class="versus" title=${Z === null ? "" : `${this._name(w.key)}: ${$e(Z)}`}>${L === null ? "–" : Cs(L)}</td>`;
    }, j = (f) => f === i ? "sel" : "";
    return d`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        <div class="pickers">${i === "month" ? this._monthSelect() : u}<em-segmented .options=${ut()} .value=${i} @value-changed=${(f) => this._setRange("_devRange", f.detail.value)}></em-segmented></div></div>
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
              ${n !== null ? d`<th scope="col">${a("dev.cost", { c: lt() })}</th>` : u}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${l.map((f) => d`<tr class=${(h == null ? void 0 : h.id) === f.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(h == null ? void 0 : h.id) === f.id ? "true" : "false"} @click=${() => this._picked = this._picked === f.id ? null : f.id}>
                <span class="disc ${(f.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${f.icon}></ha-icon></span><span>${f.name}${f.behind ? d`<small>${f.behind}</small>` : u}</span></button></th>
              <td class=${j("now")}>${A(f.w)}</td><td class=${j("day")}>${A(f.day, 2)}</td><td class=${j("month")}>${A(f.month, 1)}</td>${S(f.id, f.month)}
              ${n !== null ? d`<td class=${j("month")}>${A(f.month === null ? null : f.month * n, 2)}</td>` : u}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${f.at / g * 100}%"></i></div><span>${m > 0 ? `${A(f.at / m * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${A(c.w)}</td><td>${A(c.day, 2)}</td><td>${A(c.month, 1)}</td>${S(null, c.month)}
              ${n !== null ? d`<td>${A(c.month === null ? null : c.month * n, 2)}</td>` : u}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  _costs() {
    var e;
    const t = this.model;
    return t ? $s(t, this.config) ? d`<em-costs .config=${this.config} .model=${t} .live=${this.live} .other=${this._other} .months=${this._choices} .initial=${this.config.settings.default_range}
      @value-changed=${this._wantMonth}></em-costs>` : (e = this.hass.user) != null && e.is_admin && this.config.sources.some((s) => s.kind !== "solar") ? d`<section class="card pad"><h2>${a("cost.title")}</h2><div class="muted">${a("cost.empty")}</div></section>` : u : u;
  }
  /** The appliances you want to hear about, and what each one is waiting for. */
  _tips() {
    var s;
    const t = ((s = this.live) == null ? void 0 : s.advice) ?? {}, e = this.config.devices.filter((i) => t[i.id]);
    return e.length ? d`<section class="card pad"><h2>${a("tip.title")}</h2><div class="tips">${e.map((i) => {
      const n = t[i.id], r = n.state.startsWith("good"), o = n.need_w * (this.config.settings.advice_solar_pct ?? 80) / 100;
      return d`<div class="tip"><span class="disc ${r ? "go" : n.state === "running" ? "on" : ""}"><ha-icon .icon=${ke(i)}></ha-icon></span>
        <div><div class="strong">${i.name}</div><div class=${r ? "strong" : "muted"}>${a(`tip.${n.state}`, { free: Y(n.surplus_w ?? 0), need: Y(o) })}</div></div></div>`;
    })}</div></section>` : u;
  }
  render() {
    const t = Ni(this.config, this.hass.states, this.model), e = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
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
    return e ? [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((i) => Object.entries(i).filter(([n, r]) => n.endsWith("_entity") && r).map(([, n]) => n)).some((i) => e.states[i] !== this.hass.states[i]) : !0;
  }
};
ne.styles = [
  G,
  he,
  Ws,
  I`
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
fe([
  v({ attribute: !1 })
], ne.prototype, "hass", 2);
fe([
  v({ attribute: !1 })
], ne.prototype, "config", 2);
fe([
  v({ attribute: !1 })
], ne.prototype, "live", 2);
fe([
  v({ attribute: !1 })
], ne.prototype, "model", 2);
fe([
  z()
], ne.prototype, "_useRange", 2);
fe([
  z()
], ne.prototype, "_devRange", 2);
fe([
  z()
], ne.prototype, "_picked", 2);
fe([
  z()
], ne.prototype, "_month", 2);
ne = fe([
  q("em-overview")
], ne);
var en = Object.defineProperty, tn = Object.getOwnPropertyDescriptor, ue = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? tn(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && en(e, s, n), n;
};
let sn = 0;
const bt = 40;
let te = class extends R {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++sn}`;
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
    const s = Math.min(e.length, bt) - 1;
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
        ${s.slice(0, bt).map((i, n) => d`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${e(i)}</div></div>`)}
        ${s.length > bt ? d`<div class="foot">${a("pick.more", { n: s.length - bt })}</div>` : u}
        ${s.length ? u : d`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? d`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : u}
      </div>` : u}
      ${this.helper ? d`<div class="help">${this.helper}</div>` : u}`;
  }
};
te.styles = [
  G,
  he,
  I`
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
  v({ attribute: !1 })
], te.prototype, "hass", 2);
ue([
  v()
], te.prototype, "label", 2);
ue([
  v()
], te.prototype, "helper", 2);
ue([
  v({ attribute: !1 })
], te.prototype, "value", 2);
ue([
  v({ attribute: !1 })
], te.prototype, "units", 2);
ue([
  z()
], te.prototype, "_open", 2);
ue([
  z()
], te.prototype, "_query", 2);
ue([
  z()
], te.prototype, "_index", 2);
ue([
  z()
], te.prototype, "_all", 2);
te = ue([
  q("em-entity-picker")
], te);
var nn = Object.defineProperty, on = Object.getOwnPropertyDescriptor, Ot = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? on(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && nn(e, s, n), n;
};
let Xe = class extends R {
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
Xe.styles = [
  G,
  I`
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
Ot([
  v({ type: Boolean, reflect: !0 })
], Xe.prototype, "checked", 2);
Ot([
  v({ type: Boolean, reflect: !0 })
], Xe.prototype, "disabled", 2);
Ot([
  v()
], Xe.prototype, "label", 2);
Xe = Ot([
  q("em-toggle")
], Xe);
var rn = Object.defineProperty, an = Object.getOwnPropertyDescriptor, Dt = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? an(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && rn(e, s, n), n;
};
let et = class extends R {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(t, e) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: t, value: e } }));
  }
  _field(t) {
    if (t.show === !1) return u;
    const e = this.data[t.key], s = t.helper ? d`<span class="help">${t.helper}</span>` : u, i = (n) => n.target.value;
    switch (t.kind) {
      case "entity":
        return d`<em-entity-picker .hass=${this.hass} .label=${t.label} .helper=${t.helper ?? ""} .units=${t.units ?? []} .value=${e ?? null} @value-changed=${(n) => this._emit(t.key, n.detail.value)}></em-entity-picker>`;
      case "bool":
        return d`<div class="bool"><span>${t.label}${s}</span><em-toggle .label=${t.label} .checked=${!!e} @change=${(n) => this._emit(t.key, n.detail.checked)}></em-toggle></div>`;
      case "select":
        return d`<label>${t.label}<span class="in"><select @change=${(n) => this._emit(t.key, i(n) || null)}>
          ${t.options.map((n) => d`<option value=${n.value} .selected=${(e ?? "") === n.value}>${n.label}</option>`)}</select></span>${s}</label>`;
      case "number":
        return d`<label>${t.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${t.step ?? "any"} .value=${e ?? ""}
          @input=${(n) => {
          const r = i(n);
          this._emit(t.key, r === "" || Number.isNaN(Number(r)) ? null : Number(r));
        }} />${t.unit ? d`<span class="unit">${t.unit}</span>` : u}</span>${s}</label>`;
      case "icon":
        return d`<div class="field">${t.label}<div class="icons">${t.icons.map((n) => d`<button type="button" title=${n} aria-label=${n.replace("mdi:", "")} aria-pressed=${n === e ? "true" : "false"} @click=${() => this._emit(t.key, n)}><ha-icon .icon=${n}></ha-icon></button>`)}</div></div>`;
      case "time":
        return d`<label>${t.label}<span class="in"><input type="time" .value=${e ?? ""} @change=${(n) => {
          i(n) && this._emit(t.key, i(n));
        }} /></span>${s}</label>`;
      case "note":
        return d`<div class="field">${t.label}</div>`;
      default:
        return d`<label>${t.label}<span class="in"><input type="text" .value=${e ?? ""} @input=${(n) => this._emit(t.key, i(n))} /></span>${s}</label>`;
    }
  }
  render() {
    return this.fields.map((t) => this._field(t));
  }
};
et.styles = [
  G,
  he,
  I`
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
Dt([
  v({ attribute: !1 })
], et.prototype, "hass", 2);
Dt([
  v({ attribute: !1 })
], et.prototype, "fields", 2);
Dt([
  v({ attribute: !1 })
], et.prototype, "data", 2);
et = Dt([
  q("em-form")
], et);
var ln = Object.defineProperty, cn = Object.getOwnPropertyDescriptor, Le = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? cn(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && ln(e, s, n), n;
};
let ve = class extends R {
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
ve.styles = [
  G,
  I`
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
Le([
  v()
], ve.prototype, "icon", 2);
Le([
  v()
], ve.prototype, "heading", 2);
Le([
  v()
], ve.prototype, "secondary", 2);
Le([
  v()
], ve.prototype, "value", 2);
Le([
  v({ type: Boolean })
], ve.prototype, "clickable", 2);
Le([
  v({ reflect: !0 })
], ve.prototype, "variant", 2);
ve = Le([
  q("em-list-row")
], ve);
var dn = Object.defineProperty, hn = Object.getOwnPropertyDescriptor, st = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? hn(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && dn(e, s, n), n;
};
let Ae = class extends R {
  constructor() {
    super(...arguments), this._error = "", this._tested = "", this._queue = Promise.resolve(), this._toggle = (t, e, s) => s ? [...t.filter((i) => i !== e), e] : t.filter((i) => i !== e);
  }
  async connectedCallback() {
    super.connectedCallback();
    try {
      this._me = await _s(this.hass);
    } catch (t) {
      this._error = (t == null ? void 0 : t.message) ?? String(t);
    }
  }
  /** Show it at once and save one change after the other. */
  _save(t) {
    this._me = { ...this._me, ...t }, this._error = this._tested = "", this.dispatchEvent(new CustomEvent("saving")), this._queue = this._queue.then(async () => {
      try {
        await yi(this.hass, t), this.dispatchEvent(new CustomEvent("saved"));
      } catch (e) {
        this._error = (e == null ? void 0 : e.message) ?? String(e), this.dispatchEvent(new CustomEvent("failed")), this._me = await _s(this.hass).catch(() => this._me);
      }
    });
  }
  _enable(t) {
    const e = this._me, s = e.targets.filter((i) => i.mine).map((i) => i.service);
    this._save(t && !e.services.length && s.length ? { enabled: t, services: s } : { enabled: t });
  }
  async _test() {
    this._tested = "", await this._queue;
    try {
      const { sent: t } = await bi(this.hass);
      this._tested = a(t ? "me.test_ok" : "me.test_none");
    } catch (t) {
      this._tested = (t == null ? void 0 : t.message) ?? String(t);
    }
  }
  render() {
    var o;
    const t = this._me, e = this._error ? d`<div class="err" role="alert">${this._error}</div>` : u;
    if (!t) return e;
    const s = this.config.devices.filter((l) => l.advice), i = (o = this.hass.user) == null ? void 0 : o.is_admin, n = t.services.filter((l) => !t.targets.some((c) => c.service === l)).map((l) => ({ service: l, name: l.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " "), mine: !1 })), r = [...t.targets, ...n];
    return d`<section class="card pad">
      <div class="main"><h2>${a("me.title")}</h2><em-toggle .label=${a("me.title")} .checked=${t.enabled} @change=${(l) => this._enable(l.detail.checked)}></em-toggle></div>
      <p class="text">${a("me.text")}</p>
      ${e}
      ${s.length ? u : d`<div class="warn">${a(i ? "me.no_appliances_admin" : "me.no_appliances")}</div>`}
      ${t.enabled ? d`
        ${s.length ? d`<h3>${a("me.appliances")}</h3><div class="rows">${s.map((l) => d`<em-list-row .icon=${ke(l)} .heading=${l.name}>
          <em-toggle .label=${l.name} .checked=${!t.muted.includes(l.id)} @change=${(c) => this._save({ muted: this._toggle(t.muted, l.id, !c.detail.checked) })}></em-toggle></em-list-row>`)}</div>` : u}
        <h3>${a("me.phones")}</h3>
        ${r.length ? d`<div class="rows">${r.map((l) => d`<em-list-row .icon=${l.service.includes("mobile_app_") ? "mdi:cellphone" : "mdi:bell-outline"} .heading=${l.name} .secondary=${l.mine ? a("me.mine") : ""}>
          <em-toggle .label=${l.name} .checked=${t.services.includes(l.service)} @change=${(c) => this._save({ services: this._toggle(t.services, l.service, c.detail.checked) })}></em-toggle></em-list-row>`)}</div>
          ${t.services.length ? u : d`<div class="warn">${a("me.pick_phone")}</div>`}` : d`<div class="warn">${a("me.no_phone")}</div>`}
        <em-form class="hours" .hass=${this.hass} .data=${t} .fields=${[
      { key: "from", kind: "time", label: a("me.from") },
      { key: "until", kind: "time", label: a("me.until") }
    ]} @value-changed=${(l) => this._save({ [l.detail.key]: l.detail.value })}></em-form>
        <div><button class="outline" ?disabled=${!t.services.length} @click=${this._test}><ha-icon icon="mdi:bell-ring-outline"></ha-icon>${a("me.test")}</button></div>
        ${this._tested ? d`<div class="muted" role="status" style="font-size:14px">${this._tested}</div>` : u}` : u}
    </section>`;
  }
};
Ae.styles = [
  G,
  he,
  I`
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
st([
  v({ attribute: !1 })
], Ae.prototype, "hass", 2);
st([
  v({ attribute: !1 })
], Ae.prototype, "config", 2);
st([
  z()
], Ae.prototype, "_me", 2);
st([
  z()
], Ae.prototype, "_error", 2);
st([
  z()
], Ae.prototype, "_tested", 2);
Ae = st([
  q("em-notifications")
], Ae);
const ws = (t) => new Set(t.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function Et(t, e) {
  var r, o;
  const s = (o = (r = t.entities) == null ? void 0 : r[e]) == null ? void 0 : o.device_id;
  if (!s) return null;
  const i = ws(e), n = Object.values(t.states).filter((l) => {
    var c, m;
    return l.entity_id !== e && ((m = (c = t.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : m.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = ws(l.entity_id), m = [...c].filter((g) => i.has(g)).length;
    return { id: l.entity_id, score: m - (c.size - m) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const qt = (t, e) => {
  var s;
  return String(((s = t.states[e]) == null ? void 0 : s.attributes.friendly_name) ?? e);
}, St = (t) => t.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || t;
function pn(t, e, s, i) {
  var m, g, h;
  const n = /* @__PURE__ */ new Set();
  for (const p of s.sources) for (const x of [p.energy_entity, p.export_energy_entity]) x && n.add(x);
  for (const p of s.devices) p.energy_entity && n.add(p.energy_entity);
  const r = [], o = (p) => ({ price: (p == null ? void 0 : p.number_energy_price) ?? null, price_entity: (p == null ? void 0 : p.entity_energy_price) ?? null }), l = (p) => {
    const x = p.energy_entity ?? p.export_energy_entity;
    x && !n.has(x) && (n.add(x), r.push(p));
  };
  for (const p of (t == null ? void 0 : t.energy_sources) ?? [])
    if (p.type === "grid") {
      const x = p.flow_from ?? (p.stat_energy_from ? [p] : []), y = p.flow_to ?? (p.stat_energy_to ? [{ stat_energy_to: p.stat_energy_to, number_energy_price: p.number_energy_price_export, entity_energy_price: p.entity_energy_price_export }] : []), M = ((m = p.power) == null ? void 0 : m[0]) ?? p, k = M.power_config ?? {}, w = k.stat_rate_from ? { power_entity: k.stat_rate_from, export_power_entity: k.stat_rate_to } : k.stat_rate_inverted ? { power_entity: k.stat_rate_inverted, power_inverted: !0 } : { power_entity: k.stat_rate ?? M.stat_rate ?? null }, E = Math.max(x.length, y.length);
      for (let S = 0; S < E; S++) {
        const j = ((g = x[S]) == null ? void 0 : g.stat_energy_from) ?? null, f = ((h = y[S]) == null ? void 0 : h.stat_energy_to) ?? null, P = o(y[S]), L = S === 0 ? w.power_entity ? w : { power_entity: j && E === 1 ? Et(e, j) : null } : {};
        l({
          kind: "grid",
          name: E > 1 && j ? St(qt(e, j)) : i("grid"),
          energy_entity: j,
          export_energy_entity: f && !n.has(f) ? f : null,
          ...o(x[S]),
          export_price: P.price,
          export_price_entity: P.price_entity,
          ...L
        });
      }
    } else if (["solar", "gas", "water"].includes(p.type) && p.stat_energy_from) {
      const x = t.energy_sources.filter((y) => y.type === p.type).length > 1;
      l({
        kind: p.type,
        name: x ? St(qt(e, p.stat_energy_from)) : i(p.type),
        energy_entity: p.stat_energy_from,
        power_entity: p.stat_rate ?? (p.type === "solar" ? Et(e, p.stat_energy_from) : null),
        ...p.type === "solar" ? {} : o(p)
      });
    }
  const c = [];
  for (const p of (t == null ? void 0 : t.device_consumption) ?? []) {
    if (!p.stat_consumption || n.has(p.stat_consumption)) continue;
    n.add(p.stat_consumption);
    const x = p.name || St(qt(e, p.stat_consumption));
    c.push({ name: x, icon: Ct(x), energy_entity: p.stat_consumption, power_entity: p.stat_rate ?? Et(e, p.stat_consumption) });
  }
  return { sources: r, devices: c };
}
function un(t, e) {
  const s = new Map(e.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (t == null ? void 0 : t.device_consumption) ?? []) {
    const r = s.get(n.stat_consumption), o = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    r && o && !r.parent_id && i.push({ ...r, parent_id: o.id });
  }
  return i;
}
var mn = Object.defineProperty, gn = Object.getOwnPropertyDescriptor, _e = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? gn(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && mn(e, s, n), n;
};
let oe = class extends R {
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
oe.styles = [
  G,
  he,
  I`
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
_e([
  v()
], oe.prototype, "heading", 2);
_e([
  v()
], oe.prototype, "saveLabel", 2);
_e([
  v({ type: Boolean })
], oe.prototype, "busy", 2);
_e([
  v({ type: Boolean })
], oe.prototype, "canSave", 2);
_e([
  v({ type: Boolean })
], oe.prototype, "removable", 2);
_e([
  v()
], oe.prototype, "error", 2);
_e([
  z()
], oe.prototype, "_sure", 2);
_e([
  zs("dialog")
], oe.prototype, "_dialog", 2);
oe = _e([
  q("em-dialog")
], oe);
var vn = Object.defineProperty, fn = Object.getOwnPropertyDescriptor, ye = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? fn(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && vn(e, s, n), n;
};
const At = ["W", "kW", "MW", "mW"], Ls = ["kWh", "Wh", "MWh", "GJ", "MJ"], _n = ["m³", "L", "ft³", "CCF", "gal", ...Ls], yn = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...At];
let re = class extends R {
  constructor() {
    super(...arguments), this.noStats = [], this._edit = null, this._busy = !1, this._error = "", this._import = null, this._fromSolarMind = (t) => {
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
    const { collection: t, data: e } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (g, h, p) => ({ key: g, kind: "entity", label: h, helper: p, units: Ls }), n = (g, h, p) => ({ key: g, kind: "entity", label: h, helper: p, units: At });
    if (t === "devices") {
      const g = this.config.devices.filter((h) => h.id !== e.id && h.parent_id !== e.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: e.icon && !Ft.includes(e.icon) ? [e.icon, ...Ft] : Ft },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: g.length > 0, options: [{ value: "", label: a("f.none") }, ...g.map((h) => ({ value: h.id, label: h.name }))] },
        { key: "advice", kind: "bool", label: a("f.advice"), helper: a("f.advice.help"), show: !!e.power_entity },
        { key: "advice_power_w", kind: "number", label: a("f.advice_power_w"), helper: a("f.advice_power_w.help"), unit: "W", step: 50, show: !!e.power_entity && e.advice },
        { key: "advice_every_days", kind: "number", label: a("f.advice_every_days"), helper: a("f.advice_every_days.help"), step: 1, show: !!e.power_entity && e.advice }
      ];
    }
    if (t === "phases")
      return [
        s,
        n("power_entity", a("f.power_entity")),
        { key: "current_entity", kind: "entity", label: a("f.current_entity"), units: ["A", "mA"] },
        { key: "voltage_entity", kind: "entity", label: a("f.voltage_entity"), units: ["V", "mV", "kV"] },
        i("energy_entity", a("f.energy_entity"), a("f.energy_or_power"))
      ];
    const r = e.kind, o = r === "grid", l = o || r === "solar", c = (g, h) => ({ key: g, kind: "number", label: h, unit: lt(), show: !(g === "price" && r === "solar") && (g === "price" || o) }), m = (g, h, p) => ({ key: g, kind: "entity", label: h, helper: p, units: this._priceUnits(), show: !(g === "price_entity" && r === "solar") && (g === "price_entity" || o) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((g) => ({ value: g, label: a(`kind.${g}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), o ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: yn },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: o && !!e.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: o },
      l ? i("energy_entity", a(o ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: _n },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: o },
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
    const { collection: s, data: i } = this._edit, n = { ...i, [t]: e };
    if (e && (t === "power_entity" || t === "energy_entity") && s !== "phases") {
      const o = (r = this.hass.states[e]) == null ? void 0 : r.attributes.friendly_name;
      !n.name && o && (n.name = St(o)), t === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = Et(this.hass, e));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === Ct(i.name)) && (n.icon = Ct(n.name)), this._edit = { collection: s, data: n };
  }
  get _canSave() {
    var i;
    const { collection: t, data: e } = this._edit;
    return Object.entries(e).some(([n, r]) => n.endsWith("_entity") && !n.includes("price") && r) && (t === "sources" || !!((i = e.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: t, data: e } = this._edit, s = { ...e };
    t === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(Ve(this.hass, t, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: t, data: e } = this._edit;
    await this._run(vi(this.hass, t, e.id)) && (this._edit = null);
  }
  _move(t, e, s) {
    const i = this.config[t].map((n) => n.id);
    [i[e], i[e + s]] = [i[e + s], i[e]], this._run(fi(this.hass, t, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let t = null;
    try {
      t = await wi(this.hass);
    } catch {
    }
    this._import = { prefs: t, found: pn(t, this.hass, this.config, (e) => a(`kind.${e}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: t, found: e, off: s } = this._import, i = e.sources.filter((r, o) => !s.has(`s${o}`)), n = e.devices.filter((r, o) => !s.has(`d${o}`));
    if (!(i.length && !await this._run(Ve(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(Ve(this.hass, "devices", n))) return;
        const r = un(t, this.config.devices);
        if (r.length && !await this._run(Ve(this.hass, "devices", r))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: t, off: e, prefs: s } = this._import, i = t.sources.length + t.devices.length, n = (o) => {
      const l = new Set(e);
      l.delete(o) || l.add(o), this._import = { ...this._import, off: l };
    }, r = (o, l, c) => d`<label class="pick"><input type="checkbox" .checked=${!e.has(o)} @change=${() => n(o)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? u : d`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return d`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > e.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${t.sources.length ? d`<h3>${a("set.sources")}</h3>${t.sources.map((o, l) => r(`s${l}`, kt[o.kind], o))}` : u}
      ${t.devices.length ? d`<h3>${a("set.devices")}</h3>${t.devices.map((o, l) => r(`d${l}`, ke(o), o))}` : u}
    </em-dialog>`;
  }
  // ---- lists ----
  _summary(t) {
    const e = Object.entries(t).filter(([l, c]) => l.endsWith("_entity") && c).map(([, l]) => l);
    if (!e.length) return { text: a("set.unlinked"), warn: !0 };
    const s = [t.energy_entity, "export_energy_entity" in t ? t.export_energy_entity : null], i = e.find((l) => !this.hass.states[l] && !l.includes(":"));
    if (i) return { text: a("set.missing", { id: i }), warn: !0 };
    const n = this.noStats.find((l) => s.includes(l) || !t.energy_entity && l === t.power_entity);
    if (n) return { text: a("set.no_stats", { id: n }), warn: !0 };
    const r = t.power_entity ?? ("current_entity" in t ? t.current_entity : null) ?? t.energy_entity ?? e[0], o = this.hass.states[r];
    return { text: o ? `${o.attributes.friendly_name ?? r}: ${o.state} ${o.attributes.unit_of_measurement ?? ""}` : r, warn: !1 };
  }
  _list(t, e, s) {
    const i = this.config[t];
    return d`<section class="card pad">
      <h2>${a(`set.${t}`)}</h2>
      <p class="text">${a(`set.${t}_text`)}</p>
      ${i.length ? d`<div class="rows">${i.map((n, r) => {
      var c;
      const o = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((m) => m.id === n.parent_id)) == null ? void 0 : c.name : null;
      return d`<em-list-row .icon=${e(n)} .heading=${n.name} .secondary=${l ? `${o.text} (${a("dev.behind", { name: l })})` : o.text} .variant=${o.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: t, data: { ...n } };
      }}>
          <span class="move" @click=${(m) => m.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${r === 0 || this._busy} @click=${() => this._move(t, r, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${r === i.length - 1 || this._busy} @click=${() => this._move(t, r, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : u}
      <div><button class="outline" @click=${() => this.add(t)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  // ---- prices ----
  /** What a meter costs per kWh or m³, in words. */
  _priceText(t) {
    var o;
    const e = (l, c) => {
      var g;
      if (!c) return l;
      const m = Qe(this.hass.states, c);
      return m === null ? null : m * Ns((g = this.hass.states[c]) == null ? void 0 : g.attributes.unit_of_measurement);
    };
    if (t.price === null && !t.price_entity) return { text: a("set.no_price"), warn: !1 };
    const s = e(t.price, t.price_entity);
    if (s === null) return { text: a("set.price_waiting"), warn: !0 };
    const i = t.kind !== "grid" && !/Wh$/.test(((o = this.hass.states[t.energy_entity ?? ""]) == null ? void 0 : o.attributes.unit_of_measurement) ?? ""), n = t.kind === "grid" ? e(t.export_price, t.export_price_entity) : null, r = a(t.price_entity ? "set.price_sensor" : "set.price_from", { v: ys(s), unit: i ? "m³" : "kWh" });
    return { text: n === null ? r : `${r}; ${a("set.price_export", { v: ys(n) })}`, warn: !1 };
  }
  _prices() {
    const t = this.config.sources.filter((i) => i.kind !== "solar"), e = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") }, s = e.price_entity ? t.filter((i) => i.kind === "grid" && i.price_entity !== e.price_entity) : [];
    return d`<section class="card pad">
        <h2>${a("set.prices")}</h2>
        <p class="text">${a("set.prices_text")}</p>
        ${t.length ? d`<div class="rows">${t.map((i) => {
      const n = this._priceText(i);
      return d`<em-list-row .icon=${i.icon || kt[i.kind]} .heading=${i.name} .secondary=${n.text} .variant=${n.warn ? "warn" : ""} clickable
            @row-click=${() => {
        this._error = "", this._edit = { collection: "sources", data: { ...i } };
      }}></em-list-row>`;
    })}</div>` : u}
        ${s.length ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(Ve(this.hass, "sources", s.map((i) => ({ id: i.id, ...e }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.solarmind")}</button></div>` : u}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
      { key: "capacity_price_kw_year", kind: "number", label: a("f.capacity"), helper: a("f.capacity.help"), unit: lt(), step: 0.01 }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  // ---- smart notifications ----
  _advice() {
    const t = this.config.settings, e = this.config.devices.filter((i) => i.power_entity && (i.advice || /dishwasher|washing-machine|tumble-dryer/.test(ke(i)))), s = this._fromSolarMind("surplus");
    return d`<section class="card pad">
        <h2>${a("set.advice")}</h2>
        <p class="text">${a("set.advice_text")}</p>
        ${e.length ? d`<div class="rows">${e.map((i) => d`<em-list-row .icon=${ke(i)} .heading=${i.name} clickable
            .secondary=${i.advice ? a("set.advice_on", { w: Y((i.advice_power_w ?? 2e3) * (t.advice_solar_pct ?? 80) / 100) }) : a("set.advice_off")}
            @row-click=${() => {
      this._error = "", this._edit = { collection: "devices", data: { ...i } };
    }}>
            <em-toggle .label="${a("set.advice")}: ${i.name}" .checked=${i.advice} .disabled=${this._busy} @click=${(n) => n.stopPropagation()}
              @change=${(n) => this._run(Ve(this.hass, "devices", [{ id: i.id, advice: n.detail.checked }]))}></em-toggle></em-list-row>`)}</div>` : d`<div class="muted" style="font-size:14px">${a("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${t} .fields=${[
      { key: "surplus_entity", kind: "entity", label: a("f.surplus"), helper: a("f.surplus.help"), units: At }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
        ${s && t.surplus_entity !== s ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", s)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.surplus_solarmind")}</button></div>` : u}
        <em-form .hass=${this.hass} .data=${t} .fields=${[
      { key: "advice_solar_pct", kind: "number", label: a("f.advice_solar_pct"), unit: "%", step: 5 },
      { key: "advice_price", kind: "number", label: a("f.advice_price"), helper: a("f.advice_price.help"), unit: lt(), step: 0.01 },
      { key: "advice_peak", kind: "bool", label: a("f.advice_peak") }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  _general() {
    const t = this.config.settings;
    return d`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...t, _min: t.peak_min_w / 1e3 }} .fields=${[
      { key: "default_range", kind: "select", label: a("f.default_range"), helper: a("f.default_range.help"), options: ut() },
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: At },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(e) => this._setting(e.detail.key, e.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var r;
    const t = ((r = this.live) == null ? void 0 : r.month) ?? this.config.live.month, [e, s] = t.split("-").map(Number), i = Array.from({ length: 11 }, (o, l) => new Date(Date.UTC(e, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), n = (this.live ?? this.config.live).months;
    return d`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((o) => d`<label>${(/* @__PURE__ */ new Date(`${o}-15T12:00:00Z`)).toLocaleDateString(zt(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[o] ? String(n[o].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(_i(this.hass, o, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(t, e) {
    Object.assign(this._pending, t === "_min" ? { peak_min_w: Math.round((e ?? 0) * 1e3) } : { [t]: e }), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      const s = this._pending;
      this._pending = {}, this._run(gi(this.hass, s));
    }, 600);
  }
  render() {
    const t = this._edit, e = t && !t.data.id, s = (t == null ? void 0 : t.collection) === "sources" ? "source" : (t == null ? void 0 : t.collection) === "phases" ? "phase" : "device";
    return d`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || kt[i.kind], a("set.add_source"))}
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
      ${t ? d`<em-dialog .heading=${e ? a(`set.new_${s}`) : t.data.name || a("set.edit")} .saveLabel=${e ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!e}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${t.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : u}
      ${this._import ? this._importDialog() : u}`;
  }
};
re.styles = [
  G,
  he,
  I`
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
ye([
  v({ attribute: !1 })
], re.prototype, "hass", 2);
ye([
  v({ attribute: !1 })
], re.prototype, "config", 2);
ye([
  v({ attribute: !1 })
], re.prototype, "live", 2);
ye([
  v({ attribute: !1 })
], re.prototype, "noStats", 2);
ye([
  z()
], re.prototype, "_edit", 2);
ye([
  z()
], re.prototype, "_busy", 2);
ye([
  z()
], re.prototype, "_error", 2);
ye([
  z()
], re.prototype, "_import", 2);
re = ye([
  q("em-settings")
], re);
var bn = Object.defineProperty, $n = Object.getOwnPropertyDescriptor, se = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? $n(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && bn(e, s, n), n;
};
const wn = 6e4;
let J = class extends R {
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
    this._started = !0, Si(this.hass.language), xi(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, wn);
    try {
      this._setConfig(await mi(this.hass));
      const t = await $i(this.hass, (e) => this._live = e);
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
    var o;
    if (!this._wantHistory) return Promise.resolve({});
    const { from: i, to: n } = zi(e, s), r = `${i} ${t.join()}`;
    if (((o = this._history) == null ? void 0 : o.key) !== r) {
      const l = ft(this.hass, t, new Date(i), "day", new Date(n)).catch(() => (this._history = void 0, {}));
      this._history = { key: r, stats: l };
    }
    return this._history.stats;
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const t = this._config;
    if (!t) return;
    const e = ++this._load, s = Mi(t), i = this.hass.config.time_zone, n = Date.now(), r = ji(n, i);
    try {
      const [o, l, c, m] = await Promise.all([
        ft(this.hass, s, new Date(r.fine), "5minute"),
        ft(this.hass, s, new Date(r.hourly), "hour"),
        ft(this.hass, s, new Date(r.daily), "day"),
        this._earlier(s, n, i)
      ]);
      if (e !== this._load) return;
      const g = Object.fromEntries(s.map((p) => [p, [...m[p] ?? [], ...c[p] ?? []]])), h = new Date(n).toLocaleDateString(zt(), { month: "long", timeZone: i });
      this._model = Oi(
        t,
        { fine: o, hourly: l, daily: g },
        n,
        i,
        h,
        (p) => Qe(this.hass.states, p),
        (p) => {
          var x;
          return Ns((x = this.hass.states[p]) == null ? void 0 : x.attributes.unit_of_measurement);
        }
      ), this._noStats = s.filter((p) => !o[p] && !l[p] && !c[p]), this._statsError = "";
    } catch (o) {
      e === this._load && (this._statsError = (o == null ? void 0 : o.message) ?? String(o));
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
    var i, n;
    const t = this._config, e = (n = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : n.is_admin, s = t && !t.sources.length && !t.devices.length && !t.phases.length;
    return d`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? d`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : u}
        <h1>EnergyMind</h1>
        ${this._save ? d`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>${a(`save.${this._save}`)}</span>` : u}
      </div>
      ${d`<nav>${["overview", "notifications", ...e ? ["settings"] : []].map((r) => d`<button aria-current=${this._tab === r ? "page" : "false"} @click=${() => this._tab = r}>${a(`tab.${r}`)}</button>`)}</nav>`}</div>
      <main>
        ${t && t.version !== "0.5.0" ? d`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : u}
        ${this._error || this._statsError ? d`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : u}
        ${t ? this._tab === "settings" && e ? d`<em-settings .hass=${this.hass} .config=${t} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(r) => {
      this._flash("saved"), this._setConfig(r.detail);
    }}></em-settings>` : this._tab === "notifications" ? d`<em-notifications .hass=${this.hass} .config=${t}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${() => this._flash("saved")}></em-notifications>` : s ? this._empty() : d`<em-overview .hass=${this.hass} .config=${t} .live=${this._live} .model=${this._model} @month-view=${this._monthView}></em-overview>` : u}
      </main>`;
  }
};
J.styles = [
  G,
  he,
  I`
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
se([
  v({ attribute: !1 })
], J.prototype, "hass", 2);
se([
  v({ type: Boolean })
], J.prototype, "narrow", 2);
se([
  z()
], J.prototype, "_config", 2);
se([
  z()
], J.prototype, "_live", 2);
se([
  z()
], J.prototype, "_model", 2);
se([
  z()
], J.prototype, "_tab", 2);
se([
  z()
], J.prototype, "_save", 2);
se([
  z()
], J.prototype, "_error", 2);
se([
  z()
], J.prototype, "_statsError", 2);
se([
  z()
], J.prototype, "_noStats", 2);
se([
  zs("em-settings")
], J.prototype, "_settings", 2);
J = se([
  q("energymind-panel")
], J);
export {
  J as EnergyMindPanel
};
