// Thiên Kiếp Lục — src/game/core/common.v2.js
import { Qs as e } from "../data/maps.js";
import { _ as t, v as n, y as r } from "./i18nTranslator.js";
import { c as i } from "./gameSessionStore.js";
import { d as a, n as o, u as s, v as c } from "./responsiveUiScaler.js";
import { u as l } from "./windowManagerStore.js";
import { t as u } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { Jo as d } from "../network/net.js";
import { F as f, L as p, M as m, N as h, P as g, Q as _, R as v, U as y, i as b, r as x, rt as S, tt as C, z as w } from "../ui/canvasFlexLayoutNode.js";
import { r as T } from "../ui/parts.js";
import "../engine/canvasFilter.js";
import { I as ee } from "../ui/layout.js";
import { M as E, N as te, c as ne, s as D } from "../ui/pop.js";
import { a as re, r as ie } from "../ui/scroll.js";
import { O as ae, t as O } from "../ui/canvasButtonsAndInputs.js";
import { Bt as k, E as oe, F as se, X as ce, _t as le, b as ue, c as de, it as A, k as fe, ot as j, s as pe, yt as me, zt as M } from "../ui/window.js";
import { J as N, Q as he, X as ge, ii as P, li as F, ti as _e } from "../data/itemsAndEquipmentCatalog.js";
import { a as I, t as L } from "../data/money.js";
import { D as ve, E as R, b as ye, c as be, l as xe, u as z, v as Se, x as Ce } from "../data/cultivationFormulasCatalog.js";
import { b as B, g as we, m as Te, p as Ee, u as De } from "../data/companion.js";
var V = () => n.narrow && !n.short, Oe = () => n.dev === `tablet` && r.w > r.max, ke = () => n.dev === `tablet` && r.w <= r.max, H = (e2, t2, n2) => V() ? A(t2, e2) : n2;
function Ae(e2, t2, n2) {
  return V() && e2.style({ px: j(t2, n2) }), e2;
}
var je = (e2, t2) => V() ? j(e2, t2) : void 0, Me = (e2, t2 = 24) => V() ? { icon: A(t2, e2), label: j(e2, 15), value: j(e2, 16) } : void 0, Ne = (e2) => H(e2, 54, n.narrow ? 52 : 64), U = { on: false }, Pe = (e2, t2, n2 = {}) => e2.add(new x(t2, { dir: `row`, align: `center`, minH: 28 * w() / t2.k, ...n2 })), Fe = (e2) => e2 ? () => e2()?.text ?? `` : void 0, W = () => {
  d(`mat`);
}, G = () => n.dev !== `phone`;
function Ie(e2, t2, n2) {
  if (G()) {
    let r2 = B(t2, n2, N(n2, W));
    r2 && e2.add(r2);
  }
}
var Le = () => {
  d(`pack`);
}, Re = () => {
  d(`pill`);
};
function ze(e2, n2, r2) {
  if (r2.pend.on) return;
  let a2 = r2.item, o2 = i(a2), s2 = o2 < 1 ? null : r2.lack, c2 = se(e2, n2, { item: a2, title: r2.title, confirmLabel: t(`ui.tl.pillOk`), blocked: o2 < 1 || !!r2.lack, why: s2 ? s2.why : t(`ui.tl.pillNeed`, { item: u.item(a2) }), lackSrc: he(s2 ? s2.item : a2, s2 ? W : Re), body: (e3, n3, i2, s3) => {
    e3.add(fe(n3, s3, r2.what, C.body)), e3.add(fe(n3, s3, t(`ui.tl.pillHave`, { item: u.item(a2), n: o2 }), C.sub));
  }, onconfirm: () => {
    D(c2), r2.pend.run(r2.send, { key: r2.key, until: r2.until });
  } });
}
function Be(e2, t2, n2) {
  e2.add(new z(t2, { grow: 1 }, `padlock`, n2));
}
function Ve(e2, t2, n2, r2) {
  e2.add(new z(t2, { shrink: 1 }, n2, r2)), e2.add(new x(t2, { grow: 1 }));
}
var He = (e2, ...t2) => t2.map((t3) => t3 === void 0 ? `-` : +(e2 >= t3)).join(``), Ue = (e2) => we(new O(e2, {}, { size: n.ctl, variant: `line`, icon: `lightning-helix`, text: t(`ui.tl.goRealm`) }, () => l(`canhGioi`))), K = (e2, n2) => {
  let r2 = !(`go` in n2) || n2.go === W ? n2.item : void 0;
  return new k(e2, {}, { goLabel: t(`ui.kit.goFind`), ...n2, ...r2 ? { go: (e3) => $(e3.scene, e3, { item: r2, have: n2.have, need: n2.need }) } : {}, compact: true });
}, We = (e2, t2) => {
  let r2 = n.short, i2 = n.narrow && !r2;
  if (r2) return K(e2, t2);
  let a2 = !(`go` in t2) || t2.go === W ? t2.item : void 0, o2 = i2 && U.on, s2 = new k(e2, {}, { goLabel: ``, ...t2, ...a2 ? { go: (e3) => $(e3.scene, e3, { item: a2, have: t2.have, need: t2.need }) } : {}, size: o2 ? A(32, e2) : i2 ? 38 : 36, fs: `lg`, glyphBare: true });
  return q.add(s2), i2 ? s2 : ce(s2, `sky`);
}, q = /* @__PURE__ */ new WeakSet(), Ge = /* @__PURE__ */ new WeakSet();
function Ke(e2, t2, r2 = false) {
  if (!n.narrow || n.short) return r2 && e2.add(Se(t2)), { mats: e2, acts: e2 };
  let i2 = e2.add(new De(t2, { grow: 1, shrink: 1 }, { gap: 10, rowGap: 6, end: true }));
  return { mats: i2.add(new F(t2, {}, 8)), acts: i2.add(new F(t2, {}, 8, 8, `end`)) };
}
function qe(e2, t2, r2) {
  let i2 = e2.add(new b(t2, { dir: `row`, align: `center`, gap: 10, pad: [7, 10] }, r2.fill ? `tl-next-${r2.fill}` : `tl-next`, { r: S.lg, fill: r2.fill ?? _.gold100 })), a2 = n.narrow ? 28 : 34;
  i2.add(new T(t2, r2.mau ? H(t2, 26, a2) : a2, r2.icon));
  let o2 = i2.add(new x(t2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }));
  return r2.kicker && o2.add(R(t2, r2.kicker, { fs: `sm`, c: C.body, wrap: true })), o2.add(R(t2, r2.text, { fs: n.short ? `xl` : `md`, w: 800, wrap: true }));
}
function Je(e2, t2, r2, i2, a2) {
  let o2 = e2.add(new b(t2, { dir: `row`, align: `center`, gap: 6, pad: (n.narrow, [5, 10]) }, `tl-strip`, { r: S.lg, fill: _.gold100 })), s2 = n.narrow ? 24 : 26;
  if (o2.add(r2.includes(`/`) ? new xe(t2, {}, r2, s2) : new T(t2, s2, r2)), i2.length === 1) {
    let [e3, r3] = i2[0], s3 = o2.add(R(t2, e3, { ...r3, wrap: true, lay: { grow: 1, shrink: 1 } }));
    return a2 && !n.narrow && s3.style({ px: a2 }), s3;
  }
  let c2 = o2.add(ye(t2, i2, { grow: 1, shrink: 1 }));
  if (a2 && !n.narrow) for (let e3 of c2.kids) e3.style?.({ px: a2 });
  return c2.kids[0];
}
function Ye(e2, r2, i2) {
  if (i2.pending?.on || i2.n < 1) return;
  let a2, o2 = () => i2.n > 0 && i2.valid(), s2 = Ee(e2, r2, { title: i2.title, icon: i2.icon, label: i2.action, width: 360, cloud: false, sub: (e3, t2) => e3.add(ve(t2, i2.from, i2.to, { fs: n.short ? `x2` : `md`, w: `b` })) }, (e3, r3) => {
    Xe(e3, r3, i2);
    let o3 = i2.costs.filter((e4) => e4.need > 0);
    if (n.narrow) {
      e3.add(ue(r3, t(`ui.tl.bulkCost`, { n: i2.n })));
      for (let t2 of o3) e3.add(new de(r3, {}, t2));
    } else {
      let t2 = e3.add(new x(r3, { dir: `row`, align: `center`, gap: 10, pad: [6, 0, 0, 0] }));
      for (let e4 of o3) t2.add(new pe(r3, { grow: 1 }, e4));
    }
    a2 = e3.add(new z(r3, {}, `padlock`, t(`ui.tl.bulkChanged`), { color: C.warn })), a2.shown = false;
  }, () => {
    if (i2.pending?.on || !o2()) {
      s2.set({ blocked: true, why: t(`ui.tl.bulkChanged`) }), a2 && (a2.shown = true);
      return;
    }
    D(s2.root), i2.run();
  }), c2 = ee(() => {
    let e3 = !!i2.pending?.on, n2 = o2();
    s2.set({ blocked: e3 || !n2, why: t(e3 ? `ui.kit.loadLate` : `ui.tl.bulkChanged`) }), a2 && (a2.shown = !n2);
  });
  s2.root.top.c.once(`destroy`, c2);
}
function Xe(e2, t2, r2) {
  r2.gainsHead && e2.add(R(t2, r2.gainsHead, { w: `b` }));
  let i2 = n.narrow ? `xl` : `lg`;
  for (let n2 of r2.gains ?? []) e2.add(new be(t2, {}, { ...n2, emphasis: true, valFs: i2 }));
  for (let n2 of r2.notes ?? []) e2.add(Ce(t2, n2.label)), e2.add(R(t2, n2.text, { c: C.up, wrap: true }));
}
function Ze(e2, t2, r2) {
  let i2 = e2.add(new x(t2, { dir: `row`, align: `center`, gap: 10 }));
  J.set(e2, { row: i2, tail: r2.tail }), r2.lead && i2.add(r2.lead);
  let a2 = i2.add(new x(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), o2 = (e3, t3) => (t3 && e3.style({ px: t3 }), e3);
  return r2.kicker && a2.add(o2(R(t2, r2.kicker, { fs: `sm`, w: 700, c: C.body, wrap: true }), r2.px?.kicker)), a2.add(o2(R(t2, r2.name, { fs: n.short ? `x2` : `xl`, w: 900, c: r2.nameColor ?? C.title, wrap: true }), r2.px?.name)), r2.sub !== void 0 && a2.add(o2(R(t2, r2.sub, { fs: n.short ? `lg` : `sm`, c: r2.subColor ?? C.body, wrap: true }), r2.px?.sub)), r2.tail && i2.add(r2.tail), a2;
}
var J = /* @__PURE__ */ new WeakMap();
function Qe(e2, r2, i2) {
  let a2 = new O(r2, { shrink: 0 }, { size: n.row, variant: `line`, icon: `scroll-unfurled`, text: t(`ui.bt.more`) }, () => i2(a2)), o2 = J.get(e2);
  if (!o2) return Pe(e2, r2).add(a2);
  let s2 = o2.row.kids, c2 = o2.tail ? s2.indexOf(o2.tail) : -1;
  return o2.row.add(a2), c2 >= 0 && (s2.splice(s2.indexOf(a2), 1), s2.splice(c2, 0, a2)), a2;
}
function $e(e2, t2, n2, r2, i2 = 1) {
  if (!e2?.c.active || !V()) return;
  let a2 = (e3) => {
    if (e3 instanceof O) {
      e3.lay.h = n2 * w() / t2.k;
      let a3 = e3.variant === `gold` ? r2 : i2;
      a3 !== 1 && e3.label.shown && e3.label.style({ px: t2.fs(`lg`) * a3, weight: 800 });
      return;
    }
    e3 instanceof k || e3.kids.forEach(a2);
  };
  a2(e2), t2.dirty();
}
var Y = (e2, t2) => {
  let n2 = X(t2);
  return v(n2, e2) ?? n2 * y() * e2.tz / (c() * a()) * g(n2);
}, X = (e2) => f() < 1 && e2 > 16 ? 16 + (e2 - 16) * 0.5 : e2, Z = (e2, t2) => p(e2, t2) ?? A(t2, e2) / s(), et = (e2, t2, n2, r2 = `#c9d7ea`) => new b(e2, { abs: { x: 0, y: 0 }, w: t2, h: n2 }, `tl-c-hr-${r2}`, { r: 0, fill: r2 }), tt = class extends x {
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
function nt(e2, t2, n2, r2 = 0) {
  e2.measure(), e2.lay.abs = { x: Math.round(t2 - r2 * e2.mw), y: Math.round(n2 - e2.mh / 2) };
}
function rt(e2, t2, n2, r2 = {}) {
  let i2 = !r2.color || r2.color.toLowerCase() === `#ffffff` ? C.title : r2.color;
  return new E(e2, {}, { px: Y(e2, t2), weight: r2.weight ?? 800, color: i2 }, 1.15, 0, n2);
}
function it(e2, t2, n2, r2 = C.title, i2 = 800) {
  return new E(e2, {}, { px: Y(e2, t2), weight: i2, color: r2 }, 1.15, 0, n2);
}
function at(e2, t2, n2 = `gold`) {
  let r2 = t2 ? n2 === `gold` ? [[0, `#ffe27a`], [0.55, `#f8c232`], [1, `#e8a417`]] : [[0, `#8be06b`], [0.55, `#3fb83c`], [1, `#23912f`]] : [[0, `#ffffff`], [0.6, `#f1f4f9`], [1, `#d3dbe6`]];
  return new b(e2, { abs: { x: 0, y: 0 } }, `tl-c-pip-${t2 ? n2 : `off`}`, { r: S.pill, fill: r2, border: [1, t2 ? n2 === `gold` ? `#c98a12` : `#1d7a2a` : `#c4ccd8`] });
}
function ot(e2, t2, n2) {
  let r2 = new O(e2, { abs: { x: 0, y: 0 }, w: 100, h: 40 }, { variant: `gold`, size: `lg`, text: t2.text, icon: t2.icon, disabled: t2.disabled, reason: t2.reason, busy: t2.busy, offLive: true }, n2);
  return t2.price && (r2.add(new T(e2, 24, t2.price[0])), r2.add(new E(e2, {}, { px: e2.fs(`lg`), weight: 900, color: C.title }, 1.1, 0, t2.price[1]))), r2;
}
function st(e2, t2, r2, i2, a2, o2, s2, c2 = 1) {
  [r2, i2, a2, o2, s2] = [r2 * c2, i2 * c2, a2 * c2, o2 * c2, s2 * c2], t2.lay.w = t2.lay.minW = Z(e2, r2), t2.lay.h = Z(e2, i2), t2.lay.gap = Z(e2, s2), n.short && (t2.set({ px: Y(e2, a2) }), t2.icon.lay.w = t2.icon.lay.h = Z(e2, o2)), t2.refresh();
  let l2 = t2.label.fontPx, u2 = t2.icon.lay.w ?? Z(e2, o2), d2 = t2.lay.gap ?? Z(e2, s2);
  for (let e3 of t2.kids.slice(t2.kids.indexOf(t2.label) + 1)) e3 instanceof T && !e3.lay.abs ? e3.lay.w = e3.lay.h = u2 : e3 instanceof E && e3.style({ px: l2 });
  t2.lay.pad = [0, Z(e2, 12)];
  let f2 = t2.kids.filter((e3) => e3.shown && !e3.lay.abs && e3 !== t2.label).reduce((e3, t3) => (t3.measure(), e3 + t3.mw + d2), 0);
  t2.label.shown && te(t2.label, l2, Z(e2, r2) - 2 * Z(e2, 12) - f2 - 2, 0.6);
}
function ct(e2, t2, n2, r2) {
  let i2 = (t3) => Z(e2, t3 * n2.s), a2 = r2 ? t2.w / i2(n2.W) : Math.min(1, t2.w / i2(n2.W), t2.h / i2(n2.H)), s2 = (e3) => i2(e3) * a2, c2 = t2.h - s2(n2.H), l2 = r2 ? a2 * o : a2;
  return { k: l2, extra: c2, x: (e3) => t2.x + s2(e3 - n2.ox), xr: (e3) => t2.x + t2.w - s2(n2.ox + n2.W - e3), y: (e3, r3 = 0) => t2.y + s2(e3 - n2.oy) + r3 * c2, S: (t3) => Z(e2, t3 * l2), F: (t3) => Y(e2, t3 * l2) };
}
var lt = { r: S.lg + 3, fill: [[0, `#4d77ba`], [0.1, `#3b63a4`], [1, `#2d518d`]], drop: [[2, 0, `rgba(10,20,40,0.3)`], [18, 46, `rgba(10,14,30,0.4)`]] }, Q = (e2) => e2 * y() / m() / s() * h();
function ut(e2, t2, r2, i2) {
  let a2 = n.narrow && !n.short;
  return ae(e2, a2 ? re(t2) : { x: e2.scale.width / 2, y: e2.scale.height / 2, w: 0, h: 0 }, (e3, t3, n2) => {
    let o2 = Z(n2, r2.w), l2 = Z(n2, r2.rim);
    e3.add(new x(n2, { dir: `row`, align: `center`, justify: a2 ? `start` : `center`, w: o2, h: Z(n2, r2.head), pad: [0, Z(n2, r2.xr + r2.xd / 2 + 6), 0, a2 ? Z(n2, 14) : Z(n2, r2.xr + r2.xd / 2 + 6)] })).add(new E(n2, { shrink: 1 }, { px: Y(n2, r2.fs), weight: 800, color: `#ffffff`, halo: _.navy950, stroke: 2.2 / (c() * s()), shadowY: 0 }, 1.15, 0, r2.name)), i2(e3.add(new x(n2, { dir: `col`, align: `stretch`, pad: [0, l2, 0, l2], w: o2 })).add(new b(n2, { dir: `col`, align: `stretch`, gap: Z(n2, r2.gap), pad: r2.pad.map((e4) => Z(n2, e4)) }, `tl-c-pop-in`, { r: S.lg, fill: `#ffffff` })), n2, o2 - 2 * l2 - Z(n2, r2.pad[1] + r2.pad[3]));
  }, { width: r2.w + 40, fit: true, bleed: true, place: a2 ? `down` : `center`, cloud: false, face: { key: `tl-c-pop`, spec: lt }, closeSize: r2.xd / s(), closeAt: { r: Q(r2.xr - r2.xd / 2), y: Q((r2.head - r2.xd) / 2) } });
}
function $(n2, r2, i2) {
  let a2 = i2.cur ? void 0 : i2.item;
  if (!i2.cur && (!a2 || !Te(a2))) {
    a2 && oe(n2, r2, a2);
    return;
  }
  let o2 = V(), s2 = o2 ? { w: 326, head: 26, fs: 16.7, xr: 20.6, xd: 24, rim: 2.5, pad: [10, 10, 12, 10], gap: 10, g: 52, nf: 30, hf: 12.7, ic: 40, tf: 14.8, rg: 12 } : { w: 463, head: 46, fs: 24, xr: 31, xd: 36, rim: 5, pad: [12, 16, 14, 16], gap: 10, g: 72, nf: 36, hf: 21, ic: 50, tf: 21.6, rg: 16 }, c2 = a2 ? u.item(a2) : t(`ui.money.linhThach`);
  ut(n2, r2, { name: c2, w: s2.w, head: s2.head, fs: s2.fs, xr: s2.xr, xd: s2.xd, rim: s2.rim, pad: s2.pad, gap: s2.gap }, (n3, r3, l2) => {
    let u2 = (e2) => Z(r3, e2), d2 = i2.need !== void 0 && i2.have < i2.need, f2 = n3.add(new x(r3, { dir: `row`, align: `center`, justify: `center`, gap: u2(o2 ? 10 : 16) }));
    if (f2.add(a2 ? new T(r3, u2(s2.g), e[a2]?.icon ?? `question-mark`) : new M(r3, L.linhThach, u2(s2.g))), f2.add(new E(r3, {}, { px: Y(r3, s2.nf), weight: 900, color: d2 ? C.down : C.title }, 1.1, 0, I(i2.have))), d2 && f2.add(new E(r3, {}, { px: Y(r3, s2.nf * 0.7), weight: 800, color: C.sub }, 1.1, 0, `/ ${I(i2.need)}`)), n3.add(new x(r3, { dir: `row`, justify: `start` })).add(new b(r3, { dir: `row`, align: `center`, pad: [u2(o2 ? 4 : 5), u2(o2 ? 10 : 14)], ...o2 ? { w: l2 } : {} }, `tl-c-src-head-${o2 ? `m` : `d`}`, { r: u2(o2 ? 9 : 16), fill: [[0, `#ffe9a8`], [1, `#fcd774`]] })).add(new E(r3, { shrink: 1 }, { px: Y(r3, s2.hf), weight: 800, color: C.title }, 1.2, 0, `${c2} · ${t(`ui.itemInfo.from`)}`)), a2) {
      let e2 = N(a2, W), i3 = B(r3, a2, (t2) => t2 === `locked-chest` ? () => _e(P(a2)?.gift) : e2(t2), { head: false, rule: false, rowPx: { title: Y(r3, s2.tf), icon: u2(s2.ic) }, wrap: (e3) => () => {
        ne(), e3();
      } });
      i3 && n3.add(i3);
      let c3 = P(a2)?.free, l3 = c3 && i3 ? dt(i3) : void 0;
      c3 && l3 && l3.ti.parent.add(new x(r3, { dir: `row`, justify: `start` })).add(new b(r3, { dir: `row`, align: `center`, pad: [u2(o2 ? 1 : 2), u2(o2 ? 7 : 10)] }, `tl-c-free-${o2 ? `m` : `d`}`, { r: u2(o2 ? 8 : 11), fill: _.gold100 })).add(new E(r3, {}, { px: Y(r3, s2.tf * 0.72), weight: 800, color: C.up }, 1.2, 0, t(`ui.r3lc.freeNow`, { n: c3 })));
    } else for (let e2 of ge().src) ft(r3, n3, { icon: e2.icon, title: e2.text, go: e2.run, ic: s2.ic, tf: s2.tf, sf: 11, gap: s2.rg, w: l2 / u2(1) });
    i2.extra?.(n3, r3, l2);
  });
}
var dt = (e2) => e2 instanceof le ? e2 : e2.kids.reduce((e3, t2) => e3 ?? dt(t2), void 0);
function ft(e2, t2, n2) {
  let r2 = t2.add(new x(e2, { dir: `row`, align: `center`, gap: Z(e2, n2.gap), w: Z(e2, n2.w), ...n2.minH ? { minH: Z(e2, n2.minH) } : {} }));
  n2.tile ? r2.add(new b(e2, { w: Z(e2, n2.tile[0]), h: Z(e2, n2.tile[1]), dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `tl-c-tile-${Math.round(Z(e2, 8))}`, { r: Z(e2, 8), fill: [[0, `#eef4fc`], [1, `#dde8f6`]] })).add(new T(e2, Z(e2, n2.ic), n2.icon)) : r2.add(new T(e2, Z(e2, n2.ic), n2.icon));
  let i2 = r2.add(new x(e2, { dir: `col`, align: `stretch`, gap: Z(e2, 2), grow: 1, shrink: 1, w: 0 })), a2 = Z(e2, n2.w - (n2.tile?.[0] ?? n2.ic) - n2.gap * 2 - n2.tf * 0.6);
  if (i2.add(new E(e2, {}, { px: Y(e2, n2.tf), weight: 800, color: C.title }, 1.2, 0, n2.title)).setWrap(a2), n2.sub && i2.add(new E(e2, {}, { px: Y(e2, n2.sf), weight: 600, color: C.sub }, 1.35, 0, n2.sub)).setWrap(a2), n2.go) {
    r2.add(new E(e2, { shrink: 0 }, { px: Y(e2, n2.tf * 1.25), weight: 800, color: C.sub }, 1, 0, `›`));
    let t3 = n2.go;
    r2.onTap(() => {
      ne(), t3();
    });
  }
  return r2;
}
function pt(e2, t2) {
  return (e3, t3, n2, r2) => [0, 0, 0, 0];
}
function mt(r2, i2, a2, o2 = { ic: [36, 22], name: [18, 11.2], val: [19.5, 13.5], plus: [27, 16] }) {
  let s2 = V(), c2 = n.narrow, l2 = (e2) => Y(r2, c2 ? e2[1] : e2[0]), d2 = (e2) => Z(r2, c2 ? e2[1] : e2[0]), f2 = s2 || !!a2.line, p2 = !!a2.tight && !!a2.line && !s2, m2 = new b(r2, { dir: `row`, align: `center`, gap: d2([10, 6]), pad: f2 ? [0, 0] : [Z(r2, 6), Z(r2, 10), Z(r2, 6), Z(r2, 8)], grow: s2 || p2 ? 0 : 1, shrink: 1 }, f2 ? `` : `tl-h-have`, f2 ? null : { r: S.lg, fill: [[0, `#ffffff`], [1, `#f6f8fc`]], drop: [[2, 6, `rgba(22, 44, 86, 0.16)`]] }), h2 = a2.cur ? L[a2.cur] : e[a2.item ?? ``]?.icon ?? `question-mark`;
  m2.add(a2.cur ? new M(r2, h2, d2(o2.ic)) : new T(r2, d2(o2.ic), h2));
  let g2 = m2.add(new x(r2, { dir: a2.line && !s2 ? `row` : `col`, align: a2.line && !s2 ? `center` : `start`, gap: a2.line && !s2 ? Z(r2, p2 ? 10 : 14) : 0, grow: +!p2, shrink: 1 }));
  a2.noName || g2.add(new E(r2, a2.line && !s2 ? { grow: +!p2, shrink: 1 } : {}, { px: l2(a2.line && !s2 ? p2 ? o2.name : [20, 12] : o2.name), weight: a2.line && !s2 ? 800 : 700, color: C.title }, 1.15, 0, a2.cur ? t(`ui.money.linhThach`) : u.item(a2.item ?? ``)));
  let _2 = g2.add(new x(r2, { dir: `row`, align: `center`, gap: d2(o2.vgap ?? [8, 6]) })), v2 = a2.line && !s2 && !p2 ? [20, 13] : s2 && a2.slash ? [o2.val[0], 13.5] : o2.val;
  _2.add(new E(r2, {}, { px: l2(v2), weight: 900, color: a2.have < a2.need ? C.down : p2 ? C.title : C.up }, 1.15, 0, I(a2.have))), a2.slash && a2.need > 0 && _2.add(new E(r2, {}, { px: l2(v2), weight: 900, color: C.title }, 1.15, 0, `/ ${I(a2.need)}`));
  let y2 = s2 ? Math.max(d2(o2.plus), Z(r2, 24)) : d2(o2.plus);
  s2 && (_2.measure(), _2.lay.h = Math.max(_2.mh, y2));
  let w2 = (s2 ? _2 : m2).add(new O(r2, { w: y2, h: y2 }, { variant: `line`, size: `sm`, text: `+`, round: true, px: l2(o2.plusPx ?? [17, 11]) }, () => {
    (a2.cur || a2.item) && $(i2, w2, { item: a2.item, cur: a2.cur ? `linhThach` : void 0, have: a2.have, need: a2.need });
  }));
  return o2.plusPx && w2.label.style({ px: l2(o2.plusPx), weight: 900 }), m2;
}
function ht(t2, r2, i2, a2 = { w: [315, 186], h: [71, 45], px: [22.5, 14.5], cpx: [19.5, 12.5], ic: [24, 15] }) {
  let o2 = n.narrow, s2 = (e2) => Y(t2, o2 ? e2[1] : e2[0]), c2 = (e2) => Z(t2, o2 ? e2[1] : e2[0]), l2 = c2(a2.h), u2 = c2(a2.w), d2 = r2.costs.length > 0 || !!r2.sub, f2 = new O(t2, { minW: u2, h: l2 }, { variant: r2.variant ?? `gold`, text: d2 ? ` ` : r2.text, icon: d2 ? void 0 : r2.icon, rect: d2, disabled: r2.disabled, reason: r2.reason, busy: r2.busy, offLive: true, dims: { h: l2, minW: u2, pad: [0, c2([14, 8])] }, px: s2(a2.px) }, i2);
  if (!d2) return f2;
  f2.label.shown = false;
  let p2 = _.navy950, m2 = f2.add(new x(t2, { dir: `col`, align: `center`, justify: `center`, gap: 0 })), h2 = m2.add(new E(t2, {}, { px: s2(a2.px), weight: 900, color: p2 }, 1.1, 0, r2.text)), g2 = m2.add(new x(t2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(c2(a2.ic) * 0.25) }));
  return r2.sub ? (r2.subIcon && g2.add(new T(t2, c2(a2.ic), r2.subIcon)), g2.add(new E(t2, {}, { px: s2(a2.cpx), weight: 800, color: p2 }, 1.1, 0, r2.sub))) : r2.costs.forEach((n2, r3) => {
    r3 && g2.add(new E(t2, {}, { px: s2(a2.cpx), weight: 800, color: p2 }, 1.1, 0, `·`));
    let i3 = n2.cur ? L[n2.cur] : e[n2.item ?? ``]?.icon;
    i3 && g2.add(n2.cur ? new M(t2, i3, c2(a2.ic)) : new T(t2, c2(a2.ic), i3)), g2.add(new E(t2, {}, { px: s2(a2.cpx), weight: 900, color: n2.have < n2.need ? C.down : p2 }, 1.1, 0, I(n2.need)));
  }), r2.subTop && (m2.kids.splice(m2.kids.indexOf(h2), 1), m2.kids.push(h2)), f2;
}
function gt(e2, t2) {
  let r2 = new x(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: `start`, gap: 0 });
  for (let i2 of t2) if (i2.text) {
    let t3 = n.narrow ? i2.px[1] : i2.px[0];
    r2.add(rt(e2, t3, i2.text, { color: i2.color, weight: i2.weight ?? 800, sw: Math.max(1.4, t3 * 0.11) }));
  }
  return r2;
}
var _t = (e2) => V() ? { icon: Z(e2, 19), label: Y(e2, 12.2), value: Y(e2, 12.6) } : n.narrow ? void 0 : { icon: Z(e2, 33), label: Y(e2, 21), value: Y(e2, 22.5) };
function vt(e2, t2, r2, i2) {
  let a2 = n.narrow, o2 = (e3, n2) => Z(t2, a2 ? n2 : e3), s2 = e2.add(new b(t2, { dir: `row`, align: `center`, gap: o2(14, 8), pad: [o2(8, 4), o2(18, 8)], minH: o2(48, 29) }, `tl-h-next`, { r: o2(14, 8), fill: _.gold100 }));
  return s2.add(new T(t2, o2(37, 19), r2)), s2.add(new me(t2, { grow: 1, shrink: 1 }, { px: Y(t2, a2 ? 11.2 : 19.5), weight: 800, color: C.title }, i2, 1.25));
}
function yt(e2, t2, n2, r2) {
  let i2 = V(), a2 = (t3, n3) => Z(e2, i2 ? n3 : t3), o2 = new ie(e2, { grow: 1, shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, align: `center`, gap: a2(8, 6), pad: [2, 0, 3, 0] } });
  for (let [s2, c2, l2] of t2) {
    let t3 = l2, u2 = o2.content.add(new O(e2, { shrink: 0 }, { variant: `line`, icon: t3?.icon, text: c2, selected: s2 === n2, dot: !!t3?.badge, reason: t3?.lock, disabled: !!t3?.lock, offLive: !!t3?.lock, dims: { h: a2(30, 32), pad: [0, a2(12, 10)], gap: a2(6, 5) }, px: Y(e2, i2 ? 10.5 : 12) }, () => {
      s2 !== n2 && r2(s2);
    }));
    u2.icon.lay.w = u2.icon.lay.h = a2(20, 18), t3?.lock && u2.add(new T(e2, a2(14, 12), `padlock`)), t3?.dim && u2.c.setAlpha(0.55);
  }
  return o2;
}
function bt(e2, t2, r2, i2, a2 = { ic: [30, 19], px: [21, 12.3] }) {
  let o2 = n.narrow, s2 = new x(e2, { dir: `row`, align: `center`, gap: Z(e2, o2 ? 8 : 12) });
  s2.add(new T(e2, Z(e2, o2 ? a2.ic[1] : a2.ic[0]), t2));
  let c2 = s2.add(new x(e2, { dir: `col`, align: `stretch`, gap: 0 }));
  return c2.add(new E(e2, {}, { px: Y(e2, o2 ? a2.px[1] : a2.px[0]), weight: 800, color: C.title }, 1.2, 0, r2)), o2 || c2.add(new b(e2, { h: Math.max(1.5, Z(e2, 2)) }, `tl-h-ul`, { r: 1, fill: _.navy900 })), s2.tapMin = 36, s2.onTap(() => i2(s2)), s2;
}
export { Le as $, Be as A, ze as B, et as C, Ne as D, it as E, Ae as F, st as G, V as H, H as I, $ as J, Ge as K, q as L, ct as M, Qe as N, Z as O, je as P, Oe as Q, qe as R, _t as S, Ze as T, ht as U, at as V, nt as W, Me as X, Ie as Y, ke as Z, pt as _, Q as a, yt as b, ft as c, X as d, W as et, U as f, Je as g, Ue as h, ot as i, He as j, Y as k, K as l, Ve as m, lt as n, Ye as o, Ke as p, G as q, rt as r, ut as s, tt as t, Fe as tt, We as u, gt as v, mt as w, vt as x, bt as y, $e as z };
