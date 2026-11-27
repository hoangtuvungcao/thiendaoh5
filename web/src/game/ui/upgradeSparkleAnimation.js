// Thiên Kiếp Lục — src/game/ui/upgradeSparkleAnimation.js
import { Qs as e, ad as t, cd as n, dg as r, sd as i } from "../data/maps.kd.js";
import { Ko as a, Ts as o, as as s, gs as c, ps as l, qo as u, ts as d, ys as f } from "../data/tinhVuc.kd.js";
import { Ir as p } from "../data/activityDrops.kd.js";
import { n as m, o as h } from "../data/artIndex.kd.js";
import { _ as g, v as _, y as v } from "../core/t.kd.js";
import { d as y, u as b, v as x } from "../core/uiScale.kd.js";
import { t as S } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { _ as C, v as ee } from "./copy.kd.js";
import "../core/assets.kd.js";
import { F as te, I as ne, P as re, V as ie, Z as w, a as ae, at as oe, et as T, i as E, j as se, n as D, nt as O, r as k, st as ce, ut as A } from "./node.kd.js";
import { r as j } from "./parts.kd.js";
import { N as M, S as N } from "./pop.kd.js";
import { i as le, t as P } from "./controls.kd.js";
import { Dt as ue, Lt as de, Q as fe, Rt as pe, Y as me, _t as F, rt as he, t as ge } from "./window.kd.js";
import { ai as _e } from "../data/item.kd.js";
import { a as I, t as ve } from "../data/money.kd.js";
import { m as ye, s as be } from "../data/companion.kd.js";
import { f as xe } from "../core/mau.kd.js";
import { n as Se, o as L, r as R } from "../core/soPage.kd.js";
var z = `tay-luan-thach`, B = (e2) => r[e2]?.color ?? `var(--navy-400)`, Ce = (e2) => S.rarity(e2), we = (e2) => e2.k === `atk` ? g(`ui.ml.atk`) : C(e2.k), Te = (e2, t2) => ee(e2.k === `atk` ? `patkPct` : e2.k, l(e2, t2)), V = o, H = (e2, t2) => {
  try {
    return p({ ...e2, ml: t2 });
  } catch {
    return 0;
  }
}, U = (e2, t2) => t2 ? Math.max(0, H(e2, t2) - H(e2, void 0)) : 0, Ee = (e2) => [[`forge`, g(`ui.ml.tab.forge`), { icon: `anvil-impact` }], [`level`, g(`ui.ml.tab.level`), { icon: `upgrade` }], [`wash`, g(`ui.ml.tab.wash`), { icon: z }], [`nur`, g(`ui.ml.tab.nur`), { icon: `boi-luan-dan` }], [`bag`, g(`ui.ml.tab.bag`), { icon: `menh-luan`, count: e2 || void 0 }], [`box`, g(`ui.ml.tab.box`), { icon: `hop-bo-trang` }]];
function De(e2, r2, i2, a2) {
  let o2 = u[r2], s2 = a2(t), c2 = a2(n), l2 = 50 - (e2?.list.length ?? 0);
  return { fc: o2, phach: s2, tinh: c2, room: l2, n: Math.max(0, Math.min(10, l2, Math.floor(s2 / o2.phach), o2.tinh ? Math.floor(c2 / o2.tinh) : 10)), why: l2 ? s2 < o2.phach ? g(`ui.smith.craft.why.mats`, { item: S.item(t), qty: o2.phach - s2 }) : c2 < o2.tinh ? g(`ui.smith.craft.why.mats`, { item: S.item(n), qty: o2.tinh - c2 }) : `` : g(`ui.ml.bagFull`, { n: 50 }), odds: f(r2, i2), pityLeft: r2 === `thuong` ? 25 - (e2?.fp ?? 0) : 60 - (e2?.tp ?? 0) };
}
var Oe = (e2) => (_e(e2)?.src ?? []).map((e3) => [e3.icon, e3.text]);
function ke(e2, t2, n2, r2, i2) {
  let a2 = 0, o2 = r2, s2 = i2;
  for (let r3 = e2; r3 < t2; r3++, a2++) {
    let e3 = c(r3, n2);
    if (o2 < e3.van || s2 < e3.linhThach) break;
    o2 -= e3.van, s2 -= e3.linhThach;
  }
  return a2;
}
var W = (e2, t2) => e2 >= 150 ? g(`ui.ml.lvMax`, { cap: e2 }) : g(`ui.ml.lvCapWhy`, { cap: e2, realm: S.realm(t2 + 1) }), Ae = (e2, t2, n2, r2, a2) => e2 >= t2 ? W(t2, n2) : r2 < a2 ? g(`ui.smith.craft.why.mats`, { item: S.item(i), qty: a2 - r2 }) : g(`ui.smith.craft.why.money`), je = (e2) => e2 === `max` ? g(`ui.ml.feedMax`) : e2 === `pending` ? g(`ui.ml.feedPend`) : g(`ui.ml.feedCap`, { realm: S.realm(6) });
function Me(e2, t2, n2) {
  let r2 = e2.filter((e3) => e3.uid !== t2 && e3.uid !== n2);
  return { spare: r2, feed: r2.reduce((e3, t3) => e3 + (a[t3.q] ?? 0), 0), salvage: r2.reduce((e3, t3) => e3 + (d[t3.q] ?? 0), 0), precious: r2.some((e3) => e3.q >= 4 || e3.lines.some(s)) };
}
var Ne = (e2, t2, n2, r2) => e2.filter((e3) => e3.uid !== t2 && e3.uid !== n2 && e3.q <= r2 && !e3.lines.some(s)).map((e3) => e3.uid), Pe = (e2, t2) => [...e2].sort((e3, n2) => +(n2.uid === t2) - (e3.uid === t2) || V(n2) - V(e3)), Fe = (e2) => [...e2].sort((e3, t2) => V(t2) - V(e3));
function Ie(e2, t2, n2, r2, i2) {
  if (!t2) return 0;
  let a2 = (t3) => U(e2, t3) - i2;
  if (n2 && n2 !== t2.on && t2.list.some((e3) => e3.uid === n2)) return a2({ ...t2, on: n2 });
  let o2 = t2.pend;
  return r2 && o2 && o2.uid === t2.on ? a2({ ...t2, list: t2.list.map((e3) => e3.uid === o2.uid ? { ...e3, lines: o2.lines } : e3) }) : 0;
}
var G = () => _.dev === `phone` && !_.short, K = (e2, t2) => te(t2, e2) ?? t2 * ie() * e2.tz / (G() ? y() * x() : 1) * se(t2), q = (e2, t2) => re(e2, t2) ?? he(t2, e2) / (G() ? b() : 1);
function Le(e2) {
  if (!G()) return;
  let t2 = (t3) => q(e2, t3), n2 = (t3) => K(e2, t3);
  return { head: { cap: n2(8.4), name: n2(10.9), sub: n2(8.6), coin: t2(17.5), gap: t2(8), medal: t2(30) }, line: { name: n2(8.7), val: n2(8.7), bar: t2(27), minH: t2(15.2), weight: 600 }, odds: { pill: n2(8.9), pct: n2(9.2), pad: [t2(0.5), t2(6)], minW: t2(31), gap: t2(2.5) }, kind: n2(8.5), diamond: { px: n2(9.5), pip: t2(7.5) }, band: { px: n2(8.9), icon: t2(15), pad: [t2(2.5), t2(8)] }, grade: { s: t2(28.5), pill: n2(9.8), pillPad: [0, t2(3.7)], lines: n2(9.6), gap: t2(1) }, coin: t2(17), foot: { sec: [n2(8.9), t2(15), t2(23), t2(67)], main: [n2(9.8), t2(15), t2(23), t2(53)] }, cost: n2(9) };
}
var J = () => _.dev === `phone` && !_.short, Re = () => _.dev === `tablet` && v.w > v.max, Y = (e2, t2, n2) => q(e2, J() ? n2 : t2), X = (e2, t2, n2) => K(e2, J() ? n2 : t2), ze = (e2, t2, n2) => J() ? K(e2, n2) : ne(e2, t2), Z = T.title, Q = T.up, Be = T.sub, Ve = class extends k {
  min = () => 0;
  measure() {
    super.measure(), this.mh = Math.max(this.mh, this.min());
  }
};
function He(e2, t2, n2) {
  let r2 = _.dev === `tablet`, i2 = r2 && !!n2.so && v.max > v.w, a2 = e2.root, o2 = _.dev === `phone` || r2 && e2.inner() < 700 || i2, s2 = _.short, c2 = J(), l2 = ge(), u2 = e2.body.content.lay.gap ?? 10, d2 = Math.max(0, u2 - Y(a2, 1.5, 3.6)), f2 = () => o2 ? r2 && !c2 ? i2 ? 470 : 400 : n2.band() - d2 : Math.max(s2 ? 200 : 360, e2.bodyMax() - t2() - u2), p2 = o2 ? 0 : s2 ? Math.round(0.42 * e2.inner()) : Math.min(q(a2, n2.sw) - l2[3], Math.round(0.52 * e2.inner())), m2 = { dir: o2 ? `col` : `row`, align: o2 ? `stretch` : `start`, gap: o2 ? Y(a2, 10, 4) : s2 ? 10 : q(a2, 9) }, h2 = e2.body.content.add(n2.so ? new R(a2, m2, { tint: L(w.navy400), edge: () => {
    let n3 = t2();
    return [l2[3], Math.max(0, e2.body.offsetOf(h2) - n3 - (n3 ? l2[0] : 0)), l2[1], l2[2]];
  }, fill: () => e2.fillBelow(h2) }) : new k(a2, m2)), g2 = (t3) => {
    h2 instanceof R && (h2.setTint(t3), e2.foot.setSkin(`win-foot-so-${t3.paper}`, { r: O.xl - 5, flat: `top`, fill: t3.paper }));
  };
  n2.so && e2.foot.setSkin(`win-foot-so`, { r: O.xl - 5, flat: `top`, fill: Se });
  let y2 = h2.add(new be(a2, o2 ? {} : { w: p2, shrink: 0 }, f2));
  y2.bg.shown = false, y2.name.shown = y2.sub.shown = false;
  let b2 = h2.add(new Ve(a2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, ...o2 ? {} : { w: 0 }, pad: o2 || s2 ? 0 : [0, q(a2, 9) - l2[1], 0, 0] }));
  o2 || (b2.min = f2), s2 && e2.body.hold(y2);
  let x2 = b2.add(new k(a2, { dir: `col`, align: `stretch`, grow: 1 })), S2 = b2.add(new k(a2, { dir: `col`, align: `stretch` })), C2 = o2 || s2 || !!n2.so;
  return { stage: y2, info: x2, host: C2 ? e2 : { foot: S2, syncFoot: () => {
  } }, one: o2, short: s2, win: C2, pd: l2, top: d2, infoW: () => b2.w || (o2 ? e2.inner() : e2.inner() - p2 - (h2.lay.gap ?? 0)), cx: (e3) => o2 ? (e3 + l2[1] - l2[3]) / 2 : (e3 - l2[3]) / 2, retint: g2 };
}
var Ue = class extends k {
  rule;
  constructor(e2, t2, n2 = false) {
    super(e2, { dir: `row`, align: `center`, gap: Y(e2, 7, 4), grow: 1 }), !t2.one && !t2.short && !t2.win ? this.lay.pad = [Y(e2, 12, 0), 0, Math.max(0, q(e2, 19) - t2.pd[2]), 0] : n2 && (this.lay.pad = [Y(e2, 6, 5), 0, 0, 0]), this.rule = n2, this.shown = false;
  }
  add(e2) {
    this.rule && !this.kids.length && super.add(new N(this.root, { abs: { x: 0, y: 0 }, w: 10, h: 1 }, (e3, t3, n2, r2) => {
      e3.fillStyle = `rgba(160,178,206,0.6)`, e3.fillRect(0, 0, n2, r2);
    }));
    let t2 = super.add(e2);
    return this.shown = true, t2;
  }
  remove(e2) {
    super.remove(e2), this.shown = this.kids.length > +!!this.rule;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.rule ? this.kids[0] : void 0;
    i2 instanceof N && i2.lay.w !== n2 && (i2.lay.w = n2, i2.measure(), i2.update(String(Math.round(n2)))), super.arrange(e2, t2, n2, r2);
  }
}, We = { w: [132, 120], h: [64, 40.5], px: [19.5, 13.7], cpx: [18.5, 12.6], ic: [22.5, 15] }, Ge = { w: [158, 155], h: [64, 40.5], px: [19.5, 13.7], cpx: [19.5, 12.6], ic: [22.5, 15] }, Ke = (e2, t2, n2) => _.short ? q(e2, 36) : Y(e2, t2, n2), qe = (e2, t2, n2) => _.short ? K(e2, 17) : X(e2, t2, n2), Je = { chipH: [37, 32], cell: [32, 28], px: [15, 10], chipW: [[112, 85], [112, 85]], btnH: [36, 27], btnPx: [17, 10], ic: [22, 16], btnW: [[116, 78], [156, 71]], coin: [27, 20] }, Ye = { chipH: [40, 33], cell: [30, 27], px: [16, 10], chipW: [[107, 74], [96, 66], [96, 66]], btnH: [44, 27], btnPx: [19.5, 10.5], ic: [26, 19], btnW: [[120, 67], [170, 65]], coin: [28, 20] };
function Xe(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = xe(me(new pe(e2, {}, { item: r2, have: i2, need: a2, compact: true, cell: Y(e2, t2.cell[0], t2.cell[1]), ...o2 && { go: o2 } })), X(e2, t2.px[0], t2.px[1])), c2 = t2.chipW[Math.min(n2, t2.chipW.length - 1)];
  return s2.lay.h = Y(e2, t2.chipH[0], t2.chipH[1]), s2.lay.minW = Y(e2, c2[0], c2[1]), s2;
}
function Ze(e2, t2, n2, r2, i2) {
  let a2 = t2.btnW[+!!n2], o2 = Y(e2, t2.btnH[0], t2.btnH[1]), s2 = new P(e2, { h: o2, shrink: 0 }, { size: `md`, variant: n2 ? `gold` : `line`, rect: true, icon: `anvil-impact`, iconSize: Y(e2, t2.ic[0], t2.ic[1]), text: r2, px: X(e2, t2.btnPx[0], t2.btnPx[1]), dims: { h: o2, minW: Y(e2, a2[0], a2[1]), pad: [0, Y(e2, 14, 8)], gap: Y(e2, 8, 5) } }, i2);
  return s2.lay.h = o2, s2;
}
function Qe(t2, n2, r2, i2) {
  let a2 = _.short, o2 = a2 ? q(t2, 116) : Y(t2, n2.w[0], n2.w[1]), s2 = Ke(t2, n2.h[0], n2.h[1]), c2 = qe(t2, n2.px[0], n2.px[1]), l2 = a2 ? K(t2, 15) : X(t2, n2.cpx[0], n2.cpx[1]), u2 = a2 ? q(t2, 20) : Y(t2, n2.ic[0], n2.ic[1]), d2 = { minW: o2, h: s2 }, f2 = { ...r2, icon: void 0, text: ` `, rect: true, dims: { h: s2, minW: o2, pad: [0, a2 ? q(t2, 14) : Y(t2, 8, 6)] } }, p2 = null, m2 = r2.confirm ? new le(t2, d2, { ...f2, confirm: r2.confirm, armHint: (e2) => {
    p2?.c.active && (p2.text = e2 ? r2.confirm : r2.text ?? ``);
  } }, i2) : new P(t2, d2, f2, i2);
  m2.label.shown = false;
  let h2 = w.navy950, g2 = m2.add(new k(t2, { dir: a2 ? `row` : `col`, align: `center`, justify: `center`, gap: a2 ? q(t2, 8) : Y(t2, 1, 0) }));
  p2 = g2.add(new D(t2, { shrink: 1 }, { px: c2, weight: 800, color: h2 }, r2.text ?? ``));
  let v2 = g2.add(new k(t2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(u2 * 0.18) }));
  if (r2.costs.forEach((n3, r3) => {
    r3 && v2.add(new D(t2, {}, { px: l2, weight: 800, color: h2 }, `·`));
    let i3 = n3.cur ? ve[n3.cur] : e[n3.item ?? ``]?.icon;
    i3 && v2.add(n3.cur ? new de(t2, i3, u2) : new j(t2, u2, i3)), n3.have === void 0 ? v2.add(new D(t2, {}, { px: l2, weight: 800, color: h2 }, I(n3.need))) : (v2.add(new D(t2, {}, { px: l2, weight: 800, color: n3.have < n3.need ? T.down : Q }, I(n3.have))), v2.add(new D(t2, {}, { px: l2, weight: 800, color: h2 }, `/ ${I(n3.need)}`)));
  }), r2.note && v2.add(new D(t2, {}, { px: l2, weight: 800, color: r2.noteTone ?? h2 }, r2.note)), v2.shown = r2.costs.length > 0 || !!r2.note, r2.isBusy) {
    let e2 = r2.isBusy;
    ue(g2, () => {
      g2.c.setAlpha(+!e2());
    });
  }
  return m2;
}
function $e(e2, t2, n2) {
  let r2 = new $(e2, { dir: `row`, align: `center`, gap: Math.round(n2.ic * 0.5), minH: n2.h }, n2.rule !== false);
  return t2.icon && r2.add(new j(e2, n2.ic, t2.icon)), r2.add(new D(e2, { grow: 1, shrink: 1 }, { px: n2.px, weight: 600, color: t2.red ? T.down : Z }, t2.name)), r2.add(new D(e2, { shrink: 0 }, { px: n2.vpx ?? n2.px, weight: 800, color: t2.red ? T.down : n2.tone ?? Q }, t2.val)), t2.vs && r2.add(new D(e2, { shrink: 0 }, { px: n2.px * 0.8, weight: 800, color: t2.vs > 0 ? Q : T.down }, t2.vs > 0 ? `▲` : `▼`)), n2.bar && t2.r !== void 0 && r2.add(et(e2, t2.r, !!t2.red, { w: n2.bar[0], h: n2.bar[1], shrink: 0 })), r2;
}
function et(e2, t2, n2, r2) {
  return new N(e2, r2, (e3, r3, i2, a2) => {
    let o2 = a2 / 2;
    e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(0, 0, i2, a2, o2), e3.fill(), e3.strokeStyle = `rgba(120,140,175,0.55)`, e3.lineWidth = 1 * r3, e3.stroke();
    let s2 = e3.createLinearGradient(0, 0, 0, a2);
    s2.addColorStop(0, n2 ? `#ff7a6b` : `#7fb0e8`), s2.addColorStop(1, n2 ? `#d93a2c` : `#3f78c4`), e3.fillStyle = s2, e3.beginPath(), e3.roundRect(0, 0, Math.max(a2, i2 * Math.min(1, t2 / 100)), a2, o2), e3.fill();
  });
}
var $ = class extends k {
  rule;
  constructor(e2, t2, n2 = true) {
    super(e2, t2), this.rule = n2 ? this.add(new N(e2, { abs: { x: 0, b: 0 }, w: 10, h: 1 }, (e3, t3, n3, r2) => {
      e3.fillStyle = `rgba(176,190,214,0.5)`, e3.fillRect(0, 0, n3, r2);
    })) : null;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.rule;
    i2 && i2.lay.w !== n2 && (i2.lay.w = n2, i2.measure(), i2.update(String(Math.round(n2)))), super.arrange(e2, t2, n2, r2);
  }
};
function tt(e2, t2, n2, r2, i2, a2) {
  let o2 = new E(e2, { dir: `row`, align: `center`, justify: `center`, h: i2, pad: [0, a2] }, `up-q-${n2}`, { r: O.pill, fill: n2, drop: [[1, 2, A(0.2)]] });
  return o2.add(new D(e2, {}, { px: r2, weight: 800, color: `#ffffff` }, t2)), o2;
}
var nt = L(`#9b7fe0`), rt = -1;
function it(e2) {
  return e2 !== rt && (rt = e2, Object.assign(nt, L(e2 > 0 ? ye(B(e2), `#9b7fe0`) : `#9b7fe0`)), true);
}
var at = class extends E {
  v;
  d;
  lb;
  white;
  icon;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: Math.round(t2.h * 0.18), h: t2.h, pad: [0, t2.padX], shrink: 0 }, t2.white ? `so-pin-w` : `so-pin-${t2.tint.tag}`, t2.white ? { r: O.pill, fill: [[0, `#ffffff`], [1, `#eef3fa`]], drop: [[1, 3, A(0.2)]] } : { r: O.pill, fill: t2.tint.tag }), this.icon = this.add(new k(e2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, ...t2.icon ? { w: t2.icon, h: t2.icon } : {} })), this.icon.shown = !!t2.icon;
    let n2 = t2.white ? Z : t2.tint.ink, r2 = this.add(new k(e2, { dir: t2.two ? `col` : `row`, align: t2.two ? t2.center ? `center` : `start` : `center`, gap: t2.two ? -Math.round(t2.px[0] * 0.15) : Math.round(t2.px[0] * 0.4) }));
    this.white = t2.white, this.lb = r2.add(new D(e2, {}, { px: t2.px[0], weight: 700, color: n2 }, t2.label));
    let i2 = r2.add(new k(e2, { dir: `row`, align: `center`, gap: Math.round(t2.px[1] * 0.25) }));
    this.v = i2.add(new D(e2, {}, { px: t2.px[1], weight: 900, color: n2 }, ``)), this.d = i2.add(new D(e2, {}, { px: t2.px[1] * 0.7, weight: 800, color: w.jade700 }, ``)), this.d.shown = false;
  }
  retint(e2) {
    if (!this.white) {
      this.setSkin(`so-pin-${e2.mid}`, { r: O.pill, fill: e2.mid });
      for (let t2 of [this.v, this.lb]) t2.style({ color: e2.ink });
    }
  }
  set(e2, t2, n2 = String) {
    this.v.text = e2, this.d.shown = !!t2, t2 && (this.d.text = `${t2 > 0 ? `▲` : `▼`} ${n2(Math.abs(t2))}`, this.d.style({ color: t2 < 0 ? T.down : w.jade700 }));
  }
};
function ot(e2, t2, n2, r2, i2, a2) {
  if (!h(`ui/paper-cloud`)) return;
  let o2 = e2.add(new ae(e2.root, { abs: { x: r2, y: i2 }, w: n2, h: Math.round(n2 * 0.62) }).src(`kd-modern:ui:so-cloud`, m(`ui/paper-cloud`)));
  o2.img.setTint(parseInt(ce(t2.base, 26, `#ffffff`).slice(1), 16)), a2 && o2.img.setFlipX(true);
}
var st = (e2, t2, n2, r2) => new N(e2, { abs: { x: t2, y: n2 }, w: 1, h: r2 }, (e3, t3, n3, r3) => {
  e3.fillStyle = `rgba(150,140,175,0.28)`, e3.fillRect(0, 0, n3, r3);
});
function ct(e2, t2, n2, r2) {
  let i2 = new k(e2, { dir: `row`, align: `center`, gap: r2.h * 0.3, shrink: 0 }), a2 = i2.add(new E(e2, { dir: `row`, align: `center`, justify: `center`, gap: r2.h * 0.25, shrink: +!!r2.full, ...r2.full ? { grow: 1 } : {}, h: r2.h, pad: [0, r2.bare ? 0 : r2.h * 0.5] }, r2.bare ? `` : `so-tag-${n2.tag}`, r2.bare ? null : { r: O.pill, fill: n2.tag }));
  return r2.pip && a2.add(fe(e2, r2.pip)), r2.icon && a2.add(new j(e2, Math.round(r2.h * 0.72), r2.icon)), a2.add(new D(e2, { shrink: 1 }, { px: r2.px, weight: 800, color: r2.color ?? n2.ink }, t2)), r2.rule && i2.add(new E(e2, { h: 1, grow: 1 }, `so-rule-${n2.tag}`, { r: 0, fill: n2.tag })), i2;
}
var lt = (e2, t2, n2) => {
  M(e2, t2, n2, 0.72) <= t2 * 0.72 + 0.01 && e2.boxW / e2.k > n2 + 0.5 && e2.style({ px: t2 });
};
function ut(e2, t2, n2, r2, i2, a2 = 0) {
  let o2 = Y(e2, 54, 40), s2 = X(e2, 18, 13), c2 = X(e2, 18, 14.4), l2 = Y(e2, 28, 21.7), u2 = Y(e2, 38, 25), d2 = new E(e2, { dir: `col`, align: `stretch` }, n2?.on ? `up-wash-on` : ``, n2?.on ? { r: O.lg, fill: [[0, `#fff6dc`], [1, `#fdebb8`]] } : null), f2 = d2.add(new $(e2, { dir: `row`, align: `center`, gap: Y(e2, 12, 9), minH: o2, pad: [Y(e2, 4, 3), Y(e2, 10, 7), Y(e2, 4, 3), Y(e2, 6, 6)] }, !n2?.on));
  if (n2) {
    let t3 = f2.add(new E(e2, { w: u2, h: u2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, n2.on ? `up-lock-on` : `up-lock-off`, n2.on ? { r: O.pill, fill: [[0, `#ffe88f`], [1, `#f2b23a`]], drop: [[1, 3, A(0.22)]] } : { r: O.pill, fill: [[0, `#ffffff`], [1, `#e2e9f3`]], drop: [[1, 3, A(0.2)]] }));
    t3.add(new j(e2, Math.round(u2 * 0.56), n2.on ? `padlock` : `padlock-open`)), t3.onTap(n2.toggle), t3.tapMin = 40;
  }
  t2.icon && f2.add(new j(e2, l2, t2.icon));
  let p2 = t2.red ? T.down : Z, m2 = (n3) => {
    let r3 = et(e2, t2.r, !!t2.red, { h: Y(e2, 10, 5.8), ...n3 });
    return r3.onTap(i2), r3;
  };
  if (r2) {
    let r3 = f2.add(new k(e2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, gap: Y(e2, 6, 4) })), i3 = r3.add(new k(e2, { dir: `row`, align: `center`, gap: 8 })), o3 = i3.add(new F(e2, { grow: 1, shrink: 1, w: 0 }, { px: s2, weight: 700, color: p2 }, t2.name, 1.15)), d3 = i3.add(new D(e2, { shrink: 0 }, { px: c2, weight: 800, color: t2.red ? T.down : Q }, t2.val));
    a2 && (d3.measure(), lt(o3, s2, a2 - Y(e2, 16, 13) - (n2 ? u2 : 0) - (t2.icon ? l2 : 0) - d3.mw - 8 - Y(e2, 12, 9) * 3)), r3.add(new k(e2, { dir: `row`, pad: [0, Y(e2, 0, 46), 0, 0] })).add(m2({ grow: 1 }));
  } else {
    let r3 = f2.add(new F(e2, { grow: 1, shrink: 1, w: 0 }, { px: s2, weight: 700, color: p2 }, t2.name, 1.15)), i3 = f2.add(new D(e2, { shrink: 0 }, { px: c2, weight: 800, color: t2.red ? T.down : Z }, t2.val)), o3 = Y(e2, 76, 52);
    f2.add(m2({ w: o3, shrink: 0 })), a2 && (i3.measure(), lt(r3, s2, a2 - Y(e2, 16, 13) - (n2 ? u2 : 0) - (t2.icon ? l2 : 0) - i3.mw - o3 - Y(e2, 12, 9) * 4));
  }
  return d2;
}
function dt(e2, t2, n2, r2, i2) {
  let a2 = new k(e2, { dir: `col`, align: `stretch`, gap: Y(e2, 12, 7) }), o2 = Y(e2, 44, 34), s2 = () => Math.max(40, (i2() - o2) / 2), c2 = a2.add(new k(e2, { dir: `row`, align: `center`, gap: 0 })), l2 = (t3) => {
    let n3 = new E(e2, { dir: `row`, align: `center`, justify: `center`, h: Y(e2, 30, 20), pad: [0, Y(e2, 14, 11)] }, `up-pair-head`, { r: O.pill, fill: [[0, `#eef5fe`], [1, `#d9e8f8`]] });
    return n3.add(new D(e2, {}, { px: X(e2, 19.5, 12.3), weight: 800, color: w.navy800 }, t3)), n3;
  }, u2 = c2.add(new k(e2, { dir: `row`, w: 10 }));
  u2.add(l2(r2[0])), c2.add(new k(e2, { w: o2, shrink: 0 }));
  let d2 = c2.add(new k(e2, { dir: `row`, w: 10 }));
  d2.add(l2(r2[1]));
  let f2 = [u2, d2], p2 = [], m2 = X(e2, 19.5, 13);
  t2.forEach((t3, r3) => {
    let i3 = n2[r3], s3 = a2.add(new k(e2, { dir: `row`, align: `center`, gap: 0 })), c3 = (t4, n3) => {
      let r4 = new k(e2, { dir: `col`, align: `start`, gap: 0, w: 10 });
      if (f2.push(r4), !t4) return r4;
      let i4 = t4.red ? T.down : Z;
      p2.push(r4.add(new D(e2, {}, { px: X(e2, 19.5, 13), weight: 700, color: i4 }, t4.name)));
      let a3 = r4.add(new k(e2, { dir: `row`, align: `center`, gap: Y(e2, 8, 5) }));
      return a3.add(new D(e2, {}, { px: X(e2, 21, 14.4), weight: 800, color: i4 }, t4.val)), n3 !== void 0 && n3 !== t4.r && a3.add(new D(e2, {}, { px: X(e2, 17, 12), weight: 900, color: t4.r > n3 ? Q : T.down }, t4.r > n3 ? `▲` : `▼`)), r4;
    };
    s3.add(c3(t3)), s3.add(new k(e2, { w: o2, shrink: 0, dir: `row`, justify: `center` })).add(new E(e2, { w: Y(e2, 30, 22), h: Y(e2, 5, 3.5) }, `up-pair-dash`, { r: O.pill, fill: [[0, `#c9d8ec`], [1, `#9db4d4`]] })), s3.add(c3(i3, t3.r));
  });
  let h2 = a2.arrange.bind(a2);
  a2.arrange = (e3, t3, n3, r3) => {
    let i3 = s2();
    for (let e4 of f2) e4.lay.w !== i3 && (e4.lay.w = i3);
    h2(e3, t3, n3, r3);
  };
  let g2 = a2.measure.bind(a2), _2 = -1;
  return a2.measure = () => {
    let e3 = s2();
    for (let t3 of f2) t3.lay.w = e3;
    if (e3 !== _2) {
      _2 = e3;
      for (let t3 of p2) M(t3, m2, e3, 0.7);
    }
    g2();
  }, a2;
}
function ft(e2, t2, n2, r2, i2) {
  let a2 = new E(e2, { dir: `row`, align: `center`, gap: Y(e2, 12, 8), h: Y(e2, 41, 30.7), pad: [0, Y(e2, 16, 12)] }, `up-wish-row`, { r: O.lg, fill: [[0, `#ffffff`], [1, `#eef3fa`]], drop: [[1, 4, A(0.16)]] });
  return t2 && a2.add(new j(e2, Y(e2, 30, 20), t2)), a2.add(new D(e2, { shrink: 0 }, { px: X(e2, 19.5, 13.7), weight: 800, color: Z }, `${n2}${r2 ? `` : ` ›`}`)), r2 && (a2.add(new k(e2, { grow: 1 })), a2.add(new D(e2, { shrink: 1 }, { px: X(e2, 19.5, 13.7), weight: 700, color: w.navy800 }, `${r2} ›`))), a2.onTap(i2), a2;
}
function pt(e2, t2, n2, r2, i2 = r2 > 0 ? n2 / r2 : 1) {
  let a2 = new k(e2, { dir: `col`, align: `stretch`, gap: Y(e2, 8, 5) }), o2 = a2.add(new k(e2, { dir: `row`, align: `center`, gap: 8 }));
  if (o2.add(new D(e2, { grow: 1, shrink: 1 }, { px: X(e2, 17, 13.7), weight: 700, color: Z }, t2)), r2 > 0) {
    let t3 = { px: X(e2, 18, 14.4), weight: 800 }, i3 = o2.add(new k(e2, { dir: `row`, align: `center`, gap: Math.round(t3.px * 0.3), shrink: 0 }));
    i3.add(new D(e2, {}, { ...t3, color: oe(n2, r2, false) }, I(n2))), i3.add(new D(e2, {}, { ...t3, color: T.sub }, `/ ${I(r2)}`));
  }
  return a2.add(mt(e2, i2)), a2;
}
function mt(e2, t2, n2 = [13.5, 10]) {
  let r2 = Math.max(0, Math.min(1, t2));
  return new N(e2, { h: Y(e2, n2[0], n2[1]) }, (e3, t3, n3, i2) => {
    let a2 = i2 / 2;
    if (e3.fillStyle = `#eef2f8`, e3.beginPath(), e3.roundRect(0, 0, n3, i2, a2), e3.fill(), e3.strokeStyle = `rgba(70,95,140,0.55)`, e3.lineWidth = 1.2 * t3, e3.stroke(), r2 > 0) {
      let t4 = e3.createLinearGradient(0, 0, 0, i2);
      t4.addColorStop(0, `#ffd970`), t4.addColorStop(1, `#f2a91c`), e3.fillStyle = t4, e3.beginPath(), e3.roundRect(0, 0, Math.max(i2, n3 * r2), i2, a2), e3.fill();
    }
  });
}
function ht(e2, t2, n2, r2, i2 = 0) {
  let a2 = new k(e2, { dir: `col`, align: `stretch`, gap: 0 }), o2 = Y(e2, 96, 70), s2 = X(e2, 18, 13), c2 = Y(e2, 24, 17), l2 = Y(e2, 130, 92), u2 = a2.add(new k(e2, { dir: `row`, align: `center`, gap: Y(e2, 8, 5), pad: [0, 0, Y(e2, 8, 5), 0] }));
  u2.add(new k(e2, { grow: 1 }));
  for (let [t3, n3] of r2.entries()) u2.add(new k(e2, { w: t3 ? l2 : o2, dir: `row`, justify: `end`, shrink: 0 })).add(new E(e2, { dir: `row`, align: `center`, justify: `center`, h: Y(e2, 30, 20), pad: [0, Y(e2, 12, 8)] }, `up-pair-head`, { r: O.pill, fill: [[0, `#eef5fe`], [1, `#d9e8f8`]] })).add(new D(e2, {}, { px: X(e2, 17, 12), weight: 800, color: w.navy800 }, n3));
  return t2.forEach((t3, r3) => {
    let i3 = n2[r3], u3 = a2.add(new $(e2, { dir: `row`, align: `center`, gap: Y(e2, 8, 5), minH: Y(e2, 41, 28) }));
    t3.icon && u3.add(new j(e2, c2, t3.icon)), u3.add(new F(e2, { grow: 1, shrink: 1, w: 0 }, { px: s2, weight: 700, color: t3.red ? T.down : Z }, t3.name, 1.15)), u3.add(new k(e2, { w: o2, dir: `row`, justify: `end`, shrink: 0 })).add(new D(e2, {}, { px: s2, weight: 800, color: t3.red ? T.down : Z }, t3.val));
    let d2 = u3.add(new k(e2, { w: l2, dir: `row`, justify: `end`, align: `center`, gap: Y(e2, 6, 4), shrink: 0 }));
    if (i3) {
      let n3 = i3.r > t3.r, r4 = i3.r === t3.r && i3.name === t3.name, a3 = d2.add(new k(e2, { dir: `col`, align: `end`, gap: 0, shrink: 1 }));
      i3.name !== t3.name && a3.add(new F(e2, { w: l2 - Y(e2, 14, 10) - Y(e2, 6, 4) }, { px: s2 * 0.72, weight: 700, color: i3.red ? T.down : Be, align: `right` }, i3.name, 1.1)), a3.add(new D(e2, {}, { px: s2, weight: 800, color: i3.red ? T.down : r4 ? Z : n3 ? Q : T.down }, i3.val)), d2.add(new D(e2, { shrink: 0, w: Y(e2, 14, 10) }, { px: s2 * 0.8, weight: 900, color: n3 ? Q : T.down }, r4 ? `` : n3 ? `▲` : `▼`));
    }
  }), a2;
}
export { Me as $, Re as A, De as B, tt as C, ot as D, Xe as E, q as F, ke as G, we as H, Le as I, Ee as J, Ie as K, z as L, He as M, ut as N, st as O, ft as P, Pe as Q, Fe as R, ze as S, Ze as T, Te as U, Ae as V, W, B as X, Ne as Y, Ce as Z, mt as _, Je as a, Y as b, Q as c, Ue as d, Oe as et, Qe as f, pt as g, qe as h, $ as i, J as j, ct as k, Be as l, Ke as m, We as n, Ye as o, $e as p, U as q, nt as r, at as s, Ge as t, V as tt, Z as u, dt as v, it as w, X as x, ht as y, je as z };
