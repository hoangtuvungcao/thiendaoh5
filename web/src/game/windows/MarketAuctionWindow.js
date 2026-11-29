// Thiên Kiếp Lục — src/game/windows/MarketAuctionWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n } from "../core/client.js";
import { Qs as r, dg as i, hg as a, lg as o, mg as s, tg as c } from "../data/maps.js";
import { Bn as l, Wc as u } from "../data/tinhVuc.js";
import { Tt as d, dt as f, nt as p, vt as m, xt as h, yt as g } from "../data/traits.js";
import { n as _ } from "../data/artIndex.js";
import { _ as v, d as y, v as b } from "../core/i18nTranslator.js";
import { c as x, r as S } from "../core/gameSessionStore.js";
import { d as C } from "../core/windowManagerStore.js";
import { t as w } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as ee } from "../core/indexClient.js";
import { g as te, o as T, qo as E, ti as D, xa as O } from "../network/net.js";
import { h as k } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as A } from "../engine/phaser.js";
import { $ as j, G as M, Q as N, ct as P, dt as F, i as I, n as L, r as R, rt as z, tt as B, z as devicePixelRatio } from "../ui/canvasFlexLayoutNode.js";
import { r as ne, t as re } from "../ui/parts.js";
import { D as V, I as ie } from "../ui/layout.js";
import { F as ae, I as H, M as U, N as oe, _ as se, c as ce, m as le } from "../ui/pop.js";
import { a as W, r as ue } from "../ui/scroll.js";
import { O as de, S as fe, T as pe, b as me, f as he, g as ge, l as _e, m as ve, n as G, o as ye, t as K } from "../ui/canvasButtonsAndInputs.js";
import { F as be, G as xe, Ht as q, Mt as Se, Ot as Ce, Q as we, Rt as Te, U as Ee, V as De, d as Oe, it as ke, k as Ae, kt as je, l as Me, m as Ne, v as Pe, yt as Fe, zt as Ie } from "../ui/window.js";
import { Y as Le, Z as Re, di as ze, hi as Be, t as J, ui as Ve, vi as He, xi as Ue, yi as We } from "../data/itemsAndEquipmentCatalog.js";
import { a as Ge } from "../data/reward.js";
import { t as Ke } from "../data/collection.js";
import { t as qe } from "../core/nav.js";
import { f as Je } from "../shared/liveops.js";
import { t as Ye } from "./CharacterEquipmentWindow.js";
import { n as Xe, t as Ze } from "../ui/haloStage.js";
import { n as Qe, t as $e } from "../core/ltThuong.js";
import { A as et, B as tt, C as nt, D as rt, E as it, F as at, H as ot, I as Y, L as st, M as ct, N as lt, O as ut, P as X, R as dt, S as ft, T as pt, V as mt, _ as ht, a as gt, b as _t, c as vt, d as Z, f as yt, g as bt, h as xt, i as St, j as Ct, k as wt, l as Tt, m as Q, n as Et, o as Dt, p as Ot, r as kt, s as At, t as jt, u as $, v as Mt, w as Nt, x as Pt, y as Ft, z as It } from "../shared/parts.v4.js";
function Lt() {
  let e2 = O.sellPick;
  return O.sellPick = null, t({ tab: e2 ? `sell` : `buy`, q: ct(), pg: { more: [], last: 0 }, view: 0, sel: e2?.uid ?? null, unit: 100, unitEditedFor: ``, qty: 1, lots: 1, hours: `24`, cur: e2?.cur ?? `ngoc` });
}
var Rt = e(A(), 1), zt = () => b.narrow && !b.short, Bt = () => Q() && !b.narrow, Vt = (e2, t2, n2) => Math.ceil(2 * t2 * n2 / e2.k) + 1, Ht = 9.6, Ut = 1.15, Wt = 13;
function marketTouchTabCamera(e2) {
  if (!b.touch || !zt() || !e2.sc) return;
  let t2 = e2.row.lay.pad ?? 0, n2 = typeof t2 === `number` ? t2 * 2 : t2[0] + t2[t2.length === 2 ? 0 : 2];
  // Compact artwork still needs its complete native touch area inside the camera.
  e2.sc.lay.minH = Math.ceil(46 * devicePixelRatio() / e2.root.k + n2);
}
function Gt(e2, t2) {
  let n2 = t2;
  for (e2.style({ px: t2 }); e2.clipped && n2 > t2 * 0.76; ) n2 = Math.max(t2 * 0.75, n2 * 0.92), e2.style({ px: n2 });
}
var Kt = (e2, t2) => Math.round(Math.min(ke(48, e2), t2 - 10) / V()), qt = (e2, t2) => $(e2, 3) * 2 + Vt(e2, Z(e2, Ht), Ut) + Kt(e2, t2) * V() + $(e2, Wt) * 2 + $(e2, 1) * 3, Jt = { r: z.lg, fill: [[0, `#ffffff`], [1, N.sky100]], border: [1.5, N.sky300], drop: [[2, 0, F(0.12)]] }, Yt = { r: z.lg, fill: [[0, `#fff5f5`], [1, `#ffdfe2`]], border: [1.5, N.rose500], drop: [[2, 0, F(0.12)]] }, Xt = { r: z.lg, fill: `rgba(250,247,240,0.7)`, dash: [2, `#c9c3b6`, 6, 5] }, Zt = class extends I {
  row;
  cell;
  price;
  pill;
  when;
  warn;
  stopL;
  nameL = null;
  constructor(e2, t2, n2) {
    let r2 = zt();
    super(e2, r2 ? { w: t2, h: qt(e2, t2), dir: `col`, align: `center`, justify: `center`, gap: $(e2, 1), pad: [$(e2, 3), 2, $(e2, 3), 2] } : { w: t2, dir: `col`, align: `center`, gap: 2, pad: b.narrow ? [5, 2, 5, 2] : Bt() ? [4, 4, 4, 4] : [6, 4, 6, 4] }, `mk-slot`, Jt);
    let i2 = (t3) => r2 ? this.add(new R(e2, { h: t3, dir: `row`, align: `center`, justify: `center` })) : this;
    if (r2) {
      let n3 = Z(e2, Ht);
      this.nameL = i2(Vt(e2, n3, Ut)).add(new U(e2, {}, { px: n3, weight: 800, color: B.title, align: `center` }, Ut, 2, ``)), this.nameL.setWrap(t2 - 6);
    }
    let a2 = r2 ? Kt(e2, t2) : Math.round(Math.min(Bt() ? 52 : 68, t2 - (b.narrow ? 14 : 30)) / V());
    this.cell = this.add(new J(e2, {}, { size: a2, noPin: true, compare: false, onselect: () => n2(this) })), Ge([this.cell], 1.5), this.price = i2($(e2, Wt)).add(new q(e2, {}, { amount: 0, cur: `ngoc`, size: b.narrow && !r2 ? `sm` : `md`, short: b.narrow }));
    let o2 = i2($(e2, Wt));
    this.pill = o2.add(new I(e2, { dir: `row`, align: `center`, gap: 3, pad: b.narrow ? [1, 8] : [2, 14] }, `mk-time`, { r: z.pill, fill: [[0, N.gold100], [1, N.gold300]] })), this.pill.add(new ne(e2, r2 ? ke(11, e2) : b.narrow ? 11 : 15, `hourglass`)), this.when = this.pill.add(new L(e2, {}, { px: e2.fs(`xs`), weight: 800, color: N.ink900 }, ``)), this.stopL = o2.add(new L(e2, {}, { px: e2.fs(`xs`), weight: 800, color: B.down }, ``)), this.warn = this.add(new I(e2, { abs: { r: -5, y: -5 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `mk-warn`, { r: z.pill, fill: N.rose500, border: [1.5, `#ffffff`] })), this.warn.add(new L(e2, {}, { px: e2.fs(`xs`), weight: 900, color: `#ffffff` }, `!`)), this.onTap(() => n2(this));
  }
  bind(e2) {
    this.row = e2, this.cell.item?.uid !== e2.item.uid && (this.cell.item = e2.item);
    let t2 = !e2.cur;
    if (this.setSkin(t2 ? `mk-slot-stop` : `mk-slot`, t2 ? Yt : Jt), this.price.set({ amount: e2.total, ...X(e2.cur) }), this.warn.shown = t2, this.nameL) {
      let t3 = Ct(e2.item.id, e2.item.qty);
      t3 !== this.nameL.text && (this.nameL.text = t3, Gt(this.nameL, Z(this.root, Ht)));
    }
    this.stopL.text = v(`ui.market.stopped`), this.stopL.shown = t2, this.pill.shown = !t2;
    let n2 = t2 || it(e2.expires) < 0.15;
    return this.when.text = pt(e2.expires), this.when.style({ color: n2 ? N.danger : N.ink900 }), this.pill.setSkin(n2 ? `mk-time-low` : `mk-time`, n2 ? { r: z.pill, fill: [[0, `#fff0f0`], [1, `#ffd6d9`]] } : { r: z.pill, fill: [[0, N.gold100], [1, N.gold300]] }), this;
  }
}, Qt = class extends R {
  dash;
  hov;
  name;
  source = null;
  price = null;
  it;
  quote;
  line = null;
  lineX = 0;
  short = false;
  fitName = null;
  fitKey = ``;
  constructor(e2, t2, n2, r2, i2, a2 = false, o2) {
    super(e2, { dir: `row`, align: `center`, gap: o2 ? o2.gap : b.narrow ? 8 : 10, pad: o2 ? [o2.pad, 6, o2.pad, 0] : [6, 6, 6, 0] }), this.it = t2, this.quote = n2, this.hov = this.add(new I(e2, { abs: { x: -4, y: 1 } }, `mk-sug-hov`, { r: z.md, fill: P(N.sky700, 7, `#ffffff`) })), this.hov.shown = false, this.dash = this.add(new jt(e2, $t)), this.dash.shown = r2 && !o2, o2 && (this.lineX = o2.icon + o2.gap - 5, this.line = this.add(new I(e2, { abs: { x: this.lineX, b: 0 }, h: 1 }, `mk-sug-line`, { r: 0, fill: `#eaeaea` })), this.line.shown = r2);
    let s2 = this.add(new J(e2, {}, { size: o2 ? o2.icon / V() : 42, noPin: true, onselect: i2 }));
    s2.item = t2, o2 && !a2 && (this.tapFloor = s2.tapFloor = false, b.touch && (this.lay.minH = 44 * devicePixelRatio() / e2.k)), this.short = a2, a2 && o2 && zt() && (this.fitName = [o2.name, o2.icon + o2.gap * 2 + 12 + 6]);
    let c2 = this.add(new R(e2, { dir: `col`, align: `start`, gap: o2 ? a2 ? $(e2, 2) : 0 : 2, grow: 1, shrink: 1 }));
    if (this.name = c2.add(new L(e2, { shrink: 1 }, { px: o2 ? o2.name : e2.fs(`sm`), weight: o2 ? 800 : 700, color: Mt(t2) }, Ct(t2.id, t2.qty))), n2 && a2) {
      let t3 = zt(), r3 = (t3 ? c2 : this).add(new I(e2, t3 ? { dir: `row`, align: `center`, gap: $(e2, 3), pad: [0, $(e2, 6)], h: $(e2, 16), shrink: 0 } : { dir: `col`, align: `center`, gap: 0, pad: [3, 12], shrink: 0 }, `mk-sug-pill`, { r: z.lg, fill: [[0, `#fff3c4`], [1, `#ffd977`]], drop: [[2, 0, `rgba(150,100,20,0.18)`]] }));
      this.source = r3.add(new L(e2, {}, { px: t3 && o2 ? o2.sub : e2.fs(`xs`), weight: 700, color: N.ink800 }, ``)), this.price = r3.add(new q(e2, {}, { amount: n2.at, cur: `ngoc`, size: `sm`, short: true, ...t3 && o2 && { px: o2.sub, pic: $(e2, 11) } }));
    } else n2 && (this.source = c2.add(new L(e2, { shrink: 1 }, { px: o2 ? o2.sub : e2.fs(`xs`), weight: 500, color: o2 ? N.ink700 : B.sub }, ``)), this.price = this.add(new q(e2, { shrink: 0 }, { amount: n2.at, cur: `ngoc`, size: o2 && !b.narrow ? `md` : `sm`, short: true })));
    this.add(new _e(e2, { w: 12, h: 12, shrink: 0 }, fe(this.scene, P(N.sky700, 70, N.navy800), this.k))), this.onTap(i2), b.touch || He(this, (e3) => {
      this.hov.shown = e3;
    }), this.sync();
  }
  sync() {
    this.name.text = Ct(this.it.id, this.it.qty), this.quote && this.source && (this.source.text = this.short ? v(this.quote.med ? `ui.market.sugMed` : `ui.market.sugLowest`) : (this.quote.med ? v(`ui.market.refMed`, { n: this.quote.med }) : v(`ui.market.refLowest`)).replace(/\s*[:：]\s*$/, ``)), this.quote && this.price?.set({ amount: this.quote.at });
  }
  arrange(e2, t2, n2, r2) {
    this.dash.fit(n2), this.line && (this.line.lay.w = Math.max(0, n2 - this.lineX), this.line.measure()), this.hov.lay.w = n2 + 4, this.hov.lay.h = r2 - 2, this.hov.measure();
    let i2 = this.fitName, a2 = i2 ? `${Math.round(n2)}|${this.name.text}` : ``;
    i2 && a2 !== this.fitKey && n2 - i2[1] > 20 && (this.fitKey = a2, oe(this.name, i2[0], n2 - i2[1], 0.75)), super.arrange(e2, t2, n2, r2);
  }
}, $t = P(N.sky700, 28, `#ffffff`), en = (e2) => r[e2.id]?.kind === `gear` ? 10 + (e2.q ?? 0) : 0, tn = (e2) => (S.inventory ?? []).filter((e3) => u(e3) && !(r[e3.id]?.kind === `gear` && !(e3.q ?? 0))).sort((e3, t2) => en(t2) - en(e3)).slice(0, e2), nn = (e2) => {
  let t2 = mt(e2);
  return t2.lowest ? { at: t2.lowest, med: 0 } : t2.med ? { at: t2.med.unit, med: t2.med.n } : null;
};
function rn(e2, t2) {
  let { w: n2, r: r2 } = e2, i2 = new k(), a2 = null;
  e2.drop(() => i2.done());
  let o2 = t2.add(new R(r2, { dir: `col`, align: `stretch`, gap: b.narrow ? 10 : Bt() ? 8 : 14, grow: 1 })), s2 = ``, c2 = ``, l2 = ``, u2 = null, d2 = null, f2 = null, p2 = null, m2 = null, h2 = /* @__PURE__ */ new Set(), g2 = () => Tt(n2), _2 = b.narrow ? 6 : 12, y2 = () => Math.floor(Math.min(150, (g2() - _2 * 4) / 5)), x2 = (e3) => {
    a2 = e3.id, i2.run(() => {
      D(), T(`marketCancel`, { id: e3.id });
    });
  }, S2 = () => O.mine.rows.filter((e3) => !e3.cur).map((e3) => e3.id), C2 = () => {
    let e3 = S2();
    e3.length && (a2 = -1, i2.run(() => {
      D();
      for (let t3 of e3) T(`marketCancel`, { id: t3 });
    }, { until: () => !S2().some((t3) => e3.includes(t3)) }));
  }, w2 = null, te2 = (e3) => {
    let t3 = e3.row;
    de(n2.scene, W(e3), (e4, r3, o3) => {
      let s3 = pe(n2.scene, 300) - 28;
      e4.add(new R(o3, { dir: `row`, pad: [0, 24, 0, 0] })).add(new U(o3, {}, { px: o3.fs(`lg`), weight: 800, color: Mt(t3.item) }, 1.25, 0, Ct(t3.item.id, t3.item.qty))).setWrap(s3 - 24), e4.add(new q(o3, {}, { amount: t3.total, ...X(t3.cur), size: `md` })), e4.add(new U(o3, {}, { px: o3.fs(`sm`), weight: 600, color: t3.cur ? B.sub : B.down }, 1.4, 0, t3.cur ? v(`ui.market.left`, { time: pt(t3.expires) }) : v(`ui.market.ltRetired`, { time: pt(t3.expires) }))).setWrap(s3), r3.add(new R(o3, { grow: 1 })), r3.add(new K(o3, {}, { size: b.ctl, variant: `gold`, icon: `two-coins`, text: v(`ui.market.withdraw`), busy: i2.on && a2 === t3.id }, () => {
        ce(), x2(t3);
      }));
    }, { width: 300, place: `side` });
  };
  e2.bind(() => {
    let x3 = O.mine, S3 = e2.cap(), E2 = x3.rows, D2 = Math.max(0, S3 - E2.length);
    ee.sec, i2.on;
    let k2 = x3.loaded ? `list` : `load`;
    if (k2 !== s2) {
      if (s2 = k2, o2.clear(), c2 = ``, l2 = ``, k2 === `load`) {
        o2.add(new ve(r2, {}, { rows: 3, avatar: true, retry: () => T(`marketMine`, {}) }));
        return;
      }
      let t3 = zt() ? { px: Z(r2, 12), pip: $(r2, 9) } : void 0, n3 = o2.add(new R(r2, { dir: `row`, align: `center`, gap: 8 })), i3 = we(n3, ` `, void 0, t3);
      i3.lay.grow = 1, u2 = i3.kids.find((e3) => e3 instanceof L) ?? null, n3.add(new Ee(r2, {}, () => v(`ui.win.market`), () => [[`two-coins`, v(`ui.market.mineNote`, { n: e2.cap() })]])), w2 = n3.add(new K(r2, {}, { size: zt() ? b.ctl : b.row, variant: `line`, icon: `two-coins`, text: v(`ui.market.withdrawStopped`) }, C2)), d2 = o2.add(new Oe(r2, {}, { cols: 5, gap: _2, rowGap: _2, width: g2, stretch: false })), f2 = o2.add(new R(r2, { dir: `col`, align: `stretch`, gap: 8 })), p2 = we(f2, v(`ui.market.sugTitle`), void 0, t3).kids.find((e3) => e3 instanceof L) ?? null, m2 = f2.add(new Oe(r2, {}, { cols: 6, gap: _2, width: g2, stretch: true }));
    }
    if (!d2 || !f2 || !m2) return;
    u2 && (u2.text = v(`ui.market.slotsUsed`, { n: E2.length, cap: S3 })), w2 && (w2.shown = E2.some((e3) => !e3.cur), w2.set({ text: v(`ui.market.withdrawStopped`), busy: i2.on && a2 === -1 })), p2 && (p2.text = v(`ui.market.sugTitle`));
    let A2 = E2.map((e3) => `${e3.id}:${e3.cur ?? ``}:${e3.total}`).join() + `|${S3}|${i2.on}`;
    if (A2 !== c2) {
      c2 = A2;
      for (let e3 of [...d2.kids]) d2.remove(e3);
      let t3 = y2();
      for (let e3 of E2) d2.add(new Zt(r2, t3, te2)).bind(e3);
      for (let n3 = 0; n3 < D2; n3++) {
        let n4 = d2.add(new I(r2, { w: t3, dir: `col`, align: `center`, justify: `center`, ...zt() ? { h: qt(r2, t3) } : { minH: Math.round(t3 * (Bt() ? 0.7 : 0.78)) } }, `mk-free`, Xt));
        n4.add(new L(r2, {}, { px: r2.fs(`x2`), weight: 600, color: B.off }, `+`)), n4.onTap(e2.toSell);
      }
    } else for (let e3 of d2.kids) if (e3 instanceof Zt) {
      let t3 = E2.find((t4) => t4.id === e3.row.id);
      t3 && e3.bind(t3);
    }
    let j2 = zt(), M2 = m2.rows, N2 = M2 ? (m2.mh - (M2 - 1) * _2) / M2 : 0, P2 = j2 && N2 > 0 && n2.bodyMax(t2) - (o2.mh - m2.mh) + _2 >= 2 * (N2 + _2) ? 2 : 1, F2 = D2 > 0 ? tn(6 * P2) : [];
    for (let e3 of F2) h2.has(e3.uid) || (h2.add(e3.uid), _t(e3));
    let z2 = F2.map((e3) => `${e3.uid}:${e3.qty}`).join();
    if (z2 !== l2) {
      l2 = z2;
      for (let e3 of [...m2.kids]) m2.remove(e3);
      let t3 = Math.floor((g2() - _2 * 5) / 6), n3 = Math.round(Math.min(j2 ? ke(46, r2) : Bt() ? 46 : 68, t3 - 8) / V()), i3 = j2 ? `lg` : b.row, a3 = j2 ? Z(r2, Ht) : r2.fs(`xs`);
      for (let o3 of F2) {
        let s3 = m2.add(new R(r2, { dir: `col`, align: `center`, gap: 4 })), c3 = new U(r2, {}, { px: a3, weight: 800, color: B.title, align: `center` }, 1.2, 2, Ct(o3.id, o3.qty));
        j2 && s3.add(new R(r2, { h: Vt(r2, a3, 1.2), dir: `row`, align: `center`, justify: `center` })).add(c3);
        let l3 = s3.add(new J(r2, {}, { size: n3, noPin: true, onselect: () => e2.sellItem(o3) }));
        l3.item = o3, Ge([l3], 1.5), j2 || s3.add(c3), c3.setWrap(t3), j2 && Gt(c3, a3), s3.add(new K(r2, {}, { size: i3, variant: `gold`, text: v(`ui.market.sellTab`), ...b.short ? {} : { dims: { minW: Math.min(me(r2, i3) * 2, t3 - 6) } } }, () => e2.sellItem(o3)));
      }
      f2.shown = F2.length > 0;
    }
  });
}
var an = [], on = (e2) => e2 === `weapon` ? a[S.sect ?? `thaiHu`].icon : c[e2].icon, sn = s.map((e2, t2) => String(t2 + 1)), cn = () => Q() ? xt() ? 0 : 11 : 8;
function ln(e2, t2) {
  let { w: n2, r: r2, st: a2 } = e2, s2 = a2.q, c2 = new k(), l2 = null;
  e2.drop(() => c2.done());
  let u2 = t2.add(new Ye(r2, { dir: `col`, align: `stretch`, gap: 8 }, () => n2.bodyMax(t2))), d2 = [[``, `ui.kind.all`, `knapsack`], [`gear`, `ui.kind.gear`, `crossed-swords`], [`consumable`, `ui.kind.consumable`, `health-potion`], [`material`, `ui.kind.material`, `herbs-bundle`]], f2 = () => d2.map(([e3, t3, n3]) => [e3, v(t3), { icon: n3 }]), p2 = Q() && !xt(), m2 = Q() && xt(), h2 = (e3) => $(r2, e3), g2 = m2 ? { h: h2(22.4), px: Z(r2, 8), icon: h2(10), pad: h2(5.75), gap: h2(3), sortGap: h2(4), cat: h2(25.3), catPx: Z(r2, 8.7), catIcon: h2(16.5), catPad: h2(9.5), catGap: h2(4.9), row: h2(3.2), fpx: Z(r2, 8.4), ficon: h2(10.8), fpad: h2(5.8), fgap: h2(4.5), fh: h2(20) } : { h: 33, px: Z(r2, 10.7), icon: 19, pad: 6.5, gap: 5, sortGap: 3.75, cat: 34.5, catPx: Z(r2, 11.2), catIcon: 18.5, catPad: 6.5, catGap: 6, row: 6, fpx: Z(r2, 11.3), ficon: 14, fpad: 12, fgap: 4.5, fh: 33 }, _2 = u2.add(new R(r2, Q() ? { dir: `row`, align: `center`, gap: 4, pad: [0, 5, 0, 0] } : { dir: `row`, align: `center`, gap: 8, pad: [0, 5, 0, 0] })), y2 = _2.add(new ge(r2, { shrink: +!!m2 }, { items: f2(), value: s2.kind, variant: `chip` }, (e3) => st(s2, e3))), x2 = m2 ? u2.add(new R(r2, { dir: `row`, align: `center`, gap: g2.sortGap, pad: [0, 5, 0, 0] })) : _2.add(new R(r2, { dir: `row`, align: `center`, gap: Q() ? g2.sortGap : 8, grow: 1, ...p2 && { pad: [0, 0, 0, 7] } }));
  Q() && (u2.lay.gap = m2 ? h2(8) : 4);
  let C2 = Q() ? x2.add(new kt(r2, { grow: 1, shrink: 1, minW: 0 }, { h: g2.fh, px: g2.fpx, icon: g2.ficon, padL: g2.fpad, gap: g2.fgap, value: s2.text, onInput: (e3) => {
    s2.text = e3;
  }, onEnter: (e3) => {
    s2.text = e3, tt(s2, 0);
  } })) : null, A2 = Q() ? null : x2.add(new K(r2, { shrink: 1 }, { size: b.row, variant: `soft`, icon: `magnifying-glass`, tip: v(`ui.market.searchPlaceholder`) }, () => At2(A2)));
  A2 && (A2.label.lay.maxW = 8.4 * r2.fs(`sm`) / r2.k), e2.bind(() => {
    s2.cur !== `all` && (!at(s2.cur) || Y(s2.cur)) && (s2.cur = `all`);
  });
  let j2 = () => ft(s2) + +(s2.cur !== `all`), M2 = () => {
    It(s2), s2.cur = `all`;
  };
  Q() || x2.add(new R(r2, { grow: 1 }));
  let P2 = [[`new`, `ui.market.sortNew`, `hourglass`], [`price`, `ui.market.sortUp`, `two-coins`], [`priceDesc`, `ui.market.sortDown`, Q() ? `two-coins` : `coins-pile`]], L2 = x2.add(new R(r2, { dir: `row`, align: `center`, gap: Q() ? g2.sortGap : 4, shrink: 0, ...m2 && { pad: [0, 0, 0, h2(3.2)] } })), ie2 = P2.map(([e3, t3, n3]) => [e3, L2.add(new G(r2, {}, { size: b.row === `xs` ? `sm` : `md`, text: v(t3), icon: n3 }, () => {
    s2.sort = e3;
  })), t3]), ae2 = x2.add(new R(r2, { dir: `row`, shrink: 0 })), H2 = ae2.add(new K(r2, {}, { size: b.row, variant: `soft`, icon: `checklist`, text: v(`ui.market.filter`), ...Q() ? { skin: Et } : {} }, () => jt2(H2))), oe2 = ae2.add(new re(r2, { abs: { r: -5, y: -5 } }));
  Q() && (H2.set({ dims: { h: g2.h, pad: [0, g2.pad], gap: g2.gap }, px: g2.px }), H2.icon.lay.w = H2.icon.lay.h = g2.icon);
  let fe2 = () => {
    if (m2) for (let e3 of [H2, C2, ...ie2.map((e4) => e4[1]), ...bt(y2)]) e3 && (e3.tapMin = 40);
  }, me2 = () => {
    if (Q()) {
      for (let [, e3] of ie2) vt(e3, g2);
      if (m2) {
        for (let [e3, t3] of ie2) if (e3 !== `new`) for (let e4 of t3.kids) e4 instanceof ne && (e4.shown = false);
      }
      H2.lay.h = g2.h, H2.label.style({ px: g2.px, weight: 800 }), ht(y2, g2.catPx, g2.cat, { icon: g2.catIcon, gap: g2.catGap, pad: [g2.catPad, g2.catPad], between: g2.row, exact: true }), marketTouchTabCamera(y2), fe2();
    }
  };
  me2(), _2 && !Q() && (_2.measure(), _2.mw > Tt(n2) && (_2.lay.dir = `col`, _2.lay.align = `stretch`, x2.lay.grow = 0));
  let _e2 = u2.add(new I(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: Q() ? [0, cn(), m2 ? 1 : 14, cn()] : cn(), h: 0 }, `mk-shelf`, Q() ? null : { r: z.lg, fill: `rgba(255,255,255,0.72)` })), be2 = _e2.add(new ue(r2, { grow: 1, shrink: 1, h: 0 }, { content: { dir: `col`, align: `stretch`, gap: 8 } })), q2 = be2.content, Se2 = () => Tt(n2) - cn() * 2, Ce2 = q2.add(new qe(r2, {})), Te2 = Ce2.row.add(new G(r2, {}, { text: v(`ui.market.anySlot`) }, () => {
    s2.slot = ``;
  })), Ee2 = i.map((e3) => [e3, Ce2.row.add(new G(r2, {}, { text: ``, icon: on(e3) }, () => {
    s2.slot = e3;
  }))]), De2 = q2.add(new R(r2, { dir: `col`, align: `stretch` })), ke2 = ``, Ae2 = null, je2 = null, Ne2 = null, Pe2 = yt(r2), Fe2 = Pe2.rowGap, Ie2 = Pe2.h, Le2 = Math.max(1, Math.floor((Se2() - 8 + Pe2.gap) / (Pe2.minW + Pe2.gap))), Re2 = Le2 * (b.short ? 2 : 8), Be2 = Fe2, J2 = q2.add(new R(r2, { dir: `col`, align: `stretch`, pad: [4, 4, Q() ? 2 : 8, 4] })), Ve2 = J2.add(new Oe(r2, {}, { cols: () => Le2, gap: Pe2.gap, rowGap: Fe2, width: () => Se2() - 8, stretch: false })), He2 = J2.add(new Je(r2, { abs: { x: 0, b: 0 }, w: Se2(), h: 6 }, `shelf`)), We2 = Q() ? new gt(r2, v(`ui.market.sugTitle`)) : new he(r2, {}, { label: v(`ui.market.sugTitle`), icon: `knapsack`, tone: N.sky700, bare: true });
  q2.add(We2);
  let Ge2 = () => Se2() >= (b.touch ? 760 : 560) ? 2 : 1, Ke2 = Q() ? m2 ? { icon: h2(28), name: Z(r2, 9.2), sub: Z(r2, 9.6), pad: h2(1), gap: h2(6) } : { icon: 41, name: Z(r2, 13), sub: Z(r2, 11.8), pad: 2, gap: 12 } : void 0, Xe2 = We2.rows.add(new Oe(r2, {}, { cols: Ge2, gap: Q() ? h2(m2 ? 20 : 30) : 20, rowGap: 0, width: Se2, stretch: true }));
  We2.shown = false;
  let Ze2 = 0, $e2 = ``, et2 = /* @__PURE__ */ new Set(), nt2 = /* @__PURE__ */ new Map(), rt2 = _e2.add(new R(r2, { dir: `row`, align: `center`, justify: `between`, gap: 8, pad: [6, 0, 0, 0], shrink: 0 })), it2 = rt2.add(new U(r2, {}, { px: Q() ? Z(r2, m2 ? 10 : 12.5) : r2.fs(`xs`), weight: 500, color: Q() ? N.ink700 : B.sub }, 1.45)), ct2 = rt2.add(new xe(r2, {}, { page: 1, pages: 1, turn: (e3) => X2(e3 - 1 - a2.view), text: (e3, t3) => v(`ui.market.page`, { n: e3, total: t3 }) })), ut2 = () => Math.max(1, Math.ceil(O.search.total / Re2));
  function X2(e3) {
    let t3 = Math.max(0, Math.min(ut2() - 1, a2.view + e3));
    if (t3 === a2.view) return;
    a2.view = t3;
    let n3 = ot(a2.pg).length;
    (t3 + 1) * Re2 > n3 && n3 < O.search.total && !O.search.busy && tt(s2, a2.pg.last + 1);
  }
  let dt2 = be2.arrange.bind(be2);
  be2.arrange = (e3, t3, r3, i2) => {
    if (dt2(e3, t3, r3, i2), i2 < Ie2) return;
    let a3 = q2.lay.gap ?? 0, o2 = i2 - q2.kids.reduce((e4, t4) => t4.shown && t4 !== J2 && t4 !== We2 ? e4 + t4.mh + a3 : e4, 0), s3 = o2 - 4 - 8, c3 = Math.max(1, Math.min(8, Math.floor((s3 + Fe2 / 2) / (Ie2 + Fe2 / 2)))), l3 = c3 > 1 ? Math.max(Fe2 / 2, Math.min(Fe2 * 2, (s3 - c3 * Ie2) / (c3 - 1))) : Fe2;
    Math.abs(l3 - Be2) > 0.5 && (Be2 = l3, Ve2.opts = { rowGap: l3 });
    let u3 = Xe2.kids[0]?.mh || (Q() ? Pe2.icon + h2(4) : 42 * V() + 12), d3 = Math.max(0, Math.min(4, Math.floor((o2 - (J2.shown ? J2.mh : 0) - a3 - 32) / u3))) * Ge2();
    (c3 * Le2 !== Re2 || d3 !== Ze2) && (Re2 = c3 * Le2, Ze2 = d3, n2.scene.time.delayedCall(0, () => {
      if (Ve2.c.active) try {
        Dt2();
      } catch (e4) {
        n2.crash(e4);
      }
    }));
  };
  let pt2 = null, mt2 = (e3) => {
    l2 = e3, c2.run(() => {
      D(), T(`marketCancel`, { id: e3 }), Pt(a2.pg, e3);
    });
  }, Ct2 = (e3) => {
    if (c2.on) return;
    l2 = e3;
    let t3 = O.search;
    c2.run(() => {
      D(``, `buy`), T(`marketBuy`, { id: e3 });
    }, { until: () => O.search !== t3 });
  }, wt2 = (t3) => {
    let r3 = t3.row;
    if (r3.mine) return mt2(r3.id);
    let i2 = dn(n2, t3.cell, r3, e2.toSell, () => Ct2(r3.id));
    pt2 = { id: r3.id, root: i2 }, t3.selected = true, i2.holder.once(Rt.GameObjects.Events.DESTROY, () => {
      t3.selected = false;
    });
  };
  e2.bind(() => {
    let e3 = j2(), t3 = s2.text.trim();
    y2.items = f2(), y2.value = s2.kind, A2?.set({ selected: !!t3, text: t3, tip: v(`ui.market.searchPlaceholder`) }), C2 && C2.input.value !== s2.text && (C2.input.value = s2.text), H2.set({ selected: e3 > 0, text: v(`ui.market.filter`) }), oe2.count = e3;
    for (let [e4, t4, n3] of ie2) t4.set({ on: s2.sort === e4, text: v(n3) });
    me2(), Ce2.shown = s2.kind === `gear`, Te2.set({ on: !s2.slot, text: v(`ui.market.anySlot`) });
    for (let [e4, t4] of Ee2) t4.set({ on: s2.slot === e4 });
  });
  let Dt2 = () => {
    let t3 = O.search, n3 = t3.busy, i2 = j2(), o2 = a2.view, u3 = ot(a2.pg).slice(o2 * Re2, (o2 + 1) * Re2);
    ee.sec, E.wallet.ngoc, E.wallet.ltThuong, S.inventory, c2.on;
    let d3 = t3.loaded ? t3.rows.length ? `lots` : `empty${+!!i2}` : `load`;
    if (He2.shown = d3 === `lots` && !Q(), d3 !== ke2) {
      if (ke2 = d3, De2.clear(), Ae2 = je2 = null, Ne2 = null, Ve2.shown = d3 === `lots`, De2.shown = d3 !== `lots`, d3 === `load`) De2.add(new ve(r2, {}, { rows: 6, avatar: true, retry: () => tt(s2, 0) }));
      else if (d3.startsWith(`empty`)) {
        let t4 = Ne2 = De2.add(new ye(r2, {}, { icon: `magnifying-glass`, title: v(`ui.market.noneTitle`), hint: v(`ui.market.none`) }));
        i2 && (je2 = t4.act.add(new K(r2, {}, { size: b.ctl, variant: `line`, icon: `broom`, text: v(`ui.market.filterReset`) }, M2))), Ae2 = t4.act.add(new K(r2, {}, { size: b.ctl, variant: `line`, icon: `two-coins`, text: v(`ui.market.list`) }, e2.toSell));
      }
    }
    if (Ne2?.set({ title: v(`ui.market.noneTitle`), hint: v(`ui.market.none`) }), Ae2?.set({ text: v(`ui.market.list`) }), je2?.set({ text: v(`ui.market.filterReset`) }), d3 === `lots`) {
      let e3 = /* @__PURE__ */ new Set();
      u3.forEach((t4, n4) => {
        e3.add(t4.id);
        let i3 = nt2.get(t4.id);
        i3 || (i3 = Ve2.add(new St(r2, wt2)), nt2.set(t4.id, i3));
        let a3 = Ve2.kids;
        a3[n4] !== i3 && (a3.splice(a3.indexOf(i3), 1), a3.splice(n4, 0, i3), r2.dirty()), i3.bind(t4, c2.on && l2 === t4.id);
      });
      for (let [t4, n4] of nt2) e3.has(t4) || (nt2.delete(t4), Ve2.remove(n4));
      Ve2.c.setAlpha(n3 ? 0.82 : 1);
    }
    let f3 = d3 !== `load` && t3.total < Re2 ? tn(Ze2) : [];
    for (let e3 of f3) et2.has(e3.uid) || (et2.add(e3.uid), _t(e3));
    let p3 = f3.map(nn), m3 = f3.map((e3, t4) => `${e3.uid}:${e3.qty}:${p3[t4]?.at ?? 0}`).join() + `|${Ge2()}`;
    if (m3 !== $e2) {
      $e2 = m3;
      for (let e3 of [...Xe2.kids]) Xe2.remove(e3);
      let t4 = Ge2(), n4 = Math.ceil(f3.length / t4) - 1;
      f3.forEach((i3, a3) => Xe2.add(new Qt(r2, i3, p3[a3] ?? null, Math.floor(a3 / t4) < n4, () => e2.sellItem(i3), false, Ke2))), We2.shown = f3.length > 0;
    }
    We2.title && (We2.title.text = v(`ui.market.sugTitle`));
    for (let e3 of Xe2.kids) e3 instanceof Qt && e3.sync();
    pt2 && !u3.some((e3) => e3.id === pt2.id) && (le() === pt2.root && ce(), pt2 = null);
    let h3 = ut2();
    o2 >= h3 && (a2.view = h3 - 1), it2.text = v(`ui.market.lots`, { n: t3.total }), ct2.shown = h3 > 1, ct2.set(o2 + 1, h3);
  };
  e2.bind(Dt2);
  let Ot2 = (e3, t3, n3, r3) => {
    let i2 = e3.add(new R(t3, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] }));
    i2.add(new I(t3, { w: 32, h: 32, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `mk-pop-disc`, { r: z.pill, fill: [[0, `#ffffff`], [1, N.sky100]], drop: [[2, 0, F(0.16)]] })).add(new ne(t3, 22, n3)), i2.add(new U(t3, { shrink: 1 }, { px: t3.fs(b.short ? `lg` : `xl`), weight: 800, color: B.title }, 1.25, 1, r3));
  };
  function At2(e3) {
    de(n2.scene, W(e3), (e4, t3, r3) => {
      e4.lay.gap = 8, Ot2(e4, r3, `magnifying-glass`, v(`ui.market.findTitle`));
      let i2 = (e5) => {
        let t4 = e5.trim();
        if (t4) {
          let e6 = an.indexOf(t4);
          e6 >= 0 && an.splice(e6, 1), an.unshift(t4), an.length = Math.min(an.length, 5);
        }
        s2.text = e5, tt(s2, 0), ce();
      }, a3 = e4.add(new Ue(r3, {}, { size: b.narrow ? `sm` : `md`, icon: `magnifying-glass`, placeholder: v(`ui.market.searchPlaceholder`), maxlength: 24, value: s2.text, onInput: (e5) => {
        s2.text = e5;
      }, onEnter: () => i2(s2.text) }));
      if (an.length) {
        we(e4, v(`ui.market.recentFinds`));
        let t4 = e4.add(new Me(r3, {}, { gap: 6 }));
        for (let e5 of an) t4.add(new G(r3, {}, { size: `sm`, text: e5 }, () => i2(e5)));
      }
      n2.scene.time.delayedCall(0, () => {
        a3.c.active && a3.focus();
      });
    }, { width: b.narrow ? 300 : 360, place: `down` });
  }
  function jt2(e3) {
    de(n2.scene, W(e3), (e4, t3, r3) => {
      let i2 = pe(n2.scene, b.narrow ? 360 : 460) - 28;
      e4.lay.gap = 8, Ot2(e4, r3, `checklist`, v(`ui.market.filters`));
      let a3 = lt(), c3 = a3.length > 1 ? e4.add(new R(r3, { dir: `col`, align: `stretch`, gap: 8 })) : null, l3 = c3?.add(new R(r3, { dir: `row`, align: `center`, gap: 6 }));
      l3 && we(l3, v(`ui.market.fCur`));
      let u3 = l3?.add(new U(r3, {}, { px: r3.fs(`xs`), weight: 700, color: B.title }, 1.45, 0, ``)), d3 = c3?.add(new R(r3, { dir: `row`, align: `center`, gap: 4 })), f3 = d3?.add(new G(r3, {}, { size: `md`, text: v(`ui.kind.all`) }, () => {
        s2.cur = `all`, P3();
      })), p3 = te(), m3 = d3 ? a3.map(([e5, t4, i3]) => {
        let a4 = d3.add(new G(r3, { minW: 44 }, { size: `md`, text: ``, icon: t4, disabled: !!Y(e5) }));
        return a4.onTap(() => {
          Y(e5) ? e5 === `ltt` && (p3 === `gamota` || p3 === `vip`) ? Qe(n2.scene, W(a4)) : se(n2.scene, W(a4), Y(e5)) : (s2.cur = e5, P3());
        }, () => se(n2.scene, W(a4), i3)), a4;
      }) : [];
      we(e4, v(`ui.market.fRarity`));
      let h3 = e4.add(new Me(r3, {}, { gap: 4 })), g3 = o.map((e5, t4) => h3.add(new G(r3, {}, { size: b.narrow ? `sm` : `md`, text: t4 ? v(`ui.market.minRarity`, { name: w.rarity(t4) }) : v(`ui.market.anyRarity`), color: t4 ? e5.color : void 0 }, () => {
        s2.minQ = String(t4), P3();
      })));
      we(e4, v(`ui.market.fTier`));
      let _3 = (e5) => Math.floor(e5 / 5), y3 = () => s2.tier === `0` ? -1 : _3(s2.tier - 1), x3 = y3(), S2 = e4.add(new Me(r3, {}, { gap: 4 })), C3 = e4.add(new Me(r3, {}, { gap: 4 })), ee2 = S2.add(new G(r3, {}, { size: b.narrow ? `sm` : `md`, text: v(`ui.market.anyTier`) }, () => {
        s2.tier = `0`, x3 = -1, P3();
      })), T2 = Array.from({ length: _3(sn.length - 1) + 1 }, (e5, t4) => S2.add(new G(r3, {}, { size: b.narrow ? `sm` : `md`, text: `${sn[t4 * 5]}–${sn[Math.min(sn.length, t4 * 5 + 5) - 1]}` }, () => {
        x3 = x3 === t4 ? -1 : t4, P3();
      }))), E2 = sn.map((e5) => C3.add(new G(r3, { minW: 38 }, { size: b.narrow ? `sm` : `md`, text: e5 }, () => {
        s2.tier = e5, P3();
      }))), D2 = e4.add(new R(r3, { dir: `row`, align: `center`, justify: `between`, gap: 8, pad: [6, 0, 0, 0] })), k2 = D2.add(new ze(r3, {}, { text: v(`ui.market.sameSect`), checked: s2.mySect }, (e5) => {
        s2.mySect = e5, P3();
      })), A3 = D2.add(new K(r3, {}, { size: b.ctl, variant: `line`, icon: `broom`, text: v(`ui.market.filterReset`) }, () => {
        M2(), x3 = -1, P3();
      })), N2 = D2.add(new K(r3, {}, { size: b.ctl, variant: `gold`, icon: `checklist`, text: v(`ui.market.lots`, { n: O.search.total }) }, () => ce())), P3 = () => {
        g3.forEach((e5, t4) => e5.set({ on: +s2.minQ === t4 })), ee2.set({ on: s2.tier === `0` }), T2.forEach((e5, t4) => e5.set({ on: y3() === t4 })), E2.forEach((e5, t4) => {
          e5.shown = _3(t4) === x3, e5.set({ on: s2.tier === sn[t4] });
        }), C3.shown = x3 >= 0, k2.checked = s2.mySect, f3?.set({ on: s2.cur === `all` }), m3.forEach((e5, t4) => e5.set({ on: s2.cur === a3[t4][0] })), u3 && (u3.text = a3.find(([e5]) => e5 === s2.cur)?.[2] ?? ``), A3.set({ disabled: j2() === 0 }), N2.set({ text: v(`ui.market.lots`, { n: O.search.total }) });
      };
      h3.lay.w = i2, S2.lay.w = i2, C3.lay.w = i2, P3();
    }, { width: b.narrow ? 360 : 460, place: `side` });
  }
}
function un(e2, t2) {
  if (e2 === `ltt`) return Re(t2);
  let n2 = { icon: `two-coins`, text: v(`ui.market.waySell`, { item: e2 === `td` ? w.item(l) : v(`ui.money.ngoc`) }), run: t2 };
  if (e2 !== `td`) return { src: [n2, { icon: `cut-diamond`, text: v(`ui.liveops.topup`), run: () => C(`topup`, true) }] };
  let r2 = Le(l);
  return { ...r2, src: [n2, ...r2.src] };
}
function dn(e2, t2, n2, r2, i2) {
  return be(e2.scene, W(t2), { inst: n2.item, title: Ct(n2.item.id, n2.item.qty), price: n2.total, ...X(n2.cur), have: Nt(n2.cur), confirmLabel: v(`ui.market.buyTab`), lackSrc: un(n2.cur, r2), onconfirm: () => {
    i2(), ce();
  }, body: (e3, t3, r3, i3) => {
    if (e3.lay.gap = 1, e3.add(Ae(t3, i3, `${n2.seller} · ${v(`ui.market.left`, { time: pt(n2.expires) })}`, B.sub, { max: 1 })), n2.item.qty > 1 && e3.add(Ae(t3, i3, v(`ui.market.perEach`, { price: y(n2.unit) }))), n2.med) {
      let r4 = et(n2), a2 = y(Math.round(n2.unit / n2.med.unit * 10) / 10), o2 = r4 === `warn` ? ` · ${v(`ui.market.medHigh`, { x: a2 })}` : r4 === `success` ? ` · ${v(`ui.market.medLow`)}` : ``;
      e3.add(Ae(t3, i3, `${v(`ui.market.med`, { price: y(n2.med.unit), n: n2.med.n })}${o2}`, r4 === `warn` ? B.warn : r4 === `success` ? B.up : B.sub));
    }
    e3.add(Ae(t3, i3, v(`ui.market.buyNote`)));
  } });
}
function sellBagCellSize(e2) {
  return b.touch ? Math.max(42, Math.ceil(44 * devicePixelRatio() / e2.k / V())) : 42;
}
var fn = 0.5, pn = class extends Oe {
  blanks = 0;
  items = [];
  pick;
  cells = [];
  sel = null;
  geo;
  size;
  roomAt = -1;
  constructor(e2, t2, n2, r2) {
    let i2 = r2?.size ?? sellBagCellSize(e2);
    super(e2, { grow: 1 }, r2 ? { cols: () => Math.max(1, Math.floor((t2() + r2.gap) / (i2 * V() + r2.gap))), gap: r2.gap, width: t2, stretch: false } : b.narrow ? { cols: () => Math.max(1, Math.floor((t2() + 4) / (i2 * V() + 4))), gap: 4, width: t2, stretch: false } : { min: i2 * V(), gap: 4, width: t2, stretch: false }), this.pick = n2, this.geo = r2, this.size = i2;
  }
  fill(e2, t2) {
    let n2 = e2.length === this.items.length && e2.every((e3, t3) => e3 === this.items[t3]);
    if (!n2) {
      this.items = e2;
      for (let e3 of [...this.kids]) this.remove(e3);
      this.cells = e2.map((e3) => {
        let t3 = this.add(new R(this.root, { dir: `row` })).add(new J(this.root, {}, { size: this.size, onselect: () => this.pick(e3.uid) }));
        return t3.item = e3, t3;
      }), this.setBlanks(this.blanks, true);
    }
    (t2 !== this.sel || !n2) && (this.sel = t2, this.cells.forEach((e3, n3) => {
      e3.selected = this.items[n3].uid === t2;
    }));
  }
  setBlanks(e2, t2 = false) {
    if (e2 === this.blanks && !t2) return;
    this.blanks = e2;
    let n2 = this.kids.length - this.cells.length;
    for (let t3 = n2; t3 < e2; t3++) this.add(new R(this.root, { dir: `row` })).add(new J(this.root, {}, { size: this.size, still: true }));
    for (let t3 = n2; t3 > e2; t3--) this.remove(this.kids[this.kids.length - 1]);
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.geo, a2 = i2?.gap ?? 4, o2 = i2 ? i2.fill() : !b.narrow, s2 = this.colsAt(n2, 1 / 0), c2 = this.items.length, l2 = this.size * V() + a2, u2 = o2 && Number.isFinite(r2) && r2 > 0 ? Math.floor((r2 + a2) / l2) : 0, d2 = Math.max(c2 % s2 ? s2 - c2 % s2 : 0, u2 * s2 - c2);
    d2 !== this.blanks && (this.setBlanks(d2), We(this)), i2 && o2 && Math.abs(r2 - this.roomAt) > 1 && (this.roomAt = r2, i2.room(r2));
  }
};
function mn(e2, t2) {
  let { w: n2, r: r2, st: i2 } = e2, a2 = Tt(n2), o2 = a2 <= 720 || b.narrow && !b.short, s2 = b.narrow ? 10 : 14, c2 = b.short ? 6 : 10, l2 = !o2, f2 = () => l2, p2 = () => l2 ? (a2 - s2) / 2 : a2, m2 = t2.add(new R(r2, { dir: f2() ? `row` : `col`, align: `stretch`, gap: s2, grow: 1 })), h2 = m2.add(new R(r2, { dir: `col`, align: `stretch`, gap: 8, ...f2() ? { w: p2(), shrink: 0 } : {} })), g2 = o2 && b.narrow && Q(), _2 = $(r2, 3.6), y2 = () => g2 && l2 ? 0 : c2, x2 = () => g2 && l2 ? $(r2, 7) : 8, C2 = 3, w2 = (e3) => {
    let t3 = F2?.sugFit(e3);
    t3 && t3 !== C2 && (C2 = t3, n2.scene.time.delayedCall(0, () => {
      if (E2.c.active) try {
        F2?.sync();
      } catch (e4) {
        n2.crash(e4);
      }
    }));
  }, ee2 = we(h2, v(`ui.market.pickItem`), void 0, g2 ? { px: Z(r2, 12), pip: $(r2, 9) } : void 0).kids.find((e3) => e3 instanceof L), te2 = h2.add(new pn(r2, () => p2(), (e3) => M2(e3), g2 ? { size: sellBagCellSize(r2), gap: _2, fill: () => l2, room: (e3) => w2(te2.y + e3) } : void 0)), T2 = h2.add(new ye(r2, {}, { icon: `knapsack`, title: v(`ui.market.nothingTitle`), hint: v(`ui.market.nothingSellable`) })), E2 = m2.add(new I(r2, { dir: `col`, align: `stretch`, gap: x2(), pad: y2(), ...f2() ? { w: p2(), shrink: 0 } : {} }, `mk-side`, { r: z.lg, fill: `rgba(255,255,255,0.72)` })), D2 = () => {
    m2.lay.dir = l2 ? `row` : `col`;
    for (let e3 of [h2, E2]) e3.lay.w = l2 ? p2() : void 0, e3.lay.shrink = l2 ? 0 : void 0;
    E2.lay.pad = y2(), E2.lay.gap = x2();
  }, A2 = () => (S.inventory ?? []).filter(u), j2 = () => A2().find((e3) => e3.uid === i2.sel) ?? null;
  function M2(e3) {
    if (i2.sel === e3) {
      o2 && F2?.revealPrice();
      return;
    }
    i2.sel = e3, i2.qty = 1, i2.lots = 1;
    let t3 = j2();
    t3 && (!d(t3.id, i2.cur) || !at(i2.cur) || Y(i2.cur)) && (i2.cur = `ngoc`);
  }
  e2.bind(() => {
    ee2.text = v(`ui.market.pickItem`), T2.set({ title: v(`ui.market.nothingTitle`), hint: v(`ui.market.nothingSellable`) });
    let e3 = A2();
    te2.shown = e3.length > 0, T2.shown = !e3.length, te2.fill(e3, i2.sel);
  });
  let N2 = { wait: new k(), want: 0 };
  e2.drop(() => N2.wait.done());
  let P2 = null, F2 = null, B2;
  e2.bind(() => {
    N2.want && !N2.wait.on && (O.mine.total >= N2.want && (i2.sel = null), N2.want = 0), i2.cur !== `ngoc` && (!at(i2.cur) || Y(i2.cur)) && (i2.cur = `ngoc`);
    let t3 = j2(), n3 = t3 ? `${t3.uid}|${t3.qty}|${i2.cur}|${lt().map(([e3]) => `${e3}${Y(e3) ? `!` : ``}`).join()}` : ``;
    _t(t3, i2.cur);
    let r3 = t3 ? `${t3.uid}|${i2.cur}` : ``;
    if (i2.unitEditedFor !== r3 && (i2.unitEditedFor = ``, t3)) {
      let e3 = mt(t3, i2.cur).ref;
      i2.unit !== e3 && (i2.unit = e3);
    }
    n3 !== P2 && (P2 = n3, D2(), E2.clear(), F2 = new hn(e2, E2, t3, p2() - y2() * 2, N2, M2, () => C2)), o2 && t3 && t3.uid !== B2 && F2?.revealPrice(), B2 = t3?.uid, F2?.sync();
  });
}
var hn = class {
  copy = [];
  c;
  it;
  qty = null;
  lots = null;
  unit = null;
  useRef = null;
  refL = null;
  refP = null;
  medRow = null;
  medP = null;
  total = null;
  tax = null;
  net = null;
  go = null;
  full;
  nameL = null;
  lowL = null;
  lowArmed = ``;
  hours = [];
  post;
  pick;
  sug = null;
  sugKey = ``;
  slots = null;
  slotsL = null;
  asked = /* @__PURE__ */ new Set();
  hd = null;
  host;
  colW;
  sugN;
  headKey = ``;
  constructor(e2, t2, n2, r2, i2, a2, o2 = () => 3) {
    this.c = e2, this.it = n2, this.post = i2, this.pick = a2, this.host = t2, this.colW = r2, this.sugN = o2;
    let s2 = e2.r, c2 = e2.st, compactForm = r2 < 420;
    if (this.full = new U(s2, {}, { px: s2.fs(`xs`), weight: 500, color: B.down }, 1.45), this.full.setWrap(r2), !n2) {
      let n3 = b.narrow && Q(), i3 = !Q(), a3 = (e3) => $(s2, e3), o3 = this.hd = t2.add(n3 ? new R(s2, { dir: `col`, align: `stretch`, gap: a3(6), minH: a3(98), pad: [a3(16), a3(8), a3(6), a3(8)] }) : i3 ? new Ke(s2, { dir: `row`, align: `end`, gap: 8, minH: 64, pad: b.narrow ? [8, 10] : [10, 14] }) : new R(s2, { dir: `row`, align: `center`, gap: 8, pad: [2, 0, 2, 0] }));
      if (i3 && o3.add(new Ne(s2, { abs: { x: 0, y: 0 } }, { url: _(`art/win-market`), r: z.lg, key: `mk-sell-head`, focus: [0.5, 0.45] })), n3) {
        let e3 = Math.floor((r2 - a3(3.6) * 3) / 4 / V()), t3 = e3 * V(), n4 = o3.add(new R(s2, { dir: `row`, justify: `center` })).add(new R(s2, { w: t3, h: t3 }));
        n4.add(new Xe(s2, Ze.congPhap)).at(t3 / 2, t3 / 2, t3 * 2.1), n4.add(new J(s2, {}, { size: e3, still: true }));
      }
      let l3 = o3.add(new Fe(s2, n3 ? {} : { grow: 1, shrink: 1, w: 0, basis0: true }, i3 ? { ...ae(s2.fs(`md`)), weight: 800 } : { px: n3 ? Z(s2, 12.5) : s2.fs(`lg`), weight: 800, color: B.title, ...n3 ? { align: `center` } : {} }, v(`ui.market.sellPick`), 1.25));
      this.copy.push(() => {
        l3.text = v(`ui.market.sellPick`);
      });
      let u3 = o3.add(new Ee(s2, {}, () => v(`ui.market.sellTab`), () => [[`two-coins`, v(`ui.market.sellHint`)]], b.narrow ? 24 : 28));
      n3 && (u3.lay.abs = { r: 0, y: 0 }), this.sug = t2.add(n3 ? new gt(s2, v(`ui.market.sugTitle`)) : new he(s2, {}, { label: v(`ui.market.sugTitle`), icon: `knapsack`, tone: N.sky700, bare: true })), n3 && (this.sug.rows.lay.gap = a3(5));
      let d2 = t2.add(new I(s2, n3 ? { dir: `row`, align: `center`, justify: `center`, gap: a3(5), h: a3(26), pad: [0, a3(8)] } : { dir: `row`, align: `center`, gap: 8, pad: [6, 14, 6, 10] }, `mau-chip`, De));
      d2.add(new Ie(s2, `two-coins`, n3 ? a3(14.5) : 22)), this.slotsL = d2.add(new L(s2, n3 ? { shrink: 1 } : { grow: 1, shrink: 1 }, { px: n3 ? Z(s2, 10.8) : s2.fs(`sm`), weight: 800, color: N.navy900 }, ``)), d2.add(new _e(s2, { w: 12, h: 12, shrink: 0 }, fe(e2.w.scene, N.navy800, s2.k))), d2.onTap(() => {
        c2.tab = `mine`;
      }), this.slots = d2, t2.add(this.full);
      return;
    }
    let l2 = t2.add(new R(s2, { dir: `row`, align: `center`, gap: 8 })), u2 = l2.add(new J(s2, {}, { size: 44 }));
    u2.item = n2;
    let h2 = l2.add(new R(s2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
    this.nameL = h2.add(new L(s2, { shrink: 1 }, { px: s2.fs(`lg`), weight: 700, color: Mt(n2) }, ``));
    let g2 = h2.add(new R(s2, { dir: `row`, align: `center`, gap: 4 }));
    this.refL = g2.add(new U(s2, { shrink: 1 }, { px: s2.fs(`xs`), weight: 500, color: B.sub }, 1.45)), this.refP = g2.add(new q(s2, {}, { amount: 0, ...X(c2.cur), size: `sm` })), this.medRow = h2.add(new R(s2, { dir: `row`, align: `center`, gap: 4 })), this.medRow.add(new U(s2, { shrink: 1 }, { px: s2.fs(`xs`), weight: 500, color: B.sub }, 1.45, 0, ``)), this.medP = this.medRow.add(new q(s2, {}, { amount: 0, ...X(c2.cur), size: `sm` }));
    let y2 = (e3) => {
      let n3 = t2.add(new R(s2, { dir: compactForm ? `col` : `row`, align: compactForm ? `stretch` : `center`, justify: `between`, gap: 8 })), r3 = n3.add(At(s2, e3(), { shrink: 1 }));
      return this.copy.push(() => {
        r3.text = e3();
      }), { f: n3, l: r3 };
    };
    ut(n2, 1, 1, e2.cap()).stackable && (this.qty = y2(() => v(`ui.market.qty`, { n: n2.qty })).f.add(new Be(s2, {}, { value: c2.qty, min: 1, max: Math.min(n2.qty, 999), showMax: true }, (e3) => {
      c2.qty = e3;
    })), this.lots = y2(() => v(`ui.market.splitLots`)).f.add(new Be(s2, {}, { value: c2.lots, min: 1, max: 1, showMax: true }, (e3) => {
      c2.lots = e3;
    })));
    let x2 = lt(), S2 = (e3) => lt().find(([t3]) => t3 === e3)?.[2] ?? ``, C2 = t2.add(new R(s2, { dir: compactForm ? `col` : `row`, align: compactForm ? `stretch` : `center`, gap: 6 }));
    C2.shown = x2.length > 1;
    let ee2 = C2.add(At(s2, v(`ui.market.payCur`))), T2 = C2.add(new U(s2, { grow: 1, shrink: 1 }, { px: s2.fs(`xs`), weight: 700, color: B.title }, 1.45, 0, S2(c2.cur)));
    this.copy.push(() => {
      ee2.text = v(`ui.market.payCur`), T2.text = S2(c2.cur);
    });
    let E2 = C2.add(new R(s2, { dir: `row`, align: `center`, gap: 4, shrink: 0 })), D2 = (e3) => d(n2.id, e3) ? Y(e3) : v(`ui.market.selfPay`, { item: w.item(n2.id) });
    for (let [t3, r3] of x2) {
      let i3 = E2.add(new G(s2, { minW: 44 }, { size: `md`, text: ``, icon: r3, on: c2.cur === t3, disabled: !!D2(t3) }));
      i3.onTap(() => {
        D2(t3) ? t3 === `ltt` && d(n2.id, t3) && (te() === `gamota` || te() === `vip`) ? Qe(e2.w.scene, W(i3)) : se(e2.w.scene, W(i3), D2(t3)) : c2.cur = t3;
      }, () => se(e2.w.scene, W(i3), S2(t3)));
    }
    let O2 = y2(() => ``);
    this.priceLabel = O2.l;
    let k2 = O2.f.add(new R(s2, { dir: compactForm ? `col` : `row`, align: compactForm ? `stretch` : `center`, gap: 4 })), A2 = mt(n2, c2.cur).band, j2 = () => {
      c2.unitEditedFor = `${n2.uid}|${c2.cur}`;
    }, M2 = (e3) => {
      c2.unit = e3, j2();
    };
    if (this.unit = k2.add(new Be(s2, {}, { value: c2.unit, min: A2?.[0] ?? 1, max: A2?.[1] ?? m(c2.cur), step: 1, onTyped: j2 }, M2)), this.unit.kids[1].lay.w = 88, this.useRef = k2.add(new K(s2, {}, { size: b.row, variant: `line`, text: v(`ui.market.useRef`) }, () => M2(mt(this.it, c2.cur).ref))), A2) {
      let e3 = t2.add(new U(s2, {}, { px: s2.fs(`xs`), weight: 500, color: B.sub }, 1.45, 0, v(`ui.market.danhBand`, { lo: A2[0], hi: A2[1] })));
      e3.setWrap(r2), this.copy.push(() => {
        e3.text = v(`ui.market.danhBand`, { lo: A2[0], hi: A2[1] });
      });
    }
    let P2 = y2(() => v(`ui.market.duration`)).f.add(new R(s2, { dir: r2 < 260 ? `col` : `row`, align: r2 < 260 ? `stretch` : `center`, gap: 4 }));
    this.hours = p.map((e3) => [String(e3), P2.add(new G(s2, {}, { size: `sm`, text: v(`ui.market.hours`, { n: e3 }), on: c2.hours === String(e3) }, () => {
      c2.hours = String(e3);
    }))]);
    let F2 = t2.add(new I(s2, { dir: `col`, align: `stretch`, gap: 4, pad: [8, 10] }, `mk-well`, { r: z.md, fill: `rgba(255,255,255,0.6)` })), ne2 = (e3, t3 = false) => {
      let n3 = new U(s2, { shrink: 1 }, { px: s2.fs(`sm`), weight: t3 ? 800 : 500, color: t3 ? B.title : B.sub }, 1.45, 0, e3());
      return this.copy.push(() => {
        n3.text = e3();
      }), n3;
    }, re2 = (e3) => {
      let t3 = e3.add(new jt(s2, N.sky400));
      return t3.lay.abs = { x: 0, y: 0 }, t3;
    }, ie2 = (e3 = 0) => F2.add(new R(s2, { dir: `row`, align: `center`, justify: `between`, gap: 10, pad: [e3, 0, 0, 0] })), H2 = ie2(), oe2 = ie2(), ce2 = ie2(6);
    H2.add(ne2(() => v(`ui.market.totalPrice`))), oe2.add(ne2(() => v(`ui.market.tax`, { pct: Math.round(f * 100) }))), ce2.add(ne2(() => v(c2.cur === `td` ? `ui.market.netTd` : `ui.market.netNgoc`), true)), re2(ce2);
    let le2 = X(c2.cur);
    this.total = H2.add(new Dt(s2, {}, { amount: 0, cur: le2.cur, glyph: le2.glyph, size: `md` }));
    let ue2 = oe2.add(new R(s2, { dir: `row`, align: `center`, gap: 2 }));
    ue2.add(new L(s2, {}, { px: s2.fs(`sm`), weight: 700, color: B.down }, `−`)), this.tax = ue2.add(new Dt(s2, {}, { amount: 0, cur: le2.cur, glyph: le2.glyph, size: `sm`, color: B.down })), this.net = ce2.add(new Dt(s2, {}, { amount: 0, cur: le2.cur, glyph: le2.glyph, size: `lg`, color: B.up })), this.lowL = t2.add(new U(s2, {}, { px: s2.fs(`xs`), weight: 700, color: B.down }, 1.45)), this.lowL.setWrap(r2), this.lowL.shown = false, this.go = t2.add(new K(s2, {}, { size: b.short ? `lg` : b.ctl, variant: `gold`, icon: `two-coins`, text: v(`ui.market.list`) }, () => this.list())), t2.add(this.full);
  }
  lowPct() {
    let e2 = this.it, t2 = this.c.st;
    if (!e2 || !(t2.unit > 0)) return 0;
    let n2 = mt(e2, t2.cur).ref;
    return n2 > 0 && t2.unit < n2 * fn ? Math.round((1 - t2.unit / n2) * 100) : 0;
  }
  lowKey() {
    let e2 = this.c.st;
    return `${this.it?.uid}|${e2.unit}|${e2.cur}|${e2.qty}|${e2.lots}`;
  }
  priceLabel = null;
  syncSug(e2) {
    if (!this.sug || !this.slots) return;
    let t2 = this.c.r, n2 = b.narrow && Q(), r2 = (e3) => $(t2, e3), i2 = v(`ui.market.sugTitle`);
    if (this.sug.title && (this.sug.title.text = i2, n2 && i2 !== this.headKey)) {
      this.headKey = i2;
      let e3 = Z(t2, 10.6), n3 = (this.colW - r2(8) - 9) * t2.k, a3 = H(`800 ${e3}px ${j}`, i2);
      this.sug.title.style({ px: a3 > n3 ? Math.max(e3 * 0.75, e3 * n3 / a3) : e3 });
    }
    let a2 = tn(b.short ? 0 : this.sugN());
    for (let e3 of a2) this.asked.has(e3.uid) || (this.asked.add(e3.uid), _t(e3));
    let o2 = a2.map(nn), s2 = a2.map((e3, t3) => `${e3.uid}:${e3.qty}:${o2[t3]?.at ?? 0}`).join();
    s2 !== this.sugKey && (this.sugKey = s2, this.sug.rows.clear(), a2.forEach((e3, i3) => {
      let s3 = () => this.pick(e3.uid);
      if (!n2) {
        this.sug.rows.add(new Qt(t2, e3, o2[i3] ?? null, i3 < a2.length - 1, s3, true));
        return;
      }
      let c2 = this.sug.rows.add(new I(t2, { dir: `row`, align: `center`, h: r2(41.5), pad: [0, r2(2), 0, r2(5)] }, `mk-lot`, M.card));
      Object.assign(c2.add(new Qt(t2, e3, o2[i3] ?? null, false, s3, true, { icon: r2(33.6), name: Z(t2, 10.8), sub: Z(t2, 9.6), pad: 0, gap: r2(6) })).lay, { grow: 1, shrink: 1 }), c2.onTap(s3);
    }), this.sug.shown = a2.length > 0);
    for (let e3 of this.sug.rows.kids) (e3 instanceof Qt ? e3 : e3.kids.find((e4) => e4 instanceof Qt))?.sync();
    this.slotsL && (this.slotsL.text = v(`ui.market.slotsUsed`, { n: O.mine.total, cap: e2 })), this.hd && (this.hd.shown = (S.inventory ?? []).some(u));
  }
  sugFit(e2) {
    if (!this.sug || !(b.narrow && Q())) return null;
    let t2 = this.sug.rows, n2 = t2.kids.length, r2 = t2.lay.gap ?? 0, i2 = n2 ? (t2.mh - (n2 - 1) * r2) / n2 : $(this.c.r, 41.5);
    return Math.max(3, Math.min(8, Math.floor((e2 - (this.host.mh - t2.mh) + r2) / (i2 + r2))));
  }
  sync() {
    let e2 = this.c, t2 = e2.st, n2 = this.it, r2 = e2.cap(), i2 = this.post.wait.on;
    for (let e3 of this.copy) e3();
    let a2 = !i2 && O.mine.total >= r2;
    this.full.shown = a2, this.full.text = v(`ui.market.maxReached`, { n: r2 });
    for (let [e3, n3] of this.hours) n3.set({ on: t2.hours === e3, text: v(`ui.market.hours`, { n: +e3 }) });
    if (this.qty?.refreshLocale(), this.lots?.refreshLocale(), this.unit?.refreshLocale(), !n2) {
      this.syncSug(r2);
      return;
    }
    if (!this.go) return;
    let o2 = ut(n2, t2.qty, t2.lots, r2), s2 = mt(n2, t2.cur), c2 = Math.max(0, Math.floor(t2.unit || 0)) * o2.lot * o2.n;
    this.nameL.text = Ct(n2.id, o2.lot), this.refL.text = s2.lowest ? v(`ui.market.refLowest`) : s2.med ? v(`ui.market.refMed`, { n: s2.med.n }) : s2.sug.src === `box` ? v(`ui.market.refBox`) : s2.sug.src === `tbc` ? v(`ui.market.refTbc`) : s2.sug.src === `ref` ? v(`ui.market.refRef`) : v(`ui.market.refShop`), this.refP.set({ amount: s2.ref, ...X(t2.cur) });
    let u2 = !!s2.lowest && !!s2.med;
    this.medRow.shown = u2, u2 && (this.medRow.kids[0].text = v(`ui.market.refMed`, { n: s2.med.n }), this.medP.set({ amount: s2.med.unit, ...X(t2.cur) })), this.qty && (this.qty.value = t2.qty), this.lots && (this.lots.max = o2.lotsMax, this.lots.value = t2.lots), this.priceLabel.text = this.priceText(o2.stackable), this.unit && (this.unit.value = t2.unit), this.useRef.set({ selected: t2.unit === s2.ref, text: v(`ui.market.useRef`) }), this.total.amount = c2, this.tax.amount = h(c2, t2.cur), this.net.amount = g(c2, t2.cur);
    let d2 = t2.cur === `td` && c2 > 0 && c2 / o2.n < 10, f2 = a2 ? v(`ui.market.maxReached`, { n: r2 }) : c2 < 1 ? this.priceText(true) : d2 ? v(`ui.market.tdMin`, { n: 10, item: w.item(l) }) : ``, p2 = this.lowPct(), m2 = p2 > 0 && this.lowArmed === this.lowKey();
    this.lowL.shown = p2 > 0, p2 && (this.lowL.text = v(`ui.market.lowWarn`, { pct: p2 })), this.go.set({ disabled: c2 < 1 || a2 || d2, reason: f2, busy: i2, variant: m2 ? `danger` : `gold`, text: v(m2 ? `ui.market.lowGo` : `ui.market.list`) });
  }
  priceText(e2) {
    return v(e2 ? `ui.market.pricePerUnit` : `ui.market.pricePerItem`);
  }
  revealPrice() {
    let e2 = this.priceLabel?.parent;
    e2 && Ce(e2, () => this.c.w.body.reveal(e2, true));
  }
  list() {
    let e2 = this.c.st, t2 = this.it;
    if (!t2) return;
    let n2 = ut(t2, e2.qty, e2.lots, this.c.cap());
    if (Math.max(0, Math.floor(e2.unit || 0)) * n2.lot * n2.n < 1) return;
    if (this.lowPct() > 0 && this.lowArmed !== this.lowKey()) {
      this.lowArmed = this.lowKey(), this.sync();
      return;
    }
    this.lowArmed = ``;
    let r2 = this.post, i2 = O.mine.total + n2.n;
    r2.wait.run(() => rt(t2, n2.lot, n2.n, e2.unit, e2.hours, e2.cur), { until: () => O.mine.total >= i2 }) && (r2.want = i2);
  }
}, gn = { id: `market`, title: () => v(`ui.win.market`), icon: `two-coins`, width: 920, phoneFrame: 634, make: yn }, _n = { buy: ln, sell: mn, mine: rn }, vn = () => [[`shopping-bag`, v(`ui.market.buyNote`)], [`two-coins`, v(`ui.market.sellHint`)], [`knapsack`, v(`ui.market.mineNote`, { n: wt() })]];
function yn(e2) {
  let t2 = e2.root, i2 = Lt();
  e2.scene.data.set(`marketUi`, i2), e2.onOpen(() => {
    T(`marketMine`, {}), T(`walletGet`, {});
  });
  let a2 = 0, o2 = 0, s2;
  e2.watch(() => {
    dt(i2.q) !== s2 && n(() => {
      clearTimeout(a2), a2 = window.setTimeout(() => {
        s2 = dt(i2.q), i2.view = 0, tt(i2.q, 0);
      }, 350);
    });
  }), e2.watch(() => {
    let e3 = O.search.busy;
    n(() => {
      clearTimeout(o2), e3 && (o2 = window.setTimeout(() => {
        O.search.busy = false;
      }, Ft));
    });
  }), e2.onDispose(() => {
    clearTimeout(a2), clearTimeout(o2);
  }), e2.watch(() => nt(i2.pg));
  let c2 = e2.body.content, u2 = () => [[`buy`, v(`ui.market.buyTab`), { icon: `shopping-bag` }], [`sell`, v(`ui.market.sellTab`), { icon: `two-coins` }], [`mine`, v(`ui.market.mineTab`), { icon: `knapsack`, ...O.mine.loaded ? { count: O.mine.total } : {} }]], f2;
  if (Q()) {
    let n2 = $(t2, xt() ? 4.3 : 9), r2 = c2.lay.pad;
    c2.lay.pad = [0, n2, r2[2], n2], c2.lay.gap = $(t2, xt() ? 8.7 : 14);
    let i3 = Ot(t2, vn, [n2, n2]);
    c2.add(i3.bar), e2.body.pin(i3.bar), f2 = i3.slot;
  } else f2 = c2.add(new R(t2, { dir: `col`, align: `stretch` })), e2.body.pin(f2);
  let p2 = f2.add(new ge(t2, {}, { items: u2(), value: i2.tab, ...Q() && { rule: false } }, (e3) => {
    i2.tab = e3;
  }));
  if (Q()) {
    p2.gapX = $(t2, xt() ? 3.6 : 6.5);
    let e3 = p2.kids.find((e4) => e4 instanceof ue);
    e3 && (e3.content.lay.pad = [2, 2, 0, 2]);
    marketTouchTabCamera(p2);
  }
  let m2 = O.mine.loaded;
  e2.watch(() => {
    let e3 = u2(), r2 = O.mine.loaded;
    n(() => {
      if (r2 !== m2 && (m2 = r2, p2.items = []), p2.items = e3, p2.value = i2.tab, xt() && Q() ? ht(p2, Z(t2, 9.9), $(t2, 26), { icon: $(t2, 16), gap: $(t2, 4.5), pad: [$(t2, 8), $(t2, 8)], minW: $(t2, 66), exact: true }) : Q() && ht(p2, Z(t2, 13), 34.5, { icon: 20.5, gap: 8, pad: [14, 14], minW: 100, exact: true }), Q()) for (let e4 of bt(p2)) e4.tapMin = 40;
    });
  });
  let h2 = c2.add(new Ye(t2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 }, (t3) => Math.max(t3, e2.bodyMax(h2)), true)), g2 = e2.foot, _2 = xt() && Q(), y2 = Z(t2, 11.5), S2 = g2.add(new Ve(t2, { grow: 1, shrink: 1 }, { width: () => e2.inner(), gap: b.narrow ? 8 : 16, rowGap: 6, endLast: true }));
  S2.add(new Pe(t2, {}, { plus: !_2 || { dims: { h: $(t2, 22), w: $(t2, 22) } }, khoa: false, ..._2 && { numPx: y2 } }));
  let ee2 = S2.add(new Te(t2, {}, { flat: true, glyph: r.thienDaoTinh.icon ?? `gems`, label: w.item(l), amount: 0, ..._2 && { px: y2 } }));
  e2.watch(() => {
    ee2.shown = !E.geoOff.includes(`tdMarket`), ee2.set({ label: w.item(l) }), ee2.amount = x(l);
  });
  let te2 = S2.add(new $e(t2));
  _2 && te2.numPx(y2);
  let D2 = S2.add(new R(t2, { dir: `row`, shrink: 0 })), k2 = D2.add(new K(t2, {}, { size: _2 ? `md` : b.row, variant: `line`, icon: `envelope`, text: v(`ui.market.openMail`) }, () => C(`mail`))), A2 = D2.add(new re(t2, { abs: { r: -5, y: -5 } }));
  e2.watch(() => {
    A2.count = O.mail.unread, k2.set({ text: v(`ui.market.openMail`) });
  });
  let j2 = [], M2 = null;
  e2.onDispose(() => j2.forEach((e3) => e3()));
  let N2 = { w: e2, r: t2, st: i2, bind: (t3) => {
    let n2 = () => {
      try {
        t3();
      } catch (t4) {
        e2.crash(t4);
      }
    };
    M2 ? je(M2, n2) : j2.push(ie(n2));
  }, drop: (e3) => {
    M2 ? M2.c.once(`destroy`, e3) : j2.push(e3);
  }, toSell: () => {
    i2.tab = `sell`;
  }, sellItem: (e3) => {
    i2.sel = e3.uid, i2.qty = 1, i2.lots = 1, (!d(e3.id, i2.cur) || !at(i2.cur) || Y(i2.cur)) && (i2.cur = `ngoc`), i2.tab = `sell`;
  }, cap: wt, help: vn };
  e2.watch(() => {
    p2.value = i2.tab;
  }), Se(h2, () => i2.tab, (e3, t3) => {
    M2 = e3;
    try {
      _n[t3](N2, e3);
    } finally {
      M2 = null;
    }
  }, { sc: e2.body, fail: (t3) => e2.crash(t3) });
}
export { gn as win };
