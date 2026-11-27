// Thiên Kiếp Lục — src/game/core/mau.js
import { v as e } from "./i18nTranslator.js";
import { d as t, u as n, v as r } from "./responsiveUiScaler.js";
import { L as i, P as a, R as o, U as s } from "../ui/canvasFlexLayoutNode.js";
import { M as c, S as l } from "../ui/pop.js";
import { it as u, zt as d } from "../ui/window.js";
var f = (e2, t2) => new l(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, n2) => {
  let r2 = 2 * t3, i2 = e3.createLinearGradient(0, 0, 0, n2);
  i2.addColorStop(0, `#ffb24a`), i2.addColorStop(1, `#ef7418`), e3.fillStyle = i2, e3.lineJoin = `round`, e3.strokeStyle = i2, e3.lineWidth = 3 * t3, e3.beginPath(), e3.moveTo(n2 / 2, r2 + n2 * 0.06), e3.lineTo(n2 - r2, n2 - r2 - n2 * 0.08), e3.lineTo(r2, n2 - r2 - n2 * 0.08), e3.closePath(), e3.fill(), e3.stroke(), e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(n2 / 2 - n2 * 0.055, n2 * 0.34, n2 * 0.11, n2 * 0.3, n2 * 0.05), e3.fill(), e3.beginPath(), e3.arc(n2 / 2, n2 * 0.74, n2 * 0.065, 0, Math.PI * 2), e3.fill();
}), p = () => e.dev === `phone` && !e.short, m = (e2, n2) => o(n2, e2) ?? n2 * s() * e2.tz / (p() ? t() * r() : 1) * a(n2), h = (e2, t2) => i(e2, t2) ?? u(t2, e2) / (p() ? n() : 1), g = `#0f1733`, _ = `#13783a`, v = `#434d66`, y = `#40577c`, b = { head: 22, headH: 37.5, barGap: 14, barW: 198, barH: 14, coin: 37, padL: 0, padR: 3, rowR: 0, dot: 30, dotR: 7, dotX: 2, nameGap: 16, name: 21, val: 21, pitch: 34.3, nextW: 92, nextGap: 8, today: 22.5, cap: 21, src: 22, srcSub: 0, srcIc: 34, srcH: 40, chevW: 10, chevH: 16, gTop: 6, gRows: 11, gToday: 14, gSrc: 16, gCap: 16.5, chip: 19.5, chipIc: 30, chipH: 51, chipW: [145, 241], btn: 21, btnIc: 28, btnW: 196, btnH: 50 }, x = { head: 12.3, headH: 21, barGap: 12, barW: 144, barH: 8, coin: 26, padL: 5, padR: 2, rowR: 5, dot: 20, dotR: 2, dotX: 2, nameGap: 12, name: 12.3, val: 13.3, pitch: 20, nextW: 48, nextGap: 1, today: 11.7, cap: 11.8, src: 11.5, srcSub: 10.6, srcIc: 27, srcH: 37.5, chevW: 6, chevH: 10, gTop: 0, gRows: 8, gToday: 9, gSrc: 12, gCap: 0, chip: 11.3, chipIc: 20, chipH: 0, chipW: [0, 0], btn: 13.2, btnIc: 22, btnW: 117, btnH: 39 }, S = () => e.dev === `desktop` ? b : e.narrow ? x : Object.fromEntries(Object.entries(b).map(([e2, t2]) => [e2, Array.isArray(t2) ? t2.map((e3) => e3 * 0.9) : t2 * 0.9])), C = (e2, t2, n2, r2, i2 = true, a2 = `#2da66f`) => new l(e2, { w: t2, h: n2, shrink: 1 }, (e3, t3, n3, o2) => {
  let s2 = o2 / 2, c2 = Math.max(1, t3);
  e3.fillStyle = `#d5e0ef`, e3.beginPath(), e3.roundRect(0, 0, n3, o2, s2), e3.fill();
  let l2 = Math.max(0, Math.min(1, r2)) * n3;
  l2 > 0 && (e3.fillStyle = a2, e3.beginPath(), e3.roundRect(c2 / 2, c2 / 2, Math.max(o2, l2) - c2, o2 - c2, s2), e3.fill(), i2 && (e3.strokeStyle = `#2f8c68`, e3.lineWidth = c2, e3.stroke())), i2 && (e3.strokeStyle = `rgba(120,132,150,0.8)`, e3.lineWidth = c2, e3.beginPath(), e3.roundRect(c2 / 2, c2 / 2, n3 - c2, o2 - c2, s2), e3.stroke());
}), w = (e2, t2, n2) => new l(e2, { w: t2, h: n2, shrink: 0 }, (e3, t3, n3, r2) => {
  let i2 = Math.max(1.5 * t3, n3 * 0.28), a2 = i2 / 2;
  e3.strokeStyle = y, e3.lineWidth = i2, e3.lineCap = `round`, e3.lineJoin = `round`, e3.beginPath(), e3.moveTo(a2, a2), e3.lineTo(n3 - a2, r2 / 2), e3.lineTo(a2, r2 - a2), e3.stroke();
});
function T(e2, t2, n2) {
  let r2 = (e3) => [e3, ...e3.kids.flatMap(r2)];
  for (let n3 of r2(e2)) n3 instanceof c && n3.style({ px: t2, weight: 800 });
  let i2 = n2 && e2.kids.find((e3) => e3 instanceof d);
  if (n2 && i2) {
    let t3 = e2.kids.indexOf(i2);
    e2.remove(i2);
    let r3 = e2.add(new d(e2.root, n2[0], n2[1]));
    e2.kids.splice(e2.kids.indexOf(r3), 1), e2.kids.splice(t3, 0, r3);
  }
  return e2;
}
var E = { key: `jade-od-chip`, spec: { r: 12, fill: [[0, `#ffffff`], [1, `#ebf1f8`]], border: [1, `#e3e7ec`], drop: [[2, 3, `rgba(20, 30, 60, 0.12)`]] } }, D = { r: 999, radial: { cx: 0.38, cy: 0.3, stops: [[0, `#ffe68a`], [0.55, `#f8c444`], [1, `#eaa52b`]] }, drop: [[2, 4, `rgba(20, 30, 60, 0.2)`]] };
export { v as a, h as c, C as d, T as f, _ as i, m as l, E as n, g as o, f as p, D as r, w as s, y as t, S as u };
