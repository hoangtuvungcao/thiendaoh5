// Thiên Kiếp Lục — src/game/core/uiScale.v2.js
import { s as e } from "./settings.js";
import { v as t, y as n } from "./t.v2.js";
import { i as r, n as i } from "./store.js";
var a = 0.75, o = 0.9, s = 0.9, c = 0.85, l = 0.9, u = () => t.dev === `desktop` || t.dev === `laptop` ? l : 1, d = 0.9, f = () => t.narrow ? d : 1, p = { phone: [440, 600], land: [780, 370], tablet: [900, 600], laptop: [1e3, 700], desktop: [1e3, 700] }, m = 0.85, h = 1.3;
function g() {
  let [e2, r2] = p[t.dev];
  return [m, Math.max(m, Math.min(h, Math.min(n.w / e2, n.max / r2) / (w() * S() * b() * __displayScale())))];
}
function _() {
  return v() * b() * __displayScale();
}
function v() {
  let [t2, n2] = g();
  return Math.min(n2, Math.max(t2, e.uiScale || 1));
}
var __displayScale = () => t.dev === `tablet` && !t.touch ? 0.9 : !t.touch && !t.narrow && !t.short ? Math.max(0.8, Math.min(1, n.max / 1080)) : 1;
var y = 0.9, b = () => t.narrow && !t.touch ? y : 1, x = 0.8, S = () => t.short && !t.touch ? x : 1;
function C(e2 = _()) {
  let r2 = e2 * w() * S(), [i2, a2] = p[t.dev];
  return Math.min(r2, n.w / i2, n.max / a2);
}
function w() {
  return t.touch ? t.narrow ? t.short ? 0.9 : 0.85 : s : t.narrow ? a : t.mid ? o : 1;
}
function T() {
  return C() / C(1) * S();
}
var E = `tkl_zoomx2`;
function D() {
  let e2 = i(E);
  return e2 === null ? null : { rect: e2.includes(`r`), units: e2.includes(`u`), text: e2.includes(`t`) };
}
var O = D(), k = { rect: O?.rect ?? false, units: O?.units ?? false, text: O?.text ?? false, known: O !== null };
function A() {
  let e2 = Element.prototype, n2 = e2.getBoundingClientRect, r2 = (e3) => e3.closest(`.hud, .tip`) ? C() * (t.narrow && e3.closest(`.hub`) ? c : 1) : e3.closest(`.zscreen`) ? _() : 1, i2 = (e3, t2) => t2 === 1 ? e3 : new DOMRect(e3.x * t2, e3.y * t2, e3.width * t2, e3.height * t2);
  e2.getBoundingClientRect = function() {
    return i2(n2.call(this), r2(this));
  };
}
k.rect && A();
function j(e2) {
  let t2 = C();
  if (k.known || Math.abs(t2 - 1) < 0.04) return;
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
  k.rect = c2(a2.w / i2.w, 1, t2), k.units = c2(a2.h / i2.h, 1 / t2, 1), k.text = c2(s2, 1 / t2, 1), k.known = true, r(E, (k.rect ? `r` : ``) + (k.units ? `u` : ``) + (k.text ? `t` : ``) || `-`), k.rect && A(), M();
}
function M(r2 = document.documentElement) {
  r2.style.setProperty(`--ui-scale`, String(C())), r2.style.setProperty(`--ui-user`, String(T())), r2.style.setProperty(`--hub-k`, String(t.narrow ? c : 1)), r2.style.setProperty(`--ui-pick`, String(_())), r2.toggleAttribute(`data-zoom-units`, k.units), k.text ? r2.style.setProperty(`--ui-zt`, `1`) : r2.style.removeProperty(`--ui-zt`);
  let i2 = C();
  for (let [e2, t2] of [[`--vw100`, n.w], [`--vh100`, n.max], [`--dvh100`, n.h]]) k.units ? r2.style.setProperty(e2, `${t2 / i2}px`) : r2.style.removeProperty(e2);
  r2.style.setProperty(`--kb`, `${Math.max(0, Math.round(n.h - n.vv))}px`), r2.dataset.dev = t.dev, r2.toggleAttribute(`data-narrow`, t.narrow), r2.toggleAttribute(`data-short`, t.short), r2.toggleAttribute(`data-touch`, t.touch), r2.toggleAttribute(`data-calm`, e.calm);
}
export { u as a, b as c, g as d, v as f, M as i, j as l, f as m, y as n, C as o, T as p, d as r, S as s, c as t, _ as u };
