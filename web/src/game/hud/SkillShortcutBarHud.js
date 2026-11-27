// Thiên Kiếp Lục — src/game/hud/SkillShortcutBarHud.js
import { $ as e, V as t, at as n, rt as r, tt as i } from "../core/client.js";
import { h as a } from "../core/toastNoticeStore.js";
import { Qs as o } from "../data/maps.js";
import { _ as s, v as c } from "../core/i18nTranslator.js";
import { r as l, s as u } from "../core/gameSessionStore.js";
import { K as d, X as f, rt as p } from "./BossDamageRankingHud.js";
import { t as m } from "../data/vietnameseDisplayNames.js";
import { J as h, Y as g, o as _, st as v } from "../network/net.js";
var y = (e2) => e2.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`), b = String.raw`[+\-−]?\d[\d.,]*%?`, x = (e2) => String.raw`${y(e2)}(?![\p{L}\p{N}])`, S = /[\p{L}\p{N}]/u;
function C(e2, t2, n2) {
  let r2 = [], i2 = 0;
  for (let a2 of e2.matchAll(t2)) {
    let t3 = !!n2 && a2[0].toLowerCase() === n2.toLowerCase();
    t3 && S.test(e2[a2.index - 1] ?? ``) || (a2.index > i2 && r2.push({ k: `text`, s: e2.slice(i2, a2.index) }), r2.push(t3 ? { k: `me`, s: a2[0] } : { k: `num`, s: a2[0] }), i2 = a2.index + a2[0].length);
  }
  return i2 < e2.length && r2.push({ k: `text`, s: e2.slice(i2) }), r2;
}
var w = /\[[^\]]+\]/;
function T(e2, t2, n2 = [], r2 = {}) {
  let i2 = [], a2 = t2 ? `[${o[t2.id]?.name ?? t2.id}]` : ``, s2 = t2 ? e2.indexOf(a2) : -1, c2 = a2.length;
  if (t2 && s2 < 0) {
    let t3 = w.exec(e2);
    t3 && (s2 = t3.index, c2 = t3[0].length);
  }
  t2 && s2 >= 0 ? i2.push({ k: `text`, s: e2.slice(0, s2) }, { k: `item`, it: t2 }, { k: `text`, s: e2.slice(s2 + c2) }) : i2.push({ k: `text`, s: e2 }), t2 && s2 < 0 && i2.push({ k: `item`, it: t2 });
  let l2 = [...new Set(n2.filter(Boolean))].sort((e3, t3) => t3.length - e3.length), u2 = l2.length ? RegExp(`(${l2.map(y).join(`|`)})`, `g`) : null, d2 = i2.flatMap((e3) => e3.k !== `text` || !u2 || !e3.s ? e3.k === `text` && !e3.s ? [] : [e3] : e3.s.split(u2).filter(Boolean).map((e4) => l2.includes(e4) ? { k: `name`, s: e4 } : { k: `text`, s: e4 })), f2 = [r2.self ? x(r2.self) : ``, r2.nums ? b : ``].filter(Boolean);
  if (!f2.length) return d2;
  let p2 = new RegExp(f2.map((e3) => `(?:${e3})`).join(`|`), `giu`);
  return d2.flatMap((e3) => e3.k === `text` ? C(e3.s, p2, r2.self) : [e3]);
}
var E = { all: `chat-bubble`, map: `mountains`, world: `world`, sect: `yin-yang`, party: `three-friends`, guild: `pagoda`, whisper: `love-letter`, system: `ringing-bell` }, D = (e2) => !!e2.from && e2.from === l.name, O = (e2, t2) => !!t2 && t2.ch === e2.ch && t2.from === e2.from && t2.to === e2.to && !t2.kind && t2.text !== `— Lịch sử trò chuyện phiên trước —` && e2.time - t2.time < 9e4;
function k(e2) {
  let t2 = e2.at;
  if (!t2) return null;
  let n2 = t2.cart ? d(t2.cart) : null, r2 = !!t2.cart && !n2 && f.listAt > 0, i2 = n2 ?? t2;
  return { spot: e2.from || t2.cart ? `${m.map(i2.map)} (${Math.round(i2.x)}, ${Math.round(i2.y)})${r2 ? ` · ${s(`ui.tongVan.cartGone`)}` : ``}` : ``, gone: r2, go: r2 ? null : () => {
    t2.cart && _(`tongVanList`, {}), v({ ...t2, label: e2.from || void 0, labelKey: !e2.from && t2.cart ? `ui.tongVan.cartLabel` : void 0 });
  } };
}
function A(e2) {
  let t2 = [], n2 = h.tab;
  for (let r2 = h.lines.length - 1; r2 >= 0 && t2.length < e2; r2--) {
    let e3 = h.lines[r2];
    e3 && e3.text !== `— Lịch sử trò chuyện phiên trước —` && (n2 === `all` || e3.ch === n2) && t2.unshift(e3);
  }
  return t2;
}
var j = { loot: `swap-bag`, party: `three-friends`, boss: `crossed-swords`, event: `drum`, social: `heart-plus` }, M = (e2) => e2.horn ? s(`ui.chat.horn`) : e2.loud ? s(e2.loud === 3 ? `ui.chat.loud3` : `ui.chat.loud2`) : e2.kind ? s(`ui.feed.${e2.kind}`) : s(`ui.chat.ch.${e2.ch}`), N = (e2) => e2.horn ? `var(--gold-400)` : e2.loud ? `var(--rose-600)` : e2.kind ? `var(--kd-${e2.kind})` : `var(--ch-${e2.ch})`, P = (e2) => {
  let t2 = !!e2.from && e2.from === l.name;
  return T(a(e2), e2.item, e2.names, { self: e2.from && !t2 && e2.ch !== `system` ? l.name : void 0, nums: e2.ch === `system` });
}, F = (e2) => `[${m.item(e2.id)}${e2.plus ? ` +${e2.plus}` : ``}${e2.star ? ` ★${e2.star}` : ``}${e2.qty > 1 ? ` ×${e2.qty}` : ``}]`, I = (e2) => e2.gain ? [e2.gain.tuVi ? `+${p(e2.gain.tuVi)} ${s(`ui.money.tuVi`)}` : ``, e2.gain.linhThach ? `+${p(e2.gain.linhThach)} ${s(`ui.money.linhThach`)}` : ``, e2.gain.items?.length ? s(`ui.chat.itemsN`, { n: e2.gain.items.length }) : ``].filter(Boolean).join(` · `) : ``, L = [`map`, `world`, `sect`, `party`, `guild`, `whisper`], R = new class {
  #e = r(false);
  get open() {
    return t(this.#e);
  }
  set open(e2) {
    i(this.#e, e2, true);
  }
  born = Date.now();
  #t = r(e({ map: this.born, world: this.born, sect: this.born, party: this.born, guild: this.born, whisper: this.born }));
  get seen() {
    return t(this.#t);
  }
  set seen(e2) {
    i(this.#t, e2, true);
  }
  #n = n(() => {
    let e2 = { map: 0, world: 0, sect: 0, party: 0, guild: 0, whisper: 0 }, t2 = this.seen, n2 = Math.min(...Object.values(t2));
    for (let r2 = h.lines.length - 1; r2 >= 0; r2--) {
      let i2 = h.lines[r2];
      if (i2.time <= n2) break;
      !i2.from || i2.from === l.name || !(i2.ch in e2) || i2.time <= t2[i2.ch] || (i2.ch === `whisper` || i2.ch === `party` || i2.ch === `guild` || P(i2).some((e3) => e3.k === `me`)) && e2[i2.ch]++;
    }
    return e2;
  });
  get unread() {
    return t(this.#n);
  }
  set unread(e2) {
    i(this.#n, e2);
  }
  #r = n(() => this.unread.whisper + this.unread.map + this.unread.world + this.unread.sect);
  get callN() {
    return t(this.#r);
  }
  set callN(e2) {
    i(this.#r, e2);
  }
  #i = n(() => [`whisper`, `guild`, `party`].filter((e2) => this.unread[e2] > 0).map((e2) => ({ ch: e2, n: this.unread[e2], label: e2 === `whisper` && h.lastFrom ? h.lastFrom : s(`ui.chat.tab.${e2}`) })));
  get nudges() {
    return t(this.#i);
  }
  set nudges(e2) {
    i(this.#i, e2);
  }
  #a = r(0);
  get landTop() {
    return t(this.#a);
  }
  set landTop(e2) {
    i(this.#a, e2, true);
  }
  mount() {
    let e2 = Date.now();
    this.born = e2, this.open = false;
    for (let t2 of L) this.seen[t2] = e2;
  }
}();
u(() => R.mount());
var z = { focus: null, pending: false };
function B() {
  R.open = true, c.touch || h.wantFocus++;
}
function V(e2) {
  h.tab = e2, e2 === `whisper` && h.lastFrom && (h.whisperTo = h.lastFrom), (e2 !== `whisper` || h.whisperTo) && h.selectChannel(e2), B();
}
function H() {
  let e2 = R.nudges[0];
  e2 && !h.groupChanged() ? V(e2.ch) : B();
}
function U(e2) {
  let t2 = g(e2), n2 = A(t2 ? 2 : 3).filter((e3) => e3.id !== t2?.id);
  return { horn: t2, last: n2, quiet: (!n2.length || e2 - (n2.at(-1)?.time ?? 0) > 12e3) && !R.callN && !R.nudges.length };
}
export { U as a, I as c, O as d, P as f, N as g, M as h, V as i, D as l, A as m, z as n, E as o, k as p, H as r, j as s, R as t, F as u };
