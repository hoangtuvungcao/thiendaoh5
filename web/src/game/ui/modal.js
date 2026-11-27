// Thiên Kiếp Lục — src/game/ui/modal.js
import { r as e } from "../core/rolldownRuntime.js";
import { v as t } from "../core/i18nTranslator.js";
import { n } from "../engine/motion.js";
import { t as r } from "../engine/phaser.js";
import { i, n as a, r as o, tt as s } from "./canvasFlexLayoutNode.js";
import { r as c } from "./parts.js";
import { M as l } from "./layout.js";
import { n as u, t as d } from "./pop.js";
import { o as f, r as p } from "./scroll.js";
import { v as m } from "./canvasButtonsAndInputs.js";
import { J as h, a as g, an as _, i as v, nn as y, on as b, rn as x } from "./window.js";
import { n as S, t as C } from "./scrim.js";
var w = e(r(), 1), T = class {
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
  constructor(e2, n2) {
    this.o = n2, f(e2);
    let r2 = this.root = new l(e2, { depth: n2.depth ?? 100, place: () => [0, 0] });
    r2.shell = n2.identity ? x[n2.identity] : void 0, r2.framed = !!r2.shell || !!n2.hub, this.scrim = r2.top.add(new C(r2, n2.tone ?? `strong`)), this.scrim.c.on(`pointerdown`, () => {
      this.on && n2.onClose();
    });
    let _2 = this.panel = this.scrim.box.add(n2.identity ? new y(r2, { dir: `col`, align: `stretch`, pad: 1 }, `win-face`, m, n2.identity) : n2.hub ? new i(r2, { dir: `col`, align: `stretch` }, `win-hub`, v) : new i(r2, { dir: `col`, align: `stretch`, pad: 1 }, `pop-face`, d));
    if (_2.c.setInteractive(new w.Geom.Rectangle(0, 0, 1, 1), w.Geom.Rectangle.Contains), _2.c.on(`pointerdown`, (e3, t2, n3, r3) => r3.stopPropagation()), _2.c.on(`pointerup`, (e3, t2, n3, r3) => r3.stopPropagation()), n2.identity || n2.hub) this.title = _2.add(new g(r2, {}, { title: n2.title, icon: n2.icon, onClose: () => n2.onClose(), identity: n2.identity }));
    else {
      let e3 = this.title = _2.add(new o(r2, { dir: `row`, align: `center`, gap: n2.medal ? 10 : 8, pad: n2.medal ? [12, 12, 4, 16] : [10, 10, 2, 14] }));
      n2.icon && n2.medal ? e3.add(new h(r2, {}, { size: t.short ? 44 : t.narrow ? 40 : 48, icon: n2.icon })) : n2.icon && e3.add(new c(r2, 24, n2.icon)), this.titleL = e3.add(new a(r2, { grow: 1, shrink: 1 }, n2.medal ? { px: r2.fs(t.short ? `x2` : `xl`), weight: 800, color: s.title } : { px: r2.fs(`lg`), weight: 800, color: s.title }, n2.title)), e3.add(new u(r2, { shrink: 0 }, () => n2.onClose()));
    }
    let b2 = r2.shell || n2.hub ? _2.add(new o(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: n2.hub ? [0, 5, 5, 5] : 0 })) : _2;
    this.body = b2.add(new p(r2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: n2.pad }, max: () => this.bodyMax() })), this.foot = b2.add(new o(r2, { dir: `row`, align: `center`, justify: `end`, gap: 6, pad: n2.footPad })), this.unEsc = S(() => this.on, () => n2.onClose()), r2.shown = false;
    let T2 = () => this.fit();
    e2.scale.on(`resize`, T2), this.unResize = () => e2.scale.off(`resize`, T2), this.fit();
  }
  unResize;
  cap = 1 / 0;
  setTitle(e2) {
    this.title instanceof g ? this.title.title = e2 : this.titleL && (this.titleL.text = e2);
  }
  bodyMax() {
    return this.cap === 1 / 0 ? 1 / 0 : Math.max(60, this.cap - 2 - this.title.mh - this.bottom - (this.foot.shown ? this.foot.mh : 0));
  }
  bottom = 0;
  fit() {
    let { w: e2, h: n2 } = this.scrim.inner, r2 = this.o.size(e2, n2), i2 = this.panel;
    i2.lay.w = r2.w, i2.lay.h = r2.h, this.cap = r2.h ?? r2.maxH ?? 1 / 0;
    let a2 = this.root.shell, o2 = !!this.o.hub, [s2, c2, l2] = a2 ? b(a2, _(a2, r2.w, t.narrow || t.short)) : o2 ? [5, 5, 5] : [0, 0, 0];
    this.bottom = l2, a2 && (this.body.parent.lay.pad = [0, c2, l2, s2]), this.body.hintW = r2.w - (o2 ? 0 : 2) - s2 - c2, this.title instanceof g && this.title.fitPlaque(r2.w), this.title.measure(), this.root.dirty();
  }
  get shown() {
    return this.on;
  }
  show(e2) {
    if (e2 === this.on || (this.on = e2, this.root.shown = e2, !e2)) return;
    this.fit(), this.body.toStart();
    let t2 = this.root.holder, r2 = this.root.scene;
    if (r2.tweens.killTweensOf(t2), n()) {
      t2.setAlpha(1);
      return;
    }
    t2.setAlpha(0), r2.tweens.add({ targets: t2, alpha: 1, duration: 180, ease: `Quad.easeOut` });
  }
  update() {
    this.root.layout();
  }
  destroy() {
    this.unEsc(), this.unResize(), this.root.destroy();
  }
};
export { T as t };
