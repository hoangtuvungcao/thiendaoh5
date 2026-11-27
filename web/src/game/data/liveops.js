// Thiên Kiếp Lục — src/game/data/liveops.js
import { fn as e, xt as t } from "./nguyenThan.js";
import { $f as n, As as r, Ba as i, Cs as a, Ds as o, El as s, Fs as c, Ga as l, Go as u, Ia as d, Ip as f, Ja as ee, Ko as p, Lo as m, Mp as te, Ms as ne, Ns as re, Oa as ie, Pp as ae, Qf as oe, Qs as h, Rp as se, Rs as ce, Sa as g, Ts as _, Up as le, Wo as ue, Xa as de, Yo as fe, Zl as pe, _n as me, _s as he, ag as ge, as as _e, au as ve, bs as v, dg as ye, do as be, ds as xe, el as Se, eo as Ce, gs as we, ha as y, im as Te, js as b, lo as Ee, ma as De, mg as Oe, oa as ke, oo as Ae, os as x, po as je, ps as Me, qa as S, qo as C, sa as Ne, sn as w, to as T, ua as Pe, uo as E, ws as Fe, xg as D, ys as Ie, zs as Le, zu as Re } from "./maps.js";
import { Hi as ze, Ua as Be, Wa as Ve, _o as He, ao as O, lo as Ue, oo as k } from "./tongVan.js";
import { Kc as We, Si as Ge, Vo as Ke, Zs as qe, ic as A, qa as Je } from "./tinhVuc.js";
import { Mt as Ye, et as Xe } from "./companion.v2.js";
import { a as Ze, u as Qe } from "./cosmetic.js";
var $e = [{ id: `thanhLong`, tu: [`horn`, `neck`, `root`, `room`, `heart`, `tail`, `basket`] }, { id: `huyenVu`, tu: [`dipper`, `ox`, `girl`, `emptiness`, `rooftop`, `encampment`, `wall`] }, { id: `bachHo`, tu: [`legs`, `bond`, `stomach`, `hairyHead`, `net`, `turtleBeak`, `threeStars`] }, { id: `chuTuoc`, tu: [`well`, `ghost`, `willow`, `star`, `extendedNet`, `wings`, `chariot`] }], j = $e.map((e2) => e2.id), et = (e2) => j.includes(e2), tt = () => ({ n: { thanhLong: 0, huyenVu: 0, bachHo: 0, chuTuoc: 0 }, luc: 0, wp: 0 }), M = (e2) => e2 ? j.reduce((t2, n2) => t2 + (e2.n[n2] ?? 0), 0) : 0, nt = (e2) => 3 + Math.floor(e2 / 8), rt = (e2, t2) => {
  let n2 = 0;
  for (let r2 = 0; r2 < t2; r2++) n2 += nt(e2 + r2);
  return n2;
}, it = (e2) => e2 ? j.reduce((t2, n2) => t2 + Math.floor((e2.n[n2] ?? 0) / 4), 0) : 0;
function at(e2, t2) {
  let n2 = e2?.n[t2] ?? 0;
  return n2 >= 28 ? null : { tu: $e.find((e3) => e3.id === t2).tu[Math.floor(n2 / 4)], sao: n2 % 4 + 1 };
}
var ot = (e2, t2, n2) => (e2?.n[t2] ?? 0) >= 28 ? `full` : !Number.isInteger(n2) || n2 < 1 || (e2?.n[t2] ?? 0) + n2 > 28 ? `k` : null, st = { thanhLong: { patkPct: 45e-5, matkPct: 45e-5 }, huyenVu: { maxHpPct: 15e-4, defPct: 9e-4, resPct: 9e-4 }, bachHo: { critDmg: 125e-5 }, chuTuoc: { dmgPct: 4e-4 } }, ct = { thanhLong: { patkPct: 7e-3, matkPct: 7e-3 }, huyenVu: { maxHpPct: 9e-3, dmgTakenPct: -9e-3 }, bachHo: { crit: 9e-3 }, chuTuoc: { pen: 0.013 } }, lt = { maxHpPct: 25e-4, patkPct: 25e-4, matkPct: 25e-4, defPct: 25e-4, resPct: 25e-4 }, ut = 1e5, dt = (e2, t2) => ({ tuy: 4 + Math.floor(e2 / 4), linhThach: Math.round(0.02 * Ee(t2) * (1 + e2 / 30) / 100) * 100 }), ft = (e2, t2) => {
  let n2 = 0;
  for (let r2 = e2; r2 < t2; r2++) n2 += 4 + Math.floor(r2 / 4);
  return n2;
}, pt = (e2, t2 = 0) => {
  let n2 = t2;
  for (; e2 >= 4 + Math.floor(n2 / 4); ) e2 -= 4 + Math.floor(n2 / 4), n2++;
  return n2;
}, mt = { maxHpPct: 25e-5, patkPct: 25e-5, matkPct: 25e-5, defPct: 25e-5, resPct: 25e-5 }, ht = (e2) => M(e2) >= 112 ? 1 / 0 : 10 * it(e2), N = [{ w: 62, dang: 2, tuy: 0 }, { w: 25, dang: 5, tuy: 0 }, { w: 10, dang: 0, tuy: 10 }, { w: 3, dang: 30, tuy: 30, top: true }], gt = N.findIndex((e2) => e2.top);
function _t(e2, t2) {
  let n2 = gt;
  if (t2 + 1 < 40) {
    let t3 = e2() * 100;
    for (let e3 = 0; e3 < N.length; e3++) if ((t3 -= N[e3].w) < 0) {
      n2 = e3;
      break;
    }
  }
  return { i: n2, wp: n2 === gt ? 0 : t2 + 1 };
}
var vt = (e2, t2) => e2?.free === d(t2) ? 0 : 1, yt = 9999, bt = (e2) => M(e2) >= 112, xt = (e2, t2) => Math.max(0, Re.day - (e2?.drop?.day === d(t2) ? e2.drop.n : 0));
function St(e2, t2) {
  let n2 = d(t2);
  e2.drop = { day: n2, n: (e2.drop?.day === n2 ? e2.drop.n : 0) + 1 };
}
var Ct = (e2, t2) => Object.fromEntries(Object.entries(e2).map(([e3, n2]) => [e3, n2 * t2]));
function wt(e2) {
  if (!e2) return {};
  let n2 = [], r2 = 0;
  for (let t2 of j) {
    let i2 = Math.max(0, Math.min(28, e2.n[t2] ?? 0));
    i2 && n2.push(Ct(st[t2], i2)), i2 >= 28 && (n2.push(ct[t2]), r2++);
  }
  return r2 === j.length && n2.push(lt), e2.luc > 0 && n2.push(Ct(mt, e2.luc)), t(n2);
}
var Tt = (e2) => e2 ? M(e2) * 1e3 + e2.luc : 0;
function Et(e2, t2, r2, i2) {
  if (e2.crossHome || !Number.isSafeInteger(r2) || r2 <= 0 || w(e2) < 9 || !Ye(e2)) return false;
  let a2 = n.findIndex((e3) => e3.key === t2), o2 = n[a2];
  if (!o2) return false;
  let s2 = d(i2), c2 = e2.pets.event;
  if (c2?.day === s2 && (c2.got ?? 0) & 1 << a2) return false;
  let l2 = k[te];
  if (!l2 || !U(l2, i2).live) return false;
  let u2 = e2.pets.event ??= {};
  u2.day !== s2 && (u2.day = s2, u2.n = n.map(() => 0), u2.got = 0);
  let f2 = u2.n ??= n.map(() => 0);
  return f2[a2] = Math.min(o2.need, (f2[a2] ?? 0) + r2), f2[a2] >= o2.need && (u2.got = (u2.got ?? 0) | 1 << a2, u2.owed = (u2.owed ?? 0) + o2.give), true;
}
function Dt(e2, t2, n2) {
  let r2 = e2?.event?.shop;
  return !r2 || n2 !== void 0 && r2.r !== n2 ? 0 : oe[t2]?.group === `skills` ? r2.ex.reduce((e3, t3, n3) => e3 + (oe[n3]?.group === `skills` ? t3 : 0), 0) : r2.ex[t2] ?? 0;
}
var Ot = { ngoc: 0, khoa: 0, ltThuong: 0, phieu: 0, topupVnd: 0, topupN: 0, firstPkgs: [], cardUntil: 0, events: {} }, P = (e2) => {
  let t2 = 0;
  for (let n2 = 0; n2 < r.length; n2++) e2 >= r[n2].need && (t2 = n2);
  return t2;
}, kt = (e2) => r[P(e2)], At = (e2) => r[e2]?.bagSlots ?? 0, jt = (e2) => Math.round(e2 * 5 / 1e3), Mt = (e2) => Math.round(e2 * 1 / 1e3), Nt = (() => {
  let e2 = { ...i };
  for (let t2 of T) {
    let n2 = t2.give.items;
    n2?.length === 1 && !t2.give.linhThach && !t2.vip && !t2.stock && !t2.event && !t2.tier && !t2.offer && !n2[0].id.startsWith(`gem_thai_`) && (e2[n2[0].id] = Math.min(e2[n2[0].id] ?? 1 / 0, t2.price / n2[0].qty));
  }
  for (let t2 of [`kim`, `moc`, `thuy`, `hoa`, `tho`]) e2[`gem_${t2}_3`] = 9 * e2[`gem_${t2}_1`];
  e2.hopTienBinh = e2.hopSoDuyen1 = e2.hopSoDuyen2 = e2.hopSoDuyen3 = e2.hopTienKhi, e2.thanTuongHon = 215, e2.linhThachLenh = 1e3, e2.thuCuPhien = e2.linhThuTinh / 2, e2.thanThuTinh = 5 * e2.linhThuTinh, e2[f] = 100;
  for (let t2 of ae) e2[se(t2)] = 1e4;
  return e2;
})(), Pt = (e2) => !!e2.give.items?.some((e3) => Object.hasOwn(i, e3.id)), Ft = (e2) => Nt[e2], F = (e2, t2 = T) => {
  if (Object.hasOwn(i, e2)) return i[e2];
  let n2 = It(e2, t2).map((e3) => e3.price / e3.give.items[0].qty);
  return n2.length ? Math.min(...n2) : 1 / 0;
}, It = (e2, t2) => t2.filter((t3) => !t3.vip && !t3.event && !t3.bt && !t3.offer && t3.tab !== `limit` && t3.pay.includes(`ngoc`) && t3.give.items?.length === 1 && t3.give.items[0].id === e2 && !t3.give.khoa && !t3.give.linhThach), Lt = (e2, t2) => It(e2, t2).filter((e3) => !(e3.unlimited && t2.find((t3) => t3.id === e3.afterOf)?.ramp)).reduce((e3, t3) => e3 + (t3.unlimited ? 1 / 0 : t3.give.items[0].qty * t3.limit.n * (t3.limit.per === `day` ? 7 : 1)), 0), Rt = (e2) => {
  let t2 = (e2.give.khoa ?? 0) + (e2.give.linhThach ?? 0) * de + (e2.give.items ?? []).reduce((e3, t3) => e3 + be(t3.id) * t3.qty, 0);
  return e2.pay.length === 1 && e2.pay[0] === `phieu` ? t2 / S : t2;
};
function zt(e2 = T) {
  let t2 = [], n2 = (t3) => l[t3] ?? F(t3, e2);
  for (let r2 of new Set(e2.flatMap((e3) => e3.offer && E(e3.offer) ? [e3.offer] : []))) {
    let i2 = B(r2, e2), a2 = `thang ${r2}`, o2 = {}, s2 = !!Ae[r2]?.kp, c2 = i2.filter((e3) => e3.tier <= 4), l2 = i2.filter((e3) => e3.tier === 5);
    if (e2.some((e3) => e3.offer === r2 && !e3.tier) || l2.length > 1) {
      t2.push(`${a2}: mỗi tầng một mục, tầng 1–5`);
      continue;
    }
    if (s2 ? c2.length || !l2.length : c2.length !== 4 || c2.some((e3, t3) => e3.tier !== t3 + 1)) {
      t2.push(s2 ? `${a2}: dòng Kim Phiếu chỉ có tầng 5` : `${a2}: cần đúng 4 tầng 1–4 (+ tầng 5 Kim Phiếu tuỳ chọn)`);
      continue;
    }
    c2.forEach((n3, r3) => {
      let i3 = n3.was ?? 0, s3 = n3.price / i3, l3 = c2[r3 - 1];
      (n3.limit.per !== `week` || n3.limit.n !== 1 || n3.pay.length !== 1 || n3.pay[0] !== `ngoc` || n3.seg !== void 0) && t2.push(`${a2} tầng ${r3 + 1}: 1 lần / tuần, chỉ ngọc thường, không seg`), (r3 === 0 ? !(s3 >= 0.35 && s3 <= 0.5) : !(s3 >= 0.5 && s3 <= 0.7)) && t2.push(`${a2} tầng ${r3 + 1}: giá / giá gạch ${s3.toFixed(2)} ngoài dải`), l3 && (n3.price <= l3.price || i3 <= l3.was || n3.price > 3 * l3.price || s3 < l3.price / l3.was) && t2.push(`${a2} tầng ${r3 + 1}: giá + giá gạch tăng ngặt, bước giá ≤ ×3, tỉ lệ không giảm`);
      let u3 = (n3.give.items ?? []).reduce((t3, n4) => t3 + F(n4.id, e2) * n4.qty, 0);
      Math.abs(i3 - u3) <= u3 * 0.02 || t2.push(`${a2} tầng ${r3 + 1}: giá gạch ${i3} ≠ giá lẻ ${Math.round(u3)}`);
      for (let e3 of n3.give.items ?? []) o2[e3.id] = (o2[e3.id] ?? 0) + e3.qty;
    });
    for (let [n3, r3] of Object.entries(o2)) {
      let i3 = Lt(n3, e2);
      r3 > i3 && t2.push(`${a2}: ${n3} ${r3} > lượng bán lẻ một tuần ${i3}`);
    }
    if (!s2) {
      let e3 = Ae[r2]?.deep, [n3, i3] = [c2[0].price, c2[1].price];
      (e3 ? n3 > 250 : n3 > 98 || n3 + i3 > 200) && t2.push(`${a2}: giá tầng đầu vượt trần (${e3 ? `tầng 1 ≤ 250` : `tầng 1 ≤ 98, tầng 1 + 2 ≤ 200`})`);
    }
    let u2 = l2[0];
    if (!u2) continue;
    let d2 = u2.was ?? 0, f2 = u2.price / d2, p2 = c2[3], m2 = (u2.give.items ?? []).reduce((e3, t3) => e3 + n2(t3.id) * t3.qty, 0) / S;
    (u2.limit.per !== `week` || u2.limit.n !== 1 || u2.pay.length !== 1 || u2.pay[0] !== `phieu` || u2.seg !== void 0) && t2.push(`${a2} tầng 5: 1 lần / tuần, chỉ Kim Phiếu, không seg`), Math.abs(d2 - m2) <= m2 * 0.02 || t2.push(`${a2} tầng 5: giá gạch ${d2} ≠ giá lẻ ${Math.round(m2)} Kim Phiếu`), f2 >= 0.55 && f2 <= 0.65 || t2.push(`${a2} tầng 5: giá / giá gạch ${f2.toFixed(2)} ngoài dải 0,55–0,65`), p2 && (u2.price * S <= p2.price || u2.price * S > 3 * p2.price || u2.price * ee / (d2 * S) < p2.price / p2.was) && t2.push(`${a2} tầng 5: quy ngọc phải > tầng 4, bước ≤ ×3, tỉ lệ theo gói tốt nhất ≥ tầng 4`);
    for (let n3 of u2.give.items ?? []) {
      let r3 = Lt(n3.id, e2), i3 = (o2[n3.id] ?? 0) + n3.qty;
      r3 > 0 && r3 < 1 / 0 && i3 > 2 * r3 && t2.push(`${a2}: ${n3.id} ${i3} (5 tầng) > 2 × lượng bán lẻ một tuần ${r3}`);
    }
  }
  return t2;
}
var Bt = (e2) => (e2.khoa ?? 0) + (e2.items ?? []).reduce((e3, t2) => e3 + (Nt[t2.id] ?? 0) * t2.qty, 0), Vt = (e2) => o.some((t2) => t2.life && (e2.events?.[c(t2.id)] ?? 0) > 0), Ht = (e2, t2) => `pw:${e2}:${Ge(t2)}`, Ut = (e2, t2, n2) => e2.week ? Math.max(0, e2.week - (t2.events?.[Ht(e2.id, n2)] ?? 0)) : 1 / 0, Wt = (e2) => !!e2.items?.length && !e2.week;
function Gt(e2, t2) {
  let n2 = !t2.includes(e2.id) && !e2.cardDays && !e2.life && !e2.items;
  return { ngoc: e2.ngoc + (n2 ? 0 : e2.bonus), khoa: n2 ? e2.ngoc : 0, first: n2 };
}
var Kt = /* @__PURE__ */ new Map(), I = (e2) => {
  let t2 = Kt.get(e2);
  return t2 === void 0 && Kt.set(e2, t2 = Date.parse(`${e2.replace(` `, `T`)}:00Z`)), t2 - ie();
}, qt = (e2) => d(e2).slice(0, 7), L = (e2) => new Date(e2 + ie()).getUTCDay(), Jt = (e2) => {
  let [, t2, n2] = d(e2).split(`-`);
  return `${n2}/${t2}`;
}, Yt = 0.15, Xt = 0.5;
function Zt(e2, t2, n2 = y() ?? null) {
  let r2 = ke(t2, n2);
  if (n2 === null || Ne(r2) <= 1) return 0;
  let i2 = Math.max(0, (r2 - 1) * 9 - e2) * Yt;
  return Math.min(3, i2 + Math.min(Xt, i2));
}
function Qt(e2, t2) {
  return e2.limit.per === `ever` || e2.vip || e2.stock || e2.event || e2.unlimited || e2.gv || e2.offer ? e2.limit.n : Math.ceil(e2.limit.n * (r[t2]?.shopMult ?? 1));
}
var R = [1, 1.5, 2, 3], $t = (e2, t2) => Qt(e2, t2) * (e2.ramp ? Math.min(R.length, e2.ramp === true ? R.length : e2.ramp) : 1);
function en(e2, t2, n2) {
  let r2 = Qt(e2, t2), i2 = e2.ramp ? Math.floor(n2 / r2) : 0, a2 = R[i2];
  return n2 >= $t(e2, t2) || a2 === void 0 ? null : { price: Math.ceil(e2.price * a2), mult: a2, step: i2, end: (i2 + 1) * r2 };
}
var tn = (e2) => {
  let t2 = D(w(e2)), n2 = /* @__PURE__ */ new Map();
  for (let e3 of le) !e3.retired && e3.tier <= t2 && e3.tier > (n2.get(e3.slot)?.tier ?? 0) && n2.set(e3.slot, e3);
  return ye.flatMap((e3) => n2.get(e3) ?? []);
}, nn = (e2, t2) => {
  let n2 = h[e2]?.box;
  return n2 ? n2.unique ? t2 ? tn(t2).map((e3) => e3.slot) : [...ge] : n2.slots ?? [...ye] : [];
};
function rn(e2, t2, n2) {
  let r2 = h[t2]?.box;
  if (!r2 || !nn(t2, e2).includes(n2)) return null;
  if (r2.unique) {
    let t3 = tn(e2).find((e3) => e3.slot === n2);
    return t3.perSect ? `${t3.id}_${e2.sect}` : t3.id;
  }
  let i2 = r2.tier ?? D(w(e2)), a2 = typeof r2.set == `string` ? r2.set : r2.set ? Te.find((e3) => e3.tier === i2)?.id : void 0;
  if (r2.set && !a2) return null;
  let o2 = a2 ? Se(a2, n2, e2.sect, i2) : n2 === `weapon` ? `wp_${e2.sect}_${i2}` : `${n2}_${i2}`;
  return h[o2]?.slot === n2 ? o2 : null;
}
function an(e2, t2, n2) {
  if (h[t2]?.box?.tier) return null;
  let r2 = Oe[D(w(e2))];
  if (r2 === void 0) return null;
  let i2 = rn({ ...e2, ...me(r2) }, t2, n2);
  return i2 ? { id: i2, at: r2 } : null;
}
function on(e2, t2, n2) {
  let r2 = h[rn(e2, t2, n2) ?? ``], i2 = r2?.reqLevel ?? 0;
  return r2 && ((r2.tier ?? 0) < D(w(e2)) || me(i2).realm < e2.realm) ? { req: i2 } : null;
}
var sn = (e2, t2, n2, r2) => e2.welfare?.offers?.find((e3) => e3.k === t2 && e3.until > n2 && (r2 === void 0 || (e3.e ?? je(t2, 1)?.id) === r2))?.until;
function cn(e2, t2, n2, r2, i2 = E(t2) ? 2 : 3) {
  let a2 = e2.welfare, o2 = a2?.ofDay?.day === d(n2) ? a2.ofDay.k : [];
  if (Ce.includes(t2) && a2?.ofOnce?.includes(fn(t2, r2))) return `once`;
  if (o2.includes(t2)) return `today`;
  let s2 = z(t2);
  return s2 === `kp` ? null : o2.filter((e3) => z(e3) === s2).length >= i2 || s2 === `up` && (a2?.offers ?? []).filter((e3) => z(e3.k) === `up` && e3.until > n2).length >= i2 ? `day` : s2 === `up` && a2?.offers?.some((e3) => !E(e3.k) && e3.until > n2) ? `joy` : null;
}
var z = (e2) => E(e2) ? Ae[e2]?.kp ? `kp` : `up` : `joy`, ln = (e2, t2, n2, r2, i2) => !cn(e2, t2, n2, r2, i2), un = (e2, t2) => A(e2.inventory, t2) + A(e2.bank?.items ?? [], t2), B = (e2, t2 = T) => t2.filter((t3) => t3.offer === e2 && t3.tier).sort((e3, t3) => e3.tier - t3.tier), dn = (e2, t2) => B(e2).find((e3) => (t2[e3.id] ?? 0) < e3.limit.n), fn = (e2, t2) => t2 && T.find((e3) => e3.id === t2)?.seg === 0 ? `${e2}.s0` : e2;
function pn(e2, t2, n2, r2, i2 = {}) {
  if (!ln(e2, t2, n2, r2, i2.max)) return null;
  let a2 = e2.welfare ??= {}, o2 = d(n2), s2 = Ce.includes(t2);
  a2.ofDay = { day: o2, k: [...(a2.ofDay?.day === o2 ? a2.ofDay : { day: o2, k: [] }).k, t2] }, s2 && (a2.ofOnce = [...a2.ofOnce ?? [], fn(t2, r2)]);
  let c2 = n2 + (i2.ms ?? 36e5);
  return a2.offers = [...(a2.offers ?? []).filter((e3) => e3.until > n2 && e3.k !== t2), { k: t2, until: c2, ...r2 ? { e: r2 } : {} }], c2;
}
var mn = (e2, t2) => {
  let n2 = e2.welfare?.bt;
  return n2 && n2.until > t2 ? n2 : void 0;
}, V = (e2) => `pay:${e2}`, hn = (e2, t2) => e2.events[V(d(t2))] ?? 0, H = (e2) => d(g(e2) - (L(e2) + 6) % 7 * 864e5), gn = (e2) => H(e2 - 24192e5);
function _n(e2, t2) {
  let n2 = g(t2) - (L(t2) + 6) % 7 * 864e5;
  return Array.from({ length: 7 }, (t3, r2) => e2.events[V(d(n2 + r2 * 864e5))] ?? 0);
}
var vn = (e2, t2) => _n(e2, t2).filter((e3) => e3 >= he).length, yn = (e2, t2) => _n(e2, t2).reduce((e3, t3) => e3 + t3, 0), bn = (e2) => `spend:${e2}`, xn = (e2, t2) => e2.events[bn(H(t2))] ?? 0, Sn = (e2) => [...G(e2, `spend`).map((e3) => e3.id), bn(H(e2))], Cn = (e2, t2) => `sold:${e2}:${t2}`, wn = (e2) => [...Sn(e2), ...new Set(O.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend` || e3.count === `evChest`)).flatMap((t2) => {
  let n2 = U(t2, e2);
  return (Number.isFinite(n2.to) ? [n2, U(t2, n2.to + 1)] : [n2]).filter((t3) => e2 >= t3.from - 6048e5 && e2 <= t3.to).map((e3) => Cn(t2.id, t2.weekly ? e3.from : 0));
}))], Tn = 6048e5;
function En(e2, t2, n2) {
  let r2 = O.filter((e3) => e3.kind === `rank` && (e3.count === `spend` || e3.count === `festSpend`)), i2 = (t3) => {
    let n3 = {}, i3 = (e3, t4) => {
      t4 > 0 && (n3[e3] = (n3[e3] ?? 0) + t4);
    };
    for (let n4 = e2.length - 1, a3 = t3; n4 >= 0 && a3 > 0; n4--) {
      let t4 = e2[n4], o3 = Math.min(a3, t4.ngoc + t4.phieu * 5), s3 = Math.min(o3, t4.ngoc);
      a3 -= o3;
      for (let e3 of Sn(t4.at)) i3(e3, s3);
      for (let e3 of r2) {
        let n5 = U(e3, t4.at);
        n5.live && i3(Cn(e3.id, e3.weekly ? n5.from : 0), e3.count === `festSpend` ? o3 : s3);
      }
    }
    return n3;
  }, a2 = (e3) => Object.entries(e3).every(([e4, t3]) => {
    let r3 = e4.startsWith(`spend:`) ? _ : e4.startsWith(`sold:`) ? void 0 : k[e4]?.tiers, i3 = n2[e4] ?? 0, a3 = Math.max(0, ...(r3 ?? []).filter((e5) => e5.need <= i3).map((e5) => e5.need));
    return a3 === 0 || i3 - t3 >= a3;
  }), o2 = 0, s2 = Math.max(0, Math.floor(t2));
  for (; o2 < s2; ) {
    let e3 = Math.ceil((o2 + s2) / 2);
    a2(i2(e3)) ? o2 = e3 : s2 = e3 - 1;
  }
  return { ngoc: o2, back: i2(o2) };
}
var Dn = (e2, t2) => e2 === `day` ? d(t2) : e2 === `week` ? Ge(t2) : `ever`;
function On(e2, t2) {
  if (e2 === `ever`) return 1 / 0;
  let n2 = g(t2) + 864e5;
  return e2 === `day` ? n2 : n2 + (7 - L(t2)) % 7 * 864e5;
}
function U(e2, t2) {
  const opening = y();
  if (Number.isFinite(opening) && t2 < opening) {
    const next = U_calendarOriginal(e2, opening);
    return { ...next, live: false, from: Math.max(opening, next.from) };
  }
  const s2 = globalThis.__tklTestActivityWindows?.["event:" + e2.id];
  const result = s2 && t2 >= s2.startsAt && t2 < s2.endsAt ? { live: true, from: s2.startsAt, to: s2.endsAt } : U_calendarOriginal(e2, t2);
  if (Number.isFinite(opening) && result.from < opening) return { ...result, live: result.live && result.to >= opening, from: opening };
  return result;
}
function U_calendarOriginal(e2, t2) {
  if (e2.off || !Pe(e2)) return { live: false, from: 1 / 0, to: 1 / 0 };
  if (e2.open) {
    let n3 = kn(e2.open);
    return n3 ? { live: t2 >= n3.from && t2 <= n3.to, ...n3 } : { live: false, from: 1 / 0, to: 1 / 0 };
  }
  if (e2.weekly) {
    if (e2.rotate) {
      let n4 = An(e2.rotate, t2), r4 = e2.rotate.every * W, i3 = (t3) => e2.kind === `task` && (e2.rotate.span ?? 1) === 1 && Fn(t3);
      if (!i3(n4.from)) return n4;
      for (let e3 = 1; e3 <= 60; e3++) if (!i3(n4.from + e3 * r4)) return { live: false, from: n4.from + e3 * r4, to: n4.to + e3 * r4 };
      return { live: false, from: 1 / 0, to: 1 / 0 };
    }
    let n3 = Nn(e2.weekly, t2), r3 = e2.cycle;
    if (!r3) return n3;
    let i2 = (t3) => In(r3, t3) && !(e2.kind === `task` && Fn(t3));
    if (i2(n3.from)) return n3;
    for (let e3 = 1; e3 <= 60; e3++) if (i2(n3.from + e3 * W)) return { live: false, from: n3.from + e3 * W, to: n3.to + e3 * W };
    return { live: false, from: 1 / 0, to: 1 / 0 };
  }
  let n2 = I(e2.from), r2 = I(e2.to) + 59999;
  if (e2.kind === `topup` || e2.kind === `spend`) {
    let e3 = kn(Ue.open), t3 = e3 && g(e3.to) + 864e5;
    if (e3 && t3 && n2 < t3 && r2 >= e3.from) {
      let i2 = e3.from - n2, a2 = r2 - t3;
      if (i2 <= 0 && a2 < 0) return { live: false, from: 1 / 0, to: 1 / 0 };
      i2 > a2 ? r2 = e3.from - 1 : n2 = t3;
    }
  }
  return { live: t2 >= n2 && t2 <= r2, from: n2, to: r2 };
}
function kn(e2) {
  let t2 = y();
  if (t2 === void 0) return null;
  let n2 = g(t2), [r2, i2] = (e2.at ?? `22:00`).split(`:`).map(Number);
  return { from: Math.max(t2, n2 + (e2.from - 1) * 864e5), to: n2 + (e2.to - 1) * 864e5 + ((r2 ?? 22) * 60 + (i2 ?? 0)) * 6e4 - 1 };
}
var W = 6048e5;
function An(e2, t2) {
  let n2 = e2.every * W, r2 = (e2.span ?? 1) * W, i2 = I(`${e2.from} 00:00`) + e2.at * W, a2 = i2 + Math.max(0, Math.floor((t2 - i2) / n2)) * n2;
  return t2 < a2 + r2 ? { live: t2 >= a2, from: a2, to: a2 + r2 - 1 } : { live: false, from: a2 + n2, to: a2 + n2 + r2 - 1 };
}
var jn = (e2) => !!e2.weekly && (e2.weekly.length < 7 || !!e2.rotate);
function Mn(e2, t2, n2) {
  let r2 = (q(e2).ev ??= {})[t2.id] ??= { got: 0 };
  return !t2.weekly || r2.r === n2 ? r2 : (t2.rotate && (r2.r !== void 0 && ((r2.n ?? 0) > 0 || r2.pass) && (r2.old = { r: r2.r, n: r2.n ?? 0, got: r2.got, ...r2.pass ? { pass: true, pg: r2.pg ?? 0 } : {} }), delete r2.pass, delete r2.pg, delete r2.ch, delete r2.last), r2.r = n2, r2.n = 0, r2.got = 0, r2);
}
function Nn(e2, t2) {
  let n2 = new Set(e2), r2 = g(t2), i2 = (e3) => n2.has(((L(t2) + e3) % 7 + 7) % 7);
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
var Pn = `2026-11-09 00:00`, Fn = (e2) => O.some((t2) => {
  if (t2.kind !== `spend` || t2.weekly || ve(t2) || m.has(t2.id)) return false;
  let n2 = U(t2, e2);
  return n2.from < e2 + W && n2.to > e2;
});
function In(e2, t2) {
  let n2 = Math.floor((t2 - I(Pn)) / W);
  if (n2 < 0 || !e2.at.includes(n2 % e2.n)) return false;
  let r2 = y();
  return r2 === void 0 || t2 >= g(r2) + 12096e5;
}
function Ln(e2, t2) {
  if (!e2.weekly) {
    let n2 = U(e2, t2);
    return n2.to < t2 ? n2 : void 0;
  }
  for (let n2 = 0; n2 <= 8; n2++) {
    let r2 = U(e2, t2 - n2 * 864e5);
    if (r2.live && r2.to < t2) return r2;
  }
}
function Rn(e2, t2, n2, r2) {
  let i2 = O.find((e3) => e3.kind === `rank` && e3.count === `powerUp` && U(e3, r2).live);
  if (!i2) return 0;
  let a2 = U(i2, r2).from, o2 = e2.welfare ??= {}, s2 = Math.max(o2.pw?.r === a2 ? o2.pw.v : t2, t2);
  return o2.pw = { r: a2, v: Math.max(s2, n2) }, Math.max(0, Math.floor(n2 - s2));
}
var zn = (e2, t2) => {
  let n2 = k[e2];
  return !!n2 && U(n2, t2).live;
}, G = (e2, t2) => O.filter((n2) => (!t2 || n2.kind === t2) && U(n2, e2).live), Bn = 864e5, Vn = /* @__PURE__ */ new Map(), Hn = (e2, t2) => {
  Vn.set(e2, t2);
}, Un = (e2) => Vn.get(e2), Wn = (e2, t2) => e2 * Math.max(1, t2);
function Gn(e2, t2) {
  e2.off && (e2 = { ...e2, off: void 0 });
  let n2 = U(e2, t2);
  if (t2 >= n2.from) return t2 <= n2.to + 864e5 ? n2 : null;
  if (!e2.weekly) return null;
  let r2 = U(e2, t2 - Bn);
  return r2.live && t2 <= r2.to + 864e5 ? r2 : null;
}
function Kn(e2, t2, n2) {
  let r2 = e2.welfare?.ev?.[t2.id];
  if (!jn(t2) || !r2 || t2.kind === `topup` || t2.kind === `spend`) return r2;
  let i2 = Gn(t2, n2) ?? U(t2, n2);
  return r2.r === i2.from ? r2 : void 0;
}
function qn(e2, t2, n2) {
  let r2 = d(n2);
  e2.evDay?.day !== r2 && (e2.evDay = { day: r2, n: 0 });
  let i2 = Math.max(0, Math.min(t2, 100 - e2.evDay.n));
  return e2.evDay.n += i2, i2;
}
function Jn(e2) {
  let t2 = 1, n2 = 1, r2 = 1;
  for (let i2 of G(e2, `boost`)) t2 += (i2.mult?.tuVi ?? 1) - 1, n2 *= i2.mult?.linhThach ?? 1, r2 *= i2.mult?.drop ?? 1;
  return { tuVi: Math.min(2, t2), linhThach: Math.min(2, n2), drop: Math.min(2, r2) };
}
var Yn = (e2, t2) => 1 + e2 + (Jn(t2).tuVi - 1);
function Xn(e2, t2) {
  return e2.rank?.top.find((e3) => t2 <= e3.upTo)?.reward;
}
var Zn = (e2) => e2.rank?.top.at(-1)?.upTo ?? 0, Qn = (e2, t2) => !e2.event || zn(e2.event, t2), $n, er = (e2) => ($n ??= Object.fromEntries([[ze, [`kinhVan`, `vanPhapBiTich`, `hoanPhapDan`]], [15, [`kiemTinh`, `onKiemThach`]], [18, [`thongMachDan`, `thongMachDanTot`, `tayMachDan`]], [24, [`yeuHuyet`, `tayPhachDan`, `hoanTheDan`]], [36, [`honTinh`, `thanThuAn`, `hoanTuongDan`]], [54, [`luanVanThach`, `tayLuanThach`, `boiLuanDan`]]].flatMap(([e3, t2]) => t2.map((t3) => [t3, e3]))))[e2] ?? 0, tr = (e2) => e2.lv ?? (e2.give.items?.length === 1 ? er(e2.give.items[0].id) : 0), nr = (e2) => `${e2}@dip`, rr = (e2, t2) => Math.max(0, Math.min(e2.limit.n - (t2[e2.id] ?? 0), (e2.chest?.cap ?? 1 / 0) - (t2[nr(e2.id)] ?? 0))), K = (e2, t2) => (e2 ?? 0) >> t2 & 1, ir = (e2, t2) => !!K(e2.welfare?.firstGot, t2) || t2 === 0 && !!e2.welfare?.first, ar = (e2) => _e.every((t2, n2) => ir(e2, n2)), q = (e2) => e2.welfare ??= {}, or = { level: { open: 0, now: (e2) => w(e2) }, pet: { open: 9, now: (e2) => Xe(e2) }, sword: { open: 15, now: (e2) => e2.sword?.lv ?? 0 }, km: { open: 18, now: (e2) => Ke(e2.tuLuyen?.km) }, lt: { open: 24, now: (e2) => e2.tuLuyen?.lt?.s ?? 0 }, nt: { open: 36, now: (e2) => e2.tuLuyen?.nt?.lv ?? 0 }, dv: { open: 63, now: (e2) => e2.dv?.lv ?? 0 }, dvHi: { open: 72, now: (e2) => e2.dv?.lv ?? 0 }, dqVi: { open: 90, now: (e2) => e2.dq?.vi ?? 0 }, lk: { open: 72, now: (e2) => e2.lk?.n ?? 0 }, lkt: { open: 72, now: (e2) => e2.lk?.tl ?? 0 }, ttSao: { open: 81, now: (e2) => M(e2.tt) }, ttLuc: { open: 81, now: (e2) => e2.tt?.luc ?? 0 }, ml: { open: 54, now: (e2) => e2.ml?.lv ?? 0 } }, sr = (e2) => Object.hasOwn(x, e2) ? x[e2] : void 0, cr = (e2) => (e2.give.items ?? []).some((e3) => e3.id === `quanTinhLenh`) || !!e2.fund && !!sr(e2.id)?.tiers.some((e3) => e3.reward.items?.some((e4) => e4.id === `quanTinhLenh`)), lr = (e2, t2) => or[x[t2].metric].now(e2), ur = (e2) => or[x[e2].metric].open, dr = (e2) => Object.keys(x).filter((t2) => e2 >= ur(t2)), fr = (e2, t2) => t2 === `quyTruongThanh` ? !!e2.welfare?.fund : Object.hasOwn(e2.welfare?.funds ?? {}, t2), pr = (e2, t2) => (t2 === `quyTruongThanh` ? e2.welfare?.fundGot : e2.welfare?.funds?.[t2]) ?? 0;
function mr(e2, t2) {
  let n2 = q(e2);
  t2 === `quyTruongThanh` ? n2.fund = true : (n2.funds ??= {})[t2] ??= 0;
}
function hr(e2, t2, n2) {
  let r2 = q(e2);
  t2 === `quyTruongThanh` ? r2.fundGot = (r2.fundGot ?? 0) | 1 << n2 : (r2.funds ??= {})[t2] = (r2.funds[t2] ?? 0) | 1 << n2;
}
var gr = (e2, t2 = x[e2].tiers) => Math.round(t2.reduce((e3, t3) => e3 + (t3.reward.khoa ?? 0) + (t3.reward.items ?? []).reduce((e4, t4) => {
  let n2 = F(t4.id);
  return e4 + (Number.isFinite(n2) ? n2 : 0) * t4.qty;
}, 0), 0)), _r = (e2) => jt(ce({ phieu: e2 }));
function vr(e2, t2) {
  let n2 = q(e2), r2 = d(t2), i2 = Sr(e2, n2, t2), a2 = n2.login ??= { n: 0, last: ``, got: 0 };
  a2.last !== r2 && a2.n < Me.length && (a2.n++, a2.last = r2, i2 = true);
  for (let e3 of G(t2, `login`)) {
    let a3 = (n2.ev ??= {})[e3.id] ??= { got: 0 }, o2 = jn(e3) ? U(e3, t2).from : void 0;
    o2 !== void 0 && a3.r === void 0 ? (a3.r = o2, i2 = true) : o2 !== void 0 && a3.r !== o2 && (a3.r = o2, a3.n = 0, a3.got = 0, delete a3.last, i2 = true), a3.last !== r2 && (a3.n ?? 0) < (e3.tiers?.length ?? 0) && (a3.n = (a3.n ?? 0) + 1, a3.last = r2, i2 = true);
  }
  return i2;
}
function yr(e2) {
  return [e2.online?.day, e2.act?.day, e2.sign?.last, e2.login?.last, e2.back?.last].reduce((e3, t2) => t2 && t2 > e3 ? t2 : e3, ``);
}
var J = (e2, t2) => {
  let n2 = e2.welfare?.back;
  return !!n2 && t2 - n2.at < 864e6;
}, br = (e2) => (e2?.owe ?? 0) | (e2?.long ? C.reduce((t2, n2, r2) => (e2.pts ?? 0) >= n2 && !K(e2.cg, r2) ? t2 | 1 << r2 : t2, 0) : 0), xr = (e2, t2) => !!e2.welfare?.back?.long && J(e2, t2);
function Sr(e2, t2, n2) {
  let r2 = d(n2), i2 = yr(t2), a2 = false, o2 = i2 ? Math.round((Date.parse(r2) - Date.parse(i2)) / 864e5) : 0;
  if (o2 >= 7 && w(e2) >= 20 && !(t2.back && n2 - t2.back.at < 5184e6)) {
    let e3 = br(t2.back);
    t2.back = { at: n2, away: o2, n: 0, last: ``, got: 0, ...o2 >= 14 ? { long: true, pts: 0, cg: 0 } : {}, ...e3 ? { owe: e3 } : {} }, a2 = true;
  }
  let s2 = t2.back;
  return s2 && n2 - s2.at < 864e6 && s2.last !== r2 && s2.n < fe.length && (s2.n++, s2.last = r2, a2 = true), a2;
}
function Cr(e2, t2, n2) {
  let r2 = q(e2), i2 = d(n2);
  r2.online?.day !== i2 && (r2.online = { day: i2, min: 0, got: 0 }), r2.online.min += t2, wr(e2, `online`, t2, n2);
}
function wr(e2, t2, n2, r2) {
  if (!(n2 > 0)) return false;
  let i2 = kr(e2, t2, n2, r2), a2 = Object.hasOwn(u, t2) ? u[t2] : void 0;
  if (!a2) return i2;
  let o2 = q(e2), s2 = d(r2);
  o2.act?.day !== s2 && (o2.act = { day: s2, n: {}, got: 0 });
  let c2 = o2.act.n[a2.key] ?? 0;
  if (c2 >= a2.need) return i2;
  if (o2.act.n[a2.key] = Math.min(a2.need, c2 + n2), o2.act.n[a2.key] >= a2.need) {
    kr(e2, `points`, a2.points, r2), xr(e2, r2) && (o2.back.pts = (o2.back.pts ?? 0) + a2.points);
    let t3 = e2.tuLuyen ??= {};
    t3.cn = (t3.cn ?? 0) + a2.points * 2;
  }
  return true;
}
var Tr = 0.8, Er = `2026-11-03 00:00`, Dr = /* @__PURE__ */ new Set([`points`, `spend`, `festSpend`, `evChest`, `boiLinh`, `onKiem`, `boiLuan`, `thuDraw`, `kdDraw`, `cosStar`, `lkTuy`, `ttTuy`]);
function Or(e2, t2, n2 = U(e2, t2).from) {
  let r2 = e2.tiers?.at(-1)?.need;
  if (e2.kind !== `task` || !e2.count || !r2 || e2.premium?.length || e2.id === `vanThuThanThu` || Dr.has(e2.count) || e2.from && e2.from < Er) return 1 / 0;
  let i2 = e2.rotate ? (e2.rotate.span ?? 1) * 7 : e2.weekly ? e2.weekly.length : e2.open ? e2.open.to - e2.open.from + 1 : Math.max(1, Math.round((I(e2.to) - I(e2.from)) / 864e5)), a2 = Math.round((g(t2) - g(n2)) / 864e5) + 1;
  return Math.min(r2, Math.max(1, Math.floor(r2 * a2 / (Tr * i2))));
}
function kr(e2, t2, n2, r2) {
  let i2 = false, a2 = Ve(e2, d(r2)), o2 = a2.keys.indexOf(t2);
  o2 >= 0 && a2.n[o2] < Be(t2) && (a2.n[o2] = Math.min(Be(t2), a2.n[o2] + n2), e2.guildTask = a2, i2 = true);
  for (let a3 of O) {
    if (a3.kind !== `task` && a3.kind !== `rank`) continue;
    let o3 = a3.challenges?.findIndex((e3) => e3.key === t2) ?? -1;
    if (a3.count !== t2 && o3 < 0) continue;
    let s2 = U(a3, r2);
    if (!s2.live) continue;
    let c2 = Mn(e2, a3, s2.from);
    if (a3.count === t2) {
      let e3 = a3.premium?.length && t2 === `points` ? n2 * jr : n2, i3 = Or(a3, r2, s2.from);
      i3 < 1 / 0 && (e3 = Math.min(e3, Math.max(0, i3 - (c2.n ?? 0)))), c2.n = (c2.n ?? 0) + e3;
    }
    if (o3 >= 0) for (let [e3, r3] of a3.challenges.entries()) {
      if (r3.key !== t2) continue;
      let i3 = c2.ch ??= a3.challenges.map(() => 0), o4 = i3[e3] ?? 0;
      i3[e3] = Math.min(r3.need, o4 + n2), o4 < r3.need && i3[e3] >= r3.need && (c2.n = Math.min(a3.tiers?.at(-1)?.need ?? 1 / 0, (c2.n ?? 0) + r3.pts));
    }
    if (a3.id === `vanThuThanThu`) {
      for (let [t3, n3] of (a3.tiers ?? []).entries()) if ((c2.n ?? 0) >= n3.need && !K(c2.got, t3)) {
        let r3 = (n3.reward.items ?? []).filter((e3) => e3.id === f).reduce((e3, t4) => e3 + t4.qty, 0), i3 = e2.pets ??= { list: [] };
        i3.divineOwed = (i3.divineOwed ?? 0) + r3, c2.got |= 1 << t3;
      }
    }
    c2.at = r2, i2 = true;
  }
  return i2;
}
function Ar(e2, t2, n2, r2) {
  let i2 = false;
  if (!(n2 > 0)) return false;
  for (let a2 of O) {
    if (a2.kind !== `task` && a2.kind !== `rank` || a2.count !== t2) continue;
    let o2 = U(a2, r2), s2 = e2.welfare?.ev?.[a2.id];
    !o2.live || !s2?.n || a2.weekly && s2.r !== o2.from || (s2.n = Math.max(0, s2.n - n2), i2 = true);
  }
  return i2;
}
var jr = 0.8, Mr = (e2) => O.find((t2) => t2.kind === `task` && t2.premium?.length && U(t2, e2).live), Nr = (e2, t2, n2) => Math.max(0, (t2.tiers?.at(-1)?.need ?? 0) - ((n2 === void 0 ? e2.welfare?.ev?.[t2.id] : Kn(e2, t2, n2))?.n ?? 0));
function Pr(e2, t2, n2, r2) {
  let i2 = Mn(e2, t2, U(t2, r2).from);
  i2.n = Math.min(t2.tiers?.at(-1)?.need ?? 0, (i2.n ?? 0) + n2), i2.at = r2;
}
function Y(e2, t2) {
  let n2 = e2.welfare?.act;
  return !n2 || n2.day !== d(t2) ? 0 : ue.reduce((e3, t3) => e3 + ((n2.n[t3.key] ?? 0) >= t3.need ? t3.points : 0), 0);
}
function Fr(e2, t2) {
  let n2 = Y(e2, t2), r2 = ne.filter((e3) => n2 >= e3).length, i2 = e2.welfare?.wheel, a2 = i2?.day === d(t2) ? i2.used : 0;
  return { earned: r2, left: Math.max(0, r2 - a2) };
}
var Ir = (e2) => 60 - (e2.welfare?.wheel?.pity ?? 0);
function Lr(e2, t2) {
  let n2 = b.length - 1;
  if (Ir(e2) <= 1) return n2;
  let r2 = t2() * b.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 = 0; e3 < b.length; e3++) if (r2 -= b[e3].w, r2 < 0) return e3;
  return n2;
}
function Rr(e2, t2, n2) {
  let r2 = q(e2), i2 = d(n2), a2 = r2.wheel;
  r2.wheel = { day: i2, used: (a2?.day === i2 ? a2.used : 0) + 1, pity: t2 === b.length - 1 ? 0 : (a2?.pity ?? 0) + 1 };
}
var zr = [`sign`, `signBox`, `login7`, `online`, `level`, `card`, `life`, `vip`, `first`, `vipGift`, `act`, `event`, `fund`, `payDay`, `payWeek`, `payTotal`, `spendWeek`, `back`, `backCatch`], X = (e2, t2) => ({ err: t2 ? { k: `msg.liveops.no.${e2}`, p: t2 } : { k: `msg.liveops.no.${e2}` } }), Z = (e2, t2) => t2 !== void 0 && Number.isInteger(t2) && t2 >= 0 && t2 < e2.length ? e2[t2] : void 0;
function Q(e2, t2, n2, i2) {
  let o2 = e2.welfare ?? {}, s2 = d(n2);
  if ((t2.phieu < 0 || t2.ngoc < 0) && (i2.k === `card` || i2.k === `life` || i2.k === `fund` || i2.k === `payDay` || i2.k === `payWeek` || i2.k === `payTotal` || i2.k === `spendWeek` || i2.k === `event` && i2.ev && (k[i2.ev]?.kind === `topup` || k[i2.ev]?.kind === `spend` || k[i2.ev]?.count === `festSpend` || k[i2.ev]?.count === `evChest`))) return X(`refunded`);
  switch (i2.k) {
    case `sign`: {
      let e3 = qt(n2), t3 = o2.sign?.month === e3 ? o2.sign : { month: e3, n: 0, last: ``, box: 0 };
      return t3.last === s2 ? X(`signedToday`) : { err: null, reward: Fe[Math.min(t3.n, Fe.length - 1)], label: { k: `msg.liveops.label.sign`, p: { n: t3.n + 1 } }, mark: (r2) => {
        q(r2).sign = { month: e3, n: t3.n + 1, last: s2, box: t3.box }, wr(r2, `sign`, 1, n2);
      } };
    }
    case `signBox`: {
      let e3 = Z(a, i2.i), t3 = o2.sign;
      return e3 ? !t3 || t3.month !== qt(n2) || t3.n < e3.need ? X(`signNeed`, { n: e3.need }) : K(t3.box, i2.i) ? X(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.signBox`, p: { n: e3.need } }, mark: (e4) => {
        q(e4).sign.box |= 1 << i2.i;
      } } : X(`noBox`);
    }
    case `login7`: {
      let e3 = Z(Me, i2.i), t3 = o2.login;
      return e3 ? (t3?.n ?? 0) <= i2.i ? X(`loginNeed`, { n: i2.i + 1 }) : K(t3?.got, i2.i) ? X(`got`) : { err: null, reward: e3, label: { k: `msg.liveops.label.login`, p: { n: i2.i + 1 } }, mark: (e4) => {
        q(e4).login.got |= 1 << i2.i;
      } } : X(`noGift`);
    }
    case `online`: {
      let e3 = Z(we, i2.i), t3 = o2.online?.day === s2 ? o2.online : void 0;
      return e3 ? (t3?.min ?? 0) < e3.min ? X(`onlineNeed`, { min: e3.min }) : K(t3?.got, i2.i) ? X(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.online`, p: { min: e3.min } }, mark: (e4) => {
        q(e4).online.got |= 1 << i2.i;
      } } : X(`noGift`);
    }
    case `level`: {
      let t3 = Z(xe, i2.i);
      return t3 ? w(e2) < t3.level ? X(`realmLow`) : K(o2.level, i2.i) ? X(`got`) : { err: null, reward: Hr(e2, i2.i), label: { k: `msg.liveops.label.level` }, mark: (e3) => {
        let t4 = q(e3);
        t4.level = (t4.level ?? 0) | 1 << i2.i;
      } } : X(`noGift`);
    }
    case `card`:
      return t2.cardUntil <= n2 ? X(`noCard`) : o2.card === s2 ? X(`gotToday`) : { err: null, reward: { khoa: 100 }, label: { k: `msg.liveops.label.card` }, mark: (e3) => {
        q(e3).card = s2;
      } };
    case `life`:
      return Vt(t2) ? o2.life === s2 ? X(`gotToday`) : { err: null, reward: { khoa: 50 }, label: { k: `msg.liveops.label.life` }, mark: (e3) => {
        q(e3).life = s2;
      } } : X(`noLife`);
    case `vip`: {
      let e3 = P(t2.topupVnd);
      return e3 < 1 ? X(`vipNeed`, { n: 1 }) : o2.vip === s2 ? X(`gotToday`) : { err: null, reward: r[e3].daily, label: { k: `msg.liveops.label.vip`, p: { n: e3 } }, mark: (e4) => {
        q(e4).vip = s2;
      } };
    }
    case `first`: {
      let r2 = Z(_e, i2.i);
      return r2 ? ir(e2, i2.i) ? X(`got`) : t2.topupN < 1 ? X(`firstTopup`) : t2.topupVnd < r2.need ? X(`firstNeed`, { n: { $num: Mt(r2.need) } }) : y() !== void 0 && De(n2) < r2.day ? X(`serverDay`, { n: r2.day }) : { err: null, reward: r2.reward, label: { k: `msg.liveops.label.first`, p: { n: r2.day } }, mark: (e3) => {
        let t3 = q(e3);
        t3.firstGot = (t3.firstGot ?? 0) | 1 << i2.i, i2.i === 0 && (t3.first = true);
      } } : X(`noTier`);
    }
    case `vipGift`: {
      let e3 = Z(r, i2.i);
      return !e3 || i2.i === 0 ? X(`noTier`) : P(t2.topupVnd) < i2.i ? X(`vipNeed`, { n: i2.i }) : K(o2.vipGift, i2.i) ? X(`got`) : { err: null, reward: e3.gift, label: { k: `msg.liveops.label.vipGift`, p: { n: i2.i } }, mark: (e4) => {
        let t3 = q(e4);
        t3.vipGift = (t3.vipGift ?? 0) | 1 << i2.i;
      } };
    }
    case `fund`: {
      let t3 = i2.ev ?? `quyTruongThanh`, n3 = sr(t3), r2 = n3 && Z(n3.tiers, i2.i);
      return !n3 || !r2 ? X(`noTier`) : fr(e2, t3) ? lr(e2, t3) < r2.need ? X(n3.metric === `level` ? `realmLow` : `notYet`) : K(pr(e2, t3), i2.i) ? X(`got`) : { err: null, reward: r2.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `shop`, id: t3 } } }, mark: (e3) => hr(e3, t3, i2.i) } : X(`buyFund`, { name: { $: `shop`, id: t3 } });
    }
    case `payDay`:
      return hn(t2, n2) < 2e4 ? X(`payDayNeed`, { n: { $num: jt(he) } }) : o2.payDay === s2 ? X(`gotToday`) : { err: null, reward: Le(s2), label: { k: `msg.liveops.label.payDay` }, mark: (e3) => {
        q(e3).payDay = s2;
      } };
    case `payWeek`: {
      let e3 = Z(v, i2.i), r2 = H(n2), a2 = o2.payWeek?.wk === r2 ? o2.payWeek.got : 0;
      return e3 ? vn(t2, n2) < e3.days ? X(`payWeekNeed`, { n: e3.days }) : K(a2, i2.i) ? X(`boxOpened`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payWeek`, p: { n: e3.days } }, mark: (e4) => {
        q(e4).payWeek = { wk: r2, got: a2 | 1 << i2.i };
      } } : X(`noBox`);
    }
    case `payTotal`: {
      let e3 = Z(Ie, i2.i), r2 = H(n2), a2 = o2.payTotal?.wk === r2 ? o2.payTotal.got : 0;
      return e3 ? yn(t2, n2) < e3.need ? X(`payTotalNeed`) : K(a2, i2.i) ? X(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.payTotal` }, mark: (e4) => {
        q(e4).payTotal = { wk: r2, got: a2 | 1 << i2.i };
      } } : X(`noTier`);
    }
    case `back`: {
      let t3 = Z(fe, i2.i), r2 = o2.back;
      return t3 ? !r2 || !J(e2, n2) ? X(`backExpired`) : r2.n <= i2.i ? X(`loginNeed`, { n: i2.i + 1 }) : K(r2.got, i2.i) ? X(`got`) : { err: null, reward: t3, label: { k: `msg.liveops.label.back`, p: { n: i2.i + 1 } }, mark: (e3) => {
        q(e3).back.got |= 1 << i2.i;
      } } : X(`noGift`);
    }
    case `backCatch`: {
      let t3 = Z(C, i2.i), r2 = re(w(e2), i2.i ?? -1), a2 = o2.back;
      return t3 === void 0 || !r2 ? X(`noGift`) : !a2?.long || !J(e2, n2) ? X(`backExpired`) : (a2.pts ?? 0) < t3 ? X(`backCatchNeed`, { n: t3 }) : K(a2.cg, i2.i) ? X(`got`) : { err: null, reward: r2, label: { k: `msg.liveops.label.backCatch`, p: { n: t3 } }, mark: (e3) => {
        q(e3).back.cg = (q(e3).back.cg ?? 0) | 1 << i2.i;
      } };
    }
    case `spendWeek`: {
      let e3 = Z(_, i2.i), r2 = H(n2), a2 = o2.spendWk?.wk === r2 ? o2.spendWk.got : 0;
      return e3 ? xn(t2, n2) < e3.need ? X(`spendNeed`) : K(a2, i2.i) ? X(`got`) : { err: null, reward: e3.reward, label: { k: `msg.liveops.label.spendWeek` }, mark: (e4) => {
        q(e4).spendWk = { wk: r2, got: a2 | 1 << i2.i };
      } } : X(`noTier`);
    }
    case `act`: {
      let t3 = Z(p, i2.i);
      return t3 ? Y(e2, n2) < t3.need ? X(`actNeed`, { n: t3.need }) : K(o2.act?.got, i2.i) ? X(`boxOpened`) : { err: null, reward: Ur(e2, i2.i), label: { k: `msg.liveops.label.act`, p: { n: t3.need } }, mark: (e3) => {
        q(e3).act.got |= 1 << i2.i;
      } } : X(`noBox`);
    }
    case `event`: {
      let r2 = i2.ev && Object.hasOwn(k, i2.ev) ? k[i2.ev] : void 0, a2 = r2 && Z((i2.p ? r2.premium : r2.tiers) ?? [], i2.i);
      if (!r2 || !a2 || He(r2.id)) return X(`noGift`);
      if (!Gn(r2, n2)) return { err: { k: `msg.liveops.eventClosed` } };
      let o3 = Kn(e2, r2, n2);
      if (i2.p && !o3?.pass) return X(`passNeed`);
      let s3 = r2.kind === `login` || r2.kind === `task` ? o3?.n ?? 0 : t2.events[r2.id] ?? 0, c2 = r2.pool && Un(r2.id);
      return (r2.pool ? s3 < r2.pool.min || !c2 || c2.sum < Wn(a2.need, c2.heads) : s3 < a2.need) ? X(`notYet`) : K(i2.p ? o3?.pg : o3?.got, i2.i) ? X(`got`) : { err: null, reward: a2.reward, label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: r2.id } } }, mark: (e3) => {
        let t3 = (q(e3).ev ??= {})[r2.id] ??= { got: 0 };
        i2.p ? t3.pg = (t3.pg ?? 0) | 1 << i2.i : t3.got |= 1 << i2.i;
      } };
    }
  }
}
function Br(e2, t2) {
  let n2 = { titles: [], cos: [] }, i2 = P(t2.topupVnd), a2 = e2.titles?.own ?? [];
  for (let t3 = 1; t3 <= i2 && t3 < r.length; t3++) if (K(e2.welfare?.vipGift, t3)) for (let i3 of r[t3].gift.items ?? []) {
    if (e2.inventory.some((e3) => e3.id === i3.id)) continue;
    let t4 = h[i3.id]?.use?.title, r2 = pe(i3.id);
    t4 && !a2.includes(t4) ? n2.titles.push(t4) : r2 && Ze(e2, s[r2]) && !Qe(e2, r2) && n2.cos.push(r2);
  }
  return n2;
}
function Vr(e2, t2, n2) {
  let i2 = [], o2 = (r2) => {
    Q(e2, t2, n2, r2).err === null && i2.push(r2);
  };
  o2({ k: `sign` }), a.forEach((e3, t3) => o2({ k: `signBox`, i: t3 })), Me.forEach((e3, t3) => o2({ k: `login7`, i: t3 })), we.forEach((e3, t3) => o2({ k: `online`, i: t3 })), xe.forEach((e3, t3) => o2({ k: `level`, i: t3 }));
  for (let e3 of [`card`, `life`, `vip`]) o2({ k: e3 });
  _e.forEach((e3, t3) => o2({ k: `first`, i: t3 }));
  for (let e3 = 1; e3 < r.length; e3++) o2({ k: `vipGift`, i: e3 });
  for (let [e3, t3] of Object.entries(x)) t3.tiers.forEach((t4, n3) => o2({ k: `fund`, ev: e3, i: n3 }));
  o2({ k: `payDay` }), v.forEach((e3, t3) => o2({ k: `payWeek`, i: t3 })), Ie.forEach((e3, t3) => o2({ k: `payTotal`, i: t3 })), _.forEach((e3, t3) => o2({ k: `spendWeek`, i: t3 })), fe.forEach((e3, t3) => o2({ k: `back`, i: t3 })), C.forEach((e3, t3) => o2({ k: `backCatch`, i: t3 })), p.forEach((e3, t3) => o2({ k: `act`, i: t3 }));
  for (let e3 of O) (e3.tiers ?? []).forEach((t3, n3) => o2({ k: `event`, ev: e3.id, i: n3 })), (e3.premium ?? []).forEach((t3, n3) => o2({ k: `event`, ev: e3.id, i: n3, p: 1 }));
  return i2;
}
function Hr(t2, n2) {
  let r2 = xe[n2];
  return r2 && (r2.phach ? $([r2.reward, { items: [{ id: Je(e(t2.root)), qty: r2.phach }] }]) : r2.reward);
}
function Ur(e2, t2) {
  let n2 = p[t2];
  return n2 && (n2.gv && e2.gv ? $([n2.reward, n2.gv]) : n2.reward);
}
function $(e2) {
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
function Wr(e2, t2, n2) {
  let r2 = e2.welfare ?? {}, i2 = d(n2 - 864e5), a2 = H(n2 - 6048e5), o2 = [], s2 = [];
  if ((r2.paySwept ?? ``) < i2) {
    let e3 = [r2.payDay ?? ``, r2.paySwept ?? ``, gn(n2)].reduce((e4, t3) => e4 > t3 ? e4 : t3);
    for (let [n3, a3] of Object.entries(t2.events)) {
      let t3 = n3.startsWith(`pay:`) ? n3.slice(4) : ``;
      t3 && t3 <= i2 && t3 >= e3 && t3 !== r2.payDay && t3 !== r2.paySwept && a3 >= 2e4 && o2.push({ label: { k: `msg.liveops.label.payDay` }, reward: Le(t3) });
    }
    s2.push((e4) => {
      q(e4).paySwept = i2;
    });
  }
  if ((r2.payWkSwept ?? ``) < a2) {
    let i3 = g(n2) - (L(n2) + 6) % 7 * 864e5, c3 = gn(n2);
    for (let n3 = 4; n3 >= 1; n3--) {
      let a3 = i3 - (n3 - 1) * 7 * 864e5 - 1, s3 = H(a3);
      if (!(s3 < c3 || s3 <= (r2.payWkSwept ?? ``))) for (let [n4, i4] of [[`payWeek`, v], [`payTotal`, Ie], [`spendWeek`, _]]) {
        let c4 = n4 === `spendWeek` ? r2.spendWk : r2[n4];
        c4 && s3 < c4.wk || i4.forEach((r3, i5) => {
          let s4 = Q(e2, t2, a3, { k: n4, i: i5 });
          s4.err === null && o2.push({ label: s4.label, reward: s4.reward });
        });
      }
    }
    s2.push((e3) => {
      q(e3).payWkSwept = a2;
    });
  }
  for (let t3 of O) {
    if (!t3.rotate || !t3.tiers) continue;
    let r3 = e2.welfare?.ev?.[t3.id], i3 = (t3.rotate.span ?? 1) * W;
    for (let [e3, a3] of [[`old`, r3?.old], [`cur`, r3]]) {
      if (!a3 || a3.r === void 0 || n2 <= a3.r + i3 - 1 + 864e5) continue;
      let r4 = 0, c3 = 0;
      t3.tiers.forEach((e4, n3) => {
        (a3.n ?? 0) >= e4.need && !K(a3.got, n3) && (o2.push({ label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: t3.id } } }, reward: e4.reward }), r4 |= 1 << n3);
      }), a3.pass && (t3.premium ?? []).forEach((e4, n3) => {
        (a3.n ?? 0) >= e4.need && !K(a3.pg, n3) && (o2.push({ label: { k: `msg.liveops.label.name`, p: { name: { $: `event`, id: t3.id } } }, reward: e4.reward }), c3 |= 1 << n3);
      }), s2.push((n3) => {
        let i4 = n3.welfare?.ev?.[t3.id];
        i4 && (e3 === `old` ? delete i4.old : (i4.got |= r4, i4.pg = (i4.pg ?? 0) | c3, i4.n = 0, delete i4.r));
      });
    }
  }
  {
    let t3 = r2.back, i3 = (t3 && n2 - t3.at >= 864e6 ? br(t3) : 0) | (t3?.owe ?? 0);
    i3 && (C.forEach((t4, n3) => {
      let r3 = K(i3, n3) ? re(w(e2), n3) : void 0;
      r3 && o2.push({ label: { k: `msg.liveops.label.backCatch`, p: { n: t4 } }, reward: r3 });
    }), s2.push((e3) => {
      let t4 = e3.welfare?.back;
      t4 && (n2 - t4.at >= 864e6 && t4.long && (t4.cg = (t4.cg ?? 0) | i3), delete t4.owe);
    }));
  }
  for (let r3 of O) {
    if (r3.weekly || !(r3.tiers || r3.premium)) continue;
    let i3 = U(r3.off ? { ...r3, off: void 0 } : r3, n2);
    if (!(n2 <= i3.to + 864e5)) for (let [n3, a3] of [[0, r3.tiers], [1, r3.premium]]) (a3 ?? []).forEach((a4, c3) => {
      let l3 = Q(e2, t2, i3.to, { k: `event`, ev: r3.id, i: c3, ...n3 ? { p: 1 } : {} });
      l3.err === null && (o2.push({ label: l3.label, reward: l3.reward }), s2.push(l3.mark));
    });
  }
  if (!s2.length) return null;
  let c2 = (e3) => s2.forEach((t3) => t3(e3));
  if (!o2.length) return { label: { $list: [] }, reward: null, mark: c2 };
  let l2 = $(o2.map((e3) => e3.reward));
  return { label: { $list: [...new Map(o2.map((e3) => [JSON.stringify(e3.label), e3.label])).values()] }, reward: l2, mark: c2 };
}
var Gr = (e2) => e2.k === `first` || e2.k === `vipGift` || e2.k === `fund` || e2.k === `payDay` || e2.k === `payWeek` || e2.k === `payTotal` || e2.k === `spendWeek` || e2.k === `event` && (k[e2.ev]?.kind === `topup` || k[e2.ev]?.kind === `spend`) ? `topup` : e2.k === `act` || e2.k === `event` ? `activity` : `welfare`, Kr = (e2, t2, n2, r2) => t2 === `vanThuThanThu` ? Dt(e2.pets, n2, r2 === void 0 ? void 0 : U(k[te], r2).from) : e2.welfare?.ev?.[t2]?.ex?.[n2] ?? 0;
function qr(e2, t2, n2) {
  let r2 = t2.exchange;
  if (!r2) return 0;
  let i2 = r2.offers.reduce((r3, i3, a2) => r3 + (i3.give.items?.some((e3) => n2(e3.id)) ? 0 : Math.max(0, i3.limit - Kr(e2, t2.id, a2)) * i3.cost), 0);
  return Math.max(0, i2 - A(e2.inventory, r2.token) - A(e2.overflow ?? [], r2.token));
}
function Jr(e2, t2, n2, r2, i2 = 1) {
  let a2 = e2.chest?.tok && zn(e2.chest.tok.ev, r2) ? k[e2.chest.tok.ev] : void 0;
  if (!a2?.exchange) return;
  let o2 = Math.min(e2.chest.tok.qty * i2, qr(t2, a2, n2));
  return o2 > 0 ? { id: a2.exchange.token, qty: o2 } : void 0;
}
var Yr = (e2, t2 = 1) => (e2.items ?? []).map((e3) => ({ id: e3.id, qty: e3.qty * t2 }));
function Xr(e2, t2, n2, r2, i2 = 1, a2) {
  let o2 = We(e2);
  for (let e3 of Yr(t2, i2)) if (!qe(o2, e3.id, e3.qty, n2, r2, a2)) return false;
  return e2.splice(0, e2.length, ...o2), true;
}
function Zr(e2, t2 = 1) {
  let n2 = Yr(e2, t2).map((e3) => `${h[e3.id]?.name ?? e3.id}${e3.qty > 1 ? ` ×${e3.qty}` : ``}`);
  return e2.khoa && n2.push(`${(e2.khoa * t2).toLocaleString(`vi-VN`)} Tiên Ngọc khoá`), e2.linhThach && n2.push(`${(e2.linhThach * t2).toLocaleString(`vi-VN`)} linh thạch`), n2.join(` · `);
}
export { B as $, Yn as $t, Gr as A, _t as An, Zn as At, ar as B, bt as Bn, en as Bt, mn as C, ut as Cn, On as Ct, rr as D, ct as Dn, Xr as Dt, nr as E, j as En, Rn as Et, Kn as F, rt as Fn, Hn as Ft, lr as G, nt as Gn, bn as Gt, mr as H, tt as Hn, Rt as Ht, U as I, M as In, $t as It, _r as J, $ as Jt, ur as K, it as Kn, Sn as Kt, qr as L, dt as Ln, Qt as Lt, Or as M, xt as Mn, Zr as Mt, zn as N, St as Nn, Bt as Nt, Jr as O, st as On, cr as Ot, Un as P, ot as Pn, Mn as Pt, dn as Q, vr as Qt, Kr as R, ht as Rn, tr as Rt, nn as S, mt as Sn, V as St, Q as T, $e as Tn, Wn as Tt, sr as U, at as Un, Cn as Ut, ir as V, wt as Vn, Ft as Vt, pr as W, Tt as Wn, wn as Wt, dr as X, qn as Xt, gr as Y, Ar as Yt, un as Z, Gt as Zt, J as _, Et as _n, hn as _t, Pn as a, Jt as an, G as at, rn as b, gt as bn, vn as bt, jr as c, jt as cn, ln as ct, Ur as d, _n as dn, cn as dt, F as en, zt as et, Y as f, H as fn, pn as ft, xr as g, Fr as gn, yn as gt, Cr as h, Lr as hn, Ut as ht, zr as i, kt as in, Vt as it, Vr as j, vt as jn, Yr as jt, Gn as k, et as kn, Xn as kt, R as l, Mt as ln, z as lt, kr as m, Ir as mn, Ht as mt, Yt as n, P as nn, Ln as nt, Ot as o, qt as on, Mr as ot, wr as p, Rr as pn, Wt as pt, fr as q, ft as qn, xn as qt, Bn as r, Br as rn, Hr as rt, Tr as s, I as sn, Wr as st, Xt as t, At as tn, yr as tt, Tn as u, Pt as un, sn as ut, Jn as v, Dt as vn, Pr as vt, Zt as w, yt as wn, Dn as wt, an as x, lt as xn, gn as xt, on as y, N as yn, Nr as yt, En as z, pt as zn, Qn as zt };
