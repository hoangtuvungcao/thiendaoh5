// Thiên Kiếp Lục — src/game/data/cosmetic.js
import { xt as e } from "./nguyenThan.js";
import { Al as t, Bl as n, El as r, Gf as i, Hl as a, Iu as o, Kf as s, Ml as c, Nu as l, Oa as u, Xl as d, Yf as f, gp as p, jl as m, nl as h, ql as g, ru as _, vl as v, zl as y } from "./maps.js";
function b(e2, t2) {
  let n2 = l[t2];
  if (!n2 || n2.gender !== e2.appearance.gender) return false;
  let r2 = n2.unlock;
  switch (r2.by) {
    case `free`:
      return true;
    case `realm`:
      return e2.realm >= r2.at;
    case `title`:
      return !!e2.titles?.own.includes(r2.id);
    default:
      return !!e2.avatar?.own.includes(t2);
  }
}
var x = (t2) => e(o.filter((e2) => e2.mods && b(t2, e2.id)).map((e2) => e2.mods)), S = (e2) => e2.avatar?.on && b(e2, e2.avatar.on) ? e2.avatar.on : void 0, C = 0.4, w = `thaiVanCam`, T = (e2, t2) => t2 * (e2.slot === `outfit` ? 3 : 2), E = (e2, t2) => e2.cos?.star?.[t2] ?? 0, D = (e2, t2 = 1) => Object.fromEntries(Object.entries(g({ slot: e2.slot, tier: e2.tier })).map(([e3, n2]) => [e3, +(n2 * C * t2).toFixed(5)])), O = (t2, n2) => n2 > 0 ? e([g(t2), D(t2, n2)]) : g(t2);
function k(e2) {
  let t2 = r[e2];
  if (t2) return t2;
  let n2 = p[e2], a2 = l[e2], o2 = i[e2];
  return n2 ? { id: e2, slot: `outfit`, tier: n2.tier } : a2 ? { id: e2, slot: `frame`, tier: a2.tier } : o2?.cosTier ? { id: e2, slot: `outfit`, tier: o2.cosTier } : void 0;
}
var A = (e2, t2) => r[t2] ? I(e2, t2) : p[t2] ? P(e2, t2) : l[t2] ? b(e2, t2) : !!e2.sword?.owned.includes(t2), j = (e2) => r[e2] ? g(r[e2]) : p[e2] ? F(e2) : (l[e2] ?? i[e2])?.mods ?? {}, M = (e2, t2) => {
  let n2 = k(t2);
  return !!n2 && A(e2, t2) && Object.keys(j(t2)).length > 0 && Object.keys(D(n2)).length > 0;
}, N = { 2: { maxHpPct: 3e-3, dmgPct: 2e-3 }, 3: { maxHpPct: 4e-3, dmgPct: 3e-3 }, 4: { maxHpPct: 55e-4, dmgPct: 45e-4 }, 5: { maxHpPct: 65e-4, dmgPct: 55e-4 } }, P = (e2, t2) => !!p[t2] && !!e2.pets?.skins?.includes(t2);
function F(t2, n2 = 0) {
  let r2 = p[t2], i2 = r2 && r2.src !== `boss` && r2.src !== `acc` ? N[r2.tier] : void 0;
  return i2 ? n2 > 0 ? e([i2, D(k(t2), n2)]) : i2 : {};
}
function I(e2, t2) {
  let n2 = r[t2];
  if (!n2 || n2.gender && n2.gender !== e2.appearance.gender) return false;
  let i2 = n2.src;
  switch (i2.by) {
    case `free`:
      return true;
    case `realm`:
      return e2.realm >= i2.at;
    case `title`:
      return !!e2.titles?.own.includes(i2.id);
    default:
      return !!e2.cos?.own.includes(t2);
  }
}
function L(e2) {
  let t2 = e2.cos;
  if (!t2) return false;
  let n2 = false, i2 = (e3) => t2.own.includes(e3), o2 = (e3) => t2.star?.[e3] ?? 0;
  for (let s2 of a) {
    let [a2, c2] = r[s2[0]]?.gender === e2.appearance.gender ? s2 : [s2[1], s2[0]];
    if (i2(c2)) {
      if (!i2(a2) || o2(c2) > o2(a2)) {
        let e3 = i2(a2), r2 = t2.star ??= {}, o3 = r2[a2], s3 = r2[c2];
        t2.own = t2.own.filter((e4) => e4 !== a2 && e4 !== c2).concat(e3 ? [a2, c2] : [a2]), s3 ? r2[a2] = s3 : delete r2[a2], o3 ? r2[c2] = o3 : delete r2[c2], n2 = true;
      }
      t2.on.outfit === c2 && (t2.on.outfit = a2, n2 = true);
    }
  }
  return n2;
}
var R = (e2, t2) => {
  let n2 = e2.cos?.on[t2];
  return n2 && r[n2]?.slot === t2 && I(e2, n2) ? n2 : void 0;
};
function z(e2) {
  let t2 = e2?.cos?.on;
  t2 && typeof t2 == `object` && delete t2.head;
}
function B(e2) {
  let n2 = 0;
  for (let t2 of o) b(e2, t2.id) && (n2 += c[t2.tier] ?? 0);
  for (let r2 of t) !r2.fest && I(e2, r2.id) && (n2 += c[r2.tier] ?? 0);
  for (let t2 of new Set(e2.pets?.skins)) n2 += c[p[t2]?.tier ?? 1] ?? 0;
  for (let t2 of new Set(e2.sword?.owned)) {
    let e3 = i[t2];
    e3 && !e3.fest && (n2 += c[e3.cosTier ?? 1] ?? 0);
  }
  return n2;
}
var V = (e2, t2) => !!y[t2] && _(t2).every((t3) => I(e2, t3.id)), H = (e2) => Object.keys(y).filter((t2) => V(e2, t2)).length, U = (e2) => n.filter((t2) => e2 >= t2.at).map((e3) => e3.mods), W = (e2, t2, n2) => n2 || !e2.fest || new Date(t2 + u()).toISOString().slice(0, 7) >= e2.fest, G = (e2) => K.has(e2), K = /* @__PURE__ */ new Set([...t.filter((e2) => e2.fest).map((e2) => d(e2.id)), ...s.filter((e2) => e2.fest).map((e2) => f(e2.id)), ...h.map(v)]);
function q(n2) {
  let r2 = `${n2.realm}|${n2.appearance.gender}|${n2.titles?.own.join() ?? ``}|${n2.avatar?.own.join() ?? ``}|${n2.cos?.own.join() ?? ``}|${n2.pets?.skins?.join() ?? ``}|${n2.sword?.owned.join() ?? ``}|${n2.cos?.star ? JSON.stringify(n2.cos.star) : ``}`, a2 = J.get(n2);
  if (a2?.sig === r2) return a2.mods;
  let o2 = B(n2), s2 = e([...t.filter((e2) => I(n2, e2.id)).map((e2) => O(e2, E(n2, e2.id))), ...[...new Set(n2.pets?.skins)].map((e2) => F(e2, E(n2, e2))), ...Object.entries(n2.cos?.star ?? {}).filter(([e2, t2]) => t2 > 0 && (l[e2] || i[e2]) && M(n2, e2)).map(([e2, t2]) => D(k(e2), t2)), ...m.filter((e2) => o2 >= e2.at).map((e2) => e2.mods), ...U(H(n2))]);
  return J.set(n2, { sig: r2, mods: s2 }), s2;
}
var J = /* @__PURE__ */ new WeakMap(), Y = (e2, t2) => !t2.gender || t2.gender === e2.appearance.gender, X = (e2) => ({ avatar: S(e2) ?? ``, frame: R(e2, `frame`) ?? ``, outfit: R(e2, `outfit`) ?? `` }), Z = (e2) => ({ outfit: R(e2, `outfit`) ?? ``, bg: R(e2, `bg`) ?? ``, back: R(e2, `back`) ?? ``, spirit: R(e2, `spirit`) ?? `` });
export { F as C, S as D, x as E, b as O, Z as S, k as T, X as _, Y as a, V as b, O as c, B as d, W as f, z as g, D as h, M as i, R as l, T as m, N as n, L as o, E as p, w as r, q as s, C as t, I as u, G as v, P as w, U as x, H as y };
