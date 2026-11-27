// Thiên Kiếp Lục — src/game/core/rankRow.js
import { v as e } from "./i18nTranslator.js";
import { Q as t, i as n, n as r, r as i, rt as a, tt as o } from "../ui/canvasFlexLayoutNode.js";
import { S as s } from "../ui/pop.js";
import { t as c } from "./rankBadge.js";
import { t as l } from "./guildEmblem.js";
var u = () => e.narrow ? { avatar: 30, col: 30, top: 34, badge: 24 } : { avatar: 36, col: 36, top: 40, badge: 28 };
function d(e2, n2, r2, i2, o2, s2) {
  if (o2 === `b`) {
    let t3 = a.md * n2, o3 = 2.5 * n2;
    e2.fillStyle = `rgba(60,90,150,0.14)`, e2.beginPath(), e2.roundRect(0, o3, r2, i2 - o3, t3), e2.fill();
    let s3 = e2.createLinearGradient(0, 0, 0, i2);
    s3.addColorStop(0, `rgba(255,255,255,0.96)`), s3.addColorStop(1, `rgba(244,248,254,0.96)`), e2.fillStyle = s3, e2.beginPath(), e2.roundRect(0, 0, r2, i2 - o3, t3), e2.fill();
    return;
  }
  if (o2 === `m`) {
    e2.fillStyle = t.gold100, e2.beginPath(), e2.roundRect(0, 0, r2, i2, a.md * n2), e2.fill();
    return;
  }
  if (o2 === `f`) {
    e2.fillStyle = `#ffffff`, e2.fillRect(0, 0, r2, i2), e2.fillStyle = `#dce1ea`, e2.fillRect(0, i2 - Math.max(1, n2), r2, Math.max(1, n2));
    return;
  }
  if (o2 === `s`) {
    let t3 = a.lg * n2, o3 = 2 * n2, s3 = 1.5 * n2;
    e2.fillStyle = `#b9d0ea`, e2.beginPath(), e2.roundRect(0, o3, r2, i2 - o3, t3), e2.fill();
    let c2 = e2.createLinearGradient(0, 0, 0, i2);
    c2.addColorStop(0, `#edf5fd`), c2.addColorStop(1, `#d4e8fa`), e2.fillStyle = c2, e2.beginPath(), e2.roundRect(s3 / 2, s3 / 2, r2 - s3, i2 - o3 - s3 / 2, t3), e2.fill(), e2.strokeStyle = `#c5daf2`, e2.lineWidth = s3, e2.stroke();
    return;
  }
  if (e2.fillStyle = `#ffffff`, e2.fillRect(0, 0, r2, i2), s2) {
    e2.fillStyle = `rgba(154,172,207,0.35)`;
    for (let t3 = 16 * n2; t3 < r2 - 16 * n2; t3 += 6 * n2) e2.beginPath(), e2.arc(t3, n2, 0.55 * n2, 0, Math.PI * 2), e2.fill();
  }
}
var f = class t2 extends i {
  static rh = () => e.narrow ? 50 : 60;
  static gap = () => 0;
  static bigGap = () => e.narrow ? 4 : 3;
  static bigRh = () => e.narrow && !e.short ? 56 : e.short ? 44 : 40;
  static slimRh = () => e.narrow ? 40 : 34;
  constructor(e2, n2, r2, i2 = {}) {
    let a2 = i2.h ?? (i2.big ? t2.bigRh() : i2.slim ? t2.slimRh() : t2.rh()), o2 = i2.mine && !i2.plain ? i2.sky ? `s` : `m` : !i2.plain && r2 >= 1 ? i2.big ? i2.flat ? `f` : `b` : String(r2) : ``, c2 = i2.big && i2.h !== void 0 ? t2.bigRh() : a2;
    super(e2, { dir: `row`, align: `center`, ...o2 ? { minH: a2, pad: [0, c2 * 0.15, 0, c2 * 0.06] } : {}, ...n2 }), o2 && (this.plate = this.add(new s(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, i3) => d(e3, t3, n3, i3, o2, r2 > 1), 0, () => `rr6|${o2 === `m` || o2 === `b` || o2 === `s` || o2 === `f` ? o2 : r2 > 1}`)));
  }
  plate = null;
  arrange(e2, t3, n2, r2) {
    this.plate && (this.plate.lay.w = n2, this.plate.lay.h = r2, this.plate.measure()), super.arrange(e2, t3, n2, r2);
  }
}, p = class extends i {
  trail;
  title;
  hl = null;
  constructor(t3, s2, d2) {
    let f2 = e.narrow;
    super(t3, { dir: `row`, align: `center`, gap: f2 ? 6 : 8, minH: f2 || d2.slim ? 0 : 44, pad: d2.slim ? [1, 0] : f2 ? [2, 0] : [8, 0], grow: 1, shrink: 1, ...s2 }), d2.highlight && (this.hl = this.add(new n(t3, { abs: { x: -6, y: 0 } }, `gr-hl`, { r: a.lg, fill: `rgba(249,201,95,0.28)` })));
    let p2 = this.add(new i(t3, { dir: `row`, align: `center`, gap: 6 }));
    if (d2.rank !== void 0) {
      let e2 = u(), n2 = d2.slim ? d2.rank <= 3 ? 30 : 24 : d2.rank <= 3 ? e2.top : e2.badge;
      p2.add(new i(t3, { w: e2.col, dir: `row`, justify: `center`, align: `center` })).add(new c(t3, {}, n2, d2.rank));
    }
    p2.add(new l(t3, {}, { id: d2.id, emblem: d2.emblem, size: d2.size ?? (f2 ? 38 : 44), level: d2.level }));
    let m = this.add(new i(t3, { dir: `col`, gap: 1, grow: 1, shrink: 1, align: `stretch` }));
    this.title = m.add(new r(t3, {}, { px: t3.fs(`md`), weight: 700, color: o.title }, d2.name)), this.trail = this.add(new i(t3, { dir: `row`, align: `center`, gap: 6 }));
  }
  arrange(e2, t3, n2, r2) {
    this.hl && (this.hl.lay.w = n2 + 12, this.hl.lay.h = r2, this.hl.measure()), super.arrange(e2, t3, n2, r2);
  }
};
export { f as n, u as r, p as t };
