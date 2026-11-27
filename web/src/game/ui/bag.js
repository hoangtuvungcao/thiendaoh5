// Thiên Kiếp Lục — src/game/ui/bag.js
import { r as e } from "../core/rolldownRuntime.js";
import { _ as t, d as n, v as r } from "../core/i18nTranslator.js";
import { t as i } from "../engine/phaser.js";
import { Q as a, n as o, r as s, tt as c } from "./canvasFlexLayoutNode.js";
import { r as l } from "./parts.js";
import { D as u } from "./layout.js";
import { S as d, f, k as p, s as m } from "./pop.js";
import { D as h, E as g, O as _, i as v, k as y, t as b, y as x } from "./canvasButtonsAndInputs.js";
import { U as S, _ as C, at as w, it as T, x as E, y as D, zt as O } from "./window.js";
import { t as k, yi as A } from "../data/itemsAndEquipmentCatalog.js";
var j = e(i(), 1), M = class extends s {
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
    this.c.setPosition(Math.round((e2 + (this.lay.dx ?? 0)) * i2), Math.round((t2 + (this.lay.dy ?? 0)) * i2)), Math.abs(n2 - this.used) > 0.5 && (this.fix = n2, A(this));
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
}, N = (e2, t2) => (n2) => ({ cols: e2, size: Math.max(8, (n2 - t2 * (e2 - 1)) / e2) }), P = (e2, t2) => (n2) => {
  let r2 = Math.max(1, Math.floor((n2 + t2) / (e2 + t2)));
  return { cols: r2, size: (n2 - t2 * (r2 - 1)) / r2 };
}, F = (e2, t2) => (n2) => ({ cols: Math.max(1, Math.floor((n2 + t2) / (e2 + t2))), size: e2 }), I = class extends s {
  constructor(e2, t2) {
    super(e2, { w: 16, h: 16, dir: `row`, align: `center`, justify: `center`, ...t2 }), this.add(new d(e2, { abs: { x: 0, y: 0 }, w: 16, h: 16 }, (e3, t3, n2, r2) => {
      e3.fillStyle = a.success, e3.beginPath(), e3.arc(n2 / 2, r2 / 2, n2 / 2, 0, Math.PI * 2), e3.fill();
    })), this.add(new l(e2, 14, `check-mark`)).img.setTint(16777215).setTintMode(j.TintModes.FILL);
  }
}, L = class extends s {
  cell;
  tag = null;
  ck = null;
  coinN = null;
  constructor(e2, t2, n2 = {}) {
    super(e2, { w: t2 * (n2.k ?? u()), h: t2 * (n2.k ?? u()) }), this.cell = this.add(new k(e2, { abs: { x: 0, y: 0 } }, { size: t2, ...n2 }));
  }
  set fresh(e2) {
    e2 && !this.tag && (this.tag = this.add(new C(this.root, { abs: { r: -2, y: -4 }, pad: [0, 4] }, `gold`, t(`ui.item.new`)))), this.tag && (this.tag.shown = e2, e2 && (this.tag.tx.text = t(`ui.item.new`)));
  }
  set coin(e2) {
    e2 && !this.coinN && (this.coinN = this.add(new l(this.root, Math.round((this.lay.w ?? 48) * 0.3), `two-coins`)), this.coinN.lay.abs = { r: -2, y: -2 }), this.coinN && (this.coinN.shown = e2);
  }
  set check(e2) {
    e2 && !this.ck && (this.ck = this.add(new I(this.root, { abs: { r: -3, b: -3 } }))), this.ck && (this.ck.shown = e2);
  }
  intrinsic() {
    return this.cell.measure(), this.tag?.shown && this.tag.measure(), this.coinN?.shown && this.coinN.measure(), [this.lay.w, this.lay.h];
  }
}, R = class extends s {
  dis = false;
  poorV = false;
  lock;
  constructor(e2, t2, n2) {
    super(e2, { w: t2, h: t2 }), this.add(new p(e2, { abs: { x: 0, y: 0 } }, t2, false, `plain`, 1)).c.setAlpha(0.6), this.lock = this.add(new l(e2, Math.round(t2 * 0.5), `padlock`)), this.lock.lay.abs = { r: 1, b: 1 }, this.onTap(() => {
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
function z(e2, t2, i2) {
  let l2 = () => {
  }, u2 = i2.medal ? i2.zoom ?? h() : 1;
  return { root: _(e2, t2, (t3, d2, f2) => {
    let p2 = g(e2, i2.width ?? 300, u2) - 28;
    t3.lay.gap = 8;
    let h2 = () => i2.inst ?? (i2.item ? { uid: `ask-${i2.item()}`, id: i2.item(), qty: 1 } : void 0), _2 = T(r.narrow ? 37 : 64), { head: C2, cell: k2, title: j2, tw: M2 } = i2.medal ? i2.bare ? E(t3, f2, p2 - _2 - 12, {}, ``, w(f2, r.narrow ? 24 : 30)) : E(t3, f2, p2, { icon: i2.medal(), medal: true }, ``, w(f2, r.narrow ? 24 : 30)) : E(t3, f2, p2, { item: h2(), icon: i2.icon, noPin: true }, ``);
    if (i2.medal && i2.bare) {
      let e3 = C2.add(new O(f2, i2.medal(), _2));
      C2.kids.splice(C2.kids.indexOf(e3), 1), C2.kids.unshift(e3);
    }
    let N2 = r.narrow ? 24 : 28, P2 = i2.help ? M2 - N2 - 12 : M2;
    if (i2.help) {
      let [e3, t4] = i2.help();
      C2.add(new S(f2, { shrink: 0 }, e3, t4, N2));
    }
    let F2 = i2.sub ? j2.parent.add(new o(f2, {}, { px: f2.fs(r.narrow ? `sm` : `md`), weight: 600, color: c.sub }, ``)) : null, I2 = null, L2 = null, R2 = t3.add(new s(f2, { dir: `col`, align: `stretch`, gap: 8 })), { acts: z2 } = D(d2, f2, void 0, i2.solo ? null : () => m(f2), void 0, !!i2.solo), B = null, V = ``;
    l2 = () => {
      k2 && (k2.item = h2()), j2.text = i2.title(), x(j2, P2), F2 && (F2.text = i2.sub()), R2.clear(), i2.body(R2, f2, p2), R2.shown = R2.kids.length > 0;
      let e3 = !!i2.danger?.(), c2 = i2.twice?.() || ``, l3 = !!i2.blocked?.(), d3 = i2.confirmLabel(), m2 = `${e3}|${c2}`;
      if (m2 !== V && (V = m2, B && z2.remove(B), B = z2.add(c2 ? new v(f2, {}, { size: r.ctl, variant: e3 ? `danger` : `primary`, text: d3, confirm: c2, ...i2.solo?.icon && { icon: i2.solo.icon } }, () => i2.onconfirm()) : new b(f2, {}, { size: r.ctl, variant: e3 ? `danger` : `primary`, text: d3, ...i2.solo?.icon && { icon: i2.solo.icon } }, () => i2.onconfirm()))), B.set({ text: d3, disabled: l3, reason: l3 ? i2.why?.() ?? `` : `` }), i2.medal) for (let e4 of z2.kids) e4 instanceof b && (e4.set({ dims: { h: T(r.narrow ? 36 : 44), minW: T(r.narrow ? 118 : 104) / u2 }, px: w(f2, r.narrow ? 18 : 20) }), u2 !== 1 && (e4.lay.shrink = 1));
      if (i2.solo) {
        let e4 = T(i2.solo.price ? r.narrow ? 53 : 54 : r.narrow ? 36 : 44);
        if (B.set({ dims: { h: e4, minW: p2 } }), i2.solo.price) {
          let t4 = r.short ? e4 : y(f2, e4);
          (!I2 || I2.parent !== B) && (I2 = B.add(new s(f2, { abs: { x: 0, y: 0 }, w: p2, dir: `row`, align: `center`, justify: `center`, gap: 4 })), I2.add(new O(f2, `gems`, Math.round(T(r.narrow ? 16 : 20)))), L2 = I2.add(new o(f2, {}, { px: f2.fs(r.narrow ? `md` : `lg`), weight: 800, color: a.navy900 }, ``))), I2.lay.abs = { x: 0, y: t4 * 0.5 }, I2.lay.h = t4 * 0.4;
          let c3 = i2.solo.price();
          L2.text = n(c3), I2.shown = c3 > 0, B.label.lay.dy = c3 > 0 ? -t4 * 0.2 : 0;
        }
      }
      A(t3);
    }, l2();
  }, { width: i2.width ?? 300, place: `side`, over: f(e2, t2), ...u2 !== 1 && { zoom: u2 }, ...i2.medal && { cloud: false } }), refresh: () => l2() };
}
export { P as a, N as i, M as n, F as o, R as r, z as s, L as t };
