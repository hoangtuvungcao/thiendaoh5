// Thiên Kiếp Lục — src/game/data/spar.js
import { n as e } from "../engine/geometry.js";
var t = 9, n = 3e3, r = 18e4, i = 5e3, a = (t2, n2) => e(t2, n2) <= t2.r + 0.35, o = (t2, n2) => {
  if (t2.surface) {
    let s2 = t2.surface;
    n2 = { x: Math.max(s2.minX + 2e-3, Math.min(s2.maxX - 2e-3, n2.x)), y: Math.max(s2.minY + 2e-3, Math.min(s2.maxY - 2e-3, n2.y)) };
  }
  let r2 = e(t2, n2), i2 = (t2.r - 1e-3) / r2;
  return r2 <= t2.r ? n2 : { x: t2.x + (n2.x - t2.x) * i2, y: t2.y + (n2.y - t2.y) * i2 };
};
function s(e2, t2) {
  let n2 = e2.hp / e2.maxHp - t2.hp / t2.maxHp;
  return Math.abs(n2) < 0.01 ? -1 : n2 > 0 ? 0 : 1;
}
export { o as a, i, r as n, a as o, t as r, s, n as t };
