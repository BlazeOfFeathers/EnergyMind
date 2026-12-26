/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const rt = globalThis, Dt = rt.ShadowRoot && (rt.ShadyCSS === void 0 || rt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Nt = Symbol(), Lt = /* @__PURE__ */ new WeakMap();
let ts = class {
  constructor(e, s, i) {
    if (this._$cssResult$ = !0, i !== Nt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = s;
  }
  get styleSheet() {
    let e = this.o;
    const s = this.t;
    if (Dt && e === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (e = Lt.get(s)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Lt.set(s, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const _s = (t) => new ts(typeof t == "string" ? t : t + "", void 0, Nt), V = (t, ...e) => {
  const s = t.length === 1 ? t[0] : e.reduce((i, n, o) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + t[o + 1], t[0]);
  return new ts(s, t, Nt);
}, bs = (t, e) => {
  if (Dt) t.adoptedStyleSheets = e.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of e) {
    const i = document.createElement("style"), n = rt.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, t.appendChild(i);
  }
}, Ht = Dt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let s = "";
  for (const i of e.cssRules) s += i.cssText;
  return _s(s);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: $s, defineProperty: xs, getOwnPropertyDescriptor: ws, getOwnPropertyNames: ks, getOwnPropertySymbols: Es, getPrototypeOf: Ss } = Object, ve = globalThis, It = ve.trustedTypes, As = It ? It.emptyScript : "", $t = ve.reactiveElementPolyfillSupport, Ve = (t, e) => t, ct = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? As : null;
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
} }, Tt = (t, e) => !$s(t, e), Vt = { attribute: !0, type: String, converter: ct, reflect: !1, useDefault: !1, hasChanged: Tt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ve.litPropertyMetadata ?? (ve.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let ze = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, s = Vt) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(e, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(e, i, s);
      n !== void 0 && xs(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, s, i) {
    const { get: n, set: o } = ws(this.prototype, e) ?? { get() {
      return this[s];
    }, set(r) {
      this[s] = r;
    } };
    return { get: n, set(r) {
      const l = n == null ? void 0 : n.call(this);
      o == null || o.call(this, r), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Vt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ve("elementProperties"))) return;
    const e = Ss(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ve("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ve("properties"))) {
      const s = this.properties, i = [...ks(s), ...Es(s)];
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
      for (const n of i) s.unshift(Ht(n));
    } else e !== void 0 && s.push(Ht(e));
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
    return bs(e, this.constructor.elementStyles), e;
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
    var o;
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const r = (((o = i.converter) == null ? void 0 : o.toAttribute) !== void 0 ? i.converter : ct).toAttribute(s, i.type);
      this._$Em = e, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(e, s) {
    var o, r;
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((o = l.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? l.converter : ct;
      this._$Em = n;
      const g = c.fromAttribute(s, l.type);
      this[n] = g ?? ((r = this._$Ej) == null ? void 0 : r.get(n)) ?? g, this._$Em = null;
    }
  }
  requestUpdate(e, s, i, n = !1, o) {
    var r;
    if (e !== void 0) {
      const l = this.constructor;
      if (n === !1 && (o = this[e]), i ?? (i = l.getPropertyOptions(e)), !((i.hasChanged ?? Tt)(o, s) || i.useDefault && i.reflect && o === ((r = this._$Ej) == null ? void 0 : r.get(e)) && !this.hasAttribute(l._$Eu(e, i)))) return;
      this.C(e, s, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, s, { useDefault: i, reflect: n, wrapped: o }, r) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, r ?? s ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (s = void 0), this._$AL.set(e, s)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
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
        for (const [o, r] of this._$Ep) this[o] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, r] of n) {
        const { wrapped: l } = r, c = this[o];
        l !== !0 || this._$AL.has(o) || c === void 0 || this.C(o, void 0, r, c);
      }
    }
    let e = !1;
    const s = this._$AL;
    try {
      e = this.shouldUpdate(s), e ? (this.willUpdate(s), (i = this._$EO) == null || i.forEach((n) => {
        var o;
        return (o = n.hostUpdate) == null ? void 0 : o.call(n);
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
ze.elementStyles = [], ze.shadowRootOptions = { mode: "open" }, ze[Ve("elementProperties")] = /* @__PURE__ */ new Map(), ze[Ve("finalized")] = /* @__PURE__ */ new Map(), $t == null || $t({ ReactiveElement: ze }), (ve.reactiveElementVersions ?? (ve.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Be = globalThis, Bt = (t) => t, ht = Be.trustedTypes, Ft = ht ? ht.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, ss = "$lit$", ge = `lit$${Math.random().toFixed(9).slice(2)}$`, is = "?" + ge, Ms = `<${is}>`, Se = document, qe = () => Se.createComment(""), Ge = (t) => t === null || typeof t != "object" && typeof t != "function", Wt = Array.isArray, Os = (t) => Wt(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", xt = `[ 	
\f\r]`, Ue = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, qt = /-->/g, Gt = />/g, xe = RegExp(`>|${xt}(?:([^\\s"'>=/]+)(${xt}*=${xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Zt = /'/g, Kt = /"/g, ns = /^(?:script|style|textarea|title)$/i, os = (t) => (e, ...s) => ({ _$litType$: t, strings: e, values: s }), p = os(1), zt = os(2), Ce = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Jt = /* @__PURE__ */ new WeakMap(), ke = Se.createTreeWalker(Se, 129);
function rs(t, e) {
  if (!Wt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ft !== void 0 ? Ft.createHTML(e) : e;
}
const Ps = (t, e) => {
  const s = t.length - 1, i = [];
  let n, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = Ue;
  for (let l = 0; l < s; l++) {
    const c = t[l];
    let g, v, d = -1, h = 0;
    for (; h < c.length && (r.lastIndex = h, v = r.exec(c), v !== null); ) h = r.lastIndex, r === Ue ? v[1] === "!--" ? r = qt : v[1] !== void 0 ? r = Gt : v[2] !== void 0 ? (ns.test(v[2]) && (n = RegExp("</" + v[2], "g")), r = xe) : v[3] !== void 0 && (r = xe) : r === xe ? v[0] === ">" ? (r = n ?? Ue, d = -1) : v[1] === void 0 ? d = -2 : (d = r.lastIndex - v[2].length, g = v[1], r = v[3] === void 0 ? xe : v[3] === '"' ? Kt : Zt) : r === Kt || r === Zt ? r = xe : r === qt || r === Gt ? r = Ue : (r = xe, n = void 0);
    const k = r === xe && t[l + 1].startsWith("/>") ? " " : "";
    o += r === Ue ? c + Ms : d >= 0 ? (i.push(g), c.slice(0, d) + ss + c.slice(d) + ge + k) : c + ge + (d === -2 ? l : k);
  }
  return [rs(t, o + (t[s] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Ze {
  constructor({ strings: e, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let o = 0, r = 0;
    const l = e.length - 1, c = this.parts, [g, v] = Ps(e, s);
    if (this.el = Ze.createElement(g, i), ke.currentNode = this.el.content, s === 2 || s === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (n = ke.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const d of n.getAttributeNames()) if (d.endsWith(ss)) {
          const h = v[r++], k = n.getAttribute(d).split(ge), m = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: o, name: m[2], strings: k, ctor: m[1] === "." ? Cs : m[1] === "?" ? js : m[1] === "@" ? Ds : gt }), n.removeAttribute(d);
        } else d.startsWith(ge) && (c.push({ type: 6, index: o }), n.removeAttribute(d));
        if (ns.test(n.tagName)) {
          const d = n.textContent.split(ge), h = d.length - 1;
          if (h > 0) {
            n.textContent = ht ? ht.emptyScript : "";
            for (let k = 0; k < h; k++) n.append(d[k], qe()), ke.nextNode(), c.push({ type: 2, index: ++o });
            n.append(d[h], qe());
          }
        }
      } else if (n.nodeType === 8) if (n.data === is) c.push({ type: 2, index: o });
      else {
        let d = -1;
        for (; (d = n.data.indexOf(ge, d + 1)) !== -1; ) c.push({ type: 7, index: o }), d += ge.length - 1;
      }
      o++;
    }
  }
  static createElement(e, s) {
    const i = Se.createElement("template");
    return i.innerHTML = e, i;
  }
}
function je(t, e, s = t, i) {
  var r, l;
  if (e === Ce) return e;
  let n = i !== void 0 ? (r = s._$Co) == null ? void 0 : r[i] : s._$Cl;
  const o = Ge(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== o && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), o === void 0 ? n = void 0 : (n = new o(t), n._$AT(t, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (e = je(t, n._$AS(t, e.values), n, i)), e;
}
class zs {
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? Se).importNode(s, !0);
    ke.currentNode = n;
    let o = ke.nextNode(), r = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let g;
        c.type === 2 ? g = new Qe(o, o.nextSibling, this, e) : c.type === 1 ? g = new c.ctor(o, c.name, c.strings, this, e) : c.type === 6 && (g = new Ns(o, this, e)), this._$AV.push(g), c = i[++l];
      }
      r !== (c == null ? void 0 : c.index) && (o = ke.nextNode(), r++);
    }
    return ke.currentNode = Se, n;
  }
  p(e) {
    let s = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, s), s += i.strings.length - 2) : i._$AI(e[s])), s++;
  }
}
class Qe {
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
    e = je(this, e, s), Ge(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== Ce && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Os(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && Ge(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Se.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var o;
    const { values: s, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Ze.createElement(rs(i.h, i.h[0]), this.options)), i);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === n) this._$AH.p(s);
    else {
      const r = new zs(n, this), l = r.u(this.options);
      r.p(s), this.T(l), this._$AH = r;
    }
  }
  _$AC(e) {
    let s = Jt.get(e.strings);
    return s === void 0 && Jt.set(e.strings, s = new Ze(e)), s;
  }
  k(e) {
    Wt(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const o of e) n === s.length ? s.push(i = new Qe(this.O(qe()), this.O(qe()), this, this.options)) : i = s[n], i._$AI(o), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(e = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); e !== this._$AB; ) {
      const n = Bt(e).nextSibling;
      Bt(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var s;
    this._$AM === void 0 && (this._$Cv = e, (s = this._$AP) == null || s.call(this, e));
  }
}
class gt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, s, i, n, o) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = s, this._$AM = n, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, s = this, i, n) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = je(this, e, s, 0), r = !Ge(e) || e !== this._$AH && e !== Ce, r && (this._$AH = e);
    else {
      const l = e;
      let c, g;
      for (e = o[0], c = 0; c < o.length - 1; c++) g = je(this, l[i + c], s, c), g === Ce && (g = this._$AH[c]), r || (r = !Ge(g) || g !== this._$AH[c]), g === u ? e = u : e !== u && (e += (g ?? "") + o[c + 1]), this._$AH[c] = g;
    }
    r && !n && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Cs extends gt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class js extends gt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class Ds extends gt {
  constructor(e, s, i, n, o) {
    super(e, s, i, n, o), this.type = 5;
  }
  _$AI(e, s = this) {
    if ((e = je(this, e, s, 0) ?? u) === Ce) return;
    const i = this._$AH, n = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== u && (i === u || n);
    n && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var s;
    typeof this._$AH == "function" ? this._$AH.call(((s = this.options) == null ? void 0 : s.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ns {
  constructor(e, s, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = s, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    je(this, e);
  }
}
const wt = Be.litHtmlPolyfillSupport;
wt == null || wt(Ze, Qe), (Be.litHtmlVersions ?? (Be.litHtmlVersions = [])).push("3.3.3");
const Ts = (t, e, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const o = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new Qe(e.insertBefore(qe(), o), o, void 0, s ?? {});
  }
  return n._$AI(t), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ee = globalThis;
class U extends ze {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ts(s, this.renderRoot, this.renderOptions);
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
    return Ce;
  }
}
var es;
U._$litElement$ = !0, U.finalized = !0, (es = Ee.litElementHydrateSupport) == null || es.call(Ee, { LitElement: U });
const kt = Ee.litElementPolyfillSupport;
kt == null || kt({ LitElement: U });
(Ee.litElementVersions ?? (Ee.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = (t) => (e, s) => {
  s !== void 0 ? s.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ws = { attribute: !0, type: String, converter: ct, reflect: !1, hasChanged: Tt }, Rs = (t = Ws, e, s) => {
  const { kind: i, metadata: n } = s;
  let o = globalThis.litPropertyMetadata.get(n);
  if (o === void 0 && globalThis.litPropertyMetadata.set(n, o = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(s.name, t), i === "accessor") {
    const { name: r } = s;
    return { set(l) {
      const c = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(r, c, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, t, l), l;
    } };
  }
  if (i === "setter") {
    const { name: r } = s;
    return function(l) {
      const c = this[r];
      e.call(this, l), this.requestUpdate(r, c, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function y(t) {
  return (e, s) => typeof s == "object" ? Rs(t, e, s) : ((i, n, o) => {
    const r = n.hasOwnProperty(o);
    return n.constructor.createProperty(o, i), r ? Object.getOwnPropertyDescriptor(n, o) : void 0;
  })(t, e, s);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function j(t) {
  return y({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Us = (t, e, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof e != "object" && Object.defineProperty(t, e, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function as(t, e) {
  return (s, i, n) => {
    const o = (r) => {
      var l;
      return ((l = r.renderRoot) == null ? void 0 : l.querySelector(t)) ?? null;
    };
    return Us(s, i, { get() {
      return o(this);
    } });
  };
}
const ye = (t, e, s = {}) => t.connection.sendMessagePromise({ type: e, ...s }), Ls = (t) => ye(t, "energymind/config"), Hs = (t, e) => ye(t, "energymind/settings/save", { settings: e }), et = (t, e, s) => ye(t, "energymind/items/save", { collection: e, items: s }), Is = (t, e, s) => ye(t, "energymind/items/delete", { collection: e, item_id: s }), Vs = (t, e, s) => ye(t, "energymind/items/reorder", { collection: e, order: s }), Bs = (t, e, s) => ye(t, "energymind/peaks/set", { month: e, w: s }), Fs = (t, e) => t.connection.subscribeMessage(e, { type: "energymind/subscribe" }), qs = (t) => ye(t, "energy/get_prefs"), tt = (t, e, s, i, n) => e.length ? ye(t, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...n ? { end_time: n.toISOString() } : {},
  statistic_ids: e,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let We = "nl-BE", Ke = "EUR";
const Gs = (t, e) => {
  We = t.toLowerCase().startsWith("nl") ? "nl-BE" : t || "en-GB", Ke = e || "EUR";
}, dt = () => We, S = (t, e = 0) => t == null || !Number.isFinite(t) ? "–" : t.toLocaleString(We, { minimumFractionDigits: e, maximumFractionDigits: e }), Zs = (t, e, s = "long") => (/* @__PURE__ */ new Date(`${t}-15T12:00:00Z`)).toLocaleDateString(We, { month: s, ...t.startsWith(e) || s === "short" ? {} : { year: "numeric" } }), Ks = (t) => {
  const e = Math.round(t * 100);
  return e === 0 ? "= 0%" : `${e > 0 ? "▲" : "▼"} ${S(Math.abs(e))}%`;
}, Yt = (t) => {
  if (t == null || !Number.isFinite(t)) return "–";
  try {
    return t.toLocaleString(We, { style: "currency", currency: Ke });
  } catch {
    return `${Ke} ${S(t, 2)}`;
  }
}, ls = () => {
  try {
    return new Intl.NumberFormat(We, { style: "currency", currency: Ke }).formatToParts(0).find((t) => t.type === "currency").value;
  } catch {
    return Ke;
  }
}, cs = (t) => t != null && Math.abs(t) >= 1e4 ? [S(t / 1e3, 1), "kW"] : [S(t), "W"], J = (t) => cs(t).join(" ").replace(/^– .*/, "–"), Rt = (t) => Math.abs(t) >= 100 ? 0 : Math.abs(t) >= 10 ? 1 : 2, re = (t) => t == null ? "–" : `${S(t, Rt(t))} kWh`, Js = (t, e) => t == null ? "–" : e && t < 1 ? `${S(t * 1e3)} l` : `${S(t, Rt(t))} m³`, hs = {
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
}, Ys = {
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
let ds = hs;
const Qs = (t) => {
  ds = t != null && t.toLowerCase().startsWith("nl") ? hs : Ys;
}, a = (t, e = {}) => Object.entries(e).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), ds[t] ?? t), Qt = /* @__PURE__ */ new Map(), Xs = (t) => {
  let e = Qt.get(t);
  return e || (e = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), Qt.set(t, e)), e;
}, De = (t, e) => {
  const s = {};
  for (const i of Xs(e).formatToParts(t)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, ce = (t, e, s, i) => {
  const n = Date.UTC(t, e - 1, s);
  let o = n;
  for (let r = 0; r < 2; r++) {
    const l = De(o, i);
    o += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return o;
}, Et = (t, e) => {
  const s = De(t, e);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, ie = 36e5, we = 3e5, se = (t) => t.reduce((e, s) => e + (s ?? 0), 0), st = (t, e) => Array.from({ length: e }, (s, i) => t.length ? t.reduce((n, o) => o[i] === null ? n : (n ?? 0) + o[i], null) : 0), it = (t, e, s) => t.map((i, n) => i === null ? null : s(i, e[n] ?? 0)), He = (t) => ({ energy: t.energy_entity, power: t.power_entity, sign: t.power_inverted ? -1 : 1, clip: !0 }), Ie = (t) => t.export_energy_entity || t.export_power_entity ? { energy: t.export_energy_entity, power: t.export_power_entity, clip: !0 } : { energy: null, power: t.energy_entity ? null : t.power_entity, sign: t.power_inverted ? 1 : -1, clip: !0 }, le = (t) => ({ energy: t.energy_entity, power: t.power_entity, clip: !0 }), ae = (t) => ({ energy: t.energy_entity, power: null }), ei = (t) => {
  const e = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && e.add(n);
  };
  for (const i of t.sources)
    i.kind === "grid" ? (s(He(i)), s(Ie(i))) : s(i.kind === "solar" ? le(i) : ae(i)), i.price_entity && e.add(i.price_entity), i.export_price_entity && e.add(i.export_price_entity);
  for (const i of [...t.devices, ...t.phases]) s(le(i));
  return [...e];
}, ti = (t, e) => {
  const s = De(t, e);
  return {
    fine: Math.floor(t / ie) * ie - ie,
    hourly: ce(s.year, s.month, s.day - 7, e),
    daily: ce(s.year, s.month - 1, 1, e)
  };
}, ps = 12, si = (t, e) => {
  const s = De(t, e);
  return { from: ce(s.year, s.month - ps, 1, e), to: ce(s.year, s.month - 1, 1, e) };
}, St = (t, e) => {
  const s = Math.min(e.day, t.length);
  let i = 0;
  for (let n = 0; n < s; n++) {
    if (t[n] === null) return null;
    i += t[n] * (n + 1 === e.day ? e.part : 1);
  }
  return i;
}, Fe = (t, e) => e && e > 5e-3 ? t / e - 1 : null, At = (t) => Object.fromEntries(Object.entries(t).map(([e, s]) => [e, new Map(s.map((i) => [i.start, i]))]));
class ii {
  constructor(e, s) {
    this.now = s, this.fine = At(e.fine), this.hourly = At(e.hourly), this.daily = At(e.daily);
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
    var o;
    const i = this.row(e, (o = this.hourly[e.energy ?? e.power]) == null ? void 0 : o.get(s), 1);
    if (i !== null) return i;
    let n = null;
    for (let r = s; r < Math.min(s + ie, this.now); r += we) {
      const l = this.fineValue(e, r);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(e, s, i) {
    var n;
    return this.row(e, (n = this.daily[e.energy ?? e.power]) == null ? void 0 : n.get(s), (i - s) / ie);
  }
  /** Average of a price sensor over a period; the nearest earlier value when it has a gap. */
  mean(e, s, i) {
    var o;
    const n = (i === "month" ? this.daily : this.hourly)[e];
    return ((o = n == null ? void 0 : n.get(s.start)) == null ? void 0 : o.mean) ?? null;
  }
}
const ni = (t, e) => Array.from({ length: Math.round((e - t) / ie) }, (s, i) => t + i * ie);
function oi(t, e, s, i, n, o) {
  const r = new ii(e, s), l = De(s, i), c = ce(l.year, l.month, l.day, i), g = ce(l.year, l.month, l.day + 1, i), v = ni(c, g), d = new Date(Date.UTC(l.year, l.month, 0)).getUTCDate(), h = ($) => ce(l.year, l.month, $, i), k = Math.floor(s / we) * we, m = {
    now: Array.from({ length: 12 }, ($, x) => {
      const w = k - (12 - x) * we;
      return { start: w, end: w + we, tick: x % 2 ? Et(w + we, i) : "", title: `${Et(w, i)}–${Et(w + we, i)}` };
    }),
    day: v.map(($) => {
      const x = De($, i).hour;
      return { start: $, end: $ + ie, tick: x % 3 === 0 ? `${x}` : "", title: `${x}:00–${(x + 1) % 24}:00` };
    }),
    month: Array.from({ length: d }, ($, x) => ({
      start: h(x + 1),
      end: h(x + 2),
      tick: x === 0 || (x + 1) % 5 === 0 ? `${x + 1}` : "",
      title: `${x + 1} ${n}`
    }))
  }, O = ($, x) => !$.energy && !$.power ? m[x].map((w) => w.start <= s ? 0 : null) : x === "now" ? m.now.map((w, D) => r.fineValue($, w.start) ?? (D >= 10 ? null : 0)) : x === "day" ? v.map((w) => w > s ? null : r.hour($, w) ?? 0) : m.month.map((w, D) => w.start > s ? null : D + 1 === l.day ? v.reduce((W, z) => W + (z > s ? 0 : r.hour($, z) ?? 0), 0) : r.day($, w.start, w.end) ?? 0), _ = ($) => t.sources.filter((x) => x.kind === $), b = _("grid"), A = _("solar"), E = t.devices.filter(($) => !$.parent_id), M = ($) => {
    const x = m[$].length, w = (N) => st(N.map((G) => O(G, $)), x).map((G, bt) => m[$][bt].start > s ? null : G), D = Object.fromEntries(t.devices.map((N) => [N.id, O(le(N), $)])), W = w(b.map(He)), z = w(b.map(Ie)), I = w(A.map(le)), te = st(E.map((N) => D[N.id]), x), oe = it(I, z, (N, C) => Math.max(0, N - C)), $e = b.length ? it(W, oe, (N, C) => N + C) : m[$].map((N, C) => N.start > s ? null : te[C]);
    return {
      buckets: m[$],
      import: W,
      export: z,
      solar: I,
      house: $e,
      solarUsed: oe,
      gas: w(_("gas").map(ae)),
      water: w(_("water").map(ae)),
      devices: D,
      unmeasured: it($e, te, (N, C) => Math.max(0, N - C)),
      phases: Object.fromEntries(t.phases.map((N) => [N.id, O(le(N), $)]))
    };
  }, f = { now: M("now"), day: M("day"), month: M("month") }, P = Object.fromEntries(["now", "day", "month"].map(($) => {
    const x = f[$], w = (D) => Object.fromEntries(Object.entries(D).map(([W, z]) => [W, se(z)]));
    return [$, {
      import: se(x.import),
      export: se(x.export),
      solar: se(x.solar),
      house: se(x.house),
      solarUsed: se(x.solarUsed),
      gas: se(x.gas),
      water: se(x.water),
      devices: w(x.devices),
      unmeasured: se(x.unmeasured),
      phases: w(x.phases)
    }];
  })), L = ($, x, w, D) => x ? r.mean(x, w, D) ?? o(x) : $, H = ($, x, w, D = !1) => {
    let W = null;
    for (const z of $)
      O(x(z), w).forEach((I, te) => {
        const oe = D ? L(z.export_price, z.export_price_entity, m[w][te], w) : L(z.price, z.price_entity, m[w][te], w);
        I !== null && oe !== null && (W = (W ?? 0) + I * oe);
      });
    return W;
  }, be = ($) => {
    const x = H(b, He, $), w = P[$].import, D = b.find((I) => I.price !== null || I.price_entity), W = x !== null && w > 0.01 ? x / w : D ? L(D.price, D.price_entity, m[$][0], $) : null, z = H(b, Ie, $, !0);
    return {
      cost: x === null ? null : x - (z ?? 0),
      perKwh: W,
      saved: A.length && W !== null ? P[$].solarUsed * W + (z ?? 0) : null,
      gas: H(_("gas"), ae, $),
      water: H(_("water"), ae, $)
    };
  }, Oe = v.filter(($) => $ <= s).length, yt = (s - v[Oe - 1]) / ie, _t = ($) => {
    let x = 0, w = 0;
    for (let D = 1; D <= 7; D++) {
      const W = ce(l.year, l.month, l.day - D, i);
      let z = null;
      for (let I = 0; I < Oe; I++)
        for (const { ref: te, sign: oe } of $) {
          const $e = r.hour(te, W + I * ie);
          $e !== null && (z = (z ?? 0) + oe * $e * (I === Oe - 1 ? yt : 1));
        }
      z !== null && (x += z, w++);
    }
    return w >= 3 ? x / w : null;
  }, Pe = ($, x = 1) => $.filter((w) => w.energy || w.power).map((w) => ({ ref: w, sign: x })), gs = b.length ? [...Pe(b.map(He)), ...Pe(A.map(le)), ...Pe(b.map(Ie), -1)] : Pe(E.map(le)), vs = {
    house: Fe(P.day.house, _t(gs)),
    gas: Fe(P.day.gas, _t(Pe(_("gas").map(ae)))),
    water: Fe(P.day.water, _t(Pe(_("water").map(ae))))
  }, fs = ($) => {
    const x = new Date(Date.UTC(l.year, l.month - 1 - $, 1)), w = new Date(Date.UTC(l.year, l.month - $, 0)).getUTCDate(), D = Array.from({ length: w + 1 }, (C, G) => ce(l.year, l.month - $, G + 1, i)), W = (C) => D.slice(0, -1).map((G, bt) => C.energy || C.power ? r.day(C, G, D[bt + 1]) : null), z = (C) => C.length ? st(C.map(W), w) : Array(w).fill(null), I = Object.fromEntries(t.devices.map((C) => [C.id, W(le(C))])), te = E.length ? st(E.map((C) => I[C.id]), w) : Array(w).fill(null), oe = z(A.map(le)), $e = z(b.map(Ie)), N = b.length ? z(b.map(He)).map((C, G) => C === null ? null : C + Math.max(0, (oe[G] ?? 0) - ($e[G] ?? 0))) : te;
    return {
      key: x.toISOString().slice(0, 7),
      house: N,
      devices: I,
      unmeasured: it(N, te, (C, G) => Math.max(0, C - G)),
      gas: z(_("gas").map(ae)),
      water: z(_("water").map(ae))
    };
  }, ys = Array.from({ length: ps }, ($, x) => fs(x + 1)).filter(($) => [$.house, $.gas, $.water].some((x) => x.some((w) => w !== null)));
  return {
    ranges: f,
    totals: P,
    hasSun: A.length > 0,
    money: { day: be("day"), month: be("month") },
    compare: { day: vs },
    months: ys,
    today: { key: `${l.year}-${String(l.month).padStart(2, "0")}`, day: l.day, part: (s - c) / (g - c) }
  };
}
const ri = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, Je = (t, e) => {
  const s = e ? t[e] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, Le = (t, e) => {
  const s = Je(t, e);
  return s === null ? null : s * (ri[t[e].attributes.unit_of_measurement] ?? 1);
};
function ai(t, e, s) {
  const i = (m) => {
    const O = (m ?? []).filter((_) => _ !== null);
    return O.length ? O[O.length - 1] * 12e3 : null;
  };
  let n = null, o = 0, r = 0;
  const l = t.sources.filter((m) => m.kind === "grid");
  for (const m of l) {
    const O = Le(e, m.power_entity);
    if (O === null) continue;
    const _ = m.power_inverted ? -O : O;
    n = (n ?? 0) + Math.max(0, _), o += m.export_power_entity ? Math.abs(Le(e, m.export_power_entity) ?? 0) : Math.max(0, -_);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((m) => m.power_entity) && (n = i(c == null ? void 0 : c.import), o = i(c == null ? void 0 : c.export) ?? 0);
  const g = t.sources.filter((m) => m.kind === "solar");
  if (g.some((m) => m.power_entity)) for (const m of g) r += Math.max(0, Le(e, m.power_entity) ?? 0);
  else g.length && (r = i(c == null ? void 0 : c.solar) ?? 0);
  const v = Object.fromEntries(t.devices.map((m) => [m.id, m.power_entity ? Le(e, m.power_entity) : i(c == null ? void 0 : c.devices[m.id])])), d = t.devices.filter((m) => !m.parent_id).reduce((m, O) => m + Math.max(0, v[O.id] ?? 0), 0), h = l.length ? n === null ? null : Math.max(0, n - o + r) : t.devices.length ? d : null, k = Object.fromEntries(t.phases.map((m) => {
    var A;
    const O = Je(e, m.voltage_entity);
    let _ = m.power_entity ? Le(e, m.power_entity) : null, b = Je(e, m.current_entity);
    return b !== null && ((A = e[m.current_entity]) == null ? void 0 : A.attributes.unit_of_measurement) === "mA" && (b /= 1e3), b === null && _ !== null && (b = Math.abs(_) / (O || 230)), _ === null && b !== null && (_ = b * (O || 230)), [m.id, { w: _, a: b, v: O }];
  }));
  return { import: n, export: o, solar: r, house: h, devices: v, unmeasured: h === null ? null : Math.max(0, h - d), phases: k };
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
`, _e = V`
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
`, li = V`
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
`, Ct = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, us = [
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
], Mt = ["mdi:power-plug", ...new Set(us.map(([, t]) => t)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], pt = (t) => {
  var e;
  return ((e = us.find(([s]) => s.test(t))) == null ? void 0 : e[1]) ?? "mdi:power-plug";
}, ut = (t) => t.icon || pt(t.name);
var ci = Object.defineProperty, hi = Object.getOwnPropertyDescriptor, de = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? hi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && ci(e, s, n), n;
};
const di = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let Y = class extends U {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this._at = null, this._sum = (t) => {
      const e = this.stacks.map((s) => s.values[t]);
      return e.every((s) => s == null) ? null : e.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(t) {
    var o;
    const e = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((r) => (r.values[t] ?? 0) > 0).map((r) => `${r.name} ${S(r.values[t], e)}`), i = ((o = this.ghost) == null ? void 0 : o.values[t]) ?? null, n = i === null ? "" : `${this.ghost.name} ${S(i, e)} ${this.unit}`;
    return this._sum(t) === null ? `${this.buckets[t].title}: ${n}` : `${this.buckets[t].title}: ${S(this._sum(t), e)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}${n ? `, ${n}` : ""}`;
  }
  get _digits() {
    return Math.max(0, ...this.buckets.map((e, s) => this._sum(s) ?? 0)) >= 10 ? 1 : 2;
  }
  render() {
    var m, O;
    const t = this.buckets.map((_, b) => this._sum(b)), e = Math.max(0, ...t.map((_) => _ ?? 0)), s = Math.max(e, ...this.buckets.map((_, b) => {
      var A;
      return ((A = this.ghost) == null ? void 0 : A.values[b]) ?? 0;
    })), i = di.find((_) => s / _ <= 5) ?? 1e3, n = Math.max(1, Math.ceil(s / i - 1e-9)) * i, o = Math.max(0, ...(((m = this.below) == null ? void 0 : m.values) ?? []).map((_) => _ ?? 0)), r = o > 5e-4 ? Math.max(o * 1.15, n * 0.05) : 0, l = (_) => `${_ / (n + r) * 100}%`, c = Array.from({ length: Math.round(n / i) + 1 }, (_, b) => b * i), g = i < 0.1 ? 2 : i < 1 ? 1 : 0, v = this.lead && this.stacks[0] ? this.stacks[0].values : t, d = v.reduce((_, b, A) => (b ?? 0) > (v[_] ?? 0) ? A : _, 0), h = this._at !== null && this._at < t.length && (t[this._at] !== null || (((O = this.ghost) == null ? void 0 : O.values[this._at]) ?? null) !== null) ? this._at : null, k = h !== null ? this._read(h) : this.summary || (e > 0 ? a("bars.highest", { v: this._read(d) }) : "");
    return p`
      <div class="out">${k}</div>
      <div class="grid">
        <div class="y"><b>${S(n, g)}</b>${c.map((_) => p`<span style="bottom:${l(r + _)}">${S(_, g)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${k} @pointerleave=${() => this._at = null}>
          ${c.map((_) => p`<div class="line ${_ === 0 ? "zero" : ""}" style="bottom:${l(r + _)}"></div>`)}
          <div class="bars">${this.buckets.map((_, b) => {
      var M, f;
      let A = 0;
      const E = this.stacks.reduce((P, L, H) => (L.values[b] ?? 0) > 0 ? H : P, -1);
      return p`<div class="bar ${h === b ? "on" : ""}" @pointerenter=${() => this._at = b}>
              ${(((M = this.ghost) == null ? void 0 : M.values[b]) ?? 0) > 0 ? p`<i class="ghost" style="bottom:${l(r)};height:${l(this.ghost.values[b])}"></i>` : u}
              ${this.stacks.map((P, L) => {
        const H = P.values[b] ?? 0;
        if (H <= 0) return u;
        const be = p`<i class=${L === E ? "top" : ""} style="bottom:${l(r + A)};height:${l(H)};background:${P.color}"></i>`;
        return A += H, be;
      })}
              ${(((f = this.below) == null ? void 0 : f.values[b]) ?? 0) > 0 ? p`<i class="neg" style="top:${l(n)};height:${l(this.below.values[b])};background:${this.below.color}"></i>` : u}
            </div>`;
    })}</div>
        </div>
        <div></div>
        <div class="x" aria-hidden="true">${this.buckets.map((_) => p`<span>${_.tick}</span>`)}</div>
      </div>`;
  }
};
Y.styles = [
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
  y({ attribute: !1 })
], Y.prototype, "buckets", 2);
de([
  y({ attribute: !1 })
], Y.prototype, "stacks", 2);
de([
  y({ attribute: !1 })
], Y.prototype, "below", 2);
de([
  y({ attribute: !1 })
], Y.prototype, "ghost", 2);
de([
  y()
], Y.prototype, "unit", 2);
de([
  y()
], Y.prototype, "summary", 2);
de([
  y({ type: Boolean })
], Y.prototype, "lead", 2);
de([
  j()
], Y.prototype, "_at", 2);
Y = de([
  F("em-bars")
], Y);
var pi = Object.defineProperty, ui = Object.getOwnPropertyDescriptor, Ut = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ui(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && pi(e, s, n), n;
};
let Ye = class extends U {
  constructor() {
    super(...arguments), this.months = [], this.value = "";
  }
  render() {
    return this.months.length ? p`<select aria-label=${a("cmp.with")} title=${a("cmp.with")}
      @change=${(t) => this.dispatchEvent(new CustomEvent("month-picked", { detail: t.target.value, bubbles: !0, composed: !0 }))}>
      ${this.months.map((t) => p`<option value=${t.key} .selected=${t.key === this.value}>${t.label}</option>`)}
      <option value="" .selected=${this.value === ""}>${a("cmp.off")}</option></select>` : u;
  }
};
Ye.styles = [
  q,
  V`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
Ut([
  y({ attribute: !1 })
], Ye.prototype, "months", 2);
Ut([
  y()
], Ye.prototype, "value", 2);
Ye = Ut([
  F("em-month-select")
], Ye);
var mi = Object.defineProperty, gi = Object.getOwnPropertyDescriptor, Xe = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? gi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && mi(e, s, n), n;
};
let Ae = class extends U {
  constructor() {
    super(...arguments), this.options = [], this.value = null, this.size = "md", this.wrap = !1;
  }
  render() {
    return p`<div class="seg" role="radiogroup">
      ${this.options.map(
      (t) => p`<button role="radio" aria-checked=${t.value === this.value ? "true" : "false"} title=${t.label}
          @click=${(e) => {
        e.stopPropagation(), this._pick(t);
      }}>
          ${t.icon ? p`<ha-icon .icon=${t.icon}></ha-icon>` : u}<span>${t.label}</span>
        </button>`
    )}
    </div>`;
  }
  _pick(t) {
    t.value !== this.value && this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: t.value }, bubbles: !0, composed: !0 }));
  }
};
Ae.styles = [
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
Xe([
  y({ attribute: !1 })
], Ae.prototype, "options", 2);
Xe([
  y({ attribute: !1 })
], Ae.prototype, "value", 2);
Xe([
  y({ reflect: !0 })
], Ae.prototype, "size", 2);
Xe([
  y({ type: Boolean, reflect: !0 })
], Ae.prototype, "wrap", 2);
Ae = Xe([
  F("em-segmented")
], Ae);
var vi = Object.defineProperty, fi = Object.getOwnPropertyDescriptor, R = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? fi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && vi(e, s, n), n;
};
let yi = 0, T = class extends U {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.status = "", this.active = !1, this.now = ["–", ""], this.nowLabel = "", this.day = "", this.month = "", this.average = "", this.values = { now: [], day: [], month: [] }, this.compare = { day: null, month: null }, this.other = [], this.months = [], this.picked = "", this.initial = "day", this._range = "day", this._id = `em-fade-${++yi}`;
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
      return e === 0 ? a("cmp.same_short") : `${e > 0 ? "▲" : "▼"} ${a(e > 0 ? "cmp.more_short" : "cmp.less_short", { pct: `${S(Math.abs(e))}%` })}`;
    const s = a("cmp.usual");
    return e === 0 ? a("cmp.same", { what: s }) : `${e > 0 ? "▲" : "▼"} ${a(e > 0 ? "cmp.more" : "cmp.less", { pct: `${S(Math.abs(e))}%`, what: s })}`;
  }
  _chart() {
    const t = this.values[this._range].filter((o) => o !== null);
    if (t.length < 2) return u;
    const e = this._range === "month" ? this.other.slice(0, t.length) : [], s = Math.max(...t, ...e.map((o) => o ?? 0)) || 1, i = e.map((o, r) => o === null ? "" : `${r && e[r - 1] !== null ? "L" : "M"}${(r / (t.length - 1) * 100).toFixed(2)} ${(70 - o / s * 64).toFixed(2)}`).join(""), n = "M" + t.map((o, r) => `${(r / (t.length - 1) * 100).toFixed(2)} ${(70 - o / s * 64).toFixed(2)}`).join("L");
    return p`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      ${zt`<defs><linearGradient id=${this._id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color=${this.color} stop-opacity="0.38" style="stop-color:${this.color}"></stop>
        <stop offset="1" stop-opacity="0" style="stop-color:${this.color}"></stop></linearGradient></defs>
      <path d="${n}L100 100L0 100Z" fill="url(#${this._id})"></path>
      <path d=${n} fill="none" style="stroke:${this.color}" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
      <path d=${i} fill="none" style="stroke:var(--secondary-text-color)" stroke-width="1.4" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"></path>`}
    </svg>`;
  }
  render() {
    const t = this._note();
    return p`<section class="card" aria-label=${this.name}>
      <div class="top"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2>
        ${this.status ? p`<span class="status ${this.active ? "on" : ""}">${this.status}</span>` : u}</div>
      <div class="figures">
        <div><div class="now"><b>${this.now[0]}</b><span>${this.now[1]}</span></div>${this.nowLabel ? p`<div class="label">${this.nowLabel}</div>` : u}</div>
        <div class="side"><div><div class="label">${a("today")}</div><b>${this.day}</b></div><div><div class="label">${a("this_month")}</div><b>${this.month}</b></div></div>
      </div>
      <div class="chart">${this._chart()}<div class="over">${t ? p`<span class="note">${t}</span>` : u}
        ${this._range === "month" ? p`<em-month-select class="since" .months=${this.months} .value=${this.picked}></em-month-select>` : p`<span class="since">${a(this._range === "now" ? "last_hour" : "since_midnight")}</span>`}</div></div>
      <em-segmented .options=${mt()} .value=${this._range} @value-changed=${(e) => this._range = e.detail.value}></em-segmented>
    </section>`;
  }
};
T.styles = [
  q,
  _e,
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
  y()
], T.prototype, "name", 2);
R([
  y()
], T.prototype, "icon", 2);
R([
  y()
], T.prototype, "color", 2);
R([
  y()
], T.prototype, "status", 2);
R([
  y({ type: Boolean })
], T.prototype, "active", 2);
R([
  y({ attribute: !1 })
], T.prototype, "now", 2);
R([
  y()
], T.prototype, "nowLabel", 2);
R([
  y()
], T.prototype, "day", 2);
R([
  y()
], T.prototype, "month", 2);
R([
  y()
], T.prototype, "average", 2);
R([
  y({ attribute: !1 })
], T.prototype, "values", 2);
R([
  y({ attribute: !1 })
], T.prototype, "compare", 2);
R([
  y({ attribute: !1 })
], T.prototype, "other", 2);
R([
  y({ attribute: !1 })
], T.prototype, "months", 2);
R([
  y()
], T.prototype, "picked", 2);
R([
  y()
], T.prototype, "initial", 2);
R([
  j()
], T.prototype, "_range", 2);
T = R([
  F("em-carrier")
], T);
const mt = () => ["now", "day", "month"].map((t) => ({ value: t, label: a(`range.${t}`) }));
var _i = Object.defineProperty, bi = Object.getOwnPropertyDescriptor, Re = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? bi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && _i(e, s, n), n;
};
const nt = 72;
let fe = class extends U {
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
    return zt`<path d=${t} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? zt`<circle r="4.5" style="fill:${s};offset-path:path('${t}');animation-duration:${n.toFixed(1)}s"></circle>` : u}`;
  }
  render() {
    const t = this.live, e = t.house ?? 0, s = this.devices.filter((E) => !E.parent_id && (t.devices[E.id] ?? 0) >= 1).sort((E, M) => t.devices[M.id] - t.devices[E.id]), i = s.slice(0, 4), n = Math.max(0, e - i.reduce((E, M) => E + t.devices[M.id], 0)), o = i.map((E) => ({ name: E.name, w: t.devices[E.id], icon: ut(E), rest: !1 }));
    this.grid && t.house !== null && o.push({ name: a(s.length > 4 ? "flow.rest" : "flow.unmeasured"), w: n, icon: "mdi:help-circle-outline", rest: !0 });
    const r = this._narrow, l = r ? 176 : 214, c = r ? 206 : 236, g = r ? 114 : 140, v = r ? 0 : 4, d = r ? 300 : l - (o.length - 1) * nt / 2, h = r ? 316 : 590, k = r ? o.length ? d + (o.length - 1) * nt + 30 : 260 : 400, m = v + 92, O = (E) => {
      const M = d + E * nt, f = c + 52;
      return r ? `M${f} ${l + 52}L${f} ${M - 18}Q${f} ${M} ${f - 18} ${M}L206 ${M}` : `M340 ${l}C380 ${l} 370 ${M} 410 ${M}`;
    }, _ = r ? 24 : 36, b = _ + 84, A = `${a("flow.grid")} ${J(t.import)}, ${a("flow.solar")} ${J(t.solar)}, ${a("flow.home")} ${J(t.house)}`;
    return p`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><span class="muted">${a("range.now")}</span></div>
      <div class="scroll"><div class="area" style="width:${h}px;height:${k}px">
        <svg width=${h} height=${k} role="img" aria-label=${A}>
          ${this.grid ? this._wire(`M${m} ${l + 4}L${c} ${l + 4}`, t.import ?? 0, "var(--em-grid)") : u}
          ${this.solar && this.grid ? this._wire(`M${g + 34} ${b}C${g + 34} ${l - 30} ${m + 40} ${l - 10} ${m} ${l - 10}`, t.export, "var(--em-export)") : u}
          ${this.solar ? this._wire(`M${g + 50} ${b}C${g + 50} ${l - 30} ${c - 40} ${l - 10} ${c} ${l - 10}`, Math.max(0, t.solar - t.export), "var(--em-solar)") : u}
          ${o.map((E, M) => this._wire(O(M), E.w, E.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? p`<div class="node" style="left:${v}px;top:${l - 46}px;width:92px;height:92px;border-color:var(--em-grid)">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? p`<span>← ${J(t.export)}</span><b>→ ${J(t.import)}</b>` : p`<b>${J(t.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : u}
        ${this.solar ? p`<div class="node" style="left:${g}px;top:${_}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${J(t.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : u}
        <div class="node" style="left:${c}px;top:${l - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${J(t.house)}</b><span class="cap" style=${r ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${o.map((E, M) => p`<div class="use ${r ? "back" : ""}" style="top:${d + M * nt - 24}px;left:${r ? 0 : 410}px;width:${r ? 206 : 180}px">
          <span class="ring" style=${E.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${E.icon} style=${E.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${E.name}</span><b>${J(E.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
fe.styles = [
  q,
  _e,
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
Re([
  y({ attribute: !1 })
], fe.prototype, "live", 2);
Re([
  y({ attribute: !1 })
], fe.prototype, "devices", 2);
Re([
  y({ type: Boolean })
], fe.prototype, "solar", 2);
Re([
  y({ type: Boolean })
], fe.prototype, "grid", 2);
Re([
  j()
], fe.prototype, "_narrow", 2);
fe = Re([
  F("em-flow")
], fe);
var $i = Object.defineProperty, xi = Object.getOwnPropertyDescriptor, pe = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? xi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && $i(e, s, n), n;
};
const Ot = "rest";
let Q = class extends U {
  constructor() {
    super(...arguments), this.model = null, this._useRange = "day", this._devRange = "day", this._picked = null, this._of = (t) => this.config.sources.filter((e) => e.kind === t), this._shown = 0, this._name = (t, e = "long") => Zs(t, this.model.today.key.slice(0, 4), e), this._pickMonth = (t) => {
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
  updated() {
    const t = this.renderRoot.querySelector(".past"), e = (t == null ? void 0 : t.querySelectorAll("button").length) ?? 0;
    t && e !== this._shown && (t.scrollLeft = t.scrollWidth), this._shown = e;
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
    return p`<em-month-select .months=${this._choices} .value=${((t = this._other) == null ? void 0 : t.key) ?? ""}></em-month-select>`;
  }
  /** This month against the same days of the chosen month. */
  _ratio(t, e) {
    return t == null || !e || !this.model ? null : Fe(t, St(e, this.model.today));
  }
  _soFar() {
    const t = this.model, e = this._other;
    if (!t || !e) return u;
    const s = this._name(e.key), i = St(e.house, t.today), n = Fe(t.totals.month.house, i);
    if (i === null) return p`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (n === null) return u;
    const o = Math.round(n * 100);
    return p`<div class="strong">${a(o > 0 ? "cmp.so_far.more" : o < 0 ? "cmp.so_far.less" : "cmp.so_far.same", { pct: `${S(Math.abs(o))}%`, month: s, v: re(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _past() {
    const t = this.model, e = ((t == null ? void 0 : t.months) ?? []).filter((o) => o.house.some((r) => r !== null));
    if (!t || !e.length) return u;
    const s = [...e].reverse().map((o) => ({ key: o.key, v: se(o.house), partial: o.house.includes(null) })), i = [...s, { key: t.today.key, v: t.totals.month.house, partial: !1 }], n = Math.max(1e-3, ...i.map((o) => o.v));
    return p`<div class="past"><div class="months">${i.map((o) => {
      var l;
      const r = o.key === t.today.key;
      return p`<button class=${r ? "cur" : ""} ?disabled=${r} aria-pressed=${((l = this._other) == null ? void 0 : l.key) === o.key ? "true" : "false"} aria-label="${this._name(o.key)}: ${re(o.v)}" title="${this._name(o.key)}: ${re(o.v)}"
          @click=${() => {
        var c;
        return this._month = ((c = this._other) == null ? void 0 : c.key) === o.key ? "" : o.key;
      }}><span class="fill"><span>${S(o.v)}${o.partial ? "*" : ""}</span><i style="flex:0 0 ${o.v / n * 80}%"></i></span>
          <span class="cap">${this._name(o.key, "short")}</span></button>`;
    })}</div></div>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${s.some((o) => o.partial) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  _electricity(t) {
    var n, o, r;
    const e = this.model, s = (e == null ? void 0 : e.ranges.day.house.filter((l) => l !== null).length) ?? 0, i = (e == null ? void 0 : e.totals.day.house) ?? null;
    return p`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .status=${this._status(t)}
      .now=${cs(t.house)} .day=${re(i)} .month=${re(e == null ? void 0 : e.totals.month.house)}
      .average=${i !== null && s ? J(i / Math.max(0.5, s - 1 + Date.now() % 36e5 / 36e5) * 1e3) : ""}
      .values=${this._values("house")} .compare=${{ day: (e == null ? void 0 : e.compare.day.house) ?? null, month: this._ratio(e == null ? void 0 : e.totals.month.house, (n = this._other) == null ? void 0 : n.house) }}
      .other=${((o = this._other) == null ? void 0 : o.house) ?? []} .months=${this._choices} .picked=${((r = this._other) == null ? void 0 : r.key) ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }
  _values(t) {
    var s;
    const e = (s = this.model) == null ? void 0 : s.ranges;
    return { now: (e == null ? void 0 : e.now[t]) ?? [], day: (e == null ? void 0 : e.day[t]) ?? [], month: (e == null ? void 0 : e.month[t]) ?? [] };
  }
  _volume(t) {
    var k, m, O, _, b;
    const e = this._of(t);
    if (!e.length) return u;
    const s = this.hass.states, i = this.model, n = e.some((A) => {
      var E;
      return /Wh$/.test(((E = s[A.energy_entity ?? ""]) == null ? void 0 : E.attributes.unit_of_measurement) ?? "");
    }), o = (A) => n ? re(A) : Js(A, t === "water"), r = e.map((A) => Je(s, A.power_entity)).filter((A) => A !== null), l = ((m = s[((k = e.find((A) => A.power_entity)) == null ? void 0 : k.power_entity) ?? ""]) == null ? void 0 : m.attributes.unit_of_measurement) ?? "", c = r.length ? r.reduce((A, E) => A + E, 0) : null, g = i ? i.totals.now[t] : null, [v, d] = c !== null ? [S(c, c >= 100 ? 0 : 1), l] : o(g).split(" "), h = (c ?? g ?? 0) > 0;
    return p`<em-carrier .name=${a(t)} .icon=${Ct[t]} color="var(--em-${t})" .active=${h} .status=${a(h ? "in_use" : "idle")}
      .now=${[v, d ?? ""]} .nowLabel=${c === null ? a("last_hour") : ""} .day=${o(i == null ? void 0 : i.totals.day[t])} .month=${o(i == null ? void 0 : i.totals.month[t])}
      .values=${this._values(t)} .compare=${{ day: (i == null ? void 0 : i.compare.day[t]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[t], (O = this._other) == null ? void 0 : O[t]) }}
      .other=${((_ = this._other) == null ? void 0 : _[t]) ?? []} .months=${this._choices} .picked=${((b = this._other) == null ? void 0 : b.key) ?? ""} .initial=${this.config.settings.default_range}></em-carrier>`;
  }
  _chips(t) {
    var n;
    const e = this.model, s = (o, r, l, c = "") => p`<div class="chip"><ha-icon .icon=${o} style=${c ? `color:${c}` : ""}></ha-icon><span>${r}</span><span class="strong">${l}</span></div>`, i = this._busiest(t);
    return p`<div class="chips">
      ${t.house !== null ? s("mdi:lightning-bolt", a("chip.now"), J(t.house), "var(--em-grid)") : u}
      ${e != null && e.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), re(e.totals.day.solar), "var(--em-solar)") : u}
      ${(n = this.live) != null && n.month_peak_w ? s("mdi:summit", a("chip.peak"), `${S(this.live.month_peak_w / 1e3, 1)} kW`) : u}
      ${(i == null ? void 0 : i.share) != null ? s("mdi:format-columns", i.name, a("chip.load", { pct: `${S(i.share * 100)}%` })) : u}
      ${e && e.money.month.cost !== null ? s("mdi:cash", a("chip.cost"), Yt(e.money.month.cost)) : u}
      ${e && e.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), Yt(e.money.month.saved)) : u}
    </div>`;
  }
  _use() {
    const t = this.model, e = t == null ? void 0 : t.ranges[this._useRange], s = t == null ? void 0 : t.totals[this._useRange], i = this._useRange === "now", n = (d) => i ? d.map((h) => h === null ? null : h * 12) : d, o = !!(t != null && t.hasSun), r = (d, h, k) => p`<div><i style="background:${d}"></i><span class="muted">${h}</span><b>${re(k)}</b></div>`, l = s && s.house > 0 ? `${S(s.solarUsed / s.house * 100)}%` : "0%", c = e ? e.import : [], g = this._useRange === "month", v = g ? this._other : null;
    return p`<section class="card pad" aria-label=${a("use.title")}>
      <div class="head"><h2>${a(o ? "use.title_solar" : "use.title")}</h2>
        <div class="pickers">${g ? this._monthSelect() : u}<em-segmented .options=${mt()} .value=${this._useRange} @value-changed=${(d) => this._setRange("_useRange", d.detail.value)}></em-segmented></div></div>
      <div class="legend">
        ${r("var(--primary-text-color)", a("use.total"), s == null ? void 0 : s.house)}
        ${o ? [r("var(--em-grid)", a("use.grid"), s == null ? void 0 : s.import), r("var(--em-solar)", a("use.solar"), s == null ? void 0 : s.solarUsed), r("var(--em-export)", a("use.export"), s == null ? void 0 : s.export)] : u}
      </div>
      ${g ? this._soFar() : u}
      ${e ? p`<em-bars .buckets=${e.buckets} .ghost=${v ? { name: this._name(v.key), values: v.house } : void 0} .unit=${i ? "kW" : "kWh"} .summary=${o ? a(`use.covered.${this._useRange}`, { pct: l }) : ""}
        .stacks=${o ? [{ name: a("use.solar"), color: "var(--em-solar)", values: n(e.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: n(c) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: n(e.house) }]}
        .below=${o ? { name: a("use.export"), color: "var(--em-export)", values: n(e.export) } : void 0}></em-bars>` : u}
      ${g ? this._past() : u}
    </section>`;
  }
  _peak() {
    const t = this.live;
    if (!t || !this._of("grid").some((d) => d.power_entity)) return u;
    const e = (d) => d == null ? "–" : S(d / 1e3, 1), s = Object.entries(t.months).sort(([d], [h]) => d.localeCompare(h)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((d, [, h]) => d + Math.max(i, h.w), 0) / s.length : null, r = Math.max(i, t.month_peak_w ?? 0) - (t.projected_w ?? 0), l = t.months[t.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(dt(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", g = Math.max(1, ...s.map(([, d]) => d.w)), v = (d, h, k) => p`<div><div class="muted strong">${d}</div><div class="big"><b>${h}</b><span class="muted">kW</span></div><div class="muted">${k}</div></div>`;
    return p`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${v(a("peak.quarter"), e(t.quarter_w), t.projected_w !== null ? a("peak.expected", { v: `${e(t.projected_w)} kW` }) : "")}
        ${v(a("peak.month"), e(t.month_peak_w), c || (t.month_peak_w ? "" : a("peak.none")))}
        ${v(a("peak.average"), e(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${t.projected_w !== null ? p`<div class="strong">${r > 0 ? a("peak.room", { v: `${e(r)} kW` }) : a("peak.over")}</div>` : u}
      ${s.length ? p`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([d, h]) => `${d} ${e(h.w)}`).join(", ")}">
        ${s.map(([d, h]) => p`<div class=${d === t.month ? "cur" : ""}><div class="fill"><span>${e(h.w)}</span><i style="flex:0 0 ${h.w / g * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${d}-15T12:00:00Z`)).toLocaleDateString(dt(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? p`. ${a("peak.min", { v: `${S(i / 1e3, 1)} kW` })}` : u}</div>` : u}
    </section>`;
  }
  _busiest(t) {
    const e = this.config.phases.map((i) => ({ name: i.name, a: t.phases[i.id].a })).filter((i) => i.a !== null).sort((i, n) => Math.abs(n.a) - Math.abs(i.a));
    if (!e.length) return null;
    const s = this.config.settings.fuse_a;
    return { ...e[0], share: s ? Math.abs(e[0].a) / s : null };
  }
  _phases(t) {
    var g, v;
    const e = this.config.phases;
    if (!e.length) return u;
    const s = this._busiest(t), i = this.config.settings.fuse_a, n = i || Math.max(1, ...e.map((d) => Math.abs(t.phases[d.id].a ?? 0))), o = ((g = this.model) == null ? void 0 : g.totals.day.phases) ?? {}, r = ((v = this.model) == null ? void 0 : v.totals.month.phases) ?? {}, l = (d) => e.reduce((h, k) => h + (d(k.id) ?? 0), 0), c = e.some((d) => d.power_entity || d.energy_entity);
    return p`<section class="card pad" aria-label=${a("phase.title")}>
      <h2>${a("phase.title")}</h2>
      ${s ? p`<div class="strong">${i ? a("phase.busiest", { name: s.name, pct: `${S(s.share * 100)}%`, a: S(i) }) : a("phase.busiest_plain", { name: s.name })}</div>` : u}
      <div class="scroll"><table class="phase" style="min-width:500px">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:34%">${a("phase.current")}</th><th scope="col">${a("phase.now")}</th><th scope="col">${a("phase.voltage")}</th>
          ${c ? p`<th scope="col">${a("phase.day")}</th><th scope="col">${a("phase.month")}</th>` : u}</tr></thead>
        <tbody>${e.map((d) => {
      const h = t.phases[d.id];
      return p`<tr><th scope="row">${d.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, Math.abs(h.a ?? 0) / n * 100)}%"></i></div><span>${S(h.a, 1)} A</span></div></td>
            <td>${S(h.w)}</td><td>${S(h.v)}</td>
            ${c ? p`<td>${S(o[d.id], Rt(o[d.id] ?? 0))}</td><td>${S(r[d.id], 1)}</td>` : u}</tr>`;
    })}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td></td><td>${S(l((d) => t.phases[d].w))}</td><td></td>
          ${c ? p`<td>${S(l((d) => o[d]), 2)}</td><td>${S(l((d) => r[d]), 1)}</td>` : u}</tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices(t) {
    const e = this.config;
    if (!e.devices.length) return u;
    const s = this.model, i = this._devRange, n = (s == null ? void 0 : s.money.month.perKwh) ?? null, o = this._of("grid").length > 0, r = (f, P, L, H, be, Oe, yt = "") => ({
      id: f,
      name: P,
      icon: L,
      w: H,
      day: be,
      month: Oe,
      behind: yt,
      at: (i === "now" ? H : i === "day" ? be : Oe) ?? 0
    }), l = e.devices.map((f) => {
      var P;
      return r(
        f.id,
        f.name,
        ut(f),
        t.devices[f.id],
        (s == null ? void 0 : s.totals.day.devices[f.id]) ?? null,
        (s == null ? void 0 : s.totals.month.devices[f.id]) ?? null,
        f.parent_id ? a("dev.behind", { name: ((P = e.devices.find((L) => L.id === f.parent_id)) == null ? void 0 : P.name) ?? "" }) : ""
      );
    }).sort((f, P) => P.at - f.at);
    o && l.push(r(Ot, a("dev.unmeasured"), "mdi:help-circle-outline", t.unmeasured, (s == null ? void 0 : s.totals.day.unmeasured) ?? null, (s == null ? void 0 : s.totals.month.unmeasured) ?? null));
    const c = { w: t.house, day: (s == null ? void 0 : s.totals.day.house) ?? null, month: (s == null ? void 0 : s.totals.month.house) ?? null }, g = (i === "now" ? c.w : c[i]) ?? 0, v = Math.max(1e-4, ...l.map((f) => f.at)), d = l.find((f) => f.id === this._picked) ?? null, h = s == null ? void 0 : s.ranges[i], k = (f) => i === "now" ? f.map((P) => P === null ? null : P * 12) : f, m = h && d ? d.id === Ot ? h.unmeasured : h.devices[d.id] : null, O = h && m ? h.house.map((f, P) => f === null ? null : Math.max(0, f - (m[P] ?? 0))) : null, _ = !!m && !m.some((f) => (f ?? 0) > 5e-4), b = i === "month" ? this._other : null, A = (f) => b ? f === null ? b.house : f === Ot ? b.unmeasured : b.devices[f] : void 0, E = (f, P) => {
      if (!b) return u;
      const L = this._ratio(P, A(f)), H = A(f) ? St(A(f), s.today) : null;
      return p`<td class="versus" title=${H === null ? "" : `${this._name(b.key)}: ${re(H)}`}>${L === null ? "–" : Ks(L)}</td>`;
    }, M = (f) => f === i ? "sel" : "";
    return p`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
        <div class="pickers">${i === "month" ? this._monthSelect() : u}<em-segmented .options=${mt()} .value=${i} @value-changed=${(f) => this._setRange("_devRange", f.detail.value)}></em-segmented></div></div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(d == null ? void 0 : d.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${a(`sub.${i}`)}</div></div>
            ${d ? p`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : u}</div>
          ${h ? p`<em-bars .buckets=${h.buckets} .unit=${i === "now" ? "kW" : "kWh"} .ghost=${b ? { name: this._name(b.key), values: A((d == null ? void 0 : d.id) ?? null) ?? [] } : void 0} .lead=${!!m} .summary=${_ ? a("dev.none", { name: d.name }) : ""}
            .stacks=${m ? [{ name: d.name, color: "var(--em-grid)", values: k(m) }, { name: a("dev.rest"), color: "var(--em-rest)", values: k(O) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: k(h.house) }]}></em-bars>` : u}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:36%">${a("dev.device")}</th><th scope="col">${a("dev.now")}</th><th scope="col">${a("dev.day")}</th><th scope="col">${a("dev.month")}</th>${b ? p`<th scope="col">${a("cmp.to", { month: this._name(b.key, "short") })}</th>` : u}
              ${n !== null ? p`<th scope="col">${a("dev.cost", { c: ls() })}</th>` : u}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${l.map((f) => p`<tr class=${(d == null ? void 0 : d.id) === f.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(d == null ? void 0 : d.id) === f.id ? "true" : "false"} @click=${() => this._picked = this._picked === f.id ? null : f.id}>
                <span class="disc ${(f.w ?? 0) >= 1 ? "on" : ""}"><ha-icon .icon=${f.icon}></ha-icon></span><span>${f.name}${f.behind ? p`<small>${f.behind}</small>` : u}</span></button></th>
              <td class=${M("now")}>${S(f.w)}</td><td class=${M("day")}>${S(f.day, 2)}</td><td class=${M("month")}>${S(f.month, 1)}</td>${E(f.id, f.month)}
              ${n !== null ? p`<td class=${M("month")}>${S(f.month === null ? null : f.month * n, 2)}</td>` : u}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${f.at / v * 100}%"></i></div><span>${g > 0 ? `${S(f.at / g * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${S(c.w)}</td><td>${S(c.day, 2)}</td><td>${S(c.month, 1)}</td>${E(null, c.month)}
              ${n !== null ? p`<td>${S(c.month === null ? null : c.month * n, 2)}</td>` : u}<td></td></tr></tfoot>
          </table></div>
          <div class="muted" style="padding:12px 8px 0;font-size:14px">${a("dev.hint")}</div>
        </div>
      </div>
    </section>`;
  }
  render() {
    const t = ai(this.config, this.hass.states, this.model), e = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    return p`
      ${this._chips(t)}
      <div class="row" style="--min:340px" @value-changed=${(s) => {
      s.detail.value === "month" && this._monthView();
    }}>${e ? this._electricity(t) : u}${this._volume("gas")}${this._volume("water")}</div>
      ${e ? p`<div class="row" style="--min:520px">
        <em-flow .live=${t} .devices=${this.config.devices} .solar=${this._of("solar").length > 0} .grid=${this._of("grid").length > 0}></em-flow>${this._use()}</div>` : u}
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
    return e ? [...this.config.sources, ...this.config.phases, ...this.config.devices].flatMap((i) => Object.entries(i).filter(([n, o]) => n.endsWith("_entity") && o).map(([, n]) => n)).some((i) => e.states[i] !== this.hass.states[i]) : !0;
  }
};
Q.styles = [
  q,
  _e,
  li,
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
      .past { overflow-x: auto; }
      .past .months { min-height: 150px; gap: 4px; }
      .past button { flex: 1 0 40px; max-width: 72px; padding: 0; display: flex; flex-direction: column; align-items: center; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; cursor: pointer; }
      .past button:hover, .past button[aria-pressed="true"] { background: var(--em-fill-strong); color: var(--primary-text-color); }
      .past button:disabled { cursor: default; background: none; opacity: 1; }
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
      .share { display: flex; align-items: center; gap: 10px; min-width: 100px; }
      .share span { flex: none; width: 40px; }
      .devs tfoot th { padding-left: 56px; }
      td.sel { font-weight: 500; }
    `
];
pe([
  y({ attribute: !1 })
], Q.prototype, "hass", 2);
pe([
  y({ attribute: !1 })
], Q.prototype, "config", 2);
pe([
  y({ attribute: !1 })
], Q.prototype, "live", 2);
pe([
  y({ attribute: !1 })
], Q.prototype, "model", 2);
pe([
  j()
], Q.prototype, "_useRange", 2);
pe([
  j()
], Q.prototype, "_devRange", 2);
pe([
  j()
], Q.prototype, "_picked", 2);
pe([
  j()
], Q.prototype, "_month", 2);
Q = pe([
  F("em-overview")
], Q);
const Xt = (t) => new Set(t.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function at(t, e) {
  var o, r;
  const s = (r = (o = t.entities) == null ? void 0 : o[e]) == null ? void 0 : r.device_id;
  if (!s) return null;
  const i = Xt(e), n = Object.values(t.states).filter((l) => {
    var c, g;
    return l.entity_id !== e && ((g = (c = t.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : g.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = Xt(l.entity_id), g = [...c].filter((v) => i.has(v)).length;
    return { id: l.entity_id, score: g - (c.size - g) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const Pt = (t, e) => {
  var s;
  return String(((s = t.states[e]) == null ? void 0 : s.attributes.friendly_name) ?? e);
}, lt = (t) => t.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || t;
function wi(t, e, s, i) {
  var g, v, d;
  const n = /* @__PURE__ */ new Set();
  for (const h of s.sources) for (const k of [h.energy_entity, h.export_energy_entity]) k && n.add(k);
  for (const h of s.devices) h.energy_entity && n.add(h.energy_entity);
  const o = [], r = (h) => ({ price: (h == null ? void 0 : h.number_energy_price) ?? null, price_entity: (h == null ? void 0 : h.entity_energy_price) ?? null }), l = (h) => {
    const k = h.energy_entity ?? h.export_energy_entity;
    k && !n.has(k) && (n.add(k), o.push(h));
  };
  for (const h of (t == null ? void 0 : t.energy_sources) ?? [])
    if (h.type === "grid") {
      const k = h.flow_from ?? (h.stat_energy_from ? [h] : []), m = h.flow_to ?? (h.stat_energy_to ? [{ stat_energy_to: h.stat_energy_to, number_energy_price: h.number_energy_price_export, entity_energy_price: h.entity_energy_price_export }] : []), O = ((g = h.power) == null ? void 0 : g[0]) ?? h, _ = O.power_config ?? {}, b = _.stat_rate_from ? { power_entity: _.stat_rate_from, export_power_entity: _.stat_rate_to } : _.stat_rate_inverted ? { power_entity: _.stat_rate_inverted, power_inverted: !0 } : { power_entity: _.stat_rate ?? O.stat_rate ?? null }, A = Math.max(k.length, m.length);
      for (let E = 0; E < A; E++) {
        const M = ((v = k[E]) == null ? void 0 : v.stat_energy_from) ?? null, f = ((d = m[E]) == null ? void 0 : d.stat_energy_to) ?? null, P = r(m[E]), L = E === 0 ? b.power_entity ? b : { power_entity: M && A === 1 ? at(e, M) : null } : {};
        l({
          kind: "grid",
          name: A > 1 && M ? lt(Pt(e, M)) : i("grid"),
          energy_entity: M,
          export_energy_entity: f && !n.has(f) ? f : null,
          ...r(k[E]),
          export_price: P.price,
          export_price_entity: P.price_entity,
          ...L
        });
      }
    } else if (["solar", "gas", "water"].includes(h.type) && h.stat_energy_from) {
      const k = t.energy_sources.filter((m) => m.type === h.type).length > 1;
      l({
        kind: h.type,
        name: k ? lt(Pt(e, h.stat_energy_from)) : i(h.type),
        energy_entity: h.stat_energy_from,
        power_entity: h.stat_rate ?? (h.type === "solar" ? at(e, h.stat_energy_from) : null),
        ...h.type === "solar" ? {} : r(h)
      });
    }
  const c = [];
  for (const h of (t == null ? void 0 : t.device_consumption) ?? []) {
    if (!h.stat_consumption || n.has(h.stat_consumption)) continue;
    n.add(h.stat_consumption);
    const k = h.name || lt(Pt(e, h.stat_consumption));
    c.push({ name: k, icon: pt(k), energy_entity: h.stat_consumption, power_entity: h.stat_rate ?? at(e, h.stat_consumption) });
  }
  return { sources: o, devices: c };
}
function ki(t, e) {
  const s = new Map(e.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (t == null ? void 0 : t.device_consumption) ?? []) {
    const o = s.get(n.stat_consumption), r = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    o && r && !o.parent_id && i.push({ ...o, parent_id: r.id });
  }
  return i;
}
var Ei = Object.defineProperty, Si = Object.getOwnPropertyDescriptor, ue = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Si(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Ei(e, s, n), n;
};
let X = class extends U {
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
    return p`<dialog aria-label=${this.heading} @cancel=${(t) => {
      t.preventDefault(), this._fire("closed");
    }}>
      <h2>${this.heading}</h2>
      <div class="body"><slot></slot>${this.error ? p`<div class="err" role="alert">${this.error}</div>` : u}</div>
      <div class="actions">
        ${this.removable ? p`<button class="text danger" ?disabled=${this.busy} @click=${() => this._sure ? this._fire("remove") : this._sure = !0}>${a(this._sure ? "delete_sure" : "delete")}</button>` : u}
        <span class="space"></span>
        <button class="text" @click=${() => this._fire("closed")}>${a("cancel")}</button>
        <button class="filled" ?disabled=${this.busy || !this.canSave} @click=${() => this._fire("save")}>${this.saveLabel || a("save")}</button>
      </div>
    </dialog>`;
  }
};
X.styles = [
  q,
  _e,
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
ue([
  y()
], X.prototype, "heading", 2);
ue([
  y()
], X.prototype, "saveLabel", 2);
ue([
  y({ type: Boolean })
], X.prototype, "busy", 2);
ue([
  y({ type: Boolean })
], X.prototype, "canSave", 2);
ue([
  y({ type: Boolean })
], X.prototype, "removable", 2);
ue([
  y()
], X.prototype, "error", 2);
ue([
  j()
], X.prototype, "_sure", 2);
ue([
  as("dialog")
], X.prototype, "_dialog", 2);
X = ue([
  F("em-dialog")
], X);
var Ai = Object.defineProperty, Mi = Object.getOwnPropertyDescriptor, ne = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Mi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Ai(e, s, n), n;
};
let Oi = 0;
const ot = 40;
let Z = class extends U {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++Oi}`;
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
    const s = Math.min(e.length, ot) - 1;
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
    return p`<span class="label" id="${this._id}-l">${this.label}</span>
      <div class="box">
        ${this._open || !this.value ? p`<input role="combobox" aria-labelledby="${this._id}-l" aria-expanded=${this._open ? "true" : "false"} aria-controls="${this._id}-o" autocomplete="off" placeholder=${a("pick.search")} .value=${this._query}
              aria-activedescendant=${this._open && s.length ? `${this._id}-${this._index}` : ""}
              @focus=${() => {
      this._open || (this._open = !0, this._index = 0);
    }} @blur=${() => this._open = !1}
              @input=${(i) => {
      this._query = i.target.value, this._index = 0, this._open = !0;
    }}
              @keydown=${(i) => this._key(i, s)} />` : p`<button class="chosen" aria-labelledby="${this._id}-l ${this._id}-v" id="${this._id}-v" @click=${this._show}>
              <span>${(t == null ? void 0 : t.attributes.friendly_name) ?? this.value}</span>
              <span class="id ${t ? "" : "bad"}">${t ? `${this.value} · ${e(t)}` : a("set.missing", { id: this.value })}</span></button>`}
        ${this.value ? p`<button class="icon" title=${a("pick.clear")} aria-label=${a("pick.clear")} @click=${() => this._set(null)}><ha-icon icon="mdi:close"></ha-icon></button>` : u}
      </div>
      ${this._open ? p`<div class="list" id="${this._id}-o" role="listbox" @pointerdown=${(i) => i.preventDefault()}>
        ${s.slice(0, ot).map((i, n) => p`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${e(i)}</div></div>`)}
        ${s.length > ot ? p`<div class="foot">${a("pick.more", { n: s.length - ot })}</div>` : u}
        ${s.length ? u : p`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? p`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : u}
      </div>` : u}
      ${this.helper ? p`<div class="help">${this.helper}</div>` : u}`;
  }
};
Z.styles = [
  q,
  _e,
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
ne([
  y({ attribute: !1 })
], Z.prototype, "hass", 2);
ne([
  y()
], Z.prototype, "label", 2);
ne([
  y()
], Z.prototype, "helper", 2);
ne([
  y({ attribute: !1 })
], Z.prototype, "value", 2);
ne([
  y({ attribute: !1 })
], Z.prototype, "units", 2);
ne([
  j()
], Z.prototype, "_open", 2);
ne([
  j()
], Z.prototype, "_query", 2);
ne([
  j()
], Z.prototype, "_index", 2);
ne([
  j()
], Z.prototype, "_all", 2);
Z = ne([
  F("em-entity-picker")
], Z);
var Pi = Object.defineProperty, zi = Object.getOwnPropertyDescriptor, vt = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? zi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Pi(e, s, n), n;
};
let Ne = class extends U {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.label = "";
  }
  render() {
    return p`<button role="switch" aria-label=${this.label} aria-checked=${this.checked ? "true" : "false"} ?disabled=${this.disabled}
      @click=${(t) => {
      t.stopPropagation(), this.checked = !this.checked, this.dispatchEvent(new CustomEvent("change", { detail: { checked: this.checked }, bubbles: !0, composed: !0 }));
    }}></button>`;
  }
};
Ne.styles = [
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
vt([
  y({ type: Boolean, reflect: !0 })
], Ne.prototype, "checked", 2);
vt([
  y({ type: Boolean, reflect: !0 })
], Ne.prototype, "disabled", 2);
vt([
  y()
], Ne.prototype, "label", 2);
Ne = vt([
  F("em-toggle")
], Ne);
var Ci = Object.defineProperty, ji = Object.getOwnPropertyDescriptor, ft = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? ji(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Ci(e, s, n), n;
};
let Te = class extends U {
  constructor() {
    super(...arguments), this.fields = [], this.data = {};
  }
  _emit(t, e) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { key: t, value: e } }));
  }
  _field(t) {
    if (t.show === !1) return u;
    const e = this.data[t.key], s = t.helper ? p`<span class="help">${t.helper}</span>` : u, i = (n) => n.target.value;
    switch (t.kind) {
      case "entity":
        return p`<em-entity-picker .hass=${this.hass} .label=${t.label} .helper=${t.helper ?? ""} .units=${t.units ?? []} .value=${e ?? null} @value-changed=${(n) => this._emit(t.key, n.detail.value)}></em-entity-picker>`;
      case "bool":
        return p`<div class="bool"><span>${t.label}${s}</span><em-toggle .label=${t.label} .checked=${!!e} @change=${(n) => this._emit(t.key, n.detail.checked)}></em-toggle></div>`;
      case "select":
        return p`<label>${t.label}<span class="in"><select @change=${(n) => this._emit(t.key, i(n) || null)}>
          ${t.options.map((n) => p`<option value=${n.value} .selected=${(e ?? "") === n.value}>${n.label}</option>`)}</select></span>${s}</label>`;
      case "number":
        return p`<label>${t.label}<span class="in"><input type="number" inputmode="decimal" min="0" step=${t.step ?? "any"} .value=${e ?? ""}
          @input=${(n) => {
          const o = i(n);
          this._emit(t.key, o === "" || Number.isNaN(Number(o)) ? null : Number(o));
        }} />${t.unit ? p`<span class="unit">${t.unit}</span>` : u}</span>${s}</label>`;
      case "icon":
        return p`<div class="field">${t.label}<div class="icons">${t.icons.map((n) => p`<button type="button" title=${n} aria-label=${n.replace("mdi:", "")} aria-pressed=${n === e ? "true" : "false"} @click=${() => this._emit(t.key, n)}><ha-icon .icon=${n}></ha-icon></button>`)}</div></div>`;
      case "note":
        return p`<div class="field">${t.label}</div>`;
      default:
        return p`<label>${t.label}<span class="in"><input type="text" .value=${e ?? ""} @input=${(n) => this._emit(t.key, i(n))} /></span>${s}</label>`;
    }
  }
  render() {
    return this.fields.map((t) => this._field(t));
  }
};
Te.styles = [
  q,
  _e,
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
      .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(44px, 1fr)); gap: 4px; margin-top: 6px; }
      .icons button { height: 44px; border: 1px solid transparent; border-radius: 8px; background: none; color: inherit; cursor: pointer; --mdc-icon-size: 24px; }
      .icons button:hover { background: var(--em-fill); }
      .icons button[aria-pressed="true"] { color: var(--primary-text-color); background: var(--em-fill-primary); border-color: var(--primary-color); }
    `
];
ft([
  y({ attribute: !1 })
], Te.prototype, "hass", 2);
ft([
  y({ attribute: !1 })
], Te.prototype, "fields", 2);
ft([
  y({ attribute: !1 })
], Te.prototype, "data", 2);
Te = ft([
  F("em-form")
], Te);
var Di = Object.defineProperty, Ni = Object.getOwnPropertyDescriptor, Me = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ni(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Di(e, s, n), n;
};
let he = class extends U {
  constructor() {
    super(...arguments), this.icon = "", this.heading = "", this.secondary = "", this.value = "", this.clickable = !1, this.variant = "";
  }
  render() {
    return p`<div class="row ${this.clickable ? "click" : ""}" @click=${this._click}>
      ${this.icon ? p`<div class="ic"><ha-icon .icon=${this.icon}></ha-icon></div>` : u}
      <div class="text">
        <div class="h">${this.heading}</div>
        ${this.secondary ? p`<div class="s">${this.secondary}</div>` : u}
      </div>
      ${this.value ? p`<div class="v">${this.value}</div>` : u}
      <slot></slot>
      ${this.clickable ? p`<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>` : u}
    </div>`;
  }
  _click() {
    this.clickable && this.dispatchEvent(new CustomEvent("row-click", { bubbles: !0, composed: !0 }));
  }
};
he.styles = [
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
Me([
  y()
], he.prototype, "icon", 2);
Me([
  y()
], he.prototype, "heading", 2);
Me([
  y()
], he.prototype, "secondary", 2);
Me([
  y()
], he.prototype, "value", 2);
Me([
  y({ type: Boolean })
], he.prototype, "clickable", 2);
Me([
  y({ reflect: !0 })
], he.prototype, "variant", 2);
he = Me([
  F("em-list-row")
], he);
var Ti = Object.defineProperty, Wi = Object.getOwnPropertyDescriptor, me = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Wi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Ti(e, s, n), n;
};
const jt = ["W", "kW", "MW", "mW"], ms = ["kWh", "Wh", "MWh", "GJ", "MJ"], Ri = ["m³", "L", "ft³", "CCF", "gal", ...ms], Ui = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...jt];
let ee = class extends U {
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
    const { collection: t, data: e } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (v, d, h) => ({ key: v, kind: "entity", label: d, helper: h, units: ms }), n = (v, d, h) => ({ key: v, kind: "entity", label: d, helper: h, units: jt });
    if (t === "devices") {
      const v = this.config.devices.filter((d) => d.id !== e.id && d.parent_id !== e.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: e.icon && !Mt.includes(e.icon) ? [e.icon, ...Mt] : Mt },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: v.length > 0, options: [{ value: "", label: a("f.none") }, ...v.map((d) => ({ value: d.id, label: d.name }))] }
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
    const o = e.kind, r = o === "grid", l = r || o === "solar", c = (v, d) => ({ key: v, kind: "number", label: d, unit: ls(), show: !(v === "price" && o === "solar") && (v === "price" || r) }), g = (v, d, h) => ({ key: v, kind: "entity", label: d, helper: h, units: this._priceUnits(), show: !(v === "price_entity" && o === "solar") && (v === "price_entity" || r) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((v) => ({ value: v, label: a(`kind.${v}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), r ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: Ui },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: r && !!e.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: r },
      l ? i("energy_entity", a(r ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: Ri },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: r },
      c("price", a("f.price", { unit: l ? "kWh" : "m³" })),
      g("price_entity", a("f.price_entity"), a("f.price_entity.help")),
      c("export_price", a("f.export_price")),
      g("export_price_entity", a("f.export_price_entity"))
    ];
  }
  _priceUnits() {
    const t = new Set(Object.values(this.hass.states).map((e) => e.attributes.unit_of_measurement).filter((e) => typeof e == "string" && /\/(kWh|m³|L)$/.test(e)));
    return t.size ? [...t] : [];
  }
  /** Fill in what follows from the sensor: name, icon, and the power sensor that belongs to a meter. */
  _change(t, e) {
    var o;
    const { collection: s, data: i } = this._edit, n = { ...i, [t]: e };
    if (e && (t === "power_entity" || t === "energy_entity") && s !== "phases") {
      const r = (o = this.hass.states[e]) == null ? void 0 : o.attributes.friendly_name;
      !n.name && r && (n.name = lt(r)), t === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = at(this.hass, e));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === pt(i.name)) && (n.icon = pt(n.name)), this._edit = { collection: s, data: n };
  }
  get _canSave() {
    var i;
    const { collection: t, data: e } = this._edit;
    return Object.entries(e).some(([n, o]) => n.endsWith("_entity") && !n.includes("price") && o) && (t === "sources" || !!((i = e.name) != null && i.trim()));
  }
  async _save() {
    var i;
    const { collection: t, data: e } = this._edit, s = { ...e };
    t === "sources" && !((i = s.name) != null && i.trim()) && (s.name = a(`kind.${s.kind}`)), await this._run(et(this.hass, t, [s])) && (this._edit = null);
  }
  async _delete() {
    const { collection: t, data: e } = this._edit;
    await this._run(Is(this.hass, t, e.id)) && (this._edit = null);
  }
  _move(t, e, s) {
    const i = this.config[t].map((n) => n.id);
    [i[e], i[e + s]] = [i[e + s], i[e]], this._run(Vs(this.hass, t, i));
  }
  // ---- import ----
  async openImport() {
    this._error = "";
    let t = null;
    try {
      t = await qs(this.hass);
    } catch {
    }
    this._import = { prefs: t, found: wi(t, this.hass, this.config, (e) => a(`kind.${e}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: t, found: e, off: s } = this._import, i = e.sources.filter((o, r) => !s.has(`s${r}`)), n = e.devices.filter((o, r) => !s.has(`d${r}`));
    if (!(i.length && !await this._run(et(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(et(this.hass, "devices", n))) return;
        const o = ki(t, this.config.devices);
        if (o.length && !await this._run(et(this.hass, "devices", o))) return;
      }
      this._import = null;
    }
  }
  _importDialog() {
    const { found: t, off: e, prefs: s } = this._import, i = t.sources.length + t.devices.length, n = (r) => {
      const l = new Set(e);
      l.delete(r) || l.add(r), this._import = { ...this._import, off: l };
    }, o = (r, l, c) => p`<label class="pick"><input type="checkbox" .checked=${!e.has(r)} @change=${() => n(r)} />
      <ha-icon .icon=${l}></ha-icon><div>${c.name}<small>${[c.energy_entity, c.export_energy_entity].filter(Boolean).join(", ")}</small>
        ${c.kind === "gas" || c.kind === "water" ? u : p`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return p`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > e.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${t.sources.length ? p`<h3>${a("set.sources")}</h3>${t.sources.map((r, l) => o(`s${l}`, Ct[r.kind], r))}` : u}
      ${t.devices.length ? p`<h3>${a("set.devices")}</h3>${t.devices.map((r, l) => o(`d${l}`, ut(r), r))}` : u}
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
    const o = t.power_entity ?? ("current_entity" in t ? t.current_entity : null) ?? t.energy_entity ?? e[0], r = this.hass.states[o];
    return { text: r ? `${r.attributes.friendly_name ?? o}: ${r.state} ${r.attributes.unit_of_measurement ?? ""}` : o, warn: !1 };
  }
  _list(t, e, s) {
    const i = this.config[t];
    return p`<section class="card pad">
      <h2>${a(`set.${t}`)}</h2>
      <p class="text">${a(`set.${t}_text`)}</p>
      ${i.length ? p`<div class="rows">${i.map((n, o) => {
      var c;
      const r = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((g) => g.id === n.parent_id)) == null ? void 0 : c.name : null;
      return p`<em-list-row .icon=${e(n)} .heading=${n.name} .secondary=${l ? `${r.text} (${a("dev.behind", { name: l })})` : r.text} .variant=${r.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: t, data: { ...n } };
      }}>
          <span class="move" @click=${(g) => g.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${o === 0 || this._busy} @click=${() => this._move(t, o, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${o === i.length - 1 || this._busy} @click=${() => this._move(t, o, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : u}
      <div><button class="outline" @click=${() => this.add(t)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  _general() {
    const t = this.config.settings;
    return p`<section class="card pad">
        <h2>${a("set.general")}</h2>
        <em-form .hass=${this.hass} .data=${{ ...t, _min: t.peak_min_w / 1e3 }} .fields=${[
      { key: "default_range", kind: "select", label: a("f.default_range"), helper: a("f.default_range.help"), options: mt() },
      { key: "fuse_a", kind: "number", label: a("f.fuse_a"), unit: "A" },
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: jt },
      { key: "_min", kind: "number", label: a("f.peak_min_w"), helper: a("f.peak_min_w.help"), unit: "kW", step: 0.1 }
    ]} @value-changed=${(e) => this._setting(e.detail.key, e.detail.value)}></em-form>
      </section>`;
  }
  _peaks() {
    var o;
    const t = ((o = this.live) == null ? void 0 : o.month) ?? this.config.live.month, [e, s] = t.split("-").map(Number), i = Array.from({ length: 11 }, (r, l) => new Date(Date.UTC(e, s - 1 - (11 - l), 1)).toISOString().slice(0, 7)), n = (this.live ?? this.config.live).months;
    return p`<section class="card pad">
        <h2>${a("set.peaks")}</h2>
        <p class="text">${a("set.peaks_text")}</p>
        <div class="months">${i.map((r) => p`<label>${(/* @__PURE__ */ new Date(`${r}-15T12:00:00Z`)).toLocaleDateString(dt(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[r] ? String(n[r].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(Bs(this.hass, r, c === "" ? null : Number(c) * 1e3));
    }} /></label>`)}</div>
      </section>`;
  }
  /** Typing a number saves once you stop, not at every key. */
  _setting(t, e) {
    Object.assign(this._pending, t === "_min" ? { peak_min_w: Math.round((e ?? 0) * 1e3) } : { [t]: e }), this.config = { ...this.config, settings: { ...this.config.settings, ...this._pending } }, window.clearTimeout(this._timer), this._timer = window.setTimeout(() => {
      const s = this._pending;
      this._pending = {}, this._run(Hs(this.hass, s));
    }, 600);
  }
  render() {
    const t = this._edit, e = t && !t.data.id, s = (t == null ? void 0 : t.collection) === "sources" ? "source" : (t == null ? void 0 : t.collection) === "phases" ? "phase" : "device";
    return p`
      <div><button class="outline" @click=${this.openImport}><ha-icon icon="mdi:import"></ha-icon>${a("empty.import")}</button></div>
      <div class="cols">
        <div class="col">
          ${this._list("sources", (i) => i.icon || Ct[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", ut, a("set.add_device"))}
          ${this._peaks()}
        </div>
      </div>
      ${t ? p`<em-dialog .heading=${e ? a(`set.new_${s}`) : t.data.name || a("set.edit")} .saveLabel=${e ? a("add") : ""} .busy=${this._busy} .canSave=${this._canSave} .error=${this._error} .removable=${!e}
        @closed=${() => this._edit = null} @save=${this._save} @remove=${this._delete}>
        <em-form .hass=${this.hass} .fields=${this._fields()} .data=${t.data} @value-changed=${(i) => this._change(i.detail.key, i.detail.value)}></em-form></em-dialog>` : u}
      ${this._import ? this._importDialog() : u}`;
  }
};
ee.styles = [
  q,
  _e,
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
me([
  y({ attribute: !1 })
], ee.prototype, "hass", 2);
me([
  y({ attribute: !1 })
], ee.prototype, "config", 2);
me([
  y({ attribute: !1 })
], ee.prototype, "live", 2);
me([
  y({ attribute: !1 })
], ee.prototype, "noStats", 2);
me([
  j()
], ee.prototype, "_edit", 2);
me([
  j()
], ee.prototype, "_busy", 2);
me([
  j()
], ee.prototype, "_error", 2);
me([
  j()
], ee.prototype, "_import", 2);
ee = me([
  F("em-settings")
], ee);
var Li = Object.defineProperty, Hi = Object.getOwnPropertyDescriptor, K = (t, e, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Hi(e, s) : e, o = t.length - 1, r; o >= 0; o--)
    (r = t[o]) && (n = (i ? r(e, s, n) : r(n)) || n);
  return i && n && Li(e, s, n), n;
};
const Ii = 6e4;
let B = class extends U {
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
    this._started = !0, Qs(this.hass.language), Gs(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, Ii);
    try {
      this._setConfig(await Ls(this.hass));
      const t = await Fs(this.hass, (e) => this._live = e);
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
    var r;
    if (!this._wantHistory) return Promise.resolve({});
    const { from: i, to: n } = si(e, s), o = `${i} ${t.join()}`;
    if (((r = this._history) == null ? void 0 : r.key) !== o) {
      const l = tt(this.hass, t, new Date(i), "day", new Date(n)).catch(() => (this._history = void 0, {}));
      this._history = { key: o, stats: l };
    }
    return this._history.stats;
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const t = this._config;
    if (!t) return;
    const e = ++this._load, s = ei(t), i = this.hass.config.time_zone, n = Date.now(), o = ti(n, i);
    try {
      const [r, l, c, g] = await Promise.all([
        tt(this.hass, s, new Date(o.fine), "5minute"),
        tt(this.hass, s, new Date(o.hourly), "hour"),
        tt(this.hass, s, new Date(o.daily), "day"),
        this._earlier(s, n, i)
      ]);
      if (e !== this._load) return;
      const v = Object.fromEntries(s.map((h) => [h, [...g[h] ?? [], ...c[h] ?? []]])), d = new Date(n).toLocaleDateString(dt(), { month: "long", timeZone: i });
      this._model = oi(t, { fine: r, hourly: l, daily: v }, n, i, d, (h) => Je(this.hass.states, h)), this._noStats = s.filter((h) => !r[h] && !l[h] && !c[h]), this._statsError = "";
    } catch (r) {
      e === this._load && (this._statsError = (r == null ? void 0 : r.message) ?? String(r));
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
    return p`<div class="card empty"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon><h2>${a("empty.title")}</h2>
      <div class="muted">${a(t ? "empty.text" : "empty.user")}</div>
      ${t ? p`<div class="actions"><button class="filled" @click=${() => this._setup("import")}>${a("empty.import")}</button>
        <button class="outline" @click=${() => this._setup("manual")}>${a("empty.manual")}</button></div>` : u}</div>`;
  }
  render() {
    var i, n;
    const t = this._config, e = (n = (i = this.hass) == null ? void 0 : i.user) == null ? void 0 : n.is_admin, s = t && !t.sources.length && !t.devices.length && !t.phases.length;
    return p`
      <div class="bar"><div class="toolbar">
        ${customElements.get("ha-menu-button") ? p`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>` : u}
        <h1>EnergyMind</h1>
        ${this._save ? p`<span class="save ${this._save}" role="status"><ha-icon icon=${this._save === "saving" ? "mdi:cloud-upload-outline" : this._save === "saved" ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>${a(`save.${this._save}`)}</span>` : u}
      </div>
      ${e ? p`<nav>${["overview", "settings"].map((o) => p`<button aria-current=${this._tab === o ? "page" : "false"} @click=${() => this._tab = o}>${a(`tab.${o}`)}</button>`)}</nav>` : u}</div>
      <main>
        ${t && t.version !== "0.2.0" ? p`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : u}
        ${this._error || this._statsError ? p`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : u}
        ${t ? this._tab === "settings" ? p`<em-settings .hass=${this.hass} .config=${t} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(o) => {
      this._flash("saved"), this._setConfig(o.detail);
    }}></em-settings>` : s ? this._empty() : p`<em-overview .hass=${this.hass} .config=${t} .live=${this._live} .model=${this._model} @month-view=${this._monthView}></em-overview>` : u}
      </main>`;
  }
};
B.styles = [
  q,
  _e,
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
K([
  y({ attribute: !1 })
], B.prototype, "hass", 2);
K([
  y({ type: Boolean })
], B.prototype, "narrow", 2);
K([
  j()
], B.prototype, "_config", 2);
K([
  j()
], B.prototype, "_live", 2);
K([
  j()
], B.prototype, "_model", 2);
K([
  j()
], B.prototype, "_tab", 2);
K([
  j()
], B.prototype, "_save", 2);
K([
  j()
], B.prototype, "_error", 2);
K([
  j()
], B.prototype, "_statsError", 2);
K([
  j()
], B.prototype, "_noStats", 2);
K([
  as("em-settings")
], B.prototype, "_settings", 2);
B = K([
  F("energymind-panel")
], B);
export {
  B as EnergyMindPanel
};
