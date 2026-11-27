// Thiên Kiếp Lục — src/game/data/liveContent.v3.js
import { _n as e } from "./nguyenThan.js";
import { $o as t, Ao as n, Bf as r, Dl as i, Do as a, Fo as o, Ga as s, Gl as c, Io as l, Ja as u, Na as d, No as f, Of as p, Oo as m, Po as h, Qi as g, Rl as _, Ul as ee, Us as v, Wl as y, Xi as te, Ya as ne, Yi as re, Za as ie, _o as ae, da as oe, fa as se, jo as ce, ka as b, kf as le, kl as ue, m as x, ml as S, mo as de, ql as fe, qo as pe, ra as me, t as he, ts as C, ua as ge, vl as _e, wa as ve, wf as ye, wo as be, xa as w, xf as xe } from "./maps.v3.js";
import { Fn as Se, Xt as Ce, do as we, dt as Te, eo as Ee, oo as De, qn as Oe, to as ke } from "./tongVan.v3.js";
import { Hl as Ae, Ur as je, Wl as Me, Zl as Ne, h as Pe, s as Fe, vt as Ie } from "../core/preloadHelper.v2.js";
import { Yn as Le } from "./activityDrops.v3.js";
import { I as Re, J as ze, N as Be, U as Ve, Y as T, dr as He, en as Ue, et as We, l as Ge, nn as Ke, sn as qe } from "./liveops.v3.js";
import { m as Je } from "./thiDau.v3.js";
import { h as Ye } from "./hoangLang.v3.js";
import { m as Xe } from "../ui/lines.v3.js";
var Ze = { fish: 0.6, runner: 0.8 }, Qe = (e2) => e2.seq ? (e2.kind === `fish` ? e2.score : e2.seq - e2.strikes) / e2.seq : 0;
function $e(e2, t2) {
  let n2 = { key: `actions`, have: e2.steps, need: t2.minActions, ok: e2.steps >= t2.minActions };
  if (e2.kind === `memory`) return [{ key: `pairs`, have: e2.pairs, need: 6, ok: e2.pairs >= 6 }, { key: `flips`, have: e2.steps, need: 28, ok: e2.steps <= 28, max: true }, ...t2.minActions > 12 ? [n2] : []];
  let r2 = Qe(e2), i2 = Ze[e2.kind];
  return [n2, { key: `score`, have: e2.score, need: 10, ok: e2.score >= 10 }, { key: `rate`, have: Math.floor(r2 * 100 + 1e-9), need: Math.round(i2 * 100), ok: r2 >= i2 }];
}
var et = [`exchange`, `bounty`, `craft`, `draw`, `grid`, `board`, `journey`, `community`], tt = [`view`, `exchange`, `buyPoints`, `packDay`, `packRound`, `draw`, `grid`, `board`, `craft`, `swap`, `claim`, `premium`, `miniStart`, `miniInput`, `miniFinish`, `miniQuit`], E = [`fish`, `memory`, `runner`], nt = [`boss`, `worldBoss`, `vault`, `tide`, `arenaWin`, `war`, `hoangLang`, `tower`, `thuongHoi`, `gboss`, `siege`], D = (e2, t2, n2) => Number.isSafeInteger(e2) && e2 >= t2 && e2 <= n2, O = (e2, t2) => Object.hasOwn(e2, t2) ? e2[t2] : void 0, rt = (e2) => ![`__proto__`, `constructor`, `prototype`].includes(e2), k = (e2) => ({ ok: false, error: e2 }), it = () => ({}), at = (e2) => new Date(e2 + w()), ot = (e2) => b(e2).slice(0, 7), A = (e2) => [`exchange`, `bounty`, `craft`, `journey`].includes(e2.kind), st = (e2, t2) => E[e2.event.slot < 4 ? e2.event.slot - 1 : (at(t2).getUTCDate() - 22) % 3], ct = (e2, t2, n2 = 0) => (t2 === `round` && n2 ? e2.event.packs?.more?.[n2 - 1] : e2.event.packs?.[t2]) ?? { points: t2 === `day` ? e2.rules.dayPoints : e2.rules.roundPoints, tickets: 0, items: [] }, lt = (e2, t2) => (e2.event.communityTargets[t2] ?? 1 / 0) * (e2.members === void 0 ? 1 : Math.max(1, e2.members)), ut = (e2) => 1 + (e2.event.packs?.more?.length ?? 0), dt = (e2, t2, n2 = 0) => t2 === `day` ? e2.rules.dayPhieu : n2 ? ct(e2, `round`, n2).phieu ?? 0 : e2.rules.roundPhieu, ft = (e2) => e2 ? `pack:round:${e2}` : `pack:round`;
function pt(e2, t2, n2, r2 = 0) {
  return n2 === `day` ? !!e2.day.pack || Object.values(e2.rounds).some((t3) => !!t3.bought[`pack:${e2.day.date}`]) : !!e2.month.packs?.includes(t2.from + r2) || !!e2.rounds[t2.key]?.bought[ft(r2)] || Object.values(e2.rounds).some((e3) => e3.bought[ft(r2)] === t2.from);
}
function mt(e2, t2, n2) {
  let r2 = [...new Set(Object.values(he).filter((e3) => !e3.hidden && !e3.outland && (je[e3.id] ?? 0) <= t2).flatMap((e3) => e3.spawns.map((e4) => e4.monster)))].filter((n3) => {
    let r3 = x[n3];
    return r3?.boss && !r3.worldBoss && Math.abs(r3.level - t2) <= 8 && (!e2.event.bossTargets?.length || e2.event.bossTargets.includes(n3));
  }).sort();
  if (!r2.length) return [];
  let i2 = Math.max(0, Math.floor((n2 - e2.from) / 864e5));
  return Array.from({ length: Math.min(3, r2.length) }, (e3, t3) => r2[(i2 * 3 + t3) % r2.length]);
}
var ht = (e2, t2, n2) => t2 === 10 ? Math.ceil(n2 * e2.drawTenPrice / 10) : n2 * e2.drawPrice;
function gt(e2, t2, n2 = t2.gridTarget ?? e2.event.featured) {
  let r2 = e2.event.offers.find((e3) => e3.id === n2)?.cost ?? 500, i2 = Math.ceil((e2.event.gridPrices[t2.grid.filter((e3) => e3 >= 0).length] ?? 0) * Math.max(1, r2 / 500)), a2 = Math.ceil(i2 / e2.rules.drawPrice);
  return t2.tickets >= a2 ? { ngoc: 0, tickets: a2 } : { ngoc: i2, tickets: 0 };
}
function _t(e2, t2, n2) {
  let r2 = e2.schedule?.[`${t2}:${n2}`];
  if (r2) return { from: r2.from, to: r2.to };
  let i2 = Number(t2.slice(0, 4)), a2 = Number(t2.slice(5, 7)) - 1, o2 = w();
  return { from: Date.UTC(i2, a2, (n2 - 1) * 7 + 1) - o2, to: Date.UTC(i2, n2 === 4 ? a2 + 1 : a2, n2 === 4 ? 1 : n2 * 7 + 1) - o2 - 1 };
}
var vt = (e2, t2) => new Date(Date.UTC(Number(e2.slice(0, 4)), Number(e2.slice(5, 7)) - 1 + t2, 1)).toISOString().slice(0, 7), yt = (e2, t2) => (i[e2] ? c(e2) : []).filter((e3) => t2 === 4 || ue[e3.slot] === t2).map((e3) => ({ id: e3.id, cost: ee(e3, t2), give: {}, limit: 1, group: `set`, ...y(e3) ? { paid: true } : {} }));
function bt(e2, t2, n2, r2) {
  let i2 = S[t2];
  return i2?.src.by !== `fest` || i2.fest !== e2.key.slice(-7) ? `invalid` : n2.includes(t2) || r2.includes(t2) ? `owned` : void 0;
}
function xt(...args) {
  const r2 = xt_calendarOriginal(...args), s2 = globalThis.__tklTestActivityWindows?.["festival:" + args[0].id], now = Date.now();
  if (s2 && now >= s2.startsAt && now < s2.endsAt && r2.key.endsWith(new Date(now + 7 * 36e5).toISOString().slice(0, 7))) {
    r2.key = "test:" + s2.startsAt + ":" + r2.key;
    r2.from = s2.startsAt;
    r2.to = s2.endsAt;
    r2.claimUntil = s2.endsAt;
    for (const game of Object.values(r2.minigames || {})) {
      game.seconds = Math.max(3, Math.min(game.seconds, (s2.endsAt - s2.startsAt) / 2e3));
      game.minActions = Math.min(game.minActions, Math.max(2, Math.floor(game.seconds / 2)));
    }
  }
  return r2;
}
function xt_calendarOriginal(e2, t2, n2, r2 = ``) {
  let i2 = b(n2).slice(0, 7), { from: a2, to: o2 } = _t(t2, i2, e2.slot), s2 = structuredClone(e2);
  return s2.offers.unshift(...yt(i2, e2.slot)), { key: `${r2 ? `${r2}:` : ``}${e2.id}:${i2}`, event: s2, from: a2, to: o2, claimUntil: o2 + t2.rules.claimHours * 36e5, rules: structuredClone(t2.rules), minigames: structuredClone(t2.minigames), revision: t2.revision, community: 0, members: 0 };
}
function St(e2, t2, n2 = ``) {
  if (!e2.enabled) return [];
  let r2 = at(t2);
  return [Date.UTC(r2.getUTCFullYear(), r2.getUTCMonth(), 0, 12) - w(), t2, Date.UTC(r2.getUTCFullYear(), r2.getUTCMonth() + 1, 15, 12) - w()].flatMap((t3) => e2.events.filter((e3) => !e3.disabled).map((r3) => xt(r3, e2, t3, n2))).filter((e3) => t2 >= e3.from && t2 <= e3.claimUntil);
}
function Ct(e2) {
  return { banks: {}, rounds: {}, day: { date: b(e2), total: 0, boss: 0, hoangLang: 0, mini: 0, journey: 0, miniRuns: 0 }, month: { month: ot(e2), books: 0, pages: 0, materialCredit: {}, materialUsed: {}, budgetDays: [], cosmetics: [] }, at: e2 };
}
function j(e2, t2, n2, r2) {
  let i2 = O(e2.banks, t2), a2 = i2?.round ?? Object.keys(e2.rounds).filter((e3) => e3.split(`:`).at(-2) === t2).sort().at(-1);
  return n2 && a2 && a2 !== n2 && (i2 = void 0), i2 || (e2.banks[t2] = i2 = { free: 0, paid: 0, tickets: 0, pity: 0, fragments: [0, 0, 0], crafted: 0, grid: [], position: 0, laps: 0 }), n2 && (i2.round = n2), r2 && (i2.from = r2.from), i2;
}
function M(e2, t2) {
  let n2 = O(e2.rounds, t2);
  return n2 || (e2.rounds[t2] = n2 = { earned: 0, sources: {}, tasks: {}, got: [], bought: {}, days: [] }), n2;
}
function wt(e2, t2) {
  let n2 = Math.max(t2, e2.at), r2 = Ct(n2);
  e2.day.date !== r2.day.date && (e2.day = r2.day), e2.month.month !== r2.month.month && (e2.month = r2.month), e2.at = n2;
}
function Tt(e2, t2, n2) {
  let r2 = structuredClone(e2);
  if (wt(r2, t2), delete r2.session, n2) for (let e3 of Object.keys(r2.banks)) {
    let i2 = n2.filter((n3) => n3.event.id === e3 && t2 >= n3.from && t2 <= n3.claimUntil).sort((e4, n3) => Number(t2 <= n3.to) - Number(t2 <= e4.to) || n3.from - e4.from)[0];
    i2 ? j(r2, e3, i2.key, i2) : delete r2.banks[e3];
  }
  for (let e3 of Object.values(r2.banks)) e3.grid = e3.grid.map((e4) => Math.max(-1, e4));
  return r2;
}
function Et(e2, t2, n2, r2) {
  let i2 = b(n2), a2 = M(e2, t2.key);
  if (!a2.days.includes(i2)) {
    if (a2.days.length >= t2.rules.budgetDays) return false;
    a2.days.push(i2);
  }
  if (!e2.month.budgetDays.includes(i2)) {
    e2.month.budgetDays.push(i2);
    for (let [n3, i3] of Object.entries(r2.dailyNeed ?? {})) Number.isFinite(i3) && i3 > 0 && (e2.month.materialCredit[n3] = (O(e2.month.materialCredit, n3) ?? 0) + i3 * t2.rules.freeMaterialShare);
  }
  return true;
}
function Dt(e2) {
  if (!e2 || typeof e2 != `object`) return false;
  let t2 = e2;
  return typeof t2.event == `string` && /^[A-Za-z0-9_]{2,32}$/.test(t2.event) && rt(t2.event) && typeof t2.round == `string` && /^[A-Za-z0-9_:.-]{2,160}$/.test(t2.round) && typeof t2.request == `string` && /^[A-Za-z0-9_:.-]{8,160}$/.test(t2.request) && tt.includes(t2.action) && (t2.choice === void 0 || typeof t2.choice == `string` && /^[A-Za-z0-9_:-]{1,80}$/.test(t2.choice)) && (t2.n === void 0 || D(t2.n, 1, 1e4)) && (t2.seq === void 0 || D(t2.seq, 1, 1e3)) && (t2.value === void 0 || D(t2.value, 0, 1e4)) && (t2.session === void 0 || typeof t2.session == `string` && /^[A-Za-z0-9_:.-]{8,160}$/.test(t2.session));
}
function Ot(t2, n2 = t2.at) {
  let r2 = t2.session;
  if (!r2) return;
  let i2 = e((r2.seed ^ (r2.seq + 1) * 2654435761) >>> 0);
  return { id: r2.id, event: r2.event, round: r2.round, kind: r2.kind, started: r2.started, ends: r2.ends, seq: r2.seq, score: r2.score, steps: r2.steps, lane: r2.lane, strikes: r2.strikes, cards: r2.kind === `memory` ? r2.cells.map((e2, t3) => ({ i: t3, ...r2.opened.includes(t3) || r2.matched.includes(t3) ? { face: e2 } : {}, matched: r2.matched.includes(t3) })) : [], ...r2.kind === `runner` ? { obstacle: Math.floor(i2() * 3), pearl: Math.floor(i2() * 3) } : {}, ...r2.kind === `fish` ? { beat: i2() < 0.5 ? 0 : 1 } : {} };
}
var kt = (e2) => `owe:${e2}`, At = (e2, t2) => {
  let n2 = O(e2.banks, t2.event.id);
  return !!n2?.round && n2.round !== t2.key && (n2.from ?? -1 / 0) >= t2.from;
};
function jt(e2, t2, n2, r2, i2, a2) {
  if (!D(r2, 0, 1e3) || i2 < t2.from || i2 > t2.to || At(e2, t2)) return k(`closed`);
  if (t2.haltAll || t2.haltEarn) return k(`paused`);
  let o2 = structuredClone(e2), s2 = structuredClone(t2);
  wt(o2, i2);
  let c2 = j(o2, s2.event.id, s2.key, s2), l2 = M(o2, s2.key), u2 = b(i2);
  if (!A(s2.event)) {
    let e3 = `earned:${u2}`, t3 = O(l2.tasks, e3) ?? 0, n3 = Math.max(0, o2.day.total - t3);
    l2.tasks[e3] = o2.day.total;
    let r3 = l2.earned;
    l2.earned += n3, s2.event.kind === `community` && (s2.community += n3, s2.members !== void 0 && r3 < 100 && l2.earned >= 100 && s2.members++);
    let i3 = `free:${u2}`;
    return o2.day.total >= Math.min(60, s2.rules.mini) && !O(l2.bought, i3) && l2.days.length < s2.rules.budgetDays && (l2.bought[i3] = 1, l2.days.push(u2), c2.tickets++), { ok: true, account: o2, round: s2, reward: {}, ngoc: 0, phieu: 0, result: { points: 0 } };
  }
  let d2 = 0;
  if (a2.task && nt.includes(a2.task)) {
    let e3 = a2.task, t3 = O(l2.tasks, e3) ?? 0, n3 = Math.max(2, ...s2.event.tasks.filter((t4) => t4.key === e3).map((e4) => e4.need));
    l2.tasks[e3] = Math.min(n3, t3 + 1);
    let r3 = s2.event.kind === `journey` ? s2.event.tasks.find((t4) => t4.key === e3) : void 0;
    r3 && t3 < r3.need && l2.tasks[e3] >= r3.need && (l2.tasks[kt(e3)] = r3.points);
  }
  if (s2.event.kind === `journey`) for (let e3 of s2.event.tasks) {
    let t3 = kt(e3.key), n3 = O(l2.tasks, t3) ?? 0, r3 = s2.rules.daily - o2.day.total - d2;
    if (n3 <= 0 || r3 <= 0 || !Et(o2, s2, i2, a2)) continue;
    let c3 = Math.min(n3, r3);
    d2 += c3, n3 > c3 ? l2.tasks[t3] = n3 - c3 : delete l2.tasks[t3];
  }
  d2 && (o2.day.journey += d2, o2.day.total += d2, c2.free += d2, l2.earned += d2, l2.sources.journey = (l2.sources.journey ?? 0) + d2), n2 === `journey` && s2.event.kind !== `journey` && (r2 = 0), s2.event.kind === `bounty` && n2 === `boss` && (!a2.monster || !mt(s2, a2.level, i2).includes(a2.monster)) && (r2 = 0);
  let f2 = n2 === `journey` ? s2.rules.daily : s2.rules[n2], p2 = Math.max(0, Math.min(r2, f2 - o2.day[n2], s2.rules.daily - o2.day.total));
  if (p2 && !Et(o2, s2, i2, a2) && (p2 = 0), o2.day[n2] += p2, o2.day.total += p2, c2.free += p2, l2.earned += p2, l2.sources[n2] = (l2.sources[n2] ?? 0) + p2, s2.event.kind === `craft` && p2) {
    let e3 = l2.sources[n2] - p2;
    c2.fragments[n2 === `boss` ? 0 : n2 === `hoangLang` ? 1 : 2] += Math.floor((e3 + p2) / 10) - Math.floor(e3 / 10);
  }
  return { ok: true, account: o2, round: s2, reward: {}, ngoc: 0, phieu: 0, result: { points: d2 + p2 } };
}
function Mt(e2, t2, n2) {
  let r2 = e2.paidPoints ?? 0;
  e2.paidPoints = r2 + n2;
  for (let e3 = Math.floor((r2 + n2) / 10) - Math.floor(r2 / 10); e3 > 0; e3--) t2.fragments[t2.fragments.indexOf(Math.min(...t2.fragments))]++;
}
function Nt(e2, t2, n2) {
  let r2 = n2;
  for (let i2 of t2.items ?? []) {
    let t3 = Math.max(0, Math.floor(O(e2.month.materialCredit, i2.id) ?? 0) - (O(e2.month.materialUsed, i2.id) ?? 0));
    r2 = Math.min(r2, Math.floor(n2 * t3 / i2.qty));
  }
  return r2;
}
var Pt = (e2, t2) => t2.paid ? e2.paid : t2.group === `set` ? e2.free : e2.free + e2.paid, N = (e2, t2) => Object.values(e2.banks).reduce((e3, n2) => e3 + (n2.from === t2.from ? n2.paid : 0), 0);
function Ft(e2, t2, n2) {
  let r2 = A(t2.event) ? [n2, ...Object.values(e2.banks).filter((e3) => e3 !== n2 && e3.from === t2.from)] : [n2];
  return { banks: r2, free: r2.reduce((e3, t3) => e3 + t3.free, 0), paid: r2.reduce((e3, t3) => e3 + t3.paid, 0) };
}
function P(e2, t2, n2, r2, i2, a2) {
  let o2 = 0, s2 = Math.max(0, e2.rules.books - r2.books), c2 = Math.max(0, e2.rules.pages - r2.pages), l2 = e2.event.kind === `bounty` && (n2.sources.boss ?? 0) < 60;
  for (let t3 of [...e2.event.offers].sort((e3, t4) => t4.cost - e3.cost)) {
    if (t3.group === `material` || t3.group === `set` && (!t3.paid || bt(e2, t3.id, i2, r2.cosmetics)) || l2 && t3.group !== `set`) continue;
    let u2 = t3.choices?.length ? [{ id: t3.choices[0], qty: 1 }] : t3.give.items ?? [];
    if (t3.group === `cosmetic` && u2.some((e3) => {
      let t4 = e3.id.replace(/^cos_/, ``);
      return i2.includes(t4) || r2.cosmetics.includes(t4) || F(t4, a2);
    })) continue;
    let d2 = u2.filter((e3) => e3.id === xe).reduce((e3, t4) => e3 + t4.qty, 0), f2 = Math.min(99, Math.max(0, t3.limit - (O(n2.bought, t3.id) ?? 0)));
    u2.some((e3) => e3.id === `vanPhapBiTich` || e3.id.startsWith(`biTich_`)) && (f2 = Math.min(f2, s2), s2 -= f2), d2 && (f2 = Math.min(f2, Math.floor(c2 / d2)), c2 -= f2 * d2), o2 += f2 * t3.cost;
  }
  return Math.max(0, o2 - t2.paid);
}
function It(e2, t2, n2 = t2) {
  let r2 = (t3) => e2.reduce((e3, n3) => e3 + n3[t3], 0), i2 = Math.min(r2(`free`), t2, n2), a2 = t2 - i2;
  if (!(r2(`paid`) < a2)) {
    for (let [t3, n3] of [[`free`, i2], [`paid`, a2]]) {
      let r3 = n3;
      for (let n4 of e2) {
        let e3 = Math.min(n4[t3], r3);
        n4[t3] -= e3, r3 -= e3;
      }
    }
    return { free: i2, paid: a2 };
  }
}
var F = (e2, t2) => {
  let n2 = S[e2]?.src;
  return n2?.by === `event` && Be(n2.ev, t2);
};
function Lt(e2, t2, n2, r2, i2, a2, o2, s2) {
  r2.own.includes(n2) || e2.month.cosmetics.includes(n2) || F(n2, o2) ? (s2 ? t2.free += 100 : t2.paid += 100, a2.points = (a2.points ?? 0) + 100) : ((i2.items ??= []).push({ id: _(n2), qty: 1 }), e2.month.cosmetics.push(n2), a2.prize = n2);
}
function Rt(e2, t2, n2, r2, i2, a2) {
  if (!Dt(n2) || n2.event !== t2.event.id || n2.round !== t2.key) return k(`invalid`);
  if (r2 < t2.from || r2 > t2.claimUntil || At(e2, t2)) return k(`closed`);
  if (t2.haltAll && ![`view`, `miniQuit`].includes(n2.action)) return k(`paused`);
  if ([`buyPoints`, `packDay`, `packRound`, `draw`, `grid`, `board`, `premium`].includes(n2.action) && (r2 > t2.to || t2.haltBuy)) return k(r2 > t2.to ? `closed` : `paused`);
  if ([`miniStart`, `miniInput`].includes(n2.action) && r2 > t2.to) return k(`closed`);
  if ([`miniStart`, `miniInput`, `miniFinish`, `craft`, `swap`].includes(n2.action) && t2.haltEarn) return k(`paused`);
  let o2 = structuredClone(e2), s2 = structuredClone(t2);
  wt(o2, r2);
  let c2 = j(o2, s2.event.id, s2.key, s2), l2 = M(o2, s2.key), u2 = it(), d2 = 0, f2 = 0, p2, m2 = {}, h2 = n2.n ?? 1, g2 = s2.rules, _2 = s2.event;
  if (n2.action === `exchange`) {
    let e3 = _2.offers.find((e4) => e4.id === n2.choice), t3 = e3?.group === `set`;
    if (!e3 || h2 > 99 || (O(l2.bought, e3.id) ?? 0) + h2 > e3.limit) return k(e3 ? `limit` : `invalid`);
    let i3 = t3 ? bt(s2, e3.id, a2.own, o2.month.cosmetics) : void 0;
    if (i3) return k(i3);
    if (u2 = structuredClone(e3.give), e3.choices?.length) {
      let t4 = e3.choices[n2.value ?? 0];
      if (!t4) return k(`invalid`);
      u2 = { items: [{ id: t4, qty: 1 }] };
    }
    u2.items && u2.items.forEach((e4) => e4.qty *= h2), u2.khoa && (u2.khoa *= h2), u2.linhThach && (u2.linhThach *= h2);
    let d3 = u2.items?.some((e4) => e4.id === `vanPhapBiTich` || e4.id.startsWith(`biTich_`)), f3 = u2.items?.filter((e4) => e4.id === `matTichTrang`).reduce((e4, t4) => e4 + t4.qty, 0) ?? 0;
    if (d3 && o2.month.books + h2 > g2.books || o2.month.pages + f3 > g2.pages) return k(`limit`);
    if (e3.group === `cosmetic` && u2.items?.some((e4) => {
      let t4 = e4.id.replace(/^cos_/, ``);
      return a2.own.includes(t4) || o2.month.cosmetics.includes(t4);
    })) return k(`owned`);
    if (e3.group === `cosmetic` && u2.items?.some((e4) => F(e4.id.replace(/^cos_/, ``), r2))) return k(`season`);
    let m3 = e3.cost * h2, ee2 = e3.group === `material` ? Nt(o2, u2, m3) : e3.paid ? 0 : m3, v2 = Ft(o2, s2, c2);
    if (Pt(v2, e3) < m3) return k(`poor`);
    if (e3.group === `material` && (ee2 < m3 || v2.free < m3)) return k(`budget`);
    let y2 = It(v2.banks, m3, ee2);
    if (!y2) return k(`budget`);
    if (_2.kind === `craft` && !t3) {
      let e4 = Math.ceil(m3 / 100);
      if (c2.crafted < e4) return k(`poor`);
      c2.crafted -= e4;
    }
    if (_2.kind === `bounty` && !t3 && (l2.sources.boss ?? 0) < 60) return k(`early`);
    if (e3.group === `material` && y2.free) for (let e4 of u2.items ?? []) {
      let t4 = Math.ceil(e4.qty * y2.free / m3);
      if ((O(o2.month.materialUsed, e4.id) ?? 0) + t4 > Math.floor(O(o2.month.materialCredit, e4.id) ?? 0)) return k(`budget`);
      o2.month.materialUsed[e4.id] = (O(o2.month.materialUsed, e4.id) ?? 0) + t4;
    }
    if (d3 && (o2.month.books += h2), o2.month.pages += f3, e3.group === `cosmetic`) for (let e4 of u2.items ?? []) o2.month.cosmetics.push(e4.id.replace(/^cos_/, ``));
    t3 && (o2.month.cosmetics.push(e3.id), p2 = e3.id), l2.bought[e3.id] = (O(l2.bought, e3.id) ?? 0) + h2;
  } else if (n2.action === `buyPoints`) {
    if (h2 > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return k(`limit`);
    d2 = h2 * g2.pointPrice, c2.paid += h2, _2.kind === `craft` && Mt(l2, c2, h2);
  } else if (n2.action === `packDay` || n2.action === `packRound`) {
    let e3 = n2.action === `packDay` ? `day` : `round`, t3 = e3 === `round` ? n2.value ?? 0 : 0;
    if (!s2.event.packs || t3 >= ut(s2)) return k(`invalid`);
    if (pt(o2, s2, e3, t3)) return k(`limit`);
    l2.bought[e3 === `day` ? `pack:${b(r2)}` : ft(t3)] = e3 === `day` ? 1 : s2.from, e3 === `day` ? o2.day.pack = true : (o2.month.packs ??= []).push(s2.from + t3), f2 = dt(s2, e3, t3);
    let i3 = ct(s2, e3, t3), d3 = i3.points;
    if (a2.countryAllowed === false && i3.tickets) return k(`geo`);
    if (i3.items.some((e4) => !Object.hasOwn(v, e4.id) || v[e4.id].kind !== `material` || e4.id === `vanPhapBiTich` || e4.id === `matTichTrang` || e4.id.startsWith(`biTich_`) || e4.id.startsWith(`cos_`))) return k(`invalid`);
    c2.paid += d3, c2.paidTickets = (c2.paidTickets ?? 0) + i3.tickets, u2 = { items: structuredClone(i3.items) }, _2.kind === `craft` && Mt(l2, c2, d3);
  } else if (n2.action === `draw`) {
    if (_2.kind !== `draw` || h2 !== 1 && h2 !== 10) return k(`invalid`);
    let e3 = Math.min(h2, c2.tickets), t3 = Math.min(h2 - e3, c2.paidTickets ?? 0), n3 = h2 - e3 - t3;
    if (a2.countryAllowed === false && t3 + n3 > 0) return k(`geo`);
    if (n3 > 0 && n3 * Math.max(0, ..._2.pool.map((e4) => e4.points ?? 0)) > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return k(`limit`);
    c2.tickets -= e3, c2.paidTickets = (c2.paidTickets ?? 0) - t3, d2 = ht(g2, h2, n3);
    let f3 = [];
    m2.draws = f3;
    for (let t4 = 0; t4 < h2; t4++) {
      let n4 = ++c2.pity >= _2.pity, s3 = i2() * 100, l3 = _2.pool.find((e4) => (s3 -= e4.weight) < 0) ?? _2.pool.at(-1);
      if (n4 || l3.featured) {
        let n5 = u2.items?.length ?? 0;
        Lt(o2, c2, _2.featured, a2, u2, m2, r2, t4 < e3), c2.pity = 0, f3.push((u2.items?.length ?? 0) > n5 ? -1 : 100);
      } else {
        let n5 = l3.points ?? 0;
        f3.push(n5), t4 < e3 ? c2.free += n5 : c2.paid += n5, m2.points = (m2.points ?? 0) + n5;
      }
    }
  } else if (n2.action === `grid`) {
    if (_2.kind !== `grid` || !D(n2.value, 0, 8)) return k(`invalid`);
    if (!c2.grid.length) {
      let e4 = n2.choice ?? _2.featured;
      if (!S[e4] || !_2.offers.some((t4) => t4.group === `cosmetic` && t4.id === e4)) return k(`invalid`);
      if (F(e4, r2)) return k(`season`);
      c2.gridTarget = e4, c2.grid = Array.from({ length: 9 }, () => -1), c2.grid[Math.floor(i2() * 9)] = -2;
    }
    if (c2.grid[n2.value] >= 0) return k(`limit`);
    let e3 = c2.grid.filter((e4) => e4 >= 0).length, t3 = gt(s2, c2), f3 = t3.tickets > 0;
    if (a2.countryAllowed === false && !f3) return k(`geo`);
    if (!f3 && 10 > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return k(`limit`);
    f3 ? c2.tickets -= t3.tickets : d2 = t3.ngoc, c2.grid[n2.value] === -2 ? (Lt(o2, c2, c2.gridTarget, a2, u2, m2, r2, f3), c2.grid[n2.value] = 1) : (f3 ? c2.free += 10 : c2.paid += 10, m2.points = 10, c2.grid[n2.value] = 0), m2.cells = c2.grid.map((e4) => Math.max(-1, e4)), e3 === 8 && (c2.grid = [], delete c2.gridTarget);
  } else if (n2.action === `board`) {
    if (_2.kind !== `board` || h2 !== 1 && h2 !== 10) return k(`invalid`);
    let e3 = Math.min(h2, c2.tickets), t3 = Math.min(h2 - e3, c2.paidTickets ?? 0), n3 = h2 - e3 - t3;
    if (a2.countryAllowed === false && t3 + n3 > 0) return k(`geo`);
    if (n3 > 0 && n3 * 2 + Math.ceil(n3 * 6 / g2.boardSize) * g2.boardLapPoints > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return k(`limit`);
    c2.tickets -= e3, c2.paidTickets = (c2.paidTickets ?? 0) - t3, d2 = ht(g2, h2, n3), m2.steps = [];
    for (let t4 = 0; t4 < h2; t4++) {
      let n4 = 1 + Math.floor(i2() * 6), r3 = c2.position + n4;
      m2.steps.push(n4), c2.position = r3 % g2.boardSize;
      let a3 = 2 + (r3 >= g2.boardSize ? g2.boardLapPoints : 0);
      t4 < e3 ? c2.free += a3 : c2.paid += a3, m2.points = (m2.points ?? 0) + a3, r3 >= g2.boardSize && c2.laps++;
    }
    c2.laps >= g2.boardFeaturedLaps && c2.boardMonth !== o2.month.month && (Lt(o2, c2, _2.featured, a2, u2, m2, r2, e3 === h2), c2.boardMonth = o2.month.month, c2.laps -= g2.boardFeaturedLaps);
  } else if (n2.action === `craft`) {
    if (_2.kind !== `craft` || h2 > 99 || c2.fragments.some((e3) => e3 < h2)) return k(`poor`);
    c2.fragments = c2.fragments.map((e3) => e3 - h2), c2.crafted += h2, m2.points = 0;
  } else if (n2.action === `swap`) {
    let e3 = Number(n2.choice);
    if (_2.kind !== `craft` || !D(e3, 0, 2) || !D(n2.value, 0, 2) || n2.value === e3 || c2.fragments[n2.value] < 3 * h2) return k(`invalid`);
    c2.fragments[n2.value] -= 3 * h2, c2.fragments[e3] += h2;
  } else if (n2.action === `claim`) {
    let e3 = n2.value ?? 0, t3 = _2.milestones[e3];
    if (!t3 || l2.got.includes(e3)) return k(`limit`);
    let r3 = _2.kind === `community` ? lt(s2, e3) : t3.need;
    if ((_2.kind === `community` ? a2.community ?? s2.community : l2.earned) < r3 || _2.kind === `community` && l2.earned < 100) return k(`early`);
    l2.got.push(e3), c2.free += t3.points, m2.points = t3.points, t3.reward?.items?.length && (u2 = { items: structuredClone(t3.reward.items) });
  } else if (n2.action === `premium`) {
    if (l2.premium || l2.earned < 100 || _2.kind !== `journey` && _2.kind !== `community`) return k(`early`);
    if ((g2.premiumPoints ?? 220) > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return k(`limit`);
    d2 = g2.premiumPrice ?? 200, c2.paid += g2.premiumPoints ?? 220, l2.premium = true;
  } else if (n2.action === `miniStart`) {
    if (!A(_2)) return k(`invalid`);
    if (o2.session && o2.session.ends >= r2) return k(`session`);
    let e3 = n2.choice;
    if (!E.includes(e3) || st(s2, r2) !== e3) return k(`invalid`);
    let t3 = s2.minigames[e3], a3 = Array.from({ length: 12 }, (e4, t4) => t4 % 6);
    if (r2 + t3.seconds * 1e3 + 5e3 > s2.to) return k(`closed`);
    for (let e4 = a3.length - 1; e4 > 0; e4--) {
      let t4 = Math.floor(i2() * (e4 + 1));
      [a3[e4], a3[t4]] = [a3[t4], a3[e4]];
    }
    o2.session = { id: n2.request, event: _2.id, round: s2.key, kind: e3, started: r2, ends: r2 + t3.seconds * 1e3, seq: 0, lastAt: r2, steps: 0, score: 0, free: o2.day.miniRuns < g2.miniRuns, seed: Math.floor(i2() * 2147483647), lane: 1, strikes: 0, cells: a3, opened: [], matched: [], trace: [] };
  } else if (n2.action === `miniInput`) {
    let e3 = o2.session;
    if (!e3 || e3.id !== n2.session || e3.round !== s2.key || n2.seq !== e3.seq + 1 || r2 > e3.ends) return k(`session`);
    if (r2 - e3.lastAt < (e3.kind === `memory` ? 250 : 750)) return k(`early`);
    let t3 = n2.value, i3 = Ot(o2, r2);
    if (e3.kind === `memory`) {
      if (!D(t3, 0, 11) || e3.matched.includes(t3) || e3.opened.includes(t3)) return k(`invalid`);
      e3.opened.length === 2 && (e3.opened = []), e3.opened.push(t3), e3.steps++, e3.opened.length === 2 && e3.cells[e3.opened[0]] === e3.cells[e3.opened[1]] && (e3.matched.push(...e3.opened), e3.score += 10, e3.opened = []);
    } else {
      if (!D(t3, 0, e3.kind === `fish` ? 1 : 2)) return k(`invalid`);
      t3 !== e3.lane && (e3.steps++, e3.trace.push(t3)), e3.lane = t3, e3.kind === `fish` ? t3 === i3.beat ? e3.score++ : e3.strikes++ : t3 === i3.obstacle ? e3.strikes++ : t3 === i3.pearl && (e3.score += 2);
    }
    e3.seq++, e3.lastAt = r2;
  } else if (n2.action === `miniFinish`) {
    let e3 = o2.session;
    if (!e3 || e3.id !== n2.session || e3.round !== s2.key) return k(`session`);
    let t3 = s2.minigames[e3.kind];
    if ((e3.kind !== `memory` || e3.matched.length !== 12) && r2 < e3.ends) return k(`early`);
    let i3 = $e({ ...e3, pairs: e3.matched.length / 2 }, t3), u3 = i3.every((e4) => e4.ok);
    if (m2.score = e3.score, m2.practice = !e3.free, m2.won = u3, m2.goals = i3, delete o2.session, u3 && e3.free && o2.day.miniRuns < g2.miniRuns) {
      let e4 = t3.rewardPoints[o2.day.miniRuns] ?? 0, n3 = jt(o2, s2, `mini`, e4, r2 > s2.to ? s2.to : r2, a2);
      if (!n3.ok) return n3;
      o2 = n3.account, s2 = n3.round, o2.day.miniRuns++, m2.points = n3.result.points, c2 = j(o2, _2.id), l2 = M(o2, s2.key);
    }
  } else n2.action === `miniQuit` && o2.session && (!n2.session || o2.session.id === n2.session) && delete o2.session;
  return m2.reward = u2, { ok: true, account: o2, round: s2, reward: u2, ngoc: d2, phieu: f2, result: m2, ...p2 ? { unlock: p2 } : {} };
}
function zt(e2, t2, n2, r2) {
  if (n2 <= t2.claimUntil) return k(`early`);
  let i2 = structuredClone(e2), a2 = M(i2, t2.key), o2 = O(i2.banks, t2.event.id);
  if (a2.settled) return k(`limit`);
  let s2 = [];
  t2.event.milestones.forEach((e3, n3) => {
    (t2.event.kind === `community` ? (r2.community ?? t2.community) >= lt(t2, n3) && a2.earned >= 100 : a2.earned >= e3.need) && !a2.got.includes(n3) && (a2.got.push(n3), s2.push(...structuredClone(e3.reward?.items ?? [])));
  }), o2 && (!o2.round || o2.round === t2.key) && delete i2.banks[t2.event.id], a2.settled = true, i2.session?.round === t2.key && delete i2.session;
  let c2 = s2.length ? { items: s2 } : {};
  return { ok: true, account: i2, round: structuredClone(t2), reward: c2, ngoc: 0, phieu: 0, result: { points: 0, reward: c2 } };
}
var Bt = 26784e5;
function Vt(e2) {
  let t2 = e2.schedule;
  if (!t2 || typeof t2 != `object` || Array.isArray(t2) || Object.keys(t2).length > 24) return [`Lịch tuỳ chỉnh tối đa 24 khung`];
  let n2 = [], r2 = [...new Set(e2.events.filter((e3) => !e3.disabled).map((e3) => e3.slot))];
  for (let [a2, o2] of Object.entries(t2)) {
    let t3 = /^(\d{4}-\d{2}):[1-4]$/.exec(a2)?.[1];
    if (!t3 || !o2 || !Number.isSafeInteger(o2.from) || !Number.isSafeInteger(o2.to) || o2.to <= o2.from || o2.to - o2.from > 26784e5 || ![vt(t3, -1), t3].includes(b(o2.from).slice(0, 7))) {
      n2.push(`Lịch ${a2}: mở trong tháng của khung (hoặc cuối tháng trước), đóng sau mở và tối đa 31 ngày`);
      continue;
    }
    i[t3] && (b(o2.from).slice(0, 7) !== t3 || b(o2.to).slice(0, 7) !== t3) && n2.push(`Lịch ${a2}: tháng có Bộ Lễ Hội — khung phải nằm trong tháng ${t3}`);
    let s2 = [-1, 0, 1].flatMap((n3) => r2.map((r3) => ({ key: `${vt(t3, n3)}:${r3}`, ..._t(e2, vt(t3, n3), r3) }))).sort((e3, t4) => e3.from - t4.from);
    for (let e3 = 1; e3 < s2.length; e3++) s2[e3].from <= s2[e3 - 1].to && [s2[e3].key, s2[e3 - 1].key].includes(a2) && n2.push(`Lịch ${s2[e3 - 1].key} chồng ${s2[e3].key}`);
  }
  return [...new Set(n2)];
}
function Ht(e2) {
  try {
    return Ut(e2);
  } catch {
    return [`Cấu trúc cấu hình lễ hội không hợp lệ`];
  }
}
function Ut(e2) {
  if (!e2 || typeof e2 != `object`) return [`Cấu hình lễ hội không hợp lệ`];
  let t2 = e2, n2 = [];
  (typeof t2.enabled != `boolean` || !D(t2.minLevel, 9, 98) || !D(t2.revision, 1, 1e9)) && n2.push(`Bật/tắt, cấp mở hoặc phiên bản không hợp lệ`);
  let r2 = t2.rules;
  if ((!r2 || !D(r2.daily, 1, 100) || !D(r2.boss, 0, 60) || !D(r2.hoangLang, 0, 60) || !D(r2.mini, 0, 40) || !D(r2.miniRuns, 1, 3) || !D(r2.budgetDays, 1, 7) || !D(r2.books, 0, 1) || !D(r2.pages, 0, 40) || !Number.isFinite(r2.freeMaterialShare) || r2.freeMaterialShare < 0 || r2.freeMaterialShare > 0.1) && n2.push(`Trần lễ hội vượt ngân sách đã chốt`), (!r2 || !D(r2.claimHours, 0, 168) || !D(r2.pointPrice, 1, 1e3) || !D(r2.drawPrice, 1, 1e4) || !D(r2.drawTenPrice, r2.drawPrice, r2.drawPrice * 10) || !D(r2.dayPhieu, 1, 1e4) || !D(r2.roundPhieu, 1, 1e5) || !D(r2.dayPoints, 1, 1e5) || !D(r2.roundPoints, 1, 1e6) || !D(r2.boardSize, 24, 24) || !D(r2.boardLapPoints, 0, 40) || !D(r2.boardFeaturedLaps, 5, 100)) && n2.push(`Giá, thời hạn hoặc luật linh bàn không hợp lệ`), r2 && (r2.dayPoints * r2.pointPrice > r2.dayPhieu * 5 * 1.1 + 1e-9 || r2.roundPoints * r2.pointPrice > r2.roundPhieu * 5 * 1.2 + 1e-9) && n2.push(`Trị giá lễ bao vượt mức ưu đãi`), r2 && (!D(r2.premiumPrice ?? 200, 1, 1e5) || !D(r2.premiumPoints ?? 220, 1, 1e6) || (r2.premiumPoints ?? 220) * r2.pointPrice > (r2.premiumPrice ?? 200) * 1.1 + 1e-9) && n2.push(`Giá hàng thưởng bổ sung không hợp lệ hoặc vượt ưu đãi10%`), !Array.isArray(t2.events) || t2.events.length > 32 || t2.events.length < 1) return [...n2, `Cần 1–32 mẫu lễ hội`];
  let i2 = /* @__PURE__ */ new Set();
  for (let e3 of t2.events) {
    if (!e3 || typeof e3.id != `string` || !/^[A-Za-z0-9_]{2,32}$/.test(e3.id) || !rt(e3.id) || i2.has(e3.id)) {
      n2.push(`Mã lễ hội thiếu, trùng hoặc không hợp lệ`);
      continue;
    }
    if (i2.add(e3.id), (!et.includes(e3.kind) || !D(e3.slot, 1, 4) || e3.disabled !== void 0 && typeof e3.disabled != `boolean` || typeof e3.name != `string` || !e3.name.trim() || e3.name.length > 60 || typeof e3.desc != `string` || e3.desc.length > 400) && n2.push(`${e3.id}: loại, lịch hoặc tên sai`), typeof e3.art != `string` || !/^art\/[a-z0-9/_-]{1,60}$/.test(e3.art) || !Object.hasOwn(S, e3.featured) ? n2.push(`${e3.id}: tranh/quà đích không tồn tại`) : S[e3.featured].fest && n2.push(`${e3.id}: món Bộ Lễ Hội / Lễ Hội Bảng không làm quà đích`), e3.stageArt !== void 0 && (typeof e3.stageArt != `string` || !/^art\/[a-z0-9/_-]{1,60}$/.test(e3.stageArt)) && n2.push(`${e3.id}: nền sân chơi không hợp lệ`), !Array.isArray(e3.offers) || e3.offers.length > 64) {
      n2.push(`${e3.id}: quầy tối đa64 món`);
      continue;
    }
    let r3 = /* @__PURE__ */ new Set();
    for (let t3 of e3.offers) {
      if (!t3 || !/^[A-Za-z0-9_]{2,60}$/.test(t3.id) || !rt(t3.id) || r3.has(t3.id) || !D(t3.cost, 1, 1e5) || !D(t3.limit, 1, 9999)) {
        n2.push(`${e3.id}: món đổi sai hoặc trùng`);
        continue;
      }
      r3.add(t3.id), (t3.group === `set` || t3.paid !== void 0) && n2.push(`${e3.id}/${t3.id}: món Bộ Lễ Hội chỉ do code bày theo tháng`);
      let i3 = t3.give?.items ?? [];
      (!t3.give || Object.keys(t3.give).some((e4) => e4 !== `items`)) && n2.push(`${e3.id}/${t3.id}: quà chỉ dùng danh sách vật phẩm`), (!Array.isArray(i3) || i3.length > 3 || i3.some((e4) => !Object.hasOwn(v, e4.id) || !D(e4.qty, 1, 9999) || v[e4.id].stack <= 1 || v[e4.id].kind === `quest`)) && n2.push(`${e3.id}/${t3.id}: vật phẩm thưởng sai`), (t3.give?.khoa || t3.give?.linhThach || !i3.length && !t3.choices?.length) && n2.push(`${e3.id}/${t3.id}: thưởng chỉ dùng vật phẩm trong quầy có ngân sách`), t3.choices && (!Array.isArray(t3.choices) || !t3.choices.length || t3.choices.some((e4) => !ye.some((t4) => le(t4.id) === e4))) && n2.push(`${e3.id}/${t3.id}: sách tự chọn sai`);
      for (let r4 of i3) He(r4.id) && n2.push(`${e3.id}/${t3.id}: "${r4.id}" chỉ có ở Lễ Hội Tháng / Lễ Hội Bảng`), r4.id.startsWith(`cos_`) && (t3.group !== `cosmetic` || !S[r4.id.slice(4)] || r4.qty !== 1) && n2.push(`${e3.id}/${t3.id}: ngoại quan phải qua kiểm sở hữu`), (r4.id === `vanPhapBiTich` || r4.id.startsWith(`biTich_`)) && (t3.group !== `book` || r4.qty !== 1) && n2.push(`${e3.id}/${t3.id}: sách phải qua hạn mức chung`), r4.id === `matTichTrang` && (t3.group !== `pages` || r4.qty > 40) && n2.push(`${e3.id}/${t3.id}: tàn trang phải qua hạn mức chung`), !r4.id.startsWith(`cos_`) && r4.id !== `vanPhapBiTich` && r4.id !== `matTichTrang` && !r4.id.startsWith(`biTich_`) && t3.group !== `material` && n2.push(`${e3.id}/${t3.id}: vật liệu phải có ngân sách`);
    }
    if ((!D(e3.pity, 1, 1e3) || !Array.isArray(e3.pool) || !e3.pool.length || e3.pool.length > 20 || Math.abs(e3.pool.reduce((e4, t3) => e4 + t3.weight, 0) - 100) > 1e-8 || e3.pool.some((e4) => !Number.isFinite(e4.weight) || e4.weight <= 0 || !e4.featured && !D(e4.points, 1, 1e3))) && n2.push(`${e3.id}: tỉ lệ phải đủ100%, bảo hiểm phải hợp lệ`), (!Array.isArray(e3.gridPrices) || e3.gridPrices.length !== 9 || e3.gridPrices.some((e4) => !D(e4, 1, 1e5))) && n2.push(`${e3.id}: cửu cung cần chín mức giá`), (!Array.isArray(e3.milestones) || e3.milestones.length > 10 || e3.milestones.some((t3, n3) => !D(t3.need, 1, 1e5) || !D(t3.points, 0, 30) || n3 > 0 && t3.need <= e3.milestones[n3 - 1].need)) && n2.push(`${e3.id}: mốc phải tăng, thưởng nhỏ có trần`), Array.isArray(e3.milestones) && e3.milestones.some((e4) => e4.reward !== void 0 && (!e4.reward || typeof e4.reward != `object` || Object.keys(e4.reward).some((e5) => e5 !== `items`) || !Array.isArray(e4.reward.items) || e4.reward.items.length > 3 || e4.reward.items.some((e5) => !Object.hasOwn(v, e5.id) || !D(e5.qty, 1, 99) || v[e5.id].kind !== `material` || e5.id === `vanPhapBiTich` || e5.id === `matTichTrang` || e5.id.startsWith(`biTich_`) || e5.id.startsWith(`cos_`)))) && n2.push(`${e3.id}: quà mốc chỉ dùng tối đa ba vật liệu (sách, tàn trang, ngoại quan đi quầy có hạn mức)`), (!Array.isArray(e3.tasks) || e3.tasks.length > 12 || e3.tasks.some((e4) => !nt.includes(e4.key) || !D(e4.need, 1, 1e4) || !D(e4.points, 1, 100))) && n2.push(`${e3.id}: nhiệm vụ ngoài danh sách hoạt động`), (!Array.isArray(e3.communityTargets) || e3.communityTargets.length !== e3.milestones.length || e3.communityTargets.some((t3, n3) => !D(t3, 1, 1e9) || n3 > 0 && t3 <= e3.communityTargets[n3 - 1])) && n2.push(`${e3.id}: mốc đồng tâm phải tăng`), e3.bossTargets !== void 0) {
      if (!Array.isArray(e3.bossTargets) || e3.bossTargets.length > 50 || e3.bossTargets.some((e4) => !Object.hasOwn(x, e4) || !x[e4].boss || x[e4].worldBoss)) n2.push(`${e3.id}: danh sách Yêu Vương sai`);
      else if (e3.kind === `bounty` && e3.bossTargets.length && D(t2.minLevel, 9, 98)) {
        let r4 = xt(e3, t2, Date.UTC(2026, 0, 15));
        for (let i3 = t2.minLevel; i3 <= 98; i3++) if (!mt(r4, i3, r4.from).length) {
          n2.push(`${e3.id}: không có Yêu Vương đủ điều kiện cho cấp ${i3}`);
          break;
        }
      }
    }
    if (e3.packs !== void 0) {
      e3.packs.more !== void 0 && (!Array.isArray(e3.packs.more) || e3.packs.more.length > 5) && n2.push(`${e3.id}: tối đa 5 tầng lễ bao thêm`);
      let t3 = [[`day`, e3.packs.day], [`round`, e3.packs.round], ...(Array.isArray(e3.packs.more) ? e3.packs.more : []).map((e4, t4) => [`tầng ${t4 + 2}`, e4])];
      for (let [r4, i3] of t3) (!i3 || !D(i3.points, 0, 1e6) || !D(i3.tickets, 0, 1e3) || i3.tickets > 0 && ![`draw`, `board`].includes(e3.kind) || !Array.isArray(i3.items) || i3.items.length > 4 || i3.items.some((e4) => !Object.hasOwn(v, e4.id) || !D(e4.qty, 1, 9999)) || (r4.startsWith(`tầng`) ? !D(i3.phieu, 1, 1e5) : i3.phieu !== void 0)) && n2.push(`${e3.id}: lễ bao ${r4} không hợp lệ`);
    }
  }
  for (let e3 of [1, 2, 3, 4]) {
    let r3 = t2.events.filter((t3) => !t3.disabled && t3.slot === e3);
    r3.length > 2 && n2.push(`Khung${e3}: tối đa hai sự kiện`), r3.length && !r3.some(A) && n2.push(`Khung${e3}: cần có một sự kiện cày`), r3.filter(A).length > 1 && n2.push(`Khung${e3}: chỉ một sự kiện cày dùng ngân sách chung`);
  }
  t2.schedule !== void 0 && n2.push(...Vt(t2));
  for (let e3 of E) {
    let r3 = t2.minigames?.[e3];
    (!r3 || !D(r3.seconds, e3 === `memory` ? 120 : 90, e3 === `memory` ? 120 : 90) || !D(r3.minActions, 6, 60) || !Array.isArray(r3.rewardPoints) || r3.rewardPoints.length !== 3 || r3.rewardPoints.some((e4) => !D(e4, 0, 15)) || r3.rewardPoints.reduce((e4, t3) => e4 + t3, 0) > 40) && n2.push(`${e3}: luật trò chơi vượt ngân sách`);
  }
  return n2;
}
var Wt = [[`cuongHoaThach`, `hoPhuThach`, `kinhVan`], [`taiTaoTinh`, `onKiemThach`, `boiLinhDan`], [`kiemTinh`, `kinhVan`, `cuongHoaThach`], [`boiLinhDan`, `onKiemThach`, `taiTaoTinh`]], Gt = { cuongHoaThach: 2, taiTaoTinh: 2, kiemTinh: 3, hoPhuThach: 15, kinhVan: 15, boiLinhDan: 10, onKiemThach: 10 }, Kt = [[`leHoiThuThap`, `exchange`, 1, `Thu Thập Đổi Quà`, `Săn Yêu Vương và khám phá Nhân Hoàng Cổ Lăng, gom lễ vật để đổi quà tự chọn.`], [`leHoiPhucDuyen`, `draw`, 1, `Phúc Duyên Rút Thưởng`, `Tích vé từ hành trình, rút phúc duyên và nhận quà trước khi kỳ hội kết thúc.`], [`leHoiSanVuong`, `bounty`, 2, `Săn Vương Huyền Thưởng`, `Nhận huyền thưởng khi tự mình góp sức hạ Yêu Vương hợp cấp.`], [`leHoiCuuCung`, `grid`, 2, `Cửu Cung Trân Bảo`, `Chọn bảo vật đích, mở chín ô không lặp để tìm món mình mong.`], [`leHoiGhepBao`, `craft`, 3, `Ghép Bảo Vật`, `Gom ba mảnh lễ vật, ghép trọn bảo vật; mảnh dư đổi ba lấy một.`], [`leHoiLinhBan`, `board`, 3, `Linh Bàn Tầm Bảo`, `Gieo bước trên linh bàn, tích quà mỗi vòng và lĩnh bảo vật trong kỳ hội.`], [`leHoiHanhTrinh`, `journey`, 4, `Hành Trình Tuần`, `Chọn việc tu hành phù hợp, hoàn thành mốc để nhận lễ vật.`], [`leHoiDongTam`, `community`, 4, `Đồng Tâm Trấn Yêu`, `Cùng góp công trấn yêu; tự đạt mốc cá nhân rồi lĩnh lễ chung toàn máy chủ.`]], qt = [`hoaDang`, `tuyetDa`, `hoaDang`, `tuyetDa`], I = { hoPhuThach: 15, kinhVan: 15, kiemTinh: 2.25, onKiemThach: 10, boiLinhDan: 10, hongMongTinh: 150, thaiVanCam: 20 }, Jt = [`boiLinhDan`, `onKiemThach`], Yt = [[50, 2, []], [100, 1.85, [[`hongMongTinh`, 2]]], [200, 1.7, [[`hongMongTinh`, 3], [`thaiVanCam`, 20]]], [500, 1.5, [[`hongMongTinh`, 5], [`thaiVanCam`, 40]]]], Xt = (e2, t2, n2) => {
  let r2 = e2 - t2.reduce((e3, [t3, n3]) => e3 + I[t3] * n3, 0);
  return [...t2.map(([e3, t3]) => ({ id: e3, qty: t3 })), ...n2.map((e3) => ({ id: e3, qty: Math.floor(r2 / n2.length / I[e3]) }))];
};
function Zt(e2) {
  let t2 = Wt[e2 - 1].filter((e3) => I[e3] && !Jt.includes(e3)).sort((e3, t3) => I[t3] - I[e3])[0], n2 = Jt, r2 = (e3) => t2 ? [[t2, e3]] : [], [i2, ...a2] = Yt.map(([e3, t3, i3], a3) => ({ points: 0, tickets: 0, items: Xt(e3 * 5 * t3, a3 ? i3 : r2(6), n2), ...a3 ? { phieu: e3 } : {} }));
  return { day: { points: 0, tickets: 0, items: Xt(150, r2(3), [Jt[(e2 - 1) % 2]]) }, round: i2, more: a2 };
}
function Qt(e2) {
  let t2 = _e.filter((t3) => t3.src.by === `event` && t3.src.ev === qt[e2 - 1]);
  return [{ id: `biTich`, cost: 500, give: {}, limit: 1, group: `book`, choices: ye.map((e3) => le(e3.id)) }, { id: `vanPhap`, cost: 1500, give: { items: [{ id: p, qty: 1 }] }, limit: 1, group: `book` }, { id: `matTich`, cost: 150, give: { items: [{ id: xe, qty: 10 }] }, limit: 4, group: `pages` }, ...t2.map((e3, t3) => ({ id: e3.id, cost: Math.max(t3 === 0 ? 500 : 600, e3.src.by === `event` ? e3.src.cost : 800), give: { items: [{ id: _(e3.id), qty: 1 }] }, limit: 1, group: `cosmetic` })), ...Wt[e2 - 1].map((e3) => ({ id: e3, cost: Gt[e3], give: { items: [{ id: e3, qty: 1 }] }, limit: 9999, group: `material` }))];
}
var L = { enabled: true, minLevel: 15, revision: 1, rules: { daily: 100, boss: 60, hoangLang: 60, mini: 40, miniRuns: 3, budgetDays: 7, books: 1, pages: 40, freeMaterialShare: 0.1, pointPrice: 1, drawPrice: 20, drawTenPrice: 180, dayPhieu: 20, dayPoints: 110, roundPhieu: Yt[0][0], roundPoints: 300, premiumPrice: 200, premiumPoints: 220, boardSize: 24, boardLapPoints: 40, boardFeaturedLaps: 5, claimHours: 0 }, minigames: { fish: { seconds: 90, rewardPoints: [15, 15, 10], minActions: 12 }, memory: { seconds: 120, rewardPoints: [15, 15, 10], minActions: 12 }, runner: { seconds: 90, rewardPoints: [15, 15, 10], minActions: 20 } }, events: Kt.map(([e2, t2, n2, r2, i2]) => ({ id: e2, kind: t2, slot: n2, name: r2, desc: i2, art: `art/festival-${t2}`, stageArt: `art/festival-stage-${{ exchange: `craft`, bounty: `grid`, craft: `craft`, draw: `draw`, grid: `grid`, board: `board`, journey: `journey`, community: `board` }[t2]}`, featured: n2 === 2 || n2 === 4 ? `khungTuyetDa` : `khungHoaDang`, offers: Qt(n2), tasks: [{ key: `boss`, need: 2, points: 30 }, { key: `vault`, need: 1, points: 30 }, { key: `tide`, need: 1, points: 30 }, { key: `hoangLang`, need: 1, points: 30 }], packs: Zt(n2), milestones: [{ need: 200, points: 10 }, { need: 400, points: 20 }, { need: 600, points: 30 }], pool: [{ weight: 60, points: 5 }, { weight: 25, points: 10 }, { weight: 10, points: 20 }, { weight: 4, points: 50 }, { weight: 1, featured: true }], pity: 100, gridPrices: [20, 30, 40, 50, 60, 70, 80, 110, 140], communityTargets: [100, 250, 400] })) }, $t = L, en = structuredClone(L), tn = () => en, nn = (e2) => {
  en = structuredClone(e2);
}, rn = [`war`, `worldBoss`, `tide`, `tienMinh`, `thanTuong`, `daoHoa`, `hoangLang`, `siege`, `thiDau`, `tinhVuc`], an = { on: false }, on = { on: false }, sn = { on: true }, R = { min: 1 }, cn = (e2) => Ke(e2) < R.min ? R.min : 0, ln = { currency: `USD` }, un = (e2) => e2 === `war` ? Ie : e2 === `worldBoss` ? Te : e2 === `tide` ? [Le] : e2 === `tienMinh` || e2 === `thanTuong` ? Se[e2].slots : e2 === `daoHoa` ? Oe : e2 === `hoangLang` ? Ye : e2 === `siege` ? Ce : e2 === `tinhVuc` ? Pe : Je, dn = Object.fromEntries(rn.map((e2) => [e2, structuredClone(un(e2))])), fn = (e2) => structuredClone(un(e2)), pn = (e2) => structuredClone(dn[e2]);
function mn(e2, t2) {
  let n2 = structuredClone(t2?.length ? [...t2] : dn[e2]);
  if (e2 === `tide`) {
    Object.assign(Le, n2[0]);
    return;
  }
  let r2 = un(e2);
  r2.splice(0, r2.length, ...n2);
}
function hn(e2) {
  Xe(e2?.lines), an.on = !!e2?.pay, on.on = !!e2?.trade, sn.on = !e2?.marketLtOff, R.min = e2?.ltVip ?? 1, ln.currency = e2?.topupCurrency ?? `USD`, Fe.on = !!e2?.tinhVuc, Fe.tag = e2?.tinhVuc?.tag ?? true, oe(e2?.sectsOff), re.code = e2?.region ?? `global`, g.upTo = e2?.realmOpen ?? 0, ge(e2?.realmDays);
  for (let t2 of rn) mn(t2, e2?.slots?.[t2]);
}
var gn = [`from`, `to`, `open`, `weekly`, `cycle`, `rotate`], _n = /^\d{4}-\d{2}-\d{2}$/, z = (e2) => typeof e2 == `string` && _n.test(e2) && Number.isFinite(Date.parse(`${e2}T00:00:00Z`)) && (/* @__PURE__ */ new Date(`${e2}T00:00:00Z`)).toISOString().slice(0, 10) === e2 && e2 >= `2026-01-01` && e2 <= `2099-12-31`, vn = (e2) => {
  let t2 = (e3) => z(e3) ? e3 : void 0, n2 = t2(e2?.bigUpdate) ?? `2099-01-05`;
  return { bigUpdate: n2, tinhKhu: t2(e2?.tinhKhu) ?? `2026-11-10`, tinhKieu: t2(e2?.tinhKieu) ?? n2 };
};
function yn(e2) {
  let t2 = vn(e2);
  Ae.since = t2.tinhKhu, Me.since = t2.tinhKieu;
}
var bn = (e2) => Object.fromEntries(gn.filter((t2) => e2[t2] !== void 0).map((t2) => [t2, e2[t2]])), B = (e2, t2) => {
  let n2 = { ...e2 };
  for (let e3 of gn) delete n2[e3];
  return { ...n2, ...structuredClone(bn(t2)) };
}, xn = (e2) => Date.parse(`${e2.slice(0, 10)}T00:00:00Z`) / 864e5, Sn = (e2) => (Date.parse(`${e2.to.replace(` `, `T`)}:00Z`) - Date.parse(`${e2.from.replace(` `, `T`)}:00Z`)) / 864e5, Cn = (e2, t2) => `${f(e2.slice(0, 10), t2)}${e2.slice(10)}`, wn = new Set(de.map((e2) => e2.key)), Tn = (e2) => {
  let t2 = /^ruong(.+?)(Top)?$/.exec(e2)?.[1];
  return t2 && wn.has(t2) ? t2 : void 0;
}, En = de.find((e2) => e2.from === o(a).from)?.key, Dn = /^(tichDuyen|leHoiTieu)\d{6}$/;
function On(e2) {
  let t2 = Tn(e2);
  return n.has(e2) || t2 && t2 === En ? `shift` : ce.has(e2) ? `rot` : m.has(e2) || Dn.test(e2) || t2 && !ae.has(t2) ? `dodge` : null;
}
function kn(e2, t2) {
  let n2 = On(e2.id);
  if (!n2 || t2 === `2099-01-05`) return;
  if (n2 === `rot`) return e2.weekly && e2.rotate ? { weekly: e2.weekly, rotate: { ...e2.rotate, from: h(t2) } } : void 0;
  if (!e2.from || !e2.to) return;
  if (n2 === `shift`) {
    let n3 = xn(t2) - xn(a);
    return { from: Cn(e2.from, n3), to: Cn(e2.to, n3) };
  }
  let r2 = l(e2.from, e2.to, o(t2));
  return /^\d{6}$/.test(Tn(e2.id) ?? ``) && Sn(r2) < 8.9 ? null : r2;
}
function An(e2, t2, n2) {
  let r2 = vn(t2?.marks).bigUpdate, i2 = new Set(Array.isArray(t2?.off) ? t2.off : []), a2 = t2?.win && typeof t2.win == `object` ? t2.win : {};
  return e2.map((e3) => {
    let t3 = Object.hasOwn(a2, e3.id) ? a2[e3.id] : void 0, o2 = t3 || n2.has(e3.id) ? void 0 : kn(e3, r2), s2 = t3 ? B(e3, t3) : o2 ? B(e3, o2) : e3;
    return i2.has(e3.id) || o2 === null ? { ...s2, off: true } : s2;
  });
}
var V = (e2, t2, n2) => Number.isInteger(e2) && e2 >= t2 && e2 <= n2, jn = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;
function Mn(e2, t2) {
  let n2 = [];
  if (e2.open !== void 0) {
    let r2 = e2.open;
    (!r2 || !V(r2.from, 1, 365) || !V(r2.to, r2.from, 365) || r2.at !== void 0 && !/^([01]\d|2[0-3]):[0-5]\d$/.test(r2.at)) && n2.push(`${t2}: open = { from, to } là ngày thứ 1–365 kể từ khai mở (from ≤ to), at dạng "HH:mm"`), (e2.from !== void 0 || e2.to !== void 0 || e2.weekly !== void 0 || e2.cycle !== void 0) && n2.push(`${t2}: sự kiện theo ngày khai mở không có from / to / weekly / cycle`);
  } else if (e2.weekly !== void 0) {
    e2.kind === `exchange` && n2.push(`${t2}: sự kiện đổi quà cần lịch cố định hoặc ngày khai mở để thu hồi vật liệu; không dùng lịch tuần`), !Array.isArray(e2.weekly) || !e2.weekly.length || !e2.weekly.every((e3) => V(e3, 0, 6)) || new Set(e2.weekly).size !== e2.weekly.length ? n2.push(`${t2}: weekly là các ngày 0–6 không trùng`) : (e2.kind === `rank` || e2.kind === `task`) && e2.weekly.length === 7 && !e2.rotate && n2.push(`${t2}: đua / nhiệm vụ theo tuần phải có ít nhất một ngày nghỉ để chốt`), (e2.from !== void 0 || e2.to !== void 0) && n2.push(`${t2}: sự kiện hằng tuần không có from / to`);
    let r2 = e2.rotate;
    r2 !== void 0 && (!r2 || !V(r2.every, 1, 52) || !V(r2.at, 0, r2.every - 1) || !V(r2.span ?? 1, 1, r2.every - r2.at) || !/^\d{4}-\d{2}-\d{2}$/.test(r2.from ?? ``) || (/* @__PURE__ */ new Date(`${r2.from}T00:00:00Z`)).getUTCDay() !== 1 || e2.cycle !== void 0) && n2.push(`${t2}: rotate = { every: 1–52 tuần, at < every, span ≤ every − at, from: thứ 2 YYYY-MM-DD }, không đi cùng cycle`);
    let i2 = e2.cycle;
    i2 !== void 0 && (!i2 || !V(i2.n, 2, 8) || !Array.isArray(i2.at) || !i2.at.length || !i2.at.every((e3) => V(e3, 0, i2.n - 1)) || new Set(i2.at).size !== i2.at.length) && n2.push(`${t2}: cycle = { n: 2–8 tuần, at: các tuần 0…n−1 không trùng }`);
  } else e2.cycle === void 0 ? !jn.test(e2.from ?? ``) || !jn.test(e2.to ?? ``) ? n2.push(`${t2}: from / to dạng "YYYY-MM-DD HH:mm" (giờ VN)`) : e2.from >= e2.to && n2.push(`${t2}: from phải trước to`) : n2.push(`${t2}: cycle chỉ đi kèm lịch hằng tuần (weekly)`);
  return n2;
}
var Nn = 120, Pn = { bigUpdate: `Ngày ra big update`, tinhKhu: `Ngày mở Tinh Khư`, tinhKieu: `Ngày mở Tinh Kiều` }, H = (e2) => !e2.open && !e2.weekly && !!e2.from && !!e2.to, U = (e2) => [qe(e2.from), qe(e2.to) + 59999], Fn = (e2, t2) => e2[0] <= t2[1] && t2[0] <= e2[1];
function In(e2, t2, n2) {
  let r2 = `Lịch ${e2}`;
  if (!n2) return [`${r2}: không có sự kiện này`];
  if (!t2 || typeof t2 != `object` || Array.isArray(t2)) return [`${r2}: khung không hợp lệ`];
  let i2 = B(n2, t2), a2 = Mn(i2, r2), o2 = (e3) => e3.open ? `open` : e3.weekly ? `weekly` : `fixed`;
  !a2.length && (n2.kind === `topup` || n2.kind === `spend`) && o2(i2) !== o2(n2) && a2.push(`${r2}: dịp nạp / tiêu giữ kiểu lịch của nó (${o2(n2) === `open` ? `theo ngày khai mở` : o2(n2) === `weekly` ? `hằng tuần` : `cố định từ – đến`}) — chỉ đổi ngày`), !a2.length && [i2.from, i2.to, i2.rotate?.from].some((e3) => e3 !== void 0 && !(z(e3.slice(0, 10)) && Number(e3.slice(11, 13) || 0) < 24 && Number(e3.slice(14, 16) || 0) < 60)) && a2.push(`${r2}: ngày giờ phải có thật, trong 2026–2099`), !a2.length && H(i2) && Sn({ from: i2.from, to: i2.to }) > Nn && a2.push(`${r2}: khung cố định dài tối đa ${Nn} ngày — kiểm lại năm`);
  let s2 = /^leHoi(Bang|Tieu)(\d{4})(\d{2})$/.exec(e2);
  return !a2.length && s2 && !(H(i2) && i2.from.slice(0, 7) === `${s2[2]}-${s2[3]}` && i2.to.slice(0, 7) === `${s2[2]}-${s2[3]}`) && a2.push(`${r2}: dòng của tháng ${s2[3]}/${s2[2]} — khung cố định nằm trong đúng tháng đó`), !a2.length && JSON.stringify(we(i2)) !== JSON.stringify(i2) && a2.push(`${r2}: dòng cũ có quà món chỉ hoạt động chủ phát (Hộ Phù, Hỗn Nguyên, Thần Thú Ấn…) — dời sang ngày mới thì tạo sự kiện mới ở Sự kiện & cửa hàng`), a2;
}
function Ln(e2, t2) {
  if (e2 === void 0) return { value: void 0, dropped: [] };
  if (!e2 || typeof e2 != `object`) return { value: void 0, dropped: [`lịch: không hợp lệ`] };
  let n2 = new Map(t2.map((e3) => [e3.id, e3])), r2 = [], i2 = {};
  for (let [t3, n3] of Object.entries(e2.marks && typeof e2.marks == `object` ? e2.marks : {})) Object.hasOwn(Pn, t3) && z(n3) ? (i2.marks ??= {})[t3] = n3 : r2.push(`lịch: mốc ${t3}`);
  for (let t3 of new Set(Array.isArray(e2.off) ? e2.off : [])) n2.has(t3) ? (i2.off ??= []).push(t3) : r2.push(`lịch: tắt ${t3}`);
  for (let [t3, a2] of Object.entries(e2.win && typeof e2.win == `object` ? e2.win : {})) In(t3, a2, n2.get(t3)).length ? r2.push(`lịch: khung ${t3}`) : (i2.win ??= {})[t3] = bn(a2);
  return { value: i2, dropped: r2 };
}
function Rn(e2, t2) {
  if (e2 === void 0) return [];
  if (!e2 || typeof e2 != `object` || Array.isArray(e2) || Object.keys(e2).some((e3) => ![`marks`, `off`, `win`].includes(e3))) return [`Lịch: chỉ có marks / off / win`];
  let n2 = [], r2 = new Map(t2.map((e3) => [e3.id, e3]));
  if (e2.marks !== void 0) {
    if (!e2.marks || typeof e2.marks != `object`) n2.push(`Lịch: mốc không hợp lệ`);
    else for (let [t3, r3] of Object.entries(e2.marks)) Object.hasOwn(Pn, t3) ? z(r3) || n2.push(`${Pn[t3]}: ngày thật dạng YYYY-MM-DD trong 2026–2099`) : n2.push(`Lịch: không có mốc "${t3}"`);
  }
  if (e2.off !== void 0 && (!Array.isArray(e2.off) || e2.off.length > 500 || new Set(e2.off).size !== e2.off.length)) n2.push(`Lịch: danh sách tắt là các id không trùng`);
  else for (let t3 of e2.off ?? []) r2.has(t3) || n2.push(`Lịch: tắt "${t3}" — không có sự kiện này`);
  if (e2.win !== void 0 && (!e2.win || typeof e2.win != `object` || Array.isArray(e2.win))) n2.push(`Lịch: khung không hợp lệ`);
  else for (let [t3, i2] of Object.entries(e2.win ?? {})) n2.push(...In(t3, i2, r2.get(t3)));
  return n2;
}
function zn(e2) {
  let t2 = [], n2 = e2.filter((e3) => !e3.off && H(e3) && me(e3)), r2 = new Map(e2.map((e3) => [e3.id, e3])), i2 = (e3) => `${e3.id} (${e3.from} → ${e3.to}${On(e3.id) === `shift` ? `, đợt ra mắt theo ngày ra bản` : ``})`;
  for (let e3 of [`topup`, `spend`]) {
    let r3 = n2.filter((t3) => t3.kind === e3);
    r3.forEach((n3, a3) => {
      for (let o2 of r3.slice(a3 + 1)) Fn(U(n3), U(o2)) && t2.push(`${i2(n3)} chồng ${i2(o2)} — mỗi lúc một thang ${e3 === `topup` ? `Tích Duyên` : `Tiêu Tiên Ngọc`} (hoàn cộng dồn); dời / tắt một dòng hoặc chọn ngày ra bản khác`);
    });
  }
  let a2 = e2.filter((e3) => e3.count === `evChest` && e3.kind === `task`);
  for (let n3 of a2) {
    let o2 = r2.get(`${n3.id}Top`), s2 = `Vạn Bảo Rương ${n3.id}`;
    if (o2 && (!!o2.off != !!n3.off || o2.from !== n3.from || o2.to !== n3.to) && t2.push(`${s2}: mốc và bảng ${o2.id} phải cùng khung, cùng bật / tắt`), n3.off || !H(n3) || !me(n3)) continue;
    Sn({ from: n3.from, to: n3.to }) < 8.9 && t2.push(`${s2}: dịp dưới 9 ngày — trần ngày 3 rương nên mua hết cần ≥ 8 ngày; chọn khung / ngày ra bản khác`);
    for (let e3 of a2) !e3.off && H(e3) && me(e3) && e3.id > n3.id && Fn(U(e3), U(n3)) && t2.push(`${i2(n3)} chồng ${i2(e3)} — mỗi lúc một dòng rương (một điểm Vạn Bảo cho cả mốc lẫn bảng)`);
    let c2 = de.find((e3) => e3.key === Tn(n3.id));
    c2 && be(c2) && !e2.some((e3) => !e3.off && /^leHoiBang\d{6}$/.test(e3.id) && H(e3) && Fn(U(n3), U(e3))) && t2.push(`${s2}: mô tả hứa cộng điểm Lễ Hội Bảng của tháng mà không còn Lễ Hội Bảng nào đang chạy trong dịp — giữ / bật bảng của tháng đó, hoặc tắt / dời dịp rương`);
  }
  return t2;
}
function Bn(e2, t2, n2) {
  let r2 = Rn(e2, t2);
  return r2.length ? r2 : zn(n2());
}
function Vn(e2, t2, n2) {
  let r2 = [], i2 = new Map(e2.map((e3) => [e3.id, e3]));
  for (let e3 of t2) {
    let t3 = i2.get(e3.id);
    if (!t3) continue;
    let a2 = (e4) => e4.off ? { ...e4, off: void 0 } : e4, o2 = Re(a2(t3), n2), s2 = Re(a2(e3), n2);
    o2.live && s2.from !== o2.from && r2.push(`${e3.id}: đang mở — giữ nguyên giờ mở của đợt đang chạy (chỉ đổi giờ đóng hoặc tắt); sự kiện theo tuần / xoay vòng đổi giờ mở giữa đợt thì tiến độ đợt về 0, mốc nhận lại được`), t3.kind === `rank` && !t3.weekly && !o2.live && o2.to < n2 && s2.to > n2 && r2.push(`${e3.id}: bảng đua đã đóng — đã / sắp chốt một lần, mở lại không chốt nữa; tạo sự kiện mới (id mới) nếu muốn đua lại`);
  }
  return r2;
}
var Hn = structuredClone(Ee), W = structuredClone(u), G = structuredClone(t), K = (e2) => Object.fromEntries(Object.entries(G).map(([t2, n2]) => [t2, e2.funds && Object.hasOwn(e2.funds, t2) && Array.isArray(e2.funds[t2]) ? e2.funds[t2] : n2.tiers])), Un = new Set(W.map((e2) => e2.id));
function Wn(e2, t2, n2) {
  e2.splice(0, e2.length, ...structuredClone(n2));
  for (let e3 of Object.keys(t2)) delete t2[e3];
  for (let n3 of e2) t2[n3.id] = n3;
}
var q = (e2) => fe(e2) || e2?.count === `evChest` || n.has(e2?.id) || m.has(e2?.id) || /^tichDuyen\d{6}$/.test(e2?.id ?? ``), J = (e2) => !!e2?.chest;
function Y(e2) {
  let t2 = (e3, t3, n3, r2 = () => false) => {
    if (!e3) return t3;
    let i2 = Array.isArray(n3) ? n3 : [], a2 = /* @__PURE__ */ new Map(), o2 = new Set(t3.map((e4) => e4.id));
    for (let t4 of e3) a2.set(t4?.id, [...a2.get(t4?.id) ?? [], t4]);
    return [...t3.flatMap((e4) => !r2(e4) && a2.has(e4.id) ? a2.get(e4.id) : i2.includes(e4.id) ? [] : [e4]), ...e3.filter((e4) => !o2.has(e4?.id))];
  }, n2 = (e3) => /Pk\d$/.test(e3?.id ?? ``) && !Un.has(e3.id);
  return { events: t2(e2.events?.filter((e3) => !q(e3)), Hn, e2.eventsOff, q), shop: t2(e2.shop?.filter((e3) => !J(e3) && !n2(e3)), W, e2.shopOff, J) };
}
var Gn = (e2, t2) => e2.filter((e3) => !t2.some((t3) => t3?.id === e3.id)).map((e3) => e3.id), Kn = (e2, t2) => {
  let n2 = new Map(t2.map((e3) => [e3.id, JSON.stringify(e3)]));
  return e2.filter((e3) => n2.get(e3?.id) !== JSON.stringify(e3));
}, X = (e2) => An(Y(e2).events, e2.sched, new Set((e2.events ?? []).filter((e3) => e3 && !q(e3)).map((e3) => e3.id))), qn = (e2, t2, n2) => {
  let r2 = Bn(e2.sched, Y(e2).events, () => X(e2));
  return r2.length ? r2 : Vn(t2, X(e2), n2);
};
function Jn(e2) {
  let { shop: n2 } = Y(e2);
  yn(e2.sched?.marks), Wn(Ee, ke, X(e2)), Wn(u, ne, n2);
  for (let [n3, r2] of Object.entries(K(e2))) t[n3] = { metric: G[n3].metric, tiers: structuredClone(r2) };
  `open` in e2 && se(e2.open), `cfg` in e2 && hn(e2.cfg), e2.tz !== void 0 && ve(e2.tz), nn(e2.festival ?? L);
}
var Yn = [`boost`, `login`, `topup`, `spend`, `exchange`, `task`, `rank`], Xn = /^[A-Za-z0-9_]{2,32}$/, Zn = (e2, t2) => typeof e2 == `string` && e2.trim().length > 0 && e2.length <= t2, Qn = 9999, $n = 1e5, er = 5e7, tr = /* @__PURE__ */ new Set([...Object.values(v).filter((e2) => typeof e2.box?.set == `string`).map((e2) => e2.id), ...Object.values(Ne).filter((e2) => e2.offers.some((e3) => typeof v[e3.id]?.box?.set == `string`)).map((e2) => e2.token)]);
function Z(e2, t2, n2 = false) {
  if (!e2 || typeof e2 != `object`) return [`${t2}: thiếu phần quà`];
  let r2 = e2, i2 = [];
  if (r2.items !== void 0 && (!Array.isArray(r2.items) || r2.items.length > 10)) return [`${t2}: items tối đa 10 dòng`];
  for (let e3 of r2.items ?? []) {
    let n3 = typeof e3?.id == `string` && Object.hasOwn(v, e3.id) ? v[e3.id] : void 0;
    n3 ? e3.id === `vanThuLenh` ? i2.push(`${t2}: Vạn Thú Lệnh chỉ kiếm từ nhiệm vụ với thú theo hầu`) : n3.stack <= 1 || n3.kind === `quest` ? i2.push(`${t2}: "${e3.id}" không cộng dồn được hoặc là đồ nhiệm vụ`) : tr.has(e3.id) ? i2.push(`${t2}: "${e3.id}" là hạp bộ PK / ấn đổi hạp — chỉ có ở hoạt động và quầy của nó`) : He(e3.id) && i2.push(`${t2}: "${e3.id}" chỉ có ở Lễ Hội Tháng / Lễ Hội Bảng`) : i2.push(`${t2}: không có vật phẩm "${e3?.id}"`), V(e3?.qty, 1, Qn) || i2.push(`${t2}: số lượng "${e3?.id}" phải 1–${Qn}`);
  }
  return r2.khoa !== void 0 && !V(r2.khoa, 1, $n) && i2.push(`${t2}: ngọc khoá 1–${$n}`), r2.linhThach !== void 0 && !V(r2.linhThach, 1, er) && i2.push(`${t2}: linh thạch 1–${er}`), !n2 && !r2.items?.length && !r2.khoa && !r2.linhThach && i2.push(`${t2}: phần quà rỗng`), i2;
}
function nr(e2) {
  let t2 = `Sự kiện ${e2?.id ?? `?`}`, n2 = [];
  if (!e2 || typeof e2 != `object`) return [`Sự kiện không hợp lệ`];
  if (Xn.test(e2.id ?? ``) || n2.push(`${t2}: id 2–32 ký tự chữ / số / _`), Yn.includes(e2.kind) || n2.push(`${t2}: loại phải là ${Yn.join(` / `)}`), Zn(e2.name, 60) || n2.push(`${t2}: tên 1–60 ký tự`), Zn(e2.desc, 400) || n2.push(`${t2}: mô tả 1–400 ký tự`), e2.art !== void 0 && (typeof e2.art != `string` || !/^art\/[a-z0-9/_-]{1,60}$/.test(e2.art)) && n2.push(`${t2}: tranh không đúng dạng khoá (vd art/ev-hoadang)`), e2.regions !== void 0 && (!Array.isArray(e2.regions) || !e2.regions.length || !e2.regions.every((e3) => te.includes(e3))) && n2.push(`${t2}: regions là danh sách vùng ${te.join(` / `)} (vắng = mọi vùng)`), n2.push(...Mn(e2, t2)), e2.off !== void 0 && n2.push(`${t2}: bật / tắt sự kiện ở trang Lịch sự kiện, không ghi \`off\` trong dòng`), e2.kind === `boost`) {
    let r2 = e2.mult;
    (!r2 || r2.tuVi === void 0 && r2.linhThach === void 0 && r2.drop === void 0) && n2.push(`${t2}: boost cần hệ số tuVi / linhThach / drop`);
    for (let e3 of [r2?.tuVi, r2?.linhThach, r2?.drop]) e3 !== void 0 && !(typeof e3 == `number` && e3 > 1 && e3 <= 2) && n2.push(`${t2}: hệ số nhân trong (1, 2] — nhiều sự kiện chồng nhau cũng không vượt ×2 (boostOf)`);
  }
  let i2 = (e3, r2) => {
    if (!Array.isArray(e3) || !e3.length || e3.length > 31) {
      n2.push(`${t2}: cần 1–31 ${r2}`);
      return;
    }
    e3.forEach((i3, a2) => {
      (!V(i3?.need, 1, 1e9) || a2 > 0 && i3.need <= e3[a2 - 1].need) && n2.push(`${t2}: ${r2} ${a2 + 1} phải là số nguyên dương, tăng dần`), n2.push(...Z(i3?.reward, `${t2} ${r2} ${a2 + 1}`));
    });
  };
  if ((e2.kind === `login` || e2.kind === `topup` || e2.kind === `spend` || e2.kind === `task`) && i2(e2.tiers, `mốc quà`), e2.kind === `task` && e2.premium !== void 0 && i2(e2.premium, `mốc Tôn Quý`), (e2.kind === `task` || e2.kind === `rank` && !e2.rank?.by) && !pe.includes(e2.count) && n2.push(`${t2}: count phải là ${pe.join(` / `)}`), e2.kind === `rank`) {
    let r2 = e2.rank;
    (!r2 || !V(r2.min, 1, 1e12)) && n2.push(`${t2}: rank cần min ≥ 1`), r2?.by !== void 0 && (!De.includes(r2.by) || e2.count !== void 0) && n2.push(`${t2}: rank.by phải là ${De.join(` / `)} (và không kèm count)`), !Array.isArray(r2?.top) || !r2.top.length || r2.top.length > 31 ? n2.push(`${t2}: rank cần 1–31 nhóm hạng`) : r2.top.forEach((e3, i3) => {
      (!V(e3?.upTo, 1, 1e3) || i3 > 0 && e3.upTo <= r2.top[i3 - 1].upTo) && n2.push(`${t2}: nhóm hạng ${i3 + 1}: upTo 1–1000, tăng dần`), n2.push(...Z(e3?.reward, `${t2} nhóm hạng ${i3 + 1}`));
    });
  }
  if (e2.kind === `exchange` || e2.exchange !== void 0) {
    let i3 = e2.exchange;
    i3 ? (Object.hasOwn(v, i3.token) ? e2.id === `vanThuThanThu` && e2.kind === `task` ? ((i3.token !== `vanThuLenh` || v[i3.token].event || !v[i3.token].noTrade || i3.chance !== 0 || !Array.isArray(i3.boss) || i3.boss.length !== 2 || i3.boss.some((e3) => e3 !== 0)) && n2.push(`${t2}: Vạn Thú Lệnh vĩnh viễn, chỉ kiếm từ nhiệm vụ`), (!Array.isArray(i3.offers) || i3.offers.length !== r.length || i3.offers.some((e3, t3) => {
      let n3 = r[t3];
      return !e3 || e3.cost !== n3.cost || e3.limit !== n3.limit || e3.give?.items?.length !== 1 || e3.give.items[0]?.id !== n3.id || e3.give.items[0]?.qty !== n3.qty || e3.give.khoa !== void 0 || e3.give.linhThach !== void 0;
    })) && n2.push(`${t2}: quầy Vạn Thú dùng đúng bảng giá/lượt đã cân bằng`)) : v[i3.token].event !== e2.id && n2.push(`${t2}: vật liệu phải thuộc riêng sự kiện này để tự thu hồi khi hết hạn`) : n2.push(`${t2}: không có vật phẩm sự kiện "${i3.token}"`), typeof i3.chance == `number` && i3.chance >= (e2.id === `vanThuThanThu` ? 0 : Number.MIN_VALUE) && i3.chance <= 1 || n2.push(`${t2}: tỉ lệ rơi không hợp lệ`), (!Array.isArray(i3.boss) || i3.boss.length !== 2 || !V(i3.boss[0], 0, 999) || !V(i3.boss[1], i3.boss[0], 999)) && n2.push(`${t2}: Yêu Vương rơi [ít nhất, nhiều nhất]`), !Array.isArray(i3.offers) || !i3.offers.length || i3.offers.length > 31 ? n2.push(`${t2}: cần 1–31 mục đổi`) : i3.offers.forEach((e3, r2) => {
      (!V(e3?.cost, 1, 1e6) || !V(e3?.limit, 1, 9999)) && n2.push(`${t2} mục đổi ${r2 + 1}: giá và lượt là số nguyên dương`), n2.push(...Z(e3?.give, `${t2} mục đổi ${r2 + 1}`));
    })) : n2.push(`${t2}: thiếu bảng đổi`);
  }
  return n2.length || (JSON.stringify(we(e2)) !== JSON.stringify(e2) && n2.push(`${t2}: quà miễn phí / mục đổi có món chỉ hoạt động chủ phát (Hộ Phù, Hỗn Nguyên, Thần Thú Ấn…) hoặc món trả phí (Thải Vân Cẩm) — bỏ món đó; bảng gốc quy ra ngọc khoá`), [...e2.tiers ?? [], ...e2.premium ?? []].some((e3) => (e3.reward.items ?? []).some((e4) => e4.id === `hopTienKhi` && e4.qty > 2)) && n2.push(`${t2}: mỗi mốc tối đa 2 Tiên Khí Hạp (\`capTien\`)`)), n2;
}
var rr = ie.map((e2) => e2.id);
function Q(e2, t2, n2, r2 = K({})) {
  let i2 = `Mục ${e2?.id ?? `?`}`, a2 = [];
  if (!e2 || typeof e2 != `object`) return [`Mục cửa hàng không hợp lệ`];
  Xn.test(e2.id ?? ``) || a2.push(`${i2}: id 2–32 ký tự chữ / số / _`), rr.includes(e2.tab) || a2.push(`${i2}: thẻ phải là ${rr.join(` / `)}`), e2.give?.items?.length === 1 && e2.give.items[0].id in d && a2.push(`${i2}: hạp trang bị không bán lẻ — chỉ đi trong gói nhiều món / quà`), e2.name !== void 0 && !Zn(e2.name, 60) && a2.push(`${i2}: tên tối đa 60 ký tự`), V(e2.price, 1, 1e6) || a2.push(`${i2}: giá là số nguyên dương`), (!Array.isArray(e2.pay) || !e2.pay.length || !e2.pay.every((e3) => e3 === `ngoc` || e3 === `khoa` || e3 === `phieu`) || new Set(e2.pay).size !== e2.pay.length || e2.pay.includes(`phieu`) && e2.pay.length > 1) && a2.push(`${i2}: trả bằng ngoc / khoa, hoặc chỉ phieu`), (!e2.limit || ![`day`, `week`, `ever`].includes(e2.limit.per) || !V(e2.limit.n, 1, 9999)) && a2.push(`${i2}: giới hạn { per: day / week / ever, n ≥ 1 }`), e2.stock !== void 0 && ((![`day`, `week`].includes(e2.stock.per) || !V(e2.stock.n, 1, 1e6)) && a2.push(`${i2}: kho chung { per: day / week, n ≥ 1 }`), (e2.pay?.length !== 1 || e2.pay[0] !== `ngoc`) && a2.push(`${i2}: hàng hữu hạn chỉ bán bằng Tiên Ngọc thường`)), e2.event !== void 0 && !t2.some((t3) => t3.id === e2.event) && a2.push(`${i2}: không có sự kiện "${e2.event}"`), e2.pass !== void 0 && !t2.some((t3) => t3.id === e2.pass && t3.kind === `task` && t3.premium?.length) && a2.push(`${i2}: pass phải trỏ tới sự kiện task có hàng Tôn Quý`);
  let o2 = !!t2.find((t3) => t3.id === e2.pass)?.rotate;
  if (e2.pass !== void 0 && (o2 ? e2.limit?.per !== `week` || e2.limit.n !== 1 || e2.passLv !== void 0 : e2.limit?.per !== `ever` || e2.limit.n !== 1) && a2.push(`${i2}: Lệnh Bài chỉ mua một lần (limit ever 1; Lệnh Bài xoay vòng: week 1, không Thăng Mốc kèm)`), e2.vip !== void 0 && !V(e2.vip, 1, 20) && a2.push(`${i2}: VIP 1–20`), e2.was !== void 0 && !(V(e2.was, 1, 1e6) && e2.was > e2.price) && a2.push(`${i2}: giá gạch phải cao hơn giá bán`), e2.fund !== void 0 && (e2.limit?.per !== `ever` || e2.limit.n !== 1) && a2.push(`${i2}: quỹ chỉ mua một lần (limit ever 1)`), e2.fund !== void 0 && !Ve(e2.id)) a2.push(`${i2}: quỹ phải có bảng mốc FUNDS cùng id`);
  else if (e2.fund !== void 0) {
    let t3 = T(e2.id, r2[e2.id]) / ze(e2.price);
    (e2.pay?.length !== 1 || e2.pay[0] !== `phieu`) && a2.push(`${i2}: quỹ chỉ trả Kim Phiếu`), (e2.give?.items?.length || e2.give?.khoa || e2.give?.linhThach) && a2.push(`${i2}: quỹ không trao đồ lúc mua — quà nằm ở mốc FUNDS (give khác rỗng làm hoàn vượt dải)`), t3 >= C[0] && t3 <= C[1] || a2.push(`${i2}: quỹ hoàn ${t3.toFixed(1)}× giá — phải trong ${C[0]}–${C[1]}×`);
  }
  e2.ramp !== void 0 && (e2.ramp !== true && !V(e2.ramp, 2, Ge.length) || e2.limit?.per === `ever` || e2.unlimited || e2.stock || e2.event || e2.vip || e2.pass || e2.fund || e2.bt !== void 0) && a2.push(`${i2}: giá tăng dần chỉ cho mục ngày / tuần thường (không trọn đời, không trần, kho chung, sự kiện, Tiên Duyên)`), e2.bt !== void 0 && (!V(e2.bt, 1, 30) || e2.limit?.per !== `ever` || e2.limit.n !== 1) && a2.push(`${i2}: Lễ Bao Đột Phá: bt = cảnh giới ≥ 1, limit ever 1`);
  let c2 = ne[e2.id];
  for (let t3 of [`offer`, `seg`, `tier`, `bt`, `gv`, `pass`, `passLv`, `fund`, `back`]) c2 && c2[t3] !== void 0 && e2[t3] !== c2[t3] && a2.push(`${i2}: không đổi / bỏ cờ ${t3} của mục gốc`);
  return e2.offer !== void 0 && (!s.includes(e2.offer) || e2.pay?.length !== 1 || e2.pay[0] !== (e2.tier === 5 ? `phieu` : `ngoc`) || !e2.was || e2.ramp || e2.stock || e2.unlimited) && a2.push(`${i2}: Tiên Thương: offer hợp lệ, chỉ ngọc thường (tầng 5: chỉ Kim Phiếu), có was, không ramp / stock / unlimited`), e2.seg !== void 0 && (e2.offer === void 0 || e2.seg !== 0 && e2.seg !== 2 || n2.some((t3) => t3 !== e2 && t3?.offer === e2.offer && t3.seg === e2.seg)) && a2.push(`${i2}: seg (0 / 2) chỉ cho gói Tiên Thương, mỗi loại một gói mỗi nhóm`), e2.firstOf !== void 0 && (e2.firstOf === e2.id || !n2.some((t3) => t3?.id === e2.firstOf) || e2.limit?.per !== `ever` || e2.limit.n !== 1 || e2.was === void 0) && a2.push(`${i2}: ưu đãi lần đầu: firstOf = id một mục khác, limit ever 1, có giá gạch`), e2.passLv !== void 0 && !V(e2.passLv, 1, 30) && a2.push(`${i2}: Thăng Mốc: passLv 1–30 mốc mỗi lần mua`), a2.push(...Z(e2.give, i2, e2.fund === true || e2.ltHour === true || e2.passLv !== void 0)), a2;
}
function ir(e2, t2 = u) {
  if (!e2 || typeof e2 != `object` || Array.isArray(e2)) return [`funds: bảng mốc quỹ phải là { id quỹ: [mốc] }`];
  let n2 = [];
  for (let [r2, i2] of Object.entries(e2)) {
    let e3 = `Quỹ ${r2}`;
    if (!Object.hasOwn(G, r2)) {
      n2.push(`${e3}: không có quỹ này trong code — chỉ sửa mốc của quỹ đang có`);
      continue;
    }
    if (!Array.isArray(i2) || !i2.length || i2.length > 31) {
      n2.push(`${e3}: 1–31 mốc`);
      continue;
    }
    let a2 = new Set(G[r2].tiers.flatMap((e4) => (e4.reward.items ?? []).map((e5) => e5.id)));
    i2.forEach((t3, r3) => {
      !t3 || typeof t3 != `object` || !V(t3.need, 1, 1e7) ? n2.push(`${e3} mốc ${r3 + 1}: cần là số nguyên dương`) : r3 && !(t3.need > i2[r3 - 1]?.need) && n2.push(`${e3} mốc ${r3 + 1}: mốc phải tăng dần`);
      let o3 = Z(t3?.reward, `${e3} mốc ${r3 + 1}`);
      if (n2.push(...o3), !o3.length) for (let i3 of t3.reward.items ?? []) !a2.has(i3.id) && !Number.isFinite(Ue(i3.id)) && n2.push(`${e3} mốc ${r3 + 1}: "${i3.id}" không bán lẻ ở Trân Bảo Các — quỹ chỉ trả món có giá lẻ thật (BALANCE §4.240)`);
    });
    let o2 = (t2.find((e4) => e4?.id === r2) ?? W.find((e4) => e4.id === r2))?.price;
    if (!n2.length && o2) {
      let t3 = T(r2, i2) / ze(o2);
      t3 >= C[0] && t3 <= C[1] || n2.push(`${e3}: hoàn ${t3.toFixed(1)}× giá — phải trong ${C[0]}–${C[1]}× (kể cả khi mục quỹ đã gỡ khỏi kệ)`);
    }
  }
  return n2;
}
function ar(e2) {
  let n2 = [], r2 = K(e2);
  for (let [e3, i2] of Object.entries(t)) {
    let t2 = r2[e3] ?? [];
    t2.length < i2.tiers.length || i2.tiers.some((e4, n3) => e4.need !== t2[n3]?.need) ? n2.push(`Quỹ ${e3}: người đã mua giữ mốc theo thứ tự — chỉ đổi quà hoặc nối mốc vào cuối (giữ đủ mốc cũ, đúng "cần")`) : i2.tiers.forEach((r3, i3) => {
      T(e3, [t2[i3]]) < T(e3, [r3]) && n2.push(`Quỹ ${e3} mốc ${i3 + 1}: không giảm quà mốc đang chạy (người mua đã trả theo trị giá đang hiện) — chỉ giữ hoặc tăng`);
    });
  }
  return n2;
}
function or(e2, t2, n2) {
  let r2 = [];
  for (let i2 of t2) {
    let t3 = e2.find((e3) => e3.id === i2.id);
    if (!t3 || !Re(t3, n2).live) continue;
    for (let e3 of [`tiers`, `premium`]) {
      let n3 = t3[e3] ?? [], a3 = i2[e3] ?? [];
      (a3.length < n3.length || n3.some((e4, t4) => e4.need !== a3[t4].need)) && r2.push(`${i2.id}: đang mở — ${e3} chỉ được đổi quà hoặc nối mốc vào cuối (giữ đủ mốc cũ, đúng thứ tự, đúng "cần")`);
    }
    let a2 = t3.exchange?.offers ?? [], o2 = i2.exchange?.offers ?? [], s2 = (e3) => (e3.items ?? []).map((e4) => e4.id).join();
    (o2.length < a2.length || a2.some((e3, t4) => s2(e3.give) !== s2(o2[t4].give))) && r2.push(`${i2.id}: đang mở — mục đổi chỉ được đổi giá / lượt hoặc nối vào cuối (giữ đủ mục cũ, đúng thứ tự, đúng món)`);
  }
  return r2;
}
function sr(e2) {
  let t2 = [`events`, `shop`].filter((t3) => e2[t3] !== void 0 && !Array.isArray(e2[t3]));
  t2.length && (e2 = { ...e2, ...Object.fromEntries(t2.map((e3) => [e3, void 0])) });
  let n2 = Ln(e2.sched, Y(e2).events);
  n2.dropped.length && (e2 = { ...e2, sched: n2.value });
  let r2 = [...t2.map((e3) => `cả phần ${e3}: không phải danh sách`), ...n2.dropped];
  if (!$(e2).length) return { value: e2, dropped: r2 };
  let i2 = (e3, t3, n3) => {
    let i3 = /* @__PURE__ */ new Set();
    return (e3 ?? []).forEach((e4, a3, o3) => {
      let s3 = o3.findIndex((t4) => t4?.id === e4?.id) === a3 ? t3(e4) : [`trùng id`];
      s3.length && (i3.add(e4), r2.push(`${n3} ${e4?.id ?? `?`}: ${s3[0]}`));
    }), i3;
  }, a2 = { ...e2 }, o2 = i2(a2.events, (e3) => q(e3) ? [] : nr(e3), `sự kiện`);
  o2.size && (a2 = { ...a2, events: a2.events.filter((e3) => !o2.has(e3)) });
  for (let e3 = 0; e3 < 4; e3++) {
    let { events: e4, shop: t3 } = Y(a2), n3 = K(a2.funds && typeof a2.funds == `object` ? a2 : {}), o3 = i2(a2.shop, (r3) => J(r3) ? [] : Q(r3, e4, t3, n3), `mục cửa hàng`);
    if (o3.size) {
      a2 = { ...a2, shop: a2.shop.filter((e5) => !o3.has(e5)) };
      continue;
    }
    let s3 = new Set(a2.shop ?? []), c2 = t3.filter((r3) => !s3.has(r3) && !J(r3) && Q(r3, e4, t3, n3).length);
    if (!c2.length) break;
    for (let i3 of c2) r2.push(`mục cửa hàng gốc ${i3.id}: ${Q(i3, e4, t3, n3)[0]} — tắt`);
    a2 = { ...a2, shop: a2.shop ?? [], shopOff: [...a2.shopOff ?? [], ...c2.map((e5) => e5.id)] };
  }
  let s2 = [[`mốc quỹ`, { funds: void 0 }, () => a2.funds === void 0 ? [] : ir(a2.funds, Y(a2).shop)], [`lễ hội`, { festival: void 0 }, () => a2.festival === void 0 ? [] : Ht(a2.festival)], [`Trân Bảo Các`, { shop: void 0, shopOff: void 0 }, () => $(a2)], [`sự kiện`, { events: void 0, eventsOff: void 0 }, () => $(a2)]];
  for (let [e3, t3, n3] of s2) {
    let i3 = n3();
    i3.length && (r2.push(`cả phần ${e3}: ${i3[0]}`), a2 = { ...a2, ...t3 });
  }
  return { value: a2, dropped: r2 };
}
function $(e2) {
  let t2 = [];
  if (e2.festival !== void 0 && t2.push(...Ht(e2.festival)), e2.events !== void 0 && (!Array.isArray(e2.events) || e2.events.length > 250)) return [`events: tối đa 250 sự kiện`];
  if (e2.shop !== void 0 && (!Array.isArray(e2.shop) || e2.shop.length > 600)) return [`shop: tối đa 600 mục`];
  let { events: n2, shop: r2 } = Y(e2);
  for (let [e3, i3] of [[`sự kiện`, n2], [`mục cửa hàng`, r2]]) {
    let n3 = i3.map((e4) => e4?.id), r3 = n3.find((e4, t3) => n3.indexOf(e4) !== t3);
    r3 && t2.push(`Trùng id ${e3} "${r3}"`);
  }
  for (let e3 of n2) q(e3) || t2.push(...nr(e3));
  e2.funds !== void 0 && t2.push(...ir(e2.funds, r2));
  let i2 = K(e2.funds && typeof e2.funds == `object` ? e2 : {});
  for (let e3 of r2) t2.push(...Q(e3, n2, r2, i2));
  return t2.length || t2.push(...We(r2)), t2;
}
export { bt as $, An as A, jt as At, pn as B, vn as C, Dt as Ct, Rn as D, Ot as Dt, Bn as E, F as Et, rn as F, tn as G, cn as H, on as I, et as J, nn as K, R as L, sn as M, Ct as Mt, an as N, yn as O, zt as Ot, ln as P, yt as Q, hn as R, kn as S, Ft as St, Vn as T, St as Tt, $t as U, fn as V, L as W, Ze as X, E as Y, Bt as Z, X as _, dt as _t, sr as a, Ht as at, V as b, P as bt, ir as c, A as ct, Kn as d, st as dt, Tt as et, K as f, Qe as ft, Z as g, pt as gt, qn as h, ct as ht, Jn as i, lt as it, B as j, _t as jt, bn as k, N as kt, $ as l, Nt as lt, Gn as m, kt as mt, G as n, j as nt, q as o, ht as ot, Y as p, ot as pt, tt as q, W as r, mt as rt, ar as s, gt as st, Hn as t, Rt as tt, or as u, $e as ut, Ln as v, ut as vt, zn as w, xt as wt, On as x, M as xt, Mn as y, Pt as yt, mn as z };
