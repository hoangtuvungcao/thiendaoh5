// Thiên Kiếp Lục — src/game/core/memory.js
var e = globalThis.navigator?.deviceMemory ?? 8, t = e <= 2, n = e <= 4, r = typeof navigator < `u` && (/iP(hone|ad|od)/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), i = t || r, a = (i ? 24 : 64) << 20, o = i ? 2 : 6, s = (e2, t2, n2, r2 = false) => r2 || e2 && (n2 || t2 <= 1.15);
function c(e2, t2, n2, r2 = false) {
  if (t2 <= 2) return n2;
  let i2 = 2;
  return e2 <= (r2 ? 2.7 : 2) && (i2 = 1.5), e2 <= 1.3 && (i2 = 1), Math.min(n2, i2);
}
export { n as a, s as c, t as i, o as n, i as o, r, c as s, a as t };
