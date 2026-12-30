/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const At = globalThis, is = At.ShadowRoot && (At.ShadyCSS === void 0 || At.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ns = Symbol(), vs = /* @__PURE__ */ new WeakMap();
let Is = class {
  constructor(t, s, i) {
    if (this._$cssResult$ = !0, i !== ns) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = s;
  }
  get styleSheet() {
    let t = this.o;
    const s = this.t;
    if (is && t === void 0) {
      const i = s !== void 0 && s.length === 1;
      i && (t = vs.get(s)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && vs.set(s, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const pi = (e) => new Is(typeof e == "string" ? e : e + "", void 0, ns), W = (e, ...t) => {
  const s = e.length === 1 ? e[0] : t.reduce((i, n, o) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + e[o + 1], e[0]);
  return new Is(s, e, ns);
}, ui = (e, t) => {
  if (is) e.adoptedStyleSheets = t.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
  else for (const s of t) {
    const i = document.createElement("style"), n = At.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = s.cssText, e.appendChild(i);
  }
}, _s = is ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let s = "";
  for (const i of t.cssRules) s += i.cssText;
  return pi(s);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: mi, defineProperty: gi, getOwnPropertyDescriptor: fi, getOwnPropertyNames: vi, getOwnPropertySymbols: _i, getPrototypeOf: yi } = Object, Se = globalThis, ys = Se.trustedTypes, bi = ys ? ys.emptyScript : "", qt = Se.reactiveElementPolyfillSupport, gt = (e, t) => e, Dt = { toAttribute(e, t) {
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
} }, os = (e, t) => !mi(e, t), bs = { attribute: !0, type: String, converter: Dt, reflect: !1, useDefault: !1, hasChanged: os };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Se.litPropertyMetadata ?? (Se.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ye = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, s = bs) {
    if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, s);
      n !== void 0 && gi(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, s, i) {
    const { get: n, set: o } = fi(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? bs;
  }
  static _$Ei() {
    if (this.hasOwnProperty(gt("elementProperties"))) return;
    const t = yi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(gt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(gt("properties"))) {
      const s = this.properties, i = [...vi(s), ..._i(s)];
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
      for (const n of i) s.unshift(_s(n));
    } else t !== void 0 && s.push(_s(t));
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
    var o;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const r = (((o = i.converter) == null ? void 0 : o.toAttribute) !== void 0 ? i.converter : Dt).toAttribute(s, i.type);
      this._$Em = t, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(t, s) {
    var o, r;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const l = i.getPropertyOptions(n), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((o = l.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? l.converter : Dt;
      this._$Em = n;
      const h = c.fromAttribute(s, l.type);
      this[n] = h ?? ((r = this._$Ej) == null ? void 0 : r.get(n)) ?? h, this._$Em = null;
    }
  }
  requestUpdate(t, s, i, n = !1, o) {
    var r;
    if (t !== void 0) {
      const l = this.constructor;
      if (n === !1 && (o = this[t]), i ?? (i = l.getPropertyOptions(t)), !((i.hasChanged ?? os)(o, s) || i.useDefault && i.reflect && o === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(l._$Eu(t, i)))) return;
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
Ye.elementStyles = [], Ye.shadowRootOptions = { mode: "open" }, Ye[gt("elementProperties")] = /* @__PURE__ */ new Map(), Ye[gt("finalized")] = /* @__PURE__ */ new Map(), qt == null || qt({ ReactiveElement: Ye }), (Se.reactiveElementVersions ?? (Se.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ft = globalThis, $s = (e) => e, Tt = ft.trustedTypes, ws = Tt ? Tt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Vs = "$lit$", Ee = `lit$${Math.random().toFixed(9).slice(2)}$`, Bs = "?" + Ee, $i = `<${Bs}>`, He = document, _t = () => He.createComment(""), yt = (e) => e === null || typeof e != "object" && typeof e != "function", rs = Array.isArray, wi = (e) => rs(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function", Gt = `[ 	
\f\r]`, pt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, xs = /-->/g, ks = />/g, Ce = RegExp(`>|${Gt}(?:([^\\s"'>=/]+)(${Gt}*=${Gt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Es = /'/g, Ss = /"/g, Fs = /^(?:script|style|textarea|title)$/i, qs = (e) => (t, ...s) => ({ _$litType$: e, strings: t, values: s }), d = qs(1), zs = qs(2), Re = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), As = /* @__PURE__ */ new WeakMap(), We = He.createTreeWalker(He, 129);
function Gs(e, t) {
  if (!rs(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ws !== void 0 ? ws.createHTML(t) : t;
}
const xi = (e, t) => {
  const s = e.length - 1, i = [];
  let n, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = pt;
  for (let l = 0; l < s; l++) {
    const c = e[l];
    let h, g, p = -1, u = 0;
    for (; u < c.length && (r.lastIndex = u, g = r.exec(c), g !== null); ) u = r.lastIndex, r === pt ? g[1] === "!--" ? r = xs : g[1] !== void 0 ? r = ks : g[2] !== void 0 ? (Fs.test(g[2]) && (n = RegExp("</" + g[2], "g")), r = Ce) : g[3] !== void 0 && (r = Ce) : r === Ce ? g[0] === ">" ? (r = n ?? pt, p = -1) : g[1] === void 0 ? p = -2 : (p = r.lastIndex - g[2].length, h = g[1], r = g[3] === void 0 ? Ce : g[3] === '"' ? Ss : Es) : r === Ss || r === Es ? r = Ce : r === xs || r === ks ? r = pt : (r = Ce, n = void 0);
    const y = r === Ce && e[l + 1].startsWith("/>") ? " " : "";
    o += r === pt ? c + $i : p >= 0 ? (i.push(h), c.slice(0, p) + Vs + c.slice(p) + Ee + y) : c + Ee + (p === -2 ? l : y);
  }
  return [Gs(e, o + (e[s] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class bt {
  constructor({ strings: t, _$litType$: s }, i) {
    let n;
    this.parts = [];
    let o = 0, r = 0;
    const l = t.length - 1, c = this.parts, [h, g] = xi(t, s);
    if (this.el = bt.createElement(h, i), We.currentNode = this.el.content, s === 2 || s === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (n = We.nextNode()) !== null && c.length < l; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const p of n.getAttributeNames()) if (p.endsWith(Vs)) {
          const u = g[r++], y = n.getAttribute(p).split(Ee), _ = /([.?@])?(.*)/.exec(u);
          c.push({ type: 1, index: o, name: _[2], strings: y, ctor: _[1] === "." ? Ei : _[1] === "?" ? Si : _[1] === "@" ? zi : Ut }), n.removeAttribute(p);
        } else p.startsWith(Ee) && (c.push({ type: 6, index: o }), n.removeAttribute(p));
        if (Fs.test(n.tagName)) {
          const p = n.textContent.split(Ee), u = p.length - 1;
          if (u > 0) {
            n.textContent = Tt ? Tt.emptyScript : "";
            for (let y = 0; y < u; y++) n.append(p[y], _t()), We.nextNode(), c.push({ type: 2, index: ++o });
            n.append(p[u], _t());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Bs) c.push({ type: 2, index: o });
      else {
        let p = -1;
        for (; (p = n.data.indexOf(Ee, p + 1)) !== -1; ) c.push({ type: 7, index: o }), p += Ee.length - 1;
      }
      o++;
    }
  }
  static createElement(t, s) {
    const i = He.createElement("template");
    return i.innerHTML = t, i;
  }
}
function st(e, t, s = e, i) {
  var r, l;
  if (t === Re) return t;
  let n = i !== void 0 ? (r = s._$Co) == null ? void 0 : r[i] : s._$Cl;
  const o = yt(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== o && ((l = n == null ? void 0 : n._$AO) == null || l.call(n, !1), o === void 0 ? n = void 0 : (n = new o(e), n._$AT(e, s, i)), i !== void 0 ? (s._$Co ?? (s._$Co = []))[i] = n : s._$Cl = n), n !== void 0 && (t = st(e, n._$AS(e, t.values), n, i)), t;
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
    const { el: { content: s }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? He).importNode(s, !0);
    We.currentNode = n;
    let o = We.nextNode(), r = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let h;
        c.type === 2 ? h = new ot(o, o.nextSibling, this, t) : c.type === 1 ? h = new c.ctor(o, c.name, c.strings, this, t) : c.type === 6 && (h = new Ai(o, this, t)), this._$AV.push(h), c = i[++l];
      }
      r !== (c == null ? void 0 : c.index) && (o = We.nextNode(), r++);
    }
    return We.currentNode = He, n;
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
    t = st(this, t, s), yt(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== Re && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : wi(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && yt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(He.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var o;
    const { values: s, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = bt.createElement(Gs(i.h, i.h[0]), this.options)), i);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === n) this._$AH.p(s);
    else {
      const r = new ki(n, this), l = r.u(this.options);
      r.p(s), this.T(l), this._$AH = r;
    }
  }
  _$AC(t) {
    let s = As.get(t.strings);
    return s === void 0 && As.set(t.strings, s = new bt(t)), s;
  }
  k(t) {
    rs(this._$AH) || (this._$AH = [], this._$AR());
    const s = this._$AH;
    let i, n = 0;
    for (const o of t) n === s.length ? s.push(i = new ot(this.O(_t()), this.O(_t()), this, this.options)) : i = s[n], i._$AI(o), n++;
    n < s.length && (this._$AR(i && i._$AB.nextSibling, n), s.length = n);
  }
  _$AR(t = this._$AA.nextSibling, s) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, s); t !== this._$AB; ) {
      const n = $s(t).nextSibling;
      $s(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var s;
    this._$AM === void 0 && (this._$Cv = t, (s = this._$AP) == null || s.call(this, t));
  }
}
class Ut {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, s, i, n, o) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = s, this._$AM = n, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = m;
  }
  _$AI(t, s = this, i, n) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) t = st(this, t, s, 0), r = !yt(t) || t !== this._$AH && t !== Re, r && (this._$AH = t);
    else {
      const l = t;
      let c, h;
      for (t = o[0], c = 0; c < o.length - 1; c++) h = st(this, l[i + c], s, c), h === Re && (h = this._$AH[c]), r || (r = !yt(h) || h !== this._$AH[c]), h === m ? t = m : t !== m && (t += (h ?? "") + o[c + 1]), this._$AH[c] = h;
    }
    r && !n && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ei extends Ut {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class Si extends Ut {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class zi extends Ut {
  constructor(t, s, i, n, o) {
    super(t, s, i, n, o), this.type = 5;
  }
  _$AI(t, s = this) {
    if ((t = st(this, t, s, 0) ?? m) === Re) return;
    const i = this._$AH, n = t === m && i !== m || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, o = t !== m && (i === m || n);
    n && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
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
    st(this, t);
  }
}
const Mi = { I: ot }, Zt = ft.litHtmlPolyfillSupport;
Zt == null || Zt(bt, ot), (ft.litHtmlVersions ?? (ft.litHtmlVersions = [])).push("3.3.3");
const Pi = (e, t, s) => {
  const i = (s == null ? void 0 : s.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const o = (s == null ? void 0 : s.renderBefore) ?? null;
    i._$litPart$ = n = new ot(t.insertBefore(_t(), o), o, void 0, s ?? {});
  }
  return n._$AI(e), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ue = globalThis;
let T = class extends Ye {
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
    return Re;
  }
};
var Rs;
T._$litElement$ = !0, T.finalized = !0, (Rs = Ue.litElementHydrateSupport) == null || Rs.call(Ue, { LitElement: T });
const Kt = Ue.litElementPolyfillSupport;
Kt == null || Kt({ LitElement: T });
(Ue.litElementVersions ?? (Ue.litElementVersions = [])).push("4.2.2");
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
const Oi = { attribute: !0, type: String, converter: Dt, reflect: !1, hasChanged: os }, ji = (e = Oi, t, s) => {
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
function f(e) {
  return (t, s) => typeof s == "object" ? ji(e, t, s) : ((i, n, o) => {
    const r = n.hasOwnProperty(o);
    return n.constructor.createProperty(o, i), r ? Object.getOwnPropertyDescriptor(n, o) : void 0;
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
const Ci = (e, t, s) => (s.configurable = !0, s.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, s), s);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Ht(e, t) {
  return (s, i, n) => {
    const o = (r) => {
      var l;
      return ((l = r.renderRoot) == null ? void 0 : l.querySelector(e)) ?? null;
    };
    return Ci(s, i, { get() {
      return o(this);
    } });
  };
}
const le = (e, t, s = {}) => e.connection.sendMessagePromise({ type: t, ...s }), Di = (e) => le(e, "energymind/config"), Zs = (e, t) => le(e, "energymind/settings/save", { settings: t }), Ge = (e, t, s) => le(e, "energymind/items/save", { collection: t, items: s }), Ti = (e, t, s) => le(e, "energymind/items/delete", { collection: t, item_id: s }), Ni = (e, t, s) => le(e, "energymind/items/reorder", { collection: t, order: s }), Wi = (e, t, s) => le(e, "energymind/peaks/set", { month: t, w: s }), Ms = (e) => le(e, "energymind/me"), Li = (e, t) => le(e, "energymind/me/save", { ...t, language: e.language }), Ui = (e) => le(e, "energymind/me/test"), Hi = (e, t) => e.connection.subscribeMessage(t, { type: "energymind/subscribe" }), Ri = (e) => le(e, "energy/get_prefs"), Ze = (e, t, s, i, n) => t.length ? le(e, "recorder/statistics_during_period", {
  start_time: s.toISOString(),
  ...n ? { end_time: n.toISOString() } : {},
  statistic_ids: t,
  period: i,
  types: ["change", "mean"],
  units: { energy: "kWh", power: "W", volume: "m³" }
}) : Promise.resolve({});
let Fe = "nl-BE", Ie = "EUR";
const Ii = (e, t) => {
  Fe = e.toLowerCase().startsWith("nl") ? "nl-BE" : e || "en-GB", Ie = t || "EUR";
}, et = () => Fe, A = (e, t = 0) => e == null || !Number.isFinite(e) ? "–" : e.toLocaleString(Fe, { minimumFractionDigits: t, maximumFractionDigits: t }), Te = (e, t, s = "long") => (/* @__PURE__ */ new Date(`${e}-15T12:00:00Z`)).toLocaleDateString(Fe, { month: s, ...e.startsWith(t) || s === "short" ? {} : { year: "numeric" } }), Ks = (e) => {
  const t = Math.round(e * 100);
  return t === 0 ? "= 0%" : `${t > 0 ? "▲" : "▼"} ${A(Math.abs(t))}%`;
}, ve = (e) => {
  if (e == null || !Number.isFinite(e)) return "–";
  try {
    return (Math.abs(e) < 5e-3 ? 0 : e).toLocaleString(Fe, { style: "currency", currency: Ie });
  } catch {
    return `${Ie} ${A(e, 2)}`;
  }
}, Ps = (e) => {
  try {
    return e.toLocaleString(Fe, { style: "currency", currency: Ie, maximumFractionDigits: 4 });
  } catch {
    return `${Ie} ${A(e, 4)}`;
  }
}, vt = () => {
  try {
    return new Intl.NumberFormat(Fe, { style: "currency", currency: Ie }).formatToParts(0).find((e) => e.type === "currency").value;
  } catch {
    return Ie;
  }
}, Ys = (e) => e != null && Math.abs(e) >= 1e4 ? [A(e / 1e3, 1), "kW"] : [A(e), "W"], Y = (e) => Ys(e).join(" ").replace(/^– .*/, "–"), Js = (e) => Math.abs(e) >= 100 ? 0 : Math.abs(e) >= 10 ? 1 : 2, fe = (e) => e == null ? "–" : `${A(e, Js(e))} kWh`, Vi = (e) => {
  const t = e.lastIndexOf(" ");
  return t < 0 ? [e, ""] : [e.slice(0, t), e.slice(t + 1)];
}, Bi = (e, t) => e == null ? "–" : t && e < 1 ? `${A(e * 1e3)} l` : `${A(e, Js(e))} m³`, Xs = {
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
  "edit.hint": "Versleep de kaders en kies hoe breed ze zijn: met 1/3 passen er drie naast elkaar. Rechts kies je waarop het overzicht opent. Dit geldt voor alle gebruikers.",
  "edit.gap": "Lege plaats",
  "edit.gap_add": "Lege plaats erna",
  "edit.gap_remove": "Weghalen",
  "edit.hint_gap": "zet een lege plaats na een kader. Op een gsm vallen die weg.",
  "edit.hide": "Verbergen",
  "edit.show": "Terugzetten",
  "edit.hidden": "Verborgen, tik om terug te zetten:",
  "edit.width": "Breedte",
  "width.auto": "Auto",
  "width.third": "1/3",
  "width.half": "1/2",
  "width.two_thirds": "2/3",
  "width.full": "Vol",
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
}, Fi = {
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
  "edit.hint": "Drag the cards and choose how wide they are: at 1/3, three fit side by side. On the right, choose what the overview opens on. This applies to every user.",
  "edit.gap": "Empty spot",
  "edit.gap_add": "Empty spot after this",
  "edit.gap_remove": "Remove",
  "edit.hint_gap": "leaves an empty spot after a card. On a phone those close up.",
  "edit.hide": "Hide",
  "edit.show": "Bring back",
  "edit.hidden": "Hidden, tap to bring back:",
  "edit.width": "Width",
  "width.auto": "Auto",
  "width.third": "1/3",
  "width.half": "1/2",
  "width.two_thirds": "2/3",
  "width.full": "Full",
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
let Qs = Xs;
const qi = (e) => {
  Qs = e != null && e.toLowerCase().startsWith("nl") ? Xs : Fi;
}, a = (e, t = {}) => Object.entries(t).reduce((s, [i, n]) => s.replace(`{${i}}`, String(n)), Qs[e] ?? e), Os = /* @__PURE__ */ new Map(), Gi = (e) => {
  let t = Os.get(e);
  return t || (t = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  }), Os.set(e, t)), t;
}, ne = (e, t) => {
  const s = {};
  for (const i of Gi(t).formatToParts(e)) i.type !== "literal" && (s[i.type] = Number(i.value));
  return s;
}, Q = (e, t, s, i) => {
  const n = Date.UTC(e, t - 1, s);
  let o = n;
  for (let r = 0; r < 2; r++) {
    const l = ne(o, i);
    o += n - Date.UTC(l.year, l.month - 1, l.day, l.hour, l.minute, l.second);
  }
  return o;
}, Yt = (e, t) => {
  const s = ne(e, t);
  return `${s.hour}:${String(s.minute).padStart(2, "0")}`;
}, ue = 36e5, Ne = 3e5, B = (e) => e.reduce((t, s) => t + (s ?? 0), 0), Ke = (e, t) => Array.from({ length: t }, (s, i) => e.length ? e.reduce((n, o) => o[i] === null ? n : (n ?? 0) + o[i], null) : 0), Et = (e, t, s) => e.map((i, n) => i === null ? null : s(i, t[n] ?? 0)), Je = (e) => ({ energy: e.energy_entity, power: e.power_entity, sign: e.power_inverted ? -1 : 1, clip: !0 }), Xe = (e) => e.export_energy_entity || e.export_power_entity ? { energy: e.export_energy_entity, power: e.export_power_entity, clip: !0 } : { energy: null, power: e.energy_entity ? null : e.power_entity, sign: e.power_inverted ? 1 : -1, clip: !0 }, pe = (e) => ({ energy: e.energy_entity, power: e.power_entity, clip: !0 }), ie = (e) => ({ energy: e.energy_entity, power: null }), js = (e) => {
  const t = /* @__PURE__ */ new Set(), s = (i) => {
    const n = i.energy ?? i.power;
    n && t.add(n);
  };
  for (const i of e.sources)
    i.kind === "grid" ? (s(Je(i)), s(Xe(i))) : s(i.kind === "solar" ? pe(i) : ie(i)), i.price_entity && t.add(i.price_entity), i.export_price_entity && t.add(i.export_price_entity);
  for (const i of [...e.devices, ...e.phases]) s(pe(i));
  return [...t];
}, Cs = (e, t) => {
  const s = ne(e, t);
  return {
    fine: Math.floor(e / ue) * ue - ue,
    hourly: Q(s.year, s.month, s.day - 7, t),
    daily: Q(s.year, s.month - 1, 1, t)
  };
}, ei = (e) => {
  const t = (e ?? "").toLowerCase().replace(/ /g, ""), s = t.endsWith("/mwh") ? 1e-3 : t.endsWith("/l") ? 1e3 : 1;
  return /^(ct|cent|cents|eurocent|c|p|pence|øre|öre)\//.test(t) ? s * 0.01 : s;
}, Mt = (e, t) => t.capacity_price_kw_year && e ? Math.max(e, t.peak_min_w || 0) / 1e3 * (t.capacity_price_kw_year / 12) : null, ti = 12, Ds = (e, t) => {
  const s = ne(e, t);
  return { from: Q(s.year, s.month - ti, 1, t), to: Q(s.year, s.month - 1, 1, t) };
}, Pt = (e, t) => {
  const s = Math.min(t.day, e.length);
  let i = 0;
  for (let n = 0; n < s; n++) {
    if (e[n] === null) return null;
    i += e[n] * (n + 1 === t.day ? t.part : 1);
  }
  return i;
}, Le = (e, t) => t && t > 5e-3 ? e / t - 1 : null, Jt = (e) => Object.fromEntries(Object.entries(e).map(([t, s]) => [t, new Map(s.map((i) => [i.start, i]))]));
class Zi {
  constructor(t, s) {
    this.now = s, this.fine = Jt(t.fine), this.hourly = Jt(t.hourly), this.daily = Jt(t.daily);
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
    for (let r = s; r < Math.min(s + ue, this.now); r += Ne) {
      const l = this.fineValue(t, r);
      l !== null && (n = (n ?? 0) + l);
    }
    return n;
  }
  day(t, s, i) {
    var n;
    return this.row(t, (n = this.daily[t.energy ?? t.power]) == null ? void 0 : n.get(s), (i - s) / ue);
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
const Ki = (e, t) => Array.from({ length: Math.round((t - e) / ue) }, (s, i) => e + i * ue);
function Yi(e, t, s, i, n, o, r = () => 1) {
  const l = new Zi(t, s), c = ne(s, i), h = Q(c.year, c.month, c.day, i), g = Q(c.year, c.month, c.day + 1, i), p = Ki(h, g), u = new Date(Date.UTC(c.year, c.month, 0)).getUTCDate(), y = ($) => Q(c.year, c.month, $, i), _ = Math.floor(s / Ne) * Ne, E = {
    now: Array.from({ length: 12 }, ($, w) => {
      const x = _ - (12 - w) * Ne;
      return { start: x, end: x + Ne, tick: w % 2 ? Yt(x + Ne, i) : "", title: `${Yt(x, i)}–${Yt(x + Ne, i)}` };
    }),
    day: p.map(($) => {
      const w = ne($, i).hour;
      return { start: $, end: $ + ue, tick: w % 3 === 0 ? `${w}` : "", title: `${w}:00–${(w + 1) % 24}:00` };
    }),
    month: Array.from({ length: u }, ($, w) => ({
      start: y(w + 1),
      end: y(w + 2),
      tick: w === 0 || (w + 1) % 5 === 0 ? `${w + 1}` : "",
      title: `${w + 1} ${n}`
    }))
  }, b = ($, w) => !$.energy && !$.power ? E[w].map((x) => x.start <= s ? 0 : null) : w === "now" ? E.now.map((x, P) => l.fineValue($, x.start) ?? (P >= 10 ? null : 0)) : w === "day" ? p.map((x) => x > s ? null : l.hour($, x) ?? 0) : E.month.map((x, P) => x.start > s ? null : P + 1 === c.day ? p.reduce((R, j) => R + (j > s ? 0 : l.hour($, j) ?? 0), 0) : l.day($, x.start, x.end) ?? 0), k = ($) => e.sources.filter((w) => w.kind === $), z = k("grid"), S = k("solar"), v = e.devices.filter(($) => !$.parent_id), O = ($) => {
    const w = E[$].length, x = (D) => Ke(D.map((C) => b(C, $)), w).map((C, te) => E[$][te].start > s ? null : C), P = Object.fromEntries(e.devices.map((D) => [D.id, b(pe(D), $)])), R = x(z.map(Je)), j = x(z.map(Xe)), L = x(S.map(pe)), N = Ke(v.map((D) => P[D.id]), w), V = Et(L, j, (D, K) => Math.max(0, D - K)), X = z.length ? Et(R, V, (D, K) => D + K) : E[$].map((D, K) => D.start > s ? null : N[K]);
    return {
      buckets: E[$],
      import: R,
      export: j,
      solar: L,
      house: X,
      solarUsed: V,
      gas: x(k("gas").map(ie)),
      water: x(k("water").map(ie)),
      devices: P,
      unmeasured: Et(X, N, (D, K) => Math.max(0, D - K)),
      phases: Object.fromEntries(e.phases.map((D) => [D.id, b(pe(D), $)]))
    };
  }, U = { now: O("now"), day: O("day"), month: O("month") }, H = Object.fromEntries(["now", "day", "month"].map(($) => {
    const w = U[$], x = (P) => Object.fromEntries(Object.entries(P).map(([R, j]) => [R, B(j)]));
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
  })), he = ($, w) => {
    const x = $ ?? o(w) ?? l.meanAt(w, h, !0);
    return x === null ? null : x * r(w);
  }, ct = ($, w, x, P) => w ? he(l.mean(w, x, P), w) : $, Vt = ($, w) => w ? $.export_price !== null || !!$.export_price_entity : $.price !== null || !!$.price_entity, dt = ($, w, x, P = !1) => {
    const R = $.filter((N) => Vt(N, P));
    if (!R.length) return null;
    const j = (N, V, X, D) => {
      const K = P ? ct(N.export_price, N.export_price_entity, X, D) : ct(N.price, N.price_entity, X, D);
      return V === null || K === null ? null : V * K;
    }, L = Ke(R.map((N) => b(w(N), x).map((V, X) => j(N, V, E[x][X], x))), E[x].length);
    return x === "month" && (L[c.day - 1] = B(dt($, w, "day", P))), L;
  }, hs = ($) => ({
    import: dt(z, Je, $),
    export: dt(z, Xe, $, !0),
    gas: dt(k("gas"), ie, $),
    water: dt(k("water"), ie, $)
  }), ps = { day: hs("day"), month: hs("month") }, us = ($) => {
    const w = (V) => V ? B(V) : null, x = ps[$], P = w(x.import), R = H[$].import, j = z.find((V) => Vt(V, !1)), L = P !== null && R > 0.01 ? P / R : j ? ct(j.price, j.price_entity, E[$][0], $) : null, N = w(x.export);
    return {
      cost: P === null ? null : P - (N ?? 0),
      perKwh: L,
      saved: S.length && L !== null ? H[$].solarUsed * L + (N ?? 0) : null,
      gas: w(x.gas),
      water: w(x.water)
    };
  }, Bt = p.filter(($) => $ <= s).length, ri = (s - p[Bt - 1]) / ue, kt = ($) => {
    let w = 0, x = 0;
    for (let P = 1; P <= 7; P++) {
      const R = Q(c.year, c.month, c.day - P, i);
      let j = null;
      for (let L = 0; L < Bt; L++)
        for (const { ref: N, sign: V } of $) {
          const X = l.hour(N, R + L * ue);
          X !== null && (j = (j ?? 0) + V * X * (L === Bt - 1 ? ri : 1));
        }
      j !== null && (w += j, x++);
    }
    return x >= 3 ? w / x : null;
  }, Oe = ($, w = 1) => $.filter((x) => x.energy || x.power).map((x) => ({ ref: x, sign: w })), ai = z.length ? [...Oe(z.map(Je)), ...Oe(S.map(pe)), ...Oe(z.map(Xe), -1)] : Oe(v.map(pe)), li = {
    house: Le(H.day.house, kt(ai)),
    solar: Le(H.day.solar, kt(Oe(S.map(pe)))),
    gas: Le(H.day.gas, kt(Oe(k("gas").map(ie)))),
    water: Le(H.day.water, kt(Oe(k("water").map(ie))))
  }, ci = ($) => {
    const w = new Date(Date.UTC(c.year, c.month - 1 - $, 1)), x = new Date(Date.UTC(c.year, c.month - $, 0)).getUTCDate(), P = Array.from({ length: x + 1 }, (C, te) => Q(c.year, c.month - $, te + 1, i)), R = (C) => P.slice(0, -1).map((te, ht) => C.energy || C.power ? l.day(C, te, P[ht + 1]) : null), j = (C) => C.length ? Ke(C.map(R), x) : Array(x).fill(null), L = (C, te, ht = !1) => {
      const ms = C.filter((je) => Vt(je, ht));
      return ms.length ? Ke(ms.map((je) => {
        const Ft = ht ? je.export_price_entity : je.price_entity;
        return R(te(je)).map((gs, hi) => {
          const fs = Ft ? he(l.meanAt(Ft, P[hi], !0), Ft) : ht ? je.export_price : je.price;
          return gs === null || fs === null ? null : gs * fs;
        });
      }), x) : null;
    }, N = Object.fromEntries(e.devices.map((C) => [C.id, R(pe(C))])), V = v.length ? Ke(v.map((C) => N[C.id]), x) : Array(x).fill(null), X = j(S.map(pe)), D = j(z.map(Xe)), K = z.length ? j(z.map(Je)).map((C, te) => C === null ? null : C + Math.max(0, (X[te] ?? 0) - (D[te] ?? 0))) : V;
    return {
      key: w.toISOString().slice(0, 7),
      house: K,
      solar: X,
      devices: N,
      unmeasured: Et(K, V, (C, te) => Math.max(0, C - te)),
      gas: j(k("gas").map(ie)),
      water: j(k("water").map(ie)),
      costs: { import: L(z, Je), export: L(z, Xe, !0), gas: L(k("gas"), ie), water: L(k("water"), ie) }
    };
  }, di = Array.from({ length: ti }, ($, w) => ci(w + 1)).filter(($) => [$.house, $.solar, $.gas, $.water].some((w) => w.some((x) => x !== null)));
  return {
    ranges: U,
    totals: H,
    costs: ps,
    hasSun: S.length > 0,
    money: { day: us("day"), month: us("month") },
    compare: { day: li },
    months: di,
    today: { key: `${c.year}-${String(c.month).padStart(2, "0")}`, day: c.day, part: (s - h) / (g - h) }
  };
}
const Ji = { mW: 1e-3, W: 1, kW: 1e3, MW: 1e6, GW: 1e9, TW: 1e12, "BTU/h": 0.29307107 }, Ve = (e, t) => {
  const s = t ? e[t] : void 0;
  return !s || s.state === "" || Number.isNaN(Number(s.state)) ? null : Number(s.state);
}, ut = (e, t) => {
  const s = Ve(e, t);
  return s === null ? null : s * (Ji[e[t].attributes.unit_of_measurement] ?? 1);
};
function Xi(e, t, s) {
  const i = (_) => {
    const E = (_ ?? []).filter((b) => b !== null);
    return E.length ? E[E.length - 1] * 12e3 : null;
  };
  let n = null, o = 0, r = 0;
  const l = e.sources.filter((_) => _.kind === "grid");
  for (const _ of l) {
    const E = ut(t, _.power_entity);
    if (E === null) continue;
    const b = _.power_inverted ? -E : E;
    n = (n ?? 0) + Math.max(0, b), o += _.export_power_entity ? Math.abs(ut(t, _.export_power_entity) ?? 0) : Math.max(0, -b);
  }
  const c = s == null ? void 0 : s.ranges.now;
  l.length && !l.some((_) => _.power_entity) && (n = i(c == null ? void 0 : c.import), o = i(c == null ? void 0 : c.export) ?? 0);
  const h = e.sources.filter((_) => _.kind === "solar");
  if (h.some((_) => _.power_entity)) for (const _ of h) r += Math.max(0, ut(t, _.power_entity) ?? 0);
  else h.length && (r = i(c == null ? void 0 : c.solar) ?? 0);
  const g = Object.fromEntries(e.devices.map((_) => [_.id, _.power_entity ? ut(t, _.power_entity) : i(c == null ? void 0 : c.devices[_.id])])), p = e.devices.filter((_) => !_.parent_id).reduce((_, E) => _ + Math.max(0, g[E.id] ?? 0), 0), u = l.length ? n === null ? null : Math.max(0, n - o + r) : e.devices.length ? p : null, y = Object.fromEntries(e.phases.map((_) => {
    var z;
    const E = Ve(t, _.voltage_entity);
    let b = _.power_entity ? ut(t, _.power_entity) : null, k = Ve(t, _.current_entity);
    return k !== null && ((z = t[_.current_entity]) == null ? void 0 : z.attributes.unit_of_measurement) === "mA" && (k /= 1e3), k === null && b !== null && (k = Math.abs(b) / (E || 230)), b === null && k !== null && (b = k * (E || 230)), [_.id, { w: b, a: k, v: E }];
  }));
  return { import: n, export: o, solar: r, house: u, devices: g, unmeasured: u === null ? null : Math.max(0, u - p), phases: y };
}
const Nt = (e, t, s) => {
  const i = ne(t, s);
  return Q(i.year, i.month, e === "day" ? i.day : 1, s);
}, as = (e, t, s) => {
  const i = ne(t, s);
  return e === "day" ? Q(i.year, i.month, i.day + 1, s) : Q(i.year, i.month + 1, 1, s);
}, ls = (e, t, s, i) => {
  const n = Nt(e, t, i);
  return { view: e, at: n >= Nt(e, s, i) ? null : n };
}, Qi = (e, t, s, i) => {
  const n = e.at ?? Nt(e.view, s, i);
  return ls(e.view, t < 0 ? n - 1 : as(e.view, n, i), s, i);
}, en = (e, t, s, i) => e.at === null || e.view === t ? { view: t, at: e.view === t ? e.at : null } : ls(t, as(e.view, e.at, i) - 1, s, i), q = W`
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
`, ce = W`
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
`, si = W`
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
const tn = { CHILD: 2 }, sn = (e) => (...t) => ({ _$litDirective$: e, values: t });
let nn = class {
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
const { I: on } = Mi, Ts = (e) => e, Ns = () => document.createComment(""), mt = (e, t, s) => {
  var o;
  const i = e._$AA.parentNode, n = t === void 0 ? e._$AB : t._$AA;
  if (s === void 0) {
    const r = i.insertBefore(Ns(), n), l = i.insertBefore(Ns(), n);
    s = new on(r, l, e, e.options);
  } else {
    const r = s._$AB.nextSibling, l = s._$AM, c = l !== e;
    if (c) {
      let h;
      (o = s._$AQ) == null || o.call(s, e), s._$AM = e, s._$AP !== void 0 && (h = e._$AU) !== l._$AU && s._$AP(h);
    }
    if (r !== n || c) {
      let h = s._$AA;
      for (; h !== r; ) {
        const g = Ts(h).nextSibling;
        Ts(i).insertBefore(h, n), h = g;
      }
    }
  }
  return s;
}, De = (e, t, s = e) => (e._$AI(t, s), e), rn = {}, an = (e, t = rn) => e._$AH = t, ln = (e) => e._$AH, Xt = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ws = (e, t, s) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = t; n <= s; n++) i.set(e[n], n);
  return i;
}, cn = sn(class extends nn {
  constructor(e) {
    if (super(e), e.type !== tn.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const n = ln(e), { values: o, keys: r } = this.dt(t, s, i);
    if (!Array.isArray(n)) return this.ut = r, o;
    const l = this.ut ?? (this.ut = []), c = [];
    let h, g, p = 0, u = n.length - 1, y = 0, _ = o.length - 1;
    for (; p <= u && y <= _; ) if (n[p] === null) p++;
    else if (n[u] === null) u--;
    else if (l[p] === r[y]) c[y] = De(n[p], o[y]), p++, y++;
    else if (l[u] === r[_]) c[_] = De(n[u], o[_]), u--, _--;
    else if (l[p] === r[_]) c[_] = De(n[p], o[_]), mt(e, c[_ + 1], n[p]), p++, _--;
    else if (l[u] === r[y]) c[y] = De(n[u], o[y]), mt(e, n[p], n[u]), u--, y++;
    else if (h === void 0 && (h = Ws(r, y, _), g = Ws(l, p, u)), h.has(l[p])) if (h.has(l[u])) {
      const E = g.get(r[y]), b = E !== void 0 ? n[E] : null;
      if (b === null) {
        const k = mt(e, n[p]);
        De(k, o[y]), c[y] = k;
      } else c[y] = De(b, o[y]), mt(e, n[p], b), n[E] = null;
      y++;
    } else Xt(n[u]), u--;
    else Xt(n[p]), p++;
    for (; y <= _; ) {
      const E = mt(e, c[_ + 1]);
      De(E, o[y]), c[y++] = E;
    }
    for (; p <= u; ) {
      const E = n[p++];
      E !== null && Xt(E);
    }
    return this.ut = r, an(e, c), Re;
  }
}), Qe = (e) => e.startsWith("gap-"), dn = ["third", "half", "two_thirds", "full"], Wt = [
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
], Qt = Wt.map((e) => e.id);
function xe(e) {
  const t = [...new Set(e)].filter((s) => Qe(s) || Qt.includes(s));
  return Qt.forEach((s, i) => {
    if (t.includes(s)) return;
    const n = s === "period" ? t.findIndex((o) => {
      var r;
      return ((r = Wt.find((l) => l.id === o)) == null ? void 0 : r.shows) === "period";
    }) : -1;
    t.splice(n >= 0 ? n : i ? t.indexOf(Qt[i - 1]) + 1 : 0, 0, s);
  }), t;
}
function Ls(e, t, s) {
  const i = e.indexOf(s), n = e.filter((o) => o !== t);
  return [...n.slice(0, i), t, ...n.slice(i)];
}
function hn(e, t) {
  const s = xe(e.card_order), i = `gap-${1 + Math.max(0, ...s.filter(Qe).map((n) => Number(n.slice(4))))}`;
  return s.splice(s.indexOf(t) + 1, 0, i), { ...e, card_order: s, card_widths: { ...e.card_widths, [i]: "third" } };
}
function pn(e, t) {
  const { [t]: s, ...i } = e.card_widths;
  return { ...e, card_order: e.card_order.filter((n) => n !== t), card_widths: i };
}
const tt = { grid: "mdi:transmission-tower", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, ii = [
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
], es = ["mdi:power-plug", ...new Set(ii.map(([, e]) => e)), "mdi:coffee-maker", "mdi:garage", "mdi:battery-charging"], Lt = (e) => {
  var t;
  return ((t = ii.find(([s]) => s.test(e))) == null ? void 0 : t[1]) ?? "mdi:power-plug";
}, _e = (e) => e.icon || Lt(e.name);
var un = Object.defineProperty, mn = Object.getOwnPropertyDescriptor, de = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? mn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && un(t, s, n), n;
};
const gn = [1e-3, 2e-3, 5e-3, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
let ee = class extends T {
  constructor() {
    super(...arguments), this.buckets = [], this.stacks = [], this.unit = "kWh", this.summary = "", this.lead = !1, this.light = !1, this._at = null, this._sum = (e) => {
      const t = this.stacks.map((s) => s.values[e]);
      return t.every((s) => s == null) ? null : t.reduce((s, i) => s + (i ?? 0), 0);
    };
  }
  _read(e) {
    var o;
    const t = this._digits, s = [...this.stacks, ...this.below ? [this.below] : []].filter((r) => (r.values[e] ?? 0) > 0).map((r) => `${r.name} ${A(r.values[e], t)}`), i = ((o = this.ghost) == null ? void 0 : o.values[e]) ?? null, n = i === null ? "" : `${this.ghost.name} ${A(i, t)} ${this.unit}`;
    return this._sum(e) === null ? `${this.buckets[e].title}: ${n}` : `${this.buckets[e].title}: ${A(this._sum(e), t)} ${this.unit}${s.length > 1 ? ` (${s.join(", ")})` : ""}${n ? `, ${n}` : ""}`;
  }
  get _digits() {
    if (this.decimals !== void 0) return this.decimals;
    const e = Math.max(0, ...this.buckets.map((t, s) => this._sum(s) ?? 0));
    return e >= 10 ? 1 : e >= 0.1 ? 2 : 3;
  }
  render() {
    var _, E;
    const e = this.buckets.map((b, k) => this._sum(k)), t = Math.max(0, ...e.map((b) => b ?? 0)), s = Math.max(t, ...this.buckets.map((b, k) => {
      var z;
      return ((z = this.ghost) == null ? void 0 : z.values[k]) ?? 0;
    })), i = s > 0 ? gn.find((b) => s / b <= 5) ?? 1e3 : 1, n = Math.max(1, Math.ceil(s / i - 1e-9)) * i, o = Math.max(0, ...(((_ = this.below) == null ? void 0 : _.values) ?? []).map((b) => b ?? 0)), r = o > 5e-4 ? Math.max(o * 1.15, n * 0.05) : 0, l = (b) => `${b / (n + r) * 100}%`, c = Array.from({ length: Math.round(n / i) + 1 }, (b, k) => k * i), h = i < 0.01 ? 3 : i < 0.1 ? 2 : i < 1 ? 1 : 0, g = this.lead && this.stacks[0] ? this.stacks[0].values : e, p = g.reduce((b, k, z) => (k ?? 0) > (g[b] ?? 0) ? z : b, 0), u = this._at !== null && this._at < e.length && (e[this._at] !== null || (((E = this.ghost) == null ? void 0 : E.values[this._at]) ?? null) !== null) ? this._at : null, y = u !== null ? this._read(u) : this.summary || (t > 0 ? a("bars.highest", { v: this._read(p) }) : "");
    return d`
      <div class="out">${y}</div>
      <div class="grid">
        <div class="unit">${this.unit}</div><div></div>
        <div class="y"><b>${A(n, h)}</b>${c.map((b) => d`<span style="bottom:${l(r + b)}">${A(b, h)}</span>`)}</div>
        <div class="plot" role="img" aria-label=${y} @pointerleave=${() => this._at = null}>
          ${c.map((b) => d`<div class="line ${b === 0 ? "zero" : ""}" style="bottom:${l(r + b)}"></div>`)}
          <div class="bars">${this.buckets.map((b, k) => {
      var v, O;
      let z = 0;
      const S = this.stacks.reduce((U, H, he) => (H.values[k] ?? 0) > 0 ? he : U, -1);
      return d`<div class="bar ${u === k ? "on" : ""}" @pointerenter=${() => this._at = k}>
              ${(((v = this.ghost) == null ? void 0 : v.values[k]) ?? 0) > 0 ? d`<i class="ghost" style="bottom:${l(r)};height:${l(this.ghost.values[k])}"></i>` : m}
              ${this.stacks.map((U, H) => {
        const he = U.values[k] ?? 0;
        if (he <= 0) return m;
        const ct = d`<i class=${H === S ? "top" : ""} style="bottom:${l(r + z)};height:${l(he)};--c:${U.color};background:${U.color}"></i>`;
        return z += he, ct;
      })}
              ${(((O = this.below) == null ? void 0 : O.values[k]) ?? 0) > 0 ? d`<i class="neg" style="top:${l(n)};height:${l(this.below.values[k])};background:${this.below.color}"></i>` : m}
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
de([
  f({ attribute: !1 })
], ee.prototype, "buckets", 2);
de([
  f({ attribute: !1 })
], ee.prototype, "stacks", 2);
de([
  f({ attribute: !1 })
], ee.prototype, "below", 2);
de([
  f({ attribute: !1 })
], ee.prototype, "ghost", 2);
de([
  f()
], ee.prototype, "unit", 2);
de([
  f({ type: Number })
], ee.prototype, "decimals", 2);
de([
  f()
], ee.prototype, "summary", 2);
de([
  f({ type: Boolean })
], ee.prototype, "lead", 2);
de([
  f({ type: Boolean, reflect: !0 })
], ee.prototype, "light", 2);
de([
  M()
], ee.prototype, "_at", 2);
ee = de([
  F("em-bars")
], ee);
var fn = Object.defineProperty, vn = Object.getOwnPropertyDescriptor, be = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? vn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && fn(t, s, n), n;
};
let oe = class extends T {
  constructor() {
    super(...arguments), this.name = "", this.icon = "", this.color = "", this.main = { label: "", value: ["–", ""] }, this.compare = { day: null, month: null }, this.than = "", this.range = "day";
  }
  _note() {
    const e = this.compare[this.range];
    if (e === null) return "";
    const t = Math.round(e * 100), s = this.range === "month" ? this.than : a("cmp.usual");
    return t === 0 ? a("cmp.same", { what: s }) : `${t > 0 ? "▲" : "▼"} ${a(t > 0 ? "cmp.more" : "cmp.less", { pct: `${A(Math.abs(t))}%`, what: s })}`;
  }
  render() {
    const e = this._note(), { main: t } = this, s = this.chart;
    return d`<section class="card pad" aria-label=${this.name}>
      <div class="top">
        <div class="title"><ha-icon .icon=${this.icon} style="color:${this.color}"></ha-icon><h2>${this.name}</h2></div>
        <div class="main"><div class="now"><b>${t.value[0]}</b><span>${t.value[1]}</span></div><div class="label">${t.label}${t.cost ? d` · <span class="cost">${t.cost}</span>` : m}</div></div>
      </div>
      <slot name="parts"></slot>
      ${e ? d`<div class="compare"><span class="note">${e}</span></div>` : m}
      ${s ? d`<em-bars .buckets=${s.buckets} .stacks=${s.stacks} .below=${s.below} .ghost=${s.ghost} .unit=${s.unit} .decimals=${s.decimals} .summary=${s.summary ?? ""} .light=${!!s.light}></em-bars>` : m}
      <slot name="past"></slot>
    </section>`;
  }
};
oe.styles = [
  q,
  ce,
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
be([
  f()
], oe.prototype, "name", 2);
be([
  f()
], oe.prototype, "icon", 2);
be([
  f()
], oe.prototype, "color", 2);
be([
  f({ attribute: !1 })
], oe.prototype, "main", 2);
be([
  f({ attribute: !1 })
], oe.prototype, "chart", 2);
be([
  f({ attribute: !1 })
], oe.prototype, "compare", 2);
be([
  f()
], oe.prototype, "than", 2);
be([
  f()
], oe.prototype, "range", 2);
oe = be([
  F("em-carrier")
], oe);
var _n = Object.defineProperty, yn = Object.getOwnPropertyDescriptor, rt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? yn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && _n(t, s, n), n;
};
const St = 72;
let ze = class extends T {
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
    return zs`<path d=${e} class=${i ? "on" : ""} style="stroke:${s}"></path>
      ${i ? zs`<circle r="4.5" style="fill:${s};offset-path:path('${e}');animation-duration:${n.toFixed(1)}s"></circle>` : m}`;
  }
  render() {
    const e = this.live, t = e.house ?? 0, s = this.devices.filter((S) => !S.parent_id && (e.devices[S.id] ?? 0) >= 1).sort((S, v) => e.devices[v.id] - e.devices[S.id]), i = s.slice(0, 4), n = Math.max(0, t - i.reduce((S, v) => S + e.devices[v.id], 0)), o = i.map((S) => ({ name: S.name, w: e.devices[S.id], icon: _e(S), rest: !1 }));
    this.grid && e.house !== null && o.push({ name: a(s.length > 4 ? "flow.rest" : "flow.unmeasured"), w: n, icon: "mdi:help-circle-outline", rest: !0 });
    const r = this._narrow, l = r ? 176 : 214, c = r ? 206 : 236, h = r ? 114 : 140, g = r ? 0 : 4, p = r ? 300 : l - (o.length - 1) * St / 2, u = r ? 316 : 590, y = r ? o.length ? p + (o.length - 1) * St + 30 : 260 : 400, _ = g + 92, E = (S) => {
      const v = p + S * St, O = c + 52;
      return r ? `M${O} ${l + 52}L${O} ${v - 18}Q${O} ${v} ${O - 18} ${v}L206 ${v}` : `M340 ${l}C380 ${l} 370 ${v} 410 ${v}`;
    }, b = r ? 24 : 36, k = b + 84, z = `${a("flow.grid")} ${Y(e.import)}, ${a("flow.solar")} ${Y(e.solar)}, ${a("flow.home")} ${Y(e.house)}`;
    return d`<section class="card pad" aria-label=${a("flow.title")}>
      <div class="head"><h2>${a("flow.title")}</h2><span class="live">${a("range.now")}</span></div>
      <div class="scroll"><div class="area" style="width:${u}px;height:${y}px">
        <svg width=${u} height=${y} role="img" aria-label=${z}>
          ${this.grid ? this._wire(`M${_} ${l + 4}L${c} ${l + 4}`, e.import ?? 0, "var(--em-grid)") : m}
          ${this.solar && this.grid ? this._wire(`M${h + 34} ${k}C${h + 34} ${l - 30} ${_ + 40} ${l - 10} ${_} ${l - 10}`, e.export, "var(--em-export)") : m}
          ${this.solar ? this._wire(`M${h + 50} ${k}C${h + 50} ${l - 30} ${c - 40} ${l - 10} ${c} ${l - 10}`, Math.max(0, e.solar - e.export), "var(--em-solar)") : m}
          ${o.map((S, v) => this._wire(E(v), S.w, S.rest ? "var(--secondary-text-color)" : "var(--em-grid)"))}
        </svg>
        ${this.grid ? d`<div class="node" style="left:${g}px;top:${l - 46}px;width:92px;height:92px;border-color:var(--em-grid)">
          <ha-icon icon="mdi:transmission-tower" style="color:var(--em-grid)"></ha-icon>
          ${this.solar ? d`<span>← ${Y(e.export)}</span><b>→ ${Y(e.import)}</b>` : d`<b>${Y(e.import)}</b>`}
          <span class="cap" style="top:calc(100% + 5px)">${a("flow.grid")}</span></div>` : m}
        ${this.solar ? d`<div class="node" style="left:${h}px;top:${b}px;width:84px;height:84px;border-color:var(--em-solar)">
          <ha-icon icon="mdi:solar-power-variant" style="color:var(--em-solar)"></ha-icon><b>${Y(e.solar)}</b>
          <span class="cap" style="bottom:calc(100% + 5px)">${a("flow.solar")}</span></div>` : m}
        <div class="node" style="left:${c}px;top:${l - 52}px;width:104px;height:104px;border-color:var(--primary-text-color)">
          <ha-icon icon="mdi:home"></ha-icon><b style="font-size:18px">${Y(e.house)}</b><span class="cap" style=${r ? "bottom:calc(100% + 5px)" : "top:calc(100% + 5px)"}>${a("flow.home")}</span></div>
        ${o.map((S, v) => d`<div class="use ${r ? "back" : ""}" style="top:${p + v * St - 24}px;left:${r ? 0 : 410}px;width:${r ? 206 : 180}px">
          <span class="ring" style=${S.rest ? "border-color:var(--em-rest)" : ""}><ha-icon .icon=${S.icon} style=${S.rest ? "" : "color:var(--em-grid-text)"}></ha-icon></span>
          <span><span class="name">${S.name}</span><b>${Y(S.w)}</b></span></div>`)}
      </div></div>
    </section>`;
  }
};
ze.styles = [
  q,
  ce,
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
rt([
  f({ attribute: !1 })
], ze.prototype, "live", 2);
rt([
  f({ attribute: !1 })
], ze.prototype, "devices", 2);
rt([
  f({ type: Boolean })
], ze.prototype, "solar", 2);
rt([
  f({ type: Boolean })
], ze.prototype, "grid", 2);
rt([
  M()
], ze.prototype, "_narrow", 2);
ze = rt([
  F("em-flow")
], ze);
var bn = Object.defineProperty, $n = Object.getOwnPropertyDescriptor, cs = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? $n(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && bn(t, s, n), n;
};
let $t = class extends T {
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
$t.styles = [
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
cs([
  f({ attribute: !1 })
], $t.prototype, "bars", 2);
cs([
  f()
], $t.prototype, "picked", 2);
$t = cs([
  F("em-months")
], $t);
var wn = Object.defineProperty, xn = Object.getOwnPropertyDescriptor, Pe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? xn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && wn(t, s, n), n;
};
const ke = [{ key: "import", sign: 1 }, { key: "export", sign: -1 }, { key: "gas", sign: 1 }, { key: "water", sign: 1 }], Us = (e, t) => !!e && (ke.some(({ key: s }) => e.costs.month[s]) || !!t.settings.capacity_price_kw_year), ni = (e, t, s) => ke.reduce((i, { key: n, sign: o }) => i + o * B(e.costs.month[n] ?? []), 0) + (Mt(s == null ? void 0 : s.month_peak_w, t.settings) ?? 0);
let me = class extends T {
  constructor() {
    super(...arguments), this.other = null, this.range = "day", this.label = "", this.past = !1, this._label = (e) => a(e === "import" ? "cost.import" : e === "export" ? "cost.export" : e);
  }
  get _colors() {
    return { import: "var(--em-grid)", export: "var(--em-export)", gas: "var(--em-gas)", water: "var(--em-water)" };
  }
  /** Net cost of each day of an earlier month; null where something was not recorded. */
  _net(e) {
    const t = ke.filter(({ key: s }) => e.costs[s]);
    return e.house.map((s, i) => t.reduce((n, { key: o, sign: r }) => {
      const l = e.costs[o][i];
      return n === null || l === null ? null : n + r * l;
    }, t.length ? 0 : null));
  }
  _rows() {
    var r, l, c;
    const { day: e, month: t } = this.model.costs, s = this.other, i = ke.filter(({ key: h }) => t[h]).map(({ key: h, sign: g }) => {
      const p = s != null && s.costs[h] ? Pt(s.costs[h], this.model.today) : null;
      return { label: this._label(h), color: this._colors[h], day: g * B(e[h]), month: g * B(t[h]), then: p === null ? null : g * p };
    }), n = this.config.settings, o = Mt((r = this.live) == null ? void 0 : r.month_peak_w, n);
    return o !== null && this.range === "month" && i.push({ label: a("cost.capacity"), color: "var(--em-rest)", day: null, month: o, then: s ? Mt((c = (l = this.live) == null ? void 0 : l.months[s.key]) == null ? void 0 : c.w, n) : null }), i;
  }
  _table(e) {
    const t = (l) => e.reduce((c, h) => c + (l(h) ?? 0), 0), s = this.range === "month", i = e.length > 0 && e.every((l) => l.then !== null), n = { day: t((l) => l.day), month: t((l) => l.month), then: i ? t((l) => l.then) : null }, o = this.other ? Te(this.other.key, this.model.today.key.slice(0, 4), "short") : "", r = (l, c) => {
      if (!this.other || !s) return m;
      const h = Le(Math.abs(l), c === null ? null : Math.abs(c));
      return d`<td>${ve(c)}</td><td>${h === null ? "–" : Ks(h)}</td>`;
    };
    return d`<div class="scroll"><table>
      <thead><tr><th scope="col">${a("cost.item")}</th><th scope="col">${this.label}</th>
        ${this.other && s ? d`<th scope="col">${this.past ? o : a("cost.same_days", { month: o })}</th><th scope="col">${a("cost.diff")}</th>` : m}</tr></thead>
      <tbody>${e.map((l) => d`<tr><th scope="row"><span><i style="background:${l.color}"></i>${l.label}</span></th><td>${ve(s ? l.month : l.day)}</td>${r(l.month, l.then)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">${a("cost.total")}</th><td>${ve(s ? n.month : n.day)}</td>${r(n.month, n.then)}</tr></tfoot>
    </table></div>
    ${e.some((l) => l.label === a("cost.capacity")) ? d`<div class="muted note">${a("cost.capacity_note")}</div>` : m}`;
  }
  _past() {
    var r;
    const e = this.model, t = this.config.settings, s = e.today.key.slice(0, 4), i = [...e.months].reverse().filter((l) => ke.some(({ key: c }) => {
      var h;
      return (h = l.costs[c]) == null ? void 0 : h.some((g) => g !== null);
    })).map((l) => {
      var p, u;
      const c = Mt((u = (p = this.live) == null ? void 0 : p.months[l.key]) == null ? void 0 : u.w, t), h = ke.reduce((y, { key: _, sign: E }) => y + E * B(l.costs[_] ?? []), 0) + (c ?? 0), g = this._net(l).includes(null) || !!t.capacity_price_kw_year && c === null;
      return { key: l.key, name: Te(l.key, s), short: Te(l.key, s, "short"), value: h, text: `${A(h)}${g ? "*" : ""}`, label: ve(h), partial: g };
    });
    if (!i.length) return m;
    const n = ni(e, this.config, this.live), o = [...i, { key: e.today.key, name: Te(e.today.key, s), short: Te(e.today.key, s, "short"), value: n, text: A(n), label: ve(n), current: !0 }];
    return d`<em-months .bars=${o} .picked=${((r = this.other) == null ? void 0 : r.key) ?? ""}></em-months>
      <div class="muted note">${a("cost.months")}${i.some((l) => l.partial) ? ` ${a("cost.partial")}` : ""}</div>`;
  }
  render() {
    const e = this.range === "month" ? "month" : "day", t = this._rows(), s = this.model, i = s.costs[e], n = e === "month", o = ke.some(({ key: c }) => i[c]), r = ke.filter(({ key: c, sign: h }) => h > 0 && i[c]).map(({ key: c }) => ({ name: this._label(c), color: this._colors[c], values: i[c] })), l = n && this.other ? { name: Te(this.other.key, s.today.key.slice(0, 4)), values: this._net(this.other) } : void 0;
    return d`<section class="card pad" aria-label=${a("cost.title")}>
      <h2>${a("cost.title")}</h2>
      <div class="total"><b>${ve(t.reduce((c, h) => c + (h[e] ?? 0), 0))}</b><span class="muted">${this.label}</span></div>
      <div class="split">
        ${o ? d`<div class="side"><div class="muted note">${a(this.past ? n ? "cost.past.month" : "cost.past.day" : n ? "cost.sub.month" : "cost.sub.day", { when: this.label })}</div>
          <em-bars .buckets=${s.ranges[e].buckets} .unit=${vt()} .decimals=${2} .stacks=${r} .ghost=${l}
            .below=${i.export ? { name: this._label("export"), color: this._colors.export, values: i.export } : void 0}></em-bars></div>` : m}
        <div class="side">${this._table(t)}${n ? this._past() : m}</div>
      </div>
    </section>`;
  }
};
me.styles = [
  q,
  ce,
  si,
  W`
      :host { display: block; min-width: 0; }
      .split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 36px; }
      @container (max-width: 820px) { .split { grid-template-columns: minmax(0, 1fr); } }
      .side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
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
Pe([
  f({ attribute: !1 })
], me.prototype, "config", 2);
Pe([
  f({ attribute: !1 })
], me.prototype, "model", 2);
Pe([
  f({ attribute: !1 })
], me.prototype, "live", 2);
Pe([
  f({ attribute: !1 })
], me.prototype, "other", 2);
Pe([
  f()
], me.prototype, "range", 2);
Pe([
  f()
], me.prototype, "label", 2);
Pe([
  f({ type: Boolean })
], me.prototype, "past", 2);
me = Pe([
  F("em-costs")
], me);
var kn = Object.defineProperty, En = Object.getOwnPropertyDescriptor, ds = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? En(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && kn(t, s, n), n;
};
let wt = class extends T {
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
wt.styles = [
  q,
  W`
      :host { display: inline-block; min-width: 0; }
      select { font: inherit; font-size: 13px; max-width: 100%; height: 32px; padding: 0 8px; color: var(--primary-text-color); background: var(--em-surface); border: 1px solid var(--em-border-strong); border-radius: 8px; cursor: pointer; }
      select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    `
];
ds([
  f({ attribute: !1 })
], wt.prototype, "months", 2);
ds([
  f()
], wt.prototype, "value", 2);
wt = ds([
  F("em-month-select")
], wt);
var Sn = Object.defineProperty, zn = Object.getOwnPropertyDescriptor, xt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? zn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Sn(t, s, n), n;
};
let Be = class extends T {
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
Be.styles = [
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
xt([
  f({ attribute: !1 })
], Be.prototype, "options", 2);
xt([
  f({ attribute: !1 })
], Be.prototype, "value", 2);
xt([
  f({ reflect: !0 })
], Be.prototype, "size", 2);
xt([
  f({ type: Boolean, reflect: !0 })
], Be.prototype, "wrap", 2);
Be = xt([
  F("em-segmented")
], Be);
var An = Object.defineProperty, Mn = Object.getOwnPropertyDescriptor, at = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Mn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && An(t, s, n), n;
};
let Ae = class extends T {
  constructor() {
    super(...arguments), this.tz = "UTC", this.months = [], this.picked = "", this._narrow = !1, this._resize = new ResizeObserver(([e]) => this._narrow = e.contentRect.width > 0 && e.contentRect.width < 420);
  }
  _go(e) {
    this.dispatchEvent(new CustomEvent("period", { detail: e, bubbles: !0, composed: !0 }));
  }
  _iso(e) {
    const t = ne(e, this.tz);
    return `${t.year}-${String(t.month).padStart(2, "0")}-${String(t.day).padStart(2, "0")}`;
  }
  _pick(e) {
    const [t, s, i] = e.target.value.split("-").map(Number);
    t > 1999 && s && i && this._go(ls(this.period.view, Q(t, s, i, this.tz), Date.now(), this.tz));
  }
  connectedCallback() {
    super.connectedCallback(), this._resize.observe(this);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._resize.disconnect();
  }
  render() {
    const e = this._narrow, t = this.period, s = Date.now(), i = t.at ?? Nt(t.view, s, this.tz), n = ne(i, this.tz).year === ne(s, this.tz).year ? {} : { year: "numeric" }, o = new Date(i).toLocaleDateString(et(), {
      timeZone: this.tz,
      ...t.view === "day" ? { weekday: "short", day: "numeric", month: "short", ...n } : { month: e ? "short" : "long", year: "numeric" }
    }), r = (c) => () => this._go(Qi(t, c, s, this.tz)), l = (c) => a(`period.${c}_${t.view}`);
    return d`
      <em-segmented .size=${e ? "sm" : "md"} .value=${t.view} .options=${[{ value: "day", label: a(t.at === null ? "range.day" : "period.day") }, { value: "month", label: a("range.month") }]}
        @value-changed=${(c) => {
      c.stopPropagation(), this._go(en(t, c.detail.value, s, this.tz));
    }}></em-segmented>
      <div class="step">
        <button class="icon" aria-label=${l("back")} title=${l("back")} @click=${r(-1)}><ha-icon icon="mdi:chevron-left"></ha-icon></button>
        <label class="date"><span aria-live="polite">${o}</span><input type="date" aria-label=${a("period.pick")} .value=${this._iso(i)} max=${this._iso(s)} @change=${this._pick}></label>
        <button class="icon" ?disabled=${t.at === null} aria-label=${l("next")} title=${l("next")} @click=${r(1)}><ha-icon icon="mdi:chevron-right"></ha-icon></button>
        ${t.at === null ? m : d`<button class="icon" aria-label=${a("period.current")} title=${a("period.current")} @click=${() => this._go({ view: t.view, at: null })}><ha-icon icon="mdi:calendar-today"></ha-icon></button>`}
      </div>
      ${t.view === "month" && this.months.length ? d`<div class="with"><span aria-hidden="true">${a("cmp.with")}</span><em-month-select .months=${this.months} .value=${this.picked}></em-month-select></div>` : m}`;
  }
};
Ae.styles = [
  q,
  ce,
  W`
      :host { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 20px; }
      em-segmented { flex: 0 1 auto; }
      .with { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--secondary-text-color); }
      .step { min-width: 0; display: flex; align-items: center; }
      button.icon { width: 36px; height: 36px; }
      .date { position: relative; min-width: 0; padding: 6px 4px; min-width: 92px; border-radius: 8px; text-align: center; font-size: 15px; font-weight: 500; white-space: nowrap; }
      .date:hover { background: var(--em-fill); }
      .date:focus-within { outline: 2px solid var(--primary-color); }
      /* The whole label opens the date picker of the phone or browser. */
      input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; opacity: 0; cursor: pointer; }
      input::-webkit-calendar-picker-indicator { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; }
      @container (max-width: 440px) { :host { gap: 4px; justify-content: space-between; } .date { min-width: 72px; padding: 6px 0; font-size: 14px; } .with { flex: 1 1 100%; justify-content: space-between; padding: 0 2px 2px 8px; } }
    `
];
at([
  f({ attribute: !1 })
], Ae.prototype, "period", 2);
at([
  f()
], Ae.prototype, "tz", 2);
at([
  f({ attribute: !1 })
], Ae.prototype, "months", 2);
at([
  f()
], Ae.prototype, "picked", 2);
at([
  M()
], Ae.prototype, "_narrow", 2);
Ae = at([
  F("em-period")
], Ae);
var Pn = Object.defineProperty, On = Object.getOwnPropertyDescriptor, J = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? On(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Pn(t, s, n), n;
};
const ts = "rest";
let G = class extends T {
  constructor() {
    super(...arguments), this.present = null, this.model = null, this.shown = { view: "day", at: null }, this.period = { view: "day", at: null }, this.editing = !1, this.layout = { card_order: [], card_widths: {}, card_hidden: [], default_range: "day" }, this._dragged = null, this._dom = [], this._places = /* @__PURE__ */ new Map(), this._picked = null, this._of = (e) => this.config.sources.filter((t) => t.kind === e), this._cell = (e) => {
      var t;
      return ((t = this._cards) == null ? void 0 : t.querySelector(`[data-card="${e}"]`)) ?? null;
    }, this._shown = () => xe(this.layout.card_order).filter((e) => {
      var t;
      return (t = this._cell(e)) == null ? void 0 : t.offsetWidth;
    }), this._move = (e) => {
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
      r && r !== e.id && r !== e.over && (this.layout = { ...this.layout, card_order: Ls(xe(this.layout.card_order), e.id, r) }), e.over = r, e.frame = requestAnimationFrame(this._follow);
    }, this._name = (e, t = "long") => Te(e, this.model.today.key.slice(0, 4), t), this._cost = (e) => e == null ? "" : ve(e), this._figure = (e, t = "") => ({ label: this._when(), value: Vi(e), cost: t }), this._pickMonth = (e) => {
      this._month = e.detail;
    };
  }
  willUpdate(e) {
    if (e.has("editing")) {
      this._endDrag();
      const { card_order: t, card_widths: s, card_hidden: i, default_range: n } = this.config.settings;
      this.layout = { card_order: xe(t), card_widths: { ...s }, card_hidden: [...i ?? []], default_range: n }, this._places.clear();
    }
    this._drag || (this._dom = xe(this.editing ? this.layout.card_order : this.config.settings.card_order));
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
    return new Date(s).toLocaleDateString(et(), t === "day" ? { timeZone: i, day: "numeric", month: e } : { timeZone: i, month: e });
  }
  _step(e, t) {
    const s = this._shown(), i = s[s.indexOf(e) + t];
    i && (this.layout = { ...this.layout, card_order: Ls(xe(this.layout.card_order), e, i) });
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
    for (const s of this._dom) {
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
  get _than() {
    return this._other ? this._name(this._other.key) : "";
  }
  get _choices() {
    var e;
    return (((e = this.model) == null ? void 0 : e.months) ?? []).map((t) => ({ key: t.key, label: this._name(t.key) }));
  }
  /** This month against the same days of the chosen month. */
  _ratio(e, t) {
    return e == null || !t || !this.model ? null : Le(e, Pt(t, this.model.today));
  }
  _soFar() {
    const e = this.model, t = this._other;
    if (!e || !t) return m;
    const s = this._name(t.key), i = Pt(t.house, e.today), n = Le(e.totals.month.house, i);
    if (i === null) return d`<div class="muted" style="font-size:14px">${a("cmp.gaps", { month: s })}</div>`;
    if (n === null) return m;
    const o = Math.round(n * 100);
    return d`<div class="strong">${a(`cmp.${this._past ? "whole" : "so_far"}.${o > 0 ? "more" : o < 0 ? "less" : "same"}`, { pct: `${A(Math.abs(o))}%`, month: s, v: fe(i) })}</div>`;
  }
  /** The total of every month; press one to compare with it. */
  _allMonths() {
    var n;
    const e = this.model, t = ((e == null ? void 0 : e.months) ?? []).filter((o) => o.house.some((r) => r !== null));
    if (!e || !t.length) return m;
    const s = (o, r, l = "") => ({ key: o, name: this._name(o), short: this._name(o, "short"), value: r, text: `${A(r)}${l}`, label: fe(r) }), i = [...t].reverse().map((o) => s(o.key, B(o.house), o.house.includes(null) ? "*" : ""));
    return d`<em-months .bars=${[...i, { ...s(e.today.key, e.totals.month.house), current: !0 }]} .picked=${((n = this._other) == null ? void 0 : n.key) ?? ""}></em-months>
      <div class="muted" style="font-size:14px">${a("cmp.months")}${i.some((o) => o.text.endsWith("*")) ? ` ${a("cmp.partial")}` : ""}</div>`;
  }
  _electricity() {
    const e = this.shown.view, t = this.model, s = t == null ? void 0 : t.totals[e], i = (o, r, l) => d`<div><i style="background:${o}"></i><span class="muted">${r}</span><b>${fe(l)}</b></div>`, n = this.config.phases.filter((o) => o.power_entity || o.energy_entity);
    return d`<em-carrier .name=${a("electricity")} icon="mdi:lightning-bolt" color="var(--em-grid)" .main=${this._figure(fe(s == null ? void 0 : s.house), this._cost(t == null ? void 0 : t.money[e].cost))}
      .compare=${{ day: (t == null ? void 0 : t.compare.day.house) ?? null, month: null }} .chart=${this._use(e)}
      .than=${this._than} .range=${e}>
      ${t != null && t.hasSun && s ? d`<div class="legend" slot="parts">
        ${i("var(--em-grid)", a("use.grid"), s.import)}${i("var(--em-solar)", a("use.solar"), s.solarUsed)}${i("var(--em-export)", a("use.export"), s.export)}</div>` : m}
      ${n.length && s ? d`<div class="per" slot="parts"><span class="muted">${a("phase.per")}</span>${n.map((o) => d`<span>${o.name} <b>${fe(s.phases[o.id])}</b></span>`)}</div>` : m}
      ${e === "month" ? d`<div slot="parts">${this._soFar()}</div><div class="past" slot="past">${this._allMonths()}</div>` : m}</em-carrier>`;
  }
  /** What the house uses at this moment, the last hour, and which devices take it. */
  _liveUse(e) {
    const t = this.config.devices.filter((c) => (e.devices[c.id] ?? 0) >= 1).map((c) => ({ name: c.name, icon: _e(c), w: e.devices[c.id] })).sort((c, h) => h.w - c.w);
    this._of("grid").length && (e.unmeasured ?? 0) >= 1 && t.push({ name: a("dev.unmeasured"), icon: "mdi:help-circle-outline", w: e.unmeasured });
    const s = Math.max(1, ...t.map((c) => c.w)), i = this._use("now"), n = i != null && i.stacks.some((c) => c.values.some(Boolean)) ? i : void 0, [o, r] = Ys(e.house), l = ["gas", "water"].flatMap((c) => {
      const h = this._of(c).map((p) => p.power_entity).filter((p) => Ve(this.hass.states, p) !== null), g = h.reduce((p, u) => p + Ve(this.hass.states, u), 0);
      return h.length ? [d`<span><ha-icon .icon=${tt[c]} style="color:var(--em-${c})"></ha-icon>${a(c)} <b>${A(g, g >= 100 ? 0 : 1)} ${this.hass.states[h[0]].attributes.unit_of_measurement ?? ""}</b></span>`] : [];
    });
    return d`<section class="card pad" aria-label=${a("live.title")}>
      <div class="head"><h2>${a("live.title")}</h2><span class="live">${a("range.now")}</span></div>
      <div class="facts"><div class="big"><b>${o}</b><span class="muted">${r}</span></div></div>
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
    const s = t.ranges[e], i = t.totals[e], n = e === "now", o = (c) => n ? c.map((h) => h === null ? null : h * 12) : c, r = e === "month" ? this._other : null, l = i.house > 0 ? `${A(i.solarUsed / i.house * 100)}%` : "0%";
    return {
      buckets: s.buckets,
      unit: n ? "kW" : "kWh",
      summary: t.hasSun ? a(`use.covered.${e !== "now" && this._past ? "past" : e}`, { pct: l }) : "",
      ghost: r ? { name: this._name(r.key), values: r.house } : void 0,
      stacks: t.hasSun ? [{ name: a("use.solar"), color: "var(--em-solar)", values: o(s.solarUsed) }, { name: a("use.grid"), color: "var(--em-grid)", values: o(s.import) }] : [{ name: a("use.total"), color: "var(--em-grid)", values: o(s.house) }],
      below: t.hasSun ? { name: a("use.export"), color: "var(--em-export)", values: o(s.export) } : void 0
    };
  }
  /** What the panels yield, whether the house used it or it went back. */
  _solar() {
    var n;
    if (!this._of("solar").length) return m;
    const e = this.model, t = this.shown.view, s = t === "month" ? this._other : null, i = e ? {
      buckets: e.ranges[t].buckets,
      unit: "kWh",
      light: !0,
      stacks: [{ name: a("solar.title"), color: "var(--em-solar)", values: e.ranges[t].solar }],
      ghost: s ? { name: this._name(s.key), values: s.solar } : void 0
    } : void 0;
    return d`<em-carrier .name=${a("solar.title")} .icon=${tt.solar} color="var(--em-solar)" .main=${this._figure(fe(e == null ? void 0 : e.totals[t].solar))}
      .chart=${i} .compare=${{ day: (e == null ? void 0 : e.compare.day.solar) ?? null, month: this._ratio(e == null ? void 0 : e.totals.month.solar, (n = this._other) == null ? void 0 : n.solar) }}
      .than=${this._than} .range=${t}></em-carrier>`;
  }
  _volume(e) {
    var l;
    const t = this._of(e);
    if (!t.length) return m;
    const s = this.hass.states, i = this.model, n = t.some((c) => {
      var h;
      return /Wh$/.test(((h = s[c.energy_entity ?? ""]) == null ? void 0 : h.attributes.unit_of_measurement) ?? "");
    }), o = (c) => n ? fe(c) : Bi(c, e === "water"), r = this.shown.view;
    return d`<em-carrier .name=${a(e)} .icon=${tt[e]} color="var(--em-${e})" .main=${this._figure(o(i == null ? void 0 : i.totals[r][e]), this._cost(i == null ? void 0 : i.money[r][e]))}
      .chart=${this._volumeChart(e, n)} .compare=${{ day: (i == null ? void 0 : i.compare.day[e]) ?? null, month: this._ratio(i == null ? void 0 : i.totals.month[e], (l = this._other) == null ? void 0 : l[e]) }}
      .than=${this._than} .range=${this.shown.view}></em-carrier>`;
  }
  _volumeChart(e, t) {
    const s = this.model;
    if (!s) return;
    const i = this.shown.view, n = i === "month" ? this._other : null, o = s.ranges[i][e], r = e === "water" && [...o, ...(n == null ? void 0 : n.water) ?? []].every((c) => (c ?? 0) < 1), l = (c) => r ? c.map((h) => h === null ? null : h * 1e3) : c;
    return {
      buckets: s.ranges[i].buckets,
      unit: t ? "kWh" : r ? "l" : "m³",
      decimals: r ? 0 : void 0,
      light: !0,
      stacks: [{ name: a(e), color: `var(--em-${e})`, values: l(o) }],
      ghost: n ? { name: this._name(n.key), values: l(n[e]) } : void 0
    };
  }
  _chips(e) {
    var o;
    const t = this.present, s = (r, l, c, h, g = "", p = h) => d`<div class="chip" title="${l}: ${h}"><ha-icon .icon=${r} style=${g ? `color:${g}` : ""}></ha-icon><span class="long">${l}</span><span class="short">${c}</span>
        <span class="strong long">${h}</span><span class="strong short">${p}</span></div>`, i = this._busiest(e), n = (i == null ? void 0 : i.share) != null ? `${A(i.share * 100)}%` : "";
    return d`<div class="chips">
      ${e.house !== null ? s("mdi:lightning-bolt", a("chip.now"), a("chip.now"), Y(e.house), "var(--em-grid)") : m}
      ${t != null && t.hasSun ? s("mdi:white-balance-sunny", a("chip.solar"), a("flow.solar"), fe(t.totals.day.solar), "var(--em-solar)") : m}
      ${(o = this.live) != null && o.month_peak_w ? s("mdi:summit", a("chip.peak"), a("chip.peak_short"), `${A(this.live.month_peak_w / 1e3, 1)} kW`) : m}
      ${n ? s("mdi:format-columns", i.name, i.name, a("chip.load", { pct: n }), "", n) : m}
      ${t && Us(t, this.config) ? s("mdi:cash", a("chip.cost"), a("cost.title"), ve(ni(t, this.config, this.live))) : m}
      ${t && t.money.month.saved !== null ? s("mdi:piggy-bank-outline", a("chip.saved"), a("chip.saved_short"), ve(t.money.month.saved), "var(--em-solar)") : m}
    </div>`;
  }
  _peak() {
    const e = this.live;
    if (!e || !this._of("grid").some((p) => p.power_entity)) return m;
    const t = (p) => p == null ? "–" : A(p / 1e3, 1), s = Object.entries(e.months).sort(([p], [u]) => p.localeCompare(u)).slice(-12), i = this.config.settings.peak_min_w || 0, n = s.length ? s.reduce((p, [, u]) => p + Math.max(i, u.w), 0) / s.length : null, r = Math.max(i, e.month_peak_w ?? 0) - (e.projected_w ?? 0), l = e.months[e.month], c = l != null && l.ts ? new Date(l.ts * 1e3).toLocaleString(et(), { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: this.hass.config.time_zone }) : "", h = Math.max(1, ...s.map(([, p]) => p.w)), g = (p, u, y) => d`<div><div class="muted strong">${p}</div><div class="big"><b>${u}</b><span class="muted">kW</span></div><div class="muted">${y}</div></div>`;
    return d`<section class="card pad" aria-label=${a("peak.title")}>
      <h2>${a("peak.title")}</h2>
      <div class="facts">
        ${g(a("peak.quarter"), t(e.quarter_w), e.projected_w !== null ? a("peak.expected", { v: `${t(e.projected_w)} kW` }) : "")}
        ${g(a("peak.month"), t(e.month_peak_w), c || (e.month_peak_w ? "" : a("peak.none")))}
        ${g(a("peak.average"), t(n), s.length > 1 ? a("peak.months", { n: s.length }) : s.length ? a("peak.one_month") : "")}
      </div>
      ${e.projected_w !== null ? d`<div class="strong">${r > 0 ? a("peak.room", { v: `${t(r)} kW` }) : a("peak.over")}</div>` : m}
      ${s.length ? d`<div class="months" role="img" aria-label="${a("peak.per_month")}: ${s.map(([p, u]) => `${p} ${t(u.w)}`).join(", ")}">
        ${s.map(([p, u]) => d`<div class=${p === e.month ? "cur" : ""}><div class="fill"><span>${t(u.w)}</span><i style="flex:0 0 ${u.w / h * 82}%"></i></div>
          <span class="cap">${(/* @__PURE__ */ new Date(`${p}-15T12:00:00Z`)).toLocaleDateString(et(), { month: "short" })}</span></div>`)}</div>
        <div class="muted" style="font-size:14px">${a("peak.per_month")}${i ? d`. ${a("peak.min", { v: `${A(i / 1e3, 1)} kW` })}` : m}</div>` : m}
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
    const s = this._busiest(e), i = this.config.settings.fuse_a, n = i || Math.max(1, ...t.map((o) => Math.abs(e.phases[o.id].a ?? 0)));
    return d`<section class="card pad" aria-label=${a("phase.title")}>
      <div class="head"><h2>${a("phase.title")}</h2><span class="live">${a("range.now")}</span></div>
      ${s ? d`<div class="strong">${i ? a("phase.busiest", { name: s.name, pct: `${A(s.share * 100)}%`, a: A(i) }) : a("phase.busiest_plain", { name: s.name })}</div>` : m}
      <div class="scroll"><table class="phase">
        <thead><tr><th scope="col">${a("phase.phase")}</th><th scope="col" style="text-align:left;width:45%">${a("phase.current")}</th><th scope="col">${a("phase.now")}</th><th scope="col">${a("phase.voltage")}</th></tr></thead>
        <tbody>${t.map((o) => {
      const r = e.phases[o.id];
      return d`<tr><th scope="row">${o.name}</th>
            <td><div class="load"><div class="meter"><i style="width:${Math.min(100, Math.abs(r.a ?? 0) / n * 100)}%"></i></div><span>${A(r.a, 1)} A</span></div></td>
            <td>${A(r.w)}</td><td>${A(r.v)}</td></tr>`;
    })}</tbody>
        <tfoot><tr><th scope="row">${a("total")}</th><td></td><td>${A(t.reduce((o, r) => o + (e.phases[r.id].w ?? 0), 0))}</td><td></td></tr></tfoot>
      </table></div>
    </section>`;
  }
  _devices() {
    const e = this.config;
    if (!e.devices.length) return m;
    const t = this.model, s = this.shown.view, i = s === "day" ? 2 : 1, n = t == null ? void 0 : t.totals[s], o = t != null && t.costs[s].import ? B(t.costs[s].import) : null, r = o !== null && (n != null && n.house) ? o / n.house : null, l = (v, O, U, H, he = "") => ({ id: v, name: O, icon: U, v: H, behind: he }), c = e.devices.map((v) => {
      var O;
      return l(v.id, v.name, _e(v), (n == null ? void 0 : n.devices[v.id]) ?? null, v.parent_id ? a("dev.behind", { name: ((O = e.devices.find((U) => U.id === v.parent_id)) == null ? void 0 : O.name) ?? "" }) : "");
    }).sort((v, O) => (O.v ?? 0) - (v.v ?? 0));
    this._of("grid").length && c.push(l(ts, a("dev.unmeasured"), "mdi:help-circle-outline", (n == null ? void 0 : n.unmeasured) ?? null));
    const h = (n == null ? void 0 : n.house) ?? null, g = Math.max(1e-4, ...c.map((v) => v.v ?? 0)), p = c.find((v) => v.id === this._picked) ?? null, u = t == null ? void 0 : t.ranges[s], y = u && p ? p.id === ts ? u.unmeasured : u.devices[p.id] : null, _ = u && y ? u.house.map((v, O) => v === null ? null : Math.max(0, v - (y[O] ?? 0))) : null, E = !!y && !y.some((v) => (v ?? 0) > 5e-4), b = s === "month" ? this._other : null, k = (v) => b ? v === null ? b.house : v === ts ? b.unmeasured : b.devices[v] : void 0, z = (v, O) => {
      if (!b) return m;
      const U = this._ratio(O, k(v)), H = k(v) ? Pt(k(v), t.today) : null;
      return d`<td class="versus" title=${H === null ? "" : `${this._name(b.key)}: ${fe(H)}`}>${U === null ? "–" : Ks(U)}</td>`;
    }, S = (v) => r === null ? m : d`<td>${A(v === null ? null : v * r, 2)}</td>`;
    return d`<section class="card pad" aria-label=${a("dev.title")}>
      <div class="head"><h2>${a("dev.title")}</h2>
</div>
      <div class="split">
        <div class="left">
          <div class="head"><div><div class="strong" style="font-size:16px">${(p == null ? void 0 : p.name) ?? a("dev.all_title")}</div><div class="muted" style="font-size:14px">${a(`sub.${s}`, { when: this._when() })}</div></div>
            ${p ? d`<button class="outline" @click=${() => this._picked = null}>${a("dev.all")}</button>` : m}</div>
          ${u ? d`<em-bars .buckets=${u.buckets} .unit=${"kWh"} .ghost=${b ? { name: this._name(b.key), values: k((p == null ? void 0 : p.id) ?? null) ?? [] } : void 0} .lead=${!!y} .summary=${E ? a("dev.none", { name: p.name }) : ""}
            .stacks=${y ? [{ name: p.name, color: "var(--em-grid)", values: y }, { name: a("dev.rest"), color: "var(--em-rest)", values: _ }] : [{ name: a("use.total"), color: "var(--em-grid)", values: u.house }]}></em-bars>` : m}
        </div>
        <div>
          <div class="scroll"><table class="devs">
            <thead><tr><th scope="col" style="width:40%">${a("dev.device")}</th><th scope="col">kWh</th>${b ? d`<th scope="col">${a("cmp.to", { month: this._name(b.key, "short") })}</th>` : m}
              ${r !== null ? d`<th scope="col">${vt()}</th>` : m}<th scope="col" style="text-align:left;padding-left:16px">${a("dev.share")}</th></tr></thead>
            <tbody>${c.map((v) => d`<tr class=${(p == null ? void 0 : p.id) === v.id ? "on" : ""}>
              <th scope="row"><button aria-pressed=${(p == null ? void 0 : p.id) === v.id ? "true" : "false"} @click=${() => this._picked = this._picked === v.id ? null : v.id}>
                <span class="disc"><ha-icon .icon=${v.icon}></ha-icon></span><span>${v.name}${v.behind ? d`<small>${v.behind}</small>` : m}</span></button></th>
              <td class="sel">${A(v.v, i)}</td>${z(v.id, v.v)}${S(v.v)}
              <td style="padding-left:16px"><div class="share"><div class="meter"><i style="width:${(v.v ?? 0) / g * 100}%"></i></div><span>${h ? `${A((v.v ?? 0) / h * 100)}%` : "–"}</span></div></td></tr>`)}</tbody>
            <tfoot><tr><th scope="row">${a("total")}</th><td>${A(h, i)}</td>${z(null, h)}${S(h)}<td></td></tr></tfoot>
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
    if (!Us(e, this.config))
      return (s = this.hass.user) != null && s.is_admin && this.config.sources.some((n) => n.kind !== "solar") ? d`<section class="card pad"><h2>${a("cost.title")}</h2><div class="muted">${a("cost.empty")}</div></section>` : m;
    const t = this.live && this._past ? { ...this.live, month_peak_w: ((i = this.live.months[e.today.key]) == null ? void 0 : i.w) ?? null } : this.live;
    return d`<em-costs .config=${this.config} .model=${e} .live=${t} .label=${this._when()} .past=${this._past} .other=${this._other} .range=${this.shown.view}></em-costs>`;
  }
  /** The appliances you want to hear about, and what each one is waiting for. */
  _tips() {
    var s;
    const e = ((s = this.live) == null ? void 0 : s.advice) ?? {}, t = this.config.devices.filter((i) => e[i.id]);
    return t.length ? d`<section class="card pad"><div class="head"><h2>${a("tip.title")}</h2><span class="live">${a("range.now")}</span></div><div class="tips">${t.map((i) => {
      const n = e[i.id], o = n.state.startsWith("good"), r = n.need_w * (this.config.settings.advice_solar_pct ?? 80) / 100;
      return d`<div class="tip"><span class="disc ${o ? "go" : n.state === "running" ? "on" : ""}"><ha-icon .icon=${_e(i)}></ha-icon></span>
        <div><div class="strong">${i.name}</div><div class=${o ? "strong" : "muted"}>${a(`tip.${n.state}`, { free: Y(n.surplus_w ?? 0), need: Y(r) })}</div></div></div>`;
    })}</div></section>` : m;
  }
  _card(e, t) {
    var i;
    const s = this._of("grid").length > 0 || this._of("solar").length > 0 || this.config.devices.length > 0;
    if (Qe(e)) return "";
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
        return d`<section class="card bar" aria-label=${a("period.title")}><em-period .months=${this._choices} .picked=${((i = this._other) == null ? void 0 : i.key) ?? ""} .period=${this.period} .tz=${this.hass.config.time_zone}></em-period></section>`;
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
    if (Qe(e)) return a("edit.gap");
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
  _setWidth(e, t) {
    const { [e]: s, ...i } = this.layout.card_widths;
    this.layout = { ...this.layout, card_widths: t ? { ...i, [e]: t } : i };
  }
  _hide(e, t) {
    const s = this.layout.card_hidden.filter((i) => i !== e);
    this.layout = { ...this.layout, card_hidden: t ? [...s, e] : s }, this._places.delete(e);
  }
  _grip(e, t, s) {
    var l;
    const i = this._title(e), n = (l = Wt.find((c) => c.id === e)) == null ? void 0 : l.shows, o = Qe(e), r = a(o ? "edit.gap_remove" : "edit.gap_add");
    return d`<div class="grip"><ha-icon icon="mdi:drag"></ha-icon><span class="name">${i}</span>
      ${n ? d`<span class="muted always">${a(n === "now" ? "edit.now" : "edit.period")}</span>` : m}
      <span class="tools">
      ${o ? m : d`<button class="icon" aria-label="${a("edit.hide")}: ${i}" title=${a("edit.hide")} @click=${() => this._hide(e, !0)}><ha-icon icon="mdi:eye-off-outline"></ha-icon></button>`}
      <button class="icon gaps" aria-label="${r}: ${i}" title=${r} @click=${() => this.layout = o ? pn(this.layout, e) : hn(this.layout, e)}><ha-icon icon=${o ? "mdi:close" : "mdi:plus-box-outline"}></ha-icon></button>
      <button class="icon" ?disabled=${t} aria-label="${a("set.up")}: ${i}" title=${a("set.up")} @click=${() => this._step(e, -1)}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
      <button class="icon" ?disabled=${s} aria-label="${a("set.down")}: ${i}" title=${a("set.down")} @click=${() => this._step(e, 1)}><ha-icon icon="mdi:arrow-down"></ha-icon></button></span>
      <em-segmented size="sm" role="group" aria-label="${a("edit.width")}: ${i}" .value=${this.layout.card_widths[e] ?? ""} .options=${[...o ? [] : [""], ...dn].map((c) => ({ value: c, label: a(`width.${c || "auto"}`) }))}
        @value-changed=${(c) => this._setWidth(e, c.detail.value)}></em-segmented></div>`;
  }
  render() {
    const e = Xi(this.config, this.hass.states, this.present), t = this.editing, s = this.period.at !== this.shown.at || this.period.view !== this.shown.view, i = t ? xe(this.layout.card_order) : this._dom, n = new Set(t ? this.layout.card_hidden : this.config.settings.card_hidden ?? []), o = this._dom.filter((h) => !n.has(h)).map((h) => {
      var g;
      return { id: h, size: ((g = Wt.find((p) => p.id === h)) == null ? void 0 : g.size) ?? "", content: this._card(h, e) };
    }).filter((h) => h.content !== m), r = t ? this._dom.filter((h) => n.has(h) && this._card(h, e) !== m) : [], l = t ? this.layout.card_widths : this.config.settings.card_widths ?? {}, c = i.filter((h) => o.some((g) => g.id === h));
    return d`
      ${t ? d`<div class="hint"><span>${a("edit.hint")} <span class="only-wide"><ha-icon icon="mdi:plus-box-outline"></ha-icon> ${a("edit.hint_gap")}</span></span>
          <em-segmented size="sm" aria-label=${a("f.default_range")} .options=${[{ value: "day", label: a("range.day") }, { value: "month", label: a("range.month") }]} .value=${this.layout.default_range}
            @value-changed=${(h) => this.layout = { ...this.layout, default_range: h.detail.value }}></em-segmented>
          <button class="text" @click=${() => this.layout = { card_order: xe([]), card_widths: {}, card_hidden: [], default_range: "day" }}>${a("edit.reset")}</button></div>
        ${r.length ? d`<div class="hidden" role="group" aria-label=${a("edit.hidden")}><span class="muted">${a("edit.hidden")}</span>${r.map((h) => d`<button class="chip" aria-label="${a("edit.show")}: ${this._title(h)}" title=${a("edit.show")} @click=${() => this._hide(h, !1)}><ha-icon icon="mdi:eye-outline"></ha-icon>${this._title(h)}</button>`)}</div>` : m}` : this._chips(e)}
      <div class="cards ${t ? "edit" : ""} ${s ? "busy" : ""}" aria-busy=${s ? "true" : "false"}>${cn(o, (h) => h.id, ({ id: h, size: g, content: p }) => d`
        <div class="cell ${l[h] ?? g} ${this._dragged === h ? "dragged" : ""}" data-card=${h} ?data-gap=${Qe(h)} style=${this._dragged ? `order:${i.indexOf(h)}` : ""} @pointerdown=${(u) => this._hold(u, h)}>
          ${t ? this._grip(h, h === c[0], h === c[c.length - 1]) : m}
          <div class="body" ?inert=${t}>${p}</div></div>`)}</div>`;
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
G.styles = [
  q,
  ce,
  si,
  W`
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
    `
];
J([
  f({ attribute: !1 })
], G.prototype, "hass", 2);
J([
  f({ attribute: !1 })
], G.prototype, "config", 2);
J([
  f({ attribute: !1 })
], G.prototype, "live", 2);
J([
  f({ attribute: !1 })
], G.prototype, "present", 2);
J([
  f({ attribute: !1 })
], G.prototype, "model", 2);
J([
  f({ attribute: !1 })
], G.prototype, "shown", 2);
J([
  f({ attribute: !1 })
], G.prototype, "period", 2);
J([
  f({ type: Boolean })
], G.prototype, "editing", 2);
J([
  M()
], G.prototype, "layout", 2);
J([
  M()
], G.prototype, "_dragged", 2);
J([
  Ht(".cards")
], G.prototype, "_cards", 2);
J([
  M()
], G.prototype, "_picked", 2);
J([
  M()
], G.prototype, "_month", 2);
G = J([
  F("em-overview")
], G);
var jn = Object.defineProperty, Cn = Object.getOwnPropertyDescriptor, ge = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Cn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && jn(t, s, n), n;
};
let Dn = 0;
const zt = 40;
let se = class extends T {
  constructor() {
    super(...arguments), this.label = "", this.helper = "", this.value = null, this.units = [], this._open = !1, this._query = "", this._index = 0, this._all = !1, this._id = `em-pick-${++Dn}`;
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
    const s = Math.min(t.length, zt) - 1;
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
        ${s.slice(0, zt).map((i, n) => d`<div class="opt ${n === this._index ? "on" : ""}" id="${this._id}-${n}" role="option" aria-selected=${n === this._index ? "true" : "false"}
          @pointermove=${() => this._index = n} @click=${() => this._set(i.entity_id)}>
          <div><span>${i.attributes.friendly_name ?? i.entity_id}</span><span class="id">${i.entity_id}</span></div><div class="val">${t(i)}</div></div>`)}
        ${s.length > zt ? d`<div class="foot">${a("pick.more", { n: s.length - zt })}</div>` : m}
        ${s.length ? m : d`<div class="foot">${a("pick.none")}</div>`}
        ${this.units.length && !this._all ? d`<button class="text" @click=${() => this._all = !0}>${a("pick.all")}</button>` : m}
      </div>` : m}
      ${this.helper ? d`<div class="help">${this.helper}</div>` : m}`;
  }
};
se.styles = [
  q,
  ce,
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
ge([
  f({ attribute: !1 })
], se.prototype, "hass", 2);
ge([
  f()
], se.prototype, "label", 2);
ge([
  f()
], se.prototype, "helper", 2);
ge([
  f({ attribute: !1 })
], se.prototype, "value", 2);
ge([
  f({ attribute: !1 })
], se.prototype, "units", 2);
ge([
  M()
], se.prototype, "_open", 2);
ge([
  M()
], se.prototype, "_query", 2);
ge([
  M()
], se.prototype, "_index", 2);
ge([
  M()
], se.prototype, "_all", 2);
se = ge([
  F("em-entity-picker")
], se);
var Tn = Object.defineProperty, Nn = Object.getOwnPropertyDescriptor, Rt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Nn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Tn(t, s, n), n;
};
let it = class extends T {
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
Rt([
  f({ type: Boolean, reflect: !0 })
], it.prototype, "checked", 2);
Rt([
  f({ type: Boolean, reflect: !0 })
], it.prototype, "disabled", 2);
Rt([
  f()
], it.prototype, "label", 2);
it = Rt([
  F("em-toggle")
], it);
var Wn = Object.defineProperty, Ln = Object.getOwnPropertyDescriptor, It = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Ln(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Wn(t, s, n), n;
};
let nt = class extends T {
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
          const o = i(n);
          this._emit(e.key, o === "" || Number.isNaN(Number(o)) ? null : Number(o));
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
nt.styles = [
  q,
  ce,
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
It([
  f({ attribute: !1 })
], nt.prototype, "hass", 2);
It([
  f({ attribute: !1 })
], nt.prototype, "fields", 2);
It([
  f({ attribute: !1 })
], nt.prototype, "data", 2);
nt = It([
  F("em-form")
], nt);
var Un = Object.defineProperty, Hn = Object.getOwnPropertyDescriptor, qe = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Hn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Un(t, s, n), n;
};
let ye = class extends T {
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
ye.styles = [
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
qe([
  f()
], ye.prototype, "icon", 2);
qe([
  f()
], ye.prototype, "heading", 2);
qe([
  f()
], ye.prototype, "secondary", 2);
qe([
  f()
], ye.prototype, "value", 2);
qe([
  f({ type: Boolean })
], ye.prototype, "clickable", 2);
qe([
  f({ reflect: !0 })
], ye.prototype, "variant", 2);
ye = qe([
  F("em-list-row")
], ye);
var Rn = Object.defineProperty, In = Object.getOwnPropertyDescriptor, lt = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? In(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Rn(t, s, n), n;
};
let Me = class extends T {
  constructor() {
    super(...arguments), this._error = "", this._tested = "", this._queue = Promise.resolve(), this._toggle = (e, t, s) => s ? [...e.filter((i) => i !== t), t] : e.filter((i) => i !== t);
  }
  async connectedCallback() {
    super.connectedCallback();
    try {
      this._me = await Ms(this.hass);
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
        this._error = (t == null ? void 0 : t.message) ?? String(t), this.dispatchEvent(new CustomEvent("failed")), this._me = await Ms(this.hass).catch(() => this._me);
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
    var r;
    const e = this._me, t = this._error ? d`<div class="err" role="alert">${this._error}</div>` : m;
    if (!e) return t;
    const s = this.config.devices.filter((l) => l.advice), i = (r = this.hass.user) == null ? void 0 : r.is_admin, n = e.services.filter((l) => !e.targets.some((c) => c.service === l)).map((l) => ({ service: l, name: l.replace(/^notify\.(mobile_app_)?/, "").replace(/_/g, " "), mine: !1 })), o = [...e.targets, ...n];
    return d`<section class="card pad">
      <div class="main"><h2>${a("me.title")}</h2><em-toggle .label=${a("me.title")} .checked=${e.enabled} @change=${(l) => this._enable(l.detail.checked)}></em-toggle></div>
      <p class="text">${a("me.text")}</p>
      ${t}
      ${s.length ? m : d`<div class="warn">${a(i ? "me.no_appliances_admin" : "me.no_appliances")}</div>`}
      ${e.enabled ? d`
        ${s.length ? d`<h3>${a("me.appliances")}</h3><div class="rows">${s.map((l) => d`<em-list-row .icon=${_e(l)} .heading=${l.name}>
          <em-toggle .label=${l.name} .checked=${!e.muted.includes(l.id)} @change=${(c) => this._save({ muted: this._toggle(e.muted, l.id, !c.detail.checked) })}></em-toggle></em-list-row>`)}</div>` : m}
        <h3>${a("me.phones")}</h3>
        ${o.length ? d`<div class="rows">${o.map((l) => d`<em-list-row .icon=${l.service.includes("mobile_app_") ? "mdi:cellphone" : "mdi:bell-outline"} .heading=${l.name} .secondary=${l.mine ? a("me.mine") : ""}>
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
Me.styles = [
  q,
  ce,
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
lt([
  f({ attribute: !1 })
], Me.prototype, "hass", 2);
lt([
  f({ attribute: !1 })
], Me.prototype, "config", 2);
lt([
  M()
], Me.prototype, "_me", 2);
lt([
  M()
], Me.prototype, "_error", 2);
lt([
  M()
], Me.prototype, "_tested", 2);
Me = lt([
  F("em-notifications")
], Me);
const Hs = (e) => new Set(e.toLowerCase().replace(/^[a-z_]+\./, "").split(/[^a-z0-9]+/).filter(Boolean));
function Ot(e, t) {
  var o, r;
  const s = (r = (o = e.entities) == null ? void 0 : o[t]) == null ? void 0 : r.device_id;
  if (!s) return null;
  const i = Hs(t), n = Object.values(e.states).filter((l) => {
    var c, h;
    return l.entity_id !== t && ((h = (c = e.entities) == null ? void 0 : c[l.entity_id]) == null ? void 0 : h.device_id) === s && l.attributes.device_class === "power";
  }).map((l) => {
    const c = Hs(l.entity_id), h = [...c].filter((g) => i.has(g)).length;
    return { id: l.entity_id, score: h - (c.size - h) * 0.5 };
  }).sort((l, c) => c.score - l.score);
  return !n.length || n.length > 1 && n[0].score === n[1].score ? null : n[0].id;
}
const ss = (e, t) => {
  var s;
  return String(((s = e.states[t]) == null ? void 0 : s.attributes.friendly_name) ?? t);
}, jt = (e) => e.replace(/[\s_-]+(total|totaal)?[\s_-]*(energy|energie|power|vermogen|verbruik|consumption|kwh|teller|import|usage)([\s_-]+(total|totaal|active|actief))?$/i, "").trim() || e;
function Vn(e, t, s, i) {
  var h, g, p;
  const n = /* @__PURE__ */ new Set();
  for (const u of s.sources) for (const y of [u.energy_entity, u.export_energy_entity]) y && n.add(y);
  for (const u of s.devices) u.energy_entity && n.add(u.energy_entity);
  const o = [], r = (u) => ({ price: (u == null ? void 0 : u.number_energy_price) ?? null, price_entity: (u == null ? void 0 : u.entity_energy_price) ?? null }), l = (u) => {
    const y = u.energy_entity ?? u.export_energy_entity;
    y && !n.has(y) && (n.add(y), o.push(u));
  };
  for (const u of (e == null ? void 0 : e.energy_sources) ?? [])
    if (u.type === "grid") {
      const y = u.flow_from ?? (u.stat_energy_from ? [u] : []), _ = u.flow_to ?? (u.stat_energy_to ? [{ stat_energy_to: u.stat_energy_to, number_energy_price: u.number_energy_price_export, entity_energy_price: u.entity_energy_price_export }] : []), E = ((h = u.power) == null ? void 0 : h[0]) ?? u, b = E.power_config ?? {}, k = b.stat_rate_from ? { power_entity: b.stat_rate_from, export_power_entity: b.stat_rate_to } : b.stat_rate_inverted ? { power_entity: b.stat_rate_inverted, power_inverted: !0 } : { power_entity: b.stat_rate ?? E.stat_rate ?? null }, z = Math.max(y.length, _.length);
      for (let S = 0; S < z; S++) {
        const v = ((g = y[S]) == null ? void 0 : g.stat_energy_from) ?? null, O = ((p = _[S]) == null ? void 0 : p.stat_energy_to) ?? null, U = r(_[S]), H = S === 0 ? k.power_entity ? k : { power_entity: v && z === 1 ? Ot(t, v) : null } : {};
        l({
          kind: "grid",
          name: z > 1 && v ? jt(ss(t, v)) : i("grid"),
          energy_entity: v,
          export_energy_entity: O && !n.has(O) ? O : null,
          ...r(y[S]),
          export_price: U.price,
          export_price_entity: U.price_entity,
          ...H
        });
      }
    } else if (["solar", "gas", "water"].includes(u.type) && u.stat_energy_from) {
      const y = e.energy_sources.filter((_) => _.type === u.type).length > 1;
      l({
        kind: u.type,
        name: y ? jt(ss(t, u.stat_energy_from)) : i(u.type),
        energy_entity: u.stat_energy_from,
        power_entity: u.stat_rate ?? (u.type === "solar" ? Ot(t, u.stat_energy_from) : null),
        ...u.type === "solar" ? {} : r(u)
      });
    }
  const c = [];
  for (const u of (e == null ? void 0 : e.device_consumption) ?? []) {
    if (!u.stat_consumption || n.has(u.stat_consumption)) continue;
    n.add(u.stat_consumption);
    const y = u.name || jt(ss(t, u.stat_consumption));
    c.push({ name: y, icon: Lt(y), energy_entity: u.stat_consumption, power_entity: u.stat_rate ?? Ot(t, u.stat_consumption) });
  }
  return { sources: o, devices: c };
}
function Bn(e, t) {
  const s = new Map(t.map((n) => [n.energy_entity, n])), i = [];
  for (const n of (e == null ? void 0 : e.device_consumption) ?? []) {
    const o = s.get(n.stat_consumption), r = n.included_in_stat ? s.get(n.included_in_stat) : void 0;
    o && r && !o.parent_id && i.push({ ...o, parent_id: r.id });
  }
  return i;
}
var Fn = Object.defineProperty, qn = Object.getOwnPropertyDescriptor, $e = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? qn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Fn(t, s, n), n;
};
let re = class extends T {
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
re.styles = [
  q,
  ce,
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
$e([
  f()
], re.prototype, "heading", 2);
$e([
  f()
], re.prototype, "saveLabel", 2);
$e([
  f({ type: Boolean })
], re.prototype, "busy", 2);
$e([
  f({ type: Boolean })
], re.prototype, "canSave", 2);
$e([
  f({ type: Boolean })
], re.prototype, "removable", 2);
$e([
  f()
], re.prototype, "error", 2);
$e([
  M()
], re.prototype, "_sure", 2);
$e([
  Ht("dialog")
], re.prototype, "_dialog", 2);
re = $e([
  F("em-dialog")
], re);
var Gn = Object.defineProperty, Zn = Object.getOwnPropertyDescriptor, we = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Zn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Gn(t, s, n), n;
};
const Ct = ["W", "kW", "MW", "mW"], oi = ["kWh", "Wh", "MWh", "GJ", "MJ"], Kn = ["m³", "L", "ft³", "CCF", "gal", ...oi], Yn = ["L/min", "L/h", "m³/h", "ft³/min", "gal/min", "mL/s", ...Ct];
let ae = class extends T {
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
    const { collection: e, data: t } = this._edit, s = { key: "name", kind: "text", label: a("f.name") }, i = (g, p, u) => ({ key: g, kind: "entity", label: p, helper: u, units: oi }), n = (g, p, u) => ({ key: g, kind: "entity", label: p, helper: u, units: Ct });
    if (e === "devices") {
      const g = this.config.devices.filter((p) => p.id !== t.id && p.parent_id !== t.id);
      return [
        n("power_entity", a("f.power_entity")),
        i("energy_entity", a("f.energy_entity"), a("f.energy_entity.help")),
        { key: "_n", kind: "note", label: a("f.energy_or_power") },
        s,
        { key: "icon", kind: "icon", label: a("f.icon"), icons: t.icon && !es.includes(t.icon) ? [t.icon, ...es] : es },
        { key: "parent_id", kind: "select", label: a("f.parent_id"), helper: a("f.parent_id.help"), show: g.length > 0, options: [{ value: "", label: a("f.none") }, ...g.map((p) => ({ value: p.id, label: p.name }))] },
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
    const o = t.kind, r = o === "grid", l = r || o === "solar", c = (g, p) => ({ key: g, kind: "number", label: p, unit: vt(), show: !(g === "price" && o === "solar") && (g === "price" || r) }), h = (g, p, u) => ({ key: g, kind: "entity", label: p, helper: u, units: this._priceUnits(), show: !(g === "price_entity" && o === "solar") && (g === "price_entity" || r) });
    return [
      { key: "kind", kind: "select", label: a("f.kind"), options: ["grid", "solar", "gas", "water"].map((g) => ({ value: g, label: a(`kind.${g}`) })) },
      s,
      l ? n("power_entity", a("f.power_entity"), r ? a("f.power_entity.grid") : void 0) : { key: "power_entity", kind: "entity", label: a("f.flow_entity"), helper: a("f.flow_entity.help"), units: Yn },
      { key: "power_inverted", kind: "bool", label: a("f.power_inverted"), helper: a("f.power_inverted.help"), show: r && !!t.power_entity },
      { ...n("export_power_entity", a("f.export_power_entity"), a("f.export_power_entity.help")), show: r },
      l ? i("energy_entity", a(r ? "f.energy_entity.grid" : "f.energy_entity"), a("f.energy_entity.help")) : { key: "energy_entity", kind: "entity", label: a("f.energy_entity.volume"), helper: a("f.energy_entity.volume.help"), units: Kn },
      { ...i("export_energy_entity", a("f.export_energy_entity")), show: r },
      c("price", a("f.price", { unit: l ? "kWh" : "m³" })),
      h("price_entity", a("f.price_entity"), a("f.price_entity.help")),
      c("export_price", a("f.export_price")),
      h("export_price_entity", a("f.export_price_entity"))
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
      !n.name && r && (n.name = jt(r)), e === "energy_entity" && !n.power_entity && !["gas", "water"].includes(n.kind) && (n.power_entity = Ot(this.hass, t));
    }
    s === "devices" && n.name !== i.name && (!i.icon || i.icon === Lt(i.name)) && (n.icon = Lt(n.name)), this._edit = { collection: s, data: n };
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
    this._import = { prefs: e, found: Vn(e, this.hass, this.config, (t) => a(`kind.${t}`)), off: /* @__PURE__ */ new Set() };
  }
  async _doImport() {
    const { prefs: e, found: t, off: s } = this._import, i = t.sources.filter((o, r) => !s.has(`s${r}`)), n = t.devices.filter((o, r) => !s.has(`d${r}`));
    if (!(i.length && !await this._run(Ge(this.hass, "sources", i)))) {
      if (n.length) {
        if (!await this._run(Ge(this.hass, "devices", n))) return;
        const o = Bn(e, this.config.devices);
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
        ${c.kind === "gas" || c.kind === "water" ? m : d`<small>${c.power_entity ?? a("import.no_power")}</small>`}</div></label>`;
    return d`<em-dialog .heading=${a("import.title")} .saveLabel=${a("import.add")} .busy=${this._busy} .canSave=${i > t.size} .error=${this._error}
      @closed=${() => this._import = null} @save=${this._doImport}>
      <div class="muted" style="font-size:14px">${a(s ? i ? "import.text" : "import.nothing" : "import.none")}</div>
      ${e.sources.length ? d`<h3>${a("set.sources")}</h3>${e.sources.map((r, l) => o(`s${l}`, tt[r.kind], r))}` : m}
      ${e.devices.length ? d`<h3>${a("set.devices")}</h3>${e.devices.map((r, l) => o(`d${l}`, _e(r), r))}` : m}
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
      const r = this._summary(n), l = "parent_id" in n && n.parent_id ? (c = this.config.devices.find((h) => h.id === n.parent_id)) == null ? void 0 : c.name : null;
      return d`<em-list-row .icon=${t(n)} .heading=${n.name} .secondary=${l ? `${r.text} (${a("dev.behind", { name: l })})` : r.text} .variant=${r.warn ? "warn" : ""} clickable
          @row-click=${() => {
        this._error = "", this._edit = { collection: e, data: { ...n } };
      }}>
          <span class="move" @click=${(h) => h.stopPropagation()}>
            <button class="icon" title=${a("set.up")} aria-label="${a("set.up")}: ${n.name}" ?disabled=${o === 0 || this._busy} @click=${() => this._move(e, o, -1)}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
            <button class="icon" title=${a("set.down")} aria-label="${a("set.down")}: ${n.name}" ?disabled=${o === i.length - 1 || this._busy} @click=${() => this._move(e, o, 1)}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
          </span></em-list-row>`;
    })}</div>` : m}
      <div><button class="outline" @click=${() => this.add(e)}><ha-icon icon="mdi:plus"></ha-icon>${s}</button></div>
    </section>`;
  }
  // ---- prices ----
  /** What a meter costs per kWh or m³, in words. */
  _priceText(e) {
    var r;
    const t = (l, c) => {
      var g;
      if (!c) return l;
      const h = Ve(this.hass.states, c);
      return h === null ? null : h * ei((g = this.hass.states[c]) == null ? void 0 : g.attributes.unit_of_measurement);
    };
    if (e.price === null && !e.price_entity) return { text: a("set.no_price"), warn: !1 };
    const s = t(e.price, e.price_entity);
    if (s === null) return { text: a("set.price_waiting"), warn: !0 };
    const i = e.kind !== "grid" && !/Wh$/.test(((r = this.hass.states[e.energy_entity ?? ""]) == null ? void 0 : r.attributes.unit_of_measurement) ?? ""), n = e.kind === "grid" ? t(e.export_price, e.export_price_entity) : null, o = a(e.price_entity ? "set.price_sensor" : "set.price_from", { v: Ps(s), unit: i ? "m³" : "kWh" });
    return { text: n === null ? o : `${o}; ${a("set.price_export", { v: Ps(n) })}`, warn: !1 };
  }
  _prices() {
    const e = this.config.sources.filter((i) => i.kind !== "solar"), t = { price_entity: this._fromSolarMind("price_import"), export_price_entity: this._fromSolarMind("price_export") }, s = t.price_entity ? e.filter((i) => i.kind === "grid" && i.price_entity !== t.price_entity) : [];
    return d`<section class="card pad">
        <h2>${a("set.prices")}</h2>
        <p class="text">${a("set.prices_text")}</p>
        ${e.length ? d`<div class="rows">${e.map((i) => {
      const n = this._priceText(i);
      return d`<em-list-row .icon=${i.icon || tt[i.kind]} .heading=${i.name} .secondary=${n.text} .variant=${n.warn ? "warn" : ""} clickable
            @row-click=${() => {
        this._error = "", this._edit = { collection: "sources", data: { ...i } };
      }}></em-list-row>`;
    })}</div>` : m}
        ${s.length ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._run(Ge(this.hass, "sources", s.map((i) => ({ id: i.id, ...t }))))}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.solarmind")}</button></div>` : m}
        <em-form .hass=${this.hass} .data=${this.config.settings} .fields=${[
      { key: "capacity_price_kw_year", kind: "number", label: a("f.capacity"), helper: a("f.capacity.help"), unit: vt(), step: 0.01 }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
      </section>`;
  }
  // ---- smart notifications ----
  _advice() {
    const e = this.config.settings, t = this.config.devices.filter((i) => i.power_entity && (i.advice || /dishwasher|washing-machine|tumble-dryer/.test(_e(i)))), s = this._fromSolarMind("surplus");
    return d`<section class="card pad">
        <h2>${a("set.advice")}</h2>
        <p class="text">${a("set.advice_text")}</p>
        ${t.length ? d`<div class="rows">${t.map((i) => d`<em-list-row .icon=${_e(i)} .heading=${i.name} clickable
            .secondary=${i.advice ? a("set.advice_on", { w: Y((i.advice_power_w ?? 2e3) * (e.advice_solar_pct ?? 80) / 100) }) : a("set.advice_off")}
            @row-click=${() => {
      this._error = "", this._edit = { collection: "devices", data: { ...i } };
    }}>
            <em-toggle .label="${a("set.advice")}: ${i.name}" .checked=${i.advice} .disabled=${this._busy} @click=${(n) => n.stopPropagation()}
              @change=${(n) => this._run(Ge(this.hass, "devices", [{ id: i.id, advice: n.detail.checked }]))}></em-toggle></em-list-row>`)}</div>` : d`<div class="muted" style="font-size:14px">${a("set.advice_none")}</div>`}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "surplus_entity", kind: "entity", label: a("f.surplus"), helper: a("f.surplus.help"), units: Ct }
    ]} @value-changed=${(i) => this._setting(i.detail.key, i.detail.value)}></em-form>
        ${s && e.surplus_entity !== s ? d`<div><button class="outline" ?disabled=${this._busy} @click=${() => this._setting("surplus_entity", s)}>
          <ha-icon icon="mdi:solar-power"></ha-icon>${a("set.surplus_solarmind")}</button></div>` : m}
        <em-form .hass=${this.hass} .data=${e} .fields=${[
      { key: "advice_solar_pct", kind: "number", label: a("f.advice_solar_pct"), unit: "%", step: 5 },
      { key: "advice_price", kind: "number", label: a("f.advice_price"), helper: a("f.advice_price.help"), unit: vt(), step: 0.01 },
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
      { key: "month_peak_entity", kind: "entity", label: a("f.month_peak_entity"), helper: a("f.month_peak_entity.help"), units: Ct },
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
        <div class="months">${i.map((r) => d`<label>${(/* @__PURE__ */ new Date(`${r}-15T12:00:00Z`)).toLocaleDateString(et(), { month: "short", year: "numeric" })} (kW)
          <input type="number" min="0" step="0.01" inputmode="decimal" .value=${n[r] ? String(n[r].w / 1e3) : ""}
            @change=${(l) => {
      const c = l.target.value;
      this._run(Wi(this.hass, r, c === "" ? null : Number(c) * 1e3));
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
          ${this._list("sources", (i) => i.icon || tt[i.kind], a("set.add_source"))}
          ${this._list("phases", () => "mdi:sine-wave", a("set.add_phase"))}
          ${this._general()}
        </div>
        <div class="col">
          ${this._list("devices", _e, a("set.add_device"))}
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
ae.styles = [
  q,
  ce,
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
we([
  f({ attribute: !1 })
], ae.prototype, "hass", 2);
we([
  f({ attribute: !1 })
], ae.prototype, "config", 2);
we([
  f({ attribute: !1 })
], ae.prototype, "live", 2);
we([
  f({ attribute: !1 })
], ae.prototype, "noStats", 2);
we([
  M()
], ae.prototype, "_edit", 2);
we([
  M()
], ae.prototype, "_busy", 2);
we([
  M()
], ae.prototype, "_error", 2);
we([
  M()
], ae.prototype, "_import", 2);
ae = we([
  F("em-settings")
], ae);
var Jn = Object.defineProperty, Xn = Object.getOwnPropertyDescriptor, Z = (e, t, s, i) => {
  for (var n = i > 1 ? void 0 : i ? Xn(t, s) : t, o = e.length - 1, r; o >= 0; o--)
    (r = e[o]) && (n = (i ? r(t, s, n) : r(n)) || n);
  return i && n && Jn(t, s, n), n;
};
const Qn = 6e4;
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
    this._started = !0, qi(this.hass.language), Ii(this.hass.language, this.hass.config.currency), this._timer = window.setInterval(() => {
      document.hidden || this._refresh();
    }, Qn);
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
    var r;
    if (!this._wantHistory) return Promise.resolve({});
    const { from: i, to: n } = Ds(t, s), o = `${i} ${e.join()}`;
    if (((r = this._history) == null ? void 0 : r.key) !== o) {
      const l = Ze(this.hass, e, new Date(i), "day", new Date(n)).catch(() => (this._history = void 0, {}));
      this._history = { key: o, stats: l };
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
    const o = js(s), r = this.hass.config.time_zone, l = as(e, t, r), c = l - 1, h = Cs(c, r), g = e === "month" ? Ds(c, r).from : h.daily, [p, u] = await Promise.all([
      Ze(this.hass, o, new Date(h.hourly), "hour", new Date(l)),
      Ze(this.hass, o, new Date(g), "day", new Date(l))
    ]), y = new Set(s.sources.flatMap((b) => [b.price_entity, b.export_price_entity])), _ = !o.some((b) => {
      var k;
      return !y.has(b) && ((k = (e === "day" ? p : u)[b]) == null ? void 0 : k.some((z) => z.start >= t));
    }), E = { model: this._build(s, { fine: {}, hourly: p, daily: u }, c), empty: _ };
    return this._config === s && this._read.set(i, E), E;
  }
  _build(e, t, s) {
    const i = this.hass.config.time_zone, n = new Date(s).toLocaleDateString(et(), { month: "long", timeZone: i });
    return Yi(e, t, s, i, n, (o) => Ve(this.hass.states, o), (o) => {
      var r;
      return ei((r = this.hass.states[o]) == null ? void 0 : r.attributes.unit_of_measurement);
    });
  }
  /** Read the statistics again and work out the numbers. Only the newest request counts. */
  async _refresh() {
    const e = this._config;
    if (!e) return;
    const t = ++this._load, s = js(e), i = this.hass.config.time_zone, n = Date.now(), o = Cs(n, i);
    try {
      const [r, l, c, h] = await Promise.all([
        Ze(this.hass, s, new Date(o.fine), "5minute"),
        Ze(this.hass, s, new Date(o.hourly), "hour"),
        Ze(this.hass, s, new Date(o.daily), "day"),
        this._earlier(s, n, i)
      ]);
      if (t !== this._load) return;
      const g = Object.fromEntries(s.map((p) => [p, [...h[p] ?? [], ...c[p] ?? []]]));
      this._model = this._build(e, { fine: r, hourly: l, daily: g }, n), this._noStats = s.filter((p) => !r[p] && !l[p] && !c[p]), this._statsError = "";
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
      ${d`<nav>${["overview", "notifications", ...t ? ["settings"] : []].map((o) => d`<button ?disabled=${this._editing} aria-current=${this._tab === o ? "page" : "false"} @click=${() => this._tab = o}>${a(`tab.${o}`)}</button>`)}</nav>`}</div>
      <main>
        ${e && e.version !== "0.12.0" ? d`<div class="note"><span>${a("panel.stale")}</span><button class="text" @click=${() => location.reload()}>${a("panel.reload")}</button></div>` : m}
        ${this._error || this._statsError ? d`<div class="note" role="alert"><span>${this._error || a("panel.no_stats", { error: this._statsError })}</span></div>` : m}
        ${this._tab === "overview" && this._shown.at !== null && this._shown.empty ? d`<div class="note" role="status"><span>${a(this._shown.view === "day" ? "period.empty_day" : "period.empty_month")}</span></div>` : m}
        ${e ? this._tab === "settings" && t ? d`<em-settings .hass=${this.hass} .config=${e} .live=${this._live} .noStats=${this._noStats}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${(o) => {
      this._flash("saved"), this._setConfig(o.detail);
    }}></em-settings>` : this._tab === "notifications" ? d`<em-notifications .hass=${this.hass} .config=${e}
              @saving=${() => this._flash("saving")} @failed=${() => this._flash("error")} @saved=${() => this._flash("saved")}></em-notifications>` : s ? this._empty() : d`<em-overview .hass=${this.hass} .config=${e} .live=${this._live} .present=${this._model} .model=${this._shown.at === null ? this._model : this._shown.model}
              .shown=${this._shown} .period=${this._period} .editing=${this._editing} @period=${(o) => this._go(o.detail)}></em-overview>` : m}
      </main>`;
  }
};
I.styles = [
  q,
  ce,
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
Z([
  f({ attribute: !1 })
], I.prototype, "hass", 2);
Z([
  f({ type: Boolean })
], I.prototype, "narrow", 2);
Z([
  M()
], I.prototype, "_config", 2);
Z([
  M()
], I.prototype, "_live", 2);
Z([
  M()
], I.prototype, "_model", 2);
Z([
  M()
], I.prototype, "_tab", 2);
Z([
  M()
], I.prototype, "_save", 2);
Z([
  M()
], I.prototype, "_editing", 2);
Z([
  M()
], I.prototype, "_error", 2);
Z([
  M()
], I.prototype, "_statsError", 2);
Z([
  M()
], I.prototype, "_noStats", 2);
Z([
  Ht("em-overview")
], I.prototype, "_overview", 2);
Z([
  Ht("em-settings")
], I.prototype, "_settings", 2);
Z([
  M()
], I.prototype, "_period", 2);
Z([
  M()
], I.prototype, "_shown", 2);
I = Z([
  F("energymind-panel")
], I);
export {
  I as EnergyMindPanel
};
