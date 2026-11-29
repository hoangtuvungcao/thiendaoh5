// Thiên Kiếp Lục — src/game/ui/controls.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { wt as n } from "../data/nguyenThan.js";
import { n as r } from "../data/artIndex.v2.js";
import { S as i, _ as a, v as o } from "../core/t.js";
import { o as s, s as c } from "../core/uiScale.js";
import { u as l } from "../engine/tex.v2.js";
import "../data/shared.v2.js";
import { c as u, d, f, l as p, n as m, o as h, r as g, u as _ } from "./theme.js";
import { n as v, t as y } from "../engine/motion.js";
import { h as b } from "../hud/faces.js";
import { u as controlPixelRatio } from "../core/assets.v2.js";
import { t as x } from "../engine/phaser.js";
import { B as S, F as C, H as w, I as T, M as E, N as D, O, R as ee, i as k, j as te, n as A, r as j, z as ne } from "./node.js";
import { a as re, o as ie, r as M, t as ae } from "./parts.v2.js";
import { F as oe, p as N } from "./layout.v2.js";
import { M as se, _ as ce, g as P, j as F, l as le, n as ue, o as de, r as fe, t as pe, x as I } from "./pop.v2.js";
import { a as L, r as R, t as me } from "./scroll.v2.js";
import { f as he, m as z, t as ge } from "./portrait.v2.js";
import { touchFont, touchUnits } from "./touchUiMetrics.js";
var B = e(x(), 1), _e = /* @__PURE__ */ new Map(), ve = new Intl.Segmenter(void 0, { granularity: `word` }), ye = new Intl.Segmenter(void 0, { granularity: `grapheme` }), V = null;
function H(e2) {
  let t2 = _e.get(e2);
  if (t2) return t2;
  let n2 = e2.trim();
  for (let e3 = 0; e3 < 4; e3++) {
    let e4 = /^var\((--[\w-]+)\)$/.exec(n2);
    if (!e4) break;
    n2 = getComputedStyle(document.documentElement).getPropertyValue(e4[1]).trim() || `#ffffff`;
  }
  return V ??= document.createElement(`canvas`).getContext(`2d`), V && (V.fillStyle = `#ffffff`, V.fillStyle = n2, n2 = String(V.fillStyle)), t2 = /^#[0-9a-f]{6}$/i.test(n2) ? n2 : `#ffffff`, _e.set(e2, t2), t2;
}
var be = (e2, t2, n2) => p(H(e2), t2, H(n2)), xe = /([+\-−×]?\d(?:[\d.,:]*\d)?%?)/, Se = (e2, t2, n2 = 500, r2 = 800) => e2.split(xe).map((e3, i2) => ({ s: e3, color: t2, weight: i2 % 2 ? r2 : n2 })).filter((e3) => e3.s), Ce = 0, we = class extends j {
  spans = [];
  sig = ``;
  st;
  img;
  key = `ui:rich#${++Ce}`;
  drawn = ``;
  lines = [];
  usedW = 0;
  hits = [];
  flowSig = ``;
  constructor(e2, t2, n2) {
    super(e2, t2), this.st = n2, this.img = this.scene.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false), this.c.add(this.img), this.c.once(B.GameObjects.Events.DESTROY, () => {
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
    return `${e2.italic ? `italic ` : ``}${e2.weight ?? 700} ${Math.round((e2.px ?? this.st.px) * 10) / 10}px ${g}`;
  }
  redraw() {
    this.drawn = ``, this.root.dirty();
  }
  keyAt(e2, t2) {
    return this.hits.find((n2) => e2 >= n2.x && e2 <= n2.x + n2.w && t2 >= n2.y && t2 <= n2.y + n2.h) ?? null;
  }
  flow(e2, t2) {
    let n2 = C() * this.root.tz, r2 = [[]], i2 = 0, a2 = (e3) => {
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
        for (let { segment: r5 } of ve.segment(n3)) {
          let n4 = e2.measureText(r5).width;
          if (n4 <= t2) {
            i2 + n4 > t2 && i2 > 0 && o2(), a2({ s: r5, sp: c2, w: n4 });
            continue;
          }
          for (let { segment: n5 } of ye.segment(r5)) {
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
    return V ??= document.createElement(`canvas`).getContext(`2d`), V;
  }
  get lineH() {
    return this.st.px * this.st.lh;
  }
  get lineCount() {
    return this.intrinsic(), this.lines.length;
  }
  paint() {
    super.paint();
    let e2 = C() * this.root.tz, t2 = Math.ceil(4 * e2), n2 = this.lineH, r2 = Math.ceil(this.usedW) + t2 * 2, i2 = Math.ceil(this.lines.length * n2) + t2 * 2, a2 = `${this.sig}|${r2}x${i2}|${JSON.stringify(this.st)}`;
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
          e3.bg && (c2.save(), e3.drop && (c2.shadowColor = e3.drop, c2.shadowOffsetY = 2 * this.k), c2.fillStyle = H(e3.bg), c2.beginPath(), c2.roundRect(s3, t3, e3.size, e3.size, e3.r), c2.fill(), c2.restore());
          let n3 = e3.img && this.scene.textures.exists(e3.img) ? this.scene.textures.get(e3.img).getSourceImage() : null;
          if (n3?.width) {
            let r5 = Math.min(e3.imgPx / n3.width, e3.imgPx / n3.height), i5 = n3.width * r5, a4 = n3.height * r5;
            c2.drawImage(n3, s3 + (e3.size - i5) / 2, t3 + (e3.size - a4) / 2, i5, a4);
          }
        } else if (r4.dot) {
          let [t3, n3] = r4.dot, i5 = n3 * e2 / 2;
          c2.fillStyle = H(t3), c2.beginPath(), c2.arc(s3 + i5, u2, i5, 0, Math.PI * 2), c2.fill();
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
              let n5 = H(t4), r5 = u2 - l3 / 2, i5 = c2.createLinearGradient(0, r5, 0, r5 + l3);
              i5.addColorStop(0, p(n5, 58, `#ffffff`)), i5.addColorStop(0.5, n5), i5.addColorStop(1, p(n5, 80, `#000000`)), c2.save(), c2.beginPath(), c2.roundRect(s3, r5, o4, l3, d2), c2.fillStyle = i5, c2.fill(), c2.clip(), c2.fillStyle = p(n5, 62, `#0b1a2e`), c2.fillRect(s3, r5 + l3 - 1.5 * e2, o4, 1.5 * e2), c2.fillStyle = `rgba(255,255,255,0.4)`, c2.beginPath(), c2.roundRect(s3 + d2 * 0.55, r5 + e2, o4 - d2 * 1.1, l3 * 0.34, l3 * 0.17), c2.fill(), c2.restore();
            } else c2.fillStyle = H(t4), c2.beginPath(), c2.roundRect(s3, u2 - l3 / 2, o4, l3, d2), c2.fill();
            if (r4.ring && (c2.strokeStyle = H(r4.ring), c2.lineWidth = e2, c2.beginPath(), c2.roundRect(s3 + e2 / 2, u2 - l3 / 2 + e2 / 2, o4 - e2, l3 - e2, Math.max(0, d2 - e2 / 2)), c2.stroke()), r4.under) {
              c2.save(), c2.beginPath(), c2.roundRect(s3, u2 - l3 / 2, o4, l3, d2), c2.clip();
              let t5 = (r4.underW ?? 2) * e2;
              c2.fillStyle = H(r4.under), c2.fillRect(s3, u2 + l3 / 2 - t5, o4, t5), c2.restore();
            }
          }
          if (r4.markImg) {
            let [t4, n4] = r4.markImg, i5 = t4 && this.scene.textures.exists(t4) ? this.scene.textures.get(t4).getSourceImage() : null;
            if (i5?.width) {
              let t5 = Math.min(n4 / i5.width, n4 / i5.height), a4 = i5.width * t5, o4 = i5.height * t5;
              c2.drawImage(i5, s3 + (r4.markPad ?? 3) * e2 + (n4 - a4) / 2, u2 - o4 / 2, a4, o4);
            }
          }
          let t3 = r4.mark ? s3 + (r4.markPad ?? 3) * e2 + (r4.markImg ? r4.markImg[1] + 3 * e2 : 0) : s3, n3 = H(r4.mark ? r4.mark[1] : r4.color);
          l2 && !r4.mark ? (c2.save(), c2.strokeStyle = H(l2), c2.lineWidth = 3.5 * e2, c2.shadowColor = H(l2), c2.shadowOffsetY = 2 * e2, c2.strokeText(i4.s, t3, u2), c2.restore()) : this.st.shadow && !r4.mark ? (c2.save(), c2.fillStyle = this.st.shadow, c2.fillText(i4.s, t3, u2 + 1 * e2), c2.restore()) : r4.gem && r4.mark && n3 === `#ffffff` && (c2.save(), c2.fillStyle = p(H(r4.mark[0]), 55, `#000000`), c2.fillText(i4.s, t3, u2 + 1 * e2), c2.restore()), c2.fillStyle = n3, c2.fillText(i4.s, t3, u2);
        }
        s3 += i4.w;
      }
    }), s2.refresh(), this.img.setTexture(this.key).setPosition(-t2, -t2).setVisible(true);
  }
  get image() {
    return this.img;
  }
  get pad() {
    return Math.ceil(4 * C() * this.root.tz);
  }
}, U = /* @__PURE__ */ new WeakMap();
function Te(e2) {
  let t2 = U.get(e2);
  return t2 && (t2.tw.remove(), U.delete(e2), e2.lay.dx = t2.base[0], e2.lay.dy = t2.base[1]), [e2.lay.dx ?? 0, e2.lay.dy ?? 0];
}
function W(e2, t2, n2, r2) {
  e2.lay.dx = t2[0] + n2, e2.lay.dy = t2[1] + r2, e2.root.dirty();
}
function Ee(e2, t2 = y.pop, n2 = 0.6, r2 = 0, i2 = `Back.easeOut`) {
  let a2 = e2.c, o2 = Te(e2);
  if (v()) return a2.setScale(1).setAlpha(1), null;
  let s2 = { s: n2 }, c2 = () => {
    a2.setScale(s2.s).setAlpha(Math.max(0, Math.min(1, (s2.s - n2) / (1 - n2)))), W(e2, o2, e2.w * (1 - s2.s) / 2, e2.h * (1 - s2.s) / 2);
  };
  c2();
  let l2 = e2.scene.tweens.add({ targets: s2, s: 1, duration: t2, delay: r2, ease: i2, onUpdate: c2, onComplete: () => {
    U.delete(e2), a2.setScale(1).setAlpha(1), W(e2, o2, 0, 0);
  } });
  return U.set(e2, { tw: l2, base: o2 }), l2;
}
function De(e2, t2, n2 = 0, r2 = y.win, i2 = 0) {
  let a2 = e2.c, o2 = Te(e2);
  if (v()) return a2.setAlpha(1), null;
  let s2 = { f: 0 }, c2 = () => {
    a2.setAlpha(s2.f), W(e2, o2, t2 * (1 - s2.f), n2 * (1 - s2.f));
  };
  c2();
  let l2 = e2.scene.tweens.add({ targets: s2, f: 1, duration: r2, delay: i2, ease: `Cubic.easeOut`, onUpdate: c2, onComplete: () => {
    U.delete(e2), a2.setAlpha(1), W(e2, o2, 0, 0);
  } });
  return U.set(e2, { tw: l2, base: o2 }), l2;
}
function Oe(e2, t2 = 8) {
  let n2 = e2.c;
  e2.scene.tweens.killTweensOf(n2), n2.setAlpha(1), v() || e2.scene.tweens.add({ targets: n2, alpha: 0.45, duration: 1200, yoyo: true, repeat: Math.max(0, Math.round(t2 / 2) - 1), ease: `Sine.easeInOut` });
}
var G = (e2, t2, n2) => (o.narrow ? t2 : n2) * (C() / c()) * e2.tz / e2.k;
function ke(e2, t2, n2, r2) {
  let i2 = `ui:dash${n2}@${t2}x${r2.toFixed(2)}`;
  if (e2.textures.exists(i2)) return i2;
  let a2 = Math.max(1, Math.round(r2)), o2 = e2.textures.createCanvas(i2, Math.max(1, t2), a2), s2 = o2.context, c2 = Math.max(2, Math.round(3 * r2));
  s2.fillStyle = n2;
  for (let e3 = 0; e3 < t2; e3 += c2 * 2) s2.fillRect(e3, 0, Math.min(c2, t2 - e3), a2);
  return o2.refresh(), i2;
}
var Ae = class extends j {
  col;
  constructor(e2, t2 = `rgba(111,136,184,0.35)`) {
    super(e2, { h: 1 }), this.col = t2;
  }
  paint() {
    super.paint(), this.c.removeAll(true), this.c.add(this.scene.add.image(0, 0, ke(this.scene, Math.max(1, Math.round(this.w * this.k)), this.col, this.k)).setOrigin(0, 0));
  }
};
function je(e2, t2) {
  let n2 = `ui:fade${t2}`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = e2.textures.createCanvas(n2, 64, 2), i2 = r2.context, a2 = i2.createLinearGradient(0, 0, 64, 0);
  return a2.addColorStop(0, t2), a2.addColorStop(1, `rgba(255,255,255,0)`), i2.fillStyle = a2, i2.fillRect(0, 0, 64, 2), r2.refresh(), n2;
}
function Me(e2, t2, n2) {
  let r2 = `ui:chev${t2}@${n2.toFixed(2)}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = Math.ceil(12 * n2), a2 = e2.textures.createCanvas(r2, i2, i2), o2 = a2.context, s2 = 4 * n2;
  return o2.strokeStyle = t2, o2.lineWidth = 2.5 * n2, o2.lineCap = `square`, o2.beginPath(), o2.moveTo(i2 / 2 - s2 / 2, i2 / 2 - s2), o2.lineTo(i2 / 2 + s2 / 2, i2 / 2), o2.lineTo(i2 / 2 - s2 / 2, i2 / 2 + s2), o2.stroke(), a2.refresh(), r2;
}
function Ne(e2, t2) {
  let n2 = `ui:diamond@${t2.toFixed(2)}`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = Math.ceil(10 * t2), i2 = e2.textures.createCanvas(n2, r2, r2), a2 = i2.context, o2 = a2.createLinearGradient(0, 0, r2, r2), s2 = 3.5 * Math.SQRT2 * t2;
  return o2.addColorStop(0, m.navy400), o2.addColorStop(1, m.navy600), a2.fillStyle = o2, a2.beginPath(), a2.moveTo(r2 / 2, r2 / 2 - s2), a2.lineTo(r2 / 2 + s2, r2 / 2), a2.lineTo(r2 / 2, r2 / 2 + s2), a2.lineTo(r2 / 2 - s2, r2 / 2), a2.closePath(), a2.fill(), i2.refresh(), n2;
}
var K = class extends j {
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
}, q = 0.35, Pe = [0.48844999999999994, 0.715 - 0.715 * q, 0.072 - 0.072 * q, 0.213 - 0.213 * q, 0.81475, 0.072 - 0.072 * q, 0.213 - 0.213 * q, 0.715 - 0.715 * q, 0.3968], Fe = (e2) => (e2 = e2 < 0 ? 0 : e2 > 1 ? 1 : e2, e2 = (e2 - 0.5) * 0.8 + 0.5, e2 = e2 < 0 ? 0 : e2 > 1 ? 1 : e2, e2 *= 1.06, (e2 > 1 ? 1 : e2) * 0.78 + 0.22);
function Ie(e2, t2) {
  let n2 = e2[t2] / 255, r2 = e2[t2 + 1] / 255, i2 = e2[t2 + 2] / 255, a2 = Pe;
  e2[t2] = Fe(a2[0] * n2 + a2[1] * r2 + a2[2] * i2) * 255, e2[t2 + 1] = Fe(a2[3] * n2 + a2[4] * r2 + a2[5] * i2) * 255, e2[t2 + 2] = Fe(a2[6] * n2 + a2[7] * r2 + a2[8] * i2) * 255;
}
function Le(e2, t2, n2) {
  let r2 = new Uint8ClampedArray([e2 * 255, t2 * 255, n2 * 255]);
  return Ie(r2, 0), [r2[0] / 255, r2[1] / 255, r2[2] / 255];
}
function J(e2) {
  let t2, n2, r2, i2 = 1, a2 = e2.match(/rgba?\(([^)]+)\)/);
  if (a2) {
    let e3 = a2[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    [t2, n2, r2] = [e3[0] / 255, e3[1] / 255, e3[2] / 255], i2 = e3[3] ?? 1;
  } else {
    let i3 = parseInt(e2.slice(1, 7), 16);
    [t2, n2, r2] = [(i3 >> 16 & 255) / 255, (i3 >> 8 & 255) / 255, (i3 & 255) / 255];
  }
  let [o2, s2, c2] = Le(t2, n2, r2);
  return `rgba(${Math.round(o2 * 255)}, ${Math.round(s2 * 255)}, ${Math.round(c2 * 255)}, ${i2})`;
}
function Re(e2) {
  let t2 = (e3) => typeof e3 == `string` ? J(e3) : e3.map(([e4, t3]) => [e4, J(t3)]);
  return { ...e2, fill: e2.fill === void 0 ? void 0 : t2(e2.fill), border: e2.border && [e2.border[0], J(e2.border[1])], inset: e2.inset?.map(([e3, t3]) => [e3, J(t3)]), lip: e2.lip && [e2.lip[0], t2(e2.lip[1])], gloss: e2.gloss && [e2.gloss[0], J(e2.gloss[1]), J(e2.gloss[2])], rim: e2.rim && [e2.rim[0], J(e2.rim[1])], shade: e2.shade && [e2.shade[0], J(e2.shade[1])], drop: void 0 };
}
function ze(e2, t2) {
  let n2 = `${t2}:off`;
  if (e2.textures.exists(n2)) return n2;
  let r2 = e2.textures.get(t2).getSourceImage(), i2 = r2.width, a2 = r2.height, o2 = e2.textures.createCanvas(n2, i2, a2), s2 = o2.context;
  s2.drawImage(r2, 0, 0);
  let c2 = s2.getImageData(0, 0, i2, a2), l2 = c2.data;
  for (let e3 = 0; e3 < l2.length; e3 += 4) l2[e3 + 3] && Ie(l2, e3);
  return s2.putImageData(c2, 0, 0), o2.refresh(), n2;
}
var Be = { default: { top: `#ffffff`, mid: m.sky200, bot: m.sky300, edge: m.sky700, hi: `#ffffff`, fg: m.ink900 }, primary: { top: m.gold200, mid: m.gold400, bot: m.gold500, edge: m.gold700, hi: m.gold100, fg: m.gold900 }, success: { top: m.jade200, mid: m.jade400, bot: m.jade500, edge: m.jade700, hi: m.jade100, fg: m.jade900 }, danger: { top: `#ffb4b4`, mid: `#f07070`, bot: m.rose500, edge: m.rose700, hi: `#ffe4e4`, fg: `#ffffff` }, selected: { top: m.navy200, mid: m.navy400, bot: m.navy600, edge: m.navy800, hi: `rgba(255,255,255,0.6)`, fg: `#ffffff` }, seal: { top: `#f07a6c`, mid: `#d9453a`, bot: m.rose700, edge: m.gold600, hi: `rgba(255,255,255,0.45)`, fg: `#ffffff`, border: m.gold300 } }, Ve = {}, He = {}, Ue = { "mau-gold-rect": T.gold, "mau-gold-rect-lt": T.gold, "inv-sell-gold": T.gold, "ab-bid-gold": T.gold, "g-white-c": T.white, "mau-line-pill": T.white, "mk-face-off": T.white, "mau-pick-off": T.white, "mau-pick-on": T.goldSoft }, We = { primary: T.gold, gold: T.gold, default: T.white, line: T.white, soft: T.white, cream: T.white, selected: T.goldSoft, softOn: T.goldSoft, danger: T.red, success: T.green, green: T.green, grey: T.grey }, Ge = { xs: 12, sm: 14, md: 17, lg: 20 };
function Y(e2, t2) {
  if (!o.touch) return { xs: 24, sm: 27, md: 32, lg: 42 }[t2];
  let [n2, r2] = { xs: [24, 32], sm: [26, 36], md: [29, 40], lg: [33, 44] }[t2];
  return touchUnits(e2, t2 === `lg` ? 48 : 44, controlPixelRatio, G(e2, n2, r2));
}
var Ke = (e2, t2) => {
  let n2 = Y(e2, `lg`), r2 = Math.round(n2 * 1.8), i2 = [Y(e2, `xs`), Y(e2, `sm`), Y(e2, `md`), n2, Math.round(n2 * 1.2), r2].reduce((e3, n3) => Math.abs(n3 - t2) < Math.abs(e3 - t2) ? n3 : e3);
  return i2 === r2 && t2 < r2 ? t2 : i2;
}, qe = (e2, t2) => {
  if (o.touch || o.narrow) return 1 / 0;
  let n2 = Y(e2, `sm`);
  return e2.fs(`sm`) + (e2.fs(`lg`) - e2.fs(`sm`)) * Math.min(1, Math.max(0, (t2 - n2) / (Y(e2, `lg`) - n2)));
};
function Je(e2, t2) {
  let n2 = Y(e2, `lg`), r2 = t2 / n2;
  let px = t2 * (r2 <= 0.8 ? 0.48 : r2 <= 1 ? 0.48 - (r2 - 0.8) * 0.25 : r2 < 1.75 ? 0.43 - (r2 - 1) * 0.04 / 0.75 : 0.39);
  if (o.touch) px = Math.min(t2 * 0.36, touchFont(14, controlPixelRatio, px * e2.k) / e2.k);
  return { px, icon: Math.round(t2 * 0.64), gap: Math.max(4, Math.round(t2 * 0.14)), pill: t2 >= n2 * 1.15 };
}
var X = class extends j {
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
  lastTap = 0;
  autoW = false;
  autoH = false;
  styledH;
  basePx = 0;
  ownH = false;
  pillShape = false;
  constructor(e2, t2, n2, r2) {
    let i2 = n2.size === `lg` && o.narrow && !o.touch ? `md` : n2.size ?? o.ctl;
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: 6, ...t2 }), this.o = { variant: `default`, ...n2, size: i2 }, this.face = this.add(new k(e2, { abs: { x: 0, y: 0 } }, ``, null));
    let a2 = N(e2, n2.iconSize ?? Ge[i2]);
    n2.variant === `seal` && (this.xMark = this.add(new I(e2, { w: a2, h: a2, abs: { x: 0, y: 0 } }, (e3, t3, n3, r3) => {
      e3.strokeStyle = `#ffffff`, e3.lineWidth = n3 * 0.2, e3.lineCap = `round`;
      let i3 = n3 * 0.26, a3 = n3 - i3;
      e3.beginPath(), e3.moveTo(i3, i3), e3.lineTo(a3, r3 - i3), e3.moveTo(a3, i3), e3.lineTo(i3, r3 - i3), e3.stroke();
    }))), this.icon = this.add(new M(e2, a2, n2.icon ?? ``)), this.icon.shown = !!n2.icon, n2.arrow && n2.icon && (ie(n2.icon)?.svg ? this.icon.img.setAngle(n2.arrow === `left` ? 90 : -90) : this.icon.img.setFlipX(n2.arrow === `left`)), this.label = this.add(new A(e2, { shrink: 1 }, { px: e2.fs(i2), weight: 700, color: m.ink900 }, n2.text ?? ``)), this.label.shown = !!n2.text, this.spin = this.add(new M(e2, a2, `cycle`)), this.spin.lay.abs = { x: 0, y: 0 }, this.spin.shown = false, this.fn = r2 ?? null, this.armTip(), this.c.once(B.GameObjects.Events.DESTROY, () => {
      this.spinTw?.remove(), this.busyTw?.remove();
    }), this.restyle(), n2.dot && this.add(new re(e2, { abs: { r: -5, y: -5 } }));
  }
  set(e2) {
    let t2 = this.o;
    return this.o = { ...this.o, ...e2 }, e2.dims && e2.dims !== t2.dims && (this.ownH = false), e2.text !== void 0 && e2.text !== t2.text && (this.label.text = e2.text, this.label.shown = !!e2.text), e2.icon !== void 0 && e2.icon !== t2.icon && (this.icon.name(e2.icon), this.icon.shown = !!e2.icon), e2.size !== void 0 && e2.size !== t2.size && (this.icon.lay.w = this.icon.lay.h = this.spin.lay.w = this.spin.lay.h = N(this.root, this.o.iconSize ?? Ge[e2.size])), Object.keys(e2).some((e3) => e3 !== `reason` && this.o[e3] !== t2[e3]) && this.restyle(), (!!e2.tip != !!t2.tip || e2.disabled !== void 0 || e2.reason !== void 0) && this.armTip(), (this.o.size !== t2.size || this.o.dims !== t2.dims || this.o.px !== t2.px) && (this.wide = 0), this;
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
    if (this.lay.h !== this.styledH && (this.styledH !== void 0 && (this.autoH = false, this.ownH = true), this.restyle()), super.measure(), this.square || this.lay.w !== void 0) return;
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
    let s2 = t2.t.width / t2.k;
    let floor = o.touch && o.narrow ? Math.min(1, touchFont(14, controlPixelRatio) / this.basePx) : 0.6;
    s2 > o2 + 1 ? (se(t2, this.basePx, o2, floor), t2.measure()) : t2.fontPx < this.basePx && s2 * this.basePx / t2.fontPx <= o2 - 1 && (t2.style({ px: this.basePx }), t2.measure());
  }
  armTip() {
    let e2 = !!this.o.tip || !!this.o.disabled && !!this.o.reason;
    this.onTap(() => this.tap(), e2 ? () => {
      let e3 = this.o.tip || (this.o.disabled ? typeof this.o.reason == `function` ? this.o.reason() : this.o.reason : ``);
      e3 && P(this.scene, L(this), e3);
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
    let e2 = this.root, t2 = this.o.size, n2 = o.touch, r2 = o.narrow, i2 = Y(e2, t2), a2 = t2 === `xs` ? n2 ? 10 : 8 : t2 === `sm` ? r2 ? 9 : n2 ? 12 : 10 : t2 === `lg` ? 22 : r2 ? 11 : 14;
    if ((this.lay.h === void 0 || this.autoH) && (this.lay.h = i2, this.autoH = true), this.square ? ((this.lay.w === void 0 || this.autoW) && (this.lay.w = i2, this.autoW = true), this.lay.pad = 0) : (this.autoW &&= (delete this.lay.w, false), this.lay.minW = Math.max(this.lay.minW ?? 0, i2), this.lay.pad = [0, a2]), this.o.dims) {
      let t3 = this.o.dims, n3 = t3.h === void 0 || o.short ? void 0 : Ke(e2, t3.h), r3 = this.ownH ? this.lay.h : void 0;
      Object.assign(this.lay, t3, n3 === void 0 ? {} : { h: n3, ...t3.w === t3.h ? { w: n3 } : {} }), r3 !== void 0 && (this.lay.h = r3);
    }
    if (n2 && !this.o.free) {
      let target = t2 === `lg` ? 48 : 44;
      this.lay.h = touchUnits(e2, target, controlPixelRatio, this.lay.h ?? 0);
      this.lay.minH = touchUnits(e2, target, controlPixelRatio, this.lay.minH ?? 0);
      this.lay.minW = touchUnits(e2, target, controlPixelRatio, this.lay.minW ?? 0);
      if (this.square) this.lay.w = touchUnits(e2, target, controlPixelRatio, this.lay.w ?? 0);
    }
    let s2 = this.look(), c2 = !!this.o.disabled && !this.o.offLive, l2 = !!this.o.busy, u2 = this.o.ink ?? m.ink900, d2 = null, f2 = this.ownSkin(s2), p2 = this.o.skin && s2 !== `softOn` ? Ue[this.o.skin.key] : void 0, g2 = f2 ? void 0 : p2 ?? We[s2], _2 = g2 ? Object.keys(T).find((e3) => T[e3] === g2) : ``;
    if (f2) d2 = f2.spec;
    else if (g2) d2 = g2, u2 = this.o.ink ?? (s2 === `danger` ? `#ffffff` : s2 === `grey` ? m.ink900 : m.navy950);
    else if (s2 === `ghost`) u2 = m.ink700;
    else {
      let e3 = Be[s2];
      u2 = e3.fg, d2 = { r: h.md, ...e3.border && { border: [1, e3.border] }, inset: [[1, e3.hi]], fill: [[0, e3.top], [0.6, e3.mid], [1, e3.bot]], drop: [[2, 0, e3.edge]] };
    }
    let v2 = this.lay.h ?? i2, y2 = Je(e2, v2), b2 = o.short || s2 === `seal`;
    this.styledH = this.lay.h;
    let x2 = !!this.o.round && (s2 !== `seal` || !!this.o.disc), C2 = x2 || y2.pill && this.icon.shown && !this.square && !this.o.rect;
    this.pillShape = C2, d2 && s2 === `seal` ? x2 && (d2 = { ...d2, r: h.pill }) : d2 &&= g2 ? S(d2, v2, C2, r2) : { ...d2, r: C2 ? h.pill : Math.round(v2 * 0.3), ...!C2 && { tall: Math.round(v2) } };
    let w2 = f2 ? f2.key : ``;
    this.face.setSkin(`btn-${w2 || (g2 ? `mau-${_2}` : s2)}${s2 === `seal` ? x2 ? `-round` : `` : `${C2 ? `-pill` : ``}-h${Math.round(v2 * 10)}${r2 ? `-n` : ``}`}${c2 ? `-off` : ``}`, d2 && c2 ? Re(d2) : d2), b2 || (this.icon.lay.w = this.icon.lay.h = this.spin.lay.w = this.spin.lay.h = y2.icon, this.square || (this.lay.gap = y2.gap)), this.label.style({ color: c2 ? d2 ? m.ink700 : m.ink500 : u2, ...b2 ? this.o.px && { px: this.o.px, weight: 800 } : { px: this.autoH && this.o.dims?.h === void 0 && !this.ownH ? Math.min(y2.px * this.k, this.o.px ?? 1 / 0, qe(e2, v2)) : Math.min(y2.px * this.k * te(y2.px), this.o.px ?? 1 / 0), weight: 900 } }), this.basePx = this.label.fontPx, s2 === `seal` ? this.icon.img.setTint(16777215).setTintMode(B.TintModes.FILL) : this.icon.img.clearTint();
    if (o.touch && o.narrow) this.label.style({ px: touchFont(14, controlPixelRatio, this.label.fontPx) }), this.basePx = this.label.fontPx;
    let E2 = this.plateOf(s2), D2 = !this.square && !w2 && E2 ? `ui:btn-${E2}` : ``;
    D2 && this.loadPlate(D2, E2), this.plate && (!D2 || !this.plate.texture.key.startsWith(D2)) && (this.plate.destroy(), this.plate = null), this.c.setAlpha(1), this.iconA = c2 ? 0.6 : 1, this.sound = !this.o.disabled && !l2, this.fadeBusy(l2), this.root.dirty();
  }
  fadeBusy(e2) {
    let t2 = +!!e2;
    if (e2 && !this.spinTw && (this.spinTw = this.scene.tweens.add({ targets: this.spin.img, angle: 360, duration: v() ? 1600 : 800, repeat: -1 })), t2 === (this.busyTw ? this.busyGoal : this.busyMix)) {
      this.busyTw || this.endBusy();
      return;
    }
    if (this.busyTw?.remove(), this.busyTw = null, this.busyGoal = t2, this.busyMix === t2) {
      this.endBusy();
      return;
    }
    this.spin.shown = true, this.mixBusy(), this.busyTw = this.scene.tweens.add({ targets: this, busyMix: t2, delay: e2 ? 150 : 0, duration: v() ? 1 : 140, ease: `Sine.easeOut`, onUpdate: () => this.mixBusy(), onComplete: () => {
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
    if (!(this.o.busy || e2 - this.lastTap < 350)) {
      if (this.o.disabled) {
        let e3 = typeof this.o.reason == `function` ? this.o.reason() : this.o.reason;
        if (!e3) return;
        v() || this.scene.tweens.add({ targets: this.c, x: this.c.x + 3 * this.k, duration: 50, yoyo: true, repeat: 2 }), P(this.scene, L(this), e3);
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
    return t2 && e2 !== `softOn` && !Ve[t2.key] && !Ue[t2.key] ? t2 : void 0;
  }
  plateOf(e2) {
    let t2 = this.o.skin;
    return (t2 && e2 !== `softOn` ? Ve[t2.key] : void 0) ?? He[e2];
  }
  paint() {
    super.paint();
    let e2 = this.look(), t2 = this.plateOf(e2), n2 = `ui:btn-${t2}`;
    if (this.square || this.ownSkin(e2) || !t2 || !this.scene.textures.exists(n2)) {
      this.face.shown = true, this.plate?.setVisible(false);
      return;
    }
    let r2 = this.o.disabled && !this.o.offLive ? ze(this.scene, n2) : n2, i2 = this.k, a2 = this.scene.textures.getFrame(r2), o2 = this.h * i2 / (a2.realHeight || 120);
    this.plate && this.plate.texture.key !== r2 && (this.plate.destroy(), this.plate = null), this.plate || (this.plate = this.scene.add.nineslice(0, 0, r2, void 0, 100, a2.realHeight, 40, 40, 0, 0).setOrigin(0, 0), this.c.addAt(this.plate, 1)), this.face.shown = false, this.plate.setVisible(true).setScale(o2).setSize(Math.max(81, this.w * i2 / o2), a2.realHeight);
  }
}, Ye = class extends X {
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
    }), this.c.once(B.GameObjects.Events.DESTROY, () => this.timer?.remove());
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
}, Xe = class extends j {
  btn;
  glow;
  dot;
  p = new b();
  ready;
  on = null;
  live;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `row`, ...t2 }), this.ready = n2.ready ?? null, this.live = n2.variant ?? `primary`, this.glow = this.add(new k(e2, { abs: { x: 0, y: 0 } }, `claim-glow`, { r: h.md, drop: [[0, 5, d(m.gold400, 0.85)]] })), this.btn = this.add(new X(e2, { grow: 1 }, { size: n2.size ?? o.ctl, icon: n2.icon, text: n2.text ?? a(`ui.kit.claim`), dims: n2.dims, px: n2.px }, () => {
      if (n2.blocked?.() || n2.busy?.() || this.ready && !this.ready()) return;
      let e3 = this.ready;
      this.p.run(r2, e3 ? { until: () => !e3() } : {});
    })), this.dot = this.add(new re(e2, { abs: { r: -6, y: -6 } }));
    let i2 = oe(() => {
      this.sync();
      let e3 = this.p.on || !!n2.busy?.(), t3 = !!n2.blocked?.();
      this.btn.set({ busy: e3, disabled: !(this.ready?.() ?? true) || t3, reason: n2.reason?.() ?? (t3 ? a(`ui.kit.loading`) : void 0) });
    });
    this.c.once(B.GameObjects.Events.DESTROY, () => {
      i2(), this.p.done();
    }), this.sync();
  }
  sync() {
    let e2 = !this.ready || this.ready();
    if (e2 === this.on) return;
    let t2 = this.on === false;
    if (this.on = e2, this.btn.set({ variant: e2 ? this.live : `ghost`, disabled: !e2 }), this.glow.shown = e2, this.dot.shown = e2, e2 && (Oe(this.dot), !v())) {
      let e3 = { o: 0 }, n2 = this.k, r2 = this.btn;
      this.scene.tweens.add({ targets: e3, o: -3, duration: 350, ease: `Cubic.easeOut`, yoyo: true, delay: t2 ? 0 : 60, onUpdate: () => {
        r2.c.y = Math.round((r2.y + e3.o) * n2);
      }, onComplete: () => {
        r2.c.y = Math.round(r2.y * n2);
      } });
    }
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.btn.pillShape ? h.pill : Math.round(r2 * 0.3);
    this.glow.setSkin(`claim-glow-r${i2}`, { r: i2, drop: [[0, 5, d(m.gold400, 0.85)]] }), this.glow.lay.w = n2, this.glow.lay.h = r2, this.glow.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Ze = new Intl.Segmenter(void 0, { granularity: `word` }), Qe = (e2, t2, n2) => n2 ? S(t2 ? T.goldSoft : T.white, n2, false, o.narrow) : { ...t2 ? T.goldSoft : T.white, r: e2 }, Z = { icon: 25, pad: 10, ig: 6.5, min: 0.82 }, $e = { r: h.lg, fill: [[0, `#fffef8`], [1, `#f8f2e4`]], drop: [[1, 0, f(0.08)], [3, 6, f(0.12)]] }, et = class extends j {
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
    n2.shown !== t2 && (n2.shown = t2, this.tx.shown = !t2, Object.assign(this.lay, t2 ? { dir: `col`, justify: `start`, gap: 2, pad: [4, 3, 4, 3] } : { dir: `row`, justify: `center`, gap: this.big ? 8 : this.v === `folder` && o.narrow && !o.short ? Z.ig : 4, pad: [...this.base] })), this.lay.w = t2 ? e2 : void 0;
    let i2 = t2 ? Math.max(this.glyphW, N(this.root, 22)) : this.glyphW;
    r2 && r2.lay.w !== i2 && (r2.lay.w = r2.lay.h = i2, this.root.dirty());
  }
  titleBand = null;
  paper = null;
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
    n2[1] = this.base[1] * e2, n2[3] = this.base[3] * e2, this.lay.gap = t2.gap * e2, this.glyph && (this.glyph.lay.w = this.glyph.lay.h = this.glyphW * e2), this.tx.style({ px: o.touch && o.narrow ? touchFont(14, controlPixelRatio, t2.px * e2) : t2.px * e2 }), e2 === 1 && (this.s0 = null), this.root.dirty();
  }
  big;
  art = false;
  constructor(e2, t2, n2, r2, i2 = false, a2 = false, s2 = `scroll`, c2 = false, l2, u2 = false) {
    let [d2, f2, p2] = t2, g2 = n2 === `ribbon` && c2 && o.narrow, _2 = n2 === `folder` && !i2 && !o.narrow, v2 = n2 === `folder` && o.narrow && !o.short, y2 = _2 ? [6, 13, 5, 12] : v2 ? [3, Z.pad, 3, Z.pad] : n2 === `folder` ? r2 === `sm` ? [3, 8, 3, 8] : r2 === `lg` ? [9, 12, 8, 12] : [6, 10, 5, 10] : n2 === `line` ? r2 === `sm` ? [3, 7, 5, 7] : r2 === `lg` ? [6, 14, 9, 14] : [4, 8, 6, 8] : [0, o.touch ? 9 : 10, 0, o.touch ? 9 : 10];
    p2 && `badge` in p2 && !v2 && (y2[1] = Math.max(y2[1], 20));
    let b2 = [...y2], x2 = o.short ? 24 : 28, S2 = o.touch ? touchUnits(e2, 44, controlPixelRatio, x2 * E() / e2.k) : 0, C2 = Math.max(S2, n2 === `ribbon` ? G(e2, g2 ? 54 : 44, 52) : n2 === `seg` || n2 === `chip` ? o.touch ? G(e2, 24, 32) - 4 : 24 : o.touch ? G(e2, x2, 36) : 0);
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: _2 ? 8 : v2 ? Z.ig : 4, pad: y2, minH: C2, ...S2 ? { minW: S2 } : {} }), this.id = d2, this.v = n2, this.size = r2, this.base = b2, this.big = _2, this.band = s2, this.art = u2 && n2 === `folder`, this.face = this.add(new k(e2, { abs: { x: 0, y: 0 } }, ``, null)), a2 && n2 === `chip` && (this.paper = this.add(new z(e2, `tabOn`, false))), this.ribIcon = G(e2, g2 ? 32 : 26, 32), p2?.icon && (this.glyph = this.add(new M(e2, n2 === `ribbon` ? this.ribIcon : v2 ? Z.icon : N(e2, _2 ? 20 : { sm: 13, md: 15, lg: 18 }[r2]), p2.icon))), p2?.turn && this.glyph?.img.setAngle(p2.turn), this.glyphW = this.glyph?.lay.w ?? 0;
    let w2 = v2 ? `lg` : n2 === `folder` && !o.short ? `md` : _2 ? `lg` : n2 === `seg` || n2 === `chip` || r2 === `sm` ? `xs` : r2 === `lg` ? `lg` : `sm`;
    n2 === `ribbon` && (this.titleBand = this.add(new j(e2, { dir: `row`, align: `start`, justify: `center`, gap: G(e2, 3, 3) })));
    let T2 = this.titleBand ?? this, D2 = l2 ?? e2.fs(g2 ? `x2` : s2 === `scroll` ? `lg` : o.narrow ? `xl` : `x2`);
    if (this.tx = T2.add(n2 === `ribbon` ? new F(e2, {}, { px: D2, weight: 800, color: m.ink700, align: `center` }, 1.2, 0, f2) : new A(e2, {}, { px: n2 === `folder` && l2 ? l2 : e2.fs(w2), weight: n2 === `folder` ? 800 : 700, color: m.ink700 }, f2)), n2 === `folder` && (this.sx = this.add(new F(e2, {}, { px: e2.fs(`xs`), weight: 800, color: m.ink900, align: `center` }, 1.15, 2, f2)), this.sx.shown = false), p2?.count !== void 0) {
      let t3 = T2.add(new k(e2, { minW: 16, pad: [0, 5], dir: `row`, justify: `center` }, `tab-n`, { r: h.pill, fill: `rgba(63,77,110,0.14)` }));
      this.n = t3.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: m.ink700 }, String(p2.count)));
    }
    this.badge = this.add(new ae(e2, { abs: n2 === `ribbon` ? { r: G(e2, 3, 4), y: G(e2, 2, 3) } : v2 ? { r: -2, y: -2 } : { r: n2 === `folder` ? 1 : -4, y: n2 === `folder` ? 1 : -4 } })), this.badge.count = p2?.badge ?? 0, this.dimmed = !!p2?.dim, this.dimmed && this.c.setAlpha(0.45), this.setLock(p2?.lock), n2 === `line` && (this.line = this.add(new k(e2, { abs: { x: 0, b: 0 }, h: 2 }, `tab-line`, { r: 0, fill: m.blue500 }))), n2 === `ribbon` && (this.line = this.add(new k(e2, { abs: { x: 0, b: 0 }, h: G(e2, 3, 3) }, `tab-ribbon-line`, { r: h.sm, fill: m.navy800 })), this.divider = this.add(new k(e2, { abs: { r: 0, y: 0 }, w: G(e2, 1, 1) }, `tab-ribbon-divider`, { r: 0, fill: m.sky600 }))), this.sel(false);
  }
  sel(e2) {
    if (o.touch && o.narrow) {
      this.tx.style({ px: touchFont(14, controlPixelRatio, this.tx.fontPx) });
      this.sx?.style({ px: touchFont(14, controlPixelRatio, this.sx.fontPx) });
    }
    this.on = e2;
    let t2 = this.v, n2 = Math.max(1, this.h), r2 = null, i2 = m.ink700, a2 = 700;
    t2 === `folder` ? (r2 = this.art && !e2 ? null : Qe(h.lg, e2, n2), i2 = this.art && !e2 ? `#ffffff` : m.navy950, a2 = 900) : t2 === `seg` || t2 === `chip` ? (r2 = this.paper ? w(h.pill, e2 ? ne : ee) : Qe(h.md, e2, n2), i2 = this.paper ? e2 ? m.gold900 : m.ink700 : m.navy950, a2 = this.paper ? 700 : e2 ? 900 : 800) : t2 === `ribbon` ? (i2 = e2 ? m.navy950 : this.band === `line` ? m.ink500 : m.navy950, a2 = e2 ? 900 : 800, this.glyph?.c.setAlpha(e2 ? 1 : 0.78)) : i2 = e2 ? m.ink900 : m.ink500, this.face.setSkin(`tab-${t2}-${e2 ? `on` : `off`}${this.paper ? `-p` : ``}${t2 === `folder` || (t2 === `seg` || t2 === `chip`) && !this.paper ? `@${n2.toFixed(1)}${o.narrow ? `n` : ``}` : ``}`, r2), this.paper && (this.paper.shown = e2, this.face.shown = !e2), this.tx.style(this.art ? { color: i2, weight: a2, halo: e2 ? void 0 : m.navy900, stroke: 3.5, shadowY: 0 } : { color: i2, weight: a2 }), this.line && (this.line.shown = e2), this.root.dirty();
  }
  set meta(e2) {
    this.v !== `ribbon` && e2 && `badge` in e2 && this.base[1] < 20 && (this.base = this.base.map((e3, t2) => t2 === 1 ? 20 : e3), this.lay.pad[1] = 20, this.root.dirty()), this.v === `ribbon` && this.glyph && e2?.icon && this.glyph.name(e2.icon), this.badge.count = e2?.badge ?? 0, !!e2?.dim != !!this.dimmed && (this.dimmed = !!e2?.dim, this.c.setAlpha(this.dimmed || this.lockWhy ? 0.45 : 1)), e2?.lock !== this.lockWhy && this.setLock(e2?.lock), this.n && e2?.count !== void 0 && (this.n.text = String(e2.count));
  }
  setLock(e2) {
    if (e2 !== this.lockWhy) {
      if (this.lockWhy = e2, e2 && !this.padlock) {
        let e3 = N(this.root, 14);
        this.padlock = this.add(new M(this.root, e3, `padlock`)), this.padlock.lay.abs = { x: 2, y: 2 };
      }
      this.padlock && (this.padlock.shown = !!e2), this.c.setAlpha(e2 || this.dimmed ? 0.45 : 1), this.rearm?.(), this.root.dirty();
    }
  }
  ribIcon = 0;
  ribbonMin() {
    let e2 = this.tx.fontCtx(), t2 = [...Ze.segment(this.tx.text)].filter((e3) => e3.isWordLike).map((e3) => e3.segment);
    return Math.max(0, ...t2.map((t3) => e2.measureText(t3).width / this.k)) + G(this.root, 6, 6);
  }
  ribbonFit(e2, t2, n2 = false) {
    this.glyph?.measure(), this.n?.parent?.measure();
    let r2 = G(this.root, 1, 1), i2 = this.tx, a2 = Math.ceil(i2.fontCtx().measureText(i2.text).width / this.k + r2), o2 = this.glyph ? this.ribIcon : 0, s2 = this.n?.parent?.mw ?? 0, c2 = s2 ? 3 * r2 : 0, l2 = e2 - 4 * r2 - o2 - (o2 ? 3 * r2 : 0) - s2 - c2, u2 = n2 || !!this.glyph && a2 > l2;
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
    let i2 = this.v === `ribbon` ? G(this.root, 5, 6) : 0;
    this.face.lay.w = n2, this.face.lay.h = r2 - i2 * 2, this.face.lay.abs = { x: 0, y: i2 }, this.face.measure(), this.paper?.fit(n2, r2);
    let a2 = this.band === `scroll`, o2 = this.v === `ribbon` ? n2 * (a2 ? 0.66 : 0.8) : n2;
    this.line && (this.line.lay.w = o2, this.v === `ribbon` && (this.line.lay.h = a2 ? G(this.root, 2, 2) : G(this.root, 3, 4), this.line.lay.abs = { x: (n2 - o2) / 2, b: G(this.root, 1, 1) }), this.line.measure()), this.divider && (this.divider.lay.h = r2 * 0.58, this.divider.lay.abs = { r: 0, y: r2 * 0.21 }, this.divider.measure());
    let s2 = Math.abs(r2 - this.h) > 0.01;
    super.arrange(e2, t2, n2, r2), s2 && (this.v === `folder` || (this.v === `seg` || this.v === `chip`) && !this.paper) && this.sel(this.on);
  }
}, Q = 8, tt = class extends j {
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
    if (super(e2, { dir: `col`, align: `stretch`, ...i2 === `seg` && !n2.fill ? { align: `start` } : {}, ...t2 }), this.o = { ...n2, variant: i2 }, this.tablist = i2 !== `seg`, this.band = n2.band ?? (n2.scroll ? `scroll` : o.narrow && !o.short ? `cream` : `line`), r2 && (this.fn = r2), i2 === `ribbon`) this.sc = this.add(new R(e2, { shrink: 0 }, { axis: `x`, bar: false, content: { dir: `row`, gap: 0, align: `stretch` } })), this.row = this.sc.content, this.band === `line` && this.add(new k(e2, { h: 1 }, `tabs-rule-ribbon`, { r: 0, fill: m.sky300 }));
    else if (i2 === `seg`) this.row = this.add(new k(e2, { dir: `row`, gap: 4, pad: [1, 1, 3, 1], align: `stretch` }, ``, null));
    else {
      let t3 = i2 === `folder`, r3 = i2 === `chip`, a2 = { axis: `x`, bar: false, content: { dir: `row`, gap: t3 ? Q : r3 ? 4 : 0, pad: t3 ? [2, 2, 6, 2] : r3 ? [1, 1, 3, 1] : 0, align: t3 || r3 ? `center` : `end` } };
      this.sc = this.add(t3 && o.narrow && !o.short ? new me(e2, { shrink: 1 }, a2, { kind: `shade`, fade: `#ffffff`, chev: true, lead: false }) : new R(e2, { shrink: 1 }, a2)), this.row = this.sc.content, !r3 && n2.rule !== false && this.add(new k(e2, { h: 1 }, `tabs-rule-${i2}`, { r: 0, fill: t3 ? m.sky300 : m.sky500 }));
    }
    this.build();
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
    this.row.clear(), this.btns = [], this.rowNeed = 0, this.fitW = -1, this.o.variant === `ribbon` && (this.paper = this.band === `scroll` ? this.row.add(new z(this.root, `cultivationNav`, false)) : this.band === `cream` ? this.row.add(new k(this.root, { abs: { x: 0, y: 0 } }, `tab-ribbon-cream`, $e)) : null, this.revealPending = true), this.slide() && (this.revealPending = true);
    let e2 = this.o.variant === `folder` && !o.short ? o.ctl : this.o.size ?? o.ctl;
    for (let t2 of this.o.items) {
      let n2 = this.row.add(new et(this.root, t2, this.o.variant, e2, this.plain, this.o.paper, this.band, this.o.tall, this.o.ribbonPx, this.o.onArt));
      this.o.fill && (n2.lay.grow = 1, n2.lay.basis0 = true), n2.sel(t2[0] === this.o.value);
      let r2 = () => {
        n2.lockWhy && P(this.scene, L(n2), n2.lockWhy);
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
    let t2 = this.gapX ?? Q, n2 = (e3) => {
      for (let t3 of this.btns) t3.scale(e3);
      return this.row.lay.gap = t2 * e3, this.row.lay.align = `center`, this.row.measure(), this.row.mw;
    }, r2 = 1, i2 = n2(1);
    for (let t3 = 0; t3 < 6 && i2 > e2 - 1 && r2 > Z.min; t3++) r2 = Math.max(Z.min, r2 * (e2 - 1 - 4) / (i2 - 4) - 3e-3), i2 = n2(r2);
  }
  fitRibbon(e2) {
    if (!this.btns.length) return;
    let t2 = he.cultivationNav, n2 = G(this.root, 44, 52), r2 = this.band === `scroll` ? (t2.cut[0] - t2.body[0]) * Math.min(n2 / (t2.body[3] - t2.body[1]), t2.ref) : this.band === `cream` ? G(this.root, 6, 6) : 0, i2 = Math.max((e2 - r2 * 2) / this.btns.length, ...this.btns.map((e3) => e3.ribbonMin()));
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
      t3 instanceof z ? t3.fit(this.row.mw, this.row.mh) : t3 && (t3.lay.w = this.row.mw, t3.lay.h = this.row.mh, t3.measure());
    }
    if (this.o.variant === `folder` && this.sc && o.narrow && !o.short) this.fitPhone(n2);
    else if (this.o.variant === `folder` && this.sc) {
      if (this.rowNeed && this.rowNeed <= n2 + 1) {
        this.rowNeed = 0;
        for (let e3 of this.btns) e3.stack(0);
      }
      if (!this.rowNeed) {
        for (let e3 of this.btns) e3.tight(false);
        this.row.lay.gap = this.gapX ?? Q, this.row.lay.align = `center`, this.row.measure();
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
          this.row.lay.gap = this.gapX ?? Q;
          for (let e3 of this.btns) e3.tight(false);
          this.row.measure();
        } else i2 && (this.row.measure(), this.row.mw > n2 + 1 && (this.rowNeed = this.row.mw));
      }
      if (this.rowNeed) {
        this.row.lay.gap = 4, this.row.lay.align = `stretch`;
        let e3 = rt(this.btns.map((e4) => e4.sx), n2 - 4 - 4 * (this.btns.length - 1), 6, N(this.root, 22) + 6);
        this.btns.forEach((t3, n3) => t3.stack(e3[n3])), this.row.measure();
      }
    } else if (this.o.variant === `seg` || this.o.variant === `chip`) {
      for (let e3 of this.btns) e3.tight(false);
      if (this.row.measure(), this.row.mw > n2 + 1) for (let e3 of this.btns) e3.tight(true);
    }
    super.arrange(e2, t2, n2, r2), this.revealPending && this.sc && this.sc.w && (this.revealPending = false, this.reveal(), this.glide = false);
  }
};
function nt(e2, t2) {
  let n2 = e2.text, r2 = e2.k;
  if (!n2 || t2 <= 0) {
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
function rt(e2, t2, n2, r2) {
  let i2 = [], a2 = e2.map((e3) => {
    let t3 = e3.fontCtx(), a3 = e3.text.replace(`
`, ``).trim(), o3 = (e4) => t3.measureText(e4).width, s3 = false, c3 = a3.includes(` `) ? a3.match(/[^ ]+ */g) : [...Ze.segment(a3)].reduce((e4, t4) => {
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
var it = { ...T.white, r: h.md }, at = { ...T.goldSoft, r: h.md }, ot = class extends j {
  face;
  tx;
  n;
  np;
  o;
  textPads;
  constructor(e2, t2, n2, r2) {
    let i2 = n2.size === `sm`, a2 = o.touch ? i2 ? G(e2, 24, 32) : G(e2, 26, 36) : i2 ? 24 : 28, s2 = [i2 ? [2, 5] : [3, 7], i2 ? [2, 9] : [3, o.touch ? 13 : 12]], c2 = s2[+!!n2.text];
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: 4, h: a2, pad: c2, ...t2 }), this.textPads = t2.pad === void 0 ? s2 : null, this.o = n2, this.face = this.add(new k(e2, { abs: { x: 0, y: 0 } }, ``, null)), n2.icon && this.add(new M(e2, N(e2, i2 ? 13 : 16), n2.icon, void 0, false, !!n2.tile)), this.tx = this.add(new A(e2, { shrink: 1 }, { px: e2.fs(i2 ? `xs` : `sm`), weight: 700, color: m.ink700 }, n2.text)), this.np = n2.count !== void 0 && n2.count !== `` ? this.add(new k(e2, { minW: 18, pad: [1, 5], dir: `row`, justify: `center` }, ``, null)) : null, this.n = this.np ? this.np.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: m.ink700 }, String(n2.count))) : null, this.onTap(() => {
      if (this.o.disabled) {
        this.o.reason && P(this.scene, L(this), this.o.reason);
        return;
      }
      r2?.();
    }), this.set(n2);
    if (o.touch) {
      this.lay.h = touchUnits(e2, 44, controlPixelRatio, this.lay.h ?? 0);
      this.lay.minH = touchUnits(e2, 44, controlPixelRatio, this.lay.minH ?? 0);
      this.lay.minW = touchUnits(e2, 44, controlPixelRatio, this.lay.minW ?? 0);
      if (o.narrow) this.tx.style({ px: touchFont(14, controlPixelRatio, this.tx.fontPx) });
    }
  }
  set(e2) {
    this.o = { ...this.o, ...e2 }, e2.text !== void 0 && e2.text !== this.tx.text && (this.textPads && (this.lay.pad = this.textPads[+!!e2.text]), this.tx.text = e2.text);
    let t2 = !!this.o.on;
    this.o.look === `line` ? this.face.setSkin(t2 ? `chip-line-on` : `chip-line`, t2 ? at : it) : this.o.look === `stick` ? this.face.setSkin(t2 ? `chip-stick-on` : `chip-stick`, w(h.md, t2 ? ne : ee)) : this.face.setSkin(t2 ? `chip-tab-on` : `chip-tab`, Qe(h.md, t2)), this.tx.style({ color: t2 ? m.gold900 : p(this.o.color ?? m.ink700, 70, m.ink900) }), this.np?.setSkin(t2 ? `chip-n-on` : `chip-n`, { r: h.pill, fill: t2 ? m.gold400 : m.sky300 }), this.n?.style({ color: t2 ? m.gold900 : m.ink700 }), e2.count !== void 0 && this.n && (this.n.text = String(e2.count)), this.c.setAlpha(this.o.disabled ? 0.55 : 1);
  }
  arrange(e2, t2, n2, r2) {
    this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure(), super.arrange(e2, t2, n2, r2);
  }
}, st = { muted: m.ink700, faint: m.ink500, accent: m.blue500, success: m.success, warn: m.warn, danger: m.danger }, ct = class extends j {
  tx;
  constructor(e2, t2, n2) {
    let r2 = n2.solid ? _(n2.color ?? m.ink700, 100, m.ink900, `#ffffff`, 3.2) : n2.tone ? st[n2.tone] : n2.color ? p(n2.color, 55, m.ink900) : m.ink900;
    super(e2, { dir: `row`, align: `center`, gap: 4, ...n2.solid || n2.soft ? { pad: [1, 8] } : {}, ...t2 }), n2.sep && this.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: m.ink500 }, `·`)), n2.solid ? this.add(new k(e2, { abs: { x: 0, y: 0 } }, `tag-solid${r2}`, { r: h.md, fill: r2 })) : n2.soft && this.add(new k(e2, { abs: { x: 0, y: 0 } }, `tag-soft2${r2}`, { r: h.pill, fill: d(r2, 0.13), border: [1, d(r2, 0.45)] })), n2.icon && this.add(new M(e2, N(e2, 13), n2.icon)), this.tx = this.add(new F(e2, {}, { px: e2.fs(n2.solid ? `sm` : `xs`), weight: n2.solid ? 800 : 700, color: n2.solid ? `#ffffff` : r2 }, 1.45, 0, n2.text));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids.find((e3) => e3 instanceof k);
    i2 && (i2.lay.w = n2, i2.lay.h = r2, i2.measure()), super.arrange(e2, t2, n2, r2);
  }
};
function lt(e2, t2) {
  let n2 = e2.root, r2 = t2.tone ?? m.sky700, i2 = o.narrow, a2 = e2.add(new j(n2, { dir: `row`, align: `center`, gap: 7, pad: t2.bare ? [i2 ? 2 : 6, 0, 2, 0] : i2 ? [2, 12, 2, 8] : [7, 12, 3, 8] })), s2 = t2.tone ? p(r2, 55, m.navy900) : p(m.blue500, 72, m.navy900);
  t2.icon ? a2.add(new M(n2, i2 ? 22 : 26, t2.icon)) : t2.label && a2.add(new I(n2, { w: i2 ? 10 : 13, h: i2 ? 10 : 13, shrink: 0 }, (e3, t3, n3, r3) => {
    let i3 = e3.createLinearGradient(0, 0, n3, r3);
    i3.addColorStop(0, m.blue500), i3.addColorStop(1, s2), e3.fillStyle = i3, e3.beginPath(), e3.moveTo(n3 / 2, 0), e3.lineTo(n3, r3 / 2), e3.lineTo(n3 / 2, r3), e3.lineTo(0, r3 / 2), e3.closePath(), e3.fill();
  }));
  let c2 = a2.add(new A(n2, { shrink: 1 }, { px: o.short ? n2.fs(t2.bold ? `x2` : `lg`) : n2.fs(t2.bold ? `xl` : `lg`), weight: 800, color: s2 }, t2.label ?? ``));
  return c2.shown = t2.label !== void 0, c2.shown && c2.setLetterSpacing(0.03 * n2.fs(`md`)), a2.add(new K(n2, { grow: 1, h: t2.bold ? 2.5 : 2 }, je(e2.scene, d(r2, 0.55)))), { head: a2, title: c2 };
}
var ut = class extends j {
  head;
  body;
  title;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, align: `stretch`, gap: 6, ...t2 }), e2.screen ? (this.head = this.add(new j(e2, { dir: `row`, align: `center`, gap: 6 })), this.head.add(new K(e2, { w: 10, h: 10 }, Ne(this.scene, this.k))), this.title = this.head.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 700, color: m.navy600 }, n2.toLocaleUpperCase(`vi`))), this.title.setLetterSpacing(0.1 * e2.fs(`xs`)), this.head.add(new K(e2, { grow: 1, h: 1, minW: 12 }, je(this.scene, m.sky500)))) : { head: this.head, title: this.title } = lt(this, { label: n2, icon: r2, bare: true }), this.body = this.add(new j(e2, { dir: `col`, align: `stretch`, gap: 6 }));
  }
}, dt = class extends j {
  dash = null;
  sep = false;
  sepColor = p(m.sky700, 28, `#ffffff`);
  paintSep(e2 = 0) {
    let t2 = this.k, n2 = Math.round((this.w - e2 * 2) * t2);
    if (!this.sep || n2 < 2) {
      this.dash?.setVisible(false);
      return;
    }
    let r2 = ke(this.scene, n2, this.sepColor, t2);
    this.dash || (this.dash = this.scene.add.image(0, 0, r2).setOrigin(0, 1), this.c.addAt(this.dash, 0)), this.dash.setTexture(r2).setVisible(true).setPosition(Math.round(e2 * t2), Math.round(this.h * t2));
  }
}, ft = (e2) => e2 ? { r: h.lg, fill: d(m.gold300, 0.3) } : null, pt = class extends dt {
  lead;
  title;
  sub;
  trail;
  value;
  bg;
  constructor(e2, t2, n2, r2) {
    let i2 = o.narrow, a2 = !!r2;
    super(e2, { dir: `row`, align: `center`, gap: i2 ? 6 : 8, minH: i2 ? a2 ? G(e2, 26, 36) : 0 : 44, pad: i2 ? [2, a2 ? 6 : 0] : [8, a2 ? 6 : 0], ...t2 }), this.bg = this.add(new k(e2, { abs: { x: 0, y: 0 } }, ``, ft(!!n2.highlight))), this.lead = n2.icon ? this.add(new M(e2, n2.iconSize ?? (i2 ? 20 : 22), n2.icon)) : null;
    let s2 = this.add(new j(e2, { dir: `col`, gap: 1, grow: 1, shrink: 1, align: `stretch` }));
    this.title = s2.add(new A(e2, {}, { px: e2.fs(`md`), weight: 700, color: n2.muted ? m.ink500 : m.ink900 }, n2.title ?? ``)), this.title.shown = !!n2.title, this.sub = s2.add(new A(e2, {}, { px: e2.fs(`xs`), weight: 400, color: m.ink500 }, n2.sub ?? ``)), this.sub.shown = !!n2.sub, this.trail = this.add(new j(e2, { dir: `row`, align: `center`, gap: 6 })), this.value = this.add(new A(e2, { shrink: 0 }, { px: e2.fs(`lg`), weight: 700, color: n2.valueColor ?? m.navy800 }, n2.value ?? ``)), this.value.shown = !!n2.value, n2.chevron && this.add(new K(e2, { w: 12, h: 12 }, Me(this.scene, p(m.sky700, 70, m.navy800), this.k))), r2 && this.onTap(r2);
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2), this.paintSep();
  }
}, mt = class extends dt {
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
  constructor(e2, t2, n2 = {}, r2) {
    let i2 = o.narrow, a2 = n2.face ? Math.round(n2.face) : i2 ? 34 : 46, s2 = i2 && !n2.face ? 0.18 : 0.08, c2 = (t3) => e2.fs(u(t3));
    super(e2, { dir: `row`, align: `center`, gap: i2 ? 8 : 10, minH: G(e2, 29, 52), pad: i2 ? [4, 5] : [5, 8], ...t2 }), this.av = a2, this.own = !!n2.face, this.bg = this.add(new k(e2, { abs: { x: 0, y: 0 } }, ``, null));
    let l2 = this.add(new j(e2, { w: a2 * (1 + 2 * s2), h: a2 * (1 + 2 * s2) }));
    l2.add(new k(e2, { abs: { x: a2 * s2 - 2, y: a2 * s2 - 2 }, w: a2 + 4, h: a2 + 4 }, `pr-ring${a2}`, { r: h.pill, fill: [[0, m.gold200], [1, m.gold500]], drop: [[1, 2, f(0.15)]] })), this.face = l2.add(new ge(e2, { abs: { x: a2 * s2, y: a2 * s2 } }, { size: a2, ring: `none` })), this.dot = l2.add(new k(e2, { abs: { x: a2 * s2 + a2 - 9, y: a2 * s2 - 1 }, w: 10, h: 10 }, `pr-online`, { r: h.pill, border: [1.5, `#ffffff`], fill: m.jade400 }));
    let d2 = this.add(new j(e2, { dir: `col`, gap: 2, grow: 1, shrink: 1, align: `stretch` })), p2 = n2.pre ? d2.add(new j(e2, { dir: `row`, align: `center`, gap: 4 })) : d2;
    this.pre = n2.pre ? p2.add(new j(e2, { dir: `row`, align: `center`, gap: 3, shrink: 0 })) : null, this.name = p2.add(new A(e2, n2.pre ? { shrink: 1 } : {}, { px: i2 ? e2.fs(`sm`) : c2(17), weight: 800, color: m.ink900 }));
    let g2 = d2.add(new j(e2, { dir: `row`, align: `center`, gap: 6 }));
    this.sub = g2.add(new A(e2, { grow: 1, shrink: 1 }, { px: i2 ? e2.fs(`xs`) : c2(14), weight: 500, color: m.ink500 })), this.note = g2.add(new A(e2, { grow: 1, shrink: 1 }, { px: i2 ? e2.fs(`xs`) : c2(14), weight: 500, color: m.ink500 })), this.trail = this.add(new j(e2, { dir: `row`, align: `center`, gap: 4 })), this.chev = n2.chevron ? this.add(new K(e2, { w: 12, h: 12 }, Me(this.scene, m.sky700, this.k))) : null, r2 && this.onTap(() => r2(this));
  }
  set(e2) {
    this.face.set({ name: e2.name, sect: e2.sect, gender: e2.gender, realm: e2.realm, size: this.av, ring: `none` }), this.face.c.setAlpha(e2.online === false ? 0.7 : 1), this.dot.shown = !!e2.online;
    let t2 = e2.sect ? n[e2.sect]?.colors.accent : void 0;
    return this.name.text = e2.name, this.name.style({ color: t2 ? p(t2, 36, m.ink900) : m.ink900 }), this.subFull = e2.sub, this.sub.text = e2.sub, this.sub.shown = !!e2.sub, this.sub.style({ weight: e2.subColor ? 700 : 500, color: e2.subColor ?? m.ink500 }), this.note.text = e2.note ?? ``, this.note.shown = !!e2.note, this.sub.lay.grow = +!e2.note, this.sub.lay.shrink = +!e2.note, this.bg.setSkin(e2.selected ? `pr-sel` : `pr`, ft(!!e2.selected)), this.c.setAlpha(e2.dim ? 0.6 : 1), this.chev && (this.chev.shown = true), this;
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
      let e3 = this.root, t3 = (t4) => e3.fs(u(t4));
      this.name.style({ px: i2 ? t3(17) : e3.fs(o.narrow ? `sm` : `md`) });
      for (let n3 of [this.sub, this.note]) n3.style({ px: i2 ? t3(14) : e3.fs(`xs`) });
      e3.dirty();
    }
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2), this.paintSep(), this.fitSub();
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
}, ht = class extends k {
  rows;
  aside;
  title;
  sepCol;
  constructor(e2, t2, n2 = {}) {
    let r2 = n2.tone ?? m.sky700, i2 = o.narrow;
    if (super(e2, { dir: `col`, align: `stretch`, ...t2 }, ``, null), this.sepCol = p(r2, 28, `#ffffff`), n2.label || n2.aside) {
      let { head: t3, title: i3 } = lt(this, { ...n2, tone: r2, label: n2.label || void 0 });
      this.title = i3, this.aside = n2.aside ? t3.add(new j(e2, { dir: `row`, align: `center`, gap: 6 })) : null;
    } else this.aside = null, this.title = null;
    let a2 = n2.bare ? [0, 0] : n2.flush ? i2 ? [3, 4] : [4, 6] : i2 ? [0, 8] : [0, 12];
    this.rows = this.add(new j(e2, { dir: `col`, align: `stretch`, pad: n2.flush || n2.bare ? a2 : [0, a2[1], 2, a2[1]] }));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.rows.kids.filter((e3) => e3.shown);
    i2.forEach((e3, t3) => {
      e3 instanceof dt && (e3.sep = t3 < i2.length - 1, e3.sepColor = this.sepCol);
    }), super.arrange(e2, t2, n2, r2);
  }
  get sepColor() {
    return this.sepCol;
  }
};
function gt(e2, t2) {
  let n2 = Math.round(t2 * 1.9), r2 = Math.round(t2 * 1.25), i2 = new j(e2, { w: n2, h: r2, shrink: 0 });
  return i2.add(new I(e2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, (e3, t3, n3, r3) => {
    let i3 = e3.createRadialGradient(n3 / 2, r3 * 0.58, 0, n3 / 2, r3 * 0.58, n3 * 0.48);
    i3.addColorStop(0, `rgba(196,222,255,1)`), i3.addColorStop(0.55, `rgba(212,230,255,0.8)`), i3.addColorStop(1, `rgba(236,244,255,0)`), e3.fillStyle = i3, e3.beginPath(), e3.ellipse(n3 / 2, r3 * 0.58, n3 * 0.48, r3 * 0.4, 0, 0, Math.PI * 2), e3.fill();
    let a2 = (t4, n4, r4) => {
      e3.fillStyle = `#ffffff`, e3.strokeStyle = `rgba(150,180,225,0.8)`, e3.lineWidth = Math.max(1, r4 * 0.08), e3.beginPath(), e3.arc(t4, n4, r4 * 0.55, 0, Math.PI * 2), e3.arc(t4 + r4 * 0.6, n4 - r4 * 0.25, r4 * 0.7, 0, Math.PI * 2), e3.arc(t4 + r4 * 1.25, n4, r4 * 0.5, 0, Math.PI * 2), e3.fill(), e3.globalCompositeOperation = `destination-over`, e3.stroke(), e3.globalCompositeOperation = `source-over`;
    };
    a2(n3 * 0.02, r3 * 0.84, r3 * 0.2), a2(n3 * 0.66, r3 * 0.88, r3 * 0.17);
  }, 0, () => `empty-halo${n2}`)), i2;
}
var _t = class extends j {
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
    super(e2, { dir: `col`, align: `center`, gap: r2 ? 4 : 6, pad: r2 ? [14, 8] : [22, 12], ...t2 }), this.px = n2.px, this.inset = r2 ? 8 : 12, this.maxWrap = 34 * 0.55 * e2.fs(`md`) / e2.k, this.glyph = n2.glyph ?? n2.icon, this.copy.push(this.add(new F(e2, {}, { px: e2.fs(`md`), weight: 800, color: m.navy900, align: `center` }, 1.4, 0, n2.title)));
    let i2 = this.add(new F(e2, {}, { px: e2.fs(`sm`), weight: 500, color: m.ink500, align: `center` }, 1.45, 0, n2.hint ?? ``));
    i2.shown = !!n2.hint, this.copy.push(i2), this.act = this.add(new j(e2, { dir: `row`, gap: 6, justify: `center`, pad: [6, 0, 0, 0] })), this.size(0);
  }
  size(e2) {
    if (e2 === this.big) return;
    this.big = e2;
    let t2 = this.root, n2 = o.narrow;
    if (this.art && this.remove(this.art), this.art = null, this.glyph) {
      let r3 = e2 === 2 ? 104 : e2 ? 96 : n2 ? 56 : 64, i3 = this.art = this.add(gt(t2, r3));
      i3.add(new M(t2, r3, this.glyph, m.sky700)).lay.abs = { x: (Math.round(r3 * 1.9) - r3) / 2, y: r3 * 0.12 }, this.kids.splice(this.kids.indexOf(i3), 1), this.kids.unshift(i3);
    }
    let [r2, i2] = this.copy, a2 = (e3) => t2.fs(u(e3)), s2 = o.short;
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
      for (let e3 of this.copy) nt(e3, i2);
      this.root.dirty();
    }
    super.arrange(e2, t2, n2, r2);
  }
}, vt = class extends j {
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
        let i3 = this.add(new k(e2, { dir: `row`, align: `center`, gap: t3 ? 6 : 8, minH: G(e2, 29, 44), pad: t3 ? [3, 6, 3, 4] : [4, 8, 4, 6] }, ``, null));
        n2.avatar && i3.add(new k(e2, { w: t3 ? 32 : 36, h: t3 ? 32 : 36 }, `sk-av`, { r: h.pill, fill: m.sky200 }));
        let a2 = i3.add(new j(e2, { dir: `col`, gap: 6, grow: 1, align: `start` })), o2 = (t4, n3) => a2.add(new k(e2, { h: n3, w: 0 }, `sk-bar${n3}`, { r: h.pill, fill: m.sky200 })).lay.maxWPct = t4;
        o2((48 + r3 * 37 % 40) / 100, 11), o2((30 + r3 * 23 % 30) / 100, 8);
      }
      this.tw?.remove(), this.tw = v() ? null : this.scene.tweens.add({ targets: this.c, alpha: 0.55, duration: 650, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), this.timer?.remove(), n2.patient || (this.timer = this.scene.time.delayedCall(8e3, c2));
    }, c2 = () => {
      this.tw?.remove(), this.tw = null, this.c.setAlpha(1), this.clear(), this.sceneBox = this.sceneCol = null;
      let t3 = r2 = this.add(new _t(e2, {}, { icon: `hourglass`, title: a(`ui.kit.loadLate`), hint: a(n2.retry ? `ui.kit.loadLateHint` : `ui.kit.loadLateReopen`) }));
      n2.retry && (i2 = t3.act.add(new X(e2, {}, { size: o.ctl, variant: `gold`, icon: `cycle`, text: a(`ui.kit.retry`) }, () => {
        n2.retry(), s2();
      })));
    };
    s2();
    let l2 = n2.patient ? () => {
    } : oe(() => {
      let e3 = a(`ui.kit.loadLate`), t3 = a(n2.retry ? `ui.kit.loadLateHint` : `ui.kit.loadLateReopen`), o2 = a(`ui.kit.retry`);
      r2?.set({ title: e3, hint: t3 }), i2?.set({ text: o2 });
    });
    this.c.once(B.GameObjects.Events.DESTROY, () => {
      l2(), this.tw?.remove(), this.timer?.remove();
    });
  }
  stage(e2) {
    let t2 = this.root, n2 = o.short, r2 = (t3) => e2.split ? { grow: t3, shrink: 1, w: 0, basis0: true } : {}, i2 = this.add(new j(t2, { dir: e2.split ? `row` : `col`, align: `stretch`, gap: n2 ? 10 : 16 }));
    this.sceneH = e2.h, this.sceneBox = i2.add(new k(t2, r2(e2.ratio), `sk-scene`, { r: h.lg, feather: 18, fill: [[0, m.sky200], [1, m.sky300]] }));
    let a2 = this.sceneCol = i2.add(new j(t2, { dir: `col`, align: `stretch`, gap: n2 ? 6 : 10, ...r2(1 - e2.ratio) })), s2 = (e3, n3, r3, i3 = {}) => {
      let a3 = e3.add(new j(t2, { dir: `row`, align: `center`, ...i3 }));
      a3.add(new k(t2, { grow: n3, w: 0, basis0: true, h: r3 }, `sk-bar${r3}`, { r: h.pill, fill: m.sky200 })), a3.add(new j(t2, { grow: 1 - n3, w: 0, basis0: true }));
    }, c2 = Math.round(t2.fs(`md`) * 0.8), l2 = Math.round(t2.fs(`sm`) * 0.7), u2 = { grow: 1, w: 0, basis0: true };
    s2(a2, 0.4, c2);
    let d2 = a2.add(new j(t2, { dir: `row`, align: `center`, gap: 10 })), f2 = n2 ? 40 : 64;
    d2.add(new k(t2, { w: f2, h: f2 }, `sk-sq${f2}`, { r: h.md, fill: m.sky200 }));
    let p2 = d2.add(new j(t2, { dir: `col`, align: `stretch`, gap: 6, ...u2 }));
    s2(p2, 0.7, l2), s2(p2, 0.45, c2), s2(a2, 1, 8), s2(a2, 0.5, c2);
    for (let e3 = 0; e3 < (n2 ? 2 : 3); e3++) {
      let n3 = a2.add(new j(t2, { dir: `row`, align: `center`, gap: 10, minH: G(t2, 29, 40) }));
      n3.add(new k(t2, { w: 28, h: 28 }, `sk-av28`, { r: h.pill, fill: m.sky200 })), s2(n3, (48 + e3 * 37 % 40) / 100, l2, u2);
    }
    a2.add(new j(t2, { grow: 1 })), a2.add(new k(t2, { h: Y(t2, o.narrow ? `md` : `lg`) }, `sk-btn`, { r: h.md, fill: m.sky200 }));
  }
  measure() {
    this.sceneBox && this.sceneCol && (this.sceneCol.measure(), this.sceneBox.lay.h = Math.max(0, Math.floor(this.sceneH(this.sceneCol.mh)))), super.measure();
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of this.kids) for (let t3 of e3.kids) for (let e4 of t3.kids) e4.lay.maxWPct && (e4.lay.w = (n2 - 60) * e4.lay.maxWPct, e4.measure());
    super.arrange(e2, t2, n2, r2);
  }
}, yt = () => o.short ? 1 : o.narrow ? 1.4 : 1.2, bt = (e2, t2, n2) => $(e2, t2) / (o.narrow ? n2 : 1);
function $(e2, t2 = 300) {
  let n2 = e2.scale.width / O();
  return o.narrow ? o.short ? Math.min(420, n2 * 0.82) : Math.min(460 / s(), n2 * 0.92) : Math.min(D(t2), n2 - 16);
}
function xt(e2, t2, n2, r2 = {}) {
  let i2 = r2.zoom ?? 1, a2 = O() * i2, s2 = e2.scale.height / a2, c2 = bt(e2, r2.width, i2), l2 = r2.maxH ?? (o.narrow ? s2 * (o.short ? 0.86 : 0.72) : s2 - 16), u2, d2 = le(e2, t2, (e3, t3) => {
    r2.tail && (u2 = ce(e3, t3)), r2.fit || (e3.lay.w = c2, e3.lay.align = `stretch`);
    let i3 = e3.add(new k(t3, { dir: `col`, align: `stretch`, grow: 1 }, r2.face?.key ?? `pop-face`, r2.face?.spec ?? (r2.cloud === false ? { ...pe, cloud: 0 } : pe)));
    r2.head?.(i3, t3);
    let a3 = r2.head ? i3.kids[0] ?? null : null, s3 = null, f2 = i3.add(new R(t3, { shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: r2.pad ?? (r2.bleed ? [0, 0, 8, 0] : [14, 14, 6, 14]) }, max: () => l2 - 2 - (a3?.mh ?? 0) - (s3?.shown ? s3.mh : 0) }));
    s3 = i3.add(new j(t3, { dir: `row`, gap: 8, align: `center`, justify: `end`, pad: [6, 14, 14, 14] })), n2(f2.content, s3, t3), s3.shown = s3.kids.length > 0;
    let p2 = s3;
    i3.cloudIf ??= () => p2.shown;
    let m2 = r2.closeDisc ? new fe(t3, r2.closeDisc, () => de(d2)) : new ue(t3, {}, () => de(d2), r2.closeSize ?? (o.narrow ? 26 : 38));
    m2.tapMin = 26, m2.measure();
    let h2 = E() / t3.k, g2 = Math.max(m2.mw, 26 * h2) + 2 * h2 + 12 * h2, _2 = (g2 - m2.mw) / 2;
    i3.add(new R(t3, { abs: { r: (r2.closeAt?.r ?? 2) - _2, y: (r2.closeAt?.y ?? 2) - _2 }, w: g2, h: g2 }, { bar: false, content: { dir: `row`, align: `center`, justify: `center`, minH: g2 } })).content.add(m2);
  }, c2, { fit: r2.fit, side: r2.place === `side`, center: r2.place === `center`, over: r2.over, ...r2.tail ? { placed: (...e3) => u2?.(...e3) } : {}, ...i2 !== 1 && { zoom: i2 } });
  return d2;
}
var St = { r: h.lg, tall: 240, fill: `#ffffff`, drop: [[4, 0, `rgba(20,30,60,0.35)`], [12, 28, `rgba(0,0,0,0.3)`]], cloud: 132 }, Ct = { r: h.pill, fill: [[0, m.gold200], [0.55, m.gold400], [1, m.gold500]], border: [1.5, m.gold800], inset: [[1.5, `rgba(255,255,255,0.7)`]], drop: [[2, 4, f(0.2)]] }, wt = class extends k {
  constructor(e2, n2, r2, i2) {
    let a2 = 28 * E() / e2.k;
    super(e2, { w: 24, h: 24, minW: a2, minH: a2, dir: `row`, align: `center`, justify: `center`, ...n2 }, ``, null), this.tapMin = 26, this.add(new k(e2, { w: n2.w ?? 24, h: n2.h ?? 24, dir: `row`, align: `center`, justify: `center` }, `help2`, w(h.pill, ee))).add(new A(e2, {}, { px: e2.fs(`md`), weight: 800, color: m.navy800 }, `?`)), this.onTap(() => xt(this.scene, L(this), (e3, n3, a3) => {
      let s2 = o.narrow, c2 = (e4) => a3.fs(u(e4)), l2 = s2 ? 26 : 34, f2 = s2 ? 26 : 32, p2 = e3.add(new j(a3, { dir: `row`, align: `center`, gap: s2 ? 8 : 10, pad: [0, 30, s2 ? 4 : 6, 0] }));
      p2.add(new k(a3, { w: l2, h: l2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `help-coin${l2}`, Ct)).add(new A(a3, {}, { px: s2 ? a3.fs(`md`) : c2(l2 * 0.58), weight: 900, color: m.navy950 }, `?`));
      let g2 = p2.add(new A(a3, { shrink: 1 }, { px: a3.fs(o.short ? `x2` : `xl`), weight: 800, color: m.navy900 }, ``));
      p2.add(new K(a3, { grow: 1, h: 2, minW: 12 }, je(this.scene, d(m.sky500, 0.7))));
      let _2 = e3.add(new j(a3, { dir: `col`, align: `stretch`, gap: 0 })), v2 = $(this.scene, 400) - 28 - f2 - 12, y2 = ``, b2 = () => {
        let e4 = typeof r2 == `function` ? r2() : r2, n4 = typeof i2 == `function` ? i2() : i2, o2 = JSON.stringify([e4, n4]);
        o2 !== y2 && (y2 = o2, t(() => {
          g2.text = e4, _2.clear(), n4.forEach((e5, t2) => {
            t2 && _2.add(new I(a3, { h: 2 }, (e6, t3, n6) => {
              e6.fillStyle = d(m.sky500, 0.55);
              for (let r3 = 0; r3 < n6; r3 += 6 * t3) e6.beginPath(), e6.arc(r3 + 1.2 * t3, t3, 1.1 * t3, 0, Math.PI * 2), e6.fill();
            }));
            let n5 = _2.add(new j(a3, { dir: `row`, align: `center`, gap: 12, pad: [s2 ? 7 : 9, 0] }));
            typeof e5 == `string` ? n5.add(new j(a3, { w: f2, h: f2, dir: `row`, align: `center`, justify: `center`, shrink: 0 })).add(new k(a3, { w: 11, h: 11 }, `help-dot2`, { r: h.sm, fill: [[0, m.gold300], [1, m.gold500]], border: [1.2, m.gold700] })) : n5.add(new M(a3, f2, e5[0])), n5.add(new we(a3, { maxW: Math.max(160, v2), shrink: 1 }, { px: s2 ? a3.fs(`md`) : c2(17), lh: 1.4, lines: 40, pretty: true })).set(Se(typeof e5 == `string` ? e5 : e5[1], m.ink900));
          });
        }));
      };
      if (b2(), typeof r2 == `function` || typeof i2 == `function`) {
        let t2 = oe(b2);
        e3.c.once(`destroy`, t2);
      }
    }, { width: 400, place: `side`, cloud: false, tail: true, maxH: Math.min(560, this.scene.scale.height / O() * 0.72) }));
  }
};
export { rt as A, ke as C, yt as D, bt as E, we as F, be as I, H as L, Oe as M, Ee as N, xt as O, De as P, Me as S, $ as T, ct as _, Ae as a, Y as b, wt as c, pt as d, ht as f, tt as g, st as h, Ye as i, G as j, Ke as k, K as l, vt as m, ot as n, _t as o, ut as p, Xe as r, Ct as s, X as t, mt as u, St as v, gt as w, Je as x, nt as y };
