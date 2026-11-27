// Thiên Kiếp Lục — src/game/network/connDiag.js
import { l as e, o as t, p as n, u as r } from "./track.js";
import { o as i } from "../core/gameSessionStore.js";
import { o as a } from "../core/phaserSceneBridge.js";
var o = { inventory: `inventory`, tuLuyen: `realm_screen`, companion: `pet_screen`, treasure: `tran_bao_cac`, guild: `guild_main`, arena: `pvp_arena`, smith: `forge_screen`, shop: `shop` }, s = (e2) => o[e2] ?? e2.replace(/[A-Z]/g, (e3) => `_${e3.toLowerCase()}`);
function c(e2, t2, n2) {
  let r2 = ``, i2 = -1;
  for (let n3 in e2) e2[n3] && (t2[n3] ?? 0) > i2 && (r2 = n3, i2 = t2[n3] ?? 0);
  return n2 && (t2.npc ?? 0) > i2 && (r2 = n2), r2 ? s(r2) : `home_city`;
}
var l = class {
  at = 0;
  map = ``;
  sum = 0;
  n = 0;
  ents = 0;
  prev = -1 / 0;
  last = /* @__PURE__ */ new Map();
  sample(e2, t2, n2, r2, i2) {
    this.at && e2 - this.prev > 3e4 && (this.at = 0), this.prev = e2;
    let a2 = r2 && t2 > 0 && t2 < 24, o2 = this.at && (!a2 || n2 !== this.map || e2 - this.at >= 6e4) ? this.end(e2) : null;
    return a2 && (this.at || (this.at = e2, this.map = n2, this.sum = 0, this.n = 0, this.ents = 0), this.sum += t2, this.n++, this.ents = Math.max(this.ents, i2())), o2;
  }
  pause() {
    this.at = 0;
  }
  end(e2) {
    let t2 = e2 - this.at, n2 = this.map;
    return this.at = 0, t2 <= 5e3 || e2 - (this.last.get(n2) ?? -1 / 0) < 3e5 ? null : (this.last.set(n2, e2), { map_id: n2, fps_current: Math.round(this.sum / this.n), entity_count: this.ents, duration_sec: Math.round(t2 / 100) / 10 });
  }
};
function u(e2, t2, n2) {
  return e2 ? `tab_frozen_by_os` : t2 <= 3e4 ? `network_changed` : n2 >= 3e3 ? `socket_timeout` : `websocket_closed_abnormal`;
}
function d(e2) {
  if (e2.startsWith(`ground:`)) return `paint`;
  if (/^[\da-f]{8}-[\da-f]{4}-/.test(e2)) return `text`;
  let t2 = e2.indexOf(`:`), n2 = e2.indexOf(`/`);
  if (t2 > 0 && (n2 < 0 || t2 < n2)) {
    let n3 = e2.slice(0, t2).replace(/[^a-z]/gi, ``).slice(0, 6);
    return n3 === `ui` ? `ui-${(/^[a-z]+/i.exec(e2.slice(t2 + 1))?.[0] ?? ``).slice(0, 8)}` : n3 || `x`;
  }
  return e2.split(`/`)[0].replace(/[^a-z]/gi, ``).slice(0, 8) || `x`;
}
function f(e2, t2, n2, r2) {
  return n2 - t2 >= 60 || n2 < t2 ? { hs: [...n2 < t2 ? [] : e2, r2].slice(-16), hu: n2 } : { hs: [...e2], hu: t2 };
}
var p = (e2) => [[15, `h15`], [5, `h5`], [1, `h1`]].flatMap(([t2, n2]) => e2.length >= t2 ? [`${n2}=${e2[e2.length - t2]}`] : []).join(` `), m = `tkl_diag`, h = `tkl_alive`, g = `tkl_lean`, _ = () => {
  let e2 = performance.memory;
  return e2 ? Math.round(e2.usedJSHeapSize / 1048576) : void 0;
}, v = () => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
}, y = () => {
  try {
    return JSON.parse(v()?.getItem(m) ?? `{}`);
  } catch {
    return {};
  }
}, b = (e2) => {
  try {
    v()?.setItem(m, JSON.stringify(e2));
  } catch {
  }
}, x = (e2) => b({ ...y(), ...e2 });
if (v()?.getItem(h)) {
  x({ crash: 1 }), e(`session_ended_abnormal`);
  try {
    v()?.setItem(g, `1`);
  } catch {
  }
}
try {
  v()?.setItem(h, `1`);
} catch {
}
var S = !!v()?.getItem(g);
addEventListener(`pagehide`, () => {
  try {
    v()?.removeItem(h);
  } catch {
  }
}), addEventListener(`pageshow`, () => {
  try {
    v()?.setItem(h, `1`);
  } catch {
  }
}), addEventListener(`webglcontextlost`, () => {
  x({ gl: (y().gl ?? 0) + 1 }), e(`webgl_context_lost`);
}, true), setInterval(() => {
  let e2 = a.scene;
  if (!e2) return;
  let t2 = (e3) => Math.round(e3 * 4 / 1048576), r2 = /* @__PURE__ */ new Map(), i2 = 0;
  for (let [t3, n2] of Object.entries(e2.textures.list)) {
    let e3 = 0;
    for (let t4 of n2.source) e3 += t4.width * t4.height;
    let a2 = d(t3);
    r2.set(a2, (r2.get(a2) ?? 0) + e3), i2 += e3;
  }
  let o2 = (e2.game.renderer.drawingContextPool?.agePool ?? []).reduce((e3, t3) => e3 + t3.width * t3.height * 2, 0);
  o2 && r2.set(`fbuf`, o2);
  let s2 = [...r2].sort((e3, t3) => t3[1] - e3[1]).slice(0, 10).map(([e3, n2]) => `${e3}:${t2(n2)}`).join(` `), c2 = n(), l2 = Math.round(performance.now() / 1e3), u2 = y();
  x({ up: l2, ...f(u2.hs ?? [], u2.hu ?? -60, l2, t2(i2)), tex: t2(i2), mix: s2, n: e2.state()?.players?.size ?? 0, map: e2.mapId, img: Math.round(c2.bytes / 1048576), js: _(), imgQ: c2.active + c2.queued, wl: S ? 1 : void 0, dpr: Math.round(e2.game.canvas.width / Math.max(1, innerWidth) * 10) / 10 });
}, 5e3);
var C = performance.now(), w = -1 / 0, T = { at: -1 / 0, ms: 0 };
document.addEventListener(`visibilitychange`, () => {
  w = performance.now();
}), setInterval(() => {
  let t2 = performance.now(), n2 = t2 - C - 1e3, r2 = !document.hidden && w <= C;
  C = t2, n2 > 2e3 && (T = { at: t2, ms: n2 }), n2 > 5e3 && n2 < 6e4 && r2 && e(`freeze_anr`);
}, 1e3);
function E(e2) {
  let t2 = { c: e2, at: Date.now() };
  document.hidden && (t2.hid = 1), performance.now() - T.at < 3e4 && (t2.st = Math.round(T.ms / 1e3)), x(t2);
}
var D = -1 / 0, O, k = 0, A = null, j = () => {
  D = performance.now();
};
addEventListener(`online`, j), addEventListener(`offline`, j), navigator.connection?.addEventListener?.(`change`, j);
function M(e2) {
  let t2 = setInterval(() => {
    let t3 = performance.now();
    document.hidden || !e2.connection?.isOpen || k && t3 - k < 3e4 || (k = t3, e2.ping((e3) => {
      O = e3, k = 0;
    }));
  }, 5e3);
  return () => {
    clearInterval(t2), k = 0;
  };
}
function N() {
  let e2 = performance.now();
  A && e2 - A.at > 6e5 && P(`retry_abandoned`), !A && (A = { at: e2, frozen: document.hidden || e2 - T.at < 3e4 || e2 - C > 3e3, net: e2 - D, wait: k ? e2 - k : 0, ping: O, map: r() }, k = 0);
  return A;
}
function P(e2, n2 = A) {
  if (!n2 || n2 !== A) return;
  A = null;
  let r2 = D - n2.at;
  t(`network_disconnect`, { disconnect_reason: u(n2.frozen, Math.min(n2.net, r2 >= 0 ? r2 : 1 / 0), n2.wait), ping_ms: n2.ping, map_id: n2.map, reconnect_success: +(e2 === true || e2 === `auto_reconnected`), reconnect_outcome: typeof e2 === `string` ? e2 : e2 ? `auto_reconnected` : `retry_abandoned`, role_id: void 0 });
}
i((reason) => P(reason ?? `session_ended`));
var F = () => {
  let e2 = navigator.userAgent, t2 = /FBAN|FBAV|FB_IAB|Messenger/.test(e2) ? `-fb` : /Zalo/i.test(e2) ? `-zalo` : ``;
  return (/iPhone/.test(e2) ? `iphone` : /iPad|Macintosh.*Mobile/.test(e2) || /Macintosh/.test(e2) && navigator.maxTouchPoints > 1 ? `ipad` : /Android/.test(e2) ? `android` : /Mac/.test(e2) ? `mac` : /Win/.test(e2) ? `win` : `other`) + t2;
};
function I() {
  let e2 = y();
  if (e2.c === void 0 && !e2.crash && !e2.gl) return;
  b({ tex: e2.tex, mix: e2.mix, n: e2.n, map: e2.map, img: e2.img, js: e2.js, imgQ: e2.imgQ, wl: e2.wl, dpr: e2.dpr, ...e2.crash ? {} : { up: e2.up, hs: e2.hs, hu: e2.hu } });
  let t2 = navigator.deviceMemory;
  return [`dev=${F()}`, e2.c !== void 0 && `close=${e2.c}`, e2.at && `ago=${Math.round((Date.now() - e2.at) / 1e3)}s`, e2.crash && `crash=1`, e2.gl && `gl=${e2.gl}`, e2.hid && `hid=1`, e2.st && `stall=${e2.st}s`, e2.up && `up=${e2.up}s`, e2.hs?.length && p(e2.hs), S && `lean=1`, e2.wl && `wl=1`, e2.dpr && `dpr=${e2.dpr}`, e2.tex !== void 0 && `tex=${e2.tex}MB`, e2.img !== void 0 && `img=${e2.img}MB`, e2.js && `js=${e2.js}MB`, e2.imgQ && `iq=${e2.imgQ}`, e2.mix, e2.n !== void 0 && `n=${e2.n}`, e2.map && `map=${e2.map}`, t2 && `ram=${t2}G`, `scr=${screen.width}x${screen.height}x${devicePixelRatio}`].filter(Boolean).join(` `).slice(0, 320);
}
export function localManualReconnect() {
  const episode = A;
  if (episode) episode.manual = true;
  return (reason) => P(reason, episode);
}
export { E as a, l as c, N as i, c as l, F as n, I as o, P as r, M as s, S as t };
