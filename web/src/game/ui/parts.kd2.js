// Thiên Kiếp Lục — src/game/ui/parts.kd2.js
import { U as e } from "../core/client.kd.js";
import { t } from "../core/audio.js";
import { v as n } from "../core/t.kd.js";
import { t as r } from "../core/session.js";
import { d as i, u as a } from "../core/uiScale.kd.js";
import { F as o, L as s, P as c, U as l, V as u, Z as d, et as f, i as p, j as m, n as h, nt as g, r as _, st as v, ut as y } from "./node.kd.js";
import { r as b } from "./parts.kd.js";
import { I as x, N as S } from "./layout.kd.js";
import { M as C, S as w, f as T, y as E } from "./pop.kd.js";
import { A as ee, B as D, K as O, W as k } from "./controls.kd.js";
import { Bt as A, H as j, S as M, Z as te, at as N, gt as P, it as F, nt as I, rt as L } from "./window.kd.js";
import { ui as R } from "../data/item.kd.js";
import { i as z } from "./mauPick.kd.js";
import { a as B } from "../data/companion.kd.js";
var V = class {
  w;
  stops = [];
  fns = [];
  live = [];
  asleep = false;
  nap;
  room = () => 0;
  edge = () => [0, 0];
  fit(e2, t2, n2) {
    let [r2, i2, a2 = 0] = this.edge();
    e2.lay.abs = { x: -r2, y: -i2 }, e2.lay.w = t2 + 2 * r2, e2.lay.h = n2 + i2 + a2;
  }
  constructor(e2) {
    this.w = e2, this.nap = new P(e2.scene, null);
  }
  watch(e2) {
    let t2 = () => {
      try {
        this.nap.run(e2);
      } catch (e3) {
        this.w.crash(e3);
      }
    };
    this.fns.push(t2), this.asleep || this.live.push(x(t2));
  }
  onOpen(t2, n2) {
    this.watch(() => {
      r.epoch, e(t2);
    }), n2 && this.stops.push(S(n2, () => {
      this.asleep || t2();
    }));
  }
  onDrop(e2) {
    this.stops.push(e2);
  }
  sleep() {
    this.asleep || (this.asleep = true, this.live.forEach((e2) => e2()), this.live = [], this.nap.sleep());
  }
  wake() {
    if (this.asleep) {
      this.asleep = false;
      for (let e2 of this.fns) this.live.push(x(e2));
      this.nap.wake();
    }
  }
  drop() {
    this.live.forEach((e2) => e2()), this.live = [], this.fns = [], this.stops.forEach((e2) => e2()), this.stops = [], this.nap.drop();
  }
};
function H(e2) {
  let t2 = e2.fontCtx();
  return Math.max(0, ...e2.text.split(`
`).map((e3) => t2.measureText(e3).width)) / e2.k;
}
function U(e2, t2) {
  e2.setWrap(t2), Math.round(t2) || e2.t.setWordWrapWidth(null);
}
var W = () => n.narrow && !n.short, G = (e2, t2) => o(t2, e2) ?? (W() ? t2 * u() / i() : t2 * u() * e2.tz) * m(t2), K = (e2, t2) => c(e2, t2) ?? (W() ? L(t2, e2) / a() : L(t2, e2)), q = (e2) => 34 * s() / e2.k, J = (e2) => Math.round(K(e2, 453));
function Y(e2, t2, n2, r2, i2 = true, a2 = 1) {
  return new E(e2, { abs: { x: 0, y: 0 } }, t2, { focus: n2, zoom: a2, overlay: (e3, t3, n3) => {
    if (r2.length) {
      let i3 = e3.createLinearGradient(0, 0, 0, n3);
      for (let [e4, t4] of r2) i3.addColorStop(e4, y(t4));
      e3.fillStyle = i3, e3.fillRect(0, 0, t3, n3);
    }
    i2 && M(e3, t3, n3);
  } });
}
var X = class extends _ {
  placeFn;
  widthOf;
  at = -1;
  atH = -1;
  base;
  arrW = 0;
  fill;
  constructor(e2, t2, n2, r2) {
    super(e2, t2), this.widthOf = n2, this.placeFn = r2, this.base = t2.h;
  }
  replace() {
    this.at = -1, this.root.dirty();
  }
  config(e2) {
    this.fill && (this.lay.h = Math.round(this.fill(this.base))), !(Math.abs(e2 - this.at) < 0.5 && this.lay.h === this.atH) && (this.at = e2, this.atH = this.lay.h, this.placeFn(e2, this.lay.h));
  }
  intrinsic() {
    return this.config(this.arrW || this.widthOf()), super.intrinsic(), [0, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    if (this.arrW = n2, Math.abs(n2 - this.at) >= 0.5) {
      this.config(n2);
      for (let e3 of this.kids) e3.shown && e3.measure();
    }
    super.arrange(e2, t2, n2, r2);
  }
};
function Z(e2, t2, r2 = 6, i2 = false) {
  if (n.dev === `phone`) return;
  let a2 = e2.w.scene.scale, o2 = i2 || n.short || a2.height > a2.width;
  return (n2) => {
    t2.measure();
    let i3 = e2.room() - r2 - t2.mh - ne(e2.w);
    return o2 ? Math.max(n2, i3) : Math.min(n2, Math.max(n2 * 0.68, i3));
  };
}
function ne(e2) {
  let t2 = e2.root.shell;
  return t2 ? Math.max(0, k(t2, O(t2, e2.root.frameW(), n.narrow || n.short)) - e2.body.content.lay.pad[2]) : 0;
}
var re = class extends p {
  constructor(e2, t2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: 4, pad: [3, 9], ...t2 }, `hud`, l.hud);
  }
}, ie = class extends _ {
  sel;
  face = null;
  constructor(e2, n2, r2, i2 = false) {
    super(e2, { dir: `col`, align: `center`, gap: 1, pad: [3, 5], minW: ee(e2, 28, 32), ...n2 }), i2 && (this.face = this.add(new p(e2, { abs: { x: 0, y: 0 } }, ...z(false)))), this.sel = this.add(i2 ? new p(e2, { abs: { x: 0, y: 0 } }, ...z(true)) : new p(e2, { abs: { x: -2, y: -2 } }, `kd-pk-on`, { r: g.md + 2, fill: d.gold100 })), this.onTap(() => {
      t.sfx(`click`, { gain: 0.5 }), r2();
    });
  }
  set on(e2) {
    this.sel.shown = e2;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.face ? 0 : 4;
    this.sel.lay.w = n2 + i2, this.sel.lay.h = r2 + i2, this.sel.measure(), this.face && (this.face.lay.w = n2, this.face.lay.h = r2, this.face.measure()), super.arrange(e2, t2, n2, r2);
  }
}, ae = { gold: { fill: [[0, d.gold200], [0.6, d.gold400], [1, d.gold500]], ink: d.gold900 }, rose: { fill: [[0, d.rose500], [1, d.rose700]], ink: `#ffffff` }, dark: { fill: y(0.6), ink: `#ffffff` } }, oe = class extends p {
  tx;
  constructor(e2, t2, n2, r2, i2 = [1, 8], a2, o2) {
    let s2 = ae[n2];
    super(e2, { dir: `row`, align: `center`, pad: i2, ...t2 }, `kd-tag-${n2}${o2 ? `-${Math.round(o2)}` : ``}`, { r: o2 ?? g.sm, fill: s2.fill, drop: [[2, 0, y(0.25)]] }), this.tx = this.add(new C(e2, {}, { px: a2 ?? e2.fs(`xs`), weight: 800, color: s2.ink }, 1.5, 0, r2));
  }
}, se = class extends w {
  f = 0;
  col;
  constructor(e2, t2, n2, r2 = 5) {
    super(e2, { h: r2, ...t2 }, (e3, t3, n3, r3) => {
      let i2 = Math.min(g.sm * t3, r3 / 2);
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, n3, r3, i2), e3.clip(), e3.fillStyle = d.sky100, e3.fillRect(0, 0, n3, r3), e3.shadowColor = y(0.28), e3.shadowBlur = 3 * t3, e3.shadowOffsetY = 1 * t3, e3.beginPath(), e3.rect(-20 * t3, -20 * t3, n3 + 40 * t3, r3 + 40 * t3), e3.roundRect(0, 0, n3, r3, i2), e3.fillStyle = `#000`, e3.fill(`evenodd`), e3.shadowColor = `transparent`;
      let a2 = n3 * Math.max(0, Math.min(1, this.f));
      if (a2 > 0) {
        let t4 = e3.createLinearGradient(0, 0, 0, r3);
        t4.addColorStop(0, v(this.col, 60, `#ffffff`)), t4.addColorStop(1, this.col), e3.fillStyle = t4, e3.fillRect(0, 0, a2, r3);
      }
      e3.restore();
    }), this.col = n2;
  }
  set(e2, t2 = this.col) {
    this.f = e2, this.col = t2, this.update(`${Math.round(e2 * 400)}|${t2}`);
  }
}, Q = class extends _ {
  items;
  ngoc;
  constructor(e2, t2, n2, r2, i2 = `sm`, a2) {
    super(e2, { dir: `row`, align: `center`, gap: 6, minH: 18, ...t2 }), this.items = this.add(new A(e2, {}, { amount: 0, glyph: n2, label: r2, size: i2, ...a2 ?? {} })), this.ngoc = this.add(new A(e2, {}, { amount: 0, cur: `ngoc`, size: i2, ...a2 ?? {} }));
  }
  set(e2, t2, n2) {
    this.items.shown = e2.items > 0, this.items.set({ amount: e2.items, ...n2 ? { label: n2 } : {} }), this.ngoc.shown = e2.ngoc > 0, this.ngoc.set({ amount: e2.ngoc, have: t2 });
  }
};
function ce(e2, t2, r2, i2, a2, o2, s2 = 700, c2, l2 = {}) {
  let u2 = c2 && !n.narrow && !n.short ? Math.max(o2, 500) : o2, [d2 = r2, ...p2] = r2.split(` · `);
  D(e2, t2, { title: d2, icon: l2.medal ?? `scroll-unfurled`, width: u2, place: `side`, over: T(e2, t2) }, (e3, t3, n2, o3) => {
    if (p2.length || c2) {
      let t4 = e3.add(new _(n2, { dir: `row`, align: `center`, justify: `end`, gap: 6 }));
      p2.length && t4.add(new C(n2, { grow: 1, shrink: 1, w: 0 }, { px: n2.fs(`sm`), weight: 800, color: f.title }, 1.25, 0, p2.join(` · `))).setWrap(o3 - (c2 ? 46 : 0)), c2 && t4.add(new j(n2, { shrink: 0 }, r2, [a2]));
    }
    $(e3, n2, o3, r2, i2, a2, s2, c2);
  });
}
function $(e2, t2, r2, i2, a2, o2, s2 = 700, c2, l2, u2 = false) {
  let m2 = !!c2 && !n.narrow && !n.short && !u2, v2 = !!c2 && n.narrow && !n.short, x2 = n.short, S2 = n.narrow;
  e2.lay.gap = x2 ? 4 : 8, u2 && c2?.pity && e2.add(new p(t2, { dir: `col`, align: `stretch`, pad: [8, 14] }, `odds-pity`, { r: g.lg, fill: [[0, `#fffaf0`], [1, `#fbefd3`]], drop: [[2, 0, y(0.1)]] })).add(new B(t2, {}, { px: t2.fs(`sm`), weight: 800, color: f.title }, d.gold500, { h: 8 })).set(c2.pity.done, c2.pity.max, c2.pity.text);
  let w2 = null, T2 = null;
  if (a2.forEach((n2) => {
    let i3 = !!n2.gold;
    (!w2 || T2 !== i3) && (w2 = e2.add(new p(t2, { dir: `col`, align: `stretch`, gap: 0, pad: x2 ? [2, 8] : [4, 10] }, i3 ? `odds-gold` : `odds-plain`, i3 ? { r: g.lg, fill: [[0, `#fff7dc`], [1, `#ffeec0`]] } : null)), T2 = i3, c2?.groups && te(w2, c2.groups[+!i3], v2 ? 13 : m2 ? 17 : void 0));
    let a3 = w2.add(new _(t2, { dir: `row`, justify: `between`, align: `center`, gap: 10, pad: x2 ? [1, 0] : [3, 0] })), o3 = n2.icon ? S2 ? 28 : 34 : 0;
    if (n2.icon && !c2) {
      let e3 = a3.add(new _(t2, { dir: `row`, align: `center`, gap: 8, shrink: 1, grow: 1 }));
      e3.add(new b(t2, o3, n2.icon)), e3.add(new C(t2, { shrink: 1 }, { px: t2.fs(S2 ? `sm` : `md`), weight: i3 ? Math.max(s2, 800) : 700, color: i3 ? d.gold800 : f.title }, 1.3, 2, n2.name)).setWrap(r2 - (x2 ? 16 : 20) - 96 - o3 - (n2.tag ? 76 : 0)), n2.tag && e3.add(new p(t2, { dir: `row`, align: `center`, pad: [1, 7], shrink: 0 }, `odds-tag`, { r: g.pill, fill: [[0, d.gold100], [1, d.gold300]], drop: [[1, 0, y(0.14)]] })).add(new h(t2, {}, { px: t2.fs(`xs`), weight: 800, color: d.gold900 }, n2.tag));
    } else if (n2.icon) {
      let e3 = a3.add(new _(t2, { dir: `row`, align: `center`, gap: 6, shrink: 1, grow: 1 })), o4 = m2 ? 24 : v2 ? L(18) : 20;
      e3.add(new b(t2, o4, n2.icon)), e3.add(new C(t2, { shrink: 1 }, { px: m2 ? F(t2, 17) : v2 ? N(t2, 12) : t2.fs(S2 ? `xs` : `sm`), weight: i3 ? Math.max(s2, 800) : 600, color: i3 ? d.gold800 : f.title }, 1.3, 2, n2.name)).setWrap(r2 - (x2 ? 16 : 20) - (m2 ? 90 : 70) - o4 - 6);
    } else a3.add(new C(t2, { shrink: 1 }, { px: m2 ? F(t2, 17) : v2 ? N(t2, 12) : t2.fs(S2 ? `xs` : `sm`), weight: i3 ? Math.max(s2, 800) : 600, color: i3 ? d.gold800 : f.title }, 1.3, 2, n2.name)).setWrap(r2 - (x2 ? 16 : 20) - (m2 ? 90 : 70));
    a3.add(new h(t2, { shrink: 0 }, { px: m2 ? F(t2, 20) : v2 ? N(t2, 13) : t2.fs(S2 ? `sm` : `md`), weight: 800, color: f.title }, n2.pct));
  }), !c2 || u2) {
    e2.add(new p(t2, { dir: `col`, align: `stretch`, pad: x2 ? [4, 8] : [6, 10] }, `odds-note`, { r: g.md, fill: d.sky100 })).add(new C(t2, {}, { px: t2.fs(`xs`), weight: 600, color: f.body }, x2 ? 1.3 : 1.45, 0, o2)).setWrap(r2 - (x2 ? 16 : 20));
    return;
  }
  if (c2.pity && e2.add(new p(t2, { dir: `col`, align: `stretch`, pad: x2 ? [4, 10] : [8, 14] }, `odds-pity`, { r: g.lg, fill: [[0, `#fffaf0`], [1, `#fbefd3`]], drop: [[2, 0, y(0.1)]] })).add(new B(t2, {}, { px: m2 ? F(t2, 17) : v2 ? N(t2, 13) : t2.fs(`sm`), weight: 800, color: f.title }, d.gold500, { h: m2 ? 12 : 8 })).set(c2.pity.done, c2.pity.max, c2.pity.text), c2.facts?.length) {
    let n2 = e2.add(new R(t2, { w: r2 }, 6, 6, `start`));
    for (let [e3, r3] of c2.facts) n2.add(I(t2, e3, r3));
  }
}
function le(e2, t2 = {}) {
  let n2 = e2.k, r2 = e2.w * (t2.ox ?? 0.5) * n2, i2 = e2.h * (t2.oy ?? 0.5) * n2, a2 = t2.sx ?? 1, o2 = t2.sy ?? 1, s2 = (t2.rot ?? 0) * Math.PI / 180, c2 = Math.cos(s2), l2 = Math.sin(s2), u2 = r2 - (c2 * a2 * r2 - l2 * o2 * i2), d2 = i2 - (l2 * a2 * r2 + c2 * o2 * i2);
  e2.c.setRotation(s2).setScale(a2, o2).setAlpha(t2.a ?? 1).setPosition(Math.round((e2.x + (e2.lay.dx ?? 0) + (t2.tx ?? 0)) * n2 + u2), Math.round((e2.y + (e2.lay.dy ?? 0) + (t2.ty ?? 0)) * n2 + d2));
}
export { U as _, se as a, J as c, G as d, H as f, Z as g, Y as h, ie as i, q as l, ce as m, V as n, X as o, $ as p, re as r, oe as s, Q as t, K as u, le as v };
