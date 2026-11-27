// Thiên Kiếp Lục — src/game/core/reveal.kd.js
import { n as e } from "../data/artIndex.kd.js";
import { _ as t, d as n, v as r } from "./t.kd.js";
import { r as i } from "./session.js";
import { h as a } from "../data/reward.kd.js";
import { i as o, t as s } from "../engine/dpr.js";
import "./assets.kd.js";
import { V as c, Z as l, et as u, i as d, lt as f, n as p, nt as m, r as h, ut as g } from "../ui/node.kd.js";
import { r as _ } from "../ui/parts.kd.js";
import { I as v } from "../ui/layout.kd.js";
import { M as y, P as b, S as x, r as S, y as C } from "../ui/pop.kd.js";
import { t as w } from "../ui/controls.kd.js";
import { Kt as T } from "../ui/window.kd.js";
import { a as E, i as D, s as O, t as k } from "./art.kd.js";
import { n as A, r as j } from "../ui/scrim.kd.js";
import { n as M, t as N } from "./moment.kd.js";
import { d as P, t as F, u as I, v as L } from "../ui/parts.kd2.js";
import { r as R } from "./kd.kd.js";
import { h as z, i as B } from "./pops.kd.js";
var V = E(0.3, 1.25, 0.5, 1), H = E(0.25, 1.4, 0.5, 1);
function U(e2, t2, n2, r2, a2, o2) {
  if (n2.outfit && i.sect) {
    let s2 = t2.add(new T(e2, {}, { sect: i.sect, gender: i.appearance?.gender, realm: i.realm ?? 0, layer: i.layer ?? 1, outfit: n2.outfit }, r2));
    s2.lay.abs = { x: (a2 - r2 * 0.95) / 2, y: o2 - r2 * 1.18 };
  } else if (n2.img) {
    if (n2.fit === `scene`) t2.add(new C(e2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, n2.img, { r: m.sm }));
    else {
      let r3 = n2.fit === `ride` ? a2 * 1.12 : a2;
      t2.add(new k(e2, { abs: { x: (a2 - r3) / 2, y: 0 }, w: r3, h: o2 }, n2.img, { pos: [0.5, 1], shadows: [[3, 4, g(0.3)]] }));
    }
  } else if (n2.icon) {
    let i2 = Math.round(r2 * 0.62);
    t2.add(new _(e2, i2, n2.icon)).lay.abs = { x: (a2 - i2) / 2, y: o2 - i2 };
  }
}
var W = (e2) => e2.rank === `small` ? `${e2.name} ${e2.sub}` : e2.icon || e2.fit === `ride` ? e2.name : e2.sub || e2.name, G = class extends h {
  back;
  front;
  glow;
  angle = 0;
  card;
  constructor(t2, n2, i2, a2, o2) {
    super(t2, { w: i2, h: a2 }), this.card = n2;
    let s2 = r.narrow, c2 = (e2, n3) => I(t2, s2 ? n3 : e2), p2 = c2(10, 7);
    this.back = this.add(new h(t2, { abs: { x: 0, y: 0 }, w: i2, h: a2 })), this.glow = this.back.add(new x(t2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, (e2, t3, n3, r2) => {
      e2.shadowColor = l.gold300, e2.shadowBlur = 10 * t3, e2.fillStyle = f(l.gold300, 0.9), e2.beginPath(), e2.roundRect(n3 * 0.06, r2 * 0.06, n3 * 0.88, r2 * 0.88, p2 * t3), e2.fill();
    }, 12)), this.glow.c.setAlpha(0), this.back.add(new C(t2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, e(`art/kd-card-back`), { focus: [0.5, 0.5], r: p2 }));
    let m2 = this.front = this.add(new h(t2, { abs: { x: 0, y: 0 }, w: i2, h: a2 })), _2 = !!o2;
    m2.add(new d(t2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, `kd-cell-${_2 ? `g` : `b`}-${Math.round(p2)}`, _2 ? { r: p2, fill: [[0, `#fff3c9`], [1, `#fde29b`]], border: [1.5, `#f2cf7a`], drop: [[2, 3, g(0.14)]] } : { r: p2, fill: [[0, `#e3f2fb`], [1, `#c9e4f4`]], border: [1.5, `#bcd9ee`], drop: [[2, 3, g(0.12)]] }));
    let v2 = P(t2, s2 ? 9.5 : 13.5), S2 = i2 - c2(8, 4), w2 = new y(t2, {}, { px: v2, weight: 800, color: u.title, align: `center` }, 1.18, 2, W(n2));
    s2 ? (b(w2, v2, S2), w2.setWrap(S2)) : B(w2, v2, S2, 0.85), w2.measure();
    let T2 = c2(8, 5), E2 = w2.mh, D2 = c2(6, 4), O2 = Math.max(10, a2 - E2 - T2 - D2 - c2(4, 2));
    if (U(t2, m2.add(new h(t2, { abs: { x: c2(6, 3), y: D2 }, w: i2 - c2(12, 6), h: O2 })), n2, Math.round(Math.min(O2, i2) * (n2.icon ? 1.7 : 1)), i2 - c2(12, 6), O2), w2.lay.abs = { x: (i2 - S2) / 2, y: a2 - T2 - E2 }, w2.lay.w = S2, m2.add(w2), o2) {
      let e2 = m2.add(z(t2, o2, P(t2, s2 ? 8 : 12), c2(21, 11), `rose`));
      e2.lay.abs = { x: c2(9, 6), y: -c2(9, 3) };
    }
    this.face(0);
  }
  face(e2) {
    this.angle = e2;
    let t2 = Math.abs(Math.cos(e2 * Math.PI / 180)), n2 = e2 > 90;
    this.back.shown = !n2, this.front.shown = n2;
    for (let e3 of [this.back, this.front]) e3.c.setScale(Math.max(1e-3, t2), 1).setX(Math.round((e3.x + this.w * (1 - t2) / 2) * this.k));
  }
  flip(e2) {
    if (e2 || o()) {
      this.face(180);
      return;
    }
    let t2 = { p: 0 };
    this.scene.tweens.add({ targets: t2, p: 1, duration: 450, ease: `Linear`, onUpdate: () => this.face(180 * V(t2.p)), onComplete: () => this.face(180) });
  }
  tease() {
    if (o()) return;
    this.glow.c.setAlpha(1);
    let e2 = { p: 0 };
    this.scene.tweens.add({ targets: e2, p: 1, duration: 420, ease: `Sine.easeInOut`, onUpdate: () => {
      let t2 = e2.p, n2 = t2 < 0.25 ? -16 * t2 : t2 < 0.75 ? -4 + 16 * (t2 - 0.25) : 4 - 16 * (t2 - 0.75), r2 = 1 + 0.06 * Math.sin(Math.PI * t2);
      L(this.back, { rot: n2, sx: r2, sy: r2 });
    }, onComplete: () => {
      L(this.back), this.glow.c.setAlpha(0);
    } });
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.face(this.angle);
  }
}, K = class {
  cards;
  o;
  root;
  scrim;
  run;
  stops = [];
  scene;
  rv;
  slots = [];
  hint;
  line;
  acts;
  lack = null;
  cost = null;
  extra = null;
  extraGo = () => {
  };
  again = null;
  againTx = null;
  againFit = () => {
  };
  splash = null;
  flash;
  seen = { shown: 0, tease: -1, flash: 0, big: null, dealt: false, done: false };
  constructor(e2, n2) {
    this.scene = e2, this.o = n2, this.cards = n2.cards;
    let { root: i2, scrim: a2 } = j(e2, `dusk`);
    this.root = i2, this.scrim = a2;
    let o2 = i2, s2 = r.narrow, c2 = n2.cards.length === 1, f2 = n2.cards.length > 10, m2 = (e3, t2) => I(o2, s2 ? t2 : e3), _2 = (e3, t2) => P(o2, s2 ? t2 : e3);
    this.run = new R(n2.cards), a2.c.on(`pointerup`, () => this.run.tap()), a2.fadeIn();
    let b2 = s2 && r.short ? 1.25 : 1, x2 = Math.min(m2(708, 350) * b2, a2.inner.w - m2(16, 8)), T2 = this.rv = a2.box.add(new d(o2, { dir: `col`, align: `center`, w: x2, pad: s2 ? [0, 0, m2(0, 9), 0] : [m2(13, 0), 0, m2(15, 0), 0] }, `kd-res-box-${s2 ? `m` : `d`}`, { r: m2(18, 14), fill: `#ffffff`, drop: [[2, 0, g(0.24)], [18, 46, `rgba(10,14,30,0.4)`]] })), E2 = _2(29, 17), D2 = new p(o2, {}, { px: E2, weight: 800, color: u.title, ...s2 ? { halo: `#ffffff`, stroke: Math.max(2, E2 * 0.14) } : {} }, n2.title);
    s2 || T2.add(D2);
    let O2 = x2 - m2(42, 6), k2 = m2(137, 116), M2 = T2.add(new h(o2, { w: O2, h: k2, shrink: 0 }));
    n2.strip && (M2.add(new C(o2, { abs: { x: 0, y: 0 }, w: O2, h: k2 }, n2.strip.bg, { focus: [0.5, 0.55], r: m2(12, 12), overlay: (e3, t2, n3) => {
      let r2 = t2 * 0.05, i3 = n3 * (s2 ? 0.22 : 0.14), a3 = e3.createLinearGradient(0, 0, r2, 0);
      a3.addColorStop(0, `rgba(255,255,255,0.75)`), a3.addColorStop(1, `rgba(255,255,255,0)`), e3.fillStyle = a3, e3.fillRect(0, 0, r2, n3), a3 = e3.createLinearGradient(t2, 0, t2 - r2, 0), a3.addColorStop(0, `rgba(255,255,255,0.75)`), a3.addColorStop(1, `rgba(255,255,255,0)`), e3.fillStyle = a3, e3.fillRect(t2 - r2, 0, r2, n3), a3 = e3.createLinearGradient(0, n3, 0, n3 - i3), a3.addColorStop(0, `rgba(255,255,255,0.9)`), a3.addColorStop(1, `rgba(255,255,255,0)`), e3.fillStyle = a3, e3.fillRect(0, n3 - i3, t2, i3);
    } })), n2.strip.art?.(M2, o2, O2, k2)), s2 ? (M2.add(D2), D2.measure(), D2.lay.abs = { x: (O2 - D2.mw) / 2, y: m2(0, 24) - D2.mh / 2 }) : M2.lay.pad = [0, 0, 0, 0];
    let L2 = c2 ? 1.5 : 1, z2 = m2(121, 62) * L2 * b2, V2 = m2(118, 73) * L2, H2 = m2(10, 4), U2 = m2(11, 7), W2 = T2.add(new h(o2, { dir: `col`, gap: U2, align: `center`, pad: [m2(15, 11), 0, 0, 0] })), K2 = 0, q2 = Math.ceil(n2.cards.length / 10), J = () => {
      W2.clear(), this.slots = [];
      let e3 = K2 * 10, t2 = Math.min(e3 + 10, n2.cards.length);
      for (let r2 = e3; r2 < t2; r2 += 5) {
        let e4 = W2.add(new h(o2, { dir: `row`, gap: H2 }));
        for (let i3 of n2.cards.slice(r2, Math.min(r2 + 5, t2))) this.slots.push(e4.add(new G(o2, i3, z2, V2, n2.tag?.(i3) ?? ``)));
      }
      for (let e4 of this.slots) e4.c.setAlpha(f2 || this.run.dealt ? 1 : 0), f2 && e4.flip(true);
    };
    if (J(), f2) {
      let e3 = T2.add(new h(o2, { dir: `row`, align: `center`, justify: `center`, gap: 8, pad: [m2(8, 6), 0, 0, 0] })), n3 = e3.add(new w(o2, {}, { size: r.row, variant: `line`, icon: `plain-arrow`, arrow: `left`, tip: t(`ui.market.prev`) }, () => c3(-1))), i3 = e3.add(new p(o2, {}, { px: _2(15, 11), weight: 700, color: u.sub })), a3 = e3.add(new w(o2, {}, { size: r.row, variant: `line`, icon: `plain-arrow`, arrow: `right`, tip: t(`ui.market.next`) }, () => c3(1))), s3 = () => {
        i3.text = t(`ui.market.page`, { n: K2 + 1, total: q2 }), n3.set({ disabled: K2 === 0, reason: t(`ui.market.prev`) }), a3.set({ disabled: K2 + 1 === q2, reason: t(`ui.market.next`) });
      }, c3 = (e4) => {
        K2 = Math.max(0, Math.min(q2 - 1, K2 + e4)), J(), s3(), o2.layout(true);
      };
      s3();
    }
    let Y = T2.add(new h(o2, { dir: `col`, align: `center`, pad: [m2(11, 8), m2(16, 8), 0, m2(16, 8)], minH: m2(36, 24) }));
    this.hint = Y.add(new p(o2, {}, { px: _2(15, 11), weight: 700, color: u.sub }, t(r.touch ? `ui.kd.tapSkip` : `ui.kd.clickSkip`))), this.line = Y.add(new y(o2, {}, { px: _2(17, 11), weight: 800, color: u.title, align: `center` }, 1.25, 2, ``)), this.line.setWrap(x2 - m2(32, 16));
    let X = m2(49, 41);
    if (this.acts = T2.add(new h(o2, { dir: `row`, align: `center`, justify: `center`, gap: n2.extra ? m2(16, 5) : m2(31, 11), pad: [m2(11, 10), 0, 0, 0] })), this.acts.add(new w(o2, { h: X }, { variant: `line`, text: t(`ui.kd.close`), dims: { w: m2(n2.extra ? 150 : 215, n2.extra ? 96 : 148) }, px: _2(20, 14) }, () => n2.onclose())), n2.extra) {
      let e3 = this.extra = this.acts.add(new w(o2, { h: X }, { variant: `line`, icon: `sparkles`, text: ` `, dims: { w: m2(200, 110) }, px: _2(18, 11) }, () => this.extraGo()));
      e3.shown = false;
    }
    if (n2.again) {
      let e3 = m2(n2.extra ? 270 : 309, n2.extra ? 122 : 166) * b2, t2 = m2(10, 5), r2 = n2.again, i3 = this.again = this.acts.add(new w(o2, { h: X }, { variant: `gold`, text: ` `, dims: { w: e3, pad: [0, t2] } }, () => r2.go()));
      i3.label.shown = false;
      let a3 = i3.add(new h(o2, { dir: s2 ? `col` : `row`, align: `center`, justify: `center`, gap: m2(14, 0) }));
      this.againTx = a3.add(new y(o2, {}, { px: _2(20, 13), weight: 800, color: l.navy900 }, 1.2, 1, r2.text)), this.againFit = () => B(this.againTx, _2(20, 13), e3 - 2 * t2 - m2(4, 2) - (s2 || !this.cost?.shown ? 0 : (this.cost.measure(), this.cost.mw + m2(14, 0)))), this.cost = a3.add(new F(o2, {}, r2.glyph, r2.label, `md`, { px: _2(20, 13), pic: m2(24, 14) })), this.lack = a3.add(new p(o2, {}, { px: _2(14, 10), weight: 700, color: l.navy900 }));
    }
    this.acts.shown = false, this.line.shown = false, this.flash = a2.add(new N(o2, { abs: { x: 0, y: 0 } }, { color: l.gold100, stop: 0.7 }));
    let Z = m2(42, 27), Q = T2.add(new S(o2, Z, () => n2.onclose()));
    Q.lay.abs = { r: m2(-2, 0), y: -m2(10, 11.5) };
    let $ = () => {
      i2.layout(), Math.abs((this.flash.lay.w ?? 0) - a2.w) > 0.5 && (this.flash.lay.w = a2.w, this.flash.lay.h = a2.h, i2.dirty(), i2.layout());
    };
    e2.events.on(`update`, $), this.stops.push(() => e2.events.off(`update`, $)), i2.layout(true), this.stops.push(this.run.start()), this.stops.push(A(() => !e2.sys.isSleeping(), () => n2.onclose())), this.stops.push(v(() => this.sync()));
  }
  sync() {
    let e2 = this.run, r2 = this.seen, i2 = e2.dealt, s2 = e2.shown, c2 = e2.tease, l2 = e2.flash, u2 = e2.big, d2 = e2.done;
    if (i2 && !r2.dealt && (r2.dealt = true, this.slots.forEach((e3, t2) => {
      e3.c.setAlpha(1), !o() && s2 < this.cards.length && O(e3, { ms: 320, delay: t2 * 45, ease: H, scale0: 0.7, dy0: -18 });
    })), s2 !== r2.shown) {
      if (this.cards.length <= 10) for (let e3 = r2.shown; e3 < s2; e3++) this.slots[e3]?.flip(false);
      r2.shown = s2;
    }
    if (c2 !== r2.tease && (c2 >= 0 && this.slots[c2]?.tease(), r2.tease = c2), l2 !== r2.flash && (r2.flash = l2, this.flash.fire(0, 150)), u2 !== r2.big && (r2.big = u2, this.showSplash(u2)), this.rv.c.setVisible(!u2), d2 !== r2.done || d2) {
      r2.done = d2, this.hint.shown = !d2, this.acts.shown = d2;
      let e3 = d2 && this.o.line ? this.o.line() : ``;
      if (this.line.shown = !!e3, this.line.text = e3, this.o.again && this.cost && this.lack && this.again && this.againTx) {
        let e4 = this.o.again.cost(), r3 = a.wallet.ngoc, i3 = e4.ngoc > r3;
        this.cost.set(e4, r3), this.lack.shown = i3, this.cost.shown = !i3, this.again.set({ variant: i3 ? `grey` : `gold` }), this.lack.text = t(`ui.kit.lackN`, { n: n(e4.ngoc - r3), item: t(`ui.money.ngoc`) }), this.againFit();
      }
      if (this.extra && this.o.extra) {
        let e4 = this.o.extra();
        this.extra.shown = !!e4, e4 && (this.extraGo = e4.go, this.extra.set({ icon: e4.icon, text: e4.text, disabled: !!e4.disabled, reason: e4.reason }));
      }
      this.root.dirty();
    }
  }
  showSplash(e2) {
    if (this.splash &&= (this.scrim.remove(this.splash), null), !e2) return;
    let n2 = this.root, i2 = this.scene, a2 = r.short, u2 = i2.scale.width / n2.k, m2 = i2.scale.height / n2.k, _2 = Math.min(i2.scale.width, i2.scale.height) / s, v2 = this.splash = this.scrim.add(new h(n2, { abs: { x: 0, y: 0 }, w: u2, h: m2, dir: `col`, align: `center`, justify: `center`, gap: 6 }));
    v2.add(new d(n2, { abs: { x: 0, y: 0 }, w: u2, h: m2 }, `kd-splash`, { r: 0, fill: g(0.82) }));
    let b2 = Math.min(_2 * 0.9, 720), S2 = v2.add(new x(n2, { abs: { x: u2 / 2 - b2 / 2, y: m2 * 0.45 - b2 / 2 }, w: b2, h: b2 }, (e3, t2, n3) => {
      let r2 = e3.createRadialGradient(n3 / 2, n3 / 2, 0, n3 / 2, n3 / 2, n3 / 2);
      r2.addColorStop(0, f(l.gold200, 0.55)), r2.addColorStop(0.7, f(l.gold200, 0)), e3.fillStyle = r2, e3.fillRect(0, 0, n3, n3);
    })), C2 = _2 * 0.3, w2 = v2.add(new M(n2, { abs: { x: u2 / 2 - C2 * 1.3, y: m2 * 0.45 - C2 * 1.3 } }, { size: C2, border: 4, color: l.gold300 })), T2 = a2 ? 150 : 290, k2 = Math.min(480, i2.scale.width / s * 0.8), A2 = v2.add(new h(n2, { w: k2, h: T2 }));
    U(n2, A2, e2, a2 ? 126 : 246, k2, T2);
    let j2 = u2 - 32, N2 = v2.add(new y(n2, {}, { px: n2.fs(`x3`), weight: 700, color: l.gold200, align: `center` }, 1.25, 0, this.o.splash));
    N2.setLetterSpacing(0.06 * n2.fs(`x3`)), N2.setWrap(j2), N2.t.setShadow(0, 2 * c(), l.gold700, 0);
    let P2 = v2.add(new y(n2, {}, { px: n2.fs(`xl`), weight: 700, color: `#ffffff`, align: `center` }, 1.3, 0, e2.name));
    P2.setWrap(j2), P2.t.setShadow(0, 2 * c(), g(0.9), 6 * c()), v2.add(new p(n2, {}, { px: n2.fs(`xs`), weight: 500, color: l.gold100 }, t(r.touch ? `ui.kd.tapGo` : `ui.kd.clickGo`))).c.setAlpha(0.85), this.root.layout(true), !o() && (S2.c.setAlpha(0), i2.tweens.add({ targets: S2.c, alpha: 1, duration: 600, ease: `Quad.easeOut` }), w2.fire(80, 1200), O(A2, { ms: 550, ease: D.pop, scale0: 0.5, dy0: 30 }), O(N2, { ms: 500, delay: 120, ease: E(0.2, 1.6, 0.4, 1), scale0: 0.5, dy0: 30 }), O(P2, { ms: 500, delay: 250, ease: D.out, scale0: 0.5, dy0: 30 }));
  }
  tap() {
    this.run.tap();
  }
  close() {
    this.stops.forEach((e2) => e2()), this.stops = [], this.root.destroy();
  }
}, q = class {
  reveal = null;
  queued = false;
  run;
  alive;
  make;
  constructor(e2, t2, n2) {
    this.run = e2, this.alive = t2, this.make = n2;
  }
  cards() {
    let e2 = this.run();
    return e2.sparkCards ?? e2.cards;
  }
  sync() {
    let e2 = this.cards();
    if (!e2) {
      this.close();
      return;
    }
    if (this.reveal?.cards === e2) {
      this.reveal.sync();
      return;
    }
    this.queued || (this.queued = true, queueMicrotask(() => {
      this.queued = false, this.open();
    }));
  }
  open() {
    let e2 = this.cards();
    e2 && this.reveal?.cards !== e2 && this.alive() && (this.reveal?.close(), this.reveal = this.make(e2));
  }
  tap() {
    this.reveal?.tap();
  }
  close() {
    this.reveal?.close(), this.reveal = null;
  }
};
export { q as n, K as t };
