// Thiên Kiếp Lục — src/game/core/act.js
import { El as e, Qs as t, dg as n, lp as r, qf as i } from "../data/maps.kd.js";
import { i as a, n as o } from "../data/artIndex.kd.js";
import { S as s, _ as c, d as l, v as u } from "./t.kd.js";
import { r as d } from "./session.js";
import { t as f } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { a as p } from "./indexClient.kd.js";
import { h as m } from "../data/reward.kd.js";
import { o as h } from "../network/net.kd.js";
import "../engine/dpr.js";
import { C as ee } from "../ui/copy.kd.js";
import { B as g } from "./assets.kd.js";
import { Z as _, dt as v, et as y, i as b, n as x, r as S, ut as C } from "../ui/node.kd.js";
import { r as w } from "../ui/parts.kd.js";
import { I as T } from "../ui/layout.kd.js";
import { M as E, P as D, S as O, c as k } from "../ui/pop.kd.js";
import { a as A } from "../ui/scroll.kd.js";
import { t as j } from "../ui/controls.kd.js";
import { B as M, D as N, Lt as P, P as F } from "../ui/window.kd.js";
import { t as I } from "../data/item.kd.js";
import { t as L } from "./art.kd.js";
import { d as R, t as z, u as B } from "../ui/parts.kd2.js";
import { l as V, r as H, s as te } from "./pops.kd.js";
var U = (t2) => (e[t2.id] ? f.cos(t2.id) : i[t2.id] ? f.sword(t2.id) : r[t2.id] ? f.companion(t2.id) : f.item(t2.id)) + (t2.n ? ` ×${l(t2.n)}` : ``), W = (t2) => e[t2]?.slot === `outfit` || !!i[t2]?.hidden || i[t2]?.src === `gacha` || r[t2]?.tier === `than`, G = (e2) => W(e2) ? y.value : v(n[3].color), K = (t2) => {
  let n2 = e[t2];
  return n2?.slot === `frame` ? o(`frame/${t2}`) : n2?.slot === `bg` ? a(`bg/${t2}`) : i[t2] ? o(`ride/${t2}`) : r[t2] ? o(g(t2)) : null;
}, q = (e2) => c(`ui.kd.ago`, { t: ee(Math.max(6e4, p.sec - e2.at)) }), J = (e2) => `${e2.name}|${e2.id}|${e2.at}|${e2.n ?? 0}`;
function Y(e2, t2, n2) {
  let r2 = e2.fs(`xs`);
  for (let i2 of c(`ui.kd.feedLine.${n2.via ?? `xam`}`, { name: ``, item: `` }).split(/(\u0001|\u0002)/)) i2 === `` ? t2.add(new x(e2, { shrink: 0 }, { px: r2, weight: 800, color: n2.name === d.name ? _.jade700 : y.title }, n2.name)) : i2 === `` ? t2.add(new x(e2, { shrink: 1 }, { px: r2, weight: 800, color: G(n2.id) }, U(n2))) : i2 && t2.add(new x(e2, { shrink: 0 }, { px: r2, weight: 500, color: y.body }, i2));
}
function X(n2, r2) {
  h(`kdFeed`, {});
  let i2 = r2.add(new S(n2, { dir: `col`, align: `stretch`, gap: 2 })), a2 = `-`, o2 = () => {
    let r3 = m.kdFeed.slice(0, 8), o3 = `${r3.map(J).join(`;`)}|${s.locale}`;
    if (o3 !== a2) {
      a2 = o3, i2.clear(), r3.length || i2.add(new E(n2, {}, { px: n2.fs(`xs`), weight: 500, color: y.body }, 1.45, 0, c(`ui.kd.feedEmpty`)));
      for (let a3 of r3) {
        let r4 = i2.add(new S(n2, { dir: `row`, align: `center`, gap: 6, h: 22 })), o4 = r4.add(new S(n2, { w: 22, h: 20, dir: `row`, align: `center`, justify: `center`, shrink: 0 })), s2 = K(a3.id);
        s2 ? o4.add(new L(n2, { w: 22, h: 20 }, s2)) : o4.add(new P(n2, t[a3.id]?.icon ?? (e[a3.id] ? `y-lenh` : `ky-duyen`), 18)), Y(n2, r4.add(new S(n2, { dir: `row`, align: `center`, grow: 1, shrink: 1 })), a3), r4.add(new x(n2, { shrink: 0 }, { px: n2.fs(`xs`), weight: 500, color: y.sub }, q(a3)));
      }
      n2.dirty();
    }
  };
  o2(), i2.c.once(`destroy`, T(o2));
}
function Z(e2, t2, n2, r2, i2) {
  let a2 = r2 === 100 ? n2.cost(r2).ngoc : 0, o2 = () => {
    i2?.() !== false && n2.draw(r2);
  };
  if (!a2) return o2();
  F(e2, t2 ? A(t2) : { x: e2.scale.width / 2, y: e2.scale.height / 2, w: 0, h: 0 }, { title: c(`ui.kd.askTitle`, { n: r2 }), icon: `tien-ngoc`, price: a2, cur: `ngoc`, have: m.wallet.ngoc, confirmLabel: c(`ui.kd.askGo`, { n: l(a2) }), body: (e3, t3, n3, r3) => {
    e3.add(N(t3, r3, c(`ui.kd.askNote`), _.ink700));
  }, onconfirm: () => {
    k(), o2();
  } });
}
var Q = class extends S {
  b1;
  b10;
  b100;
  c1;
  c10;
  c100;
  fr;
  note;
  cols;
  onFree;
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, gap: 2 });
    let i2 = this.add(new S(e2, { dir: `row`, align: `start`, gap: 6 })), a2 = r2 === `lg` ? `lg` : `sm`, o2 = i2.add(new S(e2, { dir: `col`, align: `center`, gap: 2 })), s2 = i2.add(new S(e2, { dir: `col`, align: `center`, gap: 2 })), c2 = i2.add(new S(e2, { dir: `col`, align: `center`, gap: 2 }));
    this.cols = [o2, s2, c2], this.b1 = o2.add(new j(e2, {}, { variant: `line`, text: ` `, size: r2 })), this.c1 = o2.add(new z(e2, {}, t2, n2, a2)), this.fr = o2.add(new E(e2, { minH: 18 }, { px: e2.fs(`xs`), weight: 800, color: y.value, align: `center` }, 1.2, 2)), this.fr.onTap(() => this.onFree?.()), this.b10 = s2.add(new j(e2, {}, { variant: `gold`, text: ` `, size: r2 })), this.c10 = s2.add(new z(e2, {}, t2, n2, a2)), this.b100 = c2.add(new j(e2, {}, { variant: `line`, text: ` `, size: r2 })), this.c100 = c2.add(new z(e2, {}, t2, n2, a2)), this.note = this.add(new x(e2, { minH: 18 }, { px: e2.fs(r2 === `lg` ? `md` : `xs`), weight: 800, color: y.value })), this.note.onTap(() => this.onFree?.()), this.note.shown = false;
  }
  fit(e2) {
    let t2 = Math.max(0, (e2 - 12) / 3);
    for (let e3 of this.cols) e3.lay.w = t2;
    this.b1.lay.w = t2, this.b10.lay.w = t2, this.b100.lay.w = t2, this.note.lay.w = e2, this.fr.setWrap(t2);
    for (let e3 of [this.c1, this.c10, this.c100]) e3.lay.dir = `col`, e3.lay.gap = 0;
  }
  sync(e2, t2, n2, r2, i2, a2) {
    this.c1.shown = !!e2, e2 && this.c1.set(e2, r2, a2), this.fr.shown = !e2, e2 || (this.fr.text = i2), this.note.shown = !!e2 && !!i2, e2 && i2 && (this.note.text = i2), this.c10.set(t2, r2, a2), this.c100.set(n2, r2, a2);
  }
};
function ne(e2, t2, n2, r2, i2, a2 = 0) {
  let o2 = new I(e2, {}, { size: r2, compare: false });
  o2.item = { uid: i2, id: n2.id, qty: n2.qty, bound: true }, $(e2, t2, o2, f.item(n2.id), a2);
}
function $(e2, t2, n2, r2, i2 = 0) {
  if (!i2) {
    t2.add(n2);
    return;
  }
  let a2 = t2.add(new b(e2, { dir: `col`, align: `center`, gap: 2, pad: [3, 2, 3, 2], shrink: 1, w: i2 }, `mau-chip`, M));
  a2.add(n2);
  let o2 = e2.fs(`micro`), s2 = i2 - 4, c2 = a2.add(new E(e2, {}, { px: o2, weight: 700, color: y.title, align: `center` }, 1.15, 2, r2));
  D(c2, o2, s2, 0.75), c2.setWrap(s2);
}
function re(e2, t2, n2) {
  te(e2, { title: c(`ui.kd.detail`), icon: `scroll-unfurled`, w: [594, 327], gap: [10, 6], pad: [[11, 6], [12, 8], [12, 8], [12, 8]] }, (e3, t3, r2, i2) => {
    let a2 = u.narrow;
    e3.add(new E(t3, {}, { px: t3.fs(`md`), weight: 800, color: y.title }, 1.25, 0, n2.title)).setWrap(r2);
    let o2 = [...n2.oddsTab ? [`odds`] : [], `rules`, ...n2.feed ? [`feed`] : []], s2 = { odds: c(`ui.kd.odds`), rules: c(`ui.kd.rulesTab`), feed: c(`ui.kd.feed`) }, l2 = e3.add(new S(t3, { dir: `row`, gap: B(t3, H([9, 6])) })), d2 = e3.add(new S(t3, { dir: `col`, align: `stretch`, gap: 10 })), f2 = o2.map((e4) => [e4, l2.add(new j(t3, { h: B(t3, H([32, 21])), ...a2 ? { grow: 1, basis0: true } : {} }, { variant: `line`, text: s2[e4], dims: { ...a2 ? {} : { minW: B(t3, 132) }, pad: [0, B(t3, H([18, 6]))] }, px: R(t3, H([17, 11])) }, () => p2(e4)))]), p2 = (e4) => {
      for (let [t4, n3] of f2) n3.set({ variant: t4 === e4 ? `gold` : `line` });
      if (d2.clear(), e4 === `odds` && n2.oddsTab) V(d2, t3, r2, n2.oddsTab.rows, n2.oddsTab.note, n2.oddsTab.extra?.pity, n2.oddsTab.extra?.groups);
      else if (e4 === `feed`) X(t3, d2);
      else {
        n2.lore && d2.add(new E(t3, {}, { px: t3.fs(`sm`), weight: 500, color: y.body }, 1.45, 0, n2.lore)).setWrap(r2), n2.build?.(d2, t3, r2);
        for (let [e5, i3] of n2.rules) {
          if (!i3) continue;
          let n3 = d2.add(new S(t3, { dir: `row`, align: `start`, gap: 8 }));
          n3.add(new w(t3, 22, e5)), n3.add(new E(t3, { shrink: 1 }, { px: t3.fs(`sm`), weight: 500, color: y.body }, 1.45, 0, i3)).setWrap(r2 - 22 - 8);
        }
      }
      t3.dirty();
    };
    if (p2(o2[0]), n2.extra?.(i2, t3), n2.odds && !n2.oddsTab) {
      let e4 = n2.odds;
      i2.add(new j(t3, {}, { variant: `line`, icon: `scroll-unfurled`, text: c(`ui.kd.odds`) }, () => e4()));
    }
  });
}
function ie(e2, t2, n2) {
  let r2 = t2.add(new S(e2, { dir: `col`, align: `stretch`, gap: 5 }));
  return r2.add(new x(e2, {}, { px: e2.fs(`sm`), weight: 800, color: y.title }, n2)), r2;
}
var ae = class extends S {
  btn;
  inner;
  lb;
  cost;
  fr;
  label;
  form;
  glyph;
  pic = null;
  nm = null;
  constructor(e2, t2, n2, r2, i2, a2) {
    super(e2, {});
    let o2 = !u.short, s2 = u.narrow && o2, c2 = a2?.kind === `row`;
    this.label = r2, this.form = a2, this.glyph = n2, this.btn = this.add(new j(e2, { abs: { x: 0, y: 0 }, h: 1 }, { variant: t2 ? `gold` : `line`, text: ` `, rect: !c2 }, () => {
    })), this.inner = this.add(new S(e2, { abs: { x: 0, y: 0 }, dir: c2 ? `row` : `col`, align: `center`, justify: `center`, gap: a2?.gap ?? 0 })), a2?.kind === `lead` && (this.pic = this.add(new P(e2, n2, Math.round(a2.lead ?? 24)))), this.lb = new x(e2, {}, { px: i2?.px ?? e2.fs(s2 ? `x3` : o2 ? `x2` : `md`), weight: 900, color: _.navy950 }), this.cost = new z(e2, {}, n2, r2, o2 ? `lg` : `sm`, i2 ? { px: i2.cpx, pic: i2.pic } : void 0), this.fr = new x(e2, {}, { px: e2.fs(o2 ? `md` : `xs`), weight: 800, color: _.gold700 }), this.pic && (this.nm = new x(e2, {}, { px: i2?.cpx ?? e2.fs(`lg`), weight: 900, color: _.navy950 }));
    for (let e3 of c2 ? [this.cost, this.lb, this.fr] : [this.lb, ...this.nm ? [this.nm] : [], this.cost, this.fr]) this.inner.add(e3);
  }
  size(e2, t2) {
    if (this.lay.w = e2, this.lay.h = t2, this.inner.lay.w = e2, this.inner.lay.h = t2, this.pic && this.form?.kind === `lead`) {
      let n3 = this.form.lead ?? 24, r2 = this.form.padL ?? e2 * 0.12;
      this.pic.lay.abs = { x: r2, y: (t2 - n3) / 2 }, this.inner.lay.abs = { x: r2 + n3, y: 0 }, this.inner.lay.w = e2 - r2 - n3 - r2 * 0.5;
    }
    let n2 = this.btn.lay.h;
    this.btn.lay.w = e2, this.btn.lay.minW = e2, this.btn.lay.h = t2, n2 !== t2 && this.btn.refresh(), this.btn.measure();
  }
  set(e2, t2, n2, r2, i2, a2, o2 = this.label) {
    this.lb.text = e2;
    let s2 = !!this.pic && !!this.nm && !!t2 && !(t2.items > 0 && t2.ngoc > 0);
    if (this.cost.shown = !!t2 && !s2, t2 && this.cost.set(t2, n2, o2), this.fr.shown = !t2, this.fr.text = r2, this.pic && this.nm) {
      let e3 = !!t2 && !t2.items;
      this.nm.shown = s2, s2 && (this.nm.text = l(e3 ? t2.ngoc : t2.items), this.nm.style({ color: e3 && t2.ngoc > n2 ? _.danger : _.navy950 })), this.pic.name(e3 ? `tien-ngoc` : this.glyph);
    }
    this.btn.set({ variant: a2 ? `gold` : `line`, busy: i2 }), this.inner.shown = !i2;
  }
}, oe = class extends b {
  n;
  pts;
  buy;
  constructor(e2, t2, n2, r2, i2, a2 = false) {
    super(e2, { dir: a2 ? `col` : `row`, align: a2 ? `end` : `center`, gap: i2.gap, pad: i2.pad }, `kd-wallet-${Math.round(i2.rad)}`, { r: i2.rad, fill: `rgba(36,30,72,0.55)`, inset: [[1, `rgba(255,255,255,0.32)`]] });
    let o2 = this.add(new S(e2, { dir: `row`, align: `center`, gap: Math.round(i2.gap * 0.6) }));
    o2.add(new P(e2, t2, i2.ic)), this.n = o2.add(new x(e2, {}, { px: i2.px, weight: 800, color: `#ffffff` })), this.buy = o2.add(new j(e2, { w: i2.plusW, h: i2.plusH }, { size: `xs`, variant: `line`, text: ``, dims: { w: i2.plusW, h: i2.plusH } }, () => r2(this.buy)));
    let s2 = Math.round(i2.plusH * 0.5);
    this.buy.add(new O(e2, { w: s2, h: s2, abs: { x: (i2.plusW - s2) / 2, y: (i2.plusH - s2) / 2 - i2.plusH * 0.03 } }, (e3, t3, n3, r3) => {
      e3.strokeStyle = _.navy900, e3.lineWidth = n3 * 0.22, e3.lineCap = `round`;
      let i3 = n3 * 0.12;
      e3.beginPath(), e3.moveTo(n3 / 2, i3), e3.lineTo(n3 / 2, r3 - i3), e3.moveTo(i3, r3 / 2), e3.lineTo(n3 - i3, r3 / 2), e3.stroke();
    })), a2 || this.add(new b(e2, { w: Math.max(1.5, i2.ic * 0.06), h: Math.round(i2.ic * 0.8) }, `kd-wallet-sep`, { r: 1, fill: `rgba(255,255,255,0.6)` }));
    let c2 = this.add(new S(e2, { dir: `row`, align: `center`, gap: Math.round(i2.gap * 0.6) }));
    c2.add(new P(e2, n2, i2.ic)), this.pts = c2.add(new x(e2, {}, { px: i2.px, weight: 800, color: `#ffd76a` }));
  }
};
function se(e2, t2, n2, r2, i2 = false) {
  let a2 = new S(e2, { dir: `row`, align: `center`, gap: Math.round(n2.ic * 0.25), pad: [2, 2] });
  i2 && (a2.tapFloor = false, a2.tapMin = 26), a2.add(new P(e2, t2, n2.ic));
  let o2 = a2.add(new S(e2, { dir: `col`, align: `stretch`, gap: 1 })), s2 = o2.add(new x(e2, {}, { px: n2.px, weight: 800, color: `#ffffff`, halo: _.navy900 }));
  return n2.under && o2.add(new b(e2, { h: Math.max(1.5, n2.px * 0.09) }, `kd-link-under`, { r: 1, fill: `#ffffff`, drop: [[1, 0, C(0.5)]] })), a2.onTap(() => r2(a2)), [a2, s2];
}
export { se as a, ne as c, Z as i, $ as l, oe as n, re as o, Q as r, ie as s, ae as t };
