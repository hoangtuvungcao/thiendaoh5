// Thiên Kiếp Lục — src/game/data/liveops.v4.js
import { xt as e } from "./nguyenThan.js";
import { $a as t, Al as n, Bc as r, Cp as i, Ds as a, Ef as o, Eo as s, Fo as c, Hc as l, Ia as u, Io as d, Jo as f, Kh as p, La as ee, Ll as m, Mf as h, Nf as g, No as te, Os as ne, Pa as re, Po as ie, Qa as ae, Qi as oe, Qt as _, Ro as se, Rp as ce, Sl as le, Ss as ue, Ta as v, Tf as y, Ua as de, Vh as fe, Wa as b, Xf as x, Ya as pe, Yo as S, Zi as me, _a as he, aa as ge, as as _e, bs as C, cn as ve, cs as ye, da as w, eo as be, es as xe, fp as Se, fs as Ce, gl as T, gp as we, gs as Te, gu as Ee, hl as De, jl as Oe, ka as E, kf as ke, kl as D, ls as Ae, ml as je, mp as Me, ms as O, nl as Ne, no as Pe, ns as Fe, oa as k, os as Ie, ps as Le, pu as A, ta as Re, ul as j, vp as ze, wl as Be, ws as Ve, xl as He, xs as Ue, ys as M, yu as We, za as Ge, zh as Ke, zl as qe, zs as N } from "./maps.v4.js";
import { $a as P, La as Je, Li as Ye, Ra as Xe, eo as F, ro as Ze } from "./tongVan.v4.js";
import { $a as Qe, Ka as $e, Ko as et, fi as tt, oo as I } from "../core/preloadHelper.v4.js";
import { et as nt, jt as rt } from "./companion.v5.js";
function L(e2, t2) {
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
var it = (t2) => e(Ee.filter((e2) => e2.mods && L(t2, e2.id)).map((e2) => e2.mods)), at = (e2) => e2.avatar?.on && L(e2, e2.avatar.on) ? e2.avatar.on : void 0, ot = 0.4, st = `thaiVanCam`, ct = (e2, t2) => t2 * (e2.slot === `outfit` ? 3 : 2), lt = (e2, t2) => e2.cos?.star?.[t2] ?? 0, R = (e2, t2 = 1) => Object.fromEntries(Object.entries(D({ slot: e2.slot, tier: e2.tier })).map(([e3, n2]) => [e3, +(n2 * ot * t2).toFixed(5)])), ut = (t2, n2) => n2 > 0 ? e([D(t2), R(t2, n2)]) : D(t2);
function dt(e2) {
  let t2 = j[e2];
  if (t2) return t2;
  let n2 = x[e2], r2 = A[e2], i2 = y[e2];
  return n2 ? { id: e2, slot: `outfit`, tier: n2.tier } : r2 ? { id: e2, slot: `frame`, tier: r2.tier } : i2?.cosTier ? { id: e2, slot: `outfit`, tier: i2.cosTier } : void 0;
}
var ft = (e2, t2) => j[t2] ? z(e2, t2) : x[t2] ? gt(e2, t2) : A[t2] ? L(e2, t2) : !!e2.sword?.owned.includes(t2), pt = (e2) => j[e2] ? D(j[e2]) : x[e2] ? _t(e2) : (A[e2] ?? y[e2])?.mods ?? {}, mt = (e2, t2) => {
  let n2 = dt(t2);
  return !!n2 && ft(e2, t2) && Object.keys(pt(t2)).length > 0 && Object.keys(R(n2)).length > 0;
}, ht = { 2: { maxHpPct: 3e-3, dmgPct: 2e-3 }, 3: { maxHpPct: 4e-3, dmgPct: 3e-3 }, 4: { maxHpPct: 55e-4, dmgPct: 45e-4 }, 5: { maxHpPct: 65e-4, dmgPct: 55e-4 } }, gt = (e2, t2) => !!x[t2] && !!e2.pets?.skins?.includes(t2);
function _t(t2, n2 = 0) {
  let r2 = x[t2], i2 = r2 && r2.src !== `boss` && r2.src !== `acc` ? ht[r2.tier] : void 0;
  return i2 ? n2 > 0 ? e([i2, R(dt(t2), n2)]) : i2 : {};
}
function z(e2, t2) {
  let n2 = j[t2];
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
function vt(e2) {
  let t2 = e2.cos;
  if (!t2) return false;
  let n2 = false, r2 = (e3) => t2.own.includes(e3), i2 = (e3) => t2.star?.[e3] ?? 0;
  for (let a2 of Be) {
    let [o2, s2] = j[a2[0]]?.gender === e2.appearance.gender ? a2 : [a2[1], a2[0]];
    if (r2(s2)) {
      if (!r2(o2) || i2(s2) > i2(o2)) {
        let e3 = r2(o2), i3 = t2.star ??= {}, a3 = i3[o2], c2 = i3[s2];
        t2.own = t2.own.filter((e4) => e4 !== o2 && e4 !== s2).concat(e3 ? [o2, s2] : [o2]), c2 ? i3[o2] = c2 : delete i3[o2], a3 ? i3[s2] = a3 : delete i3[s2], n2 = true;
      }
      t2.on.outfit === s2 && (t2.on.outfit = o2, n2 = true);
    }
  }
  return n2;
}
var B = (e2, t2) => {
  let n2 = e2.cos?.on[t2];
  return n2 && j[n2]?.slot === t2 && z(e2, n2) ? n2 : void 0;
};
function yt(e2) {
  let t2 = e2?.cos?.on;
  t2 && typeof t2 == `object` && delete t2.head;
}
function bt(e2) {
  let t2 = 0;
  for (let n2 of Ee) L(e2, n2.id) && (t2 += T[n2.tier] ?? 0);
  for (let n2 of je) !n2.fest && z(e2, n2.id) && (t2 += T[n2.tier] ?? 0);
  for (let n2 of new Set(e2.pets?.skins)) t2 += T[x[n2]?.tier ?? 1] ?? 0;
  for (let n2 of new Set(e2.sword?.owned)) {
    let e3 = y[n2];
    e3 && !e3.fest && (t2 += T[e3.cosTier ?? 1] ?? 0);
  }
  return t2;
}
var xt = (e2, t2) => !!He[t2] && m(t2).every((t3) => z(e2, t3.id)), St = (e2) => Object.keys(He).filter((t2) => xt(e2, t2)).length, Ct = (e2) => le.filter((t2) => e2 >= t2.at).map((e3) => e3.mods), wt = (e2, t2, n2) => n2 || !e2.fest || new Date(t2 + he()).toISOString().slice(0, 7) >= e2.fest, Tt = (e2) => Et.has(e2), Et = /* @__PURE__ */ new Set([...je.filter((e2) => e2.fest).map((e2) => n(e2.id)), ...o.filter((e2) => e2.fest).map((e2) => ke(e2.id)), ...l.map(Ne)]);
function Dt(t2) {
  let n2 = `${t2.realm}|${t2.appearance.gender}|${t2.titles?.own.join() ?? ``}|${t2.avatar?.own.join() ?? ``}|${t2.cos?.own.join() ?? ``}|${t2.pets?.skins?.join() ?? ``}|${t2.sword?.owned.join() ?? ``}|${t2.cos?.star ? JSON.stringify(t2.cos.star) : ``}`, r2 = Ot.get(t2);
  if (r2?.sig === n2) return r2.mods;
  let i2 = bt(t2), a2 = e([...je.filter((e2) => z(t2, e2.id)).map((e2) => ut(e2, lt(t2, e2.id))), ...[...new Set(t2.pets?.skins)].map((e2) => _t(e2, lt(t2, e2))), ...Object.entries(t2.cos?.star ?? {}).filter(([e2, n3]) => n3 > 0 && (A[e2] || y[e2]) && mt(t2, e2)).map(([e2, t3]) => R(dt(e2), t3)), ...De.filter((e2) => i2 >= e2.at).map((e2) => e2.mods), ...Ct(St(t2))]);
  return Ot.set(t2, { sig: n2, mods: a2 }), a2;
}
var Ot = /* @__PURE__ */ new WeakMap(), kt = (e2, t2) => !t2.gender || t2.gender === e2.appearance.gender, At = (e2) => ({ avatar: at(e2) ?? ``, frame: B(e2, `frame`) ?? ``, outfit: B(e2, `outfit`) ?? `` }), jt = (e2) => ({ outfit: B(e2, `outfit`) ?? ``, bg: B(e2, `bg`) ?? ``, back: B(e2, `back`) ?? ``, spirit: B(e2, `spirit`) ?? `` }), Mt = [{ id: `thanhLong`, tu: [`horn`, `neck`, `root`, `room`, `heart`, `tail`, `basket`] }, { id: `huyenVu`, tu: [`dipper`, `ox`, `girl`, `emptiness`, `rooftop`, `encampment`, `wall`] }, { id: `bachHo`, tu: [`legs`, `bond`, `stomach`, `hairyHead`, `net`, `turtleBeak`, `threeStars`] }, { id: `chuTuoc`, tu: [`well`, `ghost`, `willow`, `star`, `extendedNet`, `wings`, `chariot`] }], V = Mt.map((e2) => e2.id), Nt = (e2) => V.includes(e2), Pt = () => ({ n: { thanhLong: 0, huyenVu: 0, bachHo: 0, chuTuoc: 0 }, luc: 0, wp: 0 }), H = (e2) => e2 ? V.reduce((t2, n2) => t2 + (e2.n[n2] ?? 0), 0) : 0, Ft = (e2) => 3 + Math.floor(e2 / 8), It = (e2, t2) => {
  let n2 = 0;
  for (let r2 = 0; r2 < t2; r2++) n2 += Ft(e2 + r2);
  return n2;
}, Lt = (e2) => e2 ? V.reduce((t2, n2) => t2 + Math.floor((e2.n[n2] ?? 0) / 4), 0) : 0;
function Rt(e2, t2) {
  let n2 = e2?.n[t2] ?? 0;
  return n2 >= 28 ? null : { tu: Mt.find((e3) => e3.id === t2).tu[Math.floor(n2 / 4)], sao: n2 % 4 + 1 };
}
var zt = (e2, t2, n2) => (e2?.n[t2] ?? 0) >= 28 ? `full` : !Number.isInteger(n2) || n2 < 1 || (e2?.n[t2] ?? 0) + n2 > 28 ? `k` : null, Bt = { thanhLong: { patkPct: 45e-5, matkPct: 45e-5 }, huyenVu: { maxHpPct: 15e-4, defPct: 9e-4, resPct: 9e-4 }, bachHo: { critDmg: 125e-5 }, chuTuoc: { dmgPct: 4e-4 } }, Vt = { thanhLong: { patkPct: 7e-3, matkPct: 7e-3 }, huyenVu: { maxHpPct: 9e-3, dmgTakenPct: -9e-3 }, bachHo: { crit: 9e-3 }, chuTuoc: { pen: 0.013 } }, Ht = { maxHpPct: 25e-4, patkPct: 25e-4, matkPct: 25e-4, defPct: 25e-4, resPct: 25e-4 }, Ut = 1e5, Wt = (e2, t2) => ({ tuy: 4 + Math.floor(e2 / 4), linhThach: Math.round(0.02 * ae(t2) * (1 + e2 / 30) / 100) * 100 }), Gt = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += 4 + Math.floor(r2 / 4);
  return n2;
}, Kt = (e2, t2 = 0) => {
  let n2 = t2;
  for (; e2 >= 4 + Math.floor(n2 / 4); ) e2 -= 4 + Math.floor(n2 / 4), n2++;
  return n2;
}, qt = { maxHpPct: 25e-5, patkPct: 25e-5, matkPct: 25e-5, defPct: 25e-5, resPct: 25e-5 }, Jt = (e2) => H(e2) >= 112 ? 1 / 0 : 10 * Lt(e2), Yt = [{ w: 62, dang: 2, tuy: 0 }, { w: 25, dang: 5, tuy: 0 }, { w: 10, dang: 0, tuy: 10 }, { w: 3, dang: 30, tuy: 30, top: true }], Xt = Yt.findIndex((e2) => e2.top);
function Zt(e2, t2) {
  let n2 = Xt;
  if (t2 + 1 < 40) {
    let t3 = e2() * 100;
    for (let e3 = 0; e3 < Yt.length; e3++) if ((t3 -= Yt[e3].w) < 0) {
      n2 = e3;
      break;
    }
  }
  return { i: n2, wp: n2 === Xt ? 0 : t2 + 1 };
}
var Qt = (e2, t2) => e2?.free === v(t2) ? 0 : 1, $t = 9999, en = (e2) => H(e2) >= 112, tn = (e2, t2) => Math.max(0, We.day - (e2?.drop?.day === v(t2) ? e2.drop.n : 0));
function nn(e2, t2) {
  let n2 = v(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var rn = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2]));
