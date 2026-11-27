// Thiên Kiếp Lục — src/game/data/biNgan.js
var e = { muonMenh: `bn_muonMenh`, sinhSinh: `bn_sinhSinh`, diaMach: `bn_diaMach`, toaMenh: `bn_toaMenh`, vanHon: `bn_vanHon` }, t = [1, 4 / 3, 5 / 3], n = [0, 0.5, 1], r = 0.5, i = 0.34, a = (e2) => e2 > 0 ? [2, 5] : [3, 7], o = (e2, t2) => {
  let [n2, r2] = a(t2);
  return e2 >= r2 ? 3 : e2 >= n2 ? 2 : 1;
}, s = 5e3, c = (e2) => `bnAltar${e2}`, l = (e2) => e2.startsWith(`bnAltar`), u = (e2) => 1 + 0.02 * e2, d = 0.5, f = (e2) => e2 > 0 ? 0.06 + 3e-3 * e2 : 0, p = 0.05, m = 0.9, h = 0.5, g = 0.6, _ = 2.5, v = 0.25, y = 0.5, b = (e2, t2) => e2 > 0 ? (1 + 0.01 * e2) * (t2 < 0.35 ? 1.25 : 1) : 1, x = { range: 8, below: 0.25, cdMs: 2e4 }, S = (e2) => 0.08 + 2e-3 * e2, C = (e2) => 0.015 + 5e-4 * e2, w = { reviveHp: 0.35, saveHp: 0.3, windowMs: 8e3, healPvp: 0.25 };
export { b as C, l as S, C as T, u as _, n as a, a as b, e as c, w as d, m as f, p as g, x as h, t as i, v as l, d as m, i as n, _ as o, h as p, s as r, g as s, r as t, y as u, c as v, S as w, f as x, o as y };
