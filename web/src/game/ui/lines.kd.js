// Thiên Kiếp Lục — src/game/ui/lines.kd.js
import { m as e, t } from "../data/maps.kd.js";
var n = { peace: `Hòa bình`, justice: `Thiện ác`, party: `Tổ đội`, guild: `Tông môn`, vuc: `Tinh Vực` }, r = Object.keys(n), i = 0.1, a = 0.65, o = 15e3, s = 0.3, c = 0.5, l = 8e3, u = 3e4, d = 6e4, f = 0.4, p = (e2) => s * (1 - 0.75 * Math.min(1, Math.max(0, e2 - u) / d)), m = 3e4, h = 3e4, g = 6e4, _ = 1e4, v = 18e5, y = { peace: 0, pk: 3, red: 6 }, b = (e2, t2, n2) => e2 >= 1 ? 2 : +(t2 > n2), x = (e2) => e2.pk ?? { mode: `peace`, karma: 0, left: 18e5 }, S = (e2) => typeof e2 == `string` && Object.hasOwn(n, e2);
function C(e2, t2, n2) {
  if (e2.name === t2.name || e2.level < 9 || t2.level < 9 || e2.party && e2.party === t2.party || e2.partner && e2.partner === t2.name) return false;
  if (n2.defend || n2.war) return true;
  if (n2.vuc) return !e2.guild || e2.guild !== t2.guild;
  switch (e2.mode) {
    case `peace`:
      return false;
    case `justice`:
      return t2.color > 0;
    case `party`:
      return true;
    case `guild`:
      return !e2.guild || e2.guild !== t2.guild;
    case `vuc`:
      return false;
  }
}
var w = (e2, t2) => e2.color === 0 && !t2.defend && !t2.war && !t2.vuc, T = 18e5, E = 6e4, D = 6e4, O = 3e5, k = (e2) => !!e2 && !e2.vault && !e2.instanced && !e2.war && !e2.duel && !e2.contest && e2.hoangLang === void 0, A = (t2) => k(t2) && !t2.safe && !t2.hidden && !t2.sect && t2.spawns.length > 0 && t2.spawns.every((t3) => (e[t3.monster]?.level ?? 0) >= 9), j = (t2) => Math.max(0, ...t2.spawns.map((t3) => e[t3.monster]?.level ?? 0)), M = (e2, t2) => A(e2) && t2 >= 9 && t2 >= (e2.minLevel ?? 0) && t2 <= j(e2) + 8, N = /* @__PURE__ */ new Map(), P = { min: 5, max: 14, per: 8 };
function F(e2) {
  P.min = e2?.min ?? 5, P.max = e2?.max ?? 14, P.per = e2?.per ?? 8, P.maps = e2?.maps && Object.keys(e2.maps).length ? { ...e2.maps } : void 0, N.clear();
}
function I(n2) {
  let r2 = t[n2];
  if (!k(r2)) return 0;
  let i2 = N.get(n2);
  if (i2 === void 0) {
    let t2 = r2.spawns.reduce((t3, n3) => {
      let r3 = e[n3.monster];
      return r3 && !r3.boss && !r3.elite ? t3 + n3.count : t3;
    }, 0);
    i2 = t2 ? Math.min(P.max, Math.max(P.min, Math.round(t2 / P.per))) : 120, N.set(n2, i2);
  }
  return i2;
}
function L(e2) {
  let t2 = I(e2);
  return t2 && P.maps?.[e2] ? Math.min(120, P.maps[e2]) : t2;
}
var R = (n2) => !!t[n2]?.spawns.some((t2) => e[t2.monster]?.boss), z = (n2) => !!t[n2]?.spawns.some((t2) => e[t2.monster]?.worldBoss), B = (e2) => e2.n >= e2.cap ? `full` : e2.n >= e2.cap * 0.85 ? `crowd` : e2.n >= e2.cap * 0.5 ? `busy` : `calm`, V = `line:`, H = (e2) => `${V}${e2}`, U = (e2) => {
  let t2 = e2.indexOf(V);
  if (t2 < 0) return null;
  let n2 = Number.parseInt(e2.slice(t2 + 5), 10);
  return Number.isInteger(n2) && n2 >= 0 ? n2 : null;
};
export { r as A, x as B, d as C, c as D, v as E, S as F, C as I, b as L, l as M, _ as N, a as O, m as P, p as R, u as S, f as T, F as _, D as a, h as b, L as c, H as d, k as f, U as g, j as h, E as i, g as j, n as k, I as l, z as m, T as n, M as o, R as p, O as r, A as s, V as t, B as u, i as v, s as w, o as x, y, w as z };
