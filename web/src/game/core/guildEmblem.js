// Thiên Kiếp Lục — src/game/core/guildEmblem.js
import { Na as e } from "../data/tongVan.js";
import { n as t, o as n } from "../data/artIndex.js";
import "../data/shared.js";
import "./assets.js";
import { Q as r, dt as i, i as a, n as o, r as s, rt as c } from "../ui/canvasFlexLayoutNode.js";
import { r as l } from "../ui/parts.js";
import { t as u } from "./art.js";
var d = class extends s {
  art = null;
  medal = null;
  lv = null;
  constructor(s2, d2, f) {
    super(s2, { ...d2, w: f.size, h: f.size });
    let p = `guild/emblem-${e(f.id ?? 0, f.emblem)}`;
    if (n(p) ? this.art = this.add(new u(s2, { abs: { x: 0, y: 0 }, w: f.size, h: f.size }, t(p), { shadows: [[2, 2, i(0.25)], ...f.shadows ?? []] })) : (this.medal = this.add(new a(s2, { abs: { x: 0, y: 0 }, w: f.size, h: f.size, dir: `row`, align: `center`, justify: `center` }, `ge-medal`, { r: c.pill, inset: [[2, `#ffffff`]], radial: { cx: 0.5, cy: 0.32, stops: [[0, r.gold100], [0.75, r.gold400], [1, r.gold400]] }, drop: [[3, 0, `rgba(120,80,0,0.35)`]] })), this.medal.add(new l(s2, Math.round(f.size * 0.58), `pagoda`))), f.level !== void 0) {
      let e2 = this.add(new a(s2, { abs: { r: -5, b: -3 }, minW: 20, h: 18, pad: [0, 5], dir: `row`, align: `center`, justify: `center` }, `ge-lv`, { r: c.pill, border: [2, `#ffffff`], inset: [[1, r.gold700]], fill: [[0, r.gold200], [1, r.gold500]] }));
      this.lv = e2.add(new o(s2, {}, { px: s2.fs(`xs`), weight: 800, color: r.gold900 }, String(f.level)));
    }
  }
};
export { d as t };
