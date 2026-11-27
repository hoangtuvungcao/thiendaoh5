// Thiên Kiếp Lục — src/game/data/skill.js
import { r as e } from "../core/rolldownRuntime.js";
import { N as t } from "./contentRef.v2.js";
import { v as n, y as r } from "../core/t.js";
import { o as i } from "../core/uiScale.js";
import { d as a, s as o } from "../engine/tex.v2.js";
import { t as s } from "../core/art.v2.js";
import "./shared.v2.js";
import { f as c, n as l, o as u } from "../ui/theme.js";
import { n as d } from "../engine/motion.js";
import { t as f } from "../engine/phaser.js";
import { L as p, N as m, O as h, i as g, n as _, r as v } from "../ui/node.js";
import { o as y, r as b } from "../ui/parts.v2.js";
import { c as x, l as S } from "../core/art.v3.js";
import { E as C, _ as w } from "../ui/layout.v2.js";
import { T, _ as E, j as D, l as O, n as k, s as A, t as j, x as M } from "../ui/pop.v2.js";
import { r as N } from "../ui/scroll.v2.js";
import { T as P } from "../ui/controls.js";
import { $t as F } from "../ui/canvasBaseWindowFrame.js";
var I = e(f(), 1);
function L(e2, t2, n2, r2, i2, a2) {
  e2.save(), e2.shadowColor = a2, e2.shadowBlur = i2, e2.shadowOffsetX = 1e4, e2.fillStyle = `#000`, F(e2, t2 - 1e4, n2, r2), e2.fill(), e2.restore();
}
({ ...p.card }, u.xl);
var R = { ...p.card, r: u.lg }, z = { r: u.md, fill: `rgba(255,255,255,0.6)` }, B = [3, 3, c(0.2)];
function V(e2, t2, n2) {
  return e2.selected ? { rings: [[2, `#ffffff`], [4, l.navy800]], glow: [12, 0, `rgba(255, 196, 60, 0.55)`] } : e2.locked ? { rings: [[2, l.sky300], [3.5, l.sky600]] } : e2.ready ? { rings: [[2, `#ffffff`], [4, l.gold400]], drop: B, glow: [14, 2, `rgba(255, 196, 60, 0.75)`] } : e2.lv > 0 ? { rings: [[2, `#ffffff`], [4, l.gold500]], drop: B } : n2 ? { rings: [[2, `#ffffff`], [3.5, l.gold600]], drop: B } : t2 ? { rings: [[2, l.gold200], [4, l.gold600]], drop: [3, 4, `rgba(120, 70, 0, 0.25)`] } : { rings: [[2, `#ffffff`], [3.5, l.navy800]], drop: B };
}
var H = (e2) => (n.narrow ? e2 ? 56 : 50 : e2 ? 66 : 58) * C(), U = class extends v {
  sk;
  lock;
  lvl;
  lvlL;
  bar;
  barL;
  plus;
  st = null;
  img = null;
  imgUrl = ``;
  plusTw = null;
  bumpTw = null;
  lift = { y: 0, s: 1 };
  size;
  th;
  tile;
  plusD;
  constructor(e2, t2, n2, r2 = {}) {
    let i2 = r2.size ?? H(n2), a2 = !!r2.tile, o2 = a2 ? Math.round(i2 * 0.8) : i2;
    super(e2, { w: i2, h: o2, ...t2 }), this.size = i2, this.th = o2, this.tile = a2;
    let s2 = a2 ? Math.max(9, Math.round(i2 * 0.33)) : 0, c2 = a2 ? Math.max(8, Math.round(i2 * 0.27)) : 16, d2 = this.plusD = a2 ? Math.max(9, Math.round(i2 * 0.3)) : 24;
    this.sk = this.add(new M(e2, { abs: { x: 0, y: 0 }, w: i2, h: o2 }, (e3, t3, n3, r3) => a2 ? this.drawTile(e3, t3, n3, r3) : this.draw(e3, t3, n3), 20));
    let f2 = a2 ? Math.round(i2 * 0.4) : w(16);
    this.lock = this.add(new b(e2, f2, `padlock`, `#ffffff`)), this.lock.lay.abs = { x: (i2 - f2) / 2, y: (o2 - f2) / 2 }, this.lvl = this.add(new g(e2, { abs: { x: 0, b: -4 }, h: c2, minW: a2 ? c2 + 2 : 20, pad: [0, a2 ? 3 : 5], dir: `row`, align: `center`, justify: `center` }, `medal-lvl`, { r: u.pill, border: [1.5, `#ffffff`], fill: [[0, l.gold300], [1, l.gold600]] })), this.lvlL = this.lvl.add(new _(e2, {}, { px: a2 ? c2 * 0.78 * e2.k : e2.fs(`xs`), weight: 900, color: `#ffffff`, halo: l.gold900, stroke: a2 ? 1.5 : 2, shadowY: 0 })), this.bar = this.add(new g(e2, { abs: { r: -3, y: -3 }, h: a2 ? s2 : 18, minW: a2 ? s2 : 18, pad: [0, a2 ? 2 : 4], dir: `row`, align: `center`, justify: `center` }, `medal-key`, { r: u.sm, border: [1.5, `#ffffff`], fill: l.navy800 })), this.barL = this.bar.add(new _(e2, {}, { px: a2 ? s2 * 0.72 * e2.k : e2.fs(`micro`), weight: 800, color: `#ffffff` })), this.plus = this.add(new g(e2, { abs: { x: -4, y: -4 }, w: d2, h: d2, dir: `row`, align: `center`, justify: `center` }, `medal-plus`, { r: u.pill, border: [2, `#ffffff`], fill: [[0, l.gold200], [1, l.gold500]], drop: [[0, 10, `rgba(255, 200, 60, 0.9)`]] })), this.plus.add(new _(e2, { dy: -1 }, { px: a2 ? d2 * 0.8 * e2.k : e2.fs(`lg`), weight: 800, color: `#ffffff` }, `+`));
    for (let e3 of [this.lock, this.lvl, this.bar, this.plus]) e3.shown = false;
    this.c.once(I.GameObjects.Events.DESTROY, () => {
      this.plusTw?.remove(), this.bumpTw?.remove();
    });
  }
  set(e2) {
    let t2 = this.st;
    this.st = e2;
    let n2 = e2.s.icon, r2 = s.tile(n2) ?? y(n2, l.ink900)?.url ?? ``;
    r2 !== this.imgUrl && (this.imgUrl = r2, this.img = null, r2 && a(r2, (e3) => {
      this.imgUrl === r2 && this.c.active && (this.img = e3, this.sk.update(this.sig()));
    })), this.lock.shown = e2.locked, this.lvl.shown = !e2.locked && e2.lv > 0, this.lvlL.text = String(e2.lv), this.bar.shown = !!e2.key, this.barL.text = e2.key ?? ``;
    let i2 = e2.ready;
    this.plus.shown = i2, i2 && !t2?.ready && (this.plusTw?.remove(), this.plusTw = null, this.plus.c.setScale(1), d() || (this.plusTw = this.scene.tweens.add({ targets: this.plus.c, scale: 1.15, duration: 900, ease: `Sine.easeInOut`, yoyo: true, repeat: 2, onUpdate: () => this.centerPlus(), onComplete: () => {
      this.plus.c.setScale(1), this.centerPlus();
    } }))), this.sk.update(this.sig()), t2?.selected !== e2.selected && this.pose();
  }
  bump() {
    if (d()) return;
    this.bumpTw?.remove();
    let e2 = this.lift.s, t2 = { s: 1.5 * e2 };
    this.bumpTw = this.scene.tweens.add({ targets: t2, s: e2, duration: 450, ease: `Sine.easeInOut`, onUpdate: () => {
      this.lift.s = t2.s, this.applyPose();
    }, onComplete: () => this.pose() });
  }
  sig() {
    let e2 = this.st;
    return `${this.imgUrl}|${!!this.img}|${e2.lv}|${e2.cap}|${e2.max}|${e2.locked}|${e2.ready}|${e2.selected}`;
  }
  centerPlus() {
    let e2 = this.k, t2 = this.plus.c.scale, n2 = this.plusD;
    this.plus.c.setPosition(Math.round((this.plus.x + n2 * (1 - t2) / 2) * e2), Math.round((this.plus.y + n2 * (1 - t2) / 2) * e2));
  }
  pose() {
    let e2 = !!this.st?.selected && !this.tile, t2 = e2 ? -3 : 0, n2 = e2 ? 1.08 : 1;
    if (d()) {
      this.lift = { y: t2, s: n2 }, this.applyPose();
      return;
    }
    this.scene.tweens.add({ targets: this.lift, y: t2, s: n2, duration: 140, ease: `Sine.easeOut`, onUpdate: () => this.applyPose() });
  }
  applyPose() {
    let e2 = this.k, t2 = this.lift.s, n2 = this.size, r2 = this.th;
    this.c.setScale(t2).setPosition(Math.round((this.x - n2 * (t2 - 1) / 2) * e2), Math.round((this.y + this.lift.y - r2 * (t2 - 1) / 2) * e2));
  }
  drawTile(e2, t2, n2, r2) {
    let i2 = this.st;
    if (!i2) return;
    let a2 = Math.min(n2, r2) * 0.24, o2 = () => {
      e2.beginPath(), e2.roundRect(0, 0, n2, r2, a2);
    };
    e2.save(), e2.shadowColor = c(0.24), e2.shadowBlur = 5 * t2, e2.shadowOffsetY = 2 * t2, e2.fillStyle = `#ffffff`, o2(), e2.fill(), e2.restore();
    let u2 = `saturate(0) brightness(0.78)`;
    if (e2.save(), o2(), e2.clip(), i2.locked) e2.fillStyle = x(l.sky500, u2);
    else {
      let t3 = e2.createLinearGradient(0, 0, 0, r2);
      t3.addColorStop(0, `#ffffff`), t3.addColorStop(1, l.sky200), e2.fillStyle = t3;
    }
    e2.fillRect(0, 0, n2, r2);
    let d2 = this.img, f2 = d2 && i2.locked ? S(d2, u2) : d2;
    if (f2) {
      if (s.tile(i2.s.icon)) {
        let t3 = Math.max(n2 / f2.width, r2 / f2.height);
        e2.drawImage(f2, (n2 - f2.width * t3) / 2, (r2 - f2.height * t3) / 2, f2.width * t3, f2.height * t3);
      } else {
        let t3 = Math.min(n2, r2) * 0.7;
        e2.drawImage(f2, (n2 - t3) / 2, (r2 - t3) / 2, t3, t3);
      }
    }
    e2.restore(), e2.save(), e2.strokeStyle = `rgba(255,255,255,0.75)`, e2.lineWidth = 1.5 * t2, e2.beginPath(), e2.roundRect(0.75 * t2, 0.75 * t2, n2 - 1.5 * t2, r2 - 1.5 * t2, Math.max(0, a2 - 0.75 * t2)), e2.stroke(), e2.restore();
  }
  arrange(e2, t2, n2, r2) {
    this.lvl.measure(), this.lvl.lay.abs = { x: (n2 - this.lvl.mw) / 2, b: -4 }, super.arrange(e2, t2, n2, r2), this.applyPose();
  }
  draw(e2, n2, r2) {
    let i2 = this.st;
    if (!i2) return;
    let a2 = i2.s.type === `ultimate`, o2 = r2 / 2, c2 = r2 / 2 - 6 * n2, u2 = V(i2, a2, !!t[i2.s.id]);
    u2.drop && (e2.fillStyle = u2.drop[2], F(e2, o2, o2 + u2.drop[0] * n2, c2 + u2.drop[1] * n2), e2.fill()), u2.glow && L(e2, o2, o2, c2 + u2.glow[1] * n2, u2.glow[0] * n2, u2.glow[2]);
    for (let t2 = u2.rings.length - 1; t2 >= 0; t2--) {
      let [r3, i3] = u2.rings[t2];
      e2.fillStyle = i3, F(e2, o2, o2, c2 + r3 * n2), e2.fill();
    }
    let d2 = Math.ceil(c2 * 2), f2 = document.createElement(`canvas`);
    f2.width = f2.height = Math.max(1, d2);
    let p2 = f2.getContext(`2d`), m2 = p2.createLinearGradient(0, 0, 0, d2), h2 = `saturate(0) brightness(0.78)`;
    i2.locked ? p2.fillStyle = x(l.sky500, h2) : (m2.addColorStop(0, `#ffffff`), m2.addColorStop(1, l.sky200), p2.fillStyle = m2), p2.fillRect(0, 0, d2, d2);
    let g2 = this.img, _2 = g2 && i2.locked ? S(g2, h2) : g2;
    if (_2) {
      if (s.tile(i2.s.icon)) {
        let e3 = Math.max(d2 / _2.width, d2 / _2.height);
        p2.drawImage(_2, (d2 - _2.width * e3) / 2, (d2 - _2.height * e3) / 2, _2.width * e3, _2.height * e3);
      } else {
        let e3 = w(a2 ? 34 : 28) * n2;
        p2.drawImage(_2, (d2 - e3) / 2, (d2 - e3) / 2, e3, e3);
      }
    }
    p2.globalCompositeOperation = `destination-in`, F(p2, d2 / 2, d2 / 2, c2), p2.fill(), e2.drawImage(f2, o2 - d2 / 2, o2 - d2 / 2);
    let v2 = 29 / 64 * r2, y2 = 4.5 / 64 * r2, b2 = -Math.PI / 2;
    e2.lineWidth = y2, e2.lineCap = `butt`, e2.strokeStyle = `rgba(44, 68, 116, 0.22)`, i2.locked && e2.setLineDash([3 / 64 * r2, 4 / 64 * r2]), F(e2, o2, o2, v2), e2.stroke(), e2.setLineDash([]);
    let C2 = (t2, r3, i3) => {
      let a3 = Math.max(0, Math.min(1, t2));
      a3 <= 0 || (e2.save(), e2.lineCap = `round`, e2.strokeStyle = r3, i3 && (e2.shadowColor = i3, e2.shadowBlur = 2 * n2), e2.beginPath(), e2.arc(o2, o2, v2, b2, b2 + a3 * Math.PI * 2), e2.stroke(), e2.restore());
    };
    i2.locked || C2(i2.cap / i2.max, `rgba(111, 200, 255, 0.85)`), i2.lv > 0 && C2(i2.lv / i2.max, l.gold400, `rgba(255, 190, 40, 0.9)`);
  }
}, W = class extends M {
  st = { lv: 0, cap: 0, max: 1, hard: 1 / 0 };
  constructor(e2, t2) {
    super(e2, { h: 11, ...t2 }, (e3, t3, n2) => {
      let { lv: r2, cap: i2, max: a2, hard: o2 } = this.st, s2 = 2 * t3, u2 = (n2 - s2 * (a2 - 1)) / a2, d2 = 9 * t3, f2 = 4 * t3;
      for (let n3 = 0; n3 < a2; n3++) {
        let a3 = n3 * (u2 + s2), p2 = n3 + 1 > o2 ? 2 * t3 : 0, m2 = (t4) => {
          e3.fillStyle = t4, e3.beginPath(), e3.roundRect(a3, p2, u2, d2, Math.min(f2, u2 / 2)), e3.fill();
        };
        if (n3 < r2) {
          let t4 = e3.createLinearGradient(0, p2, 0, p2 + d2);
          t4.addColorStop(0, l.gold200), t4.addColorStop(1, l.gold500), m2(t4);
        } else n3 < i2 ? m2(l.navy200) : (m2(l.sky300), e3.save(), e3.beginPath(), e3.roundRect(a3, p2, u2, d2, Math.min(f2, u2 / 2)), e3.clip(), e3.fillStyle = c(0.12), e3.fillRect(a3, p2, u2, t3), e3.restore());
      }
    });
  }
  set(e2, t2, n2, r2 = 1 / 0) {
    this.st = { lv: e2, cap: t2, max: Math.max(1, n2), hard: r2 }, this.update(`${e2}|${t2}|${n2}|${r2}`);
  }
}, G = class extends g {
  rows = [];
  constructor(e2, t2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, gap: 3, pad: [8, 10], ...t2 }, `skill-well`, z);
  }
  set(e2) {
    let t2 = this.root;
    for (; this.rows.length > e2.length; ) this.remove(this.rows.pop()[0].parent);
    for (; this.rows.length < e2.length; ) {
      let e3 = this.add(new v(t2, { dir: `row`, align: `center`, gap: 10 }));
      this.rows.push([e3.add(new D(t2, { shrink: 1 }, { px: t2.fs(`xs`), weight: 700, color: l.ink500 }, 1.45)), e3.add(new D(t2, { shrink: 0 }, { px: t2.fs(`md`), weight: 700, color: l.ink900 }, 1.45)), e3.add(new D(t2, { shrink: 0 }, { px: t2.fs(`xs`), weight: 700, color: l.jade700 }, 1.45))]);
    }
    return e2.forEach(([e3, t3, n2], r2) => {
      let [i2, a2, o2] = this.rows[r2];
      i2.text = e3, a2.text = t3, o2.text = n2 ?? ``, o2.shown = !!n2;
    }), this;
  }
  measure() {
    let e2 = this.root, t2 = 11 * e2.fs(`md`) / e2.k, n2 = 0;
    for (let [, e3] of this.rows) e3.lay.w = void 0, e3.measure(), n2 = Math.max(n2, e3.mw);
    for (let [e3, r2] of this.rows) e3.lay.w = t2, r2.lay.w = n2;
    super.measure();
  }
}, K = class extends M {
  pic = null;
  url = ``;
  tile = false;
  ult;
  constructor(e2, t2, r2) {
    let i2 = n.narrow ? 60 : 84;
    super(e2, { w: i2, h: i2, ...t2 }, (e3, t3, n2, r3) => {
      let i3 = 16 * t3, a2 = (t4, n3, r4, i4, a3) => {
        e3.beginPath(), e3.roundRect(t4, n3, r4, i4, Math.max(0, a3));
      };
      e3.fillStyle = c(0.3), a2(0, 3 * t3, n2, r3, i3), e3.fill(), this.ult ? (e3.save(), e3.shadowColor = `rgba(255, 196, 60, 0.55)`, e3.shadowBlur = 12 * t3, e3.fillStyle = l.navy800, a2(-4 * t3, -4 * t3, n2 + 8 * t3, r3 + 8 * t3, i3 + 4 * t3), e3.fill(), e3.restore()) : (e3.fillStyle = l.navy800, a2(-3.5 * t3, -3.5 * t3, n2 + 7 * t3, r3 + 7 * t3, i3 + 3.5 * t3), e3.fill()), e3.fillStyle = `#ffffff`, a2(-2 * t3, -2 * t3, n2 + 4 * t3, r3 + 4 * t3, i3 + 2 * t3), e3.fill(), e3.save(), a2(0, 0, n2, r3, i3), e3.clip();
      let o2 = e3.createLinearGradient(0, 0, 0, r3);
      o2.addColorStop(0, `#ffffff`), o2.addColorStop(1, l.sky200), e3.fillStyle = o2, e3.fillRect(0, 0, n2, r3);
      let s2 = this.pic;
      if (s2 && this.tile) {
        let t4 = Math.max(n2 / s2.width, r3 / s2.height);
        e3.drawImage(s2, (n2 - s2.width * t4) / 2, (r3 - s2.height * t4) / 2, s2.width * t4, s2.height * t4);
      } else if (s2) {
        let i4 = w(44) * t3;
        e3.drawImage(s2, (n2 - i4) / 2, (r3 - i4) / 2, i4, i4);
      }
      e3.restore();
    }, 16), this.ult = r2;
  }
  icon(e2) {
    let t2 = s.tile(e2), n2 = t2 ?? y(e2, l.ink900)?.url ?? ``;
    return n2 === this.url ? this : (this.url = n2, this.tile = !!t2, this.pic = n2 ? T(n2) : null, this.pic ? (this.update(`${n2}|1`), this) : (this.update(`${n2}|0`), n2 && o(n2).then((e3) => {
      this.url === n2 && this.c.active && (this.pic = e3, this.update(`${n2}|1`));
    }), this));
  }
};
function q(e2, t2, a2, o2 = {}) {
  let s2 = h(), c2 = e2.scale.width / s2, l2 = Math.min(r.h, r.vv) / i(), u2 = n.narrow ? P(e2, o2.width) : Math.min(m(o2.width ?? 300), c2 - 16), d2 = n.narrow ? l2 * (n.short ? 0.86 : 0.72) : l2 - 16, f2 = t2;
  if (o2.place === `side`) {
    let n2 = u2 * s2;
    f2 = { x: t2.x + t2.w + 8 + n2 <= e2.scale.width - 8 ? t2.x + t2.w + 8 + n2 / 2 : t2.x - 8 - n2 / 2, y: t2.y - 6, w: 0, h: 0 };
  }
  let p2 = null;
  return O(e2, f2, (e3, t3) => {
    p2 = o2.place === `side` ? null : E(e3, t3), e3.lay.w = u2, e3.lay.align = `stretch`;
    let n2 = e3.add(new g(t3, { dir: `col`, align: `stretch`, grow: 1 }, `pop-face`, j)), r2 = new v(t3, { dir: `col`, gap: 6, align: `stretch`, pad: [6, 14, 14, 14] }), i2 = n2.add(new N(t3, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: [14, 14, 6, 14] }, max: () => d2 - (r2.shown ? r2.mh : 0) - 2 }));
    i2.hintW = u2 - 2, n2.add(r2), n2.add(new k(t3, { abs: { r: 4, y: 4 } }, A)), a2(i2.content, r2, t3, u2 - 28), r2.shown = r2.kids.length > 0;
  }, u2, o2.place === `side` ? {} : { inFrame: o2.place === `pin`, placed: (...e3) => p2?.(...e3) });
}
export { W as a, G as i, R as n, q as o, U as r, K as t };
