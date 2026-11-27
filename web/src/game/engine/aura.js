// Thiên Kiếp Lục — src/game/engine/aura.js
import { S as e } from "../ui/pop.js";
var t = `255,206,84`, n = `255,176,46`, r = `56,160,255`, i = `255,250,228`, a = (e2) => e2 ** 1.5 * (1 - e2) ** 0.4 / 0.376, o = class extends e {
  hot = true;
  constructor(e2, o2, s, c = {}) {
    super(e2, { ...o2, w: s, h: s }, (e3, o3, s2) => {
      let l = s2 / 2, u = e3.createRadialGradient(l, l, 0, l, l, l * 0.5);
      if (u.addColorStop(0, `rgba(${i},${this.hot ? 1 : 0.6})`), u.addColorStop(0.35, `rgba(${t},${this.hot ? 0.45 : 0.2})`), u.addColorStop(1, `rgba(${t},0)`), e3.fillStyle = u, e3.fillRect(0, 0, s2, s2), !this.hot) return;
      e3.save(), e3.translate(l, l), e3.rotate(c.tilt ?? 0);
      let d = (t2, n2 = 0, r2 = 1, i2 = true) => {
        let o4 = Math.cos(t2.rot), c2 = Math.sin(t2.rot), l2 = (e4) => {
          let n3 = t2.a0 + t2.span * e4, r3 = Math.cos(n3) * s2 * t2.rx, i3 = Math.sin(n3) * s2 * t2.ry;
          return [r3 * o4 - i3 * c2, r3 * c2 + i3 * o4];
        }, u2 = [], d2 = [];
        for (let e4 = 0; e4 <= 32; e4++) {
          let i3 = e4 / 32, o5 = n2 + (r2 - n2) * i3, [c3, f2] = l2(o5), [p, m] = l2(o5 + 0.01), [h, g] = l2(o5 - 0.01), _ = p - h, v = m - g, y = Math.hypot(_, v) || 1, b = s2 * t2.lw / 2 * a(i3);
          u2.push([c3 - v / y * b, f2 + _ / y * b]), d2.push([c3 + v / y * b, f2 - _ / y * b]);
        }
        e3.beginPath(), e3.moveTo(u2[0][0], u2[0][1]);
        for (let [t3, n3] of u2) e3.lineTo(t3, n3);
        for (let t3 = d2.length - 1; t3 >= 0; t3--) e3.lineTo(d2[t3][0], d2[t3][1]);
        e3.closePath(), e3.shadowBlur = i2 ? s2 * 0.035 : 0, e3.shadowColor = `rgba(${t2.col},0.9)`, e3.fillStyle = `rgba(${t2.col},${t2.al})`, e3.fill();
      }, f = [{ rx: 0.42, ry: 0.14, rot: -0.1, a0: 0.4, span: Math.PI * 0.7, lw: 0.12, col: n, al: 0.9 }, { rx: 0.36, ry: 0.12, rot: 0.25, a0: 3.4, span: Math.PI * 0.7, lw: 0.1, col: n, al: 0.85 }, ...c.blue ? [{ rx: 0.45, ry: 0.17, rot: 0.5, a0: 1.9, span: Math.PI * 0.6, lw: 0.05, col: r, al: 0.85 }] : []];
      for (let e4 of f) d(e4);
      for (let e4 of f) d({ ...e4, lw: e4.lw * 0.3, col: i, al: 0.9 }, 0.2, 0.8, false);
      e3.shadowBlur = 0;
      for (let n2 = 0; n2 < 6; n2++) {
        let r2 = n2 * 1.05 + 0.4, a2 = 0.36 + n2 % 3 * 0.05, o4 = s2 * (n2 % 2 ? 0.022 : 0.032), c2 = Math.cos(r2) * s2 * a2, l2 = Math.sin(r2) * s2 * a2 * 0.4, u2 = e3.createRadialGradient(c2, l2, 0, c2, l2, o4 * 2.2);
        u2.addColorStop(0, `rgba(${i},0.9)`), u2.addColorStop(1, `rgba(${t},0)`), e3.fillStyle = u2, e3.fillRect(c2 - o4 * 2.2, l2 - o4 * 2.2, o4 * 4.4, o4 * 4.4), e3.beginPath(), e3.moveTo(c2, l2 - o4 * 2), e3.quadraticCurveTo(c2, l2, c2 + o4 * 2, l2), e3.quadraticCurveTo(c2, l2, c2, l2 + o4 * 2), e3.quadraticCurveTo(c2, l2, c2 - o4 * 2, l2), e3.quadraticCurveTo(c2, l2, c2, l2 - o4 * 2), e3.fillStyle = `rgba(${i},0.95)`, e3.fill();
      }
      e3.restore();
    }), this.update(`1`);
  }
  set on(e2) {
    e2 !== this.hot && (this.hot = e2, this.update(e2 ? `1` : `0`));
  }
};
export { o as t };
