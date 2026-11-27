// Thiên Kiếp Lục — src/game/network/track.kd.js
import { $ as e, V as t, rt as n, tt as r } from "../core/client.kd.js";
import { x as i } from "../data/artIndex.kd.js";
import { n as a, t as o } from "../core/memory.js";
import { s } from "../core/session.js";
import { n as c } from "../core/version.kd.js";
var l = new class {
  #e = n(null);
  get target() {
    return t(this.#e);
  }
  set target(e2) {
    r(this.#e, e2);
  }
  #t = n(null);
  get gvAt() {
    return t(this.#t);
  }
  set gvAt(e2) {
    r(this.#t, e2);
  }
  #n = n(``);
  get action() {
    return t(this.#n);
  }
  set action(e2) {
    r(this.#n, e2, true);
  }
  #r = n(``);
  get ride() {
    return t(this.#r);
  }
  set ride(e2) {
    r(this.#r, e2, true);
  }
  #i = n(0);
  get combatAt() {
    return t(this.#i);
  }
  set combatAt(e2) {
    r(this.#i, e2, true);
  }
  #a = n(false);
  get pathing() {
    return t(this.#a);
  }
  set pathing(e2) {
    r(this.#a, e2, true);
  }
  previewSkin = null;
  #o = n(``);
  get hitId() {
    return t(this.#o);
  }
  set hitId(e2) {
    r(this.#o, e2, true);
  }
  #s = n(0);
  get hitAt() {
    return t(this.#s);
  }
  set hitAt(e2) {
    r(this.#s, e2, true);
  }
  #c = n(null);
  get died() {
    return t(this.#c);
  }
  set died(e2) {
    r(this.#c, e2);
  }
  #l = n(null);
  get mech() {
    return t(this.#l);
  }
  set mech(e2) {
    r(this.#l, e2);
  }
  #u = n(false);
  get floorWarn() {
    return t(this.#u);
  }
  set floorWarn(e2) {
    r(this.#u, e2, true);
  }
  #d = n(``);
  get toaBite() {
    return t(this.#d);
  }
  set toaBite(e2) {
    r(this.#d, e2, true);
  }
  #f = n(-1);
  get trialHp() {
    return t(this.#f);
  }
  set trialHp(e2) {
    r(this.#f, e2, true);
  }
  reset() {
    this.target = null, this.gvAt = null, this.action = ``, this.ride = ``, this.combatAt = 0, this.pathing = false, this.previewSkin = null, this.hitId = ``, this.hitAt = 0, this.died = null, this.mech = null, this.floorWarn = false, this.trialHp = -1, this.toaBite = ``;
  }
}(), u = new class {
  #e = n(null);
  get base() {
    return t(this.#e);
  }
  set base(e2) {
    r(this.#e, e2);
  }
  #t = n(null);
  get me() {
    return t(this.#t);
  }
  set me(e2) {
    r(this.#t, e2);
  }
  #n = n(null);
  get dest() {
    return t(this.#n);
  }
  set dest(e2) {
    r(this.#n, e2);
  }
  #r = n([]);
  get players() {
    return t(this.#r);
  }
  set players(e2) {
    r(this.#r, e2);
  }
  #i = n([]);
  get near() {
    return t(this.#i);
  }
  set near(e2) {
    r(this.#i, e2);
  }
  #a = n([]);
  get partyNear() {
    return t(this.#a);
  }
  set partyNear(e2) {
    r(this.#a, e2);
  }
  #o = n([]);
  get monsters() {
    return t(this.#o);
  }
  set monsters(e2) {
    r(this.#o, e2);
  }
  #s = n([]);
  get looks() {
    return t(this.#s);
  }
  set looks(e2) {
    r(this.#s, e2);
  }
  reset() {
    this.base = null, this.me = null, this.dest = null, this.players = [], this.near = [], this.partyNear = [], this.monsters = [], this.looks = [];
  }
}(), ee = { n: 0 }, d = e({ fps: 0, target: 0 }), te = e({ n: 0 }), f = { scene: null };
s(() => {
  l.reset(), u.reset(), d.fps = 0, d.target = 0, f.scene = null;
});
var p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new WeakSet(), ne = 65536, h = 0, g = 0, _ = 0, v = /* @__PURE__ */ new Set();
function y() {
  for (; g < a && v.size; ) {
    let e2 = v.values().next().value;
    for (let t2 of v) if (t2.urgent()) {
      e2 = t2;
      break;
    }
    v.delete(e2), e2.go();
  }
}
function b(e2, t2 = true) {
  return new Promise((n2, r2) => {
    v.add({ go: () => {
      g++, _ = Math.max(_, g), Promise.resolve().then(e2).then(n2, r2).finally(() => {
        g--, y();
      });
    }, urgent: typeof t2 == `function` ? t2 : () => t2 }), y();
  });
}
function x(e2, t2) {
  let n2 = p.get(e2);
  if (n2) return p.delete(e2), p.set(e2, n2), n2.priority ||= t2, n2;
  let r2 = new Image();
  r2.crossOrigin = `anonymous`, m.add(r2);
  let a2, s2 = { im: r2, p: new Promise((e3) => {
    a2 = e3;
  }), bytes: 0, priority: t2 };
  p.set(e2, s2);
  let c2 = () => typeof r2.decode == `function` ? r2.decode().catch(() => {
  }) : Promise.resolve(), l2 = () => {
    if (m.delete(r2), r2.onload = r2.onerror = null, p.get(e2) === s2) {
      s2.bytes = r2.naturalWidth * r2.naturalHeight * 4, h += s2.bytes;
      for (let [e3, t3] of p) {
        if (h <= o) break;
        t3.bytes && (p.delete(e3), h -= t3.bytes);
      }
    }
    a2(r2);
  }, u2 = () => {
    m.delete(r2), r2.onload = r2.onerror = null, p.get(e2) === s2 && p.delete(e2), a2(null);
  };
  return t2 ? (r2.onload = () => {
    (r2.naturalWidth * r2.naturalHeight <= ne ? c2() : b(c2)).then(l2, u2);
  }, r2.onerror = u2, r2.src = i(e2)) : b(() => new Promise((t3) => {
    r2.onload = () => {
      c2().then(() => {
        l2(), t3();
      });
    }, r2.onerror = () => {
      u2(), t3();
    }, r2.src = i(e2);
  }), () => s2.priority).catch(u2), s2;
}
var re = (e2) => x(e2, true).im, S = (e2) => {
  let t2 = p.get(e2);
  return t2 && !m.has(t2.im) && t2.im.naturalWidth > 0 ? t2.im : null;
}, ie = (e2, t2 = true) => x(e2, t2).p, ae = (e2) => m.has(e2), oe = () => ({ bytes: h, images: p.size, active: g, queued: v.size, peak: _, budget: o, parallel: a }), C = 200, w = 18e5, T = `tkl_trk`, E = `tkl_trk_src`, D = null, O = () => ({}), k = [], A = 1500, se = 1e4, j = 100, M, N = 0, P = 0, F = () => {
  try {
    return localStorage;
  } catch {
    return null;
  }
}, I = () => crypto.randomUUID?.() ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`, L = null;
function R(e2 = Date.now()) {
  if (!L) try {
    L = JSON.parse(F()?.getItem(T) ?? `null`);
  } catch {
    L = null;
  }
  (!L || e2 - L.last > w) && (L = { id: `ses_${I().replace(/-/g, ``).slice(0, 12)}`, n: (L?.n ?? 0) + 1, last: e2 }, ve().then((e3) => B(`game_session_start`, e3))), L.last = e2;
  try {
    F()?.setItem(T, JSON.stringify(L));
  } catch {
  }
  return L;
}
var ce = (() => {
  let e2 = new URLSearchParams(location.search), t2 = (e2.get(`src`) ?? e2.get(`utm_source`) ?? ``).toLowerCase().replace(/[^a-z0-9_]/g, `_`).slice(0, 32), n2 = ``;
  try {
    n2 = sessionStorage.getItem(E) ?? ``;
  } catch {
  }
  let r2 = (() => {
    try {
      return new URL(document.referrer).hostname;
    } catch {
      return ``;
    }
  })(), i2 = navigator.userAgent, a2 = t2 || n2 || (/GiG/i.test(i2) ? `gig_app` : /Zalo/i.test(i2) || /zalo/.test(r2) ? `zalo_link` : /FBAN|FBAV|FB_IAB|Messenger/.test(i2) || /facebook|fb\.com/.test(r2) ? `facebook` : /(^|\.)gig\.vn$/.test(r2) ? `gig_vn` : /tklgame\.com$/.test(location.hostname) ? `tklgame_com` : `other`);
  try {
    sessionStorage.setItem(E, a2);
  } catch {
  }
  return a2;
})(), z = /* @__PURE__ */ new Map();
function le(e2, t2, n2, r2 = {}, i2 = `tanThu`) {
  let a2 = Date.now(), o2 = z.get(t2);
  n2 === `show` && z.set(t2, a2), B(`tutorial_step`, { tutorial_id: i2, tutorial_step: e2, step_key: t2, action: n2, duration_sec: n2 !== `show` && o2 ? Math.round((a2 - o2) / 100) / 10 : void 0, ...r2 });
}
function B(e2, t2 = {}, n2 = {}) {
  let r2 = Date.now(), i2 = R(r2), a2 = O(), o2 = { session_id: i2.id, role_id: a2.role_id, server_id: a2.server_id, level: n2.level ?? a2.level, power: n2.power ?? a2.power, vip_level: n2.vip ?? a2.vip_level, build_version: c, entry_source: ce, event_ts: r2, event_id: I(), ...t2 };
  for (let e3 in o2) (o2[e3] === void 0 || o2[e3] === ``) && delete o2[e3];
  k.push([e2, JSON.stringify(o2), o2]) > C && k.shift(), N ||= r2, H();
}
var V = () => Math.max(0, N + se - Date.now());
function H(e2 = Math.min(A, V())) {
  D && k.length && (clearTimeout(M), M = setTimeout(() => {
    M = void 0;
    let e3 = P + A - Date.now();
    if (e3 > 0 && V() > 0) {
      H(Math.min(e3, V()));
      return;
    }
    U(1), N = k.length ? Date.now() : 0, H(j);
  }, e2));
}
function U(e2) {
  for (let [t2, n2, r2] of k.splice(0, e2)) try {
    D(t2, n2, r2);
  } catch (e3) {
    console.error(`[track]`, e3);
  }
}
function W() {
  D && (clearTimeout(M), M = void 0, U(k.length), N = 0);
}
function ue(e2) {
  D = e2, k.length && (N = Date.now()), H();
}
function de(e2) {
  O = e2;
}
var fe = () => O().map_id, G = document.visibilityState === `visible` ? performance.now() : -1, K = 0;
function q(e2) {
  let t2 = performance.now();
  G >= 0 && (K += t2 - G, G = e2 === `background` || e2 === `close_tab` ? -1 : t2), !(K < 1e3) && (B(`game_engagement`, { engagement_time_msec: Math.round(K), trigger: e2 }), K = 0);
}
var J = 0, Y = 0, X = false;
function pe() {
  J = performance.now();
  let e2 = (() => {
    try {
      return !F()?.getItem(`tkl_trk_seen`);
    } catch {
      return false;
    }
  })();
  try {
    F()?.setItem(`tkl_trk_seen`, `1`);
  } catch {
  }
  Y = +!!e2, B(`loading_start`, { screen_name: `boot_loading`, is_first_time: Y, network_type: $() }), document.addEventListener(`visibilitychange`, () => {
    document.visibilityState === `hidden` ? (q(`background`), W()) : (G = performance.now(), R());
  }), addEventListener(`pagehide`, () => {
    Q(`abandon`), q(`close_tab`), W();
  }), setInterval(() => {
    document.visibilityState === `visible` && q(`heartbeat`);
  }, 6e4);
  let t2 = 0, n2 = () => {
    let e3 = Date.now();
    e3 - t2 > 3e4 && (t2 = e3, R(e3));
  };
  addEventListener(`pointerdown`, n2, { passive: true, capture: true }), addEventListener(`keydown`, n2, { passive: true, capture: true });
  let r2 = () => {
    P = Date.now();
  };
  for (let e3 of [`pointerdown`, `pointermove`, `keydown`, `wheel`]) addEventListener(e3, r2, { passive: true, capture: true });
}
function me(e2) {
  !X && J && (X = true, B(`loading_complete`, { screen_name: `boot_loading`, loading_time_ms: Math.round(performance.now() - J), is_first_time: Y, network_type: $(), target_map_id: e2 }));
}
var Z = null, he = (e2, t2) => {
  Z = { map: e2, from: t2, at: performance.now() };
};
function Q(e2 = `ok`) {
  Z &&= (B(`map_load`, { map_id: Z.map, from_map_id: Z.from, loading_time_ms: Math.round(performance.now() - Z.at), result: e2, network_type: $() }), null);
}
function $() {
  let e2 = navigator.connection;
  return e2 ? e2.type === `wifi` || e2.type === `ethernet` ? `wifi` : e2.effectiveType === `4g` ? `4g` : e2.effectiveType === `3g` || e2.effectiveType === `2g` || e2.effectiveType === `slow-2g` ? `3g` : e2.type === `cellular` ? `4g` : `unknown` : `unknown`;
}
var ge = 0;
function _e(e2) {
  ++ge > 20 || B(`client_error`, { error_type: e2, map_id: O().map_id });
}
async function ve() {
  let e2 = navigator.userAgent, t2 = navigator, n2 = await Promise.race([t2.userAgentData?.getHighEntropyValues?.([`model`]).catch(() => void 0), new Promise((e3) => setTimeout(e3, 1e3))]), r2 = /iPhone|iPad|iPod/.test(e2) || /Macintosh/.test(e2) && navigator.maxTouchPoints > 1, i2 = /Android/.test(e2), a2 = r2 || i2, o2 = r2 ? `iOS` : i2 ? `Android` : /Windows/.test(e2) ? `Windows` : /Mac OS X/.test(e2) ? `macOS` : `other`, s2 = (r2 ? /OS (\d+[._]\d+)/.exec(e2)?.[1]?.replace(`_`, `.`) : i2 ? /Android (\d+(?:\.\d+)?)/.exec(e2)?.[1] : /Windows NT (\d+\.\d+)/.exec(e2)?.[1] ?? /Mac OS X (\d+[._]\d+)/.exec(e2)?.[1]?.replace(`_`, `.`)) ?? void 0, c2 = /Zalo/i.test(e2) ? `Zalo_InApp_Browser` : /FBAN|FBAV|FB_IAB|Messenger/.test(e2) ? `Facebook_InApp_Browser` : /GiG/i.test(e2) ? `GiG_InApp_WebView` : a2 ? /CriOS|Chrome/.test(e2) ? `Chrome Mobile` : /Safari/.test(e2) ? `Mobile Safari` : `Mobile Other` : /Edg\//.test(e2) ? `Desktop Edge` : /Chrome/.test(e2) ? `Desktop Chrome` : /Firefox/.test(e2) ? `Desktop Firefox` : /Safari/.test(e2) ? `Desktop Safari` : `Desktop Other`, l2 = /iPhone/.test(e2) ? `iPhone` : r2 ? `iPad` : i2 ? n2?.model || /;\s*([^;)]+?)\s+Build\//.exec(e2)?.[1] || `Android` : `PC_${c2.replace(`Desktop `, ``)}`;
  return { session_number: L?.n, device_model: l2, browser_name: c2, os_name: o2, os_version: s2, device_memory_gb: t2.deviceMemory };
}
export { f as C, u as S, S as _, he as a, ee as b, me as c, le as d, re as f, ie as g, b as h, Q as i, _e as l, ae as m, ue as n, B as o, oe as p, q as r, pe as s, de as t, fe as u, te as v, l as x, d as y };
