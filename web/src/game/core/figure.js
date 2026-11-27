// Thiên Kiếp Lục — src/game/core/figure.js
import { n as e } from "../data/artIndex.js";
import { h as t } from "../engine/tex.js";
import { I as n } from "./assets.js";
import { Q as r, dt as i } from "../ui/canvasFlexLayoutNode.js";
import { S as a } from "../ui/pop.js";
import { a as o } from "../ui/portrait.js";
var s = /* @__PURE__ */ new Map(), c = (e2, t2, n2 = 1) => {
  let r2 = s.get(e2);
  return r2 === void 0 && s.set(e2, r2 = o(t2, n2)), r2;
}, l = class extends a {
  im = null;
  url;
  fh;
  crop;
  n;
  constructor(r2, i2, a2, o2, s2 = 1) {
    super(r2, i2, (e2, t2, n2, r3) => {
      let i3 = this.im;
      i3 && (e2.imageSmoothingQuality = `high`, e2.drawImage(i3, 0, 0, i3.width / this.n, i3.height * this.crop, 0, 0, n2, r3));
    }), this.fh = o2, this.crop = s2, this.n = n(a2), this.url = e(a2), t(this.url, (e2) => {
      this.c.active && (this.im = e2, this.update(this.url), this.root.dirty());
    });
  }
  intrinsic() {
    let e2 = this.im;
    return [e2 ? e2.width / this.n * this.fh / e2.height : this.fh * 0.6, this.fh * this.crop];
  }
}, u = class extends a {
  im = null;
  url;
  constructor(a2, o2, s2, l2) {
    let u2 = l2.look === `gem`, d = l2.size, f = l2.h ?? d * 1.45, p = l2.crop ?? 0.55, m = l2.from ?? 0, h = n(s2);
    super(a2, { w: d, h: d, shrink: 0, ...o2 }, (e2, t2, n2) => {
      let a3 = n2 / 2, o3 = a3, s3 = a3, d2 = (t3, n3 = 0) => {
        e2.beginPath(), e2.arc(o3, s3 + n3, Math.max(0, t3), 0, Math.PI * 2);
      };
      e2.fillStyle = i(0.3), d2(a3 + t2, 3 * t2), e2.fill(), e2.fillStyle = l2.ring ?? r.navy800, d2(l2.ring ? a3 + 2 * t2 : a3 + t2), e2.fill(), e2.fillStyle = `#ffffff`, d2(a3), e2.fill();
      let g = a3 - 2 * t2, _ = e2.createRadialGradient(o3, s3 - g * 0.36, 0, o3, s3 - g * 0.36, g * 1.69);
      _.addColorStop(0, `#ffffff`), _.addColorStop(0.72, r.sky300), _.addColorStop(1, r.sky300), e2.fillStyle = _, d2(g), e2.fill();
      let v = this.im;
      if (!v) return;
      let y = u2 ? g : g - 2 * t2, b = f * t2, x = v.width / h * b / v.height, S = b * p, C = s3 - y + (u2 ? 0 : y * 2 * 0.02), w = o3 - x / 2 + (p < 0.7 ? c(this.url, v, h) * x : 0);
      e2.save(), d2(y), e2.clip(), e2.imageSmoothingQuality = `high`, e2.drawImage(v, 0, v.height * m, v.width / h, v.height * p, w, C, x, S), e2.restore();
    }, 4), this.url = e(s2), t(this.url, (e2) => {
      this.c.active && (this.im = e2, this.update(this.url));
    });
  }
};
export { l as n, u as t };
