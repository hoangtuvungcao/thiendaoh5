// Thiên Kiếp Lục — src/game/data/kyDuyen.js
import { hu as localPeakPool, Su as localPeakPrices } from "./worldMapsAndMonstersCatalog.js";
import { Au as e, Du as t, El as n, Ep as r, Eu as i, Gf as a, Ia as o, Mu as s, Ou as c, Qs as l, Su as u, Tu as d, _u as f, bu as p, cu as m, du as h, gu as g, hu as _, ju as v, ku as y, lu as b, mu as ee, pu as x, su as S, up as C, uu as te, vu as ne, wp as w, xu as re, yu as ie } from "./maps.js";
import { au as ae, ou as T } from "./tinhVuc.js";
import { u as oe } from "./cosmetic.js";
import { f as E, fn as D, sn as O } from "./liveops.js";
var k = (e2) => e2.welfare?.kd ?? { pity: 0, pts: 0, n: 0, t: 0 }, A = 864e5, j = (e2) => O(`${D(e2)} 00:00`), se = (e2) => Math.round((j(e2) - O(`${te} 00:00`)) / (7 * A)), ce = (e2, t2) => e2[(t2 % e2.length + e2.length) % e2.length], le = (e2, t2) => {
  let n2 = m[k(e2).wish ?? ``], r2 = (n3) => !n3.gender || n3.gender === e2.appearance?.gender;
  return n2 && N(n2, t2) && r2(n2) ? n2 : S.filter((n3) => N(n3, t2) && r2(n3) && (e2.sword || !n3.prem)).sort((e3, t3) => +!!t3.prem?.peak * 4 + +!!t3.prem?.top * 2 + +!!t3.prem - (+!!e3.prem?.peak * 4 + +!!e3.prem) || (t3.prem?.from ?? ``).localeCompare(e3.prem?.from ?? ``))[0] ?? S[0];
}, M = (e2) => e2.prem ? O(`${e2.prem.from} 00:00`) : 0, N = (e2, t2) => t2 === void 0 || t2 >= M(e2), P = (e2) => {
  let t2 = k(e2).ride;
  return t2 && F().items.includes(t2) ? t2 : void 0;
}, ue = (e2) => j(e2) + 7 * A, de = (e2) => ce(T, se(e2)), F = () => ne.find((e2) => e2.id === ie), fe = (e2, t2) => E(e2, t2) >= 100 && k(e2).day !== o(t2);
function I(e2, t2, n2) {
  let r2 = Math.min(t2, n2), i2 = t2 - r2;
  return { items: r2, ngoc: Math.floor(i2 / 10) * f[`${e2}10`] + i2 % 10 * f[e2] };
}
var L = [`outfit`, `frame`, `bg`, `layer`, `spirit`, `mount`], R = (e2, t2) => t2 === `spirit` || t2 === `mount` ? e2.prem?.[t2] : e2[t2], z = (e2, t2) => R(e2, t2), B = (e2) => e2.prem ? [`outfit`, `layer`, `spirit`, `mount`, `frame`, `bg`] : [`outfit`, `layer`, `frame`, `bg`], V = (e2) => e2.prem ? e2.prem.peak ? localPeakPool : e2.prem.top ? g : _ : ee, pe = (e2, t2) => t2 === `frame` || t2 === `bg` || t2 === (e2.prem ? `spirit` : `layer`), me = (e2, t2) => !!e2.prem && t2 >= M(e2) && t2 < M(e2) + 21 * A, he = (e2, t2) => e2 === `tui` || e2 === `xam` && !!t2.prem, H = (e2) => S.find((t2) => L.some((n2) => R(t2, n2) === e2)), U = (e2, t2) => B(t2).every((n2) => q(e2, z(t2, n2)));
function W(e2) {
  let t2 = e2.cos?.on.outfit, r2 = t2 && n[t2]?.fxSkin ? H(t2) : void 0;
  return r2 && U(e2, r2) ? t2 : ``;
}
var ge = (e2) => e2.cos?.fxOff ? `` : W(e2), _e = (e2, t2) => [B(t2).filter((n2) => q(e2, z(t2, n2))).length, B(t2).length];
function ve(e2, t2, n2, r2, i2) {
  let a2 = { ...k(e2) }, o2 = /* @__PURE__ */ new Set(), s2 = [], c2 = (t3) => o2.has(t3) || q(e2, t3), l2 = V(t2), u2 = l2.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 = 0; e3 < n2; e3++) {
    let e4;
    if (a2.pity + 1 >= 100) {
      let n3 = l2.filter((e5) => `excl` in e5 && pe(t2, e5.excl)), i3 = n3.filter((e5) => !c2(z(t2, e5.excl))), a3 = i3.length ? i3 : n3, o3 = r2() * a3.reduce((e5, t3) => e5 + t3.w, 0), s3 = a3.at(-1);
      for (let e5 of a3) if (o3 -= e5.w, o3 < 0) {
        s3 = e5;
        break;
      }
      e4 = { slot: s3.excl, id: z(t2, s3.excl), dup: 0 };
    } else {
      let n3 = r2() * u2;
      for (let r3 of l2) if (n3 -= r3.w, !(n3 >= 0)) {
        e4 = `excl` in r3 ? { slot: r3.excl, id: z(t2, r3.excl), dup: 0 } : `hon` in r3 ? { reward: { items: [{ id: ae[i2].token, qty: r3.hon }] } } : { reward: r3.reward };
        break;
      }
      e4 ??= { reward: l2.at(-1).reward };
    }
    a2.n++, a2.pts++, `id` in e4 ? (a2.pity = 0, c2(e4.id) ? (e4.dup = b[e4.slot], a2.pts += e4.dup) : o2.add(e4.id)) : a2.pity++, s2.push(e4);
  }
  return { got: s2, state: a2, unlock: [...o2] };
}
function ye(e2, t2, n2) {
  let r2 = F(), i2 = { ...k(e2) }, a2 = /* @__PURE__ */ new Set(), o2 = [], s2 = (t3) => a2.has(t3) || !!e2.sword?.owned.includes(t3), c2 = d.reduce((e3, t3) => e3 + t3.w, 0);
  for (let l2 = 0; l2 < t2; l2++) {
    i2.t++, i2.pts++;
    let t3 = n2(), l3 = h + x * r2.items.length;
    if (t3 >= l3) {
      let e3 = (t3 - l3) / (1 - l3) * c2, n3 = d.at(-1);
      for (let t4 of d) if (e3 -= t4.w, e3 < 0) {
        n3 = t4;
        break;
      }
      o2.push({ reward: n3.reward });
      continue;
    }
    let u2 = t3 < h, f2 = P(e2), p2 = u2 ? r2.hidden : f2 && !s2(f2) ? f2 : r2.items[Math.min(r2.items.length - 1, Math.floor((t3 - h) / x))], m2 = { id: p2, hidden: u2, dup: 0 };
    s2(p2) ? (m2.dup = u2 ? b.hidden : b.blind, i2.pts += m2.dup) : a2.add(p2), o2.push(m2);
  }
  return { got: o2, state: i2, unlock: [...a2] };
}
function G(e2) {
  let t2 = F();
  for (let t3 of S) for (let n2 of L) if (R(t3, n2) === e2) return (t3.prem ? t3.prem.peak ? localPeakPrices : t3.prem.top ? u : re : p)[n2];
  if (e2 === t2.hidden) return p.hidden;
  if (t2.items.includes(e2)) return p.blind;
}
var be = (e2) => a[e2]?.src === `blind`, K = (e2) => !!a[e2], q = (e2, t2) => K(t2) ? !!e2.sword?.owned.includes(t2) : !!n[t2] && oe(e2, t2);
function xe(e2, t2, n2) {
  let r2 = G(t2), i2 = H(t2);
  return r2 === void 0 ? { k: `msg.kd.notSparkable` } : i2 && !N(i2, n2) ? { k: `msg.kd.setClosed` } : i2?.gender && i2.gender !== e2.appearance?.gender ? { k: `msg.cos.gender` } : K(t2) && !e2.sword ? { k: `msg.kd.swordFirst` } : q(e2, t2) ? { k: `msg.kd.owned` } : k(e2).pts < r2 ? { k: `msg.kd.needPts`, p: { n: r2 } } : null;
}
function Se(e2, t2, n2) {
  return e2.banner === void 0 && e2.ride === void 0 ? { k: `msg.kd.pickNone` } : e2.banner !== void 0 && !Object.hasOwn(m, e2.banner) ? { k: `msg.kd.noSet` } : e2.banner !== void 0 && !N(m[e2.banner], t2) ? { k: `msg.kd.setClosed` } : e2.banner !== void 0 && n2 && m[e2.banner]?.gender && m[e2.banner].gender !== n2.appearance?.gender ? { k: `msg.cos.gender` } : e2.ride !== void 0 && !F().items.includes(e2.ride) ? { k: `msg.kd.noRide` } : null;
}
function Ce(e2, t2, n2) {
  return T.includes(t2) ? !Number.isInteger(n2) || n2 < 1 ? { k: `msg.kd.honQty` } : k(e2).pts < n2 * 2 ? { k: `msg.kd.needPts`, p: { n: n2 * 2 } } : null : { k: `msg.kd.noHon` };
}
function we(e2 = S[0]) {
  let t2 = V(e2), n2 = t2.reduce((e3, t3) => e3 + t3.w, 0), r2 = (e3) => +(e3 / n2 * 100).toFixed(3), i2 = t2.map((e3) => `excl` in e3 ? { excl: e3.excl, pct: r2(e3.w) } : `hon` in e3 ? { hon: e3.hon, pct: r2(e3.w) } : { reward: e3.reward, pct: r2(e3.w) }), a2 = F(), o2 = 1 - h - x * a2.items.length, s2 = d.reduce((e3, t3) => e3 + t3.w, 0);
  return { xam: i2, tui: [{ id: `regular`, pct: +(x * a2.items.length * 100).toFixed(3) }, { id: a2.hidden, pct: +(h * 100).toFixed(3) }], tuiMats: d.map((e3) => ({ reward: e3.reward, pct: +(e3.w / s2 * o2 * 100).toFixed(2) })) };
}
function Te(e2) {
  let t2 = V(e2), n2 = t2.reduce((e3, t3) => e3 + t3.w, 0), r2 = t2.reduce((e3, t3) => e3 + (`excl` in t3 ? t3.w : 0), 0) / n2, i2 = (1 - (1 - r2) ** 100) / r2;
  return { pct: +(100 / i2).toFixed(2), every: Math.round(i2) };
}
var J = (e2) => e2.welfare?.kd?.vt ?? { pity: 0, pityDi: 0, pts: 0, n: 0 }, Y = C.filter((e2) => e2.tier === `than`).map((e2) => e2.id), X = C.filter((e2) => e2.tier === `di`).map((e2) => e2.id), Z = (e2) => {
  let t2 = J(e2).target;
  return t2 && Y.includes(t2) ? t2 : Y[0];
}, Ee = (e2, t2) => E(e2, t2) >= 80 && J(e2).day !== o(t2), De = [.../* @__PURE__ */ new Set([...C.map((e2) => w(e2.id)), ...[...c, ...y].flatMap((e2) => e2.reward.items?.map((e3) => e3.id) ?? [])])], Oe = (e2, t2, n2) => {
  let r2 = De.filter((n3) => !e2.inventory.some((e3) => e3.id === n3 && e3.qty + 10 * t2 <= (l[n3]?.stack ?? 1))).length;
  return Math.max(0, Math.min(t2, r2) - Math.max(0, n2 - e2.inventory.length));
}, ke = (e2, t2) => I(`thu`, e2, t2), Q = (e2, t2) => !!e2.pets?.list.some((e3) => e3.sp === t2 && (e3.star ?? 0) >= 5);
function Ae(e2, n2, r2, a2, o2 = 0) {
  let l2 = { ...J(e2) }, u2 = [], d2 = [], f2 = [...l2.log ?? []], p2 = /* @__PURE__ */ new Set([...l2.got ?? [], ...e2.pets?.book ?? []]), m2 = Z(e2);
  for (let h2 = 0; h2 < n2; h2++) {
    let g2 = h2 >= n2 - r2, _2 = g2 ? y : c, v2 = a2();
    l2.n++, l2.pts++, g2 && (l2.paid = (l2.paid ?? 0) + 1);
    let b2;
    if (l2.pity + 1 >= 200 || v2 < 3e-3) b2 = { sp: m2, tier: `than`, dup: 0, ...v2 >= 3e-3 ? { pity: true } : {} }, l2.pity = 0, l2.pityDi++, p2.has(m2) || (p2.add(m2), d2.push(m2));
    else if (l2.pityDi + 1 >= 20 || v2 < 3e-3 + 0.04) b2 = { sp: X[Math.min(X.length - 1, Math.floor((v2 < 3e-3 + 0.04 ? v2 - s : a2() * i) / i * X.length))], tier: `di`, dup: 0, ...v2 >= 3e-3 + 0.04 ? { pity: true } : {} }, l2.pityDi = 0, l2.pity++;
    else {
      let e3 = _2.reduce((e4, t3) => e4 + t3.w, 0), t2 = (v2 - s - i) / (1 - s - i) * e3, n3 = _2.at(-1);
      for (let e4 of _2) if (t2 -= e4.w, t2 < 0) {
        n3 = e4;
        break;
      }
      b2 = { reward: n3.reward }, l2.pity++, l2.pityDi++;
    }
    `sp` in b2 && Q(e2, b2.sp) && (b2.dup = t[b2.tier], l2.pts += b2.dup, g2 && (l2.paid += b2.dup)), f2.unshift([o2, `sp` in b2 ? b2.sp : b2.reward.items?.[0]?.id ?? `lt`, +!!g2]), u2.push(b2);
  }
  return l2.log = f2.slice(0, 30), d2.length && (l2.got = [...l2.got ?? [], ...d2]), { got: u2, state: l2, eggs: u2.flatMap((e3) => `sp` in e3 && !e3.dup ? [w(e3.sp)] : []), first: d2 };
}
function je(e2, t2, n2) {
  return !X.includes(t2) && !Y.includes(t2) ? `notDi` : Q(e2, t2) ? `maxed` : Y.includes(t2) && Me(e2, n2) >= 3 ? `weekCap` : J(e2).pts < $(t2) ? `needPts` : null;
}
var $ = (e2) => Y.includes(e2) ? v : 50, Me = (e2, t2) => {
  let n2 = J(e2).than;
  return n2?.w === D(t2) ? n2.n : 0;
};
function Ne(t2, n2) {
  let i2 = e.find((e2) => e2.id === n2), a2 = J(t2);
  if (!i2) return `none`;
  let o2 = i2.give.items?.find((e2) => r(e2.id))?.id;
  return o2 && (t2.pets?.skins?.includes(r(o2)) || t2.inventory.some((e2) => e2.id === o2)) ? `owned` : a2.pts < i2.pts ? `needPts` : i2.paid && (a2.paid ?? 0) < i2.pts ? `needPaid` : null;
}
var Pe = (e2, t2, n2 = false) => ({ ...e2, pts: e2.pts - t2, paid: Math.max(0, Math.min(e2.pts - t2, (e2.paid ?? 0) - (n2 ? t2 : 0))) });
function Fe() {
  let e2 = 1 - s - i, t2 = (t3) => {
    let n2 = t3.reduce((e3, t4) => e3 + t4.w, 0);
    return t3.map((t4) => ({ reward: t4.reward, pct: +(t4.w / n2 * e2 * 100).toFixed(2) }));
  };
  return { than: +(s * 100).toFixed(2), di: X.map((e3) => ({ sp: e3, pct: +(i / X.length * 100).toFixed(2) })), paid: t2(y), free: t2(c) };
}
export { xe as A, $ as B, ve as C, R as D, U as E, Ee as F, Me as G, Pe as H, Fe as I, Ae as L, ue as M, le as N, B as O, ke as P, Oe as R, ye as S, _e as T, J as U, je as V, Z as W, q as _, H as a, Te as b, de as c, me as d, K as f, M as g, N as h, W as i, k as j, G as k, Ce as l, we as m, Y as n, I as o, he as p, ge as r, fe as s, X as t, be as u, Se as v, F as w, P as x, V as y, Ne as z };
