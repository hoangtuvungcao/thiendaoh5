// Thiên Kiếp Lục — src/game/core/tinhVucHall.js
import { wl as e, xl as t, yl as n } from "../data/maps.js";
import { gn as r, on as i } from "../data/tinhVuc.js";
var a = 6e4, o = 0.3;
function s(e2) {
  if (e2 <= 0) return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let t2 = e2 >= 10 ? 2 : 1, n2 = Math.min(4, Math.floor(e2 / 8)), r2 = Math.max(0, Math.floor(e2 * o) - 1 - t2 - n2), i2 = Math.min(8, r2);
  return r2 -= i2, { 1: 1, 2: t2, 3: n2, 4: i2, 5: Math.min(12, r2) };
}
var c = (e2, t2) => t2.pts - e2.pts || e2.at - t2.at || e2.aid - t2.aid;
function l(e2, n2, r2, i2) {
  let a2 = s(n2), o2 = { seats: [], skip: [] }, l2 = /* @__PURE__ */ new Set(), u2 = t.reduce((e3, t2) => e3 + a2[t2], 0);
  for (let n3 of [...e2].sort(c)) {
    if (u2 <= 0) break;
    let e3 = r2 > 0 && n3.trialUntil > i2 ? `trial` : n3.days < r2 ? `days` : n3.pts < 600 ? `floor` : n3.owner.some((e4) => l2.has(e4)) ? `owner` : null;
    if (e3) {
      o2.skip.push({ aid: n3.aid, why: e3 });
      continue;
    }
    let s2 = t.find((e4) => a2[e4] > 0);
    a2[s2]--, u2--;
    for (let e4 of n3.owner) l2.add(e4);
    o2.seats.push({ aid: n3.aid, k: s2 });
  }
  return o2;
}
var u = { 1: { notice: true, callGapMs: 10 * a, muteCap: 10 }, 2: { notice: true, callGapMs: 10 * a, muteCap: 10 }, 3: { notice: false, callGapMs: 30 * a, muteCap: 3 }, 4: { notice: false, callGapMs: 0, muteCap: 0 }, 5: { notice: false, callGapMs: 0, muteCap: 0 } }, d = { 1: 30, 2: 20, 3: 10, 4: 5, 5: 0 }, f = (e2) => r(e2) + i, p = (e2) => r(e2) + 6048e5 + i, m = new Map(n.flatMap((n2) => t.map((t2) => [e(t2, n2), { k: t2, v: n2 }]))), h = (e2) => e2 ? m.get(e2) : void 0;
function g(e2, t2) {
  let n2 = e2.titles;
  if (!n2 || !e2.tinhVuc) return;
  let r2;
  for (let i2 of n2.own) {
    let a2 = m.get(i2);
    !a2 || a2.v !== e2.tinhVuc.v || (n2.exp?.[i2] ?? 0) <= t2 || (!r2 || a2.k < r2.k) && (r2 = a2);
  }
  return r2;
}
var _ = [`over`, `mem`, `rank`], v = [`cong`, `power`, `all`], y = [`on`, `all`, `seat`];
export { d as a, c, p as d, f, u as i, s as l, v as n, o, h as p, _ as r, g as s, y as t, l as u };
