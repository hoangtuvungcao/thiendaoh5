// Thiên Kiếp Lục — src/game/ui/modal.v2.js
import { r as e } from "../core/rolldownRuntime.js";
import { v as t } from "../core/t.js";
import { n } from "./theme.js";
import { n as r } from "../engine/motion.js";
import { t as i } from "../engine/phaser.js";
import { i as a, n as o, r as s } from "./node.js";
import { r as c } from "./parts.v2.js";
import { j as l } from "./layout.v2.js";
import { n as u, t as d } from "./pop.v2.js";
import { o as f, r as p } from "./scroll.v2.js";
import { v as m } from "./controls.js";
import { _n as h, a as g, bn as _, gn as v, i as y, q as b, yn as x } from "./canvasBaseWindowFrame.js";
import { n as S, t as C } from "./scrim.v2.js";
var w = e(i(), 1), T = class {
  root;
  scrim;
  panel;
  title;
  body;
  foot;
  o;
  on = false;
  unEsc;
  titleL = null;
  constructor(e2, r2) {
    this.o = r2, f(e2);
    let i2 = this.root = new l(e2, { depth: r2.depth ?? 100, place: () => [0, 0] });
    i2.shell = r2.identity ? h[r2.identity] : void 0, i2.framed = !!i2.shell || !!r2.hub, this.scrim = i2.top.add(new C(i2, r2.tone ?? `strong`)), this.scrim.c.on(`pointerdown`, () => {
      this.on && r2.onClose();
    });
    let _2 = this.panel = this.scrim.box.add(r2.identity ? new v(i2, { dir: `col`, align: `stretch`, pad: 1 }, `win-face`, m, r2.identity) : r2.hub ? new a(i2, { dir: `col`, align: `stretch` }, `win-hub`, y) : new a(i2, { dir: `col`, align: `stretch`, pad: 1 }, `pop-face`, d));
    if (_2.c.setInteractive(new w.Geom.Rectangle(0, 0, 1, 1), w.Geom.Rectangle.Contains), _2.c.on(`pointerdown`, (e3, t2, n2, r3) => r3.stopPropagation()), _2.c.on(`pointerup`, (e3, t2, n2, r3) => r3.stopPropagation()), r2.identity || r2.hub) this.title = _2.add(new g(i2, {}, { title: r2.title, icon: r2.icon, onClose: () => r2.onClose(), identity: r2.identity }));
    else {
      let e3 = this.title = _2.add(new s(i2, { dir: `row`, align: `center`, gap: r2.medal ? 10 : 8, pad: r2.medal ? [12, 12, 4, 16] : [10, 10, 2, 14] }));
      r2.icon && r2.medal ? e3.add(new b(i2, {}, { size: t.short ? 44 : t.narrow ? 40 : 48, icon: r2.icon })) : r2.icon && e3.add(new c(i2, 24, r2.icon)), this.titleL = e3.add(new o(i2, { grow: 1, shrink: 1 }, r2.medal ? { px: i2.fs(t.short ? `x2` : `xl`), weight: 800, color: n.navy900 } : { px: i2.fs(`lg`), weight: 800, color: n.ink900 }, r2.title)), e3.add(new u(i2, { shrink: 0 }, () => r2.onClose()));
    }
    let x2 = i2.shell || r2.hub ? _2.add(new s(i2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: r2.hub ? [0, 5, 5, 5] : 0 })) : _2;
    this.body = x2.add(new p(i2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: r2.pad }, max: () => this.bodyMax() })), this.foot = x2.add(new s(i2, { dir: `row`, align: `center`, justify: `end`, gap: 6, pad: r2.footPad })), this.unEsc = S(() => this.on, () => r2.onClose()), i2.shown = false;
    let T2 = () => this.fit();
    e2.scale.on(`resize`, T2), this.unResize = () => e2.scale.off(`resize`, T2), this.fit();
  }
  unResize;
  cap = 1 / 0;
  setTitle(e2) {
    this.title instanceof g ? this.title.title = e2 : this.titleL && (this.titleL.text = e2);
  }
  bodyMax() {
    if (this.cap === 1 / 0) return 1 / 0;
    this.title.measure(), this.foot.shown && this.foot.measure();
    return Math.max(t.touch && t.narrow ? 0 : 60, this.cap - 2 - this.title.mh - this.bottom - (this.foot.shown ? this.foot.mh : 0));
  }
  bottom = 0;
  fit() {
    let { w: e2, h: n2 } = this.scrim.inner, r2 = this.o.size(e2, n2), i2 = this.panel;
    if (t.touch && t.narrow) r2 = { ...r2, w: Math.min(r2.w, e2), ...r2.h === void 0 ? {} : { h: Math.min(r2.h, n2) }, maxH: Math.min(r2.maxH ?? n2, n2) };
    i2.lay.w = r2.w, i2.lay.h = r2.h, this.cap = r2.h ?? r2.maxH ?? 1 / 0;
    let a2 = this.root.shell, o2 = !!this.o.hub, [s2, c2, l2] = a2 ? _(a2, x(a2, r2.w, t.narrow || t.short)) : o2 ? [5, 5, 5] : [0, 0, 0];
    this.bottom = l2, a2 && (this.body.parent.lay.pad = [0, c2, l2, s2]), this.body.hintW = r2.w - (o2 ? 0 : 2) - s2 - c2, this.title instanceof g && this.title.fitPlaque(r2.w), this.title.measure(), this.root.dirty();
  }
  get shown() {
    return this.on;
  }
  show(e2) {
    if (e2 === this.on || (this.on = e2, this.root.shown = e2, !e2)) return;
    this.fit(), this.body.toStart();
    let t2 = this.root.holder, n2 = this.root.scene;
    if (n2.tweens.killTweensOf(t2), r()) {
      t2.setAlpha(1);
      return;
    }
    t2.setAlpha(0), n2.tweens.add({ targets: t2, alpha: 1, duration: 180, ease: `Quad.easeOut` });
  }
  update() {
    this.root.layout();
  }
  destroy() {
    this.unEsc(), this.unResize(), this.root.destroy();
  }
};
export { T as t };
