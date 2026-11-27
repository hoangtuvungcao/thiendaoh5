// Thiên Kiếp Lục — src/game/data/activityDrops.v3.js
import { A as e, D as t, E as n, Kt as r, Ot as i, Vt as a, Wt as o, Z as s, _n as c, _t as l, a as u, bt as d, dt as f, ht as p, kt as m, mt as h, n as g, rt as ee, sn as te, t as ne, un as re, w as ie, wt as _, xt as v, yt as ae } from "./nguyenThan.js";
import { $p as oe, Bd as se, Bu as ce, Cd as le, Df as ue, Ft as de, Hp as fe, Hu as pe, It as me, Jr as he, Ld as ge, Mi as _e, Mu as ve, Od as ye, Ph as be, Pp as xe, Qc as Se, Qt as Ce, Rg as we, Rp as Te, Rt as Ee, Sh as De, Td as Oe, Th as ke, Tt as y, Us as b, Ut as Ae, Uu as je, Wt as Me, Xt as Ne, Xu as Pe, Yh as Fe, Zt as Ie, Zu as Le, _d as Re, _f as ze, a as Be, ao as Ve, bh as He, dh as x, eg as S, em as Ue, en as We, gd as Ge, gf as Ke, hc as qe, hf as Je, ji as Ye, ka as C, kd as Xe, kf as Ze, kh as Qe, ku as $e, ld as et, ln as tt, m as w, no as nt, qh as rt, qu as it, r as at, rd as ot, rp as st, t as ct, un as lt, up as ut, va as dt, vd as ft, vf as pt, vn as mt, vt as T, wf as ht, wh as gt, xd as _t, xh as vt, yf as yt, zg as bt } from "./maps.v3.js";
import { Co as xt, F as St, Fn as Ct, Io as wt, Ji as Tt, Po as Et, R as Dt, Rn as Ot, Sr as kt, Vi as At, Wi as jt, Wt as Mt, Yi as Nt, Zi as Pt, at as Ft, ba as It, ct as Lt, fo as Rt, ft as zt, go as Bt, jr as Vt, ki as Ht, ko as Ut, mi as Wt, mo as Gt, po as Kt, r as qt, t as Jt, vo as Yt, wo as Xt, yo as Zt, zi as Qt } from "./tongVan.v3.js";
import { $l as $t, Br as en, Cn as tn, Fo as nn, Ga as rn, Hl as E, Hn as an, Hs as on, Jl as sn, Lo as cn, No as ln, Ol as un, Os as dn, Pn as fn, Rn as pn, Tn as mn, Ur as hn, Vc as gn, Vn as _n, Wl as D, Wo as vn, Xl as yn, Zl as bn, bn as xn, es as Sn, go as Cn, jo as wn, ko as Tn, qa as En, ro as Dn, ru as On, to as kn, tr as An, wo as jn, wr as Mn, xi as Nn, zc as Pn, zn as Fn, zs as In } from "../core/preloadHelper.v2.js";
import { On as Ln, nt as Rn, qn as zn } from "./companion.v4.js";
import { Nt as Bn, Vn, at as Hn, er as Un, ur as Wn, yr as Gn } from "./liveops.v3.js";
import { l as Kn } from "./farm.v5.js";
import { a as qn, c as Jn, u as Yn } from "./thiDau.v3.js";
var Xn = [`sat`, `ho`, `thuat`], Zn = [0, 0, 5, 15, 30, 45], Qn = [0, 1, 5, 10, 15, 20], $n = [0, 1, 4, 5, 10, 10], er = (e2, t2, n2, r2) => ({ on: e2, chance: t2, icd: n2, ...r2 }), tr = { sat: 0, ho: 120, thuat: 240 }, O = (e2, t2, n2) => [tr[e2] + t2, n2], k = [0, 13.5, 22, 30, 37, 44], A = [{ id: `root`, icon: `yin-yang`, kind: `root`, ring: 0, at: [0, 0], max: 0 }, ...[0, 1, 2, 3, 4, 5].map((e2) => ({ id: `core${e2}`, icon: ``, kind: `core`, ring: 1, at: [30 + e2 * 60, k[1]], max: 5, req: [`root`] })), { id: `satY`, icon: `tpg-satY`, kind: `minor`, branch: `sat`, ring: 1, at: O(`sat`, 0, k[2]), max: 8, req: [`root`], per: { atkPct: 6e-3 } }, { id: `baoTam`, icon: `tpg-baoTam`, kind: `minor`, branch: `sat`, ring: 2, at: O(`sat`, -17, k[3]), max: 8, req: [`satY`], per: { crit: 3e-3 } }, { id: `tocKich`, icon: `tpg-tocKich`, kind: `minor`, branch: `sat`, ring: 2, at: O(`sat`, 17, k[3]), max: 5, req: [`satY`], per: { aspdPct: 75e-4 } }, { id: `cuongKich`, icon: `tpg-cuongKich`, kind: `minor`, branch: `sat`, ring: 3, at: O(`sat`, 0, k[4] - 1.5), max: 8, any: [`baoTam`, `tocKich`], per: { critDmg: 0.0125 } }, { id: `tuyetSat`, icon: `tpg-tuyetSat`, kind: `notable`, branch: `sat`, ring: 3, at: O(`sat`, -33, k[4] + 2), max: 1, req: [`baoTam`], skill: { when: `single`, power: 1.06 } }, { id: `baoLiet`, icon: `tpg-baoLiet`, kind: `notable`, branch: `sat`, ring: 3, at: O(`sat`, 33, k[4] + 2), max: 1, req: [`tocKich`], skill: { when: `aoe`, power: 1.05, area: 1.1 } }, { id: `doanHon`, icon: `tpg-doanHon`, kind: `notable`, branch: `sat`, ring: 4, at: O(`sat`, -16, k[5]), max: 1, req: [`tuyetSat`, `cuongKich`], skill: { when: `single`, execute: { below: 0.3, mult: 1.25 } } }, { id: `huyetAn`, icon: `tpg-huyetAn`, kind: `notable`, branch: `sat`, ring: 4, at: O(`sat`, 16, k[5]), max: 1, req: [`baoLiet`, `cuongKich`], proc: er(`crit`, 1, 0, { effect: { id: `satTam`, to: `self`, durationMs: 6e3 }, desc: `Bạo kích: +1 tầng Sát Tâm (tối đa 5, 6 giây) — mỗi tầng sát thương +1%.` }) }, { id: `satDao`, icon: `tp-sat-dao`, kind: `key`, branch: `sat`, ring: 5, at: O(`sat`, 0, k[5] + 4), max: 1, any: [`doanHon`, `huyetAn`], mods: { critDmg: 0.25, dmgTakenPct: 0.15 } }, { id: `kimThan`, icon: `tpg-kimThan`, kind: `minor`, branch: `ho`, ring: 1, at: O(`ho`, 0, k[2]), max: 8, req: [`root`], per: { maxHpPct: 75e-4 } }, { id: `thietBich`, icon: `tpg-thietBich`, kind: `minor`, branch: `ho`, ring: 2, at: O(`ho`, -17, k[3]), max: 8, req: [`kimThan`], per: { defPct: 75e-4, resPct: 75e-4 } }, { id: `hoiXuan`, icon: `tpg-hoiXuan`, kind: `minor`, branch: `ho`, ring: 2, at: O(`ho`, 17, k[3]), max: 8, req: [`kimThan`], per: { healPct: 0.0125 } }, { id: `hapHuyet`, icon: `tpg-hapHuyet`, kind: `minor`, branch: `ho`, ring: 3, at: O(`ho`, 0, k[4] - 1.5), max: 5, any: [`thietBich`, `hoiXuan`], per: { lifesteal: 5e-3 } }, { id: `hoThe`, icon: `tpg-hoThe`, kind: `notable`, branch: `ho`, ring: 3, at: O(`ho`, -33, k[4] + 2), max: 1, req: [`thietBich`], proc: er(`hurt`, 1, 12e3, { effect: { id: `shield`, to: `self`, durationMs: 5e3, shieldPct: 0.06 }, desc: `Bị đánh: dựng khiên 6% khí huyết (5 giây, mỗi 12 giây một lần).` }) }, { id: `phanChan`, icon: `tpg-phanChan`, kind: `notable`, branch: `ho`, ring: 3, at: O(`ho`, 33, k[4] + 2), max: 1, req: [`hoiXuan`], mods: { reflect: 0.05 } }, { id: `batKhuat`, icon: `tpg-batKhuat`, kind: `notable`, branch: `ho`, ring: 4, at: O(`ho`, -16, k[5]), max: 1, req: [`hoThe`, `hapHuyet`], lowHp: true, mods: { dmgTakenPct: -0.15 } }, { id: `hoMenh`, icon: `tpg-hoMenh`, kind: `notable`, branch: `ho`, ring: 4, at: O(`ho`, 16, k[5]), max: 1, req: [`phanChan`, `hapHuyet`], proc: er(`hurt`, 0.15, 6e3, { heal: 0.03, desc: `Bị đánh: 15% hồi 3% khí huyết (mỗi 6 giây tối đa một lần).` }) }, { id: `hoDao`, icon: `tp-ho-dao`, kind: `key`, branch: `ho`, ring: 5, at: O(`ho`, 0, k[5] + 4), max: 1, any: [`batKhuat`, `hoMenh`], mods: { dmgTakenPct: -0.2, dmgPct: -0.1 } }, { id: `linhHai`, icon: `tpg-linhHai`, kind: `minor`, branch: `thuat`, ring: 1, at: O(`thuat`, 0, k[2]), max: 8, req: [`root`], per: { maxMpPct: 0.01, dmgPct: 2e-3 } }, { id: `ngungThan`, icon: `tpg-ngungThan`, kind: `minor`, branch: `thuat`, ring: 2, at: O(`thuat`, -17, k[3]), max: 8, req: [`linhHai`], per: { cdr: 4e-3 } }, { id: `thanPhap`, icon: `tpg-thanPhap`, kind: `minor`, branch: `thuat`, ring: 2, at: O(`thuat`, 17, k[3]), max: 8, req: [`linhHai`], per: { dodge: 25e-4 } }, { id: `thanToc`, icon: `tpg-thanToc`, kind: `minor`, branch: `thuat`, ring: 3, at: O(`thuat`, 0, k[4] - 1.5), max: 5, any: [`ngungThan`, `thanPhap`], per: { speedPct: 0.01 } }, { id: `tranHon`, icon: `tpg-tranHon`, kind: `notable`, branch: `thuat`, ring: 3, at: O(`thuat`, -33, k[4] + 2), max: 1, req: [`ngungThan`], skill: { when: `cc`, ccDur: 1.25 } }, { id: `trienMien`, icon: `tpg-trienMien`, kind: `notable`, branch: `thuat`, ring: 3, at: O(`thuat`, 33, k[4] + 2), max: 1, req: [`thanPhap`], skill: { when: `dot`, dotDur: 1.3 } }, { id: `khoiLoi`, icon: `tpg-khoiLoi`, kind: `notable`, branch: `thuat`, ring: 4, at: O(`thuat`, -16, k[5]), max: 1, req: [`tranHon`, `thanToc`], skill: { when: `summon`, power: 1.1, summonDur: 1.3 } }, { id: `huyenDieu`, icon: `tpg-huyenDieu`, kind: `notable`, branch: `thuat`, ring: 4, at: O(`thuat`, 16, k[5]), max: 1, req: [`trienMien`, `thanToc`], skill: { when: `ult`, cd: 0.85 } }, { id: `thuatDao`, icon: `tp-thuat-dao`, kind: `key`, branch: `thuat`, ring: 5, at: O(`thuat`, 0, k[5] + 4), max: 1, any: [`khoiLoi`, `huyenDieu`], skill: { when: `all`, cd: 0.8, mp: 1.4, paidPower: 1.08 } }, { id: `phaQuan`, icon: `tpg-phaQuan`, kind: `minor`, branch: `sat`, ring: 2, at: O(`sat`, -45, 28), max: 8, req: [`satY`], per: { pen: 5e-3 } }, { id: `chuanTam`, icon: `tpg-chuanTam`, kind: `minor`, branch: `sat`, ring: 2, at: O(`sat`, 45, 28), max: 8, req: [`satY`], per: { hit: 6e-3 } }, { id: `kimCuong`, icon: `tpg-kimCuong`, kind: `minor`, branch: `ho`, ring: 2, at: O(`ho`, -45, 28), max: 8, req: [`kimThan`], per: { critRes: 2e-3, critDmgRes: 4e-3 } }, { id: `dieuThu`, icon: `tpg-dieuThu`, kind: `minor`, branch: `ho`, ring: 2, at: O(`ho`, 45, 28), max: 8, req: [`kimThan`], per: { healOut: 0.0125 } }, { id: `dinhTam`, icon: `tpg-dinhTam`, kind: `minor`, branch: `thuat`, ring: 2, at: O(`thuat`, -45, 28), max: 8, req: [`linhHai`], per: { effRes: 5e-3, elemRes: 3e-3 } }, { id: `nguHanh`, icon: `tpg-nguHanh`, kind: `minor`, branch: `thuat`, ring: 2, at: O(`thuat`, 45, 28), max: 8, req: [`linhHai`], per: { effHit: 8e-3, dotPct: 8e-3, elemAtk: 3e-3 } }, { id: `huyetChien`, icon: `tpg-huyetChien`, kind: `bridge`, bridge: [`sat`, `ho`], ring: 4, at: [60, k[4] + 4.5], max: 1, proc: er(`crit`, 1, 1500, { heal: 0.02, desc: `Bạo kích: hồi 2% khí huyết (mỗi 1,5 giây tối đa một lần).` }) }, { id: `tinhTam`, icon: `tpg-tinhTam`, kind: `bridge`, bridge: [`ho`, `thuat`], ring: 4, at: [180, k[4] + 4.5], max: 1, mpGuard: 0.15 }, { id: `lienHoan`, icon: `tpg-lienHoan`, kind: `bridge`, bridge: [`thuat`, `sat`], ring: 4, at: [300, k[4] + 4.5], max: 1, skill: { when: `multi`, power: 1.05 } }], j = Object.fromEntries(A.map((e2) => [e2.id, e2])), nr = A.filter((e2) => e2.kind === `key`).map((e2) => e2.id), rr = (e2) => typeof e2 == `string` && Object.hasOwn(j, e2) && e2 !== `root`, M = [[`core0`, 3], [`core1`, 3], [`core2`, 3]], N = [[`core3`, 3], [`core4`, 3], [`core5`, 3], [`core0`, 5], [`core1`, 5], [`core2`, 5], [`core3`, 5], [`core4`, 5], [`core5`, 5]], P = [[`satY`, 8], [`baoTam`, 8], [`cuongKich`, 8], [`tuyetSat`, 1], [`doanHon`, 1], [`satDao`, 1]], F = [[`satY`, 8], [`tocKich`, 5], [`cuongKich`, 4], [`baoLiet`, 1], [`huyetAn`, 1]], I = [[`kimThan`, 8], [`thietBich`, 8], [`hapHuyet`, 3], [`hoThe`, 1], [`batKhuat`, 1], [`hoDao`, 1]], L = [[`kimThan`, 5], [`hoiXuan`, 8], [`hapHuyet`, 5], [`phanChan`, 1], [`hoMenh`, 1]], R = [[`linhHai`, 8], [`ngungThan`, 8], [`thanToc`, 2], [`tranHon`, 1], [`khoiLoi`, 1]], ir = [[`linhHai`, 8], [`thanPhap`, 6], [`thanToc`, 2], [`trienMien`, 1], [`huyenDieu`, 1], [`thuatDao`, 1]], ar = [[`kimThan`, 8], [`satY`, 8], [`linhHai`, 8], [`thietBich`, 8], [`ngungThan`, 8], [`hoiXuan`, 8], [`baoTam`, 8], [`thanPhap`, 8], [`tocKich`, 5], [`thanToc`, 5], [`hapHuyet`, 5], [`cuongKich`, 8]], z = (...e2) => [...e2.flat(), ...ar], or = { thaiHu: { pve: z(M, P, [[`tocKich`, 5], [`baoLiet`, 1], [`huyetAn`, 1]], N), pvp: z(M, P, [[`kimThan`, 6], [`huyetChien`, 1]], N) }, tinhLien: { pve: z(M, I, [[`hoiXuan`, 4], [`phanChan`, 1], [`satY`, 6]], N), pvp: z(M, L, [[`thietBich`, 6], [`hoThe`, 1]], N) }, viemHoang: { pve: z(M, F, [[`linhHai`, 6], [`ngungThan`, 4]], N), pvp: z(M, ir, [[`satY`, 6], [`lienHoan`, 1]], N) }, uMinh: { pve: z(M, F, L, N), pvp: z(M, P.slice(0, 4), L, [[`huyetChien`, 1]], N) }, vanCo: { pve: z(M, ir, [[`satY`, 6]], N), pvp: z(M, ir.slice(0, 4), [[`ngungThan`, 6], [`tranHon`, 1]], N) }, miAnh: { pve: z(M, P, [[`tocKich`, 5]], N), pvp: z(M, P, [[`linhHai`, 4], [`thanPhap`, 6], [`lienHoan`, 1]], N) }, thienCo: { pve: z(M, R, [[`satY`, 6], [`ngungThan`, 8]], N), pvp: z(M, R, [[`kimThan`, 6], [`thietBich`, 6]], N) }, tuLa: { pve: z(M, F, [[`kimThan`, 6], [`hapHuyet`, 3]], N), pvp: z(M, F, I.slice(0, 4), [[`huyetChien`, 1]], N) }, bangTam: { pve: z(M, R.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], N), pvp: z(M, R.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], N) }, biNgan: { pve: z(M, L, [[`linhHai`, 6], [`ngungThan`, 6]], N), pvp: z(M, L, I.slice(0, 2), [[`tinhTam`, 1]], N) }, batCuc: { pve: z(M, P.slice(0, 4), [[`kimThan`, 6], [`hapHuyet`, 3]], N), pvp: z(M, P.slice(0, 4), I.slice(0, 3), [[`huyetChien`, 1]], N) }, nguThi: { pve: z(M, F, [[`linhHai`, 6], [`ngungThan`, 4]], N), pvp: z(M, R.slice(0, 4), L.slice(0, 3), [[`tinhTam`, 1]], N) }, thanhTruc: { pve: z(M, P, [[`tocKich`, 5], [`lienHoan`, 1]], N), pvp: z(M, P.slice(0, 4), [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], N) }, hacGiao: { pve: z(M, F, [[`kimThan`, 6], [`hapHuyet`, 3]], N), pvp: z(M, I.slice(0, 4), P.slice(0, 3), [[`huyetChien`, 1]], N) }, minhDuc: { pve: z(M, R.slice(0, 4), [[`satY`, 6], [`baoLiet`, 1]], N), pvp: z(M, R.slice(0, 4), [[`kimThan`, 8], [`thietBich`, 6], [`tinhTam`, 1]], N) }, thaiAm: { pve: z(M, F, [[`linhHai`, 6], [`ngungThan`, 4]], N), pvp: z(M, P, [[`kimThan`, 6], [`thanPhap`, 6], [`huyetChien`, 1]], N) } }, sr = [0, 300, 600], cr = sr.length, lr = 3e4, ur = 5e3, dr = `tayTamDan`, B = (e2, t2) => e2 / (e2 + 60 + 12 * t2), fr = (e2, t2) => e2 * (60 + 12 * t2) / (1 - e2);
function pr(e2, t2, n2, r2, i2, a2 = {}) {
  if (a2.canDodge !== false && i2() < Math.max(0, t2.dodge - (e2.hit ?? 0)) * (a2.dodgeMult ?? 1)) return { dmg: 0, crit: false, dodged: true, elementMult: 1 };
  let o2 = te(r2, t2.element), s2 = o2 > 1 ? Math.max(1, o2 + (e2.elemAtk ?? 0) - (t2.elemRes ?? 0)) : o2, c2 = a2.canCrit !== false && i2() < d(e2.crit, t2.critRes) + (e2.critBonus ?? 0), u2 = (a2.maxMit === void 0 ? t2.def : Math.min(t2.def, fr(a2.maxMit, e2.level))) * (1 - (a2.pen ?? 0)) * (1 - (e2.pen ?? 0)), f2 = e2.atk * n2 * (1 - B(u2, e2.level)) * s2 * (1 + (e2.root ? re(e2.root) : 0)) * Math.max(0.1, 1 + e2.dmgPct) * Math.max(0.1, 1 + t2.dmgTakenPct) * (c2 ? l(e2.critDmg, t2.critDmgRes) : 1) * (a2.extraMult ?? 1) * (0.92 + 0.16 * i2());
  return { dmg: Math.max(1, Math.round(f2)), crit: c2, dodged: false, elementMult: s2 };
}
var mr = [`sat`, `ho`, `hoa`], hr = (e2) => e2 === `sat` || e2 === `ho` || e2 === `hoa`, gr = () => ({ pick: [], vi: 0, dn: 0, tv: 0 }), _r = (e2) => Math.max(0, Math.min(9, e2 - 90 + 1)), vr = [1, 1, 1.5, 1, 1, 1.5, 1, 1, 2], yr = (e2) => e2 === 2 || e2 === 5 || e2 === 8, br = { sat: { patkPct: 28e-4, matkPct: 28e-4, critDmg: 26e-4 }, ho: { maxHpPct: 9e-3, defPct: 6e-3, resPct: 6e-3, critRes: 2e-3 }, hoa: { cdr: 2e-3, healPct: 6e-3, patkPct: 15e-4, matkPct: 15e-4, maxHpPct: 3e-3 } }, xr = { sat: { mods: { dmgPct: 35e-4 }, hp: `full` }, ho: { mods: { dmgTakenPct: -0.01 }, hp: `low` }, hoa: { mods: { speedPct: 0.01, healOut: 0.01 }, hp: `any` } }, Sr = 1e5, V = (e2) => 4 + Math.floor(Math.max(0, e2) / 4), Cr = (e2, t2) => Math.round(0.02 * nt(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100, wr = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += V(r2);
  return n2;
}, Tr = (e2) => {
  let t2 = 0, n2 = Math.max(0, Math.floor(e2));
  for (; n2 >= V(t2); ) n2 -= V(t2), t2++;
  return { n: t2, left: n2 };
}, Er = { sat: { patkPct: 19e-5, matkPct: 19e-5, dmgPct: 6e-5 }, ho: { maxHpPct: 86e-5, defPct: 46e-5, resPct: 46e-5 }, hoa: { patkPct: 1e-4, matkPct: 1e-4, maxHpPct: 4e-4, healPct: 25e-5 } }, Dr = { 10: `dao10`, 50: `dao50`, 100: `dao100` }, Or = [50, 100];
function H(e2, t2 = 1) {
  let n2 = [];
  if (!e2?.pick.length) return {};
  if (e2.pick.forEach((e3, r2) => {
    n2.push(kr(br[e3], vr[r2] ?? 1));
    let i2 = xr[e3];
    yr(r2) && (i2.hp === `any` || (i2.hp === `full` ? t2 >= 0.9 : t2 < 0.5)) && n2.push(i2.mods);
  }), e2.vi > 0) for (let t3 of mr) {
    let r2 = e2.pick.filter((e3) => e3 === t3).length;
    r2 && n2.push(kr(Er[t3], e2.vi * r2 / e2.pick.length));
  }
  return v(n2);
}
var kr = (e2, t2) => {
  let n2 = {};
  for (let r2 in e2) n2[r2] = e2[r2] * t2;
  return n2;
};
function Ar(e2, t2, n2 = 1) {
  if (!t2?.pick.length) return e2;
  let r2 = H(t2, n2), i2 = (e3) => r2[e3] ?? 0;
  return { ...e2, patk: Math.round(e2.patk * (1 + i2(`patkPct`))), matk: Math.round(e2.matk * (1 + i2(`matkPct`))), def: Math.round(e2.def * (1 + i2(`defPct`))), res: Math.round(e2.res * (1 + i2(`resPct`))), maxHp: Math.round(e2.maxHp * (1 + i2(`maxHpPct`))), critDmg: e2.critDmg + i2(`critDmg`), critRes: Math.min(f.critRes, e2.critRes + i2(`critRes`)), cdr: Math.min(ee, e2.cdr + i2(`cdr`)), healPct: e2.healPct + i2(`healPct`), dmgPct: e2.dmgPct + i2(`dmgPct`), dmgTakenPct: e2.dmgTakenPct + i2(`dmgTakenPct`), speed: e2.speed * (1 + i2(`speedPct`)), healOut: Math.min(f.healOut, e2.healOut + i2(`healOut`)) };
}
function jr(e2, t2) {
  if (!e2.dq?.pick.length && !t2.dq?.pick.length) return 1;
  let n2 = H(e2.dq, e2.hp), r2 = H(t2.dq, t2.hp), i2 = n2.patkPct ?? 0, a2 = n2.critDmg ?? 0, o2 = n2.dmgPct ?? 0, s2 = r2.defPct ?? 0, c2 = r2.maxHpPct ?? 0, l2 = r2.dmgTakenPct ?? 0, u2 = (t3) => 1 + Math.max(0, e2.crit) * (t3 - 1), d2 = t2.def * (1 + s2 / 2) / (1 + s2);
  return (1 + i2 / 2) / (1 + i2) * (u2(e2.critDmg - a2 / 2) / u2(e2.critDmg)) * (Math.max(0.1, 1 + e2.dmgPct - o2 / 2) / Math.max(0.1, 1 + e2.dmgPct)) * ((1 - B(d2, e2.level)) / (1 - B(t2.def, e2.level))) * ((1 + c2) / (1 + c2 / 2)) * (Math.max(0.1, 1 + t2.dmgTakenPct - l2 / 2) / Math.max(0.1, 1 + t2.dmgTakenPct));
}
function Mr(e2, t2, n2) {
  return !Number.isInteger(t2) || t2 < 0 || t2 >= _r(n2) ? `locked` : t2 === (e2?.pick.length ?? 0) ? null : `order`;
}
function Nr(e2, t2) {
  return e2?.pick.length ? t2.length !== e2.pick.length || !t2.every(hr) ? `shape` : t2.every((t3, n2) => t3 === e2.pick[n2]) ? `same` : null : `none`;
}
var Pr = (e2, t2) => e2?.free !== C(t2), Fr = { map: `nvDoanThien`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1, qty: 2 }, Ir = (e2, t2) => Math.max(0, Fr.day - (e2.dq?.drop?.day === C(t2) ? e2.dq.drop.n : 0));
function Lr(e2, t2) {
  let n2 = C(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var Rr = () => ({ pages: [{}], cur: 0, free: true }), U = (e2) => e2?.pages[e2.cur] ?? {}, zr = (e2) => e2 + 1, Br = /* @__PURE__ */ new Map();
function Vr(e2) {
  let t2 = Br.get(e2);
  return t2 || Br.set(e2, t2 = ke(e2).filter((e3) => e3.type === `passive` && !e3.basic).sort((e3, t3) => e3.unlock - t3.unlock).map((e3) => e3.id)), t2;
}
var Hr = (e2, t2) => j[t2]?.kind === `core` ? x[Vr(e2)[Number(t2.slice(4))]] : void 0, Ur = (e2, t2) => {
  for (let n2 = 0; n2 < 20; n2++) if (Qe(e2, n2) >= t2) return n2;
  return 1 / 0;
};
function W(e2, t2) {
  let n2 = j[e2];
  if (!n2 || t2 <= 0) return 0;
  if (n2.kind !== `core`) return t2;
  let r2 = 0;
  for (let e3 = 1; e3 <= t2; e3++) r2 += $n[e3] ?? 0;
  return r2;
}
var Wr = (e2) => Object.entries(e2).reduce((e3, [t2, n2]) => e3 + W(t2, n2), 0), Gr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + (j[n2]?.branch === t2 ? W(n2, r2) : 0), 0), Kr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + ((j[n2]?.ring ?? 99) < t2 ? W(n2, r2) : 0), 0), qr = (e2, t2) => (e2[t2] ?? 0) > 0 || t2 === `root`;
function Jr(e2, t2, n2, r2 = Math.max(1, e2[t2] ?? 0)) {
  let i2 = j[t2], a2 = Kr(e2, i2.ring), o2 = Zn[i2.ring] ?? 0;
  if (a2 < o2) return { k: `ring`, need: o2, have: a2 };
  let s2 = i2.req?.filter((t3) => !qr(e2, t3));
  if (s2?.length) return { k: `req`, ids: s2 };
  if (i2.any && !i2.any.some((t3) => qr(e2, t3))) return { k: `any`, ids: i2.any };
  for (let t3 of i2.bridge ?? []) {
    let n3 = Gr(e2, t3);
    if (n3 < 12) return { k: `bridge`, b: t3, need: 12, have: n3 };
  }
  if (i2.kind === `key`) {
    let n3 = A.find((n4) => n4.kind === `key` && n4.id !== t2 && qr(e2, n4.id));
    if (n3) return { k: `key`, other: n3.id };
  }
  if (i2.kind === `core`) {
    let e3 = Hr(n2.sect, t2);
    if (!e3) return { k: `level`, need: 1 / 0 };
    if (n2.level < e3.unlock) return { k: `level`, need: e3.unlock };
    let i3 = Ur(e3, Qn[r2] ?? 99);
    if (n2.realm < i3) return { k: `realm`, need: i3 };
  }
}
function Yr(e2, t2) {
  for (let [n2, r2] of Object.entries(e2)) {
    let i2 = j[n2];
    if (!i2 || i2.kind === `root` || !Number.isInteger(r2) || r2 < 1 || r2 > i2.max || Jr(e2, n2, t2, r2)) return false;
  }
  return Wr(e2) <= zr(t2.level);
}
function Xr(e2, t2, n2) {
  let r2 = { ...e2 };
  for (let [e3, n3] of Object.entries(t2)) {
    if (!Number.isInteger(n3) || n3 < 1 || !j[e3]) return null;
    r2[e3] = (r2[e3] ?? 0) + n3;
  }
  return Object.keys(t2).length && Yr(r2, n2) ? r2 : null;
}
function Zr(e2, t2, n2) {
  if (!(e2[t2] > 0)) return null;
  let r2 = { ...e2 };
  return --r2[t2] <= 0 && delete r2[t2], Yr(r2, n2) ? r2 : null;
}
var Qr = (e2, t2, n2) => Zr(e2, t2, n2) !== null;
function $r(e2, t2, n2) {
  let r2 = or[t2.sect]?.[n2] ?? [], i2 = { ...e2 }, a2 = zr(t2.level);
  for (let e3 = true; e3; ) {
    e3 = false;
    for (let [n3, o3] of r2) for (; (i2[n3] ?? 0) < o3; ) {
      let r3 = (i2[n3] ?? 0) + 1;
      if (Wr(i2) - W(n3, r3 - 1) + W(n3, r3) > a2 || !Yr({ ...i2, [n3]: r3 }, t2)) break;
      i2[n3] = r3, e3 = true;
    }
  }
  let o2 = {};
  for (let [t3, n3] of Object.entries(i2)) n3 > (e2[t3] ?? 0) && (o2[t3] = n3 - (e2[t3] ?? 0));
  return o2;
}
var ei = (e2) => _[e2].dmgType === `phys` ? `patkPct` : `matkPct`, ti = (e2, t2, n2) => {
  let r2 = {};
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = i2 === `atkPct` ? ei(n2) : i2;
    r2[e3] = (r2[e3] ?? 0) + a2 * t2;
  }
  return r2;
};
function ni(e2, t2, n2 = 1) {
  let r2 = [];
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = j[i2];
    !e3 || a2 <= 0 || e3.kind === `core` || e3.lowHp && n2 >= 0.5 || e3.fullHp && n2 < 0.9 || (e3.per && r2.push(ti(e3.per, a2, t2)), e3.mods && r2.push(ti(e3.mods, 1, t2)));
  }
  return v(r2);
}
var ri = /* @__PURE__ */ new Map();
function ii(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2)) {
    let e3 = r2 > 0 ? j[n2]?.proc : void 0;
    if (!e3) continue;
    let i2 = ri.get(n2);
    i2 || ri.set(n2, i2 = { ...e3 }), t2.push(i2);
  }
  return t2;
}
function ai(e2) {
  let t2 = Object.keys(e2).filter((t3) => e2[t3] > 0 && j[t3]?.skill).sort();
  return { rules: t2.map((e3) => j[e3].skill), sig: t2.join(`,`) };
}
var oi = (e2) => e2.reduce((e3, t2) => e3 * (t2.dotDur ?? 1), 1), si = (e2) => (e2.tinhTam ?? 0) > 0 ? j.tinhTam.mpGuard : 0;
function ci(e2) {
  let t2 = /* @__PURE__ */ new Set([`all`]), n2 = e2.shape.kind, r2 = e2.effects ?? [];
  return e2.power && n2 === `single` && t2.add(`single`), (e2.power && (n2 === `circle` || n2 === `line` || n2 === `cone`) || e2.zone || e2.meteors) && t2.add(`aoe`), (e2.hits ?? 1) >= 2 && t2.add(`multi`), r2.some((e3) => e3.to === `target` && Ue[e3.id]?.dot) && t2.add(`dot`), r2.some((e3) => e3.to === `target` && (oe.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`)) && t2.add(`cc`), (e2.summon || e2.raise) && t2.add(`summon`), e2.type === `ultimate` && t2.add(`ult`), t2;
}
function li(e2, t2) {
  if (!t2.length || e2.type === `passive`) return e2;
  let n2 = ci(e2), r2 = t2.filter((e3) => n2.has(e3.when));
  if (!r2.length) return e2;
  let i2 = { ...e2, shape: { ...e2.shape }, zone: e2.zone && { ...e2.zone }, summon: e2.summon && { ...e2.summon }, raise: e2.raise && { ...e2.raise }, leap: e2.leap && { ...e2.leap }, effects: e2.effects?.map((e3) => ({ ...e3 })), meteors: e2.meteors && { ...e2.meteors } };
  for (let t3 of r2) {
    if (t3.paidPower && e2.mp > 0) {
      let e3 = t3.paidPower;
      i2.power && (i2.power *= e3), i2.zone && (i2.zone.power *= e3), i2.summon?.power && (i2.summon.power *= e3), i2.raise && (i2.raise.power *= e3), i2.leap && (i2.leap.power *= e3);
      for (let t4 of i2.effects ?? []) t4.to === `target` && t4.power && Ue[t4.id]?.dot && (t4.power *= e3);
    }
    if (t3.power && (i2.power && (i2.power *= t3.power), i2.zone && (i2.zone.power *= t3.power), i2.summon?.power && (i2.summon.power *= t3.power), i2.raise && (i2.raise.power *= t3.power), i2.leap && (i2.leap.power *= t3.power)), t3.area) {
      let e3 = i2.shape;
      e3.kind === `circle` ? e3.radius *= t3.area : (e3.kind === `line` || e3.kind === `cone`) && (e3.length *= t3.area), i2.zone && (i2.zone.radius *= t3.area), i2.meteors && (i2.meteors.radius *= t3.area);
    }
    t3.cd && (i2.cooldownMs = Math.round(i2.cooldownMs * t3.cd)), t3.mp && (i2.mp = Math.round(i2.mp * t3.mp));
    for (let e3 of i2.effects ?? []) e3.to === `target` && t3.ccDur && (oe.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`) && (e3.durationMs = Math.round(e3.durationMs * t3.ccDur));
    t3.summonDur && i2.summon?.durationMs && (i2.summon.durationMs = Math.round(i2.summon.durationMs * t3.summonDur)), t3.summonDur && i2.raise && (i2.raise.durationMs = Math.round(i2.raise.durationMs * t3.summonDur)), t3.execute && (i2.execute = i2.execute ? { below: Math.max(i2.execute.below, t3.execute.below), mult: i2.execute.mult + t3.execute.mult - 1 } : { ...t3.execute });
  }
  return i2;
}
function ui(e2) {
  let t2 = U(e2.tamPhap);
  Vr(e2.sect).forEach((n2, r2) => {
    let i2 = Qn[t2[`core${r2}`] ?? 0] ?? 0;
    i2 > 0 ? e2.skills[n2] = i2 : delete e2.skills[n2];
  });
}
function di(e2) {
  if (e2.tamPhap) return 0;
  let t2 = 0;
  for (let n2 of Vr(e2.sect)) {
    let r2 = e2.skills[n2] ?? 0;
    r2 > 0 && (t2 += be(x[n2], r2)), delete e2.skills[n2];
  }
  return e2.skillFree += t2, e2.tamPhap = Rr(), t2;
}
function fi(e2, t2) {
  let n2 = { ...e2 }, r2 = () => Object.keys(n2).filter((e3) => j[e3] && Jr(n2, e3, t2));
  for (let e3 = r2(); e3.length; e3 = r2()) for (let t3 of e3) delete n2[t3];
  return n2;
}
function pi(e2) {
  e2 && (e2.pages = e2.pages.map(() => ({})));
}
function mi(e2, t2) {
  let n2 = false;
  return e2.tamPhap?.pages.forEach((r2, i2) => {
    let a2 = fi(r2, t2);
    Object.keys(a2).length < Object.keys(r2).length && (e2.tamPhap.pages[i2] = a2, n2 = true);
  }), n2 && ui(e2), n2;
}
function hi(e2) {
  if (typeof e2 != `object` || !e2) return false;
  let t2 = e2;
  return !Array.isArray(t2.pages) || t2.pages.length < 1 || t2.pages.length > cr || !Number.isInteger(t2.cur) || t2.cur < 0 || t2.cur >= t2.pages.length || t2.free !== void 0 && typeof t2.free != `boolean` || t2.swapAt !== void 0 && !Number.isFinite(t2.swapAt) ? false : t2.pages.every((e3) => typeof e3 == `object` && !!e3 && !Array.isArray(e3) && Object.entries(e3).every(([e4, t3]) => {
    let n2 = j[e4];
    return !!n2 && n2.kind !== `root` && Number.isInteger(t3) && t3 >= 1 && t3 <= n2.max;
  }));
}
var gi = 0.6;
function _i(t2, n2) {
  let r2 = gi, i2 = {}, a2 = jt(t2), o2 = Math.round(r2 * Qt(n2));
  if (a2 && o2) {
    let e2 = [`kimSat`, `thoSat`, `thoThan`].slice(0, a2);
    i2.cp = { lv: Object.fromEntries(e2.map((e3) => [e3, o2])), on: e2 };
  }
  let s2 = Je.filter((e2, t3) => n2 >= ln(t3)).length, c2 = Math.round(r2 * s2 * 9);
  if (c2) {
    let e2 = Je.map(() => 0);
    for (let t4 = 0; t4 < s2 && c2 > 0; t4++) e2[t4] = Math.min(9, c2), c2 -= e2[t4];
    let t3 = Math.round(r2 * jn(n2));
    i2.km = { n: e2, tal: Object.fromEntries(e2.flatMap((e3, t4) => e3 >= 9 ? [[t4, 0]] : [])), c: e2.map((e3) => e3 >= 9 ? t3 : 0) };
  }
  let l2 = Math.round(r2 * Math.min(ot, Math.max(0, n2 - 1) * 10));
  if (l2) {
    let e2 = [`maxHpPct`, `defPct`, `resPct`], t3 = { s: l2, v: 2 };
    t3.tc = Object.fromEntries([0, 1, 2].filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), t3.ph = Object.fromEntries(et.map((e3, t4) => t4).filter((e3) => se(t3, e3)).map((t4) => [t4, e2.slice(0, ge(t4)).map((e3) => ({ k: e3, q: 2 }))])), t3.tt = Object.fromEntries(Le.map((e3, t4) => t4).filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), i2.lt = t3;
  }
  let d2 = Math.round(r2 * ie(n2));
  if (d2) {
    let t3 = { lv: d2, forms: { chuTuoc: 2 }, on: `chuTuoc` };
    t3.tt = Object.fromEntries(u.map((e2, t4) => t4).filter((n3) => e(t3, n3)).map((e2) => [e2, 0])), i2.nt = t3;
  }
  return i2;
}
var vi = (e2) => e2 ? v([At(e2.cp), wn(e2.km), ye(e2.lt), n(e2.nt)]) : {};
function yi(e2) {
  let t2 = e2?.km;
  return le(e2?.lt) | (t2 && cn(t2) >= Je.length * 9 ? 4 : 0) | Tn(t2) << 3;
}
function bi(e2) {
  let n2 = e2.tuLuyen, r2 = { lt: Xe(n2?.lt), km: nn(n2?.km), nt: t(n2?.nt) }, i2 = false;
  for (let t2 of [`lt`, `km`, `nt`]) {
    let n3 = r2[t2] || void 0;
    e2.record[t2] !== n3 && (i2 = true, n3 ? e2.record[t2] = n3 : delete e2.record[t2]);
  }
  return i2;
}
var xi = [8, 8, 8, 9, 9, 9, 10, 10, 10], Si = r, Ci = (e2) => xi.filter((t2) => e2 >= t2).length * 9, wi = (e2, t2) => e2.lk?.free === C(t2) ? 0 : 1;
function Ti(e2, t2, n2) {
  return Ce(e2.realm, e2.layer) < 72 ? `level` : wi(e2, n2) || t2 > 0 ? null : `turn`;
}
function Ei(e2) {
  let t2 = e2.lk?.n ?? 0;
  return t2 >= 81 ? { k: 80, luyen: `done` } : t2 > 0 && t2 >= Ci(e2.realm) ? { k: t2 - 1, luyen: `gate` } : { k: t2 };
}
var Di = [`xich`, `mua`, `duoi`], Oi = { xich: { every: 7e3, n: 5, r: 1.1, windup: 1300, gap: 1.5 }, mua: { every: 8e3, n: 7, r: 1, windup: 1200, spread: 5, stagger: 250 }, duoi: { every: 9e3, n: 3, r: 1.3, windup: 1100, step: 800 } }, ki = [{ bolts: [`xich`], pace: 1 }, { bolts: [`mua`], pace: 1 }, { bolts: [`duoi`], pace: 1 }, { bolts: [`xich`, `mua`], pace: 1.1 }, { bolts: [`mua`, `duoi`], pace: 1.1 }, { bolts: [`xich`, `duoi`], pace: 1.05 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.25 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.15 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.05 }], Ai = [60, 64, 68, 72, 76, 80, 84, 88, 96], ji = [0.28, 0.29, 0.3, 0.31, 0.32, 0.33, 0.34, 0.35, 0.37], Mi = (e2) => 72 + (e2 - 1) * 3;
function Ni(e2) {
  let t2 = Math.max(0, Math.min(80, Math.floor(e2))), n2 = Math.floor(t2 / 9) + 1, r2 = t2 % 9 + 1, i2 = ki[n2 - 1];
  return { k: t2, trong: n2, dao: r2, level: Mi(n2), secs: Ai[r2 - 1], dmg: ji[r2 - 1], bolts: i2.bolts, pace: i2.pace };
}
var Pi = (e2) => 1 - a * Math.max(0, Math.min(3, Math.floor(e2))), Fi = (e2) => Math.floor(Math.max(0, Math.min(81, e2)) / 9), Ii = { maxHpPct: 19e-4, effRes: 7e-4, critDmgRes: 7e-4 }, Li = { maxHpPct: 39e-4, effRes: 14e-4, critDmgRes: 24e-4 };
function Ri(e2) {
  let t2 = Math.max(0, Math.min(81, Math.floor(e2 ?? 0))), n2 = Fi(t2);
  return t2 ? { maxHpPct: Ii.maxHpPct * t2 + Li.maxHpPct * n2, effRes: Ii.effRes * t2 + Li.effRes * n2, critDmgRes: Ii.critDmgRes * t2 + Li.critDmgRes * n2 } : {};
}
var zi = { first: 10, luyen: 6 }, Bi = { maxHpPct: 72e-5, effRes: 27e-5, critDmgRes: 27e-5 };
function Vi(e2) {
  let t2 = Math.max(0, Math.floor(e2 ?? 0));
  return t2 ? { maxHpPct: Bi.maxHpPct * t2, effRes: Bi.effRes * t2, critDmgRes: Bi.critDmgRes * t2 } : {};
}
var Hi = { per: 15e-4, max: 0.4 }, Ui = (e2) => Math.min(Hi.max, Hi.per * Math.max(0, Math.floor(e2 ?? 0))), Wi = (e2, t2) => ({ tuy: 5 + Math.floor(Math.max(0, e2) / 4), linhThach: Math.round(0.02 * nt(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100 }), Gi = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += Wi(r2, 72).tuy;
  return n2;
}, Ki = (e2) => {
  let t2 = 0;
  for (; e2 >= Wi(t2, 72).tuy; ) e2 -= Wi(t2++, 72).tuy;
  return t2;
}, qi = { day: 7, days: 180 }, Ji = 1e5, Yi = [{ n: 9, title: `lkDanLoi`, frame: `khungLk9` }, { n: 27, title: `lkTieuThanh`, frame: `khungLk27` }, { n: 54, title: `lkDaiThanh`, frame: `khungLk54` }, { n: 81, title: `lkLoiTon`, frame: `khungLk81` }];
function Xi(e2, t2) {
  let n2 = e2.lk?.best?.wk === t2 ? e2.lk.best : e2.lk?.last?.wk === t2 ? e2.lk.last : void 0;
  return n2 ? { k: n2.k, ms: n2.ms } : { k: 0, ms: 0 };
}
var Zi = (e2) => e2.k > 0 ? e2.k * 1e5 + 99999 - Math.min(99999, Math.max(0, Math.round(e2.ms))) : 0, Qi = (e2) => ({ k: Math.floor(e2 / 1e5), ms: 99999 - e2 % 1e5 });
function $i(e2, t2, n2, r2) {
  let i2 = Nn(r2);
  e2.best && e2.best.wk !== i2 && (e2.last = e2.best, e2.best = void 0), (!e2.best || t2 > e2.best.k || t2 === e2.best.k && n2 < e2.best.ms) && (e2.best = { wk: i2, k: t2, ms: Math.max(0, Math.round(n2)) });
}
var ea = { map: `nvTuVan`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1 }, ta = (e2, t2) => Math.max(0, ea.day - (e2.lk?.drop?.day === C(t2) ? e2.lk.drop.n : 0));
function na(e2, t2) {
  let n2 = C(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var ra = (e2) => e2 < 2 ? 0 : Math.min(10, e2), ia = [3, 6, 10], aa = { dmgPct: 4e-3, healPct: 4e-3 }, oa = [20, 30, 40, 60, 80, 110, 140, 180, 230, 290];
function sa(e2) {
  return { pages: oa[e2 - 1] ?? 1 / 0, linhThach: Math.round(3e4 * 2.28 ** (e2 - 3) / 100) * 100 };
}
var ca = (e2) => ia.filter((t2) => e2 >= t2).length, la = (e2, t2) => [pt[e2].quyet[t2], ...yt[t2]];
function ua(e2, t2, n2) {
  let r2 = Math.max(0, Math.min(10, t2 ?? 0));
  if (!r2) return {};
  let i2 = {};
  for (let [e3, t3] of Object.entries(aa)) i2[e3] = t3 * r2;
  return v([i2, ...Array.from({ length: ca(r2) }, (t3, r3) => la(e2, r3)[n2?.[r3] ?? 0]?.mods)]);
}
var da = 6048e5, fa = (e2, t2) => ({ cost: e2.rename?.n ? 300 : 0, readyAt: e2.rename && t2 < e2.rename.at + 6048e5 ? e2.rename.at + da : 0 });
function pa(e2) {
  let t2 = 2166136261;
  for (let n2 = 0; n2 < e2.length; n2++) t2 ^= e2.charCodeAt(n2), t2 = Math.imul(t2, 16777619);
  return t2 >>> 0;
}
var ma = (e2) => v((e2.titles?.own ?? []).flatMap((e3) => Se[e3]?.mods ? [Se[e3].mods] : [])), ha = { canCot: 0, lucDao: 0, thanPhap: 0, linhThuc: 0 };
function ga(e2, t2 = false) {
  let n2 = we(wt, e2.origin, `xuất thân`), r2 = we(ct, Be, `bản đồ`).spawn, i2 = bt(r2, 0, `điểm xuất hiện`), a2 = bt(r2, 1, `điểm xuất hiện`), o2 = { v: 2, ...e2, realm: 0, layer: 1, tuVi: 0, attrs: { ...ha }, attrFree: 0, skills: {}, skillFree: 1, skillV2: true, rootV3: true, tamPhap: Rr(), hotbar: Array(12).fill(null), hp: 1, mp: 1, linhThach: t2 ? 0 : n2.linhThach, inventory: [], equipment: {}, map: Be, x: i2, y: a2, quests: { active: {}, done: [], daily: {} }, visited: [Be], record: { kills: 0, deaths: 0, bosses: 0 }, ...t2 ? { originPending: true } : {} }, s2 = c(pa(e2.name));
  if (!t2) for (let e3 of n2.items) vn(o2.inventory, e3.id, e3.qty, s2);
  o2.hotbar[7] = { t: `item`, id: `hoiKhiDan` }, Ea(o2), Da(o2);
  let l2 = G(o2);
  return o2.hp = l2.maxHp, o2.mp = l2.maxMp, o2;
}
var _a = { attrs: {}, linhThach: 0, items: [] }, va = (e2) => e2.originPending ? _a : wt[e2.origin];
function ya(e2) {
  let t2 = _[e2.sect].baseAttrs, n2 = va(e2).attrs, r2 = { ...ha };
  for (let i2 of s) r2[i2] = t2[i2] + (n2[i2] ?? 0) + e2.attrs[i2];
  return r2;
}
var ba = 0.5, xa = 0.9;
function Sa(e2, t2 = 1) {
  let n2 = [];
  for (let [r3, i2] of Object.entries(e2.skills)) {
    let e3 = x[r3];
    !e3?.passive || i2 <= 0 || e3.passive.lowHp && t2 >= 0.5 || e3.passive.fullHp && t2 < 0.9 || n2.push(He(e3, i2));
  }
  let r2 = Tt(e2.tuLuyen?.cp);
  return r2?.mods && !(r2.lowHp && t2 >= 0.5) && !(r2.fullHp && t2 < 0.9) && n2.push(r2.mods), t2 < 0.5 && n2.push(ft(e2.tuLuyen?.lt)), v(n2);
}
function Ca(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = x[n2];
    e3?.passive?.procs && t2.push(...vt(e3, r2));
  }
  return t2.push(...Nt(e2.tuLuyen?.cp)), t2.push(...ii(U(e2.tamPhap))), t2.push(..._t(e2.tuLuyen?.lt)), t2;
}
function wa(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = x[n2], i2 = e3 && De(e3, r2);
    i2 && t2.push([e3.passive.vs.ids, i2]);
  }
  return t2.push(...Pt(e2.tuLuyen?.cp)), t2;
}
var Ta = (e2) => Object.entries(e2.skills).reduce((e3, [t2, n2]) => {
  let r2 = x[t2];
  return e3 + (r2 && (r2.type !== `passive` || r2.basic) ? be(r2, n2) : 0);
}, 0);
function Ea(e2) {
  let t2 = gt(e2.sect);
  return !t2 || (e2.skills[t2.id] ?? 0) > 0 ? false : (e2.skills[t2.id] = 1, true);
}
function Da(e2) {
  let t2 = gt(e2.sect);
  return !t2 || e2.hotbar[0] || e2.hotbar.some((e3) => e3?.t === `skill` && e3.id === t2.id) ? false : (e2.hotbar[0] = { t: `skill`, id: t2.id }, true);
}
function Oa(e2) {
  for (let t2 of s) e2.attrFree += e2.attrs[t2], e2.attrs[t2] = 0;
}
function ka(e2) {
  let t2 = Ta(e2);
  return e2.skillFree += t2, e2.skills = {}, Ea(e2), ui(e2), e2.hotbar = e2.hotbar.map((e3) => e3?.t === `skill` && x[e3.id] ? null : e3), t2;
}
var Aa = `chuyenMonLenh`, ja = `amDuongDan`, Ma = (e2) => [e2.equipment.weapon, ...e2.inventory, ...e2.overflow ?? [], ...e2.bank?.items ?? []].filter((e3) => !!e3);
function Na(e2, t2) {
  let n2 = b[e2.id]?.sect, r2 = n2 && e2.id.replace(`_${n2}`, `_${t2}`);
  return !r2 || r2 === e2.id || b[r2]?.sect !== t2 ? false : (e2.id = r2, true);
}
function Pa(e2, t2, n2) {
  let r2 = e2.sect;
  for (let i3 of Ma(e2)) b[i3.id]?.sect === r2 && (!n2 || n2.has(i3.uid)) && Na(i3, t2);
  Oa(e2);
  let i2 = ka(e2);
  return e2.sect = t2, e2.skills = {}, Ea(e2), Da(e2), delete e2.bienThuc, pi(e2.tamPhap), i2;
}
function Fa(e2) {
  let t2 = [];
  for (let n2 of e2) {
    let e3 = Ue[n2.id];
    if (!e3?.mods) continue;
    let r2 = e3.perStack ? n2.stacks : 1;
    t2.push(Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, t3 * r2])));
  }
  return v(t2);
}
var Ia = (e2) => [Rn(e2), Gn(e2), Un(e2), ma(e2), It(e2.guildArts), kn(e2.root), vi(e2.tuLuyen), gn(e2.ml), Wt(e2.dv), Vn(e2.tt), ua(e2.sect, e2.tuLuyen?.mt, e2.tuLuyen?.mq), he(e2.gv), Ri(e2.lk?.n), Vi(e2.lk?.tl)], La = (e2) => v([Sn(e2.equipment), ...Ia(e2)]);
function Ra(e2) {
  let t2 = v(Ia(e2));
  return (n2) => h(G({ ...e2, equipment: n2 }, {}, 1, v([Sn(n2), t2])));
}
function G(e2, t2 = {}, n2 = 1, r2 = La(e2)) {
  return Ar(p(We(e2), e2.realm, e2.sect, ya(e2), v([r2, Sa(e2, n2), ni(U(e2.tamPhap), e2.sect, n2), t2])), e2.dq, n2);
}
var za = (e2) => h(G(e2));
function Ba(e2, t2) {
  let n2 = qe[t2]?.bonuses ?? [], r2 = dn(e2.equipment)[t2] ?? 0, i2 = La(e2), a2 = v(n2.filter((e3) => r2 >= e3.n).map((e3) => Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, -t3])))), o2 = h(G(e2, a2, 1, i2));
  return n2.map((t3) => {
    a2 = v([a2, t3.mods]);
    let n3 = h(G(e2, a2, 1, i2)), r3 = n3 - o2;
    return o2 = n3, r3;
  });
}
var Va = (e2) => 1 + (va(e2).meditateBonus ?? 0) + (e2.gv ? _e(Ye(e2.gv.lv)) : 0), Ha = (e2) => va(e2).potionBonus ?? 0;
function Ua(e2, t2) {
  return e2.find((e3) => b[e3.id]?.breakthrough?.realm === t2);
}
function Wa(e2) {
  let t2 = e2.realm + 1;
  if (t2 >= o.length) return { can: false, chance: 0, chanceWithPill: 0 };
  let n2 = Ua(e2.inventory, t2);
  return { can: Me(e2), chance: Ae(t2, 0, e2.btFail), chanceWithPill: Ae(t2, n2 ? b[n2.id]?.breakthrough?.bonus ?? 0 : 0, e2.btFail) };
}
var Ga = (e2) => mt(We(e2)), Ka = { periodMs: 216e5, durationMs: 12e5, announceMs: 3e5, offsetMs: 0, local: true }, qa = (e2, t2 = Ka) => dt(e2, t2), Ja = 9e4, Ya = { base: 4, per: 3, cap: 40 }, Xa = 3e5, Za = (e2, t2) => Math.round(e2 * (2 + 2.5 * Math.max(1, t2))), Qa = { mob: 1, leader: 10 }, $a = 0.02;
function eo(e2) {
  return !e2.safe && !e2.hidden && !e2.sect && !e2.vault && !e2.war && !e2.outland && K(e2).length > 0;
}
var to = (e2) => eo(e2) && Math.max(...K(e2).map((e3) => e3.level)) >= 9, K = (e2) => [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => w[e3]).filter((e3) => !!e3 && !e3.boss && !e3.elite && !e3.rare && !e3.worldBoss);
function no(e2) {
  return [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => w[e3]).find((e3) => e3?.elite && !e3.boss) ?? K(e2).sort((e3, t2) => t2.level - e3.level)[0];
}
var ro = [{ pts: 20, items: [{ id: `cuongHoaThach`, qty: 10 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 5, an: 1 }, { pts: 60, items: [{ id: `cuongHoaThach`, qty: 15 }, { id: `taiTaoTinh`, qty: 15 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 10, an: 2 }, { pts: 120, items: [{ id: `cuongHoaThach`, qty: 20 }, { id: `taiTaoTinh`, qty: 20 }, { id: `hoPhuThach`, qty: 1 }, { id: `thuLinhChau`, qty: 2 }, { id: `boiLinhDan`, qty: 1 }], hon: 20, an: 3 }];
function io(e2, t2) {
  let n2 = -1;
  if (ro.forEach((t3, r3) => {
    e2 >= t3.pts && (n2 = r3);
  }), n2 < 0) return null;
  let r2 = ro[n2];
  return { tier: n2, items: [...Kc(`tide`, r2.items).map((e3) => ({ ...e3 })), { id: bn.tide.token, qty: On[n2] }, ...$t[n2] ? [{ id: bn.tieuPham.token, qty: $t[n2] }] : []] };
}
var ao = [`flee`, `tran`, `vuong`], oo = (e2) => ao[Math.floor(e2 / Ka.periodMs) % ao.length], so = { at: 48e4, escape: 12e4, speed: 0.85, pts: 15 }, co = { everyMs: 6e4, lastMs: 4e4, r: 3, holdMs: 1e4, minMs: 3e3, pts: 5 }, lo = { elitePts: 3, perPlayers: 5 }, uo = [5, 3, 2], q = [{ id: `pham`, pct: 50, k: 1, kill: 12, elite: 1, up: 0 }, { id: `luong`, pct: 30, k: 1.3, kill: 16, elite: 1, up: 2 }, { id: `uu`, pct: 13, k: 1.7, kill: 22, elite: 2, up: 3 }, { id: `tuyet`, pct: 5, k: 2.5, kill: 32, elite: 0, up: 5 }, { id: `tien`, pct: 2, k: 4, kill: 45, elite: 0, up: 9 }], fo = 6e5;
function po(e2, t2) {
  let n2 = q[e2], r2 = T.thuongHoi.step * n2.k / 15 - 4;
  return Math.max(n2.kill, Math.ceil(Math.max(0, r2) * tt(t2) / 5) * 5);
}
var mo = [{ kind: `kill`, w: 4 }, { kind: `elite`, w: 2 }, { kind: `reach`, w: 2 }, { kind: `talk`, w: 2 }], ho = (e2) => q[e2 + 1]?.up, go = (e2, t2) => Math.max(fo, Math.ceil(2 * (2 + po(e2, t2) / tt(t2))) * 6e4), _o = (e2, t2, n2) => C(e2 + go(t2, n2)) !== C(e2), vo = (e2) => {
  let t2 = e2() * 100, n2 = 0;
  for (; n2 < q.length - 1 && t2 >= q[n2].pct; ) t2 -= q[n2].pct, n2++;
  return n2;
};
function yo(e2, t2) {
  let n2 = at.filter((t3) => eo(t3) && (hn[t3.id] ?? 0) <= e2), r2 = n2.filter((e3) => t2.includes(e3.id)), i2 = r2.length ? r2 : n2, a2 = ((t3) => t3.filter((t4) => K(t4).some((t5) => t5.level >= e2 - 10 && t5.level <= e2 + 3)))(i2);
  if (a2.length) return a2;
  let o2 = (e3) => {
    let t3 = K(e3).map((e4) => e4.level);
    return t3.reduce((e4, t4) => e4 + t4, 0) / Math.max(1, t3.length);
  };
  return [...i2].sort((t3, n3) => Math.abs(o2(t3) - e2) - Math.abs(o2(n3) - e2)).slice(0, 1);
}
var J = (e2, t2) => e2[Math.floor(t2() * e2.length)], bo = (e2, t2) => e2.kind === `reach` ? t2.includes(e2.map) : e2.kind !== `kill` || at.some((n2) => t2.includes(n2.id) && n2.spawns.some((t3) => t3.monster === e2.monster));
function xo(e2, t2, n2, r2 = 0, i2 = false) {
  let a2 = q[r2], o2 = mo.filter((e3) => i2 ? e3.kind === `kill` : (r2 < 2 || e3.kind === `kill` || e3.kind === `elite`) && (e3.kind !== `elite` || a2.elite > 0)), s2 = o2.reduce((e3, t3) => e3 + t3.w, 0), c2 = n2() * s2, l2 = `kill`;
  for (let e3 of o2) {
    if (c2 < e3.w) {
      l2 = e3.kind;
      break;
    }
    c2 -= e3.w;
  }
  let u2 = yo(e2, t2), d2 = J(u2, n2);
  if (l2 === `elite`) {
    let t3 = [...new Set(u2.flatMap((e3) => e3.spawns.map((e4) => e4.monster)))].filter((t4) => w[t4]?.elite && !w[t4].boss && w[t4].level <= e2 + 5);
    if (t3.length) return { kind: `kill`, monster: J(t3, n2), count: a2.elite };
  }
  if (l2 === `reach`) {
    let e3 = d2.spawns.filter((e4) => K(d2).some((t3) => t3.id === e4.monster));
    if (e3.length) {
      let t3 = J(e3, n2);
      return { kind: `reach`, map: d2.id, x: t3.x + t3.w / 2, y: t3.y + t3.h / 2, r: 3, label: `bãi ${w[t3.monster].name}`, camp: t3.monster };
    }
  }
  if (l2 === `talk`) {
    let e3 = at.filter((e4) => e4.safe && !e4.hidden && t2.includes(e4.id)).flatMap((e4) => e4.npcs.map((e5) => e5.id)).filter((e4) => un[e4] && !un[e4].downAfter && !un[e4].sect);
    if (e3.length) return { kind: `talk`, npc: J(e3, n2) };
  }
  let f2 = K(d2).filter((t3) => t3.level >= e2 - 10 && t3.level <= e2 + 3);
  return { kind: `kill`, monster: J(f2.length ? f2 : K(d2), n2).id, count: po(r2, e2) };
}
var So = (e2, t2) => e2.kind === `kill` && (!w[e2.monster]?.elite || q[t2].elite > 0);
function Co(e2, t2, n2, r2, i2) {
  return So(e2, t2) && e2.kind === `kill` ? { ...e2, count: w[e2.monster]?.elite ? q[t2].elite : po(t2, n2) } : t2 >= 2 ? xo(n2, r2, i2, t2, true) : e2;
}
var wo = (e2, t2) => e2.thuongHoi?.day === t2 ? e2.thuongHoi : void 0, To = [`trucCoDan`, `ketDanQua`, `hoaAnhDan`, `hoaThanDan`, `luyenHuDan`, `hopTheDan`, `daiThuaDan`, `doKiepDan`, `chanTienDan`, `kimTienDan`], Eo = [400, 2160, 5e3, 10270, 12700, 15700, 19400, 23900, 29600, 36500];
function Do() {
  return To.map((e2, t2) => {
    let n2 = t2 + 1;
    return { id: e2, mats: [n2 <= 3 ? { item: `linhThao`, qty: 4 + 2 * n2 } : { item: `thanhTamThao`, qty: 2 + Math.ceil(n2 / 2) }, { item: `yeuDan`, qty: n2 + 1 }], fee: Eo[t2], perLevel: 0, minLevel: n2 * 9 - 1, bt: true };
  });
}
var Oo = [{ id: `tuLinhDan`, mats: [{ item: `linhThao`, qty: 6 }, { item: `langNha`, qty: 2 }], fee: 100, perLevel: 40, minLevel: 0 }, { id: `chieuTaiDan`, mats: [{ item: `thuBi`, qty: 6 }, { item: `langNha`, qty: 3 }], fee: 120, perLevel: 40, minLevel: 0 }, { id: `hoThanDan`, mats: [{ item: `nhamTinh`, qty: 3 }, { item: `thuTam`, qty: 3 }], fee: 150, perLevel: 40, minLevel: 3 }, { id: `lietHoaDan`, mats: [{ item: `docNang`, qty: 3 }, { item: `nhamTinh`, qty: 2 }], fee: 150, perLevel: 40, minLevel: 3 }, ...Do()], ko = Object.fromEntries(Oo.map((e2) => [e2.id, e2])), Ao = (e2, t2) => Math.round((e2.fee + e2.perLevel * t2) * Ve(t2)), jo = 0.15, Mo = [`tuLinh`, `chieuTai`, `hoThan`, `lietHoa`, `hyKhi`, `theTuLuyen`, `theUyThac`, `thePhucDuyen`, `theSanBoss`, `theBachYeu`, `tuTam`, `nuNhiHong`], No = 18e5, Po = 0.25, Fo = 0.3, Io = 0.15, Lo = 1e4, Ro = 4e3, zo = 45e3, Bo = 9e4, Vo = 18e4, Ho = 0.5, Uo = 0.5, Wo = 0.45, Go = (e2) => 1 + Wo * Math.max(0, e2 - 1), Y = { normal: { hp: 1, atk: 1, loot: 1, minLevel: 0 }, hard: { hp: 1.8, atk: 1.5, loot: 1.3, minLevel: 20 }, hell: { hp: 3, atk: 2.2, loot: 1.7, minLevel: 27 } }, Ko = (e2) => typeof e2 == `string` && Object.hasOwn(Y, e2), qo = { hp: Y.hard.hp, atk: Y.hard.atk, loot: Y.hard.loot }, Jo = (e2, t2 = `normal`) => {
  let n2 = Y[t2], r2 = e2.of ? qo : { hp: 1, atk: 1, loot: 1 };
  return { hp: n2.hp * r2.hp, atk: n2.atk * r2.atk, loot: n2.loot * r2.loot };
}, Yo = (e2, t2 = `normal`) => Math.max(e2.minLevel, Y[t2].minLevel), Xo = (e2, t2) => e2.scale ? Math.min(e2.scale[1], Math.max(e2.scale[0], t2)) : e2.tower ? Math.max(e2.minLevel, t2) : 0, Zo = `tinhTru`, Qo = 2.5, $o = 3.5, es = 4e-3;
function ts(e2, t2) {
  let n2 = e2.reduce((e3, t3) => e3 + t3[0], 0) / e2.length, r2 = e2.reduce((e3, t3) => e3 + t3[1], 0) / e2.length, [i2, a2] = e2[t2], o2 = i2 - n2, s2 = a2 - r2;
  return Math.abs(o2) >= Math.abs(s2) ? o2 < 0 ? `w` : `e` : s2 < 0 ? `n` : `s`;
}
var ns = 3.5, rs = 4e3, is = 7e3, as = 2500, os = 0.5, ss = 9e3, cs = 0.25, ls = `tinhToa`, us = 1.2, ds = 4e-3, fs = (e2) => e2.reduce((t2, n2, r2) => r2 ? t2 + Math.hypot(n2[0] - e2[r2 - 1][0], n2[1] - e2[r2 - 1][1]) : 0, 0);
function ps(e2, t2) {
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
var X = (e2) => e2.kills ?? T.vault, ms = (e2) => e2.guild ? `gboss` : e2.own ?? `vault`, hs = { map: `lacPhong`, x: 26.5, y: 27.5 }, gs = (e2, t2, n2 = Date.now()) => e2.vaults?.day === C(n2) ? e2.vaults.runs[t2.id] ?? 0 : 0, _s = (e2, t2, n2 = Date.now(), r2 = 0) => Math.max(0, t2.dailyRuns + r2 - gs(e2, t2, n2)), vs = (e2, t2, n2 = 0, r2 = `normal`) => {
  let i2 = ys(e2, t2, r2), a2 = e2.reward;
  return [...Gc(a2).map((e3) => ({ id: e3.id, qty: i2 === 1 ? e3.qty : Math.ceil(e3.qty * i2) })), ...a2.length ? [{ id: `onKiemThach`, qty: 1 }] : []];
}, ys = (e2, t2, n2 = `normal`) => (t2 >= e2.timeMs * 0.5 ? 1.5 : 1) * Jo(e2, n2).loot, bs = (e2, t2, n2 = 0) => n2 ? Math.min(t2, n2) : t2, xs = (e2, t2, n2 = 0) => Ee(bs(e2, t2, n2), X(e2)), Ss = (e2, t2) => t2 * Math.round(15 * X(e2) / T.vault);
function Cs(e2, t2, n2, r2) {
  let i2 = bs(e2, t2, Xo(e2, t2)), a2 = ms(e2), o2 = r2 ? 0.5 : 1;
  return { items: Kc(a2, vs(e2, 0, i2)).flatMap((e3) => {
    let t3 = Math.floor(e3.qty * n2 * o2);
    return t3 ? [{ id: e3.id, qty: t3 }] : [];
  }), tuVi: Math.floor(n2 * me(i2, X(e2)) * o2), drops: { act: a2, level: i2, kills: Math.floor(n2 * X(e2) * o2) } };
}
var ws = 1.068, Ts = 5e5, Es = 1e8, Ds = (e2, t2) => Ts * ws ** (t2 - 98) * (Es / Ts) ** ((e2 - 1) / 9), Os = (e2, t2 = 98) => Math.round(Ds(Math.min(10, Math.max(1, e2)), t2)), ks = 2.4, As = (e2) => 2 ** ((Math.min(e2, 98) - 98) / 12), js = 1.5, Ms = (e2) => e2.nv ? ((60 + 12 * e2.level) * Ns(e2.boss, e2.nv) - 60) / 12 : e2.level, Ns = (e2, t2) => Ds(e2 ? Math.min(t2, 4) : t2, 98) / 1e6, Ps = /* @__PURE__ */ new Map();
function Fs(e2, t2) {
  let n2 = `${e2.id}#${t2}`, r2 = Ps.get(n2);
  if (r2) return r2;
  let i2 = Ns(e2.boss, t2), a2 = e2.boss ? 10 : ks, o2 = e2.boss ? 2 : e2.elite ? js : 45 * As(e2.level), s2 = { ...e2, nv: t2, hp: Math.round(e2.hp * a2 * i2), atk: Math.round(e2.atk * o2 * i2), tuVi: Math.round(e2.tuVi * 6), linhThach: [Math.round(e2.linhThach[0] * 6), Math.round(e2.linhThach[1] * 6)] };
  return Ps.set(n2, s2), s2;
}
var Is = 0.6, Ls = { tier: 4, p: 1 / 4300 }, Rs = (e2) => 1 + 9 * Math.log(e2 / 1e6) / Math.log(100), zs = Ls.p * Is ** -(10 - Rs(Os(Ls.tier))), Bs = zs * 10, Vs = [[_n, 0.02], [xn, 0.04], [tn, 0.015], [Fn, 0.01]];
function Hs(e2) {
  if (!e2.nv) return [];
  let t2 = (e2.boss ? pn : Is) ** (10 - Rs(Os(e2.nv, e2.level)));
  return e2.boss ? Vs.map(([e3, n2]) => [e3, n2 * t2]) : [[_n, (e2.elite ? Bs : zs) * t2]];
}
var Us = (e2, t2, n2 = 98) => t2 >= 10 && n2 >= 98 || e2 <= Math.round(Ds(t2 + 1, n2));
function Ws(e2, t2, n2) {
  let r2 = 0, i2 = 1 / 0;
  for (let a2 of e2.spawns) {
    if (!a2.nv) continue;
    let e3 = Math.max(a2.x - t2, 0, t2 - a2.x - a2.w), o2 = Math.max(a2.y - n2, 0, n2 - a2.y - a2.h), s2 = e3 * e3 + o2 * o2;
    s2 < i2 && (i2 = s2, r2 = a2.nv);
  }
  return r2;
}
var Gs = { arena: { step: 20, max: 100, khoa: 1 }, vault: { step: 60, max: 300, khoa: 0 }, jade: { step: 10, max: 20, khoa: 1, cap: 2 } }, Ks = (e2) => e2 === `arena` ? Gs.arena : e2 === `jade` ? Gs.jade : e2.startsWith(`vault:`) ? Gs.vault : void 0, qs = (e2, t2, n2) => e2.uses?.day === C(n2) ? e2.uses.n[t2] ?? 0 : 0, Js = (e2, t2) => {
  let n2 = Ks(e2);
  return Math.min(n2.max, n2.step * (Math.max(0, t2) + 1));
}, Ys = (e2, t2) => t2 < (Ks(e2)?.khoa ?? 0), Xs = 1e3, Zs = [{ mult: 0.85, dpts: -60 }, { mult: 1, dpts: 0 }, { mult: 1.15, dpts: 60 }], Qs = Date.UTC(2026, 0, 5);
function $s(e2) {
  let t2 = Math.floor((Date.parse(e2.slice(1)) - Qs) / 6048e5), n2 = (t2 % 4 + 4) % 4;
  return { id: `S${Math.floor(t2 / 4)}`, week: n2 + 1 };
}
function ec(e2, t2) {
  let n2 = e2?.ss && e2.ss === $s(t2).id ? Math.max(0, (e2.sb ?? 0) - 1) : 0;
  return { pts: Math.max(Xs, Z[n2].min), keep: n2 };
}
function tc(e2, t2) {
  let n2 = e2.arena, r2 = Nn(t2), i2 = C(t2), a2 = $s(r2), o2 = n2?.wk === r2 ? n2.pts : ec(n2, r2).pts, s2 = n2?.day === i2 ? n2.used : 0;
  return { pts: o2, used: s2, left: Math.max(0, 5 + qs(e2, `arena`, t2) - s2), win: n2?.wk === r2 ? n2.win : 0, lose: n2?.wk === r2 ? n2.lose : 0, tier: n2?.wk === r2 ? n2.tier ?? 0 : ec(n2, r2).keep, season: { week: a2.week, best: n2?.ss === a2.id ? n2.sb ?? 0 : 0 } };
}
function nc(e2, t2) {
  let n2 = Nn(t2), r2 = C(t2), i2 = $s(n2).id, a2 = e2.arena ??= { wk: n2, pts: Xs, day: r2, used: 0, win: 0, lose: 0, ss: i2 };
  if (a2.wk !== n2) {
    a2.last = { wk: a2.wk, pts: a2.pts, ...a2.lost ? { lost: a2.lost } : {}, ...a2.won ? { won: a2.won } : {} };
    let e3 = ec(a2, n2);
    a2.ss !== i2 && (a2.ss && (a2.sb ?? 0) > 0 && (a2.sp = { s: a2.ss, t: a2.sb }), a2.ss = i2, a2.sb = 0), Object.assign(a2, { wk: n2, pts: e3.pts, win: 0, lose: 0, tier: e3.keep }), delete a2.lost, delete a2.won;
  }
  return a2.ss ??= i2, a2.day !== r2 && Object.assign(a2, { day: r2, used: 0 }), a2;
}
function rc(e2, t2, n2, r2) {
  let i2 = Nn(n2), a2 = C(n2), o2 = e2.arena && e2.arena.wk > i2 ? e2.arena : nc(e2, n2), s2 = o2.wk === i2 ? o2 : o2.last?.wk === i2 ? o2.last : void 0, c2 = t2 === 0 ? `buy` : t2 > 0 ? void 0 : s2 !== o2 || o2.win + o2.lose === 0 ? `idle` : (o2.def ?? []).filter((e3) => e3.n > 0 && C(e3.at) === a2).length >= 2 ? `cap` : void 0;
  return c2 && (t2 = 0), s2 && (s2.pts -= t2, t2 > 0 ? s2.lost = (s2.lost ?? 0) + t2 : t2 < 0 && (s2.won = (s2.won ?? 0) - t2)), r2 && (o2.def = [{ ...r2, at: n2, n: s2 && t2 ? -t2 : 0, ...c2 ? { why: c2 } : {} }, ...o2.def ?? []].filter((e3, t3) => t3 < 20 || e3.n > 0 && C(e3.at) === a2)), o2;
}
function ic(e2, t2) {
  if (!t2 || !t2.lost && !t2.won && !t2.last?.lost && !t2.last?.won && !t2.def) return e2;
  if (!e2) return structuredClone(t2);
  let n2 = (e3, t3) => {
    if (t3?.wk !== e3.wk) return e3;
    let n3 = Math.max(0, (t3.lost ?? 0) - (e3.lost ?? 0)), r3 = Math.max(0, (t3.won ?? 0) - (e3.won ?? 0));
    return n3 || r3 ? { ...e3, pts: e3.pts - n3 + r3, ...n3 ? { lost: t3.lost } : {}, ...r3 ? { won: t3.won } : {} } : e3;
  }, r2 = { wk: e2.wk, pts: e2.pts, ...e2.lost ? { lost: e2.lost } : {}, ...e2.won ? { won: e2.won } : {} }, i2 = e2.wk < t2.wk ? { ...t2, ...t2.last?.wk === e2.wk ? { last: r2 } : {} } : e2;
  return { ...n2(i2, t2), ...i2.last ? { last: n2(i2.last, t2.wk === i2.last.wk ? t2 : t2.last) } : {}, ...t2.def ? { def: t2.def } : {} };
}
function ac(e2, t2) {
  let n2 = e2.arena;
  return n2?.wk === t2 ? n2.pts : n2?.last?.wk === t2 ? n2.last.pts : 0;
}
function oc(e2, t2, n2) {
  let r2 = 1 / (1 + 10 ** ((n2 - t2) / 400)), i2 = Math.round(32 * (+!!e2 - r2));
  return e2 ? Math.max(1, i2) : Math.min(-1, i2);
}
var sc = (e2) => {
  let t2 = G(e2);
  return { name: e2.name, sect: e2.sect, gender: e2.appearance.gender, ...Wn(e2), level: We(e2), power: za(e2), stats: t2, root: e2.root, ...e2.dq ? { dq: e2.dq } : {} };
};
function cc(e2, t2, n2) {
  let r2 = e2.stats, i2 = (e3) => Math.round(e3 * t2), a2 = { ...r2, maxHp: i2(r2.maxHp), patk: i2(r2.patk), matk: i2(r2.matk), def: i2(r2.def), res: i2(r2.res) };
  return { name: ``, sect: e2.sect, gender: n2 % 2 ? `nu` : `nam`, level: e2.level, power: Math.round(e2.power * t2), stats: a2, root: e2.root, bot: true };
}
var lc = (e2) => Math.round(1100 / e2.stats.aspd);
function uc(e2, t2, n2) {
  let r2 = c(n2), a2 = [e2, t2], o2 = [e2.stats.maxHp, t2.stats.maxHp], s2 = [...o2], l2 = [Math.round(r2() * lc(e2)), Math.round(r2() * lc(t2))], u2 = [];
  for (let e3 = 0; e3 < 60 && s2[0] > 0 && s2[1] > 0; e3++) {
    let e4 = l2[0] <= l2[1] ? 0 : 1, t3 = 1 - e4, n3 = a2[e4], c2 = a2[t3], f2 = _[n3.sect].dmgType === `mag`, p2 = r2() < 0.3, h2 = pr({ level: n3.level, atk: f2 ? n3.stats.matk : n3.stats.patk, crit: n3.stats.crit, critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, root: n3.root, hit: n3.stats.hit, pen: n3.stats.pen, elemAtk: n3.stats.elemAtk }, { def: f2 ? c2.stats.res : c2.stats.def, dodge: c2.stats.dodge, dmgTakenPct: c2.stats.dmgTakenPct, element: _[c2.sect].element, critRes: c2.stats.critRes, critDmgRes: c2.stats.critDmgRes, elemRes: c2.stats.elemRes }, p2 ? 2.2 : 1, _[n3.sect].element, r2), g2 = h2.dodged ? 0 : Math.max(1, Math.round(h2.dmg * jr({ dq: n3.dq, hp: 1, crit: d(n3.stats.crit, c2.stats.critRes), critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, level: n3.level }, { dq: c2.dq, hp: 1, def: f2 ? c2.stats.res : c2.stats.def, dmgTakenPct: c2.stats.dmgTakenPct }) * ae(n3.stats, c2.stats) * m(n3.sect, n3.level) / m(c2.sect, c2.level) * i(c2.sect, _[n3.sect].element)));
    s2[t3] = Math.max(0, s2[t3] - g2), g2 && n3.stats.lifesteal > 0 && (s2[e4] = Math.min(o2[e4], s2[e4] + Math.round(g2 * n3.stats.lifesteal))), g2 && c2.stats.reflect > 0 && (s2[e4] = Math.max(1, s2[e4] - Math.round(g2 * c2.stats.reflect))), u2.push({ t: l2[e4], by: e4, dmg: g2, crit: h2.crit, dodged: h2.dodged, skill: p2, hp: [s2[0], s2[1]] }), l2[e4] = l2[e4] + Math.round(lc(n3) * (p2 ? 1.4 : 1));
  }
  return { win: s2[1] <= 0 || s2[0] > 0 && s2[0] / o2[0] >= s2[1] / o2[1], log: u2, hp: s2, max: o2 };
}
function dc(e2, t2) {
  let n2 = { id: bn.arena.token, qty: e2 ? yn.win : yn.lose };
  return e2 ? [n2, { id: bn.tuyetKy.token, qty: 1 }] : [n2];
}
var fc = [{ top: 1, items: [{ id: `lenhKiemTon`, qty: 1 }, { id: `onKiemThach`, qty: 30 }] }, { top: 10, items: [{ id: `lenhKiemHao`, qty: 1 }, { id: `onKiemThach`, qty: 18 }] }, { top: 50, items: [{ id: `lenhKiemKhach`, qty: 1 }, { id: `onKiemThach`, qty: 9 }] }], pc = (e2) => fc.find((t2) => e2 <= t2.top), mc = `luanKiemDai`, hc = [21.5, 11.5], gc = 3e3, _c = 3e4, vc = 9e4, yc = 5e3, bc = 2e4, Z = [{ id: `dong`, min: 0 }, { id: `bac`, min: 1050 }, { id: `vang`, min: 1150 }, { id: `ngoc`, min: 1300 }, { id: `thien`, min: 1500 }];
function xc(e2) {
  let t2 = 0;
  return Z.forEach((n2, r2) => {
    e2 >= n2.min && (t2 = r2);
  }), { i: t2, id: Z[t2].id, min: Z[t2].min, next: Z[t2 + 1]?.min };
}
var Sc = 0.15, Cc = (e2) => 1 + Sc * xc(e2).i, wc = [0, 3, 5, 8, 12];
function Tc(e2) {
  let t2 = xc(e2.pts).i, n2 = e2.tier ?? 0, r2 = [];
  for (let e3 = n2 + 1; e3 <= t2; e3++) r2.push(e3);
  return t2 > n2 && (e2.tier = t2), e2.sb = Math.max(e2.sb ?? 0, t2), r2;
}
var Ec = [{ qty: 0 }, { qty: 10 }, { qty: 20 }, { qty: 35 }, { qty: 60, title: `thienBangKiem` }], Dc = (e2) => e2 === 1 ? 60 : e2 <= 3 ? 40 : e2 <= 10 ? 20 : 0, Oc = 1.1, kc = 0.5, Ac = 11e3;
function jc(e2) {
  let t2 = S(e2), n2 = Fe[t2 - 1], r2 = Math.min(y, (Fe[t2] ?? y + 1) - 1), i2 = 0;
  for (let e3 = n2; e3 <= r2; e3++) i2 += Ie(e3) / Ac;
  return { t: t2, lo: n2, hi: r2, days: Math.max(1, i2) };
}
function Mc(e2) {
  let t2 = T, n2 = t2.vault * (e2 >= Y.hard.minLevel ? Y.hard.loot : 1);
  return { vault: (e2 >= 15 ? n2 * 3 : 0) + (e2 >= 53 ? n2 * 3 * qo.loot : 0), tinhKhu: e2 >= E.minLevel && sn.includes(E) ? X(E) * E.dailyRuns * Y.hard.loot : 0, tinhKieu: e2 >= D.minLevel && sn.includes(D) ? X(D) * D.dailyRuns * Y.hard.loot : 0, gboss: e2 >= 9 ? t2.vault : 0, tide: t2.tide[2] * 3, arena: e2 >= 9 ? t2.arena.win * 3 + t2.arena.lose * 2 : 0, war: e2 >= 9 ? t2.war.win * 1 : 0, contest: e2 >= 20 ? t2.contest * 2 : 0, siege: e2 >= 20 ? t2.siege.win * Mt : 0, thiDau: e2 >= Jn ? qn.top8 * Yn : 0, daily: 360, boss: 900, fieldLeader: e2 >= St.minLevel ? Dt + St.kills * St.chestsPerDay : 0, tongVan: e2 >= Jt.minLevel ? qt : 0, worldBoss: e2 >= Lt ? Ft : 0, thuongHoi: e2 >= 15 ? t2.thuongHoi.chest : 0 };
}
var Nc = (e2) => Object.values(Mc(e2)).reduce((e3, t2) => e3 + (t2 ?? 0), 0), Pc = (e2, t2, n2, r2, i2, a2) => {
  let o2 = (e3) => Math.round(i2 + (Math.min(r2, Math.max(n2, e3)) - n2) / (r2 - n2) * (a2 - i2));
  return [o2(e2), o2(t2)];
}, Fc = () => Oo.filter((e2) => !e2.bt), Ic = /* @__PURE__ */ new Map();
function Lc(e2, t2) {
  let n2 = `${e2}|${t2 ?? ``}`, r2 = Ic.get(n2);
  if (r2) return r2;
  let { t: i2, lo: a2, hi: o2, days: s2 } = jc(e2), c2 = An(i2, 15, true), l2 = {}, u2 = (e3, t3) => {
    t3 > 0 && (l2[e3] = (l2[e3] ?? 0) + t3 / s2);
  };
  u2(`hoPhuThach`, 6 * c2.wards), u2(`cuongHoaThach`, 6 * c2.stones), o2 >= mn.minLevel && u2(`honNguyenThach`, 6 * Mn(i2, 10).stones / 2);
  for (let e3 of rt) if (e3 !== `artifact`) for (let t3 of Et(i2, e3, `thaiHu`)?.mats ?? []) t3.item === `taiTaoTinh` && u2(t3.item, t3.qty);
  let [d2, f2] = Pc(a2, o2 + 1, 15, y + 1, 1, 50), p2 = 0;
  for (let e3 = d2; e3 < f2; e3++) p2 += zn(e3).kiemTinh;
  u2(Ln, p2);
  let [m2, h2] = Pc(a2, o2 + 1, 24, y + 1, 0, ot), g2 = 0;
  for (let e3 = m2; e3 < h2; e3++) g2 += Oe(e3).yeuHuyet;
  u2(Re, g2), o2 >= 27 && u2(Ge, 3 * s2);
  let [ee2, te2] = Pc(a2, o2 + 1, 54, y + 1, 0, 150), ne2 = 0;
  for (let e3 = ee2; e3 < te2; e3++) ne2 += Pn(e3, a2).van;
  if (u2(it, ne2), t2) {
    let e3 = 0;
    for (let t3 = En(lt(Math.max(0, a2 - 1)).realm); t3 < En(lt(o2).realm); t3++) e3 += Dn(t3).phach;
    u2(rn(t2), e3);
  }
  return Ic.set(n2, l2), l2;
}
var Rc = `*biTich`, zc = `*thuThu`, Bc = `*gem2`, Vc = `*gem3`, Hc = [{ act: `arena`, id: `onKiemThach`, from: 15, day: 4 }, { act: `worldBoss`, id: ne, from: g.minLevel, day: 24 }, { act: `fieldLeader`, id: Ke, from: Cn.minLevel, day: 3 }, { act: `fieldLeader`, id: ze, from: Cn.minLevel, day: 9e-3 }, { act: `fieldLeader`, id: Bc, from: 0, day: 10 }, { act: `fieldLeader`, id: Vc, from: 0, day: 0.6 }, { act: `contest`, id: ue, from: Ht.minLevel, day: 18 }, { act: `contest`, id: Rc, from: Ht.minLevel, day: 0.36 }, { act: `tongVan`, id: `thuHonThach`, from: 0, day: 0.53 }, { act: `siege`, id: `thanTuongHon`, from: 36, day: 0.2 }, { act: `gboss`, id: `thaiSoLinhDich`, from: 27, day: 3 }, { act: `gboss`, id: Zt, from: 0, day: 2 }, { act: `tide`, id: `thuNoan`, from: 0, day: 0.7 }, { act: `tide`, id: zc, from: 0, day: 0.4 }, { act: `tide`, id: `thuLinhChau`, from: 0, day: 2 }, { act: `tongVan`, id: `boiLinhDan`, from: 0, day: 3 }, { act: `tinhKhu`, id: pe, from: E.minLevel, day: ce.stone }, { act: `tinhKieu`, id: $e, from: D.minLevel, day: ve.dang }, { act: `fieldLeader`, id: je, from: 63, day: ce.van }, { act: `tide`, id: Pe, from: 54, day: 2 }, ...Te.map((e2) => ({ act: Xt(fe(e2.el, 3))[0], id: fe(e2.el, 3), from: 50, day: 0.07 }))];
function Uc(e2, t2) {
  let n2 = {}, r2 = (e3, t3, r3) => {
    if (r3 > 0) {
      let i2 = n2[e3] ??= {};
      i2[t3] = (i2[t3] ?? 0) + r3;
    }
  };
  for (let [n3, i2] of Object.entries(Lc(e2, t2))) {
    let e3 = Xt(n3), t3 = e3.find((e4) => e4 !== `daily`) ?? e3[0];
    t3 && r2(t3, n3, i2 * Oc);
  }
  for (let e3 of Fc()) for (let t3 of e3.mats) r2(`daily`, t3.item, t3.qty * 6 * Oc);
  for (let t3 of Hc) e2 >= t3.from && r2(t3.act, t3.id, t3.day);
  return r2(`fieldLeader`, fe(t2 ?? bl(e2).element, 1), Nc(e2) * Kn * on.normal + ul * In), n2;
}
var Wc = /* @__PURE__ */ new Set([`hoPhuThach`, `honNguyenThach`, `cuongHoaThach`, Ut, Ln, Re, Ge, it]), Q = (e2) => Wc.has(e2) || e2.startsWith(`tinhPhach_`), Gc = (e2) => e2.filter((e3) => !Q(e3.id)), Kc = (e2, t2) => t2.filter((t3) => !Q(t3.id) && xt(e2, t3.id)), qc = (e2) => Math.min(1, 8 / jc(e2).days);
function Jc(e2, t2, n2) {
  let r2 = qc(t2);
  return e2.map((e3) => Q(e3.id) && r2 < 1 ? { ...e3, qty: Math.floor(e3.qty * r2) + +(n2() < e3.qty * r2 % 1) } : e3).filter((e3) => e3.qty > 0);
}
var Yc = new Set(Hc.map((e2) => `${e2.act}|${e2.id}`)), Xc = (e2, t2) => Q(e2) || !!t2 && Yc.has(`${t2}|${e2}`) || Gt.includes(e2) || /^(gem_|biTich_|thuThu_)/.test(e2), Zc = (e2) => e2.capKey === `fieldLeader` ? `fieldLeader` : e2.worldBoss ? `worldBoss` : e2.boss ? `boss` : e2.elite || e2.rare ? `field` : null, Qc = (e2, t2) => !Bt.has(t2) && xt(e2, t2) && !(Xt(t2).length > 0 && Xc(t2, e2)), $c = (e2) => e2 === null || e2 === `boss` || e2 === `worldBoss` || e2 === `field`, el = (e2, t2, n2, r2, i2) => tl(e2, t2, n2, r2, i2).want;
function tl(e2, t2, n2, r2, i2) {
  let a2 = /* @__PURE__ */ new Map(), o2 = Mc(t2)[e2] ?? 0;
  if (n2 <= 0) return { want: a2, m: 1, own: /* @__PURE__ */ new Set() };
  if (o2 > 0) for (let [i3, s3] of Object.entries(Uc(t2, r2)[e2] ?? {})) a2.set(i3, (a2.get(i3) ?? 0) + n2 / o2 * s3);
  let s2 = il[e2], c2 = s2 ? rl * nl * s2.min * (n2 / s2.kills()) : 0, l2 = al(a2, r2), u2 = l2 > 0 && l2 < c2 ? c2 / l2 : 1, d2 = new Set(a2.keys());
  if (u2 > 1) for (let [e3, t3] of a2) a2.set(e3, t3 * u2);
  for (let e3 of Hn(i2, `exchange`)) a2.set(e3.exchange.token, (a2.get(e3.exchange.token) ?? 0) + n2 * e3.exchange.chance);
  return { want: a2, m: u2, own: d2 };
}
var nl = 0.8, rl = 1.2, il = { vault: { min: 7, kills: () => T.vault }, gboss: { min: 8, kills: () => T.vault }, tide: { min: 20, kills: () => T.tide[2] }, arena: { min: 1.5, kills: () => T.arena.win }, war: { min: 20, kills: () => T.war.win }, contest: { min: Math.max(...Ot.map(Vt)), kills: () => kt(1) }, siege: { min: 30, kills: () => T.siege.win }, tongVan: { min: 17, kills: () => qt }, fieldLeader: { min: 5, kills: () => St.kills }, worldBoss: { min: 10, kills: () => zt.ranks[0][1] }, thuongHoi: { min: 30, kills: () => T.thuongHoi.chest } }, al = (e2, t2) => [...e2].reduce((e3, [n2, r2]) => e3 + Bn({ items: [{ id: $(n2, () => 0, t2), qty: 1 }] }) * r2, 0);
function $(e2, t2, n2) {
  let r2 = (e3) => e3[Math.floor(t2() * e3.length)];
  if (e2 === Rc) {
    let e3 = ht.filter((e4) => !n2 || e4.el === n2);
    return Ze(r2(e3.length ? e3 : ht).id);
  }
  return e2 === zc ? ut(r2(st).id) : e2 === Bc || e2 === Vc ? fe(r2(xe).el, e2 === Bc ? 2 : 3) : e2;
}
function ol(e2, t2, n2, r2, i2, a2 = Date.now()) {
  let o2 = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Map(), c2 = [], l2 = (e3) => Math.floor(e3) + +(r2() < e3 % 1), { want: u2, m: d2, own: f2 } = tl(e2, t2, n2, i2, a2), p2 = (e3, t3) => {
    if (t3 <= 0) return;
    let n3 = $(e3, r2, i2), a3 = d2 > 1 && f2.has(e3) ? t3 - Math.min(t3, l2(t3 / d2)) : 0;
    t3 > a3 && o2.set(n3, (o2.get(n3) ?? 0) + t3 - a3), a3 && s2.set(n3, (s2.get(n3) ?? 0) + a3);
  };
  for (let [t3, n3] of u2) {
    if (e2 === `daily` && Gt.includes(t3)) {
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
var sl = (e2, t2, n2, r2) => [...el(e2, t2, n2, r2, 0)].filter(([, e3]) => e3 >= 0.1).map(([e3, t3]) => ({ id: $(e3, () => 0, r2), qty: Math.max(1, Math.round(t3)), ...t3 < 1 ? { p: t3 } : {} }));
function cl(e2, t2, n2) {
  let r2 = e2 === `daoHoa` ? void 0 : il[e2];
  if (!r2 || !Yt.has(e2)) return null;
  let i2 = n2 ? Ct[n2].tuViMult ?? 1 : 1, a2 = n2 ? Vt(n2) : r2.min, o2 = e2 === `thuongHoi` ? T.thuongHoi.step * 10 * q.reduce((e3, t3) => e3 + t3.pct / 100 * t3.k, 0) + r2.kills() : r2.kills(), s2 = me(t2, o2) * (e2 === `war` ? de : 1) * i2, c2 = tt(t2) * Ne(t2) * a2;
  return { n: s2, x: c2 > 0 ? s2 / c2 : 0, pvp: e2 === `war` || e2 === `siege` || e2 === `contest` || e2 === `arena` };
}
function ll(e2, t2, n2 = 4) {
  let r2 = { gem_: () => $(Bc, () => 0, t2), tinhPhach_: () => rn(t2 ?? `kim`), thuThu_: () => $(zc, () => 0), biTich_: () => $(Rc, () => 0, t2) }, i2 = e2 === `daoHoa` ? [] : [...Rt[e2], ...Kt.filter(([t3, n3]) => n3 === e2 && r2[t3]).map(([e3]) => r2[e3]())];
  return { items: [...new Set(i2)].slice(0, n2), tuVi: Yt.has(e2), gear: e2 === `boss` || e2 === `worldBoss` };
}
var ul = 8e3, dl = null, fl = null, pl = () => fl ??= new Set(at.filter((e2) => !e2.vault && !e2.war && !e2.instanced && e2.hoangLang === void 0 && !e2.contest).flatMap((e2) => e2.spawns.map((e3) => e3.monster))), ml = () => dl ??= Object.values(w).filter((e2) => pl().has(e2.id) && !e2.boss && !e2.elite && !e2.rare && !e2.champ).sort((e2, t2) => e2.level - t2.level), hl = (e2) => pl().has(e2), gl = (e2) => !!e2.boss && !!e2.worldBoss && S(e2.level) >= 10, _l = (e2) => gl(e2) ? en([[Fn, an]], S(e2.level))[0][1] : 0, vl = (e2) => e2.nv ? Hs(e2) : !e2.boss || S(e2.level) < 10 ? [] : en(e2.worldBoss ? fn.world : hl(e2.id) ? fn.field : [], S(e2.level)), yl = (e2) => ml().some((t2) => t2.id === e2 || t2.id === w[e2]?.base), bl = (e2) => {
  let t2 = ml(), n2 = t2[0];
  for (let r2 of t2) if (r2.level <= e2) n2 = r2;
  else break;
  return n2;
}, xl = (e2) => {
  let t2 = bl(e2);
  return (t2.linhThach[0] + t2.linhThach[1]) / 2;
}, Sl = (e2, t2) => Math.round(e2.h * 500 * xl(t2));
export { nc as $, fi as $i, ao as $n, ji as $r, hs as $t, Jc as A, Mr as Aa, Fi as Ai, Po as An, ka as Ar, Os as At, bc as B, Xn as Ba, Qr as Bi, xo as Bn, ya as Br, as as Bt, yl as C, wr as Ca, Zi as Ci, Io as Cn, Ra as Cr, ks as Ct, Uc as D, Cr as Da, Wi as Di, No as Dn, Ha as Dr, Ws as Dt, Zc as E, Pr as Ea, Ni as Ei, Mo as En, Ua as Er, Es as Et, _l as F, hr as Fa, bi as Fi, Co as Fn, Ta as Fr, rs as Ft, Xs as G, A as Ga, mi as Gi, so as Gn, ia as Gr, ls as Gt, mc as H, $n as Ha, Vr as Hi, _o as Hn, Na as Hr, qo as Ht, Zs as I, gr as Ia, yi as Ii, So as In, Ca as Ir, os as It, Sc as J, or as Ja, di as Ji, Qa as Jn, ua as Jr, us as Jt, Z as K, cr as Ka, Kr as Ki, Xa as Kn, ra as Kr, Zo as Kt, yc as L, pr as La, vi as Li, po as Ln, wa as Lr, ss as Lt, vl as M, Tr as Ma, Xi as Mi, mo as Mn, Ma as Mr, Hs as Mt, jc as N, Ar as Na, gi as Ni, q as Nn, Ba as Nr, Fs as Nt, Kc as O, H as Oa, Vi as Oi, Oo as On, za as Or, As as Ot, Gc as P, Nr as Pa, _i as Pi, fo as Pn, Sa as Pr, is as Pt, dc as Q, rr as Qa, ii as Qi, co as Qn, Di as Qr, Ho as Qt, vc as R, B as Ra, Xr as Ri, vo as Rn, Pa as Rr, cs as Rt, Sl as S, V as Sa, Qi as Si, xs as Sn, Ea as Sr, Is as St, Qc as T, Lr as Ta, Ui as Ti, jo as Tn, va as Tr, zs as Tt, gc as U, Qn as Ua, W as Ui, go as Un, oa as Ur, es as Ut, _c as V, ur as Va, Hr as Vi, wo as Vn, Ga as Vr, Qo as Vt, Ec as W, nr as Wa, oi as Wi, ho as Wn, aa as Wr, $o as Wt, rc as X, Zn as Xa, Rr as Xi, ro as Xn, la as Xr, zo as Xt, fc as Y, dr as Ya, ni as Yi, Ka as Yn, ca as Yr, Y as Yt, oc as Z, lr as Za, U as Zi, uo as Zn, Oi as Zr, Uo as Zt, el as _, Er as _a, Pi as _i, Xo as _n, Wa as _r, Ls as _t, Ac as a, $r as aa, Ai as ai, Ko as an, no as ar, ac as at, Xc as b, xr as ba, Ei as bi, Cs as bn, La as br, js as bt, Mc as c, zr as ca, Ji as ci, ts as cn, to as cr, sc as ct, cl as d, hi as da, xi as di, bs as dn, xa as dr, Dc as dt, Zr as ea, ea as ei, Bo as en, lo as er, $s as et, ol as f, Or as fa, zi as fi, ys as fn, ja as fr, Gs as ft, Lc as g, Dr as ga, wi as gi, vs as gn, Da as gr, qs as gt, Q as h, br as ha, na as hi, Go as hn, Aa as hr, Js as ht, kc as i, Wr as ia, Hi as ii, Ro as in, Za as ir, tc as it, al as j, jr as ja, Gi as ji, Ao as jn, fa as jr, Us as jt, qc as k, _r as ka, Ki as ki, ko as kn, Oa as kr, Ms as kt, Nc as l, Yr as la, Si as li, Yo as ln, io as lr, ic as lt, gl as m, Fr as ma, ta as mi, ms as mn, da as mr, Ys as mt, rl as n, pi as na, Yi as ni, Lo as nn, Ja as nr, Cc as nt, nl as o, ui as oa, Bi as oi, ps as on, eo as or, pc as ot, sl as p, mr as pa, Ti as pi, Jo as pn, ba as pr, Ks as pt, wc as q, sr as qa, si as qi, $a as qn, sa as qr, ds as qt, il as r, li as ra, Ii as ri, Vo as rn, qa as rr, Tc as rt, ul as s, ci as sa, Li as si, fs as sn, K as sr, cc as st, Oc as t, ai as ta, qi as ti, Wo as tn, Ya as tr, xc as tt, ll as u, Jr as ua, ki as ui, X as un, oo as ur, uc as ut, xl as v, Sr as va, Mi as vi, _s as vn, G as vr, Ts as vt, hl as w, Ir as wa, $i as wi, Fo as wn, ga as wr, ws as wt, $c as x, yr as xa, Ci as xi, Ss as xn, Fa as xr, Bs as xt, bl as y, vr as ya, Ri as yi, gs as yn, Va as yr, Vs as yt, hc as z, j as za, Gr as zi, bo as zn, ma as zr, ns as zt };
