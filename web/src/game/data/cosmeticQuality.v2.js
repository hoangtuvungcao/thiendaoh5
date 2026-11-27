// Thiên Kiếp Lục — src/game/data/cosmeticQuality.v2.js
import { Xl as e, ml as t, xu as n } from "./maps.v2.js";
var r = { hongTuyen: `thread`, tinhHa: `stars`, mauDon: `bloom`, bachLien: `lotus`, loiKiep: `thunder`, tuTinh: `sand`, beNguyet: `moon` }, i = [0, 1, 2, 3].map((e2) => ({ grade: e2, motif: `plain`, tint: 16048565, cycleMs: 3200 })), a = /* @__PURE__ */ new Map(), o = { cols: 4, frames: 12, durations: [800, 800, 50, 50, 60, 50, 500, 500, 500, 500, 500, 490] }, s = 0.6, c = Array(12).fill(400), l = { cell: 320, regular: 22, top: 28, path: [[0.5, 0.06], [0.811, 0.189], [0.94, 0.5], [0.811, 0.811], [0.5, 0.94], [0.189, 0.811], [0.06, 0.5], [0.189, 0.189]] }, u = (e2) => e2.map((t2, n2) => t2 + (n2 === 0 || n2 === e2.length - 1 ? 600 : 0)), d = u(o.durations), f = u(c);
function p(e2, t2 = ``) {
  let r2 = e2 === `avatar` ? (n[t2]?.tier ?? 0) >= 3 : g(t2).grade >= 2, i2 = e2 === `avatar` ? (n[t2]?.tier ?? 0) >= 4 : g(t2).grade >= 3;
  return r2 ? { path: `${e2}-motion/${t2}`, ...o, durations: e2 === `avatar` ? i2 ? o.durations : d : i2 ? c : f } : void 0;
}
function m(e2, t2) {
  let n2 = e2.reduce((e3, t3) => e3 + t3, 0), r2 = (t2 % n2 + n2) % n2;
  for (let t3 = 0; t3 < e2.length; t3++) {
    if (r2 < e2[t3]) return t3;
    r2 -= e2[t3];
  }
  return 0;
}
function h(e2, t2) {
  let n2 = e2.reduce((e3, t3) => e3 + t3, 0), r2 = (t2 % n2 + n2) % n2, i2 = m(e2, t2);
  for (let t3 = 0; t3 < i2; t3++) r2 -= e2[t3];
  return { frame: i2, next: (i2 + 1) % e2.length, mix: r2 / e2[i2] };
}
function g(n2 = ``) {
  let o2 = a.get(n2);
  if (o2) return o2;
  let s2 = t[n2];
  if (!s2) return i[0];
  let c2 = s2.src.by === `gacha` ? e[s2.src.banner] : void 0, l2 = c2 ? c2.prem?.top ? 3 : c2.prem ? 2 : 1 : s2.tier >= 5 ? 3 : s2.tier === 4 ? 2 : +(s2.tier === 3), u2 = { grade: l2, motif: c2 ? r[c2.id] ?? `plain` : `plain`, tint: c2 ? Number.parseInt(c2.tint.slice(1), 16) : s2.tint ?? s2.fx?.tint ?? i[l2].tint, cycleMs: 3200 };
  return a.set(n2, u2), u2;
}
function _(e2 = ``, t2 = ``) {
  if (!e2) return g(t2);
  let r2 = n[e2]?.tier ?? 0;
  return i[r2 >= 4 ? 2 : +(r2 === 3)];
}
function v(e2, t2, n2, r2 = 0) {
  let i2 = (n2 / e2.cycleMs + r2) * Math.PI * 2, a2 = Math.sin(i2);
  if (e2.motif === `moon`) return [t2 === `spirit` ? a2 * 0.018 : 0, 1, 1, 0.94 + a2 * 0.06];
  if (e2.motif === `sand`) return [t2 === `spirit` ? a2 * 0.022 : 0, 1, 1, 0.96 + a2 * 0.04];
  if (t2 === `back` && e2.motif === `stars`) return [0, 1, 1, 0.96 + a2 * 0.04];
  if (t2 === `back` && e2.motif === `thread`) return [a2 * 0.025, 1, 1, 1];
  if (t2 === `spirit` && e2.motif === `thunder`) {
    let t3 = ((n2 / e2.cycleMs + r2) % 1 + 1) % 1, i3 = Math.exp(-(((t3 - 0.12) / 0.035) ** 2)) + Math.exp(-(((t3 - 0.24) / 0.035) ** 2));
    return [i3 * 0.035, 1, 1, 0.9 + Math.min(1, i3) * 0.1];
  }
}
function y(e2, t2) {
  let n2 = t2 % 8, r2 = n2 / 8 * Math.PI * 2;
  return n2 >= 6 ? { at: `spirit`, x: 0.56, y: 0.42 } : e2.motif === `moon` && n2 >= 3 ? { at: `back`, x: [0.5, 0.3, 0.7][n2 % 3], y: n2 % 3 == 0 ? 0.12 : 0.26 } : e2.motif === `sand` && n2 < 3 ? { at: `floor`, x: Math.cos(r2) * 0.62, y: Math.sin(r2) * 0.12 } : e2.motif === `sand` || e2.motif === `lotus` ? { at: `back`, x: 0.5 + Math.cos(r2) * 0.35, y: 0.5 + Math.sin(r2) * 0.32 } : e2.motif === `thread` || e2.motif === `stars` ? { at: `back`, x: 0.2 + n2 * 0.1, y: 0.38 + Math.sin(r2) * 0.1 } : { at: `floor`, x: Math.cos(r2) * 0.62, y: Math.sin(r2) * 0.12 };
}
export { p as a, v as c, h as i, s as n, _ as o, g as r, y as s, l as t };
