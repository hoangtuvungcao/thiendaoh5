// Thiên Kiếp Lục — src/game/core/palette.js
import { Bp as e, Uc as t, Us as n } from "../data/maps.v2.js";
import { n as r, o as i } from "../data/artIndex.v2.js";
import "../data/shared.v2.js";
import "./assets.v2.js";
var a = { gear: `var(--text)`, quest: `#f0c860`, consumable: `#4ccb8a`, material: `#b8b0a0` }, o = (e2) => {
  let t2 = `quality/slot-${e2}`;
  return e2 !== void 0 && e2 >= 0 && i(t2) ? r(t2) : void 0;
}, s = { material: 0, consumable: 1, gear: 2, quest: 4 }, c = [0, 0, 1, 2, 3, 3, 4, 4, 5, 5], l = (e2) => {
  let t2 = n[e2.id];
  return t2?.kind === `gear` ? o(e2.q ?? t2.fixedRarity ?? 0) : t2?.gem ? o(c[t2.gem.grade - 1]) : void 0;
}, u = (r2) => {
  let i2 = n[r2.id];
  return i2?.kind === `gear` ? t(r2.q ?? i2.fixedRarity ?? 0).color : i2?.gem ? e(i2.gem.el).color : i2 ? a[i2.kind] : `var(--text)`;
}, d = (e2) => e2 <= -5 ? `#9a958a` : e2 <= -2 ? `#6fcf6a` : e2 <= 1 ? `var(--text)` : e2 <= 3 ? `#f0a020` : `#ff5040`, f = { kim: `tinh-phach-kim`, moc: `tinh-phach-moc`, thuy: `tinh-phach-thuy`, hoa: `tinh-phach-hoa`, tho: `tinh-phach-tho` }, p = { thoSan: `high-shot`, thuSinh: `open-book`, duocDong: `mortar`, coNhi: `hood`, theGia: `gem-pendant` };
export { d as a, o as c, p as i, a as n, u as o, s as r, l as s, f as t };
