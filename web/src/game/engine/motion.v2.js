// Thiên Kiếp Lục — src/game/engine/motion.v2.js
import { n as e } from "./motion.js";
function t(e2, t2, n2, r2) {
  let i2 = 3 * e2, a2 = 3 * (n2 - e2) - i2, o2 = 1 - i2 - a2, s2 = 3 * t2, c2 = 3 * (r2 - t2) - s2, l2 = 1 - s2 - c2, u2 = (e3) => ((o2 * e3 + a2) * e3 + i2) * e3, d = (e3) => ((l2 * e3 + c2) * e3 + s2) * e3, f = (e3) => (3 * o2 * e3 + 2 * a2) * e3 + i2;
  return (e3) => {
    if (e3 <= 0) return 0;
    if (e3 >= 1) return 1;
    let t3 = e3;
    for (let n3 = 0; n3 < 8; n3++) {
      let n4 = u2(t3) - e3, r3 = f(t3);
      if (Math.abs(n4) < 1e-5 || !r3) break;
      t3 -= n4 / r3;
    }
    return d(Math.min(1, Math.max(0, t3)));
  };
}
var n = { std: t(0.2, 0.8, 0.2, 1), out: t(0, 0, 0.58, 1), css: t(0.25, 0.1, 0.25, 1), pop: t(0.2, 1.5, 0.4, 1), hero: t(0.2, 1.4, 0.4, 1), slam: t(0.3, 1.3, 0.5, 1), wave: t(0.2, 0.7, 0.3, 1), linear: (e2) => e2 }, r = /* @__PURE__ */ new WeakMap();
function i(e2) {
  let t2 = r.get(e2);
  return t2 && (t2.tw.remove(), r.delete(e2), e2.lay.dx = t2.base[0], e2.lay.dy = t2.base[1]), [e2.lay.dx ?? 0, e2.lay.dy ?? 0];
}
function a(t2, a2) {
  let o2 = t2.c, s2 = i(t2), c2 = a2.scale0 ?? 1, l2 = a2.dy0 ?? 0, u2 = a2.alpha0 ?? 0, d = a2.ease ?? n.std, f = (e2) => {
    let n2 = d(e2), r2 = c2 + (1 - c2) * n2;
    o2.setScale(r2).setAlpha(Math.max(0, Math.min(1, u2 + (1 - u2) * Math.min(1, e2 === 1 ? 1 : n2)))), t2.lay.dx = s2[0] + t2.w * (1 - r2) / 2, t2.lay.dy = s2[1] + t2.h * (1 - r2) / 2 + l2 * (1 - n2), t2.root.dirty();
  };
  if (e()) return f(1), null;
  let p = { f: 0 };
  f(0);
  let m = t2.scene.tweens.add({ targets: p, f: 1, duration: a2.ms, delay: a2.delay ?? 0, ease: `Linear`, onUpdate: () => f(p.f), onComplete: () => {
    r.delete(t2), f(1);
  } });
  return r.set(t2, { tw: m, base: s2 }), m;
}
var o = (e2, t2, r2 = 0) => a(e2, { ms: t2, delay: r2, ease: n.css });
function s(t2, r2, i2 = 160) {
  if (e()) return;
  let a2 = { f: 0 }, o2 = () => t2.lay.dy ?? 0, s2 = 0;
  t2.scene.tweens.add({ targets: a2, f: 1, duration: i2, delay: r2, ease: `Linear`, onUpdate: () => {
    let e2 = n.out(a2.f), r3 = 3 * (e2 < 0.4 ? e2 / 0.4 : (1 - e2) / 0.6);
    t2.lay.dy = o2() - s2 + r3, s2 = r3, t2.root.dirty();
  }, onComplete: () => {
    t2.lay.dy = o2() - s2, s2 = 0, t2.root.dirty();
  } });
}
var c = 15e3;
function l(e2, t2, n2) {
  let r2 = new Set(e2.tweens.getTweens());
  n2();
  let i2 = e2.tweens.getTweens().filter((e3) => !r2.has(e3));
  if (t2 > 0) for (let e3 of i2) e3.seek(Math.min(t2, c), void 0, true);
  return i2;
}
function u(t2, n2, r2, i2, a2) {
  if (e() || !n2) return a2(n2), () => {
  };
  let o2 = { v: 0 };
  a2(0);
  let s2 = t2.tweens.add({ targets: o2, v: n2, duration: r2, delay: i2, ease: `Linear`, onUpdate: () => a2(o2.v), onComplete: () => a2(n2) });
  return () => s2.remove();
}
export { o as a, a as i, t as n, l as o, u as r, s, n as t };
