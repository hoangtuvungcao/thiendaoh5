// Thiên Kiếp Lục — src/game/ui/pop.kd.js
import { D as registerLiveBackGuard } from "./pop.js";
import { r as e } from "../core/rolldownRuntime.kd.js";
import { t } from "../core/dist.kd.js";
import { u as n } from "../core/notices.kd.js";
import { o as r } from "../core/memory.js";
import { _ as i, v as a } from "../core/t.kd.js";
import { _ as o, f as s, h as c } from "../network/track.kd.js";
import { c as l, d as u, h as d, i as f, l as p, s as m, u as h, v as g, y as _ } from "../engine/tex.kd.js";
import { t as v } from "../core/art.kd2.js";
import { m as y, p as b } from "../core/windows.kd.js";
import { a as x } from "../core/indexClient.kd.js";
import { i as S } from "../engine/dpr.js";
import { t as ee } from "../engine/phaser.kd.js";
import { D as te, J as ne, L as re, V as C, Z as w, a as ie, c as ae, et as T, g as oe, h as se, i as E, k as ce, l as le, lt as D, m as ue, n as O, nt as k, r as A, st as j, tt as de, ut as M, y as fe, z as pe } from "./node.kd.js";
import { o as N, r as P } from "./parts.kd.js";
import { D as me, E as F, I as he, M as ge, v as _e } from "./layout.kd.js";
import { t as ve } from "../core/esm.kd.js";
import { touchUnits } from "./touchUiMetrics.js";
var I = e(ee(), 1), L = class extends O {
  lh;
  max;
  px;
  wrapW = 0;
  sw;
  constructor(e2, t2, n2, r2 = 1.45, i2 = 0, a2 = ``) {
    super(e2, t2, n2, a2), this.lh = r2, this.max = i2, this.px = this.fontPx, this.sw = n2.halo ? n2.stroke ?? 3.5 : 0;
  }
  get strokePx() {
    return this.sw ? Math.max(1, this.sw * C() * this.root.tz) : 0;
  }
  style(e2) {
    let t2 = `halo` in e2 ? e2.halo ? e2.stroke ?? (this.sw || 3.5) : 0 : e2.stroke !== void 0 && this.sw ? e2.stroke : this.sw, n2 = e2.px === void 0 ? this.px : ae(e2.px);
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
    this.style(e2 ? { wrap: e2, lineSpacing: (this.lh * this.px - t2 - this.strokePx) / (C() * this.root.tz), maxLines: this.max } : { wrap: void 0, lineSpacing: void 0, maxLines: this.max });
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
}, ye = null, be = (e2, t2) => (ye ??= document.createElement(`canvas`).getContext(`2d`), ye.font = e2, ye.measureText(t2).width), xe = (e2, t2 = `#ffffff`, n2 = 4, r2 = false) => ({ px: e2, weight: 700, color: t2, halo: w.navy900, stroke: n2, shadowY: 0, ...r2 && { italic: r2 } });
function Se(e2, t2, n2, r2 = 0.8) {
  let i2 = e2.boxW / e2.k * t2 / e2.fontPx, a2 = i2 > n2 ? Math.max(t2 * r2, t2 * n2 / i2) : t2;
  e2.style({ px: a2 });
  let o2 = e2.boxW / e2.k;
  if (o2 > n2 + 0.5 && a2 > t2 * r2) {
    let i3 = Math.max(t2 * r2, a2 * n2 / o2);
    return e2.style({ px: i3 }), i3;
  }
  return a2;
}
function Ce(e2, t2, n2, r2 = 0.8) {
  e2.style({ px: t2 });
  let i2 = e2.fontCtx(), a2 = Math.max(0, ...e2.text.split(/[^\S\u00a0]+/).map((e3) => i2.measureText(e3).width)) / e2.k, o2 = a2 > n2 * 0.97 ? Math.max(t2 * r2, t2 * n2 * 0.97 / a2) : t2;
  return o2 !== t2 && e2.style({ px: o2 }), o2;
}
var we = class {
  ls = [];
  px = [];
  fit(e2, t2, n2) {
    this.ls.push(e2), this.px.push(Se(e2, t2, n2));
    let r2 = Math.min(...this.px);
    for (let e3 of this.ls) e3.style({ px: r2 });
  }
}, R = 48, Te = 4;
function Ee(e2, t2, n2, r2 = 0.55, i2 = false) {
  let a2 = `kd-modern:ui:sweep${i2 ? `L` : ``}${r2}@${t2}x${n2.toFixed(1)}`;
  if (e2.textures.exists(a2)) return a2;
  let o2 = e2.textures.createCanvas(a2, t2 * R, t2), s2 = o2.context;
  for (let e3 = 0; e3 < R; e3++) {
    let a3 = e3 * t2, c2 = e3 / R * Math.PI * 2;
    s2.save(), s2.beginPath(), s2.roundRect(a3, 0, t2, t2, n2), s2.clip(), s2.fillStyle = i2 ? `rgba(255,255,255,${r2})` : M(r2), s2.beginPath(), s2.moveTo(a3 + t2 / 2, t2 / 2), s2.arc(a3 + t2 / 2, t2 / 2, t2, -Math.PI / 2, -Math.PI / 2 + c2), s2.closePath(), s2.fill(), s2.restore(), o2.add(e3, 0, a3, 0, t2, t2);
  }
  return o2.refresh(), a2;
}
function De(e2, t2, n2, r2, i2, a2, o2, s2 = 0) {
  let c2 = e2.textures.exists(t2) ? e2.textures.getFrame(t2) : null;
  if (!c2 && !o2) return null;
  let l2 = c2?.realWidth ?? o2.naturalWidth, u2 = c2?.realHeight ?? o2.naturalHeight;
  n2 = Math.max(1, Math.round(n2));
  let f2 = Math.min(n2 / l2, n2 / u2, 1), p2 = Math.max(1, Math.round(l2 * f2)), m2 = Math.max(1, Math.round(u2 * f2)), h2 = `${t2}~${p2}x${m2}${r2 ? `#g${r2}` : ``}${i2 ? `#s${i2.toFixed(2)}` : ``}${a2 === true ? `#o` : a2 ? `#r${a2.toFixed(1)}` : ``}${s2 ? `#w${s2.toFixed(1)}` : ``}`;
  if (e2.textures.exists(h2)) return h2;
  let g2 = c2?.source.image ?? o2;
  return fe(g2, c2?.cutX ?? 0, c2?.cutY ?? 0, c2?.cutWidth ?? l2, c2?.cutHeight ?? u2, p2, m2, (t3, n3, o3, c3, l3) => d(e2, h2, p2, m2, (e3) => {
    e3.imageSmoothingEnabled = true, e3.imageSmoothingQuality = `high`, a2 === true ? (e3.beginPath(), e3.arc(p2 / 2, m2 / 2, Math.max(p2, m2) / 2, 0, Math.PI * 2), e3.clip()) : a2 && (e3.beginPath(), B(e3, 0, 0, p2, m2, a2), e3.clip());
    let u3 = s2 ? Math.min((p2 - 2 * s2) / p2, (m2 - 2 * s2) / m2) : 1, d2 = p2 * u3, f3 = m2 * u3, h3 = (p2 - d2) / 2, g3 = (m2 - f3) / 2;
    if (s2) {
      let r3 = document.createElement(`canvas`);
      r3.width = p2, r3.height = m2;
      try {
        let i3 = r3.getContext(`2d`);
        if (i3) {
          i3.imageSmoothingEnabled = true, i3.imageSmoothingQuality = `high`, i3.drawImage(t3, n3, o3, c3, l3, h3, g3, d2, f3);
          let a3 = i3.getImageData(0, 0, p2, m2), u4 = a3.data;
          for (let e4 = 0; e4 < u4.length; e4 += 4) u4[e4] = u4[e4 + 1] = u4[e4 + 2] = 255, u4[e4 + 3] = u4[e4 + 3] >= 128 ? 255 : 0;
          i3.putImageData(a3, 0, 0);
          for (let t4 = 0; t4 < 16; t4++) {
            let n4 = t4 / 16 * Math.PI * 2;
            e3.drawImage(r3, Math.cos(n4) * s2, Math.sin(n4) * s2);
          }
        }
      } catch {
      } finally {
        r3.width = r3.height = 0;
      }
    }
    if (i2 && (e3.shadowColor = M(0.28), e3.shadowOffsetY = i2, e3.shadowBlur = i2), e3.drawImage(t3, n3, o3, c3, l3, h3, g3, d2, f3), e3.shadowColor = `transparent`, r2) try {
      let t4 = e3.getImageData(0, 0, p2, m2), n4 = t4.data, i3 = 1 - r2;
      for (let e4 = 0; e4 < n4.length; e4 += 4) {
        let t5 = n4[e4], r3 = n4[e4 + 1], a3 = n4[e4 + 2];
        n4[e4] = (0.2126 + 0.7874 * i3) * t5 + (0.7152 - 0.7152 * i3) * r3 + (0.0722 - 0.0722 * i3) * a3, n4[e4 + 1] = (0.2126 - 0.2126 * i3) * t5 + (0.7152 + 0.2848 * i3) * r3 + (0.0722 - 0.0722 * i3) * a3, n4[e4 + 2] = (0.2126 - 0.2126 * i3) * t5 + (0.7152 - 0.7152 * i3) * r3 + (0.0722 + 0.9278 * i3) * a3;
      }
      e3.putImageData(t4, 0, 0);
    } catch {
    }
  })) ? h2 : null;
}
var z = /* @__PURE__ */ new WeakMap();
function Oe(e2, t2, n2, r2, i2 = 0, a2 = 0, o2 = false, s2 = 0) {
  if (!t2 || !i2 && !a2 && !o2 && !s2) {
    z.delete(e2), e2.src(t2, n2);
    return;
  }
  let c2 = `${t2}|${n2}|@${Math.round(r2)}|${i2}|${a2}|${o2}|${s2}`;
  if (z.get(e2) === c2) return;
  z.set(e2, c2);
  let l2 = e2.scene, u2 = l2.textures.exists(t2);
  e2.src(``);
  let d2 = (n3) => {
    e2.c.active && z.get(e2) === c2 && ue({ scene: l2, flushPend(u3) {
      if (!e2.c.active || z.get(e2) !== c2) return true;
      if (!oe(e2.c, u3)) return false;
      if (!n3 && !l2.textures.exists(t2)) return z.delete(e2), true;
      let d3 = De(l2, t2, r2, i2, a2, o2, n3, s2);
      return d3 ? (e2.src(d3), true) : false;
    } });
  };
  u2 ? d2(null) : n2 ? p(n2).then(d2) : z.delete(e2);
}
var ke = class extends ie {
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
    let r2 = e2 ? N(e2, t2 ?? w.navy800) : null;
    return Oe(this, r2?.key ?? ``, r2?.url, this.size * this.k, 0, 0, false, this.rim * this.k), this;
  }
};
function Ae(e2) {
  let t2 = e2.tint, n2 = { bg: `sky`, inset: [[0, -2, 0, 0, D(w.navy800, 0.12)]], outer: [[4, 0, M(0.12)]], ring: false }, r2 = [0, 0, 0, 1, `rgba(255,255,255,0.55)`], i2 = [6, 1, D(w.gold300, 0.75)], a2 = [9, 2, j(w.rose500, 70, w.gold300)];
  return e2.bare && !e2.selected && !e2.over ? { bg: `none`, inset: [], outer: [], ring: false } : e2.glass && !e2.selected && !e2.over ? { bg: `glass`, inset: [r2, [0, -2, 0, 0, D(w.navy800, 0.1)]], outer: [[5, 0, M(0.14)]], ring: false } : (t2 && (n2.bg = { tint: t2 }, n2.inset = [r2, [0, -3, 0, 0, j(t2, 55, w.navy900)]]), e2.ink && (n2.bg = `none`, n2.inset = [], n2.outer = [], n2.halo = t2), e2.plate && (n2.bg = `none`, n2.inset = []), e2.glow && t2 && (n2.inset = [r2, [0, -3, 0, 0, j(t2, 55, w.navy900)]], n2.outer = [[8, 2, D(t2, 0.7)]]), (e2.aura === 1 || e2.aura === 2) && (n2.inset = [r2], n2.outer = [i2]), e2.aura === 3 && (n2.inset = [r2], n2.outer = [a2]), e2.empty && (n2.bg = `empty`, n2.inset = [[0, 2, 3, 0, M(0.08)], [0, -1, 0, 0, `rgba(255,255,255,0.55)`]], n2.outer = []), e2.selected && (n2.ring = true, n2.inset = [], n2.outer = [[10, 2, `rgba(255,190,50,0.8)`]]), e2.over && (n2.bg = `jade`, n2.inset = [], n2.outer = [[0, 2, D(w.jade500, 0.35)]]), e2.plate && !e2.empty && (e2.aura === 3 ? (n2.inset = [], n2.outer = [a2]) : e2.aura ? (n2.inset = [], n2.outer = [i2]) : e2.glow && t2 && (n2.inset = [], n2.outer = [[8, 2, D(t2, 0.7)]])), n2);
}
function B(e2, t2, n2, r2, i2, a2) {
  e2.roundRect(t2, n2, r2, i2, Math.max(0, Math.min(a2, r2 / 2, i2 / 2)));
}
function je(e2, t2, n2, r2) {
  let i2 = Math.max(0, ...t2.outer.map(([e3, t3]) => e3 + t3), t2.ring ? 3 : 0, t2.halo ? Te : 0), a2 = Math.ceil(i2 * r2) + 2, o2 = `kd-modern:ui:slotf:${JSON.stringify(t2)}@${n2}x${r2.toFixed(3)}`;
  if (e2.textures.exists(o2)) return { key: o2, pad: a2 };
  let s2 = n2 + a2 * 2;
  return d(e2, o2, s2, s2, (e3) => Me(e3, t2, s2, n2, r2, a2)) ? { key: o2, pad: a2 } : null;
}
function Me(e2, t2, n2, r2, i2, a2) {
  let o2 = k.md * i2, s2 = n2 * 3;
  for (let [n3, c3, l3] of [...t2.outer].reverse()) e2.save(), n3 ? (e2.shadowColor = l3, e2.shadowBlur = n3 * i2, e2.shadowOffsetX = s2, e2.translate(-s2, 0), e2.fillStyle = `#000`) : e2.fillStyle = l3, e2.beginPath(), B(e2, a2 - c3 * i2, a2 - c3 * i2, r2 + c3 * i2 * 2, r2 + c3 * i2 * 2, o2 + c3 * i2), e2.fill(), e2.restore();
  t2.outer.length && (e2.save(), e2.globalCompositeOperation = `destination-out`, e2.beginPath(), B(e2, a2, a2, r2, r2, o2), e2.fill(), e2.restore()), t2.ring && (e2.fillStyle = `#ffffff`, e2.beginPath(), B(e2, a2 - 3 * i2, a2 - 3 * i2, r2 + 6 * i2, r2 + 6 * i2, o2 + 3 * i2), B(e2, a2, a2, r2, r2, o2), e2.fill(`evenodd`));
  let c2 = a2, l2 = r2, u2 = o2;
  if (t2.halo) {
    let o3 = a2 + r2 / 2, s3 = e2.createRadialGradient(o3, o3, 0, o3, o3, r2 / 2 + Te * i2);
    s3.addColorStop(0, D(t2.halo, 0.95)), s3.addColorStop(0.7, D(t2.halo, 0.6)), s3.addColorStop(1, D(t2.halo, 0)), e2.fillStyle = s3, e2.fillRect(0, 0, n2, n2);
  }
  if (t2.bg !== `none`) {
    if (e2.save(), e2.beginPath(), B(e2, c2, c2, l2, l2, u2), e2.clip(), t2.bg === `jade`) e2.fillStyle = w.jade100;
    else if (t2.bg === `glass`) {
      let t3 = e2.createLinearGradient(0, c2, 0, c2 + l2);
      t3.addColorStop(0, `rgba(255,255,255,0.8)`), t3.addColorStop(1, `rgba(233,241,252,0.62)`), e2.fillStyle = t3;
    } else if (t2.bg === `sky` || t2.bg === `empty`) {
      let n3 = e2.createLinearGradient(0, c2, 0, c2 + l2);
      t2.bg === `sky` ? (n3.addColorStop(0, `#ffffff`), n3.addColorStop(1, w.sky200)) : (n3.addColorStop(0, w.sky100), n3.addColorStop(1, w.sky200)), e2.fillStyle = n3;
    } else {
      let n3 = t2.bg.tint, r3 = 160 * Math.PI / 180, i3 = Math.sin(r3), a3 = -Math.cos(r3), o3 = l2 * (Math.abs(i3) + Math.abs(a3)), s3 = c2 + l2 / 2, u3 = e2.createLinearGradient(s3 - i3 * o3 / 2, s3 - a3 * o3 / 2, s3 + i3 * o3 / 2, s3 + a3 * o3 / 2);
      u3.addColorStop(0, j(n3, 38, `#ffffff`)), u3.addColorStop(0.55, j(n3, 82, `#ffffff`)), u3.addColorStop(1, j(n3, 88, w.navy800)), e2.fillStyle = u3;
    }
    if (e2.fillRect(c2, c2, l2, l2), typeof t2.bg == `object`) {
      let t3 = c2 + l2 * 0.24, n3 = c2 + l2 * 0.16, r3 = Math.hypot(l2 * 0.76, l2 * 0.84), i3 = e2.createRadialGradient(t3, n3, 0, t3, n3, r3);
      i3.addColorStop(0, `rgba(255,255,255,0.9)`), i3.addColorStop(0.42, `rgba(255,255,255,0)`), i3.addColorStop(1, `rgba(255,255,255,0)`), e2.fillStyle = i3, e2.fillRect(c2, c2, l2, l2);
    }
    for (let [n3, r3, a3, o3, d2] of [...t2.inset].reverse()) e2.save(), a3 ? (e2.shadowColor = d2, e2.shadowBlur = a3 * i2, e2.shadowOffsetX = s2, e2.translate(-s2, 0), e2.fillStyle = `#000`) : e2.fillStyle = d2, e2.beginPath(), e2.rect(c2 - l2, c2 - l2, l2 * 3, l2 * 3), B(e2, c2 + (n3 + o3) * i2, c2 + (r3 + o3) * i2, l2 - o3 * i2 * 2, l2 - o3 * i2 * 2, u2 - o3 * i2), e2.fill(`evenodd`), e2.restore();
    e2.restore();
  }
}
var V = 60, H = 10, Ne = { 2: [[0, D(w.gold500, 0)], [0.5, D(w.gold500, 0)], [0.64, D(w.gold500, 0.7)], [0.72, w.gold300], [0.76, `#ffffff`], [0.8, w.gold300], [0.86, D(w.gold500, 0.7)], [0.96, D(w.gold500, 0)], [1, D(w.gold500, 0)]], 3: [[0, D(w.rose600, 0)], [0.04, D(w.rose600, 0)], [0.14, w.rose600], [0.19, w.rose500], [0.23, `#ffffff`], [0.28, w.gold300], [0.42, D(w.gold300, 0)], [0.54, D(w.rose600, 0)], [0.64, w.rose600], [0.69, w.rose500], [0.73, `#ffffff`], [0.78, w.gold300], [0.92, D(w.gold300, 0)], [1, D(w.gold300, 0)]] };
function Pe(e2, t2) {
  let n2 = [[0, D(e2[0], 0)]];
  for (let r2 = 0; r2 < t2; r2++) {
    let i2 = r2 / t2, a2 = 1 / t2, o2 = e2[r2 % e2.length], s2 = e2[(r2 + 1) % e2.length];
    n2.push([i2 + a2 * 0.38, D(o2, 0)], [i2 + a2 * 0.56, D(o2, 0.8)], [i2 + a2 * 0.68, o2], [i2 + a2 * 0.74, `#ffffff`], [i2 + a2 * 0.8, s2], [i2 + a2 * 0.9, D(s2, 0.75)], [i2 + a2 * 0.98, D(s2, 0)]);
  }
  return n2.push([1, D(e2[0], 0)]), n2;
}
function Fe(e2, t2, n2, r2) {
  let i2 = r2 / 2, a2 = ((e2 + 0.125) % 1 + 1) % 1 * 4, o2 = Math.floor(a2), s2 = a2 - o2;
  return o2 === 0 ? [t2 - i2 + s2 * r2, n2 - i2] : o2 === 1 ? [t2 + i2, n2 - i2 + s2 * r2] : o2 === 2 ? [t2 + i2 - s2 * r2, n2 + i2] : [t2 - i2, n2 + i2 - s2 * r2];
}
function Ie(e2, t2, n2, r2, i2, a2, o2 = 4) {
  let s2 = `kd-modern:ui:aur2${t2}r${o2}@${r2}x${i2}x${a2.toFixed(3)}`;
  if (e2.textures.exists(s2)) return s2;
  let c2 = Math.ceil(V / H), l2 = i2 * a2, u2 = r2 - l2 * 2, f2 = o2 * a2, p2 = n2.find(([, e3]) => e3 === `#ffffff`)?.[0] ?? 0.75, m2 = u2 - f2;
  if (!d(e2, s2, r2 * H, r2 * c2, (e3) => {
    for (let t3 = 0; t3 < V; t3++) {
      let i3 = t3 % H * r2, o3 = Math.floor(t3 / H) * r2, s3 = i3 + r2 / 2, c3 = o3 + r2 / 2, [u3, d2] = Fe(t3 / V, s3, c3, m2), h3 = e3.createConicGradient(Math.atan2(d2 - c3, u3 - s3) - p2 * Math.PI * 2, s3, c3);
      for (let [e4, t4] of n2) h3.addColorStop(e4, t4);
      e3.save(), e3.beginPath(), e3.rect(i3, o3, r2, r2), e3.clip(), e3.strokeStyle = h3;
      for (let [t4, n3, r3] of [[f2 * 2.2, 2.2 * a2, 0.45], [f2 * 0.95, 0.7 * a2, 1]]) e3.globalAlpha = r3, e3.filter = `blur(${n3}px)`, e3.lineWidth = t4, e3.beginPath(), B(e3, i3 + l2 + f2 / 2, o3 + l2 + f2 / 2, m2, m2, Math.max(1, (k.md - 2) * a2)), e3.stroke();
      e3.restore();
    }
  })) return ``;
  let h2 = e2.textures.get(s2);
  for (let e3 = 0; e3 < V; e3++) h2.add(e3, 0, e3 % H * r2, Math.floor(e3 / H) * r2, r2, r2);
  return s2;
}
function Le(e2, t2, n2) {
  let r2 = `kd-modern:ui:pips${t2}@${n2.toFixed(3)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = t2.length, a2 = Math.ceil((i2 * 6 + (i2 - 1) * 2 + 4) * n2), o2 = Math.ceil(10 * n2);
  return d(e2, r2, a2, o2, (e3) => {
    for (let r3 = 0; r3 < i2; r3++) e3.save(), e3.translate((2 + r3 * 8 + 3) * n2, 5 * n2), e3.rotate(Math.PI / 4), e3.fillStyle = w.navy800, e3.fillRect(-3 * n2, -3 * n2, 6 * n2, 6 * n2), e3.fillStyle = t2[r3] === `1` ? w.gold400 : `#ffffff`, e3.fillRect(-2 * n2, -2 * n2, 4 * n2, 4 * n2), e3.restore();
  }) ? r2 : ``;
}
function Re(e2, t2, n2) {
  let r2 = `kd-modern:ui:bnd${t2}@${n2.toFixed(3)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = Math.ceil(12 * n2), a2 = n2;
  return d(e2, r2, i2, i2, (e3) => {
    e3.save(), e3.beginPath(), B(e3, -11 * n2, 0, 23 * n2, 23 * n2, (k.md - t2) * n2), e3.clip();
    let r3 = (t3, r4, i3) => {
      e3.fillStyle = i3, e3.beginPath(), e3.moveTo(a2 + t3, r4), e3.lineTo(a2 + 11 * n2 + t3, r4), e3.lineTo(a2 + 11 * n2 + t3, 11 * n2 + r4), e3.closePath(), e3.fill();
    };
    r3(-n2, n2, `rgba(255,255,255,0.8)`), r3(0, 0, w.jade500), e3.restore();
  }) ? r2 : ``;
}
var ze = (e2) => e2 ? [[0, j(e2, 38, `#ffffff`)], [0.55, j(e2, 82, `#ffffff`)], [0.9, j(e2, 88, w.navy800)], [1, j(e2, 55, w.navy900)]] : [[0, `#ffffff`], [0.85, w.sky200], [1, j(w.navy800, 12, w.sky200)]];
function Be(e2, t2, n2) {
  return n2 === `gem` ? t2 ? { r: k.lg, border: [1, `rgba(255,255,255,0.7)`], fill: `rgba(244,247,253,0.55)`, dash: [1, j(w.navy800, 45, `#c8d2e6`), 4, 3], drop: [[3, 0, M(0.3)]] } : { r: k.lg, inset: [[2, `rgba(255,255,255,0.8)`]], fill: ze(e2), drop: [[3, 0, M(0.3)]] } : t2 ? { r: k.pill, border: [1, j(w.navy800, 40, `#c8d2e6`)], fill: `rgba(244,247,253,0.55)`, dash: [2, `rgba(255,255,255,0.85)`, 4, 3] } : { r: k.pill, inset: [[2, `#ffffff`]], fill: ze(e2), drop: [[3, 0, M(0.3)]] };
}
var Ve = class extends A {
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
  constructor(e2, t2, n2, r2 = false, i2 = `plain`, a2 = me()) {
    let o2 = n2 * a2;
    super(e2, { ...t2, w: o2, h: o2 }), this.band_ = r2, this.frame = i2, this.inWindow = this.scene.sys.settings.key.startsWith(`win:`), this.px = o2, this.base = n2, this.icon = this.add(new P(e2, o2 - 6, ``)), this.icon.lay.abs = { x: 3, y: 3 }, this.sw = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.sw), this.c.once(I.GameObjects.Events.DESTROY, () => {
      this.aurEv?.remove(), this.haloTween?.stop(), this.scene?.events.off(I.Scenes.Events.PRE_RENDER, this.flushOnce), this.aurKey && this.scene && g(this.scene.textures, this.aurKey);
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
    let n2 = this.fsOver || Math.max(this.root.fs(`xs`), F() * C() * this.root.tz), r2 = this.px - 2 * this.bw() - 4, i2 = this.root.fs(`microSm`), a2 = `${t2}|${n2}|${r2}`;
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
    let t2 = this.root, n2 = this.px, r2 = this.band_, i2 = this.fsOver || Math.max(t2.fs(`xs`), F() * C() * t2.tz), o2 = (e3, n3) => r2 ? new O(t2, e3, n3) : new L(t2, e3, n3, 1), s2;
    return s2 = e2 === `cd` ? this.cdL = new O(t2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, { px: this.cdPx || 16 * t2.k, weight: 900, color: `#ffffff`, halo: w.navy900, stroke: 3, align: `center` }) : e2 === `corner` ? this.cornerL = r2 ? new O(t2, { abs: { x: (n2 - (this.footW || n2)) / 2, b: -11 }, w: this.footW || n2, h: 12 }, { px: t2.fs(a.short ? `micro` : `xs`), weight: 900, color: `#ffffff`, halo: w.navy900, stroke: 3, shadowY: 0, align: `center` }) : new L(t2, { abs: { x: 3, y: 3 } }, { px: i2, weight: 900, color: w.gold200, halo: w.navy900, stroke: 3, shadowY: 0 }, 1) : e2 === `count` ? this.countL = o2(r2 ? { abs: { r: 2, y: 1 } } : { abs: { r: 3, b: 3 } }, { px: i2, weight: 900, color: `#ffffff`, halo: w.navy900, stroke: 3, shadowY: 0 }) : this.keyL = o2({ abs: { x: 3, y: 2 } }, { px: (F() - 1) * C(), weight: 800, color: w.blue500 }), this.add(s2), this.bwNow = -1, this.layOffsets(), e2 !== `key` && this.c.bringToTop(s2.c), s2;
  }
  keyTag(e2) {
    this.keyL && (this.keyL.shown = false), e2 && this.add(new E(this.root, { abs: { x: 0, y: 0 }, minW: 15, pad: [2, 3], dir: `row`, justify: `center` }, `slot-key`, { r: k.sm, fill: w.navy800 })).add(new O(this.root, {}, { px: this.root.fs(`micro`), weight: 800, color: w.gold100 }, e2));
  }
  set onDrop(e2) {
    te(this, e2);
  }
  destroy() {
    te(this, null), super.destroy();
  }
  setIcon(e2, t2) {
    if (e2 === this.iconName && t2 === this.iconColor) return;
    this.iconName = e2, this.iconColor = t2;
    let n2 = e2 ? v.tile(e2) : null;
    this.dragGhost = () => n2 && this.icon.img.visible ? this.icon.img.texture.key : void 0, this.st.empty = !e2, this.paintIcon(), this.touch();
  }
  paintIcon() {
    let e2 = this.iconName, t2 = e2 ? v.tile(e2) : null, n2 = this.px, r2 = this.frame === `plain`, i2 = r2 && !this.band_ ? this.bw() : 0, a2 = ``, o2, s2 = 0, c2 = 0;
    if (t2) a2 = `kd-modern:ic:${e2}`, o2 = t2, s2 = this.band_ ? 0 : r2 ? i2 + (this.st.plate ? 4 : 3) : 3, c2 = n2 - s2 * 2;
    else if (e2) {
      let t3 = N(e2, this.iconColor ?? w.ink900);
      t3 && (a2 = t3.key, o2 = t3.url), c2 = Math.round(this.base * 0.62), s2 = (n2 - c2) / 2;
    }
    let l2 = this.icon.lay;
    a2 && (l2.w !== c2 || l2.abs?.x !== s2) && (l2.abs = { x: s2, y: s2 }, l2.w = l2.h = c2, this.root.dirty()), this.icon.shown = !!a2;
    let u2 = !t2 || this.band_ ? false : this.frame === `round` || Math.max(2, (this.frame === `gem` ? k.lg : k.md) - s2) * this.k;
    this.setPic(this.icon, a2, o2, this.st.dim ? 0.85 : 0, c2, t2 && !this.st.dim ? 1 : 0, u2), this.icon.c.setAlpha(this.st.dim ? 0.55 : 1);
  }
  setPic(e2, t2, n2, r2, i2, a2 = 0, o2 = false) {
    Oe(e2, t2, n2, i2 * this.k, r2, a2 * this.k, o2);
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
        this.sealN = this.add(new E(this.root, { abs: { x: -3, b: -3 }, w: t2, h: t2, dir: `row`, align: `center`, justify: `center` }, `slot-seal`, { r: k.pill, fill: [[0, `#ffffff`], [1, w.sky100]], drop: [[1, 0, M(0.25)], [2, 4, M(0.15)]] })), this.sealN.add(new P(this.root, Math.round(t2 * 0.8), e2));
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
    let t2 = Math.max(0, Math.min(R, Math.round(e2 * R)));
    if (t2 === Math.round(this.st.frac * R) && this.sw.visible === t2 > 0) return;
    if (this.st.frac = e2, t2 <= 0) {
      this.sw.setVisible(false);
      return;
    }
    let n2 = this.frame === `round` || this.band_ ? this.px * this.k / 2 : (this.frame === `gem` ? k.lg : k.md) * this.k, r2 = Ee(this.scene, Math.round(this.px * this.k), n2, this.lightSweep ? 0.5 : this.frame === `plain` ? 0.55 : 0.66, this.lightSweep);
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
        a.short ? Se(t2, this.fsOver || this.root.fs(`micro`), e3, 0.6) : Se(t2, this.fsOver || this.root.fs(`xs`), e3, 0.65);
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
    this.st.halo = e2, this.haloTween?.stop(), this.haloTween = null, this.haloNs || ([, this.haloNs] = this.squareSkin(this.frame === `round` ? `slot-halo-round` : `slot-halo`, { r: this.frame === `round` ? k.pill : k.md, border: [2, `#ffffff`], drop: [[0, 10, `rgba(255,210,90,0.95)`]] }, null, null));
    let t2 = this.haloNs;
    t2.setVisible(e2).setAlpha(0), e2 && (this.haloTween = this.scene.tweens.add({ targets: t2, alpha: 1, duration: 1100, yoyo: true, repeat: 4, ease: `Sine.easeInOut`, onComplete: () => t2.setAlpha(1) }));
  }
  bw() {
    return this.frame === `plain` ? this.st.tint ? 2 : 1 : 0;
  }
  touch() {
    !this.bad && this.c.active && (this.bad = true, this.inWindow ? ue(this) : this.scene.events.once(I.Scenes.Events.PRE_RENDER, this.flushOnce));
  }
  flushOnce = () => {
    this.flushPend(/* @__PURE__ */ new Map()) || ue(this);
  };
  flushPend(e2) {
    return !this.c.active || !this.bad ? true : !oe(this.c, e2) || !this.paintState() ? false : (this.bad = false, true);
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
    let t2 = 1.5 * C() * this.root.tz / this.k;
    this.cornerL && (this.cornerL.lay.abs = { x: e2 + 3, y: e2 + 3 }, this.cornerL.lay.dx = -t2), this.countL && (this.countL.lay.abs = { r: e2 + 3, b: e2 + 3 }, this.countL.lay.dx = t2), this.keyL && (this.keyL.lay.abs = { x: e2 + 3, y: e2 + 2 }), this.starL && (this.starL.lay.abs = { r: e2 + 3, b: e2 + 3 }, this.starL.lay.dx = t2), this.markAt(), this.iconName && this.paintIcon(), this.root.dirty();
  }
  paintStar() {
    let e2 = !this.st.count && this.st.star > 0;
    if (!e2 && !this.starL) return;
    if (!this.starL) {
      let e3 = this.bw(), t3 = this.fsOver || Math.max(this.root.fs(`xs`), F() * C() * this.root.tz);
      this.starL = this.add(new L(this.root, { abs: { r: e3 + 3, b: e3 + 3 }, dx: 1.5 * C() * this.root.tz / this.k }, { px: t3, weight: 900, color: `#e8c8ff`, halo: w.navy900, stroke: 3, shadowY: 0 }, 1));
    }
    let t2 = !this.cornerL?.shown || this.px >= 2 * this.starL.fontPx * 1.25 / this.starL.k + 6;
    this.starL.text = e2 ? `★${this.st.star}` : ``, this.starL.shown = e2 && t2;
  }
  paintState() {
    let e2 = this.st, t2 = this.k, n2 = Math.round(this.px * t2), r2 = this.frame === `plain`, i2 = this.bw();
    if (this.layOffsets(), !r2) this.paint9();
    else {
      let r3 = Ae({ tint: e2.tint, plate: !!e2.plate, empty: e2.empty, glow: e2.glow, aura: e2.aura, selected: e2.selected, over: e2.over, ink: this.band_, glass: e2.glass, bare: e2.bare }), i3 = je(this.scene, r3, n2, t2);
      if (!i3) return false;
      let { key: a3, pad: o3 } = i3;
      this.face || (this.face = this.scene.add.image(0, 0, a3).setOrigin(0, 0), this.c.addAt(this.face, 0)), a3 !== this.faceKey && (this.face.setTexture(a3).setPosition(-o3, -o3), this.faceKey = a3), this.ns9?.setVisible(false);
      let s3 = e2.plate && !e2.over && !e2.glass && !e2.bare ? e2.plate : ``;
      s3 && !this.platePic && (this.platePic = this.add(new ie(this.root, { abs: { x: 0, y: 0 }, w: this.px, h: this.px })), this.c.moveTo(this.platePic.c, this.c.getIndex(this.face) + 1), this.platePic.measure(), this.platePic.arrange(0, 0, this.px, this.px)), this.platePic && (this.platePic.shown = !!s3, s3 && this.setPic(this.platePic, `plate:${s3}`, s3, 0, this.px), this.platePic.c.setAlpha(this.plateAlpha));
    }
    let a2 = r2 && e2.bound && !e2.mark, o2 = a2 ? Re(this.scene, i2, t2) : ``, s2 = e2.pips ? Le(this.scene, e2.pips, t2) : ``;
    if (a2 && !o2 || e2.pips && !s2) return false;
    let c2 = e2.run ? { id: this.runKey, stops: Pe(e2.run.colors, e2.run.n), ms: e2.run.ms, ring: 5 } : e2.aura >= 2 ? { id: String(e2.aura), stops: Ne[e2.aura], ms: e2.aura === 3 ? 1900 : 2800, ring: 4 } : null, l2 = r2 && c2 && !e2.empty ? Ie(this.scene, c2.id, c2.stops, n2, i2, t2, c2.ring) : ``;
    if (l2 !== this.aurKey) {
      let e3 = this.aurKey;
      if (l2 && _(this.scene.textures, l2), this.aurKey = l2, this.aurEv?.remove(), this.aurEv = null, l2) {
        if (this.aur || (this.aur = this.scene.add.image(0, 0, l2, 0).setOrigin(0, 0), this.c.addAt(this.aur, this.c.getIndex(this.icon.c) + 1)), this.aur.setTexture(l2, 0).setVisible(true), !S()) {
          let e4 = this.aur, t3 = this.scene, n3 = c2.ms, r3 = this.aurNext ??= t3.add.image(0, 0, l2, 1).setOrigin(0, 0);
          r3.parentContainer !== this.c && this.c.addAt(r3, this.c.getIndex(e4) + 1), r3.setTexture(l2, 1).setVisible(true);
          let i3 = () => {
            if (!e4.active) return;
            let i4 = t3.time.now % n3 / n3 * V, a3 = Math.floor(i4) % V;
            e4.setFrame(a3), r3.setFrame((a3 + 1) % V).setAlpha(i4 - Math.floor(i4)).setPosition(e4.x, e4.y).setVisible(e4.visible);
          };
          t3.events.on(I.Scenes.Events.UPDATE, i3), this.aurEv = { remove: () => t3.events.off(I.Scenes.Events.UPDATE, i3) };
        }
      } else this.aur?.setVisible(false).setTexture(`__WHITE`), this.aurNext?.setVisible(false).setTexture(`__WHITE`);
      l2 && S() && this.aurNext?.setVisible(false), e3 && g(this.scene.textures, e3);
    }
    let u2 = e2.empty && e2.ghost ? e2.ghost : ``;
    if ((u2 || this.ghostPic) && (this.ghostPic || (this.ghostPic = this.add(new P(this.root, 1, ``)), this.c.moveTo(this.ghostPic.c, this.c.getIndex(this.icon.c) + 1), this.ghostPic.c.setAlpha(0.3)), this.ghostPic.shown = !!u2, u2)) {
      let e3 = v.tile(u2), t3 = i2 + 5, n3 = this.px - t3 * 2, r3 = e3 ? n3 : Math.min(n3, Math.round(this.base * 0.6));
      this.ghostPic.lay.abs = { x: (this.px - r3) / 2, y: (this.px - r3) / 2 }, this.ghostPic.lay.w = this.ghostPic.lay.h = r3;
      let a3 = e3 ? { key: `kd-modern:ic:${u2}`, url: e3 } : N(u2, w.ink900);
      this.setPic(this.ghostPic, a3?.key ?? ``, a3?.url, 1, r3), this.root.dirty();
    }
    let d2 = e2.empty && !u2 ? e2.ph : ``;
    if ((d2 || this.phL) && (this.phL ||= this.add(new O(this.root, { abs: { x: 2, y: 0 }, w: this.px - 4, h: this.px }, { px: this.root.fs(`micro`), weight: 500, color: T.sub, align: `center`, wrap: this.px - 4, lineSpacing: 0 })), this.phL.text = d2, this.phL.shown = !!d2), (a2 || this.bnd) && (this.bnd || (this.bnd = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0), this.c.add(this.bnd)), this.bnd.setVisible(a2), o2 && this.bnd.setTexture(o2).setPosition(Math.round((this.px - i2 - 12) * t2), Math.round(i2 * t2))), e2.mark || this.markPic) {
      let t3 = _e(Math.max(10, Math.round(this.base * 0.26)));
      this.markPic ||= this.add(new P(this.root, t3, ``)), this.markPic.shown = !!e2.mark, this.markAt();
      let n3 = e2.mark ? N(e2.mark, `#b86a00`) : null;
      n3 && this.setPic(this.markPic, n3.key, n3.url, 0, t3), this.root.dirty();
    }
    (e2.pips || this.pipsImg) && (this.pipsImg || (this.pipsImg = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0), this.c.add(this.pipsImg)), this.pipsImg.setVisible(!!e2.pips), s2 && this.pipsImg.setTexture(s2).setPosition(Math.round((i2 + 3 - 2) * t2), Math.round((this.px - i2 - 3 - 6 - 2) * t2)));
    for (let e3 of [this.cornerL, this.countL, this.starL, this.cdL]) e3 && this.c.bringToTop(e3.c);
    return this.paintStar(), true;
  }
  paint9() {
    let e2 = Be(this.st.tint, this.st.empty, this.frame), t2 = `slot-${this.frame}-${this.st.empty ? `empty` : this.st.tint ?? `sky`}`;
    [, this.ns9] = this.squareSkin(t2, e2, this.ns9, 0);
  }
  squareSkin(e2, t2, n2, r2) {
    let i2 = t2.r * 2 >= this.px, a2 = this.k, o2 = ne(this.scene, i2 ? `${e2}@h${this.px.toFixed(2)}` : e2, i2 ? { ...t2, h: this.px } : t2, a2), s2 = Math.round(this.px * a2) + o2.pad * 2, c2 = Math.max(s2, o2.l + o2.r), l2 = Math.max(s2, o2.t + o2.b), u2 = n2;
    return !u2 || u2.texture.key !== o2.key ? (u2?.destroy(), u2 = this.scene.add.nineslice(-o2.pad, -o2.pad, o2.key, void 0, c2, l2, o2.l, o2.r, o2.t, o2.b).setOrigin(0, 0), r2 === null ? this.c.add(u2) : this.c.addAt(u2, r2)) : u2.setSize(c2, l2), u2.setScale(s2 / c2, s2 / l2), [o2, u2];
  }
  paint() {
    super.paint(), !(this.face || this.ns9) && (this.inWindow ? this.touch() : this.paintState() || this.touch());
  }
}, U = t.isNativePlatform();
function qe(e2 = () => false, t2 = true) {
  return registerLiveBackGuard(e2, t2);
}
var Je = s, Ye = (e2) => e2.complete && e2.naturalWidth > 0, Xe = o, Ze = 0, Qe = { miss: false }, K = class extends A {
  img;
  key = `kd-modern:ui:sketch${++Ze}`;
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
    super.paint(), this.haloSiblings && this.parent && le(this.parent), this.want();
  }
  want() {
    this.waiting || (this.waiting = true, ue(this));
  }
  flushPend(e2) {
    return this.waiting ? this.c.active ? !this.c.visible || !oe(this.c.parentContainer, e2) ? false : (this.waiting = false, this.redraw(), true) : (this.waiting = false, true) : true;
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
      let a3 = `kd-modern:ui:sksh:${s2}|${r2}x${i2}`;
      if (!o2.exists(a3) && !h(this.scene, a3, r2, i2, (t3) => this.drawOnce(t3, e2, n2))) {
        this.drawn = ``;
        return;
      }
      this.img.setTexture(a3).setPosition(-n2 * t2, -n2 * t2).setVisible(true), this.maxRasterK < 1 / 0 && this.img.setScale(t2), this.useShared(a3), this.after();
      return;
    }
    if (!h(this.scene, this.key, r2, i2, (t3) => this.drawOnce(t3, e2, n2))) {
      this.drawn = ``;
      return;
    }
    this.img.setTexture(this.key).setPosition(-n2 * t2, -n2 * t2).setVisible(true), this.maxRasterK < 1 / 0 && this.img.setScale(t2), this.useShared(``), this.after();
  }
  drawOnce(e2, t2, n2) {
    e2.translate(n2, n2), Qe.miss = false, this.draw(e2, t2, this.w * t2, this.h * t2);
    let r2 = !Qe.miss;
    return Qe.miss = false, r2;
  }
  after() {
    this.onDrawn?.();
  }
  onDrawn = null;
  useShared(e2) {
    if (e2 === this.sharedKey) return;
    let t2 = this.sharedKey;
    this.sharedKey = e2, e2 && _(this.scene.textures, e2), t2 && g(this.scene.textures, t2);
  }
  destroy() {
    super.destroy(), this.useShared(``), this.scene && f(this.scene, this.key);
  }
}, $e = class extends K {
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
}, q = /* @__PURE__ */ new Map();
function et(e2) {
  let t2 = q.get(e2);
  return t2 ? (t2.refs++, t2.drop &&= (clearTimeout(t2.drop), null), t2.bmp) : null;
}
function tt(e2) {
  let t2 = q.get(e2);
  !t2 || --t2.refs > 0 || (t2.drop = setTimeout(() => {
    t2.refs > 0 || (q.delete(e2), t2.bmp.close());
  }, 5e3));
}
var nt = class {
  key = ``;
  bmp = null;
  off = typeof createImageBitmap != `function`;
  get(e2, t2, n2, i2) {
    if (!i2 && t2 >= 0.85 && r || this.off) return e2;
    let a2 = Math.max(1, Math.round((i2?.[2] ?? e2.width) * t2)), o2 = Math.max(1, Math.round((i2?.[3] ?? e2.height) * t2)), s2 = `${e2.src}|${a2}x${o2}${i2 ? `|${i2.join(`,`)}` : ``}`;
    if (s2 === this.key || (this.bmp && tt(this.key), this.key = s2, this.bmp = et(s2), this.bmp)) return this.bmp;
    let l2 = { resizeWidth: a2, resizeHeight: o2, resizeQuality: `high` };
    return c(() => this.key === s2 ? fetch(e2.src, { mode: `cors`, credentials: `omit` }).then((e3) => e3.ok ? e3.blob() : Promise.reject(Error(String(e3.status)))).then((e3) => i2 ? createImageBitmap(e3, ...i2, l2) : createImageBitmap(e3, l2)) : Promise.resolve(null)).then((e3) => {
      if (e3) {
        if (this.key !== s2) {
          e3.close();
          return;
        }
        q.has(s2) ? (e3.close(), this.bmp = et(s2)) : (q.set(s2, { bmp: e3, refs: 1, drop: null }), this.bmp = e3), n2();
      }
    }, () => {
      this.key === s2 && (this.off = true, n2());
    }), null;
  }
  destroy() {
    this.bmp && tt(this.key), this.key = ``, this.bmp = null;
  }
}, rt = class extends K {
  destroy() {
    this.fit.destroy(), super.destroy();
  }
  pic = null;
  url = ``;
  o;
  fit = new nt();
  inkAsked = null;
  wash = null;
  constructor(e2, t2, n2 = ``, r2 = {}) {
    super(e2, t2, (e3, t3, n3, r3) => {
      let i2 = this.pic, a2 = this.o;
      if (!i2) return;
      let o2 = m(i2), [s2, c2, l2, u2] = o2 ?? [0, 0, i2.width, i2.height], d2 = Math.max(n3 / l2, r3 / u2) * (a2.zoom ?? 1), f2 = this.fit.get(i2, d2, () => {
      }, o2) ?? i2;
      if (a2.r) {
        let i3 = Math.min(a2.r * t3, n3 / 2, r3 / 2), o3 = a2.flat === `top` ? 0 : i3, s3 = a2.flat === `bottom` ? 0 : i3;
        e3.beginPath(), e3.moveTo(o3, 0), e3.arcTo(n3, 0, n3, r3, o3), e3.arcTo(n3, r3, 0, r3, s3), e3.arcTo(0, r3, 0, 0, s3), e3.arcTo(0, 0, n3, 0, o3), e3.closePath(), e3.clip();
      }
      let p2 = l2 * d2, h2 = u2 * d2, [g2, _2] = a2.focus ?? [0.5, 0.5];
      a2.saturate !== void 0 && a2.saturate !== 1 && (e3.filter = `saturate(${a2.saturate})`), o2 && f2 === i2 ? e3.drawImage(i2, s2, c2, l2, u2, (n3 - p2) * g2, (r3 - h2) * _2, p2, h2) : e3.drawImage(f2, (n3 - p2) * g2, (r3 - h2) * _2, p2, h2), e3.filter = `none`, this.wash?.(e3, n3, r3), a2.overlay?.(e3, n3, r3);
    }), this.o = r2, this.haloSiblings = !!r2.overlay, this.src(n2);
  }
  ready(e2, t2) {
    let n2 = this.pic;
    if (!n2) return true;
    if (!l(n2)) return this.inkAsked !== n2 && (this.inkAsked = n2, u(n2).then(() => {
      this.c.active && this.pic === n2 && this.update(`${this.url}|ink|${e2}x${t2}`);
    })), false;
    let r2 = m(n2), [, , i2, a2] = r2 ?? [0, 0, n2.width, n2.height];
    return !!this.fit.get(n2, Math.max(e2 / i2, t2 / a2) * (this.o.zoom ?? 1), () => {
      this.c.active && this.update(`${this.url}|fit|${e2}x${t2}`);
    }, r2) || !!this.o.eager;
  }
  src(e2, t2) {
    return t2 && (this.o = t2), e2 === this.url && !t2 ? this : (this.url = e2, this.pic = e2 ? o(e2) : null, this.blank = !!e2 && !this.pic, this.pic ? (this.update(`${e2}|1|${JSON.stringify(this.o.focus)}|${this.o.saturate ?? 1}|${this.o.zoom ?? 1}`), this) : (this.update(`${e2}|0`), e2 && p(e2).then((t3) => {
      this.url === e2 && this.c.active && (this.pic = t3, this.blank = false, this.update(`${e2}|1|${JSON.stringify(this.o.focus)}|${this.o.saturate ?? 1}|${this.o.zoom ?? 1}`));
    }), this));
  }
}, it = 9e3, J = [], at = (e2) => {
  for (let t2 of J.splice(e2).reverse()) t2.off(), t2.scrim.destroy(), t2.veil?.destroy(), t2.root.destroy();
  lt(), st();
}, ot = [1318460, 0.2];
function st() {
  let e2 = J.findLastIndex((e3) => e3.veil);
  J.forEach((t2, n2) => t2.veil?.setVisible(n2 === e2));
}
var Y = null, ct = (e2) => {
  e2.key === `Escape` && !e2.defaultPrevented && J.length && (e2.stopImmediatePropagation(), e2.preventDefault(), ft());
};
function lt() {
  J.length && !Y ? (addEventListener(`keydown`, ct, { capture: true }), Y = qe(() => J.length > 0)) : !J.length && Y && (removeEventListener(`keydown`, ct, { capture: true }), Y(), Y = null);
}
function ut() {
  at(0);
}
function dt(e2) {
  let t2 = J.findIndex((t3) => t3.root === e2);
  t2 >= 0 && at(t2);
}
var ft = () => {
  J.length && at(J.length - 1);
}, pt = () => J.at(-1)?.root ?? null, X = null, mt = (e2) => {
  X = e2;
}, Z = false, ht = null, gt = /* @__PURE__ */ Symbol(`not-tip`);
se((e2, t2) => {
  if (pt() && pt() !== e2.root) return null;
  Z = true, ht = null;
  try {
    t2();
  } catch (e3) {
    if (e3 !== gt) throw e3;
  } finally {
    Z = false;
  }
  return ht;
});
var _t = (e2) => {
  let t2 = J.filter((t3) => t3.root.holder.scene === e2).map((e3) => e3.veil ? [e3.root.holder, e3.scrim, e3.veil] : [e3.root.holder, e3.scrim]);
  return t2.length && X?.holder.scene === e2 && t2.push([X.holder]), t2;
}, vt = null, yt = (e2) => {
  vt = e2;
}, bt = (e2) => {
  if (vt) return vt(e2);
  let t2 = e2.c.getWorldTransformMatrix();
  return { x: t2.tx, y: t2.ty, w: e2.w * e2.k, h: e2.h * e2.k };
}, xt = (e2) => {
  let t2 = e2.win?.frame;
  return t2?.c.active && t2.shown ? bt(t2) : null;
};
function St(e2, t2) {
  let n2 = pt();
  if (!n2 || n2.holder.scene !== e2) return;
  let r2 = bt(n2.top), i2 = t2.x + t2.w / 2, a2 = t2.y + t2.h / 2;
  return i2 >= r2.x && i2 <= r2.x + r2.w && a2 >= r2.y && a2 <= r2.y + r2.h ? n2 : void 0;
}
function Ct(e2, t2, n2, r2, i2 = {}) {
  if (Z && !i2.tip) throw gt;
  let o2 = i2.over ?? (Z ? void 0 : St(e2, t2)), s2 = Z, c2 = s2 ? J.length : J.findIndex((e3) => e3.root === o2) + 1;
  s2 || at(c2), !s2 && X?.holder.scene && (X.gate = false);
  let l2 = it + c2 * 2, u2 = s2 ? null : e2.add.zone(0, 0, e2.scale.width, e2.scale.height).setOrigin(0, 0).setDepth(l2 - 1).setInteractive();
  u2?.on(`pointerdown`, (e3, t3, n3, r3) => {
    r3.stopPropagation(), dt(p2);
  });
  let d2 = u2 && (i2.dim ?? !i2.tip) ? e2.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setDisplaySize(e2.scale.width, e2.scale.height).setTint(ot[0]).setDepth(l2 - 1) : null;
  d2 && (S() ? d2.setAlpha(ot[1]) : (d2.setAlpha(0), e2.tweens.add({ targets: d2, alpha: ot[1], duration: 120 })));
  let f2 = () => {
    u2?.setSize(e2.scale.width, e2.scale.height), d2?.setDisplaySize(e2.scale.width, e2.scale.height);
  };
  u2 && e2.scale.on(`resize`, f2);
  let p2 = new ge(e2, { depth: l2, lay: i2.fit ? { maxW: r2 } : { w: r2 }, screen: i2.screen ?? e2.sys.settings.key.startsWith(`screen:`), ...i2.zoom && { zoom: i2.zoom }, place: (n3, r3, o3, s3) => {
    let c3 = p2.k, l3 = t2.x / c3, u3 = t2.y / c3, d3 = t2.w / c3, f3 = t2.h / c3;
    if (i2.center) return i2.placed?.(false, true, 0, s3), [Math.max(8, (n3 - o3) / 2), Math.max(8, (r3 - s3) / 2)];
    let m3 = !i2.tip && i2.align !== `start` && a.narrow && !a.short && o3 >= n3 * 0.6 ? Math.max(8, (n3 - o3) / 2) : null;
    if (i2.side) {
      let t3 = xt(e2), a2 = t3 ? Math.max(8, t3.x / c3) : 8, p3 = t3 ? Math.min(n3 - 8, (t3.x + t3.w) / c3) : n3 - 8, h4 = l3 + d3 + 8;
      h4 + o3 > p3 && (h4 = l3 - o3 - 8), h4 < a2 && (h4 = l3 + d3 + 8, h4 + o3 > n3 - 8 && (h4 = l3 - o3 - 8)), h4 < 8 ? h4 = m3 ?? Math.max(8, Math.min(n3 - o3 - 8, l3 + d3 / 2 - o3 / 2)) : m3 !== null && (h4 = m3);
      let g4 = t3 && s3 <= t3.h / c3 - 16 ? Math.min(r3 - 8, (t3.y + t3.h) / c3 - 8) : r3 - 8, _3 = i2.placed ? Math.max(8, u3 + f3 / 2 - 24) : u3, v3 = _3 + s3 > g4 ? Math.max(8, g4 - s3) : _3, y3 = h4 >= l3 + d3 - 0.5, b3 = h4 + o3 <= l3 + 0.5, x3 = u3 + f3 / 2 - v3;
      return i2.placed?.((y3 || b3) && x3 >= 16 && x3 <= s3 - 16, true, 0, s3, y3 ? `l` : `r`, x3, o3), [h4, v3];
    }
    let h3 = m3 ?? Math.max(8, Math.min(n3 - o3 - 8, i2.align === `start` ? l3 : l3 + d3 / 2 - o3 / 2)), g3 = i2.inFrame && m3 === null ? xt(e2) : null;
    if (g3) {
      let e3 = Math.max(8, g3.x / c3 + 14), t3 = Math.min(n3 - 8, (g3.x + g3.w) / c3 - 14);
      t3 - e3 >= o3 && (h3 = Math.max(e3, Math.min(t3 - o3, h3)));
    }
    let _2 = i2.gap ?? 6, v2 = u3 + f3 + _2, y2 = u3 - s3 - _2, b2 = v2 + s3 <= r3 - 8 || y2 < 8, x2 = Math.max(8, Math.min(b2 ? v2 : y2, r3 - s3 - 8)), S2 = l3 + d3 / 2 - h3;
    return i2.placed?.(Math.abs(x2 - (b2 ? v2 : y2)) < 0.5 && S2 >= 12 && S2 <= o3 - 12, b2, S2, s3), [h3, x2];
  } });
  s2 || p2.top.c.setInteractive(new I.Geom.Rectangle(0, 0, 1, 1), I.Geom.Rectangle.Contains);
  try {
    n2(p2.top, p2), p2.layout(true);
  } catch (t3) {
    throw e2.scale.off(`resize`, f2), u2?.destroy(), d2?.destroy(), p2.destroy(), t3;
  }
  let m2 = () => p2.layout();
  e2.events.on(I.Scenes.Events.POST_UPDATE, m2);
  let h2 = () => dt(p2), g2 = () => {
    e2.events?.off(I.Scenes.Events.POST_UPDATE, m2), e2.events?.off(I.Scenes.Events.SHUTDOWN, h2), e2.events?.off(I.Scenes.Events.DESTROY, h2), e2.scale?.off(`resize`, f2);
  };
  return u2 ? (J.push({ root: p2, scrim: u2, veil: d2, off: g2 }), lt(), st(), e2.events.once(I.Scenes.Events.SHUTDOWN, h2), e2.events.once(I.Scenes.Events.DESTROY, h2)) : (p2.holder.once(I.GameObjects.Events.DESTROY, g2), mt(p2), ht = p2), p2;
}
var wt = { r: k.lg, fill: `#ffffff`, drop: [[2, 0, M(0.24)], [18, 46, `rgba(10,14,30,0.4)`]], cloud: 124 }, Tt = (e2, t2 = 10) => {
  let n2 = e2.screen ? t2 : _e(t2);
  return new K(e2, { w: n2, h: n2 }, (e3, t3, n3, r2) => {
    e3.strokeStyle = de, e3.lineWidth = 2 * t3, e3.lineCap = `round`, e3.beginPath(), e3.moveTo(t3, t3), e3.lineTo(n3 - t3, r2 - t3), e3.moveTo(n3 - t3, t3), e3.lineTo(t3, r2 - t3), e3.stroke();
  });
}, Et = { r: k.pill, fill: [[0, `#ffffff`], [1, `#e8edf6`]], drop: [[2, 6, M(0.28)]] }, Dt = (e2, t2) => {
  let n2 = t2 * 0.38;
  return new K(e2, { w: n2, h: n2 }, (e3, n3, r2, i2) => {
    let a2 = t2 * 0.05 * n3;
    e3.strokeStyle = w.navy900, e3.lineWidth = Math.max(2 * n3, t2 * 0.11 * n3), e3.lineCap = `round`, e3.beginPath(), e3.moveTo(a2, a2), e3.lineTo(r2 - a2, i2 - a2), e3.moveTo(r2 - a2, a2), e3.lineTo(a2, i2 - a2), e3.stroke();
  });
}, Ot = () => a.narrow || a.short ? 22 : 24, kt = (e2) => a.touch ? touchUnits(e2, 44, re()) : Ot() * re() / e2.k, At = class extends E {
  constructor(e2, t2, n2, r2) {
    let i2 = kt(e2);
    super(e2, { w: i2, h: i2, dir: `row`, align: `center`, justify: `center`, ...t2 }, `pop-x4`, Et);
    a.touch && (this.lay.w = Math.max(i2, this.lay.w ?? 0), this.lay.h = Math.max(i2, this.lay.h ?? 0));
    this.add(Dt(e2, this.lay.w ?? i2)), this.onTap(n2);
  }
}, jt = class extends E {
  constructor(e2, t2, n2) {
    let r2 = a.touch ? Math.max(kt(e2), t2 ?? 0) : t2;
    super(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }, `pop-x4`, Et), this.add(Dt(e2, r2)), this.onTap(n2);
  }
};
function Mt(e2, t2) {
  if (typeof t2 == `function`) {
    let n2 = he(() => {
      x.sec, e2.text = t2();
    });
    e2.c.once(I.GameObjects.Events.DESTROY, n2);
  }
  return e2;
}
var Nt = (e2) => typeof e2 == `function` ? e2() : e2, Pt = 18, Ft = 9, It = 11, Q = [12, 16, 14, 16], Lt = (e2) => {
  let t2 = e2.scale.width / ce();
  return Math.min(a.narrow ? t2 * 0.8 : pe(340), t2 - 16);
};
function Rt(e2, t2) {
  let n2 = `up`, r2 = Pt, i2 = e2.add(new K(t2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, (e3, t3, i3, a2) => {
    let o2 = i3 / r2 * Ft, s2 = i3 / 2, c2 = t3, l2 = { up: [[c2, a2], [s2, a2 - o2], [i3 - c2, a2]], down: [[c2, 0], [s2, o2], [i3 - c2, 0]], l: [[i3, c2], [i3 - o2, s2], [i3, a2 - c2]], r: [[0, c2], [o2, s2], [0, a2 - c2]] }, u2 = { up: [-4 * t3, -4 * t3, i3 + 8 * t3, a2 - t3 + 4 * t3], down: [-4 * t3, t3, i3 + 8 * t3, a2 + 4 * t3], l: [-4 * t3, -4 * t3, i3 - t3 + 4 * t3, a2 + 8 * t3], r: [t3, -4 * t3, i3 + 4 * t3, a2 + 8 * t3] }, d2 = l2[n2], f2 = () => {
      e3.beginPath(), e3.moveTo(...d2[0]), e3.lineTo(...d2[1]), e3.lineTo(...d2[2]), e3.closePath(), e3.fill(), e3.stroke();
    };
    e3.fillStyle = e3.strokeStyle = `#ffffff`, e3.lineWidth = 2 * t3, e3.lineJoin = `round`, e3.save(), e3.beginPath(), e3.rect(...u2[n2]), e3.clip(), e3.shadowColor = `rgba(10,14,30,0.28)`, e3.shadowBlur = 4 * t3, f2(), e3.restore(), f2();
  }, 4, () => `tip-tail2-${n2}`));
  return (e3, t3, a2, o2, s2, c2, l2) => {
    i2.c.setVisible(e3), e3 && (n2 = s2 || (t3 ? `up` : `down`), i2.lay.abs = s2 === `l` ? { x: -17, y: Math.round((c2 ?? 0) - r2 / 2) } : s2 === `r` ? { x: (l2 ?? 0) - 1, y: Math.round((c2 ?? 0) - r2 / 2) } : { x: Math.round(a2 - r2 / 2), y: t3 ? -17 : o2 - 1 }, i2.update(n2));
  };
}
var $ = 9;
function zt(e2) {
  return new K(e2, { w: $, h: $ }, (e3, t2, n2, r2) => {
    let i2 = n2 / $;
    e3.fillStyle = w.gold400, e3.strokeStyle = w.gold700, e3.lineWidth = 1.2 * i2, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(n2 / 2, i2), e3.lineTo(n2 - i2, r2 / 2), e3.lineTo(n2 / 2, r2 - i2), e3.lineTo(i2, r2 / 2), e3.closePath(), e3.fill(), e3.stroke();
  }, 0, () => `tip-dot2`);
}
function Bt(e2, t2, n2, r2, i2) {
  let a2 = t2.fs(`lg`), o2 = e2.add(new A(t2, { dir: `row`, align: `start`, gap: 8 }));
  i2 && o2.add(new A(t2, { pad: [Math.max(0, a2 * 1.45 / t2.k / 2 - $ / 2), 0, 0, 0], shrink: 0 })).add(zt(t2)), o2.add(new L(t2, { shrink: 1 }, { px: a2, weight: i2 ? 500 : 600, color: w.ink900 }, 1.45, 0, n2)).setWrap(i2 ? r2 - $ - 8 : r2);
}
function Vt(e2, t2, n2, r2 = ``) {
  let i2 = Lt(e2), a2;
  Ct(e2, t2, (e3, t3) => {
    let o2 = e3.add(new E(t3, { dir: `col`, align: `stretch`, gap: 8, pad: Q, grow: 1 }, `pop-face`, wt));
    o2.cloudIf = () => false;
    let s2 = i2 - Q[1] - Q[3], c2 = r2.split(`
`).filter(Boolean);
    if (n2 && Mt(o2.add(new O(t3, {}, { px: t3.fs(c2.length ? `x2` : `lg`), weight: c2.length ? 800 : 600, color: T.title, wrap: s2, lineSpacing: c2.length ? 0 : 2 }, Nt(n2))), n2), c2.length) {
      let e4 = o2.add(new A(t3, { dir: `col`, align: `stretch`, gap: 4 })), r3 = !!n2 || c2.length > 1;
      for (let n3 of c2) Bt(e4, t3, n3, s2, r3);
    }
    a2 = Rt(e3, t3);
  }, i2, { screen: false, tip: true, fit: true, gap: It, placed: (...e3) => a2?.(...e3) });
}
var Ht = { muted: T.body, faint: T.sub, accent: T.link, warn: T.warn, success: T.up }, Ut = (e2) => e2 && e2.startsWith(`#`) ? e2 : Ht[e2 ?? `body`] ?? T.title;
function Wt(e2, t2, n2) {
  let r2 = Lt(e2), i2 = r2 - Q[1] - Q[3], o2;
  Ct(e2, t2, (e3, t3) => {
    let r3 = e3.add(new E(t3, { dir: `col`, align: `stretch`, gap: 8, pad: Q, grow: 1 }, `pop-face`, wt));
    r3.cloudIf = () => false;
    let s2 = r3.add(new A(t3, { dir: `row`, gap: 10, align: `center` })), c2 = a.narrow ? 38 / 1.15 : 44;
    if (n2.head.icon) {
      let e4 = s2.add(new Ve(t3, {}, c2));
      e4.setIcon(n2.head.icon, n2.head.iconColor), e4.tint = n2.head.tint;
    }
    let l2 = s2.add(new A(t3, { dir: `col`, gap: 2, grow: 1, align: `stretch` })), u2 = l2.add(new A(t3, { dir: `row`, justify: `between`, align: `center`, gap: 6 }));
    u2.add(new O(t3, { shrink: 1 }, { px: t3.fs(`x2`), weight: 800, color: n2.head.titleColor ?? w.ink900 }, n2.head.title)), n2.head.right && Mt(u2.add(new O(t3, { shrink: 0 }, { px: t3.fs(`xs`), weight: 600, color: T.sub }, Nt(n2.head.right))), n2.head.right), n2.head.sub && l2.add(new O(t3, {}, { px: t3.fs(`sm`), weight: 500, color: T.sub, wrap: i2 - (n2.head.icon ? c2 * me() + 10 : 0) }, n2.head.sub));
    let d2 = r3.add(new A(t3, { dir: `col`, align: `stretch`, gap: 4 }));
    for (let e4 of n2.lines) e4.text && d2.add(new O(t3, {}, { px: t3.fs(`lg`), weight: e4.tone === `body` || !e4.tone ? 600 : 500, color: Ut(e4.tone), wrap: i2, lineSpacing: 2 }, e4.text));
    d2.shown = d2.kids.length > 0, o2 = Rt(e3, t3);
  }, r2, { screen: false, tip: true, gap: It, placed: (...e3) => o2?.(...e3) });
}
export { Oe as A, Qe as C, qe as D, Xe as E, xe as F, be as I, L as M, Se as N, ke as O, Ce as P, K as S, Je as T, Vt as _, yt as a, nt as b, ut as c, Tt as d, St as f, Wt as g, mt as h, bt as i, we as j, Ve as k, ft as l, pt as m, At as n, kt as o, _t as p, jt as r, dt as s, wt as t, Ct as u, Rt as v, Ye as w, $e as x, rt as y };
