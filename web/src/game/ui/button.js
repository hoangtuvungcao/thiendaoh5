// Thiên Kiếp Lục — src/game/ui/button.js
import { v as e } from "../core/i18nTranslator.js";
import { J as t, Q as n, W as i, i as a, n as o, r as s, z as density } from "./canvasFlexLayoutNode.js";
import { r as c } from "./parts.js";
import { b as buttonHeight, x as l } from "./canvasButtonsAndInputs.js";
import { touchUnits } from "./touchUiMetrics.js";
var u = class extends s {
  face;
  label;
  icon;
  off = false;
  constructor(s2, u2, d, f, p = ``, m = ``) {
    let h = e.touch, g = e.narrow, _ = buttonHeight(s2, f), v = f === `xs` ? h ? 10 : 8 : f === `sm` ? g ? 9 : h ? 12 : 10 : g ? 11 : 14, y = !p;
    super(s2, { dir: `row`, align: `center`, justify: `center`, gap: 6, h: _, pad: y ? 0 : [0, v], ...y ? { w: _ } : { minW: _ }, ...u2 });
    if (h) {
      this.lay.minH = touchUnits(s2, 44, density(), this.lay.minH ?? 0);
      this.lay.minW = touchUnits(s2, 44, density(), this.lay.minW ?? 0);
      if (y) this.lay.w = touchUnits(s2, 44, density(), this.lay.w ?? 0);
    }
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
