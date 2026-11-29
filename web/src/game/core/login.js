// Thiên Kiếp Lục — src/game/core/login.js
import { installBanNotice } from "../plugins/banNotice.js";
import { r as e } from "./rolldownRuntime.js";
import { $ as t, G as n, U as r, V as i, at as a, q as o, rt as s, tt as c } from "./client.js";
import { g as l, u } from "./toastNoticeStore.js";
import { tn as d, wt as f } from "../data/nguyenThan.js";
import { Ra as p } from "../data/maps.js";
import { V as m } from "../data/tinhVuc.js";
import { a as h, d as g, n as _, o as v } from "../data/artIndex.js";
import { E as y, S as b, _ as x, a as S, b as ee, d as C, l as w, r as T, t as E, v as D, y as te } from "./i18nTranslator.js";
import { n as O, t as k } from "./gameSessionStore.js";
import { i as ne, n as re } from "./store.js";
import { i as ie, n as A, o as ae, r as oe, t as se } from "../network/api.js";
import { t as j } from "./version.v2.js";
import { m as ce } from "./responsiveUiScaler.js";
import { n as le } from "./clientHotReload.js";
import { o as ue } from "../engine/warmArt.js";
import { a as de, c as fe, l as pe, n as M, o as me, r as he, s as ge, t as N } from "../screens/SectShowcaseLoginScene.js";
import { C as _e, E as ve, S as ye, T as be, _ as xe, a as P, b as Se, d as Ce, f as we, g as F, h as Te, l as Ee, m as De, u as Oe, v as ke, w as Ae, x as je, y as I, setAccountMetadata } from "../screens/LoginAndServerGateScreen.js";
import { S as Me, _ as Ne, a as Pe, c as Fe, f as Ie, g as Le, h as Re, i as ze, o as Be, r as Ve, t as He, u as Ue, v as We, y as Ge } from "../screens/gamota.js";
import { r as Ke, t as qe } from "./worldEntryBoot.js";
import { n as Je, t as Ye } from "./pwa.js";
import { t as Xe } from "./brands.js";
import { P as Ze, ct as L } from "../hud/BossDamageRankingHud.js";
import { l as Qe } from "../data/shared.js";
import { gi as $e } from "../network/net.js";
import { n as R } from "../engine/motion.js";
import { a as et } from "../hud/PartyAndTargetFramesHud.js";
import { t as tt } from "../engine/phaser.js";
import { $ as nt, Q as z, X as rt, a as it, ct as at, dt as ot, i as B, n as V, r as H, rt as U, tt as W, ut as st } from "../ui/canvasFlexLayoutNode.js";
import { r as G } from "../ui/parts.js";
import { I as K, M as ct } from "../ui/layout.js";
import { D as lt, M as q, S as J, T as ut, _ as dt, c as ft, d as Y, i as pt, m as mt, t as ht, w as gt } from "../ui/pop.js";
import { a as _t, d as vt, n as yt, o as bt, r as xt } from "../ui/scroll.js";
import { t as St } from "../ui/portrait.js";
import { M as Ct, c as wt, h as Tt, l as Et, n as Dt, o as Ot, t as kt, v as At } from "../ui/canvasButtonsAndInputs.js";
import { t as jt } from "../ui/factionMark.js";
import { W as Mt, a as Nt, an as Pt, ft as Ft, i as X, nn as Z, on as It, rn as Lt, sn as Rt, st as zt } from "../ui/window.js";
import { xi as Bt } from "../data/itemsAndEquipmentCatalog.js";
import { i as Vt, n as Ht, r as Ut, t as Wt, a as HasDiscord } from "./community.js";
import { t as Gt } from "./notice.js";
import { t as Kt } from "../ui/card.js";
import { x as qt } from "../ui/social.js";
import { a as Q, n as Jt, o as Yt, r as Xt, t as Zt } from "../screens/CharacterCreationScreen.js";
import { t as Qt } from "../ui/backdrop.js";
import { t as $t } from "../engine/cast.js";
import { i as en, n as tn, t as nn } from "./pickGlow.js";
import { t as rn } from "./password.js";
import { requestMobilePlayDisplay } from "./orientation.js";
import { u as entryPixelRatio } from "./assets.js";
import { entryTouchUnits, entryTouchFont, fitEntryMenu } from "./entryScreenLayout.js";
const touchUnits = (root, pixels, current = 0) => D.touch ? entryTouchUnits(pixels, root.k, entryPixelRatio, current) : current;
const touchFont = (root, pixels, current = 0) => D.touch ? entryTouchFont(pixels, entryPixelRatio, current) : current;
function touchAction(node, { font = 14, height = 44, square = false } = {}) {
  if (!D.touch) return node;
  const side = touchUnits(node.root, height);
  node.lay.minW = Math.max(node.lay.minW ?? 0, side);
  node.lay.minH = Math.max(node.lay.minH ?? 0, side);
  if (node.lay.h !== void 0) node.lay.h = Math.max(node.lay.h, side);
  if (square) node.lay.w = node.lay.h = side;
  const styleText = (parent) => {
    for (const child of parent.kids ?? []) {
      if (child instanceof V || child instanceof q) child.style({ px: touchFont(node.root, font, child.fontPx ?? 0) });
      else styleText(child);
    }
  };
  if (node instanceof kt) node.set({ px: touchFont(node.root, font, node.label?.fontPx ?? 0) });
  else styleText(node);
  node.root.dirty();
  return node;
}
function touchActionsWithin(parent) {
  for (const child of parent.kids ?? []) child.tappable ? touchAction(child) : touchActionsWithin(child);
}
var $ = e(tt(), 1), an = { kim: `tinh-phach-kim`, moc: `tinh-phach-moc`, thuy: `tinh-phach-thuy`, hoa: `tinh-phach-hoa`, tho: `tinh-phach-tho` }, on = [`kim`, `moc`, `thuy`, `hoa`, `tho`], sn = { r: U.pill, fill: [[0, `#ffe690`], [0.45, `#fdd873`], [1, `#f9ca5f`]], drop: [[1.5, 3, ot(0.2)]] }, cn = class extends tn {
  lbl;
  plate = null;
  sel = false;
  el;
  ink;
  px;
  constructor(e2, t2, n2, r2) {
    let { d: i2, label: a2 } = n2, o2 = !!n2.pill && a2;
    super(e2, { dir: `col`, align: `center`, gap: n2.lblGap ?? 2, pad: [2, 4, a2 ? 4 : 2, 4] }, { cy: 0.36, line: a2 && !o2 }), this.el = t2, this.ink = !!n2.ink, this.px = n2.px ?? e2.fs(`xs`), this.add(new G(e2, Math.round(i2 * 1.05), an[t2], void 0, false, true));
    let s2 = w(`content.element.${t2}.name`, d[t2].name), c2 = this.ink ? { px: this.px, weight: 800, color: W.title } : en(this.px, 800);
    o2 ? (this.plate = this.add(new B(e2, { dir: `row`, align: `center`, justify: `center`, pad: [this.px / e2.k * 0.18, this.px / e2.k * 0.5] }, `el-pick-off`, null)), this.lbl = this.plate.add(new q(e2, {}, c2, 1.2, 0, s2))) : this.lbl = a2 ? this.add(new q(e2, {}, c2, 1.2, 0, s2)) : null, this.onTap(r2), this.paintGem();
  }
  mark(e2) {
    e2 !== this.sel && (this.sel = e2, this.paintGem());
  }
  paintGem() {
    this.plate ? (this.set(false), this.plate.setSkin(this.sel ? `el-pick-on` : `el-pick-off`, this.sel ? sn : null), this.lbl?.style(this.sel ? { px: this.px, weight: 800, color: z.navy950, halo: void 0, stroke: 0, shadowY: 0 } : en(this.px, 800))) : (this.set(this.sel), this.lbl?.style({ color: this.ink ? this.sel ? z.gold700 : W.title : this.sel ? nn : `#ffffff` })), this.root.dirty();
  }
}, ln = class extends H {
  gems;
  cur = ``;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `start`, gap: t2.gap ?? 6 }), this.gems = on.map((r2) => this.add(new cn(e2, r2, t2, () => n2(this.cur === r2 ? `` : r2))));
  }
  set value(e2) {
    this.cur = e2;
    for (let t2 of this.gems) t2.mark(t2.el === e2);
  }
}, un = { r: U.lg, inset: [[1, `rgba(255,255,255,0.9)`]], fill: [[0, `#ffffff`], [1, z.sky100]], drop: [[2, 6, ot(0.16)]] };
function dn(e2, t2, n2 = un, r2 = () => true) {
  !D.touch && e2.c.input && (e2.c.on(`pointerover`, () => {
    r2() && e2.setSkin(`${t2}-hov`, { ...n2, fill: [[0, z.sky100], [1, z.sky200]] });
  }), e2.c.on(`pointerout`, () => e2.setSkin(t2, n2)));
}
var fn = { success: z.jade500, danger: z.rose500, mid: z.gold500, warn: at(z.gold500, 55, z.rose500), faint: z.ink400 }, pn = class extends J {
  col = fn.faint;
  constructor(e2, t2 = {}) {
    super(e2, { w: 9, h: 9, ...t2 }, (e3, t3, n2) => {
      e3.fillStyle = `#ffffff`, e3.beginPath(), e3.arc(n2 / 2, n2 / 2, n2 / 2 + 2 * t3, 0, Math.PI * 2), e3.fill(), e3.fillStyle = this.col, e3.beginPath(), e3.arc(n2 / 2, n2 / 2, n2 / 2, 0, Math.PI * 2), e3.fill();
    }, 2);
  }
  set tone(e2) {
    this.col = fn[e2], this.update(e2);
  }
};
function mn(e2, t2) {
  let n2 = e2.kids.find((e3) => e3 instanceof G);
  n2 && (n2.lay.w = n2.lay.h = t2, n2.lay.abs && e2.lay.h && (n2.lay.abs = { ...n2.lay.abs, y: (e2.lay.h - t2) / 2 }), e2.root.dirty());
}
function hn(e2, t2, n2 = z.ink900) {
  let r2 = e2.kids.find((e3) => e3 instanceof G), i2 = Xe[t2];
  if (!r2 || !i2) return;
  let a2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="128" height="128" fill="${n2}" color="${n2}">${i2}</svg>`;
  r2.src(`ic:brand:${t2}:${n2}`, `data:image/svg+xml;base64,${btoa(a2)}`), r2.shown = true, e2.root.dirty();
}
function gn(e2, t2) {
  let n2 = document.createElement(`button`);
  n2.type = `button`, n2.title = e2, n2.setAttribute(`aria-label`, e2), Object.assign(n2.style, { position: `relative`, width: `40px`, height: `40px`, padding: `0`, borderRadius: `50%`, border: `1px solid #dadce0`, background: `#fff`, overflow: `hidden`, cursor: `pointer` });
  let r2 = Object.assign(document.createElement(`img`), { src: He, alt: ``, draggable: false });
  return Object.assign(n2.style, { width: `44px`, height: `44px` }), Object.assign(r2.style, { position: `absolute`, left: `9px`, top: `8px`, height: `34px`, maxWidth: `none`, clipPath: `polygon(0 0, 21% 0, 21% 31%, 17% 31%, 17% 100%, 0 100%)`, pointerEvents: `none` }), n2.append(r2), n2.addEventListener(`click`, t2), n2;
}
var _n = class {
  el;
  last = ``;
  node;
  scene;
  constructor(e2, t2, n2 = {}) {
    this.node = e2, this.scene = t2, this.scroller = n2.scroller ?? null, this.zs = !!n2.zscreen, this.el = document.createElement(`div`), this.zs && (this.el.className = `zscreen`), Object.assign(this.el.style, { position: `fixed`, left: `0px`, top: `0px`, width: `0px`, height: `0px`, zIndex: `1`, visibility: `hidden` }, n2.style ?? {}), document.body.appendChild(this.el);
  }
  scroller;
  zs;
  place() {
    let e2 = this.node, t2 = this.scene.game.canvas, n2 = e2.c.visible && e2.w > 0 && e2.h > 0, r2 = e2.c.alpha;
    for (let t3 = e2.c.parentContainer; t3; t3 = t3.parentContainer) n2 &&= t3.visible, r2 *= t3.alpha;
    let i2 = vt(e2), a2 = e2.h * e2.k, o2 = i2.y, s2 = 0, c2 = 0;
    i2.h < a2 - 0.5 && (this.scroller && Math.abs(i2.y - this.scroller.view.y) < 1 && i2.h > 0 ? (o2 = i2.y + i2.h - a2, s2 = a2 - i2.h) : c2 = a2 - i2.h);
    let l2 = t2.getBoundingClientRect(), u2 = l2.width / Math.max(1, t2.width), d2 = this.zs ? ce() : 1, f2 = n2 && r2 > 0.01 && i2.h > 0, p2 = `${f2}|${l2.left + i2.x * u2}|${l2.top + o2 * u2}|${i2.w * u2}|${a2 * u2}|${s2 * u2}|${c2 * u2}|${r2.toFixed(2)}`;
    if (p2 === this.last) return;
    this.last = p2;
    let m2 = this.el.style;
    m2.visibility = f2 ? `visible` : `hidden`, m2.left = `${(l2.left + i2.x * u2) / d2}px`, m2.top = `${(l2.top + o2 * u2) / d2}px`, m2.width = `${i2.w * u2 / d2}px`, m2.height = `${a2 * u2 / d2}px`, m2.clipPath = s2 || c2 ? `inset(${s2 * u2 / d2}px 0 ${c2 * u2 / d2}px 0)` : ``, m2.opacity = r2 < 0.999 ? r2.toFixed(3) : ``;
  }
  destroy() {
    this.el.remove();
  }
}, vn = class extends H {
  before = null;
  intrinsic() {
    for (let e2 of this.kids) e2.shown && e2.measure();
    return [this.scene.scale.width / this.k, this.scene.scale.height / this.k];
  }
  arrange(e2, t2, n2, r2) {
    this.before?.(n2, r2), super.arrange(e2, t2, n2, r2);
  }
}, yn = null;
function bn(e2, t2, n2, r2 = 500) {
  yn ??= document.createElement(`canvas`).getContext(`2d`), yn.font = `${r2} ${n2}px ${nt}`, e2.setWrap(t2 + yn.measureText(` `).width / e2.k);
}
var xn = null, Sn = () => xn ??= new Promise((e2, t2) => {
  let n2 = document.createElement(`script`);
  n2.src = `https://accounts.google.com/gsi/client`, n2.onload = () => e2(window.google.accounts.id), n2.onerror = () => {
    xn = null, n2.remove(), t2();
  }, document.head.append(n2);
}), Cn = null, wn = null, Tn, En = `tkl_last_user`, Dn = class {
  #e = s(`login`);
  get mode() {
    return i(this.#e);
  }
  set mode(e2) {
    c(this.#e, e2, true);
  }
  #t = s(``);
  get username() {
    return i(this.#t);
  }
  set username(e2) {
    c(this.#t, e2, true);
  }
  #n = s(``);
  get password() {
    return i(this.#n);
  }
  set password(e2) {
    c(this.#n, e2, true);
  }
  #r = s(``);
  get confirm() {
    return i(this.#r);
  }
  set confirm(e2) {
    c(this.#r, e2, true);
  }
  #i = s(false);
  get busy() {
    return i(this.#i);
  }
  set busy(e2) {
    c(this.#i, e2, true);
  }
  #a = s(t(k.error));
  get error() {
    return i(this.#a);
  }
  set error(e2) {
    c(this.#a, e2, true);
  }
  #o = s(false);
  get forgot() {
    return i(this.#o);
  }
  set forgot(e2) {
    c(this.#o, e2, true);
  }
  contact = k.errorContact;
  #s = s(t(k.seatRetry && !!ae.get()));
  get quick() {
    return i(this.#s);
  }
  set quick(e2) {
    c(this.#s, e2, true);
  }
  #c = s(t(k.error ? `account` : null));
  get sheet() {
    return i(this.#c);
  }
  set sheet(e2) {
    c(this.#c, e2, true);
  }
  last = re(En) ?? ``;
  #l = s(null);
  get gId() {
    return i(this.#l);
  }
  set gId(e2) {
    c(this.#l, e2, true);
  }
  #u = s(false);
  get gFail() {
    return i(this.#u);
  }
  set gFail(e2) {
    c(this.#u, e2, true);
  }
  #d = s(false);
  get gReady() {
    return i(this.#d);
  }
  set gReady(e2) {
    c(this.#d, e2, true);
  }
  #f = s(`off`);
  get cf() {
    return i(this.#f);
  }
  set cf(e2) {
    c(this.#f, e2, true);
  }
  #p = s();
  get cfId() {
    return i(this.#p);
  }
  set cfId(e2) {
    c(this.#p, e2, true);
  }
  #m = s(0);
  get cfTry() {
    return i(this.#m);
  }
  set cfTry(e2) {
    c(this.#m, e2, true);
  }
  cfToken = ``;
  cfApi;
  #h = s(t([]));
  get notices() {
    return i(this.#h);
  }
  set notices(e2) {
    c(this.#h, e2, true);
  }
  #g = s(``);
  get noticeId() {
    return i(this.#g);
  }
  set noticeId(e2) {
    c(this.#g, e2, true);
  }
  ad = typeof location < `u` && new URLSearchParams(location.search).has(`ad`);
  ver = j;
  #_ = s(t(M));
  get beat() {
    return i(this.#_);
  }
  set beat(e2) {
    c(this.#_, e2, true);
  }
  constructor() {
    k.errorContact = false, k.seatRetry = false;
  }
  get open() {
    let e2 = P.list.find((e3) => e3.id === P.picked)?.sectsOff, t2 = e2?.length ? N.filter((t3) => !e2.includes(t3)) : N;
    return t2.length ? t2 : N;
  }
  get sect() {
    let e2 = N[Math.floor(this.beat / 2) % N.length];
    return this.open.includes(e2) ? e2 : this.cast[0];
  }
  get gender() {
    return this.beat % 2 ? `nu` : `nam`;
  }
  pickSect(e2) {
    this.beat = N.indexOf(e2) * 2;
  }
  #v = s(t(f[N[Math.floor(M / 2) % N.length]].element));
  get el() {
    return i(this.#v);
  }
  set el(e2) {
    c(this.#v, e2, true);
  }
  get cast() {
    let e2 = this.el, t2 = this.open, n2 = e2 ? t2.filter((t3) => f[t3].element === e2) : t2;
    return n2.length ? n2 : t2;
  }
  pickEl(e2) {
    this.el = e2, this.cast.includes(this.sect) || this.pickSect(this.cast[0]);
  }
  nextBeat() {
    if (this.beat % 2 == 0) {
      this.beat++;
      return;
    }
    let e2 = this.cast;
    this.pickSect(e2[(e2.indexOf(this.sect) + 1) % e2.length]);
  }
  get signed() {
    return P.on && !!P.account;
  }
  get cfWhy() {
    let e2 = this.cf;
    return this.mode !== `register` || this.quick ? `` : e2 === `wait` ? x(`ui.login.captchaWhy`) : e2 === `ask` ? x(`ui.login.captchaAskWhy`) : e2 === `fail` ? x(`ui.login.captchaFail`) : ``;
  }
  get submitLabel() {
    let e2 = this.cf;
    return this.busy ? x(`ui.login.busy`) : this.quick ? x(`ui.conn.rejoin`) : this.mode === `login` ? x(`ui.login.submit`) : x(e2 === `wait` ? `ui.login.captchaWait` : e2 === `ask` ? `ui.login.captchaAsk` : `ui.login.tab.register`);
  }
  get showLast() {
    return this.mode === `login` && !!this.last && this.username.trim().toLowerCase() !== this.last;
  }
  get google() {
    return !!this.gId && !this.gFail && !this.quick && !Ie();
  }
  get gm() {
    return Fe() && !this.quick;
  }
  get only() {
    return Ie() && !this.quick;
  }
  get gmFirst() {
    return this.gm && !this.only;
  }
  async loginGamota() {
    if (this.busy || Ve.dialog) return;
    void requestMobilePlayDisplay();
    this.error = ``;
    let e2 = await Ue((e3) => void this.finish(() => A.gamota(e3)).then(() => {
      this.error && this.openAccount();
    }));
    e2 && (this.error = { k: e2 }, this.openAccount());
  }
  async playNow() {
    if (this.busy || Ve.dialog) return;
    void requestMobilePlayDisplay();
    this.error = ``;
    let e2 = await Re((e3) => void this.finish(() => A.gamota(e3)).then(() => {
      this.error && this.openAccount();
    }));
    e2 && (this.error = { k: e2 }, this.openAccount());
  }
  get help() {
    return this.forgot || this.contact && this.error === k.error;
  }
  get closable() {
    return !!this.sheet && !this.busy;
  }
  openAccount() {
    return this.sheet = `account`, !this.username && this.last && this.mode === `login` && (this.username = this.last), !!this.username;
  }
  useLast() {
    this.username = this.last;
  }
  setMode(e2) {
    this.mode = e2, this.error = ``;
  }
  unquick() {
    this.quick = false, this.error = ``;
  }
  close() {
    this.busy || (this.sheet = null);
  }
  async reenter() {
    if (!ae.get()) {
      this.quick = false;
      return;
    }
    void requestMobilePlayDisplay();
    this.busy = true;
    try {
      k.error = ``, await qe(), this.error = k.error, ae.get() || (this.quick = false);
    } finally {
      this.busy = false;
    }
  }
  async finish(e2, t2 = ``) {
    void requestMobilePlayDisplay();
    this.busy = true, this.forgot = false;
    try {
      await O();
      let n2 = await e2();
      if (P.on ? (De(), ie.set(n2.token), await Ce(true), !P.roles.length && Ee() && Oe(Ee())) : (setAccountMetadata(n2.account ?? { username: t2 }), ae.set(n2.token)), t2 && ne(En, t2), k.error = ``, this.sheet = null, await qe(), this.error = k.error, !this.error && this.ad) {
        let e3 = new URL(location.href);
        e3.searchParams.delete(`ad`), history.replaceState(history.state, ``, e3);
      }
    } catch (e3) {
      this.error = oe(e3), this.forgot = e3 instanceof se && e3.status === 401 && this.mode === `login`;
    } finally {
      this.busy = false;
    }
  }
  async submit() {
    if (this.busy) return;
    this.error = ``;
    let e2 = this.username.trim().toLowerCase(), t2 = this.password;
    if (this.quick) {
      await this.reenter();
      return;
    }
    if (!e2 || !t2) {
      this.error = { k: `ui.login.needFields` };
      return;
    }
    if (this.mode === `register` && t2 !== this.confirm) {
      this.error = { k: `ui.login.pwMismatch` };
      return;
    }
    this.cfWhy || (await this.finish(() => this.mode === `login` ? A.login(e2, t2) : A.register(e2, t2, this.cfToken || void 0), e2), this.mode === `register` && this.error && this.cfReset());
  }
  async enterGame(e2) {
    if (!this.busy) {
      void requestMobilePlayDisplay();
      this.busy = true, this.error = ``, k.error = ``;
      try {
        await qe({ enter: true, aid: e2 }), this.error = k.error;
      } finally {
        this.busy = false;
      }
    }
  }
  go() {
    if (!this.busy && (this.signed || this.gm)) void requestMobilePlayDisplay();
    return this.signed ? (this.enterGame(), false) : this.gm ? (Ge.then(() => Ve.vn ? this.loginGamota() : this.playNow()), false) : this.openAccount();
  }
  cfReset() {
    this.cfId && this.cfApi && (this.cfToken = ``, this.cf = `wait`, this.cfApi.reset(this.cfId));
  }
  cfRetry() {
    this.cfTry++;
  }
  key(e2, t2) {
    if (e2.key === `Escape`) return t2.lang ? t2.closeLang() : this.close(), true;
    if (e2.key === `Enter` && !this.sheet && !t2.lang && !t2.onButton) {
      if (e2.preventDefault(), t2.down) le();
      else {
        let e3 = this.go();
        this.sheet && t2.opened?.(e3);
      }
      return true;
    }
    return false;
  }
  start(e2, t2) {
    return n(() => {
      let n2 = R();
      o(() => {
        if (this.beat, this.sheet || n2 || this.open.length < 2) return;
        let e3 = setTimeout(() => this.nextBeat(), 3800);
        return () => clearTimeout(e3);
      });
      let r2 = setTimeout(() => {
        let e3 = t2();
        ue(N.map((t3) => h(de(t3, e3)))), ue(N.flatMap((e4) => [`create/portrait-${e4}-nam`, `create/portrait-${e4}-nu`, `sect/crest-${e4}`]).filter(v).map((e4) => _(e4)));
      }, 2500);
      o(() => {
        P.picked;
        let e3 = false;
        return $e().then((t3) => {
          e3 || (this.notices = t3, this.noticeId = t3[0]?.id ?? ``);
        }), () => {
          e3 = true;
        };
      });
      let i2 = true;
      return Cn ??= A.googleConfig().then((e3) => e3.clientId ?? null, () => (Cn = null, null)), Cn.then((e3) => {
        if (!i2 || !e3) return;
        this.gId = e3;
        let t3 = () => void Sn().catch(() => {
          i2 && (this.gFail = true);
        });
        typeof requestIdleCallback == `function` ? requestIdleCallback(t3, { timeout: 3e3 }) : setTimeout(t3, 1500);
      }), o(() => {
        let t3 = e2.google(), n3 = this.gId;
        if (this.gReady = false, !t3 || !n3 || this.gFail) return;
        let r3 = false, i3 = setTimeout(() => void Sn().then((e3) => {
          if (r3) return;
          e3.initialize({ client_id: n3, callback: (e4) => void this.finish(() => A.google(e4.credential)) }), e3.renderButton(t3, { theme: `outline`, size: `large`, type: `icon`, shape: `circle`, locale: b.locale });
          let i4 = t3.querySelector(`iframe`);
          i4 ? i4.addEventListener(`load`, () => {
            r3 || (this.gReady = true);
          }, { once: true }) : this.gReady = true;
        }, () => {
          r3 || (this.gFail = true);
        }), 240);
        return () => {
          r3 = true, clearTimeout(i3);
        };
      }), o(() => {
        let t3 = e2.turnstile();
        if (this.cfTry, !t3) return;
        let n3 = false;
        return Tn !== null && (this.cf = `wait`), A.turnstileConfig().then(({ siteKey: e3 }) => {
          if (Tn = e3, !n3) {
            if (!e3) {
              this.cf = `off`;
              return;
            }
            return this.cf = `wait`, wn ??= new Promise((e4, t4) => {
              let n4 = document.createElement(`script`);
              n4.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`, n4.onload = () => e4(window.turnstile), n4.onerror = () => {
                wn = null, n4.remove(), t4();
              }, document.head.append(n4);
            }), wn.then((r3) => {
              n3 || (this.cfApi = r3, this.cfId = r3.render(t3, { sitekey: e3, theme: `light`, size: `flexible`, appearance: `interaction-only`, language: b.locale === `vi` ? `vi` : `auto`, callback: (e4) => {
                this.cfToken = e4, this.cf = `ok`;
              }, "expired-callback": () => {
                this.cfToken = ``, this.cf = `wait`;
              }, "before-interactive-callback": () => {
                this.cf = `ask`;
              }, "after-interactive-callback": () => {
                this.cf === `ask` && (this.cf = `wait`);
              }, "error-callback": () => {
                this.cfToken = ``, this.cf = `fail`;
              }, "unsupported-callback": () => {
                this.cf = `fail`;
              } }));
            }, () => {
              n3 || (this.cf = `fail`);
            });
          }
        }).catch((e3) => {
          let t4 = e3 instanceof se && e3.status === 404;
          t4 && (Tn = null), n3 || (this.cf = t4 ? `off` : `fail`);
        }), () => {
          n3 = true, this.cfId && this.cfApi?.remove(this.cfId), this.cfId = void 0, this.cfToken = ``, this.cf = `off`;
        };
      }), Pe(null), Ne((e3) => {
        e3 && !this.signed ? this.finish(() => A.gamota(e3)).then(() => {
          this.error && this.openAccount();
        }) : this.error ? this.enterGame() : u(x(`ui.settings.gamotaLinked`), `info`);
      }), Be(), o(() => {
        Fe() && Me();
      }), () => {
        i2 = false, clearTimeout(r2), Pe(null), Ne(null);
      };
    });
  }
};
function On(e2) {
  let t2 = `login:or-rule`;
  if (e2.textures.exists(t2)) return t2;
  let n2 = e2.textures.createCanvas(t2, 4, 4);
  return n2.context.fillStyle = `rgba(85,98,127,0.4)`, n2.context.fillRect(0, 0, 4, 4), n2.refresh(), t2;
}
var kn = class {
  root;
  over;
  scrim;
  panel;
  body;
  close;
  grab;
  user;
  pw;
  conf;
  google;
  gIn;
  cf;
  cfSlot;
  cfIn;
  go;
  box = { w: 440, x: 0, maxH: 600, bottom: false, safeB: 0 };
  a = 0;
  aTw = null;
  lift = 0;
  stops = [];
  wrapW = 0;
  wraps = [];
  chips = [];
  scene;
  f;
  constructor(e2, t2, n2) {
    installBanNotice(e2);
    this.scene = e2, this.f = t2;
    let r2 = D.narrow, i2 = D.short, a2 = !D.touch, o2 = this.root = new ct(e2, { screen: true, depth: n2, place: () => [0, 0], lay: {} }), s2 = this.over = new ct(e2, { screen: true, depth: 100 + n2, place: () => [0, 0], lay: {} }), c2 = new vn(o2, {});
    o2.top.add(c2), this.scrim = c2.add(new B(o2, { abs: { x: 0, y: 0 } }, `login-scrim`, { r: 0, fill: ot(0.35) })), this.scrim.c.setInteractive(new $.Geom.Rectangle(0, 0, 1, 1), $.Geom.Rectangle.Contains), this.scrim.c.on(`pointerdown`, (e3, n3, r3, i3) => {
      i3.stopPropagation(), t2.close();
    }), this.panel = c2.add(new Xt(o2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` }, `card`)), this.panel.c.setInteractive(new $.Geom.Rectangle(0, 0, 1, 1), $.Geom.Rectangle.Contains);
    let u2 = r2 ? 16 : 24, d2 = i2 ? 8 : 10;
    this.body = this.panel.add(new xt(o2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: d2, pad: [i2 ? 10 : 16, u2, 20, u2] } }));
    let f2 = this.body.content;
    yt.set(o2.holder, (e3) => {
      this.lift = e3 / o2.k, this.apply();
    });
    let p2 = f2.add(new H(o2, { dir: `row`, justify: `center`, pad: [0, 40] })), m2 = (e3) => new J(o2, { w: r2 ? 40 : 56, h: 2 }, (t3, n3, r3, i3) => {
      let a3 = t3.createLinearGradient(e3 ? r3 : 0, 0, e3 ? 0 : r3, 0);
      a3.addColorStop(0, `rgba(60,90,150,0)`), a3.addColorStop(1, `rgba(60,90,150,0.55)`), t3.fillStyle = a3, t3.fillRect(0, 0, r3, i3);
    });
    p2.lay.align = `center`, p2.lay.gap = 10, p2.add(m2(false)), p2.add(new Xt(o2, { dir: `row`, justify: `center`, pad: [5, 4] }, `title`)).add(new V(o2, {}, { px: o2.fs(r2 ? `xl` : `x2`), weight: 900, ...Jt, color: z.navy900 }, x(`ui.login.enter`))), p2.add(m2(true)), p2.shown = !i2;
    let h2 = f2.add(new H(o2, { dir: `row`, align: `center`, justify: `between`, gap: 6, pad: [0, i2 ? 44 : 0, 0, 0] })), g2 = h2.add(new H(o2, { dir: `row`, align: `center`, gap: 4, shrink: 1 })), _2 = touchFont(o2, 14, o2.fs(`sm`));
    g2.add(new V(o2, {}, { px: _2, weight: 500, color: z.ink900 }, x(`ui.login.rejoinAs`))), g2.add(new V(o2, { shrink: 1 }, { px: _2, weight: 700, color: z.ink900 }, t2.last || x(`ui.login.rejoinLast`))), h2.add(new kt(o2, {}, { size: D.row, variant: `line`, text: x(`ui.login.switchAcc`) }, () => t2.unquick()));
    let v2 = f2.add(new H(o2, { dir: `row`, align: `center`, gap: 6 }));
    v2.add(new q(o2, {}, { px: _2, weight: 500, color: W.sub }, 1.45, 0, x(`ui.login.lastUser`))), mn(v2.add(new Dt(o2, {}, { size: `sm`, icon: `person`, text: t2.last }, () => {
      t2.useLast(), this.pw.focus();
    })), 13);
    let y2 = D.touch ? touchUnits(o2, 44) : r2 ? 37 : void 0, b2 = a2 ? `lg` : `md`, S2 = (e3) => {
      let t3 = f2.add(new H(o2, { dir: `col`, align: `stretch`, gap: 5 }));
      return t3.add(new q(o2, {}, { px: _2, weight: 800, color: z.navy900 }, 1.45, 0, e3)), t3;
    }, ee2 = () => void t2.submit(), C2 = S2(x(`ui.login.username`));
    this.user = C2.add(new Bt(o2, {}, { icon: `person`, size: b2, h: y2, maxlength: 16, placeholder: x(`ui.login.usernameHint`), onInput: (e3) => {
      t2.username = e3;
    }, onEnter: ee2 }));
    let w2 = S2(x(`ui.login.password`));
    this.pw = w2.add(new rn(o2, {}, { icon: `padlock`, size: b2, h: y2, maxlength: 72, onInput: (e3) => {
      t2.password = e3;
    }, onEnter: ee2 }));
    let T2 = S2(x(`ui.login.confirm`));
    this.conf = T2.add(new rn(o2, {}, { icon: `padlock`, size: b2, h: y2, maxlength: 72, onInput: (e3) => {
      t2.confirm = e3;
    }, onEnter: ee2 }));
    for (let e3 of [this.user, this.pw, this.conf]) mn(e3, 16);
    this.cf = f2.add(new H(o2, { h: 0 }));
    let E2 = f2.add(new H(o2, { dir: `col`, align: `stretch`, gap: 6 })), te2 = Ft(o2, {}, { px: _2, lines: 3 }), O2 = te2.text;
    E2.add(te2.chip);
    let k2 = E2.add(new H(o2, { dir: `row`, align: `center`, gap: 8 })), ne2 = Ft(o2, { grow: 1, shrink: 1 }, { px: _2, lines: 3 }), re2 = ne2.text;
    re2.text = x(`ui.login.captchaFail`), k2.add(ne2.chip), mn(k2.add(new kt(o2, { shrink: 0 }, { size: D.row, variant: `line`, icon: `cycle`, text: x(`ui.kit.retry`) }, () => t2.cfRetry())), D.row === `xs` ? 12 : 14);
    let ie2 = E2.add(new q(o2, {}, { px: o2.fs(`xs`), weight: 500, color: W.sub }, 1.4)), A2 = E2.add(new H(o2, { dir: `col`, align: `start`, gap: 6 })), ae2 = A2.add(new kt(o2, {}, { size: D.row, variant: `line`, icon: `zalo`, text: x(`ui.changelog.zaloJoin`) }, () => Ut(Ht()))), oe2 = A2.add(new kt(o2, {}, { size: D.row, variant: `line`, icon: `discord`, text: x(`ui.changelog.discordJoin`) }, () => Ut(Wt())));
    for (let [e3, t3] of [[ae2, `zalo`], [oe2, `discord`]]) hn(e3, t3), mn(e3, D.row === `xs` ? 12 : 14);
    this.wraps.push([ie2, touchFont(o2, 12, o2.fs(`xs`)), 500]), this.chips = [[O2, _2, 52], [re2, _2, 150]], this.go = f2.add(new kt(o2, { h: a2 ? 52 : 46 }, { variant: `gold`, size: `lg`, text: t2.submitLabel, px: touchFont(o2, 16, o2.fs(a2 ? `xl` : `lg`)), reason: () => t2.cfWhy }, ee2));
    const localSignIn = f2.add(new kt(o2, { h: 42 }, { variant: `line`, size: `md`, text: `Đăng nhập` }, () => {
      t2.unquick();
      t2.setMode(`login`);
    })), localSignUp = f2.add(new kt(o2, { h: 42 }, { variant: `line`, size: `md`, text: `Đăng ký` }, () => {
      t2.unquick();
      t2.setMode(`register`);
    }));
    let se2 = f2.add(new H(o2, { dir: `row`, align: `center`, gap: 6 })), j2 = On(e2);
    se2.add(new Et(o2, { h: 1, grow: 1 }, j2)), se2.add(new q(o2, {}, { px: o2.fs(`xs`), weight: 500, color: W.sub }, 1.45, 0, x(`ui.login.or`))), se2.add(new Et(o2, { h: 1, grow: 1 }, j2));
    let ce2 = f2.add(new H(o2, { h: 40 }));
    this.close = s2.top.add(new kt(s2, { abs: { x: 0, y: 0 } }, { size: D.row, variant: `soft`, round: true }, () => {
      t2.sheet = null;
    })), this.close.add(Y(s2)), mn(this.close, D.row === `xs` ? 12 : 14), this.grab = s2.top.add(new B(s2, { abs: { x: 0, y: 0 }, w: 46, h: 5 }, `login-grab`, { r: U.sm, fill: z.sky600 })), this.google = new _n(ce2, e2, { scroller: this.body, style: { display: `flex`, justifyContent: `center` } });
    let le2 = document.createElement(`div`);
    Object.assign(le2.style, { display: `flex`, justifyContent: `center`, alignItems: `center`, gap: `16px`, width: `100%`, minHeight: `40px` });
    let ue2 = gn(x(`ui.login.gamota`), () => void t2.loginGamota());
    this.gIn = document.createElement(`div`), Object.assign(this.gIn.style, { width: `40px`, height: `40px`, opacity: `0`, transition: R() ? `` : `opacity 180ms cubic-bezier(0.2, 0.8, 0.2, 1)` }), le2.append(ue2, this.gIn), this.google.el.appendChild(le2), this.cfSlot = new _n(this.cf, e2, { scroller: this.body }), this.cfIn = document.createElement(`div`), Object.assign(this.cfIn.style, { display: `flex` }), this.cfSlot.el.appendChild(this.cfIn), this.stops.push(K(() => {
      let e3 = t2.quick, n3 = t2.mode === `register`, r3 = t2.cf, i3 = t2.only;
      h2.shown = e3, C2.shown = w2.shown = !e3 && !i3, v2.shown = !e3 && !i3 && t2.showLast, T2.shown = !e3 && !i3 && n3, this.conf.disabled = e3 || !n3, this.user.disabled = this.pw.disabled = e3, this.user.value = t2.username, this.pw.value = t2.password, this.conf.value = t2.confirm, this.cf.shown = !e3 && !i3 && n3 && (r3 === `ask` || r3 === `fail` && !!t2.cfId), O2.text = l(t2.error), te2.chip.shown = !!t2.error, k2.shown = r3 === `fail`, ie2.text = x(t2.forgot ? `ui.login.forgot` : `ui.login.seatsHelp`), ie2.shown = t2.help, A2.shown = t2.help, ae2.shown = Vt(), oe2.shown = HasDiscord(), E2.shown = !!t2.error || r3 === `fail`, this.go.set({ text: t2.submitLabel, disabled: t2.busy || !!t2.cfWhy }), localSignIn.shown = n3, localSignUp.shown = !n3, localSignIn.set({ disabled: t2.busy }), localSignUp.set({ disabled: t2.busy }), this.go.shown = !i3, ce2.shown = (t2.google || t2.gm) && !t2.gmFirst, se2.shown = ce2.shown && !i3, this.gIn.style.display = t2.google ? `` : `none`, this.gIn.style.opacity = t2.gReady ? `1` : `0`;
      let a3 = ce2.shown && t2.gm && t2.sheet === `account`;
      ue2.style.display = t2.gm ? `` : `none`, ue2.disabled = t2.busy, ue2.style.transition = a3 && !R() ? `opacity 180ms cubic-bezier(0.2, 0.8, 0.2, 1) 200ms, visibility 0s linear 200ms` : `none`, ue2.style.opacity = a3 ? `1` : `0`, ue2.style.visibility = a3 ? `visible` : `hidden`, this.close.set({ disabled: t2.busy }), o2.dirty();
    })), this.stops.push(K(() => {
      (t2.cf === `ask` || t2.cf === `fail`) && e2.events.once($.Scenes.Events.POST_UPDATE, () => this.body.reveal(this.go));
    }));
    let de2 = null;
    touchActionsWithin(f2), touchAction(this.close, { square: true });
    if (D.touch) {
      ce2.lay.h = touchUnits(o2, 44);
      Object.assign(le2.style, { minHeight: `44px` });
      Object.assign(this.gIn.style, { minWidth: `44px`, minHeight: `44px` });
    }
    this.panel.c.name = `login:auth-panel`, this.body.c.name = `login:auth-scroll`, this.close.c.name = `login:auth-close`, this.go.c.name = `login:auth-submit`;
    this.user.c.name = `login:username`, this.pw.c.name = `login:password`, this.conf.c.name = `login:confirm`;
    this.stops.push(K(() => {
      let e3 = t2.sheet === `account`;
      if (e3 === de2) return;
      let n3 = de2 === null;
      de2 = e3, this.show(e3, n3);
    })), c2.before = (e3, t3) => this.place(e3, t3);
  }
  fit(e2) {
    e2 = { ...e2, bottom: false, safeB: e2.safe?.b ?? e2.safeB ?? 0 };
    this.box = e2;
    let t2 = D.narrow ? 16 : 24;
    this.body.content.lay.pad = [D.touch && D.short ? touchUnits(this.root, 54) : D.short ? 10 : 16, t2, D.short ? 14 : e2.bottom ? 20 + e2.safeB : 20, t2], this.panel.setSkin(e2.bottom ? `login-sheet-b` : `login-sheet`, { r: e2.bottom ? U.x2 : U.lg, flat: e2.bottom ? `bottom` : void 0, fill: `#ffffff`, drop: [[10, 30, ot(0.22)]] }), this.grab.shown = e2.bottom;
    let n2 = e2.w - t2 * 2;
    if (n2 !== this.wrapW) {
      this.wrapW = n2;
      for (let [e3, t3, r2] of this.wraps) bn(e3, n2, t3, r2);
      for (let [e3, t3, r2] of this.chips) bn(e3, n2 - r2, t3, 800);
    }
    this.cfIn.style.width = `${n2}px`, this.root.dirty();
  }
  rect = { x: 0, y: 0, w: 0, h: 0 };
  place(e2, t2) {
    let n2 = this.box, r2 = this.panel, safe = n2.safe ?? {}, gap = touchUnits(this.root, 8, 8), visibleHeight = D.touch ? Math.min(t2, (te.vv || te.h) * entryPixelRatio / this.root.k) : t2;
    let left = (safe.l ?? 0) + gap, top = (safe.t ?? 0) + gap, right = (safe.r ?? 0) + gap, bottom = (safe.b ?? 0) + gap;
    let panelWidth = Math.min(n2.w, Math.max(1, e2 - left - right));
    n2.x = left + (e2 - left - right - panelWidth) / 2;
    this.scrim.lay.w = e2, this.scrim.lay.h = t2, this.scrim.measure(), r2.lay.w = panelWidth, this.body.hintW = panelWidth, r2.lay.h = void 0, r2.measure();
    let i2 = Math.min(r2.mh, n2.maxH, Math.max(1, visibleHeight - top - bottom));
    r2.lay.h = i2, r2.measure();
    let a2 = top + Math.max(0, (visibleHeight - top - bottom - i2) / 2);
    r2.lay.abs = { x: n2.x, y: a2 }, this.rect = { x: n2.x, y: a2, w: panelWidth, h: i2 }, this.close.measure(), this.close.lay.abs = { x: n2.x + panelWidth - gap - this.close.mw, y: a2 + gap }, this.grab.lay.abs = { x: n2.x + (panelWidth - 46) / 2, y: a2 + gap }, this.over.dirty();
  }
  show(e2, t2) {
    this.aTw?.remove();
    let n2 = (e3) => {
      this.root.gate = e3, this.over.gate = e3;
    };
    if (e2) n2(true), this.scrim.c.setAlpha(1), !R() && !t2 && this.scene.tweens.add({ targets: this.scrim.c, alpha: { from: 0, to: 1 }, duration: 180, ease: `Cubic.easeOut` }), !D.touch && !this.f.quick && !t2 && this.scene.time.delayedCall(60, () => (this.f.username ? this.pw : this.user).focus()), this.body.toStart();
    else {
      this.scrim.c.setAlpha(0);
      for (let e3 of [this.user, this.pw, this.conf]) e3.blur();
    }
    let r2 = +!!e2;
    if (R() || t2 && e2) {
      this.a = r2, this.apply(), e2 || n2(false);
      return;
    }
    let i2 = { a: this.a };
    this.aTw = this.scene.tweens.add({ targets: i2, a: r2, duration: 200, ease: `Cubic.easeOut`, onUpdate: () => {
      this.a = i2.a, this.apply();
    }, onComplete: () => {
      this.aTw = null, this.a = r2, this.apply(), e2 || n2(false);
    } });
  }
  apply() {
    let e2 = this.root.k, t2 = Math.round((24 * (1 - this.a) - this.lift) * e2);
    this.panel.c.setAlpha(this.a), this.panel.c.y = Math.round(this.rect.y * e2) + t2, this.over.holder.setAlpha(this.a).setY(t2);
  }
  update() {
    const visibleHeight = D.touch ? te.vv : 0;
    if (visibleHeight !== this.visibleHeight) this.visibleHeight = visibleHeight, this.lift = 0, this.root.dirty();
    if (this.root.layout(), this.apply(), this.over.layout(), this.google.place(), this.cfSlot.place(), this.cf.shown) {
      let e2 = Math.ceil(this.cfIn.offsetHeight);
      e2 !== this.cf.lay.h && (this.cf.lay.h = e2, this.root.dirty());
    }
  }
  get boxes() {
    return { google: () => this.f.sheet === `account` ? this.gIn : void 0, turnstile: () => this.f.sheet === `account` && this.f.mode === `register` && !this.f.quick ? this.cfIn : void 0 };
  }
  get typing() {
    return this.user.focused || this.pw.focused || this.conf.focused;
  }
  destroy() {
    for (let e2 of this.stops) e2();
    this.aTw?.remove(), this.google.destroy(), this.cfSlot.destroy(), this.root.destroy(), this.over.destroy();
  }
};
function An(e2) {
  let t2 = e2.lay.pad;
  Array.isArray(t2) && t2.length === 2 && (e2.lay.pad = [0, t2[1], 0, t2[1] - 4]);
}
var jn = ``, Mn = { new: [`ui.servers.tag.new`, `success`], hot: [`ui.servers.tag.hot`, `warn`], rec: [`ui.servers.tag.rec`, `accent`] }, Nn = [[`success`, `ui.servers.free`], [`mid`, `ui.servers.mid`], [`warn`, `ui.servers.busy`], [`danger`, `ui.servers.full`], [`faint`, `ui.servers.draining`]], Pn = class {
  #e = s(jn);
  get self() {
    return i(this.#e);
  }
  set self(e2) {
    c(this.#e, e2, true);
  }
  #t = s(``);
  get selfName() {
    return i(this.#t);
  }
  set selfName(e2) {
    c(this.#t, e2, true);
  }
  #n = s(t([]));
  get list() {
    return i(this.#n);
  }
  set list(e2) {
    c(this.#n, e2, true);
  }
  #r = s(t({}));
  get status() {
    return i(this.#r);
  }
  set status(e2) {
    c(this.#r, e2, true);
  }
  #i = s(false);
  get open() {
    return i(this.#i);
  }
  set open(e2) {
    c(this.#i, e2, true);
  }
  #a = s(`all`);
  get tab() {
    return i(this.#a);
  }
  set tab(e2) {
    c(this.#a, e2, true);
  }
  #o = s(null);
  get zone() {
    return i(this.#o);
  }
  set zone(e2) {
    c(this.#o, e2, true);
  }
  start() {
    if (P.on) return () => {
    };
    let e2 = true;
    return ke().then((t2) => {
      if (e2) {
        if (this.selfName = t2?.name ?? ``, t2?.list.some((e3) => e3.id === t2.self)) {
          this.self = t2.self, this.list = _e(t2.list, Se.get());
          for (let t3 of this.list) I(t3.url).then((n2) => {
            e2 && (this.status[t3.id] = n2);
          });
        } else I(location.origin).then((t3) => {
          e2 && (this.status[jn] = t3);
        });
      }
    }), () => {
      e2 = false;
    };
  }
  role(e2) {
    return we(e2, P.roles.filter((t2) => t2.sid === e2));
  }
  #s = a(() => {
    let e2 = (e3, t2) => e3 ? p(t2, () => `${L(e3)} · ${S(e3)}`) : ``;
    return P.on ? P.list.map((t2) => {
      let n2 = F(t2), r2 = this.role(t2.id), i2 = t2.state === `soon`;
      return { id: t2.id, name: t2.name, zone: t2.zone ?? ``, open: t2.open, sv: n2, tag: t2.tag, mine: !!r2, picked: t2.id === P.picked, soon: i2, role: r2, label: i2 ? x(`ui.servers.soon`, { time: e2(t2.open, t2.tz) }) : x(n2.key, { n: n2.n }), sub: r2 ? r2.name ? `${r2.name} · ${Qe({ realm: r2.realm ?? 0, layer: r2.layer ?? 1 })}` : x(`ui.servers.noChar`) : ``, go: () => {
        i2 || (this.open = false, Oe(t2.id));
      } };
    }) : this.list.map((e3) => {
      let t2 = xe(this.status[e3.id]);
      return { id: e3.id, name: e3.name, zone: ``, sv: t2, label: x(t2.key, { n: t2.n }), tag: ``, sub: e3.id === this.self ? x(`ui.servers.here`) : ``, mine: false, picked: e3.id === this.self, soon: false, go: () => {
        this.open = false, e3.id !== this.self && (Se.set(e3.id), le(e3.url));
      } };
    });
  });
  get items() {
    return i(this.#s);
  }
  set items(e2) {
    c(this.#s, e2);
  }
  get here() {
    return P.on ? P.list.find((e2) => e2.id === P.picked) : this.list.find((e2) => e2.id === this.self);
  }
  get name() {
    return this.here?.name || this.selfName || x(`ui.servers.title`);
  }
  get view() {
    if (P.on) {
      let e2 = P.list.find((e3) => e3.id === P.picked);
      return e2 ? F(e2) : Te;
    }
    return xe(this.status[this.self]);
  }
  get down() {
    return this.view.key === Te.key;
  }
  get many() {
    return this.items.length > 0;
  }
  get mine() {
    return ye(this.items.filter((e2) => e2.mine), P.roles);
  }
  get tabs() {
    return this.mine.length ? [[`mine`, x(`ui.servers.mine`), `person`], [`all`, x(`ui.servers.all`), `pagoda`]] : [];
  }
  get zones() {
    return ve(this.items);
  }
  get zoneId() {
    let e2 = this.zones;
    return this.zone !== null && e2.includes(this.zone) ? this.zone : e2[0] ?? ``;
  }
  get shown() {
    let e2 = this.tab === `mine` && this.mine.length ? this.mine : je(this.items), t2 = this.zoneId;
    return this.tab === `mine` && this.mine.length ? e2 : e2.filter((e3) => e3.zone === t2);
  }
  toggle() {
    this.open || (this.tab = `all`, this.zone = this.zones[0] ?? ``), this.open = !this.open;
  }
}, Fn = `server-gate`, In = [`ui.servers.free`, `ui.servers.mid`, `ui.servers.busy`, `ui.servers.full`], Ln = class extends Xt {
  txt;
  constructor(e2, t2, n2) {
    let r2 = D.narrow, i2 = !D.short, a2 = (t3, n3) => Q(e2, r2 ? n3 : t3), o2 = (e3, t3) => Yt(r2 ? t3 : e3);
    super(e2, { dir: `row`, align: `center`, gap: i2 ? a2(10, 10) : 10, minH: i2 ? a2(68, 48) : r2 ? 46 : 50, pad: i2 ? [3, a2(12, 12), 3, a2(12, 12)] : [3, 8, 3, 8], ...t2 }, `row`), this.add(new G(e2, i2 ? a2(62, 40) : r2 ? 38 : 46, Fn, void 0, false, true));
    let s2 = this.txt = this.add(new H(e2, r2 ? { dir: `col`, align: `start`, gap: 2, grow: 1, shrink: 1 } : { dir: `row`, align: `center`, gap: i2 ? a2(16, 16) : 12, grow: 1, shrink: 1 })), c2 = s2.add(new q(e2, { shrink: 0 }, { px: i2 ? o2(27, 15.5) : e2.fs(r2 ? `lg` : `xl`), weight: 800, color: W.title }, 1.2)), l2 = s2.add(new B(e2, { dir: `row`, align: `center`, gap: 5, shrink: 1, h: i2 ? a2(30, 20) : r2 ? 20 : 26, pad: i2 ? [0, a2(12, 9), 0, a2(10, 7)] : [0, r2 ? 8 : 10, 0, r2 ? 6 : 8] }, `srv-state`, null));
    l2.add(new B(e2, i2 ? { w: a2(11, 7), h: a2(11, 7) } : r2 ? { w: 7, h: 7 } : { w: 9, h: 9 }, `srv-dot`, { r: U.pill, fill: `#ffffff` }));
    let u2 = l2.add(new q(e2, { shrink: 1 }, { px: i2 ? o2(17, 12) : e2.fs(r2 ? `xs` : `sm`), weight: 800, color: `#ffffff` }, 1.2));
    u2.setWrap(320);
    let d2;
    i2 ? (d2 = this.add(new H(e2, { dir: `row`, align: `center`, gap: a2(8, 6), shrink: 0 })), r2 || d2.add(new J(e2, { w: a2(24, 16), h: a2(20, 14), shrink: 0 }, (e3, t3, n3, r3) => {
      e3.strokeStyle = `#2f86e8`, e3.fillStyle = `#2f86e8`, e3.lineWidth = r3 * 0.16, e3.lineCap = `round`, e3.lineJoin = `round`;
      let i3 = (t4, i4) => {
        let a3 = i4 > 0 ? n3 * 0.08 : n3 * 0.92, o3 = i4 > 0 ? n3 * 0.74 : n3 * 0.26, s3 = r3 * 0.2;
        e3.beginPath(), e3.moveTo(a3, t4), e3.lineTo(o3, t4), e3.stroke(), e3.beginPath(), e3.moveTo(o3 + i4 * n3 * 0.2, t4), e3.lineTo(o3 - i4 * n3 * 0.02, t4 - s3), e3.lineTo(o3 - i4 * n3 * 0.02, t4 + s3), e3.closePath(), e3.fill(), e3.stroke();
      };
      i3(r3 * 0.28, 1), i3(r3 * 0.72, -1);
    }, 2)), d2.add(new q(e2, {}, { px: o2(18, 13), weight: 800, color: z.navy900 }, 1.2, 0, x(`ui.servers.change`)))) : (d2 = this.add(new kt(e2, { shrink: 0 }, { variant: `line`, size: r2 ? `xs` : `sm`, icon: `cycle`, text: x(`ui.servers.change`) }, () => {
    }))).c.disableInteractive(), this.onTap(() => {
      n2.many && n2.toggle();
    }), dn(this, `outgame-sheet-row`, Zt, () => n2.many), this.sound = false;
    let f2 = K(() => {
      let t3 = n2.view, o3 = n2.many;
      if (c2.text = n2.name, u2.text = x(t3.key, { n: t3.n }), l2.setSkin(`srv-state-${t3.tone}${i2 ? `-m` : ``}`, { r: U.pill, fill: i2 ? t3.tone === `warn` ? `#e66c10` : fn[t3.tone] : [[0, at(fn[t3.tone], 70, `#ffffff`)], [1, fn[t3.tone]]], drop: [[1, 2, `rgba(20,30,60,0.2)`]] }), !r2) {
        let e3 = n2.name.length + u2.text.length <= 22;
        s2.lay.dir = e3 ? `row` : `col`, s2.lay.align = e3 ? `center` : `stretch`, s2.lay.gap = e3 ? i2 ? a2(16, 16) : 12 : 0, s2.lay.justify = e3 && !i2 ? `between` : `start`;
      }
      d2.shown = o3, this.sound = o3, e2.dirty();
    });
    this.c.once($.GameObjects.Events.DESTROY, f2);
    touchAction(this, { font: 14 });
    this.c.name = `login:server-picker`;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.txt.lay;
    i2.dir === `row` && this.mw > n2 + 0.5 && (i2.dir = `col`, i2.align = `start`, i2.gap = 0, i2.justify = `start`, this.root.dirty()), super.arrange(e2, t2, n2, r2);
  }
};
function Rn(e2, t2, n2, r2, i2, a2 = false) {
  let o2 = D.short, s2 = new ct(e2, { screen: true, stage: a2, depth: t2, place: () => [0, 0], lay: {} }), c2 = s2.top.add(new vn(s2, {})), l2 = c2.add(new B(s2, { abs: { x: 0, y: 0 } }, `login-veil`, { r: 0, fill: `rgba(10,14,30,0.55)` }));
  l2.c.setInteractive(new $.Geom.Rectangle(0, 0, 1, 1), $.Geom.Rectangle.Contains), l2.c.on(`pointerdown`, (e3, t3, n3, i3) => {
    i3.stopPropagation(), r2();
  });
  let u2 = i2 === `hub`, d2 = i2 && !u2 ? Lt[i2] : void 0, f2 = c2.add(d2 ? new Z(s2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` }, `win-face`, At, i2) : u2 ? new B(s2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` }, `win-hub`, X) : new Xt(s2, { abs: { x: 0, y: 0 }, dir: `col`, align: `stretch` }, `card`));
  if (f2.c.setInteractive(new $.Geom.Rectangle(0, 0, 1, 1), $.Geom.Rectangle.Contains), R() || (s2.holder.setAlpha(0), e2.tweens.add({ targets: s2.holder, alpha: 1, duration: 180, ease: `Cubic.easeOut` })), u2) {
    let e3 = !D.narrow && !o2, t3 = e3 ? Q(s2, 42) : 38, i3 = f2.add(new Nt(s2, { shrink: 0, ...e3 && { h: t3 } }, { title: n2, onClose: r2 }));
    if (e3) {
      i3.kids.find((e5) => e5 instanceof V)?.style({ px: Yt(24) });
      let e4 = i3.kids.find((e5) => e5 instanceof kt), t4 = e4?.kids.find((e5) => e5 instanceof G);
      e4 && (e4.lay.w = e4.lay.h = Q(s2, 28)), t4 && (t4.lay.w = t4.lay.h = Q(s2, 14));
    }
    return f2.cloudIf = () => false, { root: s2, top: c2, body: f2.add(new H(s2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: [0, 5, 5, 5] })), fit: (e4, n3, r3) => (l2.lay.w = e4, l2.lay.h = n3, l2.measure(), { hh: t3 + 5, left: 5, right: 5, bw: r3 - 10 }), place: (e4, t4, n3, r3) => {
      f2.lay.w = n3, f2.lay.h = void 0, f2.measure(), f2.lay.h = Math.min(f2.mh, r3), f2.measure(), f2.lay.abs = { x: (e4 - n3) / 2, y: (t4 - f2.mh) / 2 };
    } };
  }
  if (d2) {
    let e3 = f2.add(new Nt(s2, { shrink: 0 }, { title: n2, onClose: r2, identity: i2 })), t3 = f2.add(new H(s2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), a3 = (e4) => Pt(d2, e4, D.narrow || o2);
    return { root: s2, top: c2, body: t3, fit: (n3, r3, i3) => {
      l2.lay.w = n3, l2.lay.h = r3, l2.measure(), e3.fitPlaque(i3);
      let o3 = a3(i3), [s3, c3, u3] = It(d2, o3);
      return t3.lay.pad = [0, c3, u3, s3], { hh: o3, left: s3, right: c3, bw: i3 - s3 - c3 };
    }, place: (e4, t4, n3, r3) => {
      let i3 = Math.ceil(Rt(d2, a3(n3))) + 4;
      f2.lay.w = n3, f2.lay.h = void 0, f2.measure(), f2.lay.h = Math.min(f2.mh, r3, t4 - i3 - 8), f2.measure(), f2.lay.abs = { x: (e4 - n3) / 2, y: Math.max(i3, (t4 - f2.mh) / 2) };
    } };
  }
  let p2 = D.narrow || o2, closeSide = touchUnits(s2, 44, 30), m2 = touchUnits(s2, 48, p2 ? 46 : 56), h2 = p2 ? 10 : 16, g2 = f2.add(new H(s2, { h: m2, shrink: 0 })), _2 = g2.add(new q(s2, { abs: { x: 0, y: 0 } }, { px: touchFont(s2, 16, s2.fs(p2 ? `lg` : `xl`)), weight: 800, color: z.ink900, align: `center` }, 1.2, 0, n2)), v2 = g2.add(new B(s2, { abs: { x: 0, y: 0 }, w: closeSide, h: closeSide, dir: `row`, align: `center`, justify: `center` }, `login-dlg-x`, rt(U.pill)));
  v2.add(new J(s2, { w: 12, h: 12 }, (e3, t3, n3, r3) => {
    e3.strokeStyle = z.ink700, e3.lineWidth = 2.2 * t3, e3.lineCap = `round`, e3.beginPath(), e3.moveTo(t3, t3), e3.lineTo(n3 - t3, r3 - t3), e3.moveTo(n3 - t3, t3), e3.lineTo(t3, r3 - t3), e3.stroke();
  })), v2.onTap(r2);
  let y2 = f2.add(new H(s2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
  return f2.add(new J(s2, { h: 1, shrink: 0 }, (e3, t3, n3) => {
    e3.fillStyle = `rgba(44,68,116,0.14)`, e3.fillRect(0, 0, n3, Math.max(1, t3));
  })), { root: s2, top: c2, body: y2, fit: (e3, t3, n3) => {
    l2.lay.w = e3, l2.lay.h = t3, l2.measure();
    let r3 = n3 - 2 * (h2 + closeSide + 4);
    return _2.lay.w = r3, _2.lay.h = m2, _2.lay.abs = { x: (n3 - r3) / 2, y: 0 }, v2.lay.abs = { x: n3 - h2 - closeSide, y: (m2 - closeSide) / 2 }, y2.lay.pad = [0, h2 - 6, h2 - 4, h2 - 6], { hh: m2, left: h2 - 6, right: h2 - 6, bw: n3 - 2 * (h2 - 6) };
  }, place: (e3, t3, n3, r3) => {
    f2.lay.w = n3, f2.lay.h = void 0, f2.measure(), f2.lay.h = Math.min(f2.mh, r3), f2.measure(), f2.lay.abs = { x: (e3 - n3) / 2, y: (t3 - f2.mh) / 2 };
  } };
}
var zn = class {
  root;
  grid;
  side;
  page;
  stops = [];
  cols = 0;
  gw = 0;
  sideW = 0;
  footH = 0;
  need = /* @__PURE__ */ new WeakMap();
  mau = !D.short;
  L = (e2, t2) => Q(this.root, D.narrow ? t2 : e2);
  F = (e2, t2) => Yt(D.narrow ? t2 : e2);
  scene;
  sp;
  constructor(e2, t2, n2) {
    this.scene = e2, this.sp = t2;
    let r2 = D.short, i2 = this.mau, a2 = this.L, o2 = this.F, s2 = Rn(e2, n2, x(`ui.servers.pick`), () => {
      t2.open = false;
    }, `hub`), c2 = this.root = s2.root, l2 = s2.top, u2 = s2.body.add(new H(c2, { dir: `row`, align: `stretch`, gap: 0, pad: [8, 4, 0, 4], grow: 1, shrink: 1 })), d2 = i2 ? a2(34, 22) : 30;
    this.side = u2.add(new xt(c2, { shrink: 0 }, { max: () => (this.grid?.lay.h ?? 96) + d2 + this.footH, content: { dir: `col`, align: `stretch`, gap: i2 ? a2(8, 6) : 6, pad: [2, 8, 8, 2] } })), u2.add(new J(c2, { w: 1, shrink: 0 }, (e3, t3, n3, r3) => {
      e3.fillStyle = `rgba(44,68,116,0.12)`, e3.fillRect(0, 0, Math.max(1, t3), r3);
    }));
    let f2 = u2.add(new H(c2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), p2 = f2.add(new H(c2, { dir: `row`, align: `center`, justify: `end`, minH: d2, pad: [0, 8, 0, 12], shrink: 0 })), m2 = p2.add(new H(c2, { dir: `row`, align: `center`, gap: 4 })), h2 = [Nn.slice(0, 3), Nn.slice(3)].map((e3) => {
      let t3 = m2.add(new H(c2, { dir: `row`, align: `center`, gap: i2 ? a2(14, 6) : 10 }));
      for (let [n3, r3] of e3) {
        let e4 = t3.add(new H(c2, { dir: `row`, align: `center`, gap: i2 ? a2(6, 3) : 4 }));
        e4.add(new pn(c2, { shrink: 0, ...i2 ? { w: a2(13, 8), h: a2(13, 8) } : {} })).tone = n3, e4.add(new q(c2, {}, { px: i2 ? o2(15.5, 10.5) : c2.fs(`xs`), weight: 700, color: W.sub }, 1.3, 0, x(r3)));
      }
      return t3;
    });
    this.grid = f2.add(new xt(c2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: [6, 8, 8, 12] } })), this.page = this.grid.content.add(new H(c2, { dir: `row`, align: `start`, gap: 8 }));
    let g2 = f2.add(new H(c2, { dir: `col`, align: `stretch`, pad: i2 ? [0, a2(7, 2), a2(7, 5), a2(10, 6)] : [0, 8, 0, 12], shrink: 0 }));
    i2 || g2.add(new J(c2, { h: 1, shrink: 0 }, (e3, t3, n3) => {
      e3.fillStyle = `rgba(44,68,116,0.12)`, e3.fillRect(0, 0, n3, Math.max(1, t3));
    }));
    let _2 = g2.add(i2 ? new B(c2, { dir: `row`, align: `center`, gap: 8, minH: a2(39, 35), pad: [0, a2(8, 6), 0, a2(15, 10)], shrink: 0 }, `srv-picked-bar`, { r: U.md, fill: [[0, `#fff4d2`], [1, `#fdeab8`]] }) : new H(c2, { dir: `row`, align: `center`, gap: 8, pad: [6, 0, 8, 0], shrink: 0 })), v2 = _2.add(new q(c2, { grow: 1, shrink: 1 }, i2 ? { px: o2(17, 12.5), weight: 800, color: z.ink900 } : { px: c2.fs(`xs`), weight: 700, color: z.ink700 }, 1.35));
    _2.add(new wt(c2, {}, x(`ui.servers.title`), [[`person`, x(P.on ? `ui.servers.noteGate` : `ui.servers.note`)]])), l2.before = (e3, n3) => {
      let o3 = Math.min(t2.items.length ? i2 ? a2(787, 787) : 760 : 420, e3 - (i2 && D.narrow ? 6 : 24)), c3 = Math.min(r2 ? n3 - 20 : n3 * 0.82, 520), { bw: l3, hh: d3 } = s2.fit(e3, n3, o3), f3 = t2.items.length ? i2 ? l3 < 480 ? a2(102, 102) : a2(188, 188) : l3 < 480 ? 104 : 150 : 0, _3 = D.narrow, y2 = _3 ? 0 : 4, b2 = [10, _3 ? 6 : i2 ? 10 : 12];
      u2.lay.pad = [8, y2, 0, y2], this.grid.content.lay.pad = [6, b2[0], 8, b2[1]];
      let x2 = l3 - 2 * y2 - f3 - 1 - b2[0] - b2[1], S2 = this.colsFor(x2), ee2 = x2 >= 400 ? 2 : 1;
      this.side.lay.w = f3, this.side.shown = !!f3, f3 !== this.sideW && (this.sideW = f3, this.fillSide()), (S2 !== this.cols || Math.abs(x2 - this.gw) > 0.5) && (this.cols = S2, this.gw = x2, this.fill());
      for (let e4 of h2) e4.measure();
      let C2 = i2 ? a2(14, 6) : 10, w2 = h2[0].mw + h2[1].mw + C2 <= x2 - 6;
      m2.lay.dir = w2 ? `row` : `col`, m2.lay.align = w2 ? `center` : `end`, m2.lay.gap = w2 ? C2 : 2;
      for (let e4 of h2) e4.lay.justify = `end`;
      this.grid.hintW = x2 + b2[0] + b2[1];
      let T2 = /* @__PURE__ */ new Map();
      for (let e4 of t2.items) T2.set(e4.zone, (T2.get(e4.zone) ?? 0) + 1);
      let E2 = i2 ? a2(53, 39) : D.narrow ? 50 : 48, te2 = Math.max(Math.ceil(Math.max(0, ...T2.values()) / ee2), t2.mine.length);
      this.side.content.measure(), v2.setWrap(x2 - 40), g2.measure(), this.footH = g2.shown ? g2.mh : 0, p2.measure(), this.page.measure();
      let O2 = Math.max(te2 * E2 + 14, this.page.mh + 14, this.side.content.mh - (i2 ? p2.mh + this.footH : 30));
      this.grid.lay.h = Math.max(i2 ? a2(60, 40) : 96, Math.min(O2, c3 - d3 - 96)), t2.items.length || (this.page.measure(), this.grid.lay.h = this.page.mh + 16), s2.place(e3, n3, o3, c3);
    }, this.stops.push(K(() => {
      t2.items, t2.tab, t2.zone, this.fill();
    })), this.stops.push(K(() => {
      t2.zones, t2.mine, t2.tab, t2.zoneId, this.fillSide();
    })), this.stops.push(K(() => {
      g2.shown = !!t2.items.length, c2.dirty();
    })), this.stops.push(K(() => {
      t2.tab, t2.zone, this.grid.toStart();
    })), this.stops.push(K(() => {
      v2.text = t2.items.length ? `${x(`ui.servers.picked`)}${T()}${t2.name}` : ``;
    }));
  }
  fillSide() {
    let e2 = this.root, t2 = this.sp, n2 = this.sideW - 10;
    if (n2 <= 0) return;
    let r2 = this.side.content;
    r2.clear();
    let i2 = this.mau, a2 = this.L, o2 = this.F, s2 = (t3, s3, c3, l2, u2, d2 = false) => {
      let f2 = n2 < 130, p2 = f2 ? 4 : 8, m2 = i2 ? o2(16.5, 11.5) : e2.fs(f2 ? `xs` : `sm`), h2 = !!l2 && !f2, g2 = r2.add(new Kt(e2, { w: n2, minH: i2 ? a2(43, 37) : 42, pad: [i2 ? a2(5, 3) : 6, p2] }, { variant: `tile`, selected: s3, pick: true }, c3)), _2 = i2 && !f2 && !D.narrow, v2 = g2.body;
      v2.lay.dir = `row`, v2.lay.align = `center`, v2.lay.justify = _2 ? `start` : `center`, v2.lay.gap = _2 ? a2(8, 6) : 6;
      let y2 = () => {
        let t4 = new B(e2, { dir: `row`, align: `center`, pad: [i2 ? a2(1.5, 0.5) : 1, i2 ? a2(4, 5) : 6], shrink: 0 }, `srv-zone-new`, { r: U.pill, fill: [[0, z.jade500], [1, z.jade600]] });
        return t4.add(new q(e2, {}, { px: i2 ? o2(11, 10) : e2.fs(`xs`), weight: 800, color: `#ffffff` }, 1.25, 0, x(`ui.servers.tag.new`))), t4;
      }, b2 = n2 - 2 * p2 - (h2 ? i2 ? a2(22, 18) + v2.lay.gap : 28 : 0) - (u2 ? 16 : 0);
      h2 && (v2.add(new G(e2, i2 ? a2(22, 18) : 20, l2, void 0, false, true)).lay.shrink = 0);
      let S2 = v2.add(new q(e2, { shrink: 1 }, { px: m2, weight: 800, color: W.title, align: _2 ? `left` : `center` }, 1.25, 2, t3));
      if (u2 && v2.add(new q(e2, { shrink: 0 }, { px: m2, weight: 800, color: W.title }, 1.25, 0, String(u2))), d2 && !f2) {
        let e3 = y2();
        e3.measure(), S2.setWrap(b2 - e3.mw - 6), v2.add(e3);
      } else if (S2.setWrap(b2), d2) {
        let e3 = g2.add(y2());
        e3.lay.abs = { x: 4, y: -4 };
      }
      touchAction(g2, { font: 14 });
    }, c2 = (e3, n3) => () => {
      t2.tab = e3, n3 !== void 0 && (t2.zone = n3);
    };
    t2.mine.length && s2(x(`ui.servers.mineShort`), t2.tab === `mine`, c2(`mine`), `person`, t2.mine.length);
    for (let e3 of t2.zones) s2(e3 ? x(`ui.servers.zone`, { name: e3 }) : x(`ui.servers.otherCluster`), (t2.tab === `all` || !t2.mine.length) && t2.zoneId === e3, c2(`all`, e3), Fn, void 0, t2.items.some((t3) => t3.zone === e3 && t3.tag === `new`));
    e2.dirty();
  }
  go(e2, t2) {
    if (e2.soon) {
      dt(this.scene, _t(t2), e2.label);
      return;
    }
    let n2 = e2.sv.key === `ui.servers.full`, r2 = _t(t2);
    e2.go(), n2 && dt(this.scene, r2, x(`ui.servers.fullTip`));
  }
  colsFor(e2) {
    return this.sp.tab === `mine` && this.sp.mine.length ? 1 : e2 >= 400 ? 2 : 1;
  }
  fill() {
    let e2 = this.root, t2 = this.sp;
    if (!this.cols) return;
    let n2 = this.cols = this.colsFor(this.gw), r2 = this.mau ? this.L(8, 8) : 8, i2 = this.gw - r2 * (n2 - 1), a2 = this.page, o2 = t2.shown, s2 = t2.tab === `mine` && !!t2.mine.length;
    if (a2.clear(), !o2.length) a2.add(new Ot(e2, { w: this.gw }, { icon: Fn, title: x(`ui.servers.empty`), hint: x(`ui.servers.emptyHint`) }));
    else {
      a2.lay.gap = r2;
      let t3 = Array.from({ length: n2 }, () => i2 / n2);
      if (n2 === 2 && this.mau) {
        let e3 = [[], []];
        o2.forEach((t4, n4) => {
          let r4 = this.cell(t4, i2, s2);
          e3[n4 % 2].push(this.need.get(r4) ?? 0), r4.destroy();
        });
        let n3 = i2 * 0.42, r3 = i2 * 0.58, a3 = (t4) => e3[0].filter((e4) => e4 <= t4).length + e3[1].filter((e4) => e4 <= i2 - t4).length, c3 = i2 / 2;
        for (let t4 of [...e3[0], ...e3[1].map((e4) => i2 - e4)].map((e4) => Math.min(r3, Math.max(n3, e4)))) (a3(t4) > a3(c3) || a3(t4) === a3(c3) && Math.abs(t4 - i2 / 2) < Math.abs(c3 - i2 / 2)) && (c3 = t4);
        t3 = [c3, i2 - c3];
      }
      let c2 = t3.map((t4) => a2.add(new H(e2, { w: t4, dir: `col`, align: `stretch`, gap: this.mau ? this.L(9, 7) : 6 })));
      o2.forEach((e3, r3) => c2[r3 % n2].add(this.cell(e3, t3[r3 % n2], s2)));
    }
    e2.dirty();
  }
  cell(e2, t2, n2) {
    let r2 = this.root, i2 = n2 ? e2.role : void 0, a2 = this.mau, o2 = D.narrow, s2 = this.L, c2 = this.F, l2 = a2 ? s2(12, 8) : 10, u2 = a2 ? s2(12, 8) : 9, d2 = a2 ? c2(12, 10.5) : r2.fs(`xs`), f2 = new Kt(r2, { w: t2, minH: a2 ? s2(43, 32) : 42, pad: [a2 ? s2(5, 3) : 5, l2] }, { variant: `tile`, selected: e2.picked, pick: true }, () => this.go(e2, f2));
    f2.c.name = `server:${e2.id}`;
    let p2 = f2.body;
    p2.lay.dir = `row`, p2.lay.align = `center`, p2.lay.gap = 7, p2.add(new pn(r2, { shrink: 0, w: u2, h: u2 })).tone = e2.sv.tone;
    let m2 = Ae(e2.id, e2.name), h2 = u2 + 7;
    if (be(e2.id) > 0) {
      let e3 = p2.add(new B(r2, { minH: a2 ? s2(26, 17) : 20, pad: [1, a2 ? s2(8, 5) : 6], dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `server-code`, { r: U.sm, fill: z.navy800 }));
      e3.add(new q(r2, {}, { px: a2 ? c2(16, 11.5) : r2.fs(`sm`), weight: 800, color: `#ffffff` }, 1.2, 0, m2.code)), e3.measure(), h2 += e3.mw + 7;
    }
    let g2 = new q(r2, { shrink: 1 }, { px: a2 ? c2(15, 12.5) : r2.fs(`sm`), weight: a2 ? 800 : 700, color: W.title }, 1.3, 2, m2.name), y2 = new H(r2, { dir: `row`, align: `center`, gap: 5, shrink: 0 }), b2 = t2 - 2 * l2 - h2, S2 = (e3, t3, n3 = false, i3 = t3) => {
      let o3 = y2.add(new B(r2, { pad: [a2 ? s2(3, 2) : 1, a2 ? s2(9, 5) : 6], dir: `row`, align: `center`, gap: 4, shrink: 1 }, `sv-pill${t3}${n3}`, { r: U.md, fill: n3 ? t3 : st(t3, 0.13) }));
      return o3.add(new q(r2, { shrink: 1 }, { px: d2, weight: 800, color: n3 ? `#ffffff` : i3 }, 1.3, 0, e3)).setWrap(Math.max(60, b2 - 24)), o3;
    }, ee2 = (e3) => new J(r2, { w: e3, h: e3, shrink: 0 }, (e4, t3, n3) => {
      e4.strokeStyle = z.jade600, e4.lineWidth = n3 * 0.2, e4.lineCap = `round`, e4.lineJoin = `round`, e4.beginPath(), e4.moveTo(n3 * 0.16, n3 * 0.54), e4.lineTo(n3 * 0.4, n3 * 0.78), e4.lineTo(n3 * 0.86, n3 * 0.24), e4.stroke();
    }, 2, () => `srv-tick${e3}`), C2 = (e3) => new J(r2, { w: e3, h: e3, shrink: 0 }, (e4, t3, n3) => {
      e4.save(), e4.translate(n3 / 2, n3 / 2), e4.rotate(Math.PI / 4), e4.fillStyle = `#6b7690`, e4.fillRect(-n3 * 0.09, -n3 * 0.16, n3 * 0.18, n3 * 0.62), e4.beginPath(), e4.arc(0, -n3 * 0.24, n3 * 0.24, 0, Math.PI * 2), e4.fill(), e4.globalCompositeOperation = `destination-out`, e4.fillRect(-n3 * 0.09, -n3 * 0.52, n3 * 0.18, n3 * 0.3), e4.restore();
    }, 2, () => `srv-wrench${e3}`), w2 = In.includes(e2.sv.key), T2 = e2.sv.key === `ui.servers.full`, E2 = 0;
    if (i2 && (E2++, i2.sect && v(`sect/crest-${i2.sect}`) && y2.add(new it(r2, { w: 20, h: 20, shrink: 0 })).src(`login:crest:${i2.sect}`, _(`sect/crest-${i2.sect}`)), y2.add(new q(r2, { shrink: 1 }, { px: a2 ? c2(14, 11) : r2.fs(`xs`), weight: 700, color: W.sub }, 1.3, 0, i2.name ? `${i2.name}${i2.realm === null ? `` : ` · ${Qe({ realm: i2.realm, layer: i2.layer ?? 1 })}`}` : x(`ui.servers.noChar`))).setWrap(Math.max(60, b2 * 0.6))), !w2) {
      E2++;
      let t3 = e2.sv.key === `ui.servers.draining`, n3 = a2 ? s2(17, 12) : 12;
      t3 && !o2 && y2.add(C2(n3));
      let r3 = S2(e2.label, e2.sv.tone === `danger` ? z.rose500 : z.ink500, false, e2.sv.tone === `danger` ? z.rose600 : z.ink700);
      if (t3 && o2) {
        let e3 = r3.add(C2(n3));
        r3.kids.splice(r3.kids.indexOf(e3), 1), r3.kids.unshift(e3);
      }
    } else if (!i2 && e2.mine) {
      E2++;
      let e3 = a2 ? s2(18, 13) : 14;
      if (o2) {
        let t3 = S2(x(`ui.servers.mine`), z.jade500, false, z.jade700), n3 = t3.add(ee2(e3));
        t3.kids.splice(t3.kids.indexOf(n3), 1), t3.kids.unshift(n3), n3.c.name = `server-picked`;
      } else y2.add(ee2(e3)).c.name = `server-picked`, y2.add(new q(r2, { shrink: 1 }, { px: d2, weight: 800, color: W.up }, 1.3, 0, x(`ui.servers.mine`))).setWrap(Math.max(60, b2 - 24));
    } else if (!i2 && T2) E2++, S2(x(`ui.servers.full`), z.rose500, !o2, z.rose600);
    else if (!i2 && e2.tag && !e2.picked) {
      E2++;
      let t3 = Tt[Mn[e2.tag][1]];
      S2(x(Mn[e2.tag][0]), t3);
    }
    if (e2.picked && !y2.kids.some((e3) => e3.c.name === `server-picked`) && (E2++, y2.add(ee2(a2 ? s2(18, 13) : 14)).c.name = `server-picked`), y2.measure(), g2.measure(), this.need.set(f2, 2 * l2 + h2 + g2.mw + (E2 ? y2.mw + 7 : 0) + 1), E2 > 0 && g2.mw > b2 - y2.mw - 7) {
      let e3 = p2.add(new H(r2, { dir: `col`, align: `start`, gap: 1, grow: 1, shrink: 1 }));
      e3.add(g2).setWrap(Math.max(40, b2)), e3.add(y2);
    } else g2.lay.grow = 1, p2.add(g2).setWrap(Math.max(40, b2 - (E2 ? y2.mw + 7 : 0))), p2.add(y2);
    return touchAction(f2, { font: 14 });
  }
  update() {
    this.root.layout();
  }
  destroy() {
    for (let e2 of this.stops) e2();
    this.root.destroy();
  }
}, Bn = class {
  root;
  stops = [];
  constructor(e2, t2, n2, r2, i2) {
    et(r2);
    let a2 = Rn(e2, i2, x(`ui.login.pickRole`), () => {
      P.choose = null;
    }, void 0, true), o2 = this.root = a2.root, s2 = D.short, c2 = a2.body.add(new H(o2, { pad: [10, 14, 0, 14], shrink: 0 })).add(new q(o2, {}, { px: o2.fs(D.narrow ? `md` : `xl`), weight: 700, color: z.navy800 }, 1.3, 0, `${n2.name} · ${x(`ui.login.roleCount`, { n: r2.length })}`)), l2 = a2.body.add(new xt(o2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: D.narrow ? 8 : 10, pad: D.narrow ? [8, 8, 10, 8] : [8, 12, 10, 12] } })), u2 = we(P.picked, r2)?.aid, d2 = Date.now(), f2 = [...r2].sort((e3, t3) => t3.lastSeen - e3.lastSeen).map((e3) => l2.content.add(this.token(e3, e3.aid === u2, d2, () => {
      t2.busy || t2.enterGame(e3.aid);
    })));
    this.stops.push(K(() => {
      for (let e3 of f2) e3.c.setAlpha(t2.busy ? 0.6 : 1);
      o2.dirty();
    })), a2.top.before = (e3, t3) => {
      let n3 = Math.min(D.narrow ? 600 : 510, e3 - 24), r3 = Math.min(s2 ? t3 - 20 : t3 * 0.82, 560), { bw: i3 } = a2.fit(e3, t3, n3);
      c2.setWrap(i3 - 28), l2.hintW = i3, l2.content.measure(), l2.lay.h = l2.content.mh, a2.place(e3, t3, n3, r3);
    };
  }
  token(e2, t2, n2, r2) {
    let i2 = this.root, a2 = D.narrow, o2 = a2 ? 80 : 110, s2 = e2.sect && e2.sect in f ? e2.sect : void 0, c2 = new Kt(i2, { minH: o2 + (a2 ? 12 : 10), pad: a2 ? [5, 9] : [5, 13] }, { variant: `tile`, selected: t2, pick: true }, r2);
    if (c2.c.name = `role:${e2.aid}`, v(`ui/paper-cloud`)) {
      let e3 = a2 ? 34 : 46, n3 = c2.add(new it(i2, { abs: { r: 4, b: a2 ? 1 : 3 }, w: e3, h: Math.round(e3 * 0.62) })).src(`ui:ui/paper-cloud`, _(`ui/paper-cloud`));
      t2 && n3.img.setTint(15320170), c2.c.moveTo(n3.c, 1);
    }
    let l2 = c2.body;
    l2.lay.dir = `row`, l2.lay.align = `center`, l2.lay.gap = a2 ? 8 : 14;
    let u2 = l2.add(new H(i2, { w: o2, h: o2, shrink: 0 })), d2 = e2.gender === `nam` || e2.gender === `nu` ? e2.gender : void 0;
    if (u2.add(new St(i2, { abs: { x: 0, y: 0 } }, { name: e2.name ?? void 0, sect: s2, gender: d2, realm: e2.realm ?? 0, size: o2, ring: `none`, noFrame: true, bare: true, under: true })), u2.add(new J(i2, { abs: { x: 0, y: 0 }, w: o2, h: o2 }, (e3, t3, n3) => {
      let r3 = n3 / 2, i3 = Math.max(3, n3 * 0.035) * t3;
      e3.strokeStyle = `#ffffff`, e3.lineWidth = i3, e3.beginPath(), e3.arc(r3, r3, r3 - i3 / 2 - t3, 0, Math.PI * 2), e3.stroke(), e3.strokeStyle = `rgba(44,68,116,0.35)`, e3.lineWidth = t3, e3.beginPath(), e3.arc(r3, r3, r3 - t3 / 2, 0, Math.PI * 2), e3.stroke();
    })), d2 && s2 && v(`sect/crest-${s2}`)) {
      let e3 = Math.round(o2 * 0.38);
      u2.add(new it(i2, { abs: { x: a2 ? -4 : o2 - e3 + 4, y: o2 - e3 + 4 }, w: e3, h: e3 })).src(`login:crest:${s2}`, _(`sect/crest-${s2}`));
    }
    let p2 = l2.add(new H(i2, { dir: `col`, align: `start`, gap: a2 ? 2 : 4, grow: 1, shrink: 1 }));
    if (p2.add(new q(i2, { shrink: 1 }, { px: i2.fs(D.short ? `x2` : a2 ? `lg` : `xl`), weight: 800, color: W.title }, 1.2, 0, e2.name ?? x(`ui.servers.noChar`))), s2) {
      let e3 = p2.add(new H(i2, { dir: `row`, align: `center`, gap: 5 }));
      a2 && e3.add(new B(i2, { w: 8, h: 8, shrink: 0 }, `role-sect-dot`, { r: U.pill, fill: `#a9b1c4` })), e3.add(new q(i2, { shrink: 1 }, { px: i2.fs(a2 ? `md` : `lg`), weight: 600, color: W.sub }, 1.3, 0, pe(s2)));
    }
    if (e2.realm !== null) {
      let t3 = qt(e2.realm);
      p2.add(new B(i2, { pad: a2 ? [2, 9] : [3, 14], dir: `row`, align: `center`, shrink: 1 }, `role-realm${t3}`, { r: U.pill, fill: [[0, at(t3, 10, `#ffffff`)], [1, at(t3, 22, `#ffffff`)]], border: [1, at(t3, 38, `#ffffff`)] })).add(new q(i2, { shrink: 1 }, { px: i2.fs(a2 ? `md` : `lg`), weight: 800, color: t3 }, 1.3, 0, Qe({ realm: e2.realm, layer: e2.layer ?? 1 })));
    }
    a2 && l2.add(new J(i2, { w: 1, h: o2 * 0.8, shrink: 0 }, (e3, t3, n3, r3) => {
      e3.fillStyle = `rgba(44,68,116,0.16)`, e3.fillRect(0, 0, Math.max(1, t3), r3);
    }));
    let m2 = l2.add(new H(i2, { dir: `col`, align: `center`, gap: 0, shrink: 0, minW: a2 ? 84 : 120 }));
    if (t2) {
      let e3 = m2.add(new H(i2, { dir: `row`, align: `center`, gap: 6, pad: [0, 0, a2 ? 2 : 4, 0] }));
      e3.add(new B(i2, { pad: a2 ? [1, 8] : [2, 12], dir: `row`, align: `center` }, `role-last`, { r: U.pill, fill: [[0, `#fff3b8`], [0.5, `#ffdb6a`], [1, `#f6c040`]], border: [1.5, `#c8952c`], inset: [[1, `rgba(255,255,255,0.7)`]] })).add(new q(i2, {}, { px: i2.fs(a2 ? `xs` : `md`), weight: 800, color: `#5a3c0a` }, 1.3, 0, x(`ui.login.lastRole`))), e3.add(new G(i2, a2 ? 18 : 24, `check-mark`, z.jade600));
    }
    return m2.add(new q(i2, {}, { px: i2.fs(a2 ? `sm` : `lg`), weight: 600, color: W.sub }, 1.3, 0, x(`ui.power.title`))), m2.add(new q(i2, {}, { px: i2.fs(D.short ? `x2` : a2 ? `xl` : `x2`), weight: 800, color: W.value }, 1.15, 0, C(e2.power))), e2.lastSeen && m2.add(new q(i2, {}, { px: i2.fs(a2 ? `xs` : `md`), weight: 600, color: W.sub }, 1.3, 0, E(n2, e2.lastSeen))), c2;
  }
  update() {
    this.root.layout();
  }
  destroy() {
    for (let e2 of this.stops) e2();
    this.root.destroy();
  }
};
function Vn(e2) {
  let t2 = getComputedStyle(document.documentElement), n2 = (n3) => (parseFloat(t2.getPropertyValue(n3)) || 0) / e2;
  return { t: n2(`--safe-top`), b: n2(`--safe-bottom`), l: n2(`--safe-left`), r: n2(`--safe-right`) };
}
var Hn = { cast: 1, ui: 10, sheet: 20, news: 30, servers: 40 };
function Un(e2) {
  let t2 = new Dn(), n2 = new Pn(), i2 = me(), a2 = D.short, o2 = D.narrow, s2 = Vn(ce()), c2 = [], u2 = new Qt(e2, { art: de(t2.sect, i2), veil: i2 ? `none` : `column`, motes: `#ffe39a`, narrowFocus: i2 ? [0.5, 0.2] : [0.6, 0.5], fadeMs: 450 }, 0), d2 = new $t(e2, Hn.cast), f2 = new ct(e2, { screen: true, depth: Hn.ui, place: () => [0, 0], lay: {} }), p2 = f2.k, h2 = f2.top.add(new vn(f2, {})), v2 = () => e2.scale.width / p2, S2 = () => e2.scale.height / p2, C2 = { halo: z.navy900, stroke: 3.5, shadowY: 2 }, w2 = !a2, T2 = (e3, t3) => Q(f2, o2 ? t3 : e3), E2 = (e3, t3) => Yt(o2 ? t3 : e3), O2 = w2 && !o2, k2 = O2 ? Q(f2, 43) : Ct(f2, w2 ? 31 : 26, 36), ne2 = h2.add(new H(f2, { abs: { r: (O2 ? 10 : 16) + s2.r, y: (a2 ? 8 : O2 ? 11 : 14) + s2.t }, dir: `row`, align: `start`, gap: O2 ? 12 : 8 })), re2 = ne2.add(new H(f2, { dir: `col`, align: `start`, gap: 4 })), ie2 = new B(f2, { dir: `row`, align: `center`, gap: 8, pad: [8, 12, 8, 10] }, `login-hint`, { r: U.lg, fill: `#ffffff`, drop: [[2, 0, `rgba(20,30,60,0.12)`], [6, 14, `rgba(10,14,30,0.22)`]] });
  ie2.add(new J(f2, { abs: { x: 22, y: -9 }, w: 18, h: 10 }, (e3, t3, n3, r2) => {
    e3.fillStyle = `#ffffff`, e3.beginPath(), e3.moveTo(0, r2), e3.lineTo(n3 / 2, 0), e3.lineTo(n3, r2), e3.closePath(), e3.fill();
  }, 0)), ie2.add(new G(f2, 28, `smartphone`));
  let A2 = ie2.add(new q(f2, {}, { px: f2.fs(`xs`), weight: 700, color: z.ink900 }, 1.45));
  A2.setWrap(260);
  let ae2 = O2 ? Yt(18.5) : f2.fs(`sm`), oe2 = re2.add(new B(f2, { dir: `row`, align: `center`, gap: O2 ? 8 : 6, h: k2, pad: O2 ? [0, 16, 0, 10] : [0, 10, 0, 6] }, `login-pill`, un));
  oe2.add(new G(f2, O2 ? Q(f2, 32) : D.ctl === `sm` ? 22 : 24, `smartphone`)), oe2.add(new V(f2, {}, { px: ae2, weight: O2 ? 800 : 700, color: z.ink900 }, x(`ui.pwa.install`))), oe2.onTap(async () => {
    let e3 = await Je() ?? ``;
    A2.text = e3, ie2.shown = !!e3, ie2.lay.abs = { r: 0, y: oe2.mh + 6 }, f2.dirty();
  }), dn(oe2, `login-pill`), ne2.add(ie2).shown = false;
  let se2 = (e3, t3, n3) => new J(e3, { w: Math.round(n3 * 1.5), h: n3, shrink: 0 }, (e4, n4, r2, i3) => Ze(e4, m(t3), 0, 0, r2, i3), 0, () => `lflag|${t3}`), j2 = ne2.add(new B(f2, { dir: `row`, align: `center`, gap: O2 ? 9 : 6, h: k2, pad: O2 ? [0, 14, 0, 12] : [0, 10, 0, 8] }, `login-pill`, un));
  j2.add(se2(f2, b.locale, O2 ? Q(f2, 19) : 14));
  let ue2 = j2.add(new V(f2, {}, { px: ae2, weight: O2 ? 800 : 700, color: z.ink900 }));
  j2.add(new J(f2, { w: 12, h: 8, dy: -1 }, (e3, t3) => {
    e3.strokeStyle = z.navy800, e3.lineWidth = 2.5 * t3, e3.lineCap = `square`, e3.beginPath(), e3.moveTo(3 * t3, 1.5 * t3), e3.lineTo(6 * t3, 4.5 * t3), e3.lineTo(9 * t3, 1.5 * t3), e3.stroke();
  }, 2)), j2.onTap(() => M2 ? N2() : _e2()), dn(j2, `login-pill`);
  let M2 = null, ge2 = null;
  function N2() {
    ge2?.destroy(), M2?.destroy(), M2 = null, ge2 = null;
  }
  function _e2() {
    N2(), ft();
    let t3 = j2.c.getWorldTransformMatrix(), side = touchUnits(f2, 44, 38), padding = touchUnits(f2, 8, 8), gap = touchUnits(f2, 6, 6), bounds = fitEntryMenu({ width: v2(), height: S2(), anchor: { x: t3.tx / p2, y: t3.ty / p2, w: j2.w, h: j2.h }, menuWidth: touchUnits(f2, 240, 200), contentHeight: ee.length * side + (ee.length - 1) * gap + 2 * padding, safe: s2, gap: padding });
    ge2 = e2.add.zone(0, 0, e2.scale.width, e2.scale.height).setOrigin(0, 0).setDepth(8999).setInteractive(), ge2.on(`pointerdown`, (e3, t4, n4, r3) => {
      r3.stopPropagation(), N2();
    });
    let i3 = M2 = new ct(e2, { screen: true, depth: 9e3, place: () => [bounds.x, bounds.y], lay: {} }), a3 = i3.top.add(new B(i3, { dir: `col`, align: `stretch`, w: bounds.w, h: bounds.h }, `pop-face`, ht)), list = a3.add(new xt(i3, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap, pad: padding } }));
    a3.c.name = `login:language-menu`, list.hintW = bounds.w;
    a3.cloudIf = () => false, ee.forEach(([t4, n4]) => {
      let r3 = t4 === b.locale, o3 = Mt.gold, s3 = list.content.add(new B(i3, { dir: `row`, align: `center`, justify: `between`, gap: 8, minH: side, pad: [0, 10] }, r3 ? `mau-pill-gold-on` : `mau-pill-gold-off`, r3 ? o3.on : o3.off)), c3 = s3.add(new H(i3, { dir: `row`, align: `center`, gap: 8 }));
      c3.add(se2(i3, t4, 16)), c3.add(new V(i3, {}, { px: touchFont(i3, 14, i3.fs(`md`)), weight: 800, color: r3 ? o3.ink[0] : o3.ink[1] }, n4)), r3 && s3.add(zt(i3, true, 20)), s3.c.name = `login:locale:${t4}`, s3.onTap(() => {
        N2(), y(t4).catch(() => dt(e2, pt(j2), x(`ui.settings.langFail`)));
      });
    }), i3.layout(true), R() || (i3.holder.setAlpha(0).setY(-6 * p2), e2.tweens.add({ targets: i3.holder, alpha: 1, y: 0, duration: 160, ease: `Cubic.easeOut` }));
  }
  let ve2 = h2.add(new H(f2, { abs: { x: 0, y: 0 }, dir: `col`, align: a2 ? `start` : `center`, gap: 10 })), ye2 = ve2.add(new H(f2, { w: 100, h: 50 })), be2 = ut(_(g(b.locale))), xe2 = new J(f2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r2) => {
    e3.save(), e3.translate(n3 * 0.5, r2 * 0.55), e3.scale(n3 * Math.SQRT1_2, r2 * 0.55 * Math.SQRT2);
    let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
    i3.addColorStop(0, `rgba(255,200,100,0.42)`), i3.addColorStop(0.45, `rgba(255,200,100,0.12)`), i3.addColorStop(0.7, `rgba(255,200,100,0)`), i3.addColorStop(1, `rgba(255,200,100,0)`), e3.fillStyle = i3, e3.fillRect(-2, -2, 4, 4), e3.restore();
  }), Se2 = ye2.add(new J(f2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r2) => {
    gt(be2) && (e3.save(), e3.shadowColor = `rgba(29,42,72,0.35)`, e3.shadowOffsetY = 10 * t3, e3.shadowBlur = 24 * t3, e3.drawImage(be2, 0, 0, n3, r2), e3.restore());
  }, 40));
  ye2.add(xe2), gt(be2) || be2.addEventListener(`load`, () => {
    Se2.c.active && (Se2.update(`l${Date.now()}`), Bt2());
  }, { once: true });
  let Ce2 = R() ? null : e2.tweens.add({ targets: xe2.c, alpha: { from: 0.15, to: 1 }, duration: 4e3, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), F2 = h2.add(new H(f2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: w2 ? T2(12, 8) : 12 })), Te2 = F2.add(new Ln(f2, {}, n2)), Ee2 = F2.add(new H(f2, { dir: `col`, align: `stretch`, pad: w2 ? [T2(2, 3), T2(13, 0), 0, T2(13, 0)] : [0, 0, o2 ? 3 : 0, 0] })), De2 = Ee2.add(new kt(f2, { h: w2 ? T2(71, 46) : o2 ? 50 : 62 }, { variant: `gold`, size: `lg`, text: x(`ui.login.enter`) }, () => {
    n2.down ? le() : t2.go();
  })), Oe2 = a2 ? f2.fs(`xl`) * 1.15 : E2(30, 21.5);
  De2.label.style({ px: Oe2, weight: 800 }), a2 && De2.label.setLetterSpacing(0.04 * Oe2);
  let ke2 = () => {
    De2.label.style({ color: z.navy900, ...w2 && { px: touchFont(f2, 18, Oe2), weight: 800 } });
  };
  ke2();
  let Ae2 = F2.add(new B(f2, { dir: `row`, align: `center`, justify: `center`, minH: o2 ? 36 : 42 }, `login-pill`, un));
  Ae2.add(new V(f2, {}, { px: f2.fs(o2 ? `md` : `lg`), weight: 800, color: z.navy900 }, x(`ui.login.tab.login`))), Ae2.onTap(() => {
    t2.busy || (t2.error = ``, t2.loginGamota());
  }), dn(Ae2, `login-pill`);
  let je2 = w2 ? E2(19, 13) : f2.fs(`sm`), I2 = F2.add(new B(f2, { dir: `row`, align: `center`, gap: w2 ? T2(8, 6) : 6, minH: w2 ? T2(48, 32) : 34, pad: w2 ? [0, T2(18, 12), 0, T2(10, 8)] : [0, 12, 0, 8] }, `login-pill`, w2 ? { ...un, r: U.xl } : un));
  I2.add(new G(f2, w2 ? T2(30, 20) : o2 ? 18 : 20, `person`, void 0, false, true));
  let Me2 = I2.add(new V(f2, {}, { px: je2, weight: w2 ? 800 : 700, color: w2 ? z.navy900 : z.ink700 })), Ne2 = I2.add(new V(f2, { shrink: 1 }, { px: je2, weight: 800, color: z.navy900 })), Pe2 = I2.add(new B(f2, { w: w2 ? 1.5 : 1, h: w2 ? T2(18, 13) : 14, shrink: 0 }, `login-acc-sep`, { r: 0, fill: w2 ? z.sky400 : z.sky300 })), Fe2 = I2.add(new V(f2, { shrink: 0 }, { px: w2 ? je2 : f2.fs(`xs`), weight: 800, color: w2 ? z.navy900 : z.navy800 }, x(`ui.login.switchAcc`)));
  dn(I2, `login-pill`, w2 ? { ...un, r: U.xl } : un, () => t2.signed);
  let Ie2 = () => {
    I2.lay.w = void 0, I2.measure(), I2.mw > Pt2 && (I2.lay.w = Pt2);
  };
  I2.onTap(() => {
    t2.signed && !t2.busy && (t2.error = ``, We().then((e3) => {
      e3 || Ke();
    }));
  });
  let Re2 = F2.add(new H(f2, { dir: `col`, align: `stretch`, minH: 26, pad: [0, 4], justify: `center` }));
  Re2.add(new V(f2, {}, { px: f2.fs(`sm`), weight: 700, color: z.gold100, ...C2 }, x(`ui.login.oldAcc`))), Re2.add(new B(f2, { h: 1.5 }, `login-ul`, { r: 0, fill: z.gold100 })), Re2.onTap(() => {
    t2.busy || (t2.error = ``, t2.openAccount());
  });
  let Be2 = Ft(f2, {}, { px: w2 ? E2(17, 12.5) : f2.fs(`sm`) }), He2 = Be2.text;
  F2.add(Be2.chip), F2.kids.splice(F2.kids.indexOf(Be2.chip), 1), F2.kids.splice(F2.kids.indexOf(Ee2) + 1, 0, Be2.chip);
  let Ue2 = { px: O2 ? Yt(13) : f2.fs(`xs`), weight: 700, color: `#ffffff`, ...C2, ...w2 && { stroke: 4.5 }, align: `center` }, Ge2 = (e3, t3) => {
    let n3 = e3.add(new H(f2, { dir: `col`, align: t3 === `center` ? `center` : `start`, gap: 2, pad: [O2 ? 0 : 4, 0, 0, 0] }));
    return n3.add(new q(f2, {}, { ...Ue2, align: t3 }, 1.45, 0, x(`ui.login.devNote`))), n3;
  }, qe2 = Ge2(F2, `center`);
  O2 && (qe2.lay.dy = -5);
  let Xe2 = Ge2(h2, `left`);
  Xe2.lay.abs = { x: 20 + s2.l, y: 8 + s2.t }, Xe2.lay.pad = 0;
  let L2 = h2.add(new H(f2, { abs: { x: 0, b: 0 }, dir: `col`, align: `center`, gap: w2 ? T2(8, 5) : 8 })), Qe2 = L2.add(new J(f2, { abs: { x: 0, y: 0 } }, (e3, t3, n3, r2) => {
    e3.save(), e3.translate(n3 / 2, r2 / 2), e3.scale(n3 / 2, r2 / 2);
    let i3 = e3.createRadialGradient(0, 0, 0, 0, 0, 1);
    i3.addColorStop(0, `rgba(24,20,46,0.42)`), i3.addColorStop(0.6, `rgba(24,20,46,0.26)`), i3.addColorStop(1, `rgba(24,20,46,0)`), e3.fillStyle = i3, e3.fillRect(-1, -1, 2, 2), e3.restore();
  })), $e2 = L2.add(new H(f2, { dir: `col`, align: `center`, gap: 2, pad: [0, 16] })), et2, tt2, nt2 = 0, rt2 = ``, it2 = () => {
    let n3 = t2.sect, r2 = rt2;
    rt2 = n3, et2.text = pe(n3), tt2.text = fe(n3), r2 && r2 !== n3 && !R() && (e2.tweens.killTweensOf($e2.c), $e2.c.setAlpha(0), e2.tweens.add({ targets: $e2.c, alpha: 1, delay: 120, duration: 330, ease: `Cubic.easeOut` }));
  }, at2 = (e3) => {
    $e2.clear(), nt2 = e3, et2 = $e2.add(new q(f2, {}, { px: e3, weight: 700, color: `#ffffff`, halo: z.navy900, stroke: 7, shadowY: 4, align: `center` }, 1.3)), tt2 = $e2.add(new q(f2, {}, { px: ot2, weight: 700, italic: true, color: `#ffffff`, ...C2, ...w2 && { stroke: 4.5 }, align: `center` }, 1.45));
  }, ot2 = w2 ? E2(19.3, 13.5) : f2.fs(`sm`), W2 = (e3) => w2 ? Yt(o2 ? 26 : Math.min(39, Math.max(26, 2.7 * e3))) : Math.min(34, Math.max(22, 2.4 * e3)) * p2;
  at2(W2(v2() / 100)), $e2.shown = !a2;
  let st2 = L2.add(new ln(f2, w2 ? { d: T2(57, 38), label: true, gap: T2(17, 3), px: E2(17, 13), pill: true, lblGap: T2(-26, -8) } : { d: 30, label: false, gap: 4 }, (e3) => t2.pickEl(e3))), Y2 = null, _t2 = L2.add(new H(f2, { dir: o2 ? `col` : `row`, align: `center`, gap: o2 ? 8 : 6, ...O2 && { pad: [T2(6, 0), 0, 0, 0] } })), vt2 = /* @__PURE__ */ new Map(), yt2 = [];
  for (let e3 of he) {
    let n3 = _t2.add(new H(f2, { dir: `row`, align: `start`, gap: w2 ? T2(19, 10) : o2 ? 10 : 14 }));
    yt2.push(n3);
    for (let r2 of e3) vt2.set(r2, n3.add(new Kn(f2, r2, () => t2.pickSect(r2), w2 ? T2(76, 46) : void 0)));
  }
  let St2 = h2.add(new H(f2, { abs: { x: (O2 ? 22 : 16) + s2.l, b: (w2 ? T2(18, 24) : 10) + s2.b }, dir: `row`, align: `center`, gap: 12 })), wt2 = St2.add(new B(f2, { dir: `row`, align: `center`, gap: 6, minH: w2 ? T2(44, 33) : o2 ? 30 : 36, pad: [0, 12, 0, 8], shrink: 0 }, `login-pill`, un));
  wt2.add(new G(f2, o2 ? 16 : 20, `scroll-unfurled`)), wt2.add(new V(f2, {}, { px: w2 ? E2(17, 13) : f2.fs(`sm`), weight: 800, color: z.navy900 }, x(`ui.notice.title`))), wt2.onTap(() => {
    t2.sheet = `news`;
  }), dn(wt2, `login-pill`);
  let Tt2 = { ...un, r: U.pill }, Et2 = [[`zalo`, Ht, `ui.menu.zalo`], [`discord`, Wt, `ui.menu.discord`]].map(([t3, n3, r2]) => {
    let i3 = w2 ? T2(50, 33) : o2 ? 30 : 36, a3 = St2.add(new B(f2, { dir: `row`, align: `center`, justify: `center`, w: i3, h: i3, shrink: 0 }, `login-disk`, Tt2));
    return a3.add(new G(f2, w2 ? T2(30, 19) : o2 ? 16 : 20, t3)), a3.onTap(() => Ut(n3), () => dt(e2, pt(a3), x(r2))), dn(a3, `login-disk`, Tt2), a3;
  }), Dt2 = St2.add(new H(f2, { grow: 1 })), Ot2 = St2.add(new V(f2, { shrink: 1 }, { px: w2 ? E2(15, 12) : f2.fs(`sm`), weight: 700, color: `#ffffff`, ...C2 })), At2 = new kn(e2, t2, Hn.sheet), jt2 = Gt(e2, { list: () => t2.notices, value: () => t2.noticeId, onPick: (e3) => {
    t2.noticeId = e3;
  }, go: () => ({ text: x(!t2.signed && t2.gm ? Ve.vn ? `ui.login.tab.login` : `ui.login.start` : `ui.login.enter`), icon: ``, run: () => {
    t2.sheet = null, t2.go();
  } }), onClose: () => {
    t2.sheet = null;
  }, screen: true, depth: Hn.news });
  c2.push(K(() => jt2.sync(t2.sheet === `news` && t2.notices.length > 0)));
  let Nt2 = null, Pt2 = 400, X2 = 0, Z2 = 560, It2 = 520, Lt2 = 0.69, Rt2 = (e3) => {
    let t3 = e3 * Lt2;
    ye2.lay.w = Se2.lay.w = e3, ye2.lay.h = Se2.lay.h = t3, xe2.lay.abs = { x: -0.08 * e3, y: -0.12 * t3 }, xe2.lay.w = e3 * 1.16, xe2.lay.h = t3 * 1.24, ve2.measure();
  };
  if (D.touch) {
    touchAction(oe2), touchAction(j2), touchAction(De2, { height: 48, font: 18 }), touchAction(Ae2), touchAction(I2), touchAction(Re2), touchAction(wt2);
    for (const action of Et2) touchAction(action, { square: true });
    F2.lay.gap = touchUnits(f2, 8);
    if (a2) qe2.shown = false;
  }
  De2.c.name = `login:enter`, I2.c.name = `login:account`, j2.c.name = `login:language`, oe2.c.name = `login:install`, wt2.c.name = `login:news`;
  function Bt2() {
    let e3 = v2(), n3 = S2(), r2 = e3 / 100, c3 = n3 / 100;
    i2 ? (X2 = 16 + s2.l, Z2 = e3 - X2 - 16 - s2.r, It2 = Math.min(54 * r2, 25 * c3, 400), Pt2 = Math.min(O2 ? Q(f2, 472) : 400, Z2)) : a2 ? (X2 = 20 + s2.l, Z2 = Math.min(D.touch ? touchUnits(f2, 360) : 320, 44 * r2), It2 = Math.min(300, 34 * r2, 52 * c3, Z2), Pt2 = Z2) : (X2 = 6 * r2, Z2 = Math.min(560 + 6 * r2, e3) - X2, It2 = Math.min(400, 28 * r2, 44 * c3), Pt2 = Math.min(Q(f2, 472), Z2)), gt(be2) && (Lt2 = be2.naturalHeight / be2.naturalWidth), Rt2(It2), F2.lay.w = Pt2;
    for (let e4 of [Te2, Ee2, Ae2, Be2.chip]) e4.lay.w = Pt2;
    Ie2(), bn(He2, Pt2 - (O2 ? 76 : 56), w2 ? E2(17, 12.5) : f2.fs(`sm`), 800);
    for (let e4 of qe2.kids) bn(e4, Pt2 + 24, O2 ? Yt(13) : f2.fs(`xs`), 600);
    for (let e4 of Xe2.kids) bn(e4, Z2, f2.fs(`xs`), 600);
    let l2 = W2(r2);
    Math.abs(l2 - nt2) > 0.05 && (at2(l2), it2());
    let d3 = i2 ? Z2 : a2 ? e3 * 0.6 : e3 * 0.55;
    $e2.lay.pad = [0, i2 ? 4 : 16], bn(et2, d3 - (i2 ? 8 : 32), l2, 700), bn(tt2, Math.min(44 * Gn(ot2) / p2, d3 - 32), ot2, 700), L2.lay.w = d3;
    let m2 = i2 && o2 && te.max <= 640;
    m2 && !Y2 ? (L2.detach(_t2), Y2 = L2.add(new xt(f2, {}, { axis: `x`, bar: false, content: { dir: `row`, align: `center`, justify: `center`, pad: [2, 3] } })), Y2.content.add(_t2)) : !m2 && Y2 && (Y2.content.detach(_t2), L2.remove(Y2), Y2 = null, L2.add(_t2)), _t2.lay.dir = o2 && !t2.el && !Y2 ? `col` : `row`, Y2 && (Y2.lay.w = d3), At2.fit({ ...(i2 ? { w: Math.min(560, e3), x: (e3 - Math.min(560, e3)) / 2, maxH: n3 - 40 - s2.t, bottom: true, safeB: s2.b } : a2 ? { w: Math.min(touchUnits(f2, 400, 400), 52 * r2), x: 16 + s2.l, maxH: n3 - 16, bottom: false, safeB: 0 } : { w: Math.min(440, e3 - 32), x: 6 * r2 + 280 - Math.min(440, e3 - 32) / 2, maxH: n3 - 24, bottom: false, safeB: 0 }), safe: s2 }), u2.resize(), f2.dirty();
  }
  h2.before = (e3, t3) => {
    let n3 = t3 / 100;
    St2.lay.w = i2 ? e3 - 32 - s2.l - s2.r : Math.min(e3 - 32 - s2.l - s2.r, a2 ? Z2 : 560), Dt2.shown = i2;
    {
      let e4 = L2.lay.w ?? L2.mw, t4 = Math.min(e4 * 1.1, 640), n4 = Math.max(80, L2.mh * 1.25);
      Qe2.lay.abs = { x: (e4 - t4) / 2, y: (L2.mh - n4) / 2 }, Qe2.lay.w = t4, Qe2.lay.h = n4;
    }
    let r2 = 0, c3 = i2 ? X2 : 24 + s2.l, l2 = e3 - 16 - s2.r - ne2.mw, u3 = c3 + It2 + 16 <= l2 ? 14 + s2.t : 50 + s2.t;
    if (i2) {
      let i3 = t3 - (o2 ? Q(f2, 74) : 56) - s2.b - F2.mh, a3 = o2 ? Q(f2, 24) : 28, p3 = Q(f2, 8);
      if (r2 = i3 - a3 - L2.mh, o2 && r2 < u3 + It2 * Lt2 + p3) {
        let e4 = t3 - Q(f2, 24) - s2.b - St2.mh;
        i3 += Math.max(0, Math.min(Q(f2, 12), e4 - (i3 + F2.mh) - p3)), r2 = i3 - Q(f2, 10) - L2.mh;
      }
      let m2 = Math.min(It2, Math.max(1, r2 - u3 - p3) / Lt2), h3 = 14 + s2.t, g2 = Math.min(It2, l2 - c3 - p3, (r2 - h3 - p3) / Lt2);
      o2 && m2 < Q(f2, 72) && g2 > m2 && (u3 = h3, m2 = g2), ve2.lay.abs = { x: c3, y: u3 }, ye2.lay.w !== m2 && Rt2(m2), F2.lay.abs = { x: X2 + (Z2 - F2.mw) / 2, y: i3 }, L2.lay.abs = { x: X2, y: r2 }, St2.lay.abs = { x: 16 + s2.l, b: (o2 ? Q(f2, 24) : 10) + s2.b };
      let _2 = (r2 + 10 - 12 * n3) / 0.75;
      if (_2 >= 150) Kt2(d2, { x: 0, y: 12 * n3, w: e3, h: _2, fx: 0.62, bx: 0.22, hf: 1, hb: 0.84 });
      else {
        let t4 = 50 + s2.t;
        Kt2(d2, { x: 0, y: t4, w: e3, h: Math.max(0, r2 + 44 - t4), fx: 0.83, bx: 0.17, hf: 1, hb: 0.92 });
      }
    } else if (a2) {
      const formBottom = D.touch ? St2.mh + touchUnits(f2, 18) : 40;
      const formTop = Math.max(touchUnits(f2, 64, 52) + s2.t, t3 - formBottom - s2.b - F2.mh);
      const logoTop = touchUnits(f2, 8, 8) + s2.t;
      const availableLogo = Math.max(0, formTop - logoTop - touchUnits(f2, 8, 8));
      ve2.shown = !D.touch || availableLogo >= touchUnits(f2, 28);
      if (D.touch && ve2.shown) Rt2(Math.min(It2, availableLogo / Lt2));
      ve2.lay.abs = { x: X2, y: logoTop }, F2.lay.abs = { x: X2, y: formTop }, L2.lay.abs = { x: e3 * 0.48, b: touchUnits(f2, 60, 10) + s2.b }, Kt2(d2, { x: e3 * 0.43, y: 0, w: e3 * 0.57, h: t3, fx: 0.62, bx: 0.24, hf: 1, hb: 0.84 });
    }
    else {
      ve2.lay.abs = { x: c3, y: u3 };
      let n4 = u3 + ve2.mh + 18, r3 = 88 + s2.b;
      F2.lay.abs = { x: Math.max(16 + s2.l, X2 + (Z2 - F2.mw) / 2 - 30), y: n4 + Math.max(0, (t3 - n4 - r3 - F2.mh) / 2) }, L2.lay.abs = { x: e3 * 0.44, b: 10 + s2.b }, Kt2(d2, { x: e3 * 0.36, y: 40 + s2.t, w: e3 * 0.64, h: t3 - 40 - s2.t, fx: 0.62, bx: 0.24, hf: 0.9, hb: 0.76 });
    }
  };
  let Kt2 = (e3, t3) => e3.place({ ...t3, x: t3.x * p2, y: t3.y * p2, w: t3.w * p2, h: t3.h * p2 }, p2), qt2 = t2.el;
  c2.push(K(() => {
    let n3 = t2.sect;
    if (d2.set(n3, t2.gender), t2.gender === `nu`) {
      let r3 = t2.cast, i3 = r3[(r3.indexOf(n3) + 1) % r3.length];
      i3 && i3 !== n3 && e2.time.delayedCall(900, () => d2.prepare(i3));
    }
    u2.set({ art: de(n3, i2) }), it2();
    for (let [e3, t3] of vt2) t3.on = e3 === n3;
    let r2 = t2.cast;
    st2.value = t2.el;
    for (let [e3, t3] of vt2) t3.shown = r2.includes(e3);
    for (let e3 of vt2.values()) e3.small = !t2.el;
    if (O2) for (let e3 of yt2) e3.lay.gap = t2.el ? T2(19, 10) : 10;
    if (yt2.forEach((e3, t3) => {
      e3.shown = he[t3].some((e4) => r2.includes(e4));
    }), _t2.lay.dir = o2 && !t2.el && !Y2 ? `col` : `row`, Y2 && qt2 !== t2.el) {
      let t3 = vt2.get(n3), r3 = Y2;
      e2.events.once($.Scenes.Events.POST_UPDATE, () => {
        Y2 === r3 && t3?.c.active && r3.reveal(t3);
      });
    }
    qt2 = t2.el, f2.dirty();
  }));
  let Jt2 = false;
  c2.push(K(() => {
    let e3 = n2.down, r2 = t2.signed;
    if (t2.busy && !e3 && Jt2) return;
    Jt2 = t2.busy && !e3;
    let i3 = !r2 && t2.gm && Ve.vn, o3 = (!r2 && t2.gm || t2.ad) && !Ve.vn;
    De2.set({ icon: e3 ? `cycle` : ``, text: x(e3 ? `ui.login.retry` : o3 ? `ui.login.start` : i3 ? `ui.login.tab.login` : `ui.login.enter`), busy: !e3 && t2.busy && (r2 || o3 || i3) }), Ae2.shown = o3 && !t2.ad, Te2.shown = !t2.ad, An(De2), ke2();
    let s3 = t2.last;
    I2.shown = !t2.ad && (r2 || !!s3);
    let c3 = r2 ? ze() : s3;
    Me2.shown = !!c3, Me2.text = x(r2 ? `ui.login.account` : `ui.login.lastUser`), Ne2.text = c3 || x(Le() ? `ui.settings.gamota` : `ui.login.accGuest`), Fe2.shown = Pe2.shown = r2, Ie2(), Re2.shown = !t2.ad && !r2 && t2.gmFirst, He2.text = l(t2.error), Be2.chip.shown = r2 && !!t2.error && !t2.sheet, qe2.shown = !a2, Xe2.shown = false, f2.dirty();
  })), c2.push(K(() => {
    wt2.shown = !t2.ad && t2.notices.length > 0, Ot2.text = t2.ver, Ot2.shown = !!t2.ver, re2.shown = !t2.ad && !Ye.installed, j2.shown = !t2.ad, Et2[0].shown = !t2.ad && Vt(), Et2[1].shown = !t2.ad, ue2.text = ee.find(([e3]) => e3 === b.locale)?.[1] ?? b.locale, f2.dirty();
  }));
  let Xt2 = null, Zt2 = { a: 1 };
  c2.push(K(() => {
    let n3 = t2.sheet || Ve.dialog ? 0 : 1;
    e2.input.enabled = !Ve.dialog, Xt2?.remove();
    let r2 = () => {
      for (let e3 of [ve2, F2, L2, Xe2]) e3.c.setAlpha(Zt2.a);
    };
    if (R()) {
      Zt2.a = n3, r2();
      return;
    }
    Xt2 = e2.tweens.add({ targets: Zt2, a: n3, duration: 200, ease: `Cubic.easeOut`, onUpdate: r2 });
  })), c2.push(K(() => {
    let t3 = n2.open;
    t3 && !Nt2 ? Nt2 = new zn(e2, n2, Hn.servers) : !t3 && Nt2 && (Nt2.destroy(), Nt2 = null);
  }));
  let en2 = null;
  c2.push(K(() => {
    let i3 = t2.signed ? P.choose : null;
    i3 && !en2 ? en2 = r(() => new Bn(e2, t2, n2, i3, Hn.servers)) : !i3 && en2 && (en2.destroy(), en2 = null);
  })), c2.push(K(() => {
    t2.error && r(() => P.choose) && (P.choose = null);
  }));
  let tn2 = b.locale;
  c2.push(K(() => {
    b.locale !== tn2 && (tn2 = b.locale, e2.time.delayedCall(0, () => e2.build?.()));
  }));
  let nn2 = (e3) => {
    if (e3.key === `Escape` && M2) {
      N2();
      return;
    }
    if (e3.key === `Escape` && mt()) {
      ft();
      return;
    }
    if (n2.open) {
      e3.key === `Escape` && (n2.open = false);
      return;
    }
    if (P.choose) {
      if (e3.key === `Escape`) P.choose = null;
      else if (e3.key === `Enter` && !t2.busy) {
        e3.preventDefault();
        let n3 = we(P.picked, P.choose);
        n3 && t2.enterGame(n3.aid);
      }
      return;
    }
    if (e3.key === `Enter` && t2.sheet === `account` && t2.quick && !At2.typing) {
      e3.preventDefault(), t2.submit();
      return;
    }
    t2.key(e3, { lang: !!M2 || !!mt(), closeLang: N2, down: n2.down });
  };
  addEventListener(`keydown`, nn2, true), c2.push(() => removeEventListener(`keydown`, nn2, true)), c2.push(lt(() => !!M2 || !!mt() || n2.open || !!P.choose || t2.closable, false)), c2.push(t2.start(At2.boxes, () => i2)), c2.push(n2.start()), Bt2(), R() || (f2.holder.setAlpha(0), e2.tweens.add({ targets: f2.holder, alpha: 1, duration: 200, ease: `Cubic.easeOut` }));
  let rn2 = bt(e2), an2 = () => {
    for (let t3 of e2.children.list) {
      let e3 = t3.cameraFilter;
      if (e3 !== ~rn2.top.id && e3 !== ~rn2.main.id) continue;
      let n3 = (t3.depth ?? 0) > 100 ? rn2.top : rn2.main;
      e3 !== ~n3.id && rn2.give(t3, n3);
    }
  };
  e2.events.on($.Scenes.Events.PRE_RENDER, an2);
  let on2 = false, sn2 = () => {
    on2 || (f2.layout(), M2?.layout(), At2.update(), jt2.update(), Nt2?.update(), en2?.update());
  };
  e2.events.on($.Scenes.Events.UPDATE, sn2);
  let cn2 = () => { N2(); Bt2(); };
  return e2.scale.on(`resize`, cn2), () => {
    on2 = true;
    for (let e3 of c2) e3();
    Xt2?.remove(), Ce2?.remove(), e2.input.enabled = true, e2.events.off($.Scenes.Events.PRE_RENDER, an2), e2.events.off($.Scenes.Events.UPDATE, sn2), e2.scale.off(`resize`, cn2), N2(), Nt2?.destroy(), en2?.destroy(), At2.destroy(), jt2.destroy(), d2.destroy(), u2.destroy(), f2.destroy();
  };
}
var Wn = null;
function Gn(e2) {
  return Wn ??= document.createElement(`canvas`).getContext(`2d`), Wn.font = `700 ${e2}px ${nt}`, Wn.measureText(`0`).width;
}
var Kn = class extends tn {
  onV = false;
  d;
  constructor(e2, t2, n2, r2) {
    let i2 = r2 ?? (D.narrow ? 44 : 58), a2 = r2 ? Math.round(i2 * 0.26) : 15;
    super(e2, { w: i2, h: i2, dir: `col`, align: `center` }, { cy: 0.3 }), this.d = i2;
    let o2 = `sect/crest-${t2}`, s2 = this.add(new H(e2, { w: i2, h: i2 }));
    v(o2) && s2.add(new it(e2, { abs: { x: 0, y: 0 }, w: i2, h: i2 })).src(`login:crest:${t2}`, _(o2)), s2.add(new jt(e2, { abs: { x: i2 - a2, y: i2 - a2 } }, f[t2].faction, a2)), this.onTap(n2);
  }
  sc = 1;
  set small(e2) {
    let t2 = e2 ? this.d > 60 ? 0.6 : this.d > 44 ? 0.82 : 0.86 : 1;
    t2 !== this.sc && (this.sc = t2, this.lay.w = this.lay.h = this.d * t2, this.zoom = t2, this.c.setScale(t2), this.root.dirty());
  }
  set on(e2) {
    e2 !== this.onV && (this.onV = e2, this.set(e2), this.root.dirty());
  }
}, qn = { id: `login`, make: Un, preload: ge };
export { qn as screen };
