// Thiên Kiếp Lục — src/game/core/clientHotReload.js
async function e() {
  let e2 = document.querySelector(`script[type="module"][src*="/assets/"]`)?.getAttribute(`src`);
  if (!e2) return false;
  let t2 = await fetch(`/`, { cache: `no-store`, signal: AbortSignal.timeout(5e3) }).then((e3) => e3.ok ? e3.text() : ``).catch(() => ``);
  return t2.includes(`/assets/`) && !t2.includes(e2);
}
function t() {
  try {
    let e2 = Number(sessionStorage.getItem(`tt.reloadAt`) ?? 0);
    if (Date.now() - e2 < 6e4) return false;
    sessionStorage.setItem(`tt.reloadAt`, String(Date.now()));
  } catch {
    return false;
  }
  return r(), true;
}
var n = false;
addEventListener(`beforeunload`, (e2) => {
  n && (e2.preventDefault = () => {
  }, Object.defineProperty(e2, "returnValue", { get: () => ``, set: () => {
  } }));
}, true);
function r(e2) {
  n = true, e2 ? location.href = e2 : location.reload();
}
export { r as n, e as r, t };
