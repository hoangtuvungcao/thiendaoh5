// Thiên Kiếp Lục — src/game/ui/factionMark.js
import { Q as e, dt as t } from "./canvasFlexLayoutNode.js";
import { S as n } from "./pop.js";
var r = class extends n {
  constructor(n2, r2, i, a) {
    super(n2, { w: a, h: a, ...r2 }, (n3, r3, a2) => {
      let o = a2 / 2, s = a2 / 2 - 1.5 * r3, c = o - 0.75 * r3, l = (e2, t2 = o, r4 = c) => {
        n3.beginPath(), n3.arc(t2, r4, e2, 0, Math.PI * 2);
      };
      n3.fillStyle = t(0.3), l(s, o, c + 1.5 * r3), n3.fill(), n3.fillStyle = e.navy800, l(s), n3.fill(), n3.fillStyle = `#ffffff`, l(s - 1 * r3), n3.fill();
      let u = s - 2.2 * r3;
      if (((t2 = o, r4 = c, a3 = u) => {
        let s2 = n3.createRadialGradient(o, c - u * 0.45, 0, o, c - u * 0.45, u * 1.6);
        i === `chinh` ? (s2.addColorStop(0, e.jade300), s2.addColorStop(1, e.jade600)) : (s2.addColorStop(0, `#b45aa0`), s2.addColorStop(1, e.purple600)), n3.fillStyle = s2, l(a3, t2, r4), n3.fill();
      })(), n3.fillStyle = `#ffffff`, i === `chinh`) {
        l(u * 0.3), n3.fill(), n3.strokeStyle = `#ffffff`, n3.lineWidth = Math.max(1, u * 0.14), n3.lineCap = `round`;
        for (let e2 = 0; e2 < 8; e2++) {
          let t2 = e2 * Math.PI / 4, r4 = Math.cos(t2), i2 = Math.sin(t2);
          n3.beginPath(), n3.moveTo(o + r4 * u * 0.5, c + i2 * u * 0.5), n3.lineTo(o + r4 * u * 0.7, c + i2 * u * 0.7), n3.stroke();
        }
      } else n3.save(), n3.shadowColor = `rgba(255, 240, 255, 0.8)`, n3.shadowBlur = u * 0.35, n3.fillStyle = `#f3e6ff`, l(u * 0.5), n3.fill(), n3.restore();
    }, 2, () => `facmark|${i}`);
  }
};
export { r as t };
