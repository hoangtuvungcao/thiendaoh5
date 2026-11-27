// Thiên Kiếp Lục — src/game/ui/portrait.kd.js
import { r as e } from "../core/rolldownRuntime.kd.js";
import { Wt as t, wt as n } from "../data/nguyenThan.kd.js";
import { c as r, l as i, n as a, o, x as s, y as c } from "../data/artIndex.kd.js";
import { o as l } from "../core/memory.js";
import { t as u } from "../network/errReport.kd.js";
import { a as d, l as f, v as p, y as m } from "../engine/tex.kd.js";
import { c as h } from "../data/shared.kd.js";
import { i as g } from "../engine/dpr.js";
import { i as _, o as v, r as y } from "../hud/faces.kd.js";
import { M as ee, d as b, i as x, n as S, s as C, x as te } from "../core/assets.kd.js";
import { t as w } from "../engine/phaser.kd.js";
import { a as T, i as E, o as D, r as O, s as k, t as A } from "../data/cosmeticQuality.kd.js";
import { Z as j, a as ne, n as re, r as M, ut as N } from "./node.kd.js";
import { o as ie } from "./parts.kd.js";
import { E as P, S as F } from "./pop.kd.js";
var I = { cultivationNav: { key: `ui/cultivation-nav-paper`, w: 1200, h: 200, body: [5, 43, 1195, 157], cut: [90, 600, 600, 1110], ref: 0.4 }, rankHead: { key: `ui/hud-rank-head`, w: 840, h: 120, body: [5, 9, 835, 113], cut: [65, 260, 260, 750] }, rankPaper: { key: `ui/hud-rank-paper`, w: 668, h: 300, body: [4, 4, 664, 296], cut: [48, 160, 160, 616], ref: 0.4, vcut: [130, 170] }, pf: { key: `ui/hud-a-pf-clean`, w: 1180, h: 300, body: [15, 40, 1169, 278], cut: [255, 430, 640, 775] }, pfWin: { key: `ui/hud-a-pf-win`, w: 1164, h: 340, body: [20, 48, 1116, 312], cut: [620, 725, 850, 1060] }, pfSlim: { key: `ui/hud-a-pf-slim`, w: 1164, h: 340, body: [20, 48, 1116, 250], cut: [620, 725, 850, 1060], gold: 80 }, pfSlimF: { key: `ui/hud-a-pf-slim`, w: 1164, h: 340, body: [20, 48, 1116, 250], cut: [620, 725, 850, 1060], skipL: 150, gold: 80 }, tgWin: { key: `ui/hud-a-tg-win`, w: 816, h: 212, body: [10, 36, 768, 188], cut: [236, 366, 366, 496] }, rowWin: { key: `ui/hud-a-row-win`, w: 672, h: 154, body: [10, 27, 624, 135], cut: [160, 360, 360, 580] }, tg: { key: `ui/hud-a-tg-clean`, w: 740, h: 184, body: [9, 12, 716, 171], cut: [110, 455, 455, 470] }, row: { key: `ui/hud-a-row`, w: 660, h: 124, body: [1, 10, 657, 113], cut: [60, 560, 560, 565] }, tabOff: { key: `ui/hud-a-tab-off`, w: 239, h: 84, body: [2, 7, 235, 79], cut: [62, 200, 200, 205] }, tabOn: { key: `ui/hud-a-tab-on`, w: 184, h: 84, body: [4, 14, 181, 82], cut: [30, 66, 112, 150] }, qcard: { key: `ui/hud-a-qcard-win`, w: 540, h: 124, body: [28, 10, 522, 113], cut: [110, 250, 250, 440], ref: 0.672, vcut: [69, 77] } }, L = /* @__PURE__ */ new Map();
function R(e3, t2) {
  let n2 = L.get(e3);
  if (n2) return n2;
  if (!o(e3)) return null;
  let r2 = a(e3), i2 = P(r2);
  return i2 ? (L.set(e3, i2), i2) : (f(r2).then((n3) => {
    n3 && (L.set(e3, n3), t2());
  }), null);
}
var ae = /* @__PURE__ */ new Map();
function oe({ key: e3, gold: t2 = 60 }, n2) {
  let r2 = ae.get(e3);
  if (r2) return r2;
  let i2 = n2.naturalWidth, a2 = n2.naturalHeight, o2 = Object.assign(document.createElement(`canvas`), { width: i2, height: a2 }), s2 = o2.getContext(`2d`, { willReadFrequently: true });
  s2.drawImage(n2, 0, 0);
  try {
    let e4 = s2.getImageData(0, 0, i2, a2), n3 = e4.data;
    for (let e5 = 0; e5 < n3.length; e5 += 4) {
      let r3 = n3[e5], i3 = n3[e5 + 1], a3 = n3[e5 + 2];
      r3 > 90 && r3 >= i3 && r3 - a3 > t2 || (n3[e5] = 23, n3[e5 + 1] = 40, n3[e5 + 2] = 63, n3[e5 + 3] = Math.round(n3[e5 + 3] * 0.62));
    }
    s2.putImageData(e4, 0, 0);
  } catch {
    s2.globalCompositeOperation = `source-in`, s2.fillStyle = `rgba(0,0,0,0.496)`, s2.fillRect(0, 0, i2, a2);
  }
  return ae.set(e3, o2), o2;
}
function z(e3, t2, n2, r2, i2, a2) {
  let o2 = (t2.naturalWidth || t2.width) / n2.w, s2 = (t2.naturalHeight || t2.height) / n2.h, [c2, l2, u2, d2] = n2.body, [f2, p2, m2, h2] = n2.cut, g2 = f2 - c2 + m2 - p2 + u2 - h2, _2 = n2.vcut, v2 = Math.min(i2 / (d2 - l2 - (_2 ? _2[1] - _2[0] : 0)), r2 / g2, n2.ref ? n2.ref * a2 : 1 / 0), y2 = (f2 + (m2 - p2) + (n2.w - h2)) * v2, ee2 = r2 + (c2 + (n2.w - u2)) * v2 - y2, b2 = p2 - f2, x2 = h2 - m2, S2 = b2 + x2 || 1, C2 = Math.max(0, ee2 * b2 / S2), te2 = Math.max(0, ee2 * x2 / S2), w2 = (d2 - l2) * 0.28, T2 = _2 ? [0, _2[0], _2[1], n2.h] : [0, l2 + w2, d2 - w2, n2.h], E2 = _2 ? [-l2 * v2, (_2[0] - l2) * v2, i2 - (d2 - _2[1]) * v2, i2 + (n2.h - d2) * v2] : [-l2 * v2, w2 * v2, i2 - w2 * v2, i2 + (n2.h - d2) * v2], D2 = n2.skipL ?? 0, O2 = (D2 - c2) * v2, k2 = (n3, r3, i3) => {
    let a3 = Math.round(O2), c3 = Math.round(O2 + i3);
    if (r3 > n3 && i3 > 0) for (let i4 = 0; i4 < 3; i4++) {
      let l3 = Math.round(E2[i4]), u3 = Math.round(E2[i4 + 1]);
      e3.drawImage(t2, n3 * o2, T2[i4] * s2, (r3 - n3) * o2, (T2[i4 + 1] - T2[i4]) * s2, a3, l3, c3 - a3, u3 - l3);
    }
    O2 += i3;
  };
  k2(D2, f2, (f2 - D2) * v2), k2(f2, p2, C2), k2(p2, m2, (m2 - p2) * v2), k2(m2, h2, te2), k2(h2, n2.w, (n2.w - h2) * v2);
}
var B = class e2 extends F {
  static OUT = 32;
  plate;
  mist;
  im = null;
  constructor(t2, n2, r2) {
    super(t2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => this.paintPlate(e3, t3, n3, r3), e2.OUT), this.plate = n2, this.mist = r2, this.set(n2);
  }
  set(e3, t2 = this.mist) {
    this.plate = e3, this.mist = t2, this.im = R(I[e3].key, () => {
      this.c.active && (this.im = L.get(I[this.plate].key) ?? null, this.update(`${this.plate}|${!!this.im}`));
    }), this.update(`${this.plate}|${!!this.im}|${this.mist}`);
  }
  fit(e3, t2) {
    (this.lay.w !== e3 || this.lay.h !== t2) && (this.lay.w = e3, this.lay.h = t2), this.measure();
  }
  paintPlate(t2, n2, r2, i2) {
    let a2 = Math.ceil(e2.OUT * n2), o2 = document.createElement(`canvas`);
    o2.width = Math.round(r2) + a2 * 2, o2.height = Math.round(i2) + a2 * 2;
    let s2 = o2.getContext(`2d`);
    s2.translate(a2, a2), this.im ? z(s2, this.mist ? oe(I[this.plate], this.im) : this.im, I[this.plate], r2, i2, n2) : (s2.fillStyle = this.mist ? `rgba(0,0,0,0.496)` : `#fbf7ee`, s2.beginPath(), s2.roundRect(0, 0, r2, i2, Math.min(14 * n2, i2 / 2)), s2.fill()), t2.save(), this.mist ? t2.globalAlpha = 0.45 : (t2.shadowColor = N(0.22), t2.shadowBlur = 7 * n2, t2.shadowOffsetY = 3 * n2), t2.drawImage(o2, -a2, -a2), t2.restore();
  }
}, se = class extends M {
  bg;
  plateLeft = 0;
  constructor(e3, t2, n2, r2) {
    super(e3, t2), this.bg = this.add(new B(e3, n2, r2));
  }
  arrange(e3, t2, n2, r2) {
    this.bg.lay.abs = { x: this.plateLeft, y: 0 }, this.bg.fit(n2 - this.plateLeft, r2), super.arrange(e3, t2, n2, r2);
  }
}, ce = class extends F {
  constructor(e3, t2) {
    super(e3, { w: t2 * 0.78, h: t2 }, (e4, t3, n2, r2) => {
      let i2 = n2 / 2, a2 = i2;
      e4.beginPath(), e4.moveTo(n2 / 2, r2), e4.bezierCurveTo(n2 * 0.1, r2 * 0.62, 0, a2 + i2 * 0.3, 0, a2), e4.arc(n2 / 2, a2, i2, Math.PI, 0), e4.bezierCurveTo(n2, a2 + i2 * 0.3, n2 * 0.9, r2 * 0.62, n2 / 2, r2), e4.closePath(), e4.fillStyle = `#e8414a`, e4.fill(), e4.lineWidth = 0.9 * t3, e4.strokeStyle = `#b3242e`, e4.stroke(), e4.beginPath(), e4.arc(n2 / 2, a2, i2 * 0.38, 0, Math.PI * 2), e4.fillStyle = `#ffffff`, e4.fill();
    }, 1), this.update(`pin`);
  }
}, V = class extends F {
  constructor(e3, t2, n2 = `#c8242c`) {
    super(e3, { w: t2, h: t2 }, (e4, t3, r2, i2) => {
      let a2 = r2 / 2, o2 = r2 * 0.36, s2 = i2 * 0.43;
      e4.fillStyle = `#ffffff`, e4.beginPath(), e4.arc(a2, s2, o2, Math.PI * 0.82, Math.PI * 2.18), e4.lineTo(a2 + o2 * 0.62, i2 * 0.86), e4.lineTo(a2 - o2 * 0.62, i2 * 0.86), e4.closePath(), e4.fill(), e4.fillStyle = n2;
      for (let t4 of [-1, 1]) e4.beginPath(), e4.ellipse(a2 + t4 * o2 * 0.42, s2 + o2 * 0.12, o2 * 0.27, o2 * 0.31, 0, 0, Math.PI * 2), e4.fill();
      e4.beginPath(), e4.moveTo(a2, s2 + o2 * 0.48), e4.lineTo(a2 - o2 * 0.13, s2 + o2 * 0.72), e4.lineTo(a2 + o2 * 0.13, s2 + o2 * 0.72), e4.closePath(), e4.fill(), e4.lineWidth = Math.max(1, 0.9 * t3), e4.strokeStyle = n2;
      for (let t4 of [-0.25, 0, 0.25]) e4.beginPath(), e4.moveTo(a2 + t4 * o2, i2 * 0.76), e4.lineTo(a2 + t4 * o2, i2 * 0.86), e4.stroke();
    }, 1), this.update(`skull${n2}`);
  }
};
function le(e3, t2, n2, r2, i2 = 4) {
  if (!e3.w || !t2.shown) return;
  let a2 = 2 + (e3.w - 4) * Math.max(0, Math.min(1, n2)), o2 = a2 + i2 - 1 + t2.mw > e3.w - 1, s2 = Math.round(e3.x + (o2 ? Math.max(4, a2 - t2.mw - 5) : Math.max(4, a2 + i2))), c2 = Math.round(e3.y + (e3.h - t2.mh) / 2);
  t2.style(o2 ? { color: `#ffffff`, halo: `#9e1b20`, stroke: 3, shadowY: 0 } : { color: r2, halo: void 0, stroke: void 0, shadowY: void 0 }), (t2.x !== s2 || t2.y !== c2) && (t2.lay.abs = { x: s2, y: c2 }, t2.arrange(s2, c2, t2.mw, t2.mh));
}
function H(e3, t2, n2) {
  let r2 = t2.add(new re(e3, { shrink: 0 }, n2, `100 %`));
  return r2.measure(), r2.lay.minW = r2.mw, r2.text = ``, r2;
}
var ue = class extends F {
  constructor(e3, t2, n2) {
    super(e3, { w: t2, h: t2 }, (e4, t3, r2, i2) => {
      let a2 = r2 * 0.27, o2 = r2 * 0.42, s2 = i2 * 0.42, c2 = Math.max(2, r2 * 0.13);
      e4.lineCap = `round`, e4.strokeStyle = n2, e4.lineWidth = c2 * 1.25, e4.beginPath(), e4.moveTo(o2 + a2 * 0.85, s2 + a2 * 0.85), e4.lineTo(r2 * 0.86, i2 * 0.86), e4.stroke(), e4.lineWidth = c2, e4.beginPath(), e4.arc(o2, s2, a2, 0, Math.PI * 2), e4.stroke(), e4.fillStyle = `rgba(120,180,240,0.35)`, e4.beginPath(), e4.arc(o2, s2, a2 - c2 / 2, 0, Math.PI * 2), e4.fill();
    }, 1), this.update(`lens${n2}`);
  }
}, de = class extends F {
  constructor(e3, t2, n2) {
    super(e3, { w: t2, h: t2 * 0.4 }, (e4, t3, r2, i2) => {
      let a2 = Math.min(i2 / 2, r2 * 0.11);
      e4.fillStyle = n2;
      for (let t4 of [0.18, 0.5, 0.82]) e4.beginPath(), e4.arc(r2 * t4, i2 / 2, a2, 0, Math.PI * 2), e4.fill();
    }, 1), this.update(`dots${n2}`);
  }
};
function U(e3, t2, n2, r2, i2) {
  return new ne(e3, { abs: i2, w: n2, h: r2 }, ``).src(o(t2) ? `kd-modern:ui:${t2}` : ``, o(t2) ? a(t2) : void 0);
}
var W = class extends F {
  im = null;
  constructor(e3, t2, n2, r2, i2, a2, o2) {
    super(e3, { abs: { x: 0, y: 0 }, w: n2[0], h: n2[1] }, (e4, t3, n3, a3) => {
      let s2 = this.im;
      if (!s2) return;
      let c2 = s2.naturalWidth, l2 = s2.naturalHeight, [u2, d2, f2, p2] = r2, m2 = o2 ?? n3 / (f2 - u2), h2 = [0, i2[0], i2[1], c2], g2 = [0, i2[2], i2[3], l2], _2 = [-u2 * m2, (i2[0] - u2) * m2, n3 + (i2[1] - f2) * m2, n3 + (c2 - f2) * m2], v2 = [-d2 * m2, (i2[2] - d2) * m2, a3 + (i2[3] - p2) * m2, a3 + (l2 - p2) * m2];
      for (let t4 = 0; t4 < 3; t4++) for (let n4 = 0; n4 < 3; n4++) {
        let r3 = h2[t4 + 1] - h2[t4], i3 = g2[n4 + 1] - g2[n4], a4 = _2[t4 + 1] - _2[t4], o3 = v2[n4 + 1] - v2[n4];
        r3 > 0 && i3 > 0 && a4 > 0 && o3 > 0 && e4.drawImage(s2, h2[t4], g2[n4], r3, i3, _2[t4], v2[n4], a4, o3);
      }
    }, a2), this.im = R(t2, () => {
      this.c.active && (this.im = L.get(t2) ?? null, this.update(`f|${!!this.im}`));
    }), this.update(`f|${!!this.im}`);
  }
}, G = { key: `ui/hud-a-medal`, w: 453, h: 480, cx: 224.1, cy: 231.2, hole: 360 }, fe = { key: `ui/hud-a-medal-row`, w: 455, h: 440, cx: 225, cy: 218.2 }, K = 1.25, q = (e3) => Math.round(e3 * G.hole / G.w + 4), J = G.h / G.w - 1, Y = `ui/hud-a-qseal`, pe = (e3, t2, n2, r2, i2 = true) => {
  let a2 = i2 ? G : fe;
  return U(e3, a2.key, t2, t2 * a2.h / a2.w, { x: n2 - t2 * a2.cx / a2.w, y: r2 - t2 * a2.cy / a2.w });
}, X = class extends F {
  constructor(e3, t2, n2) {
    let [r2, i2, a2] = n2 === `hp` ? [`#ff7a7a`, `#d8242f`, `#a3141d`] : [`#7fd0ff`, `#1f86e0`, `#155fa8`];
    super(e3, { w: t2 * 0.78, h: t2 }, (e4, t3, n3, o2) => {
      let s2 = n3 / 2 - t3, c2 = o2 - s2 - t3;
      e4.beginPath(), e4.moveTo(n3 / 2, t3), e4.bezierCurveTo(n3 * 0.62, o2 * 0.3, n3 - t3, c2 - s2 * 0.4, n3 - t3, c2), e4.arc(n3 / 2, c2, s2, 0, Math.PI), e4.bezierCurveTo(t3, c2 - s2 * 0.4, n3 * 0.38, o2 * 0.3, n3 / 2, t3), e4.closePath();
      let l2 = e4.createLinearGradient(0, 0, n3, o2);
      l2.addColorStop(0, r2), l2.addColorStop(1, i2), e4.fillStyle = l2, e4.fill(), e4.lineWidth = 0.9 * t3, e4.strokeStyle = a2, e4.stroke(), e4.beginPath(), e4.ellipse(n3 * 0.38, c2 - s2 * 0.15, s2 * 0.2, s2 * 0.36, -0.4, 0, Math.PI * 2), e4.fillStyle = `rgba(255,255,255,0.75)`, e4.fill();
    }, 1), this.update(n2);
  }
}, Z = e(w(), 1);
function Q(e3, t2, n2) {
  try {
    let r2 = n2?.w ?? (e3 instanceof ImageBitmap ? e3.width : e3.naturalWidth) / t2, i2 = n2?.h ?? (e3 instanceof ImageBitmap ? e3.height : e3.naturalHeight), a2 = Math.round(r2), o2 = Math.round((n2?.y ?? 0) + i2 * 0.12), s2 = Math.round(i2 * 0.26), c2 = me(a2, s2);
    c2.drawImage(e3, n2?.x ?? 0, o2, a2, s2, 0, 0, a2, s2);
    let l2 = c2.getImageData(0, 0, a2, s2).data, u2 = 0, d2 = 0;
    for (let e4 = 3; e4 < l2.length; e4 += 4) l2[e4] > 128 && (u2 += (e4 >> 2) % a2, d2++);
    return d2 ? 0.5 - u2 / d2 / a2 : 0;
  } catch {
    return 0;
  }
}
function me(e3, t2) {
  return (typeof OffscreenCanvas < `u` ? new OffscreenCanvas(e3, t2) : Object.assign(document.createElement(`canvas`), { width: e3, height: t2 })).getContext(`2d`, { willReadFrequently: true });
}
var he = 192;
function ge(e3) {
  let t2 = Math.ceil(e3 * Math.max(2, devicePixelRatio) / 32) * 32;
  return t2 <= he ? t2 : 0;
}
var _e = /* @__PURE__ */ new Map(), ve = /* @__PURE__ */ new Map(), ye = l ? 2 : 3, be = 0, xe = [];
async function Se(e3) {
  be >= ye ? await new Promise((e4) => xe.push(e4)) : be++;
  try {
    return await e3();
  } finally {
    let e4 = xe.shift();
    e4 ? e4() : be--;
  }
}
function Ce(e3, t2, n2) {
  let [r2, i2, a2, o2] = e3, s2 = t2.w / a2, c2 = t2.h * n2 / a2;
  return { x: r2 - s2 / 2, y: Math.max(0, Math.min(t2.h - c2, i2 - o2 / a2)), w: s2, h: c2, z: a2 };
}
function we(e3, t2, n2, r2, i2, a2) {
  let o2 = `${e3}|${t2.x},${t2.y}|${n2}|${+r2}|${i2}|${a2 ?? ``}`, s2 = _e.get(o2);
  if (s2 !== void 0) return s2;
  let c2 = ve.get(o2);
  return c2 || (c2 = Se(() => Oe(e3, t2, n2, r2, i2, a2)).then((e4) => (_e.set(o2, e4), ve.delete(o2), e4)), ve.set(o2, c2)), c2;
}
var $, Te = 0, Ee = /* @__PURE__ */ new Map();
function De() {
  if ($ !== void 0) return $;
  try {
    if (typeof OffscreenCanvas > `u`) return $ = null;
    $ = new Worker(new URL(`../shared/thumbWorker.js`, import.meta.url), { type: `module` }), $.onmessage = (e3) => {
      Ee.get(e3.data.id)?.(e3.data.blob), Ee.delete(e3.data.id);
    }, $.onerror = () => {
      $ = null;
      for (let e3 of Ee.values()) e3(null);
      Ee.clear();
    };
  } catch {
    $ = null;
  }
  return $;
}
async function Oe(e3, t2, n2, r2, i2, a2) {
  try {
    let o2 = De(), s2 = { src: new URL(e3, location.href).href, win: t2, crop: n2, center: r2, px: i2, fit: a2 }, c2 = o2 ? await new Promise((e4) => {
      let t3 = ++Te;
      Ee.set(t3, e4), o2.postMessage({ id: t3, ...s2 });
    }) : await ke(s2);
    return c2 ? URL.createObjectURL(c2) : null;
  } catch {
    return null;
  }
}
async function ke({ src: e3, win: t2, crop: n2, center: r2, px: i2, fit: a2 }) {
  let o2 = Math.max(0, t2.x - t2.w), s2 = await createImageBitmap(await (await fetch(e3)).blob(), o2, t2.y, t2.x + t2.w * 2 - o2, t2.h), c2 = { x: t2.x - o2, y: 0, w: t2.w, h: t2.h }, l2 = r2 && !a2 ? Q(s2, 1, c2) : 0, u2 = i2 / t2.h, d2 = me(Math.round(t2.w * u2), Math.round(t2.h * n2 * u2)), f2 = d2.canvas;
  if (d2.imageSmoothingQuality = `high`, a2) {
    let e4 = Ce(a2, t2, n2);
    d2.drawImage(s2, c2.x + e4.x, e4.y, e4.w, e4.h, 0, 0, f2.width, f2.height);
  } else d2.drawImage(s2, c2.x - l2 * t2.w, 0, t2.w, t2.h * n2, 0, 0, f2.width, f2.height);
  s2.close();
  let p2 = `convertToBlob` in f2 ? await f2.convertToBlob() : await new Promise((e4) => f2.toBlob(e4));
  return f2.width = f2.height = 0, p2;
}
var Ae = { "bangTam-nam": [98, 50, 1, 50], "bangTam-nam-r2": [94, 49, 1, 50], "bangTam-nam-r4": [96, 49, 1, 50], "bangTam-nam-r6": [96, 47, 1, 50], "bangTam-nam-r9": [97, 51, 1.01, 50], "bangTam-nu": [97, 52, 1, 52], "bangTam-nu-r2": [95, 52, 1, 52], "bangTam-nu-r4": [96, 59, 1.04, 52], "bangTam-nu-r6": [97, 53, 1.01, 52], "bangTam-nu-r9": [98, 57, 1.03, 52], "batCuc-nam": [100, 54, 1, 54], "batCuc-nam-r2": [97, 55, 1.01, 54], "batCuc-nam-r4": [100, 56, 1.01, 54], "batCuc-nam-r6": [98, 50, 1, 54], "batCuc-nam-r9": [100, 54, 1, 54], "batCuc-nu": [98, 53, 1, 53], "batCuc-nu-r2": [97, 48, 1, 53], "batCuc-nu-r4": [98, 53, 1, 53], "batCuc-nu-r6": [97, 54, 1.01, 53], "batCuc-nu-r9": [96, 55, 1.01, 53], "biNgan-nam": [98, 53, 1, 53], "biNgan-nam-r2": [101, 49, 1, 53], "biNgan-nam-r4": [98, 69, 1.11, 53], "biNgan-nam-r6": [99, 53, 1, 53], "biNgan-nam-r9": [97, 63, 1.07, 53], "biNgan-nu": [98, 50, 1, 50], "biNgan-nu-r2": [99, 51, 1.01, 50], "biNgan-nu-r4": [96, 61, 1.07, 50], "biNgan-nu-r6": [100, 51, 1.01, 50], "biNgan-nu-r9": [97, 55, 1.03, 50], "fit-dsBaVuong-hacGiao-nam": [88, 100, 1.41, 53], "fit-dsBaVuong-hacGiao-nu": [97, 94, 1.34, 53], "fit-dsBaVuong-minhDuc-nam": [95, 96, 1.36, 53], "fit-dsBaVuong-minhDuc-nu": [95, 90, 1.29, 53], "fit-dsBaVuong-nam": [88, 96, 1.36, 53], "fit-dsBaVuong-nu": [93, 90, 1.31, 51], "fit-dsBaVuong-thanhTruc-nam": [91, 97, 1.37, 53], "fit-dsBaVuong-thanhTruc-nu": [92, 85, 1.26, 51], "fit-dsBaVuong-tinhLien-nam": [96, 98, 1.38, 53], "fit-dsBaVuong-uMinh-nam": [93, 96, 1.36, 53], "fit-dsChuTuoc-hacGiao-nam": [95, 81, 1.21, 53], "fit-dsChuTuoc-hacGiao-nu": [97, 70, 1.13, 51], "fit-dsChuTuoc-minhDuc-nam": [89, 74, 1.15, 53], "fit-dsChuTuoc-minhDuc-nu": [95, 60, 1.06, 51], "fit-dsChuTuoc-nam": [84, 73, 1.14, 53], "fit-dsChuTuoc-nu": [89, 60, 1.06, 50], "fit-dsChuTuoc-thanhTruc-nam": [82, 75, 1.16, 53], "fit-dsChuTuoc-thanhTruc-nu": [91, 58, 1.04, 51], "fit-dsDaoHoaTram-hacGiao-nam": [98, 81, 1.21, 53], "fit-dsDaoHoaTram-hacGiao-nu": [111, 65, 1.1, 50], "fit-dsDaoHoaTram-minhDuc-nam": [96, 71, 1.12, 53], "fit-dsDaoHoaTram-minhDuc-nu": [110, 39, 1, 50], "fit-dsDaoHoaTram-nam": [93, 70, 1.12, 53], "fit-dsDaoHoaTram-nu": [106, 43, 1, 50], "fit-dsDaoHoaTram-thanhTruc-nam": [92, 69, 1.11, 53], "fit-dsDaoHoaTram-thanhTruc-nu": [106, 41, 1, 50], "fit-dsDiemThuy-hacGiao-nam": [92, 85, 1.24, 53], "fit-dsDiemThuy-hacGiao-nu": [102, 64, 1.09, 50], "fit-dsDiemThuy-minhDuc-nam": [85, 73, 1.14, 53], "fit-dsDiemThuy-minhDuc-nu": [97, 61, 1.07, 50], "fit-dsDiemThuy-nam": [80, 73, 1.14, 53], "fit-dsDiemThuy-nu": [97, 59, 1.06, 50], "fit-dsDiemThuy-thanhTruc-nam": [95, 70, 1.12, 53], "fit-dsDiemThuy-thanhTruc-nu": [99, 62, 1.08, 50], "fit-dsHoLy-biNgan-nam": [98, 51, 1.01, 50], "fit-dsHoLy-hacGiao-nam": [101, 56, 1.04, 50], "fit-dsHoLy-hacGiao-nu": [101, 74, 1.15, 52], "fit-dsHoLy-miAnh-nam": [98, 51, 1.01, 50], "fit-dsHoLy-minhDuc-nam": [99, 52, 1.01, 50], "fit-dsHoLy-minhDuc-nu": [98, 63, 1.07, 52], "fit-dsHoLy-nam": [97, 53, 1.02, 50], "fit-dsHoLy-nu": [97, 67, 1.1, 52], "fit-dsHoLy-thaiHu-nam": [100, 53, 1.02, 50], "fit-dsHoLy-thanhTruc-nam": [91, 53, 1.02, 50], "fit-dsHoLy-thanhTruc-nu": [97, 65, 1.09, 52], "fit-dsHoLy-thienCo-nam": [98, 49, 1, 50], "fit-dsHoLy-tinhLien-nam": [99, 55, 1.03, 50], "fit-dsHoLy-tuLa-nam": [99, 52, 1.01, 50], "fit-dsHoLy-uMinh-nam": [99, 51, 1.01, 50], "fit-dsHoLy-vanCo-nam": [96, 49, 1, 50], "fit-dsHoLy-viemHoang-nam": [97, 52, 1.01, 50], "fit-dsHoaLinh-hacGiao-nam": [85, 80, 1.2, 53], "fit-dsHoaLinh-hacGiao-nu": [93, 80, 1.22, 50], "fit-dsHoaLinh-minhDuc-nam": [92, 75, 1.16, 53], "fit-dsHoaLinh-minhDuc-nu": [91, 70, 1.14, 50], "fit-dsHoaLinh-nam": [82, 63, 1.08, 51], "fit-dsHoaLinh-nu": [85, 70, 1.14, 50], "fit-dsHoaLinh-thanhTruc-nam": [87, 72, 1.13, 53], "fit-dsHoaLinh-thanhTruc-nu": [93, 70, 1.12, 53], "fit-dsHoaLong-hacGiao-nam": [94, 85, 1.24, 53], "fit-dsHoaLong-hacGiao-nu": [93, 68, 1.11, 51], "fit-dsHoaLong-minhDuc-nam": [87, 75, 1.16, 53], "fit-dsHoaLong-minhDuc-nu": [96, 59, 1.06, 50], "fit-dsHoaLong-nam": [81, 76, 1.16, 53], "fit-dsHoaLong-nu": [87, 65, 1.1, 50], "fit-dsHoaLong-thanhTruc-nam": [82, 73, 1.14, 53], "fit-dsHoaLong-thanhTruc-nu": [88, 57, 1.04, 51], "fit-dsHongMai-hacGiao-nam": [100, 73, 1.14, 53], "fit-dsHongMai-hacGiao-nu": [108, 67, 1.11, 50], "fit-dsHongMai-minhDuc-nam": [97, 66, 1.09, 53], "fit-dsHongMai-minhDuc-nu": [105, 52, 1.01, 50], "fit-dsHongMai-nam": [98, 65, 1.08, 53], "fit-dsHongMai-nu": [106, 55, 1.03, 50], "fit-dsHongMai-thanhTruc-nam": [86, 65, 1.08, 53], "fit-dsHongMai-thanhTruc-nu": [104, 53, 1.02, 50], "fit-dsKimLong-hacGiao-nam": [95, 71, 1.14, 50], "fit-dsKimLong-hacGiao-nu": [99, 67, 1.11, 50], "fit-dsKimLong-minhDuc-nam": [91, 73, 1.14, 53], "fit-dsKimLong-minhDuc-nu": [90, 69, 1.12, 51], "fit-dsKimLong-nam": [91, 74, 1.15, 53], "fit-dsKimLong-nu": [90, 65, 1.09, 51], "fit-dsKimLong-thanhTruc-nam": [93, 72, 1.13, 53], "fit-dsKimLong-thanhTruc-nu": [94, 67, 1.11, 51], "fit-dsKimSa-biNgan-nu": [99, 49, 1, 50], "fit-dsKimSa-hacGiao-nam": [92, 75, 1.16, 53], "fit-dsKimSa-hacGiao-nu": [99, 54, 1.02, 50], "fit-dsKimSa-miAnh-nu": [93, 52, 1.01, 51], "fit-dsKimSa-minhDuc-nam": [91, 63, 1.07, 53], "fit-dsKimSa-minhDuc-nu": [96, 54, 1.02, 51], "fit-dsKimSa-nam": [90, 73, 1.14, 53], "fit-dsKimSa-nu": [93, 53, 1.01, 51], "fit-dsKimSa-thaiHu-nu": [99, 49, 1, 50], "fit-dsKimSa-thanhTruc-nam": [91, 71, 1.12, 53], "fit-dsKimSa-thanhTruc-nu": [96, 54, 1.02, 50], "fit-dsKinhKich-hacGiao-nam": [90, 88, 1.27, 53], "fit-dsKinhKich-hacGiao-nu": [98, 72, 1.15, 51], "fit-dsKinhKich-minhDuc-nam": [95, 62, 1.06, 53], "fit-dsKinhKich-minhDuc-nu": [96, 59, 1.04, 53], "fit-dsKinhKich-nam": [82, 51, 1.01, 50], "fit-dsKinhKich-nu": [92, 58, 1.04, 51], "fit-dsKinhKich-thanhTruc-nam": [87, 68, 1.1, 53], "fit-dsKinhKich-thanhTruc-nu": [97, 58, 1.05, 50], "fit-dsMauDon-hacGiao-nam": [94, 75, 1.16, 53], "fit-dsMauDon-hacGiao-nu": [97, 76, 1.19, 50], "fit-dsMauDon-minhDuc-nam": [92, 69, 1.11, 53], "fit-dsMauDon-minhDuc-nu": [93, 57, 1.04, 51], "fit-dsMauDon-nam": [84, 49, 1, 51], "fit-dsMauDon-nu": [98, 59, 1.06, 50], "fit-dsMauDon-thanhTruc-nam": [84, 77, 1.17, 53], "fit-dsMauDon-thanhTruc-nu": [93, 55, 1.02, 51], "fit-dsMauDon-tinhLien-nam": [91, 57, 1.03, 53], "fit-dsMauDon-tinhLien-nu": [93, 64, 1.09, 51], "fit-dsMocTram-hacGiao-nam": [99, 78, 1.18, 53], "fit-dsMocTram-hacGiao-nu": [106, 59, 1.06, 50], "fit-dsMocTram-minhDuc-nam": [94, 67, 1.09, 53], "fit-dsMocTram-minhDuc-nu": [103, 54, 1.02, 50], "fit-dsMocTram-nam": [95, 66, 1.09, 53], "fit-dsMocTram-nu": [100, 53, 1.02, 50], "fit-dsMocTram-thanhTruc-nam": [92, 67, 1.09, 53], "fit-dsMocTram-thanhTruc-nu": [100, 49, 1, 50], "fit-dsNgocBoi-hacGiao-nam": [95, 71, 1.12, 53], "fit-dsNgocBoi-hacGiao-nu": [105, 69, 1.13, 50], "fit-dsNgocBoi-minhDuc-nam": [93, 71, 1.12, 53], "fit-dsNgocBoi-minhDuc-nu": [109, 52, 1.01, 50], "fit-dsNgocBoi-nam": [87, 68, 1.1, 53], "fit-dsNgocBoi-nu": [106, 49, 1, 50], "fit-dsNgocBoi-thanhTruc-nam": [87, 72, 1.13, 53], "fit-dsNgocBoi-thanhTruc-nu": [101, 46, 1, 50], "fit-dsPhuongTram-hacGiao-nam": [86, 69, 1.12, 51], "fit-dsPhuongTram-hacGiao-nu": [102, 67, 1.11, 50], "fit-dsPhuongTram-minhDuc-nam": [85, 59, 1.05, 51], "fit-dsPhuongTram-minhDuc-nu": [96, 63, 1.08, 50], "fit-dsPhuongTram-nam": [77, 55, 1.02, 51], "fit-dsPhuongTram-nu": [95, 65, 1.1, 50], "fit-dsPhuongTram-thanhTruc-nam": [90, 75, 1.16, 53], "fit-dsPhuongTram-thanhTruc-nu": [96, 59, 1.06, 50], "fit-dsQuyDien-hacGiao-nam": [91, 58, 1.04, 51], "fit-dsQuyDien-minhDuc-nam": [95, 58, 1.05, 50], "fit-dsQuyDien-nam": [79, 56, 1.03, 51], "fit-dsQuyDien-thanhTruc-nam": [92, 59, 1.06, 50], "fit-dsSaMan-hacGiao-nam": [99, 63, 1.07, 53], "fit-dsSaMan-hacGiao-nu": [106, 53, 1.02, 50], "fit-dsSaMan-minhDuc-nam": [91, 60, 1.04, 53], "fit-dsSaMan-minhDuc-nu": [101, 50, 1, 50], "fit-dsSaMan-nam": [95, 60, 1.04, 53], "fit-dsSaMan-nu": [99, 56, 1.04, 50], "fit-dsSaMan-thanhTruc-nam": [91, 56, 1.02, 53], "fit-dsSaMan-thanhTruc-nu": [100, 55, 1.03, 50], "fit-dsSaMan-thienCo-nu": [100, 51, 1.01, 50], "fit-dsSaMan-tuLa-nu": [103, 52, 1.01, 50], "fit-dsThaiCuc-hacGiao-nam": [75, 58, 1.03, 53], "fit-dsThaiCuc-minhDuc-nam": [69, 44, 1, 53], "fit-dsThaiCuc-minhDuc-nu": [88, 55, 1, 59], "fit-dsThaiCuc-thanhTruc-nam": [70, 45, 1, 53], "fit-dsThaiCuc-thanhTruc-nu": [88, 55, 1, 59], "fit-dsTuyetLien-bangTam-nam": [92, 63, 1.07, 53], "fit-dsTuyetLien-hacGiao-nam": [92, 85, 1.24, 53], "fit-dsTuyetLien-hacGiao-nu": [99, 64, 1.09, 50], "fit-dsTuyetLien-minhDuc-nam": [93, 66, 1.09, 53], "fit-dsTuyetLien-minhDuc-nu": [99, 59, 1.06, 50], "fit-dsTuyetLien-nam": [75, 54, 1.02, 51], "fit-dsTuyetLien-nu": [101, 59, 1.06, 50], "fit-dsTuyetLien-thanhTruc-nam": [89, 66, 1.09, 53], "fit-dsTuyetLien-thanhTruc-nu": [97, 57, 1.04, 50], "fit-yBachLien-bangTam-nam": [90, 67, 1.09, 53], "fit-yBachLien-bangTam-nu": [95, 47, 1, 50], "fit-yBachLien-batCuc-nam": [92, 67, 1.09, 53], "fit-yBachLien-batCuc-nu": [91, 49, 1, 50], "fit-yBachLien-biNgan-nam": [92, 67, 1.09, 53], "fit-yBachLien-biNgan-nu": [97, 48, 1, 50], "fit-yBachLien-hacGiao-nam": [101, 78, 1.18, 53], "fit-yBachLien-hacGiao-nu": [98, 66, 1.11, 50], "fit-yBachLien-miAnh-nam": [93, 70, 1.12, 53], "fit-yBachLien-miAnh-nu": [97, 49, 1, 50], "fit-yBachLien-minhDuc-nam": [94, 71, 1.12, 53], "fit-yBachLien-minhDuc-nu": [95, 50, 1, 50], "fit-yBachLien-nam": [96, 65, 1.08, 53], "fit-yBachLien-nguThi-nam": [98, 77, 1.17, 53], "fit-yBachLien-nguThi-nu": [98, 59, 1.06, 50], "fit-yBachLien-nu": [102, 48, 1, 50], "fit-yBachLien-thaiHu-nam": [96, 67, 1.09, 53], "fit-yBachLien-thaiHu-nu": [97, 47, 1, 50], "fit-yBachLien-thanhTruc-nam": [94, 67, 1.09, 53], "fit-yBachLien-thanhTruc-nu": [97, 51, 1.01, 50], "fit-yBachLien-thienCo-nam": [94, 65, 1.08, 53], "fit-yBachLien-thienCo-nu": [97, 48, 1, 50], "fit-yBachLien-tinhLien-nam": [96, 75, 1.16, 53], "fit-yBachLien-tinhLien-nu": [100, 53, 1.02, 50], "fit-yBachLien-tuLa-nam": [95, 72, 1.13, 53], "fit-yBachLien-tuLa-nu": [101, 52, 1.01, 50], "fit-yBachLien-uMinh-nam": [93, 53, 1.02, 50], "fit-yBachLien-uMinh-nu": [95, 57, 1.04, 50], "fit-yBachLien-vanCo-nam": [92, 63, 1.07, 53], "fit-yBachLien-vanCo-nu": [91, 49, 1, 50], "fit-yBachLien-viemHoang-nam": [94, 69, 1.11, 53], "fit-yBachLien-viemHoang-nu": [97, 51, 1.01, 50], "fit-yBeNguyet-bangTam-nam": [97, 65, 1.1, 50], "fit-yBeNguyet-batCuc-nam": [96, 65, 1.1, 50], "fit-yBeNguyet-biNgan-nam": [95, 60, 1.06, 50], "fit-yBeNguyet-hacGiao-nam": [92, 75, 1.18, 50], "fit-yBeNguyet-miAnh-nam": [96, 67, 1.11, 50], "fit-yBeNguyet-minhDuc-nam": [98, 67, 1.11, 50], "fit-yBeNguyet-nam": [99, 64, 1.09, 50], "fit-yBeNguyet-nguThi-nam": [101, 67, 1.11, 50], "fit-yBeNguyet-thaiHu-nam": [103, 65, 1.1, 50], "fit-yBeNguyet-thanhTruc-nam": [95, 69, 1.13, 50], "fit-yBeNguyet-thienCo-nam": [93, 69, 1.13, 50], "fit-yBeNguyet-tinhLien-nam": [99, 71, 1.14, 50], "fit-yBeNguyet-tuLa-nam": [98, 62, 1.08, 50], "fit-yBeNguyet-uMinh-nam": [96, 68, 1.12, 50], "fit-yBeNguyet-vanCo-nam": [98, 64, 1.09, 50], "fit-yBeNguyet-viemHoang-nam": [97, 65, 1.1, 50], "fit-yCaoSon-nam": [97, 70, 1.12, 53], "fit-yCaoSon-nu": [94, 52, 1.01, 51], "fit-yChienCo-bangTam-nam": [94, 63, 1.07, 53], "fit-yChienCo-bangTam-nu": [93, 53, 1.02, 50], "fit-yChienCo-batCuc-nam": [94, 63, 1.07, 53], "fit-yChienCo-batCuc-nu": [95, 53, 1.02, 50], "fit-yChienCo-biNgan-nam": [94, 67, 1.09, 53], "fit-yChienCo-biNgan-nu": [95, 53, 1.02, 50], "fit-yChienCo-hacGiao-nam": [103, 64, 1.07, 53], "fit-yChienCo-hacGiao-nu": [98, 57, 1.04, 50], "fit-yChienCo-miAnh-nam": [96, 63, 1.07, 53], "fit-yChienCo-miAnh-nu": [95, 52, 1.01, 50], "fit-yChienCo-minhDuc-nam": [104, 63, 1.07, 53], "fit-yChienCo-minhDuc-nu": [99, 54, 1.02, 50], "fit-yChienCo-nam": [101, 64, 1.07, 53], "fit-yChienCo-nguThi-nam": [100, 71, 1.12, 53], "fit-yChienCo-nguThi-nu": [99, 54, 1.02, 50], "fit-yChienCo-nu": [100, 51, 1.01, 50], "fit-yChienCo-thaiHu-nam": [98, 64, 1.07, 53], "fit-yChienCo-thaiHu-nu": [97, 51, 1.01, 50], "fit-yChienCo-thanhTruc-nam": [94, 63, 1.07, 53], "fit-yChienCo-thanhTruc-nu": [97, 55, 1.03, 50], "fit-yChienCo-thienCo-nam": [93, 65, 1.08, 53], "fit-yChienCo-thienCo-nu": [91, 49, 1, 50], "fit-yChienCo-tinhLien-nam": [103, 68, 1.1, 53], "fit-yChienCo-tinhLien-nu": [101, 53, 1.02, 50], "fit-yChienCo-tuLa-nam": [94, 65, 1.08, 53], "fit-yChienCo-tuLa-nu": [97, 54, 1.02, 50], "fit-yChienCo-uMinh-nam": [102, 63, 1.07, 53], "fit-yChienCo-uMinh-nu": [100, 51, 1.01, 50], "fit-yChienCo-vanCo-nam": [95, 68, 1.1, 53], "fit-yChienCo-vanCo-nu": [91, 57, 1.04, 50], "fit-yChienCo-viemHoang-nam": [97, 68, 1.1, 53], "fit-yChienCo-viemHoang-nu": [91, 52, 1.01, 50], "fit-yChuTuoc-bangTam-nam": [79, 82, 1.23, 51], "fit-yChuTuoc-bangTam-nu": [94, 74, 1.15, 52], "fit-yChuTuoc-biNgan-nam": [80, 84, 1.25, 51], "fit-yChuTuoc-biNgan-nu": [97, 70, 1.13, 51], "fit-yChuTuoc-hacGiao-nam": [94, 88, 1.27, 53], "fit-yChuTuoc-hacGiao-nu": [97, 76, 1.19, 50], "fit-yChuTuoc-miAnh-nam": [82, 77, 1.19, 51], "fit-yChuTuoc-miAnh-nu": [102, 69, 1.12, 52], "fit-yChuTuoc-minhDuc-nam": [92, 81, 1.21, 53], "fit-yChuTuoc-minhDuc-nu": [93, 75, 1.18, 50], "fit-yChuTuoc-nam": [86, 85, 1.24, 53], "fit-yChuTuoc-nu": [90, 75, 1.16, 53], "fit-yChuTuoc-thaiHu-nam": [82, 77, 1.19, 51], "fit-yChuTuoc-thaiHu-nu": [91, 76, 1.17, 52], "fit-yChuTuoc-thanhTruc-nam": [89, 82, 1.22, 53], "fit-yChuTuoc-thanhTruc-nu": [96, 72, 1.15, 51], "fit-yChuTuoc-thienCo-nam": [82, 81, 1.22, 51], "fit-yChuTuoc-thienCo-nu": [97, 77, 1.18, 52], "fit-yChuTuoc-tinhLien-nam": [87, 78, 1.2, 51], "fit-yChuTuoc-tinhLien-nu": [94, 77, 1.18, 52], "fit-yChuTuoc-tuLa-nam": [83, 82, 1.23, 51], "fit-yChuTuoc-tuLa-nu": [99, 70, 1.12, 52], "fit-yChuTuoc-uMinh-nam": [94, 81, 1.21, 53], "fit-yChuTuoc-uMinh-nu": [97, 74, 1.15, 52], "fit-yChuTuoc-vanCo-nam": [86, 79, 1.2, 51], "fit-yChuTuoc-vanCo-nu": [95, 70, 1.13, 51], "fit-yChuTuoc-viemHoang-nam": [94, 79, 1.19, 53], "fit-yChuTuoc-viemHoang-nu": [94, 75, 1.16, 52], "fit-yCoThan-nam": [97, 62, 1.06, 53], "fit-yCuuThien-bangTam-nam": [80, 64, 1.08, 52], "fit-yCuuThien-bangTam-nu": [101, 67, 1.1, 52], "fit-yCuuThien-biNgan-nam": [83, 61, 1.06, 52], "fit-yCuuThien-biNgan-nu": [97, 63, 1.07, 52], "fit-yCuuThien-hacGiao-nam": [96, 75, 1.16, 53], "fit-yCuuThien-hacGiao-nu": [101, 69, 1.13, 50], "fit-yCuuThien-miAnh-nam": [82, 60, 1.05, 52], "fit-yCuuThien-miAnh-nu": [97, 67, 1.1, 52], "fit-yCuuThien-minhDuc-nam": [91, 78, 1.18, 53], "fit-yCuuThien-minhDuc-nu": [103, 59, 1.06, 50], "fit-yCuuThien-nam": [92, 75, 1.16, 53], "fit-yCuuThien-nu": [99, 60, 1.06, 50], "fit-yCuuThien-thaiHu-nam": [83, 61, 1.06, 52], "fit-yCuuThien-thaiHu-nu": [95, 68, 1.11, 52], "fit-yCuuThien-thanhTruc-nam": [92, 75, 1.16, 53], "fit-yCuuThien-thanhTruc-nu": [97, 60, 1.06, 50], "fit-yCuuThien-thienCo-nam": [89, 57, 1.03, 52], "fit-yCuuThien-thienCo-nu": [99, 65, 1.09, 52], "fit-yCuuThien-tinhLien-nam": [87, 68, 1.11, 52], "fit-yCuuThien-tinhLien-nu": [103, 66, 1.09, 52], "fit-yCuuThien-tuLa-nam": [84, 62, 1.06, 52], "fit-yCuuThien-tuLa-nu": [93, 66, 1.09, 52], "fit-yCuuThien-uMinh-nam": [75, 65, 1.09, 52], "fit-yCuuThien-uMinh-nu": [98, 65, 1.09, 52], "fit-yCuuThien-vanCo-nam": [83, 62, 1.06, 52], "fit-yCuuThien-vanCo-nu": [96, 63, 1.07, 52], "fit-yCuuThien-viemHoang-nam": [83, 62, 1.06, 52], "fit-yCuuThien-viemHoang-nu": [100, 63, 1.07, 52], "fit-yCuuVi-nu": [95, 77, 1.18, 52], "fit-yDangTien-bangTam-nam": [96, 52, 1.01, 50], "fit-yDangTien-bangTam-nu": [79, 35, 1, 53], "fit-yDangTien-biNgan-nam": [99, 49, 1, 50], "fit-yDangTien-biNgan-nu": [75, 37, 1, 53], "fit-yDangTien-hacGiao-nam": [103, 53, 1.02, 50], "fit-yDangTien-hacGiao-nu": [104, 65, 1.09, 52], "fit-yDangTien-miAnh-nam": [97, 51, 1.01, 50], "fit-yDangTien-miAnh-nu": [71, 37, 1, 53], "fit-yDangTien-minhDuc-nam": [105, 54, 1.02, 50], "fit-yDangTien-minhDuc-nu": [102, 55, 1.02, 52], "fit-yDangTien-nam": [101, 51, 1.01, 50], "fit-yDangTien-nu": [104, 57, 1.03, 52], "fit-yDangTien-thaiHu-nam": [101, 49, 1, 50], "fit-yDangTien-thaiHu-nu": [77, 37, 1, 53], "fit-yDangTien-thanhTruc-nam": [97, 53, 1.02, 50], "fit-yDangTien-thanhTruc-nu": [98, 57, 1.03, 52], "fit-yDangTien-thienCo-nam": [101, 54, 1.02, 50], "fit-yDangTien-thienCo-nu": [71, 39, 1, 53], "fit-yDangTien-tinhLien-nam": [101, 54, 1.02, 50], "fit-yDangTien-tinhLien-nu": [80, 36, 1, 53], "fit-yDangTien-tuLa-nam": [95, 49, 1, 50], "fit-yDangTien-tuLa-nu": [72, 36, 1, 53], "fit-yDangTien-uMinh-nam": [101, 51, 1.01, 50], "fit-yDangTien-uMinh-nu": [77, 41, 1, 53], "fit-yDangTien-vanCo-nam": [97, 53, 1.02, 50], "fit-yDangTien-vanCo-nu": [71, 39, 1, 53], "fit-yDangTien-viemHoang-nam": [93, 51, 1.01, 50], "fit-yDangTien-viemHoang-nu": [82, 36, 1, 53], "fit-yDaoHoa-bangTam-nam": [99, 49, 1, 50], "fit-yDaoHoa-biNgan-nam": [95, 51, 1.01, 50], "fit-yDaoHoa-hacGiao-nam": [103, 59, 1.06, 50], "fit-yDaoHoa-hacGiao-nu": [101, 68, 1.11, 52], "fit-yDaoHoa-miAnh-nam": [99, 55, 1.03, 50], "fit-yDaoHoa-minhDuc-nam": [99, 50, 1, 50], "fit-yDaoHoa-minhDuc-nu": [96, 59, 1.04, 52], "fit-yDaoHoa-nam": [91, 50, 1, 50], "fit-yDaoHoa-nu": [95, 60, 1.05, 52], "fit-yDaoHoa-thaiHu-nam": [99, 47, 1, 50], "fit-yDaoHoa-thanhTruc-nam": [95, 51, 1.01, 50], "fit-yDaoHoa-thanhTruc-nu": [97, 58, 1.04, 52], "fit-yDaoHoa-thienCo-nam": [95, 51, 1.01, 50], "fit-yDaoHoa-tinhLien-nam": [103, 56, 1.04, 50], "fit-yDaoHoa-tuLa-nam": [103, 51, 1.01, 50], "fit-yDaoHoa-uMinh-nam": [97, 51, 1.01, 50], "fit-yDaoHoa-vanCo-nam": [93, 51, 1.01, 50], "fit-yDaoHoa-viemHoang-nam": [97, 52, 1.01, 50], "fit-yHoaDang-bangTam-nam": [121, 125, 1.5, 51], "fit-yHoaDang-bangTam-nu": [86, 52, 1.01, 51], "fit-yHoaDang-biNgan-nam": [123, 121, 1.5, 51], "fit-yHoaDang-biNgan-nu": [88, 50, 1, 51], "fit-yHoaDang-hacGiao-nu": [98, 63, 1.08, 50], "fit-yHoaDang-miAnh-nam": [119, 123, 1.5, 51], "fit-yHoaDang-miAnh-nu": [88, 50, 1, 51], "fit-yHoaDang-minhDuc-nu": [92, 47, 1, 50], "fit-yHoaDang-nam": [83, 79, 1.19, 53], "fit-yHoaDang-nu": [85, 48, 1, 50], "fit-yHoaDang-thaiHu-nam": [125, 123, 1.5, 51], "fit-yHoaDang-thaiHu-nu": [84, 48, 1, 51], "fit-yHoaDang-thanhTruc-nu": [96, 45, 1, 50], "fit-yHoaDang-thienCo-nam": [91, 69, 1.12, 51], "fit-yHoaDang-thienCo-nu": [88, 46, 1, 51], "fit-yHoaDang-tinhLien-nam": [85, 78, 1.2, 51], "fit-yHoaDang-tinhLien-nu": [93, 49, 1, 51], "fit-yHoaDang-tuLa-nam": [119, 121, 1.5, 51], "fit-yHoaDang-tuLa-nu": [84, 48, 1, 51], "fit-yHoaDang-uMinh-nam": [85, 78, 1.2, 51], "fit-yHoaDang-uMinh-nu": [88, 48, 1, 51], "fit-yHoaDang-vanCo-nam": [121, 121, 1.5, 51], "fit-yHoaDang-vanCo-nu": [86, 50, 1, 51], "fit-yHoaDang-viemHoang-nam": [121, 123, 1.5, 51], "fit-yHoaDang-viemHoang-nu": [82, 48, 1, 51], "fit-yHongTuyen-bangTam-nu": [99, 61, 1.07, 50], "fit-yHongTuyen-batCuc-nu": [95, 64, 1.09, 50], "fit-yHongTuyen-biNgan-nu": [91, 63, 1.08, 51], "fit-yHongTuyen-hacGiao-nam": [103, 87, 1.26, 53], "fit-yHongTuyen-hacGiao-nu": [97, 78, 1.2, 50], "fit-yHongTuyen-miAnh-nu": [93, 61, 1.06, 51], "fit-yHongTuyen-minhDuc-nam": [95, 72, 1.13, 53], "fit-yHongTuyen-minhDuc-nu": [95, 61, 1.07, 50], "fit-yHongTuyen-nam": [102, 73, 1.14, 53], "fit-yHongTuyen-nu": [97, 68, 1.11, 51], "fit-yHongTuyen-thanhTruc-nam": [98, 73, 1.14, 53], "fit-yHongTuyen-thanhTruc-nu": [101, 63, 1.08, 50], "fit-yHongTuyen-thienCo-nam": [97, 71, 1.12, 53], "fit-yHongTuyen-tinhLien-nu": [99, 57, 1.04, 51], "fit-yHongTuyen-viemHoang-nu": [96, 56, 1.04, 50], "fit-yHuyetNguyet-hacGiao-nam": [94, 83, 1.23, 53], "fit-yHuyetNguyet-hacGiao-nu": [98, 64, 1.09, 50], "fit-yHuyetNguyet-minhDuc-nam": [95, 68, 1.1, 53], "fit-yHuyetNguyet-minhDuc-nu": [97, 61, 1.07, 50], "fit-yHuyetNguyet-nam": [100, 77, 1.17, 53], "fit-yHuyetNguyet-nu": [93, 65, 1.1, 50], "fit-yHuyetNguyet-thanhTruc-nam": [94, 75, 1.16, 53], "fit-yHuyetNguyet-thanhTruc-nu": [93, 60, 1.06, 50], "fit-yKimSu-bangTam-nam": [102, 73, 1.14, 53], "fit-yKimSu-bangTam-nu": [98, 53, 1, 53], "fit-yKimSu-batCuc-nam": [99, 73, 1.14, 53], "fit-yKimSu-batCuc-nu": [96, 55, 1.01, 53], "fit-yKimSu-biNgan-nam": [100, 75, 1.16, 53], "fit-yKimSu-biNgan-nu": [99, 60, 1.04, 53], "fit-yKimSu-hacGiao-nam": [105, 80, 1.2, 53], "fit-yKimSu-hacGiao-nu": [100, 51, 1, 53], "fit-yKimSu-miAnh-nam": [100, 73, 1.14, 53], "fit-yKimSu-miAnh-nu": [98, 55, 1.01, 53], "fit-yKimSu-minhDuc-nam": [100, 71, 1.12, 53], "fit-yKimSu-minhDuc-nu": [99, 53, 1.02, 50], "fit-yKimSu-nam": [106, 67, 1.09, 53], "fit-yKimSu-nguThi-nam": [105, 78, 1.18, 53], "fit-yKimSu-nguThi-nu": [103, 82, 1.22, 53], "fit-yKimSu-nu": [106, 53, 1, 53], "fit-yKimSu-thaiHu-nam": [106, 67, 1.09, 53], "fit-yKimSu-thaiHu-nu": [108, 55, 1.01, 53], "fit-yKimSu-thanhTruc-nam": [99, 70, 1.12, 53], "fit-yKimSu-thanhTruc-nu": [97, 59, 1.04, 53], "fit-yKimSu-thienCo-nam": [96, 73, 1.14, 53], "fit-yKimSu-thienCo-nu": [96, 55, 1.01, 53], "fit-yKimSu-tinhLien-nam": [103, 74, 1.15, 53], "fit-yKimSu-tinhLien-nu": [100, 55, 1.01, 53], "fit-yKimSu-tuLa-nam": [93, 68, 1.1, 53], "fit-yKimSu-tuLa-nu": [123, 56, 1.02, 53], "fit-yKimSu-uMinh-nam": [97, 74, 1.15, 53], "fit-yKimSu-uMinh-nu": [98, 55, 1.01, 53], "fit-yKimSu-vanCo-nam": [96, 71, 1.12, 53], "fit-yKimSu-vanCo-nu": [97, 56, 1.02, 53], "fit-yKimSu-viemHoang-nam": [99, 73, 1.14, 53], "fit-yKimSu-viemHoang-nu": [99, 56, 1.02, 53], "fit-yLietNguyet-hacGiao-nam": [103, 65, 1.1, 50], "fit-yLietNguyet-hacGiao-nu": [98, 77, 1.18, 52], "fit-yLietNguyet-minhDuc-nam": [106, 57, 1.04, 50], "fit-yLietNguyet-minhDuc-nu": [101, 66, 1.09, 52], "fit-yLietNguyet-nam": [110, 57, 1.04, 50], "fit-yLietNguyet-nu": [100, 73, 1.15, 52], "fit-yLietNguyet-thanhTruc-nam": [101, 49, 1, 50], "fit-yLietNguyet-thanhTruc-nu": [98, 67, 1.1, 52], "fit-yLoiKiep-bangTam-nam": [95, 80, 1.2, 53], "fit-yLoiKiep-bangTam-nu": [93, 65, 1.09, 51], "fit-yLoiKiep-batCuc-nam": [94, 79, 1.19, 53], "fit-yLoiKiep-batCuc-nu": [91, 64, 1.09, 50], "fit-yLoiKiep-biNgan-nam": [93, 76, 1.16, 53], "fit-yLoiKiep-biNgan-nu": [94, 71, 1.14, 50], "fit-yLoiKiep-hacGiao-nam": [99, 83, 1.23, 53], "fit-yLoiKiep-hacGiao-nu": [99, 76, 1.18, 51], "fit-yLoiKiep-miAnh-nam": [93, 82, 1.22, 53], "fit-yLoiKiep-miAnh-nu": [92, 68, 1.12, 50], "fit-yLoiKiep-minhDuc-nam": [94, 79, 1.19, 53], "fit-yLoiKiep-minhDuc-nu": [92, 68, 1.12, 50], "fit-yLoiKiep-nam": [96, 77, 1.17, 53], "fit-yLoiKiep-nguThi-nam": [94, 81, 1.21, 53], "fit-yLoiKiep-nguThi-nu": [96, 70, 1.14, 50], "fit-yLoiKiep-nu": [92, 66, 1.11, 50], "fit-yLoiKiep-thaiHu-nam": [96, 81, 1.21, 53], "fit-yLoiKiep-thaiHu-nu": [94, 63, 1.08, 50], "fit-yLoiKiep-thanhTruc-nam": [94, 83, 1.23, 53], "fit-yLoiKiep-thanhTruc-nu": [94, 63, 1.08, 50], "fit-yLoiKiep-thienCo-nam": [97, 80, 1.2, 53], "fit-yLoiKiep-thienCo-nu": [90, 66, 1.11, 50], "fit-yLoiKiep-tinhLien-nam": [98, 79, 1.19, 53], "fit-yLoiKiep-tinhLien-nu": [95, 67, 1.11, 51], "fit-yLoiKiep-tuLa-nam": [98, 81, 1.21, 53], "fit-yLoiKiep-tuLa-nu": [102, 73, 1.16, 50], "fit-yLoiKiep-uMinh-nam": [95, 78, 1.18, 53], "fit-yLoiKiep-uMinh-nu": [92, 63, 1.08, 50], "fit-yLoiKiep-vanCo-nam": [94, 79, 1.19, 53], "fit-yLoiKiep-vanCo-nu": [94, 66, 1.11, 50], "fit-yLoiKiep-viemHoang-nam": [95, 82, 1.22, 53], "fit-yLoiKiep-viemHoang-nu": [94, 65, 1.1, 50], "fit-yLongNgam-bangTam-nam": [83, 71, 1.14, 51], "fit-yLongNgam-bangTam-nu": [95, 63, 1.07, 52], "fit-yLongNgam-biNgan-nam": [82, 72, 1.15, 51], "fit-yLongNgam-biNgan-nu": [94, 63, 1.07, 52], "fit-yLongNgam-hacGiao-nam": [92, 87, 1.26, 53], "fit-yLongNgam-hacGiao-nu": [99, 64, 1.07, 53], "fit-yLongNgam-miAnh-nam": [88, 66, 1.1, 51], "fit-yLongNgam-miAnh-nu": [96, 63, 1.07, 52], "fit-yLongNgam-minhDuc-nam": [90, 73, 1.14, 53], "fit-yLongNgam-minhDuc-nu": [99, 59, 1.06, 50], "fit-yLongNgam-nam": [90, 67, 1.09, 53], "fit-yLongNgam-nu": [100, 57, 1.04, 50], "fit-yLongNgam-thaiHu-nam": [82, 65, 1.09, 51], "fit-yLongNgam-thaiHu-nu": [98, 58, 1.04, 52], "fit-yLongNgam-thanhTruc-nam": [91, 72, 1.13, 53], "fit-yLongNgam-thanhTruc-nu": [96, 53, 1.02, 50], "fit-yLongNgam-thienCo-nam": [82, 73, 1.15, 51], "fit-yLongNgam-thienCo-nu": [95, 63, 1.07, 52], "fit-yLongNgam-tinhLien-nam": [82, 80, 1.21, 51], "fit-yLongNgam-tinhLien-nu": [100, 60, 1.05, 52], "fit-yLongNgam-tuLa-nam": [77, 73, 1.15, 51], "fit-yLongNgam-tuLa-nu": [97, 61, 1.06, 52], "fit-yLongNgam-uMinh-nam": [84, 75, 1.17, 51], "fit-yLongNgam-uMinh-nu": [97, 61, 1.06, 52], "fit-yLongNgam-vanCo-nam": [85, 74, 1.16, 51], "fit-yLongNgam-vanCo-nu": [95, 59, 1.04, 52], "fit-yLongNgam-viemHoang-nam": [77, 74, 1.16, 51], "fit-yLongNgam-viemHoang-nu": [94, 57, 1.03, 52], "fit-yLuanKiem-bangTam-nam": [109, 47, 1, 51], "fit-yLuanKiem-bangTam-nu": [91, 73, 1.14, 53], "fit-yLuanKiem-biNgan-nam": [103, 51, 1, 51], "fit-yLuanKiem-biNgan-nu": [91, 69, 1.11, 53], "fit-yLuanKiem-hacGiao-nam": [115, 71, 1.12, 53], "fit-yLuanKiem-hacGiao-nu": [98, 80, 1.22, 50], "fit-yLuanKiem-miAnh-nam": [107, 51, 1, 51], "fit-yLuanKiem-miAnh-nu": [91, 71, 1.12, 53], "fit-yLuanKiem-minhDuc-nam": [111, 51, 1, 53], "fit-yLuanKiem-nam": [111, 49, 1, 53], "fit-yLuanKiem-thaiHu-nam": [105, 53, 1.01, 51], "fit-yLuanKiem-thaiHu-nu": [93, 69, 1.11, 53], "fit-yLuanKiem-thanhTruc-nam": [109, 49, 1, 53], "fit-yLuanKiem-thienCo-nam": [103, 53, 1.01, 51], "fit-yLuanKiem-thienCo-nu": [89, 71, 1.12, 53], "fit-yLuanKiem-tinhLien-nam": [113, 55, 1.02, 51], "fit-yLuanKiem-tinhLien-nu": [98, 72, 1.13, 53], "fit-yLuanKiem-tuLa-nam": [104, 50, 1, 51], "fit-yLuanKiem-tuLa-nu": [79, 79, 1.19, 53], "fit-yLuanKiem-uMinh-nam": [106, 50, 1, 51], "fit-yLuanKiem-uMinh-nu": [90, 78, 1.18, 53], "fit-yLuanKiem-vanCo-nam": [106, 52, 1.01, 51], "fit-yLuanKiem-vanCo-nu": [91, 73, 1.14, 53], "fit-yLuanKiem-viemHoang-nam": [107, 49, 1, 51], "fit-yLuanKiem-viemHoang-nu": [90, 70, 1.12, 53], "fit-yLyMoUyen-bangTam-nu": [94, 57, 1.04, 51], "fit-yLyMoUyen-biNgan-nu": [89, 60, 1.06, 51], "fit-yLyMoUyen-hacGiao-nu": [98, 70, 1.14, 50], "fit-yLyMoUyen-miAnh-nu": [95, 54, 1.02, 51], "fit-yLyMoUyen-minhDuc-nu": [97, 56, 1.04, 50], "fit-yLyMoUyen-nu": [94, 56, 1.04, 50], "fit-yLyMoUyen-thaiHu-nu": [85, 54, 1.02, 51], "fit-yLyMoUyen-thanhTruc-nu": [93, 55, 1.03, 50], "fit-yLyMoUyen-thienCo-nu": [91, 50, 1, 51], "fit-yLyMoUyen-tinhLien-nu": [91, 56, 1.03, 51], "fit-yLyMoUyen-tuLa-nu": [97, 58, 1.04, 51], "fit-yLyMoUyen-uMinh-nu": [91, 54, 1.02, 51], "fit-yLyMoUyen-vanCo-nu": [91, 54, 1.02, 51], "fit-yLyMoUyen-viemHoang-nu": [95, 58, 1.04, 51], "fit-yMauDon-hacGiao-nam": [94, 77, 1.17, 53], "fit-yMauDon-hacGiao-nu": [95, 80, 1.22, 50], "fit-yMauDon-minhDuc-nam": [92, 69, 1.11, 53], "fit-yMauDon-minhDuc-nu": [95, 61, 1.07, 50], "fit-yMauDon-nam": [86, 73, 1.14, 53], "fit-yMauDon-nu": [101, 67, 1.11, 51], "fit-yMauDon-thanhTruc-nam": [90, 69, 1.11, 53], "fit-yMauDon-thanhTruc-nu": [97, 65, 1.09, 51], "fit-yMauDon-tinhLien-nam": [95, 74, 1.15, 53], "fit-yMauDon-tinhLien-nu": [104, 71, 1.14, 51], "fit-yNgheThuong-nu": [104, 37, 1, 50], "fit-yNguKiem-bangTam-nam": [98, 58, 1.05, 50], "fit-yNguKiem-bangTam-nu": [100, 52, 1, 52], "fit-yNguKiem-biNgan-nam": [95, 53, 1.02, 50], "fit-yNguKiem-biNgan-nu": [95, 54, 1.01, 52], "fit-yNguKiem-hacGiao-nam": [102, 73, 1.16, 50], "fit-yNguKiem-hacGiao-nu": [95, 70, 1.12, 52], "fit-yNguKiem-miAnh-nam": [97, 56, 1.04, 50], "fit-yNguKiem-miAnh-nu": [98, 57, 1.03, 52], "fit-yNguKiem-minhDuc-nam": [99, 51, 1.01, 50], "fit-yNguKiem-minhDuc-nu": [99, 57, 1.03, 52], "fit-yNguKiem-nam": [101, 50, 1, 50], "fit-yNguKiem-nu": [99, 58, 1.04, 52], "fit-yNguKiem-thaiHu-nam": [102, 59, 1.06, 50], "fit-yNguKiem-thaiHu-nu": [96, 55, 1.02, 52], "fit-yNguKiem-thanhTruc-nam": [99, 55, 1.03, 50], "fit-yNguKiem-thanhTruc-nu": [98, 61, 1.06, 52], "fit-yNguKiem-thienCo-nam": [97, 54, 1.02, 50], "fit-yNguKiem-thienCo-nu": [96, 55, 1.02, 52], "fit-yNguKiem-tinhLien-nam": [101, 56, 1.04, 50], "fit-yNguKiem-tinhLien-nu": [101, 51, 1, 52], "fit-yNguKiem-tuLa-nam": [91, 55, 1.03, 50], "fit-yNguKiem-tuLa-nu": [90, 48, 1, 52], "fit-yNguKiem-uMinh-nam": [97, 54, 1.02, 50], "fit-yNguKiem-uMinh-nu": [96, 59, 1.04, 52], "fit-yNguKiem-vanCo-nam": [96, 51, 1.01, 50], "fit-yNguKiem-vanCo-nu": [96, 52, 1, 52], "fit-yNguKiem-viemHoang-nam": [93, 50, 1, 50], "fit-yNguKiem-viemHoang-nu": [98, 55, 1.02, 52], "fit-yNguyetHoa-bangTam-nam": [97, 51, 1.01, 50], "fit-yNguyetHoa-bangTam-nu": [95, 57, 1.03, 52], "fit-yNguyetHoa-biNgan-nam": [93, 57, 1.04, 50], "fit-yNguyetHoa-biNgan-nu": [90, 58, 1.04, 52], "fit-yNguyetHoa-hacGiao-nam": [103, 55, 1.03, 50], "fit-yNguyetHoa-hacGiao-nu": [97, 66, 1.09, 52], "fit-yNguyetHoa-miAnh-nam": [99, 53, 1.02, 50], "fit-yNguyetHoa-miAnh-nu": [93, 57, 1.03, 52], "fit-yNguyetHoa-minhDuc-nam": [100, 54, 1.02, 50], "fit-yNguyetHoa-minhDuc-nu": [97, 64, 1.08, 52], "fit-yNguyetHoa-nam": [105, 56, 1.04, 50], "fit-yNguyetHoa-nu": [97, 63, 1.07, 52], "fit-yNguyetHoa-thaiHu-nam": [103, 55, 1.03, 50], "fit-yNguyetHoa-thaiHu-nu": [96, 58, 1.04, 52], "fit-yNguyetHoa-thanhTruc-nam": [96, 52, 1.01, 50], "fit-yNguyetHoa-thanhTruc-nu": [95, 63, 1.07, 52], "fit-yNguyetHoa-thienCo-nam": [95, 55, 1.03, 50], "fit-yNguyetHoa-thienCo-nu": [88, 58, 1.04, 52], "fit-yNguyetHoa-tinhLien-nam": [104, 57, 1.04, 50], "fit-yNguyetHoa-tinhLien-nu": [93, 59, 1.04, 52], "fit-yNguyetHoa-tuLa-nam": [101, 57, 1.04, 50], "fit-yNguyetHoa-tuLa-nu": [107, 57, 1.03, 52], "fit-yNguyetHoa-uMinh-nam": [99, 53, 1.02, 50], "fit-yNguyetHoa-uMinh-nu": [86, 64, 1.08, 52], "fit-yNguyetHoa-vanCo-nam": [97, 53, 1.02, 50], "fit-yNguyetHoa-vanCo-nu": [97, 57, 1.03, 52], "fit-yNguyetHoa-viemHoang-nam": [101, 51, 1.01, 50], "fit-yNguyetHoa-viemHoang-nu": [91, 57, 1.03, 52], "fit-yPhanHa-bangTam-nam": [95, 67, 1.09, 53], "fit-yPhanHa-bangTam-nu": [97, 54, 1.02, 50], "fit-yPhanHa-batCuc-nam": [95, 66, 1.09, 53], "fit-yPhanHa-batCuc-nu": [95, 52, 1.01, 51], "fit-yPhanHa-biNgan-nam": [95, 68, 1.1, 53], "fit-yPhanHa-biNgan-nu": [96, 53, 1.01, 51], "fit-yPhanHa-hacGiao-nam": [95, 71, 1.12, 53], "fit-yPhanHa-hacGiao-nu": [95, 54, 1.02, 51], "fit-yPhanHa-miAnh-nam": [95, 70, 1.12, 53], "fit-yPhanHa-miAnh-nu": [96, 53, 1.01, 51], "fit-yPhanHa-minhDuc-nam": [90, 53, 1.01, 51], "fit-yPhanHa-minhDuc-nu": [95, 54, 1.02, 51], "fit-yPhanHa-nam": [90, 50, 1, 51], "fit-yPhanHa-nguThi-nam": [97, 70, 1.12, 53], "fit-yPhanHa-nguThi-nu": [101, 52, 1.01, 51], "fit-yPhanHa-nu": [95, 52, 1.01, 51], "fit-yPhanHa-thaiHu-nam": [98, 69, 1.11, 53], "fit-yPhanHa-thaiHu-nu": [96, 51, 1, 51], "fit-yPhanHa-thanhTruc-nam": [95, 62, 1.06, 53], "fit-yPhanHa-thanhTruc-nu": [94, 53, 1.01, 51], "fit-yPhanHa-thienCo-nam": [96, 65, 1.08, 53], "fit-yPhanHa-thienCo-nu": [95, 56, 1.03, 51], "fit-yPhanHa-tinhLien-nam": [97, 66, 1.09, 53], "fit-yPhanHa-tinhLien-nu": [99, 54, 1.02, 50], "fit-yPhanHa-tuLa-nam": [90, 50, 1, 51], "fit-yPhanHa-tuLa-nu": [103, 54, 1.02, 51], "fit-yPhanHa-uMinh-nam": [94, 53, 1.02, 50], "fit-yPhanHa-uMinh-nu": [94, 55, 1.02, 51], "fit-yPhanHa-vanCo-nam": [94, 67, 1.09, 53], "fit-yPhanHa-vanCo-nu": [96, 51, 1, 51], "fit-yPhanHa-viemHoang-nam": [94, 65, 1.08, 53], "fit-yPhanHa-viemHoang-nu": [95, 54, 1.02, 51], "fit-ySanVuong-bangTam-nam": [97, 79, 1.2, 51], "fit-ySanVuong-bangTam-nu": [107, 64, 1.09, 51], "fit-ySanVuong-biNgan-nam": [97, 75, 1.17, 51], "fit-ySanVuong-biNgan-nu": [105, 63, 1.08, 51], "fit-ySanVuong-hacGiao-nam": [100, 81, 1.21, 53], "fit-ySanVuong-hacGiao-nu": [104, 76, 1.19, 50], "fit-ySanVuong-miAnh-nam": [95, 79, 1.2, 51], "fit-ySanVuong-miAnh-nu": [107, 64, 1.09, 51], "fit-ySanVuong-minhDuc-nam": [101, 70, 1.12, 53], "fit-ySanVuong-minhDuc-nu": [101, 62, 1.08, 50], "fit-ySanVuong-nam": [103, 81, 1.21, 53], "fit-ySanVuong-nguThi-nam": [108, 79, 1.19, 53], "fit-ySanVuong-nu": [110, 69, 1.13, 50], "fit-ySanVuong-thaiHu-nam": [100, 80, 1.21, 51], "fit-ySanVuong-thaiHu-nu": [104, 63, 1.07, 52], "fit-ySanVuong-thanhTruc-nam": [98, 69, 1.11, 53], "fit-ySanVuong-thanhTruc-nu": [105, 62, 1.08, 50], "fit-ySanVuong-thienCo-nam": [100, 71, 1.14, 51], "fit-ySanVuong-thienCo-nu": [101, 60, 1.06, 51], "fit-ySanVuong-tinhLien-nam": [93, 76, 1.18, 51], "fit-ySanVuong-tinhLien-nu": [108, 67, 1.11, 51], "fit-ySanVuong-tuLa-nam": [94, 72, 1.15, 51], "fit-ySanVuong-tuLa-nu": [104, 59, 1.05, 51], "fit-ySanVuong-uMinh-nam": [99, 76, 1.18, 51], "fit-ySanVuong-uMinh-nu": [104, 67, 1.11, 51], "fit-ySanVuong-vanCo-nam": [99, 77, 1.19, 51], "fit-ySanVuong-vanCo-nu": [106, 61, 1.06, 51], "fit-ySanVuong-viemHoang-nam": [94, 78, 1.2, 51], "fit-ySanVuong-viemHoang-nu": [106, 63, 1.08, 51], "fit-yThaiCuc-hacGiao-nam": [98, 81, 1.23, 50], "fit-yThaiCuc-hacGiao-nu": [92, 82, 1.22, 52], "fit-yThaiCuc-minhDuc-nam": [93, 55, 1.03, 50], "fit-yThaiCuc-minhDuc-nu": [97, 66, 1.09, 52], "fit-yThaiCuc-nam": [98, 53, 1.02, 50], "fit-yThaiCuc-nu": [96, 63, 1.07, 52], "fit-yThaiCuc-thanhTruc-nam": [97, 61, 1.07, 50], "fit-yThaiCuc-thanhTruc-nu": [95, 64, 1.08, 52], "fit-yThanBinh-bangTam-nam": [89, 72, 1.15, 51], "fit-yThanBinh-bangTam-nu": [97, 71, 1.13, 52], "fit-yThanBinh-biNgan-nam": [74, 77, 1.19, 51], "fit-yThanBinh-biNgan-nu": [95, 70, 1.12, 52], "fit-yThanBinh-hacGiao-nam": [91, 77, 1.17, 53], "fit-yThanBinh-hacGiao-nu": [102, 77, 1.19, 50], "fit-yThanBinh-miAnh-nam": [85, 63, 1.07, 52], "fit-yThanBinh-miAnh-nu": [98, 69, 1.12, 52], "fit-yThanBinh-minhDuc-nam": [92, 77, 1.17, 53], "fit-yThanBinh-minhDuc-nu": [95, 60, 1.06, 51], "fit-yThanBinh-nam": [92, 77, 1.17, 53], "fit-yThanBinh-nu": [97, 64, 1.09, 51], "fit-yThanBinh-thaiHu-nam": [87, 68, 1.11, 52], "fit-yThanBinh-thaiHu-nu": [96, 66, 1.09, 52], "fit-yThanBinh-thanhTruc-nam": [91, 71, 1.12, 53], "fit-yThanBinh-thanhTruc-nu": [93, 64, 1.09, 51], "fit-yThanBinh-thienCo-nam": [70, 71, 1.14, 51], "fit-yThanBinh-thienCo-nu": [94, 69, 1.12, 52], "fit-yThanBinh-tinhLien-nam": [78, 65, 1.09, 52], "fit-yThanBinh-tinhLien-nu": [98, 70, 1.12, 52], "fit-yThanBinh-tuLa-nam": [83, 60, 1.05, 52], "fit-yThanBinh-tuLa-nu": [84, 65, 1.09, 52], "fit-yThanBinh-uMinh-nam": [80, 75, 1.17, 51], "fit-yThanBinh-uMinh-nu": [96, 71, 1.13, 52], "fit-yThanBinh-vanCo-nam": [83, 74, 1.16, 51], "fit-yThanBinh-vanCo-nu": [98, 67, 1.1, 52], "fit-yThanBinh-viemHoang-nam": [80, 73, 1.15, 51], "fit-yThanBinh-viemHoang-nu": [95, 66, 1.09, 52], "fit-yThanhHoa-bangTam-nam": [97, 61, 1.05, 53], "fit-yThanhHoa-bangTam-nu": [99, 46, 1, 50], "fit-yThanhHoa-batCuc-nam": [96, 65, 1.08, 53], "fit-yThanhHoa-batCuc-nu": [104, 46, 1, 50], "fit-yThanhHoa-biNgan-nam": [97, 68, 1.1, 53], "fit-yThanhHoa-biNgan-nu": [103, 49, 1, 50], "fit-yThanhHoa-hacGiao-nam": [103, 73, 1.14, 53], "fit-yThanhHoa-hacGiao-nu": [105, 61, 1.07, 50], "fit-yThanhHoa-miAnh-nam": [95, 64, 1.07, 53], "fit-yThanhHoa-miAnh-nu": [99, 42, 1, 50], "fit-yThanhHoa-minhDuc-nam": [102, 69, 1.11, 53], "fit-yThanhHoa-minhDuc-nu": [103, 48, 1, 50], "fit-yThanhHoa-nam": [101, 65, 1.08, 53], "fit-yThanhHoa-nguThi-nam": [102, 73, 1.14, 53], "fit-yThanhHoa-nguThi-nu": [105, 60, 1.06, 50], "fit-yThanhHoa-nu": [101, 45, 1, 50], "fit-yThanhHoa-thaiHu-nam": [103, 63, 1.07, 53], "fit-yThanhHoa-thaiHu-nu": [103, 46, 1, 50], "fit-yThanhHoa-thanhTruc-nam": [98, 69, 1.11, 53], "fit-yThanhHoa-thanhTruc-nu": [101, 47, 1, 50], "fit-yThanhHoa-thienCo-nam": [97, 61, 1.05, 53], "fit-yThanhHoa-thienCo-nu": [99, 45, 1, 50], "fit-yThanhHoa-tinhLien-nam": [104, 67, 1.09, 53], "fit-yThanhHoa-tinhLien-nu": [105, 51, 1.01, 50], "fit-yThanhHoa-tuLa-nam": [101, 65, 1.08, 53], "fit-yThanhHoa-tuLa-nu": [101, 49, 1, 50], "fit-yThanhHoa-uMinh-nam": [97, 66, 1.09, 53], "fit-yThanhHoa-uMinh-nu": [101, 47, 1, 50], "fit-yThanhHoa-vanCo-nam": [96, 67, 1.09, 53], "fit-yThanhHoa-vanCo-nu": [101, 48, 1, 50], "fit-yThanhHoa-viemHoang-nam": [98, 69, 1.11, 53], "fit-yThanhHoa-viemHoang-nu": [101, 49, 1, 50], "fit-yThanhHoang-bangTam-nam": [93, 67, 1.09, 53], "fit-yThanhHoang-bangTam-nu": [97, 52, 1.01, 51], "fit-yThanhHoang-batCuc-nam": [95, 64, 1.07, 53], "fit-yThanhHoang-batCuc-nu": [95, 50, 1, 51], "fit-yThanhHoang-biNgan-nam": [95, 65, 1.08, 53], "fit-yThanhHoang-biNgan-nu": [96, 53, 1.01, 51], "fit-yThanhHoang-hacGiao-nam": [97, 70, 1.12, 53], "fit-yThanhHoang-hacGiao-nu": [103, 52, 1.01, 50], "fit-yThanhHoang-miAnh-nam": [95, 66, 1.09, 53], "fit-yThanhHoang-miAnh-nu": [96, 51, 1.01, 50], "fit-yThanhHoang-minhDuc-nam": [94, 71, 1.12, 53], "fit-yThanhHoang-minhDuc-nu": [97, 54, 1.02, 51], "fit-yThanhHoang-nam": [95, 66, 1.09, 53], "fit-yThanhHoang-nguThi-nam": [96, 69, 1.11, 53], "fit-yThanhHoang-nguThi-nu": [100, 53, 1.02, 50], "fit-yThanhHoang-nu": [99, 50, 1, 50], "fit-yThanhHoang-thaiHu-nam": [99, 65, 1.08, 53], "fit-yThanhHoang-thaiHu-nu": [97, 50, 1, 50], "fit-yThanhHoang-thanhTruc-nam": [91, 53, 1.01, 51], "fit-yThanhHoang-thanhTruc-nu": [96, 49, 1, 50], "fit-yThanhHoang-thienCo-nam": [94, 63, 1.07, 53], "fit-yThanhHoang-thienCo-nu": [97, 50, 1, 50], "fit-yThanhHoang-tinhLien-nam": [102, 65, 1.08, 53], "fit-yThanhHoang-tinhLien-nu": [100, 53, 1.01, 51], "fit-yThanhHoang-tuLa-nam": [96, 66, 1.09, 53], "fit-yThanhHoang-tuLa-nu": [98, 51, 1.01, 50], "fit-yThanhHoang-uMinh-nam": [95, 67, 1.09, 53], "fit-yThanhHoang-uMinh-nu": [98, 49, 1, 51], "fit-yThanhHoang-vanCo-nam": [94, 67, 1.09, 53], "fit-yThanhHoang-vanCo-nu": [95, 53, 1.01, 51], "fit-yThanhHoang-viemHoang-nam": [95, 63, 1.07, 53], "fit-yThanhHoang-viemHoang-nu": [96, 55, 1.02, 51], "fit-yThanhLoan-bangTam-nam": [83, 52, 1, 52], "fit-yThanhLoan-bangTam-nu": [95, 67, 1.1, 52], "fit-yThanhLoan-biNgan-nam": [79, 53, 1.01, 52], "fit-yThanhLoan-biNgan-nu": [96, 64, 1.08, 52], "fit-yThanhLoan-hacGiao-nam": [94, 83, 1.23, 53], "fit-yThanhLoan-hacGiao-nu": [98, 74, 1.15, 53], "fit-yThanhLoan-miAnh-nam": [75, 53, 1.01, 52], "fit-yThanhLoan-miAnh-nu": [91, 62, 1.07, 51], "fit-yThanhLoan-minhDuc-nam": [85, 68, 1.1, 53], "fit-yThanhLoan-minhDuc-nu": [99, 64, 1.07, 53], "fit-yThanhLoan-nam": [81, 66, 1.09, 53], "fit-yThanhLoan-nu": [94, 61, 1.05, 53], "fit-yThanhLoan-thaiHu-nam": [85, 52, 1, 52], "fit-yThanhLoan-thaiHu-nu": [95, 67, 1.1, 52], "fit-yThanhLoan-thanhTruc-nam": [84, 53, 1.01, 51], "fit-yThanhLoan-thanhTruc-nu": [97, 64, 1.07, 53], "fit-yThanhLoan-thienCo-nam": [89, 56, 1.02, 52], "fit-yThanhLoan-thienCo-nu": [98, 66, 1.09, 52], "fit-yThanhLoan-tinhLien-nam": [85, 58, 1.04, 52], "fit-yThanhLoan-tinhLien-nu": [100, 69, 1.12, 52], "fit-yThanhLoan-tuLa-nam": [81, 56, 1.02, 52], "fit-yThanhLoan-tuLa-nu": [98, 68, 1.11, 52], "fit-yThanhLoan-uMinh-nam": [79, 52, 1, 52], "fit-yThanhLoan-uMinh-nu": [98, 68, 1.11, 52], "fit-yThanhLoan-vanCo-nam": [77, 52, 1, 52], "fit-yThanhLoan-vanCo-nu": [94, 64, 1.08, 52], "fit-yThanhLoan-viemHoang-nam": [76, 54, 1.01, 52], "fit-yThanhLoan-viemHoang-nu": [94, 66, 1.09, 52], "fit-yThienLiet-hacGiao-nam": [94, 70, 1.12, 53], "fit-yThienLiet-hacGiao-nu": [102, 67, 1.11, 51], "fit-yThienLiet-minhDuc-nam": [93, 70, 1.12, 53], "fit-yThienLiet-minhDuc-nu": [99, 57, 1.04, 51], "fit-yThienLiet-nam": [91, 68, 1.1, 53], "fit-yThienLiet-nu": [100, 59, 1.05, 51], "fit-yThienLiet-thanhTruc-nam": [85, 72, 1.13, 53], "fit-yThienLiet-thanhTruc-nu": [98, 58, 1.04, 51], "fit-yTieuPham-bangTam-nam": [77, 53, 1.01, 52], "fit-yTieuPham-biNgan-nam": [80, 65, 1.09, 51], "fit-yTieuPham-hacGiao-nam": [85, 55, 1.02, 51], "fit-yTieuPham-miAnh-nam": [76, 65, 1.09, 51], "fit-yTieuPham-minhDuc-nam": [85, 66, 1.09, 53], "fit-yTieuPham-nam": [80, 69, 1.11, 53], "fit-yTieuPham-thaiHu-nam": [85, 56, 1.02, 52], "fit-yTieuPham-thanhTruc-nam": [87, 70, 1.12, 53], "fit-yTieuPham-thienCo-nam": [77, 68, 1.11, 51], "fit-yTieuPham-tinhLien-nam": [80, 63, 1.08, 51], "fit-yTieuPham-tuLa-nam": [80, 52, 1, 52], "fit-yTieuPham-uMinh-nam": [81, 70, 1.13, 51], "fit-yTieuPham-vanCo-nam": [76, 64, 1.09, 51], "fit-yTieuPham-viemHoang-nam": [73, 53, 1.01, 52], "fit-yTinhHa-hacGiao-nam": [97, 82, 1.22, 53], "fit-yTinhHa-hacGiao-nu": [96, 75, 1.18, 50], "fit-yTinhHa-minhDuc-nam": [99, 80, 1.2, 53], "fit-yTinhHa-minhDuc-nu": [96, 71, 1.14, 50], "fit-yTinhHa-nam": [99, 80, 1.2, 53], "fit-yTinhHa-nu": [95, 68, 1.12, 50], "fit-yTinhHa-thanhTruc-nam": [94, 75, 1.16, 53], "fit-yTinhHa-thanhTruc-nu": [96, 63, 1.08, 51], "fit-yTinhHa-tinhLien-nam": [102, 77, 1.17, 53], "fit-yTinhHa-tinhLien-nu": [96, 58, 1.05, 50], "fit-yTongMon-bangTam-nam": [85, 61, 1.06, 52], "fit-yTongMon-bangTam-nu": [95, 62, 1.06, 52], "fit-yTongMon-biNgan-nam": [86, 57, 1.03, 52], "fit-yTongMon-biNgan-nu": [89, 58, 1.04, 51], "fit-yTongMon-hacGiao-nam": [91, 62, 1.07, 51], "fit-yTongMon-hacGiao-nu": [102, 63, 1.08, 50], "fit-yTongMon-miAnh-nam": [87, 55, 1.02, 52], "fit-yTongMon-miAnh-nu": [90, 57, 1.04, 51], "fit-yTongMon-minhDuc-nam": [87, 54, 1.02, 51], "fit-yTongMon-minhDuc-nu": [97, 55, 1.03, 50], "fit-yTongMon-nam": [87, 74, 1.15, 53], "fit-yTongMon-nu": [89, 57, 1.04, 50], "fit-yTongMon-thaiHu-nam": [85, 57, 1.03, 52], "fit-yTongMon-thaiHu-nu": [89, 58, 1.04, 51], "fit-yTongMon-thanhTruc-nam": [85, 52, 1.01, 51], "fit-yTongMon-thanhTruc-nu": [94, 56, 1.04, 50], "fit-yTongMon-thienCo-nam": [85, 57, 1.03, 52], "fit-yTongMon-thienCo-nu": [89, 56, 1.03, 51], "fit-yTongMon-tinhLien-nam": [90, 71, 1.14, 51], "fit-yTongMon-tinhLien-nu": [93, 58, 1.04, 51], "fit-yTongMon-tuLa-nam": [90, 60, 1.05, 52], "fit-yTongMon-tuLa-nu": [89, 61, 1.06, 52], "fit-yTongMon-uMinh-nam": [88, 69, 1.12, 51], "fit-yTongMon-uMinh-nu": [89, 61, 1.06, 51], "fit-yTongMon-vanCo-nam": [85, 60, 1.05, 52], "fit-yTongMon-vanCo-nu": [93, 65, 1.09, 52], "fit-yTongMon-viemHoang-nam": [87, 60, 1.05, 52], "fit-yTongMon-viemHoang-nu": [88, 56, 1.03, 51], "fit-yTranBao-hacGiao-nam": [98, 73, 1.14, 53], "fit-yTranBao-hacGiao-nu": [102, 73, 1.16, 50], "fit-yTranBao-minhDuc-nam": [92, 71, 1.12, 53], "fit-yTranBao-minhDuc-nu": [94, 54, 1.02, 51], "fit-yTranBao-nam": [92, 77, 1.17, 53], "fit-yTranBao-nu": [94, 55, 1.03, 50], "fit-yTranBao-thanhTruc-nam": [90, 75, 1.16, 53], "fit-yTranBao-thanhTruc-nu": [99, 55, 1.03, 50], "fit-yTranYeu-bangTam-nam": [71, 43, 1, 50], "fit-yTranYeu-bangTam-nu": [103, 60, 1.05, 52], "fit-yTranYeu-hacGiao-nam": [81, 61, 1.07, 50], "fit-yTranYeu-hacGiao-nu": [105, 77, 1.18, 52], "fit-yTranYeu-miAnh-nam": [69, 47, 1, 50], "fit-yTranYeu-miAnh-nu": [97, 60, 1.05, 52], "fit-yTranYeu-minhDuc-nam": [71, 47, 1, 50], "fit-yTranYeu-minhDuc-nu": [101, 66, 1.09, 52], "fit-yTranYeu-nam": [77, 45, 1, 50], "fit-yTranYeu-nu": [104, 69, 1.12, 52], "fit-yTranYeu-thaiHu-nu": [78, 50, 1, 53], "fit-yTranYeu-thanhTruc-nam": [75, 41, 1, 50], "fit-yTranYeu-thanhTruc-nu": [97, 65, 1.09, 52], "fit-yTranYeu-tinhLien-nam": [75, 46, 1, 51], "fit-yTranYeu-tuLa-nam": [71, 47, 1, 50], "fit-yTranYeu-uMinh-nam": [73, 45, 1, 50], "fit-yTranYeu-vanCo-nam": [69, 43, 1, 50], "fit-yTranYeu-viemHoang-nu": [98, 67, 1.1, 52], "fit-yTranYeuThienSu-bangTam-nam": [92, 60, 1.05, 52], "fit-yTranYeuThienSu-bangTam-nu": [93, 65, 1.09, 52], "fit-yTranYeuThienSu-biNgan-nam": [87, 61, 1.06, 52], "fit-yTranYeuThienSu-biNgan-nu": [99, 63, 1.07, 52], "fit-yTranYeuThienSu-hacGiao-nam": [95, 86, 1.25, 53], "fit-yTranYeuThienSu-hacGiao-nu": [97, 74, 1.16, 51], "fit-yTranYeuThienSu-miAnh-nam": [89, 58, 1.04, 52], "fit-yTranYeuThienSu-miAnh-nu": [97, 59, 1.04, 52], "fit-yTranYeuThienSu-minhDuc-nam": [89, 54, 1.02, 51], "fit-yTranYeuThienSu-minhDuc-nu": [94, 62, 1.07, 51], "fit-yTranYeuThienSu-nam": [101, 56, 1.04, 50], "fit-yTranYeuThienSu-nu": [96, 53, 1.01, 51], "fit-yTranYeuThienSu-thaiHu-nam": [91, 57, 1.03, 52], "fit-yTranYeuThienSu-thaiHu-nu": [102, 60, 1.05, 52], "fit-yTranYeuThienSu-thanhTruc-nam": [89, 55, 1.02, 51], "fit-yTranYeuThienSu-thanhTruc-nu": [93, 60, 1.06, 51], "fit-yTranYeuThienSu-thienCo-nam": [89, 59, 1.04, 52], "fit-yTranYeuThienSu-thienCo-nu": [97, 63, 1.07, 52], "fit-yTranYeuThienSu-tinhLien-nam": [93, 60, 1.05, 52], "fit-yTranYeuThienSu-tinhLien-nu": [100, 63, 1.07, 52], "fit-yTranYeuThienSu-tuLa-nam": [93, 57, 1.03, 52], "fit-yTranYeuThienSu-tuLa-nu": [98, 62, 1.06, 52], "fit-yTranYeuThienSu-uMinh-nam": [89, 57, 1.03, 52], "fit-yTranYeuThienSu-uMinh-nu": [96, 68, 1.11, 52], "fit-yTranYeuThienSu-vanCo-nam": [89, 57, 1.03, 52], "fit-yTranYeuThienSu-vanCo-nu": [95, 56, 1.03, 51], "fit-yTranYeuThienSu-viemHoang-nam": [92, 58, 1.04, 52], "fit-yTranYeuThienSu-viemHoang-nu": [95, 54, 1.02, 51], "fit-yTranhBa-bangTam-nam": [84, 80, 1.21, 51], "fit-yTranhBa-bangTam-nu": [84, 61, 1.06, 51], "fit-yTranhBa-biNgan-nam": [75, 76, 1.18, 51], "fit-yTranhBa-biNgan-nu": [90, 62, 1.06, 52], "fit-yTranhBa-hacGiao-nam": [88, 81, 1.21, 53], "fit-yTranhBa-hacGiao-nu": [90, 63, 1.08, 50], "fit-yTranhBa-miAnh-nam": [80, 75, 1.17, 51], "fit-yTranhBa-miAnh-nu": [84, 63, 1.07, 52], "fit-yTranhBa-minhDuc-nam": [92, 73, 1.14, 53], "fit-yTranhBa-minhDuc-nu": [89, 58, 1.05, 50], "fit-yTranhBa-nam": [81, 59, 1.05, 51], "fit-yTranhBa-nu": [85, 56, 1.04, 50], "fit-yTranhBa-thaiHu-nam": [82, 77, 1.19, 51], "fit-yTranhBa-thaiHu-nu": [86, 55, 1.02, 51], "fit-yTranhBa-thanhTruc-nam": [89, 77, 1.17, 53], "fit-yTranhBa-thanhTruc-nu": [91, 54, 1.02, 50], "fit-yTranhBa-thienCo-nam": [83, 75, 1.17, 51], "fit-yTranhBa-thienCo-nu": [92, 65, 1.09, 52], "fit-yTranhBa-tinhLien-nam": [84, 73, 1.15, 51], "fit-yTranhBa-tinhLien-nu": [90, 67, 1.1, 52], "fit-yTranhBa-tuLa-nam": [75, 74, 1.16, 51], "fit-yTranhBa-tuLa-nu": [93, 64, 1.09, 51], "fit-yTranhBa-uMinh-nam": [78, 75, 1.17, 51], "fit-yTranhBa-uMinh-nu": [87, 60, 1.06, 51], "fit-yTranhBa-vanCo-nam": [80, 75, 1.17, 51], "fit-yTranhBa-vanCo-nu": [84, 51, 1, 51], "fit-yTranhBa-viemHoang-nam": [77, 63, 1.07, 52], "fit-yTranhBa-viemHoang-nu": [83, 52, 1.01, 51], "fit-yTuTinh-bangTam-nam": [97, 58, 1.03, 53], "fit-yTuTinh-bangTam-nu": [105, 37, 1, 50], "fit-yTuTinh-batCuc-nam": [95, 60, 1.04, 53], "fit-yTuTinh-batCuc-nu": [99, 36, 1, 50], "fit-yTuTinh-biNgan-nam": [90, 59, 1.04, 53], "fit-yTuTinh-biNgan-nu": [103, 39, 1, 50], "fit-yTuTinh-hacGiao-nam": [97, 74, 1.15, 53], "fit-yTuTinh-hacGiao-nu": [104, 62, 1.08, 50], "fit-yTuTinh-miAnh-nam": [94, 59, 1.04, 53], "fit-yTuTinh-miAnh-nu": [102, 41, 1, 50], "fit-yTuTinh-minhDuc-nam": [103, 62, 1.06, 53], "fit-yTuTinh-minhDuc-nu": [107, 37, 1, 50], "fit-yTuTinh-nam": [102, 59, 1.04, 53], "fit-yTuTinh-nguThi-nam": [104, 75, 1.16, 53], "fit-yTuTinh-nguThi-nu": [99, 43, 1, 50], "fit-yTuTinh-nu": [107, 41, 1, 50], "fit-yTuTinh-thaiHu-nam": [101, 60, 1.04, 53], "fit-yTuTinh-thaiHu-nu": [99, 40, 1, 50], "fit-yTuTinh-thanhTruc-nam": [99, 61, 1.05, 53], "fit-yTuTinh-thanhTruc-nu": [101, 40, 1, 50], "fit-yTuTinh-thienCo-nam": [96, 59, 1.04, 53], "fit-yTuTinh-thienCo-nu": [103, 39, 1, 50], "fit-yTuTinh-tinhLien-nam": [99, 56, 1.02, 53], "fit-yTuTinh-tinhLien-nu": [107, 44, 1, 50], "fit-yTuTinh-tuLa-nam": [99, 52, 1, 53], "fit-yTuTinh-tuLa-nu": [99, 39, 1, 50], "fit-yTuTinh-uMinh-nam": [98, 65, 1.08, 53], "fit-yTuTinh-uMinh-nu": [105, 45, 1, 50], "fit-yTuTinh-vanCo-nam": [99, 58, 1.03, 53], "fit-yTuTinh-vanCo-nu": [103, 39, 1, 50], "fit-yTuTinh-viemHoang-nam": [96, 59, 1.04, 53], "fit-yTuTinh-viemHoang-nu": [99, 37, 1, 50], "fit-yTuyetKy-bangTam-nu": [95, 54, 1.02, 51], "fit-yTuyetKy-biNgan-nu": [95, 58, 1.04, 51], "fit-yTuyetKy-hacGiao-nu": [102, 59, 1.04, 53], "fit-yTuyetKy-miAnh-nu": [98, 61, 1.06, 52], "fit-yTuyetKy-minhDuc-nu": [99, 58, 1.05, 50], "fit-yTuyetKy-nu": [102, 56, 1.04, 50], "fit-yTuyetKy-thaiHu-nu": [100, 61, 1.06, 52], "fit-yTuyetKy-thanhTruc-nu": [95, 56, 1.04, 50], "fit-yTuyetKy-thienCo-nu": [98, 61, 1.06, 52], "fit-yTuyetKy-tuLa-nu": [104, 62, 1.06, 52], "fit-yTuyetKy-uMinh-nu": [95, 60, 1.05, 52], "fit-yTuyetKy-vanCo-nu": [97, 60, 1.05, 52], "fit-yTuyetKy-viemHoang-nu": [98, 65, 1.09, 52], "fit-yUyenUong-bangTam-nam": [97, 72, 1.13, 53], "fit-yUyenUong-bangTam-nu": [103, 52, 1.01, 50], "fit-yUyenUong-batCuc-nam": [95, 68, 1.1, 53], "fit-yUyenUong-batCuc-nu": [101, 54, 1.02, 50], "fit-yUyenUong-biNgan-nam": [98, 69, 1.11, 53], "fit-yUyenUong-biNgan-nu": [99, 57, 1.04, 51], "fit-yUyenUong-hacGiao-nam": [99, 70, 1.12, 53], "fit-yUyenUong-hacGiao-nu": [104, 57, 1.04, 50], "fit-yUyenUong-miAnh-nam": [95, 71, 1.12, 53], "fit-yUyenUong-miAnh-nu": [104, 57, 1.04, 50], "fit-yUyenUong-minhDuc-nam": [103, 68, 1.1, 53], "fit-yUyenUong-minhDuc-nu": [110, 58, 1.05, 50], "fit-yUyenUong-nam": [102, 56, 1.04, 50], "fit-yUyenUong-nguThi-nam": [101, 74, 1.15, 53], "fit-yUyenUong-nguThi-nu": [107, 59, 1.06, 50], "fit-yUyenUong-nu": [103, 51, 1, 51], "fit-yUyenUong-thaiHu-nam": [101, 69, 1.11, 53], "fit-yUyenUong-thaiHu-nu": [105, 54, 1.02, 50], "fit-yUyenUong-thanhTruc-nam": [98, 65, 1.08, 53], "fit-yUyenUong-thanhTruc-nu": [100, 53, 1.02, 50], "fit-yUyenUong-thienCo-nam": [95, 63, 1.07, 53], "fit-yUyenUong-thienCo-nu": [98, 59, 1.04, 53], "fit-yUyenUong-tinhLien-nam": [103, 66, 1.09, 53], "fit-yUyenUong-tinhLien-nu": [101, 51, 1, 51], "fit-yUyenUong-tuLa-nam": [103, 57, 1.04, 50], "fit-yUyenUong-tuLa-nu": [100, 59, 1.06, 50], "fit-yUyenUong-uMinh-nam": [103, 66, 1.09, 53], "fit-yUyenUong-uMinh-nu": [99, 50, 1, 51], "fit-yUyenUong-vanCo-nam": [97, 66, 1.09, 53], "fit-yUyenUong-vanCo-nu": [101, 56, 1.04, 50], "fit-yUyenUong-viemHoang-nam": [101, 57, 1.04, 50], "fit-yUyenUong-viemHoang-nu": [102, 56, 1.04, 50], "fit-yVanThu-bangTam-nam": [86, 57, 1.03, 52], "fit-yVanThu-bangTam-nu": [98, 59, 1.04, 52], "fit-yVanThu-biNgan-nam": [81, 59, 1.04, 52], "fit-yVanThu-biNgan-nu": [94, 57, 1.03, 52], "fit-yVanThu-hacGiao-nam": [90, 57, 1.04, 51], "fit-yVanThu-hacGiao-nu": [96, 75, 1.17, 51], "fit-yVanThu-miAnh-nam": [82, 59, 1.04, 52], "fit-yVanThu-miAnh-nu": [94, 57, 1.03, 52], "fit-yVanThu-minhDuc-nam": [92, 75, 1.16, 53], "fit-yVanThu-minhDuc-nu": [101, 53, 1.02, 50], "fit-yVanThu-nam": [90, 69, 1.11, 53], "fit-yVanThu-nu": [97, 55, 1.03, 50], "fit-yVanThu-thaiHu-nam": [89, 59, 1.04, 52], "fit-yVanThu-thaiHu-nu": [99, 60, 1.05, 52], "fit-yVanThu-thanhTruc-nam": [83, 61, 1.06, 51], "fit-yVanThu-thanhTruc-nu": [96, 57, 1.04, 50], "fit-yVanThu-thienCo-nam": [81, 63, 1.07, 52], "fit-yVanThu-thienCo-nu": [97, 57, 1.03, 52], "fit-yVanThu-tinhLien-nam": [86, 59, 1.04, 52], "fit-yVanThu-tinhLien-nu": [96, 57, 1.03, 52], "fit-yVanThu-tuLa-nam": [87, 62, 1.06, 52], "fit-yVanThu-tuLa-nu": [91, 63, 1.07, 52], "fit-yVanThu-uMinh-nam": [87, 60, 1.05, 52], "fit-yVanThu-uMinh-nu": [94, 59, 1.04, 52], "fit-yVanThu-vanCo-nam": [82, 59, 1.04, 52], "fit-yVanThu-vanCo-nu": [97, 55, 1.02, 52], "fit-yVanThu-viemHoang-nam": [83, 60, 1.05, 52], "fit-yVanThu-viemHoang-nu": [96, 55, 1.02, 52], "fit-yVipKimNgoc-hacGiao-nam": [97, 57, 1.04, 51], "fit-yVipKimNgoc-hacGiao-nu": [103, 74, 1.17, 50], "fit-yVipKimNgoc-minhDuc-nam": [94, 69, 1.11, 53], "fit-yVipKimNgoc-minhDuc-nu": [99, 57, 1.04, 50], "fit-yVipKimNgoc-nam": [91, 53, 1.01, 51], "fit-yVipKimNgoc-nu": [98, 59, 1.06, 50], "fit-yVipKimNgoc-thanhTruc-nam": [90, 51, 1, 51], "fit-yVipKimNgoc-thanhTruc-nu": [99, 61, 1.07, 50], "fit-yVipVanBao-hacGiao-nam": [98, 77, 1.19, 50], "fit-yVipVanBao-hacGiao-nu": [101, 78, 1.19, 52], "fit-yVipVanBao-minhDuc-nam": [97, 63, 1.08, 50], "fit-yVipVanBao-minhDuc-nu": [101, 73, 1.15, 52], "fit-yVipVanBao-nam": [94, 63, 1.08, 50], "fit-yVipVanBao-nu": [97, 71, 1.13, 52], "fit-yVipVanBao-thanhTruc-nam": [97, 63, 1.08, 50], "fit-yVipVanBao-thanhTruc-nu": [97, 71, 1.13, 52], "fit-yVuongLam-bangTam-nam": [81, 57, 1.03, 52], "fit-yVuongLam-biNgan-nam": [78, 71, 1.14, 51], "fit-yVuongLam-hacGiao-nam": [94, 73, 1.14, 53], "fit-yVuongLam-miAnh-nam": [81, 56, 1.02, 52], "fit-yVuongLam-minhDuc-nam": [90, 71, 1.12, 53], "fit-yVuongLam-nam": [89, 72, 1.13, 53], "fit-yVuongLam-thaiHu-nam": [81, 57, 1.03, 52], "fit-yVuongLam-thanhTruc-nam": [83, 70, 1.12, 53], "fit-yVuongLam-thienCo-nam": [82, 65, 1.09, 51], "fit-yVuongLam-tinhLien-nam": [90, 67, 1.11, 51], "fit-yVuongLam-tuLa-nam": [87, 68, 1.11, 51], "fit-yVuongLam-uMinh-nam": [87, 73, 1.15, 51], "fit-yVuongLam-vanCo-nam": [93, 69, 1.12, 51], "fit-yVuongLam-viemHoang-nam": [84, 69, 1.12, 51], "hacGiao-nam": [99, 51, 1, 51], "hacGiao-nam-r2": [98, 52, 1.01, 51], "hacGiao-nam-r4": [99, 57, 1.04, 51], "hacGiao-nam-r6": [97, 69, 1.12, 51], "hacGiao-nam-r9": [98, 70, 1.13, 51], "hacGiao-nu": [98, 53, 1, 53], "hacGiao-nu-r2": [100, 55, 1.01, 53], "hacGiao-nu-r4": [95, 64, 1.07, 53], "hacGiao-nu-r6": [100, 70, 1.12, 53], "hacGiao-nu-r9": [99, 97, 1.37, 53], "miAnh-nam": [97, 53, 1, 53], "miAnh-nam-r2": [97, 51, 1, 53], "miAnh-nu": [98, 50, 1, 50], "miAnh-nu-r2": [101, 51, 1.01, 50], "miAnh-nu-r4": [96, 70, 1.14, 50], "miAnh-nu-r6": [97, 48, 1, 50], "miAnh-nu-r9": [98, 69, 1.13, 50], "minhDuc-nam": [95, 52, 1, 52], "minhDuc-nam-r2": [97, 53, 1.01, 52], "minhDuc-nam-r4": [101, 62, 1.06, 52], "minhDuc-nam-r6": [99, 49, 1, 52], "minhDuc-nam-r9": [100, 59, 1.04, 52], "minhDuc-nu": [97, 51, 1, 51], "minhDuc-nu-r2": [95, 55, 1.02, 51], "minhDuc-nu-r4": [95, 56, 1.03, 51], "minhDuc-nu-r6": [98, 65, 1.09, 51], "minhDuc-nu-r9": [99, 78, 1.2, 51], "nguThi-nam": [98, 50, 1, 50], "nguThi-nam-r2": [100, 67, 1.11, 50], "nguThi-nam-r4": [98, 57, 1.04, 50], "nguThi-nam-r6": [100, 63, 1.08, 50], "nguThi-nam-r9": [96, 75, 1.18, 50], "nguThi-nu": [99, 51, 1, 51], "nguThi-nu-r2": [103, 53, 1.01, 51], "nguThi-nu-r4": [95, 59, 1.05, 51], "nguThi-nu-r6": [92, 65, 1.09, 51], "thaiAm-nam": [98, 50, 1, 50], "thaiAm-nam-r2": [99, 53, 1.02, 50], "thaiAm-nam-r4": [97, 53, 1.02, 50], "thaiAm-nam-r6": [99, 59, 1.06, 50], "thaiAm-nam-r9": [96, 55, 1.03, 50], "thaiAm-nu": [98, 50, 1, 50], "thaiAm-nu-r2": [97, 51, 1.01, 50], "thaiAm-nu-r4": [99, 54, 1.02, 50], "thaiAm-nu-r6": [98, 54, 1.02, 50], "thaiAm-nu-r9": [97, 58, 1.05, 50], "thaiHu-nam": [99, 51, 1, 51], "thaiHu-nam-r2": [99, 48, 1, 51], "thaiHu-nam-r4": [90, 58, 1.04, 51], "thaiHu-nam-r6": [92, 49, 1, 51], "thaiHu-nam-r9": [92, 54, 1.02, 51], "thaiHu-nu": [98, 52, 1, 52], "thaiHu-nu-r2": [98, 50, 1, 52], "thaiHu-nu-r4": [98, 60, 1.05, 52], "thaiHu-nu-r6": [98, 50, 1, 52], "thaiHu-nu-r9": [97, 51, 1, 52], "thanhTruc-nam": [97, 54, 1, 54], "thanhTruc-nam-r2": [96, 51, 1, 54], "thanhTruc-nam-r4": [101, 56, 1.01, 54], "thanhTruc-nam-r6": [102, 57, 1.02, 54], "thanhTruc-nu": [98, 50, 1, 50], "thanhTruc-nu-r2": [97, 55, 1.03, 50], "thanhTruc-nu-r4": [97, 57, 1.04, 50], "thanhTruc-nu-r6": [97, 69, 1.13, 50], "thanhTruc-nu-r9": [100, 67, 1.11, 50], "thienCo-nam": [96, 50, 1, 50], "thienCo-nam-r2": [98, 52, 1.01, 50], "thienCo-nam-r4": [99, 59, 1.06, 50], "thienCo-nam-r6": [100, 54, 1.02, 50], "thienCo-nam-r9": [99, 53, 1.02, 50], "thienCo-nu": [97, 52, 1, 52], "thienCo-nu-r2": [95, 54, 1.01, 52], "thienCo-nu-r4": [95, 60, 1.05, 52], "thienCo-nu-r6": [99, 57, 1.03, 52], "thienCo-nu-r9": [96, 55, 1.02, 52], "tinhLien-nam": [98, 52, 1, 52], "tinhLien-nam-r2": [101, 49, 1, 52], "tinhLien-nam-r4": [98, 53, 1.01, 52], "tinhLien-nam-r6": [100, 50, 1, 52], "tinhLien-nam-r9": [96, 46, 1, 52], "tinhLien-nu": [96, 52, 1, 52], "tinhLien-nu-r2": [96, 49, 1, 52], "tinhLien-nu-r4": [103, 59, 1.04, 52], "tinhLien-nu-r6": [104, 64, 1.08, 52], "tinhLien-nu-r9": [100, 49, 1, 52], "tuLa-ma-nam-t1": [96, 57, 1, 57], "tuLa-ma-nam-t2": [96, 68, 1.07, 57], "tuLa-ma-nu-t1": [99, 52, 1, 52], "tuLa-ma-nu-t2": [120, 69, 1.12, 52], "tuLa-nam": [98, 53, 1, 53], "tuLa-nam-r2": [94, 53, 1, 53], "tuLa-nam-r6": [98, 49, 1, 53], "tuLa-nam-r9": [92, 49, 1, 53], "tuLa-nu": [99, 51, 1, 51], "tuLa-nu-r2": [96, 53, 1.01, 51], "tuLa-nu-r4": [84, 57, 1.04, 51], "tuLa-nu-r6": [107, 49, 1, 51], "tuLa-nu-r9": [98, 58, 1.04, 51], "uMinh-nam": [98, 50, 1, 50], "uMinh-nam-r2": [101, 47, 1, 50], "uMinh-nam-r4": [91, 58, 1.05, 50], "uMinh-nam-r6": [103, 63, 1.08, 50], "uMinh-nam-r9": [98, 63, 1.08, 50], "uMinh-nu": [98, 59, 1, 59], "uMinh-nu-r2": [96, 55, 1, 59], "uMinh-nu-r4": [98, 75, 1.11, 59], "uMinh-nu-r6": [95, 52, 1, 59], "uMinh-nu-r9": [96, 67, 1.05, 59], "vanCo-nam": [98, 50, 1, 50], "vanCo-nam-r2": [98, 55, 1.03, 50], "vanCo-nam-r4": [94, 61, 1.07, 50], "vanCo-nam-r6": [100, 68, 1.12, 50], "vanCo-nam-r9": [97, 55, 1.03, 50], "vanCo-nu": [99, 54, 1, 54], "vanCo-nu-r2": [98, 55, 1.01, 54], "vanCo-nu-r4": [98, 55, 1.01, 54], "vanCo-nu-r6": [98, 62, 1.05, 54], "vanCo-nu-r9": [99, 53, 1, 54], "viemHoang-nam": [97, 54, 1, 54], "viemHoang-nam-r2": [95, 64, 1.07, 54], "viemHoang-nam-r6": [95, 64, 1.07, 54], "viemHoang-nu": [97, 54, 1, 54], "viemHoang-nu-r2": [97, 52, 1, 54], "viemHoang-nu-r4": [98, 67, 1.09, 54], "viemHoang-nu-r6": [99, 52, 1, 54], "viemHoang-nu-r9": [99, 64, 1.07, 54] };
function je(e3, t2, n2, r2 = false, c2 = 0) {
  if (!e3.startsWith(`char/`)) return null;
  let l2 = e3.replace(/^char\//, `idle/`), u2 = o(l2) ? l2 : ``, d2 = u2 || e3.replace(/^char\//, `anim/`);
  if (!o(d2)) return null;
  let f2 = e3.startsWith(`char/fit-`) ? 2.1 : 1.7;
  if (t2 * devicePixelRatio > C.h * f2) return null;
  let p2 = i(d2) && t2 * Math.max(2, devicePixelRatio) <= C.h * 0.5 * f2, m2 = p2 ? 0.5 : 1, h2 = u2 ? b.down + c2 % 4 : S.walk.down + 1, g2 = { x: h2 % 4 * x.w + (x.w - C.w) / 2, y: Math.floor(h2 / 4) * x.h + x.h - C.h, w: C.w, h: C.h }, _2 = { x: g2.x * m2, y: g2.y * m2, w: g2.w * m2, h: g2.h * m2 }, v2 = n2 < 0.7, y2 = v2 ? Ae[d2.split(`/`)[1] ?? ``] ?? null : null, ee2 = y2 && m2 !== 1 ? [y2[0] * m2, y2[1] * m2, y2[2], y2[3] * m2] : y2, te2 = ge(t2) || (r2 ? Math.ceil(t2 * Math.max(2, devicePixelRatio) / 32) * 32 : 0);
  return te2 ? { img: we(s(a(p2 ? `${d2}.s` : d2)), _2, n2, v2, te2, ee2 ?? void 0), w: C.w * (t2 / C.h), h: t2 * n2 } : null;
}
var Me = /* @__PURE__ */ new WeakMap();
function Ne(e3, t2) {
  let n2 = Me.get(e3);
  if (!n2) {
    let t3 = /* @__PURE__ */ new Set(), r3 = (e4) => {
      for (let n3 of t3) n3(e4);
    }, i2 = false, a2 = () => {
      i2 || (i2 = true, e3.events.off(Z.Scenes.Events.UPDATE, r3), e3.events.off(Z.Scenes.Events.SHUTDOWN, a2), e3.events.off(Z.Scenes.Events.DESTROY, a2), t3.clear(), Me.delete(e3));
    };
    n2 = { steps: t3, stop: a2 }, Me.set(e3, n2), e3.events.on(Z.Scenes.Events.UPDATE, r3), e3.events.once(Z.Scenes.Events.SHUTDOWN, a2), e3.events.once(Z.Scenes.Events.DESTROY, a2);
  }
  let r2 = n2;
  return r2.steps.add(t2), () => {
    r2.steps.delete(t2), r2.steps.size || r2.stop();
  };
}
function Pe(e3, t2, n2, r2) {
  if (e3.textures.exists(t2)) return;
  let i2 = n2.width, a2 = n2.height, o2 = n2.getContext(`2d`).getImageData(0, 0, i2, a2), s2 = o2.data;
  for (let e4 = 0; e4 < s2.length; e4 += 4) {
    let t3 = e4 / 4 % i2, n3 = Math.floor(e4 / 4 / i2), a3 = s2[e4], o3 = s2[e4 + 1], c3 = s2[e4 + 2], l2 = r2 && Math.abs(t3 - r2.x) < r2.r * 0.76 && n3 > r2.y - r2.r * 0.26 && n3 < r2.y + r2.r * 0.32, u2 = r2 && ((t3 - r2.x) / (r2.r * 0.76)) ** 2 + ((n3 - r2.y) / (r2.r * 0.9)) ** 2 < 1 && a3 > o3 * 1.07 && o3 > c3 * 1.08, d2 = Math.max(0, Math.min(1, ((0.2126 * a3 + 0.7152 * o3 + 0.0722 * c3) / 255 - 0.25) / 0.65));
    s2[e4 + 3] = l2 || u2 ? 0 : s2[e4 + 3] * d2, s2[e4] = a3 + (255 - a3) * 0.72, s2[e4 + 1] = o3 + (255 - o3) * 0.72, s2[e4 + 2] = c3 + (255 - c3) * 0.72;
  }
  let c2 = e3.textures.createCanvas(t2, i2, a2);
  c2.context.putImageData(o2, 0, 0), c2.refresh();
}
var Fe = class {
  left;
  right;
  profile;
  half;
  vertical;
  phase;
  constructor(e3, t2, n2, r2, i2, a2, o2) {
    this.profile = r2, this.half = i2, this.vertical = a2, this.phase = o2, this.left = e3.add.image(i2, i2, n2).setVisible(false), this.right = e3.add.image(i2, i2, n2).setVisible(false), t2.add([this.left, this.right]);
  }
  tick(e3, t2) {
    if (!t2) {
      this.left.setVisible(false), this.right.setVisible(false);
      return;
    }
    let n2 = this.profile.grade, r2 = n2 === 3 ? 4200 : n2 === 2 ? 5200 : 6400, i2 = (((e3 * O / r2 + this.phase) % 1 + 1) % 1 - 0.12) / 0.68, a2 = i2 > 0 && i2 < 1;
    if (this.left.setVisible(a2), this.right.setVisible(a2), !a2) return;
    let o2 = this.left.frame.realWidth, s2 = (-0.12 + i2 * 1.24) * o2, c2 = o2 * 0.085, l2 = Math.sin(i2 * Math.PI) * (n2 === 3 ? 0.82 : n2 === 2 ? 0.68 : 0.48);
    this.left.setPosition(this.half, this.half), this.right.setPosition(this.half, this.half), this.vertical ? (this.left.setCrop(0, s2 - c2, o2, c2).setAlpha(0, 0, l2, l2), this.right.setCrop(0, s2, o2, c2).setAlpha(l2, l2, 0, 0)) : (this.left.setCrop(s2 - c2, 0, c2, o2).setAlpha(0, l2, 0, l2), this.right.setCrop(s2, 0, c2, o2).setAlpha(l2, 0, l2, 0));
  }
  destroy() {
    this.left.destroy(), this.right.destroy();
  }
}, Ie = class {
  sweeps = [];
  unwatch;
  constructor(e3, t2, n2, r2, i2, a2, o2) {
    i2.grade && e3.textures.exists(`${n2}:faceLight`) && this.sweeps.push(new Fe(e3, t2, `${n2}:faceLight`, i2, r2, true, 0)), a2.grade && e3.textures.exists(`${n2}:frameLight`) && this.sweeps.push(new Fe(e3, t2, `${n2}:frameLight`, a2, r2, a2.motif === `moon`, 0.42)), this.sweeps.length && (this.unwatch = Ne(e3, (n3) => {
      let r3 = o2() && !g() && e3.sys.isVisible();
      for (let e4 = t2; r3 && e4; e4 = e4.parentContainer) r3 = e4.active && e4.visible && e4.alpha > 0;
      for (let e4 of this.sweeps) e4.tick(n3, r3);
    }));
  }
  destroy() {
    this.unwatch?.(), this.unwatch = void 0;
    for (let e3 of this.sweeps) e3.destroy();
    this.sweeps = [];
  }
}, Le = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uAtlas;
uniform vec4 uA;
uniform vec4 uB;
uniform float uMix;
uniform vec4 uOpacity;
varying vec2 outTexCoord;
void main(){
  vec4 a=texture2D(uAtlas,uA.xy+outTexCoord*uA.zw);
  vec4 b=texture2D(uAtlas,uB.xy+outTexCoord*uB.zw);
  float alpha=mix(mix(uOpacity.x,uOpacity.y,outTexCoord.x),mix(uOpacity.z,uOpacity.w,outTexCoord.x),1.0-outTexCoord.y);
  gl_FragColor=mix(a,b,uMix)*alpha;
}`, Re = /* @__PURE__ */ new WeakMap();
function ze(e3, t2) {
  let n2 = Re.get(t2);
  if (!n2) {
    let r2 = new Z.GameObjects.Shader(e3, { name: `PortraitContentBlend`, shaderName: `PortraitContentBlend`, fragmentSource: Le }, 0, 0, 1, 1, [`__DEFAULT`]);
    n2 = r2.renderNode, Re.set(t2, n2), r2.destroy();
  }
  return n2;
}
var Be = class extends Z.GameObjects.Image {
  poseState;
  textures;
  textureCoordinateTopLeft = new Z.Math.Vector2(0, 1);
  textureCoordinateTopRight = new Z.Math.Vector2(1, 1);
  textureCoordinateBottomLeft = new Z.Math.Vector2(0, 0);
  textureCoordinateBottomRight = new Z.Math.Vector2(1, 0);
  get blend() {
    return this.poseState.mix;
  }
  constructor(e3, t2, n2, r2, i2, a2) {
    super(e3, r2, i2, n2, 0), this.poseState = { frame: 0, next: 0, mix: 0 }, this.textures = [this.texture], this.setDisplaySize(a2, a2), e3.add.existing(this);
  }
  setupUniforms(e3, t2) {
    let n2 = (e4) => {
      let t3 = this.texture.get(e4);
      return [t3.u0, t3.v1, t3.u1 - t3.u0, t3.v0 - t3.v1];
    }, r2 = t2.camera?.alpha ?? 1;
    e3(`uAtlas`, 0), e3(`uA`, n2(this.poseState.frame)), e3(`uB`, n2(this.poseState.next)), e3(`uMix`, this.poseState.mix), e3(`uOpacity`, [this.alphaTopLeft * r2, this.alphaTopRight * r2, this.alphaBottomLeft * r2, this.alphaBottomRight * r2]);
  }
  renderWebGL(e3, t2, n2, r2) {
    if (!n2.camera) return;
    let i2 = ze(t2.scene, e3);
    if (!i2.programManager.getCurrentProgramSuite()) {
      Z.GameObjects.Image.prototype.renderWebGL.call(t2, e3, t2, n2, r2);
      return;
    }
    n2.camera.addToRenderList(t2), i2.run(n2, t2, r2);
  }
  pose(e3, t2) {
    e3 && (Object.assign(this.poseState, T(e3, t2)), String(this.frame.name) !== String(this.poseState.frame) && this.setFrame(this.poseState.frame));
  }
}, Ve = /* @__PURE__ */ new WeakMap(), He = /* @__PURE__ */ new WeakMap(), Ue = (l ? 12 : 32) << 20, We = l ? 2 : 5, Ge = 0;
function Ke(e3) {
  let t2 = Math.max(128, Math.min(l ? 192 : 384, Math.ceil(e3.side / 64) * 64));
  return { cell: t2, bytes: ((e3.face?.durations?.length ?? 1) + (e3.frame?.durations?.length ?? 1) + 1) * t2 * t2 * 4 };
}
function qe(e3, t2, n2) {
  let r2 = e3.textures, i2 = Ve.get(r2);
  i2 || Ve.set(r2, i2 = /* @__PURE__ */ new Map());
  let a2 = i2.get(t2), { cell: o2, bytes: s2 } = Ke(n2);
  if (!a2) {
    if ([...i2.values()].reduce((e5, t3) => e5 + t3.bytes, 0) + s2 > Ue) return null;
    let e4 = [`bed`, `face`, `frame`].map((e5) => `${t2}:content:${e5}`), c3 = { refs: 0, bytes: s2, ready: Promise.resolve(null) };
    a2 = c3, i2.set(t2, a2);
    let l3 = () => {
      if (i2.get(t2) === c3) {
        for (let t3 of e4) r2.exists(t3) && r2.remove(t3);
        i2.delete(t2);
      }
    };
    c3.ready = (async () => {
      let t3 = await n2.bed(), i3 = n2.face?.frames ? await n2.face.frames() : [n2.face?.still], a3 = n2.frame?.frames ? await n2.frame.frames() : [n2.frame?.still], s3 = { keys: e4, face: i3.length, frame: a3.length, cell: o2 };
      if (!c3.refs) return s3;
      for (let [n3, s4] of [[0, [t3]], [1, i3], [2, a3]]) {
        let t4 = document.createElement(`canvas`), i4 = Math.min(4, s4.length);
        t4.width = i4 * o2, t4.height = Math.ceil(s4.length / i4) * o2;
        let a4 = t4.getContext(`2d`);
        s4.forEach((e5, t5) => {
          e5 && a4.drawImage(e5, t5 % i4 * o2, Math.floor(t5 / i4) * o2, o2, o2);
        });
        let c4 = r2.addImage(e4[n3], t4);
        for (let e5 = 0; e5 < s4.length; e5++) c4.add(e5, 0, e5 % i4 * o2, Math.floor(e5 / i4) * o2, o2, o2);
      }
      return c3.pack = s3, s3;
    })().catch((e5) => {
      throw l3(), e5;
    });
  }
  let c2 = a2;
  c2.refs++;
  let l2 = false;
  return { ready: c2.ready, release() {
    if (!l2 && (l2 = true, c2.refs--, !c2.refs && i2.get(t2) === c2)) {
      i2.delete(t2);
      for (let e4 of c2.pack?.keys ?? []) r2.exists(e4) && r2.remove(e4);
    }
  } };
}
var Je = class {
  order = ++Ge;
  showing = false;
  scene;
  parent;
  poster;
  art;
  key;
  half;
  priority;
  shown;
  unwatch;
  lease;
  suspend = () => this.drop();
  stop = () => this.destroy();
  images = [];
  revision = 0;
  trying = false;
  retry = 0;
  constructor(e3, t2, n2, r2, i2, a2, o2, s2 = 2) {
    this.scene = e3, this.parent = t2, this.poster = n2, this.key = r2, this.half = i2, this.art = a2, this.shown = o2, this.priority = s2, this.lease = null;
    let c2 = He.get(e3.game);
    c2 || He.set(e3.game, c2 = /* @__PURE__ */ new Set()), c2.add(this), this.unwatch = Ne(e3, (e4) => this.tick(e4)), e3.events.on(Z.Scenes.Events.SLEEP, this.suspend), e3.events.on(Z.Scenes.Events.PAUSE, this.suspend), e3.events.once(Z.Scenes.Events.SHUTDOWN, this.stop);
  }
  visible() {
    if (!this.shown() || g() || !this.scene.sys.isVisible() || !this.scene.sys.isActive()) return false;
    for (let e4 = this.parent; e4; e4 = e4.parentContainer) if (!e4.active || !e4.visible || e4.alpha <= 0) return false;
    let e3 = this.poster.getBounds();
    return !(e3.right < 0 || e3.bottom < 0 || e3.left > this.scene.game.scale.width || e3.top > this.scene.game.scale.height);
  }
  tick(e3) {
    let t2 = [...He.get(this.scene.game) ?? []], n2 = /* @__PURE__ */ new Set(), r2 = /* @__PURE__ */ new Set(), i2 = 0;
    for (let e4 of t2.filter((e5) => e5.visible()).sort((e5, t3) => t3.priority - e5.priority || t3.order - e5.order)) {
      let t3 = r2.has(e4.key) ? 0 : Ke(e4.art).bytes;
      n2.size >= We || i2 + t3 > Ue || (n2.add(e4), r2.add(e4.key), i2 += t3);
    }
    for (let e4 of t2) n2.has(e4) || e4.drop();
    if (!n2.has(this)) return;
    if (!this.lease && !this.trying && e3 >= this.retry && (this.retry = e3 + 500, this.lease = qe(this.scene, this.key, this.art), this.lease)) {
      this.trying = true;
      let e4 = ++this.revision;
      this.lease.ready.then((t3) => {
        e4 === this.revision && this.parent.active && (this.trying = false, this.images = [this.scene.add.image(this.half, this.half, t3.keys[0], 0).setDisplaySize(this.art.side, this.art.side), ...t3.keys.slice(1).map((e5) => new Be(this.scene, this.parent, e5, this.half, this.half, this.art.side))], this.parent.add(this.images), this.poster.setVisible(false), this.showing = true);
      }).catch((t3) => {
        e4 === this.revision && (u(t3), this.drop(), this.retry = this.scene.time.now + 5e3);
      });
    }
    if (!this.showing) return;
    let a2 = this.art.face?.durations, o2 = this.art.frame?.durations, s2 = e3 * O;
    this.images[1].pose(a2, s2 + this.order * 193), this.images[2].pose(o2, s2 + this.order * 193 + 930);
  }
  drop() {
    if (this.lease || this.trying || this.images.length) {
      this.revision++, this.trying = false, this.showing = false, this.poster.active && this.poster.setVisible(true);
      for (let e3 of this.images) e3.destroy();
      this.images = [], this.lease?.release(), this.lease = null;
    }
  }
  destroy() {
    this.scene.events.off(Z.Scenes.Events.SLEEP, this.suspend), this.scene.events.off(Z.Scenes.Events.PAUSE, this.suspend), this.scene.events.off(Z.Scenes.Events.SHUTDOWN, this.stop), this.unwatch(), this.drop(), He.get(this.scene.game)?.delete(this);
  }
}, Ye = f, Xe = /* @__PURE__ */ new WeakMap();
function Ze(e3) {
  let t2 = !!e3.motion && !e3.offline && !e3.mob;
  return { face: t2 ? k(y(e3.name), v(e3.name)) : E(), frame: t2 && !e3.noFrame ? E(_(e3.name)) : E() };
}
var Qe = 5, $e = 0.55, et = /* @__PURE__ */ new Map();
function tt(e3) {
  let t2 = et.get(e3);
  return t2 || (t2 = c.has(e3) ? fetch(s(a(`head/${e3}`, `json`)), { mode: `cors`, credentials: `omit` }).then((e4) => e4.ok ? e4.json() : null).then((e4) => {
    let t3 = e4?.char, n2 = t3?.f[0];
    return t3 && n2 && n2[4] >= 45 ? [n2[0] / t3.w, n2[1] / t3.h, n2[2] / t3.h] : null;
  }).catch(() => null) : Promise.resolve(null), et.set(e3, t2)), t2;
}
function nt(e3, t2, n2, r2, i2, a2, o2, s2) {
  let c2 = Math.max(0, n2), l2 = Math.max(0, r2), u2 = Math.min(t2.width, n2 + i2), d2 = Math.min(t2.height, r2 + i2), f2 = s2 / i2;
  u2 > c2 && d2 > l2 && e3.drawImage(t2, c2, l2, u2 - c2, d2 - l2, a2 + (c2 - n2) * f2, o2 + (l2 - r2) * f2, (u2 - c2) * f2, (d2 - l2) * f2);
}
function rt(e3, t2) {
  let n2 = y(e3.name), r2 = e3.noFrame ? void 0 : _(e3.name), i2 = v(e3.name);
  return `pt:${e3.size}|${t2.toFixed(3)}|${n2 ?? ``}|${r2 ?? ``}|${i2 ?? ``}|${e3.sect ?? ``}|${e3.gender ?? ``}|${e3.realm ?? 0}|${e3.ring ?? `none`}|${e3.offline ? `off` : ``}|${e3.mob ?? ``}|${e3.tone ?? ``}|${e3.edge ?? ``}|${e3.bare ? `b` : ``}${e3.under ? `u` : ``}|${e3.bust ?? ``}|${e3.motion ? `motion` : ``}`;
}
var it = 160, at = /* @__PURE__ */ new Map();
function ot(e3) {
  let t2 = at.get(e3);
  if (t2) return t2;
  {
    let t3 = d(e3, it, it).then((e4) => {
      if (!e4) return null;
      let t4 = it, n2 = document.createElement(`canvas`);
      n2.width = n2.height = t4;
      let r2 = n2.getContext(`2d`, { willReadFrequently: true });
      r2.drawImage(e4, 0, 0, t4, t4);
      let i2;
      try {
        i2 = r2.getImageData(0, 0, t4, t4).data;
      } catch {
        return st();
      }
      let a2 = (e5) => i2[e5 * 4 + 3] < 110, o2 = new Uint8Array(25600), s2 = [12880];
      if (!a2(s2[0])) return st();
      o2[s2[0]] = 1;
      let c2 = 0, l2 = 0, u2 = 0, d2 = t4, f2 = t4, p2 = 0, m2 = 0;
      for (; s2.length; ) {
        let e5 = s2.pop(), n3 = e5 % t4, r3 = e5 / t4 | 0;
        if (c2++, l2 += n3, u2 += r3, n3 === 0 || r3 === 0 || n3 === 159 || r3 === 159) return st();
        for (let n4 of [e5 - 1, e5 + 1, e5 - t4, e5 + t4]) !o2[n4] && a2(n4) && (o2[n4] = 1, s2.push(n4));
      }
      for (let e5 = 0; e5 < 25600; e5++) if (i2[e5 * 4 + 3] > 40) {
        let n3 = e5 % t4, r3 = e5 / t4 | 0;
        d2 = Math.min(d2, n3), f2 = Math.min(f2, r3), p2 = Math.max(p2, n3), m2 = Math.max(m2, r3);
      }
      let h2 = l2 / c2, g2 = u2 / c2, _2 = new Uint8Array(25600);
      for (let e5 = 0; e5 < 25600; e5++) _2[e5] = i2[e5 * 4 + 3];
      let v2 = 0, y2 = r2.createImageData(t4, t4);
      for (let e5 = 0; e5 < 25600; e5++) {
        let n3 = e5 % t4, r3 = e5 / t4 | 0;
        (o2[e5] || o2[e5 - 1] || o2[e5 + 1] || o2[e5 - t4] || o2[e5 + t4]) && (y2.data[e5 * 4 + 3] = 255, v2 = Math.max(v2, Math.hypot(n3 - h2, r3 - g2)));
      }
      return r2.clearRect(0, 0, t4, t4), r2.putImageData(y2, 0, 0), { hx: h2 / t4, hy: g2 / t4, r: Math.sqrt(c2 / Math.PI) / t4, rMax: v2 / t4, box: [d2 / t4, f2 / t4, (p2 + 1) / t4, (m2 + 1) / t4], mask: n2, alpha: _2 };
    }).catch(() => st());
    return at.set(e3, t3), t3;
  }
}
function st() {
  let e3 = it, t2 = document.createElement(`canvas`);
  t2.width = t2.height = e3;
  let n2 = t2.getContext(`2d`);
  return n2.beginPath(), n2.arc(e3 / 2, e3 / 2, e3 * 0.41, 0, Math.PI * 2), n2.fill(), { hx: 0.5, hy: 0.5, r: 0.4, rMax: 0.41, box: [0, 0, 1, 1], mask: t2 };
}
var ct = 0.62, lt = 1.25;
async function ut(e3, t2) {
  if (!o(`frame/${e3}`)) return null;
  let n2 = await ot(a(`frame/${e3}`));
  if (!n2) return null;
  let r2 = t2 * ct * Math.min(1, lt / (Math.max(n2.box[2] - n2.box[0], n2.box[3] - n2.box[1]) * (ct / 2 / n2.r))) / (2 * n2.r), i2 = it, s2 = n2.alpha, c2 = [...n2.box];
  if (D(`frame`, e3)) {
    let t3 = (E(e3).grade >= 3 ? A.top : A.regular) / A.cell / 2, n3 = A.path.map((e4) => e4[0]), r3 = A.path.map((e4) => e4[1]);
    c2[0] = Math.min(c2[0], Math.min(...n3) - t3), c2[1] = Math.min(c2[1], Math.min(...r3) - t3), c2[2] = Math.max(c2[2], Math.max(...n3) + t3), c2[3] = Math.max(c2[3], Math.max(...r3) + t3);
  }
  return { ext: { l: (n2.hx - c2[0]) * r2, r: (c2[2] - n2.hx) * r2, t: (n2.hy - c2[1]) * r2, b: (c2[3] - n2.hy) * r2 }, alpha: (e4, t3) => {
    if (!s2) return 0;
    let a2 = Math.round((n2.hx + e4 / r2) * i2), o2 = Math.round((n2.hy + t3 / r2) * i2);
    return a2 < 0 || o2 < 0 || a2 >= i2 || o2 >= i2 ? 0 : s2[o2 * i2 + a2];
  } };
}
var dt = [], ft = 0;
function pt() {
  ft = 0, dt.shift()?.(), dt.length && (ft = requestAnimationFrame(pt));
}
var mt = () => new Promise((e3) => {
  dt.push(e3), ft ||= requestAnimationFrame(pt);
});
async function ht(e3, i2, s2, c2 = false) {
  let l2 = rt(i2, s2) + (c2 ? `:bed` : ``);
  if (e3.textures.exists(l2)) return l2;
  let u2 = i2.size * s2, f2 = Math.ceil(u2 * 2), p2 = f2 / 2, m2 = f2 / 2, g2 = u2 / 2, b2 = i2.mob ? void 0 : y(i2.name), x2 = i2.noFrame || i2.mob ? void 0 : _(i2.name), S2 = i2.mob ? a(ee(i2.mob)) : null, C2 = i2.sect && i2.sect in n ? i2.sect : null, w2 = C2 && i2.gender ? te(C2, i2.gender, i2.realm ?? 0, v(i2.name)) : null, T2 = b2 && o(`avatar/${b2}`) ? `avatar/${b2}` : null, E2 = T2 ? a(T2) : null, O2 = !E2 && (i2.under || i2.bust !== void 0) && w2 && o(w2) ? await tt(w2.slice(5)) : null, k2 = O2 && w2 ? a(r(w2) ? `${w2}.big` : w2) : null, A2 = x2 && o(`frame/${x2}`) ? a(`frame/${x2}`) : null, ne2 = C2 && o(`sect/crest-${C2}`) ? a(`sect/crest-${C2}`) : null, re2 = !A2 && i2.ring === `realm` ? t[h(i2.realm ?? 0)]?.color : void 0, M2 = A2 && i2.under ? await ot(A2) : null, P2 = M2 ? i2.size * ct * Math.min(1, lt / (Math.max(M2.box[2] - M2.box[0], M2.box[3] - M2.box[1]) * (ct / 2 / M2.r))) : i2.size, F2 = i2.bust ?? 1, I2 = Math.max(20, P2 - 8) * 1.6 * F2, L2 = Math.min(I2, 356.4 / Math.max(1, devicePixelRatio)), R2 = !E2 && !k2 && w2 ? je(w2, L2, 0.66, true) : null, ae2 = I2 / L2, oe2 = !S2 && !E2 && !k2 && !R2 && !ne2 ? ie(`person`) : null, [z2, B2, se2, ce2, V2, le2, H2] = await Promise.all([S2 ? Ye(S2) : null, E2 ? d(E2, Math.ceil(Math.max(u2, P2 * s2)), Math.ceil(Math.max(u2, P2 * s2))) : null, R2 ? Promise.resolve(R2.img).then((e4) => e4 ? Ye(e4) : null) : null, !E2 && !k2 && !R2 && ne2 ? Ye(ne2) : null, A2 ? d(A2, M2 ? P2 * s2 / (2 * M2.r) : u2 * 1.9, M2 ? P2 * s2 / (2 * M2.r) : u2 * 1.9) : null, oe2 ? Ye(oe2.url) : null, k2 ? Ye(k2) : null]);
  typeof requestAnimationFrame == `function` && await mt();
  let ue2 = (e4, t2, n2, r2) => {
    if (!H2 || !O2) return false;
    let a2 = H2.width / 3, o2 = H2.height, s3 = Qe * O2[2] * o2 / (i2.under ? 1 : i2.bust ?? 1);
    return e4.imageSmoothingQuality = `high`, nt(e4, H2, O2[0] * a2 - s3 / 2, O2[1] * o2 - $e * s3, s3, t2 - r2, n2 - r2, r2 * 2), true;
  }, de2 = (e4, t2, n2) => {
    if (!c2) {
      if (B2) {
        let r2 = Math.max(t2 * 2 / B2.width, t2 * 2 / B2.height), i3 = B2.width * r2, a2 = B2.height * r2;
        e4.imageSmoothingQuality = `high`, n2 ? e4.drawImage(n2.image, n2.x, n2.y, n2.w, n2.h, p2 - i3 / 2, m2 - a2 / 2, i3, a2) : e4.drawImage(B2, p2 - i3 / 2, m2 - a2 / 2, i3, a2);
      } else if (!ue2(e4, p2, m2, t2)) {
        if (se2 && R2) {
          let r2 = R2.w * s2 * ae2, i3 = R2.h * s2 * ae2;
          e4.drawImage(n2?.image ?? se2, p2 - r2 / 2, m2 - t2 + t2 * 0.04, r2, i3);
        } else if (ce2 && M2) {
          let n3 = t2 * 2 * 0.86;
          e4.drawImage(ce2, p2 - n3 / 2, m2 - n3 / 2, n3, n3);
        }
      }
    }
  }, U2 = Ze(i2), W2, G2 = (t2, n2) => {
    if (c2 || !(B2 || H2 || se2)) return;
    let r2 = (e4) => {
      let r3 = document.createElement(`canvas`);
      r3.width = r3.height = f2;
      let i4 = r3.getContext(`2d`);
      return n2 || (i4.beginPath(), i4.arc(p2, m2, t2, 0, Math.PI * 2), i4.clip()), de2(i4, t2, e4), n2 && (i4.globalCompositeOperation = `destination-in`, i4.drawImage(n2.image, n2.x, n2.y, n2.size, n2.size)), r3;
    }, i3 = r2();
    if (U2.face.grade && Pe(e3, `${l2}:faceLight`, i3, { x: p2, y: m2, r: t2 }), W2) {
      let e4 = D(`avatar`, b2);
      W2.face = { still: i3 }, e4 && o(e4.path) && (W2.face.durations = e4.durations, W2.face.frames = async () => {
        let t3 = await d(a(e4.path), 1024, 768);
        if (!t3) throw Error(`Thiếu ${e4.path}`);
        try {
          return Array.from({ length: 12 }, (e5, n3) => r2({ image: t3, x: n3 % 4 * 256, y: Math.floor(n3 / 4) * 256, w: 256, h: 256 }));
        } finally {
          t3 instanceof ImageBitmap && t3.close();
        }
      });
    }
  }, fe2 = (e4, t2, n2, r2) => {
    if (c2 || !W2) return;
    let i3 = (i4, a2 = 0) => {
      let o2 = document.createElement(`canvas`);
      o2.width = o2.height = f2;
      let c3 = o2.getContext(`2d`);
      return c3.shadowColor = N(0.25), c3.shadowOffsetY = s2, c3.shadowBlur = 1.5 * s2, i4 ? c3.drawImage(i4, a2 % 4 * 320, Math.floor(a2 / 4) * 320, 320, 320, t2, n2, r2, r2) : c3.drawImage(e4, t2, n2, r2, r2), o2;
    };
    W2.frame = { still: i3() };
    let l3 = D(`frame`, x2);
    l3 && o(l3.path) && (W2.frame.durations = l3.durations, W2.frame.frames = async () => {
      let e5 = await d(a(l3.path), 1280, 960);
      if (!e5) throw Error(`Thiếu ${l3.path}`);
      try {
        return Array.from({ length: 12 }, (t3, n3) => i3(e5, n3));
      } finally {
        e5 instanceof ImageBitmap && e5.close();
      }
    });
  };
  if (e3.textures.exists(l2) || !e3.sys?.settings || e3.sys.settings.status >= Z.Scenes.SHUTDOWN) return l2;
  let K2 = e3.textures.createCanvas(l2, f2, f2);
  if (i2.motion && !i2.offline && !i2.mob && !c2) {
    let t2, n2 = async () => {
      let t3 = e3.sys.settings.status < Z.Scenes.SHUTDOWN ? e3 : e3.game.scene.getScenes(true)[0];
      if (!t3) throw Error(`Portrait scene đã dừng`);
      let n3 = await ht(t3, i2, s2, true);
      if (!t3.textures.exists(n3)) throw Error(`Portrait bed đã đóng khi đang tải`);
      let r2 = t3.textures.get(n3), a2 = document.createElement(`canvas`);
      return a2.width = a2.height = f2, a2.getContext(`2d`).drawImage(r2.getSourceImage(), 0, 0), t3.textures.remove(n3), a2;
    };
    W2 = { side: f2, bed: () => t2 ??= n2().catch((e4) => {
      throw t2 = void 0, e4;
    }) }, Xe.set(K2, W2);
  }
  let q2 = K2.context, J2 = (e4) => {
    q2.beginPath(), q2.arc(p2, m2, e4, 0, Math.PI * 2);
  };
  if (M2 && V2) {
    let t2 = P2 * s2 / (2 * M2.r), n2 = p2 - M2.hx * t2, r2 = m2 - M2.hy * t2, a2 = M2.r * t2, o2 = M2.rMax * t2 + 2 * s2, u3 = document.createElement(`canvas`);
    u3.width = u3.height = f2;
    let d2 = u3.getContext(`2d`), h2 = d2.createRadialGradient(p2, m2 - a2 * 0.2, 0, p2, m2, o2);
    h2.addColorStop(0, `#f1ebe4`), h2.addColorStop(0.7, `#ddd2c6`), h2.addColorStop(1, `#c4b6a8`), d2.fillStyle = h2, d2.fillRect(0, 0, f2, f2), de2(d2, a2);
    let g3 = d2.createRadialGradient(p2, m2 - a2 * 0.15, a2 * 0.45, p2, m2, Math.max(a2, o2 * 0.92));
    if (g3.addColorStop(0, `rgba(120,98,84,0)`), g3.addColorStop(1, `rgba(120,98,84,0.42)`), B2 || (d2.fillStyle = g3, d2.fillRect(0, 0, f2, f2)), d2.globalCompositeOperation = `destination-in`, d2.imageSmoothingQuality = `high`, d2.drawImage(M2.mask, n2, r2, t2, t2), q2.drawImage(u3, 0, 0), G2(a2, { image: M2.mask, x: n2, y: r2, size: t2 }), !c2 && U2.frame.grade) {
      let i3 = document.createElement(`canvas`);
      i3.width = i3.height = f2, i3.getContext(`2d`).drawImage(V2, n2, r2, t2, t2), Pe(e3, `${l2}:frameLight`, i3);
    }
    return fe2(V2, n2, r2, t2), c2 || (q2.save(), q2.shadowColor = N(0.25), q2.shadowOffsetY = 1 * s2, q2.shadowBlur = 1.5 * s2, q2.drawImage(V2, n2, r2, t2, t2), q2.restore()), V2 instanceof ImageBitmap && V2.close(), i2.offline && gt(q2, f2), K2.refresh(), l2;
  }
  if (re2) {
    let e4 = Math.min(3, Math.max(2, i2.size * 0.05)) * s2;
    q2.save(), q2.shadowColor = re2, q2.shadowBlur = 8 * s2, q2.strokeStyle = re2, q2.lineWidth = e4, J2(g2 + e4 / 2), q2.stroke(), q2.restore();
  }
  let Y2 = i2.tone === `gold`, pe2 = i2.tone === `navy`, X2 = g2 - 2 * s2, Q2 = X2 - 2 * s2;
  if (i2.bare) {
    X2 = Q2 = g2 - (i2.under ? 0 : Math.max(2, i2.size * 0.028) * s2), i2.under || (q2.save(), q2.shadowColor = N(0.28), q2.shadowBlur = 5 * s2, q2.shadowOffsetY = 2 * s2, q2.fillStyle = `#ffffff`, J2(g2), q2.fill(), q2.restore());
    let e4 = q2.createRadialGradient(p2, m2 - X2 * 0.2, 0, p2, m2, X2);
    e4.addColorStop(0, `#f1ebe4`), e4.addColorStop(0.7, `#ddd2c6`), e4.addColorStop(1, `#c4b6a8`), q2.fillStyle = e4, J2(X2), q2.fill();
  } else {
    q2.save(), q2.fillStyle = Y2 ? `rgba(120,80,0,0.35)` : N(0.3), q2.beginPath(), q2.arc(p2, m2 + 3 * s2, g2 + 1 * s2, 0, Math.PI * 2), q2.fill(), q2.restore(), i2.edge && (q2.fillStyle = i2.edge, J2(g2 + 2 * s2), q2.fill()), q2.fillStyle = Y2 ? j.gold700 : j.navy800, J2(g2 + 1 * s2), q2.fill(), q2.fillStyle = `#ffffff`, J2(g2), q2.fill();
    let e4 = q2.createRadialGradient(p2, m2 - X2 + X2 * 0.64, 0, p2, m2 - X2 + X2 * 0.64, X2 * (Y2 || pe2 ? 1.69 : 1));
    for (let [t2, n2] of Y2 ? [[0, j.gold100], [0.75, j.gold400], [1, j.gold400]] : pe2 ? [[0, `#6f98dc`], [0.8, j.navy900], [1, j.navy900]] : [[0, `#ffffff`], [0.72, j.sky300], [1, j.sky300]]) e4.addColorStop(t2, n2);
    q2.fillStyle = e4, J2(X2), q2.fill();
  }
  if (q2.save(), J2(Q2), q2.clip(), z2) {
    let e4 = i2.size * 1.05 * s2, t2 = z2.width * e4 / z2.height, n2 = e4 * 0.82, r2 = m2 + Q2 - Q2 * 2 * 0.02;
    q2.drawImage(z2, 0, 0, z2.width, z2.height * 0.82, p2 - t2 / 2, r2 - n2, t2, n2);
  } else de2(q2, Q2);
  if (i2.bare && i2.under && !B2) {
    let e4 = q2.createRadialGradient(p2, m2 - Q2 * 0.15, Q2 * 0.45, p2, m2, Q2);
    e4.addColorStop(0, `rgba(120,98,84,0)`), e4.addColorStop(1, `rgba(120,98,84,0.42)`), q2.fillStyle = e4, q2.fillRect(p2 - Q2, m2 - Q2, Q2 * 2, Q2 * 2);
  }
  if (q2.restore(), G2(Q2), ce2) {
    let e4 = X2 * 2 * 0.86;
    q2.save(), q2.shadowColor = N(0.3), q2.shadowOffsetY = 1 * s2, q2.shadowBlur = 1 * s2, q2.drawImage(ce2, p2 - e4 / 2, m2 - e4 / 2, e4, e4), q2.restore();
  }
  if (le2) {
    let e4 = u2 * 0.55;
    q2.save(), q2.globalAlpha = 0.45, q2.drawImage(le2, p2 - e4 / 2, m2 - e4 / 2, e4, e4), q2.restore();
  }
  if (V2) {
    let t2 = u2 * 1.9, n2 = document.createElement(`canvas`);
    n2.width = n2.height = Math.ceil(t2);
    let r2 = n2.getContext(`2d`);
    r2.drawImage(V2, 0, 0, t2, t2), V2 instanceof ImageBitmap && V2.close(), r2.globalCompositeOperation = `destination-in`;
    let i3 = r2.createRadialGradient(t2 / 2, t2 / 2, 0, t2 / 2, t2 / 2, t2 / 2);
    if (i3.addColorStop(0, `rgba(0,0,0,0)`), i3.addColorStop(0.44, `rgba(0,0,0,0)`), i3.addColorStop(0.47, `#000`), i3.addColorStop(1, `#000`), r2.fillStyle = i3, r2.fillRect(0, 0, t2, t2), !c2 && U2.frame.grade) {
      let r3 = document.createElement(`canvas`);
      r3.width = r3.height = f2, r3.getContext(`2d`).drawImage(n2, p2 - t2 / 2, m2 - t2 / 2), Pe(e3, `${l2}:frameLight`, r3);
    }
    fe2(n2, p2 - t2 / 2, m2 - t2 / 2, t2), c2 || (q2.save(), q2.shadowColor = N(0.25), q2.shadowOffsetY = 1 * s2, q2.shadowBlur = 1 * s2, q2.drawImage(n2, p2 - t2 / 2, m2 - t2 / 2), q2.restore());
  }
  return i2.offline && gt(q2, f2), K2.refresh(), l2;
}
function gt(e3, t2) {
  let n2 = e3.getImageData(0, 0, t2, t2), r2 = n2.data;
  for (let e4 = 0; e4 < r2.length; e4 += 4) {
    let t3 = 0.2126 * r2[e4] + 0.7152 * r2[e4 + 1] + 0.0722 * r2[e4 + 2];
    r2[e4] = r2[e4 + 1] = r2[e4 + 2] = t3;
  }
  e3.putImageData(n2, 0, 0);
}
var _t = class extends M {
  im;
  want = ``;
  revision = 0;
  heldTextures = [];
  pending = [];
  lights;
  content;
  ready = Promise.resolve();
  spec;
  constructor(e3, t2, n2) {
    super(e3, { ...t2, w: n2.size, h: n2.size }), this.spec = n2, this.im = this.scene.add.image(0, 0, `__WHITE`).setVisible(false), this.c.add(this.im), this.c.once(Z.GameObjects.Events.DESTROY, () => {
      this.revision++, this.lights?.destroy(), this.lights = void 0, this.content?.destroy(), this.content = void 0;
      for (let e4 of [...this.heldTextures, ...this.pending]) p(this.scene.textures, e4);
      this.heldTextures = [], this.pending = [];
    }), this.paint();
  }
  set(e3) {
    this.spec = e3, this.paint();
  }
  paint() {
    super.paint();
    let e3 = this.spec.size * this.k / 2;
    this.im.setPosition(e3, e3);
    let t2 = rt(this.spec, this.k);
    if (t2 === this.want) return;
    this.want = t2;
    let n2 = ++this.revision, r2 = Ze(this.spec), i2 = this.scene.textures, a2 = [t2, ...r2.face.grade ? [`${t2}:faceLight`] : [], ...r2.frame.grade ? [`${t2}:frameLight`] : []];
    for (let e4 of a2) m(i2, e4);
    for (let e4 of this.pending) p(i2, e4);
    this.pending = a2, this.ready = ht(this.scene, this.spec, this.k).then((t3) => {
      if (n2 !== this.revision || !this.im.active) {
        for (let e4 of a2) m(i2, e4), p(i2, e4);
        return;
      }
      this.lights?.destroy(), this.content?.destroy(), this.content = void 0, this.im.setTexture(t3).setPosition(e3, e3).setAlpha(this.spec.offline && !this.spec.bare ? 0.62 : 1).setVisible(true);
      for (let e4 of this.heldTextures) p(i2, e4);
      this.heldTextures = a2, this.pending = [], this.lights = new Ie(this.scene, this.c, t3, e3, r2.face, r2.frame, () => this.c.active && !this.culled && !!this.spec.motion && !this.spec.offline && !this.content?.showing);
      let o2 = Xe.get(i2.get(t3));
      o2 && (o2.face?.frames || o2.frame?.frames) && (this.content = new Je(this.scene, this.c, this.im, t3, e3, o2, () => this.c.active && !this.culled && !!this.spec.motion && !this.spec.offline, this.spec.motionPriority ?? (this.spec.under ? 2 : 3)));
    }).catch((e4) => {
      if (n2 === this.revision) {
        for (let e5 of this.pending) p(i2, e5);
        this.pending = [];
      }
      for (let e5 of a2) m(i2, e5), p(i2, e5);
      throw e4;
    });
  }
};
export { le as S, V as _, Q as a, pe as b, W as c, J as d, I as f, Y as g, se as h, Ce as i, K as l, B as m, ut as n, de as o, ce as p, Ae as r, X as s, _t as t, ue as u, U as v, H as x, q as y };
