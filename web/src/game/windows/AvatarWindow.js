// Thiên Kiếp Lục — src/game/windows/AvatarWindow.js
import { $ as e, G as t, U as n } from "../core/client.js";
import { xt as r } from "../data/nguyenThan.js";
import { El as i, Gf as a, Jl as o, Lu as s, Nu as c, Qs as l, Xl as u, Yl as d, gp as f, ql as p } from "../data/maps.js";
import { D as m, O as h, T as g, c as _, d as v, h as y, i as b, m as x, p as S, r as C, s as w, u as T, y as E } from "../data/cosmetic.js";
import { n as D, o as O } from "../data/artIndex.js";
import { _ as k, d as A, r as ee, v as j } from "../core/i18nTranslator.js";
import { a as M, c as N, r as P } from "../core/gameSessionStore.js";
import { d as te, u as ne, v as re } from "../core/responsiveUiScaler.js";
import { t as F } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { Jo as I, o as ie, qo as ae, ti as oe } from "../network/net.js";
import { c as se, d as L, h as ce, l as le, s as ue, u as de } from "../hud/PartyAndTargetFramesHud.js";
import { g as R } from "../ui/copy.js";
import { V as fe } from "../core/assets.js";
import { K as pe, L as me, P as he, Q as z, R as ge, U as _e, X as ve, _ as ye, dt as B, h as be, i as V, n as H, ot as xe, r as U, rt as W, tt as G } from "../ui/canvasFlexLayoutNode.js";
import { a as Se, r as Ce } from "../ui/parts.js";
import { F as we, M as Te, N as Ee, S as De, c as Oe, y as ke } from "../ui/pop.js";
import { a as Ae, r as je } from "../ui/scroll.js";
import { O as Me, _ as Ne, c as Pe, g as Fe, o as Ie, t as K } from "../ui/canvasButtonsAndInputs.js";
import { Bt as Le, Ct as Re, Dt as ze, F as Be, I as Ve, Jt as He, Mt as Ue, U as We, X as Ge, Xt as Ke, Zt as q, at as qe, d as Je, it as Ye, k as Xe, kt as J, m as Ze, rt as Qe, t as $e, zt as et } from "../ui/window.js";
import { $t as tt, Bt as nt, Ft as rt, Gt as it, Ht as at, It as ot, Jt as st, Kt as ct, Lt as lt, Mt as ut, Nt as dt, Pt as ft, Qt as pt, Rt as mt, Ut as ht, Vt as gt, Wt as _t, Xt as vt, Yt as yt, Zt as bt, an as xt, en as St, in as Ct, jt as wt, li as Tt, nn as Et, qt as Dt, rn as Ot, tn as kt, zt as At } from "../data/itemsAndEquipmentCatalog.js";
import { t as jt } from "../core/art.js";
import { t as Mt } from "../data/money.js";
import { E as Nt } from "../data/cultivationFormulasCatalog.js";
import { n as Pt, o as Y, t as Ft, u as It } from "../engine/char.js";
import { s as Lt } from "../data/companion.js";
import { n as Rt, r as zt, t as Bt } from "../shared/cabinet.js";
import { t as Vt } from "../core/ml.js";
import { s as Ht } from "../core/kd.js";
var X = (e2) => {
  let t2 = Bt[e2] ?? Bt[1];
  return t2.startsWith(`#`) ? t2 : z.rose500;
}, Ut = () => j.short ? `short` : j.narrow ? `phone` : j.dev === `tablet` ? `tablet` : `desk`, Z = (e2, t2) => ge(t2, e2) ?? t2 * _e() * e2.tz / (te() * re()) * he(t2), Q = (e2, t2) => me(e2, t2) ?? Ye(t2 / ne(), e2);
function Wt(e2, t2, n2) {
  let r2 = Ut();
  if (r2 === `desk` || r2 === `tablet`) {
    let e3 = t2 * 0.7 * n2 / (r2 === `tablet` ? 300 : 240);
    return [Math.round(e3), Math.max(0, Math.round(t2 * 0.19 - 0.16 * e3))];
  }
  if (r2 === `phone`) {
    let e3 = t2 * n2 / 150;
    return [Math.round(e3), Math.round(t2 * 0.045 - 0.16 * e3)];
  }
  if (r2 === `short`) {
    let e3 = t2 * 0.73 * n2 / 150;
    return [Math.round(e3), Math.max(0, Math.round(t2 * 0.12 - 0.16 * e3))];
  }
  return [n2, j.short ? Q(e2, 50) : 38];
}
function Gt(e2, t2) {
  let n2 = Ut(), r2 = n2 === `desk` || n2 === `tablet` ? Q(e2, 46) : n2 === `phone` ? Q(e2, 31) : 0;
  return r2 ? { d: r2, icon: Math.round(r2 * 0.55), y: Math.round(t2 * (n2 === `phone` ? 0.47 : 0.5) - r2 / 2), x: Q(e2, n2 === `phone` ? 14 : 15) } : null;
}
var Kt = class extends U {
  bg;
  stage;
  over;
  fail;
  sig = ``;
  build;
  key;
  edge;
  pins = [];
  constructor(e2, t2, n2, r2, i2 = [0, 0, 0]) {
    super(e2.root, t2), this.key = n2, this.build = r2, this.fail = (t3) => e2.crash(t3), this.edge = i2, this.bg = this.add(new It(e2.root, { abs: { x: 0, y: 0 } })), this.stage = this.add(new Re(e2.root, { abs: { x: 0, y: 0 } })), this.over = this.add(new U(e2.root, { abs: { x: 0, y: 0 } }));
  }
  touch() {
    let e2 = this.key();
    e2 !== this.sig && (this.sig = e2, this.built = ``, this.root.dirty());
  }
  built = ``;
  pin(e2, t2) {
    return this.over.add(e2), this.pins.push([e2, t2]), e2;
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2] = this.edge, s2 = n2 + i2 + a2, c2 = r2 + o2;
    for (let e3 of [this.bg, this.stage, this.over]) e3.lay.abs = { x: -i2, y: 0 }, e3.lay.w = s2, e3.lay.h = c2, e3.measure();
    for (let [e3, t3] of this.pins) {
      if (!e3.shown) continue;
      e3.measure();
      let [n3, r3] = t3(s2, c2, e3);
      e3.lay.abs = { x: n3, y: r3 };
    }
    let l2 = `${this.sig}|${Math.round(s2)}x${Math.round(c2)}`;
    l2 !== this.built && (this.built = l2, this.stage.replace((e3) => this.build(e3, s2, c2), this.fail)), super.arrange(e2, t2, n2, r2);
  }
}, qt = (e2, t2 = 800) => ({ px: e2, weight: t2, color: `#ffffff`, halo: z.navy900, stroke: Math.max(3, Math.round(e2 * 0.2)), shadowY: 0 });
function Jt(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3), s2 = Ut(), c2 = s2 === `phone`, l2 = s2 === `short`, u2 = s2 === `tablet` && e2.scene.scale.height > e2.scene.scale.width, d2 = !c2 && !u2, f2 = $e(), p2 = l2 ? [0, 0, 0] : d2 ? [f2[3], 0, f2[2]] : [f2[3], f2[1], 0], m2 = l2 ? 10 : 0, h2 = t2.add(c2 ? new U(a2, { dir: `col`, align: `stretch` }) : new Yt(a2, { dir: u2 ? `col` : `row`, align: `stretch`, gap: l2 ? 12 : u2 ? 10 : Q(a2, 19) }, (t3) => s2 === `desk` ? Math.min(Math.max(Q(a2, 569), t3), e2.bodyMax() - r2() - m2) : e2.bodyMax() - r2() - m2)), g2 = s2 === `desk` ? Q(a2, 456) - f2[3] : s2 === `tablet` ? 440 : 300, _2 = d2 ? { w: g2, shrink: 0 } : u2 ? { h: 440, shrink: 0 } : { h: Q(a2, 216), shrink: 0 }, v2 = h2.add(new Kt(e2, _2, n2.heroKey, (e3, t3, r3) => n2.hero(e3, t3, r3), p2));
  if (v2.bg.card = { r: 0, f: 0 }, u2) {
    let t3 = v2.measure.bind(v2);
    v2.measure = () => {
      v2.lay.h = Math.round(Math.min(420, Math.max(320, e2.inner() * 9 / 16))), t3();
    };
  }
  let y2 = (e3, t3) => d2 && !l2 ? e3 : t3, b2 = () => e2.inner() - (c2 || u2 ? 0 : g2 + (l2 ? 12 : Q(a2, 19))), x2 = h2.add(new U(a2, { dir: `col`, align: `stretch`, ...c2 ? {} : { grow: 1, shrink: 1, w: 0 } })), S2 = () => Z(a2, l2 ? 14 : y2(32, 22)), C2 = l2 ? v2.pin(new U(a2, { dir: `col`, align: `start`, gap: Q(a2, -3) }), () => [Q(a2, 10), Q(a2, 8)]) : x2.add(new U(a2, { dir: `row`, align: `center`, justify: c2 ? `center` : `start`, gap: Q(a2, y2(14, 12)), pad: [Q(a2, y2(11, 10.5)), 0, 0, 0] })), w2 = C2.add(new H(a2, { shrink: 1 }, l2 ? qt(S2(), 800) : { px: S2(), weight: 800, color: z.navy950 }, ``)), T2 = C2.add(new U(a2, { dir: `row`, align: `center`, gap: Q(a2, y2(15, 13)) })), E2 = ``, D2 = C2.measure.bind(C2);
  C2.measure = () => {
    T2.measure();
    let e3 = l2 ? g2 - 2 * Q(a2, 10) : b2() - T2.mw - Q(a2, y2(14, 12)) - 4, t3 = `${w2.text}|${Math.round(e3)}`;
    t3 !== E2 && (E2 = t3, w2.style({ px: S2() }), w2.measure(), w2.mw > e3 && Ee(w2, S2(), e3, 0.6)), D2();
  };
  let O2 = l2 ? v2.pin(new U(a2, { dir: `row`, align: `center` }), (e3, t3, n3) => [(e3 - n3.mw) / 2, t3 - Q(a2, 18) - n3.mh / 2]) : x2.add(new U(a2, { dir: `row`, justify: c2 ? `center` : `start`, pad: [Q(a2, y2(9, 10.5)), 0, 0, 0] })), A2 = O2.add(new Te(a2, { shrink: 1 }, l2 ? { ...qt(Z(a2, 10.4)), align: `center` } : { px: Z(a2, y2(16, 11)), weight: 700, color: z.ink500, align: c2 ? `center` : `left` }, 1.2, l2 ? 3 : 2, ``)), ee2 = O2.measure.bind(O2);
  O2.measure = () => {
    A2.setWrap(l2 ? g2 - 2 * Q(a2, 10) : b2() - 4), ee2();
  }, J(v2, () => {
    let e3 = n2.model();
    v2.touch(), v2.bg.set(e3.bg, X(e3.tier)), w2.text = e3.name, T2.clear();
    let t3 = e3.tier === 1 || e3.tier === 2 || e3.tier === 4;
    T2.add(new V(a2, { h: Q(a2, l2 ? 18 : y2(31.5, 18)), minW: Q(a2, l2 ? 41 : y2(79, 47)), pad: [0, Q(a2, y2(16, 9))], dir: `row`, align: `center`, justify: `center` }, `nq-tier${e3.tier}-pill`, { r: W.pill, fill: X(e3.tier), drop: [[2, 0, B(0.22)]] })).add(new H(a2, {}, { px: Z(a2, l2 ? 10 : y2(20, 11.8)), weight: 800, color: t3 ? z.navy900 : `#ffffff` }, k(`ui.avatar.tier.${e3.tier}`)));
    let r3 = [e3.desc, e3.hint, e3.skin ?? ``].filter(Boolean);
    r3.length && T2.add(new We(a2, {}, e3.name, r3, Q(a2, l2 ? 21 : y2(33, 22))));
    let i3 = [e3.how?.text ?? e3.base ?? ``, ...e3.mods].filter(Boolean).join(` · `);
    A2.text = i3, O2.shown = !!i3;
  }, o2);
  let M2 = x2.add(new U(a2, { dir: `row`, align: `center`, gap: Q(a2, y2(10, 5.4)), pad: [Q(a2, y2(16.5, 15)), 0, 0, 0] })), N2 = M2.add(new H(a2, { shrink: 1 }, { px: Z(a2, l2 ? 12 : y2(16.2, 12.8)), weight: 700, color: z.ink500 }));
  M2.add(new U(a2, { grow: 1 }));
  let P2 = M2.add(new U(a2, { dir: `row`, align: `center`, gap: Q(a2, y2(10, 5.4)) })), te2 = l2 ? [45, 45, 54] : c2 ? [58, 58, 65] : [85, 85, 87], ne2 = wt.map((e3, t3) => P2.add(new K(a2, {}, { size: `sm`, variant: `line`, text: k(`ui.avatar.filter.${e3}`), dims: { h: Q(a2, l2 ? 24 : y2(33, 23.5)), w: Q(a2, te2[t3]), pad: [0, 2] }, px: Z(a2, l2 ? 10 : y2(18, 12.2)) }, () => n2.onFilter(e3))));
  if (l2) {
    let e3 = M2.add(new U(a2, { dir: `col`, align: `stretch` }));
    i2.tang(e3);
  }
  let re2 = c2 ? null : x2.add(new je(a2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: [Q(a2, 15.5), Q(a2, 11), 6, Q(a2, 16)] } })), F2 = re2 ? re2.content : x2.add(new U(a2, { dir: `col`, align: `stretch`, pad: [Q(a2, 14), 0, 6, 0] }));
  if (!c2 && i2.act) {
    let e3 = x2.add(new U(a2, { dir: `col`, align: `stretch`, pad: [Q(a2, 6), 0, l2 ? 0 : Math.max(0, Q(a2, 32) - f2[2]), 0] }));
    i2.act(e3);
  }
  if (c2) {
    let t3 = v2.measure.bind(v2);
    v2.measure = () => {
      let i3 = !!n2.model().wide, o3 = i3 ? 3 : 4, s3 = (e2.inner() - (o3 - 1) * Q(a2, 6)) / o3, c3 = i3 ? s3 * 10 / 16 : Zt(n2.tiles()[0] ?? { wide: i3 }, s3);
      for (let e3 of [C2, O2, M2]) e3.measure();
      let l3 = C2.mh + (O2.shown ? O2.mh : 0) + M2.mh + Q(a2, 14) + 2 * c3 + Q(a2, 7) + 6;
      v2.lay.h = Math.max(Q(a2, 150), Math.min(Q(a2, 216), Math.round(e2.bodyMax() - r2() - l3))), t3();
    };
  }
  J(M2, () => {
    let e3 = n2.model(), t3 = n2.filter();
    N2.text = e3.count, wt.forEach((e4, n3) => ne2[n3].set({ text: k(`ui.avatar.filter.${e4}`), selected: t3 === e4 }));
  }, o2);
  let I2 = /* @__PURE__ */ new Map();
  return J(F2, () => {
    for (let e3 of n2.tiles()) I2.get(e3.id)?.set(e3.sel, !!e3.current);
  }, o2), ze(F2, () => JSON.stringify([n2.model().empty, n2.model().wide, n2.tiles().map((e3) => [e3.id, e3.locked, e3.badge?.kind, e3.tier, e3.name])]), () => {
    I2 = /* @__PURE__ */ new Map();
    let t3 = n2.model();
    if (t3.empty) {
      F2.add(new Ie(a2, {}, { icon: `check-mark`, title: k(`ui.cos.allOpen`, { tab: t3.title }) })).act.add(new K(a2, {}, { size: j.ctl, variant: `line`, text: k(`ui.avatar.filter.all`) }, () => n2.onFilter(`all`)));
      return;
    }
    let r3 = !!t3.wide, i3 = () => b2() - (re2 ? Q(a2, 27) : 0) - 4, o3 = F2.add(new Je(a2, {}, { ...l2 ? { min: r3 ? 132 : 104 } : { cols: r3 ? c2 ? 3 : 2 : c2 ? 4 : 3 }, gap: Q(a2, y2(9, 6)), rowGap: Q(a2, y2(9, 7)), stretch: false, width: i3 }));
    for (let t4 of n2.tiles()) I2.set(t4.id, o3.add(new Xt(e2, { ...t4, onpick: () => {
      t4.onpick(), c2 && e2.body.scrollTo(0, true);
    } }, n2.thumb)));
  }, o2), h2;
}
var Yt = class extends U {
  hFn;
  constructor(e2, t2, n2) {
    super(e2, t2), this.hFn = n2;
  }
  measure() {
    super.measure(), this.mh = Math.max(120, this.hFn(this.mh));
  }
}, Xt = class extends U {
  ring;
  face;
  on;
  own;
  bed;
  owned = false;
  constructor(e2, t2, n2) {
    let r2 = e2.root;
    super(r2, { dir: `col`, align: `stretch`, gap: 3 });
    let i2 = this.add(new U(r2, {})), a2 = this.ring = i2.add(new V(r2, { abs: { x: 0, y: 0 } }, `kt-sel-gold`, { r: W.lg, fill: [[0, `#fff6d2`], [1, `#ffe08e`]], drop: [[2, 0, B(0.2)]] })), o2 = this.face = i2.add(new V(r2, { abs: { x: 0, y: 0 } }, `kt-face`, Qt)), s2 = this.bed = i2.add(new Ze(r2, { abs: { x: 0, y: 0 } }, { url: Ve(dt[t2.tier] ?? 0), r: W.lg })), c2 = i2.add(new U(r2, { abs: { x: 0, y: 0 } })), l2 = Ut(), u2 = l2 === `short` ? 20 : Q(r2, l2 === `phone` ? 19 : 30), d2 = l2 === `short` ? 4 : Q(r2, l2 === `phone` ? 3.6 : 6);
    t2.badge?.kind === `new` && i2.add(new Se(r2, { abs: { x: d2, y: d2 } })), (this.own = i2.add(new V(r2, { abs: { r: d2, y: d2 }, w: u2, h: u2, dir: `row`, align: `center`, justify: `center` }, `kt-own`, { r: W.pill, fill: `#ffffff`, drop: [[2, 0, B(0.25)]] }))).add(new Ce(r2, u2 * 0.62, `check-mark`, l2 === `phone` ? z.jade500 : z.navy900, true)), this.owned = !t2.locked, (this.on = i2.add(new V(r2, { abs: { r: d2, y: d2 }, w: u2, h: u2, dir: `row`, align: `center`, justify: `center` }, `kt-on`, { r: W.pill, border: [2, `#ffffff`], fill: z.jade500, drop: [[2, 0, B(0.25)]] }))).add(new Ce(r2, u2 * 0.6, `check-mark`, `#ffffff`, true)), t2.tier >= 4 && !t2.plain && i2.add(new V(r2, { abs: { x: d2, b: d2 }, h: Math.round(u2 * 0.7), pad: [0, Math.round(u2 * 0.28)], dir: `row`, align: `center`, justify: `center` }, `kt-tier${t2.tier}`, { r: W.pill, fill: X(t2.tier), drop: [[2, 0, B(0.22)]] })).add(new H(r2, {}, { px: l2 === `short` ? 10 : Z(r2, l2 === `phone` ? 10.5 : 13), weight: 800, color: t2.tier === 4 ? z.navy900 : `#ffffff` }, k(`ui.avatar.tier.${t2.tier}`))), this.set(t2.sel, !!t2.current);
    let f2 = this.add(new Te(r2, {}, { px: qe(r2, 13), weight: 700, color: z.navy950, align: `center` }, 1.2, 0, t2.name));
    f2.shown = false, this.onTap(t2.onpick);
    let p2 = ``, m2 = this.arrange.bind(this);
    this.arrange = (e3, n3, r3, l3) => {
      let u3 = Zt(t2, r3);
      i2.lay.w = r3, i2.lay.h = u3;
      for (let e4 of [o2, s2, c2]) e4.lay.w = r3, e4.lay.h = u3, e4.measure();
      a2.lay.w = r3, a2.lay.h = u3, a2.measure();
      let d3 = `${Math.round(r3)}x${Math.round(u3)}`;
      d3 !== p2 && (p2 = d3, h2 = [r3, u3], g2 || (g2 = true, be(_2))), m2(e3, n3, r3, l3);
    };
    let h2 = null, g2 = false, _2 = { scene: r2.scene, flushPend: (e3) => {
      if (!this.c.active || !h2) return g2 = false, true;
      if (!this.c.visible || !ye(this.c.parentContainer, e3)) return false;
      let [r3, i3] = h2;
      h2 = null, g2 = false, c2.clear(), n2(c2, t2.id, r3, i3);
      for (let e4 of c2.kids) e4.measure();
      return c2.arrange(c2.x, c2.y, r3, i3), true;
    } }, v2 = this.measure.bind(this);
    this.measure = () => {
      f2.setWrap(this.lay.w ?? 100), i2.lay.h = Zt(t2, this.lay.w ?? 100), i2.lay.w = this.lay.w, v2();
    };
  }
  set(e2, t2) {
    this.ring.shown = e2, this.face.shown = !e2, this.bed.shown = !e2, this.on.shown = t2, this.own.shown = this.owned && !t2;
  }
}, Zt = (e2, t2) => e2.wide ? t2 * 10 / 16 : Math.round(t2 * (j.short ? 0.87 : j.narrow ? 0.95 : 0.57)), Qt = { r: W.lg, fill: z.sky100, drop: [[2, 0, B(0.25)]] };
function $t(e2, t2, n2, r2, i2 = 0) {
  return t2.measure(), t2.lay.abs = { x: (n2 - t2.mw) / 2, y: (r2 - t2.mh) / 2 + i2 }, e2.add(t2), t2;
}
function en() {
  return e({ tab: `avatar` });
}
function tn() {
  return e({ sel: null, filter: `all`, view: 0 });
}
function nn(e2) {
  let n2, r2 = t(() => {
    n2 = zt(e2);
  });
  return { api: n2, stop: r2 };
}
var rn = { id: `avatar`, title: () => k(`ui.win.avatar`), icon: `chan-dung`, width: 920, make: an, phoneFrame: 634, get tall() {
  return j.touch && (!j.narrow || j.short);
}, get maxHeight() {
  return j.dev === `tablet` && !(typeof innerHeight == `number` && innerHeight > innerWidth) ? 680 : void 0;
} };
function an(e2) {
  let t2 = e2.root, a2 = (t3) => e2.crash(t3), o2 = en(), s2 = new ce(), c2 = new ce();
  e2.onDispose(() => {
    s2.done(), c2.done();
  });
  let l2 = /* @__PURE__ */ new Map(), u2 = /* @__PURE__ */ new Map(), d2 = (e3) => {
    let t3 = l2.get(e3);
    return t3 || l2.set(e3, t3 = tn()), t3;
  }, f2 = () => u2.get(o2.tab)?.() ?? {}, p2 = () => [[`avatar`, k(`ui.cos.tab.avatar`), { icon: `chan-dung` }], [`frame`, k(`ui.cos.tab.frame`), { icon: `khung-lenh` }], [`bg`, k(`ui.cos.tab.bg`), { icon: `nen-lenh` }], [`outfit`, k(`ui.cos.tab.outfit`), { icon: `y-lenh` }], [`back`, k(`ui.cos.tab.back`), { icon: `hq-lenh` }], [`spirit`, k(`ui.cos.tab.spirit`), { icon: `lk-lenh` }]];
  j.short || (e2.body.content.lay.gap = 0);
  let m2 = e2.body.content.add(new U(t2, { dir: `col`, align: `stretch`, pad: [0, 0, j.narrow && !j.short ? 0 : j.short ? 10 : Q(t2, 1), 0] })), g2 = m2.add(new Fe(t2, {}, { items: p2(), value: o2.tab, rule: j.short }, (e3) => {
    o2.tab = e3;
  }));
  e2.body.pin(m2), J(g2, () => {
    g2.items = p2(), g2.value = o2.tab;
  }, a2), e2.watch(() => {
    let e3 = ae.cosView, t3 = e3 ? i[e3] : void 0;
    t3 && n(() => {
      o2.tab = t3.slot, d2(t3.slot).sel = e3, ae.cosView = ``;
    });
  });
  let _2 = e2.body.content.add(new U(t2, { dir: `col`, align: `stretch` })), y2 = j.narrow && !j.short, b2 = !y2 && !j.short, x2 = (e3, n2) => Q(t2, b2 ? e3 : n2), S2 = (e3, n2) => Z(t2, b2 ? e3 : n2), C2 = () => {
    let e3 = M(), t3 = e3 ? { ...e3, cos: P.cos } : null, n2 = t3 ? v(t3) : 0, i2 = tt(n2), a3 = de(), o3 = (t4) => !!e3 && h(e3, t4), s3 = R(r(a3.filter((e4) => e4.mods && o3(e4.id)).map((e4) => e4.mods))), c3 = t3 ? R(r([r(a3.filter((e4) => e4.mods && o3(e4.id)).map((e4) => e4.mods)), w(t3)])) : [];
    return [k(`ui.cos.scoreNote`), i2, kt(t3 ? E(t3) : 0), `${k(`ui.avatar.bonus`)}${ee()}${s3.length ? s3.join(` · `) : k(`ui.avatar.noBonus`)}`, ...c3.length ? [`${k(`ui.cos.total`)}${ee()}${c3.join(` · `)}`] : []];
  }, T2 = (e3) => {
    let n2 = e3.add(new Pe(t2, { w: void 0, h: void 0, minW: 0, minH: 0, dir: `col`, align: `stretch`, shrink: 0 }, k(`ui.rank.cos`), C2));
    n2.clear();
    let r2 = j.short, i2 = n2.add(r2 ? new V(t2, { dir: `col`, align: `stretch`, gap: Q(t2, 3), pad: [Q(t2, 4), Q(t2, 8), Q(t2, 5), Q(t2, 6)] }, `nq-tang-card`, ve(W.md, pe)) : new U(t2, { dir: `col`, align: `start`, gap: x2(8, 5) })), o3 = i2.add(new U(t2, { dir: `row`, align: `center`, gap: x2(8, 5) }));
    o3.add(new Ce(t2, r2 ? Q(t2, 25) : x2(28, 27), `lotus`));
    let s3 = o3.add(new U(t2, { dir: `col`, align: `start` })), c3 = s3.add(new H(t2, {}, r2 ? { px: Z(t2, 11), weight: 800, color: G.sub } : { px: S2(18, 15.7), weight: b2 ? 800 : 900, color: z.navy950 }, ``)), l3 = r2 ? s3.add(new U(t2, { dir: `row`, align: `center` })) : null, u3 = l3?.add(new H(t2, {}, { px: Z(t2, 12.6), weight: 900, color: G.title }, ``)), d3 = l3?.add(new H(t2, {}, { px: Z(t2, 12.6), weight: 900, color: G.sub }, ``)), f3 = i2.add(new fn(t2, { w: r2 ? Q(t2, 89) : x2(176, 90) }, r2 ? Q(t2, 8) : x2(12, 8.3), 0, Z(t2, 11), y2 ? z.sky300 : z.navy800));
    J(n2, () => {
      let e4 = M(), t3 = e4 ? { ...e4, cos: P.cos } : null, n3 = t3 ? v(t3) : 0, r3 = pt(n3), i3 = r3 ? `${n3}/${r3.at}` : `${n3}`;
      u3 && d3 ? (c3.text = k(`ui.rank.cos`), u3.text = `${n3}`, u3.style({ color: r3 ? xe(n3, r3.at, false) : G.title }), d3.text = r3 ? `/${r3.at}` : ``) : c3.text = y2 ? i3 : `${k(`ui.rank.cos`)} ${i3}`, f3.set(r3 ? n3 / r3.at : 1, ``);
    }, a2);
  }, D2 = (e3, n2) => ze(e3, () => {
    let e4 = n2();
    return JSON.stringify([e4.how?.price, e4.how?.ok, e4.how?.cur, e4.how?.have, e4.star?.label, !!e4.go, e4.cta && [e4.cta.label, e4.cta.variant, e4.cta.disabled, e4.cta.lock, e4.cta.icon, e4.cta.tip]]);
  }, () => {
    let r2 = n2(), i2 = x2(52.5, 44), o3 = e3.add(new U(t2, { dir: `row`, align: b2 ? `start` : `center`, gap: x2(19, 11), minH: i2 }));
    j.short || T2(o3);
    let s3 = (e4, n3, r3) => {
      let a3 = o3.add(new K(t2, { shrink: 0 }, { variant: `line`, icon: e4, tip: n3, dims: { w: i2, h: i2 }, iconSize: i2 * 0.62 }, () => r3(a3)));
      return a3;
    };
    if (r2.star) {
      let e4 = r2.star;
      s3(`thai-van-cam`, e4.label, e4.run);
    }
    if (r2.go) {
      let e4 = r2.go;
      s3(`compass`, k(`ui.kit.goThere`), () => e4());
    }
    let c3 = r2.cta;
    if (!c3) return;
    if (c3.disabled && c3.variant === `soft`) {
      let e4 = o3.add(new U(t2, { dir: `row`, align: `center`, justify: `center`, gap: x2(6, 4), grow: 1 }));
      c3.lock ? e4.add(new Ne(t2, {}, { text: c3.label, tone: `faint`, icon: `padlock` })) : (e4.add(new Ce(t2, x2(24, 16), `check-mark`, z.jade500, true)), e4.add(new H(t2, {}, { px: S2(20, 14), weight: 800, color: G.up }, c3.label)));
      return;
    }
    let l3 = c3.variant !== `soft`, u3 = r2.how?.price !== void 0 && !r2.how.ok ? r2.how : null, d3 = o3.add(new K(t2, { grow: 1 }, { variant: l3 ? `gold` : `line`, disabled: c3.disabled, reason: c3.tip, icon: u3 ? void 0 : c3.icon, text: u3 ? ` ` : c3.label, dims: { h: i2 }, px: S2(24, 23.5) }, () => n2().cta?.run(d3)));
    if (u3) {
      d3.label.shown = false;
      let e4 = y2 ? Z(t2, 15.5) : d3.label.fontPx * 1.09, r3 = d3.add(new U(t2, { dir: `row`, align: `center`, justify: `center`, gap: x2(14, 12) }));
      r3.add(new H(t2, {}, { px: e4, weight: 900, color: z.navy950 }, c3.label));
      let i3 = r3.add(new U(t2, { dir: `row`, align: `center`, gap: x2(6, 5) }));
      i3.add(new et(t2, Mt[u3.cur ?? `ngoc`], x2(30, 22))), i3.add(new H(t2, {}, { px: e4, weight: 900, color: (u3.have ?? 0) < u3.price ? G.down : z.navy950 }, A(u3.price))), J(r3, () => {
        r3.c.setAlpha(+!n2().cta?.busy);
      }, a2);
    }
    J(d3, () => {
      d3.set({ busy: n2().cta?.busy ?? false });
    }, a2);
  }, a2);
  Ue(_2, () => o2.tab, (t3, n2) => {
    let r2 = (e3) => {
      u2.set(n2, e3);
    };
    Jt(e2, t3, n2 === `avatar` ? sn(e2, t3, d2(n2), s2, c2, r2) : cn(e2, t3, d2(n2), n2, s2, c2, r2), () => m2.mh, { tang: T2, act: y2 ? void 0 : (e3) => D2(e3, () => u2.get(n2)?.() ?? {}) });
  }, { sc: e2.body, fail: a2 }), y2 && D2(e2.foot.add(new U(t2, { dir: `col`, align: `stretch`, grow: 1, pad: [0, Q(t2, 6)] })), f2), e2.scene.data.set(`avatar`, { star: () => f2().star?.run(m2) });
}
var on = (e2) => {
  let t2 = Ht(e2);
  return t2 ? t2.n >= t2.max ? k(`ui.cos.fxSkinOn`) : k(`ui.cos.fxSkin`, { n: t2.n, max: t2.max }) : ``;
}, $ = () => ({ sect: P.sect, gender: P.appearance?.gender, realm: P.realm ?? 0, layer: P.layer ?? 1 });
function sn(e2, t2, i2, a2, o2, l2) {
  let u2 = e2.root, d2 = j.narrow, f2 = () => M(), p2 = (e3) => {
    let t3 = f2();
    return !!t3 && h(t3, e3);
  }, _2 = (e3) => P.inventory?.find((t3) => t3.id === e3), v2 = { owned: p2, bag: _2 }, x2 = () => {
    let e3 = f2();
    return e3 ? m(e3) ?? `` : ``;
  }, C2 = () => i2.sel ?? x2(), w2 = () => c[C2()], T2 = () => [...de()].sort((e3, t3) => t3.tier - e3.tier), E2 = () => Rt(T2(), i2.filter, p2), D2 = nn({ owned: p2, token: (e3) => _2(s(e3)), onOwned: (e3) => {
    i2.sel = e3;
  } });
  t2.c.once(`destroy`, D2.stop), J(t2, () => {
    let e3 = C2();
    e3 && ue().includes(e3) && n(() => se([e3]));
  }, (t3) => e2.crash(t3));
  let O2 = (t3, n2) => {
    let r2 = gt(t3);
    Be(e2.scene, Ae(n2), { title: F.avatar(t3.id), icon: `hoa-tuong`, price: r2.price, cur: `ngoc`, have: ae.wallet.ngoc, confirmLabel: k(`ui.avatar.buy`), body: (e3, t4, n3, r3) => {
      e3.add(Xe(t4, r3, k(`ui.avatar.buyNote`)));
    }, onconfirm: () => {
      D2.api.buy(r2.id, t3.id), Oe();
    } });
  }, A2 = () => {
    let e3 = w2();
    return e3 ? S(P, e3.id) : 0;
  };
  return l2(() => {
    let t3 = w2(), n2 = ot(t3, x2(), v2), r2 = f2(), i3 = A2();
    return { how: At(t3, v2), go: mt(t3, v2), star: t3 && r2 && b(r2, t3.id) ? { label: `${k(`ui.cos.starTitle`)} ${k(`ui.cos.starN`, { n: i3 })}`, run: (n3) => dn(e2, n3, g(t3.id), o2) } : void 0, cta: { label: n2[0], variant: n2[1], disabled: n2[2], tip: n2[3], lock: !!t3 && !p2(t3.id), busy: a2.on || !!D2.api.pending, icon: lt(t3, n2, v2), run: (e3) => ft(t3, v2, x2, (e4, t4) => a2.run(e4, { until: t4 }), () => O2(t3, e3)) } };
  }), { model: () => {
    let e3 = w2(), t3 = T2(), n2 = E2();
    return { tier: e3?.tier ?? 1, name: e3 ? F.avatar(e3.id) : k(`ui.avatar.default`), desc: e3 ? F.avatarDesc(e3.id) : k(`ui.avatar.defaultDesc`), mods: e3?.mods ? R(A2() > 0 ? r([e3.mods, y(g(e3.id), A2())]) : e3.mods) : [], hint: nt(e3, v2), how: At(e3, v2), bg: Ct(L(`bg`)), using: x2() === C2(), trial: !!e3 && !p2(e3.id), title: k(`ui.avatar.forGender`, { gender: k(`ui.avatar.gender.${P.appearance?.gender ?? `nam`}`) }), count: k(`ui.avatar.collection`, { n: t3.filter((e4) => p2(e4.id)).length, total: t3.length }), empty: i2.filter === `locked` && !n2.length };
  }, tiles: () => {
    let e3 = C2(), t3 = x2(), n2 = ue(), r2 = [];
    i2.filter !== `locked` && r2.push({ tier: 1, plain: true, name: k(`ui.avatar.default`), sel: e3 === ``, current: t3 === ``, id: ``, onpick: () => {
      i2.sel = ``;
    } });
    for (let a3 of E2()) r2.push({ tier: a3.tier, name: F.avatar(a3.id), sel: e3 === a3.id, locked: !p2(a3.id), current: t3 === a3.id, badge: n2.includes(a3.id) ? { kind: `new`, text: k(`ui.avatar.new`) } : void 0, id: a3.id, onpick: () => {
      i2.sel = a3.id;
    } });
    return r2;
  }, heroKey: () => JSON.stringify([C2(), L(`frame`), L(`outfit`), $()]), hero: (e3, t3, n2) => {
    let r2 = L(`frame`) ?? ``, i3 = $(), a3 = rt(r2);
    if (!w2() && !r2) {
      let r3 = { ...i3, outfit: L(`outfit`), back: L(`back`), spirit: L(`spirit`) }, [a4, o3] = Wt(u2, n2, st(`outfit`)), s2 = Ke(n2 - o3 - 8, a4, q(r3)), c2 = new He(u2, {}, r3, s2, 0, void 0, { mine: true });
      return c2.measure(), c2.lay.abs = { x: (t3 - c2.mw) / 2, y: n2 - o3 - c2.mh }, e3.add(c2), c2.ready;
    }
    return $t(e3, new Y(u2, {}, { sect: i3.sect, gender: i3.gender, realm: i3.realm, avatar: w2()?.id ?? ``, frame: r2, outfit: L(`outfit`), size: Math.max(a3, Math.round(Math.min(t3, n2) * 0.34)), ring: `realm`, motion: true }), t3, n2 * 0.7, n2 * 0.17).ready;
  }, thumb: (e3, t3, n2, r2) => {
    let i3 = $();
    $t(e3, new Y(u2, {}, { sect: i3.sect, gender: i3.gender, realm: i3.realm, avatar: t3 || void 0, size: d2 && !j.short ? Math.round(r2 * 0.6) : d2 ? 50 : 60 }), n2, r2);
  }, filter: () => i2.filter, onFilter: (e3) => {
    i2.filter = e3;
  } };
}
function cn(e2, t2, n2, r2, a2, o2, s2) {
  let c2 = e2.root, d2 = j.narrow, f2 = () => M(), m2 = (e3) => {
    let t3 = f2();
    return !!t3 && T(t3, e3);
  }, h2 = (e3) => P.inventory?.find((t3) => t3.id === u(e3)), g2 = { owned: m2, bag: h2 }, v2 = () => L(r2) ?? ``, y2 = () => n2.sel ?? v2(), b2 = () => i[y2()], x2 = () => bt(r2, f2()), C2 = () => Rt(x2(), n2.filter, m2), w2 = () => {
    let e3 = b2();
    return e3 ? S(P, e3.id) : 0;
  }, E2 = nn({ owned: m2, token: h2, onOwned: (e3) => {
    n2.sel = e3;
  } });
  t2.c.once(`destroy`, E2.stop);
  let O2 = (t3, n3) => {
    let r3 = St(t3), i2 = Ot(t3);
    Be(e2.scene, Ae(n3), { title: F.cos(t3.id), icon: l[u(t3.id)]?.icon ?? `present`, price: r3.price, cur: i2, have: Et(t3), confirmLabel: k(`ui.avatar.buy`), body: (e3, t4, n4, r4) => {
      e3.add(Xe(t4, r4, k(i2 === `phieu` ? `ui.cos.buyNotePhieu` : `ui.cos.buyNote`)));
    }, onconfirm: () => {
      E2.api.buy(r3.id, t3.id, i2), Oe();
    } });
  };
  return s2(() => {
    let t3 = b2(), n3 = _t(t3, v2(), g2), i2 = w2(), s3 = !!t3 && m2(t3.id) && Object.keys(p(t3)).length > 0;
    return { how: vt(t3, g2), go: Dt(t3, g2), star: s3 ? { label: `${k(`ui.cos.starTitle`)} ${k(`ui.cos.starN`, { n: i2 })}`, run: (n4) => dn(e2, n4, t3, o2) } : void 0, cta: { label: n3[0], variant: n3[1], disabled: n3[2], tip: n3[3], lock: !!t3 && !m2(t3.id), busy: a2.on || !!E2.api.pending, icon: it(t3, n3, g2), run: (e3) => at(t3, r2, v2(), g2, (e4, t4) => a2.run(e4, { until: t4 }), () => O2(t3, e3), (e4, t4, n4) => E2.api.exchange(e4, t4, n4), v2) } };
  }), { model: () => {
    let e3 = b2(), t3 = x2(), i2 = C2();
    return { tier: e3?.tier ?? 1, name: e3 ? F.cos(e3.id) : k(`ui.cos.none.${r2}`), desc: e3 ? ut.has(e3.src.by) ? `` : F.cosDesc(e3.id) : k(`ui.cos.noneDesc.${r2}`), mods: e3 ? R(_(e3, w2())) : [], skin: e3 ? on(e3.id) : ``, base: !e3 && (r2 === `outfit` || r2 === `bg`) ? k(`ui.cos.sectDefault`) : void 0, hint: yt(e3, g2), how: vt(e3, g2), bg: Ct(r2 === `bg` ? y2() : L(`bg`)), using: v2() === y2(), trial: !!e3 && !m2(e3.id), title: k(`ui.cos.tab.${r2}`), count: k(`ui.avatar.collection`, { n: t3.filter((e4) => m2(e4.id)).length, total: t3.length }), wide: r2 === `bg`, empty: n2.filter === `locked` && !i2.length };
  }, tiles: () => {
    let e3 = y2(), t3 = v2(), i2 = [];
    n2.filter !== `locked` && i2.push({ tier: 1, plain: true, wide: r2 === `bg`, name: k(`ui.cos.none.${r2}`), sel: e3 === ``, current: t3 === ``, id: ``, onpick: () => {
      n2.sel = ``;
    } });
    for (let a3 of C2()) i2.push({ tier: a3.tier, wide: r2 === `bg`, name: F.cos(a3.id), sel: e3 === a3.id, locked: !m2(a3.id), current: t3 === a3.id, id: a3.id, badge: ht(a3), onpick: () => {
      n2.sel = a3.id;
    } });
    return i2;
  }, heroKey: () => JSON.stringify([y2(), n2.view, $(), le(), ...[`outfit`, `back`, `spirit`].filter((e3) => e3 !== r2).map((e3) => L(e3))]), hero: (e3, t3, i2) => {
    let a3 = $(), o3 = y2(), s3 = b2()?.tier ?? 1;
    if (r2 === `frame`) {
      let n3 = Math.max(ct(), Math.round(Math.min(t3, i2) * 0.34)), r3 = n3 + 2 * Math.round(n3 * 0.48), l3 = i2 * 0.7, u3 = i2 * 0.17;
      return e3.add(new Ft(c2, { abs: { x: (t3 - r3) / 2, y: u3 + (l3 - r3) / 2 }, w: r3, h: r3 }, s3, X(s3))), $t(e3, new Y(c2, {}, { sect: a3.sect, gender: a3.gender, realm: a3.realm, avatar: le(), frame: o3, outfit: L(`outfit`), size: n3, ring: `realm`, motion: true }), t3, l3, u3).ready;
    }
    let l2 = { ...a3, outfit: r2 === `outfit` ? o3 || void 0 : L(`outfit`), back: r2 === `back` ? o3 || void 0 : L(`back`), spirit: r2 === `spirit` ? o3 || void 0 : L(`spirit`) }, [u2, d3] = Wt(c2, i2, st(r2)), f3 = Ke(i2 - d3 - 8, u2, q(l2)), p2 = new He(c2, {}, l2, f3, n2.view, void 0, { mine: true });
    if (p2.measure(), p2.lay.abs = { x: (t3 - p2.mw) / 2, y: i2 - d3 - p2.mh }, e3.add(p2), p2.breathe(200), r2 !== `bg`) {
      let r3 = Gt(c2, i2), a4 = r3 ? r3.y : i2 * 0.44, o4 = r3 ? r3.x : 6, s4 = r3 ? { dims: { w: r3.d, h: r3.d }, iconSize: r3.icon } : {};
      e3.add(new K(c2, { abs: { x: o4, y: a4 } }, { size: j.row, variant: `soft`, round: true, icon: `plain-arrow`, arrow: `left`, ...s4 }, () => {
        n2.view += 1;
      })), e3.add(new K(c2, { abs: { r: o4, y: a4 } }, { size: j.row, variant: `soft`, round: true, icon: `plain-arrow`, arrow: `right`, ...s4 }, () => {
        --n2.view;
      }));
      for (let t4 of e3.kids.slice(-2)) r3 && (t4.lay.w = r3.d, t4.lay.h = r3.d), t4.measure();
      let l3 = e3.kids[e3.kids.length - 1];
      l3.lay.abs = { x: t3 - o4 - l3.mw, y: a4 };
    }
    return p2.ready;
  }, thumb: (e3, t3, n3, i2) => {
    let a3 = $();
    if (r2 === `frame`) {
      $t(e3, new Y(c2, {}, { sect: a3.sect, gender: a3.gender, realm: a3.realm, frame: t3, outfit: L(`outfit`), size: d2 && !j.short ? Math.round(i2 * 0.36) : d2 ? 34 : 42 }), n3, i2);
      return;
    }
    if (r2 === `bg`) {
      let r3 = xt(t3);
      r3 && e3.add(new ke(c2, { abs: { x: 0, y: 0 }, w: n3, h: i2 }, r3, { r: W.lg }));
      return;
    }
    if (r2 !== `outfit` && t3) {
      e3.add(new jt(c2, { abs: { x: n3 * 0.12, y: i2 * 0.1 }, w: n3 * 0.76, h: i2 * 0.8 }, D(`${r2}/${t3}`), { shadows: [[4, 3, `rgba(20,30,60,0.3)`]] }));
      return;
    }
    let o3 = r2 === `outfit` ? t3 : L(`outfit`), s3 = { ...a3, outfit: o3 || void 0 }, l2 = d2 && !j.short ? i2 * 0.72 / q(s3) : Math.min(d2 ? 68 : 84, i2 * 0.94 / q(s3)), u2 = new Pt(c2, {}, s3, l2);
    u2.measure(), u2.lay.abs = { x: (n3 - u2.mw) / 2, y: i2 - i2 * 0.06 - u2.mh + 0.16 * l2 }, e3.add(u2);
  }, filter: () => n2.filter, onFilter: (e3) => {
    n2.filter = e3;
  } };
}
function ln(e2, t2, n2, r2, o2, s2) {
  let l2 = $(), u2 = i[o2], d2 = r2 - s2, p2 = (e3, r3) => (e3.measure(), e3.lay.abs = { x: (n2 - e3.mw) / 2, y: r3 ?? Math.max(4, (d2 - e3.mh) / 2) }, t2.add(e3), e3);
  if (c[o2] || u2?.slot === `frame`) {
    p2(new Y(e2, {}, { sect: l2.sect, gender: l2.gender, realm: l2.realm, avatar: c[o2] ? o2 : le(), frame: u2 ? o2 : L(`frame`), outfit: L(`outfit`), size: Math.round(Math.min(d2 * 0.8, n2 * 0.5)), ring: `realm`, motion: true }));
    return;
  }
  let m2 = f[o2], h2 = a[o2];
  if (m2 || h2) {
    let t3 = P.pets?.list.find((e3) => e3.uid === P.pets?.out) ?? P.pets?.list[0], r3 = Math.round(Math.min(d2 * 0.9, n2 * 0.6)), i2 = m2 ? O(`pet/skin-${o2}`) || !t3 ? `pet/skin-${o2}` : fe(`skin-${o2}`, t3.sp) : `ride/${o2}`;
    p2(new jt(e2, { w: r3, h: r3 }, D(i2), { shadows: [[6, 6, `rgba(20,30,60,0.28)`]] }));
    return;
  }
  let g2 = u2?.slot ?? `outfit`, _2 = { ...l2, outfit: g2 === `outfit` ? o2 : L(`outfit`), back: g2 === `back` ? o2 : L(`back`), spirit: g2 === `spirit` ? o2 : L(`spirit`) }, v2 = new He(e2, {}, _2, Ke(d2 - (j.short ? 14 : 26), st(g2), q(_2)), 0, void 0, { mine: true });
  p2(v2, d2 - 2 - (v2.measure(), v2.mh)), v2.breathe(200);
}
var un = (e2) => i[e2] ? F.cos(e2) : f[e2] ? F.petSkin(e2) : c[e2] ? F.avatar(e2) : F.sword(e2);
function dn(e2, t2, r2, a2) {
  let s2 = j.narrow, c2 = j.short;
  return Me(e2.scene, { x: e2.scene.scale.width / 2, y: e2.scene.scale.height / 2, w: 0, h: 0 }, (e3, t3, l2) => {
    e3.lay.gap = 8;
    let u2 = c2 ? 48 : 58, f2 = e3.add(new Lt(l2, {}, () => c2 ? 168 : s2 ? 236 : 270));
    f2.bg.set(Ct(r2.slot === `bg` && i[r2.id] ? r2.id : L(`bg`)), X(r2.tier)), f2.art(r2.id, (e4, t4, n2) => ln(l2, e4, t4, n2, r2.id, u2)), f2.tl.add(new Te(l2, {}, we(l2.fs(c2 ? `x2` : s2 ? `xl` : `x2`), `#ffffff`, 5), 1.2, 1, k(`ui.cos.starTitle`))), f2.name.shown = false, f2.sub.shown = false;
    let p2 = f2.plate.add(new U(l2, { dir: `row`, justify: `center`, align: `center`, gap: 8 }));
    p2.add(new H(l2, { shrink: 1 }, we(l2.fs(c2 ? `x2` : `xl`), `#ffffff`, 5), un(r2.id))), p2.add(new V(l2, { dir: `row`, align: `center`, pad: s2 ? [1, 8] : [2, 12], shrink: 0 }, `star-tier`, { r: W.pill, fill: [[0, `#fff6c4`], [0.5, z.gold300], [1, z.gold400]], border: [1.5, z.gold700], drop: [[2, 0, B(0.2)]] })).add(new H(l2, {}, { px: s2 ? l2.fs(`sm`) : qe(l2, 16), weight: 800, color: z.gold900 }, k(`ui.avatar.tier.${r2.tier}`)));
    let m2 = l2.fs(c2 ? `xl` : s2 ? `md` : `lg`), h2 = f2.plate.add(new U(l2, { dir: `row`, justify: `center`, gap: s2 ? 1 : 3 })), g2 = Array.from({ length: 10 }, () => h2.add(new H(l2, {}, { px: m2, weight: 900, color: z.gold300, halo: z.navy900, stroke: 4, shadowY: 0 }, `★`))), _2 = h2.add(new H(l2, { pad: [0, 0, 0, 4] }, { px: m2, weight: 900, color: z.gold300, halo: z.navy900, stroke: 4, shadowY: 0 }, ``)), v2 = e3.add(new U(l2, { dir: `col`, align: `stretch`, gap: 4, pad: [0, 2] })), b2 = () => {
      let e4 = S(P, r2.id), n2 = x(r2, e4 + 1), i2 = d(o(r2.id)) ? o(r2.id) : ``, c3 = i2 ? Math.min(n2, N(i2)) : 0, u3 = n2 - c3, f3 = N(C), p3 = Math.min(10, e4);
      g2.forEach((e5, t4) => {
        e5.style({ color: t4 < p3 ? z.gold300 : `#ffffff` }), e5.c.setAlpha(t4 < p3 ? 1 : 0.55);
      }), _2.text = e4 > 10 ? k(`ui.cos.starN`, { n: e4 }) : ``, _2.shown = e4 > 10, v2.clear(), t3.clear(), v2.add(new U(l2, { dir: `row`, justify: `center` })).add(new H(l2, {}, { px: l2.fs(s2 ? `xl` : `x2`), weight: 900, color: G.title }, `${k(`ui.cos.starN`, { n: e4 })} → ${k(`ui.cos.starN`, { n: e4 + 1 })}`));
      let m3 = v2.add(new Tt(l2, {}, 8, 6, `center`));
      for (let [e5, t4] of Object.entries(y(r2))) m3.add(Qe(l2, Vt(e5) ?? `sparkles`, R({ [e5]: t4 })[0] ?? ``));
      e4 > 0 && v2.add(new U(l2, { dir: `row`, justify: `center` })).add(Nt(l2, k(`ui.cos.starNow`, { list: R(y(r2, e4)).join(` · `) }), { fs: `xs`, c: G.sub, wrap: true }));
      let h3 = !!c3 && u3 > 0 && s2;
      if (c3 && t3.add(Ge(new Le(l2, {}, { item: i2, have: N(i2), need: c3, go: void 0, size: s2 ? 56 : 52, compact: h3 }))), (u3 || !c3) && t3.add(Ge(new Le(l2, {}, { item: C, have: f3, need: u3, go: void 0, size: s2 ? 56 : 52, compact: h3 }))), t3.add(new U(l2, { grow: 1 })), f3 >= u3) {
        let n3 = t3.add(new K(l2, {}, { size: j.ctl, variant: `gold`, icon: `thai-van-cam`, text: k(`ui.cos.starUp`) }, () => {
          let t4 = e4;
          a2.run(() => {
            oe(``, `forge-ok`), ie(`cosStar`, { id: r2.id, at: t4 });
          }, { until: () => S(P, r2.id) > t4 });
        }));
        J(n3, () => {
          n3.set({ busy: a2.on });
        });
      } else t3.add(new K(l2, {}, { size: j.ctl, variant: `line`, icon: `treasure-pavilion`, text: k(`ui.smith.toShop`) }, () => {
        I(`gear`);
      }));
      t3.shown = true;
    }, w2 = ``;
    J(e3, () => {
      let e4 = `${S(P, r2.id)}|${N(C)}|${N(o(r2.id))}`;
      e4 !== w2 && (w2 = e4, n(b2), l2.dirty());
    });
  }, { width: 545, place: `center` });
}
var fn = class extends U {
  v = 0;
  sk;
  tx;
  constructor(e2, t2, n2, r2, i2, a2 = z.navy800) {
    super(e2, { dir: `row`, align: `center`, gap: r2, shrink: 0, pad: t2.pad }), this.sk = this.add(new De(e2, { w: t2.w, h: n2 }, (e3, t3, n3, r3) => {
      let i3 = r3 / 2;
      e3.fillStyle = a2, e3.beginPath(), e3.roundRect(0, 0, n3, r3, i3), e3.fill();
      let o2 = Math.max(this.v > 0 ? r3 : 0, n3 * this.v);
      o2 > 0 && (e3.fillStyle = z.gold400, e3.beginPath(), e3.roundRect(0, 0, o2, r3, i3), e3.fill());
    })), this.tx = this.add(new H(e2, {}, { px: i2, weight: 800, color: z.navy950 }, ``));
  }
  set(e2, t2) {
    this.v = Math.max(0, Math.min(1, e2)), this.tx.text = t2, this.tx.shown = !!t2, this.sk.update(`${this.v.toFixed(3)}`);
  }
};
export { rn as n, dn as t };
