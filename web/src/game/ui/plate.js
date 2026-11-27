// Thiên Kiếp Lục — src/game/ui/plate.js
import { v as e } from "../core/i18nTranslator.js";
import { dt as t, i as n, rt as r } from "./canvasFlexLayoutNode.js";
import { Ht as i } from "./window.js";
var a = { r: r.md, fill: [[0, `#fffdf7`], [1, `#f6ecd6`]], inset: [[1, `rgba(255,255,255,0.9)`]], drop: [[1.5, 3, t(0.2)]] }, o = { ...a, r: r.pill };
function s(t2, r2, i2 = `plate`) {
  return new n(t2, { dir: `col`, align: `center`, justify: `center`, pad: e.narrow ? [2, 8] : [3, 12], ...r2 }, `mau-plate-${i2}`, i2 === `ribbon` ? o : a);
}
var c = { r: r.pill, fill: [[0, `#fffaf0`], [1, `#f2e5cb`]], inset: [[1, `rgba(255,255,255,0.85)`]], drop: [[1, 2, `rgba(120,80,30,0.16)`]] };
function l(t2, r2) {
  return new n(t2, { dir: `row`, align: `center`, gap: 10, pad: e.narrow ? [3, 10] : [5, 16], ...r2 }, `mau-price-pill`, c);
}
var u = class extends n {
  price;
  constructor(t2, n2, r2) {
    let a2 = e.narrow;
    super(t2, { dir: `row`, align: `center`, justify: `center`, pad: a2 ? [2, 10, 2, 6] : [3, 16, 3, 10], ...n2 }, `mau-price-pill`, c), this.price = this.add(new i(t2, {}, { size: a2 ? `md` : `lg`, ...r2 })), this.price.lay.gap = a2 ? 4 : 6;
  }
};
export { s as n, l as r, u as t };
