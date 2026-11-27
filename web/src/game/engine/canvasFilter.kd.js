// Thiên Kiếp Lục — src/game/engine/canvasFilter.kd.js
var e = typeof CanvasRenderingContext2D < `u` && `filter` in CanvasRenderingContext2D.prototype;
function t(e2, t2, n2, r2) {
  let i2 = e2.getTransform(), a2 = Math.hypot(i2.a, i2.b) || 1, o2 = e2.canvas.width + n2 * 8 + 64;
  e2.save(), e2.shadowColor = t2, e2.shadowBlur = n2 * 2, e2.shadowOffsetX = o2, e2.shadowOffsetY = 0, e2.translate(-o2 / a2, 0), e2.fillStyle = `#000`, e2.beginPath(), r2(e2), e2.fill(), e2.restore();
}
var n = (e2, t2) => Object.assign(document.createElement(`canvas`), { width: Math.max(1, Math.round(e2)), height: Math.max(1, Math.round(t2)) });
function r(e2, t2, n2, r2, i2 = {}) {
}
function i(e2, r2, i2, o2, s2) {
  if (!o2.length) return;
  let c2 = e2.getTransform(), l2 = Math.hypot(c2.a, c2.b) || 1, u2 = Math.hypot(c2.c, c2.d) || 1, d2 = Math.max(1, Math.round(r2 * l2)), f2 = Math.max(1, Math.round(i2 * u2)), p2 = c2.e, m2 = c2.f, h = n(d2 / 4, f2 / 4), g = n(d2 / 8, f2 / 8), _ = h.getContext(`2d`), v = g.getContext(`2d`);
  _.imageSmoothingQuality = `high`, v.imageSmoothingQuality = `high`, _.drawImage(e2.canvas, p2, m2, d2, f2, 0, 0, h.width, h.height), v.drawImage(h, 0, 0, g.width, g.height), _.clearRect(0, 0, h.width, h.height), _.drawImage(g, 0, 0, h.width, h.height);
  let y = n(d2, f2), b = y.getContext(`2d`);
  b.imageSmoothingQuality = `high`, b.drawImage(h, 0, 0, d2, f2), b.fillStyle = `rgba(255,255,255,${a})`, b.fillRect(0, 0, d2, f2);
  let x = n(d2, f2), S = x.getContext(`2d`);
  S.scale(d2 / r2, f2 / i2), t(S, `#000`, d2 / r2 * s2, (e3) => {
    for (let [t2, n2, r3, i3] of o2) e3.roundRect(t2, n2, r3 - t2, i3 - n2, s2);
  }), b.globalCompositeOperation = `destination-in`, b.drawImage(x, 0, 0), e2.save(), e2.setTransform(1, 0, 0, 1, 0, 0), e2.drawImage(y, p2, m2), e2.restore();
}
var a = 0.62;
function o(e2, t2, n2, r2, i2 = 0.26) {
}
function s(e2, t2) {
  return (n2, r2, i2) => {
    let a2 = (e2 === `l` || e2 === `r` ? r2 : i2) * Math.min(1, t2), o2 = e2 === `l` ? n2.createLinearGradient(0, 0, a2, 0) : e2 === `r` ? n2.createLinearGradient(r2, 0, r2 - a2, 0) : e2 === `t` ? n2.createLinearGradient(0, 0, 0, a2) : n2.createLinearGradient(0, i2, 0, i2 - a2);
    for (let e3 = 0; e3 <= 8; e3++) {
      let t3 = e3 / 8, n3 = t3 < 0.35 ? 1 : (1 - (t3 - 0.35) / 0.65) ** 2;
      o2.addColorStop(t3, `rgba(0,0,0,${n3.toFixed(3)})`);
    }
    n2.fillStyle = o2, n2.fillRect(0, 0, r2, i2);
  };
}
function c(e2, t2, n2, r2) {
  let i2 = Math.max(1, Math.ceil(r2 * 3)), a2 = new Float32Array(i2 * 2 + 1), o2 = 0;
  for (let e3 = -i2; e3 <= i2; e3++) o2 += a2[e3 + i2] = Math.exp(-(e3 * e3) / (2 * r2 * r2));
  for (let e3 = 0; e3 < a2.length; e3++) a2[e3] /= o2;
  let s2 = new Float32Array(t2 * n2), c2 = new Float32Array(t2 * n2);
  for (let r3 = 0; r3 < t2 * n2; r3++) s2[r3] = e2[r3 * 4 + 3];
  for (let e3 = 0; e3 < n2; e3++) for (let n3 = 0; n3 < t2; n3++) {
    let r3 = 0;
    for (let o3 = -i2; o3 <= i2; o3++) r3 += a2[o3 + i2] * s2[e3 * t2 + Math.min(t2 - 1, Math.max(0, n3 + o3))];
    c2[e3 * t2 + n3] = r3;
  }
  for (let r3 = 0; r3 < n2; r3++) for (let o3 = 0; o3 < t2; o3++) {
    let s3 = 0;
    for (let e3 = -i2; e3 <= i2; e3++) s3 += a2[e3 + i2] * c2[Math.min(n2 - 1, Math.max(0, r3 + e3)) * t2 + o3];
    e2[(r3 * t2 + o3) * 4 + 3] = s3;
  }
}
function l(e2, t2) {
  switch (e2) {
    case `brightness`:
      return [t2, 0, 0, 0, t2, 0, 0, 0, t2];
    case `saturate`:
      return [0.213 + 0.787 * t2, 0.715 - 0.715 * t2, 0.072 - 0.072 * t2, 0.213 - 0.213 * t2, 0.715 + 0.285 * t2, 0.072 - 0.072 * t2, 0.213 - 0.213 * t2, 0.715 - 0.715 * t2, 0.072 + 0.928 * t2];
    case `hue-rotate`: {
      let e3 = Math.cos(t2 * Math.PI / 180), n2 = Math.sin(t2 * Math.PI / 180);
      return [0.213 + e3 * 0.787 - n2 * 0.213, 0.715 - e3 * 0.715 - n2 * 0.715, 0.072 - e3 * 0.072 + n2 * 0.928, 0.213 - e3 * 0.213 + n2 * 0.143, 0.715 + e3 * 0.285 + n2 * 0.14, 0.072 - e3 * 0.072 - n2 * 0.283, 0.213 - e3 * 0.213 - n2 * 0.787, 0.715 - e3 * 0.715 + n2 * 0.715, 0.072 + e3 * 0.928 + n2 * 0.072];
    }
    case `sepia`: {
      let e3 = 1 - Math.min(1, t2);
      return [0.393 + 0.607 * e3, 0.769 - 0.769 * e3, 0.189 - 0.189 * e3, 0.349 - 0.349 * e3, 0.686 + 0.314 * e3, 0.168 - 0.168 * e3, 0.272 - 0.272 * e3, 0.534 - 0.534 * e3, 0.131 + 0.869 * e3];
    }
    default:
      return null;
  }
}
function u(e2, t2) {
  let n2 = [...t2.matchAll(/([a-z-]+)\(\s*(-?[\d.]+)(deg|%)?\s*\)/g)].map(([, e3, t3, n3]) => l(e3, n3 === `%` ? Number(t3) / 100 : Number(t3))).filter((e3) => !!e3);
  for (let t3 = 0; t3 < e2.length; t3 += 4) {
    let r2 = e2[t3] / 255, i2 = e2[t3 + 1] / 255, a2 = e2[t3 + 2] / 255;
    for (let e3 of n2) {
      let t4 = e3[0] * r2 + e3[1] * i2 + e3[2] * a2, n3 = e3[3] * r2 + e3[4] * i2 + e3[5] * a2, o2 = e3[6] * r2 + e3[7] * i2 + e3[8] * a2;
      r2 = Math.min(1, Math.max(0, t4)), i2 = Math.min(1, Math.max(0, n3)), a2 = Math.min(1, Math.max(0, o2));
    }
    e2[t3] = r2 * 255, e2[t3 + 1] = i2 * 255, e2[t3 + 2] = a2 * 255;
  }
}
var d = /* @__PURE__ */ new WeakMap();
function f(e2, t2) {
  if (!t2 || !e2.width || !e2.height) return e2;
  let n2 = d.get(e2);
  n2 || d.set(e2, n2 = /* @__PURE__ */ new Map());
  let r2 = n2.get(t2);
  if (r2) return r2;
  let i2 = document.createElement(`canvas`);
  i2.width = e2.width, i2.height = e2.height;
  let a2 = i2.getContext(`2d`, { willReadFrequently: true });
  a2.drawImage(e2, 0, 0);
  let o2 = i2;
  try {
    let e3 = a2.getImageData(0, 0, i2.width, i2.height);
    u(e3.data, t2), a2.putImageData(e3, 0, 0);
  } catch {
    o2 = e2;
  }
  return n2.set(t2, o2), o2;
}
var p = /* @__PURE__ */ new Map();
function m(e2, t2) {
  let n2 = `${e2}|${t2}`, r2 = p.get(n2);
  if (r2) return r2;
  let i2 = document.createElement(`canvas`).getContext(`2d`, { willReadFrequently: true });
  i2.canvas.width = i2.canvas.height = 1, i2.fillStyle = e2, i2.fillRect(0, 0, 1, 1);
  let a2 = i2.getImageData(0, 0, 1, 1).data;
  u(a2, t2);
  let o2 = `rgba(${a2[0]}, ${a2[1]}, ${a2[2]}, ${(a2[3] / 255).toFixed(3)})`;
  return p.set(n2, o2), o2;
}
export { m as a, o as c, s as i, i as l, c as n, f as o, u as r, r as s, e as t };
