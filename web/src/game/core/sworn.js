// Thiên Kiếp Lục — src/game/core/sworn.js
import { lo as e } from "../data/maps.js";
import { jn as t, kn as n } from "../data/companion.v2.js";
var r = 6048e5, i = [0.5, 1, 3], a = 5e3, o = (t2, n2) => Math.max(a, Math.round(e(t2) * (i[n2] ?? 1) / 1e3) * 1e3), s = 0.3, c = (e2) => e2 - Math.floor(e2 * s), l = 1728e5, u = (t2) => Math.round(e(t2) * 1 / 1e3) * 1e3, d = (e2) => Math.max(0, c(e2.amt) - (e2.paid ?? 0));
function f(e2, t2) {
  let n2 = /* @__PURE__ */ new Map();
  for (let r2 of e2) {
    let e3 = n2.get(r2.on) ?? { name: r2.onName, total: 0, n: 0, endsAt: 1 / 0, mine: false };
    e3.total += d(r2), e3.n++, e3.endsAt = Math.min(e3.endsAt, r2.at + l), e3.mine ||= r2.by === t2, r2.onSect && Object.assign(e3, { sect: r2.onSect, gender: r2.onGender, realm: r2.onRealm, layer: r2.onLayer }), n2.set(r2.on, e3);
  }
  return [...n2.values()].sort((e3, t3) => t3.total - e3.total);
}
var p = 0.02, m = (t2) => Math.max(1e4, Math.round(e(t2) / 1e3) * 1e3), h = (e2) => n(e2, 10), g = (e2) => t(e2).toLowerCase();
export { s as a, l as c, u as d, d as f, h as i, o as l, r as m, m as n, i as o, c as p, g as r, a as s, p as t, f as u };
