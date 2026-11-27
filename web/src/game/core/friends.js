// Thiên Kiếp Lục — src/game/core/friends.js
import { _n as e, an as t, fl as n, ip as r, t as i } from "../data/maps.js";
import { Jr as a } from "../data/tinhVuc.js";
import { _ as o, at as s, v as c } from "../data/companion.v2.js";
import { Ot as l } from "../data/traits.js";
import { a as ee, c as te, i as ne, l as u, n as d, t as f } from "./sworn.js";
import { a as p, i as m, n as h, r as g, t as _ } from "../data/mentor.js";
import { f as v, n as y, o as b } from "../data/artIndex.js";
import { _ as x, d as S, t as C } from "./i18nTranslator.js";
import { c as re, r as w, t as T } from "./gameSessionStore.js";
import { o as ie, y as E } from "../hud/social.js";
import { t as D } from "../data/vietnameseDisplayNames.js";
import { a as O, c as k, i as A } from "../data/shared.js";
import { a as j } from "./indexClient.js";
import { Jo as M, o as N, st as P } from "../network/net.js";
import "./assets.js";
function F(e2, t2) {
  N(`inviteReply`, { kind: `friend`, from: e2, accept: t2 }), E.friendReqs = E.friendReqs.filter((t3) => t3.name !== e2);
}
var I = (e2, t2) => t2.trim() ? (e2 ?? []).filter((e3) => l(e3.name).includes(l(t2))) : e2 ?? [], L = () => (E.friends?.length ?? 0) >= 50;
function R() {
  let e2 = ie(w.name), t2 = !E.party || E.party.leader === w.name && E.party.members.length < 5, n2 = 5 - (E.party?.members.length ?? 1);
  return t2 ? (E.friends ?? []).filter((t3) => t3.online && !t3.party && !e2.has(t3.name)).slice(0, n2) : [];
}
var z = Object.keys(r), B = () => z.find((e2) => re(e2) > 0) ?? `hoaHong`, V = () => {
  M(`mat`);
}, H = (e2) => o.find((t2) => t2 > e2), U = (e2, t2 = {}) => {
  let n2 = H(e2);
  return [x(`ui.friend.tierTip`, { tier: s(e2), pct: S(Math.round(s(e2) * c * 1e3) / 10) }), !t2.bar && n2 ? x(`ui.friend.tierNext`, { next: S(n2) }) : ``, !t2.bond && !w.partner && e2 < 520 ? x(`ui.friend.wedNeed`, { need: S(520) }) : ``].filter(Boolean).join(` `);
}, W = (e2) => e2.lastSeen ? x(`ui.friend.seen`, { time: C(j.sec, e2.lastSeen) }) : x(`ui.guild.offline`), G = (e2) => !!e2.online && !!e2.map && e2.map !== T.mapId && !!i[e2.map] && !i[e2.map].hidden && !i[e2.map].war && !a(e2.map, w.sect);
function K(e2) {
  let t2 = e2.map ? i[e2.map] : void 0;
  t2 && P({ map: t2.id, x: t2.spawn[0], y: t2.spawn[1], label: e2.name });
}
var q = (e2) => e2.online && e2.map ? y(v(e2.map)) : b(`art/sect-${e2.sect}`) ? y(`art/sect-${e2.sect}`) : ``, J = (e2) => t(e2.realm, e2.layer);
function Y() {
  let e2 = E.friends ?? [], t2 = O(w), n2 = e2.find((e3) => e3.mentor === `master`), r2 = e2.find((e3) => e3.mentor === `masterDone`), i2 = e2.filter((e3) => e3.mentor === `pupil`), a2 = e2.filter((e3) => e3.mentor === `pupilDone`), o2 = t2 >= 10 && t2 <= g, s2 = t2 >= _ && !n2, c2 = Math.max(0, (w.mentor?.cd ?? 0) - j.now), l2 = (e3) => !e3.mentor;
  return { list: e2, lv: t2, master: n2, oldMaster: r2, pupils: i2, alumni: a2, canPupil: o2, canMaster: s2, cd: c2, masterCands: o2 && !n2 ? e2.filter((e3) => l2(e3) && J(e3) >= _ && J(e3) - t2 >= 9) : [], pupilCands: s2 && i2.length < 3 ? e2.filter((e3) => l2(e3) && J(e3) >= 10 && J(e3) <= g && t2 - J(e3) >= 9) : [], got: w.mentor?.got ?? 0 };
}
function ae() {
  let e2 = Y();
  e2.canPupil && !e2.master && N(`mentorBoard`, {});
}
var X = (e2) => x(`ui.mentor.cooldown`, { h: Math.ceil(e2 / 36e5) }), oe = (e2, t2, n2) => n2 > 0 ? X(n2) : e2.online ? x(t2, { name: e2.name }) : x(`ui.mentor.needOnline`), se = (e2) => h.find((t2) => t2.level > e2), ce = (t2) => {
  let n2 = J(t2), r2 = se(n2), i2 = h.filter((e2) => n2 >= e2.level).length, a2 = h.length, o2 = h.at(-1).level;
  return { text: r2 ? x(`ui.mentor.pupilMs`, { next: D.realm(k(e(r2.level).realm)), n: i2, max: a2 }) : ``, frac: Math.max(0, Math.min(1, (n2 - 10) / Math.max(1, o2 - 10))) };
}, le = () => n.filter((e2) => e2.stat === `mentor`), ue = (e2, t2) => h.map((n2, r2) => ({ at: n2.level, label: n2.graduate ? `${A(n2)} · ${x(`ui.mentor.graduate`)}` : A(n2), reward: n2.pupil, ready: false, got: e2 >= n2.level || !!(t2 & 1 << r2) })), de = () => [[`open-book`, x(`ui.mentor.help1`, { from: D.level(10), to: D.level(g), master: D.level(_), gap: 1 })], [`present`, x(`ui.mentor.help2`, { list: h.map(A).join(` · `) })], [`three-friends`, x(`ui.mentor.help3`, { pct: p * 100 })], [`laurels`, x(`ui.mentor.help4`, { max: 3 })], [`hourglass`, x(`ui.mentor.help5`, { h: m / 36e5 })]], fe = () => [[`crossed-swords`, x(`ui.enemy.help1`)], [`compass`, x(`ui.enemy.help2`)], [`broom`, x(`ui.enemy.help3`, { max: 20 })], [`scroll-unfurled`, x(`ui.bounty.help`, { cap: 3, burn: Math.round(ee * 100), h: te / 36e5 })], [`hourglass`, x(`ui.bounty.helpCap`, { h: 1 })]], pe = (e2) => !!e2.online && e2.map === T.mapId, me = (e2) => e2.online ? e2.map ? D.map(e2.map) : `` : e2.lastSeen ? x(`ui.friend.seen`, { time: C(j.sec, e2.lastSeen) }) : x(`ui.guild.offline`), he = () => E.enemies?.filter((e2) => e2.kills > 0) ?? [], Z = (e2) => u(O(w), e2), ge = (e2) => (E.bounties ?? []).some((t2) => t2.mine && t2.name === e2), Q = () => d(O(w));
function $() {
  let e2 = E.party?.members ?? [], t2 = e2.length >= 2 && e2.length <= 5;
  return { party: t2, intimacy: t2 && !e2.some((e3) => e3.name !== w.name && (E.friends?.find((t3) => t3.name === e3.name)?.intimacy ?? 0) < 300), money: (w.linhThach ?? 0) >= Q() };
}
function _e(e2) {
  let t2 = $();
  return t2.party ? t2.intimacy ? ne(e2) ? t2.money ? `` : x(`ui.sworn.whyMoney`) : x(`ui.sworn.whyName`) : x(`ui.sworn.whyIntimacy`, { n: 300 }) : x(`ui.sworn.whyParty`, { min: 2, max: 5 });
}
var ve = () => [[`three-friends`, x(`ui.sworn.help1`, { min: 2, max: 5, n: 300 })], [`sparkles`, x(`ui.sworn.help2`, { pct: Math.round(f * 100) })]];
export { _e as A, H as C, $ as D, q as E, Q as O, Y as S, pe as T, W as _, ge as a, le as b, X as c, L as d, I as f, he as g, R as h, Z as i, U as j, ve as k, me as l, K as m, F as n, V as o, B as p, oe as r, G as s, z as t, fe as u, ae as v, ce as w, ue as x, de as y };
