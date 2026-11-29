// Thiên Kiếp Lục — src/game/network/net.js
let localTeleportTarget = null;
import { reuseInventory as localBagReuse } from "../plugins/bagPerformance.js";
import { installSoulPkUi } from "../plugins/soulPkUi.js";
import { purchaseRequestId } from "../core/shopPurchase.js";
const __vite__mapDeps = () => [];
import { $ as e, G as t, H as n, U as r, V as i, at as a, dt as o, it as s, q as c, rt as l, tt as u } from "../core/client.js";
import { t as d } from "../core/dist.js";
import { c as f, g as ee, h as te, l as ne, o as re, s as ie, u as p, v as ae, y as oe } from "../core/toastNoticeStore.js";
import { I as se, M as ce, P as le, T as ue, U as de, fn as fe, h as pe, j as me, ln as he, v as ge, w as _e, y as ve } from "../data/nguyenThan.js";
import { $c as ye, $i as be, Ar as xe, As as Se, Bf as Ce, Bh as we, Ct as Te, Cu as Ee, Df as De, Ds as Oe, Ei as ke, El as Ae, Fr as je, Gh as Me, Ia as m, Id as Ne, If as Pe, Ii as Fe, Ir as Ie, Is as Le, Ji as Re, Kf as ze, Ld as Be, Lr as Ve, Ls as He, Md as Ue, Ni as We, Of as Ge, Ot as Ke, Pc as qe, Pf as Je, Qd as Ye, Qs as h, Ri as Xe, Rr as Ze, Th as Qe, Ti as $e, Vf as et, Vp as tt, Vs as nt, Wh as rt, Wi as it, Xn as at, Yo as ot, Ys as st, Yt as ct, Zl as lt, Zn as ut, _n as dt, _o as ft, as as pt, au as mt, br as ht, bt as gt, cc as _t, da as vt, dg as yt, dr as bt, fm as xt, fr as St, h as Ct, ha as wt, hd as Tt, kf as Et, kh as Dt, kr as Ot, la as kt, m as At, ma as jt, n as Mt, no as Nt, oo as Pt, or as Ft, po as It, qr as Lt, sn as Rt, t as g, ta as zt, to as Bt, ui as Vt, uo as Ht, vt as Ut, xd as Wt, xp as Gt, xt as Kt, ya as qt, yg as Jt, yo as Yt, zf as Xt } from "../data/maps.js";
import { Di as Zt, F as Qt, Gi as $t, Hi as en, Jn as tn, Jr as nn, Or as rn, Qr as an, Rn as on, Ua as sn, Wa as cn, Wi as ln, X as un, Xo as dn, _i as fn, _o as pn, ao as mn, ct as hn, di as gn, do as _n, ui as vn } from "../data/tongVan.js";
import { $ as yn, B as bn, F as xn, I as Sn, J as Cn, K as wn, L as Tn, O as En, P as Dn, Q as On, R as kn, V as An, X as jn, Z as Mn, b as Nn, et as Pn, nt as Fn, q as In, tt as Ln, z as Rn } from "../data/contentRef.js";
import { f as zn } from "../data/tuLa.js";
import { $a as Bn, $c as Vn, $n as Hn, $r as Un, Ai as _, An as Wn, Ao as Gn, Bi as Kn, Bn as qn, Bo as Jn, Br as Yn, Ci as Xn, Cn as Zn, Do as Qn, Dr as $n, En as er, Eo as tr, Er as nr, Fl as rr, Gi as ir, Gr as ar, Hi as or, Hr as sr, Ir as cr, Jr as lr, Js as ur, Ki as dr, Kn as fr, Ll as pr, Mo as mr, Mr as hr, Nr as gr, Or as _r, Pr as vr, Ps as yr, Qn as br, Rn as xr, Sr, Ti as Cr, Tl as wr, Tn as Tr, Vi as Er, Vs as Dr, Xn as Or, Xr as kr, Ya as Ar, Yn as jr, Ys as Mr, Zn as Nr, _l as Pr, at as Fr, ba as Ir, bi as Lr, bl as Rr, c as zr, ci as Br, di as Vr, dl as Hr, ei as Ur, fc as Wr, hi as Gr, hu as Kr, ic as v, ii as qr, il as Jr, jn as Yr, jr as Xr, kl as Zr, ko as Qr, l as $r, li as ei, mi as ti, na as ni, nu as ri, o as ii, oi as ai, ol as oi, or as si, pa as ci, pi as li, qa as ui, qn as di, ra as fi, ri as pi, rl as mi, sc as hi, sr as gi, ta as _i, tc as vi, tu as yi, ua as bi, ul as xi, vi as Si, vn as Ci, wl as wi, wr as Ti, yn as Ei, zn as Di, zs as Oi } from "../data/tinhVuc.js";
import { Jn as ki, Vn as Ai, Zn as ji, b as Mi, lt as Ni, mt as Pi, x as Fi } from "../data/companion.v2.js";
import { $i as Ii, Ia as Li, Ii as Ri, Ir as zi, Ra as Bi, Ti as Vi, Wr as Hi, _a as Ui, fa as Wi, gr as Gi, ja as Ki, jr as qi, ni as Ji, oa as Yi, on as Xi, pa as Zi, ti as Qi, ua as $i } from "../data/activityDrops.js";
import { B as ea, F as ta, K as na, L as ra, M as ia, P as aa, Rt as oa, U as sa, V as ca, Y as la, c as ua, d as da, f as fa, ft as pa, g as ma, h as ha, jt as ga, m as _a, n as va, r as ya, v as ba, w as xa } from "../data/traits.js";
import { r as Sa, u as Ca } from "../data/cosmetic.js";
import { $ as wa, A as Ta, B as Ea, En as Da, Ft as Oa, Gn as ka, I as Aa, In as ja, It as Ma, Ln as Na, N as Pa, Rn as Fa, T as Ia, V as La, Zt as Ra, b as za, cn as Ba, f as Va, gn as Ha, in as Ua, j as Wa, jn as Ga, ln as Ka, nn as qa, nt as Ja, o as Ya } from "../data/liveops.js";
import { H as Xa, I as Za, L as Qa, M as $a, N as eo, P as to, W as no, i as ro } from "../data/liveContent.js";
import { c as io, o as ao } from "../data/thiDau.js";
import { O as oo, d as so, p as co, w as lo } from "../data/hoangLang.js";
import { t as uo } from "../ui/builders.js";
import { p as fo } from "../ui/lines.js";
import { _ as po, g as mo } from "../core/types.js";
import { F as ho, N as go, j as _o, k as vo, s as yo } from "../data/kyDuyen.js";
import { a as bo, d as xo, o as So, v as Co } from "./track.js";
import { n as wo, o as To } from "../data/artIndex.js";
import { s as y } from "../core/settings.js";
import { t as Eo } from "../core/preloadHelper.v3.js";
import { S as Do, T as Oo, _ as b, d as x, f as ko, l as Ao, n as jo, o as Mo, p as No, r as Po, v as S, w as Fo } from "../core/i18nTranslator.js";
import { c as C, d as Io, i as Lo, l as w, o as Ro, r as T, s as E, t as D, u as O } from "../core/gameSessionStore.js";
import { a as zo, i as k, o as Bo } from "../core/phaserSceneBridge.js";
import { a as Vo, i as Ho, n as Uo, r as Wo } from "../core/store.js";
import { a as Go, n as Ko, o as qo, s as Jo } from "./api.js";
import { a as Yo, i as Xo, o as Zo, r as Qo, s as $o } from "./connDiag.js";
import { n as es, r as ts, t as ns } from "../core/clientHotReload.js";
import { t as rs } from "../engine/warmArt.js";
import { a as A, o as is, r as as, s as os } from "../screens/LoginAndServerGateScreen.js";
import { C as ss, c as cs, g as ls, n as us, p as ds, r as fs } from "../screens/gamota.js";
import { t as ps } from "../screens/screenView.js";
import { t as ms } from "../core/art.v2.js";
import { i as hs, n as gs, t as _s } from "../hud/lines.js";
import { _ as vs, c as ys, d as bs, f as xs, g as Ss, h as Cs, m as ws, n as Ts, p as Es, s as Ds, t as Os, u as ks, v as As, y as j } from "../hud/social.js";
import { a as js, d as M, f as N, o as Ms, t as Ns, u as P } from "../core/windowManagerStore.js";
import { A as Ps, B as Fs, J as Is, K as Ls, L as Rs, R as zs, Y as Bs, _ as Vs, _t as Hs, at as Us, dt as Ws, f as Gs, h as Ks, it as qs, mt as Js, n as Ys, nt as Xs, pt as Zs, q as Qs, z as $s } from "../hud/BossDamageRankingHud.js";
import { t as F } from "../data/vietnameseDisplayNames.js";
import { a as I, n as ec, t as tc, u as nc } from "../data/shared.js";
import { a as L } from "../core/indexClient.js";
import { n as rc } from "../engine/motion.js";
import { a as ic, h as ac, t as oc } from "../hud/PartyAndTargetFramesHud.js";
import { C as sc, b as cc, n as lc } from "../ui/copy.js";
import { n as uc, t as dc } from "./colyseus.js";
import "../core/assets.js";
var fc = `tkl.raceTrackHide`;
function pc() {
  try {
    return Number(localStorage.getItem(fc) ?? 0) || 0;
  } catch {
    return 0;
  }
}
function mc(e2) {
  R.trackHide = e2;
  try {
    localStorage.setItem(fc, String(e2));
  } catch {
  }
}
var R = w(() => ({ wallet: { ...Ya }, walletLoaded: false, topupCurrency: `USD`, geoOff: [], tradeLock: void 0, shop: { buys: {}, sold: {}, loaded: false }, exBought: {}, pay: null, ranks: {}, mine: {}, mineAt: 0, trackHide: pc(), pools: {}, firsts: null, vipView: 0, topupTab: ``, welfareTab: ``, welfareGift: -1, topupView: ``, topupFund: ``, shopView: ``, shopItem: ``, wheel: { i: -1, seq: 0 }, cosView: ``, kdTab: ``, kd: { seq: 0, res: null }, kdFeed: [], ptDraw: { seq: 0, got: [] }, ttDrawn: { seq: 0, got: [], wp: 0 } })), hc = () => qa(R.wallet.topupVnd);
us(hc);
var gc = (e2, t2 = ``) => {
  R.shopView = e2, R.shopItem = t2, M(`treasure`, true);
}, _c = (e2) => {
  R.kd = { seq: R.kd.seq + 1, res: e2 };
}, vc = (e2) => {
  R.kdFeed = e2.rows;
}, yc = (e2) => {
  R.ptDraw = { seq: R.ptDraw.seq + 1, got: e2.got };
}, bc = (e2) => {
  R.ttDrawn = { seq: R.ttDrawn.seq + 1, got: e2.got, wp: e2.wp };
}, xc = (e2) => {
  R.wallet = e2, R.walletLoaded = true;
}, Sc = (e2) => {
  R.exBought[e2.ex] = e2.bought;
}, Cc = (e2) => {
  R.shop = { ...e2, loaded: true };
}, wc = (e2) => {
  Oa(e2.ev, { sum: e2.sum, heads: e2.heads }), R.pools[e2.ev] = { sum: e2.sum, heads: e2.heads };
}, Tc = (e2) => {
  R.mine = Object.fromEntries(e2.b.map((e3) => [e3.ev, e3])), R.mineAt = e2.at;
}, Ec = (e2) => {
  R.ranks[e2.ev] = { at: e2.at, rows: e2.rows, cuts: e2.cuts, n: e2.n, me: e2.me,
    scope: e2.scope, recorded: e2.recorded, r: e2.r, settled: e2.settled };
}, Dc = (e2) => {
  R.wheel = { i: e2.i, seq: R.wheel.seq + 1 };
}, Oc = (e2) => {
  R.firsts = e2;
}, kc = { popup: ``, at: 0 };
E(() => {
  kc.popup = ``;
});
function Ac(e2) {
  let t2 = new URL(e2.url, Go.url || location.origin);
  t2.pathname.startsWith(`/api/pay/`) && t2.searchParams.set(`lang`, Do.locale), e2 = { ...e2, url: t2.href }, R.pay = e2, So(`payment_step`, { step: `open_payment`, package_id: nt(R.topupCurrency).find((t3) => t3.vnd === e2.vnd)?.id, order_id: e2.order }), window.open(e2.url, `_blank`, `noopener`);
}
var jc = (e2) => {
  let t2 = Lo();
  return t2 ? Wa(t2, R.wallet, L.sec).filter((t3) => e2 === `events` ? t3.k === `event` : Ta(t3) === e2 && (e2 !== `activity` || t3.k !== `event`)) : [];
}, Mc = (e2) => {
  let t2 = a(() => jc(e2));
  return () => i(t2);
}, Nc = { welfare: Mc(`welfare`), topup: Mc(`topup`), activity: Mc(`activity`), events: Mc(`events`) }, Pc = (e2) => Nc[e2](), Fc = [[`gamotaLink`, `linked-rings`, `ui.gamota.linkTitle`, ``], [`soDuyen`, `hop-tien-binh`, `ui.win.soDuyen`, ``], [`welfare`, `red-envelope`, `ui.win.welfare`, `P`], [`activity`, `war-drum`, `ui.win.activity`, `X`], [`events`, `paper-lantern`, `ui.win.events`, ``], [`race`, `podium-winner`, `ui.win.race`, ``], [`kyDuyen`, `ky-duyen`, `ui.win.kyDuyen`, ``], [`treasure`, `treasure-pavilion`, `ui.win.treasure`, `V`], [`topup`, `tien-ngoc`, `ui.liveops.topup`, `Z`]], Ic = new class {
  #e = a(() => L.sec);
  #t = null;
  #n = a(() => {
    let e2 = i(this.#e);
    return r(() => {
      let t2 = { welfare: 0, topup: 0, activity: 0, events: 0, race: 0, kyDuyen: 0, treasure: 0, soDuyen: 0 }, n2 = Lo();
      if (n2 && yo(n2, e2) && t2.kyDuyen++, n2 && ho(n2, e2) && t2.kyDuyen++, n2) for (let r3 of Wa(n2, R.wallet, e2)) t2[r3.k === `event` ? `events` : Ta(r3)]++, r3.k === `first` && t2.soDuyen++;
      n2 && (t2.welfare += Ha(n2, e2).left);
      let r2 = this.#t;
      return r2 && Object.keys(t2).every((e3) => r2[e3] === t2[e3]) ? r2 : this.#t = t2;
    });
  });
  get count() {
    return i(this.#n);
  }
}(), z = w(() => ({ view: null, mine: null, at: 0, tab: null, pick: ``, lo: -1, sel: -1, selD: 0, friends: null, field: false, edit: null, wantEdit: 0, top: null })), Lc = (e2) => {
  e2.name === T.name && (z.mine = e2), !(Fe(D.mapId) && D.instance !== ht(e2.aid)) && (z.view = e2, z.at = O(), z.field && e2.name === T.name && Fe(D.mapId) && (z.field = false, Gc(e2)), z.wantEdit && Date.now() - z.wantEdit < 3e4 && e2.name === T.name && Fe(D.mapId) && (z.wantEdit = 0, Rc(e2)));
};
function Rc(e2 = Qc()) {
  e2 && e2.name === T.name && (z.edit = { list: o(e2.g.decor ?? []), hold: null, at: null, court: 0 }, z.sel = -1, N.windows.giaVien = false);
}
function zc() {
  return Zc() && Qc()?.name === T.name ? (Rc(), false) : (z.wantEdit = Date.now(), true);
}
var Bc = () => T.gv ? Ie(Xe(T.gv.lv), T.realm ?? 0, T.gv.ex ?? 0) : 0;
function Vc(e2) {
  let t2 = z.edit, n2 = (t2?.list ?? Qc()?.g.decor ?? []).filter((t3) => t3.id === e2).length;
  return (T.gv?.gc?.[e2] ?? 0) - n2 - +(t2?.hold?.id === e2);
}
var Hc = () => Lt(D.mapId).courts.length, Uc = (e2, t2) => ({ x: Math.round(e2 * 2) / 2, y: Math.round(t2 * 2) / 2 }), Wc = (e2) => Ve([...z.edit?.list ?? [], e2], T.gv?.gc ?? {}, Bc(), Lt(D.mapId));
function Gc(e2 = Qc()) {
  if (!e2) return;
  let t2 = O(), n2 = e2.g.plots;
  z.sel = [n2.findIndex((e3) => e3 && t2 >= e3.ripe), n2.findIndex((e3) => e3 && Ze(e3, t2)), n2.findIndex((t3, n3) => !t3 && el(e2, n3))].find((e3) => e3 >= 0) ?? 0, z.selD = 99;
}
function Kc() {
  return Zc() && Qc()?.name === T.name ? (N.windows.giaVien = false, Gc(), false) : (z.field = true, true);
}
e({ on: false });
var qc = () => true;
function Jc(e2 = `dongPhu`, t2, n2) {
  z.tab = e2, t2 && (z.pick = t2), n2 !== void 0 && (z.lo = n2), M(`giaVien`, true);
}
var Yc = (e2) => e2, Xc = () => z.mine && z.mine.name === T.name ? z.mine : null, Zc = () => Fe(D.mapId), Qc = () => {
  let e2 = z.view;
  return e2 && Zc() && D.instance === ht(e2.aid) ? e2 : null;
}, $c = (e2 = z.view) => (e2 && e2.name === T.name ? T.gv?.lv.linhDien : void 0) ?? e2?.g.lv.linhDien ?? 1;
function el(e2, t2) {
  if (e2?.g.plots[t2]) return true;
  let n2 = !!e2 && e2.name === T.name;
  return Vt(t2, $c(e2), n2 && hc() >= 4, n2 && !!T.gv?.kh);
}
var tl = (e2) => e2 < 10 ? Math.max(1, 3 * (e2 - 3)) : null, nl = Object.fromEntries(St.filter((e2) => bt[e2].role !== `sub`).map((e2) => [e2, bt[e2].role === `main` ? 3 : 1]));
function rl(e2, t2 = Xc(), n2 = 5) {
  let r2 = $c(t2), i2 = /* @__PURE__ */ new Map();
  for (let e3 of Object.keys(nl)) We(e3, r2) && i2.set(e3, C(e3));
  for (let e3 of t2?.g.plots ?? []) e3 && i2.has(e3.herb) && i2.set(e3.herb, i2.get(e3.herb) + e3.y);
  return e2.map((e3) => {
    let t3 = `huyetLinhChi`, r3 = 1 / 0;
    for (let [e4, n3] of i2) {
      let i3 = n3 / nl[e4];
      i3 < r3 && (r3 = i3, t3 = e4);
    }
    return i2.set(t3, (i2.get(t3) ?? 0) + n2), { plot: e3, herb: t3 };
  });
}
function il(e2) {
  let t2 = T.gv?.ord;
  return !t2 || t2.day !== m(e2) ? 0 : t2.list.filter((e3) => !e3.done && e3.need.every((e4) => C(e4.item) >= e4.qty)).length;
}
function al(e2) {
  let t2 = Xc();
  if (!t2 || !T.gv) return 0;
  let n2 = Ot(t2.g, T.gv, e2);
  return n2.ripe + n2.care + n2.brewDone + n2.unseen + il(e2);
}
function ol(e2, t2) {
  let n2 = Qc();
  if (!n2) return false;
  let r2 = n2.name === T.name;
  if (typeof e2 == `string`) return r2 ? (Jc(`dongPhu`, e2), true) : false;
  if (!r2 && !n2.g.plots[e2]) return N.hint = b(`ui.gv.g.empty`), true;
  let [i2, a2] = Lt(D.mapId).spots.plots[e2];
  return z.sel = e2, z.selD = Math.hypot(t2.x - i2, t2.y - a2), true;
}
var sl = (e2) => ({ ...e2, seed: 0, mc: e2.mut ? 1 : -1 }), cl = (e2) => it(sl(e2)) - (e2.stolen?.qty ?? 0);
function ll(e2) {
  let t2 = T.gv?.lv[e2] ?? 1, n2 = t2 + 1, r2 = T.realm ?? 0, i2 = ke(n2, I(T)), a2 = St.filter((e3) => bt[e3].role === `main`), o2 = Object.fromEntries(a2.map((e3) => [e3, C(e3)])), s2 = a2.reduce((e3, t3) => e3 + (o2[t3] ?? 0), 0), c2 = $e(o2, i2.herbs), l2 = xe(r2), u2 = T.linhThach ?? 0;
  return { from: t2, to: n2, cost: i2, herbs: s2, take: c2, cap: l2, lt: u2, why: t2 >= 20 ? `maxed` : n2 > l2 ? `cap` : s2 < i2.herbs ? `herbs` : u2 < i2.lt ? `lt` : `` };
}
function ul(e2, t2) {
  let n2 = new Set(T.gv?.rv ?? []);
  return !!Xc()?.g.log.some((r2) => r2.k === `steal` && r2.aid === e2.aid && r2.at + 864e5 > t2 && !n2.has(r2.at));
}
function dl(e2, t2, n2) {
  let r2 = e2.g.plots[t2] ? Yc(e2.g.plots[t2]) : null, i2 = m(n2), a2 = je(T.gv?.day, i2), o2 = e2.g.recv?.day === i2 ? e2.g.recv.n : 0, s2 = e2.guest ?? { close: true, clone: false, ownerRealm: T.realm ?? 0 }, c2 = be(r2, { now: n2, own: false, close: s2.close, clone: s2.clone, day: a2, owner: e2.aid, recv: o2 }) ?? ``, l2 = r2 && { ...r2, seed: 0, mc: e2.g.plots[t2].mut ? 1 : -1 }, u2 = zt(l2, { now: n2, born: e2.g.born, ownerHome: e2.home, thiefRealm: T.realm ?? 0, ownerRealm: s2.ownerRealm, partner: !!T.partner && T.partner === e2.name, clone: s2.clone, revenge: ul(e2, n2), day: a2, owner: e2.aid }) ?? ``;
  return s2.tour ? { care: c2 || `tour`, steal: u2 || `tour` } : { care: c2, steal: u2 };
}
var fl = (e2) => Re(sl(e2));
function pl(e2) {
  let t2 = typeof e2.p?.plot == `number` ? e2.p.plot - 1 : -1;
  e2.k === `msg.gv.thucDone` ? Bo.scene?.gardenMoment(`thuc`) : e2.k === `msg.gv.mutated` ? Bo.scene?.gardenMoment(`mut`, t2) : e2.k === `msg.gv.repelled` ? Bo.scene?.gardenMoment(`repel`, t2) : (e2.k === `msg.gv.fish.got` || e2.k === `msg.gv.fish.rare`) && Bo.scene?.gardenFishLand(e2.k === `msg.gv.fish.rare` ? `camly` : `ngu`);
}
var ml = () => ({ dead: k.action === Xn.DEAD, action: k.action, trial: !!T.trial }), hl = (e2) => ir(Er[e2], ml());
function gl(e2) {
  return A.xinfo.home && !or.test(e2) ? b(`ui.cross.closed`, { srv: A.xinfo.home }) : hl(e2) ? `` : ml().dead ? b(`ui.gate.dead`) : k.action === Xn.TRIBULATION || T.trial ? b(`ui.gate.tribulation`) : b(`ui.gate.breakthrough`);
}
var _l = (e2) => `${F.map(e2.map)} (${e2.x}, ${e2.y})`, vl = w(() => ({ list: [], loaded: false }));
function yl(e2) {
  vl.list = e2, vl.loaded = true;
}
var bl = (e2, t2) => e2.event ? e2.alive ? (e2.endsAt ?? 0) > t2 : e2.respawnAt <= t2 : e2.alive || e2.respawnAt <= t2;
function xl(e2) {
  return vl.list.filter((e3) => At[e3.id]).sort((t2, n2) => Number(n2.alive || n2.respawnAt <= e2) - Number(t2.alive || t2.respawnAt <= e2) || t2.respawnAt - n2.respawnAt).map((t2) => {
    let n2 = t2.fieldLeader?.up[0], r2 = At[t2.id], i2 = t2.fieldLeader ? n2 ? { map: t2.map, x: Math.round(n2[0]), y: Math.round(n2[1]) } : void 0 : la(t2.map, t2.id), a2 = bl(t2, e2), o2 = t2.event ? a2 ? b(`ui.boss.rising`, { time: qs(((t2.endsAt ?? e2) - e2) / 1e3) }) : b(`ui.boss.upSoon`, { time: qs((t2.respawnAt - e2) / 1e3) }) : a2 ? b(`ui.boss.aliveLower`) : b(`ui.boss.respawnIn`, { time: qs((t2.respawnAt - e2) / 1e3) });
    return { ch: `system`, from: ``, kind: `boss`, text: `${F.monster(t2.id)} (${tc(r2.level)}) — ${o2}${i2 ? ` · ${_l(i2)}` : ``}`, ...i2 ? { at: i2 } : {} };
  });
}
var Sl = { skills: { quest: `c1_nhapMon`, level: 3 }, mail: { quest: `c1_nhapMon`, level: 9 }, welfare: { quest: `c1_hocVo`, level: 9 }, topup: { quest: `c1_hocVo`, level: 9 }, soDuyen: { quest: `c1_hocVo`, level: 9 }, treasure: { quest: `c1_hocVo`, level: 9 }, bosses: { quest: `c1_huyetTinh`, level: 6 }, market: { level: pa }, companion: { level: 9 }, arena: { level: 9 }, guild: { level: 10 }, friends: { level: 10 }, activity: { level: 10 }, rank: { level: 11 }, race: { level: 11 }, events: { level: 11 }, sword: { level: 15 }, kyDuyen: { level: 15 }, thiDau: { level: io }, giaVien: { level: ut }, kyNgo: { level: 7 }, menhLuan: { level: 54 }, tinhVuc: { level: $r } }, Cl = { linhCan: { level: Rt({ realm: Array.from({ length: 99 }, (e2, t2) => t2).find((e2) => Ar(e2) > 20) ?? 1, layer: 1, tuVi: 0 }) }, congPhap: { level: en }, kinhMach: { level: 18 }, luyenThe: { level: 24 }, nguyenThan: { level: 36 }, matTich: { level: io }, daoVuc: { level: 63 }, loiKiep: { level: 72 }, tinhTu: { level: 81 }, daoQua: { level: 90 } }, wl = (e2) => {
  let t2 = Cl[e2];
  return !t2 || I(T) >= t2.level || !!t2.quest && !!T.quests?.done.includes(t2.quest);
};
function Tl(e2, t2, n2, r2) {
  let i2 = null;
  for (let t3 of e2) !n2(t3) && Number.isFinite(r2(t3)) && (i2 === null || r2(t3) < r2(i2)) && (i2 = t3);
  return e2.filter((e3) => n2(e3) || e3 === i2 || e3 === t2);
}
var El = (e2, t2) => {
  let n2 = Cl[e2];
  return !n2 || wl(e2) ? `` : n2.quest ? b(`ui.unlock.quest`, { name: t2, quest: F.quest(n2.quest) }) : b(`ui.unlock.level`, { name: t2, level: ec(n2.level) });
}, Dl = () => !!A.xinfo.home, Ol = /* @__PURE__ */ new Set([`map`, `settings`, `bosses`, `inspect`, `rank`]), kl = (e2) => Dl() && !Ol.has(e2);
function Al(e2) {
  if (kl(e2) || e2 === `soDuyen` && Ea(T)) return false;
  if (e2 === `gamotaLink`) return fs.linkGift === true && A.on && !!A.account && !A.linkGift && !ls();
  let t2 = Sl[e2];
  if (!t2 || e2 === `guild` && j.guild) return true;
  let n2 = I(T);
  return e2 === `race` && n2 >= 9 && n2 < t2.level && (Pa(_n.alchemy, L.sec) || Pa(_n.smith, L.sec)) ? true : n2 >= t2.level || !!t2.quest && !!T.quests?.done.includes(t2.quest);
}
function jl(e2) {
  if (kl(e2)) return b(`ui.cross.closed`, { srv: A.xinfo.home });
  let t2 = Sl[e2];
  if (!t2 || Al(e2)) return ``;
  let n2 = b(`ui.win.${e2}`);
  return t2.quest ? b(`ui.unlock.quest`, { name: n2, quest: F.quest(t2.quest) }) : b(`ui.unlock.level`, { name: n2, level: ec(t2.level) });
}
function Ml(e2, t2) {
  let n2 = t2 === false || N.windows[e2] ? `` : jl(e2);
  n2 ? p(n2, `info`) : M(e2, t2);
}
var Nl = () => `tkl_seen:${T.name}`, Pl = null;
function Fl() {
  let e2 = Nl();
  return Pl?.key !== e2 && (Pl = { key: e2, s: new Set(Wo(e2, [])) }), Pl.s;
}
function Il(e2) {
  let t2 = Fl();
  t2.add(e2), Vo(Nl(), [...t2]);
}
var Ll = () => T.sect, Rl = (e2, t2) => Si(e2, Ll()) === t2, zl = (e2, t2) => ti(e2, T.quests?.active[e2.id], t2, Ll());
function Bl(e2) {
  let t2 = T.quests;
  if (!t2) return { ready: [], available: [], active: [] };
  let n2 = { quests: t2, realm: T.realm ?? 0, layer: T.layer ?? 1, tuVi: 0 };
  return { ready: wr.filter((t3) => zl(t3, e2)), available: wr.filter((t3) => !Vr(t3) && Rl(t3.giver, e2) && Gr(t3, n2) === `available`), active: wr.filter((n3) => t2.active[n3.id] && !n3.autoComplete && Rl(n3.turnIn, e2) && !zl(n3, e2)) };
}
function Vl(e2) {
  let t2 = Bl(e2);
  return t2.ready.length ? `?` : t2.available.length ? `!` : t2.active.length ? `…` : ``;
}
var Hl = (e2) => e2 === `envoy` ? pr(Ll()) : rr[e2], Ul = (e2) => e2.filter((e3) => Ur(e3, Ll()).text);
function Wl(e2) {
  N.dialog = { ...e2, lines: Ul(e2.lines), index: 0 };
}
var Gl = () => ({ label: b(`ui.story.bye`), run: () => {
} });
function Kl(e2) {
  let t2 = Hl(e2);
  if (!t2) return;
  if (t2.downAfter && T.quests?.done.includes(t2.downAfter)) {
    Wl({ npc: e2, lines: [{ who: `narrator`, text: b(`ui.story.npcDead`, { name: F.npc(e2) }) }], choices: [] });
    return;
  }
  $(`talk`, { npc: e2 });
  let n2 = Bl(e2), r2 = n2.ready[0];
  if (r2) {
    let t3 = gl(`questTurnIn`);
    if (t3) return Wl({ npc: e2, lines: [...r2.complete, { who: `narrator`, text: t3 }], choices: [{ label: b(`ui.story.later`), run: () => {
    } }] });
    if (r2.pickOrigin && T.originPending) return eu(e2);
    let n3 = r2.pickOrigin && T.root?.repick !== void 0 && wl(`linhCan`) ? [{ who: `narrator`, text: b(`ui.story.rootHint`, { el: F.element(fe(T.root)) }) }] : [], i3 = !!r2.pickOrigin;
    return i3 && xo(`TUT-04`, `turnIn`, `show`, { quest_id: r2.id }), Wl({ npc: e2, lines: [...n3, ...r2.complete], choices: [{ label: b(`ui.story.turnIn`), kind: `primary`, beckon: i3, run: () => {
      i3 && xo(`TUT-04`, `turnIn`, `complete`, { quest_id: r2.id }), $(`questTurnIn`, { id: r2.id });
    } }] });
  }
  let i2 = au(e2), a2 = n2.available.length === 1 ? n2.available[0] : void 0;
  if (a2) {
    let t3 = a2;
    return Wl({ npc: e2, lines: t3.offer.length ? t3.offer : [{ who: `npc`, text: F.questSummary(t3.id) }], choices: [{ label: b(`ui.story.acceptNamed`, { name: F.quest(t3.id) }), kind: `primary`, run: () => $(`questAccept`, { id: t3.id }) }, ...i2, { label: b(`ui.story.later`), run: () => {
    } }] });
  }
  let o2 = Math.floor(Math.random() * t2.greeting.length);
  Wl({ npc: e2, lines: n2.active[0]?.progress ?? [{ who: `npc`, text: Ao(`content.npc.${e2}.greeting.${o2}`, t2.greeting[o2] ?? ``) }], choices: [...n2.available.map((t3) => ({ label: b(`ui.story.questNamed`, { name: F.quest(t3.id) }), kind: `primary`, run: () => setTimeout(() => ru(e2, t3)) })), ...i2, Gl()] });
}
var ql = ``, Jl, Yl = /* @__PURE__ */ new Set(), Xl = () => Yl.size > 1, Zl = (e2, t2 = {}) => xo(`TUT-03`, `origin`, e2, { origin_seen_count: Yl.size, ...t2 }), Ql = (e2) => ({ who: `narrator`, text: F.originLore(e2) }), $l = (e2, t2) => [{ label: b(`ui.story.originPick`, { origin: F.origin(t2) }), kind: `primary`, run: () => {
  let n2 = N.dialog;
  if (!(n2?.origin !== t2 || n2.originBusy)) {
    if (!Z.room || N.connection !== `ok`) {
      p(b(`ui.api.offline`), `error`);
      return;
    }
    n2.originBusy = true, ql = e2, clearTimeout(Jl), Jl = setTimeout(() => {
      N.dialog === n2 && (n2.originBusy = false, p(b(`ui.api.slow`), `error`));
    }, 1e4), $(`originPick`, { id: t2 });
  }
} }];
function eu(e2) {
  let t2 = dn[0];
  Yl.clear(), Yl.add(t2), Zl(`show`), Wl({ npc: e2, lines: [{ who: `npc`, text: b(`ui.story.originAsk`) }, Ql(t2)], choices: $l(e2, t2), origin: t2 });
}
function tu(e2) {
  let t2 = N.dialog;
  if (!t2?.origin || t2.originBusy) return;
  let n2 = dn[(dn.indexOf(t2.origin) + e2 + dn.length) % dn.length], r2 = t2.npc ?? `tanBa`;
  Yl.add(n2), Zl(`next`, { origin_id: n2, direction: e2 }), Wl({ npc: r2, lines: [Ql(n2)], choices: $l(r2, n2), origin: n2 });
}
function nu() {
  let e2 = ql;
  e2 && (clearTimeout(Jl), ql = ``, Zl(`complete`, { origin_id: T.origin }), N.dialog?.origin && N.dialog.npc === e2 && Kl(e2));
}
function ru(e2, t2) {
  Wl({ npc: e2, lines: t2.offer, choices: [{ label: b(`ui.story.accept`), kind: `primary`, run: () => $(`questAccept`, { id: t2.id }) }, { label: b(`ui.story.later`), run: () => {
  } }] });
}
function iu(e2) {
  Wl({ npc: e2, lines: [{ who: `npc`, text: b(`ui.sectTrial.rule`) }], choices: [{ label: b(`ui.sectTrial.leaveConfirm`, { sect: F.sect(Ll()) }), kind: `primary`, run: () => $(`eventLeave`, {}) }, { label: b(`ui.story.later`), run: () => {
  } }] });
}
function au(e2) {
  let t2 = Kr(e2), n2 = t2 ? [{ label: b(`ui.story.exchange`, { token: t2.herbs ? b(`ui.exchange.herbs`) : F.item(t2.token) }), run: () => {
    N.npc = { id: e2, kind: `exchange` };
  } }] : [];
  return [...su(e2), ...n2];
}
var ou = { sectSwap: (e2) => {
} };
function su(e2) {
  let t2 = rr[e2]?.role;
  return t2 === `sectTrial` && !g[D.mapId]?.sectTrial ? [{ label: b(`ui.story.sectTrial`), kind: `primary`, run: (e3) => ou.sectSwap(e3) }] : t2 === `shop` ? [{ label: b(`ui.story.shop`), run: () => {
    N.npc = { id: e2, kind: `shop` };
  } }] : t2 === `smith` ? [{ label: b(`ui.story.smithBuy`), run: () => {
    N.npc = { id: e2, kind: `shop` };
  } }, { label: b(`ui.story.smith`), run: () => {
    N.npc = { id: e2, kind: `smith` };
  } }] : t2 === `alchemist` ? [{ label: b(`ui.story.alchemy`), run: () => {
    N.npc = { id: e2, kind: `alchemy` };
  } }] : t2 === `teleport` ? [{ label: b(`ui.story.teleport`), run: () => {
    N.npc = { id: e2, kind: `teleport` };
  } }] : t2 === `war` ? [{ label: b(`ui.lfgGoal.war`), run: () => {
    N.npc = { id: e2, kind: `war` };
  } }] : t2 === `vault` ? [{ label: b(`ui.story.vault`), run: () => {
    N.npc = { id: e2, kind: `vault` };
  } }] : t2 === `tower` ? [{ label: b(`ui.story.tower`), run: () => {
    N.npc = { id: e2, kind: `tower` };
  } }] : t2 === `hoangLang` ? [{ label: b(`ui.story.hoangLang`), kind: `primary`, run: () => {
    N.npc = { id: e2, kind: `hoangLang` };
  } }] : t2 === `sectTrial` ? [{ label: b(`ui.story.sectTrial`), kind: `primary`, run: () => {
    N.npc = { id: e2, kind: `sectTrial` };
  } }, { label: b(`ui.sectTrial.leave`), run: () => setTimeout(() => iu(e2)) }] : t2 === `bank` ? [{ label: b(`ui.story.bank`), run: () => {
    N.npc = { id: e2, kind: `bank` };
  } }] : t2 === `wedding` ? [{ label: b(`ui.story.wedding`), kind: `primary`, run: () => {
    N.npc = { id: e2, kind: `wedding` };
  } }, { label: b(`ui.story.weddingShop`), run: () => {
    N.npc = { id: e2, kind: `shop` };
  } }] : [];
}
var cu = `moDau`, lu = wr.filter((e2) => e2.chapter === `Mở đầu`), uu = (e2) => `${e2.who}|${e2.text || e2.bySect?.thaiHu || ``}`, du = new Map(lu.flatMap((e2) => [`offer`, `complete`].filter((t2) => e2[t2].length).map((t2) => [uu(e2[t2][0]), { step: `${e2.id}_${t2}`, ref: t2 === `offer` ? e2.giver : e2.turnIn, end: uu(e2[t2].at(-1)) }]))), fu = (e2) => du.has(uu(e2)), pu = () => `tkl_tut:${T.name}`;
function mu(e2) {
  let t2 = du.get(uu(e2));
  if (!t2) return null;
  Wo(pu(), 0) || Vo(pu(), Date.now());
  let n2 = { step: t2.step, npc: Si(t2.ref, Ll()), end: t2.end, at: Date.now(), read: false };
  return So(`tutorial_step`, { tutorial_id: cu, tutorial_step: n2.step, action: `show`, chapter_id: 0, npc_id: n2.npc }), n2;
}
function hu(e2, t2) {
  So(`tutorial_step`, { tutorial_id: cu, tutorial_step: e2.step, action: t2, chapter_id: 0, npc_id: e2.npc, read_duration_sec: Math.round((Date.now() - e2.at) / 100) / 10 });
}
function gu(e2, t2 = T.quests) {
  if (!t2 || !T.name) return;
  let n2 = hv && wi[hv], r2 = n2 && t2.active[n2.id], i2 = !!n2 && (!r2 || li(n2, r2));
  i2 && gv();
  let a2 = Fl(), o2 = new Set(t2.done), s2 = e2 && new Set(e2.done), c2 = [];
  for (let n3 of wr) {
    (n3.autoAccept || Vr(n3) && e2 && !e2.active[n3.id]) && t2.active[n3.id] && !a2.has(`o:${n3.id}`) && n3.offer.length && (c2.push(...n3.offer), Il(`o:${n3.id}`));
    let r3 = o2.has(n3.id) && !!s2 && !s2.has(n3.id);
    if (r3 && f(n3.id), r3 && n3 === lu.at(-1)) {
      let e3 = Wo(pu(), 0);
      So(`tutorial_complete`, { tutorial_id: cu, completion_time_sec: e3 ? Math.round((Date.now() - e3) / 1e3) : void 0 });
    }
    n3.autoComplete && r3 && !a2.has(`c:${n3.id}`) && (c2.push(...n3.complete), Il(`c:${n3.id}`));
  }
  c2.length && (_u.push(...c2), xu(i2));
}
var _u = [], vu = () => _u.length > 0, yu;
Ro(() => {
  clearTimeout(yu), clearTimeout(Jl), ql = ``, _u = [], Pl = null;
});
var bu = () => Date.now() - k.combatAt < 2500 || k.action === `dead` || !!T.auto || z.sel >= 0 || !!N.windows.giaVien;
function xu(e2 = false) {
  if (clearTimeout(yu), !_u.length) {
    N.storyWaiting = false;
    return;
  }
  if (bu() && !e2) {
    N.storyWaiting = true, yu = setTimeout(xu, 600);
    return;
  }
  let t2 = _u;
  _u = [], N.storyWaiting = false, N.dialog ? N.dialog.lines.push(...t2) : (t2[0] === wi.p_tinhLai?.offer[0] && (N.mapTitle = null), Wl({ lines: t2, choices: [] }));
}
var Su = (e2) => {
  let t2 = an[e2].id;
  return To(`icon/eff-${t2}`) ? `eff-${t2}` : `tinh-phach-${e2}`;
}, Cu = (e2) => F.effect(an[e2].id), wu = /* @__PURE__ */ new WeakMap();
function Tu(e2) {
  let t2 = `${e2.el}|${e2.el2 ?? ``}|${e2.lv}|${e2.br}`, n2 = wu.get(e2);
  if (n2?.sig === t2) return n2.sk;
  let r2 = { ...vn(e2), icon: `skx-${an[e2.el].id}` };
  return wu.set(e2, { sig: t2, sk: r2 }), r2;
}
function Eu(e2) {
  if (e2 === `daoVuc`) return T.dv && I(T) >= 63 ? 1 : 0;
  if (bn[e2]) return jn(T, e2);
  if (xn[e2]) {
    let t2 = T.equipment?.artifact;
    return t2 && Tn(t2.id) === e2 ? Sn(t2) : 0;
  }
  return T.skills?.[e2] ?? 0;
}
var Du = (e2, t2) => {
  let n2 = xt[e2.id];
  return n2?.kind === `buff` && !n2.extend && e2.to !== `target` ? Dt(e2.durationMs, t2) : n2?.dot && e2.to === `target` ? Math.round(e2.durationMs * Ii($i(Yi(T.tamPhap)).rules)) : e2.durationMs;
};
function Ou(e2) {
  if (e2 === `daoVuc`) return T.dv ? Tu(T.dv) : void 0;
  let t2 = kn(e2);
  return t2 && bn[e2] && Mn(e2, hc()) ? On(e2) : !t2 || !Qe[e2] ? t2 : oa(Wi(ya(t2.ma && ku() ? zn(t2) : t2, va(t2, Eu(e2))), $i(Yi(T.tamPhap)).rules), T.bienThuc?.[e2]);
}
var ku = () => !!T.effects?.some((e2) => e2.id === `maThan`);
function Au(e2) {
  if (I(T) < 18) return false;
  if (!T.legend) return !e2 || Cn(e2, T.realm ?? 0);
  let t2 = T.legend.pick, n2 = Ln(T, t2) || 1;
  return e2 && e2 !== t2 ? false : n2 < Math.min(4, Fn(T.realm ?? 0)) && In(t2, C) >= wn[n2];
}
function ju(e2) {
  for (let e3 of Object.keys(N.windows)) N.windows[e3] = false;
  setTimeout(() => k.previewSkin?.(e2), 250);
}
function Mu() {
  let e2 = T.sect ? we(T.sect) : [], t2 = T.equipment?.artifact, n2 = t2 && Tn(t2.id), r2 = n2 ? xn[n2] : void 0;
  return [{ type: `basic`, skills: e2.filter((e3) => e3.basic) }, { type: `active`, skills: [...e2.filter((e3) => e3.type === `active`), ...r2 ? [r2] : []] }, { type: `ultimate`, skills: e2.filter((e3) => e3.type === `ultimate`) }, { type: `legend`, skills: An }];
}
var Nu = (e2) => b(`ui.skill.type.${e2}`), Pu = (e2) => !!xn[e2.id], Fu = (e2) => !!bn[e2.id], Iu = (e2) => Eu(e2.id), Lu = (e2) => Pu(e2) ? 5 : Fu(e2) ? Fn(T.realm ?? 0) : rt(e2, T.realm ?? 0), Ru = (e2) => Pu(e2) ? 5 : Fu(e2) ? 4 : e2.maxLevel, zu = (e2) => Fu(e2) ? Iu(e2) === 0 : !Pu(e2) && e2.unlock > I(T), Bu = (e2) => Me(e2, Iu(e2) + 1), Vu = () => T.skillFree ?? 0, Hu = () => Hi({ skills: T.skills ?? {} });
function Uu(e2) {
  return Fu(e2) ? Au(e2.id) : !Pu(e2) && !zu(e2) && Iu(e2) < Lu(e2) && Vu() >= Bu(e2);
}
var Wu = () => new Set((T.hotbar ?? []).flatMap((e2) => e2?.t === `skill` ? [e2.id] : []));
function Gu(e2) {
  return Fu(e2) ? Ku(e2)[0] : ec(e2.unlock);
}
function Ku(e2) {
  let t2 = T.legend?.pick;
  if (I(T) < 18) return [ec(18), `lock`];
  if (t2 === e2.id) return [b(`ui.skill.legendOn`), `on`];
  if (!Cn(e2.id, T.realm ?? 0)) return [b(`ui.skill.legendCharLocked`, { realm: F.realm(Rn[e2.id]) }), `lock`];
  let n2 = Ln(T, e2.id), r2 = Pn(T, Date.now()), i2 = r2 ? b(`ui.skill.legendSwapWait`, { h: Math.ceil((r2 - Date.now()) / 36e5) }) : b(t2 ? `ui.skill.legendTapSwap` : `ui.skill.legendTapPick`);
  return [n2 ? `${b(`ui.skill.legendTrained`, { n: n2 })} · ${i2}` : i2, `swap`];
}
function qu(e2, t2) {
  let n2 = e2.flatMap((e3) => e3.skills);
  return n2.find((e3) => e3.id === t2) ?? n2.find((e3) => Uu(e3) && !e3.basic) ?? n2.find((e3) => Uu(e3)) ?? n2[0];
}
function Ju(e2) {
  return { tree: (e2.some((e3) => e3.type !== `legend` && e3.skills.some(Uu)) ? Vu() : 0) + +!!Au() || void 0, tamPhap: Ui(I(T)) - Zi(Yi(T.tamPhap)) || void 0 };
}
var Yu = () => C(`tayKinhDan`);
function Xu(e2) {
  let t2 = (T.inventory ?? []).find((e3) => e3.id === `tayKinhDan`);
  t2 && e2.run(() => $(`useItem`, { uid: t2.uid }), { until: () => Hu() === 0 });
}
function Zu(e2) {
  let t2 = {};
  for (let n2 of e2) for (let e3 of n2.skills) t2[e3.id] = Iu(e3);
  return t2;
}
var Qu = (e2, t2) => e2 && Object.keys(t2).find((n2) => t2[n2] > (e2[n2] ?? 0)) || null, $u = () => ({ rows: [], total: 0, page: 0, loaded: false }), ed = w(() => ({ search: $u(), mine: $u(), mail: { unread: 0, list: [], loaded: false }, prefill: ``, sellPick: null, prices: {} }));
function td(e2, t2) {
  ed.prefill = e2, t2();
}
function nd(e2) {
  let t2 = { rows: e2.rows, total: e2.total, page: e2.page, loaded: true, busy: false };
  e2.mine === true ? ed.mine = t2 : ed.search = t2;
}
function rd(e2) {
  ed.mail.unread = e2.unread, e2.list && (ed.mail.list = e2.list, ed.mail.loaded = true, A.on && A.account && !A.linkGift && ss(e2.list) && (A.linkGift = true));
}
var id = (e2) => JSON.stringify([e2.event, e2.round, e2.action, e2.choice, e2.n, e2.session, e2.seq, e2.value]);
function ad(e2, t2, n2, r2) {
  if (e2.pending) {
    if (!e2.pendingOp || n2 - e2.pendingAt < 12e3 || id(t2) !== id(e2.pendingOp)) return null;
  } else e2.pending = r2(), e2.pendingOp = { ...t2 };
  return e2.pendingAt = n2, { ...e2.pendingOp, request: e2.pending };
}
function od(e2, t2) {
  return !e2.pending || !e2.pendingOp ? null : (e2.pendingAt = t2, { ...e2.pendingOp, request: e2.pending });
}
function sd(e2, t2) {
  return !e2.pending || t2.request !== e2.pending || t2.error === `retry` ? false : (e2.pending = ``, e2.pendingAt = 0, e2.pendingOp = null, true);
}
function cd(e2, t2) {
  return e2?.result !== void 0 && t2.result === void 0 && t2.error === void 0 ? { ...t2, request: e2.request, result: e2.result } : t2;
}
var B = w(() => ({ view: null, pending: ``, pendingAt: 0, pendingOp: null, heardResult: ``, page: `play`, goals: {}, gridDone: {}, revision: 0, resultEvent: ``, resultAction: ``, focus: ``, mini: `fish`, intro: false, choices: {} })), ld = (e2) => `festival:set:${e2}`, ud = (e2) => `festival:${e2}`;
function dd(e2 = ``) {
  Ml(`events`, true), N.windows.events && (B.focus = e2 || `hub`);
}
function fd(e2, t2 = O()) {
  let n2 = B.view, r2 = Lo();
  if (!n2?.config.enabled || !r2 || Rt(r2) < n2.config.minLevel || e2.haltAll || t2 < e2.from || t2 > e2.claimUntil) return [];
  let i2 = n2.account.rounds[e2.key], a2 = e2.event.kind === `community`, o2 = a2 ? e2.community : i2?.earned ?? 0;
  return a2 && (i2?.earned ?? 0) < 100 ? [] : e2.event.milestones.flatMap((t3, n3) => !i2?.got.includes(n3) && o2 >= (a2 ? e2.event.communityTargets[n3] ?? t3.need : t3.need) ? [n3] : []);
}
function pd(e2) {
  if (sd(B, e2), !(B.view && e2.now < B.view.now)) {
    if (`mini` in e2) {
      if (!B.view) {
        gd();
        return;
      }
      Object.assign(B.view, { now: e2.now, session: e2.session, request: e2.request, error: e2.error, result: e2.result });
    } else B.view = cd(B.view, e2);
    B.revision++;
  }
}
var md = () => !!B.pending && Date.now() - B.pendingAt < 12e3;
function hd(e2, t2 = false) {
  if (!Z.room) return false;
  let n2 = t2 ? { ...e2, request: oe() } : ad(B, e2, Date.now(), oe);
  return n2 ? ($(`festival`, n2), true) : false;
}
function gd() {
  if (!Z.room) return false;
  let e2 = od(B, Date.now());
  return e2 && $(`festival`, e2), hd({ event: `festival`, round: `festival`, action: `view` }, true);
}
function _d(e2) {
  if (ct({ realm: e2.realm ?? 0, layer: e2.layer ?? 1, tuVi: e2.tuVi ?? 0 })) {
    let t3 = e2.dq, n3 = t3?.dn ?? 0, r3 = t3?.day === m(O()) ? t3.got ?? 0 : 0, i3 = (t3?.tv ?? 0) % Ke, a3 = Math.min(1, i3 / Ke);
    return { value: a3, peak: true, ready: false, label: b(`ui.dq.bar`, { dn: x(n3), now: x(Math.floor(i3)), need: x(Ke), pct: x(Math.round(a3 * 1e3) / 10), got: r3, cap: 8 }), short: b(`ui.dq.barPct`, { dn: x(n3), pct: ko(a3 * 100) }) };
  }
  let t2 = e2.tuViReq ? Math.min(1, (e2.tuVi ?? 0) / e2.tuViReq) : 0, n2 = (e2.realm ?? 0) + 1, r2 = !!e2.canBreakthrough && !Dl(), i2 = r2 && kt(n2, O(), A.xinfo.open), a2 = r2 && !i2, o2 = i2 ? b(`ui.hotbar.sealed`, { realm: F.realm(n2) }) : a2 ? b(`ui.hotbar.breakthrough`) : b(`ui.hotbar.tuvi`, { now: x(e2.tuVi ?? 0), need: x(e2.tuViReq ?? 0), pct: ko(t2 * 100) });
  return { value: t2, peak: false, ready: a2, label: o2, short: i2 || a2 ? o2 : b(`ui.hotbar.tuviPct`, { pct: ko(t2 * 100) }) };
}
var vd = w(() => ({ allies: null, partner: null, wedding: null, view: `` })), yd = (e2) => {
  vd.allies = e2;
}, bd = (e2) => {
  vd.partner = e2;
}, xd = (e2) => {
  vd.wedding = e2;
};
function Sd(e2) {
  let t2 = e2.keys.map((t3, n3) => (e2.n[n3] ?? 0) >= sn(t3)), n2 = (t3) => !!(e2.got & 1 << t3), r2 = t2.every(Boolean), i2 = t2.filter((e3, t3) => e3 && !n2(t3)).length + (r2 && !n2(3) ? 1 : 0);
  return { ...e2, done: t2, got: n2, all: r2, ready: i2 };
}
function Cd(e2) {
  let t2 = Un(T), n2 = T.pets?.list ?? [], r2 = n2.find((e3) => e3.uid === T.pets?.out), i2 = !T.pets?.gift && t2 >= 9 || C(`thuNoan`) > 0 && n2.length < Pi(T) || !!r2 && r2.lv < t2 && C(`duongThuDan`) > 0, a2 = !!T.pets && C(yr.pet.item) >= Oi(Dr(T, `pet`)), o2 = vd.partner?.partner, s2 = false;
  if (o2) {
    let t3 = Ni({ partnerDay: T.partnerDay ?? vd.partner?.day }, m(e2)), n3 = Math.floor((e2 - o2.since) / 864e5), r3 = T.partnerMs?.got ?? 0;
    s2 = !t3.gift || !t3.done && t3.kills >= Mi.kills || Fi.some((e3, t4) => n3 >= e3.days && !(r3 & 1 << t4));
  }
  return { pet: i2, nurture: a2, partner: s2, n: +i2 + +a2 + +s2 };
}
function wd() {
  let e2 = T.sword;
  if (!e2) return { up: false, col: 0, n: 0 };
  let t2 = ji(e2.lv), n2 = Ws(T.name), r2 = C(`kiemTinh`) >= t2.kiemTinh && (T.linhThach ?? 0) >= t2.linhThach, i2 = ze.filter((t3) => !ki(e2, t3.id, n2) && C(`kiemPho_${t3.id}`) > 0).length;
  return { up: r2, col: i2, n: +r2 + i2 };
}
function Td(e2) {
  let t2 = Sd(cn({ name: T.name ?? ``, realm: T.realm ?? 0, layer: T.layer ?? 1, guildTask: T.guildTask }, e2)), n2 = j.guild, r2 = n2?.applicants.length ?? 0, i2 = !!n2 && !n2.me.signedToday;
  return { tv: t2, act: t2.ready, members: r2, sign: i2, n: n2 ? t2.ready + r2 + +i2 : 0 };
}
function Ed() {
  let e2 = T.overflow?.length ?? 0;
  return e2 && (T.inventory?.length ?? 0) < vi(T, Ua(R.wallet.topupVnd).bagSlots) ? e2 : 0;
}
var Dd = (e2) => !!e2.root && e2.root.elements.some((t2) => Bn(e2.root, t2, e2.realm ?? 0, v(e2.inventory ?? [], ui(t2)), e2.linhThach ?? 0));
function Od(e2, t2 = _d(e2).ready) {
  let n2 = e2.root;
  return { canhGioi: +t2, congPhap: Fd(e2), matTich: Pd(e2), kinhMach: Id(e2), luyenThe: Ld(e2), nguyenThan: Rd(e2), linhCan: n2 ? +(n2.repick !== void 0 || Dd(e2) || Nd(e2)) : 0, daoVuc: Md(e2), loiKiep: jd(e2), tinhTu: Ad(e2), daoQua: kd(e2) };
}
function kd(e2) {
  let t2 = Un(e2), n2 = e2.dq;
  if (t2 < 90) return 0;
  if (Bi(t2) > (n2?.pick.length ?? 0)) return 1;
  let r2 = n2?.vi ?? 0;
  return +(!!n2?.pick.length && (n2.dn ?? 0) + v(e2.inventory ?? [], `daoNguyenDan`) >= Ki(r2) && (e2.linhThach ?? 0) >= Li(r2, t2));
}
function Ad(e2) {
  let t2 = Un(e2), n2 = e2.tt;
  if (t2 < 81) return 0;
  if (Ga(n2, O())) return 1;
  let r2 = e2.inventory ?? [], i2 = n2?.luc ?? 0, a2 = Na(i2, t2);
  return Da.some((e3) => (n2?.n[e3] ?? 0) < 28) && v(r2, `tinhDang`) >= ka(ja(n2)) ? 1 : +(i2 < Fa(n2) && v(r2, `tinhTuy`) >= a2.tuy && (e2.linhThach ?? 0) >= a2.linhThach);
}
function jd(e2) {
  let t2 = Un(e2);
  if (t2 < 72) return 0;
  if (!e2.trial && Vi(e2, O())) return 1;
  let n2 = Ri(e2.lk?.tl ?? 0, t2);
  return +(v(e2.inventory ?? [], `loiTuy`) >= n2.tuy && (e2.linhThach ?? 0) >= n2.linhThach);
}
function Md(e2) {
  let t2 = Un(e2);
  if (t2 < 63) return 0;
  let n2 = e2.dv, r2 = e2.inventory ?? [];
  if (!n2 || n2.pend || n2.van.length && n2.free !== m(O())) return 1;
  if (!gn(n2)) return +(n2.br < 4 && v(r2, `daoVucChau`) >= nn[n2.br]);
  let i2 = fn(n2.lv, t2);
  return +(n2.lv < Zt(n2.br) && v(r2, `vucThach`) >= i2.stone && (e2.linhThach ?? 0) >= i2.linhThach);
}
function Nd(e2) {
  if (!e2.root || !e2.quests) return false;
  let t2 = Ir({ realm: e2.realm ?? 0, layer: e2.layer ?? 1, tuVi: 0, root: e2.root, tuLuyen: e2.tuLuyen, tower: e2.tower, quests: e2.quests });
  return t2 === null || t2 === `pick` && e2.quests.done.includes(bi[0]);
}
function Pd(e2) {
  let t2 = e2.tuLuyen?.mt ?? 0, n2 = Ji(t2 + 1);
  return +(t2 < Math.min(10, Qi(e2.realm ?? 0)) && v(e2.inventory ?? [], `matTichTrang`) >= n2.pages && (e2.linhThach ?? 0) >= n2.linhThach);
}
function Fd(e2) {
  let t2 = e2.tuLuyen?.cp, n2 = e2.inventory ?? [];
  if (!t2 || !Object.keys(t2.lv).length || Pe.some((e3) => !t2.lv[e3.id] && v(n2, et(e3.id)) > 0)) return 1;
  let r2 = ln(e2.realm ?? 0), i2 = v(n2, Xt), a2 = v(n2, Ce);
  return +t2.on.some((o2) => {
    let s2 = t2.lv[o2] ?? 0, c2 = $t(s2 + 1);
    return !!o2 && s2 < Math.min(12, r2) && i2 >= c2.kinhVan && (e2.linhThach ?? 0) >= c2.linhThach && v(n2, et(o2)) + a2 >= c2.dupes;
  });
}
function Id(e2) {
  let t2 = e2.tuLuyen?.km, n2 = e2.realm ?? 0;
  if (t2 && Jn(t2) >= 0) return 1;
  let r2 = e2.inventory ?? [], i2 = v(r2, Ge), a2 = v(r2, Et), o2 = e2.tuLuyen?.cn ?? 0;
  return (t2?.free !== m(O()) || i2 + a2) && De.some((e3, r3) => !tr(t2 ?? { n: [] }, r3, n2) && o2 >= mr(r3, t2?.n[r3] ?? 0)) ? 1 : +De.some((r3, a3) => {
    if (Qn(t2, a3, n2)) return false;
    let o3 = Qr(a3, Gn(t2, a3));
    return i2 >= o3.pills && (e2.linhThach ?? 0) >= o3.linhThach;
  });
}
function Ld(e2) {
  let t2 = e2.tuLuyen?.lt, n2 = Ne(t2, e2.realm ?? 0, Math.max(e2.tower?.solo ?? 0, e2.tower?.party ?? 0));
  if (n2 === `tc` || Ue(t2) >= 0 || t2?.pend || t2 && Ye(t2, 0) && t2.free !== m(O())) return 1;
  if (n2) return 0;
  let r2 = Be(t2?.s ?? 0);
  return +(v(e2.inventory ?? [], `yeuHuyet`) >= r2.yeuHuyet && (e2.linhThach ?? 0) >= r2.linhThach);
}
function Rd(e2) {
  let t2 = e2.tuLuyen?.nt, n2 = e2.inventory ?? [];
  if (!t2 || !Object.keys(t2.forms).length) return 1;
  let r2 = O();
  if (me(t2) >= 0 || e2.welfare && se(t2, Va(e2, r2), m(r2))) return 1;
  let i2 = v(n2, ge), a2 = v(n2, ve);
  if (pe.some((e3) => (t2.forms[e3.id] ?? 0) < 5 && i2 >= de(t2.forms[e3.id] ?? 0)) || pe.some((e3) => {
    let n3 = le(t2.forms[e3.id] ?? 0);
    return !!n3 && a2 >= n3.hon && i2 >= n3.an;
  })) return 1;
  let o2 = ue(t2.lv + 1);
  return +(t2.lv < Math.min(50, _e(e2.realm ?? 0)) && v(n2, `honTinh`) >= o2.honTinh && (e2.linhThach ?? 0) >= o2.linhThach);
}
var zd = (e2, t2) => Object.entries(Od(e2, t2)).reduce((e3, [t3, n2]) => e3 + (wl(t3) ? n2 : 0), 0);
function Bd(e2) {
  let t2 = e2?.cp, n2 = t2?.on[0], r2 = e2?.km?.n ?? [], i2 = e2?.lt?.s ?? 0, a2 = e2?.nt, o2 = a2?.on ? pe.find((e3) => e3.id === a2.on) : void 0, s2 = De.reduce((e3, t3) => e3 + t3.points.length, 0), c2 = Math.min(Wt.length - 1, Math.floor(i2 / 10)), l2 = r2.reduce((e3, t3) => e3 + t3, 0), u2 = Object.values(e2?.km?.c ?? []).reduce((e3, t3) => e3 + t3, 0), d2 = Object.values(e2?.lt?.ph ?? {}).flat().filter((e3) => e3.q >= 4).length, f2 = ce(a2).length, ee2 = i2 ? b(d2 ? `ui.char.tl.ltPh` : `ui.char.tl.lt`, { name: F.ltTrong(c2), n: i2 - c2 * 10, max: 10, top: d2 }) : b(`ui.char.tl.ltNone`);
  return { congPhap: { has: !!n2, text: n2 ? b(`ui.char.tl.cp`, { name: Je[n2] ? F.congPhap(n2) : n2, n: t2.lv[n2] ?? 0 }) : b(`ui.char.tl.cpNone`) }, matTich: { has: !!e2?.mt, text: b(`ui.char.tl.mt`, { n: e2?.mt ?? 0, max: 10 }) }, kinhMach: { has: l2 > 0, text: u2 ? b(`ui.char.tl.kmCanh`, { n: l2, max: s2, c: u2 }) : b(`ui.char.tl.km`, { n: l2, max: s2 }) }, luyenThe: { has: i2 > 0, text: ee2 }, nguyenThan: { has: !!a2?.lv, text: o2 ? b(f2 ? `ui.char.tl.ntTt` : `ui.char.tl.ntForm`, { n: a2.lv, name: F.phapTuong(o2.id), stars: a2.forms[o2.id] ?? 1, tt: f2 }) : a2 ? b(`ui.char.tl.nt`, { n: a2.lv }) : b(`ui.char.tl.ltNone`) } };
}
function Vd(e2, t2) {
  let n2 = e2.tuLuyen, r2 = Bd(n2), i2 = (e3, t3) => t3 > 0 && Number.isFinite(t3) ? Math.min(1, e3 / t3) : 1;
  switch (t2) {
    case `canhGioi`:
      return [i2(e2.layer ?? 1, 9), ec(Un(e2))];
    case `congPhap`: {
      let e3 = n2?.cp?.on[0];
      return [i2(e3 ? n2.cp.lv[e3] ?? 0 : 0, 12), r2.congPhap.text];
    }
    case `matTich`:
      return [i2(n2?.mt ?? 0, 10), r2.matTich.text];
    case `kinhMach`: {
      let e3 = (n2?.km?.n ?? []).reduce((e4, t4) => e4 + t4, 0), t3 = De.reduce((e4, t4) => e4 + t4.points.length, 0);
      return [i2(e3, t3), b(`ui.char.tl.km`, { n: e3, max: t3 })];
    }
    case `luyenThe`:
      return [i2(n2?.lt?.s ?? 0, Tt), n2?.lt?.s ?? 0 ? b(`ui.char.tl.lt`, { name: F.ltTrong(Math.min(Wt.length - 1, Math.floor((n2?.lt?.s ?? 0) / 10))), n: (n2?.lt?.s ?? 0) % 10, max: 10 }) : b(`ui.char.tl.ltNone`)];
    case `nguyenThan`:
      return [i2(n2?.nt?.lv ?? 0, 50), b(`ui.nt.lvShort`, { n: n2?.nt?.lv ?? 0 })];
    case `linhCan`: {
      let t3 = e2.root ? he(e2.root, fe(e2.root)) : 0;
      return [t3 / 100, b(`ui.root.gate.pure`, { n: t3 })];
    }
    case `daoVuc`: {
      let t3 = e2.dv;
      return [t3 ? i2(t3.lv, Zt(t3.br)) : 0, b(`ui.nt.lvShort`, { n: t3?.lv ?? 0 })];
    }
    case `loiKiep`:
      return [i2(e2.lk?.n ?? 0, 81), b(`ui.lk.kiepOf`, { n: e2.lk?.n ?? 0, max: 81 })];
    case `tinhTu`: {
      let t3 = ja(e2.tt);
      return [i2(t3, 112), b(`ui.pt.stars`, { n: t3, max: 112 })];
    }
    case `daoQua`:
      return [i2(e2.dq?.pick.length ?? 0, 9), b(`ui.dq.viN`, { n: e2.dq?.vi ?? 0 })];
  }
  return [0, ``];
}
function Hd(e2, t2) {
  c(() => {
    if (D.epoch, r(e2), !t2) return;
    let n2 = setInterval(e2, t2);
    return () => clearInterval(n2);
  });
}
var Ud = 1300, Wd = (e2) => e2 ? 2200 : 585, Gd = 0, Kd = () => Date.now() < Gd, qd = /* @__PURE__ */ new Map();
function Jd(e2) {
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
function Yd(e2) {
  let t2 = document.querySelector(`[data-unlock="${e2}"] > .gem`);
  if (t2) return Jd(t2);
  let n2 = qd.get(e2);
  return n2?.rect() ? n2 : null;
}
function Xd(e2, t2, n2, r2) {
  let i2 = e2.rect();
  if (!i2?.width || rc()) return;
  if (Gd = Math.max(Gd, Date.now() + (e2.fly ? Wd(r2) + 715 : Ud) + 450), e2.fly) {
    e2.fly(t2, n2, r2);
    return;
  }
  if (!e2.ghost) return;
  let a2 = e2.ghost(t2), o2 = document.createElement(`div`);
  o2.inert = true, o2.setAttribute(`aria-hidden`, `true`), o2.style.cssText = `position:fixed;left:${i2.left}px;top:${i2.top}px;width:${i2.width}px;height:${i2.height}px;z-index:var(--z-hud-stamp);pointer-events:none`, o2.append(a2), document.body.append(o2), a2.style.zoom = String(i2.width / (a2.offsetWidth || i2.width));
  let s2 = `translate(${innerWidth / 2 - (i2.left + i2.width / 2)}px, ${innerHeight * 0.42 - (i2.top + i2.height / 2)}px) scale(2)`;
  t2 || e2.hide(true), Co.sfx(`whoosh`), o2.animate([{ transform: `${s2} scale(0.6)`, opacity: 0, easing: `cubic-bezier(.2,1.4,.4,1)` }, { transform: s2, opacity: 1, offset: 0.18 }, { transform: s2, opacity: 1, offset: 0.45, easing: `cubic-bezier(.55,0,.35,1)` }, { transform: `none`, opacity: 1 }], Ud).finished.finally(() => {
    o2.remove(), e2.hide(false), e2.land(), Zd(e2.rect() ?? i2);
  });
}
function Zd(e2) {
  let t2 = document.createElement(`div`);
  t2.style.cssText = `position:fixed;left:${e2.left}px;top:${e2.top}px;width:${e2.width}px;height:${e2.height}px;border-radius:50%;border:3px solid var(--gold-400);z-index:var(--z-hud-stamp);pointer-events:none`, document.body.append(t2), t2.animate([{ transform: `scale(1)`, opacity: 0.9 }, { transform: `scale(1.9)`, opacity: 0 }], { duration: 560, easing: `ease-out` }).finished.finally(() => t2.remove());
}
var Qd = null;
E(() => {
  Qd = null;
});
var $d = (e2) => {
  Qd = e2;
}, ef = () => {
  let e2 = Qd;
  return Qd = null, e2;
}, tf = null;
E(() => {
  tf = null;
});
var nf = (e2, t2) => {
  tf = { group: e2, gem: t2 };
}, rf = (e2) => {
  $d(e2), tf = { group: `up`, up: `transfer` };
}, af = () => {
  let e2 = tf;
  return tf = null, e2;
}, of = () => [[`up`, b(`ui.smith.tab.upgrade`), { icon: `upgrade` }], [`craft`, b(`ui.smith.tab.craft`), { icon: `anvil-impact` }], [`socket`, b(`ui.smith.tab.socket`), { icon: `gems` }], [`salvage`, b(`ui.smith.tab.salvage`), { icon: `recycle` }], [`hoaTinh`, b(`ui.smith.tab.hoaTinh`), { icon: `flame` }]], sf = () => [[`enhance`, b(`ui.smith.tab.enhance`), { icon: `crystal-growth` }], [`refine`, b(`ui.smith.tab.refine`), { icon: `stars-stack` }], [`ascend`, b(`ui.smith.tab.ascend`), { icon: `tang-pham-thach` }], [`reforge`, b(`ui.smith.tab.reforge`), { icon: `cycle` }], [`transfer`, b(`ui.smith.tab.transfer`), { icon: `recycle` }]], cf = () => [[`set`, b(`ui.smith.socket`), { icon: `gems` }], [`socket`, b(`ui.smith.openSocketBtn`), { icon: `spade` }], [`fuse`, b(`ui.smith.tab.fuse`), { icon: `lo-dan` }]], lf = (e2, t2, n2) => e2 === `up` ? t2 : e2 === `socket` ? n2 : e2, uf = (e2) => h[e2.id]?.tier ?? 1, df = () => [...yt.map((e2) => T.equipment?.[e2]), T.equipment?.jade].filter((e2) => !!e2), ff = () => (T.inventory ?? []).filter((e2) => h[e2.id]?.kind === `gear` && !!h[e2.id]?.slot).sort((e2, t2) => uf(t2) - uf(e2) || (t2.q ?? 0) - (e2.q ?? 0));
function pf(e2, t2) {
  let n2 = h[t2.id];
  switch (e2) {
    case `enhance`:
      return (t2.plus ?? 0) >= 15 ? b(`ui.smith.maxPlus`) : ``;
    case `refine`:
      return Or(t2) ? `` : qe(t2.id) ? b(`ui.smith.jadeNoRefine`) : b(`ui.smith.refineMax`, { n: 20 });
    case `ascend`:
      return jr(t2) ? `` : qe(t2.id) ? xf() : n2?.unique ? b(`ui.smith.ascendUnique`) : n2?.fixedRarity === void 0 ? (t2.q ?? 0) < 5 ? b(`ui.smith.ascendStoneTierShort`, { tier: 10 }) : b(`ui.smith.ascendMaxShort`) : b(`ui.smith.ascendFixed`);
    case `reforge`:
      return Nr(t2) ? `` : qe(t2.id) ? b(`ui.smith.jadeNoRefine`) : n2?.unique ? b(`ui.smith.reforgeUnique`) : b(`ui.smith.reforgeNone`);
    case `transfer`:
      return t2.aff?.length && !n2?.unique && !qe(t2.id) ? `` : b(`ui.smith.transfer.none`);
    case `socket`:
      return Jr(t2) ? `` : qe(t2.id) ? b(`ui.smith.jadeNoRefine`) : b(`ui.smith.allSocketsShort`);
    default:
      return ``;
  }
}
function mf(e2, t2) {
  let n2 = (e3, t3, n3, r2) => ({ group: e3, sub: t3, label: b(`ui.smith.nextJob`, { job: n3 }), icon: r2 });
  if (!(t2 && qe(t2.id))) {
    if (e2 === `enhance`) return n2(`up`, `refine`, b(`ui.smith.tab.refine`), `sparkles`);
    if (e2 === `refine`) return n2(`up`, `ascend`, b(`ui.smith.tab.ascend`), `upgrade`);
    if (e2 === `ascend` && t2 && Nr(t2)) return n2(`up`, `reforge`, b(`ui.smith.tab.reforge`), `cycle`);
    if (e2 === `socket`) return n2(`socket`, `set`, b(`ui.smith.socket`), `gems`);
    if (e2 === `set`) return t2 && Jr(t2) ? n2(`socket`, `socket`, b(`ui.smith.openSocketBtn`), `anvil-impact`) : void 0;
  }
}
function hf(e2, t2) {
  let n2 = !!t2 && Or(t2) && Sr(t2).mat === `thanHoaTinh`;
  return e2 === `enhance` ? [[`upgrade`, b(`ui.smith.enhancePerLevel`, { pct: Math.round((Jt(1) - 1) * 100) })], [h.hoPhuThach?.icon ?? `anvil-impact`, b(`ui.smith.enhanceDrop`, { n: 7, item: { $: `item`, id: `hoPhuThach` } })], [`recycle`, b(`ui.smith.inheritRule`, { pct: Math.round(Tr * 100) })]] : e2 === `refine` ? [[`sparkles`, n2 ? b(`ui.smith.refineHiPerStar`, { pct: Math.round(Mr * 100), from: 10 }) : b(`ui.smith.refinePerStar`, { pct: Math.round(ur * 100) })], [`anvil-impact`, b(`ui.smith.refineFail`)], [h.honNguyenThach?.icon ?? `gems`, b(`ui.smith.refineSource`, { item: F.item(Zn) })]] : e2 === `ascend` ? [[`anvil-impact`, b(`ui.smith.openSocketFail`)], [h.thangPhamThach?.icon ?? `upgrade`, b(`ui.smith.ascendStoneRule`, { item: { $: `item`, id: xr }, tier: 10, a: Math.round(Ci.from[0] * 100), b: Math.round(Ci.from[1] * 100), c: Math.round(Ci.to[0] * 100), d: Math.round(Ci.to[1] * 100) })], [`recycle`, b(`ui.smith.ascendKeepNote`)]] : [[`cycle`, b(`ui.smith.reforgeHint`)], [h.thienDaoTinh?.icon ?? `gems`, b(`ui.smith.rfRule`, { a: { $: `item`, id: Ei }, b: { $: `item`, id: qn }, c: { $: `item`, id: `taiTaoTinh` }, lo: Math.round(Yr.basic[1] * 100), floor: Math.round(Yr.hq[0] * 100), hi: Math.round(Yr.hq[1] * 100), top: Math.round(Wn * 100), jade: Math.round(er * 100) })], [`gems`, b(`ui.smith.reforgeCostNote`)]];
}
var gf = (e2) => {
  let t2 = h[e2.id];
  return `${t2.unique ? b(`ui.smith.unique`) : b(`ui.smith.rarityOf`, { name: F.rarity(e2.q ?? 0) })} · ${b(`ui.smith.tier`, { n: t2.tier ?? 1 })}${e2.rf ? ` · ${b(`ui.smith.reforgedTimes`, { n: e2.rf })}` : ``}`;
}, _f = (e2) => `${F.item(e2.id)}${e2.plus ? ` +${e2.plus}` : ``}${e2.star ? ` ★${e2.star}` : ``}`, vf = (e2, t2) => e2 === `enhance` ? (t2.plus ?? 0) < 15 : e2 === `refine` ? Or(t2) : e2 === `ascend` ? jr(t2) : e2 === `socket` ? Jr(t2) : Nr(t2);
function yf(e2, t2, n2, r2 = false) {
  if (!vf(e2, t2)) return null;
  let i2 = T.inventory ?? [], a2 = ye(t2.q ?? 0), o2 = t2.plus ?? 0, s2 = h[t2.id], c2 = v(i2, `taiTaoTinh`), l2 = v(i2, `cuongHoaThach`), u2 = v(i2, `hoPhuThach`), d2 = (e3) => ({ ...t2, uid: `${t2.uid}-next`, ...e3 });
  if (e2 === `enhance`) {
    let e3 = Hn(o2, s2.tier ?? 1);
    return { mats: [[`cuongHoaThach`, l2, e3.stones], ...o2 >= 7 && n2 ? [[`hoPhuThach`, u2, 1]] : []], lt: e3.linhThach, rate: st[o2] ?? 0, to: d2({ plus: o2 + 1 }), a: `+${o2}`, b: `+${o2 + 1}`, cb: a2.color };
  }
  if (e2 === `refine`) {
    let e3 = Sr(t2), n3 = t2.star ?? 0;
    return { mats: [[e3.mat, v(i2, e3.mat), e3.stones]], lt: e3.linhThach, rate: Ti(t2), to: d2({ star: n3 + 1 }), a: `★${n3}`, b: `★${n3 + 1}`, cb: a2.color };
  }
  if (e2 === `ascend`) {
    let e3 = fr(t2), n3 = t2.q ?? 0, r3 = Math.min(5, n3 + 1);
    return { mats: n3 >= 3 ? [[xr, v(i2, xr), e3.thangPham]] : [[`taiTaoTinh`, c2, e3.essence], [`cuongHoaThach`, l2, e3.stones]], lt: e3.linhThach, rate: di(t2), to: d2({ q: r3 }), a: F.rarity(n3), b: F.rarity(r3), cb: ye(r3).color };
  }
  if (e2 === `socket`) {
    let e3 = Pr(t2), n3 = t2.sock ?? [], r3 = Hr(t2);
    return { mats: [[`taiTaoTinh`, c2, e3.essence]], lt: e3.linhThach, rate: Rr(t2), to: d2({ sock: [...n3, ``] }), a: `${n3.length}/${r3}`, b: `${n3.length + 1}/${r3}`, cb: a2.color };
  }
  if (_r(t2)) {
    let e3 = $n(t2);
    return { mats: [[qn, v(i2, qn), e3.thienDao]], lt: e3.linhThach, rate: 1, to: t2, a: ``, b: ``, cb: a2.color };
  }
  let f2 = nr(t2, r2);
  return { mats: [...f2.essence ? [[`taiTaoTinh`, c2, f2.essence]] : [], ...f2.canKhon ? [[Ei, v(i2, Ei), f2.canKhon]] : []], lt: f2.linhThach, rate: 1, to: t2, a: ``, b: ``, cb: a2.color };
}
function bf(e2) {
  let t2 = gl(`enhance`);
  if (t2) return t2;
  if (!e2) return ``;
  for (let [t3, n2, r2] of e2.mats) if (n2 < r2) return b(`ui.smith.craft.why.mats`, { item: { $: `item`, id: t3 }, qty: r2 - n2 });
  return (T.linhThach ?? 0) < e2.lt ? b(`ui.smith.craft.why.money`) : ``;
}
var xf = () => {
  let [e2, t2] = Object.entries(_t);
  return b(`ui.smith.ascendJade`, { a: e2?.[0] ?? ``, qa: F.rarity(e2?.[1] ?? 0), b: t2?.[0] ?? ``, qb: F.rarity(t2?.[1] ?? 0) });
};
function Sf(e2, t2) {
  let n2 = h[t2.id];
  return e2 === `enhance` ? b(`ui.smith.maxPlus`) : qe(t2.id) && e2 !== `ascend` && e2 !== `reforge` ? b(`ui.smith.jadeNoRefine`) : e2 === `refine` ? b(`ui.smith.refineMax`, { n: 20 }) : e2 === `ascend` ? qe(t2.id) ? xf() : n2.unique ? b(`ui.smith.ascendUnique`) : n2.fixedRarity === void 0 ? (t2.q ?? 0) < 5 ? b(`ui.smith.ascendStoneTier`, { item: { $: `item`, id: xr }, tier: 10 }) : b(`ui.smith.ascendMax`, { name: F.rarity(t2.q ?? 0), max: F.rarity(5) }) : b(`ui.smith.ascendFixed`) : e2 === `socket` ? b(`ui.smith.allSockets`, { n: Hr(t2) }) : n2.unique ? b(`ui.smith.reforgeUnique`) : b(`ui.smith.reforgeNone`);
}
var Cf = { enhance: [`anvil-impact`, `ui.smith.enhance`], refine: [`sparkles`, `ui.smith.refine`], ascend: [`upgrade`, `ui.smith.ascend`], socket: [`anvil-impact`, `ui.smith.openSocketBtn`], reforge: [`cycle`, `ui.smith.reforge`] }, wf = { enhance: `enhance`, refine: `refine`, ascend: `ascend`, socket: `socketOpen` }, Tf = (e2, t2) => ({ uid: t2.uid, mode: e2, plus: t2.plus ?? 0, q: t2.q ?? 0, socks: t2.sock?.length ?? 0, star: t2.star ?? 0, money: T.linhThach ?? 0, wards: C(`hoPhuThach`) });
function Ef(e2) {
  if ((T.linhThach ?? 0) >= e2.money) return null;
  let t2 = [...Object.values(T.equipment ?? {}), ...T.inventory ?? []].find((t3) => t3?.uid === e2.uid);
  if (!t2) return;
  let n2 = t2.plus ?? 0, r2 = t2.q ?? 0, i2 = C(`hoPhuThach`), a2 = e2.mode === `enhance` ? n2 > e2.plus : e2.mode === `ascend` ? r2 > e2.q : e2.mode === `refine` ? (t2.star ?? 0) > e2.star : (t2.sock?.length ?? 0) > e2.socks;
  return { ok: a2, sub: e2.mode === `enhance` ? a2 ? `+${n2}` : n2 < e2.plus ? b(`ui.smith.stamp.down`, { n: n2 }) : i2 < e2.wards ? b(`ui.smith.stamp.saved`) : `` : e2.mode === `ascend` && a2 ? F.rarity(r2) : e2.mode === `refine` && a2 ? `★${t2.star}` : ``, ...a2 && e2.mode === `ascend` ? { wave: ye(r2).color } : {} };
}
var Df = (e2) => T.rfPend && T.rfPend.uid === e2.uid && e2.aff?.[T.rfPend.line] ? T.rfPend : null, Of = (e2) => T.rfPend && T.rfPend.uid !== e2.uid ? [...Object.values(T.equipment ?? {}), ...T.inventory ?? []].find((e3) => e3?.uid === T.rfPend.uid) ?? void 0 : void 0;
function kf(e2) {
  let t2 = Lo(), n2 = Df(e2), r2 = qe(e2.id) ? `jade` : h[e2.id]?.slot;
  if (!t2 || !n2 || !r2 || !e2.aff) return 0;
  let i2 = e2.aff.map((e3, t3) => t3 === n2.line ? n2.aff : e3), a2 = (e3) => zi({ ...t2, equipment: { ...t2.equipment, [r2]: e3 } });
  return Math.round(a2({ ...e2, aff: i2 }) - a2(e2));
}
var Af = (e2, t2) => {
  let n2 = Wr(e2), r2 = Wr(t2);
  return Object.keys(h[e2.id]?.base ?? {}).map((e3) => ({ k: e3, a: n2[e3] ?? 0, b: r2[e3] ?? 0 })).filter((e3) => e3.a !== e3.b);
};
function jf() {
  let e2 = /* @__PURE__ */ new Map();
  for (let t2 of T.inventory ?? []) h[t2.id]?.gem && e2.set(t2.id, (e2.get(t2.id) ?? 0) + t2.qty);
  return [...e2].sort(([e3], [t2]) => e3.localeCompare(t2));
}
function Mf(e2) {
  let t2 = I(T), n2 = T.linhThach ?? 0, r2 = jf().filter(([e3]) => mi(e3)), i2 = r2.find(([t3]) => t3 === e2) ?? r2.find(([e3, n3]) => n3 >= oi(e3, t2).need) ?? r2[0], a2 = i2 ? oi(i2[0], t2) : null, o2 = C(Vn), s2 = i2 && a2 ? Math.min(Math.floor(i2[1] / a2.need), a2.linhThach ? Math.floor(n2 / a2.linhThach) : 1 / 0, a2.cat ? Math.floor(o2 / a2.cat) : 1 / 0) : 0, c2 = gl(`enhance`);
  return { fusable: r2, fz: i2, fc: a2, hm: o2, max: s2, why: c2 || (!i2 || !a2 ? b(`ui.smith.fusePick`) : i2[1] < a2.need ? b(`ui.smith.craft.why.mats`, { item: { $: `item`, id: i2[0] }, qty: a2.need - i2[1] }) : o2 < a2.cat ? b(`ui.smith.craft.why.mats`, { item: { $: `item`, id: Vn }, qty: a2.cat - o2 }) : n2 < a2.linhThach ? b(`ui.smith.craft.why.money`) : ``), lvl: t2, lock: c2 };
}
var Nf = (e2) => e2.locked ? b(`ui.smith.salvage.locked`) : qe(e2.id) ? b(`ui.smith.salvage.jade`) : br(e2) ? `` : b(`ui.smith.salvage.shop`), Pf = (e2) => {
  let t2 = e2.reduce((e3, t3) => {
    let n3 = cr(t3);
    return { essence: e3.essence + n3.essence, stones: e3.stones + n3.stones, hn: e3.hn + n3.honNguyen, th: e3.th + n3.thanHoa, tinh: e3.tinh + n3.tinh, gems: [...e3.gems, ...xi(t3)] };
  }, { essence: 0, stones: 0, hn: 0, th: 0, tinh: 0, gems: [] }), n2 = Lo();
  return n2 ? { ...t2, essence: gr(t2.essence, Xr(n2, O()).n, hr(Rt(n2))) } : t2;
}, Ff = (e2) => {
  let t2 = Lo();
  if (!t2) return ``;
  let n2 = Xr(t2, O()).n, r2 = hr(Rt(t2));
  return n2 + e2.reduce((e3, t3) => e3 + cr(t3).essence, 0) > r2 ? b(`ui.smith.salvage.dayCap`, { got: Math.min(n2, r2), cap: r2 }) : ``;
}, If = (e2) => ({ items: [{ id: `taiTaoTinh`, qty: e2.essence }, ...e2.stones ? [{ id: `cuongHoaThach`, qty: e2.stones }] : [], ...e2.hn ? [{ id: Zn, qty: e2.hn }] : [], ...e2.th ? [{ id: Di, qty: e2.th, bound: true }] : [], ...e2.tinh ? [{ id: tt, qty: e2.tinh }] : [], ...[...new Set(e2.gems)].map((t2) => ({ id: t2, qty: e2.gems.filter((e3) => e3 === t2).length }))] }), Lf = (e2) => {
  let t2 = Lo();
  return vr(e2, t2 ? Rt(t2) : 0, (e3) => t2 ? En(t2, Yn(e3), O()) : 0);
};
function Rf(e2) {
  let t2 = Lo();
  if (!t2) return [];
  let n2 = zi(t2);
  return e2.filter((e3) => {
    let r2 = h[e3.id];
    return Nf(e3) || !r2?.slot || (e3.plus ?? 0) > 0 || (e3.star ?? 0) > 0 ? false : r2.sect && r2.sect !== T.sect ? true : !!t2.equipment?.[r2.slot] && zi({ ...t2, equipment: { ...t2.equipment, [r2.slot]: e3 } }) < n2;
  });
}
function zf(e2, t2) {
  return t2.flatMap((t3) => si(t3, e2) ? si(e2, t3) ? [] : [{ o: t3, from: e2, to: t3, give: true }] : [{ o: t3, from: t3, to: e2, give: false }]).map((e3) => ({ ...e3, plus: gi(e3.from.plus ?? 0, uf(e3.from), uf(e3.to)), bind: e3.to.bound ? `` : b(`ui.smith.inheritBinds`, { item: F.item(e3.to.id) }) }));
}
var Bf = (e2) => `${b(`ui.smith.tier`, { n: uf(e2.o) })} · ${e2.give ? b(`ui.smith.inheritTo`, { plus: e2.plus, item: F.item(e2.from.id) }) : b(`ui.smith.inheritFrom`, { plus: e2.from.plus ?? 0, item: F.item(e2.to.id) })}`;
async function Vf() {
  try {
    let e2 = await fetch(`${Go.url}/api/notices`, { signal: AbortSignal.timeout(6e3) }), t2 = e2.ok ? await e2.json() : {};
    return Array.isArray(t2.list) ? t2.list : [];
  } catch {
    return [];
  }
}
function Hf(e2) {
  let t2 = e2.deal && Nt[e2.deal.id], n2 = t2 && !t2.name && t2.give.items?.length === 1 && !t2.give.khoa && !t2.give.linhThach ? t2.give.items[0] : void 0, r2 = e2.deal && t2 ? { ...e2.deal, name: t2.name ? No({ $: `shop`, id: t2.id }) : n2 ? `${F.item(n2.id)}${n2.qty > 1 ? ` ×${x(n2.qty)}` : ``}` : e2.deal.name } : e2.deal;
  if (!e2.auto) return r2 === e2.deal ? e2 : { ...e2, deal: r2 };
  if (e2.fest) return { ...e2, deal: r2, title: Uf(e2.fest, `name`, e2.title), body: Uf(e2.fest, `desc`, e2.body) };
  let i2 = e2.races ? [b(`ui.notice.raceBody`), ...e2.races.map((e3) => `- ${F.event(e3)}`)].join(`
`) : e2.event ? F.eventDesc(e2.event) : e2.body;
  return { ...e2, deal: r2, title: e2.races ? b(`ui.notice.raceTitle`) : e2.event ? F.event(e2.event) : e2.title, body: i2 };
}
function Uf(e2, t2, n2) {
  let r2 = no.events.find((t3) => t3.id === e2)?.[t2];
  return r2 !== void 0 && (t2 === `name` ? r2.slice(0, 30) : r2) === n2 ? Ao(`content.festival.${e2}.${t2}`, n2) : n2;
}
var Wf = (e2) => {
  let [t2 = ``, n2 = ``] = e2.split(` `), [, r2, i2] = t2.split(`-`);
  return `${i2}/${r2} ${n2}`;
}, Gf = (e2) => e2.from && e2.to ? b(`ui.notice.span`, { from: Wf(e2.from), to: Wf(e2.to) }) : e2.from ? b(`ui.notice.from`, { from: Wf(e2.from) }) : e2.to ? b(`ui.notice.until`, { to: Wf(e2.to) }) : ``, V = e({ all: null, done: false, off: false, board: false, auto: false, pick: `` }), Kf = V, qf = false;
E(() => {
  V.all = null, V.done = false, V.board = false, V.auto = false, V.pick = ``, qf = false;
});
function Jf() {
  V.board = true, Vf().then((e2) => {
    e2.length && (V.all = e2), V.board && Yf(`show`, `settings`);
  });
}
function Yf(e2, t2, n2) {
  let r2 = Qf();
  So(`popup_action`, { popup_type: `pack`, popup_id: r2?.id, action: e2, trigger_source: t2, package_id: n2 ?? r2?.deal?.id });
}
function Xf(e2) {
  let t2 = Nt[e2], n2 = R.shop;
  return !t2 || !n2.loaded || t2.unlimited ? false : (n2.buys[e2] ?? 0) >= Ma(t2, hc()) || !!t2.stock && (n2.sold[e2] ?? 0) >= t2.stock.n;
}
var Zf = () => (V.all ?? []).map((e2) => e2.deal && Xf(e2.deal.id) ? { ...e2, deal: void 0 } : e2), Qf = (e2 = Zf()) => e2.find((e3) => e3.id === V.pick) ?? e2[0];
function $f(e2) {
  if (V.board || V.off || !T.quests || N.dialog || N.npc || ap.open || U.open) return;
  let t2 = g[D.mapId];
  if (!t2 || t2.vault || t2.war || t2.instanced || Object.values(N.windows).some(Boolean) || !Al(`events`)) return;
  if (!V.all) {
    qf || (qf = true, Vf().then((e3) => {
      V.all = e3;
    }));
    return;
  }
  if (V.done) return;
  let n2 = V.all.find((e3) => e3.popup);
  if (n2) {
    if (bu()) return setTimeout(e2, 600);
    V.pick = n2.id, V.auto = V.board = true, Yf(`show`, `login_daily`);
  }
}
var ep = () => V.board || !V.off && !V.done && (!V.all || V.all.some((e2) => e2.popup)), tp = () => V.board;
function np() {
  V.board && Yf(`close`), V.auto && (V.done = true), V.auto = V.board = false;
}
function rp(e2, t2) {
  if (np(), e2 === `events` || t2 && (e2 === `activity` || e2 === `topup` || e2 === `treasure`)) {
    dd(t2);
    return;
  }
  e2 && Ml(e2, true);
}
function ip(e2) {
  Yf(`click`, void 0, e2.id), R.shopView = e2.tab, rp(`treasure`);
}
var ap = e({ open: false });
E(() => {
  ap.open = false;
});
function op() {
  if (tp() || N.dialog || N.npc || Object.values(N.windows).some(Boolean)) return `no`;
  if (vu()) return `wait`;
  let e2 = g[D.mapId];
  if (!e2 || e2.vault || e2.war || e2.instanced) return `no`;
  let t2 = !!(k.target?.boss || k.target?.foe || k.mech);
  return k.action === `dead` || (!T.auto || t2) && Date.now() - k.combatAt < 2500 ? `wait` : `ok`;
}
var sp = () => `btPill:${T.name}`;
function cp(e2) {
  if (ap.open || !T.name || T.realm || (T.layer ?? 0) < 9 || !T.quests?.active.c1_trucCoDan || Uo(sp()) === `1`) return;
  let t2 = op();
  if (t2 === `wait`) return setTimeout(e2, 600);
  t2 === `ok` && (ap.open = true, Ho(sp(), `1`));
}
function lp() {
  ap.open = false;
}
function up() {
  lp(), Iv(`danSu`);
}
var dp = 4e3, fp = 280, pp = w(() => ({ open: null })), mp = null, hp, gp = 0;
E(() => {
  mp = null, clearTimeout(hp), hp = void 0;
});
function _p(e2, t2 = ``) {
  clearTimeout(hp), hp = void 0, mp = null, e2.length && (pp.open = { id: ++gp, title: t2, gains: e2 }, Co.sfx(`claim`));
}
function vp() {
  let e2 = /* @__PURE__ */ new Map();
  for (let t2 of T.inventory ?? []) e2.set(t2.uid, (e2.get(t2.uid) ?? 0) + t2.qty);
  return { bag: e2, lt: T.linhThach ?? 0, ngoc: R.wallet.ngoc, khoa: R.wallet.khoa };
}
function yp(e2 = ``, t2 = `claim`, n2 = 0, r2) {
  clearTimeout(hp), hp = void 0, mp = { title: e2, sfx: t2, snap: vp(), until: Date.now() + dp + n2, notBefore: Date.now() + n2, expect: r2 };
}
function bp() {
  if (mp) {
    if (Date.now() > mp.until) {
      mp = null;
      return;
    }
    hp === void 0 && (hp = setTimeout(xp, Math.max(fp, mp.notBefore - Date.now())));
  }
}
function xp() {
  hp = void 0;
  let e2 = mp;
  if (!e2) return;
  let t2 = vp(), n2 = [];
  for (let t3 of T.inventory ?? []) {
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
  r2.length && (mp = null, pp.open = { id: ++gp, title: e2.title, gains: r2 }, Co.sfx(e2.sfx));
}
function Sp() {
  pp.open = null;
}
function Cp() {
  return t(() => {
    c(() => {
      T.inventory?.reduce((e2, t2) => e2 + t2.qty, T.inventory.length), T.linhThach, R.wallet.ngoc, R.wallet.khoa, bp();
    });
  });
}
var wp = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i, Tp = (e2, t2) => `tkl_lt_exchange:${encodeURIComponent(e2)}:${t2}`;
function Ep(e2) {
  if (!e2) return null;
  try {
    let t2 = JSON.parse(e2);
    return t2 && typeof t2.requestId == `string` && wp.test(t2.requestId) && (t2.pay === `ngoc` || t2.pay === `khoa`) ? { requestId: t2.requestId, pay: t2.pay } : null;
  } catch {
    return null;
  }
}
function Dp(e2, t2) {
  return e2?.requestId === t2.requestId && (t2.status === `ok` || t2.status === `error`) ? null : e2;
}
function Op(e2, t2) {
  return !e2 || e2.aid !== t2.aid ? t2 : t2.day < e2.day ? e2 : t2.day === e2.day && t2.used < e2.used ? { ...t2, used: e2.used } : t2;
}
var H = w(() => ({ view: null, result: null, pending: null, pendingAt: 0, revision: 0, focus: false, scope: `` })), kp = () => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};
function Ap(e2) {
  let t2 = Tp(Go.sid || Go.url || location.origin, e2.aid);
  if (t2 !== H.scope) {
    H.scope = t2, H.view = null, H.result = null;
    try {
      H.pending = Ep(kp()?.getItem(H.scope) ?? null);
    } catch {
      H.pending = null;
    }
    H.pendingAt = 0;
  }
  H.view = Op(H.view, e2);
}
function jp(e2) {
  if (e2.enabled === false) {
    H.view = null;
    return;
  }
  Ap(e2), H.pending && Date.now() - H.pendingAt >= 1e3 && Pp();
}
function Mp(e2) {
  if (e2.state && Ap(e2.state), e2.requestId === H.pending?.requestId) {
    if (e2.status === `ok` && e2.result) {
      let t2 = H.result?.requestId !== e2.requestId;
      H.result = e2.result, t2 && _p([{ cur: `linhThach`, qty: e2.result.total }], b(`ui.ltExchange.received`, { n: x(e2.result.total), mult: x(e2.result.mult / 100) }));
    }
    if (H.pending = Dp(H.pending, e2), !H.pending) try {
      kp()?.removeItem(H.scope);
    } catch {
    }
    H.revision++;
  }
}
var Np = () => {
  Z.room && $(`ltExchangeInfo`, {});
};
function Pp() {
  let e2 = H.pending;
  return !Z.room || !e2 ? false : (H.pendingAt = Date.now(), $(`ltExchange`, { ...e2 }), true);
}
function Fp(e2) {
  if (!Z.room || !H.view || H.pending || !H.scope) return false;
  let t2 = { requestId: oe(), pay: e2 };
  try {
    let e3 = kp();
    if (!e3) throw Error(`storage unavailable`);
    e3.setItem(H.scope, JSON.stringify(t2));
  } catch {
    return p(b(`ui.ltExchange.storage`), `error`), false;
  }
  return H.pending = t2, Pp();
}
var Ip = (e2) => b(`ui.topup.vnd`, { n: x(e2) }), Lp = () => nt(R.topupCurrency), Rp = () => Le(R.topupCurrency), zp = (e2) => R.topupCurrency === `USD` && e2.usdCents !== void 0 ? `$${(e2.usdCents / 100).toFixed(2)}` : Ip(e2.vnd), Bp = (e2) => {
  let t2 = Lp().find((t3) => t3.vnd === e2);
  return t2 ? zp(t2) : Ip(e2);
}, Vp = (e2) => b(`ui.topup.ngoc`, { n: x(Ba(e2)) }), Hp = (e2) => b(`ui.topup.phieuN`, { n: x(Ka(e2)) }), Up = (e2) => Ra(e2, R.wallet.firstPkgs), Wp = (e2, t2) => 1 + Math.round(e2 * 4 / Math.max(1, t2 - 1)), Gp = () => [...Rp(), ...qp].reduce((e2, t2) => {
  let n2 = (e3) => (Up(e3).ngoc + Up(e3).khoa + (e3.cardDays ?? 0) * 100) / e3.phieu;
  return !e2 || n2(t2) > n2(e2) ? t2 : e2;
}, null)?.id, Kp = () => R.topupCurrency === `USD` ? `p250` : `p100`, qp = Oe.filter((e2) => e2.cardDays || e2.life), Jp = (e2) => e2.ngoc + (e2.cardDays ?? 0) * 100, Yp = (e2) => e2 > 0 ? Lp().find((t2) => t2.phieu >= e2)?.id : void 0, Xp = new ac(), Zp = (e2, t2) => {
  const requestId = purchaseRequestId();
  return Xp.run(() => {
    yp(``, `buy`), $(`shopBuy`, { entry: e2, qty: 1, pay: `phieu`, requestId });
  }, { until: t2 });
}, Qp = (e2) => mn.filter((t2) => (t2.kind === `topup` || t2.kind === `spend`) && e2 <= Aa(t2, e2).to + 864e5 && e2 >= Aa(t2, e2).from);
function $p(e2, t2) {
  let n2 = Qp(e2), r2 = (e3) => [e3.id, b(e3.kind === `topup` ? `ui.topup.segEvTopup` : `ui.topup.segEvSpend`), { icon: e3.kind === `topup` ? `cut-diamond` : `shopping-bag`, badge: t2.some((t3) => t3.k === `event` && t3.ev === e3.id) }];
  return [...n2.filter((t3) => Aa(t3, e2).live).map(r2), [`week`, b(`ui.topup.totalTitle`), { icon: `receive-money`, badge: t2.some((e3) => e3.k === `payTotal`) }], [`spend`, b(`ui.topup.spendTitle`), { icon: `treasure-pavilion`, badge: t2.some((e3) => e3.k === `spendWeek`) }], ...n2.filter((t3) => !Aa(t3, e2).live).map(r2)];
}
var em = (e2) => ({ daily: e2.some((e3) => e3.k === `payDay` || e3.k === `payWeek`), fund: e2.some((e3) => e3.k === `fund`), vip: e2.some((e3) => e3.k === `vipGift`), acc: e2.some((e3) => e3.k === `payTotal` || e3.k === `event` || e3.k === `spendWeek`) }), tm = (e2, t2) => e2.find((e3) => e3.k === `vipGift`)?.i ?? Math.min(t2 + 1, Se.length - 1), nm = (e2 = false) => Se.slice(1).map((t2, n2) => [`v${n2 + 1}`, e2 ? x(n2 + 1) : b(`ui.vip.lv`, { n: n2 + 1 }), `vip-crown`]), rm = (e2, t2) => t2 ? `open-treasure-chest` : e2 <= 3 ? `red-envelope` : e2 <= 6 ? `locked-chest` : `treasure-pavilion`, im = (e2) => (Se[e2].gift.items ?? []).flatMap((e3) => h[e3.id]?.use?.title ? [h[e3.id].use.title] : []), am = (e2) => {
  let t2 = Se[e2].gift;
  return { ...t2, items: (t2.items ?? []).filter((e3) => !e3.id.startsWith(`cos_`) && !h[e3.id]?.use?.title) };
}, om = Bt.filter((e2) => e2.tab === `vip` && e2.vip), sm = (e2) => Ao(`content.shop.${e2.id}.name`, e2.name ?? e2.id), cm = () => {
  gc(`vip`);
};
function lm(e2) {
  let t2 = Se[e2], n2 = Se[Math.max(0, e2 - 1)], r2 = Se[0], i2 = [], a2 = om.filter((t3) => t3.vip <= e2), o2 = a2.filter((t3) => t3.vip === e2);
  if (R.geoOff.includes(`ltExchange`) || i2.push({ key: `ltExchange`, icon: `gems`, title: b(`ui.ltExchange.vip`), sub: b(`ui.ltExchange.vipSub`), value: b(`ui.ltExchange.vipValue`, { n: ua(e2) }), fresh: e2 > 0, go: () => {
    H.focus = true, M(`treasure`, true);
  } }), t2.freeTeleport && i2.push({ key: `tp`, icon: `portal`, title: b(`ui.topup.col.teleport`), sub: b(`ui.topup.freeTp`), fresh: !n2.freeTeleport }), t2.afkHours > r2.afkHours && i2.push({ key: `afk`, icon: `hourglass`, title: b(`ui.topup.col.afk`), sub: b(`ui.topup.afkSub`, { n: r2.afkHours }), value: b(`ui.topup.hours`, { n: t2.afkHours }), fresh: t2.afkHours !== n2.afkHours }), t2.vaultRuns && i2.push({ key: `vault`, icon: `locked-chest`, title: b(`ui.topup.col.vault`), sub: b(`ui.topup.perDay`), value: b(`ui.topup.runsPlus`, { n: t2.vaultRuns }), fresh: t2.vaultRuns !== n2.vaultRuns }), t2.bossExtra && i2.push({ key: `boss`, icon: `crowned-skull`, title: b(`ui.topup.col.boss`), sub: b(`ui.topup.bossSub`), value: b(`ui.topup.runsPlus`, { n: t2.bossExtra }), fresh: t2.bossExtra !== n2.bossExtra }), t2.hoangLangMins && i2.push({ key: `hoangLang`, icon: `sands-of-time`, title: b(`ui.topup.col.hoangLang`), sub: b(`ui.topup.hoangLangSub`, { n: so / 6e4 }), value: b(`ui.topup.minsPlus`, { n: t2.hoangLangMins }), fresh: t2.hoangLangMins !== n2.hoangLangMins }), t2.marketSlots && i2.push({ key: `market`, icon: `shopping-bag`, title: b(`ui.topup.col.market`), value: `+${t2.marketSlots}`, fresh: t2.marketSlots !== n2.marketSlots }), t2.bagSlots && i2.push({ key: `bag`, icon: `knapsack`, title: b(`ui.topup.col.bag`), value: `+${t2.bagSlots}`, fresh: t2.bagSlots !== n2.bagSlots }), a2.length || t2.shopMult > 1) {
    let e3 = t2.shopMult > 1 ? b(`ui.topup.perkShopMult`, { n: x(t2.shopMult) }) : ``, r3 = t2.shopMult !== n2.shopMult, s3 = [o2.length ? o2.map(sm).join(` · `) : b(`ui.topup.perkShopSub`), e3].filter(Boolean).join(` · `);
    i2.push({ key: `shop`, icon: `treasure-pavilion`, title: b(`ui.topup.perkShop`), sub: s3, value: a2.length ? b(`ui.topup.packsN`, { n: a2.length }) : void 0, fresh: o2.length > 0 || r3, pitch: o2.length ? o2.map(sm).join(` · `) : e3, go: cm });
  }
  e2 >= 12 && i2.push({ key: `mark`, icon: `vip-crown`, title: b(`ui.topup.perkMark`), sub: `${b(`ui.topup.perkMarkSub`)} · ${b(`ui.topup.perkTag`)}`, fresh: e2 === 12 });
  let s2 = An.filter((t3) => Mn(t3.id, e2)), c2 = yn(e2);
  s2.length && i2.push({ key: `legend`, icon: (c2[0] ?? s2.at(-1)).icon, title: c2.length ? c2.map((e3) => b(`ui.topup.perkLegendNew`, { name: F.skill(e3.id) })).join(` · `) : b(`ui.topup.perkLegend`), sub: b(`ui.topup.perkLegendSub`), value: `${s2.length}/${An.length}`, fresh: c2.length > 0, go: () => M(`skills`, true) }), e2 >= 12 && i2.push({ key: `hail`, icon: `gong`, title: b(`ui.topup.perkHail`), sub: b(`ui.topup.perkHailSub`), fresh: e2 === 12 });
  let l2 = (e3) => e3.giftVip ?? e3.vip, u2 = ga.filter((t3) => l2(t3) <= e2).length;
  if (u2 && i2.push({ key: `kyNgo`, icon: `ky-ngo`, title: b(`ui.topup.perkKyNgo`), value: b(`ui.topup.perkKyNgoVal`, { n: u2 }), fresh: ga.some((t3) => l2(t3) === e2), go: () => Ms(`book`) }), qc() && e2 >= 4) {
    let t3 = [b(`ui.topup.perkGvPlot`), ...e2 >= 6 ? [b(`ui.topup.perkGvCare`)] : []], n3 = e2 === 4 || e2 === 6;
    i2.push({ key: `gv`, icon: `gia-vien`, title: b(`ui.topup.perkGv`), sub: t3.join(` · `), fresh: n3, pitch: `${b(`ui.topup.perkGv`)}${Po()}${t3.at(-1)}`, go: () => Jc() });
  }
  return i2;
}
var um = () => true, dm = 4e3, fm = class {
  #e = l(``);
  get asked() {
    return i(this.#e);
  }
  set asked(e2) {
    u(this.#e, e2, true);
  }
  pack = new ac();
  timer;
  buy(e2) {
    if (this.pack.on) return;
    let t2 = R.wallet.xu ?? 0;
    this.pack.run(() => $(`coinPackBuy`, { pkg: e2.id, currency: R.topupCurrency }), { key: e2.id, until: () => (R.wallet.xu ?? 0) < t2 });
  }
  settle(e2) {
    e2 && (this.asked = ``, clearTimeout(this.timer));
  }
  shortFor(e2) {
    return Math.max(0, He(e2) - (R.wallet.phieu ?? 0));
  }
  confirmPack(e2) {
    let t2 = R.wallet.phieu ?? 0;
    this.pack.run(() => {
      yp(``, `buy`), $(`packBuy`, { pkg: e2.id });
    }, { key: e2.id, until: () => (R.wallet.phieu ?? 0) < t2 });
  }
  done() {
    clearTimeout(this.timer), this.pack.done();
  }
};
function pm(e2) {
  let t2 = Date.now() - kc.at < 6e5 ? kc.popup : ``;
  So(`iap_click`, { package_id: e2.id, price_vnd: e2.vnd, source_screen: t2 ? `popup` : ps(`topup`) || `home_city`, source_popup_id: t2 || void 0 });
}
var mm = class {
  seen = -1;
  armed = false;
  see(e2) {
    let t2 = this.armed && e2 > this.seen;
    return t2 && Co.sfx(`lvl`), this.seen >= 0 && (this.armed = true), this.seen = e2, t2;
  }
}, hm = 5e3, U = e({ open: false, due: false }), gm, _m, vm = false;
E(() => {
  U.open = U.due = false, gm = void 0, vm = false, clearTimeout(_m);
});
function ym(e2) {
  e2 = R.quests?.done?.includes(`c1_truVuong`) ? 1 : 0;
  e2 !== void 0 && (gm === 0 && e2 === 1 && (clearTimeout(_m), _m = setTimeout(() => {
    U.due = true;
  }, hm)), gm = e2);
}
var bm = () => `firstPay:${T.name}`;
function xm(e2) {
  let t2 = Lo();
  if (!U.due || U.open || !t2 || !T.name) return;
  if (!R.walletLoaded) {
    vm || (vm = true, $(`walletGet`, {}));
    return;
  }
  if (R.wallet.topupN > 0 || La(t2, 0) || !um() || Uo(bm()) === `1`) {
    U.due = false;
    return;
  }
  if (ie.stamps.length || W.open || ap.open) return;
  let n2 = op();
  if (n2 === `wait`) return setTimeout(e2, 600);
  n2 === `ok` && (U.open = true, U.due = false, Ho(bm(), `1`));
}
function Sm() {
  U.open = false, N.windows.soDuyen && M(`soDuyen`, false);
}
function Cm() {
  let e2 = U.open;
  Sm(), e2 && (kc.popup = `firstPay`, kc.at = Date.now()), R.topupTab = `packs`, M(`topup`, true);
}
function wm(e2, t2, n2 = 0) {
  let r2 = pt[t2]?.reward.items?.find((e3) => h[e3.id]?.box), i2 = r2 ? za(e2, r2.id, `weapon`) : null;
  return r2 && i2 ? { uid: `firstPay${t2}`, id: i2, qty: 1, q: h[r2.id].box.q, plus: n2, star: n2, bound: true, aff: [] } : null;
}
function Tm(e2, t2, n2) {
  let r2 = wm(e2, t2), i2 = wm(e2, t2, n2);
  if (!r2 || !i2) return null;
  let a2 = hi({ weapon: r2 }), o2 = hi({ weapon: i2 }), s2 = Object.keys(o2).filter((e3) => (o2[e3] ?? 0) > 0).sort((e3, t3) => (o2[t3] ?? 0) - (o2[e3] ?? 0)).slice(0, 2).map((e3) => ({ k: e3, from: Math.round(a2[e3] ?? 0), to: Math.round(o2[e3] ?? 0) })), c2 = qi(e2), l2 = c2({ ...e2.equipment, weapon: i2 }), u2 = l2 - c2(e2.equipment);
  return { rows: s2, gain: Math.round(u2 > 0 ? u2 : l2 - c2({ ...e2.equipment, weapon: r2 })) };
}
var Em = (e2 = L.sec) => (T.welfare?.offers ?? []).filter((t2) => t2.until > e2).sort((e3, t2) => e3.until - t2.until).flatMap((e3) => {
  let t2 = e3.e ? Nt[e3.e] : It(e3.k, 1);
  return t2 ? [{ k: e3.k, until: e3.until, e: t2 }] : [];
}), W = w(() => ({ open: null, closed: [], coach: false })), Dm = (e2) => e2.find((e3) => e3.k === W.open), Om = (e2) => Math.min(4, (e2.e.tier ?? 1) - 1), km = (e2) => e2.pay[0] === `phieu` ? `phieu` : `ngoc`, Am = (e2) => e2.was ? Math.round((1 - e2.price / e2.was) * 100) : 0, jm = (e2) => Math.max(0, e2.price - R.wallet[km(e2)]), Mm = (e2, t2) => $(`offer`, { ev: t2, k: e2 }), Nm = (e2, t2, n2) => So(`popup_action`, { popup_type: `limited_deal`, popup_id: e2, action: t2, trigger_source: n2, package_id: Em().find((t3) => t3.k === e2)?.e.id });
function Pm(e2, t2 = `badge`) {
  W.closed.includes(e2) && (Mm(e2, `reopen`), W.closed = W.closed.filter((t3) => t3 !== e2)), W.open !== e2 && Nm(e2, `show`, t2), W.open = e2;
}
var Fm = 0, Im = () => Date.now() - Fm < 600;
function Lm() {
  let e2 = W.open;
  if (!e2) return;
  Fm = Date.now(), W.open = null, W.closed.includes(e2) || (W.closed = [...W.closed, e2]), Mm(e2, `close`), Nm(e2, `close`);
  let t2 = `tkl_offerCoach:${T.name ?? ``}`;
  Uo(t2) || (Ho(t2, `1`), W.coach = true);
}
function Rm() {
  W.open = null;
}
var zm = null;
function Bm(e2) {
  Mm(e2, `poor`), Nm(e2, `click`), kc.popup = e2, kc.at = Date.now(), W.open = null, zm = e2, M(`topup`, true);
}
var Vm = new ac();
function Hm(e2) {
  let t2 = (e3) => T.welfare?.offers?.find((t3) => t3.k === e3 && t3.until > Date.now())?.e, n2 = t2(e2.k), r2 = Ht(e2.k) && !wa(e2.k).some((t3) => t3.tier > e2.e.tier);
  const requestId = purchaseRequestId();
  Vm.on || Nm(e2.k, `click`), Vm.run(() => $(`shopBuy`, { entry: e2.e.id, qty: 1, pay: km(e2.e), requestId }), { until: () => {
    let i2 = t2(e2.k) !== n2;
    return i2 && r2 && !t2(e2.k) && p(b(`ui.offer.done`), `info`), i2;
  }, key: e2.e.id });
}
var Um = null, Wm = 3e3, Gm = /* @__PURE__ */ new Map(), Km = 1e4;
function qm(e2, t2) {
  let n2 = e2 ? ft(e2, T) : void 0, r2 = Date.now();
  return !e2 || !n2 || r2 - (Gm.get(n2) ?? 0) < Km || Em().some((e3) => e3.k === n2) ? false : (Gm.set(n2, r2), Um = { k: n2, at: r2, close: t2 }, $(`offer`, { ev: `ask`, item: e2 }), true);
}
var Jm = (e2) => {
  let t2 = ft(e2, T);
  return t2 ? Em().find((e3) => e3.k === t2) : void 0;
};
function Ym(e2, t2) {
  let n2 = e2 ? Jm(e2) : void 0;
  if (n2) {
    Im() || Pm(n2.k, `need`);
    return;
  }
  let r2 = e2 ? ft(e2, T) : void 0;
  if (r2 && Pt[r2].kp && qm(e2)) {
    let e3 = Um.at;
    setTimeout(() => {
      Um?.at === e3 && !Em().some((e4) => e4.k === r2) && (Um = null, t2());
    }, Xm);
    return;
  }
  qm(e2), t2();
}
var Xm = 1500, Zm = 2500, Qm = () => Date.now() - k.combatAt < Zm || k.action === `dead`, $m = null;
Ro(() => {
  $m = null, Gm.clear(), Um = null, zm = null;
});
var eh, th = 0, nh = () => U.open || U.due || Date.now() - th < 18e4;
function rh() {
  return t(() => {
    c(() => {
      let e2 = T.realm;
      r(() => {
        e2 !== void 0 && eh !== void 0 && e2 > eh && (th = Date.now()), eh = e2;
      });
    }), c(() => {
      let e2 = Em(), t2 = !!T.name;
      r(() => {
        if (!t2) return;
        let n2 = e2.filter((e3) => Ht(e3.k)).map((e3) => `${e3.k}:${e3.until}`);
        if (!$m) {
          $m = new Set(n2);
          return;
        }
        for (let t3 of e2) {
          let e3 = `${t3.k}:${t3.until}`;
          if (!Ht(t3.k) || $m.has(e3)) continue;
          $m.add(e3);
          let n3 = Um?.k === t3.k && Date.now() - Um.at < Wm ? Um : null;
          Um?.k === t3.k && (Um = null), n3 || y.offerPop && !Zv() && !Qm() && !nh() ? (W.open = t3.k, n3?.close?.(), Mm(t3.k, `show`), Nm(t3.k, `show`, n3 ? `ask` : `auto`)) : Mm(t3.k, `quiet`);
        }
      });
    }), c(() => {
      let e2 = N.windows.topup;
      r(() => {
        if (e2 || !zm) return;
        let t2 = zm, n2 = Em().find((e3) => e3.k === t2);
        zm = null, n2 && !jm(n2.e) && !W.open && (W.open = t2, Mm(t2, `reopen`), Nm(t2, `show`, `reopen`));
      });
    });
  });
}
var ih = (e2) => sa(e2, L.sec, T.welfare);
function ah(e2, t2) {
  let n2 = ca(e2, I(T), T.record?.alchemyBatches ?? 0, T.welfare, L.sec);
  return n2 ? b(`ui.profession.${n2}`) : t2 > 0 ? `` : b(`ui.profession.exhausted`);
}
var oh = 864e5, sh = (e2, t2) => {
  let n2 = e2.cycle || e2.rotate ? Ja(e2, t2) : void 0;
  return !!n2 && t2 - n2.to < oh;
};
function ch(e2, t2) {
  let n2 = Aa(e2, t2);
  return e2.open ? wt() !== void 0 && jt(t2) <= e2.open.to + 6 && (!Yt(e2.id) || jt(t2) >= e2.open.from - 14) : e2.cycle || e2.rotate ? n2.live || n2.from > t2 && n2.from - t2 < 7 * oh || sh(e2, t2) : e2.weekly ? true : n2.live || n2.from > t2 && n2.from - t2 < 14 * oh || t2 > n2.to && t2 - n2.to < 7 * oh;
}
var lh = (e2) => mn.filter((t2) => t2.kind === `rank` && t2.rank && !mt(t2) && ch(t2, e2)), G = (e2, t2) => {
  let n2 = Aa(e2, t2);
  return n2.live ? `live` : t2 < n2.from ? `soon` : `done`;
}, uh = (e2) => {
  let t2 = aa(e2);
  return t2 === `kt` || t2 === `pv` ? `open` : `race`;
}, dh = (e2, t2) => lh(e2).filter((e3) => uh(e3) === t2), fh = (e2) => dh(e2, `open`).some((t2) => G(t2, e2) === `live`) ? `open` : `race`, ph = { live: 0, soon: 1, done: 2 };
function mh(e2, t2) {
  let n2 = (e3) => ph[G(e3, t2)], r2 = (e3, t3) => n2(t3[0]) + (e3 === `week` ? 0.5 : 0);
  return [`cal`, `kt`, `pv`, `cycle`, `week`].map((r3) => [r3, e2.filter((e3) => aa(e3) === r3).sort((e3, r4) => n2(e3) - n2(r4) || Aa(e3, t2).to - Aa(r4, t2).to)]).filter(([, e3]) => e3.length).sort((e3, t3) => r2(e3[0], e3[1]) - r2(t3[0], t3[1]));
}
var hh = (e2) => sc(Math.max(6e4, e2)), gh = (e2, t2) => {
  let n2 = Aa(e2, t2), r2 = G(e2, t2);
  return r2 === `live` ? b(`ui.race.closesIn`, { left: hh(n2.to - t2) }) : r2 === `soon` ? b(`ui.race.opensIn`, { left: hh(n2.from - t2) }) : b(`ui.race.settled`);
}, _h = (e2) => e2.charAt(0).toUpperCase() + e2.slice(1), vh = (e2) => pn(e2.id) ? b(`ui.profession.points`) : e2.rank?.by ? b(`ui.race.by.${e2.rank.by}`) : b(`ui.race.count.${e2.count ?? `boss`}`), yh = { lkTuy: `loiTuy`, ttTuy: `tinhTuy`, boiLinh: `boiLinhDan`, onKiem: `onKiemThach`, boiLuan: `boiLuanDan`, hongMong: `hongMongTinh`, thuDraw: Gt, kdDraw: Ee, cosStar: Sa }, bh = { dv: `dao-vuc`, lk: `loi-kiep`, tt: `tinh-tu-do`, dq: `dao-qua`, level: `meditation`, power: `crossed-swords`, powerUp: `crossed-swords`, sword: `kiem-tinh`, pet: `paw-heart`, tower: `pagoda`, guild: `pagoda`, boss: `crowned-skull`, refine: `anvil-impact`, alchemyOrder: `mortar`, smithOrder: `anvil-impact`, arenaWin: `sword-clash`, spend: `tien-ngoc`, cos: `khung-lenh`, warKill: `bloody-sword`, tidePts: `wolf-howl`, tuLuyen: `kinh-mach` }, xh = (e2) => {
  let t2 = yh[e2.rank?.by ?? e2.count ?? ``];
  return t2 ? h[t2]?.icon : void 0;
}, Sh = (e2) => xh(e2) || bh[e2.rank?.by ?? e2.count ?? `boss`] || `podium-winner`, Ch = (e2, t2) => e2.rank?.by === `level` ? nc(dt(t2)) : e2.rank?.by === `power` || e2.rank?.by === `guild` || e2.count === `spend` ? Xs(t2) : x(t2), wh = (e2, t2) => cc(e2.rank.top, t2), Th = (e2, t2, n2) => n2 !== void 0 && n2 <= e2.rank.top[t2].upTo && (t2 === 0 || n2 > e2.rank.top[t2 - 1].upTo);
function Eh(e2) {
  let t2 = e2?.rank?.top[0]?.reward.items ?? [], n2 = t2.map((e3) => lt(e3.id)).filter((e3) => !!e3).map((e3) => Ae[e3]).sort((e3, t3) => t3.tier - e3.tier), r2 = t2.map((e3) => h[e3.id]?.use?.title).find(Boolean), i2 = [`back`, `spirit`].map((e3) => n2.find((t3) => t3.slot === e3)).filter((e3) => !!e3);
  return { frame: n2.find((e3) => e3.slot === `frame`), outfit: n2.find((e3) => e3.slot === `outfit`), bg: n2.find((e3) => e3.slot === `bg`), layers: i2, title: r2 };
}
function Dh(e2, t2) {
  let n2 = jt(t2);
  return e2?.open ? { day: Math.max(1, Math.min(n2 - e2.open.from + 1, e2.open.to - e2.open.from + 1)), n: e2.open.to - e2.open.from + 1 } : { day: 0, n: 0 };
}
function Oh(e2, t2, n2) {
  if (e2 !== `kt` && e2 !== `pv`) return ``;
  let r2 = G(t2, n2);
  return r2 === `soon` ? `` : r2 === `done` ? b(`ui.race.state.done`) : b(`ui.race.chainDay`, Dh(t2, n2));
}
var kh = (e2) => {
  Iv(e2), N.windows.race = false;
}, Ah = () => {
  N.codexTab = `sys`, M(`codex`, true);
}, jh = (e2) => e2.rank?.by === `power` || e2.count === `powerUp` ? { text: b(`ui.win.codex`), icon: `open-book` } : { text: b(`ui.race.go`), icon: `compass` }, Mh = { alchemyOrder: () => kh(`danSu`), smithOrder: () => {
  nf(`craft`), kh(`luuThietThu`);
}, boss: () => M(`bosses`, true), refine: () => kh(`luuThietThu`), arenaWin: () => M(`arena`, true), spend: () => M(`treasure`, true), dv: () => P(`daoVuc`), lk: () => P(`loiKiep`), tt: () => P(`tinhTu`), dq: () => P(`daoQua`), lkTuy: () => P(`loiKiep`), ttTuy: () => P(`tinhTu`), tuLuyen: () => P(`luyenThe`), warKill: () => kh(`chienSu`), level: () => P(`canhGioi`), sword: () => M(`sword`, true), pet: () => M(`companion`, true), guild: () => M(`guild`, true), cos: () => M(`avatar`, true), tower: () => {
  N.npc = { id: `tranThapSu`, kind: `tower` }, N.windows.race = false;
}, boiLinh: () => {
  vd.view = `nurture`, M(`companion`, true);
}, onKiem: () => {
  N.swordTab = `nur`, M(`sword`, true);
}, boiLuan: () => {
  N.mlTab = `nur`, M(`menhLuan`, true);
}, cosStar: () => M(`avatar`, true), hongMong: () => {
  nf(`socket`, `fuse`), kh(`luuThietThu`);
}, power: Ah, powerUp: Ah, thuDraw: () => {
  R.kdTab = `thu`, M(`kyDuyen`, true);
}, kdDraw: () => {
  R.kdTab = `xam`, M(`kyDuyen`, true);
} }, Nh = (e2) => () => {
  dd(e2.id.replace(/Top$/, ``)), N.windows.race = false;
}, Ph = (e2, t2) => G(e2, t2) === `live` ? e2.count === `evChest` ? Nh(e2) : Mh[e2.rank?.by ?? e2.count ?? ``] : void 0;
function Fh(e2, t2) {
  if (!e2.cycle || pn(e2.id) || G(e2, t2) !== `live`) return;
  let n2 = yh[e2.count ?? ``], r2 = Ph(e2, t2);
  return n2 ? () => Ym(n2, r2 ?? (() => M(`treasure`, true))) : () => M(`treasure`, true);
}
function Ih(e2, t2) {
  return e2.count ? ia(e2, T.welfare?.ev?.[e2.id], R.wallet.events, t2) : e2.rank?.by === `level` ? I(T) : e2.rank?.by === `power` ? T.power : void 0;
}
var Lh = (e2) => e2 === 1 ? b(`ui.race.toFirst`) : b(`ui.race.toN`, { n: e2 }), Rh = (e2, t2) => e2.rank?.by === `level` ? x(t2) : Ch(e2, t2);
function zh(e2, t2, n2) {
  let r2 = t2.me, i2 = ta(e2), a2 = r2 || G(e2, n2) !== `live` ? void 0 : Ih(e2, n2), o2 = ``;
  if (pn(e2.id) && G(e2, n2) === `live`) {
    let t3 = e2.id === _n.alchemy ? `alchemy` : `smith`, r3 = ih(t3);
    if (r3) {
      let i3 = ah(t3, r3.left);
      return { sub: i3 || b(`ui.profession.left`, { n: r3.left }), ok: !i3, go: Ph(e2, n2) };
    }
  }
  return r2?.pos === 1 ? o2 = r2.lead === void 0 ? b(`ui.rank.top1`) : b(`ui.race.lead`, { n: Rh(e2, r2.lead) }) : r2?.nx ? o2 = i2 ? b(`ui.race.spendNext`, { n: x(r2.nx[1]), to: Lh(r2.nx[0]), time: jo(t2.at ?? n2) }) : `▲ ${b(`ui.race.next`, { n: Rh(e2, r2.nx[1]), to: Lh(r2.nx[0]) })}` : r2 || (o2 = a2 === void 0 ? b(`ui.race.unrankedSub`, { min: Ch(e2, e2.rank.min) }) : b(`ui.race.haveNeed`, { have: Ch(e2, a2), min: Ch(e2, e2.rank.min) })), { sub: o2, ok: !!r2?.nx, go: Ph(e2, n2) };
}
function Bh(e2, t2) {
  let n2 = G(e2, t2);
  if (n2 === `soon`) return [_h(gh(e2, t2)), `muted`];
  if (n2 === `done`) return [b(`ui.race.state.done`), `muted`];
  let r2 = R.ranks[e2.id]?.me ?? R.mine[e2.id];
  return r2?.pos ? [b(`ui.race.myPos`, { pos: x(r2.pos) }), ea(e2, r2.pos) < 0 ? `ink` : ra(r2) ? `jade` : `amber`] : r2 && r2.v > 0 ? [`${Ch(e2, r2.v)}/${Ch(e2, e2.rank.min)}`, ra(r2) ? `jade` : `ink`] : [``, `ink`];
}
var Vh = (e2) => e2.stat === `realm` || e2.stat === `tower` || e2.stat === `sword` || e2.stat === `dao` ? e2.stat : `tu`, Hh = { realm: `meditation`, tower: `pagoda`, sword: `kiem-tinh`, dao: `yin-yang`, tu: `kinh-mach` }, Uh = () => [`realm`, `tower`, `sword`, `dao`, `tu`].map((e2) => [e2, Dn.filter((t2) => Vh(t2) === e2)]), Wh = (e2) => R.firsts?.[e2.id]?.length ?? 0, Gh = `tkl_raceSeen`, Kh = e({ day: Uo(Gh) ?? `` });
function qh() {
  let e2 = m(L.sec);
  Kh.day !== e2 && (Kh.day = e2, Ho(Gh, e2));
}
var Jh = () => Kh.day !== m(L.sec) && lh(L.sec).some((e2) => G(e2, L.sec) === `live`) ? 1 : 0;
function Yh(e2) {
  let t2 = 1 / 0;
  for (let n2 of lh(e2)) {
    if (G(n2, e2) !== `live`) continue;
    let r2 = R.mine[n2.id];
    (r2?.pos || ra(r2)) && (t2 = Math.min(t2, Aa(n2, e2).to - e2));
  }
  return t2 <= Xh ? { frac: t2 / Xh, warn: t2 < 72e5 } : null;
}
var Xh = 864e5, Zh = [[`character`, `person`, `ui.win.character`, `C`], [`skills`, `spell-book`, `ui.win.skills`, `K`], [`inventory`, `knapsack`, `ui.win.inventory`, `I`]], Qh = [[`quests`, `scroll-quill`, `ui.win.quests`, `L`], [`map`, `treasure-map`, `ui.win.map`, `M`], [`bosses`, `crowned-skull`, `ui.win.bosses`, `J`], [`market`, `two-coins`, `ui.win.market`, `U`], [`mail`, `envelope`, `ui.win.mail`, `N`], [`guild`, `pagoda`, `ui.win.guild`, `G`], [`companion`, `fox-tail`, `ui.win.companion`, `E`], [`rank`, `trophy`, `ui.win.rank`, `H`], [`friends`, `three-friends`, `ui.win.friends`, `Y`], [`settings`, `cog`, `ui.win.settings`, `O`], [`codex`, `open-book`, `ui.win.codex`, `F1`], [`giaVien`, `gia-vien`, `ui.win.giaVien`, ``], [`tinhVuc`, `tinh-vuc`, `ui.win.tinhVuc`, ``]], $h = [`sword`, `phi-kiem`, `ui.win.sword`, ``], eg = [`kyNgo`, `ky-ngo`, `ui.win.kyNgo`, ``], tg = Qh.find((e2) => e2[0] === `companion`), ng = [tg, $h], rg = Fc.map((e2) => [...e2]), ig = [...Zh, ...Qh, $h, eg, ...rg], ag = w(() => ({ more: false, selfOpen: false, railOpen: false, deskOpen: true })), og = new class {
  #e = a(() => L.sec);
  #t = a(() => m(i(this.#e)));
  #n = a(() => al(i(this.#e)));
  get gv() {
    return i(this.#n);
  }
  set gv(e2) {
    u(this.#n, e2);
  }
  #r = a(() => Cd(i(this.#e)).n);
  get cmp() {
    return i(this.#r);
  }
  set cmp(e2) {
    u(this.#r, e2);
  }
  #i = a(() => wd().n);
  get sw() {
    return i(this.#i);
  }
  set sw(e2) {
    u(this.#i, e2);
  }
  #a = a(() => Td(i(this.#t)).n);
  get gd() {
    return i(this.#a);
  }
  set gd(e2) {
    u(this.#a, e2);
  }
  #o = a(Ed);
  get inv() {
    return i(this.#o);
  }
  set inv(e2) {
    u(this.#o, e2);
  }
  #s = a(() => Jv.list.filter((e2) => (e2.id === `worldBoss` || e2.id === `fieldLeader`) && e2.phase === `live` && Xv(e2, i(this.#e))).length);
  get boss() {
    return i(this.#s);
  }
  set boss(e2) {
    u(this.#s, e2);
  }
  #c = a(() => _d(T).ready);
  get tv() {
    return i(this.#c);
  }
  set tv(e2) {
    u(this.#c, e2);
  }
  #l = a(() => zd(T, this.tv));
  get tl() {
    return i(this.#l);
  }
  set tl(e2) {
    u(this.#l, e2);
  }
  #u = a(() => {
    let e2 = Ju(Mu());
    return (e2.tree ?? 0) + (e2.tamPhap ?? 0);
  });
  get sk() {
    return i(this.#u);
  }
  set sk(e2) {
    u(this.#u, e2);
  }
}(), sg = () => og.tv, cg = () => og.tl, lg = (e2) => e2 === `character` ? T.attrFree ?? 0 : e2 === `skills` ? og.sk : e2 === `mail` ? ed.mail.unread : e2 === `friends` ? Ts() + j.friendReqs.length : e2 === `giaVien` ? og.gv : e2 === `companion` ? og.cmp : e2 === `sword` ? og.sw : e2 === `guild` ? og.gd : e2 === `inventory` ? og.inv : e2 === `bosses` ? og.boss : e2 === `events` ? Ic.count.events + (B.view?.rounds.reduce((e3, t2) => e3 + fd(t2, L.sec).length, 0) ?? 0) : e2 === `gamotaLink` ? 1 : e2 === `soDuyen` ? Math.max(1, Ic.count.soDuyen) : e2 === `race` ? Jh() : e2 === `welfare` || e2 === `topup` || e2 === `activity` || e2 === `treasure` || e2 === `kyDuyen` ? Ic.count[e2] : 0, ug = (e2) => e2 === `character` ? (T.attrFree ?? 0) > 0 : e2 === `skills` && og.sk > 0, dg = (e2) => Al(e2) && (e2 !== `giaVien` || qc()) && (e2 !== `tinhVuc` || ii.on), fg = (e2) => e2.filter((e3) => dg(e3[0])), pg = () => fg(S.narrow ? [...S.short ? ng : [], ...Qh.filter((e2) => e2[0] !== `companion`), ...rg] : Qh.map((e2) => e2 === tg ? $h : e2)), mg = () => fg(S.narrow ? Zh : [...Zh, tg]), hg = () => fg(ng), gg = () => S.dev === `phone`, _g = [`welfare`, `race`, `map`, `bosses`, `market`], vg = [`topup`, `gamotaLink`, `soDuyen`, `treasure`], yg = (e2) => !gg() || ag.railOpen ? e2 : _g.map((t2) => e2.find((e3) => e3[0] === t2)).filter((e3) => !!e3), bg = () => rg.filter((e2) => Al(e2[0]));
function xg() {
  let e2 = bg().map((e3) => e3[0]), t2 = e2.filter((e3) => vg.includes(e3) || [`race`, `welfare`, `events`].includes(e3));
  return S.dev === `desktop` ? new Set(ag.deskOpen ? e2 : t2) : S.dev === `laptop` ? new Set(t2) : new Set([...e2.filter((e3) => vg.includes(e3)), ...e2.filter((e3) => e3 === `race`), ...e2.filter((e3) => !vg.includes(e3) && e3 !== `race`)].slice(0, 7));
}
var Sg = () => {
  let e2 = xg();
  return bg().filter((t2) => !e2.has(t2[0]));
}, Cg = (e2) => e2 === `events` || e2 === `gamotaLink` || e2 === `soDuyen` || e2 === `race` ? lg(e2) : Ic.count[e2] ?? 0;
function wg() {
  let e2 = S.narrow, t2 = S.dev === `tablet`;
  return { q: S.short ? 36 : e2 ? 44 : t2 ? 56 : 52, g: S.short ? 48 : e2 ? 46 : t2 ? 56 : 52, gt: t2 ? 56 : 52, gq: t2 ? 56 : 52, live: t2 ? 56 : 52 };
}
var Tg = (e2, t2) => S.touch || !t2 ? b(e2) : b(`ui.menu.badge`, { name: b(e2), key: t2 }), Eg = /* @__PURE__ */ new Set();
function Dg() {
  let e2 = T.name ?? ``, t2 = `tkl_autoLearned:${e2}`;
  return Eg.has(e2) || i_() ? true : T.auto ? (Ho(t2, `1`), Eg.add(e2), true) : Uo(t2) ? (Eg.add(e2), true) : false;
}
var Og = () => {
  let e2 = g[D.mapId];
  return !!e2 && !e2.home && (e2.spawns.length > 0 || !!e2.vault);
}, kg = () => Object.keys(T.quests?.active ?? {}).some((e2) => wi[e2]?.objectives.some((e3) => e3.kind.startsWith(`kill`))), Ag = () => !Dg() && kg() && Og() && !T.auto && !gl(`auto`) && !N.dialog && !ag.more && !P_(), jg = Object.keys(Cl), Mg = () => [...ig.filter((e2) => e2[0] !== `gamotaLink` && dg(e2[0])).map((e2) => e2[0]), ...jg.filter(wl).map((e2) => `tl:${e2}`)], Ng = (e2) => e2.startsWith(`tl:`) ? b(`ui.tl.tab.${e2.slice(3)}`) : b(ig.find((t2) => t2[0] === e2)[2]), Pg = null;
E(() => {
  Pg = null;
});
var Fg = w(() => ({ fresh: [] }));
function Ig(e2) {
  let t2 = Yd(e2.startsWith(`tl:`) ? `tuLuyen` : e2 === `menhLuan` || e2 === `kyNgo` ? `character` : e2);
  if (t2) return { to: t2 };
  let n2 = (gg() && ng.some((t3) => t3[0] === e2) ? Yd(`more-self`) : null) ?? Yd(`more`), r2 = ms.tile(ig.find((t3) => t3[0] === e2)?.[1] ?? ``);
  return n2 && r2 ? { to: n2, src: r2 } : null;
}
var Lg = { skills: `ui.unlock.why.skills`, bosses: `ui.unlock.why.bosses`, kyNgo: `ui.unlock.why.kyNgo`, market: `ui.unlock.why.market`, companion: `ui.unlock.why.companion`, arena: `ui.unlock.why.arena`, guild: `ui.unlock.why.guild`, friends: `ui.unlock.why.friends`, activity: `ui.unlock.why.activity`, rank: `ui.unlock.why.rank`, race: `ui.unlock.why.race`, events: `ui.unlock.why.events`, "tl:linhCan": `ui.unlock.why.linhCan`, "tl:congPhap": `ui.unlock.why.congPhap` }, Rg = (e2) => e2 in Lg ? b(Lg[e2]) : void 0, zg = { canhGioi: `lightning-helix`, congPhap: `cong-phap`, matTich: `spell-book`, kinhMach: `kinh-mach`, luyenThe: `luyen-the`, nguyenThan: `nguyen-than`, linhCan: `linh-can`, daoVuc: `dao-vuc`, loiKiep: `loi-kiep`, tinhTu: `tinh-tu-do`, daoQua: `dao-qua` };
function Bg() {
  let e2 = I(T), t2 = [];
  for (let [e3, n3] of ig) {
    let r3 = Sl[e3];
    r3 && !r3.quest && (e3 !== `giaVien` || qc()) && (e3 !== `tinhVuc` || ii.on) && t2.push({ id: e3, icon: n3, level: r3.level, open: Al(e3) });
  }
  for (let e3 of jg) {
    let n3 = Cl[e3];
    n3.quest || t2.push({ id: `tl:${e3}`, icon: zg[e3], level: n3.level, open: wl(e3) });
  }
  let n2 = null, r2 = 0;
  for (let i2 of t2) i2.level <= e2 ? r2 = Math.max(r2, i2.level) : !i2.open && i2.level < 999 && (!n2 || i2.level < n2.level) && (n2 = i2);
  return n2 && { id: n2.id, icon: n2.icon, level: n2.level, from: r2, name: Ng(n2.id), why: Rg(n2.id) };
}
var Vg = (e2) => {
  e2.length && p(b(`ui.unlock.new`, { names: e2.map(Ng).join(` · `) }), `info`);
};
function Hg() {
  return t(() => {
    Hd(() => {
      qc() && T.gv && $(`gvOpen`, {}), T.partner && $(`partnerInfo`, {});
    }), c(() => {
      let e2 = Mg();
      if (T.realm === void 0 || !T.quests || !T.name) return;
      if (Pg?.who !== T.name) {
        Pg = { who: T.name, ids: new Set(e2) };
        return;
      }
      let t2 = e2.filter((e3) => !Pg.ids.has(e3));
      for (let e3 of t2) Pg.ids.add(e3);
      t2.length && Fg.fresh.push(...t2);
    }), c(() => {
      if (!Fg.fresh.length || N.dialog) return;
      let e2 = Fg.fresh.splice(0);
      n().then(() => {
        let t2 = rc() ? [] : e2.filter((e3) => Ig(e3)?.to.fly);
        Vg(e2.filter((e3) => !t2.includes(e3)));
        let n2 = 0;
        for (let e3 of t2) {
          let t3 = Rg(e3);
          setTimeout(() => {
            let n3 = Ig(e3);
            n3?.to.fly ? Xd(n3.to, n3.src, b(`ui.unlock.new`, { names: Ng(e3) }), t3) : Vg([e3]);
          }, n2), n2 += Wd(t3) + 415;
        }
      });
    });
  });
}
var Ug = false;
E(() => {
  Ug = false;
});
function Wg() {
  return t(() => {
    let e2 = `tkl_welfare_day`, t2 = l(0), n2, o2 = 0, u2 = 0;
    c(() => {
      if (i(t2), Ug || D.screen !== `game` || !T.quests || N.dialog) return;
      let a2 = g[D.mapId];
      if (!a2 || a2.vault || a2.war || a2.instanced) return;
      let c2 = Lo();
      if (!c2 || I(T) < 3 || N_()) return;
      let l2 = () => {
        n2 ??= setTimeout(() => {
          n2 = void 0, s(t2);
        }, 600);
      }, d3 = Date.now(), f2 = r(F_) !== null;
      if (f2 ? u2 ||= d3 : u2 = 0, bu() || N.npc || vu() || f2 && d3 - u2 < 6e4) {
        o2 = 0, l2();
        return;
      }
      if (o2 ||= d3, d3 - o2 < 2500) {
        l2();
        return;
      }
      let ee2 = L.sec, te2 = m(ee2), ne2 = ``;
      try {
        ne2 = localStorage.getItem(e2) ?? ``;
      } catch {
        Ug = true;
        return;
      }
      Ug = true;
      let re2 = ot.some((e3, t3) => Ia(c2, R.wallet, ee2, { k: `back`, i: t3 }).err === null);
      if (!(ne2 === te2 || !re2 && Ia(c2, R.wallet, ee2, { k: `sign` }).err !== null)) {
        re2 && (R.welfareTab = `back`), M(`welfare`, true);
        try {
          localStorage.setItem(e2, te2);
        } catch {
        }
      }
    });
    let d2 = a(() => Math.floor(L.sec / 6e4) * 6e4);
    c(() => {
      let e3 = i(d2);
      if (D.screen !== `game` || N.dialog || !Al(`kyDuyen`)) return;
      let t3 = g[D.mapId];
      if (!t3 || t3.vault || t3.war || t3.instanced) return;
      let n3 = Lo();
      if (!n3) return;
      let r2 = go(n3), a2 = Ae[r2.outfit] ? F.cos(r2.outfit) : ``, o3 = (e4, t4, n4) => {
        Uo(e4) !== t4 && (Ho(e4, t4), n4());
      };
      yo(n3, e3) && o3(`tkl_kd_free`, m(e3), () => p(b(`ui.kd.remindFree`), `info`)), ho(n3, e3) && o3(`tkl_vt_free`, m(e3), () => p(b(`ui.vt.remindFree`), `info`));
      let s2 = vo(r2.outfit);
      _o(n3).pts >= s2 && !Ca(n3, r2.outfit) && o3(`tkl_kd_spark`, r2.id, () => p(b(`ui.kd.remindSpark`, { n: s2, outfit: a2 }), `info`));
    });
  });
}
function Gg(e2) {
  let t2 = Bo.scene;
  if (!t2?.sys.isActive()) return null;
  let n2 = t2.cameras.main, r2 = n2.worldView, i2 = n2.zoom;
  if (!r2.width || !r2.contains(e2.x, e2.y)) return null;
  let a2 = t2.game.canvas.getBoundingClientRect(), o2 = a2.width / t2.scale.width, s2 = 64 * i2 * o2, c2 = a2.left + (e2.x - r2.x) * i2 * o2, l2 = a2.top + (e2.y - r2.y) * i2 * o2;
  return new DOMRect(c2 - s2 / 2, l2 - s2, s2, s2);
}
function Kg() {
  let e2 = Bo.scene, t2 = e2?.cameras.main.worldView, n2 = e2?.ctrl?.pos;
  if (!e2 || !t2?.width || !n2) return null;
  let r2 = n2.x * 32, i2 = n2.y * 32, a2 = null, o2 = 256;
  for (let n3 of e2.views.values()) {
    if (n3.kind !== `monster` || n3.dead || !n3.c.visible || !t2.contains(n3.c.x, n3.c.y)) continue;
    let e3 = Math.hypot(n3.c.x - r2, n3.c.y - i2);
    e3 <= o2 && (o2 = e3, a2 = n3.c);
  }
  return a2 ? Gg(a2) : null;
}
function qg(e2) {
  let t2 = Bo.scene?.npcView(e2);
  return t2 && t2.c.visible ? Gg(t2.c) : null;
}
var Jg = (e2) => fa.includes(e2), Yg = /* @__PURE__ */ new Map(), Xg = /* @__PURE__ */ new Map(), Zg = { attr: `character`, skill: `skills`, tamPhap: `skills`, linhCan: `tuLuyen`, congPhap: `tuLuyen`, bt: `tuLuyen` }, Qg = [`bt`, `attr`, `skill`, `tamPhap`, `tp`, `linhCan`, `congPhap`], $g = Qg.indexOf(`tp`), K = (e2) => {
  if (e2 === `main`) return Yg.get(`quest`)?.() ?? null;
  if (e2 === `move`) return qg(v_) ?? Yg.get(`quest`)?.() ?? Yg.get(`move`)?.() ?? null;
  if (e2 === `fight`) return Kg();
  let t2 = Jg(e2) ? Zg[e2] : void 0;
  return e2 === `bag` ? (Yd(`character`) ?? Yd(`inventory`))?.rect() ?? null : t2 ? Yd(t2)?.rect() ?? null : Yg.get(e2)?.() ?? null;
}, e_ = { attr: () => !q(`attrAction`) && !!T.quests?.done.includes(x_) && (T.attrFree ?? 0) > 0, skill: () => !q(`skillAction`) && !!Ju(Mu()).tree, tamPhap: () => !q(`tamPhapAction`) && !!Ju(Mu()).tamPhap, linhCan: () => !q(`linhCanAction`) && !sg() && wl(`linhCan`) && !!T.root, bt: () => sg() || __() && Rt(T) <= 13, congPhap: () => !q(`congPhapAction`) && !sg() && wl(`congPhap`) && !Object.keys(T.tuLuyen?.cp?.lv ?? {}).length }, t_ = (e2) => e_[e2]?.() ?? true, n_ = w(() => ({ bits: 0 })), r_ = () => (T.tut ?? 0) | n_.bits, q = (e2) => e2 !== `main` && !!(r_() & (Jg(e2) ? ha(e2) : ma(e2))), i_ = () => q(`auto`), a_ = () => N_() && !q(`auto`);
function o_(e2, t2 = `complete`) {
  let n2 = r_();
  (n2 | e2) !== n2 && (n_.bits |= e2, $(`tut`, { m: e2 }), m_(n2, e2 & ~n2, t2));
}
var s_ = (e2) => {
  if (e2 === `main`) {
    f_(`main`, `skip`), T_.snooze = Date.now() + w_;
    return;
  }
  o_(e2 && Jg(e2) ? ha(e2) : da, `skip`);
}, c_ = { move: `TUT-01`, quest: `TUT-02`, fight: `TUT-06`, auto: `TUT-07`, bag: `TUT-08`, attr: `TUT-09`, skill: `TUT-12`, tamPhap: `TUT-13`, bt: `TUT-14`, linhCan: `TUT-15`, congPhap: `TUT-16`, tp: `HINT-tp`, tuTam: `HINT-tuTam`, gear: `TUT-05`, attrAction: `TUT-09`, skillAction: `TUT-12`, tamPhapAction: `TUT-13`, linhCanAction: `TUT-15`, congPhapAction: `TUT-16`, questSkillAction: `TUT-12`, main: `NUDGE-main` }, l_ = (e2) => e2 === `main` ? `nhacNhiemVu` : Jg(e2) && e2 !== `gear` ? `chiDan` : `tanThu`, u_ = /* @__PURE__ */ new Map();
E(() => u_.clear());
var d_ = () => `tkl_tutf:${T.name}`;
function f_(e2, t2) {
  xo(c_[e2], e2, t2, { step_index: Jg(e2) || e2 === `main` ? 0 : _a.indexOf(e2) + 1, shown: t2 === `show` ? void 0 : na(u_.has(e2)), quest_id: e2 === `main` && E_().split(`:`)[0] || void 0 }, l_(e2));
}
function p_(e2) {
  let t2 = e2 === `main` ? `main:${E_().split(`:`)[0]}` : e2;
  if (!u_.has(t2)) {
    if (u_.set(t2, Date.now()), e2 === `main` && u_.set(`main`, Date.now()), !Jg(e2) && e2 !== `main`) try {
      localStorage.getItem(d_()) || localStorage.setItem(d_(), String(Date.now()));
    } catch {
    }
    f_(e2, `show`);
  }
}
function m_(e2, t2, n2) {
  for (let e3 of _a) t2 & ma(e3) && f_(e3, n2);
  for (let e3 of fa) t2 & ha(e3) && f_(e3, n2);
  if ((e2 & da) !== da && ((e2 | t2) & da) === da && h_()) {
    let e3 = 0;
    try {
      e3 = Number(localStorage.getItem(d_())) || 0;
    } catch {
    }
    So(`tutorial_complete`, { tutorial_id: `tanThu`, completion_time_sec: e3 ? Math.round((Date.now() - e3) / 1e3) : void 0, skipped: na(n2 === `skip`) });
  }
}
var h_ = () => !!T.name && Rt(T) <= 9, g_ = wr.find((e2) => e2.pickOrigin)?.id ?? ``, __ = () => !!T.quests?.done.includes(g_), v_ = wi[g_]?.giver ?? `tanBa`, y_ = (e2) => e2 !== g_ && r(() => Rt(T)) <= 13, b_ = () => (T.record?.kills ?? 0) > 0 || Object.keys(T.bestiary ?? {}).length > 0, x_ = `p_huyetLang`, S_ = { move: () => !k.pathing, quest: () => !k.pathing && Object.keys(T.quests?.active ?? {}).length > 0 && !!K(`quest`), fight: () => Og() && !T.auto && !k.pathing, auto: () => Ag() && !!K(`auto`), bag: () => !!T.quests?.done.includes(x_) && !k.pathing && (!!T.auto || Date.now() - k.combatAt > 3e3) && !!K(`bag`) }, C_ = 3e4, w_ = 3e5, T_ = w(() => ({ sig: ``, at: 0, snooze: 0 })), E_ = () => {
  let e2 = T.quests?.active ?? {}, t2 = Object.keys(e2).find((e3) => wi[e3]?.type === `main`);
  return t2 ? `${t2}:${e2[t2].join(`,`)}` : ``;
}, D_ = (e2 = C_) => !!T.name && Rt(T) <= 13 && !!T_.sig && !k.pathing && !!T_.at && Date.now() - T_.at > e2 && Date.now() > T_.snooze && !!K(`main`), O_ = 8e3, k_ = 4e3;
function A_() {
  return h_() && (r_() & da) !== da && j_();
}
function j_() {
  let e2 = g[D.mapId];
  return !!e2 && !(e2.instanced && !e2.home) && !e2.vault && !e2.war && !e2.duel && !N.dialog && k.action !== `dead` && !Ns() && !ie.stamps.length && !U.open && !W.open && !ap.open && !Kd() && !K_.on;
}
var M_ = () => N_() && !__(), N_ = () => h_() && (r_() & da) !== da;
function P_() {
  return N_() && _a.slice(0, _a.indexOf(`auto`)).some((e2) => !q(e2));
}
function F_() {
  if (N_()) {
    let e3 = _a.find((e4) => !q(e4));
    if (!j_()) return null;
    if (S_[e3]()) {
      let t2 = K(e3);
      if (e3 !== `fight` || t2) return { step: e3, n: _a.indexOf(e3) + 1, target: t2 };
    }
    return !Ag() && D_(O_) ? { step: `main`, n: 0, target: K(`main`) } : null;
  }
  if (!j_()) return null;
  if (Ag()) return K(`auto`) ? { step: `auto`, n: 0, target: K(`auto`) } : null;
  let e2 = Qg.find((e3) => !q(e3) && t_(e3) && !!K(e3));
  return e2 && Qg.indexOf(e2) <= $g ? { step: e2, n: 0, target: K(e2) } : D_(_v(E_().split(`:`)[0]) ? O_ : C_) ? { step: `main`, n: 0, target: K(`main`) } : e2 ? { step: e2, n: 0, target: K(e2) } : null;
}
var I_ = (e2, t2 = []) => [...[...Yg].filter(([n2]) => n2 !== e2 && !t2.includes(n2)).map(([, e3]) => e3()), ...[...Xg].filter(([e3]) => !t2.includes(e3)).map(([, e3]) => e3())].filter((e3) => !!e3), L_ = { free: false }, R_ = (e2) => e2 === `bag` && !Yd(`character`) ? `bagInv` : e2 === `bag` && (T.attrFree ?? 0) > 0 ? `attr` : e2 === `tp` && L_.free ? `tpFree` : e2, z_ = () => !qg(v_) && !!Yg.get(`quest`)?.(), B_ = (e2) => e2 === `move` && !qg(v_) && !z_() ? `ui.guide.moveGoal` : `ui.guide.${e2 === `move` && z_() ? `quest` : R_(e2)}${S.touch ? `Tap` : `Click`}`, V_ = (e2) => e2 === `linhCan` && T.root?.repick !== void 0 && !Dd(T) ? `ui.lc.srcGuidePick` : e2 === `move` && z_() ? `ui.guide.moveGoal` : e2 === `move` ? void 0 : `ui.guide.${R_(e2)}Sub`, H_ = (e2) => e2 === `move` ? () => qg(v_) : e2 === `fight` ? Kg : null, U_ = (e2) => e2 === `move` ? { npc: F.npc(v_) } : void 0, W_ = { auto: [`R`], bag: [`C`], attr: [`C`], bagInv: [`I`], skill: [`K`], tamPhap: [`K`], linhCan: [`B`], congPhap: [`B`], bt: [`B`] }, G_ = (e2) => S.touch ? [] : W_[R_(e2)] ?? [], K_ = w(() => ({ on: false })), q_ = () => h_() && !q(`gear`), J_ = () => p_(`gear`), Y_ = () => o_(ha(`gear`)), X_ = () => f_(`gear`, `skip`), Z_ = () => t(Q_);
function Q_() {
  c(() => {
    if (!N_() || q(`move`)) return;
    let e3 = T.quests?.active[g_], t2 = wi[g_];
    (__() || t2 && e3 && li(t2, e3)) && o_(ma(`move`));
  }), c(() => {
    A_() && (!q(`quest`) && __() && o_(ma(`quest`)), !q(`fight`) && b_() && o_(ma(`fight`)), !q(`auto`) && T.auto && o_(ma(`auto`)));
  }), c(() => {
    (N.windows.character || N.windows.inventory) && h_() && T.quests?.done.includes(x_) && !q(`bag`) && o_(ma(`bag`));
  }), c(() => {
    let e3 = E_(), t2 = k.pathing;
    r(() => {
      (e3 !== T_.sig || t2 || !T_.at) && (T_.sig = e3, T_.at = Date.now());
    });
  });
  let e2 = {};
  c(() => {
    for (let t2 of [`character`, `skills`, `tuLuyen`]) {
      let n2 = !!N.windows[t2];
      n2 && !e2[t2] && r(() => $_(t2)), e2[t2] = n2;
    }
  });
}
function $_(e2) {
  if (!T.name || e2 === `tuLuyen` && N.tuLuyenTab || e2 === `skills` && (N.skillTab || N.skillPick)) return;
  let t2 = Qg.find((t3) => Zg[t3] === e2 && !q(t3) && t_(t3));
  t2 && ((t2 === `skill` || t2 === `tamPhap`) && (N.skillTab = t2 === `skill` ? `tree` : `tamPhap`), t2 === `linhCan` || t2 === `congPhap` ? N.tuLuyenTab = t2 : t2 === `bt` && (N.tuLuyenTab = `canhGioi`), o_(ha(t2)));
}
var ev = w(() => ({ msg: null, resultUntil: 0, stepOffGate: false }));
function tv(e2) {
  let t2 = ev.msg;
  t2 && (t2.startsAt > e2.startsAt || t2.startsAt === e2.startsAt && t2.phase !== `live` && e2.phase === `live`) || (e2.phase !== `live` && (!t2 || t2.startsAt !== e2.startsAt || t2.phase === `live`) && (ev.resultUntil = O() + 12e4), ev.msg = e2);
}
function nv(e2) {
  let t2 = Te(e2), n2 = vl.list.find((e3) => e3.id === Ut), r2 = ev.msg, i2 = r2?.startsAt === t2.id && r2.phase !== `live` || t2.phase === `live` && !!n2 && !n2.alive && n2.respawnAt > t2.endsAt;
  return { ...t2, phase: i2 ? `idle` : t2.phase, startsAt: i2 ? Te(t2.endsAt).startsAt : t2.startsAt };
}
var rv = () => I(T) < 9 ? b(`ui.tranMon.rules`) : j.guild ? `` : b(`msg.tranMon.guild`);
function iv() {
  if (D.mapId === `tranMon`) return;
  let e2 = rv();
  if (e2) {
    N.hint = e2;
    return;
  }
  Mv({ ...gt, label: F.map(Kt) }), N.windows.bosses = N.windows.guild = N.windows.activity = false;
}
function av(e2) {
  let t2 = nv(e2);
  return t2.phase === `live` ? b(`ui.contest.live`, { time: Us(Math.max(0, Math.ceil((t2.endsAt - e2) / 1e3))) }) : b(`ui.tranMon.at`, { time: jo(t2.startsAt) });
}
function ov(e2) {
  for (let t2 of [g[D.mapId], ...Object.values(g)].filter((e3) => !!e3)) {
    let n2 = lr(t2.id, T.sect) ? void 0 : t2.spawns.find((t3) => t3.monster === e2);
    if (n2) return { map: t2.id, x: n2.x + n2.w / 2, y: n2.y + n2.h / 2, fight: true, hunt: e2 };
  }
  return null;
}
var sv = (e2) => Mv(ov(e2)), cv = (e2) => !!ov(e2);
function lv(e2, t2, n2) {
  let r2 = T.sect;
  switch (e2.kind) {
    case `talk`: {
      let t3 = dv(e2.npc);
      return t3 ? { ...t3, npc: Si(e2.npc, r2) } : null;
    }
    case `kill`:
      return ov(ai(e2.monster, r2, n2));
    case `killElite`:
    case `killBoss`: {
      let t3 = e2.kind === `killBoss` && e2.songEl, n3 = Un(T), r3 = (r4) => {
        let i3 = Ct.find((e3) => e3.id === r4);
        return !!i3 && (t3 ? !i3.worldBoss && ci(i3, T.root?.song?.el, n3) : e2.kind === `killBoss` ? !!i3.boss : !!i3.elite);
      }, i2 = [g[D.mapId], ...Object.values(g)].filter((e3) => !!e3 && (!t3 || !Vv(e3.id)));
      for (let e3 of i2) {
        let t4 = e3.spawns.find((e4) => r3(e4.monster));
        if (t4) return { map: e3.id, x: t4.x + t4.w / 2, y: t4.y + t4.h / 2, fight: true, hunt: t4.monster };
      }
      return null;
    }
    case `killMap`: {
      let t3 = g[e2.map]?.spawns.find((e3) => !Ct.some((t4) => t4.id === e3.monster && (t4.boss || t4.elite)));
      return t3 ? { map: e2.map, x: t3.x + t3.w / 2, y: t3.y + t3.h / 2, fight: true } : null;
    }
    case `collect`: {
      let t3 = h[e2.item]?.questOf ?? e2.item;
      return pv(Ct.filter((e3) => e3.drops.some((e4) => e4.item === t3)).map((e3) => e3.id));
    }
    case `reach`:
      return { map: e2.map, x: e2.x, y: e2.y, label: e2.label, labelKey: t2 };
    case `jadePlus`:
      return fv(`luuThietThu`);
    case `war`:
      return fv(`chienSu`);
    case `tower`:
      return fv(`tranThapSu`);
    case `vault`:
      return fv(`biCanhSu`);
    case `act`:
      return e2.key === `boss` ? lv({ kind: `killBoss`, count: e2.count }) : uv[e2.key] ? fv(uv[e2.key]) : null;
    case `gv`:
      return e2.act === `brew` ? null : { map: at, x: Ft.plots[0][0], y: Ft.plots[0][1] + 1 };
    case `killAny`: {
      let t3 = Un(T);
      return pv(Ct.filter((n3) => !n3.boss && !n3.elite && !n3.rare && n3.level >= t3 + e2.minLevelDiff && n3.level <= t3 + 2).map((e3) => e3.id));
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
var uv = { vault: `biCanhSu`, tower: `tranThapSu`, hoangLang: `thuLangLao`, craft: `danSu`, enhance: `luuThietThu` };
function dv(e2) {
  let t2 = T.sect, n2 = qr(e2, t2, D.mapId);
  if (!n2 || n2.map === D.mapId || Tv(D.mapId, n2.map)) return n2;
  let r2 = Si(e2, t2);
  for (let e3 of Mt) {
    let n3 = !lr(e3, t2) && Tv(D.mapId, e3) ? g[e3]?.npcs.find((e4) => e4.id === r2) : void 0;
    if (n3) return { map: e3, x: n3.x, y: n3.y };
  }
  return n2;
}
var fv = (e2) => {
  let t2 = dv(e2);
  return t2 ? { ...t2, npc: e2 } : null;
};
function pv(e2) {
  let t2 = Un(T), n2 = (e3) => e3 !== D.mapId && (!!Vv(e3) || !!Ev(D.mapId, e3)), r2 = e2.map((e3) => ({ t: ov(e3), d: Math.abs((At[e3]?.level ?? 0) - t2) })).filter((e3) => !!e3.t), i2 = Lr(T.sect);
  return r2.sort((e3, t3) => +n2(e3.t.map) - n2(t3.t.map) || e3.d - t3.d || +(t3.t.map === i2) - (e3.t.map === i2) || +(t3.t.map === D.mapId) - (e3.t.map === D.mapId)), r2[0]?.t ?? null;
}
function mv(e2) {
  let t2 = wi[e2], n2 = T.quests?.active[e2];
  if (!t2 || !n2) return null;
  let r2 = T.sect;
  if (li(t2, n2)) {
    let e3 = dv(t2.turnIn);
    return e3 ? { ...e3, npc: Si(t2.turnIn, r2) } : null;
  }
  for (let r3 = 0; r3 < t2.objectives.length; r3++) {
    let i2 = t2.objectives[r3];
    if (i2 && (n2[r3] ?? 0) < Zr(i2)) return lv(i2, `content.quest.${e2}.objective.${r3}.label`, e2);
  }
  return null;
}
var hv = ``, gv = () => {
  hv = ``;
};
function _v(e2) {
  let t2 = wi[e2], n2 = T.quests?.active[e2];
  if (t2 && n2 && !li(t2, n2)) return t2.objectives.find((e3, t3) => (n2[t3] ?? 0) < Zr(e3) && (e3.kind === `equip` || e3.kind === `skill` || e3.kind === `attr` && (T.attrFree ?? 0) > 0 || e3.kind === `tamPhap`));
}
function vv(e2) {
  let t2 = wi[e2], n2 = T.quests?.active[e2];
  if (t2 && n2 && !li(t2, n2)) {
    let r2 = _v(e2) ?? t2.objectives.find((e3, t3) => (n2[t3] ?? 0) < Zr(e3));
    if (r2?.kind === `equip`) return M(`inventory`, true);
    if (r2?.kind === `skill`) return N.skillTab = `tree`, M(`skills`, true);
    if (r2?.kind === `attr`) return M(`character`, true);
    if (r2?.kind === `tamPhap`) {
      N.skillTab = `tamPhap`, M(`skills`, true);
      return;
    }
    if (r2?.kind === `realm`) {
      P(`canhGioi`);
      return;
    }
    if (r2?.kind === `dv`) {
      P(`daoVuc`);
      return;
    }
    if (r2?.kind === `lk`) {
      P(`loiKiep`);
      return;
    }
    if (r2?.kind === `tt`) {
      P(`tinhTu`);
      return;
    }
    if (r2?.kind === `gv` && r2.act === `brew`) return Jc(`danPhong`);
    if (r2?.kind === `killBoss` && r2.songEl && !T.root?.song) {
      N.rootSub = `song`, P(`linhCan`);
      return;
    }
  }
  yv(e2);
}
function yv(e2) {
  let t2 = mv(e2);
  hv = wi[e2]?.type === `main` && t2?.fight ? e2 : ``, Bo.scene?.ctrl && (xv = bv(e2, t2)), Mv(t2);
}
var bv = (e2, t2) => t2 && (t2.npc || t2.fight) ? `${e2}|${t2.npc ?? t2.hunt ?? `${t2.map}:${t2.x}:${t2.y}`}` : ``, xv = ``, Sv = (e2) => bv(e2, mv(e2)), Cv = () => xv;
function wv(e2, t2, n2) {
  let r2 = /* @__PURE__ */ new Map(), i2 = [e2], a2 = /* @__PURE__ */ new Set([e2]), o2 = T.sect, s2 = (e3) => g[e3] && !lr(e3, o2) ? ei(g[e3], o2) : [];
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
var Tv = (e2, t2) => wv(e2, t2, Hv)?.[0] ?? null, Ev = (e2, t2) => wv(e2, t2, () => true)?.find((e3) => !Hv(e3)), Dv = null, Ov = null, kv = () => N.autoPath ? Ov : null;
Fo(() => {
  kv() && (N.autoPath = Av(Ov));
});
var Av = (e2) => (e2.labelKey ? Ao(e2.labelKey, e2.label) : e2.label) ?? (e2.npc ? F.npc(e2.npc === `envoy` || e2.npc === `master` ? `${e2.npc}:${T.sect}` : e2.npc) : e2.hunt ? F.monster(e2.hunt) : g[e2.map] ? F.map(e2.map) : ``);
function jv(e2, t2) {
  let n2 = Ft, r2 = Lt(t2).spots;
  for (let [i2, a2] of [[n2.plots[0], r2.plots[0]], [n2.npc, r2.npc]]) {
    let n3 = e2.x - i2[0], r3 = e2.y - i2[1];
    if (Math.hypot(n3, r3) <= 2) return { ...e2, map: t2, x: a2[0] + n3, y: a2[1] + r3 };
  }
  return { ...e2, map: t2 };
}
function Mv(e2) {
  let t2 = Bo.scene?.ctrl;
  if (!e2 || !t2) {
    N.hint = b(`ui.hint.noPath`);
    return;
  }
  if (e2.cart) {
    let t3 = Ls(e2.cart);
    t3 && (e2 = { ...e2, ...t3 });
  }
  if (g[e2.map] && Vv(e2.map)) {
    Dv = null, N.hint = b(`ui.hint.needLevel`, { name: F.map(e2.map), level: Vv(e2.map) });
    return;
  }
  let n2 = Av(e2);
  if (Ov = e2, N.autoMap = e2.map, g[e2.map]?.home && Fe(D.mapId) && (e2 = jv(e2, D.mapId)), g[e2.map]?.home && e2.map !== D.mapId) {
    Dv = { t: e2, via: e2.map, until: Date.now() + 3e4 }, N.autoPath = n2, $(`gvHome`, {});
    return;
  }
  if (e2.map === D.mapId) {
    Dv = null, _s.line > 1 && Fv(e2) && (Dv = { t: e2, via: e2.map, until: Date.now() + 3e4 }, N.hint = b(`ui.line.bossHop`), $(`lineGo`, { line: 1 })), e2.npc ? t2.talk(e2.npc, true) : t2.moveTo(e2.x, e2.y, true, e2.fight && !a_(), e2.hunt), N.autoPath = n2, e2.cart && Pv(e2);
    return;
  }
  let r2 = Tv(D.mapId, e2.map);
  if (!r2) {
    Dv = null;
    let t3 = Ev(D.mapId, e2.map);
    N.hint = t3 ? Uv(t3) : b(`ui.hint.goTo`, { name: g[e2.map] ? F.map(e2.map) : e2.map });
    return;
  }
  Dv = { t: e2, via: r2.to, until: Date.now() + 12e4 }, t2.moveTo(r2.x + r2.w / 2, r2.y + r2.h / 2, true), N.autoPath = n2;
}
var Nv = null;
Ro(() => {
  Dv = null, Ov = null, Nv && clearInterval(Nv), Nv = null;
});
function Pv(e2) {
  Nv && clearInterval(Nv);
  let t2 = e2.cart, n2 = Ov, r2 = Date.now() + 12e4;
  Nv = setInterval(() => {
    let e3 = Bo.scene?.ctrl, i2 = Ls(t2);
    if (!e3 || !i2 || i2.map !== D.mapId || kv() !== n2 || Ov?.cart !== t2 || Date.now() > r2 || Math.hypot(e3.pos.x - i2.x, e3.pos.y - i2.y) <= 6) {
      clearInterval(Nv), Nv = null;
      return;
    }
    e3.moveTo(i2.x, i2.y, true);
  }, 2e3);
}
function Fv(e2) {
  if (e2.cart) return true;
  if (e2.hunt && !vl.list.some((t3) => t3.fieldLeader && t3.id === e2.hunt)) return !!At[e2.hunt]?.worldBoss;
  let t2 = ([t3, n2]) => Math.hypot(t3 - e2.x, n2 - e2.y) <= 4;
  return vl.list.some((n2) => n2.map === e2.map && n2.fieldLeader && (n2.fieldLeader.up.some(t2) || !n2.alive && un(n2.map, n2.respawnAt).some(t2))) ? true : !!g[e2.map]?.spawns.some((t3) => At[t3.monster]?.worldBoss && e2.x >= t3.x - 4 && e2.x <= t3.x + t3.w + 4 && e2.y >= t3.y - 4 && e2.y <= t3.y + t3.h + 4);
}
function Iv(e2) {
  let t2 = T.sect, n2 = dv(e2);
  Mv(n2 ? { ...n2, npc: Si(e2, t2) } : null);
}
function Lv() {
  gv();
  Dv = null, Ov = null, N.autoMap = null, Bo.scene?.ctrl.stop(), N.autoPath = ``;
}
function Rv(e2) {
  let t2 = g[D.mapId];
  return t2?.hidden || t2?.war || g[e2]?.hidden || e2 !== D.mapId && !ar({ sect: T.sect, visited: T.visited ?? [] }, e2) ? null : Ua(R.wallet.topupVnd).freeTeleport ? 0 : Ai(kr(e2), T.sword);
}
function zv(e2 = Ov) {
  let t2 = e2;
  if (!t2) return;
  let n2 = gl(`teleport`);
  if (n2) {
    p(n2, `error`);
    return;
  }
  Ov = t2, N.autoMap = t2.map, N.autoPath = Av(t2), t2.map === D.mapId ? localTeleportTarget = t2 : Dv = { t: t2, via: t2.map, until: Date.now() + 6e4 }, $(`teleport`, { map: t2.map, x: t2.x, y: t2.y });
}
function Bv() {
  let e2 = Dv;
  Dv = null, e2 && N.autoPath && (e2.via === D.mapId || Fe(e2.via) && Fe(D.mapId)) && Date.now() < e2.until && Mv(e2.t);
}
var Vv = (e2) => pi(e2, { realm: T.realm ?? 0, layer: T.layer ?? 1 }) ? `` : F.level(sr[e2]), Hv = (e2) => Br(e2, { quests: { done: T.quests?.done ?? [] }, realm: T.realm ?? 0, layer: T.layer ?? 1 }) && (e2.to !== `tranMon` || !rv() && nv(O()).phase === `live`), Uv = (e2) => Vv(e2.to) ? b(`ui.hint.needLevel`, { name: Wv(e2), level: Vv(e2.to) }) : e2.to === `tranMon` ? rv() || b(`msg.tranMon.closed`) : e2.requireQuest && !(T.quests?.done ?? []).includes(e2.requireQuest) ? b(`ui.hint.needQuest`, { name: Wv(e2), quest: F.quest(e2.requireQuest) }) : b(`ui.hint.cannotGo`, { name: Wv(e2) }), Wv = (e2) => {
  let t2 = g[D.mapId], n2 = T.sect, r2 = t2 ? ei(t2, n2).indexOf(e2) : -1;
  return r2 >= 0 ? F.mapPortal(D.mapId, r2, n2) : g[e2.to] ? F.map(e2.to) : e2.label;
};
function Gv() {
  let e2 = T.quests?.done;
  return e2 ? wr.find((t2) => t2.type === `main` && !!t2.minLevel && t2.minLevel > Un(T) && !e2.includes(t2.id) && !T.quests.active[t2.id] && t2.requires?.every((t3) => e2.includes(t3))) : void 0;
}
var Kv = (e2) => Iv(e2), qv = { tranMon: { glyph: `crowned-skull`, art: `art/win-bosses`, title: () => F.monster(Ut), lv: 9, guild: true, here: () => D.mapId === Kt, go: iv }, worldBoss: { glyph: `crowned-skull`, art: `art/win-bosses`, title: () => b(`ui.lfgGoal.worldBoss`), lv: hn, go: () => M(`bosses`, true) }, fieldLeader: { glyph: `an-thu-linh`, art: `art/win-bosses`, title: () => b(`ui.bosses.fieldLeader`), lv: Qt.minLevel, go: () => M(`bosses`, true) }, tinhVuc: { glyph: `stars-stack`, art: `art/tinh-do`, title: () => b(`ui.tv.title`), lv: $r, here: () => D.mapId === zr, go: () => Rs(`war`), signup: true }, war: { glyph: `an-chinh-ta`, art: `art/win-war`, title: () => b(`ui.lfgGoal.war`), lv: 9, here: () => D.mapId === Fr, go: () => Kv(`chienSu`), signup: true }, tide: { glyph: `wolf-howl`, art: `art/win-tide`, title: () => b(`ui.tide.title`), lv: 9, here: () => !!g[D.mapId] && Gi(g[D.mapId]), go: () => {
  N.activityTab = `cal`, M(`activity`, true);
} }, hoangLang: { glyph: `an-hoang-lang`, art: `art/win-hoangLang`, title: () => b(`ui.hoangLang.title`), lv: 9, here: () => g[D.mapId]?.hoangLang !== void 0, go: () => Kv(`thuLangLao`) }, thiDau: { glyph: `crossed-swords`, art: `art/win-thidau`, title: () => b(`ui.thiDau.title`), lv: io, here: () => D.mapId === ao, go: () => M(`thiDau`, true) }, tienMinh: { glyph: `tien-minh`, art: `map/tienMinhDai`, title: () => lc(`tienMinh`), lv: 20, guild: true, here: () => D.mapId === on.tienMinh.map, go: () => js(`tienMinh`) }, thanTuong: { glyph: `than-tuong`, art: `map/phongThanCoDia`, title: () => lc(`thanTuong`), lv: 20, guild: true, here: () => D.mapId === on.thanTuong.map, go: () => js(`thanTuong`) }, daoHoa: { glyph: `dao-hoa`, art: `map/tongMonDia`, title: () => lc(`daoHoa`), lv: 0, guild: true, here: () => D.mapId === tn, go: () => js(`daoHoa`) }, siege: { glyph: `dia-mach`, art: `art/win-siege`, title: () => b(`ui.gact.siegeName`), lv: 0, guild: true, here: Hs, go: () => js(`siege`) }, cross: { glyph: `crossed-swords`, art: `art/win-cross`, title: () => {
  let e2 = b(`ui.xwar.title`), t2 = b(`ui.xwar.tag`);
  return e2.includes(t2) ? e2 : `${e2} · ${t2}`;
}, lv: 9, here: () => !!A.xinfo.home || !A.xinfo.go, go: () => void Eo(() => import("./net.v3.js").then((e2) => e2.send(`crossGo`, {})), []), signup: true } }, Jv = w(() => ({ list: [], open: null }));
function Yv(e2) {
  if (e2.endsAt <= O()) {
    let t3 = Jv.list.find((t4) => t4.id === e2.id && t4.startsAt === e2.startsAt);
    t3 && (Jv.list = Jv.list.filter((t4) => t4.id !== e2.id || t4.startsAt !== e2.startsAt), Jv.open === t3.key && (Jv.open = null));
    return;
  }
  let t2 = `${e2.id}:${e2.startsAt}:${e2.phase}`;
  Jv.list.some((e3) => e3.key === t2) || (Jv.list = [...Jv.list.filter((t3) => t3.id !== e2.id), { ...e2, key: t2, shown: false, gone: false }]);
}
function Xv(e2, t2) {
  let n2 = qv[e2.id];
  return !n2 || e2.gone || t2 >= e2.endsAt || I(T) < n2.lv || n2.guild && !j.guild ? false : !n2.here?.();
}
var Zv = () => !!D.instance || !!N.dialog || !!g[D.mapId]?.instanced;
function Qv(e2, t2) {
  let n2 = {}, r2 = [];
  for (let i2 = e2.length - 1; i2 >= 0; i2--) {
    let a2 = e2[i2];
    (n2[a2.ch] = (n2[a2.ch] ?? 0) + 1) <= t2 && r2.push(a2);
  }
  return r2.reverse();
}
var $v = 864e5, ey = `— Lịch sử trò chuyện phiên trước —`, ty = (e2) => `tkl_chat_${e2}`;
function ny(e2, t2, n2 = Date.now(), r2 = 0) {
  try {
    let i2 = JSON.parse(e2.getItem(ty(t2)) ?? `[]`);
    if (!Array.isArray(i2)) return [];
    let a2 = Math.max(n2 - $v, r2);
    return Qv(i2.filter((e3) => !!e3 && typeof e3.text == `string` && typeof e3.ch == `string` && typeof e3.time == `number` && e3.time > a2 && e3.text !== `— Lịch sử trò chuyện phiên trước —`), 60);
  } catch {
    return [];
  }
}
function ry(e2, t2, n2) {
  try {
    e2.setItem(ty(t2), JSON.stringify(Qv(n2.filter((e3) => e3.text !== ey), 60)));
  } catch {
  }
}
var iy = 4500, ay = 15e3, oy = (e2 = ``) => e2 === `msg.vip.up` || e2 === `msg.vip.hail` ? 0 : e2.startsWith(`msg.tvh.`) ? 2 : 1, sy = class {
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
      let r3 = oy(t3.i18n?.k) === 2;
      return e2 - t3.time <= (r3 ? 3e4 : 6e4) && !(r3 && n2);
    }), !this.q.length) return null;
    let r2 = 0;
    for (let e3 = 1; e3 < this.q.length; e3++) oy(this.q[e3].i18n?.k) < oy(this.q[r2].i18n?.k) && (r2 = e3);
    let [i2] = this.q.splice(r2, 1);
    return this.shown.push({ at: e2, tv: oy(i2.i18n?.k) === 2 }), this.next = e2 + ay, i2;
  }
  reset() {
    this.q = [], this.shown = [], this.next = 0;
  }
}, cy = (e2) => e2 === `party` ? j.party?.id : e2 === `guild` ? j.guild?.id : void 0, J = new class {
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
  #n = l(void 0);
  get group() {
    return i(this.#n);
  }
  set group(e2) {
    u(this.#n, e2, true);
  }
  selectChannel(e2) {
    this.group = cy(e2), this.channel = e2;
  }
  groupChanged() {
    return (this.channel === `party` || this.channel === `guild`) && this.group !== cy(this.channel);
  }
  #r = l(`all`);
  get tab() {
    return i(this.#r);
  }
  set tab(e2) {
    u(this.#r, e2, true);
  }
  #i = l(`all`);
  get sys() {
    return i(this.#i);
  }
  set sys(e2) {
    u(this.#i, e2, true);
  }
  #a = l(false);
  get tall() {
    return i(this.#a);
  }
  set tall(e2) {
    u(this.#a, e2, true);
  }
  #o = l(false);
  get wantBosses() {
    return i(this.#o);
  }
  set wantBosses(e2) {
    u(this.#o, e2, true);
  }
  #s = l(false);
  get focus() {
    return i(this.#s);
  }
  set focus(e2) {
    u(this.#s, e2, true);
  }
  #c = l(``);
  get whisperTo() {
    return i(this.#c);
  }
  set whisperTo(e2) {
    u(this.#c, e2, true);
  }
  #l = l(``);
  get lastFrom() {
    return i(this.#l);
  }
  set lastFrom(e2) {
    u(this.#l, e2, true);
  }
  #u = l(0);
  get wantFocus() {
    return i(this.#u);
  }
  set wantFocus(e2) {
    u(this.#u, e2, true);
  }
  reset() {
    this.lines = [], this.selectChannel(`map`), this.tab = `all`, this.sys = `all`, this.tall = false, this.wantBosses = false, this.focus = false, this.whisperTo = ``, this.lastFrom = ``, this.wantFocus = 0;
  }
}();
function ly(e2) {
  J.selectChannel(`whisper`), J.whisperTo = e2, J.wantFocus++;
}
var uy = 150, dy = 0;
function fy(e2) {
  if (e2.hb && J.lines.some((t3) => t3.hb?.id === e2.hb.id)) return;
  let t2 = Date.now(), n2 = e2.horn ? Math.max(O(), dy) : void 0;
  n2 !== void 0 && (dy = n2 + xa);
  let r2 = { ...e2, id: ae(), time: t2, ...n2 === void 0 ? {} : { hs: n2 } };
  J.lines = Qv([...J.lines, r2], uy), e2.loud === 3 && py.push(r2), vy();
}
var py = new sy(), my = (e2) => {
  for (let t2 = J.lines.length - 1; t2 >= 0; t2--) {
    let n2 = J.lines[t2];
    if (n2.hs !== void 0 && n2.hs <= e2 && e2 < n2.hs + 1e4) return n2;
  }
}, hy = ``, gy;
function _y(e2) {
  if (!e2 || hy === e2) return;
  hy = e2;
  let t2 = [];
  try {
    t2 = ny(localStorage, e2, Date.now(), wt() ?? 0);
  } catch {
  }
  if (!t2.length) return;
  let n2 = { ch: `system`, from: ``, kind: `event`, text: ey, id: ae(), time: t2.at(-1).time };
  J.lines = [...t2.map((e3) => ({ ...e3, id: ae() })), n2, ...J.lines];
}
Ro(() => {
  if (clearTimeout(gy), hy) try {
    ry(localStorage, hy, J.lines);
  } catch {
  }
}), E(() => {
  hy = ``, dy = 0, py.reset(), J.reset();
});
function vy() {
  hy && (clearTimeout(gy), gy = setTimeout(() => {
    try {
      ry(localStorage, hy, J.lines);
    } catch {
    }
  }, 1500));
}
var yy = new class {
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
}(), by = (e2, t2 = Do.locale) => `${t2}
${e2}`, xy = (e2, t2) => {
  let n2 = { ...yy.map };
  t2 ? n2[e2] = t2 : delete n2[e2], yy.map = n2;
}, Sy = (e2) => !yy.off && e2.ch !== `system` && !!e2.text && e2.from !== T.name && ba(e2.text, Do.locale), Cy = (e2) => {
  let t2 = yy.map[by(e2)];
  return t2 && !t2.orig ? t2.out : void 0;
}, wy = (e2) => yy.map[by(e2)];
function Ty(e2) {
  let t2 = by(e2), n2 = yy.map[t2];
  if (!n2?.wait) {
    if (n2?.out) return xy(t2, n2.orig ? { out: n2.out } : { out: n2.out, orig: true });
    xy(t2, { wait: true }), $(`translate`, { text: e2, to: Do.locale }), setTimeout(() => {
      yy.map[t2]?.wait && xy(t2, void 0);
    }, 1e4);
  }
}
function Ey(e2) {
  let t2 = by(e2.text, e2.to);
  if (e2.out !== void 0) return xy(t2, { out: e2.out });
  xy(t2, void 0), e2.err === `off` && (yy.off = true), p(b(`ui.chat.tr.${e2.err ?? `fail`}`), `error`);
}
E(() => {
  yy.map = {};
});
var Y = w(() => ({ rec: false, at: 0, tap: false, playing: ``, loading: `` })), Dy = { whisper: () => y.vaWhisper, party: () => y.vaParty, guild: () => y.vaGuild, map: () => y.vaMap, sect: () => y.vaSect, world: () => y.vaWorld }, Oy = null, ky = [], Ay = null, jy, My = null, Ny = () => po.find((e2) => globalThis.MediaRecorder?.isTypeSupported?.(e2)), Py = () => !!globalThis.MediaRecorder && !!navigator.mediaDevices?.getUserMedia && !!Ny();
async function Fy(e2, t2) {
  if (Y.rec) return true;
  if (!Py()) return p(b(`ui.chat.voice.unsupported`), `error`), false;
  let n2 = cy(e2);
  try {
    Ay = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  } catch {
    return p(b(`ui.chat.voice.denied`), `error`), false;
  }
  let r2 = Ny();
  return ky = [], My = { ch: e2, to: t2, group: n2 }, Oy = new MediaRecorder(Ay, { mimeType: r2, audioBitsPerSecond: 24e3 }), Oy.ondataavailable = (e3) => {
    e3.data.size && ky.push(e3.data);
  }, Oy.start(), Hy(), Object.assign(Y, { rec: true, at: Date.now(), tap: false }), jy = setTimeout(() => void Iy(true), mo), true;
}
async function Iy(e2) {
  if (!Oy || !Y.rec) return;
  clearTimeout(jy);
  let t2 = Oy, n2 = Math.min(mo, Date.now() - Y.at), r2 = My, i2 = new Promise((e3) => {
    t2.onstop = () => e3();
  });
  t2.stop(), await i2, Ay?.getTracks().forEach((e3) => e3.stop()), Oy = null, Ay = null, Y.rec = false, Y.tap = false;
  let a2 = ky;
  if (ky = [], !e2 || r2 && r2.group !== cy(r2.ch)) return void p(b(`ui.chat.voice.cancel`), `info`);
  if (n2 < 800) return void p(b(`ui.chat.voice.short`), `info`);
  let o2 = new Blob(a2, { type: t2.mimeType.split(`;`)[0] });
  try {
    let e3 = await fetch(`${Go.url}/api/voice?ms=${n2}`, { method: `POST`, body: o2, headers: { "content-type": o2.type, authorization: `Bearer ${qo.get() ?? ``}` }, signal: AbortSignal.timeout(15e3) }), t3 = await e3.json().catch(() => ({}));
    if (!e3.ok || !t3.id) return void p((t3.i18n && Mo(t3.i18n.k) ? ee(t3.i18n) : t3.error) ?? b(`ui.chat.voice.fail`), `error`);
    if (r2 && r2.group !== cy(r2.ch)) return void p(b(`ui.chat.voice.cancel`), `info`);
    r2 && $(`chat`, r2.ch === `whisper` ? { ch: r2.ch, text: ``, to: r2.to, voice: t3.id } : { ch: r2.ch, text: ``, voice: t3.id });
  } catch {
    p(b(`ui.chat.voice.fail`), `error`);
  }
}
var Ly = null, Ry = [], zy = /* @__PURE__ */ new Map(), By = /* @__PURE__ */ new Set();
async function Vy(e2) {
  let t2 = zy.get(e2);
  if (t2) return t2;
  if (By.has(e2)) return null;
  Y.loading = e2;
  try {
    let t3 = await fetch(`${Go.url}/api/voice/${e2}`, { headers: { authorization: `Bearer ${qo.get() ?? ``}` }, signal: AbortSignal.timeout(15e3) });
    if (t3.status === 404) return By.add(e2), null;
    if (!t3.ok) return null;
    let n2 = URL.createObjectURL(await t3.blob());
    if (zy.set(e2, n2), zy.size > 30) {
      let [e3, t4] = zy.entries().next().value;
      URL.revokeObjectURL(t4), zy.delete(e3);
    }
    return n2;
  } catch {
    return null;
  } finally {
    Y.loading === e2 && (Y.loading = ``);
  }
}
function Hy() {
  Ly && (Ly.onended = Ly.onerror = null, Ly.pause()), Y.playing = ``, Co.duckVoice(false);
}
async function Uy() {
  if (Y.playing || Y.rec) return;
  let e2 = Ry.shift();
  if (!e2) return;
  let t2 = await Vy(e2);
  if (!t2) {
    By.has(e2) && p(b(`ui.chat.voice.gone`), `info`), Uy();
    return;
  }
  Ly ??= new Audio(), Ly.src = t2, Ly.volume = y.mute ? 0 : y.voiceVol, Ly.onended = Ly.onerror = () => {
    Hy(), Uy();
  }, Y.playing = e2, Co.duckVoice(true), Ly.play().catch(() => {
    Hy(), Uy();
  });
}
function Wy(e2) {
  if (Y.playing === e2) {
    Hy();
    return;
  }
  Hy(), Ry.unshift(e2), Uy();
}
function Gy(e2) {
  e2.voice && y.voice && e2.from !== T.name && e2.ch !== `system` && Dy[e2.ch]() && (Ry.length >= 6 && Ry.shift(), Ry.push(e2.voice.id), Uy());
}
E(() => {
  clearTimeout(jy), Oy && Oy.state !== `inactive` && Oy.stop(), Ay?.getTracks().forEach((e2) => e2.stop()), Oy = null, Ay = null, ky = [], My = null, Ry.length = 0, Hy();
  for (let e2 of zy.values()) URL.revokeObjectURL(e2);
  zy.clear(), By.clear();
});
var Ky = new Map(Object.values(g).map((e2) => [e2.id, [...e2.npcs]]));
function qy(e2) {
  qt(e2);
  for (let e3 of Object.values(g)) {
    let t2 = (Ky.get(e3.id) ?? []).filter((e4) => {
      let t3 = rr[e4.id]?.sect;
      return !t3 || vt(t3);
    });
    e3.npcs.splice(0, e3.npcs.length, ...t2);
  }
}
var Jy = w(() => ({ result: null })), Yy = (e2) => {
  Jy.result = e2;
}, Xy = w(() => ({ msg: null, list: [] })), Zy = (e2) => {
  Xy.msg = e2;
}, Qy = (e2) => {
  Xy.list = e2.list;
}, $y = () => g[D.mapId]?.vault && Xy.msg?.level || 0, eb = (e2) => Xy.list.reduce((t2, n2) => t2 + (ri.some((t3) => t3.id === n2.id && e2 >= t3.minLevel) ? n2.left : 0), 0), tb = w(() => ({ msg: null })), nb = (e2) => {
  tb.msg = e2;
}, rb = w(() => ({ msg: null })), ib = (e2) => {
  rb.msg = e2;
}, ab = () => g[D.mapId]?.hoangLang ?? null;
function ob() {
  let e2 = ab();
  if (e2 === null) return 0;
  let t2 = e2 > 0 ? oo(D.instance ?? ``) : -1;
  return t2 > 0 ? lo(t2, e2) : rb.msg?.level ?? 0;
}
var sb = w(() => ({ msg: null, result: null })), cb = (e2) => {
  sb.msg = e2;
}, lb = (e2) => {
  sb.result = e2;
}, ub = () => !!g[D.mapId]?.thiDau, db = w(() => ({ list: [] })), fb = (e2) => {
  db.list = e2;
}, pb = w(() => ({ msg: null, n: 0 })), mb = (e2) => {
  pb.msg = e2, pb.n++;
}, hb = w(() => ({ msg: {}, daoHoa: null, quiz: null, auction: null, result: null, quizHidden: -1 })), gb = /* @__PURE__ */ new Map();
E(() => gb.clear());
function _b(e2) {
  let t2 = hb.msg[e2.id];
  hb.msg[e2.id] = e2, e2.last?.mine && gb.get(e2.id) !== e2.last.round && (t2?.phase === `live` || t2?.me) && (hb.result = { id: e2.id, last: e2.last }), e2.last && gb.set(e2.id, e2.last.round);
}
var vb = (e2) => {
  hb.daoHoa = e2;
}, yb = (e2) => {
  e2 && (!hb.quiz || hb.quiz.endsAt !== e2.endsAt || hb.quiz.round !== e2.round) && (hb.quizHidden = -1);
  hb.quiz = e2;
}, bb = (e2) => {
  hb.auction = e2;
}, xb = () => rn(D.mapId) ?? null, Sb = () => D.mapId === tn, Cb = () => {
  let e2 = xb();
  return e2 && hb.msg[e2.id]?.level || 0;
}, X = w(() => ({ sid: ``, day: ``, sent: {} }));
function wb(e2) {
  if (Go.sid !== X.sid || e2.day > X.day) X.sid = Go.sid, X.day = e2.day, X.sent = e2.sent;
  else if (e2.day === X.day) for (let t2 of Object.keys(e2.sent)) X.sent[t2] !== true && (X.sent[t2] = e2.sent[t2]);
}
function Tb(e2, t2) {
  return D.epoch, Go.sid === X.sid && X.day === m(t2) ? X.sent[e2] : void 0;
}
function Eb() {
  for (let e2 of Object.keys(X.sent)) X.sent[e2] === false && delete X.sent[e2];
}
var Db = w(() => ({ msg: null, result: null })), Ob = (e2) => {
  Db.msg = e2;
}, kb = (e2) => {
  Db.result = e2;
}, Ab = w(() => ({ lfg: [], mine: false, lfgLoaded: false })), jb = (e2) => {
  Ab.lfg = e2.list, Ab.mine = e2.mine, Ab.lfgLoaded = true;
};
function Mb(e2) {
  let t2 = e2.items.filter((e3) => h[e3.id]).map((e3, t3) => ({ uid: `afk${t3}`, id: e3.id, qty: e3.qty }));
  fy({ ch: `system`, from: ``, kind: `loot`, gain: { ...e2.tuVi ? { tuVi: e2.tuVi } : {}, ...e2.linhThach > 0 ? { linhThach: e2.linhThach } : {}, ...t2.length ? { items: t2 } : {} }, text: [b(`ui.task.liveChat`, { time: sc(e2.minutes * 6e4), kills: e2.kills }), [`time`, `idle`, `back`].includes(e2.why) && b(`ui.task.why.${e2.why}`), e2.deaths > 0 && (e2.by ? b(`ui.task.deathsBy`, { n: e2.deaths, name: e2.by }) : b(`ui.task.deaths`, { n: e2.deaths })), e2.linhThach < 0 && b(`ui.task.liveSpent`, { n: x(-e2.linhThach) }), t2.length && b(`ui.task.liveLoot`)].filter(Boolean).join(` `) });
}
var Nb = w(() => ({ state: null, open: Za.on, marketLt: $a.on, vip: Qa.min })), Pb = [];
function Fb(e2) {
  e2 && (Pb = e2.mine.confirmed && e2.theirs.confirmed ? [...e2.theirs.lt > 0 ? [{ cur: `ltThuong`, qty: e2.theirs.lt }] : [], ...e2.theirs.items.map((e3) => ({ item: e3 }))] : []), Nb.state = e2, !!e2 != !!N.windows.trade && M(`trade`, !!e2);
}
function Ib() {
  let e2 = Pb;
  Pb = [], _p(e2);
}
function Lb() {
  Nb.open = Za.on, Nb.marketLt = $a.on, Nb.vip = Qa.min;
}
var Rb = (e2 = zb()) => e2 ? e2 === `vip` ? b(`msg.trade.needVip`, { n: Nb.vip }) : b(e2 === `geo` ? `msg.trade.lockGeo` : `msg.trade.lockGamota`) : ``, zb = () => R.tradeLock ?? (Bb() ? `vip` : void 0), Bb = () => (Nb.vip, Xa(R.wallet.topupVnd ?? 0) > 0), Vb = () => !d.isNativePlatform() && typeof Notification < `u`;
async function Hb() {
  return Vb() ? Notification.permission === `granted` || Notification.permission !== `denied` && await Notification.requestPermission() === `granted` : false;
}
function Ub(e2, t2 = ``) {
  if (y.notify && Vb() && Notification.permission === `granted` && document.visibilityState !== `visible`) try {
    new Notification(e2, { body: t2, icon: `/assets/icon/crowned-skull.webp`, tag: e2 });
  } catch {
  }
}
var Wb = () => !d.isNativePlatform() && typeof navigator < `u` && `serviceWorker` in navigator && typeof PushManager < `u`, Gb = false;
Fo(() => {
  Gb && y.notify && Kb(true);
});
async function Kb(e2) {
  if (!Wb()) return false;
  try {
    let t2 = await navigator.serviceWorker.ready, n2 = await t2.pushManager.getSubscription();
    if (!e2) return n2 && (await Ko.pushOff(n2.endpoint).catch(() => {
    }), await n2.unsubscribe()), true;
    if (typeof Notification > `u` || Notification.permission !== `granted`) return false;
    let { key: r2 } = await Ko.pushKey();
    if (!r2) return false;
    let i2 = n2 ?? await t2.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: qb(r2) });
    return await Ko.pushOn(i2.toJSON(), y.pushOff, Do.locale, Intl.DateTimeFormat().resolvedOptions().timeZone), Gb = true, true;
  } catch (e3) {
    return console.warn(`[push]`, e3), false;
  }
}
var qb = (e2) => Uint8Array.from(atob(e2.replace(/-/g, `+`).replace(/_/g, `/`).padEnd(Math.ceil(e2.length / 4) * 4, `=`)), (e3) => e3.charCodeAt(0)), Jb = () => S.short ? 3 : 5, Yb, Xb = (e2) => (Yb ??= new Map(Object.keys(h).map((e3) => [F.item(e3), e3]))).get(e2.replace(/ ×\d+$/, ``)), Zb = (e2, t2) => t2 && e2.includes(t2) ? e2.replace(t2, `\0`).split(` · `).map((e3) => e3.replace(`\0`, t2)) : e2.split(` · `);
function Qb(e2, t2) {
  let n2 = /* @__PURE__ */ new Map();
  for (let t3 of e2) t3.kind === `loot` && Zb(t3.text, t3.item ? F.item(t3.item) : ``).forEach((e3, r2) => {
    let i2 = t3.item && e3.includes(F.item(t3.item)) ? t3.item : Xb(e3), a2 = i2 && h[i2] ? i2 : ``, o2 = !!a2 && e3 === F.item(a2), s2 = o2 ? `i:${a2}` : `${t3.id}-${r2}`, c2 = n2.get(s2);
    n2.delete(s2), n2.set(s2, { key: s2, s: e3, id: a2, n: (c2?.n ?? 0) + (o2 ? Math.max(1, a2 === t3.item ? t3.qty ?? 1 : 1) : 0) });
  });
  return [...n2.values()].slice(-t2);
}
var $b = /^msg\.(boss\.(capped\w*|short|ipCap)|fieldLeader\.capped)$/;
function ex(e2) {
  if ($b.test(e2.k)) return { says: [e2], rest: null };
  let t2 = e2.k === `msg.loot.lines` ? e2.p?.lines : void 0;
  if (!t2 || typeof t2 != `object` || !(`$list` in t2)) return null;
  let n2 = t2.$list.filter((e3) => typeof e3 == `object` && `k` in e3 && $b.test(e3.k));
  if (!n2.length) return null;
  let r2 = t2.$list.filter((e3) => !n2.includes(e3));
  return { says: n2, rest: r2.length ? { ...e2, p: { ...e2.p, lines: { ...t2, $list: r2 } } } : null };
}
var tx = w(() => ({ on: false, bySummon: false })), nx, rx, ix = ``, ax = null, ox = false, sx = null, cx = 0, lx = /* @__PURE__ */ new Set([`w`, `a`, `s`, `d`, `arrowup`, `arrowdown`, `arrowleft`, `arrowright`]);
function ux(e2) {
  let t2 = e2.target;
  (!t2 || t2.tagName !== `INPUT` && t2.tagName !== `TEXTAREA`) && lx.has(e2.key.toLowerCase()) && _x();
}
function dx(e2) {
  let t2 = g[e2];
  if (!t2?.instanced) return null;
  if (t2.war) return `chienSu`;
  if (t2.hoangLang !== void 0) return co;
  let n2 = Object.values(yi).find((t3) => t3.map === e2 && !t3.guild);
  return n2 ? n2.tower ? `tranThapSu` : `biCanhSu` : null;
}
function fx(e2, t2) {
  let n2 = j.party?.id;
  px(), nx = setTimeout(() => {
    nx = void 0, Os(`summon`, e2);
    let t3 = j.party;
    t3?.summon && t3.leader === e2 && (n2 === void 0 || t3.id === n2) && gx(true);
  }, Math.max(0, Math.min(Kn, t2 - O())));
}
function px() {
  clearTimeout(nx), nx = void 0;
}
function mx() {
  px(), gx(true);
}
function hx() {
  let e2 = j.party, t2 = e2?.leader;
  if (tx.bySummon && e2 && !e2.summon) {
    _x(true), p(b(`ui.party.summonEnded`), `info`);
    return;
  }
  if (!e2 || !t2 || t2 === T.name) {
    _x(!!T.auto);
    return;
  }
  if ((T.hp ?? 1) <= 0) {
    sx = null;
    return;
  }
  let n2 = e2.members.find((e3) => e3.name === t2);
  if (zo.near.some((e3) => e3.name === t2) || n2?.map === D.mapId) {
    if (ix = ``, T.auto && T.lead) {
      sx = Z.room;
      return;
    }
    if (sx && sx === Z.room) {
      _x();
      return;
    }
    if (ox && kv() === ax && Lv(), ox = false, Date.now() - cx < 3e3) return;
    cx = Date.now(), $(`auto`, { on: true, lead: true });
    return;
  }
  if (ox && kv() !== ax) {
    _x();
    return;
  }
  if (n2?.online && n2.map && n2.map !== D.mapId && n2.map !== ix && g[n2.map]) {
    ix = n2.map, T.auto && (sx = null, $(`auto`, { on: false }));
    let e3 = dx(n2.map);
    if (e3) {
      Iv(e3), ax = kv(), ox = true, p(b(`ui.party.followDoor`, { name: t2 }), `info`);
      return;
    }
    if (g[n2.map].instanced) return;
    let [r2, i2] = g[n2.map].spawn;
    Mv({ map: n2.map, x: r2, y: i2, label: t2 }), ax = kv(), ox = true;
  }
}
function gx(e2 = false) {
  if (tx.on) {
    e2 && (tx.bySummon = true);
    return;
  }
  tx.on = true, tx.bySummon = e2, ix = ``, ox = false, sx = null, cx = 0, addEventListener(`keydown`, ux, { capture: true }), rx = setInterval(hx, 700), hx(), p(b(`ui.party.followOn`, { name: j.party?.leader ?? `` }), `info`);
}
Ro(() => {
  px(), _x();
}), E(() => {
  ix = ``, sx = null;
});
function _x(e2 = false) {
  tx.on && (tx.on = false, tx.bySummon = false, clearInterval(rx), rx = void 0, removeEventListener(`keydown`, ux, { capture: true }), ox && kv() === ax && Lv(), (T.auto ? T.lead : e2) && $(`auto`, { on: e2 }), ax = null, ox = false, sx = null);
}
var vx = (e2) => {
  let t2 = _i(e2);
  return t2 ? uo(t2.until, t2.reason) : ni(e2) ?? e2;
}, yx = (e2) => ee(vx(e2)), bx = false, xx = () => Go.url || location.origin, Sx = 15e3, Cx = 6, wx = 9e5, Tx = Ox(() => localStorage, `tkl_mid`, () => void 0), Ex = Ox(() => sessionStorage, `tkl_dev`, () => Dx());
function Dx() {
  return crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (e2) => e2.toString(16).padStart(2, `0`)).join(``);
}
function Ox(e2, t2, n2) {
  try {
    let n3 = e2(), r2 = n3.getItem(t2);
    return r2 || (r2 = Dx(), n3.setItem(t2, r2)), r2;
  } catch {
    return n2();
  }
}
var Z = { room: null, traveling: false };
function kx() {
  let e2 = D.epoch;
  return () => Z.traveling || D.epoch !== e2;
}
var Q = 0;
Ro(() => {
  Q++;
  let e2 = Z.room;
  Z.room = null, Z.traveling = false, Jx = false, jx(), e2?.leave().catch(() => {
  });
}), E(() => {
  Bx.clear(), Wx = void 0, Mx = void 0, bx = false;
});
var Ax = { fx: (e2) => {
}, correct: (e2) => {
} };
function jx() {
  Ax.fx = () => {
  }, Ax.correct = () => {
  };
}
var Mx, Nx;
function $(e2, t2, transportOptions) {
  if (e2 === `chat` && typeof t2?.text === `string` && [`/admin`, `/sepay`].includes(t2.text.trim().toLowerCase())) {
    window.dispatchEvent(new Event(t2.text.trim().toLowerCase() === `/sepay` ? `tkl-sepay-open` : `tkl-admin-open`));
    return;
  }
  const sent = Z.room?.send(e2, t2, transportOptions) ?? false;
  if (e2 === `auto` && ({ hunt: Mx, lead: Nx } = t2), e2 === `equip` || e2 === `swordSkin` || e2 === `petOut` || (e2 === `cos` || e2 === `title`) && t2.id) Co.sfx(`equip`);
  else if (e2 === `useItem`) {
    let e3 = T.inventory?.find((e4) => e4.uid === t2.uid), n2 = e3 && h[e3.id]?.use;
    n2 && (n2.hpPct || n2.mpPct || n2.effect) && Co.sfx(`potion`);
  }
  return sent;
}
async function Px(e2, t2 = ``, n2 = ``, r2 = 0) {
  let i2 = Q;
  qy(wt());
  let a2 = D.screen === `game` && e2 === D.mapId && t2 === D.instance, o2 = !!n2 && a2;
  o2 && !r2 && (r2 = _s.line);
  let s2 = T.auto ? o2 || a2 && r2 > 0 ? { on: true, ...Mx ? { hunt: Mx } : {}, ...Nx ? { lead: true } : {} } : e2 === `dienVoTruong` && !a2 ? { on: true } : null : null;
  Z.traveling = true, D.quiet = o2, o2 || (bo(e2, D.mapId), D.screen = `loading`, D.worldReady = false);
  {
    let e3 = Uo(`tkl_loadSect`);
    e3 && To(`art/load-${e3}`) && rs(wo(`art/load-${e3}`));
  }
  D.mapId = e2, Ho(`tkl_lastMap`, e2), D.instance = t2, _s.line = r2, _s.list = null, Zy(null), t2 && pb.msg?.act === `tower` && (pb.msg = null), N.dialog = null, N.npc = null, N.target = null, e2 === `luanKiemDai` && (N.windows.arena = false), xd(null), Ps(null), Fb(null);
  let c2 = Z.room;
  if (Z.room = null, jx(), c2 && await Promise.race([c2.leave().catch(() => {
  }), new Promise((e3) => setTimeout(e3, 1e3))]), i2 !== Q) return;
  try {
    await Oo();
  } catch {
    if (i2 !== Q) return;
    Z.traveling = false, D.error = { k: `ui.settings.langFail` }, D.screen = `login`;
    return;
  }
  if (i2 !== Q) return;
  let l2 = null, u2 = 0, d2 = Zo();
  for (let e3 = 0; e3 < Cx && !l2; e3++) {
    if (i2 !== Q) return;
    try {
      l2 = await Ix(new dc(xx()).joinOrCreate(`map`, { token: qo.get(), mapId: D.mapId, v: 154, device: Ex, ...Tx ? { mid: Tx } : {}, ...D.instance ? { instance: D.instance } : {}, line: r2 || 1, ...n2 ? { resume: n2 } : {}, ...d2 ? { diag: d2 } : {} }), Sx, (e4) => {
        e4.leave();
      });
    } catch (t3) {
      if (i2 !== Q) return;
      let { message: a3, code: o3 } = Fx(t3), s3 = fi(a3);
      if (o3 === 409 && a3 === `Tuyến chưa mở.` && r2 !== 1) {
        r2 = 1, _s.line = 1;
        continue;
      }
      if (s3 && g[s3]) {
        D.screen = `loading`, D.worldReady = false, D.mapId = s3, D.instance = ``, r2 = 0;
        continue;
      }
      let c3 = o3 === _.LINE ? fo(a3) : null;
      if (c3 !== null) {
        !c3 && r2 && p(b(`ui.line.joinFull`, { line: r2 }), `info`), r2 = c3, _s.line = c3;
        continue;
      }
      if (o3 === _.VAULT_CLOSED && D.instance && D.mapId === `tranMon`) {
        ev.stepOffGate = true, D.screen = `loading`, D.worldReady = false, D.mapId = gt.map, D.instance = ``, p(yx(a3), `error`);
        continue;
      }
      if (o3 === _.VAULT_CLOSED && D.instance) {
        let e4 = !!g[D.mapId]?.instanced, t4 = !!g[D.mapId]?.home, n3 = !!g[D.mapId]?.sectTrial;
        D.screen = `loading`, D.worldReady = false, D.mapId = Xi.map, D.instance = ``, n3 || p(b(t4 ? `ui.gv.closed` : e4 ? `ui.net.eventClosed` : `ui.net.vaultClosed`), `error`);
        continue;
      }
      if (o3 === _.CROSS && is()) {
        os();
        return;
      }
      if (o3 === _.CROSS) {
        D.error = vx(a3), D.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === _.BAD_TOKEN || o3 === _.BANNED) {
        qo.clear(), D.error = vx(a3), D.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === _.SEATS || o3 === _.SEATS_DEVICE || o3 === _.FULL) {
        D.error = vx(a3), D.errorContact = o3 === _.SEATS, D.seatRetry = true, D.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === _.SESSION_ENDED && n2) {
        D.error = { k: `ui.conn.kickedNote` }, D.screen = `login`, Z.traveling = false;
        return;
      }
      if (o3 === _.OUTDATED && ns()) return;
      if (o3 === _.OUTDATED && Date.now() - (u2 ||= Date.now()) < wx) {
        if (await new Promise((e4) => setTimeout(e4, 5e3)), i2 !== Q) return;
        if (await ts()) {
          es();
          return;
        }
        e3--;
        continue;
      }
      if (o3 === _.OUTDATED) {
        D.error = { k: `ui.net.outdated` }, D.screen = `login`, Z.traveling = false;
        return;
      }
      if (n2) throw Z.traveling = false, t3;
      if (Jo(o3) && e3 < 5) {
        e3 === 0 && p(b(`ui.conn.retrying`), `info`), await new Promise((t4) => setTimeout(t4, Math.min(1e3 * 2 ** e3, 8e3)));
        continue;
      }
      D.error = { k: `ui.net.enterFailed`, p: { msg: vx(a3) } }, D.screen = `login`, Z.traveling = false;
      return;
    }
  }
  if (i2 !== Q) {
    l2?.leave().catch(() => {
    });
    return;
  }
  if (!l2) {
    Z.traveling = false, D.error = { k: `ui.net.enterRefused` }, D.screen = `login`;
    return;
  }
  Z.room = l2, y.notify && !bx && (bx = true, Kb(true)), Xx(l2), s2 && $(`auto`, s2), o2 ? l2.onStateChange.once(() => {
    Z.room === l2 && D.epoch++;
  }) : D.epoch++;
  let f2 = g[D.mapId], ee2 = f2 && !f2.safe && !f2.hidden ? ` · ${b(f2.peace ? `ui.pk.zone.peace` : `ui.pk.zone.pk`)}` : ``;
  f2 && (N.mapTitle = { name: Gs(D.mapId), subtitle: A.xinfo.home ? `` : F.mapSubtitle(D.mapId) ?? ``, level: F.mapLevelRange(D.mapId) + ee2, at: Date.now() }), N.connection = `ok`, Z.traveling = false;
}
function Fx(e2) {
  if (e2 instanceof uc) return { message: e2.message, code: typeof e2.code == `number` ? e2.code : 0 };
  if (e2 instanceof Error && e2.name === `ServerError`) {
    let t2 = e2.code;
    return { message: e2.message, code: typeof t2 == `number` ? t2 : 0 };
  }
  return { message: e2 instanceof Error ? e2.message : String(e2), code: 0 };
}
function Ix(e2, t2, n2) {
  return new Promise((r2, i2) => {
    let a2 = false, o2 = setTimeout(() => {
      a2 = true, i2(Error(b(`ui.net.timeout`)));
    }, t2);
    e2.then((e3) => {
      clearTimeout(o2), a2 ? n2?.(e3) : r2(e3);
    }, (e3) => {
      clearTimeout(o2), i2(e3);
    });
  });
}
function Lx(e2) {
  return y.autoParty === `all` ? true : y.autoParty === `friends` ? !!j.friends?.some((t2) => t2.name === e2) || !!j.guild?.members.some((t2) => t2.name === e2) : false;
}
var Rx = null;
function zx() {
  if (!T.id) return;
  let e2 = y.autoParty;
  if (Nn(T).party === e2) {
    Rx = null;
    return;
  }
  Rx !== e2 && (Rx = e2, $(`autoCfg`, { party: e2 }));
}
var Bx = /* @__PURE__ */ new Map(), Vx = { "msg.gv.planted": `gv-plant`, "msg.gv.harvested": `gv-harvest`, "msg.gv.cared": `gv-care`, "msg.gv.helped": `gv-care`, "msg.gv.stole": `gv-steal`, "msg.gv.revenged": `gv-steal`, "msg.gv.repelled": `gv-repel`, "msg.gv.take.done": `gv-eat`, "msg.gv.take.auto": `gv-eat`, "msg.gv.up.done": `gv-up`, "msg.gv.brew.vo": `gv-lo`, "msg.gv.brew.van": `gv-lo`, "msg.gv.thucDone": `hatch`, "msg.gv.mutated": `claim`, "msg.gv.luUp": `claim`, "msg.gv.ord.turned": `gv-seal`, "msg.gv.fish.got": `gv-fish`, "msg.gv.fish.rare": `gv-camly`, "msg.gv.wood.got": `gv-wood`, "msg.gv.craft.done": `gv-craft`, "msg.gv.ev.hac": `claim`, "msg.gv.ev.thuongLu": `claim`, "msg.gv.ev.loc": `claim`, "msg.gv.ev.yeu": `claim`, "msg.war.kill": `claim`, "msg.war.signedUp": `claim`, "msg.war.rankUp": `quest` }, Hx = { "msg.war.beginTitle": `war-horn`, "msg.war.tuongUpTitle": `war-horn`, "msg.war.tuongDownTitle": `war-slay`, "msg.cultivation.breakthroughFail": `forge-fail`, "msg.cultivation.breakthroughGuarded": `forge-fail`, "msg.pet.hatched": `hatch`, "msg.cultivation.progress": `lvl`, "msg.dv.broke": `dv-break`, "msg.boss.vuc": `yv-open`, "msg.boss.vucBroken": `yv-break`, "msg.boss.vucDao": `yv-break`, "msg.vault.pillarDown": `tk-pillar`, "msg.vault.pillarsLost": `tk-pillar` }, Ux = /* @__PURE__ */ new Set([`msg.km.done`, `msg.km.canhUp`, `msg.lt.trong`, `msg.lt.batDiet`, `msg.nt.stage`, `msg.pt.star`, `msg.pt.unlock`, `msg.pt.awake`]), Wx, Gx = 0, Kx = { room: null, patch: -1, byN: /* @__PURE__ */ new Map() }, qx = (e2) => {
  let t2 = Z.room;
  Kx.room !== t2 && (Kx = { room: t2, patch: -1, byN: /* @__PURE__ */ new Map() });
  let n2 = Kx.byN.get(e2);
  return n2 === void 0 && Kx.patch !== Gx && (Kx.patch = Gx, t2?.state?.players.forEach((e3, t3) => {
    e3.n && Kx.byN.set(e3.n, t3);
  }), n2 = Kx.byN.get(e2)), n2;
}, Jx = false, Yx = { growBench: (e2) => {
  window.dispatchEvent(new CustomEvent(`tkl-grow-bench`, { detail: e2 }));
}, mech: (e2) => {
  R.mech = e2;
}, me: (e2) => {
  let t2 = !!e2.id && e2.id !== T.id;
  e2.now && Io(e2.now);
  let { now: n2, ...r2 } = e2, i2 = T, a2 = `id` in e2;
  for (let e3 in r2) {
    let t3 = r2[e3];
    if (e3 === `effects`) {
      const entries = Array.isArray(t3) ? t3.map((effect) => [effect?.id, effect]) : Object.entries(t3 ?? {});
      t3 = entries.flatMap(([id, effect]) => effect && typeof effect === `object` && (effect.id ?? id) ? [{
        ...effect,
        id: effect.id ?? id,
        until: Number(effect.until ?? effect.ends ?? 0),
        ends: Number(effect.ends ?? effect.until ?? 0),
        stacks: Number(effect.stacks ?? 1)
      }] : []);
    }
    if (e3 === `inventory`) {
      let n3 = localBagReuse(i2[e3], t3);
      i2[e3] !== n3 && (i2[e3] = n3);
      continue;
    }
    if (typeof t3 != `object` || !t3) {
      i2[e3] !== t3 && (i2[e3] = t3);
      continue;
    }
    if (e3 === `dq`) {
      let n3 = JSON.stringify(t3);
      if (Bx.get(e3) === n3) continue;
      Bx.set(e3, n3);
    } else if (a2 && i2[e3] !== void 0 && JSON.stringify(i2[e3]) === JSON.stringify(t3)) continue;
    i2[e3] = t3;
  }
  if (t2 && Np(), a2 && (Rx = null), zx(), e2.originPending === false && nu(), T.name && _y(T.name), D.screen === `loading` && T.quests && (D.screen = `game`), e2.quests) {
    let t3 = Wx && Wx.name === T.name ? Wx.q : void 0;
    Wx = { name: T.name ?? ``, q: e2.quests }, gu(t3, e2.quests);
  }
}, toast: (e2) => {
  let t2 = e2.kind === `loot` && e2.i18n ? ex(e2.i18n) : null;
  if (e2.stamp) {
    let t3 = ee(e2.stamp.title).replace(/!$/, ``);
    ne(t3, e2.stamp.sub ? ee(e2.stamp.sub) : ``, e2.stamp.emblem, e2.stamp.honor, Hx[e2.stamp.title.k], e2.stamp.sub?.p), Ub(t3, e2.stamp.sub ? ee(e2.stamp.sub) : ``);
  } else if (e2.kind === `big` && e2.i18n && Ux.has(e2.i18n.k) && N.windows.tuLuyen) p(ee(e2.i18n), `info`);
  else if (e2.kind === `big`) {
    let [t3 = ``, n2] = te(e2).split(` — `);
    ne(t3.replace(/!$/, ``), n2 ?? ``, void 0, void 0, e2.i18n ? Hx[e2.i18n.k] : void 0), Ub(t3.replace(/!$/, ``), n2 ?? ``);
  } else if (t2) {
    for (let e3 of t2.says) p(e3, `info`);
    (t2.rest || e2.item) && p(t2.rest ? ee(t2.rest) : F.item(e2.item), `loot`, e2.item ? { item: e2.item, qty: e2.qty } : void 0, Vx[e2.i18n.k]);
  } else p({ ...e2, text: te(e2) ?? `` }, e2.kind, e2.item ? { item: e2.item, qty: e2.qty } : void 0, e2.i18n ? Vx[e2.i18n.k] : void 0);
  e2.i18n?.k.startsWith(`msg.gv.`) && pl(e2.i18n), e2.i18n?.k === `msg.trade.done` && Ib();
}, chat: (e2) => {
  fy(e2), Gy(e2), e2.ch === `whisper` && e2.to && e2.from !== T.name && (J.lastFrom = e2.from), e2.ch === `system` && (e2.kind === `boss` || e2.kind === `event`) && Ub(te(e2), te(e2));
}, party: (e2) => {
  let t2 = j.party;
  (!e2 || t2 && (e2.id !== t2.id || e2.leader !== t2.leader || t2.summon && !e2.summon)) && px(), Ss(e2);
}, partyHp: (e2) => {
  let t2 = j.party;
  t2?.id === e2.id && t2.members.length === e2.hp.length && e2.hp.forEach((e3, n2) => {
    let r2 = t2.members[n2];
    r2.hp !== e3 && (r2.hp = e3);
  });
}, invite: (e2) => {
  if (e2.kind === `party` && Lx(e2.from)) {
    $(`inviteReply`, { kind: `party`, from: e2.from, accept: true }), p(b(`ui.party.autoJoined`, { name: e2.from }), `info`);
    return;
  }
  if (e2.kind === `apply` && Lx(e2.from)) {
    $(`inviteReply`, { kind: `apply`, from: e2.from, accept: true });
    return;
  }
  e2.kind === `summon` && fx(e2.from, e2.expires), ys(e2);
}, fx: (e2) => {
  document.hidden || Ax.fx(dr(e2, qx));
}, correct: (e2) => {
  Ax.correct(e2);
  if (e2.teleport && localTeleportTarget) {
    const t2 = localTeleportTarget;
    localTeleportTarget = null;
    if (Ov === t2) Mv(t2);
  }
}, travel: (e2) => {
  Px(e2.map, e2.instance, ``, e2.line);
}, lines: (e2) => {
  hs(e2), gs(D.mapId, e2.line);
}, bosses: (e2) => {
  if (yl(e2.list), J.wantBosses) {
    J.wantBosses = false;
    for (let e3 of xl(O())) fy(e3);
  }
}, market: (e2) => nd(e2), marketPrice: (e2) => {
  ed.prices[e2.key] = e2.med ?? null;
}, mail: (e2) => rd(e2), guild: (e2) => Es(e2), guilds: (e2) => ws(e2.list), inspect: (e2) => Cs(e2), rank: (e2) => vs(e2), friends: (e2) => xs(e2.list, e2.reqs), enemies: (e2) => bs(e2.list), bounties: (e2) => ks(e2.list), sworn: (e2) => As(e2.group), mentorBoard: (e2) => {
  j.mentorBoard = e2.list;
}, friendStatus: (e2) => Ds(e2), war: (e2) => Vs(e2), warPts: (e2) => re.fn?.(e2.n, `pts`, b(`ui.war.points`)), warFeed: (e2) => Ks(e2), died: (e2) => {
  k.died = { ...e2, at: Date.now() };
}, tinhVuc: (e2) => zs(e2), tinhVucEnd: (e2) => $s(e2), tinhVucHall: (e2) => Fs(e2), actAlert: (e2) => Yv(e2), tranMon: tv, vault: (e2) => Zy(e2), vaults: (e2) => Qy(e2), wallet: (e2) => xc(e2), geo: (e2) => {
  R.geoOff = e2.off, R.tradeLock = e2.trade;
}, trade: (e2) => Fb(e2), shop: (e2) => Cc(e2), ltExchangeInfo: (e2) => jp(e2), ltExchange: (e2) => Mp(e2), smithResult: (e2) => Yy(e2), exBought: (e2) => Sc(e2), wheel: (e2) => Dc(e2), kd: (e2) => _c(e2), kdFeed: (e2) => vc(e2), ptDraw: (e2) => yc(e2), ttDrawn: (e2) => bc(e2), eventRank: (e2) => Ec(e2), raceMine: (e2) => Tc(e2), translated: (e2) => Ey(e2), eventPool: (e2) => wc(e2), firsts: (e2) => Oc(e2), crowns: (e2) => {
  oc.by = e2;
}, tide: (e2) => nb(e2), dmgRank: (e2) => Ys(e2), contest: (e2) => _b(e2), guildRewardMail: (e2) => wb(e2), hoangLang: (e2) => ib(e2), thiDau: (e2) => cb(e2), thiDauResult: (e2) => lb(e2), siege: (e2) => Zs(e2), siegeHold: (e2) => Js(e2), statues: (e2) => fb(e2.list), tongVanList: (e2) => Is(e2), tongVanHud: (e2) => Qs(e2), garden: (e2) => Lc(e2), gvFriends: (e2) => {
  z.friends = e2.list;
}, gvTop: (e2) => {
  z.top = e2.list;
}, tongVanResult: (e2) => Bs(e2), actResult: (e2) => mb(e2), daoHoa: (e2) => vb(e2), quiz: (e2) => yb(e2), auction: (e2) => bb(e2), arena: (e2) => Ob(e2), cross: (e2) => {
  A.xinfo = e2;
}, crossGo: (e2) => {
  Jx = true, as(e2).catch((e3) => {
    p(e3 instanceof Error ? e3.message : String(e3), `error`), es();
  });
}, arenaResult: (e2) => {
  kb(e2), e2.log.length || (N.windows.arena = true);
}, payUrl: (e2) => Ac(e2), lfg: (e2) => jb(e2), allies: (e2) => yd(e2), partner: (e2) => bd(e2), wedding: (e2) => xd(e2), spar: (e2) => Ps(e2), afk: (e2) => Mb(e2), tuTam: (e2) => {
  e2.away && Eo(() => import("../shared/boot.v3.js").then((e3) => e3.logout()), []);
}, liveContent: (e2) => {
  ro(e2), R.topupCurrency = to.currency, Lb(), `open` in e2 && qy(e2.open);
}, festival: (e2) => pd(e2), trk: (e2) => So(e2.e, e2.p, e2) };
function Xx(e2) {
  installSoulPkUi(e2);
  let t2 = Q;
  for (let [n3, r3] of Object.entries(Yx)) e2.onMessage(n3, n3 === `me` || n3 === `fx` ? (e3) => {
    t2 === Q && Z.room === e2 && r3(e3);
  } : (e3) => {
    t2 === Q && Z.room === e2 && (ic(e3), r3(e3));
  });
  e2.onError((e3, t3) => {
    console.error(`[room ${e3}]`, t3);
  }), e2.onStateChange(() => {
    Gx++;
  }), e2.reconnection.minUptime = 0, e2.reconnection.maxDelay = 3e3, e2.reconnection.maxRetries = 20;
  let n2, r2, localEpisode, i2 = () => {
    clearInterval(n2), n2 = void 0, r2 = void 0;
  }, a2 = $o(e2);
  e2.onDrop((t3) => {
    Yo(t3), localEpisode = Xo(), N.connection = `lost`, gs(D.mapId, _s.line), Eb(), n2 ??= setInterval(() => {
      let t4 = e2.connection.transport.ws;
      if (t4?.readyState !== WebSocket.CONNECTING) {
        r2 = void 0;
        return;
      }
      r2 === t4 ? (r2 = void 0, e2.connection.close(4010, `reconnect timeout`)) : r2 = t4;
    }, 3e3);
  }), e2.onReconnect(() => {
    i2(), Qo(`auto_reconnected`, localEpisode), localEpisode = null, N.connection = `ok`, B.pending && gd(), Np();
  }), e2.onLeave((t3, n3) => {
    if (i2(), a2(), !(Z.room !== e2 || Z.traveling)) {
      if (t3 === Cr.CROSS) {
        n3 === `home` ? os() : setTimeout(() => {
          Jx || es();
        }, 3e3);
        return;
      }
      Yo(t3), N.connectionMsg = t3 === Cr.REPLACED || t3 === Cr.BANNED || t3 === Cr.REJOIN ? yx(n3 ?? ``) : ``, N.connection = t3 === Cr.REPLACED ? `kicked` : t3 === Cr.BANNED ? `banned` : `lost`, N.connection === `lost` ? (Eb(), tS(e2.sessionId, Xo())) : Qo(N.connection === `kicked` ? `session_replaced` : `account_banned`, localEpisode);
    }
  });
}
var Zx = false, Qx = false, $x = () => {
  Qx && (document.hidden || D.screen === `login` || D.screen === `loading`) && (Qo(`client_update`), ns());
}, eS = async () => {
  !Qx && await ts() && (Qx = true), $x();
};
setInterval(() => void eS(), 18e4), document.addEventListener(`visibilitychange`, () => {
  document.hidden ? $x() : eS();
});
async function tS(e2, episode) {
  if (Zx) return;
  Zx = true;
  let t2 = Q;
  try {
    for (let n2 = 1e3; N.connection === `lost` && t2 === Q; n2 = Math.min(n2 * 2, 4e3)) {
      if (await new Promise((e3) => setTimeout(e3, n2 * (0.5 + Math.random()))), N.connection !== `lost` || t2 !== Q) return;
      if (await fetch(new URL(`/readyz`, Go.url || location.origin), { cache: `no-store`, signal: AbortSignal.timeout(3e3) }).then((e3) => e3.ok, () => false)) {
        if (await ts()) {
          Qo(`client_update`, episode);
          Qx = true, N.connection = `update`, $x();
          return;
        }
        try {
          await Px(D.mapId, D.instance, e2), Z.room && Qo(`auto_reconnected`, episode);
          return;
        } catch {
        }
      }
    }
  } finally {
    Zx = false, episode?.manual || Qo(`retry_abandoned`, episode);
  }
}
export { ey as $, Bl as $a, pf as $i, qm as $n, Pp as $r, zg as $t, ub as A, Qu as Aa, zf as Ai, Sh as An, ll as Ao, Zp as Ar, G_ as At, Wy as B, Ju as Ba, Rf as Bi, G as Bn, ul as Bo, Lp as Br, o_ as Bt, hb as C, Mu as Ca, nf as Ci, Hh as Cn, Vc as Co, qp as Cr, nv as Ct, pb as D, Vu as Da, jf as Di, Oh as Dn, dl as Do, Qp as Dr, Yg as Dt, Sb as E, Bu as Ea, cf as Ei, wh as En, Kc as Eo, mm as Er, K_ as Et, Xy as F, Wu as Fa, kf as Fi, fh as Fn, Jc as Fo, rm as Fr, Y_ as Ft, Cy as G, ju as Ga, af as Gi, Th as Gn, Pc as Go, lm as Gr, V_ as Gt, Iy as H, Gu as Ha, Nf as Hi, dh as Hn, rl as Ho, Rp as Hr, p_ as Ht, eb as I, qu as Ia, Of as Ii, xh as In, il as Io, im as Ir, M_ as It, J, Cu as Ja, Ef as Ji, Ch as Jn, gc as Jo, Wp as Jr, rg as Jt, wy as K, Eu as Ka, Sf as Ki, Lh as Kn, mc as Ko, am as Kr, L_ as Kt, $y as L, Yu as La, Df as Li, hh as Ln, Wc as Lo, Up as Lr, B_ as Lt, ab as M, zu as Ma, lf as Mi, jh as Mn, Zc as Mo, Yp as Mr, X_ as Mt, ob as N, Iu as Na, Af as Ni, mh as Nn, $c as No, tm as Nr, q_ as Nt, db as O, Fu as Oa, _f as Oi, Uh as On, qc as Oo, $p as Or, Xg as Ot, tb as P, Ru as Pa, mf as Pi, Ih as Pn, Xc as Po, Xp as Pr, J_ as Pt, iy as Q, Vl as Qa, bf as Qi, Hm as Qn, H as Qr, ng as Qt, Jy as R, Xu as Ra, Ff as Ri, lh as Rn, tl as Ro, Vp as Rr, N_ as Rt, Tb as S, td as Sa, rf as Si, Hg as Sn, Bc as So, Tm as Sr, ev as St, Cb as T, Lu as Ta, Mf as Ti, Fh as Tn, zc as To, fm as Tr, rv as Tt, Y as U, Du as Ua, of as Ui, uh as Un, fl as Uo, Bp as Ur, s_ as Ut, Fy as V, Nu as Va, Pf as Vi, gh as Vn, Uc as Vo, zp as Vr, U_ as Vt, Sy as W, Ou as Wa, ef as Wi, Bh as Wn, cl as Wo, um as Wr, F_ as Wt, py as X, bu as Xa, sf as Xi, ah as Xn, Fp as Xr, _g as Xt, my as Y, tu as Ya, hf as Yi, vh as Yn, hc as Yo, em as Yr, vg as Yt, ly as Z, uu as Za, Tf as Zi, ih as Zn, Np as Zr, Zh as Zt, Fb as _, fd as _a, Hf as _i, hg as _n, bl as _o, U as _r, Bv as _t, Z as a, Vd as aa, lp as ai, Cg as an, hu as ao, Ym as ar, Lv as at, Ab as b, hd as ba, wf as bi, sg as bn, Yc as bo, Cm as br, zv as bt, tx as c, Cd as ca, ep as ci, Sg as cn, Sl as co, Em as cr, Iv as ct, Jb as d, vd as da, ip as di, Bg as dn, jl as do, jm as dr, Gv as dt, df as ea, Sp as ei, Qh as en, Xl as eo, Vm as er, qv as et, Qb as f, _d as fa, rp as fi, ug as fn, Ml as fo, Bm as fr, Vv as ft, zb as g, md as ga, Vf as gi, mg as gn, Dl as go, Sm as gr, mv as gt, Kb as h, B as ha, $f as hi, yg as hn, wl as ho, rh as hr, Hv as ht, Px as i, Nd as ia, ap as ii, wg as in, Kl as io, Jm as ir, cv as it, rb as j, Zu as ja, Bf as ji, Ph as jn, Qc as jo, Jp as jr, q as jt, sb as k, Ku as ka, gf as ki, zh as kn, ol as ko, Gp as kr, I_ as kt, gx as l, Td as la, np as li, qh as ln, Cl as lo, Pm as lr, sv as lt, Vb as m, ld as ma, Jf as mi, gg as mn, El as mo, Om as mr, Uv as mt, Ax as n, qd as na, pp as ni, Ag as nn, Ul as no, Dm as nr, Zv as nt, $ as o, Bd as oa, up as oi, bg as on, mu as oo, Rm as or, vv as ot, Hb as p, ud as pa, Zf as pi, Yh as pn, Tl as po, W as pr, lv as pt, Ty as q, Su as qa, yf as qi, _h as qn, R as qo, Kp as qr, Z_ as qt, jx as r, Wd as ra, Cp as ri, Tg as rn, ou as ro, Am as rr, Xv as rt, mx as s, Od as sa, cp as si, xg as sn, fu as so, Im as sr, Mv as st, kx as t, If as ta, yp as ti, lg as tn, xu as to, Lm as tr, Jv as tt, _x as u, wd as ua, Kf as ui, ag as un, Al as uo, km as ur, Cv as ut, Nb as v, gd as va, Gf as vi, cg as vn, vl as vo, wm as vr, Av as vt, xb as w, Uu as wa, ff as wi, Wh as wn, z as wo, nm as wr, av as wt, Db as x, ed as xa, $d as xi, Wg as xn, Hc as xo, xm as xr, iv as xt, Rb as y, dd as ya, Cf as yi, pg as yn, gl as yo, ym as yr, Rv as yt, Py as z, Hu as za, Lf as zi, Eh as zn, el as zo, Hp as zr, H_ as zt };
