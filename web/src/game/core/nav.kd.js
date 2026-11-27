// Thiên Kiếp Lục — src/game/core/nav.kd.js
import "./rolldownRuntime.kd.js";
import { n as e } from "../data/artIndex.kd.js";
import { v as t, y as n } from "./t.kd.js";
import { d as r } from "./uiScale.kd.js";
import { P as i } from "../hud/dmgRank.kd.js";
import { i as a, r as o } from "../engine/dpr.js";
import "./assets.kd.js";
import { t as s } from "../engine/phaser.kd.js";
import { L as c, W as l, Y as u, Z as d, a as f, c as p, et as m, i as h, k as g, lt as _, n as v, nt as y, r as b, ut as x, v as S, z as C } from "../ui/node.kd.js";
import { r as w } from "../ui/parts.kd.js";
import { v as T } from "../ui/layout.kd.js";
import { I as E, M as D, P as O, S as k, _ as A, c as j, n as ee, s as M, t as N, u as P, v as F, x as te, y as ne } from "../ui/pop.kd.js";
import { a as I, r as L, t as R } from "../ui/scroll.kd.js";
import { A as z, O as re } from "../ui/controls.kd.js";
import { H as ie, U as B, Z as ae } from "../ui/window.kd.js";
import { bi as V, pi as H, yi as U } from "../data/item.kd.js";
s();
var W = class extends b {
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
function G(e2, t2, n2, r2, i2) {
  if (e2.textures.exists(t2)) return t2;
  let a2 = e2.textures.createCanvas(t2, Math.max(1, Math.ceil(n2)), Math.max(1, Math.ceil(r2)));
  return i2(a2.context), a2.refresh(), t2;
}
var K = (e2, t2, n2 = d.navy800) => G(e2, `kd-modern:ui:ddcaret${n2 === d.navy800 ? `` : n2}@${t2.toFixed(3)}`, 10 * t2, 7 * t2, (e3) => {
  let r2 = 0.8333333333333334 * t2, i2 = (7 * t2 - 8 * r2) / 2;
  e3.strokeStyle = n2, e3.lineWidth = 2.2 * r2, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(1 * r2, i2 + 1 * r2), e3.lineTo(6 * r2, i2 + 6 * r2), e3.lineTo(11 * r2, i2 + 1 * r2), e3.stroke();
}), q = u(y.md + 1, l), J = (e2, t2, n2, r2) => {
  if (n2.startsWith(`flag:`)) {
    let r3 = n2.slice(5);
    return new k(e2, { w: t2, h: Math.round(t2 * 2 / 3), shrink: 0 }, (e3, t3, n3, a2) => i(e3, r3, 0, 0, n3, a2), 0, () => `oflag|${r3}`);
  }
  return n2.includes(`/`) ? new f(e2, { w: t2, h: t2 }).src(`kd-modern:ui:opt:${n2}`, n2) : new w(e2, t2, n2, r2);
}, Y = class extends b {
  bg;
  face;
  on;
  tx;
  sub = null;
  ic;
  ck;
  constructor(e2, [, n2, r2, i2], a2, o2 = {}) {
    let s2 = t.narrow;
    super(e2, { dir: `row`, align: `center`, justify: `between`, gap: s2 ? 8 : 10, minH: o2.size?.minH ?? (t.touch ? z(e2, 34, 44) : o2.sub ? 52 : 42), pad: s2 ? [5, 10] : [6, 14] }), this.on = a2, this.face = this.add(new h(e2, { abs: { x: 0, y: 0 } }, a2 ? `mr-on` : `mr-off`, a2 ? B.gold.on : B.gold.off)), this.bg = this.add(new h(e2, { abs: { x: 0, y: 0 } }, `mr-hov`, { r: y.lg, fill: `rgba(255,255,255,0.45)` })), this.bg.shown = false, this.ic = r2 ? o2.size?.icon ?? (s2 ? T(26) : 30) : 0, this.ck = s2 ? T(18) : 22, r2 && this.add(J(e2, this.ic, r2, i2));
    let c2 = o2.danger ? d.rose600 : a2 ? B.gold.ink[1] : d.ink900, l2 = new H(e2, o2.size?.text ?? e2.fs(`md`), 800, c2, n2, 1.25);
    if (o2.sub) {
      let t2 = this.add(new b(e2, { dir: `col`, align: `start`, gap: 1, grow: 1, shrink: 1 }));
      this.tx = t2.add(l2), this.sub = t2.add(new H(e2, e2.fs(`xs`), 500, d.ink600, o2.sub, 1.3));
    } else this.tx = this.add(l2), this.tx.lay.grow = 1;
    a2 && this.add(new w(e2, this.ck, `check-mark`));
  }
  hover(e2) {
    this.bg.shown = e2 && !this.on;
  }
  set text(e2) {
    this.tx.text = e2;
  }
  arrange(e2, n2, r2, i2) {
    let a2 = t.narrow ? 20 : 28, o2 = t.narrow ? 8 : 10, s2 = r2 - a2 - (this.ic ? this.ic + o2 : 0) - (this.on ? this.ck + o2 : 0), c2 = this.tx.flow(s2), l2 = this.sub?.flow(s2) ?? false;
    (c2 || l2) && V(this);
    for (let e3 of [this.face, this.bg]) e3.lay.w = r2, e3.lay.h = i2, e3.measure();
    super.arrange(e2, n2, r2, i2);
  }
}, oe = class extends b {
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
    this.face = this.add(new h(e2, { abs: { x: -1, y: -1 } }, `dd-face2`, q)), this.face.shown = !o2, this.ic = this.add(new b(e2, { dir: `row`, align: `center`, shrink: 0 })), this.tx = this.add(a2 ? new D(e2, { shrink: 1 }, { px: a2.px, weight: 700, color: o2 ? `#ffffff` : d.ink900, ...o2 && { halo: d.navy900, stroke: 2.5, shadowY: 0 } }, 1.3, a2.lines) : new v(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 700, color: d.ink900 }, ``)), a2 && this.tx.setWrap(a2.w), this.caret = this.add(new W(e2, { w: 10, h: 7 }, K(this.scene, this.k, o2 ? `#ffffff` : d.navy800))), this.onTap(() => this.open()), this.sync();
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
        M(this.menu.root);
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
`) : t2, this.tx.t.setAlpha(e2 ? 1 : 0.55), this.ic.clear(), e2?.[2] && this.ic.add(J(this.root, T(20), e2[2], e2[3])), this.ic.shown = !!e2?.[2];
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2 + 2, this.face.lay.h = r2 + 2, this.face.measure(), this.caret.lay.abs = this.o.wrap?.bare ? { r: 0, y: r2 - 8 } : { r: 9, y: (r2 - 7) / 2 }, super.arrange(e2, t2, n2, r2);
  }
  open() {
    let e2 = this.scene, r2 = I(this), i2 = null, s2 = null, c2 = [], l2 = P(e2, r2, (a2, o2) => {
      let u3 = o2.k, d2 = e2.scale.width / u3, f2 = e2.scale.height / u3, p2 = t.narrow ? Math.min(420, d2 * 0.82) : Math.min(Math.max(o2.screen ? this.o.width : C(this.o.width), Math.round(r2.w / u3)), d2 - 16), m2 = t.touch ? z(o2, 28, 36) : 34, g2 = this.o.options.length, _2 = Math.min(n.h, n.vv) * (e2.scale.height / n.h) / u3, v2 = t.narrow ? _2 * (t.short ? 0.86 : 0.72) : Math.min(f2, _2) - 16, y2 = g2 * m2 + (g2 - 1) + 12 > v2;
      a2.lay.w = p2, a2.lay.align = `stretch`;
      let x2 = a2.add(new h(o2, { dir: `col`, align: `stretch`, pad: 10, grow: 1 }, `pop-face`, N)), S2 = x2;
      y2 ? (i2 = x2.add(new L(o2, { h: v2 - 20 }, { content: { dir: `col`, align: `stretch`, gap: 6 } })), S2 = i2.content) : S2 = x2.add(new b(o2, { dir: `col`, align: `stretch`, gap: 6 }));
      for (let e3 of this.o.options) {
        let t2 = e3[0], n2 = !this.o.action && t2 === this.o.value, r3 = S2.add(new Y(o2, e3, n2, { sub: e3[4] }));
        c2.push(r3), n2 && (s2 = r3), r3.onTap(() => {
          if (M(l2), this.o.action) {
            this.fn(t2);
            return;
          }
          this.value = t2, this.fn(t2);
        }), U(r3, (e4) => r3.hover(e4));
      }
    }, this.o.width, { align: `start`, over: this.root, dim: false });
    this.menu = { root: l2, rows: c2 }, l2.top.c.once(`destroy`, () => {
      this.menu?.root === l2 && (this.menu = null);
    });
    let u2 = i2;
    u2 && s2 && u2.reveal(s2, true), a() || (l2.holder.setAlpha(0).setY(-6 * l2.k), e2.tweens.add({ targets: l2.holder, alpha: 1, y: 0, duration: o.pop - 30, ease: `Cubic.easeOut` }));
  }
};
function se(e2, n2, r2, i2 = 250, a2) {
  i2 = Math.min(C(i2 * (t.narrow ? 1 : 1.12)), e2.scale.width / g() - 16);
  let o2;
  return P(e2, n2, (e3, n3) => {
    e3.lay.align = `stretch`;
    let s2 = e3.add(new h(n3, { dir: `col`, align: `stretch`, gap: 6, pad: 10, grow: 1 }, `pop-face`, N));
    if (a2?.title) {
      let e4 = s2.add(new b(n3, { dir: `row`, align: `center`, justify: `between`, gap: 6, pad: [2, 4, 4, 6] })), r3 = a2.lead || a2.sub ? e4.add(new b(n3, { dir: `row`, align: `center`, gap: 8, grow: 1, shrink: 1 })) : e4;
      a2.lead && r3.add(a2.lead(n3));
      let i3 = a2.sub ? r3.add(new b(n3, { dir: `col`, align: `start`, gap: 0, shrink: 1 })) : r3;
      i3.add(new v(n3, { shrink: 1 }, { px: n3.fs(t.short ? `x2` : `xl`), weight: 800, color: m.title }, a2.title)), a2.sub && i3.add(new v(n3, { shrink: 1 }, { px: n3.fs(`sm`), weight: 700, color: a2.subColor ?? m.sub }, a2.sub)), a2.help?.length && e4.add(new ie(n3, {}, a2.title, a2.help, t.narrow ? 26 : 30)), a2.close && e4.add(new ee(n3, {}, () => j()));
    }
    if (a2?.loading) for (let e4 = 0; e4 < 2; e4++) s2.add(new h(n3, { h: 42, w: i2 - 20 }, `mi-skel`, { r: y.lg, fill: d.sky200 }));
    for (let e4 of r2) {
      let t2 = s2.add(new Y(n3, [e4.label, e4.label, e4.icon], !!e4.checked, { sub: e4.sub, danger: e4.danger, size: a2?.row?.(n3) }));
      t2.onTap(() => {
        j(), e4.onTap();
      }), U(t2, (e5) => t2.hover(e5));
    }
    a2?.tail && (o2 = F(e3, n3));
  }, i2, { dim: false, ...a2?.tail && { gap: 11, placed: (...e3) => o2?.(...e3) } });
}
var ce = `medal:`;
function le(t2, n2, r2) {
  let i2 = new b(t2, { w: n2, h: n2, shrink: 0 }), a2 = Math.max(2, Math.round(n2 * 0.07));
  return i2.add(new h(t2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, `nav-medal-bare@${n2}`, { r: n2 / 2, fill: `#ffffff`, drop: [[1, 0, x(0.12)]] })), i2.add(new ne(t2, { abs: { x: a2, y: a2 }, w: n2 - a2 * 2, h: n2 - a2 * 2 }, e(r2), { r: (n2 - a2 * 2) / 2, zoom: 1.5, saturate: 1.1 })), i2;
}
var X = { r: y.lg, fill: [[0, `#ffffff`], [1, d.sky150]], drop: [[2, 0, x(0.18)], [2, 3, x(0.12)]] }, Z = { r: y.lg, fill: [[0, `#fff3cf`], [0.55, d.gold200], [1, d.gold300]], gloss: [0.45, `rgba(255,255,255,0.6)`, `rgba(255,255,255,0)`], drop: [[2, 0, x(0.25)], [0, 14, _(d.gold300, 0.55)]] };
function ue(e2, t2, n2, r2, i2, a2, o2 = Math.round(r2 * 0.45)) {
  let s2 = o2, c2 = a2 - 4;
  e2.setSkin(`${n2 ? `nav-on` : `nav-plate`}@${c2}`, { ...n2 ? Z : X, h: c2 });
  for (let n3 of [e2, t2]) n3.lay.abs = { x: s2, y: 2 }, n3.lay.w = i2 - s2, n3.lay.h = c2, n3.measure();
}
var Q = 74, $ = () => t.short ? `sm` : `md`, de = class extends b {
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
  constructor(e2, n2, i2, a2 = false, o2 = Q, s2 = false, l2 = false, u2 = false, f2, p2 = false, m2 = 2) {
    let g2 = !a2 && !f2 && !p2, x2 = (l2 || !!e2.framed) && !i2 && !a2 && !t.narrow && !g2, S2 = (t2) => t2 * c() * r() / e2.k, C2 = f2 ? f2.s : g2 ? i2 ? u2 ? S2(24) : 26 : t.short ? S2(22) : 28 : i2 ? u2 ? S2(26) : 34 : a2 ? t.narrow && !t.short ? z(e2, 30, 30) : 34 : t.short ? S2(22) : x2 ? 38 : 44, E2 = i2 && t.narrow && !t.short, A2 = f2 ? f2.h : x2 ? 46 : u2 && i2 ? S2(40) : t.short && !i2 && !a2 ? S2(26) : E2 ? Math.max(40, 28 * c() / e2.k) : C2 < 44 ? 40 : 44;
    if (super(e2, a2 ? { dir: `col`, align: `center`, gap: 1, w: o2, pad: [5, 3, 4, 3] } : { dir: `row`, align: `center`, gap: 8, minH: A2, pad: [2, 12, 2, f2 ? f2.tx : C2 + (g2 ? 18 : 10)] }), this.id = n2[0], this.s = C2, this.padL = f2 ? f2.tx : C2 + (g2 ? 18 : 10), this.flat = g2, this.stack = a2, this.rowH = A2, this.fit = f2, this.plate = this.add(new h(e2, { abs: { x: 0, y: 0 } }, ``, null)), this.hov = this.add(new h(e2, { abs: { x: 0, y: 0 } }, `nav-hov`, { r: y.lg, fill: _(d.sky300, 0.35) })), this.hov.shown = false, p2 && !a2 && (this.si = Math.round(C2 * 0.66), this.disc = this.add(new h(e2, { abs: { x: 0, y: 0 }, w: C2, h: C2 }, ``, null)), this.ring = this.add(new te(e2, { abs: { x: 0, y: 0 }, w: C2, h: C2 }, { color: d.jade500, width: 8, track: _(d.sky300, 0.4) }))), this.ic = this.add(n2[2].startsWith(ce) ? le(e2, C2, n2[2].slice(6)) : new w(e2, this.si || C2, n2[2])), a2 || (this.ic.lay.abs = { x: 0, y: 0 }), this.sealFace(false), a2) {
      let t2 = new D(e2, {}, { px: e2.fs(`xs`), weight: 800, color: d.ink700, align: `center` }, 1.15, m2, n2[1]);
      t2.setWrap(o2 - 6), O(t2, e2.fs(`xs`), o2 - 10, 0.7), this.tx = this.add(t2);
    } else {
      let t2 = !i2 && n2[3] ? this.add(new b(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })) : null;
      t2 && (this.line = t2.add(new b(e2, { dir: `row`, align: `center`, gap: 8 })));
      let r2 = this.line ?? this;
      s2 ? (this.tx = r2.add(new H(e2, f2?.fs ?? e2.fs(E2 ? `lg` : $()), 800, x2 ? d.ink900 : d.ink700, n2[1], f2?.lh ?? 1.2)), this.tx.lay.grow = 1) : this.tx = r2.add(new v(e2, { grow: 1, shrink: 1 }, { px: e2.fs(E2 ? `lg` : $()), weight: 800, color: x2 ? d.ink900 : d.ink700 }, n2[1])), t2 && (this.sub = t2.add(new H(e2, f2?.sub ?? e2.fs(`xs`), 600, d.ink500, n2[3], f2?.lh ?? 1.2))), i2 && n2[3] !== void 0 && (this.rowSub = this.add(new v(e2, { shrink: 0 }, { px: e2.fs(`xs`), weight: 800, color: d.ink500 }, n2[3].trim())), this.rowSub.shown = !!n2[3].trim());
    }
    i2 && (this.sx = this.add(new D(e2, {}, { px: e2.fs(`xs`), weight: 800, color: d.ink700, align: `center` }, 1.15, 2, n2[1])), this.sx.shown = false), this.dot = this.add(new k(e2, { w: 9, h: 9, abs: { x: 0, y: 0 } }, (e3, t2, n3) => {
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2 + 2 * t2, 0, Math.PI * 2), e3.fill(), e3.fillStyle = d.rose500, e3.beginPath(), e3.arc(n3 / 2, n3 / 2, n3 / 2, 0, Math.PI * 2), e3.fill();
    }, 2)), this.dot.shown = false, this.lock = (this.line ?? this).add(new w(e2, T(13), `padlock`, d.ink500)), this.lock.shown = false, a2 && (this.lock.lay.abs = { x: 0, y: 3 });
  }
  set on(e2) {
    if (e2 !== this.isOn) {
      this.isOn = e2;
      for (let t2 of [this.tx, this.sx]) t2?.style({ color: e2 ? d.gold900 : d.ink700 });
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
    this.disc.setSkin(`nav-seal${e2 ? `-stone` : ``}@${t2}`, { r: t2 / 2, fill: e2 ? [[0, `#eef0f3`], [1, `#c9ced6`]] : [[0, `#ffffff`], [1, d.sky100]], drop: [[1, 0, x(0.16)], [1, 2, x(0.1)]] }), this.ring && (this.ring.shown = !e2);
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
  arrange(e2, n2, r2, i2) {
    let a2 = this.s, o2 = this.fit?.ix ?? (this.flat ? 8 : 2);
    if (this.stack) {
      let t2 = i2 - 2;
      this.plate.setSkin(`${this.isOn ? `nav-on` : `nav-plate`}@${t2}`, { ...this.isOn ? Z : X, h: t2 });
      for (let e3 of [this.plate, this.hov]) e3.lay.abs = { x: 0, y: 1 }, e3.lay.w = r2, e3.lay.h = t2, e3.measure();
      this.dot.lay.abs = { x: (r2 + a2) / 2 - 8, y: 4 }, this.sx === null && (this.lock.lay.abs = { x: r2 - this.lock.mw - 3, y: 3 }), super.arrange(e2, n2, r2, i2);
      return;
    }
    ue(this.plate, this.hov, this.isOn, a2, r2, i2, this.fit || this.disc || this.flat ? 0 : void 0), this.plate.shown = this.isOn;
    let s2 = this.lock.shown ? 8 + this.lock.mw : 0, c2 = this.padL, l2 = 12;
    if (t.short && this.sx === null && this.tx instanceof H && !S(this.tx.text)) {
      let e3 = p(this.root.fs($()) * 0.8), t2 = this.tx.fontCtx().font.replace(/[\d.]+px/, `${e3}px`), n3 = Math.max(0, ...this.tx.text.split(/\s+/).map((e4) => E(t2, e4))) / this.k, i3 = Math.max(0, Math.ceil(n3 + 1 - (r2 - c2 - l2 - s2))), u3 = Math.min(8, i3);
      l2 -= u3, c2 -= Math.min(c2 - o2 - a2 - 4, i3 - u3);
      let d3 = this.lay.pad;
      (d3[1] !== l2 || d3[3] !== c2) && (this.lay.pad = [2, l2, 2, c2], V(this));
    }
    let u2 = r2 - c2 - l2, d2 = this.tx instanceof H && this.tx.flow(u2 - s2), f2 = !!this.sub?.flow(u2);
    (d2 || f2) && V(this);
    let m2 = (i2 - a2) / 2, h2 = (a2 - (this.si || a2)) / 2;
    for (let e3 of [this.disc, this.ring]) e3 && (e3.lay.abs = { x: o2, y: m2 });
    this.ic.lay.abs = { x: o2 + h2, y: m2 + h2 }, this.dot.lay.abs = { x: o2 + a2 - 10, y: (i2 - a2) / 2 + 1 }, super.arrange(e2, n2, r2, i2);
  }
}, fe = class extends b {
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
    this.o = { ...r2, row: a2, strip: c2, fade: r2.fade ?? d.sky100 }, this.fn = i2, this.tablist = true, a2 ? (this.sc = this.add(new R(e2, {}, { axis: `x`, bar: false, content: { dir: `row`, gap: 6, pad: [4, 2], align: `center` } }, c2 ? { kind: `shade`, fade: this.o.fade, chev: !!r2.tap, lead: false } : { kind: `mask`, fade: this.o.fade })), this.list = this.sc.content) : r2.fill ? (this.sc = this.add(new L(e2, { grow: 1, shrink: 1 }, { contain: true, content: { dir: `col`, align: `stretch`, gap: o2, pad: [0, 6, 0, 0] } })), this.list = this.sc.content) : this.list = this;
    for (let t2 of r2.items) {
      let n3 = !a2 && !r2.stack ? r2.heads?.[t2[0]] : void 0;
      n3 && ae(this.list.add(new b(e2, { dir: `col`, align: `stretch`, pad: [this.btns.length ? 8 : 0, 4, 2, 4] })), n3, void 0, { px: e2.fs($()), pip: 9 });
      let i3 = this.list.add(new de(e2, t2, a2, !a2 && !!r2.stack, r2.stackWidth, !a2 && !r2.stack && !!r2.wrap, !!r2.big, a2 && !!r2.tap, a2 ? void 0 : r2.fit, !!r2.seal, r2.stackLines));
      a2 && r2.snug && (i3.snug(), this.list.lay.gap = 4), i3.onTap(() => {
        if (i3.locked) {
          A(this.scene, I(i3), t2[1], i3.locked);
          return;
        }
        if (this.o.value === t2[0]) {
          this.o.retap?.(t2[0]);
          return;
        }
        this.glide = true, this.value = t2[0], this.fn(t2[0]);
      }), U(i3, (e3) => i3.hover(e3)), this.btns.push(i3);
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
      let e3 = this.btns.length, t3 = !this.o.strip && this.btns.reduce((e4, t4) => e4 + t4.fullW(), 0) + 6 * (e3 - 1) + 4 > n2 + 1, r3 = t3 ? re(this.btns.map((e4) => e4.sx), n2 - 4 - 6 * (e3 - 1), 6, 40) : [];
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
}, pe = class extends b {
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
    Math.abs(i2 - n2) > 0.5 && V(this);
  }
}, me = class extends b {
  row;
  constructor(e2, n2, r2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, ...n2 }), this.row = r2.wrap && !t.narrow ? this.add(new pe(e2, { gap: 4, pad: [3, 2] })) : this.add(new R(e2, {}, { axis: `x`, bar: false, content: { dir: `row`, gap: 4, pad: [3, 2], align: `center` } }, { kind: `shade`, fade: r2.fade ?? d.sky100, chev: r2.chev })).content;
  }
};
export { se as i, oe as n, fe as r, me as t };