function an(t2) {
  if (!t2) return {};
  let n2 = [], r2 = 0;
  for (let e2 of V) {
    let i2 = Math.max(0, Math.min(28, t2.n[e2] ?? 0));
    i2 && n2.push(rn(Bt[e2], i2)), i2 >= 28 && (n2.push(Vt[e2]), r2++);
  }
  return r2 === V.length && n2.push(Ht), t2.luc > 0 && n2.push(rn(qt, t2.luc)), e(n2);
}
var on = (e2) => e2 ? H(e2) * 1e3 + e2.luc : 0;
function sn(e2, t2, n2, r2) {
  if (e2.crossHome || !Number.isSafeInteger(n2) || n2 <= 0 || _(e2) < 9 || !rt(e2)) return false;
  let i2 = g.findIndex((e3) => e3.key === t2), a2 = g[i2];
  if (!a2) return false;
  let o2 = v(r2), s2 = e2.pets.event;
  if (s2?.day === o2 && (s2.got ?? 0) & 1 << i2) return false;
  let c2 = F[Se];
  if (!c2 || !J(c2, r2).live) return false;
  let l2 = e2.pets.event ??= {};
  l2.day !== o2 && (l2.day = o2, l2.n = g.map(() => 0), l2.got = 0);
  let u2 = l2.n ??= g.map(() => 0);
  return u2[i2] = Math.min(a2.need, (u2[i2] ?? 0) + n2), u2[i2] >= a2.need && (l2.got = (l2.got ?? 0) | 1 << i2, l2.owed = (l2.owed ?? 0) + a2.give), true;
}
function cn(e2, t2, n2) {
  let r2 = e2?.event?.shop;
  return !r2 || n2 !== void 0 && r2.r !== n2 ? 0 : h[t2]?.group === `skills` ? r2.ex.reduce((e3, t3, n3) => e3 + (h[n3]?.group === `skills` ? t3 : 0), 0) : r2.ex[t2] ?? 0;
}
var ln = { ngoc: 0, khoa: 0, ltThuong: 0, phieu: 0, topupVnd: 0, topupN: 0, firstPkgs: [], cardUntil: 0, events: {} }, U = (e2) => {
  let t2 = 0;
  for (let n2 = 0; n2 < M.length; n2++) e2 >= M[n2].need && (t2 = n2);
  return t2;
}, un = (e2) => M[U(e2)], dn = (e2) => M[e2]?.bagSlots ?? 0, fn = (e2) => Math.round(e2 * 5 / 1e3), pn = (e2) => Math.round(e2 * 1 / 1e3), mn = (() => {
  let e2 = { ...E };
  for (let t2 of b) {
    let n2 = t2.give.items;
    n2?.length === 1 && !t2.give.linhThach && !t2.vip && !t2.stock && !t2.event && !t2.tier && !t2.offer && !n2[0].id.startsWith(`gem_thai_`) && (e2[n2[0].id] = Math.min(e2[n2[0].id] ?? 1 / 0, t2.price / n2[0].qty));
  }
  for (let t2 of [`kim`, `moc`, `thuy`, `hoa`, `tho`]) e2[`gem_${t2}_3`] = 9 * e2[`gem_${t2}_1`];
  e2.hopTienBinh = e2.hopSoDuyen1 = e2.hopSoDuyen2 = e2.hopSoDuyen3 = e2.hopTienKhi, e2.thanTuongHon = 215, e2.linhThachLenh = 1e3, e2.thuCuPhien = e2.linhThuTinh / 2, e2.thanThuTinh = 5 * e2.linhThuTinh, e2[we] = 100;
  for (let t2 of Me) e2[ze(t2)] = 1e4;
  return e2;
})(), hn = (e2) => !!e2.give.items?.some((e3) => Object.hasOwn(E, e3.id)), gn = (e2) => mn[e2], W = (e2, t2 = b) => {
  if (Object.hasOwn(E, e2)) return E[e2];
  let n2 = _n(e2, t2).map((e3) => e3.price / e3.give.items[0].qty);
  return n2.length ? Math.min(...n2) : 1 / 0;
}, _n = (e2, t2) => t2.filter((t3) => !t3.vip && !t3.event && !t3.bt && !t3.offer && t3.tab !== `limit` && t3.pay.includes(`ngoc`) && t3.give.items?.length === 1 && t3.give.items[0].id === e2 && !t3.give.khoa && !t3.give.linhThach), vn = (e2, t2) => _n(e2, t2).filter((e3) => !(e3.unlimited && t2.find((t3) => t3.id === e3.afterOf)?.ramp)).reduce((e3, t3) => e3 + (t3.unlimited ? 1 / 0 : t3.give.items[0].qty * t3.limit.n * (t3.limit.per === `day` ? 7 : 1)), 0), yn = (e2) => {
  let t2 = (e2.give.khoa ?? 0) + (e2.give.linhThach ?? 0) * Ge + (e2.give.items ?? []).reduce((e3, t3) => e3 + be(t3.id) * t3.qty, 0);
  return e2.pay.length === 1 && e2.pay[0] === `phieu` ? t2 / u : t2;
};
function bn(e2 = b) {
  let n2 = [], r2 = (t2) => re[t2] ?? W(t2, e2);
  for (let i2 of new Set(e2.flatMap((e3) => e3.offer && t(e3.offer) ? [e3.offer] : []))) {
    let t2 = qn(i2, e2), a2 = `thang ${i2}`, o2 = {}, s2 = !!pe[i2]?.kp, c2 = t2.filter((e3) => e3.tier <= 4), l2 = t2.filter((e3) => e3.tier === 5);
    if (e2.some((e3) => e3.offer === i2 && !e3.tier) || l2.length > 1) {
      n2.push(`${a2}: mỗi tầng một mục, tầng 1–5`);
      continue;
    }
    if (s2 ? c2.length || !l2.length : c2.length !== 4 || c2.some((e3, t3) => e3.tier !== t3 + 1)) {
      n2.push(s2 ? `${a2}: dòng Kim Phiếu chỉ có tầng 5` : `${a2}: cần đúng 4 tầng 1–4 (+ tầng 5 Kim Phiếu tuỳ chọn)`);
      continue;
    }
    c2.forEach((t3, r3) => {
      let i3 = t3.was ?? 0, s3 = t3.price / i3, l3 = c2[r3 - 1];
      (t3.limit.per !== `week` || t3.limit.n !== 1 || t3.pay.length !== 1 || t3.pay[0] !== `ngoc` || t3.seg !== void 0) && n2.push(`${a2} tầng ${r3 + 1}: 1 lần / tuần, chỉ ngọc thường, không seg`), (r3 === 0 ? !(s3 >= 0.35 && s3 <= 0.5) : !(s3 >= 0.5 && s3 <= 0.7)) && n2.push(`${a2} tầng ${r3 + 1}: giá / giá gạch ${s3.toFixed(2)} ngoài dải`), l3 && (t3.price <= l3.price || i3 <= l3.was || t3.price > 3 * l3.price || s3 < l3.price / l3.was) && n2.push(`${a2} tầng ${r3 + 1}: giá + giá gạch tăng ngặt, bước giá ≤ ×3, tỉ lệ không giảm`);
      let u2 = (t3.give.items ?? []).reduce((t4, n3) => t4 + W(n3.id, e2) * n3.qty, 0);
      Math.abs(i3 - u2) <= u2 * 0.02 || n2.push(`${a2} tầng ${r3 + 1}: giá gạch ${i3} ≠ giá lẻ ${Math.round(u2)}`);
      for (let e3 of t3.give.items ?? []) o2[e3.id] = (o2[e3.id] ?? 0) + e3.qty;
    });
    for (let [t3, r3] of Object.entries(o2)) {
      let i3 = vn(t3, e2);
      r3 > i3 && n2.push(`${a2}: ${t3} ${r3} > lượng bán lẻ một tuần ${i3}`);
    }
    if (!s2) {
      let e3 = pe[i2]?.deep, [t3, r3] = [c2[0].price, c2[1].price];
      (e3 ? t3 > 250 : t3 > 98 || t3 + r3 > 200) && n2.push(`${a2}: giá tầng đầu vượt trần (${e3 ? `tầng 1 ≤ 250` : `tầng 1 ≤ 98, tầng 1 + 2 ≤ 200`})`);
    }
    let d2 = l2[0];
    if (!d2) continue;
    let f2 = d2.was ?? 0, p2 = d2.price / f2, m2 = c2[3], h2 = (d2.give.items ?? []).reduce((e3, t3) => e3 + r2(t3.id) * t3.qty, 0) / u;
    (d2.limit.per !== `week` || d2.limit.n !== 1 || d2.pay.length !== 1 || d2.pay[0] !== `phieu` || d2.seg !== void 0) && n2.push(`${a2} tầng 5: 1 lần / tuần, chỉ Kim Phiếu, không seg`), Math.abs(f2 - h2) <= h2 * 0.02 || n2.push(`${a2} tầng 5: giá gạch ${f2} ≠ giá lẻ ${Math.round(h2)} Kim Phiếu`), p2 >= 0.55 && p2 <= 0.65 || n2.push(`${a2} tầng 5: giá / giá gạch ${p2.toFixed(2)} ngoài dải 0,55–0,65`), m2 && (d2.price * u <= m2.price || d2.price * u > 3 * m2.price || d2.price * ee / (f2 * u) < m2.price / m2.was) && n2.push(`${a2} tầng 5: quy ngọc phải > tầng 4, bước ≤ ×3, tỉ lệ theo gói tốt nhất ≥ tầng 4`);
    for (let t3 of d2.give.items ?? []) {
      let r3 = vn(t3.id, e2), i3 = (o2[t3.id] ?? 0) + t3.qty;
      r3 > 0 && r3 < 1 / 0 && i3 > 2 * r3 && n2.push(`${a2}: ${t3.id} ${i3} (5 tầng) > 2 × lượng bán lẻ một tuần ${r3}`);
    }
  }
  return n2;
}
var xn = (e2) => (e2.khoa ?? 0) + (e2.items ?? []).reduce((e3, t2) => e3 + (mn[t2.id] ?? 0) * t2.qty, 0), Sn = (e2) => Te.some((t2) => t2.life && (e2.events?.[Ve(t2.id)] ?? 0) > 0), Cn = (e2, t2) => `pw:${e2}:${tt(t2)}`, wn = (e2, t2, n2) => e2.week ? Math.max(0, e2.week - (t2.events?.[Cn(e2.id, n2)] ?? 0)) : 1 / 0, Tn = (e2) => !!e2.items?.length && !e2.week;
function En(e2, t2) {
  let n2 = !t2.includes(e2.id) && !e2.cardDays && !e2.life && !e2.items;
  return { ngoc: e2.ngoc + (n2 ? 0 : e2.bonus), khoa: n2 ? e2.ngoc : 0, first: n2 };
}
var Dn = /* @__PURE__ */ new Map(), G = (e2) => {
  let t2 = Dn.get(e2);
  return t2 === void 0 && Dn.set(e2, t2 = Date.parse(`${e2.replace(` `, `T`)}:00Z`)), t2 - he();
}, On = (e2) => v(e2).slice(0, 7), K = (e2) => new Date(e2 + he()).getUTCDay(), kn = (e2) => {
  let [, t2, n2] = v(e2).split(`-`);
  return `${n2}/${t2}`;
}, An = 0.15, jn = 0.5;
function Mn(e2, t2, n2 = k() ?? null) {
  let r2 = me(t2, n2);
  if (n2 === null || oe(r2) <= 1) return 0;
  let i2 = Math.max(0, (r2 - 1) * 9 - e2) * An;
  return Math.min(3, i2 + Math.min(jn, i2));
}
function Nn(e2, t2) {
  return e2.limit.per === `ever` || e2.vip || e2.stock || e2.event || e2.unlimited || e2.gv || e2.offer ? e2.limit.n : Math.ceil(e2.limit.n * (M[t2]?.shopMult ?? 1));
}
var Pn = [1, 1.5, 2, 3], Fn = (e2, t2) => Nn(e2, t2) * (e2.ramp ? Math.min(Pn.length, e2.ramp === true ? Pn.length : e2.ramp) : 1);
function In(e2, t2, n2) {
  let r2 = Nn(e2, t2), i2 = e2.ramp ? Math.floor(n2 / r2) : 0, a2 = Pn[i2];
  return n2 >= Fn(e2, t2) || a2 === void 0 ? null : { price: Math.ceil(e2.price * a2), mult: a2, step: i2, end: (i2 + 1) * r2 };
}
var Ln = (e2) => {
  let t2 = p(_(e2)), n2 = /* @__PURE__ */ new Map();
  for (let e3 of i) !e3.retired && e3.tier <= t2 && e3.tier > (n2.get(e3.slot)?.tier ?? 0) && n2.set(e3.slot, e3);
  return Ke.flatMap((e3) => n2.get(e3) ?? []);
}, Rn = (e2, t2) => {
  let n2 = N[e2]?.box;
  return n2?.unique && t2 ? Ln(t2).map((e3) => e3.slot) : n2?.slots ?? Ke;
};
function zn(e2, t2, n2) {
  let i2 = N[t2]?.box;
  if (!i2 || !Rn(t2, e2).includes(n2)) return null;
  if (i2.unique) {
    let t3 = Ln(e2).find((e3) => e3.slot === n2);
    return t3.perSect ? `${t3.id}_${e2.sect}` : t3.id;
  }
  let a2 = i2.tier ?? p(_(e2)), o2 = typeof i2.set == `string` ? i2.set : i2.set ? ce.find((e3) => e3.tier === a2)?.id : void 0;
  if (i2.set && !o2) return null;
  let s2 = o2 ? r(o2, n2, e2.sect, a2) : n2 === `weapon` ? `wp_${e2.sect}_${a2}` : `${n2}_${a2}`;
  return N[s2]?.slot === n2 ? s2 : null;
}
function Bn(e2, t2, n2) {
  if (N[t2]?.box?.tier) return null;
  let r2 = fe[p(_(e2))];
  if (r2 === void 0) return null;
  let i2 = zn({ ...e2, ...ve(r2) }, t2, n2);
  return i2 ? { id: i2, at: r2 } : null;
}
function Vn(e2, t2, n2) {
  let r2 = N[zn(e2, t2, n2) ?? ``], i2 = r2?.reqLevel ?? 0;
  return r2 && ((r2.tier ?? 0) < p(_(e2)) || ve(i2).realm < e2.realm) ? { req: i2 } : null;
}
var Hn = (e2, t2, n2, r2) => e2.welfare?.offers?.find((e3) => e3.k === t2 && e3.until > n2 && (r2 === void 0 || (e3.e ?? Pe(t2, 1)?.id) === r2))?.until;
function Un(e2, n2, r2, i2, a2 = t(n2) ? 2 : 3) {
  let o2 = e2.welfare, s2 = o2?.ofDay?.day === v(r2) ? o2.ofDay.k : [];
  if (de.includes(n2) && o2?.ofOnce?.includes(Yn(n2, i2))) return `once`;
  if (s2.includes(n2)) return `today`;
  let c2 = Wn(n2);
  return c2 === `kp` ? null : s2.filter((e3) => Wn(e3) === c2).length >= a2 || c2 === `up` && (o2?.offers ?? []).filter((e3) => Wn(e3.k) === `up` && e3.until > r2).length >= a2 ? `day` : c2 === `up` && o2?.offers?.some((e3) => !t(e3.k) && e3.until > r2) ? `joy` : null;
}
var Wn = (e2) => t(e2) ? pe[e2]?.kp ? `kp` : `up` : `joy`, Gn = (e2, t2, n2, r2, i2) => !Un(e2, t2, n2, r2, i2), Kn = (e2, t2) => I(e2.inventory, t2) + I(e2.bank?.items ?? [], t2), qn = (e2, t2 = b) => t2.filter((t3) => t3.offer === e2 && t3.tier).sort((e3, t3) => e3.tier - t3.tier), Jn = (e2, t2) => qn(e2).find((e3) => (t2[e3.id] ?? 0) < e3.limit.n), Yn = (e2, t2) => t2 && b.find((e3) => e3.id === t2)?.seg === 0 ? `${e2}.s0` : e2;
function Xn(e2, t2, n2, r2, i2 = {}) {
  if (!Gn(e2, t2, n2, r2, i2.max)) return null;
  let a2 = e2.welfare ??= {}, o2 = v(n2), s2 = de.includes(t2);
  a2.ofDay = { day: o2, k: [...(a2.ofDay?.day === o2 ? a2.ofDay : { day: o2, k: [] }).k, t2] }, s2 && (a2.ofOnce = [...a2.ofOnce ?? [], Yn(t2, r2)]);
  let c2 = n2 + (i2.ms ?? 36e5);
  return a2.offers = [...(a2.offers ?? []).filter((e3) => e3.until > n2 && e3.k !== t2), { k: t2, until: c2, ...r2 ? { e: r2 } : {} }], c2;
}
var Zn = (e2, t2) => {
  let n2 = e2.welfare?.bt;
  return n2 && n2.until > t2 ? n2 : void 0;
}, Qn = (e2) => `pay:${e2}`, $n = (e2, t2) => e2.events[Qn(v(t2))] ?? 0, q = (e2) => v(w(e2) - (K(e2) + 6) % 7 * 864e5), er = (e2) => q(e2 - 24192e5);
function tr(e2, t2) {
  let n2 = w(t2) - (K(t2) + 6) % 7 * 864e5;
  return Array.from({ length: 7 }, (t3, r2) => e2.events[Qn(v(n2 + r2 * 864e5))] ?? 0);
}
var nr = (e2, t2) => tr(e2, t2).filter((e3) => e3 >= Ie).length, rr = (e2, t2) => tr(e2, t2).reduce((e3, t3) => e3 + t3, 0), ir = (e2) => `spend:${e2}`, ar = (e2, t2) => e2.events[ir(q(t2))] ?? 0, or = (e2) => [...wr(e2, `spend`).map((e3) => e3.id), ir(q(e2))], sr = (e2, t2) => `sold:${e2}:${t2}`, cr = (e2) => [...or(e2), ...new Set(P.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend` || e3.count === `evChest`)).flatMap((t2) => {
  let n2 = J(t2, e2);
  return (Number.isFinite(n2.to) ? [n2, J(t2, n2.to + 1)] : [n2]).filter((t3) => e2 >= t3.from - 6048e5 && e2 <= t3.to).map((e3) => sr(t2.id, t2.weekly ? e3.from : 0));
}))], lr = 6048e5;
function ur(e2, t2, n2) {
  let r2 = P.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend`)), i2 = (t3) => {
    let n3 = {}, i3 = (e3, t4) => {
      t4 > 0 && (n3[e3] = (n3[e3] ?? 0) + t4);
    };
    for (let n4 = e2.length - 1, a3 = t3; n4 >= 0 && a3 > 0; n4--) {
      let t4 = e2[n4], o3 = Math.min(a3, t4.ngoc + t4.phieu * 5), s3 = Math.min(o3, t4.ngoc);
      a3 -= o3;
      for (let e3 of or(t4.at)) i3(e3, s3);
      for (let e3 of r2) {
        let n5 = J(e3, t4.at);
        n5.live && i3(sr(e3.id, e3.weekly ? n5.from : 0), e3.count === `festSpend` ? o3 : s3);
      }
    }
    return n3;
  }, a2 = (e3) => Object.entries(e3).every(([e4, t3]) => {
    let r3 = e4.startsWith(`spend:`) ? O : e4.startsWith(`sold:`) ? void 0 : F[e4]?.tiers, i3 = n2[e4] ?? 0, a3 = Math.max(0, ...(r3 ?? []).filter((e5) => e5.need <= i3).map((e5) => e5.need));
    return a3 === 0 || i3 - t3 >= a3;
  }), o2 = 0, s2 = Math.max(0, Math.floor(t2));
  for (; o2 < s2; ) {
    let e3 = Math.ceil((o2 + s2) / 2);
    a2(i2(e3)) ? o2 = e3 : s2 = e3 - 1;
  }
  return { ngoc: o2, back: i2(o2) };
}
var dr = (e2, t2) => e2 === `day` ? v(t2) : e2 === `week` ? tt(t2) : `ever`;
function fr(e2, t2) {
  if (e2 === `ever`) return 1 / 0;
  let n2 = w(t2) + 864e5;
  return e2 === `day` ? n2 : n2 + (7 - K(t2)) % 7 * 864e5;
}
function J(e2, t2) {
  const opening = k();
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
  if (e2.off || !Re(e2)) return { live: false, from: 1 / 0, to: 1 / 0 };
  if (e2.open) {
    let n3 = pr(e2.open);
    return n3 ? { live: t2 >= n3.from && t2 <= n3.to, ...n3 } : { live: false, from: 1 / 0, to: 1 / 0 };
  }
  if (e2.weekly) {
    if (e2.rotate) {
      let n4 = mr(e2.rotate, t2), r4 = e2.rotate.every * Y, i3 = (t3) => e2.kind === `task` && (e2.rotate.span ?? 1) === 1 && yr(t3);
      if (!i3(n4.from)) return n4;
      for (let e3 = 1; e3 <= 60; e3++) if (!i3(n4.from + e3 * r4)) return { live: false, from: n4.from + e3 * r4, to: n4.to + e3 * r4 };
      return { live: false, from: 1 / 0, to: 1 / 0 };
    }
    let n3 = _r(e2.weekly, t2), r3 = e2.cycle;
    if (!r3) return n3;
    let i2 = (t3) => br(r3, t3) && !(e2.kind === `task` && yr(t3));
    if (i2(n3.from)) return n3;
    for (let e3 = 1; e3 <= 60; e3++) if (i2(n3.from + e3 * Y)) return { live: false, from: n3.from + e3 * Y, to: n3.to + e3 * Y };
    return { live: false, from: 1 / 0, to: 1 / 0 };
  }
  let n2 = G(e2.from), r2 = G(e2.to) + 59999;
  if (e2.kind === `topup` || e2.kind === `spend`) {
    let e3 = pr(Ze.open), t3 = e3 && w(e3.to) + 864e5;
    if (e3 && t3 && n2 < t3 && r2 >= e3.from) {
      let i2 = e3.from - n2, a2 = r2 - t3;
      if (i2 <= 0 && a2 < 0) return { live: false, from: 1 / 0, to: 1 / 0 };
      i2 > a2 ? r2 = e3.from - 1 : n2 = t3;
    }
  }
  return { live: t2 >= n2 && t2 <= r2, from: n2, to: r2 };
}
function pr(e2) {
  let t2 = k();
  if (t2 === void 0) return null;
  let n2 = w(t2), [r2, i2] = (e2.at ?? `22:00`).split(`:`).map(Number);
  return { from: Math.max(t2, n2 + (e2.from - 1) * 864e5), to: n2 + (e2.to - 1) * 864e5 + ((r2 ?? 22) * 60 + (i2 ?? 0)) * 6e4 - 1 };
}
var Y = 6048e5;
function mr(e2, t2) {
  let n2 = e2.every * Y, r2 = (e2.span ?? 1) * Y, i2 = G(`${e2.from} 00:00`) + e2.at * Y, a2 = i2 + Math.max(0, Math.floor((t2 - i2) / n2)) * n2;
  return t2 < a2 + r2 ? { live: t2 >= a2, from: a2, to: a2 + r2 - 1 } : { live: false, from: a2 + n2, to: a2 + n2 + r2 - 1 };
}
var hr = (e2) => !!e2.weekly && (e2.weekly.length < 7 || !!e2.rotate);
function gr(e2, t2, n2) {
  let r2 = (Z(e2).ev ??= {})[t2.id] ??= { got: 0 };
  return !t2.weekly || r2.r === n2 ? r2 : (t2.rotate && (r2.r !== void 0 && ((r2.n ?? 0) > 0 || r2.pass) && (r2.old = { r: r2.r, n: r2.n ?? 0, got: r2.got, ...r2.pass ? { pass: true, pg: r2.pg ?? 0 } : {} }), delete r2.pass, delete r2.pg, delete r2.ch, delete r2.last), r2.r = n2, r2.n = 0, r2.got = 0, r2);
}
function _r(e2, t2) {
  let n2 = new Set(e2), r2 = w(t2), i2 = (e3) => n2.has(((K(t2) + e3) % 7 + 7) % 7);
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
var vr = `2026-11-09 00:00`, yr = (e2) => P.some((t2) => {
  if (t2.kind !== `spend` || t2.weekly || qe(t2) || s.has(t2.id)) return false;
  let n2 = J(t2, e2);
  return n2.from < e2 + Y && n2.to > e2;
});
function br(e2, t2) {
  let n2 = Math.floor((t2 - G(vr)) / Y);
  if (n2 < 0 || !e2.at.includes(n2 % e2.n)) return false;
  let r2 = k();
  return r2 === void 0 || t2 >= w(r2) + 12096e5;
}
function xr(e2, t2) {
  if (!e2.weekly) {
    let n2 = J(e2, t2);
    return n2.to < t2 ? n2 : void 0;
  }
  for (let n2 = 0; n2 <= 8; n2++) {
    let r2 = J(e2, t2 - n2 * 864e5);
    if (r2.live && r2.to < t2) return r2;
  }
}
function Sr(e2, t2, n2, r2) {
  let i2 = P.find((e3) => e3.kind === `rank` && e3.count === `powerUp` && J(e3, r2).live);
  if (!i2) return 0;
  let a2 = J(i2, r2).from, o2 = e2.welfare ??= {}, s2 = Math.max(o2.pw?.r === a2 ? o2.pw.v : t2, t2);
  return o2.pw = { r: a2, v: Math.max(s2, n2) }, Math.max(0, Math.floor(n2 - s2));
}
var Cr = (e2, t2) => {
  let n2 = F[e2];
  return !!n2 && J(n2, t2).live;
}, wr = (e2, t2) => P.filter((n2) => (!t2 || n2.kind === t2) && J(n2, e2).live), Tr = 864e5, Er = /* @__PURE__ */ new Map(), Dr = (e2, t2) => {
  Er.set(e2, t2);
}, Or = (e2) => Er.get(e2), kr = (e2, t2) => e2 * Math.max(1, t2);
function Ar(e2, t2) {
  e2.off && (e2 = { ...e2, off: void 0 });
  let n2 = J(e2, t2);
  if (t2 >= n2.from) return t2 <= n2.to + 864e5 ? n2 : null;
  if (!e2.weekly) return null;
  let r2 = J(e2, t2 - Tr);
  return r2.live && t2 <= r2.to + 864e5 ? r2 : null;
}
function jr(e2, t2, n2) {
  let r2 = e2.welfare?.ev?.[t2.id];
  if (!hr(t2) || !r2 || t2.kind === `topup` || t2.kind === `spend`) return r2;
  let i2 = Ar(t2, n2) ?? J(t2, n2);
  return r2.r === i2.from ? r2 : void 0;
}
function Mr(e2, t2, n2) {
  let r2 = v(n2);
  e2.evDay?.day !== r2 && (e2.evDay = { day: r2, n: 0 });
  let i2 = Math.max(0, Math.min(t2, 100 - e2.evDay.n));
  return e2.evDay.n += i2, i2;
}
function Nr(e2) {
  let t2 = 1, n2 = 1, r2 = 1;
  for (let i2 of wr(e2, `boost`)) t2 += (i2.mult?.tuVi ?? 1) - 1, n2 *= i2.mult?.linhThach ?? 1, r2 *= i2.mult?.drop ?? 1;
  return { tuVi: Math.min(2, t2), linhThach: Math.min(2, n2), drop: Math.min(2, r2) };
}
var Pr = (e2, t2) => 1 + e2 + (Nr(t2).tuVi - 1);
function Fr(e2, t2) {
  return e2.rank?.top.find((e3) => t2 <= e3.upTo)?.reward;
}
var Ir = (e2) => e2.rank?.top.at(-1)?.upTo ?? 0, Lr = (e2, t2) => !e2.event || Cr(e2.event, t2), Rr, zr = (e2) => (Rr ??= Object.fromEntries([[Ye, [`kinhVan`, `vanPhapBiTich`, `hoanPhapDan`]], [15, [`kiemTinh`, `onKiemThach`]], [18, [`thongMachDan`, `thongMachDanTot`, `tayMachDan`]], [24, [`yeuHuyet`, `tayPhachDan`, `hoanTheDan`]], [36, [`honTinh`, `thanThuAn`, `hoanTuongDan`]], [54, [`luanVanThach`, `tayLuanThach`, `boiLuanDan`]]].flatMap(([e3, t2]) => t2.map((t3) => [t3, e3]))))[e2] ?? 0, Br = (e2) => e2.lv ?? (e2.give.items?.length === 1 ? zr(e2.give.items[0].id) : 0), Vr = (e2) => `${e2}@dip`, Hr = (e2, t2) => Math.max(0, Math.min(e2.limit.n - (t2[e2.id] ?? 0), (e2.chest?.cap ?? 1 / 0) - (t2[Vr(e2.id)] ?? 0))), X = (e2, t2) => (e2 ?? 0) >> t2 & 1, Ur = (e2, t2) => !!X(e2.welfare?.firstGot, t2) || t2 === 0 && !!e2.welfare?.first, Wr = (e2) => f.every((t2, n2) => Ur(e2, n2)), Z = (e2) => e2.welfare ??= {}, Gr = { level: { open: 0, now: (e2) => _(e2) }, pet: { open: 9, now: (e2) => nt(e2) }, sword: { open: 15, now: (e2) => e2.sword?.lv ?? 0 }, km: { open: 18, now: (e2) => $e(e2.tuLuyen?.km) }, lt: { open: 24, now: (e2) => e2.tuLuyen?.lt?.s ?? 0 }, nt: { open: 36, now: (e2) => e2.tuLuyen?.nt?.lv ?? 0 }, dv: { open: 63, now: (e2) => e2.dv?.lv ?? 0 }, dvHi: { open: 72, now: (e2) => e2.dv?.lv ?? 0 }, dqVi: { open: 90, now: (e2) => e2.dq?.vi ?? 0 }, lk: { open: 72, now: (e2) => e2.lk?.n ?? 0 }, lkt: { open: 72, now: (e2) => e2.lk?.tl ?? 0 }, ttSao: { open: 81, now: (e2) => H(e2.tt) }, ttLuc: { open: 81, now: (e2) => e2.tt?.luc ?? 0 }, ml: { open: 54, now: (e2) => e2.ml?.lv ?? 0 } }, Kr = (e2) => Object.hasOwn(S, e2) ? S[e2] : void 0, qr = (e2) => (e2.give.items ?? []).some((e3) => e3.id === `quanTinhLenh`) || !!e2.fund && !!Kr(e2.id)?.tiers.some((e3) => e3.reward.items?.some((e4) => e4.id === `quanTinhLenh`)), Jr = (e2, t2) => Gr[S[t2].metric].now(e2), Yr = (e2) => Gr[S[e2].metric].open, Xr = (e2) => Object.keys(S).filter((t2) => e2 >= Yr(t2)), Zr = (e2, t2) => t2 === `quyTruongThanh` ? !!e2.welfare?.fund : Object.hasOwn(e2.welfare?.funds ?? {}, t2), Qr = (e2, t2) => (t2 === `quyTruongThanh` ? e2.welfare?.fundGot : e2.welfare?.funds?.[t2]) ?? 0;
function $r(e2, t2) {
  let n2 = Z(e2);
  t2 === `quyTruongThanh` ? n2.fund = true : (n2.funds ??= {})[t2] ??= 0;
}
function ei(e2, t2, n2) {
  let r2 = Z(e2);
  t2 === `quyTruongThanh` ? r2.fundGot = (r2.fundGot ?? 0) | 1 << n2 : (r2.funds ??= {})[t2] = (r2.funds[t2] ?? 0) | 1 << n2;
}
var ti = (e2, t2 = S[e2].tiers) => Math.round(t2.reduce((e3, t3) => e3 + (t3.reward.khoa ?? 0) + (t3.reward.items ?? []).reduce((e4, t4) => {
  let n2 = W(t4.id);
  return e4 + (Number.isFinite(n2) ? n2 : 0) * t4.qty;
}, 0), 0)), ni = (e2) => fn(a({ phieu: e2 }));
function ri(e2, t2) {
  let n2 = Z(e2), r2 = v(t2), i2 = ci(e2, n2, t2), a2 = n2.login ??= { n: 0, last: ``, got: 0 };
  a2.last !== r2 && a2.n < Fe.length && (a2.n++, a2.last = r2, i2 = true);
  for (let e3 of wr(t2, `login`)) {
    let a3 = (n2.ev ??= {})[e3.id] ??= { got: 0 }, o2 = hr(e3) ? J(e3, t2).from : void 0;
    o2 !== void 0 && a3.r === void 0 ? (a3.r = o2, i2 = true) : o2 !== void 0 && a3.r !== o2 && (a3.r = o2, a3.n = 0, a3.got = 0, delete a3.last, i2 = true), a3.last !== r2 && (a3.n ?? 0) < (e3.tiers?.length ?? 0) && (a3.n = (a3.n ?? 0) + 1, a3.last = r2, i2 = true);
  }
  return i2;
}
function ii(e2) {
  return [e2.online?.day, e2.act?.day, e2.sign?.last, e2.login?.last, e2.back?.last].reduce((e3, t2) => t2 && t2 > e3 ? t2 : e3, ``);
}
var ai = (e2, t2) => {
  let n2 = e2.welfare?.back;
  return !!n2 && t2 - n2.at < 864e6;
}, oi = (e2) => (e2?.owe ?? 0) | (e2?.long ? d.reduce((t2, n2, r2) => (e2.pts ?? 0) >= n2 && !X(e2.cg, r2) ? t2 | 1 << r2 : t2, 0) : 0), si = (e2, t2) => !!e2.welfare?.back?.long && ai(e2, t2);
function ci(e2, t2, n2) {
  let r2 = v(n2), i2 = ii(t2), a2 = false, o2 = i2 ? Math.round((Date.parse(r2) - Date.parse(i2)) / 864e5) : 0;
  if (o2 >= 7 && _(e2) >= 20 && !(t2.back && n2 - t2.back.at < 5184e6)) {
    let e3 = oi(t2.back);
    t2.back = { at: n2, away: o2, n: 0, last: ``, got: 0, ...o2 >= 14 ? { long: true, pts: 0, cg: 0 } : {}, ...e3 ? { owe: e3 } : {} }, a2 = true;
  }
  let s2 = t2.back;
  return s2 && n2 - s2.at < 864e6 && s2.last !== r2 && s2.n < se.length && (s2.n++, s2.last = r2, a2 = true), a2;
}
function li(e2, t2, n2) {
  let r2 = Z(e2), i2 = v(n2);
  r2.online?.day !== i2 && (r2.online = { day: i2, min: 0, got: 0 }), r2.online.min += t2, ui(e2, `online`, t2, n2);
}
function ui(e2, t2, n2, r2) {
  if (!(n2 > 0)) return false;
  let i2 = hi(e2, t2, n2, r2), a2 = Object.hasOwn(ie, t2) ? ie[t2] : void 0;
  if (!a2) return i2;
  let o2 = Z(e2), s2 = v(r2);
  o2.act?.day !== s2 && (o2.act = { day: s2, n: {}, got: 0 });
  let c2 = o2.act.n[a2.key] ?? 0;
  if (c2 >= a2.need) return i2;
  if (o2.act.n[a2.key] = Math.min(a2.need, c2 + n2), o2.act.n[a2.key] >= a2.need) {
    hi(e2, `points`, a2.points, r2), si(e2, r2) && (o2.back.pts = (o2.back.pts ?? 0) + a2.points);
    let t3 = e2.tuLuyen ??= {};
    t3.cn = (t3.cn ?? 0) + a2.points * 2;
  }
  return true;
}
var di = 0.8, fi = `2026-11-03 00:00`, pi = /* @__PURE__ */ new Set([`points`, `spend`, `festSpend`, `evChest`, `boiLinh`, `onKiem`, `boiLuan`, `thuDraw`, `kdDraw`, `cosStar`, `lkTuy`, `ttTuy`]);
function mi(e2, t2, n2 = J(e2, t2).from) {
  let r2 = e2.tiers?.at(-1)?.need;
  if (e2.kind !== `task` || !e2.count || !r2 || e2.premium?.length || e2.id === `vanThuThanThu` || pi.has(e2.count) || e2.from && e2.from < fi) return 1 / 0;
  let i2 = e2.rotate ? (e2.rotate.span ?? 1) * 7 : e2.weekly ? e2.weekly.length : e2.open ? e2.open.to - e2.open.from + 1 : Math.max(1, Math.round((G(e2.to) - G(e2.from)) / 864e5)), a2 = Math.round((w(t2) - w(n2)) / 864e5) + 1;
  return Math.min(r2, Math.max(1, Math.floor(r2 * a2 / (di * i2))));
}
function hi(e2, t2, n2, r2) {
  let i2 = false, a2 = Xe(e2, v(r2)), o2 = a2.keys.indexOf(t2);
  o2 >= 0 && a2.n[o2] < Je(t2) && (a2.n[o2] = Math.min(Je(t2), a2.n[o2] + n2), e2.guildTask = a2, i2 = true);
  for (let a3 of P) {
    if (a3.kind !== `task` && a3.kind !== `rank`) continue;
    let o3 = a3.challenges?.findIndex((e3) => e3.key === t2) ?? -1;
    if (a3.count !== t2 && o3 < 0) continue;
    let s2 = J(a3, r2);
    if (!s2.live) continue;
    let c2 = gr(e2, a3, s2.from);
    if (a3.count === t2) {
      let e3 = a3.premium?.length && t2 === `points` ? n2 * _i : n2, i3 = mi(a3, r2, s2.from);
      i3 < 1 / 0 && (e3 = Math.min(e3, Math.max(0, i3 - (c2.n ?? 0)))), c2.n = (c2.n ?? 0) + e3;
    }
    if (o3 >= 0) for (let [e3, r3] of a3.challenges.entries()) {
      if (r3.key !== t2) continue;
      let i3 = c2.ch ??= a3.challenges.map(() => 0), o4 = i3[e3] ?? 0;
      i3[e3] = Math.min(r3.need, o4 + n2), o4 < r3.need && i3[e3] >= r3.need && (c2.n = Math.min(a3.tiers?.at(-1)?.need ?? 1 / 0, (c2.n ?? 0) + r3.pts));
    }
    if (a3.id === `vanThuThanThu`) {
      for (let [t3, n3] of (a3.tiers ?? []).entries()) if ((c2.n ?? 0) >= n3.need && !X(c2.got, t3)) {
        let r3 = (n3.reward.items ?? []).filter((e3) => e3.id === we).reduce((e3, t4) => e3 + t4.qty, 0), i3 = e2.pets ??= { list: [] };
        i3.divineOwed = (i3.divineOwed ?? 0) + r3, c2.got |= 1 << t3;
      }
    }
    c2.at = r2, i2 = true;
  }
  return i2;
}
function gi(e2, t2, n2, r2) {
  let i2 = false;
  if (!(n2 > 0)) return false;
  for (let a2 of P) {
    if (a2.kind !== `task` && a2.kind !== `rank` || a2.count !== t2) continue;
    let o2 = J(a2, r2), s2 = e2.welfare?.ev?.[a2.id];
    !o2.live || !s2?.n || a2.weekly && s2.r !== o2.from || (s2.n = Math.max(0, s2.n - n2), i2 = true);
  }
  return i2;
}
var _i = 0.8, vi = (e2) => P.find((t2) => t2.kind === `task` && t2.premium?.length && J(t2, e2).live), yi = (e2, t2, n2) => Math.max(0, (t2.tiers?.at(-1)?.need ?? 0) - ((n2 === void 0 ? e2.welfare?.ev?.[t2.id] : jr(e2, t2, n2))?.n ?? 0));
function bi(e2, t2, n2, r2) {
  let i2 = gr(e2, t2, J(t2, r2).from);
  i2.n = Math.min(t2.tiers?.at(-1)?.need ?? 0, (i2.n ?? 0) + n2), i2.at = r2;
}
function xi(e2, t2) {
  let n2 = e2.welfare?.act;
  return !n2 || n2.day !== v(t2) ? 0 : te.reduce((e3, t3) => e3 + ((n2.n[t3.key] ?? 0) >= t3.need ? t3.points : 0), 0);
}
function Si(e2, t2) {
  let n2 = xi(e2, t2), r2 = Ue.filter((e3) => n2 >= e3).length, i2 = e2.welfare?.wheel, a2 = i2?.day === v(t2) ? i2.used : 0;
  return { earned: r2, left: Math.max(0, r2 - a2) };
}
var Ci = (e2) => 60 - (e2.welfare?.wheel?.pity ?? 0);
function wi(e2, t2) {
  let n2 = C.length - 1;
  if (Ci(e2) <= 1) return n2;
  let r2 = t2() * C.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 = 0; e3 < C.length; e3++) if (r2 -= C[e3].w, r2 < 0) return e3;
  return n2;
}
function Ti(e2, t2, n2) {
  let r2 = Z(e2), i2 = v(n2), a2 = r2.wheel;
  r2.wheel = { day: i2, used: (a2?.day === i2 ? a2.used : 0) + 1, pity: t2 === C.length - 1 ? 0 : (a2?.pity ?? 0) + 1 };
}
var Ei = [`sign`, `signBox`, `login7`, `online`, `level`, `card`, `life`, `vip`, `first`, `vipGift`, `act`, `event`, `fund`, `payDay`, `payWeek`, `payTotal`, `spendWeek`, `back`, `backCatch`], Q = (e2, t2) => ({ err: t2 ? { k: `msg.liveops.no.${e2}`, p: t2 } : { k: `msg.liveops.no.${e2}` } }), $ = (e2, t2) => t2 !== void 0 && Number.isInteger(t2) && t2 >= 0 && t2 < e2.length ? e2[t2] : void 0;
function Di(e2, t2, n2, r2) {
  let i2 = e2.welfare ?? {}, a2 = v(n2);
  if ((t2.phieu < 0 || t2.ngoc < 0) && (r2.k === `card` || r2.k === `life` || r2.k === `fund` || r2.k === `payDay` || r2.k === `payWeek` || r2.k === `payTotal` || r2.k === `spendWeek` || r2.k === `event` && r2.ev && (F[r2.ev]?.kind === `topup` || F[r2.ev]?.kind === `spend` || F[r2.ev]?.count === `festSpend` || F[r2.ev]?.count === `evChest`))) return Q(`refunded`);
  switch (r2.k) {
    case `sign`: {
      let e3 = On(n2), t3 = i2.sign?.month === e3 ? i2.sign : { month: e3, n: 0, last: ``, box: 0 };
      return t3.last === a2 ? Q(`signedToday`) : { err: null, reward: Le[Math.min(t3.n, Le.length - 1)], label: { k: `msg.liveops.label.sign`, p: { n: t3.n + 1 } }, mark: (r3) => {
        Z(r3).sign = { month: e3, n: t3.n + 1, last: a2, box: t3.box }, ui(r3, `sign`, 1, n2);
      } };
    }
    case `signBox`: {
      let e3 = $(Ce, r2.i), t3 = i2.sign;
      return e3 ? !t3 || t3.month !== On(n2) || t3.n < e3.need ? Q(`signNeed`, { n: e3.need }) : X(t3.box, r2.i) ? Q(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.signBox`, p: { n: e3.need } }, mark: (e4) => {
        Z(e4).sign.box |= 1 << r2.i;
      } } : Q(`noBox`);
    }
    case `login7`: {
      let e3 = $(Fe, r2.i), t3 = i2.login;
      return e3 ? (t3?.n ?? 0) <= r2.i ? Q(`loginNeed`, { n: r2.i + 1 }) : X(t3?.got, r2.i) ? Q(`got`) : { err: null, reward: e3, label: { k: `msg.liveops.label.login`, p: { n: r2.i + 1 } }, mark: (e4) => {
        Z(e4).login.got |= 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `online`: {
      let e3 = $(_e, r2.i), t3 = i2.online?.day === a2 ? i2.online : void 0;
      return e3 ? (t3?.min ?? 0) < e3.min ? Q(`onlineNeed`, { min: e3.min }) : X(t3?.got, r2.i) ? Q(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.online`, p: { min: e3.min } }, mark: (e4) => {
        Z(e4).online.got |= 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `level`: {
      let t3 = $(xe, r2.i);
      return t3 ? _(e2) < t3.level ? Q(`realmLow`) : X(i2.level, r2.i) ? Q(`got`) : { err: null, reward: t3.reward, label: { k: `msg.liveops.label.level` }, mark: (e3) => {
        let t4 = Z(e3);
        t4.level = (t4.level ?? 0) | 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `card`:
      return t2.cardUntil <= n2 ? Q(`noCard`) : i2.card === a2 ? Q(`gotToday`) : { err: null, reward: { khoa: 100 }, label: { k: `msg.liveops.label.card` }, mark: (e3) => {
        Z(e3).card = a2;
      } };
    case `life`:
      return Sn(t2) ? i2.life === a2 ? Q(`gotToday`) : { err: null, reward: { khoa: 50 }, label: { k: `msg.liveops.label.life` }, mark: (e3) => {
        Z(e3).life = a2;
      } } : Q(`noLife`);
    case `vip`: {
      let e3 = U(t2.topupVnd);
      return e3 < 1 ? Q(`vipNeed`, { n: 1 }) : i2.vip === a2 ? Q(`gotToday`) : { err: null, reward: M[e3].daily, label: { k: `msg.liveops.label.vip`, p: { n: e3 } }, mark: (e4) => {
        Z(e4).vip = a2;
      } };
    }
    case `first`: {
      let i3 = $(f, r2.i);
      return i3 ? Ur(e2, r2.i) ? Q(`got`) : t2.topupN < 1 ? Q(`firstTopup`) : t2.topupVnd < i3.need ? Q(`firstNeed`, { n: { $num: pn(i3.need) } }) : k() !== void 0 && ge(n2) < i3.day ? Q(`serverDay`, { n: i3.day }) : { err: null, reward: i3.reward, label: { k: `msg.liveops.label.first`, p: { n: i3.day } }, mark: (e3) => {
        let t3 = Z(e3);
        t3.firstGot = (t3.firstGot ?? 0) | 1 << r2.i, r2.i === 0 && (t3.first = true);
      } } : Q(`noTier`);
    }
    case `vipGift`: {
      let e3 = $(M, r2.i);
      return !e3 || r2.i === 0 ? Q(`noTier`) : U(t2.topupVnd) < r2.i ? Q(`vipNeed`, { n: r2.i }) : X(i2.vipGift, r2.i) ? Q(`got`) : { err: null, reward: e3.gift, label: { k: `msg.liveops.label.vipGift`, p: { n: r2.i } }, mark: (e4) => {
        let t3 = Z(e4);
        t3.vipGift = (t3.vipGift ?? 0) | 1 << r2.i;
      } };
    }
    case `fund`: {
      let t3 = r2.ev ?? `quyTruongThanh`, n3 = Kr(t3), i3 = n3 && $(n3.tiers, r2.i);
      return !n3 || !i3 ? Q(`noTier`) : Zr(e2, t3) ? Jr(e2, t3) < i3.need ? Q(n3.metric === `level` ? `realmLow` : `notYet`) : X(Qr(e2, t3), r2.i) ? Q(`got`) : { err: null, reward: i3.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `shop`, id: t3 } } }, mark: (e3) => ei(e3, t3, r2.i) } : Q(`buyFund`, { name: { $: `shop`, id: t3 } });
    }
    case `payDay`:
      return $n(t2, n2) < 2e4 ? Q(`payDayNeed`, { n: { $num: fn(Ie) } }) : i2.payDay === a2 ? Q(`gotToday`) : { err: null, reward: ne(a2), label: { k: `msg.liveops.label.payDay` }, mark: (e3) => {
        Z(e3).payDay = a2;
      } };
    case `payWeek`: {
      let e3 = $(Ae, r2.i), a3 = q(n2), o2 = i2.payWeek?.wk === a3 ? i2.payWeek.got : 0;
      return e3 ? nr(t2, n2) < e3.days ? Q(`payWeekNeed`, { n: e3.days }) : X(o2, r2.i) ? Q(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payWeek`, p: { n: e3.days } }, mark: (e4) => {
        Z(e4).payWeek = { wk: a3, got: o2 | 1 << r2.i };
      } } : Q(`noBox`);
    }
    case `payTotal`: {
      let e3 = $(ye, r2.i), a3 = q(n2), o2 = i2.payTotal?.wk === a3 ? i2.payTotal.got : 0;
      return e3 ? rr(t2, n2) < e3.need ? Q(`payTotalNeed`) : X(o2, r2.i) ? Q(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payTotal` }, mark: (e4) => {
        Z(e4).payTotal = { wk: a3, got: o2 | 1 << r2.i };
      } } : Q(`noTier`);
    }
    case `back`: {
      let t3 = $(se, r2.i), a3 = i2.back;
      return t3 ? !a3 || !ai(e2, n2) ? Q(`backExpired`) : a3.n <= r2.i ? Q(`loginNeed`, { n: r2.i + 1 }) : X(a3.got, r2.i) ? Q(`got`) : { err: null, reward: t3, label: { k: `msg.liveops.label.back`, p: { n: r2.i + 1 } }, mark: (e3) => {
        Z(e3).back.got |= 1 << r2.i;
      } } : Q(`noGift`);
    }
    case `backCatch`: {
      let t3 = $(d, r2.i), a3 = ue(_(e2), r2.i ?? -1), o2 = i2.back;
      return t3 === void 0 || !a3 ? Q(`noGift`) : !o2?.long || !ai(e2, n2) ? Q(`backExpired`) : (o2.pts ?? 0) < t3 ? Q(`backCatchNeed`, { n: t3 }) : X(o2.cg, r2.i) ? Q(`got`) : { err: null, reward: a3, label: { k: `msg.liveops.label.backCatch`, p: { n: t3 } }, mark: (e3) => {
        Z(e3).back.cg = (Z(e3).back.cg ?? 0) | 1 << r2.i;
      } };
    }
    case `spendWeek`: {
      let e3 = $(O, r2.i), a3 = q(n2), o2 = i2.spendWk?.wk === a3 ? i2.spendWk.got : 0;
      return e3 ? ar(t2, n2) < e3.need ? Q(`spendNeed`) : X(o2, r2.i) ? Q(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.spendWeek` }, mark: (e4) => {
        Z(e4).spendWk = { wk: a3, got: o2 | 1 << r2.i };
      } } : Q(`noTier`);
    }
    case `act`: {
      let t3 = $(c, r2.i);
      return t3 ? xi(e2, n2) < t3.need ? Q(`actNeed`, { n: t3.need }) : X(i2.act?.got, r2.i) ? Q(`boxOpened`) : { err: null, reward: Ai(e2, r2.i), label: { k: `msg.liveops.label.act`, p: { n: t3.need } }, mark: (e3) => {
        Z(e3).act.got |= 1 << r2.i;
      } } : Q(`noBox`);
    }
    case `event`: {
      let i3 = r2.ev && Object.hasOwn(F, r2.ev) ? F[r2.ev] : void 0, a3 = i3 && $((r2.p ? i3.premium : i3.tiers) ?? [], r2.i);
      if (!i3 || !a3) return Q(`noGift`);
      if (!Ar(i3, n2)) return { err: { k: `msg.liveops.eventClosed` } };
      let o2 = jr(e2, i3, n2);
      if (r2.p && !o2?.pass) return Q(`passNeed`);
      let s2 = i3.kind === `login` || i3.kind === `task` ? o2?.n ?? 0 : t2.events[i3.id] ?? 0, c2 = i3.pool && Or(i3.id);
      return (i3.pool ? s2 < i3.pool.min || !c2 || c2.sum < kr(a3.need, c2.heads) : s2 < a3.need) ? Q(`notYet`) : X(r2.p ? o2?.pg : o2?.got, r2.i) ? Q(`got`) : { err: null, reward: a3.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: i3.id } } }, mark: (e3) => {
        let t3 = (Z(e3).ev ??= {})[i3.id] ??= { got: 0 };
        r2.p ? t3.pg = (t3.pg ?? 0) | 1 << r2.i : t3.got |= 1 << r2.i;
      } };
    }
  }
}
function Oi(e2, t2) {
  let n2 = { titles: [], cos: [] }, r2 = U(t2.topupVnd), i2 = e2.titles?.own ?? [];
  for (let t3 = 1; t3 <= r2 && t3 < M.length; t3++) if (X(e2.welfare?.vipGift, t3)) for (let r3 of M[t3].gift.items ?? []) {
    if (e2.inventory.some((e3) => e3.id === r3.id)) continue;
    let t4 = N[r3.id]?.use?.title, a2 = Oe(r3.id);
    t4 && !i2.includes(t4) ? n2.titles.push(t4) : a2 && kt(e2, j[a2]) && !z(e2, a2) && n2.cos.push(a2);
  }
  return n2;
}
function ki(e2, t2, n2) {
  let r2 = [], i2 = (i3) => {
    Di(e2, t2, n2, i3).err === null && r2.push(i3);
  };
  i2({ k: `sign` }), Ce.forEach((e3, t3) => i2({ k: `signBox`, i: t3 })), Fe.forEach((e3, t3) => i2({ k: `login7`, i: t3 })), _e.forEach((e3, t3) => i2({ k: `online`, i: t3 })), xe.forEach((e3, t3) => i2({ k: `level`, i: t3 }));
  for (let e3 of [`card`, `life`, `vip`]) i2({ k: e3 });
  f.forEach((e3, t3) => i2({ k: `first`, i: t3 }));
  for (let e3 = 1; e3 < M.length; e3++) i2({ k: `vipGift`, i: e3 });
  for (let [e3, t3] of Object.entries(S)) t3.tiers.forEach((t4, n3) => i2({ k: `fund`, ev: e3, i: n3 }));
  i2({ k: `payDay` }), Ae.forEach((e3, t3) => i2({ k: `payWeek`, i: t3 })), ye.forEach((e3, t3) => i2({ k: `payTotal`, i: t3 })), O.forEach((e3, t3) => i2({ k: `spendWeek`, i: t3 })), se.forEach((e3, t3) => i2({ k: `back`, i: t3 })), d.forEach((e3, t3) => i2({ k: `backCatch`, i: t3 })), c.forEach((e3, t3) => i2({ k: `act`, i: t3 }));
  for (let e3 of P) (e3.tiers ?? []).forEach((t3, n3) => i2({ k: `event`, ev: e3.id, i: n3 })), (e3.premium ?? []).forEach((t3, n3) => i2({ k: `event`, ev: e3.id, i: n3, p: 1 }));
  return r2;
}
function Ai(e2, t2) {
  let n2 = c[t2];
  return n2 && (n2.gv && e2.gv ? ji([n2.reward, n2.gv]) : n2.reward);
}
function ji(e2) {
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
function Mi(e2, t2, n2) {
  let r2 = e2.welfare ?? {}, i2 = v(n2 - 864e5), a2 = q(n2 - 6048e5), o2 = [], s2 = [];
  if ((r2.paySwept ?? ``) < i2) {
    let e3 = [r2.payDay ?? ``, r2.paySwept ?? ``, er(n2)].reduce((e4, t3) => e4 > t3 ? e4 : t3);
    for (let [n3, a3] of Object.entries(t2.events)) {
      let t3 = n3.startsWith(`pay:`) ? n3.slice(4) : ``;
      t3 && t3 <= i2 && t3 >= e3 && t3 !== r2.payDay && t3 !== r2.paySwept && a3 >= 2e4 && o2.push({ label: { k: `msg.liveops.label.payDay` }, reward: ne(t3) });
    }
    s2.push((e4) => {
      Z(e4).paySwept = i2;
    });
  }
  if ((r2.payWkSwept ?? ``) < a2) {
    let i3 = w(n2) - (K(n2) + 6) % 7 * 864e5, c3 = er(n2);
    for (let n3 = 4; n3 >= 1; n3--) {
      let a3 = i3 - (n3 - 1) * 7 * 864e5 - 1, s3 = q(a3);
      if (!(s3 < c3 || s3 <= (r2.payWkSwept ?? ``))) for (let [n4, i4] of [[`payWeek`, Ae], [`payTotal`, ye], [`spendWeek`, O]]) {
        let c4 = n4 === `spendWeek` ? r2.spendWk : r2[n4];
        c4 && s3 < c4.wk || i4.forEach((r3, i5) => {
          let s4 = Di(e2, t2, a3, { k: n4, i: i5 });
          s4.err === null && o2.push({ label: s4.label, reward: s4.reward });
        });
      }
    }
    s2.push((e3) => {
      Z(e3).payWkSwept = a2;
    });
  }
  for (let t3 of P) {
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
    let t3 = r2.back, i3 = (t3 && n2 - t3.at >= 864e6 ? oi(t3) : 0) | (t3?.owe ?? 0);
    i3 && (d.forEach((t4, n3) => {
      let r3 = X(i3, n3) ? ue(_(e2), n3) : void 0;
      r3 && o2.push({ label: { k: `msg.liveops.label.backCatch`, p: { n: t4 } }, reward: r3 });
    }), s2.push((e3) => {
      let t4 = e3.welfare?.back;
      t4 && (n2 - t4.at >= 864e6 && t4.long && (t4.cg = (t4.cg ?? 0) | i3), delete t4.owe);
    }));
  }
  for (let r3 of P) {
    if (r3.weekly || !(r3.tiers || r3.premium)) continue;
    let i3 = J(r3.off ? { ...r3, off: void 0 } : r3, n2);
    if (!(n2 <= i3.to + 864e5)) for (let [n3, a3] of [[0, r3.tiers], [1, r3.premium]]) (a3 ?? []).forEach((a4, c3) => {
      let l3 = Di(e2, t2, i3.to, { k: `event`, ev: r3.id, i: c3, ...n3 ? { p: 1 } : {} });
      l3.err === null && (o2.push({ label: l3.label, reward: l3.reward }), s2.push(l3.mark));
    });
  }
  if (!s2.length) return null;
  let c2 = (e3) => s2.forEach((t3) => t3(e3));
  if (!o2.length) return { label: { $list: [] }, reward: null, mark: c2 };
  let l2 = ji(o2.map((e3) => e3.reward));
  return { label: { $list: [...new Map(o2.map((e3) => [JSON.stringify(e3.label), e3.label])).values()] }, reward: l2, mark: c2 };
}
var Ni = (e2) => e2.k === `first` || e2.k === `vipGift` || e2.k === `fund` || e2.k === `payDay` || e2.k === `payWeek` || e2.k === `payTotal` || e2.k === `spendWeek` || e2.k === `event` && (F[e2.ev]?.kind === `topup` || F[e2.ev]?.kind === `spend`) ? `topup` : e2.k === `act` || e2.k === `event` ? `activity` : `welfare`, Pi = (e2, t2, n2, r2) => t2 === `vanThuThanThu` ? cn(e2.pets, n2, r2 === void 0 ? void 0 : J(F[Se], r2).from) : e2.welfare?.ev?.[t2]?.ex?.[n2] ?? 0;
function Fi(e2, t2, n2) {
  let r2 = t2.exchange;
  if (!r2) return 0;
  let i2 = r2.offers.reduce((r3, i3, a2) => r3 + (i3.give.items?.some((e3) => n2(e3.id)) ? 0 : Math.max(0, i3.limit - Pi(e2, t2.id, a2)) * i3.cost), 0);
  return Math.max(0, i2 - I(e2.inventory, r2.token) - I(e2.overflow ?? [], r2.token));
}
function Ii(e2, t2, n2, r2, i2 = 1) {
  let a2 = e2.chest?.tok && Cr(e2.chest.tok.ev, r2) ? F[e2.chest.tok.ev] : void 0;
  if (!a2?.exchange) return;
  let o2 = Math.min(e2.chest.tok.qty * i2, Fi(t2, a2, n2));
  return o2 > 0 ? { id: a2.exchange.token, qty: o2 } : void 0;
}
var Li = (e2, t2 = 1) => (e2.items ?? []).map((e3) => ({ id: e3.id, qty: e3.qty * t2 }));
function Ri(e2, t2, n2, r2, i2 = 1, a2) {
  let o2 = et(e2);
  for (let e3 of Li(t2, i2)) if (!Qe(o2, e3.id, e3.qty, n2, r2, a2)) return false;
  return e2.splice(0, e2.length, ...o2), true;
}
function zi(e2, t2 = 1) {
  let n2 = Li(e2, t2).map((e3) => `${N[e3.id]?.name ?? e3.id}${e3.qty > 1 ? ` ×${e3.qty}` : ``}`);
  return e2.khoa && n2.push(`${(e2.khoa * t2).toLocaleString(`vi-VN`)} Tiên Ngọc khoá`), e2.linhThach && n2.push(`${(e2.linhThach * t2).toLocaleString(`vi-VN`)} linh thạch`), n2.join(` · `);
}
export { qn as $, Dt as $n, W as $t, Ni as A, Qt as An, Li as At, Wr as B, an as Bn, gn as Bt, Zn as C, $t as Cn, dr as Ct, Hr as D, Bt as Dn, qr as Dt, Vr as E, Vt as En, Ri as Et, jr as F, H as Fn, Fn as Ft, Jr as G, Lt as Gn, or as Gt, $r as H, Rt as Hn, sr as Ht, J as I, Wt as In, Nn as It, ni as J, ht as Jn, gi as Jt, Yr as K, Gt as Kn, ar as Kt, Fi as L, Jt as Ln, Br as Lt, mi as M, nn as Mn, xn as Mt, Cr as N, zt as Nn, gr as Nt, Ii as O, Nt as On, Fr as Ot, Or as P, It as Pn, Dr as Pt, Jn as Q, vt as Qn, Pr as Qt, Pi as R, Kt as Rn, Lr as Rt, Rn as S, Ut as Sn, fr as St, Di as T, V as Tn, Sr as Tt, Kr as U, on as Un, cr as Ut, Ur as V, Pt as Vn, yn as Vt, Qr as W, Ft as Wn, ir as Wt, Xr as X, mt as Xn, En as Xt, ti as Y, st as Yn, Mr as Yt, Kn as Z, kt as Zn, ri as Zt, ai as _, cn as _n, dt as _r, bi as _t, vr as a, On as an, lt as ar, vi as at, zn as b, Ht as bn, L as br, er as bt, _i as c, pn as cn, yt as cr, Wn as ct, Ai as d, q as dn, St as dr, Xn as dt, dn as en, ut as er, bn as et, xi as f, Ti as fn, xt as fr, Tn as ft, si as g, sn as gn, gt as gr, $n as gt, li as h, Si as hn, _t as hr, rr as ht, Ei as i, kn as in, wt as ir, wr as it, ki as j, tn as jn, zi as jt, Ar as k, Zt as kn, Ir as kt, Pn as l, hn as ln, At as lr, Hn as lt, hi as m, wi as mn, jt as mr, wn as mt, An as n, Oi as nn, z as nr, xr as nt, ln as o, G as on, ct as or, Mi as ot, ui as p, Ci as pn, Ct as pr, Cn as pt, Zr as q, ot as qn, ji as qt, Tr as r, un as rn, bt as rr, Sn as rt, di as s, fn as sn, R as sr, Gn as st, jn as t, U as tn, B as tr, ii as tt, lr as u, tr as un, Tt as ur, Un as ut, Nr as v, Yt as vn, it as vr, yi as vt, Mn as w, Mt as wn, kr as wt, Bn as x, qt as xn, Qn as xt, Vn as y, Xt as yn, at as yr, nr as yt, ur as z, en as zn, In as zt };
