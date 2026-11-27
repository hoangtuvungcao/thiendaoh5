// Thiên Kiếp Lục — src/game/core/art.v3.js
import "./rolldownRuntime.js";
import { d as e, s as t } from "../engine/tex.v2.js";
import { n } from "../engine/motion.js";
import { t as r } from "../engine/phaser.js";
import { r as i } from "../ui/node.js";
import { T as a, x as o } from "../ui/pop.v2.js";
import { t as s } from "../engine/motion.v2.js";
r();
var c = typeof CanvasRenderingContext2D < `u` && `filter` in CanvasRenderingContext2D.prototype;
function l(e2, t2, n2, r2) {
  let i2 = e2.getTransform(), a2 = Math.hypot(i2.a, i2.b) || 1, o2 = e2.canvas.width + n2 * 8 + 64;
  e2.save(), e2.shadowColor = t2, e2.shadowBlur = n2 * 2, e2.shadowOffsetX = o2, e2.shadowOffsetY = 0, e2.translate(-o2 / a2, 0), e2.fillStyle = `#000`, e2.beginPath(), r2(e2), e2.fill(), e2.restore();
}
var u = (e2, t2) => Object.assign(document.createElement(`canvas`), { width: Math.max(1, Math.round(e2)), height: Math.max(1, Math.round(t2)) });
function d(e2, t2, n2, r2, i2 = {}) {
}
function f(e2, t2, n2, r2, i2) {
  if (!r2.length) return;
  let a2 = e2.getTransform(), o2 = Math.hypot(a2.a, a2.b) || 1, s2 = Math.hypot(a2.c, a2.d) || 1, c2 = Math.max(1, Math.round(t2 * o2)), d2 = Math.max(1, Math.round(n2 * s2)), f2 = a2.e, m2 = a2.f, h2 = u(c2 / 4, d2 / 4), g2 = u(c2 / 8, d2 / 8), _2 = h2.getContext(`2d`), v2 = g2.getContext(`2d`);
  _2.imageSmoothingQuality = `high`, v2.imageSmoothingQuality = `high`, _2.drawImage(e2.canvas, f2, m2, c2, d2, 0, 0, h2.width, h2.height), v2.drawImage(h2, 0, 0, g2.width, g2.height), _2.clearRect(0, 0, h2.width, h2.height), _2.drawImage(g2, 0, 0, h2.width, h2.height);
  let y2 = u(c2, d2), b2 = y2.getContext(`2d`);
  b2.imageSmoothingQuality = `high`, b2.drawImage(h2, 0, 0, c2, d2), b2.fillStyle = `rgba(255,255,255,${p})`, b2.fillRect(0, 0, c2, d2);
  let x2 = u(c2, d2), S2 = x2.getContext(`2d`);
  S2.scale(c2 / t2, d2 / n2), l(S2, `#000`, c2 / t2 * i2, (e3) => {
    for (let [t3, n3, a3, o3] of r2) e3.roundRect(t3, n3, a3 - t3, o3 - n3, i2);
  }), b2.globalCompositeOperation = `destination-in`, b2.drawImage(x2, 0, 0), e2.save(), e2.setTransform(1, 0, 0, 1, 0, 0), e2.drawImage(y2, f2, m2), e2.restore();
}
var p = 0.62;
function m(e2, t2, n2, r2, i2 = 0.26) {
}
function h(e2, t2) {
  return (n2, r2, i2) => {
    let a2 = (e2 === `l` || e2 === `r` ? r2 : i2) * Math.min(1, t2), o2 = e2 === `l` ? n2.createLinearGradient(0, 0, a2, 0) : e2 === `r` ? n2.createLinearGradient(r2, 0, r2 - a2, 0) : e2 === `t` ? n2.createLinearGradient(0, 0, 0, a2) : n2.createLinearGradient(0, i2, 0, i2 - a2);
    for (let e3 = 0; e3 <= 8; e3++) {
      let t3 = e3 / 8, n3 = t3 < 0.35 ? 1 : (1 - (t3 - 0.35) / 0.65) ** 2;
      o2.addColorStop(t3, `rgba(0,0,0,${n3.toFixed(3)})`);
    }
    n2.fillStyle = o2, n2.fillRect(0, 0, r2, i2);
  };
}
function g(e2, t2, n2, r2) {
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
function _(e2, t2) {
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
function v(e2, t2) {
  let n2 = [...t2.matchAll(/([a-z-]+)\(\s*(-?[\d.]+)(deg|%)?\s*\)/g)].map(([, e3, t3, n3]) => _(e3, n3 === `%` ? Number(t3) / 100 : Number(t3))).filter((e3) => !!e3);
  for (let t3 = 0; t3 < e2.length; t3 += 4) {
    let r2 = e2[t3] / 255, i2 = e2[t3 + 1] / 255, a2 = e2[t3 + 2] / 255;
    for (let e3 of n2) {
      let t4 = e3[0] * r2 + e3[1] * i2 + e3[2] * a2, n3 = e3[3] * r2 + e3[4] * i2 + e3[5] * a2, o2 = e3[6] * r2 + e3[7] * i2 + e3[8] * a2;
      r2 = Math.min(1, Math.max(0, t4)), i2 = Math.min(1, Math.max(0, n3)), a2 = Math.min(1, Math.max(0, o2));
    }
    e2[t3] = r2 * 255, e2[t3 + 1] = i2 * 255, e2[t3 + 2] = a2 * 255;
  }
}
var y = /* @__PURE__ */ new WeakMap();
function b(e2, t2) {
  if (!t2 || !e2.width || !e2.height) return e2;
  let n2 = y.get(e2);
  n2 || y.set(e2, n2 = /* @__PURE__ */ new Map());
  let r2 = n2.get(t2);
  if (r2) return r2;
  let i2 = document.createElement(`canvas`);
  i2.width = e2.width, i2.height = e2.height;
  let a2 = i2.getContext(`2d`, { willReadFrequently: true });
  a2.drawImage(e2, 0, 0);
  let o2 = i2;
  try {
    let e3 = a2.getImageData(0, 0, i2.width, i2.height);
    v(e3.data, t2), a2.putImageData(e3, 0, 0);
  } catch {
    o2 = e2;
  }
  return n2.set(t2, o2), o2;
}
var x = /* @__PURE__ */ new Map();
function S(e2, t2) {
  let n2 = `${e2}|${t2}`, r2 = x.get(n2);
  if (r2) return r2;
  let i2 = document.createElement(`canvas`).getContext(`2d`, { willReadFrequently: true });
  i2.canvas.width = i2.canvas.height = 1, i2.fillStyle = e2, i2.fillRect(0, 0, 1, 1);
  let a2 = i2.getImageData(0, 0, 1, 1).data;
  v(a2, t2);
  let o2 = `rgba(${a2[0]}, ${a2[1]}, ${a2[2]}, ${(a2[3] / 255).toFixed(3)})`;
  return x.set(n2, o2), o2;
}
function C(e2, t2) {
  if (!t2) return;
  let n2 = e2.getContext(`2d`), r2 = n2.getImageData(0, 0, e2.width, e2.height);
  v(r2.data, t2), n2.putImageData(r2, 0, 0);
}
var w = (e2, t2) => Object.assign(document.createElement(`canvas`), { width: Math.max(1, Math.ceil(e2)), height: Math.max(1, Math.ceil(t2)) }), T = class extends o {
  loaded = Promise.resolve();
  pic = null;
  url = ``;
  o;
  constructor(e2, t2, n2 = ``, r2 = {}) {
    let i2 = Math.max(0, ...(r2.shadows ?? []).map(([e3, t3]) => Math.abs(e3) + t3 * 1.5));
    super(e2, t2, (e3, t3, n3, r3) => {
      let a2 = this.pic;
      if (!a2) return;
      let o2 = a2.height * (this.o.top ?? 1), s2 = this.o.fit === `width` ? n3 / a2.width : Math.min(n3 / a2.width, r3 / o2), c2 = a2.width * s2, l2 = o2 * s2, [u2, d2] = this.o.pos ?? [0.5, 0.5], f2 = (n3 - c2) * u2, p2 = (r3 - l2) * d2, m2 = this.o.shadows ?? [], h2 = Math.ceil(i2 * t3);
      if (this.o.flip && (e3.translate(n3, 0), e3.scale(-1, 1)), !m2.length && !this.o.filter) {
        e3.drawImage(a2, 0, 0, a2.width, o2, f2, p2, c2, l2);
        return;
      }
      let g2 = w(n3 + h2 * 2, r3 + h2 * 2);
      g2.getContext(`2d`).drawImage(a2, 0, 0, a2.width, o2, h2 + f2, h2 + p2, c2, l2), C(g2, this.o.filter ?? ``);
      for (let [e4, n4, r4] of m2) {
        let i3 = w(g2.width, g2.height), a3 = i3.getContext(`2d`);
        a3.shadowColor = r4, a3.shadowBlur = n4 * t3, a3.shadowOffsetY = e4 * t3, a3.drawImage(g2, 0, 0), g2 = i3;
      }
      e3.drawImage(g2, -h2, -h2);
    }, i2, () => this.pic ? `art|${this.url}|${JSON.stringify(this.o)}` : ``), this.o = r2, this.src(n2);
  }
  src(e2) {
    return e2 === this.url ? this : (this.url = e2, this.pic = e2 ? a(e2) : null, this.blank = !!e2 && !this.pic, this.pic ? (this.update(`${e2}|1`), this.loaded = Promise.resolve(), this) : (this.update(`${e2}|0`), this.loaded = e2 ? t(e2).then((t2) => {
      this.url === e2 && this.c.active && (this.pic = t2, this.blank = false, this.update(`${e2}|1`));
    }) : Promise.resolve(), this));
  }
}, E = class extends i {
  img;
  url = ``;
  key = ``;
  i = 0;
  ev = null;
  o;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  src(t2) {
    return t2 === this.url ? this : (this.url = t2, this.ev?.remove(), this.ev = null, this.img.setVisible(false), e(t2, (e2) => {
      if (this.url !== t2 || !this.c.active) return;
      let { cols: r2, rows: i2, fps: a2 } = this.o, o2 = r2 * i2, s2 = Math.floor(e2.width / r2), c2 = Math.floor(e2.height / i2), l2 = this.scene.textures;
      if (this.drop(), this.key = `ui:clip|${t2}`, !l2.exists(this.key)) {
        let t3 = l2.addImage(this.key, e2);
        for (let e3 = 0; e3 < o2; e3++) t3.add(e3, 0, e3 % r2 * s2, Math.floor(e3 / r2) * c2, s2, c2);
      }
      this.i = n() ? this.o.still ?? 0 : 0, this.img.setTexture(this.key, this.i).setVisible(true), this.fit(), n() || (this.ev = this.scene.time.addEvent({ delay: 1e3 / a2, loop: true, callback: () => {
        this.i = (this.i + 1) % o2, this.img.setFrame(this.i);
      } }));
    }), this);
  }
  fit() {
    this.key && this.img.setDisplaySize(this.w * this.k, this.h * this.k);
  }
  drop() {
    this.key && this.scene.textures.exists(this.key) && this.scene.textures.remove(this.key), this.key = ``;
  }
  paint() {
    super.paint(), this.fit();
  }
  destroy() {
    this.ev?.remove(), this.img.setVisible(false), this.drop(), super.destroy();
  }
}, D = 0, O = class extends i {
  img;
  key = `ui:scene${++D}`;
  pic = null;
  src0 = null;
  url = ``;
  o;
  waveS = null;
  t0 = 0;
  lastDraw = -1e9;
  drawnSig = ``;
  constructor(t2, n2, r2, i2 = {}) {
    super(t2, n2), this.o = i2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img), this.url = r2, this.t0 = performance.now(), r2 && e(r2, (e2) => {
      this.url === r2 && this.c.active && (this.pic = e2, this.src0 = null, this.drawnSig = ``, this.redraw(true));
    });
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  restart(e2 = 0) {
    this.t0 = performance.now() - e2, this.drawnSig = ``;
  }
  wave(e2) {
    this.waveS = e2, this.drawnSig = ``;
  }
  lastSize = ``;
  paint() {
    super.paint();
    let e2 = `${this.w}x${this.h}`;
    this.redraw(e2 !== this.lastSize), this.lastSize = e2;
  }
  tick() {
    this.redraw(false);
  }
  state(e2) {
    let t2 = n() ? 1e9 : e2 - this.t0, r2 = this.o.pan, i2 = r2 ? Math.min(1, t2 / r2.ms) : 1, a2 = r2 ? r2.from + (1 - r2.from) * s.out(i2) : 1, o2 = null, c2 = false, l2 = this.waveS;
    if (l2) {
      let e3 = (t2 - l2.delay) / l2.ms;
      if (e3 >= 0 && e3 < 1) {
        let t3 = s.wave(e3), n2 = 0.4 + 2.2 * t3, r3 = l2.border - (l2.border - 1) * t3;
        o2 = { r: (l2.size / 2 - r3 / 2) * n2, bw: r3 * n2, a: 0.9 * (1 - t3) };
      }
      c2 = e3 < 1;
    }
    return { s: a2, wave: o2, moving: i2 < 1 || c2 };
  }
  redraw(e2) {
    if (this.w <= 0 || this.h <= 0) return;
    let t2 = performance.now(), n2 = this.state(t2);
    if (n2.moving && !e2 && t2 - this.lastDraw < 32) return;
    let r2 = n2.moving ? 0.5 : 1, i2 = this.k * r2, a2 = Math.max(1, Math.round(this.w * i2)), o2 = Math.max(1, Math.round(this.h * i2)), s2 = n2.moving ? `${t2}` : `${a2}x${o2}|${!!this.pic}`;
    if (s2 === this.drawnSig) return;
    this.drawnSig = s2, this.lastDraw = t2;
    let c2 = n2.moving ? `${this.key}l` : this.key, l2 = this.scene.textures, u2 = l2.exists(c2) ? l2.get(c2) : null;
    u2 && (u2.width !== a2 || u2.height !== o2) && u2.setSize(a2, o2), u2 ??= l2.createCanvas(c2, a2, o2);
    let d2 = u2.context;
    d2.clearRect(0, 0, a2, o2), this.draw(d2, a2, o2, i2, n2.s, n2.wave), u2.refresh(), this.img.setTexture(c2).setScale(1 / r2).setVisible(true);
  }
  draw(e2, t2, n2, r2, i2, a2) {
    let [o2, s2, c2, l2] = (this.o.corners ?? [0, 0, 0, 0]).map((e3) => Math.min(e3 * r2, t2 / 2, n2 / 2));
    e2.save(), e2.beginPath(), e2.moveTo(o2, 0), e2.arcTo(t2, 0, t2, n2, s2), e2.arcTo(t2, n2, 0, n2, c2), e2.arcTo(0, n2, 0, 0, l2), e2.arcTo(0, 0, t2, 0, o2), e2.closePath(), e2.clip();
    let u2 = this.pic;
    if (u2) {
      let r3 = this.o.pan?.from ?? 1, [a3, o3] = this.o.focus ?? [0.5, 0.5], s3 = Math.round(this.w * this.k), c3 = Math.round(this.h * this.k);
      if (!this.src0 || this.src0.W !== s3 || this.src0.H !== c3) {
        let e3 = Math.max(s3 / u2.width, c3 / u2.height) * r3, t3 = w(u2.width * e3, u2.height * e3);
        t3.getContext(`2d`).drawImage(u2, 0, 0, t3.width, t3.height), C(t3, this.o.filter ?? ``), this.src0 = { cv: t3, W: s3, H: c3 };
      }
      let l3 = this.src0.cv, d3 = Math.max(t2 / l3.width, n2 / l3.height) * r3, f2 = l3.width * d3, p2 = l3.height * d3, m2 = (t2 - f2) * a3, h2 = (n2 - p2) * o3;
      e2.drawImage(l3, t2 / 2 + (m2 - t2 / 2) * i2, n2 / 2 + (h2 - n2 / 2) * i2, f2 * i2, p2 * i2);
    }
    if (this.o.shade?.length && this.o.shade, this.o.pool) {
      let [r3, i3, a3] = this.o.pool, o3 = t2 * 0.4;
      e2.save(), e2.translate(t2 * r3, n2 * i3), e2.scale(1, 0.42);
      let s3 = e2.createRadialGradient(0, 0, 0, 0, 0, o3);
      s3.addColorStop(0, `rgba(0,0,0,${a3 * 0.6})`), s3.addColorStop(0.55, `rgba(0,0,0,${a3 * 0.6 * 0.6})`), s3.addColorStop(1, `rgba(0,0,0,0)`), e2.fillStyle = s3, e2.fillRect(-o3, -o3, o3 * 2, o3 * 2), e2.restore();
    }
    let d2 = this.waveS;
    a2 && d2 && (e2.globalAlpha = a2.a, e2.strokeStyle = d2.color, e2.lineWidth = a2.bw * r2, e2.beginPath(), e2.arc(t2 * d2.x, n2 * d2.y, a2.r * r2, 0, Math.PI * 2), e2.stroke(), e2.globalAlpha = 1), e2.restore();
  }
  destroy() {
    let e2 = this.scene?.textures;
    super.destroy();
    for (let t2 of [this.key, `${this.key}l`]) e2?.exists(t2) && e2.remove(t2);
  }
};
export { g as a, S as c, m as d, f, c as i, b as l, E as n, v as o, O as r, h as s, T as t, d as u };
