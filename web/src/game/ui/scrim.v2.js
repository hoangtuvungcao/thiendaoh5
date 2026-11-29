// Thiên Kiếp Lục — src/game/ui/scrim.v2.js
import { r as e } from "../core/rolldownRuntime.js";
import { n as t } from "../engine/motion.js";
import { t as n } from "../engine/phaser.js";
import { r } from "./node.js";
import { j as i } from "./layout.v2.js";
import { E as a, c as o, p as s } from "./pop.v2.js";
import { v as viewport } from "../core/t.js";
import { u as scrimPixelRatio } from "../core/assets.v2.js";
var c = e(n(), 1), l = { soft: [1318460, 0.35], veil: [658974, 0.55], strong: [658974, 0.78], dusk: [2433634, 0.52] }, u = class e2 extends r {
  box;
  veil;
  tone;
  constructor(e3, t2 = `veil`, n2 = {}) {
    super(e3, n2), this.tone = t2;
    let [i2, a2] = l[t2];
    this.veil = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setTint(i2).setAlpha(a2), this.c.add(this.veil), this.c.setInteractive(new c.Geom.Rectangle(0, 0, 1, 1), c.Geom.Rectangle.Contains), this.c.on(`pointerdown`, (e4, t3, n3, r2) => r2.stopPropagation()), this.c.on(`pointerup`, (e4, t3, n3, r2) => r2.stopPropagation()), this.box = this.add(new r(e3, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, justify: `center` }));
  }
  intrinsic() {
    for (let e3 of this.kids) e3.shown && e3.measure();
    return [this.scene.scale.width / this.k, this.scene.scale.height / this.k];
  }
  static pads() {
    let e3 = getComputedStyle(document.documentElement), t2 = (t3) => parseFloat(e3.getPropertyValue(t3)) || 0;
    return [Math.max(12, t2(`--safe-top`)), Math.max(12, t2(`--safe-bottom`)), Math.max(12, t2(`--safe-left`)), Math.max(12, t2(`--safe-right`))];
  }
  get pads() {
    let pads = e2.pads();
    return viewport.touch && viewport.narrow ? pads.map(value => value * scrimPixelRatio / this.k) : [pads[0], pads[1], 12, 12];
  }
  get inner() {
    let [t2, n2, left, right] = this.pads, r2 = this.scene.scale.width / this.k, i2 = this.scene.scale.height / this.k;
    return { w: Math.max(0, r2 - left - right), h: Math.max(0, i2 - t2 - n2) };
  }
  arrange(t2, n2, r2, i2) {
    let [a2, o2, left, right] = this.pads;
    this.box.lay.abs = { x: left, y: a2 }, this.box.lay.w = Math.max(0, r2 - left - right), this.box.lay.h = Math.max(0, i2 - a2 - o2), this.box.measure(), super.arrange(t2, n2, r2, i2), this.veil.setDisplaySize(Math.max(1, Math.round(r2 * this.k)), Math.max(1, Math.round(i2 * this.k)));
  }
  fadeIn() {
    let e3 = l[this.tone][1];
    if (this.scene.tweens.killTweensOf(this.veil), t()) {
      this.veil.setAlpha(e3);
      return;
    }
    this.veil.setAlpha(0), this.scene.tweens.add({ targets: this.veil, alpha: e3, duration: 180, ease: `Quad.easeOut` });
  }
};
function d(e3, t2 = `veil`) {
  let n2 = new i(e3, { depth: 100, place: () => [0, 0] });
  return { root: n2, scrim: n2.top.add(new u(n2, t2)) };
}
function f(e3, t2) {
  let n2 = (n3) => {
    n3.key === `Escape` && e3() && (n3.preventDefault(), n3.stopPropagation(), s() ? o() : t2());
  };
  addEventListener(`keydown`, n2, { capture: true });
  let r2 = a(e3);
  return () => {
    removeEventListener(`keydown`, n2, { capture: true }), r2();
  };
}
export { f as n, d as r, u as t };
