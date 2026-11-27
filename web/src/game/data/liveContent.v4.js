// Thiên Kiếp Lục — src/game/data/liveContent.v4.js
import { _n as e } from "./nguyenThan.js";
import { Al as t, Ao as n, Cl as r, Co as i, D as a, Do as o, Eo as s, Fl as c, Ga as l, Il as u, Ji as d, Ll as f, Mf as p, Mo as m, Ta as h, Uo as g, Va as _, Wa as v, Xi as y, Yo as ee, Zo as b, _a as x, ba as te, bf as ne, bo as re, ca as ie, gf as ae, jo as oe, ka as se, ko as ce, la as le, ml as ue, pf as de, po as fe, qa as pe, qi as me, sa as he, t as ge, ta as _e, ul as S, uo as ve, wo as ye, xf as be, xl as xe, zl as Se, zs as C } from "./maps.v4.js";
import { $a as Ce, Fn as we, Xt as Te, ao as Ee, dt as De, eo as Oe, qn as ke, uo as Ae } from "./tongVan.v4.js";
import { $c as je, Ur as Me, Zc as Ne, h as Pe, ol as Fe, s as Ie, vt as Le } from "../core/preloadHelper.v4.js";
import { qn as Re } from "./activityDrops.v5.js";
import { $t as ze, I as Be, J as Ve, N as He, U as Ue, Y as w, et as We, l as Ge, on as Ke, tn as qe, ur as Je } from "./liveops.v4.js";
import { m as Ye } from "./thiDau.v4.js";
import { h as Xe } from "./hoangLang.v4.js";
import { m as Ze } from "../ui/lines.v4.js";
var Qe = { fish: 0.6, runner: 0.8 }, $e = (e2) => e2.seq ? (e2.kind === `fish` ? e2.score : e2.seq - e2.strikes) / e2.seq : 0;
function et(e2, t2) {
  let n2 = { key: `actions`, have: e2.steps, need: t2.minActions, ok: e2.steps >= t2.minActions };
  if (e2.kind === `memory`) return [{ key: `pairs`, have: e2.pairs, need: 6, ok: e2.pairs >= 6 }, { key: `flips`, have: e2.steps, need: 28, ok: e2.steps <= 28, max: true }, ...t2.minActions > 12 ? [n2] : []];
  let r2 = $e(e2), i2 = Qe[e2.kind];
  return [n2, { key: `score`, have: e2.score, need: 10, ok: e2.score >= 10 }, { key: `rate`, have: Math.floor(r2 * 100 + 1e-9), need: Math.round(i2 * 100), ok: r2 >= i2 }];
}
var tt = [`exchange`, `bounty`, `craft`, `draw`, `grid`, `board`, `journey`, `community`], nt = [`view`, `exchange`, `buyPoints`, `packDay`, `packRound`, `draw`, `grid`, `board`, `craft`, `swap`, `claim`, `premium`, `miniStart`, `miniInput`, `miniFinish`, `miniQuit`], T = [`fish`, `memory`, `runner`], rt = [`boss`, `worldBoss`, `vault`, `tide`, `arenaWin`, `war`, `hoangLang`, `tower`, `thuongHoi`, `gboss`, `siege`], E = (e2, t2, n2) => Number.isSafeInteger(e2) && e2 >= t2 && e2 <= n2, D = (e2, t2) => Object.hasOwn(e2, t2) ? e2[t2] : void 0, it = (e2) => ![`__proto__`, `constructor`, `prototype`].includes(e2), O = (e2) => ({ ok: false, error: e2 }), at = () => ({}), ot = (e2) => new Date(e2 + x()), st = (e2) => h(e2).slice(0, 7), k = (e2) => [`exchange`, `bounty`, `craft`, `journey`].includes(e2.kind), ct = (e2, t2) => T[e2.event.slot < 4 ? e2.event.slot - 1 : (ot(t2).getUTCDate() - 22) % 3], lt = (e2, t2, n2 = 0) => (t2 === `round` && n2 ? e2.event.packs?.more?.[n2 - 1] : e2.event.packs?.[t2]) ?? { points: t2 === `day` ? e2.rules.dayPoints : e2.rules.roundPoints, tickets: 0, items: [] }, ut = (e2, t2) => (e2.event.communityTargets[t2] ?? 1 / 0) * (e2.members === void 0 ? 1 : Math.max(1, e2.members)), dt = (e2) => 1 + (e2.event.packs?.more?.length ?? 0), ft = (e2, t2, n2 = 0) => t2 === `day` ? e2.rules.dayPhieu : n2 ? lt(e2, `round`, n2).phieu ?? 0 : e2.rules.roundPhieu, pt = (e2) => e2 ? `pack:round:${e2}` : `pack:round`;
function mt(e2, t2, n2, r2 = 0) {
  return n2 === `day` ? !!e2.day.pack || Object.values(e2.rounds).some((t3) => !!t3.bought[`pack:${e2.day.date}`]) : !!e2.month.packs?.includes(t2.from + r2) || !!e2.rounds[t2.key]?.bought[pt(r2)] || Object.values(e2.rounds).some((e3) => e3.bought[pt(r2)] === t2.from);
}
function ht(e2, t2, n2) {
  let r2 = [...new Set(Object.values(ge).filter((e3) => !e3.hidden && !e3.outland && (Me[e3.id] ?? 0) <= t2).flatMap((e3) => e3.spawns.map((e4) => e4.monster)))].filter((n3) => {
    let r3 = a[n3];
    return r3?.boss && !r3.worldBoss && Math.abs(r3.level - t2) <= 8 && (!e2.event.bossTargets?.length || e2.event.bossTargets.includes(n3));
  }).sort();
  if (!r2.length) return [];
  let i2 = Math.max(0, Math.floor((n2 - e2.from) / 864e5));
  return Array.from({ length: Math.min(3, r2.length) }, (e3, t3) => r2[(i2 * 3 + t3) % r2.length]);
}
var gt = (e2, t2, n2) => t2 === 10 ? Math.ceil(n2 * e2.drawTenPrice / 10) : n2 * e2.drawPrice;
function _t(e2, t2, n2 = t2.gridTarget ?? e2.event.featured) {
  let r2 = e2.event.offers.find((e3) => e3.id === n2)?.cost ?? 500, i2 = Math.ceil((e2.event.gridPrices[t2.grid.filter((e3) => e3 >= 0).length] ?? 0) * Math.max(1, r2 / 500)), a2 = Math.ceil(i2 / e2.rules.drawPrice);
  return t2.tickets >= a2 ? { ngoc: 0, tickets: a2 } : { ngoc: i2, tickets: 0 };
}
function vt(e2, t2, n2) {
  let r2 = e2.schedule?.[`${t2}:${n2}`];
  if (r2) return { from: r2.from, to: r2.to };
  let i2 = Number(t2.slice(0, 4)), a2 = Number(t2.slice(5, 7)) - 1, o2 = x();
  return { from: Date.UTC(i2, a2, (n2 - 1) * 7 + 1) - o2, to: Date.UTC(i2, n2 === 4 ? a2 + 1 : a2, n2 === 4 ? 1 : n2 * 7 + 1) - o2 - 1 };
}
var yt = (e2, t2) => new Date(Date.UTC(Number(e2.slice(0, 4)), Number(e2.slice(5, 7)) - 1 + t2, 1)).toISOString().slice(0, 7), bt = (e2, t2) => (xe[e2] ? f(e2) : []).filter((e3) => t2 === 4 || r[e3.slot] === t2).map((e3) => ({ id: e3.id, cost: c(e3, t2), give: {}, limit: 1, group: `set`, ...u(e3) ? { paid: true } : {} }));
function xt(e2, t2, n2, r2) {
  let i2 = S[t2];
  return i2?.src.by !== `fest` || i2.fest !== e2.key.slice(-7) ? `invalid` : n2.includes(t2) || r2.includes(t2) ? `owned` : void 0;
}
function A(...args) {
  const r2 = A_calendarOriginal(...args), s2 = globalThis.__tklTestActivityWindows?.["festival:" + args[0].id], now = Date.now();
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
function A_calendarOriginal(e2, t2, n2, r2 = ``) {
  let i2 = h(n2).slice(0, 7), { from: a2, to: o2 } = vt(t2, i2, e2.slot), s2 = structuredClone(e2);
  return s2.offers.unshift(...bt(i2, e2.slot)), { key: `${r2 ? `${r2}:` : ``}${e2.id}:${i2}`, event: s2, from: a2, to: o2, claimUntil: o2 + t2.rules.claimHours * 36e5, rules: structuredClone(t2.rules), minigames: structuredClone(t2.minigames), revision: t2.revision, community: 0, members: 0 };
}
function St(e2, t2, n2 = ``) {
  if (!e2.enabled) return [];
  let r2 = ot(t2);
  return [Date.UTC(r2.getUTCFullYear(), r2.getUTCMonth(), 0, 12) - x(), t2, Date.UTC(r2.getUTCFullYear(), r2.getUTCMonth() + 1, 15, 12) - x()].flatMap((t3) => e2.events.filter((e3) => !e3.disabled).map((r3) => A(r3, e2, t3, n2))).filter((e3) => t2 >= e3.from && t2 <= e3.claimUntil);
}
function Ct(e2) {
  return { banks: {}, rounds: {}, day: { date: h(e2), total: 0, boss: 0, hoangLang: 0, mini: 0, journey: 0, miniRuns: 0 }, month: { month: st(e2), books: 0, pages: 0, materialCredit: {}, materialUsed: {}, budgetDays: [], cosmetics: [] }, at: e2 };
}
function j(e2, t2, n2, r2) {
  let i2 = D(e2.banks, t2), a2 = i2?.round ?? Object.keys(e2.rounds).filter((e3) => e3.split(`:`).at(-2) === t2).sort().at(-1);
  return n2 && a2 && a2 !== n2 && (i2 = void 0), i2 || (e2.banks[t2] = i2 = { free: 0, paid: 0, tickets: 0, pity: 0, fragments: [0, 0, 0], crafted: 0, grid: [], position: 0, laps: 0 }), n2 && (i2.round = n2), r2 && (i2.from = r2.from), i2;
}
function M(e2, t2) {
  let n2 = D(e2.rounds, t2);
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
  let i2 = h(n2), a2 = M(e2, t2.key);
  if (!a2.days.includes(i2)) {
    if (a2.days.length >= t2.rules.budgetDays) return false;
    a2.days.push(i2);
  }
  if (!e2.month.budgetDays.includes(i2)) {
    e2.month.budgetDays.push(i2);
    for (let [n3, i3] of Object.entries(r2.dailyNeed ?? {})) Number.isFinite(i3) && i3 > 0 && (e2.month.materialCredit[n3] = (D(e2.month.materialCredit, n3) ?? 0) + i3 * t2.rules.freeMaterialShare);
  }
  return true;
}
function Dt(e2) {
  if (!e2 || typeof e2 != `object`) return false;
  let t2 = e2;
  return typeof t2.event == `string` && /^[A-Za-z0-9_]{2,32}$/.test(t2.event) && it(t2.event) && typeof t2.round == `string` && /^[A-Za-z0-9_:.-]{2,160}$/.test(t2.round) && typeof t2.request == `string` && /^[A-Za-z0-9_:.-]{8,160}$/.test(t2.request) && nt.includes(t2.action) && (t2.choice === void 0 || typeof t2.choice == `string` && /^[A-Za-z0-9_:-]{1,80}$/.test(t2.choice)) && (t2.n === void 0 || E(t2.n, 1, 1e4)) && (t2.seq === void 0 || E(t2.seq, 1, 1e3)) && (t2.value === void 0 || E(t2.value, 0, 1e4)) && (t2.session === void 0 || typeof t2.session == `string` && /^[A-Za-z0-9_:.-]{8,160}$/.test(t2.session));
}
function Ot(t2, n2 = t2.at) {
  let r2 = t2.session;
  if (!r2) return;
  let i2 = e((r2.seed ^ (r2.seq + 1) * 2654435761) >>> 0);
  return { id: r2.id, event: r2.event, round: r2.round, kind: r2.kind, started: r2.started, ends: r2.ends, seq: r2.seq, score: r2.score, steps: r2.steps, lane: r2.lane, strikes: r2.strikes, cards: r2.kind === `memory` ? r2.cells.map((e2, t3) => ({ i: t3, ...r2.opened.includes(t3) || r2.matched.includes(t3) ? { face: e2 } : {}, matched: r2.matched.includes(t3) })) : [], ...r2.kind === `runner` ? { obstacle: Math.floor(i2() * 3), pearl: Math.floor(i2() * 3) } : {}, ...r2.kind === `fish` ? { beat: i2() < 0.5 ? 0 : 1 } : {} };
}
var kt = (e2) => `owe:${e2}`, At = (e2, t2) => {
  let n2 = D(e2.banks, t2.event.id);
  return !!n2?.round && n2.round !== t2.key && (n2.from ?? -1 / 0) >= t2.from;
};
function jt(e2, t2, n2, r2, i2, a2) {
  if (!E(r2, 0, 1e3) || i2 < t2.from || i2 > t2.to || At(e2, t2)) return O(`closed`);
  if (t2.haltAll || t2.haltEarn) return O(`paused`);
  let o2 = structuredClone(e2), s2 = structuredClone(t2);
  wt(o2, i2);
  let c2 = j(o2, s2.event.id, s2.key, s2), l2 = M(o2, s2.key), u2 = h(i2);
  if (!k(s2.event)) {
    let e3 = `earned:${u2}`, t3 = D(l2.tasks, e3) ?? 0, n3 = Math.max(0, o2.day.total - t3);
    l2.tasks[e3] = o2.day.total;
    let r3 = l2.earned;
    l2.earned += n3, s2.event.kind === `community` && (s2.community += n3, s2.members !== void 0 && r3 < 100 && l2.earned >= 100 && s2.members++);
    let i3 = `free:${u2}`;
    return o2.day.total >= Math.min(60, s2.rules.mini) && !D(l2.bought, i3) && l2.days.length < s2.rules.budgetDays && (l2.bought[i3] = 1, l2.days.push(u2), c2.tickets++), { ok: true, account: o2, round: s2, reward: {}, ngoc: 0, phieu: 0, result: { points: 0 } };
  }
  let d2 = 0;
  if (a2.task && rt.includes(a2.task)) {
    let e3 = a2.task, t3 = D(l2.tasks, e3) ?? 0, n3 = Math.max(2, ...s2.event.tasks.filter((t4) => t4.key === e3).map((e4) => e4.need));
    l2.tasks[e3] = Math.min(n3, t3 + 1);
    let r3 = s2.event.kind === `journey` ? s2.event.tasks.find((t4) => t4.key === e3) : void 0;
    r3 && t3 < r3.need && l2.tasks[e3] >= r3.need && (l2.tasks[kt(e3)] = r3.points);
  }
  if (s2.event.kind === `journey`) for (let e3 of s2.event.tasks) {
    let t3 = kt(e3.key), n3 = D(l2.tasks, t3) ?? 0, r3 = s2.rules.daily - o2.day.total - d2;
    if (n3 <= 0 || r3 <= 0 || !Et(o2, s2, i2, a2)) continue;
    let c3 = Math.min(n3, r3);
    d2 += c3, n3 > c3 ? l2.tasks[t3] = n3 - c3 : delete l2.tasks[t3];
  }
  d2 && (o2.day.journey += d2, o2.day.total += d2, c2.free += d2, l2.earned += d2, l2.sources.journey = (l2.sources.journey ?? 0) + d2), n2 === `journey` && s2.event.kind !== `journey` && (r2 = 0), s2.event.kind === `bounty` && n2 === `boss` && (!a2.monster || !ht(s2, a2.level, i2).includes(a2.monster)) && (r2 = 0);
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
    let t3 = Math.max(0, Math.floor(D(e2.month.materialCredit, i2.id) ?? 0) - (D(e2.month.materialUsed, i2.id) ?? 0));
    r2 = Math.min(r2, Math.floor(n2 * t3 / i2.qty));
  }
  return r2;
}
var Pt = (e2, t2) => t2.paid ? e2.paid : t2.group === `set` ? e2.free : e2.free + e2.paid, N = (e2, t2) => Object.values(e2.banks).reduce((e3, n2) => e3 + (n2.from === t2.from ? n2.paid : 0), 0);
function P(e2, t2, n2, r2, i2, a2) {
  let o2 = 0, s2 = Math.max(0, e2.rules.books - r2.books), c2 = Math.max(0, e2.rules.pages - r2.pages), l2 = e2.event.kind === `bounty` && (n2.sources.boss ?? 0) < 60;
  for (let t3 of [...e2.event.offers].sort((e3, t4) => t4.cost - e3.cost)) {
    if (t3.group === `material` || t3.group === `set` && (!t3.paid || xt(e2, t3.id, i2, r2.cosmetics)) || l2 && t3.group !== `set`) continue;
    let u2 = t3.choices?.length ? [{ id: t3.choices[0], qty: 1 }] : t3.give.items ?? [];
    if (t3.group === `cosmetic` && u2.some((e3) => {
      let t4 = e3.id.replace(/^cos_/, ``);
      return i2.includes(t4) || r2.cosmetics.includes(t4) || F(t4, a2);
    })) continue;
    let d2 = u2.filter((e3) => e3.id === de).reduce((e3, t4) => e3 + t4.qty, 0), f2 = Math.min(99, Math.max(0, t3.limit - (D(n2.bought, t3.id) ?? 0)));
    u2.some((e3) => e3.id === `vanPhapBiTich` || e3.id.startsWith(`biTich_`)) && (f2 = Math.min(f2, s2), s2 -= f2), d2 && (f2 = Math.min(f2, Math.floor(c2 / d2)), c2 -= f2 * d2), o2 += f2 * t3.cost;
  }
  return Math.max(0, o2 - t2.paid);
}
function Ft(e2, t2, n2 = t2) {
  let r2 = Math.min(e2.free, t2, n2), i2 = t2 - r2;
  if (!(e2.paid < i2)) return e2.free -= r2, e2.paid -= i2, { free: r2, paid: i2 };
}
var F = (e2, t2) => {
  let n2 = S[e2]?.src;
  return n2?.by === `event` && He(n2.ev, t2);
};
function It(e2, n2, r2, i2, a2, o2, s2, c2) {
  i2.own.includes(r2) || e2.month.cosmetics.includes(r2) || F(r2, s2) ? (c2 ? n2.free += 100 : n2.paid += 100, o2.points = (o2.points ?? 0) + 100) : ((a2.items ??= []).push({ id: t(r2), qty: 1 }), e2.month.cosmetics.push(r2), o2.prize = r2);
}
function Lt(e2, t2, n2, r2, i2, a2) {
  if (!Dt(n2) || n2.event !== t2.event.id || n2.round !== t2.key) return O(`invalid`);
  if (r2 < t2.from || r2 > t2.claimUntil || At(e2, t2)) return O(`closed`);
  if (t2.haltAll && ![`view`, `miniQuit`].includes(n2.action)) return O(`paused`);
  if ([`buyPoints`, `packDay`, `packRound`, `draw`, `grid`, `board`, `premium`].includes(n2.action) && (r2 > t2.to || t2.haltBuy)) return O(r2 > t2.to ? `closed` : `paused`);
  if ([`miniStart`, `miniInput`].includes(n2.action) && r2 > t2.to) return O(`closed`);
  if ([`miniStart`, `miniInput`, `miniFinish`, `craft`, `swap`].includes(n2.action) && t2.haltEarn) return O(`paused`);
  let o2 = structuredClone(e2), s2 = structuredClone(t2);
  wt(o2, r2);
  let c2 = j(o2, s2.event.id, s2.key, s2), l2 = M(o2, s2.key), u2 = at(), d2 = 0, f2 = 0, p2, m2 = {}, g2 = n2.n ?? 1, _2 = s2.rules, v2 = s2.event;
  if (n2.action === `exchange`) {
    let e3 = v2.offers.find((e4) => e4.id === n2.choice), t3 = e3?.group === `set`;
    if (!e3 || g2 > 99 || (D(l2.bought, e3.id) ?? 0) + g2 > e3.limit) return O(e3 ? `limit` : `invalid`);
    let i3 = t3 ? xt(s2, e3.id, a2.own, o2.month.cosmetics) : void 0;
    if (i3) return O(i3);
    if (u2 = structuredClone(e3.give), e3.choices?.length) {
      let t4 = e3.choices[n2.value ?? 0];
      if (!t4) return O(`invalid`);
      u2 = { items: [{ id: t4, qty: 1 }] };
    }
    u2.items && u2.items.forEach((e4) => e4.qty *= g2), u2.khoa && (u2.khoa *= g2), u2.linhThach && (u2.linhThach *= g2);
    let d3 = u2.items?.some((e4) => e4.id === `vanPhapBiTich` || e4.id.startsWith(`biTich_`)), f3 = u2.items?.filter((e4) => e4.id === `matTichTrang`).reduce((e4, t4) => e4 + t4.qty, 0) ?? 0;
    if (d3 && o2.month.books + g2 > _2.books || o2.month.pages + f3 > _2.pages) return O(`limit`);
    if (e3.group === `cosmetic` && u2.items?.some((e4) => {
      let t4 = e4.id.replace(/^cos_/, ``);
      return a2.own.includes(t4) || o2.month.cosmetics.includes(t4);
    })) return O(`owned`);
    if (e3.group === `cosmetic` && u2.items?.some((e4) => F(e4.id.replace(/^cos_/, ``), r2))) return O(`season`);
    let m3 = e3.cost * g2, h2 = e3.group === `material` ? Nt(o2, u2, m3) : e3.paid ? 0 : m3;
    if (Pt(c2, e3) < m3) return O(`poor`);
    if (e3.group === `material` && (h2 < m3 || c2.free < m3)) return O(`budget`);
    let y2 = Ft(c2, m3, h2);
    if (!y2) return O(`budget`);
    if (v2.kind === `craft` && !t3) {
      let e4 = Math.ceil(m3 / 100);
      if (c2.crafted < e4) return O(`poor`);
      c2.crafted -= e4;
    }
    if (v2.kind === `bounty` && !t3 && (l2.sources.boss ?? 0) < 60) return O(`early`);
    if (e3.group === `material` && y2.free) for (let e4 of u2.items ?? []) {
      let t4 = Math.ceil(e4.qty * y2.free / m3);
      if ((D(o2.month.materialUsed, e4.id) ?? 0) + t4 > Math.floor(D(o2.month.materialCredit, e4.id) ?? 0)) return O(`budget`);
      o2.month.materialUsed[e4.id] = (D(o2.month.materialUsed, e4.id) ?? 0) + t4;
    }
    if (d3 && (o2.month.books += g2), o2.month.pages += f3, e3.group === `cosmetic`) for (let e4 of u2.items ?? []) o2.month.cosmetics.push(e4.id.replace(/^cos_/, ``));
    t3 && (o2.month.cosmetics.push(e3.id), p2 = e3.id), l2.bought[e3.id] = (D(l2.bought, e3.id) ?? 0) + g2;
  } else if (n2.action === `buyPoints`) {
    if (g2 > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return O(`limit`);
    d2 = g2 * _2.pointPrice, c2.paid += g2, v2.kind === `craft` && Mt(l2, c2, g2);
  } else if (n2.action === `packDay` || n2.action === `packRound`) {
    let e3 = n2.action === `packDay` ? `day` : `round`, t3 = e3 === `round` ? n2.value ?? 0 : 0;
    if (!s2.event.packs || t3 >= dt(s2)) return O(`invalid`);
    if (mt(o2, s2, e3, t3)) return O(`limit`);
    l2.bought[e3 === `day` ? `pack:${h(r2)}` : pt(t3)] = e3 === `day` ? 1 : s2.from, e3 === `day` ? o2.day.pack = true : (o2.month.packs ??= []).push(s2.from + t3), f2 = ft(s2, e3, t3);
    let i3 = lt(s2, e3, t3), d3 = i3.points;
    if (a2.countryAllowed === false && i3.tickets) return O(`geo`);
    if (i3.items.some((e4) => !Object.hasOwn(C, e4.id) || C[e4.id].kind !== `material` || e4.id === `vanPhapBiTich` || e4.id === `matTichTrang` || e4.id.startsWith(`biTich_`) || e4.id.startsWith(`cos_`))) return O(`invalid`);
    c2.paid += d3, c2.paidTickets = (c2.paidTickets ?? 0) + i3.tickets, u2 = { items: structuredClone(i3.items) }, v2.kind === `craft` && Mt(l2, c2, d3);
  } else if (n2.action === `draw`) {
    if (v2.kind !== `draw` || g2 !== 1 && g2 !== 10) return O(`invalid`);
    let e3 = Math.min(g2, c2.tickets), t3 = Math.min(g2 - e3, c2.paidTickets ?? 0), n3 = g2 - e3 - t3;
    if (a2.countryAllowed === false && t3 + n3 > 0) return O(`geo`);
    if (n3 > 0 && n3 * Math.max(0, ...v2.pool.map((e4) => e4.points ?? 0)) > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return O(`limit`);
    c2.tickets -= e3, c2.paidTickets = (c2.paidTickets ?? 0) - t3, d2 = gt(_2, g2, n3);
    let f3 = [];
    m2.draws = f3;
    for (let t4 = 0; t4 < g2; t4++) {
      let n4 = ++c2.pity >= v2.pity, s3 = i2() * 100, l3 = v2.pool.find((e4) => (s3 -= e4.weight) < 0) ?? v2.pool.at(-1);
      if (n4 || l3.featured) {
        let n5 = u2.items?.length ?? 0;
        It(o2, c2, v2.featured, a2, u2, m2, r2, t4 < e3), c2.pity = 0, f3.push((u2.items?.length ?? 0) > n5 ? -1 : 100);
      } else {
        let n5 = l3.points ?? 0;
        f3.push(n5), t4 < e3 ? c2.free += n5 : c2.paid += n5, m2.points = (m2.points ?? 0) + n5;
      }
    }
  } else if (n2.action === `grid`) {
    if (v2.kind !== `grid` || !E(n2.value, 0, 8)) return O(`invalid`);
    if (!c2.grid.length) {
      let e4 = n2.choice ?? v2.featured;
      if (!S[e4] || !v2.offers.some((t4) => t4.group === `cosmetic` && t4.id === e4)) return O(`invalid`);
      if (F(e4, r2)) return O(`season`);
      c2.gridTarget = e4, c2.grid = Array.from({ length: 9 }, () => -1), c2.grid[Math.floor(i2() * 9)] = -2;
    }
    if (c2.grid[n2.value] >= 0) return O(`limit`);
    let e3 = c2.grid.filter((e4) => e4 >= 0).length, t3 = _t(s2, c2), f3 = t3.tickets > 0;
    if (a2.countryAllowed === false && !f3) return O(`geo`);
    if (!f3 && 10 > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return O(`limit`);
    f3 ? c2.tickets -= t3.tickets : d2 = t3.ngoc, c2.grid[n2.value] === -2 ? (It(o2, c2, c2.gridTarget, a2, u2, m2, r2, f3), c2.grid[n2.value] = 1) : (f3 ? c2.free += 10 : c2.paid += 10, m2.points = 10, c2.grid[n2.value] = 0), m2.cells = c2.grid.map((e4) => Math.max(-1, e4)), e3 === 8 && (c2.grid = [], delete c2.gridTarget);
  } else if (n2.action === `board`) {
    if (v2.kind !== `board` || g2 !== 1 && g2 !== 10) return O(`invalid`);
    let e3 = Math.min(g2, c2.tickets), t3 = Math.min(g2 - e3, c2.paidTickets ?? 0), n3 = g2 - e3 - t3;
    if (a2.countryAllowed === false && t3 + n3 > 0) return O(`geo`);
    if (n3 > 0 && n3 * 2 + Math.ceil(n3 * 6 / _2.boardSize) * _2.boardLapPoints > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return O(`limit`);
    c2.tickets -= e3, c2.paidTickets = (c2.paidTickets ?? 0) - t3, d2 = gt(_2, g2, n3), m2.steps = [];
    for (let t4 = 0; t4 < g2; t4++) {
      let n4 = 1 + Math.floor(i2() * 6), r3 = c2.position + n4;
      m2.steps.push(n4), c2.position = r3 % _2.boardSize;
      let a3 = 2 + (r3 >= _2.boardSize ? _2.boardLapPoints : 0);
      t4 < e3 ? c2.free += a3 : c2.paid += a3, m2.points = (m2.points ?? 0) + a3, r3 >= _2.boardSize && c2.laps++;
    }
    c2.laps >= _2.boardFeaturedLaps && c2.boardMonth !== o2.month.month && (It(o2, c2, v2.featured, a2, u2, m2, r2, e3 === g2), c2.boardMonth = o2.month.month, c2.laps -= _2.boardFeaturedLaps);
  } else if (n2.action === `craft`) {
    if (v2.kind !== `craft` || g2 > 99 || c2.fragments.some((e3) => e3 < g2)) return O(`poor`);
    c2.fragments = c2.fragments.map((e3) => e3 - g2), c2.crafted += g2, m2.points = 0;
  } else if (n2.action === `swap`) {
    let e3 = Number(n2.choice);
    if (v2.kind !== `craft` || !E(e3, 0, 2) || !E(n2.value, 0, 2) || n2.value === e3 || c2.fragments[n2.value] < 3 * g2) return O(`invalid`);
    c2.fragments[n2.value] -= 3 * g2, c2.fragments[e3] += g2;
  } else if (n2.action === `claim`) {
    let e3 = n2.value ?? 0, t3 = v2.milestones[e3];
    if (!t3 || l2.got.includes(e3)) return O(`limit`);
    let r3 = v2.kind === `community` ? ut(s2, e3) : t3.need;
    if ((v2.kind === `community` ? a2.community ?? s2.community : l2.earned) < r3 || v2.kind === `community` && l2.earned < 100) return O(`early`);
    l2.got.push(e3), c2.free += t3.points, m2.points = t3.points, t3.reward?.items?.length && (u2 = { items: structuredClone(t3.reward.items) });
  } else if (n2.action === `premium`) {
    if (l2.premium || l2.earned < 100 || v2.kind !== `journey` && v2.kind !== `community`) return O(`early`);
    if ((_2.premiumPoints ?? 220) > P(s2, { paid: N(o2, s2) }, l2, o2.month, a2.own, r2)) return O(`limit`);
    d2 = _2.premiumPrice ?? 200, c2.paid += _2.premiumPoints ?? 220, l2.premium = true;
  } else if (n2.action === `miniStart`) {
    if (!k(v2)) return O(`invalid`);
    if (o2.session && o2.session.ends >= r2) return O(`session`);
    let e3 = n2.choice;
    if (!T.includes(e3) || ct(s2, r2) !== e3) return O(`invalid`);
    let t3 = s2.minigames[e3], a3 = Array.from({ length: 12 }, (e4, t4) => t4 % 6);
    if (r2 + t3.seconds * 1e3 + 5e3 > s2.to) return O(`closed`);
    for (let e4 = a3.length - 1; e4 > 0; e4--) {
      let t4 = Math.floor(i2() * (e4 + 1));
      [a3[e4], a3[t4]] = [a3[t4], a3[e4]];
    }
    o2.session = { id: n2.request, event: v2.id, round: s2.key, kind: e3, started: r2, ends: r2 + t3.seconds * 1e3, seq: 0, lastAt: r2, steps: 0, score: 0, free: o2.day.miniRuns < _2.miniRuns, seed: Math.floor(i2() * 2147483647), lane: 1, strikes: 0, cells: a3, opened: [], matched: [], trace: [] };
  } else if (n2.action === `miniInput`) {
    let e3 = o2.session;
    if (!e3 || e3.id !== n2.session || e3.round !== s2.key || n2.seq !== e3.seq + 1 || r2 > e3.ends) return O(`session`);
    if (r2 - e3.lastAt < (e3.kind === `memory` ? 250 : 750)) return O(`early`);
    let t3 = n2.value, i3 = Ot(o2, r2);
    if (e3.kind === `memory`) {
      if (!E(t3, 0, 11) || e3.matched.includes(t3) || e3.opened.includes(t3)) return O(`invalid`);
      e3.opened.length === 2 && (e3.opened = []), e3.opened.push(t3), e3.steps++, e3.opened.length === 2 && e3.cells[e3.opened[0]] === e3.cells[e3.opened[1]] && (e3.matched.push(...e3.opened), e3.score += 10, e3.opened = []);
    } else {
      if (!E(t3, 0, e3.kind === `fish` ? 1 : 2)) return O(`invalid`);
      t3 !== e3.lane && (e3.steps++, e3.trace.push(t3)), e3.lane = t3, e3.kind === `fish` ? t3 === i3.beat ? e3.score++ : e3.strikes++ : t3 === i3.obstacle ? e3.strikes++ : t3 === i3.pearl && (e3.score += 2);
    }
    e3.seq++, e3.lastAt = r2;
  } else if (n2.action === `miniFinish`) {
    let e3 = o2.session;
    if (!e3 || e3.id !== n2.session || e3.round !== s2.key) return O(`session`);
    let t3 = s2.minigames[e3.kind];
    if ((e3.kind !== `memory` || e3.matched.length !== 12) && r2 < e3.ends) return O(`early`);
    let i3 = et({ ...e3, pairs: e3.matched.length / 2 }, t3), u3 = i3.every((e4) => e4.ok);
    if (m2.score = e3.score, m2.practice = !e3.free, m2.won = u3, m2.goals = i3, delete o2.session, u3 && e3.free && o2.day.miniRuns < _2.miniRuns) {
      let e4 = t3.rewardPoints[o2.day.miniRuns] ?? 0, n3 = jt(o2, s2, `mini`, e4, r2 > s2.to ? s2.to : r2, a2);
      if (!n3.ok) return n3;
      o2 = n3.account, s2 = n3.round, o2.day.miniRuns++, m2.points = n3.result.points, c2 = j(o2, v2.id), l2 = M(o2, s2.key);
    }
  } else n2.action === `miniQuit` && o2.session && (!n2.session || o2.session.id === n2.session) && delete o2.session;
  return m2.reward = u2, { ok: true, account: o2, round: s2, reward: u2, ngoc: d2, phieu: f2, result: m2, ...p2 ? { unlock: p2 } : {} };
}
function Rt(e2, t2, n2, r2) {
  if (n2 <= t2.claimUntil) return O(`early`);
  let i2 = structuredClone(e2), a2 = M(i2, t2.key), o2 = D(i2.banks, t2.event.id);
  if (a2.settled) return O(`limit`);
  let s2 = [];
  t2.event.milestones.forEach((e3, n3) => {
    (t2.event.kind === `community` ? (r2.community ?? t2.community) >= ut(t2, n3) && a2.earned >= 100 : a2.earned >= e3.need) && !a2.got.includes(n3) && (a2.got.push(n3), s2.push(...structuredClone(e3.reward?.items ?? [])));
  }), o2 && (!o2.round || o2.round === t2.key) && delete i2.banks[t2.event.id], a2.settled = true, i2.session?.round === t2.key && delete i2.session;
  let c2 = s2.length ? { items: s2 } : {};
  return { ok: true, account: i2, round: structuredClone(t2), reward: c2, ngoc: 0, phieu: 0, result: { points: 0, reward: c2 } };
}
var zt = 26784e5;
function Bt(e2) {
  let t2 = e2.schedule;
  if (!t2 || typeof t2 != `object` || Array.isArray(t2) || Object.keys(t2).length > 24) return [`Lịch tuỳ chỉnh tối đa 24 khung`];
  let n2 = [], r2 = [...new Set(e2.events.filter((e3) => !e3.disabled).map((e3) => e3.slot))];
  for (let [i2, a2] of Object.entries(t2)) {
    let t3 = /^(\d{4}-\d{2}):[1-4]$/.exec(i2)?.[1];
    if (!t3 || !a2 || !Number.isSafeInteger(a2.from) || !Number.isSafeInteger(a2.to) || a2.to <= a2.from || a2.to - a2.from > 26784e5 || ![yt(t3, -1), t3].includes(h(a2.from).slice(0, 7))) {
      n2.push(`Lịch ${i2}: mở trong tháng của khung (hoặc cuối tháng trước), đóng sau mở và tối đa 31 ngày`);
      continue;
    }
    xe[t3] && (h(a2.from).slice(0, 7) !== t3 || h(a2.to).slice(0, 7) !== t3) && n2.push(`Lịch ${i2}: tháng có Bộ Lễ Hội — khung phải nằm trong tháng ${t3}`);
    let o2 = [-1, 0, 1].flatMap((n3) => r2.map((r3) => ({ key: `${yt(t3, n3)}:${r3}`, ...vt(e2, yt(t3, n3), r3) }))).sort((e3, t4) => e3.from - t4.from);
    for (let e3 = 1; e3 < o2.length; e3++) o2[e3].from <= o2[e3 - 1].to && [o2[e3].key, o2[e3 - 1].key].includes(i2) && n2.push(`Lịch ${o2[e3 - 1].key} chồng ${o2[e3].key}`);
  }
  return [...new Set(n2)];
}
function Vt(e2) {
  try {
    return Ht(e2);
  } catch {
    return [`Cấu trúc cấu hình lễ hội không hợp lệ`];
  }
}
function Ht(e2) {
  if (!e2 || typeof e2 != `object`) return [`Cấu hình lễ hội không hợp lệ`];
  let t2 = e2, n2 = [];
  (typeof t2.enabled != `boolean` || !E(t2.minLevel, 9, 98) || !E(t2.revision, 1, 1e9)) && n2.push(`Bật/tắt, cấp mở hoặc phiên bản không hợp lệ`);
  let r2 = t2.rules;
  if ((!r2 || !E(r2.daily, 1, 100) || !E(r2.boss, 0, 60) || !E(r2.hoangLang, 0, 60) || !E(r2.mini, 0, 40) || !E(r2.miniRuns, 1, 3) || !E(r2.budgetDays, 1, 7) || !E(r2.books, 0, 1) || !E(r2.pages, 0, 40) || !Number.isFinite(r2.freeMaterialShare) || r2.freeMaterialShare < 0 || r2.freeMaterialShare > 0.1) && n2.push(`Trần lễ hội vượt ngân sách đã chốt`), (!r2 || !E(r2.claimHours, 0, 168) || !E(r2.pointPrice, 1, 1e3) || !E(r2.drawPrice, 1, 1e4) || !E(r2.drawTenPrice, r2.drawPrice, r2.drawPrice * 10) || !E(r2.dayPhieu, 1, 1e4) || !E(r2.roundPhieu, 1, 1e5) || !E(r2.dayPoints, 1, 1e5) || !E(r2.roundPoints, 1, 1e6) || !E(r2.boardSize, 24, 24) || !E(r2.boardLapPoints, 0, 40) || !E(r2.boardFeaturedLaps, 5, 100)) && n2.push(`Giá, thời hạn hoặc luật linh bàn không hợp lệ`), r2 && (r2.dayPoints * r2.pointPrice > r2.dayPhieu * 5 * 1.1 + 1e-9 || r2.roundPoints * r2.pointPrice > r2.roundPhieu * 5 * 1.2 + 1e-9) && n2.push(`Trị giá lễ bao vượt mức ưu đãi`), r2 && (!E(r2.premiumPrice ?? 200, 1, 1e5) || !E(r2.premiumPoints ?? 220, 1, 1e6) || (r2.premiumPoints ?? 220) * r2.pointPrice > (r2.premiumPrice ?? 200) * 1.1 + 1e-9) && n2.push(`Giá hàng thưởng bổ sung không hợp lệ hoặc vượt ưu đãi10%`), !Array.isArray(t2.events) || t2.events.length > 32 || t2.events.length < 1) return [...n2, `Cần 1–32 mẫu lễ hội`];
  let i2 = /* @__PURE__ */ new Set();
  for (let e3 of t2.events) {
    if (!e3 || typeof e3.id != `string` || !/^[A-Za-z0-9_]{2,32}$/.test(e3.id) || !it(e3.id) || i2.has(e3.id)) {
      n2.push(`Mã lễ hội thiếu, trùng hoặc không hợp lệ`);
      continue;
    }
    if (i2.add(e3.id), (!tt.includes(e3.kind) || !E(e3.slot, 1, 4) || e3.disabled !== void 0 && typeof e3.disabled != `boolean` || typeof e3.name != `string` || !e3.name.trim() || e3.name.length > 60 || typeof e3.desc != `string` || e3.desc.length > 400) && n2.push(`${e3.id}: loại, lịch hoặc tên sai`), typeof e3.art != `string` || !/^art\/[a-z0-9/_-]{1,60}$/.test(e3.art) || !Object.hasOwn(S, e3.featured) ? n2.push(`${e3.id}: tranh/quà đích không tồn tại`) : S[e3.featured].fest && n2.push(`${e3.id}: món Bộ Lễ Hội / Lễ Hội Bảng không làm quà đích`), e3.stageArt !== void 0 && (typeof e3.stageArt != `string` || !/^art\/[a-z0-9/_-]{1,60}$/.test(e3.stageArt)) && n2.push(`${e3.id}: nền sân chơi không hợp lệ`), !Array.isArray(e3.offers) || e3.offers.length > 64) {
      n2.push(`${e3.id}: quầy tối đa64 món`);
      continue;
    }
    let r3 = /* @__PURE__ */ new Set();
    for (let t3 of e3.offers) {
      if (!t3 || !/^[A-Za-z0-9_]{2,60}$/.test(t3.id) || !it(t3.id) || r3.has(t3.id) || !E(t3.cost, 1, 1e5) || !E(t3.limit, 1, 9999)) {
        n2.push(`${e3.id}: món đổi sai hoặc trùng`);
        continue;
      }
      r3.add(t3.id), (t3.group === `set` || t3.paid !== void 0) && n2.push(`${e3.id}/${t3.id}: món Bộ Lễ Hội chỉ do code bày theo tháng`);
      let i3 = t3.give?.items ?? [];
      (!t3.give || Object.keys(t3.give).some((e4) => e4 !== `items`)) && n2.push(`${e3.id}/${t3.id}: quà chỉ dùng danh sách vật phẩm`), (!Array.isArray(i3) || i3.length > 3 || i3.some((e4) => !Object.hasOwn(C, e4.id) || !E(e4.qty, 1, 9999) || C[e4.id].stack <= 1 || C[e4.id].kind === `quest`)) && n2.push(`${e3.id}/${t3.id}: vật phẩm thưởng sai`), (t3.give?.khoa || t3.give?.linhThach || !i3.length && !t3.choices?.length) && n2.push(`${e3.id}/${t3.id}: thưởng chỉ dùng vật phẩm trong quầy có ngân sách`), t3.choices && (!Array.isArray(t3.choices) || !t3.choices.length || t3.choices.some((e4) => !ae.some((t4) => be(t4.id) === e4))) && n2.push(`${e3.id}/${t3.id}: sách tự chọn sai`);
      for (let r4 of i3) Je(r4.id) && n2.push(`${e3.id}/${t3.id}: "${r4.id}" chỉ có ở Lễ Hội Tháng / Lễ Hội Bảng`), r4.id.startsWith(`cos_`) && (t3.group !== `cosmetic` || !S[r4.id.slice(4)] || r4.qty !== 1) && n2.push(`${e3.id}/${t3.id}: ngoại quan phải qua kiểm sở hữu`), (r4.id === `vanPhapBiTich` || r4.id.startsWith(`biTich_`)) && (t3.group !== `book` || r4.qty !== 1) && n2.push(`${e3.id}/${t3.id}: sách phải qua hạn mức chung`), r4.id === `matTichTrang` && (t3.group !== `pages` || r4.qty > 40) && n2.push(`${e3.id}/${t3.id}: tàn trang phải qua hạn mức chung`), !r4.id.startsWith(`cos_`) && r4.id !== `vanPhapBiTich` && r4.id !== `matTichTrang` && !r4.id.startsWith(`biTich_`) && t3.group !== `material` && n2.push(`${e3.id}/${t3.id}: vật liệu phải có ngân sách`);
    }
    if ((!E(e3.pity, 1, 1e3) || !Array.isArray(e3.pool) || !e3.pool.length || e3.pool.length > 20 || Math.abs(e3.pool.reduce((e4, t3) => e4 + t3.weight, 0) - 100) > 1e-8 || e3.pool.some((e4) => !Number.isFinite(e4.weight) || e4.weight <= 0 || !e4.featured && !E(e4.points, 1, 1e3))) && n2.push(`${e3.id}: tỉ lệ phải đủ100%, bảo hiểm phải hợp lệ`), (!Array.isArray(e3.gridPrices) || e3.gridPrices.length !== 9 || e3.gridPrices.some((e4) => !E(e4, 1, 1e5))) && n2.push(`${e3.id}: cửu cung cần chín mức giá`), (!Array.isArray(e3.milestones) || e3.milestones.length > 10 || e3.milestones.some((t3, n3) => !E(t3.need, 1, 1e5) || !E(t3.points, 0, 30) || n3 > 0 && t3.need <= e3.milestones[n3 - 1].need)) && n2.push(`${e3.id}: mốc phải tăng, thưởng nhỏ có trần`), Array.isArray(e3.milestones) && e3.milestones.some((e4) => e4.reward !== void 0 && (!e4.reward || typeof e4.reward != `object` || Object.keys(e4.reward).some((e5) => e5 !== `items`) || !Array.isArray(e4.reward.items) || e4.reward.items.length > 3 || e4.reward.items.some((e5) => !Object.hasOwn(C, e5.id) || !E(e5.qty, 1, 99) || C[e5.id].kind !== `material` || e5.id === `vanPhapBiTich` || e5.id === `matTichTrang` || e5.id.startsWith(`biTich_`) || e5.id.startsWith(`cos_`)))) && n2.push(`${e3.id}: quà mốc chỉ dùng tối đa ba vật liệu (sách, tàn trang, ngoại quan đi quầy có hạn mức)`), (!Array.isArray(e3.tasks) || e3.tasks.length > 12 || e3.tasks.some((e4) => !rt.includes(e4.key) || !E(e4.need, 1, 1e4) || !E(e4.points, 1, 100))) && n2.push(`${e3.id}: nhiệm vụ ngoài danh sách hoạt động`), (!Array.isArray(e3.communityTargets) || e3.communityTargets.length !== e3.milestones.length || e3.communityTargets.some((t3, n3) => !E(t3, 1, 1e9) || n3 > 0 && t3 <= e3.communityTargets[n3 - 1])) && n2.push(`${e3.id}: mốc đồng tâm phải tăng`), e3.bossTargets !== void 0) {
      if (!Array.isArray(e3.bossTargets) || e3.bossTargets.length > 50 || e3.bossTargets.some((e4) => !Object.hasOwn(a, e4) || !a[e4].boss || a[e4].worldBoss)) n2.push(`${e3.id}: danh sách Yêu Vương sai`);
      else if (e3.kind === `bounty` && e3.bossTargets.length && E(t2.minLevel, 9, 98)) {
        let r4 = A(e3, t2, Date.UTC(2026, 0, 15));
        for (let i3 = t2.minLevel; i3 <= 98; i3++) if (!ht(r4, i3, r4.from).length) {
          n2.push(`${e3.id}: không có Yêu Vương đủ điều kiện cho cấp ${i3}`);
          break;
        }
      }
    }
    if (e3.packs !== void 0) {
      e3.packs.more !== void 0 && (!Array.isArray(e3.packs.more) || e3.packs.more.length > 5) && n2.push(`${e3.id}: tối đa 5 tầng lễ bao thêm`);
      let t3 = [[`day`, e3.packs.day], [`round`, e3.packs.round], ...(Array.isArray(e3.packs.more) ? e3.packs.more : []).map((e4, t4) => [`tầng ${t4 + 2}`, e4])];
      for (let [r4, i3] of t3) (!i3 || !E(i3.points, 0, 1e6) || !E(i3.tickets, 0, 1e3) || i3.tickets > 0 && ![`draw`, `board`].includes(e3.kind) || !Array.isArray(i3.items) || i3.items.length > 4 || i3.items.some((e4) => !Object.hasOwn(C, e4.id) || !E(e4.qty, 1, 9999)) || (r4.startsWith(`tầng`) ? !E(i3.phieu, 1, 1e5) : i3.phieu !== void 0)) && n2.push(`${e3.id}: lễ bao ${r4} không hợp lệ`);
    }
  }
  for (let e3 of [1, 2, 3, 4]) {
    let r3 = t2.events.filter((t3) => !t3.disabled && t3.slot === e3);
    r3.length > 2 && n2.push(`Khung${e3}: tối đa hai sự kiện`), r3.length && !r3.some(k) && n2.push(`Khung${e3}: cần có một sự kiện cày`), r3.filter(k).length > 1 && n2.push(`Khung${e3}: chỉ một sự kiện cày dùng ngân sách chung`);
  }
  t2.schedule !== void 0 && n2.push(...Bt(t2));
  for (let e3 of T) {
    let r3 = t2.minigames?.[e3];
    (!r3 || !E(r3.seconds, e3 === `memory` ? 120 : 90, e3 === `memory` ? 120 : 90) || !E(r3.minActions, 6, 60) || !Array.isArray(r3.rewardPoints) || r3.rewardPoints.length !== 3 || r3.rewardPoints.some((e4) => !E(e4, 0, 15)) || r3.rewardPoints.reduce((e4, t3) => e4 + t3, 0) > 40) && n2.push(`${e3}: luật trò chơi vượt ngân sách`);
  }
  return n2;
}
var Ut = [[`cuongHoaThach`, `hoPhuThach`, `kinhVan`], [`taiTaoTinh`, `onKiemThach`, `boiLinhDan`], [`kiemTinh`, `kinhVan`, `cuongHoaThach`], [`boiLinhDan`, `onKiemThach`, `taiTaoTinh`]], Wt = { cuongHoaThach: 2, taiTaoTinh: 2, kiemTinh: 3, hoPhuThach: 15, kinhVan: 15, boiLinhDan: 10, onKiemThach: 10 }, Gt = [[`leHoiThuThap`, `exchange`, 1, `Thu Thập Đổi Quà`, `Săn Yêu Vương và khám phá Nhân Hoàng Cổ Lăng, gom lễ vật để đổi quà tự chọn.`], [`leHoiPhucDuyen`, `draw`, 1, `Phúc Duyên Rút Thưởng`, `Tích vé từ hành trình, rút phúc duyên và nhận quà trước khi kỳ hội kết thúc.`], [`leHoiSanVuong`, `bounty`, 2, `Săn Vương Huyền Thưởng`, `Nhận huyền thưởng khi tự mình góp sức hạ Yêu Vương hợp cấp.`], [`leHoiCuuCung`, `grid`, 2, `Cửu Cung Trân Bảo`, `Chọn bảo vật đích, mở chín ô không lặp để tìm món mình mong.`], [`leHoiGhepBao`, `craft`, 3, `Ghép Bảo Vật`, `Gom ba mảnh lễ vật, ghép trọn bảo vật; mảnh dư đổi ba lấy một.`], [`leHoiLinhBan`, `board`, 3, `Linh Bàn Tầm Bảo`, `Gieo bước trên linh bàn, tích quà mỗi vòng và lĩnh bảo vật trong kỳ hội.`], [`leHoiHanhTrinh`, `journey`, 4, `Hành Trình Tuần`, `Chọn việc tu hành phù hợp, hoàn thành mốc để nhận lễ vật.`], [`leHoiDongTam`, `community`, 4, `Đồng Tâm Trấn Yêu`, `Cùng góp công trấn yêu; tự đạt mốc cá nhân rồi lĩnh lễ chung toàn máy chủ.`]], Kt = [`hoaDang`, `tuyetDa`, `hoaDang`, `tuyetDa`], I = { hoPhuThach: 15, kinhVan: 15, kiemTinh: 2.25, onKiemThach: 10, boiLinhDan: 10, hongMongTinh: 150, thaiVanCam: 20 }, qt = [`boiLinhDan`, `onKiemThach`], Jt = [[50, 2, []], [100, 1.85, [[`hongMongTinh`, 2]]], [200, 1.7, [[`hongMongTinh`, 3], [`thaiVanCam`, 20]]], [500, 1.5, [[`hongMongTinh`, 5], [`thaiVanCam`, 40]]]], Yt = (e2, t2, n2) => {
  let r2 = e2 - t2.reduce((e3, [t3, n3]) => e3 + I[t3] * n3, 0);
  return [...t2.map(([e3, t3]) => ({ id: e3, qty: t3 })), ...n2.map((e3) => ({ id: e3, qty: Math.floor(r2 / n2.length / I[e3]) }))];
};
function Xt(e2) {
  let t2 = Ut[e2 - 1].filter((e3) => I[e3] && !qt.includes(e3)).sort((e3, t3) => I[t3] - I[e3])[0], n2 = qt, r2 = (e3) => t2 ? [[t2, e3]] : [], [i2, ...a2] = Jt.map(([e3, t3, i3], a3) => ({ points: 0, tickets: 0, items: Yt(e3 * 5 * t3, a3 ? i3 : r2(6), n2), ...a3 ? { phieu: e3 } : {} }));
  return { day: { points: 0, tickets: 0, items: Yt(150, r2(3), [qt[(e2 - 1) % 2]]) }, round: i2, more: a2 };
}
function Zt(e2) {
  let n2 = ue.filter((t2) => t2.src.by === `event` && t2.src.ev === Kt[e2 - 1]);
  return [{ id: `biTich`, cost: 500, give: {}, limit: 1, group: `book`, choices: ae.map((e3) => be(e3.id)) }, { id: `vanPhap`, cost: 1500, give: { items: [{ id: ne, qty: 1 }] }, limit: 1, group: `book` }, { id: `matTich`, cost: 150, give: { items: [{ id: de, qty: 10 }] }, limit: 4, group: `pages` }, ...n2.map((e3, n3) => ({ id: e3.id, cost: Math.max(n3 === 0 ? 500 : 600, e3.src.by === `event` ? e3.src.cost : 800), give: { items: [{ id: t(e3.id), qty: 1 }] }, limit: 1, group: `cosmetic` })), ...Ut[e2 - 1].map((e3) => ({ id: e3, cost: Wt[e3], give: { items: [{ id: e3, qty: 1 }] }, limit: 9999, group: `material` }))];
}
var L = { enabled: true, minLevel: 15, revision: 1, rules: { daily: 100, boss: 60, hoangLang: 60, mini: 40, miniRuns: 3, budgetDays: 7, books: 1, pages: 40, freeMaterialShare: 0.1, pointPrice: 1, drawPrice: 20, drawTenPrice: 180, dayPhieu: 20, dayPoints: 110, roundPhieu: Jt[0][0], roundPoints: 300, premiumPrice: 200, premiumPoints: 220, boardSize: 24, boardLapPoints: 40, boardFeaturedLaps: 5, claimHours: 0 }, minigames: { fish: { seconds: 90, rewardPoints: [15, 15, 10], minActions: 12 }, memory: { seconds: 120, rewardPoints: [15, 15, 10], minActions: 12 }, runner: { seconds: 90, rewardPoints: [15, 15, 10], minActions: 20 } }, events: Gt.map(([e2, t2, n2, r2, i2]) => ({ id: e2, kind: t2, slot: n2, name: r2, desc: i2, art: `art/festival-${t2}`, stageArt: `art/festival-stage-${{ exchange: `craft`, bounty: `grid`, craft: `craft`, draw: `draw`, grid: `grid`, board: `board`, journey: `journey`, community: `board` }[t2]}`, featured: n2 === 2 || n2 === 4 ? `khungTuyetDa` : `khungHoaDang`, offers: Zt(n2), tasks: [{ key: `boss`, need: 2, points: 30 }, { key: `vault`, need: 1, points: 30 }, { key: `tide`, need: 1, points: 30 }, { key: `hoangLang`, need: 1, points: 30 }], packs: Xt(n2), milestones: [{ need: 200, points: 10 }, { need: 400, points: 20 }, { need: 600, points: 30 }], pool: [{ weight: 60, points: 5 }, { weight: 25, points: 10 }, { weight: 10, points: 20 }, { weight: 4, points: 50 }, { weight: 1, featured: true }], pity: 100, gridPrices: [20, 30, 40, 50, 60, 70, 80, 110, 140], communityTargets: [100, 250, 400] })) }, Qt = L, $t = structuredClone(L), en = () => $t, tn = (e2) => {
  $t = structuredClone(e2);
}, nn = [`war`, `worldBoss`, `tide`, `tienMinh`, `thanTuong`, `daoHoa`, `hoangLang`, `siege`, `thiDau`, `tinhVuc`], rn = { on: false }, an = { on: false }, on = { on: true }, R = { min: 1 }, sn = (e2) => qe(e2) < R.min ? R.min : 0, cn = { currency: `USD` }, ln = (e2) => e2 === `war` ? Le : e2 === `worldBoss` ? De : e2 === `tide` ? [Re] : e2 === `tienMinh` || e2 === `thanTuong` ? we[e2].slots : e2 === `daoHoa` ? ke : e2 === `hoangLang` ? Xe : e2 === `siege` ? Te : e2 === `tinhVuc` ? Pe : Ye, un = Object.fromEntries(nn.map((e2) => [e2, structuredClone(ln(e2))])), dn = (e2) => structuredClone(ln(e2)), fn = (e2) => structuredClone(un[e2]);
function pn(e2, t2) {
  let n2 = structuredClone(t2?.length ? [...t2] : un[e2]);
  if (e2 === `tide`) {
    Object.assign(Re, n2[0]);
    return;
  }
  let r2 = ln(e2);
  r2.splice(0, r2.length, ...n2);
}
function mn(e2) {
  Ze(e2?.lines), rn.on = !!e2?.pay, an.on = !!e2?.trade, on.on = !e2?.marketLtOff, R.min = e2?.ltVip ?? 1, cn.currency = e2?.topupCurrency ?? `USD`, Ie.on = !!e2?.tinhVuc, Ie.tag = e2?.tinhVuc?.tag ?? true, ie(e2?.sectsOff), me.code = e2?.region ?? `global`, y.upTo = e2?.realmOpen ?? 0, he(e2?.realmDays);
  for (let t2 of nn) pn(t2, e2?.slots?.[t2]);
}
var hn = [`from`, `to`, `open`, `weekly`, `cycle`, `rotate`], gn = /^\d{4}-\d{2}-\d{2}$/, z = (e2) => typeof e2 == `string` && gn.test(e2) && Number.isFinite(Date.parse(`${e2}T00:00:00Z`)) && (/* @__PURE__ */ new Date(`${e2}T00:00:00Z`)).toISOString().slice(0, 10) === e2 && e2 >= `2026-01-01` && e2 <= `2099-12-31`, _n = (e2) => {
  let t2 = (e3) => z(e3) ? e3 : void 0, n2 = t2(e2?.bigUpdate) ?? `2099-01-05`;
  return { bigUpdate: n2, tinhKhu: t2(e2?.tinhKhu) ?? `2026-11-10`, tinhKieu: t2(e2?.tinhKieu) ?? n2 };
};
function vn(e2) {
  let t2 = _n(e2);
  Ne.since = t2.tinhKhu, je.since = t2.tinhKieu;
}
var yn = (e2) => Object.fromEntries(hn.filter((t2) => e2[t2] !== void 0).map((t2) => [t2, e2[t2]])), B = (e2, t2) => {
  let n2 = { ...e2 };
  for (let e3 of hn) delete n2[e3];
  return { ...n2, ...structuredClone(yn(t2)) };
}, bn = (e2) => Date.parse(`${e2.slice(0, 10)}T00:00:00Z`) / 864e5, xn = (e2) => (Date.parse(`${e2.to.replace(` `, `T`)}:00Z`) - Date.parse(`${e2.from.replace(` `, `T`)}:00Z`)) / 864e5, Sn = (e2, t2) => `${ce(e2.slice(0, 10), t2)}${e2.slice(10)}`, Cn = new Set(ve.map((e2) => e2.key)), wn = (e2) => {
  let t2 = /^ruong(.+?)(Top)?$/.exec(e2)?.[1];
  return t2 && Cn.has(t2) ? t2 : void 0;
}, Tn = ve.find((e2) => e2.from === oe(i).from)?.key, En = /^(tichDuyen|leHoiTieu)\d{6}$/;
function Dn(e2) {
  let t2 = wn(e2);
  return s.has(e2) || t2 && t2 === Tn ? `shift` : o.has(e2) ? `rot` : ye.has(e2) || En.test(e2) || t2 && !fe.has(t2) ? `dodge` : null;
}
function On(e2, t2) {
  let r2 = Dn(e2.id);
  if (!r2 || t2 === `2099-01-05`) return;
  if (r2 === `rot`) return e2.weekly && e2.rotate ? { weekly: e2.weekly, rotate: { ...e2.rotate, from: n(t2) } } : void 0;
  if (!e2.from || !e2.to) return;
  if (r2 === `shift`) {
    let n2 = bn(t2) - bn(i);
    return { from: Sn(e2.from, n2), to: Sn(e2.to, n2) };
  }
  let a2 = m(e2.from, e2.to, oe(t2));
  return /^\d{6}$/.test(wn(e2.id) ?? ``) && xn(a2) < 8.9 ? null : a2;
}
function kn(e2, t2, n2) {
  let r2 = _n(t2?.marks).bigUpdate, i2 = new Set(Array.isArray(t2?.off) ? t2.off : []), a2 = t2?.win && typeof t2.win == `object` ? t2.win : {};
  return e2.map((e3) => {
    let t3 = Object.hasOwn(a2, e3.id) ? a2[e3.id] : void 0, o2 = t3 || n2.has(e3.id) ? void 0 : On(e3, r2), s2 = t3 ? B(e3, t3) : o2 ? B(e3, o2) : e3;
    return i2.has(e3.id) || o2 === null ? { ...s2, off: true } : s2;
  });
}
var V = (e2, t2, n2) => Number.isInteger(e2) && e2 >= t2 && e2 <= n2, An = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/;
function jn(e2, t2) {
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
  } else e2.cycle === void 0 ? !An.test(e2.from ?? ``) || !An.test(e2.to ?? ``) ? n2.push(`${t2}: from / to dạng "YYYY-MM-DD HH:mm" (giờ VN)`) : e2.from >= e2.to && n2.push(`${t2}: from phải trước to`) : n2.push(`${t2}: cycle chỉ đi kèm lịch hằng tuần (weekly)`);
  return n2;
}
var Mn = 120, Nn = { bigUpdate: `Ngày ra big update`, tinhKhu: `Ngày mở Tinh Khư`, tinhKieu: `Ngày mở Tinh Kiều` }, H = (e2) => !e2.open && !e2.weekly && !!e2.from && !!e2.to, U = (e2) => [Ke(e2.from), Ke(e2.to) + 59999], Pn = (e2, t2) => e2[0] <= t2[1] && t2[0] <= e2[1];
function Fn(e2, t2, n2) {
  let r2 = `Lịch ${e2}`;
  if (!n2) return [`${r2}: không có sự kiện này`];
  if (!t2 || typeof t2 != `object` || Array.isArray(t2)) return [`${r2}: khung không hợp lệ`];
  let i2 = B(n2, t2), a2 = jn(i2, r2), o2 = (e3) => e3.open ? `open` : e3.weekly ? `weekly` : `fixed`;
  !a2.length && (n2.kind === `topup` || n2.kind === `spend`) && o2(i2) !== o2(n2) && a2.push(`${r2}: dịp nạp / tiêu giữ kiểu lịch của nó (${o2(n2) === `open` ? `theo ngày khai mở` : o2(n2) === `weekly` ? `hằng tuần` : `cố định từ – đến`}) — chỉ đổi ngày`), !a2.length && [i2.from, i2.to, i2.rotate?.from].some((e3) => e3 !== void 0 && !(z(e3.slice(0, 10)) && Number(e3.slice(11, 13) || 0) < 24 && Number(e3.slice(14, 16) || 0) < 60)) && a2.push(`${r2}: ngày giờ phải có thật, trong 2026–2099`), !a2.length && H(i2) && xn({ from: i2.from, to: i2.to }) > Mn && a2.push(`${r2}: khung cố định dài tối đa ${Mn} ngày — kiểm lại năm`);
  let s2 = /^leHoi(Bang|Tieu)(\d{4})(\d{2})$/.exec(e2);
  return !a2.length && s2 && !(H(i2) && i2.from.slice(0, 7) === `${s2[2]}-${s2[3]}` && i2.to.slice(0, 7) === `${s2[2]}-${s2[3]}`) && a2.push(`${r2}: dòng của tháng ${s2[3]}/${s2[2]} — khung cố định nằm trong đúng tháng đó`), !a2.length && JSON.stringify(Ae(i2)) !== JSON.stringify(i2) && a2.push(`${r2}: dòng cũ có quà món chỉ hoạt động chủ phát (Hộ Phù, Hỗn Nguyên, Thần Thú Ấn…) — dời sang ngày mới thì tạo sự kiện mới ở Sự kiện & cửa hàng`), a2;
}
function In(e2, t2) {
  if (e2 === void 0) return { value: void 0, dropped: [] };
  if (!e2 || typeof e2 != `object`) return { value: void 0, dropped: [`lịch: không hợp lệ`] };
  let n2 = new Map(t2.map((e3) => [e3.id, e3])), r2 = [], i2 = {};
  for (let [t3, n3] of Object.entries(e2.marks && typeof e2.marks == `object` ? e2.marks : {})) Object.hasOwn(Nn, t3) && z(n3) ? (i2.marks ??= {})[t3] = n3 : r2.push(`lịch: mốc ${t3}`);
  for (let t3 of new Set(Array.isArray(e2.off) ? e2.off : [])) n2.has(t3) ? (i2.off ??= []).push(t3) : r2.push(`lịch: tắt ${t3}`);
  for (let [t3, a2] of Object.entries(e2.win && typeof e2.win == `object` ? e2.win : {})) Fn(t3, a2, n2.get(t3)).length ? r2.push(`lịch: khung ${t3}`) : (i2.win ??= {})[t3] = yn(a2);
  return { value: i2, dropped: r2 };
}
function Ln(e2, t2) {
  if (e2 === void 0) return [];
  if (!e2 || typeof e2 != `object` || Array.isArray(e2) || Object.keys(e2).some((e3) => ![`marks`, `off`, `win`].includes(e3))) return [`Lịch: chỉ có marks / off / win`];
  let n2 = [], r2 = new Map(t2.map((e3) => [e3.id, e3]));
  if (e2.marks !== void 0) {
    if (!e2.marks || typeof e2.marks != `object`) n2.push(`Lịch: mốc không hợp lệ`);
    else for (let [t3, r3] of Object.entries(e2.marks)) Object.hasOwn(Nn, t3) ? z(r3) || n2.push(`${Nn[t3]}: ngày thật dạng YYYY-MM-DD trong 2026–2099`) : n2.push(`Lịch: không có mốc "${t3}"`);
  }
  if (e2.off !== void 0 && (!Array.isArray(e2.off) || e2.off.length > 500 || new Set(e2.off).size !== e2.off.length)) n2.push(`Lịch: danh sách tắt là các id không trùng`);
  else for (let t3 of e2.off ?? []) r2.has(t3) || n2.push(`Lịch: tắt "${t3}" — không có sự kiện này`);
  if (e2.win !== void 0 && (!e2.win || typeof e2.win != `object` || Array.isArray(e2.win))) n2.push(`Lịch: khung không hợp lệ`);
  else for (let [t3, i2] of Object.entries(e2.win ?? {})) n2.push(...Fn(t3, i2, r2.get(t3)));
  return n2;
}
function Rn(e2) {
  let t2 = [], n2 = e2.filter((e3) => !e3.off && H(e3) && _e(e3)), r2 = new Map(e2.map((e3) => [e3.id, e3])), i2 = (e3) => `${e3.id} (${e3.from} → ${e3.to}${Dn(e3.id) === `shift` ? `, đợt ra mắt theo ngày ra bản` : ``})`;
  for (let e3 of [`topup`, `spend`]) {
    let r3 = n2.filter((t3) => t3.kind === e3);
    r3.forEach((n3, a3) => {
      for (let o2 of r3.slice(a3 + 1)) Pn(U(n3), U(o2)) && t2.push(`${i2(n3)} chồng ${i2(o2)} — mỗi lúc một thang ${e3 === `topup` ? `Tích Duyên` : `Tiêu Tiên Ngọc`} (hoàn cộng dồn); dời / tắt một dòng hoặc chọn ngày ra bản khác`);
    });
  }
  let a2 = e2.filter((e3) => e3.count === `evChest` && e3.kind === `task`);
  for (let n3 of a2) {
    let o2 = r2.get(`${n3.id}Top`), s2 = `Vạn Bảo Rương ${n3.id}`;
    if (o2 && (!!o2.off != !!n3.off || o2.from !== n3.from || o2.to !== n3.to) && t2.push(`${s2}: mốc và bảng ${o2.id} phải cùng khung, cùng bật / tắt`), n3.off || !H(n3) || !_e(n3)) continue;
    xn({ from: n3.from, to: n3.to }) < 8.9 && t2.push(`${s2}: dịp dưới 9 ngày — trần ngày 3 rương nên mua hết cần ≥ 8 ngày; chọn khung / ngày ra bản khác`);
    for (let e3 of a2) !e3.off && H(e3) && _e(e3) && e3.id > n3.id && Pn(U(e3), U(n3)) && t2.push(`${i2(n3)} chồng ${i2(e3)} — mỗi lúc một dòng rương (một điểm Vạn Bảo cho cả mốc lẫn bảng)`);
    let c2 = ve.find((e3) => e3.key === wn(n3.id));
    c2 && re(c2) && !e2.some((e3) => !e3.off && /^leHoiBang\d{6}$/.test(e3.id) && H(e3) && Pn(U(n3), U(e3))) && t2.push(`${s2}: mô tả hứa cộng điểm Lễ Hội Bảng của tháng mà không còn Lễ Hội Bảng nào đang chạy trong dịp — giữ / bật bảng của tháng đó, hoặc tắt / dời dịp rương`);
  }
  return t2;
}
function zn(e2, t2, n2) {
  let r2 = Ln(e2, t2);
  return r2.length ? r2 : Rn(n2());
}
function Bn(e2, t2, n2) {
  let r2 = [], i2 = new Map(e2.map((e3) => [e3.id, e3]));
  for (let e3 of t2) {
    let t3 = i2.get(e3.id);
    if (!t3) continue;
    let a2 = (e4) => e4.off ? { ...e4, off: void 0 } : e4, o2 = Be(a2(t3), n2), s2 = Be(a2(e3), n2);
    o2.live && s2.from !== o2.from && r2.push(`${e3.id}: đang mở — giữ nguyên giờ mở của đợt đang chạy (chỉ đổi giờ đóng hoặc tắt); sự kiện theo tuần / xoay vòng đổi giờ mở giữa đợt thì tiến độ đợt về 0, mốc nhận lại được`), t3.kind === `rank` && !t3.weekly && !o2.live && o2.to < n2 && s2.to > n2 && r2.push(`${e3.id}: bảng đua đã đóng — đã / sắp chốt một lần, mở lại không chốt nữa; tạo sự kiện mới (id mới) nếu muốn đua lại`);
  }
  return r2;
}
var Vn = structuredClone(Ce), W = structuredClone(v), G = structuredClone(ee), K = (e2) => Object.fromEntries(Object.entries(G).map(([t2, n2]) => [t2, e2.funds && Object.hasOwn(e2.funds, t2) && Array.isArray(e2.funds[t2]) ? e2.funds[t2] : n2.tiers])), Hn = new Set(W.map((e2) => e2.id));
function Un(e2, t2, n2) {
  e2.splice(0, e2.length, ...structuredClone(n2));
  for (let e3 of Object.keys(t2)) delete t2[e3];
  for (let n3 of e2) t2[n3.id] = n3;
}
var q = (e2) => Se(e2) || e2?.count === `evChest` || s.has(e2?.id) || ye.has(e2?.id) || /^tichDuyen\d{6}$/.test(e2?.id ?? ``), J = (e2) => !!e2?.chest;
function Y(e2) {
  let t2 = (e3, t3, n3, r2 = () => false) => {
    if (!e3) return t3;
    let i2 = Array.isArray(n3) ? n3 : [], a2 = /* @__PURE__ */ new Map(), o2 = new Set(t3.map((e4) => e4.id));
    for (let t4 of e3) a2.set(t4?.id, [...a2.get(t4?.id) ?? [], t4]);
    return [...t3.flatMap((e4) => !r2(e4) && a2.has(e4.id) ? a2.get(e4.id) : i2.includes(e4.id) ? [] : [e4]), ...e3.filter((e4) => !o2.has(e4?.id))];
  }, n2 = (e3) => /Pk\d$/.test(e3?.id ?? ``) && !Hn.has(e3.id);
  return { events: t2(e2.events?.filter((e3) => !q(e3)), Vn, e2.eventsOff, q), shop: t2(e2.shop?.filter((e3) => !J(e3) && !n2(e3)), W, e2.shopOff, J) };
}
var Wn = (e2, t2) => e2.filter((e3) => !t2.some((t3) => t3?.id === e3.id)).map((e3) => e3.id), Gn = (e2, t2) => {
  let n2 = new Map(t2.map((e3) => [e3.id, JSON.stringify(e3)]));
  return e2.filter((e3) => n2.get(e3?.id) !== JSON.stringify(e3));
}, X = (e2) => kn(Y(e2).events, e2.sched, new Set((e2.events ?? []).filter((e3) => e3 && !q(e3)).map((e3) => e3.id))), Kn = (e2, t2, n2) => {
  let r2 = zn(e2.sched, Y(e2).events, () => X(e2));
  return r2.length ? r2 : Bn(t2, X(e2), n2);
};
function qn(e2) {
  let { shop: t2 } = Y(e2);
  vn(e2.sched?.marks), Un(Ce, Oe, X(e2)), Un(v, l, t2);
  for (let [t3, n2] of Object.entries(K(e2))) ee[t3] = { metric: G[t3].metric, tiers: structuredClone(n2) };
  `open` in e2 && le(e2.open), `cfg` in e2 && mn(e2.cfg), e2.tz !== void 0 && te(e2.tz), tn(e2.festival ?? L);
}
var Jn = [`boost`, `login`, `topup`, `spend`, `exchange`, `task`, `rank`], Yn = /^[A-Za-z0-9_]{2,32}$/, Xn = (e2, t2) => typeof e2 == `string` && e2.trim().length > 0 && e2.length <= t2, Zn = 9999, Qn = 1e5, $n = 5e7, er = /* @__PURE__ */ new Set([...Object.values(C).filter((e2) => typeof e2.box?.set == `string`).map((e2) => e2.id), ...Object.values(Fe).filter((e2) => e2.offers.some((e3) => typeof C[e3.id]?.box?.set == `string`)).map((e2) => e2.token)]);
function Z(e2, t2, n2 = false) {
  if (!e2 || typeof e2 != `object`) return [`${t2}: thiếu phần quà`];
  let r2 = e2, i2 = [];
  if (r2.items !== void 0 && (!Array.isArray(r2.items) || r2.items.length > 10)) return [`${t2}: items tối đa 10 dòng`];
  for (let e3 of r2.items ?? []) {
    let n3 = typeof e3?.id == `string` && Object.hasOwn(C, e3.id) ? C[e3.id] : void 0;
    n3 ? e3.id === `vanThuLenh` ? i2.push(`${t2}: Vạn Thú Lệnh chỉ kiếm từ nhiệm vụ với thú theo hầu`) : n3.stack <= 1 || n3.kind === `quest` ? i2.push(`${t2}: "${e3.id}" không cộng dồn được hoặc là đồ nhiệm vụ`) : er.has(e3.id) ? i2.push(`${t2}: "${e3.id}" là hạp bộ PK / ấn đổi hạp — chỉ có ở hoạt động và quầy của nó`) : Je(e3.id) && i2.push(`${t2}: "${e3.id}" chỉ có ở Lễ Hội Tháng / Lễ Hội Bảng`) : i2.push(`${t2}: không có vật phẩm "${e3?.id}"`), V(e3?.qty, 1, Zn) || i2.push(`${t2}: số lượng "${e3?.id}" phải 1–${Zn}`);
  }
  return r2.khoa !== void 0 && !V(r2.khoa, 1, Qn) && i2.push(`${t2}: ngọc khoá 1–${Qn}`), r2.linhThach !== void 0 && !V(r2.linhThach, 1, $n) && i2.push(`${t2}: linh thạch 1–${$n}`), !n2 && !r2.items?.length && !r2.khoa && !r2.linhThach && i2.push(`${t2}: phần quà rỗng`), i2;
}
function tr(e2) {
  let t2 = `Sự kiện ${e2?.id ?? `?`}`, n2 = [];
  if (!e2 || typeof e2 != `object`) return [`Sự kiện không hợp lệ`];
  if (Yn.test(e2.id ?? ``) || n2.push(`${t2}: id 2–32 ký tự chữ / số / _`), Jn.includes(e2.kind) || n2.push(`${t2}: loại phải là ${Jn.join(` / `)}`), Xn(e2.name, 60) || n2.push(`${t2}: tên 1–60 ký tự`), Xn(e2.desc, 400) || n2.push(`${t2}: mô tả 1–400 ký tự`), e2.art !== void 0 && (typeof e2.art != `string` || !/^art\/[a-z0-9/_-]{1,60}$/.test(e2.art)) && n2.push(`${t2}: tranh không đúng dạng khoá (vd art/ev-hoadang)`), e2.regions !== void 0 && (!Array.isArray(e2.regions) || !e2.regions.length || !e2.regions.every((e3) => d.includes(e3))) && n2.push(`${t2}: regions là danh sách vùng ${d.join(` / `)} (vắng = mọi vùng)`), n2.push(...jn(e2, t2)), e2.off !== void 0 && n2.push(`${t2}: bật / tắt sự kiện ở trang Lịch sự kiện, không ghi \`off\` trong dòng`), e2.kind === `boost`) {
    let r3 = e2.mult;
    (!r3 || r3.tuVi === void 0 && r3.linhThach === void 0 && r3.drop === void 0) && n2.push(`${t2}: boost cần hệ số tuVi / linhThach / drop`);
    for (let e3 of [r3?.tuVi, r3?.linhThach, r3?.drop]) e3 !== void 0 && !(typeof e3 == `number` && e3 > 1 && e3 <= 2) && n2.push(`${t2}: hệ số nhân trong (1, 2] — nhiều sự kiện chồng nhau cũng không vượt ×2 (boostOf)`);
  }
  let r2 = (e3, r3) => {
    if (!Array.isArray(e3) || !e3.length || e3.length > 31) {
      n2.push(`${t2}: cần 1–31 ${r3}`);
      return;
    }
    e3.forEach((i2, a2) => {
      (!V(i2?.need, 1, 1e9) || a2 > 0 && i2.need <= e3[a2 - 1].need) && n2.push(`${t2}: ${r3} ${a2 + 1} phải là số nguyên dương, tăng dần`), n2.push(...Z(i2?.reward, `${t2} ${r3} ${a2 + 1}`));
    });
  };
  if ((e2.kind === `login` || e2.kind === `topup` || e2.kind === `spend` || e2.kind === `task`) && r2(e2.tiers, `mốc quà`), e2.kind === `task` && e2.premium !== void 0 && r2(e2.premium, `mốc Tôn Quý`), (e2.kind === `task` || e2.kind === `rank` && !e2.rank?.by) && !g.includes(e2.count) && n2.push(`${t2}: count phải là ${g.join(` / `)}`), e2.kind === `rank`) {
    let r3 = e2.rank;
    (!r3 || !V(r3.min, 1, 1e12)) && n2.push(`${t2}: rank cần min ≥ 1`), r3?.by !== void 0 && (!Ee.includes(r3.by) || e2.count !== void 0) && n2.push(`${t2}: rank.by phải là ${Ee.join(` / `)} (và không kèm count)`), !Array.isArray(r3?.top) || !r3.top.length || r3.top.length > 31 ? n2.push(`${t2}: rank cần 1–31 nhóm hạng`) : r3.top.forEach((e3, i2) => {
      (!V(e3?.upTo, 1, 1e3) || i2 > 0 && e3.upTo <= r3.top[i2 - 1].upTo) && n2.push(`${t2}: nhóm hạng ${i2 + 1}: upTo 1–1000, tăng dần`), n2.push(...Z(e3?.reward, `${t2} nhóm hạng ${i2 + 1}`));
    });
  }
  if (e2.kind === `exchange` || e2.exchange !== void 0) {
    let r3 = e2.exchange;
    r3 ? (Object.hasOwn(C, r3.token) ? e2.id === `vanThuThanThu` && e2.kind === `task` ? ((r3.token !== `vanThuLenh` || C[r3.token].event || !C[r3.token].noTrade || r3.chance !== 0 || !Array.isArray(r3.boss) || r3.boss.length !== 2 || r3.boss.some((e3) => e3 !== 0)) && n2.push(`${t2}: Vạn Thú Lệnh vĩnh viễn, chỉ kiếm từ nhiệm vụ`), (!Array.isArray(r3.offers) || r3.offers.length !== p.length || r3.offers.some((e3, t3) => {
      let n3 = p[t3];
      return !e3 || e3.cost !== n3.cost || e3.limit !== n3.limit || e3.give?.items?.length !== 1 || e3.give.items[0]?.id !== n3.id || e3.give.items[0]?.qty !== n3.qty || e3.give.khoa !== void 0 || e3.give.linhThach !== void 0;
    })) && n2.push(`${t2}: quầy Vạn Thú dùng đúng bảng giá/lượt đã cân bằng`)) : C[r3.token].event !== e2.id && n2.push(`${t2}: vật liệu phải thuộc riêng sự kiện này để tự thu hồi khi hết hạn`) : n2.push(`${t2}: không có vật phẩm sự kiện "${r3.token}"`), typeof r3.chance == `number` && r3.chance >= (e2.id === `vanThuThanThu` ? 0 : Number.MIN_VALUE) && r3.chance <= 1 || n2.push(`${t2}: tỉ lệ rơi không hợp lệ`), (!Array.isArray(r3.boss) || r3.boss.length !== 2 || !V(r3.boss[0], 0, 999) || !V(r3.boss[1], r3.boss[0], 999)) && n2.push(`${t2}: Yêu Vương rơi [ít nhất, nhiều nhất]`), !Array.isArray(r3.offers) || !r3.offers.length || r3.offers.length > 31 ? n2.push(`${t2}: cần 1–31 mục đổi`) : r3.offers.forEach((e3, r4) => {
      (!V(e3?.cost, 1, 1e6) || !V(e3?.limit, 1, 9999)) && n2.push(`${t2} mục đổi ${r4 + 1}: giá và lượt là số nguyên dương`), n2.push(...Z(e3?.give, `${t2} mục đổi ${r4 + 1}`));
    })) : n2.push(`${t2}: thiếu bảng đổi`);
  }
  return n2.length || (JSON.stringify(Ae(e2)) !== JSON.stringify(e2) && n2.push(`${t2}: quà miễn phí / mục đổi có món chỉ hoạt động chủ phát (Hộ Phù, Hỗn Nguyên, Thần Thú Ấn…) hoặc món trả phí (Thải Vân Cẩm) — bỏ món đó; bảng gốc quy ra ngọc khoá`), [...e2.tiers ?? [], ...e2.premium ?? []].some((e3) => (e3.reward.items ?? []).some((e4) => e4.id === `hopTienKhi` && e4.qty > 2)) && n2.push(`${t2}: mỗi mốc tối đa 2 Tiên Khí Hạp (\`capTien\`)`)), n2;
}
var nr = pe.map((e2) => e2.id);
function Q(e2, t2, n2, r2 = K({})) {
  let i2 = `Mục ${e2?.id ?? `?`}`, a2 = [];
  if (!e2 || typeof e2 != `object`) return [`Mục cửa hàng không hợp lệ`];
  Yn.test(e2.id ?? ``) || a2.push(`${i2}: id 2–32 ký tự chữ / số / _`), nr.includes(e2.tab) || a2.push(`${i2}: thẻ phải là ${nr.join(` / `)}`), e2.give?.items?.length === 1 && e2.give.items[0].id in se && a2.push(`${i2}: hạp trang bị không bán lẻ — chỉ đi trong gói nhiều món / quà`), e2.name !== void 0 && !Xn(e2.name, 60) && a2.push(`${i2}: tên tối đa 60 ký tự`), V(e2.price, 1, 1e6) || a2.push(`${i2}: giá là số nguyên dương`), (!Array.isArray(e2.pay) || !e2.pay.length || !e2.pay.every((e3) => e3 === `ngoc` || e3 === `khoa` || e3 === `phieu`) || new Set(e2.pay).size !== e2.pay.length || e2.pay.includes(`phieu`) && e2.pay.length > 1) && a2.push(`${i2}: trả bằng ngoc / khoa, hoặc chỉ phieu`), (!e2.limit || ![`day`, `week`, `ever`].includes(e2.limit.per) || !V(e2.limit.n, 1, 9999)) && a2.push(`${i2}: giới hạn { per: day / week / ever, n ≥ 1 }`), e2.stock !== void 0 && ((![`day`, `week`].includes(e2.stock.per) || !V(e2.stock.n, 1, 1e6)) && a2.push(`${i2}: kho chung { per: day / week, n ≥ 1 }`), (e2.pay?.length !== 1 || e2.pay[0] !== `ngoc`) && a2.push(`${i2}: hàng hữu hạn chỉ bán bằng Tiên Ngọc thường`)), e2.event !== void 0 && !t2.some((t3) => t3.id === e2.event) && a2.push(`${i2}: không có sự kiện "${e2.event}"`), e2.pass !== void 0 && !t2.some((t3) => t3.id === e2.pass && t3.kind === `task` && t3.premium?.length) && a2.push(`${i2}: pass phải trỏ tới sự kiện task có hàng Tôn Quý`);
  let o2 = !!t2.find((t3) => t3.id === e2.pass)?.rotate;
  if (e2.pass !== void 0 && (o2 ? e2.limit?.per !== `week` || e2.limit.n !== 1 || e2.passLv !== void 0 : e2.limit?.per !== `ever` || e2.limit.n !== 1) && a2.push(`${i2}: Lệnh Bài chỉ mua một lần (limit ever 1; Lệnh Bài xoay vòng: week 1, không Thăng Mốc kèm)`), e2.vip !== void 0 && !V(e2.vip, 1, 20) && a2.push(`${i2}: VIP 1–20`), e2.was !== void 0 && !(V(e2.was, 1, 1e6) && e2.was > e2.price) && a2.push(`${i2}: giá gạch phải cao hơn giá bán`), e2.fund !== void 0 && (e2.limit?.per !== `ever` || e2.limit.n !== 1) && a2.push(`${i2}: quỹ chỉ mua một lần (limit ever 1)`), e2.fund !== void 0 && !Ue(e2.id)) a2.push(`${i2}: quỹ phải có bảng mốc FUNDS cùng id`);
  else if (e2.fund !== void 0) {
    let t3 = w(e2.id, r2[e2.id]) / Ve(e2.price);
    (e2.pay?.length !== 1 || e2.pay[0] !== `phieu`) && a2.push(`${i2}: quỹ chỉ trả Kim Phiếu`), (e2.give?.items?.length || e2.give?.khoa || e2.give?.linhThach) && a2.push(`${i2}: quỹ không trao đồ lúc mua — quà nằm ở mốc FUNDS (give khác rỗng làm hoàn vượt dải)`), t3 >= b[0] && t3 <= b[1] || a2.push(`${i2}: quỹ hoàn ${t3.toFixed(1)}× giá — phải trong ${b[0]}–${b[1]}×`);
  }
  e2.ramp !== void 0 && (e2.ramp !== true && !V(e2.ramp, 2, Ge.length) || e2.limit?.per === `ever` || e2.unlimited || e2.stock || e2.event || e2.vip || e2.pass || e2.fund || e2.bt !== void 0) && a2.push(`${i2}: giá tăng dần chỉ cho mục ngày / tuần thường (không trọn đời, không trần, kho chung, sự kiện, Tiên Duyên)`), e2.bt !== void 0 && (!V(e2.bt, 1, 30) || e2.limit?.per !== `ever` || e2.limit.n !== 1) && a2.push(`${i2}: Lễ Bao Đột Phá: bt = cảnh giới ≥ 1, limit ever 1`);
  let s2 = l[e2.id];
  for (let t3 of [`offer`, `seg`, `tier`, `bt`, `gv`, `pass`, `passLv`, `fund`, `back`]) s2 && s2[t3] !== void 0 && e2[t3] !== s2[t3] && a2.push(`${i2}: không đổi / bỏ cờ ${t3} của mục gốc`);
  return e2.offer !== void 0 && (!_.includes(e2.offer) || e2.pay?.length !== 1 || e2.pay[0] !== (e2.tier === 5 ? `phieu` : `ngoc`) || !e2.was || e2.ramp || e2.stock || e2.unlimited) && a2.push(`${i2}: Tiên Thương: offer hợp lệ, chỉ ngọc thường (tầng 5: chỉ Kim Phiếu), có was, không ramp / stock / unlimited`), e2.seg !== void 0 && (e2.offer === void 0 || e2.seg !== 0 && e2.seg !== 2 || n2.some((t3) => t3 !== e2 && t3?.offer === e2.offer && t3.seg === e2.seg)) && a2.push(`${i2}: seg (0 / 2) chỉ cho gói Tiên Thương, mỗi loại một gói mỗi nhóm`), e2.firstOf !== void 0 && (e2.firstOf === e2.id || !n2.some((t3) => t3?.id === e2.firstOf) || e2.limit?.per !== `ever` || e2.limit.n !== 1 || e2.was === void 0) && a2.push(`${i2}: ưu đãi lần đầu: firstOf = id một mục khác, limit ever 1, có giá gạch`), e2.passLv !== void 0 && !V(e2.passLv, 1, 30) && a2.push(`${i2}: Thăng Mốc: passLv 1–30 mốc mỗi lần mua`), a2.push(...Z(e2.give, i2, e2.fund === true || e2.ltHour === true || e2.passLv !== void 0)), a2;
}
function rr(e2, t2 = v) {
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
      if (n2.push(...o3), !o3.length) for (let i3 of t3.reward.items ?? []) !a2.has(i3.id) && !Number.isFinite(ze(i3.id)) && n2.push(`${e3} mốc ${r3 + 1}: "${i3.id}" không bán lẻ ở Trân Bảo Các — quỹ chỉ trả món có giá lẻ thật (BALANCE §4.240)`);
    });
    let o2 = (t2.find((e4) => e4?.id === r2) ?? W.find((e4) => e4.id === r2))?.price;
    if (!n2.length && o2) {
      let t3 = w(r2, i2) / Ve(o2);
      t3 >= b[0] && t3 <= b[1] || n2.push(`${e3}: hoàn ${t3.toFixed(1)}× giá — phải trong ${b[0]}–${b[1]}× (kể cả khi mục quỹ đã gỡ khỏi kệ)`);
    }
  }
  return n2;
}
function ir(e2) {
  let t2 = [], n2 = K(e2);
  for (let [e3, r2] of Object.entries(ee)) {
    let i2 = n2[e3] ?? [];
    i2.length < r2.tiers.length || r2.tiers.some((e4, t3) => e4.need !== i2[t3]?.need) ? t2.push(`Quỹ ${e3}: người đã mua giữ mốc theo thứ tự — chỉ đổi quà hoặc nối mốc vào cuối (giữ đủ mốc cũ, đúng "cần")`) : r2.tiers.forEach((n3, r3) => {
      w(e3, [i2[r3]]) < w(e3, [n3]) && t2.push(`Quỹ ${e3} mốc ${r3 + 1}: không giảm quà mốc đang chạy (người mua đã trả theo trị giá đang hiện) — chỉ giữ hoặc tăng`);
    });
  }
  return t2;
}
function ar(e2, t2, n2) {
  let r2 = [];
  for (let i2 of t2) {
    let t3 = e2.find((e3) => e3.id === i2.id);
    if (!t3 || !Be(t3, n2).live) continue;
    for (let e3 of [`tiers`, `premium`]) {
      let n3 = t3[e3] ?? [], a3 = i2[e3] ?? [];
      (a3.length < n3.length || n3.some((e4, t4) => e4.need !== a3[t4].need)) && r2.push(`${i2.id}: đang mở — ${e3} chỉ được đổi quà hoặc nối mốc vào cuối (giữ đủ mốc cũ, đúng thứ tự, đúng "cần")`);
    }
    let a2 = t3.exchange?.offers ?? [], o2 = i2.exchange?.offers ?? [], s2 = (e3) => (e3.items ?? []).map((e4) => e4.id).join();
    (o2.length < a2.length || a2.some((e3, t4) => s2(e3.give) !== s2(o2[t4].give))) && r2.push(`${i2.id}: đang mở — mục đổi chỉ được đổi giá / lượt hoặc nối vào cuối (giữ đủ mục cũ, đúng thứ tự, đúng món)`);
  }
  return r2;
}
function or(e2) {
  let t2 = [`events`, `shop`].filter((t3) => e2[t3] !== void 0 && !Array.isArray(e2[t3]));
  t2.length && (e2 = { ...e2, ...Object.fromEntries(t2.map((e3) => [e3, void 0])) });
  let n2 = In(e2.sched, Y(e2).events);
  n2.dropped.length && (e2 = { ...e2, sched: n2.value });
  let r2 = [...t2.map((e3) => `cả phần ${e3}: không phải danh sách`), ...n2.dropped];
  if (!$(e2).length) return { value: e2, dropped: r2 };
  let i2 = (e3, t3, n3) => {
    let i3 = /* @__PURE__ */ new Set();
    return (e3 ?? []).forEach((e4, a3, o3) => {
      let s3 = o3.findIndex((t4) => t4?.id === e4?.id) === a3 ? t3(e4) : [`trùng id`];
      s3.length && (i3.add(e4), r2.push(`${n3} ${e4?.id ?? `?`}: ${s3[0]}`));
    }), i3;
  }, a2 = { ...e2 }, o2 = i2(a2.events, (e3) => q(e3) ? [] : tr(e3), `sự kiện`);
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
  let s2 = [[`mốc quỹ`, { funds: void 0 }, () => a2.funds === void 0 ? [] : rr(a2.funds, Y(a2).shop)], [`lễ hội`, { festival: void 0 }, () => a2.festival === void 0 ? [] : Vt(a2.festival)], [`Trân Bảo Các`, { shop: void 0, shopOff: void 0 }, () => $(a2)], [`sự kiện`, { events: void 0, eventsOff: void 0 }, () => $(a2)]];
  for (let [e3, t3, n3] of s2) {
    let i3 = n3();
    i3.length && (r2.push(`cả phần ${e3}: ${i3[0]}`), a2 = { ...a2, ...t3 });
  }
  return { value: a2, dropped: r2 };
}
function $(e2) {
  let t2 = [];
  if (e2.festival !== void 0 && t2.push(...Vt(e2.festival)), e2.events !== void 0 && (!Array.isArray(e2.events) || e2.events.length > 250)) return [`events: tối đa 250 sự kiện`];
  if (e2.shop !== void 0 && (!Array.isArray(e2.shop) || e2.shop.length > 600)) return [`shop: tối đa 600 mục`];
  let { events: n2, shop: r2 } = Y(e2);
  for (let [e3, i3] of [[`sự kiện`, n2], [`mục cửa hàng`, r2]]) {
    let n3 = i3.map((e4) => e4?.id), r3 = n3.find((e4, t3) => n3.indexOf(e4) !== t3);
    r3 && t2.push(`Trùng id ${e3} "${r3}"`);
  }
  for (let e3 of n2) q(e3) || t2.push(...tr(e3));
  e2.funds !== void 0 && t2.push(...rr(e2.funds, r2));
  let i2 = K(e2.funds && typeof e2.funds == `object` ? e2 : {});
  for (let e3 of r2) t2.push(...Q(e3, n2, r2, i2));
  return t2.length || t2.push(...We(r2)), t2;
}
export { xt as $, kn as A, vt as At, fn as B, _n as C, A as Ct, Ln as D, Rt as Dt, zn as E, Ot as Et, nn as F, en as G, sn as H, an as I, tt as J, tn as K, R as L, on as M, rn as N, vn as O, N as Ot, cn as P, bt as Q, mn as R, On as S, Dt as St, Bn as T, F as Tt, Qt as U, dn as V, L as W, Qe as X, T as Y, zt as Z, X as _, ft as _t, or as a, Vt as at, V as b, P as bt, rr as c, k as ct, Gn as d, ct as dt, Tt as et, K as f, $e as ft, Z as g, mt as gt, Kn as h, lt as ht, qn as i, ut as it, B as j, Ct as jt, yn as k, jt as kt, $ as l, Nt as lt, Wn as m, kt as mt, G as n, j as nt, q as o, gt as ot, Y as p, st as pt, nt as q, W as r, ht as rt, ir as s, _t as st, Vn as t, Lt as tt, ar as u, et as ut, In as v, dt as vt, Rn as w, St as wt, Dn as x, M as xt, jn as y, Pt as yt, pn as z };
