// Thiên Kiếp Lục — src/game/ui/plate.kd2.js
import { ll as e } from "../data/maps.kd.js";
import { n as t, o as n } from "../data/artIndex.kd.js";
import { l as r } from "../engine/tex.kd.js";
import { i, r as a } from "./titlePlate.kd.js";
import { t as o } from "../data/names.kd.js";
import "../data/shared.kd.js";
import "../core/assets.kd.js";
import { Q as s, r as c } from "./node.kd.js";
import { a as l, o as u } from "../engine/canvasFilter.kd.js";
import { E as d, S as f } from "./pop.kd.js";
import { h as p } from "../engine/fx.kd.js";
var m = class extends c {
  constructor(c2, m2, h, g, _ = 1 / 0, v = 0, y = false) {
    super(c2, m2);
    let b = e[h];
    if (!b) return;
    let x = i(h, b.tier), S = a(h, b.tier), C = x.seat, w = o.title(h), T = c2.k, E = 0.36, D = (e2) => {
      let t2 = e2 * 18 / 26 / x.band, n2 = x.cap * x.ar * t2, r2 = e2 * E, i2 = p(w, r2 * T, 800, 0.02 * r2 * T) / T + 0.2 * r2;
      return { ph: t2, cap: n2, fs: r2, w: n2 * 2 + Math.max(x.band * t2 * 1.2, i2 + x.band * t2 * 0.6) };
    }, O = c2.fs(`microSm`) / T;
    g = Math.max(g, O / E), v = Math.max(v, O);
    let k = D(g);
    k.w > _ && (k = D(g = Math.min(g, Math.max(v / E, g * _ / k.w))));
    let { ph: A, cap: j, fs: M, w: N } = k;
    this.lay = { ...m2, w: N, h: A };
    let P = this.add(new f(c2, { abs: { x: 0, y: 0 }, w: N, h: A }, (e2, t2, n2, r2) => {
      let i2 = `saturate(0.15)`, a2 = (e3) => y ? l(e3, i2) : e3, o2 = F && y ? u(F, i2) : F;
      if (o2) {
        let i3 = o2.width * x.cap, s2 = j * t2;
        if (e2.save(), y && (e2.globalAlpha = 0.55), e2.shadowColor = a2(C ? `rgba(29, 42, 72, 0.3)` : `rgba(20, 30, 60, 0.3)`), e2.shadowOffsetY = C ? 1.5 * t2 : t2, e2.shadowBlur = C ? 0 : t2, e2.drawImage(o2, 0, 0, i3, o2.height, 0, 0, s2, r2), e2.drawImage(o2, i3, 0, o2.width - i3 * 2, o2.height, s2, 0, n2 - s2 * 2, r2), e2.drawImage(o2, o2.width - i3, 0, i3, o2.height, n2 - s2, 0, s2, r2), e2.restore(), C) {
          let [t3, i4] = C.groove;
          e2.fillStyle = a2(C.color), e2.fillRect(s2, (t3 - i4 / 2) * r2, n2 - s2 * 2, i4 * r2);
        }
      }
      let c3 = M * t2, d2 = x.cy * r2;
      e2.font = `800 ${c3}px ${s}`, e2.textAlign = `center`, e2.textBaseline = `middle`, e2.letterSpacing = `${0.02 * c3}px`, e2.fillStyle = x.ink, x.bare || (e2.strokeStyle = x.ink, e2.lineJoin = `round`, e2.lineWidth = c3 * 0.3, e2.strokeText(w, n2 / 2, d2 + 1.5 * t2), e2.strokeText(w, n2 / 2, d2));
      let f2 = e2.createLinearGradient(0, d2 - c3 * 0.75, 0, d2 + c3 * 0.75);
      f2.addColorStop(0, x.fill[0]), f2.addColorStop(1, x.fill[1]), e2.fillStyle = f2, e2.fillText(w, n2 / 2, d2);
    }, 2)), F = null;
    if (n(S)) {
      let e2 = d(t(S));
      e2 ? (F = e2, P.update(`img`)) : (P.blank = true, r(t(S)).then((e3) => {
        F = e3, P.blank = false, P.update(`img`);
      }));
    }
  }
  intrinsic() {
    for (let e2 of this.kids) e2.measure();
    return [this.lay.w ?? 0, this.lay.h ?? 0];
  }
};
export { m as t };
