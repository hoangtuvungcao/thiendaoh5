// Thiên Kiếp Lục — src/game/core/overlays.js
import { localManualReconnect } from "../network/connDiag.js";
import { G as e, V as t, at as n, q as r, rt as i, tt as a } from "./client.js";
import { t as o } from "../data/maps.js";
import { G as s, Yl as c, gt as l, tu as u } from "../data/tinhVuc.js";
import "../data/activityDrops.js";
import { i as d, n as f, r as p } from "./revive.js";
import { _ as m } from "./i18nTranslator.js";
import { r as h, t as g } from "./gameSessionStore.js";
import { i as _ } from "./phaserSceneBridge.js";
import { n as v, r as y, t as b } from "./clientHotReload.js";
import { t as x } from "./worldEntryBoot.js";
import { y as S } from "../hud/social.js";
import { f as C } from "./windowManagerStore.js";
import { t as w } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as T } from "./indexClient.js";
import { qo as E } from "../network/net.js";
var D = 1e4, O = class {
  #e = n(() => !!o[g.mapId]?.contest);
  get contestMap() {
    return t(this.#e);
  }
  set contestMap(e2) {
    a(this.#e, e2);
  }
  #t = n(() => _.action === `dead` && g.mapId !== `luanKiemDai` && g.mapId !== c.map);
  get dead() {
    return t(this.#t);
  }
  set dead(e2) {
    a(this.#t, e2);
  }
  #n = n(() => o[g.mapId]?.hoangLang);
  get lang() {
    return t(this.#n);
  }
  set lang(e2) {
    a(this.#n, e2);
  }
  #r = n(() => Object.values(u).some((e2) => e2.map === g.mapId && e2.tower));
  get tower() {
    return t(this.#r);
  }
  set tower(e2) {
    a(this.#r, e2);
  }
  #i = n(() => !!o[g.mapId]?.vault && !this.tower);
  get vaultMap() {
    return t(this.#i);
  }
  set vaultMap(e2) {
    a(this.#i, e2);
  }
  #a = n(() => !!o[g.mapId]?.siege);
  get siegeMap() {
    return t(this.#a);
  }
  set siegeMap(e2) {
    a(this.#a, e2);
  }
  #o = n(() => o[g.mapId]?.war || o[g.mapId]?.contest || this.siegeMap || (this.lang ?? 0) > 0 ? l : this.tower || this.lang === 0 ? 0 : s);
  get wait() {
    return t(this.#o);
  }
  set wait(e2) {
    a(this.#o, e2);
  }
  #s = i(0);
  get since() {
    return t(this.#s);
  }
  set since(e2) {
    a(this.#s, e2, true);
  }
  #c = n(() => this.dead && this.wait ? Math.max(0, this.wait - (T.now - this.since)) : 0);
  get left() {
    return t(this.#c);
  }
  set left(e2) {
    a(this.#c, e2);
  }
  #l = n(() => this.wait ? Math.max(1, Math.ceil(this.left / 1e3)) : 0);
  get secs() {
    return t(this.#l);
  }
  set secs(e2) {
    a(this.#l, e2);
  }
  #u = n(() => this.contestMap ? m(`ui.contest.dead.title`) : this.siegeMap ? m(`ui.siege.dead.title`) : m(`ui.dead.title`));
  get title() {
    return t(this.#u);
  }
  set title(e2) {
    a(this.#u, e2);
  }
  #d = n(() => this.contestMap ? m(`ui.contest.dead.note`, { secs: l / 1e3 }) : this.siegeMap ? m(`ui.siege.dead.note`, { secs: l / 1e3 }) : this.lang === 0 ? m(`ui.hoangLang.dead.vault`) : this.lang ? m(`ui.hoangLang.dead.floor`, { secs: l / 1e3 }) : this.tower ? m(`ui.dead.tower`) : this.vaultMap ? m(`ui.dead.vault`, { secs: s / 1e3 }) : m(`ui.dead.note`));
  get note() {
    return t(this.#d);
  }
  set note(e2) {
    a(this.#d, e2);
  }
  #f = n(() => {
    let e2 = o[g.mapId];
    return !!e2 && !(e2.instanced && !e2.home) && !e2.vault && !e2.war && !e2.duel && !e2.contest && !e2.siege && !e2.sectTrial && !e2.thiDau && e2.hoangLang === void 0 && !Object.values(u).some((e3) => e3.map === g.mapId);
  });
  get free() {
    return t(this.#f);
  }
  set free(e2) {
    a(this.#f, e2);
  }
  #p = i(null);
  #m = n(() => this.dead && _.died && Math.abs(_.died.at - this.since) < D ? _.died : null);
  get died() {
    return t(this.#m);
  }
  set died(e2) {
    a(this.#m, e2);
  }
  #h = n(() => this.died ? this.died.pl?.bot ? m(`ui.arena.bot`) : this.died.pl?.name ?? `` : this.dead && t(this.#p) && Math.abs(t(this.#p).at - this.since) < D ? t(this.#p).name : ``);
  get killer() {
    return t(this.#h);
  }
  set killer(e2) {
    a(this.#h, e2);
  }
  #g = n(() => {
    let e2 = this.died?.rv;
    if (!e2) return null;
    let t2 = d(h, T.sec), n2 = f(t2), r2 = E.wallet, i2 = p(t2, r2);
    return { n: t2, no: e2.no, cost: n2, cur: i2, ok: r2[i2] >= n2, left: Math.max(0, 10 - t2) };
  });
  get here() {
    return t(this.#g);
  }
  set here(e2) {
    a(this.#g, e2);
  }
  #_ = n(() => g.mapId && o[g.mapId] ? w.map(g.mapId) : ``);
  get where() {
    return t(this.#_);
  }
  set where(e2) {
    a(this.#_, e2);
  }
  constructor() {
    r(() => {
      this.dead ? this.since = Date.now() : a(this.#p, null);
    });
    let e2 = null;
    r(() => {
      let t2 = S.enemies;
      if (!t2) {
        e2 = null;
        return;
      }
      let n2 = e2, r2 = Date.now();
      if (e2 = new Map(t2.map((e3) => [e3.name, e3.kills])), n2) for (let e3 of t2) e3.kills > (n2.get(e3.name) ?? 0) && a(this.#p, { name: e3.name, at: r2 }, true);
    });
  }
}, k = () => C.connection !== `ok` && C.connection !== `lost`;
function A(e2 = 10) {
  let t2 = C.connection, n2 = t2 === `banned`;
  return t2 === `update` ? { banned: n2, update: true, icon: `cycle`, title: m(`ui.conn.update`), msg: m(`ui.conn.updateNote`, { n: e2 }), toLogin: false, main: m(`ui.conn.updateNow`) } : { update: false, banned: n2, icon: n2 ? `padlock` : `portal`, title: m(t2 === `kicked` ? `ui.conn.kicked` : n2 ? `ui.conn.banned` : `ui.conn.lost`), msg: t2 === `kicked` ? m(`ui.conn.kickedNote`) : n2 ? C.connectionMsg || m(`ui.conn.bannedNote`) : m(`ui.conn.saved`), toLogin: !n2, main: m(n2 ? `ui.conn.toLogin` : `ui.conn.rejoin`) };
}
async function j() {
  const finish = localManualReconnect();
  if (C.connection === `update`) {
    finish(`client_update`);
    v();
    return;
  }
  finish(`manual_rejoin`);
  C.connection = `ok`, !(await y() && b()) && await x();
}
function M() {
  let t2, n2 = e(() => {
    t2 = new O();
  });
  return { m: t2, stop: n2 };
}
export { M as i, j as n, A as r, k as t };
