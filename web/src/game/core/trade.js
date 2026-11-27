// Thiên Kiếp Lục — src/game/core/trade.js
import { lo as e } from "../data/maps.js";
var t = 3e5, n = 1e9, r = `ltThuong`, i = { win: 0.04, draw: 0.025, lose: 0.015 }, a = (t2, n2, r2 = 1) => Math.round(e(t2) * i[n2] * r2), o = `ltThuongPvp`, s = (e2, t2) => t2 ? e2 ? void 0 : `gamota` : `geo`;
export { t as a, i, n, a as o, o as r, s, r as t };
