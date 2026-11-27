// Thiên Kiếp Lục — src/game/core/petDivine.js
import { Ap as e, Lp as t, jp as n, kp as r } from "../data/maps.js";
import { Ht as i, I as a } from "../data/companion.v2.js";
var o = (e2, n2) => {
  let r2 = t(n2) ? e2?.divine?.[n2] ?? 0 : 0;
  return Number.isInteger(r2) && r2 >= 1 && r2 <= 5 ? r2 : 0;
}, s = (t2) => Number.isInteger(t2) && t2 >= 0 && t2 < 5 ? { god: e[t2], base: r[t2] } : null, c = (e2, t2, r2 = 0) => Math.max(0, Math.ceil((Math.max(e2, r2 ? r2 - a.hoChuCdMs : 0) + n - t2) / 1e3));
function l(e2, t2, n2) {
  return o(e2, n2) ? t2.evo ? !t2.skills?.includes(n2) || i(t2, n2) < 3 ? `base` : null : `evo` : `research`;
}
function u(e2, n2) {
  let r2 = n2.divineOn;
  return e2?.out === n2.uid && t(r2) && !l(e2, n2, r2) ? { id: r2, rank: o(e2, r2) } : null;
}
export { l as a, c as i, s as n, o as r, u as t };
