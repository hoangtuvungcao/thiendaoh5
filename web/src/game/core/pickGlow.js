// Thiên Kiếp Lục — src/game/core/pickGlow.js
import { Q as e, r as t } from "../ui/canvasFlexLayoutNode.js";
import { S as n } from "../ui/pop.js";
import { vi as r } from "../data/itemsAndEquipmentCatalog.js";
function i(e2, t2, n2, r2, i2) {
  if (!t2) return;
  let a2 = i2 / Math.max(t2.width, t2.height), o2 = t2.width * a2, s2 = t2.height * a2;
  e2.drawImage(t2, n2 - o2 / 2, r2 - s2 / 2, o2, s2);
}
function a(t2, n2, r2, i2, a2 = 0.4, o2 = true) {
  t2.save(), t2.translate(r2 / 2, i2 * a2), t2.scale(1, Math.min(1, i2 * 0.5 / (r2 * 0.55)));
  let s2 = r2 * 0.55, c2 = t2.createRadialGradient(0, 0, 0, 0, 0, s2);
  if (c2.addColorStop(0, `rgba(255,210,100,0.68)`), c2.addColorStop(0.45, `rgba(255,192,72,0.3)`), c2.addColorStop(1, `rgba(255,192,72,0)`), t2.fillStyle = c2, t2.beginPath(), t2.arc(0, 0, s2, 0, Math.PI * 2), t2.fill(), t2.restore(), !o2) return;
  let l2 = r2 * 0.72, u2 = i2 - 2 * n2, d = t2.createLinearGradient((r2 - l2) / 2, 0, (r2 + l2) / 2, 0);
  d.addColorStop(0, `rgba(242,177,52,0)`), d.addColorStop(0.5, e.gold400), d.addColorStop(1, `rgba(242,177,52,0)`), t2.save(), t2.shadowColor = `rgba(255,200,80,0.9)`, t2.shadowBlur = 6 * n2, t2.fillStyle = d, t2.fillRect((r2 - l2) / 2, u2 - 1.25 * n2, l2, 2.5 * n2), t2.restore();
}
var o = class extends n {
  sel = true;
  constructor(e2, t2 = {}) {
    super(e2, { abs: { x: 0, y: 0 } }, (e3, n2, r2, i2) => a(e3, n2, r2, i2, t2.cy, (t2.line ?? true) && this.sel), 8), this.shown = false;
  }
  picked(e2) {
    e2 !== this.sel && (this.sel = e2, this.update(e2 ? `sel` : `hov`));
  }
};
function s(e2, t2, n2, i2 = () => 1) {
  let a2 = false, o2 = false, s2 = () => {
    if (!e2.c.active) return;
    let r2 = n2(), s3 = o2 ? 0.94 : 1;
    t2.shown = r2 || a2, t2.c.setAlpha(r2 ? 1 : 0.5), t2.picked(r2), e2.c.setScale(s3 * i2()), e2.lay.dx = e2.w * (1 - s3) / 2, e2.lay.dy = e2.h * (1 - s3) / 2, e2.root.dirty();
  };
  r(e2, (e3) => {
    a2 = e3, e3 || (o2 = false), s2();
  }), e2.c.on(`pointerdown`, () => {
    o2 = true, s2();
  });
  for (let t3 of [`pointerup`, `pointerout`, `pointerupoutside`]) e2.c.on(t3, () => {
    o2 && (o2 = false, s2());
  });
  return s2;
}
var c = class extends t {
  glow;
  picked = false;
  fb = null;
  zoom = 1;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2), this.glow = this.add(new o(e2, n2));
  }
  set(e2) {
    return this.picked = e2, this.fb ? this.fb() : this.glow.shown !== e2 && (this.glow.shown = e2, this.root.dirty()), this;
  }
  onTap(e2, t2) {
    return super.onTap(e2, t2), this.fb ??= s(this, this.glow, () => this.picked, () => this.zoom), this;
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.glow.arrange(0, 0, n2, r2);
  }
}, l = `#ffd666`, u = (t2, n2 = 700, r2 = false) => ({ px: t2, weight: n2, color: r2 ? l : `#ffffff`, halo: e.navy900, stroke: 2.5, shadowY: 1.5 });
export { i as a, u as i, c as n, s as o, o as r, l as t };
