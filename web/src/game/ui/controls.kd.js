// Thiên Kiếp Lục — src/game/ui/controls.kd.js
import { r as e } from "../core/rolldownRuntime.kd.js";
import { U as t } from "../core/client.kd.js";
import { wt as n } from "../data/nguyenThan.kd.js";
import { n as r } from "../data/artIndex.kd.js";
import { S as i, _ as a, v as o } from "../core/t.kd.js";
import { c as s, l as c } from "../core/uiScale.kd.js";
import { m as l } from "../engine/tex.kd.js";
import "../data/shared.kd.js";
import { i as u, r as d } from "../engine/dpr.js";
import { h as f } from "../hud/faces.kd.js";
import "../core/assets.kd.js";
import { t as p } from "../engine/phaser.kd.js";
import { G as m, H as h, I as g, K as _, L as v, M as y, Q as b, V as x, W as S, Y as C, Z as w, ct as T, et as E, i as D, k as O, lt as k, n as A, nt as j, ot as M, q as ee, r as N, st as P, ut as F, v as te, z as ne } from "./node.kd.js";
import { a as re, o as ie, r as I, t as ae } from "./parts.kd.js";
import { I as oe, m as L } from "./layout.kd.js";
import { M as R, N as se, S as z, _ as ce, n as le, o as ue, r as de, s as fe, t as pe, u as me, v as he } from "./pop.kd.js";
import { a as B, r as ge, t as _e } from "./scroll.kd.js";
import { f as ve, m as ye, t as be } from "./portrait.kd.js";
import { touchFont, touchUnits } from "./touchUiMetrics.js";
var V = e(p(), 1), xe = /* @__PURE__ */ new Map(), Se = new Intl.Segmenter(void 0, { granularity: `word` }), Ce = new Intl.Segmenter(void 0, { granularity: `grapheme` }), H = null;
function U(e2) {
  let t2 = xe.get(e2);
  if (t2) return t2;
  let n2 = e2.trim();
  for (let e3 = 0; e3 < 4; e3++) {
    let e4 = /^var\((--[\w-]+)\)$/.exec(n2);
    if (!e4) break;
    n2 = getComputedStyle(document.documentElement).getPropertyValue(e4[1]).trim() || `#ffffff`;
  }
  return H ??= document.createElement(`canvas`).getContext(`2d`), H && (H.fillStyle = `#ffffff`, H.fillStyle = n2, n2 = String(H.fillStyle)), t2 = /^#[0-9a-f]{6}$/i.test(n2) ? n2 : `#ffffff`, xe.set(e2, t2), t2;
}
var we = (e2, t2, n2) => P(U(e2), t2, U(n2)), Te = /([+\-−×]?\d(?:[\d.,:]*\d)?%?)/, Ee = (e2, t2, n2 = 500, r2 = 800) => e2.split(Te).map((e3, i2) => ({ s: e3, color: t2, weight: i2 % 2 ? r2 : n2 })).filter((e3) => e3.s), De = 0, Oe = class extends N {
  spans = [];
  sig = ``;
  st;
  img;
  key = `kd-modern:ui:rich#${++De}`;
  drawn = ``;
  lines = [];
  usedW = 0;
  hits = [];
  flowSig = ``;
  constructor(e2, t2, n2) {
    super(e2, t2), this.st = n2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img), this.c.once(V.GameObjects.Events.DESTROY, () => {
      this.scene?.textures.exists(this.key) && this.scene.textures.remove(this.key);
    });
  }
  style(e2) {
    let t2 = { ...this.st, ...e2 };
    JSON.stringify(t2) !== JSON.stringify(this.st) && (this.st = t2, this.drawn = ``, this.root.dirty());
  }
  set(e2) {
    let t2 = JSON.stringify(e2);
    t2 !== this.sig && (this.sig = t2, this.spans = e2, this.drawn = ``, this.root.dirty());
  }
  font(e2) {
    return `${e2.italic ? `italic ` : ``}${e2.weight ?? 700} ${Math.round((e2.px ?? this.st.px) * 10) / 10}px ${b}`;
  }
  redraw() {
    this.drawn = ``, this.root.dirty();
  }
  keyAt(e2, t2) {
    return this.hits.find((n2) => e2 >= n2.x && e2 <= n2.x + n2.w && t2 >= n2.y && t2 <= n2.y + n2.h) ?? null;
  }
  flow(e2, t2) {
    let n2 = x() * this.root.tz, r2 = [[]], i2 = 0, a2 = (e3) => {
      r2.at(-1).push(e3), i2 += e3.w;
    }, o2 = () => {
      let e3 = r2.at(-1);
      for (; e3.length && !e3.at(-1).atom && !e3.at(-1).s.trim(); ) i2 -= e3.pop().w;
      r2.push([]), i2 = 0;
    };
    for (let r3 of this.spans) {
      e2.font = this.font(r3);
      let s2 = (r3.gap ?? 0) * n2;
      if (!r3.s && !r3.dot && !r3.box && r3.img === void 0) {
        a2({ s: ``, sp: r3, w: s2, atom: true });
        continue;
      }
      if (r3.box) {
        let e3 = r3.box.size + s2;
        i2 + e3 > t2 && i2 > 0 && o2(), a2({ s: ``, sp: r3, w: e3, atom: true });
        continue;
      }
      if (r3.dot) {
        let [, e3] = r3.dot, s3 = (e3 + 5) * n2;
        i2 + s3 > t2 && i2 > 0 && o2(), a2({ s: ``, sp: r3, w: s3, atom: true });
      }
      if (r3.img !== void 0) {
        let e3 = ((r3.imgPx ?? 20) + 4) * n2;
        i2 + e3 > t2 && i2 > 0 && o2(), a2({ s: ``, sp: { ...r3, dot: void 0 }, w: e3, atom: true });
      }
      if (r3.mark) {
        let c3 = e2.measureText(r3.s).width + 2 * (r3.markPad ?? 3) * n2 + (r3.markImg ? r3.markImg[1] + 3 * n2 : 0);
        i2 + c3 > t2 && i2 > 0 && o2(), a2({ s: r3.s, sp: { ...r3, dot: void 0, img: void 0 }, w: c3 + s2, atom: true });
        continue;
      }
      let c2 = { ...r3, dot: void 0, img: void 0 }, l2 = r3.s.split(/(\s+)/).filter(Boolean);
      l2.forEach((n3, r4) => {
        let u2 = r4 === l2.length - 1, d2 = e2.measureText(n3).width + (u2 ? s2 : 0);
        if (!n3.trim()) {
          i2 > 0 && a2({ s: n3, sp: c2, w: d2 });
          return;
        }
        if (i2 + d2 <= t2 || t2 === 1 / 0) {
          a2({ s: n3, sp: c2, w: d2 });
          return;
        }
        if (i2 > 0 && d2 <= t2) {
          o2(), a2({ s: n3, sp: c2, w: d2 });
          return;
        }
        for (let { segment: r5 } of Se.segment(n3)) {
          let n4 = e2.measureText(r5).width;
          if (n4 <= t2) {
            i2 + n4 > t2 && i2 > 0 && o2(), a2({ s: r5, sp: c2, w: n4 });
            continue;
          }
          for (let { segment: n5 } of Ce.segment(r5)) {
            let r6 = e2.measureText(n5).width;
            i2 + r6 > t2 && i2 > 0 && o2(), a2({ s: n5, sp: c2, w: r6 });
          }
        }
        u2 && s2 && (i2 += s2);
      });
    }
    return !r2.at(-1).length && r2.length > 1 && r2.pop(), r2;
  }
  intrinsic() {
    let e2 = this.ctx(), t2 = this.k, n2 = this.lay.w ?? this.lay.maxW, r2 = this.st.lines > 0 && n2 !== void 0, i2 = r2 ? n2 * t2 : 1 / 0, a2 = `${this.sig}|${i2}|${t2}|${this.root.tz}|${JSON.stringify(this.st)}`;
    if (a2 === this.flowSig) return [this.lay.w ?? this.usedW / t2, this.lines.length * this.st.px * this.st.lh / t2];
    this.flowSig = a2;
    let o2 = this.flow(e2, i2), s2 = (e3) => e3.filter((e4) => !e4.atom && e4.s.trim()).length, c2 = Math.max(0, ...o2.map((e3) => e3.reduce((e4, t3) => e4 + t3.w, 0)));
    if (this.st.pretty && r2 && o2.length >= 2 && s2(o2.at(-1)) === 1) {
      let t3 = i2 * 0.5, n3 = i2, r3 = null;
      for (let i3 = 0; i3 < 12; i3++) {
        let i4 = (t3 + n3) / 2, a3 = this.flow(e2, i4);
        a3.length > o2.length ? t3 = i4 : s2(a3.at(-1)) >= 2 ? (r3 = a3, t3 = i4) : n3 = i4;
      }
      r3 && r3.length === o2.length && (o2 = r3);
    }
    if (this.st.lines > 0 && o2.length > this.st.lines) {
      o2 = o2.slice(0, this.st.lines);
      let t3 = o2.at(-1), n3 = t3.at(-1);
      e2.font = this.font(n3.sp);
      let r3 = e2.measureText(`…`).width, a3 = t3.reduce((e3, t4) => e3 + t4.w, 0);
      for (; t3.length && a3 + r3 > i2; ) {
        let n4 = t3.at(-1);
        if (n4.atom || n4.s.length <= 1) {
          t3.pop(), a3 -= n4.w;
          continue;
        }
        e2.font = this.font(n4.sp), n4.s = n4.s.slice(0, -1);
        let r4 = e2.measureText(n4.s).width;
        a3 -= n4.w - r4, n4.w = r4;
      }
      for (; t3.length && !t3.at(-1).atom && !t3.at(-1).s.trim(); ) a3 -= t3.pop().w;
      t3.push({ s: `…`, sp: n3.sp, w: r3 });
    }
    this.lines = o2, this.usedW = Math.max(c2, ...o2.map((e3) => e3.reduce((e4, t3) => e4 + t3.w, 0)));
    let l2 = this.st.px * this.st.lh;
    return [this.lay.w ?? this.usedW / t2, o2.length * l2 / t2];
  }
  ctx() {
    return H ??= document.createElement(`canvas`).getContext(`2d`), H;
  }
  get lineH() {
    return this.st.px * this.st.lh;
  }
  get lineCount() {
    return this.intrinsic(), this.lines.length;
  }
  paint() {
    super.paint();
    let e2 = x() * this.root.tz, t2 = Math.ceil(4 * e2), n2 = this.lineH, r2 = Math.ceil(this.usedW) + t2 * 2, i2 = Math.ceil(this.lines.length * n2) + t2 * 2, a2 = `${this.sig}|${r2}x${i2}|${JSON.stringify(this.st)}`;
    if (a2 === this.drawn) return;
    this.drawn = a2;
    let o2 = this.scene.textures;
    if (o2.exists(this.key) && o2.remove(this.key), !this.lines.some((e3) => e3.length)) {
      this.img.setVisible(false);
      return;
    }
    let s2 = o2.createCanvas(this.key, Math.max(1, r2), Math.max(1, i2)), c2 = s2.context;
    c2.textBaseline = `middle`, c2.lineJoin = `round`;
    let l2 = this.st.halo;
    this.hits = [], this.lines.forEach((r3, i3) => {
      let a3 = r3.reduce((e3, t3) => e3 + t3.w, 0), o3 = this.st.align ?? `left`, s3 = t2 + (o3 === `right` ? this.usedW - a3 : o3 === `center` ? (this.usedW - a3) / 2 : 0), u2 = t2 + i3 * n2 + n2 / 2;
      for (let i4 of r3) {
        let r4 = i4.sp;
        if (c2.font = this.font(r4), r4.key) {
          let e3 = this.hits.at(-1), a4 = s3 - t2, o4 = u2 - n2 / 2 - t2;
          e3 && e3.key === r4.key && Math.abs(e3.y - o4) < 0.5 && Math.abs(e3.x + e3.w - a4) < 0.5 ? e3.w += i4.w : this.hits.push({ key: r4.key, x: a4, y: o4, w: i4.w, h: n2 });
        }
        if (r4.box) {
          let e3 = r4.box, t3 = u2 - e3.size / 2;
          e3.bg && (c2.save(), e3.drop && (c2.shadowColor = e3.drop, c2.shadowOffsetY = 2 * this.k), c2.fillStyle = U(e3.bg), c2.beginPath(), c2.roundRect(s3, t3, e3.size, e3.size, e3.r), c2.fill(), c2.restore());
          let n3 = e3.img && this.scene.textures.exists(e3.img) ? this.scene.textures.get(e3.img).getSourceImage() : null;
          if (n3?.width) {
            let r5 = Math.min(e3.imgPx / n3.width, e3.imgPx / n3.height), i5 = n3.width * r5, a4 = n3.height * r5;
            c2.drawImage(n3, s3 + (e3.size - i5) / 2, t3 + (e3.size - a4) / 2, i5, a4);
          }
        } else if (r4.dot) {
          let [t3, n3] = r4.dot, i5 = n3 * e2 / 2;
          c2.fillStyle = U(t3), c2.beginPath(), c2.arc(s3 + i5, u2, i5, 0, Math.PI * 2), c2.fill();
        } else if (r4.img !== void 0) {
          let t3 = r4.img && this.scene.textures.exists(r4.img) ? this.scene.textures.get(r4.img).getSourceImage() : null, n3 = (r4.imgPx ?? 20) * e2;
          if (t3) {
            let r5 = t3.width, i5 = n3 / (r5 / 2), a4 = n3 / 2 + 1.5 * e2;
            c2.save(), c2.beginPath(), c2.arc(s3 + n3 / 2, u2, a4, 0, Math.PI * 2), c2.clip(), c2.drawImage(t3, s3 + n3 / 2 - r5 * i5 / 2, u2 - r5 * i5 / 2, r5 * i5, r5 * i5), c2.restore();
          }
        } else {
          if (r4.mark) {
            let [t4] = r4.mark, n4 = (r4.markPad ?? 3) * e2, a4 = r4.markImg ? r4.markImg[1] + 3 * e2 : 0, o4 = c2.measureText(i4.s).width + n4 * 2 + a4, l3 = r4.markH === void 0 ? (r4.px ?? this.st.px) * 1.25 : r4.markH * e2, d2 = (r4.markR ?? 4) * e2;
            if (r4.gem) {
              let n5 = U(t4), r5 = u2 - l3 / 2, i5 = c2.createLinearGradient(0, r5, 0, r5 + l3);
              i5.addColorStop(0, P(n5, 58, `#ffffff`)), i5.addColorStop(0.5, n5), i5.addColorStop(1, P(n5, 80, `#000000`)), c2.save(), c2.beginPath(), c2.roundRect(s3, r5, o4, l3, d2), c2.fillStyle = i5, c2.fill(), c2.clip(), c2.fillStyle = P(n5, 62, `#0b1a2e`), c2.fillRect(s3, r5 + l3 - 1.5 * e2, o4, 1.5 * e2), c2.fillStyle = `rgba(255,255,255,0.4)`, c2.beginPath(), c2.roundRect(s3 + d2 * 0.55, r5 + e2, o4 - d2 * 1.1, l3 * 0.34, l3 * 0.17), c2.fill(), c2.restore();
            } else c2.fillStyle = U(t4), c2.beginPath(), c2.roundRect(s3, u2 - l3 / 2, o4, l3, d2), c2.fill();
            if (r4.ring && (c2.strokeStyle = U(r4.ring), c2.lineWidth = e2, c2.beginPath(), c2.roundRect(s3 + e2 / 2, u2 - l3 / 2 + e2 / 2, o4 - e2, l3 - e2, Math.max(0, d2 - e2 / 2)), c2.stroke()), r4.under) {
              c2.save(), c2.beginPath(), c2.roundRect(s3, u2 - l3 / 2, o4, l3, d2), c2.clip();
              let t5 = (r4.underW ?? 2) * e2;
              c2.fillStyle = U(r4.under), c2.fillRect(s3, u2 + l3 / 2 - t5, o4, t5), c2.restore();
            }
          }
          if (r4.markImg) {
            let [t4, n4] = r4.markImg, i5 = t4 && this.scene.textures.exists(t4) ? this.scene.textures.get(t4).getSourceImage() : null;
            if (i5?.width) {
              let t5 = Math.min(n4 / i5.width, n4 / i5.height), a4 = i5.width * t5, o4 = i5.height * t5;
              c2.drawImage(i5, s3 + (r4.markPad ?? 3) * e2 + (n4 - a4) / 2, u2 - o4 / 2, a4, o4);
            }
          }
          let t3 = r4.mark ? s3 + (r4.markPad ?? 3) * e2 + (r4.markImg ? r4.markImg[1] + 3 * e2 : 0) : s3, n3 = U(r4.mark ? r4.mark[1] : r4.color);
          l2 && !r4.mark ? (c2.save(), c2.strokeStyle = U(l2), c2.lineWidth = 3.5 * e2, c2.shadowColor = U(l2), c2.shadowOffsetY = 2 * e2, c2.strokeText(i4.s, t3, u2), c2.restore()) : this.st.shadow && !r4.mark ? (c2.save(), c2.fillStyle = this.st.shadow, c2.fillText(i4.s, t3, u2 + 1 * e2), c2.restore()) : r4.gem && r4.mark && n3 === `#ffffff` && (c2.save(), c2.fillStyle = P(U(r4.mark[0]), 55, `#000000`), c2.fillText(i4.s, t3, u2 + 1 * e2), c2.restore()), c2.fillStyle = n3, c2.fillText(i4.s, t3, u2);
        }
        s3 += i4.w;
      }
    }), s2.refresh(), this.img.setTexture(this.key).setPosition(-t2, -t2).setVisible(true);
  }
  get image() {
    return this.img;
  }
  get pad() {
    return Math.ceil(4 * x() * this.root.tz);
  }
}, ke = {}, Ae = {}, je = (e2, t2) => e2 === `npc` ? Ae[t2 ?? ``] : ke[e2], Me = (e2) => `ui/window-${e2 === `topup` ? `treasure` : e2}`, Ne = (e2, t2) => e2 && !t2 ? e2 === `notice` ? 84 : 48 : 38, Pe = {};
function Fe(e2) {
  let t2 = 0 + e2.roof.h + 2, n2 = t2 + e2.plaque.h + 2, r2 = n2 + e2.body.h + 2;
  return { roof: 0, plaque: t2, body: n2, deco: r2, w: Math.max(e2.roof.w, e2.body.w, e2.plaque.w), h: r2 + (e2.deco?.rect.h ?? 0) };
}
function Ie(e2, t2, n2) {
  let { x0: r2, x1: i2, y0: a2, paper: o2 } = e2.panel;
  return Math.round(Math.min(n2 ? 46 : 96, (o2 - a2) * Math.min(t2 / (i2 - r2), Le)));
}
var Le = 0.275, Re = (e2, t2) => {
  let n2 = e2.plaque.h * W(e2, t2);
  return n2 >= 48 ? `lg` : n2 >= 38 ? `md` : `sm`;
}, ze = (e2, t2) => Math.max(0, (e2.panel.y0 - Math.min(e2.roof.y, e2.plaque.y)) * W(e2, t2)), Be = (e2, t2) => (e2.titleW ?? e2.plaque.w * 0.8) * W(e2, t2), W = (e2, t2) => t2 / (e2.panel.paper - e2.panel.y0);
function Ve(e2, t2) {
  let n2 = W(e2, t2), r2 = e2.panel;
  return [Math.round((r2.inner[0] - r2.x0) * n2), Math.round((r2.x1 - r2.inner[1]) * n2), Math.round((r2.bottom - e2.cut.paper.y1) * n2)];
}
var He = (e2, t2) => [Math.round(e2.slice.l * W(e2, t2)), Math.round(e2.slice.r * W(e2, t2))], Ue = (e2, t2) => Math.max(0, (e2.slice.b - (e2.body.y + e2.body.h - e2.cut.paper.y1)) * W(e2, t2)), We = { h: 41, medal: 33, icon: 26, px: 13.5 }, Ge = { ..._, r: j.xl, border: [5, w.navy800] }, Ke = { r: j.xl, flat: `bottom`, h: 38, fill: [[0, w.navy700], [1, w.navy800]], gloss: [0.45, `rgba(255,255,255,0.14)`, `rgba(255,255,255,0)`] }, qe = (e2, t2, n2 = 20, r2 = 30, i2 = 38) => {
  let a2 = new N(e2, { w: r2, h: i2 });
  return a2.add(new D(e2, { abs: { x: 0, y: (i2 - r2) / 2 }, w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }, `medal`, { r: j.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, `#ffffff`], [0.72, w.sky300], [1, w.sky300]] }, drop: [[3, 0, F(0.3)]] })).add(new I(e2, n2, t2)), a2;
}, Je = (e2) => ({ px: e2.fs(`xl`), weight: 800, color: `#ffffff`, halo: w.navy950, stroke: 3, shadowY: 1, align: `left` });
function Ye(e2, t2, n2, r2) {
  let i2 = n2.pad ?? [12, 14, 12, 14], a2 = Zt(e2, n2.width, n2.zoom ?? 1) - 10 - i2[1] - i2[3], o2 = n2.cloud === false ? { ...Ge, cloud: 0 } : Ge;
  return $t(e2, t2, (e3, t3, n3, i3) => r2(e3, t3, n3, a2, i3), { width: n2.width, place: n2.place ?? `center`, tail: n2.tail, maxH: n2.maxH, over: n2.over, zoom: n2.zoom, dim: n2.dim, pad: i2, face: { key: n2.cloud === false ? `win-hub-clear` : `win-hub`, spec: o2 }, inset: 5, headerClose: true, head: (e3, t3, r3) => {
    let i3 = n2.subhead ? e3.add(new N(t3, { dir: `col`, align: `stretch` })) : e3, a3 = n2.title, o3 = i3.add(new Xe(t3, {}, { title: typeof a3 == `function` ? a3() : a3, icon: n2.icon, onClose: r3 }));
    typeof a3 == `function` && o3.c.once(`destroy`, oe(() => {
      o3.title = a3();
    })), n2.subhead?.(i3, t3);
  } });
}
var Xe = class extends D {
  tl;
  plaque = null;
  fitKey = ``;
  constructor(e2, t2, n2) {
    let r2 = o.narrow || o.short, i2 = n2.identity ? Pe[n2.identity] : void 0, a2 = !!i2, s2 = i2 ? Ie(i2, 960, r2) : Ne(n2.identity, r2);
    super(e2, { dir: `row`, align: `center`, gap: 8, h: s2, pad: n2.identity ? [0, 10, 0, 12] : [0, 6, 0, 8], ...t2 }, n2.identity ? `win-title` : `win-hub-title`, n2.identity ? null : Ke);
    o.touch && (this.lay.h = touchUnits(e2, 44, v(), this.lay.h ?? 0));
    let c2 = n2.identity ? this.add(new N(e2, { w: 30 })) : null;
    if (i2 && (this.plaque = { shell: i2, gap: c2, close: n2.onClose ? r2 ? `sm` : Re(i2, s2) : null }), n2.icon && !n2.identity && this.add(qe(e2, n2.icon)), this.tl = this.add(new A(e2, { grow: 1, shrink: 1 }, n2.identity ? { px: e2.fs(a2 ? r2 ? `xl` : `x2` : s2 > 38 ? `xl` : `lg`), weight: 900, color: w.gold100, halo: w.navy950, stroke: 2.5, shadowY: 0, align: `center` } : Je(e2), n2.title)), this.tl.setLetterSpacing((n2.identity ? 0.04 : 0.01) * e2.fs(`lg`)), n2.onClose) {
      let t3 = ue(e2), r3 = this.add(new Q(e2, { w: t3, h: t3 }, { variant: `seal`, size: this.plaque?.close ?? `xs`, icon: `cross-mark`, round: true, disc: a2 }, n2.onClose)).kids.find((e3) => e3 instanceof I);
      r3 && !a2 && (r3.lay.w = r3.lay.h = 12);
    }
  }
  set title(e2) {
    this.tl.text = e2;
  }
  fitPlaque(e2) {
    let t2 = this.plaque;
    if (!t2) return;
    let n2 = t2.shell, r2 = Ie(n2, e2, o.narrow || o.short), i2 = t2.close ? Z(this.root, t2.close) : 0, a2 = Math.max(6, Math.round((n2.panel.x1 - n2.closeX) * W(n2, r2) - i2 / 2));
    this.lay.h = o.touch ? touchUnits(this.root, 44, v(), Math.max(r2, i2)) : r2, this.lay.pad = [0, a2, 0, 12], t2.gap.lay.w = Math.max(0, a2 + (i2 ? i2 + 8 : 0) - 20);
    o.touch && (this.tl.lay.dy = (r2 - this.lay.h) / 2);
    let s2 = Be(n2, r2), c2 = [`x2`, `xl`, `lg`, `md`, `sm`].slice(o.narrow || o.short ? 1 : 0), l2 = `${s2}|${this.tl.text}`;
    if (l2 !== this.fitKey) {
      this.fitKey = l2;
      for (let e3 of c2) if (this.tl.style({ px: this.root.fs(e3) }), this.tl.measure(), this.tl.mw <= s2) break;
    }
  }
}, G = /* @__PURE__ */ new WeakMap();
function Ze(e2) {
  let t2 = G.get(e2);
  return t2 && (t2.tw.remove(), G.delete(e2), e2.lay.dx = t2.base[0], e2.lay.dy = t2.base[1]), [e2.lay.dx ?? 0, e2.lay.dy ?? 0];
}
function K(e2, t2, n2, r2) {
  e2.lay.dx = t2[0] + n2, e2.lay.dy = t2[1] + r2, e2.root.dirty();
}
function Qe(e2, t2 = d.pop, n2 = 0.6, r2 = 0, i2 = `Back.easeOut`) {
  let a2 = e2.c, o2 = Ze(e2);
  if (u()) return a2.setScale(1).setAlpha(1), null;
  let s2 = { s: n2 }, c2 = () => {
    a2.setScale(s2.s).setAlpha(Math.max(0, Math.min(1, (s2.s - n2) / (1 - n2)))), K(e2, o2, e2.w * (1 - s2.s) / 2, e2.h * (1 - s2.s) / 2);
  };
  c2();
  let l2 = e2.scene.tweens.add({ targets: s2, s: 1, duration: t2, delay: r2, ease: i2, onUpdate: c2, onComplete: () => {
    G.delete(e2), a2.setScale(1).setAlpha(1), K(e2, o2, 0, 0);
  } });
  return G.set(e2, { tw: l2, base: o2 }), l2;
}
function $e(e2, t2, n2 = 0, r2 = d.win, i2 = 0) {
  let a2 = e2.c, o2 = Ze(e2);
  if (u()) return a2.setAlpha(1), null;
  let s2 = { f: 0 }, c2 = () => {
    a2.setAlpha(s2.f), K(e2, o2, t2 * (1 - s2.f), n2 * (1 - s2.f));
  };
  c2();
  let l2 = e2.scene.tweens.add({ targets: s2, f: 1, duration: r2, delay: i2, ease: `Cubic.easeOut`, onUpdate: c2, onComplete: () => {
    G.delete(e2), a2.setAlpha(1), K(e2, o2, 0, 0);
  } });
  return G.set(e2, { tw: l2, base: o2 }), l2;
}
function et(e2, t2 = 8) {
  let n2 = e2.c;
  e2.scene.tweens.killTweensOf(n2), n2.setAlpha(1), u() || e2.scene.tweens.add({ targets: n2, alpha: 0.45, duration: 1200, yoyo: true, repeat: Math.max(0, Math.round(t2 / 2) - 1), ease: `Sine.easeInOut` });
}
var q = (e2, t2, n2) => (o.narrow ? t2 : n2) * (x() / c()) * e2.tz / e2.k;
function tt(e2, t2, n2, r2) {
  let i2 = `kd-modern:ui:dash${n2}@${t2}x${r2.toFixed(2)}`;
  if (e2.textures.exists(i2)) return i2;
  let a2 = Math.max(1, Math.round(r2)), o2 = e2.textures.createCanvas(i2, Math.max(1, t2), a2), s2 = o2.context, c2 = Math.max(2, Math.round(3 * r2));
  s2.fillStyle = n2;
  for (let e3 = 0; e3 < t2; e3 += c2 * 2) s2.fillRect(e3, 0, Math.min(c2, t2 - e3), a2);
  return o2.refresh(), i2;
}
var nt = class extends N {
  col;
  constructor(e2, t2 = `rgba(111,136,184,0.35)`) {
    super(e2, { h: 1 }), this.col = t2;
  }
  paint() {
    super.paint(), this.c.removeAll(true), this.c.add(this.scene.add.image(0, 0, tt(this.scene, Math.max(1, Math.round(this.w * this.k)), this.col, this.k)).setOrigin(0, 0));
  }
};
function rt(e2, t2) {
  let n2 = `kd-modern:ui:fade${t2}`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = e2.textures.createCanvas(n2, 64, 2), i2 = r2.context, a2 = i2.createLinearGradient(0, 0, 64, 0);
  return a2.addColorStop(0, t2), a2.addColorStop(1, `rgba(255,255,255,0)`), i2.fillStyle = a2, i2.fillRect(0, 0, 64, 2), r2.refresh(), n2;
}
function it(e2, t2, n2) {
  let r2 = `kd-modern:ui:chev${t2}@${n2.toFixed(2)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = Math.ceil(12 * n2), a2 = e2.textures.createCanvas(r2, i2, i2), o2 = a2.context, s2 = 4 * n2;
  return o2.strokeStyle = t2, o2.lineWidth = 2.5 * n2, o2.lineCap = `square`, o2.beginPath(), o2.moveTo(i2 / 2 - s2 / 2, i2 / 2 - s2), o2.lineTo(i2 / 2 + s2 / 2, i2 / 2), o2.lineTo(i2 / 2 - s2 / 2, i2 / 2 + s2), o2.stroke(), a2.refresh(), r2;
}
function at(e2, t2) {
  let n2 = `kd-modern:ui:diamond@${t2.toFixed(2)}`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = Math.ceil(10 * t2), i2 = e2.textures.createCanvas(n2, r2, r2), a2 = i2.context, o2 = a2.createLinearGradient(0, 0, r2, r2), s2 = 3.5 * Math.SQRT2 * t2;
  return o2.addColorStop(0, w.navy400), o2.addColorStop(1, w.navy600), a2.fillStyle = o2, a2.beginPath(), a2.moveTo(r2 / 2, r2 / 2 - s2), a2.lineTo(r2 / 2 + s2, r2 / 2), a2.lineTo(r2 / 2, r2 / 2 + s2), a2.lineTo(r2 / 2 - s2, r2 / 2), a2.closePath(), a2.fill(), i2.refresh(), n2;
}
var J = class extends N {
  im;
  constructor(e2, t2, n2) {
    super(e2, t2), this.im = this.scene.add.image(0, 0, n2).setOrigin(0, 0), this.c.add(this.im);
  }
  intrinsic() {
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
  paint() {
    super.paint(), this.im.setDisplaySize(Math.max(1, this.w * this.k), Math.max(1, this.h * this.k));
  }
}, Y = 0.35, ot = [0.48844999999999994, 0.715 - 0.715 * Y, 0.072 - 0.072 * Y, 0.213 - 0.213 * Y, 0.81475, 0.072 - 0.072 * Y, 0.213 - 0.213 * Y, 0.715 - 0.715 * Y, 0.3968], st = (e2) => (e2 = e2 < 0 ? 0 : e2 > 1 ? 1 : e2, e2 = (e2 - 0.5) * 0.8 + 0.5, e2 = e2 < 0 ? 0 : e2 > 1 ? 1 : e2, e2 *= 1.06, (e2 > 1 ? 1 : e2) * 0.78 + 0.22);
function ct(e2, t2) {
  let n2 = e2[t2] / 255, r2 = e2[t2 + 1] / 255, i2 = e2[t2 + 2] / 255, a2 = ot;
  e2[t2] = st(a2[0] * n2 + a2[1] * r2 + a2[2] * i2) * 255, e2[t2 + 1] = st(a2[3] * n2 + a2[4] * r2 + a2[5] * i2) * 255, e2[t2 + 2] = st(a2[6] * n2 + a2[7] * r2 + a2[8] * i2) * 255;
}
function lt(e2, t2, n2) {
  let r2 = new Uint8ClampedArray([e2 * 255, t2 * 255, n2 * 255]);
  return ct(r2, 0), [r2[0] / 255, r2[1] / 255, r2[2] / 255];
}
function X(e2) {
  let t2, n2, r2, i2 = 1, a2 = e2.match(/rgba?\(([^)]+)\)/);
  if (a2) {
    let e3 = a2[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    [t2, n2, r2] = [e3[0] / 255, e3[1] / 255, e3[2] / 255], i2 = e3[3] ?? 1;
  } else {
    let i3 = parseInt(e2.slice(1, 7), 16);
    [t2, n2, r2] = [(i3 >> 16 & 255) / 255, (i3 >> 8 & 255) / 255, (i3 & 255) / 255];
  }
  let [o2, s2, c2] = lt(t2, n2, r2);
  return `rgba(${Math.round(o2 * 255)}, ${Math.round(s2 * 255)}, ${Math.round(c2 * 255)}, ${i2})`;
}
function ut(e2) {
  let t2 = (e3) => typeof e3 == `string` ? X(e3) : e3.map(([e4, t3]) => [e4, X(t3)]);
  return { ...e2, fill: e2.fill === void 0 ? void 0 : t2(e2.fill), border: e2.border && [e2.border[0], X(e2.border[1])], inset: e2.inset?.map(([e3, t3]) => [e3, X(t3)]), lip: e2.lip && [e2.lip[0], t2(e2.lip[1])], gloss: e2.gloss && [e2.gloss[0], X(e2.gloss[1]), X(e2.gloss[2])], rim: e2.rim && [e2.rim[0], X(e2.rim[1])], shade: e2.shade && [e2.shade[0], X(e2.shade[1])], drop: void 0 };
}
function dt(e2, t2) {
  let n2 = `${t2}:off`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = e2.textures.get(t2).getSourceImage(), i2 = r2.width, a2 = r2.height, o2 = e2.textures.createCanvas(n2, i2, a2), s2 = o2.context;
  s2.drawImage(r2, 0, 0);
  let c2 = s2.getImageData(0, 0, i2, a2), l2 = c2.data;
  for (let e3 = 0; e3 < l2.length; e3 += 4) l2[e3 + 3] && ct(l2, e3);
  return s2.putImageData(c2, 0, 0), o2.refresh(), n2;
}
var ft = { default: { top: `#ffffff`, mid: w.sky200, bot: w.sky300, edge: w.sky700, hi: `#ffffff`, fg: w.ink900 }, primary: { top: w.gold200, mid: w.gold400, bot: w.gold500, edge: w.gold700, hi: w.gold100, fg: w.gold900 }, success: { top: w.jade200, mid: w.jade400, bot: w.jade500, edge: w.jade700, hi: w.jade100, fg: w.jade900 }, danger: { top: `#ffb4b4`, mid: `#f07070`, bot: w.rose500, edge: w.rose700, hi: `#ffe4e4`, fg: `#ffffff` }, selected: { top: w.navy200, mid: w.navy400, bot: w.navy600, edge: w.navy800, hi: `rgba(255,255,255,0.6)`, fg: `#ffffff` }, seal: { top: `#f07a6c`, mid: `#d9453a`, bot: w.rose700, edge: `#6e1818`, hi: `rgba(255,255,255,0.45)`, fg: `#ffffff` } }, pt = {}, mt = {}, ht = { "mau-gold-rect": h.gold, "mau-gold-rect-lt": h.gold, "inv-sell-gold": h.gold, "ab-bid-gold": h.gold, "g-white-c": h.white, "mau-line-pill": h.white, "mk-face-off": h.white, "mau-pick-off": h.white, "mau-pick-on": h.goldSoft }, gt = { primary: h.gold, gold: h.gold, default: h.white, line: h.white, soft: h.white, cream: h.white, selected: h.goldSoft, softOn: h.goldSoft, danger: h.red, success: h.green, green: h.green, grey: h.grey }, _t = { xs: 12, sm: 14, md: 17, lg: 20 }, vt = { xs: 28, sm: 32, md: 36, lg: 40 }, yt = { xs: 24, sm: 26, md: 30, lg: 34 }, bt = (e2, t2) => o.narrow ? (o.short ? yt : vt)[t2] * v() / e2.k : 0;
function Z(e2, t2, n2 = true) {
  if (!o.touch) return { xs: 24, sm: 27, md: 32, lg: 42 }[t2];
  let [r2, i2] = { xs: [24, 32], sm: [26, 36], md: [29, 40], lg: [33, 44] }[t2];
  return touchUnits(e2, t2 === `lg` ? 48 : 44, v(), Math.max(q(e2, r2, i2), n2 ? bt(e2, t2) : 0));
}
var xt = (e2, t2) => {
  let n2 = Z(e2, `lg`), r2 = Math.round(n2 * 1.8), i2 = [Z(e2, `xs`), Z(e2, `sm`), Z(e2, `md`), n2, Math.round(n2 * 1.2), r2].reduce((e3, n3) => Math.abs(n3 - t2) < Math.abs(e3 - t2) ? n3 : e3);
  return i2 === r2 && t2 < r2 ? t2 : i2;
}, St = 0.34, Ct = (e2, t2) => {
  if (o.touch || o.narrow) return 1 / 0;
  let n2 = Z(e2, `sm`);
  return e2.fs(`sm`) + (e2.fs(`lg`) - e2.fs(`sm`)) * Math.min(1, Math.max(0, (t2 - n2) / (Z(e2, `lg`) - n2)));
};
function wt(e2, t2) {
  let n2 = Z(e2, `lg`), r2 = t2 / n2;
  let px = t2 * (r2 <= 0.8 ? 0.48 : r2 <= 1 ? 0.48 - (r2 - 0.8) * 0.25 : r2 < 1.75 ? 0.43 - (r2 - 1) * 0.04 / 0.75 : 0.39);
  o.touch && (px = Math.min(touchFont(14, v(), px * e2.k), t2 * e2.k * 0.36) / e2.k);
  return { px, icon: Math.round(t2 * 0.64), gap: Math.max(4, Math.round(t2 * 0.14)), pill: t2 >= n2 * 1.15 };
}
var Q = class extends N {
  get variant() {
    return this.o.variant;
  }
  face;
  plate = null;
  label;
  icon;
  spin;
  xMark = null;
  spinTw = null;
  busyMix = 0;
  busyGoal = 0;
  busyTw = null;
  iconA = 1;
  o;
  fn = null;
  lastTap = -1 / 0;
  autoW = false;
  autoH = false;
  styledH;
  basePx = 0;
  ownPx = 1 / 0;
  ownH = false;
  rawH;
  pillShape = false;
  constructor(e2, t2, n2, r2) {
    let i2 = n2.size === `lg` && o.narrow && !o.touch ? `md` : n2.size ?? o.ctl;
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6, ...t2 }), this.o = { variant: `default`, ...n2, size: i2 }, this.face = this.add(new D(e2, { abs: { x: 0, y: 0 } }, ``, null));
    let a2 = L(e2, n2.iconSize ?? _t[i2]);
    n2.variant === `seal` && (this.xMark = this.add(new z(e2, { w: a2, h: a2, abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      e3.strokeStyle = `#ffffff`, e3.lineWidth = n3 * 0.2, e3.lineCap = `round`;
      let i3 = n3 * 0.26, a3 = n3 - i3;
      e3.beginPath(), e3.moveTo(i3, i3), e3.lineTo(a3, r3 - i3), e3.moveTo(a3, i3), e3.lineTo(i3, r3 - i3), e3.stroke();
    }))), this.icon = this.add(new I(e2, a2, n2.icon ?? ``)), this.icon.shown = !!n2.icon, n2.arrow && n2.icon && (ie(n2.icon)?.svg ? this.icon.img.setAngle(n2.arrow === `left` ? 90 : -90) : this.icon.img.setFlipX(n2.arrow === `left`)), this.label = this.add(new A(e2, { shrink: 1 }, { px: e2.fs(i2), weight: 700, color: w.ink900 }, n2.text ?? ``)), this.label.shown = !!n2.text, this.spin = this.add(new I(e2, a2, `cycle`)), this.spin.lay.abs = { x: 0, y: 0 }, this.spin.shown = false, this.fn = r2 ?? null, this.armTip(), this.c.once(V.GameObjects.Events.DESTROY, () => {
      this.spinTw?.remove(), this.busyTw?.remove();
    }), this.restyle(), n2.dot && this.add(new re(e2, { abs: { r: -5, y: -5 } }));
  }
  get px() {
    return this.o.px;
  }
  set(e2) {
    let t2 = this.o;
    return this.o = { ...this.o, ...e2 }, e2.dims && e2.dims !== t2.dims && (this.ownH = false), e2.text !== void 0 && e2.text !== t2.text && (this.label.text = e2.text, this.label.shown = !!e2.text), e2.icon !== void 0 && e2.icon !== t2.icon && (this.icon.name(e2.icon), this.icon.shown = !!e2.icon), e2.size !== void 0 && e2.size !== t2.size && (this.icon.lay.w = this.icon.lay.h = this.spin.lay.w = this.spin.lay.h = L(this.root, this.o.iconSize ?? _t[e2.size])), Object.keys(e2).some((e3) => e3 !== `reason` && this.o[e3] !== t2[e3]) && this.restyle(), (!!e2.tip != !!t2.tip || e2.disabled !== void 0 || e2.reason !== void 0) && this.armTip(), (this.o.size !== t2.size || this.o.dims !== t2.dims || this.o.px !== t2.px) && (this.wide = 0), this;
  }
  refresh() {
    return this.restyle(), this;
  }
  alts() {
    return (this.o.fit ?? []).map((e2) => [e2, this.icon.shown]);
  }
  wide = 0;
  wideLang = ``;
  measure() {
    if (this.lay.h !== this.styledH && (this.lay.h === this.rawH && this.styledH !== void 0 ? this.lay.h = this.styledH : (this.styledH !== void 0 && (this.autoH = false, this.ownH = true), this.restyle())), super.measure(), this.square || this.lay.w !== void 0) return;
    let e2 = t(() => i.locale);
    e2 !== this.wideLang && (this.wideLang = e2, this.wide = 0);
    let n2 = this.mw, r2 = this.alts();
    if (r2.length) {
      let e3 = this.label.fontCtx(), t2 = this.k, i2 = e3.measureText(this.label.text).width / t2, a2 = (this.icon.lay.w ?? 0) + (this.lay.gap ?? 0), o2 = this.icon.shown;
      for (let [s2, c2] of r2) n2 = Math.max(n2, this.mw + e3.measureText(s2).width / t2 - i2 + (c2 === o2 ? 0 : c2 ? a2 : -a2));
    }
    this.mw = this.wide = Math.min(this.lay.maxW ?? 1 / 0, Math.max(n2, this.wide));
  }
  fitRoom(e2) {
    let t2 = this.label, n2 = this.lay.pad, [r2, i2] = n2 === void 0 ? [0, 0] : typeof n2 == `number` ? [n2, n2] : n2.length === 2 ? [n2[1], n2[1]] : [n2[3], n2[1]], a2 = this.lay.dir === `col` ? [] : this.kids.filter((e3) => e3 !== t2 && e3.shown && !e3.lay.abs), o2 = e2 - r2 - i2 - a2.reduce((e3, t3) => e3 + t3.mw + (this.lay.gap ?? 0), 0) - 1;
    if (o2 <= 0 || !t2.text.trim()) return;
    let s2 = t2.boxW / t2.k;
    let floor = o.touch ? Math.min(1, touchFont(14, v()) / this.basePx) : Math.min(0.6, this.ownPx / this.basePx);
    s2 > o2 + 1 ? (se(t2, this.basePx, o2, floor), t2.measure()) : t2.fontPx < this.basePx && s2 * this.basePx / t2.fontPx <= o2 - 1 && (t2.style({ px: this.basePx }), t2.measure());
  }
  armTip() {
    let e2 = !!this.o.tip || !!this.o.disabled && !!this.o.reason;
    this.onTap(() => this.tap(), e2 ? () => {
      let e3 = this.o.tip || (this.o.disabled ? typeof this.o.reason == `function` ? this.o.reason() : this.o.reason : ``);
      e3 && ce(this.scene, B(this), e3);
    } : void 0);
  }
  press(e2) {
    return this.fn = e2, this;
  }
  get square() {
    return !this.o.text || !!this.o.round;
  }
  look() {
    let e2 = this.o.variant;
    return e2 === `soft` || e2 === `gold` || e2 === `line` || e2 === `grey` || e2 === `green` || e2 === `cream` ? this.o.selected ? `softOn` : e2 : e2 === `ghost` ? `ghost` : this.o.selected && e2 === "default" ? `selected` : e2;
  }
  restyle() {
    let e2 = this.root, t2 = this.o.size, n2 = o.touch, r2 = o.narrow, i2 = Z(e2, t2), a2 = t2 === `xs` ? n2 ? 10 : 8 : t2 === `sm` ? r2 ? 9 : n2 ? 12 : 10 : t2 === `lg` ? 22 : r2 ? 11 : 14;
    if ((this.lay.h === void 0 || this.autoH) && (this.lay.h = i2, this.autoH = true), this.square ? ((this.lay.w === void 0 || this.autoW) && (this.lay.w = i2, this.autoW = true), this.lay.pad = 0) : (this.autoW &&= (delete this.lay.w, false), this.lay.minW = Math.max(this.lay.minW ?? 0, i2), this.lay.pad = [0, a2]), this.o.dims) {
      let t3 = this.o.dims, n3 = t3.h === void 0 ? void 0 : xt(e2, t3.h), r3 = this.ownH ? this.lay.h : void 0;
      Object.assign(this.lay, t3, n3 === void 0 ? {} : { h: n3, ...t3.w === t3.h ? { w: n3 } : {} }), r3 !== void 0 && (this.lay.h = r3);
    }
    !this.autoH && this.lay.h !== void 0 && !this.square && !this.o.free && this.lay.dir !== `col` && (this.rawH = this.lay.h, this.lay.h = xt(e2, this.lay.h));
    if (n2 && !this.o.free) {
      this.lay.h = touchUnits(e2, 44, v(), this.lay.h ?? i2);
      this.lay.minH = touchUnits(e2, 44, v(), this.lay.minH ?? 0);
      this.square && (this.lay.w = touchUnits(e2, 44, v(), this.lay.w ?? i2));
      this.lay.minW = touchUnits(e2, 44, v(), this.lay.minW ?? 0);
    }
    let s2 = this.look(), c2 = !!this.o.disabled && !this.o.offLive, l2 = !!this.o.busy, u2 = this.o.ink ?? w.ink900, d2 = null, f2 = this.ownSkin(s2), p2 = this.o.skin && s2 !== `softOn` ? ht[this.o.skin.key] : void 0, m2 = f2 ? void 0 : p2 ?? gt[s2], g2 = m2 ? Object.keys(h).find((e3) => h[e3] === m2) : ``;
    if (f2) d2 = f2.spec;
    else if (m2) d2 = m2, u2 = this.o.ink ?? (s2 === `danger` ? `#ffffff` : s2 === `grey` ? w.ink900 : w.navy950);
    else if (s2 === `ghost`) u2 = w.ink700;
    else {
      let e3 = ft[s2];
      u2 = e3.fg, d2 = { r: j.md, ...e3.border && { border: [1, e3.border] }, inset: [[1, e3.hi]], fill: [[0, e3.top], [0.6, e3.mid], [1, e3.bot]], drop: [[2, 0, e3.edge]] };
    }
    let _2 = this.lay.h ?? i2, v2 = wt(e2, _2), b2 = s2 === `seal`;
    this.styledH = this.lay.h;
    let x2 = !!this.o.round && (s2 !== `seal` || !!this.o.disc), S2 = x2 || v2.pill && this.icon.shown && !this.square && !this.o.rect;
    this.pillShape = S2, d2 && s2 === `seal` ? x2 && (d2 = { ...d2, r: j.pill }) : d2 &&= m2 ? ee(d2, _2, S2, r2) : { ...d2, r: S2 ? j.pill : Math.round(_2 * 0.3), ...!S2 && { tall: Math.round(_2) } };
    let C2 = f2 ? f2.key : ``;
    this.face.setSkin(`btn-${C2 || (m2 ? `mau-${g2}` : s2)}${s2 === `seal` ? x2 ? `-round` : `` : `${S2 ? `-pill` : ``}-h${Math.round(_2 * 10)}${r2 ? `-n` : ``}`}${c2 ? `-off` : ``}`, d2 && c2 ? ut(d2) : d2), b2 || (this.icon.lay.w = this.icon.lay.h = this.spin.lay.w = this.spin.lay.h = v2.icon, this.square || (this.lay.gap = v2.gap));
    let T2 = this.autoH && this.o.dims?.h === void 0 && !this.ownH ? Math.min(v2.px * this.k, this.o.px ?? 1 / 0, Ct(e2, _2)) : Math.min(v2.px * this.k * y(v2.px), this.o.px ?? 1 / 0), E2 = Math.min(v2.px * this.k, St * _2 * this.k);
    n2 && !b2 && (T2 = Math.min(touchFont(14, v(), T2), _2 * this.k * 0.36), E2 = Math.min(E2, _2 * this.k * 0.36));
    if (this.ownPx = T2, this.label.style({ color: c2 ? d2 ? w.ink700 : w.ink500 : u2, ...b2 ? this.o.px && { px: this.o.px, weight: 800 } : { px: Math.max(T2, E2), weight: 900 } }), this.basePx = this.label.fontPx, !b2 && this.label.shown && this.o.text) {
      let e3 = Math.round(this.label.fontPx / this.k * 1.7);
      (this.icon.lay.w ?? 0) > e3 && (this.icon.lay.w = this.icon.lay.h = this.spin.lay.w = this.spin.lay.h = e3);
    }
    s2 === `seal` ? this.icon.img.setTint(16777215).setTintMode(V.TintModes.FILL) : this.icon.img.clearTint();
    let D2 = this.plateOf(s2), O2 = !this.square && !C2 && D2 ? `kd-modern:ui:btn-${D2}` : ``;
    O2 && this.loadPlate(O2, D2), this.plate && (!O2 || !this.plate.texture.key.startsWith(O2)) && (this.plate.destroy(), this.plate = null), this.c.setAlpha(1), this.iconA = c2 ? 0.6 : 1, this.sound = !this.o.disabled && !l2, this.fadeBusy(l2), this.root.dirty();
  }
  fadeBusy(e2) {
    let t2 = +!!e2;
    if (e2 && !this.spinTw && (this.spinTw = this.scene.tweens.add({ targets: this.spin.img, angle: 360, duration: u() ? 1600 : 800, repeat: -1 })), t2 === (this.busyTw ? this.busyGoal : this.busyMix)) {
      this.busyTw || this.endBusy();
      return;
    }
    if (this.busyTw?.remove(), this.busyTw = null, this.busyGoal = t2, this.busyMix === t2) {
      this.endBusy();
      return;
    }
    this.spin.shown = true, this.mixBusy(), this.busyTw = this.scene.tweens.add({ targets: this, busyMix: t2, delay: e2 ? 150 : 0, duration: u() ? 1 : 140, ease: `Sine.easeOut`, onUpdate: () => this.mixBusy(), onComplete: () => {
      this.busyTw = null, this.endBusy();
    } });
  }
  mixBusy() {
    let e2 = this.busyMix;
    this.label.c.setAlpha(1 - e2), this.icon.c.setAlpha(this.iconA * (1 - e2)), this.spin.c.setAlpha(e2);
  }
  endBusy() {
    this.mixBusy();
    let e2 = this.busyMix > 0;
    this.spin.shown !== e2 && (this.spin.shown = e2), !e2 && this.spinTw && (this.spinTw.remove(), this.spinTw = null, this.spin.img.setAngle(0));
  }
  loadPlate(e2, t2) {
    this.scene.textures.exists(e2) || l(this.scene, e2, r(`ui/btn-${t2}`)).then((e3) => {
      e3 && this.c.active && this.paint();
    });
  }
  tap() {
    let e2 = performance.now();
    if (!(this.o.busy || !this.o.allowRapidTaps && e2 - this.lastTap < 350)) {
      if (this.o.disabled) {
        let e3 = typeof this.o.reason == `function` ? this.o.reason() : this.o.reason;
        if (!e3) return;
        u() || this.scene.tweens.add({ targets: this.c, x: this.c.x + 3 * this.k, duration: 50, yoyo: true, repeat: 2 }), ce(this.scene, B(this), e3);
        return;
      }
      this.lastTap = e2, this.fn?.();
    }
  }
  arrange(e2, t2, n2, r2) {
    !this.square && this.label.shown && this.basePx && this.fitRoom(n2), this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), this.spin.lay.abs = { x: (n2 - this.spin.lay.w) / 2, y: (r2 - this.spin.lay.h) / 2 }, this.xMark && (this.xMark.lay.abs = { x: (n2 - this.xMark.lay.w) / 2, y: (r2 - this.xMark.lay.h) / 2 }), super.arrange(e2, t2, n2, r2);
  }
  ownSkin(e2) {
    let t2 = this.o.skin;
    return t2 && e2 !== `softOn` && !pt[t2.key] && !ht[t2.key] ? t2 : void 0;
  }
  plateOf(e2) {
    let t2 = this.o.skin;
    return (t2 && e2 !== `softOn` ? pt[t2.key] : void 0) ?? mt[e2];
  }
  paint() {
    super.paint();
    let e2 = this.look(), t2 = this.plateOf(e2), n2 = `kd-modern:ui:btn-${t2}`;
    if (this.square || this.ownSkin(e2) || !t2 || !this.scene.textures.exists(n2)) {
      this.face.shown = true, this.plate?.setVisible(false);
      return;
    }
    let r2 = this.o.disabled && !this.o.offLive ? dt(this.scene, n2) : n2, i2 = this.k, a2 = this.scene.textures.getFrame(r2), o2 = this.h * i2 / (a2.realHeight || 120);
    this.plate && this.plate.texture.key !== r2 && (this.plate.destroy(), this.plate = null), this.plate || (this.plate = this.scene.add.nineslice(0, 0, r2, void 0, 100, a2.realHeight, 40, 40, 0, 0).setOrigin(0, 0), this.c.addAt(this.plate, 1)), this.face.shown = false, this.plate.setVisible(true).setScale(o2).setSize(Math.max(81, this.w * i2 / o2), a2.realHeight);
  }
}, Tt = class extends Q {
  armed = false;
  timer = null;
  base;
  confirm;
  armHint;
  constructor(e2, t2, n2, r2) {
    super(e2, t2, { variant: `soft`, ...n2 }), this.base = { variant: `soft`, ...n2 }, this.confirm = n2.confirm, this.armHint = n2.armHint, this.press(() => {
      if (this.timer?.remove(), !this.armed) {
        this.armed = true, this.armHint ? this.armHint(true) : this.set({ variant: `danger`, icon: this.base.icon ?? `check-mark`, text: this.confirm }), this.timer = this.scene.time.delayedCall(3e3, () => this.disarm());
        return;
      }
      this.disarm(), r2();
    }), this.c.once(V.GameObjects.Events.DESTROY, () => this.timer?.remove());
  }
  disarm() {
    if (this.armed = false, this.armHint) {
      this.c.active && this.armHint(false);
      return;
    }
    this.set({ variant: this.base.variant, icon: this.base.icon ?? ``, text: this.base.text ?? `` });
  }
  alts() {
    return this.armHint ? [] : [[this.base.text ?? ``, !!this.base.icon], [this.confirm, true]];
  }
}, Et = class extends N {
  btn;
  glow;
  dot;
  p = new f();
  ready;
  on = null;
  live;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, ...t2 }), this.ready = n2.ready ?? null, this.live = n2.variant ?? `primary`, this.glow = this.add(new D(e2, { abs: { x: 0, y: 0 } }, `claim-glow`, { r: j.md, drop: [[0, 5, k(w.gold400, 0.85)]] })), this.btn = this.add(new Q(e2, { grow: 1 }, { size: n2.size ?? o.ctl, icon: n2.icon, text: n2.text ?? a(`ui.kit.claim`), dims: n2.dims, px: n2.px }, () => {
      if (n2.blocked?.() || n2.busy?.() || this.ready && !this.ready()) return;
      let e3 = this.ready;
      this.p.run(r2, e3 ? { until: () => !e3() } : {});
    })), this.dot = this.add(new re(e2, { abs: { r: -6, y: -6 } }));
    let i2 = oe(() => {
      this.sync();
      let e3 = this.p.on || !!n2.busy?.(), t3 = !!n2.blocked?.();
      this.btn.set({ busy: e3, disabled: !(this.ready?.() ?? true) || t3, reason: n2.reason?.() ?? (t3 ? a(`ui.kit.loading`) : void 0) });
    });
    this.c.once(V.GameObjects.Events.DESTROY, () => {
      i2(), this.p.done();
    }), this.sync();
  }
  sync() {
    let e2 = !this.ready || this.ready();
    if (e2 === this.on) return;
    let t2 = this.on === false;
    if (this.on = e2, this.btn.set({ variant: e2 ? this.live : `ghost`, disabled: !e2 }), this.glow.shown = e2, this.dot.shown = e2, e2 && (et(this.dot), !u())) {
      let e3 = { o: 0 }, n2 = this.k, r2 = this.btn;
      this.scene.tweens.add({ targets: e3, o: -3, duration: 350, ease: `Cubic.easeOut`, yoyo: true, delay: t2 ? 0 : 60, onUpdate: () => {
        r2.c.y = Math.round((r2.y + e3.o) * n2);
      }, onComplete: () => {
        r2.c.y = Math.round(r2.y * n2);
      } });
    }
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.btn.pillShape ? j.pill : Math.round(r2 * 0.3);
    this.glow.setSkin(`claim-glow-r${i2}`, { r: i2, drop: [[0, 5, k(w.gold400, 0.85)]] }), this.glow.lay.w = n2, this.glow.lay.h = r2, this.glow.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Dt = new Intl.Segmenter(void 0, { granularity: `word` }), Ot = (e2, t2, n2) => n2 ? ee(t2 ? h.goldSoft : h.white, n2, false, o.narrow) : { ...t2 ? h.goldSoft : h.white, r: e2 }, $ = { icon: 25, pad: 10, ig: 6.5, min: 1 }, kt = { r: j.lg, fill: [[0, `#fffef8`], [1, `#f8f2e4`]], drop: [[1, 0, F(0.08)], [3, 6, F(0.12)]] }, At = class extends N {
  id;
  face;
  tx;
  n = null;
  badge;
  on = false;
  dimmed = false;
  lockWhy;
  padlock = null;
  rearm = null;
  v;
  size;
  line = null;
  glyph = null;
  divider = null;
  glyphW = 0;
  sx = null;
  stack(e2) {
    let t2 = e2 > 0, n2 = this.sx, r2 = this.glyph;
    n2.shown !== t2 && (n2.shown = t2, this.tx.shown = !t2, Object.assign(this.lay, t2 ? { dir: `col`, justify: `start`, gap: 2, pad: [4, 3, 4, 3] } : { dir: `row`, justify: `center`, gap: this.big ? 8 : this.v === `folder` && o.narrow && !o.short ? $.ig : 4, pad: [...this.base] })), this.lay.w = t2 ? e2 : void 0;
    let i2 = t2 ? Math.max(this.glyphW, L(this.root, 22)) : this.glyphW;
    r2 && r2.lay.w !== i2 && (r2.lay.w = r2.lay.h = i2, this.root.dirty());
  }
  titleBand = null;
  band = `scroll`;
  base = [];
  tight(e2) {
    let t2 = this.lay.pad, n2 = this.base, r2 = this.size === `sm` || this.v === `seg` || this.v === `chip`;
    t2[3] = e2 ? r2 ? 5 : 7 : n2[3], t2[1] = n2[1] >= 15 ? n2[1] : e2 ? r2 ? 5 : 7 : n2[1];
  }
  fitMau(e2, t2, n2, r2) {
    this.base = this.base.map((n3, r3) => r3 === 1 ? t2 : r3 === 3 ? e2 : n3);
    let i2 = this.lay.pad;
    i2[1] = t2, i2[3] = e2, this.lay.gap = n2, this.glyphW = r2, this.glyph && (this.glyph.lay.w = this.glyph.lay.h = r2), this.root.dirty();
  }
  s0 = null;
  scale(e2) {
    if (e2 === 1 && !this.s0) return;
    let t2 = this.s0 ??= { px: this.tx.fontPx, gap: this.lay.gap ?? 0 }, n2 = this.lay.pad;
    n2[1] = this.base[1] * e2, n2[3] = this.base[3] * e2, this.lay.gap = t2.gap * e2, this.glyph && (this.glyph.lay.w = this.glyph.lay.h = this.glyphW * e2), this.tx.style({ px: t2.px * e2 }), e2 === 1 && (this.s0 = null), this.root.dirty();
  }
  big;
  art = false;
  constructor(e2, t2, n2, r2, i2 = false, a2 = `scroll`, s2 = false, c2, l2 = false) {
    let [u2, d2, f2] = t2, p2 = n2 === `ribbon` && s2 && o.narrow, m2 = n2 === `folder` && !i2 && !o.narrow, h2 = n2 === `folder` && o.narrow && !o.short, g2 = m2 ? [6, 13, 5, 12] : h2 ? [3, $.pad, 3, $.pad] : n2 === `folder` ? r2 === `sm` ? [3, 8, 3, 8] : r2 === `lg` ? [9, 12, 8, 12] : [6, 10, 5, 10] : n2 === `line` ? r2 === `sm` ? [3, 7, 5, 7] : r2 === `lg` ? [6, 14, 9, 14] : [4, 8, 6, 8] : [0, o.touch ? 9 : 10, 0, o.touch ? 9 : 10];
    f2 && `badge` in f2 && !h2 && (g2[1] = Math.max(g2[1], 20));
    let _2 = [...g2], y2 = o.short ? 24 : 28, b2 = o.touch ? touchUnits(e2, 44, v()) : 0, x2 = n2 === `ribbon` ? Math.max(b2, q(e2, p2 ? 54 : 44, 52)) : Math.max(b2, n2 === `seg` || n2 === `chip` ? o.touch ? q(e2, 24, 32) - 4 : 24 : o.touch ? q(e2, y2, 36) : 0);
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: m2 ? 8 : h2 ? $.ig : 4, pad: g2, minH: x2, ...b2 ? { minW: b2 } : {} }), this.id = u2, this.v = n2, this.size = r2, this.base = _2, this.big = m2, this.band = a2, this.art = l2 && n2 === `folder`, this.face = this.add(new D(e2, { abs: { x: 0, y: 0 } }, ``, null)), this.ribIcon = q(e2, p2 ? 32 : 26, 32), f2?.icon && (this.glyph = this.add(new I(e2, n2 === `ribbon` ? this.ribIcon : h2 ? $.icon : L(e2, m2 ? 20 : { sm: 13, md: 15, lg: 18 }[r2]), f2.icon))), f2?.turn && this.glyph?.img.setAngle(f2.turn), this.glyphW = this.glyph?.lay.w ?? 0;
    let S2 = h2 ? `sm` : n2 === `folder` && !o.short ? `md` : m2 ? `lg` : n2 === `seg` || n2 === `chip` || r2 === `sm` ? `xs` : r2 === `lg` ? `lg` : `sm`;
    n2 === `ribbon` && (this.titleBand = this.add(new N(e2, { dir: `row`, align: `start`, justify: `center`, gap: q(e2, 3, 3) })));
    let C2 = this.titleBand ?? this, T2 = c2 ?? e2.fs(p2 ? `x2` : a2 === `scroll` ? `lg` : o.narrow ? `xl` : `x2`);
    if (this.tx = C2.add(n2 === `ribbon` ? new R(e2, {}, { px: T2, weight: 800, color: w.ink700, align: `center` }, 1.2, 0, d2) : new A(e2, {}, { px: n2 === `folder` && c2 ? c2 : e2.fs(S2), weight: n2 === `folder` ? 800 : 700, color: w.ink700 }, d2)), n2 === `folder` && (this.sx = this.add(new R(e2, {}, { px: e2.fs(`xs`), weight: 800, color: w.ink900, align: `center` }, 1.15, 2, d2)), this.sx.shown = false), f2?.count !== void 0) {
      let t3 = C2.add(new D(e2, { minW: 16, pad: [0, 5], dir: `row`, justify: `center` }, `tab-n`, { r: j.pill, fill: `rgba(63,77,110,0.14)` }));
      this.n = t3.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: w.ink700 }, String(f2.count)));
    }
    this.badge = this.add(new ae(e2, { abs: n2 === `ribbon` ? { r: q(e2, 3, 4), y: q(e2, 2, 3) } : h2 ? { r: -2, y: -2 } : { r: n2 === `folder` ? 1 : -4, y: n2 === `folder` ? 1 : -4 } })), this.badge.count = f2?.badge ?? 0, this.dimmed = !!f2?.dim, this.dimmed && this.c.setAlpha(0.45), this.setLock(f2?.lock), n2 === `line` && (this.line = this.add(new D(e2, { abs: { x: 0, b: 0 }, h: 2 }, `tab-line`, { r: 0, fill: w.blue500 }))), n2 === `ribbon` && (this.line = this.add(new D(e2, { abs: { x: 0, b: 0 }, h: q(e2, 3, 3) }, `tab-ribbon-line`, { r: j.sm, fill: w.navy800 })), this.divider = this.add(new D(e2, { abs: { r: 0, y: 0 }, w: q(e2, 1, 1) }, `tab-ribbon-divider`, { r: 0, fill: w.sky600 }))), this.sel(false);
  }
  sel(e2) {
    this.on = e2;
    let t2 = this.v, n2 = Math.max(1, this.h), r2 = null, i2 = w.ink700, a2 = 700;
    t2 === `folder` ? (r2 = this.art && !e2 ? null : Ot(j.lg, e2, n2), i2 = this.art && !e2 ? `#ffffff` : e2 ? w.navy950 : w.ink700, a2 = e2 ? 900 : 800) : t2 === `seg` || t2 === `chip` ? (r2 = Ot(j.md, e2, n2), i2 = w.navy950, a2 = e2 ? 900 : 800) : t2 === `ribbon` ? (i2 = e2 ? w.navy950 : this.band === `line` ? w.ink500 : w.navy950, a2 = e2 ? 900 : 800, this.glyph?.c.setAlpha(e2 ? 1 : 0.78)) : i2 = e2 ? w.ink900 : w.ink500, this.face.setSkin(`tab-${t2}-${e2 ? `on` : `off`}${t2 === `folder` || t2 === `seg` || t2 === `chip` ? `@${n2.toFixed(1)}${o.narrow ? `n` : ``}` : ``}`, r2), this.tx.style(this.art ? { color: i2, weight: a2, halo: e2 ? void 0 : w.navy900, stroke: 3.5, shadowY: 0 } : { color: i2, weight: a2 }), this.line && (this.line.shown = e2), this.root.dirty();
  }
  set meta(e2) {
    this.v !== `ribbon` && e2 && `badge` in e2 && this.base[1] < 20 && (this.base = this.base.map((e3, t2) => t2 === 1 ? 20 : e3), this.lay.pad[1] = 20, this.root.dirty()), this.v === `ribbon` && this.glyph && e2?.icon && this.glyph.name(e2.icon), this.badge.count = e2?.badge ?? 0, !!e2?.dim != !!this.dimmed && (this.dimmed = !!e2?.dim, this.c.setAlpha(this.dimmed || this.lockWhy ? 0.45 : 1)), e2?.lock !== this.lockWhy && this.setLock(e2?.lock), this.n && e2?.count !== void 0 && (this.n.text = String(e2.count));
  }
  setLock(e2) {
    if (e2 !== this.lockWhy) {
      if (this.lockWhy = e2, e2 && !this.padlock) {
        let e3 = L(this.root, 14);
        this.padlock = this.add(new I(this.root, e3, `padlock`)), this.padlock.lay.abs = { x: 2, y: 2 };
      }
      this.padlock && (this.padlock.shown = !!e2), this.c.setAlpha(e2 || this.dimmed ? 0.45 : 1), this.rearm?.(), this.root.dirty();
    }
  }
  ribIcon = 0;
  ribbonMin() {
    let e2 = this.tx.fontCtx(), t2 = [...Dt.segment(this.tx.text)].filter((e3) => e3.isWordLike).map((e3) => e3.segment);
    return Math.max(0, ...t2.map((t3) => e2.measureText(t3).width / this.k)) + q(this.root, 6, 6);
  }
  ribbonFit(e2, t2, n2 = false) {
    this.glyph?.measure(), this.n?.parent?.measure();
    let r2 = q(this.root, 1, 1), i2 = this.tx, a2 = Math.ceil(i2.fontCtx().measureText(i2.text).width / this.k + r2), o2 = this.glyph ? this.ribIcon : 0, s2 = this.n?.parent?.mw ?? 0, c2 = s2 ? 3 * r2 : 0, l2 = e2 - 4 * r2 - o2 - (o2 ? 3 * r2 : 0) - s2 - c2, u2 = n2 || !!this.glyph && a2 > l2;
    this.lay.w = e2, this.lay.pad = [2 * r2, 2 * r2, (u2 ? 7 : 2) * r2, 2 * r2], this.lay.gap = (u2 ? 2 : 3) * r2, this.lay.dir = u2 ? `col` : `row`, this.glyph && (this.glyph.lay.w = this.glyph.lay.h = o2, this.glyph.measure());
    let d2 = Math.max(1, u2 ? e2 - 4 * r2 - s2 - c2 : l2), f2 = Math.min(a2, d2);
    return i2.lay.w = f2, i2.setWrap(f2), i2.measure(), this.titleBand.lay.w = f2 + s2 + c2, this.titleBand.lay.h = void 0, this.titleBand.measure(), this.divider && (this.divider.shown = !t2), this.measure(), u2;
  }
  get ribbonTitleHeight() {
    return this.titleBand?.mh ?? 0;
  }
  ribbonTitleFit(e2) {
    this.titleBand.lay.h = e2, this.titleBand.measure(), this.measure();
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.v === `ribbon` ? q(this.root, 5, 6) : 0;
    this.face.lay.w = n2, this.face.lay.h = r2 - i2 * 2, this.face.lay.abs = { x: 0, y: i2 }, this.face.measure();
    let a2 = this.band === `scroll`, o2 = this.v === `ribbon` ? n2 * (a2 ? 0.66 : 0.8) : n2;
    this.line && (this.line.lay.w = o2, this.v === `ribbon` && (this.line.lay.h = a2 ? q(this.root, 2, 2) : q(this.root, 3, 4), this.line.lay.abs = { x: (n2 - o2) / 2, b: q(this.root, 1, 1) }), this.line.measure()), this.divider && (this.divider.lay.h = r2 * 0.58, this.divider.lay.abs = { r: 0, y: r2 * 0.21 }, this.divider.measure());
    let s2 = Math.abs(r2 - this.h) > 0.01;
    super.arrange(e2, t2, n2, r2), s2 && (this.v === `folder` || this.v === `seg` || this.v === `chip`) && this.sel(this.on);
  }
}, jt = 8, Mt = class extends N {
  o;
  row;
  sc = null;
  btns = [];
  fn = () => {
  };
  plain = false;
  rowNeed = 0;
  gapX;
  fitW = -1;
  paper = null;
  band;
  revealPending = false;
  constructor(e2, t2, n2, r2) {
    let i2 = n2.variant ?? `folder`;
    if (super(e2, { dir: `col`, align: `stretch`, ...i2 === `seg` && !n2.fill ? { align: `start` } : {}, ...t2 }), this.o = { ...n2, variant: i2 }, this.tablist = i2 !== `seg`, this.band = n2.band ?? (n2.scroll ? `scroll` : o.narrow && !o.short ? `cream` : `line`), r2 && (this.fn = r2), i2 === `ribbon`) this.sc = this.add(new ge(e2, { shrink: 0 }, { axis: `x`, bar: false, content: { dir: `row`, gap: 0, align: `stretch` } })), this.row = this.sc.content, this.band === `line` && this.add(new D(e2, { h: 1 }, `tabs-rule-ribbon`, { r: 0, fill: w.sky300 }));
    else if (i2 === `seg`) this.row = this.add(new D(e2, { dir: `row`, gap: 4, pad: [1, 1, 3, 1], align: `stretch` }, ``, null));
    else {
      let t3 = i2 === `folder`, r3 = i2 === `chip`, a2 = { axis: `x`, bar: false, content: { dir: `row`, gap: t3 ? jt : r3 ? 4 : 0, pad: t3 ? [2, 2, 6, 2] : r3 ? [1, 1, 3, 1] : 0, align: t3 || r3 ? `center` : `end` } };
      this.sc = this.add(t3 && o.narrow && !o.short ? new _e(e2, { shrink: 1 }, a2, { kind: `shade`, fade: `#ffffff`, chev: true, lead: false }) : new ge(e2, { shrink: 1 }, a2)), this.row = this.sc.content, !r3 && n2.rule !== false && this.add(new D(e2, { h: 1 }, `tabs-rule-${i2}`, { r: 0, fill: t3 ? w.sky300 : w.sky500 }));
    }
    this.build();
    if (o.touch) {
      this.lay.shrink = 0;
      if (this.sc) this.sc.lay.shrink = 0;
    }
  }
  get value() {
    return this.o.value;
  }
  set value(e2) {
    if (e2 !== this.o.value) {
      this.o.value = e2, (this.o.variant === `ribbon` || this.slide()) && (this.revealPending = true);
      for (let t2 of this.btns) t2.sel(t2.id === e2);
    }
  }
  metaSig = ``;
  set items(e2) {
    let t2 = e2.length === this.o.items.length && e2.every((e3, t3) => e3[0] === this.o.items[t3][0] && e3[1] === this.o.items[t3][1]);
    if (this.o.items = e2, t2) {
      let t3 = JSON.stringify(e2.map((e3) => e3[2] ?? null));
      if (t3 === this.metaSig) return;
      this.metaSig = t3, e2.forEach((e3, t4) => {
        this.btns[t4].meta = e3[2];
      }), this.fitW = -1, this.root.dirty();
      return;
    }
    this.metaSig = JSON.stringify(e2.map((e3) => e3[2] ?? null)), this.build();
  }
  build() {
    this.row.clear(), this.btns = [], this.rowNeed = 0, this.fitW = -1, this.o.variant === `ribbon` && (this.paper = this.band === `scroll` ? this.row.add(new ye(this.root, `cultivationNav`, false)) : this.band === `cream` ? this.row.add(new D(this.root, { abs: { x: 0, y: 0 } }, `tab-ribbon-cream`, kt)) : null, this.revealPending = true), this.slide() && (this.revealPending = true);
    let e2 = this.o.variant === `folder` && !o.short ? o.ctl : this.o.size ?? o.ctl;
    for (let t2 of this.o.items) {
      let n2 = this.row.add(new At(this.root, t2, this.o.variant, e2, this.plain, this.band, this.o.tall, this.o.ribbonPx, this.o.onArt));
      this.o.fill && (n2.lay.grow = 1, n2.lay.basis0 = true), n2.sel(t2[0] === this.o.value);
      let r2 = () => {
        n2.lockWhy && ce(this.scene, B(n2), n2.lockWhy);
      }, i2 = () => {
        if (n2.lockWhy) {
          r2();
          return;
        }
        this.o.value !== t2[0] && (this.glide = true, this.value = t2[0], this.fn(t2[0]), this.o.variant !== `ribbon` && this.reveal(), this.glide = this.revealPending);
      };
      n2.rearm = () => n2.onTap(i2, n2.lockWhy ? r2 : void 0), n2.rearm(), this.btns.push(n2);
    }
  }
  slide() {
    return !!this.sc && this.o.variant !== `ribbon` && o.narrow && !o.short;
  }
  glide = false;
  reveal() {
    let e2 = this.btns.find((e3) => e3.id === this.o.value);
    e2 && this.sc && (this.slide() ? this.sc.snapReveal(e2, this.btns, this.glide) : this.sc.reveal(e2, false, this.glide));
  }
  fitPhone(e2) {
    if (Math.abs(e2 - this.fitW) < 0.5) return;
    this.fitW = e2;
    let t2 = this.gapX ?? jt, n2 = (e3) => {
      for (let t3 of this.btns) t3.scale(e3);
      return this.row.lay.gap = t2 * e3, this.row.lay.align = `center`, this.row.measure(), this.row.mw;
    }, r2 = 1, i2 = n2(1);
    for (let t3 = 0; t3 < 6 && i2 > e2 - 1 && r2 > $.min; t3++) r2 = Math.max($.min, r2 * (e2 - 1 - 4) / (i2 - 4) - 3e-3), i2 = n2(r2);
  }
  fitRibbon(e2) {
    if (!this.btns.length) return;
    let t2 = ve.cultivationNav, n2 = q(this.root, 44, 52), r2 = this.band === `scroll` ? (t2.cut[0] - t2.body[0]) * Math.min(n2 / (t2.body[3] - t2.body[1]), t2.ref) : this.band === `cream` ? q(this.root, 6, 6) : 0, i2 = Math.max((e2 - r2 * 2) / this.btns.length, ...this.btns.map((e3) => e3.ribbonMin()));
    this.row.lay.h = void 0, this.sc.lay.h = void 0, this.row.lay.w = Math.max(e2, i2 * this.btns.length + r2 * 2), this.row.lay.pad = [0, r2], this.btns.map((e3, t3) => e3.ribbonFit(i2, t3 === this.btns.length - 1)).some(Boolean) && this.btns.forEach((e3, t3) => e3.ribbonFit(i2, t3 === this.btns.length - 1, true));
    let a2 = Math.max(...this.btns.map((e3) => e3.ribbonTitleHeight));
    this.btns.forEach((e3) => e3.ribbonTitleFit(a2)), this.row.measure(), this.sc.lay.h = this.row.mh, this.sc.measure();
  }
  intrinsic() {
    return this.o.variant === `ribbon` && (this.lay.w ?? this.w) > 0 && this.fitRibbon(this.lay.w ?? this.w), super.intrinsic();
  }
  arrange(e2, t2, n2, r2) {
    if (this.o.variant === `ribbon`) {
      let e3 = this.row.mh;
      this.fitRibbon(n2), Math.abs(e3 - this.row.mh) > 0.01 && this.root.dirty();
      let t3 = this.paper;
      t3 instanceof ye ? t3.fit(this.row.mw, this.row.mh) : t3 && (t3.lay.w = this.row.mw, t3.lay.h = this.row.mh, t3.measure());
    }
    if (this.o.variant === `folder` && this.sc && o.narrow && !o.short) this.fitPhone(n2);
    else if (this.o.variant === `folder` && this.sc) {
      if (this.rowNeed && this.rowNeed <= n2 + 1) {
        this.rowNeed = 0;
        for (let e3 of this.btns) e3.stack(0);
      }
      if (!this.rowNeed) {
        for (let e3 of this.btns) e3.tight(false);
        this.row.lay.gap = this.gapX ?? jt, this.row.lay.align = `center`, this.row.measure();
        let i2 = this.row.mw > n2 + 1;
        if (i2) {
          this.row.lay.gap = 4;
          for (let e3 of this.btns) e3.tight(true);
        }
        if (i2 && !this.plain && this.btns[0]?.big && (this.row.measure(), this.row.mw > n2 + 1)) {
          this.plain = true, this.build(), this.root.dirty(), this.arrange(e2, t2, n2, r2);
          return;
        }
        if (i2 && o.narrow && !o.short) {
          this.row.lay.gap = this.gapX ?? jt;
          for (let e3 of this.btns) e3.tight(false);
          this.row.measure();
        } else i2 && (this.row.measure(), this.row.mw > n2 + 1 && (this.rowNeed = this.row.mw));
      }
      if (this.rowNeed) {
        this.row.lay.gap = 4, this.row.lay.align = `stretch`;
        let e3 = Pt(this.btns.map((e4) => e4.sx), n2 - 4 - 4 * (this.btns.length - 1), 6, L(this.root, 22) + 6);
        this.btns.forEach((t3, n3) => t3.stack(e3[n3])), this.row.measure();
      }
    } else if (this.o.variant === `seg` || this.o.variant === `chip`) {
      for (let e3 of this.btns) e3.tight(false);
      if (this.row.measure(), this.row.mw > n2 + 1) for (let e3 of this.btns) e3.tight(true);
    }
    super.arrange(e2, t2, n2, r2), this.revealPending && this.sc && this.sc.w && (this.revealPending = false, this.reveal(), this.glide = false);
  }
};
function Nt(e2, t2) {
  let n2 = e2.text, r2 = e2.k;
  if (!n2 || t2 <= 0 || te(n2)) {
    e2.setWrap(t2);
    return;
  }
  let i2 = e2.fontCtx(), a2 = /* @__PURE__ */ new Map(), o2 = (e3) => {
    let t3 = a2.get(e3);
    return t3 === void 0 && a2.set(e3, t3 = i2.measureText(e3).width), t3;
  }, s2 = n2.replace(/ +/g, ` `).split(`
`).map((e3) => e3.trim().split(` `).filter(Boolean)), c2 = (e3) => {
    let t3 = 0;
    for (let n3 of s2) for (; t3++, !(!n3.length || o2(n3.join(` `)) < e3); ) {
      let t4 = e3, r3 = 0;
      for (; r3 < n3.length; r3++) {
        let e4 = o2(`${n3[r3]} `);
        if (e4 > t4) break;
        t4 -= e4;
      }
      if (n3 = n3.slice(Math.max(1, r3)), !n3.length) break;
    }
    return t3;
  }, l2 = t2 * r2, u2 = c2(l2), d2 = Math.max(...s2.flat().map((e3) => o2(`${e3} `)));
  if (d2 >= l2) {
    e2.setWrap(Math.ceil(d2 / r2) + 1);
    return;
  }
  if (u2 < 2) {
    e2.setWrap(t2);
    return;
  }
  let f2 = Math.max(l2 / u2, d2), p2 = l2;
  for (let e3 = 0; e3 < 18 && p2 - f2 > 0.5; e3++) {
    let e4 = (f2 + p2) / 2;
    c2(e4) <= u2 ? p2 = e4 : f2 = e4;
  }
  e2.setWrap(Math.min(t2, Math.ceil(p2 / r2 + 0.5)));
}
function Pt(e2, t2, n2, r2) {
  let i2 = [], a2 = e2.map((e3) => {
    let t3 = e3.fontCtx(), a3 = e3.text.replace(`
`, ``).trim(), o3 = (e4) => t3.measureText(e4).width, s3 = false, c3 = a3.includes(` `) ? a3.match(/[^ ]+ */g) : [...Dt.segment(a3)].reduce((e4, t4) => {
      let n3 = /^[([{（［｛〈《「『【〔]+$/u.test(t4.segment);
      return e4.length && !t4.isWordLike && !n3 || s3 ? e4[e4.length - 1] += t4.segment : e4.push(t4.segment), s3 = n3, e4;
    }, []), l2 = o3(a3), u2 = 0;
    for (let e4 = 1; e4 < c3.length; e4++) {
      let t4 = Math.max(o3(c3.slice(0, e4).join(``)), o3(c3.slice(e4).join(``).trim()));
      t4 < l2 && (l2 = t4, u2 = e4);
    }
    return i2.push([a3, Math.ceil(o3(a3) / e3.k) + 2, u2 ? `${c3.slice(0, u2).join(``)}
${c3.slice(u2).join(``)}` : a3]), Math.max(r2, Math.ceil(l2 / e3.k) + 2 + n2);
  }), o2 = [...a2], s2 = a2.map((e3, t3) => t3), c2 = t2;
  for (; s2.length; ) {
    let e3 = c2 / s2.length, t3 = s2.filter((t4) => a2[t4] > e3);
    if (!t3.length) {
      for (let t4 of s2) o2[t4] = e3;
      break;
    }
    for (let e4 of t3) c2 -= a2[e4];
    s2 = s2.filter((t4) => a2[t4] <= e3);
  }
  return e2.forEach((e3, t3) => {
    let r3 = o2[t3] - n2, [a3, s3, c3] = i2[t3];
    e3.text = s3 > r3 ? c3 : a3, e3.setWrap(r3);
  }), o2;
}
var Ft = { ...h.white, r: j.md }, It = { ...h.goldSoft, r: j.md }, Lt = class extends N {
  face;
  tx;
  n;
  np;
  o;
  textPads;
  constructor(e2, t2, n2, r2) {
    let i2 = n2.size === `sm`, a2 = o.touch ? touchUnits(e2, 44, v(), Math.max(i2 ? q(e2, 24, 32) : q(e2, 26, 36), bt(e2, i2 ? `xs` : `sm`))) : i2 ? 24 : 28, s2 = [i2 ? [2, 5] : [3, 7], i2 ? [2, 9] : [3, o.touch ? 13 : 12]], c2 = s2[+!!n2.text];
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: 4, h: a2, pad: c2, ...t2 });
    o.touch && (this.lay.h = touchUnits(e2, 44, v(), this.lay.h ?? 0), this.lay.minH = touchUnits(e2, 44, v(), this.lay.minH ?? 0), this.lay.minW = touchUnits(e2, 44, v(), this.lay.minW ?? 0));
    this.textPads = t2.pad === void 0 ? s2 : null, this.o = n2, this.face = this.add(new D(e2, { abs: { x: 0, y: 0 } }, ``, null)), n2.icon && this.add(new I(e2, L(e2, i2 ? 13 : 16), n2.icon, void 0, false, !!n2.tile)), this.tx = this.add(new A(e2, { shrink: 1 }, { px: e2.fs(i2 ? `xs` : `sm`), weight: 700, color: w.ink700 }, n2.text)), this.np = n2.count !== void 0 && n2.count !== `` ? this.add(new D(e2, { minW: 18, pad: [1, 5], dir: `row`, justify: `center` }, ``, null)) : null, this.n = this.np ? this.np.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: w.ink700 }, String(n2.count))) : null, this.onTap(() => {
      if (this.o.disabled) {
        this.o.reason && ce(this.scene, B(this), this.o.reason);
        return;
      }
      r2?.();
    }), this.set(n2);
  }
  set(e2) {
    this.o = { ...this.o, ...e2 }, e2.text !== void 0 && e2.text !== this.tx.text && (this.textPads && (this.lay.pad = this.textPads[+!!e2.text]), this.tx.text = e2.text);
    let t2 = !!this.o.on;
    this.o.look === `line` ? this.face.setSkin(t2 ? `chip-line-on` : `chip-line`, t2 ? It : Ft) : this.o.look === `stick` ? this.face.setSkin(t2 ? `chip-stick-on` : `chip-stick`, C(j.md, t2 ? m : S)) : this.face.setSkin(t2 ? `chip-tab-on` : `chip-tab`, Ot(j.md, t2)), this.tx.style({ color: t2 ? w.gold900 : P(this.o.color ?? w.ink700, 70, w.ink900) }), this.np?.setSkin(t2 ? `chip-n-on` : `chip-n`, { r: j.pill, fill: t2 ? w.gold400 : w.sky300 }), this.n?.style({ color: t2 ? w.gold900 : w.ink700 }), e2.count !== void 0 && this.n && (this.n.text = String(e2.count)), this.c.setAlpha(this.o.disabled ? 0.55 : 1);
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Rt = { muted: E.body, faint: E.sub, accent: E.link, success: E.up, warn: E.warn, danger: E.down }, zt = class extends N {
  tx;
  constructor(e2, t2, n2) {
    let r2 = n2.solid ? T(n2.color ?? w.ink700, 100, w.ink900, `#ffffff`, 3.2) : n2.tone ? Rt[n2.tone] : n2.color ? P(n2.color, 55, w.ink900) : w.ink900, i2 = 0.13, a2 = n2.solid ? `#ffffff` : n2.soft && n2.tone ? T(r2, 100, w.ink900, P(r2, i2 * 100, w.sky200)) : r2;
    super(e2, { dir: `row`, align: `center`, gap: 4, ...n2.solid || n2.soft ? { pad: [1, 8] } : {}, ...t2 }), n2.sep && this.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: w.ink500 }, `·`)), n2.solid ? this.add(new D(e2, { abs: { x: 0, y: 0 } }, `tag-solid${r2}`, { r: j.md, fill: r2 })) : n2.soft && this.add(new D(e2, { abs: { x: 0, y: 0 } }, `tag-soft2${r2}`, { r: j.pill, fill: k(r2, i2), border: [1, k(r2, 0.45)] })), n2.icon && this.add(new I(e2, L(e2, 13), n2.icon)), this.tx = this.add(new R(e2, {}, { px: e2.fs(n2.solid ? `sm` : `xs`), weight: n2.solid ? 800 : 700, color: a2 }, 1.45, 0, n2.text));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids.find((e3) => e3 instanceof D);
    i2 && (i2.lay.w = n2, i2.lay.h = r2, i2.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function Bt(e2, t2) {
  let n2 = e2.root, r2 = t2.tone ?? w.sky700, i2 = o.narrow, a2 = e2.add(new N(n2, { dir: `row`, align: `center`, gap: 7, pad: t2.bare ? [i2 ? 2 : 6, 0, 2, 0] : i2 ? [2, 12, 2, 8] : [7, 12, 3, 8] })), s2 = t2.tone ? P(r2, 55, w.navy900) : P(w.blue500, 72, w.navy900);
  t2.icon ? a2.add(new I(n2, i2 ? 22 : 26, t2.icon)) : t2.label && a2.add(new z(n2, { w: i2 ? 10 : 13, h: i2 ? 10 : 13, shrink: 0 }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, n3, r3);
    i3.addColorStop(0, w.blue500), i3.addColorStop(1, s2), e3.fillStyle = i3, e3.beginPath(), e3.moveTo(n3 / 2, 0), e3.lineTo(n3, r3 / 2), e3.lineTo(n3 / 2, r3), e3.lineTo(0, r3 / 2), e3.closePath(), e3.fill();
  }));
  let c2 = a2.add(new A(n2, { shrink: 1 }, { px: o.short ? n2.fs(t2.bold ? `x2` : `lg`) : n2.fs(t2.bold ? `xl` : `lg`), weight: 800, color: s2 }, t2.label ?? ``));
  return c2.shown = t2.label !== void 0, c2.shown && c2.setLetterSpacing(0.03 * n2.fs(`md`)), a2.add(new J(n2, { grow: 1, h: t2.bold ? 2.5 : 2 }, rt(e2.scene, k(r2, 0.55)))), { head: a2, title: c2 };
}
var Vt = class extends N {
  head;
  body;
  title;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, align: `stretch`, gap: 6, ...t2 }), e2.screen ? (this.head = this.add(new N(e2, { dir: `row`, align: `center`, gap: 6 })), this.head.add(new J(e2, { w: 10, h: 10 }, at(this.scene, this.k))), this.title = this.head.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: w.navy600 }, n2.toLocaleUpperCase(`vi`))), this.title.setLetterSpacing(0.1 * e2.fs(`xs`)), this.head.add(new J(e2, { grow: 1, h: 1, minW: 12 }, rt(this.scene, w.sky500)))) : { head: this.head, title: this.title } = Bt(this, { label: n2, icon: r2, bare: true }), this.body = this.add(new N(e2, { dir: `col`, align: `stretch`, gap: 6 }));
  }
}, Ht = class extends N {
  dash = null;
  sep = false;
  sepColor = P(w.sky700, 28, `#ffffff`);
  paintSep(e2 = 0) {
    let t2 = this.k, n2 = Math.round((this.w - e2 * 2) * t2);
    if (!this.sep || n2 < 2) {
      this.dash?.setVisible(false);
      return;
    }
    let r2 = tt(this.scene, n2, this.sepColor, t2);
    this.dash || (this.dash = this.scene.add.image(0, 0, r2).setOrigin(0, 1), this.c.addAt(this.dash, 0)), this.dash.setTexture(r2).setVisible(true).setPosition(Math.round(e2 * t2), Math.round(this.h * t2));
  }
}, Ut = (e2) => e2 ? { r: j.lg, fill: k(w.gold300, 0.3) } : null, Wt = class extends Ht {
  lead;
  title;
  sub;
  trail;
  value;
  bg;
  constructor(e2, t2, n2, r2) {
    let i2 = o.narrow, a2 = !!r2;
    super(e2, { dir: `row`, align: `center`, gap: i2 ? 6 : 8, minH: i2 ? a2 ? q(e2, 26, 36) : 0 : 44, pad: i2 ? [2, a2 ? 6 : 0] : [8, a2 ? 6 : 0], ...t2 }), this.bg = this.add(new D(e2, { abs: { x: 0, y: 0 } }, ``, Ut(!!n2.highlight))), this.lead = n2.icon ? this.add(new I(e2, n2.iconSize ?? (i2 ? 20 : 22), n2.icon)) : null;
    let s2 = this.add(new N(e2, { dir: `col`, gap: 1, grow: 1, shrink: 1, align: `stretch` }));
    this.title = s2.add(new A(e2, {}, { px: e2.fs(`md`), weight: 700, color: n2.muted ? E.sub : E.title }, n2.title ?? ``)), this.title.shown = !!n2.title, this.sub = s2.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 400, color: E.sub }, n2.sub ?? ``)), this.sub.shown = !!n2.sub, this.trail = this.add(new N(e2, { dir: `row`, align: `center`, gap: 6 })), this.value = this.add(new A(e2, { shrink: 0 }, { px: e2.fs(`lg`), weight: 700, color: n2.valueColor ?? E.title }, n2.value ?? ``)), this.value.shown = !!n2.value, n2.chevron && this.add(new J(e2, { w: 12, h: 12 }, it(this.scene, P(w.sky700, 70, w.navy800), this.k))), r2 && this.onTap(r2);
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2), this.paintSep();
  }
}, Gt = class extends Ht {
  trail;
  name;
  sub;
  note;
  pre;
  bg;
  face;
  dot;
  chev;
  av;
  own;
  wrapSub;
  constructor(e2, t2, n2 = {}, r2) {
    let i2 = o.narrow, a2 = n2.face ? Math.round(n2.face) : i2 ? 34 : 46, s2 = i2 && !n2.face ? 0.18 : 0.08, c2 = (t3) => e2.fs(M(t3));
    super(e2, { dir: `row`, align: `center`, gap: i2 ? 8 : 10, minH: q(e2, 29, 52), pad: i2 ? [4, 5] : [5, 8], ...t2 }), this.av = a2, this.own = !!n2.face, this.wrapSub = n2.wrapSub ?? true, this.bg = this.add(new D(e2, { abs: { x: 0, y: 0 } }, ``, null));
    let l2 = this.add(new N(e2, { w: a2 * (1 + 2 * s2), h: a2 * (1 + 2 * s2) }));
    l2.add(new D(e2, { abs: { x: a2 * s2 - 2, y: a2 * s2 - 2 }, w: a2 + 4, h: a2 + 4 }, `pr-ring${a2}`, { r: j.pill, fill: [[0, w.gold200], [1, w.gold500]], drop: [[1, 2, F(0.15)]] })), this.face = l2.add(new be(e2, { abs: { x: a2 * s2, y: a2 * s2 } }, { size: a2, ring: `none` })), this.dot = l2.add(new D(e2, { abs: { x: a2 * s2 + a2 - 9, y: a2 * s2 - 1 }, w: 10, h: 10 }, `pr-online`, { r: j.pill, border: [1.5, `#ffffff`], fill: w.jade400 }));
    let u2 = this.add(new N(e2, { dir: `col`, gap: 2, grow: 1, shrink: 1, align: `stretch` })), d2 = n2.pre ? u2.add(new N(e2, { dir: `row`, align: `center`, gap: 4 })) : u2;
    this.pre = n2.pre ? d2.add(new N(e2, { dir: `row`, align: `center`, gap: 3, shrink: 0 })) : null, this.name = d2.add(new A(e2, n2.pre ? { shrink: 1 } : {}, { px: i2 ? e2.fs(`sm`) : c2(17), weight: 800, color: E.title }));
    let f2 = u2.add(new N(e2, { dir: `row`, align: `center`, gap: 6 }));
    this.sub = f2.add(new A(e2, { grow: 1, shrink: 1 }, { px: i2 ? e2.fs(`xs`) : c2(14), weight: 500, color: E.sub })), this.note = f2.add(new A(e2, { grow: 1, shrink: 1 }, { px: i2 ? e2.fs(`xs`) : c2(14), weight: 500, color: E.sub })), this.trail = this.add(new N(e2, { dir: `row`, align: `center`, gap: 4 })), this.chev = n2.chevron ? this.add(new J(e2, { w: 12, h: 12 }, it(this.scene, w.sky700, this.k))) : null, r2 && this.onTap(() => r2(this));
  }
  set(e2) {
    this.face.set({ name: e2.name, sect: e2.sect, gender: e2.gender, realm: e2.realm, size: this.av, ring: `none` }), this.face.c.setAlpha(e2.online === false ? 0.7 : 1), this.dot.shown = !!e2.online;
    let t2 = e2.sect ? n[e2.sect]?.colors.accent : void 0;
    return this.name.text = e2.name, this.name.style({ color: t2 ? P(t2, 36, E.title) : E.title }), this.subFull = e2.sub, this.sub.text = e2.sub, this.sub.shown = !!e2.sub, this.sub.style({ weight: e2.subColor ? 700 : 500, color: e2.subColor ?? E.sub }), this.note.text = e2.note ?? ``, this.note.shown = !!e2.note, this.sub.lay.grow = +!e2.note, this.sub.lay.shrink = +!e2.note, this.bg.setSkin(e2.selected ? `pr-sel` : `pr`, Ut(!!e2.selected)), this.c.setAlpha(e2.dim ? 0.6 : 1), this.chev && (this.chev.shown = true), this;
  }
  set chevron(e2) {
    this.chev && (this.chev.shown = e2);
  }
  subFull = ``;
  wide = null;
  arrange(e2, t2, n2, r2) {
    let i2 = !o.narrow && n2 >= 420;
    if (n2 > 0 && !this.own && i2 !== this.wide) {
      this.wide = i2;
      let e3 = this.root, t3 = (t4) => e3.fs(M(t4));
      this.name.style({ px: i2 ? t3(17) : e3.fs(o.narrow ? `sm` : `md`) });
      for (let n3 of [this.sub, this.note]) n3.style({ px: i2 ? t3(14) : e3.fs(`xs`) });
      e3.dirty();
    }
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2), this.paintSep(), this.wrapSub && this.fitSub();
  }
  fitSub() {
    let e2 = this.subFull, t2 = this.sub, n2 = t2.w;
    if (!e2 || n2 <= 0 || !t2.c.active) return;
    let r2 = t2.fontCtx(), i2 = (e3) => r2.measureText(e3).width / t2.k, a2 = e2;
    if (i2(e2) > n2 + 0.5) {
      let t3 = e2.split(` · `);
      for (let e3 = t3.length - 1; e3 > 0; e3--) {
        let r3 = t3.slice(0, e3).join(` · `);
        if (i2(r3) <= n2) {
          a2 = `${r3} ·
${t3.slice(e3).join(` · `)}`;
          break;
        }
      }
    }
    a2 !== t2.text && (t2.text = a2);
  }
}, Kt = class extends D {
  rows;
  aside;
  title;
  sepCol;
  constructor(e2, t2, n2 = {}) {
    let r2 = n2.tone ?? w.sky700, i2 = o.narrow;
    if (super(e2, { dir: `col`, align: `stretch`, ...t2 }, ``, null), this.sepCol = P(r2, 28, `#ffffff`), n2.label || n2.aside) {
      let { head: t3, title: i3 } = Bt(this, { ...n2, tone: r2, label: n2.label || void 0 });
      this.title = i3, this.aside = n2.aside ? t3.add(new N(e2, { dir: `row`, align: `center`, gap: 6 })) : null;
    } else this.aside = null, this.title = null;
    let a2 = n2.bare ? [0, 0] : n2.flush ? i2 ? [3, 4] : [4, 6] : i2 ? [0, 8] : [0, 12];
    this.rows = this.add(new N(e2, { dir: `col`, align: `stretch`, pad: n2.flush || n2.bare ? a2 : [0, a2[1], 2, a2[1]] }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.rows.kids.filter((e3) => e3.shown);
    i2.forEach((e3, t3) => {
      e3 instanceof Ht && (e3.sep = t3 < i2.length - 1, e3.sepColor = this.sepCol);
    }), super.arrange(e2, t2, n2, r2);
  }
  get sepColor() {
    return this.sepCol;
  }
};
function qt(e2, t2) {
  let n2 = Math.round(t2 * 1.9), r2 = Math.round(t2 * 1.25), i2 = new N(e2, { w: n2, h: r2, shrink: 0 });
  return i2.add(new z(e2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, (e3, t3, n3, r3) => {
    let i3 = e3.createRadialGradient(n3 / 2, r3 * 0.58, 0, n3 / 2, r3 * 0.58, n3 * 0.48);
    i3.addColorStop(0, `rgba(196,222,255,1)`), i3.addColorStop(0.55, `rgba(212,230,255,0.8)`), i3.addColorStop(1, `rgba(236,244,255,0)`), e3.fillStyle = i3, e3.beginPath(), e3.ellipse(n3 / 2, r3 * 0.58, n3 * 0.48, r3 * 0.4, 0, 0, Math.PI * 2), e3.fill();
    let a2 = (t4, n4, r4) => {
      e3.fillStyle = `#ffffff`, e3.strokeStyle = `rgba(150,180,225,0.8)`, e3.lineWidth = Math.max(1, r4 * 0.08), e3.beginPath(), e3.arc(t4, n4, r4 * 0.55, 0, Math.PI * 2), e3.arc(t4 + r4 * 0.6, n4 - r4 * 0.25, r4 * 0.7, 0, Math.PI * 2), e3.arc(t4 + r4 * 1.25, n4, r4 * 0.5, 0, Math.PI * 2), e3.fill(), e3.globalCompositeOperation = `destination-over`, e3.stroke(), e3.globalCompositeOperation = `source-over`;
    };
    a2(n3 * 0.02, r3 * 0.84, r3 * 0.2), a2(n3 * 0.66, r3 * 0.88, r3 * 0.17);
  }, 0, () => `empty-halo${n2}`)), i2;
}
var Jt = class extends N {
  act;
  copy = [];
  inset;
  maxWrap;
  wrapW = 0;
  big = null;
  art = null;
  glyph;
  px;
  constructor(e2, t2, n2) {
    let r2 = o.narrow;
    super(e2, { dir: `col`, align: `center`, gap: r2 ? 4 : 6, pad: r2 ? [14, 8] : [22, 12], ...t2 }), this.px = n2.px, this.inset = r2 ? 8 : 12, this.maxWrap = 34 * 0.55 * e2.fs(`md`) / e2.k, this.glyph = n2.glyph ?? n2.icon, this.copy.push(this.add(new R(e2, {}, { px: e2.fs(`md`), weight: 800, color: E.title, align: `center` }, 1.4, 0, n2.title)));
    let i2 = this.add(new R(e2, {}, { px: e2.fs(`sm`), weight: 500, color: E.sub, align: `center` }, 1.45, 0, n2.hint ?? ``));
    i2.shown = !!n2.hint, this.copy.push(i2), this.act = this.add(new N(e2, { dir: `row`, gap: 6, justify: `center`, pad: [6, 0, 0, 0] })), this.size(r2 ? 1 : 2);
  }
  size(e2) {
    if (e2 === this.big) return;
    this.big = e2;
    let t2 = this.root, n2 = o.narrow;
    if (this.art && this.remove(this.art), this.art = null, this.glyph) {
      let r3 = e2 === 2 ? 104 : e2 ? 96 : n2 ? 56 : 64, i3 = this.art = this.add(qt(t2, r3));
      i3.add(new I(t2, r3, this.glyph, w.sky700)).lay.abs = { x: (Math.round(r3 * 1.9) - r3) / 2, y: r3 * 0.12 }, this.kids.splice(this.kids.indexOf(i3), 1), this.kids.unshift(i3);
    }
    let [r2, i2] = this.copy, a2 = (e3) => t2.fs(M(e3)), s2 = o.short;
    r2.style({ px: s2 ? e2 === 2 ? a2(26) : e2 ? t2.fs(`x3`) : t2.fs(`lg`) : t2.fs(e2 ? `xl` : `lg`) }), i2.style({ px: s2 ? e2 === 2 ? a2(18) : e2 ? t2.fs(`xl`) : t2.fs(`sm`) : t2.fs(e2 ? `md` : `sm`) }), this.maxWrap = 34 * 0.55 * (s2 && e2 === 2 ? a2(18) : t2.fs(`md`)) / t2.k, this.px && (r2.style({ px: this.px[0] }), i2.style({ px: this.px[1] }), this.maxWrap = Math.max(this.maxWrap, 34 * 0.55 * this.px[1] / t2.k)), this.wrapW = 0;
  }
  set(e2) {
    let t2 = false;
    e2.title !== void 0 && e2.title !== this.copy[0].text && (this.copy[0].text = e2.title, t2 = true), e2.hint !== void 0 && e2.hint !== this.copy[1].text && (this.copy[1].text = e2.hint, this.copy[1].shown = !!e2.hint, t2 = true), t2 && (this.wrapW = 0, this.root.dirty());
  }
  arrange(e2, t2, n2, r2) {
    if (n2 > 0) {
      let e3 = !o.narrow && n2 >= 420 ? 2 : +(n2 >= 300);
      e3 !== this.big && (this.size(e3), this.root.dirty());
    }
    let i2 = Math.max(1, Math.min(this.maxWrap, n2 - this.inset * 2));
    if (i2 !== this.wrapW) {
      this.wrapW = i2;
      for (let e3 of this.copy) Nt(e3, i2);
      this.root.dirty();
    }
    super.arrange(e2, t2, n2, r2);
  }
}, Yt = class extends N {
  tw = null;
  timer = null;
  sceneBox = null;
  sceneCol = null;
  sceneH = () => 0;
  constructor(e2, t2, n2 = {}) {
    super(e2, { dir: `col`, align: `stretch`, gap: n2.flush ? 0 : 4, ...t2 });
    let r2 = null, i2 = null, s2 = () => {
      r2 = null, i2 = null, this.clear();
      let t3 = o.narrow;
      n2.scene && this.stage(n2.scene);
      for (let r3 = 0; r3 < (n2.scene ? 0 : n2.rows ?? 5); r3++) {
        let i3 = this.add(new D(e2, { dir: `row`, align: `center`, gap: t3 ? 6 : 8, minH: q(e2, 29, 44), pad: t3 ? [3, 6, 3, 4] : [4, 8, 4, 6] }, ``, null));
        n2.avatar && i3.add(new D(e2, { w: t3 ? 32 : 36, h: t3 ? 32 : 36 }, `sk-av`, { r: j.pill, fill: w.sky200 }));
        let a2 = i3.add(new N(e2, { dir: `col`, gap: 6, grow: 1, align: `start` })), o2 = (t4, n3) => a2.add(new D(e2, { h: n3, w: 0 }, `sk-bar${n3}`, { r: j.pill, fill: w.sky200 })).lay.maxWPct = t4;
        o2((48 + r3 * 37 % 40) / 100, 11), o2((30 + r3 * 23 % 30) / 100, 8);
      }
      this.tw?.remove(), this.tw = u() ? null : this.scene.tweens.add({ targets: this.c, alpha: 0.55, duration: 650, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), this.timer?.remove(), n2.patient || (this.timer = this.scene.time.delayedCall(8e3, c2));
    }, c2 = () => {
      this.tw?.remove(), this.tw = null, this.c.setAlpha(1), this.clear(), this.sceneBox = this.sceneCol = null;
      let t3 = r2 = this.add(new Jt(e2, {}, { icon: `hourglass`, title: a(`ui.kit.loadLate`), hint: a(n2.retry ? `ui.kit.loadLateHint` : `ui.kit.loadLateReopen`) }));
      n2.retry && (i2 = t3.act.add(new Q(e2, {}, { size: o.ctl, variant: `gold`, icon: `cycle`, text: a(`ui.kit.retry`) }, () => {
        n2.retry(), s2();
      })));
    };
    s2();
    let l2 = n2.patient ? () => {
    } : oe(() => {
      let e3 = a(`ui.kit.loadLate`), t3 = a(n2.retry ? `ui.kit.loadLateHint` : `ui.kit.loadLateReopen`), o2 = a(`ui.kit.retry`);
      r2?.set({ title: e3, hint: t3 }), i2?.set({ text: o2 });
    });
    this.c.once(V.GameObjects.Events.DESTROY, () => {
      l2(), this.tw?.remove(), this.timer?.remove();
    });
  }
  stage(e2) {
    let t2 = this.root, n2 = o.short, r2 = (t3) => e2.split ? { grow: t3, shrink: 1, w: 0, basis0: true } : {}, i2 = this.add(new N(t2, { dir: e2.split ? `row` : `col`, align: `stretch`, gap: n2 ? 10 : 16 }));
    this.sceneH = e2.h, this.sceneBox = i2.add(new D(t2, r2(e2.ratio), `sk-scene`, { r: j.lg, feather: 18, fill: [[0, w.sky200], [1, w.sky300]] }));
    let a2 = this.sceneCol = i2.add(new N(t2, { dir: `col`, align: `stretch`, gap: n2 ? 6 : 10, ...r2(1 - e2.ratio) })), s2 = (e3, n3, r3, i3 = {}) => {
      let a3 = e3.add(new N(t2, { dir: `row`, align: `center`, ...i3 }));
      a3.add(new D(t2, { grow: n3, w: 0, basis0: true, h: r3 }, `sk-bar${r3}`, { r: j.pill, fill: w.sky200 })), a3.add(new N(t2, { grow: 1 - n3, w: 0, basis0: true }));
    }, c2 = Math.round(t2.fs(`md`) * 0.8), l2 = Math.round(t2.fs(`sm`) * 0.7), u2 = { grow: 1, w: 0, basis0: true };
    s2(a2, 0.4, c2);
    let d2 = a2.add(new N(t2, { dir: `row`, align: `center`, gap: 10 })), f2 = n2 ? 40 : 64;
    d2.add(new D(t2, { w: f2, h: f2 }, `sk-sq${f2}`, { r: j.md, fill: w.sky200 }));
    let p2 = d2.add(new N(t2, { dir: `col`, align: `stretch`, gap: 6, ...u2 }));
    s2(p2, 0.7, l2), s2(p2, 0.45, c2), s2(a2, 1, 8), s2(a2, 0.5, c2);
    for (let e3 = 0; e3 < (n2 ? 2 : 3); e3++) {
      let n3 = a2.add(new N(t2, { dir: `row`, align: `center`, gap: 10, minH: q(t2, 29, 40) }));
      n3.add(new D(t2, { w: 28, h: 28 }, `sk-av28`, { r: j.pill, fill: w.sky200 })), s2(n3, (48 + e3 * 37 % 40) / 100, l2, u2);
    }
    a2.add(new N(t2, { grow: 1 })), a2.add(new D(t2, { h: Z(t2, o.narrow ? `md` : `lg`) }, `sk-btn`, { r: j.md, fill: w.sky200 }));
  }
  measure() {
    this.sceneBox && this.sceneCol && (this.sceneCol.measure(), this.sceneBox.lay.h = Math.max(0, Math.floor(this.sceneH(this.sceneCol.mh)))), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of this.kids) for (let t3 of e3.kids) for (let e4 of t3.kids) e4.lay.maxWPct && (e4.lay.w = (n2 - 60) * e4.lay.maxWPct, e4.measure());
    super.arrange(e2, t2, n2, r2);
  }
}, Xt = () => 1, Zt = (e2, t2, n2) => Qt(e2, t2) / (o.narrow ? n2 : 1);
function Qt(e2, t2 = 300) {
  let n2 = e2.scale.width / O();
  return o.narrow ? o.short ? Math.min(420, n2 * 0.82) : Math.min(460 / s(), n2 * 0.92) : Math.min(ne(t2), n2 - 16);
}
function $t(e2, t2, n2, r2 = {}) {
  let i2 = r2.zoom ?? 1, a2 = O() * i2, s2 = e2.scale.height / a2, c2 = Zt(e2, r2.width, i2), l2 = r2.maxH ?? (o.narrow ? s2 * (o.short ? 0.86 : 0.72) : s2 - 16), u2, d2 = me(e2, t2, (e3, t3) => {
    r2.tail && (u2 = he(e3, t3)), r2.fit || (e3.lay.w = c2, e3.lay.align = `stretch`);
    let i3 = e3.add(new D(t3, { dir: `col`, align: `stretch`, grow: 1 }, r2.face?.key ?? `pop-face`, r2.face?.spec ?? (r2.cloud === false ? { ...pe, cloud: 0 } : pe)));
    r2.head?.(i3, t3, () => fe(d2));
    let a3 = r2.head ? i3.kids[0] ?? null : null, s3 = r2.inset ?? 0, f2 = s3 ? i3.add(new N(t3, { dir: `col`, align: `stretch`, shrink: 1, pad: [0, s3, s3, s3] })) : i3, p2 = null, m2 = f2.add(new ge(t3, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: r2.pad ?? (r2.bleed ? [0, 0, 8, 0] : [14, 14, 6, 14]) }, max: () => l2 - 2 - s3 - (a3?.mh ?? 0) - (p2?.shown ? p2.mh : 0) }));
    p2 = f2.add(new N(t3, { dir: `row`, gap: 8, align: `center`, justify: `end`, pad: [6, 14, 14, 14] })), n2(m2.content, p2, t3, m2), p2.shown = p2.kids.length > 0;
    let h2 = p2;
    if (i3.cloudIf ??= () => h2.shown, r2.headerClose) return;
    let g2 = r2.closeDisc ? new de(t3, r2.closeDisc, () => fe(d2)) : new le(t3, {}, () => fe(d2), r2.closeSize ?? (o.narrow ? 26 : 38));
    g2.tapMin = 26, g2.measure();
    let _2 = v() / t3.k, y2 = Math.max(g2.mw, 26 * _2) + 2 * _2 + 12 * _2, b2 = (y2 - g2.mw) / 2;
    i3.add(new ge(t3, { abs: { r: (r2.closeAt?.r ?? 2) - b2, y: (r2.closeAt?.y ?? 2) - b2 }, w: y2, h: y2 }, { bar: false, content: { dir: `row`, align: `center`, justify: `center`, minH: y2 } })).content.add(g2);
  }, c2, { fit: r2.fit, side: r2.place === `side`, center: r2.place === `center`, inFrame: r2.place === `pin`, over: r2.over, dim: r2.dim, ...r2.tail ? { placed: (...e3) => u2?.(...e3) } : {}, ...i2 !== 1 && { zoom: i2 } });
  return d2;
}
var en = { r: j.pill, fill: [[0, w.gold200], [0.55, w.gold400], [1, w.gold500]], border: [1.5, w.gold800], inset: [[1.5, `rgba(255,255,255,0.7)`]], drop: [[2, 4, F(0.2)]] }, tn = class extends D {
  constructor(e2, n2, r2, i2) {
    let a2 = 28 * v() / e2.k;
    super(e2, { w: 24, h: 24, minW: a2, minH: a2, dir: `row`, align: `center`, justify: `center`, ...n2 }, ``, null), this.tapMin = 26, this.add(new D(e2, { w: n2.w ?? 24, h: n2.h ?? 24, dir: `row`, align: `center`, justify: `center` }, `help2`, C(j.pill, S))).add(new A(e2, {}, { px: e2.fs(`md`), weight: 800, color: w.navy800 }, `?`)), this.onTap(() => Ye(this.scene, B(this), { title: r2, icon: `scroll-unfurled`, width: 400, place: `side`, cloud: false, over: this.root, maxH: Math.min(560, this.scene.scale.height / O() * 0.72) }, (e3, n3, r3, a3) => {
      let s2 = o.narrow, c2 = (e4) => r3.fs(M(e4)), l2 = s2 ? 26 : 32, u2 = e3.add(new N(r3, { dir: `col`, align: `stretch`, gap: 0 })), d2 = a3 - l2 - 12, f2 = ``, p2 = () => {
        let e4 = typeof i2 == `function` ? i2() : i2, n4 = JSON.stringify(e4);
        n4 !== f2 && (f2 = n4, t(() => {
          u2.clear(), e4.forEach((e5, t2) => {
            t2 && u2.add(new z(r3, { h: 2 }, (e6, t3, n6) => {
              e6.fillStyle = k(w.sky500, 0.55);
              for (let r4 = 0; r4 < n6; r4 += 6 * t3) e6.beginPath(), e6.arc(r4 + 1.2 * t3, t3, 1.1 * t3, 0, Math.PI * 2), e6.fill();
            }));
            let n5 = u2.add(new N(r3, { dir: `row`, align: `center`, gap: 12, pad: [s2 ? 7 : 9, 0] }));
            typeof e5 == `string` ? n5.add(new N(r3, { w: l2, h: l2, dir: `row`, align: `center`, justify: `center`, shrink: 0 })).add(new D(r3, { w: 11, h: 11 }, `help-dot2`, { r: j.sm, fill: [[0, w.gold300], [1, w.gold500]], border: [1.2, w.gold700] })) : n5.add(new I(r3, l2, e5[0])), n5.add(new Oe(r3, { maxW: Math.max(160, d2), shrink: 1 }, { px: s2 ? g(r3, 17) : c2(17), lh: 1.4, lines: 40, pretty: true })).set(Ee(typeof e5 == `string` ? e5 : e5[1], E.title));
          });
        }));
      };
      if (p2(), typeof i2 == `function`) {
        let t2 = oe(p2);
        e3.c.once(`destroy`, t2);
      }
    }));
  }
};
export { je as $, q as A, Ye as B, qt as C, xt as D, $t as E, Ke as F, He as G, Fe as H, We as I, ze as J, Ie as K, Xe as L, Qe as M, $e as N, Pt as O, Ge as P, Ne as Q, qe as R, tt as S, Xt as T, Re as U, Pe as V, Ue as W, Be as X, W as Y, Me as Z, zt as _, nt as a, wt as b, tn as c, Wt as d, Oe as et, Kt as f, Mt as g, Rt as h, Tt as i, et as j, bt as k, J as l, Yt as m, Lt as n, we as nt, Jt as o, Vt as p, Ve as q, Et as r, U as rt, en as s, Q as t, Ee as tt, Gt as u, Nt as v, Qt as w, it as x, Z as y, Je as z };
