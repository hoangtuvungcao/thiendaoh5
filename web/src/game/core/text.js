// Thiên Kiếp Lục — src/game/core/text.js
import { r as e } from "./rolldownRuntime.js";
import { c as t, l as n, n as r, o as i } from "../data/artIndex.js";
import { l as a } from "../engine/tex.js";
import { f as o, i as s, n as c, s as l } from "./assets.js";
import { t as u } from "../engine/phaser.js";
import { $ as d, Q as f, U as p, dt as m, i as h, n as g, r as _, rt as v } from "../ui/canvasFlexLayoutNode.js";
import { r as y } from "../ui/parts.js";
import { v as b } from "../ui/layout.js";
import { S as x } from "../ui/pop.js";
import { t as S } from "../ui/fonts.js";
import { a as C, d as w, g as T, h as E, i as D } from "../engine/fx.js";
import { a as O, i as k, r as A } from "../ui/portrait.js";
import { l as j } from "../ui/canvasButtonsAndInputs.js";
var M = e(u(), 1), N = class extends _ {
  pre = null;
  intrinsic() {
    let e2 = this.scene.scale.width / this.k, t2 = this.scene.scale.height / this.k;
    this.pre?.(e2, t2);
    for (let e3 of this.kids) e3.shown && e3.measure();
    return [e2, t2];
  }
};
function P(e2, t2) {
  e2.c.setInteractive(new M.Geom.Rectangle(0, 0, 1, 1), M.Geom.Rectangle.Contains), e2.c.on(`pointerdown`, (e3, t3, n2, r2) => r2.stopPropagation()), e2.c.on(`pointerup`, (e3, n2, r2, i2) => {
    i2.stopPropagation(), t2?.();
  });
}
var F = class extends _ {
  before = null;
  arrange(e2, t2, n2, r2) {
    this.before?.(n2, r2), super.arrange(e2, t2, n2, r2);
  }
}, I = class extends j {
  constructor(e2, t2, n2) {
    super(e2, t2, n2);
  }
  set key(e2) {
    this.im.texture.key !== e2 && this.im.setTexture(e2);
  }
}, L = (e2, t2, n2, r2, i2) => D(e2, t2, 4, n2, (e3, t3, n3) => {
  let a2 = e3.createLinearGradient(0, 0, 0, n3);
  for (let [e4, t4] of r2) a2.addColorStop(e4, t4);
  e3.fillStyle = a2, e3.fillRect(0, 0, t3, n3), i2?.(e3, t3, n3);
}), R = (e2, t2, n2) => D(e2, t2, 256, 1, (e3, t3, r2) => {
  let i2 = e3.createLinearGradient(0, 0, t3, 0);
  for (let [e4, t4] of n2) i2.addColorStop(e4, t4);
  e3.fillStyle = i2, e3.fillRect(0, 0, t3, r2);
}), z = class extends _ {
  bg;
  icon;
  label;
  disc = null;
  constructor(e2, t2, n2 = ``, r2) {
    super(e2, { dir: `row`, align: `center`, justify: `center`, gap: r2 ? 8 : 6, pad: r2 ? [0, 14, 0, 6] : [0, 21], minH: r2?.h ?? 26, ...t2 });
    let i2 = 1.5;
    if (this.bg = this.add(new x(e2, { abs: { x: 0, y: 0 } }, r2 ? (e3, t3, n3, r3) => {
      let i3 = r3 / 2, a2 = (t4, n4, r4, a3) => {
        e3.beginPath(), e3.roundRect(t4, n4, r4, a3, Math.min(i3, a3 / 2));
      };
      e3.fillStyle = m(0.22), a2(0, 2 * t3, n3, r3 - 2 * t3), e3.fill();
      let o2 = e3.createLinearGradient(0, 0, 0, r3);
      o2.addColorStop(0, `#f0cf6e`), o2.addColorStop(1, `#c99a35`), e3.fillStyle = o2, a2(0, 0, n3, r3 - 2 * t3), e3.fill(), e3.fillStyle = `rgba(255,255,255,0.95)`, a2(3 * t3, 3 * t3, n3 - 6 * t3, r3 - 8 * t3), e3.fill();
      let s2 = e3.createLinearGradient(0, 4 * t3, 0, r3 - 6 * t3);
      s2.addColorStop(0, `#fffdf5`), s2.addColorStop(1, `#f6ead0`), e3.fillStyle = s2, a2(4.5 * t3, 4.5 * t3, n3 - 9 * t3, r3 - 11 * t3), e3.fill();
    } : (e3, t3, n3, r3) => {
      let a2 = (t4, n4, r4, i3, a3) => {
        e3.beginPath(), e3.moveTo(t4, n4), e3.lineTo(t4 + r4, n4), e3.lineTo(t4 + r4 - a3, n4 + i3 / 2), e3.lineTo(t4 + r4, n4 + i3), e3.lineTo(t4, n4 + i3), e3.lineTo(t4 + a3, n4 + i3 / 2), e3.closePath();
      };
      e3.fillStyle = m(0.28), a2(0, 2 * t3, n3, r3, 9 * t3), e3.fill(), e3.fillStyle = f.navy900, a2(0, 0, n3, r3, 9 * t3), e3.fill();
      let o2 = i2 * t3, s2 = i2 * t3, c2 = n3 - 2 * i2 * t3, l2 = r3 - 2 * i2 * t3;
      e3.save(), a2(o2, s2, c2, l2, 8 * t3), e3.clip();
      let u2 = e3.createLinearGradient(0, s2, 0, s2 + l2);
      u2.addColorStop(0, f.sky500), u2.addColorStop(1, f.sky600), e3.fillStyle = u2, e3.fillRect(o2, s2, c2, l2), e3.fillStyle = `rgba(255,255,255,0.55)`, e3.fillRect(o2, s2 + 3 * t3, c2, i2 * t3), e3.fillRect(o2, s2 + l2 - 3 * t3 - i2 * t3, c2, i2 * t3), e3.restore();
    }, 3)), r2) {
      let t3 = r2.icon + 8;
      this.disc = this.add(new h(e2, { w: t3, h: t3, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `ribbon-disc${t3}`, { r: v.pill, fill: [[0, `#ffe7a0`], [0.6, `#f3c556`], [1, `#d99a26`]], border: [1.5, `#a87420`], inset: [[1.5, `rgba(255,250,225,0.85)`]], drop: [[1.5, 0, m(0.22)]] })), this.disc.lay.dy = -1;
    }
    this.icon = (this.disc ?? this).add(new y(e2, r2?.icon ?? b(16), n2)), this.icon.shown = !!n2, this.disc && (this.disc.shown = !!n2), this.label = this.add(new g(e2, { shrink: 1 }, r2 ? { px: r2.px, weight: 800, color: f.navy900 } : { px: e2.fs(`md`), weight: 900, color: `#ffffff`, halo: f.navy900, stroke: 3, shadowY: 0 })), r2 && (this.label.lay.dy = -1);
  }
  set(e2, t2) {
    this.label.text = e2, this.icon.name(t2), this.icon.shown = !!t2, this.disc && (this.disc.shown = !!t2);
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2);
  }
}, B = class extends _ {
  constructor(e2, t2 = {}, n2 = false) {
    super(e2, { dir: `row`, align: `center`, gap: n2 ? 6 : 8, pad: [2, 0], ...t2 });
    let r2 = this.scene;
    if (n2) {
      this.add(new I(e2, { h: 2, grow: 1 }, R(r2, `ui:rule-gl`, [[0, `rgba(232,184,72,0)`], [1, `#e8b848`]]))), this.add(new x(e2, { w: 22, h: 22 }, (e3, t3, n3) => {
        let r3 = n3 / 2, i2 = 4.2 * t3, a2 = 4.6 * t3;
        e3.lineWidth = 2.2 * t3, e3.strokeStyle = `#a0701c`, e3.fillStyle = `#f6d36a`;
        for (let [t4, n4] of [[-a2, 0], [a2, 0], [0, -a2], [0, a2]]) e3.beginPath(), e3.arc(r3 + t4, r3 + n4, i2, 0, Math.PI * 2), e3.fill(), e3.stroke();
        e3.beginPath(), e3.arc(r3, r3, i2 * 0.8, 0, Math.PI * 2), e3.fillStyle = `#ffe9a0`, e3.fill(), e3.stroke();
      }, 3)), this.add(new I(e2, { h: 2, grow: 1 }, R(r2, `ui:rule-gr`, [[0, `#e8b848`], [1, `rgba(232,184,72,0)`]])));
      return;
    }
    this.add(new I(e2, { h: 1, grow: 1 }, R(r2, `ui:rule-l`, [[0, `rgba(154,172,207,0)`], [1, f.sky500]]))), this.add(new x(e2, { w: 6, h: 6 }, (e3, t3, n3) => {
      e3.save(), e3.translate(n3 / 2, n3 / 2), e3.rotate(Math.PI / 4);
      let r3 = n3, i2 = 2 * t3;
      e3.fillStyle = f.sky100, e3.fillRect(-r3 / 2 - i2, -r3 / 2 - i2, r3 + i2 * 2, r3 + i2 * 2), e3.fillStyle = f.navy400, e3.fillRect(-r3 / 2, -r3 / 2, r3, r3), e3.restore();
    }, 3)), this.add(new I(e2, { h: 1, grow: 1 }, R(r2, `ui:rule-r`, [[0, f.sky500], [1, `rgba(154,172,207,0)`]])));
  }
};
function V(e2, t2, n2 = e2.fs(`micro`)) {
  let r2 = n2 > e2.fs(`micro`), i2 = new h(e2, { minW: r2 ? n2 / e2.k + 9 : 16, h: (r2 ? 9 : 4) + n2 / e2.k, pad: [0, r2 ? 6 : 4], dir: `row`, align: `center`, justify: `center` }, r2 ? `kbd-lg` : `kbd`, { r: r2 ? v.md : v.sm, fill: [[0, f.navy700], [1, f.navy900]], inset: [[0.5, `rgba(255,255,255,0.22)`]], drop: [[2, 0, m(0.25)]] });
  return i2.add(new g(e2, {}, { px: n2, weight: 800, color: `#ffffff` }, t2)), i2;
}
var H = /* @__PURE__ */ new Map();
function U(e2, t2, n2) {
  let r2 = H.get(e2);
  return r2 || H.set(e2, r2 = a(e2).then((e3) => e3 ? O(e3, t2, n2) : 0)), r2;
}
function W(e2, a2) {
  let u2 = globalThis.devicePixelRatio || 1, d2 = e2.startsWith(`char/`), f2 = d2 && i(e2.replace(/^char\//, `idle/`)) ? e2.replace(/^char\//, `idle/`) : ``, p2 = d2 ? f2 || e2.replace(/^char\//, `anim/`) : ``, m2 = e2.startsWith(`char/fit-`) ? 2.1 : 1.7, h2 = !!p2 && i(p2) && a2 * u2 <= l.h * m2, g2 = h2 && n(p2) && a2 * u2 <= l.h * 0.5 * m2, _2 = f2 ? o.down : c.walk.down + 1, v2 = { x: _2 % 4 * s.w + (s.w - l.w) / 2, y: Math.floor(_2 / 4) * s.h + s.h - l.h, w: l.w, h: l.h }, y2 = r(h2 ? g2 ? `${p2}.s` : p2 : a2 * u2 > l.h * 1.1 && t(e2) ? `${e2}.big` : e2), b2 = h2 ? A[p2.split(`/`)[1] ?? ``] ?? null : null;
  return { url: y2, cells: d2 ? 3 : 1, strip: d2, anim: h2, q: g2 ? 0.5 : 1, win: v2, fit: b2, ext: (s.w - l.w) / 2 - 6 };
}
var G = class extends x {
  im = null;
  shift = 0;
  dx = 0;
  constructor(e2, t2, n2, r2, i2, o2) {
    let s2 = W(n2, r2), c2 = r2 / l.h, u2 = r2 * l.w / l.h, d2 = s2.anim ? s2.ext * c2 : 0;
    super(e2, { ...t2, w: s2.strip ? u2 : r2 * 0.6, h: r2 * i2 }, (e3, t3, n3, a2) => {
      let u3 = this.im;
      if (!u3) return;
      let f2 = (d2 + Math.abs(this.dx)) * t3, p2 = document.createElement(`canvas`);
      p2.width = Math.max(1, Math.round(n3 + f2 * 2)), p2.height = Math.max(1, Math.round(a2));
      let m2 = p2.getContext(`2d`);
      if (s2.anim) {
        let e4 = s2.fit ? k(s2.fit, s2.win, i2) : null, r3 = e4?.z ?? 1, o3 = c2 * r3 * t3, d3 = e4 ? s2.win.x + e4.x : s2.win.x - this.shift * l.w, p3 = e4 ? s2.win.y + e4.y : s2.win.y, h3 = s2.ext / r3;
        m2.drawImage(u3, (d3 - h3) * s2.q, p3 * s2.q, (n3 / o3 + h3 * 2) * s2.q, a2 / o3 * s2.q, 0, 0, n3 + f2 * 2, a2);
      } else {
        let e4 = r2 * t3 / u3.height, i3 = u3.width * e4;
        m2.drawImage(u3, f2 + this.shift * (s2.strip ? n3 : i3), 0, i3, r2 * t3);
      }
      m2.globalCompositeOperation = `destination-in`;
      let h2 = m2.createLinearGradient(0, 0, 0, a2);
      h2.addColorStop(0.72, `#000`), h2.addColorStop(0.98, `rgba(0,0,0,0)`), m2.fillStyle = h2, m2.fillRect(0, 0, p2.width, p2.height), e3.save(), o2 && (e3.translate(n3, 0), e3.scale(-1, 1)), e3.shadowColor = `rgba(0,0,0,0.5)`, e3.shadowOffsetY = 6 * t3, e3.shadowBlur = 10 * t3, e3.drawImage(p2, -f2, 0), e3.restore();
    }, d2 + 24), Promise.all([a(s2.url), s2.fit ? Promise.resolve(0) : U(s2.url, s2.cells, s2.anim ? { x: s2.win.x * s2.q, y: s2.win.y * s2.q, w: s2.win.w * s2.q, h: s2.win.h * s2.q } : void 0)]).then(([e3, t3]) => {
      e3 && this.c.active && (this.im = e3, this.shift = t3, s2.strip || (this.lay.w = r2 * e3.width / e3.height, this.dx = t3 * this.lay.w, this.out = d2 + Math.abs(this.dx) + 24, this.root.dirty()), this.update(`${s2.url}|${t3}`));
    });
  }
};
function K(e2, t2, n2) {
  let r2 = t2.icon.lay.w ?? 24, i2 = t2.add(new x(e2, { w: r2, h: r2 }, (e3, t3, r3, i3) => {
    let a3 = (t4, n3) => {
      e3.beginPath(), e3.moveTo(t4, i3 * 0.2), e3.lineTo(t4 + n3, i3 / 2), e3.lineTo(t4, i3 * 0.8), e3.closePath();
    }, o2 = n2 === `auto` ? [() => a3(r3 * 0.08, r3 * 0.44), () => a3(r3 * 0.46, r3 * 0.44)] : [() => a3(r3 * 0.1, r3 * 0.52), () => {
      e3.beginPath(), e3.roundRect(r3 * 0.68, i3 * 0.2, r3 * 0.16, i3 * 0.6, 1.5 * t3);
    }];
    e3.lineJoin = `round`, e3.lineWidth = 2.2 * t3, e3.strokeStyle = f.navy800;
    let s2 = e3.createLinearGradient(0, i3 * 0.2, 0, i3 * 0.8);
    s2.addColorStop(0, f.gold200), s2.addColorStop(1, f.gold400);
    for (let t4 of o2) t4(), e3.stroke(), e3.fillStyle = s2, e3.fill();
  }, 3)), a2 = t2.kids;
  return a2.splice(a2.indexOf(i2), 1), a2.splice(a2.indexOf(t2.icon), 0, i2), t2.icon.shown = false, i2;
}
var q = { stroke: [3.5, `#1d2a48`], shadows: [[2, 0, `#1d2a48`], [3, 6, `rgba(29,42,72,0.3)`]] }, J = class extends x {
  s;
  full = ``;
  wrapW = 0;
  lines = [];
  n = 1 / 0;
  fontOk = false;
  constructor(e2, t2, n2, r2 = ``) {
    let i2 = p() * e2.tz, a2 = Math.max(0, ...(n2.shadows ?? []).map(([e3, t3]) => Math.abs(e3) + t3));
    super(e2, t2, (e3, t3, n3) => this.paintText(e3, n3), Math.ceil((((n2.stroke?.[0] ?? 0) / 2 + a2) * i2 + n2.px * 0.25) / e2.k) + 2), this.s = n2, this.full = r2, S.then(() => {
      this.c.active && (this.fontOk = true, this.root.dirty(), this.sync());
    });
  }
  get text() {
    return this.full;
  }
  set text(e2) {
    e2 !== this.full && (this.full = e2, this.root.dirty());
  }
  setWrap(e2) {
    e2 = Math.max(0, Math.round(e2)), e2 !== this.wrapW && (this.wrapW = e2, this.root.dirty());
  }
  reveal(e2) {
    e2 !== this.n && (this.n = e2, this.sync());
  }
  spacing(e2) {
    e2 !== this.s.spacing && (this.s = { ...this.s, spacing: e2 }, this.root.dirty(), this.sync());
  }
  size(e2) {
    e2 !== this.s.px && (this.s = { ...this.s, px: e2 }, this.root.dirty(), this.sync());
  }
  sp() {
    return (this.s.spacing ?? 0) * this.s.px;
  }
  restyle(e2) {
    this.s = { ...this.s, ...e2 }, this.rev++, this.root.dirty(), this.sync();
  }
  rev = 0;
  sync() {
    this.update(`${this.lines.join(`
`)}|${this.n}|${this.sp()}|${this.fontOk}|${this.rev}`);
  }
  intrinsic() {
    let e2 = this.s, t2 = this.wrapW * this.k, n2 = e2.weight ?? 500, r2 = this.sp(), i2 = this.full ? t2 ? e2.flow === `balance` ? C(this.full, t2, e2.px, n2) : e2.flow === `greedy` ? T(this.full, t2, e2.px, n2) : w(this.full, t2, e2.px, n2) : this.full.split(`
`) : [];
    this.lines = i2, this.sync();
    let a2 = Math.max(0, ...i2.map((t3) => E(t3, e2.px, n2, r2)));
    return [this.wrapW || a2 / this.k, Math.max(1, i2.length) * e2.px * (e2.lh ?? 1.45) / this.k];
  }
  paintText(e2, t2) {
    let n2 = this.s, r2 = n2.weight ?? 500, i2 = n2.px * (n2.lh ?? 1.45), a2 = p() * this.root.tz, o2 = this.sp();
    e2.font = `${n2.italic ? `italic ` : ``}${r2} ${n2.px}px ${d}`, e2.letterSpacing = `${o2}px`, e2.textBaseline = `alphabetic`, e2.lineJoin = `round`;
    let s2 = e2.measureText(`Ấg`), c2 = s2.fontBoundingBoxAscent ?? n2.px * 0.88, l2 = s2.fontBoundingBoxDescent ?? n2.px * 0.25, u2 = n2.shadows ?? [], f2 = u2.length ? document.createElement(`canvas`) : null, m2 = f2 ? Object.assign(f2, { width: e2.canvas.width, height: e2.canvas.height }).getContext(`2d`) : e2;
    f2 && (m2.setTransform(e2.getTransform()), m2.font = e2.font, m2.letterSpacing = `${o2}px`, m2.textBaseline = `alphabetic`, m2.lineJoin = `round`);
    let h2 = this.n;
    if (this.lines.forEach((e3, s3) => {
      let u3 = e3.slice(0, Math.max(0, Math.min(e3.length, h2)));
      if (h2 -= e3.length + 1, !u3) return;
      let d2 = n2.align === `center` ? (t2 - E(e3, n2.px, r2, o2)) / 2 : 0, f3 = s3 * i2 + (i2 - (c2 + l2)) / 2 + c2;
      n2.stroke && (m2.strokeStyle = n2.stroke[1], m2.lineWidth = n2.stroke[0] * a2, m2.strokeText(u3, d2, f3)), m2.fillStyle = n2.color, m2.fillText(u3, d2, f3);
    }), !f2) return;
    e2.save(), e2.setTransform(1, 0, 0, 1, 0, 0);
    let g2 = f2.width + 64;
    for (let [t3, n3, r3] of [...u2].reverse()) e2.shadowColor = r3, e2.shadowOffsetX = g2, e2.shadowOffsetY = t3 * a2, e2.shadowBlur = n3 * a2, e2.drawImage(f2, -g2, 0);
    e2.shadowColor = `transparent`, e2.drawImage(f2, 0, 0), e2.restore();
  }
};
export { N as a, I as c, P as d, L as f, B as i, V as l, q as n, F as o, G as r, z as s, J as t, K as u };
