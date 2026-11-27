// Thiên Kiếp Lục — src/game/network/net.v2.js
import { installSoulPkUi } from "../plugins/soulPkUi.js";
const __vite__mapDeps = () => [];
import { $ as e, G as t, H as n, U as r, V as i, at as a, dt as o, it as s, q as c, rt as l, tt as u } from "../core/client.js";
import { t as d } from "../core/dist.js";
import { c as f, g as p, h as m, l as ee, o as te, s as ne, u as h, v as re, y as ie } from "../core/notices.js";
import { I as ae, M as oe, P as se, T as ce, U as le, fn as ue, h as de, j as fe, ln as pe, v as me, w as he, y as ge } from "../data/nguyenThan.js";
import { $a as _e, $i as ve, $n as ye, $s as be, Ar as xe, As as Se, Bd as Ce, Br as we, Cr as Te, Cs as Ee, Df as De, Ei as Oe, Ho as ke, Ht as Ae, Ic as je, Ja as Me, Ji as Ne, Ki as Pe, Ks as Fe, Li as Ie, Mh as Le, Mp as Re, Nh as ze, Of as Be, Oh as Ve, Or as He, Pc as Ue, Pf as We, Ps as Ge, Qo as Ke, Rc as qe, Sf as Je, Sr as Ye, Td as Xe, Uc as Ze, Un as Qe, Us as g, Vi as $e, Vs as et, Wn as tt, Xh as nt, Ya as rt, _f as it, _h as at, ar as ot, bd as st, bs as ct, ca as lt, du as ut, em as dt, en as _, fa as ft, fo as pt, gf as mt, h as ht, hf as gt, ia as _t, ir as vt, is as yt, jc as bt, ji as xt, jr as St, ka as v, kf as Ct, ki as wt, kp as Tt, kr as Et, ks as Dt, ld as Ot, lp as kt, m as At, ml as jt, n as Mt, na as Nt, ng as Pt, oo as Ft, ph as It, pr as Lt, ql as Rt, qp as zt, rd as Bt, ri as Vt, ro as Ht, sa as Ut, t as y, un as Wt, uo as Gt, vi as Kt, vn as qt, wc as Jt, wd as Yt, wf as Xt, wp as Zt, xt as Qt, yi as $t, zl as en } from "../data/maps.v2.js";
import { Bi as tn, F as nn, Fn as rn, Gn as an, La as on, Li as sn, Lo as cn, Ra as ln, Si as un, Ur as dn, X as fn, ai as pn, ct as mn, eo as hn, fi as gn, fr as _n, ja as vn, oi as yn, qr as bn, wr as xn, za as Sn, zi as Cn } from "../data/tongVan.v2.js";
import { $ as wn, E as Tn, F as En, G as Dn, I as On, J as kn, K as An, L as jn, M as Mn, N as Nn, P as Pn, Q as Fn, R as In, W as Ln, X as Rn, Y as zn, Z as Bn, et as Vn, v as Hn, z as Un } from "../data/contentRef.v2.js";
import { f as Wn } from "../data/tuLa.js";
import { $l as Gn, $n as Kn, $o as qn, $s as Jn, Ao as Yn, Bs as Xn, Cl as Zn, Cn as Qn, Cr as $n, Dl as er, Dn as tr, Do as nr, Dr as rr, Ei as ir, En as ar, Fl as or, Fr as sr, Hi as cr, Hr as lr, Ja as ur, Jn as dr, Ki as fr, Ko as pr, Kr as mr, Lr as hr, Mn as gr, Mr as _r, Nl as vr, No as yr, Nr as br, Oo as xr, Or as Sr, Pl as Cr, Pr as wr, Ql as Tr, Qn as Er, Rr as Dr, Sl as Or, Ss as kr, Tr as Ar, Ui as jr, Ur as Mr, Vi as Nr, Vn as Pr, Vo as Fr, Vr as Ir, Xa as Lr, Xn as Rr, Yr as zr, Ys as Br, Zn as Vr, Zr as Hr, _l as Ur, ac as Wr, ai as Gr, as as Kr, bn as qr, cr as Jr, da as Yr, ec as Xr, ei as Zr, eo as Qr, er as $r, fc as ei, fi as ti, fr as ni, fu as ri, gi as ii, gs as ai, hc as oi, hi as si, hl as ci, ia as li, ii as ui, ji as b, jo as di, kr as fi, l as pi, li as mi, ls as hi, ma as gi, mi as _i, mr as vi, na as yi, nc as bi, ns as x, nu as xi, oc as Si, ot as Ci, pr as wi, qi as Ti, qn as Ei, qo as Di, ra as Oi, ru as ki, s as Ai, si as ji, sr as Mi, t as Ni, ti as Pi, u as Fi, ui as Ii, ul as Li, wi as Ri, wn as zi, xa as Bi, xi as Vi, yi as Hi, yn as Ui, zn as Wi } from "../core/preloadHelper.js";
import { Ln as Gi, Wn as Ki, b as qi, lt as Ji, pt as Yi, qn as Xi, x as Zi } from "../data/companion.v3.js";
import { $i as Qi, Ar as $i, Jr as ea, Ki as ta, Lr as na, Tr as ra, Yr as ia, aa, g as oa, ht as sa, ja as ca, ka as la, ki as ua, mr as da, oa as fa, ra as pa, tn as ma, ua as ha, ur as ga, vi as _a, vt as va, wa as ya } from "../data/activityDrops.v2.js";
import { $ as ba, A as xa, B as Sa, D as Ca, J as wa, M as Ta, Nt as Ea, O as Da, P as Oa, Qt as ka, X as Aa, Z as ja, _ as Ma, a as Na, at as Pa, b as Fa, ct as Ia, j as La, n as Ra, nt as za, r as Ba, v as Va, w as Ha, xn as Ua, y as Wa } from "../data/traits.v2.js";
import { $ as Ga, A as Ka, B as qa, En as Ja, Ft as Ya, Gn as Xa, I as Za, In as Qa, It as $a, Ln as eo, Rn as to, T as no, V as ro, Xn as io, Zt as ao, b as oo, cn as so, f as co, gn as lo, in as uo, j as fo, jn as po, ln as mo, nn as ho, nt as go, o as _o, rr as vo, x as yo, y as bo } from "../data/liveops.v2.js";
import { H as xo, I as So, L as Co, M as wo, N as To, P as Eo, W as Do, i as Oo } from "../data/liveContent.v2.js";
import { c as ko, o as Ao } from "../data/thiDau.v2.js";
import { O as jo, d as Mo, p as No, w as Po } from "../data/hoangLang.v2.js";
import { t as Fo } from "../ui/builders.v3.js";
import { p as Io } from "../ui/lines.v2.js";
import { _ as Lo, g as Ro } from "../core/types.js";
import { F as zo, N as Bo, j as Vo, k as Ho, s as Uo } from "../data/kyDuyen.v3.js";
import { C as Wo, S as Go, a as Ko, b as S, o as qo, u as Jo, x as Yo } from "./track.v2.js";
import { n as Xo, o as Zo } from "../data/artIndex.v2.js";
import { s as C } from "../core/settings.js";
import { S as Qo, _ as w, d as T, f as $o, l as es, n as ts, o as ns, p as rs, r as is, v as E, w as as } from "../core/t.js";
import { c as D, d as os, i as O, l as k, o as ss, r as A, s as j, t as M, u as N } from "../core/gameSessionStore.js";
import { a as cs, i as ls, n as us, r as ds } from "../core/store.js";
import { a as fs, n as ps, o as ms, s as hs } from "./api.v2.js";
import { a as gs, i as _s, o as vs, r as ys, s as bs } from "./connDiag.v2.js";
import { n as xs, r as Ss, t as Cs } from "../core/clientHotReload.js";
import { t as ws } from "../engine/warmArt.v3.js";
import { a as P, o as Ts, r as Es, s as Ds } from "../screens/gate.js";
import { C as Os, c as ks, g as As, n as js, p as Ms, r as Ns } from "../screens/gamota.v3.js";
import { t as Ps } from "../screens/screenView.v3.js";
import { t as Fs } from "../core/art.v2.js";
import { i as Is, n as Ls, t as Rs } from "../hud/ChannelLineSelectorHud.js";
import { _ as zs, c as Bs, d as Vs, f as Hs, g as Us, h as Ws, m as Gs, n as Ks, p as qs, s as Js, u as Ys, v as Xs, y as F } from "../hud/social.v2.js";
import { a as Zs, d as I, f as L, l as Qs, o as $s, t as ec, u as R } from "../core/windows.js";
import { A as tc, B as nc, J as rc, K as ic, L as ac, R as oc, Y as sc, _ as cc, _t as lc, dt as uc, f as dc, h as fc, it as pc, mt as mc, n as hc, nt as gc, pt as _c, q as vc, z as yc } from "../hud/dmgRank.js";
import { t as z } from "../data/names.js";
import { a as B, n as bc, t as xc, u as Sc } from "../data/shared.v2.js";
import { a as Cc } from "../core/indexClient.js";
import { C as wc, _ as Tc, b as Ec, n as Dc, v as Oc } from "../ui/copy.v2.js";
import { n as kc } from "../ui/theme.js";
import { n as Ac } from "../engine/motion.js";
import { a as jc, h as Mc, t as Nc } from "../hud/faces.js";
import { n as Pc, t as Fc } from "./colyseus.js";
import "../core/assets.v2.js";
var Ic = `tkl.raceTrackHide`;
function Lc() {
  try {
    return Number(localStorage.getItem(Ic) ?? 0) || 0;
  } catch {
    return 0;
  }
}
function Rc(e2) {
  V.trackHide = e2;
  try {
    localStorage.setItem(Ic, String(e2));
  } catch {
  }
}
var V = k(() => ({ wallet: { ..._o }, walletLoaded: false, topupCurrency: `USD`, geoOff: [], tradeLock: void 0, shop: { buys: {}, sold: {}, loaded: false }, exBought: {}, pay: null, ranks: {}, mine: {}, mineAt: 0, trackHide: Lc(), pools: {}, firsts: null, vipView: 0, topupTab: ``, welfareTab: ``, welfareGift: -1, topupView: ``, topupFund: ``, shopView: ``, shopItem: ``, wheel: { i: -1, seq: 0 }, cosView: ``, kdTab: ``, kd: { seq: 0, res: null }, kdFeed: [], ptDraw: { seq: 0, got: [] }, ttDrawn: { seq: 0, got: [], wp: 0 } })), zc = () => ho(V.wallet.topupVnd);
js(zc);
var Bc = (e2, t2 = ``) => {
  V.shopView = e2, V.shopItem = t2, I(`treasure`, true);
}, Vc = (e2) => {
  V.kd = { seq: V.kd.seq + 1, res: e2 };
}, Hc = (e2) => {
  V.kdFeed = e2.rows;
}, Uc = (e2) => {
  V.ptDraw = { seq: V.ptDraw.seq + 1, got: e2.got };
}, Wc = (e2) => {
  V.ttDrawn = { seq: V.ttDrawn.seq + 1, got: e2.got, wp: e2.wp };
}, Gc = (e2) => {
  V.wallet = e2, V.walletLoaded = true;
}, Kc = (e2) => {
  V.exBought[e2.ex] = e2.bought;
}, qc = (e2) => {
  V.shop = { ...e2, loaded: true };
}, Jc = (e2) => {
  Ya(e2.ev, { sum: e2.sum, heads: e2.heads }), V.pools[e2.ev] = { sum: e2.sum, heads: e2.heads };
}, Yc = (e2) => {
  V.mine = Object.fromEntries(e2.b.map((e3) => [e3.ev, e3])), V.mineAt = e2.at;
}, Xc = (e2) => {
  V.ranks[e2.ev] = { at: e2.at, rows: e2.rows, cuts: e2.cuts, n: e2.n, me: e2.me };
}, Zc = (e2) => {
  V.wheel = { i: e2.i, seq: V.wheel.seq + 1 };
}, Qc = (e2) => {
  V.firsts = e2;
}, $c = { popup: ``, at: 0 };
j(() => {
  $c.popup = ``;
});
function el(e2) {
  let t2 = new URL(e2.url, fs.url || location.origin);
  t2.pathname.startsWith(`/api/pay/`) && t2.searchParams.set(`lang`, Qo.locale), e2 = { ...e2, url: t2.href }, V.pay = e2, qo(`payment_step`, { step: `open_payment`, package_id: Ge(V.topupCurrency).find((t3) => t3.vnd === e2.vnd)?.id, order_id: e2.order }), window.open(e2.url, `_blank`, `noopener`);
}
var tl = (e2) => {
  let t2 = O();
  return t2 ? fo(t2, V.wallet, Cc.sec).filter((t3) => e2 === `events` ? t3.k === `event` : Ka(t3) === e2 && (e2 !== `activity` || t3.k !== `event`)) : [];
}, nl = (e2) => {
  let t2 = a(() => tl(e2));
  return () => i(t2);
}, rl = { welfare: nl(`welfare`), topup: nl(`topup`), activity: nl(`activity`), events: nl(`events`) }, il = (e2) => rl[e2](), al = [[`gamotaLink`, `linked-rings`, `ui.gamota.linkTitle`, ``], [`soDuyen`, `hop-tien-binh`, `ui.win.soDuyen`, ``], [`welfare`, `red-envelope`, `ui.win.welfare`, `P`], [`activity`, `war-drum`, `ui.win.activity`, `X`], [`events`, `paper-lantern`, `ui.win.events`, ``], [`race`, `podium-winner`, `ui.win.race`, ``], [`kyDuyen`, `ky-duyen`, `ui.win.kyDuyen`, ``], [`treasure`, `treasure-pavilion`, `ui.win.treasure`, `V`], [`topup`, `tien-ngoc`, `ui.liveops.topup`, `Z`]], ol = new class {
  #e = a(() => Cc.sec);
  #t = null;
  #n = a(() => {
    let e2 = i(this.#e);
    return r(() => {
      let t2 = { welfare: 0, topup: 0, activity: 0, events: 0, race: 0, kyDuyen: 0, treasure: 0, soDuyen: 0 }, n2 = O();
      if (n2 && Uo(n2, e2) && t2.kyDuyen++, n2 && zo(n2, e2) && t2.kyDuyen++, n2) for (let r3 of fo(n2, V.wallet, e2)) t2[r3.k === `event` ? `events` : Ka(r3)]++, r3.k === `first` && t2.soDuyen++;
      n2 && (t2.welfare += lo(n2, e2).left);
      let r2 = this.#t;
      return r2 && Object.keys(t2).every((e3) => r2[e3] === t2[e3]) ? r2 : this.#t = t2;
    });
  });
  get count() {
    return i(this.#n);
  }
}(), H = k(() => ({ view: null, mine: null, at: 0, tab: null, pick: ``, lo: -1, sel: -1, selD: 0, friends: null, field: false, edit: null, wantEdit: 0, top: null })), sl = (e2) => {
  e2.name === A.name && (H.mine = e2), !(wt(M.mapId) && M.instance !== Lt(e2.aid)) && (H.view = e2, H.at = N(), H.field && e2.name === A.name && wt(M.mapId) && (H.field = false, hl(e2)), H.wantEdit && Date.now() - H.wantEdit < 3e4 && e2.name === A.name && wt(M.mapId) && (H.wantEdit = 0, cl(e2)));
};
function cl(e2 = Sl()) {
  e2 && e2.name === A.name && (H.edit = { list: o(e2.g.decor ?? []), hold: null, at: null, court: 0 }, H.sel = -1, L.windows.giaVien = false);
}
function ll() {
  return xl() && Sl()?.name === A.name ? (cl(), false) : (H.wantEdit = Date.now(), true);
}
var ul = () => A.gv ? Et(xt(A.gv.lv), A.realm ?? 0, A.gv.ex ?? 0) : 0;
function dl(e2) {
  let t2 = H.edit, n2 = (t2?.list ?? Sl()?.g.decor ?? []).filter((t3) => t3.id === e2).length;
  return (A.gv?.gc?.[e2] ?? 0) - n2 - +(t2?.hold?.id === e2);
}
var fl = () => we(M.mapId).courts.length, pl = (e2, t2) => ({ x: Math.round(e2 * 2) / 2, y: Math.round(t2 * 2) / 2 }), ml = (e2) => xe([...H.edit?.list ?? [], e2], A.gv?.gc ?? {}, ul(), we(M.mapId));
function hl(e2 = Sl()) {
  if (!e2) return;
  let t2 = N(), n2 = e2.g.plots;
  H.sel = [n2.findIndex((e3) => e3 && t2 >= e3.ripe), n2.findIndex((e3) => e3 && St(e3, t2)), n2.findIndex((t3, n3) => !t3 && wl(e2, n3))].find((e3) => e3 >= 0) ?? 0, H.selD = 99;
}
function gl() {
  return xl() && Sl()?.name === A.name ? (L.windows.giaVien = false, hl(), false) : (H.field = true, true);
}
e({ on: false });
var _l = () => true;
function vl(e2 = `dongPhu`, t2, n2) {
  H.tab = e2, t2 && (H.pick = t2), n2 !== void 0 && (H.lo = n2), I(`giaVien`, true);
}
var yl = (e2) => e2, bl = () => H.mine && H.mine.name === A.name ? H.mine : null, xl = () => wt(M.mapId), Sl = () => {
  let e2 = H.view;
  return e2 && xl() && M.instance === Lt(e2.aid) ? e2 : null;
}, Cl = (e2 = H.view) => (e2 && e2.name === A.name ? A.gv?.lv.linhDien : void 0) ?? e2?.g.lv.linhDien ?? 1;
function wl(e2, t2) {
  if (e2?.g.plots[t2]) return true;
  let n2 = !!e2 && e2.name === A.name;
  return Vt(t2, Cl(e2), n2 && zc() >= 4, n2 && !!A.gv?.kh);
}
var Tl = (e2) => e2 < 10 ? Math.max(1, 3 * (e2 - 3)) : null, El = Object.fromEntries(ot.filter((e2) => vt[e2].role !== `sub`).map((e2) => [e2, vt[e2].role === `main` ? 3 : 1]));
function Dl(e2, t2 = bl(), n2 = 5) {
  let r2 = Cl(t2), i2 = /* @__PURE__ */ new Map();
  for (let e3 of Object.keys(El)) Oe(e3, r2) && i2.set(e3, D(e3));
  for (let e3 of t2?.g.plots ?? []) e3 && i2.has(e3.herb) && i2.set(e3.herb, i2.get(e3.herb) + e3.y);
  return e2.map((e3) => {
    let t3 = `huyetLinhChi`, r3 = 1 / 0;
    for (let [e4, n3] of i2) {
      let i3 = n3 / El[e4];
      i3 < r3 && (r3 = i3, t3 = e4);
    }
    return i2.set(t3, (i2.get(t3) ?? 0) + n2), { plot: e3, herb: t3 };
  });
}
function Ol(e2) {
  let t2 = A.gv?.ord;
  return !t2 || t2.day !== v(e2) ? 0 : t2.list.filter((e3) => !e3.done && e3.need.every((e4) => D(e4.item) >= e4.qty)).length;
}
function kl(e2) {
  let t2 = bl();
  if (!t2 || !A.gv) return 0;
  let n2 = Ye(t2.g, A.gv, e2);
  return n2.ripe + n2.care + n2.brewDone + n2.unseen + Ol(e2);
}
function Al(e2, t2) {
  let n2 = Sl();
  if (!n2) return false;
  let r2 = n2.name === A.name;
  if (typeof e2 == `string`) return r2 ? (vl(`dongPhu`, e2), true) : false;
  if (!r2 && !n2.g.plots[e2]) return L.hint = w(`ui.gv.g.empty`), true;
  let [i2, a2] = we(M.mapId).spots.plots[e2];
  return H.sel = e2, H.selD = Math.hypot(t2.x - i2, t2.y - a2), true;
}
var jl = (e2) => ({ ...e2, seed: 0, mc: e2.mut ? 1 : -1 }), Ml = (e2) => Ie(jl(e2)) - (e2.stolen?.qty ?? 0);
function Nl(e2) {
  let t2 = A.gv?.lv[e2] ?? 1, n2 = t2 + 1, r2 = A.realm ?? 0, i2 = $t(n2, B(A)), a2 = ot.filter((e3) => vt[e3].role === `main`), o2 = Object.fromEntries(a2.map((e3) => [e3, D(e3)])), s2 = a2.reduce((e3, t3) => e3 + (o2[t3] ?? 0), 0), c2 = Kt(o2, i2.herbs), l2 = Te(r2), u2 = A.linhThach ?? 0;
  return { from: t2, to: n2, cost: i2, herbs: s2, take: c2, cap: l2, lt: u2, why: t2 >= 20 ? `maxed` : n2 > l2 ? `cap` : s2 < i2.herbs ? `herbs` : u2 < i2.lt ? `lt` : `` };
}
function Pl(e2, t2) {
  let n2 = new Set(A.gv?.rv ?? []);
  return !!bl()?.g.log.some((r2) => r2.k === `steal` && r2.aid === e2.aid && r2.at + 864e5 > t2 && !n2.has(r2.at));
}
function Fl(e2, t2, n2) {
  let r2 = e2.g.plots[t2] ? yl(e2.g.plots[t2]) : null, i2 = v(n2), a2 = He(A.gv?.day, i2), o2 = e2.g.recv?.day === i2 ? e2.g.recv.n : 0, s2 = e2.guest ?? { close: true, clone: false, ownerRealm: A.realm ?? 0 }, c2 = Pe(r2, { now: n2, own: false, close: s2.close, clone: s2.clone, day: a2, owner: e2.aid, recv: o2 }) ?? ``, l2 = r2 && { ...r2, seed: 0, mc: e2.g.plots[t2].mut ? 1 : -1 }, u2 = Ne(l2, { now: n2, born: e2.g.born, ownerHome: e2.home, thiefRealm: A.realm ?? 0, ownerRealm: s2.ownerRealm, partner: !!A.partner && A.partner === e2.name, clone: s2.clone, revenge: Pl(e2, n2), day: a2, owner: e2.aid }) ?? ``;
  return s2.tour ? { care: c2 || `tour`, steal: u2 || `tour` } : { care: c2, steal: u2 };
}
var Il = (e2) => $e(jl(e2));
function Ll(e2) {
  let t2 = typeof e2.p?.plot == `number` ? e2.p.plot - 1 : -1;
  e2.k === `msg.gv.thucDone` ? Go.scene?.gardenMoment(`thuc`) : e2.k === `msg.gv.mutated` ? Go.scene?.gardenMoment(`mut`, t2) : e2.k === `msg.gv.repelled` ? Go.scene?.gardenMoment(`repel`, t2) : (e2.k === `msg.gv.fish.got` || e2.k === `msg.gv.fish.rare`) && Go.scene?.gardenFishLand(e2.k === `msg.gv.fish.rare` ? `camly` : `ngu`);
}
var Rl = () => ({ dead: S.action === Ri.DEAD, action: S.action, trial: !!A.trial }), zl = (e2) => fr(cr[e2], Rl());
function Bl(e2) {
  return P.xinfo.home && !jr.test(e2) ? w(`ui.cross.closed`, { srv: P.xinfo.home }) : zl(e2) ? `` : Rl().dead ? w(`ui.gate.dead`) : S.action === Ri.TRIBULATION || A.trial ? w(`ui.gate.tribulation`) : w(`ui.gate.breakthrough`);
}
var Vl = (e2) => `${z.map(e2.map)} (${e2.x}, ${e2.y})`, Hl = k(() => ({ list: [], loaded: false }));
function Ul(e2) {
  Hl.list = e2, Hl.loaded = true;
}
var Wl = (e2, t2) => e2.event ? e2.alive ? (e2.endsAt ?? 0) > t2 : e2.respawnAt <= t2 : e2.alive || e2.respawnAt <= t2;
function Gl(e2) {
  return Hl.list.filter((e3) => At[e3.id]).sort((t2, n2) => Number(n2.alive || n2.respawnAt <= e2) - Number(t2.alive || t2.respawnAt <= e2) || t2.respawnAt - n2.respawnAt).map((t2) => {
    let n2 = t2.fieldLeader?.up[0], r2 = At[t2.id], i2 = t2.fieldLeader ? n2 ? { map: t2.map, x: Math.round(n2[0]), y: Math.round(n2[1]) } : void 0 : Ia(t2.map, t2.id), a2 = Wl(t2, e2), o2 = t2.event ? a2 ? w(`ui.boss.rising`, { time: pc(((t2.endsAt ?? e2) - e2) / 1e3) }) : w(`ui.boss.upSoon`, { time: pc((t2.respawnAt - e2) / 1e3) }) : a2 ? w(`ui.boss.aliveLower`) : w(`ui.boss.respawnIn`, { time: pc((t2.respawnAt - e2) / 1e3) });
    return { ch: `system`, from: ``, kind: `boss`, text: `${z.monster(t2.id)} (${xc(r2.level)}) — ${o2}${i2 ? ` · ${Vl(i2)}` : ``}`, ...i2 ? { at: i2 } : {} };
  });
}
var Kl = [`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `0`, `-`, `=`], ql = [{ label: `ui.settings.keys.fight`, icon: `crossed-swords`, rows: [[`ui.keys.kbd.move`, [`ui.keys.move`]], [`ui.keys.kbd.attack`, [`ui.keys.attack`]], [`1 – 0  -  =`, [`ui.hotbar.aria`]], [`Tab`, [`ui.keys.target`]], [`F`, [`ui.keys.talk`]], [`R`, [`ui.auto.on`]], [`T`, [`ui.keys.meditate`]], [`B`, [`ui.win.tuLuyen`]], ["`", [`ui.pt.key`]], [`Space`, [`ui.menu.ride`]]] }, { label: `ui.settings.keys.windows`, icon: `open-book`, rows: [[`C · K · I`, [`ui.win.character`, `ui.win.skills`, `ui.win.inventory`]], [`L · M · O`, [`ui.win.quests`, `ui.win.map`, `ui.win.settings`]], [`J · U · N`, [`ui.win.bosses`, `ui.win.market`, `ui.win.mail`]], [`G · H · Y`, [`ui.win.guild`, `ui.win.rank`, `ui.win.friends`]], [`E · Q`, [`ui.win.companion`, `ui.win.arena`]], [`P · X · V · Z`, [`ui.win.welfare`, `ui.win.activity`, `ui.win.treasure`, `ui.win.topup`]], [`F1`, [`ui.win.codex`]]] }, { label: `ui.settings.keys.other`, icon: `chat-bubble`, rows: [[`Enter`, [`ui.chat.aria`]], [`Esc`, [`ui.keys.esc`]]] }], Jl = `@mouse`, Yl = { "ui.keys.kbd.move": [`WASD`, `← ↑ ↓ →`, Jl], "ui.keys.kbd.attack": [Jl], "`": ["`", `ui.keys.kbd.backtick`] }, Xl = (e2, t2) => (Yl[e2] ?? [e2]).map((e3) => e3.startsWith(`ui.`) ? { text: t2(e3), kbd: false } : { text: e3, kbd: true }), Zl = (e2, t2) => e2.map((e3) => t2(e3)).join(` · `);
function Ql(e2, t2) {
  let n2 = {}, r2 = [];
  for (let i2 = e2.length - 1; i2 >= 0; i2--) {
    let a2 = e2[i2];
    (n2[a2.ch] = (n2[a2.ch] ?? 0) + 1) <= t2 && r2.push(a2);
  }
  return r2.reverse();
}
var $l = 864e5, eu = `— Lịch sử trò chuyện phiên trước —`, tu = (e2) => `tkl_chat_${e2}`;
function nu(e2, t2, n2 = Date.now(), r2 = 0) {
  try {
    let i2 = JSON.parse(e2.getItem(tu(t2)) ?? `[]`);
    if (!Array.isArray(i2)) return [];
    let a2 = Math.max(n2 - $l, r2);
    return Ql(i2.filter((e3) => !!e3 && typeof e3.text == `string` && typeof e3.ch == `string` && typeof e3.time == `number` && e3.time > a2 && e3.text !== `— Lịch sử trò chuyện phiên trước —`), 60);
  } catch {
    return [];
  }
}
function ru(e2, t2, n2) {
  try {
    e2.setItem(tu(t2), JSON.stringify(Ql(n2.filter((e3) => e3.text !== eu), 60)));
  } catch {
  }
}
var iu = 4500, au = 15e3, ou = (e2 = ``) => e2 === `msg.vip.up` || e2 === `msg.vip.hail` ? 0 : e2.startsWith(`msg.tvh.`) ? 2 : 1, su = class {
  q = [];
  shown = [];
  next = 0;
  push(e2) {
    this.q.push(e2);
  }
  take(e2) {
    if (e2 < this.next) return null;
    this.shown = this.shown.filter((t3) => e2 - t3.at < 36e5);
    let t2 = this.shown.length >= 12, n2 = this.shown.filter((e3) => e3.tv).length >= 3;
    if (this.q = t2 ? [] : this.q.filter((t3) => {
      let r3 = ou(t3.i18n?.k) === 2;
      return e2 - t3.time <= (r3 ? 3e4 : 6e4) && !(r3 && n2);
    }), !this.q.length) return null;
    let r2 = 0;
    for (let e3 = 1; e3 < this.q.length; e3++) ou(this.q[e3].i18n?.k) < ou(this.q[r2].i18n?.k) && (r2 = e3);
    let [i2] = this.q.splice(r2, 1);
    return this.shown.push({ at: e2, tv: ou(i2.i18n?.k) === 2 }), this.next = e2 + au, i2;
  }
  reset() {
    this.q = [], this.shown = [], this.next = 0;
  }
}, U = new class {
  #e = l([]);
  get lines() {
    return i(this.#e);
  }
  set lines(e2) {
    u(this.#e, e2);
  }
  #t = l(`map`);
  get channel() {
    return i(this.#t);
  }
  set channel(e2) {
    u(this.#t, e2, true);
  }
  #n = l(`all`);
  get tab() {
    return i(this.#n);
  }
  set tab(e2) {
    u(this.#n, e2, true);
  }
  #r = l(`all`);
  get sys() {
    return i(this.#r);
  }
  set sys(e2) {
    u(this.#r, e2, true);
  }
  #i = l(false);
  get tall() {
    return i(this.#i);
  }
  set tall(e2) {
    u(this.#i, e2, true);
  }
  #a = l(false);
  get wantBosses() {
    return i(this.#a);
  }
  set wantBosses(e2) {
    u(this.#a, e2, true);
  }
  #o = l(false);
  get focus() {
    return i(this.#o);
  }
  set focus(e2) {
    u(this.#o, e2, true);
  }
  #s = l(``);
  get whisperTo() {
    return i(this.#s);
  }
  set whisperTo(e2) {
    u(this.#s, e2, true);
  }
  #c = l(``);
  get lastFrom() {
    return i(this.#c);
  }
  set lastFrom(e2) {
    u(this.#c, e2, true);
  }
  #l = l(0);
  get wantFocus() {
    return i(this.#l);
  }
  set wantFocus(e2) {
    u(this.#l, e2, true);
  }
  reset() {
    this.lines = [], this.channel = `map`, this.tab = `all`, this.sys = `all`, this.tall = false, this.wantBosses = false, this.focus = false, this.whisperTo = ``, this.lastFrom = ``, this.wantFocus = 0;
  }
}();
function cu(e2) {
  U.channel = `whisper`, U.whisperTo = e2, U.wantFocus++;
}
var lu = 150, uu = 0;
function du(e2) {
  if (e2.hb && U.lines.some((t3) => t3.hb?.id === e2.hb.id)) return;
  let t2 = Date.now(), n2 = e2.horn ? Math.max(N(), uu) : void 0;
  n2 !== void 0 && (uu = n2 + Sa);
  let r2 = { ...e2, id: re(), time: t2, ...n2 === void 0 ? {} : { hs: n2 } };
  U.lines = Ql([...U.lines, r2], lu), e2.loud === 3 && fu.push(r2), _u();
}
var fu = new su(), pu = (e2) => {
  for (let t2 = U.lines.length - 1; t2 >= 0; t2--) {
    let n2 = U.lines[t2];
    if (n2.hs !== void 0 && n2.hs <= e2 && e2 < n2.hs + 1e4) return n2;
  }
}, mu = ``, hu;
function gu(e2) {
  if (!e2 || mu === e2) return;
  mu = e2;
  let t2 = [];
  try {
    t2 = nu(localStorage, e2, Date.now(), lt() ?? 0);
  } catch {
  }
  if (!t2.length) return;
  let n2 = { ch: `system`, from: ``, kind: `event`, text: eu, id: re(), time: t2.at(-1).time };
  U.lines = [...t2.map((e3) => ({ ...e3, id: re() })), n2, ...U.lines];
}
ss(() => {
  if (clearTimeout(hu), mu) try {
    ru(localStorage, mu, U.lines);
  } catch {
  }
}), j(() => {
  mu = ``, uu = 0, fu.reset(), U.reset();
});
function _u() {
  mu && (clearTimeout(hu), hu = setTimeout(() => {
    try {
      ru(localStorage, mu, U.lines);
    } catch {
    }
  }, 1500));
}
function vu(e2) {
  let t2 = A.hotbar?.[e2];
  t2 && (t2.t === `skill` ? Go.scene?.ctrl.castSkill(t2.id) : wu(t2.id));
}
var yu = (e2) => {
  F.inspectPending = true, F.inspectFor = e2, $(`inspect`, { name: e2 });
}, bu = 0;
function xu(e2) {
  F.peekFor === e2 && (F.peek?.name === e2 || performance.now() - bu < 2e3) || (F.peekFor = e2, bu = performance.now(), $(`inspect`, { name: e2 }));
}
function Su(e2) {
  e2.forEach((e3, t2) => setTimeout(() => $(`partyInvite`, { name: e3 }), t2 * 1600));
}
function Cu(e2) {
  let t2 = U.channel;
  if (t2 === `whisper` && !U.whisperTo) {
    L.hint = w(`ui.hint.whisperFirst`);
    return;
  }
  $(`chat`, t2 === `whisper` ? { ch: t2, to: U.whisperTo, text: ``, link: e2 } : { ch: t2, text: ``, link: e2 });
}
function wu(e2) {
  let t2 = Bl(`useItem`);
  if (t2) {
    L.hint = t2;
    return;
  }
  let n2 = A.inventory?.find((t3) => t3.id === e2);
  if (!n2) {
    L.hint = w(`ui.hint.outOf`, { name: g[e2] ? z.item(e2) : w(`ui.item.generic`) });
    return;
  }
  $(`useItem`, { uid: n2.uid });
}
function Tu(e2, t2) {
  let [n2, r2 = ``] = t2.split(`:`);
  if (n2 === `hotbar`) {
    let t3 = Number(r2);
    Number.isInteger(t3) && t3 !== e2 && $(`hotbar`, { slot: e2, from: t3 });
    return;
  }
  let i2 = null;
  if (n2 === `skill` && On(r2)) i2 = { t: `skill`, id: r2 };
  else if (n2 === `item`) {
    let e3 = A.inventory?.find((e4) => e4.uid === r2);
    e3 && g[e3.id]?.use && (i2 = { t: `item`, id: e3.id });
  }
  i2 && ($(`hotbar`, { slot: e2, entry: i2 }), C.hotbarPage2 = e2 >= 8);
}
var Eu = () => {
  let e2 = Bl(`auto`);
  if (e2) {
    L.hint = e2;
    return;
  }
  Go.scene?.ctrl.stop(), Go.scene?.ctrl.flush(true), $(`auto`, { toggle: true }), qo(`auto_combat_toggle`, { map_id: Jo(), is_auto_mode: Pa(!A.auto), hp_potion_auto: Pa(Hn(A).hp > 0) });
}, Du = () => {
  if (!A.sword) {
    L.hint = w(`ui.sword.locked`, { level: z.level(15) });
    return;
  }
  $(`ride`, { on: !S.ride });
}, Ou = () => {
  let e2 = Bl(`meditate`);
  if (e2) {
    L.hint = e2;
    return;
  }
  $(`meditate`, { toggle: true });
}, ku = 4e3, Au = 280, ju = k(() => ({ open: null })), Mu = null, Nu, Pu = 0;
j(() => {
  Mu = null, clearTimeout(Nu), Nu = void 0;
});
function Fu(e2, t2 = ``) {
  clearTimeout(Nu), Nu = void 0, Mu = null, e2.length && (ju.open = { id: ++Pu, title: t2, gains: e2 }, Wo.sfx(`claim`));
}
function Iu() {
  let e2 = /* @__PURE__ */ new Map();
  for (let t2 of A.inventory ?? []) e2.set(t2.uid, (e2.get(t2.uid) ?? 0) + t2.qty);
  return { bag: e2, lt: A.linhThach ?? 0, ngoc: V.wallet.ngoc, khoa: V.wallet.khoa };
}
function Lu(e2 = ``, t2 = `claim`, n2 = 0, r2) {
  clearTimeout(Nu), Nu = void 0, Mu = { title: e2, sfx: t2, snap: Iu(), until: Date.now() + ku + n2, notBefore: Date.now() + n2, expect: r2 };
}
function Ru() {
  if (Mu) {
    if (Date.now() > Mu.until) {
      Mu = null;
      return;
    }
    Nu === void 0 && (Nu = setTimeout(zu, Math.max(Au, Mu.notBefore - Date.now())));
  }
}
function zu() {
  Nu = void 0;
  let e2 = Mu;
  if (!e2) return;
  let t2 = Iu(), n2 = [];
  for (let t3 of A.inventory ?? []) {
    let r3 = e2.snap.bag.get(t3.uid) ?? 0;
    t3.qty > r3 && n2.push({ item: { ...t3, qty: t3.qty - r3 } });
  }
  let r2 = [];
  for (let e3 of n2) {
    let t3 = `item` in e3 && r2.find((t4) => `item` in t4 && t4.item.id === e3.item.id && !t4.item.q && !e3.item.q && !t4.item.plus);
    t3 && `item` in t3 && `item` in e3 ? t3.item = { ...t3.item, qty: t3.item.qty + e3.item.qty } : r2.push(e3);
  }
  for (let [n3, i3] of [[`linhThach`, t2.lt - e2.snap.lt], [`ngoc`, t2.ngoc - e2.snap.ngoc], [`khoa`, t2.khoa - e2.snap.khoa]]) i3 > 0 && r2.unshift({ cur: n3, qty: i3 });
  let i2 = e2.expect;
  if (i2) for (let e3 = r2.length - 1; e3 >= 0; e3--) {
    let t3 = r2[e3];
    (`item` in t3 ? !i2.items?.some((e4) => e4.id === t3.item.id) : t3.cur === `ngoc` || t3.cur === `ltThuong` || !i2[t3.cur]) && r2.splice(e3, 1);
  }
  r2.length && (Mu = null, ju.open = { id: ++Pu, title: e2.title, gains: r2 }, Wo.sfx(e2.sfx));
}
function Bu() {
  ju.open = null;
}
function Vu() {
  return t(() => {
    c(() => {
      A.inventory?.reduce((e2, t2) => e2 + t2.qty, A.inventory.length), A.linhThach, V.wallet.ngoc, V.wallet.khoa, Ru();
    });
  });
}
var Hu = { thanhLong: [[30, 12], [38, 6], [46, 10], [44, 20], [52, 16], [58, 8], [66, 12], [64, 24], [56, 32], [46, 36], [36, 40], [26, 44], [18, 50], [16, 60], [22, 68], [32, 70], [42, 66], [52, 62], [62, 60], [72, 62], [80, 66], [84, 74], [80, 82], [72, 86], [64, 90], [72, 95], [82, 93], [90, 88]], huyenVu: [[76, 20], [70, 12], [62, 8], [54, 10], [46, 14], [38, 22], [34, 32], [36, 42], [42, 36], [50, 32], [58, 32], [66, 36], [68, 44], [60, 50], [50, 52], [40, 50], [30, 50], [20, 52], [12, 58], [16, 66], [24, 72], [34, 74], [44, 74], [54, 72], [62, 68], [70, 60], [78, 50], [86, 42]], bachHo: [[10, 24], [16, 16], [24, 14], [22, 24], [18, 34], [14, 44], [20, 52], [28, 48], [12, 62], [8, 70], [16, 74], [26, 68], [34, 58], [40, 50], [48, 46], [56, 44], [62, 40], [70, 34], [76, 28], [80, 22], [86, 20], [92, 28], [90, 36], [84, 40], [80, 50], [84, 58], [90, 64], [94, 70]], chuTuoc: [[6, 30], [12, 20], [20, 12], [28, 18], [34, 26], [40, 34], [46, 30], [52, 22], [56, 14], [60, 8], [66, 10], [64, 20], [70, 26], [78, 18], [86, 12], [94, 18], [90, 28], [82, 36], [72, 40], [62, 44], [56, 52], [50, 60], [42, 66], [34, 74], [44, 80], [54, 86], [66, 84], [76, 90]] }, Uu = { thanhLong: `ho`, huyenVu: `thuat`, bachHo: `core`, chuTuoc: `sat` }, Wu = k(() => ({ qt: false })), Gu = (e2) => JSON.stringify([e2.event, e2.round, e2.action, e2.choice, e2.n, e2.session, e2.seq, e2.value]);
function Ku(e2, t2, n2, r2) {
  if (e2.pending) {
    if (!e2.pendingOp || n2 - e2.pendingAt < 12e3 || Gu(t2) !== Gu(e2.pendingOp)) return null;
  } else e2.pending = r2(), e2.pendingOp = { ...t2 };
  return e2.pendingAt = n2, { ...e2.pendingOp, request: e2.pending };
}
function qu(e2, t2) {
  return !e2.pending || !e2.pendingOp ? null : (e2.pendingAt = t2, { ...e2.pendingOp, request: e2.pending });
}
function Ju(e2, t2) {
  return !e2.pending || t2.request !== e2.pending || t2.error === `retry` ? false : (e2.pending = ``, e2.pendingAt = 0, e2.pendingOp = null, true);
}
function Yu(e2, t2) {
  return e2?.result !== void 0 && t2.result === void 0 && t2.error === void 0 ? { ...t2, request: e2.request, result: e2.result } : t2;
}
var Xu = { skills: { quest: `c1_nhapMon`, level: 3 }, mail: { quest: `c1_nhapMon`, level: 9 }, welfare: { quest: `c1_hocVo`, level: 9 }, topup: { quest: `c1_hocVo`, level: 9 }, soDuyen: { quest: `c1_hocVo`, level: 9 }, treasure: { quest: `c1_hocVo`, level: 9 }, bosses: { quest: `c1_huyetTinh`, level: 6 }, market: { level: Ea }, companion: { level: 9 }, arena: { level: 9 }, guild: { level: 10 }, friends: { level: 10 }, activity: { level: 10 }, rank: { level: 11 }, race: { level: 11 }, events: { level: 11 }, sword: { level: 15 }, kyDuyen: { level: 15 }, thiDau: { level: ko }, giaVien: { level: tt }, kyNgo: { level: 7 }, menhLuan: { level: 54 }, tinhVuc: { level: Fi } }, Zu = { linhCan: { level: _({ realm: Array.from({ length: 99 }, (e2, t2) => t2).find((e2) => Lr(e2) > 20) ?? 1, layer: 1, tuVi: 0 }) }, congPhap: { level: sn }, kinhMach: { level: 18 }, luyenThe: { level: 24 }, nguyenThan: { level: 36 }, matTich: { level: ko }, daoVuc: { level: 63 }, loiKiep: { level: 72 }, tinhTu: { level: 81 }, daoQua: { level: 90 } }, Qu = (e2) => {
  let t2 = Zu[e2];
  return !t2 || B(A) >= t2.level || !!t2.quest && !!A.quests?.done.includes(t2.quest);
};
function $u(e2, t2, n2, r2) {
  let i2 = null;
  for (let t3 of e2) !n2(t3) && Number.isFinite(r2(t3)) && (i2 === null || r2(t3) < r2(i2)) && (i2 = t3);
  return e2.filter((e3) => n2(e3) || e3 === i2 || e3 === t2);
}
var ed = (e2, t2) => {
  let n2 = Zu[e2];
  return !n2 || Qu(e2) ? `` : n2.quest ? w(`ui.unlock.quest`, { name: t2, quest: z.quest(n2.quest) }) : w(`ui.unlock.level`, { name: t2, level: bc(n2.level) });
}, td = () => !!P.xinfo.home, nd = /* @__PURE__ */ new Set([`map`, `settings`, `bosses`, `inspect`, `rank`]), rd = (e2) => td() && !nd.has(e2);
function id(e2) {
  if (rd(e2) || e2 === `soDuyen` && qa(A)) return false;
  if (e2 === `gamotaLink`) return P.on && !!P.account && !P.linkGift && !As();
  let t2 = Xu[e2];
  return !t2 || e2 === `guild` && F.guild ? true : B(A) >= t2.level || !!t2.quest && !!A.quests?.done.includes(t2.quest);
}
function ad(e2) {
  if (rd(e2)) return w(`ui.cross.closed`, { srv: P.xinfo.home });
  let t2 = Xu[e2];
  if (!t2 || id(e2)) return ``;
  let n2 = w(`ui.win.${e2}`);
  return t2.quest ? w(`ui.unlock.quest`, { name: n2, quest: z.quest(t2.quest) }) : w(`ui.unlock.level`, { name: n2, level: bc(t2.level) });
}
function od(e2, t2) {
  let n2 = t2 === false || L.windows[e2] ? `` : ad(e2);
  n2 ? h(n2, `info`) : I(e2, t2);
}
var W = k(() => ({ view: null, pending: ``, pendingAt: 0, pendingOp: null, heardResult: ``, page: `play`, goals: {}, gridDone: {}, revision: 0, resultEvent: ``, resultAction: ``, focus: ``, mini: `fish`, intro: false, choices: {} })), sd = (e2) => `festival:set:${e2}`, cd = (e2) => `festival:${e2}`;
function ld(e2 = ``) {
  od(`events`, true), L.windows.events && (W.focus = e2 || `hub`);
}
function ud(e2, t2 = N()) {
  let n2 = W.view, r2 = O();
  if (!n2?.config.enabled || !r2 || _(r2) < n2.config.minLevel || e2.haltAll || t2 < e2.from || t2 > e2.claimUntil) return [];
  let i2 = n2.account.rounds[e2.key], a2 = e2.event.kind === `community`, o2 = a2 ? e2.community : i2?.earned ?? 0;
  return a2 && (i2?.earned ?? 0) < 100 ? [] : e2.event.milestones.flatMap((t3, n3) => !i2?.got.includes(n3) && o2 >= (a2 ? e2.event.communityTargets[n3] ?? t3.need : t3.need) ? [n3] : []);
}
function dd(e2) {
  if (Ju(W, e2), !(W.view && e2.now < W.view.now)) {
    if (`mini` in e2) {
      if (!W.view) {
        md();
        return;
      }
      Object.assign(W.view, { now: e2.now, session: e2.session, request: e2.request, error: e2.error, result: e2.result });
    } else W.view = Yu(W.view, e2);
    W.revision++;
  }
}
var fd = () => !!W.pending && Date.now() - W.pendingAt < 12e3;
function pd(e2, t2 = false) {
  if (!Z.room) return false;
  let n2 = t2 ? { ...e2, request: ie() } : Ku(W, e2, Date.now(), ie);
  return n2 ? ($(`festival`, n2), true) : false;
}
function md() {
  if (!Z.room) return false;
  let e2 = qu(W, Date.now());
  return e2 && $(`festival`, e2), pd({ event: `festival`, round: `festival`, action: `view` }, true);
}
var hd = k(() => ({ allies: null, partner: null, wedding: null, view: `` })), gd = (e2) => {
  hd.allies = e2;
}, _d = (e2) => {
  hd.partner = e2;
}, vd = (e2) => {
  hd.wedding = e2;
}, yd = null;
j(() => {
  yd = null;
});
var bd = (e2) => {
  yd = e2;
}, xd = () => {
  let e2 = yd;
  return yd = null, e2;
}, Sd = null;
j(() => {
  Sd = null;
});
var Cd = (e2, t2) => {
  Sd = { group: e2, gem: t2 };
}, wd = () => {
  let e2 = Sd;
  return Sd = null, e2;
}, Td = () => [[`up`, w(`ui.smith.tab.upgrade`), { icon: `upgrade` }], [`socket`, w(`ui.smith.tab.socket`), { icon: `gems` }], [`salvage`, w(`ui.smith.tab.salvage`), { icon: `recycle` }], [`hoaTinh`, w(`ui.smith.tab.hoaTinh`), { icon: `flame` }]], Ed = () => [[`enhance`, w(`ui.smith.tab.enhance`), { icon: `crystal-growth` }], [`refine`, w(`ui.smith.tab.refine`), { icon: `stars-stack` }], [`ascend`, w(`ui.smith.tab.ascend`), { icon: `tang-pham-thach` }], [`reforge`, w(`ui.smith.tab.reforge`), { icon: `cycle` }]], Dd = () => [[`set`, w(`ui.smith.socket`), { icon: `gems` }], [`socket`, w(`ui.smith.openSocketBtn`), { icon: `spade` }], [`fuse`, w(`ui.smith.tab.fuse`), { icon: `lo-dan` }]], Od = (e2, t2, n2) => e2 === `up` ? t2 : e2 === `socket` ? n2 : e2, kd = (e2) => g[e2.id]?.tier ?? 1, Ad = () => [...nt.map((e2) => A.equipment?.[e2]), A.equipment?.jade].filter((e2) => !!e2), jd = () => (A.inventory ?? []).filter((e2) => g[e2.id]?.kind === `gear` && !!g[e2.id]?.slot).sort((e2, t2) => kd(t2) - kd(e2) || (t2.q ?? 0) - (e2.q ?? 0));
function Md(e2, t2) {
  let n2 = g[t2.id];
  switch (e2) {
    case `enhance`:
      return (t2.plus ?? 0) >= 15 ? w(`ui.smith.maxPlus`) : ``;
    case `refine`:
      return Vr(t2) ? `` : Jt(t2.id) ? w(`ui.smith.jadeNoRefine`) : w(`ui.smith.refineMax`, { n: 20 });
    case `ascend`:
      return Rr(t2) ? `` : Jt(t2.id) ? Bd() : n2?.unique ? w(`ui.smith.ascendUnique`) : n2?.fixedRarity === void 0 ? (t2.q ?? 0) < 5 ? w(`ui.smith.ascendStoneTierShort`, { tier: 10 }) : w(`ui.smith.ascendMaxShort`) : w(`ui.smith.ascendFixed`);
    case `reforge`:
      return Er(t2) ? `` : Jt(t2.id) ? w(`ui.smith.jadeNoRefine`) : n2?.unique ? w(`ui.smith.reforgeUnique`) : w(`ui.smith.reforgeNone`);
    case `socket`:
      return Xr(t2) ? `` : Jt(t2.id) ? w(`ui.smith.jadeNoRefine`) : w(`ui.smith.allSocketsShort`);
    default:
      return ``;
  }
}
function Nd(e2, t2) {
  let n2 = (e3, t3, n3, r2) => ({ group: e3, sub: t3, label: w(`ui.smith.nextJob`, { job: n3 }), icon: r2 });
  if (!(t2 && Jt(t2.id))) {
    if (e2 === `enhance`) return n2(`up`, `refine`, w(`ui.smith.tab.refine`), `sparkles`);
    if (e2 === `refine`) return n2(`up`, `ascend`, w(`ui.smith.tab.ascend`), `upgrade`);
    if (e2 === `ascend` && t2 && Er(t2)) return n2(`up`, `reforge`, w(`ui.smith.tab.reforge`), `cycle`);
    if (e2 === `socket`) return n2(`socket`, `set`, w(`ui.smith.socket`), `gems`);
    if (e2 === `set`) return t2 && Xr(t2) ? n2(`socket`, `socket`, w(`ui.smith.openSocketBtn`), `anvil-impact`) : void 0;
  }
}
function Pd(e2, t2) {
  let n2 = !!t2 && Vr(t2) && $n(t2).mat === `thanHoaTinh`;
  return e2 === `enhance` ? [[`upgrade`, w(`ui.smith.enhancePerLevel`, { pct: Math.round((Pt(1) - 1) * 100) })], [g.hoPhuThach?.icon ?? `anvil-impact`, w(`ui.smith.enhanceDrop`, { n: 7, item: { $: `item`, id: `hoPhuThach` } })], [`recycle`, w(`ui.smith.inheritRule`, { pct: Math.round(ar * 100) })]] : e2 === `refine` ? [[`sparkles`, n2 ? w(`ui.smith.refineHiPerStar`, { pct: Math.round(Di * 100), from: 10 }) : w(`ui.smith.refinePerStar`, { pct: Math.round(pr * 100) })], [`anvil-impact`, w(`ui.smith.refineFail`)], [g.honNguyenThach?.icon ?? `gems`, w(`ui.smith.refineSource`, { item: z.item(zi) })]] : e2 === `ascend` ? [[`anvil-impact`, w(`ui.smith.openSocketFail`)], [g.thangPhamThach?.icon ?? `upgrade`, w(`ui.smith.ascendStoneRule`, { item: { $: `item`, id: Wi }, tier: 10, a: Math.round(Ui.from[0] * 100), b: Math.round(Ui.from[1] * 100), c: Math.round(Ui.to[0] * 100), d: Math.round(Ui.to[1] * 100) })], [`recycle`, w(`ui.smith.ascendKeepNote`)]] : [[`cycle`, w(`ui.smith.reforgeHint`)], [g.thienDaoTinh?.icon ?? `gems`, w(`ui.smith.rfRule`, { a: { $: `item`, id: qr }, b: { $: `item`, id: Pr }, c: { $: `item`, id: `taiTaoTinh` }, lo: Math.round(gr.basic[1] * 100), floor: Math.round(gr.hq[0] * 100), hi: Math.round(gr.hq[1] * 100), jade: Math.round(tr * 100) })], [`gems`, w(`ui.smith.reforgeCostNote`)]];
}
var Fd = (e2) => {
  let t2 = g[e2.id];
  return `${t2.unique ? w(`ui.smith.unique`) : w(`ui.smith.rarityOf`, { name: z.rarity(e2.q ?? 0) })} · ${w(`ui.smith.tier`, { n: t2.tier ?? 1 })}${e2.rf ? ` · ${w(`ui.smith.reforgedTimes`, { n: e2.rf })}` : ``}`;
}, Id = (e2) => `${z.item(e2.id)}${e2.plus ? ` +${e2.plus}` : ``}${e2.star ? ` ★${e2.star}` : ``}`, Ld = (e2, t2) => e2 === `enhance` ? (t2.plus ?? 0) < 15 : e2 === `refine` ? Vr(t2) : e2 === `ascend` ? Rr(t2) : e2 === `socket` ? Xr(t2) : Er(t2);
function Rd(e2, t2, n2, r2 = false) {
  if (!Ld(e2, t2)) return null;
  let i2 = A.inventory ?? [], a2 = Ze(t2.q ?? 0), o2 = t2.plus ?? 0, s2 = g[t2.id], c2 = x(i2, `taiTaoTinh`), l2 = x(i2, `cuongHoaThach`), u2 = x(i2, `hoPhuThach`), d2 = (e3) => ({ ...t2, uid: `${t2.uid}-next`, ...e3 });
  if (e2 === `enhance`) {
    let e3 = $r(o2, s2.tier ?? 1);
    return { mats: [[`cuongHoaThach`, l2, e3.stones], ...o2 >= 7 && n2 ? [[`hoPhuThach`, u2, 1]] : []], lt: e3.linhThach, rate: et[o2] ?? 0, to: d2({ plus: o2 + 1 }), a: `+${o2}`, b: `+${o2 + 1}`, cb: a2.color };
  }
  if (e2 === `refine`) {
    let e3 = $n(t2), n3 = t2.star ?? 0;
    return { mats: [[e3.mat, x(i2, e3.mat), e3.stones]], lt: e3.linhThach, rate: Ar(t2), to: d2({ star: n3 + 1 }), a: `★${n3}`, b: `★${n3 + 1}`, cb: a2.color };
  }
  if (e2 === `ascend`) {
    let e3 = Ei(t2), n3 = t2.q ?? 0, r3 = Math.min(5, n3 + 1);
    return { mats: n3 >= 3 ? [[Wi, x(i2, Wi), e3.thangPham]] : [[`taiTaoTinh`, c2, e3.essence], [`cuongHoaThach`, l2, e3.stones]], lt: e3.linhThach, rate: dr(t2), to: d2({ q: r3 }), a: z.rarity(n3), b: z.rarity(r3), cb: Ze(r3).color };
  }
  if (e2 === `socket`) {
    let e3 = ei(t2), n3 = t2.sock ?? [], r3 = Si(t2);
    return { mats: [[`taiTaoTinh`, c2, e3.essence]], lt: e3.linhThach, rate: oi(t2), to: d2({ sock: [...n3, ``] }), a: `${n3.length}/${r3}`, b: `${n3.length + 1}/${r3}`, cb: a2.color };
  }
  if (fi(t2)) {
    let e3 = Sr(t2);
    return { mats: [[Pr, x(i2, Pr), e3.thienDao]], lt: e3.linhThach, rate: 1, to: t2, a: ``, b: ``, cb: a2.color };
  }
  let f2 = rr(t2, r2);
  return { mats: [[`taiTaoTinh`, c2, f2.essence], ...f2.canKhon ? [[qr, x(i2, qr), f2.canKhon]] : []], lt: f2.linhThach, rate: 1, to: t2, a: ``, b: ``, cb: a2.color };
}
function zd(e2) {
  let t2 = Bl(`enhance`);
  if (t2) return t2;
  if (!e2) return ``;
  for (let [t3, n2, r2] of e2.mats) if (n2 < r2) return w(`ui.smith.craft.why.mats`, { item: { $: `item`, id: t3 }, qty: r2 - n2 });
  return (A.linhThach ?? 0) < e2.lt ? w(`ui.smith.craft.why.money`) : ``;
}
var Bd = () => {
  let [e2, t2] = Object.entries(be);
  return w(`ui.smith.ascendJade`, { a: e2?.[0] ?? ``, qa: z.rarity(e2?.[1] ?? 0), b: t2?.[0] ?? ``, qb: z.rarity(t2?.[1] ?? 0) });
};
function Vd(e2, t2) {
  let n2 = g[t2.id];
  return e2 === `enhance` ? w(`ui.smith.maxPlus`) : Jt(t2.id) && e2 !== `ascend` && e2 !== `reforge` ? w(`ui.smith.jadeNoRefine`) : e2 === `refine` ? w(`ui.smith.refineMax`, { n: 20 }) : e2 === `ascend` ? Jt(t2.id) ? Bd() : n2.unique ? w(`ui.smith.ascendUnique`) : n2.fixedRarity === void 0 ? (t2.q ?? 0) < 5 ? w(`ui.smith.ascendStoneTier`, { item: { $: `item`, id: Wi }, tier: 10 }) : w(`ui.smith.ascendMax`, { name: z.rarity(t2.q ?? 0), max: z.rarity(5) }) : w(`ui.smith.ascendFixed`) : e2 === `socket` ? w(`ui.smith.allSockets`, { n: Si(t2) }) : n2.unique ? w(`ui.smith.reforgeUnique`) : w(`ui.smith.reforgeNone`);
}
var Hd = { enhance: [`anvil-impact`, `ui.smith.enhance`], refine: [`sparkles`, `ui.smith.refine`], ascend: [`upgrade`, `ui.smith.ascend`], socket: [`anvil-impact`, `ui.smith.openSocketBtn`], reforge: [`cycle`, `ui.smith.reforge`] }, Ud = { enhance: `enhance`, refine: `refine`, ascend: `ascend`, socket: `socketOpen` }, Wd = (e2, t2) => ({ uid: t2.uid, mode: e2, plus: t2.plus ?? 0, q: t2.q ?? 0, socks: t2.sock?.length ?? 0, star: t2.star ?? 0, money: A.linhThach ?? 0, wards: D(`hoPhuThach`) });
function Gd(e2) {
  if ((A.linhThach ?? 0) >= e2.money) return null;
  let t2 = [...Object.values(A.equipment ?? {}), ...A.inventory ?? []].find((t3) => t3?.uid === e2.uid);
  if (!t2) return;
  let n2 = t2.plus ?? 0, r2 = t2.q ?? 0, i2 = D(`hoPhuThach`), a2 = e2.mode === `enhance` ? n2 > e2.plus : e2.mode === `ascend` ? r2 > e2.q : e2.mode === `refine` ? (t2.star ?? 0) > e2.star : (t2.sock?.length ?? 0) > e2.socks;
  return { ok: a2, sub: e2.mode === `enhance` ? a2 ? `+${n2}` : n2 < e2.plus ? w(`ui.smith.stamp.down`, { n: n2 }) : i2 < e2.wards ? w(`ui.smith.stamp.saved`) : `` : e2.mode === `ascend` && a2 ? z.rarity(r2) : e2.mode === `refine` && a2 ? `★${t2.star}` : ``, ...a2 && e2.mode === `ascend` ? { wave: Ze(r2).color } : {} };
}
var Kd = (e2) => A.rfPend && A.rfPend.uid === e2.uid && e2.aff?.[A.rfPend.line] ? A.rfPend : null, qd = (e2) => A.rfPend && A.rfPend.uid !== e2.uid ? [...Object.values(A.equipment ?? {}), ...A.inventory ?? []].find((e3) => e3?.uid === A.rfPend.uid) ?? void 0 : void 0;
function Jd(e2) {
  let t2 = O(), n2 = Kd(e2), r2 = Jt(e2.id) ? `jade` : g[e2.id]?.slot;
  if (!t2 || !n2 || !r2 || !e2.aff) return 0;
  let i2 = e2.aff.map((e3, t3) => t3 === n2.line ? n2.aff : e3), a2 = (e3) => $i({ ...t2, equipment: { ...t2.equipment, [r2]: e3 } });
  return Math.round(a2({ ...e2, aff: i2 }) - a2(e2));
}
var Yd = (e2, t2) => {
  let n2 = hi(e2), r2 = hi(t2);
  return Object.keys(g[e2.id]?.base ?? {}).map((e3) => ({ k: e3, a: n2[e3] ?? 0, b: r2[e3] ?? 0 })).filter((e3) => e3.a !== e3.b);
};
function Xd() {
  let e2 = /* @__PURE__ */ new Map();
  for (let t2 of A.inventory ?? []) g[t2.id]?.gem && e2.set(t2.id, (e2.get(t2.id) ?? 0) + t2.qty);
  return [...e2].sort(([e3], [t2]) => e3.localeCompare(t2));
}
function Zd(e2) {
  let t2 = B(A), n2 = A.linhThach ?? 0, r2 = Xd().filter(([e3]) => Jn(e3)), i2 = r2.find(([t3]) => t3 === e2) ?? r2.find(([e3, n3]) => n3 >= bi(e3, t2).need) ?? r2[0], a2 = i2 ? bi(i2[0], t2) : null, o2 = D(Br), s2 = i2 && a2 ? Math.min(Math.floor(i2[1] / a2.need), a2.linhThach ? Math.floor(n2 / a2.linhThach) : 1 / 0, a2.cat ? Math.floor(o2 / a2.cat) : 1 / 0) : 0, c2 = Bl(`enhance`);
  return { fusable: r2, fz: i2, fc: a2, hm: o2, max: s2, why: c2 || (!i2 || !a2 ? w(`ui.smith.fusePick`) : i2[1] < a2.need ? w(`ui.smith.craft.why.mats`, { item: { $: `item`, id: i2[0] }, qty: a2.need - i2[1] }) : o2 < a2.cat ? w(`ui.smith.craft.why.mats`, { item: { $: `item`, id: Br }, qty: a2.cat - o2 }) : n2 < a2.linhThach ? w(`ui.smith.craft.why.money`) : ``), lvl: t2, lock: c2 };
}
var Qd = (e2) => e2.locked ? w(`ui.smith.salvage.locked`) : Jt(e2.id) ? w(`ui.smith.salvage.jade`) : Kn(e2) ? `` : w(`ui.smith.salvage.shop`), $d = (e2) => {
  let t2 = e2.reduce((e3, t3) => {
    let n3 = hr(t3);
    return { essence: e3.essence + n3.essence, stones: e3.stones + n3.stones, hn: e3.hn + n3.honNguyen, tinh: e3.tinh + n3.tinh, gems: [...e3.gems, ...Wr(t3)] };
  }, { essence: 0, stones: 0, hn: 0, tinh: 0, gems: [] }), n2 = O();
  return n2 ? { ...t2, essence: wr(t2.essence, _r(n2, N()).n, br(_(n2))) } : t2;
}, ef = (e2) => {
  let t2 = O();
  if (!t2) return ``;
  let n2 = _r(t2, N()).n, r2 = br(_(t2));
  return n2 + e2.reduce((e3, t3) => e3 + hr(t3).essence, 0) > r2 ? w(`ui.smith.salvage.dayCap`, { got: Math.min(n2, r2), cap: r2 }) : ``;
}, tf = (e2) => ({ items: [{ id: `taiTaoTinh`, qty: e2.essence }, ...e2.stones ? [{ id: `cuongHoaThach`, qty: e2.stones }] : [], ...e2.hn ? [{ id: zi, qty: e2.hn }] : [], ...e2.tinh ? [{ id: Tt, qty: e2.tinh }] : [], ...[...new Set(e2.gems)].map((t2) => ({ id: t2, qty: e2.gems.filter((e3) => e3 === t2).length }))] }), nf = (e2) => {
  let t2 = O();
  return sr(e2, t2 ? _(t2) : 0, (e3) => t2 ? Tn(t2, Ir(e3), N()) : 0);
};
function rf(e2) {
  let t2 = O();
  if (!t2) return [];
  let n2 = $i(t2);
  return e2.filter((e3) => {
    let r2 = g[e3.id];
    return Qd(e3) || !r2?.slot || (e3.plus ?? 0) > 0 ? false : r2.sect && r2.sect !== A.sect ? true : !!t2.equipment?.[r2.slot] && $i({ ...t2, equipment: { ...t2.equipment, [r2.slot]: e3 } }) < n2;
  });
}
function af(e2, t2) {
  return t2.flatMap((t3) => Mi(t3, e2) ? Mi(e2, t3) ? [] : [{ o: t3, from: e2, to: t3, give: true }] : [{ o: t3, from: t3, to: e2, give: false }]).map((e3) => ({ ...e3, plus: Jr(e3.from.plus ?? 0, kd(e3.from), kd(e3.to)), bind: e3.to.bound ? `` : w(`ui.smith.inheritBinds`, { item: z.item(e3.to.id) }) }));
}
var of = (e2) => `${w(`ui.smith.tier`, { n: kd(e2.o) })} · ${e2.give ? w(`ui.smith.inheritTo`, { plus: e2.plus, item: z.item(e2.from.id) }) : w(`ui.smith.inheritFrom`, { plus: e2.from.plus ?? 0, item: z.item(e2.to.id) })}`, sf = `locked-chest`, cf = (e2) => {
  V.welfareTab = `level`, V.welfareGift = e2 ?? -1, I(`welfare`, true);
}, lf = 2, uf = (e2) => e2.slice(0, lf).join(` · `) + (e2.length > lf ? ` +${e2.length - lf}` : ``), df = (e2, t2) => [...e2].sort((e3, n2) => Math.abs((At[e3]?.level ?? 0) - t2) - Math.abs((At[n2]?.level ?? 0) - t2)), ff = (e2) => e2.toLowerCase().match(/[\p{L}\p{N}+]+/gu) ?? [];
function pf(e2, t2) {
  let n2 = new Set(ff(t2)), r2 = ff(e2);
  return r2.length > 0 && r2.filter((e3) => n2.has(e3)).length / r2.length >= 0.6;
}
function mf(e2) {
  let t2 = g[e2];
  if (!t2 || t2.kind === `gear`) return null;
  let n2 = O(), r2 = n2 ? _(n2) : 0, i2 = Va(e2), a2 = Ma(e2), o2 = n2?.quests?.done ?? [], s2 = i2.quests.filter((e3) => !o2.includes(e3)), c2 = a2.quests.filter((e3) => !o2.includes(e3)), l2 = [], u2;
  (!Wa(e2) || t2.kind === `quest`) && (i2.system && (l2.push(w(`ui.itemInfo.use.${i2.system.key}`)), u2 = i2.system.go), i2.brew.length && l2.push(w(`ui.itemInfo.use.brew`, { names: uf(i2.brew.map((e3) => z.item(e3))) })), i2.craft && l2.push(w(`ui.itemInfo.use.craft`)), s2.length && l2.push(w(`ui.itemInfo.use.quest`, { names: uf(s2.map((e3) => z.quest(e3))) })), !u2 && (i2.brew.length || i2.craft) && (u2 = { npc: i2.brew.length ? `alchemist` : `smith` }));
  let d2 = t2.desc ? z.itemDesc(e2) : ``, f2 = d2 ? l2.filter((e3) => !pf(e3, d2)) : l2, p2 = [], m2 = (e3, t3) => p2.push({ icon: e3, text: t3 });
  a2.npcs.length && m2(`shop`, w(`ui.itemInfo.src.npc`, { names: uf(a2.npcs.map((e3) => z.npc(e3))) }));
  let ee2 = e2.startsWith(`tinhPhach_`) ? e2.slice(10) : void 0, te2 = !!n2 && !!ee2 && ue(n2.root) === ee2, ne2 = ee2 ? a2.acts.filter((t3) => t3 !== `gboss` || te2 && (oa(r2, ee2)[e2] ?? 0) > 0) : a2.acts, h2 = te2 ? yt.findIndex((e3, t3) => e3.phach && !((n2.welfare?.level ?? 0) & 1 << t3)) : -1, re2 = h2 >= 0 ? yt[h2] : void 0, ie2 = re2 && r2 >= re2.level ? re2.phach : void 0, ae2 = re2 && { icon: `locked-chest`, text: `${w(`ui.win.welfare`)} › ${w(`ui.welfare.tab.level`)} ${z.level(re2.level)}` };
  a2.shop && m2(`treasure-pavilion`, ee2 && Me.some((t3) => t3.pay.includes(`khoa`) && t3.give.items?.some((t4) => t4.id === e2)) ? w(`ui.lc.srcShopKhoa`) : w(`ui.itemInfo.src.shop`)), ae2 && !ie2 && p2.push(ae2), a2.bosses.length && m2(`crowned-skull`, w(`ui.itemInfo.src.boss`, { names: uf(df(a2.bosses, r2).map((e3) => z.monster(e3))) })), a2.elites.length && m2(`daemon-skull`, w(`ui.itemInfo.src.elite`, { names: uf(df(a2.elites, r2).map((e3) => z.monster(e3))) }));
  let oe2 = a2.mobs.filter(Ky);
  oe2.length && m2(`crossed-swords`, w(`ui.itemInfo.src.mob`, { names: uf(df(oe2, r2).map((e3) => z.monster(e3))) })), a2.brewed && m2(`cauldron`, w(`ui.itemInfo.src.brew`)), a2.thiDau && m2(`sword-clash`, w(`ui.itemInfo.src.thiDau`)), a2.fieldLeader && m2(`crowned-skull`, w(`ui.itemInfo.src.fieldLeader`)), a2.tongVan && m2(`an-tong-van`, w(`ui.itemInfo.src.tongVan`)), a2.war && m2(`an-chinh-ta`, w(`ui.itemInfo.src.war`)), a2.tinhVuc && m2(`tinh-vuc`, w(`ui.itemInfo.src.tinhVuc`)), a2.mentor && m2(`three-friends`, w(`ui.itemInfo.src.mentor`)), a2.guild && m2(`pagoda`, w(`ui.itemInfo.src.guild`, { n: a2.guild })), a2.topup && m2(`cut-diamond`, w(`ui.itemInfo.src.topup`, { n: a2.topup })), a2.firstGift && m2(`hop-tien-binh`, w(`ui.win.soDuyen`)), a2.vanThu && m2(`noan-than-thu`, `${w(`ui.win.kyDuyen`)} › ${w(`ui.kd.tab.thu`)}`), a2.firsts && m2(`trophy`, w(`ui.win.race`)), a2.fund && m2(`cut-diamond`, `${w(`ui.win.topup`)} › ${w(`ui.topup.tab.fund`)}`), a2.fuse && m2(`treasure-map`, w(`ui.itemInfo.src.fuse`, { n: a2.fuse, item: z.item(`tangBaoDo`) })), a2.garden && m2(`gia-vien`, w(`ui.itemInfo.src.garden`)), a2.salvage && m2(`anvil-impact`, w(`ui.itemInfo.src.salvage`)), a2.stoneSalvage && m2(`anvil-impact`, w(`ui.itemInfo.src.stoneSalvage`, { tier: 10 })), a2.hoaTinh && m2(`flame`, w(`ui.itemInfo.src.hoaTinh`)), a2.payMilestone && m2(`tien-ngoc`, w(`ui.itemInfo.src.payMilestone`)), a2.release && m2(`paw-heart`, w(`ui.itemInfo.src.release`)), a2.petGod && m2(`book-aura`, w(`ui.itemInfo.src.petGod`, { n: 100, item: z.item(Zt) })), ne2.length && m2(`flag-objective`, w(`ui.itemInfo.src.acts`, { names: uf(ne2.map((e3) => w(`ui.itemInfo.act.${e3}`))) })), a2.activity && m2(`open-treasure-chest`, w(`ui.itemInfo.src.activity`)), a2.auction && _n(ve(Date.now())).some((t3) => t3.id === e2) && m2(`two-coins`, w(`ui.itemInfo.src.auction`)), a2.vip.length && m2(`vip-crown`, w(`ui.itemInfo.src.vip`, { n: a2.vip[0] })), a2.events.length && m2(`calendar`, w(`ui.itemInfo.src.event`, { names: uf(a2.events.map((e3) => z.event(e3))) })), a2.exchanges.length && m2(`swap-bag`, w(`ui.itemInfo.src.exchange`)), c2.length && m2(`scroll-quill`, c2.length <= 2 ? w(`ui.itemInfo.src.quest`, { names: uf(c2.map((e3) => z.quest(e3))) }) : w(`ui.itemInfo.src.questMany`));
  let se2 = [...df(a2.elites, r2), ...df(a2.mobs, r2)].find(Ky);
  if (!f2.length && !p2.length && !u2) return null;
  ae2 && ie2 && p2.unshift(ae2);
  let ce2 = p2.slice(0, 4);
  return { uses: f2, src: ce2, sources: ce2.map((e3) => e3.text), useGo: u2, hunt: se2, ...ie2 ? { free: ie2 } : {}, ...re2 ? { gift: h2 } : {} };
}
var hf = (e2) => Cr.find((t2) => t2.role === e2)?.id;
function gf(e2) {
  if (`win` in e2) {
    if (e2.event || e2.win === `events`) {
      ld(e2.event);
      return;
    }
    e2.nur && (e2.win === `companion` ? hd.view = `nurture` : e2.win === `sword` ? L.swordTab = `nur` : e2.win === `menhLuan` && (L.mlTab = `nur`)), e2.kdTab && (V.kdTab = e2.kdTab), e2.tvTab && (L.tinhVucTab = e2.tvTab), e2.win === `tamPhap` ? Qs() : e2.win === `giaVien` ? vl() : I(e2.win, true);
  } else if (`tu` in e2) e2.qt && (Wu.qt = true), R(e2.tu);
  else {
    e2.view && Cd(`socket`, e2.view);
    let t2 = hf(e2.npc);
    t2 && bb(t2);
  }
}
function _f(e2, t2) {
  let n2 = { arena: () => I(`arena`, true), thiDau: () => I(`thiDau`, true), race: () => {
    L.raceTab = `counter`, I(`race`, true);
  }, tongVan: () => {
    L.tongVanView = `shop`, Zs(`tongVan`);
  }, fieldLeader: () => {
    L.bossesTab = `shop`, I(`bosses`, true);
  }, giaVien: () => vl() };
  if (n2[e2]) return n2[e2];
  if (ki.includes(e2)) return () => {
    V.kdTab = `hon`, I(`kyDuyen`, true);
  };
  let r2 = xi[e2]?.npc;
  return r2 ? () => {
    bb(r2), t2?.();
  } : void 0;
}
function vf(e2) {
  let t2 = mf(e2), n2 = [];
  if (t2?.useGo) {
    let e3 = t2.useGo;
    n2.push({ label: w(`ui.itemInfo.goUse`), icon: `compass`, run: () => gf(e3) });
  } else {
    let t3 = Va(e2).exchange, r2 = t3 ? _f(t3) : void 0;
    r2 && n2.push({ label: w(`ui.itemInfo.goUse`), icon: `compass`, run: r2 });
  }
  if (t2?.hunt) {
    let e3 = t2.hunt;
    n2.push({ label: w(`ui.itemInfo.goHunt`), icon: `crossed-swords`, run: () => Gy(e3) });
  }
  return n2;
}
function yf() {
  let e2 = [...A.bank?.items ?? []];
  return kr(e2), e2;
}
var bf = (e2) => e2 < 200 ? (8 - e2 % 8) % 8 || 8 : 0, xf = (e2, t2) => t2 !== `put` || g[e2.id]?.kind !== `quest` && !ai(e2.id), Sf = (e2, t2, n2) => $(e2 === `put` ? `bankPut` : `bankTake`, { uid: t2, qty: n2 });
function Cf(e2, t2, n2) {
  let r2 = n2 - t2.length;
  return e2.filter((e3) => g[e3.id]?.kind === `material` ? t2.some((t3) => t3.id === e3.id && !!t3.bound == !!e3.bound) ? true : r2-- > 0 : false);
}
var wf = k(() => ({ uid: ``, tab: `od` })), Tf = (e2, t2 = `od`) => {
  wf.uid = e2, wf.tab = t2, I(`jade`, true);
}, Ef = `ngocTuy`, Df = (e2) => g[e2?.id ?? ``]?.icon ?? `mac-ngoc-g1`, Of = { ho: kc.jade500, sat: kc.rose600, linh: kc.purple600 }, kf = (e2) => w(`ui.jade.dir.${e2}`);
function Af(e2, t2) {
  let n2 = [e2.equipment?.jade, ...e2.inventory ?? []].filter((e3) => !!e3 && Jt(e3.id));
  return n2.find((e3) => e3.uid === t2) ?? n2[0];
}
function jf(e2) {
  let t2 = {}, n2;
  for (let r2 of e2 ?? []) t2[r2] = (t2[r2] ?? 0) + 1, (!n2 || t2[r2] >= t2[n2]) && (n2 = r2);
  return n2;
}
function Mf(e2, t2 = false) {
  let n2 = (e2.effect?.durationMs ?? 0) / 1e3, r2 = t2 ? T(n2) : Math.round(n2), i2 = e2.effect, a2 = i2 ? z.effect(i2.id) : ``, o2 = i2?.id === `shield` ? w(`ui.jade.fx.shield`, { pct: Math.round((i2.shieldPct ?? 0) * 100), sec: r2 }) : e2.bonus ? w(`ui.jade.fx.strike`, { pct: Math.round(e2.bonus * 100) }) : e2.heal ? w(`ui.jade.fx.heal`, { pct: Math.round(e2.heal * 100) }) : i2?.id === `bless` ? w(`ui.jade.fx.bless`, { sec: r2 }) : i2?.to === `target` ? w(e2.on === `hurt` ? `ui.jade.fx.attacker` : `ui.jade.fx.target`, { eff: a2, sec: r2 }) : w(`ui.jade.fx.self`, { eff: a2, sec: r2 });
  return w(`ui.jade.proc`, { on: w(`ui.jade.on.${e2.on}`, { chance: Math.round(e2.chance * 100) }), what: o2, cd: Math.round(e2.icd / 1e3) });
}
var Nf = (e2, t2) => Fe[e2][t2], Pf = (e2, t2) => w(`ui.jade.node.${Nf(e2, t2).id}`);
function Ff(e2) {
  let t2 = je(e2);
  return t2 ? t2.kind === `thuan` ? { name: w(`ui.jade.res.thuan`, { dir: kf(t2.dir) }), sub: w(`ui.jade.res.thuanSub`, { dir: kf(t2.dir) }) } : { name: w(`ui.jade.res.tamTai`), sub: w(`ui.jade.res.tamTaiSub`) } : null;
}
function If(e2, t2 = 0) {
  let n2 = Object.keys(g[e2.id]?.base ?? {}), r2 = { ...e2, aff: [], sock: [], tam: [] }, i2 = hi(r2), a2 = hi({ ...r2, od: (e2.od ?? 0) + t2 });
  return n2.map((e3) => [e3, i2[e3] ?? 0, a2[e3] ?? 0]);
}
var Lf = () => `jade`, Rf = (e2) => va(A, Lf(), e2), zf = (e2) => Rf(e2) < (sa(Lf())?.cap ?? 0), Bf = (e2, t2) => vi(e2, Rf(t2), t2);
function Vf(e2, t2, n2, r2, i2) {
  let a2 = ni(e2, t2, n2, r2, i2), o2 = wi(e2);
  return a2 === `tuy` ? w(`ui.smith.craft.why.mats`, { item: z.item(Ef), qty: o2.tuy - t2 }) : a2 === `money` ? w(`ui.smith.craft.why.money`) : a2 === `level` ? w(`ui.jade.od.level`, { level: z.level(Ue(bt((e2.od ?? 0) + 1))) }) : a2 === `today` ? w(`ui.jade.od.why.today`) : a2 === `full` ? w(`ui.jade.od.why.full`) : a2 === `early` ? w(`ui.jade.od.early`, { n: 5 }) : a2 === `notJade` ? w(`ui.jade.none`) : null;
}
var Hf = (e2) => `mn_${e2}`, Uf = (e2) => e2 === `atk` ? w(`ui.ml.atk`) : Tc(e2), Wf = (e2, t2) => Oc(e2.k === `atk` ? `patkPct` : e2.k, qe(e2, t2)), Gf = () => [[`all`, w(`ui.kind.all`), { icon: `knapsack` }], [`gear`, w(`ui.kind.gear`), { icon: `crossed-swords` }], [`consumable`, w(`ui.kind.consumable`), { icon: `health-potion` }], [`material`, w(`ui.kind.material`), { icon: `herbs-bundle` }], [`quest`, w(`ui.win.quests`), { icon: `scroll-quill` }]], Kf = { all: `quests`, gear: `bosses`, consumable: `treasure`, material: `activity`, quest: `quests` }, qf = () => qn(A, uo(V.wallet.topupVnd).bagSlots), Jf = (e2) => (A.inventory ?? []).filter((t2) => e2 === `all` || g[t2.id]?.kind === e2), Yf = () => L.npc?.kind === `shop`, Xf = Fa, Zf = (e2) => e2.qty > 1 && (!!g[e2.id]?.use || Xf(e2.id)) && !g[e2.id]?.use?.hpPct && !g[e2.id]?.use?.mpPct && !zt[e2.id];
function Qf(e2, t2) {
  g[e2.id]?.use?.treasure && Lu(), $(`useItem`, t2 ? { uid: e2.uid, n: Math.min(t2, 999) } : { uid: e2.uid });
}
function $f(e2) {
  let t2 = A.hotbar?.findIndex((e3) => e3 === null) ?? -1;
  Tu(t2 >= 0 ? t2 : 11, `item:${e2.uid}`);
}
function ep(e2, t2) {
  let n2 = g[e2.id];
  if (Yf()) {
    L.npc && t2.sell(e2);
    return;
  }
  n2?.slot ? $(`equip`, { uid: e2.uid }) : n2?.box ? t2.box(e2) : n2?.keep ? t2.seal(e2) : (n2?.use || Xf(e2.id)) && Qf(e2);
}
var tp = null, np = (e2) => {
  tp = e2;
}, rp = () => {
  let e2 = tp;
  return tp = null, e2;
};
function ip(e2) {
  let t2 = g[e2.id], n2 = [];
  if (t2?.unique && !lr(e2)) {
    let t3 = Re(e2.tg ?? 0);
    n2.push({ label: w(`ui.item.tgUp`), icon: `crystal-growth`, disabled: D(Tt) < t3, tip: D(`thanKhiTinh`) < t3 ? w(`ui.why.need`, { item: { $: `item`, id: Tt }, n: t3, have: D(Tt) }) : void 0, confirm: w(`ui.item.tgConfirm`, { n: t3 }), run: () => $(`uniqueAscend`, { uid: e2.uid }) });
  }
  let r2 = A.sect ? Dr(e2, A.sect) : null;
  return r2 && n2.push({ label: w(`ui.item.sectWeapon`), icon: g.hoanBinhPhu?.icon ?? `scroll-unfurled`, disabled: D(Qn) < 1, tip: D(`hoanBinhPhu`) < 1 ? w(`ui.item.sectWeaponNeed`, { item: { $: `item`, id: Qn } }) : void 0, confirm: w(`ui.item.sectWeaponConfirm`, { item: { $: `item`, id: r2.id }, phu: { $: `item`, id: Qn } }), run: () => $(`weaponSect`, { uid: e2.uid }) }), n2;
}
function ap(e2, t2) {
  let n2 = g[e2.id];
  if (!n2) return [];
  let r2 = [], i2 = e2.locked ? w(`ui.item.lockedWhy`) : void 0;
  if (Yf()) return n2.kind !== `quest` && !n2.keep && r2.push({ label: w(`ui.item.sell`), icon: `two-coins`, variant: `primary`, disabled: !!e2.locked, tip: i2, run: () => ep(e2, t2) }), r2;
  L.npc?.kind === `bank` && xf(e2, `put`) && r2.push({ label: w(`ui.bank.put`), icon: `locked-chest`, variant: `primary`, run: () => t2.bank(e2) }), n2.slot && r2.push({ label: w(`ui.item.equip`), icon: `robe`, variant: `success`, run: () => $(`equip`, { uid: e2.uid }) }), Jt(e2.id) && r2.push({ label: w(`ui.item.jadeOpen`), icon: Df(e2), variant: `primary`, tip: w(`ui.item.jadeOpenTip`), run: () => Tf(e2.uid) }), n2.slot && r2.push({ label: w(`ui.item.toSmith`), icon: `anvil-impact`, tip: w(`ui.item.toSmithTip`), run: () => {
    bd(e2.uid), gf({ npc: `smith` });
  } }), n2.box && r2.push({ label: w(`ui.item.openBox`), icon: `open-treasure-chest`, variant: `success`, run: () => t2.box(e2) }), n2.keep && r2.push({ label: w(`ui.item.use`), variant: `success`, run: () => t2.seal(e2) }), n2.use ? r2.push({ label: w(`ui.item.use`), variant: `success`, run: () => Qf(e2) }, { label: w(`ui.item.toHotbar`), run: () => $f(e2) }) : Xf(e2.id) && r2.push({ label: w(`ui.item.use`), variant: `success`, run: () => $(`useItem`, { uid: e2.uid }) }), r2.push(...vf(e2.id)), r2.push(...ip(e2));
  let a2 = e2.id === `tangBaoDo` || e2.id === `tangBaoDoCC` ? Math.floor(D(`tangBaoDo`) / 5) : 0;
  a2 >= 1 && r2.push({ label: w(`ui.item.treasureFuse`, { n: 5 }), icon: `treasure-map`, run: () => $(`treasureFuse`, {}) }), a2 >= 2 && r2.push({ label: w(`ui.item.treasureFuseMany`), icon: `treasure-map`, variant: `primary`, run: () => t2.fuse(e2) });
  let o2 = F.guild;
  o2 && vn(o2.exp, `kho`) && Xn(e2) && !e2.locked && r2.push({ label: w(`ui.item.stashPut`), icon: `pagoda`, confirm: w(`ui.item.stashConfirm`, { n: e2.qty, c: on(e2, o2.me.stashed ?? 0, o2.me.donateCap).contrib }), run: () => $(`guildStashPut`, { uid: e2.uid }) }), Zf(e2) ? r2.push({ label: w(`ui.item.useMany`), run: () => t2.use(e2) }) : e2.id === `chuyenMonLenh` ? r2.push({ label: w(`ui.item.use`), variant: `success`, run: () => t2.swap(e2) }) : e2.id === `tayCanDan` ? r2.push({ label: w(`ui.item.use`), variant: `success`, run: () => t2.root(e2) }) : e2.id === `amDuongDan` && r2.push({ label: w(`ui.item.use`), variant: `success`, confirm: w(`ui.item.genderSwapConfirm`, { gender: w(A.appearance?.gender === `nu` ? `ui.create.gender.nam` : `ui.create.gender.nu`).toLowerCase(), item: { $: `item`, id: da } }), run: () => $(`useItem`, { uid: e2.uid }) }), n2.kind === `gear` && !Jt(e2.id) && r2.push({ label: e2.locked ? w(`ui.item.unlock`) : w(`ui.item.lock`), icon: e2.locked ? `padlock-open` : `padlock`, iconOnly: true, tip: e2.locked ? w(`ui.item.unlockTip`) : w(`ui.item.lockTip`), run: () => $(`lock`, { uid: e2.uid }) }), r2.push({ label: w(`ui.item.show`), icon: `chat-bubble`, iconOnly: true, tip: w(`ui.item.showTip`), run: () => Cu(e2.uid) });
  let s2 = Wr(e2).length > 0;
  return ai(e2.id) || r2.push({ label: w(`ui.item.destroy`), icon: `trash-can`, variant: `danger`, iconOnly: true, disabled: !!e2.locked || s2, tip: i2 ?? (s2 ? w(`ui.item.destroyGemmed`) : void 0), run: () => t2.destroy(e2) }), r2;
}
function op(e2, t2) {
  let n2 = O(), r2 = n2 ? oo(n2, e2, t2) : null, i2 = Ze(g[e2]?.box?.q ?? 0), a2 = n2 ? yo(n2, e2, t2) : null, o2 = n2 ? bo(n2, e2, t2) : null, s2 = null;
  if (n2 && a2 && xc(a2.at) === xc(_(n2))) {
    let e3 = -n2.tuVi;
    for (let t3 = _(n2); t3 < a2.at; t3++) e3 += qt(t3);
    s2 = Math.max(0, e3);
  }
  return { pick: r2, q: i2, qi: g[e2]?.box?.q ?? 0, next: a2, low: o2, soon: s2 };
}
var sp = class {
  #e = l(null);
  get seen() {
    return i(this.#e);
  }
  set seen(e2) {
    u(this.#e, e2, true);
  }
  key = () => `tt.bagSeen.${A.name ?? ``}`;
  save() {
    if (!this.seen) return;
    let e2 = new Set((A.inventory ?? []).map((e3) => e3.uid));
    cs(this.key(), [...this.seen].filter((t2) => e2.has(t2)));
  }
  load() {
    if (this.seen || !A.name || !A.inventory) return;
    let e2 = ds(this.key(), null);
    this.seen = new Set(Array.isArray(e2) ? e2 : A.inventory.map((e3) => e3.uid)), Array.isArray(e2) || this.save();
  }
  isNew(e2) {
    return !!this.seen && !this.seen.has(e2);
  }
  look(e2) {
    this.seen && !this.seen.has(e2) && (this.seen = new Set(this.seen).add(e2), this.save());
  }
  flush() {
    this.seen && (this.seen = /* @__PURE__ */ new Set([...this.seen, ...(A.inventory ?? []).map((e2) => e2.uid)]), this.save());
  }
}, cp = () => `tkl_seen:${A.name}`, lp = null;
function up() {
  let e2 = cp();
  return lp?.key !== e2 && (lp = { key: e2, s: new Set(ds(e2, [])) }), lp.s;
}
function dp(e2) {
  let t2 = up();
  t2.add(e2), cs(cp(), [...t2]);
}
var fp = () => A.sect, pp = (e2, t2) => Hi(e2, fp()) === t2, mp = (e2, t2) => si(e2, A.quests?.active[e2.id], t2, fp());
function hp(e2) {
  let t2 = A.quests;
  if (!t2) return { ready: [], available: [], active: [] };
  let n2 = { quests: t2, realm: A.realm ?? 0, layer: A.layer ?? 1, tuVi: 0 };
  return { ready: Zn.filter((t3) => mp(t3, e2)), available: Zn.filter((t3) => !ti(t3) && pp(t3.giver, e2) && ii(t3, n2) === `available`), active: Zn.filter((n3) => t2.active[n3.id] && !n3.autoComplete && pp(n3.turnIn, e2) && !mp(n3, e2)) };
}
function gp(e2) {
  let t2 = hp(e2);
  return t2.ready.length ? `?` : t2.available.length ? `!` : t2.active.length ? `…` : ``;
}
var _p = (e2) => e2 === `envoy` ? or(fp()) : vr[e2], vp = (e2) => e2.filter((e3) => Pi(e3, fp()).text);
function yp(e2) {
  L.dialog = { ...e2, lines: vp(e2.lines), index: 0 };
}
var bp = () => ({ label: w(`ui.story.bye`), run: () => {
} });
function xp(e2, confirmed = false) {
  let t2 = _p(e2);
  if (!t2) return;
  if (t2.downAfter && A.quests?.done.includes(t2.downAfter)) {
    yp({ npc: e2, lines: [{ who: `narrator`, text: w(`ui.story.npcDead`, { name: z.npc(e2) }) }], choices: [] });
    return;
  }
  if (!confirmed) $(`talk`, { npc: e2 });
  let n2 = hp(e2), r2 = n2.ready[0];
  if (r2) {
    let t3 = Bl(`questTurnIn`);
    return t3 ? yp({ npc: e2, lines: [...r2.complete, { who: `narrator`, text: t3 }], choices: [{ label: w(`ui.story.later`), run: () => {
    } }] }) : r2.pickOrigin && A.originPending ? Ep(e2) : yp({ npc: e2, lines: [...r2.pickOrigin && A.root?.repick !== void 0 && Qu(`linhCan`) ? [{ who: `narrator`, text: w(`ui.story.rootHint`, { el: z.element(ue(A.root)) }) }] : [], ...r2.complete], choices: [{ label: w(`ui.story.turnIn`), kind: `primary`, run: () => $(`questTurnIn`, { id: r2.id }) }] });
  }
  let i2 = jp(e2), a2 = n2.available.length === 1 ? n2.available[0] : void 0;
  if (a2) {
    let t3 = a2;
    return yp({ npc: e2, lines: t3.offer.length ? t3.offer : [{ who: `npc`, text: z.questSummary(t3.id) }], choices: [{ label: w(`ui.story.acceptNamed`, { name: z.quest(t3.id) }), kind: `primary`, run: () => $(`questAccept`, { id: t3.id }) }, ...i2, { label: w(`ui.story.later`), run: () => {
    } }] });
  }
  let o2 = Math.floor(Math.random() * t2.greeting.length);
  yp({ npc: e2, lines: n2.active[0]?.progress ?? [{ who: `npc`, text: es(`content.npc.${e2}.greeting.${o2}`, t2.greeting[o2] ?? ``) }], choices: [...n2.available.map((t3) => ({ label: w(`ui.story.questNamed`, { name: z.quest(t3.id) }), kind: `primary`, run: () => setTimeout(() => kp(e2, t3)) })), ...i2, bp()] });
}
var Sp = ``, Cp = 0, wp = (e2) => ({ who: `narrator`, text: z.originLore(e2) }), Tp = (e2, t2) => [{ label: w(`ui.story.originPick`, { origin: z.origin(t2) }), kind: `primary`, run: () => {
  Sp = e2, Cp = Date.now(), $(`originPick`, { id: t2 });
} }];
function Ep(e2) {
  let t2 = cn[0];
  yp({ npc: e2, lines: [{ who: `npc`, text: w(`ui.story.originAsk`) }, wp(t2)], choices: Tp(e2, t2), origin: t2 });
}
function Dp(e2) {
  let t2 = L.dialog;
  if (!t2?.origin) return;
  let n2 = cn[(cn.indexOf(t2.origin) + e2 + cn.length) % cn.length], r2 = t2.npc ?? `tanBa`;
  yp({ npc: r2, lines: [wp(n2)], choices: Tp(r2, n2), origin: n2 });
}
function Op() {
  let e2 = Sp;
  Sp = ``, e2 && Date.now() - Cp < 1e4 && xp(e2);
}
function kp(e2, t2) {
  yp({ npc: e2, lines: t2.offer, choices: [{ label: w(`ui.story.accept`), kind: `primary`, run: () => $(`questAccept`, { id: t2.id }) }, { label: w(`ui.story.later`), run: () => {
  } }] });
}
function Ap(e2) {
  yp({ npc: e2, lines: [{ who: `npc`, text: w(`ui.sectTrial.rule`) }], choices: [{ label: w(`ui.sectTrial.leaveConfirm`, { sect: z.sect(fp()) }), kind: `primary`, run: () => $(`eventLeave`, {}) }, { label: w(`ui.story.later`), run: () => {
  } }] });
}
function jp(e2) {
  let t2 = ri(e2), n2 = t2 ? [{ label: w(`ui.story.exchange`, { token: t2.herbs ? w(`ui.exchange.herbs`) : z.item(t2.token) }), run: () => {
    L.npc = { id: e2, kind: `exchange` };
  } }] : [];
  return [...Np(e2), ...n2];
}
var Mp = { sectSwap: (e2) => {
} };
function Np(e2) {
  let t2 = vr[e2]?.role;
  return t2 === `sectTrial` && !y[M.mapId]?.sectTrial ? [{ label: w(`ui.story.sectTrial`), kind: `primary`, run: (e3) => Mp.sectSwap(e3) }] : t2 === `shop` ? [{ label: w(`ui.story.shop`), run: () => {
    L.npc = { id: e2, kind: `shop` };
  } }] : t2 === `smith` ? [{ label: w(`ui.story.smithBuy`), run: () => {
    L.npc = { id: e2, kind: `shop` };
  } }, { label: w(`ui.story.smith`), run: () => {
    L.npc = { id: e2, kind: `smith` };
  } }] : t2 === `alchemist` ? [{ label: w(`ui.story.alchemy`), run: () => {
    L.npc = { id: e2, kind: `alchemy` };
  } }] : t2 === `teleport` ? [{ label: w(`ui.story.teleport`), run: () => {
    L.npc = { id: e2, kind: `teleport` };
  } }] : t2 === `war` ? [{ label: w(`ui.lfgGoal.war`), run: () => {
    L.npc = { id: e2, kind: `war` };
  } }] : t2 === `vault` ? [{ label: w(`ui.story.vault`), run: () => {
    L.npc = { id: e2, kind: `vault` };
  } }] : t2 === `tower` ? [{ label: w(`ui.story.tower`), run: () => {
    L.npc = { id: e2, kind: `tower` };
  } }] : t2 === `hoangLang` ? [{ label: w(`ui.story.hoangLang`), kind: `primary`, run: () => {
    L.npc = { id: e2, kind: `hoangLang` };
  } }] : t2 === `sectTrial` ? [{ label: w(`ui.story.sectTrial`), kind: `primary`, run: () => {
    L.npc = { id: e2, kind: `sectTrial` };
  } }, { label: w(`ui.sectTrial.leave`), run: () => setTimeout(() => Ap(e2)) }] : t2 === `bank` ? [{ label: w(`ui.story.bank`), run: () => {
    L.npc = { id: e2, kind: `bank` };
  } }] : t2 === `wedding` ? [{ label: w(`ui.story.wedding`), kind: `primary`, run: () => {
    L.npc = { id: e2, kind: `wedding` };
  } }, { label: w(`ui.story.weddingShop`), run: () => {
    L.npc = { id: e2, kind: `shop` };
  } }] : [];
}
var Pp = `moDau`, Fp = Zn.filter((e2) => e2.chapter === `Mở đầu`), Ip = (e2) => `${e2.who}|${e2.text || e2.bySect?.thaiHu || ``}`, Lp = new Map(Fp.flatMap((e2) => [`offer`, `complete`].filter((t2) => e2[t2].length).map((t2) => [Ip(e2[t2][0]), { step: `${e2.id}_${t2}`, ref: t2 === `offer` ? e2.giver : e2.turnIn, end: Ip(e2[t2].at(-1)) }]))), Rp = (e2) => Lp.has(Ip(e2)), zp = () => `tkl_tut:${A.name}`;
function Bp(e2) {
  let t2 = Lp.get(Ip(e2));
  if (!t2) return null;
  ds(zp(), 0) || cs(zp(), Date.now());
  let n2 = { step: t2.step, npc: Hi(t2.ref, fp()), end: t2.end, at: Date.now(), read: false };
  return qo(`tutorial_step`, { tutorial_id: Pp, tutorial_step: n2.step, action: `show`, chapter_id: 0, npc_id: n2.npc }), n2;
}
function Vp(e2, t2) {
  qo(`tutorial_step`, { tutorial_id: Pp, tutorial_step: e2.step, action: t2, chapter_id: 0, npc_id: e2.npc, read_duration_sec: Math.round((Date.now() - e2.at) / 100) / 10 });
}
function Hp(e2, t2 = A.quests) {
  if (!t2 || !A.name) return;
  let n2 = $y && Or[$y], r2 = n2 && t2.active[n2.id], i2 = !!n2 && (!r2 || _i(n2, r2));
  i2 && eb();
  let a2 = up(), o2 = new Set(t2.done), s2 = e2 && new Set(e2.done), c2 = [];
  for (let n3 of Zn) {
    (n3.autoAccept || ti(n3) && e2 && !e2.active[n3.id]) && t2.active[n3.id] && !a2.has(`o:${n3.id}`) && n3.offer.length && (c2.push(...n3.offer), dp(`o:${n3.id}`));
    let r3 = o2.has(n3.id) && !!s2 && !s2.has(n3.id);
    if (r3 && f(n3.id), r3 && n3 === Fp.at(-1)) {
      let e3 = ds(zp(), 0);
      qo(`tutorial_complete`, { tutorial_id: Pp, completion_time_sec: e3 ? Math.round((Date.now() - e3) / 1e3) : void 0 });
    }
    n3.autoComplete && r3 && !a2.has(`c:${n3.id}`) && (c2.push(...n3.complete), dp(`c:${n3.id}`));
  }
  c2.length && (Up.push(...c2), qp(i2));
}
var Up = [], Wp = () => Up.length > 0, Gp;
ss(() => {
  clearTimeout(Gp), Up = [], lp = null;
});
var Kp = () => Date.now() - S.combatAt < 2500 || S.action === `dead` || !!A.auto || H.sel >= 0 || !!L.windows.giaVien;
function qp(e2 = false) {
  if (clearTimeout(Gp), !Up.length) {
    L.storyWaiting = false;
    return;
  }
  if (Kp() && !e2) {
    L.storyWaiting = true, Gp = setTimeout(qp, 600);
    return;
  }
  let t2 = Up;
  Up = [], L.storyWaiting = false, L.dialog ? L.dialog.lines.push(...t2) : yp({ lines: t2, choices: [] });
}
var Jp = (e2) => {
  let t2 = bn[e2].id;
  return Zo(`icon/eff-${t2}`) ? `eff-${t2}` : `tinh-phach-${e2}`;
}, Yp = (e2) => z.effect(bn[e2].id), Xp = /* @__PURE__ */ new WeakMap();
function Zp(e2) {
  let t2 = `${e2.el}|${e2.el2 ?? ``}|${e2.lv}|${e2.br}`, n2 = Xp.get(e2);
  if (n2?.sig === t2) return n2.sk;
  let r2 = { ...pn(e2), icon: `skx-${bn[e2.el].id}` };
  return Xp.set(e2, { sig: t2, sk: r2 }), r2;
}
function Qp(e2) {
  if (e2 === `daoVuc`) return A.dv && B(A) >= 63 ? 1 : 0;
  if (In[e2]) return kn(A, e2);
  if (Nn[e2]) {
    let t2 = A.equipment?.artifact;
    return t2 && En(t2.id) === e2 ? Pn(t2) : 0;
  }
  return A.skills?.[e2] ?? 0;
}
var $p = (e2, t2) => {
  let n2 = dt[e2.id];
  return n2?.kind === `buff` && !n2.extend && e2.to !== `target` ? at(e2.durationMs, t2) : n2?.dot && e2.to === `target` ? Math.round(e2.durationMs * ta(pa(Qi(A.tamPhap)).rules)) : e2.durationMs;
};
function em(e2) {
  if (e2 === `daoVuc`) return A.dv ? Zp(A.dv) : void 0;
  let t2 = On(e2);
  return t2 && In[e2] && zn(e2, zc()) ? Rn(e2) : !t2 || !It[e2] ? t2 : Ua(aa(Ba(t2.ma && tm() ? Wn(t2) : t2, Ra(t2, Qp(e2))), pa(Qi(A.tamPhap)).rules), A.bienThuc?.[e2]);
}
var tm = () => !!A.effects?.some((e2) => e2.id === `maThan`);
function nm(e2) {
  if (B(A) < 18) return false;
  if (!A.legend) return !e2 || An(e2, A.realm ?? 0);
  let t2 = A.legend.pick, n2 = wn(A, t2) || 1;
  return e2 && e2 !== t2 ? false : n2 < Math.min(4, Vn(A.realm ?? 0)) && Dn(t2, D) >= Ln[n2];
}
function rm(e2) {
  for (let e3 of Object.keys(L.windows)) L.windows[e3] = false;
  setTimeout(() => S.previewSkin?.(e2), 250);
}
function im() {
  let e2 = A.sect ? Ve(A.sect) : [], t2 = A.equipment?.artifact, n2 = t2 && En(t2.id), r2 = n2 ? Nn[n2] : void 0;
  return [{ type: `basic`, skills: e2.filter((e3) => e3.basic) }, { type: `active`, skills: [...e2.filter((e3) => e3.type === `active`), ...r2 ? [r2] : []] }, { type: `ultimate`, skills: e2.filter((e3) => e3.type === `ultimate`) }, { type: `legend`, skills: Un }];
}
var am = (e2) => w(`ui.skill.type.${e2}`), om = (e2) => !!Nn[e2.id], sm = (e2) => !!In[e2.id], cm = (e2) => Qp(e2.id), lm = (e2) => om(e2) ? 5 : sm(e2) ? Vn(A.realm ?? 0) : Le(e2, A.realm ?? 0), um = (e2) => om(e2) ? 5 : sm(e2) ? 4 : e2.maxLevel, dm = (e2) => sm(e2) ? cm(e2) === 0 : !om(e2) && e2.unlock > B(A), fm = (e2) => ze(e2, cm(e2) + 1), pm = () => A.skillFree ?? 0, mm = () => na({ skills: A.skills ?? {} });
function hm(e2) {
  return sm(e2) ? nm(e2.id) : !om(e2) && !dm(e2) && cm(e2) < lm(e2) && pm() >= fm(e2);
}
var gm = () => new Set((A.hotbar ?? []).flatMap((e2) => e2?.t === `skill` ? [e2.id] : []));
function _m(e2) {
  return sm(e2) ? vm(e2)[0] : bc(e2.unlock);
}
function vm(e2) {
  let t2 = A.legend?.pick;
  if (B(A) < 18) return [bc(18), `lock`];
  if (t2 === e2.id) return [w(`ui.skill.legendOn`), `on`];
  if (!An(e2.id, A.realm ?? 0)) return [w(`ui.skill.legendCharLocked`, { realm: z.realm(jn[e2.id]) }), `lock`];
  let n2 = wn(A, e2.id), r2 = Fn(A, Date.now()), i2 = r2 ? w(`ui.skill.legendSwapWait`, { h: Math.ceil((r2 - Date.now()) / 36e5) }) : w(t2 ? `ui.skill.legendTapSwap` : `ui.skill.legendTapPick`);
  return [n2 ? `${w(`ui.skill.legendTrained`, { n: n2 })} · ${i2}` : i2, `swap`];
}
function ym(e2, t2) {
  let n2 = e2.flatMap((e3) => e3.skills);
  return n2.find((e3) => e3.id === t2) ?? n2.find((e3) => hm(e3) && !e3.basic) ?? n2.find((e3) => hm(e3)) ?? n2[0];
}
function bm(e2) {
  return { tree: (e2.some((e3) => e3.type !== `legend` && e3.skills.some(hm)) ? pm() : 0) + +!!nm() || void 0, tamPhap: ha(B(A)) - fa(Qi(A.tamPhap)) || void 0 };
}
var xm = () => D(`tayKinhDan`);
function Sm(e2) {
  let t2 = (A.inventory ?? []).find((e3) => e3.id === `tayKinhDan`);
  t2 && e2.run(() => $(`useItem`, { uid: t2.uid }), { until: () => mm() === 0 });
}
function Cm(e2) {
  let t2 = {};
  for (let n2 of e2) for (let e3 of n2.skills) t2[e3.id] = cm(e3);
  return t2;
}
var wm = (e2, t2) => e2 && Object.keys(t2).find((n2) => t2[n2] > (e2[n2] ?? 0)) || null, Tm = () => ({ rows: [], total: 0, page: 0, loaded: false }), Em = k(() => ({ search: Tm(), mine: Tm(), mail: { unread: 0, list: [], loaded: false }, prefill: ``, sellPick: null, prices: {} }));
function Dm(e2, t2) {
  Em.prefill = e2, t2();
}
function Om(e2) {
  let t2 = { rows: e2.rows, total: e2.total, page: e2.page, loaded: true, busy: false };
  e2.mine ? Em.mine = t2 : Em.search = t2;
}
function km(e2) {
  Em.mail.unread = e2.unread, e2.list && (Em.mail.list = e2.list, Em.mail.loaded = true, P.on && P.account && !P.linkGift && Os(e2.list) && (P.linkGift = true));
}
function Am(e2) {
  if (Ae({ realm: e2.realm ?? 0, layer: e2.layer ?? 1, tuVi: e2.tuVi ?? 0 })) {
    let t3 = e2.dq, n3 = t3?.dn ?? 0, r3 = t3?.day === v(N()) ? t3.got ?? 0 : 0, i3 = (t3?.tv ?? 0) % Qt, a3 = Math.min(1, i3 / Qt);
    return { value: a3, peak: true, ready: false, label: w(`ui.dq.bar`, { dn: T(n3), now: T(Math.floor(i3)), need: T(Qt), pct: T(Math.round(a3 * 1e3) / 10), got: r3, cap: 8 }), short: w(`ui.dq.barPct`, { dn: T(n3), pct: $o(a3 * 100) }) };
  }
  let t2 = e2.tuViReq ? Math.min(1, (e2.tuVi ?? 0) / e2.tuViReq) : 0, n2 = (e2.realm ?? 0) + 1, r2 = !!e2.canBreakthrough && !td(), i2 = r2 && Nt(n2, N(), P.xinfo.open), a2 = r2 && !i2, o2 = i2 ? w(`ui.hotbar.sealed`, { realm: z.realm(n2) }) : a2 ? w(`ui.hotbar.breakthrough`) : w(`ui.hotbar.tuvi`, { now: T(e2.tuVi ?? 0), need: T(e2.tuViReq ?? 0), pct: $o(t2 * 100) });
  return { value: t2, peak: false, ready: a2, label: o2, short: i2 || a2 ? o2 : w(`ui.hotbar.tuviPct`, { pct: $o(t2 * 100) }) };
}
function jm(e2) {
  let t2 = e2.keys.map((t3, n3) => (e2.n[n3] ?? 0) >= ln(t3)), n2 = (t3) => !!(e2.got & 1 << t3), r2 = t2.every(Boolean), i2 = t2.filter((e3, t3) => e3 && !n2(t3)).length + (r2 && !n2(3) ? 1 : 0);
  return { ...e2, done: t2, got: n2, all: r2, ready: i2 };
}
function Mm(e2) {
  let t2 = Zr(A), n2 = A.pets?.list ?? [], r2 = n2.find((e3) => e3.uid === A.pets?.out), i2 = !A.pets?.gift && t2 >= 9 || D(`thuNoan`) > 0 && n2.length < Yi(A) || !!r2 && r2.lv < t2 && D(`duongThuDan`) > 0, a2 = !!A.pets && D(Li.pet.item) >= ci(Ur(A, `pet`)), o2 = hd.partner?.partner, s2 = false;
  if (o2) {
    let t3 = Ji({ partnerDay: A.partnerDay ?? hd.partner?.day }, v(e2)), n3 = Math.floor((e2 - o2.since) / 864e5), r3 = A.partnerMs?.got ?? 0;
    s2 = !t3.gift || !t3.done && t3.kills >= qi.kills || Zi.some((e3, t4) => n3 >= e3.days && !(r3 & 1 << t4));
  }
  return { pet: i2, nurture: a2, partner: s2, n: +i2 + +a2 + +s2 };
}
function Nm() {
  let e2 = A.sword;
  if (!e2) return { up: false, col: 0, n: 0 };
  let t2 = Xi(e2.lv), n2 = uc(A.name), r2 = D(`kiemTinh`) >= t2.kiemTinh && (A.linhThach ?? 0) >= t2.linhThach, i2 = We.filter((t3) => !Ki(e2, t3.id, n2) && D(`kiemPho_${t3.id}`) > 0).length;
  return { up: r2, col: i2, n: +r2 + i2 };
}
function Pm(e2) {
  let t2 = jm(Sn({ name: A.name ?? ``, realm: A.realm ?? 0, layer: A.layer ?? 1, guildTask: A.guildTask }, e2)), n2 = F.guild, r2 = n2?.applicants.length ?? 0, i2 = !!n2 && !n2.me.signedToday;
  return { tv: t2, act: t2.ready, members: r2, sign: i2, n: n2 ? t2.ready + r2 + +i2 : 0 };
}
function Fm() {
  let e2 = A.overflow?.length ?? 0;
  return e2 && (A.inventory?.length ?? 0) < qn(A, uo(V.wallet.topupVnd).bagSlots) ? e2 : 0;
}
var Im = (e2) => !!e2.root && e2.root.elements.some((t2) => Qr(e2.root, t2, e2.realm ?? 0, x(e2.inventory ?? [], ur(t2)), e2.linhThach ?? 0));
function Lm(e2, t2 = Am(e2).ready) {
  let n2 = e2.root;
  return { canhGioi: +t2, congPhap: Wm(e2), matTich: Um(e2), kinhMach: Gm(e2), luyenThe: Km(e2), nguyenThan: qm(e2), linhCan: n2 ? +(n2.repick !== void 0 || Im(e2) || Hm(e2)) : 0, daoVuc: Vm(e2), loiKiep: Bm(e2), tinhTu: zm(e2), daoQua: Rm(e2) };
}
function Rm(e2) {
  let t2 = Zr(e2), n2 = e2.dq;
  if (t2 < 90) return 0;
  if (ca(t2) > (n2?.pick.length ?? 0)) return 1;
  let r2 = n2?.vi ?? 0;
  return +(!!n2?.pick.length && (n2.dn ?? 0) + x(e2.inventory ?? [], `daoNguyenDan`) >= ya(r2) && (e2.linhThach ?? 0) >= la(r2, t2));
}
function zm(e2) {
  let t2 = Zr(e2), n2 = e2.tt;
  if (t2 < 81) return 0;
  if (po(n2, N())) return 1;
  let r2 = e2.inventory ?? [], i2 = n2?.luc ?? 0, a2 = eo(i2, t2);
  return Ja.some((e3) => (n2?.n[e3] ?? 0) < 28) && x(r2, `tinhDang`) >= Xa(Qa(n2)) ? 1 : +(i2 < to(n2) && x(r2, `tinhTuy`) >= a2.tuy && (e2.linhThach ?? 0) >= a2.linhThach);
}
function Bm(e2) {
  let t2 = Zr(e2);
  if (t2 < 72) return 0;
  if (!e2.trial && _a(e2, N())) return 1;
  let n2 = ua(e2.lk?.tl ?? 0, t2);
  return +(x(e2.inventory ?? [], `loiTuy`) >= n2.tuy && (e2.linhThach ?? 0) >= n2.linhThach);
}
function Vm(e2) {
  let t2 = Zr(e2);
  if (t2 < 63) return 0;
  let n2 = e2.dv, r2 = e2.inventory ?? [];
  if (!n2 || n2.pend || n2.van.length && n2.free !== v(N())) return 1;
  if (!yn(n2)) return +(n2.br < 4 && x(r2, `daoVucChau`) >= dn[n2.br]);
  let i2 = gn(n2.lv, t2);
  return +(n2.lv < un(n2.br) && x(r2, `vucThach`) >= i2.stone && (e2.linhThach ?? 0) >= i2.linhThach);
}
function Hm(e2) {
  if (!e2.root || !e2.quests) return false;
  let t2 = Bi({ realm: e2.realm ?? 0, layer: e2.layer ?? 1, tuVi: 0, root: e2.root, tuLuyen: e2.tuLuyen, tower: e2.tower, quests: e2.quests });
  return t2 === null || t2 === `pick` && e2.quests.done.includes(Yr[0]);
}
function Um(e2) {
  let t2 = e2.tuLuyen?.mt ?? 0, n2 = ia(t2 + 1);
  return +(t2 < Math.min(10, ea(e2.realm ?? 0)) && x(e2.inventory ?? [], `matTichTrang`) >= n2.pages && (e2.linhThach ?? 0) >= n2.linhThach);
}
function Wm(e2) {
  let t2 = e2.tuLuyen?.cp, n2 = e2.inventory ?? [];
  if (!t2 || !Object.keys(t2.lv).length || Xt.some((e3) => !t2.lv[e3.id] && x(n2, Ct(e3.id)) > 0)) return 1;
  let r2 = Cn(e2.realm ?? 0), i2 = x(n2, De), a2 = x(n2, Be);
  return +t2.on.some((o2) => {
    let s2 = t2.lv[o2] ?? 0, c2 = tn(s2 + 1);
    return !!o2 && s2 < Math.min(12, r2) && i2 >= c2.kinhVan && (e2.linhThach ?? 0) >= c2.linhThach && x(n2, Ct(o2)) + a2 >= c2.dupes;
  });
}
function Gm(e2) {
  let t2 = e2.tuLuyen?.km, n2 = e2.realm ?? 0;
  if (t2 && Fr(t2) >= 0) return 1;
  let r2 = e2.inventory ?? [], i2 = x(r2, mt), a2 = x(r2, it), o2 = e2.tuLuyen?.cn ?? 0;
  return (t2?.free !== v(N()) || i2 + a2) && gt.some((e3, r3) => !nr(t2 ?? { n: [] }, r3, n2) && o2 >= yr(r3, t2?.n[r3] ?? 0)) ? 1 : +gt.some((r3, a3) => {
    if (xr(t2, a3, n2)) return false;
    let o3 = Yn(a3, di(t2, a3));
    return i2 >= o3.pills && (e2.linhThach ?? 0) >= o3.linhThach;
  });
}
function Km(e2) {
  let t2 = e2.tuLuyen?.lt, n2 = Yt(t2, e2.realm ?? 0, Math.max(e2.tower?.solo ?? 0, e2.tower?.party ?? 0));
  if (n2 === `tc` || st(t2) >= 0 || t2?.pend || t2 && Ce(t2, 0) && t2.free !== v(N())) return 1;
  if (n2) return 0;
  let r2 = Xe(t2?.s ?? 0);
  return +(x(e2.inventory ?? [], `yeuHuyet`) >= r2.yeuHuyet && (e2.linhThach ?? 0) >= r2.linhThach);
}
function qm(e2) {
  let t2 = e2.tuLuyen?.nt, n2 = e2.inventory ?? [];
  if (!t2 || !Object.keys(t2.forms).length) return 1;
  let r2 = N();
  if (fe(t2) >= 0 || e2.welfare && ae(t2, co(e2, r2), v(r2))) return 1;
  let i2 = x(n2, me), a2 = x(n2, ge);
  if (de.some((e3) => (t2.forms[e3.id] ?? 0) < 5 && i2 >= le(t2.forms[e3.id] ?? 0)) || de.some((e3) => {
    let n3 = se(t2.forms[e3.id] ?? 0);
    return !!n3 && a2 >= n3.hon && i2 >= n3.an;
  })) return 1;
  let o2 = ce(t2.lv + 1);
  return +(t2.lv < Math.min(50, he(e2.realm ?? 0)) && x(n2, `honTinh`) >= o2.honTinh && (e2.linhThach ?? 0) >= o2.linhThach);
}
var Jm = (e2, t2) => Object.entries(Lm(e2, t2)).reduce((e3, [t3, n2]) => e3 + (Qu(t3) ? n2 : 0), 0);
function Ym(e2) {
  let t2 = e2?.cp, n2 = t2?.on[0], r2 = e2?.km?.n ?? [], i2 = e2?.lt?.s ?? 0, a2 = e2?.nt, o2 = a2?.on ? de.find((e3) => e3.id === a2.on) : void 0, s2 = gt.reduce((e3, t3) => e3 + t3.points.length, 0), c2 = Math.min(Ot.length - 1, Math.floor(i2 / 10)), l2 = r2.reduce((e3, t3) => e3 + t3, 0), u2 = Object.values(e2?.km?.c ?? []).reduce((e3, t3) => e3 + t3, 0), d2 = Object.values(e2?.lt?.ph ?? {}).flat().filter((e3) => e3.q >= 4).length, f2 = oe(a2).length, p2 = i2 ? w(d2 ? `ui.char.tl.ltPh` : `ui.char.tl.lt`, { name: z.ltTrong(c2), n: i2 - c2 * 10, max: 10, top: d2 }) : w(`ui.char.tl.ltNone`);
  return { congPhap: { has: !!n2, text: n2 ? w(`ui.char.tl.cp`, { name: Je[n2] ? z.congPhap(n2) : n2, n: t2.lv[n2] ?? 0 }) : w(`ui.char.tl.cpNone`) }, matTich: { has: !!e2?.mt, text: w(`ui.char.tl.mt`, { n: e2?.mt ?? 0, max: 10 }) }, kinhMach: { has: l2 > 0, text: u2 ? w(`ui.char.tl.kmCanh`, { n: l2, max: s2, c: u2 }) : w(`ui.char.tl.km`, { n: l2, max: s2 }) }, luyenThe: { has: i2 > 0, text: p2 }, nguyenThan: { has: !!a2?.lv, text: o2 ? w(f2 ? `ui.char.tl.ntTt` : `ui.char.tl.ntForm`, { n: a2.lv, name: z.phapTuong(o2.id), stars: a2.forms[o2.id] ?? 1, tt: f2 }) : a2 ? w(`ui.char.tl.nt`, { n: a2.lv }) : w(`ui.char.tl.ltNone`) } };
}
function Xm(e2, t2) {
  let n2 = e2.tuLuyen, r2 = Ym(n2), i2 = (e3, t3) => t3 > 0 && Number.isFinite(t3) ? Math.min(1, e3 / t3) : 1;
  switch (t2) {
    case `canhGioi`:
      return [i2(e2.layer ?? 1, 9), bc(Zr(e2))];
    case `congPhap`: {
      let e3 = n2?.cp?.on[0];
      return [i2(e3 ? n2.cp.lv[e3] ?? 0 : 0, 12), r2.congPhap.text];
    }
    case `matTich`:
      return [i2(n2?.mt ?? 0, 10), r2.matTich.text];
    case `kinhMach`: {
      let e3 = (n2?.km?.n ?? []).reduce((e4, t4) => e4 + t4, 0), t3 = gt.reduce((e4, t4) => e4 + t4.points.length, 0);
      return [i2(e3, t3), w(`ui.char.tl.km`, { n: e3, max: t3 })];
    }
    case `luyenThe`:
      return [i2(n2?.lt?.s ?? 0, Bt), n2?.lt?.s ?? 0 ? w(`ui.char.tl.lt`, { name: z.ltTrong(Math.min(Ot.length - 1, Math.floor((n2?.lt?.s ?? 0) / 10))), n: (n2?.lt?.s ?? 0) % 10, max: 10 }) : w(`ui.char.tl.ltNone`)];
    case `nguyenThan`:
      return [i2(n2?.nt?.lv ?? 0, 50), w(`ui.nt.lvShort`, { n: n2?.nt?.lv ?? 0 })];
    case `linhCan`: {
      let t3 = e2.root ? pe(e2.root, ue(e2.root)) : 0;
      return [t3 / 100, w(`ui.root.gate.pure`, { n: t3 })];
    }
    case `daoVuc`: {
      let t3 = e2.dv;
      return [t3 ? i2(t3.lv, un(t3.br)) : 0, w(`ui.nt.lvShort`, { n: t3?.lv ?? 0 })];
    }
    case `loiKiep`:
      return [i2(e2.lk?.n ?? 0, 81), w(`ui.lk.kiepOf`, { n: e2.lk?.n ?? 0, max: 81 })];
    case `tinhTu`: {
      let t3 = Qa(e2.tt);
      return [i2(t3, 112), w(`ui.pt.stars`, { n: t3, max: 112 })];
    }
    case `daoQua`:
      return [i2(e2.dq?.pick.length ?? 0, 9), w(`ui.dq.viN`, { n: e2.dq?.vi ?? 0 })];
  }
  return [0, ``];
}
function Zm(e2, t2) {
  c(() => {
    if (M.epoch, r(e2), !t2) return;
    let n2 = setInterval(e2, t2);
    return () => clearInterval(n2);
  });
}
var Qm = 1300, $m = (e2) => e2 ? 2200 : 585, eh = 0, th = () => Date.now() < eh, nh = /* @__PURE__ */ new Map();
function rh(e2) {
  return { rect: () => e2.getBoundingClientRect(), ghost: (t2) => {
    let n2 = e2.cloneNode(true);
    if (n2.querySelectorAll(`.badge, .notify, .k`).forEach((e3) => e3.remove()), t2) {
      let e3 = n2.querySelector(`.face`);
      if (e3) {
        const icon = document.createElement("img");
        icon.src = t2;
        icon.alt = "";
        icon.style.cssText = "width:90%;height:90%;object-fit:contain";
        e3.replaceChildren(icon);
      }
    }
    return n2;
  }, hide: (t2) => {
    e2.style.visibility = t2 ? `hidden` : ``;
  }, land: () => {
    e2.animate([{ transform: `scale(1.25)` }, { transform: `none` }], { duration: 320, easing: `cubic-bezier(.3,1.6,.5,1)` });
  } };
}
function ih(e2) {
  let t2 = document.querySelector(`[data-unlock="${e2}"] > .gem`);
  if (t2) return rh(t2);
  let n2 = nh.get(e2);
  return n2?.rect() ? n2 : null;
}
function ah(e2, t2, n2, r2) {
  let i2 = e2.rect();
  if (!i2?.width || Ac()) return;
  if (eh = Math.max(eh, Date.now() + (e2.fly ? $m(r2) + 715 : Qm) + 450), e2.fly) {
    e2.fly(t2, n2, r2);
    return;
  }
  if (!e2.ghost) return;
  let a2 = e2.ghost(t2), o2 = document.createElement(`div`);
  o2.inert = true, o2.setAttribute(`aria-hidden`, `true`), o2.style.cssText = `position:fixed;left:${i2.left}px;top:${i2.top}px;width:${i2.width}px;height:${i2.height}px;z-index:var(--z-hud-stamp);pointer-events:none`, o2.append(a2), document.body.append(o2), a2.style.zoom = String(i2.width / (a2.offsetWidth || i2.width));
  let s2 = `translate(${innerWidth / 2 - (i2.left + i2.width / 2)}px, ${innerHeight * 0.42 - (i2.top + i2.height / 2)}px) scale(2)`;
  t2 || e2.hide(true), Wo.sfx(`whoosh`), o2.animate([{ transform: `${s2} scale(0.6)`, opacity: 0, easing: `cubic-bezier(.2,1.4,.4,1)` }, { transform: s2, opacity: 1, offset: 0.18 }, { transform: s2, opacity: 1, offset: 0.45, easing: `cubic-bezier(.55,0,.35,1)` }, { transform: `none`, opacity: 1 }], Qm).finished.finally(() => {
    o2.remove(), e2.hide(false), e2.land(), oh(e2.rect() ?? i2);
  });
}
function oh(e2) {
  let t2 = document.createElement(`div`);
  t2.style.cssText = `position:fixed;left:${e2.left}px;top:${e2.top}px;width:${e2.width}px;height:${e2.height}px;border-radius:50%;border:3px solid var(--gold-400);z-index:var(--z-hud-stamp);pointer-events:none`, document.body.append(t2), t2.animate([{ transform: `scale(1)`, opacity: 0.9 }, { transform: `scale(1.9)`, opacity: 0 }], { duration: 560, easing: `ease-out` }).finished.finally(() => t2.remove());
}
async function sh() {
  try {
    let e2 = await fetch(`${fs.url}/api/notices`, { signal: AbortSignal.timeout(6e3) }), t2 = e2.ok ? await e2.json() : {};
    return Array.isArray(t2.list) ? t2.list : [];
  } catch {
    return [];
  }
}
function ch(e2) {
  let t2 = e2.deal && rt[e2.deal.id], n2 = t2 && !t2.name && t2.give.items?.length === 1 && !t2.give.khoa && !t2.give.linhThach ? t2.give.items[0] : void 0, r2 = e2.deal && t2 ? { ...e2.deal, name: t2.name ? rs({ $: `shop`, id: t2.id }) : n2 ? `${z.item(n2.id)}${n2.qty > 1 ? ` ×${T(n2.qty)}` : ``}` : e2.deal.name } : e2.deal;
  if (!e2.auto) return r2 === e2.deal ? e2 : { ...e2, deal: r2 };
  if (e2.fest) return { ...e2, deal: r2, title: lh(e2.fest, `name`, e2.title), body: lh(e2.fest, `desc`, e2.body) };
  let i2 = e2.races ? [w(`ui.notice.raceBody`), ...e2.races.map((e3) => `- ${z.event(e3)}`)].join(`
`) : e2.event ? z.eventDesc(e2.event) : e2.body;
  return { ...e2, deal: r2, title: e2.races ? w(`ui.notice.raceTitle`) : e2.event ? z.event(e2.event) : e2.title, body: i2 };
}
function lh(e2, t2, n2) {
  let r2 = Do.events.find((t3) => t3.id === e2)?.[t2];
  return r2 !== void 0 && (t2 === `name` ? r2.slice(0, 30) : r2) === n2 ? es(`content.festival.${e2}.${t2}`, n2) : n2;
}
var uh = (e2) => {
  let [t2 = ``, n2 = ``] = e2.split(` `), [, r2, i2] = t2.split(`-`);
  return `${i2}/${r2} ${n2}`;
}, dh = (e2) => e2.from && e2.to ? w(`ui.notice.span`, { from: uh(e2.from), to: uh(e2.to) }) : e2.from ? w(`ui.notice.from`, { from: uh(e2.from) }) : e2.to ? w(`ui.notice.until`, { to: uh(e2.to) }) : ``, G = e({ all: null, done: false, off: false, board: false, auto: false, pick: `` }), fh = G, ph = false;
j(() => {
  G.all = null, G.done = false, G.board = false, G.auto = false, G.pick = ``, ph = false;
});
function mh() {
  G.board = true, sh().then((e2) => {
    e2.length && (G.all = e2), G.board && hh(`show`, `settings`);
  });
}
function hh(e2, t2, n2) {
  let r2 = vh();
  qo(`popup_action`, { popup_type: `pack`, popup_id: r2?.id, action: e2, trigger_source: t2, package_id: n2 ?? r2?.deal?.id });
}
function gh(e2) {
  let t2 = rt[e2], n2 = V.shop;
  return !t2 || !n2.loaded || t2.unlimited ? false : (n2.buys[e2] ?? 0) >= $a(t2, zc()) || !!t2.stock && (n2.sold[e2] ?? 0) >= t2.stock.n;
}
var _h = () => (G.all ?? []).map((e2) => e2.deal && gh(e2.deal.id) ? { ...e2, deal: void 0 } : e2), vh = (e2 = _h()) => e2.find((e3) => e3.id === G.pick) ?? e2[0];
function yh(e2) {
  if (G.board || G.off || !A.quests || L.dialog || L.npc || Th.open || q.open) return;
  let t2 = y[M.mapId];
  if (!t2 || t2.vault || t2.war || t2.instanced || Object.values(L.windows).some(Boolean) || !id(`events`)) return;
  if (!G.all) {
    ph || (ph = true, sh().then((e3) => {
      G.all = e3;
    }));
    return;
  }
  if (G.done) return;
  let n2 = G.all.find((e3) => e3.popup);
  if (n2) {
    if (Kp()) return setTimeout(e2, 600);
    G.pick = n2.id, G.auto = G.board = true, hh(`show`, `login_daily`);
  }
}
var bh = () => G.board || !G.off && !G.done && (!G.all || G.all.some((e2) => e2.popup)), xh = () => G.board;
function Sh() {
  G.board && hh(`close`), G.auto && (G.done = true), G.auto = G.board = false;
}
function Ch(e2, t2) {
  if (Sh(), e2 === `events` || t2 && (e2 === `activity` || e2 === `topup` || e2 === `treasure`)) {
    ld(t2);
    return;
  }
  e2 && od(e2, true);
}
function wh(e2) {
  hh(`click`, void 0, e2.id), V.shopView = e2.tab, Ch(`treasure`);
}
var Th = e({ open: false });
j(() => {
  Th.open = false;
});
function Eh() {
  if (xh() || L.dialog || L.npc || Object.values(L.windows).some(Boolean)) return `no`;
  if (Wp()) return `wait`;
  let e2 = y[M.mapId];
  if (!e2 || e2.vault || e2.war || e2.instanced) return `no`;
  let t2 = !!(S.target?.boss || S.target?.foe || S.mech);
  return S.action === `dead` || (!A.auto || t2) && Date.now() - S.combatAt < 2500 ? `wait` : `ok`;
}
var Dh = () => `btPill:${A.name}`;
function Oh(e2) {
  if (Th.open || !A.name || A.realm || (A.layer ?? 0) < 9 || !A.quests?.active.c1_trucCoDan || us(Dh()) === `1`) return;
  let t2 = Eh();
  if (t2 === `wait`) return setTimeout(e2, 600);
  t2 === `ok` && (Th.open = true, ls(Dh(), `1`));
}
function kh() {
  Th.open = false;
}
function Ah() {
  kh(), bb(`danSu`);
}
var jh = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Mh = (e2, t2) => `tkl_lt_exchange:${encodeURIComponent(e2)}:${t2}`;
function Nh(e2) {
  if (!e2) return null;
  try {
    let t2 = JSON.parse(e2);
    return t2 && typeof t2.requestId == `string` && jh.test(t2.requestId) && (t2.pay === `ngoc` || t2.pay === `khoa`) ? { requestId: t2.requestId, pay: t2.pay } : null;
  } catch {
    return null;
  }
}
function Ph(e2, t2) {
  return e2?.requestId === t2.requestId && (t2.status === `ok` || t2.status === `error`) ? null : e2;
}
function Fh(e2, t2) {
  return !e2 || e2.aid !== t2.aid ? t2 : t2.day < e2.day ? e2 : t2.day === e2.day && t2.used < e2.used ? { ...t2, used: e2.used } : t2;
}
var K = k(() => ({ view: null, result: null, pending: null, pendingAt: 0, revision: 0, focus: false, scope: `` })), Ih = () => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};
function Lh(e2) {
  let t2 = Mh(fs.sid || fs.url || location.origin, e2.aid);
  if (t2 !== K.scope) {
    K.scope = t2, K.view = null, K.result = null;
    try {
      K.pending = Nh(Ih()?.getItem(K.scope) ?? null);
    } catch {
      K.pending = null;
    }
    K.pendingAt = 0;
  }
  K.view = Fh(K.view, e2);
}
function Rh(e2) {
  if (e2.enabled === false) {
    K.view = null;
    return;
  }
  Lh(e2), K.pending && Date.now() - K.pendingAt >= 1e3 && Vh();
}
function zh(e2) {
  if (e2.state && Lh(e2.state), e2.requestId === K.pending?.requestId) {
    if (e2.status === `ok` && e2.result) {
      let t2 = K.result?.requestId !== e2.requestId;
      K.result = e2.result, t2 && Fu([{ cur: `linhThach`, qty: e2.result.total }], w(`ui.ltExchange.received`, { n: T(e2.result.total), mult: T(e2.result.mult / 100) }));
    }
    if (K.pending = Ph(K.pending, e2), !K.pending) try {
      Ih()?.removeItem(K.scope);
    } catch {
    }
    K.revision++;
  }
}
var Bh = () => {
  Z.room && $(`ltExchangeInfo`, {});
};
function Vh() {
  let e2 = K.pending;
  return !Z.room || !e2 ? false : (K.pendingAt = Date.now(), $(`ltExchange`, { ...e2 }), true);
}
function Hh(e2) {
  if (!Z.room || !K.view || K.pending || !K.scope) return false;
  let t2 = { requestId: ie(), pay: e2 };
  try {
    let e3 = Ih();
    if (!e3) throw Error(`storage unavailable`);
    e3.setItem(K.scope, JSON.stringify(t2));
  } catch {
    return h(w(`ui.ltExchange.storage`), `error`), false;
  }
  return K.pending = t2, Vh();
}
var Uh = (e2) => w(`ui.topup.vnd`, { n: T(e2) }), Wh = () => Ge(V.topupCurrency), Gh = () => Dt(V.topupCurrency), Kh = (e2) => V.topupCurrency === `USD` && e2.usdCents !== void 0 ? `$${(e2.usdCents / 100).toFixed(2)}` : Uh(e2.vnd), qh = (e2) => {
  let t2 = Wh().find((t3) => t3.vnd === e2);
  return t2 ? Kh(t2) : Uh(e2);
}, Jh = (e2) => w(`ui.topup.ngoc`, { n: T(so(e2)) }), Yh = (e2) => w(`ui.topup.phieuN`, { n: T(mo(e2)) }), Xh = (e2) => ao(e2, V.wallet.firstPkgs), Zh = (e2, t2) => 1 + Math.round(e2 * 4 / Math.max(1, t2 - 1)), Qh = () => [...Gh(), ...eg].reduce((e2, t2) => {
  let n2 = (e3) => (Xh(e3).ngoc + Xh(e3).khoa + (e3.cardDays ?? 0) * 100) / e3.phieu;
  return !e2 || n2(t2) > n2(e2) ? t2 : e2;
}, null)?.id, $h = () => V.topupCurrency === `USD` ? `p250` : `p100`, eg = ct.filter((e2) => e2.cardDays || e2.life), tg = (e2) => e2 > 0 ? Wh().find((t2) => t2.phieu >= e2)?.id : void 0, ng = new Mc(), rg = (e2, t2) => ng.run(() => {
  Lu(``, `buy`), $(`shopBuy`, { entry: e2, qty: 1, pay: `phieu` });
}, { until: t2 }), ig = (e2) => hn.filter((t2) => (t2.kind === `topup` || t2.kind === `spend`) && e2 <= Za(t2, e2).to + 864e5 && e2 >= Za(t2, e2).from);
function ag(e2, t2) {
  let n2 = ig(e2), r2 = (e3) => [e3.id, w(e3.kind === `topup` ? `ui.topup.segEvTopup` : `ui.topup.segEvSpend`), { icon: e3.kind === `topup` ? `cut-diamond` : `shopping-bag`, badge: t2.some((t3) => t3.k === `event` && t3.ev === e3.id) }];
  return [...n2.filter((t3) => Za(t3, e2).live).map(r2), [`week`, w(`ui.topup.totalTitle`), { icon: `receive-money`, badge: t2.some((e3) => e3.k === `payTotal`) }], [`spend`, w(`ui.topup.spendTitle`), { icon: `treasure-pavilion`, badge: t2.some((e3) => e3.k === `spendWeek`) }], ...n2.filter((t3) => !Za(t3, e2).live).map(r2)];
}
var og = (e2) => ({ daily: e2.some((e3) => e3.k === `payDay` || e3.k === `payWeek`), fund: e2.some((e3) => e3.k === `fund`), vip: e2.some((e3) => e3.k === `vipGift`), acc: e2.some((e3) => e3.k === `payTotal` || e3.k === `event` || e3.k === `spendWeek`) }), sg = (e2, t2) => e2.find((e3) => e3.k === `vipGift`)?.i ?? Math.min(t2 + 1, Ee.length - 1), cg = (e2, t2) => t2 ? `open-treasure-chest` : e2 <= 3 ? `red-envelope` : e2 <= 6 ? `locked-chest` : `treasure-pavilion`, lg = (e2) => (Ee[e2].gift.items ?? []).flatMap((e3) => g[e3.id]?.use?.title ? [g[e3.id].use.title] : []), ug = (e2) => {
  let t2 = Ee[e2].gift;
  return { ...t2, items: (t2.items ?? []).filter((e3) => !e3.id.startsWith(`cos_`) && !g[e3.id]?.use?.title) };
}, dg = Me.filter((e2) => e2.tab === `vip` && e2.vip), fg = (e2) => es(`content.shop.${e2.id}.name`, e2.name ?? e2.id), pg = () => {
  Bc(`vip`);
};
function mg(e2) {
  let t2 = Ee[e2], n2 = Ee[Math.max(0, e2 - 1)], r2 = Ee[0], i2 = [], a2 = dg.filter((t3) => t3.vip <= e2), o2 = a2.filter((t3) => t3.vip === e2);
  if (V.geoOff.includes(`ltExchange`) || i2.push({ key: `ltExchange`, icon: `gems`, title: w(`ui.ltExchange.vip`), sub: w(`ui.ltExchange.vipSub`), value: w(`ui.ltExchange.vipValue`, { n: Ha(e2) }), fresh: e2 > 0, go: () => {
    K.focus = true, I(`treasure`, true);
  } }), t2.freeTeleport && i2.push({ key: `tp`, icon: `portal`, title: w(`ui.topup.col.teleport`), sub: w(`ui.topup.freeTp`), fresh: !n2.freeTeleport }), t2.afkHours > r2.afkHours && i2.push({ key: `afk`, icon: `hourglass`, title: w(`ui.topup.col.afk`), sub: w(`ui.topup.afkSub`, { n: r2.afkHours }), value: w(`ui.topup.hours`, { n: t2.afkHours }), fresh: t2.afkHours !== n2.afkHours }), t2.vaultRuns && i2.push({ key: `vault`, icon: `locked-chest`, title: w(`ui.topup.col.vault`), sub: w(`ui.topup.perDay`), value: w(`ui.topup.runsPlus`, { n: t2.vaultRuns }), fresh: t2.vaultRuns !== n2.vaultRuns }), t2.bossExtra && i2.push({ key: `boss`, icon: `crowned-skull`, title: w(`ui.topup.col.boss`), sub: w(`ui.topup.bossSub`), value: w(`ui.topup.runsPlus`, { n: t2.bossExtra }), fresh: t2.bossExtra !== n2.bossExtra }), t2.hoangLangMins && i2.push({ key: `hoangLang`, icon: `sands-of-time`, title: w(`ui.topup.col.hoangLang`), sub: w(`ui.topup.hoangLangSub`, { n: Mo / 6e4 }), value: w(`ui.topup.minsPlus`, { n: t2.hoangLangMins }), fresh: t2.hoangLangMins !== n2.hoangLangMins }), t2.marketSlots && i2.push({ key: `market`, icon: `shopping-bag`, title: w(`ui.topup.col.market`), value: `+${t2.marketSlots}`, fresh: t2.marketSlots !== n2.marketSlots }), t2.bagSlots && i2.push({ key: `bag`, icon: `knapsack`, title: w(`ui.topup.col.bag`), value: `+${t2.bagSlots}`, fresh: t2.bagSlots !== n2.bagSlots }), a2.length || t2.shopMult > 1) {
    let e3 = t2.shopMult > 1 ? w(`ui.topup.perkShopMult`, { n: T(t2.shopMult) }) : ``, r3 = t2.shopMult !== n2.shopMult, s3 = [o2.length ? o2.map(fg).join(` · `) : w(`ui.topup.perkShopSub`), e3].filter(Boolean).join(` · `);
    i2.push({ key: `shop`, icon: `treasure-pavilion`, title: w(`ui.topup.perkShop`), sub: s3, value: a2.length ? w(`ui.topup.packsN`, { n: a2.length }) : void 0, fresh: o2.length > 0 || r3, pitch: o2.length ? o2.map(fg).join(` · `) : e3, go: pg });
  }
  e2 >= 12 && i2.push({ key: `mark`, icon: `vip-crown`, title: w(`ui.topup.perkMark`), sub: `${w(`ui.topup.perkMarkSub`)} · ${w(`ui.topup.perkTag`)}`, fresh: e2 === 12 });
  let s2 = Un.filter((t3) => zn(t3.id, e2)), c2 = Bn(e2);
  s2.length && i2.push({ key: `legend`, icon: (c2[0] ?? s2.at(-1)).icon, title: c2.length ? c2.map((e3) => w(`ui.topup.perkLegendNew`, { name: z.skill(e3.id) })).join(` · `) : w(`ui.topup.perkLegend`), sub: w(`ui.topup.perkLegendSub`), value: `${s2.length}/${Un.length}`, fresh: c2.length > 0, go: () => I(`skills`, true) }), e2 >= 12 && i2.push({ key: `hail`, icon: `gong`, title: w(`ui.topup.perkHail`), sub: w(`ui.topup.perkHailSub`), fresh: e2 === 12 });
  let l2 = (e3) => e3.giftVip ?? e3.vip, u2 = ka.filter((t3) => l2(t3) <= e2).length;
  if (u2 && i2.push({ key: `kyNgo`, icon: `ky-ngo`, title: w(`ui.topup.perkKyNgo`), value: w(`ui.topup.perkKyNgoVal`, { n: u2 }), fresh: ka.some((t3) => l2(t3) === e2), go: () => $s(`book`) }), _l() && e2 >= 4) {
    let t3 = [w(`ui.topup.perkGvPlot`), ...e2 >= 6 ? [w(`ui.topup.perkGvCare`)] : []], n3 = e2 === 4 || e2 === 6;
    i2.push({ key: `gv`, icon: `gia-vien`, title: w(`ui.topup.perkGv`), sub: t3.join(` · `), fresh: n3, pitch: `${w(`ui.topup.perkGv`)}${is()}${t3.at(-1)}`, go: () => vl() });
  }
  return i2;
}
var hg = () => true, gg = 4e3, _g = class {
  #e = l(``);
  get asked() {
    return i(this.#e);
  }
  set asked(e2) {
    u(this.#e, e2, true);
  }
  pack = new Mc();
  timer;
  buy(e2) {
    if (this.pack.on) return;
    let t2 = V.wallet.xu ?? 0;
    this.pack.run(() => $(`coinPackBuy`, { pkg: e2.id, currency: V.topupCurrency }), { key: e2.id, until: () => (V.wallet.xu ?? 0) < t2 });
  }
  settle(e2) {
    e2 && (this.asked = ``, clearTimeout(this.timer));
  }
  shortFor(e2) {
    return Math.max(0, Se(e2) - (V.wallet.phieu ?? 0));
  }
  confirmPack(e2) {
    let t2 = V.wallet.phieu ?? 0;
    this.pack.run(() => {
      Lu(``, `buy`), $(`packBuy`, { pkg: e2.id });
    }, { key: e2.id, until: () => (V.wallet.phieu ?? 0) < t2 });
  }
  done() {
    clearTimeout(this.timer), this.pack.done();
  }
};
function vg(e2) {
  let t2 = Date.now() - $c.at < 6e5 ? $c.popup : ``;
  qo(`iap_click`, { package_id: e2.id, price_vnd: e2.vnd, source_screen: t2 ? `popup` : Ps(`topup`) || `home_city`, source_popup_id: t2 || void 0 });
}
var yg = class {
  seen = -1;
  armed = false;
  see(e2) {
    let t2 = this.armed && e2 > this.seen;
    return t2 && Wo.sfx(`lvl`), this.seen >= 0 && (this.armed = true), this.seen = e2, t2;
  }
}, bg = 5e3, q = e({ open: false, due: false }), xg, Sg, Cg = false;
j(() => {
  q.open = q.due = false, xg = void 0, Cg = false, clearTimeout(Sg);
});
function wg(e2) {
  e2 !== void 0 && (xg === 0 && e2 === 1 && (clearTimeout(Sg), Sg = setTimeout(() => {
    q.due = true;
  }, bg)), xg = e2);
}
var Tg = () => `firstPay:${A.name}`;
function Eg(e2) {
  let t2 = O();
  if (!q.due || q.open || !t2 || !A.name) return;
  if (!V.walletLoaded) {
    Cg || (Cg = true, $(`walletGet`, {}));
    return;
  }
  if (V.wallet.topupN > 0 || ro(t2, 0) || !hg() || us(Tg()) === `1`) {
    q.due = false;
    return;
  }
  if (ne.stamps.length || J.open || Th.open) return;
  let n2 = Eh();
  if (n2 === `wait`) return setTimeout(e2, 600);
  n2 === `ok` && (q.open = true, q.due = false, ls(Tg(), `1`));
}
function Dg() {
  q.open = false, L.windows.soDuyen && I(`soDuyen`, false);
}
function Og() {
  let e2 = q.open;
  Dg(), e2 && ($c.popup = `firstPay`, $c.at = Date.now()), V.topupTab = `packs`, I(`topup`, true);
}
function kg(e2, t2, n2 = 0) {
  let r2 = Ke[t2]?.reward.items?.find((e3) => g[e3.id]?.box), i2 = r2 ? oo(e2, r2.id, `weapon`) : null;
  return r2 && i2 ? { uid: `firstPay${t2}`, id: i2, qty: 1, q: g[r2.id].box.q, plus: n2, star: n2, bound: true, aff: [] } : null;
}
function Ag(e2, t2, n2) {
  let r2 = kg(e2, t2), i2 = kg(e2, t2, n2);
  if (!r2 || !i2) return null;
  let a2 = Kr({ weapon: r2 }), o2 = Kr({ weapon: i2 }), s2 = Object.keys(o2).filter((e3) => (o2[e3] ?? 0) > 0).sort((e3, t3) => (o2[t3] ?? 0) - (o2[e3] ?? 0)).slice(0, 2).map((e3) => ({ k: e3, from: Math.round(a2[e3] ?? 0), to: Math.round(o2[e3] ?? 0) })), c2 = ra(e2), l2 = c2({ ...e2.equipment, weapon: i2 }), u2 = l2 - c2(e2.equipment);
  return { rows: s2, gain: Math.round(u2 > 0 ? u2 : l2 - c2({ ...e2.equipment, weapon: r2 })) };
}
var jg = (e2 = Cc.sec) => (A.welfare?.offers ?? []).filter((t2) => t2.until > e2).sort((e3, t2) => e3.until - t2.until).flatMap((e3) => {
  let t2 = e3.e ? rt[e3.e] : Ft(e3.k, 1);
  return t2 ? [{ k: e3.k, until: e3.until, e: t2 }] : [];
}), J = k(() => ({ open: null, closed: [], coach: false })), Mg = (e2) => e2.find((e3) => e3.k === J.open), Ng = (e2) => Math.min(4, (e2.e.tier ?? 1) - 1), Pg = (e2) => e2.pay[0] === `phieu` ? `phieu` : `ngoc`, Fg = (e2) => e2.was ? Math.round((1 - e2.price / e2.was) * 100) : 0, Ig = (e2) => Math.max(0, e2.price - V.wallet[Pg(e2)]), Lg = (e2, t2) => $(`offer`, { ev: t2, k: e2 }), Rg = (e2, t2, n2) => qo(`popup_action`, { popup_type: `limited_deal`, popup_id: e2, action: t2, trigger_source: n2, package_id: jg().find((t3) => t3.k === e2)?.e.id });
function zg(e2, t2 = `badge`) {
  J.closed.includes(e2) && (Lg(e2, `reopen`), J.closed = J.closed.filter((t3) => t3 !== e2)), J.open !== e2 && Rg(e2, `show`, t2), J.open = e2;
}
var Bg = 0, Vg = () => Date.now() - Bg < 600;
function Hg() {
  let e2 = J.open;
  if (!e2) return;
  Bg = Date.now(), J.open = null, J.closed.includes(e2) || (J.closed = [...J.closed, e2]), Lg(e2, `close`), Rg(e2, `close`);
  let t2 = `tkl_offerCoach:${A.name ?? ``}`;
  us(t2) || (ls(t2, `1`), J.coach = true);
}
function Ug() {
  J.open = null;
}
var Wg = null;
function Gg(e2) {
  Lg(e2, `poor`), Rg(e2, `click`), $c.popup = e2, $c.at = Date.now(), J.open = null, Wg = e2, I(`topup`, true);
}
var Kg = new Mc();
function qg(e2) {
  let t2 = (e3) => A.welfare?.offers?.find((t3) => t3.k === e3 && t3.until > Date.now())?.e, n2 = t2(e2.k), r2 = Ht(e2.k) && !Ga(e2.k).some((t3) => t3.tier > e2.e.tier);
  Kg.on || Rg(e2.k, `click`), Kg.run(() => $(`shopBuy`, { entry: e2.e.id, qty: 1, pay: Pg(e2.e) }), { until: () => {
    let i2 = t2(e2.k) !== n2;
    return i2 && r2 && !t2(e2.k) && h(w(`ui.offer.done`), `info`), i2;
  }, key: e2.e.id });
}
var Jg = null, Yg = 3e3, Xg = /* @__PURE__ */ new Map(), Zg = 1e4;
function Qg(e2, t2) {
  let n2 = e2 ? Gt(e2, A) : void 0, r2 = Date.now();
  return !e2 || !n2 || r2 - (Xg.get(n2) ?? 0) < Zg || jg().some((e3) => e3.k === n2) ? false : (Xg.set(n2, r2), Jg = { k: n2, at: r2, close: t2 }, $(`offer`, { ev: `ask`, item: e2 }), true);
}
var $g = (e2) => {
  let t2 = Gt(e2, A);
  return t2 ? jg().find((e3) => e3.k === t2) : void 0;
};
function e_(e2, t2) {
  let n2 = e2 ? $g(e2) : void 0;
  if (n2) {
    Vg() || zg(n2.k, `need`);
    return;
  }
  let r2 = e2 ? Gt(e2, A) : void 0;
  if (r2 && _e[r2].kp && Qg(e2)) {
    let e3 = Jg.at;
    setTimeout(() => {
      Jg?.at === e3 && !jg().some((e4) => e4.k === r2) && (Jg = null, t2());
    }, t_);
    return;
  }
  Qg(e2), t2();
}
var t_ = 1500, n_ = 2500, r_ = () => Date.now() - S.combatAt < n_ || S.action === `dead`, i_ = null;
ss(() => {
  i_ = null, Xg.clear(), Jg = null, Wg = null;
});
var a_, o_ = 0, s_ = () => q.open || q.due || Date.now() - o_ < 18e4;
function c_() {
  return t(() => {
    c(() => {
      let e2 = A.realm;
      r(() => {
        e2 !== void 0 && a_ !== void 0 && e2 > a_ && (o_ = Date.now()), a_ = e2;
      });
    }), c(() => {
      let e2 = jg(), t2 = !!A.name;
      r(() => {
        if (!t2) return;
        let n2 = e2.filter((e3) => Ht(e3.k)).map((e3) => `${e3.k}:${e3.until}`);
        if (!i_) {
          i_ = new Set(n2);
          return;
        }
        for (let t3 of e2) {
          let e3 = `${t3.k}:${t3.until}`;
          if (!Ht(t3.k) || i_.has(e3)) continue;
          i_.add(e3);
          let n3 = Jg?.k === t3.k && Date.now() - Jg.at < Yg ? Jg : null;
          Jg?.k === t3.k && (Jg = null), n3 || C.offerPop && !Fb() && !r_() && !s_() ? (J.open = t3.k, n3?.close?.(), Lg(t3.k, `show`), Rg(t3.k, `show`, n3 ? `ask` : `auto`)) : Lg(t3.k, `quiet`);
        }
      });
    }), c(() => {
      let e2 = L.windows.topup;
      r(() => {
        if (e2 || !Wg) return;
        let t2 = Wg, n2 = jg().find((e3) => e3.k === t2);
        Wg = null, n2 && !Ig(n2.e) && !J.open && (J.open = t2, Lg(t2, `reopen`), Rg(t2, `show`, `reopen`));
      });
    });
  });
}
var l_ = 864e5, u_ = (e2, t2) => {
  let n2 = e2.cycle || e2.rotate ? go(e2, t2) : void 0;
  return !!n2 && t2 - n2.to < l_;
};
function d_(e2, t2) {
  let n2 = Za(e2, t2);
  return e2.open ? lt() !== void 0 && Ut(t2) <= e2.open.to + 6 && (!pt(e2.id) || Ut(t2) >= e2.open.from - 14) : e2.cycle || e2.rotate ? n2.live || n2.from > t2 && n2.from - t2 < 7 * l_ || u_(e2, t2) : e2.weekly ? true : n2.live || n2.from > t2 && n2.from - t2 < 14 * l_ || t2 > n2.to && t2 - n2.to < 7 * l_;
}
var f_ = (e2) => hn.filter((t2) => t2.kind === `rank` && t2.rank && !Rt(t2) && d_(t2, e2)), p_ = (e2, t2) => {
  let n2 = Za(e2, t2);
  return n2.live ? `live` : t2 < n2.from ? `soon` : `done`;
}, m_ = (e2) => {
  let t2 = Aa(e2);
  return t2 === `kt` || t2 === `pv` ? `open` : `race`;
}, h_ = (e2, t2) => f_(e2).filter((e3) => m_(e3) === t2), g_ = (e2) => h_(e2, `open`).some((t2) => p_(t2, e2) === `live`) ? `open` : `race`, __ = { live: 0, soon: 1, done: 2 };
function v_(e2, t2) {
  let n2 = (e3) => __[p_(e3, t2)], r2 = (e3, t3) => n2(t3[0]) + (e3 === `week` ? 0.5 : 0);
  return [`cal`, `kt`, `pv`, `cycle`, `week`].map((r3) => [r3, e2.filter((e3) => Aa(e3) === r3).sort((e3, r4) => n2(e3) - n2(r4) || Za(e3, t2).to - Za(r4, t2).to)]).filter(([, e3]) => e3.length).sort((e3, t3) => r2(e3[0], e3[1]) - r2(t3[0], t3[1]));
}
var y_ = (e2) => wc(Math.max(6e4, e2)), b_ = (e2, t2) => {
  let n2 = Za(e2, t2), r2 = p_(e2, t2);
  return r2 === `live` ? w(`ui.race.closesIn`, { left: y_(n2.to - t2) }) : r2 === `soon` ? w(`ui.race.opensIn`, { left: y_(n2.from - t2) }) : w(`ui.race.settled`);
}, x_ = (e2) => e2.charAt(0).toUpperCase() + e2.slice(1), S_ = (e2) => e2.rank?.by ? w(`ui.race.by.${e2.rank.by}`) : w(`ui.race.count.${e2.count ?? `boss`}`), C_ = { lkTuy: `loiTuy`, ttTuy: `tinhTuy`, boiLinh: `boiLinhDan`, onKiem: `onKiemThach`, boiLuan: `boiLuanDan`, hongMong: `hongMongTinh`, thuDraw: kt, kdDraw: ut, cosStar: io }, w_ = { dv: `dao-vuc`, lk: `loi-kiep`, tt: `tinh-tu-do`, dq: `dao-qua`, level: `meditation`, power: `crossed-swords`, powerUp: `crossed-swords`, sword: `kiem-tinh`, pet: `paw-heart`, tower: `pagoda`, guild: `pagoda`, boss: `crowned-skull`, refine: `anvil-impact`, arenaWin: `sword-clash`, spend: `tien-ngoc`, cos: `khung-lenh`, warKill: `bloody-sword`, tidePts: `wolf-howl`, tuLuyen: `kinh-mach` }, T_ = (e2) => {
  let t2 = C_[e2.rank?.by ?? e2.count ?? ``];
  return t2 ? g[t2]?.icon : void 0;
}, E_ = (e2) => T_(e2) || w_[e2.rank?.by ?? e2.count ?? `boss`] || `podium-winner`, D_ = (e2, t2) => e2.rank?.by === `level` ? Sc(Wt(t2)) : e2.rank?.by === `power` || e2.rank?.by === `guild` || e2.count === `spend` ? gc(t2) : T(t2), O_ = (e2, t2) => Ec(e2.rank.top, t2), k_ = (e2, t2, n2) => n2 !== void 0 && n2 <= e2.rank.top[t2].upTo && (t2 === 0 || n2 > e2.rank.top[t2 - 1].upTo);
function A_(e2) {
  let t2 = e2?.rank?.top[0]?.reward.items ?? [], n2 = t2.map((e3) => en(e3.id)).filter((e3) => !!e3).map((e3) => jt[e3]).sort((e3, t3) => t3.tier - e3.tier), r2 = t2.map((e3) => g[e3.id]?.use?.title).find(Boolean), i2 = [`back`, `spirit`].map((e3) => n2.find((t3) => t3.slot === e3)).filter((e3) => !!e3);
  return { frame: n2.find((e3) => e3.slot === `frame`), outfit: n2.find((e3) => e3.slot === `outfit`), bg: n2.find((e3) => e3.slot === `bg`), layers: i2, title: r2 };
}
function j_(e2, t2) {
  let n2 = Ut(t2);
  return e2?.open ? { day: Math.max(1, Math.min(n2 - e2.open.from + 1, e2.open.to - e2.open.from + 1)), n: e2.open.to - e2.open.from + 1 } : { day: 0, n: 0 };
}
function M_(e2, t2, n2) {
  if (e2 !== `kt` && e2 !== `pv`) return ``;
  let r2 = p_(t2, n2);
  return r2 === `soon` ? `` : r2 === `done` ? w(`ui.race.state.done`) : w(`ui.race.chainDay`, j_(t2, n2));
}
var N_ = (e2) => {
  bb(e2), L.windows.race = false;
}, P_ = () => {
  L.codexTab = `sys`, I(`codex`, true);
}, F_ = (e2) => e2.rank?.by === `power` || e2.count === `powerUp` ? { text: w(`ui.win.codex`), icon: `open-book` } : { text: w(`ui.race.go`), icon: `compass` }, I_ = { boss: () => I(`bosses`, true), refine: () => N_(`luuThietThu`), arenaWin: () => I(`arena`, true), spend: () => I(`treasure`, true), dv: () => R(`daoVuc`), lk: () => R(`loiKiep`), tt: () => R(`tinhTu`), dq: () => R(`daoQua`), lkTuy: () => R(`loiKiep`), ttTuy: () => R(`tinhTu`), tuLuyen: () => R(`luyenThe`), warKill: () => N_(`chienSu`), level: () => R(`canhGioi`), sword: () => I(`sword`, true), pet: () => I(`companion`, true), guild: () => I(`guild`, true), cos: () => I(`avatar`, true), tower: () => {
  L.npc = { id: `tranThapSu`, kind: `tower` }, L.windows.race = false;
}, boiLinh: () => {
  hd.view = `nurture`, I(`companion`, true);
}, onKiem: () => {
  L.swordTab = `nur`, I(`sword`, true);
}, boiLuan: () => {
  L.mlTab = `nur`, I(`menhLuan`, true);
}, cosStar: () => I(`avatar`, true), hongMong: () => {
  Cd(`socket`, `fuse`), N_(`luuThietThu`);
}, power: P_, powerUp: P_, thuDraw: () => {
  V.kdTab = `thu`, I(`kyDuyen`, true);
}, kdDraw: () => {
  V.kdTab = `xam`, I(`kyDuyen`, true);
} }, L_ = (e2) => () => {
  ld(e2.id.replace(/Top$/, ``)), L.windows.race = false;
}, R_ = (e2, t2) => p_(e2, t2) === `live` ? e2.count === `evChest` ? L_(e2) : I_[e2.rank?.by ?? e2.count ?? ``] : void 0;
function z_(e2, t2) {
  if (!e2.cycle || p_(e2, t2) !== `live`) return;
  let n2 = C_[e2.count ?? ``], r2 = R_(e2, t2);
  return n2 ? () => e_(n2, r2 ?? (() => I(`treasure`, true))) : () => I(`treasure`, true);
}
function B_(e2, t2) {
  return e2.count ? wa(e2, A.welfare?.ev?.[e2.id], V.wallet.events, t2) : e2.rank?.by === `level` ? B(A) : e2.rank?.by === `power` ? A.power : void 0;
}
var V_ = (e2) => e2 === 1 ? w(`ui.race.toFirst`) : w(`ui.race.toN`, { n: e2 }), H_ = (e2, t2) => e2.rank?.by === `level` ? T(t2) : D_(e2, t2);
function U_(e2, t2, n2) {
  let r2 = t2.me, i2 = ja(e2), a2 = r2 || p_(e2, n2) !== `live` ? void 0 : B_(e2, n2), o2 = ``;
  return r2?.pos === 1 ? o2 = r2.lead === void 0 ? w(`ui.rank.top1`) : w(`ui.race.lead`, { n: H_(e2, r2.lead) }) : r2?.nx ? o2 = i2 ? w(`ui.race.spendNext`, { n: T(r2.nx[1]), to: V_(r2.nx[0]), time: ts(t2.at ?? n2) }) : `▲ ${w(`ui.race.next`, { n: H_(e2, r2.nx[1]), to: V_(r2.nx[0]) })}` : r2 || (o2 = a2 === void 0 ? w(`ui.race.unrankedSub`, { min: D_(e2, e2.rank.min) }) : w(`ui.race.haveNeed`, { have: D_(e2, a2), min: D_(e2, e2.rank.min) })), { sub: o2, ok: !!r2?.nx, go: R_(e2, n2) };
}
function W_(e2, t2) {
  let n2 = p_(e2, t2);
  if (n2 === `soon`) return [x_(b_(e2, t2)), `muted`];
  if (n2 === `done`) return [w(`ui.race.state.done`), `muted`];
  let r2 = V.ranks[e2.id]?.me ?? V.mine[e2.id];
  return r2?.pos ? [w(`ui.race.myPos`, { pos: T(r2.pos) }), za(e2, r2.pos) < 0 ? `ink` : ba(r2) ? `jade` : `amber`] : r2 && r2.v > 0 ? [`${D_(e2, r2.v)}/${D_(e2, e2.rank.min)}`, ba(r2) ? `jade` : `ink`] : [``, `ink`];
}
var G_ = (e2) => e2.stat === `realm` || e2.stat === `tower` || e2.stat === `sword` || e2.stat === `dao` ? e2.stat : `tu`, K_ = { realm: `meditation`, tower: `pagoda`, sword: `kiem-tinh`, dao: `yin-yang`, tu: `kinh-mach` }, q_ = () => [`realm`, `tower`, `sword`, `dao`, `tu`].map((e2) => [e2, Mn.filter((t2) => G_(t2) === e2)]), J_ = (e2) => V.firsts?.[e2.id]?.length ?? 0, Y_ = `tkl_raceSeen`, X_ = e({ day: us(Y_) ?? `` });
function Z_() {
  let e2 = v(Cc.sec);
  X_.day !== e2 && (X_.day = e2, ls(Y_, e2));
}
var Q_ = () => X_.day !== v(Cc.sec) && f_(Cc.sec).some((e2) => p_(e2, Cc.sec) === `live`) ? 1 : 0;
function $_(e2) {
  let t2 = 1 / 0;
  for (let n2 of f_(e2)) {
    if (p_(n2, e2) !== `live`) continue;
    let r2 = V.mine[n2.id];
    (r2?.pos || ba(r2)) && (t2 = Math.min(t2, Za(n2, e2).to - e2));
  }
  return t2 <= ev ? { frac: t2 / ev, warn: t2 < 72e5 } : null;
}
var ev = 864e5, tv = [[`character`, `person`, `ui.win.character`, `C`], [`skills`, `spell-book`, `ui.win.skills`, `K`], [`inventory`, `knapsack`, `ui.win.inventory`, `I`]], nv = [[`quests`, `scroll-quill`, `ui.win.quests`, `L`], [`map`, `treasure-map`, `ui.win.map`, `M`], [`bosses`, `crowned-skull`, `ui.win.bosses`, `J`], [`market`, `two-coins`, `ui.win.market`, `U`], [`mail`, `envelope`, `ui.win.mail`, `N`], [`guild`, `pagoda`, `ui.win.guild`, `G`], [`companion`, `fox-tail`, `ui.win.companion`, `E`], [`rank`, `trophy`, `ui.win.rank`, `H`], [`friends`, `three-friends`, `ui.win.friends`, `Y`], [`settings`, `cog`, `ui.win.settings`, `O`], [`codex`, `open-book`, `ui.win.codex`, `F1`], [`giaVien`, `gia-vien`, `ui.win.giaVien`, ``], [`tinhVuc`, `tinh-vuc`, `ui.win.tinhVuc`, ``]], rv = [`sword`, `phi-kiem`, `ui.win.sword`, ``], iv = [`kyNgo`, `ky-ngo`, `ui.win.kyNgo`, ``], av = nv.find((e2) => e2[0] === `companion`), ov = [av, rv], sv = al.map((e2) => [...e2]), cv = [...tv, ...nv, rv, iv, ...sv], lv = k(() => ({ more: false, selfOpen: false, railOpen: false })), uv = new class {
  #e = a(() => Cc.sec);
  #t = a(() => v(i(this.#e)));
  #n = a(() => kl(i(this.#e)));
  get gv() {
    return i(this.#n);
  }
  set gv(e2) {
    u(this.#n, e2);
  }
  #r = a(() => Mm(i(this.#e)).n);
  get cmp() {
    return i(this.#r);
  }
  set cmp(e2) {
    u(this.#r, e2);
  }
  #i = a(() => Nm().n);
  get sw() {
    return i(this.#i);
  }
  set sw(e2) {
    u(this.#i, e2);
  }
  #a = a(() => Pm(i(this.#t)).n);
  get gd() {
    return i(this.#a);
  }
  set gd(e2) {
    u(this.#a, e2);
  }
  #o = a(Fm);
  get inv() {
    return i(this.#o);
  }
  set inv(e2) {
    u(this.#o, e2);
  }
  #s = a(() => Mb.list.filter((e2) => (e2.id === `worldBoss` || e2.id === `fieldLeader`) && e2.phase === `live` && Pb(e2, i(this.#e))).length);
  get boss() {
    return i(this.#s);
  }
  set boss(e2) {
    u(this.#s, e2);
  }
  #c = a(() => Am(A).ready);
  get tv() {
    return i(this.#c);
  }
  set tv(e2) {
    u(this.#c, e2);
  }
  #l = a(() => Jm(A, this.tv));
  get tl() {
    return i(this.#l);
  }
  set tl(e2) {
    u(this.#l, e2);
  }
  #u = a(() => {
    let e2 = bm(im());
    return (e2.tree ?? 0) + (e2.tamPhap ?? 0);
  });
  get sk() {
    return i(this.#u);
  }
  set sk(e2) {
    u(this.#u, e2);
  }
}(), dv = () => uv.tv, fv = () => uv.tl, pv = (e2) => e2 === `character` ? A.attrFree ?? 0 : e2 === `skills` ? uv.sk : e2 === `mail` ? Em.mail.unread : e2 === `friends` ? Ks() + F.friendReqs.length : e2 === `giaVien` ? uv.gv : e2 === `companion` ? uv.cmp : e2 === `sword` ? uv.sw : e2 === `guild` ? uv.gd : e2 === `inventory` ? uv.inv : e2 === `bosses` ? uv.boss : e2 === `events` ? ol.count.events + (W.view?.rounds.reduce((e3, t2) => e3 + ud(t2, Cc.sec).length, 0) ?? 0) : e2 === `gamotaLink` ? 1 : e2 === `soDuyen` ? Math.max(1, ol.count.soDuyen) : e2 === `race` ? Q_() : e2 === `welfare` || e2 === `topup` || e2 === `activity` || e2 === `treasure` || e2 === `kyDuyen` ? ol.count[e2] : 0, mv = (e2) => e2 === `character` ? (A.attrFree ?? 0) > 0 : e2 === `skills` && uv.sk > 0, hv = (e2) => id(e2) && (e2 !== `giaVien` || _l()) && (e2 !== `tinhVuc` || Ai.on), gv = (e2) => e2.filter((e3) => hv(e3[0])), _v = () => gv(E.narrow ? [...E.short ? ov : [], ...nv.filter((e2) => e2[0] !== `companion`), ...sv] : nv.map((e2) => e2 === av ? rv : e2)), vv = () => gv(E.narrow ? tv : [...tv, av]), yv = () => gv(ov), bv = () => E.dev === `phone`, xv = [`welfare`, `race`, `map`, `bosses`, `market`], Sv = [`topup`, `gamotaLink`, `soDuyen`, `treasure`], Cv = (e2) => !bv() || lv.railOpen ? e2 : xv.map((t2) => e2.find((e3) => e3[0] === t2)).filter((e3) => !!e3), wv = () => sv.filter((e2) => id(e2[0]));
function Tv() {
  let e2 = wv().map((e3) => e3[0]);
  return E.dev === `desktop` || E.dev === `laptop` ? new Set(e2.filter((e3) => Sv.includes(e3) || [`race`, `welfare`, `events`].includes(e3))) : new Set([...e2.filter((e3) => Sv.includes(e3)), ...e2.filter((e3) => e3 === `race`), ...e2.filter((e3) => !Sv.includes(e3) && e3 !== `race`)].slice(0, 7));
}
var Ev = () => {
  let e2 = Tv();
  return wv().filter((t2) => !e2.has(t2[0]));
}, Dv = (e2) => e2 === `events` || e2 === `gamotaLink` || e2 === `soDuyen` || e2 === `race` ? pv(e2) : ol.count[e2] ?? 0;
function Ov() {
  let e2 = E.narrow, t2 = E.dev === `tablet`;
  return { q: E.short ? 36 : e2 ? 44 : t2 ? 56 : 52, g: E.short ? 44 : e2 ? 46 : t2 ? 56 : 52, gt: t2 ? 56 : 52, gq: t2 ? 56 : 52, live: t2 ? 56 : 52 };
}
var kv = (e2, t2) => E.touch || !t2 ? w(e2) : w(`ui.menu.badge`, { name: w(e2), key: t2 }), Av = /* @__PURE__ */ new Set();
function jv() {
  let e2 = A.name ?? ``, t2 = `tkl_autoLearned:${e2}`;
  return Av.has(e2) || ly() ? true : A.auto ? (ls(t2, `1`), Av.add(e2), true) : us(t2) ? (Av.add(e2), true) : false;
}
var Mv = () => {
  let e2 = y[M.mapId];
  return !!e2 && !e2.home && (e2.spawns.length > 0 || !!e2.vault);
}, Nv = () => Object.keys(A.quests?.active ?? {}).some((e2) => Or[e2]?.objectives.some((e3) => e3.kind.startsWith(`kill`))), Pv = () => !jv() && Nv() && Mv() && !A.auto && !Bl(`auto`) && !L.dialog && !lv.more && !Ay(), Fv = Object.keys(Zu), Iv = () => [...cv.filter((e2) => e2[0] !== `gamotaLink` && hv(e2[0])).map((e2) => e2[0]), ...Fv.filter(Qu).map((e2) => `tl:${e2}`)], Lv = (e2) => e2.startsWith(`tl:`) ? w(`ui.tl.tab.${e2.slice(3)}`) : w(cv.find((t2) => t2[0] === e2)[2]), Rv = null;
j(() => {
  Rv = null;
});
var zv = k(() => ({ fresh: [] }));
function Bv(e2) {
  let t2 = ih(e2.startsWith(`tl:`) ? `tuLuyen` : e2 === `menhLuan` || e2 === `kyNgo` ? `character` : e2);
  if (t2) return { to: t2 };
  let n2 = (bv() && ov.some((t3) => t3[0] === e2) ? ih(`more-self`) : null) ?? ih(`more`), r2 = Fs.tile(cv.find((t3) => t3[0] === e2)?.[1] ?? ``);
  return n2 && r2 ? { to: n2, src: r2 } : null;
}
var Vv = { skills: `ui.unlock.why.skills`, bosses: `ui.unlock.why.bosses`, kyNgo: `ui.unlock.why.kyNgo`, market: `ui.unlock.why.market`, companion: `ui.unlock.why.companion`, arena: `ui.unlock.why.arena`, guild: `ui.unlock.why.guild`, friends: `ui.unlock.why.friends`, activity: `ui.unlock.why.activity`, rank: `ui.unlock.why.rank`, race: `ui.unlock.why.race`, events: `ui.unlock.why.events`, "tl:linhCan": `ui.unlock.why.linhCan`, "tl:congPhap": `ui.unlock.why.congPhap` }, Hv = (e2) => e2 in Vv ? w(Vv[e2]) : void 0, Uv = { canhGioi: `lightning-helix`, congPhap: `cong-phap`, matTich: `spell-book`, kinhMach: `kinh-mach`, luyenThe: `luyen-the`, nguyenThan: `nguyen-than`, linhCan: `linh-can`, daoVuc: `dao-vuc`, loiKiep: `loi-kiep`, tinhTu: `tinh-tu-do`, daoQua: `dao-qua` };
function Wv() {
  let e2 = B(A), t2 = [];
  for (let [e3, n3] of cv) {
    let r3 = Xu[e3];
    r3 && !r3.quest && (e3 !== `giaVien` || _l()) && (e3 !== `tinhVuc` || Ai.on) && t2.push({ id: e3, icon: n3, level: r3.level, open: id(e3) });
  }
  for (let e3 of Fv) {
    let n3 = Zu[e3];
    n3.quest || t2.push({ id: `tl:${e3}`, icon: Uv[e3], level: n3.level, open: Qu(e3) });
  }
  let n2 = null, r2 = 0;
  for (let i2 of t2) i2.level <= e2 ? r2 = Math.max(r2, i2.level) : !i2.open && i2.level < 999 && (!n2 || i2.level < n2.level) && (n2 = i2);
  return n2 && { id: n2.id, icon: n2.icon, level: n2.level, from: r2, name: Lv(n2.id), why: Hv(n2.id) };
}
var Gv = (e2) => {
  e2.length && h(w(`ui.unlock.new`, { names: e2.map(Lv).join(` · `) }), `info`);
};
function Kv() {
  return t(() => {
    Zm(() => {
      _l() && A.gv && $(`gvOpen`, {}), A.partner && $(`partnerInfo`, {});
    }), c(() => {
      let e2 = Iv();
      if (A.realm === void 0 || !A.quests || !A.name) return;
      if (Rv?.who !== A.name) {
        Rv = { who: A.name, ids: new Set(e2) };
        return;
      }
      let t2 = e2.filter((e3) => !Rv.ids.has(e3));
      for (let e3 of t2) Rv.ids.add(e3);
      t2.length && zv.fresh.push(...t2);
    }), c(() => {
      if (!zv.fresh.length || L.dialog) return;
      let e2 = zv.fresh.splice(0);
      n().then(() => {
        let t2 = Ac() ? [] : e2.filter((e3) => Bv(e3)?.to.fly);
        Gv(e2.filter((e3) => !t2.includes(e3)));
        let n2 = 0;
        for (let e3 of t2) {
          let t3 = Hv(e3);
          setTimeout(() => {
            let n3 = Bv(e3);
            n3?.to.fly ? ah(n3.to, n3.src, w(`ui.unlock.new`, { names: Lv(e3) }), t3) : Gv([e3]);
          }, n2), n2 += $m(t3) + 415;
        }
      });
    });
  });
}
var qv = false;
j(() => {
  qv = false;
});
function Jv() {
  return t(() => {
    let e2 = `tkl_welfare_day`, t2 = l(0), n2, o2 = 0, u2 = 0;
    c(() => {
      if (i(t2), qv || M.screen !== `game` || !A.quests || L.dialog) return;
      let a2 = y[M.mapId];
      if (!a2 || a2.vault || a2.war || a2.instanced) return;
      let c2 = O();
      if (!c2 || B(A) < 3 || ky()) return;
      let l2 = () => {
        n2 ??= setTimeout(() => {
          n2 = void 0, s(t2);
        }, 600);
      }, d3 = Date.now(), f2 = r(jy) !== null;
      if (f2 ? u2 ||= d3 : u2 = 0, Kp() || L.npc || Wp() || f2 && d3 - u2 < 6e4) {
        o2 = 0, l2();
        return;
      }
      if (o2 ||= d3, d3 - o2 < 2500) {
        l2();
        return;
      }
      let p2 = Cc.sec, m2 = v(p2), ee2 = ``;
      try {
        ee2 = localStorage.getItem(e2) ?? ``;
      } catch {
        qv = true;
        return;
      }
      qv = true;
      let te2 = ke.some((e3, t3) => no(c2, V.wallet, p2, { k: `back`, i: t3 }).err === null);
      if (!(ee2 === m2 || !te2 && no(c2, V.wallet, p2, { k: `sign` }).err !== null)) {
        te2 && (V.welfareTab = `back`), I(`welfare`, true);
        try {
          localStorage.setItem(e2, m2);
        } catch {
        }
      }
    });
    let d2 = a(() => Math.floor(Cc.sec / 6e4) * 6e4);
    c(() => {
      let e3 = i(d2);
      if (M.screen !== `game` || L.dialog || !id(`kyDuyen`)) return;
      let t3 = y[M.mapId];
      if (!t3 || t3.vault || t3.war || t3.instanced) return;
      let n3 = O();
      if (!n3) return;
      let r2 = Bo(n3), a2 = jt[r2.outfit] ? z.cos(r2.outfit) : ``, o3 = (e4, t4, n4) => {
        us(e4) !== t4 && (ls(e4, t4), n4());
      };
      Uo(n3, e3) && o3(`tkl_kd_free`, v(e3), () => h(w(`ui.kd.remindFree`), `info`)), zo(n3, e3) && o3(`tkl_vt_free`, v(e3), () => h(w(`ui.vt.remindFree`), `info`));
      let s2 = Ho(r2.outfit);
      Vo(n3).pts >= s2 && !vo(n3, r2.outfit) && o3(`tkl_kd_spark`, r2.id, () => h(w(`ui.kd.remindSpark`, { n: s2, outfit: a2 }), `info`));
    });
  });
}
var Yv = (e2) => Da.includes(e2), Xv = /* @__PURE__ */ new Map(), Zv = /* @__PURE__ */ new Map(), Qv = () => [...A.inventory ?? [], ...A.overflow ?? []].find((e2) => e2.id === Na)?.uid, $v = () => (Qv() ? ih(`inventory`) : A.tuTam?.g ? ih(`mail`) : null)?.rect() ?? null, ey = { attr: `character`, skill: `skills`, tamPhap: `skills`, linhCan: `tuLuyen`, congPhap: `tuLuyen`, bt: `tuLuyen` }, ty = ((e2) => [...e2, ...Da.filter((t2) => !e2.includes(t2))])([`bt`, `attr`, `skill`, `tamPhap`, `tp`, `tuTam`, `linhCan`, `congPhap`]), ny = ty.indexOf(`tp`), ry = (e2) => {
  if (e2 === `main`) return Xv.get(`quest`)?.() ?? null;
  let t2 = Yv(e2) ? ey[e2] : void 0;
  return e2 === `bag` ? (ih(`character`) ?? ih(`inventory`))?.rect() ?? null : e2 === `tuTam` ? $v() : t2 ? ih(t2)?.rect() ?? null : Xv.get(e2)?.() ?? null;
}, iy = () => Lm(A, dv()), ay = { attr: () => (A.attrFree ?? 0) > 0, skill: () => !!bm(im()).tree, tamPhap: () => !!bm(im()).tamPhap, linhCan: () => !dv() && Qu(`linhCan`) && iy().linhCan > 0, bt: () => dv(), congPhap: () => !dv() && Qu(`congPhap`) && !Object.keys(A.tuLuyen?.cp?.lv ?? {}).length, tuTam: () => _(A) >= 9 }, oy = (e2) => ay[e2]?.() ?? true, sy = k(() => ({ bits: 0, from: null })), cy = () => (A.tut ?? 0) | sy.bits, Y = (e2) => e2 !== `main` && !!(cy() & (Yv(e2) ? La(e2) : Ta(e2))), ly = () => Y(`auto`), uy = () => ky() && !Y(`auto`);
function dy(e2) {
  (cy() | e2) !== cy() && (sy.bits |= e2, $(`tut`, { m: e2 }));
}
var fy = (e2) => {
  if (e2 === `main`) {
    Sy.snooze = Date.now() + xy;
    return;
  }
  dy(e2 && Yv(e2) ? La(e2) : Ca);
}, py = () => !!A.name && _(A) <= 9, my = Zn.find((e2) => e2.pickOrigin)?.id ?? ``, hy = () => !!A.quests?.done.includes(my), gy = (e2) => e2 !== my && r(() => _(A)) <= 13, _y = () => (A.record?.kills ?? 0) > 0 || Object.keys(A.bestiary ?? {}).length > 0, vy = () => {
  let e2 = Yo.me;
  return !!e2 && Yo.monsters.some((t2) => Math.hypot(t2.x - e2.x, t2.y - e2.y) <= 8);
}, yy = { move: () => true, quest: () => !S.pathing && Object.keys(A.quests?.active ?? {}).length > 0 && !!ry(`quest`), fight: () => Mv() && !A.auto && !S.pathing && vy(), auto: () => Pv() && !!ry(`auto`), bag: () => !S.pathing && (!!A.auto || Date.now() - S.combatAt > 3e3) && !!ry(`bag`) }, by = 3e4, xy = 3e5, Sy = k(() => ({ sig: ``, at: 0, snooze: 0 })), Cy = () => {
  let e2 = A.quests?.active ?? {}, t2 = Object.keys(e2).find((e3) => Or[e3]?.type === `main`);
  return t2 ? `${t2}:${e2[t2].join(`,`)}` : ``;
}, wy = (e2 = by) => !!A.name && _(A) <= 13 && !!Sy.sig && !S.pathing && !!Sy.at && Date.now() - Sy.at > e2 && Date.now() > Sy.snooze && !!ry(`main`), Ty = 8e3, Ey = 4e3;
function Dy() {
  return py() && (cy() & Ca) !== Ca && Oy();
}
function Oy() {
  let e2 = y[M.mapId];
  return !!e2 && !(e2.instanced && !e2.home) && !e2.vault && !e2.war && !e2.duel && !L.dialog && S.action !== `dead` && !ec() && !ne.stamps.length && !q.open && !J.open && !Th.open && !th();
}
var ky = () => py() && (cy() & Ca) !== Ca;
function Ay() {
  return ky() && xa.slice(0, xa.indexOf(`auto`)).some((e2) => !Y(e2));
}
function jy() {
  if (ky()) {
    let e3 = xa.find((e4) => !Y(e4));
    return Oy() ? yy[e3]() ? { step: e3, n: xa.indexOf(e3) + 1, target: ry(e3) } : !Pv() && wy(Ty) ? { step: `main`, n: 0, target: ry(`main`) } : null : null;
  }
  if (!Oy()) return null;
  if (Pv()) return ry(`auto`) ? { step: `auto`, n: 0, target: ry(`auto`) } : null;
  let e2 = ty.find((e3) => !Y(e3) && oy(e3) && !!ry(e3));
  return e2 && ty.indexOf(e2) <= ny ? { step: e2, n: 0, target: ry(e2) } : wy(tb(Cy().split(`:`)[0]) ? Ty : by) ? { step: `main`, n: 0, target: ry(`main`) } : e2 ? { step: e2, n: 0, target: ry(e2) } : null;
}
var My = (e2, t2 = []) => [...[...Xv].filter(([n2]) => n2 !== e2 && !t2.includes(n2)).map(([, e3]) => e3()), ...[...Zv].filter(([e3]) => !t2.includes(e3)).map(([, e3]) => e3())].filter((e3) => !!e3), Ny = { free: false }, Py = (e2) => e2 === `bag` && !ih(`character`) ? `bagInv` : e2 === `tuTam` ? Qv() ? `tuTamBag` : `tuTamMail` : e2 === `tp` && Ny.free ? `tpFree` : e2, Fy = (e2) => `ui.guide.${Py(e2)}${E.touch ? `Tap` : `Click`}`, Iy = (e2) => e2 === `linhCan` && A.root?.repick !== void 0 && !Im(A) ? `ui.lc.srcGuidePick` : `ui.guide.${Py(e2)}Sub`, Ly = { move: [`W`, `A`, `S`, `D`], fight: [`1`], auto: [`R`], bag: [`C`], attr: [`C`], bagInv: [`I`], tuTamBag: [`I`], tuTamMail: [`N`], skill: [`K`], tamPhap: [`K`], linhCan: [`B`], congPhap: [`B`], bt: [`B`] }, Ry = (e2) => E.touch ? [] : Ly[Py(e2)] ?? [], zy = () => dy(La(`tuTam`)), By = () => !Y(`tuTam`), Vy = () => t(Hy);
function Hy() {
  c(() => {
    if (!Dy()) return;
    let e3 = Yo.me, t2 = M.mapId;
    e3 && !Y(`move`) && (sy.from?.map === t2 ? Math.hypot(e3.x - sy.from.x, e3.y - sy.from.y) >= 2 && dy(Ta(`move`)) : sy.from = { map: t2, x: e3.x, y: e3.y }), !Y(`quest`) && hy() && dy(Ta(`quest`)), !Y(`fight`) && _y() && dy(Ta(`fight`)), !Y(`auto`) && A.auto && dy(Ta(`auto`));
  }), c(() => {
    (L.windows.character || L.windows.inventory) && py() && !Y(`bag`) && dy(Ta(`bag`));
  }), c(() => {
    let e3 = Cy(), t2 = S.pathing;
    r(() => {
      (e3 !== Sy.sig || t2 || !Sy.at) && (Sy.sig = e3, Sy.at = Date.now());
    });
  }), c(() => {
    if (!A.auto || !Cy()) return;
    let e3 = setInterval(() => {
      let e4 = Cy().split(`:`)[0], t2 = ob(e4);
      A.auto && M.worldReady && t2 && t2 !== sb() && Oy() && wy(Ey) && rb(e4);
    }, 1e3);
    return () => clearInterval(e3);
  }), c(() => {
    let e3 = Cy();
    if (L.dialog || !e3 || !M.worldReady) return;
    let t2 = e3.split(`:`)[0];
    if (!gy(t2)) return;
    let n2 = Date.now() + 15e3, r2 = setInterval(() => {
      let e4 = ob(t2);
      if (!e4 || e4 === sb() || Date.now() > n2) {
        clearInterval(r2);
        return;
      }
      M.worldReady && !L.dialog && !S.pathing && Oy() && (clearInterval(r2), rb(t2));
    }, 500);
    return () => clearInterval(r2);
  });
  let e2 = {};
  c(() => {
    for (let t2 of [`character`, `skills`, `tuLuyen`]) {
      let n2 = !!L.windows[t2];
      n2 && !e2[t2] && r(() => Uy(t2)), e2[t2] = n2;
    }
  }), c(() => {
    if (!A.name || Y(`tuTam`)) return;
    if (A.effects?.some((e4) => e4.id === `tuTam`)) {
      dy(La(`tuTam`));
      return;
    }
    if (!oy(`tuTam`)) return;
    let e3 = (A.inventory ?? []).find((e4) => e4.id === Na)?.uid;
    e3 && !L.windows.inventory && np(e3);
  });
}
function Uy(e2) {
  if (!A.name || e2 === `tuLuyen` && L.tuLuyenTab || e2 === `skills` && (L.skillTab || L.skillPick)) return;
  let t2 = ty.find((t3) => ey[t3] === e2 && !Y(t3) && oy(t3));
  t2 && (t2 === `skill` || t2 === `tamPhap` ? L.skillTab = t2 === `skill` ? `tree` : `tamPhap` : t2 === `linhCan` || t2 === `congPhap` ? L.tuLuyenTab = t2 : t2 === `bt` && (L.tuLuyenTab = `canhGioi`), dy(La(t2)));
}
function Wy(e2) {
  for (let t2 of [y[M.mapId], ...Object.values(y)].filter((e3) => !!e3)) {
    let n2 = zr(t2.id, A.sect) ? void 0 : t2.spawns.find((t3) => t3.monster === e2);
    if (n2) return { map: t2.id, x: n2.x + n2.w / 2, y: n2.y + n2.h / 2, fight: true, hunt: e2 };
  }
  return null;
}
var Gy = (e2) => gb(Wy(e2)), Ky = (e2) => !!Wy(e2);
function qy(e2, t2, n2) {
  let r2 = A.sect;
  switch (e2.kind) {
    case `talk`: {
      let t3 = Yy(e2.npc);
      return t3 ? { ...t3, npc: Hi(e2.npc, r2) } : null;
    }
    case `kill`:
      return Wy(ji(e2.monster, r2, n2));
    case `killElite`:
    case `killBoss`: {
      let t3 = e2.kind === `killBoss` && e2.songEl, n3 = Zr(A), r3 = (r4) => {
        let i3 = ht.find((e3) => e3.id === r4);
        return !!i3 && (t3 ? !i3.worldBoss && gi(i3, A.root?.song?.el, n3) : e2.kind === `killBoss` ? !!i3.boss : !!i3.elite);
      }, i2 = [y[M.mapId], ...Object.values(y)].filter((e3) => !!e3 && (!t3 || !Tb(e3.id)));
      for (let e3 of i2) {
        let t4 = e3.spawns.find((e4) => r3(e4.monster));
        if (t4) return { map: e3.id, x: t4.x + t4.w / 2, y: t4.y + t4.h / 2, fight: true, hunt: t4.monster };
      }
      return null;
    }
    case `killMap`: {
      let t3 = y[e2.map]?.spawns.find((e3) => !ht.some((t4) => t4.id === e3.monster && (t4.boss || t4.elite)));
      return t3 ? { map: e2.map, x: t3.x + t3.w / 2, y: t3.y + t3.h / 2, fight: true } : null;
    }
    case `collect`: {
      let t3 = g[e2.item]?.questOf ?? e2.item;
      return Zy(ht.filter((e3) => e3.drops.some((e4) => e4.item === t3)).map((e3) => e3.id));
    }
    case `reach`:
      return { map: e2.map, x: e2.x, y: e2.y, label: e2.label, labelKey: t2 };
    case `jadePlus`:
      return Xy(`luuThietThu`);
    case `war`:
      return Xy(`chienSu`);
    case `tower`:
      return Xy(`tranThapSu`);
    case `vault`:
      return Xy(`biCanhSu`);
    case `act`:
      return e2.key === `boss` ? qy({ kind: `killBoss`, count: e2.count }) : Jy[e2.key] ? Xy(Jy[e2.key]) : null;
    case `gv`:
      return e2.act === `brew` ? null : { map: Qe, x: ye.plots[0][0], y: ye.plots[0][1] + 1 };
    case `killAny`: {
      let t3 = Zr(A);
      return Zy(ht.filter((n3) => !n3.boss && !n3.elite && !n3.rare && n3.level >= t3 + e2.minLevelDiff && n3.level <= t3 + 2).map((e3) => e3.id));
    }
    case `equip`:
    case `skill`:
    case `attr`:
    case `tamPhap`:
    case `realm`:
    case `dv`:
    case `lk`:
    case `tt`:
      return null;
  }
}
var Jy = { vault: `biCanhSu`, tower: `tranThapSu`, hoangLang: `thuLangLao`, craft: `danSu`, enhance: `luuThietThu` };
function Yy(e2) {
  let t2 = A.sect, n2 = Gr(e2, t2, M.mapId);
  if (!n2 || n2.map === M.mapId || lb(M.mapId, n2.map)) return n2;
  let r2 = Hi(e2, t2);
  for (let e3 of Mt) {
    let n3 = !zr(e3, t2) && lb(M.mapId, e3) ? y[e3]?.npcs.find((e4) => e4.id === r2) : void 0;
    if (n3) return { map: e3, x: n3.x, y: n3.y };
  }
  return n2;
}
var Xy = (e2) => {
  let t2 = Yy(e2);
  return t2 ? { ...t2, npc: e2 } : null;
};
function Zy(e2) {
  let t2 = Zr(A), n2 = (e3) => e3 !== M.mapId && (!!Tb(e3) || !!ub(M.mapId, e3)), r2 = e2.map((e3) => ({ t: Wy(e3), d: Math.abs((At[e3]?.level ?? 0) - t2) })).filter((e3) => !!e3.t), i2 = Vi(A.sect);
  return r2.sort((e3, t3) => +n2(e3.t.map) - n2(t3.t.map) || e3.d - t3.d || +(t3.t.map === i2) - (e3.t.map === i2) || +(t3.t.map === M.mapId) - (e3.t.map === M.mapId)), r2[0]?.t ?? null;
}
function Qy(e2) {
  let t2 = Or[e2], n2 = A.quests?.active[e2];
  if (!t2 || !n2) return null;
  let r2 = A.sect;
  if (_i(t2, n2)) {
    let e3 = Yy(t2.turnIn);
    return e3 ? { ...e3, npc: Hi(t2.turnIn, r2) } : null;
  }
  for (let r3 = 0; r3 < t2.objectives.length; r3++) {
    let i2 = t2.objectives[r3];
    if (i2 && (n2[r3] ?? 0) < er(i2)) return qy(i2, `content.quest.${e2}.objective.${r3}.label`, e2);
  }
  return null;
}
var $y = ``, eb = () => {
  $y = ``;
};
function tb(e2) {
  let t2 = Or[e2], n2 = A.quests?.active[e2];
  if (t2 && n2 && !_i(t2, n2)) return t2.objectives.find((e3, t3) => (n2[t3] ?? 0) < er(e3) && (e3.kind === `equip` || e3.kind === `skill` || e3.kind === `attr` && (A.attrFree ?? 0) > 0 || e3.kind === `tamPhap`));
}
function nb(e2) {
  let t2 = Or[e2], n2 = A.quests?.active[e2];
  if (t2 && n2 && !_i(t2, n2)) {
    let r2 = tb(e2) ?? t2.objectives.find((e3, t3) => (n2[t3] ?? 0) < er(e3));
    if (r2?.kind === `equip`) return I(`inventory`, true);
    if (r2?.kind === `skill`) return I(`skills`, true);
    if (r2?.kind === `attr`) return I(`character`, true);
    if (r2?.kind === `tamPhap`) {
      L.skillTab = `tamPhap`, I(`skills`, true);
      return;
    }
    if (r2?.kind === `realm`) {
      R(`canhGioi`);
      return;
    }
    if (r2?.kind === `dv`) {
      R(`daoVuc`);
      return;
    }
    if (r2?.kind === `lk`) {
      R(`loiKiep`);
      return;
    }
    if (r2?.kind === `tt`) {
      R(`tinhTu`);
      return;
    }
    if (r2?.kind === `gv` && r2.act === `brew`) return vl(`danPhong`);
    if (r2?.kind === `killBoss` && r2.songEl && !A.root?.song) {
      L.rootSub = `song`, R(`linhCan`);
      return;
    }
  }
  rb(e2);
}
function rb(e2) {
  let t2 = Qy(e2);
  $y = Or[e2]?.type === `main` && t2?.fight ? e2 : ``, Go.scene?.ctrl && (ab = ib(e2, t2)), gb(t2);
}
var ib = (e2, t2) => t2 && (t2.npc || t2.fight) ? `${e2}|${t2.npc ?? t2.hunt ?? `${t2.map}:${t2.x}:${t2.y}`}` : ``, ab = ``, ob = (e2) => ib(e2, Qy(e2)), sb = () => ab;
function cb(e2, t2, n2) {
  let r2 = /* @__PURE__ */ new Map(), i2 = [e2], a2 = /* @__PURE__ */ new Set([e2]), o2 = A.sect, s2 = (e3) => y[e3] && !zr(e3, o2) ? Ii(y[e3], o2) : [];
  for (; i2.length; ) {
    let e3 = i2.shift();
    if (!e3 || e3 === t2) break;
    s2(e3).forEach((t3, o3) => {
      !a2.has(t3.to) && n2(t3) && (a2.add(t3.to), r2.set(t3.to, { map: e3, portal: o3 }), i2.push(t3.to));
    });
  }
  if (e2 === t2 || !r2.has(t2)) return null;
  let c2 = [];
  for (let n3 = t2, i3 = 0; n3 !== e2 && i3++ <= Mt.length; ) {
    let e3 = r2.get(n3);
    c2.unshift(s2(e3.map)[e3.portal]), n3 = e3.map;
  }
  return c2;
}
var lb = (e2, t2) => cb(e2, t2, Eb)?.[0] ?? null, ub = (e2, t2) => cb(e2, t2, () => true)?.find((e3) => !Eb(e3)), db = null, fb = null, pb = () => L.autoPath ? fb : null;
as(() => {
  pb() && (L.autoPath = mb(fb));
});
var mb = (e2) => (e2.labelKey ? es(e2.labelKey, e2.label) : e2.label) ?? (e2.npc ? z.npc(e2.npc === `envoy` || e2.npc === `master` ? `${e2.npc}:${A.sect}` : e2.npc) : e2.hunt ? z.monster(e2.hunt) : y[e2.map] ? z.map(e2.map) : ``);
function hb(e2, t2) {
  let n2 = ye, r2 = we(t2).spots;
  for (let [i2, a2] of [[n2.plots[0], r2.plots[0]], [n2.npc, r2.npc]]) {
    let n3 = e2.x - i2[0], r3 = e2.y - i2[1];
    if (Math.hypot(n3, r3) <= 2) return { ...e2, map: t2, x: a2[0] + n3, y: a2[1] + r3 };
  }
  return { ...e2, map: t2 };
}
function gb(e2) {
  let t2 = Go.scene?.ctrl;
  if (!e2 || !t2) {
    L.hint = w(`ui.hint.noPath`);
    return;
  }
  if (e2.cart) {
    let t3 = ic(e2.cart);
    t3 && (e2 = { ...e2, ...t3 });
  }
  if (y[e2.map] && Tb(e2.map)) {
    db = null, L.hint = w(`ui.hint.needLevel`, { name: z.map(e2.map), level: Tb(e2.map) });
    return;
  }
  let n2 = mb(e2);
  if (fb = e2, L.autoMap = e2.map, y[e2.map]?.home && wt(M.mapId) && (e2 = hb(e2, M.mapId)), y[e2.map]?.home && e2.map !== M.mapId) {
    db = { t: e2, via: e2.map, until: Date.now() + 3e4 }, L.autoPath = n2, $(`gvHome`, {});
    return;
  }
  if (e2.map === M.mapId) {
    db = null, Rs.line > 1 && yb(e2) && (db = { t: e2, via: e2.map, until: Date.now() + 3e4 }, L.hint = w(`ui.line.bossHop`), $(`lineGo`, { line: 1 })), e2.npc ? t2.talk(e2.npc, true) : t2.moveTo(e2.x, e2.y, true, e2.fight && !uy(), e2.hunt), L.autoPath = n2, e2.cart && vb(e2);
    return;
  }
  let r2 = lb(M.mapId, e2.map);
  if (!r2) {
    db = null;
    let t3 = ub(M.mapId, e2.map);
    L.hint = t3 ? Db(t3) : w(`ui.hint.goTo`, { name: y[e2.map] ? z.map(e2.map) : e2.map });
    return;
  }
  db = { t: e2, via: r2.to, until: Date.now() + 12e4 }, t2.moveTo(r2.x + r2.w / 2, r2.y + r2.h / 2, true), L.autoPath = n2;
}
var _b = null;
ss(() => {
  db = null, fb = null, _b && clearInterval(_b), _b = null;
});
function vb(e2) {
  _b && clearInterval(_b);
  let t2 = e2.cart, n2 = fb, r2 = Date.now() + 12e4;
  _b = setInterval(() => {
    let e3 = Go.scene?.ctrl, i2 = ic(t2);
    if (!e3 || !i2 || i2.map !== M.mapId || pb() !== n2 || fb?.cart !== t2 || Date.now() > r2 || Math.hypot(e3.pos.x - i2.x, e3.pos.y - i2.y) <= 6) {
      clearInterval(_b), _b = null;
      return;
    }
    e3.moveTo(i2.x, i2.y, true);
  }, 2e3);
}
function yb(e2) {
  if (e2.cart) return true;
  if (e2.hunt && !Hl.list.some((t3) => t3.fieldLeader && t3.id === e2.hunt)) return !!At[e2.hunt]?.worldBoss;
  let t2 = ([t3, n2]) => Math.hypot(t3 - e2.x, n2 - e2.y) <= 4;
  return Hl.list.some((n2) => n2.map === e2.map && n2.fieldLeader && (n2.fieldLeader.up.some(t2) || !n2.alive && fn(n2.map, n2.respawnAt).some(t2))) ? true : !!y[e2.map]?.spawns.some((t3) => At[t3.monster]?.worldBoss && e2.x >= t3.x - 4 && e2.x <= t3.x + t3.w + 4 && e2.y >= t3.y - 4 && e2.y <= t3.y + t3.h + 4);
}
function bb(e2) {
  let t2 = A.sect, n2 = Yy(e2);
  gb(n2 ? { ...n2, npc: Hi(e2, t2) } : null);
}
function xb() {
  db = null, fb = null, L.autoMap = null, Go.scene?.ctrl.stop(), L.autoPath = ``;
}
function Sb(e2) {
  let t2 = y[M.mapId];
  return t2?.hidden || t2?.war || y[e2]?.hidden || e2 !== M.mapId && !mr({ sect: A.sect, visited: A.visited ?? [] }, e2) ? null : uo(V.wallet.topupVnd).freeTeleport ? 0 : Gi(Hr(e2), A.sword);
}
function Cb(e2 = fb) {
  let t2 = e2;
  if (!t2) return;
  let n2 = Bl(`teleport`);
  if (n2) {
    h(n2, `error`);
    return;
  }
  fb = t2, L.autoMap = t2.map, L.autoPath = mb(t2), t2.map === M.mapId ? setTimeout(() => {
    fb === t2 && gb(t2);
  }, 400) : db = { t: t2, via: t2.map, until: Date.now() + 6e4 }, $(`teleport`, { map: t2.map, x: t2.x, y: t2.y });
}
function wb() {
  let e2 = db;
  db = null, e2 && L.autoPath && (e2.via === M.mapId || wt(e2.via) && wt(M.mapId)) && Date.now() < e2.until && gb(e2.t);
}
var Tb = (e2) => ui(e2, { realm: A.realm ?? 0, layer: A.layer ?? 1 }) ? `` : z.level(Mr[e2]), Eb = (e2) => mi(e2, { quests: { done: A.quests?.done ?? [] }, realm: A.realm ?? 0, layer: A.layer ?? 1 }), Db = (e2) => Tb(e2.to) ? w(`ui.hint.needLevel`, { name: Ob(e2), level: Tb(e2.to) }) : e2.requireQuest && !(A.quests?.done ?? []).includes(e2.requireQuest) ? w(`ui.hint.needQuest`, { name: Ob(e2), quest: z.quest(e2.requireQuest) }) : w(`ui.hint.cannotGo`, { name: Ob(e2) }), Ob = (e2) => {
  let t2 = y[M.mapId], n2 = A.sect, r2 = t2 ? Ii(t2, n2).indexOf(e2) : -1;
  return r2 >= 0 ? z.mapPortal(M.mapId, r2, n2) : y[e2.to] ? z.map(e2.to) : e2.label;
};
function kb() {
  let e2 = A.quests?.done;
  return e2 ? Zn.find((t2) => t2.type === `main` && !!t2.minLevel && t2.minLevel > Zr(A) && !e2.includes(t2.id) && !A.quests.active[t2.id] && t2.requires?.every((t3) => e2.includes(t3))) : void 0;
}
var Ab = (e2) => bb(e2), jb = { worldBoss: { glyph: `crowned-skull`, art: `art/win-bosses`, title: () => w(`ui.lfgGoal.worldBoss`), lv: mn, go: () => I(`bosses`, true) }, fieldLeader: { glyph: `an-thu-linh`, art: `art/win-bosses`, title: () => w(`ui.bosses.fieldLeader`), lv: nn.minLevel, go: () => I(`bosses`, true) }, tinhVuc: { glyph: `stars-stack`, art: `art/tinh-do`, title: () => w(`ui.tv.title`), lv: Fi, here: () => M.mapId === pi, go: () => ac(`war`), signup: true }, war: { glyph: `an-chinh-ta`, art: `art/win-war`, title: () => w(`ui.lfgGoal.war`), lv: 9, here: () => M.mapId === Ci, go: () => Ab(`chienSu`), signup: true }, tide: { glyph: `wolf-howl`, art: `art/win-tide`, title: () => w(`ui.tide.title`), lv: 9, here: () => !!y[M.mapId] && ga(y[M.mapId]), go: () => {
  L.activityTab = `cal`, I(`activity`, true);
} }, hoangLang: { glyph: `an-hoang-lang`, art: `art/win-hoangLang`, title: () => w(`ui.hoangLang.title`), lv: 9, here: () => y[M.mapId]?.hoangLang !== void 0, go: () => Ab(`thuLangLao`) }, thiDau: { glyph: `crossed-swords`, art: `art/win-thidau`, title: () => w(`ui.thiDau.title`), lv: ko, here: () => M.mapId === Ao, go: () => I(`thiDau`, true) }, tienMinh: { glyph: `tien-minh`, art: `map/tienMinhDai`, title: () => Dc(`tienMinh`), lv: 20, guild: true, here: () => M.mapId === rn.tienMinh.map, go: () => Zs(`tienMinh`) }, thanTuong: { glyph: `than-tuong`, art: `map/phongThanCoDia`, title: () => Dc(`thanTuong`), lv: 20, guild: true, here: () => M.mapId === rn.thanTuong.map, go: () => Zs(`thanTuong`) }, daoHoa: { glyph: `dao-hoa`, art: `map/tongMonDia`, title: () => Dc(`daoHoa`), lv: 0, guild: true, here: () => M.mapId === an, go: () => Zs(`daoHoa`) }, siege: { glyph: `dia-mach`, art: `art/win-siege`, title: () => w(`ui.gact.siegeName`), lv: 0, guild: true, here: lc, go: () => Zs(`siege`) }, cross: { glyph: `crossed-swords`, art: `art/win-cross`, title: () => `${w(`ui.xwar.title`)} · ${w(`ui.xwar.tag`)}`, lv: 9, here: () => !!P.xinfo.home || !P.xinfo.go, go: () => void Ni(() => import("../shared/net.js").then((e2) => e2.send(`crossGo`, {})), []), signup: true } }, Mb = k(() => ({ list: [], open: null }));
function Nb(e2) {
  let t2 = `${e2.id}:${e2.startsAt}:${e2.phase}`;
  Mb.list.some((e3) => e3.key === t2) || (Mb.list = [...Mb.list.filter((t3) => t3.id !== e2.id), { ...e2, key: t2, shown: false, gone: false }]);
}
function Pb(e2, t2) {
  let n2 = jb[e2.id];
  return !n2 || e2.gone || t2 >= e2.endsAt || B(A) < n2.lv || n2.guild && !F.guild ? false : !n2.here?.();
}
var Fb = () => !!M.instance || !!L.dialog || !!y[M.mapId]?.instanced, Ib = new class {
  #e = l({});
  get map() {
    return i(this.#e);
  }
  set map(e2) {
    u(this.#e, e2);
  }
  #t = l(false);
  get off() {
    return i(this.#t);
  }
  set off(e2) {
    u(this.#t, e2, true);
  }
}(), Lb = (e2, t2 = Qo.locale) => `${t2}
${e2}`, Rb = (e2, t2) => {
  let n2 = { ...Ib.map };
  t2 ? n2[e2] = t2 : delete n2[e2], Ib.map = n2;
}, zb = (e2) => !Ib.off && e2.ch !== `system` && !!e2.text && e2.from !== A.name && Oa(e2.text, Qo.locale), Bb = (e2) => {
  let t2 = Ib.map[Lb(e2)];
  return t2 && !t2.orig ? t2.out : void 0;
}, Vb = (e2) => Ib.map[Lb(e2)];
function Hb(e2) {
  let t2 = Lb(e2), n2 = Ib.map[t2];
  if (!n2?.wait) {
    if (n2?.out) return Rb(t2, n2.orig ? { out: n2.out } : { out: n2.out, orig: true });
    Rb(t2, { wait: true }), $(`translate`, { text: e2, to: Qo.locale }), setTimeout(() => {
      Ib.map[t2]?.wait && Rb(t2, void 0);
    }, 1e4);
  }
}
function Ub(e2) {
  let t2 = Lb(e2.text, e2.to);
  if (e2.out !== void 0) return Rb(t2, { out: e2.out });
  Rb(t2, void 0), e2.err === `off` && (Ib.off = true), h(w(`ui.chat.tr.${e2.err ?? `fail`}`), `error`);
}
j(() => {
  Ib.map = {};
});
var X = k(() => ({ rec: false, at: 0, tap: false, playing: ``, loading: `` })), Wb = { whisper: () => C.vaWhisper, party: () => C.vaParty, guild: () => C.vaGuild, map: () => C.vaMap, sect: () => C.vaSect, world: () => C.vaWorld }, Gb = null, Kb = [], qb = null, Jb, Yb = null, Xb = () => Lo.find((e2) => globalThis.MediaRecorder?.isTypeSupported?.(e2)), Zb = () => !!globalThis.MediaRecorder && !!navigator.mediaDevices?.getUserMedia && !!Xb();
async function Qb(e2, t2) {
  if (X.rec) return true;
  if (!Zb()) return h(w(`ui.chat.voice.unsupported`), `error`), false;
  try {
    qb = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  } catch {
    return h(w(`ui.chat.voice.denied`), `error`), false;
  }
  let n2 = Xb();
  return Kb = [], Yb = { ch: e2, ...t2 ? { to: t2 } : {} }, Gb = new MediaRecorder(qb, { mimeType: n2, audioBitsPerSecond: 24e3 }), Gb.ondataavailable = (e3) => {
    e3.data.size && Kb.push(e3.data);
  }, Gb.start(), ax(), Object.assign(X, { rec: true, at: Date.now(), tap: false }), Jb = setTimeout(() => void $b(true), Ro), true;
}
async function $b(e2) {
  if (!Gb || !X.rec) return;
  clearTimeout(Jb);
  let t2 = Gb, n2 = Math.min(Ro, Date.now() - X.at), r2 = Yb, i2 = new Promise((e3) => {
    t2.onstop = () => e3();
  });
  if (t2.stop(), await i2, qb?.getTracks().forEach((e3) => e3.stop()), Gb = null, qb = null, X.rec = false, X.tap = false, !e2) return void h(w(`ui.chat.voice.cancel`), `info`);
  if (n2 < 800) return void h(w(`ui.chat.voice.short`), `info`);
  let a2 = new Blob(Kb, { type: t2.mimeType.split(`;`)[0] });
  Kb = [];
  try {
    let e3 = await fetch(`${fs.url}/api/voice?ms=${n2}`, { method: `POST`, body: a2, headers: { "content-type": a2.type, authorization: `Bearer ${ms.get() ?? ``}` }, signal: AbortSignal.timeout(15e3) }), t3 = await e3.json().catch(() => ({}));
    if (!e3.ok || !t3.id) return void h((t3.i18n && ns(t3.i18n.k) ? p(t3.i18n) : t3.error) ?? w(`ui.chat.voice.fail`), `error`);
    r2 && $(`chat`, r2.ch === `whisper` ? { ch: r2.ch, text: ``, to: r2.to, voice: t3.id } : { ch: r2.ch, text: ``, voice: t3.id });
  } catch {
    h(w(`ui.chat.voice.fail`), `error`);
  }
}
var ex = null, tx = [], nx = /* @__PURE__ */ new Map(), rx = /* @__PURE__ */ new Set();
async function ix(e2) {
  let t2 = nx.get(e2);
  if (t2) return t2;
  if (rx.has(e2)) return null;
  X.loading = e2;
  try {
    let t3 = await fetch(`${fs.url}/api/voice/${e2}`, { headers: { authorization: `Bearer ${ms.get() ?? ``}` }, signal: AbortSignal.timeout(15e3) });
    if (t3.status === 404) return rx.add(e2), null;
    if (!t3.ok) return null;
    let n2 = URL.createObjectURL(await t3.blob());
    if (nx.set(e2, n2), nx.size > 30) {
      let [e3, t4] = nx.entries().next().value;
      URL.revokeObjectURL(t4), nx.delete(e3);
    }
    return n2;
  } catch {
    return null;
  } finally {
    X.loading === e2 && (X.loading = ``);
  }
}
function ax() {
  ex && (ex.onended = ex.onerror = null, ex.pause()), X.playing = ``, Wo.duckVoice(false);
}
async function ox() {
  if (X.playing || X.rec) return;
  let e2 = tx.shift();
  if (!e2) return;
  let t2 = await ix(e2);
  if (!t2) {
    rx.has(e2) && h(w(`ui.chat.voice.gone`), `info`), ox();
    return;
  }
  ex ??= new Audio(), ex.src = t2, ex.volume = C.mute ? 0 : C.voiceVol, ex.onended = ex.onerror = () => {
    ax(), ox();
  }, X.playing = e2, Wo.duckVoice(true), ex.play().catch(() => {
    ax(), ox();
  });
}
function sx(e2) {
  if (X.playing === e2) {
    ax();
    return;
  }
  ax(), tx.unshift(e2), ox();
}
function cx(e2) {
  e2.voice && C.voice && e2.from !== A.name && e2.ch !== `system` && Wb[e2.ch]() && (tx.length >= 6 && tx.shift(), tx.push(e2.voice.id), ox());
}
j(() => {
  clearTimeout(Jb), Gb && Gb.state !== `inactive` && Gb.stop(), qb?.getTracks().forEach((e2) => e2.stop()), Gb = null, qb = null, Kb = [], Yb = null, tx.length = 0, ax();
  for (let e2 of nx.values()) URL.revokeObjectURL(e2);
  nx.clear(), rx.clear();
});
var lx = new Map(Object.values(y).map((e2) => [e2.id, [...e2.npcs]]));
function ux(e2) {
  ft(e2);
  for (let e3 of Object.values(y)) {
    let t2 = (lx.get(e3.id) ?? []).filter((e4) => {
      let t3 = vr[e4.id]?.sect;
      return !t3 || _t(t3);
    });
    e3.npcs.splice(0, e3.npcs.length, ...t2);
  }
}
var dx = k(() => ({ msg: null, list: [] })), fx = (e2) => {
  dx.msg = e2;
}, px = (e2) => {
  dx.list = e2.list;
}, mx = () => y[M.mapId]?.vault && dx.msg?.level || 0, hx = (e2) => dx.list.reduce((t2, n2) => t2 + (Gn.some((t3) => t3.id === n2.id && e2 >= t3.minLevel) ? n2.left : 0), 0), gx = k(() => ({ msg: null })), _x = (e2) => {
  gx.msg = e2;
}, vx = k(() => ({ msg: null })), yx = (e2) => {
  vx.msg = e2;
}, bx = () => y[M.mapId]?.hoangLang ?? null;
function xx() {
  let e2 = bx();
  if (e2 === null) return 0;
  let t2 = e2 > 0 ? jo(M.instance ?? ``) : -1;
  return t2 > 0 ? Po(t2, e2) : vx.msg?.level ?? 0;
}
var Sx = k(() => ({ msg: null, result: null })), Cx = (e2) => {
  Sx.msg = e2;
}, wx = (e2) => {
  Sx.result = e2;
}, Tx = () => !!y[M.mapId]?.thiDau, Ex = k(() => ({ list: [] })), Dx = (e2) => {
  Ex.list = e2;
}, Ox = k(() => ({ msg: null, n: 0 })), kx = (e2) => {
  Ox.msg = e2, Ox.n++;
}, Ax = k(() => ({ msg: {}, daoHoa: null, quiz: null, auction: null, result: null, quizHidden: -1 })), jx = /* @__PURE__ */ new Map();
j(() => jx.clear());
function Mx(e2) {
  let t2 = Ax.msg[e2.id];
  Ax.msg[e2.id] = e2, e2.last?.mine && jx.get(e2.id) !== e2.last.round && (t2?.phase === `live` || t2?.me) && (Ax.result = { id: e2.id, last: e2.last }), e2.last && jx.set(e2.id, e2.last.round);
}
var Nx = (e2) => {
  Ax.daoHoa = e2;
}, Px = (e2) => {
  Ax.quiz = e2;
}, Fx = (e2) => {
  Ax.auction = e2;
}, Ix = () => xn(M.mapId) ?? null, Lx = () => M.mapId === an, Rx = () => {
  let e2 = Ix();
  return e2 && Ax.msg[e2.id]?.level || 0;
}, zx = k(() => ({ msg: null, result: null })), Bx = (e2) => {
  zx.msg = e2;
}, Vx = (e2) => {
  zx.result = e2;
}, Hx = k(() => ({ lfg: [], mine: false, lfgLoaded: false })), Ux = (e2) => {
  Hx.lfg = e2.list, Hx.mine = e2.mine, Hx.lfgLoaded = true;
};
function Wx(e2) {
  let t2 = e2.items.filter((e3) => g[e3.id]).map((e3, t3) => ({ uid: `afk${t3}`, id: e3.id, qty: e3.qty }));
  du({ ch: `system`, from: ``, kind: `loot`, gain: { ...e2.tuVi ? { tuVi: e2.tuVi } : {}, ...e2.linhThach > 0 ? { linhThach: e2.linhThach } : {}, ...t2.length ? { items: t2 } : {} }, text: [w(`ui.task.liveChat`, { time: wc(e2.minutes * 6e4), kills: e2.kills }), [`time`, `idle`, `back`].includes(e2.why) && w(`ui.task.why.${e2.why}`), e2.deaths > 0 && (e2.by ? w(`ui.task.deathsBy`, { n: e2.deaths, name: e2.by }) : w(`ui.task.deaths`, { n: e2.deaths })), e2.linhThach < 0 && w(`ui.task.liveSpent`, { n: T(-e2.linhThach) }), t2.length && w(`ui.task.liveLoot`)].filter(Boolean).join(` `) });
}
var Gx = k(() => ({ state: null, open: So.on, marketLt: wo.on, vip: Co.min })), Kx = [];
function qx(e2) {
  e2 && (Kx = e2.mine.confirmed && e2.theirs.confirmed ? [...e2.theirs.lt > 0 ? [{ cur: `ltThuong`, qty: e2.theirs.lt }] : [], ...e2.theirs.items.map((e3) => ({ item: e3 }))] : []), Gx.state = e2, !!e2 != !!L.windows.trade && I(`trade`, !!e2);
}
function Jx() {
  let e2 = Kx;
  Kx = [], Fu(e2);
}
function Yx() {
  Gx.open = So.on, Gx.marketLt = wo.on, Gx.vip = Co.min;
}
var Xx = (e2 = Zx()) => e2 ? e2 === `vip` ? w(`msg.trade.needVip`, { n: Gx.vip }) : w(e2 === `geo` ? `msg.trade.lockGeo` : `msg.trade.lockGamota`) : ``, Zx = () => V.tradeLock ?? (Qx() ? `vip` : void 0), Qx = () => (Gx.vip, xo(V.wallet.topupVnd ?? 0) > 0), $x = () => !d.isNativePlatform() && typeof Notification < `u`;
async function eS() {
  return $x() ? Notification.permission === `granted` || Notification.permission !== `denied` && await Notification.requestPermission() === `granted` : false;
}
function tS(e2, t2 = ``) {
  if (C.notify && $x() && Notification.permission === `granted` && document.visibilityState !== `visible`) try {
    new Notification(e2, { body: t2, icon: `/assets/icon/crowned-skull.webp`, tag: e2 });
  } catch {
  }
}
var nS = () => !d.isNativePlatform() && typeof navigator < `u` && `serviceWorker` in navigator && typeof PushManager < `u`, rS = false;
as(() => {
  rS && C.notify && iS(true);
});
async function iS(e2) {
  if (!nS()) return false;
  try {
    let t2 = await navigator.serviceWorker.ready, n2 = await t2.pushManager.getSubscription();
    if (!e2) return n2 && (await ps.pushOff(n2.endpoint).catch(() => {
    }), await n2.unsubscribe()), true;
    if (typeof Notification > `u` || Notification.permission !== `granted`) return false;
    let { key: r2 } = await ps.pushKey();
    if (!r2) return false;
    let i2 = n2 ?? await t2.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: aS(r2) });
    return await ps.pushOn(i2.toJSON(), C.pushOff, Qo.locale, Intl.DateTimeFormat().resolvedOptions().timeZone), rS = true, true;
  } catch (e3) {
    return console.warn(`[push]`, e3), false;
  }
}
var aS = (e2) => Uint8Array.from(atob(e2.replace(/-/g, `+`).replace(/_/g, `/`).padEnd(Math.ceil(e2.length / 4) * 4, `=`)), (e3) => e3.charCodeAt(0)), oS = () => E.short ? 3 : 5, sS, cS = (e2) => (sS ??= new Map(Object.keys(g).map((e3) => [z.item(e3), e3]))).get(e2.replace(/ ×\d+$/, ``)), lS = (e2, t2) => t2 && e2.includes(t2) ? e2.replace(t2, `\0`).split(` · `).map((e3) => e3.replace(`\0`, t2)) : e2.split(` · `);
function uS(e2, t2) {
  let n2 = /* @__PURE__ */ new Map();
  for (let t3 of e2) t3.kind === `loot` && lS(t3.text, t3.item ? z.item(t3.item) : ``).forEach((e3, r2) => {
    let i2 = t3.item && e3.includes(z.item(t3.item)) ? t3.item : cS(e3), a2 = i2 && g[i2] ? i2 : ``, o2 = !!a2 && e3 === z.item(a2), s2 = o2 ? `i:${a2}` : `${t3.id}-${r2}`, c2 = n2.get(s2);
    n2.delete(s2), n2.set(s2, { key: s2, s: e3, id: a2, n: (c2?.n ?? 0) + (o2 ? Math.max(1, a2 === t3.item ? t3.qty ?? 1 : 1) : 0) });
  });
  return [...n2.values()].slice(-t2);
}
var dS = /^msg\.(boss\.(capped\w*|short|ipCap)|fieldLeader\.capped)$/;
function fS(e2) {
  if (dS.test(e2.k)) return { says: [e2], rest: null };
  let t2 = e2.k === `msg.loot.lines` ? e2.p?.lines : void 0;
  if (!t2 || typeof t2 != `object` || !(`$list` in t2)) return null;
  let n2 = t2.$list.filter((e3) => typeof e3 == `object` && `k` in e3 && dS.test(e3.k));
  if (!n2.length) return null;
  let r2 = t2.$list.filter((e3) => !n2.includes(e3));
  return { says: n2, rest: r2.length ? { ...e2, p: { ...e2.p, lines: { ...t2, $list: r2 } } } : null };
}
var pS = k(() => ({ on: false, bySummon: false })), mS, hS, gS = ``, _S = null, vS = false, yS = null, bS = 0, xS = /* @__PURE__ */ new Set([`w`, `a`, `s`, `d`, `arrowup`, `arrowdown`, `arrowleft`, `arrowright`]);
function SS(e2) {
  let t2 = e2.target;
  (!t2 || t2.tagName !== `INPUT` && t2.tagName !== `TEXTAREA`) && xS.has(e2.key.toLowerCase()) && OS();
}
function CS(e2) {
  let t2 = y[e2];
  if (!t2?.instanced) return null;
  if (t2.war) return `chienSu`;
  if (t2.hoangLang !== void 0) return No;
  let n2 = Object.values(Tr).find((t3) => t3.map === e2 && !t3.guild);
  return n2 ? n2.tower ? `tranThapSu` : `biCanhSu` : null;
}
function wS() {
  clearTimeout(mS), mS = setTimeout(() => {
    mS = void 0, F.party?.summon && DS(true);
  }, Nr);
}
function TS() {
  clearTimeout(mS), mS = void 0, DS(true);
}
function ES() {
  let e2 = F.party, t2 = e2?.leader;
  if (pS.bySummon && e2 && !e2.summon) {
    OS(true), h(w(`ui.party.summonEnded`), `info`);
    return;
  }
  if (!e2 || !t2 || t2 === A.name) {
    OS(!!A.auto);
    return;
  }
  if ((A.hp ?? 1) <= 0) {
    yS = null;
    return;
  }
  let n2 = e2.members.find((e3) => e3.name === t2);
  if (Yo.near.some((e3) => e3.name === t2) || n2?.map === M.mapId) {
    if (gS = ``, A.auto && A.lead) {
      yS = Z.room;
      return;
    }
    if (yS && yS === Z.room) {
      OS();
      return;
    }
    if (vS && pb() === _S && xb(), vS = false, Date.now() - bS < 3e3) return;
    bS = Date.now(), $(`auto`, { on: true, lead: true });
    return;
  }
  if (vS && pb() !== _S) {
    OS();
    return;
  }
  if (n2?.online && n2.map && n2.map !== M.mapId && n2.map !== gS && y[n2.map]) {
    gS = n2.map, A.auto && (yS = null, $(`auto`, { on: false }));
    let e3 = CS(n2.map);
    if (e3) {
      bb(e3), _S = pb(), vS = true, h(w(`ui.party.followDoor`, { name: t2 }), `info`);
      return;
    }
    if (y[n2.map].instanced) return;
    let [r2, i2] = y[n2.map].spawn;
    gb({ map: n2.map, x: r2, y: i2, label: t2 }), _S = pb(), vS = true;
  }
}
function DS(e2 = false) {
  if (pS.on) {
    e2 && (pS.bySummon = true);
    return;
  }
  pS.on = true, pS.bySummon = e2, gS = ``, vS = false, yS = null, bS = 0, addEventListener(`keydown`, SS, { capture: true }), hS = setInterval(ES, 700), ES(), h(w(`ui.party.followOn`, { name: F.party?.leader ?? `` }), `info`);
}
ss(() => {
  clearTimeout(mS), mS = void 0, OS();
}), j(() => {
  gS = ``, yS = null;
});
function OS(e2 = false) {
  pS.on && (pS.on = false, pS.bySummon = false, clearInterval(hS), hS = void 0, removeEventListener(`keydown`, SS, { capture: true }), vS && pb() === _S && xb(), (A.auto ? A.lead : e2) && $(`auto`, { on: e2 }), _S = null, vS = false, yS = null);
}
var kS = (e2) => {
  let t2 = yi(e2);
  return t2 ? Fo(t2.until, t2.reason) : Oi(e2) ?? e2;
}, AS = (e2) => p(kS(e2)), jS = false, MS = () => fs.url || location.origin, NS = 15e3, PS = 6, FS = 9e5, IS = zS(() => localStorage, `tkl_mid`, () => void 0), LS = zS(() => sessionStorage, `tkl_dev`, () => RS());
function RS() {
  return crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (e2) => e2.toString(16).padStart(2, `0`)).join(``);
}
function zS(e2, t2, n2) {
  try {
    let n3 = e2(), r2 = n3.getItem(t2);
    return r2 || (r2 = RS(), n3.setItem(t2, r2)), r2;
  } catch {
    return n2();
  }
}
var Z = { room: null, traveling: false };
function BS() {
  let e2 = M.epoch;
  return () => Z.traveling || M.epoch !== e2;
}
var Q = 0;
ss(() => {
  Q++;
  let e2 = Z.room;
  Z.room = null, Z.traveling = false, rC = false, HS(), e2?.leave().catch(() => {
  });
}), j(() => {
  YS.clear(), $S = void 0, US = void 0, jS = false;
});
var VS = { fx: (e2) => {
}, correct: (e2) => {
} };
function HS() {
  VS.fx = () => {
  }, VS.correct = () => {
  };
}
var US, WS;
function $(e2, t2) {
  if (e2 === `chat` && typeof t2?.text === `string` && [`/admin`, `/sepay`].includes(t2.text.trim().toLowerCase())) {
    window.dispatchEvent(new Event(t2.text.trim().toLowerCase() === `/sepay` ? `tkl-sepay-open` : `tkl-admin-open`));
    return;
  }
  if (Z.room?.send(e2, t2), e2 === `auto` && ({ hunt: US, lead: WS } = t2), e2 === `equip` || e2 === `swordSkin` || e2 === `petOut` || (e2 === `cos` || e2 === `title`) && t2.id) Wo.sfx(`equip`);
  else if (e2 === `useItem`) {
    let e3 = A.inventory?.find((e4) => e4.uid === t2.uid), n2 = e3 && g[e3.id]?.use;
    n2 && (n2.hpPct || n2.mpPct || n2.effect) && Wo.sfx(`potion`);
  }
}
async function GS(e2, t2 = ``, n2 = ``, r2 = 0) {
  let i2 = Q;
  ux(lt());
  let a2 = M.screen === `game` && e2 === M.mapId && t2 === M.instance, o2 = !!n2 && a2;
  o2 && !r2 && (r2 = Rs.line);
  let s2 = A.auto ? o2 || a2 && r2 > 0 ? { on: true, ...US ? { hunt: US } : {}, ...WS ? { lead: true } : {} } : e2 === `dienVoTruong` && !a2 ? { on: true } : null : null;
  Z.traveling = true, M.quiet = o2, o2 || (Ko(e2, M.mapId), M.screen = `loading`, M.worldReady = false);
  {
    let e3 = us(`tkl_loadSect`);
    e3 && Zo(`art/load-${e3}`) && ws(Xo(`art/load-${e3}`));
  }
  M.mapId = e2, ls(`tkl_lastMap`, e2), M.instance = t2, Rs.line = r2, Rs.list = null, fx(null), t2 && Ox.msg?.act === `tower` && (Ox.msg = null), L.dialog = null, L.npc = null, L.target = null, e2 === `luanKiemDai` && (L.windows.arena = false), vd(null), tc(null), qx(null);
  let c2 = Z.room;
  if (Z.room = null, HS(), c2 && await Promise.race([c2.leave().catch(() => {
  }), new Promise((e3) => setTimeout(e3, 1e3))]), i2 !== Q) return;
  let l2 = null, u2 = 0, d2 = vs();
  for (let e3 = 0; e3 < PS && !l2; e3++) {
    if (i2 !== Q) return;
    try {
      l2 = await qS(new Fc(MS()).joinOrCreate(`map`, { token: ms.get(), mapId: M.mapId, v: 149, device: LS, ...IS ? { mid: IS } : {}, ...M.instance ? { instance: M.instance } : {}, line: r2 || 1, ...n2 ? { resume: n2 } : {}, ...d2 ? { diag: d2 } : {} }), NS, (e4) => {
        e4.leave();
      });
    } catch (t3) {
      if (i2 !== Q) return;
      let { message: a3, code: o3 } = KS(t3), s3 = li(a3);
      if (o3 === 409 && a3 === `Tuyến chưa mở.` && r2 !== 1) {
        r2 = 1, Rs.line = 1;
        continue;
      }
      if (s3 && y[s3]) {
        M.screen = `loading`, M.worldReady = false, M.mapId = s3, M.instance = ``, r2 = 0;
        continue;
      }
      let c3 = o3 === b.LINE ? Io(a3) : null;
      if (c3 !== null) {
        !c3 && r2 && h(w(`ui.line.joinFull`, { line: r2 }), `info`), r2 = c3, Rs.line = c3;
        continue;
      }
      if (o3 === b.VAULT_CLOSED && M.instance) {
        let e4 = !!y[M.mapId]?.instanced, t4 = !!y[M.mapId]?.home, n3 = !!y[M.mapId]?.sectTrial;
        M.screen = `loading`, M.worldReady = false, M.mapId = ma.map, M.instance = ``, n3 || h(w(t4 ? `ui.gv.closed` : e4 ? `ui.net.eventClosed` : `ui.net.vaultClosed`), `error`);
        continue;
      }
      if (o3 === b.CROSS && Ts()) {
        Ds();
        return;
      }
      if (o3 === b.CROSS) {
        M.error = kS(a3), M.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === b.BAD_TOKEN || o3 === b.BANNED) {
        ms.clear(), M.error = kS(a3), M.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === b.SEATS || o3 === b.SEATS_DEVICE || o3 === b.FULL) {
        M.error = kS(a3), M.errorContact = o3 === b.SEATS, M.seatRetry = true, M.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === b.SESSION_ENDED && n2) {
        M.error = { k: `ui.conn.kickedNote` }, M.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === b.OUTDATED && Cs()) return;
      if (o3 === b.OUTDATED && Date.now() - (u2 ||= Date.now()) < FS) {
        if (await new Promise((e4) => setTimeout(e4, 5e3)), i2 !== Q) return;
        if (await Ss()) {
          xs();
          return;
        }
        e3--;
        continue;
      }
      if (o3 === b.OUTDATED) {
        M.error = { k: `ui.net.outdated` }, M.screen = `login`, Z.traveling = false;
        return;
      }
      if (n2) throw Z.traveling = false, t3;
      if (hs(o3) && e3 < 5) {
        e3 === 0 && h(w(`ui.conn.retrying`), `info`), await new Promise((t4) => setTimeout(t4, Math.min(1e3 * 2 ** e3, 8e3)));
        continue;
      }
      M.error = { k: `ui.net.enterFailed`, p: { msg: kS(a3) } }, M.screen = `login`, Z.traveling = false;
      return;
    }
  }
  if (i2 !== Q) {
    l2?.leave().catch(() => {
    });
    return;
  }
  if (!l2) {
    Z.traveling = false, M.error = { k: `ui.net.enterRefused` }, M.screen = `login`;
    return;
  }
  Z.room = l2, C.notify && !jS && (jS = true, iS(true)), aC(l2), s2 && $(`auto`, s2), o2 ? l2.onStateChange.once(() => {
    Z.room === l2 && M.epoch++;
  }) : M.epoch++;
  let f2 = y[M.mapId], p2 = f2 && !f2.safe && !f2.hidden ? ` · ${w(f2.peace ? `ui.pk.zone.peace` : `ui.pk.zone.pk`)}` : ``;
  f2 && (L.mapTitle = { name: dc(M.mapId), subtitle: P.xinfo.home ? `` : z.mapSubtitle(M.mapId) ?? ``, level: z.mapLevelRange(M.mapId) + p2, at: Date.now() }), L.connection = `ok`, Z.traveling = false;
}
function KS(e2) {
  if (e2 instanceof Pc) return { message: e2.message, code: typeof e2.code == `number` ? e2.code : 0 };
  if (e2 instanceof Error && e2.name === `ServerError`) {
    let t2 = e2.code;
    return { message: e2.message, code: typeof t2 == `number` ? t2 : 0 };
  }
  return { message: e2 instanceof Error ? e2.message : String(e2), code: 0 };
}
function qS(e2, t2, n2) {
  return new Promise((r2, i2) => {
    let a2 = false, o2 = setTimeout(() => {
      a2 = true, i2(Error(w(`ui.net.timeout`)));
    }, t2);
    e2.then((e3) => {
      clearTimeout(o2), a2 ? n2?.(e3) : r2(e3);
    }, (e3) => {
      clearTimeout(o2), i2(e3);
    });
  });
}
function JS(e2) {
  return C.autoParty === `all` ? true : C.autoParty === `friends` ? !!F.friends?.some((t2) => t2.name === e2) || !!F.guild?.members.some((t2) => t2.name === e2) : false;
}
var YS = /* @__PURE__ */ new Map(), XS = { "msg.gv.planted": `gv-plant`, "msg.gv.harvested": `gv-harvest`, "msg.gv.cared": `gv-care`, "msg.gv.helped": `gv-care`, "msg.gv.stole": `gv-steal`, "msg.gv.revenged": `gv-steal`, "msg.gv.repelled": `gv-repel`, "msg.gv.take.done": `gv-eat`, "msg.gv.take.auto": `gv-eat`, "msg.gv.up.done": `gv-up`, "msg.gv.brew.vo": `gv-lo`, "msg.gv.brew.van": `gv-lo`, "msg.gv.thucDone": `hatch`, "msg.gv.mutated": `claim`, "msg.gv.luUp": `claim`, "msg.gv.ord.turned": `gv-seal`, "msg.gv.fish.got": `gv-fish`, "msg.gv.fish.rare": `gv-camly`, "msg.gv.wood.got": `gv-wood`, "msg.gv.craft.done": `gv-craft`, "msg.gv.ev.hac": `claim`, "msg.gv.ev.thuongLu": `claim`, "msg.gv.ev.loc": `claim`, "msg.gv.ev.yeu": `claim`, "msg.war.kill": `claim`, "msg.war.signedUp": `claim`, "msg.war.rankUp": `quest` }, ZS = { "msg.war.beginTitle": `war-horn`, "msg.war.tuongUpTitle": `war-horn`, "msg.war.tuongDownTitle": `war-slay`, "msg.cultivation.breakthroughFail": `forge-fail`, "msg.cultivation.breakthroughGuarded": `forge-fail`, "msg.pet.hatched": `hatch`, "msg.cultivation.progress": `lvl`, "msg.dv.broke": `dv-break`, "msg.boss.vuc": `yv-open`, "msg.boss.vucBroken": `yv-break`, "msg.boss.vucDao": `yv-break`, "msg.vault.pillarDown": `tk-pillar`, "msg.vault.pillarsLost": `tk-pillar` }, QS = /* @__PURE__ */ new Set([`msg.km.done`, `msg.km.canhUp`, `msg.lt.trong`, `msg.lt.batDiet`, `msg.nt.stage`, `msg.pt.star`, `msg.pt.unlock`, `msg.pt.awake`]), $S, eC = 0, tC = { room: null, patch: -1, byN: /* @__PURE__ */ new Map() }, nC = (e2) => {
  let t2 = Z.room;
  tC.room !== t2 && (tC = { room: t2, patch: -1, byN: /* @__PURE__ */ new Map() });
  let n2 = tC.byN.get(e2);
  return n2 === void 0 && tC.patch !== eC && (tC.patch = eC, t2?.state?.players.forEach((e3, t3) => {
    e3.n && tC.byN.set(e3.n, t3);
  }), n2 = tC.byN.get(e2)), n2;
}, rC = false, iC = { mech: (e2) => {
  S.mech = e2;
}, me: (e2) => {
  const questDialog = L.dialog, questNpc = questDialog?.npc, questReady = questNpc ? hp(questNpc).ready[0]?.id : void 0;
  let t2 = !!e2.id && e2.id !== A.id;
  e2.now && os(e2.now);
  let { now: n2, ...r2 } = e2, i2 = A, a2 = `id` in e2;
  for (let e3 in r2) {
    let t3 = r2[e3];
    if (typeof t3 != `object` || !t3) {
      i2[e3] !== t3 && (i2[e3] = t3);
      continue;
    }
    if (e3 === `dq`) {
      let n3 = JSON.stringify(t3);
      if (YS.get(e3) === n3) continue;
      YS.set(e3, n3);
    } else if (a2 && i2[e3] !== void 0 && JSON.stringify(i2[e3]) === JSON.stringify(t3)) continue;
    i2[e3] = t3;
  }
  if (t2 && Bh(), e2.originPending === false && Op(), A.name && gu(A.name), M.screen === `loading` && A.quests && (M.screen = `game`), e2.quests) {
    let t3 = $S && $S.name === A.name ? $S.q : void 0;
    $S = { name: A.name ?? ``, q: e2.quests }, Hp(t3, e2.quests);
    if (questNpc && L.dialog === questDialog) {
      const ready = hp(questNpc).ready[0];
      if (ready && ready.id !== questReady) xp(questNpc, true);
    }
  }
}, toast: (e2) => {
  let t2 = e2.kind === `loot` && e2.i18n ? fS(e2.i18n) : null;
  if (e2.stamp) {
    let t3 = p(e2.stamp.title).replace(/!$/, ``);
    ee(t3, e2.stamp.sub ? p(e2.stamp.sub) : ``, e2.stamp.emblem, e2.stamp.honor, ZS[e2.stamp.title.k], e2.stamp.sub?.p), tS(t3, e2.stamp.sub ? p(e2.stamp.sub) : ``);
  } else if (e2.kind === `big` && e2.i18n && QS.has(e2.i18n.k) && L.windows.tuLuyen) h(p(e2.i18n), `info`);
  else if (e2.kind === `big`) {
    let [t3 = ``, n2] = m(e2).split(` — `);
    ee(t3.replace(/!$/, ``), n2 ?? ``, void 0, void 0, e2.i18n ? ZS[e2.i18n.k] : void 0), tS(t3.replace(/!$/, ``), n2 ?? ``);
  } else if (t2) {
    for (let e3 of t2.says) h(e3, `info`);
    (t2.rest || e2.item) && h(t2.rest ? p(t2.rest) : z.item(e2.item), `loot`, e2.item ? { item: e2.item, qty: e2.qty } : void 0, XS[e2.i18n.k]);
  } else h(m(e2), e2.kind, e2.item ? { item: e2.item, qty: e2.qty } : void 0, e2.i18n ? XS[e2.i18n.k] : void 0);
  e2.i18n?.k.startsWith(`msg.gv.`) && Ll(e2.i18n), e2.i18n?.k === `msg.trade.done` && Jx();
}, chat: (e2) => {
  du(e2), cx(e2), e2.ch === `whisper` && e2.to && e2.from !== A.name && (U.lastFrom = e2.from), e2.ch === `system` && (e2.kind === `boss` || e2.kind === `event`) && tS(m(e2), m(e2));
}, party: (e2) => Us(e2), partyHp: (e2) => {
  let t2 = F.party;
  t2?.id === e2.id && t2.members.length === e2.hp.length && e2.hp.forEach((e3, n2) => {
    let r2 = t2.members[n2];
    r2.hp !== e3 && (r2.hp = e3);
  });
}, invite: (e2) => {
  if (e2.kind === `party` && JS(e2.from)) {
    $(`inviteReply`, { kind: `party`, from: e2.from, accept: true }), h(w(`ui.party.autoJoined`, { name: e2.from }), `info`);
    return;
  }
  if (e2.kind === `apply` && JS(e2.from)) {
    $(`inviteReply`, { kind: `apply`, from: e2.from, accept: true });
    return;
  }
  e2.kind === `summon` && wS(), Bs(e2);
}, fx: (e2) => {
  document.hidden || VS.fx(Ti(e2, nC));
}, correct: (e2) => VS.correct(e2), travel: (e2) => {
  GS(e2.map, e2.instance, ``, e2.line);
}, lines: (e2) => {
  Is(e2), Ls(M.mapId, e2.line);
}, bosses: (e2) => {
  if (Ul(e2.list), U.wantBosses) {
    U.wantBosses = false;
    for (let e3 of Gl(N())) du(e3);
  }
}, market: (e2) => Om(e2), marketPrice: (e2) => {
  Em.prices[e2.key] = e2.med ?? null;
}, mail: (e2) => km(e2), guild: (e2) => qs(e2), guilds: (e2) => Gs(e2.list), inspect: (e2) => Ws(e2), rank: (e2) => zs(e2), friends: (e2) => Hs(e2.list, e2.reqs), enemies: (e2) => Vs(e2.list), bounties: (e2) => Ys(e2.list), sworn: (e2) => Xs(e2.group), mentorBoard: (e2) => {
  F.mentorBoard = e2.list;
}, friendStatus: (e2) => Js(e2), war: (e2) => cc(e2), warPts: (e2) => te.fn?.(e2.n, `pts`, w(`ui.war.points`)), warFeed: (e2) => fc(e2), died: (e2) => {
  S.died = { ...e2, at: Date.now() };
}, tinhVuc: (e2) => oc(e2), tinhVucEnd: (e2) => yc(e2), tinhVucHall: (e2) => nc(e2), actAlert: (e2) => Nb(e2), vault: (e2) => fx(e2), vaults: (e2) => px(e2), wallet: (e2) => Gc(e2), geo: (e2) => {
  V.geoOff = e2.off, V.tradeLock = e2.trade;
}, trade: (e2) => qx(e2), shop: (e2) => qc(e2), ltExchangeInfo: (e2) => Rh(e2), ltExchange: (e2) => zh(e2), exBought: (e2) => Kc(e2), wheel: (e2) => Zc(e2), kd: (e2) => Vc(e2), kdFeed: (e2) => Hc(e2), ptDraw: (e2) => Uc(e2), ttDrawn: (e2) => Wc(e2), eventRank: (e2) => Xc(e2), raceMine: (e2) => Yc(e2), translated: (e2) => Ub(e2), eventPool: (e2) => Jc(e2), firsts: (e2) => Qc(e2), crowns: (e2) => {
  Nc.by = e2;
}, tide: (e2) => _x(e2), dmgRank: (e2) => hc(e2), contest: (e2) => Mx(e2), hoangLang: (e2) => yx(e2), thiDau: (e2) => Cx(e2), thiDauResult: (e2) => wx(e2), siege: (e2) => _c(e2), siegeHold: (e2) => mc(e2), statues: (e2) => Dx(e2.list), tongVanList: (e2) => rc(e2), tongVanHud: (e2) => vc(e2), garden: (e2) => sl(e2), gvFriends: (e2) => {
  H.friends = e2.list;
}, gvTop: (e2) => {
  H.top = e2.list;
}, tongVanResult: (e2) => sc(e2), actResult: (e2) => kx(e2), daoHoa: (e2) => Nx(e2), quiz: (e2) => Px(e2), auction: (e2) => Fx(e2), arena: (e2) => Bx(e2), cross: (e2) => {
  P.xinfo = e2;
}, crossGo: (e2) => {
  rC = true, Es(e2).catch((e3) => {
    h(e3 instanceof Error ? e3.message : String(e3), `error`), xs();
  });
}, arenaResult: (e2) => {
  Vx(e2), e2.log.length || (L.windows.arena = true);
}, payUrl: (e2) => el(e2), lfg: (e2) => Ux(e2), allies: (e2) => gd(e2), partner: (e2) => _d(e2), wedding: (e2) => vd(e2), spar: (e2) => tc(e2), afk: (e2) => Wx(e2), tuTam: (e2) => {
  e2.away && Ni(() => import("../shared/boot.v2.js").then((e3) => e3.logout()), []);
}, liveContent: (e2) => {
  Oo(e2), V.topupCurrency = Eo.currency, Yx(), `open` in e2 && ux(e2.open);
}, festival: (e2) => dd(e2), trk: (e2) => qo(e2.e, e2.p, e2) };
function aC(e2) {
  installSoulPkUi(e2);
  let t2 = Q;
  for (let [n3, r3] of Object.entries(iC)) e2.onMessage(n3, n3 === `me` || n3 === `fx` ? (e3) => {
    t2 === Q && r3(e3);
  } : (e3) => {
    t2 === Q && (jc(e3), r3(e3));
  });
  e2.onError((e3, t3) => {
    console.error(`[room ${e3}]`, t3);
  }), e2.onStateChange(() => {
    eC++;
  }), e2.reconnection.minUptime = 0, e2.reconnection.maxDelay = 3e3, e2.reconnection.maxRetries = 20;
  let n2, r2, i2 = () => {
    clearInterval(n2), n2 = void 0, r2 = void 0;
  }, a2 = bs(e2);
  e2.onDrop((t3) => {
    gs(t3), _s(), L.connection = `lost`, Ls(M.mapId, Rs.line), n2 ??= setInterval(() => {
      let t4 = e2.connection.transport.ws;
      if (t4?.readyState !== WebSocket.CONNECTING) {
        r2 = void 0;
        return;
      }
      r2 === t4 ? (r2 = void 0, e2.connection.close(4010, `reconnect timeout`)) : r2 = t4;
    }, 3e3);
  }), e2.onReconnect(() => {
    i2(), ys(true), L.connection = `ok`, W.pending && md(), Bh();
  }), e2.onLeave((t3, n3) => {
    if (i2(), a2(), !(Z.room !== e2 || Z.traveling)) {
      if (t3 === ir.CROSS) {
        n3 === `home` ? Ds() : setTimeout(() => {
          rC || xs();
        }, 3e3);
        return;
      }
      gs(t3), L.connectionMsg = t3 === ir.REPLACED || t3 === ir.BANNED || t3 === ir.REJOIN ? AS(n3 ?? ``) : ``, L.connection = t3 === ir.REPLACED ? `kicked` : t3 === ir.BANNED ? `banned` : `lost`, L.connection === `lost` ? (_s(), uC(e2.sessionId)) : ys(false);
    }
  });
}
var oC = false, sC = false, cC = () => {
  sC && (document.hidden || M.screen === `login` || M.screen === `loading`) && Cs();
}, lC = async () => {
  !sC && await Ss() && (sC = true), cC();
};
setInterval(() => void lC(), 18e4), document.addEventListener(`visibilitychange`, () => {
  document.hidden ? cC() : lC();
});
async function uC(e2) {
  if (oC) return;
  oC = true;
  let t2 = Q;
  try {
    for (let n2 = 1e3; L.connection === `lost` && t2 === Q; n2 = Math.min(n2 * 2, 4e3)) {
      if (await new Promise((e3) => setTimeout(e3, n2 * (0.5 + Math.random()))), L.connection !== `lost` || t2 !== Q) return;
      if (await fetch(new URL(`/readyz`, fs.url || location.origin), { cache: `no-store`, signal: AbortSignal.timeout(3e3) }).then((e3) => e3.ok, () => false)) {
        if (await Ss()) {
          sC = true, L.connection = `update`, cC();
          return;
        }
        try {
          await GS(M.mapId, M.instance, e2), ys(!!Z.room);
          return;
        } catch {
        }
      }
    }
  } finally {
    oC = false, ys(false);
  }
}
export { gb as $, Td as $a, Of as $i, Ag as $n, ql as $o, Am as $r, dv as $t, vx as A, mf as Aa, Ip as Ai, Qg as An, Hu as Ao, kh as Ar, Ml as As, tv as At, $b as B, af as Ba, sp as Bi, zg as Bn, xu as Bo, yh as Br, Tv as Bt, Ix as C, Sf as Ca, em as Ci, W_ as Cn, id as Co, Zh as Cr, ml as Cs, Ny as Ct, Ex as D, cf as Da, Yp as Di, D_ as Dn, ed as Do, K as Dr, pl as Ds, sv as Dt, Ox as E, _f as Ea, Jp as Ei, x_ as En, $u as Eo, Bh as Er, Pl as Es, Vy as Et, hx as F, Zd as Fa, Mp as Fi, $g as Fn, ju as Fo, fh as Fr, zc as Fs, Pv as Ft, Hb as G, Jd as Ga, Jf as Gi, Ng as Gn, vu as Go, $m as Gr, mv as Gt, zb as H, Od as Ha, np as Hi, Ig as Hn, Eu as Ho, ch as Hr, Z_ as Ht, mx as I, Dd as Ia, xp as Ii, e_ as In, Vu as Io, wh as Ir, kv as It, Fb as J, ef as Ja, ip as Ji, q as Jn, fu as Jo, Ym as Jr, Cv as Jt, jb as K, qd as Ka, Gf as Ki, c_ as Kn, U as Ko, Hm as Kr, $_ as Kt, Zb as L, Xd as La, Vp as Li, Ug as Ln, Tu as Lo, Ch as Lr, Ov as Lt, xx as M, Ud as Ma, hp as Mi, Hg as Mn, Wu as Mo, Oh as Mr, Rc as Ms, Uv as Mt, gx as N, Cd as Na, qp as Ni, Mg as Nn, Bu as No, bh as Nr, V as Ns, nv as Nt, Sx as O, gf as Oa, Dp as Oi, S_ as On, Qu as Oo, Vh as Or, Dl as Os, Sv as Ot, dx as P, jd as Pa, vp as Pi, Fg as Pn, Lu as Po, Sh as Pr, Bc as Ps, pv as Pt, nb as Q, Qd as Qa, Qf as Qi, Eg as Qn, Kl as Qo, Nm as Qr, _v as Qt, sx as R, Id as Ra, Bp as Ri, Vg as Rn, yu as Ro, _h as Rr, Dv as Rt, Ax as S, xf as Sa, $p as Si, m_ as Sn, Zu as So, $h as Sr, Ol as Ss, Iy as St, Lx as T, sf as Ta, Qp as Ti, V_ as Tn, od as To, Hh as Tr, wl as Ts, zy as Tt, Bb as U, Yd as Ua, Yf as Ui, Gg as Un, Ou as Uo, dh as Ur, lv as Ut, X as V, of as Va, Kf as Vi, Pg as Vn, Cu as Vo, sh as Vr, Ev as Vt, Vb as W, Nd as Wa, qf as Wi, J as Wn, Du as Wo, nh as Wr, Wv as Wt, Ky as X, rf as Xa, ep as Xi, wg as Xn, iu as Xo, Mm as Xr, yv as Xt, Pb as Y, nf as Ya, ap as Yi, kg as Yn, cu as Yo, Lm as Yr, vv as Yt, xb as Z, $d as Za, rp as Zi, Og as Zn, eu as Zo, Pm as Zr, fv as Zt, qx as _, Mf as _a, Sm as _i, f_ as _n, ud as _o, Gh as _r, Sl as _s, Fy as _t, Z as a, Af as aa, fm as ai, O_ as an, Pd as ao, Qh as ar, Bl as as, qy as at, Hx as b, yf as ba, am as bi, b_ as bn, pd as bo, mg as br, bl as bs, fy as bt, pS as c, Wf as ca, vm as ci, U_ as cn, zd as co, sg as cr, ul as cs, Qy as ct, oS as d, Rf as da, dm as di, F_ as dn, tf as do, lg as dr, ll as ds, Sb as dt, Ef as ea, Em as ei, Jv as en, xd as eo, eg as er, Jl as es, bb as et, uS as f, zf as fa, cm as fi, v_ as fn, hd as fo, Xh as fr, gl as fs, Cb as ft, Zx as g, Tf as ga, xm as gi, y_ as gn, fd as go, Kh as gr, Nl as gs, Ry as gt, iS as h, Vf as ha, ym as hi, T_ as hn, W as ho, Wh as hr, Al as hs, My as ht, GS as i, Df as ia, lm as ii, z_ as in, Gd as io, ag as ir, Hl as is, Tb as it, bx as j, Hd as ja, gp as ji, Kg as jn, Uu as jo, Ah as jr, il as js, ov as jt, Tx as k, vf as ka, Kp as ki, qg as kn, td as ko, Th as kr, Il as ks, xv as kt, DS as l, jf as la, wm as li, E_ as ln, Md as lo, ng as lr, dl as ls, wb as lt, $x as m, Bf as ma, gm as mi, g_ as mn, sd as mo, Yh as mr, _l as ms, Zv as mt, VS as n, kf as na, im as ni, K_ as nn, Vd as no, yg as nr, Zl as ns, sb as nt, $ as o, wf as oa, pm as oi, M_ as on, Ed as oo, rg as or, yl as os, Db as ot, eS as p, Lf as pa, um as pi, B_ as pn, cd as po, Jh as pr, Fl as ps, Xv as pt, Mb as q, Kd as qa, op as qi, Dg as qn, pu as qo, Xm as qr, bv as qt, HS as r, Nf as ra, hm as ri, J_ as rn, Rd as ro, ig as rr, Wl as rs, kb as rt, TS as s, Uf as sa, sm as si, q_ as sn, Wd as so, tg as sr, fl as ss, Eb as st, BS as t, If as ta, Dm as ti, Kv as tn, wd as to, _g as tr, Xl as ts, Gy as tt, OS as u, Pf as ua, Cm as ui, R_ as un, Ad as uo, cg as ur, H as us, mb as ut, Gx as v, Ff as va, mm as vi, A_ as vn, md as vo, qh as vr, xl as vs, ky as vt, Rx as w, Cf as wa, rm as wi, k_ as wn, ad as wo, og as wr, Tl as ws, By as wt, zx as x, bf as xa, _m as xi, h_ as xn, Xu as xo, ug as xr, vl as xs, jy as xt, Xx as y, Hf as ya, bm as yi, p_ as yn, ld as yo, hg as yr, Cl as ys, dy as yt, Qb as z, Fd as za, Rp as zi, jg as zn, Su as zo, mh as zr, wv as zt };
