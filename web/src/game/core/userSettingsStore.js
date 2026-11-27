// Thiên Kiếp Lục — src/game/core/userSettingsStore.js
import { $ as e, G as t, q as n } from "./client.js";
import { u as r } from "./toastNoticeStore.js";
import { kn as i } from "../data/companion.v2.js";
import { Br as a } from "../data/activityDrops.js";
import { t as o } from "./pushKinds.js";
import { n as s, o as c, s as l } from "./settings.js";
import { E as u, _ as d, d as f, i as p, v as m } from "./i18nTranslator.js";
import { r as h } from "./gameSessionStore.js";
import { i as g, n as _, o as v, t as y } from "../network/api.js";
import { n as b } from "./clientHotReload.js";
import { a as x, i as S, v as C } from "../screens/LoginAndServerGateScreen.js";
import "../screens/gamota.js";
import "../data/shared.js";
import { Oo as w, h as T, m as E, p as D } from "../network/net.js";
var O = e({ cat: `graphics`, lab: null }), k = (e2) => {
  O.cat = e2;
}, A = { graphics: `gold-500`, ui: `sky-700`, sound: `jade-500`, auto: `rose-500`, keys: `navy-600`, notify: `sky-600`, account: `navy-600` };
function j() {
  let e2 = (e3, t2, n2, r2, i2) => ({ id: e3, icon: t2, tone: `var(--${A[e3]})`, label: n2, reset: r2, ...i2 ? { short: i2 } : {} });
  return [e2(`graphics`, `sparkles`, d(`ui.settings.cat.graphics`), [`otherFx`, `names`, `damageNumbers`, `targetPlate`, `shake`, `calm`, `fps`, `sharp`, `bloom`, `saver`]), e2(`ui`, `compass`, d(`ui.settings.cat.ui`), [`uiScale`, `hubMist`, `textSpeed`, `joystick`]), e2(`sound`, `drum`, d(`ui.settings.sound`), [`musicVol`, `sfxVol`, `mute`, `voice`, `voiceVol`, `vaWhisper`, `vaParty`, `vaGuild`, `vaMap`, `vaSect`, `vaWorld`]), e2(`auto`, `auto-repair`, d(`ui.settings.cat.auto`), [], d(`ui.settings.cat.auto.short`)), ...m.touch ? [] : [e2(`keys`, `hand`, d(`ui.settings.keys`), [])], e2(`notify`, `ringing-bell`, d(`ui.settings.cat.notify`), []), e2(`account`, `person`, d(`ui.settings.account`), [])];
}
var M = [`sound`, `notify`, `account`], N = (e2) => e2.reset.length > 0 || e2.id === `account` || e2.id === `auto`, P = () => [[`auto`, d(`ui.settings.fps.auto`)], [`30`, `30`], [`60`, `60`], [`native`, d(`ui.settings.fps.native`)]], F = () => [[`auto`, d(`ui.settings.others.full`), { icon: `sparkles` }], [`name`, d(`ui.settings.others.name`), { icon: `domino-mask` }]], ee = () => [[`auto`, d(`ui.settings.joy.auto`), { icon: `auto-repair` }], [`on`, d(`ui.settings.joy.on`), { icon: `hand` }], [`off`, d(`ui.settings.joy.off`), { icon: `cancel` }]], I = (e2) => `${Math.round(e2 * 100)}%`, L = [[`vaWhisper`, `whisper`], [`vaParty`, `party`], [`vaGuild`, `guild`], [`vaMap`, `map`], [`vaSect`, `sect`], [`vaWorld`, `world`]], R = () => ({ eco: { fps: s.fps, bloom: s.bloom }, bal: { fps: `auto`, bloom: !m.touch }, hi: { fps: `native`, bloom: true } }), z = () => [[`eco`, d(`ui.settings.quality.eco`), { icon: `feather` }], [`bal`, d(`ui.settings.quality.bal`), { icon: `yin-yang` }], [`hi`, d(`ui.settings.quality.hi`), { icon: `sparkles` }]], B = () => {
  let e2 = R();
  return Object.keys(e2).find((t2) => l.fps === e2[t2].fps && l.bloom === e2[t2].bloom) ?? ``;
}, V = (e2) => {
  Object.assign(l, R()[e2]);
};
function H() {
  let e2, r2 = t(() => {
    n(() => {
      JSON.stringify(l), clearTimeout(e2), e2 = setTimeout(c, 300);
    });
  });
  return () => {
    clearTimeout(e2), r2();
  };
}
function U(e2, t2) {
  u(e2).catch(() => {
    t2(), r(d(`ui.settings.langFail`), `error`);
  });
}
var W = () => o.filter((e2) => w() || e2 !== `gvRipe` && e2 !== `gvSteal`);
function G(e2) {
  l.pushOff = l.pushOff.includes(e2) ? l.pushOff.filter((t2) => t2 !== e2) : [...l.pushOff, e2], T(true);
}
async function K() {
  if (!l.notify) {
    T(false);
    return;
  }
  if (!await D()) {
    l.notify = false, r(E() ? d(`ui.settings.notify.blocked`) : d(`ui.settings.notify.unsupported`), `error`);
    return;
  }
  await T(true) && r(d(`ui.settings.notify.pushOn`), `info`);
}
function q() {
  return e({ open: ``, pw: { old: ``, next: ``, again: ``, busy: false }, rn: { name: ``, busy: false } });
}
var J = () => x.account.startsWith(`gm_`);
async function Y(e2) {
  let t2 = e2.pw;
  if (t2.next.length < 6 || t2.next.length > 72) return r(d(`ui.settings.pw.short`), `error`);
  if (t2.next !== t2.again) return r(d(`ui.settings.pw.mismatch`), `error`);
  t2.busy = true;
  try {
    x.on ? (g.set((await _.gatePassword(t2.old, t2.next)).token), v.clear(), await S().catch(() => {
    })) : v.set((await _.changePassword(t2.old, t2.next)).token), t2.old = t2.next = t2.again = ``, e2.open = ``, r(d(`ui.settings.pw.done`), `info`);
  } catch (e3) {
    r(e3 instanceof y ? e3.message : d(`ui.settings.pw.failed`), `error`);
  } finally {
    t2.busy = false;
  }
}
var X = () => a(h, Date.now()), Z = (e2 = X()) => e2.readyAt ? d(`ui.settings.rename.wait`, { time: p(e2.readyAt, true) }) : e2.cost ? d(`ui.settings.rename.cost`, { n: f(e2.cost) }) : d(`ui.settings.rename.free`, { n: f(300) }), Q = (e2 = X()) => e2.cost ? d(`ui.settings.rename.cost`, { n: f(e2.cost) }) : d(`ui.settings.rename.free`, { n: f(300) });
function $(e2) {
  return i(e2.rn.name.trim()) ? true : (r(d(`ui.settings.rename.bad`), `error`), false);
}
async function te(e2) {
  if (e2.rn.busy) return;
  let t2 = e2.rn.name.trim();
  e2.rn.busy = true;
  try {
    await _.rename(t2), r(d(`ui.settings.rename.done`, { name: t2 }), `info`), setTimeout(() => b(), 900);
  } catch (t3) {
    e2.rn.busy = false, r(t3 instanceof y ? t3.message : d(`ui.settings.rename.failed`), `error`);
  }
}
var ne = () => C().then((e2) => e2?.list.find((t2) => t2.id === e2.self)?.name ?? ``);
export { ne as C, G as D, K as E, H as O, Z as S, O as T, B as _, V as a, X as b, te as c, N as d, ee as f, W as g, U as h, q as i, P as l, I as m, M as n, j as o, F as p, L as r, Y as s, A as t, J as u, z as v, k as w, $ as x, Q as y };
