// Thiên Kiếp Lục — src/game/core/orientation.js
const __vite__mapDeps = () => [];
import { r as e, t } from "./dist.js";
import { u as n } from "./toastNoticeStore.js";
import { o as r, s as i } from "./settings.js";
import { t as a } from "./preloadHelper.v3.js";
import { _ as o, v as s, y as c } from "./i18nTranslator.js";
var l = e(`ScreenOrientation`, { web: () => a(() => import("../shared/web.v2.js").then((e2) => new e2.ScreenOrientationWeb()), []) }), u = () => t.isNativePlatform() || matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches || navigator.standalone === true, d = () => s.touch && Math.min(screen.width, screen.height) < 600;
function f(e2 = i.orient) {
  d() && (e2 ? l.lock({ orientation: e2 === `port` ? `portrait` : `landscape` }) : l.unlock()).catch(() => {
  });
}
var p = () => {
  let e2 = document.documentElement;
  return !!(e2.requestFullscreen || e2.webkitRequestFullscreen);
};
async function m(e2 = i.orient) {
  let t2 = document.documentElement;
  try {
    if (t2.requestFullscreen) await t2.requestFullscreen({ navigationUI: `hide` });
    else if (t2.webkitRequestFullscreen) await t2.webkitRequestFullscreen();
    else return false;
  } catch {
    return false;
  }
  return i.fullscreen = true, r(), f(e2), true;
}
function h(e2) {
  i.orient = e2, d() && !u() && (p() ? document.fullscreenElement || m(e2) : e2 === `land` != c.w >= c.max && n(o(`ui.settings.orient.turn`)));
}
var g = () => s.touch && !u() && p();
function _(e2) {
  i.fullscreen = e2, e2 ? document.fullscreenElement || m().then((e3) => {
    e3 || (i.fullscreen = false);
  }) : document.fullscreenElement && document.exitFullscreen().catch(() => {
  });
}
function v() {
  let e2 = () => {
    !document.fullscreenElement && i.fullscreen && (i.fullscreen = false, r());
  };
  return e2(), document.addEventListener(`fullscreenchange`, e2), () => document.removeEventListener(`fullscreenchange`, e2);
}
export { _ as a, h as i, g as n, v as o, d as r, f as t };
