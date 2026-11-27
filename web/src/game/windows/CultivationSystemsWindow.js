// Thiên Kiếp Lục — src/game/windows/CultivationSystemsWindow.js
import { artsPages as localArtsPages } from "../plugins/nov22Ui.js";
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { $t as n, A as r, Bt as i, E as a, F as o, G as s, Gt as c, I as l, K as u, L as d, O as f, P as p, Pt as m, Rt as h, T as g, U as _, V as v, Vt as y, Wt as b, _ as x, a as S, c as C, d as w, f as T, fn as E, gn as D, h as O, i as k, in as ee, j as A, ln as j, m as M, mn as N, o as P, p as te, rn as ne, s as re, t as ie, tn as ae, u as oe, un as se, v as ce, w as le, wt as ue, y as de, z as fe } from "../data/nguyenThan.js";
import { $u as pe, Af as me, Bd as he, Bf as ge, Bu as _e, Df as ve, Fd as ye, Gs as be, Hd as xe, Hu as Se, Ia as Ce, Id as we, If as Te, Kd as Ee, Ld as De, Lf as Oe, Ma as ke, Md as Ae, Mt as je, Na as Me, Nf as Ne, Od as Pe, Of as Fe, Ot as Ie, Pf as Le, Qd as Re, Qs as ze, Sd as Be, Sf as Ve, Sn as He, Tf as Ue, Th as We, Ud as Ge, Vf as Ke, Vu as qe, Wd as Je, Ws as Ye, Xu as Xe, Yd as Ze, Yt as Qe, Yu as $e, Zd as et, _d as tt, _n as nt, an as rt, ca as it, dd as at, ed as ot, ef as st, fd as ct, fm as lt, gd as ut, hd as dt, jd as ft, kd as pt, kf as mt, la as ht, ld as gt, lg as _t, lo as vt, oa as yt, qd as bt, qu as xt, sa as St, td as Ct, ud as wt, wh as Tt, xd as Et, xf as Dt, zf as Ot, zt as kt } from "../data/maps.js";
import { Ai as At, Ci as jt, Di as Mt, Gi as Nt, Ii as Pt, Ji as Ft, Jr as It, Ki as Lt, Li as Rt, Qi as zt, Qr as Bt, Ri as Vt, Ti as Ht, Ui as Ut, Vi as Wt, Wi as Gt, Xi as Kt, Xr as qt, Yi as Jt, Yr as Yt, Zr as Xt, _i as Zt, ci as Qt, di as $t, gi as en, ii as tn, ki as nn, li as rn, qi as an, ri as on, si as sn, ta as cn, yi as ln, zi as un } from "../data/tongVan.js";
import { $a as dn, $r as fn, Ao as pn, Ca as mn, Cn as hn, Co as gn, Da as _n, Do as vn, Ea as yn, Eo as bn, Fo as xn, Ha as Sn, Hl as Cn, Ho as wn, Ia as Tn, Io as En, Ka as Dn, La as On, Lo as kn, Ma as An, Mo as jn, Na as Mn, Oa as Nn, Qa as Pn, Ra as Fn, Ro as In, Sa as Ln, Si as Rn, Ta as zn, To as Bn, Ua as Vn, Va as Hn, Vo as Un, Wa as Wn, Xa as Gn, Ya as Kn, Za as qn, _o as Jn, aa as Yn, ao as Xn, ba as Zn, co as Qn, do as $n, fa as er, ga as tr, go as nr, ic as rr, jo as ir, ko as ar, lo as or, ma as sr, mo as cr, oa as lr, qa as ur, sa as dr, so as fr, to as pr, ua as mr, uo as hr, va as gr, wo as _r, xo as vr, yo as yr } from "../data/tinhVuc.js";
import { Aa as br, Ai as xr, Ei as Sr, Fa as Cr, Fi as wr, Ia as Tr, Ii as Er, Ir as Dr, La as Or, Li as kr, Oa as Ar, Oi as jr, Pi as Mr, Pr as Nr, Ra as Pr, Sa as Fr, Si as Ir, Ti as Lr, ai as Rr, bi as zr, di as Br, ei as Vr, ja as Hr, ka as Ur, ki as Wr, ni as Gr, pi as Kr, ri as qr, ti as Jr, vi as Yr, wa as Xr, xi as Zr, xr as Qr, yr as $r, zi as ei } from "../data/activityDrops.js";
import { Bn as ti, Dn as ni, En as ri, Gn as ii, In as ai, Kn as oi, Ln as si, On as ci, Rn as li, Sn as ui, Tn as di, Un as fi, Vn as pi, bn as mi, f as hi, fn as gi, jn as _i, w as vi, xn as yi, yn as bi } from "../data/liveops.js";
import { H as xi, m as Si } from "../data/thiDau.js";
import { v as Ci } from "../network/track.js";
import { m as wi, n as Ti, o as Ei, u as Di } from "../data/artIndex.js";
import { S as Oi, _ as F, d as I, f as ki, i as Ai, l as ji, r as Mi, s as Ni, v as L, y as Pi } from "../core/i18nTranslator.js";
import { c as Fi, i as Ii, r as R, u as Li } from "../core/gameSessionStore.js";
import { a as Ri, i as zi } from "../core/phaserSceneBridge.js";
import { d as Bi, u as Vi } from "../core/responsiveUiScaler.js";
import { m as Hi } from "../engine/tex.js";
import { a as Ui } from "../screens/LoginAndServerGateScreen.js";
import { i as Wi, y as Gi } from "../hud/social.js";
import { c as Ki, d as qi, f as Ji, u as Yi } from "../core/windowManagerStore.js";
import { at as Xi, st as Zi } from "../hud/BossDamageRankingHud.js";
import { n as Qi, t as z } from "../data/vietnameseDisplayNames.js";
import { a as $i, d as ea, n as ta } from "../data/shared.js";
import { a as na } from "../core/indexClient.js";
import { $n as ra, $t as ia, Ja as aa, aa as oa, bn as sa, co as ca, ct as la, do as ua, fo as da, ho as fa, ia as pa, lo as ma, o as B, ot as ha, po as ga, pt as _a, qa as va, qo as ya, sa as ba, st as xa, uo as Sa, yo as Ca } from "../network/net.js";
import { n as wa, t as Ta } from "../engine/motion.js";
import { d as Ea, f as Da, h as Oa } from "../hud/PartyAndTargetFramesHud.js";
import { C as ka, _ as Aa, a as ja, f as Ma, l as Na, p as Pa, v as V, w as Fa, y as Ia } from "../ui/copy.js";
import { S as La } from "../core/assets.js";
import { t as Ra } from "../engine/phaser.js";
import { $ as za, J as Ba, K as Va, P as Ha, Q as H, R as Ua, U as Wa, W as Ga, X as Ka, c as qa, ct as Ja, ft as Ya, i as U, n as Xa, ot as Za, q as Qa, r as W, rt as $a, s as eo, tt as G, ut as to, z as no } from "../ui/canvasFlexLayoutNode.js";
import { r as K, t as ro } from "../ui/parts.js";
import { D as io, I as ao, v as oo } from "../ui/layout.js";
import { F as so, I as co, M as q, N as lo, P as uo, S as fo, _ as po, c as mo, s as ho } from "../ui/pop.js";
import { a as go } from "../ui/scroll.js";
import { t as _o } from "../ui/portrait.js";
import { M as vo, O as yo, P as bo, T as xo, _ as So, c as Co, f as wo, g as To, i as Eo, j as Do, t as J } from "../ui/canvasButtonsAndInputs.js";
import { A as Oo, B as ko, Bt as Ao, F as jo, H as Mo, Ht as No, J as Po, Jt as Fo, Rt as Io, U as Lo, X as Ro, Z as zo, _t as Bo, at as Vo, it as Ho, jt as Uo, k as Wo, kt as Go, o as Ko, q as qo, qt as Jo, rt as Yo, vt as Xo, wt as Zo, x as Qo, y as $o, yt as es, zt as ts } from "../ui/window.js";
import { At as ns, Dt as rs, J as is, Ot as as, ai as os, ci as ss, di as cs, hi as ls, i as us, ii as ds, li as fs, oi as ps, pi as ms, si as hs, t as gs, ti as _s } from "../data/itemsAndEquipmentCatalog.js";
import { r as vs } from "../core/art.js";
import { u as ys } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as bs, i as xs, r as Ss, t as Cs } from "../ui/pct.js";
import { a as ws, i as Ts, t as Es } from "../data/money.js";
import { a as Ds, t as Os } from "../data/reward.js";
import { n as ks, r as As } from "../ui/actionGuide.js";
import { $ as js, A as Ms, B as Ns, D as Ps, E as Y, F as Fs, G as Is, H as Ls, K as Rs, L as zs, M as Bs, N as Vs, O as Hs, P as Us, Q as Ws, R as Gs, T as Ks, U as qs, V as Js, W as Ys, X as Xs, Y as Zs, Z as Qs, _ as $s, a as ec, at as tc, b as nc, c as rc, ct as ic, d as ac, et as oc, f as sc, g as cc, h as lc, i as uc, it as dc, j as fc, k as pc, l as mc, lt as hc, n as gc, nt as _c, o as vc, ot as yc, p as bc, q as xc, r as Sc, rt as Cc, s as wc, st as Tc, t as Ec, u as Dc, ut as Oc, v as kc, w as Ac, x as jc, z as Mc } from "../data/cultivationFormulasCatalog.js";
import { n as Nc } from "../ui/plate.js";
import { c as Pc } from "../engine/char.js";
import { a as Fc, b as Ic, g as Lc, n as Rc, p as zc, u as Bc, x as Vc } from "../data/companion.js";
import { r as Hc } from "../core/nav.js";
import { t as Uc } from "../ui/card.js";
import { t as Wc } from "../ui/chipPick.js";
import { c as Gc, s as Kc } from "../ui/asks.js";
import { m as qc, p as Jc, v as Yc } from "../ui/parts.v3.js";
import { t as Xc } from "../core/reveal.js";
import { a as Zc, c as Qc, i as $c, l as el, n as tl, o as nl, r as rl, s as il, t as al } from "../ui/haloStage.js";
import { $ as ol, A as sl, B as cl, C as ll, D as ul, E as dl, F as fl, G as pl, H as X, I as ml, J as hl, K as gl, L as _l, M as vl, N as yl, O as Z, P as bl, Q as xl, R as Sl, S as Cl, T as wl, U as Tl, V as El, W as Dl, X as Ol, Y as kl, Z as Al, _ as jl, a as Ml, b as Nl, c as Pl, d as Fl, et as Il, f as Ll, g as Rl, h as zl, i as Bl, j as Vl, k as Q, l as Hl, m as Ul, n as Wl, o as Gl, p as Kl, q as ql, r as Jl, s as Yl, t as Xl, tt as Zl, u as Ql, v as $l, w as eu, x as tu, y as nu, z as ru } from "../core/common.v2.js";
var iu = e(Ra(), 1);
function au(e3, t2) {
  return e3.set({ size: `lg` }), e3.lay.minW = L.narrow ? 116 : 180, L.short && t2 && e3.label.style({ px: t2.fs(`xl`), weight: 800 }), e3;
}
function ou(e3) {
  return e3.set({ variant: `line`, ...L.narrow && !L.short && { size: `lg` } }), e3;
}
function su() {
  return RegExp(`^${((e3) => e3.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`))(F(`ui.kit.lackN`, { n: ``, item: `` })).replace(``, `.+?`).replace(``, `.+`)}$`, `u`);
}
var cu = class e2 {
  r;
  stops = [];
  fns = [];
  live = [];
  kids = [];
  footSig = null;
  dead = false;
  asleep = false;
  big = 0;
  bigW = 0;
  bodyScroll = false;
  onFull = () => {
  };
  onArea = () => ({ x: 0, y: 0, w: this.host.w, h: this.host.h, navB: 0 });
  full(e3) {
    this.dead || this.onFull(e3);
  }
  area() {
    return this.onArea();
  }
  w;
  host;
  foot;
  nap;
  constructor(e3, t2, n2, r2 = null) {
    this.w = e3, this.host = t2, this.foot = n2, this.r = e3.root, this.nap = new Xo(e3.scene, r2);
  }
  build(e3) {
    this.nap.run(e3);
  }
  watch(e3) {
    if (this.dead) return;
    let n2 = () => {
      if (!this.dead) try {
        Oi.catalog, this.nap.run(e3);
      } catch (e4) {
        t(() => this.w.crash(e4));
      }
    };
    this.fns.push(n2), this.asleep || this.live.push(ao(n2));
  }
  onDispose(e3) {
    this.stops.push(e3);
  }
  fork() {
    let t2 = new e2(this.w, this.host, this.foot, this.nap);
    return t2.onFull = this.onFull, t2.onArea = this.onArea, this.kids = this.kids.filter((e3) => !e3.dead), this.kids.push(t2), this.onDispose(() => t2.dispose()), t2;
  }
  sleep() {
    this.dead || this.asleep || (this.asleep = true, this.live.forEach((e3) => e3()), this.live = [], this.kids.forEach((e3) => e3.sleep()), this.nap.sleep());
  }
  wake() {
    if (!this.dead && this.asleep) {
      this.asleep = false;
      for (let e3 of this.fns) this.live.push(ao(e3));
      this.kids.forEach((e3) => e3.wake()), this.nap.wake();
    }
  }
  setFoot(e3, t2) {
    if (this.asleep) {
      this.footSig = null;
      return;
    }
    let n2 = t2 ? `${Oi.locale}|${e3}` : ``;
    if (n2 !== this.footSig) {
      if (this.footSig = n2, this.foot.clear(), t2) {
        let e4 = this.big > 0 && X();
        Ll.on = e4;
        try {
          t2(this.foot, this.r);
        } finally {
          Ll.on = false;
        }
        let n3 = su(), r2 = (t3) => {
          gl.has(t3) || (t3 instanceof J && [`primary`, `success`, `green`].includes(t3.variant) ? au(t3.set({ variant: `gold`, offLive: n3.test(t3.label.text) }), this.r) : t3 instanceof J && (t3.variant === `soft` || t3.variant === `cream`) && t3.label.shown && ou(t3), e4 && t3 instanceof J && t3.label.shown && this.bigW && (t3.lay.minW = Ho(this.bigW, this.r)), t3 instanceof Ao || t3.kids.forEach(r2));
        };
        if (r2(this.foot), L.narrow && !L.short) {
          let t3 = (n4) => {
            let r3 = n4.kids;
            for (let t4 = r3.length - 1; t4 > 0; t4--) if (_l.has(r3[t4]) && _l.has(r3[t4 - 1])) {
              let i2 = n4.add(new U(this.r, { w: 1.5, h: e4 ? Ho(36, this.r) : 34 }, `tl-cost-div`, { r: 1, fill: H.sky300 }));
              r3.splice(r3.indexOf(i2), 1), r3.splice(t4, 0, i2);
            }
            n4 instanceof Ao || r3.forEach(t3);
          };
          t3(this.foot);
        }
      }
      this.foot.shown = this.foot.kids.length > 0, this.w.syncFoot();
    }
  }
  pending() {
    let e3 = new Oa();
    return this.onDispose(() => e3.done()), e3;
  }
  dispose() {
    this.dead || (this.dead = true, this.live.forEach((e3) => e3()), this.live = [], this.fns = [], this.stops.forEach((e3) => e3()), this.stops = [], this.nap.drop(), this.asleep || (this.foot.clear(), this.foot.shown = false), this.host.clear(), this.host.lay.gap = 0, this.w.syncFoot());
  }
}, lu = (e3, t2, n2) => {
  let r2 = ds(e3), i2 = r2?.free;
  return { name: { $: `item`, id: e3 }, icon: ze[e3]?.icon ?? `question-mark`, src: r2?.sources ?? [], ...i2 ? { take: i2 } : {}, ways: i2 ? () => _s(r2?.gift) : (r3, i3) => t2 ? t2(i3) : hl(r3, i3, { item: e3, have: Fi(e3), need: n2 }) };
}, uu = (e3) => e3.take ? F(`ui.r3lc.take`, { n: e3.take, item: e3.name }) : F(`ui.lack.find`, { item: e3.name }), du = (e3, t2) => lu(e3, t2), fu = (e3, t2) => ({ name: F(`ui.money.linhThach`), icon: Es.linhThach, ways: (n2, r2) => hl(n2, r2, { cur: `linhThach`, have: e3, need: t2 }), src: [F(`ui.why.ltHunt`), F(`ui.why.ltDaily`), F(`ui.why.ltSell`)] }), pu = (e3) => {
  let t2 = e3.find((e4) => e4.have < e4.need);
  return t2 ? t2.cur ? fu(t2.have, t2.need) : lu(t2.item, void 0, t2.need) : null;
}, mu = { h: [60, 45], minW: [354, 291], px: [30, 17], ic: [36, 27], src: [19.5, 12.3], gap: [12, 6], pad: [16, 16] };
function hu(e3, t2, n2, r2, i2) {
  let a2 = i2.phone ?? L.narrow ? 1 : 0, o2 = (e4) => i2.len(t2, e4[a2]), s2 = (e4) => i2.lit(t2, e4[a2]), c2 = e3.add(new W(t2, { dir: `col`, align: `stretch`, gap: o2(mu.gap) })), l2 = c2.add(new W(t2, { dir: `row`, justify: `center` })).add(new J(t2, {}, { variant: `gold`, size: `lg`, icon: r2.icon, text: uu(r2), offLive: true, dims: { h: o2(i2.h ?? mu.h), minW: o2(i2.minW ?? mu.minW), pad: [0, o2(mu.pad)], gap: o2([10, 10]) }, px: s2(i2.px ?? mu.px) }, () => r2.ways(n2, l2)));
  if (l2.icon.lay.w = l2.icon.lay.h = o2(i2.ic ?? mu.ic), r2.src.length) {
    let e4 = s2(i2.src ?? mu.src), n3 = { px: e4, weight: 600, color: G.sub }, a3 = o2(i2.minW ?? mu.minW) + o2(mu.pad) * 2, l3 = r2.src.map((e5) => Jo(e5).split(` · `)[0]), u2 = new q(t2, {}, n3, 1.25, 0, l3.slice(0, 2).join(` · `));
    l3.length > 1 && u2.boxW / u2.k > a3 && (u2.text = l3[0]), lo(u2, e4, a3, 0.8), c2.add(new W(t2, { dir: `row`, justify: `center` })).add(u2);
  }
  return l2;
}
function gu(e3, t2, n2, r2) {
  let i2 = new J(e3, {}, { size: r2, variant: `gold`, icon: n2.icon, text: uu(n2) }, () => n2.ways(t2, i2));
  return i2;
}
var _u = () => !L.short, vu = { d: { slot: [[50.9, 44.6, 0.34], [17.5, 48, 0.24], [84.5, 48, 0.24]], name: 75, sub: 80.4, rail: [6.6, 94, 86.1] }, m: { slot: [[50.2, 50, 0.186], [25.5, 51.5, 0.137], [74.5, 52.6, 0.137]], name: 83, sub: 91.5, rail: null } }, yu = { d: { box: { w: 474, head: 47, fs: 27, xr: 23, xd: 37.5, rim: 6, pad: [12, 14, 14, 14], gap: 4 }, elIc: 22, elFs: 16.5, plate: [65, 58], roleIc: 27, roleFs: 13.5, gapX: 12, rowH: 78, medal: 60, rk: 15, keH: 19, detMedal: 75, detName: 22.5, detSub: 16.5, btnH: 34.5, btnFs: 16.5, btnIc: 19.5, iconW: 45 }, m: { box: { w: 346, head: 31, fs: 18, xr: 22, xd: 25, rim: 2.5, pad: [8, 8, 10, 8], gap: 3 }, elIc: 14.4, elFs: 10.8, plate: [54, 41.5], roleIc: 18, roleFs: 10.8, gapX: 6, rowH: 51, medal: 36, rk: 10.8, keH: 9, detMedal: 47, detName: 14.4, detSub: 10.8, btnH: 26, btnFs: 11.5, btnIc: 14.4, iconW: 32 } }, bu = { d: { box: { w: 435, head: 41, fs: 24, xr: 23, xd: 33, rim: 6, pad: [18, 20, 18, 20], gap: 14 }, medal: 90, name: 27, sub: 21, badge: 48, tt: 22.5, td: 18, check: 20 }, m: { box: { w: 324, head: 27, fs: 15, xr: 20.6, xd: 23, rim: 2.5, pad: [12, 12, 12, 12], gap: 10 }, medal: 54, name: 16.6, sub: 13, badge: 36, tt: 14.4, td: 11.5, check: 14 } }, xu = (e3, t2) => {
  let n2 = zt(e3, t2);
  return n2 && [z.quyetDesc(e3, t2), ...(n2.procs ?? []).flatMap((e4) => e4.effect && lt[e4.effect.id] ? [ja(e4.effect.id, e4.effect.durationMs ?? 0)] : [])].join(`
`);
}, Su = (e3, t2, n2) => e3.split(/([+\-−]?\d+(?:[.,]\d+)?%?)/).filter(Boolean).map((e4) => /\d/.test(e4) ? [e4, { fs: `sm`, w: 800, c: n2 }] : [e4, { fs: `sm`, c: t2 }]), Cu = (e3, t2, n2) => {
  let r2 = new U(e3, { w: 26, h: 26, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `cp-q${n2}`, { r: $a.pill, fill: n2 ? H.gold200 : H.sky200 });
  return r2.add(Y(e3, [`I`, `II`, `III`][t2 - 1], { fs: `xs`, w: 900, c: n2 ? H.gold900 : G.sub })), r2;
}, wu = (e3, t2, n2) => {
  let r2 = new W(e3, { dir: `col`, align: `stretch`, pad: n2 ? [0, 0, 0, 0] : [2, 6, 0, 6] }), i2 = n2?.f ?? e3.fs(`xs`);
  return r2.add(new fo(e3, { h: n2 ? n2.th + 2.1 * n2.d + 2 : 30 }, (e4, r3, a2) => {
    let o2 = (n2 ? n2.th / 2 + 1 : 8) * r3, s2 = (n2?.th ?? 9) * r3, c2 = (n2 ? n2.d : 4) * r3, l2 = a2 - (n2 ? n2.d : 10) * r3, u2 = (n2 ? Math.max(1.5, n2.th * 0.18) : 2) * r3, d2 = (l2 - c2 - u2 * 11) / 12;
    for (let n3 = 1; n3 <= 12; n3++) {
      let i3 = c2 + (n3 - 1) * (d2 + u2), a3 = t2 >= n3, l3 = e4.createLinearGradient(0, o2 - s2 / 2, 0, o2 + s2 / 2);
      a3 ? (l3.addColorStop(0, `#fff1a8`), l3.addColorStop(1, `#e8a91f`)) : (l3.addColorStop(0, `#f4f7fc`), l3.addColorStop(1, H.sky200)), e4.beginPath(), e4.roundRect(i3, o2 - s2 / 2, d2, s2, s2 / 3), e4.fillStyle = l3, e4.fill(), e4.lineWidth = 1 * r3, e4.strokeStyle = a3 ? `#b07a12` : H.sky300, e4.stroke();
    }
    for (let l3 of Ut) {
      let f2 = (n2?.d ?? 9) * r3, p2 = c2 + (l3 - 1) * (d2 + u2) + d2 / 2, m2 = Math.min(p2, a2 - f2 - 2 * r3), h2 = o2 + s2 / 2 + (n2 ? f2 * 1.05 : 7 * r3), g2 = t2 >= l3;
      e4.beginPath(), e4.moveTo(m2, h2 - f2), e4.lineTo(m2 + f2, h2), e4.lineTo(m2, h2 + f2), e4.lineTo(m2 - f2, h2), e4.closePath(), e4.fillStyle = g2 ? `#f4c13c` : `#fffbe6`, e4.fill(), e4.lineWidth = 1.5 * r3, e4.strokeStyle = `#8a5a00`, e4.stroke(), e4.fillStyle = H.ink900, e4.font = `900 ${i2 * 0.85}px "M PLUS Rounded 1c", sans-serif`, e4.textAlign = `center`, e4.textBaseline = `middle`, e4.fillText(String(l3), m2, h2 + 0.5 * r3);
    }
  })), r2;
}, Tu = (e3, t2) => {
  let n2 = ((t2 > 0 && xu(e3, t2) || ``).split(`
`)[0] ?? ``).split(/[.;]\s+/).map((e4) => e4.replace(/[.;]\s*$/, ``).trim()).filter(Boolean);
  return (t2 === 1 ? (n2[0] ?? ``).split(/\s*\(/)[0] : n2.at(-1)) ?? ``;
}, Eu = (e3, t2, n2, r2) => {
  let i2 = new U(e3, { dir: `row`, align: `center`, gap: 8, pad: [3, 8] }, r2 ? `cp-q-on` : `cp-q`, r2 ? { r: $a.lg, fill: H.gold100 } : null), a2 = i2.add(Cu(e3, n2, r2));
  if (L.narrow) {
    let a3 = ((e4) => (e4 > 0 && xu(t2, e4) || ``).split(`
`)[0] ?? ``)(n2).split(/[.;]\s+/).map((e4) => e4.replace(/[.;]\s*$/, ``).trim()).filter(Boolean), o3 = (n2 === 1 ? (a3[0] ?? ``).split(/\s*\(/)[0] : a3.at(-1) ?? ``) ?? ``;
    return i2.add(Y(e3, F(`ui.cp.tier${n2}`, { n: Ut[n2 - 1] ?? 0 }), { fs: `sm`, w: 700, c: r2 ? G.title : G.body, lay: { shrink: 0, minW: 96 } })), i2.add(new U(e3, { w: 1.5, h: 18, shrink: 0 }, `cp-q-sep`, { r: 0, fill: H.sky300 })), i2.add(nc(e3, o3 ? Su(o3, r2 ? G.body : G.off, r2 ? G.up : G.off) : [], { grow: 1, shrink: 1 })), i2;
  }
  let o2 = ((e4) => (e4 > 0 && xu(t2, e4) || ``).split(`
`)[0] ?? ``)(n2).split(/[.;]\s+/).map((e4) => e4.replace(/[.;]\s*$/, ``).trim()).filter(Boolean), s2 = (n2 === 1 ? (o2[0] ?? ``).split(/\s*\(/)[0] : o2.at(-1) ?? ``) ?? ``;
  return i2.add(nc(e3, [[F(`ui.cp.tier${n2}`, { n: Ut[n2 - 1] ?? 0 }), { fs: `xs`, w: 800, c: r2 ? G.title : G.body }], ...s2 ? [[`${Mi()}${s2}`, { fs: `xs`, w: 600, c: r2 ? G.body : G.sub }]] : []], { grow: 1, shrink: 1 })), r2 && a2.add(new U(e3, { abs: { r: -6, y: -6 }, w: 15, h: 15, dir: `row`, align: `center`, justify: `center` }, `cp-q-ok`, { r: $a.pill, border: [1.5, `#ffffff`], fill: H.jade500 })).add(new K(e3, 10, `check-mark`, `#ffffff`)), i2;
}, Du = Te.filter((e3) => e3.role === Oe[0]).map((e3) => e3.el), Ou = Oe.map((e3) => ({ role: e3, list: Te.filter((t2) => t2.role === e3) })), ku = (e3) => e3 === 0 ? F(`ui.cp.main`) : F(`ui.cp.sub`, { n: e3 }), Au = (e3) => Math.max(1, cn(e3)), ju = Object.keys(rs), Mu = (e3) => {
  let t2 = ju.indexOf(e3.replace(/Pct$/, ``)), n2 = ju.indexOf(e3);
  return t2 >= 0 ? t2 : n2 >= 0 ? n2 : ju.length;
}, Nu = ``, Pu = 0;
function Fu(e3) {
  let n2 = `${R.power}|${JSON.stringify(e3)}`;
  return n2 !== Nu && (Nu = n2, Pu = t(() => Is(Ii()))), Pu;
}
var Iu = ``, Lu = [];
function Ru() {
  let e3 = R.root, n2 = `${R.power}|${e3 ?? ``}`;
  return n2 !== Iu && (Iu = n2, Lu = t(() => {
    let t2 = Ii(), n3 = e3 ? E(e3) : void 0;
    return (n3 ? Te.filter((e4) => e4.el === n3) : []).map((e4) => ({ id: e4.id, p: t2 ? Dr({ ...t2, tuLuyen: { ...t2.tuLuyen, cp: { lv: { [e4.id]: 12 }, on: [e4.id] } } }) : 0 }));
  })), Lu;
}
function zu(e3) {
  let n2 = R.tuLuyen?.cp ?? { lv: {}, on: [] }, r2 = $i(R), i2 = Jt(r2), a2 = Gt(R.realm ?? 0), o2 = R.inventory ?? [], s2 = Object.keys(n2.lv).length, c2 = !s2, l2 = c2 ? Ru().reduce((e4, t2) => !e4 || t2.p > e4.p ? t2 : e4, null)?.id : void 0, u2 = e3 ?? (c2 ? l2 : n2.on[0]) ?? Te[0].id, d2 = Le[u2], f2 = n2.lv[u2] ?? 0, p2 = rr(o2, Ke(u2)), m2 = n2.on.indexOf(u2), h2 = Object.keys(Pt[d2.role]), g2 = (e4) => Ft(u2, e4, [u2], 0), _2 = g2(f2), v2 = f2 < 12 ? g2(f2 + 1) : null, y2 = cn(f2), b2 = Nt(f2 + 1), x2 = rr(o2, Ot), S2 = rr(o2, ge), C2 = R.linhThach ?? 0, w2 = f2 >= a2, T2 = f2 > 0 && f2 < 12 && !w2 && x2 >= b2.kinhVan && C2 >= b2.linhThach && p2 + S2 >= b2.dupes, E2 = xc(f2, a2, x2, C2, p2 + S2), D2 = (R.power, t(() => Ls(Ii(), n2, u2, f2))), O2 = Object.fromEntries(Te.map((e4) => [e4.id, rr(o2, Ke(e4.id))])), k2 = Lt(n2);
  return { cp: n2, slots: i2, cap: a2, learned: s2, free: c2, sel: u2, d: d2, lv: f2, books: p2, slotOf: m2, keys: h2, cur: _2, nxt: v2, tier: y2, c: b2, kv: x2, van: S2, linh: C2, atCap: w2, can: T2, ups: E2, gain: D2, own: O2, total: k2, tkeys: Object.keys(k2).filter((e4) => k2[e4]).sort((e4, t2) => Mu(e4) - Mu(t2)), tpow: Fu(n2), root: R.root, lock: Ca(`cpUp`) };
}
function Bu(e3) {
  localArtsPages(e3);
  let n2 = null, r2 = t(() => zu(null)), i2 = e3.pending(), a2 = e3.pending(), o2 = e3.pending(), s2 = e3.pending(), c2 = {}, l2 = null, u2 = [], d2 = [], f2 = {}, p2 = 0, m2 = [], h2 = null, g2 = null, _2 = null, v2 = { x: 0, ax: 0, yn: 0, ys: 0, maxW: 0 }, y2 = null, b2 = () => {
    r2 = t(() => zu(n2)), Ie2();
  }, x2 = (e4, t2) => {
    n2 = e4, b2(), !_u() && !r2.free && P2.pop(t2);
  }, S2 = () => i2.on || a2.on || o2.on || s2.on, C2 = () => S2() ? F(`ui.kit.loadLate`) : void 0, w2 = (e4) => R.tuLuyen?.cp?.lv[e4] ?? 0, T2 = Vs({ mods: () => Ft(r2.sel, w2(r2.sel), [r2.sel], 0), main: () => ({ id: r2.sel, lv: w2(r2.sel) }), key: () => r2.sel, headOf: (e4, t2) => e4.id === t2.id && t2.lv > e4.lv ? F(`ui.tlfb.head.layer`, { name: z.congPhap(t2.id), lv: t2.lv }) : `` }), D2 = (e4) => {
    if (S2()) return;
    let t2 = r2.sel, n3 = r2.lv;
    i2.run(() => {
      T2.arm(), B(`cpUp`, e4 ? { id: t2, n: e4 } : { id: t2 });
    }, { key: `${t2}:${e4 ?? 1}`, until: () => (R.tuLuyen?.cp?.lv[t2] ?? 0) !== n3, then: T2.then });
  }, O2 = (e4) => {
    S2() || a2.run(() => {
      T2.arm(), B(`cpLearn`, { id: e4 });
    }, { key: e4, until: () => (R.tuLuyen?.cp?.lv[e4] ?? 0) > 0, then: (e5) => {
      T2.then(e5), e5 && ks(`congPhapAction`);
    } });
  }, k2 = (e4) => new pc(e4, { icon: ia.congPhap, what: fc(`congPhap`), total: Ms(`congPhap`), sys: `congPhap` }), ee2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch` })) : null, A2 = (e4, t2) => {
    if (S2() || Ca(`cpUp`)) return;
    let n3 = [...e4];
    for (; n3.length && !n3.at(-1); ) n3.pop();
    s2.run(() => B(`cpEquip`, { on: e4 }), { key: t2, until: () => JSON.stringify(R.tuLuyen?.cp?.on ?? []) === JSON.stringify(n3) });
  }, j2 = (e4, t2) => A2(Ys(R.tuLuyen?.cp?.on ?? [], Jt($i(R)), e4, t2), `place:${e4}:${t2}`), M2 = (e4) => A2(Rs(R.tuLuyen?.cp?.on ?? [], e4), `unplace:${e4}`), N2 = (e4, t2) => {
    if (S2() || Ca(`cpUp`)) return;
    let n3 = Fi(Ke(e4));
    n3 < t2 || s2.run(() => B(`cpSalvage`, { id: e4, n: t2 }), { key: `salvage:${e4}:${t2}`, until: () => Fi(Ke(e4)) <= n3 - t2 });
  }, P2 = e3.host.add(new gc(e3.w, {}, { get stageMin() {
    return _u() ? X() ? Z(e3.r, 228) : void 0 : vo(e3.r, 28, 32) * 6.7;
  }, get noSep() {
    return !!_u();
  }, get sideW() {
    return _u() && !L.mid ? 400 : void 0;
  }, bleed: (t2, n3, r3, i3) => _u() ? jl(() => e3.area(), () => P2)(t2, n3, r3, i3) : [0, 0, 0, 0], stage(t2, n3, i3, a3) {
    if (p2 = n3, u2 = [], d2 = [], f2 = {}, m2 = [], h2 = null, g2 = _2 = null, _u()) {
      _e2(t2, n3, i3, a3);
      return;
    }
    let o3 = e3.r, s3 = n3 / 6, c3 = s3, l3 = n3 * 0.01, v3 = n3 * 0.02, y3 = n3 * 0.98, b3 = n3 * 0.96 / 5.97, S3 = n3 * (L.narrow ? 0.11 : 0.115), C3 = Math.max(b3, Math.max(vo(o3, 28, 32), S3) + 4), w3 = (e4) => e4 === 0 ? v3 : e4 === 1 ? v3 + 1.55 * b3 : v3 + 1.97 * b3 + (e4 - 2) * C3, T3 = (e4) => e4 === 0 ? 1.55 * b3 : e4 === 1 ? 0.42 * b3 : C3, E2 = L.narrow ? Math.max(0, (i3 - n3) / 2) : 0, D3 = l3 + c3 - E2, O3 = y3 - c3 + 2 * E2, k3 = 0.62 * Math.max(vo(o3, 28, 32), S3), ee3 = O3 / 5, A3 = (e4) => L.narrow ? D3 + k3 + (O3 - 2 * k3) * e4 / 4 : D3 + ee3 * (e4 + 0.5);
    t2.add(new tl(o3, il(`congPhap`))).at(n3 / 2, n3 * 0.17, n3 * 0.62);
    let j3 = 0, M3 = new uc(() => N3.update(String(++j3)), () => N3.c.active), N3 = t2.add(new fo(o3, { abs: { x: -E2, y: 0 }, w: n3 + 2 * E2, h: n3 }, (e4, t3, r3) => {
      let i4 = r3 / (n3 + 2 * E2), a4 = Ei(`art/cong-phap-ke`) ? M3.get(Ti(`art/cong-phap-ke`)) : null;
      if (a4) for (let t4 = 0; t4 < Ou.length; t4++) {
        let n4 = (D3 + E2) * i4, r4 = O3 * i4, o4 = s3 * 0.62 * i4, c4 = (w3(t4 + 2) + T3(t4 + 2)) * i4 - o4, l4 = s3 * 0.25 * i4, u3 = a4.height * 0.4;
        e4.drawImage(a4, 0, 0, u3, a4.height, n4, c4, l4, o4), e4.drawImage(a4, u3, 0, a4.width - u3 * 2, a4.height, n4 + l4, c4, r4 - l4 * 2, o4), e4.drawImage(a4, a4.width - u3, 0, u3, a4.height, n4 + r4 - l4, c4, l4, o4);
      }
    }));
    L.touch && (N3.maxRasterK = 2), N3.update(`0`);
    let P3 = y3 / 3.3, te3 = [l3 + 1.65 * P3, l3 + 0.5 * P3, l3 + 2.8 * P3], ne3 = o3.fs(`xs`) * 1.45 / o3.k, re3 = L.dev === `phone` && n3 < vo(o3, 28, 32) * 7.2;
    for (let e4 of [1, 0, 2]) {
      let i4 = n3 * (e4 === 0 ? 0.17 : 0.135), a4 = t2.add(new Sc(o3, {}, i4, { name: ``, shape: `h` }, (t3) => {
        let n4 = r2.cp.on[e4];
        n4 && x2(n4, t3);
      })), s4 = a4.B + (re3 ? 0 : 13 + ne3), c4 = Math.max(v3, w3(0) + T3(0) - s4 - (e4 === 0 ? s4 * 0.06 : 0));
      a4.at(te3[e4], c4 + a4.B / 2), u2[e4] = a4;
      let l4 = t2.add(new W(o3, { abs: { x: 0, y: c4 + a4.B + 6 }, dir: `row`, align: `center` }));
      l4.shown = !re3, d2[e4] = l4;
    }
    Du.forEach((e4, n4) => {
      let r3 = t2.add(new W(o3, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: 3 }));
      r3.add(new mc(o3, {}, `icon/tinh-phach-${e4}`, L.narrow ? 18 : 22));
      let i4 = r3.add(new q(o3, {}, { px: o3.fs(L.narrow ? `sm` : `md`), weight: 800, color: Ja(ae[e4].color, 55, H.navy900) }, 1.3, 0, z.element(e4)));
      m2.push(() => {
        i4 && (i4.text = z.element(e4)), r3.measure(), r3.lay.abs = { x: A3(n4) - r3.mw / 2, y: w3(1) + T3(1) - r3.mh };
      });
    }), Ou.forEach((e4, n4) => {
      let i4 = w3(n4 + 2), a4 = T3(n4 + 2), s4 = t2.add(Nc(o3, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: 1, maxW: c3, pad: L.narrow ? [2, 2] : [3, 4] }));
      s4.add(new mc(o3, {}, `icon/bi-tich-kim-${e4.role}`, L.narrow ? 20 : 26));
      let l4 = s4.add(new q(o3, {}, { px: o3.fs(`xs`), weight: 700, color: G.body, align: `center` }, 1.1, 0, z.cpRole(e4.role)));
      l4?.setWrap(c3), m2.push(() => {
        if (l4) {
          let t3 = Ou.map((e5) => z.cpRole(e5.role)).join(` `);
          l4.text = t3, uo(l4, o3.fs(`xs`), c3 - 4, L.short ? 0.7 : 1);
          let n5 = l4.fontCtx(), r3 = Math.max(...t3.split(/\s+/).map((e5) => n5.measureText(e5).width)) / l4.k <= c3 - 2;
          l4.text = z.cpRole(e4.role), l4.shown = r3;
        }
        s4.measure(), s4.lay.abs = { x: D3 - c3 + (c3 - s4.mw) / 2, y: i4 + (a4 - s4.mh) / 2 };
      }), n4 === Ou.length - 1 && !L.narrow && (h2 = t2.add(new q(o3, { abs: { x: 0, y: i4 + a4 + 4 } }, { px: o3.fs(`lg`), weight: 900, color: `#ffffff`, halo: H.navy900, stroke: 4, shadowY: 0 }, 1.2, 0, ``)), m2.push(() => {
        h2 && (h2.text = F(`ui.cp.learnedCount`, { n: r2.learned, m: Te.length }), h2.measure(), h2.lay.abs = { x: D3 + (O3 - h2.mw) / 2, y: i4 + a4 + 4 });
      })), e4.list.forEach((e5, n5) => {
        let r3 = t2.add(new Sc(o3, {}, S3, { name: z.congPhap(e5.id), tone: Us[e5.el], color: ae[e5.el].color, glyph: qs(e5.id) }, (t3) => x2(e5.id, t3)));
        r3.at(A3(n5), i4 + a4 / 2), f2[e5.id] = r3;
      });
    }), Me2();
  }, detail: (e4, t2) => _u() ? xe2(e4, t2) : te2(e4, t2), acts: (e4, t2) => _u() ? !L.narrow && (we2(e4, t2), e4.kids.length > 0) : ie2(e4, t2), brief(e4, t2) {
    if (_u()) {
      Se2(e4, t2);
      return;
    }
    if (te2(e4, t2), !r2.free) {
      let n3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 6 }));
      ie2(n3, t2) || e4.remove(n3);
    }
    e4.add(Y(t2, F(`ui.cp.learnedCount`, { n: r2.learned, m: Te.length }), { fs: `xs`, c: G.body }));
  } }));
  function te2(e4, t2) {
    if (L.narrow || (e4.lay.gap = 6, e4.lay.pad = [8, 12, 8, 12]), r2.free) {
      ce2(e4, t2), le2(e4, t2);
      return;
    }
    let n3 = r2.d, i3 = zo(e4, { lead: new Sc(t2, {}, L.narrow ? 52 : 64, { name: z.congPhap(n3.id), shape: r2.slotOf >= 0 ? `h` : `r`, tone: Us[n3.el], glyph: qs(r2.sel), on: r2.lv > 0, tier: +(r2.lv > 0) }), cap: `${z.cpRole(n3.role)} · ${z.element(n3.el)}`, name: z.congPhap(n3.id), sub: se2(), help: [F(`ui.tl.tab.congPhap`), [[`cong-phap`, F(`ui.cp.slotsNote`, { sub: Math.round(un * 100), sinh: Math.round(un * Rt * 100) })], F(`ui.cp.freeNote`), z.congPhapLore(n3.id)]] });
    i3.name.style({ px: L.narrow ? t2.fs(`xl`) : Vo(t2, 24) }), i3.sub?.style({ px: t2.fs(L.narrow ? `sm` : `md`), color: G.body }), r2.lv && e4.add(wu(t2, r2.lv)), r2.free && e4.add(Y(t2, F(`ui.cp.freeTitle`), { fs: `xs`, c: G.up, lh: 1.4, wrap: true })), r2.atCap && r2.lv < 12 && e4.add(Y(t2, F(`ui.cp.capNote`, { n: r2.cap }), { fs: `xs`, c: G.warn, wrap: true }));
    let a3 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.cp.asMain`), icon: `upgrade`, tone: H.jade600 })).rows.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4, pad: [6, 0] }));
    for (let e5 of r2.keys) a3.add(new rc(t2, {}, { icon: as(e5), label: Aa(e5), value: V(e5, r2.cur[e5] ?? 0), next: r2.nxt ? V(e5, r2.nxt[e5] ?? 0) : void 0, emphasis: true }));
    r2.gain > 0 && a3.add(Y(t2, F(`ui.cp.gain`, { n: I(r2.gain) }), { fs: `xs`, c: G.up })), r2.c.dupes && r2.lv && r2.lv < 12 && a3.add(Y(t2, F(`ui.cp.dupeNote`, { n: r2.c.dupes }), { fs: `xs`, c: G.sub, wrap: true }));
    let o3 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.cp.quyet`, { name: z.quyetName(n3.id) }), icon: `lightning-helix`, tone: H.gold600 }));
    for (let e5 of [1, 2, 3]) o3.rows.add(Eu(t2, r2.sel, e5, r2.tier >= e5));
    r2.books && r2.lv && e4.add(Y(t2, F(`ui.cp.books`, { n: r2.books }), { fs: `xs`, c: G.sub, wrap: true })), ne2(e4.add(new wo(t2, {}, { bare: true, label: F(`ui.cp.totalTitle`), icon: `cong-phap`, tone: H.navy700 })).rows.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4, pad: [6, 0] })), t2, { ic: 22, px: t2.fs(`sm`), cols: L.narrow ? 1 : 2, gap: 6 });
  }
  function ne2(e4, t2, n3) {
    if (!r2.tkeys.length) {
      e4.add(new q(t2, {}, { px: n3.px, weight: 600, color: G.sub }, 1.3, 0, F(`ui.cp.totalNone`)));
      return;
    }
    for (let i3 = 0; i3 < r2.tkeys.length; i3 += n3.cols) {
      let a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: n3.gap * 3 }));
      for (let e5 = 0; e5 < n3.cols; e5++) {
        let o3 = r2.tkeys[i3 + e5], s3 = a3.add(new W(t2, { dir: `row`, align: `center`, gap: n3.gap, grow: 1, shrink: 1, w: 0 }));
        o3 && (s3.add(new K(t2, n3.ic, as(o3) ?? `sparkles`)), s3.add(new es(t2, { grow: 1 }, { px: n3.px, weight: 700, color: G.title }, Aa(o3), 1.2)), s3.add(new q(t2, { shrink: 0 }, { px: n3.px, weight: 900, color: G.title, align: `right` }, 1.2, 0, V(o3, r2.total[o3] ?? 0))));
      }
    }
    r2.tpow > 0 && e4.add(new q(t2, {}, { px: n3.px * 0.92, weight: 700, color: G.body }, 1.3, 0, F(`ui.cp.totalPower`, { n: I(r2.tpow) })));
  }
  function re2(t2) {
    let n3 = bu[X() ? `m` : `d`];
    Yl(e3.w.scene, t2, { name: F(`ui.cp.totalTitle`), ...n3.box, gap: 6 }, (e4, t3) => ne2(e4, t3, { ic: Z(t3, X() ? 22 : 30), px: Q(t3, X() ? 13 : 19.5), cols: 1, gap: Z(t3, 8) }));
  }
  function ie2(e4, t2, n3) {
    if (!r2.lv) return !L.narrow && !n3 ? false : (Fe2(e4.add(new fs(t2, {}, 6)), t2), true);
    if (n3 && y2) {
      let r3 = y2.W;
      for (let i3 of [0, 1, 2, 3]) {
        let a3 = new W(t2, { dir: `row`, align: `center`, gap: Z(t2, i3 >= 2 ? 4 : 6) });
        if (oe2(a3, t2, n3, i3), a3.measure(), a3.mw <= r3 || i3 === 3) {
          e4.add(a3);
          break;
        }
        a3.destroy();
      }
      return true;
    }
    return oe2(e4.add(new fs(t2, {}, 6)), t2, void 0, 0), true;
  }
  function oe2(t2, n3, i3, a3) {
    let c3 = r2.sel, l3 = L.narrow ? L.row : `xs`, u3 = i3 ? a3 === 3 : !L.narrow, d3 = !!i3 && a3 === 2, f3 = (e4, t3 = false) => (i3 && (e4.set({ px: Q(n3, i3.btnFs), ...a3 >= 2 ? { dims: { h: Z(n3, i3.btnH), pad: [0, Z(n3, 7)] } } : {} }), e4.lay.h = Z(n3, i3.btnH), e4.icon.lay.w = e4.icon.lay.h = Z(n3, i3.btnIc), t3 && u3 && (e4.lay.minW = Z(n3, i3.iconW))), e4);
    for (let e4 = 0; e4 < r2.slots; e4++) f3(t2.add(new J(n3, {}, { size: l3, variant: `line`, icon: i3 && a3 > 0 ? void 0 : e4 === 0 ? `cong-phap` : `spell-book`, selected: r2.slotOf === e4, busy: s2.at(`place:${c3}:${e4}`), disabled: S2() || !!r2.lock, reason: C2() || r2.lock || void 0, text: ku(e4) }, () => {
      R.tuLuyen?.cp?.on[e4] !== c3 && j2(c3, e4);
    })));
    r2.slotOf >= 0 && f3(t2.add(new J(n3, {}, { size: l3, variant: `line`, icon: d3 ? void 0 : `cancel`, busy: s2.at(`unplace:${r2.sel}`), disabled: S2() || !!r2.lock, reason: C2() || r2.lock || void 0, ...u3 ? { tip: F(`ui.cp.unplace`) } : { text: F(`ui.cp.unplace`) } }, () => M2(c3))), true);
    let p3 = r2.books, m3 = p3 === 1 ? f3(t2.add(new Eo(n3, {}, { size: l3, variant: `line`, icon: d3 ? void 0 : `recycle`, busy: s2.at(`salvage:${r2.sel}:1`), disabled: S2() || !!r2.lock, reason: C2() || r2.lock || void 0, ...u3 ? { tip: F(`ui.cp.salvage`, { n: 12 }) } : i3 ? { text: F(`ui.smith.tab.salvage`), tip: F(`ui.cp.salvage`, { n: 12 }), armHint: (e4) => {
      m3?.set({ variant: e4 ? `danger` : `line` });
    } } : { text: F(`ui.cp.salvage`, { n: 12 }) }, confirm: F(`ui.cp.salvageConfirm`) }, () => N2(c3, 1))), true) : null;
    if (p3 > 1) {
      let i4 = f3(t2.add(new J(n3, {}, { size: l3, variant: `line`, icon: d3 ? void 0 : `recycle`, disabled: S2() || !!r2.lock, reason: C2() || r2.lock || void 0, ...u3 ? { tip: F(`ui.smith.tab.salvage`) } : { text: F(`ui.smith.tab.salvage`) } }, () => {
        let t3 = 1, n4 = () => F(`ui.cp.salvageN`, { k: t3, n: t3 * 12 }), r3 = zc(e3.w.scene, go(i4), { title: z.congPhap(c3), icon: `recycle`, danger: true, label: n4() }, (e4, i5) => {
          e4.add(Y(i5, F(`ui.cp.salvageOwn`, { k: p3 }), { fs: `xs`, c: G.body, wrap: true })), e4.add(new ls(i5, {}, { value: 1, min: 1, max: p3, showMax: true }, (e5) => {
            t3 = e5, r3.set({ label: n4() });
          }));
        }, () => {
          N2(c3, t3), mo();
        });
      })), true);
    }
    let h3 = r2.cp.on[0], g3 = h3 ? r2.cp.lv[h3] ?? 0 : 0;
    if (h3 && h3 !== r2.sel && g3 !== r2.lv) {
      let a4 = r2.sel, s3 = g3 > r2.lv ? a4 : h3, c4 = Kt(Math.min(g3, r2.lv), Math.max(g3, r2.lv)), p4 = r2.own[s3] + r2.van, m4 = c4 ? ` ${F(`ui.cp.swapDupes`, { n: c4, item: z.item(Ke(s3)), have: p4 })}` : ``, _3 = F(`ui.cp.swapWhat`, { a: z.congPhap(r2.sel), na: g3, b: z.congPhap(h3), nb: r2.lv }) + m4, v3 = r2.lv, y3 = p4 < c4 ? { why: F(`ui.why.need`, { item: z.item(Ke(s3)), n: I(c4), have: I(p4) }), item: Ke(s3) } : void 0, b3 = f3(t2.add(new J(n3, {}, { size: l3, variant: `line`, icon: d3 ? void 0 : `cycle`, busy: o2.at(`swap:${a4}:${h3}`), disabled: S2() || !!r2.lock, reason: C2() || r2.lock || void 0, ...u3 && i3 ? { tip: F(`ui.cp.swap`) } : { text: F(`ui.cp.swap`) } }, () => {
        S2() || cl(e3.w.scene, go(b3), { item: Wt, title: F(`ui.cp.swapTitle`), what: _3, lack: y3, pend: o2, key: `swap:${a4}:${h3}`, send: () => B(`cpSwap`, { a: a4, b: h3 }), until: () => (R.tuLuyen?.cp?.lv[a4] ?? 0) === g3 && (R.tuLuyen?.cp?.lv[h3] ?? 0) === v3 });
      })), !!i3);
    }
  }
  function se2() {
    return r2.lv ? [F(`ui.cp.layer`, { n: r2.lv, max: 12 }), ...r2.slotOf >= 0 ? [ku(r2.slotOf)] : []].join(` · `) : r2.free ? F(`ui.cp.learnFree`) : r2.books ? F(`ui.cp.rowOwnShort`, { n: r2.books }) : F(`ui.cp.noBook`);
  }
  function ce2(e4, t2) {
    wl(e4, t2, { lead: new K(t2, 44, `cong-phap`), kicker: F(`ui.tl.tab.congPhap`), name: F(`ui.cp.learnFree`), tail: new Co(t2, {}, F(`ui.tl.tab.congPhap`), [[`cong-phap`, F(`ui.cp.freeNote`)]]) });
  }
  function le2(e4, t2) {
    let i3 = r2.root ? E(r2.root) : void 0, a3 = i3 ? Te.filter((e5) => e5.el === i3) : [];
    if (!a3.length) return;
    e4.add(new wo(t2, {}, { bare: true, label: F(`ui.cp.suggest`, { el: z.element(a3[0].el) }), flush: true }));
    let o3 = X(), s3 = (e5, n3) => (o3 && e5.style({ px: Q(t2, n3) }), e5), c3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: o3 ? Z(t2, 3) : 2 })), l3 = Ii(), u3 = l3 ? Dr(l3) : 0, d3 = Ru();
    for (let e5 of a3) {
      let i4 = new W(t2, { dir: `col`, align: `stretch`, gap: 3 }), a4 = d3.find((t3) => t3.id === e5.id)?.p ?? 0, f3 = i4.add(new fs(t2, {}, 8, 2));
      f3.add(s3(Y(t2, z.cpRole(e5.role), { fs: `xs`, w: 700, c: G.sub }), 10.5)), l3 && a4 > u3 && f3.add(s3(Y(t2, F(`ui.char.powerGain`, { n: I(a4 - u3) }), { fs: `xs`, w: 700, c: G.up }), 10.5));
      let p3 = i4.add(new fs(t2, {}, 10, 2));
      for (let [n3, r3] of Object.entries(Pt[e5.role])) {
        let e6 = p3.add(new W(t2, { dir: `row`, align: `center`, gap: 3 }));
        e6.add(new K(t2, o3 ? Z(t2, 14) : 16, as(n3))), e6.add(s3(Y(t2, Aa(n3), { fs: `xs`, w: 600, c: G.body }), 10.5)), e6.add(s3(Y(t2, V(n3, r3), { fs: `sm`, w: 800, c: G.up }), 10.5));
      }
      let m3 = c3.add(new Bo(t2, o3 ? { minH: Z(t2, 58) } : {}, { lead: new mc(t2, {}, qs(e5.id), o3 ? Z(t2, 38) : 34), title: z.congPhap(e5.id), subNode: i4, chevron: !_u(), highlight: r2.free && e5.id === r2.sel }, () => x2(e5.id, m3)));
      s3(m3.ti, 12), r2.free && e5.id === r2.sel && As(m3, `cpPick`, () => !n2);
    }
  }
  function ue2(e4, t2) {
    e4.add(new wo(t2, {}, { bare: true, label: F(`ui.cp.quyet`, { name: z.quyetName(r2.sel) }), icon: `lightning-helix`, tone: H.gold600 })).rows.add(Eu(t2, r2.sel, 1, false));
  }
  let de2 = () => [[`cong-phap`, F(`ui.cp.slotsNote`, { sub: Math.round(un * 100), sinh: Math.round(un * Rt * 100) })], F(`ui.cp.freeNote`), z.congPhapLore(r2.d.id)], fe2 = (e4, t2) => ({ th: Z(e4, t2 ? 8.7 : 16.5), d: Z(e4, t2 ? 7.2 : 13.5), f: Q(e4, t2 ? 9.4 : 15) / 0.85 }), pe2 = null, me2 = 0, he2 = () => X() ? 1 : Al() ? 1.2 : 0;
  function _e2(t2, n3, i3, a3) {
    let o3 = e3.r, s3 = he2(), c3 = s3 > 0, l3 = (i3 - n3) / 2, f3 = (a3 - n3) / 2;
    pe2 = null;
    let p3 = jl(() => e3.area(), () => P2)(i3, a3, P2.w || i3, a3), m3 = -l3 - p3[0], h3 = -f3 - p3[1], y3 = i3 + p3[0] + p3[2], b3 = a3 + p3[1] + p3[3], S3 = vu[c3 ? `m` : `d`], C3 = (e4) => m3 + e4 / 100 * y3, w3 = (e4) => h3 + e4 / 100 * b3, T3 = (e4, t3) => c3 ? t3 * s3 : e4;
    if (S3.slot.forEach(([e4, n4, i4], a4) => {
      let s4 = t2.add(new Sc(o3, {}, y3 * i4, { name: ``, shape: `h` }, (e5) => {
        let t3 = r2.cp.on[a4];
        t3 ? x2(t3, e5) : a4 < r2.slots && De2(e5);
      }));
      s4.rkStyle(Q(o3, T3(18, 12.3)), c3 ? [0, 6] : [1, 9], `#ffffff`), s4.at(C3(e4), w3(n4)), u2[a4] = s4;
      let l4 = t2.add(new W(o3, { abs: { x: 0, y: 0 }, dir: `row`, align: `center` }));
      l4.cy = w3(n4) + s4.S / 2 + Z(o3, T3(30, 19)), d2[a4] = l4;
    }), g2 = t2.add(Jl(o3, T3(34.5, 21), ``, { weight: 900, sw: T3(3.4, 2) })), _2 = t2.add(Jl(o3, T3(21, 12.3), ``, { weight: 800, sw: T3(2.4, 1.5) })), g2.lay.abs = { x: 0, y: 0 }, _2.lay.abs = { x: 0, y: 0 }, v2 = { x: C3(50), ax: 0.5, yn: w3(S3.name), ys: w3(S3.sub), maxW: y3 * (c3 ? 0.76 : 0.92) }, X()) {
      let e4 = Z(o3, 25);
      t2.add(new Lo(o3, { abs: { x: Math.round(C3(93) - e4 / 2), y: Math.round(w3(84.6) - e4 / 2) } }, () => F(`ui.tl.tab.congPhap`), de2, e4));
    }
    S3.rail && (pe2 = t2.add(new W(o3, { abs: { x: Math.round(C3(S3.rail[0])), y: 0 }, w: Math.round(C3(S3.rail[1]) - C3(S3.rail[0])), dir: `col`, align: `stretch` })), me2 = w3(S3.rail[2])), Me2();
  }
  function ve2(t2, n3, r3) {
    let i3 = e3.r, a3 = he2(), o3 = a3 > 0, s3 = n3 === 0;
    if (o3 && !s3) {
      t2.add(Jl(i3, 13 * a3, ku(n3), { weight: 900, sw: 1.6 * a3 })), r3 && t2.add(Jl(i3, 11 * a3, ` · ${F(`ui.cp.sinh`)}`, { weight: 900, color: `#8ef08a`, sw: 1.4 * a3 }));
      return;
    }
    let c3 = o3 ? 13 * a3 : s3 ? 22.5 : 19.5, l3 = t2.add(new U(i3, { dir: `row`, align: `center`, pad: [Z(i3, o3 ? a3 : 2), Z(i3, o3 ? 9 * a3 : s3 ? 16 : 12)] }, s3 ? `cp-slot-main` : `cp-slot-sub-h`, s3 ? { r: $a.pill, fill: [[0, H.gold200], [1, H.gold400]], drop: [[1, 2, `rgba(120,80,0,0.3)`]] } : { r: $a.pill, fill: [[0, `#ffffff`], [1, `#eef2f8`]], drop: [[1, 3, `rgba(40,60,100,0.25)`]] }));
    l3.add(new q(i3, {}, { px: Q(i3, c3), weight: 900, color: G.title }, 1.25, 0, ku(n3))), r3 && l3.add(new q(i3, {}, { px: Q(i3, c3 * 0.8), weight: 900, color: G.up }, 1.25, 0, ` · ${F(`ui.cp.sinh`)}`));
  }
  function ye2() {
    if (!g2?.c.active || !_2) return;
    let t2 = e3.r, n3 = he2(), i3 = n3 > 0;
    if (g2.text = z.congPhap(r2.sel), lo(g2, Q(t2, i3 ? 21 * n3 : 34.5), v2.maxW, 0.6), _2.text = `${z.cpRole(r2.d.role)} · ${z.element(r2.d.el)} · ${se2()}`, lo(_2, Q(t2, i3 ? 12.3 * n3 : 21), v2.maxW, 0.6), Dl(g2, v2.x, v2.yn, v2.ax), Dl(_2, v2.x, v2.ys, v2.ax), pe2?.c.active) {
      let e4 = r2.lv, n4 = fe2(t2, false), i4 = `${e4}`;
      pe2.sig !== i4 && (pe2.sig = i4, pe2.clear(), e4 && pe2.add(wu(t2, e4, n4))), pe2.lay.abs = { x: pe2.lay.abs?.x ?? 0, y: Math.round(me2 - n4.th / 2 - 1) };
    }
  }
  function be2(e4, t2) {
    let n3 = X(), i3 = n3 ? { icon: Z(t2, 21.7), label: Q(t2, 13), value: Q(t2, 13.7) } : { icon: Z(t2, 30), label: Q(t2, 18.5), value: Q(t2, 19.5) };
    e4.add(T2.strip(t2));
    let a3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, n3 ? 6 : 8) }));
    for (let e5 of r2.keys) T2.row(e5, a3.add(new rc(t2, {}, { icon: as(e5), emphasis: true, label: Aa(e5), value: V(e5, r2.cur[e5] ?? 0), inc: r2.nxt && r2.lv ? V(e5, (r2.nxt[e5] ?? 0) - (r2.cur[e5] ?? 0)) : void 0, next: r2.nxt && !r2.lv ? V(e5, r2.nxt[e5] ?? 0) : void 0, tip: () => ns(e5), px: i3 })));
    r2.gain > 0 && e4.add(new q(t2, {}, { px: Q(t2, n3 ? 10.8 : 21), weight: 700, color: G.up }, 1.3, 0, F(`ui.cp.gain`, { n: I(r2.gain) })));
    let o3 = r2.free ? F(`ui.cp.freeTitle`) : r2.atCap && r2.lv < 12 ? F(`ui.cp.capNote`, { n: r2.cap }) : r2.c.dupes && r2.lv && r2.lv < 12 ? F(`ui.cp.dupeNote`, { n: r2.c.dupes }) : ``;
    o3 && e4.add(Y(t2, o3, { fs: `xs`, c: r2.free || r2.atCap ? G.warn : G.sub, wrap: true }));
  }
  function xe2(e4, t2) {
    if (e4.lay.gap = Z(t2, 10), e4.lay.pad = [Z(t2, 18), Z(t2, 26), Z(t2, 4), Z(t2, 26)], X() || e4.add(k2(t2)), r2.free) {
      ce2(e4, t2), le2(e4, t2), ue2(e4, t2);
      return;
    }
    Al() && r2.lv && e4.add(wu(t2, r2.lv, fe2(t2, false)));
    let n3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 14) }));
    n3.add(new K(t2, Z(t2, 34), `upgrade`, H.jade600)), n3.add(new q(t2, { grow: 1, shrink: 1 }, { px: Q(t2, 24), weight: 800, color: G.title }, 1.2, 0, F(`ui.cp.asMain`))), n3.add(new Lo(t2, { shrink: 0 }, () => F(`ui.tl.tab.congPhap`), de2, Z(t2, 37))), be2(e4, t2), e4.add(Ce2(t2, `cong-phap`, F(`ui.cp.totalTitle`), (e5) => re2(e5)));
  }
  function Se2(e4, t2) {
    if (e4.lay.gap = Z(t2, 8), r2.lv && e4.add(new W(t2, { dir: `col`, align: `stretch`, pad: [Z(t2, 4), Z(t2, 8), Z(t2, 2), Z(t2, 8)] })).add(wu(t2, r2.lv, fe2(t2, true))), r2.free) {
      le2(e4, t2);
      return;
    }
    let n3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 8), pad: [0, Z(t2, 4)] }));
    n3.add(new K(t2, Z(t2, 21.7), `upgrade`, H.jade600)), n3.add(new q(t2, { shrink: 0 }, { px: Q(t2, 12.3), weight: 800, color: G.up }, 1.2, 0, F(`ui.cp.asMain`))), n3.add(new U(t2, { grow: 1, h: 1.5 }, `tl-h-hr`, { r: 1, fill: H.sky200 })), n3.add(nu(t2, `cong-phap`, F(`ui.cp.totalTitle`), (e5) => re2(e5), { ic: [19, 17], px: [12.3, 11.5] })), be2(e4, t2);
  }
  let Ce2 = (e4, t2, n3, r3) => nu(e4, t2, n3, r3, { ic: [26, 19], px: [18.5, 12.3] });
  function we2(t2, o3) {
    if (r2.lock) {
      sl(t2, o3, r2.lock);
      return;
    }
    let s3 = X(), c3 = (e4, t3) => Z(o3, s3 ? t3 : e4), l3 = t2.add(new W(o3, { dir: `col`, align: `stretch`, gap: c3(18, 12), grow: 1, pad: [0, 0, X() ? 0 : Z(o3, 18), 0] })), u3 = r2.lv > 0 && r2.lv < 12 && !r2.atCap, d3 = Ke(r2.sel);
    if (u3) {
      let t3 = { ic: [34, 25], name: [16.5, 12.3], val: [19.5, 13], plus: [24, 19] }, n3 = l3.add(new W(o3, { dir: `row`, align: `center`, gap: c3(14, 16), justify: s3 ? `between` : `start`, pad: [0, c3(0, 4)] }));
      n3.add(eu(o3, e3.w.scene, { item: Ot, have: r2.kv, need: r2.c.kinhVan }, t3)), n3.add(eu(o3, e3.w.scene, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }, t3)), r2.c.dupes && n3.add(eu(o3, e3.w.scene, { item: d3, have: r2.books + r2.van, need: r2.c.dupes }, t3));
    }
    let f3 = l3.add(new W(o3, { dir: `row`, align: `center`, gap: c3(16, 10) })), p3 = f3.add(new W(o3, { dir: `col`, align: `start`, gap: c3(12, 8), shrink: 1 }));
    if (p3.add(Ce2(o3, `spell-book`, F(`ui.cp.learnedCount`, { n: r2.learned, m: Te.length }), (e4) => De2(e4))), r2.lv && p3.add(Ce2(o3, `lightning-helix`, F(`ui.cp.quyetLink`), (e4) => je2(e4))), u3 && r2.ups >= 2 && p3.add(Ce2(o3, `upgrade`, F(`ui.cp.upN`, { n: r2.ups }), (e4) => Pe2(e4))), f3.add(new W(o3, { grow: 1 })), r2.lv >= 12) return;
    let m3 = { w: [218, 190], h: [72, 56], px: [23, 16], cpx: [19.5, 13.7], ic: [22, 18] };
    if (!r2.lv) {
      let e4 = r2.sel, t3 = !r2.free && !r2.books, i3 = f3.add(Tl(o3, { text: r2.free ? F(`ui.cp.newLearnFree`) : F(`ui.cp.learnName`, { name: z.congPhap(e4) }), costs: r2.free ? [] : [{ item: d3, have: r2.books, need: 1 }], subTop: !s3, busy: a2.at(e4), disabled: S2() || t3, reason: C2() ?? (t3 ? Zl(Ia(z.item(d3), r2.books, 1)) : void 0) }, () => O2(e4), m3));
      gl.add(i3), r2.free && As(i3, `cpLearn`, () => !!n2 && !S2());
      return;
    }
    if (r2.atCap) {
      f3.add(zl(o3));
      return;
    }
    let h3 = S2() ? null : pu([{ item: Ot, have: r2.kv, need: r2.c.kinhVan }, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }, ...r2.c.dupes ? [{ item: d3, have: r2.books + r2.van, need: r2.c.dupes }] : []]);
    if (h3) {
      gl.add(hu(f3, o3, e3.w.scene, h3, { len: Z, lit: Q, minW: [218, 190], h: [72, 56] }));
      return;
    }
    let g3 = [z.item(Ot), r2.kv, r2.c.kinhVan], _3 = [F(`ui.money.linhThach`), r2.linh, r2.c.linhThach], v3 = [z.item(d3), r2.books + r2.van, r2.c.dupes], y3 = f3.add(Tl(o3, { text: F(`ui.cp.up`, { n: r2.lv + 1 }), subTop: !s3, busy: i2.at(`${r2.sel}:1`), disabled: S2() || !r2.can, reason: C2() ?? (r2.can ? void 0 : Zl(Ma(g3, _3, v3))), costs: [{ item: Ot, have: r2.kv, need: r2.c.kinhVan }, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }, ...r2.c.dupes ? [{ item: d3, have: r2.books + r2.van, need: r2.c.dupes }] : []] }, () => D2(), m3));
    gl.add(y3);
  }
  let Ee2 = ``;
  function De2(t2) {
    if (y2) return;
    let n3 = yu[X() ? `m` : `d`];
    Ee2 = ``, Yl(e3.w.scene, t2, { name: F(`ui.cp.learnedCount`, { n: r2.learned, m: Te.length }), ...n3.box }, (e4, t3, n4) => {
      y2 = { body: e4, r: t3, W: n4 }, Ae2();
    }).top.c.once(iu.GameObjects.Events.DESTROY, () => {
      y2 = null;
    });
  }
  let Oe2 = () => JSON.stringify([Oi.locale, r2.sel, r2.cp, r2.books, r2.own, r2.van, r2.lock, r2.slots, r2.free, s2.on, s2.key, o2.on, a2.on]);
  function ke2(e4, t2, n3, r3) {
    let i3 = 0, a3 = new uc(() => c3.update(String(++i3)), () => c3.c.active), o3 = r3 * 2.6, s3 = n3 - o3 * 0.3, c3 = new fo(e4, { abs: { x: 0, y: Math.round(s3) }, w: t2, h: Math.ceil(o3) }, (e5, n4) => {
      let r4 = Ei(`art/cong-phap-ke`) ? a3.get(Ti(`art/cong-phap-ke`)) : null;
      if (!r4) return;
      let i4 = t2 * n4, s4 = o3 * n4, c4 = r4.height * 0.4, l3 = s4 * 0.4;
      e5.drawImage(r4, 0, 0, c4, r4.height, 0, 0, l3, s4), e5.drawImage(r4, c4, 0, r4.width - c4 * 2, r4.height, l3, 0, i4 - l3 * 2, s4), e5.drawImage(r4, r4.width - c4, 0, c4, r4.height, i4 - l3, 0, l3, s4);
    });
    return c3.update(`0`), c3;
  }
  function Ae2() {
    let e4 = y2;
    if (!e4) return;
    Ee2 = Oe2();
    let { body: t2, r: i3, W: a3 } = e4, o3 = yu[X() ? `m` : `d`], s3 = r2.cp;
    t2.clear();
    let c3 = Z(i3, o3.gapX), l3 = qa(Q(i3, o3.roleFs)), u3 = `${eo(800)} ${l3}px ${za}`, d3 = Ou.map((e5) => z.cpRole(e5.role)), f3 = Math.max(...d3.flatMap((e5) => e5.split(/\s+/).map((e6) => co(u3, e6)))) / i3.k, p3 = Math.max(vo(i3, 28, 32), (X() ? 41 : 27) * no() / i3.k), m3 = Math.max(Z(i3, o3.plate[0]), Math.min(Math.ceil(f3 / 0.97) + 6, a3 - c3 - 5 * p3)), h3 = a3 - m3 - c3, g3 = h3 / 5, _3 = Z(i3, o3.rowH), v3 = _3 * 0.42, x3 = Math.min(Z(i3, o3.medal), g3 - Z(i3, 6)), S3 = t2.add(new W(i3, { dir: `row`, align: `center`, pad: [0, 0, 0, m3 + c3] })), C3 = Du.map(z.element), w3 = qa(Q(i3, o3.elFs)), T3 = Z(i3, o3.elIc), E2 = g3 - T3 - Z(i3, 4), D3 = C3.some((e5) => co(`${eo(800)} ${w3}px ${za}`, e5) / i3.k > E2);
    Du.forEach((e5, t3) => {
      let n3 = S3.add(new W(i3, { w: g3, dir: D3 ? `col` : `row`, align: `center`, justify: `center`, gap: Z(i3, D3 ? 2 : 4) }));
      n3.add(new mc(i3, {}, `icon/tinh-phach-${e5}`, T3));
      let r3 = n3.add(new q(i3, {}, { px: w3, weight: 800, color: G.title, align: `center` }, 1.2, 0, C3[t3]));
      D3 && r3.setWrap(Math.floor(g3));
    }), Ou.forEach((e5, a4) => {
      let u4 = t2.add(new W(i3, { dir: `row`, align: `center`, gap: c3, h: _3 })), f4 = u4.add(Nc(i3, { w: m3, h: Z(i3, o3.plate[1]), gap: 1, shrink: 0, pad: [2, 2] }));
      f4.add(new mc(i3, {}, `icon/bi-tich-kim-${e5.role}`, Z(i3, o3.roleIc)));
      let p4 = f4.add(new q(i3, {}, { px: l3, weight: 800, color: G.title, align: `center` }, 1.1, 2, d3[a4]));
      uo(p4, l3, m3 - 4, 0.8), p4.setWrap(m3 - 4);
      let y3 = u4.add(new W(i3, { w: h3, h: _3, shrink: 0 }));
      y3.add(ke2(i3, h3, v3, Z(i3, o3.keH))), e5.list.forEach((e6, t3) => {
        let a5 = s3.lv[e6.id] ?? 0, c4 = y3.add(new Sc(i3, {}, x3, { name: z.congPhap(e6.id), tone: Us[e6.el], color: ae[e6.el].color, glyph: qs(e6.id), on: a5 > 0, tier: a5 >= 12 ? 2 : +(a5 > 0), sel: r2.sel === e6.id, dot: !a5 && (r2.own[e6.id] ?? 0) > 0 && !r2.free, label: a5 ? `${a5}/12` : void 0 }, () => {
          n2 = e6.id, b2();
        }));
        c4.rkStyle(Q(i3, o3.rk), [0, Z(i3, 5)], `#ffffff`), c4.at(g3 * (t3 + 0.5), v3);
      });
    });
    let O3 = t2.add(new W(i3, { dir: `row`, align: `center`, gap: Z(i3, 14), pad: [Z(i3, 6), 0, 0, Z(i3, 8)] })), k3 = a3 - Z(i3, o3.detMedal) - Z(i3, 22), ee3 = r2.d;
    O3.add(new Sc(i3, {}, Z(i3, o3.detMedal), { name: z.congPhap(ee3.id), shape: r2.slotOf >= 0 ? `h` : `r`, tone: Us[ee3.el], glyph: qs(r2.sel), on: r2.lv > 0, tier: +(r2.lv > 0) }));
    let A3 = O3.add(new W(i3, { dir: `col`, align: `start`, gap: Z(i3, 3), grow: 1, shrink: 1 }));
    A3.add(new q(i3, {}, { px: Q(i3, o3.detName), weight: 900, color: G.title }, 1.2, 0, z.congPhap(ee3.id))).setWrap(k3), A3.add(new q(i3, {}, { px: Q(i3, o3.detSub), weight: 700, color: G.body }, 1.3, 0, `${z.cpRole(ee3.role)} · ${z.element(ee3.el)} · ${se2()}`)).setWrap(k3), r2.books && r2.lv && A3.add(new q(i3, {}, { px: Q(i3, o3.detSub), weight: 600, color: G.sub }, 1.3, 0, F(`ui.cp.books`, { n: r2.books }))).setWrap(k3);
    let j3 = t2.add(new W(i3, { dir: `col`, align: `stretch`, pad: [Z(i3, 4), 0, 0, 0] }));
    ie2(j3, i3, o3) || t2.remove(j3), i3.dirty();
  }
  function je2(t2) {
    let n3 = bu[X() ? `m` : `d`], i3 = r2.sel, a3 = r2.d, o3 = r2.lv, s3 = r2.tier, c3 = se2();
    Yl(e3.w.scene, t2, { name: F(`ui.cp.quyet`, { name: z.quyetName(i3) }), ...n3.box }, (e4, t3, r3) => {
      let l3 = e4.add(new W(t3, { dir: `row`, align: `center`, gap: Z(t3, n3.box.gap + 6) }));
      l3.add(new Sc(t3, {}, Z(t3, n3.medal), { name: z.congPhap(i3), shape: `h`, tone: Us[a3.el], glyph: qs(i3), on: o3 > 0, tier: o3 > 0 ? Au(o3) : 0 }));
      let u3 = l3.add(new W(t3, { dir: `col`, align: `start`, gap: Z(t3, 2), grow: 1, shrink: 1 })), d3 = r3 - Z(t3, n3.medal + n3.box.gap + 6);
      u3.add(new q(t3, {}, { px: Q(t3, n3.name), weight: 900, color: G.title }, 1.2, 0, z.congPhap(i3))).setWrap(d3), u3.add(new q(t3, {}, { px: Q(t3, n3.sub), weight: 600, color: G.body }, 1.3, 0, c3)).setWrap(d3);
      for (let a4 of [1, 2, 3]) {
        let o4 = s3 >= a4, c4 = e4.add(new W(t3, { dir: `row`, align: `center`, gap: Z(t3, n3.box.gap + 4) })), l4 = c4.add(new U(t3, { w: Z(t3, n3.badge), h: Z(t3, n3.badge), dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `cp-qb-${o4}`, o4 ? { r: $a.pill, fill: [[0, `#fff3b0`], [1, `#f2c23a`]], drop: [[1, 3, `rgba(120,80,0,0.3)`]] } : { r: $a.pill, fill: [[0, `#ffffff`], [1, `#e3eaf4`]], drop: [[1, 3, `rgba(40,60,100,0.22)`]] }));
        l4.add(new q(t3, {}, { px: Q(t3, n3.badge * 0.42), weight: 900, color: G.title }, 1, 0, [`I`, `II`, `III`][a4 - 1])), o4 && l4.add(new U(t3, { abs: { r: -Z(t3, 4), b: -Z(t3, 2) }, w: Z(t3, n3.check), h: Z(t3, n3.check), dir: `row`, align: `center`, justify: `center` }, `cp-q-ok2`, { r: $a.pill, border: [1.5, `#ffffff`], fill: H.jade500 })).add(new K(t3, Z(t3, n3.check * 0.62), `check-mark`, `#ffffff`));
        let u4 = c4.add(new W(t3, { dir: `col`, align: `start`, gap: Z(t3, 1), grow: 1, shrink: 1 })), d4 = r3 - Z(t3, n3.badge + n3.box.gap + 4);
        u4.add(new q(t3, {}, { px: Q(t3, n3.tt), weight: 900, color: o4 ? G.title : G.body }, 1.2, 0, F(`ui.cp.tier${a4}`, { n: Ut[a4 - 1] ?? 0 }))).setWrap(d4);
        let f3 = Tu(i3, a4);
        f3 && u4.add(new q(t3, {}, { px: Q(t3, n3.td), weight: 600, color: o4 ? G.body : G.sub }, 1.3, 0, f3)).setWrap(d4);
      }
    });
  }
  function Me2() {
    if (!p2) return;
    for (let e4 of m2) e4();
    let t2 = r2.cp;
    [0, 1, 2].forEach((n3) => {
      let i3 = u2[n3], a3 = d2[n3], o3 = t2.on[n3] ?? ``, s3 = n3 < r2.slots;
      if (!i3 || !a3) return;
      o3 ? i3.set({ name: `${ku(n3)} · ${z.congPhap(o3)}`, shape: `h`, tone: Us[Le[o3].el], glyph: qs(o3), on: true, tier: n3 === 0 ? Au(t2.lv[o3] ?? 0) : 1, sel: r2.sel === o3, lock: false, label: `${t2.lv[o3] ?? 0}/12`, color: void 0, pulse: c2[o3] ?? 0 }) : i3.set({ name: s3 ? `${ku(n3)} · ${F(`ui.cp.emptySlot`)}` : F(`ui.cp.slotLock`, { level: ta(Vt[n3]) }), shape: `h`, on: false, tier: 0, glyph: void 0, sel: false, lock: !s3, label: s3 ? `+` : void 0 });
      let l3 = !!g2, f3 = !!o3 && n3 > 0 && an(t2.on, n3), p3 = `${Oi.locale}|${ku(n3)}|${f3}|${l3}`, m3 = a3;
      if (m3.sig !== p3 && l3 && (m3.sig = p3, a3.clear(), ve2(a3, n3, f3)), m3.sig !== p3) {
        m3.sig = p3, a3.clear();
        let t3 = a3.add(new U(e3.r, { dir: `row`, align: `center`, pad: L.narrow ? [1, 7] : [2, 10] }, n3 === 0 ? `cp-slot-main` : `cp-slot-sub`, n3 === 0 ? { r: $a.pill, fill: [[0, H.gold200], [1, H.gold400]], drop: [[1, 2, `rgba(120,80,0,0.3)`]] } : { r: $a.pill, fill: [[0, `#fffdf5`], [1, `#f1e6c8`]], drop: [[1, 2, `rgba(60,70,90,0.25)`]] }));
        t3.add(new q(e3.r, {}, { px: e3.r.fs(L.narrow ? `xs` : `sm`), weight: 800, color: G.title }, 1.3, 0, ku(n3))), f3 && t3.add(new q(e3.r, {}, { px: e3.r.fs(`xs`), weight: 900, color: G.up }, 1.3, 0, ` · ${F(`ui.cp.sinh`)}`));
      }
      a3.measure(), a3.lay.abs = { x: Math.round(i3.lay.abs.x + i3.B / 2 - a3.mw / 2), y: l3 ? Math.round((m3.cy ?? 0) - a3.mh / 2) : a3.lay.abs.y };
    }), ye2();
    for (let e4 of Te) {
      let n3 = t2.lv[e4.id] ?? 0;
      f2[e4.id]?.set({ name: z.congPhap(e4.id), on: n3 > 0, tier: n3 >= 12 ? 2 : +(n3 > 0), sel: r2.sel === e4.id, dot: !n3 && (r2.own[e4.id] ?? 0) > 0 && !r2.free, label: n3 ? `${n3}/12` : void 0, pulse: c2[e4.id] ?? 0 });
    }
  }
  function Ne2(e4, t2) {
    if (r2.lock) return sl(e4, t2, r2.lock);
    let n3 = Ke(r2.sel);
    if (!r2.lv) return Fe2(e4, t2);
    if (r2.atCap) {
      e4.add(kc(t2)), e4.add(zl(t2));
      return;
    }
    let a3 = [z.item(Ot), r2.kv, r2.c.kinhVan], o3 = [F(`ui.money.linhThach`), r2.linh, r2.c.linhThach], s3 = [z.item(n3), r2.books + r2.van, r2.c.dupes], { mats: c3, acts: l3 } = Kl(e4, t2), u3 = (e5) => L.narrow && !L.short ? Ro(new Ao(t2, {}, { ...e5, compact: true, size: 20, fs: `xs` })) : Ql(t2, e5);
    if (c3.add(u3({ item: Ot, have: r2.kv, need: r2.c.kinhVan, go: Il })), c3.add(u3({ cur: `linhThach`, have: r2.linh, need: r2.c.linhThach })), r2.c.dupes && c3.add(u3({ item: n3, have: r2.books + r2.van, need: r2.c.dupes })), (!L.narrow || L.short) && l3.add(kc(t2)), r2.ups >= 2) {
      let e5 = l3.add(new J(t2, {}, { size: L.ctl, variant: `line`, icon: `upgrade`, busy: i2.at(`${r2.sel}:${r2.ups}`), disabled: S2(), reason: C2(), text: F(`ui.cp.upN`, { n: r2.ups }) }, () => Pe2(e5)));
      L.narrow || (au(e5, t2), e5.lay.minW = 120);
    }
    l3.add(new J(t2, {}, { size: L.ctl, variant: `success`, icon: `upgrade`, busy: i2.at(`${r2.sel}:1`), disabled: S2() || !r2.can, reason: C2() || (r2.can ? void 0 : Zl(Ma(a3, o3, s3))), text: Ts(a3, o3, s3) || F(`ui.cp.up`, { n: r2.lv + 1 }) }, () => D2()));
  }
  function Pe2(t2) {
    if (S2() || r2.ups < 2) return;
    let c3 = r2.sel, l3 = r2.lv, u3 = r2.ups, d3 = l3 + u3, f3 = R.realm ?? 0, p3 = Gt(f3), m3 = Ke(c3), h3 = { kinhVan: 0, linhThach: 0, dupes: 0 };
    for (let e4 = 1; e4 <= u3; e4++) {
      let t3 = Nt(l3 + e4);
      h3.kinhVan += t3.kinhVan, h3.linhThach += t3.linhThach, h3.dupes += t3.dupes;
    }
    let g3 = [{ item: Ot, have: r2.kv, need: h3.kinhVan }, { cur: `linhThach`, have: r2.linh, need: h3.linhThach }], _3 = Math.min(r2.books, h3.dupes), v3 = h3.dupes - _3;
    _3 && g3.push({ item: m3, have: r2.books, need: _3 }), v3 && g3.push({ item: ge, have: r2.van, need: v3 });
    let y3 = [...r2.keys], b3 = Ft(c3, l3, [c3], 0), x3 = Ft(c3, d3, [c3], 0);
    Gl(e3.w.scene, go(t2), { title: z.congPhap(c3), icon: `cong-phap`, n: u3, from: F(`ui.cp.layer`, { n: l3, max: 12 }), to: F(`ui.cp.layer`, { n: d3, max: 12 }), action: F(`ui.cp.upN`, { n: u3 }), costs: g3, pending: i2, valid: () => {
      let e4 = R.inventory ?? [], t3 = rr(e4, m3), r3 = rr(e4, ge);
      return (n2 ?? R.tuLuyen?.cp?.on[0] ?? Te[0].id) === c3 && (R.tuLuyen?.cp?.lv[c3] ?? 0) === l3 && (R.realm ?? 0) === f3 && Gt(R.realm ?? 0) === p3 && l3 > 0 && d3 <= Math.min(12, p3) && !Ca(`cpUp`) && !a2.on && !o2.on && !s2.on && rr(e4, `kinhVan`) >= h3.kinhVan && (R.linhThach ?? 0) >= h3.linhThach && t3 + r3 >= h3.dupes && Math.min(t3, h3.dupes) === _3 && r3 >= v3;
    }, gainsHead: F(`ui.cp.asMain`), gains: y3.map((e4) => ({ icon: as(e4), label: Aa(e4), value: V(e4, b3[e4] ?? 0), next: V(e4, x3[e4] ?? 0) })), run: () => D2(u3) });
  }
  function Fe2(e4, t2) {
    let i3 = r2.sel, o3 = Ke(i3), s3 = !r2.free && !r2.books;
    r2.free || e4.add(Hl(t2, { item: o3, have: r2.books, need: 1 })), e4.add(kc(t2));
    let c3 = e4.add(new J(t2, {}, { size: L.ctl, variant: `primary`, icon: `cong-phap`, busy: a2.at(i3), disabled: S2() || !!r2.lock || s3, reason: r2.lock || C2() || (s3 ? Zl(Ia(z.item(o3), r2.books, 1)) : void 0), text: r2.free ? F(`ui.cp.newLearnFree`) : F(`ui.cp.learnName`, { name: z.congPhap(r2.sel) }) }, () => O2(i3)));
    r2.free && As(c3, `cpLearn`, () => !!n2 && !S2());
  }
  function Ie2() {
    if (Me2(), ee2?.c.active) {
      let t3 = JSON.stringify([Oi.locale, r2.tpow]);
      ee2.sig !== t3 && (ee2.sig = t3, ee2.clear(), ee2.add(k2(e3.r)));
    }
    let t2 = JSON.stringify([Oi.locale, r2.sel, r2.cp, r2.slots, r2.cap, r2.books, r2.gain, r2.tpow, r2.root, r2.lock, o2.on, a2.on, i2.on, i2.key, s2.on, s2.key]), n3 = JSON.stringify([t2, r2.kv, r2.van, Vl(r2.linh, r2.c.linhThach), r2.can, r2.ups, i2.on, a2.on]);
    if (_u()) {
      let t3 = JSON.stringify([n3, r2.learned]);
      P2.sync(t3, t3, r2.sel), e3.setFoot(t3, L.narrow ? we2 : null), y2 && Oe2() !== Ee2 && Ae2();
      return;
    }
    P2.sync(t2, JSON.stringify([t2, r2.learned]), r2.sel), e3.setFoot(n3, !r2.lock && r2.lv >= 12 ? null : Ne2);
  }
  e3.w.scene.data.set(`cp`, { shelf: () => De2(P2), quyet: () => je2(P2), total: () => re2(P2) }), e3.watch(() => {
    Oi.locale;
    let e4 = zu(n2);
    i2.on, i2.key, a2.on, o2.on, s2.on, s2.key;
    let u3 = { ...e4.cp.lv };
    if (l2) for (let [e5, t2] of Object.entries(u3)) t2 > (l2[e5] ?? 0) && (c2 = { ...c2, [e5]: (c2[e5] ?? 0) + 1 });
    l2 = u3, r2 = e4, t(Ie2);
  });
}
var Vu = () => !L.short, Hu = () => Vu() && !X() && !Al() && !L.narrow, Uu = (e3) => X() || L.narrow ? Cl(e3) : { icon: Z(e3, 30), label: Q(e3, 18.5), value: Q(e3, 19.5) };
function Wu(e3, t2, n2 = 10) {
  return new fo(e3, { h: L.narrow ? 22 : 28 }, (e4, r2, i2, a2) => {
    let o2 = a2 / 2, s2 = 12 * r2, c2 = i2 - 12 * r2, l2 = (e5) => s2 + (c2 - s2) * (e5 - 1) / Math.max(1, n2 - 1);
    e4.strokeStyle = H.sky300, e4.lineWidth = 3 * r2, e4.beginPath(), e4.moveTo(s2, o2), e4.lineTo(c2, o2), e4.stroke(), t2 > 1 && (e4.strokeStyle = H.jade500, e4.beginPath(), e4.moveTo(s2, o2), e4.lineTo(l2(Math.min(t2, n2)), o2), e4.stroke());
    for (let i3 = 1; i3 <= n2; i3++) {
      let n3 = l2(i3), s3 = t2 >= i3;
      if (Vr.includes(i3)) {
        let t3 = a2 * 0.46;
        e4.beginPath();
        for (let r3 = 0; r3 < 6; r3++) {
          let i5 = Math.PI / 6 + r3 * Math.PI / 3;
          e4[r3 ? `lineTo` : `moveTo`](n3 + t3 * Math.cos(i5), o2 + t3 * Math.sin(i5));
        }
        e4.closePath();
        let i4 = e4.createLinearGradient(0, o2 - t3, 0, o2 + t3);
        i4.addColorStop(0, `#fff1a8`), i4.addColorStop(1, s3 ? `#e8a91f` : `#f1d27a`), e4.fillStyle = i4, e4.fill(), e4.strokeStyle = `#8a5a00`, e4.lineWidth = 1.5 * r2, e4.stroke();
      } else {
        let t3 = a2 * 0.26;
        e4.beginPath(), e4.arc(n3, o2, t3, 0, Math.PI * 2), e4.fillStyle = s3 ? H.jade500 : `#ffffff`, e4.fill(), e4.strokeStyle = s3 ? H.jade700 : H.sky400, e4.lineWidth = 1.5 * r2, e4.stroke();
      }
    }
  });
}
var Gu = -108 * Math.PI / 180, Ku = (e3) => {
  let t2 = Gu + e3 * Math.PI / 5;
  return { x: 50 + 35.6 * Math.cos(t2), y: 50 + 35.6 * Math.sin(t2) };
}, qu = 0.89, Ju = 40, Yu = (e3 = Date.now()) => xi(e3) ? [...Si.map((e4) => F(`ui.weekday.${Me(e4)}`)), ...new Set(Si.map(ke))].join(` · `) : F(`ui.thiDau.locked`, { day: 7 });
function Xu() {
  let e3 = R.sect ?? `thaiHu`, t2 = me[e3], n2 = R.tuLuyen?.mt ?? 0, r2 = Jr(R.realm ?? 0), i2 = Gr(n2 + 1), a2 = Fi(Ne), o2 = n2 >= 10, s2 = !o2 && n2 >= r2, c2 = R.linhThach ?? 0, l2 = !o2 && !s2 && a2 >= i2.pages && c2 >= i2.linhThach, u2 = R.tuLuyen?.mq, d2 = qr(e3, n2, u2), f2 = o2 ? null : qr(e3, n2 + 1, u2);
  return { sect: e3, book: t2, lv: n2, cap: r2, c: i2, pages: a2, maxed: o2, capped: s2, lt: c2, can: l2, mq: u2, cur: d2, nxt: f2, keys: [.../* @__PURE__ */ new Set([...Object.keys(d2), ...Object.keys(f2 ?? {})])], nextOf: (e4) => _c(d2, f2, e4), art: Di(`icon/mat-tich-${e3}`) ? `mat-tich-${e3}` : `spell-book`, lock: Ca(`mtUp`) };
}
function Zu(e3) {
  let n2 = t(() => Xu()), r2 = 0, i2 = -1, a2 = e3.pending(), o2 = e3.pending(), s2 = () => a2.on || o2.on, c2 = [], l2 = null, u2 = 0, d2 = null, f2 = [], p2 = Vs({ mods: () => qr(R.sect ?? `thaiHu`, R.tuLuyen?.mt ?? 0, R.tuLuyen?.mq), main: () => ({ lv: R.tuLuyen?.mt ?? 0 }), headOf: (e4, t2) => t2.lv > e4.lv ? F(`ui.tlfb.head.layer`, { name: z.matTich(n2.sect), lv: t2.lv }) : `` }), m2 = () => {
    if (s2() || n2.lock) return;
    let e4 = n2.lv;
    a2.run(() => {
      p2.arm(), B(`mtUp`, {});
    }, { key: `${n2.sect}:${e4}`, until: () => (R.tuLuyen?.mt ?? 0) !== e4, then: p2.then });
  }, h2 = (e4, t2 = {}) => new pc(e4, { icon: ia.matTich, what: fc(`matTich`), total: Ms(`matTich`), sys: `matTich` }, t2), g2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch` })) : null, _2 = null, v2 = (t2, n3) => {
    t2 < 0 || (_2 = yo(e3.w.scene, go(n3), (e4, n4, r3) => {
      e4.lay.gap = 8, D2(e4, r3, t2);
    }, { width: 380, place: `side`, zoom: X() ? 1.3 : 1 }));
  }, y2 = null, b2 = e3.host.add(new gc(e3.w, {}, { noSep: true, get sideW() {
    return L.mid || !Vu() ? void 0 : 400;
  }, acts: (e4, t2) => L.narrow || !Vu() || n2.lock || n2.capped || n2.maxed ? false : (N2(e4, t2), true), stage(t2, r3, i3, a3) {
    u2 = r3, c2 = [], f2 = [], y2 = null;
    let o3 = new uc(() => l2?.update(`${p3()}|${++s3}`), () => !!l2?.c.active), s3 = 0, p3 = () => `${n2.lv}|${n2.art}`;
    l2 = t2.add(new fo(e3.r, { abs: { x: 0, y: 0 }, w: r3, h: r3 }, (e4, t3, i4) => {
      let a4 = i4 / 100;
      Vu() || el(e4, i4 / 2, i4 / 2, i4 / 2, al.matTich);
      let s4 = o3.get(Ti(Ei(`art/mat-tich-do`) ? `art/mat-tich-do` : `art/luyen-the-do`));
      s4 && (e4.save(), e4.shadowColor = `rgba(20, 30, 60, 0.3)`, e4.shadowOffsetY = 3 * t3, cc(e4, s4, 5.5 * a4, 5.5 * a4, 89 * a4, 89 * a4), e4.restore());
      let c3 = qu * Ju * a4, l3 = (n3, r4, o4, s5 = 1, l4 = 0, u4 = -Math.PI / 2) => {
        e4.save(), e4.globalAlpha = r4, e4.strokeStyle = n3, e4.lineWidth = o4 * a4, e4.lineCap = `round`, l4 && (e4.shadowColor = n3, e4.shadowBlur = l4 * t3), e4.beginPath(), e4.arc(i4 / 2, i4 / 2, c3, u4, u4 + Math.PI * 2 * s5), e4.stroke(), e4.restore();
      };
      l3(H.navy900, 0.16, 2), l3(H.gold500, 0.75, 0.6), n2.lv > 0 && l3(H.gold400, 0.9, 2.2, n2.lv / 10, 1.2, Gu);
      let u3 = Math.min(r3 * 0.3, 200) * t3, d3 = (i4 - u3) / 2, f3 = o3.get(Ac(n2.art));
      f3 && (n2.lv > 0 ? ($s(e4, f3, d3, d3, u3, u3, `rgba(242, 177, 52, 0.75)`, 12 * t3), cc(e4, f3, d3, d3, u3, u3)) : lc(e4, d3, d3, u3, u3, `saturate(0.4) brightness(0.95)`, (e5, t4, n3) => cc(e5, f3, 0, 0, t4, n3)));
    }, 16)), L.touch && (l2.maxRasterK = 2), l2.update(p3());
    for (let n3 = 0; n3 < 10; n3++) {
      let i4 = n3 + 1, a4 = Cc(i4), o4 = Ku(i4), s4 = t2.add(new Sc(e3.r, {}, r3 * (L.narrow ? a4 >= 0 ? 0.18 : 0.11 : a4 >= 0 ? 0.26 : 0.15), { name: `` }, (e4) => v2(a4, e4)));
      s4.at(o4.x / 100 * r3, o4.y / 100 * r3), c2.push(s4), a4 >= 0 && L.narrow;
    }
    if (d2 = null, Vu() || (d2 = t2.add(new W(e3.r, { abs: { x: 0, y: r3 * 0.9 }, w: r3, dir: `row`, justify: `center` })).add(new q(e3.r, {}, { px: e3.r.fs(`xl`), weight: 900, color: `#ffffff`, halo: H.navy900, stroke: 4, shadowY: 0 }, 1.1, 0, ``))), Hu()) {
      let n3 = (a3 - r3) / 2, i4 = n3 >= Z(e3.r, 84), o4 = Z(e3.r, i4 ? 80 : 56);
      y2 = t2.add(new W(e3.r, { abs: { x: 0, y: Math.round(r3 + Math.min(Z(e3.r, 6), n3 - o4)) }, w: r3, dir: `col`, align: `center` })), y2.full = i4;
    }
    O2();
  }, detail: w2, brief: w2 }));
  function x2(e4, t2) {
    let r3 = Vu() && (X() || !L.narrow), i3 = r3 ? e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 6 : 14), pad: [Z(t2, X() ? 2 : 8), 0] })) : e4.add(new wo(t2, {}, { bare: true, label: F(`ui.char.stats`), icon: `upgrade`, tone: H.jade600 })).rows.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4, pad: [6, 0] }));
    r3 && i3.add(p2.strip(t2));
    for (let e5 of n2.keys) p2.row(e5, i3.add(new rc(t2, {}, { icon: rs[e5] ?? rs[e5.replace(/Pct$/, ``)], emphasis: true, label: Aa(e5), value: V(e5, n2.cur[e5] ?? 0), ...r3 && n2.nxt && n2.nextOf(e5) ? { inc: V(e5, (n2.nxt[e5] ?? 0) - (n2.cur[e5] ?? 0)) } : { next: n2.nextOf(e5) }, tip: () => ns(e5), px: r3 ? Uu(t2) : void 0 })));
    n2.lv || i3.add(Y(t2, F(`ui.mt.empty`), { fs: `xs`, c: G.sub, wrap: true }));
  }
  function S2(e4, t2) {
    let r3 = L.narrow ? 52 : 64;
    wl(e4, t2, { lead: new mc(t2, {}, n2.art, r3, n2.lv > 0 ? { glow: `rgba(255, 196, 60, 0.55)` } : { filter: `saturate(0.4) brightness(0.95)` }), kicker: F(`ui.mt.label`, { sect: z.sect(n2.sect) }), name: z.matTich(n2.sect), sub: n2.maxed ? F(`ui.mt.done`) : F(`ui.mt.tier`, { n: n2.lv, max: 10, cap: n2.cap }), tail: new Co(t2, {}, z.matTich(n2.sect), [[`spell-book`, z.matTichLore(n2.sect)]]) }), e4.add(Wu(t2, n2.lv));
  }
  function C2(e4, t2) {
    n2.capped && e4.add(Y(t2, F(`ui.mt.previewAfter`, { realm: z.realm(n2.lv + 1) }), { fs: `xs`, c: G.warn, wrap: true })), x2(e4, t2);
    let r3 = Vr.findIndex((e5) => e5 > n2.lv);
    if (r3 >= 0) {
      let i3 = e4.add(new U(t2, { dir: `col`, align: `stretch`, gap: 5, pad: [7, 10] }, `mt-quyet-next`, { r: $a.lg, fill: H.gold100 })), a3 = X() && Vu(), o3 = a3 ? new q(t2, {}, { px: Q(t2, 12.2), weight: 800, color: G.up }, 1.2, 0, `${F(`ui.mt.quyetAt`, { n: Vr[r3] })} · ${oc(n2.book.quyet[r3]?.mods ?? {})}`) : nc(t2, [[F(`ui.mt.quyetAt`, { n: Vr[r3] }), { fs: `md`, w: 700, c: G.body }], [` · ${oc(n2.book.quyet[r3]?.mods ?? {})}`, { fs: `md`, w: 800, c: G.up }]]), s3 = i3.add(new Bo(t2, { pad: 0 }, { lead: new Sc(t2, {}, a3 ? Z(t2, 29) : L.narrow ? 36 : 44, { name: ``, shape: `h`, icon: `spell-book`, on: true, tier: 1 }), title: z.matTichQuyet(n2.sect, r3), subNode: o3, wrap: true, chevron: true }, () => v2(r3, s3)));
      s3.ti.style({ px: a3 ? Q(t2, 12.4) : t2.fs(L.short ? `xl` : `md`), weight: 800, color: G.title });
    }
  }
  function w2(e4, t2) {
    if (Vu() && (X() || !L.narrow)) {
      Hu() ? e4.add(h2(t2)) : T2(e4, t2), C2(e4, t2);
      return;
    }
    S2(e4, t2), C2(e4, t2), E2(e4, t2);
  }
  function T2(e4, t2) {
    let r3 = X() ? 1 : 1.3, i3 = new mc(t2, {}, n2.art, Z(t2, 47 * r3), n2.lv > 0 ? { glow: `rgba(255, 196, 60, 0.55)` } : { filter: `saturate(0.4) brightness(0.95)` }), a3 = wl(e4, t2, { lead: i3, kicker: ``, name: z.matTich(n2.sect), px: { name: Q(t2, 19 * r3) }, tail: new Lo(t2, { shrink: 0 }, z.matTich(n2.sect), [[`spell-book`, z.matTichLore(n2.sect)]], Z(t2, 25 * r3)) });
    a3.add(Y(t2, F(`ui.mt.label`, { sect: z.sect(n2.sect) }), { fs: `sm`, w: 600, c: G.body, wrap: true })).style({ px: Q(t2, 11 * r3) }), a3.add(Y(t2, n2.maxed ? F(`ui.mt.done`) : F(`ui.mt.tier`, { n: n2.lv, max: 10, cap: n2.cap }), { fs: `sm`, w: 600, c: G.body, wrap: true })).style({ px: Q(t2, 11 * r3) });
  }
  function E2(t2, r3) {
    let i3 = t2.add(new wo(r3, {}, { bare: true, label: F(`ui.mt.source`), icon: `crossed-swords`, tone: H.rose600 })), a3 = !xi(Date.now()), o3 = F(`ui.thiDau.locked`, { day: 7 }), s3 = i3.rows.add(new Bo(r3, {}, { icon: `crossed-swords`, title: F(`ui.thiDau.title`), sub: a3 ? o3 : F(`ui.r2lc.mtSrc`, { when: Yu(), n: I(n2.pages) }), wrap: a3 }));
    s3.onTap(() => po(e3.w.scene, go(s3), F(`ui.thiDau.title`), a3 ? o3 : F(`ui.mt.sourceSub`, { n: I(n2.pages) }))), s3.trail.add(new J(r3, {}, { size: L.row, variant: `line`, icon: `calendar`, text: F(`ui.mt.goThiDau`) }, () => qi(`thiDau`, true)));
  }
  function D2(e4, t2, r3) {
    let i3 = Vr[r3], a3 = n2.lv >= i3, c3 = R.tuLuyen?.mq?.[r3] ?? 0, l3 = Rr(n2.sect, r3);
    wl(e4, t2, { lead: new Sc(t2, {}, L.narrow ? 52 : 64, { name: z.matTichQuyet(n2.sect, r3), shape: `h`, icon: `spell-book`, on: a3, tier: +!!a3, lock: !a3 && i3 > n2.cap }), kicker: `${z.matTich(n2.sect)} · ${F(`ui.cp.layer`, { n: n2.lv, max: 10 })}`, name: z.matTichQuyet(n2.sect, r3, a3 ? c3 : 0), sub: `${F(`ui.mt.quyet`)} ${r3 + 1}/${Vr.length} · ${F(`ui.mt.quyetAt`, { n: i3 })}`, subColor: a3 ? G.up : G.body }), e4.add(Wu(t2, Math.min(n2.lv, i3), i3));
    let u3 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.mt.quyetPick`), icon: `spell-book`, tone: H.gold600 }));
    l3.forEach((e5, l4) => {
      let d3 = new W(t2, { dir: `col`, align: `stretch`, gap: 4 });
      for (let n3 of Object.keys(e5.mods)) d3.add(new rc(t2, {}, { icon: rs[n3] ?? rs[n3.replace(/Pct$/, ``)], label: Aa(n3), value: V(n3, e5.mods[n3] ?? 0), emphasis: true, tone: a3 && c3 === l4 ? `success` : void 0 }));
      let f3 = u3.rows.add(new Bo(t2, { pad: [8, 0] }, { title: z.matTichQuyet(n2.sect, r3, l4), highlight: a3 && c3 === l4, muted: !a3, subNode: d3, wrap: true }));
      f3.ti.style({ px: t2.fs(`lg`), weight: 800 }), a3 ? f3.trail.add(c3 === l4 ? new K(t2, 16, `check-mark`) : new J(t2, {}, { size: L.row, variant: `gold`, icon: `spell-book`, text: F(`ui.mt.pick`), busy: o2.at(`${r3}:${l4}`), disabled: s2() || !!n2.lock, reason: n2.lock || (s2() ? F(`ui.kit.loadLate`) : void 0) }, () => {
        s2() || n2.lock || (_2 && ho(_2), o2.run(() => {
          p2.arm(), B(`mtQuyet`, { i: r3, t: l4 });
        }, { key: `${r3}:${l4}`, until: () => (R.tuLuyen?.mq?.[r3] ?? 0) === l4, then: p2.then }));
      })) : i3 > n2.cap && f3.trail.add(new K(t2, 16, `padlock`));
    }), a3 || e4.add(Y(t2, F(`ui.mt.quyetAlt`), { fs: `sm`, c: G.body, wrap: true }));
  }
  function O2() {
    if (u2) {
      if (c2.forEach((e4, t2) => {
        let i3 = t2 + 1, a3 = Cc(i3), o3 = i3 > n2.cap && n2.lv < i3, s3 = n2.lv === i3 ? r2 : 0;
        a3 >= 0 ? e4.set({ name: z.matTichQuyet(n2.sect, a3), shape: `h`, icon: `spell-book`, on: n2.lv >= i3, tier: n2.lv >= i3 ? 2 : 0, lock: o3, label: String(i3), pulse: s3, big: true }) : e4.set({ name: F(`ui.mt.quyetAt`, { n: i3 }), glyph: `icon/mat-tich-trang`, on: n2.lv >= i3, tier: +(n2.lv >= i3), lock: o3, can: i3 === n2.lv + 1 && n2.can, pulse: s3, label: String(i3) });
      }), f2.forEach((e4, t2) => {
        if (!e4?.c.active) return;
        let r3 = e4.at;
        e4.text = z.matTichQuyet(n2.sect, t2, n2.mq?.[t2] ?? 0), e4.measure(), e4.lay.abs = { x: r3[0] - e4.mw / 2, y: r3[1] - e4.mh / 2 };
      }), d2?.c.active && (d2.text = F(`ui.cp.layer`, { n: n2.lv, max: 10 })), y2?.c.active) {
        let t2 = y2, r3 = u2 >= Z(e3.r, 360), i3 = n2.maxed ? F(`ui.mt.done`) : r3 ? F(`ui.mt.tier`, { n: n2.lv, max: 10, cap: n2.cap }) : F(`ui.cp.layer`, { n: n2.lv, max: 10 }), a3 = `${Oi.locale}|${n2.sect}|${i3}`;
        if (t2.sig !== a3) {
          t2.sig = a3, y2.clear();
          let r4 = y2.add(new W(e3.r, { dir: `row`, align: `center`, gap: Z(e3.r, 10) }));
          r4.add(Zc(e3.r, [{ text: z.matTich(n2.sect), px: 28, weight: 900 }])).lay.abs = void 0, r4.add(new Lo(e3.r, { shrink: 0 }, z.matTich(n2.sect), [[`spell-book`, z.matTichLore(n2.sect)]], Z(e3.r, 30))), y2.add(Zc(e3.r, [...t2.full ? [{ text: F(`ui.mt.label`, { sect: z.sect(n2.sect) }), px: 16, weight: 700, color: G.body }] : [], { text: i3, px: 16, weight: 700, color: G.body }])).lay.abs = void 0;
        }
      }
      l2?.update(`${n2.lv}|${n2.art}`);
    }
  }
  function k2(t2, r3) {
    if (n2.lock) return sl(t2, r3, n2.lock);
    if (n2.capped) {
      Ul(t2, r3, `padlock`, F(`ui.mt.capHint`, { cap: n2.cap, realm: z.realm(n2.lv + 1) })), t2.add(zl(r3));
      return;
    }
    let i3 = [z.item(Ne), n2.pages, n2.c.pages], o3 = [F(`ui.money.linhThach`), n2.lt, n2.c.linhThach], { mats: c3, acts: l3 } = Kl(t2, r3), u3 = A2();
    if (c3.add(Hl(r3, { item: Ne, have: n2.pages, need: n2.c.pages, go: u3 ? void 0 : j2 })), c3.add(Hl(r3, { cur: `linhThach`, have: n2.lt, need: n2.c.linhThach })), (!L.narrow || L.short) && l3.add(kc(r3)), u3) {
      l3.add(gu(r3, e3.w.scene, u3, L.ctl));
      return;
    }
    l3.add(new J(r3, {}, { size: L.ctl, variant: `success`, icon: `spell-book`, busy: a2.on, disabled: s2() || !n2.can, reason: s2() ? F(`ui.kit.loadLate`) : n2.can ? void 0 : Zl(Ma(i3, o3)), text: F(`ui.mt.read`, { n: n2.lv + 1 }) }, m2));
  }
  let ee2 = () => [{ item: Ne, have: n2.pages, need: n2.c.pages }, { cur: `linhThach`, have: n2.lt, need: n2.c.linhThach }], A2 = () => n2.pages < n2.c.pages ? { ...du(Ne, j2), src: [`${F(`ui.thiDau.title`)} · ${Yu()}`] } : pu(ee2()), j2 = (t2) => hl(e3.w.scene, t2, { item: Ne, have: n2.pages, need: n2.c.pages, extra: (e4, t3, r3) => {
    let i3 = X() ? { ic: 40, tf: 14.8, sf: 11, rg: 12 } : { ic: 50, tf: 21.6, sf: 15, rg: 16 };
    Pl(t3, e4, { icon: `calendar`, title: F(`ui.mt.goThiDau`), sub: F(`ui.r2lc.mtSrc`, { when: Yu(), n: I(n2.pages) }), go: () => qi(`thiDau`, true), ic: i3.ic, tf: i3.tf, sf: i3.sf, gap: i3.rg, w: r3 / Z(t3, 1) });
  } }), M2 = (e4) => {
    let t2 = (e5) => {
      for (let n4 = e5.kids.length - 1; n4 >= 0; n4--) {
        let r3 = e5.kids[n4];
        if (r3 instanceof J) return r3;
        let i3 = t2(r3);
        if (i3) return i3;
      }
      return null;
    }, n3 = t2(e4);
    return n3?.press(() => j2(n3)), e4;
  };
  function N2(t2, r3) {
    let i3 = [z.item(Ne), n2.pages, n2.c.pages], o3 = [F(`ui.money.linhThach`), n2.lt, n2.c.linhThach], c3 = X(), l3 = t2.add(new W(r3, { dir: `col`, align: `stretch`, gap: Z(r3, c3 ? 8 : 14), grow: 1, pad: [0, 0, c3 ? 0 : Z(r3, 26), 0] })), u3 = c3 ? l3.add(new W(r3, { dir: `row`, align: `center`, gap: Z(r3, 12) })) : l3, d3 = () => c3 ? u3.add(new W(r3, { dir: `row`, justify: `center`, grow: 1, basis0: true })) : u3, f3 = c3 ? { ic: [36, 27], name: [18, 10.4], val: [19.5, 13.5], plus: [27, 18] } : void 0, p3 = (e4) => {
      let t3 = e4.kids[1]?.kids[0];
      return !c3 && t3 instanceof q && t3.style({ px: Q(r3, 17.5) }), e4;
    };
    d3().add(M2(p3(eu(r3, e3.w.scene, { item: Ne, have: n2.pages, need: n2.c.pages, slash: true, line: true }, f3)))), c3 && u3.add(new U(r3, { w: 1.5, h: Z(r3, 30) }, `tl-cost-div`, { r: 1, fill: H.sky300 }));
    let h3 = A2();
    if (d3().add(p3(eu(r3, e3.w.scene, { cur: `linhThach`, have: n2.lt, need: n2.c.linhThach, line: true, slash: !!h3 }, f3))), h3) {
      gl.add(hu(l3, r3, e3.w.scene, h3, { len: Z, lit: Q }));
      return;
    }
    let g3 = l3.add(new W(r3, { dir: `row`, justify: `center` }));
    if (c3) {
      gl.add(g3.add(Tl(r3, { text: F(`ui.mt.read`, { n: n2.lv + 1 }), busy: a2.on, disabled: s2() || !n2.can, reason: s2() ? F(`ui.kit.loadLate`) : n2.can ? void 0 : Zl(Ma(i3, o3)), costs: [{ item: Ne, have: n2.pages, need: n2.c.pages }, { cur: `linhThach`, have: n2.lt, need: n2.c.linhThach }] }, m2, { w: [342, 232], h: [60, 48], px: [24, 15.5], cpx: [21, 13], ic: [24, 16] })));
      return;
    }
    let _3 = g3.add(Bl(r3, { text: F(`ui.mt.read`, { n: n2.lv + 1 }), price: [ze.matTichTrang?.icon ?? `mat-tich-trang`, `${I(n2.c.pages)} · ${I(n2.c.linhThach)}`], busy: a2.on, disabled: s2() || !n2.can, reason: s2() ? F(`ui.kit.loadLate`) : n2.can ? void 0 : Zl(Ma(i3, o3)) }, m2));
    pl(r3, _3, 342, 60, 24, 26, 10), _3.lay.abs = void 0, gl.add(_3);
  }
  function P2() {
    if (O2(), g2?.c.active) {
      let t3 = JSON.stringify([Oi.locale, n2.lv, n2.mq]);
      g2.sig !== t3 && (g2.sig = t3, g2.clear(), g2.add(h2(e3.r)));
    }
    let t2 = JSON.stringify([Oi.locale, n2.lv, n2.cap, n2.pages, n2.mq, n2.sect, n2.lock, n2.can, a2.on, o2.on, o2.key, Vl(n2.lt, n2.c.linhThach)]);
    b2.sync(t2, t2, -1);
    let r3 = !L.narrow && Vu() && !n2.lock && !n2.capped && !n2.maxed, i3 = X() && Vu() && !n2.lock && !n2.capped && !n2.maxed;
    e3.setFoot(JSON.stringify([Oi.locale, n2.lock, n2.maxed, n2.capped, n2.lv, n2.cap, n2.pages, Vl(n2.lt, n2.c.linhThach), n2.can, a2.on, o2.on, r3, i3]), n2.maxed && !n2.lock || r3 ? null : i3 ? N2 : k2);
  }
  e3.watch(() => {
    let e4 = Xu();
    Oi.catalog, a2.on, o2.on, i2 >= 0 && e4.lv > i2 && r2++, i2 = e4.lv, n2 = e4, t(P2);
  });
}
var Qu = ve.length * 9, $u = { d: 90.8, cy: 46.9, mcy: 43.5, rm: 38.4, r0: 17, re: 31.5, md: 0.147 }, ed = (e3, t2) => {
  let n2 = (-90 + 45 * e3) * (Math.PI / 180);
  return { x: 50 + t2 * Math.cos(n2), y: $u.mcy + t2 * Math.sin(n2) };
}, td = { ox: 261.4, oy: 137.3, s: 0.644, W: 1464.8, H: 879.3 }, nd = { ox: 28, oy: 297, s: 0.361, W: 1027, H: 1505 }, rd = { ox: 28, oy: 375, s: 0.361, W: 1027, H: 1415 }, id = [[297, 375], [581, 645], [856, 957], [903, 992], [942, 1028], [1006, 1085], [1069, 1140], [1154.5, 1215], [1241, 1292], [1487, 1505], [1584, 1592], [1721, 1718], [1802, 1790]];
function ad(e3) {
  let t2 = 1;
  for (; t2 < id.length - 1 && e3 > id[t2][0]; ) t2++;
  let [n2, r2] = id[t2 - 1], [i2, a2] = id[t2];
  return r2 + (e3 - n2) * (a2 - r2) / (i2 - n2);
}
var od = 476, sd = 1095, cd = 903;
function ld(e3) {
  let t2 = R.tuLuyen?.km ?? wn(), n2 = R.tuLuyen?.cn ?? 0, r2 = R.realm ?? 0, i2 = Un(t2), a2 = Ce(Li()), o2 = R.tuLuyen?.cnMed?.day === a2 ? R.tuLuyen.cnMed.got : 0, s2 = R.inventory ?? [], c2 = rr(s2, Fe), l2 = rr(s2, mt), u2 = e3.picked ?? Math.max(0, ve.findIndex((e4, n3) => !bn(t2, n3, r2))), d2 = ve[u2], f2 = t2.n[u2] ?? 0, p2 = bn(t2, u2, r2), m2 = t2.fail ?? 0, h2 = e3.useTop && l2 > 0, g2 = En(u2, m2, h2), _2 = f2 < 9 ? jn(u2, f2) : 0, v2 = t2.free !== a2, y2 = v2 && !h2 ? 0 : 1, b2 = !p2 && n2 >= _2 && (h2 ? l2 : c2) >= y2, x2 = vn(t2, u2, r2), S2 = pn(t2, u2), C2 = ar(u2, S2), w2 = e3.canhTop && l2 > 0, T2 = C2.pills - +!!w2, E2 = ir(u2, S2, t2.b?.[u2] ?? 0, w2), D2 = R.linhThach ?? 0;
  return { km: t2, cn: n2, realm: r2, total: i2, medGot: o2, pills: c2, tops: l2, k: u2, mer: d2, n: f2, block: p2, fail: m2, top: h2, rate: g2, costCn: _2, free: v2, pillNeed: y2, can: b2, cBlock: x2, c: S2, cCost: C2, cTop: w2, cPills: T2, cRate: E2, cCan: !x2 && c2 >= T2 && D2 >= C2.linhThach, lt: D2, meditate: zi.action !== `meditate` && o2 < 60 ? ys : void 0, tal: t2.tal?.[u2], resetUsed: t2.reset === a2, lock: Ca(`kmOpen`), talOpen: e3.talOpen };
}
function ud(e3) {
  const batchPending = e3.pending(), batchThen = (t2) => v2(t2), batchCount = () => 9 - r2.n, batchReady = () => !T2() && r2.can && r2.n < 8, batchRun = () => {
    if (!r2.can || a2.on || batchPending.on) return;
    const k3 = r2.k, before = JSON.stringify(R.tuLuyen?.km);
    batchPending.run(() => {
      _2.arm(), B(`kmOpen`, { k: k3, top: r2.top, n: 9 - r2.n });
    }, { key: `${k3}:batch`, until: () => JSON.stringify(R.tuLuyen?.km) !== before, then: batchThen });
  };
  let n2 = { picked: null, useTop: false, canhTop: false, talOpen: false }, r2 = t(() => ld(n2)), i2 = r2.k, a2 = e3.pending(), o2 = e3.pending(), s2 = {}, c2 = null, l2 = null, u2 = null, d2 = null, f2 = () => r2.n < 9 && !r2.block && r2.cn < r2.costCn, p2 = () => a2.on ? F(`ui.kit.loadLate`) : r2.can ? void 0 : Zl(Ma([F(`ui.km.cn`), r2.cn, r2.costCn], [z.item(r2.top ? mt : Fe), r2.top ? r2.tops : r2.pills, r2.pillNeed])), m2 = [], h2 = null, g2 = null, _2 = Vs({ mods: () => xn(R.tuLuyen?.km), main: () => {
    let e4 = R.tuLuyen?.km;
    return { n: [...e4?.n ?? []], c: ve.map((t2, n3) => pn(e4, n3)), k: r2.k, pt: z.kmPoint(r2.mer.id, Math.min(r2.n, 8)), canh: T2(), free: r2.free && !r2.top };
  }, headOf: (e4, t2) => (t2.n[e4.k] ?? 0) > (e4.n[e4.k] ?? 0) ? F(`ui.tlfb.head.point`, { point: e4.pt }) : (t2.c[e4.k] ?? 0) > (e4.c[e4.k] ?? 0) ? F(`ui.tlfb.head.rank`, { name: F(`ui.km.canh.title`), lv: t2.c[e4.k], max: Ve.length }) : ``, fail: () => {
    let e4 = R.tuLuyen?.km;
    return (e4?.fail ?? 0) + Object.values(e4?.b ?? []).reduce((e5, t2) => e5 + (t2 ?? 0), 0);
  }, key: () => r2.k, onFail: (e4) => {
    let r3 = R.tuLuyen?.km, i3 = Math.min(r3?.fail ?? 0, 3);
    return e4.canh ? { head: F(`ui.tlfb.fail.head`, { what: `${F(`ui.km.canh.title`)} ${z.canh(e4.c[e4.k] ?? 0)}` }), lines: [F(`ui.tlfb.fail.bless`, { rate: ki(Math.round(t(() => ld(n2)).cRate * 100)) })] } : { head: F(`ui.tlfb.fail.km`, { point: e4.pt }), lines: [F(`ui.tlfb.fail.keepCn`), F(`ui.tlfb.fail.pity`, { n: 4 - i3 })], pity: [i3, 3], next: e4.free ? F(`ui.tlfb.fail.freeTomorrow`) : void 0 };
  } }), v2 = (t2) => {
    if (t2 && ne2.c.active && ne2.clear(), _2.then(t2), t2 && (fe2 = ``, x2(), L.narrow && !L.short)) {
      let t3 = e3.w.body;
      t3.restore(1e9), e3.w.scene.time.delayedCall(150, () => {
        t3.c.active && t3.max > 0 && t3.scrollTo(t3.max);
      });
    }
  }, y2 = () => {
    if (batchPending.on) return;
    let e4 = r2.k, t2 = r2.n, n3 = r2.fail, i3 = r2.top;
    a2.run(() => {
      _2.arm(), B(`kmOpen`, { k: e4, top: i3 });
    }, { key: `${e4}:open`, until: () => (R.tuLuyen?.km?.n[e4] ?? 0) !== t2 || (R.tuLuyen?.km?.fail ?? 0) !== n3, then: v2 });
  }, b2 = () => {
    let e4 = r2.k, t2 = r2.c, n3 = r2.km.b?.[r2.k] ?? 0, i3 = r2.cTop;
    a2.run(() => {
      _2.arm(), B(`kmRefine`, { k: e4, top: i3 });
    }, { key: `${e4}:refine`, until: () => pn(R.tuLuyen?.km, e4) !== t2 || (R.tuLuyen?.km?.b?.[e4] ?? 0) !== n3, then: v2 });
  }, x2 = () => {
    r2 = t(() => ld(n2)), pe2();
  }, S2 = (e4) => {
    e4 !== r2.k && (n2.talOpen = false, i2 = e4), n2.picked = e4, x2();
  }, C2 = (e4) => Zs(r2.mer.full, e4, 9), w2 = (e4) => ({ ...Object.fromEntries(Object.entries(r2.mer.full).map(([t2, n3]) => [t2, n3 * (1 + Jn.stat * Math.min(e4, 5))])), ...e4 > 5 ? gn : {} }), T2 = () => r2.n >= 9 && r2.block !== `realm`, E2 = () => r2.block === `realm` ? { opts: { text: F(`ui.tl.goRealm`), icon: `lightning-helix` }, run: () => Yi(`canhGioi`) } : T2() ? r2.cBlock ? void 0 : { opts: { text: F(`ui.km.canh.upTo`, { canh: z.canh(r2.c) }), icon: `kinh-mach`, busy: a2.at(`${r2.k}:refine`), disabled: a2.on || !r2.cCan, reason: a2.on ? F(`ui.kit.loadLate`) : r2.cCan ? void 0 : Zl(Ma([z.item(Fe), r2.pills, r2.cPills], [F(`ui.money.linhThach`), r2.lt, r2.cCost.linhThach])) }, run: b2 } : { opts: { text: F(`ui.km.open`), busy: a2.at(`${r2.k}:open`), disabled: a2.on || !r2.can, reason: p2(), price: [`chan-nguyen`, I(r2.costCn)] }, run: y2 }, D2 = () => r2.tops > 0 && r2.block !== `realm` && (T2() ? !r2.cBlock : r2.n < 9), O2 = () => r2.lock || r2.block ? null : T2() ? r2.cBlock ? null : pu([{ item: Fe, have: r2.pills, need: r2.cPills }, { item: mt, have: r2.tops, need: +!!r2.cTop }, { cur: `linhThach`, have: r2.lt, need: r2.cCost.linhThach }]) : f2() ? { name: F(`ui.km.cn`), icon: `chan-nguyen`, ways: (e4, t2) => ce2(t2), src: [F(`ui.win.activity`), F(`ui.keys.meditate`)] } : (r2.top ? r2.tops : r2.pills) < r2.pillNeed ? du(r2.top ? mt : Fe) : null;
  function k2(t2, n3) {
    let r3 = Math.min(3, ee2().length), i3 = D2(), a3 = (n4, a4) => (ad(1241 + (r3 - 1) * n4 + 20 + a4 + 94 + (i3 ? a4 / 2 + 94 : 0) + a4) - ad(cd) + 6) * t2 + Z(e3.r, 110), o3 = (rd.oy + rd.H - ad(cd)) * t2 + n3, s3 = a3(71.5, 30) > o3, c3 = s3 ? 52 : 71.5, l3 = s3 ? 14 : 30, u3 = 1241 + (r3 - 1) * c3 + 20 + l3 + 47 - 1485, d3 = u3 + l3 / 2 - 5;
    return { dy: c3, spare: o3 - a3(c3, l3), sh: (e4) => e4 < 1420 ? 0 : e4 < 1545 ? u3 : d3 };
  }
  let ee2 = () => {
    let e4 = (e5, t2, n3) => {
      let r3 = n3 === void 0 ? `` : V(e5, n3 - t2);
      return [e5, rs[e5] ?? rs[e5.replace(/Pct$/, ``)] ?? `upgrade`, Aa(e5), V(e5, t2), /[1-9]/.test(r3) ? r3 : void 0];
    };
    return T2() ? [...Object.keys(r2.mer.full), ...r2.c + 1 > 5 ? Object.keys(gn) : []].map((t2) => e4(t2, w2(r2.c)[t2] ?? 0, r2.cBlock ? void 0 : w2(r2.c + 1)[t2] ?? 0)) : Object.keys(r2.mer.full).map((t2) => e4(t2, C2(r2.n)[t2] ?? 0, r2.n < 9 ? C2(r2.n + 1)[t2] ?? 0 : void 0));
  }, A2 = () => [[`kinh-mach`, F(`ui.km.rule`)], [`team`, F(`ui.km.help`, { per: ki(vr.per * 100), max: ki(vr.per * vr.max * 100), cn: vr.cn, day: 30 })]];
  e3.bodyScroll = true;
  class j2 extends Xl {
    measure() {
      let t2 = e3.area(), n3 = L.narrow && !L.short && t2.w > 0, r3 = n3 && O2() ? Math.max(0, -k2(t2.w / nd.W, 0).spare) : 0;
      this.lay.minH = n3 ? Math.ceil(t2.y + t2.w * rd.H / rd.W + r3 + M2) : void 0, super.measure();
    }
  }
  let M2 = 0, N2 = (e4, t2) => (e4.lay.w = t2, e4.measure(), e4.arrange(e4.x, e4.y, t2, e4.mh), e4.measure(), e4.mh), P2 = [1196, 440];
  function te2(e4, t2, n3, i3, a3) {
    let o3 = ee2().length, s3 = (o3 - 1) * a3 * Math.min(1, 3 / Math.max(1, o3)), c3 = T2() ? !r2.cBlock : !r2.block, l3 = D2(), u3 = e4 ? [[1205, 1241 + s3 + 32], c3 ? [1438, 1532] : null, l3 ? [1548, 1622] : null, [1672, 1795]] : [[459, 478.5 + s3 + 20], c3 ? [620, 692] : null, l3 ? [712, 764] : null, [786, 856], [893, 975]], d3 = t2(e4 ? P2[0] : P2[1]) + n3 - i3;
    return u3.map((e5) => {
      if (!e5) return 0;
      let n4 = Math.max(0, d3 + i3 - t2(e5[0]));
      return d3 = t2(e5[1]) + n4, n4;
    });
  }
  let ne2 = e3.host.add(new j2(e3.r, (e4, t2) => re2(t2)));
  function re2(n3 = 0) {
    let i3 = e3.r;
    ne2.clear(), m2 = [], h2 = null, g2 = null, l2 = null, u2 = null;
    let a3 = e3.area(), o3 = L.narrow && !L.short, s3 = o3 ? nd : td, c3 = o3 && n3 > 0 ? { ...a3, h: Math.max(a3.h, n3 - a3.y) } : a3, d3 = ne2.add(new pc(i3, { icon: `kinh-mach`, what: fc(`kinhMach`), total: t(() => Ms(`kinhMach`)), sys: `kinhMach` }, { abs: { x: 0, y: 0 } })), f3 = ne2.add(_2.strip(i3, { abs: { x: 0, y: 0 } })), p3 = 0, v3 = 0, y3 = 0, b3 = false;
    if (o3) {
      let e4 = vl(i3, c3, s3, true);
      d3.lay.abs = { x: Math.round(c3.x), y: Math.round(c3.y) }, d3.lay.w = c3.w, d3.measure(), p3 = d3.mh, f3.shown && (v3 = N2(f3, e4.x(1020) - e4.x(62)) + Z(i3, 6));
      let t2 = c3.w / s3.W, n4 = v3 ? O2() ? v3 : te2(true, (e5) => e5 * t2, v3, Z(i3, 6), 62).at(-1) ?? 0 : 0;
      y3 = n4, Math.abs(p3 + n4 - M2) > 0.5 && (M2 = p3 + n4, b3 = true);
    }
    let x3 = o3 ? { ...c3, y: c3.y + p3, h: c3.h - p3 - y3 } : c3, S3 = vl(i3, x3, o3 ? rd : s3, o3), C3 = o3 ? 1 : s3.s / 0.75, w3 = (e4) => S3.S(e4 * C3), T3 = (e4) => S3.F(e4 * C3), E3 = S3.k * C3, D3 = o3 ? (e4) => S3.y(ad(e4)) : S3.y, ee3 = Math.max(0, S3.extra) / 2, A3 = S3.extra - ee3, j3 = o3 && O2() ? k2(x3.w / s3.W, S3.extra) : null, re3 = j3 ? Math.min(Math.max(0, j3.spare), w3(58)) : 0, ae3 = j3 ? (e4) => e4 <= cd ? D3(e4) + re3 * (e4 - s3.oy) / (cd - s3.oy) : D3(e4 + j3.sh(e4)) + re3 : o3 ? (e4) => D3(e4) + (e4 <= cd ? ee3 * (e4 - s3.oy) / (cd - s3.oy) : ee3 + A3 * (e4 - cd) / (s3.oy + s3.H - cd)) : (e4) => S3.y(e4, +(e4 >= 780)), oe3 = (e4) => o3 ? ae3(e4) : S3.y(e4, (e4 - s3.oy) / s3.H), ce3 = o3 ? S3.x : (e4) => e4 >= 1100 ? S3.xr(e4) : S3.x(e4), le3 = o3 ? 0 : -(L.narrow ? 8 : 14) + w3(4.5) - S3.x(od), ue3 = (e4) => ce3(e4) + le3 / 2;
    if (!o3) {
      let e4 = ce3(od) + le3 + w3(14);
      d3.lay.abs = { x: Math.round(e4), y: Math.round(x3.y + w3(4)) }, d3.lay.w = S3.xr(1700) - e4, d3.measure(), f3.shown && (v3 = N2(f3, S3.xr(1700) - ce3(1117)) + w3(6));
    }
    let de3 = !o3 && L.short && f3.shown;
    de3 && (v3 = 0), f3.lay.abs = { x: Math.round(ce3(o3 ? 62 : 1117)), y: Math.round(ae3(P2[+!o3])) };
    let fe3 = o3 ? v3 ? 62 : 71.5 : 48.5, pe3 = [];
    if (v3 && !j3) {
      let e4 = w3(O2() ? 14 : 34), t2 = o3 ? Z(i3, 6) : w3(3);
      for (let n4 of o3 ? [62] : [48.5, 42, 38, 36, 33]) if (fe3 = n4, pe3 = te2(o3, ae3, v3, t2, n4), o3 || (pe3.at(-1) ?? 0) <= e4) break;
      o3 || (pe3[pe3.length - 1] = Math.min(pe3.at(-1) ?? 0, e4));
    }
    let me2 = o3 ? [1420, 1540, 1650] : [610, 700, 775, 880], he2 = { port: o3, X: ce3, XR: S3.xr, y: (e4) => {
      let t2 = ae3(e4);
      if (!v3 || e4 <= P2[+!o3]) return t2;
      if (j3) return t2 + v3;
      let n4 = 0;
      for (; n4 < me2.length && e4 >= me2[n4]; ) n4++;
      return t2 + (pe3[n4] ?? 0);
    }, S: w3, F: T3, k: E3, dy: fe3, live: !b3, cover: de3, pack: j3 && { dy: j3.dy, bottom: c3.y + c3.h - 6 * x3.w / s3.W } }, ge2 = o3 ? { x: x3.x, y: x3.y, w: x3.w, h: ae3(cd) - x3.y } : { x: ce3(od) + le3, y: x3.y, w: S3.xr(sd) - ce3(od) - le3, h: x3.h }, _e2 = S3.x(sd) - ce3(od) - le3, ve2 = Math.min(w3(394.5) * Math.max(1, ge2.w / Math.max(1, _e2)), ge2.w * 0.84, x3.h * 0.6), ye2 = o3 ? w3(178) + re3 * 0.8 : ve2, be2 = ye2 / ($u.d / 100), xe2 = o3 ? ue3(541) : ge2.x + ge2.w / 2, Se2 = oe3(o3 ? 581 : 533);
    ne2.add(new rl(i3, `kinhMach`, il(`kinhMach`))).box(ge2.x, ge2.y, ge2.w, ge2.h), ne2.add(new tl(i3, il(`kinhMach`))).at(xe2, Se2, Math.min(nl(ye2), ge2.w * 1.1)), ie2(be2, xe2 - be2 / 2, Se2 - $u.cy / 100 * be2, o3, E3), g2 = ne2.add(Jl(i3, (o3 ? 18.3 : 30.8) * E3, `${r2.total}/${Qu} ${F(`ui.km.points`)}`, { weight: 900 })), lo(g2, g2.fontPx, ge2.w - w3(16), 0.6), Dl(g2, o3 ? ue3(541) : xe2, o3 ? ae3(856) : Se2 + be2 * (1.06 - $u.cy / 100), 0.5), se2(he2);
    if (!o3 && r2.n < 8 && !r2.block && r2.can) {
      const batchCount2 = 9 - r2.n, batch = ne2.add(Bl(i3, { text: `Xung ×${batchCount2}`, disabled: batchPending.on || !r2.can, busy: batchPending.at(`${r2.k}:batch`) }, () => {
        if (!r2.can || a3.on || batchPending.on) return;
        const k3 = r2.k, before = JSON.stringify(R.tuLuyen?.km);
        batchPending.run(() => {
          _2.arm(), B(`kmOpen`, { k: k3, top: r2.top, n: batchCount2 });
        }, { key: `${k3}:batch`, until: () => JSON.stringify(R.tuLuyen?.km) !== before, then: batchThen });
      }));
      pl(i3, batch, 220, 48, 20, 24, 8, E3);
      batch.lay.abs = { x: Math.round(xe2 - batch.lay.w / 2), y: Math.round((o3 ? ae3(856) : Se2 + be2 * (1.06 - $u.cy / 100)) + w3(16)) };
    }
    b3 && ne2.replace();
  }
  function ie2(t2, n3, i3, a3, o3) {
    let s3 = e3.r, c3 = $u, l3 = ne2.add(new W(s3, { abs: { x: Math.round(n3), y: Math.round(i3) }, w: t2, h: t2 })), u3 = 0, d3 = new uc(() => {
      f3.update(`${++u3}`), h2?.update(`${ae2()}|${++u3}`);
    }, () => f3.c.active), f3 = l3.add(new fo(s3, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, (e4, t3, n4) => {
      let r3 = n4 / 100, i4 = d3.get(Ti(`art/bat-mach-do-2`));
      if (i4) {
        e4.save(), e4.shadowColor = `rgba(20, 30, 60, 0.22)`, e4.shadowOffsetY = 3 * t3, e4.shadowBlur = 6 * t3;
        let n5 = c3.d * r3;
        lc(e4, (50 - c3.d / 2) * r3, (c3.cy - c3.d / 2) * r3, n5, n5, `hue-rotate(-28deg)`, (e5) => cc(e5, i4, 0, 0, n5, n5)), e4.restore();
      }
    }));
    L.touch && (f3.maxRasterK = 2), f3.update(`0`), h2 = l3.add(new fo(s3, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, (e4, t3, n4) => {
      let i4 = n4 / 100, a4 = (e5, t4) => {
        let n5 = ed(e5, t4);
        return [n5.x * i4, n5.y * i4];
      }, o4 = (t4, n5, r3, a5, o5) => {
        e4.save(), e4.globalAlpha *= o5, e4.strokeStyle = r3, e4.lineWidth = a5 * i4, e4.lineCap = `round`, e4.beginPath(), e4.moveTo(t4[0], t4[1]), e4.lineTo(n5[0], n5[1]), e4.stroke(), e4.restore();
      };
      ve.forEach((e5, t4) => {
        (r2.km.n[t4] ?? 0) > 0 ? o4(a4(t4, c3.r0), a4(t4, c3.re), e5.color, 1.05, 0.95) : o4(a4(t4, c3.r0), a4(t4, c3.re), `#a9b6c6`, 0.55, 0.9);
      });
      for (let e5 of Ue) In(r2.km, e5) && o4(a4(e5.a, c3.rm - 2), a4(e5.b, c3.rm - 2), H.gold300, 1.2, 0.85);
      let s4 = d3.get(Ti(`art/kinh-mach-do`));
      if (s4) {
        let t4 = c3.d * 0.47 * i4;
        cc(e4, s4, n4 / 2 - t4 / 2, (c3.mcy + 1.5) * i4 - t4 * 0.52, t4, t4);
      }
    })), h2.update(ae2()), ve.forEach((e4, n4) => {
      let r3 = ed(n4, c3.rm), i4 = l3.add(new Sc(s3, {}, t2 * c3.md, { name: z.meridian(e4.id), sticker: true }, () => S2(n4)));
      i4.rkStyle(Q(s3, (a3 ? 11 : 16) * o3), a3 ? [0, 4] : [1, 8], `#ffffff`), i4.at(r3.x / 100 * t2, r3.y / 100 * t2), m2.push(i4);
    }), oe2();
  }
  let ae2 = () => JSON.stringify([r2.km.n, r2.k, r2.realm, r2.km.c, r2.km.tal, r2.mer.color]);
  function oe2() {
    m2.forEach((e4, t2) => {
      let n3 = ve[t2], i3 = r2.km.n[t2] ?? 0, a3 = pn(r2.km, t2), o3 = Fs[n3.id], c3 = i3 >= 9, l3 = r2.realm < kn(t2), u3 = l3 && L.narrow && !L.short;
      e4.set({ name: z.meridian(n3.id), tone: o3?.[0], glyph: u3 ? `icon/padlock` : `icon/${o3?.[1]}`, color: n3.color, on: i3 > 0, tier: 0, sticker: true, lock: l3 && !u3, sel: t2 === r2.k, can: t2 === r2.k && (c3 ? r2.cCan : r2.can), dot: c3 && r2.km.tal?.[t2] === void 0, label: c3 && a3 ? `${a3}/${Ve.length}` : `${i3}/9`, pulse: s2[t2] ?? 0, big: c3 });
    }), h2?.update(ae2());
  }
  function se2(t2) {
    let i3 = e3.r, { port: a3, X: o3, XR: s3, y: c3, S: d3, F: f3, k: p3, pack: m3 } = t2, h3 = (e4) => ne2.add(e4), g3 = (e4, t3, n3 = G.title, r3 = 800) => h3(dl(i3, e4 * p3, t3, n3, r3)), v3 = G.sub, y3 = (e4, t3, n3) => {
      e4.measure(), e4.lay.abs = { x: Math.round(t3 - e4.mw / 2), y: Math.round(n3 - e4.mh / 2) };
    }, b3 = Fs[r2.mer.id];
    h3(new Sc(i3, {}, d3(a3 ? 40 : 64), { name: z.meridian(r2.mer.id), tone: b3?.[0], glyph: `icon/${b3?.[1]}`, color: r2.mer.color, on: r2.n > 0, tier: 0, lock: r2.block === `realm` })).at(o3(a3 ? 111.5 : 1148.5), c3(a3 ? 1006 : 269));
    let S3;
    if (a3) {
      let e4 = d3(84), t3 = d3(21.7), n3 = h3(new J(i3, { abs: { x: Math.round(o3(823.5) - e4 / 2), y: Math.round(c3(985) - t3 / 2) }, w: e4, h: t3 }, { variant: `line`, icon: `scroll-unfurled`, text: F(`ui.bt.more`), px: f3(10.4), dims: { w: e4, h: t3 } }, () => le2(n3)));
      S3 = o3(823.5) - e4 / 2;
    } else {
      let e4 = h3(new W(i3, { dir: `row`, align: `center`, gap: d3(6) }));
      e4.add(new K(i3, d3(27), `kinh-mach`));
      let t3 = e4.add(dl(i3, 19.5 * p3, F(`ui.bt.more`), G.title, 800));
      lo(t3, t3.fontPx, d3(110), 0.6), e4.tapMin = 40, e4.onTap(() => le2(e4)), Dl(e4, s3(1624), c3(257.5), 1), S3 = e4.lay.abs.x;
    }
    let C3 = d3(a3 ? 23 : 34), w3 = h3(new Lo(i3, {}, F(`ui.tl.tab.kinhMach`), A2, C3));
    w3.lay.abs = { x: Math.round(s3(a3 ? 987 : 1670) - C3 / 2), y: Math.round(c3(a3 ? 984 : 258) - C3 / 2) };
    let k3 = o3(a3 ? 190 : 1213), j3 = s3(a3 ? 1030 : 1700), M3 = (e4, t3, n3) => {
      lo(e4, e4.fontPx, t3 - k3, 0.6), Dl(e4, k3, n3);
    };
    M3(g3(a3 ? 10.4 : 14.4, `${F(`ui.km.list`)} · ${r2.k + 1}/${ve.length}`, v3, 600), a3 ? S3 - d3(6) : j3, c3(a3 ? 942 : 224.5)), M3(g3(a3 ? 19.8 : 32.9, z.meridian(r2.mer.id), G.title, 900), S3 - d3(8), c3(a3 ? 1002 : 277)), M3(g3(a3 ? 10.4 : 16.4, r2.block === `realm` ? F(`ui.km.lock`, { realm: z.realm(kn(r2.k)) }) : F(`ui.km.total`, { n: r2.n, max: 9 }), v3, 600), a3 ? o3(560) : j3, c3(a3 ? 1069 : 326));
    let N3 = d3(a3 ? 12.6 : 13), P3 = d3(a3 ? 14.4 : 20.1), te3 = c3(a3 ? 1069 : 358), re3 = o3(a3 ? 567 : 1214);
    for (let e4 = 0; e4 < 9; e4++) {
      let t3 = h3(El(i3, e4 < r2.n, `jade`));
      t3.lay.w = t3.lay.h = N3, t3.lay.abs = { x: Math.round(re3 + e4 * P3), y: Math.round(te3 - N3 / 2) };
    }
    let [ie3, ae3] = r2.block === `realm` ? [F(`ui.km.lock`, { realm: z.realm(kn(r2.k)) }), ``] : T2() ? [`${F(`ui.km.canh.title`)} ·`, `${r2.c ? z.canh(r2.c - 1) : F(`ui.km.canh.none`)}${r2.cBlock ? `` : ` → ${z.canh(r2.c)}`}`] : [`${F(`ui.km.nextAt`, { i: r2.n + 1, max: 9 })} ·`, z.kmPoint(r2.mer.id, r2.n)];
    if (a3) {
      let e4 = o3(1020) - o3(62), t3 = d3(23.5);
      h3(new U(i3, { abs: { x: Math.round(o3(62)), y: Math.round(c3(1154.5) - t3 / 2) }, w: e4, h: t3 }, `tl-km-bar-${Math.round(t3)}`, { r: Math.round(t3 / 2), fill: [[0, `#eef3fb`], [1, `#e1e9f6`]] }));
    }
    y3(h3(new K(i3, d3(a3 ? 15 : 37), r2.block === `realm` ? `padlock` : `kinh-mach`)), o3(a3 ? 110 : 1133), c3(a3 ? 1154 : 412));
    let oe3 = h3(new W(i3, { dir: `row`, align: `center`, gap: d3(a3 ? 4 : 6) }));
    oe3.add(dl(i3, (a3 ? 11.4 : 17.5) * p3, ie3, a3 ? G.title : G.body, a3 ? 800 : 600)), ae3 && oe3.add(dl(i3, (a3 ? 11.4 : 20.5) * p3, ae3, G.title, 900));
    let se3 = (e4, t3) => {
      if (e4.measure(), e4.mw > t3) {
        let n3 = Math.max(0.6, t3 / e4.mw);
        for (let t4 of e4.kids) t4 instanceof q && t4.style({ px: t4.fontPx * n3 });
      }
    };
    se3(oe3, (a3 ? o3(1005) : j3) - o3(a3 ? 156 : 1182)), Dl(oe3, o3(a3 ? 156 : 1182), c3(a3 ? 1154 : 412.5));
    let ue3 = ee2(), de3 = (m3 ? m3.dy : t2.dy) * Math.min(1, 3 / Math.max(1, ue3.length)), fe3 = (e4, t3, n3, r3) => h3(new W(i3, { abs: { x: Math.round(e4), y: Math.round(n3 - r3 / 2) }, w: Math.round(t3 - e4), h: Math.round(r3) }));
    t2.cover || ue3.forEach(([e4, n3, r3, l3, u3], f4) => {
      let m4 = c3((a3 ? 1241 : 478.5) + f4 * de3), g4 = fe3(o3(a3 ? 62 : 1117), j3, m4, d3(a3 ? 24 : 32));
      t2.live && _2.row(e4, g4), y3(h3(new K(i3, d3(a3 ? 21.7 : 28), n3)), o3(a3 ? 95 : 1137), m4);
      let v4 = dl(i3, (a3 ? 11.9 : 17.5) * p3, r3, G.title, a3 ? 800 : 700);
      lo(v4, v4.fontPx, (s3(a3 ? 1018 : 1683) - o3(a3 ? 149 : 1180)) * 0.55, 0.6);
      let b4 = h3(Bs(v4, () => ns(e4)));
      Dl(b4, o3(a3 ? 149 : 1180), m4);
      let x3 = (a3 ? 12.4 : 19.5) * p3, S4 = h3(new W(i3, { dir: `row`, align: `center`, gap: d3(a3 ? 6 : 10) }));
      S4.add(dl(i3, x3, l3, G.title, 800)), u3 !== void 0 && S4.add(new Hs(i3, u3, Q(i3, x3))), se3(S4, s3(a3 ? 1018 : 1683) - o3(a3 ? 149 : 1180) - b4.mw - d3(10)), Dl(S4, s3(a3 ? 1018 : 1683), m4, 1);
    });
    let pe3 = T2() ? r2.cBlock ? -1 : r2.cRate : r2.block ? -1 : r2.rate;
    if (pe3 >= 0 && !t2.cover) {
      let e4 = T2() ? r2.km.b?.[r2.k] ? F(`ui.km.canh.bless`, { n: r2.km.b[r2.k], p: ki(Math.round(r2.km.b[r2.k] * yr.bless * 100)) }) : F(`ui.km.canh.blessNone`) : F(`ui.km.pity`, { n: 4 - Math.min(r2.fail, 3), point: z.kmPoint(r2.mer.id, r2.n) }), n3 = fe3(o3(a3 ? 440 : 1388), j3, c3(a3 ? 1485 : 656), c3(a3 ? 1532 : 690) - c3(a3 ? 1438 : 622));
      t2.live && _2.row(`@fail`, n3), y3(h3(new K(i3, d3(a3 ? 32 : 52), `yin-yang`)), o3(a3 ? 105 : 1148), c3(a3 ? 1487 : 657)), Dl(g3(a3 ? 10.9 : 15.4, F(`ui.bt.chance`), v3, 500), o3(a3 ? 173 : 1197), c3(a3 ? 1460 : 635)), Dl(g3(a3 ? 16.8 : 28.8, ki(Math.round(pe3 * 100)), pe3 >= 1 ? G.up : G.title, 900), o3(a3 ? 175 : 1197), c3(a3 ? 1507 : 672.5));
      let s4 = h3(ll(i3, 1.5, c3(a3 ? 1532 : 690) - c3(a3 ? 1438 : 622)));
      s4.lay.abs = { x: Math.round(o3(a3 ? 428 : 1373)), y: Math.round(c3(a3 ? 1438 : 622)) };
      let l3 = g3(a3 ? 10.4 : 17.5, e4, G.title, a3 ? 600 : 800);
      l3.setWrap((a3 ? j3 : o3(1655)) - o3(a3 ? 452 : 1405)), l3.measure();
      let u3 = m3 && !T2() && !r2.pillNeed ? g3(10.4, F(`ui.km.freeTag`), G.up, 800) : null;
      u3?.measure();
      let f4 = c3(a3 ? 1481.5 : 651) - (l3.mh + (u3 ? d3(2) + u3.mh : 0)) / 2;
      l3.lay.abs = { x: Math.round(o3(a3 ? 452 : 1405)), y: Math.round(f4) }, u3 && (u3.lay.abs = { x: Math.round(o3(452)), y: Math.round(f4 + l3.mh + d3(2)) });
    }
    let me2 = T2(), he2 = O2();
    if (D2()) {
      let e4 = me2 ? n2.canhTop : n2.useTop, t3 = (e5) => {
        me2 ? n2.canhTop = e5 : n2.useTop = e5, x2();
      }, s4 = h3(new cs(i3, {}, { text: ``, checked: e4, k: d3(a3 ? 34 : 57) / 46 }, t3));
      Dl(s4, o3(a3 ? 61 : 1117), c3(a3 ? 1584 : 738));
      let l3 = g3(a3 ? 9.9 : 16.4, F(`ui.km.topShort`, { item: z.item(mt), p: Math.round((me2 ? yr.top : _r.top) * 100), n: r2.tops }), v3, a3 ? 600 : 500);
      lo(l3, l3.fontPx, j3 - o3(a3 ? 183 : 1208), 0.6), Dl(l3, o3(a3 ? 183 : 1208), c3(a3 ? 1583.5 : 736)), l3.tapMin = 32, l3.onTap(() => {
        s4.checked = !s4.checked, t3(s4.checked);
      });
    }
    if (m3 && he2) {
      let t3 = j3 - o3(61), n3 = h3(new W(i3, { dir: `col`, align: `stretch`, gap: Z(i3, 8), w: t3 }));
      if (me2) {
        let e4 = [...r2.cPills > 0 ? [`${z.item(Fe)} ${I(r2.pills)}/${r2.cPills}`] : [], ...r2.cTop ? [`${z.item(mt)} ${I(r2.tops)}/1`] : [], `${F(`ui.money.linhThach`)} ${I(r2.lt)}/${I(r2.cCost.linhThach)}`], a4 = n3.add(new W(i3, { dir: `row`, justify: `center` })).add(dl(i3, 10.4, e4.join(` · `), G.down, 800));
        lo(a4, a4.fontPx, t3, 0.6), a4.boxW / a4.k > t3 + 0.5 && (a4.style({ align: `center` }), a4.setWrap(t3));
      } else {
        let t4 = n3.add(new W(i3, { dir: `row`, align: `center`, gap: Z(i3, 12) })), a4 = () => t4.add(new W(i3, { dir: `row`, justify: `center`, grow: 1, basis0: true })), o4 = a4().add(new W(i3, { dir: `row`, align: `center`, gap: Z(i3, 6) }));
        o4.add(new K(i3, Z(i3, 27), `chan-nguyen`));
        let s4 = o4.add(new W(i3, { dir: `col`, align: `start`, gap: 0 }));
        s4.add(dl(i3, 10.4, F(`ui.km.cn`), G.title, 700));
        let c4 = s4.add(new W(i3, { dir: `row`, align: `center`, gap: Z(i3, 6) }));
        l2 = c4.add(dl(i3, 13.5, I(r2.cn), Za(r2.cn, r2.costCn), 900)), c4.add(dl(i3, 13.5, `/ ${I(r2.costCn)}`, G.sub, 900)), c4.measure(), c4.lay.h = c4.mh;
        let u3 = Z(i3, 24), d4 = c4.add(new J(i3, { w: u3, h: u3 }, { variant: `line`, size: `sm`, text: `+`, round: true, px: Q(i3, 11) }, () => ce2(d4)));
        if (r2.pillNeed) {
          let n4 = r2.top ? mt : Fe;
          t4.add(new U(i3, { w: 1.5, h: Z(i3, 30) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), a4().add(eu(i3, e3.w.scene, { item: n4, have: r2.top ? r2.tops : r2.pills, need: 1, slash: true }, { ic: [36, 27], name: [18, 10.4], val: [19.5, 13.5], plus: [27, 24] }));
        }
      }
      hu(n3, i3, e3.w.scene, he2, { len: Z, lit: Q }), n3.measure(), n3.lay.abs = { x: Math.round(o3(61)), y: Math.round(m3.bottom - n3.mh) };
      return;
    }
    if (!me2 && r2.block !== `realm`) {
      if (a3) {
        let e5 = d3(29);
        h3(new U(i3, { abs: { x: Math.round(o3(100) - e5 / 2), y: Math.round(c3(1715) - e5 / 2) }, w: e5, h: e5, dir: `row`, align: `center`, justify: `center` }, `tl-km-tile-${Math.round(e5)}`, { r: Math.round(d3(7)), fill: [[0, `#f6f9fd`], [1, `#dde6f3`]], drop: [[1, Math.max(2, d3(2)), `rgba(22, 44, 86, 0.16)`]] })).add(new K(i3, d3(24), `chan-nguyen`));
      } else y3(h3(new K(i3, d3(41), `chan-nguyen`)), o3(1140), c3(822));
      Dl(g3(a3 ? 9.9 : 17.5, F(`ui.km.cn`), G.title, 700), o3(a3 ? 162 : 1188), c3(a3 ? 1696 : 801.5));
      let e4 = r2.cn < r2.costCn;
      l2 = g3(a3 ? 13.4 : 22.6, I(r2.cn), Za(r2.cn, r2.costCn), 900), Dl(l2, o3(a3 ? 162 : 1188), c3(a3 ? 1738 : 837.5));
      let t3 = l2.lay.abs.x + l2.mw;
      if (he2 && e4) {
        let e5 = g3(a3 ? 13.4 : 22.6, `/ ${I(r2.costCn)}`, G.sub, 900);
        Dl(e5, t3 + d3(a3 ? 4 : 6), c3(a3 ? 1738 : 837.5)), t3 += d3(a3 ? 4 : 6) + e5.mw;
      }
      let n3 = d3(a3 ? 18 : 34), s4 = Math.max(o3(a3 ? 310 : 1320.5), t3 + d3(a3 ? 5 : 10) + n3 / 2), u3 = h3(new J(i3, { abs: { x: Math.round(s4 - n3 / 2), y: Math.round(c3(a3 ? 1738 : 837.5) - n3 / 2) }, w: n3, h: n3 }, { variant: `line`, size: `sm`, text: `+`, round: a3, px: f3(a3 ? 13 : 22), dims: { w: n3, h: n3 } }, () => ce2(u3)));
      if (a3) {
        let e5 = h3(ll(i3, 1.5, c3(1755) - c3(1680)));
        e5.lay.abs = { x: Math.round(o3(380)), y: Math.round(c3(1680)) };
      }
      let p4 = !r2.pillNeed, m4 = r2.top ? mt : Fe, _3 = r2.top ? r2.tops : r2.pills;
      if (a3 && !p4) {
        let e5 = g3(9.9, z.item(m4), G.title, 700);
        lo(e5, e5.fontPx, o3(680) - o3(406), 0.6), Dl(e5, o3(406), c3(1696));
        let t4 = g3(13.4, `${I(_3)}/1`, Za(_3, 1), 900);
        Dl(t4, o3(406), c3(1738));
        for (let n4 of [e5, t4]) n4.tapMin = 32, n4.onTap(() => Vc(m4, is(m4, Il))(n4));
      } else {
        let e5 = g3(a3 ? 10.4 : 17.5, p4 ? F(`ui.km.freeTag`) : `${z.item(m4)} ${I(_3)}/1`, p4 ? G.up : Za(_3, 1), 800), t4 = Math.max(o3(a3 ? 406 : 1452), s4 + n3 / 2 + d3(10));
        lo(e5, e5.fontPx, (a3 ? o3(695) : j3) - t4, 0.6), Dl(e5, t4, c3(a3 ? 1716.5 : 818.5)), p4 || (e5.tapMin = 32, e5.onTap(() => Vc(m4, is(m4, Il))(e5)));
      }
    } else if (me2 && !r2.cBlock) {
      let e4 = [...r2.cPills > 0 ? [`${z.item(Fe)} ${I(r2.pills)}/${r2.cPills}`] : [], ...r2.cTop ? [`${z.item(mt)} ${I(r2.tops)}/1`] : [], `${F(`ui.money.linhThach`)} ${I(r2.lt)}/${I(r2.cCost.linhThach)}`], t3 = g3(a3 ? 10.4 : 17.5, e4.join(` · `), r2.cCan ? G.title : G.down, 800), n3 = a3 ? o3(695) - o3(61) : j3 - o3(1117);
      lo(t3, t3.fontPx, n3, 0.6), t3.boxW / t3.k > n3 + 0.5 && t3.setWrap(n3), Dl(t3, o3(a3 ? 61 : 1117), c3(a3 ? 1716.5 : 822));
    }
    let ge2 = (e4, t3) => {
      let n3 = h3(new W(i3, { dir: `row`, align: `center`, gap: d3(8) }));
      n3.add(new K(i3, d3(a3 ? 20 : 30), e4)), n3.add(dl(i3, (a3 ? 10.4 : 17.5) * p3, t3, G.body, 700)).setWrap(d3(a3 ? 110 : 300)), Dl(n3, a3 ? o3(705) : s3(1404), c3(a3 ? 1721 : 932.5), a3 ? 0 : 0.5);
    }, _e2 = (t3) => {
      let n3 = h3(Bl(i3, { text: F(`ui.lack.find`, { item: t3.name }), icon: t3.icon }, () => t3.ways(e3.w.scene, n3)));
      if (pl(i3, n3, 324, 59, 25.7, 30, 10, p3), n3.lay.abs = { x: Math.round(s3(1404) - n3.lay.w / 2), y: Math.round(c3(932.5) - n3.lay.h / 2) }, !t3.src.length) return;
      let r3 = j3 - o3(1117), a4 = g3(15.4, t3.src.slice(0, 2).map((e4) => Jo(e4).split(` · `)[0]).join(` · `), G.off, 600);
      lo(a4, a4.fontPx, r3, 0.8), a4.boxW / a4.k > r3 + 0.5 && (a4.style({ align: `center` }), a4.setWrap(r3)), a4.measure();
      let l3 = Math.min(Math.max(s3(1404), o3(1117) + a4.mw / 2), j3 - a4.mw / 2);
      a4.lay.abs = { x: Math.round(l3 - a4.mw / 2), y: Math.round(c3(932.5) + n3.lay.h / 2 + d3(6)) };
    }, ye2 = E2();
    r2.lock ? ge2(`padlock`, r2.lock) : he2 ? _e2(he2) : ye2 && !a3 ? (u2 = h3(Bl(i3, ye2.opts, ye2.run)), pl(i3, u2, 324, 59, 25.7, 30, 10, p3), u2.lay.abs = { x: Math.round(s3(1404) - u2.lay.w / 2), y: Math.round(c3(932.5) - u2.lay.h / 2) }) : ye2 || ge2(r2.cBlock === `realm` ? `padlock` : `check-mark`, r2.cBlock === `realm` ? F(`ui.km.canh.realm`, { realm: z.realm(r2.c + 4) }) : F(`ui.km.canh.max`, { canh: z.canh(Ve.length - 1) }));
  }
  function ce2(t2) {
    let n3 = L.narrow && !L.short, i3 = n3 ? { w: 260, head: 31, fs: 17.8, xr: 19.9, xd: 24, rim: 2.5, pad: [12, 8, 10, 10], gap: 10, g: 62, nf: 33, ic: 40, tf: 16.3, sf: 11, rg: 12 } : { w: 378, head: 45, fs: 23.6, xr: 30, xd: 35, rim: 5, pad: [10, 18, 14, 14], gap: 12, g: 82, nf: 38, ic: 69, tf: 23.6, sf: 17, rg: 16 };
    Yl(e3.w.scene, t2, { name: F(`ui.km.cn`), w: i3.w, head: i3.head, fs: i3.fs, xr: i3.xr, xd: i3.xd, rim: i3.rim, pad: i3.pad, gap: i3.gap }, (e4, t3, a3) => {
      let o3 = e4.add(new W(t3, { dir: `row`, align: `center`, justify: `center`, gap: Z(t3, n3 ? 10 : 18) }));
      o3.add(new K(t3, Z(t3, i3.g), `chan-nguyen`)), o3.add(new q(t3, {}, { px: Q(t3, i3.nf), weight: 900, color: G.title }, 1.1, 0, I(r2.cn)));
      let s3 = a3 / Z(t3, 1);
      Pl(t3, e4, { icon: `drum`, title: F(`ui.win.activity`), go: () => qi(`activity`, true), ic: i3.ic, tf: i3.tf, sf: i3.sf, gap: i3.rg, w: s3 }), Pl(t3, e4, { icon: `lotus`, title: F(`ui.keys.meditate`), sub: F(`ui.km.medShort`, { n: r2.medGot, cap: 60 }), go: r2.meditate, ic: i3.ic, tf: i3.tf, sf: i3.sf, gap: i3.rg, w: s3 });
    });
  }
  function le2(t2) {
    let n3 = L.narrow && !L.short, i3 = n3 ? { w: 326, head: 26, fs: 16.7, xr: 20.6, xd: 24, rim: 2.5, pad: [10, 10, 12, 10], gap: 10, md: 70, t1: 15.4, t2: 13.6, pd: 15, ps: 21, nf: 12, hf: 12.7, ic: 50, tf: 14.8, sf: 11, rg: 12 } : { w: 463, head: 46, fs: 24, xr: 31, xd: 36, rim: 5, pad: [12, 16, 14, 16], gap: 10, md: 92, t1: 24, t2: 20, pd: 16.5, ps: 22.5, nf: 15.5, hf: 21, ic: 54, tf: 21.6, sf: 15, rg: 16 }, a3 = Fs[r2.mer.id];
    Yl(e3.w.scene, t2, { name: `${F(`ui.bt.more`)} · ${z.meridian(r2.mer.id)}`, w: i3.w, head: i3.head, fs: i3.fs, xr: i3.xr, xd: i3.xd, rim: i3.rim, pad: i3.pad, gap: i3.gap }, (e4, t3, o3) => {
      let s3 = (e5) => Z(t3, e5), c3 = e4.add(new W(t3, { dir: `row`, align: `center`, gap: s3(n3 ? 14 : 16) }));
      c3.add(new Sc(t3, {}, s3(i3.md), { name: z.meridian(r2.mer.id), tone: a3?.[0], glyph: `icon/${a3?.[1]}`, color: r2.mer.color, on: r2.n > 0, tier: 0, sticker: true, lock: r2.block === `realm` }));
      let l3 = c3.add(new W(t3, { dir: `col`, align: `start`, gap: s3(4), shrink: 1 }));
      lo(l3.add(new q(t3, {}, { px: Q(t3, i3.t1), weight: 900, color: G.title }, 1.2, 0, `${F(`ui.km.list`)} · ${r2.k + 1}/${ve.length}`)), Q(t3, i3.t1), o3 - s3(i3.md + (n3 ? 14 : 16) + 12), 0.75), l3.add(new q(t3, {}, { px: Q(t3, i3.t2), weight: 800, color: G.title }, 1.2, 0, r2.block === `realm` ? F(`ui.km.lock`, { realm: z.realm(kn(r2.k)) }) : F(`ui.km.total`, { n: r2.n, max: 9 })));
      let u3 = l3.add(new W(t3, { dir: `row`, align: `center`, gap: s3(i3.ps - i3.pd) }));
      for (let e5 = 0; e5 < 9; e5++) {
        let n4 = u3.add(El(t3, e5 < r2.n, `jade`));
        n4.lay.abs = void 0, n4.lay.w = n4.lay.h = s3(i3.pd);
      }
      if (r2.n >= 9 && (ue2(e4, t3), de2(e4, t3)), r2.total >= Qu && e4.add(Y(t3, F(`ui.km.daiChuThien`, { mods: oc(Dt) }), { fs: `xs`, c: G.up, lh: 1.4, wrap: true })), r2.n < 9 && r2.block !== `realm`) {
        let r3 = new q(t3, {}, { px: Q(t3, i3.nf), weight: 600, color: G.sub, align: `center` }, 1.35, 0, F(`ui.km.free`));
        r3.setWrap(o3 - s3(n3 ? 16 : 0)), n3 ? e4.add(new U(t3, { dir: `col`, align: `center`, pad: [s3(6), s3(8)] }, `tl-c-note`, { r: s3(8), fill: `#eef2f7` })).add(r3) : e4.add(new W(t3, { dir: `row`, justify: `center` })).add(r3);
      }
      let d3 = e4.add(new W(t3, { dir: `row`, justify: `start` })).add(new U(t3, { dir: `row`, align: `center`, pad: [s3(n3 ? 4 : 5), s3(n3 ? 10 : 14)], ...n3 ? { w: o3, shrink: 1 } : {} }, `tl-c-src-head-${n3 ? `m` : `d`}`, { r: s3(n3 ? 9 : 16), fill: [[0, `#ffe9a8`], [1, `#fcd774`]] })).add(new q(t3, {}, { px: Q(t3, i3.hf), weight: 800, color: G.title }, 1.2, 0, `${z.item(Fe)} · ${F(`ui.itemInfo.from`)}`));
      lo(d3, Q(t3, i3.hf), o3 - s3(n3 ? 44 : 32), 0.7);
      let f3 = Ic(t3, Fe, is(Fe, Il), { head: false, rowPx: { title: Q(t3, i3.tf), icon: s3(i3.ic) } });
      if (f3) {
        e4.add(f3);
        let t4 = (e5) => {
          for (let n4 of e5.kids) n4 instanceof U && n4.lay.h === 1 ? n4.shown = false : t4(n4);
        };
        t4(f3);
      }
    });
  }
  function ue2(t2, i3) {
    if (r2.tal !== void 0 && !n2.talOpen) {
      let e4 = t2.add(new W(i3, { dir: `row`, align: `center`, gap: 6 })), a4 = e4.add(new W(i3, { dir: `col`, align: `stretch`, gap: 6, grow: 1, shrink: 1 }));
      a4.add(Y(i3, F(`ui.km.talTitle`), { fs: `xs`, c: G.body })), a4.add(Y(i3, z.kmTalent(r2.mer.id, r2.tal), { w: `b`, wrap: true })), a4.add(Y(i3, oc(r2.mer.tal[r2.tal]?.mods ?? {}), { fs: `xs`, c: G.body, wrap: true })), e4.add(new J(i3, {}, { size: L.row, variant: `line`, icon: `cycle`, disabled: o2.on || !!r2.lock, reason: r2.lock || (o2.on ? F(`ui.kit.loadLate`) : void 0), text: F(`ui.km.talChange`) }, () => {
        n2.talOpen = true, x2();
      }));
      return;
    }
    t2.add(Y(i3, F(`ui.km.talTitle`), { w: `b` }));
    let a3 = t2.add(new W(i3, { dir: `row`, align: `stretch`, gap: 8 }));
    r2.mer.tal.forEach((t3, n3) => {
      let s3 = r2.k, c3 = r2.tal, l3 = c3 === void 0 ? void 0 : r2.mer.tal[c3], u3 = !!l3 && c3 !== n3 && r2.resetUsed, d3 = `${s3}:${n3}`, f3 = a3.add(new Uc(i3, { w: 0, grow: 1, shrink: 1 }, { selected: c3 === n3, disabled: o2.on || !!r2.lock, accent: o2.at(d3) ? H.blue500 : void 0 }, () => {
        if (o2.on || r2.lock || c3 === n3) return;
        let i4 = () => R.tuLuyen?.km?.tal?.[s3] === n3;
        u3 ? cl(e3.w.scene, go(f3), { item: Bn, title: F(`ui.km.talPayTitle`, { name: z.kmTalent(ve[s3].id, n3) }), what: `${z.kmTalent(ve[s3].id, c3)} (${oc(l3.mods)}) → ${z.kmTalent(ve[s3].id, n3)} (${oc(t3.mods)})`, pend: o2, key: d3, send: () => B(`kmTalent`, { k: s3, t: n3, pay: true }), until: i4 }) : o2.run(() => B(`kmTalent`, { k: s3, t: n3 }), { key: d3, until: i4 });
      })), p3 = f3.body.add(new W(i3, { dir: `col`, align: `stretch`, gap: 6 }));
      p3.add(Y(i3, z.kmTalent(r2.mer.id, n3), { w: `b`, wrap: true })), p3.add(Y(i3, oc(t3.mods), { fs: `xs`, c: G.body, wrap: true }));
    }), (o2.on || r2.lock) && t2.add(new Dc(i3, {}, o2.on ? `cycle` : `padlock`, r2.lock || F(`ui.kit.loadLate`), { fs: `xs`, color: G.body })), t2.add(Y(i3, r2.tal === void 0 ? F(`ui.km.talPick`) : r2.resetUsed ? F(`ui.km.talUsed`) : F(`ui.km.talSwap`), { fs: `xs`, c: G.sub, wrap: true }));
  }
  function de2(e4, t2) {
    let n3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 6 })), i3 = r2.k, a3 = r2.c, o3 = n3.add(new W(t2, { dir: `row`, align: `center`, gap: 4 }));
    o3.add(Y(t2, F(`ui.km.canh.title`), { w: `b` })), o3.add(Y(t2, `· ${a3 ? z.canh(a3 - 1) : F(`ui.km.canh.none`)}`, { fs: `xs`, c: G.body, wrap: true })), o3.add(new W(t2, { grow: 1 })), o3.add(new Co(t2, {}, F(`ui.km.canh.title`), [[`kinh-mach`, F(`ui.km.canh.how`, { stat: ki(Jn.stat * 100), tal: ki(Jn.tal * 100), bless: ki(yr.bless * 100) })], F(`ui.km.help`, { per: ki(vr.per * 100), max: ki(vr.per * vr.max * 100), cn: vr.cn, day: 30 }), F(`ui.km.canh.quy`, { canh: z.canh(5), realm: z.realm(10), line: Object.entries(gn).map(([e5, t3]) => `${Aa(e5)} ${V(e5, t3)}`).join(` · `) })])), n3.add(new ms(t2, {}, a3, Ve.length));
    let s3 = Ue.find((e5) => e5.a === i3 || e5.b === i3), c3 = ve[s3.a === i3 ? s3.b : s3.a], l3 = In(r2.km, s3), u3 = n3.add(new W(t2, { dir: `row`, align: `center`, gap: 4 }));
    u3.add(Y(t2, F(`ui.km.res.title`), { w: `b`, lay: { grow: 1 } })), u3.add(new Co(t2, {}, F(`ui.km.res.title`), [[`kinh-mach`, F(`ui.km.res.how`)]])), n3.add(Y(t2, `${z.kmRes(Ue.indexOf(s3))} · ${F(`ui.km.res.with`, { name: z.meridian(c3.id) })}`, { fs: `xs`, c: G.body, wrap: true }));
    let d3 = n3.add(new wo(t2, {}, { bare: true }));
    for (let e5 of [`am`, `duong`, `hoa`]) d3.rows.add(new Bo(t2, {}, { title: z.kmRes(Ue.indexOf(s3), e5), sub: oc(s3[e5].mods), wrap: true, highlight: l3 === e5, muted: !!l3 && l3 !== e5 }));
    l3 || n3.add(Y(t2, F(`ui.km.res.off`, { a: z.meridian(ve[s3.a].id), b: z.meridian(ve[s3.b].id) }), { fs: `xs`, c: G.sub, wrap: true }));
  }
  let fe2 = ``;
  function pe2() {
    let t2 = JSON.stringify([Oi.locale, r2.k, r2.km, r2.realm, r2.pills, r2.tops, n2, r2.free, r2.cn < r2.costCn && I(r2.cn).length, r2.costCn, !!r2.meditate, r2.lock, o2.on, o2.key, a2.on, a2.key, batchPending.on, r2.can, r2.cCan, r2.rate, r2.cRate, r2.lt >= r2.cCost.linhThach]);
    if (t2 !== fe2) fe2 = t2, ne2.replace();
    else {
      oe2(), l2?.c.active && (l2.text = I(r2.cn));
      let e4 = d2 ?? u2;
      e4?.c.active && r2.block !== `realm` && !T2() && e4.set({ reason: p2() });
    }
    g2?.c.active && (g2.text = `${r2.total}/${Qu} ${F(`ui.km.points`)}`);
    let i3 = L.narrow && !L.short && !r2.lock && !O2() ? E2() : void 0;
    e3.setFoot(t2, i3 ? (e4, t3) => {
      let { price: n3, ...r3 } = i3.opts;
      d2 = e4.add(new J(t3, { grow: 1, w: 0 }, { variant: `gold`, size: `lg`, offLive: true, ...r3 }, i3.run)), n3 && !r3.busy && (d2.add(new K(t3, Z(t3, 20), n3[0])), d2.add(dl(t3, 15, n3[1], G.title, 900))), batchReady() && e4.add(new J(t3, { grow: 1, w: 0 }, { variant: `gold`, size: `lg`, text: `Xung ×${batchCount()}`, disabled: a2.on || batchPending.on, busy: batchPending.on }, batchRun));
    } : null), i3 || (d2 = null);
  }
  e3.watch(() => {
    let e4 = ld(n2);
    a2.on, o2.on, batchPending.on;
    let l3 = ve.map((t2, n3) => (e4.km.n[n3] ?? 0) + pn(e4.km, n3) * 100);
    if (c2) {
      let e5 = l3.findIndex((e6, t2) => e6 > c2[t2]);
      e5 >= 0 && (s2 = { ...s2, [e5]: (s2[e5] ?? 0) + 1 });
    }
    c2 = l3, e4.k !== i2 && (i2 = e4.k, n2.talOpen = false), r2 = e4, t(pe2);
  });
}
var dd = () => !L.short, fd = (e3) => X() || L.narrow ? Cl(e3) : { icon: Z(e3, 30), label: Q(e3, 18.5), value: Q(e3, 19.5) }, pd = 40, md = 0.89, hd = H.gold600;
function gd(e3) {
  let t2 = R.tuLuyen?.lt ?? { s: 0 }, n2 = t2.s, r2 = R.realm ?? 0, i2 = Math.max(R.tower?.solo ?? 0, R.tower?.party ?? 0), a2 = we(t2, r2, i2), o2 = Je(n2), s2 = n2 >= dt ? 10 : n2 % 10, c2 = De(n2), l2 = Fi(pt), u2 = R.linhThach ?? 0, d2 = !a2 && l2 >= c2.yeuHuyet && u2 >= c2.linhThach, f2 = Ws(t2, r2, i2, l2, u2), p2 = Ge(t2), m2 = e3.picked ?? (p2 >= 0 ? p2 : o2 - 1), h2 = t2.free !== Ce(Li()), g2 = Fi(Pe), _2 = Math.max(0, bt(e3.locks.length) - +!!h2), v2 = Re(t2, m2) && !!t2.ph?.[m2]?.length;
  return { lt: t2, s: n2, realm: r2, tower: i2, block: a2, trong: o2, step: s2, c: c2, yh: l2, linh: u2, can: d2, ups: f2, pending: p2, sel: m2, selN: m2 + 1, freeRoll: h2, pills: g2, rollNeed: _2, phHere: v2, canRoll: v2 && !t2.pend && g2 >= _2, artPending: Ae(t2), lock: Ca(`ltUp`), look: Da() };
}
function _d(e3) {
  let n2 = { picked: null, mode: t(() => R.tuLuyen?.lt?.pend ? `phach` : `forge`), locks: [], lockOf: -1 }, r2 = t(() => gd(n2)), i2 = e3.pending(), a2 = e3.pending(), o2 = e3.pending(), s2 = e3.pending(), c2 = Vs({ mods: () => he(R.tuLuyen?.lt ?? { s: 0 }), main: () => R.tuLuyen?.lt?.s ?? 0, key: () => n2.mode, headOf: (e4, t2) => {
    if (t2 <= e4) return ``;
    let n3 = Math.floor((t2 - 1) / 10);
    return F(`ui.tlfb.head.rank`, { name: z.ltTrong(n3), lv: t2 - n3 * 10, max: 10 });
  } }), l2 = (e4) => {
    setTimeout(() => c2.then(e4), 0);
  }, u2 = (e4) => new pc(e4, { icon: `luyen-the`, what: fc(`luyenThe`), total: Ms(`luyenThe`), sys: `luyenThe` }), d2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch` })) : null, f2 = ``, p2 = null, m2 = () => i2.on || a2.on || o2.on || s2.on, h2 = 0, g2 = -1, _2 = -1, v2 = [], y2 = null, b2 = null, x2 = ``, S2 = null, C2 = null, w2 = false, T2 = 0, E2 = null, D2 = ``, O2 = { l: 0, r: 0, t: 0 }, k2 = 0, ee2 = () => X() && dd(), A2 = () => !L.narrow && dd(), j2 = null, M2 = null, N2 = () => X() && Pi.max < 720, P2 = ``, te2 = ``;
  e3.bodyScroll = true;
  let ne2 = (e4) => Xs(e4, r2.realm, r2.tower), re2 = (e4) => {
    if (m2() || r2.lock) return;
    let t2 = r2.s;
    i2.run(() => {
      c2.arm(), B(`ltUp`, e4 ? { n: e4 } : {});
    }, { key: e4 ?? 1, until: () => (R.tuLuyen?.lt?.s ?? 0) !== t2, then: l2 });
  }, ie2 = () => {
    if (m2() || r2.lock) return;
    let e4 = r2.lt.pp ?? 0, t2 = r2.sel, i3 = [...n2.locks];
    a2.run(() => B(`ltRoll`, { i: t2, locks: i3 }), { key: `roll:${t2}`, until: () => !!R.tuLuyen?.lt?.pend || (R.tuLuyen?.lt?.pp ?? 0) !== e4 });
  }, ae2 = (e4) => {
    if (m2() || r2.lock || !r2.lt.pend) return;
    let t2 = r2.lt.pend.i;
    a2.run(() => B(`ltKeep`, { keep: e4 }), { key: `keep:${t2}:${e4}`, until: () => !R.tuLuyen?.lt?.pend });
  }, oe2 = () => {
    r2 = t(() => gd(n2)), Ke2();
  }, se2 = (e4, t2) => {
    n2.picked = e4, n2.mode === `art` && (n2.mode = `forge`), oe2(), n2.mode !== `phach` && pe2.pop(t2);
  }, ce2 = (e4) => e4 === `phach` && !Re(r2.lt, 0) ? F(`ui.lt.art.at`, { trong: z.ltTrong(0) }) : e4 === `art` && !ft(r2.lt, 0) ? F(`ui.lt.art.at`, { trong: z.ltTrong(wt[0] - 1) }) : void 0, le2 = (e4) => {
    ce2(e4) || (n2.mode = e4, oe2());
  }, ue2 = () => [[`forge`, F(`ui.lt.mode.forge`), { icon: `luyen-the`, badge: r2.block === `tc` }], [`phach`, F(`ui.lt.mode.phach`), { icon: `tay-phach-dan`, badge: !!r2.lt.pend || r2.freeRoll && Re(r2.lt, 0), lock: ce2(`phach`) }], [`art`, F(`ui.lt.mode.art`), { icon: `eff-ltThietBo`, badge: r2.artPending >= 0, lock: ce2(`art`) }]];
  e3.host.lay.gap = 8;
  let de2 = !L.narrow || X() && dd() ? e3.host.add(new W(e3.r, { dir: `row`, align: `center`, pad: X() ? [0, 0, Z(e3.r, 6), 0] : 0 })) : null, fe2 = (e4, t2) => dd() ? e4.add(Nl(t2, ue2(), n2.mode, le2)) : e4.add(new To(t2, { grow: 1 }, { items: ue2(), value: n2.mode, variant: `ribbon`, fill: true, scroll: true }, le2)), pe2 = e3.host.add(new gc(e3.w, {}, { stableStage: true, noSep: true, get sideW() {
    return L.mid ? void 0 : 400;
  }, get stageMin() {
    return ee2() ? Z(e3.r, 270) : void 0;
  }, get portFloor() {
    return ee2() ? Z(e3.r, 270) : void 0;
  }, acts: (e4, t2) => Le2() ? (ze2(e4, t2), true) : L.narrow || n2.mode !== `forge` || r2.block || r2.lock ? false : (We2(e4, t2), true), stage(t2, n3, i3 = n3, a3 = n3) {
    let o3 = ee2(), s3 = t2, c3 = n3;
    if (E2 = null, D2 = ``, k2 = 0, o3) {
      c3 = Math.round(n3 * 0.8), k2 = Math.round(n3 * 0.13), s3 = t2.add(new W(e3.r, { abs: { x: Math.round((n3 - c3) / 2), y: k2 }, w: c3, h: c3 }));
      let r3 = e3.area(), o4 = pe2.x ?? 0, l4 = (i3 - n3) / 2, u4 = (a3 - n3) / 2;
      O2 = { l: -l4 - Math.max(0, o4 - r3.x), r: i3 - l4 + Math.max(0, r3.x + r3.w - o4 - (pe2.w || i3)), t: -u4 }, E2 = t2.add(new W(e3.r, { abs: { x: 0, y: 0 } }));
    }
    let l3 = false;
    !o3 && A2() && (a3 - n3) / 2 <= Z(e3.r, 48) && (l3 = true, c3 = Math.round(n3 - Z(e3.r, 56)), s3 = t2.add(new W(e3.r, { abs: { x: Math.round((n3 - c3) / 2), y: 0 }, w: c3, h: c3 }))), T2 = c3, v2 = [], x2 = ``;
    let u3 = e3.r, d3 = new uc(() => {
      p3.update(`${++f3}`);
    }, () => p3.c.active), f3 = 0, p3 = s3.add(new fo(u3, { abs: { x: 0, y: 0 }, w: c3, h: c3 }, (e4, t3, n4) => {
      let r3 = n4 / 100, i4 = d3.get(Ti(`art/luyen-the-do`));
      dd() || el(e4, n4 / 2, n4 / 2, n4 / 2, al.luyenThe), i4 && (e4.save(), e4.shadowColor = `rgba(20, 30, 60, 0.3)`, e4.shadowOffsetY = 3 * t3, cc(e4, i4, 5.5 * r3, 5.5 * r3, 89 * r3, 89 * r3), e4.restore());
    }));
    p3.update(`0`), y2 = s3.add(new fo(u3, { abs: { x: 0, y: 0 }, w: c3, h: c3 }, (e4, t3, n4) => {
      let i4 = n4 / 100, a4 = md * pd * i4, o4 = Qs(r2.s), s4 = (r3, o5, s5, c4, l4 = 0) => {
        e4.save(), e4.globalAlpha = o5, e4.strokeStyle = r3, e4.lineWidth = s5 * i4, e4.lineCap = `round`, l4 && (e4.shadowColor = r3, e4.shadowBlur = l4 * t3), e4.beginPath(), e4.arc(n4 / 2, n4 / 2, a4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * c4), e4.stroke(), e4.restore();
      };
      s4(H.navy900, 0.16, 2, 1), s4(H.gold500, 0.75, 0.6, 1), r2.s > 0 && (s4(H.jade500, 0.9, 2.2, o4, 1.2), s4(H.gold100, 0.9, 0.6, o4));
    })), b2 = s3.add(new W(u3, { abs: { x: 0, y: 0 } })), Et.forEach((e4, t3) => {
      let n4 = js(t3), r3 = s3.add(new Sc(u3, {}, c3 * 0.12, { name: z.ltTrong(t3) }, (e5) => se2(t3, e5)));
      r3.at(n4.x / 100 * c3, n4.y / 100 * c3), v2.push(r3);
    });
    let m3 = dd() ? { color: G.title, halo: `#ffffff`, shadowY: 0 } : { color: `#ffffff`, halo: H.navy900, shadowY: 0 }, h3 = L.narrow || c3 < 320;
    M2 = !o3 && A2() && (l3 || (a3 - n3) / 2 > Z(u3, 48)) ? c3 + Z(u3, 2) : null;
    let g3 = C2 = (o3 ? t2 : s3).add(new W(u3, { abs: { x: 0, y: c3 * (h3 ? 0.84 : 0.85) }, w: o3 ? n3 : c3, dir: `row`, align: `end`, justify: `center`, gap: 6 }));
    w2 = h3;
    let _3 = o3 ? Q(u3, 18.5) : u3.fs(L.short ? `x2` : h3 ? `xl` : `x2`);
    if (S2 = [g3.add(new q(u3, {}, { px: _3, weight: 900, ...m3, stroke: h3 ? 4 : 6 }, 1.1, 0, `${r2.s}/${dt}`)), g3.add(new q(u3, {}, { px: _3, weight: 900, ...m3, stroke: h3 ? 4 : 6 }, 1.1, 0, F(`ui.lt.steps`)))], j2 = null, A2() && i3 - n3 <= 4) {
      let e4 = Math.round(i3 * 0.82), r3 = (a3 - n3) / 2, o4 = Q(u3, 19), s4 = t2.add(new W(u3, { abs: { x: Math.round((n3 - e4) / 2), y: Math.round(n3 + r3 - Z(u3, 58)) }, w: e4, dir: `col`, align: `center`, gap: Z(u3, 6) }));
      j2 = { box: s4, tx: s4.add(new q(u3, {}, { px: o4, weight: 900, color: G.title }, 1.2, 0, ``)), bar: s4.add(new ec(u3, { w: e4, h: Z(u3, 12) }, { value: 0, color: H.gold500 })), px: o4, w: e4 };
    }
    Ne2();
  }, detail: Oe2, brief(e4, t2) {
    if (de2 || fe2(e4.add(new W(t2, { dir: `row`, align: `center`, pad: [0, 0, Z(t2, 4), 0] })), t2), n2.mode === `art`) Se2(e4, t2);
    else if (n2.mode === `phach`) Me2(e4, t2);
    else {
      let i3 = r2.pending >= 0 ? r2.pending : r2.trong - 1, a3 = ee2();
      a3 || Ce2(e4, t2, i3), (r2.block === `realm` || r2.block === `tower`) && e4.add(Y(t2, ne2(r2.trong), { fs: `xs`, c: G.warn, wrap: true })), Te2(e4, t2, i3);
      let o3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: a3 ? Z(t2, 6) : 6, pad: [0, 4, 0, 4] })), s3 = r2.pending >= 0;
      o3.add(new K(t2, a3 ? Z(t2, 18) : 24, `sparkles`, s3 ? H.success : H.gold700));
      let c3 = o3.add(Y(t2, s3 ? F(`ui.lt.tcPick`, { item: z.item(tt) }) : r2.s < dt ? F(`ui.lt.tcNext`, { n: xe(i3) - r2.s }) : F(`ui.lt.tcDone`, { item: z.item(tt) }), { fs: `sm`, w: 700, c: s3 ? G.up : a3 ? G.sub : G.body, wrap: true, lay: { grow: 1, shrink: 1 } }));
      a3 ? c3.style({ px: Q(t2, 10.9) }) : yl(e4, t2, (e5) => {
        n2.picked = i3, oe2(), pe2.pop(v2[i3] ?? e5);
      }), !r2.block && r2.yh < r2.c.yeuHuyet && kl(e4, t2, pt);
    }
  } })), me2 = (e4) => {
    m2() || r2.lock || (p2 = e4, s2.run(() => B(`ltArt`, { g: e4.g, t: e4.t }), { key: e4, until: () => R.tuLuyen?.lt?.tt?.[e4.g] === e4.t }));
  }, ge2 = () => gt.map((e4, t2) => ({ at: F(`ui.lt.art.row`, { n: wt[t2] }), open: ft(r2.lt, t2), lock: F(`ui.lt.art.at`, { trong: z.ltTrong(wt[t2] - 1) }), picked: r2.lt.tt?.[t2], options: e4.map((e5) => ({ id: e5.id, name: ji(`content.ltArt.${e5.id}.name`, e5.name), desc: ji(`content.ltArt.${e5.id}.desc`, e5.desc) })) })), _e2 = null, ve2 = 0, be2 = (e4) => {
    let t2 = _e2;
    _e2 = null, t2 && e4.add(t2);
  };
  function Se2(e4, t2) {
    let n3 = N2() ? new W(t2, { dir: `col`, align: `stretch`, grow: 1 }) : null;
    if (ac(e4, t2, { detail: n3 ?? void 0, icon: `eff-ltThietBo`, title: F(`ui.lt.mode.art`), view: p2, onview: (e5) => {
      p2 = e5, oe2();
    }, rows: ge2(), pending: s2.on ? s2.key : void 0, attempt: s2.key, onpick: me2, lock: r2.lock || (m2() && !s2.on ? F(`ui.kit.loadLate`) : void 0), note: F(`ui.lt.art.note`, { s: at / 1e3 }), noHead: ee2(), bigPick: ee2() ? { icon: Z(t2, 30), name: Q(t2, 15.5), desc: Q(t2, 12), w: Z(t2, 190), h: Z(t2, 40), px: Q(t2, 15.5) } : void 0 }), n3) {
      let t3 = n3.kids[0];
      t3 && (n3.detach(t3), t3.lay.grow = 0, e4.add(t3)), _e2?.destroy(), _e2 = n3, ve2++;
    }
  }
  function Ce2(e4, t2, n3) {
    let i3 = n3 + 1, a3 = r2.s >= i3 * 10, o3 = !a3 && i3 === r2.trong, s3 = F(`ui.lt.trongN`, { n: i3, max: Et.length }), c3 = a3 ? F(`ui.lt.rowDone`) : o3 ? F(`ui.lt.step`, { n: r2.step, max: 10 }) : ne2(i3) || F(`ui.lt.rowNext`), l3 = L.narrow && (o3 || a3), u3 = !L.narrow && dd();
    if (wl(e4, t2, { lead: u3 ? void 0 : new Sc(t2, {}, L.narrow ? 52 : 64, { name: z.ltTrong(n3), glyph: `icon/ltg-${i3}`, on: a3 || o3, tier: +!!a3, lock: !!ne2(i3) && !a3 && !o3 }), kicker: l3 || u3 ? `` : s3, name: z.ltTrong(n3), ...u3 ? { px: { name: Q(t2, 33), sub: Q(t2, 22.5) } } : {}, sub: l3 || u3 ? `${s3} · ${c3}` : c3, subColor: a3 ? G.up : G.body, tail: u3 ? new Lo(t2, { shrink: 0 }, F(`ui.tl.tab.luyenThe`), [[`luyen-the`, F(`ui.lt.how`)], F(`ui.lt.tcNote`, { item: z.item(tt) })], Z(t2, 37)) : new Co(t2, {}, F(`ui.tl.tab.luyenThe`), [[`luyen-the`, F(`ui.lt.how`)], F(`ui.lt.tcNote`, { item: z.item(tt) })]) }), o3 || a3) {
      let n4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: L.narrow ? 3 : 4, pad: [2, 0] }));
      for (let e5 = 0; e5 < 10; e5++) {
        let i4 = e5 < (a3 ? 10 : r2.step);
        n4.add(new U(t2, { h: dd() && !L.short ? Z(t2, X() ? 7 : 12) : L.narrow ? 7 : 9, grow: 1, w: 0 }, i4 ? `lt-seg-on` : `lt-seg`, { r: $a.pill, fill: i4 ? [[0, H.jade300], [1, H.jade500]] : H.sky200 }));
      }
    }
  }
  function Te2(e4, t2, n3) {
    let i3 = n3 + 1, a3 = (e5) => e5.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 }));
    if (i3 === r2.trong && r2.s < dt) {
      e4.add(c2.strip(t2));
      let n4 = he(r2.lt), i4 = r2.s < dt ? he({ ...r2.lt, s: r2.s + 1 }) : null, o3 = a3(e4), s3 = dd() ? fd(t2) : void 0;
      s3 && (o3.lay.gap = Z(t2, X() ? 6 : 16));
      for (let e5 of zs.filter((e6) => (n4[e6] ?? 0) || (i4?.[e6] ?? 0))) {
        let r3 = i4 ? (i4[e5] ?? 0) - (n4[e5] ?? 0) : 0, a4 = r3 && /[1-9]/.test(V(e5, r3)) ? V(e5, r3) : void 0;
        c2.row(e5, o3.add(new rc(t2, {}, { icon: rs[e5] ?? rs[e5.replace(/Pct$/, ``)], emphasis: true, label: Aa(e5), value: V(e5, n4[e5] ?? 0), inc: a4, tip: () => ns(e5), px: s3 })));
      }
    } else {
      let r3 = he({ s: i3 * 10, v: 2 });
      e4.add(Y(t2, F(`ui.lt.atDone`, { name: z.ltTrong(n3) }), { fs: `xs`, c: G.body, wrap: true }));
      let o3 = a3(e4);
      for (let e5 of zs.filter((e6) => r3[e6])) o3.add(new rc(t2, {}, { icon: rs[e5] ?? rs[e5.replace(/Pct$/, ``)], emphasis: true, label: Aa(e5), value: V(e5, r3[e5] ?? 0) }));
    }
  }
  function Oe2(t2, i3) {
    if (L.narrow || t2.add(u2(i3)), n2.mode === `forge` && Ce2(t2, i3, r2.sel), n2.mode === `phach`) return Me2(t2, i3);
    if (n2.mode === `art`) return Se2(t2, i3);
    r2.selN === r2.trong && (r2.block === `realm` || r2.block === `tower`) && t2.add(Y(i3, ne2(r2.trong), { fs: `xs`, c: G.warn, wrap: true })), Te2(t2, i3, r2.sel);
    let a3 = r2.s >= xe(r2.sel), s3 = r2.lt.tc?.[r2.sel], c3 = r2.sel;
    if (dd() && !L.narrow && !a3) {
      t2.add(new W(i3, { dir: `row`, justify: `center`, pad: [Z(i3, 6), 0] })).add(new q(i3, {}, { px: Q(i3, 21), weight: 700, color: G.sub }, 1.2, 0, F(`ui.lt.tcNext`, { n: xe(c3) - r2.s })));
      return;
    }
    let l3 = t2.add(new W(i3, { dir: `col`, align: `stretch`, gap: 6 })), d3 = l3.add(new W(i3, { dir: `row`, align: `center`, gap: 6 }));
    d3.add(new K(i3, 24, `sparkles`, H.gold700)), d3.add(nc(i3, [[F(`ui.lt.tc`), { fs: L.narrow ? `lg` : `xl`, w: 800, c: G.title }], [` · ${F(`ui.lt.tcAt`, { trong: z.ltTrong(c3) })}`, { fs: L.narrow ? `sm` : `md`, c: G.sub }]], { shrink: 1 })), d3.add(new U(i3, { h: 1.5, grow: 1, minW: 12 }, `lt-tc-line`, { r: 0, fill: [[0, H.sky300], [1, to(H.sky300, 0)]] }));
    let f3 = l3.add(new W(i3, { dir: `row`, align: `start`, gap: 6 }));
    (ut[c3] ?? []).forEach((t3, n3) => {
      let l4 = `${c3}:${n3}`, u3 = Object.keys(t3.mods)[0], d4 = f3.add(new W(i3, { dir: `col`, align: `stretch`, gap: 2, grow: 1, w: 0 })), p4 = d4.add(new W(i3, { dir: `row`, justify: `center` })).add(new Po(i3, {}, { size: L.narrow ? 52 : 76, icon: rs[u3] ?? `sparkles`, lock: !a3, done: s3 === n3, sel: s3 === n3 || o2.at(l4) })), h3 = !a3 || s3 === n3 ? void 0 : s3 === void 0 ? () => {
        if (m2() || r2.lock) return;
        let i4 = jo(e3.w.scene, go(p4), { icon: `luyen-the`, title: F(`ui.lt.tcConfirm`, { name: z.ltTc(c3, n3) }), confirmLabel: F(`ui.lt.tcOk`), body: (e4, n4, r3, i5) => {
          e4.add(Wo(n4, i5, `${oc(t3.mods)} · ${F(`ui.lt.tcLock`, { item: z.item(tt) })}`, G.body));
        }, onconfirm: () => {
          m2() || Ca(`ltTc`) || (ho(i4), o2.run(() => B(`ltTc`, { i: c3, t: n3 }), { key: l4, until: () => R.tuLuyen?.lt?.tc?.[c3] === n3 }));
        } });
      } : () => {
        if (m2() || r2.lock) return;
        let i4 = ut[c3][s3];
        cl(e3.w.scene, go(p4), { item: tt, title: F(`ui.lt.tcSwapTitle`, { name: z.ltTc(c3, n3) }), what: `${z.ltTc(c3, s3)} (${oc(i4.mods)}) → ${z.ltTc(c3, n3)} (${oc(t3.mods)})`, pend: o2, key: l4, send: () => B(`ltTc`, { i: c3, t: n3, pay: true }), until: () => R.tuLuyen?.lt?.tc?.[c3] === n3 });
      };
      h3 && !m2() && !r2.lock ? p4.onTap(() => h3()) : p4.onTap(() => po(e3.w.scene, go(p4), z.ltTc(c3, n3), oc(t3.mods))), d4.add(new es(i3, {}, { px: i3.fs(L.narrow ? `sm` : `lg`), weight: 800, color: s3 === n3 ? H.gold800 : G.title, align: `center` }, z.ltTc(c3, n3), 1.2));
    }), (m2() || r2.lock) && l3.add(new Dc(i3, {}, m2() ? `cycle` : `padlock`, r2.lock || F(`ui.kit.loadLate`), { fs: `xs`, color: G.body })), a3 && l3.add(Y(i3, F(s3 === void 0 ? `ui.lt.tcPick` : `ui.lt.tcDone`, { item: z.item(tt) }), { fs: `xs`, c: G.sub, wrap: true })), !(r2.s >= r2.selN * 10) && r2.selN === r2.trong && kl(t2, i3, pt);
    let p3 = ye(r2.lt) ? ` ${F(`ui.lt.aura`, { p: ki(Math.abs(lt.ltHoThe.mods?.dmgTakenPct ?? 0) * 100), max: lt.ltHoThe.maxStacks ?? 1 })}` : ``;
    t2.add(Y(i3, `${F(`ui.lt.crit`, { p: ki(ct * 100) })}${p3}`, { fs: `xs`, c: G.sub, wrap: true }));
  }
  let ke2 = (e4) => e4 >= 6 ? F(`ui.lt.ph.qDao`) : z.rarity(_t[e4] ? e4 : 0), Ae2 = (e4) => e4 >= 6 ? hd : (_t[e4] ?? _t[0]).color;
  function je2(e4, t2, n3) {
    let r3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, 6), pad: [Z(t2, 10), 0, 0, 0] }));
    r3.add(new q(t2, {}, { px: Q(t2, 12), weight: 700, color: G.body }, 1.3, 0, F(`ui.r2lt.odds`, { q: ke2(n3) })));
    let i3 = r3.add(new fs(t2, {}, Z(t2, 10), Z(t2, 6)));
    et(n3).forEach((e5, n4) => {
      let r4 = i3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 4) }));
      r4.add(new So(t2, { shrink: 0 }, { text: ke2(n4), color: Ae2(n4), solid: true })).tx.style({ px: Q(t2, 11.5) }), r4.add(new q(t2, {}, { px: Q(t2, 12), weight: 800, color: G.title }, 1.3, 0, ki(Math.round(e5 * 10) / 10)));
    });
  }
  function Me2(e4, t2) {
    let i3 = r2.lt, a3 = r2.sel, o3 = Ee(r2.realm), s3 = Re(i3, a3) && !!i3.ph?.[a3]?.length, c3 = i3.ph?.[a3] ?? [], l3 = i3.pend?.i === a3 ? i3.pend.lines : null, u3 = Ze(a3), d3 = [4, 6, 8, 10].find((e5) => e5 > r2.realm), f3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 6 })), p3 = et(o3).map((e5, t3) => `${ke2(t3)} ${ki(Math.round(e5 * 10) / 10)}`).join(` · `), h3 = ee2(), g3 = A2();
    !h3 && !g3 && wl(f3, t2, { mau: true, lead: new Sc(t2, {}, ul(t2), { name: z.ltTrong(a3), glyph: `icon/ltg-${a3 + 1}`, on: s3, tier: +!!s3, lock: !s3 }), kicker: F(`ui.lt.mode.phach`), name: F(`ui.lt.ph.title`, { trong: z.ltTrong(a3) }), sub: F(`ui.lt.ph.capNow`, { q: ke2(o3) }), tail: new Co(t2, {}, F(`ui.lt.mode.phach`), [[`luyen-the`, F(`ui.lt.ph.how`, { pity: 60 })], F(`ui.lt.ph.oddsLine`, { cap: ke2(o3), odds: p3 })]) }), g3 && wl(f3, t2, { kicker: ``, name: F(`ui.lt.ph.title`, { trong: z.ltTrong(a3) }), sub: `${F(`ui.lt.mode.phach`)} · ${F(`ui.lt.ph.capNow`, { q: ke2(o3) })}`, px: { name: Q(t2, 33), sub: Q(t2, 22.5) }, tail: new Lo(t2, { shrink: 0 }, F(`ui.lt.mode.phach`), [[`luyen-the`, F(`ui.lt.ph.how`, { pity: 60 })], F(`ui.lt.ph.oddsLine`, { cap: ke2(o3), odds: p3 })], Z(t2, 37)) });
    let _3 = () => {
      if (!s3) return;
      let e5 = Math.min(i3.pp ?? 0, 59), n3 = h3 ? Q(t2, l3 ? 12 : 11.4) : g3 ? Q(t2, 17) : bl(t2, 14);
      f3.add(new Fc(t2, h3 || g3 ? { dy: Z(t2, 6) } : {}, n3 ? { px: n3, weight: 700, color: G.title } : void 0, h3 && !l3 ? H.jade500 : H.gold500, { h: h3 ? Z(t2, 9) : g3 ? Z(t2, 12) : ml(t2, 11, Ho(9, t2)) })).set(e5, 60, F(`ui.lt.ph.pity`, { n: 60 - e5, q: ke2(o3) }));
    };
    !h3 && !g3 && _3();
    let v3 = (e5) => e5.k === `atk` ? F(`ui.lt.ph.atk`) : Aa(e5.k), y3 = (e5) => V(e5.k === `atk` ? `patkPct` : e5.k, st(e5)), b3 = (e5, i4, a4, o4) => {
      let s4 = !!o4 && e5.q > o4.q, c4 = f3.add(new W(t2, { dir: `row`, align: `center`, gap: g3 ? Z(t2, 16) : 8, minH: h3 ? Z(t2, 34) : g3 ? Z(t2, 56) : ml(t2, 44, L.narrow ? 38 : 44) }));
      c4.add(new W(t2, { minW: L.narrow ? 46 : 56, shrink: 0, dir: `row` })).add(new So(t2, {}, { text: ke2(e5.q), color: Ae2(e5.q), solid: true }));
      let l4 = c4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 })), d4 = l4.add(Y(t2, v3(e5), { fs: `lg`, w: 700, c: s4 ? G.up : G.title, wrap: true }));
      h3 || g3 ? d4.style({ px: Q(t2, h3 ? 12.4 : 21) }) : fl(d4, t2, 15), e5.q >= 6 && l4.add(Y(t2, F(`ui.lt.ph.daoExtra`, { line: Object.entries(Be).map(([e6, t3]) => `${Aa(e6)} ${V(e6, t3)}`).join(` · `) }), { fs: `xs`, w: 700, c: hd, wrap: true }));
      let p4 = c4.add(new q(t2, { shrink: 0 }, { px: t2.fs(L.short ? `x2` : `lg`), weight: 800, color: s4 ? G.up : G.title }, 1.45, 0, y3(e5)));
      if (h3 || g3 ? p4.style({ px: Q(t2, h3 ? 13 : 22.5) }) : fl(p4, t2, 17), a4) {
        let e6 = n2.locks.includes(i4), a5 = !e6 && n2.locks.length >= u3 - 1;
        c4.add(new J(t2, {}, { size: L.row, variant: `soft`, icon: e6 ? `padlock` : `padlock-open`, selected: e6, tip: F(e6 ? `ui.lt.ph.locked` : `ui.lt.ph.lock`), disabled: m2() || !!r2.lock || a5, reason: r2.lock || (m2() ? F(`ui.kit.loadLate`) : a5 ? F(`ui.lt.ph.lockMax`) : void 0) }, () => {
          n2.locks = e6 ? n2.locks.filter((e7) => e7 !== i4) : [...n2.locks, i4].sort(), oe2();
        }));
      }
    };
    if (!s3) {
      let e5 = f3.add(new W(t2, { dir: `row`, align: `center`, gap: 4 }));
      e5.add(new K(t2, oo(14), `padlock`)), e5.add(Y(t2, F(`ui.lt.ph.closed`, { trong: z.ltTrong(a3) }), { fs: `xs`, c: G.sub, wrap: true })), f3.add(Y(t2, F(`ui.lt.ph.preview`, { n: u3 }), { fs: `xs`, w: `b`, c: G.body, wrap: true }));
      let n3 = f3.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 })), r3 = et(o3), i4 = Math.max(...r3, 1);
      r3.forEach((e6, r4) => {
        let a4 = Ae2(r4), o4 = a4.startsWith(`#`) ? a4 : H.sky500, s4 = n3.add(new W(t2, { dir: `row`, align: `center`, gap: 8, minH: 24 }));
        s4.add(new W(t2, { minW: L.narrow ? 46 : 56, shrink: 0, dir: `row` })).add(Y(t2, ke2(r4), { fs: `sm`, w: 800, c: Ya(a4) })), s4.add(new fo(t2, { h: 10, grow: 1, shrink: 1 }, (t3, n4, r5, a5) => {
          t3.beginPath(), t3.roundRect(0, 0, r5, a5, a5 / 2), t3.fillStyle = H.sky100, t3.fill();
          let s5 = Math.max(a5, r5 * e6 / i4), c4 = t3.createLinearGradient(0, 0, 0, a5);
          c4.addColorStop(0, `#ffffff`), c4.addColorStop(0.35, o4), c4.addColorStop(1, o4), t3.beginPath(), t3.roundRect(0, 0, s5, a5, a5 / 2), t3.fillStyle = c4, t3.fill();
        })), s4.add(Y(t2, ki(Math.round(e6 * 10) / 10), { fs: `sm`, w: 900, c: G.title, lay: { shrink: 0, minW: 48 } }));
      });
    } else if (l3) {
      let e5 = L.narrow, n3 = (n4, r4) => Q(t2, e5 ? r4 : n4), r3 = (n4, r4) => Z(t2, e5 ? r4 : n4), i4 = L.short, a4 = r3(10, 6), o4 = r3(8, 6), s4 = n3(14.5, 12), u4 = n3(16, 13), d4 = (n4) => i4 ? [n4.add(new W(t2, { w: r3(40, 26), shrink: 0 })), new W(t2, {}), new W(t2, {}), n4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }))] : [n4.add(new W(t2, { w: r3(40, 30), shrink: 0 })), n4.add(new W(t2, { dir: `col`, align: `stretch`, grow: 1, basis0: true, shrink: 1 })), n4.add(new W(t2, { w: r3(24, 16), shrink: 0, dir: `row`, justify: `center` })), n4.add(new W(t2, { dir: `col`, align: `stretch`, grow: e5 ? 1 : 1.3, basis0: true, shrink: 1 }))], p4 = (e6, n4, r4, i5, a5) => {
        for (let o5 of n4.match(/[^ ]* |[^ ]+$/g) ?? []) o5 && e6.add(new q(t2, { shrink: 0 }, { px: r4, weight: i5, color: a5 }, 1.4, 0, o5.replace(/ $/, ` `)));
      }, m3 = (e6, r4) => {
        e6.add(new So(t2, { shrink: 0 }, { text: ke2(r4), color: Ae2(r4), solid: true })).tx.style({ px: n3(14, 11.5) });
      };
      if (!i4) {
        let e6 = d4(f3.add(new W(t2, { dir: `row`, align: `center`, gap: a4, pad: [0, o4] })));
        e6[1].add(new q(t2, {}, { px: s4, weight: 700, color: G.sub }, 1.3, 0, F(`ui.lt.ph.old`))), e6[3].add(new q(t2, {}, { px: s4, weight: 700, color: G.sub }, 1.3, 0, F(`ui.lt.ph.new`)));
      }
      l3.forEach((l4, h4) => {
        let g4 = c3[h4], _4 = !!g4 && g4.k === l4.k && g4.q === l4.q, b4 = !g4 || l4.q > g4.q || l4.q === g4.q && l4.k === g4.k && st(l4) > st(g4), x3 = f3.add(new U(t2, { dir: `row`, align: `center`, gap: a4, minH: r3(56, 44), pad: [r3(5, 4), o4] }, `lt-better`, b4 ? { r: $a.md, fill: to(H.jade500, 0.12) } : null)), [S3, C3, w3, T3] = d4(x3);
        if (S3.add(new q(t2, {}, { px: n3(17, 12.5), weight: 800, color: G.body }, 1.3, 0, F(`ui.dv.van.slot`, { n: h4 + 1 }))), i4) {
          let e6 = T3.add(new fs(t2, {}, r3(6, 4), 0));
          if (m3(e6, l4.q), p4(e6, v3(l4), u4, 800, G.title), p4(e6, y3(l4), u4, 800, b4 ? G.up : G.title), b4 && e6.add(Zo(t2, 1)).style({ px: n3(15, 11) }), g4) {
            let e7 = T3.add(new fs(t2, {}, r3(5, 3), 0));
            p4(e7, `${ke2(g4.q)} · ${v3(g4)} ${y3(g4)}`, n3(14.5, 11.5), 500, G.sub);
          }
          _4 && x3.c.setAlpha(0.5);
          return;
        }
        if (g4) {
          let n4 = C3.add(new fs(t2, {}, r3(5, 4), 0));
          e5 ? m3(n4, g4.q) : p4(n4, ke2(g4.q), s4, 800, Ya(Ae2(g4.q))), p4(n4, `· ${v3(g4)} ${y3(g4)}`, s4, 500, G.sub);
        }
        w3.add(new q(t2, {}, { px: u4, weight: 800, color: G.sub }, 1.2, 0, `→`));
        let E3 = T3.add(new fs(t2, {}, r3(6, 4), 0));
        m3(E3, l4.q), p4(E3, v3(l4), u4, 800, G.title), p4(E3, y3(l4), u4, 800, b4 ? G.up : G.title), b4 && E3.add(Zo(t2, 1)).style({ px: n3(15, 11) }), _4 && x3.c.setAlpha(0.5);
      });
    } else c3.forEach((e5, t3) => b3(e5, t3, true));
    (h3 || g3 && l3) && _3(), h3 && l3 && N2() && f3.add(new W(t2, { h: Z(t2, 16) })), h3 && s3 && !l3 && je2(f3, t2, o3), d3 && fl(f3.add(Y(t2, F(`ui.lt.ph.capNext`, { realm: z.realm(d3), q: ke2(Ee(d3)) }), { fs: `sm`, c: G.sub, wrap: true })), t2, 13);
  }
  function Ne2() {
    if (de2?.c.active) {
      let t3 = JSON.stringify([Oi.locale, n2.mode, ue2(), dd()]);
      de2.sig !== t3 && (de2.sig = t3, de2.clear(), fe2(de2, e3.r));
    }
    if (!T2) return;
    v2.forEach((e4, t3) => {
      let n3 = t3 + 1, i4 = r2.s >= n3 * 10, a4 = !i4 && n3 === r2.trong, o3 = !i4 && !a4 ? ne2(n3) : ``;
      e4.set({ name: z.ltTrong(t3), glyph: `icon/ltg-${n3}`, on: i4 || a4, tier: i4 ? r2.s >= dt && n3 === Et.length ? 3 : n3 >= 7 ? 2 : 1 : 0, segs: a4 ? 10 : 0, lit: a4 ? r2.step : 0, lock: !!o3, sel: r2.sel === t3, can: a4 && r2.can, dot: r2.pending === t3, label: a4 ? `${r2.step}/10` : void 0, pulse: a4 || i4 && n3 === r2.trong - 1 && _2 === h2 ? h2 : 0, big: !a4 && _2 === h2 });
    }), y2?.update(`${r2.s}`);
    let t2 = r2.trong <= 3 ? H.gold700 : r2.trong <= 6 ? H.jade500 : H.gold400, i3 = Math.round(T2 * 0.44), a3 = `${JSON.stringify(r2.look)}|${t2}|${i3}`;
    if (b2 && a3 !== x2 && (x2 = a3, b2.clear(), b2.add(new Fo(e3.r, {}, r2.look, i3, 0, t2)), b2.lay.abs = { x: (T2 - i3 * 0.95) / 2, y: T2 * 0.61 - i3 * 1.02 }), S2 && (S2[0].text = `${r2.s}/${dt}`, S2[1].text = F(`ui.lt.steps`)), C2 && S2 && E2) {
      C2.c.visible = true, C2.lay.abs = { x: 0, y: Math.round(k2 + T2 * 0.9) };
      for (let t3 of S2) t3.style({ px: Q(e3.r, 18.5), stroke: 4 });
      Ve2();
    } else if (C2 && S2) {
      let t3 = n2.mode === `phach` && !A2(), r3 = e3.r.fs(t3 ? `md` : L.short ? `x2` : w2 ? `xl` : `x2`);
      C2.c.visible = !(t3 && w2), C2.lay.abs = t3 ? { x: 0, y: 0 } : { x: 0, y: M2 ?? T2 * (w2 ? 0.84 : 0.85) }, C2.lay.justify = t3 ? `start` : `center`;
      for (let e4 of S2) e4.style({ px: r3, stroke: t3 || w2 ? 4 : 6 });
    }
    if (j2?.box.c.active) {
      let t3 = j2, i4 = n2.mode === `phach` && !r2.lt.pend && Re(r2.lt, r2.sel) && !!r2.lt.ph?.[r2.sel]?.length, a4 = Math.min(r2.lt.pp ?? 0, 59);
      if (t3.box.c.visible = i4, i4 && (t3.tx.text = F(`ui.lt.ph.pity`, { n: 60 - a4, q: ke2(Ee(r2.realm)) }), lo(t3.tx, t3.px, t3.w, 0.7), t3.bar.set({ value: a4 / 60 })), i4 && C2 && S2 && !E2) {
        let n3 = t3.box.lay.abs?.y ?? 0, r3 = e3.r.fs(L.short ? `x2` : w2 ? `xl` : `x2`) * 1.25;
        C2.lay.abs = { x: 0, y: Math.min(M2 ?? T2 * (w2 ? 0.84 : 0.85), Math.round(n3 - r3 - Z(e3.r, 10))) };
      }
    }
  }
  let Fe2 = () => r2.phHere && !r2.lt.pend && r2.pills < r2.rollNeed, Ie2 = () => [{ item: pt, have: r2.yh, need: r2.c.yeuHuyet }, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }], Le2 = () => A2() && n2.mode === `phach` && r2.phHere && !r2.lt.pend && !r2.lock;
  function ze2(t2, i3) {
    let o3 = t2.add(new W(i3, { dir: `col`, align: `center`, gap: Z(i3, 14), grow: 1, pad: [0, 0, Z(i3, 26), 0] }));
    if (r2.rollNeed && o3.add(eu(i3, e3.w.scene, { item: Pe, have: r2.pills, need: r2.rollNeed, slash: true, line: true })), r2.freeRoll && o3.add(new q(i3, {}, { px: Q(i3, 19.5), weight: 800, color: G.up }, 1.2, 0, F(`ui.lt.ph.freeLeft`))), Fe2()) {
      gl.add(hu(o3, i3, e3.w.scene, du(Pe), { len: Z, lit: Q }));
      return;
    }
    gl.add(o3.add(Tl(i3, { text: r2.freeRoll && !n2.locks.length ? F(`ui.lt.ph.rollFree`) : F(`ui.lt.ph.roll`), icon: `tay-phach-dan`, costs: [], busy: a2.at(`roll:${r2.sel}`), disabled: m2() || !r2.canRoll, reason: m2() ? F(`ui.kit.loadLate`) : r2.canRoll ? void 0 : Zl(Ma([z.item(Pe), r2.pills, r2.rollNeed])) }, ie2, { w: [342, 190], h: [60, 40], px: [24, 15.5], cpx: [19.5, 12.5], ic: [30, 22] })));
  }
  function Ve2() {
    if (!E2?.c.active) return;
    let t2 = n2.mode === `phach` ? r2.sel : r2.pending >= 0 ? r2.pending : r2.trong - 1, i3 = t2 + 1, a3 = r2.s >= i3 * 10, o3 = !a3 && i3 === r2.trong, c3 = n2.mode === `art` ? p2 ?? (s2.on ? s2.key : void 0) ?? sc(ge2()) : null, l3 = JSON.stringify([Oi.locale, n2.mode, t2, r2.s, r2.step, a3, o3, c3, r2.realm]);
    if (l3 === D2) return;
    D2 = l3, E2.clear();
    let u3 = e3.r, d3 = O2, f3 = ``, m3 = ``, h3 = [[`luyen-the`, F(`ui.lt.how`)], F(`ui.lt.tcNote`, { item: z.item(tt) })];
    if (n2.mode === `phach`) {
      let e4 = Ee(r2.realm);
      f3 = F(`ui.lt.ph.title`, { trong: z.ltTrong(t2) }), m3 = `${F(`ui.lt.mode.phach`)} · ${F(`ui.lt.ph.capNow`, { q: ke2(e4) })}`, h3 = [[`luyen-the`, F(`ui.lt.ph.how`, { pity: 60 })], F(`ui.lt.ph.oddsLine`, { cap: ke2(e4), odds: et(e4).map((e5, t3) => `${ke2(t3)} ${ki(Math.round(e5 * 10) / 10)}`).join(` · `) })];
    } else if (c3) {
      let e4 = gt[c3.g]?.[c3.t];
      f3 = e4 ? ji(`content.ltArt.${e4.id}.name`, e4.name) : F(`ui.lt.mode.art`), m3 = `${F(`ui.lt.mode.art`)} · ${F(`ui.lt.art.row`, { n: wt[c3.g] })}`, h3 = [F(`ui.lt.art.note`, { s: at / 1e3 })];
    } else f3 = z.ltTrong(t2), m3 = `${F(`ui.lt.trongN`, { n: i3, max: Et.length })} · ${a3 ? F(`ui.lt.rowDone`) : o3 ? F(`ui.lt.step`, { n: r2.step, max: 10 }) : ne2(i3) || F(`ui.lt.rowNext`)}`;
    let g3 = E2.add($l(u3, [{ text: f3, px: [33, 22.7], weight: 900 }, { text: m3, px: [22.5, 11.4] }]));
    if (g3.lay.abs = { x: Math.round(d3.l + Z(u3, 18)), y: Math.round(d3.t + Z(u3, 7)) }, n2.mode === `forge` && (o3 || a3)) {
      let e4 = Z(u3, 14.4), t3 = Z(u3, 1.2), n3 = Z(u3, 10), i4 = g3.add(new W(u3, { dir: `row`, gap: t3, pad: [Z(u3, 3), 0, 0, 0] }));
      for (let t4 = 0; t4 < 10; t4++) {
        let o4 = t4 < (a3 ? 10 : r2.step);
        i4.add(new U(u3, { w: e4, h: n3 }, `lt-h-pip-${+!!o4}-${Math.round(e4)}`, { r: $a.pill, fill: o4 ? [[0, `#86e48f`], [1, `#22a83e`]] : [[0, `#ffffff`], [1, `#e6edf6`]], border: [1, o4 ? `#178a3b` : `#bfcbdc`] }));
      }
    }
    let _3 = Z(u3, 25), v3 = n2.mode === `forge` ? F(`ui.tl.tab.luyenThe`) : F(`ui.lt.mode.${n2.mode}`);
    E2.add(new Lo(u3, { abs: { x: Math.round(d3.r - Z(u3, 14) - _3), y: Math.round(d3.t + Z(u3, 12)) } }, v3, h3, _3)), u3.dirty();
  }
  function He2(t2) {
    if (m2() || r2.lock || r2.ups < 2) return;
    let n3 = r2.s, a3 = r2.ups, o3 = JSON.stringify(r2.lt.tc), s3 = he(r2.lt), c3 = he({ ...r2.lt, s: n3 + a3 }), l3 = { yeuHuyet: 0, linhThach: 0 };
    for (let e4 = 0; e4 < a3; e4++) {
      let t3 = De(n3 + e4);
      l3.yeuHuyet += t3.yeuHuyet, l3.linhThach += t3.linhThach;
    }
    Gl(e3.w.scene, go(t2), { title: F(`ui.tl.tab.luyenThe`), icon: `luyen-the`, from: `${I(n3)}/${I(dt)} ${F(`ui.lt.steps`)}`, to: `${I(n3 + a3)}/${I(dt)} ${F(`ui.lt.steps`)}`, n: a3, action: F(`ui.lt.upN`, { n: a3 }), costs: [{ item: pt, have: r2.yh, need: l3.yeuHuyet }, { cur: `linhThach`, have: r2.linh, need: l3.linhThach }], gains: zs.filter((e4) => (s3[e4] ?? 0) || (c3[e4] ?? 0)).map((e4) => {
      let t3 = V(e4, s3[e4] ?? 0), n4 = V(e4, c3[e4] ?? 0);
      return { icon: rs[e4] ?? rs[e4.replace(/Pct$/, ``)], label: Aa(e4), value: t3, next: n4 === t3 ? void 0 : n4 };
    }), valid: () => {
      let e4 = R.tuLuyen?.lt, t3 = R.realm ?? 0, r3 = Math.max(R.tower?.solo ?? 0, R.tower?.party ?? 0), i3 = Fi(pt), s4 = R.linhThach ?? 0;
      return !!e4 && e4.s === n3 && JSON.stringify(e4.tc) === o3 && !Ca(`ltUp`) && !we(e4, t3, r3) && i3 >= l3.yeuHuyet && s4 >= l3.linhThach && Ws(e4, t3, r3, i3, s4) >= a3;
    }, pending: i2, run: () => re2(a3) });
  }
  function Ue2(t2, o3) {
    if (r2.lock) return sl(t2, o3, r2.lock);
    if (n2.mode === `phach`) {
      if (r2.lt.pend) {
        let e4 = X() ? t2.add(new W(o3, { dir: `row`, align: `center`, justify: `center`, gap: 10, grow: 1 })) : null, { mats: n3, acts: i3 } = e4 ? { mats: e4, acts: e4 } : Kl(t2, o3);
        e4 || Ul(n3, o3, `tay-phach-dan`, F(`ui.lt.ph.title`, { trong: z.ltTrong(r2.lt.pend.i) })), au(i3.add(new J(o3, e4 ? { grow: 1 } : {}, { size: L.ctl, variant: `soft`, busy: a2.at(`keep:${r2.lt.pend.i}:true`), disabled: m2(), reason: m2() ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.lt.ph.keepOld`) }, () => ae2(true))), o3), i3.add(new J(o3, e4 ? { grow: 1 } : {}, { size: L.ctl, variant: `success`, icon: `check-mark`, busy: a2.at(`keep:${r2.lt.pend.i}:false`), disabled: m2(), reason: m2() ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.lt.ph.keepNew`) }, () => ae2(false)));
      } else if (r2.phHere && ee2()) {
        let i3 = t2.add(new W(o3, { dir: `col`, align: `center`, gap: Z(o3, 8), grow: 1 }));
        if (r2.rollNeed && i3.add(eu(o3, e3.w.scene, { item: Pe, have: r2.pills, need: r2.rollNeed, slash: true, line: true })), r2.freeRoll && i3.add(new q(o3, {}, { px: Q(o3, 11.4), weight: 800, color: G.up }, 1.2, 0, F(`ui.lt.ph.freeLeft`))), Fe2()) {
          gl.add(hu(i3, o3, e3.w.scene, du(Pe), { len: Z, lit: Q }));
          return;
        }
        gl.add(i3.add(Tl(o3, { text: r2.freeRoll && !n2.locks.length ? F(`ui.lt.ph.rollFree`) : F(`ui.lt.ph.roll`), icon: `tay-phach-dan`, costs: [], busy: a2.at(`roll:${r2.sel}`), disabled: m2() || !r2.canRoll, reason: m2() ? F(`ui.kit.loadLate`) : r2.canRoll ? void 0 : Zl(Ma([z.item(Pe), r2.pills, r2.rollNeed])) }, ie2, { w: [315, 231], h: [71, 40], px: [22.5, 16], cpx: [19.5, 12.5], ic: [24, 28] })));
      } else if (r2.phHere) {
        let { mats: i3, acts: s3 } = Kl(t2, o3);
        if (r2.rollNeed && i3.add(Hl(o3, { item: Pe, have: r2.pills, need: r2.rollNeed })), r2.freeRoll && i3.add(Y(o3, F(`ui.lt.ph.freeLeft`), { fs: `sm`, c: G.up, wrap: true })), (!L.narrow || L.short) && s3.add(kc(o3)), Fe2()) {
          s3.add(gu(o3, e3.w.scene, du(Pe), L.ctl));
          return;
        }
        s3.add(new J(o3, {}, { size: L.ctl, variant: `success`, icon: `tay-phach-dan`, busy: a2.at(`roll:${r2.sel}`), disabled: m2() || !r2.canRoll, reason: m2() ? F(`ui.kit.loadLate`) : r2.canRoll ? void 0 : Zl(Ma([z.item(Pe), r2.pills, r2.rollNeed])), text: r2.freeRoll && !n2.locks.length ? F(`ui.lt.ph.rollFree`) : F(`ui.lt.ph.roll`) }, ie2));
      } else t2.add(kc(o3)), t2.add(new J(o3, {}, { size: L.ctl, variant: `soft`, icon: `luyen-the`, text: F(`ui.lt.ph.goForge`) }, () => le2(`forge`)));
      return;
    }
    if (!r2.block) {
      let n3 = [z.item(pt), r2.yh, r2.c.yeuHuyet], a3 = [F(`ui.money.linhThach`), r2.linh, r2.c.linhThach], { mats: s3, acts: c3 } = Kl(t2, o3), l3 = pu(Ie2());
      if (s3.add(Hl(o3, { item: pt, have: r2.yh, need: r2.c.yeuHuyet, go: l3 ? void 0 : Il, bare: ql() })), s3.add(Hl(o3, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach })), (!L.narrow || L.short) && c3.add(kc(o3)), l3) {
        c3.add(gu(o3, e3.w.scene, l3, L.ctl));
        return;
      }
      if (r2.ups >= 2) {
        let e4 = c3.add(new J(o3, {}, { size: L.ctl, variant: `cream`, icon: `upgrade`, busy: i2.at(r2.ups), disabled: m2(), reason: m2() ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.lt.upN`, { n: r2.ups }) }, () => He2(e4)));
        L.narrow || (au(e4, o3), e4.lay.minW = 120);
      }
      c3.add(new J(o3, {}, { size: L.ctl, variant: `success`, icon: `luyen-the`, busy: i2.at(1), disabled: m2() || !r2.can, reason: m2() ? F(`ui.kit.loadLate`) : r2.can ? void 0 : Zl(Ma(n3, a3)), text: F(`ui.lt.up`) }, () => re2()));
      return;
    }
    if (Ul(t2, o3, r2.block === `tc` ? `sparkles` : `padlock`, r2.block === `tc` ? F(`ui.lt.tcFirst`, { trong: z.ltTrong(r2.pending) }) : ne2(r2.trong)), r2.block === `realm` && t2.add(zl(o3)), r2.block === `tower` && t2.add(new J(o3, {}, { size: L.ctl, variant: `soft`, icon: `pagoda`, text: F(`ui.lt.goTower`) }, () => {
      Ji.windows.tuLuyen = false, la(`tranThapSu`);
    })), r2.block === `tc` && r2.pending >= 0) {
      let e4 = t2.add(new J(o3, {}, { size: L.ctl, variant: `primary`, icon: `sparkles`, text: F(`ui.lt.tcGo`) }, () => {
        n2.picked = r2.pending, oe2(), pe2.pop(e4);
      }));
    }
  }
  function We2(t2, n3) {
    let a3 = [z.item(pt), r2.yh, r2.c.yeuHuyet], o3 = [F(`ui.money.linhThach`), r2.linh, r2.c.linhThach], s3 = X(), c3 = (e4, t3) => Z(n3, s3 ? t3 : e4), l3 = xl(), u3 = t2.add(new W(n3, { dir: `col`, align: `stretch`, gap: l3 ? Z(n3, 10) : c3(22, 8), grow: 1, pad: [0, 0, s3 ? 0 : Z(n3, l3 ? 8 : 26), 0] })), d3 = u3.add(new W(n3, { dir: `row`, align: `center`, justify: s3 ? `between` : `start`, gap: l3 ? Z(n3, 12) : c3(30, 12) })), f3 = () => s3 ? d3.add(new W(n3, { dir: `row`, justify: `center`, grow: 1, basis0: true })) : d3, p3 = s3 ? { ic: [36, 30], name: [18, 12], val: [19.5, 17], plus: [27, 18] } : l3 ? { ic: [32, 30], name: [15, 12], val: [19.5, 17], plus: [27, 18] } : void 0, h3 = pu(Ie2()), g3 = !!h3;
    if (f3().add(eu(n3, e3.w.scene, { item: pt, have: r2.yh, need: r2.c.yeuHuyet, slash: g3 }, p3)), s3 && d3.add(new U(n3, { w: 1.5, h: Z(n3, 30) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), f3().add(eu(n3, e3.w.scene, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach, slash: g3 }, p3)), h3) {
      gl.add(hu(u3, n3, e3.w.scene, h3, { len: Z, lit: Q }));
      return;
    }
    let _3 = u3.add(new W(n3, { dir: `row`, align: `center`, justify: s3 ? `between` : `end`, gap: c3(10, 10) }));
    if (r2.ups >= 2) {
      let e4 = _3.add(new J(n3, {}, { variant: `line`, size: `lg`, icon: `upgrade`, busy: i2.at(r2.ups), disabled: m2(), reason: m2() ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.lt.upN`, { n: r2.ups }), dims: { h: c3(60, 44), minW: c3(110, 132) }, px: Q(n3, s3 ? 14 : 20) }, () => He2(e4)));
      gl.add(e4), Ge2.push([e4, c3(60, 44)]);
    }
    let v3 = _3.add(Tl(n3, { text: F(`ui.lt.up`), busy: i2.at(1), disabled: m2() || !r2.can, reason: m2() ? F(`ui.kit.loadLate`) : r2.can ? void 0 : Zl(Ma(a3, o3)), costs: [{ item: pt, have: r2.yh, need: r2.c.yeuHuyet }, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }] }, () => re2(), { w: [212, 186], h: [66, 46], px: [20.5, 14.5], cpx: [18.5, 12.5], ic: [22, 15] }));
    gl.add(v3);
  }
  let Ge2 = [];
  function Ke2() {
    Ge2.length = 0, r2.sel !== n2.lockOf && (n2.lockOf = r2.sel, n2.locks.length && (n2.locks = [], r2 = t(() => gd(n2))));
    let c3 = Ze(r2.sel);
    n2.locks.some((e4) => e4 >= c3) && (n2.locks = n2.locks.filter((e4) => e4 < c3), r2 = t(() => gd(n2))), Ne2();
    let l3 = JSON.stringify(n2.mode === `art` ? [Oi.locale, n2.mode, r2.s, r2.lt.tt, r2.lock, i2.on, a2.on, o2.on, s2.on, s2.key, p2] : [Oi.locale, r2.sel, r2.lt, r2.realm, r2.tower, r2.yh, r2.pills, n2.mode, n2.locks, r2.lock, i2.on, a2.on, a2.key, o2.on, o2.key, s2.on, s2.key]), m3 = JSON.stringify(n2.mode === `art` ? [l3, r2.block === `tc`, !!r2.lt.pend || r2.freeRoll && Re(r2.lt, 0), r2.artPending >= 0] : [l3, r2.trong]);
    if (pe2.sync(l3, m3, `${n2.mode}:${r2.sel}`), d2?.c.active) {
      let n3 = t(() => Ms(`luyenThe`));
      (n3 !== f2 || !d2.kids.length) && (f2 = n3, d2.clear(), d2.add(u2(e3.r)));
    }
    e3.big = n2.mode === `phach` ? 42 : 0, e3.bigW = n2.mode === `phach` && r2.lt.pend ? 130 : 0, e3.setFoot(JSON.stringify([l3, Vl(r2.linh, r2.c.linhThach), r2.can, r2.ups, r2.block, i2.on, a2.on, r2.freeRoll, r2.rollNeed, r2.canRoll, n2.mode === `art` && _e2 ? ve2 : 0]), n2.mode === `art` && _e2 ? be2 : !r2.lock && (n2.mode === `art` || n2.mode === `forge` && r2.block === `max` || !L.narrow && n2.mode === `forge` && !r2.block || Le2()) ? null : X() && dd() && !r2.lock && n2.mode === `forge` && !r2.block ? We2 : Ue2);
    for (let [e4, t2] of Ge2) e4.c.active && (e4.lay.h = t2);
    let h3 = N2() && n2.mode === `phach` && r2.lt.pend ? JSON.stringify(r2.lt.pend) : ``;
    if (h3 && h3 !== P2) {
      let t2 = e3.w.body;
      t2.restore(1e9), e3.w.scene.time.delayedCall(150, () => {
        t2.c.active && t2.scrollTo(t2.max);
      });
    }
    P2 = h3;
    let g3 = N2() && n2.mode === `art` && !h3 ? `art` : ``;
    if (g3 && g3 !== te2) {
      let t2 = e3.w.body;
      t2.restore(1e9), e3.w.scene.time.delayedCall(150, () => {
        t2.c.active && t2.scrollTo(t2.max);
      });
    }
    te2 = g3;
  }
  e3.watch(() => {
    let e4 = gd(n2);
    i2.on, a2.on, o2.on, s2.on, g2 >= 0 && e4.s > g2 && (h2++, Math.floor(e4.s / 10) > Math.floor(g2 / 10) && (_2 = h2)), g2 = e4.s, e4.lt.pend && n2.mode === `phach` && n2.picked !== e4.lt.pend.i ? (n2.picked = e4.lt.pend.i, r2 = t(() => gd(n2))) : r2 = e4, t(Ke2);
  });
}
var vd = (e3, t2) => Math.max(0, Math.min(e3.x + e3.w, t2.x + t2.w) - Math.max(e3.x, t2.x)) * Math.max(0, Math.min(e3.y + e3.h, t2.y + t2.h) - Math.max(e3.y, t2.y));
function yd(e3, t2, n2, r2, i2, a2) {
  let o2 = [], s2 = 4 * a2;
  return r2 = r2.map((e4) => ({ x: e4.x - s2, y: e4.y - s2, w: e4.w + 2 * s2, h: e4.h + 2 * s2 })), e3.map((e4, s3) => {
    let [c2, l2] = t2[s3], u2 = e4.x + e4.w / 2, d2 = e4.y + e4.h / 2, f2 = e4.x + e4.w, p2 = e4.y + e4.h, m2 = o2.map((e5) => ({ x: e5.x - a2, y: e5.y - a2, w: e5.w + 2 * a2, h: e5.h + 2 * a2 })), h2 = [[u2 - c2 / 2, e4.y - l2 - a2], [f2 + a2, d2 - l2 / 2], [e4.x - a2 - c2, d2 - l2 / 2], [u2 - c2 / 2, p2 + a2], [f2, e4.y - l2], [e4.x - c2, e4.y - l2], [f2, p2], [e4.x - c2, p2], [u2 - c2 / 2, p2 + a2 + l2], [f2 + a2 + c2 / 2, d2 - l2 / 2], [e4.x - a2 - c2 * 1.5, d2 - l2 / 2], [f2 + a2, p2 + a2], [e4.x - a2 - c2, p2 + a2]], g2 = h2[0], _2 = 1 / 0;
    for (let [e5, t3] of h2) {
      let a3 = { x: e5, y: t3, w: c2, h: l2 }, o3 = 10 * (c2 * l2 - vd(a3, i2));
      for (let e6 of m2) o3 += 10 * vd(a3, e6);
      for (let e6 of r2) o3 += 10 * vd(a3, e6);
      for (let e6 of n2) o3 += vd(a3, e6);
      o3 < _2 && (_2 = o3, g2 = [e5, t3]);
    }
    for (let e5 of r2) {
      if (!(vd({ x: g2[0], y: g2[1], w: c2, h: l2 }, e5) > 0 && e5.y + e5.h / 2 < g2[1] + l2 / 2)) continue;
      let t3 = [g2[0], Math.min(e5.y + e5.h, i2.y + i2.h - l2)];
      m2.some((e6) => vd({ x: t3[0], y: t3[1], w: c2, h: l2 }, e6) > 0) || (g2 = t3);
    }
    let v2 = (e5) => r2.some((t3) => vd(e5, t3) > 0) || m2.some((t3) => vd(e5, t3) > 0);
    if (v2({ x: g2[0], y: g2[1], w: c2, h: l2 })) {
      let e5 = [...m2, ...r2], t3 = [g2[0], i2.x, i2.x + i2.w - c2, ...e5.flatMap((e6) => [e6.x - c2 - a2, e6.x + e6.w + a2])], o3 = [g2[1], i2.y, i2.y + i2.h - l2, ...e5.flatMap((e6) => [e6.y - l2 - a2, e6.y + e6.h + a2])], s4 = 1 / 0;
      for (let e6 of t3) for (let t4 of o3) {
        let r3 = { x: e6, y: t4, w: c2, h: l2 };
        if (vd(r3, i2) < c2 * l2 - 0.01 || v2(r3)) continue;
        let a3 = Math.abs(e6 + c2 / 2 - u2) + Math.abs(t4 + l2 / 2 - d2) + n2.reduce((e7, t5) => e7 + vd(r3, t5), 0);
        a3 < s4 && (s4 = a3, g2 = [e6, t4]);
      }
    }
    return o2.push({ x: g2[0], y: g2[1], w: c2, h: l2 }), g2;
  });
}
function bd(e3, t2 = 0.9) {
  let n2 = 1;
  for (let r2 = 0; r2 < e3.length; r2++) for (let i2 = r2 + 1; i2 < e3.length; i2++) {
    let [a2, o2, s2] = e3[r2], [c2, l2, u2] = e3[i2];
    n2 = Math.min(n2, Math.max(Math.abs(a2 - c2), Math.abs(o2 - l2)) / (t2 * (s2 + u2) / 2));
  }
  return n2;
}
var xd = (e3) => X() || L.narrow ? Cl(e3) : { icon: Z(e3, 30), label: Q(e3, 18.5), value: Q(e3, 19.5) }, Sd = { sat: H.rose600, ho: `#1f9e94`, hoa: H.jade500 }, Cd = { sat: `sat`, ho: `thuat`, hoa: `ho` }, wd = [[15.7, 70.1], [75.7, 57.5], [21.4, 55.4], [78, 41.8], [26, 40.7], [73.4, 26], [35.3, 26], [58.4, 47], [53.8, 16.6]], Td = { d: [[21.8, 60.6], [71.6, 51.4], [26.5, 50.7], [74.3, 40.6], [31.6, 39.9], [70.4, 29.7], [38.2, 30.1], [59.1, 44.5], [54.4, 22.7]], m: [[26.3, 67.7], [74.4, 53.9], [28.4, 53.9], [74.4, 39.1], [33.6, 39.1], [70, 25.7], [37.4, 25.7], [54, 46.5], [52.6, 20.9]] }, Ed = { d: [0.135, 0.17], m: [0.184, 0.206], sq: [0.162, 0.179] }, Dd = { d: 1200 / 1544, m: 1080 / 1594, sq: 1386 / 1524 }, Od = () => `art/dao-qua-cay-h-${X() ? `m` : `d`}`, kd = () => Ei(Od()) && !L.short ? Od() : null, Ad = (e3) => F(`ui.dq.branch.${e3}`), jd = (e3) => F(`ui.dq.qua.${e3 + 1}`), Md = (e3, t2) => `icon/${br(e3) ? `dq-dai` : `dq-qua`}-${t2}`;
function Nd(e3, t2) {
  let n2 = Or({ pick: e3, vi: t2, dn: 0, tv: 0 }), r2 = Or({ pick: e3, vi: 0, dn: 0, tv: 0 }), i2 = {};
  for (let e4 in n2) {
    let t3 = (n2[e4] ?? 0) - (r2[e4] ?? 0);
    Math.abs(t3) > 1e-9 && (i2[e4] = t3);
  }
  return i2;
}
function Pd(e3) {
  let t2 = Ur[e3].mods, n2 = (e4 = 0) => ki(Math.round(Math.abs(e4) * 1e4) / 100);
  return e3 === `sat` ? F(`ui.dq.yDesc.sat`, { pct: Math.round($r * 100), v: n2(t2.dmgPct) }) : e3 === `ho` ? F(`ui.dq.yDesc.ho`, { pct: Math.round(Qr * 100), v: n2(t2.dmgTakenPct) }) : F(`ui.dq.yDesc.hoa`, { v: n2(t2.speedPct), w: n2(t2.healOut) });
}
var Fd = { patkPct: [`matkPct`, `ui.lt.ph.atk`], defPct: [`resPct`, `ui.dq.defRes`] };
function Id(e3, t2 = 1) {
  let n2 = [], r2 = /* @__PURE__ */ new Set();
  for (let [i2, a2] of Object.entries(e3)) {
    if (r2.has(i2) || !a2) continue;
    let o2 = Fd[i2];
    o2 && Math.abs(a2 - (e3[o2[0]] ?? 0)) < 1e-12 ? (r2.add(o2[0]), n2.push({ k: i2, label: F(o2[1]), v: a2 * t2 })) : n2.push({ k: i2, label: Aa(i2), v: a2 * t2 });
  }
  return n2;
}
var Ld = (e3) => `${e3.label} ${V(e3.k, e3.v)}`, Rd = (e3, t2) => Id(e3).sort((e4, t3) => Math.abs(t3.v) - Math.abs(e4.v)).slice(0, t2), zd = { tinhLien: `ho`, hacGiao: `ho`, thienCo: `ho`, batCuc: `ho`, biNgan: `hoa`, bangTam: `hoa`, minhDuc: `hoa`, vanCo: `hoa` };
function Bd(e3, t2) {
  let n2 = Hd(e3), r2 = Fr.reduce((e4, t3) => n2[t3] > n2[e4] ? t3 : e4);
  return n2[r2] ? r2 : Vd(t2);
}
var Vd = (e3) => zd[e3 ?? ``] ?? `sat`, Hd = (e3) => Object.fromEntries(Fr.map((t2) => [t2, e3.filter((e4) => e4 === t2).length])), Ud = (e3) => {
  let t2 = Hd(e3);
  return Fr.filter((e4) => t2[e4]).map((e4) => `${Ad(e4)} ${t2[e4]}`).join(` · `);
}, Wd = false, Gd = null;
function Kd(e3, t2) {
  let n2 = R.dq, r2 = n2?.day === Ce(Li()) ? n2.got ?? 0 : 0, i2 = Math.floor((n2?.tv ?? 0) / Ie);
  if (!Qe({ realm: R.realm ?? 0, layer: R.layer ?? 1, tuVi: R.tuVi ?? 0 })) {
    e3.add(new Dc(t2, {}, `dao-nguyen`, F(`ui.dq.dnPeak`, { realm: ta(je) }), { fs: `sm`, color: G.sub, size: 22 }));
    return;
  }
  let a2 = e3.add(new W(t2, { dir: `row`, align: `center`, gap: 10 }));
  a2.add(new K(t2, ml(t2, 40, L.narrow ? 30 : 36), `dao-nguyen`));
  let o2 = a2.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), s2 = r2 >= 8, c2 = (e4, n3) => (X() && e4.style({ px: Q(t2, n3) }), e4);
  c2(o2.add(Y(t2, F(s2 ? `ui.dq.dnFull` : `ui.dq.dnLine`, { got: r2, cap: 8 }), { fs: `md`, w: 700, c: G.title, wrap: true })), 12), o2.add(new ec(t2, { h: ml(t2, 12, 8) }, { value: r2 / 8, color: H.gold400, height: `std` }));
  let l2 = i2 >= 56;
  c2(e3.add(Y(t2, F(l2 ? `ui.dq.bankFull` : `ui.dq.bank`, { k: i2, max: 56 }), { fs: `sm`, w: l2 ? 700 : 500, c: l2 ? G.warn : G.sub, wrap: true })), 11);
}
function qd() {
  let e3 = R.dq, t2 = $i(R), n2 = Pr(t2), r2 = e3?.pick ?? [], i2 = e3?.vi ?? 0, a2 = Li(), o2 = (e3?.dn ?? 0) + Fi(xt), s2 = Hr(i2), c2 = Tr(i2, t2), l2 = R.linhThach ?? 0, u2 = 0, d2 = 0, f2 = 0;
  for (let e4 = i2; e4 < i2 + 100; e4++) {
    let n3 = Hr(e4), r3 = Tr(e4, t2);
    if (d2 + n3 > o2 || f2 + r3 > l2) break;
    d2 += n3, f2 += r3, u2++;
  }
  let p2 = e3?.day === Ce(a2) ? e3.got ?? 0 : 0, m2 = Math.floor((e3?.tv ?? 0) / Ie);
  return { dq: e3, lvl: t2, open: n2, pick: r2, vi: i2, dn: o2, need: s2, lt: c2, linh: l2, ups: u2, got: p2, bank: m2, free: Cr(e3, a2), hoan: Fi($e), peak: Qe({ realm: R.realm ?? 0, layer: R.layer ?? 1, tuVi: R.tuVi ?? 0 }), lock: Ca(`dqUp`), canUp: r2.length > 0 && o2 >= s2 && l2 >= c2 };
}
function Jd(e3, t2, n2, r2, i2 = H.gold100) {
  let a2 = e3.add(new U(t2, { dir: `row`, align: `center`, gap: 8, pad: i2 ? [6, 10] : [2, 0] }, i2 ? `dq-strip${i2}` : ``, i2 ? { r: $a.lg, fill: i2 } : null));
  a2.add(new K(t2, ml(t2, 26, L.narrow ? 24 : 26), n2));
  let o2 = fl(a2.add(Y(t2, r2, { fs: L.narrow ? `sm` : `md`, w: 700, c: G.title, wrap: true, lay: { grow: 1, shrink: 1 } })), t2, 13);
  !i2 && !L.narrow && o2.style({ px: Q(t2, 13.5) });
}
function Yd(e3) {
  e3.big = 40;
  let n2 = t(qd), r2 = { mode: !Wd && n2.pick.length >= 9 ? `vi` : `qua`, sel: Wd ? 0 : n2.open > n2.pick.length ? n2.pick.length : Math.max(0, n2.pick.length - 1), choice: null, draft: Wd && n2.pick.length ? [...n2.pick] : null };
  Wd = false;
  let i2 = n2;
  Gd = () => {
    r2.mode = `qua`, r2.sel = 0, r2.choice = null, r2.draft = null, v2();
  }, e3.onDispose(() => {
    Gd = null;
  });
  let a2 = e3.pending(), o2 = e3.pending(), s2 = e3.pending(), c2 = () => a2.on || o2.on || s2.on, l2 = () => c2() ? F(`ui.kit.loadLate`) : void 0, u2 = [], d2 = null, f2 = null, p2 = null, m2 = 0, h2 = Array(9).fill(0), g2 = JSON.stringify(n2.pick), _2 = n2.vi, v2 = () => {
    i2 = t(qd), ge2();
  }, y2 = (e4) => {
    r2.mode = e4, v2();
  }, b2 = (e4) => {
    r2.sel = e4, r2.mode = `qua`, r2.choice = null, v2();
  };
  e3.w.scene.data.set(`dq`, { mode: (e4, t2, n3) => {
    t2 !== void 0 && (r2.sel = t2), n3 && C2(r2.sel, n3), y2(e4);
  } });
  let x2 = () => r2.draft ? r2.draft.filter((e4, t2) => e4 !== i2.pick[t2]).length : 0, S2 = () => r2.choice ?? Bd(i2.pick, R.sect);
  function C2(e4, t2) {
    if (!c2()) {
      if (e4 === i2.pick.length && e4 < i2.open) r2.choice = t2;
      else if (e4 < i2.pick.length) {
        let n3 = r2.draft ?? [...i2.pick];
        n3[e4] = t2, r2.draft = n3.every((e5, t3) => e5 === i2.pick[t3]) ? null : n3;
      }
      v2();
    }
  }
  let w2 = Vs({ mods: () => Or(R.dq, 1), main: () => ({ vi: R.dq?.vi ?? 0, n: R.dq?.pick.length ?? 0, br: S2() }), key: () => r2.mode, headOf: (e4, t2) => t2.vi > e4.vi ? F(`ui.dq.viN`, { n: I(t2.vi) }) : t2.n > e4.n && e4.br ? F(`ui.dq.fruit.${e4.br}`) : `` }), T2 = (e4) => {
    setTimeout(() => w2.then(e4), 0);
  }, E2 = (e4) => new pc(e4, { icon: `dao-qua`, what: fc(`daoQua`), total: t(() => Ms(`daoQua`)), sys: `daoQua` }), D2 = () => {
    let e4 = r2.sel, t2 = S2(), n3 = i2.pick.length;
    c2() || i2.lock || !t2 || e4 !== n3 || a2.run(() => {
      w2.arm(), B(`dqPick`, { i: e4, b: t2 });
    }, { key: `pick`, until: () => (R.dq?.pick.length ?? 0) > n3, then: T2 });
  }, O2 = (t2) => {
    let n3 = r2.draft, a3 = JSON.stringify(i2.pick);
    if (c2() || i2.lock || !n3) return;
    let s3 = () => JSON.stringify(R.dq?.pick ?? []) !== a3, l3 = () => {
      w2.arm(), B(`dqSwap`, { picks: n3 });
    };
    if (i2.free) {
      o2.run(l3, { key: `swap`, until: s3, then: T2 });
      return;
    }
    let u3 = n3.map((e4, t3) => e4 === i2.pick[t3] ? `` : `${jd(t3)}${Mi()}${Ad(i2.pick[t3])} → ${Ad(e4)}`).filter(Boolean).join(`
`);
    cl(e3.w.scene, go(t2), { item: $e, title: F(`ui.dq.swapGo`, { n: x2() }), what: u3, send: l3, pend: o2, key: `swap`, until: () => {
      let e4 = s3();
      return e4 && T2(true), e4;
    } });
  }, k2 = (e4 = 1) => {
    if (c2() || i2.lock) return;
    let t2 = i2.vi;
    s2.run(() => {
      w2.arm(), B(`dqUp`, e4 > 1 ? { n: e4 } : {});
    }, { key: e4, until: () => (R.dq?.vi ?? 0) !== t2, then: T2 });
  }, ee2 = Vc($e, is($e, Il)), A2 = (e4, t2) => {
    let n3 = [[`qua`, F(`ui.dq.mode.qua`), { icon: `dao-qua`, badge: i2.open > i2.pick.length }], [`vi`, F(`ui.dq.vi`), { icon: `qua-vi`, badge: i2.canUp }]];
    e4.add(new W(t2, { dir: `row`, align: `center` })).add(Nl(t2, n3, r2.mode, y2));
  }, j2 = (t2, n3) => Q(e3.r, L.short ? Math.max(n3, 13) : X() ? n3 : t2);
  function M2(e4, t2, n3) {
    let r3 = L.narrow, i3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, r3 ? 6 : 16), pad: [Z(t2, r3 ? 0 : 10), 0, Z(t2, r3 ? 2 : 6), 0] }));
    n3.medal && i3.add(n3.medal);
    let a3 = i3.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, r3 ? 2 : 4), grow: 1, shrink: 1 })), o3 = a3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 6) }));
    o3.add(new es(t2, { grow: 1 }, { px: j2(34, 16), weight: 900, color: G.title }, n3.name, 1.15)), o3.add(n3.help);
    for (let [e5, r4] of n3.lines) e5 && a3.add(new es(t2, {}, { px: j2(17, 10.5), weight: 600, color: r4 ?? G.body }, e5, 1.25));
    return i3;
  }
  let N2 = (e4, t2) => {
    let n3 = r2.draft?.[t2] ?? i2.pick[t2];
    return new Sc(e4, {}, Z(e4, L.short ? 44 : 71), { name: jd(t2), glyph: n3 ? Md(t2, n3) : `icon/dq-nu`, tone: n3 ? Cd[n3] : `core`, color: n3 ? Sd[n3] : void 0, on: t2 < i2.open, lock: t2 >= i2.open, tier: +!!n3, dot: t2 === i2.pick.length && t2 < i2.open, sticker: true });
  };
  function P2(e4, t2) {
    let n3 = r2.sel, a3 = i2.pick[n3], o3 = n3 >= i2.open, s3 = !o3 && n3 === i2.pick.length, c3 = !o3 && n3 > i2.pick.length, l3 = r2.draft?.[n3];
    M2(e4, t2, { medal: L.narrow ? void 0 : N2(t2, n3), name: jd(n3), lines: [[F(`ui.dq.kicker`, { n: n3 + 1, realm: ta(90 + n3) })], [o3 ? F(`ui.dq.openAt`, { realm: ta(90 + n3) }) : c3 ? F(`ui.dq.orderSub`, { n: i2.pick.length + 1 }) : s3 ? F(`ui.dq.pickSub`) : l3 && l3 !== a3 ? F(`ui.dq.willSwap`, { a: Ad(a3), b: Ad(l3) }) : F(`ui.dq.onBranch`, { br: Ad(a3) }), l3 && l3 !== a3 ? G.warn : o3 || c3 ? G.sub : G.body]], help: new Lo(t2, { shrink: 0 }, F(`ui.dq.mode.qua`), [[`dao-qua`, F(`ui.dq.how.qua`, { item: z.item($e) })]], Z(t2, L.narrow ? 25 : 37)) }), X() || e4.add(w2.strip(t2));
    let u3 = l3 ?? a3, d3 = o3 || c3, f3 = L.narrow, p3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, f3 ? 10 : 12), pad: [Z(t2, f3 ? 4 : 6), 0, 0, 0] }));
    for (let e5 of Fr) {
      let r3 = s3 ? S2() === e5 : u3 === e5, o4 = p3.add(new U(t2, { dir: `row`, align: f3 ? `start` : `center`, gap: Z(t2, f3 ? 6 : 16), pad: f3 ? [Z(t2, 7), Z(t2, 7)] : [Z(t2, 12), Z(t2, 18)] }, r3 ? `dq-h-br-on` : `dq-h-br`, r3 ? { r: Z(t2, f3 ? 9 : 12), fill: [[0, `#fff3cf`], [1, `#ffe8a8`]], drop: [[2, 6, `rgba(120, 80, 10, 0.18)`]] } : { r: Z(t2, f3 ? 9 : 12), fill: [[0, `#ffffff`], [1, `#f6f8fc`]], drop: [[2, 6, `rgba(22, 44, 86, 0.14)`]] }));
      d3 ? o4.c.setAlpha(0.55) : o4.onTap(() => C2(n3, e5)), o4.add(new K(t2, Z(t2, f3 ? 32 : 37), `dq-${e5}`));
      let c4 = o4.add(new W(t2, { dir: f3 ? `col` : `row`, align: f3 ? `stretch` : `center`, gap: Z(t2, f3 ? 2 : 22), grow: 1, shrink: 1, w: 0 })), m3 = c4.add(new W(t2, { dir: `row`, align: `center`, gap: 6, ...f3 ? {} : { minW: Z(t2, 58), shrink: 0 } }));
      m3.add(new q(t2, {}, { px: j2(20, 14.4), weight: 900, color: Sd[e5] }, 1.15, 0, Ad(e5))), a3 === e5 && l3 && l3 !== a3 && m3.add(new So(t2, {}, { text: F(`ui.dq.current`), color: Sd[e5], soft: true })), s3 && e5 === Bd(i2.pick, R.sect) && m3.add(new So(t2, {}, { text: F(i2.pick.length ? `ui.tl2.dq.recKeep` : `ui.tl2.dq.recSect`), color: Sd[e5], soft: true }));
      let h3 = f3 ? c4 : c4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, 2), grow: 1, shrink: 1, w: 0 }));
      h3.add(new es(t2, { grow: 1 }, { px: j2(16.5, 10.8), weight: 700, color: G.title }, Id(Xr[e5], Ar[n3]).map(Ld).join(` · `), 1.3)), br(n3) && h3.add(new Dc(t2, {}, `dq-y-${e5}`, F(`ui.dq.yLine`, { name: F(`ui.dq.y.${e5}`), desc: Pd(e5) }), { fs: L.narrow ? `sm` : `xs`, color: G.body, size: 20 }));
    }
  }
  function te2(t2, n3) {
    if (!i2.pick.length) return;
    let r3 = Or(i2.dq, 1), a3 = i2.pick.map((e4, t3) => br(t3) ? F(`ui.dq.yLine`, { name: F(`ui.dq.y.${e4}`), desc: Pd(e4) }) : ``).filter(Boolean), o3 = F(`ui.dq.totalTitle`);
    t2.add(nu(n3, `dao-qua`, o3, (t3) => Ko(e3.w.scene, go(t3), { title: o3, icon: `dao-qua`, width: 420 }, (e4, t4, n4) => {
      for (let t5 of Id(r3)) e4.add(new rc(n4, {}, { icon: as(t5.k), label: t5.label, value: V(t5.k, t5.v) }));
      for (let t5 of a3) e4.add(new es(n4, {}, { px: n4.fs(`sm`), weight: 600, color: G.body }, t5));
      e4.add(new es(n4, {}, { px: n4.fs(`sm`), weight: 500, color: G.sub }, F(`ui.dq.pvpHalf`)));
    }), { ic: [27, 18], px: [19.5, 13] }));
  }
  let ne2 = (e4, t2, n3, r3, i3) => {
    let a3 = i3 > 0 ? V(t2, i3) : ``, o3 = xd(e4), s3 = X(), c3 = /[1-9]/.test(a3), l3 = s3 && t2 === `defPct`, u3 = new rc(e4, {}, { icon: as(t2), emphasis: true, label: n3, value: V(t2, r3), valFs: `xl`, px: o3, stacked: l3, inc: c3 && (!s3 || l3) ? a3 : void 0, tip: () => ns(t2) });
    return c3 && s3 && !l3 && u3.add(new q(e4, { shrink: 0 }, { px: o3?.value ?? e4.fs(`xl`), weight: 800, color: G.up, align: `right` }, 1.45, 0, `+${a3.replace(/^\+/, ``)}`)), u3;
  };
  function re2(e4, t2) {
    if (M2(e4, t2, { medal: L.narrow ? void 0 : new Sc(t2, {}, Z(t2, 71), { name: F(`ui.dq.vi`), glyph: `icon/qua-vi`, tone: `core`, on: true, tier: 1, sticker: true }), name: F(`ui.dq.viN`, { n: I(i2.vi) }), lines: [[F(`ui.lk.noCap`), G.body]], help: new Lo(t2, { shrink: 0 }, F(`ui.dq.vi`), [[`qua-vi`, F(`ui.dq.how.vi`, { realm: ta(je), cap: 8, days: 7, item: z.item(xt) })]], Z(t2, L.narrow ? 25 : 37)) }), !i2.pick.length) {
      e4.add(new Dc(t2, {}, `dq-nu`, F(`ui.dq.pickFirst`), { fs: `md`, color: G.title, size: 24 }));
      return;
    }
    e4.add(new es(t2, {}, { px: j2(16.5, 10.5), weight: 700, color: G.body }, F(`ui.dq.byBranch`, { k: i2.pick.length, list: Ud(i2.pick) }), 1.25)), X() || e4.add(w2.strip(t2));
    let n3 = Nd(i2.pick, i2.vi), r3 = Nd(i2.pick, i2.vi + 1), a3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 4 : 10) }));
    for (let e5 of Rd(r3, 4)) w2.row(e5.k, a3.add(ne2(t2, e5.k, e5.label, n3[e5.k] ?? 0, e5.v - (n3[e5.k] ?? 0))));
    i2.peak ? Kd(e4, t2) : tu(e4, t2, `dao-nguyen`, F(`ui.dq.dnPeak`, { realm: ta(je) }));
  }
  let ie2 = (e4, t2) => {
    r2.mode === `vi` ? re2(e4, t2) : P2(e4, t2);
  }, ae2 = (e4, t2) => {
    oe2 || A2(e4, t2), L.narrow || e4.add(E2(t2)), ie2(e4, t2);
  }, oe2 = X() || !L.narrow ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch`, pad: [0, 0, Z(e3.r, 6), 0] })) : null, se2 = (t2, n3, r3, i3) => {
    if (X()) {
      let t3 = e3.area(), n4 = le2?.x ?? 0;
      return [Math.max(0, n4 - t3.x), 0, 0, 0];
    }
    return jl(() => e3.area(), () => le2)(t2, n3, r3, i3);
  }, ce2 = [], le2 = e3.host.add(new gc(e3.w, {}, { stableStage: true, noSep: true, portCol: 0.47, get sideW() {
    return L.mid ? void 0 : 440;
  }, bleed: (e4, t2, n3, r3) => kd() ? se2(e4, t2, n3, r3) : [0, 0, 0, 0], stage(t2, n3, r3, i3) {
    m2 = n3, u2 = [], p2 = t2, ce2 = [];
    let a3 = e3.r, o3 = (r3 - n3) / 2, s3 = (i3 - n3) / 2, c3 = kd();
    r3 - n3 <= 4 && !Ks(n3, i3) && t2.add(new tl(a3, il(`daoQua`))).at(n3 / 2, n3 / 2, n3);
    let l3 = c3 ? se2(r3, i3, le2?.w ?? r3, i3) : [0, 0, 0, 0], h3 = c3 ? -o3 - l3[0] : 0, g3 = c3 ? -s3 - l3[1] : 0, _3 = c3 ? r3 + l3[0] + l3[2] : n3, v3 = c3 ? i3 + l3[1] + l3[3] : n3, y3 = Z(a3, L.short ? 54 : X() ? 66 : 80), x3 = Dd[c3 ? X() ? `m` : `d` : `sq`], S3 = Math.min(_3, (v3 - y3) * x3), C3 = S3 / x3, w3 = h3 + (_3 - S3) / 2, T3 = g3 + Math.max(0, (v3 - y3 - C3) / 2), E3 = c3 ?? `art/dao-qua-cay`, D3 = 0, O3 = new uc(() => k3.update(`${++D3}`), () => k3.c.active), k3 = t2.add(new fo(a3, { abs: { x: w3, y: T3 }, w: S3, h: C3 }, (e4, t3, n4, r4) => {
      let i4 = O3.get(Ti(E3));
      i4 && e4.drawImage(i4, 0, 0, n4, r4);
    }));
    L.touch && (k3.maxRasterK = 2), k3.update(`0`);
    let ee3 = c3 ? Td[X() ? `m` : `d`] : wd, A3 = Ed[c3 ? X() ? `m` : `d` : `sq`], j3 = Array.from({ length: 9 }, (e4, t3) => [w3 + ee3[t3][0] / 100 * S3, T3 + ee3[t3][1] / 100 * C3, S3 * A3[+!!br(t3)]]), M3 = bd(j3);
    for (let e4 = 0; e4 < 9; e4++) {
      let [n4, r4, i4] = j3[e4], o4 = i4 * M3, s4 = t2.add(new Sc(a3, {}, o4, { name: jd(e4), glyph: `icon/dq-nu`, sticker: true }, () => b2(e4)));
      s4.rkStyle(Q(a3, X() ? 10.5 : 14), X() ? [0, 4] : [0, 7], `#ffffff`), s4.at(n4, r4), ce2.push([n4, r4, o4]), u2.push(s4);
    }
    let N3 = t2.add(new W(a3, { abs: { x: Math.round(h3), y: Math.round(g3 + v3 - y3 + Z(a3, L.narrow ? 4 : 12)) }, w: Math.round(_3), dir: `col`, align: `center`, gap: 0 }));
    d2 = N3.add(Jl(a3, L.short ? 18 : X() ? 20 : 35, ``, { weight: 900 })), f2 = N3.add(Jl(a3, L.short ? 14 : X() ? 14.5 : 27, ``, { weight: 900 })), f2.style({ align: `center` }), f2.setWrap(Math.floor(_3 - Z(a3, 16))), ue2();
  }, detail: ae2, brief: ae2, acts: (e4, t2) => !L.narrow && (he2(e4, t2), e4.kids.length > 0) }));
  function ue2() {
    m2 && d2 && f2 && (u2.forEach((e4, t2) => {
      let n3 = i2.pick[t2], a3 = r2.draft?.[t2], o3 = a3 ?? n3, s3 = t2 < i2.open;
      e4.set({ on: s3, lock: !s3, lockMid: !!kd() && X(), tone: o3 ? Cd[o3] : `core`, color: o3 ? Sd[o3] : void 0, glyph: o3 ? Md(t2, o3) : `icon/dq-nu`, tier: +!!o3, dot: s3 && t2 === i2.pick.length, sel: r2.mode === `qua` && r2.sel === t2, can: !!a3 && a3 !== n3, label: `${t2 + 1}`, pulse: h2[t2] });
    }), d2.text = F(`ui.dq.viN`, { n: I(i2.vi) }), f2.text = Ud(r2.draft ?? i2.pick), f2.shown = !!f2.text);
  }
  function de2(e4, t2, n3, r3) {
    let i3 = p2, a3 = u2[e4];
    i3 && a3 && !wa() && Hi(i3.scene, `dq:${t2}`, Ti(t2)).then((o3) => {
      if (!o3 || !i3.c.active) return;
      let s3 = i3.k, c3 = ce2[e4] ?? [wd[e4][0] / 100 * m2, wd[e4][1] / 100 * m2, 0], l3 = c3[0] * s3, u3 = c3[1] * s3, d3 = i3.scene.add.image(l3, u3, `dq:${t2}`).setAlpha(0), f3 = a3.B * n3 * s3 / (d3.width || 1);
      i3.c.add(d3), d3.setScale(f3 * 0.5), i3.scene.tweens.add({ targets: d3, scale: f3, alpha: { from: 1, to: 0 }, delay: r3, duration: Ta.moment, ease: `Cubic.easeOut`, onComplete: () => d3.destroy() });
    });
  }
  function fe2() {
    Ci.sfx(`dq-up`);
    let e4 = p2;
    e4 && !wa() && Hi(e4.scene, `dq:vfx/dq-wave`, Ti(`vfx/dq-wave`)).then((t2) => {
      if (!t2 || !e4.c.active) return;
      let n3 = e4.k, r3 = e4.scene.add.image(m2 * n3 / 2, m2 * 0.8 * n3, `dq:vfx/dq-wave`).setAlpha(0), i3 = m2 * 0.7 * n3 / (r3.width || 1);
      e4.c.add(r3), r3.setScale(i3 * 0.4), e4.scene.tweens.add({ targets: r3, scale: i3 * 1.4, alpha: { from: 0.95, to: 0 }, duration: Ta.moment, ease: `Cubic.easeOut`, onComplete: () => r3.destroy() });
    });
  }
  function pe2(t2) {
    if (c2() || i2.lock || i2.ups < 2) return;
    let n3 = i2.vi, r3 = i2.ups, a3 = Nd(i2.pick, n3), o3 = Rd(Nd(i2.pick, n3 + r3), 4), l3 = 0, u3 = 0;
    for (let e4 = n3; e4 < n3 + r3; e4++) l3 += Hr(e4), u3 += Tr(e4, i2.lvl);
    Gl(e3.w.scene, go(t2), { title: F(`ui.dq.up`), icon: `qua-vi`, from: F(`ui.dq.viN`, { n: I(n3) }), to: F(`ui.dq.viN`, { n: I(n3 + r3) }), n: r3, action: F(`ui.dq.upN`, { n: r3 }), costs: [{ glyph: `dao-nguyen`, label: F(`ui.dq.dn`), have: i2.dn, need: l3 }, { cur: `linhThach`, have: i2.linh, need: u3 }], gains: o3.map((e4) => ({ icon: as(e4.k), label: e4.label, value: V(e4.k, a3[e4.k] ?? 0), next: V(e4.k, e4.v) })), valid: () => (R.dq?.vi ?? 0) === n3 && !Ca(`dqUp`) && (R.dq?.dn ?? 0) + Fi(`daoNguyenDan`) >= l3 && (R.linhThach ?? 0) >= u3, pending: s2, run: () => k2(r3) });
  }
  let me2 = [];
  function he2(t2, n3) {
    if (me2.length = 0, i2.lock) {
      sl(t2, n3, i2.lock);
      return;
    }
    let u3 = X(), d3 = (e4, t3) => Z(n3, u3 ? t3 : e4), f3 = t2.add(new W(n3, { dir: `col`, align: `stretch`, gap: d3(22, 10), grow: 1, pad: [0, 0, X() ? 0 : Z(n3, 26), 0] })), p3 = (e4, t3) => (e4.add(t3), gl.add(t3), t3), m3 = (e4, t3, r3, i3 = d3(172, 120)) => {
      let a3 = e4.add(new J(n3, {}, { variant: `line`, size: `lg`, ...t3, dims: { h: d3(54, 40), minW: i3 }, px: Q(n3, u3 ? 14.5 : 22) }, r3));
      return me2.push([a3, d3(54, 40)]), gl.add(a3), a3;
    };
    if (r2.mode === `vi`) {
      if (!i2.pick.length) return;
      let t3 = [F(`ui.dq.dn`), i2.dn, i2.need], r3 = [F(`ui.money.linhThach`), i2.linh, i2.lt], a3 = f3.add(new W(n3, { dir: `row`, align: `center`, gap: d3(16, 16) })), o3 = { ic: [32, 22], name: [16, 13], val: [18, 13.5], plus: [27, 16] };
      a3.add(eu(n3, e3.w.scene, { item: xt, have: i2.dn, need: i2.need }, o3)), u3 && a3.add(new U(n3, { w: 1.5, h: Z(n3, 34) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), a3.add(eu(n3, e3.w.scene, { cur: `linhThach`, have: i2.linh, need: i2.lt }, o3));
      let h4 = pu([{ item: xt, have: i2.dn, need: i2.need }, { cur: `linhThach`, have: i2.linh, need: i2.lt }]);
      if (h4) {
        gl.add(hu(f3, n3, e3.w.scene, h4, { len: Z, lit: Q }));
        return;
      }
      let g4 = f3.add(new W(n3, { dir: `row`, align: `center`, justify: `end`, gap: d3(22, 12) }));
      if (i2.ups >= 2) {
        let e4 = m3(g4, { icon: `upgrade`, busy: s2.at(i2.ups), disabled: c2(), reason: l2(), text: F(`ui.dq.upN`, { n: i2.ups }) }, () => pe2(e4));
      }
      p3(g4, Tl(n3, { text: F(`ui.dq.up`), busy: s2.at(1), disabled: c2() || !i2.canUp, reason: l2() ?? (i2.canUp ? void 0 : Zl(Ma(t3, r3))?.()), costs: [{ item: xt, have: i2.dn, need: i2.need }, { cur: `linhThach`, have: i2.linh, need: i2.lt }] }, () => k2(), { w: [240, 170], h: [60, 42], px: [21, 14.5], cpx: [18, 12.5], ic: [22, 15] }));
      return;
    }
    let h3 = r2.sel, g3 = f3.add(new Bc(n3, {}, { gap: d3(16, 8), rowGap: d3(12, 8), end: true }));
    if (te2(g3, n3), g3.kids.length || g3.add(new W(n3, {})), h3 >= i2.open || h3 > i2.pick.length) {
      g3.kids.some((e4) => e4 instanceof J) || t2.remove(f3);
      return;
    }
    let _3 = { w: [190, 150], h: [52, 40], px: [20, 15], cpx: [18, 12.5], ic: [24, 20] };
    if (h3 === i2.pick.length) {
      let e4 = S2();
      p3(g3, Tl(n3, { text: F(`ui.dq.pickGo`, { br: Ad(e4) }), icon: `dq-${e4}`, busy: a2.at(`pick`), disabled: c2(), reason: l2(), costs: [] }, D2, _3));
      return;
    }
    let y3 = x2();
    if (!y3) {
      let e4 = f3.add(new W(n3, { dir: `row`, justify: u3 ? `start` : `end` }));
      e4.add(new q(n3, {}, { px: Q(n3, u3 ? 11 : 16), weight: 700, color: i2.free ? G.up : G.sub }, 1.2, 0, i2.free ? `${F(`ui.dq.freeLeft`)} 1/1` : `${z.item($e)} ${I(i2.hoan)}`)), f3.kids.splice(f3.kids.indexOf(e4), 1), f3.kids.unshift(e4);
      return;
    }
    let b3 = f3.add(new W(n3, { dir: `row`, align: `center`, justify: `end`, gap: d3(16, 8) }));
    if (m3(b3, { text: F(`ui.kit.cancel`), disabled: c2() }, () => {
      r2.draft = null, v2();
    }, d3(120, 100)), !i2.free && i2.hoan < 1) {
      gl.add(hu(f3, n3, e3.w.scene, du($e, ee2), { len: Z, lit: Q }));
      return;
    }
    let C3 = p3(b3, Tl(n3, { text: F(`ui.dq.swapGo`, { n: y3 }), icon: `hoan-qua-dan`, busy: o2.at(`swap`), disabled: c2(), reason: l2(), costs: i2.free ? [] : [{ item: $e, have: i2.hoan, need: 1 }] }, () => O2(C3), _3));
  }
  function ge2() {
    ue2();
    let t2 = JSON.stringify([Oi.locale, r2, i2.dq, i2.open, i2.hoan, i2.dn, Vl(i2.linh, i2.lt), i2.ups, i2.free, i2.lock, i2.peak, a2.on, o2.on, s2.on, s2.key]);
    oe2?.c.active && oe2.sig !== t2 && (oe2.sig = t2, oe2.clear(), A2(oe2, e3.r), X() && (oe2.add(E2(e3.r)), oe2.add(w2.strip(e3.r)))), le2.sync(t2, t2, `${r2.mode}:${r2.sel}`), e3.setFoot(t2, L.narrow ? he2 : null);
    for (let [e4, t3] of me2) e4.c.active && (e4.lay.h = t3);
  }
  e3.watch(() => {
    let e4 = qd();
    a2.on, o2.on, s2.on;
    let n3 = JSON.stringify(e4.pick);
    if (n3 !== g2) {
      let i3 = JSON.parse(g2), a3 = false, o3 = false;
      e4.pick.forEach((n4, r3) => {
        if (n4 === i3[r3]) return;
        h2[r3]++, o3 = true;
        let s3 = br(r3) && r3 >= i3.length;
        a3 ||= s3;
        let c3 = r3 >= i3.length ? 0 : 80 * e4.pick.slice(0, r3).filter((e5, t2) => e5 !== i3[t2]).length;
        t(s3 ? () => {
          de2(r3, `vfx/dq-dai`, 2.4, 180), de2(r3, `vfx/dq-y`, 1.5, 180 + Ta.moment);
        } : () => de2(r3, `vfx/dq-${n4}`, 1.8, c3));
      }), o3 && Ci.sfx(a3 ? `dq-dai` : `dq-set`, a3 || e4.pick.length > i3.length ? {} : { rate: 0.9 }), r2.draft = null, r2.choice = null, e4.pick.length > i3.length && e4.open > e4.pick.length && (r2.sel = e4.pick.length), g2 = n3;
    }
    e4.vi > _2 && t(fe2), _2 = e4.vi, i2 = e4, t(ge2);
  });
}
var Xd = (e3) => `dqMigSeen:${e3}`, Zd = 600;
function Qd() {
  if (!R.dq?.from || !R.id) return false;
  try {
    return !localStorage.getItem(Xd(R.id));
  } catch {
    return false;
  }
}
function $d(e3, t2) {
  let n2 = R.dq, r2 = n2?.from, i2 = R.id;
  if (!n2 || !r2 || !i2) return;
  try {
    localStorage.setItem(Xd(i2), `1`);
  } catch {
  }
  let a2 = Hd(n2.pick), o2 = [...Fr].sort((e4, t3) => a2[t3] - a2[e4])[0], s2 = r2.bu ?? 0, c2 = L.narrow;
  yo(e3, t2, (t3, i3, a3) => {
    let l2 = Math.min(Zd, e3.scale.width) - 28;
    t3.lay.gap = c2 ? 10 : 12, Qo(t3, a3, l2, { icon: `dao-qua` }, F(`ui.dq.mig.title`)).col.add(Y(a3, F(`ui.dq.mig.lead`), { fs: `md`, c: G.body, wrap: true }));
    let u2 = (e4, n3, r3, i4, o3, s3) => {
      let l3 = t3.add(new W(a3, { dir: `row`, align: `center`, gap: c2 ? 8 : 12 }));
      l3.add(new K(a3, c2 ? 30 : 38, e4)), n3 && (l3.add(Y(a3, n3, { fs: `md`, w: 700, c: G.body, wrap: true, lay: { w: 0, grow: 1, shrink: 1 } })), l3.add(new q(a3, { shrink: 0 }, { px: a3.fs(L.short ? `x2` : `lg`), weight: 900, color: G.title }, 1.1, 0, `→`)));
      let u3 = l3.add(new W(a3, { dir: `col`, align: `stretch`, gap: 2, w: 0, grow: 1.5, shrink: 1 })), d3 = u3.add(new W(a3, { dir: `row`, align: `center`, gap: 6 }));
      if (s3) for (let e5 = 0; e5 < 3; e5++) d3.add(new K(a3, c2 ? 20 : 26, `dq-qua-${s3}`));
      d3.add(Y(a3, r3, { fs: L.short ? `xl` : `lg`, w: 900, c: G.title, wrap: true, lay: { shrink: 1 } })), o3 && d3.add(new So(a3, {}, { text: o3, tone: `success`, soft: true })), i4 && u3.add(Y(a3, i4, { fs: `xs`, c: G.sub, wrap: true }));
    }, d2 = [s2 ? F(`ui.dq.mig.viSub`, { a: I(n2.vi - s2), b: I(s2) }) : F(`ui.dq.mig.viTuVi`), n2.dn > 0 ? F(`ui.dq.mig.dnLeft`, { n: I(n2.dn) }) : ``].filter(Boolean).join(` · `);
    u2(`yin-yang`, F(`ui.dq.mig.lv`, { n: r2.lv }), F(`ui.dq.viN`, { n: I(n2.vi) }), d2);
    let f2 = R.power ?? 0;
    u2(`crossed-swords`, r2.pw ? F(`ui.dq.mig.power`, { n: I(r2.pw) }) : ``, r2.pw ? I(f2) : F(`ui.dq.mig.power`, { n: I(f2) }), void 0, r2.pw && f2 >= r2.pw ? F(`ui.dq.mig.keep`) : void 0), n2.pick.length && u2(`dao-qua`, F(`ui.dq.mig.paths`), F(`ui.dq.mig.picks`, { n: n2.pick.length, br: Ad(o2) }), F(`ui.dq.mig.picksSub`), void 0, o2), Jd(t3, a3, `dq-hoa`, F(`ui.dq.mig.free`), H.jade100);
    let { acts: p2 } = $o(i3, a3, void 0, null), m2 = L.short, h2 = m2 ? { h: 40, minW: 118 } : { minW: c2 ? 118 : 170 }, g2 = m2 ? { size: `lg`, px: a3.fs(`xl`) } : { size: L.ctl };
    p2.add(new J(a3, {}, { ...g2, variant: `line`, text: F(`ui.dq.mig.later`), dims: h2 }, () => mo())), p2.add(new J(a3, {}, { ...g2, variant: `gold`, icon: `dao-qua`, text: F(`ui.dq.mig.go`), dims: h2 }, () => {
      mo(), Gd ? Gd() : (Wd = true, Yi(`daoQua`));
    }));
  }, { width: Zd, place: `center` });
}
var ef = [`patkPct`, `matkPct`, `maxHpPct`], tf = (e3, t2) => {
  let n2 = Fl(t2);
  return Ua(n2, e3) ?? n2 * Wa() * e3.tz * Ha(n2);
}, nf = () => !L.narrow && !L.mid, rf = (e3) => nf() ? tf(e3, 22) : X() ? tf(e3, 18.5) : e3.fs(L.short ? `x2` : L.narrow ? `xl` : `x2`), af = (e3) => nf() ? { name: tf(e3, 26) } : X() ? { name: tf(e3, 18) } : void 0, of = (e3) => nf() ? tf(e3, 20) : X() ? tf(e3, 17) : e3.fs(L.short ? `xl` : L.narrow ? `md` : `lg`), sf = () => !L.short && (nf() || X()), $ = (e3, t2, n2) => Z(e3, X() ? n2 : t2), cf = (e3, t2, n2) => Q(e3, X() ? n2 : t2);
function lf(e3, t2, n2, r2) {
  let i2 = new W(e3, { dir: `row`, align: `center`, gap: $(e3, 10, 7) });
  return i2.add(new K(e3, $(e3, 30, 16), t2)), i2.add(new q(e3, {}, { px: cf(e3, 19.5, 13), weight: 800, color: G.title }, 1.2, 0, n2)), i2.tapMin = 36, i2.onTap(() => r2(i2)), i2;
}
function uf(e3, t2) {
  let n2 = new fo(e3, { w: t2, h: t2, shrink: 0 }, (e4, t3, n3, r2) => {
    e4.strokeStyle = e4.fillStyle = `#ffffff`, e4.lineWidth = n3 * 0.13, e4.beginPath(), e4.arc(n3 / 2, r2 * 0.42, n3 * 0.2, Math.PI, 0), e4.lineTo(n3 * 0.7, r2 * 0.5), e4.moveTo(n3 * 0.3, r2 * 0.42), e4.lineTo(n3 * 0.3, r2 * 0.5), e4.stroke(), e4.beginPath(), e4.roundRect(n3 * 0.18, r2 * 0.44, n3 * 0.64, r2 * 0.44, n3 * 0.09), e4.fill(), e4.fillStyle = `#9aa3b4`, e4.beginPath(), e4.arc(n3 / 2, r2 * 0.62, n3 * 0.075, 0, Math.PI * 2), e4.fill(), e4.fillRect(n3 * 0.465, r2 * 0.64, n3 * 0.07, r2 * 0.13);
  });
  return n2.update(`lock`), n2;
}
var df = (e3, t2) => Ei(`icon/pt-face-${e3}`) ? { src: `icon/pt-face-${e3}`, own: true, off: !t2 } : { src: `phap/${e3}`, own: false, off: !t2 }, ff = (e3) => I(Math.round(e3 * 100) / 100), pf = (e3, t2) => (X() && t2.style({ px: Q(e3, 11) }), t2), mf = { ho: `huyenVu`, hoa: `thanhLong`, sat: `chuTuoc` };
function hf(e3) {
  let n2 = R.tuLuyen?.nt ?? { lv: 0, forms: {} }, r2 = R.realm ?? 0, i2 = le(r2), a2 = R.inventory ?? [], o2 = rr(a2, ie), s2 = rr(a2, ce), c2 = rr(a2, de), u2 = R.linhThach ?? 0, f2 = !Object.keys(n2.forms).length, m2 = (e4) => dc(e4, f2, c2, s2), h2 = g(n2.lv + 1), v2 = Math.min(50, i2), y2 = n2.lv > 0 && n2.lv < v2 && o2 >= h2.honTinh && u2 >= h2.linhThach, b2 = yc(n2.lv, v2, o2, u2), x2 = e3.picked ?? tc(n2, y2, m2), S2 = e3.picked !== null || !f2, w2 = x2 === `nt` ? n2.on ?? `thanhLong` : x2, T2 = n2.forms[w2] ?? 0, E2 = T2 >= 5 ? p(T2) : null, D2 = t(() => na.sec), O2 = Ce(D2), k2 = l(n2, hi(R, D2), O2), ee2 = d(n2, gi(D2)), j2 = e3.useKhoa ? `khoa` : `ngoc`;
  return { nt: n2, realm: r2, cap: i2, ht: o2, an: s2, hon: c2, linh: u2, free: f2, canUp: m2, c: h2, ntTop: v2, canNt: y2, ups: b2, sel: x2, chosen: S2, form: w2, d: C[w2], stars: T2, cost: f2 ? 0 : _(T2), aw: E2, canAw: !!E2 && c2 >= E2.hon && s2 >= E2.an, nextStar: T2 && T2 < 10 ? T2 + 1 : 0, day: O2, freeDraw: k2, khoaLeft: ee2, pay: j2, bal: j2 === `khoa` ? ya.wallet.khoa : ya.wallet.ngoc, lock: Ca(`ntUp`), ttPending: A(n2) };
}
var gf = class extends fo {
  constructor(e3, t2, n2 = 44) {
    let r2 = df(t2, true), i2 = null;
    super(e3, { w: n2, h: n2, shrink: 0 }, (e4, t3, n3) => {
      let a3 = n3 / 2, o2 = e4.createRadialGradient(a3, n3 * 0.32, 0, a3, n3 * 0.32, Math.hypot(a3, n3 * 0.68));
      o2.addColorStop(0, `#ffffff`), o2.addColorStop(0.72, H.sky300), o2.addColorStop(1, H.sky300), e4.save(), e4.beginPath(), e4.arc(a3, a3, a3, 0, Math.PI * 2), e4.clip(), e4.fillStyle = o2, e4.fillRect(0, 0, n3, n3);
      let s2 = i2?.get(Ti(r2.src));
      if (s2) {
        if (r2.own) {
          let t4 = Math.max(n3 / s2.width, n3 / s2.height);
          e4.drawImage(s2, (n3 - s2.width * t4) / 2, (n3 - s2.height * t4) / 2, s2.width * t4, s2.height * t4);
        } else {
          let t4 = n3 * 2.1, r3 = t4 * s2.height / s2.width;
          e4.drawImage(s2, (n3 - t4) * 0.5, (n3 - r3) * 0.1, t4, r3);
        }
      }
      e4.restore();
    });
    let a2 = 0;
    i2 = new uc(() => this.update(`${++a2}`), () => this.c.active), this.update(`0`);
  }
};
function _f(e3) {
  let n2 = { picked: t(() => Object.keys(R.tuLuyen?.nt?.forms ?? {}).length ? null : mf[Vd(R.sect)]), mode: `nt`, useKhoa: false }, i2 = null, c2 = null, l2 = t(() => hf(n2)), p2 = e3.pending(), m2 = e3.pending(), h2 = e3.pending(), _2 = e3.pending(), y2 = e3.pending(), b2 = t(() => ya.ptDraw.seq), C2 = 0, E2 = {}, D2 = -1, ee2 = null, A2 = null, j2 = ``, N2 = 0, ne2 = 0, se2 = [0, 0], ue2 = 0, pe2 = 0, me2 = null, he2 = [], ge2 = null, _e2 = ``, ve2 = null, ye2 = [], be2 = null, xe2 = 0, Se2 = null, Ce2 = 0, we2 = 0, Te2 = null, Ee2 = null, De2 = null, Oe2 = te[T].items[0], ke2 = () => Math.min(l2.nt.dp ?? 0, 39), Ae2 = () => F(`ui.pt.draw.pity`, { n: 40 - ke2(), item: z.item(Oe2.id), qty: Oe2.qty }), je2 = () => {
    l2 = t(() => hf(n2)), Gt2();
  }, Me2 = (e4, t2) => {
    n2.picked = e4, n2.mode = `nt`, je2(), tt2.pop(t2);
  }, Ne2 = (e4) => e4 === `tt` && !r(l2.nt, 0) ? F(`ui.nt.tt.at`, { n: P[0] }) : void 0, Pe2 = (e4) => {
    Ne2(e4) || (n2.mode = e4, je2());
  }, Fe2 = () => {
    Ji.bossesTab = `hunt`, da(`bosses`);
  }, Ie2 = Vs({ mods: () => a(R.tuLuyen?.nt), main: () => ({ lv: R.tuLuyen?.nt?.lv ?? 0, forms: { ...R.tuLuyen?.nt?.forms ?? {} } }), key: () => `${n2.mode}|${l2.sel}`, headOf: (e4, t2) => {
    if (t2.lv > e4.lv) return `${F(`ui.nt.title`)} · ${F(`ui.nt.lvShort`, { n: t2.lv })}`;
    let n3 = O.find((n4) => (t2.forms[n4.id] ?? 0) > (e4.forms[n4.id] ?? 0));
    return n3 ? F(`ui.tlfb.head.star`, { name: z.phapTuong(n3.id), n: t2.forms[n3.id] }) : ``;
  } }), Le2 = (e4) => {
    let t2 = l2.nt.lv;
    p2.run(() => {
      Ie2.arm(), B(`ntUp`, e4 ? { n: e4 } : {});
    }, { key: e4 ?? 1, until: () => (R.tuLuyen?.nt?.lv ?? 0) !== t2, then: Ie2.then });
  }, Re2 = () => {
    if (_2.on) return;
    let e4 = l2.form, t2 = l2.stars;
    m2.run(() => {
      Ie2.arm(), B(`ptStar`, { form: e4 });
    }, { key: `${e4}:star`, until: () => (R.tuLuyen?.nt?.forms[e4] ?? 0) > t2, then: Ie2.then });
  }, ze2 = (e4) => new pc(e4, { icon: ia.nguyenThan, what: fc(`nguyenThan`), total: Ms(`nguyenThan`), sys: `nguyenThan` }), Be2 = () => {
    if (_2.on) return;
    let e4 = l2.form;
    m2.run(() => B(`ptPick`, { form: e4 }), { key: `${e4}:pick`, until: () => R.tuLuyen?.nt?.on === e4 });
  }, Ve2 = null, He2 = null, Ue2 = b2, We2 = (e4, t2) => {
    if (pt2.on || h2.on) return;
    let n3 = ya.ptDraw.seq;
    Ve2 = { n: e4, p: t2 }, h2.run(() => B(`ptDraw`, { n: e4, pay: t2 }), { key: e4, until: () => ya.ptDraw.seq !== n3 });
  }, Ge2 = (t2) => {
    He2?.close();
    let n3 = Ve2 && Ve2.p !== `free` ? Ve2 : null, r2 = n3 ? n3.n === 10 ? M.ten : M.one : 0, i3 = !!n3 && !Ke2(n3.n) && l2.bal >= r2, a2 = l2.pay === `khoa`;
    t2.includes(T) && Ee2?.c.active && !wa() && bo(Ee2, Ta.pop), He2 = new Xc(e3.w.scene, { cards: t2.map((e4) => Tc(e4, $i(R))), title: F(`ui.pt.draw.got`), splash: F(`ui.pt.draw.gotBig`), onclose: () => {
      He2?.close(), He2 = null;
    }, again: i3 ? { text: n3.n === 10 ? F(`ui.pt.draw.ten`) : F(`ui.pt.draw.one`), glyph: Es.khoa, label: F(`ui.money.khoa`), cost: () => a2 ? { items: r2, ngoc: 0 } : { items: 0, ngoc: r2 }, go: () => {
      He2?.close(), He2 = null, We2(n3.n, l2.pay);
    } } : void 0 });
  };
  e3.onDispose(() => {
    He2?.close(), He2 = null;
  });
  let Ke2 = (e4) => ic(l2.pay, l2.khoaLeft, e4), qe2 = (e4) => ({ ...l2.nt, forms: { ...l2.nt.forms, [l2.form]: e4 } }), Je2 = (e4) => v(qe2(e4), l2.form), Ye2 = (e4) => Math.round(s(qe2(e4), l2.form) * 100), Xe2 = (e4, t2, n3, r2) => {
    let i3 = Math.round(Je2(n3) / 1e3), a2 = r2 ? Math.round(Je2(r2) / 1e3) : i3, o2 = Ye2(n3), s2 = r2 ? Ye2(r2) : o2;
    e4.add(new rc(t2, {}, { icon: `nguyen-than`, emphasis: true, label: F(`ui.pt.transform`), value: F(`ui.span.seconds`, { n: i3 }), inc: a2 > i3 ? `+${F(`ui.span.seconds`, { n: a2 - i3 })}` : void 0, tip: () => [F(`ui.pt.transform`), F(`ui.halo3.tip.transform`)] })), e4.add(new rc(t2, {}, { icon: rs.patk, emphasis: true, label: F(`ui.pt.strike`), value: ki(o2), inc: s2 > o2 ? `+${ki(s2 - o2)}` : void 0, tip: () => [F(`ui.pt.strike`), F(`ui.halo3.tip.strike`)] }));
  }, Ze2 = () => [[`nt`, F(`ui.nt.mode.nt`), { icon: `nguyen-than` }], [`tt`, F(`ui.nt.mode.tt`), { icon: `spell-book`, badge: l2.ttPending >= 0, lock: Ne2(`tt`) }], [`draw`, F(`ui.nt.mode.draw`), { icon: `than-tuong-hon`, badge: l2.freeDraw }]];
  e3.host.lay.gap = 8;
  let Qe2 = !L.narrow || X() ? e3.host.add(new W(e3.r, { dir: nf() || X() ? `row` : `col`, align: nf() || X() ? `center` : `stretch`, pad: X() ? [0, 0, Z(e3.r, 6), 0] : 0 })) : null, $e2 = null, et2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch` })) : null, tt2 = e3.host.add(new gc(e3.w, {}, { get noSep() {
    return !L.short;
  }, get stableStage() {
    return !(X() && sf());
  }, get sideW() {
    return nf() ? n2.mode === `tt` ? 450 : n2.mode === `draw` ? 430 : 410 : 460;
  }, get stageMin() {
    return X() && sf() ? Z(e3.r, n2.mode === `nt` ? 250 : 200) : void 0;
  }, get stageCap() {
    return X() && sf() && n2.mode === `nt` ? Z(e3.r, 324) : void 0;
  }, stage(t2, n3, r2, i3) {
    if (xe2 = n3, he2 = [], _e2 = ``, se2 = [r2, i3], sf()) return Ft2(t2, n3, r2, i3);
    let a2 = e3.r, o2 = L.narrow, s2 = nf(), c3 = new uc(() => {
      ge2?.update(`${_e2}|${u2}`), d2?.update(`${u2}`);
    }, () => !!ge2?.c.active), u2 = 0, d2 = null;
    r2 - n3 <= 4 && !Ks(n3, i3) && t2.add(new tl(a2, il(`nguyenThan`))).at(n3 / 2, n3 / 2, n3);
    let f2 = X() ? a2.fs(`xs`) * 1.15 * 2 + 4 : 0, p3 = n3 * (s2 ? 0.125 : o2 ? 0.14 : 0.13), m3 = Math.max(vo(a2, 28, 32), p3), h3 = s2 ? n3 * 0.886 : n3 - m3 / 2 - 12 - f2;
    we2 = h3 - m3 * 0.62, Ce2 = (rf(a2) * 1.45 + of(a2) * 1.1) / a2.k + 6;
    let g2 = s2 ? n3 * 0.038 : n3 * 0.02, _3 = s2 ? n3 * 0.68 : Math.max(n3 * 0.4, we2 - Ce2 * 0.65 - g2) * 1.12, v2 = (n3 - _3) / 2;
    ge2 = t2.add(new fo(a2, { abs: { x: v2, y: g2 }, w: _3, h: _3 }, (e4, t3, n4, r3) => {
      let i4 = c3.get(Ti(Ei(`phap/stage-${l2.form}`) ? `phap/stage-${l2.form}` : `phap/${l2.form}`));
      if (i4) {
        if (!l2.stars) {
          e4.globalAlpha = 0.5, lc(e4, 0, 0, n4, r3, `saturate(0.35)`, (e5) => cc(e5, i4, 0, 0, n4, r3));
          return;
        }
        cc(e4, i4, 0, 0, n4, r3);
      }
    }, 20)), Se2 = null, be2 = t2.add(new W(a2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: 2 })), ve2 = be2.add(new q(a2, {}, { px: rf(a2) * (L.short ? 1 : 1.3), weight: L.short ? 800 : 900, color: G.title }, 1.45));
    let y3 = be2.add(new W(a2, { dir: `row`, gap: 2 }));
    ye2 = Array.from({ length: 5 }, () => y3.add(new q(a2, {}, { px: of(a2), weight: 700, color: H.gold400 }, 1.1, 0, `★`))), Te2 = t2.add(new W(a2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: 8 }));
    let b3 = o2 ? 44 : 56, x2 = { uid: `ptBig`, id: Oe2.id, qty: Oe2.qty, bound: true }, S2 = Ee2 = Te2.add(new W(a2, { w: b3, h: b3, shrink: 0 }));
    S2.add(new K(a2, b3, ss(x2).icon ?? x2.id)).lay.abs = { x: 0, y: 0 }, S2.add(new q(a2, { abs: { r: -2, b: -2 } }, so(a2.fs(o2 ? `sm` : `lg`), `#ffffff`, 3), 1, 1, I(x2.qty))), S2.onTap(() => us(e3.w.scene, S2, { item: x2 })), De2 = Te2.add(new Fc(a2, { w: Math.round(Math.min(n3 * 0.62, 300)) }, { px: a2.fs(o2 ? `xs` : `sm`), weight: 800, color: G.title })), me2 = t2.add(new Sc(a2, {}, n3 * 0.15, { name: F(`ui.nt.title`), shape: `h`, tone: `thuat`, glyph: `icon/nguyen-than` }, (e4) => Me2(`nt`, e4))), me2.at(s2 ? n3 * 0.13 : Math.max(n3 * 0.1, Math.min(n3 * 0.14, v2)), n3 * (s2 ? 0.136 : 0.13)), A2 = null;
    let C3 = s2 ? n3 * 0.1875 : Math.min(r2 - 8, f2 ? r2 : n3 * 1.05) / O.length;
    O.forEach((e4, r3) => {
      let i4 = t2.add(new Sc(a2, {}, p3, { name: z.phapTuong(e4.id), tone: Us[e4.el], color: ae[e4.el].color }, (t3) => Me2(e4.id, t3)));
      i4.at(n3 / 2 + (r3 - (O.length - 1) / 2) * C3, h3), he2.push(i4), f2 && t2.add(new q(a2, { abs: { x: n3 / 2 + (r3 - (O.length - 1) / 2) * C3 - C3 / 2, y: h3 + m3 / 2 + 10 }, w: C3 }, { px: a2.fs(`xs`), weight: 800, color: G.title, align: `center` }, 1.15, 2, z.phapTuong(e4.id))).setWrap(C3 - 2);
    }), It2();
  }, detail: At2, detailHeader: () => ({ title: F(l2.sel === `nt` ? `ui.nt.title` : `ui.pt.label`), icon: `nguyen-than` }), acts(t2, r2) {
    if (Ht2() && !L.narrow) return Ut2(t2, r2), true;
    if (sf() && !L.narrow && n2.mode === `tt` && l2.chosen && !l2.free) return ut2(t2, r2), true;
    if (bt2() && !L.narrow) return wt2(t2, r2), true;
    if (n2.mode === `tt`) {
      let e4 = c2;
      return c2 = null, e4 ? (t2.add(e4), true) : false;
    }
    let i3 = l2.nt.on, a2 = i3 ? l2.nt.forms[i3] ?? 0 : 0;
    if (!l2.chosen || n2.mode !== `nt` || l2.sel === `nt` || !i3 || i3 === l2.form || a2 === l2.stars) return false;
    let o2 = l2.form, s2 = l2.stars ? F(`ui.pt.swapWhat`, { a: z.phapTuong(l2.form), na: a2, b: z.phapTuong(i3), nb: l2.stars }) : F(`ui.pt.swapWhatNew`, { a: z.phapTuong(l2.form), na: a2, b: z.phapTuong(i3) }), u2 = l2.stars, d2 = `${o2}:${i3}`, f2 = t2.add(new fs(r2, {}, 6)).add(new J(r2, {}, { size: L.row, variant: `line`, icon: `cycle`, busy: _2.at(d2), disabled: _2.on || m2.on, reason: _2.on || m2.on ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.pt.swap`, { name: z.phapTuong(i3) }) }, () => cl(e3.w.scene, go(f2), { item: x, title: F(`ui.pt.swapTitle`), what: s2, pend: _2, key: d2, send: () => B(`ptSwap`, { a: o2, b: i3 }), until: () => (R.tuLuyen?.nt?.forms[o2] ?? 0) === a2 && (R.tuLuyen?.nt?.forms[i3] ?? 0) === u2 })));
    return true;
  }, brief(e4, t2) {
    if (!l2.chosen) return Tt2(e4, t2);
    if (!l2.free && !Qe2 && e4.add(new To(t2, {}, { items: Ze2(), value: n2.mode, variant: `ribbon`, fill: true, scroll: true }, Pe2)), n2.mode !== `nt`) return nt2(e4, t2);
    if (l2.sel === `nt`) return Et2(e4, t2);
    Dt2(e4, t2, true);
    let r2 = Math.max(1, l2.stars), i3 = l2.nextStar;
    if (Xe2(e4, t2, r2, i3), !l2.stars && X() && sf()) {
      yl(e4, t2, (e5) => tt2.pop(e5));
      return;
    }
    e4.add(Ps(t2, `${F(`ui.pt.passive`)} · ${oc(l2.d.passive, r2)}`, i3 ? oc(l2.d.passive, i3) : void 0, { fs: `xs` })), e4.add(Y(t2, ji(`content.phapTuong.${l2.d.id}.desc`, l2.d.desc), { fs: `xs`, wrap: true })), yl(e4, t2, (e5) => tt2.pop(e5));
  } }));
  function nt2(e4, t2) {
    if (n2.mode === `tt`) return it2(e4, t2);
    if (sf()) return xt2(e4, t2);
    ft2(e4, t2), !l2.freeDraw && l2.nt.free === l2.day ? e4.add(Y(t2, F(`ui.pt.draw.freeUsed`), { fs: `xs`, c: G.sub, wrap: true })) : l2.freeDraw || e4.add(new wo(t2, {}, { bare: true })).rows.add(new Bo(t2, {}, { icon: `compass`, title: F(`ui.pt.draw.freeNeed`, { n: 60 }), wrap: true, chevron: true }, () => {
      Ji.activityTab = `daily`, da(`activity`);
    }));
  }
  let rt2 = (e4) => {
    i2 = e4, y2.run(() => B(`ntArt`, { g: e4.g, t: e4.t }), { key: e4, until: () => R.tuLuyen?.nt?.tt?.[e4.g] === e4.t });
  };
  function it2(e4, t2) {
    if (sf()) return c2 = null, ot2(e4, t2);
    let n3 = l2.nt;
    c2 = L.narrow ? null : new W(t2, { dir: `row`, align: `center`, grow: 1 }), ac(e4, t2, { detail: c2 ?? void 0, row: true, icon: `spell-book`, title: F(`ui.nt.mode.tt`), view: i2, onview: (e5) => {
      i2 = e5, je2();
    }, rows: S.map((e5, t3) => ({ at: F(`ui.nt.lvShort`, { n: P[t3] }), open: r(n3, t3), lock: F(`ui.nt.tt.at`, { n: P[t3] }), picked: n3.tt?.[t3], options: e5.map((e6) => ({ id: e6.id, name: ji(`content.ntTt.${e6.id}.name`, e6.name), desc: ji(`content.ntTt.${e6.id}.desc`, e6.desc) })) })), pending: y2.on ? y2.key : void 0, attempt: y2.key, onpick: rt2, lock: l2.lock || void 0, note: F(`ui.nt.tt.note`, { s: re / 1e3 }) });
  }
  let at2 = (e4, t2, n3) => {
    let r2 = X(), i3 = $(e4, 52, 32), a2 = `${t2.view ? `v` : t2.dim ? `o` : `w`}-${Math.round(i3)}-${r2 ? `m` : `d`}`, o2 = new U(e4, { dir: r2 ? `col` : `row`, align: `center`, justify: `center`, gap: $(e4, 6, 0), pad: r2 ? [$(e4, 0, 2), $(e4, 0, 3)] : [$(e4, 4, 0), $(e4, 8, 0), $(e4, 4, 0), $(e4, 6, 0)], w: 0, grow: 1, shrink: 1, ...r2 ? { h: i3 } : { minH: i3 } }, `nt-tt-h-${a2}`, Ba(t2.view ? Ga.goldSoft : t2.dim ? Ga.grey : Ga.white, i3, false, r2));
    o2.add(new K(e4, $(e4, 34, 14), t2.icon));
    let s2 = o2.add(new es(e4, r2 ? {} : { grow: 1, shrink: 1 }, { px: cf(e4, 18, 9.4), weight: 800, color: t2.dim && !t2.view ? G.sub : G.title, align: `center` }, t2.name, 1.1));
    return s2.fit = 0.8, t2.on && (o2.add(new K(e4, $(e4, 18, 11), `check-mark`)).lay.abs = { r: -3, y: -4 }), o2.tapMin = 26, o2.onTap(n3), o2;
  };
  function ot2(e4, t2) {
    let n3 = X(), r2 = Nt2(), a2 = Pt2(r2), o2 = n3 ? e4.add(new U(t2, { dir: `col`, align: `stretch`, gap: Z(t2, 4), pad: [Z(t2, 8), Z(t2, 8)] }, `nt-tt-h-card`, { r: $a.lg, fill: `#ffffff`, border: [1.5, `#dfe5ee`], drop: [[1, 4, `rgba(22, 44, 86, 0.06)`]] })) : e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: $(t2, 9, 4), pad: [$(t2, 26, 0), 0, 0, 0] })), s2 = $(t2, 30, 17);
    r2.forEach((e5, r3) => {
      let c3 = o2.add(new W(t2, { dir: `row`, align: `center`, gap: $(t2, 9, 6) })), l3 = c3.add(new W(t2, { dir: `col`, align: `center`, gap: $(t2, 4, 1), w: $(t2, 60, 32), shrink: 0 })), u2 = l3.add(new U(t2, { w: s2, h: s2, dir: `row`, align: `center`, justify: `center` }, e5.open ? `nt-tt-h-n` : `nt-tt-h-n-off`, { r: $a.pill, fill: e5.open ? H.navy800 : `#9aa3b4` }));
      e5.open ? u2.add(new q(t2, {}, { px: cf(t2, 17, 10), weight: 900, color: `#ffffff` }, 1, 0, I(r3 + 1))) : u2.add(uf(t2, Math.round(s2 * 0.62)));
      let d2 = new q(t2, {}, { px: cf(t2, 14, 9.4), weight: 800, color: G.title }, 1.1, 0, e5.at);
      n3 ? l3.add(d2) : l3.add(new U(t2, { dir: `row`, align: `center`, justify: `center`, pad: [1, $(t2, 7, 0)] }, `nt-tt-h-at`, { r: $a.pill, fill: [[0, `#fffaf0`], [1, H.gold100]] })).add(d2), e5.options.forEach((n4, o3) => c3.add(at2(t2, { icon: n4.icon ?? Ec[n4.id] ?? `sparkles`, name: n4.name, on: e5.picked === o3, view: a2.g === r3 && a2.t === o3, dim: !e5.open }, () => {
        (i2?.g !== r3 || i2.t !== o3) && (i2 = { g: r3, t: o3 }, je2());
      })));
    }), n3 && st2(o2, t2, r2, a2);
  }
  function st2(e4, t2, n3, r2) {
    let i3 = X(), a2 = n3[r2.g].options[r2.t], o2 = i3 ? e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 8), pad: [Z(t2, 6), Z(t2, 4), 0, Z(t2, 4)] })) : e4.add(new U(t2, { dir: `row`, align: `center`, gap: Z(t2, 14), pad: [Z(t2, 12), Z(t2, 18)] }, `nt-tt-h-dt`, { r: $a.lg, fill: `#ffffff`, border: [1.5, `#dfe5ee`], drop: [[1, 4, `rgba(22, 44, 86, 0.06)`]] }));
    o2.add(new K(t2, $(t2, 56, 25), a2.icon ?? Ec[a2.id] ?? `sparkles`));
    let s2 = o2.add(new W(t2, { dir: `col`, align: `stretch`, gap: $(t2, 2, 0), grow: 1, shrink: 1 }));
    s2.add(new q(t2, {}, { px: cf(t2, 22, 12.3), weight: 900, color: G.title }, 1.2, 0, a2.name)), s2.add(new es(t2, {}, { px: cf(t2, 16.5, 10.8), weight: 600, color: G.body }, a2.desc, 1.3));
  }
  function ct2(e4, t2, n3, r2) {
    let i3 = n3[r2.g], a2 = i3.options[r2.t], o2 = y2.on ? y2.key : void 0, s2 = (e5) => e5?.g === r2.g && e5.t === r2.t, c3 = e4.add(new W(t2, { dir: `row`, align: `center`, justify: `center`, gap: 8 }));
    if (l2.lock) {
      c3.add(new Dc(t2, {}, `padlock`, l2.lock, { fs: `xs`, color: G.warn, weight: 500, size: 14 }));
      return;
    }
    if (i3.picked === r2.t && i3.open && !s2(o2)) {
      c3.add(new Dc(t2, {}, `check-mark`, F(`ui.tl.art.on`), { fs: `sm`, color: G.up, size: 16 }));
      return;
    }
    if (!i3.open) {
      c3.add(new Dc(t2, {}, `padlock`, i3.lock, { fs: `sm`, color: G.sub, weight: 600, size: 16 }));
      return;
    }
    let u2 = c3.add(new J(t2, {}, { variant: `gold`, size: `lg`, icon: a2.icon ?? Ec[a2.id] ?? `sparkles`, text: F(`ui.tl.art.pick`), busy: s2(o2), disabled: !!o2, reason: o2 ? F(`ui.kit.loadLate`) : void 0, dims: { h: $(t2, 55, 37), minW: $(t2, 272, 207) }, px: cf(t2, 33, 16) }, () => rt2(r2)));
    u2.icon.lay.w = u2.icon.lay.h = $(t2, 32, 22);
    let d2 = y2.key;
    !o2 && d2 && n3[d2.g]?.open && n3[d2.g].picked !== d2.t && !s2(d2) && c3.add(new J(t2, {}, { size: L.row, variant: `soft`, text: F(`ui.tl.art.retry`, { name: n3[d2.g].options[d2.t].name }) }, () => rt2(d2)));
  }
  function ut2(e4, t2) {
    let n3 = Nt2(), r2 = Pt2(n3), i3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, 22), grow: 1, pad: [0, 0, Z(t2, 12), 0] }));
    st2(i3, t2, n3, r2), ct2(i3, t2, n3, r2);
  }
  function dt2(e4, t2) {
    let n3 = Nt2();
    e4.add(kc(t2)), ct2(e4, t2, n3, Pt2(n3)), e4.add(kc(t2));
  }
  function ft2(t2, r2) {
    let i3 = l2.nt, a2 = L.narrow, o2 = t2.add(new W(r2, { dir: `col`, align: `stretch`, gap: a2 ? 8 : 10 })), s2 = a2 ? 36 : 50, c3 = (e4, t3) => new Os(r2, {}, { glyph: Es.linhThach, amount: Math.round((te[e4].ltHour ?? 0) * vt($i(R)) / 100) * 100, name: F(`ui.money.linhThach`) }, t3), u2 = (e4, t3, n3) => {
      let i4 = te[e4].items?.[0];
      if (!i4) return c3(e4, n3 / io());
      let a3 = new gs(r2, {}, { size: n3, still: true });
      return a3.item = { uid: t3, id: i4.id, qty: i4.qty, bound: true }, a3;
    }, f2 = o2.add(new W(r2, { dir: `row`, align: `center`, gap: 6 }));
    f2.add(new Sc(r2, {}, a2 ? 36 : 44, { name: z.item(Oe2.id), glyph: `icon/than-tuong-hon`, tone: `thuat`, tier: 1 })), f2.add(Y(r2, F(`ui.pt.draw.title`), { fs: `xl`, w: 900, wrap: true, lay: { grow: 1, shrink: 1 } }));
    let p3 = f2.add(new J(r2, {}, { size: L.row, variant: `line`, icon: `scroll-unfurled`, text: F(`ui.kd.odds`) }, () => _t2(p3))), m3 = mt2 = f2.add(new J(r2, {}, { size: L.row, variant: `line`, icon: `sands-of-time`, text: F(`ui.vt.log`) }, () => yt2(m3)));
    ht2 = () => yt2(m3), f2.add(new Co(r2, {}, F(`ui.pt.draw.title`), [[`nguyen-than`, F(`ui.pt.draw.how`, { pity: 40, pts: 50, week: 10, free: 60 })]]));
    let g2 = ya.ptDraw.seq > b2 ? ya.ptDraw.got : [];
    if (g2.length) {
      o2.add(jc(r2, g2.includes(T) ? F(`ui.pt.draw.gotBig`) : F(`ui.pt.draw.got`)));
      let t3 = o2.add(new fs(r2, {}, 6));
      g2.forEach((n3, r3) => {
        let i4 = t3.add(u2(n3, `pd${r3}`, a2 ? 34 : 40));
        wa() || e3.w.scene.time.delayedCall(r3 * 70, () => {
          i4.c.active && bo(i4, Ta.pop);
        });
      });
    }
    o2.add(jc(r2, F(`ui.pt.draw.pool`)));
    let _3 = o2.add(new fs(r2, {}, 6, 6));
    te.forEach((e4, t3) => _3.add(u2(t3, `pp${t3}`, s2))), Ds(_3.kids);
    let v2 = (l2.nt.log ?? []).filter(([, e4]) => te[e4]);
    if (!g2.length && v2.length) {
      o2.add(jc(r2, F(`ui.vt.log`)));
      let e4 = o2.add(new fs(r2, {}, 4, 4));
      v2.forEach(([, t3], n3) => e4.add(u2(t3, `pl${n3}`, a2 ? 30 : 34)));
    } else g2.length || o2.add(Y(r2, `${F(`ui.vt.log`)} · ${F(`ui.pt.draw.logEmpty`)}`, { fs: `xs`, w: 700, c: G.sub }));
    let y3 = i3.pts ?? 0, x2 = Math.floor(y3 / 50), S2 = o2.add(new W(r2, { dir: `row`, align: `center`, gap: 10, pad: [4, 0, 0, 0] }));
    S2.add(new K(r2, a2 ? 28 : 34, `than-tuong-hon`));
    let C3 = S2.add(new W(r2, { dir: `col`, align: `stretch`, gap: 5, grow: 1, shrink: 1 }));
    C3.add(Y(r2, F(`ui.pt.draw.pts`, { n: I(y3), per: 50, item: z.item(de) }), { fs: `sm`, w: 700, c: G.title, wrap: true }));
    let w2 = C3.add(new W(r2, { dir: `row`, align: `center`, gap: 8 }));
    w2.add(new ec(r2, { grow: 1, shrink: 1 }, { value: x2 ? 1 : y3 / 50, color: H.gold500 })), w2.add(new J(r2, { shrink: 0 }, { size: L.row, variant: `gold`, icon: `cycle`, busy: pt2.on, disabled: !x2 || pt2.on || h2.on, reason: pt2.on || h2.on ? F(`ui.kit.loadLate`) : void 0, text: x2 ? F(`ui.pt.draw.swap`, { n: Math.min(99, x2), item: z.item(de) }) : F(`ui.pt.draw.ptsNeed`, { n: 50 - y3 % 50 }) }, () => {
      if (h2.on) return;
      let e4 = y3;
      pt2.run(() => B(`ptPts`, { n: Math.min(99, x2) }), { key: `points`, until: () => (R.tuLuyen?.nt?.pts ?? 0) < e4 });
    }));
    let E3 = o2.add(new W(r2, { dir: `row`, align: `center`, gap: 8 }));
    l2.freeDraw || E3.add(new cs(r2, { shrink: 0 }, { text: F(`ui.pt.draw.useKhoa`), checked: n2.useKhoa, disabled: h2.on || pt2.on || l2.khoaLeft <= 0 && !n2.useKhoa }, (e4) => {
      n2.useKhoa = e4, je2();
    })), E3.add(Y(r2, F(`ui.pt.draw.khoaLeft`, { n: d(i3, gi(Li())) }), { fs: `xs`, c: G.sub, wrap: true, lay: { grow: 1, shrink: 1 } }));
  }
  let pt2 = e3.pending(), mt2 = null, ht2 = () => {
  }, gt2 = (e4) => {
    let t2 = te[e4];
    return t2.items ? `${z.item(t2.items[0].id)} ×${t2.items[0].qty}` : F(`ui.pt.draw.lt`);
  }, _t2 = (t2) => {
    let n3 = fe(), r2 = F(`ui.pt.draw.odds`), i3 = te.map((e4, t3) => ({ name: gt2(t3), gold: !!e4.big, pct: ki(Math.round(n3[t3] * 10) / 10) }));
    Ko(e3.w.scene, go(t2), { title: r2, icon: `scroll-unfurled`, width: 300 }, (e4, t3, n4, a2) => {
      Jc(e4, n4, a2, r2, i3, Ae2(), 700, void 0, void 0, true);
    });
  }, yt2 = (t2) => {
    let n3 = (l2.nt.log ?? []).filter(([, e4]) => te[e4]).map(([e4, t3]) => ({ name: gt2(t3), gold: t3 === T, pct: ka(Math.max(6e4, na.sec - e4)), icon: Tc(t3, 1).icon, ...t3 === T ? { tag: F(`ui.pt.draw.bigTag`) } : {} })), r2 = F(`ui.vt.log`);
    Ko(e3.w.scene, go(t2), { title: r2, icon: `hourglass`, width: L.narrow ? 300 : 380 }, (e4, t3, i3, a2) => {
      Jc(e4, i3, a2, r2, n3.length ? n3 : [{ name: F(`ui.pt.draw.logEmpty`), pct: `` }], F(`ui.vt.logNote`, { n: 10 }), 700, void 0, void 0, true);
    });
  }, bt2 = () => sf() && n2.mode === `draw` && l2.chosen && !l2.lock;
  function xt2(e4, t2) {
    let r2 = l2.nt, i3 = X(), a2 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: $(t2, 11, 9), pad: [$(t2, 8, 2), 0, 0, 0] }));
    a2.add(new q(t2, {}, { px: cf(t2, 21, 13), weight: 800, color: G.title }, 1.2, 0, F(`ui.pt.draw.pool`)));
    let o2 = $(t2, 58, 42) / io(), s2 = a2.add(new W(t2, { dir: `row`, align: `center`, gap: $(t2, 6, 7) }));
    te.forEach((e5, n3) => {
      let r3 = e5.items?.[0];
      if (!r3) {
        s2.add(new Os(t2, {}, { glyph: Es.linhThach, amount: Math.round((e5.ltHour ?? 0) * vt($i(R)) / 100) * 100, name: F(`ui.money.linhThach`) }, o2));
        return;
      }
      let a3 = s2.add(new gs(t2, {}, { size: o2, still: !i3, noPin: true }));
      a3.item = { uid: `ph${n3}`, id: r3.id, qty: r3.qty, bound: true }, e5.big && (a3.tint = ko);
    }), te.forEach((e5, t3) => Ds([s2.kids[t3]], 2, e5.big ? qo : H.sky400));
    let c3 = r2.pts ?? 0, u2 = Math.floor(c3 / 50), f2 = a2.add(new W(t2, { dir: `row`, align: `center`, gap: $(t2, 14, 8), pad: [$(t2, 6, 2), 0, 0, 0] }));
    f2.add(new K(t2, $(t2, 45, 28), `than-tuong-hon`));
    let p3 = f2.add(new W(t2, { dir: `col`, align: `stretch`, gap: $(t2, 10, 5), grow: 1, shrink: 1 }));
    p3.add(new es(t2, {}, { px: cf(t2, 18, 11.2), weight: 800, color: G.title }, F(`ui.pt.draw.pts`, { n: I(c3), per: 50, item: z.item(de) }), 1.25));
    let m3 = p3.add(new W(t2, { dir: `row`, align: `center`, gap: 8 }));
    m3.add(new ec(t2, { grow: 1, shrink: 1, h: $(t2, 9, 6.5) }, { value: u2 ? 1 : c3 / 50, color: H.gold500 })), u2 && m3.add(new J(t2, { shrink: 0 }, { size: L.row, variant: `gold`, icon: `cycle`, busy: pt2.on, disabled: pt2.on || h2.on, reason: pt2.on || h2.on ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.pt.draw.swap`, { n: Math.min(99, u2), item: z.item(de) }) }, () => {
      if (h2.on) return;
      let e5 = c3;
      pt2.run(() => B(`ptPts`, { n: Math.min(99, u2) }), { key: `points`, until: () => (R.tuLuyen?.nt?.pts ?? 0) < e5 });
    }));
    let g2 = a2.add(new W(t2, { dir: `row`, align: `center`, gap: $(t2, 10, 8) }));
    if (l2.freeDraw || g2.add(new cs(t2, { shrink: 0 }, { text: F(`ui.pt.draw.useKhoa`), checked: n2.useKhoa, disabled: h2.on || pt2.on || l2.khoaLeft <= 0 && !n2.useKhoa, px: cf(t2, 18, 11.2), k: $(t2, 50, 29) / 46 }, (e5) => {
      n2.useKhoa = e5, je2();
    })), g2.add(new es(t2, { grow: 1, shrink: 1 }, { px: cf(t2, 11, 9.4), weight: 600, color: G.sub }, F(`ui.pt.draw.khoaLeft`, { n: d(r2, gi(Li())) }), 1.25)), i3 || Ct2(a2, t2), !l2.freeDraw && l2.nt.free === l2.day) a2.add(Y(t2, F(`ui.pt.draw.freeUsed`), { fs: `xs`, c: G.sub, wrap: true }));
    else if (!l2.freeDraw) {
      let e5 = a2.add(new W(t2, { dir: `row`, align: `center`, gap: $(t2, 12, 8) }));
      e5.add(new K(t2, $(t2, 30, 22), `drum`)), e5.add(new es(t2, { grow: 1, shrink: 1 }, { px: cf(t2, 18, 11.2), weight: 800, color: G.title }, F(`ui.pt.draw.freeNeed`, { n: 60 }), 1.25)), e5.add(new q(t2, {}, { px: cf(t2, 28, 20), weight: 800, color: G.title }, 1, 0, `›`)), e5.tapMin = 32, e5.onTap(() => {
        Ji.activityTab = `daily`, da(`activity`);
      });
    }
    i3 && a2.add(new Fc(t2, { pad: [0, Z(t2, 42), 0, Z(t2, 49)] }, { px: cf(t2, 13, 11.2), weight: 800, color: G.title }, H.gold500, { h: Z(t2, 6) })).set(ke2(), 40, Ae2());
  }
  let St2 = () => {
    let e4 = l2.pay === `khoa`, t2 = () => qi(e4 ? `welfare` : `topup`, true);
    return { name: F(`ui.money.${l2.pay}`), icon: Es[l2.pay], ways: () => t2(), src: [F(e4 ? `ui.win.welfare` : `ui.liveops.topup`)] };
  };
  function Ct2(e4, t2) {
    let n3 = X(), r2 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: $(t2, 12, 10) }));
    r2.add(new ts(t2, Es[l2.pay], $(t2, 30, 25)));
    let i3 = r2.add(new W(t2, { dir: n3 ? `col` : `row`, align: n3 ? `start` : `center`, gap: $(t2, 10, 0) }));
    i3.add(new q(t2, {}, { px: cf(t2, 18, 11.2), weight: 800, color: G.title }, 1.2, 0, F(`ui.money.${l2.pay}`))), i3.add(new q(t2, {}, { px: cf(t2, 18, 11.2), weight: 900, color: G.title }, 1.2, 0, ws(l2.bal)));
    let a2 = $(t2, 30, 22);
    r2.add(new J(t2, { w: a2, h: a2 }, { variant: `line`, size: `sm`, text: `+`, round: true, px: cf(t2, 17, 13), tip: F(l2.pay === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`) }, () => qi(l2.pay === `khoa` ? `welfare` : `topup`, true)));
  }
  function wt2(t2, n3) {
    let r2 = X(), i3 = t2.add(new W(n3, { dir: `col`, align: `stretch`, gap: $(n3, 26, 6), grow: 1, pad: [0, 0, r2 ? 0 : Z(n3, 10), 0] }));
    r2 && Ct2(i3, n3);
    let a2 = Ke2(1) ?? Ke2(10);
    a2 && !l2.freeDraw && i3.add(new Dc(n3, {}, `padlock`, a2, { fs: `xs`, color: G.body, weight: 600, size: 14 }));
    let o2 = i3.add(new W(n3, { dir: `row`, align: `center`, justify: `between`, gap: $(n3, 17, 8) }));
    if (l2.freeDraw) o2.add(kc(n3)), gl.add(o2.add(Tl(n3, { text: F(`ui.pt.draw.free`), costs: [], icon: `than-tuong-hon`, busy: h2.on, disabled: h2.on || pt2.on, reason: h2.on || pt2.on ? F(`ui.kit.loadLate`) : void 0 }, () => We2(1, `free`), { w: [221, 171], h: [65, 43], px: [22.5, 16], cpx: [21, 12.3], ic: [26, 18] }))), o2.add(kc(n3));
    else if (l2.bal < M.one && !a2) i3.remove(o2), gl.add(hu(i3, n3, e3.w.scene, St2(), { len: Z, lit: Q }));
    else for (let e4 of [1, 10]) {
      let t3 = e4 === 10 ? M.ten : M.one, r3 = Ke2(e4);
      e4 === 10 && l2.bal < t3 || gl.add(o2.add(Tl(n3, { text: F(e4 === 10 ? `ui.pt.draw.ten` : `ui.pt.draw.one`), variant: e4 === 10 ? `gold` : `line`, costs: [{ cur: l2.pay, have: l2.bal, need: t3 }], busy: h2.at(e4), disabled: h2.on || pt2.on || !!r3 || l2.bal < t3, reason: h2.on || pt2.on ? F(`ui.kit.loadLate`) : r3 ?? (l2.bal < t3 ? Zl(Ia(F(`ui.money.${l2.pay}`), l2.bal, t3)) : void 0) }, () => We2(e4, l2.pay), { w: e4 === 10 ? [196, 171] : [190, 170], h: [65, 43], px: [22.5, 16], cpx: [24, 12.3], ic: [26, 15] })));
    }
    let s2 = i3.add(new W(n3, { dir: `row`, align: `center`, gap: $(n3, 41, 34), pad: [0, 0, 0, $(n3, 6, 6)] }));
    s2.add(lf(n3, `scroll-unfurled`, F(`ui.kd.odds`), _t2));
    let c3 = mt2 = s2.add(lf(n3, `sands-of-time`, F(`ui.vt.log`), yt2));
    ht2 = () => yt2(c3);
  }
  e3.w.scene.data.set(`nt`, { mode: (e4) => Pe2(e4), log: () => {
    mt2?.c.active && ht2();
  } });
  function Tt2(e4, t2) {
    wl(e4, t2, { lead: new Sc(t2, {}, L.narrow ? 52 : 64, { name: F(`ui.pt.label`), shape: `h`, tone: `thuat`, glyph: `icon/nguyen-than`, on: false }), kicker: F(`ui.nt.title`), name: F(`ui.pt.label`), sub: F(`ui.pt.freeTitle`), tail: new Co(t2, {}, F(`ui.pt.label`), [[`nguyen-than`, F(`ui.pt.freeNote`)]]) });
    let n3 = e4.add(new wo(t2, {}, { bare: true, flush: true }));
    for (let e5 of O) {
      let r2 = new gf(t2, e5.id), i3 = n3.rows.add(new Bo(t2, {}, { lead: r2, title: z.phapTuong(e5.id), sub: ji(`content.phapTuong.${e5.id}.role`, e5.role), chevron: true }, () => Me2(e5.id, i3)));
    }
  }
  function Et2(e4, t2) {
    let n3 = l2.nt, r2 = (e5) => a({ lv: e5, forms: {} });
    if (sf()) {
      let i4 = Math.ceil(n3.lv / 10) * 10 + 1;
      if (X() || e4.add(ze2(t2)), n3.lv && i4 <= 50) {
        let n4 = $(t2, 12, 8), r3 = e4.add(new U(t2, { dir: `row`, align: `center`, gap: $(t2, 12, 8), pad: [$(t2, 5, 3), $(t2, 16, 8)], minH: $(t2, 45, 24) }, `nt-h-next-${Math.round(n4)}`, { r: n4, fill: H.gold100 }));
        r3.add(new K(t2, $(t2, 32, 19), `nguyen-than`)), r3.add(new es(t2, { grow: 1, shrink: 1 }, { px: cf(t2, 19.5, 11.2), weight: 600, color: G.title }, F(`ui.nt.nextStage`, { stage: z.ntStage(k.indexOf(f(i4))), n: i4 }), 1.25));
      }
      e4.add(Ie2.strip(t2));
      let a2 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: $(t2, 5, 2), pad: [$(t2, 2, 2), 0, 0, 0] })), o3 = Cl(t2);
      for (let e5 of ef) {
        let i5 = r2(n3.lv)[e5] ?? 0, s3 = n3.lv < l2.ntTop ? (r2(n3.lv + 1)[e5] ?? 0) - i5 : 0;
        Ie2.row(e5, a2.add(new rc(t2, {}, { icon: rs[e5.replace(/Pct$/, ``)], emphasis: true, label: Aa(e5), value: V(e5, i5), inc: s3 > 0 ? V(e5, s3) : void 0, tip: () => ns(e5), px: o3 })));
      }
      a2.add(new rc(t2, {}, { icon: `nguyen-than`, emphasis: true, label: F(`ui.nt.tlBonus`), value: `+${ki(n3.lv)}`, inc: n3.lv < l2.ntTop ? `+${ki(1)}` : void 0, tip: () => [F(`ui.nt.tlBonus`), F(`ui.nt.note`, { pct: n3.lv })], px: o3 })), n3.lv >= l2.ntTop && n3.lv < 50 && e4.add(Y(t2, F(`ui.nt.capNote`, { n: l2.cap }), { fs: `xs`, c: G.warn, wrap: true }));
      return;
    }
    wl(e4, t2, { lead: new Sc(t2, {}, L.narrow ? 52 : 64, { name: F(`ui.nt.title`), shape: `h`, tone: `thuat`, glyph: `icon/nguyen-than`, on: n3.lv > 0, tier: +(n3.lv > 0) }), kicker: ``, name: n3.lv ? z.ntStage(k.indexOf(f(n3.lv))) : F(`ui.nt.none`), sub: F(`ui.nt.lv`, { n: n3.lv, cap: l2.cap, max: 50 }), px: af(t2), tail: new Co(t2, {}, F(`ui.tl.tab.nguyenThan`), [[`nguyen-than`, F(`ui.nt.note`, { pct: n3.lv })], F(`ui.pt.how`, { max: 100 })]) }), e4.add(new ec(t2, {}, { value: n3.lv / 50, height: `std`, ticks: l2.cap < 50 ? [l2.cap / 50] : [] }));
    let i3 = Math.ceil(n3.lv / 10) * 10 + 1, o2 = n3.lv && i3 <= 50 ? F(`ui.nt.nextStage`, { stage: z.ntStage(k.indexOf(f(i3))), n: i3 }) : void 0;
    n3.lv < l2.ntTop ? Sl(e4, t2, { icon: `nguyen-than`, text: F(`ui.nt.up`, { n: n3.lv + 1 }), kicker: o2, ...nf() && { fill: `#fbf9f1` } }) : o2 && e4.add(Y(t2, o2, { fs: `sm`, c: G.body, wrap: true })), e4.add(Ie2.strip(t2));
    let s2 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 }));
    for (let e5 of ef) {
      let i4 = r2(n3.lv)[e5] ?? 0, a2 = n3.lv < l2.ntTop ? (r2(n3.lv + 1)[e5] ?? 0) - i4 : 0;
      Ie2.row(e5, s2.add(new rc(t2, {}, { icon: rs[e5.replace(/Pct$/, ``)], emphasis: true, valFs: `xl`, label: Aa(e5), value: V(e5, i4), inc: a2 > 0 ? V(e5, a2) : void 0, tip: () => ns(e5) })));
    }
    if (s2.add(new rc(t2, {}, { icon: `nguyen-than`, emphasis: true, valFs: `xl`, label: F(`ui.nt.tlBonus`), value: `+${ki(n3.lv)}`, inc: n3.lv < l2.ntTop ? `+${ki(1)}` : void 0, tip: () => [F(`ui.nt.tlBonus`), F(`ui.nt.note`, { pct: n3.lv })] })), X() && n3.on) {
      let r3 = n3.on, i4 = n3.forms[r3] ?? 0, a2 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.pt.on`), icon: `nguyen-than`, tone: H.gold700 }));
      a2.rows.add(new Bo(t2, {}, { icon: df(r3, i4 > 0).src, title: z.phapTuong(r3), sub: F(`ui.pt.stars`, { n: i4, max: 5 }), chevron: true }, () => Me2(r3, he2[O.findIndex((e5) => e5.id === r3)] ?? a2)));
    }
    n3.lv < l2.ntTop && l2.ht < l2.c.honTinh && kl(e4, t2, ie);
  }
  function Dt2(e4, t2, n3 = false) {
    let r2 = l2.d, i3 = l2.stars, a2 = n3 && X() && sf();
    l2.free && a2 && e4.add(new es(t2, {}, { px: Q(t2, 14), weight: 800, color: G.up }, F(`ui.pt.freeTitle`), 1.25));
    let o2 = wl(e4, t2, { lead: new Sc(t2, {}, L.narrow ? 52 : 64, { name: z.phapTuong(r2.id), tone: Us[r2.el], color: ae[r2.el].color, on: i3 > 0, tier: +(i3 > 0), face: df(l2.form, i3 > 0) }), kicker: `${F(`ui.pt.label`)} · ${z.element(r2.el)}`, name: z.phapTuong(l2.form), tail: a2 ? void 0 : new Co(t2, {}, F(`ui.pt.label`), [[`nguyen-than`, F(`ui.pt.how`, { max: 100 })], F(`ui.pt.freeNote`), [`than-tuong-hon`, F(`ui.pt.awakeNote`, { a: V(`patkPct`, oe.patkPct), h: V(`maxHpPct`, oe.maxHpPct) })], [`team`, F(`ui.pt.congMinh`, { p: ki(w.per * 100), max: w.max })]]) }).add(new fs(t2, {}, 4));
    o2.add(pf(t2, Y(t2, i3 ? F(`ui.pt.stars`, { n: i3, max: i3 >= 5 ? 10 : 5 }) : F(`ui.pt.locked`), { fs: `sm`, w: 700, c: G.body }))), o2.add(pf(t2, Y(t2, `· ${ji(`content.phapTuong.${r2.id}.role`, r2.role)}`, { fs: `xs`, w: 700, c: G.body, wrap: true }))), l2.nt.on === l2.form && o2.add(new So(t2, {}, { text: F(`ui.pt.on`), tone: `success` })), l2.free && !a2 && e4.add(pf(t2, Y(t2, F(`ui.pt.freeTitle`), { fs: `sm`, c: G.up, lh: 1.4, wrap: true }))), l2.nextStar && Sl(e4, t2, { icon: i3 >= 5 ? `than-tuong-hon` : `nguyen-than`, text: F(i3 >= 5 ? `ui.pt.awake` : `ui.pt.starUp`, { n: l2.nextStar }) });
  }
  function Ot2(t2, n3) {
    let r2 = Math.max(1, l2.stars), i3 = l2.nextStar;
    if (Dt2(t2, n3), t2.add(Ie2.strip(n3)), Xe2(t2, n3, r2, i3), L.narrow) {
      kt2(t2, n3);
      return;
    }
    t2.add(Ps(n3, `${F(`ui.pt.passive`)} · ${oc(l2.d.passive, r2)}`, i3 ? oc(l2.d.passive, i3) : void 0, { fs: `xs` })), yl(t2, n3, (t3) => {
      Ko(e3.w.scene, go(t3), { title: z.phapTuong(l2.form), icon: `nguyen-than`, width: 380 }, (e4, t4, n4) => kt2(e4, n4));
    });
  }
  function kt2(e4, t2) {
    let n3 = l2.d, r2 = l2.stars, i3 = Math.max(1, r2), a2 = l2.nextStar, s2 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 6 })), c3 = (e5, n4, r3, i4) => {
      let a3 = s2.add(new W(t2, { dir: `col`, align: `stretch` }));
      a3.add(Ps(t2, e5, i4, { fs: X() ? `sm` : `xs`, w: 600, c: G.body })), a3.add(Ps(t2, n4, r3, { fs: `lg`, w: 700 }));
    };
    c3(`${F(`ui.pt.transform`)} · ${F(`ui.pt.duration`, { s: Math.round(Je2(i3) / 1e3) })}`, oc(lt[n3.effect]?.mods ?? {}, i3), a2 ? oc(lt[n3.effect]?.mods ?? {}, a2) : void 0, a2 ? F(`ui.pt.duration`, { s: Math.round(Je2(a2) / 1e3) }) : void 0), c3(F(`ui.pt.strike`), F(`ui.pt.strikeV`, { p: ki(Ye2(i3)), s: ff(n3.strike.ms / 1e3), area: n3.strike.radius ? F(`ui.pt.area`, { r: n3.strike.radius }) : F(`ui.pt.single`) }), a2 ? ki(Ye2(a2)) : void 0), n3.strike.effect && lt[n3.strike.effect.id] && c3(F(`ui.pt.strikeEff`), `${n3.strike.chance ? `${ki(Math.round(n3.strike.chance * 100))} · ` : ``}${ja(n3.strike.effect.id, n3.strike.effect.durationMs)}`), n3.heal && c3(F(`ui.pt.heal`), ki(n3.heal * 100)), n3.shieldPct && c3(F(`ui.pt.shield`), ki(Math.round(n3.shieldPct * i3 * 100)), a2 ? ki(Math.round(n3.shieldPct * a2 * 100)) : void 0), c3(F(`ui.pt.passive`), oc(n3.passive, i3), a2 ? oc(n3.passive, a2) : void 0), c3(F(`ui.pt.size`), F(`ui.pt.sizeV`, { k: ff(u(i3)) }), a2 ? F(`ui.pt.sizeV`, { k: ff(u(a2)) }) : void 0), r2 >= 5 && c3(F(`ui.pt.awakeAll`, { n: o(l2.nt) }), oc(oe, o(l2.nt)) || `—`, a2 ? oc(oe, o(l2.nt) + 1) : void 0), e4.add(pf(t2, Y(t2, ji(`content.phapTuong.${n3.id}.desc`, n3.desc), { fs: `xs`, c: G.body, wrap: true }))), e4.add(pf(t2, Y(t2, F(`ui.pt.source`, { n: I(l2.an) }), { fs: `xs`, c: G.sub, wrap: true })));
  }
  function At2(e4, t2) {
    return l2.chosen ? n2.mode === `nt` ? l2.sel === `nt` ? Et2(e4, t2) : Ot2(e4, t2) : nt2(e4, t2) : Tt2(e4, t2);
  }
  let jt2 = () => n2.mode === `tt` ? F(`ui.nt.mode.tt`) : n2.mode === `draw` ? F(`ui.pt.draw.title`) : F(`ui.tl.tab.nguyenThan`), Mt2 = () => n2.mode === `tt` ? [F(`ui.nt.tt.note`, { s: re / 1e3 })] : n2.mode === `draw` ? [[`nguyen-than`, F(`ui.pt.draw.how`, { pity: 40, pts: 50, week: 10, free: 60 })]] : [[`nguyen-than`, F(`ui.nt.note`, { pct: l2.nt.lv })], F(`ui.pt.how`, { max: 100 })], Nt2 = () => S.map((e4, t2) => ({ at: F(`ui.nt.lvShort`, { n: P[t2] }), open: r(l2.nt, t2), lock: F(`ui.nt.tt.at`, { n: P[t2] }), picked: l2.nt.tt?.[t2], options: e4.map((e5) => ({ id: e5.id, name: ji(`content.ntTt.${e5.id}.name`, e5.name), desc: ji(`content.ntTt.${e5.id}.desc`, e5.desc) })) })), Pt2 = (e4) => i2 ?? (y2.on ? y2.key : null) ?? sc(e4);
  function Ft2(t2, n3, r2, i3) {
    let a2 = e3.r, o2 = X(), s2 = (r2 - n3) / 2, c3 = (i3 - n3) / 2, u2 = (e4, t3) => $(a2, e4, t3), d2 = i3 / Z(a2, 1), f2 = Math.max(0, Math.min(1, (d2 - 245) / 79)), p3 = o2 ? Math.min(1, d2 / 245) : 1, m3 = (e4, t3) => (e4 + (t3 - e4) * f2) * p3, h3 = (e4, t3) => i3 - u2(e4, t3) - c3, g2 = 0, _3 = new uc(() => ge2?.update(`${_e2}|${++g2}`), () => !!ge2?.c.active);
    ue2 = h3(177, m3(95, 112)), pe2 = h3(151, 120);
    let v2 = u2(84, m3(28, 46)), y3 = Math.max(u2(120, 90), Math.min(r2 * 0.86, ue2 + c3 - v2 - u2(16, 12)));
    ge2 = t2.add(new fo(a2, { abs: { x: r2 / 2 - y3 / 2 - s2, y: v2 - c3 }, w: y3, h: y3 }, (e4, t3, n4, r3) => {
      let i4 = _3.get(Ti(Ei(`phap/stage-${l2.form}`) ? `phap/stage-${l2.form}` : `phap/${l2.form}`));
      if (i4) {
        if (!l2.stars) {
          e4.globalAlpha = 0.5, lc(e4, 0, 0, n4, r3, `saturate(0.35)`, (e5) => cc(e5, i4, 0, 0, n4, r3));
          return;
        }
        cc(e4, i4, 0, 0, n4, r3);
      }
    }, 20)), Se2 = null, be2 = t2.add(new W(a2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: u2(2, 1) }));
    let b3 = cf(a2, 36, 21);
    ve2 = be2.add(new q(a2, {}, { px: b3, weight: 900, color: G.title }, 1.2));
    let x2 = be2.add(new W(a2, { dir: `row`, gap: u2(1, 1) }));
    ye2 = Array.from({ length: 5 }, () => x2.add(new q(a2, {}, { px: cf(a2, 33, 18), weight: 700, color: H.gold400 }, 1.1, 0, `★`))), Te2 = t2.add(new W(a2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: u2(12, 6) }));
    let S2 = u2(45, 30), C3 = { uid: `ptBig`, id: Oe2.id, qty: Oe2.qty, bound: true }, w2 = Ee2 = Te2.add(new W(a2, { w: S2, h: S2, shrink: 0 }));
    w2.add(new K(a2, S2, ss(C3).icon ?? C3.id)).lay.abs = { x: 0, y: 0 }, w2.onTap(() => us(e3.w.scene, w2, { item: C3 })), De2 = Te2.add(new Fc(a2, { w: Math.round(Math.min(u2(420, 250), r2 - u2(46, 20) - S2 - u2(12, 6))) }, { px: cf(a2, 19.5, 12), weight: 800, color: G.title }, H.gold500, { h: u2(7.5, 5) })), me2 = t2.add(new Sc(a2, {}, u2(62, 33), { name: F(`ui.nt.title`), shape: `h`, tone: `thuat`, glyph: `icon/nguyen-than` }, (e4) => Me2(`nt`, e4))), me2.at(u2(66, 29) - s2, u2(54, 26) - c3), j2 = ``, N2 = Math.round(u2(20, 8) - c3), A2 = t2.add(new W(a2, { abs: { x: Math.round(u2(121, 54) - s2), y: N2 }, dir: `col`, align: `start` }));
    let T2 = u2(43, 26);
    ne2 = r2 - u2(121, 54) - u2(21, 8) - (o2 ? T2 + u2(8, 6) : 0), o2 && t2.add(new Lo(a2, { abs: { x: Math.round(r2 - u2(21, 8) - T2 - s2), y: Math.round(u2(43, 24) - T2 / 2 - c3) } }, jt2, Mt2, T2));
    let E3 = Math.min(u2(83, 72), (r2 - u2(20, 8)) / O.length), D3 = Math.min(u2(57, Math.max(30, m3(34, 36))), E3 * 0.74), k2 = cf(a2, 9.4, 10), ee3 = 2 * k2 * 1.15 / a2.k + u2(0, 6), M2 = o2 ? Math.min(h3(79, m3(45, 54)), i3 - c3 - D3 * 0.62 - ee3) : h3(79, 0);
    we2 = M2 - D3 * 0.62, O.forEach((e4, n4) => {
      let i4 = r2 / 2 + (n4 - (O.length - 1) / 2) * E3 - s2, c4 = t2.add(new Sc(a2, {}, D3, { name: z.phapTuong(e4.id), tone: Us[e4.el], color: ae[e4.el].color }, (t3) => Me2(e4.id, t3)));
      c4.at(i4, M2), he2.push(c4), o2 && t2.add(new q(a2, { abs: { x: i4 - E3 / 2, y: M2 + D3 * 0.62 + u2(0, 3) }, w: E3 }, { px: k2, weight: 800, color: G.title, align: `center` }, 1.15, 2, z.phapTuong(e4.id))).setWrap(E3 - 2);
    }), It2();
  }
  function It2() {
    if (Qe2) {
      if (Qe2.shown = !l2.free, nf() || X()) {
        let t3 = JSON.stringify([Oi.locale, n2.mode, Ze2()]), r3 = Qe2;
        r3.sig !== t3 && (r3.sig = t3, r3.clear(), r3.add(Nl(e3.r, Ze2(), n2.mode, Pe2)), sf() && !X() && r3.add(new Lo(e3.r, { shrink: 0 }, jt2, Mt2, Z(e3.r, 37))));
      } else $e2 ||= Qe2.add(new To(e3.r, {}, { items: Ze2(), value: n2.mode, variant: `ribbon`, fill: true, scroll: true }, Pe2)), $e2.items = Ze2(), $e2.value = n2.mode;
    }
    if (!xe2) return;
    let t2 = l2.nt;
    if (A2?.c.active) {
      let r3 = n2.mode === `tt` ? Pt2(Nt2()) : null, i4 = r3 ? S[r3.g]?.[r3.t] : void 0, a3 = n2.mode === `draw` ? [{ text: F(`ui.pt.draw.title`), px: [40, 22], weight: 900 }] : r3 && i4 ? [{ text: ji(`content.ntTt.${i4.id}.name`, i4.name), px: [36, 19], weight: 900 }, { text: `${F(`ui.nt.mode.tt`)} · ${F(`ui.nt.lvShort`, { n: P[r3.g] })}`, px: [17, 10.5] }] : [{ text: t2.lv ? z.ntStage(k.indexOf(f(t2.lv))) : F(`ui.nt.none`), px: [36, 19], weight: 900 }, { text: F(`ui.nt.lv`, { n: t2.lv, cap: l2.cap, max: 50 }), px: [15.7, 10.5] }], o3 = JSON.stringify([n2.mode, a3]);
      if (o3 !== j2) {
        j2 = o3, A2.clear();
        let t3 = A2.add($l(e3.r, a3));
        t3.lay.abs = void 0, t3.lay.gap = $(e3.r, 6, 3), t3.kids.forEach((t4, n3) => {
          t4 instanceof q && lo(t4, Q(e3.r, X() ? a3[n3].px[1] : a3[n3].px[0]), ne2, 0.7);
        });
        let r4 = N2;
        n2.mode === `draw` && me2 && (t3.measure(), r4 = Math.round((me2.lay.abs?.y ?? 0) + me2.B / 2 - t3.mh / 2)), A2.lay.abs = { ...A2.lay.abs, y: r4 };
      }
    }
    me2?.set({ name: F(`ui.nt.title`), on: t2.lv > 0, tier: t2.lv >= 50 ? 3 : t2.lv >= 30 ? 2 : +(t2.lv > 0), segs: 10, lit: t2.lv >= 50 ? 10 : t2.lv % 10, sel: l2.sel === `nt`, can: l2.canNt, label: t2.lv ? F(`ui.nt.lvShort`, { n: t2.lv }) : void 0, pulse: C2, big: t2.lv > 0 && t2.lv % 10 == 0 }), O.forEach((e4, n3) => {
      let r3 = t2.forms[e4.id] ?? 0;
      he2[n3]?.set({ name: z.phapTuong(e4.id), on: r3 > 0, tier: r3 >= 10 ? 3 : r3 >= 5 ? 2 : +(r3 > 0), segs: 5, lit: r3 > 5 ? r3 - 5 : r3, sel: l2.chosen && l2.sel === e4.id, can: l2.canUp(r3), label: t2.on === e4.id ? F(`ui.pt.on`) : void 0, pulse: E2[e4.id] ?? 0, big: true, face: df(e4.id, r3 > 0) });
    });
    let r2 = `${l2.form}|${l2.stars > 0}`;
    if (r2 !== _e2) {
      let t3 = _e2.split(`|`)[0];
      _e2 = r2, ge2?.update(r2), ge2 && t3 && t3 !== l2.form && !wa() && (ge2.c.setAlpha(0), e3.w.scene.tweens.add({ targets: ge2.c, alpha: 1, duration: Ta.pop }));
    }
    let i3 = n2.mode === `draw` && l2.chosen, a2 = sf(), o2 = X(), [s2] = se2, c3 = (s2 - xe2) / 2;
    if (Te2 && De2 && (Te2.shown = i3 && !(a2 && o2), Te2.shown)) {
      De2.set(ke2(), 40, Ae2()), Te2.measure();
      let t3 = Math.max(0, Te2.mh - $(e3.r, 7.5, 5) - 3);
      Te2.lay.abs = a2 ? { x: $(e3.r, 23, 10) - c3, y: Math.min(pe2 - Te2.mh / 2, we2 - Te2.mh - t3 - $(e3.r, 10, 4)) } : { x: (xe2 - Te2.mw) / 2, y: we2 - Te2.mh - 4 };
    }
    if (ve2 && be2 && (be2.shown = !i3, ve2.text = z.phapTuong(l2.form), ye2.forEach((e4, t3) => {
      let n3 = t3 < l2.stars, r3 = t3 < l2.stars - 5;
      e4.style(n3 ? { color: r3 ? H.rose500 : H.gold400, halo: r3 ? H.rose700 : H.gold800, stroke: a2 ? 2 : 1.5, shadowY: 0 } : a2 ? { color: `#e4e8ef`, halo: `#9aa4b6`, stroke: 2, shadowY: 0 } : { color: `rgba(29, 42, 72, 0.25)`, halo: void 0 });
    }), be2.measure(), be2.lay.abs = a2 ? { x: (s2 - be2.mw) / 2 - c3, y: Math.min(ue2 - ve2.mh / 2, we2 - be2.mh - 2) } : { x: (xe2 - be2.mw) / 2, y: we2 - be2.mh - 2 }, Se2)) {
      Se2.shown = !i3 && !L.short;
      let t3 = be2.mw + Ho(120, e3.r), n3 = be2.mh + Ho(30, e3.r);
      Se2.lay.w = t3, Se2.lay.h = n3, Se2.lay.abs = { x: (xe2 - t3) / 2, y: we2 - 2 - be2.mh / 2 - n3 / 2 }, Se2.update(`${Math.round(t3)}|${Math.round(n3)}`);
    }
  }
  let Lt2 = null, Rt2 = null;
  function zt2(t2, r2) {
    if (Lt2 = null, Rt2 = t2, l2.lock) return sl(t2, r2, l2.lock);
    if (!l2.chosen) return Ul(t2, r2, `nguyen-than`, F(`ui.pt.pickFirst`));
    if (n2.mode === `draw`) {
      if (l2.freeDraw) {
        t2.add(kc(r2)), t2.add(new J(r2, {}, { size: L.ctl, variant: `success`, icon: `than-tuong-hon`, busy: h2.on, disabled: h2.on || pt2.on, reason: h2.on || pt2.on ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.pt.draw.free`) }, () => We2(1, `free`)));
        return;
      }
      let n3 = Ke2(1) ?? Ke2(10);
      if (n3 ? Ul(t2, r2, `padlock`, n3) : t2.add(kc(r2)), t2.add(new Io(r2, {}, { glyph: Es[l2.pay], label: F(`ui.money.${l2.pay}`), amount: l2.bal, dim: l2.bal < M.one })), !Ke2(1) && l2.bal < M.one && t2.add(Lc(new J(r2, {}, { size: L.ctl, variant: `gold`, icon: l2.pay === `khoa` ? `present` : `cut-diamond`, text: F(l2.pay === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`) }, () => qi(l2.pay === `khoa` ? `welfare` : `topup`, true)))), l2.bal < M.one && !Ke2(1)) {
        t2.add(gu(r2, e3.w.scene, St2(), L.ctl));
        return;
      }
      for (let e4 of [1, 10]) {
        let n4 = e4 === 10 ? M.ten : M.one, i4 = Ke2(e4);
        if (e4 === 10 && l2.bal < n4) continue;
        let a3 = t2.add(new J(r2, {}, { size: L.ctl, variant: e4 === 10 ? `gold` : `line`, ...e4 === 10 && { skin: Mo, ink: H.ink900 }, icon: `than-tuong-hon`, busy: h2.at(e4), disabled: h2.on || pt2.on || !!i4 || l2.bal < n4, reason: h2.on || pt2.on ? F(`ui.kit.loadLate`) : i4 ?? (l2.bal < n4 ? Zl(Ia(F(`ui.money.${l2.pay}`), l2.bal, n4)) : void 0), text: F(e4 === 10 ? `ui.pt.draw.ten` : `ui.pt.draw.one`) }, () => We2(e4, l2.pay)));
        a3.add(new No(r2, {}, { amount: n4, cur: l2.pay, size: `sm` })), e4 === 10 && au(a3, r2);
      }
      return;
    }
    if (l2.sel === `nt`) {
      let i4 = l2.nt;
      if (i4.lv > 0 && i4.lv < l2.ntTop) {
        let n3 = [z.item(ie), l2.ht, l2.c.honTinh], a3 = [F(`ui.money.linhThach`), l2.linh, l2.c.linhThach], { mats: o3, acts: s3 } = Kl(t2, r2), c3 = pu(Vt2());
        if (o3.add(Hl(r2, { item: ie, have: l2.ht, need: l2.c.honTinh, go: Fe2, bare: !!c3 })), o3.add(Hl(r2, { cur: `linhThach`, have: l2.linh, need: l2.c.linhThach, bare: !!c3 })), (!L.narrow || L.short) && s3.add(kc(r2)), c3) {
          s3.add(gu(r2, e3.w.scene, c3, L.ctl));
          return;
        }
        if (l2.ups >= 2) {
          let e4 = s3.add(new J(r2, {}, { size: L.ctl, variant: `soft`, icon: `upgrade`, busy: p2.at(l2.ups), disabled: p2.on, reason: p2.on ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.nt.upN`, { n: l2.ups }) }, () => Bt2(e4)));
        }
        Lt2 = s3.add(new J(r2, {}, { size: L.ctl, variant: `success`, icon: `nguyen-than`, busy: p2.at(1), disabled: p2.on || !l2.canNt, reason: p2.on ? F(`ui.kit.loadLate`) : l2.canNt ? void 0 : Zl(Ma(n3, a3)), text: Ts(n3, a3) || F(`ui.nt.up`, { n: i4.lv + 1 }) }, () => Le2()));
      } else i4.lv ? (Ul(t2, r2, `padlock`, F(`ui.nt.capNote`, { n: l2.cap })), t2.add(zl(r2))) : (Ul(t2, r2, `sparkles`, F(`ui.nt.needForm`)), t2.add(new J(r2, {}, { size: L.ctl, variant: `soft`, icon: `nguyen-than`, text: F(`ui.nt.pickForm`) }, () => {
        n2.picked = l2.nt.on ?? `thanhLong`, je2();
      })));
      return;
    }
    let i3 = l2.aw, { mats: a2, acts: o2 } = Kl(t2, r2), s2 = i3 ? pu([{ item: de, have: l2.hon, need: i3.hon }, { item: ce, have: l2.an, need: i3.an }]) : l2.stars < 5 && !l2.free && l2.an < l2.cost ? du(ce) : null;
    if (i3 ? (a2.add(Hl(r2, { item: de, have: l2.hon, need: i3.hon, bare: !!s2 })), a2.add(Hl(r2, { item: ce, have: l2.an, need: i3.an, bare: !!s2 }))) : l2.stars < 5 && l2.cost && a2.add(Hl(r2, { item: ce, have: l2.an, need: l2.cost, bare: !!s2 })), a2 !== t2 && (a2.shown = a2.kids.length > 0), (!L.narrow || L.short) && o2.add(kc(r2)), l2.stars && l2.nt.on !== l2.form && o2.add(new J(r2, {}, { size: L.ctl, variant: `soft`, busy: m2.at(`${l2.form}:pick`), disabled: m2.on || _2.on, reason: m2.on || _2.on ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.pt.pick`) }, Be2)), s2) {
      o2.add(gu(r2, e3.w.scene, s2, L.ctl));
      return;
    }
    if (i3) o2.add(new J(r2, {}, { size: L.ctl, variant: `primary`, icon: `than-tuong-hon`, busy: m2.at(`${l2.form}:star`), disabled: m2.on || _2.on || !l2.canAw, reason: m2.on || _2.on ? F(`ui.kit.loadLate`) : l2.canAw ? void 0 : Zl(Ma([z.item(de), l2.hon, i3.hon], [z.item(ce), l2.an, i3.an])), text: F(`ui.pt.awake`, { n: l2.stars + 1 }) }, Re2));
    else if (l2.stars < 5) {
      let e4 = !l2.free && l2.an < l2.cost;
      o2.add(new J(r2, {}, { size: L.ctl, variant: `primary`, icon: `nguyen-than`, busy: m2.at(`${l2.form}:star`), disabled: m2.on || _2.on || e4, reason: m2.on || _2.on ? F(`ui.kit.loadLate`) : e4 ? Zl(Ia(z.item(ce), l2.an, l2.cost)) : void 0, text: l2.stars ? F(`ui.pt.starUp`, { n: l2.stars + 1 }) : l2.free ? X() && sf() ? F(`ui.pt.unlockFree`) : F(`ui.pt.unlockFreeName`, { name: z.phapTuong(l2.form) }) : F(`ui.pt.unlockName`, { name: z.phapTuong(l2.form) }) }, Re2));
    }
  }
  function Bt2(t2) {
    let n3 = l2.nt.lv, r2 = l2.ups, i3 = n3 + r2, o2 = 0, s2 = 0;
    for (let e4 = 1; e4 <= r2; e4++) {
      let t3 = g(n3 + e4);
      o2 += t3.honTinh, s2 += t3.linhThach;
    }
    let c3 = (e4) => a({ lv: e4, forms: {} });
    Gl(e3.w.scene, go(t2), { title: F(`ui.nt.title`), icon: `nguyen-than`, from: F(`ui.nt.lvShort`, { n: n3 }), to: F(`ui.nt.lvShort`, { n: i3 }), n: r2, action: F(`ui.nt.upN`, { n: r2 }), pending: p2, costs: [{ item: ie, have: l2.ht, need: o2 }, { cur: `linhThach`, have: l2.linh, need: s2 }], gains: [...ef.map((e4) => ({ icon: rs[e4.replace(/Pct$/, ``)], label: Aa(e4), value: V(e4, c3(n3)[e4] ?? 0), next: V(e4, c3(i3)[e4] ?? 0) })), { icon: `nguyen-than`, label: F(`ui.nt.tlBonus`), value: `+${ki(n3)}`, next: `+${ki(i3)}` }], valid: () => (R.tuLuyen?.nt?.lv ?? 0) === n3 && i3 <= Math.min(50, le(R.realm ?? 0)) && Fi(`honTinh`) >= o2 && (R.linhThach ?? 0) >= s2 && !Ca(`ntUp`), run: () => Le2(r2) });
  }
  let Vt2 = () => [{ item: ie, have: l2.ht, need: l2.c.honTinh }, { cur: `linhThach`, have: l2.linh, need: l2.c.linhThach }], Ht2 = () => sf() && n2.mode === `nt` && l2.chosen && l2.sel === `nt` && l2.nt.lv > 0 && l2.nt.lv < l2.ntTop && !l2.lock;
  function Ut2(t2, n3) {
    let r2 = X(), i3 = (e4, t3) => Z(n3, r2 ? t3 : e4), a2 = [z.item(ie), l2.ht, l2.c.honTinh], o2 = [F(`ui.money.linhThach`), l2.linh, l2.c.linhThach], s2 = t2.add(new W(n3, { dir: `col`, align: `stretch`, gap: i3(26, 14), grow: 1, pad: [0, 0, r2 ? 0 : Z(n3, 18), 0] })), c3 = { ic: [30, 31], name: [15.5, 13.5], val: [18, 14.4], plus: [27, 20], plusPx: [24, 11] }, u2 = s2.add(new W(n3, { dir: `row`, align: `center`, justify: `between`, gap: i3(8, 12), pad: r2 ? [0, i3(0, 8)] : 0 }));
    u2.add(eu(n3, e3.w.scene, { item: ie, have: l2.ht, need: l2.c.honTinh, line: true, tight: true }, c3)), r2 && u2.add(new U(n3, { w: 1.5, h: Z(n3, 30) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), u2.add(eu(n3, e3.w.scene, { cur: `linhThach`, have: l2.linh, need: l2.c.linhThach, line: true, tight: true }, c3));
    let d2 = pu(Vt2());
    if (d2) {
      gl.add(hu(s2, n3, e3.w.scene, d2, { len: Z, lit: Q }));
      return;
    }
    let f2 = s2.add(new W(n3, { dir: `row`, align: `center`, justify: r2 ? `between` : `end`, gap: i3(12, 16) }));
    if (l2.ups >= 2) {
      let e4 = f2.add(new J(n3, {}, { variant: `line`, size: `lg`, icon: `upgrade`, busy: p2.at(l2.ups), disabled: p2.on, reason: p2.on ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.nt.upN`, { n: l2.ups }), dims: { h: i3(45, 35), minW: i3(143, 127) }, px: Q(n3, r2 ? 14.4 : 21.5) }, () => Bt2(e4)));
      e4.icon.lay.w = e4.icon.lay.h = i3(26, 18), gl.add(e4);
    }
    gl.add(f2.add(Tl(n3, { text: F(`ui.nt.up`, { n: l2.nt.lv + 1 }), busy: p2.at(1), disabled: p2.on || !l2.canNt, reason: p2.on ? F(`ui.kit.loadLate`) : l2.canNt ? void 0 : Zl(Ma(a2, o2)), costs: [{ item: ie, have: l2.ht, need: l2.c.honTinh }, { cur: `linhThach`, have: l2.linh, need: l2.c.linhThach }] }, () => Le2(), { w: [214, 190], h: [66, 47], px: [23, 15.9], cpx: [20.5, 13.7], ic: [24, 16] })));
  }
  let Wt2 = () => !!l2.lock || !l2.chosen || n2.mode === `draw` || n2.mode === `nt` && (l2.sel === `nt` ? l2.nt.lv < 50 : !(l2.stars >= 10 && l2.nt.on === l2.form));
  function Gt2() {
    if (It2(), et2?.c.active) {
      let t3 = n2.mode === `nt` && !l2.lock, r3 = JSON.stringify([Oi.locale, t3, l2.nt.lv, l2.nt.forms, l2.nt.on]);
      et2.sig !== r3 && (et2.sig = r3, et2.clear(), et2.shown = t3, t3 && et2.add(ze2(e3.r)));
    }
    let t2 = JSON.stringify(n2.mode === `tt` ? [Oi.locale, n2.mode, l2.chosen, l2.free, l2.nt.lv, l2.nt.tt, l2.lock, y2.on, y2.key, i2] : [Oi.locale, l2.sel, l2.chosen, n2, l2.nt, l2.realm, l2.ht, l2.an, l2.hon, l2.lock, l2.freeDraw, ya.ptDraw.seq, l2.free, pt2.on, h2.on, m2.on, _2.on, _2.key, y2.on, y2.key]), r2 = n2.mode === `tt` ? JSON.stringify([t2, l2.ttPending >= 0, l2.freeDraw]) : t2;
    tt2.sync(t2, r2, `${l2.sel}|${n2.mode}`);
    let a2 = Ht2(), o2 = sf() && n2.mode === `tt` && l2.chosen && !l2.free, s2 = bt2();
    e3.setFoot(JSON.stringify([t2, Vl(l2.linh, l2.c.linhThach), l2.bal, l2.khoaLeft, p2.on, m2.on, h2.on, a2, o2, s2]), a2 ? X() ? Ut2 : null : o2 ? X() ? dt2 : null : s2 ? X() ? wt2 : null : Wt2() ? zt2 : null), Lt2?.c.active && nf() && (Lt2.lay.minW ?? 0) < 204 && (Lt2.lay.minW = 204, Lt2.set({ px: tf(e3.r, 17.5) }), e3.r.dirty());
    let c3 = l2.free && l2.chosen && n2.mode === `nt` && l2.sel !== `nt` && !l2.lock;
    ru(Rt2, e3.r, c3 ? 45 : 34, c3 ? 1.25 : 1.044);
  }
  e3.watch(() => {
    let e4 = hf(n2);
    p2.on, m2.on, h2.on, pt2.on, _2.on, _2.key, y2.on, y2.key;
    let r2 = ya.ptDraw.seq;
    if (r2 !== Ue2) {
      Ue2 = r2;
      let e5 = ya.ptDraw.got;
      t(() => Ge2(e5));
    }
    let i3 = e4.nt.lv, a2 = { ...e4.nt.forms };
    if (D2 >= 0 && i3 > D2 && C2++, ee2) for (let e5 of O) (a2[e5.id] ?? 0) > (ee2[e5.id] ?? 0) && (E2 = { ...E2, [e5.id]: (E2[e5.id] ?? 0) + 1 });
    D2 = i3, ee2 = a2, l2 = e4, t(Gt2);
  });
}
var vf = () => R.sect && R.appearance?.gender ? La(R.sect, R.appearance.gender, R.realm ?? 0, Ea(`outfit`)) : ``, yf = (e3, t2, n2, r2 = false) => r2 && Ei(`realm/realmLocked`) ? new mc(e3, {}, `realm/realmLocked`, n2) : new Pc(e3, {}, t2, n2), bf = null, xf = (e3) => {
  if (!bf) {
    bf = /* @__PURE__ */ new Map();
    for (let e4 of Object.values(ze)) e4.breakthrough && !bf.has(e4.breakthrough.realm) && bf.set(e4.breakthrough.realm, e4);
  }
  return bf.get(e3);
};
function Sf(e3) {
  let n2 = R.realm ?? 0, r2 = R.layer ?? 1, i2 = b[n2 + 1], a2 = Ui.xinfo.open, o2 = !!i2 && ht(n2 + 1, Li(), a2), s2 = R.inventory ? Nr(R.inventory, n2 + 1) : void 0, c2 = Math.max(0, Math.min(1, R.chance ?? 0)) * 100, l2 = t(() => R.tuVi ?? 0), u2 = t(() => R.tuViDu ?? 0);
  return { realm: n2, layer: r2, next: i2, peak: !i2 && r2 === 9, open: a2, sealed: o2, ready: !!R.canBreakthrough && !o2, can: !!R.canBreakthrough, boost: vi(rt(n2, r2), Li(), a2), lock: Ca(`breakthrough`), pill: s2, chance: e3 && s2 ? R.chanceWithPill ?? 0 : R.chance ?? 0, base: c2, bonus: s2 ? Math.max(0, Math.min(1, R.chanceWithPill ?? 0) * 100 - c2) : 0, want: xf(n2 + 1), pillPct: s2 ? Math.round((ze[s2.id]?.breakthrough?.bonus ?? 0) * 100) : 0, risks: Js(n2, r2), gains: Mc(n2), tuVi: l2, tuViReq: R.tuViReq ?? 0, meditating: zi.action === `meditate`, tuViDu: u2, path: vf() };
}
function Cf(e3) {
  let n2 = ``, r2 = null;
  e3.watch(() => {
    let i2 = b[(R.realm ?? 0) + 1] ? `bt` : R.layer === 9 ? `dao` : `max`;
    i2 !== n2 && (n2 = i2, t(() => {
      r2?.dispose();
      let t2 = r2 = e3.fork();
      i2 === `bt` ? np(t2) : ap(t2, i2 === `dao`);
    }));
  });
}
function wf(e3) {
  let t2 = rt(e3, 1), n2 = rt(e3 + 1, 1), r2 = (e4) => !!e4 && !e4.quest && e4.level >= t2 && e4.level < n2;
  return [...Object.entries(ma).filter(([e4, t3]) => r2(t3) && !fa(e4)).map(([e4]) => F(`ui.tl.tab.${e4}`)), ...Object.entries(ca).filter(([e4, t3]) => r2(t3) && !Sa(e4)).map(([e4]) => F(`ui.win.${e4}`))];
}
var Tf = () => {
  let e3 = `+${Math.round((c - 1) * 100)}%`;
  return [[rs.maxHp ?? `khi-huyet`, F(`ui.bt.g.hp`), e3], [rs.patk ?? `broadsword`, F(`ui.bt.g.atk`), e3], [`upgrade`, F(`ui.bt.g.attr`), `+8`], [`lotus`, F(`ui.bt.g.skill`), `+3`]];
}, Ef = { ox: 308.5, oy: 163.7, s: 0.66, W: 1403.5, H: 864 }, Df = { cg: { ox: 30, oy: 395, s: 0.361, W: 1023, H: 1395 }, bt: { ox: 30, oy: 290, s: 0.361, W: 1023, H: 1558 }, peak: { ox: 30, oy: 315, s: 0.361, W: 1023, H: 1553 } }, Of = { cg: { d: 1025, m: 1015, foot: 1712 }, bt: { d: 1062, m: 1050, foot: 1775 }, peak: { d: 1030, m: 1110, foot: 1790 } }, kf = 1055, Af = 481, jf = 9, Mf = 1.1, Nf = 1.12, Pf = [`#7ed5fb`, `#3f9ffe`, `#2163e0`], Ff = [`#7fe08a`, `#22bf35`, `#1aa83a`], If = [`#ffec9d`, `#fcc44a`, `#f0a91f`], Lf = [`#eeeef2`, `#c9cbd8`], Rf = [`#cfdcec`, `#bccbe0`], zf = `#2b6fe1`, Bf = G.off, Vf = G.sub;
function Hf(e3, t2, n2, r2) {
  let i2 = n2 ? Df[r2] : Ef, a2 = Of[r2], o2 = vl(e3, t2, i2, n2), s2 = (e4) => o2.S(e4 * i2.s), c2 = r2 === `cg` && o2.extra < 0, l2 = c2 ? 820 : a2.m, u2 = o2.extra >= 0 ? o2.extra / 2 : c2 ? Math.max(o2.extra, -(o2.y(a2.m) - o2.y(i2.oy)) / 2) : o2.extra / 3, d2 = o2.extra - u2, f2 = n2 ? (e4) => o2.y(e4) + (e4 <= a2.m ? u2 * Math.min(1, (e4 - i2.oy) / (l2 - i2.oy)) : u2 + d2 * Math.min(1, (e4 - a2.m) / (a2.foot - a2.m))) : (e4) => o2.y(e4, (e4 - i2.oy) / i2.H), p2 = -(L.narrow ? 8 : 14) + s2(jf), m2 = n2 ? { x: t2.x, y: t2.y, w: t2.w, h: f2(a2.m) - t2.y } : { x: p2, y: t2.y, w: o2.xr(kf) - p2, h: t2.h }, h2 = m2.x + m2.w / 2, g2 = (Af + a2.d) / 2, _2 = Math.min(1, n2 ? (f2(l2) - m2.y) / s2(l2 - i2.oy) : m2.h / s2(i2.H));
  return { k: o2.k * (i2.s / (n2 ? 0.361 : 0.75)), L: s2, Y: f2, st: m2, fk: _2, sx: (e4) => n2 ? o2.x(e4) : h2 + s2(e4 - g2), px: (e4) => n2 ? o2.x(e4) : o2.xr(e4) };
}
function Uf(e3, t2, n2, r2) {
  let i2 = n2.st, a2 = vf(), o2 = n2.L(r2[2] * Nf) * n2.fk, s2 = o2 / Nf, c2 = n2.sx(r2[0]), l2 = n2.Y(r2[1]), u2 = l2 - s2, d2 = l2 + s2 * 0.12;
  t2.add(new rl(e3.r, `canhGioi`, il(`canhGioi`))).box(i2.x, i2.y, i2.w, i2.h), t2.add(new tl(e3.r, il(`canhGioi`))).at(c2, (u2 + d2) / 2, Math.min(nl(d2 - u2), i2.w * 1.15));
  let f2 = s2 * 1.05, p2 = s2 * 0.16;
  t2.add(new fo(e3.r, { abs: { x: Math.round(c2 - f2 / 2), y: Math.round(l2 - p2 * 0.55) }, w: f2, h: p2 }, (e4, t3, n3, r3) => {
    e4.save(), e4.translate(n3 / 2, r3 / 2), e4.scale(1, r3 / n3);
    let i3 = e4.createRadialGradient(0, 0, 0, 0, 0, n3 / 2);
    i3.addColorStop(0, `rgba(40, 52, 110, 0.22)`), i3.addColorStop(0.6, `rgba(40, 52, 110, 0.1)`), i3.addColorStop(1, `rgba(40, 52, 110, 0)`), e4.fillStyle = i3, e4.beginPath(), e4.arc(0, 0, n3 / 2, 0, Math.PI * 2), e4.fill(), e4.restore();
  })).update(`0`);
  let m2 = c2 - o2 * 0.3;
  if (!a2) return m2;
  let h2 = t2.add(new vc(e3.r, {}, a2, o2));
  return h2.lay.abs = { x: Math.round(c2 - h2.lay.w / 2), y: Math.round(l2 - h2.lay.h) }, m2;
}
function Wf(e3, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = t2.add(Jl(e3, a2[2] * n2.k, r2, { weight: 900 }));
  lo(c2, c2.fontPx, n2.st.w - n2.L(60), 0.6), Dl(c2, n2.sx(a2[0]), n2.Y(a2[1]), o2);
  let l2 = n2.L(s2[2]), u2 = n2.L(s2[3]), d2 = t2.add(Qc(e3, i2, 9, l2, u2 - l2, `gold`));
  Dl(d2, n2.sx(s2[0]), n2.Y(s2[1]), o2);
}
var Gf = (e3, t2, n2, r2, i2, a2) => new q(e3, {}, { px: Q(e3, t2), weight: 800, color: G.title, align: a2 }, i2, 0, n2), Kf = class extends W {
  sk;
  pct = null;
  v = 0;
  constructor(e3, t2, n2, r2 = 0, i2 = 1.5) {
    super(e3, {}), this.sk = this.add(new fo(e3, { abs: { x: 0, y: 0 } }, (e4, r3, i3, a2) => {
      let o2 = a2 / 2, s2 = Math.max(1, r3);
      e4.fillStyle = n2[0], e4.beginPath(), e4.roundRect(s2 / 2, s2 / 2, i3 - s2, a2 - s2, o2), e4.fill(), e4.strokeStyle = n2[1], e4.lineWidth = s2, e4.stroke();
      let c2 = Math.max(0, Math.min(1, this.v)) * (i3 - 2 * s2);
      if (c2 < 0.5) return;
      let l2 = Math.max(c2, a2 - 2 * s2), u2 = e4.createLinearGradient(0, s2, 0, a2 - s2);
      u2.addColorStop(0, t2[0]), u2.addColorStop(0.45, t2[1]), u2.addColorStop(1, t2[2]), e4.fillStyle = u2, e4.beginPath(), e4.roundRect(s2, s2, l2, a2 - 2 * s2, o2 - s2), e4.fill(), e4.fillStyle = `rgba(255,255,255,0.4)`, e4.beginPath(), e4.roundRect(s2 + o2 * 0.4, s2 * 1.6, Math.max(0, l2 - o2 * 0.8), (a2 - 2 * s2) * 0.3, (a2 - 2 * s2) * 0.15), e4.fill();
    })), r2 > 0 && (this.pct = this.add(Jl(e3, r2, ``, { weight: 900, sw: i2 })), this.pct.lay.abs = { x: 0, y: 0 });
  }
  set(e3, t2 = ``) {
    this.v = e3, this.sk.update(`${Math.round(e3 * 400)}`), this.pct && (this.pct.text = t2);
  }
  arrange(e3, t2, n2, r2) {
    this.sk.lay.w = n2, this.sk.lay.h = r2, this.sk.measure(), this.pct && (this.pct.measure(), this.pct.lay.abs = { x: (n2 - this.pct.mw) / 2, y: (r2 - this.pct.mh) / 2 }), super.arrange(e3, t2, n2, r2);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
}, qf = class extends W {
  parts = [];
  f;
  bigF;
  max;
  dim;
  wrapped;
  constructor(e3, t2, n2, r2, i2) {
    super(e3, { abs: { x: 0, y: 0 }, dir: `row`, align: `end`, gap: 0 }), this.f = t2, this.bigF = n2, this.max = r2, this.dim = i2, this.wrapped = this.add(new q(e3, {}, { px: Q(e3, t2 * 0.8), weight: 800, color: G.title }, 1.15, 0, ``)), this.wrapped.setWrap(r2), this.wrapped.shown = false;
  }
  last = ``;
  set(e3, t2) {
    let n2 = `${e3}${t2}`;
    if (n2 === this.last && this.parts.length) return;
    this.last = n2;
    let r2 = this.mh, i2 = [];
    e3.split(t2 || `\0`).forEach((e4, n3) => {
      n3 && i2.push({ s: t2, big: true }), e4.split(`→`).forEach((e5, t3) => {
        t3 && i2.push({ s: `→`, dim: this.dim }), e5 && i2.push({ s: e5.replace(/^ | $/g, ` `) });
      });
    });
    let a2 = this.root;
    if (i2.length !== this.parts.length) {
      for (let e4 of this.parts) this.remove(e4);
      this.parts = i2.map(() => this.add(new q(a2, {}, { px: Q(a2, this.f), weight: 800, color: G.title }, 1.15, 0, ``)));
    }
    if (this.wrapped.shown = false, i2.forEach((e4, t3) => {
      let n3 = this.parts[t3];
      n3.shown = true, n3.text = e4.s, n3.style({ px: Q(a2, e4.big ? this.bigF : this.f), weight: e4.big ? 900 : 800, color: e4.dim ? Bf : G.title });
    }), this.measure(), this.mw > this.max) {
      let e4 = Math.max(0.7, this.max / this.mw);
      i2.forEach((t3, n3) => this.parts[n3].style({ px: Q(a2, (t3.big ? this.bigF : this.f) * e4) })), this.measure();
    }
    if (this.mw > this.max + 0.5) {
      this.wrapped.text = e3, this.wrapped.shown = true;
      for (let e4 of this.parts) e4.shown = false;
      this.measure();
    }
    r2 && this.lay.abs?.y !== void 0 && (this.lay.abs.y += (r2 - this.mh) / 2), a2.dirty();
  }
};
function Jf(e3, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = n2.L(a2[1]), l2 = t2.add(new W(e3, { dir: `row`, align: `center`, gap: Math.max(0, n2.px(a2[2]) - n2.px(a2[0]) - c2 / 2) })), u2 = l2.add(new K(e3, c2, r2)), d2 = l2.add(dl(e3, a2[4] * n2.k, i2, G.title, 800)), f2 = d2.fontPx, p2 = o2 - c2 - (l2.lay.gap ?? 0);
  if (lo(d2, f2, p2, 0.6), d2.boxW / d2.k > p2 + 0.5) {
    uo(d2, f2, p2, 0.6);
    let e4 = d2.fontCtx();
    i2.split(/[^\S\u00a0]+/).some((t3) => e4.measureText(t3).width > p2 * d2.k * 0.97) && (u2.shown = false, p2 = o2, uo(d2, f2, p2, 0.6)), d2.setWrap(p2);
  }
  return l2.tapMin = 40, l2.onTap(() => s2(l2)), Dl(l2, n2.px(a2[0]) - c2 / 2, n2.Y(a2[3])), l2;
}
function Yf(e3, t2, n2, r2, i2, a2) {
  let o2 = r2 ? 0.361 : 0.75;
  return pl(e3, i2, (a2[1] - a2[0]) * o2, a2[3] * o2, a2[4], a2[5] * o2, 18 * o2, n2.k), i2.lay.abs = { x: Math.round(r2 ? n2.px(a2[1]) - i2.lay.w : n2.px(a2[0])), y: Math.round(n2.Y(a2[2]) - i2.lay.h / 2) }, t2.add(i2);
}
function Xf(e3, t2, n2, r2, i2, a2) {
  let o2 = n2.L(a2[2]), s2 = t2.add(new Lo(e3, {}, r2, i2, o2));
  s2.lay.abs = { x: Math.round((a2[3] ? n2.sx(a2[0]) : n2.px(a2[0])) - o2 / 2), y: Math.round(n2.Y(a2[1]) - o2 / 2) };
}
function Zf(e3, t2, n2, r2, i2, a2 = G.title, o2, s2) {
  o2 !== void 0 && Dl(t2.add(dl(e3, i2[2] * 1.3 * n2.k, `◆`, zf, 900)), n2.px(o2), n2.Y(i2[1]), 0.5);
  let c2 = t2.add(dl(e3, i2[2] * n2.k, r2, a2, 900));
  return s2 !== void 0 && lo(c2, c2.fontPx, n2.px(s2) - n2.px(i2[0]), 0.6), Dl(c2, n2.px(i2[0]), n2.Y(i2[1])), c2;
}
var Qf = { fig: [753, 760, 324], title: [753, 863.4, 34.1], tAx: 0.5, tSw: 3, pip: [753, 926.7, 38.6, 46.6], help: [1660.5, 261, 48, 0], gh: [1095, 533.5, 21.6], dia: 1070, head: { b1: [1103.5, 272, 80], n1: [1158, 268, 22.6], ar: [1329, 269.5, 24], b2: [1396.5, 270.5, 75], n2: [1447, 268, 22.6], dim: false }, gains: { ic: [1094.5, 1437.5, 615, 692.5, 52], lb: [1137, 1480, 613.5, 693, 20] }, goal: [1062, 375.5, 25.7, 25.7, 1690], bar: [1067, 1682, 442.5, 35, 20.5], road: [1071, 33, 1096, 915, 15.4], ways: [1233, 40, 1264, 915, 15.4], btn: [1396, 1690, 916.5, 79, 23.6, 48] }, $f = { fig: [540, 805, 320], title: [540, 903, 19.8], tAx: 0.5, tSw: 1.5, pip: [540, 973, 50, 57], help: [982, 1078, 78, 0], gh: [108, 1383, 15.5], dia: 80, head: { b1: [118, 1080, 88], n1: [193, 1080, 16.8], ar: [440, 1080, 17], b2: [545, 1080, 85], n2: [620, 1080, 16.8], dim: true }, gains: { ic: [115, 652, 1472, 1568, 70], lb: [180, 712, 1472, 1568, 15.8] }, goal: [78, 1197, 15.8, 23.2, 1e3], bar: [72, 1011, 1280, 55, 14.8], road: [95, 55, 140, 1710, 12.9], ways: [348, 80, 407, 1710, 12.9], btn: [620, 1028, 1712, 110, 20.3, 88] }, ep = { fig: [770, 640, 250], title: [760, 233, 30.8], tAx: 0.5, tSw: 3, pip: [758.5, 290, 40, 41.9], sub: [762, 333, 18.5, 500], help: [1662, 255.5, 47, 0], gh: [1096, 255.5, 27.7], head: { b1: [1143.5, 345, 80], n1: [1199, 344, 22.6], ar: [1378, 345, 24], b2: [1449, 345, 72], n2: [1503, 344, 22.6], dim: false }, gains: { ic: [1122, 1449, 446.5, 518.5, 45], lb: [1163, 1489, 446.5, 518.5, 19.5] }, risk: { head: [1129, 605, 20.5], dia: 1104, ic: [1120, 38], x: 1161, cys: [660, 713.5, 768], f: 17.5, right: 1695 }, chance: { cap: [515, 839, 21.6], big: [509, 900.5, 66.8], ax: 0, medal: [905, 804.5, 129], note: [905, 880.5, 19.5], btn: [905, 927, 204, 54, 16.5] }, road: [1106, 33, 1128, 939.5, 17.5], btn: [1349, 1690, 943.5, 81, 24.7, 48] }, tp = { fig: [540, 830, 300], title: [540, 334.5, 19.8], tAx: 0.5, tSw: 1.5, pip: [538.5, 397, 50, 50.9], sub: [537, 452.5, 13.4, 780], help: [992, 342, 74, 1], gh: [64, 1062.5, 16.3], head: { b1: [156, 1163, 100], n1: [237, 1164.5, 15.3], ar: [505, 1165, 17], b2: [625, 1165, 92], n2: [701, 1164.5, 15.3], dim: true }, gains: { ic: [111.5, 624.5, 1282, 1370, 65], lb: [177, 693, 1278.5, 1367, 14.6] }, risk: { head: [67, 1472, 14.8], ic: [90, 47], x: 142, cys: [1535, 1594, 1652], f: 11.2, right: 1025 }, chance: { cap: [216.5, 855, 15.3], big: [225, 923.5, 38], ax: 0.5, medal: [852, 797, 124], note: [850.5, 871, 13.4], btn: [859.5, 939.5, 279, 79, 13.6] }, road: [94, 53, 142, 1772.5, 11.4], btn: [452, 1029, 1775.5, 115, 16.8, 70] };
function np(e3) {
  let n2 = true, r2 = t(() => Sf(n2)), a2 = e3.r, o2 = null, s2 = null, c2 = () => r2.ready ? F(`ui.bt.ready`, { next: z.realm(r2.realm + 1) }) : r2.sealed && r2.can ? F(`ui.bt.sealedShort`, { realm: z.realm(r2.realm + 1).replaceAll(` `, ` `), at: Ai(it(r2.realm + 1, r2.open)) }) : r2.layer < 9 && r2.tuViReq > r2.tuVi ? F(`ui.bt.nextLayerNeed`, { n: I(Math.ceil(r2.tuViReq - r2.tuVi)), next: z.realmAt(r2.realm, r2.layer + 1) }) : F(`ui.bt.needShort`, { at: z.realmAt(r2.realm, 9), next: z.realm(r2.realm + 1) }), l2 = () => !r2.ready && !(r2.sealed && r2.can) && r2.layer < 9 && r2.tuViReq > r2.tuVi ? I(Math.ceil(r2.tuViReq - r2.tuVi)) : ``, u2 = () => r2.sealed && r2.can ? 1 : r2.tuViReq > 0 ? Math.min(1, r2.tuVi / r2.tuViReq) : 0, d2 = () => `${Math.floor(u2() * 100)}%`, f2 = () => {
    let e4 = He(r2.realm), t2 = z.realmAt(r2.realm + 1, 1);
    return r2.tuViDu >= e4 ? F(`ui.bt.storedFull`, { max: I(e4), next: t2 }) : F(`ui.bt.stored`, { now: I(r2.tuViDu), max: I(e4), next: t2 });
  }, p2 = () => {
    Ji.windows.tuLuyen = false;
  }, g2 = () => {
    B(`breakthrough`, { usePill: n2 && !!r2.pill }), p2();
  }, _2 = (t2) => {
    let i2 = r2.want;
    if (!i2 || r2.pill && n2) {
      g2();
      return;
    }
    let a3 = Math.round(r2.chance * 100), o3 = z.item(r2.pill?.id ?? i2.id), s3 = r2.pill ? F(`ui.r2cg.pillOffBody`, { pct: a3, item: o3, bonus: r2.pillPct }) : F(`ui.r2cg.noPillBody`, { pct: a3, item: o3, bonus: Math.round((i2.breakthrough?.bonus ?? 0) * 100), npc: z.npc(`danSu`) }), c3 = jo(e3.w.scene, go(t2), { item: r2.pill?.id ?? i2.id, title: F(`ui.r2cg.noPillTitle`), confirmLabel: F(`ui.r2cg.noPillOk`), width: L.narrow ? void 0 : 380, body: (e4, t3, n3, r3) => {
      e4.add(Wo(t3, r3, s3, G.body));
    }, onconfirm: () => {
      ho(c3), g2();
    } });
  }, v2 = () => {
    p2(), la(`danSu`);
  }, y2 = () => {
    r2 = t(() => Sf(n2)), A2();
  }, x2 = () => r2.sealed && r2.can ? [[`padlock`, F(`ui.bt.sealed`, { realm: z.realm(r2.realm + 1), day: St(r2.realm + 1), at: Ai(it(r2.realm + 1, r2.open)), pct: Math.round(kt * 100), max: I(He(r2.realm)), next: z.realmAt(r2.realm + 1, 1) })]] : [], S2 = () => [[`lightning-helix`, F(`ui.bt.need`, { realm: z.realm(r2.realm), next: z.realm(r2.realm + 1) })], [`upgrade`, Gs(r2.realm)], ...r2.gains[0]?.tip ? [[`upgrade`, r2.gains[0].tip]] : [], ...x2(), ...r2.next?.tribulation ? [F(`ui.bt.tribulation`, { bolts: 4, pct: Math.round(m * 100) })] : []], C2 = () => {
    let e4 = Fi(i), t2 = [];
    return e4 > 0 ? t2.push([ze.hoMachDan?.icon ?? `lotus`, [[F(`ui.bt.r.guarded`, { item: z.item(i), n: e4 }), 700, G.title]]]) : t2.push([`lightning-helix`, [[F(`ui.bt.r.tuvi`, { n: I(Ns(r2.realm, r2.layer)) }), 700, G.title], [` ${F(`ui.bt.r.guard`, { item: z.item(i) })}`, 500, Vf]]]), t2.push([`khi-huyet`, [[F(`ui.bt.r.hp`, { n: Math.round(h * 100) }), 700, G.title]]]), r2.next?.tribulation && t2.push([`lightning-helix`, [[F(`ui.bt.r.bolts`, { bolts: 4, pct: Math.round(m * 100) }), 700, G.title]]]), t2;
  }, w2 = e3.host.add(new Xl(a2, () => T2()));
  function T2() {
    if (w2.clear(), o2 = null, s2 = null, !r2.next) return;
    let t2 = L.narrow && !L.short, n3 = r2.ready, i2 = t2 ? n3 ? tp : $f : n3 ? ep : Qf, f3 = e3.area(), p3 = t2 && !n3 ? Z(a2, 30) : 0, m2 = p3 ? { ...f3, y: f3.y + p3, h: f3.h - p3 } : f3, h2 = Hf(a2, m2, t2, n3 ? `bt` : `cg`), { L: g3, Y: v3, sx: y3, px: b2, k: x3 } = h2, C3 = (e4, t3, n4 = G.title, r3 = 800) => w2.add(dl(a2, e4 * x3, t3, n4, r3));
    if (Uf(e3, w2, h2, i2.fig), Wf(a2, w2, h2, z.realmAt(r2.realm, r2.layer), r2.layer, i2.title, i2.tAx, i2.pip), i2.sub) {
      let [e4, t3, n4, r3] = i2.sub, o3 = y3(e4), s3 = Math.min(g3(r3), 2 * (Math.min(o3 - h2.st.x, h2.st.x + h2.st.w - o3) - g3(12))), l3 = w2.add(Gf(a2, n4 * x3, c2(), 0, 1.15, `center`));
      l3.measure();
      let u3 = l3.mh;
      l3.setWrap(Math.max(1, s3)), l3.measure(), Dl(l3, o3, v3(t3) + (l3.mh - u3) / 2, 0.5);
    }
    Xf(a2, w2, h2, F(`ui.tl.tab.canhGioi`), S2, i2.help), !t2 && !L.short ? E2(n3 ? b2(1062) : h2.st.x + g3(10), b2(1700), h2.st.y + g3(4), Math.min(v3(i2.head.b1[1]) - g3(i2.head.b1[2]) * Mf / 2, v3(i2.gh[1]) - g3(i2.gh[2]), i2.help[3] ? 1 / 0 : v3(i2.help[1]) - g3(i2.help[2] / 2))) : p3 && E2(f3.x + Z(a2, 8), f3.x + f3.w - Z(a2, 8), f3.y, f3.y + p3);
    let T3 = i2.help[3] ? 1 / 0 : i2.help[0] - i2.help[2] / 2 - 12;
    Zf(a2, w2, h2, F(n3 ? `ui.bt.gainAt` : `ui.cg.newGainLater`, { next: z.realm(r2.realm + 1) }), i2.gh, G.title, i2.dia, Math.min(T3, t2 ? 1020 : 1700));
    let A3 = i2.head, j3 = 0, M3 = 0;
    for (let e4 = 0; e4 < 2; e4++) {
      let n4 = A3[e4 ? `b2` : `b1`], i3 = A3[e4 ? `n2` : `n1`], o3 = g3(n4[2]) * Mf, s3 = w2.add(new Pc(a2, {}, r2.realm + e4, o3));
      s3.lay.abs = { x: Math.round(b2(n4[0]) - o3 / 2), y: Math.round(v3(n4[1]) - o3 / 2) };
      let c3 = C3(i3[2], z.realm(r2.realm + e4), G.title, 800), l3 = e4 ? Math.min(T3, t2 ? 1020 : 1700) : A3.ar[0] - A3.ar[2] * 1.2;
      lo(c3, c3.fontPx, b2(l3) - b2(i3[0]), 0.6), Dl(c3, b2(i3[0]), v3(i3[1])), e4 ? M3 = b2(n4[0]) - o3 / 2 : j3 = c3.lay.abs.x + c3.mw;
    }
    Dl(C3(A3.ar[2], `→`, A3.dim ? Bf : G.title, 900), (j3 + M3) / 2, v3(A3.ar[1]), 0.5), i2.goal && i2.bar && (o2 = w2.add(new qf(a2, i2.goal[2] * x3, i2.goal[3] * x3, b2(i2.goal[4]) - b2(i2.goal[0]), t2)), o2.set(c2(), l2()), Dl(o2, b2(i2.goal[0]), v3(i2.goal[1])), s2 = w2.add(new Kf(a2, t2 ? Ff : Pf, t2 ? Rf : Lf, i2.bar[4] * x3, (t2 ? 1.4 : 2.2) * x3)), s2.lay.w = b2(i2.bar[1]) - b2(i2.bar[0]), s2.lay.h = g3(i2.bar[3]), s2.lay.abs = { x: Math.round(b2(i2.bar[0])), y: Math.round(v3(i2.bar[2]) - g3(i2.bar[3]) / 2) }, s2.set(u2(), d2()));
    let N2 = i2.gains.ic, P2 = i2.gains.lb;
    if (Tf().forEach(([e4, n4, r3], i3) => {
      let o3 = i3 % 2, s3 = i3 >> 1, c3 = w2.add(new K(a2, g3(N2[4]), e4));
      c3.lay.abs = { x: Math.round(b2(N2[o3]) - g3(N2[4]) / 2), y: Math.round(v3(N2[2 + s3]) - g3(N2[4]) / 2) };
      let l3 = w2.add(new W(a2, { dir: `row`, align: `center`, gap: g3(P2[4] * 0.45) })), u3 = l3.add(dl(a2, P2[4] * x3, n4, G.sub, 800)), d3 = l3.add(dl(a2, P2[4] * x3, r3, G.up, 900)), f4 = o3 ? b2(t2 ? 1020 : 1700) : b2(N2[1]) - g3(N2[4]) / 2 - g3(10);
      d3.measure(), lo(u3, u3.fontPx, f4 - b2(P2[o3]) - d3.mw - (l3.lay.gap ?? 0), 0.6), Dl(l3, b2(P2[o3]), v3(P2[2 + s3]));
    }), !n3 && !t2) {
      let e4 = wf(r2.realm + 1);
      if (e4.length) {
        let t3 = v3(N2[3] + (N2[3] - N2[2]) * 1.25), n4 = g3(N2[4]) * 0.85, i3 = w2.add(new K(a2, n4, `padlock-open`));
        i3.lay.abs = { x: Math.round(b2(N2[0]) - n4 / 2), y: Math.round(t3 - n4 / 2) };
        let o3 = w2.add(dl(a2, P2[4] * x3 * 0.9, F(`ui.r3b.cgOpens`, { realm: z.realm(r2.realm + 1), list: e4.join(Ni()) }), G.body, 700));
        lo(o3, o3.fontPx, b2(1700) - b2(P2[0]), 0.7), Dl(o3, b2(P2[0]), t3);
      }
    }
    i2.risk && D2(h2, i2.risk);
    let te2 = b2(i2.btn[0]) - g3(12), ne2 = Jf(a2, w2, h2, `flag-objective`, F(`ui.road.title`), i2.road, (i2.ways ? b2(i2.ways[0]) - g3(i2.ways[1]) / 2 - g3(10) : te2) - (b2(i2.road[0]) - g3(i2.road[1]) / 2), (e4) => k2(e4));
    i2.chance && O2(h2, i2.chance, ne2), i2.ways && Jf(a2, w2, h2, `drum`, F(`ui.bt.ways`), i2.ways, te2 - (b2(i2.ways[0]) - g3(i2.ways[1]) / 2), (e4) => ee2(e4));
    let re2 = n3 ? Bl(a2, { text: r2.next.tribulation ? F(`ui.bt.tribulationGo`) : F(`ui.bt.go`), icon: `lightning-helix`, disabled: !!r2.lock, reason: r2.lock || void 0 }, () => _2(re2)) : Bl(a2, { text: F(r2.meditating ? `ui.bt.stopMeditate` : `ui.keys.meditate`), icon: `lotus` }, ys);
    Yf(a2, w2, h2, t2, re2, i2.btn);
  }
  function E2(e4, t2, n3, r3) {
    let i2 = w2.add(new pc(a2, { icon: ia.canhGioi, what: fc(`canhGioi`), total: Ms(`canhGioi`), sys: `canhGioi` }, { abs: { x: 0, y: 0 }, w: Math.round(t2 - e4), minH: Z(a2, 28), pad: 0 }));
    if (i2.measure(), r3 - n3 < i2.mh) {
      w2.remove(i2);
      return;
    }
    i2.lay.abs = { x: Math.round(e4), y: Math.round((n3 + r3 - i2.mh) / 2) };
  }
  function D2(e4, t2) {
    let { L: n3, Y: r3, px: i2, k: o3 } = e4;
    Zf(a2, w2, e4, F(`ui.bt.loseIf`), t2.head, G.down, t2.dia);
    let s3 = C2(), c3 = s3.map((e5, n4) => r3(t2.cys[n4] ?? t2.cys[t2.cys.length - 1] + (n4 - t2.cys.length + 1) * 55)), l3 = c3.length > 1 ? Math.min(...c3.slice(1).map((e5, t3) => e5 - c3[t3])) : 1 / 0, u3 = Math.min(n3(t2.ic[1]), l3 * 0.78), d3 = i2(t2.right) - i2(t2.x), f3 = 0;
    s3.forEach(([e5, r4], s4) => {
      let l4 = w2.add(new W(a2, { dir: `row`, align: `center` })), p3 = r4.map(([e6, n4, r5]) => l4.add(new q(a2, {}, { px: Q(a2, t2.f * o3), weight: n4, color: r5 }, 1.2, 0, e6.replace(/^ /, ` `))));
      l4.measure();
      let m2 = l4.mh;
      if (l4.mw > d3) {
        l4.lay = { dir: `col`, align: `start` };
        for (let e6 of p3) e6.text = e6.text.trimStart(), e6.setWrap(d3);
        l4.measure();
      }
      let h2 = Math.max(c3[s4] - m2 / 2, f3);
      l4.lay.abs = { x: Math.round(i2(t2.x)), y: Math.round(h2) };
      let g3 = w2.add(new K(a2, u3, e5));
      g3.lay.abs = { x: Math.round(i2(t2.ic[0]) - u3 / 2), y: Math.round(h2 + (m2 - u3) / 2) }, f3 = h2 + l4.mh + n3(8);
    });
  }
  function O2(e4, t2, i2) {
    let { L: o3, Y: s3, sx: c3, k: l3 } = e4, u3 = L.narrow && !L.short, d3 = w2.add(Jl(a2, t2.cap[2] * l3, F(`ui.bt.chance`), { sw: (u3 ? 1.6 : 2.6) * l3 })), f3 = w2.add(Jl(a2, t2.big[2] * l3, `${Math.round(r2.chance * 100)}%`, { color: H.gold600, weight: 900 }));
    Dl(d3, c3(t2.cap[0]), s3(t2.cap[1]), t2.ax), Dl(f3, c3(t2.big[0]), s3(t2.big[1]), t2.ax), d3.lay.abs.y = Math.min(d3.lay.abs.y, f3.lay.abs.y - d3.mh - Math.round(o3(u3 ? 14 : 8)));
    let p3 = o3(t2.medal[2]), m2 = !!r2.pill && n2, h2 = new K(a2, Math.round(p3 * 0.62), (r2.pill ? ze[r2.pill.id]?.icon : r2.want?.icon) ?? `lotus`), g3 = w2.add(new Po(a2, {}, { size: p3, node: h2, ring: m2 ? `gold` : `silver`, sel: m2 }));
    g3.lay.abs = { x: Math.round(c3(t2.medal[0]) - p3 / 2), y: Math.round(s3(t2.medal[1]) - p3 / 2) };
    let _3 = w2.add(Jl(a2, t2.note[2] * l3, r2.pill ? F(n2 ? `ui.bt.pillOn` : `ui.bt.pillOff`, { pct: r2.pillPct }) : F(`ui.bt.noPill`), { sw: (u3 ? 1.4 : 2.4) * l3 })), b2 = Math.min(o3(t2.btn[2]) * 1.15, (e4.st.x + e4.st.w - c3(t2.note[0]) - o3(8)) * 2);
    if (lo(_3, _3.fontPx, b2, 0.8), _3.boxW / _3.k > b2 + 0.5 && (_3.style({ align: `center` }), _3.setWrap(b2)), Dl(_3, c3(t2.note[0]), s3(t2.note[1]), 0.5), r2.pill) {
      g3.onTap(() => {
        n2 = !n2, y2();
      });
      return;
    }
    let x3 = w2.add(new J(a2, { abs: { x: 0, y: 0 }, minW: o3(t2.btn[2]), h: o3(t2.btn[3]) }, { variant: `line`, size: `md`, icon: `cauldron`, text: F(`ui.bt.noPillGo`, { name: z.npc(`danSu`) }), px: Q(a2, t2.btn[4] * l3) }, v2));
    x3.icon.lay.w = x3.icon.lay.h = o3(t2.btn[3] * 0.55), x3.measure();
    let S3 = Math.round(s3(t2.btn[1]) - o3(t2.btn[3]) / 2), C3 = c3(t2.btn[0]), T3 = no() / a2.k, E3 = Math.max(26 * T3, Do(a2, `lg`)), D3 = i2.tapMin * T3, O3 = i2.lay.abs, k3 = Math.abs(S3 + x3.mh / 2 - O3.y - i2.mh / 2) < (Math.max(x3.mh, E3) + Math.max(i2.mh, D3)) / 2 + T3, ee3 = O3.x - Math.max(0, D3 - i2.mw) / 2, A3 = k3 ? Math.min(C3, ee3 - 6 * T3 - Math.max(x3.mw, E3) / 2) : C3;
    x3.lay.abs = { x: Math.round(A3 - x3.mw / 2), y: S3 };
  }
  function k2(t2) {
    op(e3.w.scene, t2, r2.realm, r2.layer);
  }
  function ee2(t2) {
    sp(e3.w.scene, t2, () => [r2.tuViDu > 0 ? f2() : ``, r2.boost > 0 ? F(`ui.bt.catchUp`, { pct: Math.round(r2.boost * 100), realm: z.realm(yt(Li(), r2.open)) }) : ``]);
  }
  function A2() {
    let t2 = JSON.stringify([Oi.locale, r2.realm, r2.layer, r2.ready, r2.sealed, r2.can, r2.pill?.id, n2, r2.chance, r2.bonus, r2.path, r2.meditating, r2.lock, r2.next?.tribulation, r2.gains, Fi(i) > 0]);
    t2 === M2 ? j2() : (M2 = t2, w2.replace()), e3.setFoot(``, null);
  }
  function j2() {
    o2?.c.active && o2.set(c2(), l2()), s2?.c.active && s2.set(u2(), d2());
  }
  let M2 = ``;
  e3.watch(() => {
    b[(R.realm ?? 0) + 1] && (r2 = Sf(n2), na.sec, t(A2));
  }), e3.watch(() => {
    let e4 = R.tuVi ?? 0, n3 = R.tuViDu ?? 0;
    t(() => {
      !b[(R.realm ?? 0) + 1] || e4 === r2.tuVi && n3 === r2.tuViDu || (r2 = { ...r2, tuVi: e4, tuViDu: n3 }, j2());
    });
  });
}
var rp = { fig: [762, 715, 260], title: [750.5, 238.5, 33.9], tAx: 0.5, tSw: 3, pip: [753, 291.5, 37, 40.1], quote: [752, 342, 18.5, 32, 420], help: [1654, 237, 48, 0], dn: { ic: [1092.5, 322, 52], tx: [1135, 323.5, 21.6], today: [1669, 326, 20.5] }, bar: [1065, 1675, 384, 22], kho: { ic: [1087, 444, 40], tx: [1123, 442.5, 17.5] }, dq: [1096, 521.5, 19.5], dia: 1071, medals: { cx: [1159, 1371, 1585], cy: 643.5, d: 109, name: [719.5, 21.6], y: [757.5, 19.5] }, road: [1085, 35, 1117, 929, 22.6], btn: [1363, 1688, 928.5, 75, 23.6, 48] }, ip = { fig: [590, 905, 395], title: [72, 364, 20.3], tAx: 0, tSw: 1.5, pip: [70, 428, 50, 53], quote: [71, 495, 13.4, 41.5, 520], help: [984.5, 369.5, 79, 1], dn: { ic: [108.5, 1174, 76], tx: [164, 1170.5, 14.3], today: [1004, 1175, 14.3] }, bar: [72, 1011, 1241.5, 39], kho: { ic: [104.5, 1307.5, 53], tx: [152, 1306.5, 11.4] }, dq: [80, 1400, 14.8], medals: { cx: [218.5, 541, 865.5], cy: 1514.5, d: 125, name: [1603, 11.9], y: [1650.5, 10.4] }, road: [100, 55, 150, 1789.5, 13.4], btn: [528, 1022, 1790.5, 117, 16.3, 70] };
function ap(e3, n2) {
  let r2 = e3.r, i2 = null, a2 = null, o2 = () => Math.max(0, Math.ceil((R.tuViReq ?? 0) - (R.tuVi ?? 0))), s2 = () => [[`dao-nguyen`, F(`ui.dq.how.vi`, { realm: ta(je), cap: 8, days: 7, item: z.item(xt) })], [`dao-qua`, F(`ui.dq.how.qua`, { item: z.item($e) })]], c2 = ``, l2 = e3.host.add(new Xl(r2, () => u2()));
  function u2() {
    l2.clear(), i2 = null, a2 = null;
    let t2 = L.narrow && !L.short, c3 = t2 ? ip : rp, u3 = Hf(r2, e3.area(), t2, `peak`), { L: d2, Y: f2, sx: p2, px: m2, k: h2 } = u3, g2 = R.realm ?? 0, _2 = R.layer ?? 1, v2 = (e4, t3, n3 = G.title, i3 = 800) => l2.add(dl(r2, e4 * h2, t3, n3, i3)), y2 = Uf(e3, l2, u3, c3.fig);
    if (Wf(r2, l2, u3, z.realmAt(g2, _2), _2, c3.title, c3.tAx, c3.pip), n2) {
      let e4 = l2.add(Gf(r2, c3.quote[2] * h2, F(`ui.bt.maxed`), (t2 ? 1.4 : 2.4) * h2, c3.quote[3] * (t2 ? 0.361 : 0.75) / c3.quote[2], c3.tAx ? `center` : `left`)), n3 = d2(c3.quote[3]), i3 = Math.min(d2(c3.quote[4]), u3.st.w - d2(40), c3.tAx ? 1 / 0 : Math.max(d2(300), y2 - p2(c3.quote[0]) - d2(10)));
      e4.measure(), e4.mw > i3 * 3.6 && e4.style({ px: Q(r2, c3.quote[2] * h2 * Math.max(0.8, i3 * 3.6 / e4.mw)) }), e4.setWrap(i3), e4.measure(), e4.lay.abs = { x: Math.round(p2(c3.quote[0]) - c3.tAx * e4.mw), y: Math.round(f2(c3.quote[1]) - n3 / 2) };
    }
    Xf(r2, l2, u3, F(`ui.tl.tab.daoQua`), s2, c3.help);
    let b2 = m2(c3.bar[1]) - m2(c3.bar[0]), x2 = (e4) => {
      e4.lay.w = b2, e4.lay.h = d2(c3.bar[3]), e4.lay.abs = { x: Math.round(m2(c3.bar[0])), y: Math.round(f2(c3.bar[2]) - d2(c3.bar[3]) / 2) };
    };
    if (!n2) i2 = l2.add(new qf(r2, c3.dn.tx[2] * h2, c3.dn.tx[2] * (t2 ? 1.47 : 1) * h2, m2(c3.dn.today[0]) - m2(c3.dn.ic[0] - c3.dn.ic[2] / 2), t2)), i2.set(F(`ui.bt.nextLayerNeed`, { n: I(o2()), next: z.realmAt(g2, Math.min(9, _2 + 1)) }), I(o2())), Dl(i2, m2(c3.dn.ic[0] - c3.dn.ic[2] / 2), f2(c3.dn.tx[1])), a2 = l2.add(new Kf(r2, t2 ? Ff : Pf, t2 ? Rf : Lf)), x2(a2), a2.set(R.tuViReq ? Math.min(1, (R.tuVi ?? 0) / R.tuViReq) : 0);
    else if (Qe({ realm: g2, layer: _2, tuVi: R.tuVi ?? 0 })) {
      let e4 = R.dq, n3 = e4?.day === Ce(Li()) ? e4.got ?? 0 : 0, i3 = Math.floor((e4?.tv ?? 0) / Ie), a3 = l2.add(new K(r2, d2(c3.dn.ic[2]), `dao-nguyen`));
      a3.lay.abs = { x: Math.round(m2(c3.dn.ic[0]) - d2(c3.dn.ic[2]) / 2), y: Math.round(f2(c3.dn.ic[1]) - d2(c3.dn.ic[2]) / 2) }, Dl(v2(c3.dn.tx[2], F(`ui.dq.dn`), G.title, 900), m2(c3.dn.tx[0]), f2(c3.dn.tx[1])), Dl(v2(c3.dn.today[2], F(`ui.bt.dnToday`, { got: n3, cap: 8 }), n3 >= 8 ? G.up : Vf, 700), m2(c3.dn.today[0]), f2(c3.dn.today[1]), 1);
      let o3 = l2.add(new Kf(r2, If, t2 ? Rf : Lf));
      x2(o3), o3.set(n3 / 8);
      let s3 = l2.add(new K(r2, d2(c3.kho.ic[2]), `present`));
      s3.lay.abs = { x: Math.round(m2(c3.kho.ic[0]) - d2(c3.kho.ic[2]) / 2), y: Math.round(f2(c3.kho.ic[1]) - d2(c3.kho.ic[2]) / 2) };
      let u4 = v2(c3.kho.tx[2], F(i3 >= 56 ? `ui.dq.bankFull` : `ui.dq.bank`, { k: i3, max: 56 }), i3 >= 56 ? G.warn : Vf, 700);
      lo(u4, u4.fontPx, m2(c3.dn.today[0]) - m2(c3.kho.tx[0]), 0.7), Dl(u4, m2(c3.kho.tx[0]), f2(c3.kho.tx[1]));
    } else {
      let e4 = l2.add(new K(r2, d2(c3.dn.ic[2]), `dao-nguyen`));
      e4.lay.abs = { x: Math.round(m2(c3.dn.ic[0]) - d2(c3.dn.ic[2]) / 2), y: Math.round(f2(c3.dn.ic[1]) - d2(c3.dn.ic[2]) / 2) };
      let t3 = v2(c3.kho.tx[2], F(`ui.dq.dnPeak`, { realm: ta(je) }), Vf, 700);
      t3.setWrap(m2(c3.dn.today[0]) - m2(c3.dn.tx[0])), Dl(t3, m2(c3.dn.tx[0]), f2(c3.dn.tx[1]));
    }
    Zf(r2, l2, u3, F(n2 ? `ui.tl.tab.daoQua` : `ui.bt.peakOpens`), c3.dq, G.title, c3.dia, t2 ? 1020 : 1700);
    let S2 = c3.medals, C2 = m2(S2.cx[1]) - m2(S2.cx[0]) - d2(28);
    [`sat`, `ho`, `hoa`].forEach((e4, t3) => {
      let n3 = d2(S2.d), i3 = l2.add(new Po(r2, {}, { size: n3, icon: `dq-${e4}` }));
      i3.lay.abs = { x: Math.round(m2(S2.cx[t3]) - n3 / 2), y: Math.round(f2(S2.cy) - n3 / 2) };
      let a3 = v2(S2.name[1], F(`ui.dq.fruit.${e4}`), G.title, 900);
      lo(a3, a3.fontPx, C2, 0.6), Dl(a3, m2(S2.cx[t3]), f2(S2.name[0]), 0.5);
      let o3 = v2(S2.y[1], `${F(`ui.dq.y`)}${Mi()}${F(`ui.dq.y.${e4}`)}`, Vf, 600);
      lo(o3, o3.fontPx, C2, 0.6), o3.measure(), o3.mw > C2 && (o3.style({ align: `center` }), o3.setWrap(C2)), o3.measure(), o3.lay.abs = { x: Math.round(m2(S2.cx[t3]) - o3.mw / 2), y: Math.round(f2(S2.y[0]) - Q(r2, S2.y[1] * h2) * 0.6) };
    });
    let w2 = t2 ? $f : Qf, T2 = (e4) => [e4[0], e4[1], e4[2], c3.road[3], e4[4]], E2 = n2 ? c3 : { road: T2(w2.road), ways: w2.ways && T2(w2.ways), btn: [w2.btn[0], w2.btn[1], c3.btn[2], w2.btn[3], w2.btn[4], w2.btn[5]] }, D2 = m2(E2.btn[0]) - d2(12);
    Jf(r2, l2, u3, `flag-objective`, F(`ui.road.title`), E2.road, (n2 || !E2.ways ? D2 : m2(E2.ways[0]) - d2(E2.ways[1]) / 2 - d2(10)) - (m2(E2.road[0]) - d2(E2.road[1]) / 2), (t3) => op(e3.w.scene, t3, g2, _2)), !n2 && E2.ways && Jf(r2, l2, u3, `drum`, F(`ui.bt.ways`), E2.ways, D2 - (m2(E2.ways[0]) - d2(E2.ways[1]) / 2), (t3) => sp(e3.w.scene, t3, () => []));
    let O2 = n2 ? Bl(r2, { text: F(`ui.dq.go`), icon: `dao-qua` }, () => Yi(`daoQua`)) : Bl(r2, { text: F(zi.action === `meditate` ? `ui.bt.stopMeditate` : `ui.keys.meditate`), icon: `lotus` }, ys);
    Yf(r2, l2, u3, t2, O2, E2.btn);
  }
  e3.watch(() => {
    let r3 = R.dq, s3 = R.tuViReq ?? 0, u3 = JSON.stringify([Oi.locale, R.realm, R.layer, s3, (R.tuVi ?? 0) >= s3, zi.action === `meditate`, n2 && Qe({ realm: R.realm ?? 0, layer: R.layer ?? 1, tuVi: R.tuVi ?? 0 }), Math.floor((r3?.tv ?? 0) / Ie), r3?.got, r3?.day, vf()]);
    t(() => {
      u3 === c2 ? n2 || (i2?.c.active && i2.set(F(`ui.bt.nextLayerNeed`, { n: I(o2()), next: z.realmAt(R.realm ?? 0, Math.min(9, (R.layer ?? 1) + 1)) }), I(o2())), a2?.c.active && a2.set(s3 ? Math.min(1, (R.tuVi ?? 0) / s3) : 0)) : (c2 = u3, l2.replace()), e3.setFoot(``, null);
    });
  });
}
function op(e3, t2, n2, r2) {
  let i2 = Ko(e3, go(t2), { title: F(`ui.bt.road`), icon: `flag-objective`, width: 620 }, (e4, t3, a2, o2) => {
    let s2 = L.narrow && !L.short, c2 = s2 ? [4, 4, 3] : [5, 6], l2 = Z(a2, 5), u2 = Math.max(...c2), d2 = (o2 - (u2 - 1) * l2) / u2, f2 = Math.min(Z(a2, s2 ? 36 : 45), d2 - 2 * l2), p2 = f2 + 2 * l2, m2 = Q(a2, s2 || L.short ? 12 : 14);
    e4.lay.gap = Z(a2, 12);
    let h2 = 0;
    for (let t4 of c2) {
      let i3 = t4 * d2 + (t4 - 1) * l2, c3 = e4.add(new W(a2, { dir: `row`, align: `start`, justify: `center`, gap: l2 }));
      c3.add(new fo(a2, { abs: { x: (o2 - i3) / 2, y: 0 }, w: i3, h: p2 }, (e5, t5) => {
        let n3 = p2 * t5 / 2;
        e5.lineCap = `round`, e5.beginPath(), e5.moveTo(d2 * t5 / 2, n3), e5.lineTo((i3 - d2 / 2) * t5, n3), e5.strokeStyle = `#d3e0f2`, e5.lineWidth = Z(a2, 8) * t5, e5.stroke(), e5.strokeStyle = `#eef4fb`, e5.lineWidth = Z(a2, 4) * t5, e5.stroke();
      })).update(`road`);
      for (let e5 = 0; e5 < t4 && h2 < b.length; e5++, h2++) {
        let e6 = c3.add(new W(a2, { w: d2, dir: `col`, align: `center`, gap: l2 })), t5 = e6.add(new W(a2, { w: p2, h: p2, dir: `row`, align: `center`, justify: `center` }));
        h2 === n2 && t5.add(new U(a2, { abs: { x: 0, y: 0 }, w: p2, h: p2 }, `tl-road-here-${Math.round(p2)}`, { r: $a.pill, fill: `#ffffff`, drop: [[0, 8, `rgba(242,196,90,0.6)`]] }));
        let i4 = h2 > n2 + 2, o3 = t5.add(i4 ? new mc(a2, {}, wi(h2), f2, { filter: `grayscale(1) brightness(1.18) contrast(0.82)` }) : yf(a2, h2, f2));
        if (h2 === n2 + 2 && o3.c.setAlpha(0.5), h2 < n2) {
          let e7 = f2 * 0.4;
          t5.add(new U(a2, { abs: { x: p2 - e7, y: 0 }, w: e7, h: e7, dir: `row`, align: `center`, justify: `center` }, `tl-road-ok-${Math.round(e7)}`, { r: $a.pill, fill: [[0, `#5fd36f`], [1, `#2a9d45`]], border: [Math.max(1, e7 * 0.08), `#ffffff`] })).add(new K(a2, e7 * 0.62, `check-mark`, `#ffffff`, true));
        }
        let u3 = e6.add(new q(a2, {}, { px: m2, weight: 800, color: h2 <= n2 + 1 ? G.title : G.body, align: `center` }, 1.18, 0, z.realm(h2)));
        if (uo(u3, m2, d2, 0.75), u3.setWrap(d2), h2 === n2) {
          let t6 = new q(a2, {}, { px: Q(a2, s2 ? 11 : 12), weight: 800, color: G.title, align: `center` }, 1.15, 0, F(`ui.stage.${r2}`));
          uo(t6, t6.fontPx, d2 - l2, 0.8), t6.setWrap(d2 - l2), e6.add(new U(a2, { dir: `row`, align: `center`, justify: `center`, pad: [2, l2 / 2] }, `tl-road-tier`, { r: $a.pill, fill: [[0, `#ffe68a`], [1, `#f6c445`]] })).add(t6);
        }
      }
    }
    let g2 = ua(`activity`);
    t3.add(new J(a2, { grow: 1 }, { size: L.ctl, variant: `gold`, icon: `flag-objective`, text: F(`ui.bt.roadGo`), disabled: !!g2, reason: g2 }, () => {
      ho(i2), Ji.activityTab = `roadmap`, da(`activity`, true);
    }));
  });
}
function sp(e3, t2, n2) {
  let r2 = L.narrow ? { ic: 34, tf: 14, sf: 11, gap: 10, nf: 11 } : { ic: 46, tf: 17, sf: 13, gap: 14, nf: 13 };
  Ko(e3, go(t2), { title: F(`ui.bt.ways`), icon: `drum`, width: 440 }, (e4, t3, i2, a2) => {
    e4.lay.gap = Z(i2, 10);
    let o2 = (t4, n3, o3, s3) => Pl(i2, e4, { icon: t4, title: n3, sub: o3, go: s3, ic: r2.ic, tf: r2.tf, sf: r2.sf, gap: r2.gap, minH: 36, w: a2 / Z(i2, 1) }), s2 = R.lichLuyen, c2 = s2 ? _a({ kind: `kill`, monster: s2.m, count: s2.need }) : null;
    s2 && c2 && o2(`crossed-swords`, F(`ui.ll.title`), `${z.monster(s2.m)} · ${z.map(c2.map)}`, () => {
      Ji.windows.tuLuyen = false, xa(c2);
    }), o2(`lotus`, F(zi.action === `meditate` ? `ui.bt.stopMeditate` : `ui.codex.goMeditate`), F(`ui.bt.way.meditate`), ys), Sa(`activity`) && o2(`drum`, F(`ui.win.activity`), F(`ui.bt.way.activity`), () => da(`activity`)), Sa(`bosses`) && o2(`crossed-swords`, F(`ui.win.bosses`), F(`ui.bt.way.bosses`), () => da(`bosses`));
    for (let t4 of n2()) t4 && e4.add(new q(i2, {}, { px: Q(i2, r2.nf), weight: 600, color: G.sub }, 1.4, 0, t4)).setWrap(a2);
  });
}
var cp = [[0.24, 0.48], [0.36, 0.86], [0.49, 0.9], [0.62, 0.9], [0.75, 0.86]], lp = [[0.23, 0.53], [0.24, 0.78], [0.45, 0.81], [0.66, 0.81], [0.87, 0.78]];
function up(e3) {
  let t2 = R.root, n2 = R.realm ?? 0, r2 = t2 ? j(t2, e3) : 0, i2 = Fi(ur(e3)), a2 = R.linhThach ?? 0, o2 = 0, s2 = 0, c2 = 0;
  for (; t2 && o2 < 10 && dn({ ...t2, pure: { ...t2.pure, [e3]: r2 + o2 } }, e3, n2, i2, a2); ) {
    let e4 = Xn(r2 + o2);
    i2 -= e4.phach, a2 -= e4.linhThach, s2 += e4.phach, c2 += e4.linhThach, o2++;
  }
  return { from: r2, to: r2 + o2, n: o2, phach: s2, linh: c2 };
}
function dp(e3) {
  let t2 = R.root, n2 = R.realm ?? 0, r2 = t2 ? E(t2) : `kim`, i2 = e3.picked ?? r2, a2 = i2 === r2, o2 = t2 ? j(t2, r2) : 0, s2 = t2 ? a2 ? t2 : { elements: [i2], pure: { [i2]: o2 } } : null, c2 = Kn(n2), l2 = Xn(o2), u2 = Fi(ur(r2)), d2 = R.linhThach ?? 0, f2 = Hn(t2), p2 = _n[f2], m2 = R.tower?.solo ?? 0, h2 = t2 ? Vn(t2, n2, m2) : `max`, g2 = Fi(Fn), _2 = Fi(hn), v2 = p2 ? h2 === `realm` ? F(`ui.root.lock.realm`, { realm: z.realm(10) }) : h2 === `pure` ? F(`ui.root.lock.pure`, { p: 100 }) : h2 === `tower` ? F(`ui.root.awakeTower`, { have: m2, n: p2.tower }) : Zl(Ma([z.item(Fn), g2, p2.dich], [z.item(hn), _2, p2.hon], [z.item(ur(r2)), u2, p2.phach], [F(`ui.money.linhThach`), d2, p2.linhThach]))?.() : void 0, y2 = t2 ? D(t2) ?? t2.song?.el : void 0, b2 = An.filter((e4) => e4 !== r2 && e4 !== y2).map((e4) => ({ e: e4, n: Fi(ur(e4)) })).filter((e4) => e4.n >= 3), x2 = D(t2 ?? void 0), S2 = t2?.song, C2 = t2 && x2 ? j(t2, x2) : 0, w2 = Xn(C2), T2 = { realm: n2, layer: R.layer ?? 1, tuVi: 0, root: t2 ?? fp(r2), tuLuyen: R.tuLuyen, tower: R.tower, quests: R.quests ?? { active: {}, done: [] } }, O2 = tr(T2), k2 = t2 ? Zn(T2) : `level`, ee2 = mr.map((e4) => !!R.quests?.done.includes(e4)), A2 = x2 ?? S2?.el, M2 = A2 ? Fi(ur(A2)) : 0;
  return { root: t2, realm: n2, own: r2, el: i2, has: a2, pure: o2, pv: s2, repick: t2?.repick, cap: c2, c: l2, phach: u2, linh: d2, can: !!t2 && dn(t2, r2, n2, u2, d2), tier: s2 ? cr(s2) : 0, bonus: s2 ? se(s2) : 0, bonusMax: se({ elements: [i2], pure: { [i2]: 100 } }), mark: s2 ? ((e4) => ({ ...e4, chance: e4.chance * (a2 ? Wn(t2 ?? void 0) : 1) }))(N(s2)) : null, markMax: s2 ? N({ ...s2, pure: { ...s2.pure, [i2]: 100 } }).chance * (a2 ? Wn(t2 ?? void 0) : 1) : 0, dich: g2, hon: _2, mb: t2 ? Dn(t2, n2) : `noVariant`, vd: nr(r2), sectEl: R.sect ? ue[R.sect].element : `kim`, awake: f2, step: p2, tower: m2, ab: h2, awakeWhy: v2, awakeHave: p2 ? [g2 >= p2.dich, _2 >= p2.hon, u2 >= p2.phach, d2 >= p2.linhThach].every(Boolean) : false, swaps: b2, lock: Ca(`rootRefine`), sub: x2, song: S2, subPure: C2, subCap: or(n2), subC: w2, subPhach: M2, subCan: !!t2 && !!x2 && dn(t2, x2, n2, M2, d2), subMark: t2 ? hr(t2) : null, gates: O2, ob: k2, chain: ee2, songEl: A2, level: fn(R), payPct: S2 ? Ln(S2) : 0, payAll: S2 ? mn(S2, Fi, d2) : [], canPick: !!t2 && !x2 && zn(T2, r2 === `kim` ? `moc` : `kim`) === null };
}
var fp = (e3) => ({ elements: [e3] });
function pp(e3, t2, n2, r2) {
  let i2 = L.narrow && !L.short, a2 = (e4) => Z(t2, e4);
  e3.add(new W(t2, { dir: `row`, justify: `start`, pad: [a2(i2 ? 4 : 6), 0, 0, 0] })).add(new U(t2, { dir: `row`, align: `center`, pad: [a2(i2 ? 4 : 5), a2(i2 ? 10 : 14)], ...i2 ? { w: n2 } : {} }, `tl-c-src-head-${i2 ? `m` : `d`}`, { r: a2(i2 ? 9 : 16), fill: [[0, `#ffe9a8`], [1, `#fcd774`]] })).add(new q(t2, { shrink: 1 }, { px: Q(t2, i2 ? 12.7 : 21), weight: 800, color: G.title }, 1.2, 0, r2));
}
var mp = `#84bbfc`, hp = `#3f6fb5`, gp = class extends fo {
  constructor(e3, t2, n2, r2 = false) {
    super(e3, { h: 8 }, (e4, i2, a2, o2) => {
      let s2 = Math.min($a.sm * i2, o2 / 2);
      e4.save(), e4.beginPath(), e4.roundRect(0, 0, a2, o2, s2), e4.clip(), e4.fillStyle = H.sky200, e4.fillRect(0, 0, a2, o2);
      let c2 = e4.createLinearGradient(0, 0, 0, o2);
      if (c2.addColorStop(0, `#fff4a8`), c2.addColorStop(0.55, `#f0c030`), c2.addColorStop(1, `#b8880a`), e4.fillStyle = c2, e4.fillRect(0, 0, a2 * Math.max(0, Math.min(1, t2)), o2), !r2) {
        e4.fillStyle = `rgba(20, 30, 60, 0.28)`;
        for (let t3 = 1; t3 < 10; t3++) e4.fillRect(a2 * t3 / 10 - i2, 0, i2, o2);
      }
      e4.fillStyle = `rgba(255, 255, 255, 0.85)`;
      for (let t3 of n2) e4.fillRect(t3 * a2 - i2, 0, 2 * i2, o2);
      e4.shadowColor = `rgba(20, 30, 60, 0.22)`, e4.shadowBlur = 3 * i2, e4.shadowOffsetY = i2, e4.beginPath(), e4.rect(-20 * i2, -20 * i2, a2 + 40 * i2, o2 + 40 * i2), e4.roundRect(0, 0, a2, o2, s2), e4.fillStyle = `#000`, e4.fill(`evenodd`), e4.restore();
    }, 2), this.update(`${t2}|${n2.join()}|${r2}`);
  }
};
function _p(e3) {
  if (!t(() => R.root)) return;
  let r2 = { picked: null, sub: t(() => Ji.rootSub) ?? `refine` };
  t(() => {
    Ji.rootSub = null;
  });
  let i2 = L.dev === `phone`, a2 = () => !L.short && (X() || !L.mid), o2 = (e4, t2, n2) => Q(e4, X() ? n2 : t2), s2 = (e4, t2, n2) => Z(e4, X() ? n2 : t2), c2 = t(() => dp(r2)), l2 = () => c2.repick === void 0, u2 = (e4, t2) => L.narrow ? t2 : a2() ? e4 : e4 * 0.8, d2 = (e4, t2, n2) => Q(e4, u2(t2, n2)), f2 = (e4, t2, n2) => Z(e4, u2(t2, n2)), p2 = e3.pending(), m2 = e3.pending(), h2 = e3.pending(), g2 = e3.pending(), _2 = () => p2.on || m2.on || h2.on || g2.on, v2 = 0, y2 = [], b2 = null, x2 = ``, S2 = null, C2 = null, w2 = null, T2 = null, O2 = null, k2 = null, A2 = null, M2 = null, P2 = null, te2 = ``, re2 = 0, ie2 = 0, ae2 = { el: ``, p: -1 }, oe2 = ``, ce2 = [], le2 = (e4) => c2.root?.variant && ne[c2.root.variant].base === e4 ? z.variant(c2.root.variant) : z.element(e4), ue2 = (e4) => hc(c2.root, e4), de2 = () => {
    c2 = t(() => dp(r2)), Bt2();
  }, fe2 = () => c2.root?.variant && ne[c2.root.variant].base === c2.own ? c2.root.variant : c2.own, pe2 = (e4, t2) => {
    c2.sub && e4 === c2.sub ? r2.sub = `song` : r2.picked = e4, de2(), i2 || Oe2.pop(t2);
  }, me2 = (e4) => N(e4).chance * Wn(e4), he2 = Vs({ mods: () => ({}), main: () => {
    let e4 = R.root, t2 = e4 ? E(e4) : void 0;
    return { el: t2, pure: e4 && t2 ? j(e4, t2) : 0, bonus: e4 ? se(e4) : 0, mark: e4 ? me2(e4) : 0, mk: e4 ? z.mark(N(e4)) : `` };
  }, headOf: (e4, t2) => e4.el !== t2.el || t2.pure <= e4.pure ? `` : [F(`ui.tlfb.head.purity`, { n: `${t2.pure - e4.pure}%` }), `${F(`ui.root.skillBonus`)} ${bs(t2.bonus - e4.bonus)}`, ...t2.mark > e4.mark ? [`${F(`ui.root.markTag`, { label: t2.mk })} ${bs(t2.mark - e4.mark)}`] : []].join(` · `) }), ge2 = (e4, t2 = e4 ?? 1) => {
    if (_2()) return;
    let n2 = c2.pure, r3 = c2.own;
    p2.run(() => {
      he2.arm(), B(`rootRefine`, e4 ? { el: r3, n: e4 } : { el: r3 });
    }, { key: t2, until: () => (R.root ? j(R.root, r3) : 0) > n2, then: (e5) => {
      he2.then(e5), e5 && ks(`linhCanAction`);
    } });
  }, _e2 = (e4, t2 = {}) => new pc(e4, { icon: ze[ur(c2.own)]?.icon ?? `linh-can`, what: fc(`linhCan`), cap: F(`ui.root.skillBonus`), total: bs(c2.bonus), sys: `linhCan` }, t2), ve2 = (t2, n2, r3, i3) => {
    if (_2()) return;
    let a3 = Math.floor(Fi(ur(t2)) / 3);
    if (!a3) return;
    let o3 = jo(e3.w.scene, go(i3), { title: F(`ui.root.swapTitle`, { n: 3 }), item: ur(n2), qty: a3, max: a3, confirmLabel: F(`ui.root.swapGo`), body: (e4, r4, i4, a4) => {
      e4.add(Wo(r4, a4, F(`ui.root.swapUse`, { n: i4 * 3, from: { $: `item`, id: ur(t2) }, m: i4, to: { $: `item`, id: ur(n2) } }), G.body));
    }, onconfirm: (e4) => {
      ho(o3);
      let i4 = Fi(ur(t2)), a4 = Fi(ur(n2));
      g2.run(() => B(`phachSwap`, { from: t2, n: e4, ...r3 ? { to: n2 } : {} }), { key: `${t2}:${n2}`, until: () => Fi(ur(t2)) < i4 && Fi(ur(n2)) > a4 });
    } });
  }, ye2 = (t2, n2) => {
    if (_2()) return;
    let r3 = c2.el, i3 = c2.pv ?? c2.root, a3 = c2.awake, o3 = c2.vd, s3 = t2 === `song` ? ea({ elements: [c2.own, c2.songEl ?? c2.own], variant: c2.root?.variant }) : ``, l3 = jo(e3.w.scene, go(n2), { icon: `linh-can`, title: t2 === `repick` ? F(`ui.root.repickConfirm`, { name: ea(i3) }) : t2 === `awake` ? F(`ui.root.awakeConfirm`, { n: c2.awake + 1 }) : t2 === `song` ? F(`ui.root.songOpenConfirm`, { name: s3 }) : F(`ui.root.mutateConfirm`, { el: le2(c2.own), v: z.variant(c2.vd ?? `loi`) }), confirmLabel: t2 === `repick` ? F(`ui.root.repickOk`) : t2 === `awake` ? F(`ui.root.awakeBtn`, { n: c2.awake + 1 }) : F(t2 === `song` ? `ui.root.songOpenBtn` : `ui.root.mutateBtn`), onconfirm: () => {
      _2() || (ho(l3), t2 === `song` ? m2.run(() => B(`rootSongOpen`, {}), { key: `open`, until: () => !!(R.root && D(R.root)) }) : t2 === `repick` ? h2.run(() => B(`rootRepick`, { el: r3 }), { key: `repick:${r3}`, until: () => !!R.root && R.root.repick === void 0 && E(R.root) === r3 }) : t2 === `awake` ? h2.run(() => B(`rootAwaken`, {}), { key: `awake:${a3 + 1}`, until: () => Hn(R.root) > a3 }) : h2.run(() => B(`rootMutate`, {}), { key: `mutate:${o3}`, until: () => !!o3 && R.root?.variant === o3 }));
    } });
  }, be2 = (e4) => (R.realm ?? 0) < e4 ? F(`ui.root.step.open`, { realm: z.realm(e4) }) : void 0, xe2 = () => $i(R) < 63 ? F(`ui.skill.locked`, { level: ta(63) }) : void 0, Se2 = (e4) => e4 === `awake` ? be2(10) : e4 === `mutate` ? be2(Nn.realm) : e4 === `song` ? xe2() : void 0;
  Se2(r2.sub) && (r2.sub = `refine`);
  let Ce2 = () => [[`refine`, F(`ui.root.sub.refine`), { icon: `linh-can` }], [`react`, F(`ui.root.sub.react`), { icon: `yin-yang` }], [`awake`, F(`ui.root.sub.awake`), { icon: `nguyen-than`, badge: !!c2.step && !c2.ab && c2.awakeHave, lock: Se2(`awake`) }], [`mutate`, F(`ui.root.sub.mutate`), { icon: `thai-so-linh-dich`, lock: Se2(`mutate`) }]].filter(([, , e4]) => !e4?.lock), we2 = (e4) => {
    Se2(e4) || (r2.sub = e4, de2());
  };
  e3.host.lay.gap = 8;
  let Te2 = !L.narrow || X() ? e3.host.add(new W(e3.r, { dir: `row`, align: `center`, pad: X() ? [0, 0, Z(e3.r, 6), 0] : 0 })) : null, Ee2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch` })) : null, De2 = (e4, t2) => {
    let n2 = Ce2();
    return L.short ? e4.add(new To(t2, { grow: 1 }, { items: n2, value: r2.sub, variant: `ribbon`, fill: true, scroll: true }, we2)) : e4.add(Nl(t2, n2, r2.sub, we2));
  }, Oe2 = e3.host.add(new gc(e3.w, {}, { get sideW() {
    return L.mid ? void 0 : 410;
  }, get stableStage() {
    return !(X() && a2());
  }, get stageMin() {
    return X() && a2() ? Z(e3.r, 208) : void 0;
  }, noSep: true, acts: (e4, t2) => {
    if (L.narrow || !c2.root) return false;
    let n2 = vt2();
    return n2 ? (n2(e4, t2), true) : r2.sub !== `refine` || c2.lock || c2.repick !== void 0 || c2.pure >= c2.cap ? false : (Nt2(e4, t2), true);
  }, stage(t2, n2, i3, u3) {
    v2 = n2, y2 = [], T2 = t2, x2 = ``, Lt2 = [i3, u3];
    let p3 = e3.r;
    if (!c2.root) return;
    i3 - n2 <= 4 && !Ks(n2, u3) && t2.add(new tl(p3, il(`linhCan`, fe2()))).at(n2 / 2, n2 / 2, n2);
    let m3 = 0, h3 = new uc(() => b2?.update(`${x2}|${++m3}`), () => !!b2?.c.active);
    b2 = t2.add(new fo(p3, { abs: { x: 0, y: 0 }, w: 1, h: 1 }, (e4, t3, n3, r3) => {
      let i4 = Ei(`art/linh-dai-${x2}`) ? h3.get(Ti(`art/linh-dai-${x2}`)) : null;
      i4 && cc(e4, i4, 0, 0, n3, r3);
    })), L.touch && (b2.maxRasterK = 2), S2 = t2.add(new W(p3, { abs: { x: 0, y: 0 }, dir: `col`, align: `center` })), C2 = S2.add(new q(p3, {}, { px: p3.fs(L.narrow ? `lg` : `xl`), weight: 800, color: G.title }, 1.45)), w2 = S2.add(new q(p3, {}, { px: p3.fs(`sm`), weight: 700, color: H.gold800 }, 1.45));
    let g3 = l2();
    ce2 = [], An.forEach((e4, r3) => {
      let o3 = a2() && !X() && i3 - n2 <= 4 && u3 - n2 > 4, s3 = g3 && e4 === c2.own, l3 = Oc(r3), m4 = t2.add(new Sc(p3, {}, s3 ? f2(p3, 118, 63) : n2 * (o3 ? 0.165 : 0.14), { name: le2(e4), tone: Us[e4], glyph: `icon/tinh-phach-${e4}` }, (t3) => pe2(e4, t3)));
      if (s3 && m4.rkStyle(d2(p3, 21, 12.3), [1, f2(p3, 10, 6)]), g3 && e4 !== c2.own && e4 !== c2.sub) {
        m4.shown = false;
        let e5 = t2.add(new W(p3, { abs: { x: 0, y: 0 }, w: 1, h: 1 }));
        e5.shown = false, ce2.push(e5);
      }
      m4.at(l3.x / 100 * n2, l3.y / 100 * n2), y2.push(m4);
    });
    let _3 = t2.add(new W(p3, { abs: { x: (n2 - i3) / 2 + n2 * 0.03, b: n2 * 0.03 - Math.max(0, (u3 - n2) / 2) }, dir: `col`, align: `center`, gap: 2 }));
    _3.shown = !xe2();
    let E2 = _3.add(new W(p3, {})), D2 = a2() ? s2(p3, 40, 30) : 0;
    if (O2 = E2.add(new J(p3, D2 ? { w: D2, h: D2 } : {}, { size: L.ctl, variant: r2.sub === `song` ? `primary` : `soft`, round: true, icon: `song-can`, iconSize: D2 ? Math.round(D2 * 0.62) : L.narrow ? 20 : 24, disabled: !!xe2(), reason: xe2() }, () => {
      xe2() || (r2.sub = `song`, de2());
    })), k2 = E2.add(new ro(p3, { abs: { r: -2, y: -2 } })), A2 = _3.add(new q(p3, {}, { px: D2 ? o2(p3, 16, 11) : p3.fs(`xs`), weight: D2 ? 800 : 700, color: G.title }, 1.3, 0, F(`ui.root.sub.song`))), M2 = P2 = null, te2 = ``, a2() && Ks(n2, u3) || a2() && i3 - n2 > 4) {
      let e4 = (i3 - n2) / 2, r3 = (u3 - n2) / 2;
      if (X()) {
        let n3 = Z(p3, 25);
        t2.add(new Lo(p3, { abs: { x: Math.round(i3 - e4 - n3 - Z(p3, 10)), y: Math.round(Z(p3, 8) - r3) } }, () => Ie2()[0], () => Ie2()[1], n3));
      } else M2 = t2.add(new W(p3, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: Z(p3, 12) })), P2 = t2.add(new W(p3, { abs: { x: 0, y: 0 }, dir: `col`, align: `start`, gap: Z(p3, 2) }));
    }
    kt2();
  }, detail(e4, t2) {
    L.narrow && !X() && (i2 || r2.sub !== `song`) && ke2(e4, t2), r2.sub === `refine` ? Ve2(e4, t2) : r2.sub === `react` ? ot2(e4, t2) : r2.sub === `awake` ? st2(e4, t2) : r2.sub === `mutate` ? ct2(e4, t2) : pt2(e4, t2);
  }, brief(e4, t2) {
    if (i2) {
      e4.lay.gap = 4, this.detail(e4, t2);
      return;
    }
    if (!c2.root) return;
    ke2(e4, t2);
    let n2 = r2.sub === `refine` && l2() && c2.has;
    n2 ? Ge2(e4, t2) : r2.sub === `refine` ? (Ae2(e4, t2, false), Ne2(e4, t2, true), Ye2(e4, t2)) : r2.sub === `react` ? ot2(e4, t2) : r2.sub === `awake` ? st2(e4, t2) : r2.sub === `mutate` ? ct2(e4, t2) : pt2(e4, t2), n2 || yl(e4, t2, (e5) => Oe2.pop(e5));
  } }));
  function ke2(e4, t2) {
    De2(e4.add(new W(t2, { dir: `row`, align: `center`, pad: [0, 0, Z(t2, 4), 0] })), t2);
  }
  function Ae2(e4, t2, n2 = true) {
    wl(e4, t2, { lead: new mc(t2, {}, `icon/tinh-phach-${c2.el}`, L.narrow ? 36 : 64, { glow: to(ue2(c2.el), 0.6), blur: 6 }), kicker: L.narrow && c2.has ? `` : c2.has ? F(`ui.root.mineLabel`) : F(`ui.root.preview`), name: le2(c2.el), sub: n2 ? z.rootBuild(c2.el) : void 0 });
  }
  function je2(e4, t2, n2, r3, i3 = false) {
    if (a2() && !L.narrow) {
      let i4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 14), pad: [Z(t2, 4), 0] }));
      i4.add(new K(t2, Z(t2, 33), n2.icon ?? `sparkles`)), i4.add(new q(t2, { grow: 1, shrink: 1 }, { px: o2(t2, 18.5, 13), weight: 800, color: G.title }, 1.2, 0, n2.label)), r3 && i4.add(r3), i4.add(new q(t2, { shrink: 0 }, { px: o2(t2, 20.5, 13), weight: 900, color: n2.next ? G.title : n2.tone === `success` ? G.up : G.title }, 1.2, 0, n2.value)), n2.next && i4.add(new q(t2, { shrink: 0 }, { px: o2(t2, 20.5, 13), weight: 900, color: G.up }, 1.2, 0, `→ ${n2.next}`)), n2.note && e4.add(Y(t2, n2.note, { fs: `xs`, c: G.sub, wrap: true }));
      return;
    }
    if (!L.narrow) {
      let i4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 8, pad: [4, 0] }));
      i4.add(new K(t2, 28, n2.icon ?? `sparkles`)), i4.add(Y(t2, n2.label, { fs: `lg`, w: 700, wrap: true, lay: { grow: 1, shrink: 1 } })), r3 && i4.add(r3), i4.add(Ps(t2, n2.value, n2.next, { fs: `xl`, w: 900, c: n2.next ? G.sub : n2.tone === `success` ? G.up : G.title }, { shrink: 0 })), n2.note && e4.add(Y(t2, n2.note, { fs: `xs`, c: G.sub, wrap: true }));
      return;
    }
    if (a2() && i3) {
      let r4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 8), pad: [Z(t2, 2), 0] }));
      r4.add(new K(t2, Z(t2, 20), n2.icon ?? `sparkles`)), r4.add(new q(t2, { grow: 1, shrink: 1 }, { px: Q(t2, 12.3), weight: 800, color: G.title }, 1.2, 0, n2.label)), r4.add(new q(t2, { shrink: 0 }, { px: Q(t2, 12.6), weight: 900, color: G.title }, 1.2, 0, n2.value)), n2.next && r4.add(new q(t2, { shrink: 0 }, { px: Q(t2, 12.6), weight: 900, color: G.up }, 1.2, 0, `→ ${n2.next}`));
      return;
    }
    if (a2()) {
      let i4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 10), pad: [Z(t2, 3), 0] }));
      i4.add(new K(t2, Z(t2, 22), n2.icon ?? `sparkles`));
      let a3 = i4.add(new W(t2, { dir: `col`, align: `start`, gap: 0, grow: 1, shrink: 1 })), s4 = a3.add(new W(t2, { dir: `row`, align: `center`, gap: 6 }));
      s4.add(new q(t2, { shrink: 1 }, { px: o2(t2, 22.5, 13), weight: 800, color: G.title }, 1.25, 0, n2.label)), r3 && s4.add(r3);
      let c4 = a3.add(new W(t2, { dir: `row`, align: `center`, gap: 6 }));
      c4.add(new q(t2, {}, { px: o2(t2, 22.5, 13), weight: 900, color: n2.next ? G.title : n2.tone === `success` ? G.up : G.title }, 1.25, 0, n2.value)), n2.next && c4.add(new q(t2, {}, { px: o2(t2, 22.5, 13), weight: 900, color: G.up }, 1.25, 0, `→ ${n2.next}`)), n2.note && e4.add(Y(t2, n2.note, { fs: `xs`, c: G.sub, wrap: true }));
      return;
    }
    let s3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 2, pad: [L.narrow ? 3 : 5, 0] })), c3 = s3.add(new W(t2, { dir: `row`, align: `center`, gap: 7 }));
    c3.add(new K(t2, L.narrow ? 24 : 28, n2.icon ?? `sparkles`)), c3.add(Y(t2, n2.label, { fs: `lg`, w: 700, wrap: true, lay: { grow: 1, shrink: 1 } })), r3 && c3.add(r3), s3.add(Ps(t2, n2.value, n2.next, { fs: L.short ? `x2` : `lg`, w: 900, c: n2.next ? G.sub : n2.tone === `success` ? G.up : G.title })), n2.note && s3.add(Y(t2, n2.note, { fs: `xs`, c: G.sub, wrap: true }));
  }
  function Me2(e4, t2, n2, r3, i3) {
    let s3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: L.narrow ? 5 : 6, pad: [L.narrow ? 3 : 6, 0] })), c3 = s3.add(new W(t2, { dir: `row`, align: `end`, justify: `between`, gap: 6 }));
    if (a2()) {
      c3.add(new q(t2, {}, { px: o2(t2, 22.5, 12.3), weight: 800, color: G.title }, 1.2, 0, F(`ui.root.pure`)));
      let e5 = c3.add(new W(t2, { dir: `row`, align: `center`, gap: 6 }));
      e5.add(new q(t2, {}, { px: o2(t2, 25, 14.4), weight: 900, color: G.title }, 1.2, 0, `${n2}%`)), i3 !== void 0 && e5.add(new q(t2, {}, { px: o2(t2, 25, 14.4), weight: 900, color: G.up }, 1.2, 0, `→ ${i3}%`)), c3.add(new q(t2, { shrink: 1 }, { px: o2(t2, 19.5, 10.8), weight: 600, color: G.body }, 1.2, 0, F(`ui.root.cap`, { cap: r3 })));
    } else c3.add(Y(t2, F(`ui.root.pure`), { fs: `lg`, w: 700 })), c3.add(Ps(t2, `${n2}%`, i3 === void 0 ? void 0 : `${i3}%`, { fs: L.short ? `x2` : `lg`, w: 900 })), c3.add(Y(t2, F(`ui.root.cap`, { cap: r3 }), { fs: `sm`, c: G.body, wrap: true, lay: { shrink: 1 } }));
    s3.add(new gp(t2, n2 / 100, On.map((e5) => e5 / 100))), a2() || e4.add(new U(t2, { h: 1 }, `root-sep`, { r: 0, fill: H.sky300 }));
  }
  function Ne2(e4, t2, n2 = false) {
    let r3 = n2 && c2.has && c2.root && c2.pure < c2.cap ? { ...c2.root, pure: { ...c2.root.pure, [c2.own]: c2.pure + 1 } } : void 0;
    c2.has && Me2(e4, t2, c2.pure, c2.cap, r3 ? c2.pure + 1 : void 0);
    let i3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 }));
    if (je2(i3, t2, { icon: rs.dmgPct, label: F(`ui.root.skillBonus`), value: bs(c2.bonus), next: r3 ? bs(se(r3)) : void 0, tone: `success`, note: r3 ? void 0 : F(`ui.root.skillMax`, { v: xs(c2.bonusMax) }) }), c2.mark) {
      let e5 = n2 && !a2() ? new Co(t2, {}, F(`ui.root.markTag`, { label: z.mark(c2.mark) }), [[`sparkles`, F(`ui.root.markRule`, { pct: Ss(c2.mark.chance), rule: ja(c2.mark.effect, c2.mark.durationMs, z.mark(c2.mark)) })], F(`ui.root.markScale`, { base: Cs(ee(c2.el, c2.has ? c2.root?.variant : void 0).chance) })]) : void 0;
      je2(i3, t2, { icon: `sparkles`, label: F(`ui.root.markTag`, { label: z.mark(c2.mark) }), value: Ss(c2.mark.chance), next: r3 ? Ss(N(r3).chance * Wn(r3)) : void 0, tone: `success`, note: r3 ? void 0 : F(`ui.root.skillMax`, { v: Ss(c2.markMax) }) }, e5);
    }
  }
  let Pe2 = (e4, t2, n2, i3, a3 = []) => {
    let o3 = r2.sub === `react` ? c2.pv : c2.root;
    wl(e4, t2, { lead: Fe2(t2, r2.sub === `react` ? c2.el : c2.own, L.narrow ? 52 : 64), kicker: o3 ? ea(o3) : F(`ui.root.open`), name: n2, sub: o3 ? F(`ui.root.markTag`, { label: z.mark(N(o3)) }) : void 0, tail: new Co(t2, {}, n2, [[`linh-can`, i3], ...a3]) });
  }, Fe2 = (e4, t2, n2) => new mc(e4, {}, `icon/tinh-phach-${t2}`, n2), Ie2 = () => {
    if (r2.sub === `react`) return [F(`ui.root.reactTitle`), [[`linh-can`, F(`ui.root.reactNote`, { a: z.mark(n[c2.sectEl]), b: z.mark(n[c2.el]), s: I(Gn(c2.has ? c2.root ?? void 0 : void 0) / 1e3) })], F(`ui.root.reactNum`, { pct: Cs(Pn(c2.sectEl, c2.el).power * Sn(c2.has ? c2.root ?? void 0 : void 0) * Qn(c2.has ? c2.root ?? void 0 : void 0, false)) }), z.reactionDesc(qn(c2.sectEl, c2.el))]];
    if (r2.sub === `awake`) return [F(`ui.root.awakeTitle`), [[`linh-can`, F(`ui.root.awakeNote`)]]];
    if (r2.sub === `mutate`) return [F(`ui.root.mutateTitle`), [[`linh-can`, F(`ui.root.mutateNote`, { p: Nn.pure, realm: z.realm(Nn.realm), n: Nn.dich })], ...Object.keys(ne).map((e5) => `${z.variant(e5)}${Mi()}${ja(n[e5].effect, n[e5].durationMs, z.mark(n[e5]))}`)]];
    if (r2.sub === `song`) return [F(`ui.root.songTitle`), [[`linh-can`, F(`ui.root.songNote`, { gap: 12, realm: z.realm(nt(63).realm) })]]];
    let e4 = c2.mark ? [[`sparkles`, F(`ui.root.markRule`, { pct: Ss(c2.mark.chance), rule: ja(c2.mark.effect, c2.mark.durationMs, z.mark(c2.mark)) })], F(`ui.root.markScale`, { base: Cs(ee(c2.el, c2.has ? c2.root?.variant : void 0).chance) })] : [];
    return [F(`ui.root.talents`, { name: F(`ui.rootTalent.${c2.el}`) }), [[`linh-can`, z.rootBuild(c2.el)], ...e4, ...On.map((e5, t2) => `${F(`ui.root.tierAt`, { p: e5 })} ${Fa(c2.el, t2, c2.root?.variant)}${c2.tier > t2 ? ` ✓` : ``}`)]];
  }, Le2 = (e4, t2, n2 = false) => {
    L.narrow || (n2 ? e4.add(new W(t2, { h: 0 })).add(new Lo(t2, { abs: { r: 0, y: 0 } }, () => Ie2()[0], () => Ie2()[1], Z(t2, 37))) : e4.add(new W(t2, { dir: `row`, justify: `end` })).add(new Lo(t2, {}, () => Ie2()[0], () => Ie2()[1], Z(t2, 37))));
  }, Re2 = (e4, t2) => {
    let n2 = (e5) => {
      for (let t3 = e5.kids.length - 1; t3 >= 0; t3--) {
        let r4 = e5.kids[t3];
        if (r4 instanceof J) return r4;
        let i3 = n2(r4);
        if (i3) return i3;
      }
      return null;
    }, r3 = n2(e4);
    return r3?.press(() => t2(r3)), e4;
  }, Be2 = (t2) => hl(e3.w.scene, t2, { item: ur(c2.own), have: c2.phach, need: c2.c.phach, extra: (n2, r3, i3) => {
    let a3 = X() ? { ic: 40, tf: 14.8, sf: 11, rg: 12 } : { ic: 50, tf: 21.6, sf: 15, rg: 16 }, o3 = i3 / Z(r3, 1), s3 = (e4, t3, i4, s4) => Pl(r3, n2, { icon: e4, title: t3, sub: i4, go: s4, ic: a3.ic, tf: a3.tf, sf: a3.sf, gap: a3.rg, w: o3 });
    if (c2.swaps.length) {
      pp(n2, r3, i3, F(`ui.root.swapTitle`, { n: 3 }));
      for (let e4 of c2.swaps) s3(ze[ur(e4.e)]?.icon ?? `cycle`, `${z.element(e4.e)} ×${e4.n}`, F(`ui.root.swapSub`, { n: Math.floor(e4.n / 3), el: le2(c2.own) }), () => ve2(e4.e, c2.own, false, t2));
    }
    c2.has && c2.repick === void 0 && (pp(n2, r3, i3, F(`ui.item.rootSwapTitle`)), s3(ze.tayCanDan?.icon ?? `question-mark`, z.item(Mn), F(`ui.tl.pillHave`, { item: z.item(Mn), n: Fi(Mn) }), () => Kc(e3.w.scene, go(t2), Mn, (n3) => Gc(e3.w.scene, go(t2), n3, void 0))));
  } });
  function Ve2(e4, t2) {
    if (!c2.root) return;
    if (l2() && c2.has) {
      Ge2(e4, t2);
      return;
    }
    let n2 = a2() && c2.repick === void 0 && c2.has;
    if (n2 ? (Le2(e4, t2), Ne2(e4, t2, true), Ye2(e4, t2)) : Ae2(e4, t2, false), !n2) {
      if (c2.repick !== void 0) {
        let n3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 }));
        n3.add(Y(t2, F(`ui.root.repickTitle`), { w: `b`, c: G.warn })), n3.add(Y(t2, F(`ui.root.repickNote`), { fs: `xs`, c: G.body, wrap: true })), n3.add(Y(t2, c2.repick > 0 ? F(`ui.root.repickKeep`, { p: c2.pure, n: c2.repick, el: le2(c2.el) }) : F(`ui.root.repickKeep0`, { p: c2.pure }), { fs: `xs`, c: G.warn, wrap: true }));
        let r3 = n3.add(new J(t2, {}, { size: L.ctl, variant: `gold`, icon: `linh-can`, busy: h2.at(`repick:${c2.el}`), disabled: _2(), reason: _2() ? F(`ui.kit.loadLate`) : void 0, text: c2.has ? F(`ui.root.repickKeepBtn`, { name: ea(c2.root) }) : F(`ui.root.repickBtn`, { name: ea(c2.pv ?? c2.root) }) }, () => ye2(`repick`, r3)));
      } else c2.has || (e4.add(Y(t2, F(`ui.root.mine`, { name: ea(c2.root) }), { fs: `xs`, c: G.sub, wrap: true })), He2(e4, t2));
      Ne2(e4, t2, true), Ye2(e4, t2);
      {
        let n3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 8 }));
        n3.add(Fe2(t2, c2.el, L.narrow ? 18 : 24)), n3.add(Y(t2, z.rootBuild(c2.el), { fs: L.narrow ? `xs` : `md`, c: G.body, wrap: true, lay: { grow: 1, shrink: 1 } }));
      }
      Ue2(e4, t2);
    }
    if (c2.has && c2.swaps.length && !n2) {
      let n3 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.root.swapTitle`, { n: 3 }), icon: `cycle`, tone: ue2(c2.own) }));
      for (let e5 of c2.swaps) {
        let r3 = n3.rows.add(new Bo(t2, {}, { lead: Fe2(t2, e5.e, 32), title: `${z.element(e5.e)} ×${e5.n}`, sub: F(`ui.root.swapSub`, { n: Math.floor(e5.n / 3), el: le2(c2.own) }) })).trail.add(new J(t2, {}, { size: L.row, variant: `line`, icon: `cycle`, busy: g2.at(`${e5.e}:${c2.own}`), disabled: _2() || !!c2.lock, reason: _2() ? F(`ui.kit.loadLate`) : c2.lock, text: F(`ui.root.swapBtn`) }, () => ve2(e5.e, c2.own, false, r3)));
      }
    }
    c2.has && !n2 && kl(e4, t2, ur(c2.own)), c2.has && c2.repick === void 0 && !n2 && He2(e4, t2);
  }
  function He2(t2, n2) {
    let r3 = t2.add(new wo(n2, {}, { bare: true, label: F(`ui.item.rootSwapTitle`), icon: `cycle`, tone: ue2(c2.own) })).rows.add(new Bo(n2, {}, { icon: ze[Mn]?.icon, title: c2.has ? z.item(Mn) : F(`ui.item.rootSwapGo`, { el: le2(c2.el) }), sub: F(`ui.tl.pillHave`, { item: z.item(Mn), n: Fi(Mn) }), wrap: true, chevron: true }, () => Kc(e3.w.scene, go(r3), Mn, (t3) => Gc(e3.w.scene, go(r3), t3, c2.has ? void 0 : c2.el))));
  }
  function Ue2(e4, t2) {
    let n2 = ue2(c2.el), r3 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.root.talents`, { name: F(`ui.rootTalent.${c2.el}`) }), icon: `sparkles`, tone: n2 }));
    On.forEach((e5, i3) => {
      let a3 = new q(t2, { minW: 40, shrink: 0 }, { px: t2.fs(`md`), weight: 700, color: Ja(n2, 60, H.navy900), align: `center` }, 1, 0, F(`ui.root.tierAt`, { p: e5 }));
      r3.rows.add(new Bo(t2, {}, { lead: a3, title: Fa(c2.el, i3, c2.root?.variant), wrap: true, highlight: c2.has && c2.tier > i3, muted: c2.tier <= i3 })).trail.add(new K(t2, oo(14), c2.tier > i3 ? `check-mark` : `padlock`));
    });
  }
  function Ge2(e4, t2) {
    let n2 = L.narrow, r3 = (e5, n3) => d2(t2, e5, n3), i3 = (e5, n3) => f2(t2, e5, n3), a3 = c2.root && c2.pure < c2.cap ? { ...c2.root, pure: { ...c2.root.pure, [c2.own]: c2.pure + 1 } } : void 0, o3 = c2.root ? 4 : 8, s3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 0 }));
    X() || s3.add(_e2(t2, { pad: [0, 0, i3(10, 4), 0] })), s3.add(he2.strip(t2, { pad: [0, 0, i3(10, 6), 0] }));
    let l3 = s3.add(new W(t2, { dir: `row`, align: `center` }));
    l3.add(new W(t2, { grow: 1, shrink: 1 })).add(new q(t2, {}, { px: r3(27, 13.7), weight: 800, color: G.title }, 1.2, 0, F(`ui.root.pure`)));
    let u3 = l3.add(new W(t2, { dir: `row`, align: `center`, gap: i3(12, 6) }));
    u3.add(new q(t2, {}, { px: r3(38, 18.8), weight: 900, color: G.title }, 1.2, 0, `${c2.pure}%`)), a3 && u3.add(new Hs(t2, `+1%`, r3(24, 13.7))), l3.add(new W(t2, { grow: n2 ? 1.34 : 0.64 })), s3.add(new W(t2, { h: i3(16, o3) }));
    let p3 = s3.add(new W(t2, { dir: `row`, align: `center`, gap: i3(14, 8) })), m3 = p3.add(new gp(t2, c2.pure / 100, [], true));
    m3.lay.h = i3(14, 9.5), m3.lay.grow = 1, m3.lay.w = 0, p3.add(new q(t2, { shrink: 0 }, { px: r3(18, 11), weight: 600, color: G.sub }, 1.2, 0, F(`ui.root.cap`, { cap: c2.cap }))), s3.add(new W(t2, { h: i3(20, o3) }));
    let h3 = n2 ? { icon: Z(t2, 22), label: Q(t2, 13.7), value: Q(t2, 14.5) } : { icon: Z(t2, 28), label: Q(t2, 19), value: Q(t2, 21) }, g3 = F(`ui.root.skillBonus`), _3 = c2.root ? N(c2.root) : void 0, v3 = _3 ? F(`ui.root.markTag`, { label: z.mark(_3) }) : ``, y3 = s3.add(new W(t2, { dir: `col`, align: `stretch`, gap: i3(4, 2) }));
    if (y3.add(new rc(t2, {}, { icon: rs.dmgPct, emphasis: true, px: h3, label: g3, value: bs(c2.bonus), inc: a3 ? bs(se(a3) - c2.bonus) : void 0, tip: () => [g3, F(`ui.tlfb.tip.rootBonus`)] })), c2.root && _3) {
      let e5 = me2(c2.root), r4 = a3 ? me2(a3) : e5;
      y3.add(new rc(t2, {}, { icon: `sparkles`, emphasis: true, px: h3, label: v3, value: Ss(e5), inc: r4 > e5 ? bs(r4 - e5) : void 0, tip: () => [v3, F(`ui.tlfb.tip.rootMark`)] }));
      let i4 = y3.add(new W(t2, { dir: `row`, align: `start` }));
      i4.add(new W(t2, { w: h3.icon + 8, shrink: 0 })), i4.add(new q(t2, { grow: 1, shrink: 1, w: 0 }, { px: n2 ? Q(t2, 11.5) : Q(t2, 15), weight: 600, color: G.sub }, 1.25, 2, Pa(_3)));
    }
    s3.add(new W(t2, { h: i3(16, o3) }));
    let b3 = s3.add(new W(t2, { dir: `row`, justify: n2 ? `center` : `end` })).add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, 2) })), x3 = b3.add(new W(t2, { dir: `row`, align: `center`, gap: i3(8, 5) }));
    x3.add(new q(t2, {}, { px: r3(21, 11.5), weight: 700, color: G.off }, 1.2, 0, F(`ui.bt.more`))), x3.add(new q(t2, {}, { px: r3(24, 13), weight: 800, color: G.off }, 1.2, 0, `›`)), n2 || b3.add(new U(t2, { h: Math.max(1.5, Z(t2, 2)) }, `lc-a-ul`, { r: 1, fill: H.ink400 })), b3.tapMin = 36, b3.onTap(() => Ke2(b3)), !n2 && L.dev !== `tablet` ? (s3.add(new W(t2, { h: i3(34, 0) })), Ye2(s3, t2)) : X() && c2.pure >= c2.cap && (s3.add(new W(t2, { h: Z(t2, 10) })), Ye2(s3, t2));
  }
  function Ke2(t2) {
    yo(e3.w.scene, go(t2), (e4, t3, n2) => {
      if (e4.lay.gap = 8, Ae2(e4, n2, true), c2.mark) {
        let t4 = c2.root && c2.pure < c2.cap ? { ...c2.root, pure: { ...c2.root.pure, [c2.own]: c2.pure + 1 } } : void 0, r3 = e4.add(new W(n2, { dir: `row`, align: `center`, gap: 8 }));
        r3.add(new K(n2, 24, `sparkles`)), r3.add(Y(n2, F(`ui.root.markTag`, { label: z.mark(c2.mark) }), { w: 700, wrap: true, lay: { grow: 1, shrink: 1 } })), r3.add(Ps(n2, Ss(c2.mark.chance), t4 ? Ss(N(t4).chance * Wn(t4)) : void 0, { fs: `md`, w: 900 }, { shrink: 0 }));
      }
      e4.add(Y(n2, F(`ui.root.cap`, { cap: c2.cap }), { fs: `sm`, c: G.body })), Ue2(e4, n2);
    }, { width: 360, place: `side` });
  }
  function qe2(t2, n2) {
    let r3 = t2.add(new W(n2, { dir: `row`, align: `center`, justify: `center`, gap: Z(n2, 4) })), i3 = (e4, t3, i4, a4, o3) => {
      r3.add(e4), t3 && r3.add(new q(n2, { shrink: 1 }, { px: Q(n2, 16), weight: 700, color: G.title }, 1.2, 0, t3));
      let s3 = r3.add(new W(n2, { dir: `row`, align: `center`, pad: [0, 0, 0, Z(n2, 4)] }));
      if (s3.add(new q(n2, {}, { px: Q(n2, 18), weight: 900, color: i4 < a4 ? G.down : G.up }, 1.2, 0, ws(i4))), s3.add(new q(n2, {}, { px: Q(n2, 18), weight: 900, color: G.title }, 1.2, 0, `/${ws(a4)}`)), !o3) return;
      let c3 = Z(n2, 22), l3 = r3.add(new J(n2, { w: c3, h: c3 }, { variant: `line`, size: `sm`, text: `+`, round: true, px: Q(n2, 15) }, () => o3(l3)));
      l3.label.style({ px: Q(n2, 15), weight: 900 });
    }, a3 = ur(c2.own);
    i3(new K(n2, Z(n2, 26), ze[a3]?.icon ?? `question-mark`), z.item(a3), c2.phach, c2.c.phach, c2.phach < c2.c.phach ? void 0 : Be2), r3.add(new q(n2, {}, { px: Q(n2, 18), weight: 900, color: G.off }, 1.2, 0, `·`)), i3(new ts(n2, Es.linhThach, Z(n2, 26)), ``, c2.linh, c2.c.linhThach, (t3) => Oo(e3.w.scene, go(t3), c2.linh, c2.c.linhThach));
  }
  function Je2(t2, n2) {
    let r3 = hu(t2, n2, e3.w.scene, du(ur(c2.own), Be2), { len: Z, lit: Q });
    gl.add(r3), It2.push([r3, Z(n2, L.narrow ? 45 : 60)]), As(r3, `lcFind`);
  }
  function Ye2(e4, t2) {
    let n2 = On.findIndex((e5) => e5 > c2.pure);
    if (!(n2 < 0)) {
      if (a2()) {
        let r3 = s2(t2, 14, 8), i3 = e4.add(new U(t2, { dir: `row`, align: `center`, gap: s2(t2, 12, 10), pad: [s2(t2, 8, 6), s2(t2, 12, 10)], minH: s2(t2, 46, 40) }, `lc-h-next-${Math.round(r3)}`, { r: r3, fill: H.gold100 }));
        i3.add(new K(t2, s2(t2, 32, 27), `sparkles`));
        let a3 = i3.add(new fs(t2, { grow: 1, shrink: 1 }, s2(t2, 6, 4), 0));
        a3.add(new q(t2, {}, { px: o2(t2, 15.5, 12.6), weight: X() ? 800 : 700, color: G.title }, 1.25, 0, `${F(`ui.root.nextTalent`, { p: On[n2] })} —`)), a3.add(new q(t2, {}, { px: o2(t2, 19.5, 12.6), weight: 800, color: G.title }, 1.25, 0, Fa(c2.el, n2, c2.root?.variant)));
        return;
      }
      if (L.narrow) {
        Sl(e4, t2, { icon: `sparkles`, kicker: F(`ui.root.nextTalent`, { p: On[n2] }), text: Fa(c2.el, n2, c2.root?.variant) });
        return;
      }
      Rl(e4, t2, `sparkles`, [[`${F(`ui.root.nextTalent`, { p: On[n2] })} — `, { fs: `md`, w: 700, c: G.body }], [Fa(c2.el, n2, c2.root?.variant), { fs: `lg`, w: 800, c: G.title }]]);
    }
  }
  let Xe2 = () => c2.root && c2.step ? `${F(`ui.root.awakeBtn`, { n: c2.awake + 1 })}${Mi()}${F(`ui.root.awakePowerBonus`)} ${xs(Sn({ ...c2.root, awake: c2.awake + 1 }) - 1)}` : ``;
  function Ze2(e4, t2) {
    let n2 = X(), r3 = c2.has ? c2.root : void 0, i3 = Pn(c2.sectEl, c2.el), a3 = Sn(r3) * Qn(r3, false);
    Le2(e4, t2);
    let l3 = e4.add(new W(t2, { dir: `row`, align: `center`, justify: n2 ? `center` : `start`, gap: s2(t2, 14, 14), pad: [s2(t2, 12, 12), 0, s2(t2, 16, 8), s2(t2, 6, 0)] })), u3 = l3.add(new W(t2, { dir: `row`, gap: s2(t2, 0, 10) }));
    u3.add(Fe2(t2, c2.sectEl, s2(t2, 76, 46))), u3.add(Fe2(t2, c2.el, s2(t2, 76, 46)));
    let d3 = l3.add(new W(t2, { dir: `col`, align: `start`, gap: s2(t2, 2, 1), shrink: 1 }));
    d3.add(new q(t2, {}, { px: o2(t2, 30, 17.5), weight: 900, color: G.title }, 1.2, 0, z.reaction(qn(c2.sectEl, c2.el)))), d3.add(new q(t2, {}, { px: o2(t2, 19, 12.5), weight: 600, color: G.body }, 1.2, 0, F(`ui.root.reactHow`, { sect: z.element(c2.sectEl), el: le2(c2.el) })));
    let f3 = s2(t2, 14, 10), p3 = e4.add(new U(t2, { dir: `row`, align: `center`, gap: s2(t2, 14, 10), pad: [s2(t2, 7, 6), s2(t2, 16, 12)], minH: s2(t2, 52, 40) }, `lc-h-react-${Math.round(f3)}`, { r: f3, fill: H.gold100 }));
    p3.add(new K(t2, s2(t2, 38, 29), rs.dmgPct ?? `enrage`)), p3.add(new q(t2, { grow: 1, shrink: 1 }, { px: o2(t2, 22.5, 14.5), weight: 800, color: G.title }, 1.2, 0, F(`ui.root.awakePower`))), p3.add(new q(t2, { shrink: 0 }, { px: o2(t2, 35, 21), weight: 900, color: G.title }, 1.1, 0, Cs(i3.power * a3)));
    let m3 = [...i3.aoe ? [F(`ui.root.reactAoe`, { r: I(i3.aoe.r), pct: Cs(i3.aoe.power * a3) })] : [], ...i3.heal ? [F(`ui.root.reactHeal`, { pct: Cs(i3.heal) })] : [], ...i3.consume ? [F(`ui.root.reactConsume`)] : []], h3 = { px: o2(t2, 18.5, 11.5), weight: 600, color: G.sub };
    for (let n3 of m3) e4.add(new es(t2, {}, h3, `${n3.charAt(0).toLocaleUpperCase()}${n3.slice(1)}`, 1.3));
    if (i3.effect && lt[i3.effect.id] && e4.add(new es(t2, {}, h3, ja(i3.effect.id, i3.effect.durationMs), 1.3)), Qe2(e4, t2, a3), c2.has && c2.step && !Se2(`awake`)) {
      n2 && e4.add(new W(t2, { h: Z(t2, 22) }));
      let r4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: s2(t2, 8, 10), pad: [0, 0, 0, s2(t2, 4, 10)] }));
      r4.add(new K(t2, s2(t2, 26, 24), `sparkles`)), r4.add(new es(t2, { grow: 1, shrink: 1 }, { px: o2(t2, 18, 12.6), weight: 800, color: G.title }, Xe2(), 1.25));
      let i4 = e4.add(new W(t2, { dir: `row`, justify: `center`, pad: [s2(t2, 0, 8), 0, 0, 0] })).add(new J(t2, {}, { variant: `line`, size: `lg`, icon: `nguyen-than`, text: F(`ui.root.sub.awake`), dims: { h: s2(t2, 42, 40), minW: s2(t2, 184, 166) }, px: o2(t2, 20, 15) }, () => we2(`awake`)));
      i4.icon.lay.w = i4.icon.lay.h = s2(t2, 28, 22);
    }
  }
  function Qe2(e4, t2, i3) {
    if (!c2.has || !c2.root) return;
    let a3 = X(), l3 = { px: o2(t2, 17, 12), weight: 800, color: G.title }, u3 = { px: o2(t2, 16.5, 11.5), weight: 600, color: G.body };
    e4.add(new q(t2, {}, l3, 1.2, 0, F(`ui.r3lc.howHead`)));
    let d3 = (n2, r3) => {
      let i4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: s2(t2, 10, 8) }));
      i4.add(Fe2(t2, n2, s2(t2, 28, 20))), i4.add(new es(t2, { grow: 1, shrink: 1, w: 0 }, u3, r3, 1.25));
    };
    if (d3(c2.sectEl, F(`ui.r3lc.howSect`, { sect: z.element(c2.sectEl), mark: F(`ui.root.markTag`, { label: z.mark(n[c2.sectEl]) }) })), d3(c2.el, F(`ui.r3lc.howRoot`, { mark: F(`ui.root.markTag`, { label: z.mark(n[c2.el]) }), s: I(Gn(c2.root) / 1e3) })), D(c2.root) || c2.step && !Se2(`awake`)) return;
    let f3 = !xe2();
    e4.add(new es(t2, {}, l3, f3 ? F(`ui.r3lc.songHead`) : F(`ui.r3lc.songHeadAt`, { realm: ta(63) }), 1.2));
    let p3 = An.filter((e5) => e5 !== c2.own);
    for (let n2 = 0; n2 < p3.length; n2 += 2) {
      let l4 = e4.add(new W(t2, { dir: `row`, align: `stretch`, gap: s2(t2, 8, 6) }));
      for (let e5 of p3.slice(n2, n2 + 2)) {
        let n3 = Tn[fr(c2.own, e5)], d4 = Pn(c2.sectEl, e5).power * n3.react * n3.subReact * i3, p4 = l4.add(new U(t2, { dir: `row`, align: `center`, gap: s2(t2, 8, 5), pad: [s2(t2, 4, 3), s2(t2, 10, 6)], grow: 1, shrink: 1, w: 0 }, `lc-r3-pair-${a3 ? `m` : `d`}`, { r: $a.lg, fill: `#f6f8fc` }));
        p4.add(Fe2(t2, e5, s2(t2, 24, 18)));
        let m3 = { ...u3, px: o2(t2, 15, 11.5) };
        p4.add(new es(t2, { grow: 1, shrink: 1, w: 0 }, { ...m3, weight: 700, color: G.title }, z.reaction(qn(c2.sectEl, e5)), 1.2)), p4.add(new q(t2, { shrink: 0 }, { ...m3, weight: 800, color: G.sub }, 1.2, 0, Cs(d4))), f3 && p4.onTap(() => {
          r2.sub = `song`, de2();
        });
      }
    }
  }
  let $e2 = (e4, t2, n2, r3, i3) => {
    let a3 = e4.add(new U(t2, { dir: `row`, align: `center`, gap: s2(t2, 4, 3), pad: [s2(t2, 5, 2), s2(t2, 9, 6), s2(t2, 5, 2), s2(t2, 6, 4)] }, n2 ? `lc-h-rq-ok` : `lc-h-rq`, { r: $a.pill, fill: n2 ? to(H.jade500, 0.12) : to(H.rose500, 0.1) }));
    a3.add(new K(t2, s2(t2, 16, 11), n2 ? `check-mark` : `cross-mark`)), i3 && a3.add(new K(t2, s2(t2, 16, 11), i3)), a3.add(new q(t2, {}, { px: o2(t2, 14.5, 10), weight: 800, color: n2 ? G.up : G.down }, 1.2, 0, r3));
  };
  function et2(e4, t2) {
    if (!c2.root) return;
    let n2 = X(), r3 = c2.step, i3 = r3 ? { ...c2.root, awake: c2.awake + 1 } : void 0;
    if (n2) {
      let n3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 8), pad: [Z(t2, 4), 0, Z(t2, 4), 0] })), r4 = n3.add(new W(t2, { dir: `col`, align: `start`, grow: 1, shrink: 1 }));
      r4.add(new q(t2, {}, { px: Q(t2, 18), weight: 900, color: G.title }, 1.2, 0, F(`ui.root.awakeTitle`))), r4.add(new q(t2, {}, { px: Q(t2, 11.5), weight: 700, color: G.title }, 1.2, 0, `${ea(c2.root)} · ${F(`ui.root.markTag`, { label: z.mark(N(c2.root)) })}`));
      let i4 = n3.add(new W(t2, { dir: `col`, align: `center`, shrink: 0 })), a4 = i4.add(new W(t2, { dir: `row`, gap: Z(t2, 3) }));
      _n.forEach((e5, n4) => a4.add(new q(t2, {}, { px: Q(t2, 22), weight: 700, color: n4 < c2.awake ? H.gold400 : `#eef1f6`, halo: n4 < c2.awake ? H.gold800 : `#9aa4b6`, stroke: 1.5, shadowY: 0 }, 1.1, 0, `★`))), i4.add(new q(t2, {}, { px: Q(t2, 11), weight: 700, color: G.title }, 1.2, 0, F(`ui.root.awakeStars`, { n: c2.awake })));
    }
    let a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 8, pad: [s2(t2, 6, 2), 0, s2(t2, 4, 0), 0] }));
    a3.add(new q(t2, { grow: 1, shrink: 1 }, { px: o2(t2, 31, 15), weight: 900, color: G.title }, 1.2, 0, r3 ? F(`ui.root.awakeBtn`, { n: c2.awake + 1 }) : F(`ui.root.awakeTitle`))), n2 || a3.add(new Lo(t2, {}, () => Ie2()[0], () => Ie2()[1], Z(t2, 37)));
    let l3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: s2(t2, 5, 2) }));
    je2(l3, t2, { icon: rs.dmgPct, label: F(`ui.root.awakePowerBonus`), value: xs(Sn(c2.root) - 1), next: i3 ? xs(Sn(i3) - 1) : void 0 }, void 0, n2);
    let u3 = (e5) => Ss(N(e5).chance * Wn(e5));
    je2(l3, t2, { icon: `sparkles`, label: F(`ui.root.awakeChance`), value: u3(c2.root), next: i3 ? u3(i3) : void 0 }, void 0, n2);
    let d3 = (e5) => F(`ui.unit.sec`, { n: I(Gn(e5) / 1e3) });
    if (je2(l3, t2, { icon: rs.cdr, label: F(`ui.root.reactCd`), value: d3(c2.root), next: i3 ? d3(i3) : void 0 }, void 0, n2), !r3) {
      e4.add(new W(t2, { dir: `row` })).add(new So(t2, {}, { text: F(`ui.root.awakeMax`), tone: `success`, icon: `check-mark` }));
      return;
    }
    let f3 = e4.add(new fs(t2, { pad: [s2(t2, 10, 4), 0, 0, 0] }, s2(t2, 6, 4), 6));
    $e2(f3, t2, c2.realm >= 10, F(`ui.root.lock.realm`, { realm: z.realm(10) })), $e2(f3, t2, c2.pure >= 100, F(`ui.root.lock.pure`, { p: 100 })), $e2(f3, t2, c2.tower >= r3.tower, F(`ui.root.awakeTower`, { have: c2.tower, n: r3.tower }));
  }
  function tt2(t2, n2) {
    if (c2.lock) return sl(t2, n2, c2.lock);
    let r3 = X(), i3 = c2.step, a3 = (e4, t3) => s2(n2, e4, t3), l3 = t2.add(new W(n2, { dir: `col`, align: `stretch`, gap: a3(8, 6), grow: 1, pad: [0, 0, r3 ? 0 : Z(n2, 10), 0] })), u3 = { ic: [30, 25], name: [13.5, 11.2], val: [21, 12.6], plus: [26, 18], plusPx: [22, 11], vgap: [4, 6] }, d3 = [[{ item: hn, have: c2.hon, need: i3.hon }, { item: ur(c2.own), have: c2.phach, need: i3.phach }], [{ item: Fn, have: c2.dich, need: i3.dich }, { cur: `linhThach`, have: c2.linh, need: i3.linhThach }]];
    for (let t3 of d3) {
      let i4 = l3.add(new W(n2, { dir: `row`, align: `center`, justify: `between`, gap: a3(11, 10) }));
      t3.forEach((t4, a4) => {
        a4 && r3 && i4.add(new U(n2, { w: 1.5, h: Z(n2, 30) }, `tl-cost-div`, { r: 1, fill: H.sky300 }));
        let o3 = i4.add(eu(n2, e3.w.scene, { ...t4, slash: true }, u3));
        o3.lay.grow = 1, o3.lay.w = 0, `item` in t4 && t4.item === ur(c2.own) && Re2(o3, Be2);
      });
    }
    if (c2.ab && c2.awakeWhy) {
      l3.add(new W(n2, { dir: `row`, justify: `center` })).add(new Dc(n2, { shrink: 1 }, `padlock`, c2.awakeWhy, { px: o2(n2, 19, 12.6), color: G.body, weight: 700, size: r3 ? 18 : 24 }));
      let e4 = l3.add(new W(n2, { dir: `row`, justify: `center` }));
      c2.ab === `pure` ? e4.add(new J(n2, {}, { variant: `line`, size: `lg`, icon: `upgrade`, text: F(`ui.root.sub.refine`), dims: { h: a3(50, 34), minW: a3(220, 160) }, px: o2(n2, 20, 14) }, () => we2(`refine`))) : c2.ab === `realm` && e4.add(zl(n2));
      return;
    }
    let f3 = c2.hon >= i3.hon && c2.phach < i3.phach ? du(ur(c2.own), Be2) : pu([{ item: hn, have: c2.hon, need: i3.hon }, { item: ur(c2.own), have: c2.phach, need: i3.phach }, { item: Fn, have: c2.dich, need: i3.dich }, { cur: `linhThach`, have: c2.linh, need: i3.linhThach }]);
    if (f3) {
      gl.add(hu(l3, n2, e3.w.scene, f3, { len: Z, lit: Q }));
      return;
    }
    let p3 = l3.add(new W(n2, { dir: `row`, justify: `center` })).add(new J(n2, {}, { variant: `gold`, size: `lg`, icon: `sparkles`, busy: h2.at(`awake:${c2.awake + 1}`), disabled: _2() || !!c2.ab || !c2.awakeHave, reason: _2() ? F(`ui.kit.loadLate`) : c2.awakeWhy, offLive: true, text: F(`ui.root.awakeBtn`, { n: c2.awake + 1 }), dims: { h: a3(58, 34), minW: a3(326, 217) }, px: o2(n2, 25, 15.5) }, () => ye2(`awake`, p3)));
    p3.icon.lay.w = p3.icon.lay.h = a3(34, 22), gl.add(p3);
  }
  let rt2 = () => {
    let e4 = c2.vd, t2 = e4 ? [...Tt].filter((e5) => We[e5]?.sect === R.sect && We[e5]?.element === c2.own) : [];
    return e4 && t2.length ? F(`ui.root.mutateLook`, { skills: t2.map((e5) => z.skill(e5)).join(Ni()), name: z.variant(e4) }) : ``;
  };
  function it2(e4, t2) {
    if (!c2.root) return;
    let r3 = c2.root, i3 = X(), a3 = Object.keys(ne);
    Le2(e4, t2), r3.variant && e4.add(new W(t2, { dir: `row` })).add(new So(t2, {}, { text: F(`ui.root.mutateDone`, { name: ea(r3) }), tone: `accent`, icon: `lightning-helix` }));
    let l3 = e4.add(new W(t2, { dir: `row`, align: `stretch`, gap: s2(t2, 8, 6), pad: [s2(t2, 40, 10), 0, s2(t2, 8, 4), 0] }));
    for (let e5 of a3) {
      let a4 = ne[e5].base, u4 = n[e5], d3 = a4 === c2.own, f3 = d3 ? { ...r3, variant: e5 } : { elements: [a4], pure: { [a4]: c2.pure }, awake: c2.awake, variant: e5 }, p3 = N(f3).chance * Wn(f3), m3 = l3.add(i3 && d3 ? new U(t2, { dir: `col`, align: `center`, gap: Z(t2, 3), grow: 1, w: 0, pad: [Z(t2, 8), Z(t2, 4)] }, `lc-h-vd-mine`, { r: $a.lg, fill: [[0, `#fffaf0`], [1, H.gold100]], border: [1.5, `#ecd59a`] }) : new W(t2, { dir: `col`, align: `center`, gap: s2(t2, 4, 3), grow: 1, w: 0, pad: [i3 ? Z(t2, 8) : 0, 0] })), h3 = m3.add(new W(t2, { dir: `row`, align: `center`, gap: s2(t2, 6, 4) }));
      h3.add(new mc(t2, {}, `icon/tinh-phach-${a4}`, s2(t2, 46, 26))), h3.add(new q(t2, {}, { px: o2(t2, 24, 15), weight: 900, color: G.title }, 1, 0, `→`)), h3.add(new Po(t2, {}, { size: s2(t2, 64, 34), node: new mc(t2, {}, `icon/tinh-phach-${e5}`, s2(t2, 44, 23)), sel: r3.variant === e5, done: r3.variant === e5 })), m3.add(new q(t2, {}, { px: o2(t2, 20.5, 14), weight: 800, color: d3 ? G.title : G.sub }, 1.2, 0, `${z.element(a4)} → ${z.variant(e5)}`)), m3.add(new q(t2, {}, { px: o2(t2, 18.5, 12), weight: 600, color: G.sub }, 1.2, 0, F(`ui.root.markTag`, { label: z.mark(u4) }))), m3.add(new U(t2, { dir: `row`, pad: [s2(t2, 3, 1), s2(t2, 18, 10)] }, d3 ? `lc-h-vd-pc-on` : `lc-h-vd-pc`, { r: $a.pill, fill: d3 ? to(H.jade500, 0.14) : H.sky100 })).add(new q(t2, {}, { px: o2(t2, 26, 14.4), weight: 900, color: d3 ? G.up : G.sub }, 1.2, 0, Ss(p3))), !d3 && !r3.variant && m3.c.setAlpha(0.7);
    }
    let u3 = rt2();
    if (u3 && e4.add(new es(t2, { pad: [s2(t2, 4, 2), 0] }, { px: o2(t2, 17, 12.5), weight: 700, color: H.sky700, align: `center` }, u3, 1.25)), !r3.variant) {
      let n2 = s2(t2, 14, 10), r4 = e4.add(new U(t2, { dir: `row`, align: `center`, gap: s2(t2, 14, 10), pad: [s2(t2, 8, 6), s2(t2, 16, 12)], minH: s2(t2, 46, 32) }, `lc-h-vd-need-${Math.round(n2)}`, { r: n2, fill: H.gold100 }));
      r4.add(new mc(t2, {}, `icon/tinh-phach-${c2.own}`, s2(t2, 30, 22))), r4.add(new es(t2, { grow: 1, shrink: 1 }, { px: o2(t2, 17, 13), weight: 800, color: G.title }, c2.vd ? F(`ui.root.mutateNeed`, { realm: z.realm(Nn.realm), n: Nn.dich, p: Nn.pure }) : F(`ui.root.mutateNone`), 1.25));
    }
  }
  function at2(t2, n2) {
    if (c2.lock) return sl(t2, n2, c2.lock);
    let r3 = X(), i3 = (e4, t3) => s2(n2, e4, t3), a3 = [z.item(Fn), c2.dich, Nn.dich], l3 = c2.dich < Nn.dich, u3 = t2.add(new W(n2, { dir: `row`, align: `center`, justify: `between`, gap: i3(12, 10), grow: 1, pad: [0, 0, r3 ? 0 : Z(n2, 42), 0] }));
    u3.add(eu(n2, e3.w.scene, { item: Fn, have: c2.dich, need: Nn.dich, line: true, tight: true }, { ic: [30, 31], name: [15.5, 13.5], val: [18.5, 14.4], plus: [27, 20], plusPx: [22, 11] }));
    let d3 = u3.add(new J(n2, {}, { variant: `gold`, size: `lg`, busy: h2.at(`mutate:${c2.vd}`), disabled: _2() || l3, reason: _2() ? F(`ui.kit.loadLate`) : l3 ? Zl(Ia(...a3)) : void 0, offLive: true, text: F(`ui.root.mutateBtn`), dims: { h: i3(52, 44), minW: i3(180, 175) }, px: o2(n2, 23, 17) }, () => ye2(`mutate`, d3)));
    d3.add(new K(n2, i3(28, 22), ze.thaiSoLinhDich?.icon ?? `thai-so-linh-dich`)), d3.add(new q(n2, {}, { px: o2(n2, 21, 16), weight: 900, color: l3 ? G.down : H.navy950 }, 1.1, 0, I(Nn.dich))), d3.kids.splice(d3.kids.indexOf(d3.label), 1), d3.kids.push(d3.label), gl.add(d3);
  }
  function ot2(e4, t2) {
    if (a2()) return Ze2(e4, t2);
    let r3 = c2.has ? c2.root : void 0, i3 = Pn(c2.sectEl, c2.el), o3 = Sn(r3) * Qn(r3, false);
    Pe2(e4, t2, F(`ui.root.reactTitle`), F(`ui.root.reactNote`, { a: z.mark(n[c2.sectEl]), b: z.mark(n[c2.el]), s: I(Gn(c2.has ? c2.root : void 0) / 1e3) }), [F(`ui.root.reactNum`, { pct: Cs(i3.power * o3) }), z.reactionDesc(qn(c2.sectEl, c2.el))]);
    let s3 = !L.narrow, l3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: s3 ? 12 : 8, pad: [s3 ? 6 : 0, 0] })), u3 = l3.add(new W(t2, { dir: `row`, gap: s3 ? -18 : -8 }));
    u3.add(Fe2(t2, c2.sectEl, s3 ? 76 : 36)), u3.add(Fe2(t2, c2.el, s3 ? 76 : 36));
    let d3 = l3.add(new W(t2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
    if (d3.add(Y(t2, z.reaction(qn(c2.sectEl, c2.el)), { fs: `xl`, w: 900, wrap: true })), d3.add(Y(t2, F(`ui.root.reactHow`, { sect: z.element(c2.sectEl), el: le2(c2.el) }), { fs: `xs`, c: G.sub, wrap: true })), s3) {
      let n2 = e4.add(new U(t2, { dir: `row`, align: `center`, gap: 10, pad: [6, 12] }, `root-react-pw`, { r: $a.lg, fill: H.gold100 }));
      n2.add(new K(t2, 30, rs.dmgPct ?? `enrage`)), n2.add(Y(t2, F(`ui.root.awakePower`), { fs: `md`, w: 800, c: G.title, lay: { grow: 1, shrink: 1 } })), n2.add(Y(t2, Cs(i3.power * o3), { fs: `x2`, w: 900, c: G.title, lay: { shrink: 0 } }));
    }
    L.narrow && je2(e4, t2, { icon: rs.dmgPct, label: F(`ui.root.awakePower`), value: Cs(i3.power * o3) });
    let f3 = [...i3.aoe ? [F(`ui.root.reactAoe`, { r: I(i3.aoe.r), pct: Cs(i3.aoe.power * o3) })] : [], ...i3.heal ? [F(`ui.root.reactHeal`, { pct: Cs(i3.heal) })] : [], ...i3.consume ? [F(`ui.root.reactConsume`)] : []];
    for (let n2 of f3) e4.add(Y(t2, `${n2.charAt(0).toLocaleUpperCase()}${n2.slice(1)}`, { fs: `xs`, c: G.body, wrap: true }));
    i3.effect && lt[i3.effect.id] && e4.add(Y(t2, ja(i3.effect.id, i3.effect.durationMs), { fs: `xs`, c: G.body, wrap: true }));
  }
  function st2(e4, t2) {
    if (!c2.root) return;
    if (a2()) return et2(e4, t2);
    let n2 = c2.step, r3 = n2 ? { ...c2.root, awake: c2.awake + 1 } : void 0;
    L.narrow ? wl(e4, t2, { lead: Fe2(t2, c2.own, 36), kicker: ``, name: n2 ? F(`ui.root.awakeBtn`, { n: c2.awake + 1 }) : F(`ui.root.awakeTitle`), tail: new Co(t2, {}, F(`ui.root.awakeTitle`), [[`linh-can`, F(`ui.root.awakeNote`)]]) }) : Pe2(e4, t2, F(`ui.root.awakeTitle`), F(`ui.root.awakeNote`));
    let i3 = () => {
      let n3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 4 }));
      _n.forEach((e5, r4) => n3.add(new q(t2, {}, { px: t2.fs(L.short ? `xl` : L.narrow ? `lg` : `xl`), weight: 700, color: r4 < c2.awake ? H.gold500 : H.sky300 }, 1, 0, `★`))), n3.add(Y(t2, F(`ui.root.awakeStars`, { n: c2.awake }), { fs: `xs`, c: G.body, lay: { dx: 6 } }));
    };
    L.narrow || (i3(), n2 && e4.add(Y(t2, F(`ui.root.awakeBtn`, { n: c2.awake + 1 }), { fs: `xl`, w: 800, c: G.title })));
    let o3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 }));
    je2(o3, t2, { icon: rs.dmgPct, label: F(`ui.root.awakePowerBonus`), value: xs(Sn(c2.root) - 1), next: r3 ? xs(Sn(r3) - 1) : void 0 });
    let s3 = (e5) => Ss(N(e5).chance * Wn(e5));
    je2(o3, t2, { icon: `sparkles`, label: F(`ui.root.awakeChance`), value: s3(c2.root), next: r3 ? s3(r3) : void 0 });
    let l3 = (e5) => F(`ui.unit.sec`, { n: I(Gn(e5) / 1e3) });
    if (je2(o3, t2, { icon: rs.cdr, label: F(`ui.root.reactCd`), value: l3(c2.root), next: r3 ? l3(r3) : void 0 }), L.narrow && (i3(), e4.add(Y(t2, `${ea(c2.root)} · ${F(`ui.root.markTag`, { label: z.mark(N(c2.root)) })}`, { fs: `sm`, c: G.body, wrap: true }))), !n2) {
      e4.add(new W(t2, { dir: `row` })).add(new So(t2, {}, { text: F(`ui.root.awakeMax`), tone: `success`, icon: `check-mark` }));
      return;
    }
    Rl(e4, t2, `sparkles`, [[`${F(`ui.root.awakeBtn`, { n: c2.awake + 1 })}${Mi()}`, { fs: `md`, w: 700, c: G.body }], [`${F(`ui.root.awakePowerBonus`)} ${xs(Sn(r3) - 1)}`, { fs: `md`, w: 800, c: G.title }]]);
    let u3 = e4.add(new fs(t2, {}, 6, 6)), d3 = (e5, n3, r4) => {
      let i4 = u3.add(new U(t2, { dir: `row`, align: `center`, gap: 4, pad: [3, 8, 3, 5] }, e5 ? `root-rq-ok` : `root-rq`, { r: $a.pill, fill: e5 ? to(H.jade500, 0.12) : to(H.rose500, 0.1) }));
      i4.add(new K(t2, L.narrow ? 14 : 16, e5 ? `check-mark` : `cross-mark`)), r4 && i4.add(new K(t2, L.narrow ? 14 : 16, r4)), i4.add(Y(t2, n3, { fs: `sm`, w: 700, c: e5 ? G.up : G.down }));
    };
    d3(c2.realm >= 10, F(`ui.root.lock.realm`, { realm: z.realm(10) })), d3(c2.pure >= 100, F(`ui.root.lock.pure`, { p: 100 })), d3(c2.tower >= n2.tower, F(`ui.root.awakeTower`, { have: c2.tower, n: n2.tower }), `pagoda`);
  }
  function ct2(e4, t2) {
    if (!c2.root) return;
    if (a2()) return it2(e4, t2);
    let r3 = c2.root, i3 = Object.keys(ne);
    Pe2(e4, t2, F(`ui.root.mutateTitle`), F(`ui.root.mutateNote`, { p: Nn.pure, realm: z.realm(Nn.realm), n: Nn.dich }), i3.map((e5) => `${z.variant(e5)}${Mi()}${ja(n[e5].effect, n[e5].durationMs, z.mark(n[e5]))}`)), r3.variant && e4.add(new W(t2, { dir: `row` })).add(new So(t2, {}, { text: F(`ui.root.mutateDone`, { name: ea(r3) }), tone: `accent`, icon: `lightning-helix` }));
    let o3 = e4.add(new W(t2, { dir: `row`, align: `start`, gap: 6, pad: [4, 0] }));
    for (let e5 of i3) {
      let i4 = ne[e5].base, a3 = n[e5], s4 = i4 === c2.own, l3 = s4 ? { ...r3, variant: e5 } : { elements: [i4], pure: { [i4]: c2.pure }, awake: c2.awake, variant: e5 }, u3 = N(l3).chance * Wn(l3), d3 = o3.add(new W(t2, { dir: `col`, align: `center`, gap: 2, grow: 1, w: 0 })), f3 = d3.add(new W(t2, { dir: `row`, align: `center`, gap: L.narrow ? 1 : 3 }));
      f3.add(new mc(t2, {}, `icon/tinh-phach-${i4}`, L.narrow ? 28 : 46)), f3.add(new Xa(t2, {}, { px: t2.fs(L.narrow ? `sm` : `lg`), weight: 900, color: G.sub }, `→`)), f3.add(new Po(t2, {}, { size: L.narrow ? 40 : 60, node: new mc(t2, {}, `icon/tinh-phach-${e5}`, L.narrow ? 26 : 40), sel: r3.variant === e5, done: r3.variant === e5 })), d3.add(Y(t2, `${z.element(i4)} → ${z.variant(e5)}`, { fs: L.narrow ? `sm` : `lg`, w: 800, c: s4 ? G.title : G.body })), d3.add(Y(t2, F(`ui.root.markTag`, { label: z.mark(a3) }), { fs: L.narrow ? `xs` : `sm`, c: G.sub })), d3.add(new U(t2, { dir: `row`, pad: [1, 10] }, `root-vd-pc`, { r: $a.pill, fill: s4 ? to(H.jade500, 0.14) : H.sky100 })).add(Y(t2, Ss(u3), { fs: L.narrow ? `md` : `xl`, w: 900, c: s4 ? G.up : G.sub })), !s4 && !r3.variant && d3.c.setAlpha(0.55);
    }
    let s3 = rt2();
    s3 && e4.add(Y(t2, s3, { fs: L.narrow ? `xs` : `sm`, w: 700, c: H.sky700, wrap: true })), r3.variant || Rl(e4, t2, `icon/tinh-phach-${c2.own}`, [[c2.vd ? F(`ui.root.mutateNeed`, { realm: z.realm(Nn.realm), n: Nn.dich, p: Nn.pure }) : F(`ui.root.mutateNone`), { fs: L.narrow ? `sm` : `md`, w: 800, c: G.title }]]);
  }
  function ut2(e4, t2) {
    if (c2.lock) return sl(e4, t2, c2.lock);
    let n2 = c2.step, r3 = [[z.item(Fn), c2.dich, n2.dich], [z.item(hn), c2.hon, n2.hon], [z.item(ur(c2.own)), c2.phach, n2.phach], [F(`ui.money.linhThach`), c2.linh, n2.linhThach]], i3 = Kl(e4, t2);
    i3.mats.add(Ql(t2, { item: Fn, have: c2.dich, need: n2.dich })), i3.mats.add(Ql(t2, { item: hn, have: c2.hon, need: n2.hon })), i3.mats.add(Ql(t2, { item: ur(c2.own), have: c2.phach, need: n2.phach, go: Il })), i3.mats.add(Ql(t2, { cur: `linhThach`, have: c2.linh, need: n2.linhThach })), (!L.narrow || L.short) && i3.acts.add(kc(t2));
    let a3 = i3.acts.add(new J(t2, {}, { size: L.ctl, variant: `primary`, icon: `sparkles`, busy: h2.at(`awake:${c2.awake + 1}`), disabled: _2() || !!c2.ab || !c2.awakeHave, reason: _2() ? F(`ui.kit.loadLate`) : c2.awakeWhy, text: c2.ab && c2.awakeWhy || Ts(...r3) || F(`ui.root.awakeBtn`, { n: c2.awake + 1 }) }, () => ye2(`awake`, a3)));
  }
  function dt2(e4, t2) {
    if (c2.lock) return sl(e4, t2, c2.lock);
    if (c2.mb === `realm` || c2.mb === `pure`) {
      Ul(e4, t2, `padlock`, c2.mb === `realm` ? F(`ui.root.lock.realm`, { realm: z.realm(Nn.realm) }) : F(`ui.root.lock.pure`, { p: Nn.pure })), c2.mb === `realm` ? e4.add(zl(t2)) : e4.add(new J(t2, {}, { size: L.ctl, variant: `soft`, icon: `upgrade`, text: F(`ui.root.sub.refine`) }, () => {
        r2.sub = `refine`, de2();
      }));
      return;
    }
    let n2 = [z.item(Fn), c2.dich, Nn.dich], i3 = c2.dich < Nn.dich, { mats: a3, acts: o3 } = Kl(e4, t2);
    a3.add(Hl(t2, { item: Fn, have: c2.dich, need: Nn.dich })), (!L.narrow || L.short) && o3.add(kc(t2));
    let s3 = o3.add(new J(t2, {}, { size: L.ctl, variant: `primary`, icon: `lightning-helix`, busy: h2.at(`mutate:${c2.vd}`), disabled: _2() || i3, reason: _2() ? F(`ui.kit.loadLate`) : i3 ? Zl(Ia(...n2)) : void 0, text: Ts(n2) || F(`ui.root.mutateBtn`) }, () => ye2(`mutate`, s3)));
  }
  let ft2 = (e4, t2, n2) => {
    X() && e4.style({ px: Q(t2, n2) });
  };
  function pt2(t2, n2) {
    if (!c2.root) return;
    if (a2() ? Le2(t2, n2, true) : Pe2(t2, n2, F(`ui.root.songTitle`), F(`ui.root.songNote`, { gap: 12, realm: z.realm(nt(63).realm) })), c2.sub) return Et2(t2, n2, c2.sub);
    let i3 = c2.level >= 63, o3 = !c2.song;
    if (yt2(t2, n2, i3, o3), i3) {
      if (!c2.chain.every(Boolean)) {
        let e4 = t2.add(new wo(n2, {}, { bare: true, label: F(`ui.root.songChain`), icon: `scroll-unfurled`, tone: ue2(c2.own) }));
        e4.title && o3 && ft2(e4.title, n2, 13), mr.forEach((t3, r3) => {
          let i4 = !c2.chain[r3] && (r3 === 0 || c2.chain[r3 - 1]), a3 = r3 === 0 ? `thienCoTu` : r3 === 2 ? `tranThapSu` : ``, s4 = i4 && r3 === 1, l4 = R.quests?.active[t3]?.[0] ?? 0, [u4, d3] = c2.song ? er(c2.song.el) : [], f3 = e4.rows.add(new Bo(n2, {}, { title: z.quest(t3), highlight: c2.chain[r3], muted: !c2.chain[r3] && !i4, wrap: true, sub: s4 ? !u4 || !d3 ? F(`ui.root.songPickFirst`) : F(`ui.root.songTrialSub`, { a: z.element(u4), b: z.element(d3), realm: Qi(z.level(fn(R) - 22)), k: l4, n: 10 }) : void 0 }));
          o3 && (ft2(f3.ti, n2, 12.5), f3.sb && ft2(f3.sb, n2, 11)), i4 && a3 && r3 > 0 ? f3.trail.add(new J(n2, {}, { size: L.row, variant: `line`, icon: `compass`, text: F(`ui.kit.goThere`) }, () => Ct2(() => la(a3)))) : s4 && c2.song ? f3.trail.add(new J(n2, {}, { size: L.row, variant: `line`, icon: `compass`, text: F(`ui.kit.goThere`) }, () => Ct2(() => ha(t3)))) : i4 || f3.trail.add(new K(n2, oo(14), c2.chain[r3] ? `check-mark` : `padlock`));
        });
      }
      c2.chain[0] && c2.repick !== void 0 && !c2.song && t2.add(Y(n2, F(`ui.root.songRepick`), { fs: `xs`, c: G.warn, wrap: true }));
    }
    if (a2() && c2.song && r2.kinds !== c2.song.el) ht2(t2, n2, c2.song.el);
    else {
      let e4 = t2.add(new wo(n2, {}, { bare: true, label: F(`ui.root.songKinds`), icon: `song-can`, tone: ue2(c2.own) }));
      e4.title && o3 && ft2(e4.title, n2, 13);
      let i4 = !!c2.song && r2.kinds === c2.song.el;
      for (let t3 of An.filter((e5) => e5 !== c2.own && (!c2.song || i4 || e5 === c2.song.el))) {
        let a3 = fr(c2.own, t3), s4 = Tn[a3], l4 = c2.song?.el === t3, u4 = { t: I(s4.talent), m: I(s4.mainMark), s: I(s4.subMark), rp: xs(s4.subReact * s4.react - 1) }, d3 = `${z.element(t3)} · ${F(`ui.root.kind.${a3}`)}`, f3 = a3 === `che` || a3 === `nghich`, p3 = new fs(n2, {}, 6, 3), h3 = p3.add(new U(n2, { dir: `row`, pad: [1, 7] }, `song-rel-${f3 ? `k` : `s`}`, { r: $a.pill, fill: f3 ? H.rose500 : H.jade500 })).add(Y(n2, F(`ui.root.rel.${a3}`), { fs: `xs`, w: 800, c: `#ffffff` })), g3 = p3.add(Y(n2, F(`ui.root.kindFx.${a3}`, u4), { fs: `xs`, c: G.body, wrap: true, lay: { grow: 1, shrink: 1 } })), v3 = e4.rows.add(new Bo(n2, {}, { lead: Fe2(n2, t3, o3 ? ml(n2, 26, 32) : 32), title: d3, wrap: true, highlight: l4, subNode: p3, tip: () => [d3, F(`ui.root.kindDesc.${a3}`, u4)] }, l4 && i4 ? () => {
          r2.kinds = void 0, de2();
        } : void 0));
        if (o3 && (ft2(h3, n2, 10.5), ft2(g3, n2, 11), ft2(v3.ti, n2, 12.5)), l4 && !i4 && c2.canPick) v3.trail.add(new J(n2, {}, { size: L.row, variant: `line`, icon: `cycle`, text: F(`ui.root.songChange`) }, () => {
          r2.kinds = t3, de2();
        }));
        else if (l4) v3.trail.add(new So(n2, {}, { text: F(`ui.root.songPicked`), tone: `success`, icon: `check-mark` }));
        else if (c2.canPick) {
          let e5 = v3.trail.add(new J(n2, {}, { size: L.row, variant: `gold`, busy: m2.at(`pick:${t3}`), disabled: _2(), reason: _2() ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.root.songPickBtn`) }, () => bt2(t3, e5)));
        }
      }
    }
    if (!c2.song) return;
    let s3 = lr.filter((e4) => c2.gates[e4] < Yn[e4]);
    if (s3.length) {
      let e4 = t2.add(new wo(n2, {}, { bare: true, label: F(`ui.root.songGates`), icon: `check-mark`, tone: ue2(c2.own) }));
      for (let t3 of s3) e4.rows.add(new Bo(n2, {}, { title: xt2(t3), value: St2(t3), valueColor: G.sub, chevron: true }, () => wt2(t3)));
    }
    if (a2()) return gt2(t2, n2, c2.song);
    let l3 = t2.add(new wo(n2, {}, { bare: true, label: F(`ui.root.songPay`), icon: `treasure-pavilion`, tone: ue2(c2.song.el) })).rows.add(new fs(n2, { pad: [6, 0] }, 6, 6));
    for (let [e4, t3] of Object.entries(sr(c2.song.el))) {
      let r3 = gr(c2.song, e4), i4 = Fi(e4), a3 = e4.startsWith(`tinhPhach_`) && e4 !== ur(c2.own) && e4 !== ur(c2.song.el);
      l3.add(Hl(n2, { item: e4, have: c2.song.paid[e4] ?? 0, need: t3, go: r3 > i4 ? a3 ? ol : Il : void 0, goLabel: `` }));
    }
    let u3 = dr - c2.song.lt;
    l3.add(Hl(n2, { cur: `linhThach`, have: c2.song.lt, need: dr, go: c2.linh < u3 ? (t3) => Oo(e3.w.scene, go(t3), c2.linh, u3) : void 0 }));
  }
  let mt2 = (e4, t2, n2, r3, i3 = c2.own) => {
    let a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: s2(t2, 10, 6), pad: [s2(t2, 2, 2), 0, 0, 0] }));
    X() || a3.add(new K(t2, s2(t2, 26, 18), n2)), a3.add(new q(t2, {}, { px: o2(t2, 21, 14.4), weight: 800, color: X() ? G.title : Ja(ue2(i3), 60, H.navy900) }, 1.2, 0, r3));
  };
  function ht2(t2, n2, i3) {
    let a3 = fr(c2.own, i3), l3 = Tn[a3], u3 = a3 === `che` || a3 === `nghich`, d3 = { t: I(l3.talent), m: I(l3.mainMark), s: I(l3.subMark), rp: xs(l3.subReact * l3.react - 1) }, f3 = `${z.element(i3)} · ${F(`ui.root.kind.${a3}`)}`;
    mt2(t2, n2, `song-can`, F(`ui.root.songKinds`));
    let p3 = s2(n2, 14, 10), m3 = t2.add(new U(n2, { dir: `row`, align: `center`, gap: s2(n2, 9, 8), pad: [s2(n2, 4, 4), s2(n2, 10, 8), s2(n2, 4, 4), s2(n2, 6, 8)] }, `lc-h-kind-${Math.round(p3)}`, { r: p3, fill: H.gold100 }));
    m3.add(Fe2(n2, i3, s2(n2, 36, 28)));
    let h3 = m3.add(new W(n2, { dir: `col`, align: `stretch`, gap: s2(n2, 2, 1), grow: 1, shrink: 1, w: 0 }));
    h3.add(new q(n2, {}, { px: o2(n2, 15.5, 11.5), weight: 800, color: G.title }, 1.2, 0, f3));
    let g3 = h3.add(new fs(n2, {}, s2(n2, 6, 6), 2));
    if (g3.add(new U(n2, { dir: `row`, pad: [s2(n2, 2, 1), s2(n2, 10, 8)] }, `song-rel-h-${u3 ? `k` : `s`}`, { r: $a.pill, fill: u3 ? H.rose500 : H.jade500 })).add(new q(n2, {}, { px: o2(n2, 13.5, 9.4), weight: 800, color: `#ffffff` }, 1.2, 0, F(`ui.root.rel.${a3}`))), g3.add(new q(n2, {}, { px: o2(n2, 13, 9.4), weight: 600, color: G.body }, 1.2, 0, F(`ui.root.kindFx.${a3}`, d3))), m3.onTap(() => po(e3.w.scene, go(m3), f3, F(`ui.root.kindDesc.${a3}`, d3))), c2.canPick) {
      let e4 = m3.add(new J(n2, {}, { variant: `line`, icon: `cycle`, text: F(`ui.root.songChange`), dims: { h: s2(n2, 37, 24), minW: s2(n2, 64, 45) }, px: o2(n2, 18, 12.6) }, () => {
        r2.kinds = i3, de2();
      }));
      e4.icon.lay.w = e4.icon.lay.h = s2(n2, 22, 14);
    } else m3.add(new So(n2, {}, { text: F(`ui.root.songPicked`), tone: `success`, icon: `check-mark` }));
  }
  function gt2(t2, n2, r3) {
    let i3 = X();
    mt2(t2, n2, `treasure-pavilion`, F(`ui.root.songPay`), r3.el);
    let a3 = t2.add(new fs(n2, { pad: [s2(n2, 2, 2), 0, 0, 0] }, s2(n2, 6, 5), s2(n2, 6, 5))), l3 = (e4, t3) => {
      let r4 = s2(n2, 106, 83), c3 = s2(n2, 58, 31), l4 = s2(n2, 4, 2), u4 = s2(n2, 4, 2), d3 = s2(n2, 3, 1), f3 = i3 ? `/${ws(e4.need)}` : `/ ${ws(e4.need)}`, p3 = a3.add(new U(n2, { dir: i3 ? `row` : `col`, align: `center`, justify: `center`, gap: u4, w: r4, h: c3, pad: [s2(n2, 4, 2), l4] }, `lc-h-pay-${Math.round(r4)}-${Math.round(c3)}`, { r: $a.lg, fill: [[0, `#ffffff`], [1, `#f6f8fc`]], drop: [[2, 6, `rgba(22, 44, 86, 0.14)`]] })), m3 = s2(n2, 30, 17);
      p3.add(e4.item ? new K(n2, m3, ze[e4.item]?.icon ?? e4.item) : new ts(n2, Es.linhThach, m3));
      let h3 = p3.add(new W(n2, { dir: `row`, align: `center`, gap: d3 })), g3 = o2(n2, 17.5, 9.4), _3 = s2(n2, 24, 15), v3 = h3.add(new W(n2, { dir: `row`, align: `center`, gap: d3 })), y3 = v3.add(new q(n2, {}, { px: g3, weight: 900, color: e4.have < e4.need ? G.down : G.up }, 1.1, 0, ws(e4.have))), b3 = v3.add(new q(n2, {}, { px: g3, weight: 700, color: G.title }, 1.1, 0, f3)), x3 = h3.add(new J(n2, { w: _3, h: _3 }, { variant: `line`, size: `sm`, text: `+`, round: true, px: o2(n2, 16, 10) }, () => t3(x3)));
      i3 || x3.label.style({ px: o2(n2, 21, 10), weight: 900 });
      let S3 = (e5) => [...e5].reduce((e6, t4) => e6 + (/[\p{L}\p{N}]/u.test(t4) ? 0.66 : 0.3), 0), C3 = (S3(ws(e4.have)) + S3(f3)) * g3 * Z(n2, 100) / (Q(n2, 100) / Ha(100)), w3 = r4 - 2 * l4 - (i3 ? m3 + u4 : 0) - _3 - 2 * d3 - 4, T3 = Math.min(1, w3 / Math.max(1, C3));
      i3 && T3 < 1 ? (v3.lay.dir = `col`, v3.lay.align = `end`, v3.lay.gap = 0) : T3 < 1 && (y3.style({ px: g3 * T3 }), b3.style({ px: g3 * T3 }));
    };
    for (let [e4, t3] of Object.entries(sr(r3.el))) {
      let n3 = e4.startsWith(`tinhPhach_`) && e4 !== ur(c2.own) && e4 !== ur(r3.el), i4 = gr(r3, e4) > Fi(e4);
      l3({ item: e4, have: r3.paid[e4] ?? 0, need: t3 }, (t4) => i4 && n3 ? ol() : Vc(e4, is(e4, Il))(t4));
    }
    let u3 = dr - r3.lt;
    l3({ have: r3.lt, need: dr }, (t3) => Oo(e3.w.scene, go(t3), c2.linh, u3));
  }
  function _t2(e4, t2) {
    if (c2.lock) return sl(e4, t2, c2.lock);
    let n2 = X(), r3 = (e5, n3) => s2(t2, e5, n3), i3 = c2.ob === `level` ? F(`ui.root.songLocked`, { realm: z.realm(nt(63).realm) }) : c2.ob === `quest` ? F(`ui.root.songWhy.quest`) : c2.ob === `gate` ? F(`ui.root.songWhy.gate`, { n: lr.filter((e5) => c2.gates[e5] < Yn[e5]).length }) : c2.ob === `paid` ? F(`ui.root.songWhy.paid`, { p: c2.payPct }) : void 0, a3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: r3(10, 8), grow: 1, pad: [0, 0, n2 ? 0 : Z(t2, 22), 0] }));
    if (n2 && c2.ob === `paid`) {
      let e5 = a3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 8) }));
      e5.add(new K(t2, Z(t2, 22), `treasure-pavilion`)), e5.add(new es(t2, { grow: 1, shrink: 1 }, { px: Q(t2, 12.6), weight: 700, color: G.title }, i3, 1.25));
    } else i3 && c2.ob !== `paid` && a3.add(new Dc(t2, {}, `padlock`, i3, { fs: `xs`, color: G.body, weight: 600, size: 14 }));
    let l3 = a3.add(new W(t2, { dir: `row`, justify: `center` })), u3 = { h: r3(56, 31), minW: r3(240, 143) }, d3 = o2(t2, 24, 16);
    if (c2.ob === null) {
      let e5 = l3.add(new J(t2, {}, { variant: `gold`, size: `lg`, icon: `song-can`, busy: m2.at(`open`), disabled: _2(), reason: _2() ? F(`ui.kit.loadLate`) : void 0, text: F(`ui.root.songOpenBtn`), dims: u3, px: d3 }, () => ye2(`song`, e5)));
      gl.add(e5);
    } else {
      let e5 = l3.add(new J(t2, {}, { variant: `gold`, size: `lg`, busy: m2.at(`pay`), disabled: _2() || !c2.payAll.length, reason: _2() ? F(`ui.kit.loadLate`) : c2.payAll.length ? void 0 : () => F(`ui.root.songPayNone`), text: F(`ui.root.songPayAll`), dims: u3, px: d3 }, () => Ot2(e5)));
      gl.add(e5);
    }
  }
  let vt2 = () => !c2.root || !a2() || c2.lock ? null : r2.sub === `refine` ? c2.repick === void 0 && c2.pure < c2.cap ? Nt2 : null : r2.sub === `awake` ? c2.step ? tt2 : null : r2.sub === `mutate` ? c2.mb === `done` || c2.mb === `noVariant` || c2.mb === `realm` || c2.mb === `pure` ? null : at2 : r2.sub === `song` && c2.song && !c2.sub ? _t2 : null;
  function yt2(e4, t2, n2, r3) {
    let i3 = c2.chain.filter(Boolean).length, l3 = lr.filter((e5) => c2.gates[e5] >= Yn[e5]).length, u3 = [[`scroll-unfurled`, n2 ? F(`ui.root.step.chain`, { a: i3, n: mr.length }) : F(`ui.root.step.open`, { realm: z.realm(nt(63).realm) }), n2 && i3 >= mr.length], [`check-mark`, F(`ui.root.step.gates`, { a: l3, n: lr.length }), n2 && l3 >= lr.length], [`icon/tinh-phach-${c2.song?.el ?? c2.own}`, F(`ui.root.step.pay`, { p: c2.payPct }), n2 && c2.payPct >= 100]], d3 = u3.findIndex((e5) => !e5[2]);
    if (L.narrow && !a2()) {
      let n3 = e4.add(Y(t2, F(`ui.root.step.title`), { fs: `md`, w: 800, c: H.navy700 }));
      r3 && fl(n3, t2, 15);
    }
    let f3 = e4.add(new W(t2, { dir: `row`, align: `start`, gap: 0, pad: a2() ? [s2(t2, 34, 6), s2(t2, 0, 16), s2(t2, 2, 2), s2(t2, 0, 16)] : L.narrow ? [4, 14] : [4, 0] })), p3 = L.narrow ? 58 : 72, m3 = a2() ? s2(t2, 82, 38) : r3 ? ml(t2, 62, p3) : p3;
    u3.forEach(([e5, i4, s3], c3) => {
      c3 && f3.add(new U(t2, { h: 4, grow: 1, minW: 10, dy: m3 / 2 }, s3 || c3 <= d3 ? `song-rail-on` : `song-rail`, { r: $a.pill, fill: c3 <= d3 || s3 ? H.gold400 : H.sky200 }));
      let l4 = f3.add(new W(t2, { dir: `col`, align: `center`, gap: 3, shrink: 0, maxW: r3 ? ml(t2, 120, L.narrow ? 96 : 130) : L.narrow ? 96 : 130 })), u4 = !n2 || d3 >= 0 && c3 > d3;
      l4.add(new Po(t2, {}, { size: m3, node: e5.includes(`/`) ? new mc(t2, {}, e5, Math.round(m3 * 0.62)) : new K(t2, Math.round(m3 * 0.62), e5), done: s3, sel: c3 === d3 && n2, lock: u4 }));
      let p4 = l4.add(Nc(t2, { pad: L.narrow ? [1, 6] : [2, 8] }, `ribbon`)).add(Y(t2, i4, { fs: L.narrow ? `xs` : `md`, w: 800, c: u4 ? G.sub : G.title }));
      a2() ? p4.style({ px: o2(t2, 16, 11.5) }) : r3 && fl(p4, t2, 13);
    });
  }
  let bt2 = (t2, n2) => {
    if (_2()) return;
    let r3 = () => {
      _2() || m2.run(() => B(`rootSongPick`, { el: t2 }), { key: `pick:${t2}`, until: () => R.root?.song?.el === t2 });
    };
    if (!c2.song) return r3();
    let i3 = mr[1], a3 = R.quests, o3 = a3?.active[i3]?.[0] ?? 0, s3 = !!a3?.done.includes(i3), { id: l3, n: u3 } = yn(c2.song);
    if (!s3 && !o3 && !u3) return r3();
    let d3 = jo(e3.w.scene, go(n2), { icon: `song-can`, danger: true, title: F(`ui.root.songChangeConfirm`, { el: z.element(t2) }), confirmLabel: F(`ui.root.songChangeGo`, { el: z.element(t2) }), body: (e4, t3) => {
      s3 ? e4.add(Y(t3, F(`ui.root.songChangeLoseDone`), { fs: `xs`, c: G.down, wrap: true })) : o3 && e4.add(Y(t3, F(`ui.root.songChangeLoseTrial`, { k: o3, n: 10 }), { fs: `xs`, c: G.down, wrap: true })), u3 && e4.add(Y(t3, F(`ui.root.songChangeBack`, { n: u3, item: z.item(l3) }), { fs: `xs`, c: G.body, wrap: true }));
    }, onconfirm: () => {
      r3(), ho(d3);
    } });
  }, xt2 = (e4) => e4 === `level` ? z.level(Yn.level) : e4 === `lt` ? F(`ui.root.gate.lt`, { t: Yn.lt / 10 }) : F(`ui.root.gate.${e4}`, { n: Yn[e4] }), St2 = (e4) => e4 === `level` ? void 0 : e4 === `lt` ? `${Math.floor(c2.gates.lt / 10)}/${Yn.lt / 10}` : `${I(c2.gates[e4])}/${I(Yn[e4])}`, Ct2 = (e4) => {
    Ji.windows.tuLuyen = false, e4();
  }, wt2 = (e4) => {
    e4 === `pure` ? (r2.sub = `refine`, de2()) : e4 === `tower` ? Ct2(() => la(`tranThapSu`)) : Yi({ level: `canhGioi`, km: `kinhMach`, lt: `luyenThe`, nt: `nguyenThan`, cp: `congPhap` }[e4]);
  };
  function Et2(e4, t2, n2) {
    let r3 = fr(c2.own, n2), i3 = Tn[r3];
    e4.add(Y(t2, `${F(`ui.root.songSubLabel`)} · ${z.element(n2)} · ${F(`ui.root.kind.${r3}`)}`, { w: `b`, c: Ja(ue2(n2), 60, H.navy900) })), Me2(e4, t2, c2.subPure, c2.subCap, c2.subPure < c2.subCap ? c2.subPure + 1 : void 0);
    let a3 = c2.root && c2.subPure < c2.subCap ? hr({ ...c2.root, pure: { ...c2.root.pure, [n2]: c2.subPure + 1 } }) : null;
    c2.subMark && je2(e4, t2, { icon: `sparkles`, label: F(`ui.root.markTag`, { label: z.mark(c2.subMark) }), value: Ss(c2.subMark.chance), next: a3 ? Ss(a3.chance) : void 0, tone: `success` });
    let o3 = c2.root ? cr(c2.root, n2) : 0, s3 = ue2(n2), l3 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.root.songTalent`, { k: I(i3.talent) }), icon: `sparkles`, tone: s3 }));
    On.forEach((e5, r4) => {
      if (e5 > or(10)) return;
      let a4 = new q(t2, { minW: 40, shrink: 0 }, { px: t2.fs(`md`), weight: 700, color: Ja(s3, 60, H.navy900), align: `center` }, 1, 0, F(`ui.root.tierAt`, { p: e5 }));
      l3.rows.add(new Bo(t2, {}, { lead: a4, title: oc($n(n2, r4), i3.talent), wrap: true, highlight: o3 > r4, muted: o3 <= r4 })).trail.add(new K(t2, oo(14), o3 > r4 ? `check-mark` : `padlock`));
    });
    let u3 = An.filter((e5) => e5 !== n2 && e5 !== c2.own).map((e5) => ({ e: e5, n: Fi(ur(e5)) })).filter((e5) => e5.n >= 3);
    if (u3.length) {
      let r4 = e4.add(new wo(t2, {}, { bare: true, label: F(`ui.root.swapTitle`, { n: 3 }), icon: `cycle`, tone: s3 }));
      for (let e5 of u3) {
        let i4 = r4.rows.add(new Bo(t2, {}, { lead: Fe2(t2, e5.e, 32), title: `${z.element(e5.e)} ×${e5.n}`, sub: F(`ui.root.swapSub`, { n: Math.floor(e5.n / 3), el: le2(n2) }) })).trail.add(new J(t2, {}, { size: L.row, variant: `line`, icon: `cycle`, busy: g2.at(`${e5.e}:${n2}`), disabled: _2() || !!c2.lock, reason: _2() ? F(`ui.kit.loadLate`) : c2.lock, text: F(`ui.root.swapBtn`) }, () => ve2(e5.e, n2, true, i4)));
      }
    }
    if (X()) {
      let r4 = Ic(t2, ur(n2), is(ur(n2), Il));
      r4 && e4.add(r4);
    } else L.dev !== `tablet` && kl(e4, t2, ur(n2));
  }
  function Dt2(e4, t2) {
    if (c2.lock) return sl(e4, t2, c2.lock);
    let n2 = c2.sub;
    if (n2) {
      if (c2.subPure >= c2.subCap) {
        Ul(e4, t2, `padlock`, F(`ui.root.capped`)), e4.add(zl(t2));
        return;
      }
      let r3 = [z.item(ur(n2)), c2.subPhach, c2.subC.phach], i3 = [F(`ui.money.linhThach`), c2.linh, c2.subC.linhThach], { mats: a3, acts: o3 } = Kl(e4, t2);
      a3.add(Hl(t2, { item: ur(n2), have: c2.subPhach, need: c2.subC.phach, go: Il, goLabel: F(`ui.kit.goFind`), bare: ql() && L.dev !== `tablet` })), a3.add(Hl(t2, { cur: `linhThach`, have: c2.linh, need: c2.subC.linhThach })), (!L.narrow || L.short) && o3.add(kc(t2));
      let s3 = _2() ? F(`ui.kit.loadLate`) : c2.subCan ? void 0 : Zl(Ma(r3, i3)), l3 = c2.subPure, u3 = up(n2), d3 = (e5, t3 = false) => {
        _2() || m2.run(() => B(`rootRefine`, { el: n2, n: e5 }), { key: t3 ? `sub:bulk:${e5}` : `sub:${e5}`, until: () => (R.root ? j(R.root, n2) : 0) > l3 });
      };
      if (u3.n > 1) {
        let e5 = o3.add(new J(t2, {}, { size: L.ctl, variant: `cream`, busy: m2.at(`sub:bulk:${u3.n}`), disabled: _2() || !c2.subCan, reason: s3, text: F(`ui.root.refineN`, { n: u3.n }) }, () => zt2(n2, e5, true, (e6) => d3(e6, true))));
        L.narrow || (au(e5, t2), e5.lay.minW = 120);
      }
      o3.add(new J(t2, {}, { size: L.ctl, variant: `success`, icon: `upgrade`, busy: m2.at(`sub:1`), disabled: _2() || !c2.subCan, reason: s3, text: Ts(r3, i3) || F(`ui.root.songRefine`) }, () => d3(1)));
      return;
    }
    if (c2.song) {
      let n3 = c2.ob === `level` ? F(`ui.root.songLocked`, { realm: z.realm(nt(63).realm) }) : c2.ob === `quest` ? F(`ui.root.songWhy.quest`) : c2.ob === `gate` ? F(`ui.root.songWhy.gate`, { n: lr.filter((e5) => c2.gates[e5] < Yn[e5]).length }) : c2.ob === `paid` ? F(`ui.root.songWhy.paid`, { p: c2.payPct }) : void 0, { mats: r3, acts: i3 } = Kl(e4, t2);
      n3 ? Ul(r3, t2, `padlock`, n3) : r3.add(Y(t2, `${F(`ui.root.songPay`)} ${c2.payPct}%`, { w: `b`, lay: { shrink: 0 } })), (!L.narrow || L.short) && i3.add(kc(t2));
      let a3 = i3.add(new J(t2, {}, { size: L.ctl, variant: `soft`, busy: m2.at(`pay`), disabled: _2() || !c2.payAll.length, reason: _2() ? F(`ui.kit.loadLate`) : c2.payAll.length ? void 0 : () => F(`ui.root.songPayNone`), text: F(`ui.root.songPayAll`) }, () => Ot2(a3))), o3 = i3.add(new J(t2, {}, { size: L.ctl, variant: `primary`, icon: `song-can`, busy: m2.at(`open`), disabled: _2() || c2.ob !== null, reason: _2() ? F(`ui.kit.loadLate`) : n3 ? () => n3 : void 0, text: F(`ui.root.songOpenBtn`) }, () => ye2(`song`, o3)));
      return;
    }
    if (c2.level < 63) {
      Ul(e4, t2, `padlock`, F(`ui.root.songLocked`, { realm: z.realm(nt(63).realm) })), e4.add(zl(t2));
      return;
    }
    if (!c2.chain[0]) {
      Ul(e4, t2, `padlock`, F(`ui.root.songMeet`)), e4.add(new J(t2, {}, { size: L.ctl, variant: `soft`, icon: `compass`, text: F(`ui.kit.goThere`) }, () => Ct2(() => la(`thienCoTu`))));
      return;
    }
    Ul(e4, t2, c2.repick === void 0 ? `song-can` : `padlock`, c2.repick === void 0 ? F(`ui.root.songPickHint`) : F(`ui.root.songRepick`));
  }
  function Ot2(t2) {
    if (_2()) return;
    let n2 = c2.payAll, r3 = JSON.stringify(R.root?.song), i3 = jo(e3.w.scene, go(t2), { icon: `treasure-pavilion`, title: F(`ui.root.songPayAllConfirm`), confirmLabel: F(`ui.root.songPayAll`), body: (e4, t3) => {
      let r4 = e4.add(new fs(t3, {}, 6, 6));
      for (let e5 of n2) r4.add(e5.id === `lt` ? Hl(t3, { cur: `linhThach`, have: e5.n, need: e5.n }) : Hl(t3, { item: e5.id, have: e5.n, need: e5.n }));
    }, onconfirm: () => {
      _2() || (m2.run(() => B(`rootSongPay`, { id: `*`, n: 1 }), { key: `pay`, until: () => JSON.stringify(R.root?.song) !== r3 }), ho(i3));
    } });
  }
  function kt2() {
    if (Te2?.c.active) {
      let t2 = JSON.stringify([Oi.locale, r2.sub, Ce2()]);
      Te2.sig !== t2 && (Te2.sig = t2, Te2.clear(), De2(Te2, e3.r));
    }
    if (Ee2?.c.active) {
      let t2 = X() && r2.sub === `refine` && l2() && c2.has && !!c2.root, n2 = JSON.stringify([Oi.locale, t2, c2.own, c2.bonus]);
      Ee2.sig !== n2 && (Ee2.sig = n2, Ee2.clear(), Ee2.shown = t2, t2 && Ee2.add(_e2(e3.r, { pad: [0, 0, Z(e3.r, 4), 0], gap: Z(e3.r, 4) })));
    }
    if (v2 && c2.root) {
      if (c2.el !== x2) {
        let t2 = x2;
        x2 = c2.el, b2?.update(`${x2}|0`), b2 && t2 && !wa() && (b2.c.setAlpha(0), e3.w.scene.tweens.add({ targets: b2.c, alpha: 1, duration: Ta.pop }));
      }
      At2(), An.forEach((e4, t2) => {
        let n2 = e4 === c2.own, i3 = n2 ? c2.pure : e4 === c2.sub ? c2.subPure : -1, a3 = i3 >= 0;
        y2[t2]?.set({ name: le2(e4), color: ue2(e4), on: a3, tier: a3 ? i3 >= 90 ? 3 : i3 >= 60 ? 2 : 1 : 0, segs: a3 ? 10 : 0, lit: a3 ? Math.floor(i3 / 10) : 0, sel: e4 === c2.el && r2.sub !== `song`, label: a3 ? `${le2(e4)} · ${i3}%` : le2(e4), pulse: n2 ? re2 : 0 });
      });
      {
        let [t2, n2] = Lt2;
        if (a2() && !X() && t2 - v2 <= 4 && n2 - v2 > 4) {
          let t3 = Z(e3.r, r2.sub === `awake` ? 56 : -16);
          An.forEach((e4, n3) => {
            let r3 = Oc(n3);
            y2[n3]?.at(r3.x / 100 * v2, r3.y / 100 * v2 + t3);
          });
        }
      }
      if (l2() && ce2.length) {
        let [e4, t2] = Lt2, n2 = (e4 - v2) / 2, r3 = (t2 - v2) / 2, i3 = e4 > t2 ? cp : lp, a3 = An.indexOf(c2.own);
        y2[a3]?.at(i3[0][0] * e4 - n2, i3[0][1] * t2 - r3), ce2.forEach((a4, o4) => {
          let s4 = i3[1 + o4], c3 = a4.lay.w ?? 0;
          a4.lay.abs = { x: Math.round(s4[0] * e4 - n2 - c3 / 2), y: Math.round(s4[1] * t2 - r3 - c3 / 2) };
        });
        let o3 = c2.sub ? An.indexOf(c2.sub) : -1, s3 = i3[1 + ce2.length];
        o3 >= 0 && s3 && y2[o3]?.at(s3[0] * e4 - n2, s3[1] * t2 - r3);
      }
      if (k2 && (k2.count = pa(R) || c2.subCan), O2?.set({ variant: r2.sub === `song` ? `primary` : `soft` }), A2 && (A2.text = F(`ui.root.sub.song`)), S2 && C2 && w2) {
        let t2 = !a2() || r2.sub === `refine` ? `` : r2.sub === `react` ? F(`ui.root.reactTitle`) : r2.sub === `awake` ? F(`ui.root.awakeTitle`) : r2.sub === `mutate` ? F(`ui.root.mutateTitle`) : F(`ui.root.songTitle`), n2 = (r2.sub === `react` ? c2.pv : c2.root) ?? c2.root;
        C2.text = t2 || ea(c2.pv ?? c2.root), w2.text = t2 ? `${ea(n2)} · ${F(`ui.root.markTag`, { label: z.mark(N(n2)) })}` : c2.mark ? `${F(`ui.root.markTag`, { label: z.mark(c2.mark) })}${c2.has ? `` : ` · ${F(`ui.root.preview`)}`}` : ``, w2.shown = !!w2.text, S2.shown = true, S2.measure();
        let [i3, o3] = Lt2, s3 = !L.short && (i3 - v2 > 4 || o3 - v2 > 4);
        if (s3) {
          S2.lay.align = `start`, S2.shown = true, S2.measure(), S2.lay.abs = { x: Math.round(-(i3 - v2) / 2 + Z(e3.r, X() ? 10 : 16)), y: Math.round(-(o3 - v2) / 2 + Z(e3.r, X() ? 6 : 14)) };
          let n3 = Q(e3.r, X() ? t2 ? 15 : 16.5 : 31), r3 = Q(e3.r, X() ? 11.5 : 20.5);
          if (C2.style({ px: n3, weight: 900 }), w2.style({ px: r3, weight: 800 }), X() && y2[0]) {
            let t3 = i3 / 2 - y2[0].B * 0.62 - Z(e3.r, 14);
            lo(C2, n3, t3, 0.7), lo(w2, r3, t3, 0.7);
          } else if (!X()) {
            let t3 = i3 - Z(e3.r, 32);
            lo(C2, n3, t3, 0.6), lo(w2, r3, t3, 0.6);
          }
          S2.measure();
        }
        let l3 = v2 * 0.97 - S2.mh, u3 = Math.max(...y2.map((e4, t3) => Oc(t3).y / 100 * v2 + e4.B / 2 + 8));
        S2.shown = (s3 || l3 >= u3 + 6) && !(X() && a2() && r2.sub === `awake`), s3 || (S2.lay.abs = { x: (v2 - S2.mw) / 2, y: l3 }), s3 && jt2(i3, o3);
      }
    }
  }
  function At2() {
    if (!b2?.c.active) return;
    let [t2, n2] = Lt2, r3 = (t2 - v2) / 2, i3 = (n2 - v2) / 2, a3 = t2 > n2, o3 = Math.min(n2 * (a3 ? 0.6 : 0.46), t2 * (a3 ? 0.66 : 0.62) / 0.82), s3 = o3 * 0.82, u3 = t2 * (a3 ? 0.53 : 0.6) - s3 / 2, d3 = n2 * (a3 ? 0.76 : 0.7), f3 = l2() ? y2[An.indexOf(c2.own)] : void 0;
    if (f3) {
      let n3 = (a3 ? cp : lp)[0][0] * t2 + f3.B * 0.62 + Z(e3.r, 4), r4 = t2 - Z(e3.r, 8);
      u3 < n3 && (u3 = n3, u3 + s3 > r4 && (s3 = Math.max(0, r4 - u3), o3 = s3 / 0.82));
    }
    b2.lay.w = Math.round(s3), b2.lay.h = Math.round(o3), b2.lay.abs = { x: Math.round(u3 - r3), y: Math.round(d3 - o3 - i3) }, b2.update(`${x2}|${Math.round(s3)}x${Math.round(o3)}`);
  }
  function jt2(t2, n2) {
    let i3 = e3.r, a3 = (t2 - v2) / 2, o3 = (n2 - v2) / 2, s3 = r2.sub === `song` && !!c2.song && !c2.sub && c2.ob === `paid`, u3 = r2.sub === `awake` && !!c2.root, d3 = r2.sub === `mutate` && !!c2.root, f3 = r2.sub === `refine` && l2() && c2.has, p3 = JSON.stringify([Oi.locale, r2.sub, c2.awake, c2.payPct, s3, u3, !!Se2(`awake`), t2, n2, d3 && ea(c2.root), f3]);
    if (M2?.c.active && te2 !== p3 && (M2.clear(), s3 ? M2.add(Jl(i3, 19, F(`ui.root.songWhy.paid`, { p: c2.payPct }), { weight: 800, sw: 2.4 })) : d3 && c2.root ? (M2.lay.gap = Z(i3, 2), M2.add(Jl(i3, 24, ea(c2.root), { weight: 900, sw: 3 })), M2.add(Jl(i3, 18.5, F(`ui.root.markTag`, { label: z.mark(N(c2.root)) }), { weight: 800, sw: 2.4 }))) : M2.lay.gap = Z(i3, 12), M2.measure(), M2.lay.abs = { x: Math.round((t2 - M2.mw) / 2 - a3), y: Math.round((d3 ? n2 - Z(i3, 145) : n2 - Z(i3, 26) - M2.mh / 2) - o3) }), P2?.c.active && te2 !== p3 && (P2.clear(), u3 && S2)) {
      P2.lay.align = `center`;
      let e4 = P2.add(new W(i3, { dir: `row`, gap: Z(i3, 6) }));
      _n.forEach((t3, n3) => e4.add(new q(i3, {}, { px: Z(i3, 30), weight: 700, color: n3 < c2.awake ? H.gold400 : mp, halo: n3 < c2.awake ? H.gold800 : hp, stroke: 2.5, shadowY: 0 }, 1.1, 0, `★`))), P2.add(Jl(i3, 17, F(`ui.root.awakeStars`, { n: c2.awake }), { weight: 800, sw: 2.2 })), P2.measure(), P2.lay.abs = { x: S2.lay.abs?.x ?? 0, y: Math.round((S2.lay.abs?.y ?? 0) + S2.mh + Z(i3, 14)) };
    }
    te2 = p3;
  }
  function Mt2() {
    let t2 = An.indexOf(c2.own), n2 = y2[t2];
    if (!n2 || !T2 || wa()) return;
    let r3 = T2.add(new q(e3.r, {}, { px: e3.r.fs(`sm`), weight: 900, color: G.up }, 1.2, 0, `+${ie2}%`));
    r3.measure();
    let i3 = n2.lay.abs ?? {}, a3 = (i3.x ?? 0) + n2.B / 2 - r3.mw / 2, o3 = (i3.y ?? 0) + n2.B / 2 - n2.S * 0.75 - r3.mh / 2;
    r3.lay.abs = { x: a3, y: o3 }, e3.r.dirty();
    let s3 = { f: 0 }, l3 = e3.w.scene.tweens.add({ targets: s3, f: 1, duration: 1100, ease: `Cubic.easeOut`, onUpdate: () => {
      if (!r3.c.active) return void l3.remove();
      let t3 = s3.f;
      r3.lay.dy = t3 < 0.2 ? 6 - 50 * t3 : -4 - 32.5 * (t3 - 0.2), r3.c.setAlpha(t3 < 0.2 ? t3 / 0.2 : 1 - (t3 - 0.2) / 0.8), e3.r.dirty();
    }, onComplete: () => {
      r3.c.active && r3.parent?.remove(r3);
    } });
  }
  function Nt2(e4, t2) {
    let n2 = [z.item(ur(c2.own)), c2.phach, c2.c.phach], r3 = [F(`ui.money.linhThach`), c2.linh, c2.c.linhThach], i3 = X(), a3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: ((e5, n3) => Z(t2, i3 ? n3 : e5))(12, 8), grow: 1, pad: [0, 0, i3 ? 0 : Z(t2, 26), 0] })), o3 = l2() && c2.phach < c2.c.phach;
    if (l2() && !L.narrow && (qe2(a3, t2), a3.lay.gap = Z(t2, 26), o3)) return Je2(a3, t2);
    let s3 = i3 ? a3.add(new W(t2, { dir: `row`, align: `center`, justify: `between`, gap: Z(t2, 12), pad: [0, Z(t2, 10)] })) : a3;
    (!l2() || L.narrow) && Pt2(s3, t2, i3);
    let u3 = Ts(n2, r3);
    if (o3) return Je2(a3, t2);
    u3 && a3.add(new W(t2, { dir: `row`, justify: `center` })).add(new q(t2, {}, { px: Q(t2, i3 ? 12.5 : 19.5), weight: 800, color: G.down }, 1.2, 0, u3)), Ft2(a3, t2, n2, r3);
  }
  function Pt2(t2, n2, r3) {
    let i3 = { ic: [36, 28], name: [18, 12.3], val: [19.5, 13.5], plus: [30, 18], plusPx: [24, 11], vgap: [4, 6] };
    t2.add(Re2(eu(n2, e3.w.scene, { item: ur(c2.own), have: c2.phach, need: c2.c.phach, slash: true, line: true }, i3), Be2)), r3 && t2.add(new U(n2, { w: 1.5, h: Z(n2, 30) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), t2.add(eu(n2, e3.w.scene, { cur: `linhThach`, have: c2.linh, need: c2.c.linhThach, slash: true, line: true }, i3));
  }
  function Ft2(e4, t2, n2, r3) {
    let i3 = X(), a3 = (e5, n3) => Z(t2, i3 ? n3 : e5), o3 = xl(), s3 = _2() ? F(`ui.kit.loadLate`) : c2.can ? void 0 : Zl(Ma(n2, r3)), l3 = up(c2.own), u3 = l3.n > 1, d3 = e4.add(new W(t2, { dir: `row`, align: `center`, justify: i3 ? u3 ? `between` : `center` : `end`, gap: o3 ? Z(t2, 10) : a3(12, 10) }));
    if (u3) {
      let e5 = d3.add(new J(t2, {}, { variant: `line`, size: `lg`, busy: p2.at(`bulk:${l3.n}`), disabled: _2() || !c2.can, reason: s3, text: F(`ui.root.refineN`, { n: l3.n }), dims: { h: a3(54, 44), minW: o3 ? 0 : a3(140, 132) }, px: Q(t2, i3 ? 14 : 21) }, () => zt2(c2.own, e5, false, (e6) => ge2(e6))));
      gl.add(e5), It2.push([e5, a3(54, 44)]);
    }
    let f3 = d3.add(Tl(t2, { text: c2.has ? F(`ui.root.refine`) : F(`ui.root.refineOwn`, { el: le2(c2.own) }), busy: p2.at(1), disabled: _2() || !c2.can, reason: s3, costs: [{ item: ur(c2.own), have: c2.phach, need: c2.c.phach }, { cur: `linhThach`, have: c2.linh, need: c2.c.linhThach }] }, () => ge2(), { w: [o3 ? 0 : 226, 186], h: [64, 45], px: [21, 14.5], cpx: [19, 12.5], ic: [24, 15] }));
    As(f3, `lcRefine`, () => c2.can && !_2());
  }
  let It2 = [], Lt2 = [0, 0];
  function Rt2(t2, n2) {
    if (c2.lock) return sl(t2, n2, c2.lock);
    if (c2.pure < c2.cap) {
      let r3 = [z.item(ur(c2.own)), c2.phach, c2.c.phach], i3 = [F(`ui.money.linhThach`), c2.linh, c2.c.linhThach], { mats: a3, acts: o3 } = Kl(t2, n2), s3 = l2() && c2.phach < c2.c.phach;
      if (a3.add(Hl(n2, { item: ur(c2.own), have: c2.phach, need: c2.c.phach, go: s3 ? void 0 : Il, goLabel: F(`ui.kit.goFind`), bare: c2.has && ql() })), a3.add(Hl(n2, { cur: `linhThach`, have: c2.linh, need: c2.c.linhThach })), (!L.narrow || L.short) && o3.add(kc(n2)), s3) {
        As(o3.add(gu(n2, e3.w.scene, du(ur(c2.own), Be2), L.ctl)), `lcFind`);
        return;
      }
      let u3 = _2() ? F(`ui.kit.loadLate`) : c2.can ? void 0 : Zl(Ma(r3, i3)), d3 = up(c2.own);
      if (d3.n > 1) {
        let e4 = o3.add(new J(n2, {}, { size: L.ctl, variant: `cream`, busy: p2.at(`bulk:${d3.n}`), disabled: _2() || !c2.can, reason: u3, text: F(`ui.root.refineN`, { n: d3.n }) }, () => zt2(c2.own, e4, false, (e5) => ge2(e5, `bulk:${e5}`))));
        L.narrow || (au(e4, n2), e4.lay.minW = 120);
      }
      let f3 = o3.add(new J(n2, {}, { size: L.ctl, variant: `success`, icon: `upgrade`, busy: p2.at(1), disabled: _2() || !c2.can, reason: u3, text: Ts(r3, i3) || (c2.has ? F(`ui.root.refine`) : F(`ui.root.refineOwn`, { el: le2(c2.own) })) }, () => ge2()));
      As(f3, `lcRefine`, () => c2.can && !_2());
      return;
    }
    Ul(t2, n2, c2.pure >= 100 ? `check-mark` : `padlock`, c2.pure >= 100 ? F(`ui.root.capped100`) : F(`ui.root.capped`)), c2.pure < 100 ? t2.add(zl(n2)) : c2.step && t2.add(new J(n2, {}, { size: L.ctl, variant: `soft`, icon: `sparkles`, text: F(`ui.root.sub.awake`) }, () => {
      r2.sub = `awake`, de2();
    }));
  }
  function zt2(t2, n2, r3, i3) {
    if (_2() || !R.root) return;
    let a3 = R.root, o3 = up(t2), s3 = { ...a3, pure: { ...a3.pure, [t2]: o3.to } }, c3 = r3 ? m2 : p2, l3 = r3 ? hr(a3) : N(a3), u3 = r3 ? hr(s3) : N(s3);
    Gl(e3.w.scene, go(n2), { title: `${F(r3 ? `ui.root.songSubLabel` : `ui.root.open`)} · ${z.element(t2)}`, icon: `linh-can`, from: F(`ui.root.tierAt`, { p: o3.from }), to: F(`ui.root.tierAt`, { p: o3.to }), n: o3.n, action: F(`ui.root.refineN`, { n: o3.n }), pending: c3, costs: [{ item: ur(t2), have: Fi(ur(t2)), need: o3.phach }, { cur: `linhThach`, have: R.linhThach ?? 0, need: o3.linh }], gains: [...r3 ? [] : [{ icon: rs.dmgPct, label: F(`ui.root.skillBonus`), value: bs(se(a3)), next: bs(se(s3)) }], ...l3 && u3 ? [{ icon: `sparkles`, label: F(`ui.root.awakeChance`), value: Ss(l3.chance * (r3 ? 1 : Wn(a3))), next: Ss(u3.chance * (r3 ? 1 : Wn(s3))) }] : []], notes: On.flatMap((e4, n3) => e4 <= o3.from || e4 > o3.to ? [] : [{ label: F(`ui.root.tierAt`, { p: e4 }), text: r3 ? oc($n(t2, n3), Tn[fr(E(a3), t2)].talent) : Fa(t2, n3, a3.variant) }]), valid: () => {
      let e4 = R.root;
      return !!e4 && (r3 ? D(e4) : E(e4)) === t2 && j(e4, t2) === o3.from && pr(e4, t2, R.realm ?? 0) >= o3.to && Fi(ur(t2)) >= o3.phach && (R.linhThach ?? 0) >= o3.linh && !Ca(`rootRefine`) && !h2.on && !g2.on && !(r3 ? p2.on : m2.on);
    }, run: () => i3(o3.n) });
  }
  function Bt2() {
    kt2();
    let t2 = JSON.stringify([Oi.locale, c2.root, c2.el, r2.sub, r2.kinds, p2.on, m2.on, h2.on, h2.key, g2.on, g2.key, c2.level, R.quests?.active[mr[1]], c2.phach, Vl(c2.linh, c2.c?.linhThach, c2.step?.linhThach, c2.subC?.linhThach), c2.payAll, c2.dich, c2.hon, c2.tower, c2.realm, c2.swaps, c2.lock, c2.gates, c2.chain, c2.subPhach, Fi(Mn), c2.song && Object.keys(sr(c2.song.el)).map((e4) => Fi(e4))]);
    Oe2.sync(t2, t2, `${fe2()}:${c2.el}:${r2.sub}:${r2.kinds ?? ``}`);
    let n2 = vt2(), i3 = c2.root ? n2 ? X() ? n2 : null : r2.sub === `song` ? Dt2 : r2.sub === `react` ? null : r2.sub === `awake` ? c2.step ? ut2 : null : r2.sub === `mutate` ? c2.mb === `done` || c2.mb === `noVariant` ? null : dt2 : !L.narrow && !c2.lock && c2.repick === void 0 && c2.pure < c2.cap ? null : X() && !c2.lock && c2.repick === void 0 && c2.pure < c2.cap ? Nt2 : c2.lock || c2.repick === void 0 ? Rt2 : null : null;
    It2.length = 0, e3.big = r2.sub === `song` ? 36 : 0, e3.setFoot(JSON.stringify([t2, r2.sub, c2.can, p2.on, m2.on, m2.key]), i3);
    for (let [e4, t3] of It2) e4.c.active && (e4.lay.h = t3);
  }
  e3.watch(() => {
    let e4 = dp(r2);
    p2.on, m2.on, h2.on, h2.key, g2.on, g2.key;
    let n2 = false;
    ae2.el === e4.own && e4.pure > ae2.p && (ie2 = e4.pure - ae2.p, re2++, n2 = true), ae2 = { el: e4.own, p: e4.pure }, oe2 && oe2 !== e4.own ? (r2.picked = null, c2 = t(() => dp(r2))) : c2 = e4, oe2 = e4.own, t(() => {
      Bt2(), n2 && Mt2();
    });
  });
}
var vp = { kim: `core`, moc: `ho`, thuy: `thuat`, hoa: `sat`, tho: `tho` }, yp = (e3) => lt[Bt[e3].id].color ?? H.gold500, bp = (e3) => X() ? { cy: 62, ring: 30.6, disc: 0.336, medal: 0.16 } : e3 ? { cy: 57, ring: 38.5, disc: 0.5, medal: 0.216 } : { cy: L.short ? 46 : 40, ring: 32, disc: 0.37, medal: 0.19 }, xp = 50, Sp = [`maxHpPct`, `patkPct`, `matkPct`], Cp = { big: [31, 18.8], sub: [20.5, 13], fx: [16.4, 11.5] };
function wp(e3, t2) {
  let n2 = lt[Bt[e3].id], r2 = n2.mods ?? {}, i2 = Object.entries(r2).filter(([, e4]) => e4).map(([e4, n3]) => Na(e4, n3 * t2)), a2 = e3 === `moc` ? F(`ui.dv.fx.moc`, { p: ki(Math.round((n2.hot ?? 0) * t2 * 1e3) / 10) }) : e3 === `hoa` ? F(`ui.dv.fx.hoa`, { n: t2 }) : i2.join(` · `);
  return F(Bt[e3].to === `allies` ? `ui.dv.toAlly` : `ui.dv.toFoe`, { fx: a2 });
}
var Tp = (e3) => e3.k === `atk` ? F(`ui.lt.ph.atk`) : Aa(e3.k), Ep = (e3) => V(e3.k === `atk` ? `patkPct` : e3.k, en(e3)), Dp = (e3) => ln({ el: `kim`, lv: e3, br: 0, van: [] });
function Op(e3) {
  let t2 = R.dv, n2 = $i(R), r2 = R.realm ?? 0, i2 = R.root ? E(R.root) : `kim`, a2 = D(R.root), o2 = t2?.el ?? i2, s2 = e3.view ?? o2, c2 = t2?.lv ?? 0, l2 = t2?.br ?? 0, u2 = Mt(l2), d2 = Math.min(u2, c2 + rn), f2 = t2 ? $t(t2) === null ? `brk` : `up` : `none`, p2 = Zt(c2, n2), m2 = Fi(ot), h2 = R.linhThach ?? 0, g2 = f2 === `up` && m2 >= p2.stone && h2 >= p2.linhThach, _2 = 0, v2 = 0, y2 = 0;
  if (f2 === `up`) for (let e4 = c2; e4 < d2; e4++) {
    let t3 = Zt(e4, n2);
    if (v2 + t3.stone > m2 || y2 + t3.linhThach > h2) break;
    v2 += t3.stone, y2 += t3.linhThach, _2++;
  }
  let b2 = Fi(Xe), x2 = It[Math.min(l2, 3)], S2 = !!t2 && t2.free !== Ce(Li()), C2 = Fi(Ct), w2 = Math.max(0, At(e3.locks.length) - +!!S2), T2 = nn(t2, e3.locks), O2 = Ht(c2), k2 = Math.min(l2, 4);
  return { dv: t2, lvl: n2, realm: r2, rec: i2, sub: a2, el: o2, view: s2, lv: c2, br: l2, tier: u2, top: d2, state: f2, c: p2, stone: m2, linh: h2, canUp: g2, ups: _2, chau: b2, needChau: x2, free: S2, vanStone: C2, washNeed: w2, wb: T2, canWash: !T2 && C2 >= w2, stacks: O2, radius: sn[k2], dur: qt[k2], phu: Fi(pe), onBar: (R.hotbar ?? []).some((e4) => e4?.t === `skill` && e4.id === `daoVuc`), lock: Ca(`dvUp`) };
}
function kp(e3) {
  e3.big = 36, e3.bodyScroll = true;
  let n2 = { mode: t(() => R.dv ? R.dv.pend ? `van` : `up` : `el`), view: null, locks: [] }, r2 = t(() => Op(n2)), i2 = e3.pending(), a2 = e3.pending(), o2 = e3.pending(), s2 = e3.pending(), c2 = () => i2.on || a2.on || o2.on || s2.on, l2 = () => c2() ? F(`ui.kit.loadLate`) : void 0, u2 = 0, d2 = 0, f2 = -1, p2 = -1, m2 = null, h2 = [], g2 = 0, _2 = null, v2 = () => n2.mode === `el` ? r2.view : r2.el, y2 = () => {
    r2 = t(() => Op(n2)), ge2();
  }, b2 = (e4) => {
    if (!r2.dv && e4 !== `el`) {
      n2.mode = `el`, Ji.hint = F(`ui.dv.pickFirst`), y2();
      return;
    }
    n2.mode = e4, y2();
  }, x2 = (e4) => {
    n2.view = e4, n2.mode = `el`, y2();
  };
  e3.w.scene.data.set(`dv`, { mode: (e4, t2) => {
    t2 && (n2.view = t2), b2(e4);
  } });
  let S2 = Vs({ mods: () => R.dv ? ln(R.dv) : {}, main: () => ({ lv: R.dv?.lv ?? 0, br: R.dv?.br ?? 0 }), key: () => n2.mode, headOf: (e4, t2) => t2.br > e4.br || t2.lv > e4.lv ? F(`ui.dv.headUp`, { n: t2.br + 1, max: 5, lv: t2.lv }) : `` }), C2 = (e4) => new pc(e4, { icon: ia.daoVuc, what: fc(`daoVuc`), total: Ms(`daoVuc`), sys: `daoVuc` }), w2 = (e4) => {
    if (c2() || r2.lock || !r2.dv) return;
    let t2 = r2.lv;
    i2.run(() => {
      S2.arm(), B(`dvUp`, e4 ? { n: e4 } : {});
    }, { key: e4 ?? 1, until: () => (R.dv?.lv ?? 0) !== t2, then: S2.then });
  }, T2 = () => {
    if (c2() || r2.lock) return;
    let e4 = [...n2.locks];
    a2.run(() => B(`dvWash`, { locks: e4 }), { key: `wash`, until: () => !!R.dv?.pend });
  }, E2 = (e4) => {
    c2() || r2.lock || !r2.dv?.pend || a2.run(() => {
      S2.arm(), B(`dvKeep`, { keep: e4 });
    }, { key: `keep:${e4}`, until: () => !R.dv?.pend, then: S2.then });
  }, D2 = () => {
    if (c2() || r2.lock) return;
    let e4 = r2.br;
    o2.run(() => {
      S2.arm(), B(`dvBreak`, {});
    }, { key: `brk`, until: () => (R.dv?.br ?? 0) !== e4, then: S2.then });
  }, O2 = (e4, t2) => {
    let n3 = R.dv?.el, r3 = R.dv?.el2 ?? null;
    s2.run(() => B(`dvPick`, t2 === void 0 ? { el: e4 } : { el: e4, el2: t2 }), { key: `pick:${e4}:${t2}`, until: () => R.dv?.el === e4 && (t2 === void 0 || (R.dv?.el2 ?? null) === t2) && (R.dv?.el !== n3 || (R.dv?.el2 ?? null) !== r3 || !n3) });
  }, k2 = () => {
    let e4 = (R.hotbar ?? []).findIndex((e5) => !e5);
    if (e4 < 0 || e4 >= 12) {
      Ji.skillTab = `bar`, qi(`skills`, true);
      return;
    }
    B(`hotbar`, { slot: e4, entry: { t: `skill`, id: Qt } });
  }, ee2 = () => {
    let e4 = tn.slice(1).map((e5, t2) => `${z.rarity(t2 + 1)} ${ki(e5)}`).join(` · `);
    return n2.mode === `van` && r2.dv ? [[va(r2.el), F(`ui.dv.how.van`, { pity: 40, q: z.rarity(5) })], F(`ui.dv.odds`, { odds: e4 })] : n2.mode === `up` && r2.dv ? [[va(r2.el), F(`ui.dv.how.up`, { step: 18, slot: 10, gate: 72, knee: 90, stacks: Ht(90) })], [va(r2.el), F(`ui.dv.skillRow`, { r: I(r2.radius), s: I(r2.dur / 1e3), n: r2.stacks, cd: I(Yt / 1e3) })]] : [[`yin-yang`, F(`ui.dv.how.el`)]];
  }, A2 = (e4, t2) => {
    let i3 = [[`up`, F(`ui.dv.mode.up`), { icon: ze.vucThach?.icon ?? `upgrade`, badge: r2.canUp || r2.state === `brk` && r2.chau >= r2.needChau, dim: !r2.dv }], [`van`, F(`ui.dv.mode.van`), { icon: ze.vucVanThach?.icon ?? `scroll-unfurled`, badge: !!r2.dv?.pend || r2.free && !!r2.dv?.van.length, dim: !r2.dv }], [`el`, F(`ui.dv.mode.el`), { icon: `yin-yang`, badge: !r2.dv }]], a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, X() ? 8 : 12) }));
    a3.add(Nl(t2, i3, n2.mode, b2)), L.short && a3.add(new Lo(t2, { shrink: 0 }, () => F(`ui.dv.mode.${n2.mode}`), ee2, Z(t2, 37)));
  };
  function j2(e4, t2) {
    if (r2.br < 4) {
      let n4 = r2.state === `brk` ? 18 : r2.lv - r2.br * 18, i4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, X() ? 10 : 14), pad: [Z(t2, X() ? 2 : 4), 0, 0, 0] }));
      i4.add(new ms(t2, { grow: 1, h: Z(t2, X() ? 13 : 12) }, n4, 18, true));
      let a4 = { px: Q(t2, X() ? 13.5 : 15), weight: 800 }, o4 = i4.add(new W(t2, { dir: `row`, align: `center`, gap: 0, shrink: 0 }));
      o4.add(new q(t2, {}, { ...a4, color: Za(n4, 18, false) }, 1.15, 0, `${n4}`)), o4.add(new q(t2, {}, { ...a4, color: G.sub }, 1.15, 0, `/18`));
    }
    r2.state === `brk` && e4.add(jc(t2, F(`ui.dv.breakGain`, { n: r2.br + 2 }))), e4.add(S2.strip(t2));
    let n3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 6 : 8) })), i3 = Cl(t2);
    if (r2.state === `brk`) {
      let e5 = r2.br + 1;
      n3.add(new rc(t2, {}, { icon: `expand`, emphasis: true, label: F(`ui.dv.radius`), value: F(`ui.dv.unitO`, { n: I(sn[r2.br]) }), next: F(`ui.dv.unitO`, { n: I(sn[e5]) }), px: i3 })), n3.add(new rc(t2, {}, { icon: `stopwatch`, emphasis: true, label: F(`ui.dv.dur`), value: F(`ui.dv.unitS`, { n: I(qt[r2.br] / 1e3) }), next: F(`ui.dv.unitS`, { n: I(qt[e5] / 1e3) }), px: i3 })), e5 < 4 && n3.add(new rc(t2, {}, { icon: `upgrade`, emphasis: true, label: F(`ui.dv.lvTop`), value: I(Mt(r2.br)), next: I(Mt(e5)), px: i3 }));
    } else {
      let e5 = Dp(r2.lv), a4 = r2.state === `up` ? Dp(r2.lv + 1) : null;
      for (let r3 of Sp) {
        let o4 = a4 ? (a4[r3] ?? 0) - (e5[r3] ?? 0) : 0;
        S2.row(r3, n3.add(new rc(t2, {}, { icon: rs[r3] ?? rs[r3.replace(/Pct$/, ``)], emphasis: true, label: Aa(r3), value: V(r3, e5[r3] ?? 0), inc: o4 > 0 ? V(r3, o4) : void 0, tip: () => ns(r3), px: i3 })));
      }
    }
    r2.onBar || e4.add(new W(t2, { dir: `row`, justify: `end` })).add(new J(t2, {}, { size: L.row, variant: `line`, icon: `plus`, text: F(`ui.dv.barAdd`) }, k2));
    let a3 = jt(r2.lv), o3 = a3 < 9 ? a3 * 10 + 1 : 0, s3 = r2.state === `brk` && r2.chau < r2.needChau;
    o3 && !s3 && (r2.state === `brk` || o3 <= r2.top) ? tu(e4, t2, `scroll-unfurled`, F(`ui.dv.next.slot`, { lv: o3, n: a3 + 1 })) : r2.state === `up` && r2.br < 4 && tu(e4, t2, `sparkles`, F(`ui.dv.next.break`, { lv: r2.tier, n: r2.br + 2, k: It[r2.br] })), s3 && kl(e4, t2, Xe);
  }
  function M2(e4, t2) {
    let i3 = r2.dv, a3 = i3.pend, o3 = i3.van.length;
    if (!o3) {
      e4.add(Y(t2, F(`ui.dv.van.none`), { fs: `sm`, c: G.body, wrap: true }));
      return;
    }
    e4.add(S2.strip(t2));
    let s3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 2 : 6), pad: [Z(t2, X() ? 0 : 8), 0, 0, 0] })), u3 = (e5, n3) => Q(t2, L.narrow ? n3 : e5), d3 = (e5) => new q(t2, { shrink: 0, minW: Z(t2, L.narrow ? 30 : 40) }, { px: u3(22, 14), weight: 800, color: G.body }, 1.15, 0, F(`ui.dv.van.slot`, { n: e5 + 1 })), f3 = (e5) => {
      let n3 = new So(t2, { shrink: 0, pad: [Z(t2, X() ? 1 : 3), Z(t2, X() ? 7 : 12)] }, { text: z.rarity(e5.q), color: (_t[e5.q] ?? _t[0]).color, solid: true });
      return n3.tx.style({ px: u3(18, 11) }), n3;
    }, p3 = Z(t2, X() ? 30 : o3 <= 5 ? 46 : 40), m3 = (e5, i4) => {
      let a4 = s3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, (L.narrow, 10)), minH: p3 }));
      a4.add(d3(i4)), a4.add(new W(t2, { minW: Z(t2, L.narrow ? 44 : 64), shrink: 0, dir: `row` })).add(f3(e5)), a4.add(new q(t2, { grow: 1, shrink: 1 }, { px: u3(20, 14), weight: 700, color: G.title }, 1.15, 0, Tp(e5))), a4.add(new q(t2, { shrink: 0 }, { px: u3(23, 14.5), weight: 800, color: G.title }, 1.15, 0, Ep(e5)));
      let m4 = n2.locks.includes(i4), h4 = !m4 && n2.locks.length >= o3 - 1, g3 = a4.add(new J(t2, {}, { size: L.row, variant: `line`, icon: m4 ? `padlock` : `padlock-open`, selected: m4, tip: F(m4 ? `ui.lt.ph.locked` : `ui.lt.ph.lock`), disabled: c2() || !!r2.lock || h4, reason: r2.lock || l2() || (h4 ? F(`ui.dv.lockMax`) : void 0), dims: { h: Z(t2, X() ? 22 : 36), w: Z(t2, X() ? 24 : 38), pad: [0, 0] } }, () => {
        n2.locks = m4 ? n2.locks.filter((e6) => e6 !== i4) : [...n2.locks, i4].sort((e6, t3) => e6 - t3), y2();
      }));
      g3.icon.lay.w = g3.icon.lay.h = Z(t2, X() ? 15 : 24);
    };
    if (a3) {
      let n3 = Z(t2, L.narrow ? 8 : 14), r3 = Z(t2, L.narrow ? 16 : 26), c3 = s3.add(new W(t2, { dir: `row`, align: `center`, gap: n3, pad: [0, 4] }));
      c3.add(new W(t2, { minW: Z(t2, L.narrow ? 30 : 40), shrink: 0 }));
      for (let [e5, n4] of [[`ui.dv.van.old`, 1], [``, 0], [`ui.dv.van.new`, 1]]) {
        if (!n4) {
          c3.add(new W(t2, { w: r3, shrink: 0 }));
          continue;
        }
        c3.add(new q(t2, { grow: 1, shrink: 1, w: 0, basis0: true }, { px: u3(18, 12.5), weight: 700, color: G.sub }, 1.2, 0, F(e5)));
      }
      if (a3.forEach((e5, a4) => {
        let o4 = i3.van[a4], c4 = o4.k === e5.k && o4.q === e5.q, l3 = e5.q > o4.q || e5.q === o4.q && en(e5) > en(o4), p4 = s3.add(new U(t2, { dir: `row`, align: `center`, gap: n3, minH: Z(t2, L.narrow ? 40 : 56), pad: [Z(t2, 4), 4] }, `dv-better`, l3 ? { r: $a.md, fill: to(H.jade500, 0.12) } : null));
        p4.add(d3(a4));
        let m4 = p4.add(new W(t2, { dir: `row`, align: `center`, gap: 6, grow: 1, shrink: 1, w: 0, basis0: true }));
        m4.add(f3(o4)), m4.add(new es(t2, { grow: 1, shrink: 1 }, { px: u3(17, 12), weight: 600, color: G.sub }, `${Tp(o4)} ${Ep(o4)}`, 1.25)), p4.add(new q(t2, { shrink: 0, w: r3 }, { px: u3(24, 16), weight: 800, color: G.title, align: `center` }, 1.1, 0, `→`));
        let h4 = p4.add(new W(t2, { dir: `row`, align: `center`, gap: 6, grow: 1, shrink: 1, w: 0, basis0: true }));
        h4.add(f3(e5));
        let g3 = h4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 }));
        g3.add(new es(t2, { grow: 1, shrink: 1 }, { px: u3(19, 13), weight: 800, color: G.title }, Tp(e5), 1.2));
        let _3 = g3.add(new W(t2, { dir: `row`, align: `center`, gap: 4 }));
        _3.add(new q(t2, {}, { px: u3(19, 13), weight: 800, color: l3 ? G.up : G.title }, 1.2, 0, Ep(e5))), l3 && _3.add(Zo(t2, 1)), c4 && p4.c.setAlpha(0.5);
      }), o3 <= 5) {
        let n4 = /* @__PURE__ */ new Map();
        a3.forEach((e5, t3) => {
          let r5 = i3.van[t3];
          n4.set(r5.k, (n4.get(r5.k) ?? 0) - en(r5)), n4.set(e5.k, (n4.get(e5.k) ?? 0) + en(e5));
        });
        let r4 = [...n4].filter(([, e5]) => Math.abs(e5) > 1e-9);
        if (r4.length) {
          let n5 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 2, pad: [4, 0, 0, 0] }));
          n5.add(jc(t2, F(`ui.dv.pendNet`))), r4.forEach(([e5, r5]) => {
            let i4 = e5 === `atk` ? `patkPct` : e5, a4 = n5.add(new W(t2, { dir: `row`, align: `center`, gap: 8, minH: 28 }));
            a4.add(new K(t2, 24, rs[i4] ?? rs[i4.replace(/Pct$/, ``)] ?? `sparkles`)), a4.add(Y(t2, Tp({ k: e5, q: 0 }), { fs: `lg`, w: 700, c: G.title, wrap: true, lay: { grow: 1, shrink: 1 } })), a4.add(Y(t2, V(i4, r5), { fs: `lg`, w: 800, c: (i4 === `dmgTakenPct` ? -r5 : r5) > 0 ? G.up : G.down, lay: { shrink: 0 } }));
          });
        }
      }
    } else i3.van.forEach((e5, t3) => m3(e5, t3));
    if (o3 < 9) {
      let n3 = Array.from({ length: 9 - o3 }, (e5, t3) => (o3 + t3) * 10 + 1);
      e4.add(new es(t2, {}, { px: u3(20, 12.5), weight: 500, color: G.sub }, n3.length > 1 ? F(`ui.dv.van.closed`, { a: o3 + 1, b: 9, list: n3.join(` · `) }) : F(`ui.dv.van.closed1`, { a: o3 + 1, lv: n3[0] }), 1.25));
    }
    if (!X() || a3 && o3 > 5) return;
    let h3 = Math.min(i3.wp ?? 0, 39);
    e4.add(new Fc(t2, {}, { px: Q(t2, 13), weight: 800, color: G.title }, H.jade500, { h: Z(t2, 8) })).set(h3, 40, F(`ui.dv.pity`, { n: 40 - h3, q: z.rarity(5) }));
  }
  function N2(e4, t2) {
    let n3 = r2.view, i3 = F(Bt[n3].to === `allies` ? `ui.dv.toAlly` : `ui.dv.toFoe`, { fx: `` }).replace(/[:：]\s*$/, ``).trim();
    e4.add(new q(t2, {}, { px: Q(t2, X() ? 14.5 : 21), weight: 800, color: G.body }, 1.2, 0, i3)).lay.pad = [Z(t2, X() ? 2 : 40), 0, 0, 0];
    let a3 = Object.entries(lt[Bt[n3].id].mods ?? {}).filter(([, e5]) => e5);
    if (a3.length) for (let [n4, i4] of a3) e4.add(new rc(t2, {}, { icon: rs[n4] ?? rs[n4.replace(/Pct$/, ``)], emphasis: true, label: Aa(n4), value: V(n4, i4 * Math.max(1, r2.stacks)), px: Cl(t2) }));
    else {
      let i4 = lt[Bt[n3].id].hot ?? 0, a4 = Math.max(1, r2.stacks);
      e4.add(new rc(t2, {}, { icon: va(n3), emphasis: true, label: F(`ui.dv.fxShort.${n3}`), value: n3 === `moc` ? `+${ki(Math.round(i4 * a4 * 1e3) / 10)}` : F(`ui.dv.chip.n`, { n: a4 }), px: Cl(t2) }));
    }
    let o3 = () => e4.add(new W(t2, { h: Z(t2, X() ? 4 : 26) }));
    if (X() || !L.narrow) {
      o3();
      let n4 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 4 : 6) }));
      n4.add(new q(t2, { shrink: 0 }, { px: Q(t2, X() ? 13.5 : 15.5), weight: 700, color: G.sub }, 1.2, 0, F(`ui.dv.skillHead`)));
      let i4 = X() ? n4.add(new W(t2, { dir: `row`, align: `center`, gap: 6 })) : n4.add(new fs(t2, {}, 8, 6)), a4 = (e5, n5) => Z(t2, X() ? n5 : e5), s4 = { px: Q(t2, X() ? 11 : 15), icon: a4(24, 16), h: a4(34, 24), pad: [0, a4(9, 5), 0, a4(5, 3)], gap: a4(5, 3) };
      for (let [e5, n5] of [[`eye-target`, F(`ui.dv.chip.r`, { n: I(r2.radius) })], [`hourglass`, F(`ui.dv.chip.s`, { n: I(r2.dur / 1e3) })], [`stars-stack`, F(`ui.dv.chip.n`, { n: r2.stacks })], [`cycle`, F(`ui.dv.chip.cd`, { n: I(Yt / 1e3) })]]) i4.add(Yo(t2, e5, n5, X() ? { grow: 1, justify: `center` } : { shrink: 0 }, X() ? `sm` : `md`, s4));
    } else e4.add(new Dc(t2, {}, va(n3), F(`ui.dv.skillRow`, { r: I(r2.radius), s: I(r2.dur / 1e3), n: r2.stacks, cd: I(Yt / 1e3) }), { fs: `sm`, color: G.body, size: 20, px: bl(t2, 14) }));
    if (!r2.dv) {
      let n4 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 2 : 8) }));
      n4.add(new q(t2, {}, { px: Q(t2, X() ? 13.5 : 15.5), weight: 700, color: G.sub }, 1.2, 0, F(`ui.tl2.dv.gainHead`, { a: 1, b: 18 })));
      let r3 = Dp(1), i4 = Dp(18), a4 = Cl(t2);
      for (let e5 of Sp) n4.add(new rc(t2, {}, { icon: rs[e5] ?? rs[e5.replace(/Pct$/, ``)], emphasis: true, label: Aa(e5), value: V(e5, r3[e5] ?? 0), next: V(e5, i4[e5] ?? 0), px: a4 }));
      Sl(e4, t2, { icon: `scroll-unfurled`, text: F(`ui.dv.next.slot`, { lv: 1, n: 1 }), mau: true });
      return;
    }
    if (!r2.sub) {
      e4.add(new Bo(t2, {}, { icon: `linh-can`, title: F(`ui.dv.sub.need`), chevron: true, wrap: true }, () => Yi(`linhCan`)));
      return;
    }
    L.short || o3();
    let s3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 6 }));
    s3.add(L.short ? jc(t2, F(`ui.dv.sub.title`), { shrink: 0 }) : new q(t2, { shrink: 0 }, { px: Q(t2, X() ? 13.5 : 15.5), weight: 700, color: G.sub }, 1.2, 0, F(`ui.dv.sub.title`))), s3.add(new Co(t2, {}, F(`ui.dv.sub.title`), [[`yin-yang`, F(`ui.dv.sub.note`, { a: Math.round(on * 100), b: Math.round((1 - on) * 100) })]]));
    let l3 = Xt.filter((e5) => e5 !== r2.dv.el).map((e5) => [e5, aa(e5), va(e5)]), u3 = e4.add(new Wc(t2, { grow: 1 }, { options: [[``, F(`ui.dv.sub.none`), `cancel`], ...l3], value: r2.dv.el2 ?? `` }, (e5) => {
      c2() || r2.lock || O2(r2.dv.el, e5 || null);
    }));
    if (L.short) return;
    let d3 = X() ? { px: 11, ic: 15, h: 28 } : { px: 15, ic: 22, h: 34 }, f3 = (e5) => {
      for (let n4 of e5.kids) n4 instanceof Xa ? n4.style({ px: Q(t2, d3.px) }) : n4 instanceof K && (n4.lay.w = n4.lay.h = Z(t2, d3.ic)), f3(n4);
    };
    for (let e5 of u3.kids) e5.lay.h = Z(t2, d3.h);
    f3(u3);
  }
  let P2 = (e4, t2) => {
    n2.mode === `van` && r2.dv ? M2(e4, t2) : n2.mode === `up` && r2.dv ? j2(e4, t2) : N2(e4, t2);
  }, te2 = (e4, t2) => {
    let i3 = r2.dv, a3 = n2.mode === `el` || !i3 ? r2.view : r2.el, o3 = n2.mode === `el` || !i3 ? F(`ui.dv.mode.el`) : n2.mode === `van` ? F(`ui.dv.van.title`, { n: i3.van.length, max: 9 }) : F(`ui.dv.headUp`, { n: r2.br + 1, max: 5, lv: r2.lv });
    e4.add(Y(t2, `${aa(a3)} · ${o3}`, { fs: `md`, w: 800, c: G.title, wrap: true }));
  }, ne2 = (e4, t2) => {
    X() || A2(e4, t2), L.narrow || e4.add(C2(t2)), L.short && te2(e4, t2), P2(e4, t2);
  }, re2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch`, pad: [0, 0, Z(e3.r, 6), 0] })) : null, ie2 = null, ae2 = null, oe2 = [], se2 = [], ce2 = null, le2 = e3.host.add(new gc(e3.w, {}, { stableStage: true, noSep: true, get sideW() {
    return L.mid ? void 0 : 430;
  }, get stageMin() {
    return X() ? Z(e3.r, 230) : void 0;
  }, get portFloor() {
    return X() ? Z(e3.r, 230) : void 0;
  }, stage(t2, i3, a3, o3) {
    g2 = i3, h2 = [], oe2 = [], se2 = [];
    let s3 = e3.r, c3 = (a3 - i3) / 2, l3 = (o3 - i3) / 2;
    _2 = a3 - i3 <= 4 && !Ks(i3, o3) ? t2.add(new tl(s3, il(`daoVuc`, v2()))).at(i3 / 2, i3 / 2, i3) : null;
    let u3 = Ks(i3, o3), d3 = bp(u3);
    m2 = t2.add(new Sc(s3, {}, i3 * d3.disc, { name: aa(r2.el), glyph: `icon/${va(r2.el)}`, tone: vp[r2.el], color: yp(r2.el), sticker: true }, () => b2(r2.dv ? `up` : `el`))), m2.at(xp / 100 * i3, d3.cy / 100 * i3), Xt.forEach((e4, n3) => {
      let r3 = t2.add(new Sc(s3, {}, i3 * d3.medal, { name: aa(e4), glyph: `icon/${va(e4)}`, tone: vp[e4], color: yp(e4), sticker: true }, () => x2(e4)));
      r3.rkStyle(Q(s3, X() ? 9.5 : 16), X() ? [0, 5] : [1, 9], `#ffffff`);
      let a4 = -Math.PI / 2 + n3 * 2 * Math.PI / 5, o4 = (xp + d3.ring * Math.cos(a4)) / 100 * i3, c4 = (d3.cy + d3.ring * Math.sin(a4)) / 100 * i3;
      r3.at(o4, c4), h2.push(r3);
      let l4 = t2.add(Jl(s3, X() ? 10.5 : 17, aa(e4), { weight: 900, sw: X() ? 1.6 : 2.4 })), u4 = 2 * (d3.ring * Math.cos(-Math.PI / 2 + 4 * Math.PI / 5) / 100) * i3, f4 = n3 === 2 || n3 === 3 ? Math.max(0, l4.mw / 2 + i3 * d3.medal * 0.9 - u4) : 0, p4 = o4 + (n3 === 2 ? f4 : -f4);
      Dl(l4, p4, c4 + i3 * d3.medal * 0.5 + l4.mh * 0.15, 0.5), oe2.push(l4), se2.push([p4, c4 + i3 * d3.medal * 0.5 + l4.mh * 0.15]);
    }), ce2 = t2.add(Jl(s3, X() ? 11 : 18, aa(r2.el), { weight: 900, sw: X() ? 1.6 : 2.6 })), Dl(ce2, xp / 100 * i3, (d3.cy / 100 + d3.disc * 0.4) * i3, 0.5);
    let f3 = e3.area(), p3 = X() ? Z(s3, 6) : f3.y - (le2.y ?? 0) + Z(s3, 14);
    if (ie2 = L.short ? null : t2.add(new W(s3, { abs: { x: Math.round(Z(s3, X() ? 11 : 13) - c3), y: Math.round(p3 - l3) }, dir: `col`, align: `start` })), !L.short) {
      let e4 = Z(s3, X() ? 25 : 34);
      t2.add(new Lo(s3, { abs: { x: Math.round(a3 - c3 - e4 - Z(s3, 8)), y: Math.round(p3 - l3) } }, () => F(`ui.dv.mode.${n2.mode}`), ee2, e4));
    }
    let y3 = (d3.cy + d3.ring * Math.sin(54 * Math.PI / 180)) / 100 * i3 + i3 * d3.medal / 2 + 8 + Z(s3, 6);
    ae2 = !X() && u3 ? t2.add(new W(s3, { abs: { x: Math.round(Z(s3, 22) - c3), y: Math.round(Math.max(f3.y + f3.h - (le2.y ?? 0) - Z(s3, 46) - Z(s3, 50) - l3, y3)) }, w: Math.round(a3 - Z(s3, 44)), dir: `col`, align: `stretch`, gap: Z(s3, 8) })) : null, ue2();
  }, detail: ne2, brief: (e4, t2) => {
    L.short && te2(e4, t2), P2(e4, t2);
  }, acts: (e4, t2) => X() || L.short ? false : (he2(e4, t2), e4.kids.length > 0) }));
  function ue2() {
    if (!g2 || !m2) return;
    _2?.set(il(`daoVuc`, v2()));
    let t2 = r2.dv, i3 = n2.mode === `el`, a3 = t2 ? r2.state === `brk` || r2.br >= 4 ? 18 : r2.lv - r2.br * 18 : 0;
    if (m2.set({ name: aa(r2.el), glyph: `icon/${va(r2.el)}`, tone: vp[r2.el], color: yp(r2.el), on: !!t2, segs: t2 ? 18 : 0, lit: a3, gold: true, tier: +!!t2, can: r2.canUp || r2.state === `brk` && r2.chau >= r2.needChau, pulse: u2, big: d2 === u2 && u2 > 0, sel: n2.mode !== `el` && !!t2 }), Xt.forEach((e4, n3) => {
      let a4 = t2?.el === e4, o3 = h2[n3], s3 = a4 ? F(`ui.dv.el.now`) : t2?.el2 === e4 ? F(`ui.dv.sub.title`) : !t2 && e4 === r2.rec ? F(`ui.dv.el.root`) : void 0;
      o3?.set({ on: true, tier: +!!a4, sel: i3 && r2.view === e4, dot: !t2 && e4 === r2.rec, label: s3 });
      let c3 = oe2[n3], l3 = se2[n3];
      c3 && (c3.shown = i3 && !a4), c3 && l3 && Dl(c3, l3[0], l3[1] + (s3 && c3.shown ? 9 + c3.mh * 0.35 : 0), 0.5);
    }), ce2 && (ce2.shown = i3 && !!t2), ie2?.c.active) {
      ie2.clear();
      let a4 = e3.r, o3 = r2.view, s3 = i3 || !t2 ? [{ text: aa(o3), px: Cp.big, weight: 900 }, { text: F(`ui.dv.mode.el`), px: Cp.sub }] : n2.mode === `van` ? [{ text: aa(r2.el), px: Cp.big, weight: 900 }, { text: F(`ui.dv.van.title`, { n: t2.van.length, max: 9 }), px: Cp.sub }] : [{ text: aa(r2.el), px: Cp.big, weight: 900 }, { text: F(`ui.dv.headUp`, { n: r2.br + 1, max: 5, lv: r2.lv }), px: Cp.sub }, { text: wp(r2.el, r2.stacks), px: Cp.fx, color: G.up }], c3 = ie2.add(new W(a4, { dir: `row`, align: `center`, gap: Z(a4, X() ? 6 : 10) }));
      if (i3 || !t2) {
        let e4 = Z(a4, X() ? 30 : 60);
        c3.add(new Sc(a4, {}, e4, { name: ``, glyph: `icon/${va(o3)}`, tone: vp[o3], color: yp(o3), on: true, tier: 1, sticker: true }));
      }
      c3.add($l(a4, s3)).lay.abs = void 0;
    }
    if (ae2?.c.active && (ae2.clear(), n2.mode === `van` && t2 && !(t2.pend && t2.van.length > 5))) {
      let n3 = e3.r, r3 = Math.min(t2.wp ?? 0, 39), i4 = ae2.add(new W(n3, { dir: `row`, justify: `center` })).add(Jl(n3, 22.5, F(`ui.dv.pity`, { n: 40 - r3, q: z.rarity(5) }), { weight: 800, sw: 2.6 }));
      lo(i4, Q(n3, 22.5), (ae2.lay.w ?? 300) - 4, 0.6), ae2.add(new ec(n3, { h: Z(n3, 15) }, { value: r3 / 40, color: H.jade500 }));
    }
  }
  function de2(t2) {
    if (c2() || r2.lock || r2.ups < 2) return;
    let n3 = r2.lv, a3 = r2.ups, o3 = r2.el, s3 = Dp(n3), l3 = Dp(n3 + a3), u3 = { stone: 0, linhThach: 0 };
    for (let e4 = 0; e4 < a3; e4++) {
      let t3 = Zt(n3 + e4, r2.lvl);
      u3.stone += t3.stone, u3.linhThach += t3.linhThach;
    }
    Gl(e3.w.scene, go(t2), { title: F(`ui.dv.mode.up`), icon: va(o3), from: F(`ui.dv.lvOf`, { n: n3 }), to: F(`ui.dv.lvOf`, { n: n3 + a3 }), n: a3, action: F(`ui.dv.upN`, { n: a3 }), costs: [{ item: ot, have: r2.stone, need: u3.stone }, { cur: `linhThach`, have: r2.linh, need: u3.linhThach }], gains: Sp.map((e4) => ({ icon: rs[e4] ?? rs[e4.replace(/Pct$/, ``)], label: Aa(e4), value: V(e4, s3[e4] ?? 0), next: V(e4, l3[e4] ?? 0) })), valid: () => {
      let e4 = R.dv;
      return !!e4 && e4.lv === n3 && e4.el === o3 && !Ca(`dvUp`) && Fi(`vucThach`) >= u3.stone && (R.linhThach ?? 0) >= u3.linhThach && n3 + a3 <= Mt(e4.br);
    }, pending: i2, run: () => w2(a3) });
  }
  function fe2(t2) {
    if (c2() || r2.lock) return;
    let n3 = r2.view, i3 = !!r2.dv, a3 = jo(e3.w.scene, go(t2), { icon: va(n3), title: F(i3 ? `ui.dv.swap` : `ui.dv.pickTitle`, { name: aa(n3) }), confirmLabel: F(i3 ? `ui.dv.swap` : `ui.dv.pick`, { name: aa(n3) }), ...i3 ? { item: pe, have: r2.phu, blocked: r2.phu < 1 || !!r2.dv?.pend, why: r2.dv?.pend ? F(`ui.dv.swapPend`) : Ts([z.item(pe), r2.phu, 1]) } : {}, body: (e4, t3, a4, o3) => {
      e4.add(Wo(t3, o3, wp(n3, Math.max(1, r2.stacks)), G.body)), i3 ? e4.add(Wo(t3, o3, F(`ui.dv.swapWhat`, { name: aa(n3) }), G.sub)) : e4.add(Wo(t3, o3, F(`ui.lk.free`), G.up, { weight: 700 }));
    }, onconfirm: () => {
      c2() || Ca(`dvPick`) || (ho(a3), O2(n3));
    } });
  }
  let me2 = [];
  function he2(t2, u3) {
    if (me2.length = 0, r2.lock) {
      sl(t2, u3, r2.lock);
      return;
    }
    let d3 = X(), f3 = (e4, t3) => Z(u3, d3 ? t3 : e4), p3 = t2.add(new W(u3, { dir: `col`, align: `stretch`, gap: f3(40, 10), grow: 1, pad: [0, 0, f3(26, 0), 0] })), m3 = p3.add(new W(u3, { dir: `row`, align: `center`, gap: f3(22, 16) })), h3 = p3.add(new W(u3, { dir: `row`, align: `center`, justify: `end`, gap: f3(16, 12) })), g3 = (t3) => m3.add(eu(u3, e3.w.scene, t3)), _3 = (e4, t3) => {
      let n3 = h3.add(new J(u3, {}, { variant: `line`, size: `lg`, ...e4, dims: { h: f3(54, 40), minW: f3(140, 125) }, px: Q(u3, d3 ? 14.5 : 22) }, t3));
      return me2.push([n3, f3(54, 40)]), gl.add(n3), n3;
    }, v3 = (e4) => (h3.add(e4), gl.add(e4), e4), y3 = (t3, n3) => t3 ? (n3 || p3.remove(h3), gl.add(hu(n3 ?? p3, u3, e3.w.scene, t3, { len: Z, lit: Q })), true) : false;
    if (n2.mode === `el` || !r2.dv) {
      if (r2.dv && r2.view === r2.dv.el) {
        t2.remove(p3);
        return;
      }
      if (!r2.dv) {
        m3.add(fl(Y(u3, F(`ui.dv.pickNote`), { fs: `sm`, c: G.body, wrap: true, lay: { shrink: 1, grow: 1 } }), u3, 13));
        let e5 = v3(Tl(u3, { text: F(`ui.dv.pick`, { name: aa(r2.view) }), icon: va(r2.view), busy: s2.on, disabled: c2(), reason: l2(), costs: [] }, () => fe2(e5), { w: [313, 186], h: [54, 40], px: [22, 14.5], cpx: [19, 12.5], ic: [24, 15] }));
        return;
      }
      if (g3({ item: pe, have: r2.phu, need: 1 }), y3(r2.phu < 1 ? du(`tayVucPhu`) : null)) return;
      p3.remove(h3), m3.add(new W(u3, { grow: 1 }));
      let e4 = m3.add(Bl(u3, { text: F(`ui.dv.swap`, { name: aa(r2.view) }), price: [ze.tayVucPhu?.icon ?? `tay-vuc-phu`, `1`], busy: s2.on, disabled: c2(), reason: l2() }, () => fe2(e4)));
      pl(u3, e4, d3 ? 196 : 236, d3 ? 40 : 54, d3 ? 14 : 19, d3 ? 16 : 22, 6), e4.lay.abs = void 0, e4.lay.shrink = 0, gl.add(e4);
      return;
    }
    if (n2.mode === `van`) {
      if (r2.dv.pend) {
        p3.remove(m3), _3({ text: F(`ui.lt.ph.keepOld`), busy: a2.at(`keep:true`), disabled: c2(), reason: l2() }, () => E2(true)), v3(Tl(u3, { text: F(`ui.lt.ph.keepNew`), icon: `check-mark`, busy: a2.at(`keep:false`), disabled: c2(), reason: l2(), costs: [] }, () => E2(false), { w: [216, 186], h: [54, 40], px: [22, 14.5], cpx: [19, 12.5], ic: [24, 15] }));
        return;
      }
      p3.remove(m3), r2.free && p3.add(new W(u3, { dir: `row`, justify: d3 ? `start` : `center` })).add(new q(u3, {}, { px: Q(u3, d3 ? 12.5 : 21), weight: 700, color: G.up }, 1.2, 0, F(`ui.dv.freeLeft`))), p3.detach(h3), p3.add(h3), h3.lay.justify = `start`;
      let t3 = h3.add(new J(u3, {}, { variant: `ghost`, size: `md`, icon: `scroll-unfurled`, text: F(`ui.kd.odds`), px: Q(u3, d3 ? 13.5 : 22) }, () => po(e3.w.scene, go(t3), F(`ui.kd.odds`), tn.map((e4, t4) => t4 ? `${z.rarity(t4)} ${ki(e4)}` : ``).filter(Boolean).join(`
`))));
      gl.add(t3), h3.add(new W(u3, { grow: 1 }));
      let i3 = r2.washNeed;
      if (r2.wb !== `lock` && y3(r2.vanStone < i3 ? du(`vucVanThach`) : null, p3)) return;
      v3(Tl(u3, { text: r2.free && !n2.locks.length ? F(`ui.dv.washFree`) : F(`ui.dv.wash`), icon: va(r2.el), busy: a2.at(`wash`), disabled: c2() || !r2.canWash, reason: l2() ?? (r2.wb === `lock` ? F(`ui.dv.lockMax`) : r2.canWash ? void 0 : Zl(Ma([z.item(`vucVanThach`), r2.vanStone, r2.washNeed]))?.()), costs: i3 ? [{ item: Ct, have: r2.vanStone, need: i3 }] : [] }, T2, { w: [260, 172], h: [54, 40], px: [22, 14.5], cpx: [19, 12.5], ic: [24, 15] }));
      return;
    }
    if (r2.state === `brk`) {
      if (g3({ item: Xe, have: r2.chau, need: r2.needChau }), y3(r2.chau < r2.needChau ? du(`daoVucChau`) : null)) return;
      let e4 = [z.item(Xe), r2.chau, r2.needChau];
      v3(Tl(u3, { text: F(`ui.dv.break`, { n: r2.br + 2 }), busy: o2.on, disabled: c2() || r2.chau < r2.needChau, reason: l2() ?? Zl(Ma(e4))?.(), costs: [{ item: Xe, have: r2.chau, need: r2.needChau }] }, D2));
      return;
    }
    let b3 = [z.item(ot), r2.stone, r2.c.stone], x3 = [F(`ui.money.linhThach`), r2.linh, r2.c.linhThach];
    if (g3({ item: ot, have: r2.stone, need: r2.c.stone }), d3 && m3.add(new U(u3, { w: 1.5, h: Z(u3, 34) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), g3({ cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }), !y3(pu([{ item: `vucThach`, have: r2.stone, need: r2.c.stone }, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }]))) {
      if (r2.ups >= 2) {
        let e4 = _3({ icon: `upgrade`, busy: i2.at(r2.ups), disabled: c2(), reason: l2(), text: F(`ui.dv.upN`, { n: r2.ups }) }, () => de2(e4));
      }
      v3(Tl(u3, { text: F(`ui.dv.up`), busy: i2.at(1), disabled: c2() || !r2.canUp, reason: l2() ?? (r2.canUp ? void 0 : Zl(Ma(b3, x3))?.()), costs: [{ item: ot, have: r2.stone, need: r2.c.stone }, { cur: `linhThach`, have: r2.linh, need: r2.c.linhThach }] }, () => w2(), { w: [236, 186], h: [71, 45], px: [22.5, 14.5], cpx: [19.5, 12.5], ic: [24, 15] }));
    }
  }
  function ge2() {
    let c3 = r2.dv?.van.length ?? 0;
    (n2.locks.some((e4) => e4 >= c3) || r2.dv?.pend && n2.locks.length) && (n2.locks = n2.locks.filter((e4) => e4 < c3 && !r2.dv?.pend), r2 = t(() => Op(n2))), ue2();
    let l3 = JSON.stringify([Oi.locale, n2.mode, n2.view, n2.locks, r2.dv, r2.realm, r2.stone, Vl(r2.linh, r2.c?.linhThach), r2.ups, r2.chau, r2.vanStone, r2.phu, r2.free, r2.onBar, r2.lock, r2.sub, i2.on, a2.on, a2.key, o2.on, s2.on]);
    re2?.c.active && re2.sig !== l3 && (re2.sig = l3, re2.clear(), A2(re2, e3.r), re2.add(C2(e3.r))), le2.sync(l3, l3, `${n2.mode === `el` ? r2.view : r2.el}:${n2.mode}`);
    let u3 = !r2.lock && !!r2.dv && n2.mode === `el` && r2.view === r2.dv.el;
    e3.setFoot(l3, !L.narrow || u3 ? null : he2);
    for (let [e4, t2] of me2) e4.c.active && (e4.lay.h = t2);
  }
  e3.watch(() => {
    let e4 = Op(n2);
    i2.on, a2.on, o2.on, s2.on, f2 >= 0 && e4.lv > f2 && u2++, p2 >= 0 && e4.br > p2 && (u2++, d2 = u2), f2 = e4.lv, p2 = e4.br, e4.dv?.pend && n2.mode !== `van` && (n2.mode = `van`), !r2.dv && e4.dv && (n2.mode = `up`, n2.view = null), r2 = n2.mode === `van` || !e4.dv?.pend ? Op(n2) : e4, t(ge2);
  });
}
var Ap = (e3) => X() || L.narrow ? Cl(e3) : { icon: Z(e3, 30), label: Q(e3, 18.5), value: Q(e3, 19.5) }, jp = H.purple600, Mp = [`maxHpPct`, `effRes`, `critDmgRes`], Np = { d: { cx: 51.7, cy: 49.4, disc: 0.39, ring: 0.38, medal: 0.16, kim: [9.7, 30.4], chan: [85.6, 73.9], cap: [86.5, 92], head: [3, 3] }, m: { cx: 50, cy: 51.8, disc: 0.235, ring: 0.216, medal: 0.088, kim: [23.7, 33.5], chan: [70, 77], cap: [88, 94.6], head: [3, 3] }, t: { cx: 50, cy: 45.9, disc: 0.225, ring: 0.186, medal: 0.088, kim: [25, 26], chan: [69.6, 74.4], cap: [86.5, 94], head: [3, 3] } }, Pp = { d: 850 / 590, m: 830 / 1020, t: 665 / 1020 }, Fp = () => X() && Pi.max < 720, Ip = { xich: `lk-xich`, mua: `lk-mua`, duoi: `lk-duoi` }, Lp = (e3) => {
  let t2 = wr((e3 - 1) * 9).bolts;
  return t2[t2.length - 1];
}, Rp = (e3) => e3.map((e4) => F(`ui.lk.bolt.${e4}`)).join(` · `), zp = (e3, t2, n2, r2 = 0, i2 = false) => {
  let a2 = i2 ? 0.18 : 0.15, o2 = Math.max(n2, e3 * a2), s2 = (t3) => t3 / Math.max(1, e3) * 100, c2 = s2(Math.max(0, o2 / 2 + 2 - r2)), l2 = s2(o2 / 2 + 20), u2 = s2(Math.max(0, t2 - r2)) + 1, d2 = Math.min(i2 ? 38 : 34, (100 - u2 - c2 - l2) / 2);
  return { cy: c2 + d2, ring: d2, disc: Math.min(i2 ? 0.41 : 0.34, (d2 - s2(o2 / 2) - 3) * 2 / 100), medal: a2 };
}, Bp = (e3) => `${I(Math.round(e3 * 1e4) / 100)}%`, Vp = (e3, t2, n2) => (t2[n2] ?? 0) - (e3[n2] ?? 0);
function Hp() {
  let e3 = R.lk, t2 = e3?.n ?? 0, n2 = R.realm ?? 0, r2 = $i(R), i2 = Li(), a2 = Wr({ realm: n2, lk: e3 }), o2 = wr(a2.k), s2 = ei(t2), c2 = e3?.tl ?? 0, l2 = xr(n2), u2 = Lr(R, i2), d2 = Fi(Ye), f2 = Ir({ realm: n2, layer: R.layer ?? 1, lk: e3 }, d2, i2), p2 = Mr(c2), m2 = Er(c2, r2), h2 = Fi(be), g2 = R.linhThach ?? 0, _2 = 0, v2 = 0, y2 = 0;
  for (let e4 = c2; e4 < c2 + 100; e4++) {
    let t3 = Er(e4, r2);
    if (v2 + t3.tuy > h2 || y2 + t3.linhThach > g2) break;
    v2 += t3.tuy, y2 += t3.linhThach, _2++;
  }
  let b2 = Ri.near.filter((e4) => e4.d <= 12 && (e4.mate || Wi(e4.name))).slice(0, 3), x2 = Rn(i2), S2 = e3?.best?.wk === x2 ? e3.best : void 0, C2 = Br.find((e4) => e4.n > t2);
  return { lk: e3, n: t2, realm: n2, lvl: r2, nx: a2, st: o2, tier: s2, tl: c2, open: l2, free: u2, phu: d2, block: f2, res: p2, tc: m2, tuy: h2, linh: g2, ups: _2, guards: b2, best: S2, mark: C2, trial: R.trial?.lk ? R.trial : null, lock: Ca(`lkStart`), canToi: h2 >= m2.tuy && g2 >= m2.linhThach };
}
function Up(e3) {
  e3.bodyScroll = true, e3.big = 38;
  let n2 = { mode: `dan` }, r2 = t(Hp), i2 = e3.pending(), a2 = e3.pending(), o2 = () => i2.on || a2.on, s2 = () => o2() ? F(`ui.kit.loadLate`) : void 0, c2 = 0, l2 = -1, u2 = -1, d2 = null, f2 = [], p2 = null, m2 = null, h2 = 0;
  t(() => B(`rank`, { kind: `loiKiep` }));
  let g2 = () => {
    r2 = t(Hp), ge2();
  }, _2 = (e4) => {
    n2.mode = e4, g2();
  };
  e3.w.scene.data.set(`lk`, { mode: _2 });
  let v2 = () => {
    o2() || r2.lock || r2.block || i2.run(() => B(`lkStart`, {}), { key: `go`, until: () => !!R.trial });
  }, b2 = Vs({ mods: () => kr(R.lk?.tl ?? 0), main: () => R.lk?.tl ?? 0, key: () => n2.mode, headOf: (e4, t2) => t2 > e4 ? F(`ui.lk.toiHead`, { n: I(t2) }) : `` }), x2 = (e4) => {
    setTimeout(() => b2.then(e4), 0);
  }, S2 = (e4) => new pc(e4, { icon: `loi-kiep`, what: fc(`loiKiep`), total: t(() => Ms(`loiKiep`)), sys: `loiKiep` }), C2 = (e4 = 1) => {
    if (o2() || r2.lock) return;
    let t2 = r2.tl;
    a2.run(() => {
      b2.arm(), B(`lkTemper`, e4 > 1 ? { n: e4 } : {});
    }, { key: e4, until: () => (R.lk?.tl ?? 0) !== t2, then: x2 });
  }, w2 = Vc(Ye, is(Ye, Il)), T2 = () => n2.mode === `toi` ? [[`loi-the`, F(`ui.lk.how.toi`, { max: Math.round(Kr.max * 100), first: Zr.first, luyen: Zr.luyen })]] : [[`loi-kiep`, F(`ui.lk.how.dan`, { secs: Yr / 1e3 })], [`three-friends`, F(`ui.lk.hoPhapTip`, { r: 12, pct: Math.round(y * 100), n: 3 })]], E2 = (e4, t2) => {
    let i3 = [[`dan`, F(`ui.lk.mode.dan`), { icon: `loi-kiep`, badge: !r2.trial && r2.free > 0 }], [`toi`, F(`ui.lk.mode.toi`), { icon: `loi-the`, badge: r2.canToi }]], a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, X() ? 8 : 12) }));
    a3.add(Nl(t2, i3, n2.mode, _2)), X() || a3.add(new Lo(t2, { shrink: 0 }, () => F(`ui.lk.mode.${n2.mode}`), T2, Z(t2, 37)));
  }, D2 = (e4, t2, n3, r3) => {
    let i3 = r3 > 0 ? V(t2, r3) : ``;
    return new rc(e4, {}, { icon: as(t2), emphasis: true, label: Aa(t2), value: V(t2, n3), valFs: `lg`, px: Ap(e4), inc: /[1-9]/.test(i3) ? i3 : void 0, tip: () => ns(t2) });
  }, O2 = (e4) => Z(e4, X() ? 6 : 10);
  function k2(t2, n3) {
    let i3 = r2.nx.luyen, a3 = t2.add(new W(n3, { dir: `col`, align: `stretch`, gap: O2(n3), pad: [Z(n3, X() ? 2 : 8), 0, 0, 0] }));
    if (i3) {
      a3.add(new Dc(n3, {}, `loi-tuy`, F(`ui.lk.luyenGain`, { n: Zr.luyen }), { fs: `lg`, color: G.title, size: 26 }));
      let e4 = jr(r2.n);
      for (let t3 of Mp) a3.add(D2(n3, t3, e4[t3] ?? 0, 0));
      fl(t2.add(new Bo(n3, {}, { icon: `loi-the`, iconSize: ml(n3, 26, L.narrow ? 24 : 28), title: F(`ui.lk.toiHead`, { n: I(r2.tl) }), value: `${z.item(be)} ${I(r2.tuy)}`, chevron: true, wrap: true }, () => _2(`toi`))).ti, n3, 12.5);
    } else {
      let e4 = jr(r2.n), i4 = jr(r2.n + 1);
      for (let t3 of Mp) a3.add(D2(n3, t3, e4[t3] ?? 0, Vp(e4, i4, t3)));
      if (!((r2.n + 1) % 9)) {
        let e5 = jr(r2.n), i5 = jr(r2.n + 1), a4 = jr(1);
        tu(t2, n3, `loi-the`, F(`ui.lk.tierUp`, { n: r2.tier + 1, list: Mp.map((t3) => V(t3, Vp(e5, i5, t3) - (a4[t3] ?? 0))).join(` · `) }));
      }
    }
    let o3 = r2.guards;
    if (o3.length) {
      let r3 = ml(n3, 24, L.narrow ? 26 : 34), i4 = new W(n3, { dir: `row`, align: `center`, gap: 2, shrink: 0 });
      for (let e4 of o3) i4.add(new _o(n3, {}, { name: e4.name, sect: e4.sect, gender: Cn(e4.look).gender, realm: e4.realm, size: r3, ring: `realm`, noFrame: true }));
      let a4 = t2.add(new Bo(n3, {}, { icon: `three-friends`, lead: i4, iconSize: ml(n3, 28, L.narrow ? 26 : 30), wrap: true, chevron: true, title: F(`ui.lk.hoPhap`, { n: o3.length, pct: Math.round((1 - Sr(o3.length)) * 100) }) }, () => {
        po(e3.w.scene, go(a4), F(`ui.lk.card.guards`), [o3.map((e4) => `${e4.name} · ${z.level(e4.realm * 9 + e4.layer - 1)}`).join(`
`), F(`ui.lk.hoPhapTip`, { r: 12, pct: Math.round(y * 100), n: 3 })].filter(Boolean).join(`

`));
      }));
      fl(a4.ti, n3, 12.5);
    }
    if (i3 === `gate`) {
      let e4 = r2.open / 9, i4 = zr[e4] ?? 0;
      tu(t2, n3, `lightning-helix`, F(`ui.lk.gateNext`, { realm: z.realm(i4), a: e4 + 1, b: Math.min(9, e4 + 3) }));
    } else r2.mark && tu(t2, n3, `loi-kiep`, F(`ui.lk.mark`, { n: r2.mark.n, title: z.title(r2.mark.title) }));
  }
  function ee2(e4, t2) {
    let n3 = r2.tl;
    e4.add(b2.strip(t2));
    let i3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, X() ? 6 : 8), pad: [Z(t2, X() ? 2 : 0), 0, 0, 0] })), a3 = kr(n3), o3 = kr(n3 + 1), s3 = Ap(t2);
    for (let e5 of Mp) b2.row(e5, i3.add(D2(t2, e5, a3[e5] ?? 0, Vp(a3, o3, e5))));
    let c3 = Mr(n3 + 1), l3 = r2.res >= Kr.max, u3 = l3 ? `` : Bp(c3 - r2.res);
    if (i3.add(new rc(t2, {}, { icon: `lk-xich`, emphasis: true, label: F(`ui.lk.res`), value: l3 ? F(`ui.lk.resTop`, { pct: Math.round(Kr.max * 100) }) : Bp(r2.res), inc: /[1-9]/.test(u3) ? `+${u3}` : void 0, valFs: `lg`, px: s3, tip: () => [F(`ui.lk.res`), F(`ui.lk.how.toi`, { max: Math.round(Kr.max * 100), first: Zr.first, luyen: Zr.luyen })] })), !l3) {
      let n4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, X() ? 8 : 18), pad: [0, Z(t2, X() ? 2 : 10)] }));
      n4.add(new ec(t2, { grow: 1, h: Z(t2, X() ? 8 : 12) }, { value: r2.res / Kr.max, color: jp, height: `std` })), n4.add(new q(t2, { shrink: 0 }, { px: Q(t2, X() ? 11 : 18.5), weight: 700, color: G.body }, 1.2, 0, F(`ui.lk.resMax`, { pct: Math.round(Kr.max * 100) })));
    }
    r2.tier < 9 && tu(e4, t2, `loi-the`, F(`ui.lk.tierAt`, { n: r2.tier + 1, k: (r2.tier + 1) * 9 })), r2.tuy < r2.tc.tuy && X() && kl(e4, t2, be);
  }
  let A2 = (e4, t2) => {
    n2.mode === `toi` ? ee2(e4, t2) : k2(e4, t2);
  }, j2 = (e4, t2) => {
    X() || E2(e4, t2), L.narrow || e4.add(S2(t2)), A2(e4, t2);
  }, M2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch`, pad: [0, 0, Z(e3.r, 6), 0] })) : null, N2 = null, P2 = null, te2 = () => Fp() ? 186 : n2.mode === `toi` ? 240 : 290, ne2 = { stableStage: true, noSep: true, get stageMin() {
    return X() ? Z(e3.r, te2()) : void 0;
  }, get portFloor() {
    return X() ? Z(e3.r, te2()) : void 0;
  }, get sideW() {
    return L.mid ? void 0 : 400;
  }, bleed: jl(() => e3.area(), () => re2), stage(t2, r3, i3, a3) {
    P2 = { sg: t2, side: r3, cw: i3, ch: a3, mode: n2.mode }, h2 = r3, f2 = [];
    let o3 = e3.r, s3 = (i3 - r3) / 2, c3 = (a3 - r3) / 2;
    if (i3 - r3 <= 4 && !Ks(r3, a3)) {
      t2.add(new tl(o3, il(`loiKiep`))).at(r3 / 2, r3 / 2, r3);
      let e4 = o3.fs(`x2`), n3 = o3.fs(`lg`), i4 = zp(r3, (e4 + n3) * 1.25 / o3.k + 2, vo(o3, 28, 32), 0, false);
      ie2(t2, o3, r3 / 2, i4.cy / 100 * r3, r3 * i4.disc, i4.ring / 100 * r3, r3 * i4.medal, r3, e4, n3, { b: Math.round(r3 * 0.01) }), fe2();
      return;
    }
    let l3 = jl(() => e3.area(), () => re2)(i3, a3, re2.w || i3, a3), u3 = -s3 - l3[0], d3 = -c3 - l3[1], p3 = i3 + l3[0] + l3[2], m3 = a3 + l3[1] + l3[3], g3 = X() ? n2.mode === `toi` ? `t` : `m` : `d`, _3 = Np[g3], v3 = (e4) => [u3 + e4[0] / 100 * p3, d3 + e4[1] / 100 * m3], y2 = (e4, t3) => X() ? t3 : e4, b3 = Math.min(1, m3 / p3 / Pp[g3]), x3 = d3 + _3.cy / 100 * m3, [S3, C3] = v3(_3.head);
    if (se2 = Math.round(p3 - Z(o3, y2(4, 2)) - Z(o3, X() ? 43 : 16)), N2 = t2.add(new W(o3, { abs: { x: Math.round(S3 + Z(o3, y2(4, 2))), y: Math.round(C3) }, dir: `col`, align: `start` })), ce2 = Fp(), de2(), N2.measure(), ce2) {
      let e4 = C3 + N2.mh + Z(o3, 6), t3 = d3 + m3 - Z(o3, 6), n3 = p3 * (_3.ring * 1.94 + _3.medal);
      b3 = Math.min(b3, Math.max(0.35, (t3 - e4 - 0) / n3)), x3 = e4 + p3 * (_3.ring + _3.medal / 2) * b3 + Math.max(0, (t3 - e4 - 0 - n3 * b3) / 2);
    }
    if (ie2(t2, o3, u3 + _3.cx / 100 * p3, x3, p3 * _3.disc * b3, p3 * _3.ring * b3, p3 * _3.medal * b3, r3, Q(o3, y2(39, 19.8)), Q(o3, y2(29, 15.8)), ce2 ? { none: true } : { y: d3 + _3.cap[0] / 100 * m3 }), !ce2 && p3 >= Z(o3, 520)) for (let [e4, n3] of [[_3.kim, zr[6]], [_3.chan, zr[3]]]) {
      let r4 = t2.add(Jl(o3, y2(19, 10.5), z.realm(n3), { weight: 800, sw: y2(2.2, 1.4) })), [i4, a4] = v3(e4);
      Dl(r4, i4, a4, 0.5);
    }
    if (t2.detach(N2), t2.add(N2), X()) {
      let e4 = Z(o3, 25);
      t2.add(new Lo(o3, { abs: { x: Math.round(u3 + p3 - e4 - Z(o3, 10)), y: Math.round(C3 + Z(o3, 4)) } }, () => F(`ui.lk.mode.${n2.mode}`), T2, e4));
    }
    fe2();
  }, detail: j2, brief: A2, acts: (e4, t2) => !L.narrow && (he2(e4, t2), e4.kids.length > 0) }, re2 = e3.host.add(new gc(e3.w, {}, ne2));
  function ie2(e4, t2, n3, r3, i3, a3, o3, s3, c3, l3, u3) {
    let h3 = (e5, t3 = a3) => [n3 + t3 * Math.cos(e5), r3 + t3 * Math.sin(e5)];
    d2 = e4.add(new Sc(t2, {}, i3, { name: F(`ui.tl.tab.loiKiep`), glyph: `icon/loi-kiep`, tone: `core`, color: jp, flat: true }, () => _2(`dan`))), d2.at(n3, r3);
    for (let n4 = 0; n4 < 9; n4++) {
      let r4 = -Math.PI / 2 + n4 * 2 * Math.PI / 9, i4 = e4.add(new Sc(t2, {}, o3, { name: F(`ui.lk.trong`, { n: n4 + 1 }), glyph: `icon/${Ip[Lp(n4 + 1)]}`, tone: `core`, flat: true }, (e5) => oe2(e5, n4 + 1)));
      i4.rkStyle(X() ? Q(t2, 9.4) : L.narrow ? t2.fs(`xs`) : Q(t2, 16), X() ? [0, 4] : [1, 6], `#ffffff`), i4.at(...h3(r4)), f2.push(i4);
    }
    if (p2 = m2 = ae2 = null, u3.none) return;
    let g3 = e4.add(new W(t2, { abs: u3.b === void 0 ? { x: 0, y: 0 } : { x: 0, b: u3.b }, w: s3, dir: `col`, align: `center`, gap: 0 }));
    p2 = g3.add(Jl(t2, 1, ``, { weight: 900 })), p2.style({ px: c3, stroke: c3 * 0.16 }), m2 = g3.add(Jl(t2, 1, ``, { weight: 800 })), m2.style({ px: l3, stroke: l3 * 0.14 }), u3.y !== void 0 && (g3.at = u3.y), ae2 = g3;
  }
  let ae2 = null;
  function oe2(t2, n3) {
    let i3 = wr((n3 - 1) * 9), a3 = Math.max(0, Math.min(9, r2.n - (n3 - 1) * 9));
    po(e3.w.scene, go(t2), F(`ui.lk.trong`, { n: n3 }), `${F(`ui.lk.trongPop`, { bolts: Rp(i3.bolts), lv: i3.level, realm: z.realm(zr[n3 - 1]) })}
${F(`ui.lk.daoOf`, { n: a3, max: 9 })}`);
  }
  let se2 = 0, ce2 = false, le2 = () => r2.n >= 81 ? z.title(`lkLoiTon`) : F(`ui.lk.kiepOf`, { n: Math.min(81, r2.nx.luyen ? r2.n : r2.n + 1), max: 81 }), ue2 = () => r2.tier ? F(`ui.lk.tier`, { n: r2.tier }) : F(`ui.lk.tier0`);
  function de2() {
    if (!N2?.c.active) return;
    N2.clear();
    let { nx: t2, st: i3 } = r2, a3 = t2.k + 1, o3 = t2.luyen, s3 = X(), c3 = Math.round(i3.dmg * Sr(r2.guards.length) * (1 - r2.res) * 100), l3 = { text: o3 === `done` ? z.title(`lkLoiTon`) : F(`ui.lk.kiepName`, { n: a3, bolt: Rp(i3.bolts) }), px: [37, 20.6], weight: 900 }, u3 = { text: o3 ? F(`ui.lk.luyen`) : F(`ui.lk.trongDao`, { t: i3.trong, d: i3.dao }), px: [27, 14.8] }, d3 = { text: o3 ? F(`msg.loiKiep.block.${o3}`) : F(`ui.lk.stage`, { lv: i3.level, pct: c3, secs: Yr / 1e3 }), px: [19.5, 11.9] }, f3 = n2.mode === `toi` ? [{ text: F(`ui.lk.toiHead`, { n: I(r2.tl) }), px: [37, 20.6], weight: 900 }, ce2 ? { text: `${le2()} · ${ue2()}`, px: [22, 13], weight: 800 } : { text: F(`ui.lk.noCap`), px: [22, 13] }] : s3 ? [u3, l3, d3] : [l3, u3, d3], p3 = N2.add($l(e3.r, f3));
    p3.lay.abs = void 0, f3.forEach((t3, n3) => {
      let r3 = p3.kids[n3];
      r3 instanceof q && se2 && (lo(r3, Q(e3.r, L.narrow ? t3.px[1] : t3.px[0]), se2, 0.72), r3.boxW / r3.k > se2 + 0.5 && r3.setWrap(se2));
    });
  }
  function fe2() {
    if (!h2 || !d2) return;
    let e4 = r2.n, t2 = e4 >= 81, i3 = Math.min(9, Math.floor(e4 / 9) + 1), a3 = r2.nx.luyen ? 9 : e4 % 9;
    d2.set({ on: true, segs: 9, lit: a3, gold: true, tier: t2 || r2.tier >= 6 ? 3 : r2.tier >= 3 ? 2 : +(r2.tier >= 1), can: !r2.trial && !r2.block && !r2.lock, pulse: c2, sel: n2.mode === `dan` }), f2.forEach((n3, a4) => {
      let o3 = a4 + 1, s3 = e4 >= o3 * 9, c3 = r2.open >= o3 * 9, l3 = !r2.nx.luyen && o3 === i3 && !t2;
      n3.set({ on: c3, lock: !c3, bigLock: !c3, tier: +!!s3, sel: l3, color: s3 ? void 0 : jp, name: l3 ? `${F(`ui.lk.trong`, { n: o3 })} · ${F(`ui.lk.now`)}` : F(`ui.lk.trong`, { n: o3 }), label: ce2 ? void 0 : s3 ? `${o3} ✓` : String(o3) });
    }), p2 && (p2.text = le2()), m2 && (m2.text = ue2()), ae2?.c.active && ae2.at !== void 0 && p2 && (ae2.measure(), ae2.lay.abs = { x: ae2.lay.abs?.x ?? 0, y: Math.round(ae2.at - p2.mh / 2) }), de2();
  }
  function pe2(t2) {
    if (o2() || r2.lock || r2.ups < 2) return;
    let n3 = r2.tl, i3 = r2.ups, s3 = kr(n3), c3 = kr(n3 + i3), l3 = { tuy: 0, linhThach: 0 };
    for (let e4 = 0; e4 < i3; e4++) {
      let t3 = Er(n3 + e4, r2.lvl);
      l3.tuy += t3.tuy, l3.linhThach += t3.linhThach;
    }
    Gl(e3.w.scene, go(t2), { title: F(`ui.lk.mode.toi`), icon: `loi-the`, from: F(`ui.lk.lvOf`, { n: n3 }), to: F(`ui.lk.lvOf`, { n: n3 + i3 }), n: i3, action: F(`ui.lk.toiN`, { n: i3 }), costs: [{ item: be, have: r2.tuy, need: l3.tuy }, { cur: `linhThach`, have: r2.linh, need: l3.linhThach }], gains: [...Mp.map((e4) => ({ icon: as(e4), label: Aa(e4), value: V(e4, s3[e4] ?? 0), next: V(e4, c3[e4] ?? 0) })), { icon: `lk-xich`, label: F(`ui.lk.res`), value: Bp(Mr(n3)), next: Bp(Mr(n3 + i3)) }], valid: () => (R.lk?.tl ?? 0) === n3 && !Ca(`lkTemper`) && Fi(`loiTuy`) >= l3.tuy && (R.linhThach ?? 0) >= l3.linhThach, pending: a2, run: () => C2(i3) });
  }
  let me2 = [];
  function he2(t2, c3) {
    if (me2.length = 0, r2.trial) {
      let e4 = r2.trial.ends, n3 = () => F(`ui.lk.inTrial`, { time: Xi(Zi(e4, na.sec)) }), i3 = t2.add(new Dc(c3, { grow: 1 }, `padlock`, n3())), a3 = i3.kids[1];
      Go(i3, () => {
        let e5 = n3();
        a3.text !== e5 && (a3.text = e5);
      });
      return;
    }
    if (r2.lock) {
      sl(t2, c3, r2.lock);
      return;
    }
    let l3 = X(), u3 = (e4, t3) => Z(c3, l3 ? t3 : e4), d3 = n2.mode === `toi`, f3 = t2.add(new W(c3, { dir: `col`, align: `stretch`, gap: u3(d3 ? 12 : 26, 10), grow: 1, pad: [0, 0, X() ? 0 : Z(c3, d3 ? 6 : 26), 0] })), p3 = (e4, t3) => (e4.add(t3), gl.add(t3), t3);
    if (n2.mode === `toi`) {
      let t3 = [z.item(be), r2.tuy, r2.tc.tuy], n3 = [F(`ui.money.linhThach`), r2.linh, r2.tc.linhThach], i3 = f3.add(new W(c3, { dir: `row`, align: `center`, gap: u3(20, 16), pad: [0, u3(4, 0)] }));
      i3.add(eu(c3, e3.w.scene, { item: be, have: r2.tuy, need: r2.tc.tuy })), l3 && i3.add(new U(c3, { w: 1.5, h: Z(c3, 34) }, `tl-cost-div`, { r: 1, fill: H.sky300 })), i3.add(eu(c3, e3.w.scene, { cur: `linhThach`, have: r2.linh, need: r2.tc.linhThach }));
      let d4 = pu([{ item: be, have: r2.tuy, need: r2.tc.tuy }, { cur: `linhThach`, have: r2.linh, need: r2.tc.linhThach }]);
      if (d4) {
        gl.add(hu(f3, c3, e3.w.scene, d4, { len: Z, lit: Q }));
        return;
      }
      let m4 = f3.add(new W(c3, { dir: `row`, align: `center`, justify: `end`, gap: u3(14, 12) }));
      if (r2.ups >= 2) {
        let e4 = m4.add(new J(c3, {}, { variant: `line`, size: `lg`, icon: `upgrade`, busy: a2.at(r2.ups), disabled: o2(), reason: s2(), text: F(`ui.lk.toiN`, { n: r2.ups }), dims: { h: u3(54, 40), minW: u3(130, 110) }, px: Q(c3, l3 ? 14.5 : 20) }, () => pe2(e4)));
        me2.push([e4, u3(54, 40)]), gl.add(e4);
      }
      p3(m4, Tl(c3, { text: F(`ui.lk.mode.toi`), busy: a2.at(1), disabled: o2() || !r2.canToi, reason: s2() ?? (r2.canToi ? void 0 : Zl(Ma(t3, n3))?.()), costs: [{ item: be, have: r2.tuy, need: r2.tc.tuy }, { cur: `linhThach`, have: r2.linh, need: r2.tc.linhThach }] }, () => C2(), { w: [224, 150], h: [66, 46], px: [20.5, 14.5], cpx: [18.5, 12.5], ic: [22, 15] }));
      return;
    }
    let m3 = r2.block === `turn`, h3 = f3.add(new W(c3, { dir: `row`, align: `center`, justify: l3 ? `center` : `between`, gap: u3(16, 8) }));
    h3.add(nu(c3, `podium-winner`, F(`ui.lk.week0`).split(/[:：]/)[0].trim(), () => Ki(`loiKiep`), { ic: [30, 20], px: [19.5, 12.5] })), l3 && h3.add(new U(c3, { w: 1.5, h: Z(c3, 34) }, `tl-cost-div`, { r: 1, fill: H.sky300 }));
    let g3 = h3.add(eu(c3, e3.w.scene, { item: Ye, have: r2.phu, need: r2.free > 0 ? 0 : 1 })).kids[1]?.kids[0];
    if (!L.narrow && g3 instanceof q && g3.setWrap(Z(c3, 136)), m3) {
      gl.add(hu(f3, c3, e3.w.scene, du(Ye, (e4) => {
        ra(Ye), w2(e4);
      }), { len: Z, lit: Q }));
      return;
    }
    let _3 = r2.nx.k + 1, y2 = r2.free > 0 ? `${F(`ui.lk.free`)} ${r2.free}/1` : `${z.item(Ye)} 1`;
    p3(f3.add(new W(c3, { dir: `row`, align: `center`, justify: `end` })), Tl(c3, { text: r2.nx.luyen ? F(`ui.lk.luyenGo`, { n: _3 }) : F(`ui.lk.go`, { n: _3 }), busy: i2.at(`go`), disabled: o2() || !!r2.block, reason: s2() ?? (r2.block ? F(`msg.loiKiep.block.${r2.block}`) : void 0), costs: [], sub: y2, subIcon: r2.free > 0 ? `loi-kiep` : ze[Ye]?.icon, subTop: !l3 }, v2, { w: [216, l3 ? 232 : 132], h: [64, 46], px: [22, 15.5], cpx: [17, 11.5], ic: [24, 16] }));
  }
  function ge2() {
    if (X() && P2 && P2.mode !== n2.mode && P2.sg.c.active) {
      let e4 = P2;
      e4.sg.clear(), ne2.stage(e4.sg, e4.side, e4.cw, e4.ch);
    }
    fe2();
    let t2 = JSON.stringify([Oi.locale, n2.mode, r2.lk, r2.realm, r2.phu, r2.tuy, Vl(r2.linh, r2.tc?.linhThach), r2.ups, r2.free, r2.block, r2.lock, r2.guards.map((e4) => e4.name), r2.best, Gi.rank.loiKiep?.length, Gi.rankMe.loiKiep, i2.on, a2.on, a2.key]);
    M2?.c.active && M2.sig !== t2 && (M2.sig = t2, M2.clear(), E2(M2, e3.r), M2.add(S2(e3.r))), re2.sync(t2, t2, n2.mode), e3.setFoot(`${t2}|${r2.trial?.ends ?? ``}`, L.narrow ? he2 : null);
    for (let [e4, t3] of me2) e4.c.active && (e4.lay.h = t3);
  }
  e3.watch(() => {
    let e4 = Hp();
    i2.on, a2.on, Gi.rank.loiKiep, Gi.rankMe.loiKiep, e4.trial && na.sec, (l2 >= 0 && e4.tl > l2 || u2 >= 0 && e4.n > u2) && c2++, l2 = e4.tl, u2 = e4.n, e4.trial && i2.on && t(() => {
      i2.done(), qi(`tuLuyen`, false);
    }), r2 = e4, t(ge2);
  });
}
var Wp = () => !L.short, Gp = { head: [45, 31], fs: [27, 16.6], padL: [28, 21], coin: [36, 24], xd: [36, 24], xr: [27, 24], rim: [3, 2], coinR: [76, 58] }, Kp = 60, qp = 360 / 224, Jp = 0.34, Yp = 0.58, Xp = (e3) => Math.round(e3 * qp), Zp = 720, Qp = (e3) => {
  let t2 = bi[e3];
  return [[qe, t2.dang], [Se, t2.tuy]].filter(([, e4]) => e4 > 0);
};
function $p(e3) {
  let n2 = new Oa(), r2 = t(() => ya.ttDrawn.seq), i2 = L.narrow, a2 = Vc(_e, is(_e, Il)), o2 = null, s2 = null, c2 = null, l2 = -1, u2 = ``, d2 = [], f2 = [], p2 = (e4, t2) => {
    if (n2.on || Ca(`ttDraw`)) return;
    let r3 = ya.ttDrawn.seq;
    n2.run(() => B(`ttDraw`, t2 ? { n: 1, free: true } : { n: e4 }), { key: t2 ? `free` : e4, until: () => ya.ttDrawn.seq !== r3 });
  };
  function m2(t2, n3, r3, i3, a3 = {}, o3 = false) {
    let s3 = !!bi[n3].top, c3 = Xp(r3), l3 = new W(t2, { w: r3, h: c3, ...a3 });
    l3.add(new mc(t2, { abs: { x: 0, y: 0 }, w: r3, h: c3 }, s3 ? `ui/qt-la-vang-b` : `ui/qt-la-b`, r3));
    let u3 = l3.add(new W(t2, { abs: { x: 0, y: Math.round(c3 * Jp) }, w: r3, h: Math.round(c3 * Yp), dir: `col`, align: `center`, justify: `center`, gap: 1 }));
    if (s3 && r3 >= 72) {
      if (o3) l3.add(new U(t2, { abs: { x: -24, y: Math.round(c3 * 0.25) }, w: r3 + 48, dir: `row`, justify: `center` }, ``, null)).add(new U(t2, { pad: [2, 7] }, `qt-tag`, { r: $a.lg, fill: [[0, `#fffbe8`], [1, `#ffe9a8`]], border: [1.5, H.gold600], drop: [[1, 0, `rgba(150,100,20,0.35)`]] })).add(new q(t2, {}, { px: Vo(t2, 16), weight: 800, color: G.title }, 1.15, 1, F(`ui.tt.qtTop`)));
      else {
        let e4 = new q(t2, {}, { ...so(t2.fs(r3 < 90 ? `xs` : `sm`), `#ffffff`, 3), weight: 900, align: `center` }, 1.15, 1, F(`ui.tt.qtTop`));
        e4.measure(), e4.mw <= r3 - 6 ? (e4.lay.w = r3, u3.add(e4)) : e4.destroy();
      }
    }
    let d3 = u3.add(new W(t2, { dir: `row`, gap: 0, justify: `center` })), f3 = Qp(n3), p3 = Math.round(r3 * (f3.length > 1 ? 0.44 : 0.68)), m3 = so(o3 ? Vo(t2, 22) : Math.max(10, Math.round(p3 * 0.32)), `#ffffff`, o3 ? 4 : 3);
    return f3.forEach(([n4, r4], a4) => {
      let s4 = { uid: `${i3}-${a4}`, id: n4, qty: r4, bound: true }, c4 = d3.add(new W(t2, { w: p3, h: p3 }));
      c4.add(new K(t2, p3, ss(s4).icon ?? n4)).lay.abs = { x: 0, y: 0 }, c4.add(new q(t2, { abs: { r: -2, b: -2 } }, m3, 1, 1, o3 ? `×${I(r4)}` : I(r4))), c4.onTap(() => us(e3, c4, { item: s4 }));
    }), l3;
  }
  let h2 = (e4, t2, n3, r3) => {
    let i3 = Math.round(r3 * 2), a3 = n3 + Xp(r3) * 0.63;
    return new mc(e4, { abs: { x: Math.round(t2 + r3 / 2 - i3 / 2), y: Math.round(a3 - i3 / 2) } }, `vfx/qt-glow`, i3);
  };
  function g2(t2, n3, r3, i3, a3, o3) {
    let s3 = !!bi[n3].top, c3 = Xp(a3), l3 = new W(t2, { w: a3, h: c3 }), u3 = s3 ? l3.add(h2(t2, 0, 0, a3)) : null, p3 = l3.add(m2(t2, n3, a3, `qt${r3}`, { abs: { x: 0, y: 0 } })), g3 = Math.min(c3, Math.round(a3 / 0.62)), _3 = l3.add(new K(t2, g3, s3 ? `qt-que-vang` : `qt-que`));
    _3.lay.abs = { x: (a3 - g3) / 2, y: c3 - g3 };
    let v3 = () => {
      _3.shown = false, p3.shown = true, u3 && (u3.shown = true);
    };
    if (!o3 || wa()) return v3(), l3;
    p3.shown = false, u3 && (u3.shown = false);
    let y3 = false;
    return d2.push(e3.time.delayedCall(250 + (s3 ? i3 * Kp + 260 : r3 * Kp), () => {
      if (y3 || !l3.c.active) return;
      y3 = true;
      let t3 = { f: 1 };
      Ci.sfx(`qt-flip`, { gain: 0.7 }), e3.tweens.add({ targets: t3, f: 0, duration: 90, ease: `Sine.easeIn`, onUpdate: () => Yc(l3, { sx: Math.max(0.02, t3.f) }), onComplete: () => {
        v3(), s3 && Ci.sfx(`qt-top`), e3.tweens.add({ targets: t3, f: 1, duration: 120, ease: `Back.easeOut`, onUpdate: () => Yc(l3, { sx: Math.max(0.02, t3.f) }), onComplete: () => Yc(l3) });
      } });
    })), f2.push(() => {
      y3 || (y3 = true, v3());
    }), l3;
  }
  function _2(t2) {
    if (!o2 || !s2 || !c2) return;
    let u3 = c2, h3 = ya.ttDrawn.seq, _3 = h3 > r2 ? ya.ttDrawn.got : [];
    d2.forEach((e4) => e4.remove()), d2.length = 0, f2 = [], l2 = h3, o2.clear(), s2.clear();
    let y3 = xo(e3, Zp) - (Wp() ? 2 * Ml(i2 ? Gp.rim[1] : Gp.rim[0]) : 0), b3 = y3 - 28, x3 = L.short, S3 = (e4) => Math.round(e4 * no() * Bi() / u3.k), C2 = Wp(), w2 = Math.round(y3 * (C2 ? i2 ? _3.length > 1 ? 0.5 : 0.58 : _3.length > 1 ? 0.36 : 0.42 : i2 ? x3 ? 0.46 : _3.length > 1 ? 0.55 : 0.72 : _3.length > 1 ? 0.4 : 0.5)), T2 = o2.add(new W(u3, { w: y3, h: w2, shrink: 0 }));
    T2.add(new vs(u3, { abs: { x: 0, y: 0 }, w: y3, h: w2 }, Ti(Ei(`art/quan-tinh-canh`) ? `art/quan-tinh-canh` : `art/quan-tinh`), { corners: [$a.lg, $a.lg, 0, 0], focus: [0.5, 0.6] })), C2 || T2.add(new fo(u3, { abs: { x: 0, y: 0 }, w: Math.round(y3 * 0.5), h: Math.round(w2 * 0.3) }, (e4, t3, n3, r3) => {
      e4.save(), e4.beginPath(), e4.roundRect(0, 0, n3, r3, [$a.lg * t3, 0, 0, 0]), e4.clip(), e4.scale(1, r3 / n3);
      let i3 = e4.createRadialGradient(0, 0, 0, 0, 0, n3);
      i3.addColorStop(0, `rgba(0,0,0,0.33)`), i3.addColorStop(0.5, `rgba(0,0,0,0.18)`), i3.addColorStop(1, `rgba(0,0,0,0)`), e4.fillStyle = i3, e4.fillRect(0, 0, n3, n3), e4.restore();
    })).update(`0`);
    let E2 = T2.add(new W(u3, { abs: { x: 0, y: 0 }, w: y3, dir: `row`, align: `center`, gap: 8, pad: [i2 ? 8 : 12, i2 ? 40 : 52, 0, i2 ? 10 : 14] }));
    E2.shown = !C2, i2 && E2.add(new K(u3, x3 ? 26 : 30, `quan-tinh`)), E2.add(new q(u3, { grow: 1, shrink: 1 }, i2 ? so(x3 ? Math.round(u3.fs(`x2`) * 1.45) : u3.fs(`xl`), `#ffffff`, 4) : { px: 23 * Wa() * u3.tz, weight: 900, color: `#ffffff`, halo: `rgba(20, 24, 64, 0.45)`, stroke: 1.5, shadowY: 1.5 }, 1.2, 1, F(`ui.tt.qt`)));
    let D2 = E2.add(new J(u3, {}, { size: L.row, variant: `line`, icon: `scroll-unfurled`, text: F(`ui.kd.odds`) }, () => qc(e3, go(D2), F(`ui.tt.qt`), bi.map((e4, t3) => ({ name: `${e4.top ? `${F(`ui.tt.qtTop`)}: ` : ``}${Qp(t3).map(([e5, t4]) => `${z.item(e5)} ×${t4}`).join(` · `)}`, gold: !!e4.top, pct: `${I(e4.w)}%` })), F(`ui.tt.qtOddsNote`, { n: 40 }), 300)));
    E2.add(new Co(u3, i2 ? {} : { w: 30, h: 30 }, F(`ui.tt.qt`), [[`quan-tinh`, F(`ui.tt.qtHow`, { n: 40 })]]));
    let O2 = C2 ? Math.round(w2 * 0.08) : i2 ? 50 : 52, k2 = Math.round(w2 * (C2 ? 0.25 : 0.22)), ee2 = Math.round(w2 * (i2 ? 0.1 : 0.12)), A2 = so(i2 ? u3.fs(`xl`) : Vo(u3, 27), `#ffffff`, i2 ? 3.5 : 5);
    (i2 ? [[0, 0.15, ee2], [mi, 0.37, 0], [1, 0.65, 0], [2, 0.86, ee2]] : [[0, 0.233, ee2], [1, 0.394, 0], [mi, 0.609, 0], [2, 0.795, ee2]]).forEach(([e4, t3, n3]) => {
      let r3 = !!bi[e4].top, a3 = Math.round(k2 * (r3 ? i2 ? 1.3 : 1.4 : 1)), o3 = Xp(a3), s3 = Math.round(y3 * t3 - a3 / 2), c3 = O2 + n3 - (r3 && !i2 ? Math.round(k2 * 0.5) : 0);
      T2.add(m2(u3, e4, a3, `qp${e4}`, { abs: { x: s3, y: c3 } }, !i2)), T2.add(new q(u3, { abs: { x: s3 - 20, y: c3 + o3 + 2 }, w: a3 + 40 }, { ...A2, align: `center` }, 1.15, 1, `${I(bi[e4].w)}%`));
    });
    let j2 = o2.add(new W(u3, { dir: `col`, align: `stretch`, gap: 6, pad: [0, 14] }));
    if (_3.length) {
      let e4 = i2 ? 6 : 10, n3 = _3.length > 1 ? Math.min(S3(x3 ? 40 : i2 ? 46 : 64), Math.floor((b3 - e4 * 4) / 5)) : Math.min(S3(96), Math.floor(b3 * 0.3)), r3 = j2.add(new W(u3, { dir: `row`, justify: `center` })).add(new fs(u3, { pad: [2, 0], w: Math.min(b3, 5 * n3 + 4 * e4) }, e4, e4, `center`));
      _3.forEach((e5, i3) => r3.add(g2(u3, e5, i3, _3.length, n3, t2))), r3.onTap(() => {
        d2.forEach((e5) => e5.remove()), d2.length = 0, f2.forEach((e5) => e5()), f2 = [];
      });
      let a3 = { [qe]: 0, [Se]: 0 };
      for (let e5 of _3) for (let [t3, n4] of Qp(e5)) a3[t3] = (a3[t3] ?? 0) + n4;
      j2.add(new q(u3, {}, { px: i2 ? u3.fs(`lg`) : Vo(u3, 19), weight: 800, color: G.title, align: `center` }, 1.3, 2, F(`ui.tt.qtGot`, { list: Object.entries(a3).filter(([, e5]) => e5 > 0).map(([e5, t3]) => `${z.item(e5)} ×${I(t3)}`).join(` · `) }))).setWrap(b3);
    }
    let M2 = _3.length ? ya.ttDrawn.wp : R.tt?.wp ?? 0;
    j2.add(new W(u3, { dir: `row`, align: `center`, gap: 6 })).add(new Fc(u3, { grow: 1, shrink: 1, pad: [2, x3 ? S3(14) : i2 ? 14 : 106, 0, x3 ? S3(14) : i2 ? 14 : 106] }, { px: C2 ? Q(u3, i2 ? 13 : 19.5) : u3.fs(`lg`), weight: 800, color: G.title, align: `center` }, H.gold500, { h: C2 ? Z(u3, i2 ? 9 : 14) : x3 ? S3(11) : i2 ? 12 : 18 })).set(M2, 40, F(`ui.tt.qtPity`, { n: 40 - M2 }));
    let N2 = Fi(_e), P2 = _i(R.tt, Li()) > 0, te2 = Ca(`ttDraw`), ne2 = n2.on ? F(`ui.kit.loadLate`) : void 0;
    if (C2) {
      v2(u3, N2, P2, te2, ne2), c2.dirty();
      return;
    }
    let re2 = s2.add(new W(u3, { dir: i2 ? `col` : `row`, align: i2 ? `stretch` : `center`, gap: i2 ? 8 : 12, grow: 1, shrink: 1 })), ie2 = re2.add(new W(u3, { dir: `row`, align: `center`, gap: i2 ? 8 : 14, grow: 1, shrink: 1 })), ae2 = ie2.add(Hl(u3, { item: _e, have: N2, need: +!P2 }));
    i2 ? ie2.add(new U(u3, { w: 1.5, h: 18, shrink: 0 }, `qt-bar`, { r: 0, fill: H.ink500 })) : Ro(ae2), ie2.add(new es(u3, { grow: 1, shrink: 1 }, { px: u3.fs(x3 ? `lg` : `md`), weight: 600, color: G.body }, F(P2 ? `ui.tt.qtFreeOn` : `ui.tt.qtFreeOff`), 1.3));
    let oe2 = i2 && !x3 ? $o(re2, u3, void 0, null).acts : re2.add(new W(u3, { dir: `row`, align: `center`, justify: `end`, gap: 8 })), se2 = (e4, t3) => i2 ? { size: x3 ? L.ctl : `lg`, icon: e4, text: t3, ...!x3 && { dims: { minW: 128 } } } : { size: L.ctl, icon: e4, text: t3 }, ce2 = i2 ? `quan-tinh` : ze.quanTinhLenh?.icon || `quan-tinh`, le2 = (t3, r3) => {
      let o3 = t3 === 1 && P2;
      return !o3 && N2 < t3 ? (t3 === 1 && oe2.add(gu(u3, e3, du(_e, a2), i2 && !x3 ? `lg` : L.ctl)), true) : (oe2.add(new J(u3, {}, { variant: r3 ? `gold` : `line`, ...se2(ce2, F(o3 ? `ui.tt.qtFree` : t3 === 1 ? `ui.tt.qtX1` : `ui.tt.qtX10`)), busy: n2.at(o3 ? `free` : t3), disabled: n2.on || !!te2, reason: ne2 ?? (te2 || void 0) }, () => p2(t3, o3))), false);
    };
    le2(1, P2) || le2(10, !P2), c2.dirty();
  }
  function v2(t2, r3, i3, o3, c3) {
    if (!s2) return;
    let l3 = X(), u3 = (e4, t3) => l3 ? t3 : e4, d3 = s2.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, u3(12, 10)), grow: 1, shrink: 1 })), f3 = l3 ? d3.add(new W(t2, { dir: `row`, align: `center` })) : null, m3 = d3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, u3(16, 10)) }));
    (f3 ?? m3).add(eu(t2, e3, { item: _e, have: r3, need: +!i3, noName: !l3 })), l3 || m3.add(new W(t2, { grow: 1 }));
    let h3 = { w: [225, 150], h: [56, 46], px: [21, 15], cpx: [18, 13.5], ic: [22, 17] }, g3 = (e4, s3) => {
      let u4 = e4 === 1 && i3, d4 = !u4 && r3 < e4, f4 = m3.add(Tl(t2, { text: F(e4 === 1 ? u4 ? `ui.tt.qt` : `ui.tt.qtX1` : `ui.tt.qtX10`), variant: s3 ? `gold` : `line`, busy: n2.at(u4 ? `free` : e4), disabled: n2.on || !!o3, reason: c3 ?? (o3 || void 0), ...u4 ? { sub: `${F(`ui.lk.free`)} 1/1`, costs: [] } : { costs: [{ item: _e, have: r3, need: e4 }] } }, () => d4 ? a2(f4) : p2(e4, u4), h3));
      l3 && (f4.lay.grow = 1, f4.lay.minW = 0, f4.lay.w = 0);
    };
    !i3 && r3 < 1 ? hu(d3, t2, e3, du(_e, a2), { len: Z, lit: Q }) : (g3(1, true), r3 >= 10 && g3(10, false));
    let _3 = d3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 8) }));
    _3.add(new K(t2, Z(t2, u3(30, 22)), `scroll-unfurled`)), _3.add(new W(t2, { dir: `col`, align: `stretch` })).add(new q(t2, {}, { px: Q(t2, u3(18, 12.5)), weight: 800, color: G.title }, 1.2, 0, F(`ui.kd.odds`))), _3.tapMin = 36, _3.onTap(() => qc(e3, go(_3), F(`ui.tt.qt`), bi.map((e4, t3) => ({ name: `${e4.top ? `${F(`ui.tt.qtTop`)}: ` : ``}${Qp(t3).map(([e5, t4]) => `${z.item(e5)} ×${t4}`).join(` · `)}`, gold: !!e4.top, pct: `${I(e4.w)}%` })), F(`ui.tt.qtOddsNote`, { n: 40 }), 300));
  }
  let y2 = Wp(), b2 = (e4) => L.narrow ? e4[1] : e4[0], x2 = yo(e3, { x: e3.scale.width / 2, y: e3.scale.height / 2, w: 0, h: 0 }, (e4, t2, n3) => {
    if (y2) {
      let t3 = e4.add(new U(n3, { dir: `col`, align: `stretch`, gap: 6 }, `tl-c-pop-in`, { r: $a.lg, fill: `#ffffff` }));
      o2 = t3.add(new W(n3, { dir: `col`, align: `stretch`, gap: 6 })), s2 = t3.add(new W(n3, { dir: `row`, gap: 8, align: `center`, pad: [6, 14, 12, 14] }));
    } else o2 = e4, s2 = t2;
    c2 = n3, _2(false);
  }, y2 ? { width: Zp, place: `center`, bleed: true, cloud: false, face: { key: `tl-c-pop`, spec: Wl }, pad: [0, Ml(b2(Gp.rim)), Ml(b2(Gp.rim)), Ml(b2(Gp.rim))], head: (e4, t2) => {
    let n3 = e4.add(new W(t2, { dir: `row`, align: `center`, h: Z(t2, b2(Gp.head)), pad: [0, Z(t2, b2(Gp.xr) + b2(Gp.xd) / 2 + 10), 0, Z(t2, b2(Gp.padL))], gap: Z(t2, 10) }));
    n3.add(new q(t2, { grow: 1, shrink: 1 }, { px: Q(t2, b2(Gp.fs)), weight: 800, color: `#ffffff`, halo: H.navy950, stroke: 2, shadowY: 0 }, 1.15, 1, F(`ui.tt.qt`))), n3.add(new Lo(t2, { shrink: 0 }, F(`ui.tt.qt`), [[`quan-tinh`, F(`ui.tt.qtHow`, { n: 40 })]], Z(t2, b2(Gp.coin))));
  }, closeSize: b2(Gp.xd) / Vi(), closeAt: { r: Ml(b2(Gp.xr) - b2(Gp.xd) / 2), y: Ml((b2(Gp.head) - b2(Gp.xd)) / 2) } } : { width: Zp, place: `center`, bleed: true, cloud: false, closeSize: L.narrow ? 28 : 32 }), S2 = ao(() => {
    let e4 = ya.ttDrawn.seq, i3 = JSON.stringify([e4, R.tt?.wp, R.tt?.free, Fi(_e), n2.on, n2.key]);
    i3 !== u2 && (u2 = i3, t(() => _2(e4 !== l2 && e4 > r2)));
  });
  x2.top.c.once(iu.GameObjects.Events.DESTROY, () => {
    S2(), n2.done(), d2.forEach((e4) => e4.remove());
  });
}
var em = (e3) => ({ px: bl(e3, 13) ?? e3.fs(`sm`), h: X() ? 29 * no() / e3.k : ml(e3, 32, 30), pad: 6 }), tm = (e3) => e3.variant === `gold` ? 1.16 : 1, nm = class extends W {
  key = ``;
  base;
  constructor(e3, t2, n2) {
    super(e3, t2), this.base = n2;
  }
  find() {
    let e3 = [], t2 = null, n2 = (r2) => {
      if (r2 instanceof J) {
        e3.push(r2);
        return;
      }
      !t2 && r2 instanceof Xa && this.base.name && r2.text === this.base.name && (t2 = r2);
      for (let e4 of r2.kids) n2(e4);
    };
    for (let e4 of this.kids) n2(e4);
    return { bs: e3, name: t2 };
  }
  arrange(e3, t2, n2, r2) {
    let { bs: i2, name: a2 } = this.find(), o2 = `${Math.round(n2)}|${i2.map((e4) => e4.label.text).join(`|`)}|${a2?.text ?? ``}`;
    o2 !== this.key && n2 > 0 && i2.length && (this.key = o2, this.plan(n2, i2, a2), this.root.dirty()), super.arrange(e3, t2, n2, r2);
  }
  plan(e3, t2, n2) {
    let r2 = this.base, i2 = this.root.fs(`xs`);
    t2.forEach((e4) => {
      e4.set({ px: r2.px * tm(e4), dims: { h: r2.h, pad: [0, r2.pad] } }), e4.lay.h = r2.h, e4.label.style({ wrap: void 0, maxLines: 0 });
    });
    let a2 = (e4) => {
      n2 instanceof q ? n2.setWrap(e4) : n2?.style({ wrap: e4 });
    };
    n2 && (n2.shown = true, n2.style({ px: i2 }), a2(1e4));
    let o2 = this.kids.filter((e4) => e4.shown && !e4.lay.abs), s2 = this.lay.gap ?? 0, c2 = () => {
      for (let e4 of o2) e4.measure();
      return o2.reduce((e4, t3, n3) => e4 + (t3.lay.grow ? 0 : t3.mw) + (n3 ? s2 : 0), 0) - e3 + 4;
    }, l2 = (e4) => e4.fontCtx().measureText(e4.text).width / e4.k, u2 = (e4) => Math.max(0, ...e4.text.split(/[^\S\u00a0]+/).map((t3) => e4.fontCtx().measureText(t3).width)) / e4.k, d2 = [...t2.map((e4) => e4.label), ...n2 ? [n2] : []], f2 = c2();
    if (f2 <= 0) return;
    let p2 = d2.reduce((e4, t3) => e4 + l2(t3), 0), m2 = Math.max(0.8, (p2 - f2) / p2);
    if (t2.forEach((e4) => {
      e4.set({ px: r2.px * m2 * tm(e4) }), e4.lay.h = r2.h;
    }), n2 && n2.style({ px: i2 * m2 }), f2 = c2(), f2 <= 0) return;
    let h2 = d2.reduce((e4, t3) => e4 + l2(t3), 0), g2 = (e4) => Math.max(u2(e4) + 1, l2(e4) - f2 * l2(e4) / h2);
    t2.forEach((e4) => {
      e4.label.style({ wrap: g2(e4.label), maxLines: 2, align: `center` }), e4.set({ dims: { h: Math.round(r2.h * 1.45), pad: [0, r2.pad] } }), e4.lay.h = Math.round(r2.h * 1.45);
    }), n2 && a2(g2(n2)), f2 = c2(), f2 > 0 && n2 && (n2.shown = false, c2());
  }
}, rm = { d: { my: 20, mx: [14, 38, 62, 86], ms: 0.17, sky: [49.5, 51.8], sw: 0.61, cap: 79.4, head: [3, 3] }, m: { my: 23, mx: [14, 38, 62, 86], ms: 0.1, sky: [50, 60], sw: 0.43, cap: 84, head: [3, 3] } }, im = (e3) => `icon/pt-face-${e3}`, am = (e3) => F(`ui.tt.ph.${e3}`), om = (e3) => F(`ui.tt.tu.${e3}`), sm = (e3) => di.find((t2) => t2.id === e3).tu, cm = (e3) => Object.entries(e3).filter(([, e4]) => e4).map(([e4, t2]) => `${Aa(e4)} ${V(e4, t2)}`).join(` · `), lm = (e3, t2) => Object.fromEntries(Object.entries(e3).map(([e4, n2]) => [e4, (n2 ?? 0) * t2]));
function um(e3, t2, n2, r2, i2, a2) {
  let o2 = e3.add(new U(t2, { dir: `row`, align: `center`, gap: 8, pad: [ml(t2, 3, 6), 10] }, a2 ? `tt-strip-ok` : `tt-strip`, { r: $a.lg, fill: a2 ? H.sky50 : H.gold100 }));
  o2.add(new K(t2, ml(t2, 26, L.narrow ? 26 : 30), n2));
  let s2 = o2.add(Y(t2, r2, { fs: `sm`, w: 700, c: G.title, wrap: true, lay: { grow: 1, shrink: 1 } })), c2 = o2.add(Y(t2, i2, { fs: L.narrow ? `md` : `lg`, w: 800, c: a2 ? G.up : G.title, lay: { shrink: 0 } }));
  X() ? (s2.style({ px: Q(t2, 12.3) }), c2.style({ px: Q(t2, 13) })) : (fl(s2, t2, 13), fl(c2, t2, 15));
}
var dm = () => {
  let e3 = R.tt?.n;
  return ri.find((t2) => (e3?.[t2] ?? 0) > 0 && (e3?.[t2] ?? 0) < 28) ?? ri.find((t2) => (e3?.[t2] ?? 0) < 28) ?? ri[0];
};
function fm(e3) {
  let t2 = R.tt, n2 = ai(t2), r2 = $i(R), i2 = t2?.n[e3] ?? 0, a2 = fi(t2, e3), o2 = Li(), s2 = Fi(qe), c2 = Fi(Se), l2 = R.linhThach ?? 0, u2 = ii(n2), d2 = 0;
  for (let e4 = 0, t3 = 0, r3 = a2 ? 4 - i2 % 4 : 0; e4 < r3; e4++) {
    let r4 = ii(n2 + e4);
    if (t3 + r4 > s2) break;
    t3 += r4, d2++;
  }
  let f2 = t2?.luc ?? 0, p2 = li(t2), m2 = si(f2, r2), h2 = oi(t2), g2 = 0;
  for (let e4 = f2, t3 = 0, n3 = 0; e4 < f2 + 100 && e4 < p2; e4++) {
    let i3 = si(e4, r2);
    if (t3 + i3.tuy > c2 || n3 + i3.linhThach > l2) break;
    t3 += i3.tuy, n3 += i3.linhThach, g2++;
  }
  let _2 = n2 >= 112, v2 = i2 >= 28, y2 = f2 >= p2;
  return { tt: t2, lit: n2, lvl: r2, n: i2, nx: a2, dang: s2, tuy: c2, linh: l2, cost1: u2, ups: d2, luc: f2, gate: p2, lc: m2, tuLit: h2, lups: g2, full: _2, phFull: v2, atGate: y2, free: _i(t2, o2), canLight: !v2 && s2 >= u2, canLuc: !y2 && c2 >= m2.tuy && l2 >= m2.linhThach, lock: Ca(`ttLight`), phs: ri.map((e4) => t2?.n[e4] ?? 0) };
}
function pm(e3) {
  e3.bodyScroll = true, e3.big = 34;
  let n2 = { mode: `sao`, ph: t(dm), tapped: false }, r2 = t(() => fm(n2.ph)), i2 = e3.pending(), a2 = e3.pending(), o2 = e3.pending(), s2 = () => i2.on || a2.on || o2.on, c2 = () => s2() ? F(`ui.kit.loadLate`) : void 0, l2 = [], u2 = null, d2 = [], f2 = [], p2 = null, m2 = null, h2 = null, g2 = null, _2 = 0, v2 = { x: 0, y: 0, w: 0, h: 0 }, y2 = 1 / 0, b2 = 0, x2 = null, S2 = null, C2 = ``, w2 = () => {
    r2 = t(() => fm(n2.ph)), De2();
  }, T2 = (e4) => {
    n2.mode = e4, w2();
  }, E2 = (e4) => {
    n2.tapped = true, e4 !== n2.ph && (n2.ph = e4, Ci.sfx(`click`)), w2();
  };
  e3.w.scene.data.set(`tt`, { mode: T2, ph: E2, qt: () => $p(e3.w.scene) });
  let D2 = (e4 = 1) => {
    if (s2() || r2.lock || !r2.nx) return;
    let t2 = n2.ph, a3 = r2.n;
    i2.run(() => {
      k2.arm(), B(`ttLight`, e4 > 1 ? { ph: t2, k: e4 } : { ph: t2 });
    }, { key: e4, until: () => (R.tt?.n[t2] ?? 0) !== a3, then: k2.then });
  }, O2 = (e4 = 1) => {
    if (s2() || r2.lock) return;
    let t2 = r2.luc;
    a2.run(() => {
      k2.arm(), B(`ttLuc`, e4 > 1 ? { n: e4 } : {});
    }, { key: e4, until: () => (R.tt?.luc ?? 0) !== t2, then: k2.then });
  }, k2 = Vs({ mods: () => pi(R.tt), main: () => ({ n: { ...R.tt?.n ?? {} }, luc: R.tt?.luc ?? 0 }), key: () => `${n2.mode}|${n2.ph}`, headOf: (e4, t2) => {
    if (t2.luc > e4.luc) return F(`ui.tt.lucHead`, { n: I(t2.luc) });
    let n3 = ri.find((n4) => (t2.n[n4] ?? 0) > (e4.n[n4] ?? 0));
    return n3 ? F(`ui.tlfb.head.star`, { name: am(n3), n: t2.n[n3] }) : ``;
  } }), ee2 = (e4) => new pc(e4, { icon: ia.tinhTu, what: fc(`tinhTu`), total: Ms(`tinhTu`), sys: `tinhTu` }), A2 = Vc(qe, is(qe, Il)), j2 = Vc(Se, is(Se, Il)), M2 = () => r2.tuy < r2.lc.tuy ? du(Se, j2) : r2.linh < r2.lc.linhThach ? fu(r2.linh, r2.lc.linhThach) : null, N2 = (e4, t2) => {
    let i3 = [[`sao`, F(`ui.tt.mode.sao`), { icon: `tinh-dang`, badge: r2.canLight && !r2.full }], [`luc`, F(`ui.tt.mode.luc`), { icon: `tinh-luc`, badge: r2.canLuc }]], a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, X() ? 8 : 12) }));
    a3.add(Nl(t2, i3, n2.mode, T2)), X() || a3.add(new Lo(t2, { shrink: 0 }, () => F(`ui.tt.mode.${n2.mode}`), P2, Z(t2, 37)));
  }, P2 = () => n2.mode === `luc` ? [[`tinh-luc`, F(`ui.tt.how.luc`, { per: 10, melt: 3 })]] : [[`tinh-dang`, F(`ui.tt.how.sao`, { n: 28, all: 112 })]], te2 = () => !L.narrow && !L.mid, ne2 = L.short ? `xl` : `lg`, re2 = (e4, t2, n3, r3, i3 = {}) => {
    let a3 = X() ? Cl(e4) : Ol(e4, 22);
    return k2.row(t2, new rc(e4, i3, { icon: as(t2), emphasis: true, label: Aa(t2), value: V(t2, n3), valFs: ne2, px: a3, inc: r3 > 0 ? V(t2, r3) : void 0, tip: () => ns(t2) }));
  };
  function ie2(t2, i3) {
    let a3 = n2.ph, o3 = sm(a3)[i3], s3 = Math.max(0, Math.min(4, r2.n - i3 * 4));
    po(e3.w.scene, go(t2), F(`ui.tt.tuPop`, { tu: om(o3), k: s3, max: 4 }), `${F(`ui.tt.tuPer`, { list: cm(ci[a3]) })}
${s3 >= 4 ? F(`ui.tt.tuLit`) : s3 ? F(`ui.tt.tuSome`, { n: 4 - s3 }) : F(`ui.tt.tuDark`)}`);
  }
  function ae2(t2) {
    let n3 = r2.phs.filter((e4) => e4 >= 28).length;
    po(e3.w.scene, go(t2), F(`ui.tt.quyNhatName`), `${F(`ui.tt.quyNhatHow`, { k: n3, max: ri.length })}
${cm(yi)}`);
  }
  function oe2(e4, t2) {
    let i3 = n2.ph, a3 = r2.nx, o3 = L.narrow, s3 = sm(i3);
    !te2() && !X() && wl(e4, t2, { big: true, px: !L.narrow && !L.mid ? { name: Q(t2, 26) } : X() ? { name: Q(t2, 18), kicker: Q(t2, 13.5) } : void 0, lead: new Sc(t2, {}, ul(t2), { name: am(i3), glyph: im(i3), tone: ps[i3], on: true, tier: r2.phFull ? 3 : 1 }), kicker: F(`ui.tt.phOf`, { ph: am(i3), n: r2.n, max: 28 }), name: a3 ? F(`ui.tt.tuOf`, { tu: om(a3.tu), k: a3.sao, max: 4 }) : F(`ui.tt.phDone`), sub: r2.full || a3 ? void 0 : F(`ui.tt.pickOther`), tail: new Co(t2, {}, F(`ui.tt.mode.sao`), [[`tinh-dang`, F(`ui.tt.how.sao`, { n: 28, all: 112 })]]) });
    let c3 = e4.add(new W(t2, { dir: `row`, align: `stretch`, gap: o3 ? 3 : 5 }));
    s3.forEach((e5, n3) => {
      let i4 = Math.max(0, Math.min(4, r2.n - n3 * 4)), s4 = !!a3 && a3.tu === e5, l4 = i4 >= 4, u4 = c3.add(new U(t2, { dir: `col`, align: `stretch`, gap: 3, pad: X() ? [Z(t2, 5), Z(t2, 3)] : [ml(t2, 6, 5), o3 ? 2 : 4], grow: 1, basis0: true }, s4 ? `tt-chip-on` : `tt-chip`, Ka($a.md, s4 ? Qa : Va))), d4 = u4.add(new es(t2, {}, { px: X() ? Q(t2, 10.8) : t2.fs(o3 ? `xs` : `sm`), weight: 800, color: l4 ? G.up : i4 || s4 ? G.title : G.sub, align: `center` }, l4 ? `${om(e5)} ✓` : om(e5), 1.15));
      X() || fl(d4, t2, 12.5), d4.fit = L.short ? 0.55 : 0.8, u4.add(new ms(t2, X() ? { h: Z(t2, 9.4) } : {}, i4, 4, true)), u4.onTap(() => ie2(u4, n3));
    }), e4.add(k2.strip(t2));
    let l3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 })), u3 = ci[i3], d3 = lm(u3, r2.n);
    for (let e5 of Object.keys(u3)) l3.add(re2(t2, e5, d3[e5] ?? 0, a3 ? u3[e5] ?? 0 : 0));
    um(e4, t2, im(i3).slice(5), F(r2.phFull ? `ui.tt.setDone` : `ui.tt.setNext`, { n: 28, list: cm(ni[i3]) }), r2.phFull ? `✓` : `${r2.n}/28`, r2.phFull);
    let f3 = r2.phs.filter((e5) => e5 >= 28).length, p3 = f3 === ri.length, m3 = e4.add(new Bo(t2, {}, { icon: `tinh-tu-do`, iconSize: ml(t2, 26, o3 ? 24 : 28), wrap: true, chevron: !p3, titleColor: p3 ? G.up : G.body, title: p3 ? `${F(`ui.tt.quyNhatName`)} · ${cm(yi)} ✓` : F(`ui.tt.quyNhat`, { k: f3, max: ri.length }) }, () => ae2(m3)));
    X() ? m3.ti.style({ px: Q(t2, 12.3) }) : fl(m3.ti, t2, 13);
  }
  function se2(e4, t2) {
    let n3 = L.narrow, i3 = r2.luc;
    !te2() && !X() && wl(e4, t2, { big: true, lead: new Sc(t2, {}, ul(t2), { name: F(`ui.tt.mode.luc`), glyph: `icon/tinh-luc`, tone: `thuat`, on: true, tier: 1 }), kicker: ``, name: F(`ui.tt.lucHead`, { n: I(i3) }), sub: F(`ui.tt.noCap`), subColor: G.sub, tail: new Co(t2, {}, F(`ui.tt.mode.luc`), [[`tinh-luc`, F(`ui.tt.how.luc`, { per: 10, melt: 3 })]]) }), e4.add(k2.strip(t2));
    let a3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 })), l3 = lm(ui, i3), u3 = L.narrow && !L.short ? { pad: [ml(t2, 1, 3), 0] } : {};
    for (let e5 of Object.keys(ui)) a3.add(re2(t2, e5, l3[e5] ?? 0, r2.atGate ? 0 : ui[e5] ?? 0, u3));
    if (Number.isFinite(r2.gate)) {
      let n4 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 6, pad: [ml(t2, 0, 2), 8] }));
      fl(n4.add(Y(t2, F(`ui.tt.lucGate`, { per: 10, tu: r2.tuLit, gate: I(r2.gate) }), { fs: `sm`, w: 700, c: r2.atGate ? G.down : G.body, wrap: true })), t2, 13), n4.add(new ec(t2, { h: ml(t2, 8, 8) }, { value: r2.gate > 0 ? i3 / r2.gate : 0, color: H.sky500, height: `std` }));
    } else fl(e4.add(Y(t2, F(`ui.tt.lucFree`), { fs: `sm`, w: 700, c: G.up, wrap: true })), t2, 13);
    if (!ti(r2.tt)) fl(e4.add(new Bo(t2, {}, { icon: `tinh-dang`, iconSize: ml(t2, 22, n3 ? 24 : 28), title: F(`ui.tt.lucMore`), titleColor: G.body, chevron: true, wrap: true }, () => T2(`sao`))).ti, t2, 13), L.dev !== `tablet` && kl(e4, t2, qe);
    else {
      let i4 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 8 }));
      i4.add(new K(t2, ml(t2, 26, n3 ? 24 : 28), `tinh-tuy`)), fl(i4.add(Y(t2, F(`ui.tt.melt`, { n: 3 }), { fs: `sm`, w: 700, c: G.body, wrap: true, lay: { grow: 1, shrink: 1 } })), t2, 13.5);
      let a4 = Math.floor(r2.dang / 3), l4 = i4.add(new J(t2, { shrink: 0 }, { size: L.row, variant: `gold`, icon: `tinh-tuy`, busy: o2.on, disabled: s2() || a4 < 1, reason: c2() ?? (a4 < 1 ? F(`ui.kit.lackN`, { n: 3 - r2.dang % 3, item: z.item(`tinhDang`) }) : void 0), text: F(`ui.tt.meltBtn`) }, () => ce2(l4, a4)));
    }
  }
  function ce2(t2, n3) {
    s2() || n3 < 1 || jo(e3.w.scene, go(t2), { title: F(`ui.tt.meltBtn`), item: Se, qty: 1, max: n3, confirmLabel: F(`ui.tt.meltBtn`), body: (e4, t3, n4, r3) => {
      e4.add(Wo(t3, r3, F(`ui.tt.meltCost`, { n: I(n4 * 3), item: z.item(qe) }), G.title, { weight: 700 })), e4.add(Wo(t3, r3, F(`ui.tt.meltWhat`, { n: 3 }), G.down));
    }, onconfirm: (e4) => {
      let t3 = Fi(qe);
      o2.run(() => B(`ttMelt`, { n: e4 }), { until: () => Fi(qe) !== t3 });
    } });
  }
  let le2 = (e4, t2) => {
    n2.mode === `luc` ? se2(e4, t2) : oe2(e4, t2);
  }, ue2 = (e4, t2) => {
    X() || N2(e4, t2), L.narrow || e4.add(ee2(t2)), le2(e4, t2);
  }, de2 = X() ? e3.host.add(new W(e3.r, { dir: `col`, align: `stretch`, pad: [0, 0, Z(e3.r, 6), 0] })) : null, fe2 = null, pe2 = () => innerHeight < 700 ? 180 : 256, me2 = e3.host.add(new gc(e3.w, {}, { stableStage: true, noSep: true, get stageMin() {
    return X() ? Z(e3.r, pe2()) : void 0;
  }, get portFloor() {
    return X() ? Z(e3.r, pe2()) : void 0;
  }, get sideW() {
    return L.mid ? void 0 : 380;
  }, bleed: jl(() => e3.area(), () => me2), stage(t2, r3, i3, a3) {
    _2 = r3, d2 = [], f2 = [], fe2 = null, l2 = [], C2 = ``;
    let o3 = e3.r, s3 = L.short;
    if (!(i3 - r3 <= 4 && !Ks(r3, a3)) && !s3) {
      let s4 = (i3 - r3) / 2, c4 = (a3 - r3) / 2, _3 = jl(() => e3.area(), () => me2)(i3, a3, me2.w || i3, a3), y3 = -s4 - _3[0], S4 = -c4 - _3[1], C3 = i3 + _3[0] + _3[2], w4 = a3 + _3[1] + _3[3], T4 = rm[X() ? `m` : `d`], D4 = Math.round(Math.min(C3 * T4.sw, X() ? w4 * 0.62 : 1 / 0));
      u2 = t2.add(new wc(o3, { abs: { x: Math.round(y3 + T4.sky[0] / 100 * C3 - D4 / 2), y: Math.round(S4 + T4.sky[1] / 100 * w4 - D4 / 2) }, w: D4, h: D4 }, { pts: os[n2.ph], lit: 0, next: -1, group: 4, flat: true }));
      for (let e4 = 0; e4 < 7; e4++) {
        let n3 = t2.add(Jl(o3, X() ? 10.5 : 16, ``, { weight: 800, sw: X() ? 1.4 : 2 }));
        n3.onTap(() => ie2(n3, e4)), f2.push(n3);
      }
      let O4 = Math.max(vo(o3, 28, 32), C3 * T4.ms), k4 = X(), ee4 = k4 && pe2() < 256;
      v2 = { x: y3, y: S4, w: C3, h: w4 }, b2 = O4;
      let A4 = C3 * 0.22, j4 = k4 ? 11.5 : 14;
      if (ri.forEach((e4, n3) => {
        let r4 = t2.add(new Sc(o3, {}, O4, { name: am(e4), glyph: im(e4), tone: ps[e4], on: true }, () => E2(e4)));
        r4.rkStyle(Q(o3, X() ? 9.5 : 15), X() ? [0, 4] : [1, 7], `#ffffff`);
        let i4 = y3 + T4.mx[n3] / 100 * C3, a4 = S4 + (ee4 ? 27 : T4.my) / 100 * w4;
        r4.at(i4, a4), d2.push(r4);
        let s5 = t2.add(new W(o3, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: Z(o3, 1) })), c5 = s5.add(Jl(o3, j4, am(e4), { weight: 900 }));
        k4 ? (c5.style({ align: `center` }), uo(c5, Q(o3, j4), A4, 0.8), c5.setWrap(A4), c5.measure()) : lo(c5, Q(o3, j4), A4, 0.7);
        let u3 = s5.add(new U(o3, { dir: `row`, justify: `center`, pad: [Z(o3, 1), Z(o3, k4 ? 7 : 9)] }, `tt-h-ph-cnt-${k4 ? `m` : `d`}`, { r: $a.pill, fill: `rgba(34, 46, 92, 0.82)` })).add(new q(o3, {}, { px: Q(o3, k4 ? 10.5 : 12.5), weight: 800, color: `#ffffff` }, 1.2, 0, ``));
        l2.push({ name: c5, cnt: u3 }), s5.at = [i4, a4 + O4 / 2 + Z(o3, 1)];
      }), k4) {
        let e4 = Math.max(...l2.map(({ name: e5 }) => e5.mh));
        for (let { name: t3 } of l2) t3.lay.h = e4;
      }
      if (fe2 = t2.add(new W(o3, { abs: { x: Math.round(y3 + T4.head[0] / 100 * C3), y: Math.round(S4 + T4.head[1] / 100 * w4) }, dir: `col`, align: `start` })), X()) {
        let e4 = Z(o3, 25);
        t2.add(new Lo(o3, { abs: { x: Math.round(y3 + C3 - e4 - Z(o3, 10)), y: Math.round(S4 + Z(o3, 8)) } }, () => F(`ui.tt.mode.${n2.mode}`), P2, e4));
      }
      let M4 = t2.add(new W(o3, { abs: { x: Math.round(y3), y: Math.round(S4 + T4.cap / 100 * w4) }, w: Math.round(C3), dir: `col`, align: `center`, gap: Z(o3, X() ? 1 : 4) }));
      g2 = null, x2 = M4, h2 = M4.add(Jl(o3, X() ? 11 : 16, F(`ui.tt.firstTip`), { color: G.warn, weight: 800 })), p2 = M4.add(Jl(o3, X() ? 17 : 22, ``, { weight: 900, sw: X() ? 2 : 2.6 })), m2 = M4.add(Jl(o3, X() ? 13.5 : 18, ``, { weight: 800, sw: X() ? 1.6 : 2.2 })), he2();
      return;
    }
    i3 - r3 <= 4 && !Ks(r3, a3) && t2.add(new tl(o3, il(`tinhTu`))).at(r3 / 2, r3 / 2, r3);
    let c3 = L.narrow && !s3 ? Math.max(0, (i3 - r3) / 2) : 0, S3 = r3 + 2 * c3, w3 = Math.max(vo(o3, 28, 32), c3 ? Math.min(S3 * 0.14, r3 * 0.25) : r3 * (s3 ? 0.15 : 0.17));
    v2 = { x: -c3, y: 0, w: S3, h: r3 }, b2 = w3, x2 = null, y2 = 1 / 0;
    let T3 = c3 ? Math.round(w3 * 0.86) + 2 : w3 / 2 + r3 * 0.02, D3 = Math.round(r3 * (s3 || c3 ? 0.74 : 0.8)), O3 = Math.round(c3 ? T3 + w3 / 2 + r3 * 0.02 : w3 + r3 * 0.075);
    if (u2 = t2.add(new wc(o3, { abs: { x: Math.round((r3 - D3) / 2), y: O3 }, w: D3, h: D3 }, { pts: os[n2.ph], lit: 0, next: -1, group: 4, flat: true })), !s3) for (let e4 = 0; e4 < 7; e4++) {
      let n3 = t2.add(new q(o3, {}, { px: o3.fs(`sm`), weight: 800, color: G.title }, 1.2, 0, ``));
      n3.onTap(() => ie2(n3, e4)), f2.push(n3);
    }
    ri.forEach((e4, n3) => {
      let r4 = t2.add(new Sc(o3, {}, w3, { name: am(e4), glyph: im(e4), tone: ps[e4], on: true }, () => E2(e4)));
      r4.at(-c3 + S3 * (0.14 + n3 * 0.24), T3), d2.push(r4);
    });
    let k3 = !L.narrow && !L.mid, ee3 = L.narrow && !s3, A3 = k3 ? Q(o3, 24) : ee3 ? Q(o3, 17) : o3.fs((L.short, `x2`)), j3 = k3 ? Q(o3, 18) : ee3 ? Q(o3, 15.5) : o3.fs(`lg`), M3 = t2.add(new W(o3, { abs: { x: 0, b: k3 ? -Ho(13, o3) : Math.round(r3 * 0.01) }, w: r3, dir: `col`, align: `center`, gap: 2 }));
    g2 = M3, h2 = M3.add(new q(o3, {}, { px: o3.fs(L.narrow ? `xs` : `sm`), weight: 800, color: G.warn, align: `center` }, 1.2, 2, F(`ui.tt.firstTip`))), h2.setWrap(r3 * 0.9), p2 = M3.add(new q(o3, {}, { px: A3, weight: 900, color: G.title }, 1.25, 0, ``)), m2 = M3.add(new q(o3, {}, { px: j3, weight: 800, color: G.body }, 1.25, 0, ``)), he2();
  }, detail: ue2, brief: le2, acts: (e4, t2) => !L.narrow && (Te2(e4, t2), e4.kids.length > 0) }));
  function he2() {
    if (!_2 || !u2) return;
    let t2 = n2.ph, i3 = r2.n, a3 = r2.full, o3 = sm(t2), s3 = JSON.stringify([Oi.locale, n2.mode, n2.tapped, t2, r2.phs, r2.luc]);
    if (s3 === C2) return;
    if (C2 = s3, u2.set({ pts: os[t2], lit: i3, next: i3 < 28 ? i3 : -1, art: `art/tt-${t2}`, artAlpha: i3 >= 28 ? 0.9 : 0.65 }), d2.forEach((e4, n3) => {
      let i4 = ri[n3], a4 = r2.phs[n3], o4 = a4 >= 28 ? `${a4}/28 ✓` : `${a4}/28`, s4 = l2[n3];
      if (e4.set({ sel: i4 === t2, tier: 0, label: s4 ? `` : `${am(i4)}
${o4}` }), s4) {
        s4.cnt.text = o4;
        let e5 = s4.name.parent;
        e5.measure(), e5.lay.abs = { x: Math.round(e5.at[0] - e5.mw / 2), y: Math.round(e5.at[1]) };
      }
    }), fe2?.c.active) {
      fe2.clear();
      let a4 = r2.nx, o4 = n2.mode === `luc` ? [{ text: F(`ui.tt.lucHead`, { n: I(r2.luc) }), px: [30, 18], weight: 900 }, { text: F(`ui.tt.noCap`), px: [20, 12.5] }] : [{ text: a4 ? F(`ui.tt.tuOf`, { tu: om(a4.tu), k: a4.sao, max: 4 }) : F(`ui.tt.phDone`), px: [30, 18], weight: 900 }, ...X() && pe2() < 256 ? [] : [{ text: F(`ui.tt.phOf`, { ph: am(t2), n: i3, max: 28 }), px: [20, 12.5] }]];
      fe2.add($l(e3.r, o4)).lay.abs = void 0;
    }
    let c3 = u2.lay.abs, S3 = u2.lay.w ?? 0, w3 = (e4) => [c3.x + e4[0] / 100 * S3, c3.y + e4[1] / 100 * S3], T3 = Math.max(4, S3 * 0.03), E3 = [];
    if (d2.forEach((e4, t3) => {
      let n3 = e4.lay.abs, r3 = l2[t3];
      E3.push(r3 ? { x: n3.x, y: n3.y, w: b2, h: b2 } : { x: n3.x - b2 * 0.2, y: n3.y, w: b2 * 1.4, h: b2 * 1.45 });
      let i4 = r3?.name.parent;
      i4?.lay.abs && E3.push({ x: i4.lay.abs.x, y: i4.lay.abs.y, w: i4.mw, h: i4.mh });
    }), fe2?.c.active) {
      fe2.measure();
      let e4 = fe2.lay.abs;
      E3.push({ x: e4.x, y: e4.y, w: fe2.mw, h: fe2.mh });
    }
    x2?.lay.abs && (y2 = x2.lay.abs.y), y2 < 1 / 0 && E3.push({ x: v2.x - 1e4, y: y2, w: v2.w + 2e4, h: 1e4 });
    let D3 = f2.map((e4, n3) => os[t2].slice(n3 * 4, n3 * 4 + 4).map(w3));
    f2.forEach((e4, t3) => {
      e4.text = om(o3[t3]), e4.measure();
    });
    let O3 = yd(D3.map((e4) => {
      let t3 = e4.map((e5) => e5[0]), n3 = e4.map((e5) => e5[1]), r3 = Math.min(...t3), i4 = Math.min(...n3);
      return { x: r3, y: i4, w: Math.max(...t3) - r3, h: Math.max(...n3) - i4 };
    }), f2.map((e4) => [e4.mw, e4.mh]), D3.flat().map(([e4, t3]) => ({ x: e4 - T3 / 2, y: t3 - T3 / 2, w: T3, h: T3 })), E3, v2, Math.max(2, S3 * 0.015));
    if (f2.forEach((e4, t3) => {
      e4.lay.abs = { x: Math.round(O3[t3][0]), y: Math.round(O3[t3][1]) }, e4.c.setAlpha(i3 >= t3 * 4 ? 1 : 0.75);
    }), h2 && (h2.shown = !n2.tapped && r2.lit === 0), p2 && (p2.text = a3 ? F(`ui.tt.quyNhatName`) : F(`ui.tt.capPh`, { ph: am(t2), n: i3, max: 28 })), m2 && (m2.text = F(`ui.tt.capAll`, { n: r2.lit, max: 112 })), g2) {
      g2.measure();
      let e4 = _2 - (g2.lay.abs?.b ?? 0) - g2.mh;
      f2.forEach((t3) => {
        t3.shown = (t3.lay.abs?.y ?? 0) + t3.mh <= e4;
      });
    }
    e3.w.root.dirty();
  }
  function ge2(t2) {
    let a3 = r2.ups;
    if (s2() || r2.lock || a3 < 2) return;
    let o3 = n2.ph, c3 = r2.n, l3 = r2.lit, u3 = 0;
    for (let e4 = 0; e4 < a3; e4++) u3 += ii(l3 + e4);
    let d3 = pi(r2.tt), f3 = pi({ ...r2.tt ?? { luc: 0, wp: 0 }, n: { ...r2.tt?.n ?? { thanhLong: 0, huyenVu: 0, bachHo: 0, chuTuoc: 0 }, [o3]: c3 + a3 } });
    Gl(e3.w.scene, go(t2), { title: F(`ui.tt.mode.sao`), icon: `tinh-dang`, from: F(`ui.tt.phOf`, { ph: am(o3), n: c3, max: 28 }), to: F(`ui.tt.phOf`, { ph: am(o3), n: c3 + a3, max: 28 }), n: a3, action: F(`ui.tt.lightN`, { n: a3 }), costs: [{ item: qe, have: r2.dang, need: u3 }], gains: Object.keys(ci[o3]).map((e4) => ({ icon: as(e4), label: Aa(e4), value: V(e4, d3[e4] ?? 0), next: V(e4, f3[e4] ?? 0) })), valid: () => (R.tt?.n[o3] ?? 0) === c3 && !Ca(`ttLight`) && Fi(`tinhDang`) >= u3, pending: i2, run: () => D2(a3) });
  }
  function _e2(t2) {
    let n3 = r2.lups;
    if (s2() || r2.lock || n3 < 2) return;
    let i3 = r2.luc, o3 = { tuy: 0, linhThach: 0 };
    for (let e4 = 0; e4 < n3; e4++) {
      let t3 = si(i3 + e4, r2.lvl);
      o3.tuy += t3.tuy, o3.linhThach += t3.linhThach;
    }
    let c3 = lm(ui, i3), l3 = lm(ui, i3 + n3);
    Gl(e3.w.scene, go(t2), { title: F(`ui.tt.mode.luc`), icon: `tinh-luc`, from: F(`ui.tt.lucHead`, { n: I(i3) }), to: F(`ui.tt.lucHead`, { n: I(i3 + n3) }), n: n3, action: F(`ui.tt.lucN`, { n: n3 }), costs: [{ item: Se, have: r2.tuy, need: o3.tuy }, { cur: `linhThach`, have: r2.linh, need: o3.linhThach }], gains: Object.keys(ui).map((e4) => ({ icon: as(e4), label: Aa(e4), value: V(e4, c3[e4] ?? 0), next: V(e4, l3[e4] ?? 0) })), valid: () => (R.tt?.luc ?? 0) === i3 && !Ca(`ttLuc`) && Fi(`tinhTuy`) >= o3.tuy && (R.linhThach ?? 0) >= o3.linhThach, pending: a2, run: () => O2(n3) });
  }
  let ve2 = () => X() && n2.mode !== `luc`, ye2 = (e4, t2, n3 = false) => ve2() ? { size: `sm`, variant: n3 ? `gold` : `line`, dims: { h: em(e4).h, pad: [0, em(e4).pad] }, px: em(e4).px } : { size: L.ctl, icon: t2 }, be2 = (e4) => (ve2() && gl.add(e4), e4), xe2 = (t2) => {
    let n3 = new W(t2, { dir: `row`, align: `center` });
    if (n3.add(be2(new J(t2, {}, { variant: `soft`, ...ye2(t2, `quan-tinh`), text: F(`ui.tt.qt`) }, () => $p(e3.w.scene)))), r2.free) {
      let e4 = n3.add(new ro(t2, { abs: { r: -4, y: -4 } }));
      e4.count = true;
    }
    return n3;
  }, Ce2 = null;
  function we2(t2, o3) {
    if (Ce2 = null, r2.lock) return sl(t2, o3, r2.lock);
    let l3 = X() && n2.mode !== `luc` ? t2.add(new nm(o3, { dir: `row`, align: `center`, gap: 3, grow: 1, shrink: 1 }, { ...em(o3), name: z.item(qe) })) : null, { mats: u3, acts: d3 } = l3 ? { mats: l3, acts: l3 } : Kl(t2, o3, true), f3 = () => {
      l3 && l3.add(new W(o3, { grow: 1 }));
    };
    if (n2.mode === `luc`) {
      let t3 = [z.item(Se), r2.tuy, r2.lc.tuy], n3 = [F(`ui.money.linhThach`), r2.linh, r2.lc.linhThach];
      if (u3.add(Ql(o3, { item: Se, have: r2.tuy, need: r2.lc.tuy })), u3.add(Ql(o3, { cur: `linhThach`, have: r2.linh, need: r2.lc.linhThach })), f3(), d3.add(xe2(o3)), r2.atGate) {
        let e4 = Math.floor(r2.luc / 10) + 1 - r2.tuLit;
        d3.add(new J(o3, {}, { size: L.ctl, variant: `soft`, icon: `tinh-dang`, text: F(`ui.tt.gateBtn`, { n: e4 }) }, () => T2(`sao`)));
        return;
      }
      if (r2.lups >= 2) {
        let e4 = d3.add(new J(o3, {}, { size: L.ctl, variant: `soft`, icon: `upgrade`, busy: a2.at(r2.lups), disabled: s2(), reason: c2(), text: F(`ui.tt.lucN`, { n: r2.lups }) }, () => _e2(e4)));
      }
      let i3 = M2();
      if (i3) {
        d3.add(gu(o3, e3.w.scene, i3, L.ctl));
        return;
      }
      d3.add(new J(o3, {}, { size: L.ctl, variant: `success`, icon: `tinh-luc`, busy: a2.at(1), disabled: s2() || !r2.canLuc, reason: c2() ?? (r2.canLuc ? void 0 : Zl(Ma(t3, n3))?.()), text: Ts(t3, n3) || F(`ui.tt.lucUp`) }, () => O2()));
      return;
    }
    if (r2.phFull || u3.add(l3 ? new Ao(o3, {}, { item: qe, have: r2.dang, need: r2.cost1, go: void 0, size: ml(o3, 28, 28), fs: `xs`, glyphBare: true }) : Ql(o3, { item: qe, have: r2.dang, need: r2.cost1 })), f3(), d3.add(xe2(o3)), r2.full) {
      d3.add(new J(o3, {}, { size: L.ctl, variant: `primary`, icon: `tinh-luc`, text: F(`ui.tt.toLuc`) }, () => T2(`luc`)));
      return;
    }
    if (r2.phFull) {
      d3.add(new J(o3, {}, { size: L.ctl, variant: `success`, icon: `tinh-dang`, disabled: true, reason: F(`ui.tt.pickOther`), text: F(`ui.tt.light`) }, () => {
      }));
      return;
    }
    if (!r2.canLight) {
      d3.add(gu(o3, e3.w.scene, du(qe, A2), L.ctl));
      return;
    }
    if (r2.ups >= 2) {
      let e4 = d3.add(be2(new J(o3, {}, { variant: `soft`, ...ye2(o3, `tinh-dang`), busy: i2.at(r2.ups), disabled: s2(), reason: c2(), text: F(`ui.tt.lightN`, { n: r2.ups }) }, () => ge2(e4))));
    }
    Ce2 = d3.add(be2(new J(o3, {}, { variant: `success`, ...ye2(o3, `tinh-dang`, true), busy: i2.at(1), disabled: s2(), reason: c2(), text: F(`ui.tt.light`) }, () => D2())));
  }
  function Te2(t2, o3) {
    if (r2.lock) {
      sl(t2, o3, r2.lock);
      return;
    }
    let l3 = X(), u3 = (e4, t3) => Z(o3, l3 ? t3 : e4), d3, f3, p3, m3;
    if (l3 && n2.mode !== `luc`) {
      m3 = t2.add(new W(o3, { dir: `col`, align: `stretch`, gap: Z(o3, 8), grow: 1 })), f3 = m3.add(new W(o3, { dir: `row`, align: `center`, gap: Z(o3, 8) }));
      let e4 = f3.add(new W(o3, { dir: `col`, align: `start`, gap: Z(o3, 6), shrink: 1 }));
      d3 = e4.add(new W(o3, { dir: `row`, align: `center`, gap: Z(o3, 12) })), p3 = e4;
    } else {
      m3 = t2.add(new W(o3, { dir: `col`, align: `stretch`, gap: u3(22, 8), grow: 1, pad: [0, 0, X() ? 0 : Z(o3, 26), 0] }));
      let e4 = m3.add(new W(o3, { dir: `row`, align: `center`, gap: u3(16, 8) }));
      d3 = e4.add(new W(o3, { dir: `row`, align: `center`, justify: l3 ? `between` : `start`, gap: u3(30, 12), grow: 1, shrink: 1 })), p3 = n2.mode === `luc` && !l3 ? m3.add(new W(o3, { dir: `row`, align: `center` })) : e4, f3 = m3.add(new W(o3, { dir: `row`, align: `center`, justify: `end`, gap: u3(12, 8) }));
    }
    let h3 = p3.add(new W(o3, { dir: `row`, align: `center` })), g3 = h3.add(new J(o3, {}, { variant: `line`, size: `lg`, icon: `quan-tinh`, text: F(`ui.tt.qt`), dims: { h: u3(44, 38), minW: u3(86, 72) }, px: Q(o3, l3 ? 13 : 17) }, () => $p(e3.w.scene)));
    if (gl.add(g3), Ee2.push([g3, u3(44, 38)]), r2.free) {
      let e4 = h3.add(new ro(o3, { abs: { r: -4, y: -4 } }));
      e4.count = true;
    }
    f3.add(new W(o3, { grow: 1 }));
    let _3 = (e4, t3) => {
      let n3 = f3.add(new J(o3, {}, { variant: `line`, size: `lg`, ...e4, dims: { h: u3(44, 40), minW: u3(86, 72) }, px: Q(o3, l3 ? 13 : 17) }, () => t3()));
      return gl.add(n3), Ee2.push([n3, u3(44, 40)]), n3;
    }, v3 = (e4) => (f3.add(e4), gl.add(e4), e4), y3 = (t3) => {
      f3.kids.every((e4) => !e4.kids.length) && m3.remove(f3), gl.add(hu(m3, o3, e3.w.scene, t3, { len: Z, lit: Q }));
    };
    if (n2.mode === `luc`) {
      let t3 = [z.item(Se), r2.tuy, r2.lc.tuy], n3 = [F(`ui.money.linhThach`), r2.linh, r2.lc.linhThach];
      if (d3.add(eu(o3, e3.w.scene, { item: Se, have: r2.tuy, need: r2.lc.tuy })), d3.add(eu(o3, e3.w.scene, { cur: `linhThach`, have: r2.linh, need: r2.lc.linhThach })), r2.atGate) {
        let e4 = Math.floor(r2.luc / 10) + 1 - r2.tuLit;
        _3({ icon: `tinh-dang`, text: F(`ui.tt.gateBtn`, { n: e4 }) }, () => T2(`sao`));
        return;
      }
      let i3 = M2();
      if (i3) {
        y3(i3);
        return;
      }
      if (r2.lups >= 2) {
        let e4 = _3({ icon: `upgrade`, busy: a2.at(r2.lups), disabled: s2(), reason: c2(), text: F(`ui.tt.lucN`, { n: r2.lups }) }, () => _e2(e4));
      }
      v3(Tl(o3, { text: F(`ui.tt.lucUp`), busy: a2.at(1), disabled: s2() || !r2.canLuc, reason: c2() ?? (r2.canLuc ? void 0 : Zl(Ma(t3, n3))?.()), costs: [{ item: Se, have: r2.tuy, need: r2.lc.tuy }, { cur: `linhThach`, have: r2.linh, need: r2.lc.linhThach }] }, () => O2(), { w: [196, 150], h: [60, 46], px: [19, 14.5], cpx: [16, 12], ic: [20, 15] }));
      return;
    }
    if (r2.phFull || d3.add(eu(o3, e3.w.scene, { item: qe, have: r2.dang, need: r2.cost1 })), r2.full) {
      v3(Tl(o3, { text: F(`ui.tt.toLuc`), icon: `tinh-luc`, costs: [] }, () => T2(`luc`), { w: [240, 160], h: [54, 40], px: [22, 14.5], cpx: [19, 12.5], ic: [26, 18] }));
      return;
    }
    if (r2.phFull) {
      v3(Tl(o3, { text: F(`ui.tt.light`), icon: `tinh-dang`, disabled: true, reason: F(`ui.tt.pickOther`), costs: [] }, () => {
      }, { w: [240, 160], h: [54, 40], px: [22, 14.5], cpx: [19, 12.5], ic: [26, 18] }));
      return;
    }
    if (r2.dang < r2.cost1) {
      y3(du(qe, A2));
      return;
    }
    if (r2.ups >= 2) {
      let e4 = _3({ icon: `tinh-dang`, busy: i2.at(r2.ups), disabled: s2(), reason: c2(), text: F(`ui.tt.lightN`, { n: r2.ups }) }, () => ge2(e4));
    }
    if (l3) {
      v3(Tl(o3, { text: F(`ui.tt.light`), busy: i2.at(1), disabled: s2() || !r2.canLight, reason: c2() ?? (r2.canLight ? void 0 : Ts([z.item(`tinhDang`), r2.dang, r2.cost1])), costs: [{ item: qe, have: r2.dang, need: r2.cost1 }] }, () => D2(), { w: [240, 112], h: [54, 46], px: [22, 15], cpx: [19, 13.5], ic: [26, 16] }));
      return;
    }
    let b3 = v3(Bl(o3, { text: F(`ui.tt.light`), price: [ze.tinhDang?.icon ?? `tinh-dang`, I(r2.cost1)], busy: i2.at(1), disabled: s2() || !r2.canLight, reason: c2() ?? (r2.canLight ? void 0 : Ts([z.item(`tinhDang`), r2.dang, r2.cost1])) }, () => D2()));
    pl(o3, b3, 188, 52, 20, 22, 8), b3.lay.abs = void 0;
  }
  let Ee2 = [];
  function De2() {
    he2();
    let t2 = JSON.stringify([Oi.locale, n2.mode, n2.ph, r2.tt?.n, r2.luc, r2.dang, r2.tuy, Vl(r2.linh, r2.lc?.linhThach), r2.ups, r2.lups, r2.free, r2.lock, i2.on, a2.on, o2.on, i2.key, a2.key]);
    de2?.c.active && de2.sig !== t2 && (de2.sig = t2, de2.clear(), N2(de2, e3.r), de2.add(ee2(e3.r))), Ee2.length = 0, me2.sync(t2, t2, `${n2.mode}|${n2.ph}`), e3.setFoot(t2, X() ? Te2 : L.narrow ? we2 : null);
    for (let [e4, t3] of Ee2) e4.c.active && (e4.lay.h = t3);
    Ce2?.c.active && !L.narrow && !L.mid && (Ce2.lay.minW ?? 0) < 204 && (Ce2.lay.minW = 204, Ce2.set({ px: Q(e3.r, 17.5) }), e3.r.dirty());
  }
  e3.watch(() => {
    let s3 = fm(n2.ph);
    i2.on, a2.on, o2.on, S2 && t(() => Oe2(S2, s3)), S2 = [...s3.phs], r2 = s3, t(De2), hs.qt && t(() => {
      hs.qt = false, e3.w.scene.time.delayedCall(200, () => $p(e3.w.scene));
    });
  });
  function Oe2(t2, r3) {
    let i3 = ri.indexOf(n2.ph), a3 = t2[i3] ?? 0, o3 = r3.phs[i3] ?? 0;
    if (o3 <= a3) return;
    let s3 = Math.floor(o3 / 4) > Math.floor(a3 / 4);
    u2?.flash(o3 - 1), Ci.sfx(s3 ? `tt-tu` : `tt-light`, s3 ? {} : { rate: 1 + (o3 - 1) % 4 / 3 * 0.26 }), o3 >= 28 && a3 < 28 && (u2?.bloom(`art/tt-${n2.ph}`), Ci.sfx(`tt-${n2.ph}`)), ai({ n: Object.fromEntries(ri.map((e4, t3) => [e4, r3.phs[t3]])) }) >= 112 && t2.reduce((e4, t3) => e4 + t3, 0) < 112 && e3.w.scene.time.delayedCall(1400, () => {
      u2?.wave(), Ci.sfx(`tt-quynhat`);
    });
  }
}
var mm = { id: `tuLuyen`, title: () => F(`ui.win.tuLuyen`), icon: `lotus`, get width() {
  return L.short ? 1150 : 1120;
}, tall: true, cloud: false, phoneFrame: 634, make: Dm }, hm = [`canhGioi`, `congPhap`, `matTich`, `kinhMach`, `luyenThe`, `nguyenThan`, `linhCan`, `daoVuc`, `loiKiep`, `tinhTu`, `daoQua`], gm = ia, _m = { canhGioi: Cf, congPhap: Bu, matTich: Zu, kinhMach: ud, luyenThe: _d, nguyenThan: _f, linhCan: _p, daoVuc: kp, loiKiep: Up, tinhTu: pm, daoQua: Yd }, vm = class extends W {
  win = null;
  bg = null;
  nav = null;
  scope = null;
  measure() {
    let e3 = this.win, t2 = e3 ? e3.bodyMax() - (L.narrow && !L.short && !e3.foot.shown ? 12 : 0) : void 0;
    if (t2 !== void 0 && L.narrow && !L.short && this.scope?.()?.bodyScroll && (this.lay.h = void 0, super.measure(), this.mh > t2 + 1)) {
      this.lay.h = Math.ceil(this.mh), super.measure();
      return;
    }
    this.lay.h = t2, super.measure();
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.win, a2 = this.bg;
    if (i2 && a2) {
      let e4 = i2.body.content.lay.pad, [t3, , , n3] = e4 === void 0 ? [0, 0, 0, 0] : typeof e4 == `number` ? [e4, e4, e4, e4] : e4.length === 2 ? [e4[0], e4[1], e4[0], e4[1]] : e4, r3 = this.lay.dir === `col` && this.nav ? this.nav.mh + (this.lay.gap ?? 0) / 2 : -t3;
      a2.lay.abs = { x: -n3, y: r3 }, a2.lay.w = i2.body.w, a2.lay.h = Math.max(0, i2.body.h - t3 - r3), a2.measure();
    }
    super.arrange(e3, t2, n2, r2);
  }
}, ym = (e3) => {
  let t2 = e3.kids[0];
  return e3.y + Math.min(e3.h, t2?.content?.mh ?? e3.mh);
}, bm = /* @__PURE__ */ new WeakMap(), xm = (e3) => {
  let t2 = ma[e3]?.level ?? 0;
  return t2 > je ? 1 / 0 : t2;
}, Sm = () => !b[(R.realm ?? 0) + 1] && R.layer === 9, Cm = `saturate(0.2) brightness(1.06)`;
function wm(e3, t2) {
  if (!fa(e3)) return $c(al.lock, `lock`);
  let n2 = e3 === `linhCan` || e3 === `daoVuc` ? String(t2 ?? ``).split(`:`)[0] || (e3 === `daoVuc` ? R.dv?.el : void 0) || (R.root ? E(R.root) : void 0) : void 0;
  return $c(il(e3, n2), e3);
}
function Tm(e3, t2) {
  let n2 = (e4) => Object.entries(e4).filter(([, e5]) => e5).slice(0, 3).map(([e5, t3]) => [Aa(e5), V(e5, t3), as(e5)]), r2 = F(`ui.tl.lock.gain`, { name: t2 });
  switch (e3) {
    case `luyenThe`:
      return { cap: r2, lines: n2(he({ s: dt, v: 2 })) };
    case `kinhMach`:
      return { cap: r2, lines: n2(xn({ n: ve.map(() => 9) })) };
    case `nguyenThan`:
      return { cap: r2, lines: n2(a({ lv: 50, forms: {} })) };
    case `matTich`:
      return { cap: r2, lines: R.sect ? n2(qr(R.sect, 10)) : [] };
    case `congPhap`: {
      let e4 = Te[0]?.id ?? ``;
      return { cap: F(`ui.tl.lock.gainCp`, { n: 12 }), lines: e4 ? n2(Ft(e4, 12, [e4], 0)) : [] };
    }
    case `linhCan`: {
      let e4 = R.root?.elements[0] ?? `kim`;
      return { cap: r2, lines: [[F(`ui.root.skillBonus`), V(`dmgPct`, se({ elements: [e4], pure: { [e4]: 100 } })), as(`dmgPct`)]] };
    }
    case `daoVuc`:
      return { cap: F(`ui.dv.lockGain`, { lv: 90 }), lines: n2(ln({ el: R.root ? E(R.root) : `kim`, lv: 90, br: 4, van: [] })) };
    case `loiKiep`:
      return { cap: F(`ui.lk.lockGain`, { n: 81 }), lines: n2(jr(81)) };
    case `tinhTu`:
      return { cap: F(`ui.tt.lockGain`, { n: 112 }), lines: n2(pi({ n: Object.fromEntries(ri.map((e4) => [e4, 28])), luc: 0, wp: 0 })) };
    case `daoQua`:
      return { cap: F(`ui.dq.lockGain`, { n: 9 }), lines: n2(Or({ pick: Array(9).fill(`sat`), vi: 0, dn: 0, tv: 0 })) };
    default:
      return { cap: r2, lines: [] };
  }
}
function Em(e3, n2, r2, i2, a2) {
  let o2 = ma[i2], s2 = o2?.level ?? 0, c2 = $i(R), l2 = L.narrow, u2 = { luyenThe: `art/luyen-the-do`, kinhMach: `art/bat-mach-do`, matTich: Ei(`art/mat-tich-do`) ? `art/mat-tich-do` : `art/luyen-the-do` }[i2], d2 = i2 === `nguyenThan` ? `phap/chuTuoc` : i2 === `kinhMach` ? `art/kinh-mach-do` : ``, f2 = () => !L.short && (X() || !L.mid), p2 = () => [[gm[i2] ?? `padlock`, F(`ui.tl.lock.tag.${i2}`)], F(`ui.tl.lock.need`, { realm: ta(s2) })], m2 = (e4, t2) => {
    let n3 = X(), r3 = (e5, t3) => n3 ? t3 : e5;
    e4.lay.gap = Z(t2, r3(14, 6)), n3 || (e4.lay.pad = [Z(t2, 34), Z(t2, 26), Z(t2, 8), Z(t2, 26)]);
    let l3 = Tm(i2, a2), u3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, 10) }));
    if (u3.add(new q(t2, { grow: 1, shrink: 1 }, { px: Q(t2, r3(27, 13.7)), weight: 800, color: G.title }, 1.2, 0, l3.lines.length ? l3.cap : F(`ui.tl.lock.gate`))), n3 || u3.add(new Lo(t2, { shrink: 0 }, a2, p2, Z(t2, 37))), l3.lines.length) {
      let i3 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: Z(t2, r3(16, 4)) })), a3 = n3 ? { icon: Z(t2, 17), label: Q(t2, 12.3), value: Q(t2, 12.3) } : { icon: Z(t2, 37), label: Q(t2, 24), value: Q(t2, 24) };
      for (let [e5, n4, r4] of l3.lines) i3.add(new rc(t2, {}, { label: e5, value: n4, tone: `success`, emphasis: true, px: a3, icon: r4 }));
      e4.add(new q(t2, { dy: Z(t2, r3(14, 6)) }, { px: Q(t2, r3(22.5, 11.5)), weight: 800, color: G.title }, 1.2, 0, F(`ui.tl.lock.gate`)));
    }
    if (o2?.quest) {
      e4.add(Y(t2, F(`ui.tl.lock.atQuest`, { quest: z.quest(o2.quest) }), { wrap: true }));
      return;
    }
    let d3 = (n4, i3, a3) => {
      let o3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, r3(14, 8)) }));
      o3.add(new Pc(t2, {}, nt(n4).realm, Z(t2, r3(30, 19)))), o3.add(new q(t2, { shrink: 1 }, { px: Q(t2, r3(21, 12.3)), weight: a3 ? 800 : 600, color: a3 ?? G.title }, 1.25, 0, i3));
    };
    d3(c2, F(`ui.tl.lock.now`, { realm: ta(c2) })), d3(s2, F(`ui.tl.lock.need`, { realm: ta(s2) }), G.down), e4.add(new ec(t2, { h: Z(t2, r3(12, 8)) }, { value: s2 > 0 ? Math.min(1, c2 / s2) : 0, color: H.gold400, height: `std` })), i2 === `tinhTu` && e4.add(Y(t2, F(`ui.tt.lockKieu`, { realm: ta(76) }), { fs: `sm`, c: G.body, wrap: true }));
  }, h2 = (e4, t2) => {
    let n3 = X(), r3 = (e5, t3) => n3 ? t3 : e5, i3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, r3(16, 10)), grow: 1, pad: [0, 0, n3 ? 0 : Z(t2, 26), 0] }));
    if (Sa(`activity`)) {
      let e5 = i3.add(new W(t2, { dir: `row`, align: `center`, gap: Z(t2, r3(10, 8)) }));
      e5.add(new K(t2, Z(t2, r3(36, 22)), `calendar`));
      let a4 = e5.add(new W(t2, { dir: `col`, align: `stretch` }));
      a4.add(new q(t2, {}, { px: Q(t2, r3(21, 12.3)), weight: 800, color: G.title }, 1.2, 0, F(`ui.road.title`))), n3 || a4.add(new U(t2, { h: Math.max(1.5, Z(t2, 2)) }, `tl-h-ul`, { r: 1, fill: H.navy900 })), e5.tapMin = 36, e5.onTap(() => {
        Ji.activityTab = `roadmap`, da(`activity`, true);
      });
    }
    i3.add(new W(t2, { grow: 1 }));
    let a3 = i3.add(new J(t2, {}, { variant: `gold`, size: `lg`, icon: gm.canhGioi, text: F(`ui.tl.goRealm`), dims: { h: Z(t2, r3(56, 41)), minW: Z(t2, r3(212, 165)) }, px: Q(t2, r3(21, 14.4)) }, () => Yi(`canhGioi`)));
    return a3.icon.lay.w = a3.icon.lay.h = Z(t2, r3(36, 24)), gl.add(a3), true;
  }, g2 = (e4, t2) => {
    if (f2()) return m2(e4, t2);
    wl(e4, t2, { lead: new Sc(t2, {}, l2 ? 42 : 56, { name: a2, icon: gm[i2], on: false, lock: true }), kicker: F(`ui.tl.lock.kicker`), name: a2, sub: F(`ui.tl.lock.tag.${i2}`) });
    let n3 = Tm(i2, a2);
    if (n3.lines.length) {
      e4.add(jc(t2, n3.cap));
      let r4 = e4.add(new W(t2, { dir: `col`, align: `stretch`, gap: 4 }));
      for (let [e5, i3] of n3.lines) r4.add(new rc(t2, {}, { label: e5, value: i3, tone: `success` }));
    }
    if (e4.add(jc(t2, F(`ui.tl.lock.gate`))), o2?.quest) {
      e4.add(Y(t2, F(`ui.tl.lock.atQuest`, { quest: z.quest(o2.quest) }), { wrap: true }));
      return;
    }
    let r3 = (n4, r4, i3) => {
      let a3 = e4.add(new W(t2, { dir: `row`, align: `center`, gap: 6 }));
      a3.add(new Pc(t2, {}, nt(n4).realm, 20)), a3.add(Y(t2, r4, { w: i3 ? 700 : 500, c: i3, wrap: true, lay: { shrink: 1 } }));
    };
    if (r3(c2, F(`ui.tl.lock.now`, { realm: ta(c2) })), r3(s2, F(`ui.tl.lock.need`, { realm: ta(s2) }), G.down), e4.add(new ec(t2, {}, { value: s2 > 0 ? Math.min(1, c2 / s2) : 0, color: H.gold400, height: `std` })), i2 === `tinhTu` && e4.add(Y(t2, F(`ui.tt.lockKieu`, { realm: ta(76) }), { fs: `sm`, c: G.body, wrap: true })), l2 || L.dev === `tablet`) return;
    e4.add(jc(t2, F(`ui.quest.waysCap`)));
    let u3 = e4.add(new wo(t2, {}, { bare: true }));
    u3.rows.add(new Bo(t2, {}, { icon: `meditation`, iconSize: 40, title: F(`ui.tl.tab.canhGioi`), sub: F(`ui.quest.wayTl`), wrap: true, chevron: true }, () => Yi(`canhGioi`))), Sa(`activity`) && u3.rows.add(new Bo(t2, {}, { icon: `drum`, iconSize: 40, title: F(`ui.win.activity`), sub: F(`ui.quest.wayAct`), wrap: true, chevron: true }, () => da(`activity`, true)));
  };
  n2.watch(() => t(() => n2.setFoot(`lock|${i2}|${f2()}`, f2() && !L.narrow ? null : f2() ? (e4, t2) => {
    h2(e4, t2);
  } : (e4, t2) => {
    e4.add(kc(t2)), Sa(`activity`) && e4.add(new J(t2, {}, { size: L.ctl, variant: `line`, icon: `calendar`, text: F(`ui.road.title`) }, () => {
      Ji.activityTab = `roadmap`, da(`activity`, true);
    })), e4.add(new J(t2, {}, { size: L.ctl, variant: `gold`, icon: `lightning-helix`, text: F(`ui.tl.goRealm`) }, () => Yi(`canhGioi`)));
  })));
  let _2 = r2.add(new gc(e3, {}, { bleed: jl(() => n2.area(), () => _2), noSep: true, acts: (e4, t2) => f2() && !L.narrow ? h2(e4, t2) : false, stage(t2, r3, o3, s3) {
    let c3 = e3.root, l3 = new uc(() => {
      h3.update(`${++m3}`), v2?.update(`${m3}`);
    }, () => h3.c.active), m3 = 0, h3 = t2.add(new fo(c3, { abs: { x: 0, y: 0 }, w: r3, h: r3 }, (e4, t3, n3) => {
      let r4 = n3 / 100, a3 = u2 ? l3.get(Ti(u2)) : null;
      a3 && (e4.save(), e4.shadowColor = `rgba(20, 30, 60, 0.25)`, e4.shadowOffsetY = 3 * t3, lc(e4, 5.5 * r4, 5.5 * r4, 89 * r4, 89 * r4, Cm, (e5) => cc(e5, a3, 0, 0, 89 * r4, 89 * r4)), e4.restore());
      let o4 = d2 ? l3.get(Ti(d2)) : null;
      if (o4) {
        let t4 = (i2 === `nguyenThan` ? 74 : 42) * r4;
        e4.globalAlpha = i2 === `nguyenThan` ? 0.5 : 0.85, lc(e4, (n3 - t4) / 2, i2 === `nguyenThan` ? 4 * r4 : n3 / 2 - t4 * 0.52, t4, t4, Cm, (e5) => cc(e5, o4, 0, 0, t4, t4)), e4.globalAlpha = 1;
      }
    }));
    if (h3.update(`0`), i2 === `tinhTu`) {
      let e4 = Math.round(r3 * 0.62);
      t2.add(new wc(c3, { abs: { x: Math.round((r3 - e4) / 2), y: Math.round(r3 * 0.16) }, w: e4, h: e4 }, { pts: os.thanhLong, lit: 0, next: -1, group: 4, art: `art/tt-thanhLong`, artAlpha: 0.3, stone: true }));
    }
    let g3 = L.narrow ? Math.max(0, (o3 - r3) / 2) : 0, v2 = i2 === `congPhap` && Ei(`art/cong-phap-ke`) ? t2.add(new fo(c3, { abs: { x: -g3, y: 0 }, w: r3 + 2 * g3, h: r3 }, (e4, t3, n3) => {
      let i3 = l3.get(Ti(`art/cong-phap-ke`));
      i3 && lc(e4, 0, 0, n3, n3 * r3 / (r3 + 2 * g3), Cm, (e5) => {
        let t4 = n3 / (r3 + 2 * g3), a3 = r3 / 6, o4 = L.narrow ? r3 / 12 : a3, s4 = r3 * 0.96 / 5.97, c4 = a3 * 0.62 * t4, l4 = a3 * 0.25 * t4, u3 = i3.height * 0.4, d3 = (r3 * 0.01 + o4) * t4, f3 = (r3 * 0.98 - o4 + 2 * g3) * t4;
        for (let n4 = 0; n4 < 4; n4++) {
          let a4 = (r3 * 0.02 + 1.97 * s4 + (n4 + 1) * s4) * t4 - c4;
          e5.drawImage(i3, 0, 0, u3, i3.height, d3, a4, l4, c4), e5.drawImage(i3, u3, 0, i3.width - u3 * 2, i3.height, d3 + l4, a4, f3 - l4 * 2, c4), e5.drawImage(i3, i3.width - u3, 0, u3, i3.height, d3 + f3 - l4, a4, l4, c4);
        }
      });
    })) : null;
    v2?.update(`0`);
    let y2 = r3 * (f2() && !d2 ? X() ? 0.5 : 0.44 : d2 ? 0.26 : 0.3), b2 = t2.add(new Sc(c3, {}, y2, { name: a2, icon: gm[i2], on: false, lock: true, bigLock: true }));
    if (b2.at(r3 / 2, d2 ? r3 * 0.84 : r3 / 2), f2() && (Ks(r3, s3) || o3 - r3 > 4)) {
      let e4 = X(), l4 = (o3 - r3) / 2, u3 = (s3 - r3) / 2, f3 = jl(() => n2.area(), () => _2)(o3, s3, _2.w || o3, s3), m4 = -l4 - f3[0], h4 = -u3 - f3[1], g4 = o3 + f3[0] + f3[2], v3 = t2.add(Zc(c3, [{ text: a2, px: e4 ? 19 : 30, weight: 900 }, { text: F(`ui.tl.lock.kicker`), px: e4 ? 12.3 : 19, color: G.sub, weight: 800 }]));
      v3.add(new q(c3, {}, { px: Q(c3, e4 ? 11 : 17), weight: 700, color: G.body, align: `center` }, 1.3, 3, F(`ui.tl.lock.tag.${i2}`))).setWrap(Math.round(Math.min(g4 - Z(c3, e4 ? 28 : 40), Z(c3, e4 ? 330 : 380)))), v3.measure();
      let x2 = Z(c3, e4 ? 6 : 12), S2 = d2 ? r3 * 0.84 : Math.max(y2 / 2, (s3 - y2 - x2 - v3.mh) / 2 - u3 + y2 / 2);
      if (b2.at(r3 / 2, S2), v3.lay.abs = { x: Math.round((r3 - v3.mw) / 2), y: Math.round(S2 + y2 / 2 + x2) }, e4) {
        let e5 = Z(c3, 25);
        t2.add(new Lo(c3, { abs: { x: Math.round(m4 + g4 - e5 - Z(c3, 10)), y: Math.round(h4 + Z(c3, 8)) } }, a2, p2, e5));
      }
    }
  }, detail: g2, brief: g2 }));
  _2.sync(`lock|${i2}`, `lock|${i2}`, i2);
}
function Dm(e3) {
  let n2 = e3.root, r2 = t(() => Ji.tuLuyenTab) ?? bm.get(e3.scene) ?? (t(Sm) && fa(`daoQua`) ? `daoQua` : `canhGioi`), i2 = L.narrow && !L.short, a2 = e3.body.content.add(new vm(n2, { dir: i2 ? `col` : `row`, align: `stretch`, gap: L.narrow ? 8 : 14, grow: 1 }));
  a2.win = e3, a2.scope = () => m2.get(r2)?.scope;
  let o2 = a2.add(new W(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 })), s2 = a2.bg = a2.add(new W(n2, { abs: { x: 0, y: 0 } }));
  s2.shown = false;
  let c2 = () => {
    let e4 = s2.lay.abs ?? {};
    return { x: (e4.x ?? 0) - o2.x, y: (e4.y ?? 0) - o2.y, w: s2.lay.w ?? 0, h: s2.lay.h ?? 0, navB: !i2 && l2 ? ym(l2) - o2.y : 0 };
  }, l2 = null, u2 = ``, d2 = ``, f2 = {}, p2 = ``, m2 = /* @__PURE__ */ new Map(), h2 = (t2) => {
    let n3 = m2.get(t2);
    n3 && (m2.delete(t2), n3.scope.dispose(), o2.remove(n3.node), e3.foot.remove(n3.foot));
  }, g2 = L.short ? 112 : vo(n2, Pi.w < 360 ? 52 : 60, 60), _2 = (e4) => fa(e4) && (f2[e4] ?? 0) > 0, v2 = (e4) => F(`ui.tl.tab.${e4}`);
  bc.set(e3, (e4) => wm(r2, e4));
  let y2 = ``, b2 = ``, x2 = () => {
    let i3 = fa(r2), a3 = `${r2}|${i3}|${i3 ? `` : y2}`;
    if (a3 === p2) return;
    p2 = a3, bm.set(e3.scene, r2), mo();
    for (let e4 of m2.values()) e4.node.shown && (e4.scope.sleep(), e4.node.shown = false, e4.foot.shown = false);
    e3.root.dirty(), e3.body.keyed(r2);
    let s3 = m2.get(r2);
    if (s3 && s3.key !== a3 && (h2(r2), s3 = void 0), s3) {
      m2.delete(r2), m2.set(r2, s3), s3.node.shown = true, s3.foot.shown = s3.foot.kids.length > 0, s3.scope.wake(), e3.syncFoot();
      return;
    }
    let l3 = o2.add(new W(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), u3 = e3.foot.add(new Rc(n2, { shrink: 1 }));
    e3.syncFoot();
    let d3 = new cu(e3, l3, u3);
    for (d3.onArea = c2, m2.set(r2, { key: a3, node: l3, foot: u3, scope: d3 }); m2.size > Uo(); ) h2(m2.keys().next().value);
    if (!i3) {
      d3.build(() => Em(e3, d3, l3, r2, v2(r2)));
      return;
    }
    t(() => d3.build(() => _m[r2](d3)));
  }, S2 = (e4) => t(() => oa(R, e4)[0]), C2 = (e4) => fa(e4) ? `` : F(`ui.skill.locked`, { level: ta(ma[e4].level) }), w2 = () => ga(hm, r2, fa, xm).map((e4) => [e4, v2(e4), gm[e4], i2 ? void 0 : fa(e4) ? oa(R, e4)[1] : ta(ma[e4].level)]), T2 = (e4) => {
    e4 !== r2 && (r2 = e4, E2(w2()));
  }, E2 = (e4) => {
    let t2 = e4.map((e5) => e5.join(`|`)).join() + b2, o3 = e4.map((e5) => +_2(e5[0])).join(``);
    !l2 || t2 !== u2 ? (l2 && a2.remove(l2), l2 = a2.add(new Hc(n2, L.narrow ? {} : { w: 200 }, i2 ? { items: e4, value: r2, row: true, strip: true, tap: true, snug: true, fade: `#ffffff`, dot: _2, lock: C2, seal: S2 } : { items: e4, value: r2, fill: true, wrap: !L.narrow, stack: L.narrow, stackWidth: g2, stackLines: L.short ? 3 : void 0, dot: _2, lock: C2, seal: S2 }, (e5) => {
      Ji.tuLuyenTab = e5;
    })), a2.kids.splice(a2.kids.indexOf(l2), 1), a2.kids.unshift(l2), a2.nav = l2, u2 = t2) : l2.value === r2 ? o3 !== d2 && l2.refresh() : l2.value = r2, d2 = o3, x2();
  };
  e3.watch(() => {
    f2 = ba(R, sa()), y2 = `${Oi.locale}|${$i(R)}`, b2 = hm.map((e5) => oa(R, e5)[0].toFixed(3)).join();
    let e4 = w2();
    t(() => E2(e4));
  }), e3.watch(() => {
    let e4 = Ji.tuLuyenTab;
    e4 && t(() => {
      Ji.tuLuyenTab = null, T2(e4);
    });
  }), fa(`daoQua`) && t(Qd) && e3.scene.time.delayedCall(250, () => $d(e3.scene, { x: e3.scene.scale.width / 2, y: e3.scene.scale.height / 2, w: 0, h: 0 })), e3.onDispose(() => {
    for (let e4 of [...m2.keys()]) h2(e4);
    mo();
  });
}
export { mm as win };
