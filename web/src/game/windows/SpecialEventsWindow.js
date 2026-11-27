// Thiên Kiếp Lục — src/game/windows/SpecialEventsWindow.js
import { U as e } from "../core/client.js";
import { u as t } from "../core/toastNoticeStore.js";
import { $f as n, El as r, Go as i, Ia as a, Ip as o, Ll as s, Oa as c, Op as l, Pp as u, Qf as d, Qs as f, Vl as p, Wo as m, Xl as h, Zl as g, ep as _, eu as v, iu as y, no as b, ru as x, sn as S, t as C, to as w, zl as T } from "../data/maps.js";
import { oo as E } from "../data/tongVan.js";
import { Mt as D } from "../data/companion.v2.js";
import { dr as O, ir as k } from "../data/activityDrops.js";
import { F as A, M as j } from "../data/traits.js";
import { y as M } from "../data/cosmetic.js";
import { E as ee, F as te, I as N, M as ne, O as re, R as ie, Tt as ae, c as oe, cn as se, k as ce, r as le, yt as ue } from "../data/liveops.js";
import { $ as de, Et as fe, St as pe, W as me, _t as he, bt as ge, ct as _e, dt as ve, gt as ye, ht as be, it as xe, jt as Se, kt as Ce, lt as we, mt as Te, ot as Ee, pt as De, rt as Oe, st as ke, ut as Ae, vt as je, yt as Me } from "../data/liveContent.js";
import { t as Ne } from "../shared/notices.js";
import { v as Pe } from "../network/track.js";
import { i as Fe, n as P, o as Ie } from "../data/artIndex.js";
import { S as Le, _ as F, c as Re, d as I, l as ze, v as L, y as Be } from "../core/i18nTranslator.js";
import { a as Ve, c as He, i as Ue, r as R, t as We, u as z } from "../core/gameSessionStore.js";
import { c as Ge, d as Ke, u as qe } from "../core/responsiveUiScaler.js";
import { h as Je, l as Ye } from "../engine/tex.js";
import { d as Xe, f as Ze } from "../core/windowManagerStore.js";
import { t as B } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { En as Qe, Gn as $e, In as et, P as tt, Rr as nt, _a as rt, a as it, ba as at, da as ot, ga as st, ha as V, kn as ct, ma as lt, o as ut, qo as H, ti as dt, va as ft } from "../network/net.js";
import { n as pt, t as mt } from "../engine/motion.js";
import { C as ht, b as gt } from "../ui/copy.js";
import "../core/assets.js";
import { $ as _t, L as vt, M as yt, P as bt, Q as U, R as xt, U as St, W as Ct, a as wt, dt as Tt, i as W, n as G, r as K, rt as Et, tt as Dt, ut as Ot } from "../ui/canvasFlexLayoutNode.js";
import { a as kt, r as At } from "../ui/parts.js";
import { r as jt } from "../engine/canvasFilter.js";
import { D as Mt, N as Nt, g as Pt } from "../ui/layout.js";
import { E as Ft, F as It, M as q, N as Lt, P as Rt, S as zt, _ as Bt, c as Vt, k as Ht, s as Ut, y as Wt } from "../ui/pop.js";
import { a as Gt, r as Kt } from "../ui/scroll.js";
import { t as qt } from "../ui/portrait.js";
import { M as J, O as Jt, T as Yt, i as Xt, m as Zt, o as Qt, t as Y, y as $t } from "../ui/canvasButtonsAndInputs.js";
import { Dt as en, F as tn, Ht as nn, J as rn, K as an, M as on, Mt as sn, Q as cn, Rt as ln, U as un, V as dn, _ as fn, at as X, ct as pn, d as mn, dt as hn, f as gn, it as _n, k as vn, kt as yn, m as bn, nt as xn, rt as Sn, t as Cn, yt as wn, z as Tn, zt as Z } from "../ui/window.js";
import { A as En, C as Dn, Cn as On, H as kn, On as An, R as jn, _n as Mn, bn as Nn, c as Pn, cn as Fn, h as In, hn as Ln, i as Rn, kn as zn, l as Bn, s as Vn, t as Hn, tn as Un, ui as Wn, vn as Gn, xn as Kn, z as qn } from "../data/itemsAndEquipmentCatalog.js";
import { t as Jn } from "../core/art.js";
import { a as Yn } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as Xn } from "../data/money.js";
import { a as Zn, i as Qn, o as $n, t as er } from "../data/reward.js";
import { i as tr } from "../ui/mauPick.js";
import { a as nr, t as rr } from "../data/collection.js";
import { t as ir } from "../ui/bar.js";
import { i as ar } from "../data/cultivationFormulasCatalog.js";
import { n as or, r as sr, t as cr } from "../ui/plate.js";
import { p as lr, y as ur } from "../data/companion.js";
import { i as dr, r as fr } from "../core/nav.js";
import { a as pr, i as mr, t as hr } from "../ui/claim.js";
import { t as gr } from "../core/rankBadge.js";
import { k as _r } from "../ui/social.js";
import { n as vr, t as yr } from "../ui/claims.js";
import { n as br, t as xr } from "../core/moment.js";
import { t as Sr } from "../core/seal.js";
import { d as Cr, o as wr, p as Tr, s as Er } from "../shared/liveops.js";
import { n as Dr, t as Or } from "../shared/ctx.v2.js";
import { n as Q, r as kr } from "../shared/parts.js";
import { c as Ar, s as jr, t as Mr } from "../shared/exchange.js";
import { d as Nr, f as Pr } from "../shared/npc.js";
import { t as Fr } from "./CharacterEquipmentWindow.js";
import { a as Ir, h as Lr, o as Rr, r as zr, v as Br } from "../ui/parts.v3.js";
import { n as Vr, t as Hr } from "../shared/parts.v5.js";
import { t as Ur } from "../shared/parts.v2.js";
import { t as Wr } from "../core/petDivine.v2.js";
import { n as Gr } from "../shared/locked.js";
import { a as Kr, i as qr, n as Jr, o as Yr, r as Xr } from "../core/evPage.js";
import { a as Zr, c as Qr, i as $r, n as ei, o as ti, r as ni, s as ri, t as ii, u as ai } from "../core/evScene.js";
import { n as oi, r as si } from "../shared/loginView.js";
import "../shared/ribbon.js";
import { t as ci } from "../core/reveal.js";
import { r as li, t as ui } from "../shared/drawPop.js";
var di = class extends K {
  good;
  fig;
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `center`, gap: 0 }), this.good = t2;
  }
  get deck() {
    return this.fig ? this.fig.y + this.fig.h : 0;
  }
}, fi = (e2) => g(e2) || /^(kiemPho|huyenHinh|hoaTuong)_/.test(e2) ? `cos` : e2 === `vanPhapBiTich` || e2 === `matTichTrang` || e2.startsWith(`biTich_`) ? `book` : `mat`, pi = { book: () => F(`ui.festival.shelfBook`), cos: () => F(`ui.treasure.tab.avatar`), mat: () => F(`ui.kind.material`) };
function mi(e2, t2, n2, i2, a2) {
  let o2 = L.dev === `phone`, s2 = L.short, c2 = [`book`, `cos`, `mat`].map((e3) => [e3, i2.filter((t3) => t3.kind === e3)]).filter(([, e3]) => e3.length);
  if (!c2.length) return;
  let l2 = t2.add(new K(e2, { dir: o2 ? `col` : `row`, align: `start`, gap: o2 ? 12 : 16, pad: [s2 ? 6 : 10, 0, 0, 0] })), u2 = s2 && c2.length > 1 ? 2 : 5, d2 = (e3) => o2 ? 3 : Math.ceil(e3 / Math.ceil(e3 / u2)), p2 = c2.reduce((e3, [, t3]) => e3 + d2(t3.length), 0), m2 = s2 ? 48 : o2 ? 56 : 72;
  for (let [t3, i3] of c2) {
    let u3 = d2(i3.length), h2 = o2 ? n2 : (n2 - 16 * (c2.length - 1)) * u3 / p2, _2 = Math.floor((h2 - 4 * (u3 - 1)) / u3), v2 = l2.add(new K(e2, { dir: `col`, align: `stretch`, gap: 2, ...o2 ? { w: n2 } : { grow: u3, shrink: 1, w: 0, basis0: true } }));
    v2.add(new G(e2, { pad: [Q(e2, 8), 0] }, { px: e2.fs(`md`), weight: 700, color: U.navy900 }, pi[t3]()));
    for (let t4 = 0; t4 < i3.length; t4 += u3) {
      let n3 = v2.add(new K(e2, { dir: `row`, align: `start`, gap: 4 }));
      for (let o3 of i3.slice(t4, t4 + u3)) {
        let t5 = n3.add(new di(e2, o3));
        t5.lay.w = _2, t5.lay.shrink = 1;
        let i4 = t5.fig = t5.add(new K(e2, { h: m2, dir: `col`, align: `center`, justify: `end` })), c3 = r[g(o3.id) ?? ``];
        i4.add(c3?.slot === `bg` ? hi(e2, c3.id, Math.round(m2 * 1.35), Math.round(m2 * 0.8)) : c3 ? jr(e2, o3.id, m2, true) : new Z(e2, f[o3.id]?.icon ?? `present`, Math.round(m2 * 0.8))), o3.qty > 1 && i4.add(new G(e2, { abs: { r: 0, b: 0 } }, It(e2.fs(`xs`), `#ffffff`, 3), `×${I(o3.qty)}`)), c3 && t5.add(new G(e2, {}, { px: e2.fs(`xs`), weight: 700, color: U.ink500 }, F(`ui.cos.tab.${c3.slot}`)));
        let l3 = e2.fs(s2 ? `xs` : `sm`);
        if (t5.add(new q(e2, { minH: Math.ceil(l3 * 1.15 * 2) }, { px: l3, weight: 800, color: U.navy900, align: `center` }, 1.15, s2 ? 4 : 3, o3.name)).setWrap(_2 - 4), t5.add(new cr(e2, { pad: s2 ? [1, 8, 1, 5] : [2, 12, 2, 7] }, { ...o3.price, size: s2 ? `sm` : `md`, short: true })), o3.note && t5.add(new G(e2, {}, { px: e2.fs(s2 ? `xs` : `sm`), weight: 700, color: o3.noteTone ?? U.navy800 }, o3.note)), o3.dim && t5.c.setAlpha(0.55), o3.pinned && t5.add(new fn(e2, { abs: { x: 0, y: 0 } }, `gold`, o3.pinned)), t5.onTap(() => o3.onTap(t5)), o3.busy && a2) {
          let n4 = t5.add(new At(e2, 18, `cycle`, U.gold800));
          n4.lay.abs = { r: 0, y: 2 }, a2(() => {
            n4.shown = o3.busy();
          });
        }
      }
    }
  }
}
function hi(e2, t2, n2, r2, i2 = 3) {
  let a2 = new W(e2, { w: n2, h: r2, pad: i2 }, `scene-frame`, { r: Et.md, fill: `#ffffff`, drop: [[0, 2, Tt(0.22)]] });
  return a2.add(new Wt(e2, { w: n2 - 2 * i2, h: r2 - 2 * i2 }, Fe(`bg/${t2}`), { r: Et.sm })), a2;
}
var gi = [`frame`, `bg`, `outfit`, `back`, `spirit`];
function _i(e2, t2, n2, i2) {
  let a2 = gi.flatMap((e3) => n2.filter((t3) => r[t3.id]?.slot === e3));
  if (!a2.length) return;
  let o2 = L.dev === `phone` && !L.short, s2 = Q(e2, 12), c2 = o2 ? 2 : Math.min(4, Math.max(2, Math.floor(i2 / Q(e2, 150)))), l2 = (i2 - s2 * (c2 - 1)) / c2, u2 = Q(e2, o2 ? 64 : 80), d2 = a2.some((e3) => e3.pinned), p2 = t2.add(new K(e2, { dir: `col`, align: `stretch`, gap: s2 }));
  for (let t3 = 0; t3 < a2.length; t3 += c2) {
    let n3 = p2.add(new K(e2, { dir: `row`, align: `stretch`, gap: s2 }));
    for (let i3 of a2.slice(t3, t3 + c2)) {
      let t4 = r[i3.id], a3 = n3.add(new K(e2, { w: l2, shrink: 1, dir: `col`, align: `center`, gap: Q(e2, 4), pad: [Q(e2, 8), Q(e2, 8)] }));
      if (d2) {
        let t5 = a3.add(new K(e2, { minH: Q(e2, 22), dir: `row`, align: `center`, justify: `center` }));
        i3.pinned && t5.add(new fn(e2, { shrink: 1 }, `gold`, i3.pinned)).tx.setWrap(l2 - Q(e2, 36));
      }
      let o3 = a3.add(new K(e2, { h: u2, dir: `row`, align: `center`, justify: `center` })), s3 = o3.add(t4.slot === `bg` ? hi(e2, t4.id, u2, u2 * 0.6) : t4.slot === `outfit` ? new Z(e2, f[h(t4.id)]?.icon ?? `present`, u2 * 0.8) : jr(e2, h(t4.id), u2, true));
      if (t4.slot === `frame` && (s3.lay.dy = 0), i3.dim && o3.c.setAlpha(0.5), a3.add(new G(e2, {}, { px: e2.fs(`xs`), weight: 600, color: U.ink500 }, F(`ui.cos.tab.${t4.slot}`))), a3.add(new q(e2, { minH: Q(e2, 48) }, { px: e2.fs(`sm`), weight: 700, color: U.navy900, align: `center` }, 1.15, 3, B.cos(t4.id))).setWrap(l2 - Q(e2, 24)), i3.price && i3.onTap) {
        let t5 = a3.add(new Y(e2, { minW: l2 - Q(e2, 24), shrink: 1 }, { size: L.row, variant: `gold`, icon: i3.price.glyph, text: F(`ui.activity.exchangeShort`) + ` · ` + I(i3.price.amount) }, () => i3.onTap(t5)));
        o3.onTap(() => i3.onTap(o3));
      } else a3.add(new q(e2, { minH: Q(e2, 28) }, { px: e2.fs(`sm`), weight: 600, color: i3.stateTone ?? U.ink500, align: `center` }, 1.2, 2, i3.state ?? ``)).setWrap(l2 - Q(e2, 8));
    }
  }
  return p2;
}
var vi = (e2) => e2.length >= 3 || e2.some((e3) => r[e3]?.slot === `outfit`);
U.navy950, Et.md, Et.pill;
var yi = (e2) => E[`${e2.id}Top`], bi = (e2) => {
  let t2 = H.ranks[yi(e2)?.id ?? ``];
  return t2 ? `${t2.me?.pos ?? 0}.${t2.me?.v ?? 0}.${t2.me?.nx?.join(`:`) ?? ``}.${t2.n ?? 0}` : `-`;
}, xi = { id: ``, at: 0, ep: -1 };
function Si(e2, t2, n2, r2, i2) {
  let a2 = e2.r, o2 = Mi(n2), s2 = yi(n2);
  t2.lay.gap = 8, H.shop.loaded || ut(`shopInfo`, {}), s2 && (xi.id !== s2.id || xi.ep !== We.epoch || Date.now() - xi.at > 6e4) && (xi = { id: s2.id, at: Date.now(), ep: We.epoch }, ut(`eventRank`, { ev: s2.id }));
  let c2 = t2.add(new K(a2, { dir: `row`, align: `center`, gap: 8 })), l2 = c2.add(new ln(a2, {}, { glyph: `tien-ngoc`, label: F(`ui.money.ngoc`), amount: H.wallet.ngoc }));
  if (e2.bind(() => {
    l2.amount = H.wallet.ngoc;
  }), c2.add(new Y(a2, {}, { variant: `soft`, size: L.ctl, text: F(`ui.liveops.topup`) }, () => Xe(`topup`, true))), o2.length) {
    let n3 = Math.max(...o2.map((t3) => ki(Pi(t3, e2.sec()))));
    Ei(a2, t2, i2, o2.length, (e3) => ({ url: `ui/chest-${Math.min(4, e3 + 1)}`, dim: H.shop.loaded && !Dn(o2[e3]) }), (t3, i3) => ji(e2, o2[t3], i3, r2, L.short, t3 === o2.length - 1, n3), { phoneH: 72, maxH: 104, min: 0.75 });
  }
  if (s2) {
    let n3 = t2.add(new K(a2, { dir: `row`, align: `center`, gap: 8 })), r3 = H.ranks[s2.id] ?? { me: null }, o3 = r3.me?.pos, c3 = o3 ? F(`ui.activity.chestRank`, { pos: I(o3) }) : F(`ui.activity.chestRankNone`);
    n3.add(new q(a2, { grow: 1, shrink: 1 }, { px: a2.fs(`sm`), color: U.ink700, weight: 700 }, 1.25, 0, [c3, ct(s2, r3, e2.sec()).sub].filter(Boolean).join(` · `))).setWrap(i2 * 0.58), n3.add(new Y(a2, { shrink: 0 }, { size: L.ctl, variant: `soft`, icon: `trophy`, text: F(`ui.activity.chestBoardGo`) }, () => {
      Ze.raceSel = s2.id, Ze.raceTab = `race`, Xe(`race`, true);
    }));
  }
}
var Ci = /* @__PURE__ */ new WeakMap();
function wi(e2) {
  let t2 = Ci.get(e2);
  if (t2) return t2;
  let n2 = Math.min(1, 128 / Math.max(e2.width, e2.height)), r2 = Math.max(1, Math.round(e2.width * n2)), i2 = Math.max(1, Math.round(e2.height * n2)), a2 = document.createElement(`canvas`);
  a2.width = r2, a2.height = i2;
  let o2 = a2.getContext(`2d`, { willReadFrequently: true });
  o2.drawImage(e2, 0, 0, r2, i2);
  let s2 = o2.getImageData(0, 0, r2, i2).data, c2 = r2, l2 = i2, u2 = -1, d2 = -1;
  for (let e3 = 0; e3 < i2; e3++) for (let t3 = 0; t3 < r2; t3++) s2[(e3 * r2 + t3) * 4 + 3] > 24 && (t3 < c2 && (c2 = t3), t3 > u2 && (u2 = t3), e3 < l2 && (l2 = e3), e3 > d2 && (d2 = e3));
  let f2 = u2 < 0 ? [0, 0, e2.width, e2.height] : [c2 / n2, l2 / n2, (u2 - c2 + 1) / n2, (d2 - l2 + 1) / n2];
  return Ci.set(e2, f2), f2;
}
var Ti = class extends zt {
  wait;
  n = 0;
  constructor(e2, t2, n2, r2 = 0, i2 = false) {
    super(e2, t2, (e3, t3, a2, o2) => {
      let s2 = this.wait.get(P(n2));
      if (!s2) return;
      if (!r2) {
        let [t4, n3, r3, c3] = wi(s2), l3 = Math.min(a2 / r3, o2 / c3), u2 = r3 * l3, d2 = c3 * l3;
        if (e3.drawImage(s2, t4, n3, r3, c3, (a2 - u2) / 2, o2 - d2, u2, d2), i2) {
          let t5 = e3.getImageData(0, 0, e3.canvas.width, e3.canvas.height);
          jt(t5.data, `saturate(0.15) brightness(0.96)`), e3.putImageData(t5, 0, 0);
        }
        return;
      }
      let c2 = s2.width * r2, l2 = Math.min(a2 / 2, c2 * (o2 / s2.height));
      e3.drawImage(s2, 0, 0, c2, s2.height, 0, 0, l2, o2), e3.drawImage(s2, c2, 0, s2.width - c2 * 2, s2.height, l2, 0, a2 - l2 * 2, o2), e3.drawImage(s2, s2.width - c2, 0, c2, s2.height, a2 - l2, 0, l2, o2);
    }), this.wait = new ar(() => this.update(`${++this.n}`), () => this.c.active);
  }
};
function Ei(e2, t2, n2, r2, i2, a2, o2 = {}) {
  let s2 = L.dev === `phone`, c2 = L.short, l2 = o2.per ?? (s2 ? 2 : r2), u2 = s2 ? l2 > 2 ? 4 : 8 : 12, d2 = s2 ? 6 : 10, f2 = (n2 - d2 * 2 - u2 * (l2 - 1)) / l2, p2 = Math.round(Math.min(s2 ? o2.phoneH ?? 84 : c2 ? 70 : o2.maxH ?? 104, f2 * (o2.maxH ? 0.78 : 0.7))), m2 = (e3) => {
    let t3 = Math.round(e3 * 1.45);
    return { stageH: t3, lift: e3 - Math.round(t3 * 0.62), front: Math.round(t3 * 0.815) };
  }, h2 = Math.round(m2(p2).stageH * 30 / 356), g2 = Math.floor(f2 - h2 * 2 / l2), _2 = [];
  for (let t3 = 0; t3 < r2; t3 += l2) {
    let i3 = Math.min(l2, r2 - t3), o3 = new W(e2, { w: n2 - h2 * 2, dir: `row`, align: `stretch`, justify: i3 < l2 ? `center` : `start`, gap: u2, pad: [6, d2, d2, d2] }, `chest-skirt`, { r: Et.md, flat: `top`, fill: [[0, Oi[0]], [1, Oi[1]]], drop: [[0, 3, Ot(Oi[2], 0.25)]] });
    for (let e3 = t3; e3 < t3 + i3; e3++) o3.add(a2(e3, g2));
    _2.push({ k: t3, m: i3, cards: o3 });
  }
  if (o2.room) {
    let e3 = _2.reduce((e4, t3) => (t3.cards.measure(), e4 + t3.cards.mh), 0), n3 = m2(100), r3 = (t2.lay.gap ?? 0) * (_2.length - 1), i3 = Math.floor((o2.room - e3 - r3) / _2.length * 100 / (n3.lift + n3.front));
    p2 = Math.max(o2.floor ?? Math.round(Math.min(p2, 104) * 0.6), Math.min(p2, i3));
  }
  let { stageH: v2, lift: y2, front: b2 } = m2(p2), x2 = o2.min ?? 0.62;
  for (let { k: a3, m: o3, cards: s3 } of _2) {
    let c3 = t2.add(new K(e2, { dir: `col`, align: `center` })), f3 = c3.add(new K(e2, { w: n2, h: y2 + b2, dir: `row`, align: `start`, justify: o3 < l2 ? `center` : `start`, gap: u2, pad: [0, h2 + d2] }));
    f3.add(new Ti(e2, { abs: { x: 0, y: y2 }, w: n2, h: v2 }, `ui/ev-chest-stage`, 0.07));
    for (let t3 = a3; t3 < a3 + o3; t3++) {
      let n3 = i2(t3), a4 = Math.round(p2 * (r2 > 1 ? x2 + (1 - x2) * t3 / (r2 - 1) : 1));
      f3.add(new K(e2, { w: g2, h: p2, dir: `col`, align: `center`, justify: `end` })).add(new Ti(e2, { w: Math.min(g2, Math.round(a4 * 1.25)), h: a4 }, n3.url, 0, !!n3.dim));
    }
    c3.add(s3);
  }
}
var Di = (e2, t2, n2, r2, i2 = false) => new W(e2, { w: t2, dir: `col`, align: `center`, gap: n2 ? 3 : 4, pad: n2 ? [5, 6] : i2 ? [4, 8] : [7, 8] }, r2, { r: Et.md, fill: U.gold100, drop: [[0, 2, Ot(Oi[2], 0.35)]] }), Oi = [`#b42e27`, `#a3271f`, `#5a140e`], ki = (e2) => (e2.items?.length ?? 0) + +!!e2.khoa + +!!e2.tuVi + +!!e2.linhThach, Ai = (e2, t2, n2, r2) => Math.max(24, Math.min(Pt(t2), Math.floor((n2 - r2 * (e2 - 1)) / (Math.max(1, e2) * Mt()))));
function ji(e2, t2, n2, r2, i2, a2, o2 = 0) {
  let s2 = e2.r, c2 = H.shop.loaded ? Dn(t2) : 0, l2 = Ri(t2, r2), u2 = i2 || n2 < 150, d2 = Di(s2, n2, i2, `chest-card-${t2.id}`, true), f2 = d2.add(or(s2, { minW: Math.min(n2 - 8, Math.round(n2 * 0.7)), pad: u2 ? [1, 8] : [2, 14] }, `ribbon`)).add(new q(s2, {}, { px: u2 ? s2.fs(`sm`) : X(s2, 17), weight: 800, color: U.navy900, align: `center` }, 1.15, 2, Fi(t2)));
  Lt(f2, u2 ? s2.fs(`sm`) : X(s2, 17), n2 - 30), f2.setWrap(n2 - 30);
  let p2 = Pi(t2, e2.sec()), m2 = i2 ? 9 : 4;
  d2.add(new Er(s2, { justify: `center` }, p2, Ai(Math.max(o2, ki(p2)), u2 ? 30 : 40, n2 - 16, m2), () => n2 - 16, { exact: true, gap: m2 })), d2.add(new K(s2, { grow: 1 }));
  let h2 = d2.add(new q(s2, {}, { px: u2 ? s2.fs(`xs`) : X(s2, 12.5), weight: 700, color: c2 ? U.navy900 : U.rose700, align: `center` }, 1.2, 2, Ii(t2)));
  Lt(h2, u2 ? s2.fs(`xs`) : X(s2, 12.5), n2 - 8), h2.setWrap(n2 - 8);
  let g2 = d2.add(new Y(s2, { minW: n2 - 16 }, { size: i2 ? L.ctl : `md`, variant: l2 || !c2 ? `grey` : a2 ? `danger` : `gold`, disabled: !!l2 || !c2, reason: l2, icon: `tien-ngoc`, text: I(En(t2)) }, () => Li(e2, g2, t2)));
  return e2.bind(() => {
    let n3 = e2.eventAction.at(`ware:${t2.id}`), i3 = Ri(t2, r2);
    g2.set({ busy: n3, disabled: !!i3 || !c2 || e2.eventAction.on && !n3, reason: e2.eventAction.on ? F(`ui.kit.loading`) : i3 });
  }), d2;
}
var Mi = (e2) => w.filter((t2) => t2.event === e2.id && !t2.pass && !t2.passLv), Ni = (e2) => {
  let t2 = Mi(e2);
  return t2.length ? `${+H.shop.loaded}:${H.wallet.ngoc}:${t2.map((e3) => `${Bn(e3)}.${H.shop.buys[ee(e3.id)] ?? 0}`).join(`,`)}` : ``;
}, Pi = (e2, t2) => {
  let n2 = In(e2), r2 = re(e2, R, (e3) => Ar(e3), t2);
  return r2 ? { ...n2, items: [...n2.items ?? [], r2] } : n2;
}, Fi = (e2) => e2.chest ? kn(e2).split(/\s*[·・]\s*/)[0] : kn(e2), Ii = (e2) => {
  let t2 = Dn(e2), n2 = e2.chest?.cap ? Math.max(0, e2.chest.cap - (H.shop.buys[ee(e2.id)] ?? 0)) : -1;
  return e2.chest && H.shop.loaded && !t2 ? n2 === 0 ? F(`ui.activity.chestOutDip`, { cap: I(e2.chest.cap) }) : F(`ui.activity.chestOutDay`) : n2 >= 0 ? F(`ui.activity.chestLeft`, { n: t2, max: e2.limit.n, left: n2, cap: e2.chest.cap }) : F(e2.chest ? `ui.activity.chestLeftDay` : `ui.activity.exchangeLeft`, { n: t2, max: e2.limit.n });
};
function Li(e2, t2, n2, r2 = n2.event ? E[n2.event] : void 0) {
  H.shop.loaded || ut(`shopInfo`, {}), H.walletLoaded || ut(`walletGet`, {});
  let i2 = r2 && N(r2, e2.sec()).from, a2 = () => Math.min(jn(n2), qn(n2), n2.passLv && r2 ? Math.floor(ue(R, r2, e2.sec()) / 100) : 1 / 0), o2 = En(n2), s2 = Vn(`ngoc`), c2 = Math.max(1, Math.min(a2(), Math.floor(s2 / o2))), l2 = Bn(n2), u2 = () => {
    let t3 = r2 && N(r2, e2.sec());
    return Ri(n2, !t3 || t3.live && t3.from === i2);
  }, d2 = u2();
  if (d2) {
    Bt(e2.r.scene, Gt(t2), d2);
    return;
  }
  tn(e2.r.scene, Gt(t2), { title: kn(n2), icon: n2.icon ?? `present`, price: o2, cur: `ngoc`, glyph: `tien-ngoc`, label: F(`ui.money.ngoc`), have: s2, qty: 1, max: c2, confirmLabel: F(`ui.treasure.buy`), lackLabel: F(`ui.liveops.topup`), onlack: () => {
    Vt(), Xe(`topup`, true);
  }, onconfirm: (r3) => {
    let i3 = u2() ?? (En(n2) !== o2 || r3 > a2() || Vn(`ngoc`) < o2 * r3 ? F(`ui.kit.retry`) : void 0);
    if (i3) {
      Vt(), Bt(e2.r.scene, Gt(t2), i3);
      return;
    }
    e2.eventAction.run(() => {
      dt(``, `buy`, 0, In(n2)), ut(`shopBuy`, { entry: n2.id, qty: r3, pay: `ngoc` });
    }, { key: `ware:${n2.id}`, until: () => Bn(n2) !== l2 }), Vt();
  } });
}
function Ri(e2, t2) {
  return pr() ?? (t2 ? H.shop.loaded ? Pn(e2) || void 0 : F(`ui.kit.loading`) : F(`ui.why.evClosed`));
}
function zi(e2, t2, n2, r2, i2) {
  let a2 = Mi(n2);
  a2.length && (H.shop.loaded || ut(`shopInfo`, {}), Bi(e2, t2, a2, r2, i2));
}
function Bi(e2, t2, n2, r2, i2) {
  let a2 = e2.r, o2 = L.short, s2 = L.dev === `phone`;
  if (n2.length > 1) {
    let s3;
    if (L.dev === `desktop`) {
      for (let e3 of t2.kids) e3.measure();
      e2.w.syncFoot(), e2.w.foot.measure(), s3 = e2.w.bodyMax() - Math.max(0, e2.w.root.maxH - 680) - 8 - t2.kids.filter((e3) => e3.shown && !e3.lay.abs).reduce((e3, n3) => e3 + n3.mh + (t2.lay.gap ?? 0), 0) - 4;
    }
    Ei(a2, t2, i2(), n2.length, (e3) => ({ url: `ui/chest-${Math.min(4, e3 + 1)}`, dim: H.shop.loaded && !Dn(n2[e3]) }), (t3, i3) => ji(e2, n2[t3], i3, r2, o2, t3 === n2.length - 1, Math.max(...n2.map((t4) => ki(Pi(t4, e2.sec()))))), s3 ? { room: s3 } : {});
    return;
  }
  let c2 = n2[0], l2 = H.shop.loaded ? Dn(c2) : 0, u2 = Ri(c2, r2), d2 = o2 ? 64 : s2 ? 76 : 112;
  cn(t2, F(`ui.activity.evWares`));
  let f2 = s2 ? t2.add(new K(a2, { dir: `col`, align: `stretch`, gap: 8, pad: [6, 0] })) : t2, p2 = f2.add(new K(a2, { dir: `row`, align: `center`, gap: s2 ? 10 : 20, pad: o2 ? [6, 0] : s2 ? [0, 0] : [10, 0] })), m2 = p2.add(new K(a2, { w: Math.round(d2 * 1.3), h: d2, shrink: 0 }));
  m2.add(new zt(a2, { abs: { x: 0, y: 0 }, w: d2 * 1.3, h: d2 }, (e3, t3, n3, r3) => {
    let i3 = e3.createRadialGradient(n3 / 2, r3 * 0.5, 0, n3 / 2, r3 * 0.5, n3 * 0.55);
    i3.addColorStop(0, `rgba(255,226,140,0.9)`), i3.addColorStop(1, `rgba(255,226,140,0)`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
    let a3 = r3 * 0.78, o3 = r3 * 0.2, s3 = e3.createLinearGradient(0, a3, 0, a3 + o3);
    s3.addColorStop(0, `#d9473a`), s3.addColorStop(1, `#8c1f1b`), e3.fillStyle = s3, e3.beginPath(), e3.ellipse(n3 / 2, a3 + o3 * 0.45, n3 * 0.42, o3 * 0.55, 0, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `#f2cf6b`, e3.lineWidth = 2 * t3, e3.beginPath(), e3.ellipse(n3 / 2, a3 + o3 * 0.3, n3 * 0.4, o3 * 0.38, 0, 0, Math.PI * 2), e3.stroke();
  }));
  let h2 = m2.add(new wt(a2, { abs: { x: d2 * 0.15, y: -d2 * 0.04 }, w: d2, h: d2 * 0.9, shrink: 0 }).src(`ui:pack-day`, P(`ui/pack-day`)));
  H.shop.loaded && !l2 && h2.c.setAlpha(0.5);
  let g2 = p2.add(new K(a2, { dir: `col`, align: `start`, gap: o2 ? 3 : 6, grow: 1, shrink: 1, w: 0, basis0: true }));
  g2.add(or(a2, { shrink: 1 }, `ribbon`)).add(new G(a2, {}, { px: o2 || s2 ? a2.fs(`md`) : X(a2, 24), weight: 900, color: U.navy900 }, Fi(c2))), g2.add(new Er(a2, {}, Pi(c2, e2.sec()), o2 ? 30 : s2 ? 38 : 52, () => Math.max(80, i2() - d2 * 1.3 - (s2 ? 10 : 240))));
  let _2 = c2.limit.per === `ever` && !c2.chest ? `${F(`ui.activity.perRound`, { n: c2.limit.n })} · ` : ``;
  g2.add(new q(a2, {}, { px: o2 || s2 ? a2.fs(`xs`) : X(a2, 15), weight: 700, color: l2 ? U.ink700 : U.rose700 }, 1.2, 2, _2 + Ii(c2))).setWrap(Math.max(80, i2() - d2 * 1.3 - (s2 ? 20 : 300)));
  let v2 = (s2 ? f2 : p2).add(new K(a2, s2 ? { dir: `row`, align: `center`, gap: 10 } : { dir: `col`, align: `stretch`, gap: 8, shrink: 0, w: 200 })).add(new Y(a2, s2 ? { grow: 1 } : {}, { size: o2 ? L.ctl : `lg`, variant: u2 || !l2 ? `grey` : `gold`, disabled: !!u2 || !l2, reason: u2, icon: `tien-ngoc`, text: I(En(c2)) }, () => Li(e2, v2, c2)));
  e2.bind(() => {
    let t3 = e2.eventAction.at(`ware:${c2.id}`), n3 = Ri(c2, r2);
    v2.set({ busy: t3, disabled: !!n3 || !l2 || e2.eventAction.on && !t3, reason: e2.eventAction.on ? F(`ui.kit.loading`) : n3 });
  });
}
function Vi(e2, t2, n2, i2, a2) {
  let o2 = n2.exchange;
  if (!o2) return;
  let s2 = e2.r, c2 = e2.sec(), l2 = He(o2.token), u2 = R, d2 = f[o2.token]?.icon ?? `paper-lantern`, p2 = F(`ui.activity.exchangeDrop`, { pct: Math.round(o2.chance * 100), min: o2.boss[0], max: o2.boss[1] }), m2 = N(n2, c2).from, h2 = o2.offers.map((t3, a3) => {
    let f2 = ie(u2, n2.id, a3), p3 = !!t3.give.items?.some((e3) => Ar(e3.id)), h3 = Mn(o2.token, t3.cost, t3.give), _3 = () => pr() ?? (p3 ? F(`ui.exchange.owned`) : f2 >= t3.limit ? F(`ui.treasure.outOfStock`) : i2 ? !h3 && l2 >= t3.cost ? F(`ui.item.overflowFull`) : void 0 : c2 < m2 ? F(`ui.activity.timeStarts`, { left: ht(m2 - c2) }) : F(`ui.why.evClosed`)), v3 = Math.max(1, Math.min(t3.limit - f2, Math.floor(l2 / t3.cost))), y3 = (r2) => {
      let i3 = N(n2, e2.sec()), s3 = t3.limit - ie(R, n2.id, a3);
      return pr() || !i3.live || i3.from !== m2 || r2 < 1 || r2 > s3 || He(o2.token) < t3.cost * r2 || t3.give.items?.some((e3) => Ar(e3.id)) || !Mn(o2.token, t3.cost * r2, t3.give, r2) ? false : e2.eventAction.run(() => {
        dt(``, `buy`, 0, t3.give), ut(`exchange`, { ev: n2.id, i: a3, qty: r2 });
      }, { key: `${n2.id}:exchange:${a3}`, until: () => ie(R, n2.id, a3) !== f2 || He(o2.token) !== l2 });
    }, b3 = si(t3.give), x3 = t3.give.items?.[0], S2 = t3.give.items?.length === 1 && !t3.give.khoa && !t3.give.linhThach ? x3 : void 0;
    return { kind: fi(x3?.id ?? ``), key: String(a3), id: x3?.id ?? ``, qty: x3?.qty ?? 1, name: ((e3) => e3 ? B.cos(e3) : b3.name)(g(x3?.id ?? ``)), price: { amount: t3.cost, glyph: d2, label: B.item(o2.token), have: l2 }, note: p3 ? `✓ ${F(`ui.festSet.have`)}` : f2 >= t3.limit ? F(`ui.treasure.outOfStock`) : F(`ui.activity.exchangeLeft`, { n: t3.limit - f2, max: t3.limit }), noteTone: p3 ? U.jade700 : void 0, dim: p3 || f2 >= t3.limit, busy: () => e2.eventAction.at(`${n2.id}:exchange:${a3}`), onTap: (n3) => {
      if (p3 || f2 >= t3.limit) return;
      let a4 = x3 && r[g(x3.id) ?? ``]?.slot === `outfit`, c3 = _3();
      tn(s2.scene, Gt(n3), { title: b3.name, ...S2 ? { item: S2.id } : { icon: d2 }, price: t3.cost, glyph: d2, label: B.item(o2.token), have: l2, qty: 1, max: v3, blocked: !!c3 || e2.eventAction.on, why: e2.eventAction.on ? F(`ui.kit.loading`) : c3, confirmLabel: F(`ui.activity.exchangeShort`), ...i2 ? { lackLabel: F(`ui.activity.toField`), onlack: () => {
        Vt(), zn();
      } } : {}, ...a4 || !S2 ? { wide: true, body: (e3, n4, r2, i3) => {
        a4 && e3.add(new K(n4, { dir: `row`, justify: `center` })).add(jr(n4, x3.id, L.short ? 64 : 104, false)), S2 || e3.add(new Er(n4, {}, t3.give, 36, () => i3, { exact: true }));
      } } : {}, onconfirm: (e3) => {
        let t4 = y3(e3);
        Vt(), t4 || Bt(s2.scene, Gt(n3), pr() ?? F(`ui.kit.retry`));
      } });
    } };
  });
  t2.lay.gap = 8;
  let _2 = t2.add(new K(s2, { dir: `row`, align: `center`, justify: `between`, gap: 10, pad: [4, 0, 0, 0] }));
  _2.add(new ln(s2, {}, { glyph: d2, label: B.item(o2.token), amount: l2 })), i2 && _2.add(new Y(s2, {}, { size: L.row, variant: `line`, icon: `crossed-swords`, text: F(`ui.activity.toField`) }, zn)), t2.add(new q(s2, {}, { px: s2.fs(`sm`), weight: 600, color: U.ink700 }, 1.4, 0, p2)).setWrap(a2()), zi(e2, t2, n2, i2, a2);
  let v2 = (e3) => g(e3.id), y2 = h2.filter((e3) => v2(e3)), b2 = vi(y2.map((e3) => v2(e3))) ? y2 : [], x2 = b2.map((e3) => ({ id: v2(e3), ...e3.dim ? { state: e3.note, stateTone: e3.noteTone } : { price: e3.price }, dim: e3.dim, onTap: e3.dim ? void 0 : e3.onTap }));
  b2.length && _i(s2, t2, x2, a2()), mi(s2, t2, a2(), h2.filter((e3) => !b2.includes(e3)), (t3) => e2.bind(t3));
}
var Hi = { warKill: `an-chinh-ta`, tidePts: `wolf-howl`, thuongHoi: `two-coins`, gboss: `crowned-skull`, arenaWin: `sword-clash`, siege: `dia-mach`, tienMinh: `tien-minh`, thanTuong: `than-tuong`, daoHoa: `dao-hoa`, refine: `anvil-impact` }, Ui = (e2) => m.find((t2) => t2.key === e2)?.icon ?? Hi[e2] ?? `scroll-unfurled`;
function Wi(e2, t2, n2, r2, i2) {
  let a2 = qr(t2);
  a2 && Ki(e2, a2, n2, r2, i2);
}
function Gi(e2, t2, n2) {
  let i2 = r[g(t2 ?? ``) ?? ``];
  return !t2 || !i2 || i2.slot !== `frame` || !Ie(`frame/${i2.id}`) ? new Z(e2, t2 && f[t2]?.icon || `present`, Math.round(n2 * 0.6)) : new wt(e2, { w: n2, h: n2 }).src(`ui:frame/${i2.id}`, P(`frame/${i2.id}`));
}
function Ki(e2, t2, n2, i2, a2) {
  let o2 = e2.r, s2 = t2.phone, c2 = n2.tiers ?? [], l2 = Math.floor(a2?.n ?? 0), u2 = c2.at(-1), d2 = c2.find((e3) => e3.need > l2);
  if (!u2 || !t2.head) return;
  let f2 = b.passLv, p2 = !!(a2?.pass && i2 && f2 && u2.need - l2 >= 100), m2 = !a2?.pass && i2 ? Gn(n2) : void 0, h2 = t2.body;
  h2.lay.gap = Q(o2, 10), h2.lay.pad = [Q(o2, 4), 0, Q(o2, 8), 0];
  let _2 = t2.head.corner;
  if (_2.add(new G(o2, {}, { px: o2.fs(`lg`), weight: 800, color: U.navy900 }, An(n2, l2))), a2?.pass) {
    let e3 = _2.add(new K(o2, { dir: `row`, align: `center`, gap: Q(o2, 4) }));
    e3.add(new At(o2, Q(o2, 18), `check-mark`, U.jade500)), e3.add(new G(o2, {}, { px: o2.fs(`sm`), weight: 700, color: U.ink700 }, F(`ui.activity.trackPremium`)));
  }
  let v2 = (n2.premium?.at(-1)?.reward ?? u2.reward).items ?? [], y2 = v2.find((e3) => r[g(e3.id) ?? ``]?.slot === `frame`) ?? v2[0], x2 = t2.head.hero;
  x2.lay.dir = `row`, x2.lay.align = `center`, x2.lay.gap = Q(o2, 8);
  let S2 = x2.add(Gi(o2, y2?.id, Q(o2, s2 ? 44 : 52)));
  y2 && S2.onTap(() => Rn(o2.scene, S2, { item: { uid: ``, id: y2.id, qty: y2.qty, plus: 0, bound: true, aff: [] } })), x2.add(new q(o2, { shrink: 1 }, { px: o2.fs(`md`), weight: 700, color: U.navy900 }, 1.2, 2, [F(`ui.activity.chestTierN`, { n: c2.length }), y2 ? B.item(y2.id).replace(/ (\d+)$/, ` $1`) : ``].filter(Boolean).join(` · `))).setWrap(Math.max(Q(o2, 80), t2.w * 0.66 - Q(o2, s2 ? 60 : 72))), h2.add(new q(o2, {}, { px: o2.fs(`md`), weight: 700, color: U.ink700 }, 1.2, 2, d2 ? `${F(`ui.activity.passNext`)} ${I(d2.need)} · ${F(`ui.activity.lackPts`, { n: I(d2.need - l2) })}` : F(`ui.goal.tierN`, { i: c2.length, n: c2.length }))).setWrap(t2.w), h2.add(new nr(o2, {}, Q(o2, 8), U.jade500)).value = l2 / (d2 ?? u2).need;
  let C2 = L.short ? h2.add(new K(o2, { dir: `row`, align: `start`, gap: Q(o2, 12) })) : h2, w2 = Ji(e2, n2, a2, s2 || L.short);
  L.short ? C2.add(new K(o2, { grow: 1, shrink: 1, w: 0, dir: `col`, align: `stretch` })).add(w2) : h2.add(w2);
  let T2 = L.short ? C2.add(new K(o2, { w: Q(o2, 180), dir: `col`, align: `stretch`, gap: Q(o2, 8), shrink: 0 })) : h2, E2 = n2.challenges ?? [], D2 = E2.filter((e3, t3) => (a2?.ch?.[t3] ?? 0) >= e3.need).length, O2 = () => e2.pending().filter((e3) => e3.k === `event` && e3.ev === n2.id), k2 = T2.add(new K(o2, { dir: L.short ? `col` : `row`, align: `stretch`, gap: Q(o2, 8) })), A2 = k2.add(new Y(o2, {}, { variant: `soft`, size: L.row, icon: `scroll-unfurled`, text: F(`ui.activity.ladderN`, { n: c2.length }) }, () => qi(e2, A2, n2))), j2 = E2.length ? k2.add(new Y(o2, { shrink: 1 }, { variant: `soft`, size: L.row, icon: `crossed-swords`, text: F(`ui.evPass.chLink`, { n: D2, m: E2.length }) }, () => Yi(e2, j2, n2, i2, a2))) : void 0;
  e2.w.scene.data.set(`evPass`, { tiers: () => qi(e2, A2, n2), kc: () => Yi(e2, j2 ?? A2, n2, i2, a2) });
  let M2 = T2.add(new K(o2, { dir: L.short ? `col` : `row`, align: L.short ? `stretch` : `center`, justify: `end`, gap: Q(o2, 8) }));
  if (i2 || O2().length) {
    let t3 = M2.add(new Y(o2, { grow: +!!s2, shrink: 1 }, { variant: `gold`, size: L.ctl, text: `` }, () => {
      O2().length ? ni(e2, O2) : i2 && (Ze.activityTab = `daily`, Xe(`activity`, true));
    }));
    e2.bind(() => {
      let r2 = O2().length, a3 = e2.eventAction.at(`all:${n2.id}`), o3 = r2 ? pr() : void 0;
      t3.set({ text: r2 ? F(`ui.evPass.claimN`, { n: r2 }) : F(`ui.wheel.goActivity`), busy: a3, disabled: !!o3 || e2.eventAction.on && !a3, reason: o3 }), t3.shown = r2 > 0 || i2;
    });
  }
  let ee2 = p2 ? f2 : m2;
  if (ee2) {
    H.shop.loaded || ut(`shopInfo`, {});
    let t3 = M2.add(new Y(o2, { grow: +!!s2, shrink: 1 }, { variant: `line`, size: L.ctl, icon: `tien-ngoc`, text: `${I(En(ee2))} ${F(p2 ? `ui.activity.passLvBuy` : `ui.activity.premiumBuy`)}` }, () => Li(e2, t3, ee2, n2)));
    e2.bind(() => {
      let n3 = e2.eventAction.at(`ware:${ee2.id}`), r2 = pr();
      t3.set({ text: `${I(En(ee2))} ${F(p2 ? `ui.activity.passLvBuy` : `ui.activity.premiumBuy`)}`, busy: n3, disabled: !!r2 || e2.eventAction.on && !n3, reason: r2 });
    });
  }
}
function qi(e2, t2, n2) {
  let r2 = L.narrow, i2 = n2.tiers ?? [];
  Jt(e2.w.scene, Gt(t2), (t3, a2, o2) => {
    let s2 = Yt(o2.scene, r2 ? 380 : 820) - 28;
    t3.add(new q(o2, {}, { px: o2.fs(r2 ? `lg` : `xl`), weight: 800, color: U.navy900 }, 1.2, 0, `${B.event(n2.id)} · ${F(`ui.activity.ladderN`, { n: i2.length })}`)).setWrap(s2);
    let c2 = t3.add(new K(o2, { dir: `col`, align: `stretch` })), l2 = () => te(R, n2, e2.sec()), u2;
    en(c2, () => {
      let t4 = l2();
      return `${ce(n2, e2.sec())?.from}|${t4?.got}|${t4?.pg}|${t4?.pass}|${t4?.n}`;
    }, () => {
      let t4 = u2?.pos;
      u2 = c2.add(Ji({ ...e2, r: o2 }, n2, l2(), r2, true)).kids.find((e3) => e3 instanceof Kt), t4 !== void 0 && u2?.restore(t4);
    });
  }, { width: r2 ? 380 : 820, place: `center` });
}
function Ji(e2, t2, n2, r2, i2 = false) {
  let a2 = e2.r, o2 = t2.tiers ?? [], s2 = n2?.n ?? 0, c2 = (e3, n3) => ({ k: `event`, ev: t2.id, i: e3, ...n3 ? { p: 1 } : {} }), l2 = ce(t2, e2.sec())?.from, u2 = () => ce(t2, e2.sec())?.from === l2, d2 = new yr(a2, {}, { tiers: o2, premium: t2.premium, have: s2, got: n2?.got ?? 0, pg: n2?.pg ?? 0, pass: !!n2?.pass, itemSize: r2 ? 34 : i2 ? 52 : 40, columnMin: r2 ? 92 : i2 ? 118 : 96, labelW: r2 ? 88 : 76, claimText: F(`ui.welfare.claim`), can: (t3, n3) => u2() && e2.can(c2(t3, n3)), onclaim: (n3, r3) => {
    let i3 = c2(n3, r3), o3 = pr();
    if (o3) {
      Bt(a2.scene, Gt(d2), o3);
      return;
    }
    u2() && !e2.eventAction.on && e2.can(i3) && e2.eventAction.run(() => mr(i3), { key: `${t2.id}:${n3}:${+r3}`, until: () => !u2() || !e2.can(i3) });
  }, busy: (n3, r3) => e2.eventAction.at(`${t2.id}:${n3}:${+r3}`), label: (e3) => I(e3) });
  return d2.kids[0].lay.shrink = 0, yn(d2, () => {
    d2.c.setAlpha(e2.eventAction.on ? 0.85 : 1);
  }), d2;
}
function Yi(e2, t2, n2, r2, i2) {
  let a2 = L.dev === `phone`, o2 = n2.challenges ?? [], s2 = o2.filter((e3, t3) => (i2?.ch?.[t3] ?? 0) >= e3.need).length, c2 = 660 / Ge();
  Jt(e2.w.scene, Gt(t2), (t3, n3, l2) => {
    let u2 = (e3) => Q(l2, e3) * Ke(), d2 = (e3) => kr(l2, e3);
    t3.lay.gap = 0, t3.add(new G(l2, { pad: [0, 0, u2(a2 ? 4 : 3), 0] }, { px: d2(a2 ? 19.5 : 31.4), weight: 800, color: U.navy900, align: `center` }, F(`ui.evPass.chHead`))).lay.align = `center`;
    let f2 = t3.add(new G(l2, { pad: [0, 0, u2(12), 0] }, { px: d2(a2 ? 10.3 : 18.2), weight: 600, color: `#7a7f8c`, align: `center` }, F(`ui.evPass.chSub`, { pts: o2[0]?.pts ?? 0, n: s2, m: o2.length })));
    f2.lay.align = `center`;
    let p2 = t3.add(new K(l2, { dir: `col`, align: `stretch` }));
    o2.forEach((e3, t4) => {
      let n4 = i2?.ch?.[t4] ?? 0, s3 = n4 >= e3.need, c3 = !s3 && r2 ? Fn[e3.key] : void 0, f3 = Ui(e3.key), m3 = p2.add(new K(l2, { dir: `row`, align: `center`, gap: u2(a2 ? 9 : 16), minH: u2(a2 ? 36 : 47), pad: [u2(a2 ? 2 : 3), 0] }));
      m3.add(new W(l2, { w: u2(a2 ? 30 : 43), h: u2(a2 ? 30 : 43), shrink: 0, dir: `row`, align: `center`, justify: `center` }, `ev-kc-tile-${Math.round(u2(a2 ? 30 : 43))}`, { ...Ct.white, r: u2(a2 ? 5 : 7) })).add(new Z(l2, f3, Math.round(u2(a2 ? 25 : 34)))), m3.add(new wn(l2, { grow: 1, shrink: 1 }, { px: d2(a2 ? 10.8 : 16.5), weight: 700, color: U.navy900 }, F(`ui.pass.ch.${e3.key}`), 1.15)), m3.add(new K(l2, { dir: `row`, justify: `end`, minW: u2(a2 ? 55 : 86), shrink: 0 })).add(new G(l2, {}, { px: d2(a2 ? 10.8 : 16.5), weight: 700, color: U.navy900 }, `${I(n4)}/${I(e3.need)}`)), m3.add(new nr(l2, { w: u2(a2 ? 61 : 118.5), shrink: 0 }, u2(a2 ? 6.5 : 11), U.jade500)).value = n4 / e3.need;
      let h3 = m3.add(new K(l2, { dir: `row`, align: `center`, justify: `end`, gap: u2(a2 ? 3 : 4), minW: u2(a2 ? 39 : 76), shrink: 0 }));
      if (s3) h3.add(new At(l2, Math.round(u2(a2 ? 13 : 22)), `check-mark`, U.jade500)), h3.add(new G(l2, {}, { px: d2(a2 ? 11 : 17), weight: 800, color: U.jade600 }, `+${e3.pts}`));
      else if (c3) {
        let e4 = h3.add(new Y(l2, {}, { variant: `line`, text: F(`ui.activity.go`), px: d2(a2 ? 12.5 : 17.5), dims: { w: u2(a2 ? 39 : 75) } }, () => {
          Vt(), c3();
        }));
        e4.lay.h = u2(a2 ? 22 : 31);
      } else h3.add(new G(l2, {}, { px: d2(a2 ? 12 : 17), weight: 700, color: U.ink500 }, `+${e3.pts}`));
      t4 < o2.length - 1 && p2.add(new W(l2, { h: 1 }, `ev-kc-sep`, { r: 0, fill: `rgba(20,36,74,0.08)` }));
    });
    let m2 = t3.add(new q(l2, { pad: [u2(a2 ? 8 : 10), 0, 0, 0] }, { px: d2(a2 ? 10 : 15), weight: 500, color: U.ink500, align: `center` }, 1.3, 0, F(`ui.pass.chNote`, { pct: Math.round(oe * 100) })));
    m2.lay.align = `center`;
    let h2 = Yt(e2.w.scene, c2) - 28;
    Lt(m2, d2(a2 ? 10 : 15), h2, 0.8), m2.setWrap(h2);
  }, { width: c2, place: `center`, closeSize: a2 ? 29 : 40, closeAt: { r: a2 ? 5 : 8, y: a2 ? 3 : 4 } });
}
function Xi(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = Q(e2, 18), c2 = Q(e2, 5), l2 = o2.have(), u2 = o2.tiers.map((e3) => e3.need), d2 = t2.add(new zt(e2, { abs: { x: 0, y: r2 }, w: n2, h: s2 }, (e3, t3, n3, r3) => {
    let o3 = n3 / i2, s3 = r3 / 2, d3 = c2 * t3, f2 = Tr(u2, l2) * u2.length - a2, p2 = o3 / 2, m2 = n3 - p2, h2 = Math.max(p2, Math.min(m2, f2 * o3));
    e3.lineCap = `round`;
    let g2 = (n4, r4) => {
      e3.strokeStyle = r4, e3.lineWidth = 3 * t3, e3.beginPath(), e3.moveTo(p2, s3), e3.lineTo(n4, s3), e3.stroke();
    };
    g2(m2, U.sky300), h2 > p2 && g2(h2, U.jade500);
    for (let n4 = 0; n4 < i2; n4++) e3.fillStyle = `#ffffff`, e3.strokeStyle = u2[a2 + n4] <= l2 ? U.jade600 : U.sky500, e3.lineWidth = 2 * t3, e3.beginPath(), e3.arc((n4 + 0.5) * o3, s3, d3, 0, Math.PI * 2), e3.fill(), e3.stroke();
  }));
  yn(d2, () => {
    l2 = o2.have(), u2 = o2.tiers.map((e3) => e3.need), d2.update(`${a2}|${i2}|${l2}|${u2.join(`,`)}`);
  });
}
function Zi(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = L.short, c2 = (t3) => Q(e2, t3), l2 = o2 ? a2 - i2 : 2, u2 = o2 ? 0 : c2(6), d2 = c2(6), f2 = (r2 - u2 * (l2 - 1)) / l2 - d2 * 2, p2 = t2.add(new mn(e2, { w: r2 }, { cols: l2, gap: u2, rowGap: u2 })), m2 = c2(s2 ? 23 : 29), h2 = c2(18);
  for (let t3 = i2; t3 < a2; t3++) {
    let r3 = n2.tiers[t3], i3 = p2.add(new W(e2, { dir: `col`, align: `center`, gap: c2(4), pad: [c2(4), d2, c2(s2 ? 2 : 8), d2] }, o2 ? `` : `event-journey-cell`, o2 ? null : { r: Et.md, border: [1, U.sky200] }));
    en(i3, () => `${n2.received(t3)}|${n2.ready(t3)}`, () => {
      let a3 = n2.received(t3), l3 = !a3 && n2.ready(t3), u3 = i3.add(new K(e2, { h: m2, dir: `row`, align: `center`, justify: `center`, gap: c2(4) })).add(new W(e2, { dir: `row`, pad: [c2(2), c2(12)] }, l3 || r3.hero ? `event-journey-ready` : `event-journey-tier`, { r: Et.pill, fill: l3 || r3.hero ? U.gold200 : U.sky100 })).add(new G(e2, {}, { px: e2.fs(`md`), weight: 800, color: U.navy900 }, r3.short));
      o2 && i3.add(new K(e2, { h: h2 - c2(4) }));
      let d3 = c2(s2 ? 36 : 44), p3 = i3.add(new K(e2, { w: f2, dir: `col`, align: `center`, minH: c2(s2 ? 39 : 48) })), g2 = l3 ? p3.add(vr(e2, d3 * 1.35, U.gold400)) : void 0;
      g2 && (g2.lay.abs = { x: (f2 - (g2.lay.w ?? 0)) / 2, y: -c2(8) });
      let _2 = l3 ? () => {
        if (n2.busy(t3) || n2.blocked(t3) || !n2.ready(t3)) return;
        let r4 = pr();
        if (r4) {
          Bt(e2.scene, Gt(p3), r4);
          return;
        }
        n2.claim(t3);
      } : void 0, v2 = p3.add(new Er(e2, { justify: `center` }, r3.reward, d3, () => f2, { exact: true, onclaim: _2 }));
      a3 && (v2.c.setAlpha(0.7), v2.measure(), p3.add(new ii(e2, c2(16), { abs: { r: (f2 - v2.mw) / 2, b: 0 } })));
      let y2 = i3.add(new q(e2, {}, { px: e2.fs(`sm`), weight: 700, color: a3 ? U.jade700 : l3 ? U.gold800 : U.ink700, align: `center` }, 1.2, 0, ``));
      y2.setWrap(f2), yn(y2, () => {
        if (u3.text = r3.short, a3) {
          y2.text = F(`ui.welfare.got`);
          return;
        }
        if (l3) {
          let e4 = n2.busy(t3), r4 = n2.blocked(t3), i4 = !!pr();
          y2.text = F(i4 ? `ui.kit.offline` : e4 ? `ui.kit.loading` : r4 ? `ui.companion.waitAction` : `ui.welfare.claim`), g2 && (g2.shown = !e4 && !r4 && !i4);
          return;
        }
        let e3 = r3.need - n2.have();
        y2.text = n2.live && e3 > 0 ? F(`ui.goal.more`, { n: n2.left(e3) }) : (n2.live ? n2.gate?.() : void 0) ?? F(`ui.welfare.notReached`);
      });
    });
  }
  o2 && Xi(e2, p2, r2, m2 + c2(6), l2, i2, n2);
}
function Qi(e2, t2, n2, r2) {
  let i2 = (t3) => Q(e2, t3), a2 = t2.add(new K(e2, { dir: `col`, align: `stretch`, gap: i2(4) })), o2 = a2.add(new q(e2, {}, { px: e2.fs(`md`), weight: 800, color: U.navy900 }, 1.2, 0, ``));
  o2.setWrap(r2);
  let s2 = a2.add(new nr(e2, {}, i2(14), U.jade500)), c2 = n2.detail && a2.add(new q(e2, {}, { px: e2.fs(`sm`), color: U.ink700 }, 1.25, 0, ``));
  c2?.setWrap(r2), yn(a2, () => {
    let e3 = n2.have(), t3 = n2.tiers.find((t4) => t4.need > e3), r3 = t3 ?? n2.tiers.at(-1);
    o2.text = n2.toward?.(r3.need) ?? (t3 ? `${n2.head()} / ${n2.value(r3.need)}` : n2.head()), s2.value = r3.need > 0 ? e3 / r3.need : 1, c2 && (c2.text = n2.detail(), c2.shown = !!c2.text);
  });
}
function $i(e2, t2, n2, r2) {
  if (!n2.tiers.length) return;
  let i2 = e2.r, a2 = e2.inner(), o2 = n2.tiers.length, s2 = (e3) => Q(i2, e3), c2 = { LC: s2, FC: (e3) => kr(i2, e3) }, l2 = L.narrow && !L.short, u2 = n2.tiers.findIndex((e3, t3) => n2.ready(t3)), d2 = n2.tiers.every((e3, t3) => n2.received(t3)), f2 = t2.add(new K(i2, { dir: `col`, align: `stretch`, gap: s2(L.short ? 5 : 9) }));
  Qi(i2, f2, n2, a2);
  let p2 = new K(i2, { dir: `row`, align: `center`, justify: `center`, gap: s2(8) }), m2 = new K(i2, { dir: `col`, align: `center`, gap: s2(4) });
  if (d2) m2.add(Qr(i2, c2, `done`, F(`ui.activity.allClaimed`, { n: o2 }), void 0, a2));
  else if (n2.soon) {
    let t3 = m2.add(Qr(i2, c2, `soon`, ti(n2.opens), () => ri(n2.opens - e2.sec()), a2));
    yn(t3, () => {
      e2.sec(), t3.refresh();
    });
  } else if (n2.claimTo && u2 >= 0) {
    let t3 = n2.claimTo, r3 = m2.add(Qr(i2, c2, `left`, () => $r(t3 - e2.sec()), void 0, a2));
    yn(r3, () => {
      e2.sec(), r3.refresh();
    });
    let o3 = p2.add(new Y(i2, {}, { size: L.ctl, variant: `gold`, text: F(`ui.activity.claimN`, { n: n2.tiers.filter((e3, t4) => n2.ready(t4)).length }) }, n2.claimAll));
    yn(o3, () => {
      let t4 = n2.allBusy(), r4 = pr();
      o3.set({ busy: t4, disabled: !!r4 || e2.eventAction.on && !t4, reason: r4 });
    });
  } else n2.go && p2.add(new Y(i2, {}, { size: L.ctl, variant: `gold`, text: n2.go.label, icon: n2.go.icon }, n2.go.onclick));
  let h2 = p2.add(new Y(i2, {}, { variant: `soft`, size: L.ctl, icon: `scroll-unfurled`, text: F(`ui.activity.ladderN`, { n: o2 }) }, () => {
    let e3 = Yt(i2.scene, 560) - 28;
    Jt(i2.scene, Gt(h2), (t3, i3, a3) => {
      t3.add(new q(a3, {}, { px: a3.fs(`lg`), weight: 800, color: U.navy900 }, 1.25, 0, B.event(r2))).setWrap(e3), Qi(a3, t3, n2, e3), Zi(a3, t3, n2, e3, 0, o2, false);
    }, { place: `center`, width: 560, cloud: false });
  }));
  (l2 || L.short) && (m2.kids.length && f2.add(m2), f2.add(p2));
  let g2 = f2.add(new K(i2, { dir: `col`, align: `stretch` })), _2 = () => {
    let e3 = n2.have(), t3 = n2.tiers.findIndex((t4) => t4.need > e3), r3 = t3 < 0 ? o2 - 1 : t3, i3 = n2.tiers.findIndex((e4, t4) => n2.ready(t4)), a3 = i3 >= 0 ? i3 : r3 - 1;
    return Math.max(0, Math.min(o2 - 4, Math.max(r3 - 3, Math.min(a3, r3))));
  };
  en(g2, () => String(_2()), () => {
    let e3 = _2();
    Zi(i2, g2, n2, a2, e3, Math.min(o2, e3 + 4), !l2);
  }), !l2 && !L.short && (m2.kids.length && f2.add(m2), f2.add(p2));
}
var ea = (e2) => {
  let t2 = e2.mult, n2 = [];
  return t2?.tuVi && n2.push({ icon: `lightning-helix`, value: `+${I(Math.round((t2.tuVi - 1) * 100))}%`, label: F(`ui.money.tuVi`) }), t2?.linhThach && n2.push({ icon: Xn.linhThach, value: `×${I(t2.linhThach)}`, label: F(`ui.money.linhThach`) }), t2?.drop && n2.push({ icon: `open-treasure-chest`, value: `×${I(t2.drop)}`, label: F(`ui.activity.multDropName`) }), n2;
};
function ta(e2, t2, n2, r2, i2) {
  let a2 = e2.r;
  t2.lay.gap = Q(a2, 12);
  let o2 = t2.add(new K(a2, { dir: L.narrow && !L.short ? `col` : `row`, align: `center`, justify: `center`, gap: Q(a2, 16), pad: [Q(a2, 12), 0] }));
  for (let t3 of ea(n2)) {
    let r3 = o2.add(new K(a2, { dir: `row`, align: `center`, gap: Q(a2, 8), shrink: 1 }));
    r3.add(new Z(a2, t3.icon, Q(a2, L.short ? 32 : 44)));
    let i3 = r3.add(new K(a2, { dir: `col`, align: `start`, gap: Q(a2, 3) }));
    i3.add(new G(a2, {}, { px: a2.fs(`x2`), weight: 800, color: Dt.value }, t3.value)), i3.add(new q(a2, {}, { px: a2.fs(`md`), weight: 600, color: Dt.sub }, 1.2, 0, t3.label)).setWrap(e2.inner() / (L.narrow && !L.short ? 1 : ea(n2).length) - Q(a2, 70));
  }
  t2.add(new K(a2, { dir: `row`, justify: `center`, pad: [0, 0, Q(a2, 8), 0] })).add(new Y(a2, {}, { size: L.ctl, variant: `gold`, icon: `crossed-swords`, text: F(`ui.activity.toField`), disabled: !r2, reason: r2 ? void 0 : i2 }, zn));
}
var na = (e2, t2) => !e2.utility && e2.live && e2.to - t2 <= 1728e5, ra = (e2, t2) => e2.ready ? `claim` : e2.utility ? `live` : e2.live ? na(e2, t2) ? `ending` : `live` : e2.from > t2 ? `soon` : `closed`, ia = (e2, t2) => e2.ready ? 0 : e2.utility ? 3 : e2.live ? na(e2, t2) ? 1 : 2 : 4, aa = (e2, t2) => e2.filter((e3) => ra(e3, t2) !== `soon`).sort((e3, n2) => ia(e3, t2) - ia(n2, t2) || e3.to - n2.to || e3.id.localeCompare(n2.id)), oa = (e2, t2) => e2.map((e3) => `${e3.id}:${+na(e3, t2)}`).join(`|`), sa = (e2, t2) => na(e2, t2) ? e2.now?.().time ?? e2.time : ``, ca = () => {
  let e2 = L.dev === `phone` && !L.short, t2 = L.short ? 0.72 : 1;
  return e2 ? { w: 0, h: 33, medal: 26, mx: 3.5, tx: 32, px: 12, gap: 5, r: 9, pr: 9, dot: 8.5 } : { w: 227 * t2, h: 46 * t2, medal: 36 * t2, mx: 4, tx: 48 * t2, px: 14 * t2, gap: 8 * t2, r: 12 * t2, pr: 10, dot: 10.5 * t2 };
}, la = (e2) => Q(e2, ca().w), ua = () => R, da = false, fa = () => L.dev === `phone` || da, pa = (e2) => R.pets?.event?.day === a(e2.sec()) ? R.pets.event : void 0, ma = () => {
  ot.view = `pet`, Xe(`companion`, true);
}, ha = { kill: `crossed-swords`, daily: `scroll-unfurled`, boss: `crowned-skull`, worldBoss: `daemon-skull`, tide: `drum` }, ga = [`growth`, `skills`, `gear`, `rare`], _a = (e2) => JSON.stringify([He(o), He(_), R.pets?.event, R.pets?.out, R.pets?.list.length, S(ua()), e2.ui.fairTab, e2.ui.fairGroup, e2.ui.fairSel]);
function va(e2, t2) {
  if (!D(ua())) return ma();
  if (t2 === `kill`) return zn();
  if (t2 === `tide` && (tt.msg ?? O(e2.sec())).phase !== `live`) {
    Kn();
    return;
  }
  Fn[t2]?.();
}
function ya(e2, t2, n2, r2) {
  let i2 = e2.w.scene.scale;
  da = L.dev === `tablet` && (e2.inner() < 640 || i2.height > i2.width);
  let a2 = e2.r, o2 = fa() || e2.inner() < 610, s2 = L.narrow && !L.short, c2 = t2.add(new K(a2, { dir: s2 ? `col` : `row`, align: s2 ? `stretch` : `center`, justify: `between`, gap: 8 }));
  c2.add(new an(a2, { shrink: 1 }, [[`missions`, F(`ui.petFair.missions`)], [`shop`, F(`ui.petFair.shop`)]], e2.ui.fairTab, (t3) => {
    e2.ui.fairTab = t3, e2.w.body.toStart();
  }, { size: L.short ? `sm` : `md`, scroll: L.short || s2 }));
  let l2 = c2.add(new K(a2, { dir: `row`, align: `center`, justify: s2 ? `end` : `start`, gap: 6, shrink: 1 }));
  l2.add(new q(a2, { shrink: 1 }, { px: L.narrow ? a2.fs(`sm`) : X(a2, 15), weight: 700, color: U.navy800 }, 1.2, 2, B.item(_))), l2.add(new Z(a2, `van-thu-lenh`, L.short ? 18 : 24)), l2.add(new G(a2, {}, { px: L.narrow ? a2.fs(`md`) : X(a2, 18), weight: 900, color: U.navy900 }, I(He(_))));
  let u2 = e2.ui.fairTab === `shop` && L.short && !o2;
  u2 && t2.add(Sa(e2, e2.inner()));
  let d2 = t2.add(o2 ? new K(a2, { dir: o2 ? `col` : `row`, align: `stretch`, gap: 14, grow: 1 }) : new Fr(a2, { dir: `row`, align: `stretch`, gap: L.short ? 8 : 14, grow: 1 }, () => {
    if (e2.w.syncFoot(), e2.w.foot.measure(), u2) return Math.max(160, e2.w.bodyMax(d2));
    let n3 = t2.kids.filter((e3) => e3 !== d2);
    return Math.max(160, e2.w.bodyMax(d2) - n3.reduce((e3, t3) => e3 + t3.mh, 0) - (t2.lay.gap ?? 0) * n3.length);
  })), f2 = new K(a2, { dir: `col`, align: `stretch`, gap: 8, ...o2 ? {} : { grow: 0.56, shrink: 1, w: 0, basis0: true } }), p2 = new K(a2, { dir: `col`, align: `stretch`, gap: 6, ...o2 ? {} : { grow: 0.44, shrink: 1, w: 0, basis0: true } });
  if (o2) d2.add(p2), d2.add(f2);
  else {
    let t3 = d2.add(new Kt(a2, { grow: 0.56, shrink: 1, w: 0, basis0: true }, { content: { dir: `col`, align: `stretch` } })), n3 = `${e2.ui.fairTab}:${e2.ui.fairGroup}`;
    t3.restore(e2.ui.fairScroll), t3.c.once(`destroy`, () => {
      e2.ui.fairScroll = n3 === `${e2.ui.fairTab}:${e2.ui.fairGroup}` ? t3.pos : 0;
    }), f2.lay.grow = 0, delete f2.lay.w, delete f2.lay.basis0, t3.content.add(f2), d2.add(p2);
  }
  let m2 = () => o2 ? e2.inner() : (e2.inner() - (d2.lay.gap ?? 0)) * 0.56;
  e2.ui.fairTab === `missions` ? (ba(e2, p2, n2, r2), xa(e2, f2, r2, m2)) : (u2 || (fa() ? p2 : f2).add(Sa(e2, m2())), Ca(e2, f2, p2, n2, r2, m2));
}
function ba(e2, t2, n2, r2) {
  let i2 = e2.r, a2 = fa() || L.short, s2 = He(o), c2 = r2 ? te(ua(), n2, e2.sec())?.n ?? 0 : 0, d2 = t2.add(new rr(i2, { dir: `col`, align: `center`, justify: `center`, gap: 6, pad: a2 ? [8, 10] : [12, 10], grow: +!a2, minH: fa() ? 180 : L.short ? 100 : 170 }));
  d2.add(new bn(i2, { abs: { x: 0, y: 0 } }, { url: P(`art/pet-god-court`), under: (e3, t3, n3) => {
    e3.fillStyle = `#ffffff`, e3.fillRect(0, 0, t3, n3);
  }, over: on, key: `pet-god-court`, focus: [0.5, 0.74] })), d2.add(new Z(i2, f[o].icon, fa() ? 96 : L.short ? 48 : 96));
  let p2 = d2.add(new K(i2, { dir: `col`, align: `center`, gap: a2 ? 2 : 5, ...a2 ? { grow: 1, shrink: 1 } : {} }));
  p2.add(new G(i2, {}, { px: i2.fs(`xl`), weight: 900, color: U.gold800 }, F(`ui.petGod.ev.pageCount`, { n: I(s2), max: 100 }))), p2.add(new wn(i2, { maxW: (t2.lay.basis0 ? (e2.inner() - 14) * 0.44 : e2.inner()) - 28 }, { px: i2.fs(`sm`), weight: 800, color: U.ink900, align: `center` }, F(`ui.petGod.ev.goal`), 1.2));
  let m2 = p2.add(new K(i2, { dir: `row`, gap: a2 ? 4 : 8, justify: `center` }));
  m2.lay.gap = a2 ? 4 : 8, u.forEach((t3) => {
    let n3 = L.touch ? J(i2, 32, 36) : 44, r3 = m2.add(new K(i2, { w: n3, h: n3, dir: `row`, align: `center`, justify: `center` }));
    r3.add(new Z(i2, l[t3].icon, fa() ? 32 : 40)), r3.onTap(() => Wr(e2, r3, void 0, t3));
  });
  let h2 = t2.add(new K(i2, { dir: `col`, align: `stretch`, gap: 4 })), g2 = h2.add(new K(i2, { dir: `row`, align: `center`, justify: `between`, gap: 4 }));
  g2.add(new G(i2, {}, { px: a2 ? i2.fs(`sm`) : X(i2, 16), weight: 800, color: U.navy900 }, F(`ui.petGod.ev.round`, { n: Math.min(c2, n2.tiers.at(-1).need), max: n2.tiers.at(-1).need })));
  let _2 = n2.tiers, v2 = _2.length, y2 = h2.add(new K(i2, { dir: `row`, align: `end` }));
  _2.forEach((e3) => {
    let t3 = e3.reward.items?.find((e4) => e4.id === `thanThuTanTrang`)?.qty ?? 0, n3 = y2.add(new K(i2, { dir: `row`, align: `center`, justify: `center`, gap: 3, grow: 1, shrink: 1, w: 0 }));
    n3.add(new Z(i2, f[o].icon, a2 ? 24 : 32)), n3.add(new G(i2, {}, { px: a2 ? i2.fs(`sm`) : X(i2, 16), weight: 900, color: U.navy900 }, `+${t3}`));
  });
  let b2 = a2 ? 9 : 12, x2 = (e3) => (e3 + 0.5) / v2, S2 = (() => {
    let e3 = _2.findIndex((e4) => e4.need > c2);
    if (e3 < 0) return 1;
    let t3 = e3 ? x2(e3 - 1) : 0, n3 = x2(e3), r3 = e3 ? _2[e3 - 1].need : 0;
    return t3 + (n3 - t3) * (c2 - r3) / Math.max(1, _2[e3].need - r3);
  })();
  h2.add(new zt(i2, { h: b2 * 2 + 4 }, (e3, t3, n3, r3) => {
    let i3 = r3 / 2, o2 = (a2 ? 6 : 8) * t3;
    e3.lineCap = `round`, e3.lineWidth = o2, e3.strokeStyle = `#dfe5ee`, e3.beginPath(), e3.moveTo(o2 / 2, i3), e3.lineTo(n3 - o2 / 2, i3), e3.stroke(), e3.strokeStyle = U.jade500, e3.beginPath(), e3.moveTo(o2 / 2, i3), e3.lineTo(Math.max(o2 / 2, n3 * S2), i3), e3.stroke(), _2.forEach((r4, a3) => {
      let o3 = n3 * x2(a3), s3 = c2 >= r4.need, l2 = (b2 - 1) * t3;
      e3.fillStyle = s3 ? U.jade500 : `#ffffff`, e3.beginPath(), e3.arc(o3, i3, l2, 0, Math.PI * 2), e3.fill(), e3.lineWidth = 2 * t3, e3.strokeStyle = s3 ? `#ffffff` : `#b7c1d3`, e3.stroke(), s3 && (e3.strokeStyle = `#ffffff`, e3.lineWidth = 2.4 * t3, e3.beginPath(), e3.moveTo(o3 - l2 * 0.45, i3), e3.lineTo(o3 - l2 * 0.1, i3 + l2 * 0.38), e3.lineTo(o3 + l2 * 0.5, i3 - l2 * 0.38), e3.stroke());
    });
  }, 0, () => `fair-round|${c2}|${a2}`));
  let C2 = h2.add(new K(i2, { dir: `row` }));
  _2.forEach((e3) => C2.add(new K(i2, { dir: `row`, justify: `center`, grow: 1, shrink: 1, w: 0 })).add(new G(i2, {}, { px: a2 ? i2.fs(`sm`) : X(i2, 14), weight: 700, color: c2 >= e3.need ? U.jade700 : U.ink700 }, F(`ui.petGod.ev.match`, { n: e3.need })))), g2.add(new un(i2, {}, F(`ui.companion.god.title`), [[`calendar`, F(`ui.petGod.ev.paused`)], [`drum`, F(`ui.petGod.ev.qualification`, { n: k[0].pts })], [`present`, F(`ui.petGod.ev.auto`)], [`hourglass`, F(`ui.petFair.permanent`)]]));
}
function xa(e2, t2, r2, i2) {
  let a2 = e2.r, o2 = pa(e2), s2 = D(ua()), c2 = S(ua()), l2 = n.reduce((e3, t3) => e3 + t3.give, 0), u2 = n.reduce((e3, t3, n2) => e3 + ((o2?.got ?? 0) & 1 << n2 ? t3.give : 0), 0), f2 = !L.short && !L.narrow, p2 = t2.add(or(a2, { dir: `row`, align: `center`, justify: `start`, gap: 10, pad: L.short ? [3, 8] : [5, 14] }));
  p2.add(new Z(a2, `van-thu-lenh`, L.short ? 22 : 30)), p2.add(new K(a2, { dir: `row`, align: `center`, gap: 4, shrink: 0 })).add(new G(a2, {}, { px: f2 ? X(a2, 18) : a2.fs(`lg`), weight: 800, color: U.navy900 }, F(`ui.petFair.daily`, { n: I(u2), max: I(l2) }))), p2.add(new nr(a2, { grow: 1, shrink: 1, w: 0 }, L.short ? 8 : 14, U.gold500)).value = u2 / l2;
  let m2 = t2.add(new K(a2, { dir: `row`, align: `center`, gap: 6 }));
  m2.add(new wn(a2, { grow: 1 }, { px: a2.fs(`sm`), weight: 700, color: s2 ? U.ink700 : U.rose700 }, r2 ? c2 < 9 ? F(`ui.petFair.startAt`, { realm: B.level(9) }) : F(s2 ? `ui.petFair.huntHint` : `ui.petFair.follow`) : F(`ui.petFair.closed`), 1.2)), m2.add(new un(a2, {}, F(`ui.petFair.missions`), [[`wolf-howl`, F(`ui.petFair.huntHint`)], [`horned-skull`, F(`ui.petFair.qualify`)], [`hourglass`, F(`ui.petFair.resets`)], [`van-thu-lenh`, F(`ui.petFair.earnedOnly`)]]));
  let h2 = t2.add(new K(a2, { dir: `col`, align: `stretch`, gap: L.short ? 4 : 6, grow: 1 }));
  if (n.forEach((t3, n2) => {
    let s3 = o2?.n?.[n2] ?? 0, c3 = s3 >= t3.need, l3 = !c3 && r2 ? () => va(e2, t3.key) : void 0, u3 = L.short ? 34 : L.narrow ? 44 : 60, d2 = h2.add(new W(a2, { dir: `row`, align: `center`, gap: L.short ? 8 : 12, pad: L.short ? [3, 8] : [5, 12, 5, 6], minH: L.short ? 44 : L.narrow ? 56 : 68 }, c3 ? `fair-task-done` : `fair-task`, { r: Et.lg, fill: c3 ? [[0, `#f3fbf2`], [1, `#e6f6e4`]] : [[0, `#ffffff`], [1, `#fbf7ee`]], border: [1, c3 ? `#cfe9cb` : `#ece3cf`], drop: [[1, 0, `rgba(20,30,60,0.06)`]] }));
    l3 && d2.onTap(l3), d2.add(new gn(a2, {}, { size: u3, tone: c3 ? `blue` : `gold`, icon: ha[t3.key], iconSize: Math.round(u3 * 0.72) }));
    let p3 = d2.add(new K(a2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, w: 0 }));
    p3.add(new q(a2, {}, { px: f2 ? X(a2, 16) : a2.fs(`md`), weight: 800, color: U.navy900 }, 1.2, 2, t3.key === `tide` ? F(`ui.petFair.task.tide`, { n: k[0].pts }) : F(`ui.petFair.task.${t3.key}`))).setWrap(Math.max(80, i2() - u3 - 200));
    let m3 = p3.add(new K(a2, { dir: `row`, align: `center`, gap: 8 }));
    m3.add(new nr(a2, { grow: 1, shrink: 1, w: 0 }, L.short ? 6 : 9, c3 ? U.jade500 : U.gold500)).value = s3 / t3.need, m3.add(new G(a2, { shrink: 0 }, { px: f2 ? X(a2, 14) : a2.fs(`sm`), weight: 700, color: U.navy800 }, `${I(s3)}/${I(t3.need)}`));
    let g3 = d2.add(new K(a2, { dir: `row`, align: `center`, gap: 4, shrink: 0 }));
    g3.add(new Z(a2, `van-thu-lenh`, L.short ? 18 : 26)), g3.add(new G(a2, {}, { px: f2 ? X(a2, 18) : a2.fs(`lg`), weight: 900, color: U.navy900 }, F(`ui.petFair.reward`, { n: t3.give })));
    let _2 = L.short ? 30 : L.narrow ? 36 : 44;
    c3 ? d2.add(new W(a2, { w: _2, h: _2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `fair-task-ok`, { r: Et.pill, radial: { cx: 0.4, cy: 0.35, stops: [[0, `#8ff0a8`], [1, U.jade600]] }, border: [2, `#ffffff`], drop: [[1, 0, `rgba(20,30,60,0.2)`]] })).add(new At(a2, Math.round(_2 * 0.6), `check-mark`, `#ffffff`)) : l3 && d2.add(new Tn(a2, {}, `right`, l3, { size: _2, tone: `gold` }));
  }), L.touch && !L.narrow) {
    t2.add(new K(a2, { grow: 1, minH: 12 })), t2.add(new G(a2, {}, { px: a2.fs(`sm`), weight: 800, color: U.ink900 }, F(`ui.petFair.shop`)));
    let n2 = t2.add(new mn(a2, {}, { cols: 3, gap: 6, width: i2 }));
    for (let t3 of [3, 5, 21]) {
      let r3 = d[t3];
      n2.add(new Mr(a2, { key: `fair:${t3}`, id: r3.id, cost: r3.cost, qty: r3.qty, held: false, out: false, note: ``, ask: () => {
      } }, { glyph: `van-thu-lenh`, have: He(_) }, false, () => {
        e2.ui.fairTab = `shop`, e2.ui.fairGroup = r3.group, e2.ui.fairSel = t3;
      }));
    }
  }
  let g2 = e2.eventFoot.add(new Y(a2, {}, { variant: `line`, size: L.ctl, text: F(`ui.petGod.ev.open`) }, () => Wr(e2, g2))), v2 = n.find((e3, t3) => (o2?.n?.[t3] ?? 0) < e3.need);
  e2.eventFoot.add(new Y(a2, {}, { size: L.ctl, variant: `gold`, icon: s2 ? `crossed-swords` : `fox-tail`, text: F(s2 ? v2 ? `ui.petFair.continue` : `ui.petFair.shop` : `ui.petFair.followGo`), disabled: !r2, reason: r2 ? void 0 : F(`ui.petFair.closed`) }, () => {
    s2 ? v2 ? va(e2, v2.key) : e2.ui.fairTab = `shop` : ma();
  }));
}
function Sa(e2, t2) {
  let n2 = ga.map((e3) => [e3, F(`ui.petFair.group.${e3}`)]), r2 = (t3) => {
    e2.ui.fairGroup = t3;
  }, i2 = L.short ? `sm` : `md`, a2 = new an(e2.r, {}, n2, e2.ui.fairGroup, r2, { size: i2 });
  return a2.measure(), i2 === `md` && a2.mw > t2 && (a2.destroy(), a2 = new an(e2.r, {}, n2, e2.ui.fairGroup, r2, { size: `sm` }), a2.measure()), a2.mw <= t2 ? a2 : (a2.destroy(), new an(e2.r, { maxW: t2 }, n2, e2.ui.fairGroup, r2, { size: `sm`, wrap: true }));
}
function Ca(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.r, s2 = He(_), c2 = d.map((e3, t3) => ({ ...e3, i: t3 })).filter((t3) => t3.group === e2.ui.fairGroup), l2 = c2.find((t3) => t3.i === e2.ui.fairSel) ?? c2[0];
  t2.add(new wn(o2, {}, { px: o2.fs(`sm`), weight: 600, color: U.ink700 }, e2.ui.fairGroup === `skills` ? F(`ui.petFair.booksQuota`) : F(`ui.petFair.earnedOnly`), 1.25));
  let u2 = t2.add(new mn(o2, {}, { cols: L.short ? 2 : 5, gap: 6, width: a2 }));
  c2.forEach((t3) => {
    let n3 = ie(ua(), r2.id, t3.i, e2.sec()), i3 = n3 >= t3.limit;
    u2.add(new wa(o2, { key: `fair:${t3.i}`, id: t3.id, cost: t3.cost, qty: t3.qty, held: false, out: i3, note: i3 ? F(`ui.petFair.stockout`) : F(`ui.petFair.quota`, { n: t3.limit - n3, max: t3.limit }), ask: () => {
    } }, s2, l2.i === t3.i, () => {
      e2.ui.fairSel = t3.i;
    }, t3.group === `skills` ? B.petSkill(t3.id.slice(7)) : B.item(t3.id)));
  });
  let p2 = ie(ua(), r2.id, l2.i, e2.sec()), m2 = Math.max(0, l2.limit - p2), h2 = { items: [{ id: l2.id, qty: l2.qty }] }, g2 = fa(), v2 = g2 || L.short, y2 = g2 ? n2.add(new K(o2, { dir: `row`, align: `center`, gap: 10 })) : n2, b2 = y2.add(new rr(o2, { dir: v2 && !g2 ? `row` : `col`, align: `center`, justify: g2 ? `center` : `end`, gap: g2 ? 14 : 6, pad: [12, 12, 14, 12], grow: v2 && !g2 ? 0 : 1, ...L.short ? { h: 190 } : {}, ...g2 ? { w: 0, basis0: true, grow: 0.62, shrink: 1 } : {}, minH: g2 ? 270 : 160 }));
  b2.add(new bn(o2, { abs: { x: 0, y: 0 } }, { url: P(`art/pet-god-court`), r: Et.lg, key: `pet-god-court-shop`, focus: [0.5, 0.6] }));
  let x2 = b2.add(new Z(o2, f[l2.id].icon, g2 ? 170 : L.short ? 64 : 128)), S2 = (g2 ? y2 : b2).add(g2 ? new K(o2, { dir: `col`, align: `stretch`, gap: 4, grow: 0.38, shrink: 1, w: 0, basis0: true }) : new W(o2, { dir: `col`, align: `center`, gap: 4, shrink: 1, pad: [6, 14] }, `fair-shop-info`, { r: Et.lg, fill: `rgba(255,255,255,0.82)` })), C2 = S2.add(new wn(o2, g2 ? { pad: [0, 4, 0, 0] } : {}, { px: o2.fs(L.short ? `lg` : `xl`), weight: 800, color: U.navy900, align: g2 ? `left` : `center` }, `${B.item(l2.id)}${l2.qty > 1 ? ` ×${l2.qty}` : ``}`, 1.2));
  g2 && (C2.fit = 0.82), S2.add(new nn(o2, {}, { amount: l2.cost, glyph: `van-thu-lenh`, label: B.item(_), have: s2, size: g2 ? `xl` : `lg` }));
  let w2 = i2 && m2 && s2 < l2.cost ? F(`ui.petFair.more`, { n: I(l2.cost - s2) }) : ``;
  w2 && (g2 ? S2 : S2.add(new W(o2, { dir: `row`, justify: `center`, pad: [2, 18] }, `fair-shop-lack`, { r: Et.pill, fill: U.rose100 }))).add(new G(o2, {}, { px: L.narrow ? o2.fs(`md`) : X(o2, 15), weight: 800, color: U.rose600 }, w2)), S2.add(new wn(o2, {}, { px: L.narrow ? o2.fs(`sm`) : X(o2, 14), weight: 700, color: m2 ? U.navy800 : U.rose700, align: g2 ? `left` : `center` }, F(`ui.petFair.quota`, { n: m2, max: l2.limit }), 1.2));
  let T2 = i2 ? m2 ? s2 < l2.cost ? F(`ui.petFair.more`, { n: I(l2.cost - s2) }) : Mn(`vanThuLenh`, l2.cost, h2) ? void 0 : F(`ui.item.overflowFull`) : F(`ui.petFair.stockout`) : F(`ui.petFair.closed`);
  e2.eventFoot.add(new q(o2, { grow: 1, shrink: 1 }, { px: o2.fs(`sm`), weight: 700, color: U.rose700 }, 1.2, 2, T2 && T2 !== w2 && T2 !== F(`ui.petFair.stockout`) ? T2 : ``));
  let E2 = S2.add(new K(o2, g2 ? { dir: `col`, align: `stretch`, gap: 6, pad: [4, 0, 0, 0] } : { dir: `row`, align: `center`, gap: 10, pad: [4, 0, 0, 0] })), D2 = N(r2, e2.sec()).from, O2 = E2.add(new Y(o2, {}, { size: L.ctl, variant: T2 ? `grey` : `gold`, text: F(`ui.activity.exchangeShort`), disabled: !!T2 || e2.fairBuy.on, reason: T2, busy: e2.fairBuy.on }, () => {
    tn(o2.scene, Gt(O2), { title: B.item(l2.id), item: l2.id, price: l2.cost, glyph: `van-thu-lenh`, label: B.item(_), have: s2, qty: 1, max: Math.min(m2, Math.floor(s2 / l2.cost)), confirmLabel: F(`ui.activity.exchangeShort`), onconfirm: (t3) => {
      let n3 = e2.sec(), i3 = N(r2, n3), a3 = l2.limit - ie(ua(), r2.id, l2.i, n3), s3 = pr() ?? (!i3.live || i3.from !== D2 ? F(`ui.petFair.closed`) : t3 > a3 ? F(`ui.petFair.stockout`) : He(`vanThuLenh`) < l2.cost * t3 ? F(`ui.petFair.more`, { n: I(l2.cost * t3 - He(`vanThuLenh`)) }) : Mn(`vanThuLenh`, l2.cost * t3, h2, t3) ? void 0 : F(`ui.item.overflowFull`));
      if (Vt(), s3) {
        Bt(o2.scene, Gt(O2), s3);
        return;
      }
      e2.fairBuy.run(() => {
        dt(``, `buy`, 0, h2), ut(`exchange`, { ev: r2.id, i: l2.i, qty: t3 });
      }, { until: () => ie(ua(), r2.id, l2.i, e2.sec()) !== p2 });
    } });
  }));
  if (e2.bind(() => {
    let t3 = pr() ?? T2;
    O2.set({ disabled: !!t3 || e2.fairBuy.on, reason: t3, busy: e2.fairBuy.on });
  }), s2 < l2.cost && i2) {
    let t3 = E2.add(new K(o2, { dir: `row`, align: `center`, justify: `center`, gap: 2, minH: J(o2, 30, 40) }));
    t3.add(new G(o2, {}, { px: L.narrow ? o2.fs(`md`) : X(o2, 18), weight: 800, color: U.sky700 }, `${F(`ui.petFair.earn`)} ›`)), t3.onTap(() => {
      e2.ui.fairTab = `missions`;
    });
  }
  x2.onTap(() => Rn(o2.scene, x2, { item: { uid: `fair-${l2.id}`, id: l2.id, qty: l2.qty }, compare: false }, { shop: true }));
}
var wa = class extends Mr {
  quota;
  ring = null;
  constructor(e2, t2, n2, r2, i2, a2) {
    super(e2, t2, { glyph: `van-thu-lenh`, have: n2 }, r2, i2, a2, { nameFirst: true }), this.quota = this.add(new q(e2, { abs: { x: 0, b: 5 } }, { px: e2.fs(`xs`), weight: 700, color: t2.out ? U.rose700 : U.ink700, align: `center` }, 1.2, 2, t2.note)), r2 && (this.ring = this.add(new W(e2, { abs: { x: 0, y: 0 } }, `fair-tile-ring`, { r: Et.lg, border: [2.5, U.gold500], drop: [[0, 6, `rgba(255,190,60,0.45)`]] })));
  }
  intrinsic() {
    return this.quota.setWrap(Math.max(40, (this.lay.w ?? 84) - 10)), this.quota.measure(), this.lay.pad = [3, 3, this.quota.mh + 8, 3], super.intrinsic();
  }
  arrange(e2, t2, n2, r2) {
    this.quota.lay.abs = { x: (n2 - this.quota.mw) / 2, b: 5 }, this.ring && (this.ring.lay.w = n2, this.ring.lay.h = r2), super.arrange(e2, t2, n2, r2);
  }
}, Ta = { d: { w: 526.5, title: { cap: 18, px: 28.9, coin: 30, gap: 19 }, mine: { cy: 74.3, x: 40.5, px: 14.3, n: 48, gapN: 23, gapD: 29, divH: 39, div: `#dec995`, right: 34.5, endAlign: true, l1: { dy: -12.75, px: 15.5 }, l2: { dy: 7, px: 11.8 } }, hair: [103.9, 152], hairX: 22.5, prize: { cy: 128, strip: null, ic: 41, icX: 13.5, tx: 57.8, px: 14, more: { w: 110, h: 27, r: 8, px: 14, lines: 1 } }, list: 153.75, row: { top: 48, h: 44.6, sepX: 18, meX: 12, meR: 12, medal: 43.5, medalCx: 50, npx: 25.5, por: 43.5, porCx: 115, nameX: 149, namePx: 18.2, nameCap: 8.25, subCap: 29.25, subPx: 14, crest: 12, you: { w: 45, h: 22.5, px: 17, gap: 28 } }, foot: 14 }, m: { w: 0, title: { cap: 13, px: 20.1, coin: 19.5, gap: 10.5 }, mine: { cy: 50.4, x: 17.7, px: 10.8, n: 30.9, gapN: 11.6, gapD: 24.2, divH: 24.5, div: `#6c7282`, right: 0, endAlign: false, gapR: 21.3, l1: { dy: -8.1, px: 10.8 }, l2: { dy: 3.8, px: 8.7 } }, hair: [], hairX: 0, prize: { cy: 89.1, strip: { top: 75.8, h: 26.7, x: 6.9, r: 7 }, ic: 37.5, icX: 6.5, tx: 46.6, px: 10.8, more: { w: 0, h: 0, r: 0, px: 8.7, lines: 2 } }, list: 103.2, row: { top: 31, h: 31, sepX: 6, meX: 3.2, meR: 9, medal: 29.6, medalCx: 29.4, npx: 17, por: 25.3, porCx: 71, nameX: 95.7, namePx: 12.3, nameCap: 4.7, subCap: 18, subPx: 10.8, crest: 0, you: { w: 35.4, h: 15.2, px: 11.2, gap: 29 } }, foot: 8 } }, Ea = `#99560a`, Da = `#fef2cd`, Oa = `#eceff3`, ka = { r: 999, fill: [[0, `#fee6a8`], [1, `#f3ba3e`]], drop: [[1, 2, `rgba(140,90,20,0.25)`]] }, Aa = class extends K {
};
function ja(e2) {
  let t2 = E[e2].rank.top, n2 = [];
  t2.forEach((e3, t3) => {
    let r3 = e3.reward.items?.find((e4) => f[e4.id]?.use?.title), i3 = r3 ? f[r3.id].use.title : ``, a2 = n2[n2.length - 1];
    i3 && (a2 && a2.title === i3 && a2.i === t3 - 1 ? (a2.to = t3, a2.i = t3) : n2.push({ title: i3, from: t3, to: t3, i: t3 }));
  });
  let r2 = t2.flatMap((e3) => e3.reward.items ?? []).map((e3) => f[e3.id]).find((e3) => e3?.use?.title)?.icon ?? `laurels`, i2 = (e3) => gt([{ upTo: e3.from ? t2[e3.from - 1].upTo : 0 }, { upTo: t2[e3.to].upTo }], 1);
  return { text: n2.map((e3) => F(`ui.festSet.boardPrize`, { rank: i2(e3), title: B.title(e3.title) })).join(` · `), icon: r2 };
}
function Ma(e2, t2, n2) {
  if (L.short) {
    Na(e2, n2, t2);
    return;
  }
  let r2 = E[t2], i2 = e2.w.scene, a2 = L.narrow, o2 = a2, s2 = Ta[a2 ? `m` : `d`], c2 = () => H.ranks[t2]?.me;
  ut(`eventRank`, { ev: t2 });
  let l2 = o2 ? { x: 0, y: i2.scale.height, w: i2.scale.width, h: 0 } : { x: i2.scale.width / 2, y: i2.scale.height / 2, w: 0, h: 0 };
  Jt(i2, l2, (e3, n3, o3) => {
    let l3 = (e4) => Q(o3, e4), u2 = (e4) => kr(o3, e4), d2 = Yt(i2, l3(Ta.d.w));
    e3.lay.gap = 0;
    let p2 = e3.add(new K(o3, { h: l3(s2.list), w: d2 })), m2 = p2.add(new G(o3, {}, { px: u2(s2.title.px), weight: 900, color: U.navy900 }, B.event(t2))), h2 = p2.add(new un(o3, {}, B.event(t2), [B.eventDesc(t2)], Math.round(l3(s2.title.coin))));
    m2.measure();
    let g2 = (d2 - (m2.mw + l3(s2.title.gap) + l3(s2.title.coin))) / 2, _2 = l3(s2.title.cap) - ei(u2(s2.title.px));
    m2.lay.abs = { x: g2, y: _2 }, h2.lay.abs = { x: g2 + m2.mw + l3(s2.title.gap), y: _2 + m2.mh / 2 - l3(s2.title.coin) / 2 };
    let v2 = s2.mine, y2 = l3(v2.cy), b2 = p2.add(new G(o3, {}, { px: u2(v2.px), weight: 800, color: U.navy900 }, F(`ui.rank.yourRank`))), x2 = p2.add(new G(o3, {}, { px: u2(v2.n), weight: 900, color: Ea }, `—`)), S2 = p2.add(new W(o3, { w: Math.max(1, l3(1.5)), h: l3(v2.divH) }, `fest-rank-div-${a2 ? `m` : `d`}`, { r: 0, fill: v2.div })), C2 = p2.add(new G(o3, {}, { px: u2(v2.l1.px), weight: 800, color: a2 ? U.navy900 : U.ink900 }, ``)), w2 = p2.add(new G(o3, {}, { px: u2(v2.l2.px), weight: 500, color: U.ink700 }, F(`ui.activity.rankMail`))), T2 = () => {
      b2.measure(), x2.measure(), C2.measure(), w2.measure(), b2.lay.abs = { x: l3(v2.x), y: y2 - b2.mh / 2 };
      let e4 = l3(v2.x) + b2.mw + l3(v2.gapN);
      x2.lay.abs = { x: e4, y: y2 - x2.mh / 2 };
      let t3 = e4 + x2.mw + l3(v2.gapD);
      if (S2.lay.abs = { x: t3, y: y2 - l3(v2.divH) / 2 }, v2.endAlign) C2.lay.abs = { x: d2 - l3(v2.right) - C2.mw, y: y2 + l3(v2.l1.dy) - ei(u2(v2.l1.px)) }, w2.lay.abs = { x: d2 - l3(v2.right) - w2.mw, y: y2 + l3(v2.l2.dy) - ei(u2(v2.l2.px)) };
      else {
        let e5 = t3 + l3(`gapR` in v2 ? v2.gapR : 0), n4 = d2 - e5 - l3(12);
        Lt(C2, u2(v2.l1.px), n4, 0.75), Lt(w2, u2(v2.l2.px), n4, 0.75), C2.measure(), w2.measure(), C2.lay.abs = { x: e5, y: y2 + l3(v2.l1.dy) - ei(u2(v2.l1.px)) }, w2.lay.abs = { x: e5, y: y2 + l3(v2.l2.dy) - ei(u2(v2.l2.px)) };
      }
    }, E2 = () => {
      let e4 = c2(), n4 = Math.max(0, N(r2, z()).to - z());
      x2.text = e4?.pos ? I(e4.pos) : `—`, C2.text = F(`ui.festSet.boardEnd`, { left: ht(n4) }), w2.text = e4?.pos ? F(`ui.activity.rankMail`) : F(`ui.festSet.boardNone`, { n: I(j(r2, Ue()?.welfare?.ev?.[t2], H.wallet.events, z())), min: I(r2.rank.min) }), T2();
    };
    E2();
    let D2 = i2.time.addEvent({ delay: 1e3, loop: true, callback: () => {
      p2.c.active && E2();
    } });
    p2.c.once(`destroy`, () => D2.remove()), yn(p2, () => {
      H.ranks[t2]?.me?.pos, E2();
    });
    for (let e4 of s2.hair) p2.add(new W(o3, { abs: { x: l3(s2.hairX), y: l3(e4) }, w: d2 - 2 * l3(s2.hairX), h: 1 }, `fest-rank-hair`, { r: 0, fill: Oa }));
    let O2 = s2.prize, k2 = ja(t2), A2 = l3(O2.cy), M2 = O2.strip ? p2.add(new W(o3, { abs: { x: l3(O2.strip.x), y: l3(O2.strip.top) }, w: d2 - 2 * l3(O2.strip.x), h: l3(O2.strip.h) }, `fest-rank-strip`, { r: l3(O2.strip.r), fill: Da })) : null, ee2 = p2.add(new Z(o3, k2.icon, Math.round(l3(O2.ic))));
    ee2.lay.abs = { x: l3(O2.icX), y: A2 - l3(O2.ic) / 2 };
    let te2 = p2.add(O2.more.lines === 1 ? new W(o3, { dir: `row`, align: `center`, justify: `center`, minW: l3(O2.more.w), h: l3(O2.more.h), pad: [0, l3(10)] }, `fest-rank-more`, { ...Ct.white, r: l3(O2.more.r) }) : new K(o3, { dir: `col`, align: `center` })), ne2 = O2.more.lines === 1 ? [`${F(`ui.race.prizes`)} ›`] : ((e4) => {
      let t3 = e4.lastIndexOf(` `, Math.ceil(e4.length / 2));
      return t3 > 0 ? [e4.slice(0, t3), `${e4.slice(t3 + 1)} ›`] : [`${e4} ›`];
    })(F(`ui.race.prizes`));
    for (let e4 of ne2) te2.add(new G(o3, {}, { px: u2(O2.more.px), weight: a2 ? 800 : 700, color: a2 ? U.navy900 : `#36456f` }, e4));
    te2.measure();
    let re2 = d2 - l3(a2 ? 14 : 8) - te2.mw;
    te2.lay.abs = { x: re2, y: A2 - te2.mh / 2 };
    let ie2 = () => r2.rank.top.map((e4, t3) => ({ title: Qe(r2, t3), place: t3, mark: t3 ? r2.rank.top[t3 - 1].upTo + 1 : 1, reward: e4.reward, highlight: $e(r2, t3, c2()?.pos), titleId: e4.reward.items?.map((e5) => f[e5.id]?.use?.title).find(Boolean) }));
    te2.onTap(() => Pr(i2, te2, { tiers: ie2, tierLabel: F(`ui.race.prizes`) }, o3));
    let ae2 = p2.add(new q(o3, {}, { px: u2(O2.px), weight: 800, color: U.navy900 }, 1.1, 2, k2.text));
    {
      let e4 = re2 - l3(O2.tx) - l3(6);
      Lt(ae2, u2(O2.px), e4, 0.8), ae2.measure(), ae2.mw > e4 && $t(ae2, e4);
    }
    if (ae2.measure(), ae2.lay.abs = { x: l3(O2.tx), y: A2 - ae2.mh / 2 }, M2 && O2.strip && ae2.mh + l3(4) > l3(O2.strip.h)) {
      let e4 = ae2.mh + l3(4);
      M2.lay.h = e4, M2.lay.abs = { x: l3(O2.strip.x), y: A2 - e4 / 2 };
    }
    ae2.onTap(() => Pr(i2, te2, { tiers: ie2, tierLabel: F(`ui.race.prizes`) }, o3));
    let oe2 = e3.add(new K(o3, { dir: `col`, align: `stretch`, pad: [0, 0, l3(s2.foot), 0] })), se2 = ``;
    yn(oe2, () => {
      let e4 = H.ranks[t2]?.rows, n4 = JSON.stringify([e4?.map((e5) => [e5.name, e5.sect, e5.realm]) ?? null, R.name]);
      if (n4 === se2) return;
      if (se2 = n4, oe2.clear(), !e4) {
        oe2.add(new Zt(o3, {}, { rows: 4 }));
        return;
      }
      if (!e4.length) {
        let e5 = oe2.add(new K(o3, { dir: `col`, align: `center`, gap: l3(8), pad: [l3(16), 0, l3(8), 0] }));
        e5.add(new rn(o3, {}, { size: l3(a2 ? 64 : 80), icon: `scroll-unfurled`, ring: `silver` })), e5.add(new G(o3, {}, { px: u2(a2 ? 12.3 : 18.2), weight: 800, color: U.navy900 }, F(`ui.activity.rankEmpty`)));
        return;
      }
      let r3 = s2.row;
      e4.forEach((t3, n5) => {
        let i3 = n5 + 1, s3 = t3.name === R.name, c3 = l3(i3 <= 3 || s3 ? r3.top : r3.h), f2 = oe2.add(new Aa(o3, { h: c3, w: d2 }));
        if (s3 ? f2.add(new W(o3, { abs: { x: l3(r3.meX), y: 0 }, w: d2 - 2 * l3(r3.meX), h: c3 }, `fest-rank-me`, { r: l3(r3.meR), fill: Da })) : n5 < e4.length - 1 && e4[n5 + 1]?.name !== R.name && f2.add(new W(o3, { abs: { x: l3(r3.sepX), y: c3 - 1 }, w: d2 - 2 * l3(r3.sepX), h: 1 }, `fest-rank-hair`, { r: 0, fill: Oa })), i3 <= 3) {
          let e5 = f2.add(new gr(o3, {}, Math.round(l3(r3.medal)), i3));
          e5.lay.abs = { x: l3(r3.medalCx) - l3(r3.medal) / 2, y: c3 / 2 - l3(r3.medal) / 2 };
        } else {
          let e5 = f2.add(new G(o3, {}, { px: u2(r3.npx), weight: 900, color: U.navy900 }, I(i3)));
          e5.measure(), e5.lay.abs = { x: l3(r3.medalCx) - e5.mw / 2, y: c3 / 2 - e5.mh / 2 };
        }
        let p3 = f2.add(new qt(o3, {}, { name: t3.name, sect: t3.sect, gender: t3.gender, realm: t3.realm, size: Math.round(l3(r3.por)), ring: t3.realm === void 0 ? `none` : `realm`, noFrame: true }));
        p3.lay.abs = { x: l3(r3.porCx) - l3(r3.por) / 2, y: c3 / 2 - l3(r3.por) / 2 };
        let m3 = f2.add(new G(o3, {}, { px: u2(r3.namePx), weight: 800, color: U.navy900 }, t3.name));
        m3.lay.abs = { x: l3(r3.nameX), y: l3(r3.nameCap) - ei(u2(r3.namePx)) };
        let h3 = t3.sect ? B.sect(t3.sect) : t3.sub ?? ``;
        if (h3) {
          let e5 = f2.add(new K(o3, { dir: `row`, align: `center`, gap: l3(4) })), n6 = r3.crest ? _r(t3.sect) : null;
          n6 && e5.add(new wt(o3, { w: l3(r3.crest), h: l3(r3.crest), shrink: 0 })).src(`ui:crest-${t3.sect}`, n6);
          let i4 = e5.add(new G(o3, {}, { px: u2(r3.subPx), weight: 500, color: U.ink500 }, h3));
          i4.measure(), e5.measure(), e5.lay.abs = { x: l3(r3.nameX), y: l3(r3.subCap) - ei(u2(r3.subPx)) - (e5.mh - i4.mh) / 2 };
        }
        if (s3) {
          m3.measure();
          let e5 = f2.add(new W(o3, { dir: `row`, align: `center`, justify: `center`, w: l3(r3.you.w), h: l3(r3.you.h) }, `fest-rank-you-${a2 ? `m` : `d`}`, ka));
          e5.add(new G(o3, {}, { px: u2(r3.you.px), weight: 800, color: `#8f3c09` }, F(`ui.party.you`))), e5.lay.abs = { x: l3(r3.nameX) + m3.mw + l3(r3.you.gap), y: c3 / 2 - l3(r3.you.h) / 2 };
        }
        f2.onTap(() => Yn(t3.name));
      });
    });
  }, { width: Q(e2.r, Ta.d.w), place: o2 ? `down` : `center`, cloud: false, pad: [0, 0, 0, 0], maxH: o2 ? i2.scale.height / yt() * 0.62 : Math.min(Q(e2.r, 626), i2.scale.height / yt() - 16) });
}
function Na(e2, t2, n2) {
  let r2 = E[n2], i2 = r2.rank.top, a2 = () => H.ranks[n2]?.me;
  ut(`eventRank`, { ev: n2 }), Nr(e2.w.scene, Gt(t2), { label: B.event(n2), tierLabel: F(`ui.race.prizes`), tiers: () => i2.map((e3, t3) => ({ title: Qe(r2, t3), place: t3, mark: t3 ? i2[t3 - 1].upTo + 1 : 1, reward: e3.reward, highlight: $e(r2, t3, a2()?.pos), titleId: e3.reward.items?.map((e4) => f[e4.id]?.use?.title).find(Boolean) })), rows: () => H.ranks[n2]?.rows.map((e3) => ({ ...e3, value: e3.value ?? 0 })), glyph: `tien-ngoc`, value: (e3) => A(r2) ? `` : I(e3.value), foot: () => {
    let e3 = a2(), t3 = F(`ui.festSet.boardEnd`, { left: ht(Math.max(0, N(r2, z()).to - z())) });
    return e3?.pos === 1 ? [F(`ui.festSet.boardTop`), t3] : e3?.pos ? [e3.nx ? F(`ui.festSet.boardMine`, { pos: e3.pos, gap: I(e3.nx[1]), up: e3.nx[0] }) : F(`ui.race.myPos`, { pos: I(e3.pos) }), t3] : [F(`ui.festSet.boardNone`, { n: I(j(r2, Ue()?.welfare?.ev?.[n2], H.wallet.events, z())), min: I(r2.rank.min) }), t3];
  } });
}
var Pa = { fish: `linh-ngu`, memory: `lotus`, runner: `phi-kiem` };
function Fa(e2, t2, n2, r2 = 300) {
  if (pt()) return;
  let i2 = { p: 0 };
  e2.w.scene.tweens.add({ targets: i2, p: 1, duration: r2, ease: `Sine.Out`, onUpdate: () => {
    t2.c.active && n2(i2.p);
  }, onComplete: () => {
    t2.c.active && Br(t2);
  } });
}
var Ia = 1e3, La = 300, Ra = { halo: U.navy900, stroke: 3.5, shadowY: 2 }, za = [`1`, `2`, `3`, `4`, `5`, `6`, `Q`, `W`, `E`, `R`, `T`, `Y`], Ba = za.map((e2) => /\d/.test(e2) ? `Digit${e2}` : `Key${e2}`), Va = { fish: { actions: `ui.festival.goalRhythm`, score: `ui.festival.goalOnBeat`, rate: `ui.festival.goalHit` }, runner: { actions: `ui.festival.goalLanes`, score: `ui.festival.goalPearls`, rate: `ui.festival.goalDodge` }, memory: { pairs: `ui.festival.goalPairs`, flips: `ui.festival.goalFlips`, actions: `ui.festival.goalMinFlips` } }, Ha = { fish: [`festival-float`, `hourglass`, `cam-ly`], runner: [`festival-cloud-rock`, `phi-kiem`, `festival-pearl`], memory: [`festival-jade-back`, `linh-ngu`, `check-mark`] }, Ua = [`linh-ngu`, `handheld-fan`, `moon`, `gem-pendant`, `tieu-bao`, `xich-duong-qua`], Wa = (e2, t2) => Ae({ ...e2, pairs: e2.cards.filter((e3) => e3.matched).length / 2 }, t2.minigames[e2.kind]), Ga = (e2, t2) => Ae({ kind: e2, seq: 0, steps: 0, score: 0, strikes: 0, pairs: 0 }, t2.minigames[e2]), Ka = class extends K {
  cells = [];
  ink;
  constructor(e2, t2, n2, r2, i2 = false, a2 = false) {
    super(e2, { dir: `row`, align: `start`, gap: 6, ...t2 }), this.ink = i2;
    let o2 = L.narrow || L.short, s2 = a2 ? e2.fs(o2 ? `sm` : `md`) : i2 ? e2.fs(o2 ? `xs` : `sm`) : o2 ? e2.fs(`sm`) : X(e2, 15), c2 = (e3) => i2 ? { color: e3 } : { color: e3, ...Ra, ...a2 ? { stroke: o2 ? 4 : 5 } : {} };
    for (let t3 of r2) {
      let r3 = this.add(new K(e2, { dir: `col`, align: `center`, grow: 1, basis0: true }));
      r3.add(new G(e2, {}, { px: s2, weight: 800, ...c2(i2 ? U.ink700 : a2 ? U.gold100 : `#ffffff`) }, F(Va[n2][t3.key] ?? `ui.festival.goal`)));
      let l2 = r3.add(new K(e2, { dir: `row`, align: `end`, gap: 2 })), u2 = l2.add(new G(e2, {}, { px: L.short ? a2 ? Math.round(e2.fs(o2 ? `x2` : `x3`) * (o2 ? 1.1 : 1.35)) : i2 ? e2.fs(`x2`) : o2 ? e2.fs(`x3`) : X(e2, 32) : e2.fs(a2 && !o2 ? `x3` : `x2`), weight: 900, ...c2(i2 ? U.ink900 : `#ffffff`) }, ``)), d2 = l2.add(new G(e2, {}, { px: a2 || i2 ? s2 : o2 ? e2.fs(`md`) : X(e2, 17), weight: 800, ...c2(i2 ? U.ink700 : `#ffffff`) }, ``)), f2 = l2.add(new G(e2, {}, { px: e2.fs(a2 ? `xl` : `lg`), weight: 800, ...c2(U.jade300) }, `✓`));
      this.cells.push({ num: u2, of: d2, tick: f2 });
    }
    this.set(r2, i2 ? `need` : `play`);
  }
  set(e2, t2) {
    e2.forEach((e3, n2) => {
      let r2 = this.cells[n2];
      if (!r2) return;
      let i2 = e3.key === `rate` ? `%` : ``;
      if (t2 === `need`) {
        r2.num.text = `${e3.max ? `≤` : `≥`}${e3.need}${i2}`, r2.of.shown = false, r2.tick.shown = false;
        return;
      }
      let a2 = e3.ok && (!e3.max || t2 === `final`), o2 = !e3.ok && (t2 === `final` || !!e3.max);
      r2.num.text = `${e3.have}${i2}`, r2.of.text = `/${e3.need}${i2}`, r2.of.shown = true, r2.num.style({ color: this.ink ? U.ink900 : a2 ? U.gold200 : o2 ? `#ffb4b4` : `#ffffff` }), r2.tick.text = a2 ? `✓` : `✗`, r2.tick.style({ color: a2 ? U.jade300 : U.rose500 }), r2.tick.shown = a2 || o2;
    });
  }
};
function qa(e2, t2, n2, r2) {
  let i2 = t2.add(new Y(e2, { ...t2.lay.dir === `col` ? {} : { grow: 1, basis0: true }, minH: J(e2, 52, 56) }, { size: `lg`, variant: n2.variant ?? `soft`, text: n2.text, icon: n2.icon, arrow: n2.arrow }, r2));
  if (!L.touch) for (let t3 of n2.keys) i2.add(new Ur(e2, t3));
  return i2;
}
var Ja = class extends zt {
  p = 0;
  constructor(e2, t2) {
    super(e2, { w: t2, h: t2 }, (e3, t3, n2, r2) => {
      let i2 = 4 * t3, a2 = Math.min(n2, r2) / 2 - i2;
      e3.lineWidth = i2, e3.lineCap = `round`, e3.strokeStyle = `rgba(255,255,255,0.55)`, e3.beginPath(), e3.arc(n2 / 2, r2 / 2, a2, 0, Math.PI * 2), e3.stroke(), this.p > 0 && (e3.strokeStyle = U.gold300, e3.beginPath(), e3.arc(n2 / 2, r2 / 2, a2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.p), e3.stroke());
    });
  }
  set(e2) {
    this.p = e2, this.update(String(Math.round(e2 * 40)));
  }
}, Ya = class extends zt {
  pic;
  s = 1;
  constructor(e2, t2) {
    super(e2, {}, (e3, t3, n2, r2) => {
      let i2 = this.pic;
      if (!i2) return;
      let a2 = Math.min(n2 / i2.width, r2 / i2.height), o2 = i2.width * a2, s2 = i2.height * a2;
      if (e3.drawImage(i2, (n2 - o2) / 2, (r2 - s2) / 2, o2, s2), this.s <= 0) return;
      let c2 = e3.createLinearGradient(0, r2 * 0.4, 0, r2 * 0.78);
      c2.addColorStop(0, `rgba(0,0,0,0)`), c2.addColorStop(1, `rgba(0,0,0,${(0.85 * this.s).toFixed(2)})`), e3.globalCompositeOperation = `destination-out`, e3.fillStyle = c2, e3.fillRect(0, r2 * 0.4, n2, r2 * 0.6), e3.globalCompositeOperation = `source-over`;
    }), this.pic = Ft(t2), this.blank = !this.pic, this.pic ? this.update(`1`) : Ye(t2).then((e3) => {
      e3 && this.c.active && (this.pic = e3, this.blank = false, this.update(`1`));
    });
  }
  sink(e2) {
    let t2 = Math.round(e2 * 10) / 10;
    t2 !== this.s && (this.s = t2, this.update(`s${t2}`));
  }
}, Xa = (e2) => [1, 2, 3].map((t2) => F(`ui.festival.${e2}Step${t2}`, { max: 28 }));
function Za(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.r, s2 = L.short && r2 !== `memory`, c2 = L.narrow || L.short, l2 = t2.add(new K(o2, { dir: `row`, gap: 8, align: `center` }));
  l2.add(new Y(o2, { minH: J(o2, 28, 28) }, { size: L.row, variant: `soft`, icon: `plain-arrow`, arrow: `left`, tip: F(`ui.kit.back`) }, i2)), l2.add(new q(o2, { grow: 1, shrink: 1 }, { px: o2.fs(c2 ? `md` : `lg`), weight: 800, color: U.ink900 }, 1.2, 0, n2)).setWrap(Math.max(100, e2.inner() - 178)), l2.add(new un(o2, {}, n2, Xa(r2)));
  let u2 = hn(o2, a2);
  l2.add(u2.seal);
  let d2 = e2.inner(), f2 = s2 ? Math.round(Math.min(250, Math.max(176, d2 * 0.3))) : d2, p2 = s2 ? d2 - f2 - 10 : d2, m2 = e2.w.scene.scale.height > e2.w.scene.scale.width, h2 = r2 === `memory` ? L.narrow && !s2 ? eo(p2, c2) : 1 / 0 : s2 ? p2 : m2 && L.narrow ? p2 * (r2 === `runner` ? 0.68 : 0.92) : 1 / 0, g2 = t2.add(new K(o2, { dir: s2 ? `row` : `col`, gap: 10, align: `stretch` })), _2 = t2;
  for (; _2.parent && _2.parent !== e2.w.body.content; ) _2 = _2.parent;
  let v2 = null, y2 = () => (v2?.measure(), Math.floor(e2.w.bodyMax(_2) - l2.mh - (t2.lay.gap ?? 0) - (s2 || !v2 ? 0 : 10 + v2.mh)));
  return { head: l2, clock: u2, W: d2, stageW: p2, railW: f2, side: s2, small: c2, gap: 10, stage: (e3) => {
    let t3 = g2.add(new Rr(o2, { w: p2, h: 190, shrink: 0 }, () => p2, e3));
    return t3.fill = () => Math.min(h2, y2()), t3;
  }, rail: (e3) => v2 = g2.add(new K(o2, { ...e3, ...s2 ? { w: f2 } : {} })) };
}
var Qa = () => L.short ? 6 : L.narrow ? 3 : window.innerHeight > window.innerWidth ? 4 : 6, $a = (e2) => e2 ? 40 : 52;
function eo(e2, t2) {
  let n2 = Qa(), r2 = 12 / n2, i2 = Math.min(150, (e2 - 24 - 10 * (n2 - 1)) / n2);
  return $a(t2) + r2 * i2 + (r2 - 1) * 10 + 16;
}
function to(e2, t2, n2, r2) {
  let i2 = e2.r, a2 = n2.kind, o2 = V.view?.rounds.find((e3) => e3.key === n2.round);
  if (!o2) {
    r2.text(t2, () => F(`ui.festival.error.session`)), t2.add(new Y(i2, {}, { size: L.ctl, variant: `gold`, icon: `cycle`, text: F(`ui.festival.retry`) }, ft));
    return;
  }
  V.mini = a2;
  let s2 = () => V.view?.session?.id === n2.id ? V.view.session : n2, c2 = () => {
    let e3 = V.view?.rounds.find((e4) => e4.key === n2.round) ?? o2;
    return e3.haltAll || e3.haltEarn;
  }, l2 = () => !it.room || Ze.connection === `lost`, u2 = () => z() >= n2.ends, d2 = () => !!V.pending && Date.now() - V.pendingAt > 600, f2 = () => Math.max(0, o2.rules.miniRuns - (V.view?.account.day.miniRuns ?? 0)), p2 = () => F(`ui.festival.time`, { n: Math.max(0, Math.ceil((n2.ends - z()) / 1e3)) }), m2 = Za(e2, t2, r2.name(a2), a2, r2.back, `live`);
  e2.bind(() => {
    e2.sec(), m2.clock.text.text = p2();
  });
  let h2 = $a(m2.small), g2 = { x: 0, y: 0, w: 0, h: 0 }, _2 = () => {
  }, v2 = Lr(i2, P(`art/festival-mini-${a2}`), [0.5, 0.6], [[0, 0.3], [0.2, 0.04], [1, 0.02]], false), y2 = new Ka(i2, {}, a2, Wa(n2, o2)), b2 = new K(i2, { dir: `row`, justify: `center`, align: `center` });
  b2.add(new G(i2, {}, { px: i2.fs(`xl`), weight: 900, color: `#ffffff`, ...Ra, stroke: 4 }, F(`ui.festival.tapToStart`)));
  let x2 = m2.stage((e3, t3) => {
    v2.lay = { abs: { x: 0, y: 0 }, w: e3, h: t3 }, y2.lay = { ...y2.lay, abs: { x: 8, y: 6 }, w: e3 - 16 }, g2 = { x: 12, y: h2, w: e3 - 24, h: t3 - h2 }, _2(e3, t3);
  });
  x2.add(v2);
  let S2 = m2.rail({ dir: `col`, align: `stretch`, gap: m2.gap }), C2 = () => new K(i2, { dir: m2.side ? `col` : `row`, gap: m2.side ? 6 : 10, align: m2.side ? `stretch` : `center` }), w2 = m2.side ? S2.add(C2()) : null;
  m2.side && S2.add(new K(i2, { grow: 1 }));
  let T2 = S2.add(new K(i2, { dir: m2.side && a2 === `fish` ? `col` : `row`, gap: m2.gap, align: `stretch` }));
  T2.shown = a2 !== `memory`;
  let E2 = [], D2 = n2.lane, O2 = false, k2 = n2.started, A2 = -1 / 0, j2 = 0, M2 = [], ee2 = () => {
  }, te2 = (e3) => {
    k2 = z();
    let t3 = s2();
    r2.act(`miniInput`, { session: t3.id, seq: t3.seq + 1, value: e3 });
  }, N2 = () => !V.pending && !l2() && !c2(), ne2 = () => O2 ? V.pending ? 1 : Math.min(1, Math.max(0, (z() - k2) / Ia)) : 0, re2 = (e3) => {
    let t3 = s2().cards.find((t4) => t4.i === e3);
    return !!t3 && !t3.matched && t3.face === void 0;
  }, ie2 = () => {
    let e3 = z(), t3 = s2(), i3 = a2 === `memory` && t3.cards.length > 0 && t3.cards.every((e4) => e4.matched);
    if (i3 && !j2 && (j2 = e3), u2() || i3 && e3 - j2 > 700) {
      N2() && e3 - A2 > 3e3 && (A2 = e3, r2.act(`miniFinish`, { session: n2.id }));
      return;
    }
    if (N2()) {
      if (a2 === `memory`) {
        for (; M2.length && !re2(M2[0]); ) M2.shift();
        M2.length && e3 - k2 >= La && te2(M2.shift());
      } else O2 && e3 - k2 >= Ia && te2(D2);
    }
  }, ae2 = (e3) => {
    u2() || l2() || c2() || (D2 = e3, O2 = true, b2.shown = false, ee2(), ie2());
  };
  if (a2 === `memory`) {
    let t3 = Qa(), r3 = 12 / t3, a3 = [], o3 = [], d3 = [], f3 = [], p3 = [], m3 = (e3) => {
      u2() || l2() || c2() || !re2(e3) || M2.includes(e3) || (M2.push(e3), M2.length > 2 && M2.shift(), Br(a3[e3], { sx: 0.9, sy: 0.9 }), ie2());
    };
    for (let e3 = 0; e3 < 12; e3++) {
      let n3 = x2.add(new Y(i2, {}, { variant: `ghost`, text: `` }, () => m3(e3)));
      if (a3.push(n3), o3.push(n3.add(new Jn(i2, {}, P(`icon/festival-jade-back`)))), d3.push(n3.add(new Jn(i2, {}, P(`quality/slot-1`)))), f3.push(n3.add(new Jn(i2, {}))), p3.push(n3.add(new G(i2, {}, { px: i2.fs(`lg`), weight: 800, color: U.jade300, ...Ra }, `✓`))), !L.touch && t3 === 6) {
        let t4 = n3.add(new Ur(i2, za[e3]));
        t4.lay.abs = { x: 6, y: 6 };
      }
    }
    _2 = () => {
      let e3 = Math.min(150, (g2.w - 10 * (t3 - 1)) / t3, (g2.h - 12 - 10 * (r3 - 1)) / r3), n3 = g2.x + (g2.w - e3 * t3 - 10 * (t3 - 1)) / 2, i3 = g2.y + (g2.h - e3 * r3 - 10 * (r3 - 1)) / 2;
      a3.forEach((r4, a4) => {
        r4.lay = { abs: { x: n3 + a4 % t3 * (e3 + 10), y: i3 + Math.floor(a4 / t3) * (e3 + 10) }, w: e3, h: e3 }, o3[a4].lay = d3[a4].lay = { abs: { x: 2, y: 2 }, w: e3 - 4, h: e3 - 4 }, f3[a4].lay = { abs: { x: e3 * 0.16, y: e3 * 0.16 }, w: e3 * 0.68, h: e3 * 0.68 }, p3[a4].lay = { abs: { r: 6, y: 2 } };
      });
    };
    let h3 = n2;
    e2.bind(() => {
      e2.sec();
      let t4 = s2();
      if (t4.seq !== h3.seq) {
        let n3 = false;
        t4.cards.forEach((t5) => {
          let r4 = h3.cards.find((e3) => e3.i === t5.i), i3 = a3[t5.i];
          t5.matched && !r4?.matched ? (n3 = true, Fa(e2, i3, (e3) => Br(i3, { sx: 1 + Math.sin(e3 * Math.PI) * 0.12, sy: 1 + Math.sin(e3 * Math.PI) * 0.12 }))) : t5.face !== void 0 && r4?.face === void 0 ? Fa(e2, i3, (e3) => Br(i3, { sx: 0.12 + e3 * 0.88 }), 180) : M2.includes(t5.i) || Br(i3);
        }), Pe.sfx(n3 ? `claim` : t4.cards.filter((e3) => e3.face !== void 0 && !e3.matched).length === 2 ? `miss` : `kd-stick`, { gain: 0.3 }), h3 = t4;
      }
      a3.forEach((e3, n3) => {
        let r4 = t4.cards.find((e4) => e4.i === n3), i3 = r4?.face !== void 0;
        e3.set({ disabled: i3 || u2() || l2() || !!c2() }), o3[n3].shown = !i3, d3[n3].shown = i3, f3[n3].shown = i3, p3[n3].shown = !!r4?.matched, r4?.face !== void 0 && f3[n3].src(P(`icon/${Ua[r4.face % 6]}`));
      });
    });
  } else if (a2 === `fish`) {
    let t3 = n2.beat ?? 0, r3 = 22, a3 = 40, o3 = { x: 0, y: 0, y0: 0 }, c3 = x2.add(new zt(i2, {}, (e3, n3) => {
      let r4 = o3.x * n3, i3 = o3.y * n3, a4 = o3.y0 * n3;
      e3.beginPath(), e3.moveTo(0, a4), t3 ? e3.lineTo(r4, i3) : e3.quadraticCurveTo(r4 * 0.55, a4 + (i3 - a4) * 1.75, r4, i3), e3.strokeStyle = U.gold100, e3.lineWidth = 2 * n3, e3.stroke();
    })), l3 = () => c3.update(`${t3}|${Math.round(o3.x)}|${Math.round(o3.y)}|${Math.round(o3.y0)}`), d3 = x2.add(new Ya(i2, P(`icon/cam-ly`))), f3 = x2.add(new Ja(i2, 90)), p3 = x2.add(new K(i2, {})), h3 = p3.add(new Jn(i2, {}, P(`icon/festival-float`))), g3 = x2.add(new G(i2, {}, { px: i2.fs(`x2`), weight: 800, color: U.gold100, ...Ra }, ``));
    d3.onTap(() => ae2(+!D2)), _2 = (e3, t4) => {
      c3.lay = { abs: { x: 0, y: 0 }, w: e3, h: t4 }, o3 = { x: e3 * 0.58 + Math.min(120, t4 * 0.3) * 0.17, y: t4 * 0.4 + 7, y0: t4 * 0.24 }, l3();
      let n3 = Math.min(120, t4 * 0.3);
      r3 = n3 * 0.34, a3 = n3 * 0.7, p3.lay = { abs: { x: e3 * 0.58, y: t4 * 0.4 }, w: r3, h: n3 }, h3.lay = { w: r3, h: n3 };
      let i3 = Math.min(e3 * 0.2, t4 * 0.26);
      d3.lay = { abs: { x: e3 * 0.58 + r3 / 2 - i3 / 2, y: t4 * 0.4 + n3 * 0.95 }, w: i3, h: i3 };
      let s3 = n3 * 1.25;
      f3.lay = { abs: { x: e3 * 0.58 + r3 / 2 - s3 / 2, y: t4 * 0.4 + n3 / 2 - s3 / 2 }, w: s3, h: s3 }, g3.lay = { abs: { x: e3 * 0.58 + r3 / 2 + s3 / 2 + 6, y: t4 * 0.4 + n3 / 2 - 18 } }, b2.lay = { ...b2.lay, abs: { x: 0, y: t4 * 0.2 }, w: e3 };
    };
    let v3 = (e3) => L.touch ? `${e3} ` : ``, y3 = (e3) => qa(i2, T2, e3 ? { text: v3(`↑`) + F(`ui.festival.pull`), keys: [`↑`, `Space`], variant: `gold` } : { text: v3(`↓`) + F(`ui.festival.release`), keys: [`↓`], variant: `line` }, () => ae2(e3)), [S3, C3] = m2.side ? [y3(1), y3(0)] : [y3(0), y3(1)], w3 = m2.side ? S3 : C3, k3 = m2.side ? C3 : S3;
    E2.push(w3, k3), ee2 = () => {
      w3.set({ selected: O2 && D2 === 1 }), k3.set({ selected: O2 && D2 === 0 });
    };
    let A3 = n2, j3 = () => {
      x2.c.active && (f3.shown = O2 && !u2(), f3.set(ne2()));
    };
    e2.w.scene.events.on(`update`, j3), x2.c.once(`destroy`, () => e2.w.scene.events.off(`update`, j3)), e2.bind(() => {
      let n3 = s2();
      if (t3 = n3.beat ?? 0, l3(), Br(p3, { rot: t3 ? -7 : 12, ty: t3 ? 7 : -3 }), g3.text = `${t3 ? `↑` : `↓`} ${F(t3 ? `ui.festival.pull` : `ui.festival.release`)}`, ee2(), n3.seq === A3.seq) return;
      let r4 = n3.score > A3.score;
      A3 = n3, Fa(e2, h3, (e3) => Br(h3, { ty: -Math.sin(e3 * Math.PI) * (n3.lane ? 16 : -8), rot: Math.sin(e3 * Math.PI) * (n3.lane ? 8 : -4) }), 440), Fa(e2, d3, (e3) => {
        let t4 = Math.sin(e3 * Math.PI);
        d3.sink(r4 ? 1 - t4 : 1), Br(d3, { ty: -t4 * (r4 ? a3 : 3), rot: t4 * (r4 ? -10 : 6) });
      }, r4 ? 440 : 300), Pe.sfx(r4 ? `gv-fish` : `miss`, { gain: 0.3 });
    });
  } else {
    let t3 = [], r3 = [], a3 = [], o3 = [];
    for (let e3 = 0; e3 < 3; e3++) {
      let n3 = x2.add(new Y(i2, {}, { variant: `ghost`, text: `` }, () => ae2(e3)));
      t3.push(n3), E2.push(n3), r3.push(n3.add(new Jn(i2, {}, P(`icon/festival-cloud-rock`)))), a3.push(n3.add(new Jn(i2, {}, P(`icon/festival-pearl`)))), o3.push(n3.add(new Jn(i2, {}, P(`icon/phi-kiem`))));
    }
    let c3 = x2.add(new Ja(i2, 90)), l3 = x2.add(new Jn(i2, {}));
    l3.shown = false;
    let d3 = 0, f3 = 0, p3 = 0, m3 = [], g3 = [], v3 = () => O2 ? D2 : s2().lane, y3 = () => {
      let e3 = d3 * 1.45, t4 = m3[v3()] ?? 0;
      c3.lay = { abs: { x: t4 - e3 / 2, y: p3 - e3 / 2 }, w: e3, h: e3 };
    }, S3 = (e3, n3, i3, s3, c4, l4) => t3.forEach((t4, u3) => {
      let h3 = i3 + u3 * (s3 + 8);
      t4.lay = { abs: { x: h3, y: c4 }, w: s3, h: l4 };
      let _3 = e3(u3, n3.near), v4 = e3(u3, n3.far), y4 = e3(u3, n3.sword);
      for (let e4 of [r3[u3], a3[u3]]) e4.lay = { abs: { x: _3.x - h3 - d3 / 2, y: _3.y - c4 - d3 / 2 }, w: d3, h: d3 };
      o3[u3].lay = { abs: { x: y4.x - h3 - f3 / 2, y: y4.y - c4 - f3 / 2 }, w: f3, h: f3 }, g3[u3] = { dx: v4.x - _3.x, dy: v4.y - _3.y }, m3[u3] = y4.x, p3 = y4.y;
    });
    _2 = (e3, t4) => {
      let n3 = (e3 - 32) / 3;
      d3 = f3 = Math.min(n3 * 0.48, t4 * 0.22);
      let r4 = Math.max(e3 / 1600, t4 / 900), i3 = (1600 * r4 - e3) / 2, a4 = (900 * r4 - t4) * 0.6, o4 = (t5) => Math.min(e3 - d3 / 2, Math.max(d3 / 2, t5));
      S3((e4, t5) => ({ x: o4((0.503 + (e4 - 1) * (0.166 + (t5 - 0.3) * 0.34)) * 1600 * r4 - i3), y: t5 * 900 * r4 - a4 }), { near: 0.78, far: 0.36, sword: 0.84 }, 8, n3, h2, t4 - h2 - 8), b2.lay = { ...b2.lay, abs: { x: 0, y: Math.max(h2, t4 * 0.25) }, w: e3 }, y3();
    };
    let C3 = n2.lane;
    ee2 = () => {
      let n3 = v3();
      if (t3.forEach((e3, t4) => {
        o3[t4].shown = t4 === n3, e3.set({ selected: t4 === n3 });
      }), n3 !== C3) {
        let t4 = (m3[C3] ?? 0) - (m3[n3] ?? 0), r4 = o3[n3];
        C3 = n3, Fa(e2, r4, (e3) => Br(r4, { tx: t4 * (1 - e3) }), 160), y3(), i2.dirty();
      }
    };
    let w3 = () => {
      if (!x2.c.active) return;
      let e3 = ne2(), t4 = pt() || !O2 ? 0.5 : e3, n3 = 0.55 + 0.45 * t4;
      for (let e4 = 0; e4 < 3; e4++) for (let i3 of [r3[e4], a3[e4]]) i3.shown && Br(i3, { tx: (g3[e4]?.dx ?? 0) * (1 - t4), ty: (g3[e4]?.dy ?? 0) * (1 - t4), sx: n3, sy: n3 });
      c3.shown = O2 && !u2(), c3.set(e3);
    };
    e2.w.scene.events.on(`update`, w3), x2.c.once(`destroy`, () => e2.w.scene.events.off(`update`, w3));
    let k3 = n2, A3;
    x2.c.once(`destroy`, () => clearTimeout(A3)), e2.bind(() => {
      let n3 = s2();
      if (t3.forEach((e3, t4) => {
        r3[t4].shown = t4 === n3.obstacle, a3[t4].shown = t4 === n3.pearl && n3.pearl !== n3.obstacle;
      }), ee2(), n3.seq === k3.seq) return;
      let c4 = n3.strikes > k3.strikes, u3 = n3.score > k3.score, f4 = n3.lane;
      if (c4) {
        let t4 = o3[v3()];
        Fa(e2, t4, (e3) => Br(t4, { rot: Math.sin(e3 * Math.PI * 4) * 12 }), 340);
      }
      clearTimeout(A3), l3.shown = c4 || u3, (c4 || u3) && (l3.src(P(c4 ? `icon/festival-cloud-rock` : `icon/festival-pearl`)), l3.lay = { abs: { x: m3[f4] - d3 / 2, y: p3 - d3 * 0.7 }, w: d3, h: d3 }, i2.dirty(), Fa(e2, l3, (e3) => Br(l3, { ty: -e3 * 20, a: 1 - e3 * 0.6, sx: 1 + e3 * 0.2, sy: 1 + e3 * 0.2 }), 400), A3 = setTimeout(() => {
        l3.c.active && (l3.shown = false);
      }, 450)), Pe.sfx(c4 ? `hurt` : u3 ? `loot` : `whoosh`, { gain: 0.3 }), k3 = n3;
    }), E2.push(qa(i2, T2, { text: F(`ui.festival.left`), icon: `plain-arrow`, arrow: `left`, keys: [`A`, `←`] }, () => ae2(Math.max(0, D2 - 1)))), E2.push(qa(i2, T2, { text: F(`ui.festival.right`), icon: `plain-arrow`, arrow: `right`, keys: [`D`, `→`] }, () => ae2(Math.min(2, D2 + 1))));
  }
  x2.add(y2), a2 !== `memory` && x2.add(b2), b2.shown = a2 !== `memory`, x2.replace(), e2.bind(() => {
    e2.sec(), y2.set(Wa(s2(), o2), `play`);
  });
  let oe2 = () => l2() ? F(`ui.festival.error.retry`) : c2() ? F(`ui.festival.paused`) : u2() ? F(`ui.festival.pending`) : void 0;
  e2.bind(() => {
    e2.sec();
    let t3 = oe2();
    E2.forEach((e3) => e3.set({ disabled: !!t3, reason: t3 }));
  });
  let se2 = w2 ?? S2.add(C2()), ce2 = se2.add(new K(i2, { dir: `row`, align: `center`, gap: 6, grow: +!m2.side, shrink: 1 }));
  ce2.add(new Z(i2, `ky-duyen`, m2.small ? 18 : 24));
  let le2 = ce2.add(new q(i2, { shrink: 1 }, { px: m2.small ? i2.fs(`xs`) : X(i2, 16), weight: 800, color: U.gold700 }, 1.2, 0, ``));
  le2.setWrap(m2.side ? m2.railW - 28 : Math.max(100, m2.W * 0.35)), e2.bind(() => {
    let e3 = f2();
    le2.text = e3 ? F(`ui.festival.miniLeft`, { n: e3, max: o2.rules.miniRuns }) : F(`ui.festival.practiceShort`);
  });
  let ue2 = () => V.view?.error && V.view.error !== `early` ? V.view.error : void 0, de2 = se2.add(new q(i2, { shrink: 1 }, { px: i2.fs(`xs`), weight: 700, color: U.rose600 }, 1.3, 2, ``));
  de2.setWrap(m2.side ? m2.railW : Math.max(120, m2.W * 0.4));
  let fe2 = () => {
    let e3 = ue2();
    return l2() ? F(`ui.festival.error.retry`) : c2() ? F(`ui.festival.paused`) : d2() || u2() ? F(`ui.festival.pending`) : e3 ? F(`ui.festival.error.${e3}`) : ``;
  }, pe2 = () => {
    de2.text = fe2(), de2.shown = !!de2.text;
  };
  e2.bind(() => {
    e2.sec(), pe2();
  });
  let me2 = se2.add(new K(i2, { dir: m2.side ? `col` : `row`, gap: m2.side ? 4 : 8, align: m2.side ? `stretch` : `center` })), he2 = me2.add(new Y(i2, { minH: J(i2, 28, 28) }, { size: L.row, variant: `gold`, icon: `cycle`, text: F(`ui.festival.retry`) }, ft));
  e2.bind(() => {
    e2.sec(), he2.shown = !!V.pending && !st();
  });
  let ge2 = r2.button(me2, F(`ui.festival.finish`), `miniFinish`, { session: n2.id });
  e2.bind(() => {
    e2.sec(), ge2.shown = (u2() || a2 === `memory` && s2().cards.every((e3) => e3.matched)) && !V.pending && z() - A2 > 3e3;
  }), me2.add(new Xt(i2, { minH: J(i2, 28, 28) }, { size: L.row, variant: `line`, text: F(`ui.festival.quit`), confirm: F(`ui.festival.quitSure`) }, () => r2.act(`miniQuit`, { session: n2.id })));
  let _e2 = (t3) => {
    if (!Ze.windows.events || e2.ui.tab !== `events` || e2.ui.ev !== `festival:` + n2.event || !e2.w.scene.sys.isActive()) return;
    let r3 = Ze.z.events ?? 0;
    if (Object.entries(Ze.windows).some(([e3, t4]) => t4 && (Ze.z[e3] ?? 0) > r3) || Ze.npc && (Ze.z.npc ?? 0) > r3 || t3.repeat || t3.target instanceof HTMLElement && t3.target.closest(`input, textarea, [contenteditable=true]`)) return;
    let i3 = t3.code;
    a2 === `fish` && [`ArrowUp`, `KeyW`, `Space`].includes(i3) ? (t3.preventDefault(), ae2(1)) : a2 === `fish` && [`ArrowDown`, `KeyS`].includes(i3) ? (t3.preventDefault(), ae2(0)) : a2 === `runner` && (i3 === `ArrowLeft` || i3 === `KeyA`) ? (t3.preventDefault(), ae2(Math.max(0, D2 - 1))) : a2 === `runner` && (i3 === `ArrowRight` || i3 === `KeyD`) ? (t3.preventDefault(), ae2(Math.min(2, D2 + 1))) : a2 === `memory` && Qa() === 6 && Ba.includes(i3) && (t3.preventDefault(), x2.kids.filter((e3) => e3 instanceof Y)[Ba.indexOf(i3)]?.tapNow());
  };
  e2.w.scene.input.keyboard?.on(`keydown`, _e2);
  let ve2 = Nt(100, ie2);
  x2.c.once(`destroy`, () => {
    ve2(), e2.w.scene.input.keyboard?.off(`keydown`, _e2);
  });
}
function no(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.r, s2 = n2.minigames[r2], c2 = Za(e2, t2, i2.name(r2), `fish`, a2, `soon`);
  c2.clock.text.text = F(`ui.festival.time`, { n: s2.seconds });
  let l2 = Lr(o2, P(`art/festival-mini-${r2}`), [0.5, 0.6], [[0, 0.08], [1, 0.02]], false), u2 = !c2.side, d2 = new W(o2, { dir: `col`, align: `stretch`, gap: c2.small ? 6 : 10, pad: c2.small ? [10, 12] : [16, 22, 18, 22] }, `mini-card`, { r: 14, fill: `#ffffff`, drop: [[4, 14, `rgba(20,30,60,0.28)`]] }), f2 = Math.min(c2.stageW - (c2.small ? 16 : 24), u2 && !c2.small ? 600 : 460);
  d2.lay.w = f2;
  let p2 = c2.stage((e3, t3) => {
    l2 && (l2.lay = { abs: { x: 0, y: 0 }, w: e3, h: t3 }), d2.measure(), d2.lay = { ...d2.lay, abs: { x: (e3 - f2) / 2, y: Math.max(8, (t3 - d2.mh) / 2) }, w: f2 };
  }), m2 = p2.fill;
  p2.fill = (e3) => (d2.measure(), Math.max(m2 ? m2(e3) : e3, d2.mh + 8 + 8)), l2 && p2.add(l2), p2.add(d2);
  let h2 = d2.add(new K(o2, { dir: `row`, align: `center`, justify: `center`, gap: 10 }));
  h2.add(new rn(o2, {}, { size: c2.small ? 40 : 58, icon: Pa[r2], glyph: true })), h2.add(new G(o2, {}, { px: o2.fs(c2.small ? `lg` : `xl`), weight: 900, color: U.navy900 }, i2.name(r2)));
  let g2 = d2.add(new K(o2, { dir: `row`, align: `start`, justify: `center`, gap: c2.small ? 4 : 8 })), _2 = Math.floor((f2 - 50 - (c2.small ? 30 : 48)) / 3), v2 = c2.small ? 40 : 64;
  Ha[r2].forEach((e3, t3) => {
    t3 && (g2.add(new G(o2, {}, { px: o2.fs(`xl`), weight: 900, color: U.gold500 }, `›`)).lay.pad = [v2 * 0.3, 0, 0, 0]);
    let n3 = g2.add(new K(o2, { dir: `col`, align: `center`, gap: 4, w: _2 }));
    n3.add(new rn(o2, {}, { size: v2, icon: e3, glyph: true })), n3.add(new q(o2, {}, { px: c2.small ? o2.fs(`xs`) : X(o2, 15), weight: 700, color: U.ink900, align: `center` }, 1.25, 3, F(`ui.festival.${r2}Step${t3 + 1}`, { max: 28 }))).setWrap(_2);
  }), cn(d2, F(`ui.festival.winRule`));
  let y2 = d2.add(new Wn(o2, {}, { width: () => f2 - (c2.small ? 24 : 44), gap: c2.small ? 4 : 10, rowGap: 4, justify: `center` }));
  for (let e3 of Ga(r2, n2)) y2.add(Sn(o2, `check-mark`, `${F(Va[r2][e3.key] ?? `ui.festival.goal`)} ${e3.max ? `≤` : `≥`}${e3.need}${e3.key === `rate` ? `%` : ``}`));
  pt() || Fa(e2, d2, (e3) => Br(d2, { a: e3, ty: (1 - e3) * 8 }), mt.pop);
  let b2 = u2 ? d2.add(or(o2, { dir: `row`, align: `center`, gap: 12, pad: [6, 10, 6, 14] }, `ribbon`)) : c2.rail({ dir: c2.side ? `col` : `row`, gap: 10, align: c2.side ? `stretch` : `center` }), x2 = V.view?.account.day, S2 = x2?.miniRuns ?? 0, C2 = Math.max(0, n2.rules.miniRuns - S2), w2 = c2.side ? c2.railW - 60 : c2.W * 0.55, T2 = Math.max(0, Math.min(s2.rewardPoints[S2] ?? 0, n2.rules.mini - (x2?.mini ?? 0), n2.rules.daily - (x2?.total ?? 0))), E2 = x2 && x2.total >= n2.rules.daily ? n2.rules.daily : n2.rules.mini, D2 = b2.add(new K(o2, { dir: `row`, gap: 10, align: `center`, grow: +!c2.side, shrink: 1 }));
  C2 && T2 && D2.add(new er(o2, {}, { glyph: `paper-lantern`, amount: T2, name: F(`ui.festival.bank`) }, c2.small ? 40 : 48));
  let O2 = D2.add(new K(o2, { dir: `col`, gap: 2, shrink: 1, grow: 1 }));
  O2.add(new q(o2, {}, { px: o2.fs(`sm`), weight: 800, color: C2 && T2 ? U.gold700 : U.ink900 }, 1.3, 2, C2 ? T2 ? F(`ui.festival.miniReward`, { n: T2 }) : F(`ui.festival.dayCap`, { max: E2 }) : F(`ui.festival.practiceShort`))).setWrap(w2), O2.add(new q(o2, {}, { px: o2.fs(`xs`), weight: 600, color: U.ink700 }, 1.3, 3, C2 ? F(`ui.festival.miniLeft`, { n: C2, max: n2.rules.miniRuns }) : F(`ui.festival.practiceNote`, { max: n2.rules.miniRuns }))).setWrap(w2), c2.side && b2.add(new K(o2, { grow: 1 }));
  let k2 = u2 ? d2.add(new K(o2, { dir: `row`, justify: `center` })) : b2, A2 = i2.button(k2, F(C2 ? `ui.festival.start` : `ui.festival.practice`), `miniStart`, { choice: r2 }, () => z() + (s2.seconds + 5) * 1e3 > n2.to ? F(`ui.festival.miniClosing`) : void 0);
  A2.set({ size: `lg` }), A2.lay.minH = J(o2, 44, 48), c2.side || (A2.lay.minW = u2 ? c2.small ? 200 : 280 : Math.min(240, c2.W * 0.3));
  let j2 = () => {
    let e3 = V.resultAction === `miniStart` ? V.view?.error : void 0;
    return e3 && e3 !== `early` ? F(`ui.festival.error.${e3}`) : ``;
  }, M2 = i2.text(u2 ? d2 : b2, j2, U.rose600);
  M2.setWrap(u2 ? f2 - (c2.small ? 24 : 44) : c2.railW), M2.shown = false, e2.bind(() => {
    let e3 = !!j2();
    M2.shown !== e3 && (M2.shown = e3, p2.replace());
  }), p2.replace();
}
function ro(e2, t2, n2, r2) {
  let i2 = r2 ? `` : `saturate(0.55) brightness(0.92)`, a2 = [[4, 10, `rgba(20,30,60,0.35)`]], o2 = n2 === `memory` ? [0, 1].flatMap(() => [t2.add(new Jn(e2, {}, P(`quality/slot-1`), { filter: i2, shadows: a2 })), t2.add(new Jn(e2, {}, P(`icon/${Ua[0]}`), { filter: i2 }))]) : [t2.add(new Jn(e2, {}, P(n2 === `fish` ? `icon/cam-ly` : `icon/phi-kiem`), { filter: i2, shadows: a2 }))];
  return (e3) => {
    if (n2 !== `memory`) {
      o2[0].lay = { abs: { x: 0, y: 0 }, w: e3, h: e3 };
      return;
    }
    let t3 = e3 * 0.6;
    [[0, e3 * 0.3], [e3 - t3, e3 * 0.1]].forEach(([e4, n3], r3) => {
      o2[r3 * 2].lay = { abs: { x: e4, y: n3 }, w: t3, h: t3 }, o2[r3 * 2 + 1].lay = { abs: { x: e4 + t3 * 0.16, y: n3 + t3 * 0.16 }, w: t3 * 0.68, h: t3 * 0.68 };
    });
  };
}
function io(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.r, s2 = V.mini, c2 = L.narrow || L.short, l2 = L.dev === `phone`, u2 = r2.won ?? (r2.points ?? 0) > 0, d2 = r2.points ?? 0, f2 = n2.rules, p2 = V.view?.account.day, m2 = Math.max(0, f2.miniRuns - (p2?.miniRuns ?? 0)), h2 = r2.practice ? F(`ui.festival.practiceNote`, { max: f2.miniRuns }) : u2 && d2 ? m2 ? F(`ui.festival.miniLeft`, { n: m2, max: f2.miniRuns }) : F(`ui.festival.runsDone`, { max: f2.miniRuns }) : u2 ? F(`ui.festival.dayCap`, { max: p2 && p2.total >= f2.daily ? f2.daily : f2.mini }) : F(`ui.festival.missKept`, { n: m2, max: f2.miniRuns }), g2 = e2.inner(), _2 = Lr(o2, P(`art/festival-mini-${s2}`), [0.5, 0.6], [[0, 0.5], [0.35, 0.12], [0.7, 0.18], [1, 0.45]], false), v2 = new xr(o2, {}, { color: U.gold100, at: [0.5, 0.45], stop: 0.6 }), y2 = new K(o2, { dir: `col`, align: `stretch`, gap: c2 ? 4 : 10 }), b2 = y2.add(new K(o2, { dir: `col`, align: `center`, gap: 2 }));
  b2.add(new G(o2, {}, { px: o2.fs(`sm`), weight: 800, color: U.gold100, ...Ra }, r2.practice ? `${i2.name(s2)} · ${F(`ui.festival.practice`)}` : i2.name(s2))), b2.add(new G(o2, {}, { px: o2.fs(`x3`), weight: 800, color: u2 ? U.gold200 : `#ffffff`, ...Ra, stroke: c2 ? 4 : 5 }, F(u2 ? `ui.festival.miniWon` : `ui.festival.miniMissed`)));
  let x2 = y2.add(new K(o2, { dir: `col`, align: `center`, justify: `center`, gap: c2 ? 4 : 10, grow: 1 })), S2 = x2.add(new K(o2, {})), C2 = u2 ? S2.add(new br(o2, {}, { size: 120, border: 5, color: U.gold300 })) : null, w2 = ro(o2, S2, s2, u2), T2 = r2.goals?.length ? x2.add(new Ka(o2, {}, s2, r2.goals, false, true)) : null;
  T2?.set(r2.goals, `final`);
  let E2 = y2.add(new zr(o2, { dir: l2 ? `col` : `row`, align: l2 ? `stretch` : `center`, gap: 12, pad: c2 ? [8, 12] : [12, 16] })), D2 = u2 ? new Sr(o2, { abs: c2 ? { r: 10, y: 8 } : { r: 22, y: 16 } }, F(`ui.res.vault.seal`).split(`|`), c2 ? 52 : 76) : null, O2 = t2.add(new Rr(o2, { w: g2, h: 240 }, () => g2, (e3, t3) => {
    let n3 = c2 ? 8 : 16;
    _2.lay = { abs: { x: 0, y: 0 }, w: e3, h: t3 }, v2.lay = { abs: { x: 0, y: 0 }, w: e3, h: t3 }, y2.lay = { ...y2.lay, abs: { x: 12, y: n3 }, w: e3 - 24, h: t3 - n3 - 12 }, T2 && (T2.lay.w = Math.min(e3 - 24, 620)), E2.lay.w = e3 - 24;
    for (let e4 of [b2, E2, ...T2 ? [T2] : []]) e4.measure();
    let r3 = Math.floor(Math.min(L.short ? 130 : 170, t3 - n3 - 12 - b2.mh - E2.mh - (T2?.mh ?? 0) - (y2.lay.gap ?? 0) * 2 - (x2.lay.gap ?? 0) - 8));
    S2.shown = r3 >= 44, S2.lay = { w: r3, h: r3 }, w2(r3), C2 && (C2.lay.abs = { x: r3 / 2 - 156, y: r3 / 2 - 156 });
  }));
  O2.fill = () => {
    let t3 = e2.w.bodyMax(O2);
    return Math.max(240, l2 || L.dev === `tablet` ? Math.min(g2 * (l2 ? 1.1 : 0.75), t3) : t3);
  }, O2.add(_2), O2.add(v2), O2.add(y2), D2 && O2.add(D2);
  let k2 = E2.add(new K(o2, { dir: `row`, gap: 10, align: `center`, grow: 1, shrink: 1 }));
  d2 > 0 && k2.add(new er(o2, {}, { glyph: `paper-lantern`, amount: d2, name: F(`ui.festival.bank`) }, c2 ? 40 : 62));
  let A2 = k2.add(new K(o2, { dir: `col`, gap: 2, grow: 1, shrink: 1 }));
  d2 > 0 && A2.add(new G(o2, {}, { px: c2 ? o2.fs(`sm`) : X(o2, 24), weight: 900, color: U.navy900 }, `+${d2} ${F(`ui.festival.bank`)}`)), A2.add(new q(o2, {}, { px: o2.fs(`sm`), weight: 700, color: U.ink900 }, 1.3, 3, h2)).setWrap(l2 ? g2 - 90 : Math.max(160, g2 - 440));
  let j2 = V.view?.account.rounds[n2.key]?.earned ?? 0, M2 = V.view?.account.rounds[n2.key]?.got ?? [], ee2 = n2.event.milestones.find((e3, t3) => !M2.includes(t3)), te2 = ee2 ? F(`ui.festival.nextTier`, { n: I(Math.min(j2, ee2.need)), max: I(ee2.need) }) : F(`ui.festival.complete`);
  A2.add(new q(o2, {}, { px: o2.fs(`xs`), weight: 700, color: U.ink700 }, 1.2, 0, te2)).setWrap(l2 ? g2 - 90 : Math.max(160, g2 - 440));
  let N2 = E2.add(new K(o2, { dir: `row`, gap: 8, ...l2 ? { justify: `end` } : {} }));
  N2.add(new Y(o2, { minH: J(o2, 36, 40) }, { size: L.ctl, variant: `line`, icon: `pagoda`, text: F(`ui.festival.toFestival`) }, a2.leave)), N2.add(new Y(o2, { minH: J(o2, 36, 40) }, { size: L.ctl, variant: `gold`, text: F(m2 ? `ui.festival.playAgain` : `ui.festival.practice`) }, a2.again)), O2.replace(), u2 && (v2.fire(260), C2?.fire(260), D2?.slam(380)), pt() || (Fa(e2, b2, (e3) => Br(b2, { sx: 0.92 + e3 * 0.08, sy: 0.92 + e3 * 0.08, a: e3 }), mt.pop), Fa(e2, S2, (e3) => Br(S2, { sx: 0.7 + e3 * 0.3, sy: 0.7 + e3 * 0.3, a: e3 }), mt.pop + 120)), V.heardResult !== V.view?.request && (V.heardResult = V.view?.request ?? ``, Pe.sfx(u2 ? `claim` : `miss`, { gain: 0.4 }));
}
function ao(e2, t2) {
  if (!Number.isInteger(e2) || !Number.isInteger(t2) || e2 < 2 || t2 < 2) return [];
  let n2 = [];
  for (let t3 = 0; t3 < e2; t3++) n2.push({ x: t3, y: 0 });
  for (let r2 = 1; r2 < t2; r2++) n2.push({ x: e2 - 1, y: r2 });
  for (let r2 = e2 - 2; r2 >= 0; r2--) n2.push({ x: r2, y: t2 - 1 });
  for (let e3 = t2 - 2; e3 > 0; e3--) n2.push({ x: 0, y: e3 });
  return n2;
}
function oo(e2, t2, n2) {
  return !Number.isInteger(n2) || n2 < 1 || !Number.isInteger(e2) || e2 < 0 || e2 >= n2 || t2.length > 10 || t2.some((e3) => !Number.isInteger(e3) || e3 < 1 || e3 > 6) ? [] : Array.from({ length: t2.reduce((e3, t3) => e3 + t3, 0) }, (t3, r2) => (e2 + r2 + 1) % n2);
}
var so = `festival:`, co = (e2) => i[e2]?.icon ?? `checklist`, lo = { exchange: `paper-lantern`, bounty: co(`boss`), craft: `knot`, draw: `ky-duyen`, grid: `present`, board: `dice-six-faces-five`, journey: `checklist`, community: `three-friends` }, uo = `paper-lantern`, fo = `ky-duyen`, po = `#fcf9ef`, mo = (e2) => F(`ui.festival.${e2 === `fish` ? `fishing` : e2}`), ho = (e2, t2) => me.events.find((t3) => t3.id === e2.id)?.[t2] === e2[t2] ? ze(`content.festival.${e2.id}.${t2}`, e2[t2]) : e2[t2], go = (e2) => ho(e2, `name`), _o = (e2) => e2.art, vo = () => ({ free: 0, paid: 0, tickets: 0, pity: 0, fragments: [0, 0, 0], crafted: 0, grid: [], position: 0, laps: 0 }), yo = () => ({ earned: 0, sources: {}, tasks: {}, got: [], bought: {}, days: [] }), bo = (e2) => V.view?.account.banks[e2] ?? vo(), $ = (e2) => V.view?.account.rounds[e2] ?? yo(), xo = (e2) => ({ items: [{ id: r[e2] ? h(e2) : e2, qty: 1 }] }), So = (e2) => B.item(r[e2] ? h(e2) : e2), Co = (e2) => pe(V.view?.account ?? { banks: {} }, e2, bo(e2.event.id)), wo = (e2) => {
  let t2 = Co(e2);
  return t2.free + t2.paid;
}, To = (e2) => e2.group === `set` ? r[e2.id] : void 0, Eo = (e2, t2) => Me(Co(e2), t2), Do = (e2) => V.view ? ge(e2, { paid: Ce(V.view.account, e2) }, $(e2.key), V.view.account.month, R.cos?.own ?? [], z()) : 0, Oo = (e2) => `${Number(e2.slice(5, 7))}/${e2.slice(0, 4)}`, ko = (e2) => {
  let t2 = bo(e2);
  return t2.tickets + (t2.paidTickets ?? 0);
}, Ao = (e2, t2 = 1) => H.geoOff.includes(`festivalDraw`) && t2 > bo(e2).tickets ? F(`ui.festival.error.geo`) : void 0, jo = (e2) => V.view?.rounds.find((t2) => t2.event.id === e2.ui.ev.slice(9)), Mo = (e2) => {
  let t2 = V.view?.session, n2 = jo(e2);
  return n2 && t2?.event === n2.event.id && t2.round === n2.key ? t2 : void 0;
}, No = `away:`, Po = (e2) => {
  let t2 = Mo(e2);
  return t2 && (V.intro || V.choices[No + t2.event] !== t2.id) ? t2 : void 0;
}, Fo = (e2) => {
  let t2 = Mo(e2);
  V.intro = false, t2 && (V.choices[No + t2.event] = t2.id), e2.w.body.scrollTo(0);
}, Io = (e2) => {
  let t2 = jo(e2);
  return !!t2 && V.resultEvent === t2.event.id && V.resultAction === `miniFinish` && !!V.view?.result;
}, Lo = (e2) => z() >= e2.from && z() <= e2.to, Ro = (e2) => z() >= e2.from && z() <= e2.claimUntil, zo = (e2) => _e(e2.event) ? e2 : V.view?.rounds.find((t2) => _e(t2.event) && t2.event.slot === e2.event.slot && Lo(t2)), Bo = (e2, t2, n2 = 36) => new er(e2, {}, { glyph: uo, amount: t2, name: F(`ui.festival.bank`) }, n2), Vo = (e2, t2, n2 = 36) => new er(e2, {}, { glyph: fo, amount: t2, name: F(`ui.festival.tickets`) }, n2), Ho = (e2) => {
  let t2 = z();
  return e2.haltAll || t2 > e2.claimUntil ? `off` : t2 >= e2.from && t2 <= e2.to ? `live` : `soon`;
};
function Uo(e2) {
  let t2 = z();
  return e2.haltAll ? F(`ui.festival.paused`) : t2 < e2.from ? F(`ui.activity.timeStarts`, { left: ht(e2.from - t2) }) : t2 <= e2.to ? F(`ui.activity.timeLeft`, { left: ht(e2.to - t2) }) : t2 <= e2.claimUntil ? F(`ui.festival.grace`, { left: ht(e2.claimUntil - t2) }) : F(`ui.activity.closed`);
}
var Wo = (e2) => F(`ui.festival.needRealm`, { realm: B.level(e2) });
function Go(e2, t2 = false, n2 = false) {
  let r2 = jo(e2), i2 = V.view;
  if (!r2 || !i2) return F(`ui.festival.loading`);
  if (V.pending && !st()) return F(`ui.festival.pending`);
  if (!it.room || Ze.connection === `lost`) return F(`ui.festival.error.retry`);
  if (r2.haltAll || (t2 ? r2.haltBuy : !n2 && r2.haltEarn)) return F(`ui.festival.paused`);
  if (!(n2 ? Ro(r2) : Lo(r2))) return z() > r2.claimUntil ? F(`ui.festival.error.closed`) : Uo(r2);
  let a2 = Ue();
  if (!a2 || S(a2) < i2.config.minLevel) return Wo(i2.config.minLevel);
}
function Ko(e2, n2, r2 = {}, i2) {
  let a2 = jo(e2);
  if (!a2) return;
  if (i2) {
    let r3 = a2.key !== i2.key || a2.revision !== i2.revision ? F(`ui.festival.error.closed`) : Go(e2, n2 !== `exchange`, n2 === `exchange`);
    if (r3) {
      t(r3, `error`);
      return;
    }
  }
  if (!it.room || Ze.connection === `lost` || st()) return;
  V.resultEvent = a2.event.id, V.resultAction = n2, V.view && (V.view.result = void 0);
  let o2, s2 = n2 === `exchange` ? a2.event.offers.find((e3) => e3.id === r2.choice) : void 0;
  s2 && (o2 = s2.choices?.length ? xo(s2.choices[r2.value ?? 0]) : s2.give), Xs = s2?.group === `set` ? s2.id : ``, (n2 === `packDay` || n2 === `packRound`) && (o2 = { items: be(a2, n2 === `packDay` ? `day` : `round`, r2.value ?? 0).items }), [`draw`, `grid`, `board`].includes(n2) && (o2 = xo(n2 === `grid` ? r2.choice ?? a2.event.featured : a2.event.featured)), (o2?.items?.length || o2?.linhThach || o2?.khoa) && dt(``, n2 === `packDay` || n2 === `packRound` ? `buy` : `claim`, 0, o2), at({ ...r2, event: a2.event.id, round: a2.key, action: n2 });
}
function qo(e2, t2, n2, r2 = U.ink700) {
  return t2.add(new q(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 600, color: r2 }, 1.4, 0, n2));
}
function Jo(e2, t2, n2, r2) {
  let i2 = qo(e2.r, t2, n2(), r2);
  return e2.bind(() => {
    e2.sec(), i2.text = n2();
  }), i2;
}
var Yo = (e2) => F(`ui.festival.expiry`, { left: ht(Math.max(0, e2.claimUntil - z())) }), Xo = (e2) => e2.claimUntil - z() < 864e5 ? U.rose600 : U.ink700;
function Zo(e2, t2, n2, r2, i2) {
  let a2 = jo(e2);
  if (!a2) return;
  if (n2 === `buyPoints`) {
    Qo(e2, t2, a2, r2.n ?? 100, i2);
    return;
  }
  let o2 = r2.value ?? 0, s2 = n2 === `packDay` ? `day` : `round`, c2 = n2 === `premium` ? { points: a2.rules.premiumPoints ?? 220, tickets: 0, items: [] } : be(a2, s2, o2), l2 = n2 === `premium`, u2 = n2 === `premium` ? a2.rules.premiumPrice ?? 200 : he(a2, s2, o2), d2 = lr(e2.w.scene, Gt(t2), { title: n2 === `packRound` ? F(`ui.festSet.packTier`, { n: o2 + 1 }) : F({ packDay: `ui.festival.dailyPack`, premium: `ui.festival.buyPaid` }[n2]), icon: l2 ? uo : `present`, label: F(`ui.npc.buy`), blocked: !!i2, why: i2, price: { amount: u2, glyph: l2 ? `tien-ngoc` : `kim-phieu`, label: F(l2 ? `ui.money.ngoc` : `ui.money.phieu`), have: l2 ? H.wallet.ngoc : H.wallet.phieu ?? 0 } }, (e3, t3, n3) => {
    let r3 = e3.add(new K(t3, { dir: `row`, gap: 4, align: `center` }));
    c2.points && r3.add(Bo(t3, c2.points)), c2.tickets && r3.add(Vo(t3, c2.tickets)), c2.items.length && e3.add(new Er(t3, {}, { items: c2.items }, 36, () => n3)), qo(t3, e3, Yo(a2), Xo(a2)).setWrap(n3);
  }, () => {
    Ut(d2.root), Ko(e2, n2, r2, a2);
  });
}
function Qo(e2, t2, n2, r2, i2) {
  let a2 = Do(n2), o2 = Math.min(r2, a2), s2 = a2 <= 0 ? Ts(n2) : void 0;
  tn(e2.w.scene, Gt(t2), { title: F(`ui.festival.buyPointsTitle`), icon: uo, price: n2.rules.pointPrice, cur: `ngoc`, have: H.wallet.ngoc, qty: Math.max(1, o2), max: Math.max(1, o2, Math.min(1e4, a2, Math.floor(H.wallet.ngoc / n2.rules.pointPrice))), confirmLabel: F(`ui.npc.buy`), blocked: !!(i2 ?? s2), why: i2 ?? s2, body: (e3, t3, r3, i3) => {
    let a3 = e3.add(new K(t3, { dir: `row`, gap: 6, align: `center` }));
    a3.add(Bo(t3, r3)), a3.add(new q(t3, { shrink: 1 }, { px: t3.fs(`sm`), weight: 700, color: U.ink900 }, 1.2, 3, F(`ui.festSet.buyNote`, { n: I(r3) }))).setWrap(i3 - 60), qo(t3, e3, Yo(n2), Xo(n2)).setWrap(i3);
  }, onconfirm: (t3) => {
    Vt(), Ko(e2, `buyPoints`, { n: t3 }, n2);
  } });
}
function $o(e2, t2, n2, r2, i2 = {}, a2, o2 = false, s2 = false, c2 = 0) {
  let l2 = t2.add(new Y(e2.r, { minH: J(e2.r, 28, 28) }, { size: L.ctl, variant: `gold`, text: typeof n2 == `string` ? n2 : n2() }, () => {
    Ko(e2, r2, typeof i2 == `function` ? i2() : i2);
  }));
  return e2.bind(() => {
    e2.sec();
    let t3 = Go(e2, o2, s2) ?? a2?.();
    l2.set({ busy: st(), disabled: !!t3, reason: t3, text: typeof n2 == `string` ? n2 : n2() }), c2 && (l2.lay.h = c2);
  }), l2;
}
var es = (e2) => ({ act: (t2, n2) => Ko(e2, t2, n2), button: (t2, n2, r2, i2, a2) => $o(e2, t2, n2, r2, i2, a2), text: (t2, n2, r2) => Jo(e2, t2, n2, r2), name: mo, back: () => Fo(e2), sub: () => {
  let t2 = jo(e2);
  return t2 ? `${F(`ui.festival.group`)} · ${Rc(t2)}` : F(`ui.festival.group`);
} }), ts = (e2) => e2.ui.ev.startsWith(so), ns = lt(``);
function rs(e2) {
  let t2 = V.view;
  if (!t2 || !e2.ui.ev.startsWith(ns)) return;
  let n2 = e2.ui.ev.slice(ns.length), r2 = t2.rounds.filter(Lo), i2 = r2.find((e3) => e3.event.offers.some((e4) => e4.id === n2)) ?? r2.find((e3) => e3.event.offers.some((e4) => e4.group === `set`)) ?? r2[0];
  e2.ui.ev = i2 ? so + i2.event.id : ``, i2 && (V.page = `shop`);
}
function is(e2) {
  if (!ts(e2)) return false;
  if (Po(e2)) Fo(e2);
  else if (Io(e2)) V.resultAction = ``;
  else if (V.intro) V.intro = false;
  else if (V.page !== `play`) V.page = `play`, e2.w.body.scrollTo(0);
  else return false;
  return true;
}
function as(e2) {
  if (e2.ui.ev.startsWith(ns)) return V.view && queueMicrotask(() => rs(e2)), `${e2.ui.ev}|${!!V.view}`;
  let t2 = jo(e2), n2 = Po(e2), r2 = V.page === `play` && !n2 && !V.intro ? `${Be.w}×${Be.h}` : ``;
  return `${e2.ui.ev}|${V.page}|${t2 ? vs(t2).id : ``}|${t2?.key ?? `loading`}|${t2?.revision ?? 0}|${t2 ? Ho(t2) : ``}|${n2?.id ?? ``}|${V.intro}|${Io(e2)}|${L.dev}|${L.short}|${r2}`;
}
function os(e2, t2) {
  return t2.rounds.filter((e3) => e3.claimUntil >= t2.now && e3.from <= t2.now + 6048e5).sort((e3, t3) => Number(Lo(t3)) - Number(Lo(e3)) || e3.from - t3.from).map((t3) => ({ round: t3, ready: gs(t3), sub: Uo(t3), prog: e2.inner() > 500 ? ss(t3) : `` }));
}
function ss(e2) {
  let t2 = hs(e2);
  if (t2 >= 0) return F(`ui.festival.tierReady`, { n: I(ps(e2, t2)) });
  let n2 = $(e2.key), r2 = ms(e2), i2 = e2.event.milestones.findIndex((e3, t3) => !n2.got.includes(t3));
  if (i2 < 0) return F(`ui.festival.complete`);
  let a2 = ps(e2, i2);
  return F(`ui.festival.nextTier`, { n: I(Math.min(r2, a2)), max: I(a2) });
}
function cs(e2) {
  let t2 = z(), n2 = [0, 7, 14, 21, 28, 35].flatMap((n3) => e2.config.events.filter((e3) => !e3.disabled).map((r3) => ({ e: r3, from: Se(e2.config, De(t2 + n3 * 864e5), r3.slot).from }))).filter((e3) => e3.from > t2).sort((e3, t3) => e3.from - t3.from)[0];
  if (!n2) return;
  let r2 = F(`ui.activity.timeStarts`, { left: ht(n2.from - t2) });
  return [F(`ui.festival.nextRound`, { time: go(n2.e) }), r2.charAt(0).toLocaleUpperCase(Le.locale) + r2.slice(1)];
}
function ls(e2) {
  let t2 = V.view;
  return t2?.config.enabled ? os(e2, t2).map(({ round: t3, ready: n2, sub: r2 }) => ({ id: `${so}${t3.event.id}`, name: go(t3.event), art: _o(t3.event), monthly: true, ready: n2, live: Lo(t3), started: $(t3.key).earned > 0, from: t3.from, to: t3.to, time: r2, progress: ss(t3), ...((e3) => {
    let n3 = t3.event.milestones[e3];
    return { tier: e3, reward: n3?.reward, ...n3 && !n3.reward?.items?.length && n3.points ? { cur: { glyph: uo, amount: n3.points, name: F(`ui.festival.bank`) } } : {} };
  })(hs(t3) >= 0 ? hs(t3) : t3.event.milestones.findIndex((e3, n3) => !$(t3.key).got.includes(n3))), now: () => {
    e2.sec();
    let n3 = V.view?.rounds.find((e3) => e3.key === t3.key) ?? t3;
    return { time: Uo(n3), progress: ss(n3) };
  }, go: () => {
    e2.ui.ev = `${so}${t3.event.id}`, V.page = `play`, e2.w.body.toStart();
  } })) : [];
}
function us(e2, t2) {
  let n2 = e2.w.scene.scale, r2 = n2.width >= n2.height, i2 = L.short, a2 = t2.add(new Zt(e2.r, {}, { retry: ft, scene: { split: r2, ratio: i2 ? 0.6 : 0.63, h: (t3) => {
    let n3 = e2.w.bodyMax(a2) - 4;
    return r2 ? Math.max(i2 ? 230 : 320, i2 ? n3 : Math.min(560, n3)) : Math.max(160, Math.min(e2.inner() * 0.86, n3 - t3 - 16));
  } } }));
}
function ds(e2, t2) {
  let n2 = e2.r, r2 = jo(e2);
  if (e2.ui.ev.startsWith(ns)) {
    us(e2, t2);
    return;
  }
  let i2 = Po(e2);
  if (i2) {
    V.intro && queueMicrotask(() => {
      V.intro = false, delete V.choices[No + i2.event];
    }), to(e2, t2, i2, es(e2));
    return;
  }
  if (r2 && Io(e2)) {
    io(e2, t2, r2, V.view.result, es(e2), { again: () => {
      V.resultAction = ``, V.intro = true;
    }, leave: () => {
      V.resultAction = ``;
    } });
    return;
  }
  if (r2 && V.intro) {
    no(e2, t2, r2, ve(r2, z()), es(e2), () => {
      V.intro = false;
    });
    return;
  }
  if (!V.view) {
    us(e2, t2);
    return;
  }
  if (!r2) {
    let r3 = cs(V.view), i3 = V.view.error, a3 = t2.add(new Gr(n2, { art: `art/festival-board`, fy: 0.5, icon: `calendar`, kicker: F(`ui.eventHub.v2.soon`), name: F(`ui.festival.group`), sub: F(`ui.festival.empty`), ...r3 ? { gate: { cap: r3[0], rows: [{ text: r3[1] }] } } : {}, ...i3 ? { acts: (e3, t3) => {
      e3.add(new Y(t3, { minH: J(t3, 28, 28) }, { size: L.ctl, variant: `gold`, icon: `cycle`, text: F(`ui.festival.retry`) }, ft));
    } } : {} }, { width: () => e2.inner() - (L.narrow ? 8 : 24), minH: () => e2.w.bodyMax(a3) }));
    return;
  }
  let a2 = r2.event, o2 = Jr(n2, t2, { id: e2.ui.ev, w: e2.inner(), floor: () => 0, head: { title: go(a2), occasion: F(`ui.festival.group`), time: Rc(r2), rules: [F(`ui.festival.rulesText`)], pass: false, art: P(Yr(a2.kind, L.short)) } });
  e2.bind(() => {
    e2.sec();
    let t3 = o2.body.timeTx;
    t3 && (t3.text = Rc(jo(e2) ?? r2));
  }), t2 = o2.body;
  let s2 = [[`play`, F(`ui.festival.playTab`), lo[a2.kind]], [`shop`, F(`ui.festival.shopTab`), `shop`], [`milestones`, F(`ui.festival.milestonesTab`), `checklist`], [`packs`, F(`ui.festival.packsTab`), `present`]], c2 = new fr(n2, { w: e2.inner() }, { items: s2, value: V.page, row: true, strip: true, fade: po, dot: (t3) => t3 === `milestones` ? gs(r2) : t3 === `shop` && !Cs(e2, r2, vs(r2)).wait }, (t3) => {
    V.page = t3, e2.w.body.scrollTo(0);
  });
  if (t2.add(c2), V.page === `packs`) {
    let i3 = Jo(e2, t2.add(new K(n2, { dir: `col`, pad: [0, 10] })), () => Yo(r2));
    i3.setWrap(Math.max(1, e2.inner() - 20)), e2.bind(() => {
      e2.sec(), i3.style({ color: Xo(r2) });
    });
  }
  let l2 = ``;
  e2.bind(() => {
    e2.sec();
    let t3 = `${gs(r2)}|${!Cs(e2, r2, vs(r2)).wait}`;
    t3 !== l2 && (l2 = t3, c2.refresh());
  });
  let u2 = Jo(e2, t2, () => V.view?.error ? V.view.error === `level` ? Wo(V.view.config.minLevel) : F(`ui.festival.error.${V.view.error}`) : ``), d2 = () => !!V.view?.error && V.view.error !== `retry`;
  u2.setWrap(e2.inner()), u2.shown = d2(), e2.bind(() => {
    u2.shown = d2(), u2.style({ color: U.rose600 });
  });
  let f2 = t2.add(new Y(n2, { minH: J(n2, 28, 28) }, { size: L.ctl, variant: `gold`, icon: `cycle`, text: F(`ui.festival.retry`) }, ft)), p2 = () => !!V.pending && !st();
  if (f2.shown = p2(), e2.bind(() => {
    f2.shown = p2();
  }), V.page === `shop`) {
    jc(e2, t2, r2);
    return;
  }
  if (V.page === `milestones`) {
    sc(e2, t2, r2);
    return;
  }
  if (V.page === `packs`) {
    Lc(e2, t2, r2), Qs(e2, t2, r2);
    return;
  }
  Ys(e2, t2, r2);
}
var fs = (e2) => {
  let t2 = V.view.account.month;
  return F(`ui.festival.rareLimits`, { books: t2.books, pages: t2.pages, bookMax: e2.rules.books, pageMax: e2.rules.pages });
}, ps = (e2, t2) => e2.event.kind === `community` ? xe(V.view?.rounds.find((t3) => t3.key === e2.key) ?? e2, t2) : e2.event.milestones[t2].need, ms = (e2) => e2.event.kind === `community` ? V.view?.rounds.find((t2) => t2.key === e2.key)?.community ?? 0 : $(e2.key).earned, hs = (e2) => rt(e2)[0] ?? -1, gs = (e2) => hs(e2) >= 0, _s = (e2, t2) => ($(e2.key).bought[t2.id] ?? 0) >= t2.limit || (t2.group === `cosmetic` || t2.group === `set`) && [R.cos?.own ?? [], V.view?.account.month.cosmetics ?? []].some((e3) => e3.includes(t2.id)) || t2.group === `book` && (V.view?.account.month.books ?? 0) >= e2.rules.books, vs = (e2) => {
  let t2 = e2.event.offers, n2 = t2.find((t3) => t3.id === V.goals[e2.event.id]), r2 = t2.find((t3) => t3.id === e2.event.featured);
  return [n2, ...t2.filter((e3) => e3.group === `set` && !e3.paid), r2, ...t2.filter((e3) => e3.group === `cosmetic` || e3.group === `book`)].find((t3) => t3 && !_s(e2, t3)) ?? n2 ?? r2 ?? t2[0];
}, ys = (e2) => e2.choices?.length ? V.choices[e2.id] ?? e2.choices[0] : e2.give.items?.[0]?.id ?? e2.id, bs = (e2) => e2.choices?.length ? xo(ys(e2)) : e2.give, xs = (e2) => ({ choice: e2.id, value: e2.choices ? e2.choices.indexOf(ys(e2)) : 0 }), Ss = (e2) => Math.ceil(e2.cost / 100);
function Cs(e2, t2, n2) {
  let r2 = $(t2.key), i2 = bo(t2.event.id), a2 = Eo(t2, n2), o2 = n2.group === `set`, s2 = o2 ? n2.id : n2.group === `cosmetic` ? ys(n2).replace(/^cos_/, ``) : void 0;
  if ((r2.bought[n2.id] ?? 0) >= n2.limit || s2 && (R.cos?.own.includes(s2) || V.view?.account.month.cosmetics.includes(s2))) return { text: F(`ui.festival.goalDone`), tone: U.ink500, frac: 1, wait: true };
  let c2 = o2 ? void 0 : t2.event.kind === `craft` ? F(`ui.festival.relics`, { n: i2.crafted, max: Ss(n2) }) : t2.event.kind === `bounty` ? F(`ui.festival.bountyGate`, { n: Math.min(ws, r2.sources.boss ?? 0), max: ws }) : void 0, l2 = Go(e2, false, true), u2 = l2 ?? Ac(t2, n2);
  if (!u2) return { text: F(`ui.festival.goalReady`), tone: U.jade600, frac: 1, extra: c2, wait: false };
  let d2 = o2 ? 1 : t2.event.kind === `craft` ? i2.crafted / Ss(n2) : t2.event.kind === `bounty` ? Math.min(ws, r2.sources.boss ?? 0) / ws : 1;
  return { text: l2 ?? (a2 < n2.cost && !n2.paid ? F(`ui.festival.more`, { n: I(n2.cost - a2) }) : u2), tone: l2 ? U.rose600 : U.ink700, frac: Math.min(1, a2 / Math.max(1, n2.cost), d2), extra: c2, wait: true, shut: !!l2 };
}
var ws = 60, Ts = (e2) => e2.event.kind === `bounty` && ($(e2.key).sources.boss ?? 0) < ws ? F(`ui.festival.bountyGate`, { n: $(e2.key).sources.boss ?? 0, max: ws }) : F(`ui.festSet.pointsFull`), Es = (e2, t2) => xt(t2, e2) ?? t2 * St() / Ke() * bt(t2), Ds = (e2, t2) => Math.max(0.6, Math.min(1.15, t2 * Ke() / xn(1, e2))), Os = (e2, t2, n2 = U.navy900, r2 = 900) => ({ px: Es(e2, t2), weight: r2, color: n2 });
function ks(e2, t2, n2, r2, i2, a2 = 1) {
  let o2 = Math.max(6, i2 * 0.2);
  return t2.add(new zt(e2, { abs: { x: n2 - i2 / 2, y: r2 - o2 / 2 }, w: i2, h: o2 }, (e3, t3, n3, r3) => {
    e3.save(), e3.translate(n3 / 2, r3 / 2), e3.scale(1, r3 / n3);
    let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, n3 / 2);
    i3.addColorStop(0, `rgba(0,0,0,${0.26 * a2})`), i3.addColorStop(0.55, `rgba(0,0,0,${0.13 * a2})`), i3.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = i3, e3.beginPath(), e3.arc(0, 0, n3 / 2, 0, Math.PI * 2), e3.fill(), e3.restore();
  }));
}
function As(e2, t2, n2, r2, i2) {
  return t2.add(new zt(e2, { abs: { x: n2, y: r2 }, w: i2, h: i2 }, (e3, t3, n3) => {
    let r3 = n3 / 2, i3 = Math.max(1.5 * t3, n3 * 0.08);
    e3.save(), e3.shadowColor = `rgba(20,30,60,0.3)`, e3.shadowBlur = 2 * t3, e3.shadowOffsetY = 1.5 * t3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(r3, r3, r3 - 1 * t3, 0, Math.PI * 2), e3.fill(), e3.restore(), e3.fillStyle = U.jade500, e3.beginPath(), e3.arc(r3, r3, r3 - 1 * t3 - i3, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = `#ffffff`, e3.lineWidth = n3 * 0.12, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(n3 * 0.3, n3 * 0.52), e3.lineTo(n3 * 0.45, n3 * 0.66), e3.lineTo(n3 * 0.71, n3 * 0.37), e3.stroke();
  }));
}
var js = class extends K {
  done = /* @__PURE__ */ new WeakSet();
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, gap: 8, pad: [10, 22, 10, 14], ...t2 });
  }
  intrinsic() {
    return this.halo(this), super.intrinsic();
  }
  halo(e2) {
    for (let t2 of e2.kids) t2 instanceof G && !this.done.has(t2) && (this.done.add(t2), t2.style({ halo: U.navy900, stroke: 4, shadowY: 0 })), this.halo(t2);
  }
}, Ms = (e2, t2, n2) => t2.add(new js(e2, { abs: n2 })), Ns = { exchange: 0.57, bounty: 0.68, journey: 0.73, community: 0.73, draw: 0.78, board: 0.76 };
function Ps(e2, t2, n2) {
  let r2 = e2.w.scene.scale, i2 = r2.width < r2.height && L.narrow && n2.event.kind === `grid`, a2 = r2.width >= r2.height || i2, o2 = L.short ? 10 : i2 ? 8 : 16, s2 = _e(n2.event), c2 = a2 ? Math.floor((e2.inner() - o2) * (L.short ? 0.6 : i2 ? 0.54 : 0.63)) : e2.inner(), l2 = a2 ? e2.inner() - c2 - o2 : e2.inner();
  t2.parent?.measure();
  for (let e3 of t2.kids) e3.measure();
  let u2 = e2.w.bodyMax(t2) - t2.kids.filter((e3) => e3.shown && !e3.lay.abs).reduce((e3, n3) => e3 + n3.mh + (t2.lay.gap ?? 0), 0) - 4, d2 = Math.round(i2 ? Math.max(300, Math.min(u2, c2 * 1.75)) : a2 ? Math.max(L.short ? 80 : 320, L.short ? u2 : Math.min(560, u2)) : Math.max(L.narrow ? 180 : 220, Math.min(c2 * (L.narrow && Ns[n2.event.kind] || 0.86), u2 - (L.narrow ? 330 : 300)))), f2 = t2.add(new K(e2.r, { dir: a2 ? `row` : `col`, align: `stretch`, gap: o2 })), p2 = f2.add(new Rr(e2.r, { w: c2, h: d2 }, () => c2, () => {
  })), m2 = f2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 8, w: l2, shrink: 1, ...L.short ? { h: d2 } : {} })), h2 = L.short ? m2.add(new Kt(e2.r, { h: 0, grow: 1, shrink: 1 }, { gutter: false, content: { dir: `col`, align: `stretch`, gap: 8 } })).content : m2, g2 = h2, _2 = h2, v2 = l2, y2 = l2;
  if (!a2 && !L.narrow) {
    let t3 = m2.add(new K(e2.r, { dir: `row`, align: `stretch`, gap: 20 }));
    v2 = y2 = Math.floor((l2 - 20) / 2), g2 = t3.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 8, w: v2 })), _2 = t3.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 8, w: y2 }));
  }
  Fs(e2, g2, n2, v2);
  let b2 = _2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 6 })), x2 = !a2, S2 = () => new K(e2.r, { dir: `col`, align: `stretch`, gap: L.short ? 6 : 10 }), C2 = L.short ? m2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 6, shrink: 0 })) : x2 ? _2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 6 })) : void 0, w2 = _2.add(S2());
  return L.short || zs(e2, w2, n2), s2 ? Vs(e2, w2, n2, y2) : Rs(e2, w2, n2, y2), !x2 && !L.short && _2.add(new K(e2.r, { grow: 1 })), { stage: p2, info: b2, controls: C2 ?? _2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 6 })), width: c2, height: d2, split: a2, railW: y2 };
}
function Fs(e2, t2, n2, r2) {
  let i2 = e2.r, a2 = vs(n2), o2 = L.short, c2 = !L.narrow && !o2, l2 = o2 ? 46 : L.narrow ? 58 : 84, u2 = t2.add(new K(i2, { dir: `col`, align: `stretch`, gap: o2 ? 4 : 6 }));
  o2 || cn(u2, F(`ui.festival.goal`));
  let d2 = u2.add(new K(i2, { dir: `row`, align: `center`, gap: 12 })), f2 = d2.add(new W(i2, { w: l2, h: l2, shrink: 0, dir: `row`, justify: `center`, align: `center` }, `fest-goal-tile`, Is)), p2 = To(a2);
  f2.add(p2 ? new Z(i2, s[p2.slot], Math.round(l2 * 0.8)) : new Er(i2, {}, bs(a2), l2 - 10, () => l2));
  let m2 = d2.add(new K(i2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
  o2 && m2.add(new G(i2, {}, { px: i2.fs(`sm`), weight: 800, color: U.gold700 }, F(`ui.festival.goal`))), m2.add(new q(i2, { shrink: 1 }, { px: c2 ? X(i2, 18) : i2.fs(`sm`), weight: 800, color: U.navy900 }, 1.2, 2, p2 ? B.cos(p2.id) : B.item(ys(a2)))).setWrap(r2 - l2 - 24);
  let h2 = m2.add(new K(i2, { dir: `row`, align: `center`, gap: 5 }));
  h2.add(new Z(i2, uo, o2 ? 18 : c2 ? 26 : 22));
  let g2 = h2.add(new G(i2, {}, { px: c2 ? X(i2, 26) : i2.fs(o2 ? `lg` : `xl`), weight: 900, color: Ls }, ``));
  h2.add(new G(i2, {}, { px: c2 ? X(i2, 18) : i2.fs(`sm`), weight: 700, color: U.ink500 }, `/ ${I(a2.cost)}${a2.paid ? ` · ${F(`ui.festSet.paidPoints`)}` : ``}`));
  let _2 = u2.add(new ir(i2, {}, o2 ? 8 : c2 ? 12 : 10)), v2 = [`draw`, `grid`, `board`].includes(n2.event.kind), y2 = u2.add(new K(i2, { dir: o2 ? `col` : `row`, align: `center`, justify: v2 ? `start` : `center`, gap: 8 })), b2 = y2.add(new q(i2, { grow: v2 && !o2 ? 1 : 0, shrink: 1 }, { px: c2 ? X(i2, 16) : i2.fs(`sm`), weight: 800, color: U.ink700, align: v2 && !o2 ? `left` : `center` }, 1.25, 2, ``));
  b2.setWrap(v2 && !o2 ? r2 - 110 : r2);
  let x2 = v2 ? y2.add(new Y(i2, { minH: J(i2, 26, 26), shrink: 0 }, { size: L.row, variant: `gold`, text: `` }, () => {
    let t3 = Us(e2, n2);
    t3 && !t3.reason && t3.go();
  })) : void 0, S2 = n2.event.kind, C2 = a2.group !== `set` && S2 === `craft` ? u2.add(new K(i2, { dir: `row`, align: `center`, gap: 8 })) : void 0, w2 = o2 ? 18 : c2 ? 30 : 24, T2 = S2 === `craft` ? Ss(a2) : ws;
  C2 && S2 === `bounty` && C2.add(new Z(i2, `crossed-swords`, w2));
  let E2 = C2?.add(new G(i2, { shrink: 0 }, { px: c2 ? X(i2, 16) : i2.fs(`sm`), weight: 800, color: U.ink900 }, ``)), D2 = C2 && S2 === `craft` ? C2.add(new K(i2, { dir: `row`, align: `center`, justify: `between`, grow: 1, shrink: 1, gap: 2 })) : void 0, O2 = Math.max(14, Math.min(w2, Math.floor(r2 * 0.6 / Math.max(1, T2)) - 2)), k2 = D2 ? Array.from({ length: T2 }, () => D2.add(new Jn(i2, { w: O2, h: O2 }, P(`icon/festival-relic`)))) : [], A2 = C2 && S2 === `bounty` ? C2.add(new W(i2, { w: w2 - 4, h: w2 - 4, dir: `row`, align: `center`, justify: `center` }, `fest-gate-ok`, { r: Et.pill, inset: [[2, `#ffffff`]], fill: U.jade500, drop: [[2, 0, `rgba(20,30,60,0.3)`]] })) : void 0;
  A2?.add(new At(i2, Math.round(w2 * 0.5), `check-mark`, `#ffffff`)), e2.bind(() => {
    e2.sec(), V.revision;
    let t3 = Cs(e2, n2, a2), r3 = Eo(n2, a2);
    if (g2.text = I(r3), b2.text = t3.text, b2.style({ color: t3.tone }), _2.value = t3.frac, _2.fill = t3.shut ? [`#d6dbe4`, U.ink400] : [U.gold200, U.gold400], C2 && E2) {
      let e3 = S2 === `craft` ? bo(n2.event.id).crafted : Math.min(ws, $(n2.key).sources.boss ?? 0);
      C2.shown = !!t3.extra, E2.text = t3.extra ?? ``, t3.extra && t3.extra === t3.text ? b2.shown = false : b2.shown = true, k2.forEach((t4, n3) => t4.c.setAlpha(n3 < e3 ? 1 : 0.35)), A2 && (A2.shown = e3 >= T2);
    }
    if (x2) {
      let t4 = Us(e2, n2);
      x2.shown = !!t4, t4 && x2.set({ text: t4.text, disabled: !!t4.reason, reason: t4.reason, busy: st() });
    }
  });
}
var Is = { r: Et.md, fill: [[0, `#ffffff`], [1, U.sky100]], border: [1.5, U.sky400], drop: [[2, 0, Tt(0.12)]] }, Ls = `#a8691c`;
function Rs(e2, t2, n2, r2) {
  let i2 = e2.r, a2 = () => zo(n2), o2 = () => V.view.account.day, s2 = n2.event.kind !== `community`, c2 = Math.min(60, n2.rules.mini), l2 = () => !!$(n2.key).bought[`free:${o2().date}`];
  L.short || cn(t2, F(`ui.festival.sourcesToday`));
  let u2 = t2.add(new W(i2, { dir: `row`, align: `center`, gap: 8, pad: s2 ? [2, 2] : [6, 12], minH: J(i2, 32, 40) }, s2 ? `` : `fest-pair-chip`, s2 ? null : dn));
  u2.onTap(() => {
    let t3 = a2();
    t3 && (V.page = `play`, e2.ui.ev = so + t3.event.id, e2.w.body.scrollTo(0));
  }), u2.add(new Z(i2, s2 ? fo : `checklist`, 26));
  let d2 = u2.add(new K(i2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 })), f2 = d2.add(new q(i2, { shrink: 1 }, { px: i2.fs(`sm`), weight: 700, color: U.ink900 }, 1.2, 2, ``));
  f2.setWrap(r2 - 130);
  let p2 = d2.add(new q(i2, { shrink: 1 }, { px: i2.fs(`xs`), weight: 600, color: U.ink500 }, 1.2, 1, ``));
  p2.setWrap(r2 - 130);
  let m2 = u2.add(new G(i2, { shrink: 0 }, { px: i2.fs(`md`), weight: 800, color: U.ink900 }, ``));
  u2.add(new G(i2, {}, { px: i2.fs(`md`), weight: 800, color: U.ink500 }, `›`)), e2.bind(() => {
    V.revision;
    let e3 = o2().total, t3 = a2();
    f2.text = s2 ? l2() ? F(`ui.festival.ticketDailyDone`) : F(`ui.festival.ticketDaily`, { n: c2 }) : t3 ? go(t3.event) : F(`ui.festival.sourcesToday`), f2.style({ color: s2 && l2() ? U.jade600 : U.ink900 }), p2.text = t3 ? go(t3.event) : ``, p2.shown = s2 && !!t3 && !L.short, m2.text = s2 ? `${I(Math.min(e3, c2))}/${I(c2)}` : `${I(e3)}/${I(n2.rules.daily)}`;
  });
}
function zs(e2, t2, n2, r2 = ![`journey`, `community`].includes(n2.event.kind)) {
  let i2 = e2.r, a2 = t2.add(new K(i2, { dir: `col`, align: `stretch`, gap: 4, pad: [2, 2] }));
  a2.onTap(() => {
    V.page = `milestones`, e2.w.body.scrollTo(0);
  });
  let o2 = a2.add(new K(i2, { dir: `row`, align: `center`, gap: 8 }));
  o2.add(new Z(i2, `checklist`, L.short ? 20 : 24));
  let s2 = o2.add(new q(i2, { grow: 1, shrink: 1 }, { px: i2.fs(`sm`), weight: 800, color: U.ink900 }, 1.2, 1, ``)), c2 = o2.add(new Y(i2, { minH: J(i2, 26, 26) }, { size: L.ctl, variant: `gold`, text: F(`ui.festival.claim`) }, () => {
    let t3 = qs(e2, n2);
    t3 && !t3.reason && t3.go();
  })), l2 = o2.add(new G(i2, {}, { px: i2.fs(`md`), weight: 800, color: U.ink500 }, `›`)), u2 = a2.add(new Ir(i2, { h: 7 }, U.gold500, 7));
  e2.bind(() => {
    e2.sec(), V.revision;
    let t3 = $(n2.key), i3 = ms(n2), a3 = qs(e2, n2), o3 = a3 ? n2.event.milestones.findIndex((e3, r3) => !t3.got.includes(r3) && i3 >= ps(n2, r3)) : n2.event.milestones.findIndex((e3, n3) => !t3.got.includes(n3));
    if (c2.shown = r2 && !!a3, l2.shown = !c2.shown, a3 && c2.set({ disabled: !!a3.reason, reason: a3.reason, busy: st() }), o3 < 0) {
      s2.text = F(`ui.festival.complete`), u2.set(1);
      return;
    }
    let d2 = ps(n2, o3);
    s2.text = F(`ui.festival.nextTier`, { n: I(Math.min(i3, d2)), max: I(d2) }), u2.set(i3 / Math.max(1, d2));
  });
}
function Bs(e2, t2) {
  let n2 = t2.rules, r2 = () => V.view.account.day, i2 = ve(t2, z());
  return [{ icon: co(`boss`), name: F(`ui.target.boss`), have: () => r2().boss, max: n2.boss, tip: () => F(`ui.festival.srcBoss`, { n: r2().boss, max: n2.boss }), go: () => Xe(`bosses`, true) }, { icon: `an-hoang-lang`, name: F(`ui.hoangLang.title`), have: () => r2().hoangLang, max: n2.hoangLang, tip: () => F(`ui.festival.srcLang`, { n: r2().hoangLang, max: n2.hoangLang }), go: () => Fn.hoangLang?.() }, { icon: Pa[i2], name: mo(i2), have: () => r2().mini, max: n2.mini, tip: () => F(`ui.festival.miniLeft`, { n: Math.max(0, n2.miniRuns - r2().miniRuns), max: n2.miniRuns }), go: () => {
    let n3 = zo(t2);
    !Go(e2) && n3 && (n3 !== t2 && (V.page = `play`, e2.ui.ev = so + n3.event.id, e2.w.body.scrollTo(0)), V.intro = true);
  } }];
}
function Vs(e2, t2, n2, r2) {
  let i2 = e2.r, a2 = n2.rules, o2 = () => V.view.account.day, s2 = L.short, c2 = !L.narrow && !s2, l2 = cn(t2, F(`ui.festival.sourcesToday`)).add(new G(i2, {}, { px: c2 ? X(i2, 17) : i2.fs(`sm`), weight: 800, color: U.ink900 }, ``));
  e2.bind(() => {
    V.revision;
    let e3 = o2().total;
    l2.text = `${I(e3)}/${I(a2.daily)}`, l2.style({ color: e3 >= a2.daily ? U.jade600 : U.ink900 });
  }), Bs(e2, n2).forEach((n3, a3) => {
    a3 && t2.add(new W(i2, { h: 1 }, `ev-sep`, { r: 0, fill: U.sky200 }));
    let o3 = t2.add(new K(i2, { dir: `row`, align: `center`, gap: 10, pad: [2, 2], minH: J(i2, s2 ? 28 : c2 ? 40 : 32, s2 ? 28 : 32) }));
    o3.onTap(() => {
      let t3 = Go(e2);
      t3 ? Bt(e2.w.scene, Gt(o3), t3) : n3.go();
    }, () => Bt(e2.w.scene, Gt(o3), Go(e2) ?? n3.tip())), o3.add(new Z(i2, n3.icon, s2 ? 22 : c2 ? 32 : 26)), o3.add(new q(i2, { grow: 1, shrink: 1 }, { px: c2 ? X(i2, 16) : i2.fs(`sm`), weight: 700, color: U.ink900 }, 1.2, 1, n3.name)).setWrap(Math.max(60, r2 - 120));
    let l3 = o3.add(new G(i2, {}, { px: c2 ? X(i2, 17) : i2.fs(`md`), weight: 800, color: U.ink900 }, ``)), u3 = o3.add(new G(i2, {}, { px: i2.fs(`md`), weight: 800, color: U.ink500 }, `›`));
    e2.bind(() => {
      V.revision;
      let e3 = n3.have();
      l3.text = `${I(e3)}/${I(n3.max)}`, l3.style({ color: e3 >= n3.max ? U.jade600 : U.ink900 });
    }), e2.bind(() => {
      e2.sec(), V.revision;
      let t3 = !!Go(e2);
      o3.c.setAlpha(t3 ? 0.5 : 1), u3.shown = !t3;
    });
  });
  let u2 = Jo(e2, t2, () => F(`ui.festival.dayCap`, { max: a2.daily }), U.rose600);
  u2.setWrap(r2), e2.bind(() => {
    V.revision, u2.shown = o2().total >= a2.daily;
  });
}
function Hs(e2, t2, n2) {
  let r2 = n2(), i2 = t2.add(new Y(e2.r, { minH: J(e2.r, 32, 32) }, { size: `lg`, variant: `gold`, text: r2.text, icon: r2.icon }, () => {
    !r2.reason && !st() && r2.go();
  }));
  return e2.bind(() => {
    e2.sec(), V.revision, H.wallet.ngoc, r2 = n2(), i2.set({ text: r2.text, icon: r2.icon, disabled: !!r2.reason, reason: r2.reason, busy: st(), variant: r2.soft ? `soft` : `gold` });
  }), i2;
}
function Us(e2, t2) {
  let n2 = vs(t2);
  if (V.view && !Cs(e2, t2, n2).wait) return { text: F(`ui.festival.exchange`, { n: I(n2.cost) }), go: () => Ko(e2, `exchange`, xs(n2)), reason: Go(e2, false, true) };
}
function Ws(e2) {
  let t2 = Go(e2);
  return t2 ? { text: Gs(t2), go: () => {
  }, reason: t2, soft: true } : void 0;
}
function Gs(e2) {
  let t2 = V.view;
  return e2 === F(`ui.festival.error.retry`) ? F(`ui.festival.btnOffline`) : e2 === F(`ui.festival.paused`) ? F(`ui.festival.btnPaused`) : t2 && e2 === Wo(t2.config.minLevel) ? F(`ui.festival.btnLevel`) : e2;
}
function Ks(e2, t2) {
  let n2 = Bs(e2, t2), r2 = V.view?.account.day, i2 = Ws(e2);
  if (i2) return i2;
  if (r2 && r2.total >= t2.rules.daily) return { text: F(`ui.festival.dayCap`, { max: t2.rules.daily }), go: () => {
  }, reason: F(`ui.festival.dayCap`, { max: t2.rules.daily }), soft: true };
  let a2 = n2.find((e3) => e3.have() < e3.max) ?? n2[0];
  return { text: a2 === n2[0] ? F(`ui.win.bosses`) : a2.name, icon: a2.icon, go: a2.go };
}
function qs(e2, t2) {
  let n2 = hs(t2);
  if (!(n2 < 0)) return { text: F(`ui.festival.claimTier`, { n: I(ps(t2, n2)) }), icon: `present`, go: () => Ko(e2, `claim`, { value: n2 }), reason: Go(e2, false, true) };
}
function Js(e2, t2, n2, r2) {
  let i2 = [`draw`, `grid`, `board`].includes(n2.event.kind);
  Jo(e2, t2, () => i2 && Do(n2) <= 0 ? `${Yo(n2)} ${F(`ui.festSet.paidWaste`)}` : Yo(n2), U.ink500).setWrap(r2);
}
function Ys(e2, t2, n2) {
  let r2 = { exchange: ec, bounty: tc, journey: ic, community: ac, draw: hc, grid: _c, board: Cc, craft: Dc }[n2.event.kind];
  r2(e2, t2, n2);
}
var Xs = ``;
function Zs(e2, t2) {
  let n2 = t2.add(new K(e2.r, { dir: `row`, align: `center`, gap: 8 })), i2 = ``;
  e2.bind(() => {
    let t3 = Xs && R.cos?.own.includes(Xs) ? Xs : ``, a2 = r[t3];
    t3 !== i2 && (i2 = t3, n2.clear(), a2 && (n2.add(new Z(e2.r, s[a2.slot], 36)), n2.add(new q(e2.r, { shrink: 1 }, { px: e2.r.fs(`sm`), weight: 800, color: U.jade600 }, 1.2, 2, F(`ui.festSet.got`, { name: B.cos(a2.id) }))).setWrap(Math.max(120, e2.inner() - 180)), n2.add(new Y(e2.r, { shrink: 0 }, { size: L.row, variant: `line`, text: F(`ui.festSet.wear`) }, () => {
      H.cosView = t3, Xe(`avatar`, true);
    })), Fa(e2, n2, (e3) => Br(n2, { ty: (1 - e3) * 8, a: e3 }), mt.pop), e2.r.dirty()));
  });
}
function Qs(e2, t2, n2) {
  for (let e3 = L.short ? null : t2; e3; e3 = e3.parent) {
    let n3 = qr(e3);
    if (n3?.head) {
      t2 = n3.head.feedback;
      break;
    }
  }
  Zs(e2, t2);
  let r2 = t2.add(new K(e2.r, { dir: `row`, align: `center`, gap: 4 })), i2 = ``;
  e2.bind(() => {
    let t3 = V.resultEvent === n2.event.id ? V.view?.result : void 0, a2 = `${V.view?.request ?? ``}:${JSON.stringify(t3 ?? null)}`;
    if (a2 === i2 || (i2 = a2, r2.clear(), !t3)) return;
    t3.points && r2.add(Bo(e2.r, t3.points)), (t3.reward?.items?.length || t3.reward?.linhThach || t3.reward?.khoa) && r2.add(new Er(e2.r, {}, t3.reward, 36, e2.inner)), r2.kids.length && Fa(e2, r2, (e3) => Br(r2, { ty: (1 - e3) * 8, a: e3 }), mt.pop);
    let o2 = V.view?.request, s2 = V.resultAction === `draw` && t3.draws?.length || V.resultAction === `board` && t3.steps?.length;
    o2 && V.heardResult !== o2 && !s2 && (V.heardResult = o2, Pe.sfx(t3.prize ? `kd-rare` : `claim`));
  });
}
function $s(e2, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = t2.add(new Y(e2.r, { abs: { x: n2, y: r2 }, w: i2, h: a2 }, { variant: `ghost`, text: `` }, s2));
  return { b: c2, pic: c2.add(new Jn(e2.r, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, o2)) };
}
function ec(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = r2.width, a2 = r2.height, o2 = e2.r, c2 = vs(n2), l2 = L.narrow, u2 = l2 ? { w: 358, h: 205, bottom: 200, main: 130, side: 66, foot: 152, sideFoot: 134, cx: [0.16, 0.5, 0.84], gl: 40, n: 20, cap: 10, name: 11.3, price: 17, pg: 24, sp: 15.3, sg: 20, nameGap: 0, sideGap: 11 } : { w: 486, h: 535, bottom: 430, main: 225, side: 112, foot: 339, sideFoot: 333, cx: [0.16, 0.5, 0.86], gl: 64, n: 40, cap: 20, name: 22, price: 32, pg: 42, sp: 26, sg: 32, nameGap: 8, sideGap: 14 }, d2 = Math.min(i2 / u2.w, (a2 - 8) / u2.bottom), p2 = Math.min(i2 / u2.w, d2), m2 = Ds(o2, p2);
  [n2.event.offers.find((e3) => e3.group === `pages`), c2, n2.event.offers.find((e3) => e3.group === `material`)].filter((e3) => !!e3).forEach((t3, a3) => {
    let l3 = a3 === 1, h3 = (l3 ? u2.main : u2.side) * p2, g3 = bs(t3).items?.[0]?.id, _3 = To(t3), v2 = g3 ? f[g3]?.icon : _3 ? s[_3.slot] : `present`, y2 = i2 * u2.cx[a3], b2 = (l3 ? u2.foot : u2.sideFoot) * d2;
    ks(o2, r2.stage, y2, b2 - h3 * 0.05, h3 * 0.8, l3 ? 1 : 0.8);
    let { pic: x2 } = $s(e2, r2.stage, y2 - h3 / 2, b2 - h3, h3, h3, P(`icon/${v2 ?? `present`}`), () => {
      t3.id === c2.id ? V.page = `shop` : V.goals[n2.event.id] = t3.id;
    });
    l3 && Fa(e2, x2, (e3) => Br(x2, { ty: -Math.sin(e3 * Math.PI) * 5 }), mt.moment);
    let S2 = l3 ? Math.min(i2 * 0.5, 260 * p2) : i2 * 0.3, C2 = r2.stage.add(new K(o2, { abs: { x: y2 - S2 / 2, y: b2 + (l3 ? u2.nameGap : u2.sideGap) * d2 }, w: S2, dir: `col`, align: `center`, gap: 0 }));
    l3 && C2.add(new q(o2, {}, { ...Os(o2, u2.name * m2), align: `center` }, 1.15, 2, _3 ? B.cos(_3.id) : B.item(ys(t3)))).setWrap(S2);
    let w2 = C2.add(new K(o2, { dir: `row`, align: `center`, gap: 6 }));
    w2.add(new Z(o2, uo, Math.round((l3 ? u2.pg : u2.sg) * p2))), w2.add(new G(o2, {}, Os(o2, (l3 ? u2.price : u2.sp) * m2), I(t3.cost)));
  });
  let h2 = Ms(o2, r2.stage, l2 ? { x: 0, y: 0 } : { x: 6, y: 12 });
  h2.add(new Z(o2, uo, Math.round(u2.gl * p2)));
  let g2 = h2.add(new K(o2, { dir: `col`, align: `start`, gap: 0 })), _2 = g2.add(new G(o2, {}, { px: Es(o2, u2.n * m2), weight: 900, color: `#ffffff` }, ``));
  g2.add(new G(o2, {}, { px: Es(o2, u2.cap * m2), weight: 700, color: `rgba(255,255,255,0.88)` }, F(`ui.festival.bank`))), e2.bind(() => {
    V.revision, _2.text = I(wo(n2));
  }), Hs(e2, r2.controls, () => Us(e2, n2) ?? Ks(e2, n2)), Qs(e2, r2.controls, n2);
}
function tc(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = r2.width, a2 = r2.height, o2 = Ue(), s2 = e2.r, c2 = L.narrow, l2 = o2 ? Oe(n2, S(o2), z()) : [], u2 = c2 ? { w: 358, h: 245, mx: 0.52, mw: 192, mh: 162, mFoot: 200, sx: [0.165, 0.85], sw: 112, sh: 103, sFoot: 182, mName: 214, sName: 199, name: 12.2, sname: 10.8, map: 10.8, smap: 9.5, nameW: 150, snameW: 118, icon: 22, n: 17, sub: 10.8, stamp: 72, fx: 0.75, fy: 0.83 } : { w: 490, h: 475, mx: 0.51, mw: 352, mh: 288, mFoot: 381, sx: [0.15, 0.86], sw: 186, sh: 168, sFoot: 317, mName: 395, sName: 367, name: 22, sname: 18, map: 18, smap: 13, nameW: 230, snameW: 120, icon: 32, n: 32, sub: 17, stamp: 124, fx: 0.76, fy: 0.8 }, d2 = Math.min(a2 / u2.h, i2 / u2.w), f2 = a2 / u2.h, p2 = Ds(s2, d2), m2 = [], h2 = (t3, n3, a3) => {
    let o3 = (n3 ? u2.mw : u2.sw) * d2, l3 = (n3 ? u2.mh : u2.sh) * d2, h3 = (n3 ? u2.mFoot : u2.sFoot) * f2, g3 = Object.values(C).find((e3) => !e3.hidden && e3.spawns.some((e4) => e4.monster === t3));
    ks(s2, r2.stage, a3, h3 - 3, l3 * (n3 ? 0.65 : 0.72), n3 ? 1 : 0.85);
    let _3 = r2.stage.add(new Hr(s2, { abs: { x: a3 - o3 / 2, y: h3 - l3 }, w: o3, h: l3 }, t3, l3, false));
    return _3.onTap(() => nc(e2, _3, t3, g3?.id)), m2.push(() => {
      let o4 = Math.min((n3 ? u2.nameW : u2.snameW) * d2, i2 * (n3 ? 0.36 : 0.27)), l4 = n3 ? o4 : Math.min(o4 * 1.35, i2 * 0.29), m3 = c2 ? 6 : 10, h4 = l4 + m3 * 2, _4 = a3 - h4 / 2, v3 = _4 + h4 > i2 - 2 ? `end` : _4 < 2 ? `start` : `center`, y3 = r2.stage.add(new K(s2, { abs: { x: Math.max(2, Math.min(i2 - h4 - 2, _4)), y: (n3 ? u2.mName : u2.sName) * f2 - 5 * d2 }, w: h4, dir: `row`, justify: v3 })).add(new K(s2, { dir: `col`, align: `center`, gap: 1, pad: c2 ? [4, m3, 5, m3] : [6, m3, 7, m3] })), b3 = Es(s2, (n3 ? u2.name : u2.sname) * p2), x3 = y3.add(new q(s2, {}, { ...Os(s2, (n3 ? u2.name : u2.sname) * p2), align: `center` }, 1.15, 3, B.monster(t3))), S2 = x3.fontCtx().measureText(x3.text).width / x3.k, C2 = S2 > o4 * 2.7 ? Math.max(b3 * 0.7, b3 * o4 * 2.7 / S2) : b3;
      if (Rt(x3, C2, o4, 0.85), x3.setWrap(o4), g3) {
        let e3 = Es(s2, (n3 ? u2.map : u2.smap) * p2), t4 = y3.add(new q(s2, {}, { ...Os(s2, (n3 ? u2.map : u2.smap) * p2, U.ink700, 700), align: `center` }, 1.15, 2, B.map(g3.id)));
        t4.setWrap(0), Lt(t4, e3, l4, 0.7), t4.setWrap(l4);
      }
      y3.onTap(() => nc(e2, y3, t3, g3?.id));
    }), { cx: a3, bw: o3, bh: l3, foot: h3 };
  }, g2 = +(l2.length >= 3);
  l2.forEach((e3, t3) => {
    t3 !== g2 && h2(e3, false, i2 * u2.sx[t3 === 0 ? 0 : 1]);
  });
  let _2 = l2[g2] ? h2(l2[g2], true, i2 * u2.mx) : void 0;
  for (let e3 of [...m2].reverse()) e3();
  let v2 = u2.stamp * d2, y2 = _2 ? r2.stage.add(new rc(s2, { abs: { x: _2.cx + _2.bw * (u2.fx - 0.5) - v2 / 2, y: _2.foot - _2.bh * (1 - u2.fy) - v2 / 2 }, w: v2, h: v2 }, F(`ui.festival.bountyStamp`))) : void 0, b2 = r2.stage.add(new K(s2, { abs: c2 ? { x: 0, y: 0 } : { x: 4, y: 6 }, dir: `row`, align: `center`, gap: 8, pad: [10, 22, 10, 14] }));
  b2.add(new Z(s2, `crossed-swords`, Math.round(u2.icon * d2)));
  let x2 = b2.add(new K(s2, { dir: `col`, align: `start`, gap: 0 })), w2 = x2.add(new K(s2, { dir: `row`, align: `center`, gap: 8 })), T2 = w2.add(new G(s2, {}, { px: Es(s2, u2.n * p2), weight: 900, color: U.navy900 }, ``)), E2 = w2.add(new At(s2, Math.round(u2.n * d2 * 0.95), `check-mark`, U.jade400));
  x2.add(new G(s2, {}, { px: Es(s2, u2.sub * p2), weight: 700, color: U.ink700 }, F(`ui.festival.wanted`))), e2.bind(() => {
    V.revision;
    let e3 = Math.min(ws, $(n2.key).sources.boss ?? 0);
    y2 && (y2.shown = e3 >= ws), E2.shown = e3 >= ws, T2.text = F(`ui.festival.bountyGate`, { n: e3, max: ws });
  }), Hs(e2, r2.controls, () => Us(e2, n2) ?? Ws(e2) ?? { text: F(`ui.win.bosses`), icon: co(`boss`), go: () => Xe(`bosses`, true) }), Qs(e2, r2.controls, n2);
}
function nc(e2, t2, n2, r2) {
  let i2 = Yt(e2.w.scene, 340), a2 = L.short ? 120 : 170;
  Jt(e2.w.scene, Gt(t2), (e3, t3, o2) => {
    pn(o2, e3, i2, a2, P(`art/festival-bounty`), [0.5, 0.45]).add(new Vr(o2, { abs: { x: i2 / 2 - a2 * 0.45, y: 4 }, w: a2 * 0.9, h: a2 - 8 }, n2, true));
    let s2 = e3.add(new K(o2, { dir: `col`, align: `center`, gap: 8, pad: [0, 14, 4, 14] }));
    s2.add(new G(o2, {}, { px: L.narrow ? o2.fs(`xl`) : X(o2, 26), weight: 900, color: U.navy900 }, B.monster(n2))), r2 && s2.add(Sn(o2, `treasure-map`, B.map(r2))), s2.add(new Y(o2, { minH: J(o2, 36, 40), minW: Math.min(220, i2 - 40) }, { size: L.narrow ? `md` : `lg`, variant: `gold`, icon: `crossed-swords`, text: F(`ui.bosses.go`) }, () => {
      Vt(), Xe(`bosses`, true);
    }));
  }, { width: i2, bleed: true });
}
var rc = class extends zt {
  im = null;
  constructor(e2, t2, n2) {
    super(e2, t2, (e3, t3, r2, i2) => {
      let a2 = this.im;
      if (!a2) return;
      let o2 = Math.min(r2, i2) * 0.9, s2 = n2.indexOf(` `), c2 = s2 > 0 ? [n2.slice(0, s2), n2.slice(s2 + 1)] : [n2];
      e3.save(), e3.translate(r2 / 2, i2 / 2), e3.rotate(-14 * Math.PI / 180), e3.drawImage(a2, -o2 / 2, -o2 / 2, o2, o2);
      let l2 = o2 * 0.26;
      e3.font = `900 ${l2}px ${_t}`;
      let u2 = Math.max(...c2.map((t4) => e3.measureText(t4).width));
      u2 > o2 * 0.66 && (l2 *= o2 * 0.66 / u2, e3.font = `900 ${l2}px ${_t}`), e3.fillStyle = `#ffffff`, e3.textAlign = `center`, e3.textBaseline = `middle`, c2.forEach((t4, n3) => e3.fillText(t4, 0, (n3 - (c2.length - 1) / 2) * l2 * 1.08)), e3.restore();
    }), Je(P(`ui/fest-wanted-stamp`), (e3) => {
      this.c.active && (this.im = e3, this.update(`${n2}|1`));
    });
  }
};
function ic(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = e2.r, a2 = r2.width, o2 = r2.height, s2 = L.narrow, c2 = [[0.11, 0.7], [0.33, 0.34], [0.6, 0.58], [0.83, 0.16]], l2 = s2 ? { w: 358, h: 262, road: 10, name: 11.3, val: 13.5, go: 11.7, goW: 62, st: 0.2, tw: 0.27 } : { w: 492, h: 475, road: 24, name: 19, val: 20, go: 20, goW: 129, st: 0.185, tw: 0.34 }, u2 = Math.min(o2 / l2.h, a2 / l2.w), d2 = Ds(i2, u2), f2 = (e3) => {
    Fn[e3] ? Fn[e3]() : Kn();
  }, p2 = n2.event.tasks.slice(0, 4), m2 = () => $(n2.key), h2 = (e3) => (m2().tasks[p2[e3].key] ?? 0) >= p2[e3].need, g2 = () => p2.findIndex((e3, t3) => !h2(t3)), _2 = r2.stage.add(new zt(i2, { abs: { x: 0, y: 0 }, w: a2, h: o2 }, (e3, t3) => {
    let n3 = (e4) => [c2[e4][0] * a2 * t3, c2[e4][1] * o2 * t3], r3 = (t4) => {
      let [r4, i3] = n3(t4), [a3, o3] = n3(t4 + 1);
      e3.beginPath(), e3.moveTo(r4, i3), e3.bezierCurveTo(r4, i3 + (o3 - i3) * 0.6, a3, o3 - (o3 - i3) * 0.6, a3, o3);
    };
    e3.lineCap = `round`, e3.lineWidth = l2.road * u2 * t3;
    for (let t4 = 0; t4 < p2.length - 1; t4++) r3(t4), e3.strokeStyle = h2(t4) ? `#f6cf63` : `#ebe4d8`, e3.stroke();
  })), v2 = [], y2 = [], b2 = [];
  p2.forEach((e3, t3) => {
    let n3 = t3 === g2(), p3 = Math.round(o2 * l2.st * (n3 ? 1.12 : 1)), m3 = c2[t3][0] * a2, h3 = c2[t3][1] * o2;
    ks(i2, r2.stage, m3, h3 + p3 * 0.44, p3 * 0.8);
    let _3 = r2.stage.add(new At(i2, p3, co(e3.key)));
    _3.lay.abs = { x: m3 - p3 / 2, y: h3 - p3 / 2 }, _3.onTap(() => f2(e3.key)), v2.push(_3);
    let x3 = Math.round(p3 * 0.36);
    y2.push(As(i2, r2.stage, m3 + p3 * 0.5 - x3 * 0.8, h3 - p3 * 0.5 - x3 * 0.15, x3));
    let S2 = a2 * l2.tw, C2 = r2.stage.add(new K(i2, { abs: { x: Math.max(2, Math.min(a2 - S2 - 2, m3 - S2 / 2)), y: h3 + p3 * 0.5 + (s2 ? 4 : 10) * u2 }, w: S2, dir: `col`, align: `center`, gap: 0 }));
    C2.add(new q(i2, {}, { ...Os(i2, l2.name * d2), align: `center` }, 1.15, 3, F(`ui.pass.ch.${e3.key}`))).setWrap(S2), b2.push(C2.add(new G(i2, {}, Os(i2, l2.val * d2, U.gold700), ``))), n3 && (C2.add(new K(i2, { h: (s2 ? 3 : 6) * u2 })), C2.add(new Y(i2, { minH: J(i2, 24, 30), minW: l2.goW * u2 }, { size: L.row, variant: `line`, text: F(`ui.activity.go`), px: Es(i2, l2.go * d2) }, () => f2(e3.key))));
  }), e2.bind(() => {
    V.revision, p2.forEach((e3, t3) => {
      let n3 = m2().tasks[e3.key] ?? 0, r3 = m2().tasks[Te(e3.key)] ?? 0, i3 = n3 >= e3.need;
      y2[t3].shown = i3, b2[t3].text = r3 > 0 ? F(`ui.festival.taskOwed`, { n: r3 }) : i3 ? `✓ +${e3.points}` : `${Math.min(e3.need, n3)}/${e3.need} · +${e3.points}`, b2[t3].style({ color: r3 > 0 ? U.sky700 : i3 ? U.jade600 : U.gold700 });
    }), _2.update(p2.map((e3, t3) => Number(h2(t3))).join(``));
  }), L.short && zs(e2, r2.info, n2);
  let x2 = () => p2.find((e3) => (m2().tasks[e3.key] ?? 0) < e3.need);
  Hs(e2, r2.controls, () => qs(e2, n2) ?? Us(e2, n2) ?? Ws(e2) ?? (x2() ? { text: F(`ui.pass.ch.${x2().key}`), icon: `checklist`, go: () => f2(x2().key) } : Ks(e2, n2))), Qs(e2, r2.controls, n2);
}
function ac(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = r2.width, a2 = r2.height, o2 = () => jo(e2)?.community ?? 0, s2 = n2.event.communityTargets, c2 = (e3) => ps(n2, e3), l2 = () => c2(s2.length - 1), u2 = e2.r, d2 = L.narrow, f2 = d2 ? { w: 358, h: 262, line: 3, plus: 17, need: 14.8, total: 20.7, railW: 173, railH: 7, totalY: 0.39 } : { w: 492, h: 475, line: 4, plus: 31, need: 26, total: 38, railW: 271, railH: 16, totalY: 0.37 }, p2 = Math.min(a2 / f2.h, i2 / f2.w), m2 = Ds(u2, p2), h2 = i2 * 0.49, g2 = a2 * 0.545, _2 = a2 * 0.39, v2 = Math.min(i2 * 0.38, _2 * 1.07), y2 = (e3) => {
    let t3 = (150 - e3 * 120) * Math.PI / 180;
    return { x: h2 + Math.cos(t3) * v2, y: g2 + Math.sin(t3) * _2 };
  };
  r2.stage.add(new zt(u2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, (e3, t3) => {
    e3.strokeStyle = `#f2c54f`, e3.lineWidth = f2.line * p2 * t3, e3.beginPath(), e3.ellipse(h2 * t3, g2 * t3, v2 * t3, _2 * t3, 0, 0, Math.PI * 2), e3.stroke();
  }));
  let b2 = _2 * 0.92, x2 = a2 * 0.81;
  ks(u2, r2.stage, h2, x2 - b2 * 0.04, b2 * 0.85), r2.stage.add(new Jn(u2, { abs: { x: h2 - b2 / 2, y: x2 - b2 * 0.75 }, w: b2, h: b2 * 0.75 }, P(`icon/lotus`)));
  let S2 = Math.round(_2 * 0.6), C2 = [], w2 = [], T2 = [], E2 = [], D2 = [];
  s2.slice(0, 3).forEach((e3, t3) => {
    let { x: i3, y: a3 } = y2(t3), o3 = n2.event.milestones[t3], s3 = a3 - S2 * 0.12, c3 = !!o3?.reward?.items?.length, l3 = c3 ? S2 * 0.8 : S2 * 0.75, d3 = r2.stage.add(new K(u2, { abs: { x: i3 - S2 / 2, y: s3 - l3 / 2 }, w: S2, h: l3, dir: `row`, align: `center`, justify: `center` }));
    d3.add(c3 ? new Er(u2, {}, o3.reward, Math.round(S2 * 0.7), () => S2) : new Jn(u2, { w: S2, h: l3 }, P(`icon/lotus`))), C2.push(d3);
    let p3 = r2.stage.add(new K(u2, { abs: { x: i3 - 70, y: s3 + S2 * 0.24 }, w: 140, dir: `col`, align: `center`, gap: 0 }));
    c3 || p3.add(new G(u2, {}, Os(u2, f2.plus * m2), `+${I(o3?.points ?? 0)}`)), D2.push(p3.add(new G(u2, {}, Os(u2, f2.need * m2), ``))), w2.push(p3);
    let h3 = Math.round(S2 * 0.34);
    T2.push(As(u2, r2.stage, i3 + S2 * 0.33 - h3 / 2, s3 - S2 * 0.32 - h3 / 2, h3)), E2.push(r2.stage.add(new kt(u2, { abs: { x: i3 + S2 * 0.5 - 6, y: s3 - S2 * 0.32 - 6 } })));
  });
  let O2 = o2();
  e2.bind(() => {
    V.revision;
    let t3 = o2(), r3 = $(n2.key).got, i3 = Go(e2, false, true) ? [] : rt(n2);
    C2.forEach((n3, a3) => {
      let o3 = c2(a3), s3 = t3 >= o3;
      n3.c.setAlpha(s3 ? 1 : 0.55), w2[a3].c.setAlpha(s3 ? 1 : 0.55), D2[a3].text = I(o3), T2[a3].shown = r3.includes(a3), E2[a3].shown = i3.includes(a3) && !r3.includes(a3), s3 && O2 < o3 && Fa(e2, n3, (e3) => Br(n3, { sx: 1 + Math.sin(e3 * Math.PI) * 0.15, sy: 1 + Math.sin(e3 * Math.PI) * 0.15 }), mt.moment);
    }), O2 = t3;
  });
  let k2 = Math.min(i2 * 0.9, 360 * p2), A2 = r2.stage.add(new K(u2, { abs: { x: h2 - k2 / 2, y: a2 * f2.totalY }, w: k2, dir: `col`, align: `center`, gap: d2 ? 4 : 6 })), j2 = A2.add(new q(u2, {}, { ...Os(u2, f2.total * m2), align: `center` }, 1.15, 1, ``));
  j2.setWrap(k2);
  let M2 = A2.add(new ir(u2, { w: f2.railW * p2 }, f2.railH * p2));
  e2.bind(() => {
    V.revision, j2.text = F(`ui.festival.communityTotal`, { n: I(o2()) }), M2.value = o2() / Math.max(1, l2());
  }), oc(e2, r2.info, n2, r2.railW), Hs(e2, r2.controls, () => qs(e2, n2) ?? Us(e2, n2) ?? Ks(e2, n2)), Qs(e2, r2.controls, n2);
}
function oc(e2, t2, n2, r2, i2 = false) {
  let a2 = e2.r, o2 = !L.narrow && !L.short, s2 = t2.add(new K(a2, { dir: `col`, align: `stretch`, gap: 4 }));
  if (L.short) {
    let t3 = s2.add(new G(a2, {}, { px: a2.fs(`md`), weight: 800, color: U.ink900 }, ``)), r3 = s2.add(new ir(a2, {}, 10));
    e2.bind(() => {
      V.revision;
      let e3 = Math.min(100, $(n2.key).earned);
      t3.text = F(`ui.festival.contribution`, { n: e3, max: 100 }), r3.value = e3 / 100;
    });
    return;
  }
  cn(s2, F(`ui.activity.contribHead`));
  let c2 = s2.add(new K(a2, { dir: `row`, justify: `center` })).add(new G(a2, {}, { px: a2.fs(L.short ? `lg` : `xl`), weight: 900, color: U.navy900 }, ``)), l2 = s2.add(new ir(a2, {}, o2 ? 14 : 10)), u2 = Jo(e2, s2, () => F(`ui.festival.communityGate`, { n: Math.min(100, $(n2.key).earned), max: 100 }), U.ink700);
  u2.setWrap(r2), u2.style({ align: `center` }), e2.bind(() => {
    V.revision;
    let e3 = Math.min(100, $(n2.key).earned);
    c2.text = `${e3}/100`, l2.value = e3 / 100, u2.shown = i2 || e3 < 100;
  });
}
function sc(e2, t2, n2) {
  let r2 = L.narrow || L.short;
  if (n2.event.kind === `community`) {
    let r3 = t2.add(new G(e2.r, {}, { px: e2.r.fs(`lg`), weight: 900, color: U.navy900 }, ``));
    e2.bind(() => {
      V.revision, r3.text = F(`ui.festival.communityTotal`, { n: I(ms(n2)) });
    });
  }
  let i2 = t2.add(new K(e2.r, { dir: `col`, align: `stretch` })), a2 = n2.event.kind === `community`, o2 = ``;
  e2.bind(() => {
    e2.sec();
    let t3 = $(n2.key), r3 = ms(n2), a3 = Go(e2, false, true) ? [] : rt(n2), s3 = JSON.stringify([r3, t3.got, t3.earned, a3]);
    s3 !== o2 && (o2 = s3, i2.clear(), i2.add(new wr(e2.r, {}, { value: r3, items: n2.event.milestones.map((e3, r4) => ({ at: ps(n2, r4), label: `+${I(e3.points)} ${F(`ui.festival.bank`)}`, reward: e3.reward ?? {}, got: t3.got.includes(r4), ready: a3.includes(r4) })), chest: L.short ? 72 : L.narrow ? 96 : 128, rail: `thick`, mau: { label: 17, cell: 40, count: 15 }, plate: { icon: uo } })));
  });
  let s2 = () => hs(n2) >= 0 ? hs(n2) : n2.event.milestones.findIndex((e3, t3) => !$(n2.key).got.includes(t3)), c2 = $o(e2, t2.add(new K(e2.r, { dir: `row`, justify: `center` })), () => s2() < 0 ? F(`ui.festival.complete`) : F(`ui.festival.claimTier`, { n: I(ps(n2, s2())) }), `claim`, () => ({ value: hs(n2) }), () => {
    if (hs(n2) >= 0) return;
    let e3 = s2(), t3 = $(n2.key);
    return e3 < 0 ? F(`ui.festival.complete`) : a2 && t3.earned < 100 ? F(`ui.festival.communityGate`, { n: Math.min(100, t3.earned), max: 100 }) : F(`ui.festival.nextTier`, { n: I(Math.min(ms(n2), ps(n2, e3))), max: I(ps(n2, e3)) });
  }, false, true);
  c2.lay.minW = r2 ? 220 : 320, Qs(e2, t2, n2);
  let l2 = a2 && !L.narrow, u2 = l2 ? Math.floor((e2.inner() - 32) / 2) : Math.min(e2.inner(), 520), d2 = t2.add(new K(e2.r, l2 ? { dir: `row`, align: `start`, gap: 32, w: e2.inner() } : { dir: `col`, align: `stretch`, gap: 10, w: u2 })), f2 = () => d2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 8, w: u2 }));
  _e(n2.event) ? Vs(e2, f2(), n2, u2) : (a2 && oc(e2, l2 ? f2() : d2, n2, u2, true), Rs(e2, l2 ? f2() : d2, n2, u2));
}
function cc(e2, t2, n2) {
  let r2 = t2.add(new nn(e2.r, {}, { amount: n2(), glyph: `tien-ngoc`, label: F(`ui.money.ngoc`), have: H.wallet.ngoc }));
  return e2.bind(() => {
    r2.set({ amount: n2(), glyph: `tien-ngoc`, label: F(`ui.money.ngoc`), have: H.wallet.ngoc });
  }), r2;
}
function lc(e2, t2, n2, r2, i2) {
  let a2 = t2.add(new K(e2.r, { dir: `row`, align: `center`, gap: 6 })), o2 = a2.add(new K(e2.r, { dir: `row`, align: `center`, gap: 4 })), s2 = i2 ? { px: Es(e2.r, i2), weight: 900, color: U.navy900 } : { px: e2.r.fs(`md`), weight: 800, color: U.navy900 };
  o2.add(new Z(e2.r, fo, i2 ? Math.round(vt(e2.r, i2 * 1.4) ?? _n(i2 * 1.4, e2.r) / qe()) : 24));
  let c2 = o2.add(new G(e2.r, {}, s2, ``)), l2 = a2.add(new G(e2.r, {}, s2, `+`)), u2 = cc(e2, a2, r2);
  return e2.bind(() => {
    V.revision, H.wallet.ngoc;
    let e3 = n2(), t3 = r2();
    c2.text = F(`ui.festival.ticketCost`, { n: I(e3) }), o2.shown = e3 > 0, u2.shown = t3 > 0 || e3 === 0, l2.shown = o2.shown && u2.shown;
  }), a2;
}
function uc(e2, t2, n2) {
  let r2 = t2.add(new Y(e2.r, { minH: J(e2.r, 28, 28) }, { size: L.row, variant: `line`, text: F(`ui.kd.odds`) }, () => dc(e2, r2, n2)));
  return r2;
}
function dc(e2, t2, n2) {
  Jt(e2.w.scene, Gt(t2), (t3, r2, i2) => {
    let a2 = Math.min(380, e2.inner()) - 28;
    t3.lay.gap = 8;
    let o2 = t3.add(new K(i2, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] }));
    o2.add(new W(i2, { w: 32, h: 32, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `odds-disc`, { r: Et.pill, fill: [[0, `#ffffff`], [1, U.sky100]], drop: [[2, 0, Tt(0.16)]] })).add(new At(i2, 22, `scroll-unfurled`)), o2.add(new G(i2, {}, { px: i2.fs(`lg`), weight: 800, color: U.navy900 }, F(`ui.kd.odds`)));
    let s2 = t3.add(new W(i2, { dir: `col`, align: `stretch`, gap: 4, pad: [6, 10] }, `odds-note`, { r: Et.md, fill: U.sky100 }));
    for (let e3 of n2()) qo(i2, s2, e3).setWrap(a2 - 20);
  }, { width: Math.min(380, e2.inner()) });
}
function fc(e2, t2, n2, r2 = { x: 10, y: 10 }) {
  let i2 = t2.add(new zr(e2.r, { abs: r2 }));
  i2.add(new Z(e2.r, fo, 22));
  let a2 = i2.add(new G(e2.r, {}, { px: e2.r.fs(`lg`), weight: 800, color: U.ink900 }, ``));
  e2.bind(() => {
    V.revision, a2.text = I(n2());
  });
}
var pc = ``, mc = null;
function hc(e2, t2, n2) {
  let i2 = Ps(e2, t2, n2), a2 = i2.width, o2 = i2.height, c2 = e2.r, l2 = L.narrow, u2 = l2 ? { w: 358, h: 280, tubeTop: 21, tubeH: 159, pity: 11.3, pityY: 194, railY: 216, railH: 11, medal: 36, btnY: 243, btnH: 33, btnPx: 11.7, tk: 13.5, glyph: 20 } : { w: 492, h: 516, tubeTop: 43, tubeH: 300, pity: 22, pityY: 376, railY: 407, railH: 21, medal: 79, btnY: 463, btnH: 43, btnPx: 20, tk: 29, glyph: 36 }, d2 = Math.min(o2 / u2.h, a2 / u2.w), f2 = o2 / u2.h, p2 = Ds(c2, d2), m2 = a2 * (l2 ? 0.045 : 0.026), g2 = u2.tubeH * f2, _2 = g2 * 0.6, v2 = u2.tubeTop * f2;
  ks(c2, i2.stage, a2 / 2, v2 + g2 - g2 * 0.02, g2 * 0.62);
  let { pic: y2 } = $s(e2, i2.stage, a2 / 2 - _2 / 2, v2, _2, g2, P(`art/kd-tube`), () => {
    Go(e2, true) || Ko(e2, `draw`, { n: 1 });
  }), b2 = l2 ? i2.stage.add(new zr(c2, { abs: { x: 7, y: 5 }, gap: 6, pad: [3, 10] })) : Ms(c2, i2.stage, { x: 4, y: 4 });
  b2.add(new Z(c2, fo, Math.round(u2.glyph * d2)));
  let x2 = b2.add(new G(c2, {}, l2 ? Os(c2, u2.tk * p2) : { px: Es(c2, u2.tk * p2), weight: 900, color: `#ffffff` }, ``));
  e2.bind(() => {
    V.revision, x2.text = F(`ui.activity.ticketN`, { n: I(ko(n2.event.id)) });
  });
  let S2 = i2.stage.add(new K(c2, { abs: { r: l2 ? 4 : 14, y: l2 ? 4 : 10 } })), C2 = Math.round(u2.medal * d2), w2 = r[n2.event.featured], T2 = i2.stage.add(new q(c2, { abs: { x: m2, y: u2.pityY * f2 } }, Os(c2, u2.pity * p2), 1.15, 2, ``));
  T2.setWrap(a2 - m2 * 2 - C2 * 1.05);
  let E2 = u2.railY * f2, D2 = u2.railH * d2, O2 = i2.stage.add(new ir(c2, { abs: { x: m2, y: E2 }, w: a2 - m2 * 2 - C2 * 0.75 }, D2));
  i2.stage.add(new rn(c2, { abs: { x: a2 - m2 - C2, y: E2 + D2 / 2 - C2 / 2 } }, { size: C2, icon: w2 ? s[w2.slot] : `present`, glyph: !!w2 })), e2.bind(() => {
    V.revision;
    let e3 = bo(n2.event.id).pity;
    O2.value = e3 / Math.max(1, n2.event.pity), T2.text = F(`ui.wheel.pity`, { n: Math.max(1, n2.event.pity - e3), item: { $: `item`, id: h(n2.event.featured) } }), T2.measure(), T2.lay.abs = { x: m2, y: E2 - T2.mh - 3 * d2 };
  });
  let k2 = (e3) => Ee(n2.rules, e3, Math.max(0, e3 - ko(n2.event.id)));
  zc(e2, n2, y2);
  let A2 = uc(e2, S2, Bc(n2));
  L.short || A2.set({ dims: { h: Math.max(J(c2, 26, 28), (l2 ? 22 : 30) * d2), pad: [0, (l2 ? 9 : 14) * d2] }, px: Es(c2, (l2 ? 10.8 : 17) * p2) });
  let j2 = Math.max(J(c2, 30, 32), u2.btnH * d2), M2 = i2.stage.add(new K(c2, { abs: { x: m2, y: Math.min(o2 - j2 - 4, u2.btnY * f2) }, w: a2 - m2 * 2, dir: `row`, align: `stretch`, gap: (l2 ? 9 : 15) * d2 }));
  for (let t3 of [1, 10]) {
    let r2 = $o(e2, M2, F(t3 === 1 ? `ui.kd.draw1` : `ui.kd.draw10`), `draw`, { n: t3 }, () => Ao(n2.event.id, t3) ?? (H.wallet.ngoc < k2(t3) ? F(`ui.festival.error.poor`) : void 0), true, false, L.short ? 0 : j2);
    r2.set({ variant: t3 === 1 ? `line` : `gold`, dims: { h: j2, pad: [0, 6] }, px: Es(c2, u2.btnPx * p2) }), L.short || (r2.lay.h = j2), r2.lay.grow = 1, r2.lay.basis0 = true, r2.lay.dir = `col`, r2.lay.gap = 0, lc(e2, r2, () => Math.min(t3, ko(n2.event.id)), () => k2(t3), L.short ? void 0 : u2.btnPx * p2).lay.justify = `center`;
  }
  Js(e2, i2.controls, n2, i2.railW), Qs(e2, i2.controls, n2);
}
function gc(e2, t2, n2, r2, i2) {
  let a2 = n2.draws ?? [], o2 = a2.length, s2 = a2.map((e3) => e3 < 0 && n2.prize ? { name: So(n2.prize), sub: F(`ui.festival.goal`), rank: `major`, icon: f[h(n2.prize)]?.icon ?? `present`, fresh: true } : { name: `+${I(e3)}`, sub: F(`ui.festival.bank`), rank: e3 >= 50 ? `minor` : `small`, icon: uo }), c2 = () => Ee(t2.rules, o2, Math.max(0, o2 - ko(t2.event.id)));
  return new ci(e2.w.scene, { cards: s2, title: go(t2.event), splash: F(`ui.festival.prizeSplash`), onclose: i2, again: { text: F(o2 === 10 ? `ui.kd.draw10` : `ui.kd.draw1`), glyph: `tien-ngoc`, label: F(`ui.money.ngoc`), cost: () => ({ items: 0, ngoc: c2() }), go: () => r2(o2) } });
}
function _c(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = () => yc(n2), a2 = Jo(e2, r2.info, () => F(`ui.festival.doorTarget`, { prize: { $: `item`, id: h(i2()) } }), U.ink900);
  a2.setWrap(r2.railW), a2.style({ weight: 700 }), a2.shown = L.narrow;
  let o2 = r2.info.add(new K(e2.r, { dir: `row`, align: `center`, gap: 6 })), s2 = () => vc(e2, c2, n2), c2 = o2.add(new Y(e2.r, { minH: J(e2.r, 28, 28) }, { size: L.row, variant: `line`, text: F(`ui.festival.chooseGoal`), icon: `present` }, s2));
  e2.w.scene.data.set(`festGrid`, { goal: s2 }), Sc(e2, r2, n2, c2, o2);
}
function vc(e2, n2, r2) {
  let i2 = r2.event.id, a2 = () => bo(i2).gridTarget ?? V.choices[`grid:${i2}`] ?? r2.event.featured;
  {
    let o2 = Jt(e2.w.scene, Gt(n2), (e3, n3, s2) => {
      e3.add(new K(s2, { dir: `row`, align: `center`, gap: 8, pad: [0, 28, 0, 0] })).add(new G(s2, {}, { px: s2.fs(`lg`), weight: 800, color: U.navy900 }, F(`ui.festival.chooseGoal`)));
      let c2 = e3.add(new K(s2, { dir: `row`, justify: `center`, align: `stretch`, gap: 10, pad: [4, 0, 2, 0] })), l2 = [], u2 = L.narrow ? 86 : 104;
      for (let e4 of r2.event.offers.filter((e5) => e5.group === `cosmetic`)) {
        let n4 = fe(e4.id, z()), r3 = a2() === e4.id, d2 = c2.add(new W(s2, { w: u2, dir: `col`, align: `center`, gap: 4, pad: [8, 4, 6, 4] }, ...tr(r3))), f2 = d2.add(new Hn(s2, {}, { size: L.narrow ? 52 : 62 }));
        f2.item = { uid: `goal-${e4.id}`, id: h(e4.id), qty: 1 }, f2.dim = n4, d2.add(new q(s2, {}, { px: s2.fs(`xs`), weight: 800, color: U.ink900, align: `center` }, 1.15, 2, So(e4.id))).setWrap(u2 - 10);
        let p2 = d2.add(new K(s2, { dir: `row`, align: `center`, gap: 3 }));
        p2.add(new Z(s2, uo, 18)), p2.add(new G(s2, {}, { px: s2.fs(`sm`), weight: 800, color: n4 ? U.ink500 : U.ink900 }, I(e4.cost)));
        let m2 = d2.add(new K(s2, { abs: { r: -4, y: -6 } })).add(new At(s2, 22, `check-mark`, U.jade600));
        m2.shown = r3, l2.push([e4.id, d2, m2]), d2.onTap(() => {
          if (n4) {
            t(F(`ui.festival.error.season`), `info`);
            return;
          }
          V.choices[`grid:${i2}`] = e4.id;
          for (let [t2, n5, r4] of l2) n5.setSkin(...tr(t2 === e4.id)), r4.shown = t2 === e4.id;
          Ut(o2);
        });
      }
      e3.add(new q(s2, {}, { px: s2.fs(`xs`), weight: 600, color: U.ink500, align: `center` }, 1.3, 2, F(`ui.festival.gridLocked`))).setWrap(L.narrow ? 280 : 340);
    }, { width: L.narrow ? 310 : 370 });
  }
}
var yc = (e2) => bo(e2.event.id).gridTarget ?? V.choices[`grid:${e2.event.id}`] ?? e2.event.featured, bc = (e2) => bo(e2.event.id).grid.length ? bo(e2.event.id).grid : V.gridDone[e2.key]?.cells ?? [], xc = (e2) => {
  let t2 = Math.max(1, (e2.event.offers.find((t3) => t3.id === yc(e2))?.cost ?? 500) / 500);
  return [F(`ui.festival.gridOdds`, { prize: { $: `item`, id: h(yc(e2)) }, total: I(e2.event.gridPrices.reduce((e3, n2) => e3 + Math.ceil(n2 * t2), 0)), per: e2.rules.drawPrice })];
};
function Sc(e2, t2, n2, i2, a2) {
  let o2 = n2.event.id, c2 = () => yc(n2), l2 = () => bc(n2), u2 = e2.r, d2 = t2.width, f2 = t2.height, p2 = L.narrow, m2 = p2 ? { w: 195, h: 305, sent: 10.8, lines: 2, stat: 10.8, glyph: 17, statY: 37, medal: 40, medalY: 78, door: 54, pitch: 57, y0: 111, foot: 283 } : { w: 492, h: 482, sent: 20, lines: 1, stat: 22, glyph: 30, statY: 52, medal: 75, medalY: 75, door: 98, pitch: 103, y0: 134, foot: 450 }, g2 = Math.min(f2 / m2.h, d2 / m2.w), _2 = f2 / m2.h, v2 = Ds(u2, g2), y2 = m2.door * g2, b2 = m2.pitch * g2, x2 = (d2 - y2 - b2 * 2) / 2, S2 = m2.y0 * _2, C2 = (e3) => Os(u2, e3 * v2), w2 = t2.stage.add(new K(u2, { abs: { x: 0, y: p2 ? 2 : 4 }, w: d2, dir: `row`, justify: `center` })).add(new q(u2, {}, { ...C2(m2.sent), align: `center` }, 1.2, m2.lines, ``)), T2 = d2 - (p2 ? 8 : 24);
  w2.setWrap(T2), e2.bind(() => {
    V.revision, w2.text = F(`ui.festival.doorTarget`, { prize: { $: `item`, id: h(c2()) } }), p2 || (w2.setWrap(0), Lt(w2, Es(u2, m2.sent * v2), T2, 0.72), w2.setWrap(T2));
  });
  let E2 = r[c2()], D2 = Math.round(m2.medal * g2);
  t2.stage.add(new rn(u2, { abs: { x: d2 / 2 - D2 / 2, y: m2.medalY * _2 - D2 / 2 } }, { size: D2, ...E2 ? { icon: s[E2.slot], glyph: true } : { icon: `present` } }));
  let O2 = (n3, r2, i3) => {
    let a3 = t2.stage.add(new K(u2, { abs: { ...n3, y: m2.statY * _2 }, dir: `row`, align: `center`, gap: p2 ? 3 : 8 }));
    r2 && a3.add(new Z(u2, r2, Math.round(m2.glyph * g2)));
    let o3 = a3.add(new G(u2, {}, C2(m2.stat), ``));
    e2.bind(() => {
      V.revision, o3.text = i3();
    });
  };
  O2({ x: p2 ? 4 : 28 }, fo, () => F(`ui.activity.ticketN`, { n: I(bo(o2).tickets) })), O2({ r: p2 ? 4 : 26 }, ``, () => F(`ui.festival.doorsLeft`, { n: l2().filter((e3) => e3 < 0).length || (l2().length ? 0 : 9) }));
  let k2 = t2.stage.add(new K(u2, { abs: { x: 0, y: Math.min(f2 - Es(u2, m2.stat * v2) * 1.4, m2.foot * _2) }, w: d2, dir: `row`, align: `center`, justify: `center`, gap: p2 ? 4 : 8 }));
  k2.add(new G(u2, {}, Os(u2, (p2 ? 10.8 : 22) * v2), F(`ui.festival.tapDoor`)));
  let A2 = [], j2 = [], M2 = [], ee2 = () => ke(n2, bo(o2), c2()), te2 = () => Go(e2, true) ?? Ao(o2) ?? (H.wallet.ngoc < ee2().ngoc ? F(`ui.festival.error.poor`) : void 0);
  for (let n3 = 0; n3 < 9; n3++) {
    let r2 = t2.stage.add(new Y(e2.r, { abs: { x: x2 + n3 % 3 * b2, y: S2 + Math.floor(n3 / 3) * b2 }, w: y2, h: y2 }, { variant: `ghost`, text: `` }, () => {
      !te2() && !st() && (l2()[n3] ?? -1) < 0 && Ko(e2, `grid`, { value: n3, choice: c2() });
    }));
    A2.push(r2), j2.push(r2.add(new Jn(e2.r, { abs: { x: 1, y: 1 }, w: y2 - 2, h: y2 - 2 }, P(`icon/festival-door-closed`)))), M2.push(r2.add(new K(e2.r, { abs: { x: y2 * 0.45, y: y2 * 0.22 }, w: y2 * 0.42, h: y2 * 0.56, dir: `col`, align: `center`, justify: `center` })));
  }
  let N2 = l2().map((e3) => e3);
  e2.bind(() => {
    let t3 = V.view, r2 = t3?.result;
    t3?.request && V.resultEvent === o2 && V.resultAction === `grid` && r2?.cells?.every((e3) => e3 >= 0) && V.gridDone[n2.key]?.request !== t3.request && (V.gridDone[n2.key] = { request: t3.request, cells: [...r2.cells], target: c2() });
    let a3 = l2(), s2 = te2();
    i2.set({ disabled: bo(o2).grid.length > 0 || a3.length > 0, reason: F(`ui.festival.gridLocked`) }), A2.forEach((t4, r3) => {
      let i3 = a3[r3] ?? -1, o3 = i3 >= 0;
      j2[r3].src(P(o3 ? `icon/festival-door-open` : `icon/festival-door-closed`)), t4.set({ disabled: o3 || st() || !!s2, reason: o3 ? F(`ui.festival.complete`) : s2 }), (o3 !== (N2[r3] ?? -1) >= 0 || !M2[r3].kids.length) && (M2[r3].clear(), o3 && M2[r3].add(i3 === 1 ? new Er(e2.r, {}, xo(V.gridDone[n2.key]?.target ?? c2()), y2 * 0.36, () => y2 * 0.42) : Bo(e2.r, 10, y2 * 0.36)), o3 && (N2[r3] ?? -1) < 0 && Fa(e2, j2[r3], (e3) => Br(j2[r3], { sx: 0.15 + e3 * 0.85 }), mt.pop));
    }), N2 = [...a3];
  }), uc(e2, a2, () => xc(n2)), lc(e2, k2, () => ee2().tickets, () => ee2().ngoc, (L.narrow ? 10.8 : 22) * v2);
  let ne2 = t2.controls.add(new Y(e2.r, { minH: J(e2.r, 32, 32) }, { size: `lg`, variant: `gold`, text: F(`ui.festival.newBoard`) }, () => {
    let e3 = V.gridDone[n2.key];
    e3 && (V.gridDone[n2.key] = { ...e3, cells: [] });
  }));
  e2.bind(() => {
    ne2.shown = !!V.gridDone[n2.key]?.cells.length && !bo(o2).grid.length;
  }), Js(e2, t2.controls, n2, t2.railW), Qs(e2, t2.controls, n2);
}
function Cc(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = r2.width >= r2.height, a2 = i2 ? 8 : 6, o2 = i2 ? 6 : 8, s2 = ao(a2, o2), c2 = n2.event.id, l2 = e2.r, u2 = L.narrow, d2 = (r2.height - 16) / o2, f2 = Math.min((r2.width - 16) / a2, d2 * 1.07), p2 = Math.min(d2, f2), m2 = Math.min(f2, p2), g2 = m2 * 0.92, _2 = (r2.width - a2 * f2) / 2, v2 = (r2.height - o2 * p2) / 2, y2 = m2 / (u2 ? 42.7 : 58.6), b2 = Ds(l2, y2), x2 = (e3) => ({ x: _2 + s2[e3].x * f2, y: v2 + s2[e3].y * p2 });
  s2.forEach((t3, n3) => {
    let i3 = x2(n3), a3 = n3 === 0 ? `start` : n3 % 2 ? `stone` : `jade`;
    r2.stage.add(new zt(e2.r, { abs: i3, w: g2, h: g2 }, Tc(a3), 0, () => `fest-pebble|${a3}|${Math.round(g2)}`)), n3 && r2.stage.add(new K(e2.r, { abs: i3, w: g2, h: g2 * 0.95, dir: `row`, align: `center`, justify: `center` })).add(n3 % 6 == 0 ? new Z(e2.r, `paper-lantern`, m2 * 0.62) : new G(e2.r, {}, { px: Math.min(Es(l2, (u2 ? 12.6 : 19) * b2), m2 * 0.42), weight: 900, color: U.navy900 }, I(n3 + 1)));
  }), s2.forEach((t3, n3) => {
    let i3 = x2(n3), a3 = x2((n3 + 1) % s2.length), o3 = Math.min(18, m2 * 0.32), c3 = r2.stage.add(new At(e2.r, o3, `plain-arrow`, U.gold600));
    c3.lay.abs = { x: (i3.x + a3.x) / 2 + g2 / 2 - o3 / 2, y: (i3.y + a3.y) / 2 + g2 / 2 - o3 / 2 }, c3.c.setAngle(Math.atan2(a3.y - i3.y, a3.x - i3.x) * 180 / Math.PI);
  });
  let S2 = x2(0);
  r2.stage.add(new Jn(e2.r, { abs: { x: S2.x + g2 * 0.2, y: S2.y + g2 * 0.15 }, w: g2 * 0.6, h: g2 * 0.6 }, P(`icon/present`)));
  let C2 = r2.stage.add(new zr(e2.r, { abs: { x: S2.x + f2 * 1.02, y: S2.y + p2 * 1.02 }, pad: [1, 6] }));
  C2.add(new G(e2.r, {}, { px: L.short ? e2.r.fs(`sm`) : Es(l2, (u2 ? 10 : 16) * b2), weight: 800, color: U.gold700 }, F(`ui.festival.boardStart`, { n: n2.rules.boardLapPoints })));
  let w2 = L.short || (o2 - 2) * m2 < 150;
  C2.measure();
  let T2 = (a2 - 2.4) * f2, E2 = Math.min(a2 - 2, o2 - 2) * m2, D2 = r2.stage.add(new K(e2.r, { abs: { x: _2 + f2 * 1.2, y: 0 }, w: T2, dir: `col`, align: `center`, gap: w2 ? 4 : u2 ? 5 : 10 }));
  w2 || D2.add(new Er(e2.r, {}, xo(n2.event.featured), Math.round(Math.min((u2 ? 44 : 64) * y2, E2 * 0.3)), () => T2));
  let O2 = D2.add(new q(e2.r, {}, { ...Os(l2, (u2 ? 15.3 : 24) * b2), align: `center` }, 1.15, 2, ``));
  O2.setWrap(T2);
  let k2 = D2.add(new ir(e2.r, { w: Math.min(T2, (u2 ? 159 : 184) * y2) }, Math.round((u2 ? 10 : 15) * y2)));
  e2.bind(() => {
    V.revision;
    let e3 = bo(c2), t3 = n2.rules.boardFeaturedLaps, r3 = e3.boardMonth === V.view?.account.month.month;
    k2.value = r3 ? 1 : Math.min(1, e3.laps / Math.max(1, t3)), O2.text = r3 ? F(`ui.festival.boardClaimed`, { prize: { $: `item`, id: h(n2.event.featured) } }) : F(`ui.festival.laps`, { n: Math.min(e3.laps, t3), max: t3 }), O2.style({ px: Es(l2, (r3 ? u2 ? 10.8 : 17 : u2 ? 15.3 : 24) * b2) });
  });
  let A2 = D2.add(new K(l2, { h: Math.ceil(Es(l2, (u2 ? 16 : 24) * b2) * 1.3), dir: `row`, align: `center`, justify: `center` })).add(new G(e2.r, {}, Os(l2, (u2 ? 16 : 24) * b2, U.gold700), ``));
  A2.shown = false;
  let j2 = bo(c2).position, M2 = false, ee2 = ``, te2 = () => M2 ? F(`ui.festival.pending`) : Ao(c2) ?? (!ko(c2) && H.wallet.ngoc < n2.rules.drawPrice ? F(`ui.festival.error.poor`) : void 0), N2 = D2.add(new K(e2.r, w2 ? { dir: `row`, align: `center`, gap: 6 } : { dir: `col`, align: `center`, gap: 4 })), ne2 = L.short ? 0 : Math.max(J(l2, 28, 30), (u2 ? 26 : 47) * y2), re2 = $o(e2, N2, F(`ui.festival.dice`), `board`, { n: 1 }, () => te2(), true, false, ne2);
  re2.set({ size: `lg`, ...L.short ? w2 ? {} : { dims: { h: 38, minW: Math.min(T2, 210) }, px: e2.r.fs(`lg`) } : { dims: { h: ne2, minW: Math.min(T2, (u2 ? 103 : 146) * y2) }, px: Es(l2, (u2 ? 11.7 : 22) * b2) } }), ne2 && (re2.lay.h = ne2), lc(e2, N2, () => Math.min(1, ko(c2)), () => ko(c2) ? 0 : n2.rules.drawPrice, L.short ? void 0 : (u2 ? 12.6 : 22) * b2), D2.measure(), C2.measure();
  let ie2 = v2 + p2 * 1.02 + C2.mh + 4, ae2 = (v2 + p2 + v2 + (o2 - 1) * p2) / 2;
  D2.lay.abs = { x: _2 + f2 * 1.2, y: Math.max(ie2, ae2 - D2.mh / 2 - p2 * 0.22) };
  let oe2 = Math.round(g2 * 0.9), se2 = (g2 - oe2) / 2, ce2 = (e3) => {
    let t3 = x2(e3);
    return { x: t3.x + se2, y: t3.y + se2 };
  }, le2 = r2.stage.add(new qt(e2.r, { abs: ce2(j2) }, { name: R.name, sect: R.sect, gender: R.appearance?.gender, realm: R.realm ?? 0, size: oe2, ring: `realm`, noFrame: true }));
  e2.bind(() => {
    let t3 = V.view;
    if (t3?.request && t3.request !== ee2 && V.resultEvent === c2 && V.resultAction === `board` && t3.result?.steps?.length) {
      ee2 = t3.request, A2.text = F(`ui.festival.diceFace`, { n: t3.result.steps.join(` + `) }), A2.shown = true, Pe.sfx(`kd-shake`, { gain: 0.6 });
      let n3 = () => {
        V.heardResult !== ee2 && (V.heardResult = ee2, Pe.sfx(t3.result?.prize ? `kd-rare` : `claim`));
      };
      if (Fa(e2, A2, (e3) => Br(A2, { sx: 1 + Math.sin(e3 * Math.PI) * 0.25, sy: 1 + Math.sin(e3 * Math.PI) * 0.25 }), mt.moment), pt()) {
        j2 = bo(c2).position, le2.lay.abs = ce2(j2), le2.root.dirty(), M2 = false, n3();
        return;
      }
      let r3 = oo(j2, t3.result.steps, s2.length);
      M2 = true;
      let i3 = () => {
        if (!le2.c.active) return;
        let t4 = r3.shift();
        if (t4 === void 0) {
          M2 = false, j2 = bo(c2).position, le2.lay.abs = ce2(j2), le2.root.dirty(), n3();
          return;
        }
        Pe.sfx(`kd-stick`, { gain: 0.4 });
        let a3 = ce2(j2), o3 = ce2(t4), s3 = { p: 0 };
        e2.w.scene.tweens.add({ targets: s3, p: 1, duration: mt.press, onUpdate: () => {
          le2.c.active && le2.c.setPosition((a3.x + (o3.x - a3.x) * s3.p) * le2.k, (a3.y + (o3.y - a3.y) * s3.p) * le2.k);
        }, onComplete: () => {
          j2 = t4, le2.lay.abs = o3, le2.root.dirty(), i3();
        } });
      };
      e2.w.scene.time.delayedCall(mt.moment, i3);
    }
  });
  let ue2 = r2.info.add(new K(e2.r, { dir: `row`, align: `center`, justify: w2 ? `between` : `end` }));
  if (!w2) fc(e2, r2.stage, () => ko(c2), { x: _2 + f2 * 1.15, y: v2 + (o2 - 1) * p2 - 34 });
  else {
    let t3 = ue2.add(new ln(e2.r, {}, { glyph: fo, label: F(`ui.festival.tickets`), amount: ko(c2), flat: true }));
    e2.bind(() => {
      V.revision, t3.amount = ko(c2);
    });
  }
  uc(e2, ue2, () => [F(`ui.festival.boardOdds`, { step: 2, lap: n2.rules.boardLapPoints, laps: n2.rules.boardFeaturedLaps, prize: { $: `item`, id: h(n2.event.featured) } })]), Js(e2, r2.controls, n2, r2.railW), Qs(e2, r2.controls, n2);
}
var wc = { jade: [`#d9f7e1`, `#9fdcb1`, `#5da77a`], stone: [`#ffffff`, `#dfe4ec`, `#9aa6b8`], start: [`#fff5d1`, `#f5d77e`, `#c58f2c`] }, Tc = (e2) => (t2, n2, r2, i2) => {
  let [a2, o2, s2] = wc[e2], c2 = Math.max(3, i2 * 0.07), l2 = r2 * 0.24;
  t2.fillStyle = s2, t2.beginPath(), t2.roundRect(0, c2, r2, i2 - c2, l2), t2.fill();
  let u2 = t2.createLinearGradient(0, 0, 0, i2 - c2);
  u2.addColorStop(0, a2), u2.addColorStop(1, o2), t2.fillStyle = u2, t2.beginPath(), t2.roundRect(0, 0, r2, i2 - c2, l2), t2.fill(), t2.lineWidth = 1.5 * n2, t2.strokeStyle = s2, t2.stroke(), t2.fillStyle = `rgba(255,255,255,0.55)`, t2.beginPath(), t2.ellipse(r2 * 0.34, i2 * 0.2, r2 * 0.2, i2 * 0.08, -0.3, 0, Math.PI * 2), t2.fill();
}, Ec = (e2) => F([`ui.festival.shardBoss`, `ui.festival.shardLang`, `ui.festival.shardMini`][e2]);
function Dc(e2, t2, n2) {
  let r2 = Ps(e2, t2, n2), i2 = r2.width, a2 = r2.height, o2 = n2.event.id, s2 = e2.r, c2 = L.narrow || L.short, l2 = Math.round(Math.min(i2 * 0.2, a2 * 0.27, 118)), u2 = c2 ? 18 : 28, d2 = c2 ? 8 : 12, f2 = l2 * 3 + (u2 + d2 * 2) * 2, p2 = c2 ? 24 : 32, m2 = a2 - l2 - p2 - (c2 ? 8 : 16), h2 = Math.round(Math.min(i2 * 0.34, (m2 - (c2 ? 54 : 74)) * 0.92)), g2 = i2 / 2 - h2 / 2, _2 = c2 ? 4 : 10;
  r2.stage.add(new zt(s2, { abs: { x: i2 / 2 - h2 * 0.8, y: _2 - h2 * 0.25 }, w: h2 * 1.6, h: h2 * 1.5 }, (e3, t3, n3, r3) => {
    let i3 = e3.createRadialGradient(n3 / 2, r3 / 2, 0, n3 / 2, r3 / 2, n3 / 2);
    i3.addColorStop(0, `rgba(255,244,190,1)`), i3.addColorStop(0.45, `rgba(255,222,120,0.7)`), i3.addColorStop(1, `rgba(255,214,110,0)`), e3.fillStyle = i3, e3.fillRect(0, 0, n3, r3);
  }));
  let v2 = r2.stage.add(new Jn(s2, { abs: { x: g2, y: _2 }, w: h2, h: h2 }, P(`icon/festival-relic`))), y2 = r2.stage.add(new K(s2, { abs: { x: 0, y: _2 + h2 - (c2 ? 6 : 10) }, w: i2, dir: `row`, justify: `center` })).add(new G(s2, {}, { ...It(c2 ? s2.fs(`lg`) : X(s2, 26), `#ffffff`, c2 ? 4 : 5), weight: 900 }, ``)), b2 = _2 + h2 + (c2 ? 18 : 30), x2 = m2 - 6;
  x2 - b2 > 14 && r2.stage.add(new zt(s2, { abs: { x: i2 / 2 - 14, y: b2 }, w: 28, h: x2 - b2 }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, 0, r3);
    i3.addColorStop(0, U.gold300), i3.addColorStop(1, U.gold500), e3.fillStyle = i3, e3.beginPath(), e3.moveTo(n3 / 2, 0), e3.lineTo(n3, n3 * 0.6), e3.lineTo(n3 * 0.68, n3 * 0.6), e3.lineTo(n3 * 0.68, r3), e3.lineTo(n3 * 0.32, r3), e3.lineTo(n3 * 0.32, n3 * 0.6), e3.lineTo(0, n3 * 0.6), e3.closePath(), e3.fill(), e3.strokeStyle = `rgba(255,255,255,0.8)`, e3.lineWidth = 1.5 * t3, e3.stroke();
  }));
  let S2 = (i2 - f2) / 2, C2 = [], w2 = [];
  e2.w.scene.data.set(`festCraft`, { swap: (e3) => w2[e3]?.() });
  for (let t3 = 0; t3 < 3; t3++) {
    let i3 = S2 + t3 * (l2 + u2 + d2 * 2), a3 = r2.stage.add(new W(s2, { abs: { x: i3, y: m2 }, w: l2, h: l2 }, `fest-goal-tile`, Is));
    a3.add(new Jn(s2, { abs: { x: l2 * 0.1, y: l2 * 0.08 }, w: l2 * 0.8, h: l2 * 0.8 }, P(`icon/festival-shard-${[`blue`, `gold`, `jade`][t3]}`)));
    let f3 = a3.add(new K(s2, { abs: { r: 6, b: 2 }, dir: `row` })).add(new G(s2, {}, { ...It(c2 ? s2.fs(`lg`) : X(s2, 26), `#ffffff`, c2 ? 4 : 5), weight: 900 }, ``));
    r2.stage.add(or(s2, { abs: { x: i3 - 22, y: m2 + l2 + (c2 ? 3 : 6) }, w: l2 + 44 })).add(new q(s2, {}, { px: c2 ? s2.fs(`xs`) : X(s2, 15), weight: 800, color: U.navy900, align: `center` }, 1.15, 1, Ec(t3))).setWrap(l2 + 32), t3 < 2 && r2.stage.add(new K(s2, { abs: { x: i3 + l2 + d2, y: m2 + l2 / 2 - u2 / 2 }, w: u2, h: u2, dir: `row`, justify: `center`, align: `center` })).add(new G(s2, {}, { ...It(u2 * 1.2, U.gold300, c2 ? 3.5 : 4.5), weight: 900 }, `+`));
    let p3 = () => Oc(e2, a3, n2, t3);
    w2.push(p3), a3.onTap(p3), C2.push(a3), e2.bind(() => {
      V.revision;
      let e3 = bo(o2).fragments[t3] ?? 0;
      f3.text = `×${I(e3)}`, f3.style({ color: e3 ? `#ffffff` : U.rose200 });
    });
  }
  e2.bind(() => {
    V.revision, y2.text = F(`ui.festival.relicHave`, { n: bo(o2).crafted });
  });
  let T2 = bo(o2).crafted;
  e2.bind(() => {
    let t3 = bo(o2).crafted;
    t3 > T2 && (C2.forEach((t4) => Fa(e2, t4, (e3) => Br(t4, { tx: (i2 * 0.5 - t4.x - t4.w / 2) * Math.sin(e3 * Math.PI), ty: (v2.y + v2.h / 2 - t4.y - t4.h / 2) * Math.sin(e3 * Math.PI), sx: 1 - Math.sin(e3 * Math.PI) * 0.4, sy: 1 - Math.sin(e3 * Math.PI) * 0.4 }), mt.moment)), Fa(e2, v2, (e3) => Br(v2, { sx: 1 + Math.sin(e3 * Math.PI) * 0.18, sy: 1 + Math.sin(e3 * Math.PI) * 0.18 }), mt.moment)), v2.c.setAlpha(t3 ? 1 : 0.7), T2 = t3;
  });
  let E2 = Bs(e2, n2);
  Hs(e2, r2.controls, () => {
    let t3 = bo(o2).fragments;
    if (t3.every((e3) => e3 >= 1)) return { text: F(`ui.festival.craft`), icon: `knot`, go: () => Ko(e2, `craft`, { n: 1 }), reason: Go(e2) };
    let r3 = Us(e2, n2);
    if (r3) return r3;
    let i3 = t3.indexOf(Math.min(...t3)), a3 = E2[i3];
    return Ws(e2) ?? { text: F(`ui.festival.seek`, { name: Ec(i3) }), icon: a3.icon, go: a3.go };
  }), Qs(e2, r2.controls, n2);
}
function Oc(e2, n2, r2, i2) {
  let a2 = r2.event.id, o2 = Jt(e2.w.scene, Gt(n2), (n3, r3, s2) => {
    let c2 = n3.add(new K(s2, { dir: `row`, align: `center`, gap: 8, pad: [0, 28, 0, 0] }));
    c2.add(new At(s2, 26, `knot`)), c2.add(new G(s2, {}, { px: s2.fs(`lg`), weight: 800, color: U.navy900 }, F(`ui.festival.convert`)));
    let l2 = bo(a2).fragments[i2] < 3, u2 = Go(e2) ?? (l2 ? F(`ui.festival.needShards`) : void 0), d2 = L.narrow ? 44 : 50, f2 = (e3, t2) => {
      let n4 = new Ht(s2, {}, d2);
      return ur(n4, P(`icon/festival-shard-${[`blue`, `gold`, `jade`][e3]}`), 0.82), n4.count = `×${t2}`, n4;
    };
    for (let r4 = 0; r4 < 3; r4++) if (r4 !== i2) {
      let a3 = n3.add(new K(s2, { dir: `row`, align: `center`, gap: 8, pad: [4, 0] })), c3 = a3.add(f2(i2, 3));
      c3.dim = l2, a3.add(new At(s2, 20, `plain-arrow`, U.gold600)), a3.add(f2(r4, 1)), Zn([c3, a3.kids[a3.kids.length - 1]], 1.5), a3.add(new q(s2, { grow: 1, shrink: 1 }, { px: s2.fs(`sm`), weight: 800, color: U.ink900 }, 1.2, 2, Ec(r4))).setWrap(110), a3.add(new Y(s2, { minH: J(s2, 30, 36), shrink: 0 }, { size: L.row, variant: u2 ? `grey` : `gold`, text: F(`ui.activity.exchangeShort`), reason: u2 }, () => {
        if (u2) {
          t(u2, `info`);
          return;
        }
        Ut(o2), Ko(e2, `swap`, { value: i2, choice: String(r4) });
      }));
    }
    u2 && n3.add(new q(s2, {}, { px: s2.fs(`xs`), weight: 600, color: U.ink500, align: `center` }, 1.4, 0, u2));
  }, { width: L.narrow ? 300 : 340 });
}
function kc(e2, t2, n2, r2) {
  dr(e2.w.scene, Gt(t2), (n2.choices ?? []).map((e3) => ({ icon: f[e3]?.icon, label: B.item(e3), checked: V.choices[n2.id] === e3, onTap: () => {
    V.choices[n2.id] = e3, r2();
  } })), 300);
}
function Ac(e2, t2) {
  let n2 = V.view, r2 = bo(e2.event.id), i2 = Co(e2), a2 = n2.account.month;
  if (($(e2.key).bought[t2.id] ?? 0) >= t2.limit) return F(`ui.treasure.outOfStock`);
  if (t2.group === `set`) {
    let n3 = de(e2, t2.id, R.cos?.own ?? [], a2.cosmetics), r3 = Eo(e2, t2);
    return n3 ? F(n3 === `owned` ? `ui.festival.owned` : `ui.festival.error.invalid`) : r3 >= t2.cost ? void 0 : F(t2.paid ? `ui.festSet.paidMore` : `ui.festSet.freeMore`, { n: I(t2.cost - r3) });
  }
  let o2 = t2.choices?.length ? ys(t2) : void 0, s2 = o2 ? xo(o2) : t2.give, c2 = s2.items?.some((e3) => e3.id === `vanPhapBiTich` || e3.id.startsWith(`biTich_`)), l2 = s2.items?.filter((e3) => e3.id === `matTichTrang`).reduce((e3, t3) => e3 + t3.qty, 0) ?? 0;
  if (c2 && a2.books + 1 > e2.rules.books || a2.pages + l2 > e2.rules.pages) return F(`ui.festival.error.limit`);
  if (t2.group === `cosmetic` && s2.items?.some((e3) => {
    let t3 = e3.id.replace(/^cos_/, ``);
    return R.cos?.own.includes(t3) || a2.cosmetics.includes(t3);
  })) return F(`ui.festival.owned`);
  if (t2.group === `cosmetic` && s2.items?.some((e3) => fe(e3.id.replace(/^cos_/, ``), z()))) return F(`ui.festival.error.season`);
  if (e2.event.kind === `craft` && r2.crafted < Ss(t2)) return F(`ui.festival.relics`, { n: r2.crafted, max: Ss(t2) });
  if (e2.event.kind === `bounty` && ($(e2.key).sources.boss ?? 0) < ws) return F(`ui.festival.bountyGate`, { n: $(e2.key).sources.boss ?? 0, max: ws });
  if (i2.free + i2.paid < t2.cost) return F(`ui.festival.more`, { n: I(t2.cost - i2.free - i2.paid) });
  if (t2.group === `material` && Math.min(i2.free, we(n2.account, s2, t2.cost)) < t2.cost) return F(`ui.festival.error.budget`);
}
function jc(e2, t2, n2) {
  let r2 = n2.event.id, i2 = t2.add(new K(e2.r, { dir: `row`, align: `center`, gap: 12 })), a2 = n2.event.offers.some((e3) => e3.paid), o2 = i2.add(new ln(e2.r, {}, { glyph: uo, label: F(`ui.festival.bank`), amount: wo(n2), flat: !a2 })), s2 = a2 ? i2.add(new ln(e2.r, {}, { glyph: uo, label: F(`ui.festSet.paidPoints`), amount: Co(n2).paid })) : void 0, c2 = L.dev === `phone`, l2 = qo(e2.r, c2 ? t2 : i2, fs(n2));
  l2.lay.grow = 1, l2.setWrap(c2 ? e2.inner() : Math.max(160, e2.inner() - (a2 ? 320 : 200))), e2.bind(() => {
    V.revision, o2.amount = wo(n2), s2 && (s2.amount = Co(n2).paid), l2.text = fs(n2);
  }), Jo(e2, t2, () => {
    let e3 = vs(n2);
    if (!e3) return ``;
    let t3 = To(e3), r3 = t3 ? B.cos(t3.id) : B.item(ys(e3));
    return `${F(`ui.festival.goal`)} · ${r3} · ${I(Eo(n2, e3))} / ${I(e3.cost)}`;
  }, U.navy900).setWrap(e2.inner()), Pc(e2, t2, n2), Zs(e2, t2);
  let u2 = t2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: L.short ? 8 : 12 })), d2 = ``;
  e2.bind(() => {
    let t3 = $(n2.key), i3 = Co(n2), a3 = JSON.stringify([i3.free, i3.paid, n2.event.offers.map((e3) => Ac(n2, e3)), V.choices, V.goals[r2], t3.bought, R.cos?.own?.length]);
    a3 !== d2 && (d2 = a3, u2.clear(), Nc(e2, u2, n2, !Mc(e2, u2, n2)));
  });
}
function Mc(e2, t2, n2) {
  let r2 = n2.key.slice(-7), i2 = x(r2);
  if (!T[r2] || !n2.event.offers.some((e3) => e3.group === `set`)) return false;
  let a2 = n2.event.slot, o2 = vs(n2).id, s2 = (e3) => {
    let t3 = V.view?.rounds.find((t4) => t4.key.endsWith(r2) && t4.event.slot === e3)?.from ?? Se(me, r2, e3).from;
    return new Date(t3 + c()).getUTCDate();
  };
  if (_i(e2.r, t2, i2.map((t3) => {
    let r3 = p[t3.slot], i3 = !!R.cos?.own.includes(t3.id), c2 = a2 === 4 || r3 === a2, l2 = !c2 && r3 > a2, u2 = n2.event.offers.find((e3) => e3.group === `set` && e3.id === t3.id), d2 = !!u2 && c2 && !i3;
    return { id: t3.id, dim: !i3 && !c2, pinned: u2 && u2.id === o2 && !i3 ? F(`ui.festival.goalPinned`) : void 0, ...i3 ? { state: `✓ ${F(`ui.festSet.have`)}`, stateTone: U.jade700 } : d2 ? { price: { amount: u2.cost, glyph: uo, label: F(u2.paid ? `ui.festSet.paidPoints` : `ui.festSet.freePoints`), have: Eo(n2, u2) } } : { state: l2 ? F(`ui.festSet.later`, { d: s2(r3) }) : F(`ui.festSet.final`) }, onTap: d2 ? (t4) => Ic(e2, t4, n2, u2) : void 0 };
  }), e2.inner()), L.dev !== `phone`) {
    let n3 = T[r2];
    t2.add(new K(e2.r, { dir: `row`, justify: `center` })).add(or(e2.r, { dir: `row`, align: `center`, gap: 6, pad: L.short ? [2, 14] : [4, 24] }, `ribbon`)).add(new G(e2.r, { shrink: 1 }, { px: L.short ? e2.r.fs(`sm`) : X(e2.r, 17), weight: 800, color: U.navy900 }, F(`ui.festSet.fullBonus`, { n: i2.length, title: B.title(n3.title) })));
  }
  return true;
}
function Nc(e2, t2, n2, i2) {
  let a2 = wo(n2), o2 = vs(n2).id, s2 = $(n2.key), c2 = n2.event.offers.filter((e3) => e3.group !== `set`).map((t3) => {
    let i3 = bs(t3).items?.[0], c3 = i3?.id ?? ys(t3), l3 = Math.max(0, t3.limit - (s2.bought[t3.id] ?? 0)), u3 = Ac(n2, t3) === F(`ui.festival.owned`), d2 = r[g(c3) ?? ``];
    return { kind: t3.group === `book` || t3.group === `pages` ? `book` : t3.group === `cosmetic` ? `cos` : `mat`, id: c3, cos: d2?.id, qty: i3?.qty ?? 1, name: d2 ? B.cos(d2.id) : B.item(c3), price: { amount: t3.cost, glyph: uo, label: F(`ui.festival.bank`), have: a2 }, note: u3 ? `✓ ${F(`ui.festSet.have`)}` : l3 ? t3.limit < 999 ? F(`ui.activity.exchangeLeft`, { n: l3, max: t3.limit }) : `` : F(`ui.treasure.outOfStock`), noteTone: u3 ? U.jade700 : void 0, dim: u3 || !l3, pinned: t3.id === o2 ? F(`ui.festival.goalPinned`) : void 0, onTap: (r2) => Ic(e2, r2, n2, t3) };
  }), l2 = i2 ? c2.filter((e3) => e3.cos) : [], u2 = vi(l2.map((e3) => e3.cos)) ? l2 : [];
  u2.length && _i(e2.r, t2, u2.map((e3) => ({ id: e3.cos, ...e3.dim ? { state: e3.note, stateTone: e3.noteTone } : { price: e3.price }, dim: e3.dim, pinned: e3.pinned, onTap: e3.dim ? void 0 : e3.onTap })), e2.inner()), mi(e2.r, t2, e2.inner(), c2.filter((e3) => !u2.includes(e3)));
}
function Pc(e2, t2, n2) {
  let r2 = n2.key.slice(-7), i2 = T[r2];
  if (!i2 || !n2.event.offers.some((e3) => e3.group === `set`)) return;
  let a2 = e2.r, o2 = x(r2), c2 = t2.add(new K(a2, { dir: `row`, align: `center`, gap: 8 })), l2 = L.dev === `phone`;
  l2 || c2.add(new K(a2, { grow: 1 }));
  let u2 = c2.add(or(a2, { dir: `row`, align: `center`, gap: 8, pad: l2 ? [3, 10] : [4, 18], shrink: 1 }, `ribbon`));
  u2.add(new Z(a2, s.outfit, l2 ? 24 : 28));
  let d2 = u2.add(new G(a2, { shrink: 1 }, { px: l2 ? a2.fs(`md`) : X(a2, 19), weight: 800, color: U.navy900 }, ``)), f2 = u2.add(new K(a2, { dir: `row`, align: `center`, gap: 4, shrink: 0 })), p2 = ``;
  u2.add(new un(a2, {}, B.festSet(r2), [[`calendar`, F(`ui.festSet.help1`)], [`paper-lantern`, F(`ui.festSet.help2`)], [`tien-ngoc`, F(`ui.festSet.help3`)], [`trophy`, F(`ui.festSet.help4`, { title: B.title(i2.title) })], [`sparkles`, Un(((e3) => e3 ? M(e3) : 0)(Ve()))]])), c2.add(new K(a2, { grow: 1 }));
  let m2 = E[v(r2)];
  if (m2?.rank) {
    let t3 = c2.add(new Y(a2, {}, { size: L.row, variant: `line`, icon: `podium-winner`, text: F(`ui.act.board`) }, () => Fc(e2, t3, m2.id)));
  }
  e2.bind(() => {
    V.revision;
    let e3 = o2.map((e4) => !!R.cos?.own.includes(e4.id));
    d2.text = F(`ui.festSet.head`, { name: B.festSet(r2), n: e3.filter(Boolean).length, max: o2.length });
    let t3 = e3.map(Number).join(``);
    if (t3 !== p2) {
      f2.clear(), p2 = t3;
      let n3 = l2 ? 12 : 16;
      for (let t4 of e3) f2.add(new W(a2, { w: n3, h: n3 }, `set-dot-${t4}`, { r: n3 / 2, fill: t4 ? U.gold400 : `#fffdf6`, border: [1.5, t4 ? U.gold700 : U.gold500] }));
    }
  });
}
var Fc = (e2, t2, n2) => Ma(e2, n2, t2);
function Ic(e2, t2, n2, r2) {
  let i2 = bs(r2).items?.[0]?.id ?? ys(r2), a2 = To(r2), o2 = Ac(n2, r2), c2 = r2.paid ? Math.max(0, r2.cost - Eo(n2, r2)) : 0, l2 = c2 > 0 && o2 === F(`ui.festSet.paidMore`, { n: I(c2) }), u2 = Go(e2, false, true) ?? (l2 ? void 0 : o2);
  tn(e2.w.scene, Gt(t2), { stackTotal: true, ...l2 ? { onlack: () => {
    Vt(), Zo(e2, t2, `buyPoints`, { n: c2 }, Go(e2, true));
  }, lackLabel: F(`ui.festSet.buyShort`, { n: I(c2) }) } : {}, title: a2 ? B.cos(a2.id) : B.item(i2), ...a2 ? { icon: s[a2.slot] } : { item: i2 }, price: r2.cost, glyph: uo, label: F(r2.paid ? `ui.festSet.paidPoints` : r2.group === `set` ? `ui.festSet.freePoints` : `ui.festival.bank`), have: Eo(n2, r2), qty: 1, max: 1, confirmLabel: F(`ui.festival.exchange`, { n: I(r2.cost) }), blocked: !!u2, why: u2, body: (o3, s2, c3, l3) => {
    o3.add(vn(s2, l3, a2 ? B.cosDesc(a2.id) : B.itemDesc(i2), U.ink500, { max: 2 })), a2 && o3.add(vn(s2, l3, F(`ui.festSet.limitNote`, { month: Oo(a2.fest) }), U.ink700)), r2.paid && o3.add(vn(s2, l3, F(`ui.festSet.paidNote`), U.ink700));
    let u3 = Co(n2), d2 = !r2.paid && r2.group !== `material` && r2.group !== `set` && n2.event.offers.some((e3) => e3.paid) ? Math.min(u3.paid, Math.max(0, r2.cost - u3.free)) : 0;
    d2 && o3.add(vn(s2, l3, F(`ui.festSet.usePaid`, { n: I(d2) }), U.rose600, { weight: 700 })), r2.choices?.length && o3.add(new Y(s2, {}, { size: L.row, variant: `line`, text: B.item(i2), icon: f[i2]?.icon }, () => {
      Vt(), kc(e2, t2, r2, () => Ic(e2, t2, n2, r2));
    })), (r2.group === `book` || r2.group === `pages`) && o3.add(vn(s2, l3, fs(n2), U.ink700));
    let p2 = vs(n2).id === r2.id;
    r2.paid || o3.add(new Y(s2, {}, { size: L.row, variant: `soft`, icon: `present`, text: F(p2 ? `ui.festival.goalPinned` : `ui.festival.pinGoal`), disabled: p2 }, () => {
      V.goals[n2.event.id] = r2.id, Vt(), V.page = `play`, e2.w.body.scrollTo(0);
    }));
  }, onconfirm: () => {
    Vt(), Ko(e2, `exchange`, { choice: r2.id, n: 1, value: r2.choices ? r2.choices.indexOf(ys(r2)) : 0 }, n2);
  } });
}
function Lc(e2, t2, n2) {
  let r2 = e2.r, i2 = L.dev === `phone`, a2 = L.short, o2 = t2.add(new K(r2, { dir: i2 ? `col` : `row`, align: i2 ? `stretch` : `center`, gap: i2 ? 6 : 14 })), s2 = o2.add(sr(r2, i2 ? { justify: `center` } : {})), c2 = (e3, t3) => (s2.add(new Z(r2, e3, a2 ? 20 : i2 ? 24 : 28)), s2.add(new G(r2, {}, { px: a2 ? r2.fs(`sm`) : i2 ? r2.fs(`md`) : X(r2, 16), weight: 700, color: U.ink900 }, t3)), s2.add(new G(r2, { minW: a2 ? 30 : 44 }, { px: a2 ? r2.fs(`md`) : i2 ? r2.fs(`lg`) : X(r2, 20), weight: 900, color: U.navy900 }, ``))), l2 = c2(`kim-phieu`, F(`ui.money.phieu`)), u2 = c2(`tien-ngoc`, F(`ui.money.ngoc`));
  e2.bind(() => {
    l2.text = I(H.wallet.phieu ?? 0), u2.text = I(H.wallet.ngoc);
  });
  let d2 = E[y(n2.key.slice(-7))];
  if (d2?.tiers) {
    i2 || o2.add(new W(r2, { w: 2, h: a2 ? 24 : 40 }, `fest-pack-split`, { r: 1, fill: U.sky200 }));
    let t3 = () => H.wallet.events[d2.id] ?? 0, n3 = () => d2.tiers.find((e3) => e3.need > t3())?.need, s3 = () => {
      let e3 = n3();
      return e3 ? F(`ui.festSet.tierLink`, { n: I(t3()), next: I(e3) }) : F(`ui.festSet.tierDone`);
    }, c3 = o2.add(new K(r2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1, pad: [0, 4] })), l3 = c3.add(new K(r2, { dir: `row`, justify: `center` })).add(new G(r2, {}, { px: a2 ? r2.fs(`sm`) : i2 ? r2.fs(`md`) : X(r2, 16), weight: 800, color: U.navy900 }, s3())), u3 = c3.add(new K(r2, { dir: `row`, align: `center`, gap: 0 }));
    u3.add(new Z(r2, `tien-ngoc`, a2 ? 16 : 22)).lay.shrink = 0;
    let f3 = u3.add(new Ir(r2, { grow: 1 }, U.gold500, a2 ? 6 : 10));
    c3.onTap(() => {
      e2.ui.ev = d2.id, e2.w.body.toStart();
    }), e2.bind(() => {
      V.revision, l3.text = s3();
      let e3 = n3();
      f3.set(e3 ? Math.min(1, t3() / e3) : 1);
    });
  }
  let f2 = (e3, t3) => ({ amount: e3, glyph: t3 ? `tien-ngoc` : `kim-phieu`, label: F(t3 ? `ui.money.ngoc` : `ui.money.phieu`), have: t3 ? H.wallet.ngoc : H.wallet.phieu ?? 0 }), p2 = (e3, t3, n3, i3, o3, s3) => {
    let c3 = e3.add(new Y(r2, t3, { size: a2 ? L.ctl : `lg`, variant: o3, icon: f2(n3, i3).glyph, text: I(n3) }, () => s3(c3)));
    return c3;
  }, m2 = (t3, n3, r3, i3, a3 = t3.variant) => e2.bind(() => {
    V.revision, e2.sec();
    let o3 = Go(e2, true) ?? i3(), s3 = o3 === F(`ui.festival.error.poor`), c3 = !!o3 && !s3;
    t3.set({ busy: st(), disabled: c3, reason: c3 ? o3 : void 0, variant: c3 ? `grey` : a3 }), n3.text = o3 ?? r3, n3.style({ color: o3 ? U.rose700 : U.ink700 });
  }), h2 = [[`day`, 0], ...Array.from({ length: je(n2) }, (e3, t3) => [`round`, t3])], g2 = (e3, t3) => ye(V.view.account, n2, e3, t3), _2 = i2 && h2.length > 2;
  Ei(r2, t2, e2.inner(), h2.length, (e3) => ({ url: e3 ? `ui/chest-${Math.min(4, e3)}` : `ui/pack-day`, dim: g2(...h2[e3]) }), (t3, i3) => {
    let [o3, s3] = h2[t3], c3 = be(n2, o3, s3), l3 = he(n2, o3, s3), u3 = t3 === h2.length - 1, d3 = Di(r2, i3, a2, `fest-pack-${t3}`), f3 = (o3 === `day` ? F(`ui.festival.dailyPack`) : F(`ui.festSet.packTier`, { n: s3 + 1 })).replace(/ (\S+)$/, ` $1`);
    d3.add(or(r2, { minW: Math.min(i3 - 6, Math.round(i3 * 0.8)), pad: _2 ? [2, 3] : a2 ? [2, 8] : [3, 12] }, _2 ? `plate` : `ribbon`)).add(new q(r2, {}, { px: _2 || a2 ? r2.fs(`sm`) : X(r2, 16), weight: 800, color: U.navy900, align: `center` }, 1.15, _2 ? 3 : 2, f3)).setWrap(i3 - (_2 ? 10 : 26)), d3.add($n((e3) => {
      let t4 = [..._2 ? c3.items.map((t5) => new Qn(r2, {}, { items: [t5] }, e3)) : c3.items.length ? [new Qn(r2, {}, { items: c3.items }, e3)] : [], ...c3.points ? [Bo(r2, c3.points, e3)] : [], ...c3.tickets ? [Vo(r2, c3.tickets, e3)] : []];
      if (!_2) {
        let e4 = new K(r2, { dir: `row`, align: `center`, justify: `center`, gap: 4 });
        return t4.forEach((t5) => e4.add(t5)), e4;
      }
      let n3 = new K(r2, { dir: `col`, align: `center`, gap: 4 });
      for (let e4 of t4) n3.add(e4);
      return n3;
    }, a2 ? 30 : i3 < 150 ? 34 : 38, i3 - 16)), d3.add(new K(r2, { grow: 1 }));
    let v3 = F(o3 === `day` ? `ui.festival.oncePerDay` : `ui.festival.oncePerRound`), y2 = d3.add(new q(r2, {}, { px: _2 || a2 ? r2.fs(`xs`) : X(r2, 15), weight: 700, color: U.navy900, align: `center` }, 1.2, 2, v3));
    y2.setWrap(i3 - 12);
    let b3 = p2(d3, { minW: Math.min(i3 - 12, _2 ? 0 : 140) }, l3, false, u3 ? `danger` : `gold`, (t4) => Zo(e2, t4, o3 === `day` ? `packDay` : `packRound`, o3 === `day` ? {} : { value: s3 }, Go(e2, true) ?? x2())), x2 = () => g2(o3, s3) ? F(`ui.treasure.outOfStock`) : H.geoOff.includes(`festivalDraw`) && c3.tickets > 0 ? F(`ui.festival.error.geo`) : (H.wallet.phieu ?? 0) < l3 ? F(`ui.festival.error.poor`) : void 0;
    return m2(b3, y2, v3, x2), d3;
  }, { maxH: 140, ...i2 ? { per: h2.length } : {} });
  let v2 = t2.add(new K(r2, { dir: i2 ? `col` : `row`, align: `stretch`, gap: 10, pad: [a2 ? 4 : 8, 0, 0, 0] })), b2 = (t3, n3, o3, s3) => {
    let c3 = !a2 && !i2, l3 = v2.add(or(r2, { dir: `row`, align: `center`, justify: `start`, gap: 12, pad: a2 ? [4, 10] : c3 ? [10, 18] : [8, 14], ...i2 ? {} : { grow: 1, shrink: 1, w: 0, basis0: true } })), u3 = l3.add(new K(r2, { dir: `row`, align: `end`, justify: `center` }));
    u3.add(new Z(r2, uo, a2 ? 40 : c3 ? 64 : 52)), u3.add(new G(r2, { abs: { r: -4, b: -2 } }, It(r2.fs(`sm`), `#ffffff`, 3), `×${I(t3.count)}`));
    let d3 = l3.add(new K(r2, { dir: `col`, align: `start`, gap: 3, grow: 1, shrink: 1, w: 0, basis0: true }));
    d3.add(new G(r2, {}, { px: a2 ? r2.fs(`md`) : c3 ? X(r2, 19) : r2.fs(`lg`), weight: 800, color: U.navy900 }, t3.title));
    let f3 = Math.max(80, (i2 ? e2.inner() : (e2.inner() - 10) / 2) - (a2 ? 40 : c3 ? 64 : 52) - 96 - 24 - (a2 ? 20 : c3 ? 36 : 28)), h3 = d3.add(new q(r2, {}, { px: a2 ? r2.fs(`xs`) : c3 ? X(r2, 14) : r2.fs(`sm`), weight: 700, color: U.ink700 }, 1.2, 2, t3.desc));
    h3.setWrap(f3);
    let g3 = l3.add(new K(r2, { dir: `col`, align: `center`, gap: 5, shrink: 0 })), _3 = p2(g3, { minW: a2 ? 96 : 132 }, t3.amount, true, `gold`, (t4) => Zo(e2, t4, n3, o3, Go(e2, true) ?? s3()));
    m2(_3, h3, t3.desc, s3);
  };
  if (b2({ count: 100, title: F(`ui.festival.buyPointsTitle`), desc: F(`ui.festival.premiumContents`, { points: 100 }), amount: n2.rules.pointPrice * 100 }, `buyPoints`, { n: 100 }, () => Do(n2) <= 0 ? Ts(n2) : H.wallet.ngoc < n2.rules.pointPrice * 100 ? F(`ui.festival.error.poor`) : void 0), n2.event.kind === `journey` || n2.event.kind === `community`) {
    let e3 = n2.rules.premiumPoints ?? 220, t3 = n2.rules.premiumPrice ?? 200;
    b2({ count: e3, title: F(`ui.festival.buyPaid`), desc: F(`ui.festival.premiumContents`, { points: e3 }), amount: t3 }, `premium`, {}, () => $(n2.key).earned < 100 ? F(`ui.festival.progress`, { n: $(n2.key).earned, max: 100 }) : $(n2.key).premium ? F(`ui.festival.complete`) : Do(n2) < e3 ? Ts(n2) : H.wallet.ngoc < t3 ? F(`ui.festival.error.poor`) : void 0);
  }
}
var Rc = (e2) => e2.haltAll ? F(`ui.festival.pausedSub`) : Uo(e2);
function zc(e2, t2, n2) {
  let r2 = () => {
    mc?.close(), mc = null;
  }, i2 = false;
  e2.bind(() => {
    let a2 = V.view;
    st() ? (i2 || (i2 = true, Pe.sfx(`kd-shake`)), Fa(e2, n2, (e3) => Br(n2, { rot: Math.sin(e3 * Math.PI * 6) * 6 }), mt.moment)) : i2 = false, a2?.request && a2.request !== pc && V.resultEvent === t2.event.id && V.resultAction === `draw` && a2.result && (pc = a2.request, Fa(e2, n2, (e3) => Br(n2, { ty: -Math.sin(e3 * Math.PI) * 18, rot: Math.sin(e3 * Math.PI) * -8 }), mt.moment), r2(), a2.result.draws?.length && (mc = gc(e2, t2, a2.result, (t3) => {
      r2(), Ko(e2, `draw`, { n: t3 });
    }, r2)));
  });
}
var Bc = (e2) => () => [F(`ui.festival.odds`, { rate: e2.event.pool.filter((e3) => e3.featured).reduce((e3, t2) => e3 + t2.weight, 0), pity: e2.event.pity }), ...e2.event.pool.map((t2) => t2.featured ? F(`ui.festival.poolPrize`, { prize: { $: `item`, id: h(e2.event.featured) }, rate: t2.weight }) : F(`ui.festival.poolPoints`, { n: t2.points ?? 0, rate: t2.weight }))], Vc = (e2) => new Set(e2.pending().map((e3) => e3.k === `event` ? `${e3.ev}:${e3.i}:${+!!e3.p}` : ``)), Hc = (e2, t2) => te(R, e2, t2)?.n ?? 0, Uc = (e2) => e2.kind === `topup` || e2.kind === `spend`, Wc = (e2) => !e2.mult && e2.id !== `vanThuThanThu` && (Uc(e2) || e2.kind === `task` && !e2.premium), Gc = (e2, t2) => Uc(e2) ? H.wallet.events[e2.id] ?? 0 : e2.pool ? H.pools[e2.id]?.sum ?? 0 : Hc(e2, t2), Kc = (e2, t2) => e2.pool ? ae(t2, H.pools[e2.id]?.heads ?? 0) : t2, qc = (e2, t2, n2) => {
  let r2 = N(t2, n2), i2 = R.welfare?.ev?.[t2.id], a2 = (t2.tiers ?? []).length, o2 = Vc(e2), s2 = Wc(t2), c2 = s2 ? Gc(t2, n2) : 0, l2 = s2 ? [i2?.got, i2?.r, t2.tiers?.findIndex((e3) => Kc(t2, e3.need) > c2)].join(`:`) : JSON.stringify(i2 ?? null);
  return [t2.id, r2.live ? `live` : n2 < r2.from ? `soon` : `x`, l2, Array.from({ length: a2 }, (e3, n3) => `${+o2.has(`${t2.id}:${n3}:0`)}${+o2.has(`${t2.id}:${n3}:1`)}`).join(``), t2.premium ? `${+(!!it.room && Ze.connection !== `lost`)}` : ``, t2.exchange ? [He(t2.exchange.token), t2.exchange.offers.map((e3, n3) => `${ie(R, t2.id, n3)}${+Mn(t2.exchange.token, e3.cost, e3.give)}`).join(``)].join(`:`) : ``, Ni(t2), t2.count === `evChest` ? bi(t2) : ``].join(`|`);
}, Jc = (e2, t2) => {
  let n2 = N(e2, t2);
  return n2.live ? F(`ui.activity.timeLeft`, { left: ht(n2.to - t2) }) : t2 < n2.from ? F(`ui.activity.timeStarts`, { left: ht(n2.from - t2) }) : F(`ui.activity.closed`);
}, Yc = (e2, t2, n2) => {
  let r2 = n2 ? ce(e2, t2) : null;
  return r2 && t2 > r2.to ? F(`ui.activity.claimLeft`, { left: ht(r2.to + le - t2) }) : Jc(e2, t2);
}, Xc = (e2) => e2.art ?? Ne[e2.kind], Zc = (e2) => e2.pending(), Qc = (e2, t2) => {
  let n2 = N(e2, t2), r2 = e2.tiers ?? [];
  if (t2 < n2.from) return ``;
  let i2 = te(R, e2, t2);
  if (e2.kind === `login`) return F(`ui.activity.evDays`, { n: i2?.n ?? 0, max: r2.length });
  if (e2.mult) return [...e2.mult.tuVi ? [`+${I(Math.round((e2.mult.tuVi - 1) * 100))}% ${F(`ui.money.tuVi`)}`] : [], ...e2.mult.linhThach ? [`×${I(e2.mult.linhThach)} ${F(`ui.money.linhThach`)}`] : [], ...e2.mult.drop ? [`×${I(e2.mult.drop)} ${F(`ui.activity.multDropName`)}`] : []].join(` · `);
  if (r2.length) {
    let t3 = e2.kind === `topup` || e2.kind === `spend` ? H.wallet.events[e2.id] ?? 0 : i2?.n ?? 0, n3 = r2.find((e3) => e3.need > t3)?.need ?? r2.at(-1).need;
    return e2.kind === `topup` || e2.kind === `spend` ? F(`ui.topup.ngoc`, { n: e2.kind === `topup` ? `${I(se(t3))} / ${I(se(n3))}` : `${I(t3)} / ${I(n3)}` }) : e2.id === `vanThuThanThu` ? F(`ui.petGod.ev.round`, { n: t3, max: r2.at(-1).need }) : `${(e2.count ? Re(`ui.pass.ch.${e2.count}`) : void 0) ?? F(`ui.activity.passHave`)} ${I(t3)}/${An(e2, n3)}`;
  }
  return e2.exchange ? F(`ui.activity.evHave`, { n: I(He(e2.exchange.token)), item: B.item(e2.exchange.token) }) : ``;
}, $c = { key: (e2) => {
  if (ts(e2)) return as(e2);
  let t2 = e2.sec(), n2 = On(t2).find((t3) => t3.id === e2.ui.ev);
  return n2 ? `ev§${qc(e2, n2, t2)}§${L.narrow}§${L.short}§${n2.id === `vanThuThanThu` ? _a(e2) : ``}` : `none`;
}, build(e2, t2) {
  if (ts(e2)) {
    ds(e2, t2.add(new K(e2.r, { dir: `col`, align: `stretch`, gap: 8 })));
    return;
  }
  let n2 = e2.r, r2 = e2.sec(), i2 = On(r2).find((t3) => t3.id === e2.ui.ev);
  if (!i2) {
    e2.ui.ev || t2.add(new Qt(n2, {}, { glyph: `paper-lantern`, title: F(`ui.eventHub.empty`) }));
    return;
  }
  let a2 = false;
  rl(e2, t2.add(new Fr(n2, { dir: `col`, align: `stretch`, gap: 10 }, (n3) => a2 ? Math.max(n3, e2.w.bodyMax(t2)) : n3)), i2), a2 = L.short || L.dev === `tablet` && e2.w.scene.scale.width >= e2.w.scene.scale.height;
} }, el = (e2, t2) => !!t2 && On(e2.sec()).some((e3) => e3.id === t2), tl = (e2) => aa(nl(e2), e2.sec());
function nl(e2) {
  let t2 = Zc(e2), n2 = e2.sec(), r2 = Vc(e2), i2 = On(n2).map((i3) => {
    let a3 = N(i3, n2), o2 = i3.kind === `topup` || i3.kind === `spend` ? H.wallet.events[i3.id] ?? 0 : te(R, i3, n2)?.n ?? 0, s2 = i3.tiers ?? [], c2 = s2.findIndex((e3, t3) => r2.has(`${i3.id}:${t3}:0`)), l2 = c2 >= 0 ? c2 : s2.findIndex((e3) => e3.need > o2), u2 = Ln(i3, t2);
    return { id: i3.id, name: B.eventShort(i3.id), art: Xc(i3), monthly: false, ready: u2, live: a3.live, started: o2 > 0, reward: l2 >= 0 ? s2[l2].reward : i3.exchange?.offers[0]?.give, tier: l2, from: a3.from, to: a3.to, time: Yc(i3, n2, u2), progress: Qc(i3, n2), now: () => {
      let t3 = e2.sec();
      return { time: Yc(i3, t3, u2), progress: Qc(i3, t3) };
    }, go: () => {
      e2.ui.ev = i3.id, e2.w.body.toStart();
    } };
  }), a2 = Nn(n2);
  return i2.push({ id: `race`, name: F(`ui.win.race`), art: `art/win-race`, monthly: false, ready: false, live: a2 > 0, utility: true, from: 0, to: 0, time: F(`ui.race.activityCard`, { n: a2 }), progress: ``, go: () => Xe(`race`, true) }), [...ls(e2), ...i2];
}
function rl(e2, t2, n2) {
  let r2 = e2.r, i2 = e2.sec(), a2 = N(n2, i2), o2 = () => e2.inner(), s2 = Ln(n2, Zc(e2));
  t2.lay.gap = n2.exchange ? 4 : 8;
  let c2 = [B.eventDesc(n2.id)], l2 = !n2.mult && n2.id !== `vanThuThanThu` && n2.kind !== `login` && n2.count !== `evChest` && !n2.exchange, u2 = (e3) => {
    let t3 = N(n2, e3);
    return l2 && !t3.live && e3 >= t3.from ? F(`ui.activity.ended`) : Yc(n2, e3, s2);
  }, d2 = Jr(r2, t2, { id: n2.id, w: o2(), floor: () => 0, head: { ...il(n2), art: P(Kr(n2, L.short)), time: u2(i2), rules: c2, pass: !!n2.premium, help: Zr(n2, i2, c2) } }), f2 = d2.body;
  e2.bind(() => {
    f2.timeTx && (f2.timeTx.text = u2(e2.sec()));
  });
  let p2 = te(R, n2, i2);
  if (n2.mult) {
    ta(e2, d2.body, n2, a2.live, u2(i2));
    return;
  }
  if (n2.id === `vanThuThanThu`) {
    ya(e2, d2.body, n2, a2.live);
    return;
  }
  n2.count === `evChest` ? Si(e2, d2.body, n2, a2.live, o2()) : n2.exchange || zi(e2, d2.body, n2, a2.live, o2), ol(e2, d2.body, n2, a2.live, p2, o2);
}
var il = (e2) => {
  let t2 = B.eventShort(e2.id), n2 = B.event(e2.id), r2 = n2.lastIndexOf(` — `);
  if (r2 >= 0) return { title: n2.slice(r2 + 3), occasion: n2.slice(0, r2) };
  let i2 = n2.split(/\s+[·–]\s+/);
  return i2.length > 1 && i2.includes(t2) ? { title: t2, occasion: i2.filter((e3) => e3 !== t2).join(` · `) } : { title: n2, occasion: `` };
}, al = /* @__PURE__ */ new Map();
function ol(e2, t2, n2, r2, i2, a2) {
  let o2 = (e3, t3 = false) => ({ k: `event`, ev: n2.id, i: e3, ...t3 ? { p: 1 } : {} }), s2 = e2.sec(), c2 = ce(n2, s2), l2 = () => ce(n2, e2.sec())?.from === c2?.from, u2 = (t3) => l2() && e2.can(o2(t3)), d2 = (t3) => l2() && !!hr(te(R, n2, e2.sec())?.got, t3), f2 = (t3) => {
    u2(t3) && e2.eventAction.run(() => mr(o2(t3)), { key: `${n2.id}:${t3}:0`, until: () => !u2(t3) });
  }, p2 = (t3) => e2.eventAction.on && !e2.eventAction.at(`${n2.id}:${t3}:0`), m2 = (t3) => e2.eventAction.at(`${n2.id}:${t3}:0`), h2 = N(n2, s2).from, g2 = () => Gc(n2, e2.sec()), _2 = { opens: h2, have: g2, received: d2, live: r2, ready: u2, claim: f2, blocked: p2, busy: m2, soon: !r2 && s2 < h2 && !c2, ...c2 && s2 > c2.to ? { claimTo: c2.to + le } : {}, claimAll: () => ni(e2, () => l2() ? (n2.tiers ?? []).map((e3, t3) => o2(t3)) : []), allBusy: () => e2.eventAction.at(`all:${n2.id}`) };
  if (n2.kind === `login`) oi(e2, t2, n2, r2, i2, a2);
  else if (n2.kind === `task` && n2.pool) {
    let i3 = () => Math.floor(Hc(n2, e2.sec())), a3 = n2.pool.min, o3 = () => H.pools[n2.id]?.heads ?? 0;
    Date.now() - (al.get(n2.id) ?? 0) > 6e4 && (al.set(n2.id, Date.now()), ut(`eventPool`, { ev: n2.id }));
    let s3 = () => a3 > i3() ? `${I(i3())} / ${I(a3)}` : I(i3()), c3 = r2 ? { label: F(`ui.wheel.goActivity`), icon: `checklist`, onclick: () => {
      Ze.activityTab = `daily`, Xe(`activity`, true);
    } } : void 0;
    $i(e2, t2, { ..._2, go: c3, value: I, head: () => F(`ui.activity.poolHave`, { n: I(g2()), heads: I(o3()), mine: s3() }), toward: (e3) => F(`ui.activity.poolToward`, { n: I(g2()), need: I(e3), heads: I(o3()), mine: s3() }), left: I, gate: () => i3() < a3 ? F(`ui.goal.more`, { n: F(`ui.activity.poolMine`, { n: I(a3 - i3()) }) }) : void 0, tiers: (n2.tiers ?? []).map((e3) => ({ get need() {
      return Kc(n2, e3.need);
    }, get short() {
      return I(this.need);
    }, reward: e3.reward, hero: !!e3.hero })) }, n2.id);
  } else if (n2.kind === `task`) {
    let a3 = n2.tiers ?? [];
    if (n2.premium) Wi(e2, t2, n2, r2, i2);
    else {
      let i3 = n2.count ? Re(`ui.pass.ch.${n2.count}`) : void 0, o3 = n2.count === `kill` ? zn : n2.count ? Fn[n2.count] : void 0, s3 = li(n2.count);
      s3 && ui(e2, t2, s3, () => {
        let e3 = N(n2, z());
        return e3.live && e3.from === h2;
      });
      let c3 = !s3 && r2 && o3 ? { label: F(o3 === zn ? `ui.activity.toField` : `ui.bosses.go`), icon: et(n2) ?? `crossed-swords`, onclick: () => {
        if (n2.count === `tide` && (tt.msg ?? O(e2.sec())).phase !== `live`) {
          Kn();
          return;
        }
        o3();
      } } : void 0, l3 = () => {
        let t3 = r2 ? ne(n2, e2.sec()) : 1 / 0;
        return t3 >= (a3.at(-1)?.need ?? 1 / 0) ? `` : g2() >= t3 ? F(`ui.activity.taskTodayFull`) : F(`ui.activity.taskToday`, { cap: I(t3) });
      };
      $i(e2, t2, { ..._2, go: c3, detail: l3, head: () => i3 ? `${i3} ${I(Math.floor(g2()))}` : F(`ui.activity.taskHave`, { n: I(Math.floor(g2())) }), value: I, left: (e3) => An(n2, e3), tiers: a3.map((e3) => ({ need: e3.need, short: I(e3.need), reward: e3.reward, hero: !!e3.hero })) }, n2.id);
    }
  } else if (n2.kind === `topup` || n2.kind === `spend`) {
    let i3 = n2.kind === `topup`, a3 = (e3) => i3 ? nt(e3) : F(`ui.topup.ngoc`, { n: I(e3) }), o3 = r2 ? i3 ? { label: F(`ui.topup.dailyGo`), icon: `cut-diamond`, onclick: () => Xe(`topup`, true) } : { label: F(`ui.topup.spendGo`), icon: `treasure-pavilion`, onclick: () => Xe(`treasure`, true) } : void 0;
    $i(e2, t2, { ..._2, go: o3, head: () => F(`ui.topup.eventHave`, { have: a3(g2()) }), value: a3, left: a3, toward: (e3) => F(`ui.topup.eventHave`, { have: F(`ui.topup.ngoc`, { n: `${I(i3 ? se(g2()) : g2())} / ${I(i3 ? se(e3) : e3)}` }) }), tiers: (n2.tiers ?? []).map((e3) => ({ need: e3.need, short: I(i3 ? se(e3.need) : e3.need), reward: e3.reward, hero: !!e3.hero })) }, n2.id);
  } else n2.exchange && Vi(e2, t2, n2, r2, a2);
}
var sl = { id: `events`, title: () => F(`ui.win.events`), icon: `paper-lantern`, width: 1060, shrinkTabs: true, fillDesk: true, get tall() {
  return L.dev === `tablet` && Be.w >= Be.max;
}, get maxHeight() {
  return L.dev === `tablet` && Be.w >= Be.max ? 760 : void 0;
}, make: ll }, cl = class extends K {
  hOf = null;
  measure() {
    this.hOf && (this.lay.h = this.hOf()), super.measure();
  }
};
function ll(t2) {
  let n2 = t2.root, r2 = Dr(`events`), { c: i2, own: a2 } = Or(t2, r2, `events`), o2 = (e2) => t2.crash(e2), s2 = Cr() || L.dev === `tablet` && Be.w < Be.max, c2 = (e2) => Q(n2, e2), l2 = c2(12), u2 = L.dev === `phone` && !L.short;
  t2.body.content.lay.pad = L.short ? Cn() : u2 ? [c2(6), c2(5), 0, c2(5)] : [c2(15), c2(14), c2(14), c2(14)], i2.inner = () => s2 ? t2.inner() : t2.inner() - la(n2) - l2, t2.onBack(() => is(i2)), t2.watch(() => {
    let n3 = V.focus;
    n3 && e(() => {
      n3 !== `hub` && (r2.ev = n3), V.focus = ``, t2.body.toStart();
    });
  }), t2.onOpen(ft), t2.onDispose(Nt(1e4, () => {
    Ze.windows.events && !st() && ft();
  })), t2.watch(() => {
    i2.eventFoot.shown = r2.ev === `vanThuThanThu` && L.short;
  });
  let d2 = t2.body.content.add(new K(n2, s2 ? { dir: `col`, align: `stretch`, gap: u2 ? c2(6) : 0 } : { dir: `row`, align: `start`, gap: l2 })), f2 = d2.add(new cl(n2, { dir: `col`, align: `stretch`, shrink: 0, ...s2 ? { pad: [u2 ? c2(6) : 0, 0, u2 ? 0 : 6, 0] } : { w: la(n2) } }));
  s2 || (f2.hOf = () => (y2.measure(), Math.max(Q(n2, 240), Math.min(t2.bodyMax() - Xr(r2.ev), y2.mh)))), t2.body.hold(f2);
  let p2 = [], m2 = null, h2 = /* @__PURE__ */ new Set(), g2 = /* @__PURE__ */ new Map(), _2 = (e2) => {
    let t3 = p2.find((t4) => t4.id === e2);
    t3?.go(), t3?.utility && m2 && (m2.value = r2.ev, m2.refresh());
  };
  en(f2, () => `${Le.locale}#${oa(p2 = tl(i2), i2.sec())}`, () => {
    g2.clear(), m2 = f2.add(new fr(n2, s2 ? {} : { grow: 1 }, { items: p2.map((e2) => [e2.id, e2.name, ai(e2.id)]), value: r2.ev, wrap: !s2, row: s2, strip: s2, fill: !s2, dot: (e2) => h2.has(e2) }, _2));
  }, o2);
  let v2 = ``;
  yn(f2, () => {
    let t3 = i2.sec(), n3 = tl(i2), a3 = r2.ev;
    if (!ts(i2) && !el(i2, a3)) {
      let t4 = n3.find((e2) => !e2.utility);
      t4 && e(() => t4.go());
      return;
    }
    let o3 = `${a3}|${n3.map((e2) => +e2.ready).join(``)}`;
    e(() => {
      for (let e2 of n3) {
        let n4 = sa(e2, t3);
        n4 && g2.get(e2.id) !== n4 && (g2.set(e2.id, n4), m2?.status(e2.id, n4, Dt.warn));
      }
      if (o3 !== v2) {
        v2 = o3, h2.clear();
        for (let e2 of n3) e2.ready && h2.add(e2.id);
        m2 && (m2.value = a3, m2.refresh());
      }
    });
  }, o2);
  let y2 = d2.add(new K(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, ...s2 ? {} : { w: 0 } }));
  sn(y2, () => `ev:${r2.ev}`, (e2) => {
    let r3 = false;
    en(e2, () => `${Le.locale}#${$c.key(i2)}`, () => {
      let o3 = t2.body.pos, s3 = e2.add(new K(n2, { dir: `col`, align: `stretch`, grow: 1 }));
      a2(s3, () => $c.build(i2, s3)), r3 && t2.body.restore(o3), r3 = true;
    }, o2);
  }, { sc: t2.body, fail: o2 });
}
export { sl as win };
