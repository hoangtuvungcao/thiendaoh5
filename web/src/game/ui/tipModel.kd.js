// Thiên Kiếp Lục — src/game/ui/tipModel.kd.js
import { in as e } from "../data/nguyenThan.kd.js";
import { $c as t, Ah as n, Dh as r, Gh as i, Jh as a, Kh as o, Lh as ee, Qs as s, Uh as c, Wh as l, Yh as u, em as d, mm as f, qh as te, zh as ne } from "../data/maps.kd.js";
import { Ss as p, Xo as m, os as h } from "../data/tongVan.kd.js";
import { B as g, F as _, I as v, L as re, R as y, b } from "../data/contentRef.kd.js";
import { K as x, n as S } from "../data/traits.kd.js";
import { xr as C, yr as w } from "../data/activityDrops.kd.js";
import { n as T, o as E } from "../data/artIndex.kd.js";
import { s as D } from "../core/settings.kd.js";
import { _ as O, d as k } from "../core/t.kd.js";
import { c as ie, r as A, u as ae } from "../core/session.js";
import { C as j, o as oe, u as se, x as ce } from "../network/track.kd.js";
import { y as M } from "../hud/social.kd.js";
import { p as N } from "../core/windows.kd.js";
import { t as P } from "../data/names.kd.js";
import { a as F } from "../data/shared.kd.js";
import { Fo as I, do as L, et as R, lo as z, o as B, oo as V, so as H } from "../network/net.kd.js";
import { a as U, l as W, s as G, t as le } from "./copy.kd.js";
import "../core/assets.kd.js";
import { n as K, t as q } from "./pct.kd.js";
var J = { gear: `var(--text)`, quest: `#f0c860`, consumable: `#4ccb8a`, material: `#b8b0a0` }, Y = (e2) => {
  let t2 = `quality/slot-${e2}`;
  return e2 !== void 0 && e2 >= 0 && E(t2) ? T(t2) : void 0;
}, ue = { material: 0, consumable: 1, gear: 2, quest: 4 }, de = [0, 0, 1, 2, 3, 3, 4, 4, 5, 5], fe = (e2) => {
  let t2 = s[e2.id];
  return t2?.kind === `gear` ? Y(e2.q ?? t2.fixedRarity ?? 0) : t2?.gem ? Y(de[t2.gem.grade - 1]) : void 0;
}, X = (e2) => {
  let n2 = s[e2.id];
  return n2?.kind === `gear` ? t(e2.q ?? n2.fixedRarity ?? 0).color : n2?.gem ? d(n2.gem.el).color : n2 ? J[n2.kind] : `var(--text)`;
}, pe = (e2) => e2 <= -5 ? `#9a958a` : e2 <= -2 ? `#6fcf6a` : e2 <= 1 ? `var(--text)` : e2 <= 3 ? `#f0a020` : `#ff5040`, me = { kim: `tinh-phach-kim`, moc: `tinh-phach-moc`, thuy: `tinh-phach-thuy`, hoa: `tinh-phach-hoa`, tho: `tinh-phach-tho` }, he = { thoSan: `high-shot`, thuSinh: `open-book`, duocDong: `mortar`, coNhi: `hood`, theGia: `gem-pendant` }, ge = [`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `0`, `-`, `=`], _e = [{ label: `ui.settings.keys.fight`, icon: `crossed-swords`, rows: [[`ui.keys.kbd.move`, [`ui.keys.move`]], [`ui.keys.kbd.attack`, [`ui.keys.attack`]], [`1 – 0  -  =`, [`ui.hotbar.aria`]], [`Tab`, [`ui.keys.target`]], [`F`, [`ui.keys.talk`]], [`R`, [`ui.auto.on`]], [`T`, [`ui.keys.meditate`]], [`B`, [`ui.win.tuLuyen`]], ["`", [`ui.pt.key`]], [`Space`, [`ui.menu.ride`]]] }, { label: `ui.settings.keys.windows`, icon: `open-book`, rows: [[`C · K · I`, [`ui.win.character`, `ui.win.skills`, `ui.win.inventory`]], [`L · M · O`, [`ui.win.quests`, `ui.win.map`, `ui.win.settings`]], [`J · U · N`, [`ui.win.bosses`, `ui.win.market`, `ui.win.mail`]], [`G · H · Y`, [`ui.win.guild`, `ui.win.rank`, `ui.win.friends`]], [`E · Q`, [`ui.win.companion`, `ui.win.arena`]], [`P · X · V · Z`, [`ui.win.welfare`, `ui.win.activity`, `ui.win.treasure`, `ui.win.topup`]], [`F1`, [`ui.win.codex`]]] }, { label: `ui.settings.keys.other`, icon: `chat-bubble`, rows: [[`Enter`, [`ui.chat.aria`]], [`Esc`, [`ui.keys.esc`]]] }], Z = `@mouse`, ve = { "ui.keys.kbd.move": [`WASD`, `← ↑ ↓ →`, Z], "ui.keys.kbd.attack": [Z], "`": ["`", `ui.keys.kbd.backtick`] }, ye = (e2, t2) => (ve[e2] ?? [e2]).map((e3) => e3.startsWith(`ui.`) ? { text: t2(e3), kbd: false } : { text: e3, kbd: true }), be = (e2, t2) => e2.map((e3) => t2(e3)).join(` · `);
function xe(e2) {
  let t2 = A.hotbar?.[e2];
  t2 && (t2.t === `skill` ? j.scene?.ctrl.castSkill(t2.id) : Ee(t2.id));
}
var Se = (e2) => {
  M.inspectPending = true, M.inspectFor = e2, B(`inspect`, { name: e2 });
}, Q = 0;
function Ce(e2) {
  M.peekFor === e2 && (M.peek?.name === e2 || performance.now() - Q < 2e3) || (M.peekFor = e2, Q = performance.now(), B(`inspect`, { name: e2 }));
}
function we(e2) {
  e2.forEach((e3, t2) => setTimeout(() => B(`partyInvite`, { name: e3 }), t2 * 1600));
}
function Te(e2) {
  let t2 = R.channel;
  if (t2 === `whisper` && !R.whisperTo) {
    N.hint = O(`ui.hint.whisperFirst`);
    return;
  }
  B(`chat`, t2 === `whisper` ? { ch: t2, to: R.whisperTo, text: ``, link: e2 } : { ch: t2, text: ``, link: e2 });
}
function Ee(e2) {
  let t2 = I(`useItem`);
  if (t2) {
    N.hint = t2;
    return;
  }
  let n2 = A.inventory?.find((t3) => t3.id === e2);
  if (!n2) {
    N.hint = O(`ui.hint.outOf`, { name: s[e2] ? P.item(e2) : O(`ui.item.generic`) });
    return;
  }
  B(`useItem`, { uid: n2.uid });
}
function De(e2, t2) {
  let [n2, r2 = ``] = t2.split(`:`);
  if (n2 === `hotbar`) {
    let t3 = Number(r2);
    Number.isInteger(t3) && t3 !== e2 && B(`hotbar`, { slot: e2, from: t3 });
    return;
  }
  let i2 = null;
  if (n2 === `skill` && y(r2)) i2 = { t: `skill`, id: r2 };
  else if (n2 === `item`) {
    let e3 = A.inventory?.find((e4) => e4.uid === r2);
    e3 && s[e3.id]?.use && (i2 = { t: `item`, id: e3.id });
  }
  i2 && (B(`hotbar`, { slot: e2, entry: i2 }), D.hotbarPage2 = e2 >= 8);
}
var $ = () => {
  let e2 = I(`auto`);
  if (e2) {
    N.hint = e2;
    return;
  }
  j.scene?.ctrl.stop(), j.scene?.ctrl.flush(true), B(`auto`, { toggle: true }), oe(`auto_combat_toggle`, { map_id: se(), is_auto_mode: x(!A.auto), hp_potion_auto: x(b(A).hp > 0) });
}, Oe = () => {
  if (!A.sword) {
    N.hint = O(`ui.sword.locked`, { level: P.level(15) });
    return;
  }
  B(`ride`, { on: !ce.ride });
}, ke = () => {
  let e2 = I(`meditate`);
  if (e2) {
    N.hint = e2;
    return;
  }
  B(`meditate`, { toggle: true });
};
function Ae(t2, s2) {
  if (t2 === `daoVuc`) return je();
  let d2 = H(t2);
  if (!d2) return null;
  let p2 = s2 && re(s2.id) === t2 ? v(s2) : z(t2), m2 = Math.max(1, p2), h2 = p2 ? _[t2] || g[t2] ? O(`ui.tip.skillLevel`, { n: p2, max: d2.maxLevel }) : O(`ui.tip.skillTier`, { n: p2, max: d2.maxLevel }) : _[t2] ? O(`ui.tip.noArtifact`) : g[t2] ? O(`ui.skill.legendNotPicked`) : O(`ui.tip.notLearned`), y2 = _[t2] ? O(`ui.tip.artifactSkill`) : g[t2] ? O(`ui.skill.legend`) : d2.basic ? O(`ui.skill.type.basic`) : d2.type === `passive` ? O(`ui.skill.type.passive`) : d2.type === `ultimate` ? O(`ui.skill.type.ultimate`) : O(`ui.skill.type.active`), b2 = [{ text: P.skillDesc(t2), tone: `muted` }];
  if (d2.power && b2.push({ text: O(`ui.tip.power`, { pct: q(u(d2, m2)) }) + (d2.hits ? O(`ui.tip.hits`, { n: d2.hits }) : ``) + (p2 && p2 < d2.maxLevel ? O(`ui.tip.powerNext`, { pct: q(u(d2, m2 + 1)) }) : ``), tone: s2 ? `accent` : void 0 }), d2.zone) {
    let e2 = d2.zone.power;
    b2.push({ text: `${O(`ui.tip.power`, { pct: q(e2 * l(d2, m2)) })} ${O(`ui.tip.every`, { n: k(d2.zone.tickMs / 1e3) })}${p2 && p2 < d2.maxLevel ? O(`ui.tip.powerNext`, { pct: q(e2 * l(d2, m2 + 1)) }) : ``}` });
  }
  if (d2.basic && b2.push({ text: `${O(`ui.skill.stat.pen`)} ${q(n(d2, m2))} · ${O(`ui.skill.stat.finisher`, { n: d2.basic.combo })} ×${k(d2.basic.finisher)}` }), d2.heal && b2.push({ text: O(`ui.tip.heal`, { pct: K(i(d2, m2)) }), tone: s2 ? `success` : void 0 }), d2.passive) {
    for (let [e2, t3] of Object.entries(ee(d2, m2))) b2.push({ text: W(e2, t3) });
    d2.passive.lowHp && b2.push({ text: O(`ui.tip.lowHp`, { pct: q(C) }), tone: `faint` }), d2.passive.fullHp && b2.push({ text: O(`ui.tip.fullHp`, { pct: q(w) }), tone: `faint` }), d2.passive.vs && b2.push({ text: O(`ui.tip.vs`, { pct: K(ne(d2, m2)), list: d2.passive.vs.ids.map((e2) => P.effect(e2)).join(` / `) }) }), (d2.passive.procs ?? []).forEach((e2, n2) => {
      b2.push({ text: `⚡ ${P.skillProc(t2, n2, e2.desc)}`, tone: `warn` }), e2.effect && f[e2.effect.id] && b2.push({ text: U(e2.effect.id, e2.effect.durationMs ?? 0), tone: `faint` });
    });
  }
  for (let e2 of d2.effects ?? []) b2.push({ text: f[e2.id] ? `${U(e2.id, V(e2, m2))}${e2.chance ? ` (${q(e2.chance)})` : ``}` : e2.id });
  if (d2.type !== `passive` && (d2.power || d2.zone || d2.meteors)) {
    let t3 = e(d2.element, d2.variant);
    b2.push({ text: O(`ui.tip.affinity`, { pct: q(t3.chance), label: P.mark(t3) }), tone: f[t3.effect].color }), b2.push({ text: U(t3.effect, t3.durationMs, P.mark(t3)), tone: `faint` });
  }
  if (d2.type !== `passive` && b2.push({ text: O(`ui.tip.mp`, { mp: a(d2, m2, F(A)), cd: k(Math.round(c(d2, A.stats?.cdr ?? 0) / 100) / 10) }) + (d2.castMs ? O(`ui.tip.cast`, { n: k(d2.castMs / 1e3) }) : ``), tone: `faint` }), r[t2]) {
    let e2 = S(d2, p2);
    e2.length && b2.push({ text: O(`ui.tip.traits`, { list: e2.map((e3) => O(`ui.trait.${e3}`)).join(` · `) }), tone: `accent` });
    let t3 = o(d2, A.realm ?? 0);
    p2 && p2 < d2.maxLevel && b2.push({ text: p2 < t3 ? O(`ui.tip.nextCost`, { n: te(d2, p2 + 1) }) : O(`ui.tip.capNow`, { cap: t3, max: d2.maxLevel }), tone: `faint` });
  }
  return _[t2] ? b2.push({ text: `${O(p2 ? `ui.tip.artifactLevelNote` : `ui.tip.artifactWear`)} · ${O(`ui.tip.maxLevel`, { n: 5 })}`, tone: `muted` }) : p2 || b2.push({ text: O(`ui.tip.unlockAtLevel`, { level: P.levelShort(d2.unlock) }), tone: `muted` }), { head: { icon: d2.icon, tint: d2.type === `ultimate` ? `#e09a18` : void 0, title: P.skill(t2), right: h2, band: d2.type === `ultimate` ? `#f2b134` : void 0, sub: O(`ui.tip.skillMeta`, { kind: y2, el: d2.variant ? P.variant(d2.variant) : P.element(d2.element) }) }, lines: b2 };
}
function je() {
  let e2 = A.dv, t2 = H(h);
  if (!e2 || !t2?.zone) return null;
  let n2 = p(e2), r2 = [{ text: P.effectDesc(m[e2.el].id), tone: `muted` }];
  return e2.el2 && n2.sub && r2.push({ text: O(`ui.dv.subLine`, { name: L(e2.el2), n: n2.sub }), tone: `accent` }), r2.push({ text: O(`ui.dv.skillStats`, { r: k(t2.zone.radius), s: k(t2.zone.durationMs / 1e3), n: n2.main + n2.sub }) }), r2.push({ text: O(`ui.dv.bossHalf`), tone: `faint` }), r2.push({ text: O(`ui.tip.mp`, { mp: 0, cd: k(Math.round(c(t2, A.stats?.cdr ?? 0) / 100) / 10) }), tone: `faint` }), { head: { icon: t2.icon, title: L(e2.el), right: O(`ui.dv.tierN`, { n: e2.br + 1 }), sub: O(`ui.tl.tab.daoVuc`) }, lines: r2 };
}
function Me(e2, t2, n2) {
  let r2 = f[e2];
  if (!r2) return null;
  let i2 = [{ text: P.effectDesc(e2), tone: `muted` }];
  if (r2.mods) for (let [e3, n3] of Object.entries(r2.mods)) i2.push({ text: W(e3, n3 * (r2.perStack ? t2 : 1)) });
  let a2 = G(e2, { mods: false });
  return a2 && i2.push({ text: a2, tone: `faint` }), { head: { icon: r2.icon, iconColor: r2.color, tint: r2.kind === `debuff` ? `#e04040` : void 0, title: `${P.effect(e2)}${t2 > 1 ? ` ×${t2}` : ``}`, titleColor: r2.color, band: r2.color, right: r2.aura ? void 0 : () => le(n2 - ae()) }, lines: i2 };
}
function Ne(e2) {
  let n2 = s[e2];
  if (!n2) return null;
  let r2 = n2.fixedRarity ?? 0, i2 = X({ uid: ``, id: e2, qty: 1, q: r2, plus: 0, aff: [] }) ?? t(r2).color;
  return { head: { icon: n2.icon, title: P.item(e2), titleColor: i2, band: i2, right: `×${k(ie(e2))}` }, lines: [{ text: P.itemDesc(e2), tone: `muted` }] };
}
export { X as C, pe as S, Y as T, be as _, Se as a, ue as b, Te as c, Oe as d, xe as f, ye as g, Z as h, De as i, $ as l, _e as m, Me as n, we as o, ge as p, Ae as r, Ce as s, Ne as t, ke as u, me as v, fe as w, he as x, J as y };
