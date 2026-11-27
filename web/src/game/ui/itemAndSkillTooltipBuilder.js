// Thiên Kiếp Lục — src/game/ui/itemAndSkillTooltipBuilder.js
import { at as localCancelQuestPath } from "../network/net.js";
import { in as e } from "../data/nguyenThan.js";
import { $c as t, Fh as n, Gh as r, Hh as i, Kh as a, Lh as o, Oh as ee, Qp as s, Qs as c, Th as te, Uh as ne, Vh as l, Wh as u, fm as d, qh as f } from "../data/maps.js";
import { Qr as p, ci as m, wi as h } from "../data/tongVan.js";
import { B as g, F as _, I as re, L as ie, R as v, b as y } from "../data/contentRef.js";
import { xr as b, yr as x } from "../data/activityDrops.js";
import { K as S, n as C } from "../data/traits.js";
import { o as w, u as T } from "../network/track.js";
import { n as E, o as D } from "../data/artIndex.js";
import { s as ae } from "../core/settings.js";
import { _ as O, d as k } from "../core/i18nTranslator.js";
import { c as oe, r as A, u as se } from "../core/gameSessionStore.js";
import { i as ce, o as j } from "../core/phaserSceneBridge.js";
import { y as M } from "../hud/social.js";
import { f as N } from "../core/windowManagerStore.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import { a as F } from "../data/shared.js";
import { J as I, Ja as L, Ka as R, Ua as z, Wa as B, o as V, yo as H } from "../network/net.js";
import { a as U, l as W, s as G, t as le } from "./copy.js";
import "../core/assets.js";
import { n as K, t as q } from "./pct.js";
var J = { gear: `var(--text)`, quest: `#f0c860`, consumable: `#4ccb8a`, material: `#b8b0a0` }, Y = (e2) => {
  let t2 = `quality/slot-${e2}`;
  return e2 !== void 0 && e2 >= 0 && D(t2) ? E(t2) : void 0;
}, ue = { material: 0, consumable: 1, gear: 2, quest: 4 }, de = [0, 0, 1, 2, 3, 3, 4, 4, 5, 5], fe = (e2) => {
  let t2 = c[e2.id];
  return t2?.kind === `gear` ? Y(e2.q ?? t2.fixedRarity ?? 0) : t2?.gem ? Y(de[t2.gem.grade - 1]) : void 0;
}, X = (e2) => {
  let n2 = c[e2.id];
  return n2?.kind === `gear` ? t(e2.q ?? n2.fixedRarity ?? 0).color : n2?.gem ? s(n2.gem.el).color : n2 ? J[n2.kind] : `var(--text)`;
}, pe = (e2) => e2 <= -5 ? `#9a958a` : e2 <= -2 ? `#6fcf6a` : e2 <= 1 ? `var(--text)` : e2 <= 3 ? `#f0a020` : `#ff5040`, me = { kim: `tinh-phach-kim`, moc: `tinh-phach-moc`, thuy: `tinh-phach-thuy`, hoa: `tinh-phach-hoa`, tho: `tinh-phach-tho` }, he = { thoSan: `high-shot`, thuSinh: `open-book`, duocDong: `mortar`, coNhi: `hood`, theGia: `gem-pendant` }, ge = [`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `0`, `-`, `=`], _e = [{ label: `ui.settings.keys.fight`, icon: `crossed-swords`, rows: [[`ui.keys.kbd.move`, [`ui.keys.move`]], [`ui.keys.kbd.attack`, [`ui.keys.attack`]], [`1 – 0  -  =`, [`ui.hotbar.aria`]], [`Tab`, [`ui.keys.target`]], [`F`, [`ui.keys.talk`]], [`R`, [`ui.auto.on`]], [`T`, [`ui.keys.meditate`]], [`B`, [`ui.win.tuLuyen`]], ["`", [`ui.pt.key`]], [`Space`, [`ui.menu.ride`]]] }, { label: `ui.settings.keys.windows`, icon: `open-book`, rows: [[`C · K · I`, [`ui.win.character`, `ui.win.skills`, `ui.win.inventory`]], [`L · M · O`, [`ui.win.quests`, `ui.win.map`, `ui.win.settings`]], [`J · U · N`, [`ui.win.bosses`, `ui.win.market`, `ui.win.mail`]], [`G · H · Y`, [`ui.win.guild`, `ui.win.rank`, `ui.win.friends`]], [`E · Q`, [`ui.win.companion`, `ui.win.arena`]], [`P · X · V · Z`, [`ui.win.welfare`, `ui.win.activity`, `ui.win.treasure`, `ui.win.topup`]], [`F1`, [`ui.win.codex`]]] }, { label: `ui.settings.keys.other`, icon: `chat-bubble`, rows: [[`Enter`, [`ui.chat.aria`]], [`Esc`, [`ui.keys.esc`]]] }], Z = `@mouse`, ve = { "ui.keys.kbd.move": [`WASD`, `← ↑ ↓ →`, Z], "ui.keys.kbd.attack": [Z], "`": ["`", `ui.keys.kbd.backtick`] }, ye = (e2, t2) => (ve[e2] ?? [e2]).map((e3) => e3.startsWith(`ui.`) ? { text: t2(e3), kbd: false } : { text: e3, kbd: true }), be = (e2, t2) => e2.map((e3) => t2(e3)).join(` · `);
function xe(e2) {
  let t2 = A.hotbar?.[e2];
  t2 && (t2.t === `skill` ? j.scene?.ctrl.castSkill(t2.id) : Ee(t2.id));
}
var Se = (e2) => {
  M.inspectPending = true, M.inspectFor = e2, V(`inspect`, { name: e2 });
}, Q = 0;
function Ce(e2) {
  M.peekFor === e2 && (M.peek?.name === e2 || performance.now() - Q < 2e3) || (M.peekFor = e2, Q = performance.now(), V(`inspect`, { name: e2 }));
}
function we(e2) {
  e2.forEach((e3, t2) => setTimeout(() => V(`partyInvite`, { name: e3 }), t2 * 1600));
}
function Te(e2) {
  let t2 = I.channel;
  if (t2 === `whisper` && !I.whisperTo) {
    N.hint = O(`ui.hint.whisperFirst`);
    return;
  }
  V(`chat`, t2 === `whisper` ? { ch: t2, to: I.whisperTo, text: ``, link: e2 } : { ch: t2, text: ``, link: e2 });
}
function Ee(e2) {
  let t2 = H(`useItem`);
  if (t2) {
    N.hint = t2;
    return;
  }
  let n2 = A.inventory?.find((t3) => t3.id === e2);
  if (!n2) {
    N.hint = O(`ui.hint.outOf`, { name: c[e2] ? P.item(e2) : O(`ui.item.generic`) });
    return;
  }
  V(`useItem`, { uid: n2.uid });
}
function De(e2, t2) {
  let [n2, r2 = ``] = t2.split(`:`);
  if (n2 === `hotbar`) {
    let t3 = Number(r2);
    Number.isInteger(t3) && t3 !== e2 && V(`hotbar`, { slot: e2, from: t3 });
    return;
  }
  let i2 = null;
  if (n2 === `skill` && v(r2)) i2 = { t: `skill`, id: r2 };
  else if (n2 === `item`) {
    let e3 = A.inventory?.find((e4) => e4.uid === r2);
    e3 && c[e3.id]?.use && (i2 = { t: `item`, id: e3.id });
  }
  i2 && (V(`hotbar`, { slot: e2, entry: i2 }), ae.hotbarPage2 = e2 >= 8);
}
var $ = (localAutoMode) => {
  let e2 = H(`auto`);
  if (e2) {
    N.hint = e2;
    return;
  }
  localCancelQuestPath(), j.scene?.ctrl.stop(), j.scene?.ctrl.flush(true), V(`auto`, [`near`, `boss`, `player`].includes(localAutoMode) ? { on: true, prio: localAutoMode } : { toggle: true }), w(`auto_combat_toggle`, { map_id: T(), is_auto_mode: S(!A.auto), hp_potion_auto: S(y(A).hp > 0) });
}, Oe = () => {
  if (!A.sword) {
    N.hint = O(`ui.sword.locked`, { level: P.level(15) });
    return;
  }
  V(`ride`, { on: !ce.ride });
}, ke = () => {
  let e2 = H(`meditate`);
  if (e2) {
    N.hint = e2;
    return;
  }
  V(`meditate`, { toggle: true });
};
function Ae(t2, s2) {
  if (t2 === `daoVuc`) return je();
  let c2 = B(t2);
  if (!c2) return null;
  let p2 = s2 && ie(s2.id) === t2 ? re(s2) : R(t2), m2 = Math.max(1, p2), h2 = p2 ? _[t2] || g[t2] ? O(`ui.tip.skillLevel`, { n: p2, max: c2.maxLevel }) : O(`ui.tip.skillTier`, { n: p2, max: c2.maxLevel }) : _[t2] ? O(`ui.tip.noArtifact`) : g[t2] ? O(`ui.skill.legendNotPicked`) : O(`ui.tip.notLearned`), v2 = _[t2] ? O(`ui.tip.artifactSkill`) : g[t2] ? O(`ui.skill.legend`) : c2.basic ? O(`ui.skill.type.basic`) : c2.type === `passive` ? O(`ui.skill.type.passive`) : c2.type === `ultimate` ? O(`ui.skill.type.ultimate`) : O(`ui.skill.type.active`), y2 = [{ text: P.skillDesc(t2), tone: `muted` }];
  if (c2.power && y2.push({ text: O(`ui.tip.power`, { pct: q(f(c2, m2)) }) + (c2.hits ? O(`ui.tip.hits`, { n: c2.hits }) : ``) + (p2 && p2 < c2.maxLevel ? O(`ui.tip.powerNext`, { pct: q(f(c2, m2 + 1)) }) : ``), tone: s2 ? `accent` : void 0 }), c2.zone) {
    let e2 = c2.zone.power;
    y2.push({ text: `${O(`ui.tip.power`, { pct: q(e2 * i(c2, m2)) })} ${O(`ui.tip.every`, { n: k(c2.zone.tickMs / 1e3) })}${p2 && p2 < c2.maxLevel ? O(`ui.tip.powerNext`, { pct: q(e2 * i(c2, m2 + 1)) }) : ``}` });
  }
  if (c2.basic && y2.push({ text: `${O(`ui.skill.stat.pen`)} ${q(ee(c2, m2))} · ${O(`ui.skill.stat.finisher`, { n: c2.basic.combo })} ×${k(c2.basic.finisher)}` }), c2.heal && y2.push({ text: O(`ui.tip.heal`, { pct: K(ne(c2, m2)) }), tone: s2 ? `success` : void 0 }), c2.passive) {
    for (let [e2, t3] of Object.entries(n(c2, m2))) y2.push({ text: W(e2, t3) });
    c2.passive.lowHp && y2.push({ text: O(`ui.tip.lowHp`, { pct: q(b) }), tone: `faint` }), c2.passive.fullHp && y2.push({ text: O(`ui.tip.fullHp`, { pct: q(x) }), tone: `faint` }), c2.passive.vs && y2.push({ text: O(`ui.tip.vs`, { pct: K(o(c2, m2)), list: c2.passive.vs.ids.map((e2) => P.effect(e2)).join(` / `) }) }), (c2.passive.procs ?? []).forEach((e2, n2) => {
      y2.push({ text: `⚡ ${P.skillProc(t2, n2, e2.desc)}`, tone: `warn` }), e2.effect && d[e2.effect.id] && y2.push({ text: U(e2.effect.id, e2.effect.durationMs ?? 0), tone: `faint` });
    });
  }
  for (let e2 of c2.effects ?? []) y2.push({ text: d[e2.id] ? `${U(e2.id, z(e2, m2))}${e2.chance ? ` (${q(e2.chance)})` : ``}` : e2.id });
  if (c2.type !== `passive` && (c2.power || c2.zone || c2.meteors)) {
    let t3 = e(c2.element, c2.variant);
    y2.push({ text: O(`ui.tip.affinity`, { pct: q(t3.chance), label: P.mark(t3) }), tone: d[t3.effect].color }), y2.push({ text: U(t3.effect, t3.durationMs, P.mark(t3)), tone: `faint` });
  }
  if (c2.type !== `passive` && y2.push({ text: O(`ui.tip.mp`, { mp: a(c2, m2, F(A)), cd: k(Math.round(l(c2, A.stats?.cdr ?? 0) / 100) / 10) }) + (c2.castMs ? O(`ui.tip.cast`, { n: k(c2.castMs / 1e3) }) : ``), tone: `faint` }), te[t2]) {
    let e2 = C(c2, p2);
    e2.length && y2.push({ text: O(`ui.tip.traits`, { list: e2.map((e3) => O(`ui.trait.${e3}`)).join(` · `) }), tone: `accent` });
    let t3 = u(c2, A.realm ?? 0);
    p2 && p2 < c2.maxLevel && y2.push({ text: p2 < t3 ? O(`ui.tip.nextCost`, { n: r(c2, p2 + 1) }) : O(`ui.tip.capNow`, { cap: t3, max: c2.maxLevel }), tone: `faint` });
  }
  return _[t2] ? y2.push({ text: `${O(p2 ? `ui.tip.artifactLevelNote` : `ui.tip.artifactWear`)} · ${O(`ui.tip.maxLevel`, { n: 5 })}`, tone: `muted` }) : p2 || y2.push({ text: O(`ui.tip.unlockAtLevel`, { level: P.levelShort(c2.unlock) }), tone: `muted` }), { head: { icon: c2.icon, tint: c2.type === `ultimate` ? `#e09a18` : void 0, title: P.skill(t2), right: h2, band: c2.type === `ultimate` ? `#f2b134` : void 0, sub: O(`ui.tip.skillMeta`, { kind: v2, el: c2.variant ? P.variant(c2.variant) : P.element(c2.element) }) }, lines: y2 };
}
function je() {
  let e2 = A.dv, t2 = B(m);
  if (!e2 || !t2?.zone) return null;
  let n2 = h(e2), r2 = [{ text: P.effectDesc(p[e2.el].id), tone: `muted` }];
  return e2.el2 && n2.sub && r2.push({ text: O(`ui.dv.subLine`, { name: L(e2.el2), n: n2.sub }), tone: `accent` }), r2.push({ text: O(`ui.dv.skillStats`, { r: k(t2.zone.radius), s: k(t2.zone.durationMs / 1e3), n: n2.main + n2.sub }) }), r2.push({ text: O(`ui.dv.bossHalf`), tone: `faint` }), r2.push({ text: O(`ui.tip.mp`, { mp: 0, cd: k(Math.round(l(t2, A.stats?.cdr ?? 0) / 100) / 10) }), tone: `faint` }), { head: { icon: t2.icon, title: L(e2.el), right: O(`ui.dv.tierN`, { n: e2.br + 1 }), sub: O(`ui.tl.tab.daoVuc`) }, lines: r2 };
}
function Me(e2, t2, n2) {
  let r2 = d[e2];
  if (!r2) return null;
  let i2 = [{ text: P.effectDesc(e2), tone: `muted` }];
  if (r2.mods) for (let [e3, n3] of Object.entries(r2.mods)) i2.push({ text: W(e3, n3 * (r2.perStack ? t2 : 1)) });
  let a2 = G(e2, { mods: false });
  return a2 && i2.push({ text: a2, tone: `faint` }), { head: { icon: r2.icon, iconColor: r2.color, tint: r2.kind === `debuff` ? `#e04040` : void 0, title: `${P.effect(e2)}${t2 > 1 ? ` ×${t2}` : ``}`, titleColor: r2.color, band: r2.color, right: r2.aura ? void 0 : () => le(n2 - se()) }, lines: i2 };
}
function Ne(e2) {
  let n2 = c[e2];
  if (!n2) return null;
  let r2 = n2.fixedRarity ?? 0, i2 = X({ uid: ``, id: e2, qty: 1, q: r2, plus: 0, aff: [] }) ?? t(r2).color;
  return { head: { icon: n2.icon, title: P.item(e2), titleColor: i2, band: i2, right: `×${k(oe(e2))}` }, lines: [{ text: P.itemDesc(e2), tone: `muted` }] };
}
export { X as C, pe as S, Y as T, be as _, Se as a, ue as b, Te as c, Oe as d, xe as f, ye as g, Z as h, De as i, $ as l, _e as m, Me as n, we as o, ge as p, Ae as r, Ce as s, Ne as t, ke as u, me as v, fe as w, he as x, J as y };
