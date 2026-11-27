// Thiên Kiếp Lục — src/game/screens/CharacterCreationScreen.js
import { v as e } from "../core/i18nTranslator.js";
import { g as t } from "../core/responsiveUiScaler.js";
import { F as n, I as r, dt as i, i as a, rt as o, st as s, tt as c, z as l } from "../ui/canvasFlexLayoutNode.js";
import { r as u } from "../ui/parts.js";
import { S as d } from "../ui/pop.js";
import { w as f } from "../ui/canvasButtonsAndInputs.js";
var p = (e2, n2) => n2 * l() * t() / e2.k, m = (i2) => Math.max(i2 * l() * t() * n(i2), r(s(i2, e.narrow && !e.short))), h = { r: o.x2, fill: `#ffffff`, drop: [[2, 0, i(0.16)], [12, 30, `rgba(10,14,30,0.26)`]] }, g = { r: o.xl, fill: `#ffffff`, drop: [[2, 0, i(0.14)], [6, 16, `rgba(10,14,30,0.22)`]] }, _ = { color: c.title, align: `center` }, v = class extends a {
  constructor(e2, t2, n2 = `card`) {
    super(e2, t2, `outgame-sheet-${n2}`, n2 === `title` ? null : n2 === `row` ? g : h);
  }
};
function y(e2, t2, n2) {
  let r2 = f(e2, t2);
  return r2.add(new u(e2, t2, n2)).lay.abs = { x: (Math.round(t2 * 1.9) - t2) / 2, y: t2 * 0.12 }, r2;
}
function b(e2, t2, n2 = false) {
  return new d(e2, { w: Math.round(t2 * 2), h: t2, shrink: 0 }, (e3, t3, r2, i2) => {
    e3.save(), n2 && (e3.translate(r2, 0), e3.scale(-1, 1)), e3.fillStyle = `#fff6df`, e3.strokeStyle = `#e2c27a`, e3.lineWidth = 1.5 * t3, e3.beginPath(), e3.arc(r2 * 0.3, i2 * 0.6, i2 * 0.32, 0, Math.PI * 2), e3.arc(r2 * 0.55, i2 * 0.42, i2 * 0.4, 0, Math.PI * 2), e3.arc(r2 * 0.8, i2 * 0.62, i2 * 0.3, 0, Math.PI * 2), e3.fill(), e3.globalCompositeOperation = `destination-over`, e3.stroke(), e3.restore();
  }, 2, () => `og-puff${t2}|${n2}`);
}
export { p as a, b as i, _ as n, m as o, v as r, y as s, g as t };
