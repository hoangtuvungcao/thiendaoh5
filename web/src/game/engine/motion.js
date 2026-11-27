// Thiên Kiếp Lục — src/game/engine/motion.js
import { s as e } from "../core/settings.js";
var t = { press: 80, pop: 180, win: 200, moment: 600, spin: 800 }, n = () => e.calm;
if (typeof Element < `u` && !Element.prototype.animate.calm) {
  let t2 = Element.prototype.animate, n2 = function(n3, r) {
    return t2.call(this, n3, e.calm ? { ...typeof r == `number` ? {} : r, duration: 0, delay: 0, endDelay: 0 } : r);
  };
  n2.calm = true, Element.prototype.animate = n2;
}
export { n, t };
