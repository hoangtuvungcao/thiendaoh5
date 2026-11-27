// Thiên Kiếp Lục — src/game/ui/lines.v3.js
import { m as e, t } from "../data/maps.v3.js";
var n = 18e5, r = 6e4, i = 6e4, a = 3e5, o = (e2) => !!e2 && !e2.vault && !e2.instanced && !e2.war && !e2.duel && !e2.contest && e2.hoangLang === void 0, s = /* @__PURE__ */ new Map(), c = { min: 5, max: 14, per: 8 };
function l(e2) {
  c.min = e2?.min ?? 5, c.max = e2?.max ?? 14, c.per = e2?.per ?? 8, c.maps = e2?.maps && Object.keys(e2.maps).length ? { ...e2.maps } : void 0, s.clear();
}
function u(n2) {
  let r2 = t[n2];
  if (!o(r2)) return 0;
  let i2 = s.get(n2);
  if (i2 === void 0) {
    let t2 = r2.spawns.reduce((t3, n3) => {
      let r3 = e[n3.monster];
      return r3 && !r3.boss && !r3.elite ? t3 + n3.count : t3;
    }, 0);
    i2 = t2 ? Math.min(c.max, Math.max(c.min, Math.round(t2 / c.per))) : 120, s.set(n2, i2);
  }
  return i2;
}
function d(e2) {
  let t2 = u(e2);
  return t2 && c.maps?.[e2] ? Math.min(120, c.maps[e2]) : t2;
}
var f = (n2) => !!t[n2]?.spawns.some((t2) => e[t2.monster]?.boss), p = (n2) => !!t[n2]?.spawns.some((t2) => e[t2.monster]?.worldBoss), m = (e2) => e2.n >= e2.cap ? `full` : e2.n >= e2.cap * 0.85 ? `crowd` : e2.n >= e2.cap * 0.5 ? `busy` : `calm`, h = `line:`, g = (e2) => `${h}${e2}`, _ = (e2) => {
  let t2 = e2.indexOf(h);
  if (t2 < 0) return null;
  let n2 = Number.parseInt(e2.slice(t2 + 5), 10);
  return Number.isInteger(n2) && n2 >= 0 ? n2 : null;
};
export { i as a, m as c, f as d, p as f, r as i, g as l, l as m, n, d as o, _ as p, a as r, u as s, h as t, o as u };
