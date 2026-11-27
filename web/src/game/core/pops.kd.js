// Thiên Kiếp Lục — src/game/core/pops.kd.js
import { t as e } from "./audio.js";
import { n as t } from "../data/artIndex.kd.js";
import { _ as n, d as r, v as i } from "./t.kd.js";
import { f as a } from "./windows.kd.js";
import { h as o } from "../data/reward.kd.js";
import "./assets.kd.js";
import { Z as s, at as c, et as l, i as u, k as d, n as f, r as p, ut as m } from "../ui/node.kd.js";
import { r as h } from "../ui/parts.kd.js";
import { I as g } from "../ui/layout.kd.js";
import { M as _, N as v, S as y, c as b, y as x } from "../ui/pop.kd.js";
import { B as S, t as C, v as w } from "../ui/controls.kd.js";
import { Kt as T, Lt as E } from "../ui/window.kd.js";
import { t as D } from "./art.kd.js";
import { t as O } from "../data/money.kd.js";
import { C as k } from "../ui/social.kd.js";
import { d as A, f as j, s as M, u as N } from "../ui/parts.kd2.js";
var P = () => i.narrow && !i.short, F = (e2) => i.narrow ? e2[1] : e2[0], I = (e2) => N({ k: d(), tz: 1 }, e2), L = (e2) => ({ x: e2.scale.width / 2, y: e2.scale.height / 2, w: 0, h: 0 });
function R(e2, t2, n2, r2 = 0.75) {
  e2.style({ px: t2 }), e2.setWrap(0), e2.t.setWordWrapWidth(null), e2.measure(), e2.mw > n2 + 0.5 && (e2.style({ px: Math.max(t2 * r2, t2 * n2 * 0.97 / e2.mw) }), e2.measure()), e2.mw > n2 + 0.5 && e2.setWrap(n2);
}
function z(e2, t2, n2) {
  let r2 = F(t2.w), i2 = t2.pad.map((e3) => I(F(e3)));
  return S(e2, L(e2), { title: t2.title, icon: t2.icon, width: r2, pad: i2, cloud: false }, (e3, r3, i3, a2) => {
    e3.lay.gap = N(i3, F(t2.gap)), t2.side && t2.side(e3.add(new p(i3, { dir: `row`, justify: `end` })), i3), n2(e3, i3, a2, r3);
  });
}
function B(e2, t2, n2, r2, i2, a2 = l.sub) {
  let o2 = t2.add(new _(e2, {}, { px: A(e2, F(r2)), weight: 700, color: a2, align: `center` }, 1.25, 0, i2));
  return R(o2, A(e2, F(r2)), n2), o2;
}
var V = (e2, t2 = `#e3e8f0`) => new u(e2, { h: Math.max(1, N(e2, 1.5)) }, `kd-rule-${t2}`, { r: 1, fill: t2 });
function H(e2, n2, r2, i2, a2 = `cream`, o2) {
  let c2 = new u(e2, { dir: `row`, align: `center`, gap: i2 * 0.16, h: i2, pad: o2 ? [0, i2 * 0.42, 0, i2 * 0.2] : [0, i2 * 0.42] }, `kd-tag2-${a2}-${Math.round(i2)}`, a2 === `rose` ? { r: i2 * 0.45, fill: [[0, `#ee5a5a`], [1, `#cf3434`]], drop: [[1, 2, m(0.25)]] } : { r: i2 * 0.45, fill: [[0, `#fffbf0`], [1, `#f8e6b8`]], border: [1, `#e9c675`], drop: [[1, 2, m(0.2)]] });
  return o2 && c2.add(new D(e2, { w: i2 * 0.8, h: i2 * 0.8 }, t(o2))), c2.add(new f(e2, {}, { px: r2, weight: 800, color: a2 === `rose` ? `#ffffff` : s.navy900 }, n2)), c2;
}
function U(e2, t2, n2) {
  let r2 = e2.text.replace(/\n/g, ` `).split(` `), i2 = () => e2.fontCtx(), a2 = (t3) => i2().measureText(t3).width / e2.k;
  if (e2.style({ px: t2 }), e2.setWrap(0), e2.t.setWordWrapWidth(null), r2.length < 3 && a2(r2.join(` `)) <= n2) return;
  if (r2.length < 2) {
    e2.setWrap(n2);
    return;
  }
  let o2 = 1, s2 = 1 / 0;
  for (let e3 = 1; e3 < r2.length; e3++) {
    let t3 = Math.max(a2(r2.slice(0, e3).join(` `)), a2(r2.slice(e3).join(` `)));
    t3 < s2 && (s2 = t3, o2 = e3);
  }
  let c2 = [r2.slice(0, o2).join(` `), r2.slice(o2).join(` `)], l2 = n2 * 0.96, u2 = s2 > l2 ? Math.max(0.62, l2 * 0.97 / s2) : 1;
  u2 < 1 && e2.style({ px: t2 * u2 }), e2.text = c2.map((e3) => {
    let t3 = e3;
    for (; a2(t3) > l2 + 1 && t3.includes(` `); ) t3 = `${t3.slice(0, t3.lastIndexOf(` `))}…`.replace(/…(?=.*…)/, ``);
    for (; a2(t3) > l2 + 1 && t3.length > 2; ) t3 = `${t3.slice(0, -2)}…`;
    return t3;
  }).join(`
`);
}
var W = class extends p {
  face;
  onFace;
  curFace;
  tagBox;
  hotBox;
  tagText = ``;
  hotText = ``;
  name;
  ok;
  cnt;
  constructor(t2, n2, r2, i2, a2, o2, c2 = {}) {
    super(t2, { w: n2, h: r2, dir: `col`, align: `center`, shrink: 0 });
    let d2 = N(t2, F([12, 8])), h2 = N(t2, F([3, 3])), g2 = A(t2, F(c2.px ?? [16.5, 10.5])), v2 = Math.ceil(g2 * 2 * 1.18 / t2.k) + N(t2, F([7, 4])), y2 = Math.max(1, Math.min(Math.round(r2 * F(c2.pic ?? [0.735, 0.69])), r2 - h2 - v2));
    this.face = this.add(new u(t2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, `kd-set-${Math.round(d2)}`, { r: d2, fill: `#e8eef7`, border: [1.5, `#d3dcea`], drop: [[2, 3, m(0.12)]] })), this.curFace = this.add(new u(t2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, `kd-set-cur-${Math.round(d2)}`, { r: d2, fill: `#fbe6b3`, border: [1.5, `#f0d595`], drop: [[2, 3, m(0.12)]] })), this.onFace = this.add(new u(t2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, `kd-set-on-${Math.round(d2)}`, { r: d2, fill: `#fce7b4`, border: [N(t2, F([2.5, 2])), `#f2bd6c`], drop: [[2, 4, m(0.16)]] }));
    let b2 = this.add(new p(t2, { abs: { x: h2, y: h2 }, w: n2 - h2 * 2, h: y2, dir: `col`, align: `center`, justify: `end` }));
    if (b2.add(new x(t2, { abs: { x: 0, y: 0 }, w: n2 - h2 * 2, h: y2 }, i2.bg, { focus: i2.focus ?? [0.5, 0.6], r: d2 - h2 })), i2.look && b2.add(new T(t2, {}, i2.look, Math.round(y2 * (i2.heroK ?? 0.92)), 0, void 0, void 0, true)), i2.img) {
      let e2 = Math.min(n2 - h2 * 2, y2) * 0.95;
      b2.add(new D(t2, { abs: { x: (n2 - h2 * 2 - e2) / 2, y: y2 - e2 }, w: e2, h: e2 }, i2.img));
    }
    this.ok = b2.add(new E(t2, `check-mark`, N(t2, F([20, 14])))), this.ok.lay.abs = { r: N(t2, 4), b: N(t2, 4) }, this.cnt = b2.add(new f(t2, {}, { px: A(t2, F([16.5, 11])), weight: 800, color: `#ffffff`, halo: s.navy900 }, ``)), this.cnt.lay.abs = { r: N(t2, F([5, 3])), b: N(t2, F([3, 2])) }, this.tagBox = this.add(new p(t2, { abs: P() ? { r: N(t2, 2), y: N(t2, 0) } : { x: N(t2, 5), y: N(t2, 6) } })), this.hotBox = this.add(new p(t2, { abs: P() ? { x: N(t2, 2), y: N(t2, 0) } : { r: N(t2, 5), y: N(t2, 6) } }));
    let S2 = r2 - y2 - h2, C2 = this.add(new p(t2, { abs: { x: 0, y: y2 + h2 }, w: n2, h: S2, dir: `col`, align: `center`, justify: `center` }));
    this.name = C2.add(new _(t2, {}, { px: g2, weight: 800, color: l.title, align: `center` }, 1.18, 2, a2)), U(this.name, g2, n2 - N(t2, F([12, 6]))), this.onTap(() => {
      e.sfx(`click`, { gain: 0.5 }), o2();
    });
  }
  set(e2, t2, n2, r2 = false, i2 = {}) {
    this.ok.shown = r2, this.cnt.text = r2 ? `` : i2.count ?? ``, this.onFace.shown = e2, this.curFace.shown = t2 && !e2, this.face.shown = !e2 && !t2;
    let a2 = i2.hot ?? ``;
    if (this.tagText === n2 && this.hotText === a2) return;
    this.tagText = n2, this.hotText = a2, this.tagBox.clear(), this.hotBox.clear();
    let o2 = this.root, s2 = A(o2, F([13, 9])), c2 = N(o2, F([20, 17])), l2 = (this.lay.w ?? this.w) - N(o2, F([10, 7])), u2 = a2 ? this.hotBox.add(H(o2, a2, s2, c2, `rose`)) : null;
    if (n2) {
      let e3 = this.tagBox.add(H(o2, n2, s2, c2));
      u2 && (u2.measure(), e3.measure(), u2.mw + e3.mw + N(o2, 4) > l2 && this.hotBox.clear());
      let t3 = Math.min(c2 * 0.42, N(o2, 4)), r3 = l2 - (this.hotBox.kids.length ? this.hotBox.mw + N(o2, 4) : 0);
      e3.lay.pad = [0, t3], v(e3.kids[0], s2, Math.max(1, r3 - 2 * t3), 0.72);
    }
  }
};
function G(t2, n2, r2, i2, a2) {
  let o2 = n2.add(new p(t2, { w: r2, h: i2, shrink: 0 })), s2 = N(t2, F([5, 3]));
  if (o2.add(new u(t2, { abs: { x: 0, y: 0 }, w: r2, h: i2 }, a2.on ? `kd-wish-cell-on` : `kd-wish-cell`, { r: N(t2, F([9, 6])), fill: a2.on ? [[0, `#fff8e2`], [1, `#fbe6b3`]] : [[0, `#ffffff`], [1, `#eaeef8`]], drop: [[2, 3, m(0.16)]] })), a2.art(o2.add(new p(t2, { abs: { x: s2, y: s2 }, w: r2 - s2 * 2, h: i2 - s2 * 2 })), r2 - s2 * 2, i2 - s2 * 2), a2.have) {
    let e2 = o2.add(new E(t2, `check-mark`, N(t2, F([18, 12]))));
    e2.lay.abs = { r: N(t2, 2), b: N(t2, 2) };
  }
  if (a2.tag) {
    let e2 = A(t2, F([12, 8.5])), n3 = N(t2, F([18, 14])), i3 = o2.add(H(t2, a2.tag, e2, n3)), s3 = n3 * 0.42;
    i3.lay.abs = { x: N(t2, 2), y: N(t2, 2) }, v(i3.kids[0], e2, Math.max(1, r2 - N(t2, 4) - 2 * s3), 0.62);
  }
  return a2.tap ? o2.onTap(() => {
    e.sfx(`click`, { gain: 0.5 }), a2.tap();
  }) : a2.tip && k(o2, a2.tip), o2;
}
function K(e2, t2, n2) {
  t2.clear();
  let r2 = N(e2, F([34, 19])), a2 = n2.paper ? N(e2, 15) : 0, o2 = n2.paper ? t2.add(new u(e2, { abs: { x: -a2, y: r2 / 2 }, w: 1, h: 1 }, `kd-info-paper`, { r: N(e2, 14), fill: [[0, `#fffdf7`], [1, `#f8efdc`]], drop: [[3, 8, m(0.22)]] })) : null, c2 = t2.add(new p(e2, { dir: `row`, align: `center`, gap: N(e2, F([10, 5])) }));
  c2.add(H(e2, n2.tag, A(e2, F([20, 10.5])), r2, `cream`, n2.icon)), n2.fresh && c2.add(new M(e2, {}, `gold`, n2.fresh)), t2.add(new p(e2, { h: N(e2, F([8, 6])) }));
  let d2 = A(e2, F([24, 10.5]));
  q(t2.add(new _(e2, {}, n2.paper ? { px: d2, weight: 800, color: l.title } : { px: d2, weight: 800, color: `#ffffff`, halo: s.navy900 }, 1.3, 0, n2.line)), d2, n2.w), t2.add(new p(e2, { h: N(e2, F([10, 6])) }));
  let f2 = n2.cells.length, h2 = N(e2, F([7, 5])), g2 = N(e2, F([n2.cell?.[0] ?? 79, 53])), v2 = N(e2, F([n2.cell?.[1] ?? 82, 53]));
  if (!i.narrow && f2 <= 6) {
    let e3 = Math.max(0.75, Math.min(1, (n2.w - (f2 - 1) * h2) / (f2 * g2)));
    g2 = Math.floor(g2 * e3), v2 = Math.floor(v2 * e3);
  }
  let y2 = Math.max(2, Math.floor((n2.w + h2 + 0.5) / (g2 + h2))), b2 = i.narrow && f2 > 3 ? Math.min(y2, Math.ceil(f2 / 2)) : y2 >= f2 ? f2 : Math.ceil(f2 / Math.ceil(f2 / y2)), x2 = t2.add(new p(e2, { dir: `col`, align: `center`, gap: h2, ...n2.paper ? { w: n2.w } : {} })), S2 = null;
  n2.cells.forEach((t3, n3) => {
    n3 % b2 === 0 && (S2 = x2.add(new p(e2, { dir: `row`, gap: h2 }))), G(e2, S2, g2, v2, t3);
  }), o2 && (t2.measure(), o2.lay.w = Math.max(t2.mw, n2.w) + a2 * 2, o2.lay.h = t2.mh - r2 / 2 + a2);
}
function q(e2, t2, n2) {
  let r2 = e2.text;
  if (R(e2, t2, n2, 0.8), e2.mw <= n2 + 0.5) return;
  e2.style({ px: t2 }), e2.setWrap(0), e2.t.setWordWrapWidth(null);
  let i2 = r2.lastIndexOf(` · `);
  if (i2 > 0) {
    if (e2.text = `${r2.slice(0, i2)}
${r2.slice(i2 + 3)}`, e2.measure(), e2.mw <= n2 + 0.5) return;
    e2.text = r2;
  }
  w(e2, n2);
}
var J = (e2, t2 = [0.3, 0.55]) => Math.round(e2 * F(t2));
function Y(e2, t2, n2, r2) {
  let i2 = J(n2, r2.h), a2 = [];
  t2.add(new x(e2, { abs: { x: 0, y: 0 }, w: n2, h: i2 }, r2.bg, { focus: [0.5, 0.55] }));
  let o2 = r2.art(t2, n2, i2);
  o2 && a2.push(o2);
  let c2 = n2 * F([0.44, 0.47]), l2 = n2 - c2 - N(e2, F([24, 8])), u2 = (e3, t3 = 800) => ({ px: e3, weight: t3, color: `#ffffff`, halo: s.navy900 }), d2 = t2.add(new p(e2, { abs: { x: c2, y: N(e2, F([16, 9])) }, dir: `col`, align: `start` })), f2 = d2.add(new p(e2, { dir: `row`, gap: N(e2, F([8, 4])) })), m2 = A(e2, F([18, 9.8])), h2 = N(e2, F([30, 17.3]));
  f2.add(H(e2, r2.tag, m2, h2, `cream`, r2.icon)), r2.hot && f2.add(H(e2, r2.hot, m2, h2, `rose`)), d2.add(new p(e2, { h: N(e2, F([6, 4])) }));
  let g2 = A(e2, F([39, 16.5])) * F([1.4, 1.15]);
  R(d2.add(new _(e2, {}, u2(g2), 1.2, 0, r2.name)), g2, l2, 0.6);
  let v2 = A(e2, F([17, 9.4]));
  for (let t3 of r2.lines) q(d2.add(new _(e2, {}, u2(v2, 700), 1.3, 0, t3)), v2, l2);
  if (r2.cells?.length) {
    d2.add(new p(e2, { h: N(e2, F([10, 6])) }));
    let t3 = d2.add(new p(e2, { dir: `row`, gap: N(e2, F([6, 6.5])) })), n3 = N(e2, F([77, 46])), i3 = N(e2, F([79, 44]));
    for (let a3 of r2.cells) G(e2, t3, n3, i3, a3);
  }
  return a2;
}
var X = class extends y {
  f = 0;
  constructor(e2, t2, n2 = [`#8bd56c`, `#4caf3c`]) {
    super(e2, t2, (e3, t3, r2, i2) => {
      let a2 = i2 / 2;
      e3.fillStyle = `#d3dae6`, e3.beginPath(), e3.roundRect(0, 0, r2, i2, a2), e3.fill();
      let o2 = r2 * Math.max(0, Math.min(1, this.f));
      if (o2 > 0) {
        let t4 = e3.createLinearGradient(0, 0, 0, i2);
        t4.addColorStop(0, n2[0]), t4.addColorStop(1, n2[1]), e3.fillStyle = t4, e3.beginPath(), e3.roundRect(0, 0, Math.max(o2, i2), i2, a2), e3.fill();
      }
    });
  }
  set(e2) {
    this.f = e2, this.update(`${Math.round(e2 * 400)}`);
  }
}, Z = class extends p {
  art;
  aw;
  ah;
  face;
  sel;
  nm;
  priceN;
  bar;
  barN;
  go;
  gpx = 0;
  groom = 0;
  npx = 0;
  nroom = 0;
  constructor(t2, n2, r2, a2, o2 = `kd-diem`) {
    let s2 = i.narrow, c2 = (e2, n3) => N(t2, s2 ? n3 : e2), d2 = (e2, n3) => A(t2, s2 ? n3 : e2);
    super(t2, { dir: s2 ? `row` : `col`, align: `center`, gap: c2(6, 6), pad: s2 ? [c2(0, 7), c2(0, 6), c2(0, 7), c2(0, 6)] : [c2(12, 0), c2(10, 0), c2(14, 0), c2(10, 0)], w: n2, shrink: 0 });
    let h2 = c2(12, 9);
    this.face = this.add(new u(t2, { abs: { x: 0, y: 0 } }, `kd-card-${Math.round(h2)}`, { r: h2, fill: s2 ? `#f3f5fb` : `#ffffff`, border: [1.5, `#dfe4ee`], drop: [[2, 4, m(0.1)]] })), this.sel = this.add(new u(t2, { abs: { x: 0, y: 0 } }, `kd-card-on-${Math.round(h2)}`, { r: h2, fill: `#fef0cc`, border: [1.5, `#f3d996`], drop: [[2, 4, m(0.1)]] })), this.aw = s2 ? c2(0, 70) : n2 - c2(23, 0), this.ah = s2 ? c2(0, 92) : c2(140, 0);
    let g2 = this.add(new u(t2, { w: this.aw, h: this.ah, shrink: 0 }, `kd-card-art-${Math.round(h2)}`, s2 ? null : { r: c2(10, 0), fill: `#f7f3ec` }));
    this.art = g2.add(new p(t2, { abs: { x: 0, y: 0 }, w: this.aw, h: this.ah }));
    let v2 = this.add(new p(t2, { dir: `col`, align: `center`, gap: c2(5, 3), grow: 1, shrink: 1 })), y2 = s2 ? n2 - this.aw - c2(0, 18) : n2 - c2(20, 0);
    this.npx = d2(18, 12.5), this.nroom = y2, this.nm = v2.add(new _(t2, {}, { px: this.npx, weight: 800, color: l.title, align: `center` }, 1.2, 0));
    let b2 = v2.add(new p(t2, { dir: `row`, align: `center`, justify: `center`, gap: c2(6, 4) }));
    b2.add(new E(t2, o2, c2(20, 14))), this.priceN = b2.add(new f(t2, {}, { px: d2(18, 12.5), weight: 800, color: l.value }));
    let x2 = s2 ? Math.min(y2, c2(0, 78)) : y2, S2 = c2(15, 6.5), w2 = v2.add(new p(t2, { w: x2, h: S2, shrink: 0 }));
    this.bar = w2.add(new X(t2, { abs: { x: 0, y: 0 }, w: x2, h: S2 })), this.barN = (s2 ? v2 : w2).add(new f(t2, s2 ? {} : { abs: { x: 0, y: 0 }, w: x2, h: S2 }, { px: d2(12.5, 9), weight: 800, color: l.title, align: `center` }));
    let T2 = s2 ? Math.min(y2, c2(0, 88)) : y2;
    this.gpx = d2(17, 10.5), this.groom = T2 - c2(14, 8), this.go = v2.add(new C(t2, { h: c2(41, 23) }, { variant: `green`, text: ` `, dims: { w: T2, pad: [0, c2(6, 3)] }, px: this.gpx }, () => a2())), this.onTap(() => {
      e.sfx(`click`, { gain: 0.5 }), r2();
    });
  }
  fill(e2) {
    let t2 = i.narrow, a2 = !e2.have && e2.pts >= e2.cost;
    this.sel.shown = e2.on && t2, this.face.shown = !this.sel.shown, this.nm.text = e2.name, this.priceN.text = r(e2.cost), this.priceN.style({ color: e2.have || e2.pts >= e2.cost ? l.value : l.down }), R(this.nm, this.npx, this.nroom), this.bar.set(e2.have ? 1 : e2.cost ? Math.min(1, e2.pts / e2.cost) : 0), this.barN.text = `${r(Math.min(e2.pts, e2.cost))}/${r(e2.cost)}`;
    let o2 = !e2.have && !a2;
    this.bar.c.setVisible(o2), this.barN.c.setVisible(o2), this.go.set({ variant: e2.have ? `line` : a2 && !e2.why ? `green` : `grey`, text: e2.have ? n(`ui.kd.owned`) : a2 ? `${n(`ui.vt.sparkBtn`)} · ${r(e2.cost)}` : n(`ui.kd.lackPts`, { n: r(e2.cost - e2.pts) }), disabled: e2.have || !a2 || !!e2.why, reason: e2.why || (e2.have ? `` : n(`ui.kd.needPts`, { n: e2.cost })), busy: e2.busy });
    let s2 = this.go.label;
    s2.style({ px: this.gpx });
    let c2 = j(s2);
    c2 > this.groom && s2.style({ px: Math.max(this.gpx * 0.75, this.gpx * this.groom / c2) });
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of [this.face, this.sel]) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
};
function Q(e2, t2) {
  let n2 = null;
  z(e2, { title: t2.title, icon: t2.glyph ?? `kd-diem`, w: [784, 359], gap: [10, 8], pad: [[12, 9], [18, 12], [12, 10], [18, 12]], side: (e3, r2) => {
    let a2 = i.narrow, o2 = e3.add(new u(r2, { dir: `row`, align: `center`, gap: N(r2, F([7, 4])), h: N(r2, F([33, 20])), pad: [0, N(r2, F([14, 8]))], shrink: 0 }, `kd-pts-pill-${a2 ? `m` : `d`}`, a2 ? { r: 999, fill: [[0, `#5e6480`], [1, `#474c66`]], drop: [[1, 2, m(0.2)]] } : { r: 999, fill: [[0, `#ffeaa6`], [1, `#fbd46f`]], border: [1, `#f0c25a`], drop: [[2, 3, m(0.16)]] }));
    o2.add(new E(r2, t2.glyph ?? `kd-diem`, N(r2, F([22, 14])))), n2 = o2.add(new f(r2, {}, { px: A(r2, F([17, 11])), weight: 800, color: a2 ? `#ffffff` : s.navy900 }, t2.pts()));
  } }, (e3, r2, a2) => {
    B(r2, e3, a2, [16, 11.5], t2.sub);
    let o2 = i.narrow, s2 = o2 ? 2 : t2.n > 6 ? 4 : t2.n > 4 ? 3 : Math.max(1, t2.n), c2 = N(r2, F([6, 6])), l2 = o2 ? Math.floor((a2 - c2) / 2) : Math.min(N(r2, 188), Math.floor((a2 - c2 * (s2 - 1)) / s2)), u2 = e3.add(new p(r2, { dir: `col`, align: `center`, gap: N(r2, F([8, 7])), pad: [N(r2, F([4, 2])), 0, 0, 0] })), d2 = t2.cards(r2, l2);
    for (let e4 = 0; e4 < d2.length; e4 += s2) {
      let t3 = u2.add(new p(r2, { dir: `row`, gap: c2, align: `stretch` }));
      for (let n3 of d2.slice(e4, e4 + s2)) t3.add(n3);
    }
    t2.foot(e3, r2, a2);
    let f2 = () => {
      n2 && (n2.text = t2.pts()), t2.paint(), r2.dirty();
    };
    f2(), e3.c.once(`destroy`, g(f2));
  });
}
function $(e2, t2) {
  let s2 = 1;
  z(e2, { title: n(`ui.kd.buyTitle`, { name: t2.title }), icon: t2.icon, w: [589, 338], gap: [14, 8], pad: [[18, 10], [22, 10], [12, 8], [25, 12]] }, (e3, c2, d2, m2) => {
    let g2 = i.narrow, v2 = (e4, t3) => N(c2, g2 ? t3 : e4), y2 = (e4, t3) => A(c2, g2 ? t3 : e4), x2 = e3.add(new p(c2, { dir: `row`, align: `start`, gap: v2(30, 12) })), S2 = v2(173, 107), w2 = v2(193, 114);
    x2.add(new u(c2, { w: S2, h: w2, dir: `row`, align: `center`, justify: `center`, shrink: 0, pad: v2(8, 4) }, `kd-buy-art-${g2 ? `m` : `d`}`, g2 ? { r: v2(0, 10), fill: [[0, `#d3e1f5`], [1, `#b7cbec`]] } : { r: v2(14, 0), fill: [[0, `#ffefc6`], [1, `#fde3a6`]] })).add(new h(c2, Math.min(S2, w2) * 1.05, t2.icon));
    let T2 = d2 - S2 - v2(30, 12), D2 = x2.add(new p(c2, { dir: `col`, align: `stretch`, gap: v2(10, 6), w: T2 })), k2 = y2(17, 12), j2 = (e4, t3, n2) => {
      let r2 = D2.add(new p(c2, { dir: `row`, align: `center`, gap: v2(9, 0) }));
      g2 || r2.add(new u(c2, { w: v2(10, 0), h: v2(10, 0), shrink: 0 }, `kd-dot`, { r: 999, fill: `#97a5bf` })), n2 && !g2 && r2.add(new E(c2, n2, v2(24, 0))), R(r2.add(new _(c2, { shrink: 1 }, { px: k2, weight: 700, color: t3 }, 1.2, 0, e4)), k2, T2 - (g2 ? 0 : v2(19 + (n2 ? 33 : 0), 0)));
    };
    j2(n(`ui.kd.buyEach`, { n: r(t2.price), unit: t2.unit }), l.body, O.khoa), j2(n(`ui.kd.buyWeek`, { left: t2.left, max: t2.limit }), t2.left > 0 ? l.title : l.down);
    let M2 = D2.add(new p(c2, { dir: `row`, align: `center`, gap: v2(0, 1), pad: [v2(4, 2), 0, 0, 0], w: T2 })), P2 = v2(40, 25), F2 = (e4, t3) => M2.add(new C(c2, { h: P2 }, { variant: `line`, text: e4, dims: { w: v2(52, 30) }, px: y2(22, 15) }, t3)), I2 = F2(`−`, () => X2(s2 - 1)), L2 = Math.min(v2(93, 56), T2 - 2 * v2(52, 30) - v2(16, 7) - v2(40, 24)), z2 = M2.add(new u(c2, { grow: 1, shrink: 1, minW: v2(24, 18), h: P2 - v2(4, 0), dir: `row`, align: `center`, justify: `center` }, `kd-qty-${g2 ? `m` : `d`}`, g2 ? { r: v2(0, 6), fill: `#fff6d2`, border: [1, `#efdca0`] } : { r: v2(8, 0), fill: `#ffffff`, border: [1.5, `#dde3ed`] })).add(new f(c2, {}, { px: y2(21, 14), weight: 800, color: l.title }, `1`)), B2 = F2(`+`, () => X2(s2 + 1));
    M2.add(new p(c2, { w: v2(16, 7) }));
    let H2 = M2.add(new C(c2, { h: v2(33, 25) }, { variant: `line`, text: n(`ui.kit.max`), dims: { w: L2 }, px: y2(16, 11) }, () => X2(Y2())));
    g2 || e3.add(V(c2));
    let U2 = e3.add(new p(c2, { dir: `row`, align: `center`, justify: `center`, gap: v2(10, 6) }));
    U2.add(new f(c2, {}, { px: y2(18, 12.5), weight: 800, color: l.sub }, `${n(`ui.kit.total`)}:`)), U2.add(new E(c2, O.khoa, v2(26, 16)));
    let W2 = U2.add(new f(c2, {}, { px: y2(18, 12.5), weight: 800, color: l.value })), G2 = e3.add(new _(c2, {}, { px: y2(14, 10.5), weight: 700, color: l.down, align: `center` }, 1.3, 0, ``)), K2 = m2.add(new p(c2, { dir: `row`, justify: `center`, grow: 1 })).add(new C(c2, { h: v2(53, 39) }, { variant: `gold`, text: ` `, dims: { w: Math.min(v2(281, 200), d2) }, px: y2(22, 16) }, () => {
      J2() ? (b(), a(`welfare`, true)) : t2.onBuy(s2);
    })), q2 = () => o.wallet.khoa, J2 = () => q2() < t2.price * s2, Y2 = () => Math.max(1, t2.left), X2 = (e4) => {
      s2 = Math.max(1, Math.min(Y2(), e4)), Z2();
    }, Z2 = () => {
      z2.text = r(s2), W2.text = `${r(t2.price * s2)} ${n(`ui.money.khoa`)}`, W2.style({ color: J2() ? l.down : l.value }), G2.text = J2() ? n(`ui.why.need`, { item: n(`ui.money.khoa`), n: r(t2.price * s2), have: r(q2()) }) : ``, G2.shown = J2(), G2.setWrap(d2), I2.set({ disabled: s2 <= 1, reason: `` }), B2.set({ disabled: s2 >= Y2(), reason: n(`ui.kit.maxCap`, { n: Y2() }) }), H2.set({ disabled: s2 >= Y2(), reason: n(`ui.kit.maxCap`, { n: Y2() }) }), K2.set({ text: o.walletLoaded ? J2() ? n(`ui.win.welfare`) : n(`ui.kd.buyN`, { n: s2, unit: t2.unit }) : n(`ui.kit.loading`), disabled: !o.walletLoaded, reason: n(`ui.kit.loading`) }), c2.dirty();
    };
    Z2();
  });
}
function ee(e2, t2, n2, a2, o2, d2, g2) {
  let v2 = i.narrow, y2 = (e3, n3) => N(t2, v2 ? n3 : e3), b2 = (e3, n3) => A(t2, v2 ? n3 : e3);
  if (e2.lay.gap = y2(6, 4), d2) {
    let i2 = b2(15, 11.5), a3 = (e3) => {
      let n3 = e3.add(new p(t2, { dir: `row`, align: `center` }));
      n3.add(new f(t2, {}, { px: i2, weight: 800, color: c(d2.done, d2.max, false) }, r(d2.done))), n3.add(new f(t2, {}, { px: i2, weight: 700, color: l.sub }, `/${r(d2.max)}`));
    };
    if (v2) {
      R(e2.add(new _(t2, {}, { px: i2, weight: 800, color: l.title }, 1.25, 0, d2.text)), i2, n2);
      let r2 = e2.add(new p(t2, { dir: `row`, align: `center`, gap: y2(0, 10) }));
      r2.add(new X(t2, { h: y2(0, 7), grow: 1 }, [`#3bc27a`, `#1f9a58`])).set(d2.done / Math.max(1, d2.max)), a3(r2);
    } else {
      let r2 = e2.add(new p(t2, { dir: `row`, align: `center`, gap: y2(14, 0), pad: [y2(2, 0), y2(8, 0), y2(6, 0), y2(10, 0)] }));
      R(r2.add(new _(t2, { shrink: 1 }, { px: i2, weight: 800, color: l.title }, 1.25, 0, d2.text)), i2, n2 - y2(260, 0)), r2.add(new X(t2, { h: y2(11, 0), grow: 1, minW: y2(120, 0) }, [`#3bc27a`, `#1f9a58`])).set(d2.done / Math.max(1, d2.max)), a3(r2), e2.add(V(t2));
    }
  }
  let x2 = null;
  a2.forEach((r2) => {
    let i2 = !!r2.gold;
    if (g2 && i2 !== x2) {
      let n3 = b2(17, 11.5);
      e2.add(new p(t2, { dir: `row`, pad: [y2(4, 3), 0, y2(2, 1), 0] })).add(new u(t2, { dir: `row`, align: `center`, h: y2(28, 18), pad: [0, y2(14, 8)], ...v2 ? { grow: 1 } : {} }, `kd-grp-${v2 ? `m` : `d`}`, { r: y2(9, 5), fill: [[0, `#ffe7a3`], [1, `#fcd36f`]], ...v2 ? {} : { drop: [[1, 2, m(0.14)]] } })).add(new f(t2, {}, { px: n3, weight: 800, color: s.navy900 }, g2[+!i2]));
    }
    x2 = i2;
    let a3 = e2.add(new p(t2, { dir: `row`, align: `center`, gap: y2(18, 8), pad: [0, y2(10, 4), 0, y2(10, 4)] })), o3 = y2(56, 34), c2 = y2(34, 21), d3 = a3.add(new u(t2, { w: o3, h: c2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `kd-oicon-${v2 ? `m` : `d`}`, { r: y2(7, 5), fill: [[0, `#eef2f8`], [1, `#dfe5ee`]] }));
    r2.icon && d3.add(new h(t2, Math.round(c2 * 0.9), r2.icon));
    let S3 = b2(17, 11.5);
    a3.add(new _(t2, { shrink: 1, grow: 1 }, { px: S3, weight: 700, color: l.title }, 1.2, 2, r2.name)).setWrap(n2 - o3 - y2(108, 68)), a3.add(new f(t2, { shrink: 0 }, { px: b2(18, 12), weight: 800, color: l.title }, r2.pct));
  });
  let S2 = e2.add(new u(t2, { dir: `row`, align: `center`, justify: `center`, minH: y2(33, 22), pad: [y2(4, 3), y2(14, 8)] }, `kd-onote-${v2 ? `m` : `d`}`, { r: 999, fill: `#e3e6ec` }));
  S2.lay.pad = [y2(4, 3), y2(14, 8), y2(4, 3), y2(14, 8)], R(S2.add(new _(t2, {}, { px: b2(14, 9.5), weight: 700, color: l.body, align: `center` }, 1.3, 0, o2)), b2(14, 9.5), n2 - y2(28, 16), 0.6);
}
export { $ as a, K as c, Y as d, V as f, H as h, R as i, ee as l, B as m, W as n, G as o, Q as p, F as r, z as s, Z as t, J as u };
