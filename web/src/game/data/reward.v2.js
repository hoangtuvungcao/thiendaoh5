// Thiên Kiếp Lục — src/game/data/reward.v2.js
import { Uc as e, Us as t } from "./maps.v2.js";
import { _ as n, d as r, v as i } from "../core/t.js";
import { lt as a } from "../hud/dmgRank.js";
import "./shared.v2.js";
import { n as o, o as s } from "../ui/theme.js";
import { F as c, n as l, r as u } from "../ui/node.js";
import { r as d } from "../ui/parts.v2.js";
import { E as f, T as p, h as m, t as h } from "../ui/layout.v2.js";
import { O as g, g as _, j as v, x as y } from "../ui/pop.v2.js";
import { a as b } from "../ui/scroll.v2.js";
import { t as x } from "./money.v2.js";
import { s as S } from "../core/palette.js";
import { Yn as C, i as w, n as T } from "./item.js";
var E = class extends u {
  slot;
  constructor(n2, r2, i2, a2, c2) {
    let l2 = a2 * f();
    super(n2, { ...r2, w: l2, h: l2 });
    let u2 = t[i2.id], d2 = { uid: ``, id: i2.id, qty: i2.qty, q: i2.q, plus: i2.plus ?? 0, bound: i2.bound, aff: [] }, p2 = (u2?.kind === `gear` ? e(i2.q ?? u2.fixedRarity ?? 0) : null)?.color;
    this.slot = this.add(new g(n2, { abs: { x: 0, y: 0 } }, a2)), this.slot.tint = p2, this.slot.setIcon(u2?.icon ?? ``), this.slot.count = i2.p ? `${Math.round(i2.p * 100)}%` : i2.qty > 1 ? String(i2.qty) : ``;
    let m2 = C(d2);
    this.slot.corner = m2.corner ?? ``, this.slot.glow = m2.glow, this.slot.aura = m2.aura, this.slot.run = m2.run, this.slot.plate = S(d2), i2.bound && this.add(new y(n2, { abs: { x: 0, y: 0 }, w: l2, h: l2 }, (e2, t2, n3, r3) => {
      let i3 = (p2 ? 2 : 1) * t2, a3 = 11 * t2;
      e2.save(), e2.beginPath(), e2.roundRect(i3, i3, n3 - i3 * 2, r3 - i3 * 2, Math.max(0, s.md * t2 - i3)), e2.clip();
      let c3 = (t3, r4) => {
        e2.beginPath(), e2.moveTo(n3 - i3 - a3 + t3, i3 + r4), e2.lineTo(n3 - i3 + t3, i3 + r4), e2.lineTo(n3 - i3 + t3, i3 + a3 + r4), e2.closePath(), e2.fill();
      };
      e2.fillStyle = `rgba(255,255,255,0.8)`, c3(-1 * t2, 1 * t2), e2.fillStyle = o.jade500, c3(0, 0), e2.restore();
    }, 0, () => `bound|${+!!p2}`));
    let h2 = () => w(this.scene, this, { item: d2 });
    this.onTap(c2 ?? h2, c2 ? h2 : void 0), T(this, d2);
  }
}, D = class extends u {
  constructor(e2, t2, n2, i2, o2) {
    let s2 = i2 * f();
    super(e2, { ...t2, w: s2, h: s2 });
    let c2 = this.add(new g(e2, { abs: { x: 0, y: 0 } }, i2));
    c2.setIcon(n2.glyph), c2.count = a(n2.amount);
    let l2 = () => _(this.scene, b(this), n2.name, r(n2.amount));
    this.onTap(o2 ?? l2, o2 ? l2 : void 0);
  }
}, O = class extends u {
  constructor(e2, t2, n2) {
    let r2 = n2.size * f();
    super(e2, { ...t2, h: r2 }), this.add(new d(e2, r2, n2.icon)).lay.abs = { x: 0, y: 0 };
    let a2 = { px: i.short ? n2.side ? e2.fs(`xs`) : Math.max(e2.fs(`xs`), p() * c() * e2.tz, r2 * e2.k * 0.45) : e2.fs(!n2.side && n2.size >= 40 ? `sm` : `xs`), weight: 900, color: `#ffffff`, halo: o.navy900, stroke: 3, shadowY: 0 }, s2 = r2;
    if (n2.count) {
      let t3 = this.add(new v(e2, { abs: { r: 0, b: 0 } }, n2.ink ? { px: a2.px, weight: 800, color: n2.ink } : a2, 1));
      t3.text = n2.count, t3.measure(), n2.side ? (t3.lay.abs = { x: r2 + 1, y: (r2 - t3.mh) / 2 }, s2 = r2 + 1 + t3.mw) : s2 = Math.max(r2, r2 * 0.55 + t3.mw);
    }
    if (n2.corner) {
      let t3 = this.add(new v(e2, { abs: { x: 0, y: 0 } }, { ...a2, color: o.gold200 }, 1));
      t3.text = n2.corner;
    }
    this.lay.w = s2;
    let l2 = n2.item;
    l2 && (this.onTap(() => w(this.scene, this, { item: l2 })), T(this, l2));
  }
};
function k(e2, t2, n2) {
  let r2 = e2(t2);
  if (r2.measure(), r2.mw <= n2) return r2;
  r2.destroy(), A = true;
  try {
    return e2(Math.max(24, Math.floor((i.short ? t2 : m(Math.min(t2, h.gift))) * n2 / r2.mw)));
  } finally {
    A = false;
  }
}
var A = false, j = class extends u {
  cells = [];
  constructor(e2, t2, r2, a2 = i.short ? 38 : h.gift, o2 = {}) {
    super(e2, { dir: `row`, align: `center`, gap: 4, ...t2 }), !i.short && !o2.exact && (a2 = A ? Math.min(a2, h.gift) : m(a2));
    let s2 = o2.times ?? 1, c2 = o2.bound ?? true;
    for (let t3 of r2.items ?? []) this.cells.push(this.add(new E(e2, {}, { ...t3, qty: t3.qty * s2, p: s2 > 1 ? void 0 : t3.p, bound: !t3.uid && c2 }, a2, o2.onclaim)));
    if (r2.khoa && this.cells.push(this.add(new D(e2, {}, { glyph: x.khoa, amount: r2.khoa * s2, name: n(`ui.money.khoa`) }, a2, o2.onclaim))), r2.tuVi && this.cells.push(this.add(new D(e2, {}, { glyph: `lightning-helix`, amount: r2.tuVi * s2, name: n(`ui.money.tuVi`) }, a2, o2.onclaim))), r2.linhThach && this.cells.push(this.add(new D(e2, {}, { glyph: x.linhThach, amount: r2.linhThach * s2, name: n(`ui.money.linhThach`) }, a2, o2.onclaim))), i.short) {
      let e3 = a2 * f(), t3 = this.cells.map((t4) => Math.max(0, ...t4.kids.filter((e4) => e4 instanceof g).flatMap((e4) => e4.kids).map((t5) => t5 instanceof l && t5.shown && t5.lay.abs?.r !== void 0 ? t5.mw + t5.lay.abs.r - e3 : 0))), n2 = Math.max(0, ...t3.slice(1));
      n2 > (this.lay.gap ?? 0) && (this.lay.gap = Math.ceil(n2)), (t3[0] ?? 0) > 0 && this.lay.pad === void 0 && (this.lay.pad = [0, 0, 0, Math.ceil(t3[0])]);
    }
  }
};
export { k as a, j as i, O as n, E as r, D as t };
