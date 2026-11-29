// Thiên Kiếp Lục — src/game/ui/pop.v2.js
const __vite__mapDeps = () => [];
import { r as e } from "../core/rolldownRuntime.js";
import { r as t, t as n } from "../core/dist.js";
import { u as r } from "../core/notices.js";
import { t as i } from "../core/preloadHelper.js";
import { d as a, g as o, m as s } from "../network/track.v2.js";
import { p as c } from "../core/settings.js";
import { _ as l, v as u } from "../core/t.js";
import { c as d, i as f, o as p, s as m } from "../engine/tex.v2.js";
import { t as h } from "../core/art.v2.js";
import { f as g, p as _ } from "../core/windows.js";
import { a as v } from "../core/indexClient.js";
import { a as y, d as b, f as x, l as S, n as C, o as w } from "./theme.js";
import { n as ee } from "../engine/motion.js";
import { t as te } from "../engine/phaser.js";
import { E as ne, F as T, N as re, O as ie, V as ae, a as oe, c as se, f as ce, i as E, m as le, n as D, o as ue, p as de, r as O, s as fe, v as pe, y as me } from "./node.js";
import { o as k, r as A } from "./parts.v2.js";
import { E as he, F as ge, T as j, _ as _e, j as ve } from "./layout.v2.js";
import { u as popupPixelRatio } from "../core/assets.v2.js";
import { touchUnits } from "./touchUiMetrics.js";
var M = e(te(), 1), N = class extends D {
  lh;
  max;
  px;
  wrapW = 0;
  sw;
  constructor(e2, t2, n2, r2 = 1.45, i2 = 0, a2 = ``) {
    super(e2, t2, n2, a2), this.lh = r2, this.max = i2, this.px = this.fontPx, this.sw = n2.halo ? n2.stroke ?? 3.5 : 0;
  }
  get strokePx() {
    return this.sw ? Math.max(1, this.sw * T() * this.root.tz) : 0;
  }
  style(e2) {
    let t2 = `halo` in e2 ? e2.halo ? e2.stroke ?? (this.sw || 3.5) : 0 : e2.stroke !== void 0 && this.sw ? e2.stroke : this.sw, n2 = e2.px === void 0 ? this.px : ue(e2.px);
    if (n2 !== this.px || t2 !== this.sw) {
      this.px = n2, this.sw = t2;
      let r2 = this.wrapW;
      this.wrapW = -1, super.style(e2), r2 ? this.setWrap(r2) : this.wrapW = 0;
      return;
    }
    super.style(e2);
  }
  setWrap(e2) {
    if (e2 = Math.max(0, Math.round(e2)), e2 === this.wrapW) return;
    this.wrapW = e2;
    let t2 = this.fontSizePx() ?? this.px * 1.4;
    this.style(e2 ? { wrap: e2, lineSpacing: (this.lh * this.px - t2 - this.strokePx) / (T() * this.root.tz), maxLines: this.max } : { wrap: void 0, lineSpacing: void 0, maxLines: this.max });
  }
  lines(e2) {
    return this.text ? this.wrapW ? (e2 ?? this.t.getWrappedText(this.text)).map((e3) => e3.trimEnd()).filter((e3, t2, n2) => e3 || t2 < n2.length - 1) : this.text.split(`
`) : [];
  }
  get clipped() {
    return !!this.max && !!this.wrapW && this.lines().length > this.max;
  }
  get rows() {
    return this.lines().length;
  }
  intrinsic() {
    let [e2] = super.intrinsic(), t2 = Math.max(1, Math.min(this.max || 1 / 0, this.lines(this.mLines).length));
    return [this.wrapW ? Math.min(e2, this.wrapW) : e2, t2 * this.px * this.lh / this.k];
  }
  place() {
    if (super.place(), !this.max || !this.wrapW) return;
    let e2 = this.lines();
    if (e2.length <= this.max) return;
    let t2 = this.t.context, n2 = this.wrapW * this.k;
    this.t.style.syncFont(this.t.canvas, t2);
    let r2 = e2[this.max - 1];
    for (; r2.length > 1 && t2.measureText(`${r2}…`).width > n2; ) r2 = r2.slice(0, -1);
    this.t.setText([...e2.slice(0, this.max - 1), `${r2.trimEnd()}…`].join(`
`));
  }
}, ye = null, be = (e2, t2) => (ye ??= document.createElement(`canvas`).getContext(`2d`), ye.font = e2, ye.measureText(t2).width), xe = (e2, t2 = `#ffffff`, n2 = 4, r2 = false) => ({ px: e2, weight: 700, color: t2, halo: C.navy900, stroke: n2, shadowY: 0, ...r2 && { italic: r2 } });
function P(e2, t2, n2, r2 = 0.8) {
  let i2 = e2.boxW / e2.k * t2 / e2.fontPx, a2 = i2 > n2 ? Math.max(t2 * r2, t2 * n2 / i2) : t2;
  e2.style({ px: a2 });
  let o2 = e2.boxW / e2.k;
  if (o2 > n2 + 0.5 && a2 > t2 * r2) {
    let i3 = Math.max(t2 * r2, a2 * n2 / o2);
    return e2.style({ px: i3 }), i3;
  }
  return a2;
}
function Se(e2, t2, n2, r2 = 0.8) {
  e2.style({ px: t2 });
  let i2 = e2.fontCtx(), a2 = Math.max(0, ...e2.text.split(/[^\S\u00a0]+/).map((e3) => i2.measureText(e3).width)) / e2.k, o2 = a2 > n2 * 0.97 ? Math.max(t2 * r2, t2 * n2 * 0.97 / a2) : t2;
  return o2 !== t2 && e2.style({ px: o2 }), o2;
}
var Ce = class {
  ls = [];
  px = [];
  fit(e2, t2, n2) {
    this.ls.push(e2), this.px.push(P(e2, t2, n2));
    let r2 = Math.min(...this.px);
    for (let e3 of this.ls) e3.style({ px: r2 });
  }
}, F = 48, we = 4;
function Te(e2, t2, n2, r2 = 0.55, i2 = false) {
  let a2 = `ui:sweep${i2 ? `L` : ``}${r2}@${t2}x${n2.toFixed(1)}`;
  if (e2.textures.exists(a2)) return a2;
  let o2 = e2.textures.createCanvas(a2, t2 * F, t2), s2 = o2.context;
  for (let e3 = 0; e3 < F; e3++) {
    let a3 = e3 * t2, c2 = e3 / F * Math.PI * 2;
    s2.save(), s2.beginPath(), s2.roundRect(a3, 0, t2, t2, n2), s2.clip(), s2.fillStyle = i2 ? `rgba(255,255,255,${r2})` : x(r2), s2.beginPath(), s2.moveTo(a3 + t2 / 2, t2 / 2), s2.arc(a3 + t2 / 2, t2 / 2, t2, -Math.PI / 2, -Math.PI / 2 + c2), s2.closePath(), s2.fill(), s2.restore(), o2.add(e3, 0, a3, 0, t2, t2);
  }
  return o2.refresh(), a2;
}
function Ee(e2, t2, n2, r2, i2, a2, o2, s2 = 0) {
  let c2 = e2.textures.exists(t2) ? e2.textures.getFrame(t2) : null;
  if (!c2 && !o2) return null;
  let l2 = c2?.realWidth ?? o2.naturalWidth, u2 = c2?.realHeight ?? o2.naturalHeight;
  n2 = Math.max(1, Math.round(n2));
  let f2 = Math.min(n2 / l2, n2 / u2, 1), p2 = Math.max(1, Math.round(l2 * f2)), m2 = Math.max(1, Math.round(u2 * f2)), h2 = `${t2}~${p2}x${m2}${r2 ? `#g${r2}` : ``}${i2 ? `#s${i2.toFixed(2)}` : ``}${a2 === true ? `#o` : a2 ? `#r${a2.toFixed(1)}` : ``}${s2 ? `#w${s2.toFixed(1)}` : ``}`;
  if (e2.textures.exists(h2)) return h2;
  let g2 = c2?.source.image ?? o2, [_2, v2, y2, b2, S2] = se(g2, c2?.cutX ?? 0, c2?.cutY ?? 0, c2?.cutWidth ?? l2, c2?.cutHeight ?? u2, p2, m2);
  return d(e2, h2, p2, m2, (e3) => {
    e3.imageSmoothingEnabled = true, e3.imageSmoothingQuality = `high`, a2 === true ? (e3.beginPath(), e3.arc(p2 / 2, m2 / 2, Math.max(p2, m2) / 2, 0, Math.PI * 2), e3.clip()) : a2 && (e3.beginPath(), L(e3, 0, 0, p2, m2, a2), e3.clip());
    let t3 = s2 ? Math.min((p2 - 2 * s2) / p2, (m2 - 2 * s2) / m2) : 1, n3 = p2 * t3, o3 = m2 * t3, c3 = (p2 - n3) / 2, l3 = (m2 - o3) / 2;
    if (s2) try {
      let t4 = document.createElement(`canvas`);
      t4.width = p2, t4.height = m2;
      let r3 = t4.getContext(`2d`);
      r3.imageSmoothingEnabled = true, r3.imageSmoothingQuality = `high`, r3.drawImage(_2, v2, y2, b2, S2, c3, l3, n3, o3);
      let i3 = r3.getImageData(0, 0, p2, m2), a3 = i3.data;
      for (let e4 = 0; e4 < a3.length; e4 += 4) a3[e4] = a3[e4 + 1] = a3[e4 + 2] = 255, a3[e4 + 3] = a3[e4 + 3] >= 128 ? 255 : 0;
      r3.putImageData(i3, 0, 0);
      for (let n4 = 0; n4 < 16; n4++) {
        let r4 = n4 / 16 * Math.PI * 2;
        e3.drawImage(t4, Math.cos(r4) * s2, Math.sin(r4) * s2);
      }
    } catch {
    }
    if (i2 && (e3.shadowColor = x(0.28), e3.shadowOffsetY = i2, e3.shadowBlur = i2), e3.drawImage(_2, v2, y2, b2, S2, c3, l3, n3, o3), e3.shadowColor = `transparent`, r2) try {
      let t4 = e3.getImageData(0, 0, p2, m2), n4 = t4.data, i3 = 1 - r2;
      for (let e4 = 0; e4 < n4.length; e4 += 4) {
        let t5 = n4[e4], r3 = n4[e4 + 1], a3 = n4[e4 + 2];
        n4[e4] = (0.2126 + 0.7874 * i3) * t5 + (0.7152 - 0.7152 * i3) * r3 + (0.0722 - 0.0722 * i3) * a3, n4[e4 + 1] = (0.2126 - 0.2126 * i3) * t5 + (0.7152 + 0.2848 * i3) * r3 + (0.0722 - 0.0722 * i3) * a3, n4[e4 + 2] = (0.2126 - 0.2126 * i3) * t5 + (0.7152 - 0.7152 * i3) * r3 + (0.0722 + 0.9278 * i3) * a3;
      }
      e3.putImageData(t4, 0, 0);
    } catch {
    }
  }), h2;
}
var I = /* @__PURE__ */ new WeakMap();
function De(e2, t2, n2, r2, i2 = 0, a2 = 0, o2 = false, s2 = 0) {
  if (!t2 || !i2 && !a2 && !o2 && !s2) {
    I.delete(e2), e2.src(t2, n2);
    return;
  }
  let c2 = `${t2}|${n2}|@${Math.round(r2)}|${i2}|${a2}|${o2}|${s2}`;
  if (I.get(e2) === c2) return;
  I.set(e2, c2);
  let l2 = e2.scene, u2 = l2.textures.exists(t2);
  e2.src(``);
  let d2 = (n3) => {
    e2.c.active && I.get(e2) === c2 && ce({ scene: l2, flushPend(u3) {
      if (!e2.c.active || I.get(e2) !== c2) return true;
      if (!le(e2.c, u3)) return false;
      let d3 = Ee(l2, t2, r2, i2, a2, o2, n3, s2);
      return d3 ? e2.src(d3) : I.delete(e2), true;
    } });
  };
  u2 ? d2(null) : n2 ? m(n2).then(d2) : I.delete(e2);
}
var Oe = class extends oe {
  cur = ``;
  size;
  color;
  rim;
  constructor(e2, t2, n2 = ``, r2, i2 = 0) {
    super(e2, { w: t2, h: t2 }), this.size = t2, this.color = r2, this.rim = i2, this.name(n2);
  }
  name(e2, t2 = this.color) {
    let n2 = `${e2}|${t2}`;
    if (n2 === this.cur) return this;
    this.cur = n2, this.color = t2;
    let r2 = e2 ? k(e2, t2 ?? C.navy800) : null;
    return De(this, r2?.key ?? ``, r2?.url, this.size * this.k, 0, 0, false, this.rim * this.k), this;
  }
};
function ke(e2) {
  let t2 = e2.tint, n2 = { bg: `sky`, inset: [[0, -2, 0, 0, b(C.navy800, 0.12)]], outer: [[4, 0, x(0.12)]], ring: false }, r2 = [0, 0, 0, 1, `rgba(255,255,255,0.55)`], i2 = [6, 1, b(C.gold300, 0.75)], a2 = [9, 2, S(C.rose500, 70, C.gold300)];
  return e2.bare && !e2.selected && !e2.over ? { bg: `none`, inset: [], outer: [], ring: false } : e2.glass && !e2.selected && !e2.over ? { bg: `glass`, inset: [r2, [0, -2, 0, 0, b(C.navy800, 0.1)]], outer: [[5, 0, x(0.14)]], ring: false } : (t2 && (n2.bg = { tint: t2 }, n2.inset = [r2, [0, -3, 0, 0, S(t2, 55, C.navy900)]]), e2.ink && (n2.bg = `none`, n2.inset = [], n2.outer = [], n2.halo = t2), e2.plate && (n2.bg = `none`, n2.inset = []), e2.glow && t2 && (n2.inset = [r2, [0, -3, 0, 0, S(t2, 55, C.navy900)]], n2.outer = [[8, 2, b(t2, 0.7)]]), (e2.aura === 1 || e2.aura === 2) && (n2.inset = [r2], n2.outer = [i2]), e2.aura === 3 && (n2.inset = [r2], n2.outer = [a2]), e2.empty && (n2.bg = `empty`, n2.inset = [[0, 2, 3, 0, x(0.08)], [0, -1, 0, 0, `rgba(255,255,255,0.55)`]], n2.outer = []), e2.selected && (n2.ring = true, n2.inset = [], n2.outer = [[10, 2, `rgba(255,190,50,0.8)`]]), e2.over && (n2.bg = `jade`, n2.inset = [], n2.outer = [[0, 2, b(C.jade500, 0.35)]]), e2.plate && !e2.empty && (e2.aura === 3 ? (n2.inset = [], n2.outer = [a2]) : e2.aura ? (n2.inset = [], n2.outer = [i2]) : e2.glow && t2 && (n2.inset = [], n2.outer = [[8, 2, b(t2, 0.7)]])), n2);
}
function L(e2, t2, n2, r2, i2, a2) {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
}
function Ae(e2, t2, n2, r2) {
  let i2 = Math.max(0, ...t2.outer.map(([e3, t3]) => e3 + t3), t2.ring ? 3 : 0, t2.halo ? we : 0), a2 = Math.ceil(i2 * r2) + 2, o2 = `ui:slotf:${JSON.stringify(t2)}@${n2}x${r2.toFixed(3)}`;
  if (e2.textures.exists(o2)) return { key: o2, pad: a2 };
  let s2 = n2 + a2 * 2, c2 = e2.textures.createCanvas(o2, s2, s2), l2 = c2.context, u2 = w.md * r2, d2 = a2, f2 = s2 * 3;
  l2.clearRect(0, 0, s2, s2);
  for (let [e3, i3, a3] of [...t2.outer].reverse()) l2.save(), e3 ? (l2.shadowColor = a3, l2.shadowBlur = e3 * r2, l2.shadowOffsetX = f2, l2.translate(-f2, 0), l2.fillStyle = `#000`) : l2.fillStyle = a3, l2.beginPath(), L(l2, d2 - i3 * r2, d2 - i3 * r2, n2 + i3 * r2 * 2, n2 + i3 * r2 * 2, u2 + i3 * r2), l2.fill(), l2.restore();
  t2.outer.length && (l2.save(), l2.globalCompositeOperation = `destination-out`, l2.beginPath(), L(l2, d2, d2, n2, n2, u2), l2.fill(), l2.restore()), t2.ring && (l2.fillStyle = `#ffffff`, l2.beginPath(), L(l2, d2 - 3 * r2, d2 - 3 * r2, n2 + 6 * r2, n2 + 6 * r2, u2 + 3 * r2), L(l2, d2, d2, n2, n2, u2), l2.fill(`evenodd`));
  let p2 = d2, m2 = n2, h2 = u2;
  if (t2.halo) {
    let e3 = d2 + n2 / 2, i3 = l2.createRadialGradient(e3, e3, 0, e3, e3, n2 / 2 + we * r2);
    i3.addColorStop(0, b(t2.halo, 0.95)), i3.addColorStop(0.7, b(t2.halo, 0.6)), i3.addColorStop(1, b(t2.halo, 0)), l2.fillStyle = i3, l2.fillRect(0, 0, s2, s2);
  }
  if (t2.bg !== `none`) {
    if (l2.save(), l2.beginPath(), L(l2, p2, p2, m2, m2, h2), l2.clip(), t2.bg === `jade`) l2.fillStyle = C.jade100;
    else if (t2.bg === `glass`) {
      let e3 = l2.createLinearGradient(0, p2, 0, p2 + m2);
      e3.addColorStop(0, `rgba(255,255,255,0.8)`), e3.addColorStop(1, `rgba(233,241,252,0.62)`), l2.fillStyle = e3;
    } else if (t2.bg === `sky` || t2.bg === `empty`) {
      let e3 = l2.createLinearGradient(0, p2, 0, p2 + m2);
      t2.bg === `sky` ? (e3.addColorStop(0, `#ffffff`), e3.addColorStop(1, C.sky200)) : (e3.addColorStop(0, C.sky100), e3.addColorStop(1, C.sky200)), l2.fillStyle = e3;
    } else {
      let e3 = t2.bg.tint, n3 = 160 * Math.PI / 180, r3 = Math.sin(n3), i3 = -Math.cos(n3), a3 = m2 * (Math.abs(r3) + Math.abs(i3)), o3 = p2 + m2 / 2, s3 = l2.createLinearGradient(o3 - r3 * a3 / 2, o3 - i3 * a3 / 2, o3 + r3 * a3 / 2, o3 + i3 * a3 / 2);
      s3.addColorStop(0, S(e3, 38, `#ffffff`)), s3.addColorStop(0.55, S(e3, 82, `#ffffff`)), s3.addColorStop(1, S(e3, 88, C.navy800)), l2.fillStyle = s3;
    }
    if (l2.fillRect(p2, p2, m2, m2), typeof t2.bg == `object`) {
      let e3 = p2 + m2 * 0.24, t3 = p2 + m2 * 0.16, n3 = Math.hypot(m2 * 0.76, m2 * 0.84), r3 = l2.createRadialGradient(e3, t3, 0, e3, t3, n3);
      r3.addColorStop(0, `rgba(255,255,255,0.9)`), r3.addColorStop(0.42, `rgba(255,255,255,0)`), r3.addColorStop(1, `rgba(255,255,255,0)`), l2.fillStyle = r3, l2.fillRect(p2, p2, m2, m2);
    }
    for (let [e3, n3, i3, a3, o3] of [...t2.inset].reverse()) l2.save(), i3 ? (l2.shadowColor = o3, l2.shadowBlur = i3 * r2, l2.shadowOffsetX = f2, l2.translate(-f2, 0), l2.fillStyle = `#000`) : l2.fillStyle = o3, l2.beginPath(), l2.rect(p2 - m2, p2 - m2, m2 * 3, m2 * 3), L(l2, p2 + (e3 + a3) * r2, p2 + (n3 + a3) * r2, m2 - a3 * r2 * 2, m2 - a3 * r2 * 2, h2 - a3 * r2), l2.fill(`evenodd`), l2.restore();
    l2.restore();
  }
  return c2.refresh(), { key: o2, pad: a2 };
}
var R = 60, z = 10, je = { 2: [[0, b(C.gold500, 0)], [0.5, b(C.gold500, 0)], [0.64, b(C.gold500, 0.7)], [0.72, C.gold300], [0.76, `#ffffff`], [0.8, C.gold300], [0.86, b(C.gold500, 0.7)], [0.96, b(C.gold500, 0)], [1, b(C.gold500, 0)]], 3: [[0, b(C.rose600, 0)], [0.04, b(C.rose600, 0)], [0.14, C.rose600], [0.19, C.rose500], [0.23, `#ffffff`], [0.28, C.gold300], [0.42, b(C.gold300, 0)], [0.54, b(C.rose600, 0)], [0.64, C.rose600], [0.69, C.rose500], [0.73, `#ffffff`], [0.78, C.gold300], [0.92, b(C.gold300, 0)], [1, b(C.gold300, 0)]] };
function Me(e2, t2) {
  let n2 = [[0, b(e2[0], 0)]];
  for (let r2 = 0; r2 < t2; r2++) {
    let i2 = r2 / t2, a2 = 1 / t2, o2 = e2[r2 % e2.length], s2 = e2[(r2 + 1) % e2.length];
    n2.push([i2 + a2 * 0.38, b(o2, 0)], [i2 + a2 * 0.56, b(o2, 0.8)], [i2 + a2 * 0.68, o2], [i2 + a2 * 0.74, `#ffffff`], [i2 + a2 * 0.8, s2], [i2 + a2 * 0.9, b(s2, 0.75)], [i2 + a2 * 0.98, b(s2, 0)]);
  }
  return n2.push([1, b(e2[0], 0)]), n2;
}
function Ne(e2, t2, n2, r2) {
  let i2 = r2 / 2, a2 = ((e2 + 0.125) % 1 + 1) % 1 * 4, o2 = Math.floor(a2), s2 = a2 - o2;
  return o2 === 0 ? [t2 - i2 + s2 * r2, n2 - i2] : o2 === 1 ? [t2 + i2, n2 - i2 + s2 * r2] : o2 === 2 ? [t2 + i2 - s2 * r2, n2 + i2] : [t2 - i2, n2 + i2 - s2 * r2];
}
function Pe(e2, t2, n2, r2, i2, a2, o2 = 4) {
  let s2 = `ui:aur2${t2}r${o2}@${r2}x${i2}x${a2.toFixed(3)}`;
  if (e2.textures.exists(s2)) return s2;
  let c2 = Math.ceil(R / z), l2 = i2 * a2, u2 = r2 - l2 * 2, f2 = o2 * a2, p2 = n2.find(([, e3]) => e3 === `#ffffff`)?.[0] ?? 0.75, m2 = u2 - f2;
  d(e2, s2, r2 * z, r2 * c2, (e3) => {
    for (let t3 = 0; t3 < R; t3++) {
      let i3 = t3 % z * r2, o3 = Math.floor(t3 / z) * r2, s3 = i3 + r2 / 2, c3 = o3 + r2 / 2, [u3, d2] = Ne(t3 / R, s3, c3, m2), h3 = e3.createConicGradient(Math.atan2(d2 - c3, u3 - s3) - p2 * Math.PI * 2, s3, c3);
      for (let [e4, t4] of n2) h3.addColorStop(e4, t4);
      e3.save(), e3.beginPath(), e3.rect(i3, o3, r2, r2), e3.clip(), e3.strokeStyle = h3;
      for (let [t4, n3, r3] of [[f2 * 2.2, 2.2 * a2, 0.45], [f2 * 0.95, 0.7 * a2, 1]]) e3.globalAlpha = r3, e3.filter = `blur(${n3}px)`, e3.lineWidth = t4, e3.beginPath(), L(e3, i3 + l2 + f2 / 2, o3 + l2 + f2 / 2, m2, m2, Math.max(1, (w.md - 2) * a2)), e3.stroke();
      e3.restore();
    }
  });
  let h2 = e2.textures.get(s2);
  for (let e3 = 0; e3 < R; e3++) h2.add(e3, 0, e3 % z * r2, Math.floor(e3 / z) * r2, r2, r2);
  return s2;
}
function Fe(e2, t2, n2) {
  let r2 = `ui:pips${t2}@${n2.toFixed(3)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = t2.length, a2 = Math.ceil((i2 * 6 + (i2 - 1) * 2 + 4) * n2), o2 = Math.ceil(10 * n2), s2 = e2.textures.createCanvas(r2, a2, o2), c2 = s2.context;
  for (let e3 = 0; e3 < i2; e3++) c2.save(), c2.translate((2 + e3 * 8 + 3) * n2, 5 * n2), c2.rotate(Math.PI / 4), c2.fillStyle = C.navy800, c2.fillRect(-3 * n2, -3 * n2, 6 * n2, 6 * n2), c2.fillStyle = t2[e3] === `1` ? C.gold400 : `#ffffff`, c2.fillRect(-2 * n2, -2 * n2, 4 * n2, 4 * n2), c2.restore();
  return s2.refresh(), r2;
}
function Ie(e2, t2, n2) {
  let r2 = `ui:bnd${t2}@${n2.toFixed(3)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = Math.ceil(12 * n2), a2 = e2.textures.createCanvas(r2, i2, i2), o2 = a2.context, s2 = n2;
  o2.save(), o2.beginPath(), L(o2, -11 * n2, 0, 23 * n2, 23 * n2, (w.md - t2) * n2), o2.clip();
  let c2 = (e3, t3, r3) => {
    o2.fillStyle = r3, o2.beginPath(), o2.moveTo(s2 + e3, t3), o2.lineTo(s2 + 11 * n2 + e3, t3), o2.lineTo(s2 + 11 * n2 + e3, 11 * n2 + t3), o2.closePath(), o2.fill();
  };
  return c2(-n2, n2, `rgba(255,255,255,0.8)`), c2(0, 0, C.jade500), o2.restore(), a2.refresh(), r2;
}
var Le = (e2) => e2 ? [[0, S(e2, 38, `#ffffff`)], [0.55, S(e2, 82, `#ffffff`)], [0.9, S(e2, 88, C.navy800)], [1, S(e2, 55, C.navy900)]] : [[0, `#ffffff`], [0.85, C.sky200], [1, S(C.navy800, 12, C.sky200)]];
function Re(e2, t2, n2) {
  return n2 === `gem` ? t2 ? { r: w.lg, border: [1, `rgba(255,255,255,0.7)`], fill: `rgba(244,247,253,0.55)`, dash: [1, S(C.navy800, 45, `#c8d2e6`), 4, 3], drop: [[3, 0, x(0.3)]] } : { r: w.lg, inset: [[2, `rgba(255,255,255,0.8)`]], fill: Le(e2), drop: [[3, 0, x(0.3)]] } : t2 ? { r: w.pill, border: [1, S(C.navy800, 40, `#c8d2e6`)], fill: `rgba(244,247,253,0.55)`, dash: [2, `rgba(255,255,255,0.85)`, 4, 3] } : { r: w.pill, inset: [[2, `#ffffff`]], fill: Le(e2), drop: [[3, 0, x(0.3)]] };
}
var ze = class extends O {
  ns9 = null;
  face = null;
  faceKey = ``;
  platePic = null;
  icon;
  sw;
  haloNs = null;
  cdL = null;
  cornerL = null;
  countL = null;
  keyL = null;
  cdPx = 0;
  starL = null;
  phL = null;
  ghostPic = null;
  markPic = null;
  sealN = null;
  aur = null;
  aurEv = null;
  aurKey = ``;
  runKey = ``;
  aurNext = null;
  bnd = null;
  pipsImg = null;
  st = { tint: void 0, empty: true, dim: false, frac: 0, halo: false, plate: ``, glass: false, bare: false, glow: false, aura: 0, run: null, selected: false, over: false, mark: ``, bound: false, pips: ``, star: 0, ghost: ``, ph: ``, count: `` };
  iconName = ``;
  iconColor;
  plateAlpha = 1;
  haloTween = null;
  px;
  base;
  band_;
  footW = 0;
  frame;
  inWindow;
  bad = false;
  bwNow = -1;
  constructor(e2, t2, n2, r2 = false, i2 = `plain`, a2 = he()) {
    let o2 = n2 * a2;
    super(e2, { ...t2, w: o2, h: o2 }), this.band_ = r2, this.frame = i2, this.inWindow = this.scene.sys.settings.key.startsWith(`win:`), this.px = o2, this.base = n2, this.icon = this.add(new A(e2, o2 - 6, ``)), this.icon.lay.abs = { x: 3, y: 3 }, this.sw = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.sw), this.c.once(M.GameObjects.Events.DESTROY, () => {
      this.aurEv?.remove(), this.haloTween?.stop(), this.scene?.events.off(M.Scenes.Events.PRE_RENDER, this.flush), this.aurKey && this.scene && pe(this.scene.textures, this.aurKey);
    }), this.layOffsets();
  }
  slotFont(e2) {
    for (let t2 of [this.cornerL, this.starL]) t2?.style({ px: e2 });
    this.fsOver = e2, this.fitCount();
  }
  fsOver = 0;
  fitKey = ``;
  fitCount() {
    let e2 = this.countL, t2 = this.st.count;
    if (!e2 || !t2) return;
    let n2 = this.fsOver || Math.max(this.root.fs(`xs`), j() * T() * this.root.tz), r2 = this.px - 2 * this.bw() - 4, i2 = this.root.fs(`microSm`), a2 = `${t2}|${n2}|${r2}`;
    if (a2 === this.fitKey) return;
    this.fitKey = a2;
    let o2 = (t3) => {
      let a3 = n2;
      e2.text = t3, e2.style({ px: n2 }), e2.measure();
      for (let t4 = 0; t4 < 2 && e2.mw > r2 && a3 > i2; t4++) a3 = Math.max(i2, a3 * r2 / e2.mw), e2.style({ px: a3 }), e2.measure();
      return e2.mw <= r2;
    }, s2 = /^(\d+)[.,](\d+)(\D+)$/.exec(t2);
    !o2(t2) && s2 && o2(`${Math.round(Number(`${s2[1]}.${s2[2]}`))}${s2[3]}`);
  }
  cdRole(e2) {
    this.cdPx = e2, this.cdL?.style({ px: e2 });
  }
  label(e2) {
    let t2 = this.root, n2 = this.px, r2 = this.band_, i2 = this.fsOver || Math.max(t2.fs(`xs`), j() * T() * t2.tz), a2 = (e3, n3) => r2 ? new D(t2, e3, n3) : new N(t2, e3, n3, 1), o2;
    return o2 = e2 === `cd` ? this.cdL = new D(t2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, { px: this.cdPx || 16 * t2.k, weight: 900, color: `#ffffff`, halo: C.navy900, stroke: 3, align: `center` }) : e2 === `corner` ? this.cornerL = r2 ? new D(t2, { abs: { x: (n2 - (this.footW || n2)) / 2, b: -11 }, w: this.footW || n2, h: 12 }, { px: t2.fs(u.short ? `micro` : `xs`), weight: 900, color: `#ffffff`, halo: C.navy900, stroke: 3, shadowY: 0, align: `center` }) : new N(t2, { abs: { x: 3, y: 3 } }, { px: i2, weight: 900, color: C.gold200, halo: C.navy900, stroke: 3, shadowY: 0 }, 1) : e2 === `count` ? this.countL = a2(r2 ? { abs: { r: 2, y: 1 } } : { abs: { r: 3, b: 3 } }, { px: i2, weight: 900, color: `#ffffff`, halo: C.navy900, stroke: 3, shadowY: 0 }) : this.keyL = a2({ abs: { x: 3, y: 2 } }, { px: (j() - 1) * T(), weight: 800, color: C.blue500 }), this.add(o2), this.bwNow = -1, this.layOffsets(), e2 !== `key` && this.c.bringToTop(o2.c), o2;
  }
  keyTag(e2) {
    this.keyL && (this.keyL.shown = false), e2 && this.add(new E(this.root, { abs: { x: 0, y: 0 }, minW: 15, pad: [2, 3], dir: `row`, justify: `center` }, `slot-key`, { r: w.sm, fill: C.navy800 })).add(new D(this.root, {}, { px: this.root.fs(`micro`), weight: 800, color: C.gold100 }, e2));
  }
  set onDrop(e2) {
    ne(this, e2);
  }
  destroy() {
    ne(this, null), super.destroy();
  }
  setIcon(e2, t2) {
    if (e2 === this.iconName && t2 === this.iconColor) return;
    this.iconName = e2, this.iconColor = t2;
    let n2 = e2 ? h.tile(e2) : null;
    this.dragGhost = () => n2 && this.icon.img.visible ? this.icon.img.texture.key : void 0, this.st.empty = !e2, this.paintIcon(), this.touch();
  }
  paintIcon() {
    let e2 = this.iconName, t2 = e2 ? h.tile(e2) : null, n2 = this.px, r2 = this.frame === `plain`, i2 = r2 && !this.band_ ? this.bw() : 0, a2 = ``, o2, s2 = 0, c2 = 0;
    if (t2) a2 = `ic:${e2}`, o2 = t2, s2 = this.band_ ? 0 : r2 ? i2 + (this.st.plate ? 4 : 3) : 3, c2 = n2 - s2 * 2;
    else if (e2) {
      let t3 = k(e2, this.iconColor ?? C.ink900);
      t3 && (a2 = t3.key, o2 = t3.url), c2 = Math.round(this.base * 0.62), s2 = (n2 - c2) / 2;
    }
    let l2 = this.icon.lay;
    a2 && (l2.w !== c2 || l2.abs?.x !== s2) && (l2.abs = { x: s2, y: s2 }, l2.w = l2.h = c2, this.root.dirty()), this.icon.shown = !!a2;
    let u2 = !t2 || this.band_ ? false : this.frame === `round` || Math.max(2, (this.frame === `gem` ? w.lg : w.md) - s2) * this.k;
    this.setPic(this.icon, a2, o2, this.st.dim ? 0.85 : 0, c2, t2 && !this.st.dim ? 1 : 0, u2), this.icon.c.setAlpha(this.st.dim ? 0.55 : 1);
  }
  setPic(e2, t2, n2, r2, i2, a2 = 0, o2 = false) {
    De(e2, t2, n2, i2 * this.k, r2, a2 * this.k, o2);
  }
  set tint(e2) {
    if (e2 === this.st.tint) return;
    let t2 = this.bw();
    this.st.tint = e2, this.touch(), this.iconName && this.bw() !== t2 && this.paintIcon();
  }
  set dim(e2) {
    e2 !== this.st.dim && (this.st.dim = e2, this.paintIcon());
  }
  set plate(e2) {
    (e2 ?? ``) !== this.st.plate && (this.st.plate = e2 ?? ``, this.touch(), this.paintIcon());
  }
  set glass(e2) {
    e2 !== this.st.glass && (this.st.glass = e2, this.touch());
  }
  set bare(e2) {
    e2 !== this.st.bare && (this.st.bare = e2, this.touch());
  }
  set glow(e2) {
    e2 !== this.st.glow && (this.st.glow = e2, this.touch());
  }
  set aura(e2) {
    e2 !== this.st.aura && (this.st.aura = e2, this.touch());
  }
  set run(e2) {
    let t2 = e2 ? `${e2.colors.join(``)}x${e2.n}x${e2.ms}` : ``;
    t2 !== this.runKey && (this.runKey = t2, this.st.run = e2 ?? null, this.touch());
  }
  set selected(e2) {
    e2 !== this.st.selected && (this.st.selected = e2, this.touch());
  }
  set over(e2) {
    e2 !== this.st.over && (this.st.over = e2, this.touch());
  }
  set mark(e2) {
    e2 !== this.st.mark && (this.st.mark = e2, this.touch());
  }
  set seal(e2) {
    if (e2 || this.sealN) {
      if (this.sealN) this.sealN.kids[0].name(e2);
      else {
        let t2 = Math.round(Math.max(16, this.base * 0.36));
        this.sealN = this.add(new E(this.root, { abs: { x: -3, b: -3 }, w: t2, h: t2, dir: `row`, align: `center`, justify: `center` }, `slot-seal`, { r: w.pill, fill: [[0, `#ffffff`], [1, C.sky100]], drop: [[1, 0, x(0.25)], [2, 4, x(0.15)]] })), this.sealN.add(new A(this.root, Math.round(t2 * 0.8), e2));
      }
      this.sealN.shown = !!e2, this.c.bringToTop(this.sealN.c), this.root.dirty();
    }
  }
  set bound(e2) {
    e2 !== this.st.bound && (this.st.bound = e2, this.touch());
  }
  set pips(e2) {
    let t2 = e2?.map((e3) => e3 ? `1` : `0`).join(``) ?? ``;
    t2 !== this.st.pips && (this.st.pips = t2, this.touch());
  }
  set star(e2) {
    (e2 ?? 0) !== this.st.star && (this.st.star = e2 ?? 0, this.touch());
  }
  set ghost(e2) {
    (e2 ?? ``) !== this.st.ghost && (this.st.ghost = e2 ?? ``, this.touch());
  }
  set placeholder(e2) {
    (e2 ?? ``) !== this.st.ph && (this.st.ph = e2 ?? ``, this.touch());
  }
  lightSweep = false;
  set sweep(e2) {
    let t2 = Math.max(0, Math.min(F, Math.round(e2 * F)));
    if (t2 === Math.round(this.st.frac * F) && this.sw.visible === t2 > 0) return;
    if (this.st.frac = e2, t2 <= 0) {
      this.sw.setVisible(false);
      return;
    }
    let n2 = this.frame === `round` || this.band_ ? this.px * this.k / 2 : (this.frame === `gem` ? w.lg : w.md) * this.k, r2 = Te(this.scene, Math.round(this.px * this.k), n2, this.lightSweep ? 0.5 : this.frame === `plain` ? 0.55 : 0.66, this.lightSweep);
    this.sw.setTexture(r2, Math.min(47, t2)).setVisible(true);
  }
  set cd(e2) {
    if (!e2 && !this.cdL) return;
    let t2 = this.cdL ?? this.label(`cd`);
    t2.text = e2, t2.shown = !!e2;
  }
  set corner(e2) {
    if (e2 || this.cornerL) {
      let t2 = this.cornerL ?? this.label(`corner`);
      if (t2.text = e2, t2.shown = !!e2, e2 && this.band_) {
        let e3 = (this.footW || this.px) - 2;
        u.short ? P(t2, this.fsOver || this.root.fs(`micro`), e3, 0.6) : P(t2, this.fsOver || this.root.fs(`xs`), e3, 0.65);
      }
      this.markAt();
    }
  }
  set count(e2) {
    if (this.st.count = e2, e2 || this.countL) {
      let t2 = this.countL ?? this.label(`count`);
      t2.text = e2, t2.shown = !!e2, this.fitCount();
    }
    this.paintStar();
  }
  set hotkey(e2) {
    if (!e2 && !this.keyL) return;
    let t2 = this.keyL ?? this.label(`key`);
    t2.text = e2, t2.shown = !!e2;
  }
  set halo(e2) {
    if (e2 === this.st.halo) return;
    this.st.halo = e2, this.haloTween?.stop(), this.haloTween = null, this.haloNs || ([, this.haloNs] = this.squareSkin(this.frame === `round` ? `slot-halo-round` : `slot-halo`, { r: this.frame === `round` ? w.pill : w.md, border: [2, `#ffffff`], drop: [[0, 10, `rgba(255,210,90,0.95)`]] }, null, null));
    let t2 = this.haloNs;
    t2.setVisible(e2).setAlpha(0), e2 && (this.haloTween = this.scene.tweens.add({ targets: t2, alpha: 1, duration: 1100, yoyo: true, repeat: 4, ease: `Sine.easeInOut`, onComplete: () => t2.setAlpha(1) }));
  }
  bw() {
    return this.frame === `plain` ? this.st.tint ? 2 : 1 : 0;
  }
  touch() {
    !this.bad && this.c.active && (this.bad = true, this.inWindow ? ce(this) : this.scene.events.once(M.Scenes.Events.PRE_RENDER, this.flush));
  }
  flush = () => {
    this.bad = false, this.c.active && this.paintState();
  };
  flushPend(e2) {
    return !this.c.active || !this.bad ? true : le(this.c, e2) ? (this.flush(), true) : false;
  }
  markAt() {
    if (!this.markPic) return;
    let e2 = this.bw(), t2 = Math.round(_e(Math.max(10, Math.round(this.base * 0.26))) * 0.3);
    this.markPic.lay.abs = this.st.mark !== `padlock` && this.cornerL?.shown ? { r: -t2, y: -t2 } : { r: e2 + 2, y: e2 + 2 }, this.root.dirty();
  }
  layOffsets() {
    if (this.frame !== `plain` || this.band_) return;
    let e2 = this.bw();
    if (e2 === this.bwNow) return;
    this.bwNow = e2;
    let t2 = 1.5 * T() * this.root.tz / this.k;
    this.cornerL && (this.cornerL.lay.abs = { x: e2 + 3, y: e2 + 3 }, this.cornerL.lay.dx = -t2), this.countL && (this.countL.lay.abs = { r: e2 + 3, b: e2 + 3 }, this.countL.lay.dx = t2), this.keyL && (this.keyL.lay.abs = { x: e2 + 3, y: e2 + 2 }), this.starL && (this.starL.lay.abs = { r: e2 + 3, b: e2 + 3 }, this.starL.lay.dx = t2), this.markAt(), this.iconName && this.paintIcon(), this.root.dirty();
  }
  paintStar() {
    let e2 = !this.st.count && this.st.star > 0;
    if (e2 || this.starL) {
      if (!this.starL) {
        let e3 = this.bw(), t2 = this.fsOver || Math.max(this.root.fs(`xs`), j() * T() * this.root.tz);
        this.starL = this.add(new N(this.root, { abs: { r: e3 + 3, b: e3 + 3 }, dx: 1.5 * T() * this.root.tz / this.k }, { px: t2, weight: 900, color: `#e8c8ff`, halo: C.navy900, stroke: 3, shadowY: 0 }, 1));
      }
      this.starL.text = e2 ? `★${this.st.star}` : ``, this.starL.shown = e2;
    }
  }
  paintState() {
    let e2 = this.st, t2 = this.k, n2 = Math.round(this.px * t2), r2 = this.frame === `plain`, i2 = this.bw();
    if (this.layOffsets(), !r2) this.paint9();
    else {
      let r3 = ke({ tint: e2.tint, plate: !!e2.plate, empty: e2.empty, glow: e2.glow, aura: e2.aura, selected: e2.selected, over: e2.over, ink: this.band_, glass: e2.glass, bare: e2.bare }), { key: i3, pad: a3 } = Ae(this.scene, r3, n2, t2);
      this.face || (this.face = this.scene.add.image(0, 0, i3).setOrigin(0, 0), this.c.addAt(this.face, 0)), i3 !== this.faceKey && (this.face.setTexture(i3).setPosition(-a3, -a3), this.faceKey = i3), this.ns9?.setVisible(false);
      let o3 = e2.plate && !e2.over && !e2.glass && !e2.bare ? e2.plate : ``;
      o3 && !this.platePic && (this.platePic = this.add(new oe(this.root, { abs: { x: 0, y: 0 }, w: this.px, h: this.px })), this.c.moveTo(this.platePic.c, this.c.getIndex(this.face) + 1), this.platePic.measure(), this.platePic.arrange(0, 0, this.px, this.px)), this.platePic && (this.platePic.shown = !!o3, o3 && this.setPic(this.platePic, `plate:${o3}`, o3, 0, this.px), this.platePic.c.setAlpha(this.plateAlpha));
    }
    let a2 = e2.run ? { id: this.runKey, stops: Me(e2.run.colors, e2.run.n), ms: e2.run.ms, ring: 5 } : e2.aura >= 2 ? { id: String(e2.aura), stops: je[e2.aura], ms: e2.aura === 3 ? 1900 : 2800, ring: 4 } : null, o2 = r2 && a2 && !e2.empty ? Pe(this.scene, a2.id, a2.stops, n2, i2, t2, a2.ring) : ``;
    if (o2 !== this.aurKey) {
      let e3 = this.aurKey;
      if (o2 && me(this.scene.textures, o2), this.aurKey = o2, this.aurEv?.remove(), this.aurEv = null, o2) {
        if (this.aur || (this.aur = this.scene.add.image(0, 0, o2, 0).setOrigin(0, 0), this.c.addAt(this.aur, this.c.getIndex(this.icon.c) + 1)), this.aur.setTexture(o2, 0).setVisible(true), !ee()) {
          let e4 = this.aur, t3 = this.scene, n3 = a2.ms, r3 = this.aurNext ??= t3.add.image(0, 0, o2, 1).setOrigin(0, 0);
          r3.parentContainer !== this.c && this.c.addAt(r3, this.c.getIndex(e4) + 1), r3.setTexture(o2, 1).setVisible(true);
          let i3 = () => {
            if (!e4.active) return;
            let i4 = t3.time.now % n3 / n3 * R, a3 = Math.floor(i4) % R;
            e4.setFrame(a3), r3.setFrame((a3 + 1) % R).setAlpha(i4 - Math.floor(i4)).setPosition(e4.x, e4.y).setVisible(e4.visible);
          };
          t3.events.on(M.Scenes.Events.UPDATE, i3), this.aurEv = { remove: () => t3.events.off(M.Scenes.Events.UPDATE, i3) };
        }
      } else this.aur?.setVisible(false).setTexture(`__WHITE`), this.aurNext?.setVisible(false).setTexture(`__WHITE`);
      o2 && ee() && this.aurNext?.setVisible(false), e3 && pe(this.scene.textures, e3);
    }
    let s2 = e2.empty && e2.ghost ? e2.ghost : ``;
    if ((s2 || this.ghostPic) && (this.ghostPic || (this.ghostPic = this.add(new A(this.root, 1, ``)), this.c.moveTo(this.ghostPic.c, this.c.getIndex(this.icon.c) + 1), this.ghostPic.c.setAlpha(0.3)), this.ghostPic.shown = !!s2, s2)) {
      let e3 = h.tile(s2), t3 = i2 + 5, n3 = this.px - t3 * 2, r3 = e3 ? n3 : Math.min(n3, Math.round(this.base * 0.6));
      this.ghostPic.lay.abs = { x: (this.px - r3) / 2, y: (this.px - r3) / 2 }, this.ghostPic.lay.w = this.ghostPic.lay.h = r3;
      let a3 = e3 ? { key: `ic:${s2}`, url: e3 } : k(s2, C.ink900);
      this.setPic(this.ghostPic, a3?.key ?? ``, a3?.url, 1, r3), this.root.dirty();
    }
    let c2 = e2.empty && !s2 ? e2.ph : ``;
    (c2 || this.phL) && (this.phL ||= this.add(new D(this.root, { abs: { x: 2, y: 0 }, w: this.px - 4, h: this.px }, { px: this.root.fs(`micro`), weight: 500, color: C.ink500, align: `center`, wrap: this.px - 4, lineSpacing: 0 })), this.phL.text = c2, this.phL.shown = !!c2);
    let l2 = r2 && e2.bound && !e2.mark;
    if ((l2 || this.bnd) && (this.bnd || (this.bnd = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0), this.c.add(this.bnd)), this.bnd.setVisible(l2), l2 && this.bnd.setTexture(Ie(this.scene, i2, t2)).setPosition(Math.round((this.px - i2 - 12) * t2), Math.round(i2 * t2))), e2.mark || this.markPic) {
      let t3 = _e(Math.max(10, Math.round(this.base * 0.26)));
      this.markPic ||= this.add(new A(this.root, t3, ``)), this.markPic.shown = !!e2.mark, this.markAt();
      let n3 = e2.mark ? k(e2.mark, `#b86a00`) : null;
      n3 && this.setPic(this.markPic, n3.key, n3.url, 0, t3), this.root.dirty();
    }
    (e2.pips || this.pipsImg) && (this.pipsImg || (this.pipsImg = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0), this.c.add(this.pipsImg)), this.pipsImg.setVisible(!!e2.pips), e2.pips && this.pipsImg.setTexture(Fe(this.scene, e2.pips, t2)).setPosition(Math.round((i2 + 3 - 2) * t2), Math.round((this.px - i2 - 3 - 6 - 2) * t2)));
    for (let e3 of [this.cornerL, this.countL, this.starL, this.cdL]) e3 && this.c.bringToTop(e3.c);
    this.paintStar();
  }
  paint9() {
    let e2 = Re(this.st.tint, this.st.empty, this.frame), t2 = `slot-${this.frame}-${this.st.empty ? `empty` : this.st.tint ?? `sky`}`;
    [, this.ns9] = this.squareSkin(t2, e2, this.ns9, 0);
  }
  squareSkin(e2, t2, n2, r2) {
    let i2 = t2.r * 2 >= this.px, a2 = this.k, o2 = ae(this.scene, i2 ? `${e2}@h${this.px.toFixed(2)}` : e2, i2 ? { ...t2, h: this.px } : t2, a2), s2 = Math.round(this.px * a2) + o2.pad * 2, c2 = Math.max(s2, o2.l + o2.r), l2 = Math.max(s2, o2.t + o2.b), u2 = n2;
    return !u2 || u2.texture.key !== o2.key ? (u2?.destroy(), u2 = this.scene.add.nineslice(-o2.pad, -o2.pad, o2.key, void 0, c2, l2, o2.l, o2.r, o2.t, o2.b).setOrigin(0, 0), r2 === null ? this.c.add(u2) : this.c.addAt(u2, r2)) : u2.setSize(c2, l2), u2.setScale(s2 / c2, s2 / l2), [o2, u2];
  }
  paint() {
    super.paint(), !(this.face || this.ns9) && (this.inWindow ? this.touch() : this.paintState());
  }
}, Be = t(`App`, { web: () => i(() => import("../shared/web.js").then((e2) => new e2.AppWeb()), []) }), B = n.isNativePlatform();
B && Be.addListener(`backButton`, () => {
  V.size ? U() : Be.exitApp();
}).catch((e2) => console.warn(`[backButton]`, e2));
var Ve = { tt: `back` }, V = /* @__PURE__ */ new Map(), He = 0, H = false, Ue = () => !!(g.dialog || g.npc || g.playerMenu || _.pinned || Object.values(g.windows).some(Boolean) || document.querySelector(`.pop, [role="dialog"]:not(.quiz):not([inert])`)) || [...V.keys()].some((e2) => e2());
function We() {
  V.size && (removeEventListener(`popstate`, U), addEventListener(`popstate`, U), history.state?.tt !== `back` && history.pushState(Ve, ``));
}
addEventListener(`pageshow`, (e2) => {
  e2.persisted && We();
});
function U() {
  if (H) {
    H = false, V.size && history.pushState(Ve, ``);
    return;
  }
  if (Ue()) document.body.dispatchEvent(new KeyboardEvent(`keydown`, { key: `Escape`, bubbles: true, cancelable: true }));
  else if (![...V.values()].some(Boolean) || Date.now() - He < 2e3) {
    if (B) {
      Be.exitApp();
      return;
    }
    removeEventListener(`popstate`, U), history.back(), setTimeout(We, 600);
    return;
  } else He = Date.now(), r(l(`ui.keys.backExit`));
  B || history.pushState(Ve, ``);
}
function Ge(e2 = () => false, t2 = true) {
  return !B && !V.size && (history.state?.tt !== `back` && (H = false, history.pushState(Ve, ``)), addEventListener(`popstate`, U)), V.set(e2, t2), () => {
    V.delete(e2), !(B || V.size) && (removeEventListener(`popstate`, U), setTimeout(() => {
      !V.size && history.state?.tt === `back` && (H = true, history.back());
    }, 0));
  };
}
var Ke = a, qe = (e2) => e2.complete && e2.naturalWidth > 0, Je = o, Ye = 0, W = { miss: false }, G = class extends O {
  img;
  key = `ui:sketch${++Ye}`;
  sig = ``;
  drawn = ``;
  draw;
  out;
  maxRasterK = 1 / 0;
  share;
  sharedKey = ``;
  blank = false;
  constructor(e2, t2, n2, r2 = 0, i2) {
    super(e2, t2), this.draw = n2, this.out = r2, this.share = i2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  update(e2, t2) {
    t2 && (this.draw = t2), e2 !== this.sig && this.c.active && (this.sig = e2, this.want());
  }
  waiting = false;
  haloSiblings = false;
  paint() {
    super.paint(), this.haloSiblings && this.parent && fe(this.parent), this.want();
  }
  want() {
    this.waiting || (this.waiting = true, ce(this));
  }
  flushPend(e2) {
    return this.waiting ? this.c.active ? !this.c.visible || !le(this.c.parentContainer, e2) ? false : (this.waiting = false, this.redraw(), true) : (this.waiting = false, true) : true;
  }
  ready(e2, t2) {
    return true;
  }
  redraw() {
    if (this.blank) {
      this.drawn = ``;
      return;
    }
    if (this.w <= 0 || this.h <= 0) return;
    let e2 = Math.min(this.k, this.maxRasterK), t2 = e2 < this.k ? this.k / e2 : 1, n2 = Math.ceil(this.out * e2), r2 = Math.max(1, Math.round(this.w * e2) + n2 * 2), i2 = Math.max(1, Math.round(this.h * e2) + n2 * 2), a2 = `${this.sig}|${r2}x${i2}|${t2}`;
    if (a2 === this.drawn) return;
    if (!this.ready(this.w * e2, this.h * e2)) {
      this.drawn = ``;
      return;
    }
    this.drawn = a2;
    let o2 = this.scene.textures, s2 = this.share?.();
    if (s2) {
      let a3 = `ui:sksh:${s2}|${r2}x${i2}`;
      if (!o2.exists(a3) && !d(this.scene, a3, r2, i2, (t3) => this.drawOnce(t3, e2, n2))) {
        this.drawn = ``;
        return;
      }
      this.img.setTexture(a3).setPosition(-n2 * t2, -n2 * t2).setVisible(true), this.maxRasterK < 1 / 0 && this.img.setScale(t2), this.useShared(a3), this.after();
      return;
    }
    if (!d(this.scene, this.key, r2, i2, (t3) => this.drawOnce(t3, e2, n2))) {
      this.drawn = ``;
      return;
    }
    this.img.setTexture(this.key).setPosition(-n2 * t2, -n2 * t2).setVisible(true), this.maxRasterK < 1 / 0 && this.img.setScale(t2), this.useShared(``), this.after();
  }
  drawOnce(e2, t2, n2) {
    e2.translate(n2, n2), W.miss = false, this.draw(e2, t2, this.w * t2, this.h * t2);
    let r2 = !W.miss;
    return W.miss = false, r2;
  }
  after() {
    this.onDrawn?.();
  }
  onDrawn = null;
  useShared(e2) {
    if (e2 === this.sharedKey) return;
    let t2 = this.sharedKey;
    this.sharedKey = e2, e2 && me(this.scene.textures, e2), t2 && pe(this.scene.textures, t2);
  }
  destroy() {
    super.destroy(), this.useShared(``), this.scene && f(this.scene, this.key);
  }
}, Xe = class extends G {
  st = { frac: 1, color: `#2fa866`, warn: false, width: 7, track: `rgba(255,255,255,0.55)` };
  constructor(e2, t2, n2 = {}) {
    super(e2, t2, (e3, t3, n3) => {
      let r2 = this.st, i2 = n3 / 2, a2 = n3 * 46 / 100;
      e3.lineWidth = n3 * r2.width / 100, e3.beginPath(), e3.arc(i2, i2, a2, 0, Math.PI * 2), e3.strokeStyle = r2.track, e3.stroke();
      let o2 = Math.max(0, Math.min(1, r2.frac));
      o2 <= 0 || (e3.lineCap = `round`, e3.beginPath(), e3.arc(i2, i2, a2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * o2), e3.strokeStyle = r2.warn ? `#e04040` : r2.color, e3.stroke());
    }), Object.assign(this.st, n2);
  }
  set(e2, t2 = false, n2 = 240) {
    this.st.frac = Math.round(e2 * n2) / n2, this.st.warn = t2, this.update(`${this.st.frac}|${t2}`);
  }
}, K = /* @__PURE__ */ new Map();
function Ze(e2) {
  let t2 = K.get(e2);
  return t2 ? (t2.refs++, t2.drop &&= (clearTimeout(t2.drop), null), t2.bmp) : null;
}
function Qe(e2) {
  let t2 = K.get(e2);
  !t2 || --t2.refs > 0 || (t2.drop = setTimeout(() => {
    t2.refs > 0 || (K.delete(e2), t2.bmp.close());
  }, 5e3));
}
var $e = class {
  key = ``;
  bmp = null;
  off = typeof createImageBitmap != `function`;
  get(e2, t2, n2, r2) {
    if (!r2 && t2 >= 0.85 && c || this.off) return e2;
    let i2 = Math.max(1, Math.round((r2?.[2] ?? e2.width) * t2)), a2 = Math.max(1, Math.round((r2?.[3] ?? e2.height) * t2)), o2 = `${e2.src}|${i2}x${a2}${r2 ? `|${r2.join(`,`)}` : ``}`;
    if (o2 === this.key || (this.bmp && Qe(this.key), this.key = o2, this.bmp = Ze(o2), this.bmp)) return this.bmp;
    let l2 = { resizeWidth: i2, resizeHeight: a2, resizeQuality: `high` };
    return s(() => this.key === o2 ? fetch(e2.src, { mode: `cors`, credentials: `omit` }).then((e3) => e3.ok ? e3.blob() : Promise.reject(Error(String(e3.status)))).then((e3) => r2 ? createImageBitmap(e3, ...r2, l2) : createImageBitmap(e3, l2)) : Promise.resolve(null)).then((e3) => {
      if (e3) {
        if (this.key !== o2) {
          e3.close();
          return;
        }
        K.has(o2) ? (e3.close(), this.bmp = Ze(o2)) : (K.set(o2, { bmp: e3, refs: 1, drop: null }), this.bmp = e3), n2();
      }
    }, () => {
      this.key === o2 && (this.off = true, n2());
    }), null;
  }
  destroy() {
    this.bmp && Qe(this.key), this.key = ``, this.bmp = null;
  }
}, et = class extends G {
  destroy() {
    this.fit.destroy(), super.destroy();
  }
  pic = null;
  url = ``;
  o;
  fit = new $e();
  constructor(e2, t2, n2 = ``, r2 = {}) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let i2 = this.pic, a2 = this.o;
      if (!i2) return;
      let o2 = p(i2), [s2, c2, l2, u2] = o2 ?? [0, 0, i2.width, i2.height], d2 = Math.max(n3 / l2, r3 / u2) * (a2.zoom ?? 1), f2 = this.fit.get(i2, d2, () => {
      }, o2) ?? i2;
      if (a2.r) {
        let i3 = Math.min(a2.r * t3, n3 / 2, r3 / 2), o3 = a2.flat === `top` ? 0 : i3, s3 = a2.flat === `bottom` ? 0 : i3;
        e3.beginPath(), e3.moveTo(o3, 0), e3.arcTo(n3, 0, n3, r3, o3), e3.arcTo(n3, r3, 0, r3, s3), e3.arcTo(0, r3, 0, 0, s3), e3.arcTo(0, 0, n3, 0, o3), e3.closePath(), e3.clip();
      }
      let m2 = l2 * d2, h2 = u2 * d2, [g2, _2] = a2.focus ?? [0.5, 0.5];
      a2.saturate !== void 0 && a2.saturate !== 1 && (e3.filter = `saturate(${a2.saturate})`), o2 && f2 === i2 ? e3.drawImage(i2, s2, c2, l2, u2, (n3 - m2) * g2, (r3 - h2) * _2, m2, h2) : e3.drawImage(f2, (n3 - m2) * g2, (r3 - h2) * _2, m2, h2), e3.filter = `none`, a2.overlay?.(e3, n3, r3);
    }), this.o = r2, this.haloSiblings = !!r2.overlay, this.src(n2);
  }
  ready(e2, t2) {
    let n2 = this.pic;
    if (!n2) return true;
    let r2 = p(n2), [, , i2, a2] = r2 ?? [0, 0, n2.width, n2.height];
    return !!this.fit.get(n2, Math.max(e2 / i2, t2 / a2) * (this.o.zoom ?? 1), () => {
      this.c.active && this.update(`${this.url}|fit|${e2}x${t2}`);
    }, r2) || !!this.o.eager;
  }
  src(e2, t2) {
    return t2 && (this.o = t2), e2 === this.url && !t2 ? this : (this.url = e2, this.pic = e2 ? o(e2) : null, this.blank = !!e2 && !this.pic, this.pic ? (this.update(`${e2}|1|${JSON.stringify(this.o.focus)}|${this.o.saturate ?? 1}|${this.o.zoom ?? 1}`), this) : (this.update(`${e2}|0`), e2 && m(e2).then((t3) => {
      this.url === e2 && this.c.active && (this.pic = t3, this.blank = false, this.update(`${e2}|1|${JSON.stringify(this.o.focus)}|${this.o.saturate ?? 1}|${this.o.zoom ?? 1}`));
    }), this));
  }
}, tt = 9e3, q = [], J = (e2) => {
  for (let t2 of q.splice(e2).reverse()) t2.off(), t2.scrim.destroy(), t2.veil?.destroy(), t2.root.destroy();
  at(), rt();
}, nt = [1318460, 0.2];
function rt() {
  let e2 = q.findLastIndex((e3) => e3.veil);
  q.forEach((t2, n2) => t2.veil?.setVisible(n2 === e2));
}
var Y = null, it = (e2) => {
  e2.key === `Escape` && !e2.defaultPrevented && q.length && (e2.stopImmediatePropagation(), e2.preventDefault(), ct());
};
function at() {
  q.length && !Y ? (addEventListener(`keydown`, it, { capture: true }), Y = Ge(() => q.length > 0)) : !q.length && Y && (removeEventListener(`keydown`, it, { capture: true }), Y(), Y = null);
}
function ot() {
  J(0);
}
function st(e2) {
  let t2 = q.findIndex((t3) => t3.root === e2);
  t2 >= 0 && J(t2);
}
var ct = () => {
  q.length && J(q.length - 1);
}, lt = () => q.at(-1)?.root ?? null, X = null, ut = (e2) => {
  X = e2;
}, Z = false, dt = null, ft = /* @__PURE__ */ Symbol(`not-tip`);
de((e2, t2) => {
  if (lt() && lt() !== e2.root) return null;
  Z = true, dt = null;
  try {
    t2();
  } catch (e3) {
    if (e3 !== ft) throw e3;
  } finally {
    Z = false;
  }
  return dt;
});
var pt = (e2) => {
  let t2 = q.filter((t3) => t3.root.holder.scene === e2).map((e3) => e3.veil ? [e3.root.holder, e3.scrim, e3.veil] : [e3.root.holder, e3.scrim]);
  return t2.length && X?.holder.scene === e2 && t2.push([X.holder]), t2;
}, mt = null, ht = (e2) => {
  mt = e2;
}, gt = (e2) => {
  if (mt) return mt(e2);
  let t2 = e2.c.getWorldTransformMatrix();
  return { x: t2.tx, y: t2.ty, w: e2.w * e2.k, h: e2.h * e2.k };
}, _t = (e2) => {
  let t2 = e2.win?.frame;
  return t2?.c.active && t2.shown ? gt(t2) : null;
};
function vt(e2, t2) {
  let n2 = lt();
  if (!n2 || n2.holder.scene !== e2) return;
  let r2 = gt(n2.top), i2 = t2.x + t2.w / 2, a2 = t2.y + t2.h / 2;
  return i2 >= r2.x && i2 <= r2.x + r2.w && a2 >= r2.y && a2 <= r2.y + r2.h ? n2 : void 0;
}
function yt(e2, t2, n2, r2, i2 = {}) {
  if (Z && !i2.tip) throw ft;
  let a2 = i2.over ?? (Z ? void 0 : vt(e2, t2)), o2 = Z, s2 = o2 ? q.length : q.findIndex((e3) => e3.root === a2) + 1;
  o2 || J(s2), !o2 && X?.holder.scene && (X.gate = false);
  let c2 = tt + s2 * 2, l2 = o2 ? null : e2.add.zone(0, 0, e2.scale.width, e2.scale.height).setOrigin(0, 0).setDepth(c2 - 1).setInteractive();
  l2?.on(`pointerdown`, (e3, t3, n3, r3) => {
    r3.stopPropagation(), st(p2);
  });
  let d2 = l2 && (i2.dim ?? !i2.tip) ? e2.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setDisplaySize(e2.scale.width, e2.scale.height).setTint(nt[0]).setDepth(c2 - 1) : null;
  d2 && (ee() ? d2.setAlpha(nt[1]) : (d2.setAlpha(0), e2.tweens.add({ targets: d2, alpha: nt[1], duration: 120 })));
  let f2 = () => {
    l2?.setSize(e2.scale.width, e2.scale.height), d2?.setDisplaySize(e2.scale.width, e2.scale.height);
  };
  l2 && e2.scale.on(`resize`, f2);
  let p2 = new ve(e2, { depth: c2, lay: i2.fit ? { maxW: r2 } : { w: r2 }, screen: i2.screen ?? e2.sys.settings.key.startsWith(`screen:`), ...i2.zoom && { zoom: i2.zoom }, place: (n3, r3, a3, o3) => {
    let s3 = p2.k, c3 = t2.x / s3, l3 = t2.y / s3, d3 = t2.w / s3, f3 = t2.h / s3;
    if (i2.center) return i2.placed?.(false, true, 0, o3), [Math.max(8, (n3 - a3) / 2), Math.max(8, (r3 - o3) / 2)];
    let m3 = !i2.tip && i2.align !== `start` && u.narrow && !u.short && a3 >= n3 * 0.6 ? Math.max(8, (n3 - a3) / 2) : null;
    if (i2.side) {
      let t3 = _t(e2), u2 = t3 ? Math.max(8, t3.x / s3) : 8, p3 = t3 ? Math.min(n3 - 8, (t3.x + t3.w) / s3) : n3 - 8, h4 = c3 + d3 + 8;
      h4 + a3 > p3 && (h4 = c3 - a3 - 8), h4 < u2 && (h4 = c3 + d3 + 8, h4 + a3 > n3 - 8 && (h4 = c3 - a3 - 8)), h4 < 8 ? h4 = m3 ?? Math.max(8, Math.min(n3 - a3 - 8, c3 + d3 / 2 - a3 / 2)) : m3 !== null && (h4 = m3);
      let g4 = t3 && o3 <= t3.h / s3 - 16 ? Math.min(r3 - 8, (t3.y + t3.h) / s3 - 8) : r3 - 8, _3 = i2.placed ? Math.max(8, l3 + f3 / 2 - 24) : l3, v3 = _3 + o3 > g4 ? Math.max(8, g4 - o3) : _3, y3 = h4 >= c3 + d3 - 0.5, b3 = h4 + a3 <= c3 + 0.5, x3 = l3 + f3 / 2 - v3;
      return i2.placed?.((y3 || b3) && x3 >= 16 && x3 <= o3 - 16, true, 0, o3, y3 ? `l` : `r`, x3, a3), [h4, v3];
    }
    let h3 = m3 ?? Math.max(8, Math.min(n3 - a3 - 8, i2.align === `start` ? c3 : c3 + d3 / 2 - a3 / 2)), g3 = i2.inFrame && m3 === null ? _t(e2) : null;
    if (g3) {
      let e3 = Math.max(8, g3.x / s3 + 14), t3 = Math.min(n3 - 8, (g3.x + g3.w) / s3 - 14);
      t3 - e3 >= a3 && (h3 = Math.max(e3, Math.min(t3 - a3, h3)));
    }
    let _2 = i2.gap ?? 6, v2 = l3 + f3 + _2, y2 = l3 - o3 - _2, b2 = v2 + o3 <= r3 - 8 || y2 < 8, x2 = Math.max(8, Math.min(b2 ? v2 : y2, r3 - o3 - 8)), S2 = c3 + d3 / 2 - h3;
    return i2.placed?.(Math.abs(x2 - (b2 ? v2 : y2)) < 0.5 && S2 >= 12 && S2 <= a3 - 12, b2, S2, o3), [h3, x2];
  } });
  o2 || p2.top.c.setInteractive(new M.Geom.Rectangle(0, 0, 1, 1), M.Geom.Rectangle.Contains);
  try {
    n2(p2.top, p2), p2.layout(true);
  } catch (t3) {
    throw e2.scale.off(`resize`, f2), l2?.destroy(), d2?.destroy(), p2.destroy(), t3;
  }
  let m2 = () => p2.layout();
  e2.events.on(M.Scenes.Events.POST_UPDATE, m2);
  let h2 = () => st(p2), g2 = () => {
    e2.events?.off(M.Scenes.Events.POST_UPDATE, m2), e2.events?.off(M.Scenes.Events.SHUTDOWN, h2), e2.events?.off(M.Scenes.Events.DESTROY, h2), e2.scale?.off(`resize`, f2);
  };
  return l2 ? (q.push({ root: p2, scrim: l2, veil: d2, off: g2 }), at(), rt(), e2.events.once(M.Scenes.Events.SHUTDOWN, h2), e2.events.once(M.Scenes.Events.DESTROY, h2)) : (p2.holder.once(M.GameObjects.Events.DESTROY, g2), ut(p2), dt = p2), p2;
}
var bt = { r: w.lg, fill: `#ffffff`, drop: [[2, 0, x(0.24)], [18, 46, `rgba(10,14,30,0.4)`]], cloud: 124 }, xt = (e2, t2 = 10) => {
  let n2 = e2.screen ? t2 : _e(t2);
  return new G(e2, { w: n2, h: n2 }, (e3, t3, n3, r2) => {
    e3.strokeStyle = y, e3.lineWidth = 2 * t3, e3.lineCap = `round`, e3.beginPath(), e3.moveTo(t3, t3), e3.lineTo(n3 - t3, r2 - t3), e3.moveTo(n3 - t3, t3), e3.lineTo(t3, r2 - t3), e3.stroke();
  });
}, St = { r: w.pill, fill: [[0, `#ffffff`], [1, `#e8edf6`]], drop: [[2, 6, x(0.28)]] }, Ct = (e2, t2) => {
  let n2 = t2 * 0.38;
  return new G(e2, { w: n2, h: n2 }, (e3, n3, r2, i2) => {
    let a2 = t2 * 0.05 * n3;
    e3.strokeStyle = C.navy900, e3.lineWidth = Math.max(2 * n3, t2 * 0.11 * n3), e3.lineCap = `round`, e3.beginPath(), e3.moveTo(a2, a2), e3.lineTo(r2 - a2, i2 - a2), e3.moveTo(r2 - a2, a2), e3.lineTo(a2, i2 - a2), e3.stroke();
  });
}, wt = class extends E {
  constructor(e2, t2, n2, r2) {
    let i2 = (r2 ?? (u.narrow ? 24 : 28)) * T() * e2.tz / e2.k;
    let dims = { w: i2, h: i2, ...t2 };
    if (u.touch) {
      dims.w = touchUnits(e2, 44, popupPixelRatio, dims.w);
      dims.h = touchUnits(e2, 44, popupPixelRatio, dims.h);
      dims.minW = touchUnits(e2, 44, popupPixelRatio, dims.minW ?? 0);
      dims.minH = touchUnits(e2, 44, popupPixelRatio, dims.minH ?? 0);
    }
    super(e2, { dir: `row`, align: `center`, justify: `center`, ...dims }, `pop-x4`, St), this.add(Ct(e2, dims.w)), this.onTap(n2);
  }
}, Tt = class extends E {
  constructor(e2, t2, n2) {
    if (u.touch) t2 = touchUnits(e2, 44, popupPixelRatio, t2);
    super(e2, { w: t2, h: t2, dir: `row`, align: `center`, justify: `center` }, `pop-x4`, St), this.add(Ct(e2, t2)), this.onTap(n2);
  }
};
function Et(e2, t2) {
  if (typeof t2 == `function`) {
    let n2 = ge(() => {
      v.sec, e2.text = t2();
    });
    e2.c.once(M.GameObjects.Events.DESTROY, n2);
  }
  return e2;
}
var Dt = (e2) => typeof e2 == `function` ? e2() : e2, Ot = 18, kt = 9, At = 11, Q = [12, 16, 14, 16], jt = (e2) => {
  let t2 = e2.scale.width / ie();
  return Math.min(u.narrow ? t2 * 0.8 : re(340), t2 - 16);
};
function Mt(e2, t2) {
  let n2 = `up`, r2 = Ot, i2 = e2.add(new G(t2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e3, t3, i3, a2) => {
    let o2 = i3 / r2 * kt, s2 = i3 / 2, c2 = t3, l2 = { up: [[c2, a2], [s2, a2 - o2], [i3 - c2, a2]], down: [[c2, 0], [s2, o2], [i3 - c2, 0]], l: [[i3, c2], [i3 - o2, s2], [i3, a2 - c2]], r: [[0, c2], [o2, s2], [0, a2 - c2]] }, u2 = { up: [-4 * t3, -4 * t3, i3 + 8 * t3, a2 - t3 + 4 * t3], down: [-4 * t3, t3, i3 + 8 * t3, a2 + 4 * t3], l: [-4 * t3, -4 * t3, i3 - t3 + 4 * t3, a2 + 8 * t3], r: [t3, -4 * t3, i3 + 4 * t3, a2 + 8 * t3] }, d2 = l2[n2], f2 = () => {
      e3.beginPath(), e3.moveTo(...d2[0]), e3.lineTo(...d2[1]), e3.lineTo(...d2[2]), e3.closePath(), e3.fill(), e3.stroke();
    };
    e3.fillStyle = e3.strokeStyle = `#ffffff`, e3.lineWidth = 2 * t3, e3.lineJoin = `round`, e3.save(), e3.beginPath(), e3.rect(...u2[n2]), e3.clip(), e3.shadowColor = `rgba(10,14,30,0.28)`, e3.shadowBlur = 4 * t3, f2(), e3.restore(), f2();
  }, 4, () => `tip-tail2-${n2}`));
  return (e3, t3, a2, o2, s2, c2, l2) => {
    i2.c.setVisible(e3), e3 && (n2 = s2 || (t3 ? `up` : `down`), i2.lay.abs = s2 === `l` ? { x: -17, y: Math.round((c2 ?? 0) - r2 / 2) } : s2 === `r` ? { x: (l2 ?? 0) - 1, y: Math.round((c2 ?? 0) - r2 / 2) } : { x: Math.round(a2 - r2 / 2), y: t3 ? -17 : o2 - 1 }, i2.update(n2));
  };
}
var $ = 9;
function Nt(e2) {
  return new G(e2, { w: $, h: $ }, (e3, t2, n2, r2) => {
    let i2 = n2 / $;
    e3.fillStyle = C.gold400, e3.strokeStyle = C.gold700, e3.lineWidth = 1.2 * i2, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(n2 / 2, i2), e3.lineTo(n2 - i2, r2 / 2), e3.lineTo(n2 / 2, r2 - i2), e3.lineTo(i2, r2 / 2), e3.closePath(), e3.fill(), e3.stroke();
  }, 0, () => `tip-dot2`);
}
function Pt(e2, t2, n2, r2, i2) {
  let a2 = t2.fs(`lg`), o2 = e2.add(new O(t2, { dir: `row`, align: `start`, gap: 8 }));
  i2 && o2.add(new O(t2, { pad: [Math.max(0, a2 * 1.45 / t2.k / 2 - $ / 2), 0, 0, 0], shrink: 0 })).add(Nt(t2)), o2.add(new N(t2, { shrink: 1 }, { px: a2, weight: i2 ? 500 : 600, color: C.ink900 }, 1.45, 0, n2)).setWrap(i2 ? r2 - $ - 8 : r2);
}
function Ft(e2, t2, n2, r2 = ``) {
  let i2 = jt(e2), a2;
  yt(e2, t2, (e3, t3) => {
    let o2 = e3.add(new E(t3, { dir: `col`, align: `stretch`, gap: 8, pad: Q, grow: 1 }, `pop-face`, bt));
    o2.cloudIf = () => false;
    let s2 = i2 - Q[1] - Q[3], c2 = r2.split(`
`).filter(Boolean);
    if (n2 && Et(o2.add(new D(t3, {}, { px: t3.fs(c2.length ? `x2` : `lg`), weight: c2.length ? 800 : 600, color: C.ink900, wrap: s2, lineSpacing: c2.length ? 0 : 2 }, Dt(n2))), n2), c2.length) {
      let e4 = o2.add(new O(t3, { dir: `col`, align: `stretch`, gap: 4 })), r3 = !!n2 || c2.length > 1;
      for (let n3 of c2) Pt(e4, t3, n3, s2, r3);
    }
    a2 = Mt(e3, t3);
  }, i2, { screen: false, tip: true, fit: true, gap: At, placed: (...e3) => a2?.(...e3) });
}
var It = { body: C.ink900, muted: C.ink700, faint: C.ink500, accent: C.blue500, warn: `#a86a00`, success: `#1f8a5a` }, Lt = (e2) => e2 && e2.startsWith(`#`) ? e2 : It[e2 ?? `body`] ?? C.ink900;
function Rt(e2, t2, n2) {
  let r2 = jt(e2), i2 = r2 - Q[1] - Q[3], a2;
  yt(e2, t2, (e3, t3) => {
    let r3 = e3.add(new E(t3, { dir: `col`, align: `stretch`, gap: 8, pad: Q, grow: 1 }, `pop-face`, bt));
    r3.cloudIf = () => false;
    let o2 = r3.add(new O(t3, { dir: `row`, gap: 10, align: `center` })), s2 = u.narrow ? 38 / 1.15 : 44;
    if (n2.head.icon) {
      let e4 = o2.add(new ze(t3, {}, s2));
      e4.setIcon(n2.head.icon, n2.head.iconColor), e4.tint = n2.head.tint;
    }
    let c2 = o2.add(new O(t3, { dir: `col`, gap: 2, grow: 1, align: `stretch` })), l2 = c2.add(new O(t3, { dir: `row`, justify: `between`, align: `center`, gap: 6 }));
    l2.add(new D(t3, { shrink: 1 }, { px: t3.fs(`x2`), weight: 800, color: n2.head.titleColor ?? C.ink900 }, n2.head.title)), n2.head.right && Et(l2.add(new D(t3, { shrink: 0 }, { px: t3.fs(`xs`), weight: 600, color: C.ink500 }, Dt(n2.head.right))), n2.head.right), n2.head.sub && c2.add(new D(t3, {}, { px: t3.fs(`sm`), weight: 500, color: C.ink500, wrap: i2 - (n2.head.icon ? s2 * he() + 10 : 0) }, n2.head.sub));
    let d2 = r3.add(new O(t3, { dir: `col`, align: `stretch`, gap: 4 }));
    for (let e4 of n2.lines) e4.text && d2.add(new D(t3, {}, { px: t3.fs(`lg`), weight: e4.tone === `body` || !e4.tone ? 600 : 500, color: Lt(e4.tone), wrap: i2, lineSpacing: 2 }, e4.text));
    d2.shown = d2.kids.length > 0, a2 = Mt(e3, t3);
  }, r2, { screen: false, tip: true, gap: At, placed: (...e3) => a2?.(...e3) });
}
export { Ce as A, qe as C, Oe as D, Ge as E, be as F, P as M, Se as N, ze as O, xe as P, W as S, Je as T, Mt as _, ht as a, Xe as b, ct as c, vt as d, pt as f, Ft as g, Rt as h, gt as i, N as j, De as k, yt as l, ut as m, wt as n, st as o, lt as p, Tt as r, ot as s, bt as t, xt as u, et as v, Ke as w, G as x, $e as y };
