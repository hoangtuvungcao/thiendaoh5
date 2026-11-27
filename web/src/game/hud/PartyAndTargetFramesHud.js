// Thiên Kiếp Lục — src/game/hud/PartyAndTargetFramesHud.js
import { V as e, it as t, rt as n, tt as r } from "../core/client.js";
import { s as i, u as a } from "../core/toastNoticeStore.js";
import { El as o, Iu as s, _n as c } from "../data/maps.js";
import { D as l, O as u, l as d } from "../data/cosmetic.js";
import { D as f } from "../data/kyDuyen.js";
import { _ as p } from "../core/i18nTranslator.js";
import { a as m, l as h, r as g, s as _ } from "../core/gameSessionStore.js";
import { a as v } from "../core/phaserSceneBridge.js";
import { a as y, r as b } from "../core/store.js";
import { t as x } from "../core/indexClient.js";
var S = 600, C = 5e3, w = class {
  #e = n(false);
  get on() {
    return e(this.#e);
  }
  set on(e2) {
    r(this.#e, e2, true);
  }
  #t = n(void 0);
  get key() {
    return e(this.#t);
  }
  set key(e2) {
    r(this.#t, e2, true);
  }
  #n = 0;
  at(e2) {
    return this.on && this.key === e2;
  }
  run(e2, { until: t2, ms: n2 = C, key: r2, then: o2 } = {}) {
    if (this.on) return false;
    this.on = true, this.key = r2;
    let s2 = performance.now(), c2 = i.errors;
    try {
      e2();
    } catch (e3) {
      throw this.done(), e3;
    }
    return clearInterval(this.#n), this.#n = window.setInterval(() => {
      let e3 = performance.now() - s2;
      if (!(e3 < S)) {
        if (i.errors !== c2) return this.done(), o2?.(false);
        if (!t2 || t2()) return this.done(), o2?.(true);
        e3 > n2 && (this.done(), a(p(`ui.kit.noReply`), `error`), o2?.(false));
      }
    }, 100), true;
  }
  done() {
    clearInterval(this.#n), this.on = false;
  }
};
function T(e2, t2, n2) {
  let r2 = t2 === `all` ? e2.layer : f(e2, t2), i2 = r2 ? o[r2] : void 0, a2 = o[e2.layer];
  return { sect: n2.sect, gender: n2.gender, realm: n2.realm, layer: n2.layer, outfit: t2 === `layer` && i2?.slot === `outfit` ? i2.id : e2.outfit, back: (t2 === `all` ? a2 : i2)?.slot === `back` ? t2 === `all` ? e2.layer : r2 : void 0, spirit: t2 === `all` ? e2.prem?.spirit ?? (a2?.slot === `spirit` ? e2.layer : void 0) : i2?.slot === `spirit` ? i2.id : void 0 };
}
function E(e2) {
  let t2 = e2.realm === void 0 && e2.level !== void 0 ? c(e2.level) : void 0, n2 = e2.gender ?? e2.appearance?.gender;
  return { sect: e2.sect, gender: n2 === `nam` || n2 === `nu` ? n2 : void 0, realm: t2?.realm ?? e2.realm ?? 0, layer: t2?.layer ?? (Number(e2.layer) || 1), ...e2.outfit ? { outfit: e2.outfit } : {}, ...e2.back ? { back: e2.back } : {}, ...e2.spirit ? { spirit: e2.spirit } : {}, ...((e3) => {
    let t3 = typeof e3 == `number` ? e3 : e3?.worn?.q ?? e3?.list?.find((t4) => t4.uid === e3.on)?.q ?? 0;
    return t3 ? { ml: t3 } : {};
  })(e2.ml) };
}
var D = () => {
  let e2 = m();
  return e2 ? l(e2) : void 0;
}, O = (e2) => {
  let t2 = m();
  return t2 ? d(t2, e2) : void 0;
}, k = () => E({ sect: g.sect, gender: g.appearance?.gender, realm: g.realm, layer: g.layer, ml: g.ml, outfit: O(`outfit`), back: O(`back`), spirit: O(`spirit`) }), A = () => s.filter((e2) => e2.gender === g.appearance?.gender), j = { name: ``, ids: [] }, M = n(0);
_(() => {
  j = { name: ``, ids: [] };
});
var N = (e2) => `tkl_avaSeen:${e2}`;
function P() {
  if (!g.name || j.name === g.name) return;
  let e2 = b(N(g.name), null);
  j = { name: g.name, ids: Array.isArray(e2) ? e2 : [] };
}
function F(e2, t2) {
  y(N(e2), t2);
}
function I() {
  let t2 = m();
  return t2 ? (e(M), P(), A().filter((e2) => e2.unlock.by !== `free` && u(t2, e2.id) && !j.ids.includes(e2.id)).map((e2) => e2.id)) : [];
}
function L(e2) {
  g.name && e2.length && (P(), j = { name: g.name, ids: [.../* @__PURE__ */ new Set([...j.ids, ...e2])] }, F(g.name, j.ids), t(M));
}
var R = new x(), z = new x(), B = new x(), V = h(() => ({ by: {} }));
_(() => {
  R.clear(), z.clear(), B.clear();
});
function H(e2, t2 = 0) {
  if (!e2 || typeof e2 != `object` || t2 > 4) return;
  if (Array.isArray(e2)) {
    for (let n3 of e2) H(n3, t2 + 1);
    return;
  }
  let n2 = e2;
  typeof n2.name == `string` && (typeof n2.avatar == `string` && R.get(n2.name) !== n2.avatar && R.set(n2.name, n2.avatar), typeof n2.frame == `string` && z.get(n2.name) !== n2.frame && z.set(n2.name, n2.frame), typeof n2.outfit == `string` && B.get(n2.name) !== n2.outfit && B.set(n2.name, n2.outfit));
  for (let e3 in n2) {
    let r2 = n2[e3];
    r2 && typeof r2 == `object` && H(r2, t2 + 1);
  }
}
var U = (e2, t2, n2) => {
  let r2 = v.looks.find((t3) => t3.name === e2);
  return (r2 ? r2[t2] : n2.get(e2)) || void 0;
};
function W(e2) {
  if (e2) return e2 === g.name ? D() : U(e2, `avatar`, R);
}
function G(e2) {
  if (e2) return e2 === g.name ? O(`frame`) : U(e2, `frame`, z);
}
function K(e2) {
  if (e2) return e2 === g.name ? O(`outfit`) : U(e2, `outfit`, B);
}
var q = (e2) => e2 ? Object.keys(V.by).filter((t2) => V.by[t2] === e2) : [];
export { H as a, L as c, O as d, k as f, w as h, G as i, D as l, E as m, q as n, K as o, T as p, W as r, I as s, V as t, A as u };
