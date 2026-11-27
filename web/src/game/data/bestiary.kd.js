// Thiên Kiếp Lục — src/game/data/bestiary.kd.js
import { in as e, m as t, r as n } from "./maps.kd.js";
import { hr as r, mr as i } from "./activityDrops.kd.js";
var a = (() => {
  let e2 = /* @__PURE__ */ new Set(), t2 = [];
  for (let a2 of n) {
    if (!i(a2)) continue;
    let n2 = r(a2).sort((e3, t3) => e3.level - t3.level).map((e3) => e3.id).filter((t3) => !e2.has(t3));
    for (let t3 of n2) e2.add(t3);
    n2.length && t2.push({ map: a2.id, mons: n2 });
  }
  return t2;
})(), o = new Set(a.flatMap((e2) => e2.mons)), s = o.size * 3, c = [0.1, 1.5, 3], l = (e2) => {
  let t2 = 10 ** Math.max(0, Math.floor(Math.log10(e2)) - 1);
  return Math.max(10, Math.round(e2 / t2) * t2);
}, u = new Map([...o].map((n2) => [n2, c.map((r2) => l(e(t[n2].level) * r2))])), d = (e2) => u.get(e2) ?? [], f = (e2) => {
  let n2 = t[e2]?.base ?? e2;
  return o.has(n2) ? n2 : void 0;
}, p = (e2, t2) => {
  let n2 = e2.bestiary?.[t2] ?? 0;
  return d(t2).filter((e3) => n2 >= e3).length;
}, m = (e2) => {
  let t2 = 0;
  for (let n2 of o) t2 += p(e2, n2);
  return t2;
}, h = (e2, t2) => t2.mons.every((t3) => p(e2, t3) === 3);
function g(e2, t2, n2) {
  let r2 = f(t2);
  if (!r2) return null;
  let i2 = p(e2, r2);
  (e2.bestiary ??= {})[r2] = (e2.bestiary[r2] ?? 0) + n2;
  let a2 = p(e2, r2);
  return a2 > i2 ? { id: r2, stars: a2 } : null;
}
export { d as a, p as c, g as i, m as l, a as n, h as o, c as r, f as s, s as t };
