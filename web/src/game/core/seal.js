// Thiên Kiếp Lục — src/game/core/seal.js
import "./rolldownRuntime.js";
import { n as e } from "../engine/motion.js";
import { t } from "../engine/phaser.js";
import { $ as n, Q as r, r as i, rt as a } from "../ui/canvasFlexLayoutNode.js";
import { t as o } from "../engine/motion.v2.js";
t();
var s = 0, c = -4, l = class extends i {
  img;
  key = `ui:seal${++s}`;
  size;
  lines;
  baked = ``;
  round;
  o;
  constructor(e2, t2, n2, r2, i2 = false, a2 = {}) {
    super(e2, { ...t2, w: r2 * (a2.aspect ?? 1), h: r2 }), this.size = r2, this.lines = n2, this.round = i2, this.o = a2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0.5).setVisible(false), this.c.add(this.img);
  }
  intrinsic() {
    return [this.size * (this.o.aspect ?? 1), this.size];
  }
  set(e2, t2 = this.size) {
    this.lines = e2, this.size = t2, this.lay.w = t2 * (this.o.aspect ?? 1), this.lay.h = t2, this.baked = ``, this.root.dirty();
  }
  get fsK() {
    return this.o.fs ?? (this.o.waves === void 0 ? 0.19 : 0.25);
  }
  paint() {
    super.paint();
    let e2 = this.k;
    this.img.setPosition(this.w * e2 / 2, this.h * e2 / 2);
    let t2 = `${this.lines.join(`|`)}@${this.size}x${e2.toFixed(3)}`;
    if (t2 === this.baked) return;
    this.baked = t2;
    let r2 = `800 ${(this.size * this.fsK * e2).toFixed(2)}px ${n}`;
    document.fonts.load(r2).catch(() => {
    }).then(() => {
      this.baked === t2 && this.img.active && this.bake(r2);
    });
  }
  bake(e2) {
    let t2 = this.k, n2 = this.size * t2, i2 = n2 * (this.o.aspect ?? 1), o2 = Math.ceil(22 * t2), s2 = Math.ceil(Math.max(n2, i2) + o2 * 2), l2 = this.scene.textures, u = l2.exists(this.key) ? l2.get(this.key) : null;
    u && (u.width !== s2 || u.height !== s2) && u.setSize(s2, s2), u ??= l2.createCanvas(this.key, s2, s2);
    let d = u.context, f = (s2 - i2) / 2, p = (s2 - n2) / 2, m = this.round ? n2 / 2 : a.md * t2;
    d.clearRect(0, 0, s2, s2), d.save(), d.translate(s2 / 2, s2 / 2), d.rotate((this.o.tilt ?? c) * Math.PI / 180), d.translate(-s2 / 2, -s2 / 2);
    let h = (e3, t3) => {
      d.beginPath(), d.roundRect(f + e3, p + e3, i2 - e3 * 2, n2 - e3 * 2, Math.max(0, t3));
    };
    if (d.save(), d.shadowColor = `rgba(214,58,58,0.35)`, d.shadowBlur = 14 * t2, d.shadowOffsetY = 4 * t2, d.fillStyle = r.rose700, h(0, m), d.fill(), d.restore(), d.save(), d.fillStyle = r.rose700, d.translate(0, 3 * t2), h(0, m), d.fill(), d.restore(), d.fillStyle = r.rose600, h(0, m), d.fill(), d.strokeStyle = `rgba(255,255,255,0.85)`, d.lineWidth = (this.round ? 2.5 : 1.5) * t2, h(3.75 * t2, m - 3.75 * t2), d.stroke(), this.o.waves && this.round) {
      d.save(), h(5.5 * t2, m - 5.5 * t2), d.clip(), d.strokeStyle = `#f6dfa4`, d.lineWidth = Math.max(1, n2 * 0.022), d.lineCap = `round`;
      let e3 = p + n2 * 0.96, r2 = n2 * 0.085;
      for (let [t3, i3] of [[0, 0], [1, r2], [2, 0]]) {
        let a2 = e3 - t3 * r2 * 0.75;
        for (let e4 = -5; e4 <= 5; e4++) for (let t4 of [1, 0.62, 0.28]) d.beginPath(), d.arc(f + n2 / 2 + i3 + e4 * r2 * 2, a2, r2 * t4, Math.PI, 0), d.stroke();
      }
      d.restore();
    }
    let g = !!this.o.waves, _ = this.size * this.fsK * t2, v = _ * 1.02, y = this.round || this.o.keepCase ? this.lines : this.lines.map((e3) => e3.toLocaleUpperCase(`vi`));
    d.font = e2, d.fillStyle = `#ffffff`, d.textAlign = `center`, d.textBaseline = `middle`, d.letterSpacing = `${(0.02 * _).toFixed(2)}px`;
    let b = s2 / 2 - y.length * v / 2 + v / 2 - (g ? n2 * 0.05 : 0);
    y.forEach((e3, t3) => d.fillText(e3, s2 / 2, b + t3 * v + _ * 0.04)), d.restore(), u.refresh(), this.img.setTexture(this.key).setVisible(true);
  }
  slam(t2, n2 = 320) {
    let r2 = this.img;
    if (this.scene.tweens.killTweensOf(r2), e()) {
      r2.setScale(1).setAlpha(1).setAngle(0);
      return;
    }
    let i2 = { f: 0 }, a2 = (e2) => {
      let t3 = e2 < 0.7 ? o.slam(e2 / 0.7) : 1, n3 = e2 < 0.7 ? 0 : o.slam((e2 - 0.7) / 0.3), i3 = e2 < 0.7 ? 2.4 + -1.5 * t3 : 0.9 + 0.1 * n3;
      r2.setScale(i3).setAlpha(Math.min(1, Math.max(0, t3))).setAngle(-24 * (1 - o.slam(e2)));
    };
    a2(0), this.scene.tweens.add({ targets: i2, f: 1, duration: n2, delay: t2, ease: `Linear`, onUpdate: () => a2(i2.f), onComplete: () => a2(1) });
  }
  destroy() {
    let e2 = this.scene?.textures;
    super.destroy(), e2?.exists(this.key) && e2.remove(this.key);
  }
};
export { l as t };
