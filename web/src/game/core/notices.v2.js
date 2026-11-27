// Thiên Kiếp Lục — src/game/core/notices.v2.js
import "./client.js";
import { C as e, b as t } from "../network/track.v3.js";
import { m as n } from "../data/artIndex.v3.js";
import { _ as r, o as i } from "./t.v2.js";
import { l as a, s as o } from "./gameSessionStore.js";
var s = 0, c = () => ++s;
function l() {
  if (crypto.randomUUID) return crypto.randomUUID();
  let e2 = crypto.getRandomValues(new Uint8Array(16));
  e2[6] = e2[6] & 15 | 64, e2[8] = e2[8] & 63 | 128;
  let t2 = Array.from(e2, (e3) => e3.toString(16).padStart(2, `0`)).join(``);
  return `${t2.slice(0, 8)}-${t2.slice(8, 12)}-${t2.slice(12, 16)}-${t2.slice(16, 20)}-${t2.slice(20)}`;
}
function u(e2) {
  return typeof e2 == `string` ? e2 : r(e2.k, e2.p);
}
function d(e2) {
  return e2.i18n && i(e2.i18n.k) ? u(e2.i18n) : e2.text;
}
function f(e2) {
  return e2.senderKey && i(e2.senderKey) ? r(e2.senderKey) : e2.from;
}
var p = 18e4, m = a(() => ({ on: false, since: 0, xp: 0, stone: 0, loot: [] })), h = () => {
  Object.assign(m, { on: true, since: Date.now(), xp: 0, stone: 0, loot: [] });
}, g = () => {
  m.on = false;
};
function _(e2, t2) {
  let n2 = m.loot.find((t3) => t3.id === e2);
  n2 ? n2.qty += t2 : m.loot.push({ id: e2, qty: t2 });
}
var v = a(() => ({ toasts: [], stamps: [], quests: [], errors: 0 })), y = 3e3;
function b(t2) {
  let n2 = { id: c(), quest: t2, at: Date.now() };
  v.quests = [n2], e.sfx(`quest`), setTimeout(() => x(n2.id), y);
}
function x(e2) {
  let t2 = v.quests.findIndex((t3) => t3.id === e2);
  t2 >= 0 && v.quests.splice(t2, 1);
}
var S = 6, C = { error: 2600, normal: 4200 }, w = { "msg.common.noLinhThach": `treasure`, "msg.boss.capped": `bosses`, "msg.boss.cappedWait": `bosses`, "msg.boss.cappedPlain": `bosses`, "msg.boss.cappedLine": `bosses`, "msg.boss.cappedWorld": `bosses`, "msg.fieldLeader.capped": `bosses`, "msg.race.tierUp": `race`, "msg.race.tierTop": `race`, "msg.race.tierDown": `race`, "msg.race.tierLost": `race`, "msg.tuTam.ended": `inventory`, "msg.tuTam.endedLeft": `inventory`, "msg.tuTam.awayOut": `treasure`, "ui.topup.geoOffLack": `market`, "ui.topup.payOffLack": `market`, "ui.topup.geoOff": `market`, "ui.topup.payOff": `market` }, T = 3200, E = 4200, D = 5200, O = 2500;
function k(t2, n2 = `info`, r2, i2) {
  if (n2 === `quest` && v.quests.length) return;
  n2 === `loot` && r2 && m.on && _(r2.item, r2.qty ?? 1);
  let a2 = u(t2);
  if (n2 === `loot` && N.fn && (a2 = P(a2), !a2 && !r2)) {
    e.sfx(i2 ?? `loot`);
    return;
  }
  n2 === `error` && v.errors++, i2 ? e.sfx(i2) : n2 === `error` ? e.sfx(`error`) : n2 === `loot` ? e.sfx(`loot`) : n2 === `quest` && e.sfx(`quest`);
  let o2 = typeof t2 == `object` ? w[t2.k] : void 0, s2 = n2 === `error` && !o2 ? C.error : C.normal, l2 = n2 === `loot` ? void 0 : v.toasts.find((e2) => e2.kind === n2 && e2.text === a2);
  if (l2) {
    l2.n = (l2.n ?? 1) + 1, l2.at = Date.now(), l2.i18n = typeof t2 == `object` ? t2 : void 0, j(l2, s2);
    return;
  }
  let d2 = { id: c(), text: a2, kind: n2, at: Date.now(), ...r2, ...o2 ? { go: o2 } : {}, ...typeof t2 == `object` ? { i18n: t2 } : {} };
  v.toasts.push(d2), v.toasts.length > S && v.toasts.shift(), j(d2, s2);
}
function A(e2) {
  let t2 = v.toasts.findIndex((t3) => t3.id === e2);
  t2 >= 0 && v.toasts.splice(t2, 1);
}
function j(e2, t2) {
  let n2 = e2.at;
  setTimeout(() => {
    let t3 = v.toasts.findIndex((t4) => t4.id === e2.id);
    t3 >= 0 && v.toasts[t3].at === n2 && v.toasts.splice(t3, 1);
  }, t2);
}
var M = [[/^\+([\d.,]+) (?:tu vi|cultivation)$/i, `xp`, `ui.money.tuVi`], [/^\+([\d.,]+) (?:linh thạch|spirit stones?)$/i, `stone`, `ui.money.linhThach`]], N = { fn: null };
function P(e2) {
  return e2.split(` · `).filter((e3) => {
    for (let [t2, n2, i2] of M) {
      let a2 = t2.exec(e3);
      if (a2) {
        let e4 = Number(a2[1].replace(/\D/g, ``));
        return m.on && (m[n2] += e4), N.fn?.(e4, n2, r(i2)), false;
      }
    }
    return true;
  }).join(` · `);
}
var F = [], I = false;
o(() => {
  F.length = 0, I = false;
});
function L(e2, t2 = ``, r2, i2, a2, o2) {
  if (i2) {
    R({ title: e2, sub: t2, honor: i2 });
    return;
  }
  if (a2) {
    R({ title: e2, sub: t2, sound: a2 });
    return;
  }
  let s2 = r2?.startsWith(`realm/realm`) ? Number(r2.slice(11)) || 0 : void 0;
  if (s2 !== void 0 && (r2 = n(s2)), r2) {
    setTimeout(() => R({ title: e2, sub: t2, emblem: r2, realm: s2, gains: o2 }), 650);
    return;
  }
  R({ title: e2, sub: t2 });
}
function R(e2) {
  if (e2.sound === `lvl`) for (let e3 = F.length - 1; e3 >= 0; e3--) F[e3].sound === `lvl` && F.splice(e3, 1);
  F.length >= 3 && F.shift(), F.push({ id: c(), ...e2 }), I || B();
}
var z;
function B() {
  let n2 = F.shift();
  I = !!n2, n2 && (n2.realm !== void 0 && (n2.compact = Date.now() - t.combatAt < O), v.stamps.push(n2), e.sfx(n2.sound ?? `big`), z = setTimeout(() => V(n2.id), n2.realm !== void 0 && !n2.compact ? D : n2.emblem || n2.honor ? E : T));
}
function V(e2) {
  let t2 = v.stamps.findIndex((t3) => t3.id === e2);
  t2 < 0 || (clearTimeout(z), v.stamps.splice(t2, 1), B());
}
export { f as _, A as a, b as c, p as d, m as f, u as g, d as h, V as i, L as l, g as m, y as n, N as o, h as p, x as r, v as s, D as t, k as u, c as v, l as y };
