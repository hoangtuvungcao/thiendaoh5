// Thiên Kiếp Lục — src/game/data/activityDrops.kd.js
import { A as e, D as t, E as n, Kt as r, Ot as i, Vt as a, Wt as o, Z as s, _n as c, _t as l, a as u, bt as d, dt as f, fn as p, gn as m, ht as h, it as g, kt as _, mt as v, n as y, rt as ee, sn as te, t as ne, un as re, w as ie, wt as b, xt as x, yt as ae } from "./nguyenThan.kd.js";
import { Ad as oe, Af as se, Cd as ce, Cg as S, Dh as C, Fd as le, Gt as ue, Hd as de, Hh as fe, Ht as pe, Ia as w, Jp as me, Kh as he, Ku as ge, Ld as _e, Lh as ve, Md as ye, Mf as be, Mt as T, Nf as xe, Qp as Se, Qs as E, Rf as Ce, Rh as we, Ri as Te, Ta as Ee, Tn as De, Tt as D, Ud as Oe, Uf as ke, Ut as Ae, Uu as je, Vf as Me, Vh as Ne, Xt as Pe, Zd as Fe, Zh as Ie, Zt as Le, _d as Re, _n as ze, _p as Be, a as Ve, an as He, d_ as Ue, dd as We, ed as Ge, ef as Ke, fo as qe, gg as Je, gn as Ye, in as Xe, jd as Ze, jf as Qe, kf as $e, ll as et, lo as tt, m as O, mm as nt, nd as rt, nm as k, pm as it, r as A, rd as at, rn as ot, sd as st, sn as ct, t as lt, ti as ut, u_ as dt, ud as ft, wc as pt, wp as mt, zd as ht, zh as gt, zi as _t } from "./maps.kd.js";
import { Bp as vt, Cf as yt, Ci as bt, F as j, Gf as xt, Iu as St, Js as Ct, Kf as wt, Ks as Tt, Ms as Et, Pc as Dt, Qf as Ot, R as kt, Tc as At, Vp as jt, Wa as Mt, Yf as Nt, Za as Pt, Zf as Ft, Zi as It, Zn as Lt, _s as Rt, ac as zt, cc as Bt, cp as Vt, dp as Ht, ec as Ut, ff as M, fn as Wt, gf as Gt, gp as Kt, hc as qt, hf as Jt, ht as Yt, ln as Xt, np as Zt, oc as Qt, ol as $t, or as en, qa as tn, qf as nn, r as rn, rp as an, t as on, vf as sn, xf as cn, xp as ln, yf as un, zo as dn } from "./tongVan.kd.js";
import { $c as fn, $l as N, $s as pn, Bn as mn, Bo as hn, Cr as gn, Ho as _n, Hr as vn, Io as yn, Ja as bn, La as xn, Ln as Sn, Nn as Cn, Po as wn, Rl as Tn, Rn as En, Ro as Dn, Si as P, Sn as On, Vn as kn, Xa as An, Xc as jn, au as Mn, co as Nn, cu as F, er as Pn, gc as Fn, gs as In, ho as Ln, io as Rn, ko as zn, lc as I, mc as Bn, mu as Vn, oo as Hn, su as Un, tu as L, uu as Wn, vs as Gn, wn as Kn, xo as qn, yl as Jn, yn as Yn, zc as Xn, zr as Zn } from "./tinhVuc.kd.js";
import { l as Qn } from "./farm.kd.js";
import { a as $n, c as er, u as tr } from "./thiDau.kd.js";
var R = { hit: 0.5, hitMax: 0.2, pen: 0.5 }, nr = 0.08, z = (e2, t2) => e2 / (e2 + 60 + 12 * t2), rr = (e2, t2) => e2 * (60 + 12 * t2) / (1 - e2);
function ir(e2, t2, n2, r2, i2, a2 = {}) {
  let o2 = a2.dodgeMult ?? 1, s2 = a2.canDodge === false ? 1 : i2();
  if (s2 < Math.max(0, t2.dodge - (e2.hit ?? 0)) * o2) return { dmg: 0, crit: false, dodged: true, elementMult: 1 };
  let c2 = s2 < t2.dodge * o2, u2 = te(r2, t2.element), f2 = u2 > 1 ? Math.max(1, u2 + (e2.elemAtk ?? 0) - (t2.elemRes ?? 0)) : u2, p2 = a2.canCrit !== false && i2() < d(e2.crit, t2.critRes) + (e2.critBonus ?? 0), m2 = (a2.maxMit === void 0 ? t2.def : Math.min(t2.def, rr(a2.maxMit, e2.level))) * (1 - (a2.pen ?? 0)), h2 = e2.pen ?? 0, g2 = 1 - z(m2 * (1 - h2), e2.level), _2 = g2 / (1 - z(m2, e2.level)), v2 = a2.pve ? Math.max(1, (1 + R.pen * h2) / _2) * (1 + R.hit * Math.min(R.hitMax, Math.max(0, (e2.hit ?? 0) - t2.dodge))) : 1, y2 = e2.atk * n2 * g2 * v2 * f2 * (1 + (e2.root ? re(e2.root) : 0)) * Math.max(0.1, 1 + e2.dmgPct) * Math.max(0.1, 1 + t2.dmgTakenPct) * (p2 ? l(e2.critDmg, t2.critDmgRes) : 1) * (a2.extraMult ?? 1) * (0.92 + 0.16 * i2()), ee2 = h2 > 0 && (a2.pve ? Math.max(_2, 1 + R.pen * h2) : _2) >= 1.08;
  return { dmg: Math.max(1, Math.round(y2)), crit: p2, dodged: false, elementMult: f2, ...c2 && { sure: c2 }, ...ee2 && { pierce: ee2 } };
}
var ar = [`sat`, `ho`, `hoa`], or = (e2) => e2 === `sat` || e2 === `ho` || e2 === `hoa`, sr = () => ({ pick: [], vi: 0, dn: 0, tv: 0 }), cr = (e2) => Math.max(0, Math.min(9, e2 - 90 + 1)), lr = [1, 1, 1.5, 1, 1, 1.5, 1, 1, 2], ur = (e2) => e2 === 2 || e2 === 5 || e2 === 8, dr = { sat: { patkPct: 28e-4, matkPct: 28e-4, critDmg: 26e-4 }, ho: { maxHpPct: 9e-3, defPct: 6e-3, resPct: 6e-3, critRes: 2e-3 }, hoa: { cdr: 2e-3, healPct: 6e-3, patkPct: 15e-4, matkPct: 15e-4, maxHpPct: 3e-3 } }, fr = { sat: { mods: { dmgPct: 35e-4 }, hp: `full` }, ho: { mods: { dmgTakenPct: -0.01 }, hp: `low` }, hoa: { mods: { speedPct: 0.01, healOut: 0.01 }, hp: `any` } }, pr = 1e5, B = (e2) => 4 + Math.floor(Math.max(0, e2) / 4), mr = (e2, t2) => Math.round(0.02 * tt(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100, hr = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += B(r2);
  return n2;
}, gr = (e2) => {
  let t2 = 0, n2 = Math.max(0, Math.floor(e2));
  for (; n2 >= B(t2); ) n2 -= B(t2), t2++;
  return { n: t2, left: n2 };
}, _r = { sat: { patkPct: 19e-5, matkPct: 19e-5, dmgPct: 6e-5 }, ho: { maxHpPct: 86e-5, defPct: 46e-5, resPct: 46e-5 }, hoa: { patkPct: 1e-4, matkPct: 1e-4, maxHpPct: 4e-4, healPct: 25e-5 } }, vr = { 10: `dao10`, 50: `dao50`, 100: `dao100` }, yr = [50, 100];
function V(e2, t2 = 1) {
  let n2 = [];
  if (!e2?.pick.length) return {};
  if (e2.pick.forEach((e3, r2) => {
    n2.push(br(dr[e3], lr[r2] ?? 1));
    let i2 = fr[e3];
    ur(r2) && (i2.hp === `any` || (i2.hp === `full` ? t2 >= 0.9 : t2 < 0.5)) && n2.push(i2.mods);
  }), e2.vi > 0) for (let t3 of ar) {
    let r2 = e2.pick.filter((e3) => e3 === t3).length;
    r2 && n2.push(br(_r[t3], e2.vi * r2 / e2.pick.length));
  }
  return x(n2);
}
var br = (e2, t2) => {
  let n2 = {};
  for (let r2 in e2) n2[r2] = e2[r2] * t2;
  return n2;
};
function xr(e2, t2, n2 = 1) {
  if (!t2?.pick.length) return e2;
  let r2 = V(t2, n2), i2 = (e3) => r2[e3] ?? 0;
  return { ...e2, patk: Math.round(e2.patk * (1 + i2(`patkPct`))), matk: Math.round(e2.matk * (1 + i2(`matkPct`))), def: Math.round(e2.def * (1 + i2(`defPct`))), res: Math.round(e2.res * (1 + i2(`resPct`))), maxHp: Math.round(e2.maxHp * (1 + i2(`maxHpPct`))), critDmg: e2.critDmg + i2(`critDmg`), critRes: Math.min(f.critRes, e2.critRes + i2(`critRes`)), cdr: Math.min(ee, e2.cdr + i2(`cdr`)), healPct: e2.healPct + i2(`healPct`), dmgPct: e2.dmgPct + i2(`dmgPct`), dmgTakenPct: e2.dmgTakenPct + i2(`dmgTakenPct`), speed: e2.speed * (1 + i2(`speedPct`)), healOut: Math.min(f.healOut, e2.healOut + i2(`healOut`)) };
}
function Sr(e2, t2) {
  if (!e2.dq?.pick.length && !t2.dq?.pick.length) return 1;
  let n2 = V(e2.dq, e2.hp), r2 = V(t2.dq, t2.hp), i2 = n2.patkPct ?? 0, a2 = n2.critDmg ?? 0, o2 = n2.dmgPct ?? 0, s2 = r2.defPct ?? 0, c2 = r2.maxHpPct ?? 0, l2 = r2.dmgTakenPct ?? 0, u2 = (t3) => 1 + Math.max(0, e2.crit) * (t3 - 1), d2 = t2.def * (1 + s2 / 2) / (1 + s2);
  return (1 + i2 / 2) / (1 + i2) * (u2(e2.critDmg - a2 / 2) / u2(e2.critDmg)) * (Math.max(0.1, 1 + e2.dmgPct - o2 / 2) / Math.max(0.1, 1 + e2.dmgPct)) * ((1 - z(d2, e2.level)) / (1 - z(t2.def, e2.level))) * ((1 + c2) / (1 + c2 / 2)) * (Math.max(0.1, 1 + t2.dmgTakenPct - l2 / 2) / Math.max(0.1, 1 + t2.dmgTakenPct));
}
function Cr(e2, t2, n2) {
  return !Number.isInteger(t2) || t2 < 0 || t2 >= cr(n2) ? `locked` : t2 === (e2?.pick.length ?? 0) ? null : `order`;
}
function wr(e2, t2) {
  return e2?.pick.length ? t2.length !== e2.pick.length || !t2.every(or) ? `shape` : t2.every((t3, n2) => t3 === e2.pick[n2]) ? `same` : null : `none`;
}
var Tr = (e2, t2) => e2?.free !== w(t2), Er = { map: `nvDoanThien`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1, qty: 2 }, Dr = (e2, t2) => Math.max(0, Er.day - (e2.dq?.drop?.day === w(t2) ? e2.dq.drop.n : 0));
function Or(e2, t2) {
  let n2 = w(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var kr = () => ({ pages: [{}], cur: 0, free: true }), H = (e2) => e2?.pages[e2.cur] ?? {}, Ar = (e2) => e2 + 1, jr = /* @__PURE__ */ new Map();
function Mr(e2) {
  let t2 = jr.get(e2);
  return t2 || jr.set(e2, t2 = fe(e2).filter((e3) => e3.type === `passive` && !e3.basic).sort((e3, t3) => e3.unlock - t3.unlock).map((e3) => e3.id)), t2;
}
var Nr = (e2, t2) => M[t2]?.kind === `core` ? C[Mr(e2)[Number(t2.slice(4))]] : void 0, Pr = (e2, t2) => {
  for (let n2 = 0; n2 < 20; n2++) if (he(e2, n2) >= t2) return n2;
  return 1 / 0;
};
function U(e2, t2) {
  let n2 = M[e2];
  if (!n2 || t2 <= 0) return 0;
  if (n2.kind !== `core`) return t2;
  let r2 = 0;
  for (let e3 = 1; e3 <= t2; e3++) r2 += Jt[e3] ?? 0;
  return r2;
}
var Fr = (e2) => Object.entries(e2).reduce((e3, [t2, n2]) => e3 + U(t2, n2), 0), Ir = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + (M[n2]?.branch === t2 ? U(n2, r2) : 0), 0), Lr = (e2, t2) => Object.entries(e2).reduce((e3, [n2, r2]) => e3 + ((M[n2]?.ring ?? 99) < t2 ? U(n2, r2) : 0), 0), Rr = (e2, t2) => (e2[t2] ?? 0) > 0 || t2 === `root`;
function zr(e2, t2, n2, r2 = Math.max(1, e2[t2] ?? 0)) {
  let i2 = M[t2], a2 = Lr(e2, i2.ring), o2 = yt[i2.ring] ?? 0;
  if (a2 < o2) return { k: `ring`, need: o2, have: a2 };
  let s2 = i2.req?.filter((t3) => !Rr(e2, t3));
  if (s2?.length) return { k: `req`, ids: s2 };
  if (i2.any && !i2.any.some((t3) => Rr(e2, t3))) return { k: `any`, ids: i2.any };
  for (let t3 of i2.bridge ?? []) {
    let n3 = Ir(e2, t3);
    if (n3 < 12) return { k: `bridge`, b: t3, need: 12, have: n3 };
  }
  if (i2.kind === `key`) {
    let n3 = sn.find((n4) => n4.kind === `key` && n4.id !== t2 && Rr(e2, n4.id));
    if (n3) return { k: `key`, other: n3.id };
  }
  if (i2.kind === `core`) {
    let e3 = Nr(n2.sect, t2);
    if (!e3) return { k: `level`, need: 1 / 0 };
    if (n2.level < e3.unlock) return { k: `level`, need: e3.unlock };
    let i3 = Pr(e3, Gt[r2] ?? 99);
    if (n2.realm < i3) return { k: `realm`, need: i3 };
  }
}
function Br(e2, t2) {
  for (let [n2, r2] of Object.entries(e2)) {
    let i2 = M[n2];
    if (!i2 || i2.kind === `root` || !Number.isInteger(r2) || r2 < 1 || r2 > i2.max || zr(e2, n2, t2, r2)) return false;
  }
  return Fr(e2) <= Ar(t2.level);
}
function Vr(e2, t2, n2) {
  let r2 = { ...e2 };
  for (let [e3, n3] of Object.entries(t2)) {
    if (!Number.isInteger(n3) || n3 < 1 || !M[e3]) return null;
    r2[e3] = (r2[e3] ?? 0) + n3;
  }
  return Object.keys(t2).length && Br(r2, n2) ? r2 : null;
}
function Hr(e2, t2, n2) {
  if (!(e2[t2] > 0)) return null;
  let r2 = { ...e2 };
  return --r2[t2] <= 0 && delete r2[t2], Br(r2, n2) ? r2 : null;
}
var Ur = (e2, t2, n2) => Hr(e2, t2, n2) !== null;
function Wr(e2, t2, n2) {
  let r2 = cn[t2.sect]?.[n2] ?? [], i2 = { ...e2 }, a2 = Ar(t2.level);
  for (let e3 = true; e3; ) {
    e3 = false;
    for (let [n3, o3] of r2) for (; (i2[n3] ?? 0) < o3; ) {
      let r3 = (i2[n3] ?? 0) + 1;
      if (Fr(i2) - U(n3, r3 - 1) + U(n3, r3) > a2 || !Br({ ...i2, [n3]: r3 }, t2)) break;
      i2[n3] = r3, e3 = true;
    }
  }
  let o2 = {};
  for (let [t3, n3] of Object.entries(i2)) n3 > (e2[t3] ?? 0) && (o2[t3] = n3 - (e2[t3] ?? 0));
  return o2;
}
var Gr = (e2) => b[e2].dmgType === `phys` ? `patkPct` : `matkPct`, Kr = (e2, t2, n2) => {
  let r2 = {};
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = i2 === `atkPct` ? Gr(n2) : i2;
    r2[e3] = (r2[e3] ?? 0) + a2 * t2;
  }
  return r2;
};
function qr(e2, t2, n2 = 1) {
  let r2 = [];
  for (let [i2, a2] of Object.entries(e2)) {
    let e3 = M[i2];
    !e3 || a2 <= 0 || e3.kind === `core` || e3.lowHp && n2 >= 0.5 || e3.fullHp && n2 < 0.9 || (e3.per && r2.push(Kr(e3.per, a2, t2)), e3.mods && r2.push(Kr(e3.mods, 1, t2)));
  }
  return x(r2);
}
var Jr = /* @__PURE__ */ new Map();
function Yr(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2)) {
    let e3 = r2 > 0 ? M[n2]?.proc : void 0;
    if (!e3) continue;
    let i2 = Jr.get(n2);
    i2 || Jr.set(n2, i2 = { ...e3 }), t2.push(i2);
  }
  return t2;
}
function Xr(e2) {
  let t2 = Object.keys(e2).filter((t3) => e2[t3] > 0 && M[t3]?.skill).sort();
  return { rules: t2.map((e3) => M[e3].skill), sig: t2.join(`,`) };
}
var Zr = (e2) => e2.reduce((e3, t2) => e3 * (t2.dotDur ?? 1), 1), Qr = (e2) => (e2.tinhTam ?? 0) > 0 ? M.tinhTam.mpGuard : 0;
function $r(e2) {
  let t2 = /* @__PURE__ */ new Set([`all`]), n2 = e2.shape.kind, r2 = e2.effects ?? [];
  return e2.power && n2 === `single` && t2.add(`single`), (e2.power && (n2 === `circle` || n2 === `line` || n2 === `cone`) || e2.zone || e2.meteors) && t2.add(`aoe`), (e2.hits ?? 1) >= 2 && t2.add(`multi`), r2.some((e3) => e3.to === `target` && nt[e3.id]?.dot) && t2.add(`dot`), r2.some((e3) => e3.to === `target` && (it.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`)) && t2.add(`cc`), (e2.summon || e2.raise) && t2.add(`summon`), e2.type === `ultimate` && t2.add(`ult`), t2;
}
function ei(e2, t2) {
  if (!t2.length || e2.type === `passive`) return e2;
  let n2 = $r(e2), r2 = t2.filter((e3) => n2.has(e3.when));
  if (!r2.length) return e2;
  let i2 = { ...e2, shape: { ...e2.shape }, zone: e2.zone && { ...e2.zone }, summon: e2.summon && { ...e2.summon }, raise: e2.raise && { ...e2.raise }, leap: e2.leap && { ...e2.leap }, effects: e2.effects?.map((e3) => ({ ...e3 })), meteors: e2.meteors && { ...e2.meteors } };
  for (let t3 of r2) {
    if (t3.paidPower && e2.mp > 0) {
      let e3 = t3.paidPower;
      i2.power && (i2.power *= e3), i2.zone && (i2.zone.power *= e3), i2.summon?.power && (i2.summon.power *= e3), i2.raise && (i2.raise.power *= e3), i2.leap && (i2.leap.power *= e3);
      for (let t4 of i2.effects ?? []) t4.to === `target` && t4.power && nt[t4.id]?.dot && (t4.power *= e3);
    }
    if (t3.power && (i2.power && (i2.power *= t3.power), i2.zone && (i2.zone.power *= t3.power), i2.summon?.power && (i2.summon.power *= t3.power), i2.raise && (i2.raise.power *= t3.power), i2.leap && (i2.leap.power *= t3.power)), t3.area) {
      let e3 = i2.shape;
      e3.kind === `circle` ? e3.radius *= t3.area : (e3.kind === `line` || e3.kind === `cone`) && (e3.length *= t3.area), i2.zone && (i2.zone.radius *= t3.area), i2.meteors && (i2.meteors.radius *= t3.area);
    }
    t3.cd && (i2.cooldownMs = Math.round(i2.cooldownMs * t3.cd)), t3.mp && (i2.mp = Math.round(i2.mp * t3.mp));
    for (let e3 of i2.effects ?? []) e3.to === `target` && t3.ccDur && (it.includes(e3.id) || e3.id === `slow` || e3.id === `hanKhi`) && (e3.durationMs = Math.round(e3.durationMs * t3.ccDur));
    t3.summonDur && i2.summon?.durationMs && (i2.summon.durationMs = Math.round(i2.summon.durationMs * t3.summonDur)), t3.summonDur && i2.raise && (i2.raise.durationMs = Math.round(i2.raise.durationMs * t3.summonDur)), t3.execute && (i2.execute = i2.execute ? { below: Math.max(i2.execute.below, t3.execute.below), mult: i2.execute.mult + t3.execute.mult - 1 } : { ...t3.execute });
  }
  return i2;
}
function ti(e2) {
  let t2 = H(e2.tamPhap);
  Mr(e2.sect).forEach((n2, r2) => {
    let i2 = Gt[t2[`core${r2}`] ?? 0] ?? 0;
    i2 > 0 ? e2.skills[n2] = i2 : delete e2.skills[n2];
  });
}
function ni(e2) {
  if (e2.tamPhap) return 0;
  let t2 = 0;
  for (let n2 of Mr(e2.sect)) {
    let r2 = e2.skills[n2] ?? 0;
    r2 > 0 && (t2 += Ie(C[n2], r2)), delete e2.skills[n2];
  }
  return e2.skillFree += t2, e2.tamPhap = kr(), t2;
}
function ri(e2, t2) {
  let n2 = { ...e2 }, r2 = () => Object.keys(n2).filter((e3) => M[e3] && zr(n2, e3, t2));
  for (let e3 = r2(); e3.length; e3 = r2()) for (let t3 of e3) delete n2[t3];
  return n2;
}
function ii(e2) {
  e2 && (e2.pages = e2.pages.map(() => ({})));
}
function ai(e2, t2) {
  let n2 = false;
  return e2.tamPhap?.pages.forEach((r2, i2) => {
    let a2 = ri(r2, t2);
    Object.keys(a2).length < Object.keys(r2).length && (e2.tamPhap.pages[i2] = a2, n2 = true);
  }), n2 && ti(e2), n2;
}
function oi(e2) {
  if (typeof e2 != `object` || !e2) return false;
  let t2 = e2;
  return !Array.isArray(t2.pages) || t2.pages.length < 1 || t2.pages.length > un || !Number.isInteger(t2.cur) || t2.cur < 0 || t2.cur >= t2.pages.length || t2.free !== void 0 && typeof t2.free != `boolean` || t2.swapAt !== void 0 && !Number.isFinite(t2.swapAt) ? false : t2.pages.every((e3) => typeof e3 == `object` && !!e3 && !Array.isArray(e3) && Object.entries(e3).every(([e4, t3]) => {
    let n2 = M[e4];
    return !!n2 && n2.kind !== `root` && Number.isInteger(t3) && t3 >= 1 && t3 <= n2.max;
  }));
}
var si = 0.6;
function ci(t2, n2) {
  let r2 = si, i2 = {}, a2 = Ut(t2), o2 = Math.round(r2 * Tt(n2));
  if (a2 && o2) {
    let e2 = [`kimSat`, `thoSat`, `thoThan`].slice(0, a2);
    i2.cp = { lv: Object.fromEntries(e2.map((e3) => [e3, o2])), on: e2 };
  }
  let s2 = $e.filter((e2, t3) => n2 >= Dn(t3)).length, c2 = Math.round(r2 * s2 * 9);
  if (c2) {
    let e2 = $e.map(() => 0);
    for (let t4 = 0; t4 < s2 && c2 > 0; t4++) e2[t4] = Math.min(9, c2), c2 -= e2[t4];
    let t3 = Math.round(r2 * zn(n2));
    i2.km = { n: e2, tal: Object.fromEntries(e2.flatMap((e3, t4) => e3 >= 9 ? [[t4, 0]] : [])), c: e2.map((e3) => e3 >= 9 ? t3 : 0) };
  }
  let l2 = Math.round(r2 * Math.min(Re, Math.max(0, n2 - 1) * 10));
  if (l2) {
    let e2 = [`maxHpPct`, `defPct`, `resPct`], t3 = { s: l2, v: 2 };
    t3.tc = Object.fromEntries([0, 1, 2].filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), t3.ph = Object.fromEntries(ce.map((e3, t4) => t4).filter((e3) => Ke(t3, e3)).map((t4) => [t4, e2.slice(0, Fe(t4)).map((e3) => ({ k: e3, q: 2 }))])), t3.tt = Object.fromEntries(We.map((e3, t4) => t4).filter((e3) => l2 >= (e3 + 1) * 3 * 10).map((e3) => [e3, 0])), i2.lt = t3;
  }
  let d2 = Math.round(r2 * ie(n2));
  if (d2) {
    let t3 = { lv: d2, forms: { chuTuoc: 2 }, on: `chuTuoc` };
    t3.tt = Object.fromEntries(u.map((e2, t4) => t4).filter((n3) => e(t3, n3)).map((e2) => [e2, 0])), i2.nt = t3;
  }
  return i2;
}
var li = (e2) => e2 ? x([Ct(e2.cp), yn(e2.km), de(e2.lt), n(e2.nt)]) : {};
function ui(e2) {
  let t2 = e2?.km;
  return _e(e2?.lt) | (t2 && _n(t2) >= $e.length * 9 ? 4 : 0) | wn(t2) << 3;
}
function di(e2) {
  let n2 = e2.tuLuyen, r2 = { lt: Oe(n2?.lt), km: hn(n2?.km), nt: t(n2?.nt) }, i2 = false;
  for (let t2 of [`lt`, `km`, `nt`]) {
    let n3 = r2[t2] || void 0;
    e2.record[t2] !== n3 && (i2 = true, n3 ? e2.record[t2] = n3 : delete e2.record[t2]);
  }
  return i2;
}
var fi = [8, 8, 8, 9, 9, 9, 10, 10, 10], pi = r, mi = (e2) => fi.filter((t2) => e2 >= t2).length * 9, hi = (e2, t2) => e2.lk?.free === w(t2) ? 0 : 1;
function gi(e2, t2, n2) {
  return He(e2.realm, e2.layer) < 72 ? `level` : hi(e2, n2) || t2 > 0 ? null : `turn`;
}
function _i(e2) {
  let t2 = e2.lk?.n ?? 0;
  return t2 >= 81 ? { k: 80, luyen: `done` } : t2 > 0 && t2 >= mi(e2.realm) ? { k: t2 - 1, luyen: `gate` } : { k: t2 };
}
var vi = [`xich`, `mua`, `duoi`], yi = { xich: { every: 7e3, n: 5, r: 1.1, windup: 1300, gap: 1.5 }, mua: { every: 8e3, n: 7, r: 1, windup: 1200, spread: 5, stagger: 250 }, duoi: { every: 9e3, n: 3, r: 1.3, windup: 1100, step: 800 } }, bi = [{ bolts: [`xich`], pace: 1 }, { bolts: [`mua`], pace: 1 }, { bolts: [`duoi`], pace: 1 }, { bolts: [`xich`, `mua`], pace: 1.1 }, { bolts: [`mua`, `duoi`], pace: 1.1 }, { bolts: [`xich`, `duoi`], pace: 1.05 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.25 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.15 }, { bolts: [`xich`, `mua`, `duoi`], pace: 1.05 }], xi = [60, 64, 68, 72, 76, 80, 84, 88, 96], Si = [0.28, 0.29, 0.3, 0.31, 0.32, 0.33, 0.34, 0.35, 0.37], Ci = (e2) => 72 + (e2 - 1) * 3;
function wi(e2) {
  let t2 = Math.max(0, Math.min(80, Math.floor(e2))), n2 = Math.floor(t2 / 9) + 1, r2 = t2 % 9 + 1, i2 = bi[n2 - 1];
  return { k: t2, trong: n2, dao: r2, level: Ci(n2), secs: xi[r2 - 1], dmg: Si[r2 - 1], bolts: i2.bolts, pace: i2.pace };
}
var Ti = (e2) => 1 - a * Math.max(0, Math.min(3, Math.floor(e2))), Ei = (e2) => Math.floor(Math.max(0, Math.min(81, e2)) / 9), Di = { maxHpPct: 19e-4, effRes: 7e-4, critDmgRes: 7e-4 }, Oi = { maxHpPct: 39e-4, effRes: 14e-4, critDmgRes: 24e-4 };
function ki(e2) {
  let t2 = Math.max(0, Math.min(81, Math.floor(e2 ?? 0))), n2 = Ei(t2);
  return t2 ? { maxHpPct: Di.maxHpPct * t2 + Oi.maxHpPct * n2, effRes: Di.effRes * t2 + Oi.effRes * n2, critDmgRes: Di.critDmgRes * t2 + Oi.critDmgRes * n2 } : {};
}
var Ai = { first: 10, luyen: 6 }, ji = { maxHpPct: 72e-5, effRes: 27e-5, critDmgRes: 27e-5 };
function Mi(e2) {
  let t2 = Math.max(0, Math.floor(e2 ?? 0));
  return t2 ? { maxHpPct: ji.maxHpPct * t2, effRes: ji.effRes * t2, critDmgRes: ji.critDmgRes * t2 } : {};
}
var Ni = { per: 15e-4, max: 0.4 }, Pi = (e2) => Math.min(Ni.max, Ni.per * Math.max(0, Math.floor(e2 ?? 0))), Fi = (e2, t2) => ({ tuy: 5 + Math.floor(Math.max(0, e2) / 4), linhThach: Math.round(0.02 * tt(t2) * (1 + Math.max(0, e2) / 30) / 100) * 100 }), Ii = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += Fi(r2, 72).tuy;
  return n2;
}, Li = (e2) => {
  let t2 = 0;
  for (; e2 >= Fi(t2, 72).tuy; ) e2 -= Fi(t2++, 72).tuy;
  return t2;
}, Ri = { day: 7, days: 180 }, zi = 1e5, Bi = [{ n: 9, title: `lkDanLoi`, frame: `khungLk9` }, { n: 27, title: `lkTieuThanh`, frame: `khungLk27` }, { n: 54, title: `lkDaiThanh`, frame: `khungLk54` }, { n: 81, title: `lkLoiTon`, frame: `khungLk81` }];
function Vi(e2, t2) {
  let n2 = e2.lk?.best?.wk === t2 ? e2.lk.best : e2.lk?.last?.wk === t2 ? e2.lk.last : void 0;
  return n2 ? { k: n2.k, ms: n2.ms } : { k: 0, ms: 0 };
}
var Hi = (e2) => e2.k > 0 ? e2.k * 1e5 + 99999 - Math.min(99999, Math.max(0, Math.round(e2.ms))) : 0, Ui = (e2) => ({ k: Math.floor(e2 / 1e5), ms: 99999 - e2 % 1e5 });
function Wi(e2, t2, n2, r2) {
  let i2 = P(r2);
  e2.best && e2.best.wk !== i2 && (e2.last = e2.best, e2.best = void 0), (!e2.best || t2 > e2.best.k || t2 === e2.best.k && n2 < e2.best.ms) && (e2.best = { wk: i2, k: t2, ms: Math.max(0, Math.round(n2)) });
}
var Gi = { map: `nvTuVan`, mob: 2e-3, elite: 0.03, boss: 0.5, day: 1 }, Ki = (e2, t2) => Math.max(0, Gi.day - (e2.lk?.drop?.day === w(t2) ? e2.lk.drop.n : 0));
function qi(e2, t2) {
  let n2 = w(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var Ji = (e2) => e2 < 2 ? 0 : Math.min(10, e2), Yi = [3, 6, 10], Xi = { dmgPct: 4e-3, healPct: 4e-3 }, Zi = [20, 30, 40, 60, 80, 110, 140, 180, 230, 290];
function Qi(e2) {
  return { pages: Zi[e2 - 1] ?? 1 / 0, linhThach: Math.round(3e4 * 2.28 ** (e2 - 3) / 100) * 100 };
}
var $i = (e2) => Yi.filter((t2) => e2 >= t2).length, ea = (e2, t2) => [be[e2].quyet[t2], ...xe[t2]];
function ta(e2, t2, n2) {
  let r2 = Math.max(0, Math.min(10, t2 ?? 0));
  if (!r2) return {};
  let i2 = {};
  for (let [e3, t3] of Object.entries(Xi)) i2[e3] = t3 * r2;
  return x([i2, ...Array.from({ length: $i(r2) }, (t3, r3) => ea(e2, r3)[n2?.[r3] ?? 0]?.mods)]);
}
var na = 6048e5, ra = (e2, t2) => ({ cost: e2.rename?.n ? 300 : 0, readyAt: e2.rename && t2 < e2.rename.at + 6048e5 ? e2.rename.at + na : 0 });
function ia(e2) {
  let t2 = 2166136261;
  for (let n2 = 0; n2 < e2.length; n2++) t2 ^= e2.charCodeAt(n2), t2 = Math.imul(t2, 16777619);
  return t2 >>> 0;
}
var aa = (e2) => x((e2.titles?.own ?? []).flatMap((e3) => {
  let t2 = et[e3];
  return t2?.mods && !t2.profession ? [t2.mods] : [];
}));
function oa(e2, t2 = 0) {
  let n2 = 0;
  for (let r2 of e2.titles?.own ?? []) {
    let i2 = et[r2];
    i2?.profession && (e2.titles?.exp?.[r2] ?? 0) > t2 && (n2 = Math.max(n2, i2.mods?.dmgPct ?? 0));
  }
  return n2 ? { dmgPct: n2, maxHpPct: n2 } : {};
}
var sa = (e2, t2 = Date.now()) => x([aa(e2), oa(e2, t2)]), ca = { canCot: 0, lucDao: 0, thanPhap: 0, linhThuc: 0 };
function la(e2, t2 = false) {
  let n2 = dt(jt, e2.origin, `xuất thân`), r2 = dt(lt, Ve, `bản đồ`).spawn, i2 = Ue(r2, 0, `điểm xuất hiện`), a2 = Ue(r2, 1, `điểm xuất hiện`), o2 = { v: 2, ...e2, realm: 0, layer: 1, tuVi: 0, attrs: { ...ca }, attrFree: 0, skills: {}, skillFree: 1, skillV2: true, rootV3: true, tamPhap: kr(), hotbar: Array(12).fill(null), hp: 1, mp: 1, linhThach: t2 ? 0 : n2.linhThach, inventory: [], equipment: {}, legacyGearSlots: [], map: Ve, x: i2, y: a2, quests: { active: {}, done: [], daily: {} }, visited: [Ve], record: { kills: 0, deaths: 0, bosses: 0 }, ...t2 ? { originPending: true } : {} }, s2 = c(ia(e2.name));
  if (!t2) for (let e3 of n2.items) pn(o2.inventory, e3.id, e3.qty, s2);
  o2.hotbar[7] = { t: `item`, id: `hoiKhiDan` }, ya(o2), ba(o2);
  let l2 = W(o2);
  return o2.hp = l2.maxHp, o2.mp = l2.maxMp, o2;
}
var ua = { attrs: {}, linhThach: 0, items: [] }, da = (e2) => e2.originPending ? ua : jt[e2.origin];
function fa(e2) {
  let t2 = b[e2.sect].baseAttrs, n2 = da(e2).attrs, r2 = { ...ca };
  for (let i2 of s) r2[i2] = t2[i2] + (n2[i2] ?? 0) + e2.attrs[i2];
  return r2;
}
var pa = 0.5, ma = 0.9;
function ha(e2, t2 = 1) {
  let n2 = [];
  for (let [r3, i2] of Object.entries(e2.skills)) {
    let e3 = C[r3];
    !e3?.passive || i2 <= 0 || e3.passive.lowHp && t2 >= 0.5 || e3.passive.fullHp && t2 < 0.9 || n2.push(ve(e3, i2));
  }
  let r2 = zt(e2.tuLuyen?.cp);
  return r2?.mods && !(r2.lowHp && t2 >= 0.5) && !(r2.fullHp && t2 < 0.9) && n2.push(r2.mods), t2 < 0.5 && n2.push(ye(e2.tuLuyen?.lt)), x(n2);
}
function ga(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = C[n2];
    e3?.passive?.procs && t2.push(...we(e3, r2));
  }
  return t2.push(...Qt(e2.tuLuyen?.cp)), t2.push(...Yr(H(e2.tamPhap))), t2.push(...le(e2.tuLuyen?.lt)), t2;
}
function _a(e2) {
  let t2 = [];
  for (let [n2, r2] of Object.entries(e2.skills)) {
    let e3 = C[n2], i2 = e3 && gt(e3, r2);
    i2 && t2.push([e3.passive.vs.ids, i2]);
  }
  return t2.push(...Bt(e2.tuLuyen?.cp)), t2;
}
var va = (e2) => Object.entries(e2.skills).reduce((e3, [t2, n2]) => {
  let r2 = C[t2];
  return e3 + (r2 && (r2.type !== `passive` || r2.basic) ? Ie(r2, n2) : 0);
}, 0);
function ya(e2) {
  let t2 = Ne(e2.sect);
  return !t2 || (e2.skills[t2.id] ?? 0) > 0 ? false : (e2.skills[t2.id] = 1, true);
}
function ba(e2) {
  let t2 = Ne(e2.sect);
  return !t2 || e2.hotbar[0] || e2.hotbar.some((e3) => e3?.t === `skill` && e3.id === t2.id) ? false : (e2.hotbar[0] = { t: `skill`, id: t2.id }, true);
}
function xa(e2) {
  for (let t2 of s) e2.attrFree += e2.attrs[t2], e2.attrs[t2] = 0;
}
function Sa(e2) {
  let t2 = va(e2);
  return e2.skillFree += t2, e2.skills = {}, ya(e2), ti(e2), e2.hotbar = e2.hotbar.map((e3) => e3?.t === `skill` && C[e3.id] ? null : e3), t2;
}
var Ca = `chuyenMonLenh`, wa = `amDuongDan`, Ta = (e2) => [e2.equipment.weapon, ...e2.inventory, ...e2.overflow ?? [], ...e2.bank?.items ?? []].filter((e3) => !!e3);
function Ea(e2, t2) {
  let n2 = E[e2.id]?.sect, r2 = n2 && e2.id.replace(`_${n2}`, `_${t2}`);
  return !r2 || r2 === e2.id || E[r2]?.sect !== t2 ? false : (e2.id = r2, true);
}
function Da(e2, t2, n2) {
  let r2 = e2.sect;
  for (let i3 of Ta(e2)) E[i3.id]?.sect === r2 && (!n2 || n2.has(i3.uid)) && Ea(i3, t2);
  xa(e2);
  let i2 = Sa(e2);
  return e2.sect = t2, e2.skills = {}, ya(e2), ba(e2), delete e2.bienThuc, ii(e2.tamPhap), i2;
}
function Oa(e2) {
  let t2 = [];
  for (let n2 of e2) {
    let e3 = nt[n2.id];
    if (!e3?.mods) continue;
    let r2 = e3.perStack ? n2.stacks : 1;
    t2.push(Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, t3 * r2])));
  }
  return x(t2);
}
var ka = (e2) => [St(e2), Dt(e2), qt(e2), aa(e2), $t(e2.guildArts), Rn(e2.root), li(e2.tuLuyen), Gn(e2.ml), Rt(e2.dv), dn(e2.tt), ta(e2.sect, e2.tuLuyen?.mt, e2.tuLuyen?.mq), ut(e2.gv), ki(e2.lk?.n), Mi(e2.lk?.tl)], Aa = (e2) => x([I(e2.equipment), ...ka(e2)]);
function ja(e2) {
  let t2 = x(ka(e2));
  return (n2, r2) => v(W({ ...e2, equipment: n2 }, {}, 1, x([I(n2, r2), t2])));
}
function W(e2, t2 = {}, n2 = 1, r2 = Aa(e2)) {
  return xr(h(ct(e2), e2.realm, e2.sect, fa(e2), x([r2, ha(e2, n2), qr(H(e2.tamPhap), e2.sect, n2), t2])), e2.dq, n2);
}
var Ma = [...g, `crit`, `dodge`, `lifesteal`, `reflect`, `cdr`];
function Na(e2, t2, n2, r2, i2) {
  let a2 = x([i2, Object.fromEntries(Object.entries(r2).map(([e3, t3]) => [e3, -t3]))]), o2 = Ma.filter((e3) => Math.abs(a2[e3] ?? 0) > 1e-10);
  if (o2.length) {
    let r3 = W({ ...e2, equipment: t2 }), i3 = W({ ...e2, equipment: n2 });
    for (let e3 of o2) a2[e3] = i3[e3] - r3[e3];
  }
  return Object.fromEntries(Object.entries(a2).filter(([, e3]) => Math.abs(e3) > 1e-10));
}
function Pa(e2, t2, n2, r2) {
  let i2 = { ...e2.equipment, [t2]: n2 }, a2 = { ...e2.equipment, [t2]: r2 }, o2 = Fn(i2), s2 = Fn(a2);
  return Na(e2, i2, a2, x([o2.sum, o2.fix]), x([s2.sum, s2.fix]));
}
function Fa(e2, t2, n2, r2) {
  let i2 = E[t2.id]?.slot;
  if (!i2 || !t2.sock || !Number.isInteger(n2) || n2 < 0 || n2 >= t2.sock.length) return null;
  let a2 = { ...t2, sock: [...t2.sock] }, o2 = { ...t2, sock: [...t2.sock] };
  if (a2.sock[n2] === r2) a2.sock[n2] = ``;
  else if (!Jn(o2, n2, r2)) return null;
  return Pa(e2, i2, a2, o2);
}
function Ia(e2, t2) {
  let n2 = E[t2.id]?.slot;
  if (!n2 || !t2.sock?.some(Boolean)) return Bn(t2);
  let r2 = { ...t2, sock: [] };
  return x([Bn(r2), Pa(e2, n2, r2, t2)]);
}
function La(e2, t2) {
  let n2 = E[t2.id]?.slot;
  if (!n2) return {};
  let r2 = e2.equipment, i2 = { ...r2, [n2]: t2 };
  return Na(e2, r2, i2, I(r2), I(i2));
}
var Ra = (e2) => v(W(e2));
function za(e2, t2) {
  let n2 = pt[t2]?.bonuses ?? [], r2 = Xn(e2.equipment)[t2] ?? 0, i2 = Aa(e2), a2 = x(n2.filter((e3) => r2 >= e3.n).map((e3) => Object.fromEntries(Object.entries(e3.mods).map(([e4, t3]) => [e4, -t3])))), o2 = v(W(e2, a2, 1, i2));
  return n2.map((t3) => {
    a2 = x([a2, t3.mods]);
    let n3 = v(W(e2, a2, 1, i2)), r3 = n3 - o2;
    return o2 = n3, r3;
  });
}
var Ba = (e2) => 1 + (da(e2).meditateBonus ?? 0) + (e2.gv ? _t(Te(e2.gv.lv)) : 0), Va = (e2) => da(e2).potionBonus ?? 0;
function Ha(e2, t2) {
  return e2.find((e3) => E[e3.id]?.breakthrough?.realm === t2);
}
function Ua(e2) {
  let t2 = e2.realm + 1;
  if (t2 >= o.length) return { can: false, chance: 0, chanceWithPill: 0 };
  let n2 = Ha(e2.inventory, t2);
  return { can: Le(e2), chance: Pe(t2, 0, e2.btFail), chanceWithPill: Pe(t2, n2 ? E[n2.id]?.breakthrough?.bonus ?? 0 : 0, e2.btFail) };
}
var Wa = (e2) => De(ct(e2)), Ga = { periodMs: 216e5, durationMs: 12e5, announceMs: 3e5, offsetMs: 0, local: true }, Ka = (e2, t2 = Ga) => Ee(e2, t2), qa = 9e4, Ja = { base: 4, per: 3, cap: 40 }, Ya = 3e5, Xa = (e2, t2) => Math.round(e2 * (2 + 2.5 * Math.max(1, t2))), Za = { mob: 1, leader: 10 }, Qa = 0.02;
function $a(e2) {
  return !e2.safe && !e2.hidden && !e2.sect && !e2.vault && !e2.war && !e2.outland && G(e2).length > 0;
}
var eo = (e2) => $a(e2) && Math.max(...G(e2).map((e3) => e3.level)) >= 9, G = (e2) => [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => O[e3]).filter((e3) => !!e3 && !e3.boss && !e3.elite && !e3.rare && !e3.worldBoss);
function to(e2) {
  return [...new Set(e2.spawns.map((e3) => e3.monster))].map((e3) => O[e3]).find((e3) => e3?.elite && !e3.boss) ?? G(e2).sort((e3, t2) => t2.level - e3.level)[0];
}
var no = [{ pts: 20, items: [{ id: `cuongHoaThach`, qty: 10 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 5, an: 1 }, { pts: 60, items: [{ id: `cuongHoaThach`, qty: 15 }, { id: `taiTaoTinh`, qty: 15 }, { id: `thuLinhChau`, qty: 1 }, { id: `boiLinhDan`, qty: 1 }], hon: 10, an: 2 }, { pts: 120, items: [{ id: `cuongHoaThach`, qty: 20 }, { id: `taiTaoTinh`, qty: 20 }, { id: `hoPhuThach`, qty: 1 }, { id: `thuLinhChau`, qty: 2 }, { id: `boiLinhDan`, qty: 1 }], hon: 20, an: 3 }];
function ro(e2, t2) {
  let n2 = -1;
  if (no.forEach((t3, r3) => {
    e2 >= t3.pts && (n2 = r3);
  }), n2 < 0) return null;
  let r2 = no[n2];
  return { tier: n2, items: [...Qc(`tide`, r2.items).map((e3) => ({ ...e3 })), { id: F.tide.token, qty: Vn[n2] }, ...Wn[n2] ? [{ id: F.tieuPham.token, qty: Wn[n2] }] : []] };
}
var io = [`flee`, `tran`, `vuong`], ao = (e2) => io[Math.floor(e2 / Ga.periodMs) % io.length], oo = { at: 48e4, escape: 12e4, speed: 0.85, pts: 15 }, so = { everyMs: 6e4, lastMs: 4e4, r: 3, holdMs: 1e4, minMs: 3e3, pts: 5 }, co = { elitePts: 3, perPlayers: 5 }, lo = [5, 3, 2], K = [{ id: `pham`, pct: 50, k: 1, kill: 12, elite: 1, up: 0 }, { id: `luong`, pct: 30, k: 1.3, kill: 16, elite: 1, up: 2 }, { id: `uu`, pct: 13, k: 1.7, kill: 22, elite: 2, up: 3 }, { id: `tuyet`, pct: 5, k: 2.5, kill: 32, elite: 0, up: 5 }, { id: `tien`, pct: 2, k: 4, kill: 45, elite: 0, up: 9 }], uo = 6e5;
function fo(e2, t2) {
  let n2 = K[e2], r2 = D.thuongHoi.step * n2.k / 15 - 4;
  return Math.max(n2.kill, Math.ceil(Math.max(0, r2) * Ye(t2) / 5) * 5);
}
var po = [{ kind: `kill`, w: 4 }, { kind: `elite`, w: 2 }, { kind: `reach`, w: 2 }, { kind: `talk`, w: 2 }], mo = (e2) => K[e2 + 1]?.up, ho = (e2, t2) => Math.max(uo, Math.ceil(2 * (2 + fo(e2, t2) / Ye(t2))) * 6e4), go = (e2, t2, n2) => w(e2 + ho(t2, n2)) !== w(e2), _o = (e2) => {
  let t2 = e2() * 100, n2 = 0;
  for (; n2 < K.length - 1 && t2 >= K[n2].pct; ) t2 -= K[n2].pct, n2++;
  return n2;
};
function vo(e2, t2) {
  let n2 = A.filter((t3) => $a(t3) && (vn[t3.id] ?? 0) <= e2), r2 = n2.filter((e3) => t2.includes(e3.id)), i2 = r2.length ? r2 : n2, a2 = ((t3) => t3.filter((t4) => G(t4).some((t5) => t5.level >= e2 - 10 && t5.level <= e2 + 3)))(i2);
  if (a2.length) return a2;
  let o2 = (e3) => {
    let t3 = G(e3).map((e4) => e4.level);
    return t3.reduce((e4, t4) => e4 + t4, 0) / Math.max(1, t3.length);
  };
  return [...i2].sort((t3, n3) => Math.abs(o2(t3) - e2) - Math.abs(o2(n3) - e2)).slice(0, 1);
}
var q = (e2, t2) => e2[Math.floor(t2() * e2.length)], yo = (e2, t2) => e2.kind === `reach` ? t2.includes(e2.map) : e2.kind !== `kill` || A.some((n2) => t2.includes(n2.id) && n2.spawns.some((t3) => t3.monster === e2.monster));
function bo(e2, t2, n2, r2 = 0, i2 = false) {
  let a2 = K[r2], o2 = po.filter((e3) => i2 ? e3.kind === `kill` : (r2 < 2 || e3.kind === `kill` || e3.kind === `elite`) && (e3.kind !== `elite` || a2.elite > 0)), s2 = o2.reduce((e3, t3) => e3 + t3.w, 0), c2 = n2() * s2, l2 = `kill`;
  for (let e3 of o2) {
    if (c2 < e3.w) {
      l2 = e3.kind;
      break;
    }
    c2 -= e3.w;
  }
  let u2 = vo(e2, t2), d2 = q(u2, n2);
  if (l2 === `elite`) {
    let t3 = [...new Set(u2.flatMap((e3) => e3.spawns.map((e4) => e4.monster)))].filter((t4) => O[t4]?.elite && !O[t4].boss && O[t4].level <= e2 + 5);
    if (t3.length) return { kind: `kill`, monster: q(t3, n2), count: a2.elite };
  }
  if (l2 === `reach`) {
    let e3 = d2.spawns.filter((e4) => G(d2).some((t3) => t3.id === e4.monster));
    if (e3.length) {
      let t3 = q(e3, n2);
      return { kind: `reach`, map: d2.id, x: t3.x + t3.w / 2, y: t3.y + t3.h / 2, r: 3, label: `bãi ${O[t3.monster].name}`, camp: t3.monster };
    }
  }
  if (l2 === `talk`) {
    let e3 = A.filter((e4) => e4.safe && !e4.hidden && t2.includes(e4.id)).flatMap((e4) => e4.npcs.map((e5) => e5.id)).filter((e4) => Tn[e4] && !Tn[e4].downAfter && !Tn[e4].sect);
    if (e3.length) return { kind: `talk`, npc: q(e3, n2) };
  }
  let f2 = G(d2).filter((t3) => t3.level >= e2 - 10 && t3.level <= e2 + 3);
  return { kind: `kill`, monster: q(f2.length ? f2 : G(d2), n2).id, count: fo(r2, e2) };
}
var xo = (e2, t2) => e2.kind === `kill` && (!O[e2.monster]?.elite || K[t2].elite > 0);
function So(e2, t2, n2, r2, i2) {
  return xo(e2, t2) && e2.kind === `kill` ? { ...e2, count: O[e2.monster]?.elite ? K[t2].elite : fo(t2, n2) } : t2 >= 2 ? bo(n2, r2, i2, t2, true) : e2;
}
var Co = (e2, t2) => e2.thuongHoi?.day === t2 ? e2.thuongHoi : void 0, wo = [`trucCoDan`, `ketDanQua`, `hoaAnhDan`, `hoaThanDan`, `luyenHuDan`, `hopTheDan`, `daiThuaDan`, `doKiepDan`, `chanTienDan`, `kimTienDan`], To = [400, 2160, 5e3, 10270, 12700, 15700, 19400, 23900, 29600, 36500];
function Eo() {
  return wo.map((e2, t2) => {
    let n2 = t2 + 1;
    return { id: e2, mats: [n2 <= 3 ? { item: `linhThao`, qty: 4 + 2 * n2 } : { item: `thanhTamThao`, qty: 2 + Math.ceil(n2 / 2) }, { item: `yeuDan`, qty: n2 + 1 }], fee: To[t2], perLevel: 0, minLevel: n2 * 9 - 1, bt: true };
  });
}
var Do = [{ id: `tuLinhDan`, mats: [{ item: `linhThao`, qty: 6 }, { item: `langNha`, qty: 2 }], fee: 100, perLevel: 40, minLevel: 0 }, { id: `chieuTaiDan`, mats: [{ item: `thuBi`, qty: 6 }, { item: `langNha`, qty: 3 }], fee: 120, perLevel: 40, minLevel: 0 }, { id: `hoThanDan`, mats: [{ item: `nhamTinh`, qty: 3 }, { item: `thuTam`, qty: 3 }], fee: 150, perLevel: 40, minLevel: 3 }, { id: `lietHoaDan`, mats: [{ item: `docNang`, qty: 3 }, { item: `nhamTinh`, qty: 2 }], fee: 150, perLevel: 40, minLevel: 3 }, { id: `ichLinhDan`, mats: [{ item: `thuBi`, qty: 2 }, { item: `langNha`, qty: 2 }], fee: 125, perLevel: 40, minLevel: 9, skillAt: 5 }, { id: `tatPhongDan`, mats: [{ item: `thuBi`, qty: 2 }, { item: `docNang`, qty: 2 }], fee: 140, perLevel: 40, minLevel: 9, skillAt: 10 }, { id: `tinhTamDan`, mats: [{ item: `nhamTinh`, qty: 2 }, { item: `thuTam`, qty: 2 }], fee: 150, perLevel: 40, minLevel: 18, skillAt: 15 }, { id: `hoiXuanDan`, mats: [{ item: `linhThao`, qty: 2 }, { item: `thuTam`, qty: 2 }], fee: 160, perLevel: 40, minLevel: 18, skillAt: 30 }, { id: `thietCotDan`, mats: [{ item: `nhamTinh`, qty: 2 }, { item: `langNha`, qty: 2 }], fee: 170, perLevel: 40, minLevel: 18, skillAt: 30 }, ...Eo()], Oo = Object.fromEntries(Do.map((e2) => [e2.id, e2])), ko = (e2, t2) => Math.round((e2.fee + e2.perLevel * t2) * qe(t2)), Ao = 0.15, jo = (e2, t2) => !e2.bt && t2 >= 30 ? 0.2 : Ao, Mo = [`tuLinh`, `chieuTai`, `hoThan`, `lietHoa`, `tinhTam`, `hoiXuan`, `tatPhong`, `thietCot`, `hyKhi`, `theTuLuyen`, `theUyThac`, `thePhucDuyen`, `theSanBoss`, `theBachYeu`, `tuTam`, `nuNhiHong`], No = 18e5, Po = 0.25, Fo = 0.3, Io = 0.15, Lo = 1e4, Ro = 4e3, zo = 45e3, Bo = 9e4, Vo = 18e4, Ho = 0.5, Uo = 0.5, Wo = 0.45, Go = (e2) => 1 + Wo * Math.max(0, e2 - 1), J = { normal: { hp: 1, atk: 1, loot: 1, minLevel: 0 }, hard: { hp: 1.8, atk: 1.5, loot: 1.3, minLevel: 20 }, hell: { hp: 3, atk: 2.2, loot: 1.7, minLevel: 27 } }, Ko = (e2) => typeof e2 == `string` && Object.hasOwn(J, e2), qo = { hp: J.hard.hp, atk: J.hard.atk, loot: J.hard.loot }, Jo = (e2, t2 = `normal`) => {
  let n2 = J[t2], r2 = e2.of ? qo : { hp: 1, atk: 1, loot: 1 };
  return { hp: n2.hp * r2.hp, atk: n2.atk * r2.atk, loot: n2.loot * r2.loot };
}, Yo = (e2, t2 = `normal`) => Math.max(e2.minLevel, J[t2].minLevel), Xo = (e2, t2) => e2.scale ? Math.min(e2.scale[1], Math.max(e2.scale[0], t2)) : e2.tower ? Math.max(e2.minLevel, t2) : 0, Zo = `tinhTru`, Qo = 2.5, $o = 3.5, es = 4e-3;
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
var Y = (e2) => e2.kills ?? D.vault, ms = (e2) => e2.guild ? `gboss` : e2.own ?? `vault`, hs = { map: `lacPhong`, x: 26.5, y: 27.5 }, gs = [`attack`, `guard`, `heal`], _s = { attack: 0.08, guard: 0.08, heal: 0.2 }, vs = 45e3, ys = 0.3, bs = { 2: { chance: 0, low: 2, high: 2, ember: 0, kills: 40 }, 4: { chance: 0.3, low: 2, high: 3, ember: 1, kills: 60 }, 5: { chance: 0.15, low: 3, high: 4, ember: 2, kills: 100 } }, xs = (e2, t2, n2 = Date.now()) => e2.vaults?.day === w(n2) ? e2.vaults.runs[t2.id] ?? 0 : 0, Ss = (e2, t2, n2 = Date.now(), r2 = 0) => Math.max(0, t2.dailyRuns + r2 - xs(e2, t2, n2)), Cs = (e2, t2, n2 = 0, r2 = `normal`) => {
  let i2 = ws(e2, t2, r2), a2 = e2.reward, o2 = t2 >= e2.timeMs * Ho, s2 = (e3) => e3.fixed ? o2 ? e3.qty * 2 : e3.qty : i2 === 1 ? e3.qty : Math.ceil(e3.qty * i2);
  return [...Zc(a2).map((e3) => ({ id: e3.id, qty: s2(e3) })), ...a2.length ? [{ id: `onKiemThach`, qty: 1 }] : []];
}, ws = (e2, t2, n2 = `normal`) => (t2 >= e2.timeMs * 0.5 ? 1.5 : 1) * Jo(e2, n2).loot, Ts = (e2, t2, n2 = 0) => n2 ? Math.min(t2, n2) : t2, Es = (e2, t2, n2 = 0) => ue(Ts(e2, t2, n2), Y(e2)), Ds = (e2, t2) => t2 * Math.round(15 * Y(e2) / D.vault);
function Os(e2, t2, n2, r2) {
  let i2 = Ts(e2, t2, Xo(e2, t2)), a2 = ms(e2), o2 = r2 ? 0.5 : 1;
  return { items: Qc(a2, Cs(e2, 0, i2)).flatMap((e3) => {
    let t3 = Math.floor(e3.qty * n2 * o2);
    return t3 ? [{ id: e3.id, qty: t3 }] : [];
  }), tuVi: Math.floor(n2 * Ae(i2, Y(e2)) * o2), drops: { act: a2, level: i2, kills: Math.floor(n2 * Y(e2) * o2) } };
}
var ks = 1.068, As = 5e5, js = 1e8, Ms = (e2, t2) => As * ks ** (t2 - 98) * (js / As) ** ((e2 - 1) / 9), Ns = (e2, t2 = 98) => Math.round(Ms(Math.min(10, Math.max(1, e2)), t2)), Ps = 2.4, Fs = (e2) => 2 ** ((Math.min(e2, 98) - 98) / 12), Is = 1.5, Ls = (e2) => e2.nv ? ((60 + 12 * e2.level) * Rs(e2.boss, e2.nv) - 60) / 12 : e2.level, Rs = (e2, t2) => Ms(e2 ? Math.min(t2, 4) : t2, 98) / 1e6, zs = /* @__PURE__ */ new Map();
function Bs(e2, t2) {
  let n2 = `${e2.id}#${t2}`, r2 = zs.get(n2);
  if (r2) return r2;
  let i2 = Rs(e2.boss, t2), a2 = e2.boss ? 10 : Ps, o2 = e2.boss ? 2 : e2.elite ? Is : 45 * Fs(e2.level), s2 = { ...e2, nv: t2, hp: Math.round(e2.hp * a2 * i2), atk: Math.round(e2.atk * o2 * i2), tuVi: Math.round(e2.tuVi * 6), linhThach: [Math.round(e2.linhThach[0] * 6), Math.round(e2.linhThach[1] * 6)] };
  return zs.set(n2, s2), s2;
}
var Vs = 0.6, Hs = { tier: 4, p: 1 / 4300 }, Us = (e2) => 1 + 9 * Math.log(e2 / 1e6) / Math.log(100), Ws = Hs.p * Vs ** -(10 - Us(Ns(Hs.tier))), Gs = Ws * 10, Ks = [[mn, 0.02], [Yn, 0.04], [On, 0.015], [En, 0.01]];
function qs(e2) {
  if (!e2.nv) return [];
  let t2 = (e2.boss ? Sn : Vs) ** (10 - Us(Ns(e2.nv, e2.level)));
  return e2.boss ? Ks.map(([e3, n2]) => [e3, n2 * t2]) : [[mn, (e2.elite ? Gs : Ws) * t2]];
}
var Js = (e2, t2, n2 = 98) => t2 >= 10 && n2 >= 98 || e2 <= Math.round(Ms(t2 + 1, n2));
function Ys(e2, t2, n2) {
  let r2 = 0, i2 = 1 / 0;
  for (let a2 of e2.spawns) {
    if (!a2.nv) continue;
    let e3 = Math.max(a2.x - t2, 0, t2 - a2.x - a2.w), o2 = Math.max(a2.y - n2, 0, n2 - a2.y - a2.h), s2 = e3 * e3 + o2 * o2;
    s2 < i2 && (i2 = s2, r2 = a2.nv);
  }
  return r2;
}
var Xs = { arena: { step: 20, max: 100, khoa: 1 }, vault: { step: 60, max: 300, khoa: 0 }, jade: { step: 10, max: 20, khoa: 1, cap: 2 } }, Zs = (e2) => e2 === `arena` ? Xs.arena : e2 === `jade` ? Xs.jade : e2.startsWith(`vault:`) ? Xs.vault : void 0, Qs = (e2, t2, n2) => e2.uses?.day === w(n2) ? e2.uses.n[t2] ?? 0 : 0, $s = (e2, t2) => {
  let n2 = Zs(e2);
  return Math.min(n2.max, n2.step * (Math.max(0, t2) + 1));
}, ec = (e2, t2) => t2 < (Zs(e2)?.khoa ?? 0), tc = 1e3, nc = [{ mult: 0.85, dpts: -60 }, { mult: 1, dpts: 0 }, { mult: 1.15, dpts: 60 }], rc = Date.UTC(2026, 0, 5);
function ic(e2) {
  let t2 = Math.floor((Date.parse(e2.slice(1)) - rc) / 6048e5), n2 = (t2 % 4 + 4) % 4;
  return { id: `S${Math.floor(t2 / 4)}`, week: n2 + 1 };
}
function ac(e2, t2) {
  let n2 = e2?.ss && e2.ss === ic(t2).id ? Math.max(0, (e2.sb ?? 0) - 1) : 0;
  return { pts: Math.max(tc, X[n2].min), keep: n2 };
}
function oc(e2, t2) {
  let n2 = e2.arena, r2 = P(t2), i2 = w(t2), a2 = ic(r2), o2 = n2?.wk === r2 ? n2.pts : ac(n2, r2).pts, s2 = n2?.day === i2 ? n2.used : 0;
  return { pts: o2, used: s2, left: Math.max(0, 5 + Qs(e2, `arena`, t2) - s2), win: n2?.wk === r2 ? n2.win : 0, lose: n2?.wk === r2 ? n2.lose : 0, tier: n2?.wk === r2 ? n2.tier ?? 0 : ac(n2, r2).keep, season: { week: a2.week, best: n2?.ss === a2.id ? n2.sb ?? 0 : 0 } };
}
function sc(e2, t2) {
  let n2 = P(t2), r2 = w(t2), i2 = ic(n2).id, a2 = e2.arena ??= { wk: n2, pts: tc, day: r2, used: 0, win: 0, lose: 0, ss: i2 };
  if (a2.wk !== n2) {
    a2.last = { wk: a2.wk, pts: a2.pts, ...a2.lost ? { lost: a2.lost } : {}, ...a2.won ? { won: a2.won } : {} };
    let e3 = ac(a2, n2);
    a2.ss !== i2 && (a2.ss && (a2.sb ?? 0) > 0 && (a2.sp = { s: a2.ss, t: a2.sb }), a2.ss = i2, a2.sb = 0), Object.assign(a2, { wk: n2, pts: e3.pts, win: 0, lose: 0, tier: e3.keep }), delete a2.lost, delete a2.won;
  }
  return a2.ss ??= i2, a2.day !== r2 && Object.assign(a2, { day: r2, used: 0 }), a2;
}
function cc(e2, t2, n2, r2) {
  let i2 = P(n2), a2 = w(n2), o2 = e2.arena && e2.arena.wk > i2 ? e2.arena : sc(e2, n2), s2 = o2.wk === i2 ? o2 : o2.last?.wk === i2 ? o2.last : void 0, c2 = t2 === 0 ? `buy` : t2 > 0 ? void 0 : s2 !== o2 || o2.win + o2.lose === 0 ? `idle` : (o2.def ?? []).filter((e3) => e3.n > 0 && w(e3.at) === a2).length >= 2 ? `cap` : void 0;
  return c2 && (t2 = 0), s2 && (s2.pts -= t2, t2 > 0 ? s2.lost = (s2.lost ?? 0) + t2 : t2 < 0 && (s2.won = (s2.won ?? 0) - t2)), r2 && (o2.def = [{ ...r2, at: n2, n: s2 && t2 ? -t2 : 0, ...c2 ? { why: c2 } : {} }, ...o2.def ?? []].filter((e3, t3) => t3 < 20 || e3.n > 0 && w(e3.at) === a2)), o2;
}
function lc(e2, t2) {
  if (!t2 || !t2.lost && !t2.won && !t2.last?.lost && !t2.last?.won && !t2.def) return e2;
  if (!e2) return structuredClone(t2);
  let n2 = (e3, t3) => {
    if (t3?.wk !== e3.wk) return e3;
    let n3 = Math.max(0, (t3.lost ?? 0) - (e3.lost ?? 0)), r3 = Math.max(0, (t3.won ?? 0) - (e3.won ?? 0));
    return n3 || r3 ? { ...e3, pts: e3.pts - n3 + r3, ...n3 ? { lost: t3.lost } : {}, ...r3 ? { won: t3.won } : {} } : e3;
  }, r2 = { wk: e2.wk, pts: e2.pts, ...e2.lost ? { lost: e2.lost } : {}, ...e2.won ? { won: e2.won } : {} }, i2 = e2.wk < t2.wk ? { ...t2, ...t2.last?.wk === e2.wk ? { last: r2 } : {} } : e2;
  return { ...n2(i2, t2), ...i2.last ? { last: n2(i2.last, t2.wk === i2.last.wk ? t2 : t2.last) } : {}, ...t2.def ? { def: t2.def } : {} };
}
function uc(e2, t2) {
  let n2 = e2.arena;
  return n2?.wk === t2 ? n2.pts : n2?.last?.wk === t2 ? n2.last.pts : 0;
}
function dc(e2, t2, n2) {
  let r2 = 1 / (1 + 10 ** ((n2 - t2) / 400)), i2 = Math.round(32 * (+!!e2 - r2));
  return e2 ? Math.max(1, i2) : Math.min(-1, i2);
}
var fc = (e2) => {
  let t2 = W(e2);
  return { name: e2.name, sect: e2.sect, gender: e2.appearance.gender, ...At(e2), level: ct(e2), power: Ra(e2), stats: t2, root: e2.root, ...e2.dq ? { dq: e2.dq } : {} };
};
function pc(e2, t2, n2) {
  let r2 = e2.stats, i2 = (e3) => Math.round(e3 * t2), a2 = { ...r2, maxHp: i2(r2.maxHp), patk: i2(r2.patk), matk: i2(r2.matk), def: i2(r2.def), res: i2(r2.res) };
  return { name: ``, sect: e2.sect, gender: n2 % 2 ? `nu` : `nam`, level: e2.level, power: Math.round(e2.power * t2), stats: a2, root: e2.root, bot: true };
}
var mc = (e2) => Math.round(1100 / e2.stats.aspd), hc = { kim: -8e-3, moc: 5e-3, thuy: 0.026, hoa: 0, tho: -0.018 };
function gc(e2) {
  if (!e2) return 1;
  let t2 = (t3) => hc[t3] * Math.max(0, Ln(e2, t3) - 1) / 2, n2 = p(e2), r2 = m(e2);
  return 1 + t2(n2) + (r2 ? t2(r2) * xn[Nn(n2, r2)].talent : 0);
}
function _c(e2, t2, n2) {
  let r2 = c(n2), a2 = [e2, t2], o2 = [e2.stats.maxHp, t2.stats.maxHp], s2 = [...o2], l2 = [Math.round(r2() * mc(e2)), Math.round(r2() * mc(t2))], u2 = [], f2 = a2.map((e3) => ({ pvpDmgPct: e3.stats.pvpDmgPct - (Rn(e3.root).pvpDmgPct ?? 0) })), p2 = a2.map((e3) => gc(e3.root));
  for (let e3 = 0; e3 < 60 && s2[0] > 0 && s2[1] > 0; e3++) {
    let e4 = l2[0] <= l2[1] ? 0 : 1, t3 = 1 - e4, n3 = a2[e4], c2 = a2[t3], m2 = b[n3.sect].dmgType === `mag`, h2 = r2() < 0.3, g2 = ir({ level: n3.level, atk: m2 ? n3.stats.matk : n3.stats.patk, crit: n3.stats.crit, critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, root: n3.root, hit: n3.stats.hit, pen: n3.stats.pen, elemAtk: n3.stats.elemAtk }, { def: m2 ? c2.stats.res : c2.stats.def, dodge: c2.stats.dodge, dmgTakenPct: c2.stats.dmgTakenPct, element: b[c2.sect].element, critRes: c2.stats.critRes, critDmgRes: c2.stats.critDmgRes, elemRes: c2.stats.elemRes }, h2 ? 2.2 : 1, b[n3.sect].element, r2), v2 = g2.dodged ? 0 : Math.max(1, Math.round(g2.dmg * Sr({ dq: n3.dq, hp: 1, crit: d(n3.stats.crit, c2.stats.critRes), critDmg: n3.stats.critDmg, dmgPct: n3.stats.dmgPct, level: n3.level }, { dq: c2.dq, hp: 1, def: m2 ? c2.stats.res : c2.stats.def, dmgTakenPct: c2.stats.dmgTakenPct }) * ae(f2[e4], c2.stats) * _(n3.sect, n3.level) / _(c2.sect, c2.level) * p2[e4] / p2[t3] * i(c2.sect, b[n3.sect].element)));
    s2[t3] = Math.max(0, s2[t3] - v2), v2 && n3.stats.lifesteal > 0 && (s2[e4] = Math.min(o2[e4], s2[e4] + Math.round(v2 * n3.stats.lifesteal))), v2 && c2.stats.reflect > 0 && (s2[e4] = Math.max(1, s2[e4] - Math.round(v2 * c2.stats.reflect))), u2.push({ t: l2[e4], by: e4, dmg: v2, crit: g2.crit, dodged: g2.dodged, skill: h2, hp: [s2[0], s2[1]] }), l2[e4] = l2[e4] + Math.round(mc(n3) * (h2 ? 1.4 : 1));
  }
  return { win: s2[1] <= 0 || s2[0] > 0 && s2[0] / o2[0] >= s2[1] / o2[1], log: u2, hp: s2, max: o2 };
}
function vc(e2, t2) {
  let n2 = { id: F.arena.token, qty: e2 ? Un.win : Un.lose };
  return e2 ? [n2, { id: F.tuyetKy.token, qty: 1 }] : [n2];
}
var yc = [{ top: 1, items: [{ id: `lenhKiemTon`, qty: 1 }, { id: `onKiemThach`, qty: 30 }] }, { top: 10, items: [{ id: `lenhKiemHao`, qty: 1 }, { id: `onKiemThach`, qty: 18 }] }, { top: 50, items: [{ id: `lenhKiemKhach`, qty: 1 }, { id: `onKiemThach`, qty: 9 }] }], bc = (e2) => yc.find((t2) => e2 <= t2.top), xc = `luanKiemDai`, Sc = [21.5, 11.5], Cc = 3e3, wc = 3e4, Tc = 9e4, Ec = 5e3, Dc = 2e4, X = [{ id: `dong`, min: 0 }, { id: `bac`, min: 1050 }, { id: `vang`, min: 1150 }, { id: `ngoc`, min: 1300 }, { id: `thien`, min: 1500 }];
function Oc(e2) {
  let t2 = 0;
  return X.forEach((n2, r2) => {
    e2 >= n2.min && (t2 = r2);
  }), { i: t2, id: X[t2].id, min: X[t2].min, next: X[t2 + 1]?.min };
}
var kc = 0.15, Ac = (e2) => 1 + kc * Oc(e2).i, jc = [0, 3, 5, 8, 12];
function Mc(e2) {
  let t2 = Oc(e2.pts).i, n2 = e2.tier ?? 0, r2 = [];
  for (let e3 = n2 + 1; e3 <= t2; e3++) r2.push(e3);
  return t2 > n2 && (e2.tier = t2), e2.sb = Math.max(e2.sb ?? 0, t2), r2;
}
var Nc = [{ qty: 0 }, { qty: 10 }, { qty: 20 }, { qty: 35 }, { qty: 60, title: `thienBangKiem` }], Pc = (e2) => e2 === 1 ? 60 : e2 <= 3 ? 40 : e2 <= 10 ? 20 : 0, Fc = 1.1, Ic = 0.5, Lc = 11e3;
function Rc(e2) {
  let t2 = S(e2), n2 = Je[t2 - 1], r2 = Math.min(T, (Je[t2] ?? T + 1) - 1), i2 = 0;
  for (let e3 = n2; e3 <= r2; e3++) i2 += Xe(e3) / Lc;
  return { t: t2, lo: n2, hi: r2, days: Math.max(1, i2) };
}
function zc(e2) {
  let t2 = D, n2 = t2.vault * (e2 >= J.hard.minLevel ? J.hard.loot : 1);
  return { vault: (e2 >= 15 ? n2 * 3 : 0) + (e2 >= 53 ? n2 * 3 * qo.loot : 0), tinhKhu: e2 >= N.minLevel && Mn.includes(N) ? Y(N) * N.dailyRuns * J.hard.loot : 0, tinhKieu: e2 >= L.minLevel && Mn.includes(L) ? Y(L) * L.dailyRuns * J.hard.loot : 0, gboss: e2 >= 9 ? t2.vault : 0, tide: t2.tide[2] * 3, arena: e2 >= 9 ? t2.arena.win * 3 + t2.arena.lose * 2 : 0, war: e2 >= 9 ? t2.war.win * 1 : 0, contest: e2 >= 20 ? t2.contest * 2 : 0, siege: e2 >= 20 ? t2.siege.win * Yt : 0, thiDau: e2 >= er ? $n.top8 * tr : 0, daily: 360, boss: 900, fieldLeader: e2 >= j.minLevel ? kt + j.kills * j.chestsPerDay : 0, tongVan: e2 >= on.minLevel ? rn : 0, worldBoss: e2 >= tn ? Mt : 0, thuongHoi: e2 >= 15 ? t2.thuongHoi.chest : 0 };
}
var Bc = (e2) => Object.values(zc(e2)).reduce((e3, t2) => e3 + (t2 ?? 0), 0), Vc = (e2, t2, n2, r2, i2, a2) => {
  let o2 = (e3) => Math.round(i2 + (Math.min(r2, Math.max(n2, e3)) - n2) / (r2 - n2) * (a2 - i2));
  return [o2(e2), o2(t2)];
}, Hc = () => Do.filter((e2) => !e2.bt && !e2.skillAt), Uc = /* @__PURE__ */ new Map();
function Wc(e2, t2) {
  let n2 = `${e2}|${t2 ?? ``}`, r2 = Uc.get(n2);
  if (r2) return r2;
  let { t: i2, lo: a2, hi: o2, days: s2 } = Rc(e2), c2 = Pn(i2, 15, true), l2 = {}, u2 = (e3, t3) => {
    t3 > 0 && (l2[e3] = (l2[e3] ?? 0) + t3 / s2);
  };
  u2(`hoPhuThach`, 6 * c2.wards), u2(`cuongHoaThach`, 6 * c2.stones), o2 >= Kn.minLevel && u2(`honNguyenThach`, 6 * gn(i2, 10).stones / 2);
  for (let e3 of Ht) for (let t3 of Kt(i2, e3, `thaiHu`)?.mats ?? []) t3.item === `taiTaoTinh` && u2(t3.item, t3.qty);
  let [d2, f2] = Vc(a2, o2 + 1, 15, T + 1, 1, 50), p2 = 0;
  for (let e3 = d2; e3 < f2; e3++) p2 += vt(e3).kiemTinh;
  u2(ln, p2);
  let [m2, h2] = Vc(a2, o2 + 1, 24, T + 1, 0, Re), g2 = 0;
  for (let e3 = m2; e3 < h2; e3++) g2 += ht(e3).yeuHuyet;
  u2(Ze, g2), o2 >= 27 && u2(oe, 3 * s2);
  let [_2, v2] = Vc(a2, o2 + 1, 54, T + 1, 0, 150), y2 = 0;
  for (let e3 = _2; e3 < v2; e3++) y2 += In(e3, a2).van;
  if (u2(st, y2), t2) {
    let e3 = 0;
    for (let t3 = An(ze(Math.max(0, a2 - 1)).realm); t3 < An(ze(o2).realm); t3++) e3 += Hn(t3).phach;
    u2(bn(t2), e3);
  }
  return Uc.set(n2, l2), l2;
}
var Gc = `*biTich`, Kc = `*thuThu`, Z = `*gem2`, qc = `*gem3`, Jc = [{ act: `arena`, id: `onKiemThach`, from: 15, day: 4 }, { act: `worldBoss`, id: ne, from: y.minLevel, day: 24 }, { act: `fieldLeader`, id: se, from: qn.minLevel, day: 3 }, { act: `fieldLeader`, id: Qe, from: qn.minLevel, day: 9e-3 }, { act: `fieldLeader`, id: Z, from: 0, day: 10 }, { act: `fieldLeader`, id: qc, from: 0, day: 0.6 }, { act: `contest`, id: Me, from: Et.minLevel, day: 18 }, { act: `contest`, id: Gc, from: Et.minLevel, day: 0.36 }, { act: `tongVan`, id: `thuHonThach`, from: 0, day: 0.53 }, { act: `siege`, id: `thanTuongHon`, from: 36, day: 0.2 }, { act: `gboss`, id: `thaiSoLinhDich`, from: 27, day: 3 }, { act: `gboss`, id: Ot, from: 0, day: 2 }, { act: `tide`, id: `thuNoan`, from: 0, day: 0.7 }, { act: `tide`, id: Kc, from: 0, day: 0.4 }, { act: `tide`, id: `thuLinhChau`, from: 0, day: 2 }, { act: `tongVan`, id: `boiLinhDan`, from: 0, day: 3 }, { act: `tinhKhu`, id: rt, from: N.minLevel, day: Ge.stone }, { act: `tinhKieu`, id: je, from: L.minLevel, day: ge.dang }, { act: `fieldLeader`, id: at, from: 63, day: Ge.van }, { act: `tide`, id: ft, from: 54, day: 2 }, ...Se.map((e2) => ({ act: an(k(e2.el, 3))[0], id: k(e2.el, 3), from: 50, day: 0.07 }))];
function Yc(e2, t2) {
  let n2 = {}, r2 = (e3, t3, r3) => {
    if (r3 > 0) {
      let i2 = n2[e3] ??= {};
      i2[t3] = (i2[t3] ?? 0) + r3;
    }
  };
  for (let [n3, i2] of Object.entries(Wc(e2, t2))) {
    let e3 = an(n3), t3 = e3.find((e4) => e4 !== `daily`) ?? e3[0];
    t3 && r2(t3, n3, i2 * Fc);
  }
  for (let e3 of Hc()) for (let t3 of e3.mats) r2(`daily`, t3.item, t3.qty * 6 * Fc);
  for (let t3 of Jc) e2 >= t3.from && r2(t3.act, t3.id, t3.day);
  return r2(`fieldLeader`, k(t2 ?? El(e2).element, 1), Bc(e2) * Qn * fn.normal + gl * jn), n2;
}
var Xc = /* @__PURE__ */ new Set([`hoPhuThach`, `honNguyenThach`, `cuongHoaThach`, Vt, ln, Ze, oe, st]), Q = (e2) => Xc.has(e2) || e2.startsWith(`tinhPhach_`), Zc = (e2) => e2.filter((e3) => !Q(e3.id)), Qc = (e2, t2) => t2.filter((t3) => !Q(t3.id) && Zt(e2, t3.id)), $c = (e2) => Math.min(1, 8 / Rc(e2).days);
function el(e2, t2, n2) {
  let r2 = $c(t2);
  return e2.map((e3) => Q(e3.id) && r2 < 1 ? { ...e3, qty: Math.floor(e3.qty * r2) + +(n2() < e3.qty * r2 % 1) } : e3).filter((e3) => e3.qty > 0);
}
var tl = new Set(Jc.map((e2) => `${e2.act}|${e2.id}`)), nl = (e2, t2) => Q(e2) || !!t2 && tl.has(`${t2}|${e2}`) || nn.includes(e2) || /^(gem_|biTich_|thuThu_)/.test(e2), rl = (e2) => e2.capKey === `fieldLeader` ? `fieldLeader` : e2.worldBoss ? `worldBoss` : e2.boss ? `boss` : e2.elite || e2.rare ? `field` : null, il = (e2, t2) => !Nt.has(t2) && Zt(e2, t2) && !(an(t2).length > 0 && nl(t2, e2)), al = (e2) => e2 === null || e2 === `boss` || e2 === `worldBoss` || e2 === `field`, ol = (e2, t2, n2, r2, i2) => sl(e2, t2, n2, r2, i2).want;
function sl(e2, t2, n2, r2, i2) {
  let a2 = /* @__PURE__ */ new Map(), o2 = zc(t2)[e2] ?? 0;
  if (n2 <= 0) return { want: a2, m: 1, own: /* @__PURE__ */ new Set() };
  if (o2 > 0) for (let [i3, s3] of Object.entries(Yc(t2, r2)[e2] ?? {})) a2.set(i3, (a2.get(i3) ?? 0) + n2 / o2 * s3);
  let s2 = ul[e2], c2 = s2 ? ll * cl * s2.min * (n2 / s2.kills()) : 0, l2 = dl(a2, r2), u2 = l2 > 0 && l2 < c2 ? c2 / l2 : 1, d2 = new Set(a2.keys());
  if (u2 > 1) for (let [e3, t3] of a2) a2.set(e3, t3 * u2);
  for (let e3 of bt(i2, `exchange`)) a2.set(e3.exchange.token, (a2.get(e3.exchange.token) ?? 0) + n2 * e3.exchange.chance);
  return { want: a2, m: u2, own: d2 };
}
var cl = 0.8, ll = 1.2, ul = { vault: { min: 7, kills: () => D.vault }, gboss: { min: 8, kills: () => D.vault }, tide: { min: 20, kills: () => D.tide[2] }, arena: { min: 1.5, kills: () => D.arena.win }, war: { min: 20, kills: () => D.war.win }, contest: { min: Math.max(...Wt.map(en)), kills: () => Lt(1) }, siege: { min: 30, kills: () => D.siege.win }, tongVan: { min: 17, kills: () => rn }, fieldLeader: { min: 5, kills: () => j.kills }, worldBoss: { min: 10, kills: () => Pt.ranks[0][1] }, thuongHoi: { min: 30, kills: () => D.thuongHoi.chest } }, dl = (e2, t2) => [...e2].reduce((e3, [n2, r2]) => e3 + It({ items: [{ id: $(n2, () => 0, t2), qty: 1 }] }) * r2, 0);
function $(e2, t2, n2) {
  let r2 = (e3) => e3[Math.floor(t2() * e3.length)];
  if (e2 === Gc) {
    let e3 = Ce.filter((e4) => !n2 || e4.el === n2);
    return ke(r2(e3.length ? e3 : Ce).id);
  }
  return e2 === Kc ? mt(r2(Be).id) : e2 === Z || e2 === qc ? k(r2(me).el, e2 === Z ? 2 : 3) : e2;
}
function fl(e2, t2, n2, r2, i2, a2 = Date.now()) {
  let o2 = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Map(), c2 = [], l2 = (e3) => Math.floor(e3) + +(r2() < e3 % 1), { want: u2, m: d2, own: f2 } = sl(e2, t2, n2, i2, a2), p2 = (e3, t3) => {
    if (t3 <= 0) return;
    let n3 = $(e3, r2, i2), a3 = d2 > 1 && f2.has(e3) ? t3 - Math.min(t3, l2(t3 / d2)) : 0;
    t3 > a3 && o2.set(n3, (o2.get(n3) ?? 0) + t3 - a3), a3 && s2.set(n3, (s2.get(n3) ?? 0) + a3);
  };
  for (let [t3, n3] of u2) {
    if (e2 === `daily` && nn.includes(t3)) {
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
var pl = (e2, t2, n2, r2) => [...ol(e2, t2, n2, r2, 0)].filter(([, e3]) => e3 >= 0.1).map(([e3, t3]) => ({ id: $(e3, () => 0, r2), qty: Math.max(1, Math.round(t3)), ...t3 < 1 ? { p: t3 } : {} }));
function ml(e2, t2, n2) {
  let r2 = e2 === `daoHoa` ? void 0 : ul[e2];
  if (!r2 || !Ft.has(e2)) return null;
  let i2 = n2 ? Xt[n2].tuViMult ?? 1 : 1, a2 = n2 ? en(n2) : r2.min, o2 = e2 === `thuongHoi` ? D.thuongHoi.step * 10 * K.reduce((e3, t3) => e3 + t3.pct / 100 * t3.k, 0) + r2.kills() : r2.kills(), s2 = Ae(t2, o2) * (e2 === `war` ? pe : 1) * i2, c2 = Ye(t2) * ot(t2) * a2;
  return { n: s2, x: c2 > 0 ? s2 / c2 : 0, pvp: e2 === `war` || e2 === `siege` || e2 === `contest` || e2 === `arena` };
}
function hl(e2, t2, n2 = 4) {
  let r2 = { gem_: () => $(Z, () => 0, t2), tinhPhach_: () => bn(t2 ?? `kim`), thuThu_: () => $(Kc, () => 0), biTich_: () => $(Gc, () => 0, t2) }, i2 = e2 === `daoHoa` ? [] : [...xt[e2], ...wt.filter(([t3, n3]) => n3 === e2 && r2[t3]).map(([e3]) => r2[e3]())];
  return { items: [...new Set(i2)].slice(0, n2), tuVi: Ft.has(e2), gear: e2 === `boss` || e2 === `worldBoss` };
}
var gl = 8e3, _l = null, vl = null, yl = () => vl ??= new Set(A.filter((e2) => !e2.vault && !e2.war && !e2.instanced && e2.hoangLang === void 0 && !e2.contest).flatMap((e2) => e2.spawns.map((e3) => e3.monster))), bl = () => _l ??= Object.values(O).filter((e2) => yl().has(e2.id) && !e2.boss && !e2.elite && !e2.rare && !e2.champ).sort((e2, t2) => e2.level - t2.level), xl = (e2) => yl().has(e2), Sl = (e2) => !!e2.boss && !!e2.worldBoss && S(e2.level) >= 10, Cl = (e2) => Sl(e2) ? Zn([[En, kn]], S(e2.level))[0][1] : 0, wl = (e2) => e2.nv ? qs(e2) : !e2.boss || S(e2.level) < 10 ? [] : Zn(e2.worldBoss ? Cn.world : xl(e2.id) ? Cn.field : [], S(e2.level)), Tl = (e2) => bl().some((t2) => t2.id === e2 || t2.id === O[e2]?.base), El = (e2) => {
  let t2 = bl(), n2 = t2[0];
  for (let r2 of t2) if (r2.level <= e2) n2 = r2;
  else break;
  return n2;
}, Dl = (e2) => {
  let t2 = El(e2);
  return (t2.linhThach[0] + t2.linhThach[1]) / 2;
}, Ol = (e2, t2) => Math.round(e2.h * 500 * Dl(t2));
export { vc as $, Nr as $i, oo as $n, Ia as $r, Zo as $t, el as A, pr as Aa, Ci as Ai, Io as An, ya as Ar, Fs as At, Dc as B, V as Ba, Mi as Bi, po as Bn, ra as Br, cs as Bt, Tl as C, oi as Ca, fi as Ci, Cs as Cn, Ca as Cr, Gs as Ct, Yc as D, dr as Da, qi as Di, Os as Dn, Ba as Dr, Ws as Dt, rl as E, Er as Ea, Ki as Ei, xs as En, W as Er, ks as Et, Cl as F, hr as Fa, Hi as Fi, Do as Fn, Va as Fr, Bs as Ft, tc as G, xr as Ga, si as Gi, fo as Gn, ga as Gr, _s as Gt, xc as H, Cr as Ha, Ei as Hi, uo as Hn, za as Hr, as as Ht, nc as I, Dr as Ia, Wi as Ii, Oo as In, Ra as Ir, is as It, kc as J, sr as Ja, ui as Ji, bo as Jn, sa as Jr, vs as Jt, X as K, wr as Ka, ci as Ki, _o as Kn, _a as Kr, gs as Kt, Ec as L, Or as La, Pi as Li, Po as Ln, oa as Lr, rs as Lt, wl as M, fr as Ma, _i as Mi, Ao as Mn, la as Mr, Ns as Mt, Rc as N, ur as Na, mi as Ni, Mo as Nn, da as Nr, Js as Nt, Qc as O, vr as Oa, hi as Oi, Ds as On, Aa as Or, js as Ot, Zc as P, B as Pa, Ui as Pi, No as Pn, Ha as Pr, qs as Pt, dc as Q, z as Qa, Ur as Qi, mo as Qn, La as Qr, ls as Qt, Tc as R, Tr as Ra, wi as Ri, jo as Rn, xa as Rr, os as Rt, Ol as S, zr as Sa, bi as Si, Go as Sn, na as Sr, Is as St, il as T, ar as Ta, gi as Ti, Ss as Tn, Ua as Tr, Ps as Tt, Cc as U, Sr as Ua, Ii as Ui, So as Un, ha as Ur, Qo as Ut, wc as V, cr as Va, Li as Vi, K as Vn, Ta as Vr, ns as Vt, Nc as W, gr as Wa, Vi as Wi, xo as Wn, va as Wr, qo as Wt, hc as X, R as Xa, Vr as Xi, go as Xn, Wa as Xr, es as Xt, yc as Y, nr as Ya, li as Yi, Co as Yn, fa as Yr, ys as Yt, cc as Z, ir as Za, Ir as Zi, ho as Zn, Ea as Zr, $o as Zt, ol as _, Wr as _a, xi as _i, Y as _n, ro as _r, $s as _t, Lc as a, Qr as aa, Qi as ai, Ho as an, lo as ar, oc as at, nl as b, Ar as ba, zi as bi, Jo as bn, wa as br, As as bt, zc as c, kr as ca, ea as ci, Wo as cn, co as cr, pc as ct, ml as d, ri as da, Si as di, Ro as dn, Ka as dr, gc as dt, Mr as ea, Fa as ei, ds as en, Ya as er, sc as et, fl as f, Hr as fa, Gi as fi, Ko as fn, Xa as fr, _c as ft, Wc as g, Fr as ga, Ni as gi, Yo as gn, eo as gr, ec as gt, Q as h, ei as ha, Di as hi, ts as hn, G as hr, Zs as ht, Ic as i, Lr as ia, Ji as ii, Uo as in, no as ir, Mc as it, dl as j, lr as ja, ki as ji, Fo as jn, ja as jr, Ls as jt, $c as k, _r as ka, Ti as ki, Es as kn, Oa as kr, Ys as kt, Bc as l, H as la, yi as li, Lo as ln, Ja as lr, fc as lt, Sl as m, ii as ma, Bi as mi, fs as mn, $a as mr, Xs as mt, ll as n, Zr as na, Xi as ni, J as nn, Za as nr, Oc as nt, cl as o, ni as oa, ta as oi, hs as on, so as or, uc as ot, pl as p, Xr as pa, Ri as pi, ps as pn, to as pr, Pc as pt, jc as q, or as qa, di as qi, yo as qn, Da as qr, bs as qt, ul as r, ai as ra, Yi as ri, zo as rn, Ga as rr, Ac as rt, gl as s, qr as sa, $i as si, Bo as sn, io as sr, bc as st, Fc as t, U as ta, Zi as ti, us as tn, Qa as tr, ic as tt, hl as u, Yr as ua, vi as ui, Vo as un, qa as ur, lc as ut, Dl as v, ti as va, ji as vi, Ts as vn, ao as vr, Qs as vt, xl as w, yr as wa, Ai as wi, Xo as wn, ba as wr, Vs as wt, al as x, Br as xa, pi as xi, ms as xn, pa as xr, Ks as xt, El as y, $r as ya, Oi as yi, ws as yn, ma as yr, Hs as yt, Sc as z, mr as za, Fi as zi, ko as zn, Sa as zr, ss as zt };
