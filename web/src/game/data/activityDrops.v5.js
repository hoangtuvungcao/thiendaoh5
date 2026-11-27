// Thiên Kiếp Lục — src/game/data/activityDrops.v5.js
import { A as e, D as t, E as n, Kt as r, Ot as i, Vt as a, Wt as o, Z as s, _n as c, _t as l, a as u, bt as d, dt as f, ht as p, kt as m, mt as h, n as g, rt as ee, sn as te, t as ne, un as re, w as ie, wt as _, xt as v, yt as ae } from "./nguyenThan.js";
import { Ag as oe, Ai as se, Ap as ce, Ct as y, D as b, Eh as le, Ep as ue, Fu as de, Gp as fe, Ht as pe, Hu as me, It as he, Jc as ge, Jt as _e, Kh as x, Kp as ve, Kr as ye, Md as be, Mu as xe, Nt as Se, Pp as Ce, Pt as we, Pu as Te, Qa as Ee, Qt as De, Ta as S, Uu as Oe, Vh as ke, Vt as Ae, Xt as je, Yf as Me, Yt as Ne, Yu as Pe, _d as Fe, _h as Ie, bd as Le, cd as Re, cf as ze, cn as Be, dc as Ve, df as He, fh as Ue, gf as We, gh as Ge, gn as Ke, gt as C, hd as qe, i as Je, jg as Ye, kd as Xe, ki as Ze, ld as Qe, lf as $e, ma as et, mh as tt, np as nt, pd as rt, ph as it, r as w, rh as T, sf as at, sn as ot, t as st, td as ct, to as lt, ud as ut, uf as dt, wu as ft, xd as pt, xf as mt, xh as ht, xu as gt, yf as _t, zh as vt, zs as E, zu as yt } from "./maps.v4.js";
import { Co as bt, F as xt, Fn as St, Fo as Ct, Ji as wt, No as Tt, Oo as Et, R as Dt, Rn as Ot, So as kt, Sr as At, Vi as jt, Wi as Mt, Wt as Nt, Yi as Pt, Zi as Ft, _o as It, at as Lt, ba as Rt, ct as zt, do as Bt, fo as Vt, ft as Ht, ho as Ut, jr as Wt, ki as Gt, mi as Kt, po as qt, r as Jt, t as Yt, vo as Xt, zi as Zt } from "./tongVan.v4.js";
import { $a as Qt, $c as D, Ba as $t, Br as en, Cn as tn, Ha as nn, Hn as rn, Jo as an, Js as on, Ka as sn, Lc as cn, Lo as ln, Na as un, Pn as dn, Ra as fn, Rn as pn, Ta as mn, Tn as hn, Ur as gn, Vn as _n, Wa as vn, Xs as yn, Zc as O, Zo as bn, al as xn, bn as Sn, cl as Cn, dl as wn, ea as Tn, fa as En, fi as Dn, lo as On, na as kn, ol as An, rl as jn, tr as Mn, ua as Nn, wr as Pn, zn as Fn } from "../core/preloadHelper.v4.js";
import { On as In, nt as Ln, qn as Rn } from "./companion.v5.js";
import { $n as zn, Bn, Mt as Vn, it as Hn, lr as Un, vr as Wn } from "./liveops.v4.js";
import { l as Gn } from "./farm.v4.js";
import { a as Kn, c as qn, u as Jn } from "./thiDau.v4.js";
var Yn = [`sat`, `ho`, `thuat`], Xn = [0, 0, 5, 15, 30, 45], Zn = [0, 1, 5, 10, 15, 20], Qn = [0, 1, 4, 5, 10, 10], $n = (e2, t2, n2, r2) => ({ on: e2, chance: t2, icd: n2, ...r2 }), er = { sat: 0, ho: 120, thuat: 240 }, k = (e2, t2, n2) => [er[e2] + t2, n2], A = [0, 13.5, 22, 30, 37, 44], j = [{ id: `root`, icon: `yin-yang`, kind: `root`, ring: 0, at: [0, 0], max: 0 }, ...[0, 1, 2, 3, 4, 5].map((e2) => ({ id: `core${e2}`, icon: ``, kind: `core`, ring: 1, at: [30 + e2 * 60, A[1]], max: 5, req: [`root`] })), { id: `satY`, icon: `tpg-satY`, kind: `minor`, branch: `sat`, ring: 1, at: k(`sat`, 0, A[2]), max: 8, req: [`root`], per: { atkPct: 6e-3 } }, { id: `baoTam`, icon: `tpg-baoTam`, kind: `minor`, branch: `sat`, ring: 2, at: k(`sat`, -17, A[3]), max: 8, req: [`satY`], per: { crit: 3e-3 } }, { id: `tocKich`, icon: `tpg-tocKich`, kind: `minor`, branch: `sat`, ring: 2, at: k(`sat`, 17, A[3]), max: 5, req: [`satY`], per: { aspdPct: 75e-4 } }, { id: `cuongKich`, icon: `tpg-cuongKich`, kind: `minor`, branch: `sat`, ring: 3, at: k(`sat`, 0, A[4] - 1.5), max: 8, any: [`baoTam`, `tocKich`], per: { critDmg: 0.0125 } }, { id: `tuyetSat`, icon: `tpg-tuyetSat`, kind: `notable`, branch: `sat`, ring: 3, at: k(`sat`, -33, A[4] + 2), max: 1, req: [`baoTam`], skill: { when: `single`, power: 1.06 } }, { id: `baoLiet`, icon: `tpg-baoLiet`, kind: `notable`, branch: `sat`, ring: 3, at: k(`sat`, 33, A[4] + 2), max: 1, req: [`tocKich`], skill: { when: `aoe`, power: 1.05, area: 1.1 } }, { id: `doanHon`, icon: `tpg-doanHon`, kind: `notable`, branch: `sat`, ring: 4, at: k(`sat`, -16, A[5]), max: 1, req: [`tuyetSat`, `cuongKich`], skill: { when: `single`, execute: { below: 0.3, mult: 1.25 } } }, { id: `huyetAn`, icon: `tpg-huyetAn`, kind: `notable`, branch: `sat`, ring: 4, at: k(`sat`, 16, A[5]), max: 1, req: [`baoLiet`, `cuongKich`], proc: $n(`crit`, 1, 0, { effect: { id: `satTam`, to: `self`, durationMs: 6e3 }, desc: `Bạo kích: +1 tầng Sát Tâm (tối đa 5, 6 giây) — mỗi tầng sát thương +1%.` }) }, { id: `satDao`, icon: `tp-sat-dao`, kind: `key`, branch: `sat`, ring: 5, at: k(`sat`, 0, A[5] + 4), max: 1, any: [`doanHon`, `huyetAn`], mods: { critDmg: 0.25, dmgTakenPct: 0.15 } }, { id: `kimThan`, icon: `tpg-kimThan`, kind: `minor`, branch: `ho`, ring: 1, at: k(`ho`, 0, A[2]), max: 8, req: [`root`], per: { maxHpPct: 75e-4 } }, { id: `thietBich`, icon: `tpg-thietBich`, kind: `minor`, branch: `ho`, ring: 2, at: k(`ho`, -17, A[3]), max: 8, req: [`kimThan`], per: { defPct: 75e-4, resPct: 75e-4 } }, { id: `hoiXuan`, icon: `tpg-hoiXuan`, kind: `minor`, branch: `ho`, ring: 2, at: k(`ho`, 17, A[3]), max: 8, req: [`kimThan`], per: { healPct: 0.0125 } }, { id: `hapHuyet`, icon: `tpg-hapHuyet`, kind: `minor`, branch: `ho`, ring: 3, at: k(`ho`, 0, A[4] - 1.5), max: 5, any: [`thietBich`, `hoiXuan`], per: { lifesteal: 5e-3 } }, { id: `hoThe`, icon: `tpg-hoThe`, kind: `notable`, branch: `ho`, ring: 3, at: k(`ho`, -33, A[4] + 2), max: 1, req: [`thietBich`], proc: $n(`hurt`, 1, 12e3, { effect: { id: `shield`, to: `self`, durationMs: 5e3, shieldPct: 0.06 }, desc: `Bị đánh: dựng khiên 6% khí huyết (5 giây, mỗi 12 giây một lần).` }) }, { id: `phanChan`, icon: `tpg-phanChan`, kind: `notable`, branch: `ho`, ring: 3, at: k(`ho`, 33, A[4] + 2), max: 1, req: [`hoiXuan`], mods: { reflect: 0.05 } }, { id: `batKhuat`, icon: `tpg-batKhuat`, kind: `notable`, branch: `ho`, ring: 4, at: k(`ho`, -16, A[5]), max: 1, req: [`hoThe`, `hapHuyet`], lowHp: true, mods: { dmgTakenPct: -0.15 } }, { id: `hoMenh`, icon: `tpg-hoMenh`, kind: `notable`, branch: `ho`, ring: 4, at: k(`ho`, 16, A[5]), max: 1, req: [`phanChan`, `hapHuyet`], proc: $n(`hurt`, 0.15, 6e3, { heal: 0.03, desc: `Bị đánh: 15% hồi 3% khí huyết (mỗi 6 giây tối đa một lần).` }) }, { id: `hoDao`, icon: `tp-ho-dao`, kind: `key`, branch: `ho`, ring: 5, at: k(`ho`, 0, A[5] + 4), max: 1, any: [`batKhuat`, `hoMenh`], mods: { dmgTakenPct: -0.2, dmgPct: -0.1 } }, { id: `linhHai`, icon: `tpg-linhHai`, kind: `minor`, branch: `thuat`, ring: 1, at: k(`thuat`, 0, A[2]), max: 8, req: [`root`], per: { maxMpPct: 0.01, dmgPct: 2e-3 } }, { id: `ngungThan`, icon: `tpg-ngungThan`, kind: `minor`, branch: `thuat`, ring: 2, at: k(`thuat`, -17, A[3]), max: 8, req: [`linhHai`], per: { cdr: 4e-3 } }, { id: `thanPhap`, icon: `tpg-thanPhap`, kind: `minor`, branch: `thuat`, ring: 2, at: k(`thuat`, 17, A[3]), max: 8, req: [`linhHai`], per: { dodge: 25e-4 } }, { id: `thanToc`, icon: `tpg-thanToc`, kind: `minor`, branch: `thuat`, ring: 3, at: k(`thuat`, 0, A[4] - 1.5), max: 5, any: [`ngungThan`, `thanPhap`], per: { speedPct: 0.01 } }, { id: `tranHon`, icon: `tpg-tranHon`, kind: `notable`, branch: `thuat`, ring: 3, at: k(`thuat`, -33, A[4] + 2), max: 1, req: [`ngungThan`], skill: { when: `cc`, ccDur: 1.25 } }, { id: `trienMien`, icon: `tpg-trienMien`, kind: `notable`, branch: `thuat`, ring: 3, at: k(`thuat`, 33, A[4] + 2), max: 1, req: [`thanPhap`], skill: { when: `dot`, dotDur: 1.3 } }, { id: `khoiLoi`, icon: `tpg-khoiLoi`, kind: `notable`, branch: `thuat`, ring: 4, at: k(`thuat`, -16, A[5]), max: 1, req: [`tranHon`, `thanToc`], skill: { when: `summon`, power: 1.1, summonDur: 1.3 } }, { id: `huyenDieu`, icon: `tpg-huyenDieu`, kind: `notable`, branch: `thuat`, ring: 4, at: k(`thuat`, 16, A[5]), max: 1, req: [`trienMien`, `thanToc`], skill: { when: `ult`, cd: 0.85 } }, { id: `thuatDao`, icon: `tp-thuat-dao`, kind: `key`, branch: `thuat`, ring: 5, at: k(`thuat`, 0, A[5] + 4), max: 1, any: [`khoiLoi`, `huyenDieu`], skill: { when: `all`, cd: 0.8, mp: 1.4, paidPower: 1.08 } }, { id: `phaQuan`, icon: `tpg-phaQuan`, kind: `minor`, branch: `sat`, ring: 2, at: k(`sat`, -45, 28), max: 8, req: [`satY`], per: { pen: 5e-3 } }, { id: `chuanTam`, icon: `tpg-chuanTam`, kind: `minor`, branch: `sat`, ring: 2, at: k(`sat`, 45, 28), max: 8, req: [`satY`], per: { hit: 6e-3 } }, { id: `kimCuong`, icon: `tpg-kimCuong`, kind: `minor`, branch: `ho`, ring: 2, at: k(`ho`, -45, 28), max: 8, req: [`kimThan`], per: { critRes: 2e-3, critDmgRes: 4e-3 } }, { id: `dieuThu`, icon: `tpg-dieuThu`, kind: `minor`, branch: `ho`, ring: 2, at: k(`ho`, 45, 28), max: 8, req: [`kimThan`], per: { healOut: 0.0125 } }, { id: `dinhTam`, icon: `tpg-dinhTam`, kind: `minor`, branch: `thuat`, ring: 2, at: k(`thuat`, -45, 28), max: 8, req: [`linhHai`], per: { effRes: 5e-3, elemRes: 3e-3 } }, { id: `nguHanh`, icon: `tpg-nguHanh`, kind: `minor`, branch: `thuat`, ring: 2, at: k(`thuat`, 45, 28), max: 8, req: [`linhHai`], per: { effHit: 8e-3, dotPct: 8e-3, elemAtk: 3e-3 } }, { id: `huyetChien`, icon: `tpg-huyetChien`, kind: `bridge`, bridge: [`sat`, `ho`], ring: 4, at: [60, A[4] + 4.5], max: 1, proc: $n(`crit`, 1, 1500, { heal: 0.02, desc: `Bạo kích: hồi 2% khí huyết (mỗi 1,5 giây tối đa một lần).` }) }, { id: `tinhTam`, icon: `tpg-tinhTam`, kind: `bridge`, bridge: [`ho`, `thuat`], ring: 4, at: [180, A[4] + 4.5], max: 1, mpGuard: 0.15 }, { id: `lienHoan`, icon: `tpg-lienHoan`, kind: `bridge`, bridge: [`thuat`, `sat`], ring: 4, at: [300, A[4] + 4.5], max: 1, skill: { when: `multi`, power: 1.05 } }], M = Object.fromEntries(j.map((e2) => [e2.id, e2])), tr = j.filter((e2) => e2.kind === `key`).map((e2) => e2.id), nr = (e2) => typeof e2 == `string` && Object.hasOwn(M, e2) && e2 !== `root`, N = [[`core0`, 3], [`core1`, 3], [`core2`, 3]], P = [[`core3`, 3], [`core4`, 3], [`core5`, 3], [`core0`, 5], [`core1`, 5], [`core2`, 5], [`core3`, 5], [`core4`, 5], [`core5`, 5]], F = [[`satY`, 8], [`baoTam`, 8], [`cuongKich`, 8], [`tuyetSat`, 1], [`doanHon`, 1], [`satDao`, 1]], I = [[`satY`, 8], [`tocKich`, 5], [`cuongKich`, 4], [`baoLiet`, 1], [`huyetAn`, 1]], L = [[`kimThan`, 8], [`thietBich`, 8], [`hapHuyet`, 3], [`hoThe`, 1], [`batKhuat`, 1], [`hoDao`, 1]], R = [[`kimThan`, 5], [`hoiXuan`, 8], [`hapHuyet`, 5], [`phanChan`, 1], [`hoMenh`, 1]], z = [[`linhHai`, 8], [`ngungThan`, 8], [`thanToc`, 2], [`tranHon`, 1], [`khoiLoi`, 1]], rr = [[`linhHai`, 8], [`thanPhap`, 6], [`thanToc`, 2], [`trienMien`, 1], [`huyenDieu`, 1], [`thuatDao`, 1]], ir = [[`kimThan`, 8], [`satY`, 8], [`linhHai`, 8], [`thietBich`, 8], [`ngungThan`, 8], [`hoiXuan`, 8], [`baoTam`, 8], [`thanPhap`, 8], [`tocKich`, 5], [`thanToc`, 5], [`hapHuyet`, 5], [`cuongKich`, 8]], B = (...e2) => [...e2.flat(), ...ir], ar = { thaiHu: { pve: B(N, F, [[`tocKich`, 5], [`baoLiet`, 1], [`huyetAn`, 1]], P), pvp: B(N, F, [[`kimThan`, 6], [`huyetChien`, 1]], P) }, tinhLien: { pve: B(N, L, [[`hoiXuan`, 4], [`phanChan`, 1], [`satY`, 6]], P), pvp: B(N, R, [[`thietBich`, 6], [`hoThe`, 1]], P) }, viemHoang: { pve: B(N, I, [[`linhHai`, 6], [`ngungThan`, 4]], P), pvp: B(N, rr, [[`satY`, 6], [`lienHoan`, 1]], P) }, uMinh: { pve: B(N, I, R, P), pvp: B(N, F.slice(0, 4), R, [[`huyetChien`, 1]], P) }, vanCo: { pve: B(N, rr, [[`satY`, 6]], P), pvp: B(N, rr.slice(0, 4), [[`ngungThan`, 6], [`tranHon`, 1]], P) }, miAnh: { pve: B(N, F, [[`tocKich`, 5]], P), pvp: B(N, F, [[`linhHai`, 4], [`thanPhap`, 6], [`lienHoan`, 1]], P) }, thienCo: { pve: B(N, z, [[`satY`, 6], [`ngungThan`, 8]], P), pvp: B(N, z, [[`kimThan`, 6], [`thietBich`, 6]], P) }, tuLa: { pve: B(N, I, [[`kimThan`, 6], [`hapHuyet`, 3]], P), pvp: B(N, I, L.slice(0, 4), [[`huyetChien`, 1]], P) }, bangTam: { pve: B(N, z.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], P), pvp: B(N, z.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], P) }, biNgan: { pve: B(N, R, [[`linhHai`, 6], [`ngungThan`, 6]], P), pvp: B(N, R, L.slice(0, 2), [[`tinhTam`, 1]], P) }, batCuc: { pve: B(N, F.slice(0, 4), [[`kimThan`, 6], [`hapHuyet`, 3]], P), pvp: B(N, F.slice(0, 4), L.slice(0, 3), [[`huyetChien`, 1]], P) }, nguThi: { pve: B(N, I, [[`linhHai`, 6], [`ngungThan`, 4]], P), pvp: B(N, z.slice(0, 4), R.slice(0, 3), [[`tinhTam`, 1]], P) }, thanhTruc: { pve: B(N, F, [[`tocKich`, 5], [`lienHoan`, 1]], P), pvp: B(N, F.slice(0, 4), [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], P) }, hacGiao: { pve: B(N, I, [[`kimThan`, 6], [`hapHuyet`, 3]], P), pvp: B(N, L.slice(0, 4), F.slice(0, 3), [[`huyetChien`, 1]], P) }, minhDuc: { pve: B(N, z.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], P), pvp: B(N, z.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], P) }, thaiAm: { pve: B(N, I, [[`linhHai`, 6], [`ngungThan`, 4]], P), pvp: B(N, F, [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], P) } }, or = [0, 300, 600], sr = or.length, cr = 3e4, lr = 5e3, ur = `tayTamDan`, V = (e2, t2) => e2 / (e2 + 60 + 12 * t2), dr = (e2, t2) => e2 * (60 + 12 * t2) / (1 - e2);
function fr(e2, t2, n2, r2, i2, a2 = {}) {
  if (a2.canDodge !== false && i2() < Math.max(0, t2.dodge - (e2.hit ?? 0)) * (a2.dodgeMult ?? 1)) return { dmg: 0, crit: false, dodged: true, elementMult: 1 };
  let o2 = te(r2, t2.element), s2 = o2 > 1 ? Math.max(1, o2 + (e2.elemAtk ?? 0) - (t2.elemRes ?? 0)) : o2, c2 = a2.canCrit !== false && i2() < d(e2.crit, t2.critRes) + (e2.critBonus ?? 0), u2 = (a2.maxMit === void 0 ? t2.def : Math.min(t2.def, dr(a2.maxMit, e2.level))) * (1 - (a2.pen ?? 0)) * (1 - (e2.pen ?? 0)), f2 = e2.atk * n2 * (1 - V(u2, e2.level)) * s2 * (1 + (e2.root ? re(e2.root) : 0)) * Math.max(0.1, 1 + e2.dmgPct) * Math.max(0.1, 1 + t2.dmgTakenPct) * (c2 ? l(e2.critDmg, t2.critDmgRes) : 1) * (a2.extraMult ?? 1) * (0.92 + 0.16 * i2());
  return { dmg: Math.max(1, Math.round(f2)), crit: c2, dodged: false, elementMult: s2 };
}
var pr = [`sat`, `ho`, `hoa`], mr = (e2) => e2 === `sat` || e2 === `ho` || e2 === `hoa`, hr = () => ({ pick: [], vi: 0, dn: 0, tv: 0 }), gr = (e2) => Math.max(0, Math.min(9, e2 - 90 + 1)), _r = [1, 1, 1.5, 1, 1, 1.5, 1, 1, 2], vr = (e2) => e2 === 2 || e2 === 5 || e2 === 8, yr = { sat: { patkPct: 28e-4, matkPct: 28e-4, critDmg: 26e-4 }, ho: { maxHpPct: 9e-3, defPct: 6e-3, resPct: 6e-3, critRes: 2e-3 }, hoa: { cdr: 2e-3, healPct: 6e-3, patkPct: 15e-4, matkPct: 15e-4, maxHpPct: 3e-3 } }, br = { sat: { mods: { dmgPct: 35e-4 }, hp: `full` }, ho: { mods: { dmgTakenPct: -0.01 }, hp: `low` }, hoa: { mods: { speedPct: 0.01, healOut: 0.01 }, hp: `any` } }, xr = 1e5, H = (e2) => 4 + Math.floor(Math.max(0, e2) / 4), Sr = (e2, t2) => Math.round(0.02 * Ee(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100, Cr = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += H(r2);
  return n2;
}, wr = (e2) => {
  let t2 = 0, n2 = Math.max(0, Math.floor(e2));
  for (; n2 >= H(t2); ) n2 -= H(t2), t2++;
  return { n: t2, left: n2 };
}, Tr = { sat: { patkPct: 19e-5, matkPct: 19e-5, dmgPct: 6e-5 }, ho: { maxHpPct: 86e-5, defPct: 46e-5, resPct: 46e-5 }, hoa: { patkPct: 1e-4, matkPct: 1e-4, maxHpPct: 4e-4, healPct: 25e-5 } }, Er = { 10: `dao10`, 50: `dao50`, 100: `dao100` }, Dr = [50, 100];
function U(e2, t2 = 1) {
  let n2 = [];
  if (!e2?.pick.length) return {};
  if (e2.pick.forEach((e3, r2) => {
    n2.push(Or(yr[e3], _r[r2] ?? 1));
    let i2 = br[e3];
    vr(r2) && (i2.hp === `any` || (i2.hp === `full` ? t2 >= 0.9 : t2 < 0.5)) && n2.push(i2.mods);
  }), e2.vi > 0) for (let t3 of pr) {
    let r2 = e2.pick.filter((e3) => e3 === t3).length;
    r2 && n2.push(Or(Tr[t3], e2.vi * r2 / e2.pick.length));
  }
  return v(n2);
}
var Or = (e2, t2) => {
  let n2 = {};
  for (let r2 in e2) n2[r2] = e2[r2] * t2;
  return n2;
};
function kr(e2, t2, n2 = 1) {
  if (!t2?.pick.length) return e2;
  let r2 = U(t2, n2), i2 = (e3) => r2[e3] ?? 0;
  return { ...e2, patk: Math.round(e2.patk * (1 + i2(`patkPct`))), matk: Math.round(e2.matk * (1 + i2(`matkPct`))), def: Math.round(e2.def * (1 + i2(`defPct`))), res: Math.round(e2.res * (1 + i2(`resPct`))), maxHp: Math.round(e2.maxHp * (1 + i2(`maxHpPct`))), critDmg: e2.critDmg + i2(`critDmg`), critRes: Math.min(f.critRes, e2.critRes + i2(`critRes`)), cdr: Math.min(ee, e2.cdr + i2(`cdr`)), healPct: e2.healPct + i2(`healPct`), dmgPct: e2.dmgPct + i2(`dmgPct`), dmgTakenPct: e2.dmgTakenPct + i2(`dmgTakenPct`), speed: e2.speed * (1 + i2(`speedPct`)), healOut: Math.min(f.healOut, e2.healOut + i2(`healOut`)) };
}
function Ar(e2, t2) {
  if (!e2.dq?.pick.length && !t2.dq?.pick.length) return 1;
  let n2 = U(e2.dq, e2.hp), r2 = U(t2.dq, t2.hp), i2 = n2.patkPct ?? 0, a2 = n2.critDmg ?? 0, o2 = n2.dmgPct ?? 0, s2 = r2.defPct ?? 0, c2 = r2.maxHpPct ?? 0, l2 = r2.dmgTakenPct ?? 0, u2 = (t3) => 1 + Math.max(0, e2.crit) * (t3 - 1), d2 = t2.def * (1 + s2 / 2) / (1 + s2);
  return (1 + i2 / 2) / (1 + i2) * (u2(e2.critDmg - a2 / 2) / u2(e2.critDmg)) * (Math.max(0.1, 1 + e2.dmgPct - o2 / 2) / Math.max(0.1, 1 + e2.dmgPct)) * ((1 - V(d2, e2.level)) / (1 - V(t2.def, e2.level))) * ((1 + c2) / (1 + c2 / 2)) * (Math.max(0.1, 1 + t2.dmgTakenPct - l2 / 2) / Math.max(0.1, 1 + t2.dmgTakenPct));
}
function jr(e2, t2, n2) {
  return !Number.isInteger(t2) || t2 < 0 || t2 >= gr(n2) ? `locked` : t2 === (e2?.pick.length ?? 0) ? null : `order`;
}
function Mr(e2, t2) {
  return e2?.pick.length ? t2.length !== e2.pick.length || !t2.every(mr) ? `shape` : t2.every((t3, n2) => t3 === e2.pick[n2]) ? `same` : null : `none`;
}
var Nr = (e2, t2) => e2?.free !== S(t2), Pr = { map: `nvDoanThien`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1, qty: 2 }, Fr = (e2, t2) => Math.max(0, Pr.day - (e2.dq?.drop?.day === S(t2) ? e2.dq.drop.n : 0));
function Ir(e2, t2) {
  let n2 = S(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var Lr = () => ({ pages: [{}], cur: 0, free: true }), W = (e2) => e2?.pages[e2.cur] ?? {}, Rr = (e2) => e2 + 1, zr = /* @__PURE__ */ new Map();
function Br(e2) {
  let t2 = zr.get(e2);
  return t2 || zr.set(e2, t2 = Ie(e2).filter((e3) => e3.type === `passive` && !e3.basic).sort((e3, t3) => e3.unlock - t3.unlock).map((e3) => e3.id)), t2;
}
var Vr = (e2, t2) => M[t2]?.kind === `core` ? T[Br(e2)[Number(t2.slice(4))]] : void 0, Hr = (e2, t2) => {
  for (let n2 = 0; n2 < 20; n2++) if (ht(e2, n2) >= t2) return n2;
  return 1 / 0;
};
function G(e2, t2) {
  let n2 = M[e2];
  if (!n2 || t2 <= 0) return 0;
  if (n2.kind !== `core`) return t2;
  let r2 = 0;
  for (let e3 = 1; e3 <= t2; e3++) r2 += Qn[e3] ?? 0;
  return r2;
}
var Ur = (e2) => Object.entries(e2).reduce((e3, [t2, n2]) => e3 + G(t2, n2), 0), Wr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + (M[n2]?.branch === t2 ? G(n2, r2) : 0), 0), Gr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + ((M[n2]?.ring ?? 99) < t2 ? G(n2, r2) : 0), 0), Kr = (e2, t2) => (e2[t2] ?? 0) > 0 || t2 === `root`;
function qr(e2, t2, n2, r2 = Math.max(1, e2[t2] ?? 0)) {
  let i2 = M[t2], a2 = Gr(e2, i2.ring), o2 = Xn[i2.ring] ?? 0;
  if (a2 < o2) return { k: `ring`, need: o2, have: a2 };
  let s2 = i2.req?.filter((t3) => !Kr(e2, t3));
  if (s2?.length) return { k: `req`, ids: s2 };
  if (i2.any && !i2.any.some((t3) => Kr(e2, t3))) return { k: `any`, ids: i2.any };
  for (let t3 of i2.bridge ?? []) {
    let n3 = Wr(e2, t3);
    if (n3 < 12) return { k: `bridge`, b: t3, need: 12, have: n3 };
  }
  if (i2.kind === `key`) {
    let n3 = j.find((n4) => n4.kind === `key` && n4.id !== t2 && Kr(e2, n4.id));
    if (n3) return { k: `key`, other: n3.id };
  }
  if (i2.kind === `core`) {
    let e3 = Vr(n2.sect, t2);
    if (!e3) return { k: `level`, need: 1 / 0 };
    if (n2.level < e3.unlock) return { k: `level`, need: e3.unlock };
    let i3 = Hr(e3, Zn[r2] ?? 99);
    if (n2.realm < i3) return { k: `realm`, need: i3 };
  }
}
function Jr(e2, t2) {
  for (let [n2, r2] of Object.entries(e2)) {
    let i2 = M[n2];
    if (!i2 || i2.kind === `root` || !Number.isInteger(r2) || r2 < 1 || r2 > i2.max || qr(e2, n2, t2, r2)) return false;
  }
  return Ur(e2) <= Rr(t2.level);
}
function Yr(e2, t2, n2) {
  let r2 = { ...e2 };
  for (let [e3, n3] of Object.entries(t2)) {
    if (!Number.isInteger(n3) || n3 < 1 || !M[e3]) return null;
    r2[e3] = (r2[e3] ?? 0) + n3;
  }
  return Object.keys(t2).length && Jr(r2, n2) ? r2 : null;
}
function Xr(e2, t2, n2) {
  if (!(e2[t2] > 0)) return null;
  let r2 = { ...e2 };
  return --r2[t2] <= 0 && delete r2[t2], Jr(r2, n2) ? r2 : null;
}
var Zr = (e2, t2, n2) => Xr(e2, t2, n2) !== null;
function Qr(e2, t2, n2) {
  let r2 = ar[t2.sect]?.[n2] ?? [], i2 = { ...e2 }, a2 = Rr(t2.level);
  for (let e3 = true; e3; ) {
    e3 = false;
    for (let [n3, o3] of r2) for (; (i2[n3] ?? 0) < o3; ) {
      let r3 = (i2[n3] ?? 0) + 1;
      if (Ur(i2) - G(n3, r3 - 1) + G(n3, r3) > a2 || !Jr({ ...i2, [n3]: r3 }, t2)) break;
      i2[n3] = r3, e3 = true;
    }
  }
  let o2 = {};
  for (let [t3, n3] of Object.entries(i2)) n3 > (e2[t3] ?? 0) && (o2[t3] = n3 - (e2[t3] ?? 0));
  return o2;
}
var $r = (e2) => _[e2].dmgType === `phys` ? `patkPct` : `matkPct`, ei = (e2, t2, n2) => {
  let r2 = {};
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = i2 === `atkPct` ? $r(n2) : i2;
    r2[e3] = (r2[e3] ?? 0) + a2 * t2;
  }
  return r2;
};
function ti(e2, t2, n2 = 1) {
  let r2 = [];
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = M[i2];
    !e3 || a2 <= 0 || e3.kind === `core` || e3.lowHp && n2 >= 0.5 || e3.fullHp && n2 < 0.9 || (e3.per && r2.push(ei(e3.per, a2, t2)), e3.mods && r2.push(ei(e3.mods, 1, t2)));
  }
  return v(r2);
}
var ni = /* @__PURE__ */ new Map();
function ri(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2)) {
    let e3 = r2 > 0 ? M[n2]?.proc : void 0;
    if (!e3) continue;
    let i2 = ni.get(n2);
    i2 || ni.set(n2, i2 = { ...e3 }), t2.push(i2);
  }
  return t2;
}
function ii(e2) {
  let t2 = Object.keys(e2).filter((t3) => e2[t3] > 0 && M[t3]?.skill).sort();
  return { rules: t2.map((e3) => M[e3].skill), sig: t2.join(`,`) };
}
var ai = (e2) => e2.reduce((e3, t2) => e3 * (t2.dotDur ?? 1), 1), oi = (e2) => (e2.tinhTam ?? 0) > 0 ? M.tinhTam.mpGuard : 0;
function si(e2) {
  let t2 = /* @__PURE__ */ new Set([`all`]), n2 = e2.shape.kind, r2 = e2.effects ?? [];
  return e2.power && n2 === `single` && t2.add(`single`), (e2.power && (n2 === `circle` || n2 === `line` || n2 === `cone`) || e2.zone || e2.meteors) && t2.add(`aoe`), (e2.hits ?? 1) >= 2 && t2.add(`multi`), r2.some((e3) => e3.to === `target` && ve[e3.id]?.dot) && t2.add(`dot`), r2.some((e3) => e3.to === `target` && (fe.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`)) && t2.add(`cc`), (e2.summon || e2.raise) && t2.add(`summon`), e2.type === `ultimate` && t2.add(`ult`), t2;
}
function ci(e2, t2) {
  if (!t2.length || e2.type === `passive`) return e2;
  let n2 = si(e2), r2 = t2.filter((e3) => n2.has(e3.when));
  if (!r2.length) return e2;
  let i2 = { ...e2, shape: { ...e2.shape }, zone: e2.zone && { ...e2.zone }, summon: e2.summon && { ...e2.summon }, raise: e2.raise && { ...e2.raise }, leap: e2.leap && { ...e2.leap }, effects: e2.effects?.map((e3) => ({ ...e3 })), meteors: e2.meteors && { ...e2.meteors } };
  for (let t3 of r2) {
    if (t3.paidPower && e2.mp > 0) {
      let e3 = t3.paidPower;
      i2.power && (i2.power *= e3), i2.zone && (i2.zone.power *= e3), i2.summon?.power && (i2.summon.power *= e3), i2.raise && (i2.raise.power *= e3), i2.leap && (i2.leap.power *= e3);
      for (let t4 of i2.effects ?? []) t4.to === `target` && t4.power && ve[t4.id]?.dot && (t4.power *= e3);
    }
    if (t3.power && (i2.power && (i2.power *= t3.power), i2.zone && (i2.zone.power *= t3.power), i2.summon?.power && (i2.summon.power *= t3.power), i2.raise && (i2.raise.power *= t3.power), i2.leap && (i2.leap.power *= t3.power)), t3.area) {
      let e3 = i2.shape;
      e3.kind === `circle` ? e3.radius *= t3.area : (e3.kind === `line` || e3.kind === `cone`) && (e3.length *= t3.area), i2.zone && (i2.zone.radius *= t3.area), i2.meteors && (i2.meteors.radius *= t3.area);
    }
    t3.cd && (i2.cooldownMs = Math.round(i2.cooldownMs * t3.cd)), t3.mp && (i2.mp = Math.round(i2.mp * t3.mp));
    for (let e3 of i2.effects ?? []) e3.to === `target` && t3.ccDur && (fe.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`) && (e3.durationMs = Math.round(e3.durationMs * t3.ccDur));
    t3.summonDur && i2.summon?.durationMs && (i2.summon.durationMs = Math.round(i2.summon.durationMs * t3.summonDur)), t3.summonDur && i2.raise && (i2.raise.durationMs = Math.round(i2.raise.durationMs * t3.summonDur)), t3.execute && (i2.execute = i2.execute ? { below: Math.max(i2.execute.below, t3.execute.below), mult: i2.execute.mult + t3.execute.mult - 1 } : { ...t3.execute });
  }
  return i2;
}
function li(e2) {
  let t2 = W(e2.tamPhap);
  Br(e2.sect).forEach((n2, r2) => {
    let i2 = Zn[t2[`core${r2}`] ?? 0] ?? 0;
    i2 > 0 ? e2.skills[n2] = i2 : delete e2.skills[n2];
  });
}
function ui(e2) {
  if (e2.tamPhap) return 0;
  let t2 = 0;
  for (let n2 of Br(e2.sect)) {
    let r2 = e2.skills[n2] ?? 0;
    r2 > 0 && (t2 += le(T[n2], r2)), delete e2.skills[n2];
  }
  return e2.skillFree += t2, e2.tamPhap = Lr(), t2;
}
function di(e2, t2) {
  let n2 = { ...e2 }, r2 = () => Object.keys(n2).filter((e3) => M[e3] && qr(n2, e3, t2));
  for (let e3 = r2(); e3.length; e3 = r2()) for (let t3 of e3) delete n2[t3];
  return n2;
}
function fi(e2) {
  e2 && (e2.pages = e2.pages.map(() => ({})));
}
function pi(e2, t2) {
  let n2 = false;
  return e2.tamPhap?.pages.forEach((r2, i2) => {
    let a2 = di(r2, t2);
    Object.keys(a2).length < Object.keys(r2).length && (e2.tamPhap.pages[i2] = a2, n2 = true);
  }), n2 && li(e2), n2;
}
function mi(e2) {
  if (typeof e2 != `object` || !e2) return false;
  let t2 = e2;
  return !Array.isArray(t2.pages) || t2.pages.length < 1 || t2.pages.length > sr || !Number.isInteger(t2.cur) || t2.cur < 0 || t2.cur >= t2.pages.length || t2.free !== void 0 && typeof t2.free != `boolean` || t2.swapAt !== void 0 && !Number.isFinite(t2.swapAt) ? false : t2.pages.every((e3) => typeof e3 == `object` && !!e3 && !Array.isArray(e3) && Object.entries(e3).every(([e4, t3]) => {
    let n2 = M[e4];
    return !!n2 && n2.kind !== `root` && Number.isInteger(t3) && t3 >= 1 && t3 <= n2.max;
  }));
}
var hi = 0.6;
function gi(t2, n2) {
  let r2 = hi, i2 = {}, a2 = Mt(t2), o2 = Math.round(r2 * Zt(n2));
  if (a2 && o2) {
    let e2 = [`kimSat`, `thoSat`, `thoThan`].slice(0, a2);
    i2.cp = { lv: Object.fromEntries(e2.map((e3) => [e3, o2])), on: e2 };
  }
  let s2 = at.filter((e2, t3) => n2 >= nn(t3)).length, c2 = Math.round(r2 * s2 * 9);
  if (c2) {
    let e2 = at.map(() => 0);
    for (let t4 = 0; t4 < s2 && c2 > 0; t4++) e2[t4] = Math.min(9, c2), c2 -= e2[t4];
    let t3 = Math.round(r2 * un(n2));
    i2.km = { n: e2, tal: Object.fromEntries(e2.flatMap((e3, t4) => e3 >= 9 ? [[t4, 0]] : [])), c: e2.map((e3) => e3 >= 9 ? t3 : 0) };
  }
  let l2 = Math.round(r2 * Math.min(Pe, Math.max(0, n2 - 1) * 10));
  if (l2) {
    let e2 = [`maxHpPct`, `defPct`, `resPct`], t3 = { s: l2, v: 2 };
    t3.tc = Object.fromEntries([0, 1, 2].filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), t3.ph = Object.fromEntries(ct.map((e3, t4) => t4).filter((e3) => be(t3, e3)).map((t4) => [t4, e2.slice(0, Xe(t4)).map((e3) => ({ k: e3, q: 2 }))])), t3.tt = Object.fromEntries(Oe.map((e3, t4) => t4).filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), i2.lt = t3;
  }
  let d2 = Math.round(r2 * ie(n2));
  if (d2) {
    let t3 = { lv: d2, forms: { chuTuoc: 2 }, on: `chuTuoc` };
    t3.tt = Object.fromEntries(u.map((e2, t4) => t4).filter((n3) => e(t3, n3)).map((e2) => [e2, 0])), i2.nt = t3;
  }
  return i2;
}
var _i = (e2) => e2 ? v([jt(e2.cp), $t(e2.km), Le(e2.lt), n(e2.nt)]) : {};
function vi(e2) {
  let t2 = e2?.km;
  return qe(e2?.lt) | (t2 && sn(t2) >= at.length * 9 ? 4 : 0) | fn(t2) << 3;
}
function yi(e2) {
  let n2 = e2.tuLuyen, r2 = { lt: pt(n2?.lt), km: vn(n2?.km), nt: t(n2?.nt) }, i2 = false;
  for (let t2 of [`lt`, `km`, `nt`]) {
    let n3 = r2[t2] || void 0;
    e2.record[t2] !== n3 && (i2 = true, n3 ? e2.record[t2] = n3 : delete e2.record[t2]);
  }
  return i2;
}
var bi = [8, 8, 8, 9, 9, 9, 10, 10, 10], xi = r, Si = (e2) => bi.filter((t2) => e2 >= t2).length * 9, Ci = (e2, t2) => e2.lk?.free === S(t2) ? 0 : 1;
function wi(e2, t2, n2) {
  return je(e2.realm, e2.layer) < 72 ? `level` : Ci(e2, n2) || t2 > 0 ? null : `turn`;
}
function Ti(e2) {
  let t2 = e2.lk?.n ?? 0;
  return t2 >= 81 ? { k: 80, luyen: `done` } : t2 > 0 && t2 >= Si(e2.realm) ? { k: t2 - 1, luyen: `gate` } : { k: t2 };
}
var Ei = [`xich`, `mua`, `duoi`], Di = { xich: { every: 7e3, n: 5, r: 1.1, windup: 1300, gap: 1.5 }, mua: { every: 8e3, n: 7, r: 1, windup: 1200, spread: 5, stagger: 250 }, duoi: { every: 9e3, n: 3, r: 1.3, windup: 1100, step: 800 } }, Oi = [{ bolts: [`xich`], pace: 1 }, { bolts: [`mua`], pace: 1 }, { bolts: [`duoi`], pace: 1 }, { bolts: [`xich`, `mua`], pace: 1.1 }, { bolts: [`mua`, `duoi`], pace: 1.1 }, { bolts: [`xich`, `duoi`], pace: 1.05 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.25 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.15 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.05 }], ki = [60, 64, 68, 72, 76, 80, 84, 88, 96], Ai = [0.28, 0.29, 0.3, 0.31, 0.32, 0.33, 0.34, 0.35, 0.37], ji = (e2) => 72 + (e2 - 1) * 3;
function Mi(e2) {
  let t2 = Math.max(0, Math.min(80, Math.floor(e2))), n2 = Math.floor(t2 / 9) + 1, r2 = t2 % 9 + 1, i2 = Oi[n2 - 1];
  return { k: t2, trong: n2, dao: r2, level: ji(n2), secs: ki[r2 - 1], dmg: Ai[r2 - 1], bolts: i2.bolts, pace: i2.pace };
}
var Ni = (e2) => 1 - a * Math.max(0, Math.min(3, Math.floor(e2))), Pi = (e2) => Math.floor(Math.max(0, Math.min(81, e2)) / 9), Fi = { maxHpPct: 19e-4, effRes: 7e-4, critDmgRes: 7e-4 }, Ii = { maxHpPct: 39e-4, effRes: 14e-4, critDmgRes: 24e-4 };
function Li(e2) {
  let t2 = Math.max(0, Math.min(81, Math.floor(e2 ?? 0))), n2 = Pi(t2);
  return t2 ? { maxHpPct: Fi.maxHpPct * t2 + Ii.maxHpPct * n2, effRes: Fi.effRes * t2 + Ii.effRes * n2, critDmgRes: Fi.critDmgRes * t2 + Ii.critDmgRes * n2 } : {};
}
var Ri = { first: 10, luyen: 6 }, zi = { maxHpPct: 72e-5, effRes: 27e-5, critDmgRes: 27e-5 };
function Bi(e2) {
  let t2 = Math.max(0, Math.floor(e2 ?? 0));
  return t2 ? { maxHpPct: zi.maxHpPct * t2, effRes: zi.effRes * t2, critDmgRes: zi.critDmgRes * t2 } : {};
}
var Vi = { per: 15e-4, max: 0.4 }, Hi = (e2) => Math.min(Vi.max, Vi.per * Math.max(0, Math.floor(e2 ?? 0))), Ui = (e2, t2) => ({ tuy: 5 + Math.floor(Math.max(0, e2) / 4), linhThach: Math.round(0.02 * Ee(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100 }), Wi = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += Ui(r2, 72).tuy;
  return n2;
}, Gi = (e2) => {
  let t2 = 0;
  for (; e2 >= Ui(t2, 72).tuy; ) e2 -= Ui(t2++, 72).tuy;
  return t2;
}, Ki = { day: 7, days: 180 }, qi = 1e5, Ji = [{ n: 9, title: `lkDanLoi`, frame: `khungLk9` }, { n: 27, title: `lkTieuThanh`, frame: `khungLk27` }, { n: 54, title: `lkDaiThanh`, frame: `khungLk54` }, { n: 81, title: `lkLoiTon`, frame: `khungLk81` }];
function Yi(e2, t2) {
  let n2 = e2.lk?.best?.wk === t2 ? e2.lk.best : e2.lk?.last?.wk === t2 ? e2.lk.last : void 0;
  return n2 ? { k: n2.k, ms: n2.ms } : { k: 0, ms: 0 };
}
var Xi = (e2) => e2.k > 0 ? e2.k * 1e5 + 99999 - Math.min(99999, Math.max(0, Math.round(e2.ms))) : 0, Zi = (e2) => ({ k: Math.floor(e2 / 1e5), ms: 99999 - e2 % 1e5 });
function Qi(e2, t2, n2, r2) {
  let i2 = Dn(r2);
  e2.best && e2.best.wk !== i2 && (e2.last = e2.best, e2.best = void 0), (!e2.best || t2 > e2.best.k || t2 === e2.best.k && n2 < e2.best.ms) && (e2.best = { wk: i2, k: t2, ms: Math.max(0, Math.round(n2)) });
}
var $i = { map: `nvTuVan`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1 }, ea = (e2, t2) => Math.max(0, $i.day - (e2.lk?.drop?.day === S(t2) ? e2.lk.drop.n : 0));
function ta(e2, t2) {
  let n2 = S(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var na = (e2) => e2 < 2 ? 0 : Math.min(10, e2), ra = [3, 6, 10], ia = { dmgPct: 4e-3, healPct: 4e-3 }, aa = [20, 30, 40, 60, 80, 110, 140, 180, 230, 290];
function oa(e2) {
  return { pages: aa[e2 - 1] ?? 1 / 0, linhThach: Math.round(3e4 * 2.28 ** (e2 - 3) / 100) * 100 };
}
var sa = (e2) => ra.filter((t2) => e2 >= t2).length, ca = (e2, t2) => [dt[e2].quyet[t2], ...He[t2]];
function la(e2, t2, n2) {
  let r2 = Math.max(0, Math.min(10, t2 ?? 0));
  if (!r2) return {};
  let i2 = {};
  for (let [e3, t3] of Object.entries(ia)) i2[e3] = t3 * r2;
  return v([i2, ...Array.from({ length: sa(r2) }, (t3, r3) => ca(e2, r3)[n2?.[r3] ?? 0]?.mods)]);
}
var ua = 6048e5, da = (e2, t2) => ({ cost: e2.rename?.n ? 300 : 0, readyAt: e2.rename && t2 < e2.rename.at + 6048e5 ? e2.rename.at + ua : 0 });
function fa(e2) {
  let t2 = 2166136261;
  for (let n2 = 0; n2 < e2.length; n2++) t2 ^= e2.charCodeAt(n2), t2 = Math.imul(t2, 16777619);
  return t2 >>> 0;
}
var pa = (e2) => v((e2.titles?.own ?? []).flatMap((e3) => ge[e3]?.mods ? [ge[e3].mods] : [])), ma = { canCot: 0, lucDao: 0, thanPhap: 0, linhThuc: 0 };
function ha(e2, t2 = false) {
  let n2 = oe(Ct, e2.origin, `xuất thân`), r2 = oe(st, Je, `bản đồ`).spawn, i2 = Ye(r2, 0, `điểm xuất hiện`), a2 = Ye(r2, 1, `điểm xuất hiện`), o2 = { v: 2, ...e2, realm: 0, layer: 1, tuVi: 0, attrs: { ...ma }, attrFree: 0, skills: {}, skillFree: 1, skillV2: true, rootV3: true, tamPhap: Lr(), hotbar: Array(12).fill(null), hp: 1, mp: 1, linhThach: t2 ? 0 : n2.linhThach, inventory: [], equipment: {}, map: Je, x: i2, y: a2, quests: { active: {}, done: [], daily: {} }, visited: [Je], record: { kills: 0, deaths: 0, bosses: 0 }, ...t2 ? { originPending: true } : {} }, s2 = c(fa(e2.name));
  if (!t2) for (let e3 of n2.items) Qt(o2.inventory, e3.id, e3.qty, s2);
  o2.hotbar[7] = { t: `item`, id: `hoiKhiDan` }, Ta(o2), Ea(o2);
  let l2 = K(o2);
  return o2.hp = l2.maxHp, o2.mp = l2.maxMp, o2;
}
var ga = { attrs: {}, linhThach: 0, items: [] }, _a = (e2) => e2.originPending ? ga : Ct[e2.origin];
function va(e2) {
  let t2 = _[e2.sect].baseAttrs, n2 = _a(e2).attrs, r2 = { ...ma };
  for (let i2 of s) r2[i2] = t2[i2] + (n2[i2] ?? 0) + e2.attrs[i2];
  return r2;
}
var ya = 0.5, ba = 0.9;
function xa(e2, t2 = 1) {
  let n2 = [];
  for (let [r3, i2] of Object.entries(e2.skills)) {
    let e3 = T[r3];
    !e3?.passive || i2 <= 0 || e3.passive.lowHp && t2 >= 0.5 || e3.passive.fullHp && t2 < 0.9 || n2.push(Ue(e3, i2));
  }
  let r2 = wt(e2.tuLuyen?.cp);
  return r2?.mods && !(r2.lowHp && t2 >= 0.5) && !(r2.fullHp && t2 < 0.9) && n2.push(r2.mods), t2 < 0.5 && n2.push(ut(e2.tuLuyen?.lt)), v(n2);
}
function Sa(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = T[n2];
    e3?.passive?.procs && t2.push(...it(e3, r2));
  }
  return t2.push(...Pt(e2.tuLuyen?.cp)), t2.push(...ri(W(e2.tamPhap))), t2.push(...rt(e2.tuLuyen?.lt)), t2;
}
function Ca(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = T[n2], i2 = e3 && tt(e3, r2);
    i2 && t2.push([e3.passive.vs.ids, i2]);
  }
  return t2.push(...Ft(e2.tuLuyen?.cp)), t2;
}
var wa = (e2) => Object.entries(e2.skills).reduce((e3, [t2, n2]) => {
  let r2 = T[t2];
  return e3 + (r2 && (r2.type !== `passive` || r2.basic) ? le(r2, n2) : 0);
}, 0);
function Ta(e2) {
  let t2 = Ge(e2.sect);
  return !t2 || (e2.skills[t2.id] ?? 0) > 0 ? false : (e2.skills[t2.id] = 1, true);
}
function Ea(e2) {
  let t2 = Ge(e2.sect);
  return !t2 || e2.hotbar[0] || e2.hotbar.some((e3) => e3?.t === `skill` && e3.id === t2.id) ? false : (e2.hotbar[0] = { t: `skill`, id: t2.id }, true);
}
function Da(e2) {
  for (let t2 of s) e2.attrFree += e2.attrs[t2], e2.attrs[t2] = 0;
}
function Oa(e2) {
  let t2 = wa(e2);
  return e2.skillFree += t2, e2.skills = {}, Ta(e2), li(e2), e2.hotbar = e2.hotbar.map((e3) => e3?.t === `skill` && T[e3.id] ? null : e3), t2;
}
var ka = `chuyenMonLenh`, Aa = `amDuongDan`, ja = (e2) => [e2.equipment.weapon, ...e2.inventory, ...e2.overflow ?? [], ...e2.bank?.items ?? []].filter((e3) => !!e3);
function Ma(e2, t2) {
  let n2 = E[e2.id]?.sect, r2 = n2 && e2.id.replace(`_${n2}`, `_${t2}`);
  return !r2 || r2 === e2.id || E[r2]?.sect !== t2 ? false : (e2.id = r2, true);
}
function Na(e2, t2, n2) {
  let r2 = e2.sect;
  for (let i3 of ja(e2)) E[i3.id]?.sect === r2 && (!n2 || n2.has(i3.uid)) && Ma(i3, t2);
  Da(e2);
  let i2 = Oa(e2);
  return e2.sect = t2, e2.skills = {}, Ta(e2), Ea(e2), delete e2.bienThuc, fi(e2.tamPhap), i2;
}
function Pa(e2) {
  let t2 = [];
  for (let n2 of e2) {
    let e3 = ve[n2.id];
    if (!e3?.mods) continue;
    let r2 = e3.perStack ? n2.stacks : 1;
    t2.push(Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, t3 * r2])));
  }
  return v(t2);
}
var Fa = (e2) => [Ln(e2), Wn(e2), zn(e2), pa(e2), Rt(e2.guildArts), Nn(e2.root), _i(e2.tuLuyen), yn(e2.ml), Kt(e2.dv), Bn(e2.tt), la(e2.sect, e2.tuLuyen?.mt, e2.tuLuyen?.mq), ye(e2.gv), Li(e2.lk?.n), Bi(e2.lk?.tl)], Ia = (e2) => v([On(e2.equipment), ...Fa(e2)]);
function La(e2) {
  let t2 = v(Fa(e2));
  return (n2) => h(K({ ...e2, equipment: n2 }, {}, 1, v([On(n2), t2])));
}
function K(e2, t2 = {}, n2 = 1, r2 = Ia(e2)) {
  return kr(p(De(e2), e2.realm, e2.sect, va(e2), v([r2, xa(e2, n2), ti(W(e2.tamPhap), e2.sect, n2), t2])), e2.dq, n2);
}
var Ra = (e2) => h(K(e2));
function za(e2, t2) {
  let n2 = Ve[t2]?.bonuses ?? [], r2 = ln(e2.equipment)[t2] ?? 0, i2 = Ia(e2), a2 = v(n2.filter((e3) => r2 >= e3.n).map((e3) => Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, -t3])))), o2 = h(K(e2, a2, 1, i2));
  return n2.map((t3) => {
    a2 = v([a2, t3.mods]);
    let n3 = h(K(e2, a2, 1, i2)), r3 = n3 - o2;
    return o2 = n3, r3;
  });
}
var Ba = (e2) => 1 + (_a(e2).meditateBonus ?? 0) + (e2.gv ? se(Ze(e2.gv.lv)) : 0), Va = (e2) => _a(e2).potionBonus ?? 0;
function Ha(e2, t2) {
  return e2.find((e3) => E[e3.id]?.breakthrough?.realm === t2);
}
function Ua(e2) {
  let t2 = e2.realm + 1;
  if (t2 >= o.length) return { can: false, chance: 0, chanceWithPill: 0 };
  let n2 = Ha(e2.inventory, t2);
  return { can: pe(e2), chance: Ae(t2, 0, e2.btFail), chanceWithPill: Ae(t2, n2 ? E[n2.id]?.breakthrough?.bonus ?? 0 : 0, e2.btFail) };
}
var Wa = (e2) => Ke(De(e2)), Ga = { periodMs: 216e5, durationMs: 12e5, announceMs: 3e5, offsetMs: 0, local: true }, Ka = (e2, t2 = Ga) => et(e2, t2), qa = 9e4, Ja = { base: 4, per: 3, cap: 40 }, Ya = 3e5, Xa = (e2, t2) => Math.round(e2 * (2 + 2.5 * Math.max(1, t2))), Za = { mob: 1, leader: 10 }, Qa = 0.02;
function $a(e2) {
  return !e2.safe && !e2.hidden && !e2.vault && !e2.war && !e2.outland && q(e2).length > 0;
}
var eo = (e2) => $a(e2) && Math.max(...q(e2).map((e3) => e3.level)) >= 9, q = (e2) => [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => b[e3]).filter((e3) => !!e3 && !e3.boss && !e3.elite && !e3.rare && !e3.worldBoss);
function to(e2) {
  return [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => b[e3]).find((e3) => e3?.elite && !e3.boss) ?? q(e2).sort((e3, t2) => t2.level - e3.level)[0];
}
var no = [{ pts: 20, items: [{ id: `cuongHoaThach`, qty: 10 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 5, an: 1 }, { pts: 60, items: [{ id: `cuongHoaThach`, qty: 15 }, { id: `taiTaoTinh`, qty: 15 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 10, an: 2 }, { pts: 120, items: [{ id: `cuongHoaThach`, qty: 20 }, { id: `taiTaoTinh`, qty: 20 }, { id: `hoPhuThach`, qty: 1 }, { id: `thuLinhChau`, qty: 2 }, { id: `boiLinhDan`, qty: 1 }], hon: 20, an: 3 }];
function ro(e2, t2) {
  let n2 = -1;
  if (no.forEach((t3, r3) => {
    e2 >= t3.pts && (n2 = r3);
  }), n2 < 0) return null;
  let r2 = no[n2];
  return { tier: n2, items: [...Wc(`tide`, r2.items).map((e3) => ({ ...e3 })), { id: An.tide.token, qty: wn[n2] }, ...Cn[n2] ? [{ id: An.tieuPham.token, qty: Cn[n2] }] : []] };
}
var io = [`flee`, `tran`, `vuong`], ao = (e2) => io[Math.floor(e2 / Ga.periodMs) % io.length], oo = { at: 48e4, escape: 12e4, speed: 0.85, pts: 15 }, so = { everyMs: 6e4, lastMs: 4e4, r: 3, holdMs: 1e4, minMs: 3e3, pts: 5 }, co = { elitePts: 3, perPlayers: 5 }, lo = [5, 3, 2], J = [{ id: `pham`, pct: 50, k: 1, kill: 12, elite: 1, up: 0 }, { id: `luong`, pct: 30, k: 1.3, kill: 16, elite: 1, up: 2 }, { id: `uu`, pct: 13, k: 1.7, kill: 22, elite: 2, up: 3 }, { id: `tuyet`, pct: 5, k: 2.5, kill: 32, elite: 0, up: 5 }, { id: `tien`, pct: 2, k: 4, kill: 45, elite: 0, up: 9 }], uo = 6e5;
function fo(e2, t2) {
  let n2 = J[e2], r2 = C.thuongHoi.step * n2.k / 15 - 4;
  return Math.max(n2.kill, Math.ceil(Math.max(0, r2) * ot(t2) / 5) * 5);
}
var po = [{ kind: `kill`, w: 4 }, { kind: `elite`, w: 2 }, { kind: `reach`, w: 2 }, { kind: `talk`, w: 2 }], mo = (e2) => J[e2 + 1]?.up, ho = (e2, t2) => Math.max(uo, Math.ceil(2 * (2 + fo(e2, t2) / ot(t2))) * 6e4), go = (e2, t2, n2) => S(e2 + ho(t2, n2)) !== S(e2), _o = (e2) => {
  let t2 = e2() * 100, n2 = 0;
  for (; n2 < J.length - 1 && t2 >= J[n2].pct; ) t2 -= J[n2].pct, n2++;
  return n2;
};
function vo(e2, t2) {
  let n2 = w.filter((t3) => $a(t3) && (gn[t3.id] ?? 0) <= e2), r2 = n2.filter((e3) => t2.includes(e3.id)), i2 = r2.length ? r2 : n2, a2 = ((t3) => t3.filter((t4) => q(t4).some((t5) => t5.level >= e2 - 10 && t5.level <= e2 + 3)))(i2);
  if (a2.length) return a2;
  let o2 = (e3) => {
    let t3 = q(e3).map((e4) => e4.level);
    return t3.reduce((e4, t4) => e4 + t4, 0) / Math.max(1, t3.length);
  };
  return [...i2].sort((t3, n3) => Math.abs(o2(t3) - e2) - Math.abs(o2(n3) - e2)).slice(0, 1);
}
var Y = (e2, t2) => e2[Math.floor(t2() * e2.length)], yo = (e2, t2) => e2.kind === `reach` ? t2.includes(e2.map) : e2.kind !== `kill` || w.some((n2) => t2.includes(n2.id) && n2.spawns.some((t3) => t3.monster === e2.monster));
function bo(e2, t2, n2, r2 = 0, i2 = false) {
  let a2 = J[r2], o2 = po.filter((e3) => i2 ? e3.kind === `kill` : (r2 < 2 || e3.kind === `kill` || e3.kind === `elite`) && (e3.kind !== `elite` || a2.elite > 0)), s2 = o2.reduce((e3, t3) => e3 + t3.w, 0), c2 = n2() * s2, l2 = `kill`;
  for (let e3 of o2) {
    if (c2 < e3.w) {
      l2 = e3.kind;
      break;
    }
    c2 -= e3.w;
  }
  let u2 = vo(e2, t2), d2 = Y(u2, n2);
  if (l2 === `elite`) {
    let t3 = [...new Set(u2.flatMap((e3) => e3.spawns.map((e4) => e4.monster)))].filter((t4) => b[t4]?.elite && !b[t4].boss && b[t4].level <= e2 + 5);
    if (t3.length) return { kind: `kill`, monster: Y(t3, n2), count: a2.elite };
  }
  if (l2 === `reach`) {
    let e3 = d2.spawns.filter((e4) => q(d2).some((t3) => t3.id === e4.monster));
    if (e3.length) {
      let t3 = Y(e3, n2);
      return { kind: `reach`, map: d2.id, x: t3.x + t3.w / 2, y: t3.y + t3.h / 2, r: 3, label: `bãi ${b[t3.monster].name}`, camp: t3.monster };
    }
  }
  if (l2 === `talk`) {
    let e3 = w.filter((e4) => e4.safe && !e4.hidden && t2.includes(e4.id)).flatMap((e4) => e4.npcs.map((e5) => e5.id)).filter((e4) => cn[e4] && !cn[e4].downAfter && !cn[e4].sect);
    if (e3.length) return { kind: `talk`, npc: Y(e3, n2) };
  }
  let f2 = q(d2).filter((t3) => t3.level >= e2 - 10 && t3.level <= e2 + 3);
  return { kind: `kill`, monster: Y(f2.length ? f2 : q(d2), n2).id, count: fo(r2, e2) };
}
var xo = (e2, t2) => e2.kind === `kill` && (!b[e2.monster]?.elite || J[t2].elite > 0);
function So(e2, t2, n2, r2, i2) {
  return xo(e2, t2) && e2.kind === `kill` ? { ...e2, count: b[e2.monster]?.elite ? J[t2].elite : fo(t2, n2) } : t2 >= 2 ? bo(n2, r2, i2, t2, true) : e2;
}
var Co = (e2, t2) => e2.thuongHoi?.day === t2 ? e2.thuongHoi : void 0, wo = [`trucCoDan`, `ketDanQua`, `hoaAnhDan`, `hoaThanDan`, `luyenHuDan`, `hopTheDan`, `daiThuaDan`, `doKiepDan`, `chanTienDan`, `kimTienDan`], To = [400, 2160, 5e3, 10270, 12700, 15700, 19400, 23900, 29600, 36500];
function Eo() {
  return wo.map((e2, t2) => {
    let n2 = t2 + 1;
    return { id: e2, mats: [n2 <= 3 ? { item: `linhThao`, qty: 4 + 2 * n2 } : { item: `thanhTamThao`, qty: 2 + Math.ceil(n2 / 2) }, { item: `yeuDan`, qty: n2 + 1 }], fee: To[t2], perLevel: 0, minLevel: n2 * 9 - 1, bt: true };
  });
}
var Do = [{ id: `tuLinhDan`, mats: [{ item: `linhThao`, qty: 6 }, { item: `langNha`, qty: 2 }], fee: 100, perLevel: 40, minLevel: 0 }, { id: `chieuTaiDan`, mats: [{ item: `thuBi`, qty: 6 }, { item: `langNha`, qty: 3 }], fee: 120, perLevel: 40, minLevel: 0 }, { id: `hoThanDan`, mats: [{ item: `nhamTinh`, qty: 3 }, { item: `thuTam`, qty: 3 }], fee: 150, perLevel: 40, minLevel: 3 }, { id: `lietHoaDan`, mats: [{ item: `docNang`, qty: 3 }, { item: `nhamTinh`, qty: 2 }], fee: 150, perLevel: 40, minLevel: 3 }, ...Eo()], Oo = Object.fromEntries(Do.map((e2) => [e2.id, e2])), ko = (e2, t2) => Math.round((e2.fee + e2.perLevel * t2) * lt(t2)), Ao = 0.15, jo = [`tuLinh`, `chieuTai`, `hoThan`, `lietHoa`, `hyKhi`, `theTuLuyen`, `theUyThac`, `thePhucDuyen`, `theSanBoss`, `theBachYeu`, `tuTam`, `nuNhiHong`], Mo = 18e5, No = 0.25, Po = 0.3, Fo = 0.15, Io = 1e4, Lo = 4e3, Ro = 45e3, zo = 9e4, Bo = 18e4, Vo = 0.5, Ho = 0.5, Uo = 0.45, Wo = (e2) => 1 + Uo * Math.max(0, e2 - 1), X = { normal: { hp: 1, atk: 1, loot: 1, minLevel: 0 }, hard: { hp: 1.8, atk: 1.5, loot: 1.3, minLevel: 20 }, hell: { hp: 3, atk: 2.2, loot: 1.7, minLevel: 27 } }, Go = (e2) => typeof e2 == `string` && Object.hasOwn(X, e2), Ko = { hp: X.hard.hp, atk: X.hard.atk, loot: X.hard.loot }, qo = (e2, t2 = `normal`) => {
  let n2 = X[t2], r2 = e2.of ? Ko : { hp: 1, atk: 1, loot: 1 };
  return { hp: n2.hp * r2.hp, atk: n2.atk * r2.atk, loot: n2.loot * r2.loot };
}, Jo = (e2, t2 = `normal`) => Math.max(e2.minLevel, X[t2].minLevel), Yo = (e2, t2) => e2.scale ? Math.min(e2.scale[1], Math.max(e2.scale[0], t2)) : e2.tower ? Math.max(e2.minLevel, t2) : 0, Xo = `tinhTru`, Zo = 2.5, Qo = 3.5, $o = 4e-3;
function es(e2, t2) {
  let n2 = e2.reduce((e3, t3) => e3 + t3[0], 0) / e2.length, r2 = e2.reduce((e3, t3) => e3 + t3[1], 0) / e2.length, [i2, a2] = e2[t2], o2 = i2 - n2, s2 = a2 - r2;
  return Math.abs(o2) >= Math.abs(s2) ? o2 < 0 ? `w` : `e` : s2 < 0 ? `n` : `s`;
}
var ts = 3.5, ns = 4e3, rs = 7e3, is = 2500, as = 0.5, os = 9e3, ss = 0.25, cs = `tinhToa`, ls = 1.2, us = 4e-3, ds = (e2) => e2.reduce((t2, n2, r2) => r2 ? t2 + Math.hypot(n2[0] - e2[r2 - 1][0], n2[1] - e2[r2 - 1][1]) : 0, 0);
function fs(e2, t2) {
  for (let n2 = 1; n2 < e2.length; n2++) {
    let r2 = e2[n2 - 1], i2 = e2[n2], a2 = Math.hypot(i2[0] - r2[0], i2[1] - r2[1]);
    if (t2 <= a2 || n2 === e2.length - 1) {
      let e3 = a2 ? Math.max(0, Math.min(1, t2 / a2)) : 0;
      return [r2[0] + (i2[0] - r2[0]) * e3, r2[1] + (i2[1] - r2[1]) * e3];
    }
    t2 -= a2;
  }
  return [e2[0][0], e2[0][1]];
}
var ps = (e2) => e2.kills ?? C.vault, ms = (e2) => e2.guild ? `gboss` : e2.own ?? `vault`, hs = { map: `lacPhong`, x: 26.5, y: 27.5 }, gs = (e2, t2, n2 = Date.now()) => e2.vaults?.day === S(n2) ? e2.vaults.runs[t2.id] ?? 0 : 0, _s = (e2, t2, n2 = Date.now(), r2 = 0) => Math.max(0, t2.dailyRuns + r2 - gs(e2, t2, n2)), vs = (e2, t2, n2 = 0, r2 = `normal`) => {
  let i2 = ys(e2, t2, r2), a2 = e2.reward;
  return [...Uc(a2).map((e3) => ({ id: e3.id, qty: i2 === 1 ? e3.qty : Math.ceil(e3.qty * i2) })), ...a2.length ? [{ id: `onKiemThach`, qty: 1 }] : []];
}, ys = (e2, t2, n2 = `normal`) => (t2 >= e2.timeMs * 0.5 ? 1.5 : 1) * qo(e2, n2).loot, bs = (e2, t2, n2 = 0) => n2 ? Math.min(t2, n2) : t2, xs = (e2, t2, n2 = 0) => he(bs(e2, t2, n2), ps(e2)), Ss = 1.068, Cs = 5e5, ws = 1e8, Ts = (e2, t2) => Cs * Ss ** (t2 - 98) * (ws / Cs) ** ((e2 - 1) / 9), Es = (e2, t2 = 98) => Math.round(Ts(Math.min(10, Math.max(1, e2)), t2)), Ds = 2.4, Os = (e2) => 2 ** ((Math.min(e2, 98) - 98) / 12), ks = 1.5, As = (e2) => e2.nv ? ((60 + 12 * e2.level) * js(e2.boss, e2.nv) - 60) / 12 : e2.level, js = (e2, t2) => Ts(e2 ? Math.min(t2, 4) : t2, 98) / 1e6, Ms = /* @__PURE__ */ new Map();
function Ns(e2, t2) {
  let n2 = `${e2.id}#${t2}`, r2 = Ms.get(n2);
  if (r2) return r2;
  let i2 = js(e2.boss, t2), a2 = e2.boss ? 10 : Ds, o2 = e2.boss ? 2 : e2.elite ? ks : 45 * Os(e2.level), s2 = { ...e2, nv: t2, hp: Math.round(e2.hp * a2 * i2), atk: Math.round(e2.atk * o2 * i2), tuVi: Math.round(e2.tuVi * 6), linhThach: [Math.round(e2.linhThach[0] * 6), Math.round(e2.linhThach[1] * 6)] };
  return Ms.set(n2, s2), s2;
}
var Ps = 0.6, Fs = { tier: 4, p: 1 / 4300 }, Is = (e2) => 1 + 9 * Math.log(e2 / 1e6) / Math.log(100), Ls = Fs.p * Ps ** -(10 - Is(Es(Fs.tier))), Rs = Ls * 10, zs = [[_n, 0.02], [Sn, 0.04], [tn, 0.015], [Fn, 0.01]];
function Bs(e2) {
  if (!e2.nv) return [];
  let t2 = (e2.boss ? pn : Ps) ** (10 - Is(Es(e2.nv, e2.level)));
  return e2.boss ? zs.map(([e3, n2]) => [e3, n2 * t2]) : [[_n, (e2.elite ? Rs : Ls) * t2]];
}
var Vs = (e2, t2, n2 = 98) => t2 >= 10 && n2 >= 98 || e2 <= Math.round(Ts(t2 + 1, n2));
function Hs(e2, t2, n2) {
  let r2 = 0, i2 = 1 / 0;
  for (let a2 of e2.spawns) {
    if (!a2.nv) continue;
    let e3 = Math.max(a2.x - t2, 0, t2 - a2.x - a2.w), o2 = Math.max(a2.y - n2, 0, n2 - a2.y - a2.h), s2 = e3 * e3 + o2 * o2;
    s2 < i2 && (i2 = s2, r2 = a2.nv);
  }
  return r2;
}
var Us = { arena: { step: 20, max: 100, khoa: 1 }, vault: { step: 60, max: 300, khoa: 0 }, jade: { step: 10, max: 20, khoa: 1, cap: 2 } }, Ws = (e2) => e2 === `arena` ? Us.arena : e2 === `jade` ? Us.jade : e2.startsWith(`vault:`) ? Us.vault : void 0, Gs = (e2, t2, n2) => e2.uses?.day === S(n2) ? e2.uses.n[t2] ?? 0 : 0, Ks = (e2, t2) => {
  let n2 = Ws(e2);
  return Math.min(n2.max, n2.step * (Math.max(0, t2) + 1));
}, qs = (e2, t2) => t2 < (Ws(e2)?.khoa ?? 0), Js = 1e3, Ys = [{ mult: 0.85, dpts: -60 }, { mult: 1, dpts: 0 }, { mult: 1.15, dpts: 60 }], Xs = Date.UTC(2026, 0, 5);
function Zs(e2) {
  let t2 = Math.floor((Date.parse(e2.slice(1)) - Xs) / 6048e5), n2 = (t2 % 4 + 4) % 4;
  return { id: `S${Math.floor(t2 / 4)}`, week: n2 + 1 };
}
function Qs(e2, t2) {
  let n2 = e2?.ss && e2.ss === Zs(t2).id ? Math.max(0, (e2.sb ?? 0) - 1) : 0;
  return { pts: Math.max(Js, Z[n2].min), keep: n2 };
}
function $s(e2, t2) {
  let n2 = e2.arena, r2 = Dn(t2), i2 = S(t2), a2 = Zs(r2), o2 = n2?.wk === r2 ? n2.pts : Qs(n2, r2).pts, s2 = n2?.day === i2 ? n2.used : 0;
  return { pts: o2, used: s2, left: Math.max(0, 5 + Gs(e2, `arena`, t2) - s2), win: n2?.wk === r2 ? n2.win : 0, lose: n2?.wk === r2 ? n2.lose : 0, tier: n2?.wk === r2 ? n2.tier ?? 0 : Qs(n2, r2).keep, season: { week: a2.week, best: n2?.ss === a2.id ? n2.sb ?? 0 : 0 } };
}
function ec(e2, t2) {
  let n2 = Dn(t2), r2 = S(t2), i2 = Zs(n2).id, a2 = e2.arena ??= { wk: n2, pts: Js, day: r2, used: 0, win: 0, lose: 0, ss: i2 };
  if (a2.wk !== n2) {
    a2.last = { wk: a2.wk, pts: a2.pts, ...a2.lost ? { lost: a2.lost } : {}, ...a2.won ? { won: a2.won } : {} };
    let e3 = Qs(a2, n2);
    a2.ss !== i2 && (a2.ss && (a2.sb ?? 0) > 0 && (a2.sp = { s: a2.ss, t: a2.sb }), a2.ss = i2, a2.sb = 0), Object.assign(a2, { wk: n2, pts: e3.pts, win: 0, lose: 0, tier: e3.keep }), delete a2.lost, delete a2.won;
  }
  return a2.ss ??= i2, a2.day !== r2 && Object.assign(a2, { day: r2, used: 0 }), a2;
}
function tc(e2, t2, n2, r2) {
  let i2 = Dn(n2), a2 = S(n2), o2 = e2.arena && e2.arena.wk > i2 ? e2.arena : ec(e2, n2), s2 = o2.wk === i2 ? o2 : o2.last?.wk === i2 ? o2.last : void 0, c2 = t2 === 0 ? `buy` : t2 > 0 ? void 0 : s2 !== o2 || o2.win + o2.lose === 0 ? `idle` : (o2.def ?? []).filter((e3) => e3.n > 0 && S(e3.at) === a2).length >= 2 ? `cap` : void 0;
  return c2 && (t2 = 0), s2 && (s2.pts -= t2, t2 > 0 ? s2.lost = (s2.lost ?? 0) + t2 : t2 < 0 && (s2.won = (s2.won ?? 0) - t2)), r2 && (o2.def = [{ ...r2, at: n2, n: s2 && t2 ? -t2 : 0, ...c2 ? { why: c2 } : {} }, ...o2.def ?? []].filter((e3, t3) => t3 < 20 || e3.n > 0 && S(e3.at) === a2)), o2;
}
function nc(e2, t2) {
  if (!t2 || !t2.lost && !t2.won && !t2.last?.lost && !t2.last?.won && !t2.def) return e2;
  if (!e2) return structuredClone(t2);
  let n2 = (e3, t3) => {
    if (t3?.wk !== e3.wk) return e3;
    let n3 = Math.max(0, (t3.lost ?? 0) - (e3.lost ?? 0)), r3 = Math.max(0, (t3.won ?? 0) - (e3.won ?? 0));
    return n3 || r3 ? { ...e3, pts: e3.pts - n3 + r3, ...n3 ? { lost: t3.lost } : {}, ...r3 ? { won: t3.won } : {} } : e3;
  }, r2 = { wk: e2.wk, pts: e2.pts, ...e2.lost ? { lost: e2.lost } : {}, ...e2.won ? { won: e2.won } : {} }, i2 = e2.wk < t2.wk ? { ...t2, ...t2.last?.wk === e2.wk ? { last: r2 } : {} } : e2;
  return { ...n2(i2, t2), ...i2.last ? { last: n2(i2.last, t2.wk === i2.last.wk ? t2 : t2.last) } : {}, ...t2.def ? { def: t2.def } : {} };
}
function rc(e2, t2) {
  let n2 = e2.arena;
  return n2?.wk === t2 ? n2.pts : n2?.last?.wk === t2 ? n2.last.pts : 0;
}
function ic(e2, t2, n2) {
  let r2 = 1 / (1 + 10 ** ((n2 - t2) / 400)), i2 = Math.round(32 * (+!!e2 - r2));
  return e2 ? Math.max(1, i2) : Math.min(-1, i2);
}
var ac = (e2) => {
  let t2 = K(e2);
  return { name: e2.name, sect: e2.sect, gender: e2.appearance.gender, ...Un(e2), level: De(e2), power: Ra(e2), stats: t2, root: e2.root, ...e2.dq ? { dq: e2.dq } : {} };
};
function oc(e2, t2, n2) {
  let r2 = e2.stats, i2 = (e3) => Math.round(e3 * t2), a2 = { ...r2, maxHp: i2(r2.maxHp), patk: i2(r2.patk), matk: i2(r2.matk), def: i2(r2.def), res: i2(r2.res) };
  return { name: ``, sect: e2.sect, gender: n2 % 2 ? `nu` : `nam`, level: e2.level, power: Math.round(e2.power * t2), stats: a2, root: e2.root, bot: true };
}
var sc = (e2) => Math.round(1100 / e2.stats.aspd);
function cc(e2, t2, n2) {
  let r2 = c(n2), a2 = [e2, t2], o2 = [e2.stats.maxHp, t2.stats.maxHp], s2 = [...o2], l2 = [Math.round(r2() * sc(e2)), Math.round(r2() * sc(t2))], u2 = [];
  for (let e3 = 0; e3 < 60 && s2[0] > 0 && s2[1] > 0; e3++) {
    let e4 = l2[0] <= l2[1] ? 0 : 1, t3 = 1 - e4, n3 = a2[e4], c2 = a2[t3], f2 = _[n3.sect].dmgType === `mag`, p2 = r2() < 0.3, h2 = fr({ level: n3.level, atk: f2 ? n3.stats.matk : n3.stats.patk, crit: n3.stats.crit, critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, root: n3.root, hit: n3.stats.hit, pen: n3.stats.pen, elemAtk: n3.stats.elemAtk }, { def: f2 ? c2.stats.res : c2.stats.def, dodge: c2.stats.dodge, dmgTakenPct: c2.stats.dmgTakenPct, element: _[c2.sect].element, critRes: c2.stats.critRes, critDmgRes: c2.stats.critDmgRes, elemRes: c2.stats.elemRes }, p2 ? 2.2 : 1, _[n3.sect].element, r2), g2 = h2.dodged ? 0 : Math.max(1, Math.round(h2.dmg * Ar({ dq: n3.dq, hp: 1, crit: d(n3.stats.crit, c2.stats.critRes), critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, level: n3.level }, { dq: c2.dq, hp: 1, def: f2 ? c2.stats.res : c2.stats.def, dmgTakenPct: c2.stats.dmgTakenPct }) * ae(n3.stats, c2.stats) * m(n3.sect, n3.level) / m(c2.sect, c2.level) * i(c2.sect, _[n3.sect].element)));
    s2[t3] = Math.max(0, s2[t3] - g2), g2 && n3.stats.lifesteal > 0 && (s2[e4] = Math.min(o2[e4], s2[e4] + Math.round(g2 * n3.stats.lifesteal))), g2 && c2.stats.reflect > 0 && (s2[e4] = Math.max(1, s2[e4] - Math.round(g2 * c2.stats.reflect))), u2.push({ t: l2[e4], by: e4, dmg: g2, crit: h2.crit, dodged: h2.dodged, skill: p2, hp: [s2[0], s2[1]] }), l2[e4] = l2[e4] + Math.round(sc(n3) * (p2 ? 1.4 : 1));
  }
  return { win: s2[1] <= 0 || s2[0] > 0 && s2[0] / o2[0] >= s2[1] / o2[1], log: u2, hp: s2, max: o2 };
}
function lc(e2, t2) {
  let n2 = { id: An.arena.token, qty: e2 ? xn.win : xn.lose };
  return e2 ? [n2, { id: An.tuyetKy.token, qty: 1 }] : [n2];
}
var uc = [{ top: 1, items: [{ id: `lenhKiemTon`, qty: 1 }, { id: `onKiemThach`, qty: 30 }] }, { top: 10, items: [{ id: `lenhKiemHao`, qty: 1 }, { id: `onKiemThach`, qty: 18 }] }, { top: 50, items: [{ id: `lenhKiemKhach`, qty: 1 }, { id: `onKiemThach`, qty: 9 }] }], dc = (e2) => uc.find((t2) => e2 <= t2.top), fc = `luanKiemDai`, pc = [21.5, 11.5], mc = 3e3, hc = 3e4, gc = 9e4, _c = 5e3, vc = 2e4, Z = [{ id: `dong`, min: 0 }, { id: `bac`, min: 1050 }, { id: `vang`, min: 1150 }, { id: `ngoc`, min: 1300 }, { id: `thien`, min: 1500 }];
function yc(e2) {
  let t2 = 0;
  return Z.forEach((n2, r2) => {
    e2 >= n2.min && (t2 = r2);
  }), { i: t2, id: Z[t2].id, min: Z[t2].min, next: Z[t2 + 1]?.min };
}
var bc = 0.15, xc = (e2) => 1 + bc * yc(e2).i, Sc = [0, 3, 5, 8, 12];
function Cc(e2) {
  let t2 = yc(e2.pts).i, n2 = e2.tier ?? 0, r2 = [];
  for (let e3 = n2 + 1; e3 <= t2; e3++) r2.push(e3);
  return t2 > n2 && (e2.tier = t2), e2.sb = Math.max(e2.sb ?? 0, t2), r2;
}
var wc = [{ qty: 0 }, { qty: 10 }, { qty: 20 }, { qty: 35 }, { qty: 60, title: `thienBangKiem` }], Tc = (e2) => e2 === 1 ? 60 : e2 <= 3 ? 40 : e2 <= 10 ? 20 : 0, Ec = 1.1, Dc = 0.5, Oc = 11e3;
function kc(e2) {
  let t2 = x(e2), n2 = ke[t2 - 1], r2 = Math.min(y, (ke[t2] ?? y + 1) - 1), i2 = 0;
  for (let e3 = n2; e3 <= r2; e3++) i2 += Ne(e3) / Oc;
  return { t: t2, lo: n2, hi: r2, days: Math.max(1, i2) };
}
function Ac(e2) {
  let t2 = C, n2 = t2.vault * (e2 >= X.hard.minLevel ? X.hard.loot : 1);
  return { vault: (e2 >= 15 ? n2 * 3 : 0) + (e2 >= 53 ? n2 * 3 * Ko.loot : 0), tinhKhu: e2 >= O.minLevel && jn.includes(O) ? ps(O) * O.dailyRuns * X.hard.loot : 0, tinhKieu: e2 >= D.minLevel && jn.includes(D) ? ps(D) * D.dailyRuns * X.hard.loot : 0, gboss: e2 >= 9 ? t2.vault : 0, tide: t2.tide[2] * 3, arena: e2 >= 9 ? t2.arena.win * 3 + t2.arena.lose * 2 : 0, war: e2 >= 9 ? t2.war.win * 1 : 0, contest: e2 >= 20 ? t2.contest * 2 : 0, siege: e2 >= 20 ? t2.siege.win * Nt : 0, thiDau: e2 >= qn ? Kn.top8 * Jn : 0, daily: 360, boss: 900, fieldLeader: e2 >= xt.minLevel ? Dt + xt.kills * xt.chestsPerDay : 0, tongVan: e2 >= Yt.minLevel ? Jt : 0, worldBoss: e2 >= zt ? Lt : 0, thuongHoi: e2 >= 15 ? t2.thuongHoi.chest : 0 };
}
var jc = (e2) => Object.values(Ac(e2)).reduce((e3, t2) => e3 + (t2 ?? 0), 0), Mc = (e2, t2, n2, r2, i2, a2) => {
  let o2 = (e3) => Math.round(i2 + (Math.min(r2, Math.max(n2, e3)) - n2) / (r2 - n2) * (a2 - i2));
  return [o2(e2), o2(t2)];
}, Nc = () => Do.filter((e2) => !e2.bt), Pc = /* @__PURE__ */ new Map();
function Fc(e2, t2) {
  let n2 = `${e2}|${t2 ?? ``}`, r2 = Pc.get(n2);
  if (r2) return r2;
  let { t: i2, lo: a2, hi: o2, days: s2 } = kc(e2), c2 = Mn(i2, 15, true), l2 = {}, u2 = (e3, t3) => {
    t3 > 0 && (l2[e3] = (l2[e3] ?? 0) + t3 / s2);
  };
  u2(`hoPhuThach`, 6 * c2.wards), u2(`cuongHoaThach`, 6 * c2.stones), o2 >= hn.minLevel && u2(`honNguyenThach`, 6 * Pn(i2, 10).stones / 2);
  for (let e3 of vt) if (e3 !== `artifact`) for (let t3 of Tt(i2, e3, `thaiHu`)?.mats ?? []) t3.item === `taiTaoTinh` && u2(t3.item, t3.qty);
  let [d2, f2] = Mc(a2, o2 + 1, 15, y + 1, 1, 50), p2 = 0;
  for (let e3 = d2; e3 < f2; e3++) p2 += Rn(e3).kiemTinh;
  u2(In, p2);
  let [m2, h2] = Mc(a2, o2 + 1, 24, y + 1, 0, Pe), g2 = 0;
  for (let e3 = m2; e3 < h2; e3++) g2 += Fe(e3).yeuHuyet;
  u2(Qe, g2), o2 >= 27 && u2(Re, 3 * s2);
  let [ee2, te2] = Mc(a2, o2 + 1, 54, y + 1, 0, 150), ne2 = 0;
  for (let e3 = ee2; e3 < te2; e3++) ne2 += on(e3, a2).van;
  if (u2(yt, ne2), t2) {
    let e3 = 0;
    for (let t3 = kn(Be(a2).realm); t3 < kn(Be(o2).realm); t3++) e3 += En(t3).phach;
    u2(Tn(t2), e3);
  }
  return Pc.set(n2, l2), l2;
}
var Ic = `*biTich`, Lc = `*thuThu`, Rc = `*gem2`, zc = `*gem3`, Bc = [{ act: `arena`, id: `onKiemThach`, from: 15, day: 4 }, { act: `worldBoss`, id: ne, from: g.minLevel, day: 24 }, { act: `fieldLeader`, id: ze, from: mn.minLevel, day: 3 }, { act: `fieldLeader`, id: $e, from: mn.minLevel, day: 9e-3 }, { act: `fieldLeader`, id: Rc, from: 0, day: 10 }, { act: `fieldLeader`, id: zc, from: 0, day: 0.6 }, { act: `contest`, id: _t, from: Gt.minLevel, day: 18 }, { act: `contest`, id: Ic, from: Gt.minLevel, day: 0.36 }, { act: `tongVan`, id: `thuHonThach`, from: 0, day: 0.53 }, { act: `siege`, id: `thanTuongHon`, from: 36, day: 0.2 }, { act: `gboss`, id: `thaiSoLinhDich`, from: 27, day: 3 }, { act: `gboss`, id: Xt, from: 0, day: 2 }, { act: `tide`, id: `thuNoan`, from: 0, day: 0.7 }, { act: `tide`, id: Lc, from: 0, day: 0.4 }, { act: `tide`, id: `thuLinhChau`, from: 0, day: 2 }, { act: `tongVan`, id: `boiLinhDan`, from: 0, day: 3 }, { act: `tinhKhu`, id: Te, from: O.minLevel, day: xe.stone }, { act: `tinhKieu`, id: gt, from: D.minLevel, day: ft.dang }, { act: `fieldLeader`, id: de, from: 63, day: xe.van }, { act: `tide`, id: me, from: 54, day: 2 }, ...ce.map((e2) => ({ act: bt(Ce(e2.el, 3))[0], id: Ce(e2.el, 3), from: 50, day: 0.07 }))];
function Vc(e2, t2) {
  let n2 = {}, r2 = (e3, t3, r3) => {
    if (r3 > 0) {
      let i2 = n2[e3] ??= {};
      i2[t3] = (i2[t3] ?? 0) + r3;
    }
  };
  for (let [n3, i2] of Object.entries(Fc(e2, t2))) {
    let e3 = bt(n3), t3 = e3.find((e4) => e4 !== `daily`) ?? e3[0];
    t3 && r2(t3, n3, i2 * Ec);
  }
  for (let e3 of Nc()) for (let t3 of e3.mats) r2(`daily`, t3.item, t3.qty * 6 * Ec);
  for (let t3 of Bc) e2 >= t3.from && r2(t3.act, t3.id, t3.day);
  return r2(`fieldLeader`, Ce(t2 ?? vl(e2).element, 1), jc(e2) * Gn * bn.normal + cl * an), n2;
}
var Hc = /* @__PURE__ */ new Set([`hoPhuThach`, `honNguyenThach`, `cuongHoaThach`, Et, In, Qe, Re, yt]), Q = (e2) => Hc.has(e2) || e2.startsWith(`tinhPhach_`), Uc = (e2) => e2.filter((e3) => !Q(e3.id)), Wc = (e2, t2) => t2.filter((t3) => !Q(t3.id) && kt(e2, t3.id)), Gc = (e2) => Math.min(1, 8 / kc(e2).days);
function Kc(e2, t2, n2) {
  let r2 = Gc(t2);
  return e2.map((e3) => Q(e3.id) && r2 < 1 ? { ...e3, qty: Math.floor(e3.qty * r2) + +(n2() < e3.qty * r2 % 1) } : e3).filter((e3) => e3.qty > 0);
}
var qc = new Set(Bc.map((e2) => `${e2.act}|${e2.id}`)), Jc = (e2, t2) => Q(e2) || !!t2 && qc.has(`${t2}|${e2}`) || qt.includes(e2) || /^(gem_|biTich_|thuThu_)/.test(e2), Yc = (e2) => e2.capKey === `fieldLeader` ? `fieldLeader` : e2.worldBoss ? `worldBoss` : e2.boss ? `boss` : e2.elite || e2.rare ? `field` : null, Xc = (e2, t2) => !Ut.has(t2) && kt(e2, t2) && !(bt(t2).length > 0 && Jc(t2, e2)), Zc = (e2) => e2 === null || e2 === `boss` || e2 === `worldBoss` || e2 === `field`, Qc = (e2, t2, n2, r2, i2) => $c(e2, t2, n2, r2, i2).want;
function $c(e2, t2, n2, r2, i2) {
  let a2 = /* @__PURE__ */ new Map(), o2 = Ac(t2)[e2] ?? 0;
  if (n2 <= 0) return { want: a2, m: 1, own: /* @__PURE__ */ new Set() };
  if (o2 > 0) for (let [i3, s3] of Object.entries(Vc(t2, r2)[e2] ?? {})) a2.set(i3, (a2.get(i3) ?? 0) + n2 / o2 * s3);
  let s2 = nl[e2], c2 = s2 ? tl * el * s2.min * (n2 / s2.kills()) : 0, l2 = rl(a2, r2), u2 = l2 > 0 && l2 < c2 ? c2 / l2 : 1, d2 = new Set(a2.keys());
  if (u2 > 1) for (let [e3, t3] of a2) a2.set(e3, t3 * u2);
  for (let e3 of Hn(i2, `exchange`)) a2.set(e3.exchange.token, (a2.get(e3.exchange.token) ?? 0) + n2 * e3.exchange.chance);
  return { want: a2, m: u2, own: d2 };
}
var el = 0.8, tl = 1.2, nl = { vault: { min: 7, kills: () => C.vault }, gboss: { min: 8, kills: () => C.vault }, tide: { min: 20, kills: () => C.tide[2] }, arena: { min: 1.5, kills: () => C.arena.win }, war: { min: 20, kills: () => C.war.win }, contest: { min: Math.max(...Ot.map(Wt)), kills: () => At(1) }, siege: { min: 30, kills: () => C.siege.win }, tongVan: { min: 17, kills: () => Jt }, fieldLeader: { min: 5, kills: () => xt.kills }, worldBoss: { min: 10, kills: () => Ht.ranks[0][1] }, thuongHoi: { min: 30, kills: () => C.thuongHoi.chest } }, rl = (e2, t2) => [...e2].reduce((e3, [n2, r2]) => e3 + Vn({ items: [{ id: $(n2, () => 0, t2), qty: 1 }] }) * r2, 0);
function $(e2, t2, n2) {
  let r2 = (e3) => e3[Math.floor(t2() * e3.length)];
  if (e2 === Ic) {
    let e3 = We.filter((e4) => !n2 || e4.el === n2);
    return mt(r2(e3.length ? e3 : We).id);
  }
  return e2 === Lc ? nt(r2(Me).id) : e2 === Rc || e2 === zc ? Ce(r2(ue).el, e2 === Rc ? 2 : 3) : e2;
}
function il(e2, t2, n2, r2, i2, a2 = Date.now()) {
  let o2 = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Map(), c2 = [], l2 = (e3) => Math.floor(e3) + +(r2() < e3 % 1), { want: u2, m: d2, own: f2 } = $c(e2, t2, n2, i2, a2), p2 = (e3, t3) => {
    if (t3 <= 0) return;
    let n3 = $(e3, r2, i2), a3 = d2 > 1 && f2.has(e3) ? t3 - Math.min(t3, l2(t3 / d2)) : 0;
    t3 > a3 && o2.set(n3, (o2.get(n3) ?? 0) + t3 - a3), a3 && s2.set(n3, (s2.get(n3) ?? 0) + a3);
  };
  for (let [t3, n3] of u2) {
    if (e2 === `daily` && qt.includes(t3)) {
      c2.push([t3, n3]);
      continue;
    }
    if (t3.startsWith(`*`)) {
      for (let e3 = l2(n3); e3 > 0; e3--) p2(t3, 1);
      continue;
    }
    p2(t3, l2(n3));
  }
  let m2 = c2.reduce((e3, [, t3]) => e3 + t3, 0);
  for (let e3 = m2 > 0 ? Math.max(1, l2(m2)) : 0; e3 > 0; e3--) {
    let e4 = r2() * m2, t3 = c2[0][0];
    for (let [n3, r3] of c2) if ((e4 -= r3) < 0) {
      t3 = n3;
      break;
    }
    p2(t3, 1);
  }
  return [...[...o2].map(([e3, t3]) => ({ id: e3, qty: t3 })), ...[...s2].map(([e3, t3]) => ({ id: e3, qty: t3, bound: true }))];
}
var al = (e2, t2, n2, r2) => [...Qc(e2, t2, n2, r2, 0)].filter(([, e3]) => e3 >= 0.1).map(([e3, t3]) => ({ id: $(e3, () => 0, r2), qty: Math.max(1, Math.round(t3)), ...t3 < 1 ? { p: t3 } : {} }));
function ol(e2, t2, n2) {
  let r2 = e2 === `daoHoa` ? void 0 : nl[e2];
  if (!r2 || !It.has(e2)) return null;
  let i2 = n2 ? St[n2].tuViMult ?? 1 : 1, a2 = n2 ? Wt(n2) : r2.min, o2 = e2 === `thuongHoi` ? C.thuongHoi.step * 10 * J.reduce((e3, t3) => e3 + t3.pct / 100 * t3.k, 0) + r2.kills() : r2.kills(), s2 = we(t2, o2) * (e2 === `war` ? Se : 1) * i2, c2 = ot(t2) * _e(t2) * a2;
  return { n: s2, x: c2 > 0 ? s2 / c2 : 0, pvp: e2 === `war` || e2 === `siege` || e2 === `contest` || e2 === `arena` };
}
function sl(e2, t2, n2 = 4) {
  let r2 = { gem_: () => $(Rc, () => 0, t2), tinhPhach_: () => Tn(t2 ?? `kim`), thuThu_: () => $(Lc, () => 0), biTich_: () => $(Ic, () => 0, t2) }, i2 = e2 === `daoHoa` ? [] : [...Bt[e2], ...Vt.filter(([t3, n3]) => n3 === e2 && r2[t3]).map(([e3]) => r2[e3]())];
  return { items: [...new Set(i2)].slice(0, n2), tuVi: It.has(e2), gear: e2 === `boss` || e2 === `worldBoss` };
}
var cl = 8e3, ll = null, ul = null, dl = () => ul ??= new Set(w.filter((e2) => !e2.vault && !e2.war && !e2.instanced && e2.hoangLang === void 0 && !e2.contest).flatMap((e2) => e2.spawns.map((e3) => e3.monster))), fl = () => ll ??= Object.values(b).filter((e2) => dl().has(e2.id) && !e2.boss && !e2.elite && !e2.rare && !e2.champ).sort((e2, t2) => e2.level - t2.level), pl = (e2) => dl().has(e2), ml = (e2) => !!e2.boss && !!e2.worldBoss && x(e2.level) >= 10, hl = (e2) => ml(e2) ? en([[Fn, rn]], x(e2.level))[0][1] : 0, gl = (e2) => e2.nv ? Bs(e2) : !e2.boss || x(e2.level) < 10 ? [] : en(e2.worldBoss ? dn.world : pl(e2.id) ? dn.field : [], x(e2.level)), _l = (e2) => fl().some((t2) => t2.id === e2 || t2.id === b[e2]?.base), vl = (e2) => {
  let t2 = fl(), n2 = t2[0];
  for (let r2 of t2) if (r2.level <= e2) n2 = r2;
  else break;
  return n2;
}, yl = (e2) => {
  let t2 = vl(e2);
  return (t2.linhThach[0] + t2.linhThach[1]) / 2;
}, bl = (e2, t2) => Math.round(e2.h * 500 * yl(t2));
export { ec as $, ii as $i, Ja as $n, Ki as $r, hs as $t, Kc as A, wr as Aa, Yi as Ai, po as An, ja as Ar, Es as At, vc as B, Qn as Ba, Br as Bi, go as Bn, Ma as Br, is as Bt, _l as C, Ir as Ca, Hi as Ci, Ao as Cn, _a as Cr, Ds as Ct, Vc as D, gr as Da, Gi as Di, Oo as Dn, Da as Dr, Hs as Dt, Yc as E, U as Ea, Bi as Ei, Do as En, Ra as Er, ws as Et, hl as F, fr as Fa, _i as Fi, fo as Fn, Ca as Fr, ns as Ft, Js as G, or as Ga, oi as Gi, Qa as Gn, oa as Gr, cs as Gt, fc as H, tr as Ha, ai as Hi, mo as Hn, ia as Hr, Ko as Ht, Ys as I, V as Ia, Yr as Ii, _o as In, Na as Ir, as as It, bc as J, Xn as Ja, Lr as Ji, no as Jn, ca as Jr, ls as Jt, Z as K, ar as Ka, ui as Ki, Za as Kn, la as Kr, Xo as Kt, _c as L, M as La, Wr as Li, yo as Ln, pa as Lr, os as Lt, gl as M, Mr as Ma, gi as Mi, uo as Mn, xa as Mr, Bs as Mt, kc as N, mr as Na, yi as Ni, So as Nn, wa as Nr, Ns as Nt, Wc as O, jr as Oa, Pi as Oi, No as On, Oa as Or, Os as Ot, Uc as P, hr as Pa, vi as Pi, xo as Pn, Sa as Pr, rs as Pt, lc as Q, Xr as Qi, co as Qn, $i as Qr, Vo as Qt, gc as R, Yn as Ra, Zr as Ri, bo as Rn, va as Rr, ss as Rt, bl as S, Fr as Sa, Qi as Si, Po as Sn, ha as Sr, Ps as St, Xc as T, Sr as Ta, Ui as Ti, Mo as Tn, Va as Tr, Ls as Tt, mc as U, j as Ua, pi as Ui, oo as Un, ra as Ur, $o as Ut, hc as V, Zn as Va, G as Vi, ho as Vn, aa as Vr, Zo as Vt, wc as W, sr as Wa, Gr as Wi, Ya as Wn, na as Wr, Qo as Wt, tc as X, nr as Xa, ri as Xi, so as Xn, Ei as Xr, Ro as Xt, uc as Y, cr as Ya, W as Yi, lo as Yn, Di as Yr, X as Yt, ic as Z, di as Zi, io as Zn, Ai as Zr, Ho as Zt, Qc as _, _r as _a, Li as _i, Yo as _n, Ba as _r, Fs as _t, Oc as a, si as aa, Ii as ai, Go as an, q as ar, rc as at, Jc as b, H as ba, Zi as bi, xs as bn, Ta as br, ks as bt, Ac as c, qr as ca, Oi as ci, es as cn, ao as cr, ac as ct, ol as d, pr as da, wi as di, bs as dn, ya as dr, Tc as dt, fi as ea, Ji as ei, zo as en, qa as er, Zs as et, il as f, Pr as fa, ea as fi, ys as fn, ua as fr, Us as ft, Fc as g, xr as ga, ji as gi, vs as gn, K as gr, Gs as gt, Q as h, Tr as ha, Ni as hi, Wo as hn, Ua as hr, Ks as ht, Dc as i, li as ia, zi as ii, Lo as in, $a as ir, $s as it, rl as j, kr as ja, hi as ji, J as jn, za as jr, Vs as jt, Gc as k, Ar as ka, Wi as ki, ko as kn, da as kr, As as kt, jc as l, mi as la, bi as li, Jo as ln, ba as lr, nc as lt, ml as m, Er as ma, Ci as mi, ms as mn, Ea as mr, qs as mt, tl as n, Ur as na, Vi as ni, Io as nn, Xa as nr, xc as nt, el as o, Rr as oa, qi as oi, fs as on, eo as or, dc as ot, al as p, yr as pa, ta as pi, qo as pn, ka as pr, Ws as pt, Sc as q, ur as qa, ti as qi, Ga as qn, sa as qr, us as qt, nl as r, Qr as ra, ki as ri, Bo as rn, to as rr, Cc as rt, cl as s, Jr as sa, xi as si, ds as sn, ro as sr, oc as st, Ec as t, ci as ta, Fi as ti, Uo as tn, Ka as tr, yc as tt, sl as u, Dr as ua, Ri as ui, ps as un, Aa as ur, cc as ut, yl as v, br as va, Ti as vi, _s as vn, Ia as vr, Cs as vt, pl as w, Nr as wa, Mi as wi, jo as wn, Ha as wr, Ss as wt, Zc as x, Cr as xa, Xi as xi, Fo as xn, La as xr, Rs as xt, vl as y, vr as ya, Si as yi, gs as yn, Pa as yr, zs as yt, pc as z, lr as za, Vr as zi, Co as zn, Wa as zr, ts as zt };
