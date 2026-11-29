// Thiên Kiếp Lục — src/game/core/settings.js
import { $ as e } from "./client.js";
import { l as t, p as n } from "./types.js";
import { preferredMobileOrientation } from "./mobilePlayDisplay.js";
var r = globalThis.navigator?.deviceMemory ?? 8, i = r <= 2, a = r <= 4, o = typeof navigator < `u` && (/iP(hone|ad|od)/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1), s = i || o, c = (s ? 24 : 64) << 20, l = s ? 2 : 6, u = (e2, t2, n2, r2 = false) => r2 || e2 && (n2 || t2 <= 1.15);
function d(e2, t2, n2, r2 = false) {
  if (t2 <= 2) return n2;
  let i2 = 2;
  return e2 <= (r2 ? 2.7 : 2) && (i2 = 1.5), e2 <= 1.3 && (i2 = 1), Math.min(n2, i2);
}
var f = /PowerVR|Mali-(4\d\d|T\d+|G31|G51|G52)\b|Adreno \(TM\) (3\d\d|4\d\d|50\d|51[0-3]|60\d|61[0-3])\b|SwiftShader|llvmpipe|Basic Render/i, p = (e2) => f.test(e2);
function m() {
  if (typeof document > `u`) return ``;
  try {
    let e2 = document.createElement(`canvas`).getContext(`webgl`);
    if (!e2) return ``;
    let t2 = e2.getExtension(`WEBGL_debug_renderer_info`), n2 = String(e2.getParameter(t2 ? t2.UNMASKED_RENDERER_WEBGL : e2.RENDERER));
    return e2.getExtension(`WEBGL_lose_context`)?.loseContext(), n2;
  } catch {
    return ``;
  }
}
var h = i || p(m()), g = `tkl_settings`;
function _() {
  try {
    return JSON.parse(localStorage.getItem(g) ?? `{}`);
  } catch {
    return {};
  }
}
var v = _(), y = { fps: `30`, bloom: false }, b = h || v.slow === true, x = { ...y, sharp: false }, S = !!globalThis.matchMedia?.(`(pointer: coarse)`).matches, C = [0.8, 0.9, 1, 1.12, 1.25], w = { damageNumbers: true, targetPlate: true, fullscreen: false, dmgRank: true, hotbarPage2: false, shake: false, calm: !!globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches, hubMist: false, bloom: !S, names: true, uiScale: 1, camZoom: 0.9, textSpeed: 40, musicVol: 0.6, sfxVol: 0.8, mute: false, fps: `auto`, sharp: true, saver: true, otherFx: `auto`, joystick: `auto`, notify: false, pushOff: [], actAlert: true, offerPop: true, proclaim: true, autoParty: `all`, voice: true, voiceVol: 0.9, vaWhisper: n.whisper, vaParty: n.party, vaGuild: n.guild, vaMap: n.map, vaSect: n.sect, vaWorld: n.world };
w.orient = preferredMobileOrientation(void 0, { touch: S });
b && Object.assign(w, x);
function T() {
  try {
    let e2 = v, n2 = { ...w, ...e2 };
    n2.locale !== void 0 && !t(n2.locale) && delete n2.locale, [`30`, `60`, `native`, `auto`].includes(n2.fps) || (n2.fps = w.fps), [`auto`, `name`].includes(n2.otherFx) || (n2.otherFx = w.otherFx);
    for (let e3 of [`shown`]) delete n2[e3];
    n2.orient = preferredMobileOrientation(e2.orient, { touch: S, legacyPortrait: (e2.v ?? 0) < 8 && localStorage.getItem(`tkl_portrait`) === `1` });
    return C.includes(n2.camZoom) || (n2.camZoom = w.camZoom), (e2.v ?? 0) < 3 && e2.uiScale === 1.1 && (n2.uiScale = w.uiScale), (e2.v ?? 0) < 4 && S && (n2.bloom = false), (e2.v ?? 0) < 5 && e2.fps === `60` && (n2.fps = `auto`), (e2.v ?? 0) < 6 && e2.autoParty === `off` && (n2.autoParty = `all`), (e2.v ?? 0) < 7 && e2.camZoom === 1 && (n2.camZoom = w.camZoom), (e2.v ?? 0) < 10 && b && n2.fps === `auto` && n2.otherFx === `auto` && Object.assign(n2, x), (e2.v ?? 0) < 11 && e2.saver === false && !S && (n2.saver = true), n2.v = 12, n2;
  } catch {
    return { ...w };
  }
}
var E = e(T());
function D(e2) {
  for (let t2 of e2) E[t2] = w[t2];
}
var O = (e2) => e2.every((e3) => E[e3] === w[e3]);
function k() {
  Object.assign(w, x), Object.assign(E, x, { slow: true }), A();
}
function A() {
  try {
    localStorage.setItem(g, JSON.stringify(E));
  } catch {
  }
}
export { D as a, c, i as d, a as f, u as h, k as i, l, d as m, y as n, A as o, s as p, O as r, E as s, C as t, o as u };
