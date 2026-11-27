// Thiên Kiếp Lục — src/game/core/indexClient.js
import { $ as e, V as t, W as n, et as r, nt as i, rt as a, tt as o } from "./client.js";
import { u as s } from "./gameSessionStore.js";
var c = e({ now: Date.now(), sec: Math.floor(Date.now() / 1e3) * 1e3 }), l = null;
function u() {
  l ||= setInterval(() => {
    c.now = s(), c.sec = Math.floor(c.now / 1e3) * 1e3;
  }, 50);
}
function d() {
  l && clearInterval(l), l = null;
}
var f = [`forEach`, `isDisjointFrom`, `isSubsetOf`, `isSupersetOf`], p = [`difference`, `intersection`, `symmetricDifference`, `union`], m = false, h = class e2 extends Set {
  #e = /* @__PURE__ */ new Map();
  #t = a(0);
  #n = a(0);
  #r = n || -1;
  constructor(e3) {
    if (super(), e3) {
      for (var t2 of e3) super.add(t2);
      this.#n.v = super.size;
    }
    m || this.#a();
  }
  #i(e3) {
    return n === this.#r ? a(e3) : i(e3);
  }
  #a() {
    m = true;
    var n2 = e2.prototype, r2 = Set.prototype;
    for (let e3 of f) n2[e3] = function(...n3) {
      return t(this.#t), r2[e3].apply(this, n3);
    };
    for (let i2 of p) n2[i2] = function(...n3) {
      t(this.#t);
      var a2 = r2[i2].apply(this, n3);
      return new e2(a2);
    };
  }
  has(e3) {
    var n2 = super.has(e3), r2 = this.#e, i2 = r2.get(e3);
    if (i2 === void 0) {
      if (!n2) return t(this.#t), false;
      i2 = this.#i(true), r2.set(e3, i2);
    }
    return t(i2), n2;
  }
  add(e3) {
    return super.has(e3) || (super.add(e3), o(this.#n, super.size), r(this.#t)), this;
  }
  delete(e3) {
    var t2 = super.delete(e3), n2 = this.#e, i2 = n2.get(e3);
    return i2 !== void 0 && (n2.delete(e3), o(i2, false)), t2 && (o(this.#n, super.size), r(this.#t)), t2;
  }
  clear() {
    if (super.size !== 0) {
      super.clear();
      var e3 = this.#e;
      for (var t2 of e3.values()) o(t2, false);
      e3.clear(), o(this.#n, 0), r(this.#t);
    }
  }
  keys() {
    return this.values();
  }
  values() {
    return t(this.#t), super.values();
  }
  entries() {
    return t(this.#t), super.entries();
  }
  [Symbol.iterator]() {
    return this.keys();
  }
  get size() {
    return t(this.#n);
  }
}, g = class extends Map {
  #e = /* @__PURE__ */ new Map();
  #t = a(0);
  #n = a(0);
  #r = n || -1;
  constructor(e3) {
    if (super(), e3) {
      for (var [t2, n2] of e3) super.set(t2, n2);
      this.#n.v = super.size;
    }
  }
  #i(e3) {
    return n === this.#r ? a(e3) : i(e3);
  }
  has(e3) {
    var n2 = this.#e, r2 = n2.get(e3);
    if (r2 === void 0) {
      if (super.has(e3)) r2 = this.#i(0), n2.set(e3, r2);
      else return t(this.#t), false;
    }
    return t(r2), true;
  }
  forEach(e3, t2) {
    this.#a(), super.forEach(e3, t2);
  }
  get(e3) {
    var n2 = this.#e, r2 = n2.get(e3);
    if (r2 === void 0) {
      if (super.has(e3)) r2 = this.#i(0), n2.set(e3, r2);
      else {
        t(this.#t);
        return;
      }
    }
    return t(r2), super.get(e3);
  }
  getOrInsert(e3, t2) {
    return super.has(e3) || this.set(e3, t2), this.get(e3);
  }
  getOrInsertComputed(e3, t2) {
    return super.has(e3) || this.set(e3, t2(e3)), this.get(e3);
  }
  set(e3, t2) {
    var n2 = this.#e, i2 = n2.get(e3), a2 = super.get(e3), s2 = super.set(e3, t2), c2 = this.#t;
    if (i2 === void 0) i2 = this.#i(0), n2.set(e3, i2), o(this.#n, super.size), r(c2);
    else if (a2 !== t2) {
      r(i2);
      var l2 = c2.reactions === null ? null : new Set(c2.reactions);
      (l2 === null || !i2.reactions?.every((e4) => l2.has(e4))) && r(c2);
    }
    return s2;
  }
  delete(e3) {
    var t2 = this.#e, n2 = t2.get(e3), i2 = super.delete(e3);
    return n2 !== void 0 && (t2.delete(e3), o(n2, -1)), i2 && (o(this.#n, super.size), r(this.#t)), i2;
  }
  clear() {
    if (super.size !== 0) {
      super.clear();
      var e3 = this.#e;
      o(this.#n, 0);
      for (var t2 of e3.values()) o(t2, -1);
      r(this.#t), e3.clear();
    }
  }
  #a() {
    t(this.#t);
    var e3 = this.#e;
    if (this.#n.v !== e3.size) {
      for (var n2 of super.keys()) if (!e3.has(n2)) {
        var r2 = this.#i(0);
        e3.set(n2, r2);
      }
    }
    for ([, r2] of this.#e) t(r2);
  }
  keys() {
    return t(this.#t), super.keys();
  }
  values() {
    return this.#a(), super.values();
  }
  entries() {
    return this.#a(), super.entries();
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  get size() {
    return t(this.#n), super.size;
  }
};
export { c as a, d as i, h as n, u as r, g as t };
