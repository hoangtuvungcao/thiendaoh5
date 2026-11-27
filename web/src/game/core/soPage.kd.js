// Thiên Kiếp Lục — src/game/core/soPage.kd.js
import { tn as e, wt as t } from "../data/nguyenThan.kd.js";
import { dg as n, lp as r, up as i } from "../data/maps.kd.js";
import { n as a, o } from "../data/artIndex.kd.js";
import "../data/shared.kd.js";
import "./assets.kd.js";
import { Z as s, a as c, i as l, n as u, nt as d, r as f, rt as p, st as m } from "../ui/node.kd.js";
import { M as h, S as g } from "../ui/pop.kd.js";
import { m as _ } from "../data/companion.kd.js";
var v = `#fdfbf6`, y = (e2) => {
  let t2 = v, n2 = 20;
  for (; n2 < 60 && p(m(e2, n2, `#ffffff`), t2) < 1.12; ) n2 += 4;
  return { base: e2, paper: t2, lo: m(e2, n2, `#ffffff`), mid: m(e2, n2 + 16, `#ffffff`), ink: s.ink900, tag: s.sky200 };
}, b = (t2) => y(_(e[r[t2.sp]?.element]?.color ?? i[t2.apt]?.color, s.jade500));
function x(e2, t2, n2, r2, i2, a2) {
  let o2 = t2.add(new f(e2, { dir: `row`, align: `center`, justify: `center`, gap: i2 * 0.3 }));
  a2.lead && o2.add(a2.lead);
  let s2 = o2.add(new h(e2, { shrink: 1 }, { px: i2, weight: 900, color: r2.ink }, 1.15, 1, n2));
  for (let e3 of a2.tail ?? []) o2.add(e3);
  let c2 = () => {
    if (!s2.c.active) return;
    if (o2.w <= 0) {
      e2.scene.events.once(`postupdate`, c2);
      return;
    }
    let n3 = Math.min(o2.w, t2.w > 0 ? t2.w : o2.w) - o2.kids.filter((e3) => e3 !== s2).reduce((e3, t3) => e3 + t3.mw + (o2.lay.gap ?? 0), 0), r3 = s2.fontCtx().measureText(s2.text).width / s2.k * i2 / s2.fontPx;
    s2.style({ px: r3 > n3 ? Math.max(i2 * 0.5, i2 * n3 * 0.97 / r3) : i2 });
  };
  return e2.scene.events.once(`postupdate`, c2), s2;
}
var S = (n2) => y(_(e[t[n2]?.element]?.color, s.navy400)), C = (e2) => {
  let t2 = [228, 240, 250], n2 = 0;
  for (let r2 = 0; r2 < 3; r2++) n2 = n2 << 8 | Math.min(255, Math.round(parseInt(e2.slice(1 + 2 * r2, 3 + 2 * r2), 16) / t2[r2] * 255));
  return n2;
}, w = class extends f {
  set paperOn(e2) {
    this.paper.shown = e2;
  }
  set cloudsOn(e2) {
    for (let [t2] of this.marks) t2.shown = e2;
  }
  paper;
  marks = [];
  paperC;
  cloudC = ``;
  edge;
  fill;
  cw;
  cloudY;
  constructor(e2, t2, n2) {
    if (super(e2, t2), this.edge = n2.edge, this.fill = n2.fill, this.cw = n2.cloudW ?? 96, this.cloudY = n2.cloudY ?? 0, this.paperC = n2.tint.paper, this.paper = this.add(new l(e2, { abs: { x: 0, y: 0 } }, `so-paper-${n2.tint.paper}`, { r: 0, fill: n2.tint.paper })), o(`ui/paper-cloud`)) for (let t3 of n2.clouds ?? []) {
      let n3 = this.cwOf(t3), r2 = this.add(new c(e2, { abs: { x: 0, y: 0 }, w: n3, h: Math.round(n3 * 0.62) }).src(`kd-modern:ui:so-cloud`, a(`ui/paper-cloud`)));
      t3 !== `tr` && r2.img.setFlipX(true), this.marks.push([r2, t3]);
    }
    this.tintClouds(n2.tint);
  }
  tintClouds(e2) {
    if (e2.base !== this.cloudC) {
      this.cloudC = e2.base;
      for (let [t2] of this.marks) t2.img.setTint(C(m(e2.base, 18, v))), t2.img.setAlpha(0.7);
    }
  }
  setTint(e2) {
    this.tintClouds(e2), e2.paper !== this.paperC && (this.paperC = e2.paper, this.paper.setSkin(`so-paper-${e2.paper}`, { r: 0, fill: e2.paper }));
  }
  cwOf(e2) {
    return typeof this.cw == `number` ? this.cw : this.cw[e2] ?? 96;
  }
  measure() {
    super.measure(), this.fill && (this.mh = Math.max(this.mh, this.fill()));
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2, s2] = this.edge();
    this.paper.lay.abs = { x: -i2, y: -a2 }, this.paper.lay.w = n2 + i2 + o2, this.paper.lay.h = r2 + a2 + s2, this.paper.measure();
    for (let [e3, t3] of this.marks) {
      let a3 = this.cwOf(t3);
      e3.lay.abs = t3 === `tr` ? { x: n2 + o2 - a3 - 2, y: this.cloudY } : t3 === `tl` ? { x: -i2 + 2, y: this.cloudY } : { x: -i2 + 2, y: r2 + s2 - Math.round(a3 * 0.62) - 4 };
    }
    super.arrange(e2, t2, n2, r2);
  }
}, T = (e2) => n[e2]?.color ?? s.navy400, E = (e2) => i[e2]?.color || s.jade500, D = class extends f {
  body;
  constructor(e2, t2, n2, r2 = t2 * 0.1, i2) {
    super(e2, { w: t2, h: t2, shrink: 0 });
    let a2 = Math.round(t2 * 0.045), o2 = i2 ? y(i2) : n2;
    this.add(new l(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, `so-disc-o-${o2.lo}`, { r: d.pill, fill: o2.lo })), this.add(new l(e2, { abs: { x: a2, y: a2 }, w: t2 - 2 * a2, h: t2 - 2 * a2 }, `so-disc-i-${o2.mid}`, { r: d.pill, fill: o2.mid, border: [1.5, `#ffffff`] })), this.body = this.add(new f(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2, dir: `col`, align: `center`, justify: `end`, pad: [0, 0, r2, 0] }));
  }
};
function O(e2, t2, n2, r2) {
  let i2 = new f(e2, { dir: `row`, align: `center`, gap: r2.h * 0.3, shrink: 0 }), s2 = (t3, r3, i3) => {
    let o2 = new c(e2, { w: t3, h: Math.round(t3 * 0.62), shrink: 0, ...i3 }).src(`kd-modern:ui:so-cloud`, a(`ui/paper-cloud`));
    return o2.img.setFlipX(r3), o2.img.setTint(C(n2.mid)), o2;
  }, p2 = o(`ui/paper-cloud`), m2 = r2.curl && p2 ? i2.add(new f(e2, { dir: `row`, align: `center`, shrink: 0 })) : i2;
  m2 !== i2 && m2.add(s2(Math.round(r2.h * 1.5), true, { abs: { r: -Math.round(r2.h * 0.95), y: Math.round(r2.h * 0.08) } }));
  let h2 = m2.add(new l(e2, { dir: `row`, align: `center`, gap: r2.h * 0.25, shrink: 0, h: r2.h, pad: [0, r2.h * 0.5] }, `so-tag-${n2.tag}`, { r: d.pill, fill: n2.tag }));
  return r2.pip && h2.add(r2.pip), h2.add(new u(e2, {}, { px: r2.px, weight: 800, color: n2.ink }, t2)), m2 !== i2 && i2.add(new f(e2, { w: Math.round(r2.h * 0.6), shrink: 0 })), (r2.rule || r2.ruleCloud) && i2.add(new l(e2, { h: r2.ruleCloud ? 2 : 1, grow: 1 }, `so-rule${r2.ruleCloud ? 2 : 1}-${n2.tag}`, { r: 1, fill: n2.tag })), r2.ruleCloud && p2 && i2.add(s2(Math.round(r2.h * 1.9), false, {})), i2;
}
var k = class extends f {
  bg;
  constructor(e2, t2, n2) {
    super(e2, t2), this.bg = this.add(new g(e2, { abs: { x: 0, y: 0 } }, (e3, t3, r2, i2) => {
      let a2 = i2 * 0.1, o2 = (i2 - 2 * a2) / 2, s2 = i2 * 0.3, c2 = Math.max(1, Math.round((r2 - 2 * o2 - 2 * a2) / (s2 * 1.5)));
      e3.fillStyle = n2, e3.beginPath(), e3.moveTo(a2 + o2, a2), e3.lineTo(r2 - a2 - o2, a2), e3.arc(r2 - a2 - o2, i2 / 2, o2, -Math.PI / 2, Math.PI / 2), e3.lineTo(a2 + o2, i2 - a2), e3.arc(a2 + o2, i2 / 2, o2, Math.PI / 2, Math.PI * 1.5), e3.fill();
      let l2 = (r2 - 2 * a2 - 2 * o2) / c2;
      for (let t4 = 0; t4 <= c2; t4++) {
        let n3 = a2 + o2 + l2 * t4, u2 = a2 + o2 + l2 * (t4 + 0.5);
        e3.beginPath(), e3.arc(Math.min(r2 - s2, Math.max(s2, n3)), s2, s2 * (t4 % 2 ? 0.9 : 1), 0, Math.PI * 2), e3.fill(), t4 < c2 && (e3.beginPath(), e3.arc(u2, i2 - s2, s2 * (t4 % 2 ? 1 : 0.85), 0, Math.PI * 2), e3.fill());
      }
    }));
  }
  arrange(e2, t2, n2, r2) {
    this.bg.lay.w = n2, this.bg.lay.h = r2, this.bg.measure(), super.arrange(e2, t2, n2, r2), this.bg.update(`${Math.round(n2)}x${Math.round(r2)}`);
  }
};
export { E as a, b as c, S as d, D as i, T as l, v as n, y as o, w as r, x as s, k as t, O as u };
