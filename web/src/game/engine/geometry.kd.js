// Thiên Kiếp Lục — src/game/engine/geometry.kd.js
var e = (e2, t2) => Math.hypot(e2.x - t2.x, e2.y - t2.y), t = (e2, t2) => Math.atan2(t2.y - e2.y, t2.x - e2.x), n = (e2) => e2.kind === `circle` ? e2.radius : e2.kind === `ring` ? e2.outer : e2.kind === `cone` ? e2.length : Math.hypot(e2.length, e2.width / 2);
function r(e2, t2, n2, r2, i = 0.35) {
  let a = e2.x - t2.x, o = e2.y - t2.y, s = Math.hypot(a, o);
  switch (r2.kind) {
    case `circle`:
      return s <= r2.radius + i;
    case `ring`:
      return s >= r2.inner - i && s <= r2.outer + i;
    case `cone`: {
      if (s > r2.length + i) return false;
      if (s < i + 0.3) return true;
      let e3 = Math.atan2(o, a) - n2;
      return e3 = Math.atan2(Math.sin(e3), Math.cos(e3)), Math.abs(e3) <= r2.angle * Math.PI / 360 + Math.asin(Math.min(1, i / s));
    }
    case `line`: {
      let e3 = a * Math.cos(n2) + o * Math.sin(n2), t3 = -a * Math.sin(n2) + o * Math.cos(n2);
      return e3 >= -i && e3 <= r2.length + i && Math.abs(t3) <= r2.width / 2 + i;
    }
  }
}
export { n as i, e as n, r, t };
