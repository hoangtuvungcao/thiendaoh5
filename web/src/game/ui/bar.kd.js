// Thiên Kiếp Lục — src/game/ui/bar.kd.js
import { X as e, Z as t, nt as n } from "./node.kd.js";
import { S as r } from "./pop.kd.js";
var i = class extends r {
  v = 0;
  kd;
  constructor(r2, i2, a2 = `tv`, o = 5) {
    super(r2, { h: o, ...i2 }, (r3, i3, a3, o2) => {
      let s = Math.min(n.sm * i3, o2 / 2);
      r3.save(), r3.beginPath(), r3.roundRect(0, 0, a3, o2, s), r3.clip(), r3.fillStyle = t.sky200, r3.fillRect(0, 0, a3, o2);
      let c = i3, l = (a3 - 2 * c) * this.v;
      if (l > 0.5) {
        let t2 = e[this.kd], n2 = r3.createLinearGradient(0, c, 0, o2 - c);
        n2.addColorStop(0, t2[0]), n2.addColorStop(0.55, t2[1]), n2.addColorStop(1, t2[2]), r3.save(), r3.beginPath(), r3.roundRect(c, c, a3 - 2 * c, o2 - 2 * c, Math.max(0, s - c)), r3.clip(), r3.fillStyle = n2, r3.fillRect(c, c, l, o2 - 2 * c), r3.fillStyle = `rgba(255,255,255,0.6)`, r3.fillRect(c + l, c, i3, o2 - 2 * c), r3.restore();
      }
      r3.shadowColor = `rgba(20, 30, 60, 0.22)`, r3.shadowBlur = 3 * i3, r3.shadowOffsetY = i3, r3.beginPath(), r3.rect(-20 * i3, -20 * i3, a3 + 40 * i3, o2 + 40 * i3), r3.roundRect(0, 0, a3, o2, s), r3.fillStyle = `#000`, r3.fill(`evenodd`), r3.restore();
    }), this.kd = a2, this.update(`${a2}|0`);
  }
  set value(e2) {
    let t2 = Math.max(0, Math.min(1, Number.isFinite(e2) ? e2 : 0));
    t2 !== this.v && (this.v = t2, this.update(`${this.kd}|${t2}`));
  }
  set kind(e2) {
    e2 !== this.kd && (this.kd = e2, this.update(`${e2}|${this.v}`));
  }
}, a = class extends r {
  v = 0;
  f;
  constructor(e2, n2, r2 = 10, i2 = [t.gold200, t.gold400], a2 = [t.sky300, t.sky200]) {
    super(e2, { h: r2, ...n2 }, (e3, t2, n3, r3) => {
      let i3 = r3 / 2, o = e3.createLinearGradient(0, 0, 0, r3);
      o.addColorStop(0, a2[0]), o.addColorStop(1, a2[1]), e3.fillStyle = o, e3.beginPath(), e3.roundRect(0, 0, n3, r3, i3), e3.fill(), e3.fillStyle = `rgba(31,42,68,0.10)`, e3.fillRect(i3, 0, Math.max(0, n3 - i3 * 2), Math.max(1, 1.5 * t2));
      let s = n3 * this.v;
      if (s > 0.5) {
        let n4 = e3.createLinearGradient(0, 0, 0, r3);
        n4.addColorStop(0, this.f[0]), n4.addColorStop(1, this.f[1]), e3.fillStyle = n4, e3.beginPath(), e3.roundRect(0, 0, Math.max(r3, s), r3, i3), e3.fill(), e3.fillStyle = `rgba(255,255,255,0.55)`, e3.fillRect(i3, r3 * 0.18, Math.max(0, Math.max(r3, s) - i3 * 2), Math.max(1, r3 * 0.16));
        let a3 = Math.max(r3, s) - i3;
        e3.fillStyle = `#ffffff`, e3.shadowColor = `rgba(31,42,68,0.25)`, e3.shadowBlur = 2 * t2, e3.shadowOffsetY = 0.5 * t2, e3.beginPath(), e3.arc(a3, r3 / 2, r3 * 0.42, 0, Math.PI * 2), e3.fill();
      }
    }), this.f = i2, this.update(`rail|${i2.join()}|0`);
  }
  set value(e2) {
    let t2 = Math.max(0, Math.min(1, Number.isFinite(e2) ? e2 : 0));
    t2 !== this.v && (this.v = t2, this.update(`rail|${this.f.join()}|${t2}`));
  }
  set fill(e2) {
    e2.join() !== this.f.join() && (this.f = e2, this.update(`rail|${e2.join()}|${this.v}`));
  }
};
export { i as n, a as t };
