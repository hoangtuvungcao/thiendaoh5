// Thiên Kiếp Lục — src/game/data/reward.kd2.js
import { $c as e, Qs as t } from "./maps.kd.js";
import { _ as n, d as r, v as i } from "../core/t.kd.js";
import { lt as a } from "../hud/dmgRank.kd.js";
import "./shared.kd.js";
import { V as o, Z as s, i as c, n as l, nt as u, r as d } from "../ui/node.kd.js";
import { r as f } from "../ui/parts.kd.js";
import { D as p, E as m, g as h, t as g } from "../ui/layout.kd.js";
import { M as _, S as v, _ as y, k as b } from "../ui/pop.kd.js";
import { a as x } from "../ui/scroll.kd.js";
import { i as S, li as C, n as w } from "./item.kd.js";
import { w as T } from "../ui/tipModel.kd.js";
import { t as E } from "./money.kd.js";
var D = class extends d {
  slot;
  plated;
  constructor(n2, r2, i2, a2, o2) {
    let c2 = a2 * p();
    super(n2, { ...r2, w: c2, h: c2 });
    let l2 = t[i2.id], d2 = { uid: ``, id: i2.id, qty: i2.qty, q: i2.q, plus: i2.plus ?? 0, bound: i2.bound ? true : void 0, aff: [], titleUntil: i2.titleUntil }, f2 = (l2?.kind === `gear` ? e(i2.q ?? l2.fixedRarity ?? 0) : null)?.color;
    this.slot = this.add(new b(n2, { abs: { x: 0, y: 0 } }, a2)), this.slot.tint = f2, this.slot.setIcon(l2?.icon ?? ``), this.slot.count = i2.p ? `${Math.round(i2.p * 100)}%` : i2.qty > 1 ? String(i2.qty) : ``;
    let m2 = C(d2);
    this.slot.corner = m2.corner ?? ``, this.slot.glow = m2.glow, this.slot.aura = m2.aura, this.slot.run = m2.run, this.slot.plate = T(d2), this.plated = !!T(d2), i2.bound && this.add(new v(n2, { abs: { x: 0, y: 0 }, w: c2, h: c2 }, (e2, t2, n3, r3) => {
      let i3 = (f2 ? 2 : 1) * t2, a3 = 11 * t2;
      e2.save(), e2.beginPath(), e2.roundRect(i3, i3, n3 - i3 * 2, r3 - i3 * 2, Math.max(0, u.md * t2 - i3)), e2.clip();
      let o3 = (t3, r4) => {
        e2.beginPath(), e2.moveTo(n3 - i3 - a3 + t3, i3 + r4), e2.lineTo(n3 - i3 + t3, i3 + r4), e2.lineTo(n3 - i3 + t3, i3 + a3 + r4), e2.closePath(), e2.fill();
      };
      e2.fillStyle = `rgba(255,255,255,0.8)`, o3(-1 * t2, 1 * t2), e2.fillStyle = s.jade500, o3(0, 0), e2.restore();
    }, 0, () => `bound|${+!!f2}`));
    let h2 = () => S(this.scene, this, { item: d2 });
    this.onTap(o2 ?? h2, o2 ? h2 : void 0), w(this, d2);
  }
}, O = class extends d {
  constructor(e2, t2, n2, i2, o2) {
    let s2 = i2 * p();
    super(e2, { ...t2, w: s2, h: s2 });
    let c2 = this.add(new b(e2, { abs: { x: 0, y: 0 } }, i2));
    c2.setIcon(n2.glyph), c2.count = a(n2.amount);
    let l2 = () => y(this.scene, x(this), n2.name, r(n2.amount));
    this.onTap(o2 ?? l2, o2 ? l2 : void 0);
  }
}, k = class extends d {
  constructor(e2, t2, n2) {
    let r2 = n2.size * p();
    super(e2, { ...t2, h: r2 }), this.add(new f(e2, r2, n2.icon)).lay.abs = { x: 0, y: 0 };
    let a2 = { px: i.short ? n2.side ? e2.fs(`xs`) : Math.max(e2.fs(`xs`), m() * o() * e2.tz, r2 * e2.k * 0.45) : e2.fs(!n2.side && n2.size >= 40 ? `sm` : `xs`), weight: 900, color: `#ffffff`, halo: s.navy900, stroke: 3, shadowY: 0 }, c2 = r2;
    if (n2.count) {
      let t3 = this.add(new _(e2, { abs: { r: 0, b: 0 } }, n2.ink ? { px: a2.px, weight: 800, color: n2.ink } : a2, 1));
      t3.text = n2.count, t3.measure(), n2.side ? (t3.lay.abs = { x: r2 + 1, y: (r2 - t3.mh) / 2 }, c2 = r2 + 1 + t3.mw) : c2 = Math.max(r2, r2 * 0.55 + t3.mw);
    }
    if (n2.corner) {
      let t3 = this.add(new _(e2, { abs: { x: 0, y: 0 } }, { ...a2, color: s.gold200 }, 1));
      t3.text = n2.corner;
    }
    this.lay.w = c2;
    let l2 = n2.item;
    l2 && (this.onTap(() => S(this.scene, this, { item: l2 })), w(this, l2));
  }
};
function A(e2, t2, n2) {
  let r2 = e2(t2);
  if (r2.measure(), r2.mw <= n2) return r2;
  r2.destroy(), j = true;
  try {
    let a2 = Math.max(24, Math.floor((i.short ? t2 : h(Math.min(t2, g.gift))) * n2 / r2.mw));
    for (; ; ) {
      let t3 = e2(a2);
      if (t3.measure(), t3.mw <= n2 || a2 <= 24) return t3;
      t3.destroy(), a2 = Math.max(24, Math.min(a2 - 1, Math.floor(a2 * n2 / t3.mw)));
    }
  } finally {
    j = false;
  }
}
var j = false, M = /* @__PURE__ */ new WeakMap();
function N(e2, t2 = 2, n2 = s.sky400, r2 = false) {
  for (let i2 of e2) {
    let e3 = M.get(i2);
    e3 && i2.remove(e3.p), M.set(i2, { p: i2.add(new c(i2.root, { abs: { x: 0, y: 0 }, w: i2.lay.w, h: i2.lay.h }, `mau-cell-${t2}-${n2}`, { r: u.md, border: [t2, n2] })), auto: r2 });
  }
}
var P = (e2) => {
  let t2 = M.get(e2);
  t2?.auto && (t2.p.shown = false);
}, F = class extends d {
  cells = [];
  constructor(e2, t2, r2, a2 = i.short ? 38 : g.gift, o2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), !i.short && !o2.exact && (a2 = j ? Math.min(a2, g.gift) : h(a2));
    let c2 = o2.times ?? 1, u2 = o2.bound ?? true;
    for (let t3 of r2.items ?? []) this.cells.push(this.add(new D(e2, {}, { ...t3, qty: t3.qty * c2, p: c2 > 1 ? void 0 : t3.p, bound: t3.bound ?? (!t3.uid && u2) }, a2, o2.onclaim)));
    if (r2.khoa && this.cells.push(this.add(new O(e2, {}, { glyph: E.khoa, amount: r2.khoa * c2, name: n(`ui.money.khoa`) }, a2, o2.onclaim))), r2.ltThuong && this.cells.push(this.add(new O(e2, {}, { glyph: E.ltThuong, amount: r2.ltThuong * c2, name: n(`ui.money.ltThuong`) }, a2, o2.onclaim))), r2.tuVi && this.cells.push(this.add(new O(e2, {}, { glyph: `lightning-helix`, amount: r2.tuVi * c2, name: n(`ui.money.tuVi`) }, a2, o2.onclaim))), r2.linhThach && this.cells.push(this.add(new O(e2, {}, { glyph: E.linhThach, amount: r2.linhThach * c2, name: n(`ui.money.linhThach`) }, a2, o2.onclaim))), o2.rim !== false && N(this.cells.filter((e3) => !(e3 instanceof D && e3.plated)), a2 * p() < 44 ? 1.5 : 2, s.sky400, true), i.short) {
      let e3 = a2 * p(), t3 = this.cells.map((t4) => Math.max(0, ...t4.kids.filter((e4) => e4 instanceof b).flatMap((e4) => e4.kids).map((t5) => t5 instanceof l && t5.shown && t5.lay.abs?.r !== void 0 ? t5.mw + t5.lay.abs.r - e3 : 0))), n2 = Math.max(0, ...t3.slice(1));
      n2 > (this.lay.gap ?? 0) && (this.lay.gap = Math.ceil(n2)), (t3[0] ?? 0) > 0 && this.lay.pad === void 0 && (this.lay.pad = [0, 0, 0, Math.ceil(t3[0])]);
    }
  }
};
export { N as a, F as i, k as n, A as o, D as r, P as s, O as t };
