// Thiên Kiếp Lục — src/game/hud/compose.js
import { V as e, rt as t, tt as n } from "../core/client.js";
import { s as r, u as i } from "../core/toastNoticeStore.js";
import { E as a, S as o, T as s } from "../data/traits.js";
import { g as c } from "../core/types.js";
import { _ as l, r as u, v as d } from "../core/i18nTranslator.js";
import { c as f, l as p, r as m } from "../core/gameSessionStore.js";
import { y as h } from "./social.js";
import { d as g } from "../core/windowManagerStore.js";
import "../data/shared.js";
import { a as _ } from "../core/indexClient.js";
import { H as v, J as y, Jo as b, U as x, V as S, o as C, qo as w } from "../network/net.js";
import { o as T, s as E, t as D } from "./SkillShortcutBarHud.js";
var O = p(() => ({ text: `` })), k = 5e3, A = (e2) => l(`ui.chat.ch.${e2}`), j = (e2) => {
  let t2 = D.unread, n2 = e2 in t2 ? t2[e2] : 0;
  return [e2, l(`ui.chat.tab.${e2}`), { icon: T[e2], ...n2 ? e2 === `party` || e2 === `guild` ? { count: n2 } : { badge: n2 } : {} }];
}, ee = () => [j(`all`), j(`map`), j(`world`), j(`sect`), ...h.party || y.tab === `party` ? [j(`party`)] : [], ...h.guild || y.tab === `guild` ? [j(`guild`)] : [], j(`whisper`), j(`system`)], M = () => [[`all`, l(`ui.chat.tab.all`)], ...[`loot`, `party`, `boss`, `event`, `social`].map((e2) => [e2, l(`ui.feed.${e2}`), { icon: E[e2] }])], N = () => [[`map`, A(`map`)], [`world`, A(`world`)], [`sect`, A(`sect`)], ...h.party ? [[`party`, A(`party`)]] : [], ...h.guild ? [[`guild`, A(`guild`)]] : [], ...y.whisperTo ? [[`whisper`, `${A(`whisper`)}${u()}${y.whisperTo}`]] : []], P = (e2) => {
  N().some(([t2]) => t2 === e2) && y.selectChannel(e2);
}, F = () => N().find(([e2]) => e2 === y.channel)?.[1] ?? A(y.channel);
function I(e2, t2 = y.whisperTo, n2 = false) {
  if (e2 === `party` && !h.party) return l(`msg.chat.noParty`);
  if (e2 === `guild` && !h.guild) return l(`msg.chat.noGuild`);
  if (e2 === `whisper` && !t2) return l(`msg.chat.targetAbsent`);
  if (!n2 && e2 === y.channel && y.groupChanged()) return l(`ui.chat.reselectChannel`);
}
var L = () => I(y.channel) ?? (y.channel === `whisper` ? l(`ui.chat.whisperTo`, { name: y.whisperTo }) : d.touch ? l(`ui.chat.placeholderTouch`) : l(`ui.chat.placeholder`)), R = () => y.lines.filter((e2) => (y.tab === `all` || e2.ch === y.tab) && (y.tab !== `system` || d.narrow || y.sys === `all` || e2.kind === y.sys)), z = () => y.tab === `whisper` ? l(`ui.chat.emptyWhisper`) : y.tab === `party` ? l(`ui.chat.emptyParty`) : y.tab === `guild` ? l(`ui.chat.emptyGuild`) : y.tab === `system` ? l(`ui.chat.emptySystem`) : l(`ui.chat.empty`), B = () => {
  for (let e2 = y.lines.length - 1; e2 >= 0; e2--) {
    let t2 = y.lines[e2];
    if (t2.from === m.name && t2.ch !== `system`) return t2.time;
  }
  return 0;
};
function V() {
  let e2 = B();
  return !D.open || y.channel !== `world` || !e2 ? 0 : (_.sec, Math.max(0, Math.ceil((e2 + k - Date.now()) / 1e3)));
}
var H = null, U = (e2) => {
  H = { raw: e2, errs: r.errors, at: Date.now() };
};
function W(e2) {
  H && e2 > H.errs && Date.now() - H.at < 4e3 && !O.text && (O.text = H.raw), H = null;
}
function G(e2) {
  H && e2 && e2.from === m.name && e2.time >= H.at && (H = null);
}
var K = () => i(l(`ui.chat.worldWait`, { n: V() }), `info`);
function q() {
  let e2 = O.text, t2 = y.channel, n2 = y.whisperTo, r2 = e2.trim();
  if (/^\/boss\b/i.test(r2)) return y.wantBosses = true, C(`bossList`, {}), y.tab = `system`, y.sys = `boss`, O.text = ``, true;
  let a2 = /^\/(?:w|t)\s+(\S+)\s+([\s\S]+)$/i.exec(r2), o2 = /^\/r\s+([\s\S]+)$/i.exec(r2), s2 = /^\/p\s+([\s\S]+)$/i.exec(r2), c2 = /^\/g\s+([\s\S]+)$/i.exec(r2);
  if (a2 ? (t2 = `whisper`, n2 = a2[1], r2 = a2[2], y.whisperTo = n2) : o2 && y.lastFrom ? (t2 = `whisper`, n2 = y.lastFrom, r2 = o2[1]) : s2 ? (t2 = `party`, r2 = s2[1]) : c2 && (t2 = `guild`, r2 = c2[1]), !r2) return false;
  let l2 = I(t2, n2, !!(s2 || c2));
  return l2 ? (i(l2, `info`), false) : t2 === `world` && V() ? (K(), false) : (C(`chat`, t2 === `whisper` ? { ch: t2, text: r2, to: n2 } : { ch: t2, text: r2 }), U(e2), O.text = ``, true);
}
function J() {
  let e2 = y.channel, t2 = O.text.trim(), n2 = I(e2);
  if (n2) return void i(n2, `info`);
  if (e2 === `world` && V()) return void K();
  C(`chat`, e2 === `whisper` ? { ch: e2, text: t2, to: y.whisperTo, pin: true } : { ch: e2, text: t2, pin: true }), U(O.text), O.text = ``;
}
var Y = () => f(o), X = () => {
  let e2 = a(O.text);
  return `text` in e2 ? e2.text : ``;
}, Z = () => s(w.wallet.topupVnd, 1) === `vip`;
function Q() {
  return s(w.wallet.topupVnd, Y()) || `err` in a(O.text) ? ($(), false) : true;
}
function $() {
  let e2 = s(w.wallet.topupVnd, Y());
  if (e2 === `item`) return i(l(`ui.chat.hornNone`), `info`), b(`hot`), false;
  if (e2) return i(l(`ui.chat.hornVip`), `error`), g(`topup`, true), false;
  let t2 = a(O.text);
  return `err` in t2 ? (i(`word` in t2 ? l(`msg.horn.${t2.err}`, { word: t2.word }) : l(`ui.chat.hornErr.${t2.err}`, { n: 60 }), `error`), false) : (C(`horn`, { text: t2.text }), U(O.text), O.text = ``, true);
}
var te = class {
  #e = t(false);
  get cancel() {
    return e(this.#e);
  }
  set cancel(e2) {
    n(this.#e, e2, true);
  }
  at = 0;
  x = 0;
  y = 0;
  up = false;
  async down(e2, t2) {
    if (x.rec) {
      x.tap && v(true);
      return;
    }
    let n2 = I(y.channel);
    if (n2) return void i(n2, `info`);
    if (y.channel === `world` && V()) return void K();
    this.at = Date.now(), this.x = e2, this.y = t2, this.up = false, this.cancel = false, await S(y.channel, y.channel === `whisper` ? y.whisperTo : void 0) && this.up && (x.tap = true);
  }
  move(e2, t2) {
    x.rec && !x.tap && (this.cancel = Math.hypot(e2 - this.x, t2 - this.y) > 70);
  }
  release(e2 = false) {
    if (this.up = true, x.rec && !x.tap) {
      if (e2) return void v(false);
      if (Date.now() - this.at < 350) {
        x.tap = true;
        return;
      }
      v(!this.cancel);
    }
  }
}, ne = () => (_.now, x.rec ? Math.min(c, Date.now() - x.at) : 0), re = (e2) => e2 ? l(`ui.chat.voice.releaseCancel`) : x.tap ? l(`ui.chat.voice.tapSend`) : l(`ui.chat.voice.releaseSend`);
export { V as S, N as _, $ as a, M as b, X as c, W as d, P as f, ne as g, re as h, z as i, Z as l, L as m, F as n, Q as o, J as p, O as r, Y as s, te as t, G as u, R as v, ee as x, q as y };
