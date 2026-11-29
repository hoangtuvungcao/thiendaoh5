// Thiên Kiếp Lục — src/game/core/nav.js
import "./rolldownRuntime.js";
import { n as e } from "../data/artIndex.js";
import { v as t, y as n } from "./i18nTranslator.js";
import { d as r } from "./responsiveUiScaler.js";
import { P as i } from "../hud/BossDamageRankingHud.js";
import { n as a, t as o } from "../engine/motion.js";
import "./assets.js";
import { t as s } from "../engine/phaser.js";
import { K as c, M as l, Q as u, V as d, X as f, a as p, dt as m, i as h, n as g, r as _, rt as v, tt as y, ut as b, z as x } from "../ui/canvasFlexLayoutNode.js";
import { r as S } from "../ui/parts.js";
import { v as C } from "../ui/layout.js";
import { M as w, P as T, S as E, _ as D, c as O, n as k, s as A, t as j, u as M, v as N, x as P, y as ee } from "../ui/pop.js";
import { a as F, r as I, t as L } from "../ui/scroll.js";
import { A as R, M as z } from "../ui/canvasButtonsAndInputs.js";
import { Q as B, U as V, W as H } from "../ui/window.js";
import { fi as U, vi as W, yi as G } from "../data/itemsAndEquipmentCatalog.js";
s();
var K = class extends _ {
  im;
  constructor(e2, t2, n2) {
    super(e2, t2), this.im = this.scene.add.image(0, 0, n2).setOrigin(0, 0), this.c.add(this.im);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    super.paint(), this.im.setDisplaySize(Math.max(1, this.w * this.k), Math.max(1, this.h * this.k));
  }
};
function q(e2, t2, n2, r2, i2) {
  if (e2.textures.exists(t2)) return t2;
  let a2 = e2.textures.createCanvas(t2, Math.max(1, Math.ceil(n2)), Math.max(1, Math.ceil(r2)));
  return i2(a2.context), a2.refresh(), t2;
}
var J = (e2, t2, n2 = u.navy800) => q(e2, `ui:ddcaret${n2 === u.navy800 ? `` : n2}@${t2.toFixed(3)}`, 10 * t2, 7 * t2, (e3) => {
  let r2 = 0.8333333333333334 * t2, i2 = (7 * t2 - 8 * r2) / 2;
  e3.strokeStyle = n2, e3.lineWidth = 2.2 * r2, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(1 * r2, i2 + 1 * r2), e3.lineTo(6 * r2, i2 + 6 * r2), e3.lineTo(11 * r2, i2 + 1 * r2), e3.stroke();
}), te = f(v.md + 1, c), Y = (e2, t2, n2, r2) => {
  if (n2.startsWith(`flag:`)) {
    let r3 = n2.slice(5);
    return new E(e2, { w: t2, h: Math.round(t2 * 2 / 3), shrink: 0 }, (e3, t3, n3, a2) => i(e3, r3, 0, 0, n3, a2), 0, () => `oflag|${r3}`);
  }
  return n2.includes(`/`) ? new p(e2, { w: t2, h: t2 }).src(`ui:opt:${n2}`, n2) : new S(e2, t2, n2, r2);
}, X = class extends _ {
  bg;
  face;
  on;
  tx;
  sub = null;
  ic;
  ck;
  constructor(e2, [, n2, r2, i2], a2, o2 = {}) {
    let s2 = t.narrow;
    super(e2, { dir: `row`, align: `center`, justify: `between`, gap: s2 ? 8 : 10, minH: o2.size?.minH ?? (t.touch ? z(e2, 34, 44) : o2.sub ? 52 : 42), pad: s2 ? [5, 10] : [6, 14] }), this.on = a2, this.face = this.add(new h(e2, { abs: { x: 0, y: 0 } }, a2 ? `mr-on` : `mr-off`, a2 ? H.gold.on : H.gold.off)), this.bg = this.add(new h(e2, { abs: { x: 0, y: 0 } }, `mr-hov`, { r: v.lg, fill: `rgba(255,255,255,0.45)` })), this.bg.shown = false, this.ic = r2 ? o2.size?.icon ?? (s2 ? C(26) : 30) : 0, this.ck = s2 ? C(18) : 22, r2 && this.add(Y(e2, this.ic, r2, i2));
    let c2 = o2.danger ? u.rose600 : a2 ? H.gold.ink[1] : u.ink900, l2 = new U(e2, o2.size?.text ?? e2.fs(`md`), 800, c2, n2, 1.25);
    if (o2.sub) {
      let t2 = this.add(new _(e2, { dir: `col`, align: `start`, gap: 1, grow: 1, shrink: 1 }));
      this.tx = t2.add(l2), this.sub = t2.add(new U(e2, e2.fs(`xs`), 500, u.ink600, o2.sub, 1.3));
    } else this.tx = this.add(l2), this.tx.lay.grow = 1;
    a2 && this.add(new S(e2, this.ck, `check-mark`));
  }
  hover(e2) {
    this.bg.shown = e2 && !this.on;
  }
  set text(e2) {
    this.tx.text = e2;
  }
  arrange(e2, n2, r2, i2) {
    let a2 = t.narrow ? 20 : 28, o2 = t.narrow ? 8 : 10, s2 = r2 - a2 - (this.ic ? this.ic + o2 : 0) - (this.on ? this.ck + o2 : 0), c2 = this.tx.flow(s2), l2 = this.sub?.flow(s2) ?? false;
    (c2 || l2) && G(this);
    for (let e3 of [this.face, this.bg]) e3.lay.w = r2, e3.lay.h = i2, e3.measure();
    super.arrange(e2, n2, r2, i2);
  }
}, ne = class extends _ {
  o;
  face;
  ic;
  tx;
  caret;
  fn;
  menu = null;
  constructor(e2, n2, r2, i2 = () => {
  }) {
    super(e2, { dir: `row`, align: `center`, gap: 6, minW: 120, minH: t.touch ? z(e2, 28, 32) : 30, pad: [2, 34, 2, 12], ...n2 }), this.o = { width: 220, action: false, ...r2 }, this.fn = i2;
    let a2 = r2.wrap, o2 = !!a2?.bare;
    this.face = this.add(new h(e2, { abs: { x: -1, y: -1 } }, `dd-face2`, te)), this.face.shown = !o2, this.ic = this.add(new _(e2, { dir: `row`, align: `center`, shrink: 0 })), this.tx = this.add(a2 ? new w(e2, { shrink: 1 }, { px: a2.px, weight: 700, color: o2 ? `#ffffff` : u.ink900, ...o2 && { halo: u.navy900, stroke: 2.5, shadowY: 0 } }, 1.3, a2.lines) : new g(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 700, color: u.ink900 }, ``)), a2 && this.tx.setWrap(a2.w), this.caret = this.add(new K(e2, { w: 10, h: 7 }, J(this.scene, this.k, o2 ? `#ffffff` : u.navy800))), this.onTap(() => this.open()), this.sync();
  }
  get value() {
    return this.o.value;
  }
  set value(e2) {
    e2 !== this.o.value && (this.o.value = e2, this.sync());
  }
  set options(e2) {
    let t2 = e2.length === this.o.options.length && e2.every((e3, t3) => e3[0] === this.o.options[t3][0] && e3[2] === this.o.options[t3][2] && e3[3] === this.o.options[t3][3]);
    if (this.o.options = e2, this.sync(), this.menu) {
      if (!t2) {
        A(this.menu.root);
        return;
      }
      this.menu.rows.forEach((t3, n2) => {
        t3.text = e2[n2][1];
      });
    }
  }
  sync() {
    let e2 = this.o.action ? this.o.options[0] : this.o.options.find(([e3]) => e3 === this.o.value), t2 = e2?.[1] ?? this.o.label ?? ``, n2 = this.o.wrap?.split;
    this.tx.text = n2 ? t2.split(n2).join(`
`) : t2, this.tx.t.setAlpha(e2 ? 1 : 0.55), this.ic.clear(), e2?.[2] && this.ic.add(Y(this.root, C(20), e2[2], e2[3])), this.ic.shown = !!e2?.[2];
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2 + 2, this.face.lay.h = r2 + 2, this.face.measure(), this.caret.lay.abs = this.o.wrap?.bare ? { r: 0, y: r2 - 8 } : { r: 9, y: (r2 - 7) / 2 }, super.arrange(e2, t2, n2, r2);
  }
  open() {
    let e2 = this.scene, r2 = F(this), i2 = null, s2 = null, c2 = [], l2 = M(e2, r2, (a2, o2) => {
      let u3 = o2.k, f2 = e2.scale.width / u3, p2 = e2.scale.height / u3, m2 = t.narrow ? Math.min(420, f2 * 0.82) : Math.min(Math.max(o2.screen ? this.o.width : d(this.o.width), Math.round(r2.w / u3)), f2 - 16), g2 = t.touch ? z(o2, 28, 36) : 34, v2 = this.o.options.length, y2 = Math.min(n.h, n.vv) * (e2.scale.height / n.h) / u3, b2 = t.narrow ? y2 * (t.short ? 0.86 : 0.72) : Math.min(p2, y2) - 16, x2 = v2 * g2 + (v2 - 1) + 12 > b2;
      a2.lay.w = m2, a2.lay.align = `stretch`;
      let S2 = a2.add(new h(o2, { dir: `col`, align: `stretch`, pad: 10, grow: 1 }, `pop-face`, j)), C2 = S2;
      x2 ? (i2 = S2.add(new I(o2, { h: b2 - 20 }, { content: { dir: `col`, align: `stretch`, gap: 6 } })), C2 = i2.content) : C2 = S2.add(new _(o2, { dir: `col`, align: `stretch`, gap: 6 }));
      for (let e3 of this.o.options) {
        let t2 = e3[0], n2 = !this.o.action && t2 === this.o.value, r3 = C2.add(new X(o2, e3, n2, { sub: e3[4] }));
        c2.push(r3), n2 && (s2 = r3), r3.onTap(() => {
          if (A(l2), this.o.action) {
            this.fn(t2);
            return;
          }
          this.value = t2, this.fn(t2);
        }), W(r3, (e4) => r3.hover(e4));
      }
    }, this.o.width, { align: `start`, over: this.root, dim: false });
    this.menu = { root: l2, rows: c2 }, l2.top.c.once(`destroy`, () => {
      this.menu?.root === l2 && (this.menu = null);
    });
    let u2 = i2;
    u2 && s2 && u2.reveal(s2, true), a() || (l2.holder.setAlpha(0).setY(-6 * l2.k), e2.tweens.add({ targets: l2.holder, alpha: 1, y: 0, duration: o.pop - 30, ease: `Cubic.easeOut` }));
  }
};
function re(e2, n2, r2, i2 = 250, a2) {
  i2 = Math.min(d(i2 * (t.narrow ? 1 : 1.12)), e2.scale.width / l() - 16);
  let o2;
  return M(e2, n2, (e3, n3) => {
    e3.lay.align = `stretch`;
    let s2 = e3.add(new h(n3, { dir: `col`, align: `stretch`, gap: 6, pad: 10, grow: 1 }, `pop-face`, j));
    if (a2?.title) {
      let e4 = s2.add(new _(n3, { dir: `row`, align: `center`, justify: `between`, gap: 6, pad: [2, 4, 4, 6] })), r3 = a2.lead || a2.sub ? e4.add(new _(n3, { dir: `row`, align: `center`, gap: 8, grow: 1, shrink: 1 })) : e4;
      a2.lead && r3.add(a2.lead(n3));
      let i3 = a2.sub ? r3.add(new _(n3, { dir: `col`, align: `start`, gap: 0, shrink: 1 })) : r3;
      i3.add(new g(n3, { shrink: 1 }, { px: n3.fs(t.short ? `x2` : `xl`), weight: 800, color: y.title }, a2.title)), a2.sub && i3.add(new g(n3, { shrink: 1 }, { px: n3.fs(`sm`), weight: 700, color: a2.subColor ?? y.sub }, a2.sub)), a2.help?.length && e4.add(new V(n3, {}, a2.title, a2.help, t.narrow ? 26 : 30)), a2.close && e4.add(new k(n3, {}, () => O()));
    }
    if (a2?.loading) for (let e4 = 0; e4 < 2; e4++) s2.add(new h(n3, { h: 42, w: i2 - 20 }, `mi-skel`, { r: v.lg, fill: u.sky200 }));
    for (let e4 of r2) {
      let t2 = s2.add(new X(n3, [e4.label, e4.label, e4.icon], !!e4.checked, { sub: e4.sub, danger: e4.danger, size: a2?.row?.(n3) }));
      t2.onTap(() => {
        O(), e4.onTap();
      }), W(t2, (e5) => t2.hover(e5));
    }
    a2?.tail && (o2 = N(e3, n3));
  }, i2, { dim: false, ...a2?.tail && { gap: 11, placed: (...e3) => o2?.(...e3) } });
}
var ie = `medal:`;
function ae(t2, n2, r2) {
  let i2 = new _(t2, { w: n2, h: n2, shrink: 0 }), a2 = Math.max(2, Math.round(n2 * 0.07));
  return i2.add(new h(t2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, `nav-medal-bare@${n2}`, { r: n2 / 2, fill: `#ffffff`, drop: [[1, 0, m(0.12)]] })), i2.add(new ee(t2, { abs: { x: a2, y: a2 }, w: n2 - a2 * 2, h: n2 - a2 * 2 }, e(r2), { r: (n2 - a2 * 2) / 2, zoom: 1.5, saturate: 1.1 })), i2;
}
var Z = { r: v.lg, fill: [[0, `#ffffff`], [1, u.sky150]], drop: [[2, 0, m(0.18)], [2, 3, m(0.12)]] }, Q = { r: v.lg, fill: [[0, `#fff3cf`], [0.55, u.gold200], [1, u.gold300]], gloss: [0.45, `rgba(255,255,255,0.6)`, `rgba(255,255,255,0)`], drop: [[2, 0, m(0.25)], [0, 14, b(u.gold300, 0.55)]] };
function oe(e2, t2, n2, r2, i2, a2, o2 = Math.round(r2 * 0.45)) {
  let s2 = o2, c2 = a2 - 4;
  e2.setSkin(`${n2 ? `nav-on` : `nav-plate`}@${c2}`, { ...n2 ? Q : Z, h: c2 });
  for (let n3 of [e2, t2]) n3.lay.abs = { x: s2, y: 2 }, n3.lay.w = i2 - s2, n3.lay.h = c2, n3.measure();
}
var se = 74, $ = () => t.short ? `sm` : `md`, ce = class extends _ {
  id;
  plate;
  hov;
  ic;
  dot;
  lock;
  tx;
  sub = null;
  line = null;
  stack = false;
  rowSub = null;
  s;
  isOn = false;
  isDim = false;
  sx = null;
  locked = ``;
  fit;
  disc = null;
  ring = null;
  si = 0;
  flat = false;
  constructor(e2, n2, i2, a2 = false, o2 = se, s2 = false, c2 = false, l2 = false, d2, f2 = false, p2 = 2) {
    let m2 = !a2 && !d2 && !f2, y2 = (c2 || !!e2.framed) && !i2 && !a2 && !t.narrow && !m2, D2 = (t2) => t2 * x() * r() / e2.k, O2 = d2 ? d2.s : m2 ? i2 ? l2 ? D2(24) : 26 : t.short ? D2(22) : 28 : i2 ? l2 ? D2(26) : 34 : a2 ? t.narrow && !t.short ? z(e2, 30, 30) : 34 : t.short ? D2(22) : y2 ? 38 : 44, k2 = i2 && t.narrow && !t.short, A2 = d2 ? d2.h : y2 ? 46 : l2 && i2 ? D2(40) : t.short && !i2 && !a2 ? D2(26) : k2 ? Math.max(40, 28 * x() / e2.k) : O2 < 44 ? 40 : 44;
    if (super(e2, a2 ? { dir: `col`, align: `center`, gap: 1, w: o2, pad: [5, 3, 4, 3] } : { dir: `row`, align: `center`, gap: 8, minH: A2, pad: [2, 12, 2, d2 ? d2.tx : O2 + (m2 ? 18 : 10)] }), this.id = n2[0], this.s = O2, this.padL = d2 ? d2.tx : O2 + (m2 ? 18 : 10), this.flat = m2, this.stack = a2, this.rowH = A2, this.fit = d2, this.plate = this.add(new h(e2, { abs: { x: 0, y: 0 } }, ``, null)), this.hov = this.add(new h(e2, { abs: { x: 0, y: 0 } }, `nav-hov`, { r: v.lg, fill: b(u.sky300, 0.35) })), this.hov.shown = false, f2 && !a2 && (this.si = Math.round(O2 * 0.66), this.disc = this.add(new h(e2, { abs: { x: 0, y: 0 }, w: O2, h: O2 }, ``, null)), this.ring = this.add(new P(e2, { abs: { x: 0, y: 0 }, w: O2, h: O2 }, { color: u.jade500, width: 8, track: b(u.sky300, 0.4) }))), this.ic = this.add(n2[2].startsWith(ie) ? ae(e2, O2, n2[2].slice(6)) : new S(e2, this.si || O2, n2[2])), a2 || (this.ic.lay.abs = { x: 0, y: 0 }), this.sealFace(false), a2) {
      let t2 = new w(e2, {}, { px: e2.fs(`xs`), weight: 800, color: u.ink700, align: `center` }, 1.15, p2, n2[1]);
      t2.setWrap(o2 - 6), T(t2, e2.fs(`xs`), o2 - 10, 0.7), this.tx = this.add(t2);
    } else {
      let t2 = !i2 && n2[3] ? this.add(new _(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })) : null;
      t2 && (this.line = t2.add(new _(e2, { dir: `row`, align: `center`, gap: 8 })));
      let r2 = this.line ?? this;
      s2 ? (this.tx = r2.add(new U(e2, d2?.fs ?? e2.fs(k2 ? `lg` : $()), 800, y2 ? u.ink900 : u.ink700, n2[1], d2?.lh ?? 1.2)), this.tx.lay.grow = 1) : this.tx = r2.add(new g(e2, { grow: 1, shrink: 1 }, { px: e2.fs(k2 ? `lg` : $()), weight: 800, color: y2 ? u.ink900 : u.ink700 }, n2[1])), t2 && (this.sub = t2.add(new U(e2, d2?.sub ?? e2.fs(`xs`), 600, u.ink500, n2[3], d2?.lh ?? 1.2))), i2 && n2[3] !== void 0 && (this.rowSub = this.add(new g(e2, { shrink: 0 }, { px: e2.fs(`xs`), weight: 800, color: u.ink500 }, n2[3].trim())), this.rowSub.shown = !!n2[3].trim());
    }
    i2 && (this.sx = this.add(new w(e2, {}, { px: e2.fs(`xs`), weight: 800, color: u.ink700, align: `center` }, 1.15, 2, n2[1])), this.sx.shown = false), this.dot = this.add(new E(e2, { w: 9, h: 9, abs: { x: 0, y: 0 } }, (e3, t2, n3) => {
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 + 2 * t2, 0, Math.PI * 2), e3.fill(), e3.fillStyle = u.rose500, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2, 0, Math.PI * 2), e3.fill();
    }, 2)), this.dot.shown = false, this.lock = (this.line ?? this).add(new S(e2, C(13), `padlock`, u.ink500)), this.lock.shown = false, a2 && (this.lock.lay.abs = { x: 0, y: 3 });
  }
  set on(e2) {
    if (e2 !== this.isOn) {
      this.isOn = e2;
      for (let t2 of [this.tx, this.sx]) t2?.style({ color: e2 ? u.gold900 : u.ink700 });
      e2 && (this.hov.shown = false), this.root.dirty();
    }
  }
  set badge(e2) {
    this.dot.shown = e2 && !this.locked;
  }
  setSub(e2, t2) {
    let n2 = false;
    for (let r2 of [this.sub, this.rowSub]) r2 && (r2.text !== e2 && (r2.text = e2, r2.shown = !!e2 && (r2 !== this.rowSub || !this.stack), n2 = true), t2 && r2.style({ color: t2 }));
    return n2;
  }
  setLock(e2) {
    this.locked = e2, this.lock.shown = !!e2 || this.isDim, this.c.setAlpha(e2 ? 0.55 : 1), e2 && (this.dot.shown = false), this.sealFace(!!e2);
  }
  sealFace(e2) {
    if (!this.disc) return;
    let t2 = this.s;
    this.disc.setSkin(`nav-seal${e2 ? `-stone` : ``}@${t2}`, { r: t2 / 2, fill: e2 ? [[0, `#eef0f3`], [1, `#c9ced6`]] : [[0, `#ffffff`], [1, u.sky100]], drop: [[1, 0, m(0.16)], [1, 2, m(0.1)]] }), this.ring && (this.ring.shown = !e2);
  }
  set progress(e2) {
    this.ring?.set(e2, false, 72);
  }
  set dim(e2) {
    this.isDim = e2, this.ic.c.setAlpha(e2 ? 0.45 : 1), this.lock.shown = e2 || !!this.locked;
  }
  hover(e2) {
    this.hov.shown = e2 && !this.isOn;
  }
  padL;
  rowH;
  snug() {
    this.padL -= 4, this.lay.pad = [2, 8, 2, this.padL];
  }
  fullW() {
    return this.tx.measure(), this.rowSub?.measure(), this.padL + this.tx.mw + 12 + (this.rowSub?.shown ? 8 + this.rowSub.mw : 0) + (this.lock.shown ? 8 + this.lock.mw : 0);
  }
  fold(e2) {
    let t2 = e2 > 0, n2 = this.sx;
    n2.shown !== t2 && (n2.shown = t2, this.tx.shown = !t2, this.stack = t2, this.rowSub && (this.rowSub.shown = !t2 && !!this.rowSub.text), Object.assign(this.lay, t2 ? { dir: `col`, justify: `start`, gap: 1, minH: void 0, pad: [5, 3, 4, 3] } : { dir: `row`, justify: void 0, gap: 8, minH: this.rowH, pad: [2, 12, 2, this.padL] }), this.ic.lay.abs = t2 ? void 0 : { x: 0, y: 0 }, this.lock.lay.abs = t2 ? { x: 3, y: 3 } : void 0), this.lay.w = t2 ? e2 : void 0;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.s, a2 = this.fit?.ix ?? (this.flat ? 8 : 2);
    if (this.stack) {
      let a3 = r2 - 2;
      this.plate.setSkin(`${this.isOn ? `nav-on` : `nav-plate`}@${a3}`, { ...this.isOn ? Q : Z, h: a3 });
      for (let e3 of [this.plate, this.hov]) e3.lay.abs = { x: 0, y: 1 }, e3.lay.w = n2, e3.lay.h = a3, e3.measure();
      this.dot.lay.abs = { x: (n2 + i2) / 2 - 8, y: 4 }, this.sx === null && (this.lock.lay.abs = { x: n2 - this.lock.mw - 3, y: 3 }), super.arrange(e2, t2, n2, r2);
      return;
    }
    oe(this.plate, this.hov, this.isOn, i2, n2, r2, this.fit || this.disc || this.flat ? 0 : void 0), this.plate.shown = this.isOn;
    let o2 = n2 - this.padL - 12, s2 = this.lock.shown ? 8 + this.lock.mw : 0, c2 = this.tx instanceof U && this.tx.flow(o2 - s2), l2 = !!this.sub?.flow(o2);
    (c2 || l2) && G(this);
    let u2 = (r2 - i2) / 2, d2 = (i2 - (this.si || i2)) / 2;
    for (let e3 of [this.disc, this.ring]) e3 && (e3.lay.abs = { x: a2, y: u2 });
    this.ic.lay.abs = { x: a2 + d2, y: u2 + d2 }, this.dot.lay.abs = { x: a2 + i2 - 10, y: (r2 - i2) / 2 + 1 }, super.arrange(e2, t2, n2, r2);
  }
}, le = class extends _ {
  o;
  btns = [];
  sc = null;
  list;
  want = true;
  glide = false;
  seen = -1;
  fn;
  constructor(e2, n2, r2, i2 = () => {
  }) {
    let a2 = !!r2.row, o2 = r2.fit?.gap ?? (t.short ? 4 : 6), s2 = r2.stack ? 0 : 168;
    super(e2, a2 || r2.fill ? { dir: `col`, align: `stretch`, ...r2.fill ? { minW: s2 } : {}, ...n2 } : { dir: `col`, align: `stretch`, gap: o2, minW: s2, ...n2 });
    let c2 = r2.strip ?? (a2 && t.narrow && !t.short);
    this.o = { ...r2, row: a2, strip: c2, fade: r2.fade ?? u.sky100 }, this.fn = i2, this.tablist = true, a2 ? (this.sc = this.add(new L(e2, {}, { axis: `x`, bar: false, content: { dir: `row`, gap: 6, pad: [4, 2], align: `center` } }, c2 ? { kind: `shade`, fade: this.o.fade, chev: !!r2.tap, lead: false } : { kind: `mask`, fade: this.o.fade })), this.list = this.sc.content) : r2.fill ? (this.sc = this.add(new I(e2, { grow: 1, shrink: 1 }, { contain: true, content: { dir: `col`, align: `stretch`, gap: o2, pad: [0, 6, 0, 0] } })), this.list = this.sc.content) : this.list = this;
    // Portrait row artwork stays compact; its camera reserves the full touch height.
    a2 && t.touch && t.narrow && !t.short && (this.sc.lay.minH = Math.ceil(46 * x() / e2.k + 8));
    for (let t2 of r2.items) {
      let n3 = !a2 && !r2.stack ? r2.heads?.[t2[0]] : void 0;
      n3 && B(this.list.add(new _(e2, { dir: `col`, align: `stretch`, pad: [this.btns.length ? 8 : 0, 4, 2, 4] })), n3, void 0, { px: e2.fs($()), pip: 9 });
      let i3 = this.list.add(new ce(e2, t2, a2, !a2 && !!r2.stack, r2.stackWidth, !a2 && !r2.stack && !!r2.wrap, !!r2.big, a2 && !!r2.tap, a2 ? void 0 : r2.fit, !!r2.seal, r2.stackLines));
      a2 && r2.snug && (i3.snug(), this.list.lay.gap = 4), i3.onTap(() => {
        if (i3.locked) {
          D(this.scene, F(i3), t2[1], i3.locked);
          return;
        }
        if (this.o.value === t2[0]) {
          this.o.retap?.(t2[0]);
          return;
        }
        this.glide = true, this.value = t2[0], this.fn(t2[0]);
      }), W(i3, (e3) => i3.hover(e3)), this.btns.push(i3);
    }
    this.refresh();
  }
  get value() {
    return this.o.value;
  }
  set value(e2) {
    e2 !== this.o.value && (this.o.value = e2, this.want = true, this.refresh());
  }
  status(e2, t2, n2) {
    this.btns.find((t3) => t3.id === e2)?.setSub(t2, n2) && this.root.dirty();
  }
  refresh() {
    for (let e2 of this.btns) e2.dim = !!this.o.dim?.(e2.id), e2.setLock(this.o.lock?.(e2.id) ?? ``), e2.on = e2.id === this.o.value, e2.badge = !!this.o.dot?.(e2.id), this.o.seal && (e2.progress = this.o.seal(e2.id));
    this.root.dirty();
  }
  intrinsic() {
    let [e2, t2] = super.intrinsic();
    return this.o.fill && !this.o.row ? [e2, Math.min(t2, 160)] : [e2, t2];
  }
  arrange(e2, t2, n2, r2) {
    if (this.o.row) {
      let e3 = this.btns.length, t3 = !this.o.strip && this.btns.reduce((e4, t4) => e4 + t4.fullW(), 0) + 6 * (e3 - 1) + 4 > n2 + 1, r3 = t3 ? R(this.btns.map((e4) => e4.sx), n2 - 4 - 6 * (e3 - 1), 6, 40) : [];
      this.list.lay.align = t3 ? `stretch` : `center`, this.btns.forEach((e4, t4) => e4.fold(r3[t4] ?? 0)), this.list.measure();
    }
    super.arrange(e2, t2, n2, r2);
    let i2 = this.sc ? this.o.row ? this.sc.w : this.sc.h : 0;
    if (this.sc && this.sc.w && (this.want || Math.abs(i2 - this.seen) > 0.5)) {
      this.want = false, this.seen = i2;
      let e3 = this.btns.find((e4) => e4.id === this.o.value);
      e3 && (this.o.strip ? this.sc.snapReveal(e3, this.btns, this.glide) : this.o.row ? this.sc.scrollTo(e3.x - (this.sc.w - e3.w) / 2, this.glide) : this.sc.reveal(e3, true, this.glide));
    }
    this.glide = false;
  }
}, ue = class extends _ {
  intrinsic() {
    let [e2, t2, n2, r2] = this.pads(), i2 = this.lay.gap ?? 0, a2 = this.kids.filter((e3) => e3.shown && !e3.lay.abs);
    for (let e3 of a2) e3.measure();
    let o2 = (this.lay.w ?? this.w) - r2 - t2;
    if (o2 <= 0) return [a2.reduce((e3, t3, n3) => e3 + t3.mw + (n3 ? i2 : 0), 0) + r2 + t2, Math.max(0, ...a2.map((e3) => e3.mh)) + e2 + n2];
    let s2 = this.lines(o2);
    return [o2 + r2 + t2, s2.reduce((e3, t3, n3) => e3 + t3.h + (n3 ? i2 : 0), 0) + e2 + n2];
  }
  pads() {
    let e2 = this.lay.pad ?? 0;
    return typeof e2 == `number` ? [e2, e2, e2, e2] : e2.length === 2 ? [e2[0], e2[1], e2[0], e2[1]] : e2;
  }
  lines(e2) {
    let t2 = this.lay.gap ?? 0, n2 = [], r2 = null;
    for (let i2 of this.kids) {
      if (!i2.shown || i2.lay.abs) continue;
      let a2 = Math.min(i2.mw, e2);
      (!r2 || r2.w + t2 + a2 > e2 + 0.01) && (r2 = { kids: [], h: 0, w: -t2 }, n2.push(r2)), r2.kids.push(i2), r2.w += t2 + a2, r2.h = Math.max(r2.h, i2.mh);
    }
    return n2;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.w;
    super.arrange(e2, t2, n2, r2);
    let [a2, , , o2] = this.pads(), s2 = this.lay.gap ?? 0, c2 = n2 - o2 - this.pads()[1], l2 = a2;
    for (let e3 of this.lines(c2)) {
      let t3 = o2;
      for (let n3 of e3.kids) {
        let r3 = Math.min(n3.mw, c2);
        n3.arrange(t3, l2 + (e3.h - n3.mh) / 2, r3, n3.mh), t3 += r3 + s2;
      }
      l2 += e3.h + s2;
    }
    Math.abs(i2 - n2) > 0.5 && G(this);
  }
}, de = class extends _ {
  row;
  constructor(e2, n2, r2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, ...n2 }), this.row = r2.wrap && !t.narrow ? this.add(new ue(e2, { gap: 4, pad: [3, 2] })) : this.add(new L(e2, {}, { axis: `x`, bar: false, content: { dir: `row`, gap: 4, pad: [3, 2], align: `center` } }, { kind: `shade`, fade: r2.fade ?? u.sky100, chev: r2.chev })).content;
  }
};
export { re as i, ne as n, le as r, de as t };
