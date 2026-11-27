// Thiên Kiếp Lục — src/game/engine/char.js
import { r as e } from "../core/rolldownRuntime.js";
import { Wt as t, wt as n } from "../data/nguyenThan.js";
import { Dg as r, Qs as i, dg as a, hg as o, ll as s, pg as c, tg as l } from "../data/maps.js";
import { $r as u } from "../data/tinhVuc.js";
import { m as d, n as f, o as p, r as m } from "../data/artIndex.js";
import { _ as h, v as g, w as _ } from "../core/i18nTranslator.js";
import { f as v, l as y, o as b } from "./tex.js";
import { a as x } from "../ui/titlePlate.js";
import { nt as S } from "../hud/BossDamageRankingHud.js";
import { t as C } from "../data/vietnameseDisplayNames.js";
import { c as w } from "../data/shared.js";
import { n as T } from "./motion.js";
import { a as ee } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as te } from "./phaser.js";
import { Q as E, W as ne, ct as D, dt as O, i as k, n as A, r as j, rt as M, tt as N, ut as P } from "../ui/canvasFlexLayoutNode.js";
import { i as re } from "../ui/parts.js";
import { l as ie } from "./canvasFilter.js";
import { D as F } from "../ui/layout.js";
import { E as ae, P as oe, S as I, _ as se, b as ce } from "../ui/pop.js";
import { a as le } from "../ui/scroll.js";
import { t as ue } from "../ui/portrait.js";
import { t as L } from "../ui/canvasButtonsAndInputs.js";
import { $t as de, C as fe, Jt as R, Qt as pe, T as me, Yt as z, Zt as B, en as he, n as ge, tn as _e, yt as V, z as H } from "../ui/window.js";
import { i as ve, t as ye, yi as U } from "../data/itemsAndEquipmentCatalog.js";
import { t as be } from "../core/art.js";
import { t as xe } from "../ui/plate.v2.js";
import { n as Se } from "../ui/plate.js";
var W = e(te(), 1), G = class extends I {
  destroy() {
    this.fit.destroy(), super.destroy();
  }
  pic = null;
  fit = new ce();
  url = ``;
  acc = ``;
  bleedTo = [0, 0, 0];
  card = null;
  wash = false;
  mists = [];
  mistAt(e2) {
    JSON.stringify(e2) !== JSON.stringify(this.mists) && (this.mists = e2, this.update(`${this.url}|${this.acc}|${+!!this.pic}${this.tag()}`));
  }
  tag() {
    return `${this.card ? `|c` : ``}${this.wash ? `|w` : ``}${this.mists.length ? `|m${JSON.stringify(this.mists)}` : ``}`;
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2] = this.bleedTo = this.card ? [0, 0, 0] : ge(this, e2, t2, n2);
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
        }) ?? i2, o3, s3, i2.width * a3, i2.height * a3), this.wash && we(e3, n3, r3, i2), this.mists.length && ie(e3, n3, r3, this.mists.map((e4) => e4.map((e5) => e5 * t3)), 10 * t3);
      }
      if (this.card) {
        Te(e3, n3, r3, t3, this.card);
        return;
      }
      let a2 = n3 * 0.5, o2 = r3 * 0.58, s2 = Math.SQRT2 * Math.max(a2, n3 - a2), c2 = Math.SQRT2 * Math.max(o2, r3 - o2), l2 = this.acc || E.sky300;
      e3.save(), e3.translate(a2, o2), e3.scale(1, c2 / s2);
      let u2 = e3.createRadialGradient(0, 0, 0, 0, 0, s2);
      u2.addColorStop(0, P(l2, 0.22)), u2.addColorStop(0.62, P(l2, 0)), e3.fillStyle = u2, e3.fillRect(-s2, -s2, s2 * 2, s2 * 2), e3.restore(), this.bleedTo.some(Boolean) && fe(e3, n3, r3, [false, false, false], me(this));
    }), g.touch && (this.maxRasterK = 2), pe.add(this), this.set(n2, r2);
  }
  had = false;
  toneAsked = null;
  ready(e2, t2) {
    let n2 = this.pic;
    return n2 && this.wash && !b(n2) ? (this.toneAsked !== n2 && (this.toneAsked = n2, v(n2).then(() => {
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
    let i2 = !r2 && e2 ? ae(e2) : null;
    i2 && (this.pic = i2), this.blank = !!e2 && !this.pic, this.update(`${e2}|${n2}|${+!!this.pic}${this.tag()}`), !r2 && e2 && !i2 && y(e2).then((t3) => {
      this.url === e2 && this.c.active && (this.pic = t3, this.blank = false, this.update(`${e2}|${n2}|1${this.tag()}`));
    });
  }
}, K = 0.3, Ce = (e2) => b(e2) ?? { rgb: [200, 210, 220], l: 150, s: K };
function we(e2, t2, n2, r2) {
  let { rgb: i2, l: a2, s: o2 } = Ce(r2), s2 = i2.map((e3) => Math.round(e3 + (255 - e3) * 0.55)), c2 = 0.2126 * s2[0] + 0.7152 * s2[1] + 0.0722 * s2[2], l2 = Math.max(0.15, Math.min(0.6, (160 - a2) / Math.max(1, c2 - a2))), u2 = Math.max(0, Math.min(0.6, 1 - K / Math.max(0.01, o2 * (1 - l2))));
  e2.save(), e2.globalCompositeOperation = `saturation`, e2.fillStyle = `rgba(128,128,128,${u2})`, e2.fillRect(0, 0, t2, n2), e2.globalCompositeOperation = `source-over`, e2.fillStyle = `rgba(${s2.join(`,`)},${l2})`, e2.fillRect(0, 0, t2, n2), e2.restore();
}
function Te(e2, t2, n2, r2, i2) {
  if (!i2.f && (typeof i2.r == `number` ? i2.r === 0 : i2.r.every((e3) => e3 === 0))) return;
  let a2 = i2.f * r2, o2 = document.createElement(`canvas`);
  o2.width = Math.ceil(t2), o2.height = Math.ceil(n2);
  let s2 = o2.getContext(`2d`), c2 = t2 * 2;
  s2.shadowColor = `#000`, s2.shadowBlur = a2, s2.shadowOffsetX = c2, s2.beginPath(), s2.roundRect(a2 / 2 - c2, a2 / 2, t2 - a2, n2 - a2, typeof i2.r == `number` ? i2.r * r2 : i2.r.map((e3) => e3 * r2)), s2.fill(), e2.save(), e2.globalCompositeOperation = `destination-in`, e2.drawImage(o2, 0, 0), e2.restore();
}
var q = class extends j {
  art;
  dot;
  r = -1;
  sz;
  constructor(e2, t2, n2, r2) {
    super(e2, { ...t2, w: r2, h: r2 }), this.sz = r2, this.art = this.add(new be(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, ``, { shadows: [[1, 0, O(0.35)]] })), this.dot = this.add(new k(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, ``, null)), this.set(n2);
  }
  set(e2) {
    let n2 = w(e2);
    if (n2 === this.r) return;
    this.r = n2;
    let r2 = d(n2), i2 = p(r2);
    this.art.shown = i2, this.dot.shown = !i2, i2 ? this.art.src(f(r2)) : this.dot.setSkin(`rb-dot${n2}@${this.sz}`, { r: M.pill, inset: [[2, `#ffffff`]], fill: t[n2]?.color ?? `#c8d0dc` });
  }
}, Ee = { xs: 12, sm: 14, md: 18, lg: 24 }, De = { xs: `xs`, sm: `sm`, md: `md`, lg: `xl` }, J = class extends j {
  badge;
  tx;
  o;
  constructor(e2, t2, n2) {
    let r2 = n2.size ?? `md`, i2 = n2.px ?? e2.fs(De[r2]);
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), this.o = { size: r2, onArt: n2.onArt }, this.badge = n2.badge === false ? null : this.add(new q(e2, {}, n2.realm, n2.mark ?? Ee[r2])), this.tx = this.add(n2.onArt ? new V(e2, {}, { px: i2, weight: 700, color: E.ink900, halo: E.navy900, align: `center` }, ``, 1.2) : new A(e2, { shrink: 1 }, { px: i2, weight: 700, color: N.title })), this.set(n2.realm, n2.layer, n2.label);
  }
  set(e2, n2, r2) {
    let i2 = w(e2), a2 = t[i2]?.color ?? `#c8d0dc`;
    this.badge?.set(i2), this.tx.text = r2 ?? C.realmAt(i2, n2), this.tx.style({ color: this.o.onArt ? D(a2.startsWith(`#`) ? a2 : `#c8d0dc`, 45, `#ffffff`) : D(a2.startsWith(`#`) ? a2 : `#c8d0dc`, 58, `#1a1430`) });
  }
}, Oe = class extends j {
  name;
  realm;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `center`, gap: 2, ...t2 });
    let r2 = { px: e2.fs(n2.paper ? `xl` : g.short ? `x2` : g.narrow ? `lg` : `xl`), weight: 700, color: n2.paper ? E.navy800 : `#ffffff`, halo: n2.paper ? void 0 : E.navy900, align: `center` };
    this.name = this.add(n2.paper ? new V(e2, {}, r2, n2.name ?? ``, 1.2) : new A(e2, { shrink: 1 }, r2, n2.name ?? ``)), this.name.shown = !!n2.name, this.realm = this.add(new J(e2, {}, { realm: n2.realm, layer: n2.layer, size: g.short && !n2.paper ? `lg` : g.ctl, onArt: !n2.paper }));
  }
  set(e2) {
    this.name.text = e2.name ?? ``, this.name.shown = !!e2.name, this.realm.set(e2.realm, e2.layer);
  }
}, Y = class extends j {
  plate;
  d;
  constructor(e2, t2, n2 = g.ctl) {
    super(e2, { dir: `row`, ...t2 });
    let r2 = e2.fs(n2);
    this.plate = this.add(new re(e2, {}, n2)), this.d = this.plate.add(new A(e2, { pad: [0, 0, 0, 0.4 * r2 / e2.k] }, { px: Math.max(e2.fs(`xs`), r2 * 0.6), weight: 800, color: E.jade700, halo: `#ffffff`, stroke: 1.5, shadowY: 0 })), this.d.shown = false;
  }
  ink;
  size(e2) {
    this.plate.role(e2), this.d.style({ px: Math.max(this.root.fs(`xs`), e2 * 0.6) }), this.d.lay.pad = [0, 0, 0, 0.4 * e2 / this.root.k];
  }
  set(e2, t2, n2 = false, r2 = false) {
    if (this.plate.value = S(e2), this.d.shown = !!t2, t2) {
      let e3 = `${t2 > 0 ? `▲` : `▼`} ${S(Math.abs(t2))}`;
      this.d.text = n2 && r2 ? h(`ui.inspect.vsMe`, { d: e3 }) : e3, this.d.style({ color: this.ink ?? (n2 ? r2 && t2 > 0 ? E.danger : E.sky700 : t2 < 0 ? E.danger : E.jade700) });
    }
  }
};
function X(e2, t2, n2) {
  let r2 = e2.set.bind(e2);
  e2.set = (i2) => (r2(i2), e2.lay.w = t2, e2.lay.h = n2, e2), e2.lay.w = t2, e2.lay.h = n2;
}
function ke(e2, t2, n2) {
  e2.set({ variant: `line`, iconSize: n2, dims: { w: t2, h: t2 } }), X(e2, t2, t2), e2.icon.lay.w = e2.icon.lay.h = n2;
}
function Ae(e2, t2, n2) {
  let [r2, i2, a2, o2, s2] = n2, c2 = Math.max(1, (i2 - a2) / 2);
  e2.set({ variant: `line`, round: true, text: t2, iconSize: o2, px: s2, dims: { w: r2, h: i2, pad: [0, c2 * 2, 0, c2 + (a2 - o2) / 2], gap: c2 * 2 + (a2 - o2) / 2 } }), X(e2, r2, i2), e2.icon.lay.w = e2.icon.lay.h = o2, e2.lay.justify = `start`;
  let l2 = e2.add(new k(e2.root, { abs: { x: c2, y: c2 }, w: a2, h: a2 }, `rail-pill-disc`, { ...ne.white, r: M.pill }));
  e2.c.moveTo(l2.c, 1);
  let u2 = 5 * c2 + a2, d2 = e2.measure.bind(e2);
  e2.measure = () => {
    d2(), e2.lay.w = e2.mw = Math.max(r2, Math.ceil(e2.label.mw + u2) + 1);
  };
}
var je = class extends j {
  v;
  u;
  d;
  constructor(e2, t2, n2) {
    super(e2, { dir: `col`, align: `end`, gap: 0, ...t2 });
    let r2 = this.add(new A(e2, {}, { px: n2.ch, weight: 900, italic: true, color: E.gold300, halo: E.navy900, stroke: 4, shadowY: 0 }, h(`ui.power.short`)));
    this.c.once(`destroy`, _(() => {
      r2.text = h(`ui.power.short`);
    }));
    let i2 = this.add(new j(e2, { dir: `row`, align: `end`, gap: Math.round(n2.val * 0.12 / e2.k) }));
    this.v = i2.add(new A(e2, {}, { px: n2.val, weight: 900, color: `#ffffff`, halo: E.navy900, stroke: 5, shadowY: 0 })), this.u = i2.add(new A(e2, {}, { px: n2.val, weight: 900, color: `#ffffff`, halo: E.navy900, stroke: 5, shadowY: 0 })), this.d = this.add(new A(e2, {}, { px: n2.d, weight: 800, color: E.danger, halo: `#ffffff`, stroke: 4, shadowY: 0 }));
  }
  set(e2, t2) {
    let n2 = S(e2), r2 = n2.match(/^(.*?\d)\s*(\D*)$/);
    this.v.text = r2 ? r2[1] : n2, this.u.text = r2?.[2] ?? ``, this.u.shown = !!r2?.[2], this.d.shown = !!t2, t2 && (this.d.text = h(`ui.inspect.vsMe`, { d: `${t2 > 0 ? `▲` : `▼`} ${S(Math.abs(t2))}` }), this.d.style({ color: t2 > 0 ? E.danger : E.sky700 }));
  }
}, Me = [...a].sort((e2, t2) => c[e2] - c[t2]), Z = [`weapon`, `robe`, `belt`, `wrist`], Ne = [`boots`, `pendant`, `artifact`, `ring`], Q = Z.length, Pe = 0.04, $ = { r: M.pill, fill: [[0, `#ffb54a`], [0.5, `#ff8a22`], [1, `#f2660f`]], border: [1.5, `#c2470d`], inset: [[1.5, `rgba(255,230,180,0.85)`]], drop: [[2, 3, O(0.22)]] }, Fe = class extends j {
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
    let r2 = g.narrow, i2 = !!n2.grow, a2 = r2 && g.short && !i2, o2 = this.cellSize(), s2 = n2.variant === `showcase` ? n2.mau : void 0;
    this.bg = this.add(new G(e2, { abs: { x: 0, y: 0 } })), n2.variant === `showcase` && (this.bg.wash = true), s2 && (this.bg.card = { r: s2.r, f: s2.f }, this.bg.haloSiblings = true), this.who = this.add(new Oe(e2, {}, { realm: 0 })), n2.under && n2.under(this.who), s2?.noBadge && this.who.realm.badge && (this.who.realm.badge.shown = false), this.mid = this.add(new j(e2, { dir: `row`, align: `center`, gap: 6 }));
    let c2 = (t3) => {
      let r3 = this.mid.add(new j(e2, { dir: `col`, gap: this.sideGearGap(), justify: i2 ? `center` : `start` }));
      for (let i3 of t3) {
        let t4 = r3.add(new j(e2, {})), a3 = t4.add(new ye(e2, {}, { size: o2, worn: true, compare: n2.live === `other`, placeholder: C.slot(i3), ghost: i3 === `weapon` ? void 0 : l[i3].icon, ...n2.cell?.(i3) ?? {} }));
        this.cells.set(i3, a3);
        let s3 = t4.add(new k(e2, { abs: { r: -5, y: -5 }, w: 16, h: 16, dir: `row`, align: `center`, justify: `center` }, `pd-up`, { r: M.pill, inset: [[2, `#ffffff`]], fill: [[0, E.jade400], [1, E.jade700]], drop: [[2, 0, O(0.25)]] }));
        s3.add(new A(e2, {}, { px: e2.fs(`microSm`), weight: 800, color: `#ffffff` }, `▲`)), s3.shown = false, s3.onTap(() => se(this.scene, le(s3), ``, h(`ui.gear.better`))), s3.sound = false, this.ups.set(i3, s3);
      }
      return r3;
    }, u2 = c2(Z);
    this.heroBox = this.mid.add(new j(e2, { dir: `col`, align: `center`, justify: `end`, grow: 1, shrink: 1 }));
    let d2 = c2(Ne);
    this.cols = [u2, d2], this.mid.c.sendToBack(this.heroBox.c), this.heroBox.c.setInteractive(new W.Geom.Rectangle(0, 0, 1, 1), W.Geom.Rectangle.Contains);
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
    this.scene.input.on(W.Input.Events.POINTER_MOVE, p2), this.scene.input.on(W.Input.Events.POINTER_UP, m2), this.c.once(W.GameObjects.Events.DESTROY, () => {
      this.scene?.input?.off(W.Input.Events.POINTER_MOVE, p2), this.scene?.input?.off(W.Input.Events.POINTER_UP, m2);
    }), this.pw = this.add(new j(e2, { dir: `col`, align: `center`, gap: 4 })), this.titleBox = this.pw.add(new j(e2, { dir: `row`, align: `center`, justify: `center` }));
    let _2 = n2.variant === `showcase` ? r2 && !g.short ? `lg` : `x2` : g.ctl, v2 = n2.variant === `showcase` && r2 && !g.short && n2.live === `me`, y2 = v2 && !s2 ? this.pw.add(new k(e2, { dir: `row`, align: `center`, pad: [2, 16] }, `mau-power-orange`, $)) : this.pw;
    this.power = y2.add(new Y(e2, {}, _2)), n2.variant === `showcase` && this.power.plate.dark(true, !v2 || !!s2, s2?.chInk), s2 && (this.power.size(s2.power), this.power.ink = s2.dInk), s2?.band && (this.power.plate.lay.h = Math.round(s2.power / e2.k * 1.3), this.pw.lay.gap = 0), s2?.fill && (this.power.plate.lay.h = Math.round(s2.power / e2.k * 1.15)), this.badges = n2.badges && !a2 ? this.pw.add(new j(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6 })) : null, this.badges && n2.badges(this.badges);
    let b2 = s2 ? s2.arrow : r2 ? void 0 : 36;
    if (this.turnL = this.add(new H(e2, { abs: { x: 12, b: 12 } }, `left`, () => this.turn(1), { tone: `gold`, size: b2 })), this.turnR = this.add(new H(e2, { abs: { r: 12, b: 12 } }, `right`, () => this.turn(-1), { tone: `gold`, size: b2 })), n2.variant === `showcase` && !s2?.band) {
      this.turnL.measure(), this.turnSpace = this.turnL.mh + 8, this.tools = this.add(new j(e2, { dir: `row`, align: `start`, justify: `center`, gap: s2 ? s2.railGap : 16 }));
      let t3 = s2?.rail, i3 = (n3, i4) => {
        if (t3?.pill) {
          let r3 = this.tools.add(new j(e2, { dir: `row`, align: `center` }));
          i4(r3);
          for (let e3 of r3.kids) e3 instanceof L && Ae(e3, n3, t3.pill);
          return r3;
        }
        let a3 = this.tools.add(new j(e2, { dir: `col`, align: `center`, gap: t3 ? 2 : 3, maxW: t3 ? void 0 : 104 })), o3 = a3.add(new j(e2, { dir: `row`, align: `center`, justify: `center` }));
        if (i4(o3), t3) for (let e3 of o3.kids) e3 instanceof L && ke(e3, t3.disc, t3.icon);
        if (v2 && !s2) a3.add(Se(e2, { pad: [1, 8] }, `ribbon`)).add(new V(e2, { maxW: 100 }, { px: e2.fs(`xs`), weight: 800, color: N.title, align: `center` }, n3));
        else {
          let i5 = a3.add(new V(e2, { maxW: t3 ? void 0 : 104 }, { px: t3 ? t3.label : e2.fs(r2 ? `xs` : `sm`), weight: 700, color: `#ffffff`, halo: E.navy900, stroke: t3 ? 4 : 3, shadowY: +!t3, align: `center` }, n3));
          !t3 && g.short && oe(i5, i5.fontPx, 104, 0.6);
        }
        return a3;
      };
      n2.special && i3(h(`ui.win.menhLuan`), (e3) => n2.special(e3, o2)), this.jadeTool = i3(h(`ui.win.jade`), (t4) => {
        this.jadeBtn = t4.add(new L(e2, {}, { size: g.ctl, variant: `soft`, round: true, icon: `mac-ngoc-g1`, iconSize: r2 ? 22 : 26 }, () => this.jadeTap()));
      }), n2.corner && i3(h(`ui.win.avatar`), (e3) => n2.corner(e3)), this.kids.splice(this.kids.indexOf(this.tools), 1), this.kids.splice(this.kids.indexOf(this.pw), 0, this.tools);
    } else {
      let t3 = s2?.band ? `b` : `y`;
      n2.corner && (this.corner = this.add(new j(e2, { abs: { r: r2 ? 8 : 10, [t3]: r2 ? 8 : 10 } })), n2.corner(this.corner)), this.special = this.add(new j(e2, { abs: { x: r2 ? 8 : 10, [t3]: r2 ? 8 : 10 }, dir: r2 ? `row` : `col`, align: `center`, gap: 6 })), n2.special && n2.special(this.special, o2), this.jadeBtn = this.special.add(new L(e2, {}, { size: g.ctl, variant: `soft`, round: true, icon: `mac-ngoc-g1`, iconSize: r2 ? 22 : 26 }, () => this.jadeTap())), s2?.band && (this.turnL.measure(), this.turnSpace = this.turnL.mh + 8, this.kids.splice(this.kids.indexOf(this.who), 1), this.kids.splice(this.kids.indexOf(this.pw), 0, this.who));
    }
    this.jadeBtn.shown = false, s2 && (this.who.name.style({ px: s2.name, ...s2.fill && { weight: 900 } }), this.who.realm.tx.style({ px: s2.realm, ...s2.fill && { weight: 800 } })), s2?.corners && (this.who.lay.align = `start`, this.who.realm.tx.style({ align: `left` }), this.cornerPw = this.add(new je(e2, { abs: { r: s2.corners.at[0], y: s2.corners.at[1] } }, s2.corners)), this.pw.shown = false, this.turnL.shown = this.turnR.shown = false), this.lay.dir = `col`, this.lay.align = `center`, this.c.bringToTop(this.who.c), this.lay.pad = a2 ? 6 : r2 ? [8, 6] : [10, 8, 10, 8], this.lay.gap = a2 ? 2 : 4;
  }
  jadeTap() {
    let e2 = this.d?.equipment.jade;
    e2 ? ve(this.scene, this.jadeBtn, { item: e2, actions: this.o.jade?.actions(e2) }) : this.o.jade?.empty(this.jadeBtn);
  }
  get short() {
    return g.narrow && g.short && !this.o.grow;
  }
  cellSize() {
    let e2 = g.narrow;
    return this.o.variant === `showcase` ? this.o.mau?.cell ?? (g.touch ? 52 : 54) : this.short ? 40 : this.o.grow && e2 && !g.short ? 52 : e2 ? 46 : 54;
  }
  sideGearGap() {
    return this.o.mau?.gap ?? (this.short ? 4 : this.o.grow ? 12 : g.narrow ? 6 : 8);
  }
  sideGearHeight() {
    return Q * this.cellSize() * F() + (Q - 1) * this.sideGearGap();
  }
  stackGearHeight() {
    return 2 * this.cellSize() * F() + 2 * (this.mid.lay.gap ?? 6);
  }
  cell(e2) {
    return this.cells.get(e2);
  }
  minGrowH() {
    this.who.measure(), this.pw.measure(), this.cols[0].measure();
    let e2 = this.bareOn ? 0 : this.stack ? this.stackGearHeight() + 72 : this.sideGearHeight();
    return this.o.variant === `showcase` && this.o.mau?.fill ? (this.tools?.measure(), 16 + this.who.mh + e2 + (this.pw.shown ? this.pw.mh + 6 : 0) + (this.tools?.shown ? this.tools.mh + 6 : 0) + 6) : this.o.variant === `showcase` ? (this.tools?.measure(), 16 + this.who.mh + e2 + this.turnSpace + this.pw.mh + (this.tools?.shown ? this.tools.mh : 0) + 18) : (this.short ? 12 : g.narrow ? 16 : 20) + 2 * (this.short ? 2 : 4) + this.who.mh + this.pw.mh + e2;
  }
  turn(e2) {
    this.view += e2, this.heroSigCheck();
  }
  set(e2) {
    this.d = e2;
    let a2 = `${e2.sect}|${e2.gender}|${e2.realm}`;
    a2 !== this.viewKey && (this.viewKey = a2, this.view = 0, this.heroSig = ``), this.bg.set(m(e2.bg, e2.sect), e2.sect ? n[e2.sect]?.colors.accent : t[e2.realm]?.color), this.who.set({ name: this.short ? void 0 : e2.name, realm: e2.realm, layer: e2.layer }), this.o.mau?.realmInk && this.who.realm.tx.style({ color: this.o.mau.realmInk });
    let c2 = e2.equipment.jade;
    this.jadeBtn.shown = !!c2 || !!this.o.jade, this.jadeTool && (this.jadeTool.shown = this.jadeBtn.shown), this.tools && (this.tools.shown = !!this.o.special || !!this.o.corner || this.jadeBtn.shown), this.jadeBtn.set({ icon: i[c2?.id ?? ``]?.icon ?? `mac-ngoc-g1` }), this.jadeBtn.icon.c.setAlpha(c2 ? 1 : 0.45);
    let l2 = u(e2);
    for (let [t2, n2] of this.cells) n2.item = e2.equipment[t2] ?? null, n2.set({ placeholder: C.slot(t2), emptyLock: !n2.item && !r(t2, l2, e2.legacyGearSlots) ? C.slotLock(t2) : void 0 }), this.o.variant === `showcase` && (n2.glow = false, n2.aura = 0, n2.run = null), t2 === `weapon` && n2.set({ ghost: e2.sect ? o[e2.sect]?.icon : void 0 });
    let d2 = e2.title && s[e2.title] && !this.short && !this.o.live ? e2.title : ``;
    if (d2 !== this.titleId && (this.titleId = d2, this.titleBox.clear(), d2)) {
      let e3 = this.titleBox.add(new xe(this.root, {}, d2, g.touch ? 34 : 28));
      this.o.ontitle && e3.onTap(this.o.ontitle);
    }
    this.titleBox.shown = !!d2, this.power.set(e2.power, e2.delta, this.o.live === `other`, g.dev === `phone`), this.cornerPw?.set(e2.power, e2.delta), this.heroSigCheck();
  }
  setBetterSlots(e2) {
    for (let [t2, n2] of this.ups) {
      let r2 = e2.has(t2);
      r2 && !n2.shown && !T() && this.scene.tweens.add({ targets: n2.c, y: `-=${2 * this.k}`, duration: 600, yoyo: true, repeat: 2 }), n2.shown = r2;
    }
  }
  roomFor(e2) {
    let t2 = this.d, n2 = t2?.title ? s[t2.title] : void 0, r2 = t2 ? B(t2) : 1;
    return this.o.live ? Math.max(Math.ceil(e2 * (z.t + r2 - 1)), n2 ? _e(e2, this.k, x(n2.id, n2.tier), r2) : 0) : 0;
  }
  dirtyArt() {
    U(this);
  }
  bareOn = false;
  bare(e2) {
    if (e2 !== this.bareOn) {
      this.bareOn = e2;
      for (let t2 of [...this.cols, this.turnL, this.turnR, this.pw, this.special, this.corner]) t2 && (t2.shown = !e2);
      this.want = { h: 0, stack: false }, U(this);
    }
  }
  heroSize(e2, t2, n2 = !!this.o.grow && e2 > 0 && t2 > 1.8 * e2) {
    let r2 = g.narrow, i2 = !!this.o.grow, a2 = this.bareOn || n2 ? 0 : this.cellSize(), o2 = this.d, s2 = n2 ? Math.max(1, t2 - this.stackGearHeight()) : t2, c2 = i2 && s2 > 0 ? Math.max(84, Math.min(380, Math.round((s2 + 20) / 1.3))) : this.short ? 108 : r2 ? this.o.variant === `showcase` ? 220 : 160 : 262, l2 = e2 ? n2 ? Math.max(1, Math.min(380, Math.floor(s2 / 1.3), Math.floor((e2 - 12) / 1.1))) : Math.max(84, Math.min(c2, Math.floor((e2 - 2 * a2 - 12) / 0.75))) : c2;
    if (this.o.live && this.o.mau?.fill && i2 && s2 > 0) {
      let t3 = Math.min(420, this.o.mau?.bodyMax ?? 1 / 0, Math.floor((e2 - 2 * a2) / 0.62), this.railH ? 1 / 0 : he(s2, o2 ? B(o2) : 1)), r3 = Math.min(t3, Math.floor(s2 / 1.3)), i3 = this.o.mau?.titleDrop ?? 0;
      for (let e3 = 0; e3 < 3; e3++) r3 = Math.max(n2 ? 1 : 84, Math.min(t3, Math.floor((s2 - 2 - 0.55 * this.roomFor(r3) + i3 * r3) / 1.02)));
      return { h: r3, stack: n2 };
    }
    if (this.o.live) {
      let t3 = e2 > 0 ? Math.max(1, e2 - 2 * a2 - 12) : l2 * 0.95, r3 = i2 && s2 > 0 ? s2 : 1 / 0, c3 = de(t3, r3, l2, o2 ? B(o2) : 1);
      return { h: Math.max(1, Math.min(c3, Math.floor((r3 - this.roomFor(c3)) / (this.o.mau ? 1.1 : 1.18 + z.b)))), stack: n2 };
    }
    return { h: o2?.back || o2?.ml ? Math.max(84, Math.round(l2 * 0.86)) : l2, stack: n2 };
  }
  want = { h: 0, stack: false };
  railH = 0;
  heroSigCheck() {
    let e2 = this.d;
    if (!e2 || this.o.variant === `showcase` && !this.want.h) return;
    let t2 = { sect: e2.sect, gender: e2.gender, realm: e2.realm, layer: e2.layer, outfit: e2.outfit, back: e2.back, spirit: e2.spirit, ml: e2.ml, ...this.o.live && e2.title ? { title: e2.title } : {} }, n2 = this.want.h || this.heroSize(this.w ? this.w - 16 : 0, 0).h;
    this.heroBox.lay.pad = [this.roomFor(n2), 0, this.o.live ? Math.ceil(n2 * (this.o.mau ? Pe : z.b)) : 0, 0];
    let r2 = `${JSON.stringify(t2)}|${n2}|${this.view}`;
    if (r2 === this.heroSig) return;
    this.heroSig = r2;
    let i2 = this.hero, a2 = this.hero = this.heroBox.add(new R(this.root, {}, t2, n2, this.view, void 0, this.o.live ? { mine: this.o.live === `me`, ceil: () => this.who, titleK: this.o.mau?.titleK, titleDrop: this.o.mau?.titleDrop, stillRealm: this.o.variant === `showcase` } : void 0));
    if (a2.breathe(200), !i2) return;
    i2.lay.abs = { x: i2.x, y: i2.y }, a2.c.setAlpha(0);
    let o2 = () => {
      i2.parent?.remove(i2), a2.c.active && a2.c.setAlpha(1);
    };
    a2.ready.then(o2, o2);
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
    let a2 = g.narrow, o2 = !!this.o.grow, s2 = this.short ? [6, 6, 6, 6] : a2 ? [8, 6, 8, 6] : [10, 8, 10, 8], c2 = this.short ? 2 : 4, l2 = n2 - s2[1] - s2[3], u2 = Math.max(this.corner ? (this.corner.measure(), this.corner.mw) : 0, this.special ? (this.special.measure(), this.special.mw) : 0);
    this.who.lay.maxW = Math.max(40, l2 - (u2 ? 2 * (u2 + 2) : 0));
    let d2 = o2 ? Math.min(l2, 560) : l2;
    this.who.measure(), this.pw.measure();
    let f2 = o2 ? r2 - s2[0] - s2[2] - this.who.mh - this.pw.mh - 2 * c2 + 18 : 0, p2 = this.heroSize(d2, f2);
    (p2.h !== this.want.h || p2.stack !== this.want.stack) && (this.want = p2, p2.stack !== this.stack && this.restack(p2.stack), this.heroSigCheck(), U(this)), this.mid.lay.w = d2, this.mid.lay.dy = 5, o2 || (delete this.mid.lay.h, this.mid.measure()), this.mid.lay.h = Math.max(0, (o2 ? f2 : this.mid.mh) - 18), this.mid.measure(), this.turnL.measure();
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
    this.turnL.measure(), this.who.lay.maxW = i2, a2?.corners && this.cornerPw && (this.cornerPw.measure(), this.who.lay.maxW = this.who.name.lay.maxW = this.who.realm.lay.maxW = Math.max(60, n2 - 2 * a2.corners.at[0] - this.cornerPw.mw - a2.corners.chipGap)), this.who.measure(), this.pw.measure(), this.tools?.measure();
    let s2 = this.tools?.shown ? this.tools.mh + 6 : 0, c2 = a2?.corners;
    this.railH = s2, c2 && (this.who.lay.abs = { x: c2.at[0], y: c2.at[1] });
    let l2 = o2 ? 2 : 6, u2 = r2 - 16 - this.who.mh - (this.pw.shown ? this.pw.mh + l2 : 0) - s2 - l2, d2 = n2 - 2 * Math.max(8, Math.round(n2 * 0.05)), f2 = this.bareOn ? 0 : this.sideGearHeight(), p2 = this.o.grow ? Math.max(f2, u2) : 0, m2 = this.heroSize(i2, p2, false);
    if (!this.o.live && this.o.grow && p2 && (m2.h = Math.min(m2.h, Math.max(84, Math.floor((p2 - this.roomFor(m2.h)) / 1.3)))), m2.h !== this.want.h && (this.want = m2, this.heroSigCheck(), U(this)), this.mid.lay.w = d2, this.mid.lay.dy = 0, a2 && (this.cols[0].lay.dy = this.cols[1].lay.dy = Math.min(a2.dy, Math.max(0, (p2 - f2) / 2))), this.o.grow ? this.mid.lay.h = p2 : delete this.mid.lay.h, a2?.fill && this.o.grow && this.want.h) {
      let e3 = this.want.h, t3 = this.roomFor(e3) + 1.18 * e3 + Math.ceil(e3 * Pe), n3 = s2 ? 0.94 : 1.04;
      this.heroBox.lay.dy = Math.round(p2 - 2 - ((p2 - t3) / 2 + this.roomFor(e3) + n3 * e3));
    }
    this.mid.measure();
    let h2 = this.o.artBelow?.() ?? 0;
    this.bg.lay.abs = { x: 0, y: 0 }, this.bg.lay.w = n2, this.bg.lay.h = r2 + h2, this.bg.measure(), this.turnR.measure();
    let _2 = a2 ? Math.max(8, a2.arrowDist - a2.arrow) : Math.max(40, Math.min(88, n2 * 0.2)), v2 = Math.min(_2, n2 - this.turnL.mw - this.turnR.mw - 16), y2 = (n2 - this.turnL.mw - this.turnR.mw - v2) / 2;
    this.lay.pad = c2 ? [8 + this.who.mh, 8, 8, 8] : 8, this.lay.gap = o2 ? 2 : 6, super.arrange(e2, t2, n2, r2);
    let b2 = this.hero, x2 = this.mid.y + this.mid.h - this.turnL.mh - 4, S2 = b2 ? this.mid.y + this.heroBox.y + b2.y + b2.bodyH : 0, C2 = Math.max(this.mid.y, Math.min(x2, b2 ? a2 ? S2 + a2.arrowY - this.turnL.mh / 2 : S2 + 0.07 * b2.bodyH + 2 : x2));
    this.turnL.lay.abs = { x: y2, y: C2 }, this.turnR.lay.abs = { x: y2 + this.turnL.mw + v2, y: C2 }, this.turnL.arrange(y2, C2, this.turnL.mw, this.turnL.mh), this.turnR.arrange(y2 + this.turnL.mw + v2, C2, this.turnR.mw, this.turnR.mh), a2 && g.narrow && !g.short && this.bg.mistAt(this.cols.filter((e3) => e3.shown).map((e3) => {
      let t3 = this.mid.x + e3.x, n3 = this.mid.y + e3.y + (e3.lay.dy ?? 0);
      return [t3 - 6, n3 - 6, t3 + e3.w + 6, n3 + e3.h + 6].map(Math.round);
    }));
  }
  restack(e2) {
    this.stack = e2;
    let [t2, n2] = this.cols, r2 = this.mid;
    e2 ? (r2.lay.dir = `col`, r2.lay.gap = 6, r2.lay.justify = `center`, r2.kids.splice(0, r2.kids.length, this.heroBox, t2, n2), t2.lay.dir = `row`, n2.lay.dir = `row`, t2.lay.gap = 4, n2.lay.gap = 4) : (r2.lay.dir = `row`, r2.lay.gap = 6, r2.lay.justify = `start`, r2.kids.splice(0, r2.kids.length, t2, this.heroBox, n2), t2.lay.dir = `col`, n2.lay.dir = `col`, t2.lay.gap = this.sideGearGap(), n2.lay.gap = this.sideGearGap());
  }
}, Ie = class extends j {
  ready;
  constructor(e2, t2, n2) {
    super(e2, { ...t2, w: n2.size, h: n2.size });
    let r2 = `${n2.avatar ?? ``}|${n2.frame ?? ``}|${n2.outfit ?? ``}`;
    if (ee({ name: r2, avatar: n2.avatar ?? ``, frame: n2.frame ?? ``, outfit: n2.outfit ?? `` }), n2.ring === `online` && !n2.offline && !(n2.frame && p(`frame/${n2.frame}`))) {
      let t3 = Math.min(3, Math.max(2, n2.size * 0.05));
      this.add(new I(e2, { abs: { x: 0, y: 0 }, w: n2.size, h: n2.size }, (e3, n3, r3) => {
        e3.save(), e3.shadowColor = E.jade400, e3.shadowBlur = 8 * n3, e3.strokeStyle = E.jade400, e3.lineWidth = t3 * n3, e3.beginPath(), e3.arc(r3 / 2, r3 / 2, r3 / 2 + (1 + t3 / 2) * n3, 0, Math.PI * 2), e3.stroke(), e3.restore();
      }, 12));
    }
    let i2 = this.add(new ue(e2, { abs: { x: 0, y: 0 } }, { name: r2, sect: n2.sect, gender: n2.gender, realm: n2.realm, size: n2.size, ring: n2.ring === `realm` ? `realm` : `none`, offline: n2.offline, motion: n2.motion ?? n2.size >= 96 }));
    this.ready = i2.ready;
  }
}, Le = class extends R {
  constructor(e2, t2, n2, r2) {
    super(e2, t2, n2, r2, 0, void 0, void 0, true);
    let i2 = this.kids[0];
    i2 && (i2.shown = false);
  }
}, Re = class extends I {
  tw = null;
  constructor(e2, t2, n2, r2) {
    let i2 = r2.startsWith(`#`) ? r2 : E.rose500;
    super(e2, t2, (e3, t3, r3, a2) => {
      let o2 = r3 / 2, s2 = a2 / 2, c2 = Math.min(r3, a2) / 2;
      if (n2 >= 3) {
        e3.save(), e3.translate(o2, s2);
        for (let t5 = 0; t5 < 360; t5 += 22) e3.beginPath(), e3.moveTo(0, 0), e3.arc(0, 0, c2, t5 * Math.PI / 180, (t5 + 8) * Math.PI / 180), e3.closePath(), e3.fillStyle = P(i2, 0.55), e3.fill();
        e3.globalCompositeOperation = `destination-in`;
        let t4 = e3.createRadialGradient(0, 0, 0, 0, 0, c2);
        t4.addColorStop(0, `#000`), t4.addColorStop(0.6, `#000`), t4.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = t4, e3.fillRect(-c2, -c2, c2 * 2, c2 * 2), e3.restore();
      } else {
        let t4 = e3.createRadialGradient(o2, s2, 0, o2, s2, c2);
        t4.addColorStop(0, P(i2, 0.55)), t4.addColorStop(1, P(i2, 0)), e3.fillStyle = t4, e3.beginPath(), e3.arc(o2, s2, c2, 0, Math.PI * 2), e3.fill();
      }
    }), n2 >= 3 && this.c.setAlpha(0.8), n2 >= 4 && !T() && this.c.once(W.GameObjects.Events.DESTROY, () => this.tw?.remove()), this.spin = n2 >= 4;
  }
  spin = false;
  after() {
    let e2 = this.c.list[0];
    if (!e2 || !this.spin || T()) return;
    let t2 = this.k;
    e2.setOrigin(0.5).setPosition(this.w * t2 / 2, this.h * t2 / 2), this.tw ??= this.scene.tweens.add({ targets: e2, angle: 360, duration: 24e3, repeat: -1 });
  }
};
export { Fe as a, q as c, $ as i, J as l, Le as n, Ie as o, Me as r, Y as s, Re as t, G as u };
