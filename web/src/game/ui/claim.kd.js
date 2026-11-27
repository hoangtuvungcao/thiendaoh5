// Thiên Kiếp Lục — src/game/ui/claim.kd.js
import { Jr as e, Ur as t } from "../data/tongVan.kd.js";
import { _ as n } from "../core/t.kd.js";
import { i as r, u as i } from "../core/session.js";
import { p as a } from "../core/windows.kd.js";
import { h as o, n as s } from "../data/reward.kd.js";
import { a as c, o as l } from "../network/net.kd.js";
import "../hud/faces.kd.js";
var u = (e2, n2) => {
  let i2 = r();
  return !!i2 && t(i2, o.wallet, n2, e2).err === null;
}, d = (e2) => {
  s(), l(`claim`, e2);
}, f = (e2) => JSON.stringify(e2), p = () => {
  let e2 = a.connection;
  return !c.room || e2 !== `ok` ? n(`ui.api.offline`) : void 0;
};
function m(t2, n2, r2) {
  if (t2.on || p()) return false;
  let a2 = (Array.isArray(n2) ? n2 : [n2]).filter((e2) => u(e2, i()));
  if (!a2.length) return false;
  let o2 = e(a2[0]), c2 = a2.length > 1 && a2.every((t3) => e(t3) === o2 && (t3.k !== `event` || o2 === `topup`));
  return t2.run(() => {
    if (s(), c2) l(`claimAll`, { win: o2 });
    else for (let e2 of a2) l(`claim`, e2);
  }, { key: r2 ?? (Array.isArray(n2) ? `all` : f(n2)), until: () => a2.every((e2) => !u(e2, i())) });
}
var h = (e2, t2) => (e2 ?? 0) >> t2 & 1, g = (e2) => Math.max(0, Math.ceil((o.wallet.cardUntil - e2) / 864e5));
export { p as a, d as i, u as n, f as o, g as r, m as s, h as t };
