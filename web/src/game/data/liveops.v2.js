// Thiên Kiếp Lục — src/game/data/liveops.v2.js
import { fn as e, xt as t } from "./nguyenThan.js";
import { $a as n, $i as r, $o as i, Al as a, Ao as o, Ba as s, Bf as c, Bo as l, Cs as u, Dl as d, Du as f, Ep as p, Es as m, Fl as h, Gl as g, Ho as ee, Ja as _, Kc as te, Kp as ne, Lf as re, Lo as ie, Ms as ae, Na as v, Nf as y, Ol as oe, Os as se, Pf as ce, Qh as le, Qo as ue, Ra as de, Rl as fe, Ro as pe, Sp as me, Ts as he, Ua as ge, Us as b, Va as _e, Vf as x, Wc as ve, Xh as ye, _s as be, bl as xe, bp as Se, bs as Ce, ca as we, ea as Te, en as S, fs as Ee, gs as De, ha as C, io as Oe, ip as w, is as ke, jp as Ae, js as je, ka as T, ls as Me, ml as E, no as Ne, ol as Pe, oo as Fe, os as Ie, ps as Le, qa as Re, ql as ze, ra as Be, rg as D, ro as O, sa as Ve, un as He, us as Ue, vl as We, vs as Ge, wp as Ke, ws as k, wu as qe, xa as Je, xu as A, yl as Ye, zl as Xe, zo as Ze } from "./maps.v2.js";
import { Li as Qe, Ra as $e, eo as j, io as et, to as M, za as tt } from "./tongVan.v2.js";
import { Ci as nt, Ho as rt, Hs as it, Ja as at, Yo as ot, ns as st } from "../core/preloadHelper.js";
import { et as ct, jt as lt } from "./companion.v3.js";
function N(e2, t2) {
  let n2 = A[t2];
  if (!n2 || n2.gender !== e2.appearance.gender) return false;
  let r2 = n2.unlock;
  switch (r2.by) {
    case `free`:
      return true;
    case `realm`:
      return e2.realm >= r2.at;
    case `title`:
      return !!e2.titles?.own.includes(r2.id);
    default:
      return !!e2.avatar?.own.includes(t2);
  }
}
var ut = (e2) => t(qe.filter((t2) => t2.mods && N(e2, t2.id)).map((e3) => e3.mods)), dt = (e2) => e2.avatar?.on && N(e2, e2.avatar.on) ? e2.avatar.on : void 0, ft = 0.4, pt = `thaiVanCam`, mt = (e2, t2) => t2 * (e2.slot === `outfit` ? 3 : 2), ht = (e2, t2) => e2.cos?.star?.[t2] ?? 0, P = (e2, t2 = 1) => Object.fromEntries(Object.entries(h({ slot: e2.slot, tier: e2.tier })).map(([e3, n2]) => [e3, +(n2 * ft * t2).toFixed(5)])), gt = (e2, n2) => n2 > 0 ? t([h(e2), P(e2, n2)]) : h(e2);
function F(e2) {
  let t2 = E[e2];
  if (t2) return t2;
  let n2 = w[e2], r2 = A[e2], i2 = y[e2];
  return n2 ? { id: e2, slot: `outfit`, tier: n2.tier } : r2 ? { id: e2, slot: `frame`, tier: r2.tier } : i2?.cosTier ? { id: e2, slot: `outfit`, tier: i2.cosTier } : void 0;
}
var _t = (e2, t2) => E[t2] ? I(e2, t2) : w[t2] ? xt(e2, t2) : A[t2] ? N(e2, t2) : !!e2.sword?.owned.includes(t2), vt = (e2) => E[e2] ? h(E[e2]) : w[e2] ? St(e2) : (A[e2] ?? y[e2])?.mods ?? {}, yt = (e2, t2) => {
  let n2 = F(t2);
  return !!n2 && _t(e2, t2) && Object.keys(vt(t2)).length > 0 && Object.keys(P(n2)).length > 0;
}, bt = { 2: { maxHpPct: 3e-3, dmgPct: 2e-3 }, 3: { maxHpPct: 4e-3, dmgPct: 3e-3 }, 4: { maxHpPct: 55e-4, dmgPct: 45e-4 }, 5: { maxHpPct: 65e-4, dmgPct: 55e-4 } }, xt = (e2, t2) => !!w[t2] && !!e2.pets?.skins?.includes(t2);
function St(e2, n2 = 0) {
  let r2 = w[e2], i2 = r2 && r2.src !== `boss` && r2.src !== `acc` ? bt[r2.tier] : void 0;
  return i2 ? n2 > 0 ? t([i2, P(F(e2), n2)]) : i2 : {};
}
function I(e2, t2) {
  let n2 = E[t2];
  if (!n2 || n2.gender && n2.gender !== e2.appearance.gender) return false;
  let r2 = n2.src;
  switch (r2.by) {
    case `free`:
      return true;
    case `realm`:
      return e2.realm >= r2.at;
    case `title`:
      return !!e2.titles?.own.includes(r2.id);
    default:
      return !!e2.cos?.own.includes(t2);
  }
}
function Ct(e2) {
  let t2 = e2.cos;
  if (!t2) return false;
  let n2 = false, r2 = (e3) => t2.own.includes(e3), i2 = (e3) => t2.star?.[e3] ?? 0;
  for (let o2 of a) {
    let [a2, s2] = E[o2[0]]?.gender === e2.appearance.gender ? o2 : [o2[1], o2[0]];
    if (r2(s2)) {
      if (!r2(a2) || i2(s2) > i2(a2)) {
        let e3 = r2(a2), i3 = t2.star ??= {}, o3 = i3[a2], c2 = i3[s2];
        t2.own = t2.own.filter((e4) => e4 !== a2 && e4 !== s2).concat(e3 ? [a2, s2] : [a2]), c2 ? i3[a2] = c2 : delete i3[a2], o3 ? i3[s2] = o3 : delete i3[s2], n2 = true;
      }
      t2.on.outfit === s2 && (t2.on.outfit = a2, n2 = true);
    }
  }
  return n2;
}
var L = (e2, t2) => {
  let n2 = e2.cos?.on[t2];
  return n2 && E[n2]?.slot === t2 && I(e2, n2) ? n2 : void 0;
};
function wt(e2) {
  let t2 = e2?.cos?.on;
  t2 && typeof t2 == `object` && delete t2.head;
}
function Tt(e2) {
  let t2 = 0;
  for (let n2 of qe) N(e2, n2.id) && (t2 += xe[n2.tier] ?? 0);
  for (let n2 of We) !n2.fest && I(e2, n2.id) && (t2 += xe[n2.tier] ?? 0);
  for (let n2 of new Set(e2.pets?.skins)) t2 += xe[w[n2]?.tier ?? 1] ?? 0;
  for (let n2 of new Set(e2.sword?.owned)) {
    let e3 = y[n2];
    e3 && !e3.fest && (t2 += xe[e3.cosTier ?? 1] ?? 0);
  }
  return t2;
}
var Et = (e2, t2) => !!d[t2] && g(t2).every((t3) => I(e2, t3.id)), Dt = (e2) => Object.keys(d).filter((t2) => Et(e2, t2)).length, Ot = (e2) => oe.filter((t2) => e2 >= t2.at).map((e3) => e3.mods), kt = (e2, t2, n2) => n2 || !e2.fest || new Date(t2 + Je()).toISOString().slice(0, 7) >= e2.fest, At = (e2) => jt.has(e2), jt = /* @__PURE__ */ new Set([...We.filter((e2) => e2.fest).map((e2) => fe(e2.id)), ...ce.filter((e2) => e2.fest).map((e2) => re(e2.id)), ...te.map(Pe)]);
function Mt(e2) {
  let n2 = `${e2.realm}|${e2.appearance.gender}|${e2.titles?.own.join() ?? ``}|${e2.avatar?.own.join() ?? ``}|${e2.cos?.own.join() ?? ``}|${e2.pets?.skins?.join() ?? ``}|${e2.sword?.owned.join() ?? ``}|${e2.cos?.star ? JSON.stringify(e2.cos.star) : ``}`, r2 = Nt.get(e2);
  if (r2?.sig === n2) return r2.mods;
  let i2 = Tt(e2), a2 = t([...We.filter((t2) => I(e2, t2.id)).map((t2) => gt(t2, ht(e2, t2.id))), ...[...new Set(e2.pets?.skins)].map((t2) => St(t2, ht(e2, t2))), ...Object.entries(e2.cos?.star ?? {}).filter(([t2, n3]) => n3 > 0 && (A[t2] || y[t2]) && yt(e2, t2)).map(([e3, t2]) => P(F(e3), t2)), ...Ye.filter((e3) => i2 >= e3.at).map((e3) => e3.mods), ...Ot(Dt(e2))]);
  return Nt.set(e2, { sig: n2, mods: a2 }), a2;
}
var Nt = /* @__PURE__ */ new WeakMap(), Pt = (e2, t2) => !t2.gender || t2.gender === e2.appearance.gender, Ft = (e2) => ({ avatar: dt(e2) ?? ``, frame: L(e2, `frame`) ?? ``, outfit: L(e2, `outfit`) ?? `` }), It = (e2) => ({ outfit: L(e2, `outfit`) ?? ``, bg: L(e2, `bg`) ?? ``, back: L(e2, `back`) ?? ``, spirit: L(e2, `spirit`) ?? `` }), Lt = [{ id: `thanhLong`, tu: [`horn`, `neck`, `root`, `room`, `heart`, `tail`, `basket`] }, { id: `huyenVu`, tu: [`dipper`, `ox`, `girl`, `emptiness`, `rooftop`, `encampment`, `wall`] }, { id: `bachHo`, tu: [`legs`, `bond`, `stomach`, `hairyHead`, `net`, `turtleBeak`, `threeStars`] }, { id: `chuTuoc`, tu: [`well`, `ghost`, `willow`, `star`, `extendedNet`, `wings`, `chariot`] }], R = Lt.map((e2) => e2.id), Rt = (e2) => R.includes(e2), zt = () => ({ n: { thanhLong: 0, huyenVu: 0, bachHo: 0, chuTuoc: 0 }, luc: 0, wp: 0 }), z = (e2) => e2 ? R.reduce((t2, n2) => t2 + (e2.n[n2] ?? 0), 0) : 0, Bt = (e2) => 3 + Math.floor(e2 / 8), Vt = (e2, t2) => {
  let n2 = 0;
  for (let r2 = 0; r2 < t2; r2++) n2 += Bt(e2 + r2);
  return n2;
}, Ht = (e2) => e2 ? R.reduce((t2, n2) => t2 + Math.floor((e2.n[n2] ?? 0) / 4), 0) : 0;
function Ut(e2, t2) {
  let n2 = e2?.n[t2] ?? 0;
  return n2 >= 28 ? null : { tu: Lt.find((e3) => e3.id === t2).tu[Math.floor(n2 / 4)], sao: n2 % 4 + 1 };
}
var Wt = (e2, t2, n2) => (e2?.n[t2] ?? 0) >= 28 ? `full` : !Number.isInteger(n2) || n2 < 1 || (e2?.n[t2] ?? 0) + n2 > 28 ? `k` : null, Gt = { thanhLong: { patkPct: 45e-5, matkPct: 45e-5 }, huyenVu: { maxHpPct: 15e-4, defPct: 9e-4, resPct: 9e-4 }, bachHo: { critDmg: 125e-5 }, chuTuoc: { dmgPct: 4e-4 } }, Kt = { thanhLong: { patkPct: 7e-3, matkPct: 7e-3 }, huyenVu: { maxHpPct: 9e-3, dmgTakenPct: -9e-3 }, bachHo: { crit: 9e-3 }, chuTuoc: { pen: 0.013 } }, qt = { maxHpPct: 25e-4, patkPct: 25e-4, matkPct: 25e-4, defPct: 25e-4, resPct: 25e-4 }, Jt = 1e5, Yt = (e2, t2) => ({ tuy: 4 + Math.floor(e2 / 4), linhThach: Math.round(0.02 * Ne(t2) * (1 + e2 / 30) / 100) * 100 }), Xt = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += 4 + Math.floor(r2 / 4);
  return n2;
}, Zt = (e2, t2 = 0) => {
  let n2 = t2;
  for (; e2 >= 4 + Math.floor(n2 / 4); ) e2 -= 4 + Math.floor(n2 / 4), n2++;
  return n2;
}, Qt = { maxHpPct: 25e-5, patkPct: 25e-5, matkPct: 25e-5, defPct: 25e-5, resPct: 25e-5 }, $t = (e2) => z(e2) >= 112 ? 1 / 0 : 10 * Ht(e2), B = [{ w: 62, dang: 2, tuy: 0 }, { w: 25, dang: 5, tuy: 0 }, { w: 10, dang: 0, tuy: 10 }, { w: 3, dang: 30, tuy: 30, top: true }], en = B.findIndex((e2) => e2.top);
function tn(e2, t2) {
  let n2 = en;
  if (t2 + 1 < 40) {
    let t3 = e2() * 100;
    for (let e3 = 0; e3 < B.length; e3++) if ((t3 -= B[e3].w) < 0) {
      n2 = e3;
      break;
    }
  }
  return { i: n2, wp: n2 === en ? 0 : t2 + 1 };
}
var nn = (e2, t2) => e2?.free === T(t2) ? 0 : 1, rn = 9999, an = (e2) => z(e2) >= 112, on = (e2, t2) => Math.max(0, f.day - (e2?.drop?.day === T(t2) ? e2.drop.n : 0));
function sn(e2, t2) {
  let n2 = T(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var cn = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2]));
