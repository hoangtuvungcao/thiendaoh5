// Thiên Kiếp Lục — src/game/screens/bootSplash.js
import { c as e, u as t } from "../network/track.js";
import { _ as n, v as r } from "../core/i18nTranslator.js";
import { n as i } from "../core/clientHotReload.js";
import { l as a } from "../engine/tex.js";
var o = [`ui.loading.tip.0`, `ui.loading.tip.1`, `ui.loading.tip.2`, `ui.loading.tip.3`, `ui.loading.tip.4`, `ui.loading.tip.5`, `ui.loading.tip.6`, `ui.loading.tip.7`], s = { 3: `ui.loading.tipTouch.3`, 5: `ui.loading.tipTouch.5`, 6: `ui.loading.tipTouch.6` }, c = (e2) => n((r.touch ? s[e2] : void 0) ?? o[e2]), l = { main: 0.05, code: 0.45, game: 0.1, art: 0.4 }, u = { main: 0, code: 0, game: 0, art: 0 }, d = () => document.getElementById(`boot`);
function f(e2, t2 = 1) {
  let n2 = d();
  if (!n2) return;
  u[e2] = Math.max(u[e2], Math.min(1, t2));
  let r2 = Object.keys(l).reduce((e3, t3) => e3 + l[t3] * u[t3], 0);
  n2.style.setProperty(`--boot-p`, r2.toFixed(3)), n2.querySelector(`.pct`).textContent = `${Math.round(r2 * 100)}%`, n2.querySelector(`.bar`).setAttribute(`aria-valuenow`, String(Math.round(r2 * 100))), n2.classList.add(`on`);
}
function p() {
  let e2 = d()?.querySelector(`.st`);
  e2 && (e2.textContent = n(`ui.loading.loading`));
}
function m() {
  let e2 = d(), t2 = e2?.querySelector(`.st`);
  if (!e2 || !t2) return;
  let n2 = document.createElement(`button`);
  n2.textContent = t2.dataset.reload ?? ``, n2.style.cssText = `font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer`, t2.replaceChildren(n2), e2.classList.add(`on`), e2.style.cssText += `;cursor:pointer;z-index:1`, e2.addEventListener(`click`, () => i());
}
function h(e2) {
  let t2 = 0;
  for (let n2 of e2) a(n2).then(() => f(`art`, ++t2 / e2.length));
}
function g(e2, t2 = [0.5, 0.5]) {
  let n2 = document.createElement(`div`);
  n2.id = `underlay`, n2.style.cssText = `position:fixed;inset:0;background:url("${e2}") ${t2[0] * 100}% ${t2[1] * 100}%/cover no-repeat`, document.body.prepend(n2);
}
var _ = () => {
  d() && e(t()), d()?.remove(), document.getElementById(`underlay`)?.remove();
};
export { m as a, g as c, f as i, h as n, p as o, _ as r, c as s, o as t };
