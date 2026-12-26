/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Je = globalThis, At = Je.ShadowRoot && (Je.ShadyCSS === void 0 || Je.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, St = Symbol(), jt = /* @__PURE__ */ new WeakMap();
let Jt = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== St) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (At && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = jt.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && jt.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const gs = (t) => new Jt(typeof t == "string" ? t : t + "", void 0, St), R = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + t[r + 1], t[0]);
  return new Jt(s, t, St);
}, vs = (t, e) => {
  if (At) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), n = Je.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, t.appendChild(i);
  }
}, Dt = At ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return gs(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: fs, defineProperty: ys, getOwnPropertyDescriptor: _s, getOwnPropertyNames: bs, getOwnPropertySymbols: $s, getPrototypeOf: xs } = Object, de = globalThis, Nt = de.trustedTypes, ws = Nt ? Nt.emptyScript : "", ht = de.reactiveElementPolyfillSupport, Te = (t, e) => t, tt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ws : null;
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
} }, Mt = (t, e) => !fs(t, e), Tt = { attribute: !0, type: String, converter: tt, reflect: !1, useDefault: !1, hasChanged: Mt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), de.litPropertyMetadata ?? (de.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Se = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = Tt) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, s);
      n !== void 0 && ys(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: n, set: r } = _s(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? Tt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Te("elementProperties"))) return;
    const e = xs(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Te("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Te("properties"))) {
      const s = this.properties, i = [...bs(s), ...$s(s)];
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
      for (const n of i) s.unshift(Dt(n));
    } else e !== void 0 && s.push(Dt(e));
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
    return vs(e, this.constructor.elementStyles), e;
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
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : tt).toAttribute(s, i.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var r, o;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((r = l.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? l.converter : tt;
      this._$Em = n;
      const v = c.fromAttribute(s, l.type);
      this[n] = v ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? v, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, n = !1, r) {
    var o;
    if (e !== void 0) {
      const l = this.constructor;
      if (n === !1 && (r = this[e]), i ?? (i = l.getPropertyOptions(e)), !((i.hasChanged ?? Mt)(r, s) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(l._$Eu(e, i)))) return;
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
Se.elementStyles = [], Se.shadowRootOptions = { mode: "open" }, Se[Te("elementProperties")] = /* @__PURE__ */ new Map(), Se[Te("finalized")] = /* @__PURE__ */ new Map(), ht == null || ht({ ReactiveElement: Se }), (de.reactiveElementVersions ?? (de.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const We = globalThis, Wt = (t) => t, st = We.trustedTypes, Rt = st ? st.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Yt = "$lit$", ce = `lit$${Math.random().toFixed(9).slice(2)}$`, Qt = "?" + ce, ks = `<${Qt}>`, xe = document, Re = () => xe.createComment(""), Ue = (t) => t === null || typeof t != "object" && typeof t != "function", Ot = Array.isArray, Es = (t) => Ot(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ut = `[ 	
\f\r]`, je = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ut = /-->/g, Lt = />/g, ve = RegExp(`>|${ut}(?:([^\\s"'>=/]+)(${ut}*=${ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ht = /'/g, It = /"/g, Xt = /^(?:script|style|textarea|title)$/i, es = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), h = es(1), xt = es(2), Me = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), Vt = /* @__PURE__ */ new WeakMap(), be = xe.createTreeWalker(xe, 129);
function ts(t, e) {
  if (!Ot(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Rt !== void 0 ? Rt.createHTML(e) : e;
}
const As = (t, e) => {
  const s = t.length - 1, i = [];
  let n, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = je;
  for (let l = 0; l < s; l++) {
    const c = t[l];
    let v, g, d = -1, p = 0;
    for (; p < c.length && (o.lastIndex = p, g = o.exec(c), g !== null); ) p = o.lastIndex, o === je ? g[1] === "!--" ? o = Ut : g[1] !== void 0 ? o = Lt : g[2] !== void 0 ? (Xt.test(g[2]) && (n = RegExp("</" + g[2], "g")), o = ve) : g[3] !== void 0 && (o = ve) : o === ve ? g[0] === ">" ? (o = n ?? je, d = -1) : g[1] === void 0 ? d = -2 : (d = o.lastIndex - g[2].length, v = g[1], o = g[3] === void 0 ? ve : g[3] === '"' ? It : Ht) : o === It || o === Ht ? o = ve : o === Ut || o === Lt ? o = je : (o = ve, n = void 0);
    const k = o === ve && t[l + 1].startsWith("/>") ? " " : "";
    r += o === je ? c + ks : d >= 0 ? (i.push(v), c.slice(0, d) + Yt + c.slice(d) + ce + k) : c + ce + (d === -2 ? l : k);
  }
  return [ts(t, r + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Le {
  constructor({ strings: e, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const l = e.length - 1, c = this.parts, [v, g] = As(e, s);
    if (this.el = Le.createElement(v, i), be.currentNode = this.el.content, s === 2 || s === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (n = be.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const d of n.getAttributeNames()) if (d.endsWith(Yt)) {
          const p = g[o++], k = n.getAttribute(d).split(ce), u = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: r, name: u[2], strings: k, ctor: u[1] === "." ? Ms : u[1] === "?" ? Os : u[1] === "@" ? Ps : rt }), n.removeAttribute(d);
        } else d.startsWith(ce) && (c.push({ type: 6, index: r }), n.removeAttribute(d));
        if (Xt.test(n.tagName)) {
          const d = n.textContent.split(ce), p = d.length - 1;
          if (p > 0) {
            n.textContent = st ? st.emptyScript : "";
            for (let k = 0; k < p; k++) n.append(d[k], Re()), be.nextNode(), c.push({ type: 2, index: ++r });
            n.append(d[p], Re());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Qt) c.push({ type: 2, index: r });
      else {
        let d = -1;
        for (; (d = n.data.indexOf(ce, d + 1)) !== -1; ) c.push({ type: 7, index: r }), d += ce.length - 1;
      }
      r++;
    }
  }
  static createElement(e, s) {
    const i = xe.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Oe(t, e, s = t, i) {
  var o, l;
  if (e === Me) return e;
  let n = i !== void 0 ? (o = s._$Co) == null ? void 0 : o[i] : s._$Cl;
  const r = Ue(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== r && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), r === void 0 ? n = void 0 : (n = new r(t), n._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (e = Oe(t, n._$AS(t, e.values), n, i)), e;
}
class Ss {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? xe).importNode(s, !0);
    be.currentNode = n;
    let r = be.nextNode(), o = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let v;
        c.type === 2 ? v = new Be(r, r.nextSibling, this, e) : c.type === 1 ? v = new c.ctor(r, c.name, c.strings, this, e) : c.type === 6 && (v = new zs(r, this, e)), this._$AV.push(v), c = i[++l];
      }
      o !== (c == null ? void 0 : c.index) && (r = be.nextNode(), o++);
    }
    return be.currentNode = xe, n;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class Be {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, s, i, n) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = s, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    e = Oe(this, e, s), Ue(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== Me && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Es(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && Ue(this._$AH) ? this._$AA.nextSibling.data = e : this.T(xe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var r;
    const { values: s, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Le.createElement(ts(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === n) this._$AH.p(s);
    else {
      const o = new Ss(n, this), l = o.u(this.options);
      o.p(s), this.T(l), this._$AH = o;
    }
  }
  _$AC(e) {
    let s = Vt.get(e.strings);
    return s === void 0 && Vt.set(e.strings, s = new Le(e)), s;
  }
  k(e) {
    Ot(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const r of e) n === s.length ? s.push(i = new Be(this.O(Re()), this.O(Re()), this, this.options)) : i = s[n], i._$AI(r), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const n = Wt(e).nextSibling;
      Wt(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class rt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, n, r) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = s, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = m;
  }
  _$AI(e, s = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = Oe(this, e, s, 0), o = !Ue(e) || e !== this._$AH && e !== Me, o && (this._$AH = e);
    else {
      const l = e;
      let c, v;
      for (e = r[0], c = 0; c < r.length - 1; c++) v = Oe(this, l[i + c], s, c), v === Me && (v = this._$AH[c]), o || (o = !Ue(v) || v !== this._$AH[c]), v === m ? e = m : e !== m && (e += (v ?? "") + r[c + 1]), this._$AH[c] = v;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ms extends rt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class Os extends rt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class Ps extends rt {
  constructor(e, s, i, n, r) {
    super(e, s, i, n, r), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = Oe(this, e, s, 0) ?? m) === Me) return;
    const i = this._$AH, n = e === m && i !== m || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== m && (i === m || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class zs {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Oe(this, e);
  }
}
const mt = We.litHtmlPolyfillSupport;
mt == null || mt(Le, Be), (We.litHtmlVersions ?? (We.litHtmlVersions = [])).push("3.3.3");
const Cs = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new Be(e.insertBefore(Re(), r), r, void 0, s ?? {});
  }
  return n._$AI(t), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const $e = globalThis;
class T extends Se {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Cs(s, this.renderRoot, this.renderOptions);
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
    return Me;
  }
}
var Kt;
T._$litElement$ = !0, T.finalized = !0, (Kt = $e.litElementHydrateSupport) == null || Kt.call($e, { LitElement: T });
const gt = $e.litElementPolyfillSupport;
gt == null || gt({ LitElement: T });
($e.litElementVersions ?? ($e.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const V = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const js = { attribute: !0, type: String, converter: tt, reflect: !1, hasChanged: Mt }, Ds = (t = js, e, s) => {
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
function _(t) {
  return (e, s) => typeof s == "object" ? Ds(t, e, s) : ((i, n, r) => {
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
  return _({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ns = (t, e, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ss(t, e) {
  return (s, i, n) => {
    const r = (o) => {
      var l;
      return ((l = o.renderRoot) == null ? void 0 : l.querySelector(t)) ?? null;
    };
    return Ns(s, i, { get() {
      return r(this);
    } });
  };
}
const he = (t, e, s = {}) => t.connection.sendMessagePromise({ type: e, ...s }), Ts = (t) => he(t, "energymind/config"), Ws = (t, e) => he(t, "energymind/settings/save", { settings: e }), Ge = (t, e, s) => he(t, "energymind/items/save", { collection: e, items: s }), Rs = (t, e, s) => he(t, "energymind/items/delete", { collection: e, item_id: s }), Us = (t, e, s) => he(t, "energymind/items/reorder", { collection: e, order: s }), Ls = (t, e, s) => he(t, "energymind/peaks/set", { month: e, w: s }), Hs = (t, e) => t.connection.subscribeMessage(e, { type: "energymind/subscribe" }), Is = (t) => he(t, "energy/get_prefs"), vt = (t, e, s, i) => e.length ? he(t, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  statistic_ids: e,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let Fe = "nl-BE", He = "EUR";
const Vs = (t, e) => {
  Fe = t.toLowerCase().startsWith("nl") ? "nl-BE" : t || "en-GB", He = e || "EUR";
}, it = () => Fe, A = (t, e = 0) => t == null || !Number.isFinite(t) ? "–" : t.toLocaleString(Fe, { minimumFractionDigits: e, maximumFractionDigits: e }), Bt = (t) => {
  if (t == null || !Number.isFinite(t)) return "–";
  try {
    return t.toLocaleString(Fe, { style: "currency", currency: He });
  } catch {
    return `${He} ${A(t, 2)}`;
  }
}, is = () => {
  try {
    return new Intl.NumberFormat(Fe, { style: "currency", currency: He }).formatToParts(0).find((t) => t.type === "currency").value;
  } catch {
    return He;
  }
}, ns = (t) => t != null && Math.abs(t) >= 1e4 ? [A(t / 1e3, 1), "kW"] : [A(t), "W"], q = (t) => ns(t).join(" ").replace(/^– .*/, "–"), Pt = (t) => Math.abs(t) >= 100 ? 0 : Math.abs(t) >= 10 ? 1 : 2, De = (t) => t == null ? "–" : `${A(t, Pt(t))} kWh`, Bs = (t, e) => t == null ? "–" : e && t < 1 ? `${A(t * 1e3)} l` : `${A(t, Pt(t))} m³`, os = {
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
  since_first: "sinds de 1e",
  most: "Meest: {name}",
  in_use: "In gebruik",
  idle: "Geen verbruik",
  "cmp.more": "{pct} meer dan {what}",
  "cmp.less": "{pct} minder dan {what}",
  "cmp.same": "Zoals {what}",
  "cmp.usual": "gebruikelijk",
  "cmp.last_month": "vorige maand",
  "cmp.average": "Gemiddeld vandaag {v}",
  "chip.now": "Nu",
  "chip.solar": "Zon vandaag",
  "chip.peak": "Maandpiek",
  "chip.load": "{pct} belast",
  "chip.cost": "Stroom deze maand",
  "chip.saved": "Zon bespaart deze maand",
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
}, Fs = {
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
  since_first: "since the 1st",
  most: "Most: {name}",
  in_use: "In use",
  idle: "Not in use",
  "cmp.more": "{pct} more than {what}",
  "cmp.less": "{pct} less than {what}",
  "cmp.same": "Same as {what}",
  "cmp.usual": "usual",
  "cmp.last_month": "last month",
  "cmp.average": "Average today {v}",
  "chip.now": "Now",
  "chip.solar": "Solar today",
  "chip.peak": "Monthly peak",
  "chip.load": "{pct} loaded",
  "chip.cost": "Electricity this month",
  "chip.saved": "Saved by solar this month",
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
let rs = os;
const qs = (t) => {
  rs = t != null && t.toLowerCase().startsWith("nl") ? os : Fs;
}, a = (t, e = {}) => Object.entries(e).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), rs[t] ?? t), Ft = /* @__PURE__ */ new Map(), Gs = (t) => {
  let e = Ft.get(t);
  return e || (e = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), Ft.set(t, e)), e;
}, Ie = (t, e) => {
  const s = {};
  for (const i of Gs(e).formatToParts(t)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, le = (t, e, s, i) => {
  const n = Date.UTC(t, e - 1, s);
  let r = n;
  for (let o = 0; o < 2; o++) {
    const l = Ie(r, i);
    r += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return r;
}, ft = (t, e) => {
  const s = Ie(t, e);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, K = 36e5, fe = 3e5, te = (t) => t.reduce((e, s) => e + (s ?? 0), 0), qt = (t, e) => Array.from({ length: e }, (s, i) => t.length ? t.reduce((n, r) => r[i] === null ? n : (n ?? 0) + r[i], null) : 0), yt = (t, e, s) => t.map((i, n) => i === null ? null : s(i, e[n] ?? 0)), Ye = (t) => ({ energy: t.energy_entity, power: t.power_entity, sign: t.power_inverted ? -1 : 1, clip: !0 }), Qe = (t) => t.export_energy_entity || t.export_power_entity ? { energy: t.export_energy_entity, power: t.export_power_entity, clip: !0 } : { energy: null, power: t.energy_entity ? null : t.power_entity, sign: t.power_inverted ? 1 : -1, clip: !0 }, _e = (t) => ({ energy: t.energy_entity, power: t.power_entity, clip: !0 }), ye = (t) => ({ energy: t.energy_entity, power: null }), Zs = (t) => {
  const e = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && e.add(n);
  };
  for (const i of t.sources)
    i.kind === "grid" ? (s(Ye(i)), s(Qe(i))) : s(i.kind === "solar" ? _e(i) : ye(i)), i.price_entity && e.add(i.price_entity), i.export_price_entity && e.add(i.export_price_entity);
  for (const i of [...t.devices, ...t.phases]) s(_e(i));
  return [...e];
}, Ks = (t, e) => {
  const s = Ie(t, e);
  return {
    fine: Math.floor(t / K) * K - K,
    hourly: le(s.year, s.month, s.day - 7, e),
    daily: le(s.year, s.month - 1, 1, e)
  };
}, _t = (t) => Object.fromEntries(Object.entries(t).map(([e, s]) => [e, new Map(s.map((i) => [i.start, i]))]));
class Js {
  constructor(e, s) {
    this.now = s, this.fine = _t(e.fine), this.hourly = _t(e.hourly), this.daily = _t(e.daily);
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
    for (let o = s; o < Math.min(s + K, this.now); o += fe) {
      const l = this.fineValue(e, o);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(e, s, i) {
    var n;
    return this.row(e, (n = this.daily[e.energy ?? e.power]) == null ? void 0 : n.get(s), (i - s) / K);
  }
  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(e, s, i) {
    var r;
    const n = (i === "month" ? this.daily : this.hourly)[e];
    return ((r = n == null ? void 0 : n.get(s.start)) == null ? void 0 : r.mean) ?? null;
  }
}
const Ys = (t, e) => Array.from({ length: Math.round((e - t) / K) }, (s, i) => t + i * K);
function Qs(t, e, s, i, n, r) {
  const o = new Js(e, s), l = Ie(s, i), c = le(l.year, l.month, l.day, i), v = le(l.year, l.month, l.day + 1, i), g = Ys(c, v), d = new Date(Date.UTC(l.year, l.month, 0)).getUTCDate(), p = (b) => le(l.year, l.month, b, i), k = Math.floor(s / fe) * fe, u = {
    now: Array.from({ length: 12 }, (b, y) => {
      const w = k - (12 - y) * fe;
      return { start: w, end: w + fe, tick: y % 2 ? ft(w + fe, i) : "", title: `${ft(w, i)}–${ft(w + fe, i)}` };
    }),
    day: g.map((b) => {
      const y = Ie(b, i).hour;
      return { start: b, end: b + K, tick: y % 3 === 0 ? `${y}` : "", title: `${y}:00–${(y + 1) % 24}:00` };
    }),
    month: Array.from({ length: d }, (b, y) => ({
      start: p(y + 1),
      end: p(y + 2),
      tick: y === 0 || (y + 1) % 5 === 0 ? `${y + 1}` : "",
      title: `${y + 1} ${n}`
    }))
  }, $ = (b, y) => !b.energy && !b.power ? u[y].map((w) => w.start <= s ? 0 : null) : y === "now" ? u.now.map((w, P) => o.fineValue(b, w.start) ?? (P >= 10 ? null : 0)) : y === "day" ? g.map((w) => w > s ? null : o.hour(b, w) ?? 0) : u.month.map((w, P) => w.start > s ? null : P + 1 === l.day ? g.reduce((j, O) => j + (O > s ? 0 : o.hour(b, O) ?? 0), 0) : o.day(b, w.start, w.end) ?? 0), E = (b) => t.sources.filter((y) => y.kind === b), M = E("grid"), f = E("solar"), x = t.devices.filter((b) => !b.parent_id), S = (b) => {
    const y = u[b].length, w = (D) => qt(D.map((pt) => $(pt, b)), y).map((pt, ms) => u[b][ms].start > s ? null : pt), P = Object.fromEntries(t.devices.map((D) => [D.id, $(_e(D), b)])), j = w(M.map(Ye)), O = w(M.map(Qe)), N = w(f.map(_e)), X = qt(x.map((D) => P[D.id]), y), ee = yt(N, O, (D, ae) => Math.max(0, D - ae)), re = M.length ? yt(j, ee, (D, ae) => D + ae) : u[b].map((D, ae) => D.start > s ? null : X[ae]);
    return {
      buckets: u[b],
      import: j,
      export: O,
      solar: N,
      house: re,
      solarUsed: ee,
      gas: w(E("gas").map(ye)),
      water: w(E("water").map(ye)),
      devices: P,
      unmeasured: yt(re, X, (D, ae) => Math.max(0, D - ae)),
      phases: Object.fromEntries(t.phases.map((D) => [D.id, $(_e(D), b)]))
    };
  }, C = { now: S("now"), day: S("day"), month: S("month") }, U = Object.fromEntries(["now", "day", "month"].map((b) => {
    const y = C[b], w = (P) => Object.fromEntries(Object.entries(P).map(([j, O]) => [j, te(O)]));
    return [b, {
      import: te(y.import),
      export: te(y.export),
      solar: te(y.solar),
      house: te(y.house),
      solarUsed: te(y.solarUsed),
      gas: te(y.gas),
      water: te(y.water),
      devices: w(y.devices),
      unmeasured: te(y.unmeasured),
      phases: w(y.phases)
    }];
  })), oe = (b, y, w, P) => y ? o.mean(y, w, P) ?? r(y) : b, Ee = (b, y, w, P = !1) => {
    let j = null;
    for (const O of b)
      $(y(O), w).forEach((N, X) => {
        const ee = P ? oe(O.export_price, O.export_price_entity, u[w][X], w) : oe(O.price, O.price_entity, u[w][X], w);
        N !== null && ee !== null && (j = (j ?? 0) + N * ee);
      });
    return j;
  }, zt = (b) => {
    const y = Ee(M, Ye, b), w = U[b].import, P = M.find((N) => N.price !== null || N.price_entity), j = y !== null && w > 0.01 ? y / w : P ? oe(P.price, P.price_entity, u[b][0], b) : null, O = Ee(M, Qe, b, !0);
    return {
      cost: y === null ? null : y - (O ?? 0),
      perKwh: j,
      saved: f.length && j !== null ? U[b].solarUsed * j + (O ?? 0) : null,
      gas: Ee(E("gas"), ye, b),
      water: Ee(E("water"), ye, b)
    };
  }, ct = g.filter((b) => b <= s).length, cs = (s - g[ct - 1]) / K, ds = (b) => {
    let y = 0, w = 0;
    for (let P = 1; P <= 7; P++) {
      const j = le(l.year, l.month, l.day - P, i);
      let O = null;
      for (let N = 0; N < ct; N++)
        for (const { ref: X, sign: ee } of b) {
          const re = o.hour(X, j + N * K);
          re !== null && (O = (O ?? 0) + ee * re * (N === ct - 1 ? cs : 1));
        }
      O !== null && (y += O, w++);
    }
    return w >= 3 ? y / w : null;
  }, ps = (s - c) / (v - c), hs = (b) => {
    const y = new Date(Date.UTC(l.year, l.month - 1, 0)).getUTCDate();
    let w = 0, P = 0;
    const j = Math.min(l.day, y);
    for (let O = 1; O <= j; O++) {
      let N = !1;
      for (const { ref: X, sign: ee } of b) {
        const re = o.day(X, le(l.year, l.month - 1, O, i), le(l.year, l.month - 1, O + 1, i));
        re !== null && (w += ee * re * (O === l.day ? ps : 1), N = !0);
      }
      N && P++;
    }
    return P >= j ? w : null;
  }, Ae = (b, y = 1) => b.filter((w) => w.energy || w.power).map((w) => ({ ref: w, sign: y })), us = M.length ? [...Ae(M.map(Ye)), ...Ae(f.map(_e)), ...Ae(M.map(Qe), -1)] : Ae(x.map(_e)), dt = (b, y) => y && y > 5e-3 ? b / y - 1 : null, Ct = (b, y) => ({
    house: dt(U[b].house, y(us)),
    gas: dt(U[b].gas, y(Ae(E("gas").map(ye)))),
    water: dt(U[b].water, y(Ae(E("water").map(ye))))
  });
  return {
    ranges: C,
    totals: U,
    hasSun: f.length > 0,
    money: { day: zt("day"), month: zt("month") },
    compare: { day: Ct("day", ds), month: Ct("month", hs) }
  };
}
const Xs = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, Ve = (t, e) => {
  const s = e ? t[e] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, Ne = (t, e) => {
  const s = Ve(t, e);
  return s === null ? null : s * (Xs[t[e].attributes.unit_of_measurement] ?? 1);
};
function ei(t, e, s) {
  const i = (u) => {
    const $ = (u ?? []).filter((E) => E !== null);
    return $.length ? $[$.length - 1] * 12e3 : null;
  };
  let n = null, r = 0, o = 0;
  const l = t.sources.filter((u) => u.kind === "grid");
  for (const u of l) {
    const $ = Ne(e, u.power_entity);
    if ($ === null) continue;
    const E = u.power_inverted ? -$ : $;
    n = (n ?? 0) + Math.max(0, E), r += u.export_power_entity ? Math.abs(Ne(e, u.export_power_entity) ?? 0) : Math.max(0, -E);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((u) => u.power_entity) && (n = i(c == null ? void 0 : c.import), r = i(c == null ? void 0 : c.export) ?? 0);
  const v = t.sources.filter((u) => u.kind === "solar");
  if (v.some((u) => u.power_entity)) for (const u of v) o += Math.max(0, Ne(e, u.power_entity) ?? 0);
  else v.length && (o = i(c == null ? void 0 : c.solar) ?? 0);
  const g = Object.fromEntries(t.devices.map((u) => [u.id, u.power_entity ? Ne(e, u.power_entity) : i(c == null ? void 0 : c.devices[u.id])])), d = t.devices.filter((u) => !u.parent_id).reduce((u, $) => u + Math.max(0, g[$.id] ?? 0), 0), p = l.length ? n === null ? null : Math.max(0, n - r + o) : t.devices.length ? d : null, k = Object.fromEntries(t.phases.map((u) => {
    var f;
    const $ = Ve(e, u.voltage_entity);
    let E = u.power_entity ? Ne(e, u.power_entity) : null, M = Ve(e, u.current_entity);
    return M !== null && ((f = e[u.current_entity]) == null ? void 0 : f.attributes.unit_of_measurement) === "mA" && (M /= 1e3), M === null && E !== null && (M = Math.abs(E) / ($ || 230)), E === null && M !== null && (E = M * ($ || 230)), [u.id, { w: E, a: M, v: $ }];
  }));
  return { import: n, export: r, solar: o, house: p, devices: g, unmeasured: p === null ? null : Math.max(0, p - d), phases: k };
}
const B = R`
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
`, ue = R`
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
`, ti = R`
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
`, wt = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, as = [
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
], bt = ["mdi:power-plug", ...new Set(as.map(([, t]) => t)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], nt = (t) => {
  var e;
  return ((e = as.find(([s]) => s.test(t))) == null ? void 0 : e[1]) ?? "mdi:power-plug";
}, ot = (t) => t.icon || nt(t.name);
var si = Object.defineProperty, ii = Object.getOwnPropertyDescriptor, me = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ii(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && si(e, s, n), n;
};
const ni = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let J = class extends T {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this._at = null, this._sum = (t) => {
      const e = this.stacks.map((s) => s.values[t]);
      return e.every((s) => s == null) ? null : e.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(t) {
    const e = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((i) => (i.values[t] ?? 0) > 0).map((i) => `${i.name} ${A(i.values[t], e)}`);
    return `${this.buckets[t].title}: ${A(this._sum(t), e)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}`;
  }
  get _digits() {
    return Math.max(0, ...this.buckets.map((e, s) => this._sum(s) ?? 0)) >= 10 ? 1 : 2;
  }
  render() {
    var k;
    const t = this.buckets.map((u, $) => this._sum($)), e = Math.max(0, ...t.map((u) => u ?? 0)), s = ni.find((u) => e / u <= 5) ?? 1e3, i = Math.max(1, Math.ceil(e / s - 1e-9)) * s, n = Math.max(0, ...(((k = this.below) == null ? void 0 : k.values) ?? []).map((u) => u ?? 0)), r = n > 5e-4 ? Math.max(n * 1.15, i * 0.05) : 0, o = (u) => `${u / (i + r) * 100}%`, l = Array.from({ length: Math.round(i / s) + 1 }, (u, $) => $ * s), c = s < 0.1 ? 2 : s < 1 ? 1 : 0, v = this.lead && this.stacks[0] ? this.stacks[0].values : t, g = v.reduce((u, $, E) => ($ ?? 0) > (v[u] ?? 0) ? E : u, 0), d = this._at !== null && t[this._at] !== null && this._at < t.length ? this._at : null, p = d !== null ? this._read(d) : this.summary || (e > 0 ? a("bars.highest", { v: this._read(g) }) : "");
    return h`
      <div class="out">${p}</div>
      <div class="grid">
        <div class="y"><b>${A(i, c)}</b>${l.map((u) => h`<span style="bottom:${o(r + u)}">${A(u, c)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${p} @pointerleave=${() => this._at = null}>
          ${l.map((u) => h`<div class="line ${u === 0 ? "zero" : ""}" style="bottom:${o(r + u)}"></div>`)}
          <div class="bars">${this.buckets.map((u, $) => {
      var f;
      let E = 0;
      const M = this.stacks.reduce((x, S, C) => (S.values[$] ?? 0) > 0 ? C : x, -1);
      return h`<div class="bar ${d === $ ? "on" : ""}" @pointerenter=${() => this._at = $}>
              ${this.stacks.map((x, S) => {
        const C = x.values[$] ?? 0;
        if (C <= 0) return m;
        const U = h`<i class=${S === M ? "top" : ""} style="bottom:${o(r + E)};height:${o(C)};background:${x.color}"></i>`;
        return E += C, U;
      })}
              ${(((f = this.below) == null ? void 0 : f.values[$]) ?? 0) > 0 ? h`<i class="neg" style="top:${o(i)};height:${o(this.below.values[$])};background:${this.below.color}"></i>` : m}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map((u) => h`<span>${u.tick}</span>`)}</div>
      </div>`;
  }
};
J.styles = [
  B,
  R`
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
      .bar i.top { border-radius: 3px 3px 0 0; }
      .bar i.neg { border-radius: 0 0 3px 3px; }
      .x span { flex: 1 1 0; min-width: 0; display: flex; justify-content: center; padding-top: 5px; white-space: nowrap; }
    `
];
me([
  _({ attribute: !1 })
], J.prototype, "buckets", 2);
me([
  _({ attribute: !1 })
], J.prototype, "stacks", 2);
me([
  _({ attribute: !1 })
], J.prototype, "below", 2);
me([
  _()
], J.prototype, "unit", 2);
me([
  _()
], J.prototype, "summary", 2);
me([
  _({ type: Boolean })
], J.prototype, "lead", 2);
me([
  z()
], J.prototype, "_at", 2);
J = me([
  V("em-bars")
], J);
var oi = Object.defineProperty, ri = Object.getOwnPropertyDescriptor, qe = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ri(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && oi(e, s, n), n;
};
let we = class extends T {
  constructor() {
    super(...arguments), this.options = [], this.value = null, this.size = "md", this.wrap = !1;
  }
  render() {
    return h`<div class="seg" role="radiogroup">
      ${this.options.map(
      (t) => h`<button role="radio" aria-checked=${t.value === this.value ? "true" : "false"} title=${t.label}
          @click=${(e) => {
        e.stopPropagation(), this._pick(t);
      }}>
          ${t.icon ? h`<ha-icon .icon=${t.icon}></ha-icon>` : m}<span>${t.label}</span>
        </button>`
    )}
    </div>`;
  }
  _pick(t) {
    t.value !== this.value && this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: t.value }, bubbles: !0, composed: !0 }));
  }
};
we.styles = [
  B,
  R`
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
qe([
  _({ attribute: !1 })
], we.prototype, "options", 2);
qe([
  _({ attribute: !1 })
], we.prototype, "value", 2);
qe([
  _({ reflect: !0 })
], we.prototype, "size", 2);
qe([
  _({ type: Boolean, reflect: !0 })
], we.prototype, "wrap", 2);
we = qe([
  V("em-segmented")
], we);
var ai = Object.defineProperty, li = Object.getOwnPropertyDescriptor, H = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? li(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && ai(e, s, n), n;
};
let ci = 0, W = class extends T {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.status = "", this.active = !1, this.now = ["–", ""], this.nowLabel = "", this.day = "", this.month = "", this.average = "", this.values = { now: [], day: [], month: [] }, this.compare = { day: null, month: null }, this._range = "day", this._id = `em-fade-${++ci}`;
  }
  _note() {
    if (this._range === "now") return this.average ? a("cmp.average", { v: this.average }) : "";
    const t = this.compare[this._range];
    if (t === null) return "";
    const e = a(this._range === "day" ? "cmp.usual" : "cmp.last_month"), s = Math.round(t * 100);
    return s === 0 ? a("cmp.same", { what: e }) : `${s > 0 ? "▲" : "▼"} ${a(s > 0 ? "cmp.more" : "cmp.less", { pct: `${A(Math.abs(s))}%`, what: e })}`;
  }
  _chart() {
    const t = this.values[this._range].filter((i) => i !== null);
    if (t.length < 2) return m;
    const e = Math.max(...t) || 1, s = "M" + t.map((i, n) => `${(n / (t.length - 1) * 100).toFixed(2)} ${(70 - i / e * 64).toFixed(2)}`).join("L");
    return h`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${xt`<defs><linearGradient id=${this._id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.color} stop-opacity="0.38" style="stop-color:${this.color}"></stop>
        <stop offset="1" stop-opacity="0" style="stop-color:${this.color}"></stop></linearGradient></defs>
      <path d="${s}L100 100L0 100Z" fill="url(#${this._id})"></path>
      <path d=${s} fill="none" style="stroke:${this.color}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>`}
    </svg>`;
  }
  render() {
    const t = this._note();
    return h`<section class="card" aria-label=${this.name}>
      <div class="top"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2>
        ${this.status ? h`<span class="status ${this.active ? "on" : ""}">${this.status}</span>` : m}</div>
      <div class="figures">
        <div><div class="now"><b>${this.now[0]}</b><span>${this.now[1]}</span></div>${this.nowLabel ? h`<div class="label">${this.nowLabel}</div>` : m}</div>
        <div class="side"><div><div class="label">${a("today")}</div><b>${this.day}</b></div><div><div class="label">${a("this_month")}</div><b>${this.month}</b></div></div>
      </div>
      <div class="chart">${this._chart()}<div class="over">${t ? h`<span class="note">${t}</span>` : m}
        <span class="since">${a(this._range === "now" ? "last_hour" : this._range === "day" ? "since_midnight" : "since_first")}</span></div></div>
      <em-segmented .options=${kt()} .value=${this._range} @value-changed=${(e) => this._range = e.detail.value}></em-segmented>
    </section>`;
  }
};
W.styles = [
  B,
  ue,
  R`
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
      .chart { position: relative; height: 124px; margin: 10px -16px 12px; }
      svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .over { position: absolute; inset: auto 16px 0; display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 13px; }
      .over span { padding: 4px 11px; border-radius: 14px; background: var(--em-surface); }
      .over .note { border: 1px solid var(--em-border); }
      .over .since { margin-left: auto; padding: 2px 6px; color: var(--secondary-text-color); }
      em-segmented { margin-top: auto; }
    `
];
H([
  _()
], W.prototype, "name", 2);
H([
  _()
], W.prototype, "icon", 2);
H([
  _()
], W.prototype, "color", 2);
H([
  _()
], W.prototype, "status", 2);
H([
  _({ type: Boolean })
], W.prototype, "active", 2);
H([
  _({ attribute: !1 })
], W.prototype, "now", 2);
H([
  _()
], W.prototype, "nowLabel", 2);
H([
  _()
], W.prototype, "day", 2);
H([
  _()
], W.prototype, "month", 2);
H([
  _()
], W.prototype, "average", 2);
H([
  _({ attribute: !1 })
], W.prototype, "values", 2);
H([
  _({ attribute: !1 })
], W.prototype, "compare", 2);
H([
  z()
], W.prototype, "_range", 2);
W = H([
  V("em-carrier")
], W);
const kt = () => ["now", "day", "month"].map((t) => ({ value: t, label: a(`range.${t}`) }));
var di = Object.defineProperty, pi = Object.getOwnPropertyDescriptor, Ce = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? pi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && di(e, s, n), n;
};
const Ze = 72;
let pe = class extends T {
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
    return xt`<path d=${t} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? xt`<circle r="4.5" style="fill:${s};offset-path:path('${t}');animation-duration:${n.toFixed(1)}s"></circle>` : m}`;
  }
  render() {
    const t = this.live, e = t.house ?? 0, s = this.devices.filter((x) => !x.parent_id && (t.devices[x.id] ?? 0) >= 1).sort((x, S) => t.devices[S.id] - t.devices[x.id]), i = s.slice(0, 4), n = Math.max(0, e - i.reduce((x, S) => x + t.devices[S.id], 0)), r = i.map((x) => ({ name: x.name, w: t.devices[x.id], icon: ot(x), rest: !1 }));
    this.grid && t.house !== null && r.push({ name: a(s.length > 4 ? "flow.rest" : "flow.unmeasured"), w: n, icon: "mdi:help-circle-outline", rest: !0 });
    const o = this._narrow, l = o ? 176 : 214, c = o ? 206 : 236, v = o ? 114 : 140, g = o ? 0 : 4, d = o ? 300 : l - (r.length - 1) * Ze / 2, p = o ? 316 : 590, k = o ? r.length ? d + (r.length - 1) * Ze + 30 : 260 : 400, u = g + 92, $ = (x) => {
      const S = d + x * Ze, C = c + 52;
      return o ? `M${C} ${l + 52}L${C} ${S - 18}Q${C} ${S} ${C - 18} ${S}L206 ${S}` : `M340 ${l}C380 ${l} 370 ${S} 410 ${S}`;
    }, E = o ? 24 : 36, M = E + 84, f = `${a("flow.grid")} ${q(t.import)}, ${a("flow.solar")} ${q(t.solar)}, ${a("flow.home")} ${q(t.house)}`;
    return h`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><span class="muted">${a("range.now")}</span></div>
      <div class="scroll"><div class="area" style="width:${p}px;height:${k}px">
        <svg width=${p} height=${k} role="img" aria-label=${f}>
          ${this.grid ? this._wire(`M${u} ${l + 4}L${c} ${l + 4}`, t.import ?? 0, "var(--em-grid)") : m}
          ${this.solar && this.grid ? this._wire(`M${v + 34} ${M}C${v + 34} ${l - 30} ${u + 40} ${l - 10} ${u} ${l - 10}`, t.export, "var(--em-export)") : m}
          ${this.solar ? this._wire(`M${v + 50} ${M}C${v + 50} ${l - 30} ${c - 40} ${l - 10} ${c} ${l - 10}`, Math.max(0, t.solar - t.export), "var(--em-solar)") : m}
          ${r.map((x, S) => this._wire($(S), x.w, x.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? h`<div class="node" style="left:${g}px;top:${l - 46}px;width:92px;height:92px;border-color:var(--em-grid)">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? h`<span>← ${q(t.export)}</span><b>→ ${q(t.import)}</b>` : h`<b>${q(t.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : m}
        ${this.solar ? h`<div class="node" style="left:${v}px;top:${E}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${q(t.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : m}
        <div class="node" style="left:${c}px;top:${l - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${q(t.house)}</b><span class="cap" style=${o ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${r.map((x, S) => h`<div class="use ${o ? "back" : ""}" style="top:${d + S * Ze - 24}px;left:${o ? 0 : 410}px;width:${o ? 206 : 180}px">
          <span class="ring" style=${x.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${x.icon} style=${x.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${x.name}</span><b>${q(x.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
pe.styles = [
  B,
  ue,
  R`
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
Ce([
  _({ attribute: !1 })
], pe.prototype, "live", 2);
Ce([
  _({ attribute: !1 })
], pe.prototype, "devices", 2);
Ce([
  _({ type: Boolean })
], pe.prototype, "solar", 2);
Ce([
  _({ type: Boolean })
], pe.prototype, "grid", 2);
Ce([
  z()
], pe.prototype, "_narrow", 2);
pe = Ce([
  V("em-flow")
], pe);
var hi = Object.defineProperty, ui = Object.getOwnPropertyDescriptor, ge = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ui(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && hi(e, s, n), n;
};
const Gt = "rest";
let Y = class extends T {
  constructor() {
    super(...arguments), this.model = null, this._useRange = "day", this._devRange = "day", this._picked = null, this._of = (t) => this.config.sources.filter((e) => e.kind === t);
  }
  _status(t) {
    const e = this.config.devices.filter((s) => !s.parent_id && (t.devices[s.id] ?? 0) > 5).sort((s, i) => t.devices[i.id] - t.devices[s.id])[0];
    return e ? a("most", { name: e.name }) : "";
  }
  _electricity(t) {
    const e = this.model, s = (e == null ? void 0 : e.ranges.day.house.filter((n) => n !== null).length) ?? 0, i = (e == null ? void 0 : e.totals.day.house) ?? null;
    return h`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${this._status(t)}
      .now=${ns(t.house)} .day=${De(i)} .month=${De(e == null ? void 0 : e.totals.month.house)}
      .average=${i !== null && s ? q(i / Math.max(0.5, s - 1 + Date.now() % 36e5 / 36e5) * 1e3) : ""}
      .values=${this._values("house")} .compare=${{ day: (e == null ? void 0 : e.compare.day.house) ?? null, month: (e == null ? void 0 : e.compare.month.house) ?? null }}></em-carrier>`;
  }
  _values(t) {
    var s;
    const e = (s = this.model) == null ? void 0 : s.ranges;
    return { now: (e == null ? void 0 : e.now[t]) ?? [], day: (e == null ? void 0 : e.day[t]) ?? [], month: (e == null ? void 0 : e.month[t]) ?? [] };
  }
  _volume(t) {
    var k, u;
    const e = this._of(t);
    if (!e.length) return m;
    const s = this.hass.states, i = this.model, n = e.some(($) => {
      var E;
      return /Wh$/.test(((E = s[$.energy_entity ?? ""]) == null ? void 0 : E.attributes.unit_of_measurement) ?? "");
    }), r = ($) => n ? De($) : Bs($, t === "water"), o = e.map(($) => Ve(s, $.power_entity)).filter(($) => $ !== null), l = ((u = s[((k = e.find(($) => $.power_entity)) == null ? void 0 : k.power_entity) ?? ""]) == null ? void 0 : u.attributes.unit_of_measurement) ?? "", c = o.length ? o.reduce(($, E) => $ + E, 0) : null, v = i ? i.totals.now[t] : null, [g, d] = c !== null ? [A(c, c >= 100 ? 0 : 1), l] : r(v).split(" "), p = (c ?? v ?? 0) > 0;
    return h`<em-carrier .name=${a(t)} .icon=${wt[t]} color="var(--em-${t})" .active=${p} .status=${a(p ? "in_use" : "idle")}
      .now=${[g, d ?? ""]} .nowLabel=${c === null ? a("last_hour") : ""} .day=${r(i == null ? void 0 : i.totals.day[t])} .month=${r(i == null ? void 0 : i.totals.month[t])}
      .values=${this._values(t)} .compare=${{ day: (i == null ? void 0 : i.compare.day[t]) ?? null, month: (i == null ? void 0 : i.compare.month[t]) ?? null }}></em-carrier>`;
  }
  _chips(t) {
    var n;
    const e = this.model, s = (r, o, l, c = "") => h`<div class="chip"><ha-icon .icon=${r} style=${c ? `color:${c}` : ""}></ha-icon><span>${o}</span><span class="strong">${l}</span></div>`, i = this._busiest(t);
    return h`<div class="chips">
      ${t.house !== null ? s("mdi:lightning-bolt", a("chip.now"), q(t.house), "var(--em-grid)") : m}
      ${e != null && e.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), De(e.totals.day.solar), "var(--em-solar)") : m}
      ${(n = this.live) != null && n.month_peak_w ? s("mdi:summit", a("chip.peak"), `${A(this.live.month_peak_w / 1e3, 1)} kW`) : m}
      ${(i == null ? void 0 : i.share) != null ? s("mdi:format-columns", i.name, a("chip.load", { pct: `${A(i.share * 100)}%` })) : m}
      ${e && e.money.month.cost !== null ? s("mdi:cash", a("chip.cost"), Bt(e.money.month.cost)) : m}
      ${e && e.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), Bt(e.money.month.saved)) : m}
    </div>`;
  }
  _use() {
    const t = this.model, e = t == null ? void 0 : t.ranges[this._useRange], s = t == null ? void 0 : t.totals[this._useRange], i = this._useRange === "now", n = (v) => i ? v.map((g) => g === null ? null : g * 12) : v, r = !!(t != null && t.hasSun), o = (v, g, d) => h`<div><i style="background:${v}"></i><span class="muted">${g}</span><b>${De(d)}</b></div>`, l = s && s.house > 0 ? `${A(s.solarUsed / s.house * 100)}%` : "0%", c = e ? e.import : [];
    return h`<section class="card pad" aria-label=${a("use.title")}>
      <div class="head"><h2>${a(r ? "use.title_solar" : "use.title")}</h2>
        <em-segmented .options=${kt()} .value=${this._useRange} @value-changed=${(v) => this._useRange = v.detail.value}></em-segmented></div>
      <div class="legend">
        ${o("var(--primary-text-color)", a("use.total"), s == null ? void 0 : s.house)}
        ${r ? [o("var(--em-grid)", a("use.grid"), s == null ? void 0 : s.import), o("var(--em-solar)", a("use.solar"), s == null ? void 0 : s.solarUsed), o("var(--em-export)", a("use.export"), s == null ? void 0 : s.export)] : m}
      </div>
      ${e ? h`<em-bars .buckets=${e.buckets} .unit=${i ? "kW" : "kWh"} .summary=${r ? a(`use.covered.${this._useRange}`, { pct: l }) : ""}
        .stacks=${r ? [{ name: a("use.solar"), color: "var(--em-solar)", values: n(e.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: n(c) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: n(e.house) }]}
        .below=${r ? { name: a("use.export"), color: "var(--em-export)", values: n(e.export) } : void 0}></em-bars>` : m}
    </section>`;
  }
  _peak() {
    const t = this.live;
    if (!t || !this._of("grid").some((d) => d.power_entity)) return m;
    const e = (d) => d == null ? "–" : A(d / 1e3, 1), s = Object.entries(t.months).sort(([d], [p]) => d.localeCompare(p)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((d, [, p]) => d + Math.max(i, p.w), 0) / s.length : null, o = Math.max(i, t.month_peak_w ?? 0) - (t.projected_w ?? 0), l = t.months[t.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(it(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", v = Math.max(1, ...s.map(([, d]) => d.w)), g = (d, p, k) => h`<div><div class="muted strong">${d}</div><div class="big"><b>${p}</b><span class="muted">kW</span></div><div class="muted">${k}</div></div>`;
    return h`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${g(a("peak.quarter"), e(t.quarter_w), t.projected_w !== null ? a("peak.expected", { v: `${e(t.projected_w)} kW` }) : "")}
        ${g(a("peak.month"), e(t.month_peak_w), c || (t.month_peak_w ? "" : a("peak.none")))}
        ${g(a("peak.average"), e(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${t.projected_w !== null ? h`<div class="strong">${o > 0 ? a("peak.room", { v: `${e(o)} kW` }) : a("peak.over")}</div>` : m}
      ${s.length ? h`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([d, p]) => `${d} ${e(p.w)}`).join(", ")}">
        ${s.map(([d, p]) => h`<div class=${d === t.month ? "cur" : ""}><div class="fill"><span>${e(p.w)}</span><i style="flex:0 0 ${p.w / v * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${d}-15T12:00:00Z`)).toLocaleDateString(it(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? h`. ${a("peak.min", { v: `${A(i / 1e3, 1)} kW` })}` : m}</div>` : m}
    </section>`;
  }
  _busiest(t) {
    const e = this.config.phases.map((i) => ({ name: i.name, a: t.phases[i.id].a })).filter((i) => i.a !== null).sort((i, n) => Math.abs(n.a) - Math.abs(i.a));
    if (!e.length) return null;
    const s = this.config.settings.fuse_a;
    return { ...e[0], share: s ? Math.abs(e[0].a) / s : null };
  }
  _phases(t) {
    var v, g;
    const e = this.config.phases;
    if (!e.length) return m;
    const s = this._busiest(t), i = this.config.settings.fuse_a, n = i || Math.max(1, ...e.map((d) => Math.abs(t.phases[d.id].a ?? 0))), r = ((v = this.model) == null ? void 0 : v.totals.day.phases) ?? {}, o = ((g = this.model) == null ? void 0 : g.totals.month.phases) ?? {}, l = (d) => e.reduce((p, k) => p + (d(k.id) ?? 0), 0), c = e.some((d) => d.power_entity || d.energy_entity);
    return h`<section class="card pad" aria-label=${a("phase.title")}>
      <h2>${a("phase.title")}</h2>
      ${s ? h`<div class="strong">${i ? a("phase.busiest", { name: s.name, pct: `${A(s.share * 100)}%`, a: A(i) }) : a("phase.busiest_plain", { name: s.name })}</div>` : m}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:34%">${a("phase.current")}</th><th scope="col">${a("phase.now")}</th><th scope="col">${a("phase.voltage")}</th>
          ${c ? h`<th scope="col">${a("phase.day")}</th><th scope="col">${a("phase.month")}</th>` : m}</tr></thead>
        <tbody>${e.map((d) => {
      const p = t.phases[d.id];
      return h`<tr><th scope="row">${d.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, Math.abs(p.a ?? 0) / n * 100)}%"></i></div><span>${A(p.a, 1)} A</span></div></td>
            <td>${A(p.w)}</td><td>${A(p.v)}</td>
            ${c ? h`<td>${A(r[d.id], Pt(r[d.id] ?? 0))}</td><td>${A(o[d.id], 1)}</td>` : m}</tr>`;
    })}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td></td><td>${A(l((d) => t.phases[d].w))}</td><td></td>
          ${c ? h`<td>${A(l((d) => r[d]), 2)}</td><td>${A(l((d) => o[d]), 1)}</td>` : m}</tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices(t) {
    const e = this.config;
    if (!e.devices.length) return m;
    const s = this.model, i = this._devRange, n = (s == null ? void 0 : s.money.month.perKwh) ?? null, r = this._of("grid").length > 0, o = (f, x, S, C, U, oe, Ee = "") => ({
      id: f,
      name: x,
      icon: S,
      w: C,
      day: U,
      month: oe,
      behind: Ee,
      at: (i === "now" ? C : i === "day" ? U : oe) ?? 0
    }), l = e.devices.map((f) => {
      var x;
      return o(
        f.id,
        f.name,
        ot(f),
        t.devices[f.id],
        (s == null ? void 0 : s.totals.day.devices[f.id]) ?? null,
        (s == null ? void 0 : s.totals.month.devices[f.id]) ?? null,
        f.parent_id ? a("dev.behind", { name: ((x = e.devices.find((S) => S.id === f.parent_id)) == null ? void 0 : x.name) ?? "" }) : ""
      );
    }).sort((f, x) => x.at - f.at);
    r && l.push(o(Gt, a("dev.unmeasured"), "mdi:help-circle-outline", t.unmeasured, (s == null ? void 0 : s.totals.day.unmeasured) ?? null, (s == null ? void 0 : s.totals.month.unmeasured) ?? null));
    const c = { w: t.house, day: (s == null ? void 0 : s.totals.day.house) ?? null, month: (s == null ? void 0 : s.totals.month.house) ?? null }, v = (i === "now" ? c.w : c[i]) ?? 0, g = Math.max(1e-4, ...l.map((f) => f.at)), d = l.find((f) => f.id === this._picked) ?? null, p = s == null ? void 0 : s.ranges[i], k = (f) => i === "now" ? f.map((x) => x === null ? null : x * 12) : f, u = p && d ? d.id === Gt ? p.unmeasured : p.devices[d.id] : null, $ = p && u ? p.house.map((f, x) => f === null ? null : Math.max(0, f - (u[x] ?? 0))) : null, E = !!u && !u.some((f) => (f ?? 0) > 5e-4), M = (f) => f === i ? "sel" : "";
    return h`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        <em-segmented .options=${kt()} .value=${i} @value-changed=${(f) => this._devRange = f.detail.value}></em-segmented></div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(d == null ? void 0 : d.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${a(`sub.${i}`)}</div></div>
            ${d ? h`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : m}</div>
          ${p ? h`<em-bars .buckets=${p.buckets} .unit=${i === "now" ? "kW" : "kWh"} .lead=${!!u} .summary=${E ? a("dev.none", { name: d.name }) : ""}
            .stacks=${u ? [{ name: d.name, color: "var(--em-grid)", values: k(u) }, { name: a("dev.rest"), color: "var(--em-rest)", values: k($) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: k(p.house) }]}></em-bars>` : m}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:36%">${a("dev.device")}</th><th scope="col">${a("dev.now")}</th><th scope="col">${a("dev.day")}</th><th scope="col">${a("dev.month")}</th>
              ${n !== null ? h`<th scope="col">${a("dev.cost", { c: is() })}</th>` : m}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${l.map((f) => h`<tr class=${(d == null ? void 0 : d.id) === f.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(d == null ? void 0 : d.id) === f.id ? "true" : "false"} @click=${() => this._picked = this._picked === f.id ? null : f.id}>
                <span class="disc ${(f.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${f.icon}></ha-icon></span><span>${f.name}${f.behind ? h`<small>${f.behind}</small>` : m}</span></button></th>
              <td class=${M("now")}>${A(f.w)}</td><td class=${M("day")}>${A(f.day, 2)}</td><td class=${M("month")}>${A(f.month, 1)}</td>
              ${n !== null ? h`<td class=${M("month")}>${A(f.month === null ? null : f.month * n, 2)}</td>` : m}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${f.at / g * 100}%"></i></div><span>${v > 0 ? `${A(f.at / v * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${A(c.w)}</td><td>${A(c.day, 2)}</td><td>${A(c.month, 1)}</td>
              ${n !== null ? h`<td>${A(c.month === null ? null : c.month * n, 2)}</td>` : m}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  render() {
    const t = ei(this.config, this.hass.states, this.model), e = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    return h`
      ${this._chips(t)}
      <div class="row" style="--min:340px">${e ? this._electricity(t) : m}${this._volume("gas")}${this._volume("water")}</div>
      ${e ? h`<div class="row" style="--min:520px">
        <em-flow .live=${t} .devices=${this.config.devices} .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>${this._use()}</div>` : m}
      <div class="row" style="--min:480px">${this._peak()}${this._phases(t)}</div>
      ${this._devices(t)}`;
  }
  /** Only draw again when one of our own sensors changed, not on every state change in the house. */
  shouldUpdate(t) {
    if (t.size > 1 || !t.has("hass")) return !0;
    const e = t.get("hass");
    return e ? [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((i) => Object.entries(i).filter(([n, r]) => n.endsWith("_entity") && r).map(([, n]) => n)).some((i) => e.states[i] !== this.hass.states[i]) : !0;
  }
};
Y.styles = [
  B,
  ue,
  ti,
  R`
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
      .share { display: flex; align-items: center; gap: 10px; min-width: 100px; }
      .share span { flex: none; width: 40px; }
      .devs tfoot th { padding-left: 56px; }
      td.sel { font-weight: 500; }
    `
];
ge([
  _({ attribute: !1 })
], Y.prototype, "hass", 2);
ge([
  _({ attribute: !1 })
], Y.prototype, "config", 2);
ge([
  _({ attribute: !1 })
], Y.prototype, "live", 2);
ge([
  _({ attribute: !1 })
], Y.prototype, "model", 2);
ge([
  z()
], Y.prototype, "_useRange", 2);
ge([
  z()
], Y.prototype, "_devRange", 2);
ge([
  z()
], Y.prototype, "_picked", 2);
Y = ge([
  V("em-overview")
], Y);
const Zt = (t) => new Set(t.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function Xe(t, e) {
  var r, o;
  const s = (o = (r = t.entities) == null ? void 0 : r[e]) == null ? void 0 : o.device_id;
  if (!s) return null;
  const i = Zt(e), n = Object.values(t.states).filter((l) => {
    var c, v;
    return l.entity_id !== e && ((v = (c = t.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : v.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = Zt(l.entity_id), v = [...c].filter((g) => i.has(g)).length;
    return { id: l.entity_id, score: v - (c.size - v) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const $t = (t, e) => {
  var s;
  return String(((s = t.states[e]) == null ? void 0 : s.attributes.friendly_name) ?? e);
}, et = (t) => t.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || t;
function mi(t, e, s, i) {
  var v, g, d;
  const n = /* @__PURE__ */ new Set();
  for (const p of s.sources) for (const k of [p.energy_entity, p.export_energy_entity]) k && n.add(k);
  for (const p of s.devices) p.energy_entity && n.add(p.energy_entity);
  const r = [], o = (p) => ({ price: (p == null ? void 0 : p.number_energy_price) ?? null, price_entity: (p == null ? void 0 : p.entity_energy_price) ?? null }), l = (p) => {
    const k = p.energy_entity ?? p.export_energy_entity;
    k && !n.has(k) && (n.add(k), r.push(p));
  };
  for (const p of (t == null ? void 0 : t.energy_sources) ?? [])
    if (p.type === "grid") {
      const k = p.flow_from ?? (p.stat_energy_from ? [p] : []), u = p.flow_to ?? (p.stat_energy_to ? [{ stat_energy_to: p.stat_energy_to, number_energy_price: p.number_energy_price_export, entity_energy_price: p.entity_energy_price_export }] : []), $ = ((v = p.power) == null ? void 0 : v[0]) ?? p, E = $.power_config ?? {}, M = E.stat_rate_from ? { power_entity: E.stat_rate_from, export_power_entity: E.stat_rate_to } : E.stat_rate_inverted ? { power_entity: E.stat_rate_inverted, power_inverted: !0 } : { power_entity: E.stat_rate ?? $.stat_rate ?? null }, f = Math.max(k.length, u.length);
      for (let x = 0; x < f; x++) {
        const S = ((g = k[x]) == null ? void 0 : g.stat_energy_from) ?? null, C = ((d = u[x]) == null ? void 0 : d.stat_energy_to) ?? null, U = o(u[x]), oe = x === 0 ? M.power_entity ? M : { power_entity: S && f === 1 ? Xe(e, S) : null } : {};
        l({
          kind: "grid",
          name: f > 1 && S ? et($t(e, S)) : i("grid"),
          energy_entity: S,
          export_energy_entity: C && !n.has(C) ? C : null,
          ...o(k[x]),
          export_price: U.price,
          export_price_entity: U.price_entity,
          ...oe
        });
      }
    } else if (["solar", "gas", "water"].includes(p.type) && p.stat_energy_from) {
      const k = t.energy_sources.filter((u) => u.type === p.type).length > 1;
      l({
        kind: p.type,
        name: k ? et($t(e, p.stat_energy_from)) : i(p.type),
        energy_entity: p.stat_energy_from,
        power_entity: p.stat_rate ?? (p.type === "solar" ? Xe(e, p.stat_energy_from) : null),
        ...p.type === "solar" ? {} : o(p)
      });
    }
  const c = [];
  for (const p of (t == null ? void 0 : t.device_consumption) ?? []) {
    if (!p.stat_consumption || n.has(p.stat_consumption)) continue;
    n.add(p.stat_consumption);
    const k = p.name || et($t(e, p.stat_consumption));
    c.push({ name: k, icon: nt(k), energy_entity: p.stat_consumption, power_entity: p.stat_rate ?? Xe(e, p.stat_consumption) });
  }
  return { sources: r, devices: c };
}
function gi(t, e) {
  const s = new Map(e.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (t == null ? void 0 : t.device_consumption) ?? []) {
    const r = s.get(n.stat_consumption), o = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    r && o && !r.parent_id && i.push({ ...r, parent_id: o.id });
  }
  return i;
}
var vi = Object.defineProperty, fi = Object.getOwnPropertyDescriptor, ie = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? fi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && vi(e, s, n), n;
};
let G = class extends T {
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
    return h`<dialog aria-label=${this.heading} @cancel=${(t) => {
      t.preventDefault(), this._fire("closed");
    }}>
      <h2>${this.heading}</h2>
      <div class="body"><slot></slot>${this.error ? h`<div class="err" role="alert">${this.error}</div>` : m}</div>
      <div class="actions">
        ${this.removable ? h`<button class="text danger" ?disabled=${this.busy} @click=${() => this._sure ? this._fire("remove") : this._sure = !0}>${a(this._sure ? "delete_sure" : "delete")}</button>` : m}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${a("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || a("save")}</button>
      </div>
    </dialog>`;
  }
};
G.styles = [
  B,
  ue,
  R`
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
ie([
  _()
], G.prototype, "heading", 2);
ie([
  _()
], G.prototype, "saveLabel", 2);
ie([
  _({ type: Boolean })
], G.prototype, "busy", 2);
ie([
  _({ type: Boolean })
], G.prototype, "canSave", 2);
ie([
  _({ type: Boolean })
], G.prototype, "removable", 2);
ie([
  _()
], G.prototype, "error", 2);
ie([
  z()
], G.prototype, "_sure", 2);
ie([
  ss("dialog")
], G.prototype, "_dialog", 2);
G = ie([
  V("em-dialog")
], G);
var yi = Object.defineProperty, _i = Object.getOwnPropertyDescriptor, Q = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? _i(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && yi(e, s, n), n;
};
let bi = 0;
const Ke = 40;
let I = class extends T {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++bi}`;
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
    const s = Math.min(e.length, Ke) - 1;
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
              <span>${(t == null ? void 0 : t.attributes.friendly_name) ?? this.value}</span>
              <span class="id ${t ? "" : "bad"}">${t ? `${this.value} · ${e(t)}` : a("set.missing", { id: this.value })}</span></button>`}
        ${this.value ? h`<button class="icon" title=${a("pick.clear")} aria-label=${a("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : m}
      </div>
      ${this._open ? h`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(i) => i.preventDefault()}>
        ${s.slice(0, Ke).map((i, n) => h`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${e(i)}</div></div>`)}
        ${s.length > Ke ? h`<div class="foot">${a("pick.more", { n: s.length - Ke })}</div>` : m}
        ${s.length ? m : h`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? h`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : m}
      </div>` : m}
      ${this.helper ? h`<div class="help">${this.helper}</div>` : m}`;
  }
};
I.styles = [
  B,
  ue,
  R`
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
Q([
  _({ attribute: !1 })
], I.prototype, "hass", 2);
Q([
  _()
], I.prototype, "label", 2);
Q([
  _()
], I.prototype, "helper", 2);
Q([
  _({ attribute: !1 })
], I.prototype, "value", 2);
Q([
  _({ attribute: !1 })
], I.prototype, "units", 2);
Q([
  z()
], I.prototype, "_open", 2);
Q([
  z()
], I.prototype, "_query", 2);
Q([
  z()
], I.prototype, "_index", 2);
Q([
  z()
], I.prototype, "_all", 2);
I = Q([
  V("em-entity-picker")
], I);
var $i = Object.defineProperty, xi = Object.getOwnPropertyDescriptor, at = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? xi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && $i(e, s, n), n;
};
let Pe = class extends T {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.label = "";
  }
  render() {
    return h`<button role="switch" aria-label=${this.label} aria-checked=${this.checked ? "true" : "false"} ?disabled=${this.disabled}
      @click=${(t) => {
      t.stopPropagation(), this.checked = !this.checked, this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: !0, composed: !0 }));
    }}></button>`;
  }
};
Pe.styles = [
  B,
  R`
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
at([
  _({ type: Boolean, reflect: !0 })
], Pe.prototype, "checked", 2);
at([
  _({ type: Boolean, reflect: !0 })
], Pe.prototype, "disabled", 2);
at([
  _()
], Pe.prototype, "label", 2);
Pe = at([
  V("em-toggle")
], Pe);
var wi = Object.defineProperty, ki = Object.getOwnPropertyDescriptor, lt = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ki(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && wi(e, s, n), n;
};
let ze = class extends T {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(t, e) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: t, value: e } }));
  }
  _field(t) {
    if (t.show === !1) return m;
    const e = this.data[t.key], s = t.helper ? h`<span class="help">${t.helper}</span>` : m, i = (n) => n.target.value;
    switch (t.kind) {
      case "entity":
        return h`<em-entity-picker .hass=${this.hass} .label=${t.label} .helper=${t.helper ?? ""} .units=${t.units ?? []} .value=${e ?? null} @value-changed=${(n) => this._emit(t.key, n.detail.value)}></em-entity-picker>`;
      case "bool":
        return h`<div class="bool"><span>${t.label}${s}</span><em-toggle .label=${t.label} .checked=${!!e} @change=${(n) => this._emit(t.key, n.detail.checked)}></em-toggle></div>`;
      case "select":
        return h`<label>${t.label}<span class="in"><select @change=${(n) => this._emit(t.key, i(n) || null)}>
          ${t.options.map((n) => h`<option value=${n.value} ?selected=${(e ?? "") === n.value}>${n.label}</option>`)}</select></span>${s}</label>`;
      case "number":
        return h`<label>${t.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${t.step ?? "any"} .value=${e ?? ""}
          @input=${(n) => {
          const r = i(n);
          this._emit(t.key, r === "" || Number.isNaN(Number(r)) ? null : Number(r));
        }} />${t.unit ? h`<span class="unit">${t.unit}</span>` : m}</span>${s}</label>`;
      case "icon":
        return h`<div class="field">${t.label}<div class="icons">${t.icons.map((n) => h`<button type="button" title=${n} aria-label=${n.replace("mdi:", "")} aria-pressed=${n === e ? "true" : "false"} @click=${() => this._emit(t.key, n)}><ha-icon .icon=${n}></ha-icon></button>`)}</div></div>`;
      case "note":
        return h`<div class="field">${t.label}</div>`;
      default:
        return h`<label>${t.label}<span class="in"><input type="text" .value=${e ?? ""} @input=${(n) => this._emit(t.key, i(n))} /></span>${s}</label>`;
    }
  }
  render() {
    return this.fields.map((t) => this._field(t));
  }
};
ze.styles = [
  B,
  ue,
  R`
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
lt([
  _({ attribute: !1 })
], ze.prototype, "hass", 2);
lt([
  _({ attribute: !1 })
], ze.prototype, "fields", 2);
lt([
  _({ attribute: !1 })
], ze.prototype, "data", 2);
ze = lt([
  V("em-form")
], ze);
var Ei = Object.defineProperty, Ai = Object.getOwnPropertyDescriptor, ke = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ai(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Ei(e, s, n), n;
};
let se = class extends T {
  constructor() {
    super(...arguments), this.icon = "", this.heading = "", this.secondary = "", this.value = "", this.clickable = !1, this.variant = "";
  }
  render() {
    return h`<div class="row ${this.clickable ? "click" : ""}" @click=${this._click}>
      ${this.icon ? h`<div class="ic"><ha-icon .icon=${this.icon}></ha-icon></div>` : m}
      <div class="text">
        <div class="h">${this.heading}</div>
        ${this.secondary ? h`<div class="s">${this.secondary}</div>` : m}
      </div>
      ${this.value ? h`<div class="v">${this.value}</div>` : m}
      <slot></slot>
      ${this.clickable ? h`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : m}
    </div>`;
  }
  _click() {
    this.clickable && this.dispatchEvent(new CustomEvent("row-click", { bubbles: !0, composed: !0 }));
  }
};
se.styles = [
  B,
  R`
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
ke([
  _()
], se.prototype, "icon", 2);
ke([
  _()
], se.prototype, "heading", 2);
ke([
  _()
], se.prototype, "secondary", 2);
ke([
  _()
], se.prototype, "value", 2);
ke([
  _({ type: Boolean })
], se.prototype, "clickable", 2);
ke([
  _({ reflect: !0 })
], se.prototype, "variant", 2);
se = ke([
  V("em-list-row")
], se);
var Si = Object.defineProperty, Mi = Object.getOwnPropertyDescriptor, ne = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Mi(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && Si(e, s, n), n;
};
const Et = ["W", "kW", "MW", "mW"], ls = ["kWh", "Wh", "MWh", "GJ", "MJ"], Oi = ["m³", "L", "ft³", "CCF", "gal", ...ls], Pi = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...Et];
let Z = class extends T {
  constructor() {
    super(...arguments), this.noStats = [], this._edit = null, this._busy = !1, this._error = "", this._import = null, this._pending = {};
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
    const { collection: t, data: e } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (g, d, p) => ({ key: g, kind: "entity", label: d, helper: p, units: ls }), n = (g, d, p) => ({ key: g, kind: "entity", label: d, helper: p, units: Et });
    if (t === "devices") {
      const g = this.config.devices.filter((d) => d.id !== e.id && d.parent_id !== e.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: e.icon && !bt.includes(e.icon) ? [e.icon, ...bt] : bt },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: g.length > 0, options: [{ value: "", label: a("f.none") }, ...g.map((d) => ({ value: d.id, label: d.name }))] }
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
    const r = e.kind, o = r === "grid", l = o || r === "solar", c = (g, d) => ({ key: g, kind: "number", label: d, unit: is(), show: !(g === "price" && r === "solar") && (g === "price" || o) }), v = (g, d, p) => ({ key: g, kind: "entity", label: d, helper: p, units: this._priceUnits(), show: !(g === "price_entity" && r === "solar") && (g === "price_entity" || o) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((g) => ({ value: g, label: a(`kind.${g}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), o ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: Pi },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: o && !!e.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: o },
      l ? i("energy_entity", a(o ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: Oi },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: o },
      c("price", a("f.price", { unit: l ? "kWh" : "m³" })),
      v("price_entity", a("f.price_entity"), a("f.price_entity.help")),
      c("export_price", a("f.export_price")),
      v("export_price_entity", a("f.export_price_entity"))
    ];
  }
  _priceUnits() {
    const t = new Set(Object.values(this.hass.states).map((e) => e.attributes.unit_of_measurement).filter((e) => typeof e == "string" && /\/(kWh|m³|L)$/.test(e)));
    return t.size ? [...t] : [];
  }
  /** Fill in what follows from the sensor: name, icon, and the power sensor that belongs to a meter. */
  _change(t, e) {
    var r;
    const { collection: s, data: i } = this._edit, n = { ...i, [t]: e };
    if (e && (t === "power_entity" || t === "energy_entity") && s !== "phases") {
      const o = (r = this.hass.states[e]) == null ? void 0 : r.attributes.friendly_name;
      !n.name && o && (n.name = et(o)), t === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = Xe(this.hass, e));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === nt(i.name)) && (n.icon = nt(n.name)), this._edit = { collection: s, data: n };
  }
  get _canSave() {
    var i;
    const { collection: t, data: e } = this._edit;
    return Object.entries(e).some(([n, r]) => n.endsWith("_entity") && !n.includes("price") && r) && (t === "sources" || !!((i = e.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: t, data: e } = this._edit, s = { ...e };
    t === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(Ge(this.hass, t, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: t, data: e } = this._edit;
    await this._run(Rs(this.hass, t, e.id)) && (this._edit = null);
  }
  _move(t, e, s) {
    const i = this.config[t].map((n) => n.id);
    [i[e], i[e + s]] = [i[e + s], i[e]], this._run(Us(this.hass, t, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let t = null;
    try {
      t = await Is(this.hass);
    } catch {
    }
    this._import = { prefs: t, found: mi(t, this.hass, this.config, (e) => a(`kind.${e}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: t, found: e, off: s } = this._import, i = e.sources.filter((r, o) => !s.has(`s${o}`)), n = e.devices.filter((r, o) => !s.has(`d${o}`));
    if (!(i.length && !await this._run(Ge(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(Ge(this.hass, "devices", n))) return;
        const r = gi(t, this.config.devices);
        if (r.length && !await this._run(Ge(this.hass, "devices", r))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: t, off: e, prefs: s } = this._import, i = t.sources.length + t.devices.length, n = (o) => {
      const l = new Set(e);
      l.delete(o) || l.add(o), this._import = { ...this._import, off: l };
    }, r = (o, l, c) => h`<label class="pick"><input type="checkbox" .checked=${!e.has(o)} @change=${() => n(o)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? m : h`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return h`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > e.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${t.sources.length ? h`<h3>${a("set.sources")}</h3>${t.sources.map((o, l) => r(`s${l}`, wt[o.kind], o))}` : m}
      ${t.devices.length ? h`<h3>${a("set.devices")}</h3>${t.devices.map((o, l) => r(`d${l}`, ot(o), o))}` : m}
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
    return h`<section class="card pad">
      <h2>${a(`set.${t}`)}</h2>
      <p class="text">${a(`set.${t}_text`)}</p>
      ${i.length ? h`<div class="rows">${i.map((n, r) => {
      var c;
      const o = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((v) => v.id === n.parent_id)) == null ? void 0 : c.name : null;
      return h`<em-list-row .icon=${e(n)} .heading=${n.name} .secondary=${l ? `${o.text} (${a("dev.behind", { name: l })})` : o.text} .variant=${o.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: t, data: { ...n } };
      }}>
          <span class="move" @click=${(v) => v.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${r === 0 || this._busy} @click=${() => this._move(t, r, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${r === i.length - 1 || this._busy} @click=${() => this._move(t, r, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : m}
      <div><button class="outline" @click=${() => this.add(t)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  _general() {
    const t = this.config.settings;
    return h`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...t, _min: t.peak_min_w / 1e3 }} .fields=${[
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: Et },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(e) => this._setting(e.detail.key, e.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var r;
    const t = ((r = this.live) == null ? void 0 : r.month) ?? this.config.live.month, [e, s] = t.split("-").map(Number), i = Array.from({ length: 11 }, (o, l) => new Date(Date.UTC(e, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), n = (this.live ?? this.config.live).months;
    return h`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((o) => h`<label>${(/* @__PURE__ */ new Date(`${o}-15T12:00:00Z`)).toLocaleDateString(it(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[o] ? String(n[o].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(Ls(this.hass, o, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(t, e) {
    Object.assign(this._pending, t === "_min" ? { peak_min_w: Math.round((e ?? 0) * 1e3) } : { [t]: e }), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      const s = this._pending;
      this._pending = {}, this._run(Ws(this.hass, s));
    }, 600);
  }
  render() {
    const t = this._edit, e = t && !t.data.id, s = (t == null ? void 0 : t.collection) === "sources" ? "source" : (t == null ? void 0 : t.collection) === "phases" ? "phase" : "device";
    return h`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || wt[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", ot, a("set.add_device"))}
          ${this._peaks()}
        </div>
      </div>
      ${t ? h`<em-dialog .heading=${e ? a(`set.new_${s}`) : t.data.name || a("set.edit")} .saveLabel=${e ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!e}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${t.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : m}
      ${this._import ? this._importDialog() : m}`;
  }
};
Z.styles = [
  B,
  ue,
  R`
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
ne([
  _({ attribute: !1 })
], Z.prototype, "hass", 2);
ne([
  _({ attribute: !1 })
], Z.prototype, "config", 2);
ne([
  _({ attribute: !1 })
], Z.prototype, "live", 2);
ne([
  _({ attribute: !1 })
], Z.prototype, "noStats", 2);
ne([
  z()
], Z.prototype, "_edit", 2);
ne([
  z()
], Z.prototype, "_busy", 2);
ne([
  z()
], Z.prototype, "_error", 2);
ne([
  z()
], Z.prototype, "_import", 2);
Z = ne([
  V("em-settings")
], Z);
var zi = Object.defineProperty, Ci = Object.getOwnPropertyDescriptor, F = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ci(e, s) : e, r = t.length - 1, o; r >= 0; r--)
    (o = t[r]) && (n = (i ? o(e, s, n) : o(n)) || n);
  return i && n && zi(e, s, n), n;
};
const ji = 6e4;
let L = class extends T {
  constructor() {
    super(...arguments), this.narrow = !1, this._model = null, this._tab = "overview", this._save = "", this._error = "", this._statsError = "", this._noStats = [], this._started = !1, this._load = 0, this._visible = () => {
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
    var t;
    super.disconnectedCallback(), document.removeEventListener("visibilitychange", this._visible), (t = this._unsub) == null || t.call(this), this._unsub = void 0, window.clearInterval(this._timer), this._started = !1;
  }
  async _start() {
    this._started = !0, qs(this.hass.language), Vs(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, ji);
    try {
      this._setConfig(await Ts(this.hass));
      const t = await Hs(this.hass, (e) => this._live = e);
      this.isConnected ? this._unsub = t : t();
    } catch (t) {
      this._error = (t == null ? void 0 : t.message) ?? String(t);
    }
  }
  _setConfig(t) {
    this._error = "", this._config = t, this._live = t.live, this._refresh();
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const t = this._config;
    if (!t) return;
    const e = ++this._load, s = Zs(t), i = this.hass.config.time_zone, n = Date.now(), r = Ks(n, i);
    try {
      const [o, l, c] = await Promise.all([
        vt(this.hass, s, new Date(r.fine), "5minute"),
        vt(this.hass, s, new Date(r.hourly), "hour"),
        vt(this.hass, s, new Date(r.daily), "day")
      ]);
      if (e !== this._load) return;
      const v = new Date(n).toLocaleDateString(it(), { month: "long", timeZone: i });
      this._model = Qs(t, { fine: o, hourly: l, daily: c }, n, i, v, (g) => Ve(this.hass.states, g)), this._noStats = s.filter((g) => !o[g] && !l[g] && !c[g]), this._statsError = "";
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
    return h`<div class="card empty"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2>${a("empty.title")}</h2>
      <div class="muted">${a(t ? "empty.text" : "empty.user")}</div>
      ${t ? h`<div class="actions"><button class="filled" @click=${() => this._setup("import")}>${a("empty.import")}</button>
        <button class="outline" @click=${() => this._setup("manual")}>${a("empty.manual")}</button></div>` : m}</div>`;
  }
  render() {
    var i, n;
    const t = this._config, e = (n = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : n.is_admin, s = t && !t.sources.length && !t.devices.length && !t.phases.length;
    return h`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? h`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : m}
        <h1>EnergyMind</h1>
        ${this._save ? h`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>${a(`save.${this._save}`)}</span>` : m}
      </div>
      ${e ? h`<nav>${["overview", "settings"].map((r) => h`<button aria-current=${this._tab === r ? "page" : "false"} @click=${() => this._tab = r}>${a(`tab.${r}`)}</button>`)}</nav>` : m}</div>
      <main>
        ${t && t.version !== "0.1.0" ? h`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : m}
        ${this._error || this._statsError ? h`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : m}
        ${t ? this._tab === "settings" ? h`<em-settings .hass=${this.hass} .config=${t} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(r) => {
      this._flash("saved"), this._setConfig(r.detail);
    }}></em-settings>` : s ? this._empty() : h`<em-overview .hass=${this.hass} .config=${t} .live=${this._live} .model=${this._model}></em-overview>` : m}
      </main>`;
  }
};
L.styles = [
  B,
  ue,
  R`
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
F([
  _({ attribute: !1 })
], L.prototype, "hass", 2);
F([
  _({ type: Boolean })
], L.prototype, "narrow", 2);
F([
  z()
], L.prototype, "_config", 2);
F([
  z()
], L.prototype, "_live", 2);
F([
  z()
], L.prototype, "_model", 2);
F([
  z()
], L.prototype, "_tab", 2);
F([
  z()
], L.prototype, "_save", 2);
F([
  z()
], L.prototype, "_error", 2);
F([
  z()
], L.prototype, "_statsError", 2);
F([
  z()
], L.prototype, "_noStats", 2);
F([
  ss("em-settings")
], L.prototype, "_settings", 2);
L = F([
  V("energymind-panel")
], L);
export {
  L as EnergyMindPanel
};
