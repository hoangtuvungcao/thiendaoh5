// Thiên Kiếp Lục — src/game/ui/button.js
import { v as e } from "../core/i18nTranslator.js";
import { J as t, Q as n, U as r, W as i, i as a, n as o, r as s } from "./canvasFlexLayoutNode.js";
import { r as c } from "./parts.js";
import { x as l } from "./canvasButtonsAndInputs.js";
var u = class extends s {
  face;
  label;
  icon;
  off = false;
  constructor(s2, u2, d, f, p = ``, m = ``) {
    let h = e.touch, g = e.narrow, _ = h ? (g ? { xs: 24, sm: 26, md: 29 } : { xs: 32, sm: 36, md: 40 })[f] * r() * s2.tz / s2.k : { xs: 24, sm: 27, md: 32 }[f], v = f === `xs` ? h ? 10 : 8 : f === `sm` ? g ? 9 : h ? 12 : 10 : g ? 11 : 14, y = !p;
    super(s2, { dir: `row`, align: `center`, justify: `center`, gap: 6, h: _, pad: y ? 0 : [0, v], ...y ? { w: _ } : { minW: _ }, ...u2 });
    let b = d === `ghost` ? null : i[d === `primary` ? `gold` : d === `success` ? `green` : d === `danger` ? `red` : `white`], x = b && t(b, _, false, g), S = l(s2, _);
    this.face = this.add(new a(s2, { abs: { x: 0, y: 0 } }, `btn-${d}-h${Math.round(_ * 10)}${g ? `-n` : ``}`, x));
    let C = d === `ghost` ? n.ink700 : d === `danger` ? `#ffffff` : n.navy950;
    y || (this.lay.gap = S.gap), this.icon = m ? this.add(new c(s2, S.icon, m)) : null, this.label = p ? this.add(new o(s2, {}, { px: S.px * this.k, weight: 900, color: C }, p)) : null;
  }
  set disabled(e2) {
    e2 !== this.off && (this.off = e2, this.c.setAlpha(e2 ? 0.6 : 1));
  }
  get disabled() {
    return this.off;
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2);
  }
};
export { u as t };
