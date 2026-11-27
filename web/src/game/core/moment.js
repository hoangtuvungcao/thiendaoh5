// Thiên Kiếp Lục — src/game/core/moment.js
import { n as e, t } from "../engine/motion.js";
import { ut as n } from "../ui/canvasFlexLayoutNode.js";
import { S as r } from "../ui/pop.js";
import { t as i } from "../engine/motion.v2.js";
var a = class extends r {
  constructor(e2, t2, r2) {
    super(e2, t2, (e3, t3, i2, a2) => {
      let [o2, s] = r2.at ?? [0.5, 0.5], c = i2 * o2, l = a2 * s, u = Math.hypot(Math.max(c, i2 - c), Math.max(l, a2 - l)), d = e3.createRadialGradient(c, l, 0, c, l, u);
      d.addColorStop(0, n(r2.color, 0.85)), d.addColorStop(r2.stop ?? 0.65, n(r2.color, 0)), e3.fillStyle = d, e3.fillRect(0, 0, i2, a2);
    }), this.c.setAlpha(0);
  }
  fire(t2, n2 = 150) {
    let r2 = this.c;
    if (this.scene.tweens.killTweensOf(r2), r2.setAlpha(0), e()) return;
    let a2 = { f: 0 };
    this.scene.tweens.add({ targets: a2, f: 1, duration: n2, delay: t2, ease: `Linear`, onUpdate: () => {
      let e2 = i.out(a2.f);
      r2.setAlpha(e2 < 0.35 ? e2 / 0.35 : (1 - e2) / 0.65);
    }, onComplete: () => r2.setAlpha(0) });
  }
}, o = class extends r {
  p = -1;
  o;
  constructor(e2, t2, n2) {
    super(e2, { ...t2, w: n2.size * 2.6, h: n2.size * 2.6 }, (e3, t3, n3, r2) => {
      if (this.p < 0 || this.p >= 1) return;
      let a2 = i.wave(this.p), o2 = 0.4 + 2.2 * a2, s = this.o.border - (this.o.border - 1) * a2;
      e3.globalAlpha = 0.9 * (1 - a2), e3.strokeStyle = this.o.color, e3.lineWidth = s * o2 * t3, e3.beginPath(), e3.arc(n3 / 2, r2 / 2, (this.o.size / 2 - s / 2) * o2 * t3, 0, Math.PI * 2), e3.stroke(), e3.globalAlpha = 1;
    }), this.o = n2;
  }
  fire(n2, r2 = t.moment) {
    if (e()) return;
    let i2 = { p: 0 };
    this.scene.tweens.add({ targets: i2, p: 1, duration: r2, delay: n2, ease: `Linear`, onUpdate: () => {
      this.p = i2.p, this.update(`w${Math.round(i2.p * 200)}`);
    }, onComplete: () => {
      this.p = 1, this.update(`done`);
    } });
  }
};
export { o as n, a as t };
