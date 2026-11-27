// Thiên Kiếp Lục — src/game/core/client.js
var e = {}, t = /* @__PURE__ */ Symbol(`uninitialized`), n = `http://www.w3.org/1999/xhtml`, r = `http://www.w3.org/2000/svg`, i = `http://www.w3.org/1998/Math/MathML`, a = Array.isArray, o = Array.prototype.indexOf, s = Array.prototype.includes, c = Array.from, l = Object.defineProperty, u = Object.getOwnPropertyDescriptor, d = Object.getOwnPropertyDescriptors, f = Object.prototype, p = Array.prototype, m = Object.getPrototypeOf, h = Object.isExtensible, g = () => {
};
function _(e4) {
  for (var t2 = 0; t2 < e4.length; t2++) e4[t2]();
}
function v() {
  var e4, t2;
  return { promise: new Promise((n2, r2) => {
    e4 = n2, t2 = r2;
  }), resolve: e4, reject: t2 };
}
function y(e4, t2) {
  if (Array.isArray(e4)) return e4;
  if (t2 === void 0 || !(Symbol.iterator in e4)) return Array.from(e4);
  let n2 = [];
  for (let r2 of e4) if (n2.push(r2), n2.length === t2) break;
  return n2;
}
var b = 1 << 24, x = 1024, S = 2048, C = 4096, ee = 8192, te = 16384, ne = 32768, re = 1 << 25, ie = 65536, ae = 1 << 19, oe = 1 << 20, se = 1 << 25, ce = 1 << 21, le = 1 << 22, ue = 1 << 23, de = /* @__PURE__ */ Symbol(`$state`), fe = /* @__PURE__ */ Symbol(`component`), pe = /* @__PURE__ */ Symbol(`legacy props`), me = /* @__PURE__ */ Symbol(``), he = /* @__PURE__ */ Symbol(`proxy path`), ge = /* @__PURE__ */ Symbol(`attributes`), _e = /* @__PURE__ */ Symbol(`class`), ve = /* @__PURE__ */ Symbol(`style`), ye = /* @__PURE__ */ Symbol(`text`), be = /* @__PURE__ */ Symbol(`form reset`), xe = new class extends Error {
  name = `StaleReactionError`;
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Se = !!globalThis.document?.contentType && globalThis.document.contentType.includes(`xml`);
function Ce() {
  console.warn(`https://svelte.dev/e/derived_inert`);
}
function we(e4) {
  console.warn(`https://svelte.dev/e/hydration_mismatch`);
}
function Te() {
  console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
}
function Ee() {
  console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
}
var w = false;
function De(e4) {
  w = e4;
}
var T;
function E(t2) {
  if (t2 === null) throw we(), e;
  return T = t2;
}
function Oe() {
  return E(I(T));
}
function ke(t2) {
  if (w) {
    if (I(T) !== null) throw we(), e;
    T = t2;
  }
}
function Ae(e4 = 1) {
  if (w) {
    for (var t2 = e4, n2 = T; t2--; ) n2 = I(n2);
    T = n2;
  }
}
function je(e4 = true) {
  for (var t2 = 0, n2 = T; ; ) {
    if (n2.nodeType === 8) {
      var r2 = n2.data;
      if (r2 === `]`) {
        if (t2 === 0) return n2;
        --t2;
      } else (r2 === `[` || r2 === `[!` || r2[0] === `[` && !isNaN(Number(r2.slice(1)))) && (t2 += 1);
    }
    var i2 = I(n2);
    e4 && n2.remove(), n2 = i2;
  }
}
function Me(t2) {
  if (!t2 || t2.nodeType !== 8) throw we(), e;
  return t2.data;
}
function Ne(e4) {
  return e4 === this.v;
}
function Pe(e4, t2) {
  return e4 == e4 ? e4 !== t2 || typeof e4 == `object` && !!e4 || typeof e4 == `function` : t2 == t2;
}
function Fe(e4) {
  return !Pe(e4, this.v);
}
function Ie(e4) {
  throw Error(`https://svelte.dev/e/lifecycle_outside_component`);
}
function Le() {
  throw Error(`https://svelte.dev/e/async_derived_orphan`);
}
function Re(e4, t2, n2) {
  throw Error(`https://svelte.dev/e/each_key_duplicate`);
}
function ze(e4) {
  throw Error(`https://svelte.dev/e/effect_in_teardown`);
}
function Be() {
  throw Error(`https://svelte.dev/e/effect_in_unowned_derived`);
}
function Ve(e4) {
  throw Error(`https://svelte.dev/e/effect_orphan`);
}
function He() {
  throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
}
function Ue(e4) {
  throw Error(`https://svelte.dev/e/props_invalid_value`);
}
function We() {
  throw Error(`https://svelte.dev/e/state_descriptors_fixed`);
}
function Ge() {
  throw Error(`https://svelte.dev/e/state_prototype_fixed`);
}
function Ke() {
  throw Error(`https://svelte.dev/e/state_unsafe_mutation`);
}
function qe() {
  throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
}
var Je = [];
function Ye(e4, t2 = false, n2 = false) {
  return Xe(e4, /* @__PURE__ */ new Map(), ``, Je, null, n2);
}
function Xe(e4, t2, n2, r2, i2 = null, o2 = false) {
  if (typeof e4 == `object` && e4) {
    var s2 = t2.get(e4);
    if (s2 !== void 0) return s2;
    if (e4 instanceof Map) return new Map(e4);
    if (e4 instanceof Set) return new Set(e4);
    if (a(e4)) {
      var c2 = Array(e4.length);
      t2.set(e4, c2), i2 !== null && t2.set(i2, c2);
      for (var l2 = 0; l2 < e4.length; l2 += 1) {
        var u2 = e4[l2];
        l2 in e4 && (c2[l2] = Xe(u2, t2, n2, r2, null, o2));
      }
      return c2;
    }
    if (m(e4) === f) {
      c2 = {}, t2.set(e4, c2), i2 !== null && t2.set(i2, c2);
      for (var d2 of Object.keys(e4)) c2[d2] = Xe(e4[d2], t2, n2, r2, null, o2);
      return c2;
    }
    if (e4 instanceof Date) return e4.getTime(), structuredClone(e4);
    if (typeof e4.toJSON == `function` && !o2) return Xe(e4.toJSON(), t2, n2, r2, e4);
  }
  if (e4 instanceof EventTarget) return e4;
  try {
    return structuredClone(e4);
  } catch {
    return e4;
  }
}
function Ze(e4, t2) {
  return e4.label = t2, Qe(e4.v, t2), e4;
}
function Qe(e4, t2) {
  return e4?.[he]?.(t2), e4;
}
function $e(e4) {
  return typeof e4 == `symbol` ? `Symbol(${e4.description})` : typeof e4 == `function` ? `<function>` : typeof e4 == `object` && e4 ? `<object>` : String(e4);
}
var D = null;
function et(e4) {
  D = e4;
}
function tt(e4, t2 = false, n2) {
  D = { p: D, i: false, c: null, e: null, s: e4, x: null, r: G, l: null };
}
function nt(e4) {
  var t2 = D, n2 = t2.e;
  if (n2 !== null) {
    t2.e = null;
    for (var r2 of n2) kn(r2);
  }
  return e4 !== void 0 && (t2.x = e4), t2.i = true, D = t2.p, rt(e4);
}
function rt(e4 = {}) {
  return l(e4, fe, { value: true }), e4;
}
function it() {
  return true;
}
var at = [];
function ot() {
  var e4 = at;
  at = [], _(e4);
}
function O(e4) {
  if (at.length === 0 && !Pt) {
    var t2 = at;
    queueMicrotask(() => {
      t2 === at && ot();
    });
  }
  at.push(e4);
}
function st() {
  for (; at.length > 0; ) ot();
}
var ct = ~(S | C | x);
function k(e4, t2) {
  e4.f = e4.f & ct | t2;
}
function lt(e4) {
  e4.f & 512 || e4.deps === null ? k(e4, x) : k(e4, C);
}
function ut(e4, t2, n2) {
  e4.f & 2048 ? t2.add(e4) : e4.f & 4096 && n2.add(e4), k(e4, x);
}
function dt(e4, t2) {
  if (t2) {
    let t3 = document.body;
    e4.autofocus = true, O(() => {
      document.activeElement === t3 && e4.focus();
    });
  }
}
function ft(e4) {
  w && F(e4) !== null && yn(e4);
}
var pt = false;
function mt() {
  pt || (pt = true, document.addEventListener(`reset`, (e4) => {
    Promise.resolve().then(() => {
      if (!e4.defaultPrevented) for (let t2 of e4.target.elements) t2[be]?.();
    });
  }, { capture: true }));
}
function ht(e4) {
  var t2 = H, n2 = G;
  W(null), K(null);
  try {
    return e4();
  } finally {
    W(t2), K(n2);
  }
}
function gt(e4, t2, n2, r2 = n2) {
  e4.addEventListener(t2, () => ht(n2));
  let i2 = e4[be];
  e4[be] = i2 ? () => {
    i2(), r2(true);
  } : () => r2(true), mt();
}
function _t(e4, t2, n2, r2) {
  let i2 = it() ? xt : Tt;
  var a2 = e4.filter((e5) => !e5.settled), o2 = t2.map(i2);
  if (n2.length === 0 && a2.length === 0) {
    r2(o2);
    return;
  }
  var s2 = G, c2 = vt(), l2 = a2.length === 1 ? a2[0].promise : a2.length > 1 ? Promise.all(a2.map((e5) => e5.promise)) : null;
  function u2(e5) {
    if (!(s2.f & 16384)) {
      c2();
      try {
        r2([...o2, ...e5]);
      } catch (e6) {
        L(e6, s2);
      }
      yt();
    }
  }
  var d2 = bt();
  if (n2.length === 0) {
    l2.then(() => u2([])).finally(d2);
    return;
  }
  function f2() {
    Promise.all(n2.map((e5) => Ct(e5))).then(u2).catch((e5) => L(e5, s2)).finally(d2);
  }
  l2 ? l2.then(() => {
    c2(), f2(), yt();
  }) : f2();
}
function vt() {
  var e4 = G, t2 = H, n2 = D, r2 = A;
  return function(i2 = true) {
    K(e4), W(t2), et(n2), i2 && !(e4.f & 16384) && (r2?.activate(), r2?.apply());
  };
}
function yt(e4 = true) {
  K(null), W(null), et(null), e4 && A?.deactivate();
}
function bt() {
  var e4 = G, t2 = e4.b, n2 = A, r2 = !!t2?.is_rendered();
  return t2?.update_pending_count(1, n2), n2.increment(r2, e4), () => {
    t2?.update_pending_count(-1, n2), n2.decrement(r2, e4);
  };
}
function xt(e4) {
  var n2 = 2 | S;
  return G !== null && (G.f |= ae), { ctx: D, deps: null, effects: null, equals: Ne, f: n2, fn: e4, reactions: null, rv: 0, v: t, wv: 0, parent: G, ac: null };
}
var St = /* @__PURE__ */ Symbol(`obsolete`);
function Ct(e4, n2, r2) {
  let i2 = G;
  i2 === null && Le();
  var a2 = void 0, o2 = Xt(t), s2 = !H, c2 = /* @__PURE__ */ new Set();
  return Nn(() => {
    var t2 = G, n3 = v();
    a2 = n3.promise;
    try {
      Promise.resolve(e4()).then(n3.resolve, (e5) => {
        e5 !== xe && n3.reject(e5);
      }).finally(yt);
    } catch (e5) {
      n3.reject(e5), yt();
    }
    var r3 = A;
    if (s2) {
      if (t2.f & 32768) var l2 = bt();
      if (i2.b?.is_rendered()) r3.async_deriveds.get(t2)?.reject(St);
      else for (let e5 of c2.values()) e5.reject(St);
      c2.add(n3), r3.async_deriveds.set(t2, n3);
    }
    let u2 = (e5, t3 = void 0) => {
      l2?.(), c2.delete(n3), t3 !== St && (r3.activate(), t3 ? (o2.f |= ue, tn(o2, t3)) : (o2.f & 8388608 && (o2.f ^= ue), tn(o2, e5)), r3.deactivate());
    };
    n3.promise.then(u2, (e5) => u2(null, e5 || `unknown`));
  }), Dn(() => {
    for (let e5 of c2) e5.reject(St);
  }), new Promise((e5) => {
    function t2(n3) {
      function r3() {
        n3 === a2 ? e5(o2) : t2(a2);
      }
      n3.then(r3, r3);
    }
    t2(a2);
  });
}
function wt(e4) {
  let t2 = xt(e4);
  return Zn(t2), t2;
}
function Tt(e4) {
  let t2 = xt(e4);
  return t2.equals = Fe, t2;
}
function Et(e4) {
  var t2 = e4.effects;
  if (t2 !== null) {
    e4.effects = null;
    for (var n2 = 0; n2 < t2.length; n2 += 1) B(t2[n2]);
  }
}
function Dt(e4) {
  var n2, r2 = G, i2 = e4.parent;
  if (!V && i2 !== null && e4.v !== t && i2.f & 24576) return Ce(), e4.v;
  K(i2);
  try {
    Et(e4), n2 = or(e4);
  } finally {
    K(r2);
  }
  return n2;
}
function Ot(e4) {
  var t2 = Dt(e4);
  if (!e4.equals(t2) && (e4.wv = rr(), (!A?.is_fork || e4.deps === null) && (A === null ? e4.v = t2 : (A.capture(e4, t2, true), Mt?.capture(e4, t2, true)), e4.deps === null))) {
    k(e4, x);
    return;
  }
  V || (j === null ? lt(e4) : (En() || A?.is_fork) && j.set(e4, t2));
}
function kt(e4) {
  if (e4.effects !== null) for (let t2 of e4.effects) (t2.teardown || t2.ac) && (t2.teardown?.(), t2.ac !== null && ht(() => {
    t2.ac.abort(xe), t2.ac = null;
  }), t2.fn !== null && (t2.teardown = g), lr(t2, 0), zn(t2));
}
function At(e4) {
  if (e4.effects !== null) for (let t2 of e4.effects) t2.teardown && t2.fn !== null && ur(t2);
}
var jt = null, A = null, Mt = null, j = null, Nt = null, Pt = false, Ft = false, It = null, Lt = null, Rt = 0, zt = 1, Bt = class e2 {
  id = zt++;
  #e = false;
  linked = true;
  #t = null;
  #n = null;
  async_deriveds = /* @__PURE__ */ new Map();
  current = /* @__PURE__ */ new Map();
  previous = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Set();
  #i = /* @__PURE__ */ new Set();
  #a = 0;
  #o = /* @__PURE__ */ new Map();
  #s = null;
  #c = [];
  #l = [];
  #u = /* @__PURE__ */ new Set();
  #d = /* @__PURE__ */ new Set();
  #f = /* @__PURE__ */ new Map();
  #p = /* @__PURE__ */ new Set();
  is_fork = false;
  #m = false;
  constructor() {
    jt === null ? jt = this : (jt.#n = this, this.#t = jt), jt = this;
  }
  #h() {
    if (this.is_fork) return true;
    for (let n2 of this.#o.keys()) {
      for (var e4 = n2, t2 = false; e4.parent !== null; ) {
        if (this.#f.has(e4)) {
          t2 = true;
          break;
        }
        e4 = e4.parent;
      }
      if (!t2) return true;
    }
    return false;
  }
  skip_effect(e4) {
    this.#f.has(e4) || this.#f.set(e4, { d: [], m: [] }), this.#p.delete(e4);
  }
  unskip_effect(e4, t2 = (e5) => this.schedule(e5)) {
    var n2 = this.#f.get(e4);
    if (n2) {
      this.#f.delete(e4);
      for (var r2 of n2.d) k(r2, S), t2(r2);
      for (r2 of n2.m) k(r2, C), t2(r2);
    }
    this.#p.add(e4);
  }
  #g() {
    var e4 = [];
    for (let i2 of this.#c) if (!(i2.f & 16384 || !(i2.f & 6144))) {
      for (var t2 = i2, n2 = false; t2.parent !== null; ) {
        t2 = t2.parent;
        var r2 = t2.f;
        if (r2 & 96) {
          if (!(r2 & 1024)) {
            n2 = true;
            break;
          }
          t2.f ^= x;
        }
      }
      n2 || e4.push(t2);
    }
    return this.#c = [], e4;
  }
  #_() {
    this.#e = true;
    for (let e4 of this.#u) this.#d.delete(e4), k(e4, S), this.schedule(e4);
    for (let e4 of this.#d) k(e4, C), this.schedule(e4);
    this.apply();
    for (var t2 = It = [], n2 = [], r2 = Lt = []; this.#c.length > 0; ) {
      Rt++ > 1e3 && (this.#S(), Ht());
      for (let e4 of this.#g()) try {
        this.#v(e4, t2, n2);
      } catch (t3) {
        throw qt(e4), this.#h() || this.discard(), t3;
      }
    }
    if (A = null, r2.length > 0) {
      var i2 = e2.ensure();
      for (let e4 of r2) i2.schedule(e4);
    }
    if (It = null, Lt = null, this.#h()) {
      this.#x(n2), this.#x(t2);
      for (let [e4, t3] of this.#f) Kt(e4, t3);
      r2.length > 0 && A.#_();
      return;
    }
    let a2 = this.#y();
    if (a2) {
      this.#x(n2), this.#x(t2), a2.#b(this);
      return;
    }
    this.#u.clear(), this.#d.clear();
    for (let e4 of this.#r) e4(this);
    this.#r.clear(), Mt = this, Wt(n2), Wt(t2), Mt = null, this.#s?.resolve();
    var o2 = A;
    if (this.#a === 0 && (this.#c.length === 0 || o2 !== null) && this.#S(), this.#c.length > 0) {
      if (o2 !== null) {
        for (let e4 of this.#c) o2.#c.push(e4);
        this.#c = [];
      } else o2 = this;
    }
    o2 !== null && (M.clear(), o2.#_());
  }
  #v(e4, t2, n2) {
    e4.f ^= x;
    for (var r2 = e4.first; r2 !== null; ) {
      var i2 = r2.f, a2 = !!(i2 & 96);
      if (!(a2 && i2 & 1024 || i2 & 8192 || this.#f.has(r2)) && r2.fn !== null) {
        a2 ? r2.f ^= x : i2 & 4 ? t2.push(r2) : ir(r2) && (i2 & 16 && this.#d.add(r2), ur(r2));
        var o2 = r2.first;
        if (o2 !== null) {
          r2 = o2;
          continue;
        }
      }
      for (; r2 !== null; ) {
        var s2 = r2.next;
        if (s2 !== null) {
          r2 = s2;
          break;
        }
        r2 = r2.parent;
      }
    }
  }
  #y() {
    for (var e4 = this.#t; e4 !== null; ) {
      if (!e4.is_fork) {
        for (let [t2, [, n2]] of this.current) if (e4.current.has(t2) && !n2) return e4;
      }
      e4 = e4.#t;
    }
    return null;
  }
  #b(e4) {
    for (let [t3, n2] of e4.current) !this.previous.has(t3) && e4.previous.has(t3) && this.previous.set(t3, e4.previous.get(t3)), this.current.set(t3, n2);
    for (let [t3, n2] of e4.async_deriveds) {
      let e5 = this.async_deriveds.get(t3);
      e5 && n2.promise.then(e5.resolve).catch(e5.reject);
    }
    e4.async_deriveds.clear(), this.transfer_effects(e4.#u, e4.#d);
    let t2 = (e5) => {
      var n2 = e5.reactions;
      if (n2 !== null && !(e5.f & 2 && !(e5.f & 6144))) for (let e6 of n2) {
        var r2 = e6.f;
        if (r2 & 2) t2(e6);
        else {
          var i2 = e6;
          r2 & 4194320 && !this.async_deriveds.has(i2) && (this.#d.delete(i2), k(i2, S), this.schedule(i2));
        }
      }
    };
    for (let e5 of this.current.keys()) t2(e5);
    this.oncommit(() => e4.discard()), e4.#S(), A = this, this.#_();
  }
  #x(e4) {
    for (var t2 = 0; t2 < e4.length; t2 += 1) ut(e4[t2], this.#u, this.#d);
  }
  capture(e4, n2, r2 = false) {
    e4.v !== t && !this.previous.has(e4) && this.previous.set(e4, e4.v), e4.f & 8388608 || (this.current.set(e4, [n2, r2]), j?.set(e4, n2)), this.is_fork || (e4.v = n2);
  }
  activate() {
    A = this;
  }
  deactivate() {
    A = null, j = null;
  }
  flush() {
    try {
      Ft = true, A = this, this.#_();
    } finally {
      Rt = 0, Nt = null, It = null, Lt = null, Ft = false, A = null, j = null, M.clear();
    }
  }
  discard() {
    for (let e4 of this.#i) e4(this);
    this.#i.clear();
    for (let e4 of this.async_deriveds.values()) e4.reject(St);
    this.#S(), this.#s?.resolve();
  }
  register_created_effect(e4) {
    this.#l.push(e4);
  }
  increment(e4, t2) {
    if (this.#a += 1, e4) {
      let e5 = this.#o.get(t2) ?? 0;
      this.#o.set(t2, e5 + 1);
    }
  }
  decrement(e4, t2) {
    if (--this.#a, e4) {
      let e5 = this.#o.get(t2) ?? 0;
      e5 === 1 ? this.#o.delete(t2) : this.#o.set(t2, e5 - 1);
    }
    this.#m || (this.#m = true, O(() => {
      this.#m = false, this.linked && this.flush();
    }));
  }
  transfer_effects(e4, t2) {
    for (let t3 of e4) this.#u.add(t3);
    for (let e5 of t2) this.#d.add(e5);
    e4.clear(), t2.clear();
  }
  oncommit(e4) {
    this.#r.add(e4);
  }
  ondiscard(e4) {
    this.#i.add(e4);
  }
  settled() {
    return (this.#s ??= v()).promise;
  }
  static ensure() {
    if (A === null) {
      let t2 = A = new e2();
      !Ft && !Pt && O(() => {
        t2.#e || t2.flush();
      });
    }
    return A;
  }
  apply() {
    j = null;
  }
  schedule(e4) {
    if (Nt = e4, e4.b?.is_pending && e4.f & 16777228 && !(e4.f & 32768)) {
      e4.b.defer_effect(e4);
      return;
    }
    this.#c.push(e4);
  }
  #S() {
    if (this.linked) {
      var e4 = this.#t, t2 = this.#n;
      e4 === null || (e4.#n = t2), t2 === null ? jt = e4 : t2.#t = e4, this.linked = false;
    }
  }
};
function Vt(e4) {
  var t2 = Pt;
  Pt = true;
  try {
    var n2;
    for (e4 && (A !== null && !A.is_fork && A.flush(), n2 = e4()); ; ) {
      if (st(), A === null) return n2;
      A.flush();
    }
  } finally {
    Pt = t2;
  }
}
function Ht() {
  try {
    He();
  } catch (e4) {
    L(e4, Nt);
  }
}
var Ut = null;
function Wt(e4) {
  var t2 = e4.length;
  if (t2 !== 0) {
    for (var n2 = 0; n2 < t2; ) {
      var r2 = e4[n2++];
      if (!(r2.f & 24576) && ir(r2) && (Ut = /* @__PURE__ */ new Set(), ur(r2), r2.deps === null && r2.first === null && r2.nodes === null && r2.teardown === null && r2.ac === null && Hn(r2), Ut?.size > 0)) {
        M.clear();
        for (let e5 of Ut) {
          if (e5.f & 24576) continue;
          let t3 = [e5], n3 = e5.parent;
          for (; n3 !== null; ) Ut.has(n3) && (Ut.delete(n3), t3.push(n3)), n3 = n3.parent;
          for (let e6 = t3.length - 1; e6 >= 0; e6--) {
            let n4 = t3[e6];
            n4.f & 24576 || ur(n4);
          }
        }
        Ut.clear();
      }
    }
    Ut = null;
  }
}
function Gt(e4) {
  A.schedule(e4);
}
function Kt(e4, t2) {
  if (!(e4.f & 32 && e4.f & 1024)) {
    e4.f & 2048 ? t2.d.push(e4) : e4.f & 4096 && t2.m.push(e4), k(e4, x);
    for (var n2 = e4.first; n2 !== null; ) Kt(n2, t2), n2 = n2.next;
  }
}
function qt(e4) {
  k(e4, x);
  for (var t2 = e4.first; t2 !== null; ) qt(t2), t2 = t2.next;
}
var Jt = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Map(), Yt = false;
function Xt(e4, t2) {
  return { f: 0, v: e4, reactions: null, equals: Ne, rv: 0, wv: 0 };
}
function Zt(e4, t2) {
  let n2 = Xt(e4, t2);
  return Zn(n2), n2;
}
function Qt(e4, t2 = false, n2 = true) {
  let r2 = Xt(e4);
  return t2 || (r2.equals = Fe), r2;
}
function N(e4, t2, n2 = false) {
  return H !== null && (!U || H.f & 131072) && it() && H.f & 4325394 && (q === null || !q.has(e4)) && Ke(), tn(e4, n2 ? sn(t2) : t2, Lt);
}
var $t = null, en = 0;
function tn(e4, t2, n2 = null) {
  if (!e4.equals(t2)) {
    V ? M.set(e4, t2) : M.has(e4) || M.set(e4, e4.v);
    var r2 = Bt.ensure();
    if (r2.capture(e4, t2), e4.f & 2) {
      let t3 = e4;
      e4.f & 2048 && Dt(t3), j === null && lt(t3);
    }
    e4.wv = rr(), $t = null, en = 0, on(e4, S, n2), $t = null, it() && G !== null && G.f & 1024 && !(G.f & 96) && (X === null ? Qn([e4]) : X.push(e4)), !r2.is_fork && Jt.size > 0 && !Yt && nn();
  }
  return t2;
}
function nn() {
  Yt = false;
  for (let e4 of Jt) {
    e4.f & 1024 && k(e4, C);
    let t2;
    try {
      t2 = ir(e4);
    } catch {
      t2 = true;
    }
    t2 && ur(e4);
  }
  Jt.clear();
}
function rn(e4, t2 = 1) {
  var n2 = Z(e4), r2 = t2 === 1 ? n2++ : n2--;
  return N(e4, n2), r2;
}
function an(e4) {
  N(e4, e4.v + 1);
}
function on(e4, t2, n2) {
  var r2 = e4.reactions;
  if (r2 !== null) {
    var i2 = it(), a2 = r2.length;
    if (en += a2, en > 1e5 && $t === null && ($t = /* @__PURE__ */ new Set()), $t !== null) {
      if ($t.has(e4)) return;
      $t.add(e4);
    }
    for (var o2 = 0; o2 < a2; o2++) {
      var s2 = r2[o2], c2 = s2.f;
      if (i2 || s2 !== G) {
        var l2 = (c2 & S) === 0;
        if (l2 && k(s2, t2), c2 & 131072) Jt.add(s2);
        else if (c2 & 2) {
          var u2 = s2;
          j?.delete(u2), on(u2, C, n2);
        } else if (l2) {
          var d2 = s2;
          c2 & 16 && Ut !== null && Ut.add(d2), n2 === null ? Gt(d2) : n2.push(d2);
        }
      }
    }
  }
}
function sn(e4) {
  if (typeof e4 != `object` || !e4 || de in e4 || fe in e4) return e4;
  let n2 = m(e4);
  if (n2 !== f && n2 !== p) return e4;
  var r2 = /* @__PURE__ */ new Map(), i2 = a(e4), o2 = Zt(0), s2 = null, c2 = tr, l2 = (e5) => {
    if (tr === c2) return e5();
    var t2 = H, n3 = tr;
    W(null), nr(c2);
    var r3 = e5();
    return W(t2), nr(n3), r3;
  };
  return i2 && r2.set(`length`, Zt(e4.length, s2)), new Proxy(e4, { defineProperty(e5, t2, n3) {
    (!(`value` in n3) || n3.configurable === false || n3.enumerable === false || n3.writable === false) && We();
    var i3 = r2.get(t2);
    return i3 === void 0 ? l2(() => {
      var e6 = Zt(n3.value, s2);
      return r2.set(t2, e6), e6;
    }) : N(i3, n3.value, true), true;
  }, deleteProperty(e5, n3) {
    var i3 = r2.get(n3);
    if (i3 === void 0) {
      if (n3 in e5) {
        let e6 = l2(() => Zt(t, s2));
        r2.set(n3, e6), an(o2);
      }
    } else N(i3, t), an(o2);
    return true;
  }, get(n3, i3, a2) {
    if (i3 === de) return e4;
    var o3 = r2.get(i3), c3 = i3 in n3;
    if (o3 === void 0 && (!c3 || u(n3, i3)?.writable) && (o3 = l2(() => Zt(sn(c3 ? n3[i3] : t), s2)), r2.set(i3, o3)), o3 !== void 0) {
      var d2 = Z(o3);
      return d2 === t ? void 0 : d2;
    }
    return Reflect.get(n3, i3, a2);
  }, getOwnPropertyDescriptor(e5, n3) {
    this.has?.(e5, n3);
    var i3 = Reflect.getOwnPropertyDescriptor(e5, n3), a2 = r2.get(n3);
    if (a2 !== void 0) {
      var o3 = Z(a2);
      if (o3 === t) return;
      if (i3 && `value` in i3) i3.value = o3;
      else return { enumerable: true, configurable: true, value: o3, writable: true };
    }
    return i3;
  }, has(e5, n3) {
    if (n3 === de) return true;
    var i3 = r2.get(n3), a2 = i3 !== void 0 && i3.v !== t || Reflect.has(e5, n3);
    return (i3 !== void 0 || G !== null && (!a2 || u(e5, n3)?.writable)) && (i3 === void 0 && (i3 = l2(() => Zt(a2 ? sn(e5[n3]) : t, s2)), r2.set(n3, i3)), Z(i3) === t) ? false : a2;
  }, set(e5, n3, a2, c3) {
    var d2 = r2.get(n3), f2 = n3 in e5;
    if (i2 && n3 === `length`) for (var p2 = a2; p2 < d2.v; p2 += 1) {
      var m2 = r2.get(p2 + ``);
      m2 === void 0 ? p2 in e5 && (m2 = l2(() => Zt(t, s2)), r2.set(p2 + ``, m2)) : N(m2, t);
    }
    if (d2 === void 0) (!f2 || u(e5, n3)?.writable) && (d2 = l2(() => Zt(void 0, s2)), N(d2, sn(a2)), r2.set(n3, d2));
    else {
      f2 = d2.v !== t;
      var h2 = l2(() => sn(a2));
      N(d2, h2);
    }
    var g2 = Reflect.getOwnPropertyDescriptor(e5, n3);
    if (g2?.set && g2.set.call(c3, a2), !f2) {
      if (i2 && typeof n3 == `string`) {
        var _2 = r2.get(`length`), v2 = Number(n3);
        Number.isInteger(v2) && v2 >= _2.v && N(_2, v2 + 1);
      }
      an(o2);
    }
    return true;
  }, ownKeys(e5) {
    Z(o2);
    var n3 = Reflect.ownKeys(e5).filter((e6) => {
      var n4 = r2.get(e6);
      return n4 === void 0 || n4.v !== t;
    });
    for (var [i3, a2] of r2) a2.v !== t && !(i3 in e5) && n3.push(i3);
    return n3;
  }, setPrototypeOf() {
    Ge();
  } });
}
function cn(e4) {
  try {
    if (typeof e4 == `object` && e4 && de in e4) return e4[de];
  } catch {
  }
  return e4;
}
function ln(e4, t2) {
  return Object.is(cn(e4), cn(t2));
}
var un, dn, fn, pn;
function mn() {
  if (un === void 0) {
    un = window, dn = /Firefox/.test(navigator.userAgent);
    var e4 = Element.prototype, t2 = Node.prototype, n2 = Text.prototype;
    fn = u(t2, `firstChild`).get, pn = u(t2, `nextSibling`).get, h(e4) && (e4[_e] = void 0, e4[ge] = null, e4[ve] = void 0, e4.__e = void 0), h(n2) && (n2[ye] = void 0);
  }
}
function P(e4 = ``) {
  return document.createTextNode(e4);
}
function F(e4) {
  return fn.call(e4);
}
function I(e4) {
  return pn.call(e4);
}
function hn(e4, t2) {
  if (!w) return F(e4);
  var n2 = F(T);
  if (n2 === null) n2 = T.appendChild(P());
  else if (t2 && n2.nodeType !== 3) {
    var r2 = P();
    return n2?.before(r2), E(r2), r2;
  }
  return t2 && Sn(n2), E(n2), n2;
}
function gn(e4, t2 = false) {
  if (!w) {
    var n2 = F(e4);
    return n2 instanceof Comment && n2.data === `` ? I(n2) : n2;
  }
  if (t2) {
    if (T?.nodeType !== 3) {
      var r2 = P();
      return T?.before(r2), E(r2), r2;
    }
    Sn(T);
  }
  return T;
}
function _n(e4, t2 = false) {
  if (!w) return F(e4);
  var n2 = hn(e4, t2);
  return ke(e4), n2;
}
function vn(e4, t2 = 1, n2 = false) {
  let r2 = w ? T : e4;
  for (var i2; t2--; ) i2 = r2, r2 = I(r2);
  if (!w) return r2;
  if (n2) {
    if (r2?.nodeType !== 3) {
      var a2 = P();
      return r2 === null ? i2?.after(a2) : r2.before(a2), E(a2), a2;
    }
    Sn(r2);
  }
  return E(r2), r2;
}
function yn(e4) {
  e4.textContent = ``;
}
function bn() {
  return false;
}
function xn(e4, t2, n2) {
  return t2 == null || t2 === `http://www.w3.org/1999/xhtml` ? n2 ? document.createElement(e4, { is: n2 }) : document.createElement(e4) : n2 ? document.createElementNS(t2, e4, { is: n2 }) : document.createElementNS(t2, e4);
}
function Sn(e4) {
  if (e4.nodeValue.length < 65536) return;
  let t2 = e4.nextSibling;
  for (; t2 !== null && t2.nodeType === 3; ) t2.remove(), e4.nodeValue += t2.nodeValue, t2 = e4.nextSibling;
}
function Cn(e4) {
  var t2 = G;
  if (t2 === null) return H.f |= ue, e4;
  if (!(t2.f & 32768) && !(t2.f & 4)) throw e4;
  L(e4, t2);
}
function L(e4, t2) {
  if (!(t2 !== null && t2.f & 16384)) {
    for (; t2 !== null; ) {
      if (t2.f & 128 && !(t2.f & 33570816)) {
        if (!(t2.f & 32768)) throw e4;
        try {
          t2.b.error(e4);
          return;
        } catch (t3) {
          e4 = t3;
        }
      }
      t2 = t2.parent;
    }
    throw e4;
  }
}
function wn(e4) {
  G === null && (H === null && Ve(e4), Be()), V && ze(e4);
}
function Tn(e4, t2) {
  var n2 = t2.last;
  n2 === null ? t2.last = t2.first = e4 : (n2.next = e4, e4.prev = n2, t2.last = e4);
}
function R(e4, t2) {
  var n2 = G;
  n2 !== null && n2.f & 8192 && (e4 |= ee);
  var r2 = { ctx: D, deps: null, nodes: null, f: e4 | S | 512, first: null, fn: t2, last: null, next: null, parent: n2, b: n2 && n2.b, prev: null, teardown: null, wv: 0, ac: null };
  A?.register_created_effect(r2);
  var i2 = r2;
  if (e4 & 4) It === null ? Bt.ensure().schedule(r2) : It.push(r2);
  else if (t2 !== null) {
    try {
      ur(r2);
    } catch (e5) {
      throw B(r2), e5;
    }
    i2.deps === null && i2.teardown === null && i2.nodes === null && i2.first === i2.last && !(i2.f & 524288) && (i2 = i2.first, e4 & 16 && e4 & 65536 && i2 !== null && (i2.f |= ie));
  }
  if (i2 !== null && (i2.parent = n2, n2 !== null && Tn(i2, n2), H !== null && H.f & 2 && !(e4 & 64))) {
    var a2 = H;
    (a2.effects ??= []).push(i2);
  }
  return r2;
}
function En() {
  return H !== null && !U;
}
function Dn(e4) {
  let t2 = R(8, null);
  return k(t2, x), t2.teardown = e4, t2;
}
function On(e4) {
  wn(`$effect`);
  var t2 = G.f;
  if (!H && t2 & 32 && D !== null && !D.i) {
    var n2 = D;
    (n2.e ??= []).push(e4);
  } else return kn(e4);
}
function kn(e4) {
  return R(4 | oe, e4);
}
function An(e4) {
  Bt.ensure();
  let t2 = R(64 | ae, e4);
  return () => {
    B(t2);
  };
}
function jn(e4) {
  Bt.ensure();
  let t2 = R(64 | ae, e4);
  return (e5 = {}) => new Promise((n2) => {
    e5.outro ? Un(t2, () => {
      B(t2), n2(void 0);
    }) : (B(t2), n2(void 0));
  });
}
function Mn(e4) {
  return R(4, e4);
}
function Nn(e4) {
  return R(le | ae, e4);
}
function Pn(e4, t2 = 0) {
  return R(8 | t2, e4);
}
function Fn(e4, t2 = [], n2 = [], r2 = []) {
  _t(r2, t2, n2, (t3) => {
    R(8, () => {
      e4(...t3.map(Z));
    });
  });
}
function In(e4, t2 = 0) {
  return R(16 | t2, e4);
}
function Ln(e4, t2 = 0) {
  return R(b | t2, e4);
}
function z(e4) {
  return R(32 | ae, e4);
}
function Rn(e4) {
  var t2 = e4.teardown;
  if (t2 !== null) {
    let n2 = V, r2 = H;
    Xn(true), W(null);
    try {
      t2.call(null);
    } catch (t3) {
      L(t3, e4.parent);
    } finally {
      Xn(n2), W(r2);
    }
  }
}
function zn(e4, t2 = false) {
  var n2 = e4.first;
  for (e4.first = e4.last = null; n2 !== null; ) {
    let e5 = n2.ac;
    e5 !== null && ht(() => {
      e5.abort(xe);
    });
    var r2 = n2.next;
    n2.f & 64 ? n2.parent = null : B(n2, t2), n2 = r2;
  }
}
function Bn(e4) {
  for (var t2 = e4.first; t2 !== null; ) {
    var n2 = t2.next;
    t2.f & 32 || B(t2), t2 = n2;
  }
}
function B(e4, t2 = true) {
  var n2 = false;
  (t2 || e4.f & 262144) && e4.nodes !== null && e4.nodes.end !== null && (Vn(e4.nodes.start, e4.nodes.end), n2 = true), e4.f |= re, zn(e4, t2 && !n2), lr(e4, 0);
  var r2 = e4.nodes && e4.nodes.t;
  if (r2 !== null) for (let e5 of r2) e5.stop();
  Rn(e4), e4.f ^= re, e4.f |= te;
  var i2 = e4.parent;
  i2 !== null && i2.first !== null && Hn(e4), e4.next = e4.prev = e4.teardown = e4.ctx = e4.deps = e4.fn = e4.nodes = e4.ac = e4.b = null;
}
function Vn(e4, t2) {
  for (; e4 !== null; ) {
    var n2 = e4 === t2 ? null : I(e4);
    e4.remove(), e4 = n2;
  }
}
function Hn(e4) {
  var t2 = e4.parent, n2 = e4.prev, r2 = e4.next;
  n2 !== null && (n2.next = r2), r2 !== null && (r2.prev = n2), t2 !== null && (t2.first === e4 && (t2.first = r2), t2.last === e4 && (t2.last = n2));
}
function Un(e4, t2, n2 = true) {
  var r2 = [];
  e4.f |= 256, Wn(e4, r2, true);
  var i2 = () => {
    n2 && B(e4), t2 && t2();
  }, a2 = r2.length;
  if (a2 > 0) {
    var o2 = () => --a2 || i2();
    for (var s2 of r2) s2.out(o2);
  } else i2();
}
function Wn(e4, t2, n2) {
  if (!(e4.f & 8192)) {
    e4.f ^= ee;
    var r2 = e4.nodes && e4.nodes.t;
    if (r2 !== null) for (let e5 of r2) (e5.is_global || n2) && t2.push(e5);
    for (var i2 = e4.first; i2 !== null; ) {
      var a2 = i2.next;
      if (!(i2.f & 64)) {
        var o2 = !!(i2.f & 65536) || !!(i2.f & 32) && !!(e4.f & 16);
        Wn(i2, t2, o2 ? n2 : false);
      }
      i2 = a2;
    }
  }
}
function Gn(e4) {
  e4.f &= -257, Kn(e4, true);
}
function Kn(e4, t2) {
  if (!(e4.f & 256) && e4.f & 8192) {
    e4.f ^= ee, e4.f & 1024 || (k(e4, S), Bt.ensure().schedule(e4));
    for (var n2 = e4.first; n2 !== null; ) {
      var r2 = n2.next, i2 = !!(n2.f & 65536) || !!(n2.f & 32);
      Kn(n2, i2 ? t2 : false), n2 = r2;
    }
    var a2 = e4.nodes && e4.nodes.t;
    if (a2 !== null) for (let e5 of a2) (e5.is_global || t2) && e5.in();
  }
}
function qn(e4, t2) {
  if (e4.nodes) for (var n2 = e4.nodes.start, r2 = e4.nodes.end; n2 !== null; ) {
    var i2 = n2 === r2 ? null : I(n2);
    t2.append(n2), n2 = i2;
  }
}
var Jn = null, Yn = false, V = false;
function Xn(e4) {
  V = e4;
}
var H = null, U = false;
function W(e4) {
  H = e4;
}
var G = null;
function K(e4) {
  G = e4;
}
var q = null;
function Zn(e4) {
  H !== null && (H.f & 2097152 || H.f & 2) && (q ??= /* @__PURE__ */ new Set()).add(e4);
}
var J = null, Y = 0, X = null;
function Qn(e4) {
  X = e4;
}
var $n = 1, er = 0, tr = er;
function nr(e4) {
  tr = e4;
}
function rr() {
  return ++$n;
}
function ir(e4) {
  var t2 = e4.f;
  if (t2 & 2048) return true;
  if (t2 & 4096) {
    for (var n2 = e4.deps, r2 = n2.length, i2 = 0; i2 < r2; i2++) {
      var a2 = n2[i2];
      if (ir(a2) && Ot(a2), a2.wv > e4.wv) return true;
    }
    t2 & 512 && j === null && k(e4, x);
  }
  return false;
}
function ar(e4, t2, n2 = true) {
  var r2 = e4.reactions;
  if (r2 !== null && !(q !== null && q.has(e4))) for (var i2 = 0; i2 < r2.length; i2++) {
    var a2 = r2[i2];
    a2.f & 2 ? ar(a2, t2, false) : t2 === a2 && (n2 ? k(a2, S) : a2.f & 1024 && k(a2, C), Gt(a2));
  }
}
function or(e4) {
  var t2 = J, n2 = Y, r2 = X, i2 = H, a2 = q, o2 = D, s2 = U, c2 = tr, l2 = e4.f;
  J = null, Y = 0, X = null, H = l2 & 96 ? null : e4, q = null, et(e4.ctx), U = false, tr = ++er, e4.ac !== null && (ht(() => {
    e4.ac.abort(xe);
  }), e4.ac = null);
  try {
    e4.f |= ce;
    var u2 = e4.fn, d2 = u2();
    e4.f |= ne;
    var f2 = sr(e4);
    if (it() && X !== null && !U && f2 !== null && !(e4.f & 6146)) for (var p2 = 0; p2 < X.length; p2++) ar(X[p2], e4);
    if (i2 !== null && i2 !== e4) {
      if (er++, i2.deps !== null) for (let e5 = 0; e5 < n2; e5 += 1) i2.deps[e5].rv = er;
      if (t2 !== null) for (let e5 of t2) e5.rv = er;
      X !== null && (r2 === null ? r2 = X : r2.push(...X));
    }
    return e4.f & 8388608 && (e4.f ^= ue), d2;
  } catch (t3) {
    return sr(e4), Cn(t3);
  } finally {
    e4.f ^= ce, J = t2, Y = n2, X = r2, H = i2, q = a2, et(o2), U = s2, tr = c2;
  }
}
function sr(e4) {
  var t2 = e4.deps, n2 = A?.is_fork;
  if (J !== null) {
    var r2;
    if (n2 || lr(e4, Y), t2 !== null && Y > 0) for (t2.length = Y + J.length, r2 = 0; r2 < J.length; r2++) t2[Y + r2] = J[r2];
    else e4.deps = t2 = J;
    if (En() && e4.f & 512) for (r2 = Y; r2 < t2.length; r2++) (t2[r2].reactions ??= []).push(e4);
  } else !n2 && t2 !== null && Y < t2.length && (lr(e4, Y), t2.length = Y);
  return t2;
}
function cr(e4, n2) {
  let r2 = n2.reactions;
  if (r2 !== null) {
    var i2 = o.call(r2, e4);
    if (i2 !== -1) {
      var a2 = r2.length - 1;
      a2 === 0 ? r2 = n2.reactions = null : (r2[i2] = r2[a2], r2.pop());
    }
  }
  if (r2 === null && n2.f & 2 && (J === null || !s.call(J, n2))) {
    var c2 = n2;
    c2.f & 512 && (c2.f ^= 512), c2.v !== t && lt(c2), c2.ac !== null && ht(() => {
      c2.ac.abort(xe), c2.ac = null, k(c2, S);
    }), kt(c2), lr(c2, 0);
  }
}
function lr(e4, t2) {
  var n2 = e4.deps;
  if (n2 !== null) for (var r2 = t2; r2 < n2.length; r2++) cr(e4, n2[r2]);
}
function ur(e4) {
  var t2 = e4.f;
  if (!(t2 & 16384)) {
    k(e4, x);
    var n2 = G, r2 = Yn;
    G = e4, Yn = !(t2 & 96);
    try {
      t2 & 16777232 ? Bn(e4) : zn(e4), Rn(e4);
      var i2 = or(e4);
      e4.teardown = typeof i2 == `function` ? i2 : null, e4.wv = $n;
    } finally {
      Yn = r2, G = n2;
    }
  }
}
async function dr() {
  await Promise.resolve(), Vt();
}
function Z(e4) {
  var t2 = !!(e4.f & 2);
  if (Jn?.add(e4), H !== null && !U && !(G !== null && G.f & 16384) && (q === null || !q.has(e4))) {
    var n2 = H.deps;
    if (H.f & 2097152) e4.rv < er && (e4.rv = er, J === null && n2 !== null && n2[Y] === e4 ? Y++ : J === null ? J = [e4] : J.push(e4));
    else {
      H.deps ??= [], s.call(H.deps, e4) || H.deps.push(e4);
      var r2 = e4.reactions;
      r2 === null ? e4.reactions = [H] : s.call(r2, H) || r2.push(H);
    }
  }
  if (V && M.has(e4)) return M.get(e4);
  if (t2) {
    var i2 = e4;
    if (V) {
      var a2 = i2.v;
      return (!(i2.f & 1024) && i2.reactions !== null || pr(i2)) && (a2 = Dt(i2)), M.set(i2, a2), a2;
    }
    var o2 = !(i2.f & 512) && !U && H !== null && (Yn || !!(H.f & 512)), c2 = (i2.f & ne) === 0;
    ir(i2) && (o2 && (i2.f |= 512), Ot(i2)), o2 && !c2 && (At(i2), fr(i2));
  }
  if (j?.has(e4)) return j.get(e4);
  if (e4.f & 8388608) throw e4.v;
  return e4.v;
}
function fr(e4) {
  if (e4.f |= 512, e4.deps !== null) for (let t2 of e4.deps) (t2.reactions ??= []).push(e4), t2.f & 2 && !(t2.f & 512) && (At(t2), fr(t2));
}
function pr(e4) {
  if (e4.v === t) return true;
  if (e4.deps === null) return false;
  for (let t2 of e4.deps) if (M.has(t2) || t2.f & 2 && pr(t2)) return true;
  return false;
}
function Q(e4) {
  var t2 = U;
  try {
    return U = true, e4();
  } finally {
    U = t2;
  }
}
var mr = /* @__PURE__ */ Symbol(`events`), hr = /* @__PURE__ */ new Set(), gr = /* @__PURE__ */ new Set();
function _r(e4) {
  if (!w) return;
  e4.removeAttribute(`onload`), e4.removeAttribute(`onerror`);
  let t2 = e4.__e;
  t2 !== void 0 && (e4.__e = void 0, queueMicrotask(() => {
    e4.isConnected && e4.dispatchEvent(t2);
  }));
}
function vr(e4, t2, n2, r2 = {}) {
  function i2(e5) {
    if (r2.capture || wr.call(t2, e5), !e5.cancelBubble) return ht(() => n2?.call(this, e5));
  }
  return e4.startsWith(`pointer`) || e4.startsWith(`touch`) || e4 === `wheel` ? (i2.__removed = false, O(() => {
    i2.__removed || t2.addEventListener(e4, i2, r2);
  })) : t2.addEventListener(e4, i2, r2), i2;
}
function yr(e4, t2, n2, r2, i2) {
  var a2 = { capture: r2, passive: i2 }, o2 = vr(e4, t2, n2, a2);
  (t2 === document.body || t2 === window || t2 === document || t2 instanceof HTMLMediaElement) && Dn(() => {
    o2.__removed = true, t2.removeEventListener(e4, o2, a2);
  });
}
function br(e4, t2, n2) {
  (t2[mr] ??= {})[e4] = n2;
}
function xr(e4) {
  for (var t2 = 0; t2 < e4.length; t2++) hr.add(e4[t2]);
  for (var n2 of gr) n2(e4);
}
var Sr = null, Cr = false;
function wr(e4) {
  var t2 = this, n2 = t2.ownerDocument, r2 = e4.type, i2 = e4.composedPath?.() || [], a2 = i2[0] || e4.target;
  Sr = e4, Cr || (Cr = true, setTimeout(() => {
    Cr = false, Sr = null;
  }));
  var o2 = 0, s2 = Sr === e4 && e4[mr];
  if (s2) {
    var c2 = i2.indexOf(s2);
    if (c2 !== -1 && (t2 === document || t2 === window)) {
      e4[mr] = t2;
      return;
    }
    var u2 = i2.indexOf(t2);
    if (u2 === -1) return;
    c2 <= u2 && (o2 = c2);
  }
  if (a2 = i2[o2] || e4.target, a2 !== t2) {
    l(e4, `currentTarget`, { configurable: true, get() {
      return a2 || n2;
    } });
    var d2 = H, f2 = G;
    W(null), K(null);
    try {
      for (var p2, m2 = []; a2 !== null && a2 !== t2; ) {
        try {
          var h2 = a2[mr]?.[r2];
          h2 != null && (!a2.disabled || e4.target === a2) && h2.call(a2, e4);
        } catch (e5) {
          p2 ? m2.push(e5) : p2 = e5;
        }
        if (e4.cancelBubble) break;
        o2++, a2 = o2 < i2.length ? i2[o2] : null;
      }
      if (p2) {
        for (let e5 of m2) queueMicrotask(() => {
          throw e5;
        });
        throw p2;
      }
    } finally {
      e4[mr] = t2, delete e4.currentTarget, W(d2), K(f2);
    }
  }
}
var Tr = globalThis?.window?.trustedTypes && globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`, { createHTML: (e4) => e4 });
function Er(e4) {
  return Tr?.createHTML(e4) ?? e4;
}
function Dr(e4) {
  var t2 = xn(`template`);
  return t2.innerHTML = Er(e4.replaceAll(`<!>`, `<!---->`)), t2.content;
}
function $(e4, t2) {
  var n2 = G;
  n2.nodes === null && (n2.nodes = { start: e4, end: t2, a: null, t: null });
}
function Or(e4, t2) {
  var n2 = !!(t2 & 1), r2 = !!(t2 & 2), i2, a2 = !e4.startsWith(`<!>`);
  return () => {
    if (w) return $(T, null), T;
    i2 === void 0 && (i2 = Dr(a2 ? e4 : `<!>` + e4), n2 || (i2 = F(i2)));
    var t3 = r2 || dn ? document.importNode(i2, true) : i2.cloneNode(true);
    if (n2) {
      var o2 = F(t3), s2 = t3.lastChild;
      $(o2, s2);
    } else $(t3, t3);
    return t3;
  };
}
function kr(e4, t2, n2 = `svg`) {
  var r2 = !e4.startsWith(`<!>`), i2 = !!(t2 & 1), a2 = `<${n2}>${r2 ? e4 : `<!>` + e4}</${n2}>`, o2;
  return () => {
    if (w) return $(T, null), T;
    if (!o2) {
      var e5 = F(Dr(a2));
      if (i2) for (o2 = document.createDocumentFragment(); F(e5); ) o2.appendChild(F(e5));
      else o2 = F(e5);
    }
    var t3 = o2.cloneNode(true);
    if (i2) {
      var n3 = F(t3), r3 = t3.lastChild;
      $(n3, r3);
    } else $(t3, t3);
    return t3;
  };
}
function Ar(e4, t2) {
  return kr(e4, t2, `svg`);
}
function jr(e4 = ``) {
  if (!w) {
    var t2 = P(e4 + ``);
    return $(t2, t2), t2;
  }
  var n2 = T;
  return n2.nodeType === 3 ? Sn(n2) : (n2.before(n2 = P()), E(n2)), $(n2, n2), n2;
}
function Mr() {
  if (w) return $(T, null), T;
  var e4 = document.createDocumentFragment(), t2 = document.createComment(``), n2 = P();
  return e4.append(t2, n2), $(t2, n2), e4;
}
function Nr(e4, t2) {
  if (w) {
    var n2 = G;
    (!(n2.f & 32768) || n2.nodes.end === null) && (n2.nodes.end = T), Oe();
    return;
  }
  e4 !== null && e4.before(t2);
}
function Pr(e4) {
  return e4.endsWith(`capture`) && e4 !== `gotpointercapture` && e4 !== `lostpointercapture`;
}
var Fr = [`beforeinput`, `click`, `change`, `dblclick`, `contextmenu`, `focusin`, `focusout`, `input`, `keydown`, `keyup`, `mousedown`, `mousemove`, `mouseout`, `mouseover`, `mouseup`, `pointerdown`, `pointermove`, `pointerout`, `pointerover`, `pointerup`, `touchend`, `touchmove`, `touchstart`];
function Ir(e4) {
  return Fr.includes(e4);
}
var Lr = `allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`), Rr = { formnovalidate: `formNoValidate`, ismap: `isMap`, nomodule: `noModule`, playsinline: `playsInline`, readonly: `readOnly`, defaultvalue: `defaultValue`, defaultchecked: `defaultChecked`, srcobject: `srcObject`, novalidate: `noValidate`, allowfullscreen: `allowFullscreen`, disablepictureinpicture: `disablePictureInPicture`, disableremoteplayback: `disableRemotePlayback` };
function zr(e4) {
  return e4 = e4.toLowerCase(), Rr[e4] ?? e4;
}
[...Lr];
var Br = [`touchstart`, `touchmove`];
function Vr(e4) {
  return Br.includes(e4);
}
var Hr = [`textarea`, `script`, `style`, `title`];
function Ur(e4) {
  return Hr.includes(e4);
}
function Wr(e4) {
  let t2 = 0, n2 = Xt(0), r2;
  return () => {
    En() && (Z(n2), Pn(() => (t2 === 0 && (r2 = Q(() => e4(() => an(n2)))), t2 += 1, () => {
      O(() => {
        --t2, t2 === 0 && (r2?.(), r2 = void 0, an(n2));
      });
    })));
  };
}
var Gr = ie | ae;
function Kr(e4, t2, n2, r2) {
  new qr(e4, t2, n2, r2);
}
var qr = class {
  parent;
  is_pending = false;
  transform_error;
  #e;
  #t = w ? T : null;
  #n;
  #r;
  #i;
  #a = null;
  #o = null;
  #s = null;
  #c = null;
  #l = 0;
  #u = 0;
  #d = false;
  #f = /* @__PURE__ */ new Set();
  #p = /* @__PURE__ */ new Set();
  #m = null;
  #h = Wr(() => (this.#m = Xt(this.#l), () => {
    this.#m = null;
  }));
  constructor(e4, t2, n2, r2) {
    this.#e = e4, this.#n = t2, this.#r = (e5) => {
      var t3 = G;
      t3.b = this, t3.f |= 128, n2(e5);
    }, this.parent = G.b, this.transform_error = r2 ?? this.parent?.transform_error ?? ((e5) => e5), this.#i = In(() => {
      if (w) {
        let e5 = this.#t;
        Oe();
        let t3 = e5.data === `[!`;
        if (e5.data.startsWith(`[?`)) {
          let t4 = JSON.parse(e5.data.slice(2));
          this.#_(t4);
        } else t3 ? this.#y() : this.#g();
      } else this.#b();
    }, Gr), w && (this.#e = T);
  }
  #g() {
    try {
      this.#a = z(() => this.#r(this.#e));
    } catch (e4) {
      this.error(e4);
    }
  }
  #_(e4) {
    let t2 = this.#n.failed, { reset: n2, invoke_onerror: r2 } = this.#v(e4);
    O(r2), t2 && (this.#s = z(() => {
      t2(this.#e, () => e4, () => n2);
    }));
  }
  #v(e4) {
    var t2 = false, n2 = false;
    let r2 = () => {
      if (t2) {
        Ee();
        return;
      }
      t2 = true, n2 && qe(), this.#s !== null && Un(this.#s, () => {
        this.#s = null;
      }), this.#S(() => {
        this.#b();
      });
    };
    return { reset: r2, invoke_onerror: () => {
      try {
        n2 = true, this.#n.onerror?.(e4, r2), n2 = false;
      } catch (e5) {
        L(e5, this.#i && this.#i.parent);
      }
    } };
  }
  #y() {
    let e4 = this.#n.pending;
    e4 && (this.is_pending = true, this.#o = z(() => e4(this.#e)), O(() => {
      var e5 = this.#c = document.createDocumentFragment(), t2 = P(), n2 = false;
      if (e5.append(t2), this.#a = this.#S(() => {
        try {
          return z(() => this.#r(t2));
        } catch (e6) {
          try {
            this.error(e6), n2 = true;
          } catch (e7) {
            L(e7, this.#i.parent);
          }
          return null;
        }
      }), this.#a === null) {
        this.#c = null, n2 && this.#x(A);
        return;
      }
      this.#u === 0 && (this.#e.before(e5), this.#c = null, Un(this.#o, () => {
        this.#o = null;
      }), this.#x(A));
    }));
  }
  #b() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = z(() => {
        this.#r(this.#e);
      }), this.#u > 0) {
        var e4 = this.#c = document.createDocumentFragment();
        qn(this.#a, e4);
        let t2 = this.#n.pending;
        this.#o = z(() => t2(this.#e));
      } else this.#x(A);
    } catch (e5) {
      this.error(e5);
    }
  }
  #x(e4) {
    this.is_pending = false, e4.transfer_effects(this.#f, this.#p);
  }
  defer_effect(e4) {
    ut(e4, this.#f, this.#p);
  }
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#n.pending;
  }
  #S(e4) {
    var t2 = G, n2 = H, r2 = D;
    K(this.#i), W(this.#i), et(this.#i.ctx);
    try {
      return Bt.ensure(), e4();
    } finally {
      K(t2), W(n2), et(r2);
    }
  }
  #C(e4, t2) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#C(e4, t2);
      return;
    }
    this.#u += e4, this.#u === 0 && (this.#x(t2), this.#o && Un(this.#o, () => {
      this.#o = null;
    }), this.#c &&= (this.#e.before(this.#c), null));
  }
  update_pending_count(e4, t2) {
    this.#C(e4, t2), this.#l += e4, !(!this.#m || this.#d) && (this.#d = true, O(() => {
      this.#d = false, this.#m && tn(this.#m, this.#l);
    }));
  }
  get_effect_pending() {
    return this.#h(), Z(this.#m);
  }
  error(e4) {
    if (!this.#n.onerror && !this.#n.failed) throw e4;
    A?.is_fork ? (this.#a && A.skip_effect(this.#a), this.#o && A.skip_effect(this.#o), this.#s && A.skip_effect(this.#s), A.oncommit(() => {
      this.#w(e4);
    })) : this.#w(e4);
  }
  #w(e4) {
    this.#a &&= (B(this.#a), null), this.#o &&= (B(this.#o), null), this.#s &&= (B(this.#s), null), w && (E(this.#t), Ae(), E(je()));
    let t2 = this.#n.failed, n2 = (e5) => {
      let { reset: n3, invoke_onerror: r2 } = this.#v(e5);
      r2(), t2 && (this.#s = this.#S(() => {
        try {
          return z(() => {
            var r3 = G;
            r3.b = this, r3.f |= 128, t2(this.#e, () => e5, () => n3);
          });
        } catch (e6) {
          return L(e6, this.#i.parent), null;
        }
      }));
    };
    O(() => {
      var t3;
      try {
        t3 = this.transform_error(e4);
      } catch (e5) {
        L(e5, this.#i && this.#i.parent);
        return;
      }
      typeof t3 == `object` && t3 && typeof t3.then == `function` ? t3.then(n2, (e5) => L(e5, this.#i && this.#i.parent)) : n2(t3);
    });
  }
};
function Jr(e4, t2) {
  var n2 = t2 == null ? `` : typeof t2 == `object` ? `${t2}` : t2;
  n2 !== (e4[ye] ??= e4.nodeValue) && (e4[ye] = n2, e4.nodeValue = `${n2}`);
}
function Yr(e4, t2) {
  return Zr(e4, t2);
}
var Xr = /* @__PURE__ */ new Map();
function Zr(t2, { target: n2, anchor: r2, props: i2 = {}, events: a2, context: o2, intro: s2 = true, transformError: l2 }) {
  mn();
  var u2 = void 0, d2 = jn(() => {
    var s3 = r2 ?? n2.appendChild(P());
    Kr(s3, { pending: () => {
    } }, (n3) => {
      tt({});
      var r3 = D;
      if (o2 && (r3.c = o2), a2 && (i2.$$events = a2), w && $(n3, null), u2 = t2(n3, i2) || rt(), w && (G.nodes.end = T, T === null || T.nodeType !== 8 || T.data !== `]`)) throw we(), e;
      nt();
    }, l2);
    var d3 = /* @__PURE__ */ new Set(), f2 = (e4) => {
      for (var t3 = 0; t3 < e4.length; t3++) {
        var r3 = e4[t3];
        if (!d3.has(r3)) {
          d3.add(r3);
          var i3 = Vr(r3);
          for (let e5 of [n2, document]) {
            var a3 = Xr.get(e5);
            a3 === void 0 && (a3 = /* @__PURE__ */ new Map(), Xr.set(e5, a3));
            var o3 = a3.get(r3);
            o3 === void 0 ? (e5.addEventListener(r3, wr, { passive: i3 }), a3.set(r3, 1)) : a3.set(r3, o3 + 1);
          }
        }
      }
    };
    return f2(c(hr)), gr.add(f2), () => {
      for (var e4 of d3) for (let r3 of [n2, document]) {
        var t3 = Xr.get(r3), i3 = t3.get(e4);
        --i3 == 0 ? (r3.removeEventListener(e4, wr), t3.delete(e4), t3.size === 0 && Xr.delete(r3)) : t3.set(e4, i3);
      }
      gr.delete(f2), s3 !== r2 && s3.parentNode?.removeChild(s3);
    };
  });
  return Qr.set(u2, d2), u2;
}
var Qr = /* @__PURE__ */ new WeakMap(), $r = class {
  anchor;
  #e = /* @__PURE__ */ new Map();
  #t = /* @__PURE__ */ new Map();
  #n = /* @__PURE__ */ new Map();
  #r = /* @__PURE__ */ new Set();
  #i = true;
  constructor(e4, t2 = true) {
    this.anchor = e4, this.#i = t2;
  }
  #a = (e4) => {
    if (this.#e.has(e4)) {
      var t2 = this.#e.get(e4), n2 = this.#t.get(t2);
      if (n2) Gn(n2), this.#r.delete(t2);
      else {
        var r2 = this.#n.get(t2);
        r2 && (Gn(r2.effect), this.#t.set(t2, r2.effect), this.#n.delete(t2), r2.fragment.lastChild.remove(), this.anchor.before(r2.fragment), n2 = r2.effect);
      }
      for (let [t3, n3] of this.#e) {
        if (this.#e.delete(t3), t3 === e4) break;
        let r3 = this.#n.get(n3);
        r3 && (B(r3.effect), this.#n.delete(n3));
      }
      for (let [e5, r3] of this.#t) {
        if (e5 === t2 || this.#r.has(e5)) continue;
        let i2 = () => {
          if (Array.from(this.#e.values()).includes(e5)) {
            var t3 = document.createDocumentFragment();
            qn(r3, t3), t3.append(P()), this.#n.set(e5, { effect: r3, fragment: t3 });
          } else B(r3);
          this.#r.delete(e5), this.#t.delete(e5);
        };
        this.#i || !n2 ? (this.#r.add(e5), Un(r3, i2, false)) : i2();
      }
    }
  };
  #o = (e4) => {
    this.#e.delete(e4);
    let t2 = Array.from(this.#e.values());
    for (let [e5, n2] of this.#n) t2.includes(e5) || (B(n2.effect), this.#n.delete(e5));
  };
  ensure(e4, t2) {
    var n2 = A, r2 = bn();
    if (t2 && !this.#t.has(e4) && !this.#n.has(e4)) {
      if (r2) {
        var i2 = document.createDocumentFragment(), a2 = P();
        i2.append(a2), this.#n.set(e4, { effect: z(() => t2(a2)), fragment: i2 });
      } else this.#t.set(e4, z(() => t2(this.anchor)));
    }
    if (this.#e.set(n2, e4), r2) {
      for (let [t3, r3] of this.#t) t3 === e4 ? n2.unskip_effect(r3) : n2.skip_effect(r3);
      for (let [t3, r3] of this.#n) t3 === e4 ? n2.unskip_effect(r3.effect) : n2.skip_effect(r3.effect);
      n2.oncommit(this.#a), n2.ondiscard(this.#o);
    } else w && (this.anchor = T), this.#a(n2);
  }
};
function ei(e4, t2, ...n2) {
  var r2 = new $r(e4);
  In(() => {
    let e5 = t2() ?? null;
    r2.ensure(e5, e5 && ((t3) => e5(t3, ...n2)));
  }, ie);
}
function ti(e4) {
  D === null && Ie(`onMount`), On(() => {
    let t2 = Q(e4);
    if (typeof t2 == `function`) return t2;
  });
}
function ni(e4) {
  D === null && Ie(`onDestroy`), ti(() => () => Q(e4));
}
function ri(e4, t2, n2 = false) {
  var r2;
  w && (r2 = T, Oe());
  var i2 = new $r(e4), a2 = n2 ? ie : 0;
  function o2(e5, t3) {
    if (w) {
      var n3 = Me(r2);
      if (e5 !== parseInt(n3.substring(1))) {
        var a3 = je();
        E(a3), i2.anchor = a3, De(false), i2.ensure(e5, t3), De(true);
        return;
      }
    }
    i2.ensure(e5, t3);
  }
  In(() => {
    var e5 = false;
    t2((t3, n3 = 0) => {
      e5 = true, o2(n3, t3);
    }), e5 || o2(-1, null);
  }, a2);
}
var ii = /* @__PURE__ */ Symbol(`NaN`);
function ai(e4, t2, n2) {
  w && Oe();
  var r2 = new $r(e4), i2 = !it();
  In(() => {
    var e5 = t2();
    e5 !== e5 && (e5 = ii), i2 && typeof e5 == `object` && e5 && (e5 = {}), r2.ensure(e5, n2);
  });
}
function oi(e4, t2) {
  return t2;
}
function si(e4, t2, n2) {
  for (var r2 = [], i2 = t2.length, a2, o2 = t2.length, s2 = 0; s2 < i2; s2++) {
    let n3 = t2[s2];
    Un(n3, () => {
      if (a2) {
        if (a2.pending.delete(n3), a2.done.add(n3), a2.pending.size === 0) {
          var t3 = e4.outrogroups;
          ci(e4, c(a2.done)), t3.delete(a2), t3.size === 0 && (e4.outrogroups = null);
        }
      } else --o2;
    }, false);
  }
  if (o2 === 0) {
    var l2 = r2.length === 0 && n2 !== null && e4.pending.size === 0;
    if (l2) {
      var u2 = n2, d2 = u2.parentNode;
      yn(d2), d2.append(u2), e4.items.clear();
    }
    ci(e4, t2, !l2);
  } else a2 = { pending: new Set(t2), done: /* @__PURE__ */ new Set() }, (e4.outrogroups ??= /* @__PURE__ */ new Set()).add(a2);
}
function ci(e4, t2, n2 = true) {
  var r2;
  if (e4.pending.size > 0) {
    r2 = /* @__PURE__ */ new Set();
    for (let t3 of e4.pending.values()) for (let n3 of t3) r2.add(e4.items.get(n3).e);
  }
  for (var i2 = 0; i2 < t2.length; i2++) {
    var a2 = t2[i2];
    r2?.has(a2) ? (a2.f |= se, qn(a2, document.createDocumentFragment())) : B(t2[i2], n2);
  }
}
var li;
function ui(e4, t2, n2, r2, i2, o2 = null) {
  var s2 = e4, l2 = /* @__PURE__ */ new Map();
  if (t2 & 4) {
    var u2 = e4;
    s2 = w ? E(F(u2)) : u2.appendChild(P());
  }
  w && Oe();
  var d2 = null, f2 = Tt(() => {
    var e5 = n2();
    return a(e5) ? e5 : e5 == null ? [] : c(e5);
  }), p2, m2 = /* @__PURE__ */ new Map(), h2 = true;
  function g2(e5) {
    v2.effect.f & 16384 || (v2.pending.delete(e5), v2.fallback = d2, fi(v2, p2, s2, t2, r2), d2 !== null && (p2.length === 0 ? d2.f & 33554432 ? (d2.f ^= se, mi(d2, null, s2)) : Gn(d2) : Un(d2, () => {
      d2 = null;
    })));
  }
  function _2(e5) {
    v2.pending.delete(e5);
  }
  var v2 = { effect: In(() => {
    p2 = Z(f2);
    var e5 = p2.length;
    let a2 = false;
    w && Me(s2) === `[!` != (e5 === 0) && (s2 = je(), E(s2), De(false), a2 = true);
    for (var c2 = /* @__PURE__ */ new Set(), u3 = A, v3 = bn(), y2 = 0; y2 < e5; y2 += 1) {
      w && T.nodeType === 8 && T.data === `]` && (s2 = T, a2 = true, De(false));
      var b2 = p2[y2], x2 = r2(b2, y2), S2 = h2 ? null : l2.get(x2);
      S2 ? (S2.v && tn(S2.v, b2), S2.i && tn(S2.i, y2), v3 && u3.unskip_effect(S2.e)) : (S2 = pi(l2, h2 ? s2 : li ??= P(), b2, x2, y2, i2, t2, n2), h2 || (S2.e.f |= se), l2.set(x2, S2)), c2.add(x2);
    }
    if (e5 === 0 && o2 && !d2 && (h2 ? d2 = z(() => o2(s2)) : (d2 = z(() => o2(li ??= P())), d2.f |= se)), e5 > c2.size && Re(``, ``, ``), w && e5 > 0 && E(je()), !h2) {
      if (m2.set(u3, c2), v3) {
        for (let [e6, t3] of l2) c2.has(e6) || u3.skip_effect(t3.e);
        u3.oncommit(g2), u3.ondiscard(_2);
      } else g2(u3);
    }
    a2 && De(true), Z(f2);
  }), flags: t2, items: l2, pending: m2, outrogroups: null, fallback: d2 };
  h2 = false, w && (s2 = T);
}
function di(e4) {
  for (; e4 !== null && !(e4.f & 32); ) e4 = e4.next;
  return e4;
}
function fi(e4, t2, n2, r2, i2) {
  var a2 = !!(r2 & 8), o2 = t2.length, s2 = e4.items, l2 = di(e4.effect.first), u2, d2 = null, f2, p2 = [], m2 = [], h2, g2, _2, v2;
  if (a2) for (v2 = 0; v2 < o2; v2 += 1) h2 = t2[v2], g2 = i2(h2, v2), _2 = s2.get(g2).e, _2.f & 33554432 || (_2.nodes?.a?.measure(), (f2 ??= /* @__PURE__ */ new Set()).add(_2));
  for (v2 = 0; v2 < o2; v2 += 1) {
    if (h2 = t2[v2], g2 = i2(h2, v2), _2 = s2.get(g2).e, e4.outrogroups !== null) for (let t3 of e4.outrogroups) t3.pending.delete(_2), t3.done.delete(_2);
    if (_2.f & 8192 && (Gn(_2), a2 && (_2.nodes?.a?.unfix(), (f2 ??= /* @__PURE__ */ new Set()).delete(_2))), _2.f & 33554432) {
      if (_2.f ^= se, _2 === l2) mi(_2, null, n2);
      else {
        var y2 = d2 ? d2.next : l2;
        _2 === e4.effect.last && (e4.effect.last = _2.prev), _2.prev && (_2.prev.next = _2.next), _2.next && (_2.next.prev = _2.prev), hi(e4, d2, _2), hi(e4, _2, y2), mi(_2, y2, n2), d2 = _2, p2 = [], m2 = [], l2 = di(d2.next);
        continue;
      }
    }
    if (_2 !== l2) {
      if (u2 !== void 0 && u2.has(_2)) {
        if (p2.length < m2.length) {
          var b2 = m2[0], x2;
          d2 = b2.prev;
          var S2 = p2[0], C2 = p2[p2.length - 1];
          for (x2 = 0; x2 < p2.length; x2 += 1) mi(p2[x2], b2, n2);
          for (x2 = 0; x2 < m2.length; x2 += 1) u2.delete(m2[x2]);
          hi(e4, S2.prev, C2.next), hi(e4, d2, S2), hi(e4, C2, b2), l2 = b2, d2 = C2, --v2, p2 = [], m2 = [];
        } else u2.delete(_2), mi(_2, l2, n2), hi(e4, _2.prev, _2.next), hi(e4, _2, d2 === null ? e4.effect.first : d2.next), hi(e4, d2, _2), d2 = _2;
        continue;
      }
      for (p2 = [], m2 = []; l2 !== null && l2 !== _2; ) (u2 ??= /* @__PURE__ */ new Set()).add(l2), m2.push(l2), l2 = di(l2.next);
      if (l2 === null) continue;
    }
    _2.f & 33554432 || p2.push(_2), d2 = _2, l2 = di(_2.next);
  }
  if (e4.outrogroups !== null) {
    for (let t3 of e4.outrogroups) t3.pending.size === 0 && (ci(e4, c(t3.done)), e4.outrogroups?.delete(t3));
    e4.outrogroups.size === 0 && (e4.outrogroups = null);
  }
  if (l2 !== null || u2 !== void 0) {
    var ee2 = [];
    if (u2 !== void 0) for (_2 of u2) _2.f & 8192 || ee2.push(_2);
    for (; l2 !== null; ) !(l2.f & 8192) && l2 !== e4.fallback && ee2.push(l2), l2 = di(l2.next);
    var te2 = ee2.length;
    if (te2 > 0) {
      var ne2 = r2 & 4 && o2 === 0 ? n2 : null;
      if (a2) {
        for (v2 = 0; v2 < te2; v2 += 1) ee2[v2].nodes?.a?.measure();
        for (v2 = 0; v2 < te2; v2 += 1) ee2[v2].nodes?.a?.fix();
      }
      si(e4, ee2, ne2);
    }
  }
  a2 && O(() => {
    if (f2 !== void 0) for (_2 of f2) _2.nodes?.a?.apply();
  });
}
function pi(e4, t2, n2, r2, i2, a2, o2, s2) {
  var c2 = o2 & 1 ? o2 & 16 ? Xt(n2) : Qt(n2, false, false) : null, l2 = o2 & 2 ? Xt(i2) : null;
  return { v: c2, i: l2, e: z(() => (a2(t2, c2 ?? n2, l2 ?? i2, s2), () => {
    e4.delete(r2);
  })) };
}
function mi(e4, t2, n2) {
  if (e4.nodes) for (var r2 = e4.nodes.start, i2 = e4.nodes.end, a2 = t2 && !(t2.f & 33554432) ? t2.nodes.start : n2; r2 !== null; ) {
    var o2 = I(r2);
    if (a2.before(r2), r2 === i2) return;
    r2 = o2;
  }
}
function hi(e4, t2, n2) {
  t2 === null ? e4.effect.first = n2 : t2.next = n2, n2 === null ? e4.effect.last = t2 : n2.prev = t2;
}
function gi(t2, n2, a2 = false, o2 = false, s2 = false, c2 = false) {
  var l2 = t2, u2 = ``;
  if (a2) {
    var d2 = t2;
    w && (l2 = E(F(d2)));
  }
  Fn(() => {
    var t3 = G;
    if (u2 === (u2 = n2() ?? ``)) {
      w && Oe();
      return;
    }
    if (a2 && !w) {
      t3.nodes = null, d2.innerHTML = u2, u2 !== `` && $(F(d2), d2.lastChild);
      return;
    }
    if (t3.nodes !== null && (Vn(t3.nodes.start, t3.nodes.end), t3.nodes = null), u2 !== ``) {
      if (w) {
        for (var c3 = T.data, f2 = Oe(), p2 = f2; f2 !== null && (f2.nodeType !== 8 || f2.data !== ``); ) p2 = f2, f2 = I(f2);
        if (f2 === null) throw we(), e;
        $(T, p2), l2 = E(f2);
        return;
      }
      var m2 = xn(o2 ? `svg` : s2 ? `math` : `template`, o2 ? r : s2 ? i : void 0);
      m2.innerHTML = u2;
      var h2 = o2 || s2 ? m2 : m2.content;
      if ($(F(h2), h2.lastChild), o2 || s2) for (; F(h2); ) l2.before(F(h2));
      else l2.before(h2);
    }
  });
}
function _i(e4, t2, n2, i2, a2, o2) {
  let s2 = w;
  w && Oe();
  var c2 = null;
  w && T.nodeType === 1 && (c2 = T, Oe());
  var l2 = w ? T : e4, u2 = new $r(l2, false);
  In(() => {
    let e5 = t2() || null;
    var o3 = a2 ? a2() : n2 || e5 === `svg` ? r : void 0;
    if (e5 === null) {
      u2.ensure(null, null);
      return;
    }
    return u2.ensure(e5, (t3) => {
      if (e5) {
        if (c2 = w ? c2 : xn(e5, o3), $(c2, c2), i2) {
          var n3 = null;
          w && Ur(e5) && c2.append(n3 = document.createComment(``));
          var r2 = w ? F(c2) : c2.appendChild(P());
          w && (r2 === null ? De(false) : E(r2)), i2(c2, r2), n3?.remove();
        }
        G.nodes.end = c2, t3.before(c2);
      }
      w && E(t3);
    }), () => {
    };
  }, ie), Dn(() => {
  }), s2 && (De(true), E(l2));
}
function vi(e4, t2) {
  var n2 = void 0, r2;
  Ln(() => {
    n2 !== (n2 = t2()) && (r2 &&= (B(r2), null), n2 && (r2 = z(() => {
      Mn(() => n2(e4));
    })));
  });
}
function yi(e4) {
  var t2, n2, r2 = ``;
  if (typeof e4 == `string` || typeof e4 == `number`) r2 += e4;
  else if (typeof e4 == `object`) {
    if (Array.isArray(e4)) {
      var i2 = e4.length;
      for (t2 = 0; t2 < i2; t2++) e4[t2] && (n2 = yi(e4[t2])) && (r2 && (r2 += ` `), r2 += n2);
    } else for (n2 in e4) e4[n2] && (r2 && (r2 += ` `), r2 += n2);
  }
  return r2;
}
function bi() {
  for (var e4, t2, n2 = 0, r2 = ``, i2 = arguments.length; n2 < i2; n2++) (e4 = arguments[n2]) && (t2 = yi(e4)) && (r2 && (r2 += ` `), r2 += t2);
  return r2;
}
function xi(e4) {
  return typeof e4 == `object` ? bi(e4) : e4 ?? ``;
}
var Si = [...` 	
\r\f \v\uFEFF`];
function Ci(e4, t2, n2) {
  var r2 = e4 == null ? `` : `` + e4;
  if (t2 && (r2 = r2 ? r2 + ` ` + t2 : t2), n2) {
    for (var i2 of Object.keys(n2)) if (n2[i2]) r2 = r2 ? r2 + ` ` + i2 : i2;
    else if (r2.length) for (var a2 = i2.length, o2 = 0; (o2 = r2.indexOf(i2, o2)) >= 0; ) {
      var s2 = o2 + a2;
      (o2 === 0 || Si.includes(r2[o2 - 1])) && (s2 === r2.length || Si.includes(r2[s2])) ? r2 = (o2 === 0 ? `` : r2.substring(0, o2)) + r2.substring(s2 + 1) : o2 = s2;
    }
  }
  return r2 === `` ? null : r2;
}
function wi(e4, t2 = false) {
  var n2 = t2 ? ` !important;` : `;`, r2 = ``;
  for (var i2 of Object.keys(e4)) {
    var a2 = e4[i2];
    a2 != null && a2 !== `` && (r2 += ` ` + i2 + `: ` + a2 + n2);
  }
  return r2;
}
function Ti(e4) {
  return e4[0] !== `-` || e4[1] !== `-` ? e4.toLowerCase() : e4;
}
function Ei(e4, t2) {
  if (t2) {
    var n2 = ``, r2, i2;
    if (Array.isArray(t2) ? (r2 = t2[0], i2 = t2[1]) : r2 = t2, e4) {
      e4 = String(e4).replaceAll(/\/\*.*?\*\//g, ``).trim();
      var a2 = false, o2 = 0, s2 = false, c2 = [];
      r2 && c2.push(...Object.keys(r2).map(Ti)), i2 && c2.push(...Object.keys(i2).map(Ti));
      var l2 = 0, u2 = -1;
      let t3 = e4.length;
      for (var d2 = 0; d2 < t3; d2++) {
        var f2 = e4[d2];
        if (s2 ? f2 === `/` && e4[d2 - 1] === `*` && (s2 = false) : a2 ? a2 === f2 && (a2 = false) : f2 === `/` && e4[d2 + 1] === `*` ? s2 = true : f2 === `"` || f2 === `'` ? a2 = f2 : f2 === `(` ? o2++ : f2 === `)` && o2--, !s2 && a2 === false && o2 === 0) {
          if (f2 === `:` && u2 === -1) u2 = d2;
          else if (f2 === `;` || d2 === t3 - 1) {
            if (u2 !== -1) {
              var p2 = Ti(e4.substring(l2, u2).trim());
              if (!c2.includes(p2)) {
                f2 !== `;` && d2++;
                var m2 = e4.substring(l2, d2).trim();
                n2 += ` ` + m2 + `;`;
              }
            }
            l2 = d2 + 1, u2 = -1;
          }
        }
      }
    }
    return r2 && (n2 += wi(r2)), i2 && (n2 += wi(i2, true)), n2 = n2.trim(), n2 === `` ? null : n2;
  }
  return e4 == null ? null : String(e4);
}
function Di(e4, t2, n2, r2, i2, a2) {
  var o2 = e4[_e];
  if (w || o2 !== n2 || o2 === void 0) {
    var s2 = Ci(n2, r2, a2);
    (!w || s2 !== e4.getAttribute(`class`)) && (s2 == null ? e4.removeAttribute(`class`) : t2 ? e4.className = s2 : e4.setAttribute(`class`, s2)), e4[_e] = n2;
  } else if (a2 && i2 !== a2) for (var c2 in a2) {
    var l2 = !!a2[c2];
    (i2 == null || l2 !== !!i2[c2]) && e4.classList.toggle(c2, l2);
  }
  return a2;
}
function Oi(e4, t2 = {}, n2, r2) {
  for (var i2 in n2) {
    var a2 = n2[i2];
    t2[i2] !== a2 && (n2[i2] == null ? e4.style.removeProperty(i2) : e4.style.setProperty(i2, a2, r2));
  }
}
function ki(e4, t2, n2, r2) {
  var i2 = e4[ve];
  if (w || i2 !== t2) {
    var a2 = Ei(t2, r2);
    (!w || a2 !== e4.getAttribute(`style`)) && (a2 == null ? e4.removeAttribute(`style`) : e4.style.cssText = a2), e4[ve] = t2;
  } else r2 && (Array.isArray(r2) ? (Oi(e4, n2?.[0], r2[0]), Oi(e4, n2?.[1], r2[1], `important`)) : Oi(e4, n2, r2));
  return r2;
}
function Ai(e4, t2) {
  t2 ? e4.hasAttribute(`selected`) || e4.setAttribute(`selected`, ``) : e4.removeAttribute(`selected`);
}
function ji(e4, t2) {
  var n2 = !(`__defaultValue` in e4);
  (n2 || e4.__defaultValue !== t2) && (e4.__defaultValue = t2, Mi(e4, !n2 || `__value` in e4));
}
function Mi(e4, t2) {
  var n2 = e4.__defaultValue, r2 = e4.multiple, i2 = r2 ? n2 ?? [] : null;
  if (!r2 || a(i2)) {
    var o2 = e4.selectedIndex, s2 = t2 && r2 ? new Set(e4.selectedOptions) : null;
    for (var c2 of e4.options) {
      var l2 = Ii(c2);
      Ai(c2, r2 ? i2.includes(l2) : ln(l2, n2));
    }
    if (t2) {
      if (s2 !== null) for (c2 of e4.options) {
        var u2 = s2.has(c2);
        c2.selected !== u2 && (c2.selected = u2);
      }
      else e4.selectedIndex !== o2 && (e4.selectedIndex = o2);
    }
  }
}
function Ni(e4, t2, n2 = false) {
  if (e4.multiple) {
    if (t2 == null) return;
    if (!a(t2)) return Te();
    for (var r2 of e4.options) r2.selected = t2.includes(Ii(r2));
    return;
  }
  for (r2 of e4.options) if (ln(Ii(r2), t2)) {
    r2.selected = true;
    return;
  }
  (!n2 || t2 !== void 0) && (e4.selectedIndex = -1);
}
function Pi(e4) {
  var t2 = new MutationObserver((t3) => {
    t3.every(Li) || (`__defaultValue` in e4 && Mi(e4, false), `__value` in e4 && Ni(e4, e4.__value));
  });
  t2.observe(e4, { childList: true, subtree: true, attributes: true, attributeFilter: [`value`] }), Dn(() => {
    t2.disconnect();
  });
}
function Fi(e4, t2, n2 = t2) {
  var r2 = /* @__PURE__ */ new WeakSet(), i2 = true;
  gt(e4, `change`, (t3) => {
    var i3 = t3 ? `[selected]` : `:checked`, a2;
    if (e4.multiple) a2 = [].map.call(e4.querySelectorAll(i3), Ii);
    else {
      var o2 = e4.querySelector(i3) ?? e4.querySelector(`option:not([disabled])`);
      a2 = o2 && Ii(o2);
    }
    n2(a2), e4.__value = a2, A !== null && r2.add(A);
  }), Mn(() => {
    var a2 = t2();
    if (e4 === document.activeElement) {
      var o2 = A;
      if (r2.has(o2)) return;
    }
    if (Ni(e4, a2, i2), i2 && a2 === void 0) {
      var s2 = e4.querySelector(`:checked`);
      s2 !== null && (a2 = Ii(s2), n2(a2));
    }
    e4.__value = a2, i2 = false;
  });
}
function Ii(e4) {
  return `__value` in e4 ? e4.__value : e4.value;
}
function Li(e4) {
  if (e4.target.closest(`selectedcontent`) !== null) return true;
  if (e4.type === `childList`) {
    var t2 = [...e4.addedNodes, ...e4.removedNodes];
    return t2.length > 0 && t2.every((e5) => e5.nodeName === `SELECTEDCONTENT`);
  }
  return false;
}
var Ri = /* @__PURE__ */ Symbol(`class`), zi = /* @__PURE__ */ Symbol(`style`), Bi = /* @__PURE__ */ Symbol(`is custom element`), Vi = /* @__PURE__ */ Symbol(`is html`), Hi = Se ? `link` : `LINK`, Ui = Se ? `input` : `INPUT`, Wi = Se ? `option` : `OPTION`, Gi = Se ? `select` : `SELECT`, Ki = Se ? `progress` : `PROGRESS`;
function qi(e4) {
  if (w) {
    var t2 = false, n2 = () => {
      if (!t2) {
        if (t2 = true, e4.hasAttribute(`value`)) {
          var n3 = e4.value;
          Xi(e4, `value`, null), e4.value = n3;
        }
        if (e4.hasAttribute(`checked`)) {
          var r2 = e4.checked;
          Xi(e4, `checked`, null), e4.checked = r2;
        }
      }
    };
    e4[be] = n2, O(n2), mt();
  }
}
function Ji(e4, t2) {
  var n2 = $i(e4);
  n2.value !== (n2.value = t2 ?? void 0) && (e4.value !== t2 || t2 === 0 && e4.nodeName === Ki) && (e4.value = t2 ?? ``);
}
function Yi(e4, t2) {
  var n2 = $i(e4);
  n2.checked !== (n2.checked = t2 ?? void 0) && (e4.checked = t2);
}
function Xi(e4, t2, n2, r2) {
  var i2 = $i(e4);
  w && (i2[t2] = e4.getAttribute(t2), t2 === `src` || t2 === `srcset` || t2 === `href` && e4.nodeName === Hi) || i2[t2] !== (i2[t2] = n2) && (t2 === `loading` && (e4[me] = n2), n2 == null ? e4.removeAttribute(t2) : typeof n2 != `string` && ta(e4).has(t2) ? e4[t2] = n2 : e4.setAttribute(t2, n2));
}
function Zi(e4, n2, r2, i2, a2 = false, o2 = false) {
  w && a2 && e4.nodeName === Ui && (`defaultValue` in r2 || `defaultChecked` in r2 || qi(e4));
  var s2 = $i(e4), c2 = s2[Bi], l2 = !s2[Vi];
  let u2 = w && c2;
  u2 && De(false);
  var d2 = n2 || {}, f2 = e4.nodeName === Wi, p2 = e4.nodeName === Gi;
  for (var m2 in n2) !(m2 in r2) && m2[0] + m2[1] !== `$$` && (r2[m2] = null);
  r2.class ? r2.class = xi(r2.class) : (i2 || r2[Ri]) && (r2.class = null), r2[zi] && (r2.style ??= null);
  var h2 = ta(e4);
  if (e4.nodeName === Ui && `type` in r2 && (`value` in r2 || `__value` in r2)) {
    var g2 = r2.type;
    (g2 !== d2.type || g2 === void 0 && e4.hasAttribute(`type`)) && (d2.type = g2, Xi(e4, `type`, g2, o2));
  }
  for (let a3 in r2) {
    let u3 = r2[a3];
    if (f2 && a3 === `value` && u3 == null) {
      e4.value = e4.__value = ``, d2[a3] = u3;
      continue;
    }
    if (a3 === `class`) {
      Di(e4, e4.namespaceURI === `http://www.w3.org/1999/xhtml`, u3, i2, n2?.[Ri], r2[Ri]), d2[a3] = u3, d2[Ri] = r2[Ri];
      continue;
    }
    if (a3 === `style`) {
      ki(e4, u3, n2?.[zi], r2[zi]), d2[a3] = u3, d2[zi] = r2[zi];
      continue;
    }
    var _2 = d2[a3];
    if (u3 !== _2 || u3 === void 0 && e4.hasAttribute(a3)) {
      d2[a3] = u3;
      var v2 = a3[0] + a3[1];
      if (v2 !== `$$`) {
        if (v2 === `on`) {
          let t2 = {}, n3 = `$$` + a3, r3 = a3.slice(2);
          var y2 = Ir(r3);
          if (Pr(r3) && (r3 = r3.slice(0, -7), t2.capture = true), !y2 && _2) {
            if (u3 != null) continue;
            e4.removeEventListener(r3, d2[n3], t2), d2[n3] = null;
          }
          if (y2) br(r3, e4, u3), xr([r3]);
          else if (u3 != null) {
            let i3 = function(e5) {
              d2[a3].call(this, e5);
            };
            d2[n3] = vr(r3, e4, i3, t2);
          }
        } else if (a3 === `style`) Xi(e4, a3, u3);
        else if (a3 === `autofocus`) dt(e4, !!u3);
        else if (!c2 && (a3 === `__value` || a3 === `value` && u3 != null)) e4.value = e4.__value = u3;
        else if (a3 === `selected` && f2) Ai(e4, u3);
        else {
          var b2 = a3;
          l2 || (b2 = zr(b2));
          var x2 = b2 === `defaultValue` || b2 === `defaultChecked`;
          if (p2 && b2 === `defaultValue`) continue;
          if (u3 == null && !c2 && !x2) {
            if (s2[a3] = null, b2 === `value` || b2 === `checked`) {
              let t2 = e4, r3 = n2 === void 0;
              if (b2 === `value`) {
                let e5 = t2.defaultValue;
                t2.removeAttribute(b2), t2.defaultValue = e5, t2.value = t2.__value = r3 ? e5 : null;
              } else {
                let e5 = t2.defaultChecked;
                t2.removeAttribute(b2), t2.defaultChecked = e5, t2.checked = r3 ? e5 : false;
              }
            } else e4.removeAttribute(a3);
          } else x2 || (c2 || typeof u3 != `string`) && h2.has(b2) ? (e4[b2] = u3, b2 in s2 && (s2[b2] = t)) : typeof u3 != `function` && Xi(e4, b2, u3, o2);
        }
      }
    }
  }
  return u2 && De(true), d2;
}
function Qi(e4, t2, n2 = [], r2 = [], i2 = [], a2, o2 = false, s2 = false) {
  _t(i2, n2, r2, (n3) => {
    var r3 = void 0, i3 = {}, c2 = e4.nodeName === Gi, l2 = false;
    if (Ln(() => {
      var u3 = t2(...n3.map(Z)), d2 = Zi(e4, r3, u3, a2, o2, s2);
      if (l2 && c2) {
        var f2 = e4;
        `defaultValue` in u3 && ji(f2, u3.defaultValue), `value` in u3 && Ni(f2, u3.value);
      }
      for (let e5 of Object.getOwnPropertySymbols(i3)) u3[e5] || B(i3[e5]);
      for (let t3 of Object.getOwnPropertySymbols(u3)) {
        var p2 = u3[t3];
        t3.description === `@attach` && (!r3 || p2 !== r3[t3]) && (i3[t3] && B(i3[t3]), i3[t3] = z(() => vi(e4, () => p2))), d2[t3] = p2;
      }
      r3 = d2;
    }), c2) {
      var u2 = e4;
      Mn(() => {
        var e5 = r3;
        `defaultValue` in e5 && ji(u2, e5.defaultValue), Ni(u2, e5.value, true), Pi(u2);
      });
    }
    l2 = true;
  });
}
function $i(e4) {
  return e4[ge] ??= { [Bi]: e4.nodeName.includes(`-`), [Vi]: e4.namespaceURI === n };
}
var ea = /* @__PURE__ */ new Map();
function ta(e4) {
  var t2 = e4.getAttribute(`is`) || e4.nodeName, n2 = ea.get(t2);
  if (n2) return n2;
  ea.set(t2, n2 = /* @__PURE__ */ new Set());
  for (var r2, i2 = e4, a2 = Element.prototype; a2 !== i2; ) {
    for (var o2 in r2 = d(i2), r2) r2[o2].set && o2 !== `innerHTML` && o2 !== `textContent` && o2 !== `innerText` && n2.add(o2);
    i2 = m(i2);
  }
  return n2;
}
function na(e4, t2, n2 = t2) {
  var r2 = /* @__PURE__ */ new WeakSet();
  gt(e4, `input`, async (i2) => {
    var a2 = i2 ? e4.defaultValue : e4.value;
    if (a2 = sa(e4) ? ca(a2) : a2, n2(a2), A !== null && r2.add(A), await dr(), a2 !== (a2 = t2())) {
      var o2 = e4.selectionStart, s2 = e4.selectionEnd, c2 = e4.value.length;
      if (e4.value = a2 ?? ``, s2 !== null) {
        var l2 = e4.value.length;
        o2 === s2 && s2 === c2 && l2 > c2 ? (e4.selectionStart = l2, e4.selectionEnd = l2) : (e4.selectionStart = o2, e4.selectionEnd = Math.min(s2, l2));
      }
    }
  }), (w && e4.defaultValue !== e4.value || Q(t2) == null && e4.value) && (n2(sa(e4) ? ca(e4.value) : e4.value), A !== null && r2.add(A)), Pn(() => {
    var n3 = t2();
    if (e4 === document.activeElement) {
      var i2 = A;
      if (r2.has(i2)) return;
    }
    sa(e4) && n3 === ca(e4.value) || (e4.type !== `date` || n3 || e4.value) && n3 !== e4.value && (e4.value = n3 ?? ``);
  });
}
var ra = /* @__PURE__ */ new Set();
function ia(e4, t2, n2, r2, i2 = r2) {
  var a2 = n2.getAttribute(`type`) === `checkbox`, o2 = e4;
  let s2 = false;
  if (t2 !== null) for (var c2 of t2) o2 = o2[c2] ??= [];
  o2.push(n2), gt(n2, `change`, () => {
    var e5 = n2.__value;
    a2 && (e5 = oa(o2, e5, n2.checked)), i2(e5);
  }, () => i2(a2 ? [] : null)), Pn(() => {
    var e5 = r2();
    if (w && n2.defaultChecked !== n2.checked) {
      s2 = true;
      return;
    }
    a2 ? (e5 ||= [], n2.checked = e5.includes(n2.__value)) : n2.checked = ln(n2.__value, e5);
  }), Dn(() => {
    var e5 = o2.indexOf(n2);
    e5 !== -1 && o2.splice(e5, 1);
  }), ra.has(o2) || (ra.add(o2), O(() => {
    o2.sort((e5, t3) => e5.compareDocumentPosition(t3) === 4 ? -1 : 1), ra.delete(o2);
  })), O(() => {
    if (s2) {
      var e5 = a2 ? oa(o2, e5, n2.checked) : o2.find((e6) => e6.checked)?.__value;
      i2(e5);
    }
  });
}
function aa(e4, t2, n2 = t2) {
  gt(e4, `change`, (t3) => {
    n2(t3 ? e4.defaultChecked : e4.checked);
  }), (w && e4.defaultChecked !== e4.checked || Q(t2) == null) && n2(e4.checked), Pn(() => {
    e4.checked = !!t2();
  });
}
function oa(e4, t2, n2) {
  for (var r2 = /* @__PURE__ */ new Set(), i2 = 0; i2 < e4.length; i2 += 1) e4[i2].checked && r2.add(e4[i2].__value);
  return n2 || r2.delete(t2), Array.from(r2);
}
function sa(e4) {
  var t2 = e4.type;
  return t2 === `number` || t2 === `range`;
}
function ca(e4) {
  return e4 === `` ? null : +e4;
}
var la = new class e3 {
  #e = /* @__PURE__ */ new WeakMap();
  #t;
  #n;
  static entries = /* @__PURE__ */ new WeakMap();
  constructor(e4) {
    this.#n = e4;
  }
  observe(e4, t2) {
    var n2 = this.#e.get(e4) || /* @__PURE__ */ new Set();
    return n2.add(t2), this.#e.set(e4, n2), this.#r().observe(e4, this.#n), () => {
      var n3 = this.#e.get(e4);
      n3.delete(t2), n3.size === 0 && (this.#e.delete(e4), this.#t.unobserve(e4));
    };
  }
  #r() {
    return this.#t ??= new ResizeObserver((t2) => {
      for (var n2 of t2) {
        e3.entries.set(n2.target, n2);
        for (var r2 of this.#e.get(n2.target) || []) r2(n2);
      }
    });
  }
}({ box: `border-box` });
function ua(e4, t2, n2) {
  var r2 = la.observe(e4, () => n2(e4[t2]));
  Mn(() => (Q(() => n2(e4[t2])), r2));
}
function da(e4, t2) {
  return e4 === t2 || e4?.[de] === t2;
}
function fa(e4 = rt(), t2, n2, r2) {
  var i2 = D.r, a2 = G;
  return Mn(() => {
    var o2, s2;
    return Pn(() => {
      o2 = s2, s2 = r2?.() || [], Q(() => {
        da(n2(...s2), e4) || (t2(e4, ...s2), o2 && da(n2(...o2), e4) && t2(null, ...o2));
      });
    }), () => {
      let r3 = a2;
      for (; r3 !== i2 && r3.parent !== null && r3.parent.f & 33554432; ) r3 = r3.parent;
      let o3 = () => {
        s2 && da(n2(...s2), e4) && t2(null, ...s2);
      }, c2 = r3.teardown;
      r3.teardown = () => {
        o3(), c2?.();
      };
    };
  }), e4;
}
function pa(e4, t2, n2) {
  if (e4 == null) return t2(void 0), n2 && n2(void 0), g;
  let r2 = Q(() => e4.subscribe(t2, n2));
  return r2.unsubscribe ? () => r2.unsubscribe() : r2;
}
var ma = [];
function ha(e4, t2 = g) {
  let n2 = null, r2 = /* @__PURE__ */ new Set();
  function i2(t3) {
    if (Pe(e4, t3) && (e4 = t3, n2)) {
      let t4 = !ma.length;
      for (let t5 of r2) t5[1](), ma.push(t5, e4);
      if (t4) {
        for (let e5 = 0; e5 < ma.length; e5 += 2) ma[e5][0](ma[e5 + 1]);
        ma.length = 0;
      }
    }
  }
  function a2(t3) {
    i2(t3(e4));
  }
  function o2(o3, s2 = g) {
    let c2 = [o3, s2];
    return r2.add(c2), r2.size === 1 && (n2 = t2(i2, a2) || g), o3(e4), () => {
      r2.delete(c2), r2.size === 0 && n2 && (n2(), n2 = null);
    };
  }
  return { set: i2, update: a2, subscribe: o2 };
}
function ga(e4) {
  let t2;
  return pa(e4, (e5) => t2 = e5)(), t2;
}
var _a = false, va = /* @__PURE__ */ Symbol(`unmounted`);
function ya(e4, t2, n2) {
  let r2 = n2[t2] ??= { store: null, source: Qt(void 0), unsubscribe: g };
  if (r2.store !== e4 && !(va in n2)) {
    if (r2.unsubscribe(), r2.store = e4 ?? null, e4 == null) r2.source.v = void 0, r2.unsubscribe = g;
    else {
      var i2 = true;
      r2.unsubscribe = pa(e4, (e5) => {
        i2 ? r2.source.v = e5 : N(r2.source, e5);
      }), i2 = false;
    }
  }
  return e4 && va in n2 ? ga(e4) : Z(r2.source);
}
function ba() {
  let e4 = {};
  function t2() {
    Dn(() => {
      for (var t3 in e4) e4[t3].unsubscribe();
      l(e4, va, { enumerable: false, value: true });
    });
  }
  return [e4, t2];
}
function xa(e4) {
  var t2 = _a;
  try {
    return _a = false, [e4(), _a];
  } finally {
    _a = t2;
  }
}
function Sa(e4, t2, n2, r2) {
  var i2 = true, a2 = !!(n2 & 8), o2 = !!(n2 & 16), s2 = r2, c2 = true, l2 = void 0, d2 = () => o2 && i2 ? (l2 ??= xt(r2), Z(l2)) : (c2 && (c2 = false, s2 = o2 ? Q(r2) : r2), s2);
  let f2;
  if (a2) {
    var p2 = de in e4 || pe in e4;
    f2 = u(e4, t2)?.set ?? (p2 && t2 in e4 ? (n3) => e4[t2] = n3 : void 0);
  }
  var m2, h2 = false;
  a2 ? [m2, h2] = xa(() => e4[t2]) : m2 = e4[t2], m2 === void 0 && r2 !== void 0 && (m2 = d2(), f2 && (i2 && Ue(t2), f2(m2)));
  var g2 = i2 ? () => {
    var n3 = e4[t2];
    return n3 === void 0 ? d2() : (c2 = true, n3);
  } : () => {
    var n3 = e4[t2];
    return n3 !== void 0 && (s2 = void 0), n3 === void 0 ? s2 : n3;
  };
  if (i2 && !(n2 & 4)) return g2;
  if (f2) {
    var _2 = e4.$$legacy;
    return (function(e5, t3) {
      return arguments.length > 0 ? ((!i2 || !t3 || _2 || h2) && f2(t3 ? g2() : e5), e5) : g2();
    });
  }
  var v2 = false, y2 = (n2 & 1 ? xt : Tt)(() => (v2 = false, g2()));
  a2 && Z(y2);
  var b2 = G;
  return (function(e5, t3) {
    if (arguments.length > 0) {
      let n3 = t3 ? Z(y2) : i2 && a2 ? sn(e5) : e5;
      return N(y2, n3), v2 = true, s2 !== void 0 && (s2 = n3), e5;
    }
    return V && v2 || b2.f & 16384 ? y2.v : Z(y2);
  });
}
export { sn as $, Yr as A, _r as B, ui as C, ni as D, ri as E, Ar as F, An as G, dr as H, jr as I, un as J, Fn as K, xr as L, Nr as M, Mr as N, ti as O, Or as P, vn as Q, br as R, gi as S, ai as T, Q as U, Z as V, tr as W, gn as X, hn as Y, _n as Z, Ni as _, fa as a, wt as at, xi as b, ia as c, tt as ct, qi as d, Ye as dt, an as et, Xi as f, Ae as ft, Pi as g, Fi as h, y as ht, ha as i, rn as it, Jr as j, ei as k, na as l, $e as lt, Ji as m, g as mt, ba as n, Xt as nt, ua as o, ft as ot, Yi as p, ke as pt, On as q, ya as r, Zt as rt, aa as s, nt as st, Sa as t, N as tt, Qi as u, Ze as ut, ki as v, oi as w, _i as x, Di as y, yr as z };
