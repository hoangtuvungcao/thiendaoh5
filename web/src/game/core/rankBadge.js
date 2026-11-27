// Thiên Kiếp Lục — src/game/core/rankBadge.js
import { n as e, o as t } from "../data/artIndex.js";
import { v as n } from "./i18nTranslator.js";
import "./assets.js";
import { Q as r, a as i, i as a, n as o, r as s, rt as c } from "../ui/canvasFlexLayoutNode.js";
import { t as l } from "./art.js";
var u = { 1: r.gold800, 2: r.navy700, 3: `#8a4a1c`, n: r.navy800 }, d = { 1: [r.gold200, r.gold500, r.gold700], 2: [`#f7f9fc`, `#d5dce8`, `#687489`], 3: [`#ffeede`, `#f0b886`, `#8a4a1c`], n: [`#ffffff`, r.sky200, r.sky600] }, f = class extends s {
  pic;
  coin;
  n;
  sh = null;
  size;
  key = ``;
  constructor(e2, t2, n2, s2 = 0, c2, u2 = {}) {
    super(e2, { h: n2, minW: n2 * 0.84, ...t2 }), this.size = n2, this.coin = this.add(new a(e2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, `rb-coin-n`, null)), this.pic = this.add(new i(e2, { abs: { x: 0, y: 0 }, w: n2, h: n2 })), u2.shadow && (this.sh = this.add(new l(e2, { abs: { x: 0, y: 0 }, w: n2, h: n2 }, ``, { shadows: [[2, 3, `rgba(20,30,60,0.2)`]] }))), this.n = this.add(new o(e2, { abs: { x: 0, y: 0 } }, { px: e2.fs(`xs`), weight: 800, color: r.navy800, align: `center` })), s2 && this.set(s2, c2);
  }
  set(r2, i2) {
    let a2 = r2 >= 1 && r2 <= 3 ? String(r2) : `n`, o2 = i2 ?? String(r2), s2 = a2 !== `n` && o2 === String(r2) && t(`rank/medal-${a2}`) ? `rank/medal-${a2}` : ``, l2 = s2 || (t(`rank/badge-${a2}`) ? `rank/badge-${a2}` : ``), f2 = `${l2}|${o2}|${a2}`;
    if (f2 === this.key) return this;
    if (this.key = f2, this.pic.shown = !!l2 && !this.sh, l2 && !this.sh && this.pic.src(`ui:${l2}`, e(l2)), this.sh && (this.sh.shown = !!l2, this.sh.src(l2 ? e(l2) : ``)), this.coin.shown = !l2, this.lay.w = l2 && a2 !== `n` ? this.size * 0.87 : this.size, !l2) {
      let [e2, t2, n2] = d[a2];
      this.coin.setSkin(`rb-coin-${a2}`, { r: c.pill, inset: [[2, n2]], fill: [[0, e2], [1, t2]] });
    }
    let p = this.size, m = o2.length >= 3 || p < 26 ? `xs` : p < 40 ? `sm` : `lg`;
    this.n.shown = !s2, this.n.text = s2 ? `` : o2;
    let h = o2.length <= 1 ? 0.5 : o2.length === 2 ? 0.44 : o2.length === 3 ? 0.34 : 0.27;
    return this.n.style({ px: n.short ? Math.max(o2.length >= 3 ? 8 : 11, Math.round(p * h)) * this.root.k : this.root.fs(m), color: u[a2] }), this.root.dirty(), this;
  }
  arrange(e2, t2, n2, r2) {
    this.pic.lay.w = n2, this.pic.lay.h = r2, this.sh && (this.sh.lay.w = n2, this.sh.lay.h = r2), this.coin.lay.abs = { x: (n2 - this.size) / 2, y: 0 }, this.n.measure();
    let i2 = this.key.split(`|`)[2], a2 = (this.pic.shown || this.sh?.shown) && i2 !== `n` ? 0.55 : 0.5;
    this.n.lay.abs = { x: (n2 - this.n.mw) / 2, y: r2 * a2 - this.n.mh / 2 }, super.arrange(e2, t2, n2, r2);
  }
};
export { f as t };
