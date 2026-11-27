// Thiên Kiếp Lục — src/game/core/reload.js
const __vite__mapDeps = () => [];
import { t as e } from "./dist.kd.js";
import { t } from "./preloadHelper.kd.js";
var n = e.isNativePlatform();
async function r() {
  if (n) return !!await (await t(async () => {
    let { readyBundle: e3 } = await import("../shared/nativeUpdate.js");
    return { readyBundle: e3 };
  }, [])).readyBundle();
  let e2 = document.querySelector(`script[type="module"][src*="/assets/"]`)?.getAttribute(`src`);
  if (!e2) return false;
  let r2 = await fetch(`/`, { cache: `no-store`, signal: AbortSignal.timeout(5e3) }).then((e3) => e3.ok ? e3.text() : ``).catch(() => ``);
  return r2.includes(`/assets/`) && !r2.includes(e2);
}
function i() {
  try {
    let e2 = Number(sessionStorage.getItem(`tt.reloadAt`) ?? 0);
    if (Date.now() - e2 < 6e4) return false;
    sessionStorage.setItem(`tt.reloadAt`, String(Date.now()));
  } catch {
    return false;
  }
  return o(), true;
}
var a = false;
addEventListener(`beforeunload`, (e2) => {
  a && (e2.preventDefault = () => {
  }, Object.defineProperty(e2, "returnValue", { get: () => ``, set: () => {
  } }));
}, true);
function o(e2) {
  a = true, e2 ? location.href = e2 : n ? t(() => import("../shared/nativeUpdate.js").then((e3) => e3.applyBundle()), []).catch(() => false).then((e3) => {
    e3 || location.reload();
  }) : location.reload();
}
export { o as n, r, i as t };
