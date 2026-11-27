// Thiên Kiếp Lục — src/game/network/errReport.v2.js
import { l as e } from "./track.v2.js";
import { t } from "../core/gameSessionStore.js";
import { a as n } from "./api.v2.js";
import { n as i } from "./connDiag.v2.js";
var a = 20, o = 10, s = 1e4, c = /* @__PURE__ */ new Set(), l = [], u = -1 / 0, d = 0;
function f(n2, r2) {
  let o2 = n2 instanceof Error ? n2 : null, f2 = String(n2), p2 = o2?.stack ?? ``, h = (p2.startsWith(f2) ? p2.slice(f2.length) : p2).split(`
`).map((e2) => e2.trim()).find(Boolean)?.replace(location.origin, ``) ?? ``, g = `${f2}|${h}`;
  c.has(g) || c.size >= a || (c.add(g), e(`js_exception`), l.push({ k: r2, msg: f2.slice(0, 300), at: h.slice(0, 200), scr: t.screen, map: t.mapId, dev: i() }), d ||= window.setTimeout(m, Math.max(1e3, u + s - Date.now())));
}
function p(e2) {
  f(e2, `err`);
}
function m() {
  clearTimeout(d), d = 0, l.length && (u = Date.now(), fetch(`${n.url}/api/clienterr`, { method: `POST`, keepalive: true, headers: { "content-type": `text/plain` }, body: JSON.stringify({ list: l.splice(0, o) }) }).catch(() => {
  }), l.length && (d = window.setTimeout(m, s)));
}
addEventListener(`error`, (e2) => {
  (e2.error || !/ResizeObserver loop/.test(e2.message)) && f(e2.error ?? e2.message, `err`);
}), addEventListener(`unhandledrejection`, (e2) => {
  e2.reason instanceof DOMException && /IDB/.test(e2.reason.message) || f(e2.reason, `rej`);
}), addEventListener(`pagehide`, m);
export { p as t };
