// Thiên Kiếp Lục — src/game/core/phaserSceneBridge.js
import { $ as e, V as t, rt as n, tt as r } from "./client.js";
import { s as i } from "./gameSessionStore.js";
var a = new class {
  #e = n(null);
  get target() {
    return t(this.#e);
  }
  set target(e2) {
    r(this.#e, e2);
  }
  #t = n(null);
  get gvAt() {
    return t(this.#t);
  }
  set gvAt(e2) {
    r(this.#t, e2);
  }
  #n = n(``);
  get action() {
    return t(this.#n);
  }
  set action(e2) {
    r(this.#n, e2, true);
  }
  #r = n(``);
  get ride() {
    return t(this.#r);
  }
  set ride(e2) {
    r(this.#r, e2, true);
  }
  #i = n(0);
  get combatAt() {
    return t(this.#i);
  }
  set combatAt(e2) {
    r(this.#i, e2, true);
  }
  #a = n(false);
  get pathing() {
    return t(this.#a);
  }
  set pathing(e2) {
    r(this.#a, e2, true);
  }
  previewSkin = null;
  #o = n(``);
  get hitId() {
    return t(this.#o);
  }
  set hitId(e2) {
    r(this.#o, e2, true);
  }
  #s = n(0);
  get hitAt() {
    return t(this.#s);
  }
  set hitAt(e2) {
    r(this.#s, e2, true);
  }
  #c = n(null);
  get died() {
    return t(this.#c);
  }
  set died(e2) {
    r(this.#c, e2);
  }
  #l = n(null);
  get mech() {
    return t(this.#l);
  }
  set mech(e2) {
    r(this.#l, e2);
  }
  #u = n(false);
  get floorWarn() {
    return t(this.#u);
  }
  set floorWarn(e2) {
    r(this.#u, e2, true);
  }
  #d = n(``);
  get toaBite() {
    return t(this.#d);
  }
  set toaBite(e2) {
    r(this.#d, e2, true);
  }
  #f = n(-1);
  get trialHp() {
    return t(this.#f);
  }
  set trialHp(e2) {
    r(this.#f, e2, true);
  }
  reset() {
    this.target = null, this.gvAt = null, this.action = ``, this.ride = ``, this.combatAt = 0, this.pathing = false, this.previewSkin = null, this.hitId = ``, this.hitAt = 0, this.died = null, this.mech = null, this.floorWarn = false, this.trialHp = -1, this.toaBite = ``;
  }
}(), o = new class {
  #e = n(null);
  get base() {
    return t(this.#e);
  }
  set base(e2) {
    r(this.#e, e2);
  }
  #t = n(null);
  get me() {
    return t(this.#t);
  }
  set me(e2) {
    r(this.#t, e2);
  }
  #n = n(null);
  get dest() {
    return t(this.#n);
  }
  set dest(e2) {
    r(this.#n, e2);
  }
  #r = n([]);
  get players() {
    return t(this.#r);
  }
  set players(e2) {
    r(this.#r, e2);
  }
  #i = n([]);
  get near() {
    return t(this.#i);
  }
  set near(e2) {
    r(this.#i, e2);
  }
  #a = n([]);
  get partyNear() {
    return t(this.#a);
  }
  set partyNear(e2) {
    r(this.#a, e2);
  }
  #o = n([]);
  get monsters() {
    return t(this.#o);
  }
  set monsters(e2) {
    r(this.#o, e2);
  }
  #s = n([]);
  get looks() {
    return t(this.#s);
  }
  set looks(e2) {
    r(this.#s, e2);
  }
  reset() {
    this.base = null, this.me = null, this.dest = null, this.players = [], this.near = [], this.partyNear = [], this.monsters = [], this.looks = [];
  }
}(), s = { n: 0 }, c = e({ fps: 0, target: 0 }), l = e({ n: 0 }), u = { scene: null };
i(() => {
  a.reset(), o.reset(), c.fps = 0, c.target = 0, u.scene = null;
});
export { o as a, a as i, c as n, u as o, s as r, l as t };
