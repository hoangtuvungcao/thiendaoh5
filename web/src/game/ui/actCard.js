// Thiên Kiếp Lục — src/game/ui/actCard.js
import { v as e } from "../core/i18nTranslator.js";
import { Q as t, Z as n, ct as r, i, n as a, r as o, rt as s, z as c } from "./canvasFlexLayoutNode.js";
import "../core/hubSurface.js";
var l = () => e.narrow ? [5, 5, 5, 6] : [7, 7, 7, 8], u = (e2, t2, n2 = 1.25) => e2.fs(t2) * n2 / e2.k, d = (t2) => e.narrow ? e.short ? t2.fs(`md`) : Math.max(t2.fs(`md`), 10.25 * c()) : t2.fs(`lg`), f = t;
function p(e2, n2 = t.sky500) {
  if (!e2) return n2;
  if (e2.startsWith(`#`)) return e2.slice(0, 7);
  let r2 = /^var\(--([a-z]+)-(\d+)\)$/.exec(e2);
  return r2 && f[`${r2[1]}${r2[2]}`] || (r2?.[1] === `navy` && r2[2] === `400` ? `#6f98dc` : n2);
}
var m = class extends o {
  track;
  fill;
  label;
  v = 0;
  kd;
  color;
  constructor(e2, n2, r2, o2 = t.sky500, c2 = r2 === `prog`) {
    super(e2, n2), this.kd = r2, this.color = o2, this.track = this.add(new i(e2, { abs: { x: 0, y: 0 } }, `tb-${c2 ? `prog` : `dark`}`, c2 ? { r: s.sm, fill: t.sky100, inset: [[1, `rgba(20,30,60,0.14)`]] } : { r: s.sm, border: [1, t.navy800], fill: [[0, t.navy900], [1, `#2f3d62`]], drop: [[1, 0, `rgba(255,255,255,0.7)`]] })), this.fill = this.add(new i(e2, { abs: { x: 1, y: 1 } }, ...this.fillSkin())), this.label = this.add(new a(e2, { abs: { x: 0, y: 0 } }, { px: e2.fs(`xs`), weight: 900, color: `#ffffff`, halo: t.navy900, stroke: 2.5, shadowY: 1, align: `center` })), this.label.shown = false;
  }
  fillSkin() {
    if (this.kd === `prog`) return [`tbf-prog-${this.color}`, { r: s.sm, fill: [[0, r(this.color, 60, `#ffffff`)], [1, this.color]] }];
    let [e2, t2, i2] = n[this.kd];
    return [`tbf-${this.kd}`, { r: s.sm, fill: [[0, e2], [0.55, t2], [1, i2]], gloss: [0.45, `rgba(255,255,255,0.45)`, `rgba(255,255,255,0.12)`] }];
  }
  set kind(e2) {
    e2 !== this.kd && (this.kd = e2, this.fill.setSkin(...this.fillSkin()));
  }
  tint(e2) {
    e2 !== this.color && (this.color = e2, this.fill.setSkin(...this.fillSkin()));
  }
  set value(e2) {
    let t2 = Math.max(0, Math.min(1, Number.isFinite(e2) ? e2 : 0));
    t2 !== this.v && (this.v = t2, this.sync());
  }
  set text(e2) {
    this.label.text = e2, this.label.shown = !!e2;
  }
  intrinsic() {
    return [this.lay.w ?? 40, this.lay.h ?? 5];
  }
  sync() {
    if (this.w <= 0) return;
    let e2 = (this.w - 2) * this.v, t2 = e2 >= 1;
    t2 !== this.fill.shown && (this.fill.shown = t2), t2 && this.fill.arrange(1, 1, e2, Math.max(1, this.h - 2));
  }
  arrange(e2, t2, n2, r2) {
    this.track.lay.w = n2, this.track.lay.h = r2, this.track.measure(), this.label.lay.w = n2, this.label.lay.h = r2, this.label.measure(), this.fill.lay.w = Math.max(1, (n2 - 2) * this.v), this.fill.lay.h = Math.max(1, r2 - 2), this.fill.measure(), super.arrange(e2, t2, n2, r2), this.sync();
  }
};
export { d as a, u as i, l as n, p as r, m as t };
