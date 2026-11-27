// Thiên Kiếp Lục — src/game/ui/bag.kd.js
import { r as e } from "../core/rolldownRuntime.kd.js";
import { Qs as t } from "../data/maps.kd.js";
import { _ as n, d as r, v as i } from "../core/t.kd.js";
import "../data/shared.kd.js";
import { t as a } from "../engine/phaser.kd.js";
import { Z as o, et as s, n as c, r as l } from "./node.kd.js";
import { r as u } from "./parts.kd.js";
import { D as d } from "./layout.kd.js";
import { S as f, f as p, k as m, s as h } from "./pop.kd.js";
import { B as g, D as _, T as v, i as y, t as b } from "./controls.kd.js";
import { H as x, Lt as S, g as C, it as w, m as T, rt as E, y as D } from "./window.kd.js";
import { bi as O, t as k } from "../data/item.kd.js";
var A = e(a(), 1), j = class extends l {
  cells = [];
  spare = [];
  o;
  size = 0;
  n = 0;
  bind = null;
  used = -1;
  fix = null;
  src = -1;
  constructor(e2, t2, n2) {
    super(e2, t2), this.o = n2;
  }
  sync(e2, t2) {
    this.n = e2, this.bind = t2, this.size ||= this.o.fit(this.o.width()).size, this.pool(), this.cells.forEach((e3, n2) => t2(e3, n2));
  }
  pool() {
    for (; this.cells.length > this.n; ) {
      let e2 = this.cells.pop();
      this.o.keepCells ? (e2.shown = false, this.spare.push(e2)) : this.remove(e2);
    }
    for (; this.cells.length < this.n; ) {
      let e2 = this.spare.pop();
      e2 ? (e2.shown = true, this.cells.push(e2)) : this.cells.push(this.add(this.o.make(this.size)));
    }
  }
  intrinsic() {
    let e2 = this.o.width();
    e2 !== this.src && (this.src = e2, this.fix = null);
    let t2 = this.used = this.fix ?? e2, { cols: n2, size: r2 } = this.o.fit(t2);
    if (Math.abs(r2 - this.size) > 0.25) {
      this.size = r2;
      for (let e3 of this.cells.splice(0)) this.remove(e3);
      for (let e3 of this.spare.splice(0)) this.remove(e3);
      this.pool(), this.bind && this.cells.forEach((e3, t3) => this.bind(e3, t3));
    }
    for (let e3 of this.kids) e3.shown && e3.measure();
    let i2 = Math.ceil(this.cells.length / Math.max(1, n2)), a2 = this.o.rowGap ?? this.o.gap;
    return [t2, i2 ? i2 * r2 + (i2 - 1) * a2 : 0];
  }
  arrange(e2, t2, n2, r2) {
    this.x = e2, this.y = t2, this.w = n2, this.h = r2;
    let i2 = this.k;
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, O(this));
    let { cols: a2, size: o2 } = this.o.fit(n2), s2 = this.o.gap, c2 = this.o.rowGap ?? s2, l2 = this.o.center ? Math.max(0, (n2 - (a2 * o2 + (a2 - 1) * s2)) / 2) : 0;
    this.cells.forEach((e3, t3) => {
      let n3 = Math.floor(t3 / a2), r3 = t3 % a2;
      e3.arrange(l2 + r3 * (o2 + s2), n3 * (o2 + c2), o2, o2);
    });
    for (let e3 of this.kids) if (e3.shown && e3.lay.abs) {
      let t3 = e3.lay.abs;
      e3.arrange(t3.x ?? (t3.r === void 0 ? 0 : n2 - t3.r - e3.mw), t3.y ?? (t3.b === void 0 ? 0 : r2 - t3.b - e3.mh), e3.mw, e3.mh);
    }
    this.paint();
  }
}, M = (e2, t2) => (n2) => ({ cols: e2, size: Math.max(8, (n2 - t2 * (e2 - 1)) / e2) }), N = (e2, t2) => (n2) => {
  let r2 = Math.max(1, Math.floor((n2 + t2) / (e2 + t2)));
  return { cols: r2, size: (n2 - t2 * (r2 - 1)) / r2 };
}, P = (e2, t2) => (n2) => ({ cols: Math.max(1, Math.floor((n2 + t2) / (e2 + t2))), size: e2 }), F = class extends l {
  constructor(e2, t2) {
    super(e2, { w: 16, h: 16, dir: `row`, align: `center`, justify: `center`, ...t2 }), this.add(new f(e2, { abs: { x: 0, y: 0 }, w: 16, h: 16 }, (e3, t3, n2, r2) => {
      e3.fillStyle = o.success, e3.beginPath(), e3.arc(n2 / 2, r2 / 2, n2 / 2, 0, Math.PI * 2), e3.fill();
    })), this.add(new u(e2, 14, `check-mark`)).img.setTint(16777215).setTintMode(A.TintModes.FILL);
  }
}, I = class extends l {
  cell;
  tag = null;
  ck = null;
  coinN = null;
  constructor(e2, t2, n2 = {}) {
    super(e2, { w: t2 * (n2.k ?? d()), h: t2 * (n2.k ?? d()) }), this.cell = this.add(new k(e2, { abs: { x: 0, y: 0 } }, { size: t2, ...n2 }));
  }
  set fresh(e2) {
    e2 && !this.tag && (this.tag = this.add(new T(this.root, { abs: { r: -2, y: -4 }, pad: [0, 4] }, `gold`, n(`ui.item.new`)))), this.tag && (this.tag.shown = e2, e2 && (this.tag.tx.text = n(`ui.item.new`)));
  }
  set coin(e2) {
    e2 && !this.coinN && (this.coinN = this.add(new u(this.root, Math.round((this.lay.w ?? 48) * 0.3), `two-coins`)), this.coinN.lay.abs = { r: -2, y: -2 }), this.coinN && (this.coinN.shown = e2);
  }
  set check(e2) {
    e2 && !this.ck && (this.ck = this.add(new F(this.root, { abs: { r: -3, b: -3 } }))), this.ck && (this.ck.shown = e2);
  }
  intrinsic() {
    return this.cell.measure(), this.tag?.shown && this.tag.measure(), this.coinN?.shown && this.coinN.measure(), [this.lay.w, this.lay.h];
  }
}, L = class extends l {
  dis = false;
  poorV = false;
  lock;
  constructor(e2, t2, n2) {
    super(e2, { w: t2, h: t2 }), this.add(new m(e2, { abs: { x: 0, y: 0 } }, t2, false, `plain`, 1)).c.setAlpha(0.6), this.lock = this.add(new u(e2, Math.round(t2 * 0.5), `padlock`)), this.lock.lay.abs = { r: 1, b: 1 }, this.onTap(() => {
      this.dis || n2();
    });
  }
  set disabled(e2) {
    this.dis = e2, this.paintA();
  }
  set poor(e2) {
    this.poorV = e2, this.paintA();
  }
  paintA() {
    this.lock.c.setAlpha(this.dis || this.poorV ? 0.5 : 1);
  }
};
function R(e2, n2, a2) {
  let u2 = () => {
  }, d2 = a2.medal ? a2.zoom ?? v() : 1, f2 = a2.medal?.() ?? a2.icon ?? t[a2.inst?.id ?? a2.item?.() ?? ``]?.icon ?? `knapsack`;
  return { root: g(e2, n2, { width: a2.width ?? 300, title: a2.title, icon: f2, zoom: d2, place: `side`, over: p(e2, n2), cloud: !a2.medal && void 0, pad: [12, 14, 6, 14] }, (e3, t2, n3, p2) => {
    e3.lay.gap = 8;
    let m2 = () => a2.inst ?? (a2.item ? { uid: `ask-${a2.item()}`, id: a2.item(), qty: 1 } : void 0), g2 = E(i.narrow ? 37 : 64), { head: v2, cell: T2, col: k2 } = D(e3, n3, p2, a2.medal ? a2.bare ? {} : { icon: f2, medal: true } : { item: m2(), noPin: true });
    if (a2.medal && a2.bare) {
      let e4 = v2.add(new S(n3, f2, g2));
      v2.kids.splice(v2.kids.indexOf(e4), 1), v2.kids.unshift(e4);
    }
    let A2 = i.narrow ? 24 : 28;
    if (a2.help) {
      let [e4, t3] = a2.help();
      v2.add(new x(n3, { shrink: 0 }, e4, t3, A2));
    }
    let j2 = a2.sub ? k2.add(new c(n3, {}, { px: n3.fs(i.narrow ? `sm` : `md`), weight: 600, color: s.sub }, ``)) : null;
    v2.shown = !!(T2 || a2.medal || a2.help || j2);
    let M2 = null, N2 = null, P2 = e3.add(new l(n3, { dir: `col`, align: `stretch`, gap: 8 })), { acts: F2 } = C(t2, n3, void 0, a2.solo ? null : () => h(n3), void 0, !!a2.solo || !!a2.wrapActions), I2 = null, L2 = ``;
    u2 = () => {
      T2 && (T2.item = m2()), j2 && (j2.text = a2.sub()), P2.clear(), a2.body(P2, n3, p2), P2.shown = P2.kids.length > 0;
      let t3 = !!a2.danger?.(), s2 = a2.twice?.() || ``, u3 = !!a2.blocked?.(), f3 = a2.confirmLabel(), h2 = `${t3}|${s2}`;
      if (h2 !== L2 && (L2 = h2, I2 && F2.remove(I2), I2 = F2.add(s2 ? new y(n3, {}, { size: i.ctl, variant: t3 ? `danger` : `primary`, text: f3, confirm: s2, ...a2.solo?.icon && { icon: a2.solo.icon } }, () => a2.onconfirm()) : new b(n3, {}, { size: i.ctl, variant: t3 ? `danger` : `primary`, text: f3, ...a2.solo?.icon && { icon: a2.solo.icon } }, () => a2.onconfirm()))), I2.set({ text: f3, disabled: u3, reason: u3 ? a2.why?.() ?? `` : `` }), a2.medal) for (let e4 of F2.kids) e4 instanceof b && (e4.set({ dims: { h: E(i.narrow ? 36 : 44), minW: E(i.narrow ? 118 : 104) / d2 }, px: w(n3, i.narrow ? 18 : 20) }), d2 !== 1 && (e4.lay.shrink = 1));
      if (a2.solo) {
        let e4 = E(a2.solo.price ? i.narrow ? 53 : 54 : i.narrow ? 36 : 44);
        if (I2.set({ dims: { h: e4, minW: p2 } }), a2.solo.price) {
          let t4 = i.short ? e4 : _(n3, e4);
          (!M2 || M2.parent !== I2) && (M2 = I2.add(new l(n3, { abs: { x: 0, y: 0 }, w: p2, dir: `row`, align: `center`, justify: `center`, gap: 4 })), M2.add(new S(n3, `gems`, Math.round(E(i.narrow ? 16 : 20)))), N2 = M2.add(new c(n3, {}, { px: n3.fs(i.narrow ? `md` : `lg`), weight: 800, color: o.navy900 }, ``))), M2.lay.abs = { x: 0, y: t4 * 0.5 }, M2.lay.h = t4 * 0.4;
          let s3 = a2.solo.price();
          N2.text = r(s3), M2.shown = s3 > 0, I2.label.lay.dy = s3 > 0 ? -t4 * 0.2 : 0;
        }
      }
      O(e3);
    }, u2();
  }), refresh: () => u2() };
}
export { N as a, M as i, j as n, P as o, L as r, R as s, I as t };
