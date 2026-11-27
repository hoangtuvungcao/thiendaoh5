// Thiên Kiếp Lục — src/game/ui/parts.v3.js
import { U as e } from "../core/client.js";
import { v as t } from "../network/track.js";
import { v as n } from "../core/i18nTranslator.js";
import { t as r } from "../core/gameSessionStore.js";
import { d as i, u as a } from "../core/responsiveUiScaler.js";
import { G as o, L as s, P as c, Q as l, R as u, U as d, ct as f, dt as p, i as m, n as h, r as g, rt as _, tt as v, z as y } from "./canvasFlexLayoutNode.js";
import { r as b } from "./parts.js";
import { I as x, N as S } from "./layout.js";
import { M as C, S as w, y as T } from "./pop.js";
import { M as ee, O as E } from "./canvasButtonsAndInputs.js";
import { Ht as D, J as O, Q as k, U as A, an as j, at as M, in as te, it as N, ot as P, rt as F, vt as I, w as L } from "./window.js";
import { li as R } from "../data/itemsAndEquipmentCatalog.js";
import { i as z } from "./mauPick.js";
import { a as B } from "../data/companion.js";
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
    this.w = e2, this.nap = new I(e2.scene, null);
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
var W = () => n.narrow && !n.short, G = (e2, t2) => u(t2, e2) ?? (W() ? t2 * d() / i() : t2 * d() * e2.tz) * c(t2), K = (e2, t2) => s(e2, t2) ?? (W() ? N(t2, e2) / a() : N(t2, e2)), q = (e2) => 34 * y() / e2.k, J = (e2) => Math.round(K(e2, 453));
function Y(e2, t2, n2, r2, i2 = true, a2 = 1) {
  return new T(e2, { abs: { x: 0, y: 0 } }, t2, { focus: n2, zoom: a2, overlay: (e3, t3, n3) => {
    if (r2.length) {
      let i3 = e3.createLinearGradient(0, 0, 0, n3);
      for (let [e4, t4] of r2) i3.addColorStop(e4, p(t4));
      e3.fillStyle = i3, e3.fillRect(0, 0, t3, n3);
    }
    i2 && L(e3, t3, n3);
  } });
}
var X = class extends g {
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
  return t2 ? Math.max(0, te(t2, j(t2, e2.root.frameW(), n.narrow || n.short)) - e2.body.content.lay.pad[2]) : 0;
}
var re = class extends m {
  constructor(e2, t2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: 4, pad: [3, 9], ...t2 }, `hud`, o.hud);
  }
}, ie = class extends g {
  sel;
  face = null;
  constructor(e2, n2, r2, i2 = false) {
    super(e2, { dir: `col`, align: `center`, gap: 1, pad: [3, 5], minW: ee(e2, 28, 32), ...n2 }), i2 && (this.face = this.add(new m(e2, { abs: { x: 0, y: 0 } }, ...z(false)))), this.sel = this.add(i2 ? new m(e2, { abs: { x: 0, y: 0 } }, ...z(true)) : new m(e2, { abs: { x: -2, y: -2 } }, `kd-pk-on`, { r: _.md + 2, fill: l.gold100 })), this.onTap(() => {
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
}, ae = { gold: { fill: [[0, l.gold200], [0.6, l.gold400], [1, l.gold500]], ink: l.gold900 }, rose: { fill: [[0, l.rose500], [1, l.rose700]], ink: `#ffffff` }, dark: { fill: p(0.6), ink: `#ffffff` } }, oe = class extends m {
  tx;
  constructor(e2, t2, n2, r2, i2 = [1, 8], a2, o2) {
    let s2 = ae[n2];
    super(e2, { dir: `row`, align: `center`, pad: i2, ...t2 }, `kd-tag-${n2}${o2 ? `-${Math.round(o2)}` : ``}`, { r: o2 ?? _.sm, fill: s2.fill, drop: [[2, 0, p(0.25)]] }), this.tx = this.add(new C(e2, {}, { px: a2 ?? e2.fs(`xs`), weight: 800, color: s2.ink }, 1.5, 0, r2));
  }
}, se = class extends w {
  f = 0;
  col;
  constructor(e2, t2, n2, r2 = 5) {
    super(e2, { h: r2, ...t2 }, (e3, t3, n3, r3) => {
      let i2 = Math.min(_.sm * t3, r3 / 2);
      e3.save(), e3.beginPath(), e3.roundRect(0, 0, n3, r3, i2), e3.clip(), e3.fillStyle = l.sky100, e3.fillRect(0, 0, n3, r3), e3.shadowColor = p(0.28), e3.shadowBlur = 3 * t3, e3.shadowOffsetY = 1 * t3, e3.beginPath(), e3.rect(-20 * t3, -20 * t3, n3 + 40 * t3, r3 + 40 * t3), e3.roundRect(0, 0, n3, r3, i2), e3.fillStyle = `#000`, e3.fill(`evenodd`), e3.shadowColor = `transparent`;
      let a2 = n3 * Math.max(0, Math.min(1, this.f));
      if (a2 > 0) {
        let t4 = e3.createLinearGradient(0, 0, 0, r3);
        t4.addColorStop(0, f(this.col, 60, `#ffffff`)), t4.addColorStop(1, this.col), e3.fillStyle = t4, e3.fillRect(0, 0, a2, r3);
      }
      e3.restore();
    }), this.col = n2;
  }
  set(e2, t2 = this.col) {
    this.f = e2, this.col = t2, this.update(`${Math.round(e2 * 400)}|${t2}`);
  }
}, Q = class extends g {
  items;
  ngoc;
  constructor(e2, t2, n2, r2, i2 = `sm`, a2) {
    super(e2, { dir: `row`, align: `center`, gap: 6, minH: 18, ...t2 }), this.items = this.add(new D(e2, {}, { amount: 0, glyph: n2, label: r2, size: i2, ...a2 ?? {} })), this.ngoc = this.add(new D(e2, {}, { amount: 0, cur: `ngoc`, size: i2, ...a2 ?? {} }));
  }
  set(e2, t2, n2) {
    this.items.shown = e2.items > 0, this.items.set({ amount: e2.items, ...n2 ? { label: n2 } : {} }), this.ngoc.shown = e2.ngoc > 0, this.ngoc.set({ amount: e2.ngoc, have: t2 });
  }
};
function ce(e2, t2, r2, i2, a2, o2, s2 = 700, c2, l2 = {}) {
  let u2 = c2 && !n.narrow && !n.short ? Math.max(o2, 500) : o2;
  E(e2, t2, (e3, t3, n2) => {
    $(e3, n2, (n2.top.lay.w ?? u2) - 30, r2, i2, a2, s2, c2, l2, false);
  }, { width: u2, place: `side` });
}
function $(e2, t2, r2, i2, a2, o2, s2 = 700, c2, u2 = {}, d2 = false) {
  let f2 = !!c2 && !n.narrow && !n.short && !d2, y2 = !!c2 && n.narrow && !n.short, x2 = n.short, S2 = n.narrow;
  if (e2.lay.gap = x2 ? 4 : 8, !d2) {
    let a3 = e2.add(new g(t2, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] })), s3 = x2 ? 26 : f2 ? 44 : u2.medal ? S2 ? 34 : 40 : 32;
    u2.medal ? a3.add(new O(t2, {}, { size: s3, icon: u2.medal })) : a3.add(new m(t2, { w: s3, h: s3, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `odds-disc`, { r: _.pill, fill: [[0, `#ffffff`], [1, l.sky100]], drop: [[2, 0, p(0.16)]] })).add(new b(t2, Math.round(s3 * 0.68), `scroll-unfurled`)), a3.add(new C(t2, { shrink: 1 }, { px: t2.fs(n.short ? `lg` : `xl`), weight: 800, color: v.title }, 1.25, 0, i2)).setWrap(r2 - 24 - s3 - 8 - (c2 ? 34 : 0)), c2 && a3.add(new A(t2, {}, i2, [o2], f2 ? 28 : 24));
  }
  d2 && c2?.pity && e2.add(new m(t2, { dir: `col`, align: `stretch`, pad: [8, 14] }, `odds-pity`, { r: _.lg, fill: [[0, `#fffaf0`], [1, `#fbefd3`]], drop: [[2, 0, p(0.1)]] })).add(new B(t2, {}, { px: t2.fs(`sm`), weight: 800, color: v.title }, l.gold500, { h: 8 })).set(c2.pity.done, c2.pity.max, c2.pity.text);
  let w2 = null, T2 = null;
  if (a2.forEach((n2) => {
    let i3 = !!n2.gold;
    (!w2 || T2 !== i3) && (w2 = e2.add(new m(t2, { dir: `col`, align: `stretch`, gap: 0, pad: x2 ? [2, 8] : [4, 10] }, i3 ? `odds-gold` : `odds-plain`, i3 ? { r: _.lg, fill: [[0, `#fff7dc`], [1, `#ffeec0`]] } : null)), T2 = i3, c2?.groups && k(w2, c2.groups[+!i3], y2 ? 13 : f2 ? 17 : void 0));
    let a3 = w2.add(new g(t2, { dir: `row`, justify: `between`, align: `center`, gap: 10, pad: x2 ? [1, 0] : [3, 0] })), o3 = n2.icon ? S2 ? 28 : 34 : 0;
    if (n2.icon && !c2) {
      let e3 = a3.add(new g(t2, { dir: `row`, align: `center`, gap: 8, shrink: 1, grow: 1 }));
      e3.add(new b(t2, o3, n2.icon)), e3.add(new C(t2, { shrink: 1 }, { px: t2.fs(S2 ? `sm` : `md`), weight: i3 ? Math.max(s2, 800) : 700, color: i3 ? l.gold800 : v.title }, 1.3, 2, n2.name)).setWrap(r2 - (x2 ? 16 : 20) - 96 - o3 - (n2.tag ? 76 : 0)), n2.tag && e3.add(new m(t2, { dir: `row`, align: `center`, pad: [1, 7], shrink: 0 }, `odds-tag`, { r: _.pill, fill: [[0, l.gold100], [1, l.gold300]], drop: [[1, 0, p(0.14)]] })).add(new h(t2, {}, { px: t2.fs(`xs`), weight: 800, color: l.gold900 }, n2.tag));
    } else if (n2.icon) {
      let e3 = a3.add(new g(t2, { dir: `row`, align: `center`, gap: 6, shrink: 1, grow: 1 })), o4 = f2 ? 24 : y2 ? N(18) : 20;
      e3.add(new b(t2, o4, n2.icon)), e3.add(new C(t2, { shrink: 1 }, { px: f2 ? M(t2, 17) : y2 ? P(t2, 12) : t2.fs(S2 ? `xs` : `sm`), weight: i3 ? Math.max(s2, 800) : 600, color: i3 ? l.gold800 : v.title }, 1.3, 2, n2.name)).setWrap(r2 - (x2 ? 16 : 20) - (f2 ? 90 : 70) - o4 - 6);
    } else a3.add(new C(t2, { shrink: 1 }, { px: f2 ? M(t2, 17) : y2 ? P(t2, 12) : t2.fs(S2 ? `xs` : `sm`), weight: i3 ? Math.max(s2, 800) : 600, color: i3 ? l.gold800 : v.title }, 1.3, 2, n2.name)).setWrap(r2 - (x2 ? 16 : 20) - (f2 ? 90 : 70));
    a3.add(new h(t2, { shrink: 0 }, { px: f2 ? M(t2, 20) : y2 ? P(t2, 13) : t2.fs(S2 ? `sm` : `md`), weight: 800, color: v.title }, n2.pct));
  }), !c2 || d2) {
    e2.add(new m(t2, { dir: `col`, align: `stretch`, pad: x2 ? [4, 8] : [6, 10] }, `odds-note`, { r: _.md, fill: l.sky100 })).add(new C(t2, {}, { px: t2.fs(`xs`), weight: 600, color: v.body }, x2 ? 1.3 : 1.45, 0, o2)).setWrap(r2 - (x2 ? 16 : 20));
    return;
  }
  if (c2.pity && e2.add(new m(t2, { dir: `col`, align: `stretch`, pad: x2 ? [4, 10] : [8, 14] }, `odds-pity`, { r: _.lg, fill: [[0, `#fffaf0`], [1, `#fbefd3`]], drop: [[2, 0, p(0.1)]] })).add(new B(t2, {}, { px: f2 ? M(t2, 17) : y2 ? P(t2, 13) : t2.fs(`sm`), weight: 800, color: v.title }, l.gold500, { h: f2 ? 12 : 8 })).set(c2.pity.done, c2.pity.max, c2.pity.text), c2.facts?.length) {
    let n2 = e2.add(new R(t2, { w: r2 }, 6, 6, `start`));
    for (let [e3, r3] of c2.facts) n2.add(F(t2, e3, r3));
  }
}
function le(e2, t2 = {}) {
  let n2 = e2.k, r2 = e2.w * (t2.ox ?? 0.5) * n2, i2 = e2.h * (t2.oy ?? 0.5) * n2, a2 = t2.sx ?? 1, o2 = t2.sy ?? 1, s2 = (t2.rot ?? 0) * Math.PI / 180, c2 = Math.cos(s2), l2 = Math.sin(s2), u2 = r2 - (c2 * a2 * r2 - l2 * o2 * i2), d2 = i2 - (l2 * a2 * r2 + c2 * o2 * i2);
  e2.c.setRotation(s2).setScale(a2, o2).setAlpha(t2.a ?? 1).setPosition(Math.round((e2.x + (e2.lay.dx ?? 0) + (t2.tx ?? 0)) * n2 + u2), Math.round((e2.y + (e2.lay.dy ?? 0) + (t2.ty ?? 0)) * n2 + d2));
}
export { U as _, se as a, J as c, G as d, H as f, Z as g, Y as h, ie as i, q as l, ce as m, V as n, X as o, $ as p, re as r, oe as s, Q as t, K as u, le as v };
