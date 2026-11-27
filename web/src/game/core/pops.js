// Thiên Kiếp Lục — src/game/core/pops.js
import { v as e } from "../network/track.js";
import { _ as t, d as n, v as r } from "./i18nTranslator.js";
import { d as i } from "./windowManagerStore.js";
import { qo as a } from "../network/net.js";
import { M as o, Q as s, dt as c, i as l, n as u, ot as d, r as f, tt as p } from "../ui/canvasFlexLayoutNode.js";
import { r as m } from "../ui/parts.js";
import { I as h } from "../ui/layout.js";
import { M as g, S as _, c as v, t as y, y as b } from "../ui/pop.js";
import { O as x, T as S, t as C } from "../ui/canvasButtonsAndInputs.js";
import { Jt as w, zt as T } from "../ui/window.js";
import { t as E } from "./art.js";
import { t as D } from "../data/money.js";
import { d as O, f as k, u as A } from "../ui/parts.v3.js";
var j = () => r.narrow && !r.short, M = (e2) => r.narrow ? e2[1] : e2[0], N = (e2) => A({ k: o(), tz: 1 }, e2), P = (e2) => ({ x: e2.scale.width / 2, y: e2.scale.height / 2, w: 0, h: 0 });
function F(e2, t2, n2, r2 = 0.75) {
  e2.style({ px: t2 }), e2.setWrap(0), e2.t.setWordWrapWidth(null), e2.measure(), e2.mw > n2 + 0.5 && (e2.style({ px: Math.max(t2 * r2, t2 * n2 * 0.97 / e2.mw) }), e2.measure()), e2.mw > n2 + 0.5 && e2.setWrap(n2);
}
var I = [[0, `#3d64a3`], [1, `#2c507d`]];
function L(e2, t2, n2) {
  let r2 = t2.band ? M(t2.band) : 0, i2 = N(M(t2.rad)), a2 = M(t2.x[0]), o2 = t2.left ? M([+t2.left[0], +t2.left[1]]) === 1 : false, c2 = r2 ? 4 : 0, u2 = t2.pad.map((e3) => M(e3)), d2 = r2 ? { key: `kd-box-b${Math.round(i2)}`, spec: { r: i2, fill: I, drop: y.drop } } : { key: `kd-box-${Math.round(i2)}`, spec: { r: i2, fill: `#ffffff`, drop: y.drop } };
  return x(e2, P(e2), (s2, d3, m2) => {
    let h2 = Math.min(A(m2, M(t2.w)), S(e2, M(t2.w) + 4)) - A(m2, u2[1] + u2[3] + 2 * c2), _2 = (r2 ? s2.add(new l(m2, { dir: `col`, align: `stretch`, pad: u2.map((e3) => A(m2, e3)) }, `kd-paper-${Math.round(i2)}`, { r: i2 * 0.7, fill: `#ffffff` })) : s2).add(new f(m2, { dir: `col`, align: `stretch`, gap: A(m2, M(t2.gap)), w: h2 }));
    if (!r2) {
      let e3 = o2 ? A(m2, Math.max(0, a2 + M(t2.x[1]) - u2[1] + 6)) : 0, n3 = A(m2, M([40, 10])), r3 = _2.add(new f(m2, { dir: `row`, align: `center`, justify: o2 ? `start` : `center`, gap: n3, pad: [0, e3, 0, 0] })), i3 = r3.add(new g(m2, { shrink: 0 }, { px: O(m2, M(t2.tpx)), weight: 800, color: p.title }, 1.2, 0, t2.title));
      t2.side?.(r3, m2);
      let s3 = r3.kids.slice(1).reduce((e4, t3) => (t3.measure(), e4 + t3.mw + n3), 0);
      F(i3, O(m2, M(t2.tpx)), h2 - e3 - s3, 0.68);
    }
    n2(_2, m2, h2, d3);
  }, { width: M(t2.w) + 4, fit: true, place: `center`, cloud: false, face: d2, closeDisc: N(a2), pad: (r2 ? [0, c2, c2, c2] : u2).map(N), closeAt: { r: N(M(t2.x[1])), y: N(r2 ? (r2 - a2) / 2 : M(t2.x[2])) }, head: r2 ? (n3, i3) => {
    let l2 = M(t2.x[1]) + a2 + 8;
    F(n3.add(new f(i3, { dir: `row`, align: `center`, justify: o2 ? `start` : `center`, h: A(i3, r2), pad: [0, A(i3, l2), 0, A(i3, o2 ? u2[3] + c2 : l2)] })).add(new g(i3, { shrink: 1 }, { px: O(i3, M(t2.tpx)), weight: 800, color: `#ffffff`, halo: s.navy900, stroke: 2 }, 1.2, 0, t2.title)), O(i3, M(t2.tpx)), Math.min(A(i3, M(t2.w)), S(e2, M(t2.w) + 4)) - A(i3, l2 + (o2 ? u2[3] + c2 : l2)));
  } : void 0 });
}
function R(e2, t2, n2, r2, i2, a2 = p.sub) {
  let o2 = t2.add(new g(e2, {}, { px: O(e2, M(r2)), weight: 700, color: a2, align: `center` }, 1.25, 0, i2));
  return F(o2, O(e2, M(r2)), n2), o2;
}
var z = (e2, t2 = `#e3e8f0`) => new l(e2, { h: Math.max(1, A(e2, 1.5)) }, `kd-rule-${t2}`, { r: 1, fill: t2 });
function B(e2, t2, n2, r2, i2 = `cream`) {
  let a2 = new l(e2, { dir: `row`, align: `center`, h: r2, pad: [0, r2 * 0.42] }, `kd-tag2-${i2}-${Math.round(r2)}`, i2 === `rose` ? { r: r2 * 0.45, fill: [[0, `#ee5a5a`], [1, `#cf3434`]], drop: [[1, 2, c(0.25)]] } : { r: r2 * 0.45, fill: [[0, `#fffbf0`], [1, `#f8e6b8`]], border: [1, `#e9c675`], drop: [[1, 2, c(0.2)]] });
  return a2.add(new u(e2, {}, { px: n2, weight: 800, color: i2 === `rose` ? `#ffffff` : s.navy900 }, t2)), a2;
}
function V(e2, t2, n2) {
  let r2 = e2.text.replace(/\n/g, ` `).split(` `), i2 = () => e2.fontCtx(), a2 = (t3) => i2().measureText(t3).width / e2.k;
  if (e2.style({ px: t2 }), e2.setWrap(0), e2.t.setWordWrapWidth(null), r2.length < 3 && a2(r2.join(` `)) <= n2) return;
  let o2 = 1, s2 = 1 / 0;
  for (let e3 = 1; e3 < r2.length; e3++) {
    let t3 = Math.max(a2(r2.slice(0, e3).join(` `)), a2(r2.slice(e3).join(` `)));
    t3 < s2 && (s2 = t3, o2 = e3);
  }
  e2.text = `${r2.slice(0, o2).join(` `)}
${r2.slice(o2).join(` `)}`, s2 > n2 && e2.style({ px: Math.max(t2 * 0.75, t2 * n2 / s2) });
}
var H = class extends f {
  face;
  onFace;
  curFace;
  tagBox;
  name;
  ok;
  constructor(t2, n2, r2, i2, a2, o2) {
    super(t2, { w: n2, h: r2, dir: `col`, align: `center`, shrink: 0 });
    let s2 = A(t2, M([12, 8])), u2 = A(t2, M([3, 3])), d2 = Math.round(r2 * M([0.735, 0.69]));
    this.face = this.add(new l(t2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, `kd-set-${Math.round(s2)}`, { r: s2, fill: `#e8eef7`, border: [1.5, `#d3dcea`], drop: [[2, 3, c(0.12)]] })), this.curFace = this.add(new l(t2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, `kd-set-cur-${Math.round(s2)}`, { r: s2, fill: `#fbe6b3`, border: [1.5, `#f0d595`], drop: [[2, 3, c(0.12)]] })), this.onFace = this.add(new l(t2, { abs: { x: 0, y: 0 }, w: n2, h: r2 }, `kd-set-on-${Math.round(s2)}`, { r: s2, fill: `#fce7b4`, border: [A(t2, M([2.5, 2])), `#f2bd6c`], drop: [[2, 4, c(0.16)]] }));
    let m2 = this.add(new f(t2, { abs: { x: u2, y: u2 }, w: n2 - u2 * 2, h: d2, dir: `col`, align: `center`, justify: `end` }));
    if (m2.add(new b(t2, { abs: { x: 0, y: 0 }, w: n2 - u2 * 2, h: d2 }, i2.bg, { focus: i2.focus ?? [0.5, 0.6], r: s2 - u2 })), i2.look && m2.add(new w(t2, {}, i2.look, Math.round(d2 * (i2.heroK ?? 0.92)), 0, void 0, void 0, true)), i2.img) {
      let e2 = Math.min(n2 - u2 * 2, d2) * 0.95;
      m2.add(new E(t2, { abs: { x: (n2 - u2 * 2 - e2) / 2, y: d2 - e2 }, w: e2, h: e2 }, i2.img));
    }
    this.ok = m2.add(new T(t2, `check-mark`, A(t2, M([20, 14])))), this.ok.lay.abs = { r: A(t2, 4), b: A(t2, 4) }, this.tagBox = this.add(new f(t2, { abs: j() ? { r: A(t2, 2), y: A(t2, 0) } : { x: A(t2, 5), y: A(t2, 6) } }));
    let h2 = r2 - d2 - u2, _2 = this.add(new f(t2, { abs: { x: 0, y: d2 + u2 }, w: n2, h: h2, dir: `col`, align: `center`, justify: `center` })), v2 = O(t2, M([16.5, 10.5]));
    this.name = _2.add(new g(t2, {}, { px: v2, weight: 800, color: p.title, align: `center` }, 1.18, 2, a2)), V(this.name, v2, n2 - A(t2, M([12, 6]))), this.onTap(() => {
      e.sfx(`click`, { gain: 0.5 }), o2();
    });
  }
  set(e2, t2, n2, r2 = false) {
    this.ok.shown = r2, this.onFace.shown = e2, this.curFace.shown = t2 && !e2, this.face.shown = !e2 && !t2, this.tagBox.clear(), n2 && this.tagBox.add(B(this.root, n2, O(this.root, M([13, 9])), A(this.root, M([20, 17]))));
  }
}, U = class extends _ {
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
}, W = class extends f {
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
  constructor(t2, n2, i2, a2, o2 = `kd-diem`) {
    let s2 = r.narrow, d2 = (e2, n3) => A(t2, s2 ? n3 : e2), m2 = (e2, n3) => O(t2, s2 ? n3 : e2);
    super(t2, { dir: s2 ? `row` : `col`, align: `center`, gap: d2(6, 6), pad: s2 ? [d2(0, 7), d2(0, 6), d2(0, 7), d2(0, 6)] : [d2(12, 0), d2(10, 0), d2(14, 0), d2(10, 0)], w: n2, shrink: 0 });
    let h2 = d2(12, 9);
    this.face = this.add(new l(t2, { abs: { x: 0, y: 0 } }, `kd-card-${Math.round(h2)}`, { r: h2, fill: s2 ? `#f3f5fb` : `#ffffff`, border: [1.5, `#dfe4ee`], drop: [[2, 4, c(0.1)]] })), this.sel = this.add(new l(t2, { abs: { x: 0, y: 0 } }, `kd-card-on-${Math.round(h2)}`, { r: h2, fill: `#fef0cc`, border: [1.5, `#f3d996`], drop: [[2, 4, c(0.1)]] })), this.aw = s2 ? d2(0, 70) : n2 - d2(23, 0), this.ah = s2 ? d2(0, 92) : d2(140, 0);
    let _2 = this.add(new l(t2, { w: this.aw, h: this.ah, shrink: 0 }, `kd-card-art-${Math.round(h2)}`, s2 ? null : { r: d2(10, 0), fill: `#f7f3ec` }));
    this.art = _2.add(new f(t2, { abs: { x: 0, y: 0 }, w: this.aw, h: this.ah }));
    let v2 = this.add(new f(t2, { dir: `col`, align: `center`, gap: d2(5, 3), grow: 1, shrink: 1 })), y2 = s2 ? n2 - this.aw - d2(0, 18) : n2 - d2(20, 0);
    this.npx = m2(18, 12.5), this.nroom = y2, this.nm = v2.add(new g(t2, {}, { px: this.npx, weight: 800, color: p.title, align: `center` }, 1.2, 0));
    let b2 = v2.add(new f(t2, { dir: `row`, align: `center`, justify: `center`, gap: d2(6, 4) }));
    b2.add(new T(t2, o2, d2(20, 14))), this.priceN = b2.add(new u(t2, {}, { px: m2(18, 12.5), weight: 800, color: p.value }));
    let x2 = s2 ? Math.min(y2, d2(0, 78)) : y2, S2 = d2(15, 6.5), w2 = v2.add(new f(t2, { w: x2, h: S2, shrink: 0 }));
    this.bar = w2.add(new U(t2, { abs: { x: 0, y: 0 }, w: x2, h: S2 })), this.barN = (s2 ? v2 : w2).add(new u(t2, s2 ? {} : { abs: { x: 0, y: 0 }, w: x2, h: S2 }, { px: m2(12.5, 9), weight: 800, color: p.title, align: `center` }));
    let E2 = s2 ? Math.min(y2, d2(0, 88)) : y2;
    this.gpx = m2(17, 10.5), this.groom = E2 - d2(14, 8), this.go = v2.add(new C(t2, { h: d2(41, 23) }, { variant: `green`, text: ` `, dims: { w: E2, pad: [0, d2(6, 3)] }, px: this.gpx }, () => a2())), this.onTap(() => {
      e.sfx(`click`, { gain: 0.5 }), i2();
    });
  }
  fill(e2) {
    let i2 = r.narrow, a2 = !e2.have && e2.pts >= e2.cost;
    this.sel.shown = e2.on && i2, this.face.shown = !this.sel.shown, this.nm.text = e2.name, this.priceN.text = n(e2.cost), this.priceN.style({ color: e2.have || e2.pts >= e2.cost ? p.value : p.down }), F(this.nm, this.npx, this.nroom), this.bar.set(e2.have ? 1 : e2.cost ? Math.min(1, e2.pts / e2.cost) : 0), this.barN.text = `${n(Math.min(e2.pts, e2.cost))}/${n(e2.cost)}`;
    let o2 = !e2.have && !a2;
    this.bar.c.setVisible(o2), this.barN.c.setVisible(o2), this.go.set({ variant: e2.have ? `line` : a2 && !e2.why ? `green` : `grey`, text: e2.have ? t(`ui.kd.owned`) : a2 ? `${t(`ui.vt.sparkBtn`)} · ${n(e2.cost)}` : t(`ui.kd.lackPts`, { n: n(e2.cost - e2.pts) }), disabled: e2.have || !a2 || !!e2.why, reason: e2.why || (e2.have ? `` : t(`ui.kd.needPts`, { n: e2.cost })), busy: e2.busy });
    let s2 = this.go.label;
    s2.style({ px: this.gpx });
    let c2 = k(s2);
    c2 > this.groom && s2.style({ px: Math.max(this.gpx * 0.75, this.gpx * this.groom / c2) });
  }
  arrange(e2, t2, n2, r2) {
    for (let e3 of [this.face, this.sel]) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    super.arrange(e2, t2, n2, r2);
  }
};
function G(e2, t2) {
  let n2 = null;
  L(e2, { title: t2.title, w: [784, 359], rad: [18, 14], tpx: [25.5, 15.5], gap: [10, 8], x: [[40, 25], [3, 8], [3, 6]], pad: [[18, 16], [18, 12], [12, 10], [18, 12]], left: [false, true], side: (e3, i2) => {
    let a2 = r.narrow, o2 = e3.add(new l(i2, { dir: `row`, align: `center`, gap: A(i2, M([7, 4])), h: A(i2, M([33, 20])), pad: [0, A(i2, M([14, 8]))], shrink: 0 }, `kd-pts-pill-${a2 ? `m` : `d`}`, a2 ? { r: 999, fill: [[0, `#5e6480`], [1, `#474c66`]], drop: [[1, 2, c(0.2)]] } : { r: 999, fill: [[0, `#ffeaa6`], [1, `#fbd46f`]], border: [1, `#f0c25a`], drop: [[2, 3, c(0.16)]] }));
    o2.add(new T(i2, t2.glyph ?? `kd-diem`, A(i2, M([22, 14])))), n2 = o2.add(new u(i2, {}, { px: O(i2, M([17, 11])), weight: 800, color: a2 ? `#ffffff` : s.navy900 }, t2.pts()));
  } }, (e3, i2, a2) => {
    R(i2, e3, a2, [16, 11.5], t2.sub);
    let o2 = r.narrow, s2 = o2 ? 2 : t2.n > 6 ? 4 : t2.n > 4 ? 3 : Math.max(1, t2.n), c2 = A(i2, M([6, 6])), l2 = o2 ? Math.floor((a2 - c2) / 2) : Math.min(A(i2, 188), Math.floor((a2 - c2 * (s2 - 1)) / s2)), u2 = e3.add(new f(i2, { dir: `col`, align: `center`, gap: A(i2, M([8, 7])), pad: [A(i2, M([4, 2])), 0, 0, 0] })), d2 = t2.cards(i2, l2);
    for (let e4 = 0; e4 < d2.length; e4 += s2) {
      let t3 = u2.add(new f(i2, { dir: `row`, gap: c2, align: `stretch` }));
      for (let n3 of d2.slice(e4, e4 + s2)) t3.add(n3);
    }
    t2.foot(e3, i2, a2);
    let p2 = () => {
      n2 && (n2.text = t2.pts()), t2.paint(), i2.dirty();
    };
    p2(), e3.c.once(`destroy`, h(p2));
  });
}
function K(e2, o2) {
  let s2 = 1;
  L(e2, { title: t(`ui.kd.buyTitle`, { name: o2.title }), w: [589, 338], rad: [18, 12], tpx: [26, 14], gap: [14, 8], x: [[44, 23], [0, 6], [0, 0]], pad: [[18, 10], [22, 10], [22, 10], [25, 12]], band: [0, 31] }, (e3, c2, d2) => {
    let h2 = r.narrow, _2 = (e4, t2) => A(c2, h2 ? t2 : e4), y2 = (e4, t2) => O(c2, h2 ? t2 : e4), b2 = e3.add(new f(c2, { dir: `row`, align: `start`, gap: _2(30, 12) })), x2 = _2(173, 107), S2 = _2(193, 114);
    b2.add(new l(c2, { w: x2, h: S2, dir: `row`, align: `center`, justify: `center`, shrink: 0, pad: _2(8, 4) }, `kd-buy-art-${h2 ? `m` : `d`}`, h2 ? { r: _2(0, 10), fill: [[0, `#d3e1f5`], [1, `#b7cbec`]] } : { r: _2(14, 0), fill: [[0, `#ffefc6`], [1, `#fde3a6`]] })).add(new m(c2, Math.min(x2, S2) * 1.05, o2.icon));
    let w2 = d2 - x2 - _2(30, 12), E2 = b2.add(new f(c2, { dir: `col`, align: `stretch`, gap: _2(10, 6), w: w2 })), k2 = y2(17, 12), j2 = (e4, t2, n2) => {
      let r2 = E2.add(new f(c2, { dir: `row`, align: `center`, gap: _2(9, 0) }));
      h2 || r2.add(new l(c2, { w: _2(10, 0), h: _2(10, 0), shrink: 0 }, `kd-dot`, { r: 999, fill: `#97a5bf` })), n2 && !h2 && r2.add(new T(c2, n2, _2(24, 0))), F(r2.add(new g(c2, { shrink: 1 }, { px: k2, weight: 700, color: t2 }, 1.2, 0, e4)), k2, w2 - (h2 ? 0 : _2(19 + (n2 ? 33 : 0), 0)));
    };
    j2(t(`ui.kd.buyEach`, { n: n(o2.price), unit: o2.unit }), p.body, D.khoa), j2(t(`ui.kd.buyWeek`, { left: o2.left, max: o2.limit }), o2.left > 0 ? p.title : p.down);
    let M2 = E2.add(new f(c2, { dir: `row`, align: `center`, gap: _2(0, 1), pad: [_2(4, 2), 0, 0, 0], w: w2 })), N2 = _2(40, 25), P2 = (e4, t2) => M2.add(new C(c2, { h: N2 }, { variant: `line`, text: e4, dims: { w: _2(52, 30) }, px: y2(22, 15) }, t2)), I2 = P2(`−`, () => Y(s2 - 1)), L2 = Math.min(_2(93, 56), w2 - 2 * _2(52, 30) - _2(16, 7) - _2(40, 24)), R2 = M2.add(new l(c2, { grow: 1, shrink: 1, minW: _2(24, 18), h: N2 - _2(4, 0), dir: `row`, align: `center`, justify: `center` }, `kd-qty-${h2 ? `m` : `d`}`, h2 ? { r: _2(0, 6), fill: `#fff6d2`, border: [1, `#efdca0`] } : { r: _2(8, 0), fill: `#ffffff`, border: [1.5, `#dde3ed`] })).add(new u(c2, {}, { px: y2(21, 14), weight: 800, color: p.title }, `1`)), B2 = P2(`+`, () => Y(s2 + 1));
    M2.add(new f(c2, { w: _2(16, 7) }));
    let V2 = M2.add(new C(c2, { h: _2(33, 25) }, { variant: `line`, text: t(`ui.kit.max`), dims: { w: L2 }, px: y2(16, 11) }, () => Y(J())));
    h2 || E2.add(z(c2));
    let H2 = E2.add(new f(c2, { dir: `row`, align: `center`, justify: h2 ? `start` : `center`, gap: _2(10, 6) }));
    H2.add(new u(c2, {}, { px: y2(18, 12.5), weight: 800, color: p.sub }, `${t(`ui.kit.total`)}:`)), H2.add(new T(c2, D.khoa, _2(26, 16)));
    let U2 = H2.add(new u(c2, {}, { px: y2(18, 12.5), weight: 800, color: p.value })), W2 = E2.add(new g(c2, {}, { px: y2(14, 10.5), weight: 700, color: p.down, align: h2 ? `left` : `center` }, 1.3, 0, ``)), G2 = E2.add(new f(c2, { dir: `row`, justify: `center` })).add(new C(c2, { h: _2(53, 39) }, { variant: `gold`, text: ` `, dims: { w: Math.min(_2(281, 179), w2) }, px: y2(22, 16) }, () => {
      q2() ? (v(), i(`welfare`, true)) : o2.onBuy(s2);
    })), K2 = () => a.wallet.khoa, q2 = () => K2() < o2.price * s2, J = () => Math.max(1, o2.left), Y = (e4) => {
      s2 = Math.max(1, Math.min(J(), e4)), X();
    }, X = () => {
      R2.text = n(s2), U2.text = `${n(o2.price * s2)} ${t(`ui.money.khoa`)}`, U2.style({ color: q2() ? p.down : p.value }), W2.text = q2() ? t(`ui.why.need`, { item: t(`ui.money.khoa`), n: n(o2.price * s2), have: n(K2()) }) : ``, W2.shown = q2(), W2.setWrap(w2), I2.set({ disabled: s2 <= 1, reason: `` }), B2.set({ disabled: s2 >= J(), reason: t(`ui.kit.maxCap`, { n: J() }) }), V2.set({ disabled: s2 >= J(), reason: t(`ui.kit.maxCap`, { n: J() }) }), G2.set({ text: a.walletLoaded ? q2() ? t(`ui.win.welfare`) : t(`ui.kd.buyN`, { n: s2, unit: o2.unit }) : t(`ui.kit.loading`), disabled: !a.walletLoaded, reason: t(`ui.kit.loading`) }), c2.dirty();
    };
    X();
  });
}
function q(e2, t2, i2, a2, o2, h2, _2) {
  let v2 = r.narrow, y2 = (e3, n2) => A(t2, v2 ? n2 : e3), b2 = (e3, n2) => O(t2, v2 ? n2 : e3);
  if (e2.lay.gap = y2(6, 4), h2) {
    let r2 = b2(15, 11.5), a3 = (e3) => {
      let i3 = e3.add(new f(t2, { dir: `row`, align: `center` }));
      i3.add(new u(t2, {}, { px: r2, weight: 800, color: d(h2.done, h2.max, false) }, n(h2.done))), i3.add(new u(t2, {}, { px: r2, weight: 700, color: p.sub }, `/${n(h2.max)}`));
    };
    if (v2) {
      F(e2.add(new g(t2, {}, { px: r2, weight: 800, color: p.title }, 1.25, 0, h2.text)), r2, i2);
      let n2 = e2.add(new f(t2, { dir: `row`, align: `center`, gap: y2(0, 10) }));
      n2.add(new U(t2, { h: y2(0, 7), grow: 1 }, [`#3bc27a`, `#1f9a58`])).set(h2.done / Math.max(1, h2.max)), a3(n2);
    } else {
      let n2 = e2.add(new f(t2, { dir: `row`, align: `center`, gap: y2(14, 0), pad: [y2(2, 0), y2(8, 0), y2(6, 0), y2(10, 0)] }));
      F(n2.add(new g(t2, { shrink: 1 }, { px: r2, weight: 800, color: p.title }, 1.25, 0, h2.text)), r2, i2 - y2(260, 0)), n2.add(new U(t2, { h: y2(11, 0), grow: 1, minW: y2(120, 0) }, [`#3bc27a`, `#1f9a58`])).set(h2.done / Math.max(1, h2.max)), a3(n2), e2.add(z(t2));
    }
  }
  let x2 = null;
  a2.forEach((n2) => {
    let r2 = !!n2.gold;
    if (_2 && r2 !== x2) {
      let n3 = b2(17, 11.5);
      e2.add(new f(t2, { dir: `row`, pad: [y2(4, 3), 0, y2(2, 1), 0] })).add(new l(t2, { dir: `row`, align: `center`, h: y2(28, 18), pad: [0, y2(14, 8)], ...v2 ? { grow: 1 } : {} }, `kd-grp-${v2 ? `m` : `d`}`, { r: y2(9, 5), fill: [[0, `#ffe7a3`], [1, `#fcd36f`]], ...v2 ? {} : { drop: [[1, 2, c(0.14)]] } })).add(new u(t2, {}, { px: n3, weight: 800, color: s.navy900 }, _2[+!r2]));
    }
    x2 = r2;
    let a3 = e2.add(new f(t2, { dir: `row`, align: `center`, gap: y2(18, 8), pad: [0, y2(10, 4), 0, y2(10, 4)] })), o3 = y2(56, 34), d2 = y2(34, 21), h3 = a3.add(new l(t2, { w: o3, h: d2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `kd-oicon-${v2 ? `m` : `d`}`, { r: y2(7, 5), fill: [[0, `#eef2f8`], [1, `#dfe5ee`]] }));
    n2.icon && h3.add(new m(t2, Math.round(d2 * 0.9), n2.icon));
    let S3 = b2(17, 11.5);
    a3.add(new g(t2, { shrink: 1, grow: 1 }, { px: S3, weight: 700, color: p.title }, 1.2, 2, n2.name)).setWrap(i2 - o3 - y2(108, 68)), a3.add(new u(t2, { shrink: 0 }, { px: b2(18, 12), weight: 800, color: p.title }, n2.pct));
  });
  let S2 = e2.add(new l(t2, { dir: `row`, align: `center`, justify: `center`, minH: y2(33, 22), pad: [y2(4, 3), y2(14, 8)] }, `kd-onote-${v2 ? `m` : `d`}`, { r: 999, fill: `#e3e6ec` }));
  S2.lay.pad = [y2(4, 3), y2(14, 8), y2(4, 3), y2(14, 8)], F(S2.add(new g(t2, {}, { px: b2(14, 9.5), weight: 700, color: p.body, align: `center` }, 1.3, 0, o2)), b2(14, 9.5), i2 - y2(28, 16), 0.6);
}
export { L as a, z as c, B as d, F as i, G as l, H as n, K as o, M as r, q as s, W as t, R as u };
