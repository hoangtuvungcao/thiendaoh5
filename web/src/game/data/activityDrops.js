// Thiên Kiếp Lục — src/game/data/activityDrops.js
import { A as e, D as t, E as n, Kt as r, Ot as i, Vt as a, Wt as o, Z as s, _n as c, _t as l, a as u, bt as d, dt as f, fn as p, gn as m, ht as h, kt as ee, mt as g, n as _, rt as te, sn as ne, t as re, un as ie, w as ae, wt as v, xt as y, yt as oe } from "./nguyenThan.js";
import { Ad as se, Af as ce, Bd as le, Bh as ue, Df as de, Fd as fe, Fh as pe, Gt as me, Ht as he, Ia as b, If as ge, Ih as _e, Kp as ve, Ld as ye, Lh as be, Mt as x, Nd as xe, Od as Se, Of as Ce, Qd as we, Qs as S, Qu as Te, Ri as Ee, Sp as De, Ta as Oe, Th as C, Tn as ke, Tt as w, Ut as Ae, Vd as je, Vf as Me, Vu as Ne, Wh as Pe, Wu as Fe, Xp as Ie, Xt as Le, Yd as Re, Yh as ze, Zt as Be, _n as Ve, a as He, ad as Ue, an as We, c_ as Ge, cd as Ke, dm as qe, ed as Je, em as Ye, fm as Xe, fo as Ze, gn as Qe, hd as $e, hp as et, in as tt, jf as nt, kd as rt, kf as it, l_ as at, ld as ot, ll as st, lo as ct, m as T, mg as lt, r as ut, rn as dt, sn as ft, t as pt, td as mt, ti as ht, wc as gt, xd as _t, xg as E, zf as vt, zh as yt, zi as bt } from "./maps.js";
import { $i as xt, Ao as St, Co as Ct, Eo as wt, Er as Tt, F as D, Fr as Et, Io as Dt, Ki as Ot, Pi as kt, R as At, Rn as jt, Ta as Mt, To as Nt, Vn as Pt, Wi as Ft, Wo as It, Wt as Lt, Yi as Rt, Yo as zt, at as Bt, bo as Vt, ct as Ht, ea as Ut, ft as Wt, jo as Gt, na as Kt, r as qt, t as Jt, xo as Yt, yi as Xt, yo as Zt, zo as Qt } from "./tongVan.js";
import { Bn as $t, Cr as en, Fl as tn, Fo as nn, Hr as rn, Ia as an, Jc as on, Lc as sn, Ln as cn, Lo as ln, Nn as un, No as dn, Oo as fn, Ql as O, Rn as pn, Si as mn, Sn as hn, Vn as gn, Vo as _n, Xl as k, Ya as vn, Zc as yn, Zs as bn, ao as xn, au as Sn, bo as Cn, du as wn, er as Tn, gs as En, iu as Dn, mo as On, ms as kn, nu as An, qa as jn, ro as Mn, sc as Nn, so as Pn, su as Fn, wn as In, yn as Ln, zo as Rn, zr as zn } from "./tinhVuc.js";
import { Mn as Bn, Zn as Vn, nt as Hn } from "./companion.v2.js";
import { E as Un, _ as Wn, s as Gn } from "./cosmetic.js";
import { Nt as Kn, Vn as qn, at as Jn } from "./liveops.js";
import { l as Yn } from "./farm.js";
import { a as Xn, c as Zn, u as Qn } from "./thiDau.js";
var $n = [`sat`, `ho`, `thuat`], er = [0, 0, 5, 15, 30, 45], tr = [0, 1, 5, 10, 15, 20], nr = [0, 1, 4, 5, 10, 10], rr = (e2, t2, n2, r2) => ({ on: e2, chance: t2, icd: n2, ...r2 }), ir = { sat: 0, ho: 120, thuat: 240 }, A = (e2, t2, n2) => [ir[e2] + t2, n2], j = [0, 13.5, 22, 30, 37, 44], ar = [{ id: `root`, icon: `yin-yang`, kind: `root`, ring: 0, at: [0, 0], max: 0 }, ...[0, 1, 2, 3, 4, 5].map((e2) => ({ id: `core${e2}`, icon: ``, kind: `core`, ring: 1, at: [30 + e2 * 60, j[1]], max: 5, req: [`root`] })), { id: `satY`, icon: `tpg-satY`, kind: `minor`, branch: `sat`, ring: 1, at: A(`sat`, 0, j[2]), max: 8, req: [`root`], per: { atkPct: 6e-3 } }, { id: `baoTam`, icon: `tpg-baoTam`, kind: `minor`, branch: `sat`, ring: 2, at: A(`sat`, -17, j[3]), max: 8, req: [`satY`], per: { crit: 3e-3 } }, { id: `tocKich`, icon: `tpg-tocKich`, kind: `minor`, branch: `sat`, ring: 2, at: A(`sat`, 17, j[3]), max: 5, req: [`satY`], per: { aspdPct: 75e-4 } }, { id: `cuongKich`, icon: `tpg-cuongKich`, kind: `minor`, branch: `sat`, ring: 3, at: A(`sat`, 0, j[4] - 1.5), max: 8, any: [`baoTam`, `tocKich`], per: { critDmg: 0.0125 } }, { id: `tuyetSat`, icon: `tpg-tuyetSat`, kind: `notable`, branch: `sat`, ring: 3, at: A(`sat`, -33, j[4] + 2), max: 1, req: [`baoTam`], skill: { when: `single`, power: 1.06 } }, { id: `baoLiet`, icon: `tpg-baoLiet`, kind: `notable`, branch: `sat`, ring: 3, at: A(`sat`, 33, j[4] + 2), max: 1, req: [`tocKich`], skill: { when: `aoe`, power: 1.05, area: 1.1 } }, { id: `doanHon`, icon: `tpg-doanHon`, kind: `notable`, branch: `sat`, ring: 4, at: A(`sat`, -16, j[5]), max: 1, req: [`tuyetSat`, `cuongKich`], skill: { when: `single`, execute: { below: 0.3, mult: 1.25 } } }, { id: `huyetAn`, icon: `tpg-huyetAn`, kind: `notable`, branch: `sat`, ring: 4, at: A(`sat`, 16, j[5]), max: 1, req: [`baoLiet`, `cuongKich`], proc: rr(`crit`, 1, 0, { effect: { id: `satTam`, to: `self`, durationMs: 6e3 }, desc: `Bạo kích: +1 tầng Sát Tâm (tối đa 5, 6 giây) — mỗi tầng sát thương +1%.` }) }, { id: `satDao`, icon: `tp-sat-dao`, kind: `key`, branch: `sat`, ring: 5, at: A(`sat`, 0, j[5] + 4), max: 1, any: [`doanHon`, `huyetAn`], mods: { critDmg: 0.25, dmgTakenPct: 0.15 } }, { id: `kimThan`, icon: `tpg-kimThan`, kind: `minor`, branch: `ho`, ring: 1, at: A(`ho`, 0, j[2]), max: 8, req: [`root`], per: { maxHpPct: 75e-4 } }, { id: `thietBich`, icon: `tpg-thietBich`, kind: `minor`, branch: `ho`, ring: 2, at: A(`ho`, -17, j[3]), max: 8, req: [`kimThan`], per: { defPct: 75e-4, resPct: 75e-4 } }, { id: `hoiXuan`, icon: `tpg-hoiXuan`, kind: `minor`, branch: `ho`, ring: 2, at: A(`ho`, 17, j[3]), max: 8, req: [`kimThan`], per: { healPct: 0.0125 } }, { id: `hapHuyet`, icon: `tpg-hapHuyet`, kind: `minor`, branch: `ho`, ring: 3, at: A(`ho`, 0, j[4] - 1.5), max: 5, any: [`thietBich`, `hoiXuan`], per: { lifesteal: 5e-3 } }, { id: `hoThe`, icon: `tpg-hoThe`, kind: `notable`, branch: `ho`, ring: 3, at: A(`ho`, -33, j[4] + 2), max: 1, req: [`thietBich`], proc: rr(`hurt`, 1, 12e3, { effect: { id: `shield`, to: `self`, durationMs: 5e3, shieldPct: 0.06 }, desc: `Bị đánh: dựng khiên 6% khí huyết (5 giây, mỗi 12 giây một lần).` }) }, { id: `phanChan`, icon: `tpg-phanChan`, kind: `notable`, branch: `ho`, ring: 3, at: A(`ho`, 33, j[4] + 2), max: 1, req: [`hoiXuan`], mods: { reflect: 0.05 } }, { id: `batKhuat`, icon: `tpg-batKhuat`, kind: `notable`, branch: `ho`, ring: 4, at: A(`ho`, -16, j[5]), max: 1, req: [`hoThe`, `hapHuyet`], lowHp: true, mods: { dmgTakenPct: -0.15 } }, { id: `hoMenh`, icon: `tpg-hoMenh`, kind: `notable`, branch: `ho`, ring: 4, at: A(`ho`, 16, j[5]), max: 1, req: [`phanChan`, `hapHuyet`], proc: rr(`hurt`, 0.15, 6e3, { heal: 0.03, desc: `Bị đánh: 15% hồi 3% khí huyết (mỗi 6 giây tối đa một lần).` }) }, { id: `hoDao`, icon: `tp-ho-dao`, kind: `key`, branch: `ho`, ring: 5, at: A(`ho`, 0, j[5] + 4), max: 1, any: [`batKhuat`, `hoMenh`], mods: { dmgTakenPct: -0.2, dmgPct: -0.1 } }, { id: `linhHai`, icon: `tpg-linhHai`, kind: `minor`, branch: `thuat`, ring: 1, at: A(`thuat`, 0, j[2]), max: 8, req: [`root`], per: { maxMpPct: 0.01, dmgPct: 2e-3 } }, { id: `ngungThan`, icon: `tpg-ngungThan`, kind: `minor`, branch: `thuat`, ring: 2, at: A(`thuat`, -17, j[3]), max: 8, req: [`linhHai`], per: { cdr: 4e-3 } }, { id: `thanPhap`, icon: `tpg-thanPhap`, kind: `minor`, branch: `thuat`, ring: 2, at: A(`thuat`, 17, j[3]), max: 8, req: [`linhHai`], per: { dodge: 25e-4 } }, { id: `thanToc`, icon: `tpg-thanToc`, kind: `minor`, branch: `thuat`, ring: 3, at: A(`thuat`, 0, j[4] - 1.5), max: 5, any: [`ngungThan`, `thanPhap`], per: { speedPct: 0.01 } }, { id: `tranHon`, icon: `tpg-tranHon`, kind: `notable`, branch: `thuat`, ring: 3, at: A(`thuat`, -33, j[4] + 2), max: 1, req: [`ngungThan`], skill: { when: `cc`, ccDur: 1.25 } }, { id: `trienMien`, icon: `tpg-trienMien`, kind: `notable`, branch: `thuat`, ring: 3, at: A(`thuat`, 33, j[4] + 2), max: 1, req: [`thanPhap`], skill: { when: `dot`, dotDur: 1.3 } }, { id: `khoiLoi`, icon: `tpg-khoiLoi`, kind: `notable`, branch: `thuat`, ring: 4, at: A(`thuat`, -16, j[5]), max: 1, req: [`tranHon`, `thanToc`], skill: { when: `summon`, power: 1.1, summonDur: 1.3 } }, { id: `huyenDieu`, icon: `tpg-huyenDieu`, kind: `notable`, branch: `thuat`, ring: 4, at: A(`thuat`, 16, j[5]), max: 1, req: [`trienMien`, `thanToc`], skill: { when: `ult`, cd: 0.85 } }, { id: `thuatDao`, icon: `tp-thuat-dao`, kind: `key`, branch: `thuat`, ring: 5, at: A(`thuat`, 0, j[5] + 4), max: 1, any: [`khoiLoi`, `huyenDieu`], skill: { when: `all`, cd: 0.8, mp: 1.4, paidPower: 1.08 } }, { id: `phaQuan`, icon: `tpg-phaQuan`, kind: `minor`, branch: `sat`, ring: 2, at: A(`sat`, -45, 28), max: 8, req: [`satY`], per: { pen: 5e-3 } }, { id: `chuanTam`, icon: `tpg-chuanTam`, kind: `minor`, branch: `sat`, ring: 2, at: A(`sat`, 45, 28), max: 8, req: [`satY`], per: { hit: 6e-3 } }, { id: `kimCuong`, icon: `tpg-kimCuong`, kind: `minor`, branch: `ho`, ring: 2, at: A(`ho`, -45, 28), max: 8, req: [`kimThan`], per: { critRes: 2e-3, critDmgRes: 4e-3 } }, { id: `dieuThu`, icon: `tpg-dieuThu`, kind: `minor`, branch: `ho`, ring: 2, at: A(`ho`, 45, 28), max: 8, req: [`kimThan`], per: { healOut: 0.0125 } }, { id: `dinhTam`, icon: `tpg-dinhTam`, kind: `minor`, branch: `thuat`, ring: 2, at: A(`thuat`, -45, 28), max: 8, req: [`linhHai`], per: { effRes: 5e-3, elemRes: 3e-3 } }, { id: `nguHanh`, icon: `tpg-nguHanh`, kind: `minor`, branch: `thuat`, ring: 2, at: A(`thuat`, 45, 28), max: 8, req: [`linhHai`], per: { effHit: 8e-3, dotPct: 8e-3, elemAtk: 3e-3 } }, { id: `huyetChien`, icon: `tpg-huyetChien`, kind: `bridge`, bridge: [`sat`, `ho`], ring: 4, at: [60, j[4] + 4.5], max: 1, proc: rr(`crit`, 1, 1500, { heal: 0.02, desc: `Bạo kích: hồi 2% khí huyết (mỗi 1,5 giây tối đa một lần).` }) }, { id: `tinhTam`, icon: `tpg-tinhTam`, kind: `bridge`, bridge: [`ho`, `thuat`], ring: 4, at: [180, j[4] + 4.5], max: 1, mpGuard: 0.15 }, { id: `lienHoan`, icon: `tpg-lienHoan`, kind: `bridge`, bridge: [`thuat`, `sat`], ring: 4, at: [300, j[4] + 4.5], max: 1, skill: { when: `multi`, power: 1.05 } }], M = Object.fromEntries(ar.map((e2) => [e2.id, e2])), or = ar.filter((e2) => e2.kind === `key`).map((e2) => e2.id), sr = (e2) => typeof e2 == `string` && Object.hasOwn(M, e2) && e2 !== `root`, N = [[`core0`, 3], [`core1`, 3], [`core2`, 3]], P = [[`core3`, 3], [`core4`, 3], [`core5`, 3], [`core0`, 5], [`core1`, 5], [`core2`, 5], [`core3`, 5], [`core4`, 5], [`core5`, 5]], F = [[`satY`, 8], [`baoTam`, 8], [`cuongKich`, 8], [`tuyetSat`, 1], [`doanHon`, 1], [`satDao`, 1]], I = [[`satY`, 8], [`tocKich`, 5], [`cuongKich`, 4], [`baoLiet`, 1], [`huyetAn`, 1]], L = [[`kimThan`, 8], [`thietBich`, 8], [`hapHuyet`, 3], [`hoThe`, 1], [`batKhuat`, 1], [`hoDao`, 1]], R = [[`kimThan`, 5], [`hoiXuan`, 8], [`hapHuyet`, 5], [`phanChan`, 1], [`hoMenh`, 1]], z = [[`linhHai`, 8], [`ngungThan`, 8], [`thanToc`, 2], [`tranHon`, 1], [`khoiLoi`, 1]], cr = [[`linhHai`, 8], [`thanPhap`, 6], [`thanToc`, 2], [`trienMien`, 1], [`huyenDieu`, 1], [`thuatDao`, 1]], lr = [[`kimThan`, 8], [`satY`, 8], [`linhHai`, 8], [`thietBich`, 8], [`ngungThan`, 8], [`hoiXuan`, 8], [`baoTam`, 8], [`thanPhap`, 8], [`tocKich`, 5], [`thanToc`, 5], [`hapHuyet`, 5], [`cuongKich`, 8]], B = (...e2) => [...e2.flat(), ...lr], ur = { thaiHu: { pve: B(N, F, [[`tocKich`, 5], [`baoLiet`, 1], [`huyetAn`, 1]], P), pvp: B(N, F, [[`kimThan`, 6], [`huyetChien`, 1]], P) }, tinhLien: { pve: B(N, L, [[`hoiXuan`, 4], [`phanChan`, 1], [`satY`, 6]], P), pvp: B(N, R, [[`thietBich`, 6], [`hoThe`, 1]], P) }, viemHoang: { pve: B(N, I, [[`linhHai`, 6], [`ngungThan`, 4]], P), pvp: B(N, cr, [[`satY`, 6], [`lienHoan`, 1]], P) }, uMinh: { pve: B(N, I, R, P), pvp: B(N, F.slice(0, 4), R, [[`huyetChien`, 1]], P) }, vanCo: { pve: B(N, cr, [[`satY`, 6]], P), pvp: B(N, cr.slice(0, 4), [[`ngungThan`, 6], [`tranHon`, 1]], P) }, miAnh: { pve: B(N, F, [[`tocKich`, 5]], P), pvp: B(N, F, [[`linhHai`, 4], [`thanPhap`, 6], [`lienHoan`, 1]], P) }, thienCo: { pve: B(N, z, [[`satY`, 6], [`ngungThan`, 8]], P), pvp: B(N, z, [[`kimThan`, 6], [`thietBich`, 6]], P) }, tuLa: { pve: B(N, I, [[`kimThan`, 6], [`hapHuyet`, 3]], P), pvp: B(N, I, L.slice(0, 4), [[`huyetChien`, 1]], P) }, bangTam: { pve: B(N, z.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], P), pvp: B(N, z.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], P) }, biNgan: { pve: B(N, R, [[`linhHai`, 6], [`ngungThan`, 6]], P), pvp: B(N, R, L.slice(0, 2), [[`tinhTam`, 1]], P) }, batCuc: { pve: B(N, F.slice(0, 4), [[`kimThan`, 6], [`hapHuyet`, 3]], P), pvp: B(N, F.slice(0, 4), L.slice(0, 3), [[`huyetChien`, 1]], P) }, nguThi: { pve: B(N, I, [[`linhHai`, 6], [`ngungThan`, 4]], P), pvp: B(N, z.slice(0, 4), R.slice(0, 3), [[`tinhTam`, 1]], P) }, thanhTruc: { pve: B(N, F, [[`tocKich`, 5], [`lienHoan`, 1]], P), pvp: B(N, F.slice(0, 4), [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], P) }, hacGiao: { pve: B(N, I, [[`kimThan`, 6], [`hapHuyet`, 3]], P), pvp: B(N, L.slice(0, 4), F.slice(0, 3), [[`huyetChien`, 1]], P) }, minhDuc: { pve: B(N, z.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], P), pvp: B(N, z.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], P) }, thaiAm: { pve: B(N, I, [[`linhHai`, 6], [`ngungThan`, 4]], P), pvp: B(N, F, [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], P) } }, dr = [0, 300, 600], fr = dr.length, pr = 3e4, mr = 5e3, hr = `tayTamDan`, V = (e2, t2) => e2 / (e2 + 60 + 12 * t2), gr = (e2, t2) => e2 * (60 + 12 * t2) / (1 - e2);
function _r(e2, t2, n2, r2, i2, a2 = {}) {
  if (a2.canDodge !== false && i2() < Math.max(0, t2.dodge - (e2.hit ?? 0)) * (a2.dodgeMult ?? 1)) return { dmg: 0, crit: false, dodged: true, elementMult: 1 };
  let o2 = ne(r2, t2.element), s2 = o2 > 1 ? Math.max(1, o2 + (e2.elemAtk ?? 0) - (t2.elemRes ?? 0)) : o2, c2 = a2.canCrit !== false && i2() < d(e2.crit, t2.critRes) + (e2.critBonus ?? 0), u2 = (a2.maxMit === void 0 ? t2.def : Math.min(t2.def, gr(a2.maxMit, e2.level))) * (1 - (a2.pen ?? 0)) * (1 - (e2.pen ?? 0)), f2 = e2.atk * n2 * (1 - V(u2, e2.level)) * s2 * (1 + (e2.root ? ie(e2.root) : 0)) * Math.max(0.1, 1 + e2.dmgPct) * Math.max(0.1, 1 + t2.dmgTakenPct) * (c2 ? l(e2.critDmg, t2.critDmgRes) : 1) * (a2.extraMult ?? 1) * (0.92 + 0.16 * i2());
  return { dmg: Math.max(1, Math.round(f2)), crit: c2, dodged: false, elementMult: s2 };
}
var vr = [`sat`, `ho`, `hoa`], yr = (e2) => e2 === `sat` || e2 === `ho` || e2 === `hoa`, br = () => ({ pick: [], vi: 0, dn: 0, tv: 0 }), xr = (e2) => Math.max(0, Math.min(9, e2 - 90 + 1)), Sr = [1, 1, 1.5, 1, 1, 1.5, 1, 1, 2], Cr = (e2) => e2 === 2 || e2 === 5 || e2 === 8, wr = { sat: { patkPct: 28e-4, matkPct: 28e-4, critDmg: 26e-4 }, ho: { maxHpPct: 9e-3, defPct: 6e-3, resPct: 6e-3, critRes: 2e-3 }, hoa: { cdr: 2e-3, healPct: 6e-3, patkPct: 15e-4, matkPct: 15e-4, maxHpPct: 3e-3 } }, Tr = { sat: { mods: { dmgPct: 35e-4 }, hp: `full` }, ho: { mods: { dmgTakenPct: -0.01 }, hp: `low` }, hoa: { mods: { speedPct: 0.01, healOut: 0.01 }, hp: `any` } }, Er = 1e5, H = (e2) => 4 + Math.floor(Math.max(0, e2) / 4), Dr = (e2, t2) => Math.round(0.02 * ct(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100, Or = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += H(r2);
  return n2;
}, kr = (e2) => {
  let t2 = 0, n2 = Math.max(0, Math.floor(e2));
  for (; n2 >= H(t2); ) n2 -= H(t2), t2++;
  return { n: t2, left: n2 };
}, Ar = { sat: { patkPct: 19e-5, matkPct: 19e-5, dmgPct: 6e-5 }, ho: { maxHpPct: 86e-5, defPct: 46e-5, resPct: 46e-5 }, hoa: { patkPct: 1e-4, matkPct: 1e-4, maxHpPct: 4e-4, healPct: 25e-5 } }, jr = { 10: `dao10`, 50: `dao50`, 100: `dao100` }, Mr = [50, 100];
function U(e2, t2 = 1) {
  let n2 = [];
  if (!e2?.pick.length) return {};
  if (e2.pick.forEach((e3, r2) => {
    n2.push(Nr(wr[e3], Sr[r2] ?? 1));
    let i2 = Tr[e3];
    Cr(r2) && (i2.hp === `any` || (i2.hp === `full` ? t2 >= 0.9 : t2 < 0.5)) && n2.push(i2.mods);
  }), e2.vi > 0) for (let t3 of vr) {
    let r2 = e2.pick.filter((e3) => e3 === t3).length;
    r2 && n2.push(Nr(Ar[t3], e2.vi * r2 / e2.pick.length));
  }
  return y(n2);
}
var Nr = (e2, t2) => {
  let n2 = {};
  for (let r2 in e2) n2[r2] = e2[r2] * t2;
  return n2;
};
function Pr(e2, t2, n2 = 1) {
  if (!t2?.pick.length) return e2;
  let r2 = U(t2, n2), i2 = (e3) => r2[e3] ?? 0;
  return { ...e2, patk: Math.round(e2.patk * (1 + i2(`patkPct`))), matk: Math.round(e2.matk * (1 + i2(`matkPct`))), def: Math.round(e2.def * (1 + i2(`defPct`))), res: Math.round(e2.res * (1 + i2(`resPct`))), maxHp: Math.round(e2.maxHp * (1 + i2(`maxHpPct`))), critDmg: e2.critDmg + i2(`critDmg`), critRes: Math.min(f.critRes, e2.critRes + i2(`critRes`)), cdr: Math.min(te, e2.cdr + i2(`cdr`)), healPct: e2.healPct + i2(`healPct`), dmgPct: e2.dmgPct + i2(`dmgPct`), dmgTakenPct: e2.dmgTakenPct + i2(`dmgTakenPct`), speed: e2.speed * (1 + i2(`speedPct`)), healOut: Math.min(f.healOut, e2.healOut + i2(`healOut`)) };
}
function Fr(e2, t2) {
  if (!e2.dq?.pick.length && !t2.dq?.pick.length) return 1;
  let n2 = U(e2.dq, e2.hp), r2 = U(t2.dq, t2.hp), i2 = n2.patkPct ?? 0, a2 = n2.critDmg ?? 0, o2 = n2.dmgPct ?? 0, s2 = r2.defPct ?? 0, c2 = r2.maxHpPct ?? 0, l2 = r2.dmgTakenPct ?? 0, u2 = (t3) => 1 + Math.max(0, e2.crit) * (t3 - 1), d2 = t2.def * (1 + s2 / 2) / (1 + s2);
  return (1 + i2 / 2) / (1 + i2) * (u2(e2.critDmg - a2 / 2) / u2(e2.critDmg)) * (Math.max(0.1, 1 + e2.dmgPct - o2 / 2) / Math.max(0.1, 1 + e2.dmgPct)) * ((1 - V(d2, e2.level)) / (1 - V(t2.def, e2.level))) * ((1 + c2) / (1 + c2 / 2)) * (Math.max(0.1, 1 + t2.dmgTakenPct - l2 / 2) / Math.max(0.1, 1 + t2.dmgTakenPct));
}
function Ir(e2, t2, n2) {
  return !Number.isInteger(t2) || t2 < 0 || t2 >= xr(n2) ? `locked` : t2 === (e2?.pick.length ?? 0) ? null : `order`;
}
function Lr(e2, t2) {
  return e2?.pick.length ? t2.length !== e2.pick.length || !t2.every(yr) ? `shape` : t2.every((t3, n2) => t3 === e2.pick[n2]) ? `same` : null : `none`;
}
var Rr = (e2, t2) => e2?.free !== b(t2), zr = { map: `nvDoanThien`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1, qty: 2 }, Br = (e2, t2) => Math.max(0, zr.day - (e2.dq?.drop?.day === b(t2) ? e2.dq.drop.n : 0));
function Vr(e2, t2) {
  let n2 = b(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var Hr = () => ({ pages: [{}], cur: 0, free: true }), Ur = (e2) => e2?.pages[e2.cur] ?? {}, Wr = (e2) => e2 + 1, Gr = /* @__PURE__ */ new Map();
function Kr(e2) {
  let t2 = Gr.get(e2);
  return t2 || Gr.set(e2, t2 = ue(e2).filter((e3) => e3.type === `passive` && !e3.basic).sort((e3, t3) => e3.unlock - t3.unlock).map((e3) => e3.id)), t2;
}
var qr = (e2, t2) => M[t2]?.kind === `core` ? C[Kr(e2)[Number(t2.slice(4))]] : void 0, Jr = (e2, t2) => {
  for (let n2 = 0; n2 < 20; n2++) if (Pe(e2, n2) >= t2) return n2;
  return 1 / 0;
};
function W(e2, t2) {
  let n2 = M[e2];
  if (!n2 || t2 <= 0) return 0;
  if (n2.kind !== `core`) return t2;
  let r2 = 0;
  for (let e3 = 1; e3 <= t2; e3++) r2 += nr[e3] ?? 0;
  return r2;
}
var Yr = (e2) => Object.entries(e2).reduce((e3, [t2, n2]) => e3 + W(t2, n2), 0), Xr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + (M[n2]?.branch === t2 ? W(n2, r2) : 0), 0), Zr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + ((M[n2]?.ring ?? 99) < t2 ? W(n2, r2) : 0), 0), Qr = (e2, t2) => (e2[t2] ?? 0) > 0 || t2 === `root`;
function $r(e2, t2, n2, r2 = Math.max(1, e2[t2] ?? 0)) {
  let i2 = M[t2], a2 = Zr(e2, i2.ring), o2 = er[i2.ring] ?? 0;
  if (a2 < o2) return { k: `ring`, need: o2, have: a2 };
  let s2 = i2.req?.filter((t3) => !Qr(e2, t3));
  if (s2?.length) return { k: `req`, ids: s2 };
  if (i2.any && !i2.any.some((t3) => Qr(e2, t3))) return { k: `any`, ids: i2.any };
  for (let t3 of i2.bridge ?? []) {
    let n3 = Xr(e2, t3);
    if (n3 < 12) return { k: `bridge`, b: t3, need: 12, have: n3 };
  }
  if (i2.kind === `key`) {
    let n3 = ar.find((n4) => n4.kind === `key` && n4.id !== t2 && Qr(e2, n4.id));
    if (n3) return { k: `key`, other: n3.id };
  }
  if (i2.kind === `core`) {
    let e3 = qr(n2.sect, t2);
    if (!e3) return { k: `level`, need: 1 / 0 };
    if (n2.level < e3.unlock) return { k: `level`, need: e3.unlock };
    let i3 = Jr(e3, tr[r2] ?? 99);
    if (n2.realm < i3) return { k: `realm`, need: i3 };
  }
}
function ei(e2, t2) {
  for (let [n2, r2] of Object.entries(e2)) {
    let i2 = M[n2];
    if (!i2 || i2.kind === `root` || !Number.isInteger(r2) || r2 < 1 || r2 > i2.max || $r(e2, n2, t2, r2)) return false;
  }
  return Yr(e2) <= Wr(t2.level);
}
function ti(e2, t2, n2) {
  let r2 = { ...e2 };
  for (let [e3, n3] of Object.entries(t2)) {
    if (!Number.isInteger(n3) || n3 < 1 || !M[e3]) return null;
    r2[e3] = (r2[e3] ?? 0) + n3;
  }
  return Object.keys(t2).length && ei(r2, n2) ? r2 : null;
}
function ni(e2, t2, n2) {
  if (!(e2[t2] > 0)) return null;
  let r2 = { ...e2 };
  return --r2[t2] <= 0 && delete r2[t2], ei(r2, n2) ? r2 : null;
}
var ri = (e2, t2, n2) => ni(e2, t2, n2) !== null;
function ii(e2, t2, n2) {
  let r2 = ur[t2.sect]?.[n2] ?? [], i2 = { ...e2 }, a2 = Wr(t2.level);
  for (let e3 = true; e3; ) {
    e3 = false;
    for (let [n3, o3] of r2) for (; (i2[n3] ?? 0) < o3; ) {
      let r3 = (i2[n3] ?? 0) + 1;
      if (Yr(i2) - W(n3, r3 - 1) + W(n3, r3) > a2 || !ei({ ...i2, [n3]: r3 }, t2)) break;
      i2[n3] = r3, e3 = true;
    }
  }
  let o2 = {};
  for (let [t3, n3] of Object.entries(i2)) n3 > (e2[t3] ?? 0) && (o2[t3] = n3 - (e2[t3] ?? 0));
  return o2;
}
var ai = (e2) => v[e2].dmgType === `phys` ? `patkPct` : `matkPct`, oi = (e2, t2, n2) => {
  let r2 = {};
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = i2 === `atkPct` ? ai(n2) : i2;
    r2[e3] = (r2[e3] ?? 0) + a2 * t2;
  }
  return r2;
};
function si(e2, t2, n2 = 1) {
  let r2 = [];
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = M[i2];
    !e3 || a2 <= 0 || e3.kind === `core` || e3.lowHp && n2 >= 0.5 || e3.fullHp && n2 < 0.9 || (e3.per && r2.push(oi(e3.per, a2, t2)), e3.mods && r2.push(oi(e3.mods, 1, t2)));
  }
  return y(r2);
}
var ci = /* @__PURE__ */ new Map();
function li(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2)) {
    let e3 = r2 > 0 ? M[n2]?.proc : void 0;
    if (!e3) continue;
    let i2 = ci.get(n2);
    i2 || ci.set(n2, i2 = { ...e3 }), t2.push(i2);
  }
  return t2;
}
function ui(e2) {
  let t2 = Object.keys(e2).filter((t3) => e2[t3] > 0 && M[t3]?.skill).sort();
  return { rules: t2.map((e3) => M[e3].skill), sig: t2.join(`,`) };
}
var di = (e2) => e2.reduce((e3, t2) => e3 * (t2.dotDur ?? 1), 1), fi = (e2) => (e2.tinhTam ?? 0) > 0 ? M.tinhTam.mpGuard : 0;
function pi(e2) {
  let t2 = /* @__PURE__ */ new Set([`all`]), n2 = e2.shape.kind, r2 = e2.effects ?? [];
  return e2.power && n2 === `single` && t2.add(`single`), (e2.power && (n2 === `circle` || n2 === `line` || n2 === `cone`) || e2.zone || e2.meteors) && t2.add(`aoe`), (e2.hits ?? 1) >= 2 && t2.add(`multi`), r2.some((e3) => e3.to === `target` && Xe[e3.id]?.dot) && t2.add(`dot`), r2.some((e3) => e3.to === `target` && (qe.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`)) && t2.add(`cc`), (e2.summon || e2.raise) && t2.add(`summon`), e2.type === `ultimate` && t2.add(`ult`), t2;
}
function mi(e2, t2) {
  if (!t2.length || e2.type === `passive`) return e2;
  let n2 = pi(e2), r2 = t2.filter((e3) => n2.has(e3.when));
  if (!r2.length) return e2;
  let i2 = { ...e2, shape: { ...e2.shape }, zone: e2.zone && { ...e2.zone }, summon: e2.summon && { ...e2.summon }, raise: e2.raise && { ...e2.raise }, leap: e2.leap && { ...e2.leap }, effects: e2.effects?.map((e3) => ({ ...e3 })), meteors: e2.meteors && { ...e2.meteors } };
  for (let t3 of r2) {
    if (t3.paidPower && e2.mp > 0) {
      let e3 = t3.paidPower;
      i2.power && (i2.power *= e3), i2.zone && (i2.zone.power *= e3), i2.summon?.power && (i2.summon.power *= e3), i2.raise && (i2.raise.power *= e3), i2.leap && (i2.leap.power *= e3);
      for (let t4 of i2.effects ?? []) t4.to === `target` && t4.power && Xe[t4.id]?.dot && (t4.power *= e3);
    }
    if (t3.power && (i2.power && (i2.power *= t3.power), i2.zone && (i2.zone.power *= t3.power), i2.summon?.power && (i2.summon.power *= t3.power), i2.raise && (i2.raise.power *= t3.power), i2.leap && (i2.leap.power *= t3.power)), t3.area) {
      let e3 = i2.shape;
      e3.kind === `circle` ? e3.radius *= t3.area : (e3.kind === `line` || e3.kind === `cone`) && (e3.length *= t3.area), i2.zone && (i2.zone.radius *= t3.area), i2.meteors && (i2.meteors.radius *= t3.area);
    }
    t3.cd && (i2.cooldownMs = Math.round(i2.cooldownMs * t3.cd)), t3.mp && (i2.mp = Math.round(i2.mp * t3.mp));
    for (let e3 of i2.effects ?? []) e3.to === `target` && t3.ccDur && (qe.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`) && (e3.durationMs = Math.round(e3.durationMs * t3.ccDur));
    t3.summonDur && i2.summon?.durationMs && (i2.summon.durationMs = Math.round(i2.summon.durationMs * t3.summonDur)), t3.summonDur && i2.raise && (i2.raise.durationMs = Math.round(i2.raise.durationMs * t3.summonDur)), t3.execute && (i2.execute = i2.execute ? { below: Math.max(i2.execute.below, t3.execute.below), mult: i2.execute.mult + t3.execute.mult - 1 } : { ...t3.execute });
  }
  return i2;
}
function hi(e2) {
  let t2 = Ur(e2.tamPhap);
  Kr(e2.sect).forEach((n2, r2) => {
    let i2 = tr[t2[`core${r2}`] ?? 0] ?? 0;
    i2 > 0 ? e2.skills[n2] = i2 : delete e2.skills[n2];
  });
}
function gi(e2) {
  if (e2.tamPhap) return 0;
  let t2 = 0;
  for (let n2 of Kr(e2.sect)) {
    let r2 = e2.skills[n2] ?? 0;
    r2 > 0 && (t2 += ze(C[n2], r2)), delete e2.skills[n2];
  }
  return e2.skillFree += t2, e2.tamPhap = Hr(), t2;
}
function _i(e2, t2) {
  let n2 = { ...e2 }, r2 = () => Object.keys(n2).filter((e3) => M[e3] && $r(n2, e3, t2));
  for (let e3 = r2(); e3.length; e3 = r2()) for (let t3 of e3) delete n2[t3];
  return n2;
}
function vi(e2) {
  e2 && (e2.pages = e2.pages.map(() => ({})));
}
function yi(e2, t2) {
  let n2 = false;
  return e2.tamPhap?.pages.forEach((r2, i2) => {
    let a2 = _i(r2, t2);
    Object.keys(a2).length < Object.keys(r2).length && (e2.tamPhap.pages[i2] = a2, n2 = true);
  }), n2 && hi(e2), n2;
}
function bi(e2) {
  if (typeof e2 != `object` || !e2) return false;
  let t2 = e2;
  return !Array.isArray(t2.pages) || t2.pages.length < 1 || t2.pages.length > fr || !Number.isInteger(t2.cur) || t2.cur < 0 || t2.cur >= t2.pages.length || t2.free !== void 0 && typeof t2.free != `boolean` || t2.swapAt !== void 0 && !Number.isFinite(t2.swapAt) ? false : t2.pages.every((e3) => typeof e3 == `object` && !!e3 && !Array.isArray(e3) && Object.entries(e3).every(([e4, t3]) => {
    let n2 = M[e4];
    return !!n2 && n2.kind !== `root` && Number.isInteger(t3) && t3 >= 1 && t3 <= n2.max;
  }));
}
var xi = 0.6;
function Si(t2, n2) {
  let r2 = xi, i2 = {}, a2 = Rt(t2), o2 = Math.round(r2 * Ft(n2));
  if (a2 && o2) {
    let e2 = [`kimSat`, `thoSat`, `thoThan`].slice(0, a2);
    i2.cp = { lv: Object.fromEntries(e2.map((e3) => [e3, o2])), on: e2 };
  }
  let s2 = de.filter((e2, t3) => n2 >= ln(t3)).length, c2 = Math.round(r2 * s2 * 9);
  if (c2) {
    let e2 = de.map(() => 0);
    for (let t4 = 0; t4 < s2 && c2 > 0; t4++) e2[t4] = Math.min(9, c2), c2 -= e2[t4];
    let t3 = Math.round(r2 * fn(n2));
    i2.km = { n: e2, tal: Object.fromEntries(e2.flatMap((e3, t4) => e3 >= 9 ? [[t4, 0]] : [])), c: e2.map((e3) => e3 >= 9 ? t3 : 0) };
  }
  let l2 = Math.round(r2 * Math.min($e, Math.max(0, n2 - 1) * 10));
  if (l2) {
    let e2 = [`maxHpPct`, `defPct`, `resPct`], t3 = { s: l2, v: 2 };
    t3.tc = Object.fromEntries([0, 1, 2].filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), t3.ph = Object.fromEntries(_t.map((e3, t4) => t4).filter((e3) => we(t3, e3)).map((t4) => [t4, e2.slice(0, Re(t4)).map((e3) => ({ k: e3, q: 2 }))])), t3.tt = Object.fromEntries(ot.map((e3, t4) => t4).filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), i2.lt = t3;
  }
  let d2 = Math.round(r2 * ae(n2));
  if (d2) {
    let t3 = { lv: d2, forms: { chuTuoc: 2 }, on: `chuTuoc` };
    t3.tt = Object.fromEntries(u.map((e2, t4) => t4).filter((n3) => e(t3, n3)).map((e2) => [e2, 0])), i2.nt = t3;
  }
  return i2;
}
var Ci = (e2) => e2 ? y([Ot(e2.cp), nn(e2.km), le(e2.lt), n(e2.nt)]) : {};
function wi(e2) {
  let t2 = e2?.km;
  return fe(e2?.lt) | (t2 && _n(t2) >= de.length * 9 ? 4 : 0) | dn(t2) << 3;
}
function Ti(e2) {
  let n2 = e2.tuLuyen, r2 = { lt: je(n2?.lt), km: Rn(n2?.km), nt: t(n2?.nt) }, i2 = false;
  for (let t2 of [`lt`, `km`, `nt`]) {
    let n3 = r2[t2] || void 0;
    e2.record[t2] !== n3 && (i2 = true, n3 ? e2.record[t2] = n3 : delete e2.record[t2]);
  }
  return i2;
}
var Ei = [8, 8, 8, 9, 9, 9, 10, 10, 10], Di = r, Oi = (e2) => Ei.filter((t2) => e2 >= t2).length * 9, ki = (e2, t2) => e2.lk?.free === b(t2) ? 0 : 1;
function Ai(e2, t2, n2) {
  return We(e2.realm, e2.layer) < 72 ? `level` : ki(e2, n2) || t2 > 0 ? null : `turn`;
}
function ji(e2) {
  let t2 = e2.lk?.n ?? 0;
  return t2 >= 81 ? { k: 80, luyen: `done` } : t2 > 0 && t2 >= Oi(e2.realm) ? { k: t2 - 1, luyen: `gate` } : { k: t2 };
}
var Mi = [`xich`, `mua`, `duoi`], Ni = { xich: { every: 7e3, n: 5, r: 1.1, windup: 1300, gap: 1.5 }, mua: { every: 8e3, n: 7, r: 1, windup: 1200, spread: 5, stagger: 250 }, duoi: { every: 9e3, n: 3, r: 1.3, windup: 1100, step: 800 } }, Pi = [{ bolts: [`xich`], pace: 1 }, { bolts: [`mua`], pace: 1 }, { bolts: [`duoi`], pace: 1 }, { bolts: [`xich`, `mua`], pace: 1.1 }, { bolts: [`mua`, `duoi`], pace: 1.1 }, { bolts: [`xich`, `duoi`], pace: 1.05 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.25 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.15 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.05 }], Fi = [60, 64, 68, 72, 76, 80, 84, 88, 96], Ii = [0.28, 0.29, 0.3, 0.31, 0.32, 0.33, 0.34, 0.35, 0.37], Li = (e2) => 72 + (e2 - 1) * 3;
function Ri(e2) {
  let t2 = Math.max(0, Math.min(80, Math.floor(e2))), n2 = Math.floor(t2 / 9) + 1, r2 = t2 % 9 + 1, i2 = Pi[n2 - 1];
  return { k: t2, trong: n2, dao: r2, level: Li(n2), secs: Fi[r2 - 1], dmg: Ii[r2 - 1], bolts: i2.bolts, pace: i2.pace };
}
var zi = (e2) => 1 - a * Math.max(0, Math.min(3, Math.floor(e2))), Bi = (e2) => Math.floor(Math.max(0, Math.min(81, e2)) / 9), Vi = { maxHpPct: 19e-4, effRes: 7e-4, critDmgRes: 7e-4 }, Hi = { maxHpPct: 39e-4, effRes: 14e-4, critDmgRes: 24e-4 };
function Ui(e2) {
  let t2 = Math.max(0, Math.min(81, Math.floor(e2 ?? 0))), n2 = Bi(t2);
  return t2 ? { maxHpPct: Vi.maxHpPct * t2 + Hi.maxHpPct * n2, effRes: Vi.effRes * t2 + Hi.effRes * n2, critDmgRes: Vi.critDmgRes * t2 + Hi.critDmgRes * n2 } : {};
}
var Wi = { first: 10, luyen: 6 }, Gi = { maxHpPct: 72e-5, effRes: 27e-5, critDmgRes: 27e-5 };
function Ki(e2) {
  let t2 = Math.max(0, Math.floor(e2 ?? 0));
  return t2 ? { maxHpPct: Gi.maxHpPct * t2, effRes: Gi.effRes * t2, critDmgRes: Gi.critDmgRes * t2 } : {};
}
var qi = { per: 15e-4, max: 0.4 }, Ji = (e2) => Math.min(qi.max, qi.per * Math.max(0, Math.floor(e2 ?? 0))), Yi = (e2, t2) => ({ tuy: 5 + Math.floor(Math.max(0, e2) / 4), linhThach: Math.round(0.02 * ct(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100 }), Xi = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += Yi(r2, 72).tuy;
  return n2;
}, Zi = (e2) => {
  let t2 = 0;
  for (; e2 >= Yi(t2, 72).tuy; ) e2 -= Yi(t2++, 72).tuy;
  return t2;
}, Qi = { day: 7, days: 180 }, $i = 1e5, ea = [{ n: 9, title: `lkDanLoi`, frame: `khungLk9` }, { n: 27, title: `lkTieuThanh`, frame: `khungLk27` }, { n: 54, title: `lkDaiThanh`, frame: `khungLk54` }, { n: 81, title: `lkLoiTon`, frame: `khungLk81` }];
function ta(e2, t2) {
  let n2 = e2.lk?.best?.wk === t2 ? e2.lk.best : e2.lk?.last?.wk === t2 ? e2.lk.last : void 0;
  return n2 ? { k: n2.k, ms: n2.ms } : { k: 0, ms: 0 };
}
var na = (e2) => e2.k > 0 ? e2.k * 1e5 + 99999 - Math.min(99999, Math.max(0, Math.round(e2.ms))) : 0, ra = (e2) => ({ k: Math.floor(e2 / 1e5), ms: 99999 - e2 % 1e5 });
function ia(e2, t2, n2, r2) {
  let i2 = mn(r2);
  e2.best && e2.best.wk !== i2 && (e2.last = e2.best, e2.best = void 0), (!e2.best || t2 > e2.best.k || t2 === e2.best.k && n2 < e2.best.ms) && (e2.best = { wk: i2, k: t2, ms: Math.max(0, Math.round(n2)) });
}
var aa = { map: `nvTuVan`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1 }, oa = (e2, t2) => Math.max(0, aa.day - (e2.lk?.drop?.day === b(t2) ? e2.lk.drop.n : 0));
function sa(e2, t2) {
  let n2 = b(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var ca = (e2) => e2 < 2 ? 0 : Math.min(10, e2), la = [3, 6, 10], ua = { dmgPct: 4e-3, healPct: 4e-3 }, da = [20, 30, 40, 60, 80, 110, 140, 180, 230, 290];
function fa(e2) {
  return { pages: da[e2 - 1] ?? 1 / 0, linhThach: Math.round(3e4 * 2.28 ** (e2 - 3) / 100) * 100 };
}
var pa = (e2) => la.filter((t2) => e2 >= t2).length, ma = (e2, t2) => [ce[e2].quyet[t2], ...nt[t2]];
function ha(e2, t2, n2) {
  let r2 = Math.max(0, Math.min(10, t2 ?? 0));
  if (!r2) return {};
  let i2 = {};
  for (let [e3, t3] of Object.entries(ua)) i2[e3] = t3 * r2;
  return y([i2, ...Array.from({ length: pa(r2) }, (t3, r3) => ma(e2, r3)[n2?.[r3] ?? 0]?.mods)]);
}
var ga = 6048e5, _a = (e2, t2) => ({ cost: e2.rename?.n ? 300 : 0, readyAt: e2.rename && t2 < e2.rename.at + 6048e5 ? e2.rename.at + ga : 0 });
function va(e2) {
  let t2 = 2166136261;
  for (let n2 = 0; n2 < e2.length; n2++) t2 ^= e2.charCodeAt(n2), t2 = Math.imul(t2, 16777619);
  return t2 >>> 0;
}
var ya = (e2) => y((e2.titles?.own ?? []).flatMap((e3) => {
  let t2 = st[e3];
  return t2?.mods && !t2.profession ? [t2.mods] : [];
}));
function ba(e2, t2 = 0) {
  let n2 = 0;
  for (let r2 of e2.titles?.own ?? []) {
    let i2 = st[r2];
    i2?.profession && (e2.titles?.exp?.[r2] ?? 0) > t2 && (n2 = Math.max(n2, i2.mods?.dmgPct ?? 0));
  }
  return n2 ? { dmgPct: n2, maxHpPct: n2 } : {};
}
var xa = (e2, t2 = Date.now()) => y([ya(e2), ba(e2, t2)]), Sa = { canCot: 0, lucDao: 0, thanPhap: 0, linhThuc: 0 };
function Ca(e2, t2 = false) {
  let n2 = Ge(zt, e2.origin, `xuất thân`), r2 = Ge(pt, He, `bản đồ`).spawn, i2 = at(r2, 0, `điểm xuất hiện`), a2 = at(r2, 1, `điểm xuất hiện`), o2 = { v: 2, ...e2, realm: 0, layer: 1, tuVi: 0, attrs: { ...Sa }, attrFree: 0, skills: {}, skillFree: 1, skillV2: true, rootV3: true, tamPhap: Hr(), hotbar: Array(12).fill(null), hp: 1, mp: 1, linhThach: t2 ? 0 : n2.linhThach, inventory: [], equipment: {}, legacyGearSlots: [], map: He, x: i2, y: a2, quests: { active: {}, done: [], daily: {} }, visited: [He], record: { kills: 0, deaths: 0, bosses: 0 }, ...t2 ? { originPending: true } : {} }, s2 = c(va(e2.name));
  if (!t2) for (let e3 of n2.items) bn(o2.inventory, e3.id, e3.qty, s2);
  o2.hotbar[7] = { t: `item`, id: `hoiKhiDan` }, Na(o2), Pa(o2);
  let l2 = G(o2);
  return o2.hp = l2.maxHp, o2.mp = l2.maxMp, o2;
}
var wa = { attrs: {}, linhThach: 0, items: [] }, Ta = (e2) => e2.originPending ? wa : zt[e2.origin];
function Ea(e2) {
  let t2 = v[e2.sect].baseAttrs, n2 = Ta(e2).attrs, r2 = { ...Sa };
  for (let i2 of s) r2[i2] = t2[i2] + (n2[i2] ?? 0) + e2.attrs[i2];
  return r2;
}
var Da = 0.5, Oa = 0.9;
function ka(e2, t2 = 1) {
  let n2 = [];
  for (let [r3, i2] of Object.entries(e2.skills)) {
    let e3 = C[r3];
    !e3?.passive || i2 <= 0 || e3.passive.lowHp && t2 >= 0.5 || e3.passive.fullHp && t2 < 0.9 || n2.push(pe(e3, i2));
  }
  let r2 = xt(e2.tuLuyen?.cp);
  return r2?.mods && !(r2.lowHp && t2 >= 0.5) && !(r2.fullHp && t2 < 0.9) && n2.push(r2.mods), t2 < 0.5 && n2.push(se(e2.tuLuyen?.lt)), y(n2);
}
function Aa(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = C[n2];
    e3?.passive?.procs && t2.push(..._e(e3, r2));
  }
  return t2.push(...Ut(e2.tuLuyen?.cp)), t2.push(...li(Ur(e2.tamPhap))), t2.push(...xe(e2.tuLuyen?.lt)), t2;
}
function ja(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = C[n2], i2 = e3 && be(e3, r2);
    i2 && t2.push([e3.passive.vs.ids, i2]);
  }
  return t2.push(...Kt(e2.tuLuyen?.cp)), t2;
}
var Ma = (e2) => Object.entries(e2.skills).reduce((e3, [t2, n2]) => {
  let r2 = C[t2];
  return e3 + (r2 && (r2.type !== `passive` || r2.basic) ? ze(r2, n2) : 0);
}, 0);
function Na(e2) {
  let t2 = yt(e2.sect);
  return !t2 || (e2.skills[t2.id] ?? 0) > 0 ? false : (e2.skills[t2.id] = 1, true);
}
function Pa(e2) {
  let t2 = yt(e2.sect);
  return !t2 || e2.hotbar[0] || e2.hotbar.some((e3) => e3?.t === `skill` && e3.id === t2.id) ? false : (e2.hotbar[0] = { t: `skill`, id: t2.id }, true);
}
function Fa(e2) {
  for (let t2 of s) e2.attrFree += e2.attrs[t2], e2.attrs[t2] = 0;
}
function Ia(e2) {
  let t2 = Ma(e2);
  return e2.skillFree += t2, e2.skills = {}, Na(e2), hi(e2), e2.hotbar = e2.hotbar.map((e3) => e3?.t === `skill` && C[e3.id] ? null : e3), t2;
}
var La = `chuyenMonLenh`, Ra = `amDuongDan`, za = (e2) => [e2.equipment.weapon, ...e2.inventory, ...e2.overflow ?? [], ...e2.bank?.items ?? []].filter((e3) => !!e3);
function Ba(e2, t2) {
  let n2 = S[e2.id]?.sect, r2 = n2 && e2.id.replace(`_${n2}`, `_${t2}`);
  return !r2 || r2 === e2.id || S[r2]?.sect !== t2 ? false : (e2.id = r2, true);
}
function Va(e2, t2, n2) {
  let r2 = e2.sect;
  for (let i3 of za(e2)) S[i3.id]?.sect === r2 && (!n2 || n2.has(i3.uid)) && Ba(i3, t2);
  Fa(e2);
  let i2 = Ia(e2);
  return e2.sect = t2, e2.skills = {}, Na(e2), Pa(e2), delete e2.bienThuc, vi(e2.tamPhap), i2;
}
function Ha(e2) {
  let t2 = [];
  for (let n2 of e2) {
    let e3 = Xe[n2.id];
    if (!e3?.mods) continue;
    let r2 = e3.perStack ? n2.stacks : 1;
    t2.push(Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, t3 * r2])));
  }
  return y(t2);
}
var Ua = (e2) => [Hn(e2), Un(e2), Gn(e2), ya(e2), Mt(e2.guildArts), Mn(e2.root), Ci(e2.tuLuyen), En(e2.ml), Xt(e2.dv), qn(e2.tt), ha(e2.sect, e2.tuLuyen?.mt, e2.tuLuyen?.mq), ht(e2.gv), Ui(e2.lk?.n), Ki(e2.lk?.tl)], Wa = (e2) => y([Nn(e2.equipment), ...Ua(e2)]);
function Ga(e2) {
  let t2 = y(Ua(e2));
  return (n2, r2) => g(G({ ...e2, equipment: n2 }, {}, 1, y([Nn(n2, r2), t2])));
}
function G(e2, t2 = {}, n2 = 1, r2 = Wa(e2)) {
  return Pr(h(ft(e2), e2.realm, e2.sect, Ea(e2), y([r2, ka(e2, n2), si(Ur(e2.tamPhap), e2.sect, n2), t2])), e2.dq, n2);
}
var Ka = (e2) => g(G(e2));
function qa(e2, t2) {
  let n2 = gt[t2]?.bonuses ?? [], r2 = sn(e2.equipment)[t2] ?? 0, i2 = Wa(e2), a2 = y(n2.filter((e3) => r2 >= e3.n).map((e3) => Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, -t3])))), o2 = g(G(e2, a2, 1, i2));
  return n2.map((t3) => {
    a2 = y([a2, t3.mods]);
    let n3 = g(G(e2, a2, 1, i2)), r3 = n3 - o2;
    return o2 = n3, r3;
  });
}
var Ja = (e2) => 1 + (Ta(e2).meditateBonus ?? 0) + (e2.gv ? bt(Ee(e2.gv.lv)) : 0), Ya = (e2) => Ta(e2).potionBonus ?? 0;
function Xa(e2, t2) {
  return e2.find((e3) => S[e3.id]?.breakthrough?.realm === t2);
}
function Za(e2) {
  let t2 = e2.realm + 1;
  if (t2 >= o.length) return { can: false, chance: 0, chanceWithPill: 0 };
  let n2 = Xa(e2.inventory, t2);
  return { can: Be(e2), chance: Le(t2, 0, e2.btFail), chanceWithPill: Le(t2, n2 ? S[n2.id]?.breakthrough?.bonus ?? 0 : 0, e2.btFail) };
}
var Qa = (e2) => ke(ft(e2)), $a = { periodMs: 216e5, durationMs: 12e5, announceMs: 3e5, offsetMs: 0, local: true }, eo = (e2, t2 = $a) => Oe(e2, t2), to = 9e4, no = { base: 4, per: 3, cap: 40 }, ro = 3e5, io = (e2, t2) => Math.round(e2 * (2 + 2.5 * Math.max(1, t2))), ao = { mob: 1, leader: 10 }, oo = 0.02;
function so(e2) {
  return !e2.safe && !e2.hidden && !e2.sect && !e2.vault && !e2.war && !e2.outland && K(e2).length > 0;
}
var co = (e2) => so(e2) && Math.max(...K(e2).map((e3) => e3.level)) >= 9, K = (e2) => [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => T[e3]).filter((e3) => !!e3 && !e3.boss && !e3.elite && !e3.rare && !e3.worldBoss);
function lo(e2) {
  return [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => T[e3]).find((e3) => e3?.elite && !e3.boss) ?? K(e2).sort((e3, t2) => t2.level - e3.level)[0];
}
var uo = [{ pts: 20, items: [{ id: `cuongHoaThach`, qty: 10 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 5, an: 1 }, { pts: 60, items: [{ id: `cuongHoaThach`, qty: 15 }, { id: `taiTaoTinh`, qty: 15 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 10, an: 2 }, { pts: 120, items: [{ id: `cuongHoaThach`, qty: 20 }, { id: `taiTaoTinh`, qty: 20 }, { id: `hoPhuThach`, qty: 1 }, { id: `thuLinhChau`, qty: 2 }, { id: `boiLinhDan`, qty: 1 }], hon: 20, an: 3 }];
function fo(e2, t2) {
  let n2 = -1;
  if (uo.forEach((t3, r3) => {
    e2 >= t3.pts && (n2 = r3);
  }), n2 < 0) return null;
  let r2 = uo[n2];
  return { tier: n2, items: [...sl(`tide`, r2.items).map((e3) => ({ ...e3 })), { id: Sn.tide.token, qty: wn[n2] }, ...Fn[n2] ? [{ id: Sn.tieuPham.token, qty: Fn[n2] }] : []] };
}
var po = [`flee`, `tran`, `vuong`], mo = (e2) => po[Math.floor(e2 / $a.periodMs) % po.length], ho = { at: 48e4, escape: 12e4, speed: 0.85, pts: 15 }, go = { everyMs: 6e4, lastMs: 4e4, r: 3, holdMs: 1e4, minMs: 3e3, pts: 5 }, _o = { elitePts: 3, perPlayers: 5 }, vo = [5, 3, 2], q = [{ id: `pham`, pct: 50, k: 1, kill: 12, elite: 1, up: 0 }, { id: `luong`, pct: 30, k: 1.3, kill: 16, elite: 1, up: 2 }, { id: `uu`, pct: 13, k: 1.7, kill: 22, elite: 2, up: 3 }, { id: `tuyet`, pct: 5, k: 2.5, kill: 32, elite: 0, up: 5 }, { id: `tien`, pct: 2, k: 4, kill: 45, elite: 0, up: 9 }], yo = 6e5;
function bo(e2, t2) {
  let n2 = q[e2], r2 = w.thuongHoi.step * n2.k / 15 - 4;
  return Math.max(n2.kill, Math.ceil(Math.max(0, r2) * Qe(t2) / 5) * 5);
}
var xo = [{ kind: `kill`, w: 4 }, { kind: `elite`, w: 2 }, { kind: `reach`, w: 2 }, { kind: `talk`, w: 2 }], So = (e2) => q[e2 + 1]?.up, Co = (e2, t2) => Math.max(yo, Math.ceil(2 * (2 + bo(e2, t2) / Qe(t2))) * 6e4), wo = (e2, t2, n2) => b(e2 + Co(t2, n2)) !== b(e2), To = (e2) => {
  let t2 = e2() * 100, n2 = 0;
  for (; n2 < q.length - 1 && t2 >= q[n2].pct; ) t2 -= q[n2].pct, n2++;
  return n2;
};
function Eo(e2, t2) {
  let n2 = ut.filter((t3) => so(t3) && (rn[t3.id] ?? 0) <= e2), r2 = n2.filter((e3) => t2.includes(e3.id)), i2 = r2.length ? r2 : n2, a2 = ((t3) => t3.filter((t4) => K(t4).some((t5) => t5.level >= e2 - 10 && t5.level <= e2 + 3)))(i2);
  if (a2.length) return a2;
  let o2 = (e3) => {
    let t3 = K(e3).map((e4) => e4.level);
    return t3.reduce((e4, t4) => e4 + t4, 0) / Math.max(1, t3.length);
  };
  return [...i2].sort((t3, n3) => Math.abs(o2(t3) - e2) - Math.abs(o2(n3) - e2)).slice(0, 1);
}
var J = (e2, t2) => e2[Math.floor(t2() * e2.length)], Do = (e2, t2) => e2.kind === `reach` ? t2.includes(e2.map) : e2.kind !== `kill` || ut.some((n2) => t2.includes(n2.id) && n2.spawns.some((t3) => t3.monster === e2.monster));
function Oo(e2, t2, n2, r2 = 0, i2 = false) {
  let a2 = q[r2], o2 = xo.filter((e3) => i2 ? e3.kind === `kill` : (r2 < 2 || e3.kind === `kill` || e3.kind === `elite`) && (e3.kind !== `elite` || a2.elite > 0)), s2 = o2.reduce((e3, t3) => e3 + t3.w, 0), c2 = n2() * s2, l2 = `kill`;
  for (let e3 of o2) {
    if (c2 < e3.w) {
      l2 = e3.kind;
      break;
    }
    c2 -= e3.w;
  }
  let u2 = Eo(e2, t2), d2 = J(u2, n2);
  if (l2 === `elite`) {
    let t3 = [...new Set(u2.flatMap((e3) => e3.spawns.map((e4) => e4.monster)))].filter((t4) => T[t4]?.elite && !T[t4].boss && T[t4].level <= e2 + 5);
    if (t3.length) return { kind: `kill`, monster: J(t3, n2), count: a2.elite };
  }
  if (l2 === `reach`) {
    let e3 = d2.spawns.filter((e4) => K(d2).some((t3) => t3.id === e4.monster));
    if (e3.length) {
      let t3 = J(e3, n2);
      return { kind: `reach`, map: d2.id, x: t3.x + t3.w / 2, y: t3.y + t3.h / 2, r: 3, label: `bãi ${T[t3.monster].name}`, camp: t3.monster };
    }
  }
  if (l2 === `talk`) {
    let e3 = ut.filter((e4) => e4.safe && !e4.hidden && t2.includes(e4.id)).flatMap((e4) => e4.npcs.map((e5) => e5.id)).filter((e4) => tn[e4] && !tn[e4].downAfter && !tn[e4].sect);
    if (e3.length) return { kind: `talk`, npc: J(e3, n2) };
  }
  let f2 = K(d2).filter((t3) => t3.level >= e2 - 10 && t3.level <= e2 + 3);
  return { kind: `kill`, monster: J(f2.length ? f2 : K(d2), n2).id, count: bo(r2, e2) };
}
var ko = (e2, t2) => e2.kind === `kill` && (!T[e2.monster]?.elite || q[t2].elite > 0);
function Ao(e2, t2, n2, r2, i2) {
  return ko(e2, t2) && e2.kind === `kill` ? { ...e2, count: T[e2.monster]?.elite ? q[t2].elite : bo(t2, n2) } : t2 >= 2 ? Oo(n2, r2, i2, t2, true) : e2;
}
var jo = (e2, t2) => e2.thuongHoi?.day === t2 ? e2.thuongHoi : void 0, Mo = [`trucCoDan`, `ketDanQua`, `hoaAnhDan`, `hoaThanDan`, `luyenHuDan`, `hopTheDan`, `daiThuaDan`, `doKiepDan`, `chanTienDan`, `kimTienDan`], No = [400, 2160, 5e3, 10270, 12700, 15700, 19400, 23900, 29600, 36500];
function Po() {
  return Mo.map((e2, t2) => {
    let n2 = t2 + 1;
    return { id: e2, mats: [n2 <= 3 ? { item: `linhThao`, qty: 4 + 2 * n2 } : { item: `thanhTamThao`, qty: 2 + Math.ceil(n2 / 2) }, { item: `yeuDan`, qty: n2 + 1 }], fee: No[t2], perLevel: 0, minLevel: n2 * 9 - 1, bt: true };
  });
}
var Fo = [{ id: `tuLinhDan`, mats: [{ item: `linhThao`, qty: 6 }, { item: `langNha`, qty: 2 }], fee: 100, perLevel: 40, minLevel: 0 }, { id: `chieuTaiDan`, mats: [{ item: `thuBi`, qty: 6 }, { item: `langNha`, qty: 3 }], fee: 120, perLevel: 40, minLevel: 0 }, { id: `hoThanDan`, mats: [{ item: `nhamTinh`, qty: 3 }, { item: `thuTam`, qty: 3 }], fee: 150, perLevel: 40, minLevel: 3 }, { id: `lietHoaDan`, mats: [{ item: `docNang`, qty: 3 }, { item: `nhamTinh`, qty: 2 }], fee: 150, perLevel: 40, minLevel: 3 }, { id: `ichLinhDan`, mats: [{ item: `thuBi`, qty: 2 }, { item: `langNha`, qty: 2 }], fee: 125, perLevel: 40, minLevel: 9, skillAt: 5 }, { id: `tatPhongDan`, mats: [{ item: `thuBi`, qty: 2 }, { item: `docNang`, qty: 2 }], fee: 140, perLevel: 40, minLevel: 9, skillAt: 10 }, { id: `tinhTamDan`, mats: [{ item: `nhamTinh`, qty: 2 }, { item: `thuTam`, qty: 2 }], fee: 150, perLevel: 40, minLevel: 18, skillAt: 15 }, { id: `hoiXuanDan`, mats: [{ item: `linhThao`, qty: 2 }, { item: `thuTam`, qty: 2 }], fee: 160, perLevel: 40, minLevel: 18, skillAt: 30 }, { id: `thietCotDan`, mats: [{ item: `nhamTinh`, qty: 2 }, { item: `langNha`, qty: 2 }], fee: 170, perLevel: 40, minLevel: 18, skillAt: 30 }, ...Po()], Io = Object.fromEntries(Fo.map((e2) => [e2.id, e2])), Lo = (e2, t2) => Math.round((e2.fee + e2.perLevel * t2) * Ze(t2)), Ro = 0.15, zo = (e2, t2) => !e2.bt && t2 >= 30 ? 0.2 : Ro, Bo = [`tuLinh`, `chieuTai`, `hoThan`, `lietHoa`, `tinhTam`, `hoiXuan`, `tatPhong`, `thietCot`, `hyKhi`, `theTuLuyen`, `theUyThac`, `thePhucDuyen`, `theSanBoss`, `theBachYeu`, `tuTam`, `nuNhiHong`], Vo = 18e5, Ho = 0.25, Uo = 0.3, Wo = 0.15, Go = 1e4, Ko = 4e3, qo = 45e3, Jo = 9e4, Yo = 18e4, Xo = 0.5, Zo = 0.5, Qo = 0.45, $o = (e2) => 1 + Qo * Math.max(0, e2 - 1), Y = { normal: { hp: 1, atk: 1, loot: 1, minLevel: 0 }, hard: { hp: 1.8, atk: 1.5, loot: 1.3, minLevel: 20 }, hell: { hp: 3, atk: 2.2, loot: 1.7, minLevel: 27 } }, es = (e2) => typeof e2 == `string` && Object.hasOwn(Y, e2), ts = { hp: Y.hard.hp, atk: Y.hard.atk, loot: Y.hard.loot }, ns = (e2, t2 = `normal`) => {
  let n2 = Y[t2], r2 = e2.of ? ts : { hp: 1, atk: 1, loot: 1 };
  return { hp: n2.hp * r2.hp, atk: n2.atk * r2.atk, loot: n2.loot * r2.loot };
}, rs = (e2, t2 = `normal`) => Math.max(e2.minLevel, Y[t2].minLevel), is = (e2, t2) => e2.scale ? Math.min(e2.scale[1], Math.max(e2.scale[0], t2)) : e2.tower ? Math.max(e2.minLevel, t2) : 0, as = `tinhTru`, os = 2.5, ss = 3.5, cs = 4e-3;
function ls(e2, t2) {
  let n2 = e2.reduce((e3, t3) => e3 + t3[0], 0) / e2.length, r2 = e2.reduce((e3, t3) => e3 + t3[1], 0) / e2.length, [i2, a2] = e2[t2], o2 = i2 - n2, s2 = a2 - r2;
  return Math.abs(o2) >= Math.abs(s2) ? o2 < 0 ? `w` : `e` : s2 < 0 ? `n` : `s`;
}
var us = 3.5, ds = 4e3, fs = 7e3, ps = 2500, ms = 0.5, hs = 9e3, gs = 0.25, _s = `tinhToa`, vs = 1.2, ys = 4e-3, bs = (e2) => e2.reduce((t2, n2, r2) => r2 ? t2 + Math.hypot(n2[0] - e2[r2 - 1][0], n2[1] - e2[r2 - 1][1]) : 0, 0);
function xs(e2, t2) {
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
var X = (e2) => e2.kills ?? w.vault, Ss = (e2) => e2.guild ? `gboss` : e2.own ?? `vault`, Cs = { map: `lacPhong`, x: 26.5, y: 27.5 }, ws = [`attack`, `guard`, `heal`], Ts = { attack: 0.08, guard: 0.08, heal: 0.2 }, Es = 45e3, Ds = 0.3, Os = { 2: { chance: 0, low: 2, high: 2, ember: 0, kills: 40 }, 4: { chance: 0.3, low: 2, high: 3, ember: 1, kills: 60 }, 5: { chance: 0.15, low: 3, high: 4, ember: 2, kills: 100 } }, ks = (e2, t2, n2 = Date.now()) => e2.vaults?.day === b(n2) ? e2.vaults.runs[t2.id] ?? 0 : 0, As = (e2, t2, n2 = Date.now(), r2 = 0) => Math.max(0, t2.dailyRuns + r2 - ks(e2, t2, n2)), js = (e2, t2, n2 = 0, r2 = `normal`) => {
  let i2 = Ms(e2, t2, r2), a2 = e2.reward;
  return [...ol(a2).map((e3) => ({ id: e3.id, qty: i2 === 1 ? e3.qty : Math.ceil(e3.qty * i2) })), ...a2.length ? [{ id: `onKiemThach`, qty: 1 }] : []];
}, Ms = (e2, t2, n2 = `normal`) => (t2 >= e2.timeMs * 0.5 ? 1.5 : 1) * ns(e2, n2).loot, Ns = (e2, t2, n2 = 0) => n2 ? Math.min(t2, n2) : t2, Ps = (e2, t2, n2 = 0) => me(Ns(e2, t2, n2), X(e2)), Fs = (e2, t2) => t2 * Math.round(15 * X(e2) / w.vault);
function Is(e2, t2, n2, r2) {
  let i2 = Ns(e2, t2, is(e2, t2)), a2 = Ss(e2), o2 = r2 ? 0.5 : 1;
  return { items: sl(a2, js(e2, 0, i2)).flatMap((e3) => {
    let t3 = Math.floor(e3.qty * n2 * o2);
    return t3 ? [{ id: e3.id, qty: t3 }] : [];
  }), tuVi: Math.floor(n2 * Ae(i2, X(e2)) * o2), drops: { act: a2, level: i2, kills: Math.floor(n2 * X(e2) * o2) } };
}
var Ls = 1.068, Rs = 5e5, zs = 1e8, Bs = (e2, t2) => Rs * Ls ** (t2 - 98) * (zs / Rs) ** ((e2 - 1) / 9), Vs = (e2, t2 = 98) => Math.round(Bs(Math.min(10, Math.max(1, e2)), t2)), Hs = 2.4, Us = (e2) => 2 ** ((Math.min(e2, 98) - 98) / 12), Ws = 1.5, Gs = (e2) => e2.nv ? ((60 + 12 * e2.level) * Ks(e2.boss, e2.nv) - 60) / 12 : e2.level, Ks = (e2, t2) => Bs(e2 ? Math.min(t2, 4) : t2, 98) / 1e6, qs = /* @__PURE__ */ new Map();
function Js(e2, t2) {
  let n2 = `${e2.id}#${t2}`, r2 = qs.get(n2);
  if (r2) return r2;
  let i2 = Ks(e2.boss, t2), a2 = e2.boss ? 10 : Hs, o2 = e2.boss ? 2 : e2.elite ? Ws : 45 * Us(e2.level), s2 = { ...e2, nv: t2, hp: Math.round(e2.hp * a2 * i2), atk: Math.round(e2.atk * o2 * i2), tuVi: Math.round(e2.tuVi * 6), linhThach: [Math.round(e2.linhThach[0] * 6), Math.round(e2.linhThach[1] * 6)] };
  return qs.set(n2, s2), s2;
}
var Ys = 0.6, Xs = { tier: 4, p: 1 / 4300 }, Zs = (e2) => 1 + 9 * Math.log(e2 / 1e6) / Math.log(100), Qs = Xs.p * Ys ** -(10 - Zs(Vs(Xs.tier))), $s = Qs * 10, ec = [[$t, 0.02], [Ln, 0.04], [hn, 0.015], [pn, 0.01]];
function tc(e2) {
  if (!e2.nv) return [];
  let t2 = (e2.boss ? cn : Ys) ** (10 - Zs(Vs(e2.nv, e2.level)));
  return e2.boss ? ec.map(([e3, n2]) => [e3, n2 * t2]) : [[$t, (e2.elite ? $s : Qs) * t2]];
}
var nc = (e2, t2, n2 = 98) => t2 >= 10 && n2 >= 98 || e2 <= Math.round(Bs(t2 + 1, n2));
function rc(e2, t2, n2) {
  let r2 = 0, i2 = 1 / 0;
  for (let a2 of e2.spawns) {
    if (!a2.nv) continue;
    let e3 = Math.max(a2.x - t2, 0, t2 - a2.x - a2.w), o2 = Math.max(a2.y - n2, 0, n2 - a2.y - a2.h), s2 = e3 * e3 + o2 * o2;
    s2 < i2 && (i2 = s2, r2 = a2.nv);
  }
  return r2;
}
var ic = { arena: { step: 20, max: 100, khoa: 1 }, vault: { step: 60, max: 300, khoa: 0 }, jade: { step: 10, max: 20, khoa: 1, cap: 2 } }, ac = (e2) => e2 === `arena` ? ic.arena : e2 === `jade` ? ic.jade : e2.startsWith(`vault:`) ? ic.vault : void 0, oc = (e2, t2, n2) => e2.uses?.day === b(n2) ? e2.uses.n[t2] ?? 0 : 0, sc = (e2, t2) => {
  let n2 = ac(e2);
  return Math.min(n2.max, n2.step * (Math.max(0, t2) + 1));
}, cc = (e2, t2) => t2 < (ac(e2)?.khoa ?? 0), lc = 1e3, uc = [{ mult: 0.85, dpts: -60 }, { mult: 1, dpts: 0 }, { mult: 1.15, dpts: 60 }], dc = Date.UTC(2026, 0, 5);
function fc(e2) {
  let t2 = Math.floor((Date.parse(e2.slice(1)) - dc) / 6048e5), n2 = (t2 % 4 + 4) % 4;
  return { id: `S${Math.floor(t2 / 4)}`, week: n2 + 1 };
}
function pc(e2, t2) {
  let n2 = e2?.ss && e2.ss === fc(t2).id ? Math.max(0, (e2.sb ?? 0) - 1) : 0;
  return { pts: Math.max(lc, Z[n2].min), keep: n2 };
}
function mc(e2, t2) {
  let n2 = e2.arena, r2 = mn(t2), i2 = b(t2), a2 = fc(r2), o2 = n2?.wk === r2 ? n2.pts : pc(n2, r2).pts, s2 = n2?.day === i2 ? n2.used : 0;
  return { pts: o2, used: s2, left: Math.max(0, 5 + oc(e2, `arena`, t2) - s2), win: n2?.wk === r2 ? n2.win : 0, lose: n2?.wk === r2 ? n2.lose : 0, tier: n2?.wk === r2 ? n2.tier ?? 0 : pc(n2, r2).keep, season: { week: a2.week, best: n2?.ss === a2.id ? n2.sb ?? 0 : 0 } };
}
function hc(e2, t2) {
  let n2 = mn(t2), r2 = b(t2), i2 = fc(n2).id, a2 = e2.arena ??= { wk: n2, pts: lc, day: r2, used: 0, win: 0, lose: 0, ss: i2 };
  if (a2.wk !== n2) {
    a2.last = { wk: a2.wk, pts: a2.pts, ...a2.lost ? { lost: a2.lost } : {}, ...a2.won ? { won: a2.won } : {} };
    let e3 = pc(a2, n2);
    a2.ss !== i2 && (a2.ss && (a2.sb ?? 0) > 0 && (a2.sp = { s: a2.ss, t: a2.sb }), a2.ss = i2, a2.sb = 0), Object.assign(a2, { wk: n2, pts: e3.pts, win: 0, lose: 0, tier: e3.keep }), delete a2.lost, delete a2.won;
  }
  return a2.ss ??= i2, a2.day !== r2 && Object.assign(a2, { day: r2, used: 0 }), a2;
}
function gc(e2, t2, n2, r2) {
  let i2 = mn(n2), a2 = b(n2), o2 = e2.arena && e2.arena.wk > i2 ? e2.arena : hc(e2, n2), s2 = o2.wk === i2 ? o2 : o2.last?.wk === i2 ? o2.last : void 0, c2 = t2 === 0 ? `buy` : t2 > 0 ? void 0 : s2 !== o2 || o2.win + o2.lose === 0 ? `idle` : (o2.def ?? []).filter((e3) => e3.n > 0 && b(e3.at) === a2).length >= 2 ? `cap` : void 0;
  return c2 && (t2 = 0), s2 && (s2.pts -= t2, t2 > 0 ? s2.lost = (s2.lost ?? 0) + t2 : t2 < 0 && (s2.won = (s2.won ?? 0) - t2)), r2 && (o2.def = [{ ...r2, at: n2, n: s2 && t2 ? -t2 : 0, ...c2 ? { why: c2 } : {} }, ...o2.def ?? []].filter((e3, t3) => t3 < 20 || e3.n > 0 && b(e3.at) === a2)), o2;
}
function _c(e2, t2) {
  if (!t2 || !t2.lost && !t2.won && !t2.last?.lost && !t2.last?.won && !t2.def) return e2;
  if (!e2) return structuredClone(t2);
  let n2 = (e3, t3) => {
    if (t3?.wk !== e3.wk) return e3;
    let n3 = Math.max(0, (t3.lost ?? 0) - (e3.lost ?? 0)), r3 = Math.max(0, (t3.won ?? 0) - (e3.won ?? 0));
    return n3 || r3 ? { ...e3, pts: e3.pts - n3 + r3, ...n3 ? { lost: t3.lost } : {}, ...r3 ? { won: t3.won } : {} } : e3;
  }, r2 = { wk: e2.wk, pts: e2.pts, ...e2.lost ? { lost: e2.lost } : {}, ...e2.won ? { won: e2.won } : {} }, i2 = e2.wk < t2.wk ? { ...t2, ...t2.last?.wk === e2.wk ? { last: r2 } : {} } : e2;
  return { ...n2(i2, t2), ...i2.last ? { last: n2(i2.last, t2.wk === i2.last.wk ? t2 : t2.last) } : {}, ...t2.def ? { def: t2.def } : {} };
}
function vc(e2, t2) {
  let n2 = e2.arena;
  return n2?.wk === t2 ? n2.pts : n2?.last?.wk === t2 ? n2.last.pts : 0;
}
function yc(e2, t2, n2) {
  let r2 = 1 / (1 + 10 ** ((n2 - t2) / 400)), i2 = Math.round(32 * (+!!e2 - r2));
  return e2 ? Math.max(1, i2) : Math.min(-1, i2);
}
var bc = (e2) => {
  let t2 = G(e2);
  return { name: e2.name, sect: e2.sect, gender: e2.appearance.gender, ...Wn(e2), level: ft(e2), power: Ka(e2), stats: t2, root: e2.root, ...e2.dq ? { dq: e2.dq } : {} };
};
function xc(e2, t2, n2) {
  let r2 = e2.stats, i2 = (e3) => Math.round(e3 * t2), a2 = { ...r2, maxHp: i2(r2.maxHp), patk: i2(r2.patk), matk: i2(r2.matk), def: i2(r2.def), res: i2(r2.res) };
  return { name: ``, sect: e2.sect, gender: n2 % 2 ? `nu` : `nam`, level: e2.level, power: Math.round(e2.power * t2), stats: a2, root: e2.root, bot: true };
}
var Sc = (e2) => Math.round(1100 / e2.stats.aspd), Cc = { kim: -8e-3, moc: 5e-3, thuy: 0.026, hoa: 0, tho: -0.018 };
function wc(e2) {
  if (!e2) return 1;
  let t2 = (t3) => Cc[t3] * Math.max(0, On(e2, t3) - 1) / 2, n2 = p(e2), r2 = m(e2);
  return 1 + t2(n2) + (r2 ? t2(r2) * an[Pn(n2, r2)].talent : 0);
}
function Tc(e2, t2, n2) {
  let r2 = c(n2), a2 = [e2, t2], o2 = [e2.stats.maxHp, t2.stats.maxHp], s2 = [...o2], l2 = [Math.round(r2() * Sc(e2)), Math.round(r2() * Sc(t2))], u2 = [], f2 = a2.map((e3) => ({ pvpDmgPct: e3.stats.pvpDmgPct - (Mn(e3.root).pvpDmgPct ?? 0) })), p2 = a2.map((e3) => wc(e3.root));
  for (let e3 = 0; e3 < 60 && s2[0] > 0 && s2[1] > 0; e3++) {
    let e4 = l2[0] <= l2[1] ? 0 : 1, t3 = 1 - e4, n3 = a2[e4], c2 = a2[t3], m2 = v[n3.sect].dmgType === `mag`, h2 = r2() < 0.3, g2 = _r({ level: n3.level, atk: m2 ? n3.stats.matk : n3.stats.patk, crit: n3.stats.crit, critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, root: n3.root, hit: n3.stats.hit, pen: n3.stats.pen, elemAtk: n3.stats.elemAtk }, { def: m2 ? c2.stats.res : c2.stats.def, dodge: c2.stats.dodge, dmgTakenPct: c2.stats.dmgTakenPct, element: v[c2.sect].element, critRes: c2.stats.critRes, critDmgRes: c2.stats.critDmgRes, elemRes: c2.stats.elemRes }, h2 ? 2.2 : 1, v[n3.sect].element, r2), _2 = g2.dodged ? 0 : Math.max(1, Math.round(g2.dmg * Fr({ dq: n3.dq, hp: 1, crit: d(n3.stats.crit, c2.stats.critRes), critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, level: n3.level }, { dq: c2.dq, hp: 1, def: m2 ? c2.stats.res : c2.stats.def, dmgTakenPct: c2.stats.dmgTakenPct }) * oe(f2[e4], c2.stats) * ee(n3.sect, n3.level) / ee(c2.sect, c2.level) * p2[e4] / p2[t3] * i(c2.sect, v[n3.sect].element)));
    s2[t3] = Math.max(0, s2[t3] - _2), _2 && n3.stats.lifesteal > 0 && (s2[e4] = Math.min(o2[e4], s2[e4] + Math.round(_2 * n3.stats.lifesteal))), _2 && c2.stats.reflect > 0 && (s2[e4] = Math.max(1, s2[e4] - Math.round(_2 * c2.stats.reflect))), u2.push({ t: l2[e4], by: e4, dmg: _2, crit: g2.crit, dodged: g2.dodged, skill: h2, hp: [s2[0], s2[1]] }), l2[e4] = l2[e4] + Math.round(Sc(n3) * (h2 ? 1.4 : 1));
  }
  return { win: s2[1] <= 0 || s2[0] > 0 && s2[0] / o2[0] >= s2[1] / o2[1], log: u2, hp: s2, max: o2 };
}
function Ec(e2, t2) {
  let n2 = { id: Sn.arena.token, qty: e2 ? Dn.win : Dn.lose };
  return e2 ? [n2, { id: Sn.tuyetKy.token, qty: 1 }] : [n2];
}
var Dc = [{ top: 1, items: [{ id: `lenhKiemTon`, qty: 1 }, { id: `onKiemThach`, qty: 30 }] }, { top: 10, items: [{ id: `lenhKiemHao`, qty: 1 }, { id: `onKiemThach`, qty: 18 }] }, { top: 50, items: [{ id: `lenhKiemKhach`, qty: 1 }, { id: `onKiemThach`, qty: 9 }] }], Oc = (e2) => Dc.find((t2) => e2 <= t2.top), kc = `luanKiemDai`, Ac = [21.5, 11.5], jc = 3e3, Mc = 3e4, Nc = 9e4, Pc = 5e3, Fc = 2e4, Z = [{ id: `dong`, min: 0 }, { id: `bac`, min: 1050 }, { id: `vang`, min: 1150 }, { id: `ngoc`, min: 1300 }, { id: `thien`, min: 1500 }];
function Ic(e2) {
  let t2 = 0;
  return Z.forEach((n2, r2) => {
    e2 >= n2.min && (t2 = r2);
  }), { i: t2, id: Z[t2].id, min: Z[t2].min, next: Z[t2 + 1]?.min };
}
var Lc = 0.15, Rc = (e2) => 1 + Lc * Ic(e2).i, zc = [0, 3, 5, 8, 12];
function Bc(e2) {
  let t2 = Ic(e2.pts).i, n2 = e2.tier ?? 0, r2 = [];
  for (let e3 = n2 + 1; e3 <= t2; e3++) r2.push(e3);
  return t2 > n2 && (e2.tier = t2), e2.sb = Math.max(e2.sb ?? 0, t2), r2;
}
var Vc = [{ qty: 0 }, { qty: 10 }, { qty: 20 }, { qty: 35 }, { qty: 60, title: `thienBangKiem` }], Hc = (e2) => e2 === 1 ? 60 : e2 <= 3 ? 40 : e2 <= 10 ? 20 : 0, Uc = 1.1, Wc = 0.5, Gc = 11e3;
function Kc(e2) {
  let t2 = E(e2), n2 = lt[t2 - 1], r2 = Math.min(x, (lt[t2] ?? x + 1) - 1), i2 = 0;
  for (let e3 = n2; e3 <= r2; e3++) i2 += tt(e3) / Gc;
  return { t: t2, lo: n2, hi: r2, days: Math.max(1, i2) };
}
function qc(e2) {
  let t2 = w, n2 = t2.vault * (e2 >= Y.hard.minLevel ? Y.hard.loot : 1);
  return { vault: (e2 >= 15 ? n2 * 3 : 0) + (e2 >= 53 ? n2 * 3 * ts.loot : 0), tinhKhu: e2 >= k.minLevel && An.includes(k) ? X(k) * k.dailyRuns * Y.hard.loot : 0, tinhKieu: e2 >= O.minLevel && An.includes(O) ? X(O) * O.dailyRuns * Y.hard.loot : 0, gboss: e2 >= 9 ? t2.vault : 0, tide: t2.tide[2] * 3, arena: e2 >= 9 ? t2.arena.win * 3 + t2.arena.lose * 2 : 0, war: e2 >= 9 ? t2.war.win * 1 : 0, contest: e2 >= 20 ? t2.contest * 2 : 0, siege: e2 >= 20 ? t2.siege.win * Lt : 0, thiDau: e2 >= Zn ? Xn.top8 * Qn : 0, daily: 360, boss: 900, fieldLeader: e2 >= D.minLevel ? At + D.kills * D.chestsPerDay : 0, tongVan: e2 >= Jt.minLevel ? qt : 0, worldBoss: e2 >= Ht ? Bt : 0, thuongHoi: e2 >= 15 ? t2.thuongHoi.chest : 0 };
}
var Jc = (e2) => Object.values(qc(e2)).reduce((e3, t2) => e3 + (t2 ?? 0), 0), Yc = (e2, t2, n2, r2, i2, a2) => {
  let o2 = (e3) => Math.round(i2 + (Math.min(r2, Math.max(n2, e3)) - n2) / (r2 - n2) * (a2 - i2));
  return [o2(e2), o2(t2)];
}, Xc = () => Fo.filter((e2) => !e2.bt && !e2.skillAt), Zc = /* @__PURE__ */ new Map();
function Qc(e2, t2) {
  let n2 = `${e2}|${t2 ?? ``}`, r2 = Zc.get(n2);
  if (r2) return r2;
  let { t: i2, lo: a2, hi: o2, days: s2 } = Kc(e2), c2 = Tn(i2, 15, true), l2 = {}, u2 = (e3, t3) => {
    t3 > 0 && (l2[e3] = (l2[e3] ?? 0) + t3 / s2);
  };
  u2(`hoPhuThach`, 6 * c2.wards), u2(`cuongHoaThach`, 6 * c2.stones), o2 >= In.minLevel && u2(`honNguyenThach`, 6 * en(i2, 10).stones / 2);
  for (let e3 of Qt) for (let t3 of It(i2, e3, `thaiHu`)?.mats ?? []) t3.item === `taiTaoTinh` && u2(t3.item, t3.qty);
  let [d2, f2] = Yc(a2, o2 + 1, 15, x + 1, 1, 50), p2 = 0;
  for (let e3 = d2; e3 < f2; e3++) p2 += Vn(e3).kiemTinh;
  u2(Bn, p2);
  let [m2, h2] = Yc(a2, o2 + 1, 24, x + 1, 0, $e), ee2 = 0;
  for (let e3 = m2; e3 < h2; e3++) ee2 += ye(e3).yeuHuyet;
  u2(rt, ee2), o2 >= 27 && u2(Se, 3 * s2);
  let [g2, _2] = Yc(a2, o2 + 1, 54, x + 1, 0, 150), te2 = 0;
  for (let e3 = g2; e3 < _2; e3++) te2 += kn(e3, a2).van;
  if (u2(Ue, te2), t2) {
    let e3 = 0;
    for (let t3 = vn(Ve(Math.max(0, a2 - 1)).realm); t3 < vn(Ve(o2).realm); t3++) e3 += xn(t3).phach;
    u2(jn(t2), e3);
  }
  return Zc.set(n2, l2), l2;
}
var $c = `*biTich`, el = `*thuThu`, tl = `*gem2`, nl = `*gem3`, rl = [{ act: `arena`, id: `onKiemThach`, from: 15, day: 4 }, { act: `worldBoss`, id: re, from: _.minLevel, day: 24 }, { act: `fieldLeader`, id: Ce, from: Cn.minLevel, day: 3 }, { act: `fieldLeader`, id: it, from: Cn.minLevel, day: 9e-3 }, { act: `fieldLeader`, id: tl, from: 0, day: 10 }, { act: `fieldLeader`, id: nl, from: 0, day: 0.6 }, { act: `contest`, id: vt, from: kt.minLevel, day: 18 }, { act: `contest`, id: $c, from: kt.minLevel, day: 0.36 }, { act: `tongVan`, id: `thuHonThach`, from: 0, day: 0.53 }, { act: `siege`, id: `thanTuongHon`, from: 36, day: 0.2 }, { act: `gboss`, id: `thaiSoLinhDich`, from: 27, day: 3 }, { act: `gboss`, id: wt, from: 0, day: 2 }, { act: `tide`, id: `thuNoan`, from: 0, day: 0.7 }, { act: `tide`, id: el, from: 0, day: 0.4 }, { act: `tide`, id: `thuLinhChau`, from: 0, day: 2 }, { act: `tongVan`, id: `boiLinhDan`, from: 0, day: 3 }, { act: `tinhKhu`, id: Je, from: k.minLevel, day: Te.stone }, { act: `tinhKieu`, id: Ne, from: O.minLevel, day: Fe.dang }, { act: `fieldLeader`, id: mt, from: 63, day: Te.van }, { act: `tide`, id: Ke, from: 54, day: 2 }, ...Ie.map((e2) => ({ act: Gt(Ye(e2.el, 3))[0], id: Ye(e2.el, 3), from: 50, day: 0.07 }))];
function il(e2, t2) {
  let n2 = {}, r2 = (e3, t3, r3) => {
    if (r3 > 0) {
      let i2 = n2[e3] ??= {};
      i2[t3] = (i2[t3] ?? 0) + r3;
    }
  };
  for (let [n3, i2] of Object.entries(Qc(e2, t2))) {
    let e3 = Gt(n3), t3 = e3.find((e4) => e4 !== `daily`) ?? e3[0];
    t3 && r2(t3, n3, i2 * Uc);
  }
  for (let e3 of Xc()) for (let t3 of e3.mats) r2(`daily`, t3.item, t3.qty * 6 * Uc);
  for (let t3 of rl) e2 >= t3.from && r2(t3.act, t3.id, t3.day);
  return r2(`fieldLeader`, Ye(t2 ?? Fl(e2).element, 1), Jc(e2) * Yn * yn.normal + Tl * on), n2;
}
var al = /* @__PURE__ */ new Set([`hoPhuThach`, `honNguyenThach`, `cuongHoaThach`, Dt, Bn, rt, Se, Ue]), Q = (e2) => al.has(e2) || e2.startsWith(`tinhPhach_`), ol = (e2) => e2.filter((e3) => !Q(e3.id)), sl = (e2, t2) => t2.filter((t3) => !Q(t3.id) && St(e2, t3.id)), cl = (e2) => Math.min(1, 8 / Kc(e2).days);
function ll(e2, t2, n2) {
  let r2 = cl(t2);
  return e2.map((e3) => Q(e3.id) && r2 < 1 ? { ...e3, qty: Math.floor(e3.qty * r2) + +(n2() < e3.qty * r2 % 1) } : e3).filter((e3) => e3.qty > 0);
}
var ul = new Set(rl.map((e2) => `${e2.act}|${e2.id}`)), dl = (e2, t2) => Q(e2) || !!t2 && ul.has(`${t2}|${e2}`) || Yt.includes(e2) || /^(gem_|biTich_|thuThu_)/.test(e2), fl = (e2) => e2.capKey === `fieldLeader` ? `fieldLeader` : e2.worldBoss ? `worldBoss` : e2.boss ? `boss` : e2.elite || e2.rare ? `field` : null, pl = (e2, t2) => !Ct.has(t2) && St(e2, t2) && !(Gt(t2).length > 0 && dl(t2, e2)), ml = (e2) => e2 === null || e2 === `boss` || e2 === `worldBoss` || e2 === `field`, hl = (e2, t2, n2, r2, i2) => gl(e2, t2, n2, r2, i2).want;
function gl(e2, t2, n2, r2, i2) {
  let a2 = /* @__PURE__ */ new Map(), o2 = qc(t2)[e2] ?? 0;
  if (n2 <= 0) return { want: a2, m: 1, own: /* @__PURE__ */ new Set() };
  if (o2 > 0) for (let [i3, s3] of Object.entries(il(t2, r2)[e2] ?? {})) a2.set(i3, (a2.get(i3) ?? 0) + n2 / o2 * s3);
  let s2 = yl[e2], c2 = s2 ? vl * _l * s2.min * (n2 / s2.kills()) : 0, l2 = bl(a2, r2), u2 = l2 > 0 && l2 < c2 ? c2 / l2 : 1, d2 = new Set(a2.keys());
  if (u2 > 1) for (let [e3, t3] of a2) a2.set(e3, t3 * u2);
  for (let e3 of Jn(i2, `exchange`)) a2.set(e3.exchange.token, (a2.get(e3.exchange.token) ?? 0) + n2 * e3.exchange.chance);
  return { want: a2, m: u2, own: d2 };
}
var _l = 0.8, vl = 1.2, yl = { vault: { min: 7, kills: () => w.vault }, gboss: { min: 8, kills: () => w.vault }, tide: { min: 20, kills: () => w.tide[2] }, arena: { min: 1.5, kills: () => w.arena.win }, war: { min: 20, kills: () => w.war.win }, contest: { min: Math.max(...Pt.map(Et)), kills: () => Tt(1) }, siege: { min: 30, kills: () => w.siege.win }, tongVan: { min: 17, kills: () => qt }, fieldLeader: { min: 5, kills: () => D.kills }, worldBoss: { min: 10, kills: () => Wt.ranks[0][1] }, thuongHoi: { min: 30, kills: () => w.thuongHoi.chest } }, bl = (e2, t2) => [...e2].reduce((e3, [n2, r2]) => e3 + Kn({ items: [{ id: $(n2, () => 0, t2), qty: 1 }] }) * r2, 0);
function $(e2, t2, n2) {
  let r2 = (e3) => e3[Math.floor(t2() * e3.length)];
  if (e2 === $c) {
    let e3 = ge.filter((e4) => !n2 || e4.el === n2);
    return Me(r2(e3.length ? e3 : ge).id);
  }
  return e2 === el ? De(r2(et).id) : e2 === tl || e2 === nl ? Ye(r2(ve).el, e2 === tl ? 2 : 3) : e2;
}
function xl(e2, t2, n2, r2, i2, a2 = Date.now()) {
  let o2 = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Map(), c2 = [], l2 = (e3) => Math.floor(e3) + +(r2() < e3 % 1), { want: u2, m: d2, own: f2 } = gl(e2, t2, n2, i2, a2), p2 = (e3, t3) => {
    if (t3 <= 0) return;
    let n3 = $(e3, r2, i2), a3 = d2 > 1 && f2.has(e3) ? t3 - Math.min(t3, l2(t3 / d2)) : 0;
    t3 > a3 && o2.set(n3, (o2.get(n3) ?? 0) + t3 - a3), a3 && s2.set(n3, (s2.get(n3) ?? 0) + a3);
  };
  for (let [t3, n3] of u2) {
    if (e2 === `daily` && Yt.includes(t3)) {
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
var Sl = (e2, t2, n2, r2) => [...hl(e2, t2, n2, r2, 0)].filter(([, e3]) => e3 >= 0.1).map(([e3, t3]) => ({ id: $(e3, () => 0, r2), qty: Math.max(1, Math.round(t3)), ...t3 < 1 ? { p: t3 } : {} }));
function Cl(e2, t2, n2) {
  let r2 = e2 === `daoHoa` ? void 0 : yl[e2];
  if (!r2 || !Nt.has(e2)) return null;
  let i2 = n2 ? jt[n2].tuViMult ?? 1 : 1, a2 = n2 ? Et(n2) : r2.min, o2 = e2 === `thuongHoi` ? w.thuongHoi.step * 10 * q.reduce((e3, t3) => e3 + t3.pct / 100 * t3.k, 0) + r2.kills() : r2.kills(), s2 = Ae(t2, o2) * (e2 === `war` ? he : 1) * i2, c2 = Qe(t2) * dt(t2) * a2;
  return { n: s2, x: c2 > 0 ? s2 / c2 : 0, pvp: e2 === `war` || e2 === `siege` || e2 === `contest` || e2 === `arena` };
}
function wl(e2, t2, n2 = 4) {
  let r2 = { gem_: () => $(tl, () => 0, t2), tinhPhach_: () => jn(t2 ?? `kim`), thuThu_: () => $(el, () => 0), biTich_: () => $($c, () => 0, t2) }, i2 = e2 === `daoHoa` ? [] : [...Zt[e2], ...Vt.filter(([t3, n3]) => n3 === e2 && r2[t3]).map(([e3]) => r2[e3]())];
  return { items: [...new Set(i2)].slice(0, n2), tuVi: Nt.has(e2), gear: e2 === `boss` || e2 === `worldBoss` };
}
var Tl = 8e3, El = null, Dl = null, Ol = () => Dl ??= new Set(ut.filter((e2) => !e2.vault && !e2.war && !e2.instanced && e2.hoangLang === void 0 && !e2.contest).flatMap((e2) => e2.spawns.map((e3) => e3.monster))), kl = () => El ??= Object.values(T).filter((e2) => Ol().has(e2.id) && !e2.boss && !e2.elite && !e2.rare && !e2.champ).sort((e2, t2) => e2.level - t2.level), Al = (e2) => Ol().has(e2), jl = (e2) => !!e2.boss && !!e2.worldBoss && E(e2.level) >= 10, Ml = (e2) => jl(e2) ? zn([[pn, gn]], E(e2.level))[0][1] : 0, Nl = (e2) => e2.nv ? tc(e2) : !e2.boss || E(e2.level) < 10 ? [] : zn(e2.worldBoss ? un.world : Al(e2.id) ? un.field : [], E(e2.level)), Pl = (e2) => kl().some((t2) => t2.id === e2 || t2.id === T[e2]?.base), Fl = (e2) => {
  let t2 = kl(), n2 = t2[0];
  for (let r2 of t2) if (r2.level <= e2) n2 = r2;
  else break;
  return n2;
}, Il = (e2) => {
  let t2 = Fl(e2);
  return (t2.linhThach[0] + t2.linhThach[1]) / 2;
}, Ll = (e2, t2) => Math.round(e2.h * 500 * Il(t2));
export { Ec as $, or as $a, di as $i, ho as $n, ua as $r, as as $t, ll as A, Cr as Aa, Oi as Ai, Wo as An, Na as Ar, Us as At, Fc as B, Fr as Ba, Xi as Bi, xo as Bn, _a as Br, gs as Bt, Pl as C, zr as Ca, oa as Ci, js as Cn, La as Cr, $s as Ct, il as D, Er as Da, Li as Di, Is as Dn, Ja as Dr, Qs as Dt, fl as E, Ar as Ea, zi as Ei, ks as En, G as Er, Ls as Et, Ml as F, Rr as Fa, Ri as Fi, Fo as Fn, Ya as Fr, Js as Ft, lc as G, br as Ga, wi as Gi, bo as Gn, Aa as Gr, Ts as Gt, kc as H, Pr as Ha, xi as Hi, yo as Hn, qa as Hr, ps as Ht, uc as I, Dr as Ia, Yi as Ii, Io as In, Ka as Ir, fs as It, Lc as J, M as Ja, Xr as Ji, Oo as Jn, xa as Jr, Es as Jt, Z as K, _r as Ka, Ci as Ki, To as Kn, ja as Kr, ws as Kt, Pc as L, U as La, Ki as Li, Ho as Ln, ba as Lr, ds as Lt, Nl as M, Or as Ma, na as Mi, Ro as Mn, Ca as Mr, Vs as Mt, Kc as N, Br as Na, ia as Ni, Bo as Nn, Ta as Nr, nc as Nt, sl as O, Sr as Oa, Ui as Oi, Fs as On, Wa as Or, zs as Ot, ol as P, Vr as Pa, Ji as Pi, Vo as Pn, Xa as Pr, tc as Pt, yc as Q, tr as Qa, W as Qi, So as Qn, da as Qr, _s as Qt, Nc as R, xr as Ra, Zi as Ri, zo as Rn, Fa as Rr, ms as Rt, Ll as S, vr as Sa, Ai as Si, $o as Sn, ga as Sr, Ws as St, pl as T, jr as Ta, ki as Ti, As as Tn, Za as Tr, Hs as Tt, jc as U, Lr as Ua, Si as Ui, Ao as Un, ka as Ur, os as Ut, Mc as V, kr as Va, ta as Vi, q as Vn, za as Vr, us as Vt, Vc as W, yr as Wa, Ti as Wi, ko as Wn, Ma as Wr, ts as Wt, Cc as X, mr as Xa, qr as Xi, wo as Xn, Qa as Xr, cs as Xt, Dc as Y, $n as Ya, ri as Yi, jo as Yn, Ea as Yr, Ds as Yt, gc as Z, nr as Za, Kr as Zi, Co as Zn, Ba as Zr, ss as Zt, hl as _, Wr as _a, $i as _i, X as _n, fo as _r, sc as _t, Gc as a, Hr as aa, ma as ai, Xo as an, er as ao, vo as ar, mc as at, dl as b, bi as ba, Ei as bi, ns as bn, Ra as br, Rs as bt, qc as c, _i as ca, Ii as ci, Qo as cn, _o as cr, xc as ct, Cl as d, vi as da, ea as di, Ko as dn, eo as dr, wc as dt, yi as ea, la as ei, ys as en, ar as eo, ro as er, hc as et, xl as f, mi as fa, Vi as fi, es as fn, io as fr, Tc as ft, Qc as g, pi as ga, Hi as gi, rs as gn, co as gr, cc as gt, Q as h, hi as ha, Gi as hi, ls as hn, K as hr, ac as ht, Wc as i, si as ia, pa as ii, Zo as in, hr as io, uo as ir, Bc as it, bl as j, H as ja, ra as ji, Uo as jn, Ga as jr, Gs as jt, cl as k, Tr as ka, ji as ki, Ps as kn, Ha as kr, rc as kt, Jc as l, ni as la, aa as li, Go as ln, no as lr, bc as lt, jl as m, ii as ma, Fi as mi, bs as mn, so as mr, ic as mt, vl as n, fi as na, fa as ni, Y as nn, dr as no, ao as nr, Ic as nt, _l as o, Ur as oa, Ni as oi, Cs as on, pr as oo, go as or, vc as ot, Sl as p, Yr as pa, qi as pi, xs as pn, lo as pr, Hc as pt, zc as q, V as qa, ti as qi, Do as qn, Va as qr, Os as qt, yl as r, gi as ra, ha as ri, qo as rn, ur as ro, $a as rr, Rc as rt, Tl as s, li as sa, Mi as si, Jo as sn, sr as so, po as sr, Oc as st, Uc as t, Zr as ta, ca as ti, vs as tn, fr as to, oo as tr, fc as tt, wl as u, ui as ua, Qi as ui, Yo as un, to as ur, _c as ut, Il as v, ei as va, Di as vi, Ns as vn, mo as vr, oc as vt, Al as w, wr as wa, sa as wi, is as wn, Pa as wr, Ys as wt, ml as x, Mr as xa, Wi as xi, Ss as xn, Da as xr, ec as xt, Fl as y, $r as ya, Pi as yi, Ms as yn, Oa as yr, Xs as yt, Ac as z, Ir as za, Bi as zi, Lo as zn, Ia as zr, hs as zt };
