// Thiên Kiếp Lục — src/game/hud/social.js
import "../core/client.js";
import { l as e } from "../core/gameSessionStore.js";
import { i as t, n } from "../core/store.js";
import { d as r } from "../core/windowManagerStore.js";
function i(e2, t2, n2) {
  return e2 === n2 ? `open` : t2 === n2 ? `peek` : `drop`;
}
var a = `tkl_enemies_seen`, o = e(() => ({ party: null, healed: {}, invites: [], guild: null, guilds: [], guildsLoaded: false, inspectPending: false, inspectFor: ``, inspect: null, peek: null, peekFor: ``, rank: {}, rankMe: {}, friends: null, friendReqs: [], enemies: null, bounties: null, enemiesSeen: Number(n(a) ?? 0) || 0, friendsTab: `list`, mentorBoard: null, sworn: void 0 })), s = (e2) => {
  o.guild = e2;
}, c = (e2) => {
  o.guilds = e2, o.guildsLoaded = true;
};
function l(e2) {
  let t2 = o.party;
  o.party = e2;
  let n2 = e2?.summon && (!t2 || t2.id === e2.id) ? e2.leader : void 0;
  o.invites.some((e3) => e3.kind === `summon` && e3.from !== n2) && (o.invites = o.invites.filter((e3) => e3.kind !== `summon` || e3.from === n2));
}
function u(e2) {
  let t2 = i(o.inspectPending ? o.inspectFor : ``, o.peekFor, e2.name);
  o.peekFor === e2.name && (o.peek = e2), t2 === `open` && (o.inspect = e2, o.inspectPending = false, r(`inspect`, true));
}
var d = (e2, t2, n2 = false) => n2 ? `x:${e2}` : e2 === `sect` ? `sect:${t2}` : e2;
function f(e2) {
  let t2 = d(e2.kind, e2.sect, e2.x);
  o.rank[t2] = e2.x && e2.kind !== `xwar` ? e2.rows.map((e3) => ({ ...e3, sub: e3.srv ? e3.sub ? `${e3.srv} · ${e3.sub}` : e3.srv : e3.sub })) : e2.rows, o.rankMe[t2] = e2.me ?? null;
}
var p = (e2, t2 = []) => {
  o.friends = e2, o.friendReqs = t2;
}, m = (e2) => {
  o.enemies = e2;
}, h = (e2) => {
  o.bounties = e2;
}, g = (e2) => {
  o.sworn = e2;
};
function _(e2) {
  for (let t2 of [o.friends, o.enemies]) {
    let n2 = t2?.find((t3) => t3.name === e2.name);
    n2 && (n2.online = e2.online, n2.map = e2.online ? e2.map : void 0, e2.online || (n2.lastSeen = Date.now()));
  }
  o.friends?.sort((e3, t2) => Number(t2.online) - Number(e3.online) || e3.name.localeCompare(t2.name)), o.enemies?.sort((e3, t2) => Number(t2.online) - Number(e3.online) || t2.lastAt - e3.lastAt || e3.name.localeCompare(t2.name));
}
var v = (e2) => !!o.friends?.some((t2) => t2.name === e2), y = (e2) => !!o.enemies?.some((t2) => t2.name === e2), b = () => (o.enemies ?? []).filter((e2) => e2.kills > 0 && e2.lastAt > o.enemiesSeen).length;
function x() {
  let e2 = (o.enemies ?? []).reduce((e3, t2) => Math.max(e3, t2.kills > 0 ? t2.lastAt : 0), o.enemiesSeen);
  e2 > o.enemiesSeen && (o.enemiesSeen = e2, t(a, String(e2)));
}
function S(e2) {
  o.invites = [...o.invites.filter((t2) => t2.kind !== e2.kind || t2.from !== e2.from), e2];
}
function C(e2, t2) {
  o.invites = o.invites.filter((n2) => n2.kind !== e2 || n2.from !== t2);
}
var w = (e2) => new Set((o.party?.members ?? []).map((e3) => e3.name).filter((t2) => t2 !== e2));
export { f as _, x as a, S as c, m as d, p as f, l as g, u as h, v as i, d as l, c as m, b as n, w as o, s as p, y as r, _ as s, C as t, h as u, g as v, o as y };
