// Thiên Kiếp Lục — src/game/engine/interp.js
var e = () => ({ buf: [], vx: 0, vy: 0, vt: -1 }), t = { at: 0, gap: 0, quiet: false };
function n(e2) {
  t.gap = t.at ? e2 - t.at : 0, t.at = e2, t.quiet = false;
}
function r() {
  t.quiet = true;
}
var i = (e2) => t.at > 0 && !t.quiet && e2 - t.at > 100, a = 150, o = 100, s = 600, c = 320 / 1e3;
function l(e2, t2, n2, r2, i2 = false) {
  let a2 = e2.buf, o2 = a2[a2.length - 1];
  if (!(o2 && o2.x === t2 && o2.y === n2)) {
    if (o2 && r2 - o2.t < 8) {
      o2.x = t2, o2.y = n2;
      return;
    }
    o2 && r2 - o2.t > 250 && !i2 && a2.push({ t: r2 - 50, x: o2.x, y: o2.y }), a2.push({ t: r2, x: t2, y: n2 }), a2.length > 12 && a2.shift();
  }
}
function u(e2, t2, n2, r2) {
  let i2 = e2.buf;
  for (; i2.length >= 2 && i2[1].t <= t2; ) i2.shift();
  let l2 = i2[0], u2 = i2[1];
  if (!l2) return null;
  if (u2 && t2 >= l2.t) {
    let n3 = Math.max(1, u2.t - l2.t), i3 = Math.min(1, (t2 - l2.t) / n3);
    return r2.x = l2.x + (u2.x - l2.x) * i3, r2.y = l2.y + (u2.y - l2.y) * i3, e2.vx = (u2.x - l2.x) / n3, e2.vy = (u2.y - l2.y) / n3, e2.vt = n3 <= 250 ? u2.t : -1, `lerp`;
  }
  let d = t2 - l2.t;
  if (!u2 && n2 && d > 0 && d < s && e2.vt === l2.t && Math.hypot(e2.vx, e2.vy) <= c) {
    let t3 = o * (1 - Math.exp(-Math.min(d, a) / o));
    return r2.x = l2.x + e2.vx * t3, r2.y = l2.y + e2.vy * t3, `extra`;
  }
  return r2.x = l2.x, r2.y = l2.y, `hold`;
}
export { r as a, n as i, u as n, l as o, e as r, i as s, t };
