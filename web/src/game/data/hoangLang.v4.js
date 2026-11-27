// Thiên Kiếp Lục — src/game/data/hoangLang.v4.js
import { Wt as e } from "./nguyenThan.js";
import { Ca as t, Ea as n, Ta as r, _a as i, ha as a, pa as o } from "./maps.v4.js";
import { _n as s } from "../core/preloadHelper.v4.js";
var c = [2, 5, 6].map((e2) => n(e2, `18:50`, 20)), l = (e2, t2 = c) => a(e2, t2), u = (e2) => new Date(e2.startsAt + i()).getUTCDay(), d = 3e4, f = (e2, t2, n2 = d) => Math.max(0, (e2.crossAt ?? 0) + n2 - t2), p = 9e4, m = 1e4;
function h(e2, t2) {
  let n2 = Object.entries(e2).sort((e3, t3) => e3[1] - t3[1] || e3[0].localeCompare(t3[0])), r2 = {}, i2 = Math.max(0, t2);
  n2.forEach(([e3, t3], a2) => {
    let o2 = Math.min(t3, Math.floor(i2 / (n2.length - a2)));
    r2[e3] = o2, i2 -= o2;
  });
  for (let [e3, t3] of [...n2].reverse()) {
    let n3 = Math.min(t3 - r2[e3], i2);
    r2[e3] += n3, i2 -= n3;
  }
  return r2;
}
var g = 0.75, ee = (e2, t2) => e2 > 0 && t2 > e2 ? Math.min(2, (t2 / e2) ** g) : 1, _ = [1, 0.5, 0.25], v = 18e5;
function y(e2, n2 = c) {
  let r2 = s(e2), i2 = n2.flatMap((e3) => t(e3, r2, r2 + 6048e5).map((t2) => t2 + e3.durationMs));
  return i2.length ? Math.max(...i2) : 1 / 0;
}
var b = (e2) => Date.parse(`${e2.slice(1)}T00:00:00Z`) - i(), x = (e2) => y(b(e2) + 6048e5) + v + 36e5, S = (e2) => new Date(e2 + i()).toISOString().slice(11, 16), C = (e2) => e2 === `main` ? `S1` : e2.toUpperCase(), w = (e2, t2) => `[${C(e2)}] ${t2}`;
function T(e2, t2) {
  let n2 = { chinh: 0, ta: 0 }, r2 = { chinh: 0, ta: 0 }, i2 = 0;
  for (let [a3, o3] of t2) {
    let t3 = (t4) => e2.filter((e3) => e3.room === a3 && e3.side === t4 && e3.elig).length;
    t3(`chinh`) < 3 || t3(`ta`) < 3 || (i2++, r2.chinh += o3.chinh, r2.ta += o3.ta, o3.chinh !== o3.ta && n2[o3.chinh > o3.ta ? `chinh` : `ta`]++);
  }
  if (!i2) return [];
  let a2 = n2.chinh === n2.ta ? r2.chinh === r2.ta ? null : r2.chinh > r2.ta ? `chinh` : `ta` : n2.chinh > n2.ta ? `chinh` : `ta`, o2 = /* @__PURE__ */ new Map();
  for (let t3 of e2) {
    if (!t3.elig) continue;
    let e3 = o2.get(t3.sid) ?? o2.set(t3.sid, { res: 0, pts: 0, elig: 0 }).get(t3.sid);
    e3.res += a2 === null ? 1 : a2 === t3.side ? 3 : 0, e3.pts += t3.points, e3.elig++;
  }
  let s2 = Math.max(0, ...[...o2.values()].map((e3) => e3.elig));
  return [...o2].map(([e3, t3]) => ({ sid: e3, pts: Math.round(t3.res / t3.elig * 10) / 10, elig: t3.elig, ppl: Math.round(t3.pts / Math.max(t3.elig, Math.ceil(s2 / 2))) })).sort((e3, t3) => e3.sid.localeCompare(t3.sid));
}
var E = (e2) => Math.round(e2.pts * 10) * 1e5 + Math.min(99999, Math.max(0, Math.round(e2.ppl))), D = [o(`10:30`, 60), o(`22:30`, 60)], O = (e2, t2 = D) => a(e2, t2), k = [`hoangLang1`, `hoangLang2`, `hoangLang3`], A = `hoangLangBiKho`, j = `thuLangLao`, M = (t2) => Math.min(e.length - 1, Math.max(1, Math.floor(t2 / 9))), N = (e2) => `r${M(e2)}`;
function P(t2) {
  let n2 = Number(t2.slice(1));
  return t2[0] === `r` && Number.isInteger(n2) && n2 >= 1 && n2 < e.length ? n2 : -1;
}
var F = [2, 5, 8], I = [1, 4, 7], L = (e2, t2) => e2 * 9 + F[t2 - 1] - 1, R = (e2, t2) => e2 >= 9 && t2 >= 1 && t2 <= 3 && e2 % 9 + 1 >= I[t2 - 1], z = (e2) => [3, 2, 1].find((t2) => R(e2, t2)) ?? 0, B = 2.5, V = 1.8, H = (e2) => Math.max(B, V * e2), U = 36e5, W = 6e5, G = (e2 = 0) => U + e2 * 6e4, K = (e2, t2, n2 = U) => e2.hoangLang?.day === r(t2) ? Math.max(0, n2 - e2.hoangLang.ms) : n2, q = { monster: `tuongBinhThongLinh`, fill: 120, leak: 0.6, crowd: 3, cooldownMs: 12e4 }, J = (e2) => Math.min(1, Math.max(1, e2) / q.crowd), Y = (e2) => q.fill * J(e2), X = (e2) => e2 > 0 ? q.leak * J(e2) : 0, Z = [0.25, 0.35, 0.5], Q = 6e4, $ = { ms: 6e5, waveMs: 18e4, safeMs: 45e3, minLeftMs: 18e4, thieves: 8, chests: 4, cap: 30 }, te = { thief: `tromMo`, chest: `baoHap` }, ne = [`thuaTuongTanHon`, `satThanTuongQuan`, `ngheThuongVuCo`], re = `hoangLangThuLinh`, ie = `longVanNgocBich`, ae = (e2) => `k${e2}`;
export { Y as A, u as B, K as C, N as D, M as E, g as F, S as G, b as H, m as I, h as J, ee as K, v as L, c as M, d as N, P as O, p as P, _ as R, O as S, G as T, C as U, f as V, w as W, E as X, x as Y, y as Z, B as _, te as a, ae as b, Z as c, U as d, k as f, ie as g, D as h, A as i, X as j, H as k, Q as l, V as m, re as n, F as o, j as p, T as q, ne as r, I as s, $ as t, W as u, q as v, L as w, R as x, z as y, l as z };
