// Thiên Kiếp Lục — src/game/ui/beckon.js
import { n as e } from "../engine/motion.js";
import { Q as t, i as n, r, rt as i, ut as a } from "./canvasFlexLayoutNode.js";
var o = class extends r {
  glow;
  on_ = false;
  bob = { o: 0 };
  child;
  constructor(e2, r2, o2, s = false) {
    super(e2, { dir: `row`, ...r2 }), this.glow = this.add(new n(e2, { abs: { x: 0, y: 0 } }, s ? `beckon-round` : `beckon`, { r: s ? i.pill : i.md, drop: [[0, 7, a(t.gold400, 0.95)], [0, 3, a(t.gold300, 0.9)]] })), this.glow.shown = false, this.child = this.add(o2);
  }
  get on() {
    return this.on_;
  }
  set(e2) {
    e2 !== this.on_ && (this.on_ = e2, this.glow.shown = e2, e2 || this.still(), this.root.dirty());
  }
  pulse() {
    if (this.still(), !this.on_ || e()) return;
    let t2 = this.scene.tweens, n2 = this.child;
    t2.add({ targets: this.glow.c, alpha: 0.3, duration: 520, yoyo: true, repeat: 5, ease: `Sine.easeInOut` }), t2.add({ targets: this.bob, o: -3, duration: 240, yoyo: true, repeat: 5, repeatDelay: 560, ease: `Cubic.easeOut`, onUpdate: () => {
      n2.c.y = Math.round((n2.y + this.bob.o) * this.k);
    }, onComplete: () => {
      n2.c.y = Math.round(n2.y * this.k);
    } });
  }
  still() {
    this.scene.tweens.killTweensOf([this.glow.c, this.bob]), this.glow.c.setAlpha(1), this.bob.o = 0, this.child.c.y = Math.round(this.child.y * this.k);
  }
  arrange(e2, t2, n2, r2) {
    this.glow.lay.w = n2, this.glow.lay.h = r2, this.glow.measure(), super.arrange(e2, t2, n2, r2);
  }
  destroy() {
    this.scene.tweens.killTweensOf([this.glow.c, this.bob]), super.destroy();
  }
};
export { o as t };