function ln(e2) {
  if (!e2) return {};
  let n2 = [], r2 = 0;
  for (let t2 of R) {
    let i2 = Math.max(0, Math.min(28, e2.n[t2] ?? 0));
    i2 && n2.push(cn(Gt[t2], i2)), i2 >= 28 && (n2.push(Kt[t2]), r2++);
  }
  return r2 === R.length && n2.push(qt), e2.luc > 0 && n2.push(cn(Qt, e2.luc)), t(n2);
}
var un = (e2) => e2 ? z(e2) * 1e3 + e2.luc : 0;
function dn(e2, t2, n2, r2) {
  if (e2.crossHome || !Number.isSafeInteger(n2) || n2 <= 0 || S(e2) < 9 || !lt(e2)) return false;
  let i2 = x.findIndex((e3) => e3.key === t2), a2 = x[i2];
  if (!a2) return false;
  let o2 = T(r2), s2 = e2.pets.event;
  if (s2?.day === o2 && (s2.got ?? 0) & 1 << i2) return false;
  let c2 = M[Se];
  if (!c2 || !J(c2, r2).live) return false;
  let l2 = e2.pets.event ??= {};
  l2.day !== o2 && (l2.day = o2, l2.n = x.map(() => 0), l2.got = 0);
  let u2 = l2.n ??= x.map(() => 0);
  return u2[i2] = Math.min(a2.need, (u2[i2] ?? 0) + n2), u2[i2] >= a2.need && (l2.got = (l2.got ?? 0) | 1 << i2, l2.owed = (l2.owed ?? 0) + a2.give), true;
}
function fn(e2, t2, n2) {
  let r2 = e2?.event?.shop;
  return !r2 || n2 !== void 0 && r2.r !== n2 ? 0 : c[t2]?.group === `skills` ? r2.ex.reduce((e3, t3, n3) => e3 + (c[n3]?.group === `skills` ? t3 : 0), 0) : r2.ex[t2] ?? 0;
}
var pn = { ngoc: 0, khoa: 0, ltThuong: 0, phieu: 0, topupVnd: 0, topupN: 0, firstPkgs: [], cardUntil: 0, events: {} }, V = (e2) => {
  let t2 = 0;
  for (let n2 = 0; n2 < u.length; n2++) e2 >= u[n2].need && (t2 = n2);
  return t2;
}, mn = (e2) => u[V(e2)], hn = (e2) => u[e2]?.bagSlots ?? 0, gn = (e2) => Math.round(e2 * 5 / 1e3), _n = (e2) => Math.round(e2 * 1 / 1e3), vn = (() => {
  let e2 = { ...v };
  for (let t2 of _) {
    let n2 = t2.give.items;
    n2?.length === 1 && !t2.give.linhThach && !t2.vip && !t2.stock && !t2.event && !t2.tier && !t2.offer && !n2[0].id.startsWith(`gem_thai_`) && (e2[n2[0].id] = Math.min(e2[n2[0].id] ?? 1 / 0, t2.price / n2[0].qty));
  }
  for (let t2 of [`kim`, `moc`, `thuy`, `hoa`, `tho`]) e2[`gem_${t2}_3`] = 9 * e2[`gem_${t2}_1`];
  e2.hopTienBinh = e2.hopSoDuyen1 = e2.hopSoDuyen2 = e2.hopSoDuyen3 = e2.hopTienKhi, e2.thanTuongHon = 215, e2.linhThachLenh = 1e3, e2.thuCuPhien = e2.linhThuTinh / 2, e2.thanThuTinh = 5 * e2.linhThuTinh, e2[Ke] = 100;
  for (let t2 of me) e2[p(t2)] = 1e4;
  return e2;
})(), yn = (e2) => !!e2.give.items?.some((e3) => Object.hasOwn(v, e3.id)), bn = (e2) => vn[e2], H = (e2, t2 = _) => {
  if (Object.hasOwn(v, e2)) return v[e2];
  let n2 = xn(e2, t2).map((e3) => e3.price / e3.give.items[0].qty);
  return n2.length ? Math.min(...n2) : 1 / 0;
}, xn = (e2, t2) => t2.filter((t3) => !t3.vip && !t3.event && !t3.bt && !t3.offer && t3.tab !== `limit` && t3.pay.includes(`ngoc`) && t3.give.items?.length === 1 && t3.give.items[0].id === e2 && !t3.give.khoa && !t3.give.linhThach), Sn = (e2, t2) => xn(e2, t2).filter((e3) => !(e3.unlimited && t2.find((t3) => t3.id === e3.afterOf)?.ramp)).reduce((e3, t3) => e3 + (t3.unlimited ? 1 / 0 : t3.give.items[0].qty * t3.limit.n * (t3.limit.per === `day` ? 7 : 1)), 0), Cn = (e2) => {
  let t2 = (e2.give.khoa ?? 0) + (e2.give.linhThach ?? 0) * ge + (e2.give.items ?? []).reduce((e3, t3) => e3 + Oe(t3.id) * t3.qty, 0);
  return e2.pay.length === 1 && e2.pay[0] === `phieu` ? t2 / s : t2;
};
function wn(e2 = _) {
  let t2 = [], r2 = (t3) => de[t3] ?? H(t3, e2);
  for (let i2 of new Set(e2.flatMap((e3) => e3.offer && O(e3.offer) ? [e3.offer] : []))) {
    let a2 = Yn(i2, e2), o2 = `thang ${i2}`, c2 = {}, l2 = !!n[i2]?.kp, u2 = a2.filter((e3) => e3.tier <= 4), d2 = a2.filter((e3) => e3.tier === 5);
    if (e2.some((e3) => e3.offer === i2 && !e3.tier) || d2.length > 1) {
      t2.push(`${o2}: mỗi tầng một mục, tầng 1–5`);
      continue;
    }
    if (l2 ? u2.length || !d2.length : u2.length !== 4 || u2.some((e3, t3) => e3.tier !== t3 + 1)) {
      t2.push(l2 ? `${o2}: dòng Kim Phiếu chỉ có tầng 5` : `${o2}: cần đúng 4 tầng 1–4 (+ tầng 5 Kim Phiếu tuỳ chọn)`);
      continue;
    }
    u2.forEach((n2, r3) => {
      let i3 = n2.was ?? 0, a3 = n2.price / i3, s2 = u2[r3 - 1];
      (n2.limit.per !== `week` || n2.limit.n !== 1 || n2.pay.length !== 1 || n2.pay[0] !== `ngoc` || n2.seg !== void 0) && t2.push(`${o2} tầng ${r3 + 1}: 1 lần / tuần, chỉ ngọc thường, không seg`), (r3 === 0 ? !(a3 >= 0.35 && a3 <= 0.5) : !(a3 >= 0.5 && a3 <= 0.7)) && t2.push(`${o2} tầng ${r3 + 1}: giá / giá gạch ${a3.toFixed(2)} ngoài dải`), s2 && (n2.price <= s2.price || i3 <= s2.was || n2.price > 3 * s2.price || a3 < s2.price / s2.was) && t2.push(`${o2} tầng ${r3 + 1}: giá + giá gạch tăng ngặt, bước giá ≤ ×3, tỉ lệ không giảm`);
      let l3 = (n2.give.items ?? []).reduce((t3, n3) => t3 + H(n3.id, e2) * n3.qty, 0);
      Math.abs(i3 - l3) <= l3 * 0.02 || t2.push(`${o2} tầng ${r3 + 1}: giá gạch ${i3} ≠ giá lẻ ${Math.round(l3)}`);
      for (let e3 of n2.give.items ?? []) c2[e3.id] = (c2[e3.id] ?? 0) + e3.qty;
    });
    for (let [n2, r3] of Object.entries(c2)) {
      let i3 = Sn(n2, e2);
      r3 > i3 && t2.push(`${o2}: ${n2} ${r3} > lượng bán lẻ một tuần ${i3}`);
    }
    if (!l2) {
      let e3 = n[i2]?.deep, [r3, a3] = [u2[0].price, u2[1].price];
      (e3 ? r3 > 250 : r3 > 98 || r3 + a3 > 200) && t2.push(`${o2}: giá tầng đầu vượt trần (${e3 ? `tầng 1 ≤ 250` : `tầng 1 ≤ 98, tầng 1 + 2 ≤ 200`})`);
    }
    let f2 = d2[0];
    if (!f2) continue;
    let p2 = f2.was ?? 0, m2 = f2.price / p2, h2 = u2[3], g2 = (f2.give.items ?? []).reduce((e3, t3) => e3 + r2(t3.id) * t3.qty, 0) / s;
    (f2.limit.per !== `week` || f2.limit.n !== 1 || f2.pay.length !== 1 || f2.pay[0] !== `phieu` || f2.seg !== void 0) && t2.push(`${o2} tầng 5: 1 lần / tuần, chỉ Kim Phiếu, không seg`), Math.abs(p2 - g2) <= g2 * 0.02 || t2.push(`${o2} tầng 5: giá gạch ${p2} ≠ giá lẻ ${Math.round(g2)} Kim Phiếu`), m2 >= 0.55 && m2 <= 0.65 || t2.push(`${o2} tầng 5: giá / giá gạch ${m2.toFixed(2)} ngoài dải 0,55–0,65`), h2 && (f2.price * s <= h2.price || f2.price * s > 3 * h2.price || f2.price * _e / (p2 * s) < h2.price / h2.was) && t2.push(`${o2} tầng 5: quy ngọc phải > tầng 4, bước ≤ ×3, tỉ lệ theo gói tốt nhất ≥ tầng 4`);
    for (let n2 of f2.give.items ?? []) {
      let r3 = Sn(n2.id, e2), i3 = (c2[n2.id] ?? 0) + n2.qty;
      r3 > 0 && r3 < 1 / 0 && i3 > 2 * r3 && t2.push(`${o2}: ${n2.id} ${i3} (5 tầng) > 2 × lượng bán lẻ một tuần ${r3}`);
    }
  }
  return t2;
}
var Tn = (e2) => (e2.khoa ?? 0) + (e2.items ?? []).reduce((e3, t2) => e3 + (vn[t2.id] ?? 0) * t2.qty, 0), En = (e2) => Ce.some((t2) => t2.life && (e2.events?.[se(t2.id)] ?? 0) > 0), Dn = (e2, t2) => `pw:${e2}:${nt(t2)}`, On = (e2, t2, n2) => e2.week ? Math.max(0, e2.week - (t2.events?.[Dn(e2.id, n2)] ?? 0)) : 1 / 0, kn = (e2) => !!e2.items?.length && !e2.week;
function An(e2, t2) {
  let n2 = !t2.includes(e2.id) && !e2.cardDays && !e2.life && !e2.items;
  return { ngoc: e2.ngoc + (n2 ? 0 : e2.bonus), khoa: n2 ? e2.ngoc : 0, first: n2 };
}
var jn = /* @__PURE__ */ new Map(), U = (e2) => {
  let t2 = jn.get(e2);
  return t2 === void 0 && jn.set(e2, t2 = Date.parse(`${e2.replace(` `, `T`)}:00Z`)), t2 - Je();
}, Mn = (e2) => T(e2).slice(0, 7), W = (e2) => new Date(e2 + Je()).getUTCDay(), Nn = (e2) => {
  let [, t2, n2] = T(e2).split(`-`);
  return `${n2}/${t2}`;
}, Pn = 0.15, Fn = 0.5;
function In(e2, t2, n2 = we() ?? null) {
  let i2 = r(t2, n2);
  if (n2 === null || Te(i2) <= 1) return 0;
  let a2 = Math.max(0, (i2 - 1) * 9 - e2) * Pn;
  return Math.min(3, a2 + Math.min(Fn, a2));
}
function Ln(e2, t2) {
  return e2.limit.per === `ever` || e2.vip || e2.stock || e2.event || e2.unlimited || e2.gv || e2.offer ? e2.limit.n : Math.ceil(e2.limit.n * (u[t2]?.shopMult ?? 1));
}
var G = [1, 1.5, 2, 3], Rn = (e2, t2) => Ln(e2, t2) * (e2.ramp ? Math.min(G.length, e2.ramp === true ? G.length : e2.ramp) : 1);
function zn(e2, t2, n2) {
  let r2 = Ln(e2, t2), i2 = e2.ramp ? Math.floor(n2 / r2) : 0, a2 = G[i2];
  return n2 >= Rn(e2, t2) || a2 === void 0 ? null : { price: Math.ceil(e2.price * a2), mult: a2, step: i2, end: (i2 + 1) * r2 };
}
var Bn = (e2) => {
  let t2 = D(S(e2)), n2 = /* @__PURE__ */ new Map();
  for (let e3 of Ae) !e3.retired && e3.tier <= t2 && e3.tier > (n2.get(e3.slot)?.tier ?? 0) && n2.set(e3.slot, e3);
  return ye.flatMap((e3) => n2.get(e3) ?? []);
}, Vn = (e2, t2) => {
  let n2 = b[e2]?.box;
  return n2?.unique && t2 ? Bn(t2).map((e3) => e3.slot) : n2?.slots ?? ye;
};
function Hn(e2, t2, n2) {
  let r2 = b[t2]?.box;
  if (!r2 || !Vn(t2, e2).includes(n2)) return null;
  if (r2.unique) {
    let t3 = Bn(e2).find((e3) => e3.slot === n2);
    return t3.perSect ? `${t3.id}_${e2.sect}` : t3.id;
  }
  let i2 = r2.tier ?? D(S(e2)), a2 = typeof r2.set == `string` ? r2.set : r2.set ? ne.find((e3) => e3.tier === i2)?.id : void 0;
  if (r2.set && !a2) return null;
  let o2 = a2 ? ve(a2, n2, e2.sect, i2) : n2 === `weapon` ? `wp_${e2.sect}_${i2}` : `${n2}_${i2}`;
  return b[o2]?.slot === n2 ? o2 : null;
}
function Un(e2, t2, n2) {
  if (b[t2]?.box?.tier) return null;
  let r2 = le[D(S(e2))];
  if (r2 === void 0) return null;
  let i2 = Hn({ ...e2, ...He(r2) }, t2, n2);
  return i2 ? { id: i2, at: r2 } : null;
}
function Wn(e2, t2, n2) {
  let r2 = b[Hn(e2, t2, n2) ?? ``], i2 = r2?.reqLevel ?? 0;
  return r2 && ((r2.tier ?? 0) < D(S(e2)) || He(i2).realm < e2.realm) ? { req: i2 } : null;
}
var Gn = (e2, t2, n2, r2) => e2.welfare?.offers?.find((e3) => e3.k === t2 && e3.until > n2 && (r2 === void 0 || (e3.e ?? Fe(t2, 1)?.id) === r2))?.until;
function Kn(e2, t2, n2, r2, i2 = O(t2) ? 2 : 3) {
  let a2 = e2.welfare, o2 = a2?.ofDay?.day === T(n2) ? a2.ofDay.k : [];
  if (Re.includes(t2) && a2?.ofOnce?.includes(Zn(t2, r2))) return `once`;
  if (o2.includes(t2)) return `today`;
  let s2 = K(t2);
  return s2 === `kp` ? null : o2.filter((e3) => K(e3) === s2).length >= i2 || s2 === `up` && (a2?.offers ?? []).filter((e3) => K(e3.k) === `up` && e3.until > n2).length >= i2 ? `day` : s2 === `up` && a2?.offers?.some((e3) => !O(e3.k) && e3.until > n2) ? `joy` : null;
}
var K = (e2) => O(e2) ? n[e2]?.kp ? `kp` : `up` : `joy`, qn = (e2, t2, n2, r2, i2) => !Kn(e2, t2, n2, r2, i2), Jn = (e2, t2) => st(e2.inventory, t2) + st(e2.bank?.items ?? [], t2), Yn = (e2, t2 = _) => t2.filter((t3) => t3.offer === e2 && t3.tier).sort((e3, t3) => e3.tier - t3.tier), Xn = (e2, t2) => Yn(e2).find((e3) => (t2[e3.id] ?? 0) < e3.limit.n), Zn = (e2, t2) => t2 && _.find((e3) => e3.id === t2)?.seg === 0 ? `${e2}.s0` : e2;
function Qn(e2, t2, n2, r2, i2 = {}) {
  if (!qn(e2, t2, n2, r2, i2.max)) return null;
  let a2 = e2.welfare ??= {}, o2 = T(n2), s2 = Re.includes(t2);
  a2.ofDay = { day: o2, k: [...(a2.ofDay?.day === o2 ? a2.ofDay : { day: o2, k: [] }).k, t2] }, s2 && (a2.ofOnce = [...a2.ofOnce ?? [], Zn(t2, r2)]);
  let c2 = n2 + (i2.ms ?? 36e5);
  return a2.offers = [...(a2.offers ?? []).filter((e3) => e3.until > n2 && e3.k !== t2), { k: t2, until: c2, ...r2 ? { e: r2 } : {} }], c2;
}
var $n = (e2, t2) => {
  let n2 = e2.welfare?.bt;
  return n2 && n2.until > t2 ? n2 : void 0;
}, er = (e2) => `pay:${e2}`, tr = (e2, t2) => e2.events[er(T(t2))] ?? 0, q = (e2) => T(C(e2) - (W(e2) + 6) % 7 * 864e5), nr = (e2) => q(e2 - 24192e5);
function rr(e2, t2) {
  let n2 = C(t2) - (W(t2) + 6) % 7 * 864e5;
  return Array.from({ length: 7 }, (t3, r2) => e2.events[er(T(n2 + r2 * 864e5))] ?? 0);
}
var ir = (e2, t2) => rr(e2, t2).filter((e3) => e3 >= Ue).length, ar = (e2, t2) => rr(e2, t2).reduce((e3, t3) => e3 + t3, 0), or = (e2) => `spend:${e2}`, sr = (e2, t2) => e2.events[or(q(t2))] ?? 0, cr = (e2) => [...Er(e2, `spend`).map((e3) => e3.id), or(q(e2))], lr = (e2, t2) => `sold:${e2}:${t2}`, ur = (e2) => [...cr(e2), ...new Set(j.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend` || e3.count === `evChest`)).flatMap((t2) => {
  let n2 = J(t2, e2);
  return (Number.isFinite(n2.to) ? [n2, J(t2, n2.to + 1)] : [n2]).filter((t3) => e2 >= t3.from - 6048e5 && e2 <= t3.to).map((e3) => lr(t2.id, t2.weekly ? e3.from : 0));
}))], dr = 6048e5;
function fr(e2, t2, n2) {
  let r2 = j.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend`)), i2 = (t3) => {
    let n3 = {}, i3 = (e3, t4) => {
      t4 > 0 && (n3[e3] = (n3[e3] ?? 0) + t4);
    };
    for (let n4 = e2.length - 1, a3 = t3; n4 >= 0 && a3 > 0; n4--) {
      let t4 = e2[n4], o3 = Math.min(a3, t4.ngoc + t4.phieu * 5), s3 = Math.min(o3, t4.ngoc);
      a3 -= o3;
      for (let e3 of cr(t4.at)) i3(e3, s3);
      for (let e3 of r2) {
        let n5 = J(e3, t4.at);
        n5.live && i3(lr(e3.id, e3.weekly ? n5.from : 0), e3.count === `festSpend` ? o3 : s3);
      }
    }
    return n3;
  }, a2 = (e3) => Object.entries(e3).every(([e4, t3]) => {
    let r3 = e4.startsWith(`spend:`) ? Ge : e4.startsWith(`sold:`) ? void 0 : M[e4]?.tiers, i3 = n2[e4] ?? 0, a3 = Math.max(0, ...(r3 ?? []).filter((e5) => e5.need <= i3).map((e5) => e5.need));
    return a3 === 0 || i3 - t3 >= a3;
  }), o2 = 0, s2 = Math.max(0, Math.floor(t2));
  for (; o2 < s2; ) {
    let e3 = Math.ceil((o2 + s2) / 2);
    a2(i2(e3)) ? o2 = e3 : s2 = e3 - 1;
  }
  return { ngoc: o2, back: i2(o2) };
}
var pr = (e2, t2) => e2 === `day` ? T(t2) : e2 === `week` ? nt(t2) : `ever`;
function mr(e2, t2) {
  if (e2 === `ever`) return 1 / 0;
  let n2 = C(t2) + 864e5;
  return e2 === `day` ? n2 : n2 + (7 - W(t2)) % 7 * 864e5;
}
function J(e2, t2) {
  const opening = we();
  if (Number.isFinite(opening) && t2 < opening) {
    const next = J_calendarOriginal(e2, opening);
    return { ...next, live: false, from: Math.max(opening, next.from) };
  }
  const s2 = globalThis.__tklTestActivityWindows?.["event:" + e2.id];
  const result = s2 && t2 >= s2.startsAt && t2 < s2.endsAt ? { live: true, from: s2.startsAt, to: s2.endsAt } : J_calendarOriginal(e2, t2);
  if (Number.isFinite(opening) && result.from < opening) return { ...result, live: result.live && result.to >= opening, from: opening };
  return result;
}
function J_calendarOriginal(e2, t2) {
  if (e2.off || !Be(e2)) return { live: false, from: 1 / 0, to: 1 / 0 };
  if (e2.open) {
    let n3 = hr(e2.open);
    return n3 ? { live: t2 >= n3.from && t2 <= n3.to, ...n3 } : { live: false, from: 1 / 0, to: 1 / 0 };
  }
  if (e2.weekly) {
    if (e2.rotate) {
      let n4 = gr(e2.rotate, t2), r4 = e2.rotate.every * Y, i3 = (t3) => e2.kind === `task` && (e2.rotate.span ?? 1) === 1 && xr(t3);
      if (!i3(n4.from)) return n4;
      for (let e3 = 1; e3 <= 60; e3++) if (!i3(n4.from + e3 * r4)) return { live: false, from: n4.from + e3 * r4, to: n4.to + e3 * r4 };
      return { live: false, from: 1 / 0, to: 1 / 0 };
    }
    let n3 = yr(e2.weekly, t2), r3 = e2.cycle;
    if (!r3) return n3;
    let i2 = (t3) => Sr(r3, t3) && !(e2.kind === `task` && xr(t3));
    if (i2(n3.from)) return n3;
    for (let e3 = 1; e3 <= 60; e3++) if (i2(n3.from + e3 * Y)) return { live: false, from: n3.from + e3 * Y, to: n3.to + e3 * Y };
    return { live: false, from: 1 / 0, to: 1 / 0 };
  }
  let n2 = U(e2.from), r2 = U(e2.to) + 59999;
  if (e2.kind === `topup` || e2.kind === `spend`) {
    let e3 = hr(et.open), t3 = e3 && C(e3.to) + 864e5;
    if (e3 && t3 && n2 < t3 && r2 >= e3.from) {
      let i2 = e3.from - n2, a2 = r2 - t3;
      if (i2 <= 0 && a2 < 0) return { live: false, from: 1 / 0, to: 1 / 0 };
      i2 > a2 ? r2 = e3.from - 1 : n2 = t3;
    }
  }
  return { live: t2 >= n2 && t2 <= r2, from: n2, to: r2 };
}
function hr(e2) {
  let t2 = we();
  if (t2 === void 0) return null;
  let n2 = C(t2), [r2, i2] = (e2.at ?? `22:00`).split(`:`).map(Number);
  return { from: Math.max(t2, n2 + (e2.from - 1) * 864e5), to: n2 + (e2.to - 1) * 864e5 + ((r2 ?? 22) * 60 + (i2 ?? 0)) * 6e4 - 1 };
}
var Y = 6048e5;
function gr(e2, t2) {
  let n2 = e2.every * Y, r2 = (e2.span ?? 1) * Y, i2 = U(`${e2.from} 00:00`) + e2.at * Y, a2 = i2 + Math.max(0, Math.floor((t2 - i2) / n2)) * n2;
  return t2 < a2 + r2 ? { live: t2 >= a2, from: a2, to: a2 + r2 - 1 } : { live: false, from: a2 + n2, to: a2 + n2 + r2 - 1 };
}
var _r = (e2) => !!e2.weekly && (e2.weekly.length < 7 || !!e2.rotate);
function vr(e2, t2, n2) {
  let r2 = (Z(e2).ev ??= {})[t2.id] ??= { got: 0 };
  return !t2.weekly || r2.r === n2 ? r2 : (t2.rotate && (r2.r !== void 0 && ((r2.n ?? 0) > 0 || r2.pass) && (r2.old = { r: r2.r, n: r2.n ?? 0, got: r2.got, ...r2.pass ? { pass: true, pg: r2.pg ?? 0 } : {} }), delete r2.pass, delete r2.pg, delete r2.ch, delete r2.last), r2.r = n2, r2.n = 0, r2.got = 0, r2);
}
function yr(e2, t2) {
  let n2 = new Set(e2), r2 = C(t2), i2 = (e3) => n2.has(((W(t2) + e3) % 7 + 7) % 7);
  if (i2(0)) {
    let e3 = 0, t3 = 0;
    for (; e3 > -7 && i2(e3 - 1); ) e3--;
    for (; t3 < 7 && i2(t3 + 1); ) t3++;
    return { live: true, from: r2 + e3 * 864e5, to: r2 + (t3 + 1) * 864e5 };
  }
  let a2 = 1;
  for (; a2 < 8 && !i2(a2); ) a2++;
  let o2 = a2;
  for (; o2 < a2 + 7 && i2(o2 + 1); ) o2++;
  return { live: false, from: r2 + a2 * 864e5, to: r2 + (o2 + 1) * 864e5 };
}
var br = `2026-11-09 00:00`, xr = (e2) => j.some((t2) => {
  if (t2.kind !== `spend` || t2.weekly || ze(t2) || o.has(t2.id)) return false;
  let n2 = J(t2, e2);
  return n2.from < e2 + Y && n2.to > e2;
});
function Sr(e2, t2) {
  let n2 = Math.floor((t2 - U(br)) / Y);
  if (n2 < 0 || !e2.at.includes(n2 % e2.n)) return false;
  let r2 = we();
  return r2 === void 0 || t2 >= C(r2) + 12096e5;
}
function Cr(e2, t2) {
  if (!e2.weekly) {
    let n2 = J(e2, t2);
    return n2.to < t2 ? n2 : void 0;
  }
  for (let n2 = 0; n2 <= 8; n2++) {
    let r2 = J(e2, t2 - n2 * 864e5);
    if (r2.live && r2.to < t2) return r2;
  }
}
function wr(e2, t2, n2, r2) {
  let i2 = j.find((e3) => e3.kind === `rank` && e3.count === `powerUp` && J(e3, r2).live);
  if (!i2) return 0;
  let a2 = J(i2, r2).from, o2 = e2.welfare ??= {}, s2 = Math.max(o2.pw?.r === a2 ? o2.pw.v : t2, t2);
  return o2.pw = { r: a2, v: Math.max(s2, n2) }, Math.max(0, Math.floor(n2 - s2));
}
var Tr = (e2, t2) => {
  let n2 = M[e2];
  return !!n2 && J(n2, t2).live;
}, Er = (e2, t2) => j.filter((n2) => (!t2 || n2.kind === t2) && J(n2, e2).live), Dr = 864e5, Or = /* @__PURE__ */ new Map(), kr = (e2, t2) => {
  Or.set(e2, t2);
}, Ar = (e2) => Or.get(e2), jr = (e2, t2) => e2 * Math.max(1, t2);
function Mr(e2, t2) {
  e2.off && (e2 = { ...e2, off: void 0 });
  let n2 = J(e2, t2);
  if (t2 >= n2.from) return t2 <= n2.to + 864e5 ? n2 : null;
  if (!e2.weekly) return null;
  let r2 = J(e2, t2 - Dr);
  return r2.live && t2 <= r2.to + 864e5 ? r2 : null;
}
function Nr(e2, t2, n2) {
  let r2 = e2.welfare?.ev?.[t2.id];
  if (!_r(t2) || !r2 || t2.kind === `topup` || t2.kind === `spend`) return r2;
  let i2 = Mr(t2, n2) ?? J(t2, n2);
  return r2.r === i2.from ? r2 : void 0;
}
function Pr(e2, t2, n2) {
  let r2 = T(n2);
  e2.evDay?.day !== r2 && (e2.evDay = { day: r2, n: 0 });
  let i2 = Math.max(0, Math.min(t2, 100 - e2.evDay.n));
  return e2.evDay.n += i2, i2;
}
function Fr(e2) {
  let t2 = 1, n2 = 1, r2 = 1;
  for (let i2 of Er(e2, `boost`)) t2 += (i2.mult?.tuVi ?? 1) - 1, n2 *= i2.mult?.linhThach ?? 1, r2 *= i2.mult?.drop ?? 1;
  return { tuVi: Math.min(2, t2), linhThach: Math.min(2, n2), drop: Math.min(2, r2) };
}
var Ir = (e2, t2) => 1 + e2 + (Fr(t2).tuVi - 1);
function Lr(e2, t2) {
  return e2.rank?.top.find((e3) => t2 <= e3.upTo)?.reward;
}
var Rr = (e2) => e2.rank?.top.at(-1)?.upTo ?? 0, zr = (e2, t2) => !e2.event || Tr(e2.event, t2), Br, Vr = (e2) => (Br ??= Object.fromEntries([[Qe, [`kinhVan`, `vanPhapBiTich`, `hoanPhapDan`]], [15, [`kiemTinh`, `onKiemThach`]], [18, [`thongMachDan`, `thongMachDanTot`, `tayMachDan`]], [24, [`yeuHuyet`, `tayPhachDan`, `hoanTheDan`]], [36, [`honTinh`, `thanThuAn`, `hoanTuongDan`]], [54, [`luanVanThach`, `tayLuanThach`, `boiLuanDan`]]].flatMap(([e3, t2]) => t2.map((t3) => [t3, e3]))))[e2] ?? 0, Hr = (e2) => e2.lv ?? (e2.give.items?.length === 1 ? Vr(e2.give.items[0].id) : 0), Ur = (e2) => `${e2}@dip`, Wr = (e2, t2) => Math.max(0, Math.min(e2.limit.n - (t2[e2.id] ?? 0), (e2.chest?.cap ?? 1 / 0) - (t2[Ur(e2.id)] ?? 0))), X = (e2, t2) => (e2 ?? 0) >> t2 & 1, Gr = (e2, t2) => !!X(e2.welfare?.firstGot, t2) || t2 === 0 && !!e2.welfare?.first, Kr = (e2) => ue.every((t2, n2) => Gr(e2, n2)), Z = (e2) => e2.welfare ??= {}, qr = { level: { open: 0, now: (e2) => S(e2) }, pet: { open: 9, now: (e2) => ct(e2) }, sword: { open: 15, now: (e2) => e2.sword?.lv ?? 0 }, km: { open: 18, now: (e2) => rt(e2.tuLuyen?.km) }, lt: { open: 24, now: (e2) => e2.tuLuyen?.lt?.s ?? 0 }, nt: { open: 36, now: (e2) => e2.tuLuyen?.nt?.lv ?? 0 }, dv: { open: 63, now: (e2) => e2.dv?.lv ?? 0 }, dvHi: { open: 72, now: (e2) => e2.dv?.lv ?? 0 }, dqVi: { open: 90, now: (e2) => e2.dq?.vi ?? 0 }, lk: { open: 72, now: (e2) => e2.lk?.n ?? 0 }, lkt: { open: 72, now: (e2) => e2.lk?.tl ?? 0 }, ttSao: { open: 81, now: (e2) => z(e2.tt) }, ttLuc: { open: 81, now: (e2) => e2.tt?.luc ?? 0 }, ml: { open: 54, now: (e2) => e2.ml?.lv ?? 0 } }, Jr = (e2) => Object.hasOwn(i, e2) ? i[e2] : void 0, Yr = (e2) => (e2.give.items ?? []).some((e3) => e3.id === `quanTinhLenh`) || !!e2.fund && !!Jr(e2.id)?.tiers.some((e3) => e3.reward.items?.some((e4) => e4.id === `quanTinhLenh`)), Xr = (e2, t2) => qr[i[t2].metric].now(e2), Zr = (e2) => qr[i[e2].metric].open, Qr = (e2) => Object.keys(i).filter((t2) => e2 >= Zr(t2)), $r = (e2, t2) => t2 === `quyTruongThanh` ? !!e2.welfare?.fund : Object.hasOwn(e2.welfare?.funds ?? {}, t2), ei = (e2, t2) => (t2 === `quyTruongThanh` ? e2.welfare?.fundGot : e2.welfare?.funds?.[t2]) ?? 0;
function ti(e2, t2) {
  let n2 = Z(e2);
  t2 === `quyTruongThanh` ? n2.fund = true : (n2.funds ??= {})[t2] ??= 0;
}
function ni(e2, t2, n2) {
  let r2 = Z(e2);
  t2 === `quyTruongThanh` ? r2.fundGot = (r2.fundGot ?? 0) | 1 << n2 : (r2.funds ??= {})[t2] = (r2.funds[t2] ?? 0) | 1 << n2;
}
var ri = (e2, t2 = i[e2].tiers) => Math.round(t2.reduce((e3, t3) => e3 + (t3.reward.khoa ?? 0) + (t3.reward.items ?? []).reduce((e4, t4) => {
  let n2 = H(t4.id);
  return e4 + (Number.isFinite(n2) ? n2 : 0) * t4.qty;
}, 0), 0)), ii = (e2) => gn(je({ phieu: e2 }));
function ai(e2, t2) {
  let n2 = Z(e2), r2 = T(t2), i2 = ui(e2, n2, t2), a2 = n2.login ??= { n: 0, last: ``, got: 0 };
  a2.last !== r2 && a2.n < Ie.length && (a2.n++, a2.last = r2, i2 = true);
  for (let e3 of Er(t2, `login`)) {
    let a3 = (n2.ev ??= {})[e3.id] ??= { got: 0 }, o2 = _r(e3) ? J(e3, t2).from : void 0;
    o2 !== void 0 && a3.r === void 0 ? (a3.r = o2, i2 = true) : o2 !== void 0 && a3.r !== o2 && (a3.r = o2, a3.n = 0, a3.got = 0, delete a3.last, i2 = true), a3.last !== r2 && (a3.n ?? 0) < (e3.tiers?.length ?? 0) && (a3.n = (a3.n ?? 0) + 1, a3.last = r2, i2 = true);
  }
  return i2;
}
function oi(e2) {
  return [e2.online?.day, e2.act?.day, e2.sign?.last, e2.login?.last, e2.back?.last].reduce((e3, t2) => t2 && t2 > e3 ? t2 : e3, ``);
}
var si = (e2, t2) => {
  let n2 = e2.welfare?.back;
  return !!n2 && t2 - n2.at < 864e6;
}, ci = (e2) => (e2?.owe ?? 0) | (e2?.long ? l.reduce((t2, n2, r2) => (e2.pts ?? 0) >= n2 && !X(e2.cg, r2) ? t2 | 1 << r2 : t2, 0) : 0), li = (e2, t2) => !!e2.welfare?.back?.long && si(e2, t2);
function ui(e2, t2, n2) {
  let r2 = T(n2), i2 = oi(t2), a2 = false, o2 = i2 ? Math.round((Date.parse(r2) - Date.parse(i2)) / 864e5) : 0;
  if (o2 >= 7 && S(e2) >= 20 && !(t2.back && n2 - t2.back.at < 5184e6)) {
    let e3 = ci(t2.back);
    t2.back = { at: n2, away: o2, n: 0, last: ``, got: 0, ...o2 >= 14 ? { long: true, pts: 0, cg: 0 } : {}, ...e3 ? { owe: e3 } : {} }, a2 = true;
  }
  let s2 = t2.back;
  return s2 && n2 - s2.at < 864e6 && s2.last !== r2 && s2.n < ee.length && (s2.n++, s2.last = r2, a2 = true), a2;
}
function di(e2, t2, n2) {
  let r2 = Z(e2), i2 = T(n2);
  r2.online?.day !== i2 && (r2.online = { day: i2, min: 0, got: 0 }), r2.online.min += t2, fi(e2, `online`, t2, n2);
}
function fi(e2, t2, n2, r2) {
  if (!(n2 > 0)) return false;
  let i2 = _i(e2, t2, n2, r2), a2 = Object.hasOwn(pe, t2) ? pe[t2] : void 0;
  if (!a2) return i2;
  let o2 = Z(e2), s2 = T(r2);
  o2.act?.day !== s2 && (o2.act = { day: s2, n: {}, got: 0 });
  let c2 = o2.act.n[a2.key] ?? 0;
  if (c2 >= a2.need) return i2;
  if (o2.act.n[a2.key] = Math.min(a2.need, c2 + n2), o2.act.n[a2.key] >= a2.need) {
    _i(e2, `points`, a2.points, r2), li(e2, r2) && (o2.back.pts = (o2.back.pts ?? 0) + a2.points);
    let t3 = e2.tuLuyen ??= {};
    t3.cn = (t3.cn ?? 0) + a2.points * 2;
  }
  return true;
}
var pi = 0.8, mi = `2026-11-03 00:00`, hi = /* @__PURE__ */ new Set([`points`, `spend`, `festSpend`, `evChest`, `boiLinh`, `onKiem`, `boiLuan`, `thuDraw`, `kdDraw`, `cosStar`, `lkTuy`, `ttTuy`]);
function gi(e2, t2, n2 = J(e2, t2).from) {
  let r2 = e2.tiers?.at(-1)?.need;
  if (e2.kind !== `task` || !e2.count || !r2 || e2.premium?.length || e2.id === `vanThuThanThu` || hi.has(e2.count) || e2.from && e2.from < mi) return 1 / 0;
  let i2 = e2.rotate ? (e2.rotate.span ?? 1) * 7 : e2.weekly ? e2.weekly.length : e2.open ? e2.open.to - e2.open.from + 1 : Math.max(1, Math.round((U(e2.to) - U(e2.from)) / 864e5)), a2 = Math.round((C(t2) - C(n2)) / 864e5) + 1;
  return Math.min(r2, Math.max(1, Math.floor(r2 * a2 / (pi * i2))));
}
function _i(e2, t2, n2, r2) {
  let i2 = false, a2 = tt(e2, T(r2)), o2 = a2.keys.indexOf(t2);
  o2 >= 0 && a2.n[o2] < $e(t2) && (a2.n[o2] = Math.min($e(t2), a2.n[o2] + n2), e2.guildTask = a2, i2 = true);
  for (let a3 of j) {
    if (a3.kind !== `task` && a3.kind !== `rank`) continue;
    let o3 = a3.challenges?.findIndex((e3) => e3.key === t2) ?? -1;
    if (a3.count !== t2 && o3 < 0) continue;
    let s2 = J(a3, r2);
    if (!s2.live) continue;
    let c2 = vr(e2, a3, s2.from);
    if (a3.count === t2) {
      let e3 = a3.premium?.length && t2 === `points` ? n2 * yi : n2, i3 = gi(a3, r2, s2.from);
      i3 < 1 / 0 && (e3 = Math.min(e3, Math.max(0, i3 - (c2.n ?? 0)))), c2.n = (c2.n ?? 0) + e3;
    }
    if (o3 >= 0) for (let [e3, r3] of a3.challenges.entries()) {
      if (r3.key !== t2) continue;
      let i3 = c2.ch ??= a3.challenges.map(() => 0), o4 = i3[e3] ?? 0;
      i3[e3] = Math.min(r3.need, o4 + n2), o4 < r3.need && i3[e3] >= r3.need && (c2.n = Math.min(a3.tiers?.at(-1)?.need ?? 1 / 0, (c2.n ?? 0) + r3.pts));
    }
    if (a3.id === `vanThuThanThu`) {
      for (let [t3, n3] of (a3.tiers ?? []).entries()) if ((c2.n ?? 0) >= n3.need && !X(c2.got, t3)) {
        let r3 = (n3.reward.items ?? []).filter((e3) => e3.id === Ke).reduce((e3, t4) => e3 + t4.qty, 0), i3 = e2.pets ??= { list: [] };
        i3.divineOwed = (i3.divineOwed ?? 0) + r3, c2.got |= 1 << t3;
      }
    }
    c2.at = r2, i2 = true;
  }
  return i2;
}
function vi(e2, t2, n2, r2) {
  let i2 = false;
  if (!(n2 > 0)) return false;
  for (let a2 of j) {
    if (a2.kind !== `task` && a2.kind !== `rank` || a2.count !== t2) continue;
    let o2 = J(a2, r2), s2 = e2.welfare?.ev?.[a2.id];
    !o2.live || !s2?.n || a2.weekly && s2.r !== o2.from || (s2.n = Math.max(0, s2.n - n2), i2 = true);
  }
  return i2;
}
var yi = 0.8, bi = (e2) => j.find((t2) => t2.kind === `task` && t2.premium?.length && J(t2, e2).live), xi = (e2, t2, n2) => Math.max(0, (t2.tiers?.at(-1)?.need ?? 0) - ((n2 === void 0 ? e2.welfare?.ev?.[t2.id] : Nr(e2, t2, n2))?.n ?? 0));
function Si(e2, t2, n2, r2) {
  let i2 = vr(e2, t2, J(t2, r2).from);
  i2.n = Math.min(t2.tiers?.at(-1)?.need ?? 0, (i2.n ?? 0) + n2), i2.at = r2;
}
function Ci(e2, t2) {
  let n2 = e2.welfare?.act;
  return !n2 || n2.day !== T(t2) ? 0 : ie.reduce((e3, t3) => e3 + ((n2.n[t3.key] ?? 0) >= t3.need ? t3.points : 0), 0);
}
function wi(e2, t2) {
  let n2 = Ci(e2, t2), r2 = he.filter((e3) => n2 >= e3).length, i2 = e2.welfare?.wheel, a2 = i2?.day === T(t2) ? i2.used : 0;
  return { earned: r2, left: Math.max(0, r2 - a2) };
}
var Ti = (e2) => 60 - (e2.welfare?.wheel?.pity ?? 0);
function Ei(e2, t2) {
  let n2 = k.length - 1;
  if (Ti(e2) <= 1) return n2;
  let r2 = t2() * k.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 = 0; e3 < k.length; e3++) if (r2 -= k[e3].w, r2 < 0) return e3;
  return n2;
}
function Di(e2, t2, n2) {
  let r2 = Z(e2), i2 = T(n2), a2 = r2.wheel;
  r2.wheel = { day: i2, used: (a2?.day === i2 ? a2.used : 0) + 1, pity: t2 === k.length - 1 ? 0 : (a2?.pity ?? 0) + 1 };
}
var Oi = [`sign`, `signBox`, `login7`, `online`, `level`, `card`, `life`, `vip`, `first`, `vipGift`, `act`, `event`, `fund`, `payDay`, `payWeek`, `payTotal`, `spendWeek`, `back`, `backCatch`], Q = (e2, t2) => ({ err: t2 ? { k: `msg.liveops.no.${e2}`, p: t2 } : { k: `msg.liveops.no.${e2}` } }), $ = (e2, t2) => t2 !== void 0 && Number.isInteger(t2) && t2 >= 0 && t2 < e2.length ? e2[t2] : void 0;
function ki(e2, t2, n2, r2) {
  let i2 = e2.welfare ?? {}, a2 = T(n2);
  if ((t2.phieu < 0 || t2.ngoc < 0) && (r2.k === `card` || r2.k === `life` || r2.k === `fund` || r2.k === `payDay` || r2.k === `payWeek` || r2.k === `payTotal` || r2.k === `spendWeek` || r2.k === `event` && r2.ev && (M[r2.ev]?.kind === `topup` || M[r2.ev]?.kind === `spend` || M[r2.ev]?.count === `festSpend` || M[r2.ev]?.count === `evChest`))) return Q(`refunded`);
  switch (r2.k) {
    case `sign`: {
      let e3 = Mn(n2), t3 = i2.sign?.month === e3 ? i2.sign : { month: e3, n: 0, last: ``, box: 0 };
      return t3.last === a2 ? Q(`signedToday`) : { err: null, reward: be[Math.min(t3.n, be.length - 1)], label: { k: `msg.liveops.label.sign`, p: { n: t3.n + 1 } }, mark: (r3) => {
        Z(r3).sign = { month: e3, n: t3.n + 1, last: a2, box: t3.box }, fi(r3, `sign`, 1, n2);
      } };
    }
    case `signBox`: {
      let e3 = $(De, r2.i), t3 = i2.sign;
      return e3 ? !t3 || t3.month !== Mn(n2) || t3.n < e3.need ? Q(`signNeed`, { n: e3.need }) : X(t3.box, r2.i) ? Q(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.signBox`, p: { n: e3.need } }, mark: (e4) => {
        Z(e4).sign.box |= 1 << r2.i;
      } } : Q(`noBox`);
    }
    case `login7`: {
      let e3 = $(Ie, r2.i), t3 = i2.login;
      return e3 ? (t3?.n ?? 0) <= r2.i ? Q(`loginNeed`, { n: r2.i + 1 }) : X(t3?.got, r2.i) ? Q(`got`) : { err: null, reward: e3, label: { k: `msg.liveops.label.login`, p: { n: r2.i + 1 } }, mark: (e4) => {
        Z(e4).login.got |= 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `online`: {
      let e3 = $(Me, r2.i), t3 = i2.online?.day === a2 ? i2.online : void 0;
      return e3 ? (t3?.min ?? 0) < e3.min ? Q(`onlineNeed`, { min: e3.min }) : X(t3?.got, r2.i) ? Q(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.online`, p: { min: e3.min } }, mark: (e4) => {
        Z(e4).online.got |= 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `level`: {
      let t3 = $(ke, r2.i);
      return t3 ? S(e2) < t3.level ? Q(`realmLow`) : X(i2.level, r2.i) ? Q(`got`) : { err: null, reward: Mi(e2, r2.i), label: { k: `msg.liveops.label.level` }, mark: (e3) => {
        let t4 = Z(e3);
        t4.level = (t4.level ?? 0) | 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `card`:
      return t2.cardUntil <= n2 ? Q(`noCard`) : i2.card === a2 ? Q(`gotToday`) : { err: null, reward: { khoa: 100 }, label: { k: `msg.liveops.label.card` }, mark: (e3) => {
        Z(e3).card = a2;
      } };
    case `life`:
      return En(t2) ? i2.life === a2 ? Q(`gotToday`) : { err: null, reward: { khoa: 50 }, label: { k: `msg.liveops.label.life` }, mark: (e3) => {
        Z(e3).life = a2;
      } } : Q(`noLife`);
    case `vip`: {
      let e3 = V(t2.topupVnd);
      return e3 < 1 ? Q(`vipNeed`, { n: 1 }) : i2.vip === a2 ? Q(`gotToday`) : { err: null, reward: u[e3].daily, label: { k: `msg.liveops.label.vip`, p: { n: e3 } }, mark: (e4) => {
        Z(e4).vip = a2;
      } };
    }
    case `first`: {
      let i3 = $(ue, r2.i);
      return i3 ? Gr(e2, r2.i) ? Q(`got`) : t2.topupN < 1 ? Q(`firstTopup`) : t2.topupVnd < i3.need ? Q(`firstNeed`, { n: { $num: _n(i3.need) } }) : we() !== void 0 && Ve(n2) < i3.day ? Q(`serverDay`, { n: i3.day }) : { err: null, reward: i3.reward, label: { k: `msg.liveops.label.first`, p: { n: i3.day } }, mark: (e3) => {
        let t3 = Z(e3);
        t3.firstGot = (t3.firstGot ?? 0) | 1 << r2.i, r2.i === 0 && (t3.first = true);
      } } : Q(`noTier`);
    }
    case `vipGift`: {
      let e3 = $(u, r2.i);
      return !e3 || r2.i === 0 ? Q(`noTier`) : V(t2.topupVnd) < r2.i ? Q(`vipNeed`, { n: r2.i }) : X(i2.vipGift, r2.i) ? Q(`got`) : { err: null, reward: e3.gift, label: { k: `msg.liveops.label.vipGift`, p: { n: r2.i } }, mark: (e4) => {
        let t3 = Z(e4);
        t3.vipGift = (t3.vipGift ?? 0) | 1 << r2.i;
      } };
    }
    case `fund`: {
      let t3 = r2.ev ?? `quyTruongThanh`, n3 = Jr(t3), i3 = n3 && $(n3.tiers, r2.i);
      return !n3 || !i3 ? Q(`noTier`) : $r(e2, t3) ? Xr(e2, t3) < i3.need ? Q(n3.metric === `level` ? `realmLow` : `notYet`) : X(ei(e2, t3), r2.i) ? Q(`got`) : { err: null, reward: i3.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `shop`, id: t3 } } }, mark: (e3) => ni(e3, t3, r2.i) } : Q(`buyFund`, { name: { $: `shop`, id: t3 } });
    }
    case `payDay`:
      return tr(t2, n2) < 2e4 ? Q(`payDayNeed`, { n: { $num: gn(Ue) } }) : i2.payDay === a2 ? Q(`gotToday`) : { err: null, reward: ae(a2), label: { k: `msg.liveops.label.payDay` }, mark: (e3) => {
        Z(e3).payDay = a2;
      } };
    case `payWeek`: {
      let e3 = $(Le, r2.i), a3 = q(n2), o2 = i2.payWeek?.wk === a3 ? i2.payWeek.got : 0;
      return e3 ? ir(t2, n2) < e3.days ? Q(`payWeekNeed`, { n: e3.days }) : X(o2, r2.i) ? Q(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payWeek`, p: { n: e3.days } }, mark: (e4) => {
        Z(e4).payWeek = { wk: a3, got: o2 | 1 << r2.i };
      } } : Q(`noBox`);
    }
    case `payTotal`: {
      let e3 = $(Ee, r2.i), a3 = q(n2), o2 = i2.payTotal?.wk === a3 ? i2.payTotal.got : 0;
      return e3 ? ar(t2, n2) < e3.need ? Q(`payTotalNeed`) : X(o2, r2.i) ? Q(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payTotal` }, mark: (e4) => {
        Z(e4).payTotal = { wk: a3, got: o2 | 1 << r2.i };
      } } : Q(`noTier`);
    }
    case `back`: {
      let t3 = $(ee, r2.i), a3 = i2.back;
      return t3 ? !a3 || !si(e2, n2) ? Q(`backExpired`) : a3.n <= r2.i ? Q(`loginNeed`, { n: r2.i + 1 }) : X(a3.got, r2.i) ? Q(`got`) : { err: null, reward: t3, label: { k: `msg.liveops.label.back`, p: { n: r2.i + 1 } }, mark: (e3) => {
        Z(e3).back.got |= 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `backCatch`: {
      let t3 = $(l, r2.i), a3 = m(S(e2), r2.i ?? -1), o2 = i2.back;
      return t3 === void 0 || !a3 ? Q(`noGift`) : !o2?.long || !si(e2, n2) ? Q(`backExpired`) : (o2.pts ?? 0) < t3 ? Q(`backCatchNeed`, { n: t3 }) : X(o2.cg, r2.i) ? Q(`got`) : { err: null, reward: a3, label: { k: `msg.liveops.label.backCatch`, p: { n: t3 } }, mark: (e3) => {
        Z(e3).back.cg = (Z(e3).back.cg ?? 0) | 1 << r2.i;
      } };
    }
    case `spendWeek`: {
      let e3 = $(Ge, r2.i), a3 = q(n2), o2 = i2.spendWk?.wk === a3 ? i2.spendWk.got : 0;
      return e3 ? sr(t2, n2) < e3.need ? Q(`spendNeed`) : X(o2, r2.i) ? Q(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.spendWeek` }, mark: (e4) => {
        Z(e4).spendWk = { wk: a3, got: o2 | 1 << r2.i };
      } } : Q(`noTier`);
    }
    case `act`: {
      let t3 = $(Ze, r2.i);
      return t3 ? Ci(e2, n2) < t3.need ? Q(`actNeed`, { n: t3.need }) : X(i2.act?.got, r2.i) ? Q(`boxOpened`) : { err: null, reward: Ni(e2, r2.i), label: { k: `msg.liveops.label.act`, p: { n: t3.need } }, mark: (e3) => {
        Z(e3).act.got |= 1 << r2.i;
      } } : Q(`noBox`);
    }
    case `event`: {
      let i3 = r2.ev && Object.hasOwn(M, r2.ev) ? M[r2.ev] : void 0, a3 = i3 && $((r2.p ? i3.premium : i3.tiers) ?? [], r2.i);
      if (!i3 || !a3) return Q(`noGift`);
      if (!Mr(i3, n2)) return { err: { k: `msg.liveops.eventClosed` } };
      let o2 = Nr(e2, i3, n2);
      if (r2.p && !o2?.pass) return Q(`passNeed`);
      let s2 = i3.kind === `login` || i3.kind === `task` ? o2?.n ?? 0 : t2.events[i3.id] ?? 0, c2 = i3.pool && Ar(i3.id);
      return (i3.pool ? s2 < i3.pool.min || !c2 || c2.sum < jr(a3.need, c2.heads) : s2 < a3.need) ? Q(`notYet`) : X(r2.p ? o2?.pg : o2?.got, r2.i) ? Q(`got`) : { err: null, reward: a3.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: i3.id } } }, mark: (e3) => {
        let t3 = (Z(e3).ev ??= {})[i3.id] ??= { got: 0 };
        r2.p ? t3.pg = (t3.pg ?? 0) | 1 << r2.i : t3.got |= 1 << r2.i;
      } };
    }
  }
}
function Ai(e2, t2) {
  let n2 = { titles: [], cos: [] }, r2 = V(t2.topupVnd), i2 = e2.titles?.own ?? [];
  for (let t3 = 1; t3 <= r2 && t3 < u.length; t3++) if (X(e2.welfare?.vipGift, t3)) for (let r3 of u[t3].gift.items ?? []) {
    if (e2.inventory.some((e3) => e3.id === r3.id)) continue;
    let t4 = b[r3.id]?.use?.title, a2 = Xe(r3.id);
    t4 && !i2.includes(t4) ? n2.titles.push(t4) : a2 && Pt(e2, E[a2]) && !I(e2, a2) && n2.cos.push(a2);
  }
  return n2;
}
function ji(e2, t2, n2) {
  let r2 = [], a2 = (i2) => {
    ki(e2, t2, n2, i2).err === null && r2.push(i2);
  };
  a2({ k: `sign` }), De.forEach((e3, t3) => a2({ k: `signBox`, i: t3 })), Ie.forEach((e3, t3) => a2({ k: `login7`, i: t3 })), Me.forEach((e3, t3) => a2({ k: `online`, i: t3 })), ke.forEach((e3, t3) => a2({ k: `level`, i: t3 }));
  for (let e3 of [`card`, `life`, `vip`]) a2({ k: e3 });
  ue.forEach((e3, t3) => a2({ k: `first`, i: t3 }));
  for (let e3 = 1; e3 < u.length; e3++) a2({ k: `vipGift`, i: e3 });
  for (let [e3, t3] of Object.entries(i)) t3.tiers.forEach((t4, n3) => a2({ k: `fund`, ev: e3, i: n3 }));
  a2({ k: `payDay` }), Le.forEach((e3, t3) => a2({ k: `payWeek`, i: t3 })), Ee.forEach((e3, t3) => a2({ k: `payTotal`, i: t3 })), Ge.forEach((e3, t3) => a2({ k: `spendWeek`, i: t3 })), ee.forEach((e3, t3) => a2({ k: `back`, i: t3 })), l.forEach((e3, t3) => a2({ k: `backCatch`, i: t3 })), Ze.forEach((e3, t3) => a2({ k: `act`, i: t3 }));
  for (let e3 of j) (e3.tiers ?? []).forEach((t3, n3) => a2({ k: `event`, ev: e3.id, i: n3 })), (e3.premium ?? []).forEach((t3, n3) => a2({ k: `event`, ev: e3.id, i: n3, p: 1 }));
  return r2;
}
function Mi(t2, n2) {
  let r2 = ke[n2];
  return r2 && (r2.phach ? Pi([r2.reward, { items: [{ id: at(e(t2.root)), qty: r2.phach }] }]) : r2.reward);
}
function Ni(e2, t2) {
  let n2 = Ze[t2];
  return n2 && (n2.gv && e2.gv ? Pi([n2.reward, n2.gv]) : n2.reward);
}
function Pi(e2) {
  let t2 = {};
  for (let n2 of e2) {
    n2.khoa && (t2.khoa = (t2.khoa ?? 0) + n2.khoa), n2.linhThach && (t2.linhThach = (t2.linhThach ?? 0) + n2.linhThach);
    for (let e3 of n2.items ?? []) {
      let n3 = (t2.items ??= []).find((t3) => t3.id === e3.id);
      n3 ? n3.qty += e3.qty : t2.items.push({ ...e3 });
    }
  }
  return t2;
}
function Fi(e2, t2, n2) {
  let r2 = e2.welfare ?? {}, i2 = T(n2 - 864e5), a2 = q(n2 - 6048e5), o2 = [], s2 = [];
  if ((r2.paySwept ?? ``) < i2) {
    let e3 = [r2.payDay ?? ``, r2.paySwept ?? ``, nr(n2)].reduce((e4, t3) => e4 > t3 ? e4 : t3);
    for (let [n3, a3] of Object.entries(t2.events)) {
      let t3 = n3.startsWith(`pay:`) ? n3.slice(4) : ``;
      t3 && t3 <= i2 && t3 >= e3 && t3 !== r2.payDay && t3 !== r2.paySwept && a3 >= 2e4 && o2.push({ label: { k: `msg.liveops.label.payDay` }, reward: ae(t3) });
    }
    s2.push((e4) => {
      Z(e4).paySwept = i2;
    });
  }
  if ((r2.payWkSwept ?? ``) < a2) {
    let i3 = C(n2) - (W(n2) + 6) % 7 * 864e5, c3 = nr(n2);
    for (let n3 = 4; n3 >= 1; n3--) {
      let a3 = i3 - (n3 - 1) * 7 * 864e5 - 1, s3 = q(a3);
      if (!(s3 < c3 || s3 <= (r2.payWkSwept ?? ``))) for (let [n4, i4] of [[`payWeek`, Le], [`payTotal`, Ee], [`spendWeek`, Ge]]) {
        let c4 = n4 === `spendWeek` ? r2.spendWk : r2[n4];
        c4 && s3 < c4.wk || i4.forEach((r3, i5) => {
          let s4 = ki(e2, t2, a3, { k: n4, i: i5 });
          s4.err === null && o2.push({ label: s4.label, reward: s4.reward });
        });
      }
    }
    s2.push((e3) => {
      Z(e3).payWkSwept = a2;
    });
  }
  for (let t3 of j) {
    if (!t3.rotate || !t3.tiers) continue;
    let r3 = e2.welfare?.ev?.[t3.id], i3 = (t3.rotate.span ?? 1) * Y;
    for (let [e3, a3] of [[`old`, r3?.old], [`cur`, r3]]) {
      if (!a3 || a3.r === void 0 || n2 <= a3.r + i3 - 1 + 864e5) continue;
      let r4 = 0, c3 = 0;
      t3.tiers.forEach((e4, n3) => {
        (a3.n ?? 0) >= e4.need && !X(a3.got, n3) && (o2.push({ label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: t3.id } } }, reward: e4.reward }), r4 |= 1 << n3);
      }), a3.pass && (t3.premium ?? []).forEach((e4, n3) => {
        (a3.n ?? 0) >= e4.need && !X(a3.pg, n3) && (o2.push({ label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: t3.id } } }, reward: e4.reward }), c3 |= 1 << n3);
      }), s2.push((n3) => {
        let i4 = n3.welfare?.ev?.[t3.id];
        i4 && (e3 === `old` ? delete i4.old : (i4.got |= r4, i4.pg = (i4.pg ?? 0) | c3, i4.n = 0, delete i4.r));
      });
    }
  }
  {
    let t3 = r2.back, i3 = (t3 && n2 - t3.at >= 864e6 ? ci(t3) : 0) | (t3?.owe ?? 0);
    i3 && (l.forEach((t4, n3) => {
      let r3 = X(i3, n3) ? m(S(e2), n3) : void 0;
      r3 && o2.push({ label: { k: `msg.liveops.label.backCatch`, p: { n: t4 } }, reward: r3 });
    }), s2.push((e3) => {
      let t4 = e3.welfare?.back;
      t4 && (n2 - t4.at >= 864e6 && t4.long && (t4.cg = (t4.cg ?? 0) | i3), delete t4.owe);
    }));
  }
  for (let r3 of j) {
    if (r3.weekly || !(r3.tiers || r3.premium)) continue;
    let i3 = J(r3.off ? { ...r3, off: void 0 } : r3, n2);
    if (!(n2 <= i3.to + 864e5)) for (let [n3, a3] of [[0, r3.tiers], [1, r3.premium]]) (a3 ?? []).forEach((a4, c3) => {
      let l2 = ki(e2, t2, i3.to, { k: `event`, ev: r3.id, i: c3, ...n3 ? { p: 1 } : {} });
      l2.err === null && (o2.push({ label: l2.label, reward: l2.reward }), s2.push(l2.mark));
    });
  }
  if (!s2.length) return null;
  let c2 = (e3) => s2.forEach((t3) => t3(e3));
  if (!o2.length) return { label: { $list: [] }, reward: null, mark: c2 };
  let u2 = Pi(o2.map((e3) => e3.reward));
  return { label: { $list: [...new Map(o2.map((e3) => [JSON.stringify(e3.label), e3.label])).values()] }, reward: u2, mark: c2 };
}
var Ii = (e2) => e2.k === `first` || e2.k === `vipGift` || e2.k === `fund` || e2.k === `payDay` || e2.k === `payWeek` || e2.k === `payTotal` || e2.k === `spendWeek` || e2.k === `event` && (M[e2.ev]?.kind === `topup` || M[e2.ev]?.kind === `spend`) ? `topup` : e2.k === `act` || e2.k === `event` ? `activity` : `welfare`, Li = (e2, t2, n2, r2) => t2 === `vanThuThanThu` ? fn(e2.pets, n2, r2 === void 0 ? void 0 : J(M[Se], r2).from) : e2.welfare?.ev?.[t2]?.ex?.[n2] ?? 0;
function Ri(e2, t2, n2) {
  let r2 = t2.exchange;
  if (!r2) return 0;
  let i2 = r2.offers.reduce((r3, i3, a2) => r3 + (i3.give.items?.some((e3) => n2(e3.id)) ? 0 : Math.max(0, i3.limit - Li(e2, t2.id, a2)) * i3.cost), 0);
  return Math.max(0, i2 - st(e2.inventory, r2.token) - st(e2.overflow ?? [], r2.token));
}
function zi(e2, t2, n2, r2, i2 = 1) {
  let a2 = e2.chest?.tok && Tr(e2.chest.tok.ev, r2) ? M[e2.chest.tok.ev] : void 0;
  if (!a2?.exchange) return;
  let o2 = Math.min(e2.chest.tok.qty * i2, Ri(t2, a2, n2));
  return o2 > 0 ? { id: a2.exchange.token, qty: o2 } : void 0;
}
var Bi = (e2, t2 = 1) => (e2.items ?? []).map((e3) => ({ id: e3.id, qty: e3.qty * t2 }));
function Vi(e2, t2, n2, r2, i2 = 1, a2) {
  let o2 = it(e2);
  for (let e3 of Bi(t2, i2)) if (!ot(o2, e3.id, e3.qty, n2, r2, a2)) return false;
  return e2.splice(0, e2.length, ...o2), true;
}
function Hi(e2, t2 = 1) {
  let n2 = Bi(e2, t2).map((e3) => `${b[e3.id]?.name ?? e3.id}${e3.qty > 1 ? ` ×${e3.qty}` : ``}`);
  return e2.khoa && n2.push(`${(e2.khoa * t2).toLocaleString(`vi-VN`)} Tiên Ngọc khoá`), e2.linhThach && n2.push(`${(e2.linhThach * t2).toLocaleString(`vi-VN`)} linh thạch`), n2.join(` · `);
}
export { Yn as $, Ct as $n, Ir as $t, Ii as A, tn as An, Rr as At, Kr as B, an as Bn, zn as Bt, $n as C, Jt as Cn, mr as Ct, Wr as D, Kt as Dn, Vi as Dt, Ur as E, R as En, wr as Et, Nr as F, Vt as Fn, kr as Ft, Xr as G, Bt as Gn, or as Gt, ti as H, zt as Hn, Cn as Ht, J as I, z as In, Rn as It, ii as J, ft as Jn, Pi as Jt, Zr as K, Ht as Kn, cr as Kt, Ri as L, Yt as Ln, Ln as Lt, gi as M, on as Mn, Hi as Mt, Tr as N, sn as Nn, Tn as Nt, zi as O, Gt as On, Yr as Ot, Ar as P, Wt as Pn, vr as Pt, Xn as Q, Pt as Qn, ai as Qt, Li as R, $t as Rn, Hr as Rt, Vn as S, Qt as Sn, er as St, ki as T, Lt as Tn, jr as Tt, Jr as U, Ut as Un, lr as Ut, Gr as V, ln as Vn, bn as Vt, ei as W, un as Wn, ur as Wt, Qr as X, pt as Xn, Pr as Xt, ri as Y, bt as Yn, vi as Yt, Jn as Z, yt as Zn, An as Zt, si as _, dn as _n, xt as _r, tr as _t, br as a, Nn as an, kt as ar, Er as at, Hn as b, en as bn, dt as br, ir as bt, yi as c, gn as cn, P as cr, qn as ct, Ni as d, rr as dn, At as dr, Kn as dt, H as en, Mt as er, wn as et, Ci as f, q as fn, Dt as fr, Qn as ft, li as g, wi as gn, St as gr, ar as gt, di as h, Ei as hn, It as hr, On as ht, Oi as i, mn as in, Tt as ir, En as it, ji as j, nn as jn, Bi as jt, Mr as k, Rt as kn, Lr as kt, G as l, _n as ln, wt as lr, K as lt, _i as m, Ti as mn, Ot as mr, Dn as mt, Pn as n, V as nn, L as nr, Cr as nt, pn as o, Mn as on, ht as or, bi as ot, fi as p, Di as pn, Et as pr, kn as pt, $r as q, Xt as qn, sr as qt, Dr as r, Ai as rn, I as rr, Mi as rt, pi as s, U as sn, mt as sr, Fi as st, Fn as t, hn as tn, gt as tr, oi as tt, dr as u, yn as un, Ft as ur, Gn as ut, Fr as v, fn as vn, F as vr, Si as vt, In as w, rn as wn, pr as wt, Un as x, qt as xn, N as xr, nr as xt, Wn as y, B as yn, ut as yr, xi as yt, fr as z, Zt as zn, zr as zt };
