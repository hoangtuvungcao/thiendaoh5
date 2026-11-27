// Thiên Kiếp Lục — src/game/data/item.js
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.js";
import { U as t, V as n, rt as r, tt as i } from "../core/client.js";
import { Z as a, at as o, ct as s, dt as c, fn as l, ft as u, it as d, lt as f, mt as p, ot as m, rt as h, st as g, ut as ee, wt as _ } from "./nguyenThan.js";
import { $o as v, Ap as te, As as ne, Bp as y, Cs as re, Da as ie, Dl as b, Ea as ae, Ip as oe, Ja as x, Jh as se, Kc as ce, Lc as S, Lo as le, Mc as ue, Ol as de, Pl as C, Qc as w, Qo as fe, Rl as pe, Su as me, Ta as he, Tc as ge, Tu as _e, Uc as ve, Ud as ye, Us as T, Vp as be, Wl as xe, Wn as Se, Xa as Ce, Xc as we, Xh as Te, Xl as Ee, Ya as De, Yh as Oe, Yl as ke, Ys as Ae, Za as je, Zc as Me, Zs as Ne, _a as Pe, af as Fe, bs as Ie, co as Le, el as Re, em as ze, en as E, h as Be, ha as Ve, hc as He, il as Ue, jt as We, ka as Ge, ma as Ke, ql as qe, rf as Je, rg as Ye, sa as Xe, t as Ze, tc as Qe, tl as $e, un as et, va as tt, vl as nt, wc as D, xa as rt, xu as it, yl as at } from "./maps.v2.js";
import { C as ot, F as st, Fn as ct, Gn as lt, H as ut, Ir as dt, N as ft, Nr as pt, V as mt, Xt as ht, _t as gt, dt as _t, eo as O, fn as vt, gr as yt, qn as bt, si as xt, t as St, to as Ct } from "./tongVan.v2.js";
import { E as wt, F as Tt, M as Et, N as Dt, T as Ot, a as kt, w as At } from "./contentRef.v2.js";
import { $o as jt, Cl as Mt, Dl as Nt, Es as Pt, Go as Ft, Hs as It, Ko as Lt, Ms as Rt, Mt as zt, Ns as Bt, Sl as Vt, Zo as Ht, Zs as Ut, _s as Wt, cc as Gt, ds as Kt, ei as qt, es as Jt, fa as Yt, fi as Xt, fs as Zt, gi as Qt, ii as $t, ls as en, mi as tn, ns as nn, nu as rn, qo as an, so as on, t as sn, uu as cn, vt as ln } from "../core/preloadHelper.js";
import { Di as un, Oi as dn, Qn as fn, Tr as pn, Un as mn, Zn as hn, ar as gn, at as _n, br as vn, d as yn, di as bn, fr as xn, lr as Sn, u as Cn, ur as wn, yi as Tn } from "./activityDrops.v2.js";
import { $ as En, a as Dn, cn as On, hn as kn, mn as An, tt as jn } from "./traits.v2.js";
import { Bt as Mn, D as Nn, Dt as Pn, F as Fn, I as k, It as In, K as Ln, Ot as Rn, Qn as zn, Rt as Bn, T as Vn, ar as Hn, cn as Un, f as Wn, g as Gn, in as Kn, j as qn, ot as Jn, pt as Yn, rr as Xn, un as Zn, ut as Qn, yt as $n, zt as er } from "./liveops.v2.js";
import { G as tr } from "./liveContent.v2.js";
import { M as nr, m as rr } from "./thiDau.v2.js";
import { M as ir, S as ar, h as or, z as sr } from "./hoangLang.v2.js";
import { a as cr, c as lr, h as ur, i as dr, s as fr, u as pr } from "../hud/PkModeSelectorHud.js";
import { b as mr, o as hr } from "../network/track.v2.js";
import { i as gr, n as _r, o as vr, r as yr } from "./artIndex.v2.js";
import { _ as A, d as j, f as br, l as xr, n as M, r as Sr, s as Cr, v as N, y as wr } from "../core/t.js";
import { c as Tr, i as Er, r as P, t as F, u as Dr } from "../core/gameSessionStore.js";
import { c as Or, o as kr } from "../core/uiScale.js";
import { a as Ar } from "../screens/gate.js";
import { t as jr } from "./activityArt.js";
import { y as Mr } from "../hud/social.v2.js";
import { a as I, c as Nr, d as L, f as R, o as Pr, u as z } from "../core/windows.js";
import { L as Fr, X as Ir, at as Lr, ht as Rr, lt as zr, nt as Br, st as Vr, tt as Hr, x as Ur } from "../hud/dmgRank.js";
import { t as B } from "./names.js";
import { a as Wr, o as Gr, s as Kr } from "./shared.v2.js";
import { a as V } from "../core/indexClient.js";
import { $ as qr, A as Jr, Aa as Yr, Bn as Xr, Co as Zr, Dn as Qr, Do as $r, Ea as ei, F as ti, Fn as ni, Fs as ri, Hi as ii, In as ai, Ji as oi, Jr as si, Ms as ci, N as li, Na as ui, Ns as H, O as di, Oa as fi, On as pi, Oo as mi, P as hi, Pn as gi, Po as _i, Ps as vi, Q as yi, S as bi, Vo as xi, Wt as Si, _a as Ci, _n as wi, at as Ti, ca as Ei, cn as Di, ct as Oi, dt as ki, et as Ai, fn as ji, fo as Mi, ga as Ni, ho as Pi, ia as Fi, is as Ii, it as Li, ka as Ri, ko as zi, ln as Bi, mo as Vi, ms as Hi, na as Ui, o as U, rt as Wi, sa as Gi, ti as Ki, tt as qi, yn as Ji, yo as Yi } from "../network/net.v2.js";
import { C as W, _ as G, a as Xi, c as Zi, g as Qi, h as $i, l as ea, m as ta, n as na, u as ra, v as ia, x as aa } from "../ui/copy.v2.js";
import { l as oa, n as K, o as sa, p as ca, r as la } from "../ui/theme.js";
import { h as ua } from "../hud/faces.js";
import "../core/assets.v2.js";
import { t as da } from "../engine/phaser.js";
import { F as fa, M as pa, N as ma, T as ha, i as ga, j as _a, r as q } from "../ui/node.js";
import { E as va, _ as ya, j as ba } from "../ui/layout.v2.js";
import { D as xa, O as Sa, j as J, l as Ca, m as wa, n as Ta, o as Ea, p as Da, s as Oa, t as ka, x as Aa } from "../ui/pop.v2.js";
import { a as ja, r as Ma } from "../ui/scroll.v2.js";
import { _ as Na, i as Pa, t as Fa } from "../ui/controls.js";
import { n as Ia, o as La, s as Ra } from "../core/palette.js";
import { i as za, n as Y, t as Ba } from "../ui/pct.v2.js";
import { r as Va } from "../ui/tipModel.js";
var Ha = e(da(), 1), Ua = (e2 = 0) => e2 >= 13 ? 3 : e2 >= 10 ? 2 : +(e2 >= 7), Wa = (e2) => {
  let t2 = Je(e2), n2 = Fe(e2);
  return t2 && ye[t2] ? `prop/${ye[t2].art}` : n2 ? `art/gv-theme-${n2}` : void 0;
}, Ga = `#f9c95f`, Ka = `#e04040`, qa = [`#ff6b8a`, Ga, `#7ee3ad`, `#5aa8f0`, `#c06be0`], Ja = (e2, t2) => {
  let n2 = (e3, t3, n3) => ({ colors: e3, n: t3, ms: n3 });
  return e2 >= 10 ? { aura: 3, run: n2(qa, 3, 1700) } : e2 >= 9 ? { aura: 3, run: n2([Ka, Ga], 2, 2e3) } : e2 >= 8 ? { aura: 1, run: n2([t2, Ga], 2, 2300) } : e2 >= 7 ? { aura: 1, run: n2([Ga], 1, 2400) } : e2 >= 6 ? { aura: 0, run: n2([t2, Ga], 1, 2700) } : e2 >= 5 ? { aura: 0, run: n2([t2], 1, 3200) } : { aura: 0 };
}, Ya = { glow: false, aura: 0, locked: false, bound: false };
function Xa(e2) {
  if (!e2) return Ya;
  let t2 = T[e2.id], n2 = t2?.kind === `gear` ? Oe[e2.q ?? t2.fixedRarity ?? 0] : void 0, r2 = t2?.gem ? y(t2.gem.el).color : void 0;
  return { icon: Wa(e2.id) ?? t2?.icon, color: n2?.color ?? r2 ?? (t2 ? Ia[t2.kind] : void 0), tint: n2?.color, plate: Ra(e2), glow: !!n2 && n2 === Oe.at(-1), aura: Ua(e2.plus), ...t2?.gem && Ja(t2.gem.grade, r2), corner: e2.plus ? `+${e2.plus}` : void 0, pips: e2.sock?.length ? e2.sock.map((e3) => e3 !== ``) : void 0, star: e2.star, locked: !!e2.locked, bound: !!e2.bound, seal: Za(e2), count: e2.qty > 1 ? e2.qty : void 0 };
}
var Za = (e2) => {
  let t2 = D(e2.id) ? e2.tam ?? [] : [], n2 = ``, r2 = 0;
  for (let e3 of t2) {
    let i2 = t2.filter((t3) => t3 === e3).length;
    i2 >= r2 && (r2 = i2, n2 = e3);
  }
  return n2 ? `jade-tam-${n2}` : void 0;
}, Qa = (e2) => !(e2.noPin || e2.select && !e2.actions && !e2.touch), X = () => zi(), $a = () => N.narrow ? 20 : 22, eo = (e2, t2 = 0) => t2 >= Nt(e2);
function to(e2, t2, n2) {
  let r2 = Kr(e2, t2, P.sect, P.root?.song?.el, n2);
  return N.touch ? r2.replace(/\s*[(（][^()（）]*\b[A-Z]\b[^()（）]*[)）]/g, ``) : r2;
}
var no = { equip: `knapsack`, skill: `spell-book`, realm: `lightning-helix` }, ro = (e2, t2) => {
  if (tn(e2, t2)) return `footprint`;
  let n2 = e2.objectives.find((e3, n3) => !eo(e3, t2[n3]));
  return n2?.kind === `killBoss` && n2.songEl && !P.root?.song ? `song-can` : no[n2?.kind ?? ``] ?? `footprint`;
}, io = (e2) => e2 && ki(e2.map) !== null ? e2 : null;
function ao() {
  if (X()) return [];
  let e2 = P.sect;
  return Object.keys(P.quests?.active ?? {}).map((e3) => ({ id: e3, q: Vt[e3] })).filter((e3) => !!e3.q).sort((e3, t2) => (e3.q.type === `main` ? -1 : 0) - (t2.q.type === `main` ? -1 : 0)).map(({ id: t2, q: n2 }) => {
    let r2 = P.quests?.active[t2] ?? [], i2 = n2.type === `main`, a2 = ro(n2, r2);
    return { id: t2, main: i2, ready: tn(n2, r2), title: B.quest(t2), chapter: i2 ? B.questChapter(t2) : void 0, turnIn: A(`ui.qtrack.turnIn`, { name: Gr(n2.turnIn, e2) }), objs: n2.objectives.map((e3, n3) => {
      let i3 = r2[n3] ?? 0;
      return { text: to(e3, i3, t2), done: eo(e3, i3), n: i3, need: Nt(e3) };
    }), icon: a2, tp: a2 === `footprint` ? io(Oi(t2)) : null, go: () => yi(t2) };
  });
}
function oo(e2) {
  if (X() || e2 || !P.quests) return;
  let t2 = Mt.filter((e3) => !Xt(e3) && Qt(e3, { quests: P.quests, realm: P.realm ?? 0, layer: P.layer ?? 1, tuVi: 0 }) === `available`).sort((e3, t3) => (e3.type === `main` ? -1 : 0) - (t3.type === `main` ? -1 : 0))[0];
  if (!t2) return;
  let n2 = Ti({ kind: `talk`, npc: t2.giver });
  return { id: t2.id, main: t2.type === `main`, title: B.quest(t2.id), accept: A(`ui.qtrack.accept`, { name: Gr(t2.giver, P.sect) }), to: n2, tp: io(n2) };
}
function so(e2) {
  let t2 = e2.minLevel - Wr(P);
  if (t2 > 1) return A(`ui.qtrack.lockedLayers`, { n: t2, level: B.level(e2.minLevel), quest: B.quest(e2.id) });
  let n2 = et(e2.minLevel).realm === et(Wr(P)).realm;
  return A(n2 ? `ui.qtrack.lockedTuVi` : `ui.qtrack.locked`, { level: B.level(e2.minLevel), quest: B.quest(e2.id) });
}
function co() {
  let e2 = X() ? void 0 : Wi();
  return e2 ? so(e2) : ``;
}
var lo = (e2) => ({ label: A(`ui.contest.win`), icon: `pagoda`, run: () => I(e2) });
function uo() {
  let e2 = [], t2 = Wr(P);
  if (Mr.guild && !F.instance) for (let n3 of [...[`tienMinh`, `thanTuong`].map((e3) => ({ tab: e3, glyph: e3 === `tienMinh` ? `tien-minh` : `than-tuong`, name: na(e3), m: bi.msg[e3], map: ct[e3].map })), { tab: `daoHoa`, glyph: `dao-hoa`, name: na(`daoHoa`), m: bi.daoHoa, map: lt }]) {
    let r3 = n3.m;
    if (!r3 || r3.phase !== `live` && r3.phase !== `announce` || F.mapId === n3.map || `closed` in r3 && r3.closed?.includes(pt(n3.tab, t2))) continue;
    let i3 = r3.phase === `live`;
    e2.push({ key: `ev-${n3.tab}`, glyph: n3.glyph, accent: `var(--gold-500)`, title: n3.name, sub: A(i3 ? `ui.contest.stateLive` : `ui.contest.stateSoon`), subTone: i3 ? `success` : void 0, secs: Vr(i3 ? r3.endsAt : r3.startsAt, V.sec), progress: null, go: lo(n3.tab), tip: i3 ? void 0 : A(`ui.contest.tipSoon`) });
  }
  let n2 = !F.instance && bi.auction?.can ? bi.auction.lots.filter((e3) => e3.can) : [];
  if (n2.length) {
    let t3 = n2.filter((e3) => e3.mine).length, r3 = Vr(Math.min(...n2.map((e3) => e3.endsAt)), V.sec);
    e2.push({ key: `dauBao`, glyph: `dau-bao`, accent: `var(--rose-500)`, title: na(`dauBao`), secs: r3, warn: r3 <= 60, secsTip: A(`ui.actCard.lotEnds`), progress: null, stats: [{ icon: `locked-chest`, value: String(n2.length), tip: A(`ui.actCard.lots`) }, ...t3 ? [{ icon: `hand`, value: String(t3), tip: A(`ui.actCard.lotsMine`), tone: `gold` }] : []], go: lo(`dauBao`) });
  }
  let r2 = !F.instance && t2 >= st.minLevel ? ut(V.sec) : null;
  if (r2 && r2.phase !== `idle`) {
    let t3 = At(!!P.effects?.some((e3) => e3.id === `theSanBoss`), Kn(H.wallet.topupVnd).bossExtra), n3 = Math.max(0, t3 - wt(P, st.capKey, V.sec)), i3 = Vr(r2.phase === `live` ? r2.endsAt : r2.startsAt, V.sec), a3 = r2.phase === `announce`;
    e2.push({ key: `fieldLeader`, glyph: `an-thu-linh`, accent: `var(--gold-500)`, title: A(`ui.bosses.fieldLeader`), secs: i3, warn: !a3 && i3 <= 60, progress: null, sub: A(a3 ? `ui.fieldLeader.soon` : n3 ? `ui.fieldLeader.where` : `ui.fieldLeader.capped`), subTone: !a3 && !n3 ? `muted` : void 0, stats: a3 ? [] : [{ icon: `locked-chest`, value: `${n3}/${t3}`, tip: A(`ui.bosses.rewardsLeft`, { n: n3, max: t3 }), tone: n3 ? void 0 : `muted` }], go: { label: A(`ui.win.bosses`), icon: `an-thu-linh`, run: () => {
      !n3 && rn.fieldLeader.offers.length && (R.bossesTab = `shop`), L(`bosses`, true);
    } }, tip: Zi() });
  }
  let i2 = !F.instance && Ze[F.mapId] && wn(Ze[F.mapId]) && li.msg?.phase === `live` ? li.msg : null;
  if (i2) {
    let t3 = fn.find((e3) => e3.pts > i2.pts)?.pts, n3 = Vr(i2.endsAt, V.sec), r3 = i2.tran ? { text: A(`ui.tide.tranLine`, { x: Math.round(i2.tran.x), y: Math.round(i2.tran.y), secs: i2.tran.left }).replace(/(\d) (?=\p{L})/gu, `$1 `), at: { map: F.mapId, x: i2.tran.x, y: i2.tran.y, label: A(`ui.tide.variant.tran`) } } : null;
    e2.push({ key: `tide`, glyph: `wolf-howl`, tone: `navy`, accent: `var(--gold-500)`, title: `${A(`ui.tide.title`)} · ${A(`ui.tide.variant.${xn(i2.startsAt)}`)}`, secs: n3, warn: n3 <= 60, sub: r3 ? r3.text : t3 === void 0 ? A(`ui.tide.allDone`) : A(`ui.tide.next`, { n: j(t3) }), subTone: r3 ? `gold` : t3 === void 0 ? `success` : void 0, stats: [{ icon: `stars-stack`, value: j(i2.pts), tip: Hr(A(`ui.contest.capMyPts`)) }, ...i2.rank ? [{ icon: `podium-winner`, value: String(i2.rank), tip: A(`ui.rank.yourRank`) }] : [], ...i2.tran ? [{ icon: `flag-objective`, value: `${Math.round(i2.tran.prog * 100)}%`, tip: A(`ui.actCard.tran`) }] : []], progress: t3 === void 0 ? 1 : i2.pts / t3, progressIcon: `locked-chest`, progressEnd: true, progressDone: t3 === void 0, progressText: t3 === void 0 ? void 0 : j(t3), lines: [...r3 && t3 !== void 0 ? [{ text: A(`ui.tide.next`, { n: j(t3) }) }] : [], { text: A(`ui.activity.tideLive`, { time: Lr(n3) }) }, ...i2.top?.length ? [{ text: A(`ui.tide.top`, { list: i2.top.map((e3, t4) => `${t4 + 1}. ${e3.name} ${j(e3.pts)}`).join(` · `) }) }] : []], go: r3 ? { label: A(`ui.bosses.go`), icon: `footprint`, run: () => qr(r3.at) } : { label: A(`ui.activity.tab.cal`), icon: `wolf-howl`, run: () => {
      R.activityTab = `cal`, L(`activity`, true);
    } } });
  }
  P.trial?.lk ? e2.push(mo(P.trial.lk, P.trial.ends)) : P.trial && e2.push({ key: `trial`, glyph: `lightning-helix`, accent: `var(--purple-600)`, title: A(`ui.trial.title`), sub: A(`ui.trial.sub`), subTone: `danger`, secs: Vr(P.trial.ends, V.sec), warn: true, progress: null, tip: A(`ui.trial.tip`) });
  let a2 = P.treasure;
  if (!X() && a2?.map) {
    let t3 = { map: a2.map, x: a2.x, y: a2.y, clue: a2.clue ?? 0, cc: !!a2.cc }, n3 = 10 - An(P, Math.floor(V.sec / 6e4) * 6e4);
    e2.push({ key: `dig`, glyph: `treasure-map`, accent: `var(--gold-400)`, title: A(`ui.dig.title`), secs: null, progress: null, sub: A(`ui.dig.where`, { map: B.map(t3.map), x: Math.round(t3.x), y: Math.round(t3.y) }), subTone: t3.cc ? `danger` : void 0, stats: [...t3.cc ? [] : [{ icon: `spade`, value: `${n3}/10`, tip: A(`ui.actCard.digLeft`) }], ...t3.clue ? [{ icon: `footprint`, value: String(t3.clue), tip: Hr(A(`ui.dig.clue`, { n: t3.clue })) }] : []], lines: t3.cc ? [{ text: A(`ui.dig.cc`), tone: `danger` }] : [], go: { label: A(`ui.bosses.go`), icon: `footprint`, run: () => qr({ map: t3.map, x: t3.x, y: t3.y, label: A(`ui.dig.title`) }) }, close: { label: A(`ui.dig.drop`), run: () => U(`treasureDrop`, {}) }, foot: F.mapId === t3.map && !F.instance ? { icon: `spade`, label: A(`ui.dig.dig`), run: () => U(`treasureDig`, {}) } : void 0 });
  }
  let o2 = vo();
  return o2 && e2.push(o2), e2;
}
function fo() {
  Zr(`race`) && !X() && U(`raceMine`, {});
}
var po = 0;
function mo(e2, t2) {
  let n2 = dn(e2.k), r2 = un(P.lk?.tl), i2 = n2.dmg * Tn(e2.guards) * (1 - r2), a2 = Vr(t2, V.sec), o2 = n2.bolts.map((e3) => A(`ui.lk.bolt.${e3}`)).join(` · `), s2 = mr.trialHp >= 0 ? mr.trialHp : 1, c2 = (P.hp ?? 0) <= (P.stats?.maxHp ?? 0) * i2, l2 = V.sec - po < 3e3, u2 = `${j(Math.round(r2 * 1e4) / 100)}%`;
  return { key: `lk`, glyph: `loi-kiep`, accent: `var(--rose-500)`, title: A(e2.lx ? `ui.lk.card.luyen` : `ui.lk.card.title`, { n: e2.k + 1 }), sub: c2 ? A(`ui.lk.card.low`, { pct: Math.round(i2 * 100) }) : A(`ui.lk.card.sub`, { bolt: o2 }), subTone: c2 ? `danger` : void 0, secs: a2, warn: a2 < 15, stats: [{ icon: `three-friends`, value: String(e2.guards), tip: A(`ui.lk.card.guards`) }, { icon: `lk-xich`, value: u2, tip: A(`ui.lk.res`) }], progress: s2, progressIcon: `lk-tam-ma`, progressText: `${Math.round(s2 * 100)}%`, progressLabel: A(`ui.lk.card.hp`), progressTone: s2 < 0.3 ? `success` : void 0, act: { label: A(l2 ? `ui.lk.card.quit` : `ui.vault.leave`), icon: `exit-door`, run: () => {
    V.sec - po < 3e3 ? (po = 0, U(`lkQuit`, {})) : po = V.sec;
  } }, lines: [{ text: A(`ui.lk.kiepOf`, { n: e2.k + 1, max: 81 }) }, { text: A(`ui.lk.stage`, { lv: n2.level, pct: Math.round(i2 * 100), secs: bn / 1e3 }) }, { text: `${A(`ui.lk.card.guards`)}${Sr()}${e2.guards} · ${A(`ui.lk.res`)} ${u2}` }], tip: A(`ui.lk.card.tip`) };
}
function ho() {
  if (X() || F.instance || Wr(P) < 15) return null;
  let e2 = mn(P, Ge(V.sec)), t2 = e2?.step ?? 0;
  if (t2 >= 10) return null;
  let n2 = e2?.task;
  if (n2 && e2) {
    let t3 = Nt(n2), r2 = Ti(n2);
    return { key: `th`, glyph: `scroll-unfurled`, accent: ve(e2.q).color, title: A(`ui.th.stepTitle`, { n: e2.step + 1, max: 10, q: A(`ui.th.q.${e2.q}`) }), sub: to(n2, e2.prog), secs: null, progress: t3 > 1 ? e2.prog / t3 : null, go: r2 ? { label: A(`ui.bosses.go`), icon: `footprint`, run: () => qr(r2) } : void 0, tip: A(`ui.th.tip`) };
  }
  return { key: `th`, glyph: `scroll-unfurled`, accent: `var(--gold-500)`, title: A(`ui.th.title`), secs: null, progress: null, stats: [{ icon: `scroll-unfurled`, value: `${t2}/10`, tip: A(`ui.actCard.thSteps`) }], lines: [{ text: A(`ui.th.offer`, { n: 10 - t2 }) }], tip: A(`ui.th.tip`), foot: { icon: `scroll-unfurled`, label: A(`ui.th.take`), run: () => U(`thStart`, {}) } };
}
function go() {
  if (X() || F.instance) return null;
  let e2 = Si();
  return e2 ? { key: `soon`, soon: e2, quiet: true, glyph: e2.icon, accent: `var(--sky-600)`, title: A(`ui.soon.title`, { name: e2.name }), sub: A(`ui.soon.at`, { level: B.level(e2.level) }), secs: null, lines: e2.why ? [{ text: e2.why }] : [], go: { label: A(`ui.soon.go`), icon: `lightning-helix`, run: () => z(`canhGioi`) } } : null;
}
function _o() {
  let e2 = P.lichLuyen;
  if (X() || F.instance || !e2) return null;
  let t2 = { kind: `kill`, monster: e2.m, count: e2.need }, n2 = Ti(t2);
  return { key: `ll`, glyph: `crossed-swords`, accent: `var(--jade-500)`, title: A(`ui.ll.title`), sub: to(t2, e2.n), secs: null, progress: e2.n / e2.need, go: n2 ? { label: A(`ui.bosses.go`), icon: `footprint`, run: () => qr(n2) } : void 0, tip: A(`ui.ll.tip`) };
}
function vo() {
  if (X() || F.instance || !Zr(`race`)) return null;
  let e2 = V.sec, t2 = ji(wi(e2), e2).flatMap(([, e3]) => e3), n2 = jn(t2, H.mine, e2), r2 = n2 ? Ct[n2] : void 0;
  if (!r2 || Ji(r2, e2) !== `live` || H.trackHide === Ve(e2)) return null;
  let i2 = H.mine[r2.id], a2 = k(r2, e2).to - e2, o2 = Xe(e2);
  if (!(o2 >= 1 && o2 <= 14) && !(a2 <= 864e5 && (i2?.pos || En(i2)))) return null;
  let s2 = t2.filter((t3) => t3.count && t3.count === r2.count && Ji(t3, e2) === `live`), c2 = [];
  i2?.pos && c2.push({ icon: `podium-winner`, value: A(`ui.race.myPos`, { pos: j(i2.pos) }), tip: A(`ui.rank.yourRank`), tone: `gold` }), i2 && i2.v > 0 && c2.push({ icon: Bi(r2), value: Qr(r2, i2.v), tip: A(`ui.race.what`, { what: pi(r2) }) });
  let l2 = Ve(e2), u2 = a2 <= 72e5;
  return !u2 && a2 <= 864e5 && c2.push({ icon: `hourglass`, value: W(a2), tip: A(`ui.race.closesIn`, { left: W(a2) }), tone: `danger` }), { key: `race`, glyph: Bi(r2), accent: `var(--gold-500)`, title: `${B.event(r2.id)}${s2.length > 1 ? ` ×${s2.length}` : ``}`, sub: Di(r2, { me: i2 ?? null }, e2).sub, subTone: i2?.nx ? `success` : void 0, secs: u2 ? Math.ceil(a2 / 1e3) : null, warn: u2, stats: c2, progress: i2?.nx ? i2.v / (i2.v + i2.nx[1]) : null, lines: s2.length > 1 ? [{ text: A(`ui.race.sameCount`, { list: s2.filter((e3) => e3.id !== r2.id).map((e3) => B.event(e3.id)).join(` · `) }) }] : void 0, go: { label: A(`ui.race.open`), icon: `podium-winner`, run: () => {
    R.raceSel = r2.id, R.raceTab = `race`, R.raceFrom = `tracker`, L(`race`, true);
  } }, ...u2 ? {} : { close: { label: A(`ui.race.hideToday`), run: () => {
    ci(l2), hr(`race_action`, { board_type: r2.id, action: `hide`, source: `tracker` });
  } } }, tip: A(`ui.race.what`, { what: pi(r2) }) };
}
function yo() {
  Mr.guild && (U(`contestInfo`, { id: `tienMinh` }), U(`contestInfo`, { id: `thanTuong` }), U(`daoHoaInfo`, {}), U(`siegeInfo`, {}), U(`auctionList`, {}));
}
var bo = () => Ii.list.find((e2) => e2.event && !e2.fieldLeader);
function xo() {
  let e2 = bo();
  if (e2) return e2.map;
  let t2 = E(P), n2 = Be.filter((e3) => e3.worldBoss).sort((e3, n3) => Math.abs(e3.level - t2) - Math.abs(n3.level - t2))[0];
  return Object.values(Ze).find((e3) => e3.spawns.some((e4) => e4.monster === n2?.id))?.id ?? ``;
}
function So(e2, t2) {
  if (e2 === `wb`) {
    let e3 = bo();
    if (e3) return e3.alive && e3.endsAt ? A(`ui.activity.wbLive`, { time: M(e3.endsAt) }) : A(`ui.activity.wbNext`, { time: M(e3.respawnAt), left: W(e3.respawnAt - t2) });
    let n2 = gt(t2);
    return n2.phase === `live` ? A(`ui.activity.wbLive`, { time: M(n2.endsAt) }) : A(`ui.activity.wbNext`, { time: M(n2.startsAt), left: W(n2.startsAt - t2) });
  }
  if (e2 === `war`) {
    let e3 = Ur.msg ?? zt(t2);
    return e3.phase === `live` ? A(`ui.activity.wmLive`, { time: M(e3.endsAt) }) : A(`ui.activity.wmNext`, { time: M(e3.startsAt), left: W(e3.startsAt - t2) });
  }
  if (e2 === `tide`) {
    let e3 = li.msg ?? gn(t2);
    return e3.phase === `live` ? A(`ui.activity.tideLive`, { time: M(e3.endsAt) }) : A(`ui.activity.tideNext`, { time: M(e3.startsAt), left: W(e3.startsAt - t2) });
  }
  return A(`ui.activity.arenaLine`, { n: _n(P, t2).left, max: 5 });
}
function Co(e2, t2 = 3, n2) {
  let r2 = E(P);
  return { ...Cn(e2, P.root ? l(P.root) : void 0, t2), gearIcon: T[`robe_${Ye(r2)}`]?.icon ?? `crossed-swords`, tuViRun: yn(e2, r2, n2) };
}
var wo = (e2, t2) => [...e2].sort((e3, n2) => Number(t2(n2)) - Number(t2(e3)) || n2.points - e3.points)[0], To = (e2, t2) => e2.filter((e3) => t2 < e3.end).sort((e3, t3) => e3.at - t3.at)[0], Z = () => P, Eo = () => {
  U(`bossList`, {}), U(`warInfo`, {}), U(`vaultInfo`, {}), U(`tideInfo`, {}), U(`contestInfo`, { id: `tienMinh` }), U(`contestInfo`, { id: `thanTuong` }), U(`daoHoaInfo`, {}), U(`hoangLangInfo`, {}), U(`siegeInfo`, {}), U(`thiDauInfo`, {}), U(`tongVanList`, {});
}, Do = (e2) => P.welfare?.act?.day === Ge(e2) ? P.welfare.act : void 0, Oo = (e2) => Wn(Z(), e2), ko = () => le.filter((e2) => !e2.gate || Hi() && E(Z()) >= Se), Ao = () => {
  R.windows.activity = false, R.windows.events = false;
}, jo = () => {
  R.activityTab = `cal`, L(`activity`, true), R.windows.events = false;
}, Mo = (e2, t2) => {
  Ai(e2), t2();
}, No = (e2) => Mo(e2, Ao), Po = (e2, t2, n2) => {
  R.npc = { id: e2, kind: t2 }, n2();
}, Fo = (e2, t2) => Po(e2, t2, Ao), Io = () => {
  let e2 = E(Z()), t2 = kn(e2), n2 = t2.filter((e3) => !Li(e3.id)), r2 = (n2.length ? n2 : t2).sort((e3, t3) => (On(t3)?.[1] ?? 0) - (On(e3)?.[1] ?? 0))[0], i2 = r2 ? Sn(r2).sort((e3, t3) => t3.level - e3.level) : [], a2 = i2.find((t3) => t3.level <= e2) ?? i2.at(-1), o2 = a2 && r2.spawns.find((e3) => e3.monster === a2.id);
  r2 && o2 && (qr({ map: r2.id, x: o2.x + o2.w / 2, y: o2.y + o2.h / 2, label: B.map(r2.id), fight: true }), Ao());
}, Lo = () => (li.msg ?? gn(V.sec)).phase === `live` ? Io() : jo();
function Ro(e2) {
  let t2 = (t3) => Mo(t3, e2), n2 = (t3, n3) => Po(t3, n3, e2);
  return { daily: () => L(`quests`, true), vault: () => n2(`biCanhSu`, `vault`), worldBoss: () => L(`bosses`, true), war: () => t2(`chienSu`), boss: () => L(`bosses`, true), craft: () => t2(`danSu`), enhance: () => t2(`luuThietThu`), market: () => L(`market`, true), sign: () => L(`welfare`, true), guildSign: () => L(`guild`, true), arena: () => L(`arena`, true), tower: () => n2(`tranThapSu`, `tower`), hoangLang: () => t2(`thuLangLao`), giaVien: () => {
    e2(), U(`gvHome`, {});
  }, tide: Lo, tidePts: Lo, kill: Io, arenaWin: () => L(`arena`, true), warKill: () => t2(`chienSu`), refine: () => t2(`luuThietThu`), craftGear: () => t2(`luuThietThu`), treasure: () => L(`inventory`, true), gboss: () => L(`guild`, true), thuongHoi: () => {
    let t3 = ho();
    (t3?.go ?? t3?.foot)?.run(), e2();
  }, tienMinh: () => I(`tienMinh`), thanTuong: () => I(`thanTuong`), daoHoa: () => I(`daoHoa`), siege: () => I(`siege`), boiLinh: () => {
    Mi.view = `nurture`, L(`companion`, true);
  }, onKiem: () => {
    R.swordTab = `nur`, L(`sword`, true);
  }, boiLuan: () => {
    R.mlTab = `nur`, L(`menhLuan`, true);
  }, cosStar: () => L(`avatar`, true), hongMong: () => {
    ui(`socket`, `fuse`), t2(`luuThietThu`);
  }, lkTuy: () => z(`loiKiep`), ttTuy: () => z(`tinhTu`), tuTam: () => {
    let t3 = (P.inventory ?? []).find((e3) => e3.id === Dn);
    t3 ? (ii(t3.uid), L(`inventory`, true)) : L(`mail`, true), e2();
  }, thuDraw: () => {
    H.kdTab = `thu`, L(`kyDuyen`, true);
  }, kdDraw: () => {
    H.kdTab = `xam`, L(`kyDuyen`, true);
  } };
}
var zo = Ro(Ao), Bo = Pe(`${Math.floor(St.openFrom / 60)}:${St.openFrom % 60}`, St.openTo - St.openFrom, 0);
function Vo(e2) {
  let t2 = bo(), n2 = ut(e2), r2 = Ur.msg ?? zt(e2), i2 = li.msg ?? gn(e2), a2 = Jr.msg ?? ar(e2), o2 = di.msg ?? nr(e2), s2 = ti(E(Z()));
  return [{ key: `wb`, glyph: `crowned-skull`, title: `${A(`ui.lfgGoal.worldBoss`)}${t2 ? ` · ${B.monster(t2.id)}` : ``}`, live: t2 ? !!t2.alive : gt(e2).phase === `live`, sub: So(`wb`, e2), go: () => L(`bosses`, true), goLabel: A(`ui.win.bosses`) }, ...E(Z()) < st.minLevel ? [] : [{ key: `fieldLeader`, glyph: `an-thu-linh`, title: A(`ui.bosses.fieldLeader`), live: n2.phase === `live`, sub: n2.phase === `live` ? `${A(`ui.activity.flLive`, { time: M(n2.endsAt) })}${Ot(Z(), st.capKey, e2, !!P.effects?.some((e3) => e3.id === `theSanBoss`), Kn(H.wallet.topupVnd).bossExtra) ? `` : ` · ${A(`ui.activity.flCapped`)}`}` : A(`ui.activity.flNext`, { time: M(n2.startsAt), left: W(n2.startsAt - e2) }), go: () => L(`bosses`, true), goLabel: A(`ui.win.bosses`) }], { key: `war`, glyph: `yin-yang`, title: A(`ui.lfgGoal.war`), live: r2.phase === `live`, sub: So(`war`, e2), go: () => No(`chienSu`), goLabel: A(`ui.activity.go`) }, ...Ar.xinfo.go && E(Z()) >= 9 ? [(() => {
    let t3 = sr(e2), n3 = !!Ar.xinfo.signed && t3.phase !== `idle`;
    return { key: `xwar`, glyph: `crossed-swords`, title: A(`ui.xwar.title`), tag: A(`ui.xwar.tag`), live: t3.phase !== `idle`, sub: t3.phase === `live` ? A(`ui.xwar.live`, { time: M(t3.endsAt) }) : n3 ? A(`ui.xwar.signed`, { time: M(t3.startsAt) }) : t3.phase === `announce` ? A(`ui.xwar.soon`, { time: M(t3.startsAt) }) : A(`ui.xwar.next`, { day: Ko(t3.startsAt), time: M(t3.startsAt), left: W(t3.startsAt - e2) }), tip: A(`ui.xwar.rule`, { days: ir.map((e3) => A(`ui.weekday.${ae(e3)}`)).join(` · `), at: he(ir[0]), min: ir[0].durationMs / 6e4 }), go: () => {
      R.windows.activity = false, U(`crossGo`, {});
    }, goLabel: t3.phase === `live` ? A(`ui.war.signupNow`) : n3 ? A(`ui.war.signedBtn`, { time: W(t3.startsAt - e2) }) : A(`ui.war.signup`) };
  })()] : [], { key: `hoangLang`, glyph: `an-hoang-lang`, title: A(`ui.hoangLang.title`), live: a2.phase === `live`, sub: a2.phase === `live` ? A(`ui.hoangLang.live`, { time: M(a2.endsAt) }) : a2.phase === `announce` ? A(`ui.hoangLang.soon`, { time: M(a2.startsAt) }) : A(`ui.hoangLang.next`, { time: M(a2.startsAt), left: W(a2.startsAt - e2) }), go: () => No(`thuLangLao`), goLabel: A(`ui.activity.go`) }, ...E(Z()) < 9 ? [] : [{ key: `tide`, glyph: `wolf-howl`, title: A(`ui.tide.title`), live: i2.phase === `live`, sub: So(`tide`, e2), tip: A(`ui.activity.tideRule`, { h: hn.periodMs / 36e5, m: hn.durationMs / 6e4 }), go: Io, goLabel: A(`ui.activity.toField`) }], ...[[`tienMinh`, `tien-minh`, na(`tienMinh`)], [`thanTuong`, `than-tuong`, na(`thanTuong`)], [`daoHoa`, `dao-hoa`, na(`daoHoa`)]].map(([t3, n3, r3]) => {
    let i3 = t3 === `daoHoa` ? bi.daoHoa ?? dt(e2) : bi.msg[t3] ?? yt(e2, ct[t3].slots);
    return { key: t3, glyph: n3, title: r3, live: i3.phase === `live` || i3.phase === `announce`, sub: i3.phase === `live` ? A(`ui.contest.liveEnds`, { time: M(i3.endsAt) }) : i3.phase === `announce` ? A(`ui.contest.soonOpens`, { time: M(i3.startsAt) }) : A(`ui.contest.nextGuild`, { time: M(i3.startsAt), left: W(i3.startsAt - e2) }), go: () => {
      R.windows.activity = false, I(t3);
    }, goLabel: A(`ui.activity.go`) };
  }), (() => {
    let t3 = Rr.msg ?? vt(e2), n3 = t3.phase === `live` || t3.phase === `announce`;
    return { key: `siege`, glyph: `dia-mach`, title: A(`ui.gact.siegeName`), live: n3, sub: t3.phase === `live` ? A(`ui.contest.liveEnds`, { time: M(t3.endsAt) }) : t3.phase === `announce` ? A(`ui.contest.soonOpens`, { time: M(t3.startsAt) }) : A(`ui.contest.nextGuild`, { time: M(t3.startsAt), left: W(t3.startsAt - e2) }), go: () => {
      R.windows.activity = false, I(`siege`);
    }, goLabel: A(`ui.activity.go`) };
  })(), ...E(Z()) < St.minLevel ? [] : (() => {
    let t3 = Ir.listAt ? Ir.list.runs : [], n3 = Mr.guild?.id, r3 = tt(e2, Bo), i3 = { key: `tongVan`, glyph: `an-tong-van`, title: A(`ui.tongVan.title`), live: !!n3 && !Ir.list.done && ot(e2), sub: r3.phase === `live` ? A(`ui.contest.liveEnds`, { time: M(r3.endsAt) }) : A(`ui.contest.nextAt`, { time: M(r3.startsAt), left: W(r3.startsAt - e2) }), tip: n3 ? A(`ui.tongVan.calIdle`, { state: Ir.list.done ? A(`ui.tongVan.calDone`) : A(`ui.tongVan.calNot`) }) : A(`ui.tongVan.calNoGuild`), go: () => {
      R.windows.activity = false, I(`tongVan`);
    }, goLabel: A(`ui.activity.go`) }, a3 = (e3) => $t(e3, Z()) && !ft(E(Z()), e3), o3 = [...t3].sort((e3, t4) => Number(t4.gid === n3) - Number(e3.gid === n3) || Number(a3(t4.map)) - Number(a3(e3.map)) || t4.tier - e3.tier);
    return [i3, ...o3.slice(0, 3).map((e3) => ({ key: `tongVan-${e3.gid}`, glyph: `an-tong-van`, title: A(`ui.tongVan.calRun`, { guild: e3.guild, tier: B.tongVanTier(e3.tier) }), live: !Li(e3.map), sub: (e3.phase === `rally` ? A(`ui.tongVan.runRally`, { map: B.map(e3.map) }) : A(`ui.tongVan.runRow`, { map: B.map(e3.map), pct: Math.round(e3.hp * 100), st: e3.st })) + (Li(e3.map) ? ` · ${A(`ui.map.needLevel`, { level: Li(e3.map) })}` : ``), ...Li(e3.map) ? {} : { go: () => {
      R.windows.activity = false, qr({ map: e3.map, x: e3.x, y: e3.y, cart: e3.gid, labelKey: `ui.tongVan.cartLabel` });
    }, goLabel: A(`ui.chat.goThere`) } })), ...o3.length > 3 ? [{ key: `tongVan-more`, glyph: `an-tong-van`, title: A(`ui.tongVan.calMore`, { n: o3.length - 3 }), sub: ``, live: true, go: () => {
      R.windows.activity = false, I(`tongVan`);
    }, goLabel: A(`ui.activity.go`) }] : []];
  })(), { key: `thiDau`, glyph: `crossed-swords`, title: A(`ui.thiDau.title`), live: o2.phase === `live`, sub: o2.phase === `live` ? A(`ui.contest.liveEnds`, { time: M(o2.endsAt) }) : o2.phase === `announce` ? A(`ui.contest.soonOpens`, { time: M(o2.startsAt) }) : A(`ui.thiDau.next`, { time: M(o2.startsAt), left: W(o2.startsAt - e2) }), go: () => L(`thiDau`, true), goLabel: A(`ui.activity.go`) }, { key: `arena`, glyph: `sword-clash`, title: A(`ui.win.arena`), live: false, sub: So(`arena`, e2), go: () => L(`arena`, true), goLabel: A(`ui.activity.go`), ...Ar.xinfo.go ? { tag: A(`ui.xwar.tag`) } : {} }, { key: `vault`, glyph: `locked-chest`, title: `${A(`ui.lfgGoal.vault`)}${hi.list[0] ? ` · ${B.vault(hi.list[0].id)}` : ``}`, live: false, sub: A(`ui.activity.vaultLine`, { n: s2 }), go: () => Fo(`biCanhSu`, `vault`), goLabel: A(`ui.activity.go`) }, { key: `hunt`, glyph: `scroll-quill`, title: A(`ui.activity.hunt`), live: false, sub: A(`ui.activity.huntNote`), go: () => L(`quests`, true), goLabel: A(`ui.win.quests`) }, ...O.filter((t3) => {
    if (t3.kind !== `boost`) return false;
    let n3 = k(t3, e2);
    return n3.live || n3.from > e2 && n3.from - e2 < 12096e5;
  }).map((t3) => {
    let n3 = k(t3, e2);
    return { key: t3.id, glyph: `war-drum`, title: B.event(t3.id), live: n3.live, sub: `${B.eventDesc(t3.id)} ${n3.live ? A(`ui.activity.endsIn`, { left: W(n3.to - e2) }) : A(`ui.activity.startsIn`, { left: W(n3.from - e2) })}` };
  })];
}
var Ho = 864e5, Uo = [[`hoangLang`, or], [`war`, ln], [`xwar`, ir], [`tienMinh`, ct.tienMinh.slots], [`thanTuong`, ct.thanTuong.slots], [`daoHoa`, bt], [`siege`, ht], [`thiDau`, rr], [`tongVan`, [Bo]]], Wo = [[`wb`, _t], [`fieldLeader`, mt], [`tide`, [hn]]], Go = new Set([...Uo, ...Wo].map(([e2]) => e2)), Ko = (e2) => A(`ui.weekday.${new Date(e2 + rt()).getUTCDay()}`), qo = (e2) => Ve(e2), Jo = (e2, t2, n2) => e2.flatMap(([e3, r2]) => n2(e3) ? r2.flatMap((n3) => ie(n3, t2, t2 + Ho).map((t3) => ({ key: e3, at: t3, end: t3 + n3.durationMs, ann: n3.announceMs }))) : []).sort((e3, t3) => e3.at - t3.at), Yo = (e2, t2, n2) => t2 ? n2 >= e2.end ? `past` : n2 >= e2.at ? `live` : e2.at - n2 <= e2.ann ? `soon` : `next` : `day`, Xo = (e2, t2, n2, r2) => n2 === `live` ? t2.sub : n2 === `past` ? A(`ui.cal.past`) : n2 === `soon` ? A(`ui.contest.soonOpens`, { time: M(e2.at) }) : n2 === `next` ? A(`ui.cal.in`, { left: W(e2.at - r2) }) : ``;
function Zo(e2, t2, n2) {
  let r2 = new Map(e2.map((e3) => [e3.key, e3])), i2 = (e3) => r2.has(e3), a2 = qo(n2) + t2 * Ho, o2 = t2 === 0, s2 = Jo(Uo, a2, i2), c2 = (e3) => Yo(e3, o2, n2);
  return { by: r2, day0: a2, isToday: o2, line: s2, phase: c2, past: s2.filter((e3) => c2(e3) === `past`), ahead: s2.filter((e3) => c2(e3) !== `past`), repeat: Wo.filter(([e3]) => i2(e3)).map(([e3]) => ({ key: e3, slots: Jo(Wo.filter(([t3]) => t3 === e3), a2, i2) })), allDay: e2.filter((e3) => !Go.has(e3.key) && !e3.key.startsWith(`tongVan-`)), carts: e2.filter((e3) => e3.key.startsWith(`tongVan-`)) };
}
var Qo = { wb: `worldBoss`, fieldLeader: `fieldLeader`, war: `war`, xwar: `war`, hoangLang: `hoangLang`, tide: `tide`, tienMinh: `contest`, thanTuong: `contest`, daoHoa: `daoHoa`, siege: `siege`, tongVan: `tongVan`, thiDau: `thiDau`, arena: `arena`, vault: `vault`, hunt: `daily` }, $o = (e2, t2) => {
  let n2 = e2.split(`-`)[0], r2 = Qo[n2];
  return r2 ? Co(r2, t2 ? 2 : 3, ct[n2] ? n2 : void 0) : null;
}, es = (e2) => {
  let t2 = (e2 === `wb` ? vr(`art/win-worldBoss`) ? `art/win-worldBoss` : `map/${xo()}` : jr[e2]) ?? (e2.startsWith(`tongVan`) ? `map/huyetTrach` : O.find((t3) => t3.id === e2)?.art ?? `art/win-activity`);
  return vr(t2) ? t2 : `art/win-activity`;
}, ts = { worldBoss: `wb`, war: `war`, hoangLang: `hoangLang`, tide: `tide` }, ns = (e2, t2) => ts[t2] ? e2.find((e3) => e3.key === ts[t2]) : void 0;
function rs(e2, t2) {
  let n2 = Do(t2), r2 = ko(), i2 = (e3) => (n2?.n[e3.key] ?? 0) >= e3.need, a2 = (e3, t3) => Number(i2(e3)) - Number(i2(t3));
  return { timed: r2.filter((e3) => ts[e3.key]).sort((t3, n3) => a2(t3, n3) || Number(!!ns(e2, n3.key)?.live) - Number(!!ns(e2, t3.key)?.live)), allDay: r2.filter((e3) => !ts[e3.key]).sort(a2), best: wo(r2.filter((t3) => !i2(t3) && zo[t3.key] && (!ts[t3.key] || ns(e2, t3.key)?.live)), (e3) => !!ts[e3.key])?.key };
}
var is = (e2) => O.filter((t2) => t2.kind === `rank` && !qe(t2) && k(t2, e2).live).length, as = (e2) => e2.count === `festSpend` && (!tr().enabled || E(Z()) < tr().minLevel), os = (e2) => O.filter((t2) => {
  if (t2.kind === `rank` || as(t2)) return false;
  let n2 = k(t2, e2);
  return n2.live || n2.from > e2 && n2.from - e2 < 12096e5 || e2 > n2.to && e2 - n2.to < 864e5 && !!t2.tiers;
}).sort((t2, n2) => Number(k(n2, e2).live) - Number(k(t2, e2).live)), ss = (e2, t2) => t2.some((t3) => t3.ev === e2.id), cs = (e2, t2, n2) => {
  let r2 = It(P.inventory ?? []);
  return Pt(r2, e2, t2) && Pn(r2, n2, Math.random, true, 1, jt(P, Kn(H.wallet.topupVnd).bagSlots));
}, ls = (e2) => x.find((t2) => t2.pass === e2.id), us = (e2, t2) => A(e2.count === `points` || e2.count === `evChest` ? `ui.activity.pointsN` : e2.count === `spend` || e2.count === `festSpend` ? `ui.topup.ngoc` : `ui.activity.needCount`, { n: j(t2) });
function ds(e2, t2 = Date.now()) {
  if (!e2) return A(`ui.why.evClosed`);
  let n2 = e2.event ? Ct[e2.event] : void 0;
  if (!n2) return ``;
  let r2 = k(n2, t2);
  return r2.live ? `` : Number.isFinite(r2.from) && r2.from > t2 ? A(`ui.cos.shopReopen`, { event: B.event(n2.id), left: W(r2.from - t2) }) : A(`ui.why.evClosed`);
}
var fs = () => z(`canhGioi`), ps = () => L(`character`, true), ms = () => Yi(Pi.focus), hs = (e2) => {
  let t2 = Ct[e2]?.kind;
  return t2 === `topup` || t2 === `spend`;
}, gs = { 1: 0, 2: 1, 3: 3, 4: 4, 5: 5 }, _s = [`all`, `own`, `locked`], vs = (e2) => yr(e2, P.sect), ys = (e2) => e2 && vr(`bg/${e2}`) ? gr(`bg/${e2}`) : vs(e2), bs = [...at.map((e2) => ({ at: e2.at, mods: e2.mods, title: `` })), ...we.map(([e2, t2]) => ({ at: t2, mods: {}, title: e2 }))].sort((e2, t2) => e2.at - t2.at), xs = (e2) => bs.find((t2) => t2.at > e2), Ss = (e2) => {
  let t2 = xs(e2);
  return t2 ? t2.title ? A(`ui.cos.nextTitle`, { at: t2.at, title: B.title(t2.title) }) : A(`ui.cos.next`, { at: t2.at, mods: Qi(t2.mods).join(` · `) }) : A(`ui.cos.maxed`);
}, Cs = (e2) => {
  let t2 = de.find((t3) => t3.at > e2);
  return t2 ? A(`ui.cos.festNext`, { n: e2, at: t2.at, mods: Qi(t2.mods).join(` · `) }) : A(`ui.cos.festMaxed`, { n: e2 });
}, ws = { free: `check-mark`, realm: `yin-yang`, title: `trophy`, shop: `tien-ngoc`, event: `present` }, Ts = (e2) => e2.unlock.by === `shop` ? De[_e(e2.id)] : void 0;
function Es(e2) {
  let t2 = e2.unlock;
  return t2.by === `free` ? A(`ui.avatar.free`) : t2.by === `realm` ? A(`ui.avatar.byRealm`, { realm: B.realm(t2.at) }) : t2.by === `title` ? A(`ui.avatar.byTitle`, { title: B.title(t2.id) }) : t2.by === `shop` ? A(`ui.avatar.byShop`) : A(`ui.avatar.byEvent`);
}
function Ds(e2, t2, n2) {
  if (!e2) return t2 === `` ? [A(`ui.avatar.inUse`), `soft`, true] : [A(`ui.avatar.use`), `success`, false];
  if (t2 === e2.id) return [A(`ui.avatar.inUse`), `soft`, true];
  if (n2.owned(e2.id)) return [A(`ui.avatar.use`), `success`, false];
  if (e2.unlock.by === `event`) return n2.bag(`hoaTuongHop`) ? [A(`ui.avatar.useBox`), `primary`, false] : [A(`ui.avatar.locked`), `soft`, true];
  if (e2.unlock.by === `shop`) {
    if (n2.bag(_e(e2.id))) return [A(`ui.avatar.useScroll`), `primary`, false];
    let t3 = ds(Ts(e2));
    return [A(`ui.avatar.buy`), `primary`, !!t3, t3];
  }
  return [A(`ui.avatar.locked`), `soft`, true];
}
function Os(e2, t2) {
  let n2 = e2?.unlock;
  return !n2 || t2.owned(e2.id) ? `` : n2.by === `realm` ? A(`ui.avatar.now`, { now: B.realm(P.realm ?? 0) }) : n2.by === `title` ? w[n2.id] ? B.titleDesc(n2.id) : `` : n2.by === `event` ? A(`ui.avatar.eventHint`) : ``;
}
var ks = (e2, t2) => e2 && { icon: t2.owned(e2.id) ? `check-mark` : ws[e2.unlock.by], text: Es(e2), ok: t2.owned(e2.id), price: t2.owned(e2.id) ? void 0 : Ts(e2)?.price, have: H.wallet.ngoc }, As = (e2, t2) => !e2 || t2.owned(e2.id) ? void 0 : e2.unlock.by === `realm` ? fs : e2.unlock.by === `title` ? ps : e2.unlock.by === `event` && !t2.bag(`hoaTuongHop`) ? ms : void 0, js = (e2, t2, n2) => t2[1] === `primary` && e2?.unlock.by === `shop` && !n2.bag(_e(e2.id)) ? `tien-ngoc` : void 0;
function Ms(e2, t2, n2, r2, i2) {
  if (!e2) {
    r2(() => U(`avatar`, { id: `` }), () => n2() === ``);
    return;
  }
  let a2 = e2.id;
  if (t2.owned(a2)) {
    r2(() => U(`avatar`, { id: a2 }), () => n2() === a2);
    return;
  }
  let o2 = t2.bag(e2.unlock.by === `event` ? me : _e(a2));
  if (o2) {
    r2(() => U(`useItem`, { uid: o2.uid }), () => t2.owned(a2));
    return;
  }
  e2.unlock.by === `shop` && i2();
}
var Ns = (e2) => e2 ? N.short ? 80 : N.narrow ? 84 : 112 : N.short ? 116 : N.narrow ? 112 : 150, Ps = /* @__PURE__ */ new Set([`rank`, `first`, `acc`, `pass`, `event`, `title`]), Fs = (e2, t2) => nt.filter((n2) => n2.slot === e2 && (!t2 || zn(t2, n2)) && Hn(n2, Dr(), !!t2 && Xn(t2, n2.id)) && (Hi() || n2.src.by !== `seal` || n2.src.at !== `giaVien`)).sort((e3, t3) => e3.tier - t3.tier), Is = (e2) => e2.src.by === `shop` || e2.src.by === `phieu` ? De[pe(e2.id)] : void 0, Ls = (e2) => e2.src.by === `phieu` ? `phieu` : `ngoc`, Rs = (e2) => Ls(e2) === `phieu` ? H.wallet.phieu ?? 0 : H.wallet.ngoc;
function zs(e2) {
  if (e2.src.by !== `seal`) return;
  let t2 = rn[e2.src.at], n2 = t2.offers.findIndex((t3) => t3.id === pe(e2.id));
  return n2 < 0 ? void 0 : { ex: t2.id, i: n2, token: t2.token, cost: e2.src.cost, have: cn(t2, (e3) => Tr(e3)) };
}
var Bs = (e2) => {
  let t2 = zs(e2);
  return !!t2 && t2.have >= t2.cost;
}, Vs = (e2) => Ct[e2] ? B.event(e2) : e2;
function Hs(e2) {
  let t2 = e2.src;
  switch (t2.by) {
    case `free`:
      return A(`ui.avatar.free`);
    case `realm`:
      return A(`ui.avatar.byRealm`, { realm: B.realm(t2.at) });
    case `title`:
      return A(`ui.avatar.byTitle`, { title: B.title(t2.id) });
    case `shop`:
      return A(`ui.cos.src.shop`);
    case `seal`: {
      let n2 = zs(e2);
      return A(`ui.cos.src.seal`, { where: A(`ui.cos.where.${t2.at}`), cost: j(t2.cost), token: rn[t2.at].herbs ? A(`ui.exchange.herbs`) : B.item(rn[t2.at].token), have: j(n2?.have ?? 0) });
    }
    case `guild`:
      return A(`ui.cos.src.guild`, { cost: j(t2.cost), lv: t2.lv });
    case `event`:
      return A(`ui.cos.src.event`, { event: Vs(t2.ev), cost: j(t2.cost) });
    case `pass`:
      return A(t2.dx ? `ui.cos.src.passDx` : t2.premium ? `ui.cos.src.passPremium` : `ui.cos.src.pass`, { event: Vs(t2.ev) });
    case `rank`:
      return t2.top === 1 ? A(`ui.cos.src.rank1`, { event: Vs(t2.ev) }) : A(`ui.cos.src.rankTop`, { event: Vs(t2.ev), n: t2.top });
    case `first`:
      return A(`ui.cos.src.first`, { goal: B.first(t2.id) });
    case `vip`:
      return A(`ui.cos.src.vip`, { n: t2.at });
    case `acc`:
      return A(`ui.cos.src.acc`, { event: Vs(t2.ev), amount: j(Un(t2.need)) });
    case `boss`:
      return A(`ui.cos.src.boss`, { boss: B.monster(t2.boss) });
    case `gacha`:
      return A(`ui.cos.src.gacha`, { banner: Ee[t2.banner] ? B.kyDuyen(t2.banner) : t2.banner });
    case `phieu`:
      return A(`ui.cos.src.phieu`);
    case `fest`:
      return A(xe(e2) ? `ui.cos.src.festPaid` : `ui.cos.src.fest`, { month: `${Number(e2.fest.slice(5, 7))}/${e2.fest.slice(0, 4)}` });
  }
}
var Us = { free: `check-mark`, realm: `yin-yang`, title: `trophy`, shop: `tien-ngoc`, seal: `wax-seal`, guild: `pagoda`, event: `present`, pass: `scroll-unfurled`, rank: `podium-winner`, first: `laurels`, vip: `vip-crown`, acc: `present`, boss: `crowned-skull`, gacha: `ky-duyen-thiem`, phieu: `kim-phieu`, fest: `present` };
function Ws(e2, t2) {
  if (!e2 || t2.owned(e2.id)) return ``;
  let n2 = e2.src.by, r2 = C(e2);
  return r2 ? A(`ui.cos.hint.legend.${r2}`) : Ks(e2) ? A(`ui.cos.hint.fest`) : n2 === `phieu` ? A(`ui.cos.hint.phieu`) : n2 === `vip` ? A(`ui.cos.hint.vip`) : n2 === `boss` ? A(`ui.cos.hint.boss`) : n2 === `gacha` ? A(`ui.cos.hint.gacha`) : n2 === `acc` ? A(`ui.cos.hint.acc`) : n2 === `rank` || n2 === `first` ? A(`ui.cos.hint.rank`) : e2.src.by === `seal` ? A(rn[e2.src.at].herbs ? `ui.cos.hint.herbs` : `ui.cos.hint.seal`) : n2 === `event` ? A(Gs(e2) ? `ui.cos.hint.eventFest` : `ui.cos.hint.event`) : n2 === `guild` ? A(`ui.cos.hint.guild`) : n2 === `pass` ? A(`ui.cos.hint.pass`) : n2 === `realm` ? A(`ui.avatar.now`, { now: B.realm(P.realm ?? 0) }) : ``;
}
var Gs = (e2) => {
  let t2 = tr();
  return t2.enabled && t2.events.some((t3) => t3.offers.some((t4) => t4.id === e2.id));
}, Ks = (e2) => e2.src.by === `fest` || e2.src.by === `rank` && qe({ id: e2.src.ev });
function qs(e2, t2, n2) {
  if (!e2) return t2 ? [A(`ui.cos.useDefault`), `success`, false] : [A(`ui.avatar.inUse`), `soft`, true];
  if (t2 === e2.id) return [A(`ui.cos.takeOff`), `soft`, false];
  if (n2.owned(e2.id)) return [A(`ui.cos.use`), `success`, false];
  if (n2.bag(e2.id)) return [A(`ui.cos.useToken`), `primary`, false];
  if (e2.src.by === `shop` || e2.src.by === `phieu`) {
    let t3 = ds(Is(e2));
    return [A(`ui.avatar.buy`), `primary`, !!t3, t3];
  }
  return Bs(e2) ? [A(`ui.cos.exchange`), `primary`, false] : Ks(e2) ? [A(`ui.cos.openFest`), `primary`, false] : e2.src.by === `rank` || e2.src.by === `first` || e2.src.by === `seal` && e2.src.at === `race` ? [A(`ui.cos.openRace`), `primary`, false] : e2.src.by === `vip` ? [A(`ui.cos.openVip`, { n: e2.src.at }), `primary`, false] : e2.src.by === `acc` ? [hs(e2.src.ev) ? A(`ui.cos.openAcc`) : A(`ui.codex.openWin`, { name: A(`ui.win.events`) }), `primary`, false] : e2.src.by === `boss` ? [A(`ui.cos.findMarket`), `primary`, false] : e2.src.by === `gacha` ? [A(`ui.cos.openKd`), `primary`, false] : C(e2) ? [A(`ui.cos.openKdHon`), `primary`, false] : [A(`ui.avatar.locked`), `soft`, true];
}
var Js = (e2, t2, n2) => t2[1] === `primary` && (e2?.src.by === `shop` || e2?.src.by === `phieu`) && !n2.bag(e2.id) ? e2.src.by === `phieu` ? `kim-phieu` : `tien-ngoc` : void 0;
function Ys(e2, t2) {
  if (!e2 || t2.owned(e2.id) || t2.bag(e2.id)) return;
  let n2 = e2.src;
  if (n2.by === `realm`) return fs;
  if (n2.by === `title`) return ps;
  if (n2.by === `event` || n2.by === `pass`) return () => Yi(n2.ev);
  if (n2.by === `guild`) return () => {
    R.guildTab = `shop`, L(`guild`, true);
  };
  if (n2.by === `seal` && !Bs(e2) && !C(e2) && n2.at !== `race`) return ei(n2.at, () => {
    N.touch && (R.windows.avatar = false);
  });
}
var Xs = (e2, t2) => e2 && { icon: t2.owned(e2.id) ? `check-mark` : Us[e2.src.by], text: Hs(e2), ok: t2.owned(e2.id), price: t2.owned(e2.id) ? void 0 : Is(e2)?.price, have: Rs(e2), cur: Ls(e2) };
function Zs(e2, t2, n2, r2, i2, a2, o2, s2) {
  if (!e2) {
    i2(() => U(`cos`, { slot: t2, id: `` }), () => s2() === ``);
    return;
  }
  let c2 = e2.id;
  if (r2.owned(c2)) {
    let e3 = n2 === c2 ? `` : c2;
    i2(() => U(`cos`, { slot: t2, id: e3 }), () => s2() === e3);
    return;
  }
  let l2 = r2.bag(c2);
  if (l2) {
    i2(() => U(`useItem`, { uid: l2.uid }), () => r2.owned(c2));
    return;
  }
  if (e2.src.by === `shop` || e2.src.by === `phieu`) a2();
  else if (Bs(e2)) {
    let t3 = zs(e2);
    o2(t3.ex, t3.i, c2);
  } else Ks(e2) ? (Pi.focus = Vi(e2.id), ms()) : e2.src.by === `rank` || e2.src.by === `first` || e2.src.by === `seal` && e2.src.at === `race` ? L(`race`) : e2.src.by === `vip` ? (H.vipView = e2.src.at, L(`topup`, true)) : e2.src.by === `acc` ? hs(e2.src.ev) ? (H.topupTab = `acc`, L(`topup`, true)) : Yi(e2.src.ev) : e2.src.by === `gacha` ? L(`kyDuyen`) : C(e2) ? (H.kdTab = `hon`, L(`kyDuyen`)) : e2.src.by === `boss` && Ki(T[pe(e2.id)] ? B.item(pe(e2.id)) : B.cos(e2.id), () => L(`market`));
}
function Qs(e2) {
  return e2.tier === 5 ? { kind: `excl`, text: A(`ui.avatar.tier.5`) } : C(e2) ? { kind: `legend`, text: A(`ui.cos.legend`) } : e2.src.by === `vip` ? { kind: `vip`, text: String(e2.src.at), full: A(`ui.vip.lv`, { n: e2.src.at }) } : e2.src.by === `boss` ? { kind: `legend`, text: A(`ui.cos.limited`) } : e2.fest ? { kind: `legend`, text: A(`ui.festSet.tag`) } : e2.src.by === `gacha` ? { kind: `legend`, text: A(`ui.cos.gachaTag`) } : e2.src.by === `phieu` ? { kind: `excl`, text: A(`ui.cos.phieuTag`) } : void 0;
}
var $s = (e2) => N.short || N.narrow ? 150 : N.dev === `tablet` ? 300 : e2 === `bg` ? 220 : 240, ec = () => N.short ? 84 : N.narrow ? 86 : 124, tc = (e2) => e2 > 0 ? za(e2) : Y(Math.abs(e2));
function nc(e2, t2, n2 = false) {
  let r2 = _[t2]?.dmgType === `phys`, i2 = [{ key: `maxHp`, label: G(`maxHp`), value: e2.maxHp }, { key: `maxMp`, label: G(`maxMp`), value: e2.maxMp }, { key: r2 ? `patk` : `matk`, label: G(r2 ? `patk` : `matk`), value: r2 ? e2.patk : e2.matk, tone: `warn` }, { key: r2 ? `matk` : `patk`, label: G(r2 ? `matk` : `patk`), value: r2 ? e2.matk : e2.patk, tone: `faint` }, { key: `def`, label: G(`def`), value: e2.def }, { key: `res`, label: G(`res`), value: e2.res }, { key: `crit`, label: G(`crit`), value: Y(e2.crit) }, { key: `critDmg`, label: G(`critDmg`), value: Y(e2.critDmg) }, { key: `dodge`, label: G(`dodge`), value: Y(e2.dodge) }, { key: `aspdPct`, label: G(`aspdPct`), value: `×${j(Math.round(e2.aspd * 100) / 100)}` }, { key: `speedPct`, label: G(`speedPct`), value: j(Math.round(e2.speed * 10) / 10) }], a2 = [[`lifesteal`, e2.lifesteal, Y(e2.lifesteal)], [`dmgPct`, e2.dmgPct, za(e2.dmgPct)], [`cdr`, e2.cdr, Y(e2.cdr)], [`dmgTakenPct`, e2.dmgTakenPct, tc(e2.dmgTakenPct)], [`reflect`, e2.reflect, Y(e2.reflect)], [`healPct`, e2.healPct, za(e2.healPct)], [`hpRegen`, e2.hpRegen, j(Math.round(e2.hpRegen))], [`mpRegen`, e2.mpRegen, j(Math.round(e2.mpRegen))], ...oc.map((t3) => [t3, e2[t3] ?? 0, Y(e2[t3] ?? 0)]), [`pvpDmgPct`, e2.pvpDmgPct, za(e2.pvpDmgPct)], [`pvpTakenPct`, e2.pvpTakenPct, tc(e2.pvpTakenPct)]];
  for (let [e3, t3, r3] of a2) (n2 || t3) && i2.push({ key: e3, label: ta(e3, t3), value: r3, tone: t3 ? void 0 : `faint` });
  return i2.map((e3) => ({ ...e3, title: rc(e3.key) }));
}
var rc = (e2) => A(`ui.statTip.${kt[e2]}`, { cap: Y(e2 === `crit` ? o : e2 === `reflect` ? ee : e2 === `dodge` ? g : e2 === `lifesteal` ? s : h), base: Y(m), sec: Y(f), pvp: Y(pr), calm: j(We.calmMs / 1e3), hp: Y(We.hp), safe: Y(We.safe), med: Y(We.med), mp: Y(We.mp) }) + (e2 === `healOut` || e2 === `healPct` ? ` ${ac()}` : ``) + (e2 in c ? ` ${A(`ui.statTip.capLine`, { cap: Y(c[e2]), gem: Y(c[e2] * Ft) })}` : ``), ic = (e2) => [G(e2), rc(e2)], ac = () => A(`ui.statTip.pkHeal`, { engage: j(dr / 1e3), heal: Y(fr), cd: j(ur / 1e3), share: Y(lr), from: j(cr / 1e3) }), oc = [`hit`, `pen`, `critRes`, `critDmgRes`, `elemAtk`, `elemRes`, `effHit`, `effRes`, `dotPct`, `healOut`], sc = { patk: `broadsword`, matk: `concentration-orb`, crit: `eye-target`, critDmg: `bleeding-wound`, aspdPct: `lightning-helix`, dmgPct: `enrage`, lifesteal: `fangs`, maxHp: `khi-huyet`, def: `shield-reflect`, res: `bell-shield`, dodge: `feather`, maxHpPct: `khi-huyet`, defPct: `shield-reflect`, resPct: `bell-shield`, patkPct: `broadsword`, matkPct: `concentration-orb`, maxMpPct: `water-drop`, maxMp: `water-drop`, speedPct: `run`, cdr: `hourglass`, dmgTakenPct: `layered-armor`, reflect: `shield-bounces`, healPct: `healing`, hpRegen: `sinh-khi`, mpRegen: `meditation`, pvpDmgPct: `crossed-swords`, pvpTakenPct: `shield`, hit: `stat-hit`, pen: `stat-pen`, critRes: `stat-critRes`, critDmgRes: `stat-critDmgRes`, elemAtk: `stat-elemAtk`, elemRes: `stat-elemRes`, effHit: `stat-effHit`, effRes: `stat-effRes`, dotPct: `stat-dot`, healOut: `stat-healOut` }, cc = (e2) => sc[e2] ?? sc[e2.replace(/Pct$/, ``)], lc = { canCot: `shield`, lucDao: `crossed-swords`, thanPhap: `sprint`, linhThuc: `yin-yang` }, uc = { congPhap: `cong-phap`, kinhMach: `kinh-mach`, luyenThe: `luyen-the`, nguyenThan: `nguyen-than` };
function dc() {
  let e2 = si(P.tuLuyen);
  return Object.keys(uc).map((t2) => ({ k: t2, open: mi(t2), sub: mi(t2) ? e2[t2].text : $r(t2, A(`ui.tl.tab.${t2}`)) }));
}
var fc = (e2, t2) => e2 && t2 ? nc(e2, t2).filter((e3) => e3.tone !== `faint`).slice(0, 8) : [], pc = { 1: `#3fae74`, 2: `#3a86d8`, 3: `#8a52d8`, 4: `#d8962a`, 5: `#d8409a` };
function mc(e2) {
  let t2 = /* @__PURE__ */ new Map();
  for (let n2 of e2 ?? []) {
    let e3 = T[n2.id]?.use?.title;
    e3 && !t2.has(e3) && t2.set(e3, n2);
  }
  return t2;
}
var hc = (e2) => re.findIndex((t2) => t2.gift.items?.some((t3) => T[t3.id]?.use?.title === e2));
function gc() {
  let e2 = {}, t2 = Er(), n2 = Dr();
  if (!t2) return e2;
  for (let r2 of qn(t2, H.wallet, n2)) {
    let i2 = Vn(t2, H.wallet, n2, r2);
    if (i2.err === null) for (let t3 of i2.reward.items ?? []) {
      let n3 = T[t3.id]?.use?.title;
      n3 && (e2[n3] ??= r2);
    }
  }
  return e2;
}
function _c(e2, t2, n2) {
  let r2 = P.titles?.on;
  return (i2) => r2 === i2 ? 3 : e2.has(i2) ? 2 : t2.has(i2) || n2[i2] ? 1 : 0;
}
var vc = new Map([...Object.entries(b).map(([e2, t2]) => [t2.title, e2]), ...ce.map((e2) => [e2, Object.keys(b).sort()[0] ?? ``])]), yc = (e2) => {
  let t2 = vc.get(e2);
  return !t2 || Hn({ fest: t2 }, Dr(), !!P.titles?.own.includes(e2));
}, bc = new Set(ke.map((e2) => e2.prem?.title).filter((e2) => e2 !== void 0)), xc = (e2) => !bc.has(e2) || !H.geoOff.includes(`kdSetReward`) || !!P.titles?.own.includes(e2), Sc = () => Re.filter((e2) => Ke(e2) && yc(e2.id) && xc(e2.id)), Cc = (e2) => Sc().sort((t2, n2) => e2(n2.id) - e2(t2.id) || n2.tier - t2.tier), wc = {};
for (let e2 of O) if (e2.kind === `topup` || e2.kind === `spend`) for (let t2 of e2.tiers ?? []) for (let n2 of t2.reward.items ?? []) {
  let r2 = T[n2.id]?.use?.title;
  r2 && (wc[r2] ??= { ev: e2, need: t2.need });
}
var Tc = { bosses: [`ui.win.bosses`, () => L(`bosses`, true)], realm: [`ui.win.tuLuyen`, () => z(`canhGioi`)], love: [`ui.win.companion`, () => {
  Mi.view = `partner`, L(`companion`, true);
}], rootPure: [`ui.win.tuLuyen`, () => z(`linhCan`)], rootAwake: [`ui.win.tuLuyen`, () => z(`linhCan`)], mentor: [`ui.win.friends`, () => L(`friends`, true)], dex: [`ui.kyNgo.tab.dex`, () => Pr(`dex`)], cos: [`ui.win.avatar`, () => L(`avatar`, true)], lt: [`ui.win.tuLuyen`, () => z(`luyenThe`)], kmHuyet: [`ui.win.tuLuyen`, () => z(`kinhMach`)], kmCanh: [`ui.win.tuLuyen`, () => z(`kinhMach`)], ptStars: [`ui.win.tuLuyen`, () => z(`nguyenThan`)] }, Ec = /* @__PURE__ */ new Map();
{
  let e2 = Ro(() => {
    R.windows.character = false;
  }), t2 = (e3, t3) => {
    for (let n3 of e3) n3 && !Ec.has(n3) && Ec.set(n3, t3);
  }, n2 = (e3) => e3.flatMap((e4) => ((e4 && `reward` in e4 ? e4.reward : e4)?.items ?? []).map((e5) => T[e5.id]?.use?.title)), r2 = (e3) => () => {
    R.raceTab = e3, L(`race`, true);
  };
  t2([`dao10`, `dao50`, `dao100`], [`ui.win.tuLuyen`, () => z(`canhGioi`)]), t2([`thap10`, `thap25`, `thap50`, `thap100`, `thapChu`, `thapHao`, `thapKiet`], [`ui.codex.act.tower.t`, e2.tower]), t2([`kiemTon`, `kiemHao`, `kiemKhach`, `thienBangKiem`], [`ui.win.arena`, e2.arena]), t2([...Ue.map((e3) => e3[0]), ...$e.filter((e3) => e3.stat === `pvp`).map((e3) => e3.id)], [`ui.lfgGoal.war`, e2.war]), t2([...Me.flatMap(([e3]) => [`dsh_${e3}`, `dst_${e3}`]), `thuTichDeTu`], [`ui.win.thiDau`, () => L(`thiDau`, true)]), t2(Re.filter((e3) => e3.seat).map((e3) => e3.id), [`ui.win.tinhVuc`, () => Fr(`rank`)]), t2(n2(O.flatMap((e3) => e3.kind === `rank` && !qe(e3) ? e3.rank?.top ?? [] : [])), [`ui.win.race`, r2(`race`)]), t2(n2(Et.flatMap((e3) => [e3.first, e3.rest])), [`ui.win.race`, r2(`firsts`)]), t2(n2(fe), [`ui.win.soDuyen`, () => L(`soDuyen`, true)]), t2(n2(Object.values(v).flatMap((e3) => e3.tiers)), [`ui.topup.tab.fund`, () => {
    H.topupTab = `fund`, L(`topup`, true);
  }]), t2(ke.map((e3) => e3.prem?.title), [`ui.win.kyDuyen`, () => {
    H.kdTab = `xam`, L(`kyDuyen`, true);
  }]), t2([...Object.values(b).map((e3) => e3.title), ...ce], [`ui.win.events`, ms]);
  for (let e3 of O) for (let n3 of e3.kind === `rank` ? [] : e3.tiers ?? []) for (let r3 of n3.reward.items ?? []) {
    let n4 = T[r3.id]?.use?.title;
    n4 && !Ec.has(n4) && t2([n4], [`ui.win.events`, () => Yi(e3.id)]);
  }
  t2([`lienDauBaChu`], [`ui.win.rank`, () => Nr(`xwar`)]);
}
function Dc(e2) {
  if (e2 === `lienDauBaChu` && !Ar.xinfo.go && !Ar.xinfo.home) return;
  let t2 = $e.find((t3) => t3.id === e2), n2 = (t2 && Tc[t2.stat]) ?? Ec.get(e2);
  return n2 ? { label: A(`ui.codex.openWin`, { name: A(n2[0]) }), run: n2[1] } : void 0;
}
function Oc(e2) {
  let t2 = wc[e2];
  if (!t2 || !k(t2.ev, V.sec).live) return ``;
  let n2 = (e3) => j(t2.ev.kind === `topup` ? Un(e3) : e3);
  return A(`ui.title.progress`, { have: n2(Math.min(H.wallet.events[t2.ev.id] ?? 0, t2.need)), need: A(`ui.topup.ngoc`, { n: n2(t2.need) }) });
}
var kc = (e2) => e2 && _[e2]?.dmgType === `phys` ? `lucDao` : `linhThuc`, Ac = (e2, t2) => u(e2, kc(t2)), jc = (e2) => e2.map(([e3, t2]) => `${B.attr(e3)} +${t2}`).join(` · `);
function Mc(e2, t2) {
  let n2 = P.attrFree ?? 0, r2 = t2 ? Math.min(5, n2) : 1;
  r2 > 0 && U(`attr`, { key: e2, n: r2 });
}
function Nc(e2) {
  let t2 = Pc(e2);
  return t2 ? A(`ui.char.attrGain`, { name: B.attr(e2), list: t2 }) : ``;
}
function Pc(e2) {
  let t2 = Fc(e2);
  if (!t2) return ``;
  let n2 = t2.rows.map((e3) => typeof e3.v == `number` && typeof e3.o == `number` ? `${e3.label} +${j(e3.v - e3.o)}` : `${e3.label} ${e3.o} → ${e3.v}`);
  return t2.dp > 0 && n2.push(A(`ui.char.powerGain`, { n: j(t2.dp) })), n2.join(` · `);
}
function Fc(e2) {
  let t2 = Er(), n2 = P.sect;
  if (!t2 || !n2) return null;
  let r2 = vn(t2), i2 = vn({ ...t2, attrs: { ...t2.attrs, [e2]: (t2.attrs[e2] ?? 0) + 1 } }), a2 = new Map(nc(r2, n2).map((e3) => [e3.key, e3.value]));
  return { rows: nc(i2, n2).flatMap((e3) => {
    let t3 = a2.get(e3.key);
    return t3 === void 0 || e3.tone === `faint` || t3 === e3.value ? [] : [{ key: e3.key, label: e3.label, o: t3, v: e3.value }];
  }), dp: Math.round(p(i2) - p(r2)) };
}
var Ic = (e2) => `${Nc(e2)} — ${B.attrDesc(e2)}`, Lc = () => a.reduce((e2, t2) => e2 + (P.attrs?.[t2] ?? 0), 0), Rc = () => (P.inventory ?? []).find((e2) => e2.id === `tayTuyDan`);
function zc() {
  let e2 = Yr(`tayTuyDan`)?.sources.join(` · `);
  return e2 ? A(`ui.char.washNeed`, { src: e2 }) : A(`ui.char.washNone`);
}
var Bc = null, Vc = null;
function Hc(e2) {
  let { sect: t2, equipment: n2, stats: r2, power: i2 } = P, a2 = T[e2.id], o2 = a2?.slot;
  if (!t2 || !n2 || !r2 || !o2 || D(e2.id) || a2.sect && a2.sect !== t2) return null;
  let s2 = n2[o2]?.id;
  if (ge(s2) && a2.set !== T[s2]?.set) return null;
  let c2 = Vc?.k;
  (!c2 || c2[0] !== t2 || c2[1] !== n2 || c2[2] !== i2) && (Vc = { k: [t2, n2, i2], g: /* @__PURE__ */ new Map(), pw: null, base: 0 });
  let l2 = Vc, u2 = JSON.stringify(e2), d2 = l2.g.get(u2);
  return d2 === void 0 && (l2.pw || (l2.pw = pn({ ...P }), l2.base = l2.pw(n2)), l2.g.set(u2, d2 = Math.round(l2.pw({ ...n2, [o2]: e2 }) - l2.base))), d2;
}
function Uc() {
  let { sect: e2, equipment: t2, stats: n2, inventory: r2, power: i2 } = P, a2 = Bc?.k;
  if (a2 && a2[0] === e2 && a2[1] === t2 && a2[2] === i2 && a2[3] === r2) return Bc.v;
  let o2 = /* @__PURE__ */ new Map();
  if (!e2 || !t2 || !n2 || !r2) return o2;
  let s2 = E(P);
  for (let t3 of r2) {
    let n3 = T[t3.id]?.slot;
    if (!n3 || Jt(t3, e2, s2)) continue;
    let r3 = Hc(t3);
    r3 !== null && r3 > 0 && r3 > (o2.get(n3)?.gain ?? 0) && o2.set(n3, { it: t3, gain: r3 });
  }
  return Bc = { k: [e2, t2, i2, r2], v: o2 }, o2;
}
var Wc = (e2) => [{ label: A(`ui.item.jadeOpen`), icon: Fi(e2), variant: `primary`, tip: A(`ui.item.jadeOpenTip`), run: () => Ni(e2.uid) }, { label: A(`ui.item.toSmith`), icon: `anvil-impact`, tip: A(`ui.item.toSmithTip`), run: () => fi({ npc: `smith` }) }];
function Gc(e2, t2, n2) {
  let r2 = n2.get(e2), i2 = [];
  return r2 && i2.push({ label: A(`ui.char.wearBetter`), icon: `robe`, variant: `success`, tip: A(`ui.char.wearBetterTip`, { name: B.item(r2.it.id), n: j(r2.gain) }), run: () => U(`equip`, { uid: r2.it.uid }) }), t2 && i2.push({ label: A(`ui.item.toSmith`), icon: `anvil-impact`, tip: A(`ui.item.toSmithTip`), run: () => fi({ npc: `smith` }) }, ...oi(t2)), i2.push({ label: A(`ui.item.unequip`), icon: `exit-door`, run: () => U(`unequip`, { slot: e2 }) }), i2;
}
function Kc(e2) {
  let [t2, n2 = ``] = e2.split(`:`);
  t2 === `item` && n2 && U(`equip`, { uid: n2 });
}
var qc = class {
  tp = new ua();
  autoP = new ua();
  washP = new ua();
  gearP = new ua();
  #e = r(``);
  get tpId() {
    return n(this.#e);
  }
  set tpId(e2) {
    i(this.#e, e2, true);
  }
  wear(e2, t2) {
    this.tpId = e2, this.tp.run(() => U(`title`, { id: t2 ? `` : e2 }), { until: () => (P.titles?.on ?? ``) === (t2 ? `` : e2) });
  }
  useToken(e2, t2) {
    this.tpId = e2, this.tp.run(() => U(`useItem`, { uid: t2.uid }), { until: () => (P.titles?.own ?? []).includes(e2) });
  }
  autoAdd(e2) {
    this.autoP.run(() => {
      for (let [t2, n2] of e2) U(`attr`, { key: t2, n: n2 });
    }, { until: () => (P.attrFree ?? 0) === 0 });
  }
  wash() {
    let e2 = Rc();
    e2 && this.washP.run(() => U(`useItem`, { uid: e2.uid }), { until: () => Lc() === 0 });
  }
  gearSave(e2) {
    this.gearP.run(() => U(`gearSave`, { i: e2 }), { key: `save:${e2}` });
  }
  gearUse(e2) {
    this.gearP.run(() => U(`gearUse`, { i: e2 }), { key: `use:${e2}` });
  }
  done() {
    this.tp.done(), this.autoP.done(), this.washP.done(), this.gearP.done();
  }
}, Jc = (e2) => {
  if (D(e2.id)) return P.equipment?.jade;
  let t2 = T[e2.id]?.slot;
  return t2 ? P.equipment?.[t2] : void 0;
}, Yc = (e2, t2, n2 = []) => {
  let r2 = n2.map((e3) => ze[e3.id]);
  return [e2 || r2.some((e3) => e3.dot) ? A(`ui.create.profile.satThuong`) : ``, r2.some((e3) => e3.shield || (e3.mods?.dmgTakenPct ?? 0) < 0) ? A(`ui.char.defense`) : ``, t2 || r2.some((e3) => e3.hot) ? A(`ui.skill.stat.heal`) : ``, r2.some((e3) => e3.stun || e3.root || e3.silence || e3.id === `charm` || e3.id === `slow`) ? A(`ui.create.profile.khongChe`) : ``].filter(Boolean).join(` / `) || A(`ui.create.profile.hoTro`);
};
function Xc(e2, n2 = {}) {
  let r2 = T[e2.id];
  if (!r2) return null;
  let i2 = e2.q ?? r2.fixedRarity ?? 0, a2 = ve(i2), o2 = !n2.shop, s2 = Gt(e2.id), l2 = r2.kind === `gear` ? { text: r2.unique ? A(`ui.smith.unique`) : A(`ui.smith.rarityOf`, { name: B.rarity(i2) }), color: a2.color } : r2.gem ? { text: s2 ? A(`ui.tip.gemNamed`, { grade: B.gemGrade(r2.gem.grade - 1) }) : A(`ui.tip.gem`, { el: r2.gem.el === `thai` ? A(`ui.gemEl.thai`) : B.element(r2.gem.el), grade: B.gemGrade(r2.gem.grade - 1) }), color: y(r2.gem.el).color } : { text: r2.use?.treasure || r2.use?.title ? A(`ui.kind.token`) : r2.kind === `consumable` ? A(`ui.kind.consumable`) : r2.kind === `quest` ? A(`ui.tip.questItem`) : A(`ui.kind.material`), color: La(e2) }, u2 = { item: e2, band: r2.kind === `gear` ? a2.color : r2.gem ? y(r2.gem.el).color : void 0, title: `${B.item(e2.id)}${e2.plus ? ` +${e2.plus}` : ``}${e2.star ? ` ★${e2.star}` : ``}${e2.tg ? ` · ${e2.tg}` : ``}`, titleColor: r2.kind === `material` ? void 0 : La(e2), locked: !!e2.locked, tag: l2, kindRest: r2.kind === `gear` ? `${D(e2.id) ? A(`ui.char.jadeSlot`) : r2.slot ? B.slot(r2.slot) : ``}${r2.sect ? ` · ${B.sect(r2.sect)}` : ``}` : ``, kindSet: r2.kind === `gear` && r2.set ? B.set(r2.set) : void 0, bound: !!e2.bound, mods: [], notes: [], affixes: [], sockets: [], procs: [], skills: [], desc: r2.kind !== `gear` && r2.desc ? B.itemDesc(e2.id) : ``, lore: r2.kind === `gear` && r2.desc ? B.itemDesc(e2.id) : void 0, uses: [], src: [] };
  if (r2.gem) {
    let e3 = n2.gemTier ?? Ye(qt(P));
    u2.gem = { rows: oe.map((t3) => ({ label: `${B.gemGroup(t3)}:`, text: ra(r2.gem, t3, e3) })).filter((e4) => e4.text), hint: s2 ? A(`ui.tip.gemNamedHint`, { slots: Te.filter((e4) => be(e4) === s2).map(B.slot).join(Cr()), tier: e3 }) : A(`ui.tip.socketHint`, { tier: e3 }) };
    let t2 = Kt(P.equipment ?? {}).sum;
    for (let e4 of d) if (oe.some((t3) => r2.gem.mods[t3][e4])) {
      let n3 = c[e4] * Ft, r3 = t2[e4] ?? 0, i3 = s2 && Ut[e4], a3 = { stat: B.mod(e4), cap: Y(n3), have: Y(r3) };
      u2.notes.push(r3 <= n3 ? A(`ui.tip.gemCap`, a3) : i3 ? A(`ui.tip.gemCapSpill`, { ...a3, to: B.mod(i3) }) : A(`ui.tip.gemCapOver`, a3));
    }
  }
  if (r2.kind === `gear`) {
    let i3 = o2 && D(e2.id) ? en({ ...e2, aff: [], jv: [] }) : o2 ? en(e2) : r2.base ?? {}, a3 = Object.entries(i3).filter(([, e3]) => e3);
    u2.mods = a3.map(([e3, t2]) => ea(e3, t2));
    let s3 = D(e2.id) ? Qe * (1 + Ne * (e2.od ?? 0)) : 1, c2 = (e3, t2) => {
      if (s3 === 1) return t2;
      let n3 = t2 * s3;
      return Math.abs(n3) >= 1 && !se.has(e3) ? Math.round(n3) : +n3.toFixed(3);
    };
    e2.star && u2.notes.push(A(`ui.tip.refined`, { n: e2.star, pct: Math.round((Lt * Math.min(e2.star, 10) + an * Math.max(0, e2.star - 10)) * 100) })), e2.tg && u2.notes.push(A(`ui.tip.tg`, { n: e2.tg, max: 5, pct: Math.round(e2.tg * te * 100) })), o2 && e2.aff?.length && (u2.affixes = e2.aff.map(([t2, n3], i4) => {
      let a4 = r2.fixedAff?.[i4]?.[0] === t2 ? r2.fixedAff[i4][1] : 0, o3 = a4 ? Wt(e2, t2, n3) : n3;
      return { text: `✦ ${ea(t2, c2(t2, o3))}`, ql: Math.round((a4 ? Math.abs(o3 / a4) : Ht(t2, n3, r2.tier ?? 1)) * 100) };
    })), o2 && D(e2.id) && e2.jv?.length && (u2.affixes = [...u2.affixes, ...e2.jv.map((t2) => ({ text: `◈ ${Gi(t2.k)} ${Ei(t2, e2.q ?? 3)}`, ql: t2.r }))]), o2 && e2.sock?.length && (u2.sockets = e2.sock.map((e3) => ({ gem: e3 && T[e3]?.gem ? e3 : null, tier: r2.tier ?? 1 })));
    let l3 = S(e2.id), d2 = r2.procs?.length ?? 0;
    if (u2.procs = (o2 ? Zt(e2) : r2.procs ?? []).flatMap((t2, n3) => [l3 && n3 >= d2 ? `⚡ ${Ui(e2.tam[n3 - d2])}${Sr()}${Ci(t2)}` : `⚡ ${n3 < d2 ? xr(`content.item.${e2.id}.proc.${n3}.desc`, t2.desc) : Ci(t2)}`, ...t2.effect && ze[t2.effect.id] ? [Xi(t2.effect.id, t2.effect.durationMs ?? 0)] : []]), r2.slot === `artifact` && !D(e2.id)) {
      u2.skillsHead = A(`ui.tip.artifactSkill`);
      let t2 = Tt(e2.id), n3 = t2 ? Dt[t2] : void 0, r3 = n3 ? Va(n3.id, e2) : null;
      n3 && r3 && u2.skills.push({ summary: `${A(`ui.skill.type.active`)} · ${Yc(n3.power, n3.heal, n3.effects)}`, tone: n3.power ? `accent` : n3.heal || n3.effects?.some((e3) => ze[e3.id].shield || (ze[e3.id].mods?.dmgTakenPct ?? 0) < 0) ? `success` : `warn`, tip: r3 });
    }
    if (r2.kind === `gear` && !D(e2.id) && u2.procs.length) {
      u2.skillsHead ??= A(`ui.skill.stat.effects`);
      for (let t2 of o2 ? Zt(e2) : r2.procs ?? []) {
        let e3 = t2.effect, n3 = e3 && ze[e3.id], i4 = e3 ? B.effect(e3.id) : A(t2.heal ? `ui.skill.stat.heal` : `ui.create.profile.satThuong`), a4 = `${A(`ui.skill.type.passive`)} · ${Yc(t2.bonus, t2.heal, e3 ? [e3] : [])}`, o3 = [{ text: Ci(e3 ? { ...t2, bonus: void 0, heal: void 0 } : t2, true), tone: `muted` }];
        e3 && t2.bonus && o3.push({ text: A(`ui.tip.power`, { pct: Ba(t2.bonus) }), tone: `accent` }), (e3 || t2.bonus) && t2.heal && o3.push({ text: A(`ui.tip.heal`, { pct: Ba(t2.heal) }), tone: `success` }), e3?.shieldPct && o3.push({ text: `${A(`ui.skill.stat.shield`)}${Sr()}${Ba(e3.shieldPct)}`, tone: `accent` }), e3 && (e3.stacks ?? 1) > 1 && o3.push({ text: `${B.effect(e3.id)} ×${j(e3.stacks)}`, tone: `warn` }), e3?.power && o3.push({ text: n3?.dot ? A(`ui.tip.dotPower`, { pct: Ba(e3.power), sec: j((n3.tickMs ?? 1e3) / 1e3) }) : A(`ui.tip.power`, { pct: Ba(e3.power) }), tone: `accent` }), e3 && n3 && o3.push({ text: Xi(e3.id, e3.durationMs ?? 0) }), u2.skills.push({ summary: a4, tone: t2.bonus || n3?.dot ? `accent` : t2.heal || n3?.shield || n3?.hot ? `success` : `warn`, tip: { head: { icon: e3?.id === `flameShield` ? `skx-proc-flameShield` : n3?.icon ?? r2.icon, title: i4, sub: a4 }, lines: o3 } });
      }
      u2.procs = [];
    }
    l3 && (u2.jade = `${A(`ui.tip.jadeStage`, { n: l3, max: Ae })}${l3 < Ae ? ` · ${A(`ui.tip.jadeNext`)}` : ``}`), l3 && e2.od && u2.notes.push(A(`ui.tip.jadeOd`, { n: e2.od, max: ue(l3), pct: br(e2.od * Ne * 100) }));
    let f3 = r2.set ? He[r2.set] : void 0;
    if (f3) {
      u2.kindSet = void 0;
      let e3 = Bt(P.equipment ?? {})[r2.set] ?? 0;
      u2.set = { title: `${B.set(r2.set)} (${e3}/6)`, icon: `set-bonus-${r2.set}`, pieces: Te.map((e4) => ({ text: B.slot(e4), on: T[P.equipment?.[e4]?.id ?? ``]?.set === r2.set })), bonuses: f3.bonuses.map((t2) => ({ n: t2.n, text: `(${A(`ui.tip.setPieces`, { n: t2.n })}) ${Object.entries(t2.mods).map(([e4, t3]) => ea(e4, t3)).join(Cr())}`, on: e3 >= t2.n })) };
    }
    r2.reqLevel !== void 0 && (u2.req = { text: A(`ui.tip.reqLevel`, { level: B.level(r2.reqLevel) }), lack: qt(P) < r2.reqLevel });
    let p2 = n2.compare && (!r2.sect || r2.sect === P.sect), m2 = p2 ? Jc(e2) : void 0;
    if (m2 && m2.uid !== e2.uid && (u2.worn = m2), p2 && m2?.uid !== e2.uid) {
      let n3 = t(() => Hc(e2)), r3 = u2.worn, i4 = r3 ? D(r3.id) ? en({ ...r3, aff: [], jv: [] }) : en(r3) : null, o3 = (e3, t2) => $i(e3) ? ia(e3, -Math.abs(t2)) : ia(e3, Math.abs(t2)).replace(/^\+/, ``), s4 = i4 ? a3.map(([e3, t2]) => {
        let n4 = i4[e3] ?? 0, r4 = t2 - n4;
        return n4 ? r4 ? { up: $i(e3) ? r4 < 0 : r4 > 0, n: o3(e3, r4) } : null : { up: $i(e3) ? t2 < 0 : t2 > 0, n: `` };
      }) : [];
      (n3 !== null || s4.some(Boolean)) && (u2.vs = { power: n3, mods: s4 });
    }
  }
  let f2 = Yr(e2.id);
  return f2 && (u2.uses = f2.uses, u2.src = f2.src, f2.uses.length && (u2.desc = ``)), o2 && r2.price && r2.kind !== `quest` && (u2.sell = Rt(e2)), n2.shop && (u2.shopPrice = A(`ui.quest.linhThach`, { n: j(r2.price) })), u2;
}
var Zc = (e2, t2, n2 = 99) => Math.max(1, Math.min(n2, Math.floor(e2 / Math.max(1, t2)))), Qc = (e2) => x.find((t2) => !t2.name && !t2.event && !t2.fund && !t2.offer && t2.give.items?.length === 1 && t2.give.items[0].id === e2), $c = (e2, t2) => {
  let n2 = Qc(e2);
  n2 ? vi(n2.tab, e2) : t2();
}, el = (e2, t2) => (n2) => ({ "treasure-pavilion": () => ai(e2, () => $c(e2, t2)), "crowned-skull": () => L(`bosses`, true), "two-coins": () => I(`dauBao`), "an-tong-van": () => I(`tongVan`), "flag-objective": () => {
  R.activityTab = `cal`, L(`activity`, true);
}, "open-treasure-chest": () => {
  R.activityTab = `daily`, L(`activity`, true);
}, "tinh-vuc": () => L(`tinhVuc`, true), "three-friends": () => L(`friends`, true), pagoda: () => L(`guild`, true), "cut-diamond": () => L(`topup`, true), "treasure-map": () => L(`inventory`, true), "hop-tien-binh": () => L(`soDuyen`, true), "noan-than-thu": () => {
  H.kdTab = `thu`, L(`kyDuyen`, true);
}, trophy: () => L(`race`, true) })[n2];
function tl(e2) {
  let t2 = Yr(e2), n2 = t2?.hunt, r2 = ni(e2), i2 = el(e2, () => L(`treasure`, true));
  return { item: e2, src: (t2?.src ?? []).slice(0, 3).map((e3) => ({ ...e3, run: i2(e3.icon) })), go: [...r2 ? [{ label: A(`ui.offer.lackGo`, { x: gi(r2.e) }), icon: `tien-thuong-ganh`, run: () => Xr(r2.k, `need`) }] : [], ...n2 ? [{ label: A(`ui.itemInfo.goHunt`), icon: `crossed-swords`, run: () => qi(n2) }] : []] };
}
function nl(e2, t2) {
  let n2 = tl(e2);
  return { ...n2, src: n2.src.filter((e3) => e3.icon !== `treasure-pavilion`), go: [...n2.go ?? [], { label: A(`ui.win.treasure`), icon: `treasure-pavilion`, run: () => $c(e2, t2) }] };
}
var rl = () => ({ src: [{ icon: `crossed-swords`, text: A(`ui.why.ltHunt`), run: () => L(`map`, true) }, { icon: `open-treasure-chest`, text: A(`ui.why.ltDaily`), run: () => {
  R.activityTab = `daily`, L(`activity`, true);
} }, { icon: `knapsack`, text: A(`ui.why.ltSell`), run: () => L(`inventory`, true) }, { icon: `treasure-pavilion`, text: A(`ui.why.ltTreasure`), run: () => L(`treasure`, true) }] }), il = (e2 = () => L(`market`, true)) => ({ src: [{ icon: `crowned-skull`, text: A(`ui.bosses.tabHunt`), run: () => L(`bosses`, true) }, { icon: `two-coins`, text: A(`ui.ltThuong.waySell`), run: e2 }] }), al = () => P.welfare?.bt && P.welfare.bt.until > V.sec ? P.welfare.bt : void 0, ol = (e2) => !!e2.offer && !!Qn(P, e2.offer, V.sec, e2.id), sl = (e2) => {
  if (e2.pass && !e2.passLv) {
    let t3 = Ct[e2.pass];
    return !t3 || !Fn(P, t3, V.sec)?.pass;
  }
  if (!e2.passLv || e2.pass) return true;
  let t2 = Jn(V.sec);
  return !!t2 && !!Fn(P, t2, V.sec)?.pass && $n(P, t2, V.sec) >= 100;
}, cl = () => qt(P), ll = new Map(Ie.filter((e2) => e2.items).map((e2) => [`pack:${e2.id}`, e2])), ul = (e2) => ll.get(e2.id), dl = (e2) => {
  let t2 = ul(e2);
  return !!t2 && !Yn(t2);
}, fl = () => [...ll].filter(([, e2]) => !e2.geo || !H.geoOff.includes(e2.geo)).map(([e2, t2]) => ({ id: e2, tab: `gear`, give: { items: t2.items }, price: ne(t2), pay: [`phieu`], limit: { per: `day`, n: 1 }, unlimited: true })), pl = (e2) => e2.tab !== `hot` && (Ce.includes(e2.id) || !!e2.afterOf && Ce.includes(e2.afterOf));
function ml(e2) {
  let t2 = V.sec, n2 = al();
  return [...e2 === `gear` ? fl() : [], ...x.filter((r2) => !r2.npc && (r2.tab === e2 || e2 === `hot` && pl(r2)) && er(r2, t2) && (!r2.event || !!r2.pass || !!r2.passLv || !Ct[r2.event]?.to) && (r2.bt === void 0 || n2?.r === r2.bt) && (!r2.offer || ol(r2)) && sl(r2) && (!r2.gender || r2.gender === (P.appearance?.gender ?? `nam`)) && (!r2.root || !P.root || on(P.root).includes(r2.root) && (r2.root === l(P.root) || !Yt(H.shop.buys, r2.root, l(P.root)))) && (!r2.gv || Hi() && qt(P) >= Se) && (!r2.fund || qt(P) >= Ln(r2.id)) && qt(P) >= Bn(r2) && (!r2.back || Gn(P, t2)) && Al(r2) && !jl(r2) && !(Rn(r2) && H.geoOff.includes(`quanTinhPaid`))).sort((t3, n3) => +(n3.bt !== void 0 || ol(n3)) - (t3.bt !== void 0 || ol(t3)) || (e2 === `hot` ? +pl(n3) - pl(t3) : 0) || (t3.vip ?? 0) - (n3.vip ?? 0))];
}
function hl(e2) {
  let t2 = [], n2 = /* @__PURE__ */ new Map();
  for (let r2 of e2) {
    let e3 = r2.kin ? n2.get(r2.kin) : void 0;
    if (e3) {
      e3.list.push(r2);
      continue;
    }
    let i2 = { key: r2.kin ? `kin:${r2.kin}` : r2.id, list: [r2] };
    r2.kin && n2.set(r2.kin, i2), t2.push(i2);
  }
  return t2;
}
var gl = (e2) => Math.round((T[e2.give.items?.[0]?.id ?? ``]?.use?.effect?.durationMs ?? 0) / 864e5), _l = (e2) => Vl(e2).split(/\s*[·・]\s*/)[0], vl = (e2) => !e2.name && e2.give.items?.length === 1 && !e2.give.khoa && !e2.give.linhThach ? e2.give.items[0] : void 0, yl = new Map(nt.map((e2) => [pe(e2.id), e2])), bl = (e2) => {
  let t2 = vl(e2)?.id ?? ``, n2 = yl.get(t2);
  if (n2) return { cos: n2 };
  let r2 = t2.startsWith(`hoaTuong_`) ? t2.slice(9) : ``;
  return r2 && it[r2] ? { avatar: r2 } : null;
}, xl = (e2) => {
  let t2 = vl(e2)?.id ?? ``, n2 = Je(t2), r2 = Fe(t2) ?? (e2.id.startsWith(`boDongPhu_`) ? e2.id.slice(10) : void 0);
  return n2 && ye[n2] ? { src: `prop/${ye[n2].art}`, wide: false } : r2 && vr(`art/gv-theme-${r2}`) ? { src: `art/gv-theme-${r2}`, wide: true } : null;
}, Sl = (e2) => Le(e2, cl()), Cl = (e2) => A(`ui.treasure.period.${e2}`), wl = (e2) => In(e2, ri()), Tl = (e2) => H.shop.buys[e2.id] ?? 0, Q = (e2) => e2.unlimited ? 1 / 0 : e2.chest ? Nn(e2, H.shop.buys) : Math.max(0, wl(e2) - Tl(e2)), El = (e2) => e2.ramp ? Mn(e2, ri(), Tl(e2)) : null, Dl = (e2) => El(e2)?.price ?? e2.price, Ol = (e2) => {
  let t2 = El(e2);
  return t2 ? t2.end - Tl(e2) : Q(e2);
}, kl = (e2) => {
  let t2 = T[e2.give.items?.[0]?.id ?? ``]?.box;
  return t2 ? A(t2.set ? `ui.treasure.boxSet` : `ui.treasure.boxLine`, { q: B.rarity(t2.q), tier: Ye(cl()) }) : ``;
}, Al = (e2) => !e2.give.items?.some((e3) => e3.id === `daoVucChau`) || xt(P.dv, nn(P.inventory ?? [], `daoVucChau`) + nn(P.bank?.items ?? [], `daoVucChau`)) > 0;
function jl(e2) {
  let t2 = V.sec;
  if (e2.firstOf) return !Q(e2);
  if (e2.afterOf) {
    let n2 = De[e2.afterOf];
    if (n2 && er(n2, t2) && Q(n2) > 0) return true;
  }
  return x.some((n2) => n2.firstOf === e2.id && er(n2, t2) && Q(n2) > 0 || n2.afterOf === e2.id && er(n2, t2) && !Q(e2));
}
var Ml = (e2) => e2.stock ? Math.max(0, e2.stock.n - (H.shop.sold[e2.id] ?? 0)) : 1 / 0, Nl = (e2, t2) => e2.pay.includes(t2) ? t2 : e2.pay[0], $ = (e2) => e2 === `ngoc` ? H.wallet.ngoc : e2 === `phieu` ? H.wallet.phieu ?? 0 : H.wallet.khoa;
function Pl(e2) {
  return e2.vip && ri() < e2.vip ? A(`ui.treasure.needVip`, { n: e2.vip }) : Q(e2) ? Ml(e2) ? `` : A(`ui.treasure.outOfStock`) : A(`ui.treasure.noRuns`);
}
var Fl = (e2, t2) => $(Nl(e2, t2)) < Dl(e2);
function Il(e2, t2) {
  let n2 = e2.find((e3) => !Pl(e3) && Fl(e3, t2) && Nl(e3, t2) === t2), r2 = n2 ? Nl(n2, t2) : null, i2 = r2 ? e2.filter((e3) => !Pl(e3) && Fl(e3, t2) && Nl(e3, t2) === r2).sort((e3, t3) => Dl(e3) - Dl(t3))[0] : void 0;
  return { short: r2, item: i2, by: i2 && r2 ? Dl(i2) - $(r2) : 0 };
}
var Ll = (e2) => e2.short ? $(e2.short) <= 0 ? A(e2.short === `ngoc` ? `ui.treasure.noNgoc` : `ui.treasure.noKhoa`) : A(e2.short === `ngoc` ? `ui.treasure.needNgoc` : `ui.treasure.needKhoa`, { n: j(e2.by), item: e2.item ? Vl(e2.item) : `` }) : ``, Rl = (e2) => {
  H.vipView = e2, L(`topup`, true);
}, zl = (e2) => !!e2.vip && ri() < e2.vip, Bl = (e2) => Number.isFinite(e2) ? W(e2) : ``;
function Vl(e2) {
  if (e2.name) return xr(`content.shop.${e2.id}.name`, e2.name);
  let t2 = e2.give.items?.length === 1 && !e2.give.khoa && !e2.give.linhThach ? e2.give.items[0] : void 0;
  return t2 ? `${B.item(t2.id)}${t2.qty > 1 ? ` ×${j(t2.qty)}` : ``}` : aa(Sl(e2));
}
var Hl = { doiLt10k: `open-treasure-chest` }, Ul = (e2) => Hl[e2.id] ?? e2.icon ?? T[e2.give.items?.[0]?.id ?? ``]?.icon ?? `present`, Wl = { card: `violet`, vip: `gold`, limit: `gold`, gear: `violet`, mat: `jade`, pill: `jade`, home: `jade` }, Gl = { TuLuyen: `blue`, UyThac: `jade`, PhucDuyen: `gold`, SanBoss: `violet`, BachYeu: `jade` }, Kl = { thuHon: `violet`, thuHonNgoc: `violet`, hoPhu: `gold`, doiLt1k: `blue` }, ql = (e2) => {
  if (Kl[e2.id]) return Kl[e2.id];
  if (e2.name) return `gold`;
  let t2 = bl(e2), n2 = t2 ? `cos` in t2 ? t2.cos.tier : it[t2.avatar].tier : 0;
  return n2 ? n2 >= 4 ? `gold` : n2 === 3 ? `violet` : `blue` : e2.kin && Gl[e2.kin] || (Wl[e2.tab] ?? `blue`);
}, Jl = { jade: 1, blue: 2, violet: 3, gold: 4 }, Yl = (e2) => {
  let t2 = `quality/shelf-${Jl[e2]}`, n2 = `quality/stage-${Jl[e2]}`;
  return vr(t2) ? _r(t2) : vr(n2) ? _r(n2) : ``;
}, Xl = (e2) => e2.was && Zn(e2) ? { tone: `gold`, text: A(`ui.offer.worth`, { n: Br(e2.was) }) } : e2.was ? { tone: `rose`, text: `−${br(Math.round((1 - e2.price / e2.was) * 100))}` } : e2.stock ? { tone: `gold`, text: A(`ui.treasure.tab.limit`) } : null, Zl = (e2, t2) => Zc($(Nl(e2, t2)), Dl(e2), Math.min(99, dl(e2) ? 1 : Ol(e2), Ml(e2))), Ql = { gear: `hop-tien-khi`, hot: `noi-bat`, card: `jade-card`, pack: `present`, pet: `linh-thu`, sword: `phi-kiem`, avatar: `person`, home: `gia-vien`, vip: `vip-crown`, mat: `metal-bar`, pill: `medicine-pills`, limit: `hourglass` }, $l = (e2) => e2 === `home` && !(Hi() && qt(P) >= Se), eu = (e2) => {
  H.topupView = `fund`, H.topupFund = e2, L(`topup`, true);
}, tu = (e2) => L(e2 === `khoa` ? `welfare` : `topup`, true), nu = /* @__PURE__ */ new Map();
for (let e2 of x) {
  let t2 = vl(e2)?.id;
  if (t2) {
    let n2 = nu.get(t2);
    n2 || nu.set(t2, n2 = /* @__PURE__ */ new Set()), n2.add(e2.tab);
  }
}
function ru(e2) {
  let t2 = nu.get(e2);
  if (t2) for (let { id: n2 } of je) {
    if (!t2.has(n2)) continue;
    let r2 = ml(n2).find((t3) => vl(t3)?.id === e2 && !t3.fund && !ul(t3) && !Pl(t3));
    if (r2) return r2;
  }
}
var iu = (e2) => e2.pay.includes(`khoa`) && $(`khoa`) >= Dl(e2) ? `khoa` : e2.pay.includes(`ngoc`) ? `ngoc` : e2.pay[0], au = class {
  p = new ua();
  #e = r(``);
  get id() {
    return n(this.#e);
  }
  set id(e2) {
    i(this.#e, e2, true);
  }
  buy(e2, t2, n2) {
    let r2 = Tl(e2), i2 = $(n2);
    this.id = e2.id;
    let a2 = ul(e2);
    this.p.run(() => {
      _i(``, `buy`), a2 ? U(`packBuy`, { pkg: a2.id, n: t2 }) : U(`shopBuy`, { entry: e2.id, qty: t2, pay: n2 });
    }, { until: () => Tl(e2) > r2 || $(n2) < i2 });
  }
  busy = (e2) => this.p.on && this.id === e2.id;
  done() {
    this.p.done();
  }
}, ou = (e2) => {
  if (!e2.startsWith(`#`)) return false;
  let t2 = parseInt(e2.slice(1, 7), 16), n2 = [t2 >> 16 & 255, t2 >> 8 & 255, t2 & 255];
  return Math.max(...n2) - Math.min(...n2) < 24;
}, su = class extends Sa {
  it = null;
  o;
  lastTap = 0;
  hover = null;
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, n2.size ?? 46, false, `plain`, n2.k ?? va()), this.o = n2, this.ghost = n2.ghost, this.placeholder = n2.placeholder, !n2.still && (this.onTap(() => this.tap()), this.onRight(() => {
      this.it && this.o.onuse && !this.scene.input.activePointer.wasTouch && (this.unhover(), this.o.onuse());
    }), this.dragData = () => this.it && this.o.drag ? this.o.drag : ``, this.wireDrop(), this.c.on(`pointerover`, (e3) => {
      if (ha()) {
        this.o.ondropitem && (this.over = true);
        return;
      }
      cu(this, e3) && this.showHover(e3);
    }), this.c.on(`pointermove`, (e3) => this.moveHover(e3)), this.c.on(`pointerout`, () => {
      this.over = false, this.unhover();
    }), this.c.on(`pointerdown`, () => this.unhover()), this.c.on(`pointerup`, () => {
      this.over = false;
    }), this.c.once(Ha.GameObjects.Events.DESTROY, () => this.unhover()));
  }
  get item() {
    return this.it;
  }
  set item(e2) {
    this.it = e2;
    let t2 = Xa(e2);
    this.setIcon(t2.icon ?? ``, t2.color ? ca(t2.color) : K.ink700), this.tint = t2.tint, this.plate = t2.plate, this.glow = t2.glow, this.aura = t2.aura, this.run = t2.run, this.corner = t2.corner ?? ``, this.pips = t2.pips, this.star = t2.star, this.bound = t2.bound, this.markFrom(t2), this.count = !this.o.still && t2.count ? zr(t2.count) : ``, this.hover && this.unhover();
  }
  up = false;
  set better(e2) {
    e2 !== this.up && (this.up = e2, this.markFrom(Xa(this.it)));
  }
  markFrom(e2) {
    this.mark = this.up && this.it ? `upgrade` : !this.o.still && !this.o.worn && e2.locked ? `padlock` : e2.seal ?? ``;
  }
  set(e2) {
    Object.assign(this.o, e2), `ghost` in e2 && (this.ghost = e2.ghost), `placeholder` in e2 && (this.placeholder = e2.placeholder), `worn` in e2 && this.it && (this.item = this.it), `ondropitem` in e2 && this.wireDrop();
  }
  wireDrop() {
    this.onDrop = this.o.ondropitem ?? null;
  }
  tap() {
    let e2 = this.scene.input.activePointer, t2 = performance.now();
    if (this.it && this.o.drag && e2.event?.shiftKey) {
      xi(this.it.uid);
      return;
    }
    if (this.it && this.o.onuse && t2 - this.lastTap < 400) {
      this.lastTap = 0, Oa(), this.o.onuse();
      return;
    }
    if (this.lastTap = t2, this.o.onselect?.(), !this.it || this.o.noPin) return;
    let n2 = typeof this.o.actions == `function` ? this.o.actions() : this.o.actions;
    Qa({ select: !!this.o.onselect, actions: n2?.length ?? 0, touch: e2.wasTouch }) && (ju(this.scene, this, { item: this.it, compare: this.o.compare, actions: n2, gemTier: this.o.gemTier, short: this.o.short?.() }), this.o.onuse && this.armDouble());
  }
  armDouble() {
    let e2 = this.scene.game.canvas, t2 = ja(this), n2 = (n3) => {
      r2();
      let i3 = e2.getBoundingClientRect(), a2 = (n3.clientX - i3.left) * e2.width / i3.width, o2 = (n3.clientY - i3.top) * e2.height / i3.height;
      a2 >= t2.x && o2 >= t2.y && a2 <= t2.x + t2.w && o2 <= t2.y + t2.h && setTimeout(() => {
        this.c.active && this.it && (this.lastTap = 0, Oa(), this.o.onuse?.());
      });
    }, r2 = () => {
      clearTimeout(i2), e2.removeEventListener(`pointerdown`, n2, true);
    }, i2 = setTimeout(r2, 400);
    e2.addEventListener(`pointerdown`, n2, true);
  }
  showHover(e2) {
    let t2 = this.it;
    if (!t2) {
      this.o.ghost && this.o.placeholder && this.hoverText(e2);
      return;
    }
    let n2 = Xc(t2, { compare: this.o.compare, gemTier: this.o.gemTier });
    n2 && (this.hover = lu(this.scene, e2, (e3) => Ou(e3.top, e3, n2, { pinned: false }), gu()));
  }
  hoverText(e2) {
    this.hover = lu(this.scene, e2, (e3, t2) => {
      let n2 = e3.top.add(new ga(e3, { dir: `col`, align: `stretch`, gap: 4, w: t2, pad: [11, 13] }, `pop-face`, ka));
      n2.add(new J(e3, {}, { px: e3.fs(`lg`), weight: 800, color: K.ink900 }, 1.25, 0, this.o.placeholder ?? ``)).setWrap(t2 - 26), n2.add(new J(e3, {}, { px: e3.fs(`sm`), weight: 500, color: K.ink900 }, 1.45, 0, A(`ui.slot.emptyDrop`))).setWrap(t2 - 26);
    }, gu());
  }
  moveHover(e2) {
    this.hover && fu(this.hover, e2);
  }
  unhover() {
    uu(this.hover), this.hover = null;
  }
}, cu = (e2, t2) => !t2.wasTouch && (!Da() || Da() === e2.root);
function lu(e2, t2, n2, r2) {
  let i2 = new ba(e2, { depth: 9e3, lay: { w: r2 }, place: () => [0, 0] });
  return n2(i2, r2), fu(i2, t2), wa(i2), i2;
}
var uu = (e2) => e2?.destroy();
function du(e2, t2) {
  let n2 = null, r2 = () => {
    uu(n2), n2 = null;
  };
  e2.c.on(`pointerover`, (i2) => {
    if (ha() || !cu(e2, i2)) return;
    let a2 = Xc(t2);
    a2 && (r2(), n2 = lu(e2.scene, i2, (e3) => Ou(e3.top, e3, a2, { pinned: false }), gu()));
  }), e2.c.on(`pointermove`, (e3) => {
    n2 && fu(n2, e3);
  }), e2.c.on(`pointerout`, r2), e2.c.on(`pointerdown`, r2), e2.c.once(Ha.GameObjects.Events.DESTROY, r2);
}
function fu(e2, t2) {
  e2.layout();
  let { k: n2, top: r2, scene: i2 } = e2, [a2, o2] = pu(n2, t2, i2.scale.width / n2, i2.scale.height / n2, r2.w, r2.h);
  e2.holder.setPosition(Math.round(a2 * n2), Math.round(o2 * n2));
}
function pu(e2, t2, n2, r2, i2, a2) {
  let o2 = 14 * pa() / e2, s2 = 8 * pa() / e2, c2 = t2.x / e2, l2 = t2.y / e2, u2 = c2 + o2, d2 = l2 + o2;
  return u2 + i2 > n2 - s2 && (u2 = c2 - i2 - o2), d2 + a2 > r2 - s2 && (d2 = Math.max(s2, r2 - s2 - a2)), [Math.max(s2, u2), d2];
}
var mu = null;
function hu(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
  mu ??= document.createElement(`canvas`).getContext(`2d`);
  let l2 = mu;
  l2.font = `${a2} ${Math.round(i2 * 10) / 10}px ${la}`;
  let u2 = (t3) => l2.measureText(t3).width / e2.k, d2 = [[]], f2 = c2;
  for (let e3 of r2) for (let t3 of e3.text.match(/[^ ]* |[^ ]+$/g) ?? []) {
    let n3 = u2(t3), r3 = d2[d2.length - 1];
    f2 + u2(t3.trimEnd()) > s2 && (r3.length || d2.length > 1 || c2 > 0) && f2 > 0 && (d2.push([]), f2 = 0);
    let i3 = d2[d2.length - 1], a3 = i3[i3.length - 1];
    !i3.length && d2.length > 1 && !t3.trim() || (a3 && a3.color === e3.color ? a3.text += t3 : i3.push({ text: t3, color: e3.color }), f2 += n3);
  }
  d2.forEach((r3, s3) => {
    let c3 = s3 === 0 ? n2 : t2.add(new q(e2, { dir: `row`, align: `center` }));
    r3.forEach((t3, n3) => c3.add(new J(e2, { shrink: 1 }, { px: i2, weight: a2, color: t3.color }, o2, 0, n3 === r3.length - 1 ? t3.text.trimEnd() : t3.text)));
  });
}
function gu() {
  let e2 = wr.w / kr(), t2 = N.narrow ? Math.min(420, e2 * 0.82) : N.touch ? ma(Math.max(320, Math.min(wr.w * 0.4, 400))) : Math.max(264, Math.min(e2 * 0.24, 320));
  return Math.min(t2, e2 - 16);
}
function _u(e2, t2, n2 = K.blue500) {
  let r2 = N.narrow, i2 = r2 ? 10 : 12, a2 = gu(), o2 = a2 - i2 * 2 - 2;
  return Ca(e2.scene, ja(e2), (e3, s2) => {
    let c2 = e3.add(new ga(s2, { dir: `col`, align: `stretch`, w: a2, grow: 1 }, `pop-face`, ka)), l2 = c2.add(new Ma(s2, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: [12, i2] }, max: () => (N.narrow ? s2.scene.scale.height / s2.k * (N.short ? 0.86 : 0.72) : s2.scene.scale.height / s2.k - 16) - 2 }));
    l2.hintW = a2;
    let u2 = l2.content.add(new q(s2, { dir: `row`, align: `center`, gap: 8, pad: [0, 26, 0, 0] })), d2 = r2 ? 40 : 44;
    t2.head.icon && u2.add(new Sa(s2, {}, d2, false, `plain`, 1)).setIcon(t2.head.icon);
    let f2 = u2.add(new q(s2, { dir: `col`, align: `stretch`, grow: 1, gap: 2 }));
    f2.add(new J(s2, {}, { px: s2.fs(`lg`), weight: 800, color: n2 }, 1.25, 0, t2.head.title)).setWrap(o2 - d2 - 34), t2.head.right && f2.add(new J(s2, {}, { px: s2.fs(`xs`), weight: 700, color: K.warn }, 1.45, 0, typeof t2.head.right == `function` ? t2.head.right() : t2.head.right)).setWrap(o2 - d2 - 34), t2.head.sub && l2.content.add(new J(s2, {}, { px: s2.fs(`xs`), weight: 600, color: n2 }, 1.45, 0, t2.head.sub)).setWrap(o2);
    for (let e4 of t2.lines) {
      let t3 = e4.tone === K.danger ? K.danger : e4.tone === `accent` ? K.blue500 : e4.tone === `success` ? K.success : e4.tone === `warn` ? K.warn : e4.tone === `faint` ? K.ink500 : K.ink700;
      l2.content.add(new J(s2, {}, { px: s2.fs(`sm`), weight: e4.tone === `accent` || e4.tone === `success` || e4.tone === K.danger ? 700 : 500, color: t3 }, 1.45, 0, e4.text)).setWrap(o2);
    }
    c2.add(new Ta(s2, { abs: { r: 4, y: 4 } }, () => Ea(s2)));
  }, a2, { over: e2.root, screen: false });
}
var vu = { m: { px: 6.5, hr: 3.5, py: 8, cell: 37, cellGap: 4.3, title: 10.5, lock: 15, tag: 8.5, worn: 9, kind: 8, chien: 10.5, val: 16.5, tri: [10, 8.7], triGap: [8, 6], arrow: 11, aTri: [7.5, 6], aGap: 4, aText: 0, mods: 9.6, modsLh: 1.35, affix: 9.3, affixLh: 1.35, pct: 8.5, rest: 8.8, restLh: 1.55, lore: 8.3, socket: 24, band: 3, rule: 1, sell: 11, gap: 2, sec: 6, tagPad: 5, srcIc: 15, btnH: 26, btnW: 55, btnPx: 11, btnGap: 3.5, badGap: 5, colGap: 3.6, cardGap: 4.3, pill: false }, m1: { px: 9, hr: 5, py: 9, cell: 48, cellGap: 6, title: 13, lock: 15, tag: 9.5, worn: 9, kind: 9.5, chien: 10.5, val: 16.5, tri: [10, 8.7], triGap: [8, 6], arrow: 11, aTri: [7.5, 6], aGap: 4, aText: 0, mods: 10.5, modsLh: 1.4, affix: 10.5, affixLh: 1.4, pct: 9.5, rest: 10.8, restLh: 1.45, lore: 10.8, socket: 24, band: 3, rule: 0, sell: 12, gap: 3, sec: 6, tagPad: 5, srcIc: 19, btnH: 28, btnW: 84, btnPx: 12, btnGap: 3.5, badGap: 5, colGap: 5, cardGap: 4.3, pill: false }, d: { px: 12, hr: 9, py: 10, cell: 52, cellGap: 8, title: 18, lock: 19, tag: 11, worn: 12, kind: 12.3, chien: 17, val: 23, tri: [15.75, 12.75], triGap: [12, 10.5], arrow: 14.5, aTri: [12.75, 9.5], aGap: 7, aText: 9.5, mods: 16.5, modsLh: 1.45, affix: 15.5, affixLh: 1.45, pct: 15.5, rest: 16, restLh: 1.6, lore: 15.5, socket: 40, band: 8, rule: 0, sell: 20, gap: 2, sec: 8, tagPad: 5.5, srcIc: 20, btnH: 42, btnW: 118, btnPx: 17, btnGap: 10, badGap: 7, colGap: 10.5, cardGap: 10.5, pill: true } }, yu = `#e4e6eb`, bu = false, xu;
function Su(e2) {
  let t2 = N.narrow, n2 = t2 && !N.short ? bu ? vu.m1 : vu.m : !N.touch && !N.short ? vu.d : null;
  if (!n2) {
    let n3 = e2.fs(t2 ? `sm` : `lg`), r3 = e2.fs(t2 ? `xs` : `sm`);
    return { mau: false, px: t2 ? 10 : 12, hr: t2 ? 10 : 12, py: t2 ? 8 : 10, cell: t2 ? 44 : 52, cellGap: 6, title: e2.fs(t2 ? `lg` : `x2`), lock: ya(13), tag: e2.fs(`xs`), worn: e2.fs(`xs`), kind: r3, chien: n3, val: e2.fs(t2 ? `xl` : `x2`), tri: [10, 8], triGap: [6, 5], arrow: r3, aTri: [8, 6], aGap: 3, aText: 6, mods: n3, modsLh: 1.45, affix: n3, affixLh: 1.45, pct: r3, rest: n3, restLh: 1.45, lore: r3, socket: t2 ? 34 : 38, band: 8, rule: 0, sell: ya(12), gap: 4, sec: 0, tagPad: 8, srcIc: ya(15), btnH: 0, btnW: t2 ? 88 : 92, btnPx: 0, btnGap: 6, badGap: 0, colGap: 6, cardGap: t2 ? 6 : 10, pill: false };
  }
  let r2 = (n3) => t2 ? n3 * fa() / Or() : n3 * e2.k * _a(n3), i2 = (n3) => t2 ? n3 * fa() / e2.k / Or() : n3;
  return { mau: true, px: i2(n2.px), hr: i2(n2.hr), py: i2(n2.py), cell: i2(n2.cell), cellGap: i2(n2.cellGap), title: r2(n2.title), lock: i2(n2.lock), tag: r2(n2.tag), worn: r2(n2.worn), kind: r2(n2.kind), chien: r2(n2.chien), val: r2(n2.val), tri: [i2(n2.tri[0]), i2(n2.tri[1])], triGap: [i2(n2.triGap[0]), i2(n2.triGap[1])], arrow: r2(n2.arrow), aTri: [i2(n2.aTri[0]), i2(n2.aTri[1])], aGap: i2(n2.aGap), aText: i2(n2.aText), mods: r2(n2.mods), modsLh: n2.modsLh, affix: r2(n2.affix), affixLh: n2.affixLh, pct: r2(n2.pct), rest: r2(n2.rest), restLh: n2.restLh, lore: r2(n2.lore), socket: i2(n2.socket), band: n2.band, rule: i2(n2.rule), sell: i2(n2.sell), gap: i2(n2.gap), sec: i2(n2.sec), tagPad: i2(n2.tagPad), srcIc: i2(n2.srcIc), btnH: i2(n2.btnH), btnW: i2(n2.btnW), btnPx: r2(n2.btnPx), btnGap: i2(n2.btnGap), badGap: i2(n2.badGap), colGap: i2(n2.colGap), cardGap: i2(n2.cardGap), pill: n2.pill };
}
function Cu(e2, t2, n2, r2, i2) {
  return new Aa(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, a2) => {
    let o2 = Math.max(1, 1.2 * t3);
    e3.fillStyle = e3.strokeStyle = i2, e3.lineJoin = `round`, e3.lineWidth = o2 * 2, e3.beginPath(), r2 ? (e3.moveTo(n3 / 2, o2), e3.lineTo(n3 - o2, a2 - o2), e3.lineTo(o2, a2 - o2)) : (e3.moveTo(o2, o2), e3.lineTo(n3 - o2, o2), e3.lineTo(n3 / 2, a2 - o2)), e3.closePath(), e3.fill(), e3.stroke();
  });
}
function wu(e2, t2, n2) {
  let r2 = n2.up ? K.success : K.danger, i2 = new q(e2, { dir: `row`, align: `center`, gap: t2.aGap, shrink: 0 });
  return i2.add(Cu(e2, t2.aTri[0], t2.aTri[1], n2.up, r2)), n2.n && i2.add(new J(e2, {}, { px: t2.arrow, weight: 800, color: r2 }, 1.2, 0, n2.n)), i2;
}
function Tu(e2, t2, n2) {
  return new Aa(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, r2) => {
    let i2 = r2 / 2;
    if (n2) {
      e3.fillStyle = `#e3e7ec`, e3.beginPath(), e3.roundRect(0, 0, r2, r2, r2 * 0.24), e3.fill();
      let t4 = e3.createLinearGradient(0, r2 * 0.15, 0, r2 * 0.85);
      t4.addColorStop(0, `#6ea1c7`), t4.addColorStop(1, `#29517a`);
      let n3 = e3.createLinearGradient(0, r2 * 0.2, 0, r2 * 0.8);
      n3.addColorStop(0, `#ffffff`), n3.addColorStop(1, `#ebedef`), e3.fillStyle = n3, e3.beginPath(), e3.arc(i2, i2, r2 * 0.33, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = t4, e3.lineWidth = r2 * 0.09, e3.beginPath(), e3.arc(i2, i2, r2 * 0.33, 0, Math.PI * 2), e3.stroke();
      return;
    }
    let a2 = r2 * 0.4, o2 = e3.createLinearGradient(0, 0, 0, r2);
    o2.addColorStop(0, `#dfe4ec`), o2.addColorStop(1, `#9ba6b9`), e3.fillStyle = `#f6f7fa`, e3.beginPath(), e3.arc(i2, i2, a2, 0, Math.PI * 2), e3.fill(), e3.strokeStyle = o2, e3.lineWidth = r2 * 0.12, e3.beginPath(), e3.arc(i2, i2, a2, 0, Math.PI * 2), e3.stroke(), e3.fillStyle = `#c9d0dc`, e3.strokeStyle = `#97a1b4`, e3.lineWidth = Math.max(1, 0.8 * t3);
    for (let t4 = 0; t4 < 4; t4++) {
      let n3 = t4 * Math.PI / 2 - Math.PI / 2;
      e3.beginPath(), e3.arc(i2 + a2 * Math.cos(n3), i2 + a2 * Math.sin(n3), r2 * 0.075, 0, Math.PI * 2), e3.fill(), e3.stroke();
    }
  });
}
function Eu(e2, t2, n2, r2) {
  let i2 = Su(t2), a2 = i2.mau && N.narrow, o2 = i2.py, s2 = i2.px, c2 = e2.lay.w ?? 300, l2 = c2 - s2 * 2 - 2, u2 = e2.add(new ga(t2, { dir: `col`, align: `stretch`, w: c2, pad: 1, grow: 1 }, `pop-face`, ka));
  u2.cloudIf = () => false;
  let d2 = i2.rest, f2 = i2.lore, p2 = (e3, n3, r3 = {}, a3 = l2) => {
    if (!n3) return e3.add(new q(t2, { h: 0, w: 1 }));
    let o3 = e3.add(new J(t2, {}, { px: r3.px ?? d2, weight: r3.weight ?? 500, color: r3.color ?? K.ink900 }, r3.lh ?? i2.restLh, 0, n3));
    return o3.setWrap(a3), o3;
  }, m2 = (e3, n3) => {
    if (!i2.mau) return p2(e3, n3, { px: f2, weight: 800, color: K.ink700 });
    let r3 = e3.add(new q(t2, { dir: `row`, align: `center`, gap: i2.gap * 1.5 }));
    return p2(r3, `◆`, { px: d2 * 0.85, weight: 800, color: K.blue500 }, l2), p2(r3, n3, { px: d2 * 1.1, weight: 800, color: K.navy900 }, l2 - d2);
  }, h2 = (e3) => {
    i2.rule && e3.add(new q(t2, { pad: [i2.gap, 0, i2.gap, 0] })).add(new ga(t2, { h: i2.rule }, `tip-rule`, { r: 0, fill: yu }));
  }, g2 = n2.band ?? K.sky300, ee2 = r2.pinned ? u2.add(new Ma(t2, { shrink: 1 }, { content: { dir: `col`, align: `stretch` }, max: () => {
    let e3 = t2.scene.scale.height / t2.k;
    return (N.narrow ? e3 * (N.short ? 0.8 : 0.72) : e3 - 16) - 2;
  } })) : null, _2 = ee2 ? ee2.content : u2, v2 = r2.worn ? void 0 : n2.vs, te2 = _2.add(new ga(t2, { dir: `col`, align: `stretch`, gap: i2.mau ? a2 ? i2.py : i2.gap : 0, pad: [o2, i2.hr, i2.mau && !a2 && v2 && v2.power !== null ? 3 : 8, s2] }, `tip-head${g2}@${i2.band}`, { r: sa.lg - 1, flat: `bottom`, fill: oa(g2, i2.band, `#ffffff`) })), ne2 = te2.add(new q(t2, { dir: `row`, gap: i2.cellGap, align: `center` })), y2 = _2.add(new q(t2, { dir: `col`, align: `stretch`, gap: i2.gap, pad: [6, s2, o2, s2] })), re2 = i2.cell, ie2 = ne2.add(new su(t2, {}, { size: re2, still: true, k: 1 }));
  ie2.slotFont(t2.fs(N.narrow ? `micro` : `microSm`)), ie2.item = n2.item, i2.mau && n2.item.qty > 1 && (ie2.count = zr(n2.item.qty));
  let b2 = c2 - 2 - s2 - i2.hr - re2 - i2.cellGap, ae2 = ne2.add(new q(t2, { dir: `col`, gap: i2.mau ? i2.gap : 4, grow: 1, align: `stretch` })), oe2 = r2.pinned && !r2.worn ? 26 : 0, x2 = ae2.add(new q(t2, { dir: `row`, align: `center`, gap: 6, justify: `between`, pad: [0, oe2, 0, 0] })), se2 = x2.add(new q(t2, { dir: `row`, align: `center`, gap: 6, shrink: 1 })), ce2 = se2.add(new J(t2, { shrink: 1 }, { px: i2.title, weight: 800, color: n2.titleColor && !ou(n2.titleColor) ? ca(n2.titleColor) : K.ink900 }, 1.25, 0, n2.title)), S2 = r2.worn ? new Na(t2, {}, { text: A(`ui.smith.worn`), color: K.success, soft: true }) : null;
  S2?.tx.style({ px: i2.worn }), S2?.measure();
  let le2 = !!S2 && b2 - oe2 - S2.mw - 6 >= 110;
  ce2.setWrap(b2 - oe2 - (n2.locked ? i2.lock + 6 : 0) - (le2 ? S2.mw + 6 : 0)), n2.locked && se2.add(new xa(t2, i2.lock, `padlock`, K.ink500)), le2 ? x2.add(S2) : S2 && ae2.add(new q(t2, { dir: `row` })).add(S2);
  let ue2 = 1.6 * i2.kind / t2.k, de2 = ae2.add(new q(t2, { dir: `col`, align: `start`, gap: i2.mau ? i2.gap : 0, pad: [1, 0, 0, 0] })), C2 = de2.add(new q(t2, { dir: `row`, align: `center`, gap: 0, minH: ue2 + 2 })), w2 = C2.add(new Na(t2, { minH: ue2 + 2 }, { text: n2.tag.text, color: n2.tag.color, soft: true }));
  w2.tx.style({ px: i2.tag }), i2.mau && (w2.lay.pad = [1, i2.tagPad]), w2.tx instanceof J && w2.tx.setWrap(b2 - 12);
  let fe2 = [...n2.kindRest ? [{ text: ` ${n2.kindRest}`, color: K.ink500 }] : [], ...n2.kindSet ? [{ text: ` · `, color: K.ink500 }, { text: n2.kindSet, color: K.warn }] : []];
  if (fe2.length) {
    w2.measure(), mu ??= document.createElement(`canvas`).getContext(`2d`), mu.font = `500 ${Math.round(i2.kind * 10) / 10}px ${la}`;
    let e3 = mu.measureText(fe2.map((e4) => e4.text).join(``)).width / t2.k;
    w2.mw + 4 + e3 <= b2 + 1 ? (C2.add(new q(t2, { w: 4, h: 1 })), hu(t2, de2, C2, fe2, i2.kind, 500, 1.6, b2, w2.mw + 4)) : hu(t2, de2, de2.add(new q(t2, { dir: `row`, align: `center` })), [{ ...fe2[0], text: fe2[0].text.trimStart() }, ...fe2.slice(1)], i2.kind, 500, 1.6, b2, 0);
  }
  let pe2 = i2.mau && T[n2.item.id]?.kind !== `gear` && !r2.worn ? Tr(n2.item.id) : 0;
  if (pe2 > 0 && (a2 ? ae2 : te2).add(new J(t2, {}, { px: i2.title, weight: 800, color: K.navy900 }, 1.25, 0, `${A(`ui.hoaTinh.have`)} ${j(pe2)}`)), v2 && v2.power !== null) {
    let e3 = v2.power, n3 = e3 > 0 ? K.success : e3 < 0 ? K.danger : K.ink700, r3 = te2.add(new q(t2, { dir: `row`, align: `center` })).add(i2.pill ? new ga(t2, { dir: `row`, align: `center`, gap: i2.triGap[0], pad: [2, 10, 2, 8] }, `tip-chien-pill`, { r: sa.lg, fill: `rgba(255,255,255,0.82)` }) : new q(t2, { dir: `row`, align: `center`, gap: i2.triGap[0] }));
    r3.add(new J(t2, {}, { px: i2.chien, weight: 700, color: K.ink700 }, 1.2, 0, A(`ui.power.short`)));
    let a3 = r3.add(new q(t2, { dir: `row`, align: `center`, gap: i2.triGap[1] }));
    e3 && a3.add(Cu(t2, i2.tri[0], i2.tri[1], e3 > 0, n3)), a3.add(new J(t2, {}, { px: i2.val, weight: 800, color: n3 }, 1.15, 0, j(Math.abs(e3))));
  }
  if (h2(y2), n2.bound) {
    let e3 = y2.add(new q(t2, { dir: `row`, align: `start`, gap: 4 }));
    e3.add(new q(t2, { pad: [2, 0, 0, 0], shrink: 0 })).add(new xa(t2, ya(11), `linked-rings`, K.warn)), p2(e3, A(`ui.tip.bound`), { px: f2, color: K.warn }, l2 - ya(11) - 4);
  }
  if (n2.gem) {
    let e3 = y2.add(new q(t2, { dir: `col`, align: `stretch` }));
    for (let r3 of n2.gem.rows) {
      let n3 = e3.add(new q(t2, { dir: `col`, align: `start` }));
      hu(t2, n3, n3.add(new q(t2, { dir: `row`, align: `center` })), [{ text: r3.label, color: K.ink500 }, { text: ` ${r3.text}`, color: K.ink900 }], i2.mods, 500, 1.45, l2, 0);
    }
    p2(y2, n2.gem.hint, { px: f2, color: K.ink500 });
  }
  let me2 = v2?.mods.some(Boolean) ? v2.mods : null;
  if (n2.mods.length && me2) {
    let e3 = y2.add(new q(t2, { dir: `col`, align: `stretch` }));
    n2.mods.forEach((n3, r3) => {
      let o3 = me2[r3], s3 = e3.add(new q(t2, { dir: `row`, align: `center`, gap: i2.aText, justify: a2 ? `between` : `start` })), c3 = s3.add(new J(t2, { shrink: 1 }, { px: i2.mods, weight: 700, color: K.ink900 }, i2.modsLh, 0, n3));
      if (!o3) {
        c3.setWrap(l2);
        return;
      }
      let u3 = s3.add(wu(t2, i2, o3));
      u3.measure(), c3.setWrap(l2 - u3.mw - Math.max(i2.aText, 4));
    });
  } else n2.mods.length && p2(y2, n2.mods.join(`
`), { px: i2.mods, weight: 700, lh: i2.modsLh });
  n2.mods.length && (n2.affixes.length || n2.notes.length) && h2(y2);
  for (let e3 of n2.notes) p2(y2, e3, { px: f2, color: K.ink700 });
  if (n2.affixes.length) {
    let e3 = y2.add(new q(t2, { dir: `col`, align: `stretch` }));
    for (let r3 of n2.affixes) {
      let n3 = e3.add(new q(t2, { dir: `row`, align: `end`, gap: 4, justify: a2 ? `between` : `start` })), o3 = n3.add(new J(t2, { shrink: 1 }, { px: i2.affix, weight: i2.mau ? 700 : 500, color: K.blue500 }, i2.affixLh, 0, r3.text)), s3 = n3.add(new J(t2, {}, { px: i2.pct, weight: 500, color: r3.ql >= 95 ? K.warn : K.ink500 }, i2.affixLh, 0, `${r3.ql}%`));
      s3.measure(), o3.setWrap(l2 - s3.mw - (a2 ? 8 : 4));
    }
    h2(y2);
  }
  if (n2.sockets.length) {
    let e3 = y2.add(new q(t2, { dir: `row`, align: `center`, gap: 6, pad: [2, 0, 2, 0] }));
    for (let r3 of n2.sockets) {
      if (!r3.gem && i2.mau) {
        e3.add(Tu(t2, i2.socket, a2));
        continue;
      }
      e3.add(new su(t2, {}, { size: i2.socket, k: 1, still: !r3.gem, compare: false, gemTier: r3.tier })).item = r3.gem ? { uid: ``, id: r3.gem, qty: 1 } : null;
    }
  }
  if (n2.procs.length && p2(y2, n2.procs.join(`
`), { color: K.warn }), n2.skills.length) {
    n2.skillsHead && p2(y2, n2.skillsHead, { px: f2, weight: 700, color: K.ink700 });
    for (let e3 of n2.skills) {
      let n3 = e3.tone === `accent` ? K.blue500 : e3.tone === `success` ? K.success : K.warn, a3 = y2.add(new q(t2, { dir: `row`, align: `center`, gap: 8 })), o3 = i2.socket, s3 = a3.add(new Sa(t2, {}, o3, false, `plain`, 1));
      s3.setIcon(e3.tip.head.icon ?? ``);
      let c3 = a3.add(new q(t2, { dir: `col`, grow: 1, align: `stretch`, gap: 2 }));
      p2(c3, e3.tip.head.title, { weight: 700, color: n3 }, l2 - o3 - 8), p2(c3, e3.summary, { px: f2, color: oa(n3, 65, K.ink700) }, l2 - o3 - 8), r2.pinned && a3.onTap(() => _u(s3, { ...e3.tip, head: { ...e3.tip.head, sub: e3.summary } }, n3));
    }
  }
  if (n2.jade && p2(y2, n2.jade, { color: K.ink700 }), n2.set) {
    let e3 = n2.set, r3 = N.narrow ? 26 : 30, i3 = y2.add(new q(t2, { dir: `row`, align: `center`, gap: 6, pad: [4, 0, 0, 0] }));
    i3.add(new Sa(t2, {}, r3, false, `plain`, 1)).setIcon(e3.icon), p2(i3, e3.title, { weight: 700, color: K.warn }, l2 - r3 - 6);
    for (let t3 of e3.bonuses) p2(y2, t3.text, { px: f2, weight: t3.on ? 700 : 500, color: t3.on ? K.success : K.ink500 });
    let a3 = y2.add(new q(t2, { dir: `col`, align: `start` }));
    hu(t2, a3, a3.add(new q(t2, { dir: `row`, align: `center` })), e3.pieces.flatMap((e4, t3) => [...t3 ? [{ text: ` · `, color: K.ink500 }] : [], { text: e4.text, color: e4.on ? K.success : K.ink500 }]), f2, 500, 1.45, l2, 0);
  }
  if (i2.sec && (n2.req || n2.sell !== void 0 || n2.lore) && y2.add(new q(t2, { h: i2.sec, w: 1 })), n2.req && p2(y2, n2.req.text, { color: n2.req.lack ? K.danger : K.ink700 }), n2.desc && p2(y2, n2.desc, { color: K.ink700 }), n2.uses.length) {
    let e3 = y2.add(new q(t2, { dir: `col`, align: `stretch`, gap: 1 }));
    m2(e3, A(`ui.itemInfo.uses`));
    for (let t3 of n2.uses) p2(e3, t3, { px: f2, color: K.ink700 });
  }
  if (n2.src.length) {
    let e3 = y2.add(new q(t2, { dir: `col`, align: `stretch`, gap: 1 }));
    m2(e3, A(`ui.itemInfo.from`));
    let r3 = e3.add(new q(t2, { dir: `col`, align: `stretch`, gap: i2.mau ? i2.gap * 1.3 : 2 })), a3 = i2.srcIc, o3 = a3 + (i2.mau ? a3 * 0.35 : 5);
    for (let e4 of n2.src) {
      let n3 = r3.add(new q(t2, { dir: `row`, align: i2.mau ? `center` : `start`, gap: 0 }));
      n3.add(new q(t2, { w: o3, h: a3 + 1, pad: [1, 0, 0, 0] })).add(new xa(t2, a3, e4.icon)), p2(n3, e4.text, { px: f2, color: K.ink700, lh: i2.mau ? 1.3 : void 0 }, l2 - o3);
    }
  }
  if (n2.sell !== void 0 && xu === void 0) {
    let e3 = y2.add(new q(t2, { dir: `row`, align: `center`, gap: 4 }));
    p2(e3, A(`ui.tip.sell`), { color: K.ink500 }), e3.add(new xa(t2, i2.sell, `gems`)), p2(e3, j(n2.sell), { color: K.ink700, weight: 700 });
  }
  if (n2.shopPrice) {
    let e3 = y2.add(new q(t2, { dir: `row`, align: `center`, gap: 4 }));
    e3.add(new xa(t2, i2.sell, `gems`)), p2(e3, n2.shopPrice, { color: K.blue500 }, l2 - 20);
  }
  if (n2.lore && p2(y2, n2.lore, { px: f2, color: K.ink500 }), r2.pinned && !r2.worn && _2.add(new Ta(t2, { abs: { r: 4, y: 4 } }, () => Ea(t2))), r2.pinned && r2.inline?.length) {
    u2.add(new q(t2, { pad: [0, s2] })).add(new ga(t2, { h: 1 }, `tip-rule`, { r: 0, fill: yu }));
    let e3 = u2.add(new q(t2, { dir: `row`, justify: `center`, gap: i2.btnGap, pad: [o2, s2, o2, s2] })), n3 = Math.round(c2 * (N.narrow ? 0.66 : 0.55) / r2.inline.length);
    for (let a3 of r2.inline) e3.add(new Fa(t2, { w: n3 }, { size: N.narrow && !N.short ? `md` : `lg`, variant: `line`, text: a3.label, disabled: a3.disabled, reason: a3.tip, ...i2.mau ? { px: i2.btnPx } : {} }, () => {
      Oa(), a3.run();
    }));
  }
}
function Du(e2, t2) {
  let n2 = Su(e2), r2 = new q(e2, { dir: `col`, align: `stretch`, gap: n2.btnGap, minW: n2.mau ? n2.btnW : N.narrow && !N.short ? void 0 : n2.btnW }), i2 = (e3) => {
    Oa(), e3.run();
  }, a2 = t2.find((e3) => e3.variant === `success` || e3.variant === `primary`) ?? (n2.mau ? t2.find((e3) => e3.icon === `compass`) : void 0), o2 = (t3) => {
    let r3 = { size: N.narrow && !N.short ? `sm` : `lg`, variant: t3 === a2 ? `gold` : `line`, text: t3.label, disabled: t3.disabled, reason: t3.tip, ink: t3.variant === `danger` ? K.danger : void 0, ...t3 === a2 && t3.icon === `compass` && { icon: `compass` }, ...n2.mau ? { px: n2.btnPx } : {} }, o3 = n2.mau ? { h: n2.btnH * (bu && N.narrow && t3 === a2 && r3.icon ? 1.25 : 1) } : {}, s3 = t3.confirm ? new Pa(e2, o3, { ...r3, confirm: t3.confirm }, () => i2(t3)) : new Fa(e2, o3, r3, () => i2(t3));
    if (t3 === a2 && t3.icon === `two-coins` && xu !== void 0 && n2.mau) {
      let t4 = n2.btnH * 1.45, r4 = s3.add(new q(e2, { abs: { x: 0, y: t4 * 0.5 }, w: n2.btnW, dir: `row`, align: `center`, justify: `center`, gap: 3 }));
      r4.add(new xa(e2, n2.sell, `gems`)), r4.add(new J(e2, {}, { px: n2.btnPx, weight: 800, color: K.navy900 }, 1.2, 0, j(xu))), s3.lay.h = t4, s3.label.lay.dy = -t4 * 0.2;
    }
    return s3;
  }, s2 = t2.filter((e3) => e3.variant === `danger`);
  for (let e3 of [...a2 ? [a2] : [], ...t2.filter((e4) => e4 !== a2 && e4.variant !== `danger`)]) r2.add(o2(e3));
  if (s2.length) {
    if (n2.mau) {
      let t3 = r2.add(new q(e2, { dir: `col`, align: `stretch`, gap: n2.btnGap, pad: [n2.badGap, 0, 0, 0] }));
      for (let e3 of s2) t3.add(o2(e3));
    } else {
      r2.add(new q(e2, { w: 1, h: 4 }));
      for (let e3 of s2) r2.add(o2(e3));
    }
  }
  return r2;
}
function Ou(e2, t2, n2, r2) {
  bu = T[n2.item.id]?.kind !== `gear` && !(r2.pinned && n2.worn), xu = r2.pinned && r2.actions?.some((e3) => e3.icon === `two-coins` && e3.variant === `primary`) ? n2.sell : void 0;
  try {
    ku(e2, t2, n2, r2);
  } finally {
    bu = false, xu = void 0;
  }
}
function ku(e2, t2, n2, r2) {
  let i2 = Su(t2), a2 = i2.cardGap, o2 = t2.scene.scale.width / t2.k;
  e2.lay = { dir: `row`, align: `start`, gap: i2.colGap };
  let s2 = e2.add(new q(t2, { dir: `row`, align: `stretch`, gap: a2 })), c2 = r2.actions?.filter((e3) => !e3.inline) ?? [], l2 = r2.actions?.filter((e3) => e3.inline), u2 = r2.pinned && c2.length ? e2.add(Du(t2, c2)) : null;
  u2?.measure();
  let d2 = o2 - (bu && i2.mau && N.narrow ? 25 : 16) - (u2 ? u2.mw + i2.colGap : 0), f2 = Math.min(gu(), d2), p2 = r2.pinned && n2.worn ? Xc(n2.worn, { compare: false }) : null, m2 = p2 ? Math.min(f2, (d2 - a2) / 2) : f2, h2 = (e3, n3) => Eu(s2.add(new q(t2, { dir: `col`, align: `stretch`, w: m2 })), t2, e3, { pinned: r2.pinned, worn: n3, inline: n3 ? void 0 : l2 });
  p2 && h2(p2, true), h2(n2, false);
}
var Au = () => gu();
function ju(e2, t2, n2, r2 = {}) {
  let i2 = Xc(n2.item, { compare: n2.compare, shop: r2.shop, gemTier: n2.gemTier });
  if (!i2) return null;
  let a2 = t2 instanceof q ? ja(t2) : t2, o2 = n2.item.id, s2 = n2.short ?? (Tr(o2) > 0 ? 0 : 1), c2 = n2.actions ?? (!r2.shop && Tr(o2) > 0 ? Ri(o2) : void 0), l2 = !r2.shop && s2 > 0 && ru(o2) ? [...c2 ?? [], { label: A(`ui.kit.quickBuy`), icon: `treasure-pavilion`, variant: `primary`, run: () => void sn(() => import("../shared/shopAsk.js").then((t3) => t3.quickBuy(e2, a2, o2, s2)), []) }] : c2, u2 = null, d2 = 1, f2 = gu(), p2 = () => {
    let t3 = d2, n3 = e2.scale.width / t3, r3 = e2.scale.height / t3, o3 = u2?.mw ?? f2, s3 = u2?.mh ?? 0, c3 = a2.x / t3, l3 = a2.y / t3, p3 = (a2.x + a2.w) / t3, m2 = (a2.y + a2.h) / t3, h2 = 14 * pa() / t3, g2 = Math.max(8, 8 * pa() / t3), ee2 = (e3) => Math.max(g2, Math.min(e3, r3 - g2 - s3));
    if (i2.worn) return { x: Math.max(g2, (n3 - o3) / 2), y: ee2((r3 - s3) / 2) };
    let _2 = p3 + h2 + o3 <= n3 - g2, v2 = c3 - h2 - o3 >= g2;
    return _2 || v2 ? { x: _2 ? p3 + h2 : c3 - h2 - o3, y: ee2(l3) } : { x: Math.max(g2, Math.min((c3 + p3) / 2 - o3 / 2, n3 - g2 - o3)), y: m2 + h2 + s3 <= r3 - g2 ? m2 + h2 : l3 - h2 - s3 >= g2 ? l3 - h2 - s3 : ee2(l3) };
  };
  return Ca(e2, { get x() {
    return (p2().x + (u2?.mw ?? f2) / 2) * d2;
  }, get y() {
    return (p2().y - 6) * d2;
  }, w: 0, h: 0 }, (e3, t3) => {
    u2 = e3, d2 = t3.k, Ou(e3, t3, i2, { pinned: true, actions: l2 });
  }, f2, { over: t2 instanceof q ? t2.root : void 0 });
}
export { qc as $, Ss as $t, Dl as A, qo as An, ic as At, ql as B, co as Bn, Os as Bt, Q as C, os as Cn, hc as Ct, ul as D, rs as Dn, sc as Dt, Zl as E, Ro as En, lc as Et, Il as F, xo as Fn, Ns as Ft, hl as G, ao as Gn, Js as Gt, Vl as H, so as Hn, Zs as Ht, vl as I, uo as In, Ds as It, el as J, ho as Jn, $s as Jt, Zc as K, $a as Kn, ec as Kt, Bl as L, yo as Ln, js as Lt, ru as M, To as Mn, Ps as Mt, ml as N, So as Nn, gs as Nt, Nl as O, us as On, cc as Ot, Ll as P, Co as Pn, Ms as Pt, nl as Q, xs as Qt, Ol as R, fo as Rn, As as Rt, _l as S, $o as Sn, dc as St, bl as T, Jo as Tn, zc as Tt, Yl as U, oo as Un, Qs as Ut, El as V, _o as Vn, Ts as Vt, zl as W, to as Wn, qs as Wt, rl as X, Xs as Xt, tl as Y, Xa as Yn, Ws as Yt, il as Z, Fs as Zt, tu as _, cs as _n, Gc as _t, au as a, ys as an, Ic as at, $l as b, is as bn, mc as bt, Pl as c, zo as cn, Pc as ct, al as d, es as dn, Oc as dt, Is as en, pc as et, wl as f, Zo as fn, Wc as ft, eu as g, Eo as gn, gc as gt, Sl as h, ss as hn, jc as ht, ju as i, vs as in, Lc as it, iu as j, Ko as jn, _s as jt, Cl as k, Io as kn, nc as kt, Tl as l, Uo as ln, Nc as lt, gl as m, Vo as mn, Sc as mt, du as n, Rs as nn, Mc as nt, Ql as o, Ho as on, Uc as ot, Xl as p, ns as pn, fc as pt, $c as q, go as qn, Ys as qt, Au as r, Ls as rn, Ac as rt, $ as s, Wo as sn, Kc as st, su as t, Cs as tn, uc as tt, kl as u, Do as un, Fc as ut, Rl as v, ls as vn, Dc as vt, ol as w, Xo as wn, Rc as wt, Ul as x, jo as xn, Cc as xt, xl as y, Oo as yn, _c as yt, Ml as z, X as zn, ks as zt };
