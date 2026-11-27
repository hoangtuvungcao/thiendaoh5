// Thiên Kiếp Lục — src/game/core/pwa.js
import { $ as e } from "./client.js";
import { t } from "./dist.js";
import { _ as n } from "./i18nTranslator.js";
var r = () => t.isNativePlatform() || matchMedia(`(display-mode: standalone), (display-mode: fullscreen)`).matches || navigator.standalone === true, i = null, a = e({ installed: r() }), o = /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1;
window.addEventListener(`beforeinstallprompt`, (e2) => {
  e2.preventDefault(), i = e2;
}), window.addEventListener(`appinstalled`, () => {
  i = null, a.installed = true;
}), !t.isNativePlatform() && `serviceWorker` in navigator && window.addEventListener(`load`, () => {
  navigator.serviceWorker.register(`/sw.js`).catch((e2) => console.warn(`[pwa]`, e2));
});
async function s() {
  if (!i) return false;
  let e2 = i;
  return i = null, await e2.prompt(), true;
}
async function c() {
  return await s() ? null : n(o ? `ui.pwa.ios` : `ui.pwa.manual`);
}
export { c as n, a as t };
