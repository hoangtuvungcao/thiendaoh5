// Thiên Kiếp Lục — src/game/core/responsiveUiScaler.js
import { s as e } from "./settings.js";
import { v as t, y as n } from "./i18nTranslator.js";
import { i as r, n as i } from "./store.js";
var a = 0.75, o = 0.9, s = 0.9, c = 0.85, l = 0.9, u = () => t.dev === `desktop` || t.dev === `laptop` ? l : 1, d = 0.9, f = () => t.narrow ? d : 1, p = { phone: [440, 600], land: [780, 370], tablet: [900, 600], laptop: [1e3, 700], desktop: [1e3, 700] }, m = 0.85, h = 1.3;
function g() {
  let [e2, r2] = p[t.dev];
  return [m, Math.max(m, Math.min(h, Math.min(n.w / e2, n.max / r2) / (k() * D() * b() * w() * T())))];
}
function _() {
  return v() * b() * w() * T();
}
function v() {
  let [t2, n2] = g();
  return Math.min(n2, Math.max(t2, e.uiScale || 1));
}
var y = 0.9, b = () => t.narrow && !t.touch ? y : 1, x = 0.85, S = () => b() / (t.narrow && !t.short ? x : 1), C = 0.85, w = () => !t.touch && !t.narrow && !t.short ? Math.max(C, Math.min(1, n.max / 810)) : 1, T = () => (t.dev, 1), E = 0.8, D = () => t.short && !t.touch ? E : 1;
function O(e2 = _()) {
  let r2 = e2 * k() * D(), [i2, a2] = p[t.dev];
  return Math.min(r2, n.w / i2, n.max / a2);
}
function k() {
  // Phone HUDs already use compact layouts. Keep their controls readable in
  // CSS pixels instead of stacking the desktop, narrow and short reductions.
  return t.touch && t.narrow ? t.short ? 0.9 : 0.85 : t.narrow ? a : t.touch ? s : t.mid ? o : 1;
}
function A() {
  return O() / O(1) * D();
}
var j = `tkl_zoomx2`;
function M() {
  let e2 = i(j);
  return e2 === null ? null : { rect: e2.includes(`r`), units: e2.includes(`u`), text: e2.includes(`t`) };
}
var N = M(), P = { rect: N?.rect ?? false, units: N?.units ?? false, text: N?.text ?? false, known: N !== null };
function F() {
  let e2 = Element.prototype, n2 = e2.getBoundingClientRect, r2 = (e3) => e3.closest(`.hud, .tip`) ? O() * (t.narrow && e3.closest(`.hub`) ? c : 1) : e3.closest(`.zscreen`) ? _() : 1, i2 = (e3, t2) => t2 === 1 ? e3 : new DOMRect(e3.x * t2, e3.y * t2, e3.width * t2, e3.height * t2);
  e2.getBoundingClientRect = function() {
    return i2(n2.call(this), r2(this));
  };
}
P.rect && F();
function I(e2) {
  let t2 = O();
  if (P.known || Math.abs(t2 - 1) < 0.04) return;
  let n2 = (e3) => {
    let t3 = document.createElement(`i`);
    t3.style.cssText = `position:fixed;left:0;top:0;width:100px;height:100vh;visibility:hidden;pointer-events:none`, e3.append(t3);
    let n3 = t3.getBoundingClientRect(), r2 = t3.offsetHeight;
    return t3.remove(), { w: n3.width, h: r2 };
  }, i2 = n2(document.body), a2 = n2(e2);
  if (!i2.w || !i2.h) return;
  let o2 = (e3) => {
    let t3 = document.createElement(`span`);
    t3.style.cssText = `position:fixed;left:0;top:0;font:400 20px/1 sans-serif;white-space:nowrap;visibility:hidden;pointer-events:none`, t3.textContent = `MMMMMMMMMM`, e3.append(t3);
    let n3 = t3.offsetWidth;
    return t3.remove(), n3;
  }, s2 = o2(e2) / Math.max(1, o2(document.body)), c2 = (e3, t3, n3) => Math.abs(e3 - t3) < Math.abs(e3 - n3);
  P.rect = c2(a2.w / i2.w, 1, t2), P.units = c2(a2.h / i2.h, 1 / t2, 1), P.text = c2(s2, 1 / t2, 1), P.known = true, r(j, (P.rect ? `r` : ``) + (P.units ? `u` : ``) + (P.text ? `t` : ``) || `-`), P.rect && F(), L();
}
function L(r2 = document.documentElement) {
  r2.style.setProperty(`--ui-scale`, String(O())), r2.style.setProperty(`--ui-user`, String(A())), r2.style.setProperty(`--hub-k`, String(t.narrow ? c : 1)), r2.style.setProperty(`--ui-pick`, String(_())), r2.toggleAttribute(`data-zoom-units`, P.units), P.text ? r2.style.setProperty(`--ui-zt`, `1`) : r2.style.removeProperty(`--ui-zt`);
  let i2 = O();
  for (let [e2, t2] of [[`--vw100`, n.w], [`--vh100`, n.max], [`--dvh100`, n.h]]) P.units ? r2.style.setProperty(e2, `${t2 / i2}px`) : r2.style.removeProperty(e2);
  r2.style.setProperty(`--kb`, `${Math.max(0, Math.round(n.h - n.vv))}px`), r2.dataset.dev = t.dev, r2.toggleAttribute(`data-narrow`, t.narrow), r2.toggleAttribute(`data-short`, t.short), r2.toggleAttribute(`data-touch`, t.touch), r2.toggleAttribute(`data-calm`, e.calm);
}
export { A as _, L as a, O as c, b as d, I as f, v as g, g as h, d as i, D as l, _ as m, x as n, u as o, T as p, y as r, w as s, c as t, S as u, f as v };
