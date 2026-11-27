// Thiên Kiếp Lục — src/game/engine/warmArt.v2.js
import { d as e, h as t } from "../network/track.v3.js";
var n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = 3, a = 0;
function o() {
  for (let [e2, t2] of r) {
    if (a >= i) return;
    r.delete(e2), t2();
  }
}
function s(e2, i2 = false) {
  let s2 = r.get(e2);
  s2 && i2 && (r.delete(e2), s2(true));
  let c2 = n.get(e2);
  return c2 && i2 ? t(e2, true).then(() => {
  }) : (c2 || (c2 = new Promise((n2) => {
    let s3 = (r2 = i2) => {
      a++, t(e2, r2).then(() => {
        a--, n2(), o();
      });
    };
    i2 ? s3() : r.set(e2, s3);
  }), n.set(e2, c2), o()), c2);
}
var c = (e2) => {
  for (let t2 of e2) s(t2);
}, l = (e2) => t(e2).then(() => {
}), u = e, d = ``, f = () => d, p = (e2) => {
  d = e2, e2 && u(e2);
};
export { s as a, p as i, f as n, c as o, l as r, u as t };
