// Thiên Kiếp Lục — src/game/core/seatSeal.js
import { wl as e } from "../data/maps.js";
import { r as t } from "../data/tinhVuc.js";
import { n, o as r } from "../data/artIndex.js";
import { _ as i } from "./i18nTranslator.js";
import { m as a } from "../engine/tex.js";
import { t as o } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as s } from "../ui/canvasFlexLayoutNode.js";
var c = (e2, t2) => r(`tv/seal-${e2}-${t2}`) ? `tv/seal-${e2}-${t2}` : `tv/seal-${e2}`, l = (e2) => i(`ui.tvh.seat.${e2}`), u = (t2, n2) => o.title(e(t2, n2));
function d(e2, t2, i2, a2, o2) {
  let l2 = c(i2, a2);
  return new s(e2, { w: o2, h: o2, ...t2 }).src(r(l2) ? l2 : ``, n(l2));
}
function f(e2, t2, i2, o2) {
  let s2 = c(t2, i2);
  if (!r(s2)) return ``;
  let l2 = `art:${s2}`;
  return e2.textures.exists(l2) || a(e2, l2, n(s2)).then((e3) => {
    e3 && o2();
  }), l2;
}
function p(e2, n2, r2) {
  if (!n2) return [];
  let [i2, a2] = n2, o2 = f(e2, a2, i2, r2.done);
  return [{ s: ``, color: `#ffffff`, gap: r2.name ? r2.gap * 0.75 : r2.gap, box: { size: r2.size, bg: ``, r: 0, img: o2, imgPx: r2.size }, ...r2.key ? { key: r2.key } : {} }, ...r2.name ? [{ s: l(a2), color: r2.ink(t[i2].color), px: r2.px, weight: 800, gap: r2.gap }] : []];
}
export { u as i, p as n, l as r, d as t };
