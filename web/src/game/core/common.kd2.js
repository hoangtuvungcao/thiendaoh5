// Thiên Kiếp Lục — src/game/core/common.kd2.js
import { U as e } from "./client.kd.js";
import { Qs as t } from "../data/maps.kd.js";
import { T as n, w as r } from "../data/growth.js";
import { _ as i, d as a, v as o, y as s } from "./t.kd.js";
import { c, i as l } from "./session.js";
import { d as u, n as d, u as f, v as p } from "./uiScale.kd.js";
import { d as m } from "./windows.kd.js";
import { t as h } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { g } from "../data/reward.kd.js";
import { A as _, F as v, L as y, M as b, P as x, V as S, Z as C, et as w, i as T, j as ee, k as te, nt as E, r as D } from "../ui/node.kd.js";
import { r as O } from "../ui/parts.kd.js";
import "../engine/canvasFilter.kd.js";
import { I as ne } from "../ui/layout.kd.js";
import { M as k, N as re, c as ie, s as ae } from "../ui/pop.kd.js";
import { a as oe, r as se } from "../ui/scroll.kd.js";
import { E as ce, t as A } from "../ui/controls.kd.js";
import { D as j, Lt as M, P as le, Rt as N, Y as ue, _ as de, _t as fe, a as pe, at as P, ht as me, i as he, rt as F, w as ge } from "../ui/window.kd.js";
import { J as I, Q as _e, X as ve, ai as ye, ui as L } from "../data/item.kd.js";
import { a as R, t as z } from "../data/money.kd.js";
import { D as be, E as B, b as xe, c as Se, l as Ce, u as V, v as we, x as Te } from "../data/cultivate.js";
import { f as Ee, h as De, l as Oe, p as ke, y as H } from "../data/companion.kd.js";
var U = () => o.narrow && !o.short, Ae = () => o.dev === `tablet` && s.w > s.max, je = () => o.dev === `tablet` && s.w <= s.max, W = (e2, t2, n2) => U() ? F(t2, e2) : n2;
function Me(e2, t2, n2) {
  return U() && e2.style({ px: P(t2, n2) }), e2;
}
var Ne = (e2, t2) => U() ? P(e2, t2) : void 0, Pe = (e2, t2 = 24) => U() ? { icon: F(t2, e2), label: P(e2, 15), value: P(e2, 16) } : void 0, Fe = (e2) => W(e2, 54, o.narrow ? 52 : 64), G = { on: false }, Ie = (e2, t2, n2 = {}) => e2.add(new D(t2, { dir: `row`, align: `center`, minH: 28 * y() / t2.k, ...n2 })), Le = (e2) => e2 ? () => e2()?.text ?? `` : void 0;
function Re(t2, o2, s2 = {}, c2 = 0) {
  let u2 = l(), [d2, f2] = u2 ? e(() => [n(o2, u2), r(o2, u2, c2)]) : [0, 0];
  return f2 ? new Se(t2, {}, { icon: `crossed-swords`, emphasis: true, label: i(`ui.power.title`), value: a(Math.max(0, d2)), inc: `+${a(f2)}`, tip: () => [i(`ui.power.title`), i(`ui.tl.powerStepTip`)], ...s2 }) : null;
}
var K = () => {
  g(`mat`);
}, q = () => o.dev !== `phone`;
function ze(e2, t2, n2) {
  if (q()) {
    let r2 = H(t2, n2, I(n2, K));
    r2 && e2.add(r2);
  }
}
var Be = () => {
  g(`pill`);
};
function Ve(e2, t2, n2) {
  if (n2.pend.on) return;
  let r2 = n2.item, a2 = c(r2), o2 = a2 < 1 ? null : n2.lack, s2 = le(e2, t2, { item: r2, title: n2.title, confirmLabel: i(`ui.tl.pillOk`), blocked: a2 < 1 || !!n2.lack, why: o2 ? o2.why : i(`ui.tl.pillNeed`, { item: h.item(r2) }), lackSrc: _e(o2 ? o2.item : r2, o2 ? K : Be), body: (e3, t3, o3, s3) => {
    e3.add(j(t3, s3, n2.what, w.body)), e3.add(j(t3, s3, i(`ui.tl.pillHave`, { item: h.item(r2), n: a2 }), w.sub));
  }, onconfirm: () => {
    ae(s2), n2.pend.run(n2.send, { key: n2.key, until: n2.until });
  } });
}
function He(e2, t2, n2) {
  e2.add(new V(t2, { grow: 1 }, `padlock`, n2));
}
function Ue(e2, t2, n2, r2) {
  e2.add(new V(t2, { shrink: 1 }, n2, r2)), e2.add(new D(t2, { grow: 1 }));
}
var We = (e2, ...t2) => t2.map((t3) => t3 === void 0 ? `-` : +(e2 >= t3)).join(``), Ge = (e2) => De(new A(e2, {}, { size: o.ctl, variant: `line`, icon: `lightning-helix`, text: i(`ui.tl.goRealm`) }, () => m(`canhGioi`))), J = (e2, t2) => {
  let n2 = !(`go` in t2) || t2.go === K ? t2.item : void 0;
  return new N(e2, {}, { goLabel: i(`ui.kit.goFind`), ...t2, ...n2 ? { go: (e3) => $(e3.scene, e3, { item: n2, have: t2.have, need: t2.need }) } : {}, compact: true });
}, Ke = (e2, t2) => {
  let n2 = o.short, r2 = o.narrow && !n2;
  if (n2) return J(e2, t2);
  let i2 = !(`go` in t2) || t2.go === K ? t2.item : void 0, a2 = r2 && G.on, s2 = new N(e2, {}, { goLabel: ``, ...t2, ...i2 ? { go: (e3) => $(e3.scene, e3, { item: i2, have: t2.have, need: t2.need }) } : {}, size: a2 ? F(32, e2) : r2 ? 38 : 36, fs: `lg`, glyphBare: true });
  return Y.add(s2), r2 ? s2 : ue(s2, `sky`);
}, Y = /* @__PURE__ */ new WeakSet(), qe = /* @__PURE__ */ new WeakSet();
function Je(e2, t2, n2 = false) {
  if (!o.narrow || o.short) return n2 && e2.add(we(t2)), { mats: e2, acts: e2 };
  let r2 = e2.add(new Oe(t2, { grow: 1, shrink: 1 }, { gap: 10, rowGap: 6, end: true }));
  return { mats: r2.add(new L(t2, {}, 8)), acts: r2.add(new L(t2, {}, 8, 8, `end`)) };
}
function Ye(e2, t2, n2) {
  let r2 = e2.add(new T(t2, { dir: `row`, align: `center`, gap: 10, pad: [7, 10] }, n2.fill ? `tl-next-${n2.fill}` : `tl-next`, { r: E.lg, fill: n2.fill ?? C.gold100 })), i2 = o.narrow ? 28 : 34;
  r2.add(new O(t2, n2.mau ? W(t2, 26, i2) : i2, n2.icon));
  let a2 = r2.add(new D(t2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
  return n2.kicker && a2.add(B(t2, n2.kicker, { fs: `sm`, c: w.body, wrap: true })), a2.add(B(t2, n2.text, { fs: o.short ? `xl` : `md`, w: 800, wrap: true }));
}
function Xe(e2, t2, n2, r2, i2) {
  let a2 = e2.add(new T(t2, { dir: `row`, align: `center`, gap: 6, pad: (o.narrow, [5, 10]) }, `tl-strip`, { r: E.lg, fill: C.gold100 })), s2 = o.narrow ? 24 : 26;
  if (a2.add(n2.includes(`/`) ? new Ce(t2, {}, n2, s2) : new O(t2, s2, n2)), r2.length === 1) {
    let [e3, n3] = r2[0], s3 = a2.add(B(t2, e3, { ...n3, wrap: true, lay: { grow: 1, shrink: 1 } }));
    return i2 && !o.narrow && s3.style({ px: i2 }), s3;
  }
  let c2 = a2.add(xe(t2, r2, { grow: 1, shrink: 1 }));
  if (i2 && !o.narrow) for (let e3 of c2.kids) e3.style?.({ px: i2 });
  return c2.kids[0];
}
function Ze(e2, t2, n2) {
  if (n2.pending?.on || n2.n < 1) return;
  let r2, a2 = () => n2.n > 0 && n2.valid(), s2 = Ee(e2, t2, { title: n2.title, icon: n2.icon, label: n2.action, width: 360, cloud: false, sub: (e3, t3) => e3.add(be(t3, n2.from, n2.to, { fs: o.short ? `x2` : `md`, w: `b` })) }, (e3, t3) => {
    Qe(e3, t3, n2);
    let a3 = n2.costs.filter((e4) => e4.need > 0);
    if (o.narrow) {
      e3.add(de(t3, i(`ui.tl.bulkCost`, { n: n2.n })));
      for (let n3 of a3) e3.add(new pe(t3, {}, n3));
    } else {
      let n3 = e3.add(new D(t3, { dir: `row`, align: `center`, gap: 10, pad: [6, 0, 0, 0] }));
      for (let e4 of a3) n3.add(new he(t3, { grow: 1 }, e4));
    }
    r2 = e3.add(new V(t3, {}, `padlock`, i(`ui.tl.bulkChanged`), { color: w.warn })), r2.shown = false;
  }, () => {
    if (n2.pending?.on || !a2()) {
      s2.set({ blocked: true, why: i(`ui.tl.bulkChanged`) }), r2 && (r2.shown = true);
      return;
    }
    ae(s2.root), n2.run();
  }), c2 = ne(() => {
    let e3 = !!n2.pending?.on, t3 = a2();
    s2.set({ blocked: e3 || !t3, why: i(e3 ? `ui.kit.loadLate` : `ui.tl.bulkChanged`) }), r2 && (r2.shown = !t3);
  });
  s2.root.top.c.once(`destroy`, c2);
}
function Qe(e2, t2, n2) {
  n2.gainsHead && e2.add(B(t2, n2.gainsHead, { w: `b` }));
  let r2 = o.narrow ? `xl` : `lg`;
  for (let i2 of n2.gains ?? []) e2.add(new Se(t2, {}, { ...i2, emphasis: true, valFs: r2 }));
  for (let r3 of n2.notes ?? []) e2.add(Te(t2, r3.label)), e2.add(B(t2, r3.text, { c: w.up, wrap: true }));
}
function $e(e2, t2, n2) {
  let r2 = e2.add(new D(t2, { dir: `row`, align: `center`, gap: 10 }));
  X.set(e2, { row: r2, tail: n2.tail }), n2.lead && r2.add(n2.lead);
  let i2 = r2.add(new D(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), a2 = (e3, t3) => (t3 && e3.style({ px: t3 }), e3);
  return n2.kicker && i2.add(a2(B(t2, n2.kicker, { fs: `sm`, w: 700, c: w.body, wrap: true }), n2.px?.kicker)), i2.add(a2(B(t2, n2.name, { fs: o.short ? `x2` : `xl`, w: 900, c: n2.nameColor ?? w.title, wrap: true }), n2.px?.name)), n2.sub !== void 0 && i2.add(a2(B(t2, n2.sub, { fs: o.short ? `lg` : `sm`, c: n2.subColor ?? w.body, wrap: true }), n2.px?.sub)), n2.tail && r2.add(n2.tail), i2;
}
var X = /* @__PURE__ */ new WeakMap();
function et(e2, t2, n2) {
  let r2 = new A(t2, { shrink: 0 }, { size: o.row, variant: `line`, icon: `scroll-unfurled`, text: i(`ui.bt.more`) }, () => n2(r2)), a2 = X.get(e2);
  if (!a2) return Ie(e2, t2).add(r2);
  let s2 = a2.row.kids, c2 = a2.tail ? s2.indexOf(a2.tail) : -1;
  return a2.row.add(r2), c2 >= 0 && (s2.splice(s2.indexOf(r2), 1), s2.splice(c2, 0, r2)), r2;
}
function tt(e2, t2, n2, r2, i2 = 1) {
  if (!e2?.c.active || !U()) return;
  let a2 = (e3) => {
    if (e3 instanceof A) {
      e3.lay.h = n2 * y() / t2.k;
      let a3 = e3.variant === `gold` ? r2 : i2;
      a3 !== 1 && e3.label.shown && e3.label.style({ px: t2.fs(`lg`) * a3, weight: 800 });
      return;
    }
    e3 instanceof N || e3.kids.forEach(a2);
  };
  a2(e2), t2.dirty();
}
var Z = (e2, t2) => {
  let n2 = nt(t2);
  return v(n2, e2) ?? n2 * S() * e2.tz / (p() * u()) * ee(n2);
}, nt = (e2) => b() < 1 && e2 > 16 ? 16 + (e2 - 16) * 0.5 : e2, Q = (e2, t2) => x(e2, t2) ?? F(t2, e2) / f(), rt = (e2, t2, n2, r2 = `#c9d7ea`) => new T(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2 }, `tl-c-hr-${r2}`, { r: 0, fill: r2 }), it = class extends D {
  at = ``;
  fn;
  constructor(e2, t2) {
    super(e2, { grow: 1, shrink: 1, w: 0 }), this.fn = t2;
  }
  replace() {
    this.at = ``, this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = `${Math.round(n2)}x${Math.round(r2)}`;
    if (i2 !== this.at && n2 > 0 && r2 > 0) {
      this.at = i2, this.fn(n2, r2);
      for (let e3 of this.kids) e3.shown && e3.measure();
    }
    super.arrange(e2, t2, n2, r2);
  }
};
function at(e2, t2, n2, r2 = 0) {
  e2.measure(), e2.lay.abs = { x: Math.round(t2 - r2 * e2.mw), y: Math.round(n2 - e2.mh / 2) };
}
function ot(e2, t2, n2, r2 = {}) {
  let i2 = !r2.color || r2.color.toLowerCase() === `#ffffff` ? w.title : r2.color;
  return new k(e2, {}, { px: Z(e2, t2), weight: r2.weight ?? 800, color: i2 }, 1.15, 0, n2);
}
function st(e2, t2, n2, r2 = w.title, i2 = 800) {
  return new k(e2, {}, { px: Z(e2, t2), weight: i2, color: r2 }, 1.15, 0, n2);
}
function ct(e2, t2, n2 = `gold`) {
  let r2 = t2 ? n2 === `gold` ? [[0, `#ffe27a`], [0.55, `#f8c232`], [1, `#e8a417`]] : [[0, `#8be06b`], [0.55, `#3fb83c`], [1, `#23912f`]] : [[0, `#ffffff`], [0.6, `#f1f4f9`], [1, `#d3dbe6`]];
  return new T(e2, { abs: { x: 0, y: 0 } }, `tl-c-pip-${t2 ? n2 : `off`}`, { r: E.pill, fill: r2, border: [1, t2 ? n2 === `gold` ? `#c98a12` : `#1d7a2a` : `#c4ccd8`] });
}
function lt(e2, t2, n2) {
  let r2 = new A(e2, { abs: { x: 0, y: 0 }, w: 100, h: 40 }, { variant: `gold`, size: `lg`, text: t2.text, icon: t2.icon, disabled: t2.disabled, reason: t2.reason, busy: t2.busy, offLive: true }, n2);
  return t2.price && (r2.add(new O(e2, 24, t2.price[0])), r2.add(new k(e2, {}, { px: e2.fs(`lg`), weight: 900, color: w.title }, 1.1, 0, t2.price[1]))), r2;
}
function ut(e2, t2, n2, r2, i2, a2, s2, c2 = 1) {
  [n2, r2, i2, a2, s2] = [n2 * c2, r2 * c2, i2 * c2, a2 * c2, s2 * c2], t2.lay.w = t2.lay.minW = Q(e2, n2), t2.lay.h = Q(e2, r2), t2.lay.gap = Q(e2, s2), o.short && (t2.set({ px: Z(e2, i2) }), t2.icon.lay.w = t2.icon.lay.h = Q(e2, a2)), t2.refresh();
  let l2 = t2.label.fontPx, u2 = t2.icon.lay.w ?? Q(e2, a2), d2 = t2.lay.gap ?? Q(e2, s2);
  for (let e3 of t2.kids.slice(t2.kids.indexOf(t2.label) + 1)) e3 instanceof O && !e3.lay.abs ? e3.lay.w = e3.lay.h = u2 : e3 instanceof k && e3.style({ px: l2 });
  t2.lay.pad = [0, Q(e2, 12)];
  let f2 = t2.kids.filter((e3) => e3.shown && !e3.lay.abs && e3 !== t2.label).reduce((e3, t3) => (t3.measure(), e3 + t3.mw + d2), 0);
  t2.label.shown && re(t2.label, l2, Q(e2, n2) - 2 * Q(e2, 12) - f2 - 2, 0.6);
}
function dt(e2, t2, n2, r2) {
  let i2 = (t3) => Q(e2, t3 * n2.s), a2 = r2 ? t2.w / i2(n2.W) : Math.min(1, t2.w / i2(n2.W), t2.h / i2(n2.H)), o2 = (e3) => i2(e3) * a2, s2 = t2.h - o2(n2.H), c2 = r2 ? a2 * d : a2;
  return { k: c2, extra: s2, x: (e3) => t2.x + o2(e3 - n2.ox), xr: (e3) => t2.x + t2.w - o2(n2.ox + n2.W - e3), y: (e3, r3 = 0) => t2.y + o2(e3 - n2.oy) + r3 * s2, S: (t3) => Q(e2, t3 * c2), F: (t3) => Z(e2, t3 * c2) };
}
var ft = { r: E.lg + 3, fill: [[0, `#4d77ba`], [0.1, `#3b63a4`], [1, `#2d518d`]], drop: [[2, 0, `rgba(10,20,40,0.3)`], [18, 46, `rgba(10,14,30,0.4)`]] }, pt = (e2) => e2 * S() / te() / f() * _();
function mt(e2, t2, n2, r2) {
  let i2 = o.narrow && !o.short;
  return ce(e2, i2 ? oe(t2) : { x: e2.scale.width / 2, y: e2.scale.height / 2, w: 0, h: 0 }, (e3, t3, a2) => {
    let o2 = Q(a2, n2.w), s2 = Q(a2, n2.rim);
    e3.add(new D(a2, { dir: `row`, align: `center`, justify: i2 ? `start` : `center`, w: o2, h: Q(a2, n2.head), pad: [0, Q(a2, n2.xr + n2.xd / 2 + 6), 0, i2 ? Q(a2, 14) : Q(a2, n2.xr + n2.xd / 2 + 6)] })).add(new k(a2, { shrink: 1 }, { px: Z(a2, n2.fs), weight: 800, color: `#ffffff`, halo: C.navy950, stroke: 2.2 / (p() * f()), shadowY: 0 }, 1.15, 0, n2.name)), r2(e3.add(new D(a2, { dir: `col`, align: `stretch`, pad: [0, s2, 0, s2], w: o2 })).add(new T(a2, { dir: `col`, align: `stretch`, gap: Q(a2, n2.gap), pad: n2.pad.map((e4) => Q(a2, e4)) }, `tl-c-pop-in`, { r: E.lg, fill: `#ffffff` })), a2, o2 - 2 * s2 - Q(a2, n2.pad[1] + n2.pad[3]));
  }, { width: n2.w + 40, fit: true, bleed: true, place: i2 ? `down` : `center`, cloud: false, face: { key: `tl-c-pop`, spec: ft }, closeSize: n2.xd / f(), closeAt: { r: pt(n2.xr - n2.xd / 2), y: pt((n2.head - n2.xd) / 2) } });
}
function $(e2, n2, r2) {
  let a2 = r2.cur ? void 0 : r2.item;
  if (!r2.cur && (!a2 || !ke(a2))) {
    a2 && ge(e2, n2, a2);
    return;
  }
  let o2 = U(), s2 = o2 ? { w: 326, head: 26, fs: 16.7, xr: 20.6, xd: 24, rim: 2.5, pad: [10, 10, 12, 10], gap: 10, g: 52, nf: 30, hf: 12.7, ic: 40, tf: 14.8, rg: 12 } : { w: 463, head: 46, fs: 24, xr: 31, xd: 36, rim: 5, pad: [12, 16, 14, 16], gap: 10, g: 72, nf: 36, hf: 21, ic: 50, tf: 21.6, rg: 16 }, c2 = a2 ? h.item(a2) : i(`ui.money.linhThach`);
  mt(e2, n2, { name: c2, w: s2.w, head: s2.head, fs: s2.fs, xr: s2.xr, xd: s2.xd, rim: s2.rim, pad: s2.pad, gap: s2.gap }, (e3, n3, l2) => {
    let u2 = (e4) => Q(n3, e4), d2 = r2.need !== void 0 && r2.have < r2.need, f2 = e3.add(new D(n3, { dir: `row`, align: `center`, justify: `center`, gap: u2(o2 ? 10 : 16) }));
    if (f2.add(a2 ? new O(n3, u2(s2.g), t[a2]?.icon ?? `question-mark`) : new M(n3, z.linhThach, u2(s2.g))), f2.add(new k(n3, {}, { px: Z(n3, s2.nf), weight: 900, color: d2 ? w.down : w.title }, 1.1, 0, R(r2.have))), d2 && f2.add(new k(n3, {}, { px: Z(n3, s2.nf * 0.7), weight: 800, color: w.sub }, 1.1, 0, `/ ${R(r2.need)}`)), e3.add(new D(n3, { dir: `row`, justify: `start` })).add(new T(n3, { dir: `row`, align: `center`, pad: [u2(o2 ? 4 : 5), u2(o2 ? 10 : 14)], ...o2 ? { w: l2 } : {} }, `tl-c-src-head-${o2 ? `m` : `d`}`, { r: u2(o2 ? 9 : 16), fill: [[0, `#ffe9a8`], [1, `#fcd774`]] })).add(new k(n3, { shrink: 1 }, { px: Z(n3, s2.hf), weight: 800, color: w.title }, 1.2, 0, `${c2} · ${i(`ui.itemInfo.from`)}`)), a2) {
      let t2 = H(n3, a2, I(a2, K), { head: false, rule: false, rowPx: { title: Z(n3, s2.tf), icon: u2(s2.ic) }, wrap: (e4) => () => {
        ie(), e4();
      } });
      t2 && e3.add(t2);
      let r3 = ye(a2)?.free, c3 = r3 && t2 ? ht(t2) : void 0;
      r3 && c3 && c3.ti.parent.add(new D(n3, { dir: `row`, justify: `start` })).add(new T(n3, { dir: `row`, align: `center`, pad: [u2(o2 ? 1 : 2), u2(o2 ? 7 : 10)] }, `tl-c-free-${o2 ? `m` : `d`}`, { r: u2(o2 ? 8 : 11), fill: C.gold100 })).add(new k(n3, {}, { px: Z(n3, s2.tf * 0.72), weight: 800, color: w.up }, 1.2, 0, i(`ui.r3lc.freeNow`, { n: r3 })));
    } else for (let t2 of ve().src) gt(n3, e3, { icon: t2.icon, title: t2.text, go: t2.run, ic: s2.ic, tf: s2.tf, sf: 11, gap: s2.rg, w: l2 / u2(1) });
    r2.extra?.(e3, n3, l2);
  });
}
var ht = (e2) => e2 instanceof me ? e2 : e2.kids.reduce((e3, t2) => e3 ?? ht(t2), void 0);
function gt(e2, t2, n2) {
  let r2 = t2.add(new D(e2, { dir: `row`, align: `center`, gap: Q(e2, n2.gap), w: Q(e2, n2.w), ...n2.minH ? { minH: Q(e2, n2.minH) } : {} }));
  n2.tile ? r2.add(new T(e2, { w: Q(e2, n2.tile[0]), h: Q(e2, n2.tile[1]), dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `tl-c-tile-${Math.round(Q(e2, 8))}`, { r: Q(e2, 8), fill: [[0, `#eef4fc`], [1, `#dde8f6`]] })).add(new O(e2, Q(e2, n2.ic), n2.icon)) : r2.add(new O(e2, Q(e2, n2.ic), n2.icon));
  let i2 = r2.add(new D(e2, { dir: `col`, align: `stretch`, gap: Q(e2, 2), grow: 1, shrink: 1, w: 0 })), a2 = Q(e2, n2.w - (n2.tile?.[0] ?? n2.ic) - n2.gap * 2 - n2.tf * 0.6);
  if (i2.add(new k(e2, {}, { px: Z(e2, n2.tf), weight: 800, color: w.title }, 1.2, 0, n2.title)).setWrap(a2), n2.sub && i2.add(new k(e2, {}, { px: Z(e2, n2.sf), weight: 600, color: w.sub }, 1.35, 0, n2.sub)).setWrap(a2), n2.go) {
    r2.add(new k(e2, { shrink: 0 }, { px: Z(e2, n2.tf * 1.25), weight: 800, color: w.sub }, 1, 0, `›`));
    let t3 = n2.go;
    r2.onTap(() => {
      ie(), t3();
    });
  }
  return r2;
}
function _t(e2, t2) {
  return (e3, t3, n2, r2) => [0, 0, 0, 0];
}
function vt(e2, n2, r2, a2 = { ic: [36, 22], name: [18, 11.2], val: [19.5, 13.5], plus: [27, 16] }) {
  let s2 = U(), c2 = o.narrow, l2 = (t2) => Z(e2, c2 ? t2[1] : t2[0]), u2 = (t2) => Q(e2, c2 ? t2[1] : t2[0]), d2 = s2 || !!r2.line, f2 = !!r2.tight && !!r2.line && !s2, p2 = new T(e2, { dir: `row`, align: `center`, gap: u2([10, 6]), pad: d2 ? [0, 0] : [Q(e2, 6), Q(e2, 10), Q(e2, 6), Q(e2, 8)], grow: s2 || f2 ? 0 : 1, shrink: 1 }, d2 ? `` : `tl-h-have`, d2 ? null : { r: E.lg, fill: [[0, `#ffffff`], [1, `#f6f8fc`]], drop: [[2, 6, `rgba(22, 44, 86, 0.16)`]] }), m2 = r2.cur ? z[r2.cur] : t[r2.item ?? ``]?.icon ?? `question-mark`;
  p2.add(r2.cur ? new M(e2, m2, u2(a2.ic)) : new O(e2, u2(a2.ic), m2));
  let g2 = !s2 && !r2.line, _2 = p2.add(new D(e2, { dir: r2.line && !s2 ? `row` : `col`, align: r2.line && !s2 ? `center` : g2 ? `stretch` : `start`, gap: r2.line && !s2 ? Q(e2, f2 ? 10 : 14) : 0, grow: +!f2, shrink: 1 }));
  r2.noName || _2.add(new k(e2, r2.line && !s2 ? { grow: +!f2, shrink: 1 } : {}, { px: l2(r2.line && !s2 ? f2 ? a2.name : [20, 12] : a2.name), weight: r2.line && !s2 ? 800 : 700, color: w.title }, 1.15, 0, r2.cur ? i(`ui.money.linhThach`) : h.item(r2.item ?? ``)));
  let v2 = _2.add(new D(e2, { dir: `row`, align: `center`, gap: u2(a2.vgap ?? [8, 6]) })), y2 = r2.line && !s2 && !f2 ? [20, 13] : s2 && r2.slash ? [a2.val[0], 13.5] : a2.val;
  v2.add(new k(e2, {}, { px: l2(y2), weight: 900, color: r2.have < r2.need ? w.down : f2 ? w.title : w.up }, 1.15, 0, R(r2.have))), r2.slash && r2.need > 0 && v2.add(new k(e2, {}, { px: l2(y2), weight: 900, color: w.title }, 1.15, 0, `/ ${R(r2.need)}`));
  let b2 = s2 ? Math.max(u2(a2.plus), Q(e2, 24)) : u2(a2.plus);
  s2 && (v2.measure(), v2.lay.h = Math.max(v2.mh, b2)), g2 && v2.add(new D(e2, { grow: 1 }));
  let x2 = (s2 || g2 ? v2 : p2).add(new A(e2, { w: b2, h: b2 }, { variant: `line`, size: `sm`, text: `+`, round: true, px: l2(a2.plusPx ?? [17, 11]) }, () => {
    (r2.cur || r2.item) && $(n2, x2, { item: r2.item, cur: r2.cur ? `linhThach` : void 0, have: r2.have, need: r2.need });
  }));
  return a2.plusPx && x2.label.style({ px: l2(a2.plusPx), weight: 900 }), p2;
}
function yt(e2, n2, r2, i2 = { w: [315, 186], h: [71, 45], px: [22.5, 14.5], cpx: [19.5, 12.5], ic: [24, 15] }) {
  let a2 = o.narrow, s2 = (t2) => Z(e2, a2 ? t2[1] : t2[0]), c2 = (t2) => Q(e2, a2 ? t2[1] : t2[0]), l2 = c2(i2.h), u2 = c2(i2.w), d2 = n2.costs.length > 0 || !!n2.sub, f2 = new A(e2, { minW: u2, h: l2 }, { variant: n2.variant ?? `gold`, text: d2 ? ` ` : n2.text, icon: d2 ? void 0 : n2.icon, rect: d2, disabled: n2.disabled, reason: n2.reason, busy: n2.busy, offLive: true, dims: { h: l2, minW: u2, pad: [0, c2([14, 8])] }, px: s2(i2.px) }, r2);
  if (!d2) return f2;
  f2.label.shown = false;
  let p2 = C.navy950, m2 = f2.add(new D(e2, { dir: `col`, align: `center`, justify: `center`, gap: 0 })), h2 = m2.add(new k(e2, {}, { px: s2(i2.px), weight: 900, color: p2 }, 1.1, 0, n2.text)), g2 = m2.add(new D(e2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(c2(i2.ic) * 0.25) }));
  return n2.sub ? (n2.subIcon && g2.add(new O(e2, c2(i2.ic), n2.subIcon)), g2.add(new k(e2, {}, { px: s2(i2.cpx), weight: 800, color: p2 }, 1.1, 0, n2.sub))) : n2.costs.forEach((n3, r3) => {
    r3 && g2.add(new k(e2, {}, { px: s2(i2.cpx), weight: 800, color: p2 }, 1.1, 0, `·`));
    let a3 = n3.cur ? z[n3.cur] : t[n3.item ?? ``]?.icon;
    a3 && g2.add(n3.cur ? new M(e2, a3, c2(i2.ic)) : new O(e2, c2(i2.ic), a3)), g2.add(new k(e2, {}, { px: s2(i2.cpx), weight: 900, color: n3.have < n3.need ? w.down : p2 }, 1.1, 0, R(n3.need)));
  }), n2.subTop && (m2.kids.splice(m2.kids.indexOf(h2), 1), m2.kids.push(h2)), f2;
}
function bt(e2, t2, n2 = 0) {
  let r2 = new D(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `start`, gap: 0 });
  for (let i2 of t2) if (i2.text) {
    let t3 = o.narrow ? i2.px[1] : i2.px[0], a2 = r2.add(ot(e2, t3, i2.text, { color: i2.color, weight: i2.weight ?? 800, sw: Math.max(1.4, t3 * 0.11) }));
    n2 && re(a2, a2.fontPx, n2, 0.7);
  }
  return r2;
}
var xt = (e2) => U() ? { icon: Q(e2, 19), label: Z(e2, 12.2), value: Z(e2, 12.6) } : o.narrow ? void 0 : { icon: Q(e2, 33), label: Z(e2, 21), value: Z(e2, 22.5) };
function St(e2, t2, n2, r2) {
  let i2 = o.narrow, a2 = (e3, n3) => Q(t2, i2 ? n3 : e3), s2 = e2.add(new T(t2, { dir: `row`, align: `center`, gap: a2(14, 8), pad: [a2(8, 4), a2(18, 8)], minH: a2(48, 29) }, `tl-h-next`, { r: a2(14, 8), fill: C.gold100 }));
  return s2.add(new O(t2, a2(37, 19), n2)), s2.add(new fe(t2, { grow: 1, shrink: 1 }, { px: Z(t2, i2 ? 11.2 : 19.5), weight: 800, color: w.title }, r2, 1.25));
}
function Ct(e2, t2, n2, r2) {
  let i2 = U(), a2 = (t3, n3) => Q(e2, i2 ? n3 : t3), o2 = new se(e2, { grow: 1, shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, align: `center`, gap: a2(8, 6), pad: [2, 0, 3, 0] } });
  for (let [s2, c2, l2] of t2) {
    let t3 = l2, u2 = o2.content.add(new A(e2, { shrink: 0 }, { variant: `line`, icon: t3?.icon, text: c2, selected: s2 === n2, dot: !!t3?.badge, reason: t3?.lock, disabled: !!t3?.lock, offLive: !!t3?.lock, dims: { h: a2(30, 32), pad: [0, a2(12, 10)], gap: a2(6, 5) }, px: Z(e2, i2 ? 10.5 : 12) }, () => {
      s2 !== n2 && r2(s2);
    }));
    u2.icon.lay.w = u2.icon.lay.h = a2(20, 18), t3?.lock && u2.add(new O(e2, a2(14, 12), `padlock`)), t3?.dim && u2.c.setAlpha(0.55);
  }
  return o2;
}
function wt(e2, t2, n2, r2, i2 = { ic: [30, 19], px: [21, 12.3] }) {
  let a2 = o.narrow, s2 = new D(e2, { dir: `row`, align: `center`, gap: Q(e2, a2 ? 8 : 12) });
  s2.add(new O(e2, Q(e2, a2 ? i2.ic[1] : i2.ic[0]), t2));
  let c2 = s2.add(new D(e2, { dir: `col`, align: `stretch`, gap: 0 }));
  return c2.add(new k(e2, {}, { px: Z(e2, a2 ? i2.px[1] : i2.px[0]), weight: 800, color: w.title }, 1.2, 0, n2)), a2 || c2.add(new T(e2, { h: Math.max(1.5, Q(e2, 2)) }, `tl-h-ul`, { r: 1, fill: C.navy900 })), s2.tapMin = 36, s2.onTap(() => r2(s2)), s2;
}
export { Le as $, dt as A, U as B, $e as C, Z as D, Q as E, Y as F, qe as G, yt as H, Ye as I, ze as J, q as K, tt as L, Ne as M, Me as N, He as O, W as P, K as Q, Ve as R, vt as S, Fe as T, at as U, Re as V, ut as W, je as X, Pe as Y, Ae as Z, wt as _, mt as a, xt as b, Ke as c, Je as d, Ue as f, bt as g, _t as h, Ze as i, et as j, We as k, nt as l, Xe as m, ot as n, gt as o, Ge as p, $ as q, lt as r, J as s, it as t, G as u, Ct as v, st as w, rt as x, St as y, ct as z };
