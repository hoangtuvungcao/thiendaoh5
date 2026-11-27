// Thiên Kiếp Lục — src/game/screens/gate.kd.js
import { $ as e } from "../core/client.kd.js";
import { s as t } from "../core/session.js";
import { i as n, n as r, t as i } from "../core/store.kd.js";
import { a, i as o, n as s, o as c, t as l } from "../network/api.kd.js";
import { n as u } from "../core/reload.js";
var d = 3e3, f = (e2) => typeof e2 == `object` && !!e2 && !Array.isArray(e2);
function p(e2) {
  try {
    let t2 = new URL(String(e2));
    return t2.protocol === `http:` || t2.protocol === `https:` ? t2.origin : null;
  } catch {
    return null;
  }
}
function m(e2) {
  if (!f(e2) || !f(e2.self) || typeof e2.self.id != `string` || !Array.isArray(e2.list)) return null;
  let t2 = /* @__PURE__ */ new Set(), n2 = [];
  for (let r3 of e2.list) {
    if (!f(r3) || typeof r3.id != `string` || typeof r3.name != `string` || t2.has(r3.id)) continue;
    let e3 = p(r3.url);
    e3 && (t2.add(r3.id), n2.push({ id: r3.id, name: r3.name.trim() || r3.id, url: e3 }));
  }
  let r2 = typeof e2.self.name == `string` ? e2.self.name.trim() : ``;
  return { self: e2.self.id, name: r2, list: n2 };
}
function h(e2) {
  if (!f(e2) || typeof e2.online != `number` || !Number.isFinite(e2.online) || typeof e2.ready != `boolean` || typeof e2.draining != `boolean`) return null;
  let t2 = typeof e2.cap == `number` && Number.isFinite(e2.cap) && e2.cap > 0 ? Math.floor(e2.cap) : 0;
  return { online: Math.max(0, Math.floor(e2.online)), ready: e2.ready, draining: e2.draining, ...t2 ? { cap: t2 } : {} };
}
function g(e2, t2) {
  let n2 = e2.findIndex((e3) => e3.id === t2);
  return n2 <= 0 ? [...e2] : [e2[n2], ...e2.slice(0, n2), ...e2.slice(n2 + 1)];
}
function _(e2) {
  let t2 = /^s([1-9]\d*)$/.exec(e2)?.[1], n2 = t2 ? Number(t2) : 0;
  return Number.isSafeInteger(n2) && n2 > 0 ? n2 : 0;
}
function v(e2, t2) {
  let n2 = /^(S[1-9]\d*)\s*[·•:–—-]\s*(.+)$/iu.exec(t2.trim());
  return { code: /^s[1-9]\d*$/u.test(e2) ? e2.toUpperCase() : e2, name: n2 && n2[1].toLowerCase() === e2 ? n2[2] : t2 };
}
function y(e2) {
  return [...e2].sort((e3, t2) => (t2.open ?? 0) - (e3.open ?? 0) || _(t2.id) - _(e3.id));
}
var b = [`ui.servers.free`, `ui.servers.mid`, `ui.servers.busy`];
function x(e2) {
  let t2 = y(e2.filter((e3) => b.includes(e3.sv.key))), n2 = t2.filter((e3) => e3.tag === `new` || e3.tag === `rec`);
  return n2.length ? n2 : t2.slice(0, 1);
}
function S(e2) {
  let t2 = [...new Set(y(e2).map((e3) => e3.zone ?? ``))];
  return [...t2.filter(Boolean), ...t2.filter((e3) => !e3)];
}
var C = { mid: 0.5, busy: 0.8 };
function w(e2, t2) {
  let n2 = t2 ? e2 / t2 : 0;
  return n2 >= 1 ? { tone: `danger`, key: `ui.servers.full`, n: e2 } : n2 >= C.busy ? { tone: `warn`, key: `ui.servers.busy`, n: e2 } : n2 >= C.mid ? { tone: `mid`, key: `ui.servers.mid`, n: e2 } : { tone: `success`, key: `ui.servers.free`, n: e2 };
}
function T(e2) {
  return e2 === void 0 ? { tone: `faint`, key: `ui.servers.checking`, n: 0 } : e2 === null ? E : e2.draining ? { tone: `faint`, key: `ui.servers.draining`, n: 0 } : e2.ready ? w(e2.online, e2.cap) : { tone: `faint`, key: `ui.servers.starting`, n: 0 };
}
var E = { tone: `danger`, key: `ui.servers.offline`, n: 0 };
function D(e2) {
  return e2.state === `soon` ? { tone: `faint`, key: `ui.servers.soon`, n: 0 } : e2.state === `maint` ? { tone: `faint`, key: `ui.servers.draining`, n: 0 } : e2.state === `down` ? E : w(e2.online ?? 0, e2.cap);
}
function O(e2, t2) {
  let n2 = /* @__PURE__ */ new Map();
  for (let e3 of t2) n2.set(e3.sid, Math.max(n2.get(e3.sid) ?? 0, e3.lastSeen));
  return [...e2].sort((e3, t3) => +!!n2.has(t3.id) - !!n2.has(e3.id) || (n2.get(t3.id) ?? 0) - (n2.get(e3.id) ?? 0));
}
async function k(e2 = fetch, t2 = d) {
  try {
    let n2 = await e2(`/api/servers`, { signal: AbortSignal.timeout(t2) });
    return n2.ok ? m(await n2.json()) : null;
  } catch {
    return null;
  }
}
async function A(e2, t2 = fetch, n2 = d) {
  try {
    let r2 = await t2(new URL(`/api/status`, e2).href, { signal: AbortSignal.timeout(n2) });
    return r2.ok ? h(await r2.json()) : null;
  } catch {
    return null;
  }
}
var j = `tkl_server`, M = { get: (e2) => {
  try {
    return (e2 ?? localStorage).getItem(j);
  } catch {
    return null;
  }
}, set: (e2, t2) => {
  try {
    (t2 ?? localStorage).setItem(j, e2);
  } catch {
  }
} }, N = e({ on: false, list: [], roles: [], account: ``, gamota: false, gamotaReal: false, linkGift: false, picked: ``, choose: null, xinfo: { go: false, home: `` } }), P = `tkl_cross`;
function F() {
  try {
    let e2 = JSON.parse(r(P) ?? `null`);
    return e2 && typeof e2.sid == `string` && typeof e2.url == `string` ? e2 : null;
  } catch {
    return null;
  }
}
var I = null, L = class extends Error {
}, R = `main`, z = null, B = typeof document < `u` && (!!document.querySelector(`meta[name="tkl-gate"]`) || false);
function V(e2 = false) {
  return B ? (z && !e2 || (z = H(e2 ? 1 : 3)), z) : Promise.resolve(false);
}
async function H(e2) {
  for (let t2 = 0; ; t2++) try {
    return U(await s.servers());
  } catch (n2) {
    if (t2 + 1 >= e2 || n2 instanceof l && n2.status === 404) return z = null, N.on;
    await new Promise((e3) => setTimeout(e3, 1e3 * (t2 + 1)));
  }
}
function U(e2) {
  return e2.gate ? (N.on = true, R = e2.legacy, N.list = e2.list, N.roles = e2.roles ?? [], N.account = e2.account?.username ?? ``, N.gamota = !!e2.account?.gamota, N.gamotaReal = !!e2.account?.gamotaReal, N.linkGift = !!e2.account?.linkGift, !e2.account && o.get() && o.clear(), N.list.some((e3) => e3.id === N.picked && e3.state !== `soon`) || (N.picked = G(e2.account?.last ?? null)), K(N.picked), true) : false;
}
var W = () => {
  let e2 = y(N.list);
  return (e2.find((e3) => e3.state === `open`) ?? e2.find((e3) => e3.state !== `soon`))?.id ?? ``;
};
function G(e2) {
  let t2 = (e3) => e3 && N.list.some((t3) => t3.id === e3 && t3.state !== `soon`) ? e3 : ``, n2 = [...N.roles].sort((e3, t3) => t3.lastSeen - e3.lastSeen)[0]?.sid;
  return t2(M.get()) || t2(e2) || t2(n2) || W();
}
function K(e2) {
  let t2 = N.list.find((t3) => t3.id === e2);
  (t2?.id ?? ``) !== N.picked && (I = null, N.choose = null), N.picked = t2?.id ?? ``, a.sid = t2?.id ?? ``, a.url = t2?.url ?? ``, t2 && M.set(t2.id);
  let n2 = F();
  n2 && t2 && n2.home === t2.id && r(`tkl_token:${n2.sid}`) ? (a.sid = n2.sid, a.url = n2.url) : n2 && i(P);
}
async function q(e2) {
  let t2 = N.picked || a.sid, r2 = await s.gateLogin(e2.url, e2.ticket, e2.aid);
  if (!(`token` in r2)) throw new l(0, { k: `ui.net.crossFailed` });
  n(`tkl_token:${e2.sid}`, r2.token), n(P, JSON.stringify({ home: t2, sid: e2.sid, url: e2.url })), u();
}
var J = () => !!F() && a.sid === F().sid;
function Y() {
  let e2 = F();
  e2 && i(`tkl_token:${e2.sid}`), i(P), u();
}
async function X() {
  let e2 = r(`tkl_token`);
  e2 && (r(`tkl_token:${R}`) || n(`tkl_token:${R}`, e2), i(`tkl_token`));
  let t2 = r(`tkl_token:${R}`);
  if (!o.get() && t2) try {
    o.set((await s.session(R, t2)).token), await V(true);
  } catch {
  }
}
var Z = async () => void 0, Q = (e2) => {
  Z = e2;
};
async function $(e2) {
  if (!N.picked) throw new l(0, { k: `ui.net.pickServer` });
  if (c.get()) return;
  let t2 = e2 !== void 0 && I?.sid === N.picked ? I : await s.ticket(N.picked, await Z());
  I = null, t2.sid !== N.picked && (N.picked = t2.sid, a.sid = t2.sid, a.url = t2.url, M.set(t2.sid));
  let r2 = await s.gateLogin(t2.url, t2.ticket, e2);
  if (`roles` in r2) throw I = t2, N.choose = r2.roles, new L();
  if (!(`token` in r2)) throw new l(0, { k: `ui.net.serverRefused` });
  e2 !== void 0 && n(`tkl_role:${t2.sid}`, String(e2)), I = null, N.choose = null, c.set(r2.token);
}
function ee(e2, t2) {
  let n2 = Number(r(`tkl_role:${e2}`)) || void 0;
  return t2.find((e3) => e3.aid === n2) ?? [...t2].sort((e3, t3) => t3.lastSeen - e3.lastSeen)[0];
}
function te() {
  c.clear(), I = null, N.choose = null;
}
t(() => {
  N.xinfo = { go: false, home: `` };
});
function ne() {
  o.clear();
  let e2 = [];
  try {
    e2 = Object.keys(localStorage).filter((e3) => e3.startsWith(`tkl_token`));
  } catch {
  }
  for (let t2 of e2) i(t2);
  N.account = ``, N.gamota = false, N.gamotaReal = false, N.linkGift = false, N.roles = [], N.choose = null, I = null;
}
export { g as C, S as D, _ as E, O as S, v as T, T as _, N as a, M as b, te as c, V as d, ee as f, D as g, E as h, $ as i, W as l, ne as m, X as n, J as o, Q as p, q as r, Y as s, L as t, K as u, k as v, x as w, y as x, A as y };
