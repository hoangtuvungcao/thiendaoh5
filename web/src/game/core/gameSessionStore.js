// Thiên Kiếp Lục — src/game/core/gameSessionStore.js
import { $ as e, H as t } from "./client.js";
var n = () => ({ screen: `boot`, mapId: ``, instance: ``, error: ``, errorContact: false, seatRetry: false, worldReady: false, quiet: false, epoch: 0, loadPct: 0 }), r = e(n()), i = [], a = [], o = (e2) => {
  i.push(e2);
}, s = (e2) => {
  a.push(e2);
};
function c(t2) {
  let n2 = e(t2());
  return a.push(() => {
    let e2 = t2(), r2 = n2;
    for (let t3 of Object.keys(r2)) t3 in e2 || delete r2[t3];
    Object.assign(r2, e2);
  }), n2;
}
var l = (e2, reason) => {
  for (let t2 of e2) try {
    t2(reason);
  } catch (e3) {
    console.error(`[endSession]`, e3);
  }
};
async function u(e2 = `login`, reason) {
  let o2 = r.screen === `loading` || r.screen === `game`;
  l(i, reason), r.error = ``, r.errorContact = false, r.seatRetry = false, r.screen = e2, await t(), o2 && await new Promise((e3) => {
    let t2 = setTimeout(e3, 120);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      clearTimeout(t2), e3();
    }));
  }), l(a), Object.assign(r, n(), { screen: e2 });
}
var d = c(() => ({})), f = { inv: null, n: /* @__PURE__ */ new Map() }, p = (e2) => {
  let t2 = d.inventory;
  if (t2 !== f.inv) {
    f.inv = t2, f.n = /* @__PURE__ */ new Map();
    for (let e3 of t2 ?? []) f.n.set(e3.id, (f.n.get(e3.id) ?? 0) + e3.qty);
  }
  return f.n.get(e2) ?? 0;
}, m = () => d.appearance && d.realm !== void 0 ? { realm: d.realm, appearance: d.appearance, titles: d.titles, avatar: d.avatar, cos: d.cos, pets: d.pets, sword: d.sword } : null, h = () => !!d.name && !!d.stats, g = () => h() ? d : null, _ = 0, v = (e2) => {
  _ = e2 - Date.now();
}, y = () => Date.now() + _;
export { m as a, p as c, v as d, g as i, c as l, u as n, o, d as r, s, r as t, y as u };
