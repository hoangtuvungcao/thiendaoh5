// Thiên Kiếp Lục — src/game/data/tuLa.kd.js
var e = 3.5, t = 0.25, n = 6e3, r = 4e3, i = 0.7, a = { ms: 1e3, radius: 3.2, targets: 6, power: 0.55 }, o = 1.25, s = (e2) => e2 >= 9 ? 3 : e2 >= 4 ? 2 : 1, c = { quyet: `tu_maKhiQuyet`, chienY: `tu_chienY`, maDiem: `tu_maDiem`, maCot: `tu_maCot`, tamMa: `tu_tamMa`, chienHon: `tu_chienHon` }, l = (e2) => 1 + 0.01 * e2, u = (e2) => 1 - 6e-3 * e2, d = (e2, t2) => e2 > 0 && t2 > 1 ? 1 + Math.min(3, t2 - 1) * (0.01 + 1e-3 * e2) : 1, f = 0.25, p = (e2) => e2 > 0 ? Math.min(0.6, 0.2 + 0.02 * e2) : 0, m = (e2) => Math.round(r * Math.max(0.5, 1 - 0.025 * e2)), h = (e2) => e2 > 0 ? 3 + 0.2 * e2 : 0, g = /* @__PURE__ */ new WeakMap();
function _(e2) {
  if (!e2.ma) return e2;
  let t2 = g.get(e2);
  return t2 || g.set(e2, t2 = { ...e2, ...e2.ma, id: e2.id }), t2;
}
export { p as _, f as a, t as c, d, _ as f, l as g, u as h, o as i, c as l, s as m, i as n, n as o, m as p, r, e as s, a as t, h as u };
