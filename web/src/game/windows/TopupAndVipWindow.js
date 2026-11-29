// Thiên Kiếp Lục — src/game/windows/TopupAndVipWindow.js
import { F as localConfirm } from "../ui/window.js";
import { mountTopupRewards } from "../plugins/topupRewards.js";
import { U as e } from "../core/client.js";
import { u as t } from "../core/toastNoticeStore.js";
import { $l as n, As as r, Ia as i, Ls as a, Ts as o, _n as s, _s as c, as as l, bs as u, ll as d, no as f, os as p, vs as m, ys as h, zs as g } from "../data/maps.js";
import { $ as _ } from "../data/contentRef.js";
import { $r as v } from "../data/tinhVuc.js";
import { B as y, G as b, I as x, J as S, Jt as C, K as w, Nt as T, V as E, W as ee, X as D, Y as O, _t as k, bt as A, cn as j, dn as te, fn as ne, gt as re, it as M, ln as ie, nn as ae, q as oe, qt as N } from "../data/liveops.js";
import { i as P, n as se, o as ce, r as le } from "../data/artIndex.js";
import { S as ue, _ as F, d as I, l as de, v as L } from "../core/i18nTranslator.js";
import { i as R, r as z } from "../core/gameSessionStore.js";
import { d as fe } from "../core/windowManagerStore.js";
import { t as B } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as pe } from "../core/indexClient.js";
import { Ar as me, Br as he, Cr as ge, Dr as _e, Er as ve, Fr as ye, Ga as be, Go as xe, Gr as Se, Hr as Ce, Ir as we, Jr as Te, Kr as Ee, Lr as De, Mr as Oe, Nr as ke, Or as Ae, Pr as je, Rr as Me, Tr as Ne, Ur as Pe, Vr as Fe, Wr as Ie, Yo as Le, Yr as Re, jr as ze, kr as Be, o as Ve, qo as V, qr as He, wr as Ue, zr as We } from "../network/net.js";
import { d as Ge, f as Ke, h as qe } from "../hud/PartyAndTargetFramesHud.js";
import { g as Je } from "../ui/copy.js";
import "../core/assets.js";
import { Q as H, a as Ye, dt as Xe, i as U, n as W, ot as Ze, r as G, rt as Qe, tt as K, ut as $e } from "../ui/canvasFlexLayoutNode.js";
import { n as et } from "../ui/parts.js";
import { I as tt } from "../ui/layout.js";
import { F as nt, M as q, S as rt, c as it, m as at } from "../ui/pop.js";
import { a as ot } from "../ui/scroll.js";
import { t as st } from "../ui/portrait.js";
import { O as ct, T as lt, _ as J, c as ut, d as dt, f as ft, g as pt, r as mt, t as Y } from "../ui/canvasButtonsAndInputs.js";
import { Dt as ht, F as gt, Ht as _t, I as vt, Jt as yt, M as bt, Mt as xt, U as St, _ as Ct, _t as wt, at as X, d as Tt, f as Et, h as Dt, it as Ot, k as kt, kt as At, m as jt, ot as Mt, p as Nt, v as Pt, yt as Ft, zt as Z } from "../ui/window.js";
import { et as It, ui as Lt } from "../data/itemsAndEquipmentCatalog.js";
import { a as Rt, i as zt } from "../data/reward.js";
import { t as Bt } from "../ui/plate.v2.js";
import { b as Vt } from "../data/cultivationFormulasCatalog.js";
import { u as Ht } from "../engine/char.js";
import { r as Ut } from "../data/companion.js";
import { r as Wt } from "../core/nav.js";
import { a as Gt, n as Kt, r as qt, s as Jt, t as Yt } from "../ui/claim.js";
import { n as Xt, t as Zt } from "../core/moment.js";
import { a as Qt, d as Q, i as $t, l as en, n as tn, o as nn, r as rn, s as an, u as on } from "../shared/liveops.js";
import { a as sn, i as cn, n as $, o as ln, r as un, t as dn } from "../shared/ctx.js";
import { t as fn } from "../ui/chipPick.js";
import { t as pn } from "../core/evPage.js";
import { n as mn } from "../shared/tabs.v2.js";
function hn(e2, t2) {
  let n2 = e2.r, i2 = L.short, a2 = L.narrow, o2 = !a2 && ce(`art/win-topup`) ? se(`art/win-topup`) : ``, s2 = t2.add(new Nt(n2, {}, { url: o2, focus: [0.5, 0.22], minH: 166, pad: [0, 12, 8, 12], align: o2 ? `center` : `stretch` })), c2 = s2.content.add(new $(n2, { dir: `row`, justify: `center` }, () => {
    c2.lay.w = Math.min(o2 ? 760 : 1 / 0, e2.inner() - (o2 ? 24 : 4));
  })).add(new G(n2, { dir: `row`, align: `center`, gap: i2 ? 8 : a2 ? 10 : 12, pad: i2 ? [2, 2] : o2 ? [0, 6] : [4, 2] })), l2 = (e3, t3, n3 = 500) => o2 ? nt(e3, t3 === K.body || t3 === H.ink600 ? `#ffffff` : H.gold200, 3) : { px: e3, weight: n3, color: t3 }, u2 = i2 ? 34 : a2 ? 44 : 72, d2 = c2.add(new G(n2, { w: u2, h: u2, shrink: 0 })), f2 = d2.add(new Zt(n2, { abs: { x: -0.4 * u2, y: -0.4 * u2 }, w: u2 * 1.8, h: u2 * 1.8 }, { color: H.gold100, stop: 0.68 })), p2 = d2.add(new Et(n2, { abs: { x: 0, y: 0 } }, { size: u2, tone: `gold` }));
  p2.icon.shown = false;
  let m2 = p2.add(new W(n2, {}, { px: i2 ? n2.fs(`md`) : a2 ? n2.fs(`xl`) : X(n2, 32), weight: 900, color: H.gold900 })), h2 = u2 * 1.8 * 0.4, g2 = d2.add(new Xt(n2, { abs: { x: u2 / 2 - h2 * 1.3, y: u2 / 2 - h2 * 1.3 } }, { size: h2, border: 3, color: H.gold300 })), _2 = c2.add(new $(n2, i2 ? { dir: `row`, align: `center`, gap: 10, grow: 1, shrink: 1 } : { dir: `col`, align: `stretch`, gap: 8, grow: +!o2, shrink: 1 }, () => {
    o2 && (_2.lay.w = Math.max(180, Math.min(340, (c2.lay.w ?? 760) * 0.45)), T2.setWrap(_2.lay.w));
  })), v2 = _2.add(new G(n2, { dir: `row`, align: `center`, gap: 8, shrink: +!i2 })), y2 = v2.add(new W(n2, { shrink: 0 }, o2 ? nt(n2.fs(`xl`), `#ffffff`, 5) : { px: n2.fs(i2 ? `lg` : `xl`), weight: 700, color: H.gold700, halo: `#ffffff`, stroke: i2 ? 2 : 3, shadowY: 0 })), b2 = v2.add(new G(n2, { dir: `row` })), x2 = v2.add(new G(n2, { grow: 1 })), S2 = new Y(n2, { shrink: 0 }, { size: L.row, variant: `line`, icon: `present`, text: `` }, () => {
    e2.ui.tab = `vip`, e2.ui.pickVip = Le() + 1;
  }), C2 = o2 ? new gn(n2) : new Ut(n2, { grow: 1, shrink: 1 }, H.gold500), w2 = new et(n2, { h: 8, grow: +!!i2 }, `tv`), T2 = new q(n2, {}, l2(n2.fs(`xs`), K.body), 1.45, 0, F(`ui.topup.vipMax`));
  return i2 ? (_2.add(C2), _2.add(w2), _2.add(S2)) : (_2.add(C2), _2.add(w2), _2.add(T2)), o2 ? (c2.add(new G(n2, { grow: 1 })), c2.add(S2)) : i2 || (a2 ? _2 : v2).add(S2), x2.shown = !i2 && !o2, e2.bind(() => {
    let e3 = V.wallet, t3 = ae(e3.topupVnd), a3 = r[t3 + 1], s3 = r[t3]?.need ?? 0;
    m2.text = String(t3), y2.text = F(`ui.vip.lv`, { n: t3 }), b2.clear(), b2.add(new St(n2, {}, F(`ui.topup.tab.vip`), [...a3 ? [F(`ui.topup.toNextVip`, { amount: We(a3.need - e3.topupVnd), n: t3 + 1 })] : [], F(`ui.topup.paid`, { amount: We(e3.topupVnd) }), F(`ui.topup.vipNote`)], o2 ? 27 : 22)), S2.shown = !!a3, C2.shown = !!a3, w2.shown = !a3, T2.shown = !a3 && !i2, a3 ? (S2.set({ text: F(`ui.topup.nextGift`, { n: t3 + 1 }) }), C2.set((e3.topupVnd - s3) / Math.max(1, a3.need - s3), `${F(`ui.money.phieu`)} ${I(ie(e3.topupVnd))} / ${I(ie(a3.need))}`)) : (w2.value = 1, w2.tick(999));
  }), { node: s2, burst: () => {
    f2.fire(0, 600), g2.fire(80, 900);
  } };
}
var gn = class extends G {
  v = 0;
  rail;
  txt;
  constructor(e2) {
    super(e2, { dir: `row`, align: `center`, gap: 12 }), this.rail = this.add(new rt(e2, { w: 172, h: 16, shrink: 1, minW: 64 }, (e3, t2, n2, r2) => {
      let i2 = 1.5 * t2, a2 = r2 / 2 - i2 / 2, o2 = e3.createLinearGradient(0, 0, 0, r2);
      if (o2.addColorStop(0, `#c9ced8`), o2.addColorStop(1, `#eef0f4`), e3.beginPath(), e3.roundRect(i2 / 2, i2 / 2, n2 - i2, r2 - i2, a2), e3.fillStyle = o2, e3.fill(), this.v > 0) {
        let t3 = e3.createLinearGradient(0, 0, 0, r2);
        t3.addColorStop(0, H.gold200), t3.addColorStop(1, H.gold500), e3.beginPath(), e3.roundRect(i2, i2, Math.max(r2 - 2 * i2, (n2 - 2 * i2) * this.v), r2 - 2 * i2, a2), e3.fillStyle = t3, e3.fill();
      }
      e3.beginPath(), e3.roundRect(i2 / 2, i2 / 2, n2 - i2, r2 - i2, a2), e3.lineWidth = i2, e3.strokeStyle = `#7b8496`, e3.stroke();
    })), this.txt = this.add(new W(e2, { shrink: 0 }, { px: e2.fs(`md`), weight: 800, color: H.ink900, halo: `#ffffff`, stroke: 3, shadowY: 0 })), this.rail.update(`0`);
  }
  set(e2, t2) {
    let n2 = Math.max(0, Math.min(1, e2));
    n2 !== this.v && (this.v = n2, this.rail.update(`${n2}`)), this.txt.text = t2;
  }
}, _n = (e2, t2) => new jt(e2, {}, { url: t2, r: Qe.lg, key: `tile` }), vn = (e2, t2) => new jt(e2, {}, { url: t2, over: bt, key: `fade` });
function yn(e2, t2) {
  e2.measure(), e2.add(new U(e2.root, { abs: { r: -t2 / 2 - 0.5, y: 6 }, w: 1, h: Math.max(0, e2.mh - 12) }, `tp-vrule`, { r: 0, fill: `rgba(110,96,70,0.14)` }));
}
function bn(e2, t2, n2) {
  let r2 = e2.r, i2 = L.narrow, a2 = i2 && !L.short, o2 = (e3) => Mt(r2, e3), s2 = t2.add(new U(r2, { dir: i2 && !a2 ? `col` : `row`, align: i2 && !a2 ? `stretch` : `center`, gap: i2 ? 6 : 12, pad: i2 ? [8, 10] : [10, 16] }, `tp-order`, { r: Qe.lg, fill: [[0, `#fffaf0`], [1, `#fbefd3`]], border: [1.5, `#e8cf94`], drop: [[2, 6, `rgba(120,80,30,0.12)`]] }));
  return () => {
    s2.clear();
    let t3 = V.pay, c2 = n2() - (i2 ? 20 : 32);
    if (t3) {
      let e3 = s2.add(new G(r2, { dir: `row`, align: `center`, gap: 10, grow: 1, shrink: 1 }));
      e3.add(new Z(r2, `kim-phieu`, i2 ? 30 : 40));
      let n3 = e3.add(new G(r2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 })), l2 = c2 - (i2 ? 40 : 50) - (a2 ? Ot(130, r2) : i2 ? 0 : 230);
      n3.add(new q(r2, {}, { px: a2 ? o2(10.5) : r2.fs(`sm`), weight: 800, color: K.title }, 1.35, 0, F(`ui.topup.payOpen`, { order: t3.order, amount: Pe(t3.vnd) }))).setWrap(l2), n3.add(new q(r2, {}, { px: a2 ? o2(9.5) : r2.fs(`xs`), weight: 600, color: K.sub }, 1.35, 0, F(`ui.topup.payNoTab`))).setWrap(l2), s2.add(new Y(r2, { shrink: 0 }, { size: L.ctl, variant: `line`, icon: `exit-door`, text: F(`ui.topup.payReopen`), ...a2 ? { px: o2(10) } : {} }, () => {
        window.open(t3.url, `_blank`, `noopener`);
      }));
    } else if (e2.flow.asked) {
      let e3 = s2.add(new G(r2, { dir: `row`, align: `center`, gap: 10 }));
      e3.add(new Z(r2, `kim-phieu`, i2 ? 26 : 32)), e3.add(new q(r2, { shrink: 1 }, { px: r2.fs(`sm`), weight: 700, color: K.body }, 1.35, 0, F(`ui.topup.creating`))).setWrap(c2 - 44);
    }
    s2.shown = s2.kids.length > 0;
  };
}
var xn = () => V.geoOff.includes(`topup`), Sn = () => F(xn() ? `ui.topup.geoOff` : `ui.topup.payOff`);
function Cn(e2, n2, r2) {
  if (!Ie()) {
    t(r2 ? F(xn() ? `ui.topup.geoOffLack` : `ui.topup.payOffLack`, { n: I(r2) }) : Sn(), `info`);
    return;
  }
  let i2 = Oe(r2), a2 = V.topupCurrency, o2 = L.narrow, s2 = o2 ? 380 : 680;
  ct(e2.w.scene, n2, (t2, n3, c2) => {
    let l2 = lt(e2.w.scene, s2) - 28;
    t2.lay.gap = 10;
    let u2 = t2.add(new G(c2, { dir: `row`, align: `center`, gap: 8, pad: [0, 28, 0, 0] }));
    u2.add(new Z(c2, `kim-phieu`, o2 ? 28 : 40)), u2.add(new W(c2, { grow: 1, shrink: 1 }, { px: c2.fs(`lg`), weight: 800, color: K.title }, F(`ui.topup.phieuBuy`))), u2.add(new W(c2, { shrink: 0 }, { px: o2 ? c2.fs(`sm`) : X(c2, 15), weight: 700, color: K.sub }, `${F(`ui.topup.phieuHave`)} `));
    let d2 = u2.add(new W(c2, { shrink: 0 }, { px: c2.fs(L.short ? `md` : `lg`), weight: 800, color: K.value }));
    if (r2) {
      let e3 = t2.add(new G(c2, { dir: `row`, align: `start`, gap: 6 }));
      e3.add(new U(c2, { w: 18, h: 18, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `kp-bang`, { r: 9, fill: [[0, `#f0525a`], [1, H.rose600]] })).add(new W(c2, {}, { px: c2.fs(`xs`), weight: 900, color: `#ffffff` }, `!`));
      let n4 = I(r2), [i3 = ``, a3 = ``] = F(`ui.topup.phieuShort`, { n: n4 }).split(n4), s3 = { px: o2 ? c2.fs(`sm`) : X(c2, 15), weight: 700, color: K.body }, u3 = e3.add(new Lt(c2, { grow: 1, shrink: 1 }, { gap: 0, rowGap: 2, width: () => l2 - 24, align: `start` }));
      for (let e4 of i3.match(/\S*\s+|\S+$/g) ?? []) u3.add(new Ft(c2, {}, s3, e4));
      u3.add(new W(c2, {}, { ...s3, weight: 800, color: K.down }, n4));
      for (let e4 of a3.match(/\S*\s+|\S+$/g) ?? []) u3.add(new Ft(c2, {}, s3, e4));
    }
    let f2 = Tn(e2, t2, c2, () => l2, i2), p2 = tt(() => {
      if (V.topupCurrency !== a2) {
        it();
        return;
      }
      d2.text = I(V.wallet.phieu ?? 0), f2();
    });
    t2.c.once(`destroy`, p2);
  }, { width: s2, place: `side` });
}
var wn = { r: Qe.lg, fill: [[0, `#fff6d6`], [1, `#ffe9a8`]], drop: [[0, 10, `rgba(255,196,60,0.35)`]] };
function Tn(e2, t2, n2, r2, i2, a2) {
  let o2 = he(), s2 = L.narrow, c2 = Q(), l2 = L.short, u2 = s2 && !l2 ? 2 : V.topupCurrency === `VND` ? 3 : 4, d2 = s2 ? 8 : 14, f2 = t2.add(new Tt(n2, {}, { cols: u2, gap: d2, rowGap: s2 ? 12 : 14, width: r2 })), p2 = [], m2 = l2 ? 50 : s2 ? 72 : c2 ? 88 : 100;
  o2.forEach((t3, r3) => {
    let a3 = f2.add(new U(n2, { dir: `col`, align: `stretch`, gap: l2 ? 2 : 4, pad: 3 }, ``, null)), c3 = a3.add(new dn(n2, { h: m2, dir: `row`, align: `center`, justify: `center` }));
    c3.back(vn(n2, vt(Te(r3, o2.length)))), c3.add(new Z(n2, `kp-${Math.min(r3 + 1, 8)}`, Math.round(m2 * (0.8 + 0.2 * r3 / Math.max(1, o2.length - 1))))), a3.add(new G(n2, { dir: `row`, justify: `center` })).add(new W(n2, {}, { px: n2.fs(s2 ? `xl` : `x2`), weight: 900, color: H.gold800, halo: `#ffffff`, stroke: 3, shadowY: 0 }, I(t3.phieu))), mountTopupRewards(n2, a3, c3, t3), p2.push([t3.id, a3.add(new Y(n2, {}, { size: L.ctl, variant: `gold`, text: `${t3.vnd.toLocaleString()} ${window.__tklSepayReady ? `đ` : `xu`}`, reason: F(`ui.topup.creating`) }, () => window.__tklSepay(t3.id, () => localConfirm(e2.w.scene, ot(a3), { title: `Đổi Kim Phiếu`, icon: `kim-phieu`, glyph: `receive-money`, label: `Xu`, price: t3.vnd, have: V.wallet.xu ?? 0, width: 360, wide: true, confirmLabel: `Xác nhận đổi`, onconfirm: () => {
      it();
      e2.flow.buy(t3);
    } })))), a3]), i2 === t3.id && a3.add(new Ct(n2, { abs: { x: 0, y: 0 } }, `gold`, F(`ui.tp.suggestShort`))), r3 % u2 !== u2 - 1 && yn(a3, d2);
  });
  let h2 = bn(e2, t2, r2);
  return () => {
    let t3 = e2.flow.asked, n3 = V.pay, r3 = t3 || (n3 ? o2.find((e3) => e3.vnd === n3.vnd)?.id : void 0);
    for (let [e3, n4, i3] of p2) {
      let c3 = r3 === e3, l3 = !!t3 && !c3 || !!a2;
      i3.setSkin(c3 ? `kp-sel` : ``, c3 ? wn : null), n4.set({ disabled: l3, busy: c3, variant: `gold`, ink: H.navy900, reason: a2 ?? (t3 ? F(`ui.kit.loadLate`) : void 0), text: `${o2.find((t4) => t4.id === e3).vnd.toLocaleString()} ${window.__tklSepayReady ? `đ` : `xu`}` }), n4.label.style(l3 || c3 ? { halo: void 0, stroke: void 0 } : { halo: `#0f6a3e`, stroke: s2 ? 2 : 3, shadowY: 0 });
    }
    V.pay, h2();
  };
}
var En = { key: () => `${V.topupCurrency}|${Ie()}|${xn()}`, build(e2, t2) {
  let n2 = Ie() ? void 0 : Sn();
  n2 && t2.add(kt(e2.r, e2.inner(), n2, K.warn)), e2.bind(Tn(e2, t2, e2.r, () => e2.inner(), void 0, n2)), t2.add(kt(e2.r, e2.inner(), F(`ui.topup.phieuRule`), K.body));
} };
function Dn(e2, t2, n2) {
  let r2 = e2.r, i2 = t2.add(new Y(r2, { grow: 1 }, { size: L.ctl, variant: `gold`, icon: `kim-phieu`, text: F(`ui.topup.phieuN`, { n: I(a(n2)) }) }, () => {
    let t3 = ot(i2), r3 = e2.flow.shortFor(n2);
    if (r3) return Cn(e2, t3, r3);
    let o2 = De(n2), s2 = gt(e2.w.scene, t3, { title: n2.cardDays || n2.life || n2.items ? B.liveops(n2.id, n2.name) : F(`ui.topup.ngoc`, { n: I(n2.ngoc) }), glyph: `kim-phieu`, label: F(`ui.money.phieu`), price: a(n2), cur: `phieu`, have: V.wallet.phieu ?? 0, confirmLabel: F(`ui.topup.packBuy`), body: (e3, t4, r4, i3) => e3.add(kt(t4, i3, n2.items ? F(`ui.topup.itemPackGet`, { n: n2.items[0].qty, item: B.item(n2.items[0].id) }) : n2.life ? F(`ui.topup.lifeLine`, { n: I(n2.ngoc), k: 50 }) : n2.cardDays ? F(`ui.topup.cardLine`, { n: I(n2.ngoc), k: 100, days: n2.cardDays }) : F(`ui.topup.packGet`, { n: I(o2.ngoc) }), K.sub)), onconfirm: () => {
      at() === s2 && it(), e2.flow.confirmPack(n2);
    } });
  }));
  e2.bind(() => {
    i2.set({ busy: e2.flow.pack.at(n2.id) });
  });
}
function On(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = e2.r, c2 = Q(), l2 = L.short, u2 = !!(n2.cardDays || n2.life), d2 = [], f2 = t2.add(new $(s2, { dir: `col`, align: `stretch`, gap: 4 }, (e3) => {
    for (let t3 of d2) t3.setWrap(e3);
  })), p2 = (e3) => f2.add(new G(s2, { dir: `row`, justify: `center` })).add(e3), m2 = De(n2), h2 = l2 ? u2 ? 72 : 60 : c2 ? 92 : 120, g2 = f2.add(new dn(s2, { h: h2, dir: `row`, align: `center`, justify: `center`, gap: l2 ? 10 : 0 }));
  g2.back(_n(s2, vt(u2 ? 1 : Te(r2, Ce().length))));
  let _2 = l2 ? u2 ? 60 : 54 : c2 ? 72 : 96;
  if (g2.add(new Z(s2, u2 ? n2.life ? `life-card` : `jade-card` : `topup-${Math.min(r2 + 1, 6)}`, u2 ? Math.min(84, _2) : _2)), u2) {
    if (d2.push(f2.add(new q(s2, {}, { px: s2.fs(`lg`), weight: 700, color: K.title, align: `center` }, 1.25, 0, B.liveops(n2.id, n2.name)))), !n2.life) {
      let e4 = p2(new G(s2, { dir: `row`, align: `center`, gap: 4, shrink: 1 }));
      e4.add(new Z(s2, `ngoc-khoa`, 20)), e4.add(new Ft(s2, {}, { px: s2.fs(`sm`), weight: 800, color: K.value, align: `center` }, F(`ui.topup.cardTotal`, { n: I(ze(n2)), days: n2.cardDays ?? 0 })));
    }
    let e3 = n2.life ? F(`ui.topup.lifeLine`, { n: I(n2.ngoc), k: 50 }) : F(`ui.topup.cardLine`, { n: I(n2.ngoc), k: 100, days: n2.cardDays ?? 0 });
    d2.push(f2.add(new q(s2, { minH: 2.6 * s2.fs(`xs`) / s2.k }, { px: s2.fs(`xs`), weight: 700, color: K.sub, align: `center` }, 1.45, 0, e3)));
  } else {
    let e3 = l2 ? g2.add(new G(s2, { dir: `row`, align: `center`, gap: 4 })) : p2(new G(s2, { dir: `row`, align: `center`, gap: 4 }));
    e3.add(new Z(s2, `tien-ngoc`, 22)), e3.add(new W(s2, {}, { px: s2.fs(c2 ? `xl` : `x2`), weight: 900, color: H.pink600, halo: `#ffffff`, stroke: 3, shadowY: 0 }, I(m2.ngoc)));
    let t3 = m2.first ? `+ ${F(`ui.topup.bonusKhoa`, { n: I(m2.khoa) })}` : n2.bonus ? `${I(n2.ngoc)} + ${F(`ui.topup.bonus`, { n: I(m2.ngoc - n2.ngoc) })}` : F(`ui.topup.ngoc`, { n: I(n2.ngoc) });
    d2.push(f2.add(new q(s2, { minH: (l2 || !c2 ? 1.45 : 2.6) * s2.fs(`xs`) / s2.k }, { px: s2.fs(`xs`), weight: 700, color: m2.first ? K.value : K.sub, align: `center` }, 1.45, 0, t3)));
  }
  return f2.add(new G(s2, { grow: 1 })), n2.life && o2 ? p2(new J(s2, {}, { text: F(`ui.topup.lifeOwned`), tone: `success`, icon: `check-mark` })) : Dn(e2, f2.add(new G(s2, { dir: `row`, pad: [4, 0, 0, 0] })), n2), i2 === n2.id ? f2.add(new Ct(s2, { abs: { x: 6, y: 6 } }, `gold`, F(`ui.topup.bestValue`))) : !u2 && n2.id === He() && f2.add(new Ct(s2, { abs: { x: 6, y: 6 } }, `rose`, F(`ui.topup.popular`))), !u2 && m2.first && f2.add(new Ct(s2, { abs: { r: 6, y: 6 } }, `rose`, F(`ui.topup.x2First`))), n2.cardDays && a2 && f2.add(new J(s2, { abs: { r: 0, y: 0 } }, { text: F(`ui.topup.daysLeft`, { n: a2 }), tone: `success`, icon: `hourglass` })), f2;
}
var kn = { key: (e2) => {
  let t2 = V.wallet;
  return [V.topupCurrency, JSON.stringify(t2.firstPkgs ?? null), t2.topupN, l.map((t3, n2) => e2.can({ k: `first`, i: n2 })).join(``), y(R() ?? {}), M(t2), qt(e2.sec()), Be(), Ie(), xn()].join(`|`);
}, build(e2, t2) {
  let n2 = e2.r, r2 = L.narrow, i2 = L.short, a2 = Q(), o2 = V.wallet, s2 = i2, c2 = !a2, u2 = c2 ? X(n2, 17) : n2.fs(`sm`), d2 = c2 ? X(n2, 15) : n2.fs(`xs`), f2 = t2.add(new G(n2, { dir: `col`, align: `stretch`, gap: 6 })), p2 = () => f2.add(new U(n2, { h: 1 }, `tp-rule`, { r: 0, fill: `rgba(110,96,70,0.16)` })), m2 = f2.add(new G(n2, { dir: `row`, align: `center`, gap: 8, pad: [0, 2] }));
  m2.add(new Z(n2, `kim-phieu`, c2 ? 38 : r2 ? 24 : 30));
  let h2 = m2.add(new G(n2, { dir: `col`, align: `start`, grow: 1, shrink: 1 }));
  if (h2.add(new W(n2, {}, { px: u2, weight: 800, color: K.title }, F(`ui.topup.phieuTitle`))), !s2) {
    let t3 = h2.add(new $(n2, { dir: `col`, align: `stretch` }, () => t3.setWrap(Math.max(80, e2.inner() - (c2 ? 38 : 24) - 8 - 40 - 8)))).add(new q(n2, {}, { px: d2, weight: 500, color: K.body }, 1.35, 0, Ie() ? F(`ui.topup.phieuHow`) : Sn()));
  }
  m2.add(new St(n2, {}, F(`ui.topup.phieuTitle`), [[`kim-phieu`, F(`ui.topup.phieuRule`)], ...s2 ? [Ie() ? F(`ui.topup.phieuHow`) : Sn()] : []], c2 ? 27 : 24)), s2 && xn() && t2.add(kt(n2, e2.inner(), Sn(), K.warn)), e2.w.scene.data.set(`topup`, { kp: (t3 = 0) => Cn(e2, ot(m2), t3) });
  let g2 = bn(e2, t2, () => e2.inner());
  if (e2.bind(() => {
    V.pay, e2.flow.asked, g2();
  }), !y(R() ?? {}) && s2) {
    let t3 = () => fe(`soDuyen`, true), r3 = { size: L.row, icon: `hop-tien-binh`, text: F(`ui.topup.firstTitle`) };
    l.some((t4, n3) => e2.can({ k: `first`, i: n3 })) ? m2.add(new mt(n2, {}, r3, t3)) : m2.add(new Y(n2, {}, { ...r3, variant: `line` }, t3));
  } else if (!y(R() ?? {})) {
    let t3 = l.some((t4, n3) => e2.can({ k: `first`, i: n3 }));
    p2();
    let i3 = f2.add(new G(n2, { dir: `row`, align: `center`, gap: 8, pad: [0, 2] })), a3 = c2 ? 41 : r2 ? 24 : 30;
    i3.add(new Z(n2, `hop-tien-binh`, a3));
    let o3 = i3.add(new $(n2, { dir: `col`, align: `start`, grow: 1, shrink: 1 }, () => {
      h3.setWrap(Math.max(80, e2.inner() - 4 - a3 - 8 - g3.mw - 8));
    }));
    o3.add(new W(n2, {}, { px: u2, weight: 800, color: K.title }, F(`ui.topup.firstTitle`)));
    let s3 = R() ?? {}, m3 = l.filter((e3, t4) => E(s3, t4)).length, h3 = o3.add(new q(n2, {}, { px: d2, weight: 500, color: K.body }, 1.45, 0, F(`ui.topup.firstNote`, { n: m3, max: l.length }))), g3 = i3.add(new G(n2, { dir: `row`, align: `center` })), _3 = {};
    t3 ? g3.add(new mt(n2, {}, { size: L.row, ..._3, text: F(`ui.soDuyen.view`) }, () => fe(`soDuyen`, true))) : g3.add(new Y(n2, {}, { size: L.row, variant: `line`, ..._3, text: F(`ui.soDuyen.view`) }, () => fe(`soDuyen`, true))), g3.measure();
  }
  p2();
  let _2 = Be(), v2 = qt(e2.sec()), b2 = M(o2), x2 = t2.add(new Tt(n2, {}, { cols: a2 ? 2 : 3, gap: a2 ? 10 : 16, rowGap: a2 ? 12 : 16, width: () => e2.inner() })), S2 = a2 ? 2 : 3, C2 = Ce().length;
  [...Ce(), ...ge].forEach((t3, n3) => {
    let r3 = On(e2, x2, t3, n3 < C2 ? n3 : n3 - C2, _2, v2, b2);
    n3 % S2 !== S2 - 1 && yn(r3, a2 ? 10 : 16);
  });
} };
function An(e2, t2, n2, r2 = false) {
  let i2 = Q(), a2 = new dn(e2, { w: i2 ? 64 : 80, h: i2 ? 60 : 72, dir: `row`, align: `center`, justify: `center`, shrink: 0 });
  a2.back(new rt(e2, {}, (e3, t3, n3, r3) => {
    e3.beginPath(), e3.roundRect(0, 0, n3, r3, Qe.md * t3), e3.clip();
    let i3 = e3.createRadialGradient(n3 / 2, r3 / 2, 0, n3 / 2, r3 / 2, Math.hypot(n3, r3) / 2);
    i3.addColorStop(0, `#ffffff`), i3.addColorStop(0.72, $e(H.gold200, 0.7)), i3.addColorStop(1, $e(H.gold200, 0.7)), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  }));
  let o2 = a2.add(new Z(e2, t2, i2 ? Math.min(n2, 52) : n2));
  return r2 && o2.c.setAlpha(0.7), a2;
}
var jn = { key: (e2) => {
  let t2 = V.wallet, n2 = e2.sec();
  return [k(t2, n2), A(t2, n2), JSON.stringify(te(t2, n2)), z.welfare?.payDay, JSON.stringify(z.welfare?.payWeek ?? null), i(n2), e2.can({ k: `payDay` }), u.map((t3, n3) => e2.can({ k: `payWeek`, i: n3 })).join(``)].join(`|`);
}, build(e2, t2) {
  let n2 = e2.r, r2 = Q(), a2 = L.narrow, o2 = V.wallet, s2 = e2.sec(), l2 = k(o2, s2), d2 = z.welfare?.payDay === i(s2), f2 = t2.add(new U(n2, { dir: `col`, align: `stretch`, gap: 8, pad: r2 ? [8, 10] : [10, 14] }, `tp-today`, { r: 12, fill: `#ffffff`, border: [1, `#ece2c8`], drop: [[1, 0, Xe(0.06)], [2, 6, Xe(0.08)]] })), p2 = f2.add(new G(n2, { dir: `row`, align: `center`, gap: 14 }));
  p2.add(An(n2, d2 ? `open-treasure-chest` : `red-envelope`, 56));
  let h2 = p2.add(new G(n2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 }));
  h2.add(new W(n2, { shrink: 1 }, { px: r2 ? n2.fs(`lg`) : X(n2, 18), weight: 800, color: K.title }, F(`ui.topup.dailyTitle`)));
  let _2 = h2.add(new G(n2, { dir: `col`, align: `stretch` })).add(new q(n2, {}, { px: n2.fs(`xs`), weight: 500, color: K.body }, 1.35, 0, F(`ui.topup.dailySub`, { n: I(j(c)) }))), v2 = h2.add(new et(n2, { h: r2 ? 14 : 16 }, `tv`, true));
  v2.segments = 0, v2.value = Math.min(l2, c) / c, v2.label.text = `${I(j(Math.min(l2, c)))} / ${I(j(c))}`;
  let y2 = new zt(n2, {}, g(i()), a2 ? 34 : 40);
  Rt(y2.cells);
  let b2 = new G(n2, { dir: `col`, align: `stretch`, minW: 120 });
  d2 ? b2.add(new G(n2, { dir: `row`, justify: `center` })).add(new Dt(n2, {}, F(`ui.welfare.got`))) : l2 >= 2e4 ? b2.add(new mt(n2, {}, { size: L.ctl, variant: `gold`, text: F(`ui.welfare.claim`), ...un(e2, { k: `payDay` }) }, () => {
    e2.claim({ k: `payDay` });
  })) : b2.add(new Y(n2, {}, { size: L.ctl, variant: `gold`, icon: `tien-ngoc`, text: F(`ui.topup.dailyGo`) }, () => {
    e2.ui.tab = `packs`;
  })), r2 ? (f2.add(y2), f2.add(b2)) : (p2.add(y2), p2.add(b2)), y2.measure(), b2.measure(), _2.setWrap(Math.max(120, e2.inner() - 28 - 80 - 14 - (r2 ? 0 : y2.mw + b2.mw + 28)));
  let x2 = A(o2, s2), S2 = z.welfare?.payWeek?.wk === ne(s2) ? z.welfare.payWeek.got : 0, C2 = t2.add(new ft(n2, {}, { label: F(`ui.topup.weekTitle`), icon: `locked-chest`, tone: H.gold600, aside: true }));
  C2.aside.add(new J(n2, {}, { text: F(`ui.topup.weekSub`, { n: x2 }), tone: `accent` })), C2.aside.add(new St(n2, {}, F(`ui.topup.weekTitle`), [F(`ui.topup.weekRule`, { n: I(j(c)) })], r2 ? 22 : 24));
  let w2 = C2.rows.add(new G(n2, { dir: `col`, align: `stretch`, gap: 8, pad: [8, 10, 10, 10] })), T2 = te(o2, s2), E2 = Math.round((Date.parse(i(s2)) - Date.parse(ne(s2))) / 864e5), ee2 = [1, 2, 3, 4, 5, 6, 0].map((e3) => F(`ui.weekday.${e3}`)), D2 = L.short ? 30 : 32, O2 = r2 || L.dev === `tablet`;
  w2.add(new pn(n2, ee2.map((e3, t3) => ({ fill: (r3, i2) => {
    let a3 = T2[t3] >= c, o3 = t3 === E2, s3 = t3 < E2 && !a3;
    if (r3.add(new W(n2, {}, { px: n2.fs(`sm`), weight: 800, color: o3 ? H.gold800 : K.title }, o3 ? F(`ui.topup.today`) : e3)), Rt(r3.add(new an(n2, { justify: `center` }, m[(t3 + 1) % 7], D2, () => O2 ? Math.min(i2, D2 + 2) : i2)).cells, 1.5), a3 || s3) r3.add(Mn(n2, a3));
    else if (o3) {
      let e4 = r3.add(new G(n2, { dir: `row`, align: `center`, justify: `center`, gap: 3 })), i3 = { px: n2.fs(`xs`), weight: 600 };
      e4.add(new W(n2, {}, { ...i3, weight: 800, color: Ze(T2[t3], c, false) }, I(j(Math.min(T2[t3], c))))), e4.add(new W(n2, {}, { ...i3, color: K.sub }, `/ ${I(j(c))}`));
    } else r3.add(new W(n2, {}, { px: n2.fs(`xs`), weight: 600, color: K.off }, F(`ui.welfare.notYet`)));
    s3 && r3.c.setAlpha(0.55);
  } })), r2 ? Math.max(240, e2.inner() - 34) : Math.min(e2.inner() - 34, 676), L.short ? void 0 : r2 ? [1.45, 1] : [1.2, 1])), w2.add(new nn(n2, {}, { value: x2, rail: `thick`, ...cn(e2, (e3) => ({ k: `payWeek`, i: e3 })), items: u.map((t3, n3) => ({ at: t3.days, label: F(`ui.topup.daysN`, { n: t3.days }), reward: t3.reward, ready: e2.can({ k: `payWeek`, i: n3 }), got: !!Yt(S2, n3) })) }));
  let re2 = e2.w.bodyMax(t2);
  t2.measure();
  let M2 = re2 - t2.mh - (t2.lay.gap ?? 0);
  if (!L.narrow && M2 >= 240) {
    let n3 = u.findIndex((e3, t3) => !Yt(S2, t3)), r3 = u[n3];
    r3 ? mn(e2, t2, { glyph: `locked-chest`, head: `${F(`ui.goal.nextTiers`)} · ${F(`ui.topup.daysN`, { n: r3.days })}`, reward: r3.reward, big: x2 >= r3.days ? F(`ui.goal.ready`) : F(`ui.goal.more`, { n: F(`ui.topup.daysN`, { n: r3.days - x2 }) }), small: x2 < r3.days }) : mn(e2, t2, { glyph: `open-treasure-chest`, head: ``, big: F(`ui.welfare.got`), small: true }), t2.lay.minH = re2;
  }
} };
function Mn(e2, t2) {
  let n2 = new U(e2, { w: 22, h: 22, dir: `row`, align: `center`, justify: `center` }, t2 ? `wd-ok` : `wd-c`, t2 ? { r: Qe.pill, fill: [[0, H.jade400], [1, H.jade700]] } : { r: Qe.pill, fill: H.sky100 });
  return t2 ? n2.add(new Z(e2, `check-mark`, 13)) : n2.add(new Z(e2, `cross-mark`, 10)), n2;
}
var Nn = (e2) => de(`content.shop.${e2}.name`, f[e2].name), Pn = { pet: (e2) => F(`ui.topup.fundNeed.pet`, { n: I(e2) }), sword: (e2) => F(`ui.topup.fundNeed.sword`, { n: e2 }), km: (e2) => F(`ui.topup.fundNeed.km`, { n: e2 }), lt: (e2) => F(`ui.topup.fundNeed.lt`, { n: e2 }), nt: (e2) => F(`ui.topup.fundNeed.nt`, { n: e2 }), dv: (e2) => F(`ui.topup.fundNeed.dv`, { n: e2 }), dvHi: (e2) => F(`ui.topup.fundNeed.dv`, { n: e2 }), lk: (e2) => F(`ui.topup.fundNeed.lk`, { n: e2 }), lkt: (e2) => F(`ui.topup.fundNeed.lkt`, { n: e2 }), ttSao: (e2) => F(`ui.topup.fundNeed.ttSao`, { n: e2 }), ttLuc: (e2) => F(`ui.topup.fundNeed.ttLuc`, { n: e2 }), dqVi: (e2) => F(`ui.dq.viN`, { n: e2 }), ml: (e2) => F(`ui.topup.fundNeed.ml`, { n: e2 }) }, Fn = (e2, t2) => e2.pending().some((e3) => e3.k === `fund` && e3.ev === t2), In = (e2) => {
  let t2 = D(v(z));
  return t2.includes(e2.ui.fundSel) ? e2.ui.fundSel : t2.find((t3) => Fn(e2, t3)) ?? t2[0];
}, Ln = { key: (e2) => {
  let t2 = In(e2), n2 = R();
  return [t2, D(v(z)).join(), Object.keys(p).map((e3) => `${+oe(z, e3)}${ee(z, e3)}`).join(), n2 ? b(n2, t2) : 0, e2.pending().filter((e3) => e3.k === `fund`).map((e3) => `${e3.ev}:${e3.i}`).join()].join(`|`);
}, build(e2, t2) {
  let n2 = e2.r, r2 = Q(), i2 = In(e2), a2 = p[i2], o2 = f[i2], c2 = D(v(z)), l2 = oe(z, i2), u2 = ee(z, i2), d2 = R(), m2 = d2 ? b(d2, i2) : 0, h2 = O(i2), g2 = Nn(i2), { pane: _2, paneW: y2 } = sn(e2, t2, `fund`, i2, (t3) => new Wt(n2, {}, { items: c2.map((e3) => [e3, Nn(e3), f[e3].icon]), value: i2, row: t3, fill: !t3, dot: (t4) => Fn(e2, t4) }, (t4) => {
    e2.ui.fundSel = t4;
  })), x2 = (t3) => {
    let n3 = ot(t3), r3 = Math.max(0, o2.price - (V.wallet.phieu ?? 0));
    if (r3) return Cn(e2, n3, r3);
    let a3 = gt(e2.w.scene, n3, { title: g2, icon: o2.icon, glyph: `kim-phieu`, label: F(`ui.money.phieu`), price: o2.price, cur: `phieu`, have: V.wallet.phieu ?? 0, confirmLabel: F(`ui.topup.fundBuy`), body: (e3, t4, n4, r4) => e3.add(kt(t4, r4, F(`ui.topup.fundNote`), K.sub)), onconfirm: () => {
      me(i2, () => oe(z, i2)), at() === a3 && it();
    } });
  }, T2 = r2 ? 42 : 56, E2 = r2, k2 = _2.add(new G(n2, { dir: `col`, align: `stretch`, pad: [0, 2] })).add(new $(n2, { dir: `row`, align: `center`, gap: 12 }, () => {
    M2.measure(), E2 = r2 || y2() - 4 - T2 - 12 - M2.mw - 12 < 140, k2.lay.dir = E2 ? `col` : `row`, k2.lay.align = E2 ? `stretch` : `center`, k2.lay.gap = E2 ? 6 : 12, A2.lay.grow = +!E2, M2.lay.justify = E2 ? `between` : `start`;
  })), A2 = k2.add(new G(n2, { dir: `row`, align: `center`, gap: E2 ? 8 : 12, grow: 1, shrink: 1 }));
  A2.add(new Z(n2, o2.icon, T2));
  let j2 = A2.add(new $(n2, { dir: `col`, align: `stretch`, gap: 3, grow: 1, shrink: 1 }, () => {
    let e3 = y2() - 4 - T2 - 12 - (E2 ? 0 : M2.mw + 12);
    ne2.setWrap(Math.max(40, e3 - 32)), re2.setWrap(Math.max(40, e3));
  })), te2 = j2.add(new G(n2, { dir: `row`, align: `center`, gap: 8 })), ne2 = te2.add(new q(n2, { shrink: 1 }, { px: r2 ? n2.fs(`lg`) : X(n2, 18), weight: 800, color: K.title }, 1.25, 0, g2));
  te2.add(new St(n2, {}, g2, [F(`ui.topup.fundNote`)], r2 ? 22 : 24));
  let re2 = j2.add(new q(n2, {}, { px: n2.fs(`xs`), weight: 500, color: K.body }, 1.45, 0, F(`ui.topup.fundWorth`, { n: I(h2) }))), M2 = k2.add(new G(n2, { dir: `row`, align: `center`, gap: 12 }));
  M2.add(new W(n2, {}, { px: n2.fs(`x2`), weight: 900, color: H.rose700, halo: `#ffffff`, stroke: 3, shadowY: 0 }, F(`ui.topup.fundReturn`, { x: I(Math.floor(h2 / S(o2.price))) })));
  let ie2 = M2.add(new G(n2, { dir: `row`, align: `center` }));
  if (l2) ie2.add(new J(n2, {}, { text: F(`ui.topup.fundOwned`), tone: `success`, icon: `check-mark` }));
  else {
    let e3 = ie2.add(new Y(n2, {}, { size: L.ctl, variant: `gold`, text: F(`ui.topup.fundBuy`) }, () => {
      je.on || x2(e3);
    }));
    At(e3, () => {
      e3.set({ busy: je.on });
    }), e3.add(new _t(n2, {}, { amount: o2.price, cur: `phieu`, glyph: `kim-phieu`, label: F(`ui.money.phieu`), size: `md`, ink: H.ink900 }));
  }
  let ae2 = l2 ? [] : a2.tiers.filter((e3) => m2 >= e3.need);
  if (ae2.length) {
    let e3 = _2.add(new U(n2, { dir: `row`, align: `center`, gap: 10, pad: r2 ? [6, 10] : [8, 14] }, `fund-past`, { r: 10, fill: [[0, `#fdf4dc`], [1, `#faecc8`]] }));
    e3.add(new W(n2, { shrink: 1 }, { px: r2 ? n2.fs(`sm`) : X(n2, 16), weight: 800, color: K.value }, F(`ui.topup.fundNow`, { n: ae2.length }))), Rt(e3.add(new zt(n2, {}, C(ae2.map((e4) => e4.reward)), r2 ? 34 : 42)).cells);
  }
  let N2 = (e3) => a2.metric === `level` ? B.realm(s(e3).realm) : Pn[a2.metric](e3);
  _2.add(new Qt(n2, {}, { selRim: true, have: m2, width: y2, more: true, keep: on(e2.goals, `fund:${i2}`), left: (e3) => e3 <= 0 ? F(`ui.topup.fundBuyGet`) : F(`ui.goal.reach`, { realm: N2(m2 + e3) }), ...cn(e2, (e3) => ({ k: `fund`, ev: i2, i: e3 })), tiers: a2.tiers.map((t3, n3) => ({ need: t3.need, label: N2(t3.need), short: N2(t3.need), reward: t3.reward, hero: !!t3.reward.items?.length, got: !!Yt(u2, n3), ready: e2.can({ k: `fund`, ev: i2, i: n3 }) })) }));
  let P2 = Object.keys(p).find((e3) => !c2.includes(e3));
  if (P2) {
    let e3 = _2.add(new $(n2, { dir: `col`, align: `stretch` }, () => e3.setWrap(Math.max(80, y2())))).add(new q(n2, {}, { px: n2.fs(`xs`), weight: 500, color: K.off }, 1.45, 0, F(`ui.topup.fundNext`, { name: Nn(P2), realm: B.level(w(P2)) })));
  }
} }, Rn = (e2) => e2.ui.pickVip || ke(e2.pending(), e2.vip()), zn = (e2) => !!Yt(z.welfare?.vipGift, e2), Bn = (e2) => {
  let t2 = Rn(e2);
  return zn(t2) ? `` : `${t2}|${e2.vip() >= t2}`;
};
function Vn(e2, t2, n2 = Rn(e2)) {
  let r2 = e2.r, i2 = zn(n2);
  if (!i2 && e2.vip() < n2) {
    t2.add(new Y(r2, {}, { size: L.ctl, variant: `gold`, icon: `tien-ngoc`, text: F(`ui.topup.dailyGo`) }, () => {
      e2.ui.tab = `packs`;
    }));
    return;
  }
  let a2 = { k: `vipGift`, i: n2 };
  t2.add(new mt(r2, {}, { size: L.ctl, variant: `gold`, text: F(i2 ? `ui.welfare.got` : `ui.welfare.claimGift`), ...un(e2, a2) }, () => {
    e2.claim(a2);
  }));
}
function Hn(e2, t2, n2) {
  let r2 = e2.r, i2 = L.narrow;
  if (n2.slot === `bg`) {
    t2.add(new tn(r2, {}, { kind: `card`, tier: n2.tier, src: ce(`bg/${n2.id}`) ? P(`bg/${n2.id}`) : `` }));
    return;
  }
  let a2 = t2.add(new G(r2, { dir: `row`, justify: `center` })).add(new tn(r2, {}, { kind: n2.slot === `frame` || n2.slot === `back` || n2.slot === `spirit` ? `thick` : `fit`, tier: n2.tier }));
  if (n2.slot === `frame`) {
    let e3 = i2 ? 40 : 48, t3 = a2.inner.add(new G(r2, { w: e3, h: e3 }));
    t3.add(new st(r2, { abs: { x: 0, y: 0 } }, { name: z.name, sect: z.sect, gender: z.appearance?.gender, realm: z.realm ?? 0, size: e3, noFrame: true })), ce(`frame/${n2.id}`) && t3.add(new Ye(r2, { abs: { x: -0.45 * e3, y: -0.45 * e3 }, w: e3 * 1.9, h: e3 * 1.9 }).src(`ui:frame/${n2.id}`, se(`frame/${n2.id}`)));
  } else if (n2.slot === `back` || n2.slot === `spirit`) {
    let e3 = i2 ? 64 : 74;
    a2.inner.add(new Ye(r2, { w: e3 * 0.78, h: e3 * 0.78 }).src(`ui:${n2.slot}/${n2.id}`, se(`${n2.slot}/${n2.id}`)));
  } else a2.inner.add(new yt(r2, {}, { sect: z.sect, gender: z.appearance?.gender, realm: z.realm ?? 0, layer: z.layer ?? 1, outfit: n2.id }, i2 ? 58 : 66, 0, void 0, void 0, true));
}
function Un(e2, t2, n2) {
  let r2 = e2.r, i2 = !Q(), a2 = [];
  t2.fresh && a2.push([`${F(`ui.topup.perkNew`)}${t2.sub ? ` · ` : ``}`, { fs: i2 ? `sm` : `xs`, w: 800, c: H.gold700 }]), t2.sub && a2.push([t2.sub, { fs: i2 ? `sm` : `xs`, c: K.sub }]);
  let o2 = i2 && (t2.value ?? ``).length > 5, s2 = a2.length ? Vt(r2, a2) : void 0;
  if (o2) {
    let e3 = new G(r2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 });
    e3.add(new W(r2, {}, { px: X(r2, 17), weight: 800, color: K.title }, t2.value)), s2 && e3.add(s2), s2 = e3;
  }
  let c2 = new wt(r2, {}, { icon: t2.icon, iconSize: i2 ? 40 : 28, title: t2.title, value: o2 ? void 0 : t2.value, chevron: !!t2.go, wrap: true, ...s2 ? { subNode: s2 } : {} }, t2.go);
  return i2 ? (c2.ti.style({ px: X(r2, 17), weight: 700 }), c2.value.style({ px: X(r2, (t2.value ?? ``).length <= 3 ? 24 : 17), weight: 800 })) : L.short || (c2.ti.style({ px: Mt(r2, 13), weight: 700 }), c2.value.style({ px: Mt(r2, 15), weight: 800 })), t2.key === `mark` && c2.trail.add(new en(r2, {}, n2)), c2;
}
function Wn(e2, t2) {
  let n2 = d[t2];
  if (!n2) return;
  let r2 = e2.scene;
  ct(r2, ot(e2), (e3, i2, a2) => {
    let o2 = lt(r2, 320) - 28, s2 = L.narrow ? 214 : 244, c2 = Math.round((s2 - 12 - 66) / 1.18), l2 = e3.add(new G(a2, { w: o2, h: s2 }));
    l2.add(new Ht(a2, { abs: { x: 0, y: 0 }, w: o2, h: s2 }, le(Ge(`bg`), z.sect))).card = { r: Qe.md, f: 4 }, l2.add(new yt(a2, { abs: { x: (o2 - c2 * 0.95) / 2, y: s2 - 12 - c2 * 1.12 } }, { ...Ke(), title: t2 }, c2, 0, void 0, { mine: true, titleK: 1.6, frame: () => [l2, 0, 0, o2, s2] }));
    let u2 = e3.add(new G(a2, { dir: `row`, align: `center`, gap: 8, pad: [4, 0, 0, 0] }));
    u2.add(new Ft(a2, { grow: 1, shrink: 1, w: 0 }, { px: a2.fs(`lg`), weight: 800, color: K.title }, B.title(t2), 1.2)), u2.add(new J(a2, { shrink: 0 }, { text: F(`ui.title.tier${n2.tier}`), color: It[n2.tier] })), e3.add(new Ft(a2, {}, { px: a2.fs(`xs`), weight: 500, color: K.body }, B.titleDesc(t2), 1.3)), n2.mods && e3.add(new Ft(a2, {}, { px: a2.fs(`xs`), weight: 700, color: K.up }, Je(n2.mods).join(` · `), 1.3));
  }, { width: 320 });
}
var Gn = (e2, t2, n2) => new rt(e2, { w: t2, h: n2 }, (e3, t3, n3, r2) => {
  let i2 = n3 / 2, a2 = n3 / 2 - 1.5 * t3, o2 = r2 * 0.3, s2 = o2 + t3, c2 = r2 - o2 - t3, l2 = e3.createLinearGradient(0, 0, n3, 0);
  l2.addColorStop(0, `#c4861f`), l2.addColorStop(0.5, `#f4c75c`), l2.addColorStop(1, `#c4861f`), e3.fillStyle = l2, e3.strokeStyle = `#9a6814`, e3.lineWidth = 1.5 * t3, e3.beginPath(), e3.ellipse(i2, c2, a2, o2, 0, 0, Math.PI), e3.lineTo(i2 - a2, s2), e3.lineTo(i2 + a2, s2), e3.closePath(), e3.fill(), e3.stroke();
  let u2 = e3.createLinearGradient(0, s2 - o2, 0, s2 + o2);
  u2.addColorStop(0, `#fff8dc`), u2.addColorStop(1, `#f1cb6a`), e3.fillStyle = u2, e3.beginPath(), e3.ellipse(i2, s2, a2, o2, 0, 0, Math.PI * 2), e3.fill(), e3.stroke(), e3.strokeStyle = `rgba(176,122,28,0.5)`, e3.beginPath(), e3.ellipse(i2, s2, a2 * 0.74, o2 * 0.68, 0, 0, Math.PI * 2), e3.stroke();
}), Kn = { key: (e2) => [Rn(e2), e2.vip(), V.wallet.topupVnd, z.welfare?.vipGift ?? 0, e2.ui.showKept, r.map((t2, n2) => e2.can({ k: `vipGift`, i: n2 })).join(``)].join(`|`), build(e2, t2) {
  let i2 = e2.r, a2 = Q(), o2 = L.narrow, s2 = Rn(e2), c2 = r[s2], l2 = e2.vip(), u2 = V.wallet, d2 = zn(s2), f2 = L.dev === `phone` && !d2, { pane: p2, paneW: m2 } = sn(e2, t2, `vip`, s2, (t3) => new Wt(i2, {}, { items: Ue(), value: `v${s2}`, row: t3, fill: !t3, dim: (e3) => +e3.slice(1) > l2, dot: (t4) => e2.can({ k: `vipGift`, i: +t4.slice(1) }) }, (t4) => {
    e2.ui.pickVip = +t4.slice(1), e2.ui.showKept = false;
  })), h2 = p2.add(new G(i2, { dir: `row`, align: `center`, gap: a2 ? 10 : 12, pad: [0, 2] })), g2 = a2 && !L.short, v2 = g2 ? Ot(46, i2) : a2 ? 54 : 68, y2 = h2.add(new G(i2, { w: v2, h: v2, shrink: 0 }));
  y2.add(new Z(i2, `vip-crown`, v2)).lay.abs = { x: 0, y: 0 };
  let b2 = Math.round(v2 * 0.44), x2 = y2.add(new Et(i2, { abs: { x: (v2 - b2) / 2, y: v2 * 0.5 - b2 / 2 } }, { size: b2, tone: `gold` }));
  x2.icon.shown = false, x2.add(new W(i2, {}, { px: a2 ? i2.fs(`md`) : X(i2, 19), weight: 900, color: H.gold900 }, String(s2)));
  let S2 = h2.add(new $(i2, { dir: `col`, align: `start`, gap: 2, grow: 1, shrink: 1 }, () => {
    let e3 = h2.kids[h2.kids.length - 1];
    e3.measure(), w2.setWrap(Math.max(80, m2() - 4 - v2 - (a2 ? 20 : 24) - e3.mw));
  })), C2 = S2.add(new G(i2, { dir: `row`, align: `center`, gap: 8 }));
  C2.add(new W(i2, {}, { px: g2 ? Mt(i2, 17) : a2 ? i2.fs(`xl`) : X(i2, 26), weight: 800, color: H.gold700 }, F(`ui.vip.lv`, { n: s2 }))), C2.add(new St(i2, {}, () => F(`ui.topup.tab.vip`), () => [F(`ui.topup.vipNote`)], a2 ? 24 : 28));
  let w2 = S2.add(new q(i2, {}, { px: g2 ? Mt(i2, 10.5) : a2 ? i2.fs(`xs`) : X(i2, 15), weight: 500, color: K.body }, 1.45, 0, `${F(`ui.topup.col.total`)} ${We(c2.need)}`));
  if (l2 === s2) h2.add(new Ct(i2, {}, `gold`, F(`ui.topup.vipNow`)));
  else if (l2 > s2) h2.add(new J(i2, {}, { text: F(`ui.topup.reached`), tone: `success`, icon: `check-mark` }));
  else if (a2) h2.add(new J(i2, {}, { text: F(`ui.topup.needMore`, { amount: We(c2.need - u2.topupVnd) }), tone: `muted`, icon: `padlock` }));
  else {
    let e3 = h2.add(new G(i2, { dir: `row`, align: `center`, gap: 4, shrink: 0 }));
    e3.add(new Z(i2, `padlock`, 20)), e3.add(new W(i2, {}, { px: X(i2, 15), weight: 700, color: K.title }, F(`ui.topup.needMore`, { amount: We(c2.need - u2.topupVnd) })));
  }
  let E2 = 0, ee2 = p2.add(new $(i2, { dir: `row`, align: `start`, gap: 14, grow: 1 }, () => {
    let t3 = ee2.w || m2(), n2 = t3 > (L.dev === `tablet` ? 620 : 512) && L.dev !== `phone`;
    ee2.lay.dir = n2 ? `row` : `col`, ee2.lay.align = `stretch`, E2 = n2 ? Math.min((t3 - 14) * 0.6, Math.max(420, (t3 - 14) * 0.5)) : t3, O2.lay.w = n2 ? E2 : void 0, R2.lay.w = n2 ? t3 - 14 - E2 : void 0;
    for (let t4 of [O2, R2]) n2 ? e2.w.body.hold(t4) : e2.w.body.unpin(t4);
  })), D2 = () => E2, O2 = ee2.add(new G(i2, { dir: `col`, align: `stretch`, gap: g2 ? 12 : a2 ? 8 : 6 })), k2 = O2.add(new dn(i2, g2 ? { dir: `row`, align: `center`, justify: `center`, gap: 12, pad: [8, 12] } : { minH: a2 ? L.short ? 150 : 230 : 262, dir: `col`, align: `center`, justify: `center`, gap: 2, pad: [10, 12] }));
  k2.back(new jt(i2, {}, { url: vt(4), over: bt, key: `fade` }));
  let A2 = g2 ? Math.round(Ot(64, i2)) : a2 ? 120 : 146, j2 = g2 ? Math.round(Ot(96, i2)) : a2 ? 190 : 262, te2 = g2 ? Math.round(Ot(20, i2)) : a2 ? 34 : 46, ne2 = () => {
    let e3 = k2.add(new G(i2, { w: j2, h: A2 + te2 * 0.45, shrink: 0 }));
    e3.add(Gn(i2, j2, te2)).lay.abs = { x: 0, y: A2 + te2 * 0.45 - te2 };
    let t3 = e3.add(new Z(i2, ye(s2, d2), A2));
    t3.lay.abs = { x: (j2 - A2) / 2, y: 0 }, d2 && t3.c.setAlpha(0.7);
  };
  g2 && ne2();
  let re2 = g2 ? k2.add(new G(i2, { dir: `col`, align: `start`, gap: 2, shrink: 1 })) : k2;
  re2.add(new W(i2, {}, nt(g2 ? Mt(i2, 19) : a2 ? i2.fs(`lg`) : X(i2, 32), `#ffffff`, a2 ? 4 : 5), F(`ui.topup.giftTitle`)));
  let M2 = re2.add(new G(i2, { dir: `row`, align: `center`, gap: 4 })), ie2 = g2 ? Mt(i2, 13) : a2 ? i2.fs(`sm`) : X(i2, 21);
  M2.add(new Ft(i2, { shrink: 1 }, nt(ie2, `#ffffff`, a2 ? 3 : 4), F(`ui.topup.giftWorth`), 1.2)), M2.add(new Z(i2, `tien-ngoc`, a2 ? 18 : 26)), M2.add(new W(i2, {}, nt(ie2, `#ffffff`, a2 ? 3 : 4), I(Math.round(T(c2.gift))))), g2 || ne2();
  let ae2 = n(s2), oe2 = we(s2), N2 = _(s2);
  if (ae2.length || oe2.length || N2.length) {
    let t3 = O2.add(new G(i2, { dir: `col`, align: `stretch`, gap: g2 ? 8 : 6, pad: g2 ? [0, 8] : 8 })), n2 = t3.add(new $(i2, { dir: `col`, align: g2 ? `center` : `start` }, () => n2.setWrap(D2() - 16))).add(new q(i2, {}, { px: i2.fs(`xs`), weight: 700, color: K.body, ...g2 && { align: `center` } }, 1.45, 0, F(`ui.topup.exclusive`))), r2 = (t4) => new rn(i2, g2 ? { w: 96 } : {}, { tier: t4.tier, name: B.cos(t4.id), nameLines: 0, badge: { kind: `vip`, text: F(`ui.cos.tab.${t4.slot}`) } }, (n3) => Hn(e2, n3, t4), () => fe(`avatar`, true)), a3 = (e3) => new rn(i2, g2 ? { w: 96 } : {}, { tier: 4, name: B.skill(e3.id), badge: { kind: `legend`, text: F(`ui.topup.legendNew`) } }, (t4) => {
      t4.add(new jt(i2, { h: 72 }, { url: se(`cutin/${e3.legend}`), under: () => {
      }, key: `bare`, focus: [0.5, 0.15] }));
    }, () => be(e3.id)), s3 = (e3, t4) => {
      let n3 = e3.add(new Bt(i2, {}, t4, g2 || !o2 ? 28 : 24));
      n3.onTap(() => Wn(n3, t4));
    };
    if (g2) {
      let e3 = t3.add(new Lt(i2, {}, { gap: 12, rowGap: 8, justify: `center`, width: () => D2() - 16 }));
      for (let t4 of ae2) e3.add(r2(t4));
      for (let t4 of N2) e3.add(a3(t4));
      if (oe2.length) {
        let t4 = e3.add(new G(i2, { dir: `col`, align: `center`, gap: 8 }));
        for (let e4 of oe2) s3(t4, e4);
      }
    } else {
      let e3 = t3.add(new Lt(i2, {}, { gap: 10, rowGap: 8, align: `center`, width: () => D2() - 16 }));
      for (let t4 of ae2) e3.add(r2(t4));
      for (let t4 of N2) e3.add(a3(t4));
      for (let t4 of oe2) s3(e3, t4);
    }
  }
  let P2 = g2 ? 8 : 4, ce2 = O2.add(new an(i2, { justify: `center` }, Ee(s2), g2 || a2 ? 48 : 62, () => {
    if (!g2 || !ce2.cells.length) return D2();
    let e3 = ce2.cells[0];
    e3.measure();
    let t3 = ce2.cells.length, n2 = Math.max(1, Math.floor((D2() + P2) / (e3.mw + P2))), r2 = Math.ceil(t3 / Math.ceil(t3 / n2));
    return Math.min(D2(), r2 * e3.mw + (r2 - 1) * P2 + 1);
  }, { gap: P2 }));
  if (Rt(ce2.cells), !d2 && l2 < s2) {
    let t3 = g2 && !f2 ? O2.add(new G(i2, { dir: `col`, align: `stretch`, gap: 4 })) : O2;
    t3.add(new G(i2, { dir: `row`, justify: `center` })).add(new W(i2, {}, { px: g2 ? Mt(i2, 11.5) : a2 ? i2.fs(`xs`) : X(i2, 16), weight: 800, color: K.title }, F(`ui.topup.needVip`, { n: s2 }))), f2 || Vn(e2, t3, s2);
  } else f2 || Vn(e2, O2, s2);
  let le2 = Se(s2), ue2 = le2.filter((e3) => e3.fresh), de2 = le2.filter((e3) => !e3.fresh), R2 = ee2.add(new G(i2, { dir: `col`, align: `stretch`, gap: 10 })), z2 = R2.add(new ft(i2, {}, { label: F(`ui.topup.perks`), icon: `vip-crown`, tone: H.gold600, bare: true }));
  if (!a2) {
    let e3 = z2.title.parent, t3 = e3.kids[0];
    t3.shown = false, e3.kids.splice(1, 0, e3.add(new Z(i2, `vip-crown`, 45))), e3.kids.pop(), z2.title.style({ px: X(i2, 20), weight: 800, color: H.gold700 });
  }
  for (let t3 of ue2) z2.rows.add(Un(e2, t3, s2));
  if (de2.length && (z2.rows.add(new dt(i2, {}, { icon: `vip-crown`, title: F(`ui.topup.perkKept`), value: F(`ui.topup.perkKeptN`, { n: de2.length }), chevron: true }, () => {
    e2.ui.showKept = !e2.ui.showKept;
  })), e2.ui.showKept)) for (let t3 of de2) z2.rows.add(Un(e2, t3, s2));
  let pe2 = z2.rows.add(new G(i2, { dir: `col`, align: `stretch`, gap: o2 ? 4 : 6, pad: o2 ? [2, 0] : [8, 0] })), me2 = pe2.add(new dt(i2, { pad: 0, minH: 0 }, { icon: `present`, iconSize: a2 ? void 0 : 40, title: F(`ui.topup.col.daily`), sub: F(`ui.topup.dailyWhere`) }));
  me2.sep = false, a2 || (me2.title.style({ px: X(i2, 17), weight: 700 }), me2.sub.style({ px: i2.fs(`sm`) })), Rt(pe2.add(new an(i2, {}, c2.daily, g2 ? 36 : a2 ? 30 : 55, () => R2.lay.w ?? m2(), { gap: g2 ? 6 : 4 })).cells);
} }, qn = (e2) => {
  let t2 = Ae(e2.sec(), e2.pending());
  return t2.some((t3) => t3[0] === e2.ui.accSeg) ? e2.ui.accSeg : String(t2[0][0]);
}, Jn = (e2) => e2.inner(), Yn = { key: (e2) => JSON.stringify(Ae(e2.sec(), e2.pending()).map((e3) => e3[0])), build(e2, t2) {
  let n2 = e2.r, r2 = Ae(e2.sec(), e2.pending()).map((e3) => [String(e3[0]), e3[1], e3[2]]), i2 = L.narrow && !L.short ? t2.add(new fn(n2, {}, { options: r2.map(([e3, t3, n3]) => [e3, t3, n3.icon]), value: qn(e2) }, (t3) => {
    e2.ui.accSeg = t3;
  })) : t2.add(new pt(n2, {}, { items: r2, value: qn(e2), variant: `seg` }, (t3) => {
    e2.ui.accSeg = t3;
  }));
  At(i2, () => {
    i2.value = qn(e2);
  });
  let a2 = t2.add(new G(n2, { dir: `col`, align: `stretch`, gap: t2.lay.gap }));
  ht(a2, () => {
    let t3 = V.wallet, n3 = e2.sec(), r3 = qn(e2), i3 = _e(n3).find((e3) => e3.id === r3);
    return [r3, JSON.stringify(Ae(n3, e2.pending())), re(t3, n3), N(t3, n3), JSON.stringify(z.welfare?.payTotal ?? null), JSON.stringify(z.welfare?.spendWk ?? null), i3 ? `${t3.events[i3.id] ?? 0}|${JSON.stringify(z.welfare?.ev?.[i3.id] ?? null)}|${Math.ceil((x(i3, n3).to - n3) / 864e5)}|${x(i3, n3).live}` : ``].join(`|`);
  }, () => {
    let t3 = V.wallet, r3 = e2.sec(), i3 = qn(e2), s2 = ne(r3), c2 = { label: F(`ui.topup.dailyGo`), icon: `cut-diamond`, onclick: () => {
      e2.ui.tab = `packs`;
    } }, l2 = (e3, t4, r4) => a2.add(new ft(n2, {}, { label: e3, icon: t4, tone: r4, aside: true, bare: true })), u2 = (e3) => e3.rows.add(new G(n2, { dir: `col`, align: `stretch`, pad: [8, 0, 0, 0] }));
    if (i3 === `week`) {
      let a3 = re(t3, r3), o2 = z.welfare?.payTotal?.wk === s2 ? z.welfare.payTotal.got : 0, d2 = l2(F(`ui.topup.totalTitle`), `receive-money`, H.pink600);
      d2.aside.add(new J(n2, {}, { text: F(`ui.topup.totalSub`, { amount: Me(a3) }), tone: `accent` })), u2(d2).add(new Qt(n2, {}, { selRim: true, more: true, keep: on(e2.goals, i3), have: a3, go: c2, width: () => Jn(e2), left: (e3) => F(`ui.topup.totalLeft`, { amount: Me(e3) }), ...cn(e2, (e3) => ({ k: `payTotal`, i: e3 })), tiers: h.map((t4, n3) => ({ need: t4.need, label: F(`ui.topup.totalNeed`, { amount: Me(t4.need) }), short: I(j(t4.need)), reward: t4.reward, hero: !!t4.hero, got: !!Yt(o2, n3), ready: e2.can({ k: `payTotal`, i: n3 }) })) }));
    } else if (i3 === `spend`) {
      let a3 = N(t3, r3), c3 = z.welfare?.spendWk?.wk === s2 ? z.welfare.spendWk.got : 0, d2 = l2(F(`ui.topup.spendTitle`), `treasure-pavilion`, H.gold600);
      d2.aside.add(new J(n2, {}, { text: F(`ui.topup.spendSub`, { amount: F(`ui.topup.ngoc`, { n: I(a3) }) }), tone: `accent` })), d2.aside.add(new ut(n2, {}, F(`ui.topup.spendTitle`), [F(`ui.topup.spendRule`)]));
      let f2 = { label: F(`ui.topup.spendGo`), icon: `treasure-pavilion`, onclick: () => fe(`treasure`, true) };
      u2(d2).add(new Qt(n2, {}, { selRim: true, more: true, keep: on(e2.goals, i3), have: a3, go: f2, width: () => Jn(e2), left: (e3) => F(`ui.topup.spendLeft`, { amount: F(`ui.topup.ngoc`, { n: I(e3) }) }), ...cn(e2, (e3) => ({ k: `spendWeek`, i: e3 })), tiers: o.map((t4, n3) => ({ need: t4.need, label: F(`ui.topup.spendNeed`, { amount: F(`ui.topup.ngoc`, { n: I(t4.need) }) }), short: I(t4.need), reward: t4.reward, hero: !!t4.hero, got: !!Yt(c3, n3), ready: e2.can({ k: `spendWeek`, i: n3 }) })) }));
    } else {
      let a3 = _e(r3).find((e3) => e3.id === i3);
      if (!a3) return;
      let o2 = t3.events[a3.id] ?? 0, s3 = x(a3, r3), d2 = a3.kind === `topup`, f2 = (e3) => d2 ? Me(e3) : F(`ui.topup.ngoc`, { n: I(e3) }), p2 = l2(B.event(a3.id), `tien-ngoc`, H.pink600), m2 = Math.ceil((s3.to - r3) / 864e5);
      p2.aside.add(new W(n2, {}, { px: n2.fs(`xs`), weight: 500, color: s3.live ? m2 <= 2 ? K.warn : K.sub : K.off }, s3.live ? F(`ui.topup.daysLeft`, { n: m2 }) : F(`ui.topup.eventClosed`))), p2.aside.add(new J(n2, {}, { text: F(`ui.topup.eventHave`, { have: f2(o2) }), tone: `accent` })), p2.aside.add(new ut(n2, {}, B.event(a3.id), [B.eventDesc(a3.id)])), u2(p2).add(new Qt(n2, {}, { selRim: true, more: true, keep: on(e2.goals, i3), have: o2, go: d2 && s3.live ? c2 : void 0, width: () => Jn(e2), left: (e3) => F(d2 ? `ui.topup.totalLeft` : `ui.topup.spendLeft`, { amount: f2(e3) }), ...cn(e2, (e3) => ({ k: `event`, ev: a3.id, i: e3 })), tiers: (a3.tiers ?? []).map((t4, n3) => ({ need: t4.need, label: F(d2 ? `ui.topup.totalNeed` : `ui.topup.spendNeed`, { amount: f2(t4.need) }), short: I(d2 ? j(t4.need) : t4.need), reward: t4.reward, hero: !!t4.hero, got: !!Yt(z.welfare?.ev?.[a3.id]?.got, n3), ready: e2.can({ k: `event`, ev: a3.id, i: n3 }) })) }));
    }
  });
} }, Xn = { id: `topup`, title: () => F(`ui.win.topup`), icon: `cut-diamond`, get width() {
  return L.touch || L.narrow ? 920 : 1140;
}, get tall() {
  return L.dev === `tablet`;
}, get maxHeight() {
  return L.dev === `tablet` ? 760 : void 0;
}, make: Qn }, Zn = { packs: kn, phieu: En, daily: jn, fund: Ln, vip: Kn, acc: Yn };
function Qn(t2) {
  let n2 = t2.root, r2 = ln(), i2 = new Ne(), a2 = new ve(), o2 = new qe();
  t2.onDispose(() => o2.done()), t2.onDispose(() => i2.done()), t2.onOpen(() => Ve(`walletGet`, {}));
  let s2 = () => {
    document.visibilityState === `visible` && Ve(`walletGet`, {});
  };
  document.addEventListener(`visibilitychange`, s2), t2.onDispose(() => document.removeEventListener(`visibilitychange`, s2));
  let c2 = [], l2 = [], u2 = l2, d2 = null;
  t2.onDispose(() => {
    for (let e2 of [...c2, ...l2]) e2();
  });
  let f2 = { w: t2, r: n2, ui: r2, flow: i2, sec: () => pe.sec, pending: () => xe(`topup`), vip: () => Le(), can: (e2) => Kt(e2, pe.sec), claiming: o2, claim: (e2) => Jt(o2, e2), bind: (e2) => {
    let n3 = () => {
      try {
        e2();
      } catch (e3) {
        t2.crash(e3);
      }
    };
    d2 ? At(d2, n3) : u2.push(tt(n3));
  }, inner: () => t2.inner(), goals: /* @__PURE__ */ new Map() }, p2 = t2.body.content, m2 = p2.add(new pt(n2, {}, { items: $n(f2), value: ``, rule: false }, (e2) => {
    e2 && (r2.tab = e2);
  })), h2 = (e2) => {
    m2.h > 0 ? m2.value = e2 : t2.scene.events.once(`postupdate`, () => {
      m2.c.active && (m2.value = r2.tab);
    });
  };
  t2.body.pin(m2);
  let g2 = hn(f2, p2);
  u2 = c2;
  let _2 = p2.add(new G(n2, { dir: `col`, align: `stretch`, gap: 10 })), v2 = t2.foot;
  v2.lay.gap = 10, L.dev === `phone` && (v2.lay.dir = `col`, v2.lay.align = `stretch`, v2.lay.gap = 6), v2.add(new Pt(n2, {}, { phieu: true }));
  let y2 = L.dev === `phone` ? v2.add(new G(n2, { dir: `row`, align: `center`, gap: 8, justify: `end` })) : v2;
  if (L.dev === `phone`) {
    let e2 = y2.add(new G(n2, { dir: `row`, align: `center`, shrink: 1 }));
    ht(e2, () => {
      let e3 = r2.tab === `vip` ? Bn(f2) : ``;
      return e3 && `${ue.locale}|${e3}`;
    }, () => {
      e2.shown = r2.tab === `vip` && !!Bn(f2), e2.shown && Vn(f2, e2);
    }, (e3) => t2.crash(e3));
  }
  let b2 = y2.add(new $t(n2, { grow: 1, ...L.narrow ? { justify: `end` } : {} }, { n: () => f2.pending().length, win: `topup`, label: !L.narrow, busy: () => o2.at(`all`), blocked: () => !!Gt() || o2.on && !o2.at(`all`), reason: () => Gt() ?? (o2.on ? F(`ui.kit.loading`) : void 0), onclaim: () => {
    Jt(o2, f2.pending(), `all`);
  } }));
  t2.watch(() => {
    let t3 = V.vipView, n3 = V.topupTab, i3 = V.topupView, a3 = V.topupFund;
    e(() => {
      t3 && (r2.tab = `vip`, r2.pickVip = t3, r2.showKept = false, V.vipView = 0), n3 && (r2.tab = n3, V.topupTab = ``), i3 && (r2.tab = i3, V.topupView = ``), a3 && (r2.fundSel = a3, V.topupFund = ``);
    });
  }), t2.watch(() => {
    V.pay && e(() => i2.settle(true));
  }), t2.watch(() => {
    let t3 = Le();
    V.wallet, e(() => {
      i2.settle(false), a2.see(t3) && g2.burst();
    });
  }), t2.watch(() => {
    let e2 = r2.tab;
    h2(e2), g2.node.shown = e2 === `packs`, m2.items = $n(f2), b2.shown = f2.pending().length >= 2 || o2.at(`all`), y2 !== v2 && (y2.shown = b2.shown || e2 === `vip` && !!Bn(f2));
  }), xt(_2, () => r2.tab, (e2, r3) => {
    let i3 = false;
    ht(e2, () => `${ue.locale}#${Zn[r3].key(f2)}`, () => {
      let a3 = t2.body.pos;
      i3 || f2.goals.clear();
      let o3 = e2.add(new G(n2, { dir: `col`, align: `stretch`, gap: 10 }));
      d2 = o3;
      try {
        Zn[r3].build(f2, o3);
      } finally {
        d2 = null;
      }
      i3 && t2.body.restore(a3), i3 = true;
    }, (e3) => t2.crash(e3));
  }, { sc: t2.body, fail: (e2) => t2.crash(e2) });
}
function $n(e2) {
  let t2 = Re(e2.pending());
  return [[`packs`, F(`ui.topup.tab.packs`), { icon: `present` }], [`phieu`, F(`ui.topup.phieuTitle`), { icon: `kim-phieu` }], [`daily`, F(`ui.topup.tab.daily`), { icon: `calendar`, badge: t2.daily }], [`fund`, F(`ui.topup.tab.fund`), { icon: `quy-truong-thanh`, badge: t2.fund }], [`vip`, F(`ui.topup.tab.vip`), { icon: `crown`, badge: t2.vip }], [`acc`, F(`ui.topup.tab.acc`), { icon: `receive-money`, badge: t2.acc }]];
}
export { Xn as win };
