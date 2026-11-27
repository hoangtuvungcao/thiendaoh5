// Thiên Kiếp Lục — src/game/engine/dpr.js
import { s as e } from "../core/settings.kd.js";
import { t } from "../network/connDiag.kd.js";
var n = { press: 80, pop: 180, win: 200, moment: 600, spin: 800 }, r = () => e.calm;
if (typeof Element < `u` && !Element.prototype.animate.calm) {
  let t2 = Element.prototype.animate, n2 = function(n3, r2) {
    return t2.call(this, n3, e.calm ? { ...typeof r2 == `number` ? {} : r2, duration: 0, delay: 0, endDelay: 0 } : r2);
  };
  n2.calm = true, Element.prototype.animate = n2;
}
var i = globalThis.__vpScale ?? 1, a = Math.min(e.sharp && !t ? 3 : 2, Math.max(1, (globalThis.devicePixelRatio || 1) * i));
function o() {
  a = Math.min(a, 2);
}
export { r as i, o as n, n as r, a as t };
