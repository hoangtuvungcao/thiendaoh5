// Thiên Kiếp Lục — src/game/core/store.kd.js
function e(e2) {
  try {
    return localStorage.getItem(e2);
  } catch {
    return null;
  }
}
function t(e2, t2) {
  try {
    return localStorage.setItem(e2, t2), true;
  } catch {
    return false;
  }
}
function n(e2) {
  try {
    localStorage.removeItem(e2);
  } catch {
  }
}
function r(t2, n2) {
  let r2 = e(t2);
  if (r2 === null) return n2;
  try {
    return JSON.parse(r2);
  } catch {
    return n2;
  }
}
var i = (e2, n2) => t(e2, JSON.stringify(n2));
export { i as a, t as i, e as n, r, n as t };
