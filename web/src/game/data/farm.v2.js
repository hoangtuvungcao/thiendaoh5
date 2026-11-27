// Thiên Kiếp Lục — src/game/data/farm.v2.js
import { in as e, ln as t } from "./worldMapsAndMonstersCatalog.js";
var n = 12e3, r = (e2) => Math.min(30, Math.max(0, e2)) * 0.01, i = 1 / 150, a = 0.15, o = 0.3, s = (e2) => e2 < 10 ? 1 : o, c = 0.5, l = [`cuongHoaThach`, `taiTaoTinh`], u = (e2) => l.includes(e2) ? c : 1, d = 9e4, f = 1 / 40, p = 3e5, m = 5e3, h = 0.15, g = 0.05, _ = 9e3, v = 0.3, y = 2.5, b = (n2) => Math.min(1, (n2.boss ? _ : 500) * t(n2.level, n2.boss) / e(n2.level)), x = 0.7, S = (e2) => e2.boss ? 5 / b(e2) : 1, C = (e2, t2) => {
  let n2 = b(e2);
  return { chance: t2.chance * n2, pity: Math.round(t2.pity / n2) };
};
export { C as S, b as _, y as a, S as b, m as c, l as d, c as f, g, n as h, v as i, a as l, d as m, x as n, h as o, i as p, f as r, p as s, _ as t, o as u, s as v, r as x, u as y };
