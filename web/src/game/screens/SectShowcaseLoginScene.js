// Thiên Kiếp Lục — src/game/screens/SectShowcaseLoginScene.js
import { Tt as e, wt as t } from "../data/nguyenThan.js";
import { da as n } from "../data/maps.js";
import { a as r, d as i, n as a, o } from "../data/artIndex.js";
import { S as s, l as c, y as l } from "../core/i18nTranslator.js";
var u = e.filter(n).sort((e2, n2) => +(t[e2].faction !== `chinh`) - (t[n2].faction !== `chinh`)), d = [u.filter((e2) => t[e2].faction === `chinh`), u.filter((e2) => t[e2].faction !== `chinh`)], f = (e2) => c(`content.sect.${e2}.name`, t[e2].name), p = (e2) => c(`content.sect.${e2}.motto`, t[e2].motto), m = typeof window < `u` ? u.indexOf(window.__firstSect) : -1, h = (m >= 0 ? m : Math.floor(Math.random() * u.length)) * 2, g = () => l.w <= l.max;
function _(e2, t2) {
  let n2 = `art/out-${e2}`;
  if (o(n2)) {
    let e3 = !t2 && (l.w / Math.max(1, l.max) >= 1.95 || l.max <= 500);
    return t2 && o(`${n2}-m`) ? `${n2}-m` : e3 && o(`${n2}-land`) ? `${n2}-land` : n2;
  }
  let r2 = `art/sect-${e2}-m`, i2 = `art/sect-${e2}`;
  return t2 && o(r2) ? r2 : o(i2) ? i2 : t2 && o(`art/login-m`) ? `art/login-m` : `art/login`;
}
var v = () => {
  let e2 = _(u[Math.floor(h / 2) % u.length], g());
  return { key: e2, focus: [0.5, 0.5], url: r(e2) };
}, y = () => v().url;
function b() {
  let e2 = u[Math.floor(h / 2) % u.length];
  return [y(), a(i(s.locale)), ...[`create/portrait-${e2}-nam`, `create/portrait-${e2}-nu`, ...u.map((e3) => `sect/crest-${e3}`)].filter(o).map((e3) => a(e3))];
}
export { _ as a, p as c, v as i, f as l, h as n, g as o, d as r, b as s, u as t };
