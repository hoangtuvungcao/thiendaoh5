// Thiên Kiếp Lục — src/game/ui/haloStage.js
import { rn as e, tn as t } from "../data/nguyenThan.js";
import { n, o as r } from "../data/artIndex.js";
import { v as i } from "../core/i18nTranslator.js";
import { d as a, v as o } from "../core/responsiveUiScaler.js";
import "../data/shared.js";
import "../core/assets.js";
import { P as s, Q as c, R as l, U as u, i as d, r as f, rt as p, tt as m, ut as h } from "./canvasFlexLayoutNode.js";
import { M as g, S as _ } from "./pop.js";
import { i as v, y } from "../data/cultivationFormulasCatalog.js";
var b = { canhGioi: [`#8fcdfb`, `#c4b6f6`], congPhap: [`#f5cf7a`, `#f7e3b0`], matTich: [`#c9a6ef`, `#b9c4f4`], kinhMach: [`#8fe3c2`, `#a9dcf5`], luyenThe: [`#f6bf7c`, `#f6dcae`], nguyenThan: [`#f7d878`, `#f2c2dd`], linhCan: [`#9fd8a8`, `#c9e8b5`], daoVuc: [`#9fd8a8`, `#c9e8b5`], loiKiep: [`#a9b8f7`, `#cddcff`], tinhTu: [`#aaa6ef`, `#c5d8f8`], daoQua: [`#f4bf96`, `#f5ddb0`], lock: [`#c3ccda`, `#dfe5ee`] };
function x(n2, r2) {
  if ((n2 === `linhCan` || n2 === `daoVuc`) && r2) {
    let n3 = e[r2]?.color ?? t[r2]?.color;
    if (n3) return [n3, C(n3, 0.45)];
  }
  return b[n2];
}
function S(e2, t2, n2) {
  let r2 = parseInt(e2.slice(1, 7), 16), i2 = parseInt(t2.slice(1, 7), 16), a2 = (e3) => Math.round((r2 >> e3 & 255) * (1 - n2) + (i2 >> e3 & 255) * n2).toString(16).padStart(2, `0`);
  return `#${a2(16)}${a2(8)}${a2(0)}`;
}
function C(e2, t2) {
  let n2 = parseInt(e2.slice(1, 7), 16), r2 = (e3) => Math.round((n2 >> e3 & 255) * (1 - t2) + 255 * t2).toString(16).padStart(2, `0`);
  return `#${r2(16)}${r2(8)}${r2(0)}`;
}
var w = (e2) => typeof e2 == `string` ? [e2, e2] : e2;
function T(e2, t2, n2, r2, i2, a2 = 1) {
  if (r2 <= 0) return;
  let [o2, s2] = w(i2), c2 = e2.createRadialGradient(t2, n2, 0, t2, n2, r2);
  c2.addColorStop(0, h(o2, 0.82 * a2)), c2.addColorStop(0.4, h(o2, 0.66 * a2)), c2.addColorStop(0.66, h(s2, 0.42 * a2)), c2.addColorStop(0.84, h(s2, 0.16 * a2)), c2.addColorStop(0.97, h(s2, 0)), e2.save(), e2.fillStyle = c2, e2.beginPath(), e2.arc(t2, n2, r2, 0, Math.PI * 2), e2.fill(), e2.restore();
}
var E = 0.62, D = { canhGioi: `nui`, congPhap: `nui`, matTich: `may`, kinhMach: `may`, luyenThe: `nui`, nguyenThan: `may`, linhCan: `may`, daoVuc: `nui`, loiKiep: `may`, tinhTu: `may`, daoQua: `nui`, lock: `nui` }, O = (e2) => {
  let t2 = `art/tl-ink-${D[e2]}`;
  return r(t2) ? t2 : null;
}, k = 0.9;
function A(e2) {
  return { tint: S(w(e2)[0], c.navy800, 0.32), a: k, fade: i.narrow ? [0.1, 0.42, 0.1, 0.22] : [0.12, 0.42, 0.2, 0.05] };
}
function j(e2, t2) {
  let n2 = (t3, n3, r3) => T(t3, n3 / 2, r3 / 2, Math.min(n3, r3) * E, e2), r2 = t2 ? O(t2) : null;
  return r2 ? { url: r2, fx: 0.5, fy: 1, ink: A(e2), fade: [0, 0, 0, 0], filter: `halo:${w(e2).join(`,`)}`, veil: n2 } : { fade: [0, 0, 0, 0], filter: `halo:${w(e2).join(`,`)}`, veil: n2 };
}
var M = class extends _ {
  tone;
  inkK;
  n = 0;
  wait = new v(() => {
    this.n++, this.update(`${this.inkSig()}|${this.n}`);
  }, () => this.c.active);
  constructor(e2, t2, r2) {
    super(e2, { abs: { x: 0, y: 0 }, w: 1, h: 1 }, (e3, t3, r3, i2) => {
      let a2 = this.inkK ? this.wait.get(n(this.inkK)) : null;
      a2 && y(e3, a2, r3, i2, 0.5, 1, A(this.tone));
    }), this.tone = r2, this.inkK = O(t2), i.touch && (this.maxRasterK = 1.5);
  }
  inkSig() {
    return `${this.lay.w}x${this.lay.h}|${w(this.tone).join(`,`)}|${i.narrow}`;
  }
  box(e2, t2, n2, r2) {
    return this.lay.w = Math.max(1, Math.round(n2)), this.lay.h = Math.max(1, Math.round(r2)), this.lay.abs = { x: Math.round(e2), y: Math.round(t2) }, this.measure(), this.update(this.inkSig()), this;
  }
}, N = (e2) => e2 * (i.narrow ? 1.3 : 1.45), P = class extends _ {
  tone;
  constructor(e2, t2) {
    super(e2, { abs: { x: 0, y: 0 }, w: 1, h: 1 }, (e3, t3, n2, r2) => T(e3, n2 / 2, r2 / 2, Math.min(n2, r2) / 2, this.tone)), this.tone = t2, i.touch && (this.maxRasterK = 1.5);
  }
  at(e2, t2, n2) {
    let r2 = Math.max(1, Math.round(n2));
    return this.lay.w = this.lay.h = r2, this.lay.abs = { x: Math.round(e2 - r2 / 2), y: Math.round(t2 - r2 / 2) }, this.measure(), this.update(`${r2}|${w(this.tone).join(`,`)}`), this;
  }
  set(e2) {
    return this.tone = e2, this.update(`${this.lay.w}|${w(e2).join(`,`)}`), this;
  }
}, F = (e2, t2) => l(t2, e2) ?? t2 * u() * e2.tz / (o() * a()) * s(t2);
function I(e2, t2, n2 = `center`) {
  let r2 = new f(e2, { abs: { x: 0, y: 0 }, dir: `col`, align: n2, gap: 0 });
  for (let n3 of t2) n3.text && r2.add(new g(e2, {}, { px: F(e2, n3.px), weight: n3.weight ?? 800, color: n3.color ?? m.title }, 1.2, 0, n3.text));
  return r2;
}
function L(e2, t2, n2, r2, i2, a2 = `gold`) {
  let o2 = new f(e2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: i2 }), s2 = a2 === `gold` ? [[0, `#ffe27a`], [0.55, `#f8c232`], [1, `#e8a417`]] : [[0, `#8be06b`], [0.55, `#3fb83c`], [1, `#23912f`]];
  for (let i3 = 0; i3 < n2; i3++) {
    let n3 = i3 < t2;
    o2.add(new d(e2, { w: r2, h: r2 }, `halo-pip-${n3 ? a2 : `off`}-${Math.round(r2)}`, { r: p.pill, fill: n3 ? s2 : [[0, `#ffffff`], [1, `#eef2f8`]], border: [Math.max(1, r2 * 0.07), n3 ? a2 === `gold` ? `#c98a12` : `#1d7a2a` : `#b9c3d2`], drop: [[1, Math.max(2, r2 * 0.12), `rgba(22, 44, 86, 0.14)`]] }));
  }
  return o2;
}
export { I as a, L as c, j as i, T as l, P as n, N as o, M as r, x as s, b as t };
