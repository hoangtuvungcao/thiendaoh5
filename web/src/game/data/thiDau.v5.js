// Thiên Kiếp Lục — src/game/data/thiDau.v5.js
import { wt as e } from "./nguyenThan.js";
import { Ea as t, La as n, ha as r, ma as i } from "./worldMapsAndMonstersCatalog.js";
var a = [n(3, `18:50`, 30), n(0, `18:50`, 30)], o = (e2, n2 = a) => t(e2, n2), s = 2 / 7, c = (e2, t2 = r() ?? null) => t2 === null || i(e2, t2) >= 7, l = 18, u = [[`qual`, 16], [`rest`, 2], [`qf`, 3], [`sf`, 3], [`final`, 3], [`honor`, 3]], d = u.reduce((e2, [, t2]) => e2 + t2, 0);
function f(e2, t2) {
  let n2 = (e2.endsAt - e2.startsAt) / d, r2 = e2.startsAt;
  for (let [e3, i2] of u) {
    let a2 = r2 + i2 * n2;
    if (t2 < a2) return { stage: e3, startsAt: r2, endsAt: a2 };
    r2 = a2;
  }
  return { stage: `honor`, startsAt: r2, endsAt: e2.endsAt };
}
var p = 5e3, m = 12e4, h = (e2) => Math.max(2e4, Math.min(m, e2 - p - 5e3)), g = (e2) => p + e2 + 3e3, _ = { win: 3, lose: 1, bye: 2 }, v = 2e4, y = 0.02, b = (e2) => Math.max(0, e2.fought + e2.bye - (e2.win + e2.lose - e2.fought)), x = `dienVoTruong`, S = [{ x: 36, y: 26, r: 6 }, { x: 13, y: 11, r: 5 }, { x: 59, y: 11, r: 5 }, { x: 13, y: 41, r: 5 }, { x: 59, y: 41, r: 5 }, { x: 11, y: 26, r: 5 }, { x: 61, y: 26, r: 5 }, { x: 36, y: 8, r: 5 }], C = { qf: [1, 2, 3, 4], sf: [5, 6], final: [0] }, w = (e2) => {
  let t2 = S[e2], n2 = t2.r * 0.6;
  return [[t2.x - n2, t2.y], [t2.x + n2, t2.y]];
}, T = [{ name: `Kim Đan – Nguyên Anh`, lo: 2, hi: 3 }, { name: `Hóa Thần – Luyện Hư`, lo: 4, hi: 5 }, { name: `Hợp Thể – Đại Thừa`, lo: 6, hi: 7 }, { name: `Độ Kiếp trở lên`, lo: 8, hi: 99 }], E = (e2) => {
  let t2 = Math.floor(e2 / 9), n2 = T.findIndex((e3) => t2 <= e3.hi);
  return n2 < 0 ? T.length - 1 : n2;
}, D = (e2, t2, n2) => `${e2}.${t2}.${n2}`;
function O(t2, n2, r2, i2 = 16, a2 = true) {
  let o2 = t2.filter((e2) => !e2.closed && e2.n < i2), s2 = (e2) => e2.filter((e3) => e3.band === r2).sort((e3, t3) => t3.n - e3.n)[0] ?? e2.filter((e3) => Math.abs(e3.band - r2) === 1).sort((e3, t3) => Math.abs(e3.band - r2) - Math.abs(t3.band - r2) || t3.n - e3.n)[0], c2 = s2(o2.filter((e2) => e2.sects.includes(n2)));
  if (c2 || !a2) return c2?.id ?? null;
  let l2 = e[n2].faction;
  return s2(o2.filter((t3) => t3.sects.length === 1 && t3.n < 4 && e[t3.sects[0]].faction === l2))?.id ?? null;
}
function k(e2, t2) {
  let n2 = { champ: 0, runner: 1, semi: 2, top8: 3, none: 9 }, r2 = /* @__PURE__ */ new Map();
  for (let i2 of e2) {
    if (t2(i2.aid) === `none`) continue;
    let e3 = r2.get(i2.sect);
    (!e3 || n2[t2(i2.aid)] < n2[t2(e3.aid)]) && r2.set(i2.sect, i2);
  }
  return [...r2.values()];
}
function A(e2, t2 = Math.random) {
  let n2 = [...e2].sort((e3, t3) => e3.since - t3.since), r2 = [];
  for (; n2.length >= 2; ) {
    let e3 = n2.shift(), i2 = new Set(e3.met.slice(-2)), a2 = (n3) => Math.abs(n3.pts - e3.pts) + t2() * 0.5, o2 = n2.filter((t3) => !i2.has(t3.aid) && !t3.met.slice(-2).includes(e3.aid)), s2 = (o2.length ? o2 : n2).reduce((e4, t3) => a2(t3) < a2(e4) ? t3 : e4);
    n2.splice(n2.indexOf(s2), 1), r2.push([e3.aid, s2.aid]);
  }
  return r2;
}
var j = (e2, t2) => t2.pts - e2.pts || t2.win - e2.win || t2.hp - e2.hp || e2.at - t2.at, M = (e2) => e2 >= 8 ? 8 : e2 >= 3 ? 4 : e2 >= 1 ? 2 : 0;
function N(e2) {
  return e2 === 8 ? [[0, 7], [3, 4], [1, 6], [2, 5]] : e2 === 4 ? [[0, 3], [1, 2]] : e2 === 2 ? [[0, 1]] : [];
}
var P = (e2) => [`qf`, `sf`, `final`].slice(e2 >= 8 ? 0 : e2 >= 4 ? 1 : e2 >= 2 ? 2 : 3), F = (e2, t2) => P(e2)[t2], I = (e2, t2) => P(e2).indexOf(t2);
function L(e2, t2 = e2.length) {
  if (!e2.length) return [];
  let n2 = [N(t2).map(([t3, n3]) => ({ a: e2[t3] ?? 0, b: e2[n3] ?? 0, win: -1 }))];
  for (let e3 = n2[0].length / 2; e3 >= 1; e3 /= 2) n2.push(Array.from({ length: e3 }, () => ({ a: 0, b: 0, win: -1 })));
  return n2[0].forEach((e3, t3) => {
    e3.b || (n2 = R(n2, 0, t3, 0));
  }), n2;
}
function R(e2, t2, n2, r2) {
  let i2 = e2.map((e3) => e3.map((e4) => ({ ...e4 }))), a2 = i2[t2][n2];
  a2.win = r2;
  let o2 = i2[t2 + 1]?.[n2 >> 1];
  return o2 && (n2 % 2 == 0 ? o2.a = r2 ? a2.b : a2.a : o2.b = r2 ? a2.b : a2.a), i2;
}
var z = (e2, t2) => e2.some((e3) => e3.some((e4) => e4.win >= 0 && !!e4.a && !!e4.b && (e4.win ? e4.b : e4.a) === t2));
function B(e2, t2) {
  if (!e2.length || !e2[0].some((e3) => e3.a === t2 || e3.b === t2)) return `none`;
  let n2 = e2[e2.length - 1][0];
  return n2.win >= 0 && (n2.win ? n2.b : n2.a) === t2 ? `champ` : n2.a === t2 || n2.b === t2 ? `runner` : e2.length === 3 && e2[1].some((e3) => e3.a === t2 || e3.b === t2) ? `semi` : e2.length === 3 ? `top8` : `semi`;
}
var V = (e2) => {
  let t2 = e2[e2.length - 1]?.[0];
  return t2 && t2.win >= 0 ? t2.win ? t2.b : t2.a : 0;
}, H = { join: 30, upper: 10, top8: 15, semi: 5, runner: 10, champ: 20 }, U = (e2) => b(e2) >= 3;
function W(e2) {
  if (!U(e2)) return 0;
  let t2 = H;
  return t2.join + (e2.place <= Math.ceil(e2.total / 2) ? t2.upper : 0) + (e2.finish === `none` ? 0 : t2.top8) + (e2.finish === `semi` ? t2.semi : 0) + (e2.finish === `runner` ? t2.runner : 0) + (e2.finish === `champ` ? t2.champ : 0);
}
var G = { none: 650, top8: 750, semi: 800, runner: 850, champ: 900 }, K = { win: 3, lose: 1 }, q = (e2, t2, n2) => n2 ? `${t2 === `nu` ? `dst` : `dsh`}_${e2}` : `thuTichDeTu`;
function J(e2, t2 = a) {
  let n2 = o(e2, t2), r2 = n2.phase === `live` ? o(n2.endsAt, t2) : n2;
  return f(r2, r2.endsAt - 1).startsAt;
}
export { I as A, J as B, L as C, F as D, w as E, g as F, c as H, W as I, D as L, o as M, h as N, k as O, U as P, f as R, B as S, O as T, b as V, R as _, G as a, V as b, l as c, _ as d, p as f, K as g, u as h, C as i, E as j, N as k, H as l, a as m, v as n, x as o, S as p, m as r, y as s, T as t, s as u, z as v, A as w, M as x, j as y, q as z };
