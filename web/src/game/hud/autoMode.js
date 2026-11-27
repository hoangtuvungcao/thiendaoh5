// Thiên Kiếp Lục — src/game/hud/autoMode.js
import { Q as e, ct as t, i as n, r, rt as i } from "../ui/canvasFlexLayoutNode.js";
import { r as a } from "../ui/parts.js";
var o = { near: { glyph: `paw`, color: e.jade500 }, player: { glyph: `sword-clash`, color: e.rose500 }, boss: { glyph: `crown`, color: `#7b44c6`, ink: `#ffd84a` } }, s = class extends r {
  face;
  glyph;
  cur = null;
  size;
  constructor(e2, t2) {
    super(e2, { w: t2, h: t2, shrink: 0 }), this.size = t2, this.face = this.add(new n(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, `auto-coin`, null));
    let r2 = Math.round(t2 * 0.7);
    this.glyph = this.add(new a(e2, r2, ``, `#ffffff`, true)), this.glyph.lay.abs = { x: (t2 - r2) / 2, y: (t2 - r2) / 2 };
  }
  set mode(e2) {
    if (e2 === this.cur) return;
    this.cur = e2;
    let { glyph: t2, color: n2, ink: r2 } = o[e2];
    this.face.setSkin(`auto-coin-${e2}`, { r: i.pill, inset: [[1.5, `#ffffff`]], fill: n2 }), this.glyph.name(t2, r2 ?? `#ffffff`), this.root.dirty();
  }
}, c = (n2) => t(o[n2].color, 88, e.navy900);
export { s as n, c as r, o as t };
