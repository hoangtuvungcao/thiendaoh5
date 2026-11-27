// Thiên Kiếp Lục — src/game/data/kyDuyen.v2.js
import { $l as e, Nf as t, Qf as n, Ql as r, Us as i, Xl as a, Yl as o, Zl as s, _u as c, au as l, bu as u, cu as d, fp as f, gu as p, hu as m, iu as h, ka as g, lu as _, ml as v, mu as y, nu as b, ou as ee, pu as x, ru as te, su as ne, tu as S, uu as re, vu as ie, yu as ae } from "./maps.v3.js";
import { Ql as C, Zl as oe } from "../core/preloadHelper.v2.js";
import { f as w, fn as T, rr as se, sn as E } from "./liveops.v3.js";
var D = (e2) => e2.welfare?.kd ?? { pity: 0, pts: 0, n: 0, t: 0 }, O = 864e5, k = (e2) => E(`${T(e2)} 00:00`), ce = (e2) => Math.round((k(e2) - E(`${r} 00:00`)) / (7 * O)), le = (e2, t2) => e2[(t2 % e2.length + e2.length) % e2.length], ue = (e2, t2) => {
  let n2 = a[D(e2).wish ?? ``];
  return n2 && j(n2, t2) ? n2 : o[0];
}, A = (e2) => e2.prem ? E(`${e2.prem.from} 00:00`) : 0, j = (e2, t2) => t2 === void 0 || t2 >= A(e2), M = (e2) => {
  let t2 = D(e2).ride;
  return t2 && N().items.includes(t2) ? t2 : void 0;
}, de = (e2) => k(e2) + 7 * O, fe = (e2) => le(C, ce(e2)), N = () => ee.find((e2) => e2.id === ne), pe = (e2, t2) => w(e2, t2) >= 100 && D(e2).day !== g(t2);
function P(e2, t2, n2) {
  let r2 = Math.min(t2, n2), i2 = t2 - r2;
  return { items: r2, ngoc: Math.floor(i2 / 10) * l[`${e2}10`] + i2 % 10 * l[e2] };
}
var F = [`outfit`, `frame`, `bg`, `layer`, `spirit`, `mount`], I = (e2, t2) => t2 === `spirit` || t2 === `mount` ? e2.prem?.[t2] : e2[t2], L = (e2, t2) => I(e2, t2), R = (e2) => e2.prem ? [`outfit`, `layer`, `spirit`, `mount`, `frame`, `bg`] : [`outfit`, `layer`, `frame`, `bg`], z = (e2) => e2.prem ? e2.prem.top ? h : te : b, me = (e2, t2) => t2 === `frame` || t2 === `bg` || t2 === (e2.prem ? `spirit` : `layer`), he = (e2, t2) => !!e2.prem && t2 >= A(e2) && t2 < A(e2) + 21 * O, ge = (e2, t2) => e2 === `tui` || e2 === `xam` && !!t2.prem, B = (e2) => o.find((t2) => F.some((n2) => I(t2, n2) === e2)), V = (e2, t2) => R(t2).every((n2) => G(e2, L(t2, n2)));
function H(e2) {
  let t2 = e2.cos?.on.outfit, n2 = t2 && v[t2]?.fxSkin ? B(t2) : void 0;
  return n2 && V(e2, n2) ? t2 : ``;
}
var _e = (e2) => e2.cos?.fxOff ? `` : H(e2), ve = (e2, t2) => [R(t2).filter((n2) => G(e2, L(t2, n2))).length, R(t2).length];
function ye(e2, t2, n2, r2, i2) {
  let a2 = { ...D(e2) }, o2 = /* @__PURE__ */ new Set(), c2 = [], l2 = (t3) => o2.has(t3) || G(e2, t3), u2 = z(t2), d2 = u2.reduce((e3, t3) => e3 + t3.w, 0);
  for (let e3 = 0; e3 < n2; e3++) {
    let e4;
    if (a2.pity + 1 >= 100) {
      let n3 = u2.filter((e5) => `excl` in e5 && me(t2, e5.excl)), i3 = n3.filter((e5) => !l2(L(t2, e5.excl))), a3 = i3.length ? i3 : n3, o3 = r2() * a3.reduce((e5, t3) => e5 + t3.w, 0), s2 = a3.at(-1);
      for (let e5 of a3) if (o3 -= e5.w, o3 < 0) {
        s2 = e5;
        break;
      }
      e4 = { slot: s2.excl, id: L(t2, s2.excl), dup: 0 };
    } else {
      let n3 = r2() * d2;
      for (let r3 of u2) if (n3 -= r3.w, !(n3 >= 0)) {
        e4 = `excl` in r3 ? { slot: r3.excl, id: L(t2, r3.excl), dup: 0 } : `hon` in r3 ? { reward: { items: [{ id: oe[i2].token, qty: r3.hon }] } } : { reward: r3.reward };
        break;
      }
      e4 ??= { reward: u2.at(-1).reward };
    }
    a2.n++, a2.pts++, `id` in e4 ? (a2.pity = 0, l2(e4.id) ? (e4.dup = s[e4.slot], a2.pts += e4.dup) : o2.add(e4.id)) : a2.pity++, c2.push(e4);
  }
  return { got: c2, state: a2, unlock: [...o2] };
}
function be(t2, n2, r2) {
  let i2 = N(), a2 = { ...D(t2) }, o2 = /* @__PURE__ */ new Set(), c2 = [], l2 = (e2) => o2.has(e2) || !!t2.sword?.owned.includes(e2), u2 = x.reduce((e2, t3) => e2 + t3.w, 0);
  for (let d2 = 0; d2 < n2; d2++) {
    a2.t++, a2.pts++;
    let n3 = r2(), d3 = e + S * i2.items.length;
    if (n3 >= d3) {
      let e2 = (n3 - d3) / (1 - d3) * u2, t3 = x.at(-1);
      for (let n4 of x) if (e2 -= n4.w, e2 < 0) {
        t3 = n4;
        break;
      }
      c2.push({ reward: t3.reward });
      continue;
    }
    let f2 = n3 < e, p2 = M(t2), m2 = f2 ? i2.hidden : p2 && !l2(p2) ? p2 : i2.items[Math.min(i2.items.length - 1, Math.floor((n3 - e) / S))], h2 = { id: m2, hidden: f2, dup: 0 };
    l2(m2) ? (h2.dup = f2 ? s.hidden : s.blind, a2.pts += h2.dup) : o2.add(m2), c2.push(h2);
  }
  return { got: c2, state: a2, unlock: [...o2] };
}
function U(e2) {
  let t2 = N();
  for (let t3 of o) for (let n2 of F) if (I(t3, n2) === e2) return (t3.prem ? t3.prem.top ? re : _ : d)[n2];
  if (e2 === t2.hidden) return d.hidden;
  if (t2.items.includes(e2)) return d.blind;
}
var xe = (e2) => t[e2]?.src === `blind`, W = (e2) => !!t[e2], G = (e2, t2) => W(t2) ? !!e2.sword?.owned.includes(t2) : !!v[t2] && se(e2, t2);
function Se(e2, t2, n2) {
  let r2 = U(t2), i2 = B(t2);
  return r2 === void 0 ? { k: `msg.kd.notSparkable` } : i2 && !j(i2, n2) ? { k: `msg.kd.setClosed` } : W(t2) && !e2.sword ? { k: `msg.kd.swordFirst` } : G(e2, t2) ? { k: `msg.kd.owned` } : D(e2).pts < r2 ? { k: `msg.kd.needPts`, p: { n: r2 } } : null;
}
function Ce(e2, t2) {
  return e2.banner === void 0 && e2.ride === void 0 ? { k: `msg.kd.pickNone` } : e2.banner !== void 0 && !Object.hasOwn(a, e2.banner) ? { k: `msg.kd.noSet` } : e2.banner !== void 0 && !j(a[e2.banner], t2) ? { k: `msg.kd.setClosed` } : e2.ride !== void 0 && !N().items.includes(e2.ride) ? { k: `msg.kd.noRide` } : null;
}
function we(e2, t2, n2) {
  return C.includes(t2) ? !Number.isInteger(n2) || n2 < 1 ? { k: `msg.kd.honQty` } : D(e2).pts < n2 * 2 ? { k: `msg.kd.needPts`, p: { n: n2 * 2 } } : null : { k: `msg.kd.noHon` };
}
function Te(t2 = o[0]) {
  let n2 = z(t2), r2 = n2.reduce((e2, t3) => e2 + t3.w, 0), i2 = (e2) => +(e2 / r2 * 100).toFixed(3), a2 = n2.map((e2) => `excl` in e2 ? { excl: e2.excl, pct: i2(e2.w) } : `hon` in e2 ? { hon: e2.hon, pct: i2(e2.w) } : { reward: e2.reward, pct: i2(e2.w) }), s2 = N(), c2 = 1 - e - S * s2.items.length, l2 = x.reduce((e2, t3) => e2 + t3.w, 0);
  return { xam: a2, tui: [{ id: `regular`, pct: +(S * s2.items.length * 100).toFixed(3) }, { id: s2.hidden, pct: +(e * 100).toFixed(3) }], tuiMats: x.map((e2) => ({ reward: e2.reward, pct: +(e2.w / l2 * c2 * 100).toFixed(2) })) };
}
function Ee(e2) {
  let t2 = z(e2), n2 = t2.reduce((e3, t3) => e3 + t3.w, 0), r2 = t2.reduce((e3, t3) => e3 + (`excl` in t3 ? t3.w : 0), 0) / n2, i2 = (1 - (1 - r2) ** 100) / r2;
  return { pct: +(100 / i2).toFixed(2), every: Math.round(i2) };
}
var K = (e2) => e2.welfare?.kd?.vt ?? { pity: 0, pityDi: 0, pts: 0, n: 0 }, q = n.filter((e2) => e2.tier === `than`).map((e2) => e2.id), J = n.filter((e2) => e2.tier === `di`).map((e2) => e2.id), Y = (e2) => {
  let t2 = K(e2).target;
  return t2 && q.includes(t2) ? t2 : q[0];
}, De = (e2, t2) => w(e2, t2) >= 80 && K(e2).day !== g(t2), Oe = [.../* @__PURE__ */ new Set([...n.map((e2) => f(e2.id)), ...[...p, ...c].flatMap((e2) => e2.reward.items?.map((e3) => e3.id) ?? [])])], ke = (e2, t2, n2) => {
  let r2 = Oe.filter((n3) => !e2.inventory.some((e3) => e3.id === n3 && e3.qty + 10 * t2 <= (i[n3]?.stack ?? 1))).length;
  return Math.max(0, Math.min(t2, r2) - Math.max(0, n2 - e2.inventory.length));
}, Ae = (e2, t2) => P(`thu`, e2, t2), X = (e2, t2) => !!e2.pets?.list.some((e3) => e3.sp === t2 && (e3.star ?? 0) >= 5);
function Z(e2, t2, n2, r2, i2 = 0) {
  let a2 = { ...K(e2) }, o2 = [], s2 = [], l2 = [...a2.log ?? []], d2 = /* @__PURE__ */ new Set([...a2.got ?? [], ...e2.pets?.book ?? []]), h2 = Y(e2);
  for (let f2 = 0; f2 < t2; f2++) {
    let g2 = f2 >= t2 - n2, _2 = g2 ? c : p, v2 = r2();
    a2.n++, a2.pts++, g2 && (a2.paid = (a2.paid ?? 0) + 1);
    let b2;
    if (a2.pity + 1 >= 200 || v2 < 3e-3) b2 = { sp: h2, tier: `than`, dup: 0, ...v2 >= 3e-3 ? { pity: true } : {} }, a2.pity = 0, a2.pityDi++, d2.has(h2) || (d2.add(h2), s2.push(h2));
    else if (a2.pityDi + 1 >= 20 || v2 < 3e-3 + 0.04) b2 = { sp: J[Math.min(J.length - 1, Math.floor((v2 < 3e-3 + 0.04 ? v2 - u : r2() * y) / y * J.length))], tier: `di`, dup: 0, ...v2 >= 3e-3 + 0.04 ? { pity: true } : {} }, a2.pityDi = 0, a2.pity++;
    else {
      let e3 = _2.reduce((e4, t4) => e4 + t4.w, 0), t3 = (v2 - u - y) / (1 - u - y) * e3, n3 = _2.at(-1);
      for (let e4 of _2) if (t3 -= e4.w, t3 < 0) {
        n3 = e4;
        break;
      }
      b2 = { reward: n3.reward }, a2.pity++, a2.pityDi++;
    }
    `sp` in b2 && X(e2, b2.sp) && (b2.dup = m[b2.tier], a2.pts += b2.dup, g2 && (a2.paid += b2.dup)), l2.unshift([i2, `sp` in b2 ? b2.sp : b2.reward.items?.[0]?.id ?? `lt`, +!!g2]), o2.push(b2);
  }
  return a2.log = l2.slice(0, 30), s2.length && (a2.got = [...a2.got ?? [], ...s2]), { got: o2, state: a2, eggs: o2.flatMap((e3) => `sp` in e3 && !e3.dup ? [f(e3.sp)] : []), first: s2 };
}
function je(e2, t2, n2) {
  return !J.includes(t2) && !q.includes(t2) ? `notDi` : X(e2, t2) ? `maxed` : q.includes(t2) && $(e2, n2) >= 3 ? `weekCap` : K(e2).pts < Q(t2) ? `needPts` : null;
}
var Q = (e2) => q.includes(e2) ? ae : 50, $ = (e2, t2) => {
  let n2 = K(e2).than;
  return n2?.w === T(t2) ? n2.n : 0;
};
function Me(e2, t2) {
  let n2 = ie.find((e3) => e3.id === t2), r2 = K(e2);
  return n2 ? r2.pts < n2.pts ? `needPts` : n2.paid && (r2.paid ?? 0) < n2.pts ? `needPaid` : null : `none`;
}
var Ne = (e2, t2, n2 = false) => ({ ...e2, pts: e2.pts - t2, paid: Math.max(0, Math.min(e2.pts - t2, (e2.paid ?? 0) - (n2 ? t2 : 0))) });
function Pe() {
  let e2 = 1 - u - y, t2 = (t3) => {
    let n2 = t3.reduce((e3, t4) => e3 + t4.w, 0);
    return t3.map((t4) => ({ reward: t4.reward, pct: +(t4.w / n2 * e2 * 100).toFixed(2) }));
  };
  return { than: +(u * 100).toFixed(2), di: J.map((e3) => ({ sp: e3, pct: +(y / J.length * 100).toFixed(2) })), paid: t2(c), free: t2(p) };
}
export { Se as A, Q as B, ye as C, I as D, V as E, De as F, $ as G, Ne as H, Pe as I, Z as L, de as M, ue as N, R as O, Ae as P, ke as R, be as S, ve as T, K as U, je as V, Y as W, G as _, B as a, Ee as b, fe as c, he as d, W as f, A as g, j as h, H as i, D as j, U as k, we as l, Te as m, q as n, P as o, ge as p, _e as r, pe as s, J as t, xe as u, Ce as v, N as w, M as x, z as y, Me as z };
