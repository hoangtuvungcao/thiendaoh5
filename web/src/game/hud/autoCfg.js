// Thiên Kiếp Lục — src/game/hud/autoCfg.js
import { $ as e, V as t, dt as n, rt as r, tt as i } from "../core/client.js";
import { As as a, Qs as o, co as s, lg as c } from "../data/maps.js";
import { C as l, b as u, c as d, d as f, f as p } from "../data/contentRef.js";
import { a as m, r as h } from "../core/settings.js";
import { _ as g } from "../core/i18nTranslator.js";
import { r as _, u as v } from "../core/gameSessionStore.js";
import { t as y } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as b } from "../core/indexClient.js";
import { Jo as x, Yo as S, o as C } from "../network/net.js";
import { C as w } from "../ui/copy.js";
var T = u({}), E = (e2, t2) => e2 === t2 || JSON.stringify(e2) === JSON.stringify(t2), D = class {
  #e = r(e({ ...u(_) }));
  get cfg() {
    return t(this.#e);
  }
  set cfg(e2) {
    i(this.#e, e2, true);
  }
  sent = { ...u(_) };
  waiting = false;
  #t = r(0);
  get savedAt() {
    return t(this.#t);
  }
  set savedAt(e2) {
    i(this.#t, e2, true);
  }
  patchOf(e2) {
    return Object.fromEntries(Object.entries(e2).filter(([e3, t2]) => !E(this.sent[e3], t2)));
  }
  dirty() {
    return Object.keys(this.patchOf(n(this.cfg))).length > 0;
  }
  flush() {
    let e2 = n(this.cfg), t2 = this.patchOf(e2);
    Object.keys(t2).length && (C(`autoCfg`, t2), this.sent = e2, this.waiting = true);
  }
  ack() {
    let e2 = u(_);
    this.waiting && Object.keys(this.sent).every((t2) => E(e2[t2], this.sent[t2])) && (this.waiting = false, this.savedAt = Date.now());
  }
  saved() {
    return b.sec - this.savedAt < 2500;
  }
  isDefault() {
    return Object.keys(T).every((e2) => E(this.cfg[e2], T[e2])) && h([`autoParty`]);
  }
  reset() {
    Object.assign(this.cfg, T), m([`autoParty`]);
  }
}, O = { near: `paw`, boss: `crowned-skull`, player: `sword-clash` }, k = () => f.map((e2) => [e2, g(`ui.grind.prio.${e2}`), O[e2]]), A = () => d.map((e2) => [e2, y.item(e2), o[e2]?.icon]), j = () => [[`0`, g(`ui.grind.off`)], ...c.slice(1, p.sell[1] + 1).map((e2, t2) => [String(t2 + 1), y.rarity(t2 + 1), void 0, e2.color])], M = () => [[`off`, g(`ui.settings.autoParty.off`), { icon: `cancel` }], [`friends`, g(`ui.settings.autoParty.friends`), { icon: `three-friends` }], [`all`, g(`ui.settings.autoParty.all`), { icon: `world` }]], N = () => (_.effects ?? []).find((e2) => e2.id === `theUyThac`)?.ends ?? 0, P = () => N() > v(), F = () => Math.max(0, s(P(), a[S()]?.afkHours) - l(_, b.sec)), I = () => {
  let e2 = F();
  return e2 > 0 ? g(`ui.grind.awayLeft`, { time: w(e2) }) : g(`ui.grind.awayOut`);
}, L = `theUyThac7`, R = () => {
  x(`card`, L);
};
export { F as a, A as c, j as d, N as i, P as l, D as n, I as o, M as r, R as s, L as t, k as u };
