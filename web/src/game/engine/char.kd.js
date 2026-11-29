// Thiên Kiếp Lục — src/game/engine/char.kd.js
import { r as e } from "../core/rolldownRuntime.kd.js";
import { Wt as t, wt as n } from "../data/nguyenThan.kd.js";
import { El as r, Qs as i, _g as a, hg as o, kg as s, ll as c, pg as l, rg as u } from "../data/maps.kd.js";
import { $r as d } from "../data/tinhVuc.kd.js";
import { m as f, n as p, o as m, r as h } from "../data/artIndex.kd.js";
import { _ as g, v as _, w as v } from "../core/t.kd.js";
import { f as y, g as b, l as x, o as S } from "./tex.kd.js";
import { a as C } from "../ui/titlePlate.kd.js";
import { nt as w } from "../hud/dmgRank.kd.js";
import { t as T } from "../data/names.kd.js";
import { c as ee } from "../data/shared.kd.js";
import { i as E } from "./dpr.js";
import { a as te } from "../hud/faces.kd.js";
import "../core/assets.kd.js";
import { t as ne } from "./phaser.kd.js";
import { n as D } from "../data/cosmeticQuality.kd.js";
import { H as re, Z as O, et as k, i as A, lt as j, n as M, nt as N, r as P, st as F, ut as I } from "../ui/node.kd.js";
import { i as ie } from "../ui/parts.kd.js";
import { l as ae } from "./canvasFilter.kd.js";
import { D as L } from "../ui/layout.kd.js";
import { E as oe, P as se, S as R, _ as ce, b as le } from "../ui/pop.kd.js";
import { a as ue } from "../ui/scroll.kd.js";
import { t as de } from "../ui/portrait.kd.js";
import { t as z } from "../ui/controls.kd.js";
import { $t as fe, C as pe, Kt as B, Qt as me, R as V, Xt as he, Yt as H, Zt as ge, _t as U, n as _e, qt as W, x as ve } from "../ui/window.kd.js";
import { bi as G, i as ye, t as be } from "../data/item.kd.js";
import { t as K } from "../core/art.kd.js";
import { t as xe } from "../ui/plate.kd2.js";
import { n as Se } from "../ui/plate.kd.js";
var q = e(ne(), 1), J = (e2, t2) => {
  let n2 = e2 && t2 ? r[e2]?.illus?.[t2] : void 0;
  return n2 && m(n2) ? n2 : void 0;
}, Y = `tkl:dollIllus`, X = (() => {
  try {
    return localStorage.getItem(Y) !== `0`;
  } catch {
    return true;
  }
})(), Ce = () => X;
function we() {
  X = !X;
  try {
    localStorage.setItem(Y, X ? `1` : `0`);
  } catch {
  }
}
var Z = /* @__PURE__ */ new Map(), Te = class extends P {
  still;
  a;
  b;
  key = ``;
  t0 = 0;
  tick = () => this.step();
  top;
  constructor(e2, t2, n2, r2 = 1, i2 = true) {
    super(e2, t2), this.top = r2, this.still = this.add(new K(e2, { abs: { x: 0, y: 0 }, w: t2.w, h: t2.h }, p(n2), r2 < 1 ? { top: r2 } : {})), this.a = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.b = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add([this.a, this.b]);
    let a2 = n2.replace(/^art\/illus-/, `illus-motion/`);
    i2 && !E() && m(a2) && b(p(a2), (e3) => this.start(e3, a2));
  }
  get loaded() {
    return this.still.loaded;
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  measure() {
    super.measure(), this.still.measure();
  }
  start(e2, t2) {
    if (!this.c.active) return;
    let { cols: n2, rows: r2, w: i2, h: a2 } = D, o2 = this.scene.textures;
    if (this.key = `kd-modern:ui:illus|${t2}`, !o2.exists(this.key)) {
      let t3 = o2.addImage(this.key, e2);
      for (let e3 = 0; e3 < n2 * r2; e3++) t3.add(e3, 0, e3 % n2 * i2, Math.floor(e3 / n2) * a2, i2, a2);
    }
    Z.set(this.key, (Z.get(this.key) ?? 0) + 1), this.a.setTexture(this.key, 0).setVisible(true), this.b.setTexture(this.key, 1).setVisible(true).setAlpha(0), this.still.shown = false, this.t0 = this.scene.time.now, this.fit(), this.scene.events.on(`update`, this.tick);
  }
  step() {
    let { cols: e2, rows: t2, ms: n2 } = D, r2 = e2 * t2, i2 = (this.scene.time.now - this.t0) / n2, a2 = Math.floor(i2) % r2;
    this.a.setFrame(a2), this.b.setFrame((a2 + 1) % r2).setAlpha(i2 - Math.floor(i2));
  }
  fit() {
    let { w: e2, h: t2 } = D;
    for (let n2 of [this.a, this.b]) n2.setDisplaySize(this.w * this.k, this.h / this.top * this.k), this.top < 1 && n2.setCrop(0, 0, e2, t2 * this.top);
  }
  paint() {
    super.paint(), this.fit();
  }
  destroy() {
    let e2 = this.scene, t2 = this.key;
    if (e2.events.off(`update`, this.tick), super.destroy(), !t2) return;
    let n2 = (Z.get(t2) ?? 1) - 1;
    n2 > 0 ? Z.set(t2, n2) : (Z.delete(t2), e2.textures.exists(t2) && e2.textures.remove(t2));
  }
}, Ee = class extends P {
  art;
  hero;
  constructor(e2, t2, n2, r2, i2, a2 = {}) {
    let o2 = Math.round(r2 * 9 / 16), s2 = Math.round(r2 * 0.88);
    super(e2, { ...t2, w: o2, h: r2 }), this.hero = this.add(new B(e2, { abs: { x: 0, y: 0 } }, i2, s2, 0, void 0, { ...a2, bodyless: true })), this.art = this.add(new Te(e2, { abs: { x: 0, y: 0 }, w: o2, h: r2 }, n2)), this.hero.measure(), this.art.measure(), this.hero.lay.abs = { x: Math.round((o2 - this.hero.mw) / 2), y: Math.round(r2 - this.hero.mh + 0.16 * s2) };
  }
  get loaded() {
    return this.art.loaded;
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
}, De = class extends R {
  destroy() {
    this.fit.destroy(), super.destroy();
  }
  pic = null;
  fit = new le();
  url = ``;
  acc = ``;
  bleedTo = [0, 0, 0];
  card = null;
  wash = false;
  hush = false;
  hushed(e2) {
    e2 !== this.hush && (this.hush = e2, this.update(`${this.url}|${this.acc}|${+!!this.pic}${this.tag()}`));
  }
  mists = [];
  mistAt(e2) {
    JSON.stringify(e2) !== JSON.stringify(this.mists) && (this.mists = e2, this.update(`${this.url}|${this.acc}|${+!!this.pic}${this.tag()}`));
  }
  tag() {
    return `${this.card ? `|c` : ``}${this.wash ? `|w` : ``}${this.hush ? `|h` : ``}${this.mists.length ? `|m${JSON.stringify(this.mists)}` : ``}`;
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2] = this.bleedTo = this.card ? [0, 0, 0] : _e(this, e2, t2, n2);
    super.arrange(e2 - i2, t2 - a2, n2 + i2 + o2, r2 + a2);
  }
  frame = null;
  place(e2, t2, n2) {
    let r2 = this.frame?.(t2, n2), i2 = Math.max(t2 / e2.width, n2 / e2.height) * (r2?.zoom ?? 1), [a2, o2] = r2?.at ?? [0.46, 0.62];
    return { s: i2, x: (t2 - e2.width * i2) * a2, y: (n2 - e2.height * i2) * o2 };
  }
  constructor(e2, t2, n2 = ``, r2) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let i2 = this.pic;
      if (i2) {
        let { s: a3, x: o3, y: s3 } = this.place(i2, n3, r3);
        e3.drawImage(this.fit.get(i2, a3, () => {
        }) ?? i2, o3, s3, i2.width * a3, i2.height * a3), this.wash && Ae(e3, n3, r3, i2), this.hush && je(e3, n3, r3, i2), this.mists.length && ae(e3, n3, r3, this.mists.map((e4) => e4.map((e5) => e5 * t3)), 10 * t3);
      }
      if (this.card) {
        Me(e3, n3, r3, t3, this.card);
        return;
      }
      let a2 = n3 * 0.5, o2 = r3 * 0.58, s2 = Math.SQRT2 * Math.max(a2, n3 - a2), c2 = Math.SQRT2 * Math.max(o2, r3 - o2), l2 = this.acc || O.sky300;
      e3.save(), e3.translate(a2, o2), e3.scale(1, c2 / s2);
      let u2 = e3.createRadialGradient(0, 0, 0, 0, 0, s2);
      u2.addColorStop(0, j(l2, 0.22)), u2.addColorStop(0.62, j(l2, 0)), e3.fillStyle = u2, e3.fillRect(-s2, -s2, s2 * 2, s2 * 2), e3.restore(), this.bleedTo.some(Boolean) && ve(e3, n3, r3, [false, false, false], pe(this));
    }), _.touch && (this.maxRasterK = 2), he.add(this), this.set(n2, r2);
  }
  had = false;
  toneAsked = null;
  ready(e2, t2) {
    let n2 = this.pic;
    return n2 && this.wash && !S(n2) ? (this.toneAsked !== n2 && (this.toneAsked = n2, y(n2).then(() => {
      this.c.active && this.pic === n2 && this.update(`${this.url}|tone|${e2}x${t2}${this.tag()}`);
    })), false) : !n2 || !!this.fit.get(n2, this.place(n2, e2, t2).s, () => {
      this.c.active && this.update(`${this.url}|${this.acc}|fit|${e2}x${t2}${this.tag()}`);
    }) || this.had;
  }
  after() {
    this.pic && (this.had = true), super.after();
  }
  set(e2, t2) {
    let n2 = t2 && t2.startsWith(`#`) ? t2 : ``;
    if (e2 === this.url && n2 === this.acc) return;
    let r2 = e2 === this.url;
    this.url = e2, this.acc = n2, e2 || (this.pic = null);
    let i2 = !r2 && e2 ? oe(e2) : null;
    i2 && (this.pic = i2), this.blank = !!e2 && !this.pic, this.update(`${e2}|${n2}|${+!!this.pic}${this.tag()}`), !r2 && e2 && !i2 && x(e2).then((t3) => {
      this.url === e2 && this.c.active && (this.pic = t3, this.blank = false, this.update(`${e2}|${n2}|1${this.tag()}`));
    });
  }
}, Oe = 0.3, ke = (e2) => S(e2) ?? { rgb: [200, 210, 220], l: 150, s: Oe };
function Ae(e2, t2, n2, r2) {
  let { rgb: i2, l: a2, s: o2 } = ke(r2), s2 = i2.map((e3) => Math.round(e3 + (255 - e3) * 0.55)), c2 = 0.2126 * s2[0] + 0.7152 * s2[1] + 0.0722 * s2[2], l2 = Math.max(0.15, Math.min(0.6, (160 - a2) / Math.max(1, c2 - a2))), u2 = Math.max(0, Math.min(0.6, 1 - Oe / Math.max(0.01, o2 * (1 - l2))));
  e2.save(), e2.globalCompositeOperation = `saturation`, e2.fillStyle = `rgba(128,128,128,${u2})`, e2.fillRect(0, 0, t2, n2), e2.globalCompositeOperation = `source-over`, e2.fillStyle = `rgba(${s2.join(`,`)},${l2})`, e2.fillRect(0, 0, t2, n2), e2.restore();
}
function je(e2, t2, n2, r2) {
  let { rgb: i2 } = ke(r2);
  e2.save(), e2.fillStyle = `rgba(${i2.map((e3) => Math.round(e3 * 0.82)).join(`,`)},0.32)`, e2.fillRect(0, 0, t2, n2), e2.restore();
}
function Me(e2, t2, n2, r2, i2) {
  if (!i2.f && (typeof i2.r == `number` ? i2.r === 0 : i2.r.every((e3) => e3 === 0))) return;
  let a2 = i2.f * r2, o2 = document.createElement(`canvas`);
  o2.width = Math.ceil(t2), o2.height = Math.ceil(n2);
  let s2 = o2.getContext(`2d`), c2 = t2 * 2;
  s2.shadowColor = `#000`, s2.shadowBlur = a2, s2.shadowOffsetX = c2, s2.beginPath(), s2.roundRect(a2 / 2 - c2, a2 / 2, t2 - a2, n2 - a2, typeof i2.r == `number` ? i2.r * r2 : i2.r.map((e3) => e3 * r2)), s2.fill(), e2.save(), e2.globalCompositeOperation = `destination-in`, e2.drawImage(o2, 0, 0), e2.restore();
}
var Ne = class extends P {
  art;
  dot;
  r = -1;
  sz;
  constructor(e2, t2, n2, r2) {
    super(e2, { ...t2, w: r2, h: r2 }), this.sz = r2, this.art = this.add(new K(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, ``, { shadows: [[1, 0, I(0.35)]] })), this.dot = this.add(new A(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, ``, null)), this.set(n2);
  }
  set(e2) {
    let n2 = ee(e2);
    if (n2 === this.r) return;
    this.r = n2;
    let r2 = f(n2), i2 = m(r2);
    this.art.shown = i2, this.dot.shown = !i2, i2 ? this.art.src(p(r2)) : this.dot.setSkin(`rb-dot${n2}@${this.sz}`, { r: N.pill, inset: [[2, `#ffffff`]], fill: t[n2]?.color ?? `#c8d0dc` });
  }
}, Pe = { xs: 12, sm: 14, md: 18, lg: 24 }, Fe = { xs: `xs`, sm: `sm`, md: `md`, lg: `xl` }, Ie = class extends P {
  badge;
  tx;
  o;
  constructor(e2, t2, n2) {
    let r2 = n2.size ?? `md`, i2 = n2.px ?? e2.fs(Fe[r2]);
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.o = { size: r2, onArt: n2.onArt }, this.badge = n2.badge === false ? null : this.add(new Ne(e2, {}, n2.realm, n2.mark ?? Pe[r2])), this.tx = this.add(n2.onArt ? new U(e2, {}, { px: i2, weight: 700, color: O.ink900, halo: O.navy900, align: `center` }, ``, 1.2) : new M(e2, { shrink: 1 }, { px: i2, weight: 700, color: k.title })), this.set(n2.realm, n2.layer, n2.label);
  }
  set(e2, n2, r2) {
    let i2 = ee(e2), a2 = t[i2]?.color ?? `#c8d0dc`;
    this.badge?.set(i2), this.tx.text = r2 ?? T.realmAt(i2, n2), this.tx.style({ color: this.o.onArt ? F(a2.startsWith(`#`) ? a2 : `#c8d0dc`, 45, `#ffffff`) : F(a2.startsWith(`#`) ? a2 : `#c8d0dc`, 58, `#1a1430`) });
  }
}, Le = class extends P {
  name;
  realm;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `center`, gap: 2, ...t2 });
    let r2 = { px: e2.fs(n2.paper ? `xl` : _.short ? `x2` : _.narrow ? `lg` : `xl`), weight: 700, color: n2.paper ? O.navy800 : `#ffffff`, halo: n2.paper ? void 0 : O.navy900, align: `center` };
    this.name = this.add(n2.paper ? new U(e2, {}, r2, n2.name ?? ``, 1.2) : new M(e2, { shrink: 1 }, r2, n2.name ?? ``)), this.name.shown = !!n2.name, this.realm = this.add(new Ie(e2, {}, { realm: n2.realm, layer: n2.layer, size: _.short && !n2.paper ? `lg` : _.ctl, onArt: !n2.paper }));
  }
  set(e2) {
    this.name.text = e2.name ?? ``, this.name.shown = !!e2.name, this.realm.set(e2.realm, e2.layer);
  }
}, Re = class extends P {
  plate;
  d;
  constructor(e2, t2, n2 = _.ctl) {
    super(e2, { dir: `row`, ...t2 });
    let r2 = e2.fs(n2);
    this.plate = this.add(new ie(e2, {}, n2)), this.d = this.plate.add(new M(e2, { pad: [0, 0, 0, 0.4 * r2 / e2.k] }, { px: Math.max(e2.fs(`xs`), r2 * 0.6), weight: 800, color: O.jade700, halo: `#ffffff`, stroke: 1.5, shadowY: 0 })), this.d.shown = false;
  }
  ink;
  size(e2) {
    this.plate.role(e2), this.d.style({ px: Math.max(this.root.fs(`xs`), e2 * 0.6) }), this.d.lay.pad = [0, 0, 0, 0.4 * e2 / this.root.k];
  }
  set(e2, t2, n2 = false, r2 = false) {
    if (this.plate.value = w(e2), this.d.shown = !!t2, t2) {
      let e3 = `${t2 > 0 ? `▲` : `▼`} ${w(Math.abs(t2))}`;
      this.d.text = n2 && r2 ? g(`ui.inspect.vsMe`, { d: e3 }) : e3, this.d.style({ color: this.ink ?? (n2 ? r2 && t2 > 0 ? O.danger : O.sky700 : t2 < 0 ? O.danger : O.jade700) });
    }
  }
};
function Q(e2, t2, n2) {
  let r2 = e2.set.bind(e2);
  e2.set = (i2) => (r2(i2), e2.lay.w = t2, e2.lay.h = n2, e2), e2.lay.w = t2, e2.lay.h = n2;
}
function ze(e2, t2, n2) {
  e2.set({ variant: `line`, iconSize: n2, dims: { w: t2, h: t2 } }), Q(e2, t2, t2), e2.icon.lay.w = e2.icon.lay.h = n2;
}
function Be(e2, t2, n2) {
  let [r2, i2, a2, o2, s2] = n2, c2 = Math.max(1, (i2 - a2) / 2), f2 = _.dev === `phone` && !_.short;
  e2.set({ variant: `line`, round: true, text: f2 ? t2.trim().replace(/\s+/g, `\n`) : t2, iconSize: o2, px: s2, dims: { w: r2, h: i2, pad: [0, c2 * 2, 0, c2 + (a2 - o2) / 2], gap: c2 * 2 + (a2 - o2) / 2 } }), Q(e2, r2, i2), e2.icon.lay.w = e2.icon.lay.h = o2, e2.lay.justify = `start`;
  let l2 = e2.add(new A(e2.root, { abs: { x: c2, y: c2 }, w: a2, h: a2 }, `rail-pill-disc`, { ...re.white, r: N.pill }));
  e2.c.moveTo(l2.c, 1);
  let u2 = 5 * c2 + a2, d2 = e2.measure.bind(e2), p2 = e2.label.fontPx;
  e2.measure = () => {
    f2 ? (e2.icon.lay.w = e2.icon.lay.h = o2, e2.label.style({ px: p2, align: `center` }), P.prototype.measure.call(e2)) : d2(), e2.lay.w = e2.mw = Math.max(r2, Math.ceil(e2.label.mw + u2) + 1);
    f2 && (e2.lay.h = e2.mh = Math.max(i2, e2.lay.minH ?? 0, e2.label.mh + 4 * c2), l2.lay.abs.y = (e2.mh - a2) / 2);
  };
}
var Ve = class extends P {
  v;
  u;
  d;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `end`, gap: 0, ...t2 });
    let r2 = _.dev === `phone` ? this.add(new P(e2, { dir: `row`, align: `center`, gap: 6 })) : this, i2 = r2.add(new M(e2, {}, { px: n2.ch, weight: 900, italic: true, color: O.gold300, halo: O.navy900, stroke: 4, shadowY: 0 }, g(`ui.power.short`)));
    this.c.once(`destroy`, v(() => {
      i2.text = g(`ui.power.short`);
    }));
    let a2 = r2.add(new P(e2, { dir: `row`, align: `end`, gap: Math.round(n2.val * 0.12 / e2.k) }));
    this.v = a2.add(new M(e2, {}, { px: n2.val, weight: 900, color: `#ffffff`, halo: O.navy900, stroke: 5, shadowY: 0 })), this.u = a2.add(new M(e2, {}, { px: n2.val, weight: 900, color: `#ffffff`, halo: O.navy900, stroke: 5, shadowY: 0 })), this.d = this.add(new M(e2, {}, { px: n2.d, weight: 800, color: O.danger, halo: `#ffffff`, stroke: 4, shadowY: 0 }));
  }
  set(e2, t2) {
    let n2 = w(e2), r2 = n2.match(/^(.*?\d)\s*(\D*)$/);
    this.v.text = r2 ? r2[1] : n2, this.u.text = r2?.[2] ?? ``, this.u.shown = !!r2?.[2], this.d.shown = !!t2, t2 && (this.d.text = g(`ui.inspect.vsMe`, { d: `${t2 > 0 ? `▲` : `▼`} ${w(Math.abs(t2))}` }), this.d.style({ color: t2 > 0 ? O.danger : O.sky700 }));
  }
}, He = [...l].sort((e2, t2) => o[e2] - o[t2]), Ue = [`weapon`, `robe`, `belt`, `wrist`], We = [`boots`, `pendant`, `artifact`, `ring`], Ge = Ue.length, Ke = 0.04, $ = { r: N.pill, fill: [[0, `#ffb54a`], [0.5, `#ff8a22`], [1, `#f2660f`]], border: [1.5, `#c2470d`], inset: [[1.5, `rgba(255,230,180,0.85)`]], drop: [[2, 3, I(0.22)]] }, qe = class extends P {
  bg;
  corner = null;
  special = null;
  jadeBtn;
  who;
  mid;
  cols;
  heroBox;
  hero = null;
  heroSig = ``;
  illus = null;
  illusBox = null;
  illusBtn = null;
  cells = /* @__PURE__ */ new Map();
  ups = /* @__PURE__ */ new Map();
  pw;
  titleBox;
  titleId = ``;
  power;
  badges;
  turnL;
  turnR;
  tools = null;
  jadeTool = null;
  turnSpace = 0;
  o;
  d = null;
  view = 0;
  viewKey = ``;
  stack = false;
  cornerPw = null;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2), this.o = n2;
    let r2 = _.narrow, i2 = !!n2.grow, a2 = r2 && _.short && !i2, o2 = this.cellSize(), s2 = n2.variant === `showcase` ? n2.mau : void 0;
    this.bg = this.add(new De(e2, { abs: { x: 0, y: 0 } })), n2.variant === `showcase` && (this.bg.wash = true), s2 && (this.bg.card = { r: s2.r, f: s2.f }, this.bg.haloSiblings = true), this.who = this.add(new Le(e2, {}, { realm: 0 })), n2.under && n2.under(this.who), s2?.noBadge && this.who.realm.badge && (this.who.realm.badge.shown = false), this.mid = this.add(new P(e2, { dir: `row`, align: `center`, gap: 6 }));
    let c2 = (t3) => {
      let r3 = this.mid.add(new P(e2, { dir: `col`, gap: this.sideGearGap(), justify: i2 ? `center` : `start` }));
      for (let i3 of t3) {
        let t4 = r3.add(new P(e2, {})), a3 = t4.add(new be(e2, {}, { size: o2, worn: true, compare: n2.live === `other`, placeholder: T.slot(i3), ghost: i3 === `weapon` ? void 0 : u[i3].icon, ...n2.cell?.(i3) ?? {} }));
        this.cells.set(i3, a3);
        let s3 = t4.add(new A(e2, { abs: { r: -5, y: -5 }, w: 16, h: 16, dir: `row`, align: `center`, justify: `center` }, `pd-up`, { r: N.pill, inset: [[2, `#ffffff`]], fill: [[0, O.jade400], [1, O.jade700]], drop: [[2, 0, I(0.25)]] }));
        s3.add(new M(e2, {}, { px: e2.fs(`microSm`), weight: 800, color: `#ffffff` }, `▲`)), s3.shown = false, s3.onTap(() => ce(this.scene, ue(s3), ``, g(`ui.gear.better`))), s3.sound = false, this.ups.set(i3, s3);
      }
      return r3;
    }, l2 = c2(Ue);
    this.heroBox = this.mid.add(new P(e2, { dir: `col`, align: `center`, justify: `end`, grow: 1, shrink: 1 }));
    let d2 = c2(We);
    this.cols = [l2, d2], this.mid.c.sendToBack(this.heroBox.c), this.heroBox.c.setInteractive(new q.Geom.Rectangle(0, 0, 1, 1), q.Geom.Rectangle.Contains);
    let f2 = null;
    this.heroBox.c.on(`pointerdown`, (e3) => {
      f2 = e3.x;
    });
    let p2 = (e3) => {
      if (f2 === null || !e3.isDown) return;
      let t3 = (e3.x - f2) / this.k;
      Math.abs(t3) >= 36 && (this.turn(t3 > 0 ? -1 : 1), f2 = e3.x);
    }, m2 = () => {
      f2 = null;
    };
    this.scene.input.on(q.Input.Events.POINTER_MOVE, p2), this.scene.input.on(q.Input.Events.POINTER_UP, m2), this.c.once(q.GameObjects.Events.DESTROY, () => {
      this.scene?.input?.off(q.Input.Events.POINTER_MOVE, p2), this.scene?.input?.off(q.Input.Events.POINTER_UP, m2);
    }), this.pw = this.add(new P(e2, { dir: `col`, align: `center`, gap: 4 })), this.titleBox = this.pw.add(new P(e2, { dir: `row`, align: `center`, justify: `center` }));
    let h2 = n2.variant === `showcase` ? r2 && !_.short ? `lg` : `x2` : _.ctl, v2 = n2.variant === `showcase` && r2 && !_.short && n2.live === `me`, y2 = v2 && !s2 ? this.pw.add(new A(e2, { dir: `row`, align: `center`, pad: [2, 16] }, `mau-power-orange`, $)) : this.pw;
    this.power = y2.add(new Re(e2, {}, h2)), n2.variant === `showcase` && this.power.plate.dark(true, !v2 || !!s2, s2?.chInk), s2 && (this.power.size(s2.power), this.power.ink = s2.dInk), s2?.band && (this.power.plate.lay.h = Math.round(s2.power / e2.k * 1.3), this.pw.lay.gap = 0), s2?.fill && (this.power.plate.lay.h = Math.round(s2.power / e2.k * 1.15)), this.badges = n2.badges && !a2 ? this.pw.add(new P(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6 })) : null, this.badges && n2.badges(this.badges);
    let b2 = s2 ? s2.arrow : r2 ? void 0 : 36;
    if (this.turnL = this.add(new V(e2, { abs: { x: 12, b: 12 } }, `left`, () => this.turn(1), { tone: `gold`, size: b2 })), this.turnR = this.add(new V(e2, { abs: { r: 12, b: 12 } }, `right`, () => this.turn(-1), { tone: `gold`, size: b2 })), n2.variant === `showcase` && !s2?.band) {
      this.turnL.measure(), this.turnSpace = this.turnL.mh + 8, this.tools = this.add(new P(e2, { dir: `row`, align: `start`, justify: `center`, gap: s2 ? s2.railGap : 16 }));
      let t3 = s2?.rail, i3 = (n3, i4) => {
        if (t3?.pill) {
          let r3 = this.tools.add(new P(e2, { dir: `row`, align: `center` }));
          i4(r3);
          for (let e3 of r3.kids) e3 instanceof z && Be(e3, n3, t3.pill);
          return r3;
        }
        let a3 = this.tools.add(new P(e2, { dir: `col`, align: `center`, gap: t3 ? 2 : 3, maxW: t3 ? void 0 : 104 })), o3 = a3.add(new P(e2, { dir: `row`, align: `center`, justify: `center` }));
        if (i4(o3), t3) for (let e3 of o3.kids) e3 instanceof z && ze(e3, t3.disc, t3.icon);
        if (v2 && !s2) a3.add(Se(e2, { pad: [1, 8] }, `ribbon`)).add(new U(e2, { maxW: 100 }, { px: e2.fs(`xs`), weight: 800, color: k.title, align: `center` }, n3));
        else {
          let i5 = a3.add(new U(e2, { maxW: t3 ? void 0 : 104 }, { px: t3 ? t3.label : e2.fs(r2 ? `xs` : `sm`), weight: 700, color: `#ffffff`, halo: O.navy900, stroke: t3 ? 4 : 3, shadowY: +!t3, align: `center` }, n3));
          !t3 && _.short && se(i5, i5.fontPx, 104, 0.6);
        }
        return a3;
      };
      n2.special && i3(g(`ui.win.menhLuan`), (e3) => n2.special(e3, o2)), this.jadeTool = i3(g(`ui.win.jade`), (t4) => {
        this.jadeBtn = t4.add(new z(e2, {}, { size: _.ctl, variant: `soft`, round: true, icon: `mac-ngoc-g1`, iconSize: r2 ? 22 : 26 }, () => this.jadeTap()));
      }), n2.corner && i3(g(`ui.win.avatar`), (e3) => n2.corner(e3)), n2.live && !s2?.corners && (this.illusBox = this.add(new P(e2, { abs: { r: r2 ? 8 : 12, y: r2 ? 8 : 12 } })), this.illusBtn = this.illusBox.add(this.illusButton(r2)), this.illusBox.shown = false), this.kids.splice(this.kids.indexOf(this.tools), 1), this.kids.splice(this.kids.indexOf(this.pw), 0, this.tools);
    } else {
      let t3 = s2?.band ? `b` : `y`;
      n2.corner && (this.corner = this.add(new P(e2, { abs: { r: r2 ? 8 : 10, [t3]: r2 ? 8 : 10 } })), n2.corner(this.corner)), n2.live && (this.illusBox = this.add(new P(e2, { abs: { r: r2 ? 8 : 10, [t3]: (r2 ? 8 : 10) + (n2.corner ? r2 ? 40 : 48 : 0) } })), this.illusBtn = this.illusBox.add(this.illusButton(r2)), this.illusBox.shown = false), this.special = this.add(new P(e2, { abs: { x: r2 ? 8 : 10, [t3]: r2 ? 8 : 10 }, dir: r2 ? `row` : `col`, align: `center`, gap: 6 })), n2.special && n2.special(this.special, o2), this.jadeBtn = this.special.add(new z(e2, {}, { size: _.ctl, variant: `soft`, round: true, icon: `mac-ngoc-g1`, iconSize: r2 ? 22 : 26 }, () => this.jadeTap())), s2?.band && (this.turnL.measure(), this.turnSpace = this.turnL.mh + 8, this.kids.splice(this.kids.indexOf(this.who), 1), this.kids.splice(this.kids.indexOf(this.pw), 0, this.who));
    }
    if (this.jadeBtn.shown = false, s2 && (this.who.name.style({ px: s2.name, ...s2.fill && { weight: 900 } }), this.who.realm.tx.style({ px: s2.realm, ...s2.fill && { weight: 800 } })), s2?.corners) {
      this.who.lay.align = `start`, this.who.realm.tx.style({ align: `left` });
      let t3 = this.add(new P(e2, { abs: { r: s2.corners.at[0], y: s2.corners.at[1] }, dir: `row`, align: `start`, gap: 8 }));
      n2.live && (this.illusBox = t3.add(new P(e2, {})), this.illusBtn = this.illusBox.add(this.illusButton(r2)), this.illusBox.shown = false), this.cornerPw = t3.add(new Ve(e2, {}, s2.corners)), this.pw.shown = false, this.turnL.shown = this.turnR.shown = false;
    }
    this.lay.dir = `col`, this.lay.align = `center`, this.c.bringToTop(this.who.c), this.lay.pad = a2 ? 6 : r2 ? [8, 6] : [10, 8, 10, 8], this.lay.gap = a2 ? 2 : 4;
  }
  jadeTap() {
    let e2 = this.d?.equipment.jade;
    e2 ? ye(this.scene, this.jadeBtn, { item: e2, actions: this.o.jade?.actions(e2) }) : this.o.jade?.empty(this.jadeBtn);
  }
  get short() {
    return _.narrow && _.short && !this.o.grow;
  }
  cellSize() {
    let e2 = _.narrow;
    return this.o.variant === `showcase` ? this.o.mau?.cell ?? (_.touch ? 52 : 54) : this.short ? 40 : this.o.grow && e2 && !_.short ? 52 : e2 ? 46 : 54;
  }
  sideGearGap() {
    return this.o.mau?.gap ?? (this.short ? 4 : this.o.grow ? 12 : _.narrow ? 6 : 8);
  }
  sideGearHeight() {
    return Ge * this.cellSize() * L() + (Ge - 1) * this.sideGearGap();
  }
  stackGearHeight() {
    return 2 * this.cellSize() * L() + 2 * (this.mid.lay.gap ?? 6);
  }
  cell(e2) {
    return this.cells.get(e2);
  }
  minGrowH() {
    this.who.measure(), this.pw.measure(), this.cols[0].measure();
    let e2 = this.bareOn ? 0 : this.stack ? this.stackGearHeight() + 72 : this.sideGearHeight();
    return this.o.variant === `showcase` && this.o.mau?.fill ? (this.tools?.measure(), 16 + this.who.mh + e2 + (this.pw.shown ? this.pw.mh + 6 : 0) + (this.tools?.shown ? this.tools.mh + 6 : 0) + 6) : this.o.variant === `showcase` ? (this.tools?.measure(), 16 + this.who.mh + e2 + this.turnSpace + this.pw.mh + (this.tools?.shown ? this.tools.mh : 0) + 18) : (this.short ? 12 : _.narrow ? 16 : 20) + 2 * (this.short ? 2 : 4) + this.who.mh + this.pw.mh + e2;
  }
  turn(e2) {
    this.view += e2, this.heroSigCheck();
  }
  set(e2) {
    this.d = e2;
    let r2 = `${e2.sect}|${e2.gender}|${e2.realm}`;
    r2 !== this.viewKey && (this.viewKey = r2, this.view = 0, this.heroSig = ``), this.bg.set(h(e2.bg, e2.sect), e2.sect ? n[e2.sect]?.colors.accent : t[e2.realm]?.color), this.who.set({ name: this.short ? void 0 : e2.name, realm: e2.realm, layer: e2.layer }), this.o.mau?.realmInk && this.who.realm.tx.style({ color: this.o.mau.realmInk });
    let o2 = e2.equipment.jade;
    this.jadeBtn.shown = !!o2 || !!this.o.jade, this.jadeTool && (this.jadeTool.shown = this.jadeBtn.shown), this.tools && (this.tools.shown = !!this.o.special || !!this.o.corner || this.jadeBtn.shown), this.jadeBtn.set({ icon: i[o2?.id ?? ``]?.icon ?? `mac-ngoc-g1` }), this.jadeBtn.icon.c.setAlpha(o2 ? 1 : 0.45);
    let l2 = d(e2);
    for (let [t2, n2] of this.cells) n2.item = e2.equipment[t2] ?? null, n2.set({ placeholder: T.slot(t2), emptyLock: !n2.item && !s(t2, l2, e2.legacyGearSlots) ? T.slotLock(t2) : void 0 }), this.o.variant === `showcase` && (n2.glow = false, n2.aura = 0, n2.run = null), t2 === `weapon` && n2.set({ ghost: e2.sect ? a[e2.sect]?.icon : void 0 });
    let u2 = e2.title && c[e2.title] && !this.short && !this.o.live ? e2.title : ``;
    if (u2 !== this.titleId && (this.titleId = u2, this.titleBox.clear(), u2)) {
      let e3 = this.titleBox.add(new xe(this.root, {}, u2, _.touch ? 34 : 28));
      this.o.ontitle && e3.onTap(this.o.ontitle);
    }
    this.titleBox.shown = !!u2, this.power.set(e2.power, e2.delta, this.o.live === `other`, _.dev === `phone`), this.cornerPw?.set(e2.power, e2.delta), this.heroSigCheck();
  }
  setBetterSlots(e2) {
    for (let [t2, n2] of this.ups) {
      let r2 = e2.has(t2);
      r2 && !n2.shown && !E() && this.scene.tweens.add({ targets: n2.c, y: `-=${2 * this.k}`, duration: 600, yoyo: true, repeat: 2 }), n2.shown = r2;
    }
  }
  roomFor(e2) {
    let t2 = this.d, n2 = t2?.title ? c[t2.title] : void 0, r2 = t2 ? H(t2) : 1;
    return this.o.live ? Math.max(Math.ceil(e2 * (W.t + r2 - 1)), n2 ? fe(e2, this.k, C(n2.id, n2.tier), r2) : 0) : 0;
  }
  dirtyArt() {
    G(this);
  }
  bareOn = false;
  bare(e2) {
    if (e2 !== this.bareOn) {
      this.bareOn = e2;
      for (let t2 of [...this.cols, this.turnL, this.turnR, this.pw, this.special, this.corner]) t2 && (t2.shown = !e2);
      this.want = { h: 0, stack: false }, G(this);
    }
  }
  heroSize(e2, t2, n2 = !!this.o.grow && e2 > 0 && t2 > 1.8 * e2) {
    let r2 = _.narrow, i2 = !!this.o.grow, a2 = this.bareOn || n2 ? 0 : this.cellSize(), o2 = this.d, s2 = n2 ? Math.max(1, t2 - this.stackGearHeight()) : t2, c2 = i2 && s2 > 0 ? Math.max(84, Math.min(380, Math.round((s2 + 20) / 1.3))) : this.short ? 108 : r2 ? this.o.variant === `showcase` ? 220 : 160 : 262, l2 = e2 ? n2 ? Math.max(1, Math.min(380, Math.floor(s2 / 1.3), Math.floor((e2 - 12) / 1.1))) : Math.max(84, Math.min(c2, Math.floor((e2 - 2 * a2 - 12) / 0.75))) : c2;
    if (this.o.live && this.o.mau?.fill && i2 && s2 > 0) {
      let t3 = Math.min(420, this.o.mau?.bodyMax ?? 1 / 0, Math.floor((e2 - 2 * a2) / 0.62), this.railH ? 1 / 0 : me(s2, o2 ? H(o2) : 1)), r3 = Math.min(t3, Math.floor(s2 / 1.3)), i3 = this.o.mau?.titleDrop ?? 0;
      for (let e3 = 0; e3 < 3; e3++) r3 = Math.max(n2 ? 1 : 84, Math.min(t3, Math.floor((s2 - 2 - 0.55 * this.roomFor(r3) + i3 * r3) / 1.02)));
      return { h: r3, stack: n2 };
    }
    if (this.o.live) {
      let t3 = e2 > 0 ? Math.max(1, e2 - 2 * a2 - 12) : l2 * 0.95, r3 = i2 && s2 > 0 ? s2 : 1 / 0, c3 = ge(t3, r3, l2, o2 ? H(o2) : 1);
      return { h: Math.max(1, Math.min(c3, Math.floor((r3 - this.roomFor(c3)) / (this.o.mau ? 1.1 : 1.18 + W.b)))), stack: n2 };
    }
    return { h: o2?.back || o2?.ml ? Math.max(84, Math.round(l2 * 0.86)) : l2, stack: n2 };
  }
  want = { h: 0, stack: false };
  midH = 0;
  railH = 0;
  heroSigCheck() {
    let e2 = this.d;
    if (!e2 || this.o.variant === `showcase` && !this.want.h) return;
    let t2 = { sect: e2.sect, gender: e2.gender, realm: e2.realm, layer: e2.layer, outfit: e2.outfit, back: e2.back, spirit: e2.spirit, ml: e2.ml, ...this.o.live && e2.title ? { title: e2.title } : {} }, n2 = this.want.h || this.heroSize(this.w ? this.w - 16 : 0, 0).h;
    this.heroBox.lay.pad = [this.roomFor(n2), 0, this.o.live ? Math.ceil(n2 * (this.o.mau ? Ke : W.b)) : 0, 0];
    let r2 = this.o.live ? J(e2.outfit, e2.gender) : void 0, i2 = !!r2 && Ce();
    this.illusBox && this.illusBox.shown !== !!r2 && (this.illusBox.shown = !!r2, this.root.dirty()), this.illusBtn?.set({ variant: i2 ? `gold` : `soft`, tip: g(i2 ? `ui.char.illusOff` : `ui.char.illusOn`) }), this.bg.hushed(i2);
    let a2 = `${JSON.stringify(t2)}|${n2}|${this.view}|${i2 ? `${r2}|${this.midH}` : ``}`;
    if (a2 === this.heroSig) return;
    if (this.heroSig = a2, this.illus &&= (this.illus.parent?.remove(this.illus), null), i2) {
      this.hero &&= (this.hero.parent?.remove(this.hero), null), this.heroBox.lay.pad = [0, 0, Math.ceil(n2 * 0.04), 0];
      let e3 = Math.round(Math.min(n2 * 1.5, this.midH ? this.midH - Math.ceil(n2 * 0.04) - 2 : 1 / 0));
      this.illus = this.heroBox.add(new Ee(this.root, {}, r2, e3, t2, this.o.live ? { mine: this.o.live === `me`, ceil: () => this.who, titleK: this.o.mau?.titleK, stillRealm: this.o.variant === `showcase` } : {})), this.root.dirty();
      return;
    }
    let o2 = this.hero, s2 = this.hero = this.heroBox.add(new B(this.root, {}, t2, n2, this.view, void 0, this.o.live ? { mine: this.o.live === `me`, ceil: () => this.who, titleK: this.o.mau?.titleK, titleDrop: this.o.mau?.titleDrop, stillRealm: this.o.variant === `showcase` } : void 0));
    if (s2.breathe(200), !o2) return;
    o2.lay.abs = { x: o2.x, y: o2.y }, s2.c.setAlpha(0);
    let c2 = () => {
      o2.parent?.remove(o2), s2.c.active && s2.c.setAlpha(1);
    };
    s2.ready.then(c2, c2);
  }
  illusButton(e2) {
    return new z(this.root, {}, { size: _.ctl, variant: `soft`, round: true, icon: `hoa-tuong`, iconSize: e2 ? 22 : 26, tip: g(`ui.char.illusOn`) }, () => this.toggleIllus());
  }
  toggleIllus() {
    we(), this.heroSig = ``, this.heroSigCheck(), this.root.dirty();
  }
  intrinsic() {
    if (this.o.variant === `showcase`) {
      delete this.mid.lay.h;
      let [e3, t3] = super.intrinsic();
      return [e3, this.o.grow ? this.minGrowH() : t3];
    }
    this.o.grow || delete this.mid.lay.h;
    let [e2, t2] = super.intrinsic();
    return [e2, t2 - 18];
  }
  arrange(e2, t2, n2, r2) {
    if (this.o.variant === `showcase`) {
      this.arrangeShowcase(e2, t2, n2, Math.min(r2, this.o.maxH?.() ?? r2));
      return;
    }
    let i2 = this.o.maxH?.();
    i2 !== void 0 && (r2 = Math.min(r2, i2));
    let a2 = _.narrow, o2 = !!this.o.grow, s2 = this.short ? [6, 6, 6, 6] : a2 ? [8, 6, 8, 6] : [10, 8, 10, 8], c2 = this.short ? 2 : 4, l2 = n2 - s2[1] - s2[3], u2 = Math.max(this.corner ? (this.corner.measure(), this.corner.mw) : 0, this.special ? (this.special.measure(), this.special.mw) : 0);
    this.who.lay.maxW = Math.max(40, l2 - (u2 ? 2 * (u2 + 2) : 0));
    let d2 = o2 ? Math.min(l2, 560) : l2;
    this.who.measure(), this.pw.measure();
    let f2 = o2 ? r2 - s2[0] - s2[2] - this.who.mh - this.pw.mh - 2 * c2 + 18 : 0, p2 = this.heroSize(d2, f2);
    (p2.h !== this.want.h || p2.stack !== this.want.stack) && (this.want = p2, p2.stack !== this.stack && this.restack(p2.stack), this.heroSigCheck(), G(this)), this.mid.lay.w = d2, this.mid.lay.dy = 5, o2 || (delete this.mid.lay.h, this.mid.measure()), this.mid.lay.h = Math.max(0, (o2 ? f2 : this.mid.mh) - 18), this.mid.measure(), this.turnL.measure();
    let m2 = this.turnL.mh;
    if (o2 && !this.stack && s2[2] + this.pw.mh + c2 + (this.mid.lay.h - this.cols[0].mh) / 2 - 5 < 18 + m2) {
      let e3 = n2 / 2 - this.power.mw / 2 - 8 - m2, t3 = Math.max(0, s2[2] + (this.pw.mh - m2) / 2);
      this.turnL.lay.abs = { x: e3, b: t3 }, this.turnR.lay.abs = { r: e3, b: t3 };
    } else {
      let e3 = this.stack ? 2 * this.cellSize() + 64 : 12;
      this.turnL.lay.abs = { x: 12, b: e3 }, this.turnR.lay.abs = { r: 12, b: e3 };
    }
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.lay.pad = s2, super.arrange(e2, t2, n2, r2);
  }
  arrangeShowcase(e2, t2, n2, r2) {
    let i2 = n2 - 16, a2 = this.o.mau, o2 = !!a2?.band;
    if (this.turnL.measure(), this.who.lay.maxW = i2, a2?.corners && this.cornerPw) {
      let e3 = this.cornerPw.parent;
      e3.measure(), this.who.lay.maxW = this.who.name.lay.maxW = this.who.realm.lay.maxW = Math.max(60, n2 - 2 * a2.corners.at[0] - e3.mw - a2.corners.chipGap);
    }
    this.who.measure(), this.pw.measure(), this.tools?.measure();
    let s2 = this.tools?.shown ? this.tools.mh + 6 : 0, c2 = a2?.corners;
    this.railH = s2, c2 && (this.who.lay.abs = { x: c2.at[0], y: c2.at[1] });
    let l2 = o2 ? 2 : 6, u2 = r2 - 16 - this.who.mh - (this.pw.shown ? this.pw.mh + l2 : 0) - s2 - l2, d2 = n2 - 2 * Math.max(8, Math.round(n2 * 0.05)), f2 = this.bareOn ? 0 : this.sideGearHeight(), p2 = this.o.grow ? Math.max(f2, u2) : 0, m2 = this.heroSize(i2, p2, false);
    if (!this.o.live && this.o.grow && p2 && (m2.h = Math.min(m2.h, Math.max(84, Math.floor((p2 - this.roomFor(m2.h)) / 1.3)))), (m2.h !== this.want.h || p2 !== this.midH) && (this.want = m2, this.midH = p2, this.heroSigCheck(), G(this)), this.mid.lay.w = d2, this.mid.lay.dy = 0, a2 && (this.cols[0].lay.dy = this.cols[1].lay.dy = Math.min(a2.dy, Math.max(0, (p2 - f2) / 2))), this.o.grow ? this.mid.lay.h = p2 : delete this.mid.lay.h, this.illus) this.heroBox.lay.dy = 0;
    else if (a2?.fill && this.o.grow && this.want.h) {
      let e3 = this.want.h, t3 = this.roomFor(e3) + 1.18 * e3 + Math.ceil(e3 * Ke), n3 = s2 ? 0.94 : 1.04;
      this.heroBox.lay.dy = Math.round(p2 - 2 - ((p2 - t3) / 2 + this.roomFor(e3) + n3 * e3));
    }
    this.mid.measure();
    let h2 = this.o.artBelow?.() ?? 0;
    this.bg.lay.abs = { x: 0, y: 0 }, this.bg.lay.w = n2, this.bg.lay.h = r2 + h2, this.bg.measure(), this.turnR.measure();
    let g2 = a2 ? Math.max(8, a2.arrowDist - a2.arrow) : Math.max(40, Math.min(88, n2 * 0.2)), v2 = Math.min(g2, n2 - this.turnL.mw - this.turnR.mw - 16), y2 = (n2 - this.turnL.mw - this.turnR.mw - v2) / 2;
    this.lay.pad = c2 ? [8 + this.who.mh, 8, 8, 8] : 8, this.lay.gap = o2 ? 2 : 6, super.arrange(e2, t2, n2, r2);
    let b2 = this.hero, x2 = this.mid.y + this.mid.h - this.turnL.mh - 4, S2 = b2 ? this.mid.y + this.heroBox.y + b2.y + b2.bodyH : 0, C2 = Math.max(this.mid.y, Math.min(x2, b2 ? a2 ? S2 + a2.arrowY - this.turnL.mh / 2 : S2 + 0.07 * b2.bodyH + 2 : x2));
    this.turnL.lay.abs = { x: y2, y: C2 }, this.turnR.lay.abs = { x: y2 + this.turnL.mw + v2, y: C2 }, this.turnL.arrange(y2, C2, this.turnL.mw, this.turnL.mh), this.turnR.arrange(y2 + this.turnL.mw + v2, C2, this.turnR.mw, this.turnR.mh), a2 && _.narrow && !_.short && this.bg.mistAt(this.cols.filter((e3) => e3.shown).map((e3) => {
      let t3 = this.mid.x + e3.x, n3 = this.mid.y + e3.y + (e3.lay.dy ?? 0);
      return [t3 - 6, n3 - 6, t3 + e3.w + 6, n3 + e3.h + 6].map(Math.round);
    }));
  }
  restack(e2) {
    this.stack = e2;
    let [t2, n2] = this.cols, r2 = this.mid;
    e2 ? (r2.lay.dir = `col`, r2.lay.gap = 6, r2.lay.justify = `center`, r2.kids.splice(0, r2.kids.length, this.heroBox, t2, n2), t2.lay.dir = `row`, n2.lay.dir = `row`, t2.lay.gap = 4, n2.lay.gap = 4) : (r2.lay.dir = `row`, r2.lay.gap = 6, r2.lay.justify = `start`, r2.kids.splice(0, r2.kids.length, t2, this.heroBox, n2), t2.lay.dir = `col`, n2.lay.dir = `col`, t2.lay.gap = this.sideGearGap(), n2.lay.gap = this.sideGearGap());
  }
}, Je = class extends P {
  ready;
  constructor(e2, t2, n2) {
    super(e2, { ...t2, w: n2.size, h: n2.size });
    let r2 = `${n2.avatar ?? ``}|${n2.frame ?? ``}|${n2.outfit ?? ``}`;
    if (te({ name: r2, avatar: n2.avatar ?? ``, frame: n2.frame ?? ``, outfit: n2.outfit ?? `` }), n2.ring === `online` && !n2.offline && !(n2.frame && m(`frame/${n2.frame}`))) {
      let t3 = Math.min(3, Math.max(2, n2.size * 0.05));
      this.add(new R(e2, { abs: { x: 0, y: 0 }, w: n2.size, h: n2.size }, (e3, n3, r3) => {
        e3.save(), e3.shadowColor = O.jade400, e3.shadowBlur = 8 * n3, e3.strokeStyle = O.jade400, e3.lineWidth = t3 * n3, e3.beginPath(), e3.arc(r3 / 2, r3 / 2, r3 / 2 + (1 + t3 / 2) * n3, 0, Math.PI * 2), e3.stroke(), e3.restore();
      }, 12));
    }
    let i2 = this.add(new de(e2, { abs: { x: 0, y: 0 } }, { name: r2, sect: n2.sect, gender: n2.gender, realm: n2.realm, size: n2.size, ring: n2.ring === `realm` ? `realm` : `none`, offline: n2.offline, motion: n2.motion ?? n2.size >= 96 }));
    this.ready = i2.ready;
  }
}, Ye = class extends B {
  constructor(e2, t2, n2, r2) {
    super(e2, t2, n2, r2, 0, void 0, void 0, true);
    let i2 = this.kids[0];
    i2 && (i2.shown = false);
  }
}, Xe = class extends R {
  tw = null;
  constructor(e2, t2, n2, r2) {
    let i2 = r2.startsWith(`#`) ? r2 : O.rose500;
    super(e2, t2, (e3, t3, r3, a2) => {
      let o2 = r3 / 2, s2 = a2 / 2, c2 = Math.min(r3, a2) / 2;
      if (n2 >= 3) {
        e3.save(), e3.translate(o2, s2);
        for (let t5 = 0; t5 < 360; t5 += 22) e3.beginPath(), e3.moveTo(0, 0), e3.arc(0, 0, c2, t5 * Math.PI / 180, (t5 + 8) * Math.PI / 180), e3.closePath(), e3.fillStyle = j(i2, 0.55), e3.fill();
        e3.globalCompositeOperation = `destination-in`;
        let t4 = e3.createRadialGradient(0, 0, 0, 0, 0, c2);
        t4.addColorStop(0, `#000`), t4.addColorStop(0.6, `#000`), t4.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = t4, e3.fillRect(-c2, -c2, c2 * 2, c2 * 2), e3.restore();
      } else {
        let t4 = e3.createRadialGradient(o2, s2, 0, o2, s2, c2);
        t4.addColorStop(0, j(i2, 0.55)), t4.addColorStop(1, j(i2, 0)), e3.fillStyle = t4, e3.beginPath(), e3.arc(o2, s2, c2, 0, Math.PI * 2), e3.fill();
      }
    }), n2 >= 3 && this.c.setAlpha(0.8), n2 >= 4 && !E() && this.c.once(q.GameObjects.Events.DESTROY, () => this.tw?.remove()), this.spin = n2 >= 4;
  }
  spin = false;
  after() {
    let e2 = this.c.list[0];
    if (!e2 || !this.spin || E()) return;
    let t2 = this.k;
    e2.setOrigin(0.5).setPosition(this.w * t2 / 2, this.h * t2 / 2), this.tw ??= this.scene.tweens.add({ targets: e2, angle: 360, duration: 24e3, repeat: -1 });
  }
};
export { qe as a, Ne as c, Te as d, Ee as f, $ as i, Ie as l, Ce as m, Ye as n, Je as o, J as p, He as r, Re as s, Xe as t, De as u };
