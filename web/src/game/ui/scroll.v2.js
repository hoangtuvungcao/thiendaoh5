// Thiên Kiếp Lục — src/game/ui/scroll.v2.js
import { r as e } from "../core/rolldownRuntime.js";
import { v as t } from "../core/t.js";
import { d as n, n as r } from "./theme.js";
import { n as i } from "../engine/motion.js";
import { u as a } from "../core/assets.v2.js";
import { t as o } from "../engine/phaser.js";
import { h as s, r as c, t as l } from "./node.js";
import { a as u, f as d, p as f } from "./pop.v2.js";
var p = e(o(), 1), m = parseInt(r.sky50.slice(1), 16), h = 4, g = 2, _ = (e3) => e3 < 1 ? 0 : e3, v = 0.998, y = 0.028, b = 2.5, x = 0.55, S = (e3, t2) => (1 - 1 / (e3 * x / Math.max(1, t2) + 1)) * t2, C = (e3, t2) => t2 * e3 / (x * Math.max(1e-3, t2 - e3)), w = (e3, t2, n2) => e3 < 0 ? -S(-e3, n2) : e3 > t2 ? t2 + S(e3 - t2, n2) : e3, T = (e3, t2, n2) => e3 < 0 ? -C(Math.min(-e3, n2 * 0.99), n2) : e3 > t2 ? t2 + C(Math.min(e3 - t2, n2 * 0.99), n2) : e3, E = 0.85, D = class {
  main;
  top;
  ups = [];
  own = /* @__PURE__ */ new WeakMap();
  scrollers = [];
  scene;
  constructor(e3) {
    this.scene = e3, this.main = e3.cameras.main, this.top = e3.cameras.add(0, 0, e3.scale.width, e3.scale.height, false, `top`);
    let t2 = () => {
      for (let t3 of [this.top, this.overCam, ...this.ups]) t3?.setSize(e3.scale.width, e3.scale.height);
    };
    e3.scale.on(`resize`, t2), e3.events.on(p.Scenes.Events.PRE_RENDER, () => this.sweep());
    let n2 = () => {
      e3.scale?.off(`resize`, t2), O.delete(e3);
    };
    e3.events.once(p.Scenes.Events.SHUTDOWN, n2), e3.events.once(p.Scenes.Events.DESTROY, n2), G(e3, this);
  }
  give(e3, t2) {
    e3.cameraFilter = ~t2.id, this.own.set(e3, t2);
  }
  cam() {
    let e3 = this.scene.cameras.add(0, 0, 1, 1, false, `scroll`).setOrigin(0, 0), t2 = this.scene.cameras.cameras;
    for (let e4 of [this.overCam, this.top]) {
      let n2 = e4 ? t2.indexOf(e4) : -1;
      n2 >= 0 && (t2.splice(n2, 1), t2.push(e4));
    }
    return e3;
  }
  overCam = null;
  over() {
    if (!this.overCam) {
      let e3 = this.scene, t2 = e3.cameras.cameras, n2 = this.overCam = e3.cameras.add(0, 0, e3.scale.width, e3.scale.height, false, `over`);
      t2.splice(t2.indexOf(n2), 1), t2.splice(t2.indexOf(this.top), 0, n2), n2.inputEnabled = false;
    }
    return this.overCam;
  }
  sweep() {
    for (let e4 of this.scene.children.list) this.own.has(e4) || this.give(e4, this.top);
    let e3 = this.scene, t2 = e3.cameras.cameras, n2 = d(e3);
    for (; this.ups.length < n2.length - 1; ) this.ups.push(e3.cameras.add(0, 0, e3.scale.width, e3.scale.height, false, `top+`));
    this.ups.forEach((e4, t3) => e4.setVisible(t3 < n2.length - 1));
    let r2 = [this.top];
    n2.forEach((e4, t3) => {
      let n3 = t3 ? this.ups[t3 - 1] : null;
      if (n3) {
        r2.push(n3);
        for (let t4 of e4) this.own.get(t4) !== n3 && this.give(t4, n3);
      }
      for (let t4 of this.scrollers) R(t4) === e4[0] && r2.push(t4.cam);
    });
    let i2 = t2.length - r2.length;
    if (!r2.every((e4, n3) => t2[i2 + n3] === e4)) {
      for (let e4 of r2) {
        let n3 = t2.indexOf(e4);
        n3 >= 0 && t2.splice(n3, 1);
      }
      t2.push(...r2);
    }
  }
  tick(e3) {
    for (let t2 of this.scrollers) t2.tick(e3);
  }
}, O = /* @__PURE__ */ new WeakMap(), k = (e3) => {
  let t2 = O.get(e3);
  return t2 || O.set(e3, t2 = new D(e3)), t2;
}, A = (e3) => O.get(e3), j = /* @__PURE__ */ new WeakMap(), M = new p.GameObjects.Components.TransformMatrix(), N = new p.GameObjects.Components.TransformMatrix();
function P(e3) {
  let t2 = e3.c, n2 = e3.c.visible, r2 = e3.c.alpha;
  for (; t2.parentContainer; ) t2 = t2.parentContainer, n2 &&= t2.visible, r2 *= t2.alpha;
  let i2 = e3.c.getWorldTransformMatrix(M, N), a2 = j.get(t2);
  if (!a2) return { x: i2.tx, y: i2.ty, s: i2.scaleX, clip: null, alpha: r2, shown: n2 };
  let o2 = a2.cam, s2 = a2.view;
  return { x: o2.x + (i2.tx - o2.scrollX) * o2.zoom, y: o2.y + (i2.ty - o2.scrollY) * o2.zoom, s: i2.scaleX * o2.zoom, clip: s2, alpha: r2 * o2.alpha, shown: n2 && o2.visible };
}
var F = (e3, t2) => {
  if (!t2) return e3;
  let n2 = Math.max(e3.x, t2.x), r2 = Math.max(e3.y, t2.y);
  return { x: n2, y: r2, w: Math.max(0, Math.min(e3.x + e3.w, t2.x + t2.w) - n2), h: Math.max(0, Math.min(e3.y + e3.h, t2.y + t2.h) - r2) };
};
function I(e3) {
  let t2 = P(e3);
  return F({ x: t2.x, y: t2.y, w: e3.w * e3.k * t2.s, h: e3.h * e3.k * t2.s }, t2.clip);
}
var L = (e3) => I(e3);
u(I);
function R(e3) {
  let t2 = e3.c;
  for (; ; ) {
    for (; t2.parentContainer; ) t2 = t2.parentContainer;
    let e4 = j.get(t2);
    if (!e4) return t2;
    t2 = e4.c;
  }
}
var z = (e3) => j.get(e3.c);
function B(e3, t2 = false) {
  let n2 = e3;
  for (; n2.parent; ) n2 = n2.parent;
  j.get(n2.c)?.reveal(e3, t2);
}
var V = /* @__PURE__ */ new WeakMap(), H = class e2 extends c {
  content;
  cam;
  axis;
  pos = 0;
  max = 0;
  view = { x: 0, y: 0, w: 0, h: 0 };
  whole = false;
  static edgeOf = null;
  bleed = [0, 0, 0];
  vel = 0;
  target = null;
  holding = false;
  finger = 0;
  springing = false;
  restorePos = null;
  track = null;
  bar = null;
  barHot = null;
  barA = 0;
  idle = 0;
  hot = false;
  fade = null;
  gutter;
  pins = [];
  covers = /* @__PURE__ */ new Map();
  pinTop = /* @__PURE__ */ new Map();
  holds = /* @__PURE__ */ new WeakSet();
  lists = /* @__PURE__ */ new Set();
  key = void 0;
  L;
  gone = false;
  cap;
  hintW;
  contain;
  barEnd = () => 0;
  constructor(e3, t2, n2 = {}) {
    if (super(e3, t2), this.axis = n2.axis ?? `y`, this.contain = !!n2.contain, this.cap = n2.max, this.gutter = n2.gutter ?? true, this.L = k(this.scene), this.cam = this.L.cam(), this.content = new c(e3, n2.content ?? { dir: this.axis === `y` ? `col` : `row` }), this.L.give(this.content.c, this.cam), j.set(this.content.c, this), l.set(this.content.c, this.c), this.L.scrollers.push(this), n2.bar ?? this.axis === `y`) {
      let e4 = Math.ceil(h / 2 * this.k), t3 = (t4) => this.scene.add.nineslice(0, 0, Y(this.scene, this.k, t4), void 0, Math.round(h * this.k), e4 * 2 + 2, 0, 0, e4, e4).setOrigin(0, 0).setVisible(false);
      this.track = t3(`track`), this.bar = t3(`thumb`), this.barHot = t3(`hot`), this.content.c.add([this.track, this.bar, this.barHot]);
    }
    n2.fade && this.axis === `y` && (this.fade = this.scene.add.image(0, 0, X(this.scene)).setOrigin(0, 0).setVisible(false), this.content.c.add(this.fade)), this.lay.shrink ??= 1, this.c.once(p.GameObjects.Events.DESTROY, () => this.dispose());
  }
  dispose() {
    if (this.gone) return;
    this.gone = true;
    let e3 = this.L.scrollers.indexOf(this);
    e3 >= 0 && this.L.scrollers.splice(e3, 1), this.content.destroy();
    let t2 = this.scene?.cameras;
    t2?.cameras?.includes(this.cam) && t2.remove(this.cam);
  }
  intrinsic() {
    let e3 = this.content, t2 = this.lay.w ?? this.hintW ?? (this.w || void 0);
    this.axis === `y` && t2 !== void 0 && (e3.lay.w = t2), this.axis === `x` && (e3.lay.h = this.lay.h), e3.measure();
    let n2 = this.cap?.();
    return this.axis === `y` ? [e3.mw, n2 === void 0 ? e3.mh : Math.min(e3.mh, n2)] : [n2 === void 0 ? e3.mw : Math.min(e3.mw, n2), e3.mh];
  }
  arrange(t2, n2, r2, i2) {
    if (super.arrange(t2, n2, r2, i2), this.axis === `y` && e2.edgeOf) {
      let i3 = e2.edgeOf(this, t2, n2, r2), a3 = this.root.body;
      a3 && a3 !== this && a3.pins.some((e3) => e3.shown) && (i3[1] = 0), this.bleed = i3;
    }
    let a2 = this.content;
    if (this.axis === `y`) {
      a2.lay.w = r2, a2.measure();
      let e3 = this.bar && this.gutter && a2.mh > i2 + 0.5 ? Math.max(0, 10 - (typeof a2.lay.pad == `number` ? a2.lay.pad : a2.lay.pad?.[1] ?? 0)) : 0;
      e3 && (a2.lay.w = r2 - e3, a2.measure()), a2.arrange(0, 0, r2 - e3, Math.max(i2, a2.mh)), this.max = _(a2.mh - i2);
    } else a2.lay.h = i2, a2.measure(), a2.arrange(0, 0, Math.max(r2, a2.mw), i2), this.max = _(a2.mw - r2);
    !this.holding && !this.springing && (this.pos = Math.min(this.pos, this.max)), this.target !== null && (this.target = Math.min(this.target, this.max)), this.max || (this.vel = 0);
    for (let e3 of this.pins) e3.parent?.c.bringToTop(e3.c);
    this.fade && a2.c.bringToTop(this.fade);
    for (let e3 of [this.track, this.bar, this.barHot]) e3 && a2.c.bringToTop(e3);
    this.place();
    for (let e3 of this.lists) e3.fill();
    this.cull();
  }
  pinPad = 0;
  isPin(e3) {
    return this.pins.includes(e3);
  }
  pin(e3, t2) {
    return this.pins.includes(e3) || this.pins.push(e3), t2 && this.pinTop.set(e3, t2), e3;
  }
  hold(e3, t2) {
    return this.holds.add(e3), this.pin(e3, () => this.stays(e3) && (t2?.() ?? true) ? this.offsetOf(e3) : -1e9);
  }
  stays(e3) {
    return this.colH(e3) <= this.h && !!e3.parent?.kids.some((t2) => t2 !== e3 && t2.shown && !t2.lay.abs && this.offsetOf(t2) + Math.min(t2.h, t2.mh) > this.h + 1);
  }
  colH(e3) {
    return this.holds.has(e3) ? Math.min(e3.h, e3.mh) : e3.h;
  }
  offsetOf(e3) {
    let t2 = 0;
    for (let n2 = e3; n2 && n2 !== this.content; n2 = n2.parent) t2 += n2.y;
    return t2;
  }
  seen(e3) {
    for (let t2 = e3; t2 && t2 !== this.content; t2 = t2.parent) if (!t2.shown) return false;
    return true;
  }
  unpin(e3) {
    this.holds.delete(e3);
    let t2 = this.pins.indexOf(e3);
    t2 >= 0 && this.pins.splice(t2, 1), this.pinTop.delete(e3), this.covers.get(e3)?.destroy(), this.covers.delete(e3);
  }
  watchScroll(e3) {
    this.lists.add(e3);
  }
  unwatchScroll(e3) {
    this.lists.delete(e3);
  }
  scrollTo(e3, t2 = false) {
    if (this.restorePos = null, e3 = Math.max(0, Math.min(this.max, e3)), t2 && !i()) {
      this.target = e3;
      return;
    }
    this.target = null, this.vel = 0, this.set(e3);
  }
  toStart() {
    this.scrollTo(0);
  }
  restore(e3) {
    this.restorePos = e3, this.root.dirty();
  }
  keyed(e3) {
    e3 !== this.key && (this.key = e3, this.toStart());
  }
  reveal(e3, t2 = false, n2 = false) {
    let r2 = 0;
    for (let t3 = e3; t3 && t3 !== this.content; t3 = t3.parent) r2 += this.axis === `y` ? t3.y : t3.x;
    let i2 = this.axis === `y` ? e3.h : e3.w, a2 = this.axis === `y` ? this.h : this.w;
    if (t2) return this.scrollTo(r2 - (a2 - i2) / 2, n2);
    r2 < this.pos ? this.scrollTo(r2 - 8, n2) : r2 + i2 > this.pos + a2 && this.scrollTo(r2 + i2 - a2 + 8, n2);
  }
  snapReveal(e3, t2, n2 = false) {
    let r2 = this.w, i2 = e3.x - (r2 - e3.w) / 2, a2 = t2.filter((e4) => e4.shown).map((e4, t3) => t3 ? e4.x - 2 : 0).filter((t3) => t3 <= this.max + 0.5 && t3 <= e3.x + 0.5 && e3.x + e3.w <= t3 + r2 + 0.5);
    this.scrollTo(a2.length ? a2.reduce((e4, t3) => Math.abs(t3 - i2) < Math.abs(e4 - i2) ? t3 : e4) : i2, n2);
  }
  nudge(e3) {
    this.scrollTo((this.target ?? this.pos) + e3, true);
  }
  canScroll(e3) {
    let t2 = this.target ?? this.pos;
    return e3 < 0 ? t2 > 0 : e3 > 0 && t2 < this.max;
  }
  get dragging() {
    return this.holding;
  }
  get hasBar() {
    return this.bar !== null;
  }
  set(e3) {
    if (e3 !== this.pos) {
      this.pos = e3, this.idle = 0, this.place();
      for (let e4 of this.lists) e4.fill();
      this.cull();
    }
  }
  place() {
    if (this.gone) return;
    let e3 = this.k, t2 = P(this), n2 = { x: t2.x, y: t2.y, w: this.w * e3 * t2.s, h: this.h * e3 * t2.s }, r2 = e3 * t2.s, [i2, a2, o2] = this.bleed, s2 = F({ x: n2.x - i2 * r2, y: n2.y - a2 * r2, w: n2.w + (i2 + o2) * r2, h: n2.h + a2 * r2 }, t2.clip);
    this.view = s2, this.whole = s2.h >= n2.h - 1 && s2.w >= n2.w - 1;
    let c2 = this.cam;
    c2.setVisible(t2.shown && s2.w >= 1 && s2.h >= 1 && t2.alpha > 0.01), this.content.c.setAlpha(Math.min(1, t2.alpha)), c2.setViewport(Math.round(s2.x), Math.round(s2.y), Math.max(1, Math.round(s2.w)), Math.max(1, Math.round(s2.h)));
    let l2 = Math.max(0.01, t2.s);
    if (c2.setZoom(l2), c2.setScroll((this.axis === `x` ? this.pos * e3 : 0) + (Math.round(s2.x) - n2.x) / l2, (this.axis === `y` ? this.pos * e3 : 0) + (Math.round(s2.y) - n2.y) / l2), this.pins.some((e4) => !e4.c.active)) for (let e4 of this.pins.filter((e5) => !e5.c.active)) this.unpin(e4);
    for (let e4 of this.pins) {
      if (!e4.parent || !this.seen(e4)) {
        this.covers.get(e4)?.setVisible(false);
        continue;
      }
      let t3 = 0;
      for (let n4 = e4.parent; n4 && n4 !== this.content; n4 = n4.parent) t3 += n4.y;
      let n3 = Math.min(Math.max(e4.y, this.pos + this.pinPad + (this.pinTop.get(e4)?.() ?? 0) - t3), Math.max(e4.y, e4.parent.h - this.colH(e4)));
      e4.placeY(n3 + (e4.lay.dy ?? 0)), this.paintCover(e4, n3);
    }
    this.paintBar();
  }
  paintCover(e3, n2) {
    let r2 = n2 > e3.y + 0.5 && e3.w >= this.content.w * 0.9 && !e3.pinCover, i2 = this.covers.get(e3);
    if (!r2) {
      i2?.setVisible(false);
      return;
    }
    i2?.active || (i2 = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setTint(m), this.covers.set(e3, i2));
    let a2 = e3.parent.c;
    i2.parentContainer !== a2 && a2.add(i2), a2.getIndex(i2) !== a2.getIndex(e3.c) - 1 && a2.moveBelow(i2, e3.c);
    let o2 = this.k, s2 = (t.narrow ? 8 : 12) + this.pinPad;
    i2.setPosition(Math.round(e3.x * o2), Math.round((n2 - s2) * o2)).setDisplaySize(Math.round(e3.w * o2), Math.round((e3.h + s2) * o2)).setVisible(true);
  }
  paintBar() {
    this.paintFade();
    let e3 = this.bar, t2 = this.barHot, n2 = this.track;
    if (!e3 || !t2 || !n2) return;
    if (this.max <= 0) {
      e3.setVisible(false), t2.setVisible(false), n2.setVisible(false);
      return;
    }
    let r2 = this.k, i2 = this.axis === `y`, a2 = i2 ? this.h : this.w, o2 = a2 - (i2 ? this.barEnd() : 0), s2 = Math.min(Math.max(1, o2 - 4), Math.max(24, o2 * a2 / (a2 + this.max))), c2 = Math.max(0, Math.min(1, this.pos / this.max)), l2 = this.pos + 2 + c2 * (o2 - s2 - 4), u2 = (i2 ? this.w : this.h) - h - g, d2 = (e4, t3, n3) => e4.setPosition(Math.round((i2 ? u2 : t3) * r2), Math.round((i2 ? t3 : u2 + h) * r2)).setAngle(i2 ? 0 : -90).setSize(Math.max(1, Math.round(h * r2)), Math.max(1, Math.round(n3 * r2)));
    d2(n2.setVisible(true), this.pos + 2, Math.max(1, o2 - 4));
    let f2 = this.hot || this.holding;
    d2(e3.setVisible(!f2), l2, s2), d2(t2.setVisible(f2), l2, s2), e3.setAlpha(Math.max(this.barA, E));
  }
  fadeSig = ``;
  paintFade() {
    let e3 = this.fade;
    if (!e3) return;
    let t2 = this.max - this.pos, n2 = this.k, r2 = t2 < 1 ? `` : `${Math.round(this.pos * n2)}|${this.h}|${this.w}|${n2}|${Math.min(22, Math.round(t2))}`;
    if (r2 !== this.fadeSig) {
      if (this.fadeSig = r2, t2 < 1) {
        e3.setVisible(false);
        return;
      }
      e3.setVisible(true).setPosition(0, Math.round((this.pos + this.h - 22) * n2)).setDisplaySize(Math.max(1, Math.round(this.w * n2)), Math.round(22 * n2)).setAlpha(Math.min(1, t2 / 22));
    }
  }
  hidden = /* @__PURE__ */ new Set();
  cull() {
    let e3 = this.pos, t2 = this.pos + (this.axis === `y` ? this.h : this.w), n2 = this.axis === `y`;
    for (let r3 of this.hidden) {
      if (!r3.c.active) {
        this.hidden.delete(r3);
        continue;
      }
      let i2 = 0;
      for (let e4 = r3; e4 && e4 !== this.content; e4 = e4.parent) i2 += n2 ? e4.y : e4.x;
      let a2 = n2 ? r3.h : r3.w;
      i2 + a2 >= e3 && i2 <= t2 && (this.hidden.delete(r3), r3.c.visible = r3.shown, r3.culled = false);
    }
    let r2 = (i2, a2) => {
      for (let o2 of i2.kids) {
        if (!o2.shown || o2.lay.abs || this.pins.includes(o2)) continue;
        let i3 = a2 + (n2 ? o2.y : o2.x), s2 = n2 ? o2.h : o2.w;
        i3 + s2 < e3 || i3 > t2 ? o2.c.visible && (o2.c.visible = false, o2.culled = true, this.hidden.add(o2)) : (i3 < e3 || i3 + s2 > t2) && o2.kids.length && !(o2 instanceof q) && r2(o2, i3);
      }
    };
    r2(this.content, 0);
  }
  grab() {
    this.holding = true, this.springing = false, this.vel = 0, this.target = null, this.barA = 1, this.finger = T(this.pos, this.max, this.span);
  }
  get span() {
    return this.axis === `y` ? this.h : this.w;
  }
  drag(e3, t2) {
    let n2 = e3 / (this.k * this.cam.zoom);
    if (t2 > 0 && (this.vel = this.vel * 0.3 + -n2 / t2 * 0.7), i()) {
      this.set(Math.max(0, Math.min(this.max, this.pos - n2)));
      return;
    }
    this.finger -= n2, this.set(w(this.finger, this.max, this.span));
  }
  release(e3 = false) {
    this.holding = false, (e3 || i() || this.pos < 0 || this.pos > this.max) && (this.vel = 0);
  }
  tick(e3) {
    if (this.gone) return;
    this.restorePos !== null && this.scrollTo(this.restorePos);
    for (let e4 of this.lists) e4.tick();
    let t2 = this.pos;
    if (!this.holding) {
      if (this.target !== null) t2 += (this.target - t2) * Math.min(1, e3 / 70), Math.abs(this.target - t2) < 0.5 && (t2 = this.target, this.target = null);
      else if (t2 < 0 || t2 > this.max || t2 === 0 && this.vel < 0 || t2 === this.max && this.vel > 0) {
        let n3 = Math.max(0, Math.min(this.max, t2));
        if (i()) t2 = n3, this.vel = 0, this.springing = false;
        else {
          this.springing = true;
          let r2 = t2 - n3, i2 = Math.sign(this.vel) * Math.min(Math.abs(this.vel), b), a2 = i2 + y * r2, o2 = Math.exp(-0.028 * e3);
          t2 = n3 + (r2 + a2 * e3) * o2, this.vel = (i2 - y * a2 * e3) * o2, Math.abs(t2 - n3) < 0.5 && Math.abs(this.vel) < 0.02 && (t2 = n3, this.vel = 0, this.springing = false);
        }
      } else Math.abs(this.vel) > 0.01 ? (t2 += this.vel * e3, this.vel *= v ** +e3, (t2 < 0 || t2 > this.max) && (t2 = Math.max(0, Math.min(this.max, t2)), i() && (this.vel = 0))) : (this.vel = 0, this.springing = false);
    }
    this.idle += e3;
    let n2 = this.holding || this.target !== null || Math.abs(this.vel) > 0.01 || this.idle < 600 ? 1 : Math.max(0, 1 - (this.idle - 600) / 300);
    t2 === this.pos ? this.place() : this.set(t2), n2 !== this.barA && (this.barA = n2, this.paintBar());
  }
  setHot(e3) {
    e3 !== this.hot && (this.hot = e3, this.paintBar());
  }
  hit(e3, t2) {
    let n2 = this.view;
    return this.cam.visible && e3 >= n2.x && t2 >= n2.y && e3 < n2.x + n2.w && t2 < n2.y + n2.h && !this.overColumn(e3, t2) && !this.overPane(e3, t2);
  }
  overPane(e3, t2) {
    return this.L.scrollers.some((n2) => n2 !== this && n2.cam.visible && n2.whole && n2.axis === this.axis && e3 >= n2.view.x && t2 >= n2.view.y && e3 < n2.view.x + n2.view.w && t2 < n2.view.y + n2.view.h && this.inColumn(n2));
  }
  inColumn(e3) {
    let t2 = false;
    for (let n2 = e3; n2; n2 = n2.parent) {
      if (n2 === this.content) return t2;
      let e4 = n2.parent;
      e4?.lay.dir === `row` && e4.kids.some((e5) => e5 !== n2 && e5.shown && !e5.lay.abs) && (t2 = true);
    }
    return false;
  }
  overColumn(e3, t2) {
    return this.pins.some((n2) => {
      if (!this.seen(n2) || n2.parent?.lay.dir !== `row` || (this.holds.has(n2) ? !this.stays(n2) : n2.h > this.h)) return false;
      let r2 = I(n2);
      return e3 >= r2.x && t2 >= r2.y && e3 < r2.x + r2.w && t2 < r2.y + r2.h;
    });
  }
}, U = 8, W = -1;
function G(e3, t2) {
  let n2 = [], r2 = null, o2 = { x: 0, y: 0, t: 0 }, c2 = { x: 0, y: 0 }, l2 = null, u2 = -1, d2 = null, m2 = f(), h2 = (e4, n3) => {
    let r3 = f()?.holder;
    return t2.scrollers.filter((t3) => t3.hit(e4, n3) && (!r3 || R(t3) === r3));
  }, g2 = (e4) => {
    if (d2 === null || e4.id === d2) {
      if (d2 = e4.id, u2 = e4.downTime, m2 = f(), u2 === W) {
        n2 = [], r2 = null;
        return;
      }
      if (n2 = h2(e4.downX, e4.downY), r2 = null, c2 = { x: e4.downX, y: e4.downY }, o2 = { x: e4.downX, y: e4.downY, t: performance.now() }, !e4.wasTouch) {
        let t3 = [...n2].reverse().find((t4) => t4.max > 0 && t4.hasBar && (t4.axis === `y` ? e4.downX >= t4.view.x + t4.view.w - 12 * a : e4.downY >= t4.view.y + t4.view.h - 12 * a));
        t3 && (l2 = { s: t3, from: t3.axis === `y` ? e4.downY : e4.downX, p0: t3.pos }, t3.grab()), n2 = [];
      }
    }
  };
  e3.input.on(p.Input.Events.POINTER_DOWN, g2), e3.input.on(p.Input.Events.POINTER_MOVE, (e4) => {
    if (!e4.isDown) {
      if (!e4.wasTouch) {
        let n3 = h2(e4.x, e4.y).reverse().find((e5) => e5.max > 0 && e5.hasBar), r3 = (t3) => t3.axis === `y` ? e4.x >= t3.view.x + t3.view.w - 12 * a : e4.y >= t3.view.y + t3.view.h - 12 * a;
        for (let e5 of t2.scrollers) e5.setHot(e5 === n3 && r3(e5));
      }
      return;
    }
    if (d2 !== null && e4.id !== d2) return;
    if (e4.downTime !== u2 && g2(e4), f() !== m2) {
      l2?.s.release(true), l2 = null, r2?.release(true), r2 = null, n2 = [], m2 = f();
      return;
    }
    let p2 = performance.now();
    if (l2) {
      let t3 = l2.s, n3 = t3.axis === `y` ? t3.h : t3.w, r3 = Math.min(Math.max(1, n3 - 4), Math.max(24, n3 * n3 / (n3 + t3.max)));
      t3.scrollTo(l2.p0 + ((t3.axis === `y` ? e4.y : e4.x) - l2.from) / (t3.k * t3.cam.zoom) * (t3.max / Math.max(1, n3 - r3 - 4))), s();
      return;
    }
    if (!r2 && n2.length) {
      let t3 = e4.x - c2.x, l3 = e4.y - c2.y, u3 = U * a, d3 = Math.abs(t3) > u3 && Math.abs(t3) > Math.abs(l3) ? `x` : Math.abs(l3) > u3 && Math.abs(l3) >= Math.abs(t3) ? `y` : null;
      if (d3) {
        n2.some((e5) => e5.axis === d3) && s();
        let a2 = n2.filter((e5) => e5.axis === d3), c3 = a2.findLastIndex((e5) => e5.contain), u4 = a2.slice(Math.max(0, c3));
        r2 = u4.filter((e5) => e5.canScroll(d3 === `y` ? -l3 : -t3)).pop() ?? (i() ? null : u4.filter((e5) => e5.max > 0).pop() ?? null), r2 ? (r2.grab(), o2 = { x: e4.x, y: e4.y, t: p2 }) : n2 = [];
      }
    }
    if (r2) {
      let t3 = r2.axis === `y` ? e4.y - o2.y : e4.x - o2.x;
      if (!r2.canScroll(-t3) && !r2.contain) {
        let e5 = n2.slice(0, n2.indexOf(r2)).filter((e6) => e6.axis === r2.axis && e6.canScroll(-t3)).pop();
        e5 && (r2.release(true), r2 = e5, r2.grab());
      }
      r2.drag(t3, p2 - o2.t), o2 = { x: e4.x, y: e4.y, t: p2 };
    }
  });
  let _2 = (e4) => {
    e4.id === d2 && (d2 = null, l2 &&= (l2.s.release(), null), r2?.release(e4.wasCanceled || performance.now() - o2.t > 80), r2 = null, n2 = []);
  };
  e3.input.on(p.Input.Events.POINTER_UP, _2), e3.input.on(p.Input.Events.POINTER_UP_OUTSIDE, _2), e3.input.on(p.Input.Events.POINTER_WHEEL, (e4, t3, n3, r3) => {
    let i2 = h2(e4.x, e4.y), o3 = (e5) => e5.axis === `x` && Math.abs(n3) > Math.abs(r3) ? n3 : r3, s2;
    for (let e5 of [...i2.filter((e6) => e6.axis === `x`).reverse(), ...i2.filter((e6) => e6.axis === `y`).reverse()]) {
      if (e5.canScroll(o3(e5))) {
        s2 = e5;
        break;
      }
      if (e5.contain && e5.axis === `y`) break;
    }
    s2 && s2.nudge(o3(s2) * a / (s2.k * s2.cam.zoom));
  });
}
var K = class {
  scene;
  k;
  tz;
  up;
  bad = false;
  constructor(e3) {
    this.up = e3, this.scene = e3.scene, this.k = e3.k, this.tz = e3.tz;
  }
  fs(e3) {
    return this.up.fs(e3);
  }
  onPointerDown() {
    this.up.onPointerDown?.();
  }
  dirty() {
    this.bad = true;
  }
}, q = class extends c {
  o;
  data = [];
  live = /* @__PURE__ */ new Map();
  free = [];
  bound = /* @__PURE__ */ new WeakMap();
  sc = null;
  rr;
  stamp = 0;
  seen = /* @__PURE__ */ new WeakMap();
  constructor(e3, t2, n2) {
    super(e3, t2), this.o = n2, this.rr = new K(e3), this.c.once(p.GameObjects.Events.DESTROY, () => this.sc?.unwatchScroll(this));
  }
  get items() {
    return this.data;
  }
  set items(e3) {
    let t2 = e3.length !== this.data.length;
    this.data = e3, this.stamp++, t2 ? this.root.dirty() : this.fill();
  }
  intrinsic() {
    let e3 = this.data.length, t2 = this.o.gap ?? 0;
    return [this.lay.w ?? 0, e3 ? e3 * this.o.size + (e3 - 1) * t2 : 0];
  }
  arrange(e3, t2, n2, r2) {
    if (super.arrange(e3, t2, n2, r2), !this.sc) {
      let e4 = this.parent ?? this;
      for (; e4.parent; ) e4 = e4.parent;
      this.sc = j.get(e4.c) ?? null, this.sc?.watchScroll(this);
    }
    this.stamp++, this.fill();
  }
  fill() {
    if (!this.w) return;
    let e3 = this.sc, t2 = this.o.size + (this.o.gap ?? 0), n2 = e3?.axis === `x`, r2 = this.parent ? n2 ? this.x : this.y : 0;
    for (let e4 = this.parent; e4?.parent; e4 = e4.parent) r2 += n2 ? e4.x : e4.y;
    let i2 = e3 ? n2 ? e3.w : e3.h : 1e9, a2 = (e3?.pos ?? 0) - r2 - i2 / 2, o2 = (e3?.pos ?? 0) - r2 + i2 * 1.5, s2 = Math.max(0, Math.floor(a2 / t2)), c2 = Math.min(this.data.length - 1, Math.floor(o2 / t2));
    for (let [e4, t3] of this.live) (e4 < s2 || e4 > c2) && (this.live.delete(e4), t3.shown = false, this.free.push(t3));
    for (let e4 = s2; e4 <= c2; e4++) {
      let n3 = this.live.get(e4);
      n3 || (n3 = this.free.pop() ?? this.add(this.o.make(this.rr)), n3.shown = true, this.live.set(e4, n3));
      let r3 = this.data[e4], i3 = e4 * t2;
      n3.lay.abs = { x: 0, y: i3 }, n3.lay.w = this.w, n3.lay.h = this.o.size, this.bound.get(n3) !== r3 || this.seen.get(n3) !== this.stamp ? (this.bound.set(n3, r3), this.seen.set(n3, this.stamp), this.o.bind(n3, r3, e4), n3.measure(), n3.arrange(0, i3, this.w, this.o.size)) : n3.y !== i3 && n3.arrange(0, i3, this.w, this.o.size);
    }
    this.tick();
  }
  tick() {
    if (!this.rr.bad) return;
    let e3 = this.o.size + (this.o.gap ?? 0);
    for (let t2 = 0; this.rr.bad && t2 < 8; t2++) {
      this.rr.bad = false;
      for (let [t3, n2] of this.live) n2.measure(), n2.arrange(0, t3 * e3, this.w, this.o.size);
    }
  }
}, J = { track: [r.sky200, null], thumb: [r.sky600, r.sky400], hot: [r.ink500, r.sky500] };
function Y(e3, t2, n2) {
  let r2 = `ui:sbar-${n2}@${t2.toFixed(3)}`;
  if (e3.textures.exists(r2)) return r2;
  let i2 = Math.round(h * t2), a2 = Math.ceil(i2 / 2) * 2 + 2, o2 = e3.textures.createCanvas(r2, i2, a2), s2 = o2.context, c2 = i2 / 2, l2 = () => {
    s2.beginPath(), s2.arc(c2, c2, c2, Math.PI, 0), s2.lineTo(i2, a2 - c2), s2.arc(c2, a2 - c2, c2, 0, Math.PI), s2.closePath();
  }, [u2, d2] = J[n2];
  return s2.fillStyle = u2, l2(), s2.fill(), d2 && (s2.save(), l2(), s2.clip(), s2.fillStyle = d2, s2.fillRect(Math.max(1, i2 * 0.18), c2 * 0.6, Math.max(1, i2 * 0.26), a2 - c2 * 1.2), s2.restore()), o2.refresh(), r2;
}
function X(e3) {
  let t2 = `ui:sfade2`;
  if (e3.textures.exists(t2)) return t2;
  let n2 = e3.textures.createCanvas(t2, 4, 32), r2 = n2.context, i2 = r2.createLinearGradient(0, 0, 0, 32);
  return i2.addColorStop(0, `rgba(255,255,255,0)`), i2.addColorStop(0.62, `rgba(255,255,255,0.94)`), i2.addColorStop(1, `rgba(214,224,242,0.98)`), r2.fillStyle = i2, r2.fillRect(0, 0, 4, 32), n2.refresh(), t2;
}
function Z(e3, t2, n2, r2, i2) {
  if (e3.textures.exists(t2)) return t2;
  let a2 = e3.textures.createCanvas(t2, Math.max(1, Math.ceil(n2)), Math.max(1, Math.ceil(r2)));
  return i2(a2.context), a2.refresh(), t2;
}
var Q = class extends H {
  ov = [];
  edge;
  constructor(e3, t2, n2, r2) {
    super(e3, t2, n2), this.edge = r2;
  }
  arrange(e3, t2, r2, i2) {
    super.arrange(e3, t2, r2, i2);
    let a2 = this.scene, o2 = this.k, s2 = this.edge, c2 = s2.fade, l2;
    if (s2.kind === `mask`) l2 = [Z(a2, `ui:navfade${c2}`, 64, 1, (e4) => {
      let t3 = e4.createLinearGradient(0, 0, 64, 0);
      t3.addColorStop(0, n(c2, 0)), t3.addColorStop(1, c2), e4.fillStyle = t3, e4.fillRect(0, 0, 64, 1);
    })];
    else {
      let e4 = Math.ceil(28 * o2), t3 = Z(a2, `ui:chipfade${c2}@${e4}`, e4, 1, (t4) => {
        let r3 = t4.createLinearGradient(0, 0, e4, 0);
        r3.addColorStop(0, n(c2, 0)), r3.addColorStop(0.75, c2), r3.addColorStop(1, c2), t4.fillStyle = r3, t4.fillRect(0, 0, e4, 1);
      });
      if (l2 = [t3, t3], s2.chev) {
        let e5 = Math.ceil(12 * o2), t4 = Math.ceil(20 * o2);
        l2.push(Z(a2, `ui:navchev@${e5}`, e5, t4, (n2) => {
          n2.strokeStyle = `#1f2f57`, n2.lineWidth = 3 * o2, n2.lineCap = `round`, n2.lineJoin = `round`, n2.beginPath(), n2.moveTo(e5 * 0.3, t4 * 0.2), n2.lineTo(e5 * 0.75, t4 * 0.5), n2.lineTo(e5 * 0.3, t4 * 0.8), n2.stroke();
        }));
      }
    }
    for (; this.ov.length < l2.length; ) {
      let e4 = a2.add.image(0, 0, l2[this.ov.length]).setOrigin(0, 0);
      this.ov.push(e4), this.content.c.add(e4);
    }
    this.ov.forEach((e4, t3) => e4.setTexture(l2[t3]).setFlipX(s2.kind === `shade` && t3 === 0));
    for (let e4 of this.ov) this.content.c.bringToTop(e4);
    this.place();
  }
  place() {
    if (super.place(), !this.ov.length) return;
    let e3 = this.k, t2 = this.h * e3, n2 = this.edge;
    if (n2.kind === `mask`) {
      this.ov[0].setPosition((this.pos + this.w * 0.85) * e3, 0).setDisplaySize(Math.max(1, this.w * 0.15 * e3), t2).setVisible(this.content.w > this.w + 1);
      return;
    }
    let [r2, i2, a2] = this.ov;
    r2.setPosition(this.pos * e3, 0).setDisplaySize(r2.width, t2).setVisible(this.pos > 0.5 && n2.lead !== false);
    let o2 = this.pos + this.w < this.content.w - 1;
    i2.setPosition((this.pos + this.w) * e3 - i2.width, 0).setDisplaySize(i2.width, t2).setVisible(o2), a2?.setPosition((this.pos + this.w) * e3 - a2.width, (t2 - a2.height) / 2).setVisible(o2);
  }
};
export { L as a, B as c, I as d, q as i, z as l, V as n, k as o, H as r, A as s, Q as t, R as u };
