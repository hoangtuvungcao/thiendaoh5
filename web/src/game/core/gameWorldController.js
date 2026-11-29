// Thiên Kiếp Lục — src/game/core/gameWorldController.js
import { startupDiagnostics } from "./startupDiagnostics.js";
const __vite__mapDeps = () => [];
import { r as e } from "./rolldownRuntime.js";
import { G as t, U as n, q as r } from "./client.js";
import { f as i, m as a, o, p as s, s as c, u as l } from "./toastNoticeStore.js";
import { W as u, Wt as d, mn as f, wt as p } from "../data/nguyenThan.js";
import { n as m } from "../engine/geometry.js";
import { ActorBodyIndex, PLAYER_BODY_RADIUS, actorBodyRadius, resolveActorMovement } from "../engine/actorMovement.js";
import { MovementPrediction } from "../engine/movementPrediction.js";
import { WorldAmbience } from "../engine/worldAmbience.js";
import { dt as terrainBodyBlocked } from "../data/maps.js";
import { $c as h, $r as g, Br as _, Cm as v, Fr as y, Hr as b, Ia as x, Kr as S, Pn as C, Ri as w, Rr as ee, Th as te, Ui as T, Vi as E, Wr as ne, Xn as re, Zi as D, Zr as O, ai as k, at as ie, bt as ae, c_ as oe, cp as se, df as ce, fm as le, ft as ue, gp as de, gt as fe, ht as pe, it as A, km as me, l_ as he, lf as ge, ll as _e, lt as ve, m as j, mt as ye, or as be, ot as xe, ph as Se, pt as Ce, qr as we, ri as Te, sp as Ee, t as De, tf as Oe, uf as ke, ut as Ae, wr as je, xm as Me, xt as Ne, zr as Pe } from "../data/maps.js";
import { N as Fe, O as Ie, bt as Le, g as Re, h as ze, k as Be, o as Ve, t as He } from "../data/tongVan.js";
import { O as Ue, R as We, b as Ge, st as Ke } from "../data/contentRef.js";
import { i as qe } from "../data/tuLa.js";
import { S as Je } from "../data/biNgan.js";
import { $i as Ye, $r as Xe, Bn as Ze, Ci as Qe, Ct as $e, Hl as et, Ni as tt, Rl as nt, Yr as rt, ea as it, ji as at, li as ot, uo as st } from "../data/tinhVuc.js";
import { $t as ct, dt as lt } from "../data/companion.v2.js";
import { Mt as ut, Nt as dt, kt as ft } from "../data/activityDrops.js";
import { _ as pt } from "../data/tuTam.js";
import { c as mt, t as ht, u as gt } from "../engine/statues.js";
import { u as _t } from "../ui/lines.js";
import { a as vt } from "../data/spar.js";
import { _ as yt, g as bt, i as xt, o as St, v as M } from "../network/track.js";
import { n as Ct, o as wt } from "../data/artIndex.js";
import { d as Tt, i as Et, m as Dt, p as Ot, s as N, u as kt } from "./settings.js";
import { t as P } from "./preloadHelper.v3.js";
import { S as F, _ as I, n as At, v as jt, w as Mt, y as Nt } from "./i18nTranslator.js";
import { d as syncServerClock, r as L, t as R, u as Pt } from "./gameSessionStore.js";
import { a as Ft, i as z, n as It, o as Lt, r as Rt, t as zt } from "./phaserSceneBridge.js";
import { c as Bt, l as Vt, t as Ht } from "../network/connDiag.js";
import { _ as Ut, c as Wt, f as Gt, g as Kt } from "./responsiveUiScaler.js";
import { r as qt } from "../engine/tex.js";
import { r as Jt } from "../screens/bootSplash.js";
import { t as Yt } from "../screens/handoff.js";
import { n as Xt } from "../screens/screenView.js";
import { t as Zt } from "../hud/lines.js";
import { o as Qt, y as $t } from "../hud/social.js";
import { f as B, p as en, r as tn, t as nn } from "./windowManagerStore.js";
import { C as rn, D as an, E as on, F as sn, M as cn, O as ln, T as un, Z as dn, _t as fn, a as pn, bt as mn, c as hn, d as gn, dt as _n, ft as vn, g as yn, gt as bn, ht as xn, i as Sn, it as Cn, j as wn, k as Tn, l as En, m as Dn, o as On, p as kn, rt as An, s as jn, u as Mn, ut as Nn, v as Pn, vt as Fn, w as In, x as Ln, yt as Rn } from "../hud/BossDamageRankingHud.js";
import { t as V } from "../data/vietnameseDisplayNames.js";
import { f as zn, o as Bn, t as Vn } from "../data/shared.js";
import { i as Hn, r as Un, t as Wn } from "./indexClient.js";
import { Do as Gn, F as Kn, Fo as qn, H as Jn, J as Yn, L as Xn, Lo as Zn, N as Qn, O as $n, St as er, T as tr, U as nr, Vo as rr, Wa as ir, _t as ar, a as or, bo as sr, fo as H, ht as cr, io as lr, j as ur, jo as dr, ko as fr, mt as pr, n as mr, o as U, r as hr, vo as gr, wo as _r, zo as vr } from "../network/net.js";
import { n as W } from "../engine/motion.js";
import { n as yr } from "../hud/PartyAndTargetFramesHud.js";
import { A as br, F as xr, K as Sr, L as Cr, M as wr, N as Tr, O as Er, P as Dr, R as Or, S as kr, T as G, U as Ar, V as jr, W as Mr, X as Nr, b as Pr, d as Fr, it as Ir, j as Lr, k as Rr, m as zr, q as Br, rt as Vr, t as Hr, u as Ur, v as Wr, w as Gr, x as Kr, y as qr } from "./assets.js";
import { t as Jr } from "../engine/phaser.js";
import { t as K } from "../ui/font.js";
import { t as Yr } from "../hud/MinimapNpcMarkersHud.js";
import { C as Xr, D as Zr, E as Qr, S as $r, T as ei, _ as ti, a as ni, b as ri, c as ii, d as ai, f as oi, g as si, h as ci, i as li, l as ui, m as di, n as fi, o as pi, p as mi, s as hi, u as gi, v as _i, w as vi, x as yi, y as bi } from "../data/liveHero.js";
import { C as xi, D as Si, E as Ci, O as wi, T as Ti, o as Ei, w as Di } from "../ui/canvasFlexLayoutNode.js";
import { o as Oi } from "../ui/parts.js";
import { t as ki } from "../hud/autoMode.js";
import { i as Ai, n as ji, r as Mi, t as Ni } from "../engine/puppets.js";
import { n as Pi, r as Fi, t as Ii } from "../engine/canvasFilter.js";
import { C as Li, I as Ri, _ as zi } from "../ui/layout.js";
import { D as Bi, c as Vi, m as Hi, p as Ui } from "../ui/pop.js";
import { t as Wi } from "../ui/fonts.js";
import { i as Gi, n as Ki, r as qi, t as Ji } from "../ui/flag.js";
import { s as Yi, u as Xi } from "../ui/scroll.js";
import { l as Zi } from "../engine/fx.js";
import { t as Qi } from "../screens/WorldLoadingScreen.js";
import { m as $i } from "../ui/canvasButtonsAndInputs.js";
import { r as ea } from "../ui/window.js";
import { d as ta, f as na, l as ra, p as ia, u as aa } from "../ui/itemAndSkillTooltipBuilder.js";
import { n as oa, t as sa } from "../hud/SkillShortcutBarHud.js";
import { d as ca, u as la } from "../hud/compose.js";
import { P as localTide } from "../network/net.js";
import { TideFieldView } from "./tideView.js";
var q = e(Jr(), 1), ua = { fireLotus: { tint: [16760928, 16738858], tex: `p:petal`, floor: `fireLotusFloor` }, holyLight: { tint: [16773824, 16765802], tex: `p:sparkle`, floor: `holyLotusFloor`, floorAlpha: 0.6 }, poisonCloud: { tint: [10154090, 4885034], tex: `p:fog`, floor: `poisonFloor` }, swarm: { tint: [12644480, 6982186], tex: `p:px`, floor: `guSwarmFloor`, floorAlpha: 0.75 }, poisonPool: { tint: [6996042, 2775578], tex: `p:dot`, floor: `poisonFloor` }, ghostFire: { tint: [12630271, 8022752], tex: `p:wisp`, floor: `ghostFireFloor`, floorAlpha: 0.75 }, blizzard: { tint: [15267583, 10146047], tex: `p:fog` }, galeField: { tint: [14745584, 10152128], tex: `p:wisp` }, thunderField: { tint: [16774320, 13148415], tex: `p:spark` }, voidPit: { tint: [15129855, 10124008], tex: `p:sparkle`, floor: `voidPitFloor`, floorAlpha: 0.95 }, yvVuc: { tint: [16761040, 13650554], tex: `p:wisp`, floor: `yvVucFloor`, floorAlpha: 0.8 }, yvNhan: { tint: [16773296, 16758062], tex: `p:sparkle`, floor: `yvNhanFloor`, floorAlpha: 0.95 }, threadNet: { tint: [16770720, 15249482], tex: `p:spark`, floor: `threadFloor`, floorAlpha: 0.75 }, btFrostField: { tint: [15400191, 10479871], tex: `p:sparkle`, floor: `frostFloor`, floorAlpha: 0.7 }, btLotus: { tint: [16777215, 12579583], tex: `p:petal`, floor: `iceLotusFloor`, floorAlpha: 0.7 }, bnSea: { tint: [16765562, 13777454], tex: `p:petal`, floor: `lilySeaFloor`, floorAlpha: 0.5 }, ...Object.fromEntries([1, 2, 3].map((e5) => [`bnAltar${e5}`, { tint: [13777454, 16765562, 15909466], tex: `p:petal`, floor: `bnAltarFloor`, floorAlpha: 0.85 }])), ntDeathField: { tint: [14221296, 6279344], tex: `p:fog`, floor: `ntDeathFloor`, floorAlpha: 0.6 }, mdPaperFloor: { tint: [16774872, 16770976], tex: `p:sparkle`, floor: `mdPaperFloor`, floorAlpha: 0.6 }, tmMoonFloor: { tint: [16774084, 15913594], tex: `p:sparkle`, floor: `tmMoonFloor`, floorAlpha: 0.65 } }, da = { tint: [6996042, 2775578], tex: `p:dot` }, fa = { kim: [16774848, 16767050], moc: [14221248, 1482842], thuy: [14743295, 2005984], hoa: [16769184, 16734746], tho: [15785136, 11565626] }, pa = { kim: `p:spark`, moc: `p:petal`, thuy: `p:sparkle`, hoa: `p:spark`, tho: `p:dot` }, ma = /^dv:(kim|moc|thuy|hoa|tho):([1-5])(?::(kim|moc|thuy|hoa|tho))?$/, ha = /* @__PURE__ */ new Map();
function ga(e5) {
  let t2 = ua[e5] ?? ha.get(e5);
  if (t2) return t2;
  let n2 = ma.exec(e5);
  if (!n2) return da;
  let [, r2, i2, a2] = n2, o2 = { tint: [...fa[r2], ...a2 ? [fa[a2][1]] : []], tex: pa[r2], floor: `dv-${r2}-${i2}`, floorAlpha: 0.85, lazy: true, wave: `dv-${r2}-wave` };
  return ha.set(e5, o2), o2;
}
var _a = class {
  zones = /* @__PURE__ */ new Map();
  seen = /* @__PURE__ */ new Set();
  s;
  constructor(e5) {
    this.s = e5;
  }
  sync(e5, t2, n2) {
    let r2 = this.seen, i2 = [], a2 = [];
    r2.clear();
    for (let [o2, s2] of e5) {
      r2.add(o2);
      let e6 = this.zones.get(o2);
      // Include the whole danger/floor radius, not just its centre: a large
      // boss telegraph can overlap the viewport while its origin is offscreen.
      let view = this.s.cameras.main.worldView, radius = Math.max(0, s2.r || 0) * 32 * 1.08 + 96;
      let visible = !view || !(view.width > 0 && view.height > 0) || s2.x * 32 + radius > view.x && s2.x * 32 - radius < view.right && s2.y * 32 + radius > view.y && s2.y * 32 - radius < view.bottom;
      if (!visible) {
        if (e6 && !e6.hidden) {
          e6.hidden = true, e6.floor?.setVisible(false), e6.danger?.setVisible(false), e6.e.setVisible(false), e6.e.pause();
        }
        continue;
      }
      if (e6?.hidden) e6.hidden = false, e6.e.setVisible(true), e6.e.resume();
      let c2 = ga(s2.fx), l2 = c2.floor ? `vfx/${c2.floor}` : ``;
      if (e6) !e6.floor && c2.lazy && l2 && Lr(this.s, l2) && this.bloom(e6, s2, c2, l2, t2);
      else {
        let n3 = !!l2 && (c2.lazy ? Lr(this.s, l2) : this.s.textures.exists(l2));
        c2.wave && !mi.lite && Lr(this.s, `vfx/${c2.wave}`), c2.wave && this.bloomSound(s2), e6 = { e: this.s.add.particles(s2.x * 32, s2.y * 32, c2.tex, { emitZone: Zr(new q.Geom.Circle(0, 0, s2.r * 32 * 0.95)), speedY: { min: -18, max: -4 }, lifespan: 900, scale: { start: n3 || c2.lazy ? 0.28 : 0.5, end: 0 }, alpha: { start: 0.7, end: 0 }, tint: c2.tint, blendMode: `ADD`, frequency: 30 }).setDepth(s2.y * 32), born: t2 }, n3 && this.bloom(e6, s2, c2, l2, t2), this.zones.set(o2, e6);
      }
      let u2 = (n2 ? n2(s2) : s2.hostile ? `foe` : void 0) === `foe`, d2 = i2.some(({ zone: e7, hostile: t3 }) => t3 === u2 && e7.fx === s2.fx && Math.hypot(e7.x - s2.x, e7.y - s2.y) < Math.min(e7.r, s2.r) * 0.5), f2 = d2 || mi.lite && (!!c2.lazy || u2);
      e6.e.active && f2 === e6.e.emitting && (f2 ? e6.e.stop() : e6.e.start()), d2 || i2.push({ zone: s2, hostile: u2 });
      let p2 = u2 && a2.some((e7) => Math.hypot(e7.x - s2.x, e7.y - s2.y) + s2.r <= e7.r);
      u2 && !p2 && a2.push(s2);
      let m2 = 0.5 + 0.5 * Math.sin(t2 / 250);
      if (e6.floor && e6.floor.setVisible(!d2), u2 && !e6.danger && (e6.danger = this.s.add.image(s2.x * 32, s2.y * 32, `p:zone-danger`).setDepth(-5)), e6.danger) {
        let t3 = s2.r * 2 * 32 / 0.97;
        e6.danger.setPosition(s2.x * 32, s2.y * 32).setDisplaySize(t3, t3 * 0.62).setAlpha(0.48 + 0.12 * m2).setVisible(u2 && !p2);
      }
    }
    for (let [e6, t3] of this.zones) if (!r2.has(e6)) {
      t3.danger?.destroy(), t3.e.stop(), this.s.time.delayedCall(900, () => t3.e.destroy()), this.zones.delete(e6);
      let n3 = t3.floor;
      n3 && this.s.tweens.add({ targets: n3, alpha: 0, scale: n3.scale * 1.06, duration: 420, onComplete: () => n3.destroy() });
    }
  }
  bloom(e5, t2, n2, r2, i2) {
    let a2 = t2.x * 32, o2 = t2.y * 32, s2 = this.s.add.image(a2, o2, r2).setDepth(-6).setAlpha(0), c2 = t2.r * 2 * 32 * 1.08 / s2.width;
    s2.setScale(c2 * 0.35), this.s.tweens.add({ targets: s2, scale: c2, alpha: n2.floorAlpha ?? 0.95, duration: 260, ease: `Back.easeOut` }), e5.floor = s2, e5.e.frequency = 70;
    let l2 = n2.wave ? `vfx/${n2.wave}` : ``;
    if (!l2 || mi.lite || i2 - e5.born > 600) return;
    let u2 = this.s.add.image(a2, o2, `p:glow`).setDepth(-5).setTint(n2.tint[0]).setAlpha(0.9).setDisplaySize(t2.r * 32 * 1.4, t2.r * 32 * 0.7);
    if (this.s.tweens.add({ targets: u2, alpha: 0, duration: 150, onComplete: () => u2.destroy() }), !this.s.textures.exists(l2)) return;
    let d2 = this.s.add.image(a2, o2, l2).setDepth(-5).setAlpha(0.95).setScale(c2 * 0.4);
    this.s.tweens.add({ targets: d2, scale: c2 * 1.12, alpha: 0, duration: 650, ease: `Cubic.easeOut`, onComplete: () => d2.destroy() });
  }
  bloomSound(e5) {
    let t2 = this.s.cameras.main, n2 = e5.x * 32, r2 = e5.y * 32;
    if (!t2.worldView.contains(n2, r2)) return;
    let i2 = Math.max(0, 1 - Math.hypot(n2 - t2.midPoint.x, r2 - t2.midPoint.y) / 32 / 24) ** 1.5;
    M.sfx(`dv`, { el: e5.fx.split(`:`)[1], gain: i2, pan: (n2 - t2.midPoint.x) / (t2.worldView.width / 2) * 0.6 });
  }
  clear() {
    this.sync([], 0);
  }
}, va = class {
  tags = /* @__PURE__ */ new Map();
  s;
  constructor(e5) {
    this.s = e5;
  }
  sync(e5) {
    let t2 = /* @__PURE__ */ new Set();
    for (let [n2, r2] of e5) {
      if (!r2.press || !r2.fx.startsWith(`dv:`)) continue;
      t2.add(n2);
      let e6 = r2.x * 32, i2 = (r2.y - 3.6) * 32, a2 = this.tags.get(n2);
      if (!a2) {
        let t3 = Or(this.s.cameras.main);
        a2 = this.s.add.text(e6, i2, I(`ui.dv.press`), { fontFamily: K(), fontStyle: `900`, fontSize: `${22 / t3}px`, color: `#fff4c8`, stroke: `#1b2550`, strokeThickness: 5 / t3, resolution: 2 * t3 }).setOrigin(0.5, 1).setShadow(0, 1.5 / t3, `#1b2550`, 0, true, true).setDepth(1e5).setAlpha(0).setScale(0.8), this.s.tweens.add({ targets: a2, alpha: 1, scale: 1, duration: W() ? 0 : 220, ease: `Back.easeOut` }), this.tags.set(n2, a2);
      }
      a2.setPosition(e6, i2);
    }
    for (let [e6, n2] of this.tags) t2.has(e6) || (this.tags.delete(e6), this.s.tweens.add({ targets: n2, alpha: 0, y: n2.y - 12.8, duration: W() ? 0 : 320, onComplete: () => n2.destroy() }));
  }
  clear() {
    this.sync([]);
  }
}, ya = `#1b2550`, ba = 10, xa = 12;
function Sa(e5, t2, n2) {
  let r2 = `ah:coin:${t2}@${n2}`;
  if (e5.textures.exists(r2)) return r2;
  let i2 = e5.textures.createCanvas(r2, n2, n2), a2 = i2.context, o2 = n2 / 2, { glyph: s2, color: c2, ink: l2 } = ki[t2], u2 = (e6) => {
    if (a2.clearRect(0, 0, n2, n2), a2.beginPath(), a2.arc(o2, o2, o2, 0, Math.PI * 2), a2.fillStyle = ya, a2.fill(), a2.beginPath(), a2.arc(o2, o2, o2 - Math.max(1, n2 * 0.1), 0, Math.PI * 2), a2.fillStyle = `#ffffff`, a2.fill(), a2.beginPath(), a2.arc(o2, o2, o2 - Math.max(1.5, n2 * 0.17), 0, Math.PI * 2), a2.fillStyle = c2, a2.fill(), e6) {
      let t3 = n2 * 0.56;
      a2.drawImage(e6, o2 - t3 / 2, o2 - t3 / 2, t3, t3);
    }
    i2.refresh();
  }, d2 = Oi(s2, l2 ?? `#ffffff`, true), f2 = d2 ? yt(d2.url) : null;
  return u2(f2 ?? void 0), d2 && !f2 && bt(d2.url).then((t3) => {
    t3 && e5.textures.exists(r2) && u2(t3);
  }), r2;
}
var Ca = class {
  s;
  view = null;
  box = null;
  key = ``;
  constructor(e5) {
    this.s = e5;
  }
  sync(e5) {
    if ((e5 !== this.view || this.box && !this.box.active) && (this.drop(), this.view = e5 ?? null), !e5) return;
    let t2 = !!L.auto && !_r.edit && !e5.dead, n2 = Ge(L).prio, r2 = this.s.cameras.main.zoom, i2 = Or(this.s.cameras.main), a2 = t2 ? `${n2}|${F.locale}|${K()}|${r2.toFixed(3)}|${i2.toFixed(3)}` : ``;
    a2 !== this.key && (this.build(e5, t2, n2, r2, i2), this.key = a2);
  }
  drop() {
    this.box?.active && (this.view?.setTag(null), this.box.destroy()), this.box = null, this.key = ``;
  }
  build(e5, t2, n2, r2, i2) {
    if (this.drop(), !t2) return;
    let a2 = this.s, o2 = 1 / i2, s2 = a2.add.text(0, 0, I(`ui.auto.${n2}`), { fontFamily: K(), fontStyle: `900`, fontSize: `${ba * o2}px`, color: `#ffffff`, stroke: ya, strokeThickness: 4 * o2, resolution: 2 * i2, shadow: { offsetX: 0, offsetY: 1.5 * o2, color: ya, blur: 0, stroke: true, fill: true } }).setOrigin(0, 0.5), c2 = a2.add.image(0, 0, Sa(a2, n2, Math.round(xa * o2 * r2))).setDisplaySize(xa * o2, xa * o2).setPosition(xa * o2 / 2, 0);
    s2.setX(15 * o2), this.box = a2.add.container(0, 0, [c2, s2]), e5.setTag(this.box, s2.x + s2.displayWidth, Math.max(xa * o2, s2.displayHeight));
  }
}, wa = `#1f2a44`, Ta = 11, Ea = 4, Da = 8, Oa = 5, ka = 4, Aa = 60, ja = (e5) => Math.min(8e3, 3500 + e5.length * 50), Ma = 300, Na = (e5) => e5.ch !== `system` && e5.ch !== `whisper` && !!e5.from && !e5.i18n && !e5.kind && !!e5.text.trim(), Pa = class {
  s;
  seen = -1;
  started = false;
  on = /* @__PURE__ */ new Map();
  constructor(e5) {
    this.s = e5;
  }
  sync(e5, t2, n2) {
    let r2 = Yn.lines, i2 = r2.at(-1)?.id ?? -1;
    if (!this.started) this.started = true, this.seen = i2;
    else if (i2 > this.seen) {
      let a2 = Date.now(), o2 = r2.filter((e6) => e6.id > this.seen && a2 - e6.time < 3e3 && Na(e6));
      if (this.seen = i2, o2.length) {
        let r3 = /* @__PURE__ */ new Map();
        e5.forEach((e6, t3) => r3.set(e6.name, t3));
        for (let e6 of o2) {
          let i3 = r3.get(e6.from), a3 = i3 ? t2.get(i3) : void 0;
          i3 && a3 && this.say(i3, a3, e6.text.trim(), n2);
        }
      }
    }
    for (let [e6, r3] of this.on) {
      if (!r3.c.active || r3.v !== t2.get(e6) || n2 >= r3.until) {
        this.drop(e6);
        continue;
      }
      r3.c.setY(r3.v.plateTop(true) - ka / r3.z).setAlpha(Math.min(1, (r3.until - n2) / Ma)).cameraFilter = 0;
    }
  }
  drop(e5) {
    let t2 = this.on.get(e5);
    t2?.c.active && t2.c.destroy(), this.on.delete(e5);
  }
  say(e5, t2, n2, r2) {
    this.drop(e5);
    let i2 = this.s, a2 = Or(i2.cameras.main), o2 = 1 / a2, s2 = n2.length > Aa ? `${n2.slice(0, 59)}…` : n2, c2 = i2.add.text(0, 0, s2, { fontFamily: K(), fontStyle: `700`, fontSize: `${Ta * o2}px`, color: wa, align: `center`, resolution: 2 * a2, wordWrap: { width: 136 * o2, useAdvancedWrap: true }, maxLines: 3 }).setOrigin(0.5, 1), l2 = c2.width + 14 * o2, u2 = c2.height + 8 * o2, d2 = -5 * o2 - u2, f2 = i2.add.graphics();
    f2.fillStyle(1779024, 0.16).fillRoundedRect(-l2 / 2, d2 + 1.5 * o2, l2, u2, Da * o2), f2.fillStyle(16777215, 0.97).fillRoundedRect(-l2 / 2, d2, l2, u2, Da * o2).fillTriangle(-5 * o2, -5 * o2 - 0.5, Oa * o2, -5 * o2 - 0.5, 0, 0), c2.setY(-5 * o2 - Ea * o2);
    let p2 = i2.add.container(0, 0, [f2, c2]);
    t2.c.add(p2), this.on.set(e5, { c: p2, v: t2, until: r2 + ja(s2), z: a2 });
  }
};
function Fa(e5, t2, n2) {
  let r2 = 9 / n2, i2 = 3 / n2, a2 = t2.displayWidth + r2 * 2, o2 = t2.displayHeight + i2 * 2, s2 = -a2 / 2, c2 = -t2.displayHeight - i2, l2 = o2 / 2;
  e5.clear(), e5.fillStyle(1779024, 0.22).fillRoundedRect(s2, c2 + 2 / n2, a2, o2, l2), e5.fillStyle(16775138, 0.97).fillRoundedRect(s2, c2, a2, o2, l2), e5.lineStyle(2 / n2, 14263872, 1).strokeRoundedRect(s2, c2, a2, o2, l2);
}
var Ia = 28, La = `icon/locked-chest`, Ra = h(4), za = (e5) => Number.parseInt(e5.slice(1), 16), Ba = () => ({ tex: `icon/tieu-bao`, color: `#f2a25c`, label: I(`ui.tongVan.bao`), add: false }), Va = class {
  views = /* @__PURE__ */ new Map();
  s;
  constructor(e5) {
    this.s = e5;
  }
  sync(e5, t2, n2 = () => true) {
    let r2 = /* @__PURE__ */ new Set();
    for (let [i2, a2] of e5) {
      let e6 = gt(a2.fx), o2 = e6 ? null : ze(a2.fx);
      if (!e6 && !o2) continue;
      r2.add(i2);
      let s2 = () => e6 ? I(`ui.bosses.groundBag`, { monster: V.monster(e6.boss) }) : Ba().label, c2 = this.views.get(i2) ?? this.make(i2, a2, e6 ? { tex: La, color: Ra.color, label: s2(), add: true } : Ba());
      c2.loc !== F.locale && (c2.loc = F.locale, c2.text.setText(s2()).setFontFamily(K()), Fa(c2.plate, c2.text, Or(this.s.cameras.main)));
      let l2 = e6 ? t2(e6) : n2();
      l2 !== c2.open && this.setOpen(c2, l2), c2.icon.texture.key !== c2.tex && Lr(this.s, c2.tex) && c2.icon.setTexture(c2.tex).clearTint().setDisplaySize(Ia, Ia);
    }
    for (let [e6, t3] of this.views) r2.has(e6) || this.drop(e6, t3);
  }
  near(e5, t2) {
    let n2 = null, r2 = t2;
    for (let [t3, i2] of this.views) {
      let a2 = i2.c.x / 32, o2 = i2.c.y / 32, s2 = Math.hypot(a2 - e5.x, o2 - e5.y);
      s2 < r2 && (r2 = s2, n2 = { id: t3, x: a2, y: o2 });
    }
    return n2;
  }
  make(e5, t2, n2) {
    let r2 = this.s, i2 = t2.x * 32, a2 = t2.y * 32, o2 = za(n2.color), s2 = Or(r2.cameras.main), c2 = n2.tex, l2 = n2.add ? q.BlendModes.ADD : q.BlendModes.NORMAL, u2 = r2.add.image(0, 0, `p:fog`).setTint(o2).setBlendMode(l2).setAlpha(n2.add ? 0.55 : 0.35).setDisplaySize(41.6, 17.6), d2 = r2.add.image(0, -28.8, `p:fog`).setTint(o2).setBlendMode(l2).setAlpha(n2.add ? 0.5 : 0.3).setDisplaySize(11.2, 70.4), f2 = r2.add.image(0, 0, Lr(r2, c2) ? c2 : `p:dot`).setDisplaySize(Ia, Ia);
    f2.texture.key === `p:dot` && f2.setTint(o2);
    let p2 = r2.add.container(0, -11.2, [f2]), m2 = r2.add.text(0, 0, n2.label, { fontFamily: K(), fontStyle: `800`, fontSize: `${12 / s2}px`, color: `#2a2f5a`, resolution: 2 * s2 }).setOrigin(0.5, 1), h2 = r2.add.graphics();
    Fa(h2, m2, s2);
    let g2 = r2.add.container(i2, a2 - 11.2 - Ia * 0.6, [h2, m2]).setDepth(1e5), _2 = r2.add.container(i2, a2, [u2, d2, p2]).setDepth(a2 - 2);
    p2.setY(-44.8).setScale(0.4), r2.tweens.add({ targets: p2, y: -11.2, scale: 1, duration: 420, ease: `Bounce.easeOut`, onComplete: () => {
      r2.tweens.add({ targets: p2, y: -16, duration: 900, yoyo: true, repeat: -1, ease: `Sine.easeInOut` });
      let e6 = r2.cameras.main;
      e6.worldView.contains(i2, a2) && M.sfx(`drop`, { crit: true, gain: 0.9, pan: (i2 - e6.midPoint.x) / (e6.worldView.width / 2) * 0.6 });
      let t3 = r2.add.particles(i2, a2 - 9.6, `p:spark`, { speed: { min: 30, max: 70 }, lifespan: 420, scale: { start: 0.6, end: 0 }, tint: o2, blendMode: `ADD`, emitting: false }).setDepth(a2);
      t3.explode(16), r2.time.delayedCall(700, () => t3.destroy());
    } }), r2.tweens.add({ targets: d2, alpha: 0.25, duration: 1e3, yoyo: true, repeat: -1, ease: `Sine.easeInOut` });
    let v2 = { c: _2, bob: p2, icon: f2, glow: u2, beam: d2, label: g2, text: m2, plate: h2, tex: c2, open: true, loc: F.locale };
    return this.views.set(e5, v2), v2;
  }
  setOpen(e5, t2) {
    e5.open = t2, e5.icon.setAlpha(t2 ? 1 : 0.55), e5.label.setAlpha(t2 ? 1 : 0.6), e5.glow.setAlpha(t2 ? 0.55 : 0.2), e5.beam.setVisible(t2);
  }
  drop(e5, t2) {
    this.views.delete(e5), this.s.tweens.killTweensOf([t2.bob, t2.beam]), this.s.tweens.add({ targets: [t2.c, t2.label], y: `-=25.6`, alpha: 0, duration: 380, ease: `Quad.easeIn`, onComplete: () => {
      t2.c.destroy(), t2.label.destroy();
    } });
  }
  destroy() {
    for (let e5 of this.views.values()) e5.c.destroy(), e5.label.destroy();
    this.views.clear();
  }
};
function Ua(e5, t2) {
  // Room ticks arrive every 80 ms, with extra manual/action patches between
  // them. A synthetic 50 ms clock drifts behind and repeatedly resets gait.
  return !e5 ? t2 : Math.max(e5 + 0.001, t2);
}
var Wa = [`rampartH`, `rampartHBanner`, `rampartV`, `rampartTower`, `rampartPier`], Ga = { bush: `shrub`, clumps: [`flowerClumpA`, `flowerClumpB`, `flowerClumpC`], pebbles: [`pebbleGroup`, `mossRock`], mound: `treeMound`, skirt: `treeSkirt`, fringeH: `fringeH`, fringeV: `tuft`, sideH: 0.6 }, Ka = { bush: `shrub`, clumps: [`alpineClump`, `flowerClumpA`], pebbles: [`slatePebbles`, `mossRock`], mound: `slateMound`, skirt: `slateSkirt`, fringeH: `fringeH`, fringeV: `tuft`, sideH: 0.6, tint: [[226, 250, 196], [44, 116, 104]] }, qa = { bush: `fern`, clumps: [`glowClump`, `flowerClumpB`], pebbles: [`mossRock`], mound: `rootMound`, skirt: `rootSkirt`, fringeH: `fringeH`, fringeV: `tuft`, sideH: 0.6 }, Ja = { clumps: [`snowClumpA`, `snowClumpB`, `snowClumpC`], pebbles: [`snowPebbles`, `snowRock`], mound: `snowMound`, skirt: `snowSkirt`, tint: [[255, 252, 238], [146, 182, 236]] }, Ya = { clumps: [`shroomClump`, `reedClump`], pebbles: [`pebbleGroup`], tint: [[255, 222, 236], [122, 70, 140]] }, Xa = [[255, 236, 250], [92, 72, 160]], Za = [[255, 244, 210], [150, 96, 60]], Qa = [[255, 255, 255], [120, 160, 220]], $a = [[250, 246, 255], [120, 110, 190]], J = [[255, 252, 235], [200, 170, 120]], eo = [[255, 255, 255], [150, 150, 205]], to = [[255, 244, 222], [160, 112, 104]], no = [[255, 230, 175], [150, 92, 70]], ro = [[255, 238, 175], [196, 84, 92]], io = [[255, 255, 255], [140, 130, 220]], ao = [[244, 236, 255], [80, 62, 170]], oo = [[255, 242, 236], [220, 112, 130]], so = [[222, 232, 255], [64, 52, 150]], co = { pave: [], on: [A.TOMB, A.STONE], clumps: [`tombCrack`, `tombDust`, `soulCrystal`], pebbles: [`lavPebbles`], pools: { tomb: Xa, stone: Xa, tombwall: Xa, void: Xa } }, lo = { pave: [], on: [A.TOMB, A.SAND], clumps: [`potShards`, `goldSand`, `tombDust`], pebbles: [`pebbleGroup`], pools: { tomb: Za, sand: Za, stone: Za, tombwall: Za } }, uo = { pave: [], on: [A.TOMB], clumps: [`lilyClump`, `ghostLilyClump`, `soulCrystal`], pebbles: [`lavPebbles`], mound: `uwMound`, pools: { tomb: Xa, tombwall: Xa, stone: Xa, water: so } }, fo = { pave: [], organic: [`tomb`], on: [A.TOMB, A.MOSS], clumps: [`snowClumpA`, `snowClumpB`], pebbles: [`snowPebbles`, `snowRock`], tint: Ja.tint, pools: { tomb: Qa, stone: Qa, tombwall: Qa, water: Qa } }, po = { on: [A.SAND, A.GRASS2], clumps: [`sparkCrystal`, `charTuft`, `scorchMark`], pebbles: [`slatePebbles`], mound: `burntMound`, skirt: `burntSkirt`, tint: no, pools: { stone: $a, path: $a } }, mo = { on: [A.GRASS2, A.MOSS], clumps: [`stormGrass`, `stormLotus`, `sparkCrystal`], pebbles: [`slatePebbles`], tint: [[245, 255, 250], [110, 120, 200]], pools: { water: io, stone: $a, path: $a } }, ho = { on: [A.GRASS2, A.ASH], clumps: [`emberCrystal`, `charTuft`], pebbles: [`lavaPebbles`], tint: ro, pools: { ash: ro, water: [[255, 245, 190], [230, 84, 92]], stone: $a, path: $a } }, go = { on: [A.GRASS2, A.MOSS], clumps: [`starFlowerClump`, `cloudLotusClump`, `starCrystalClump`], pebbles: [`marblePebbles`], mound: `jadeMound`, skirt: `jadeSkirt`, tint: [[255, 250, 215], [130, 190, 190]], pools: { stone: J, path: J, water: [[255, 255, 245], [240, 160, 170]] } }, _o = { on: [A.GRASS2, A.SAND], clumps: [`starFlowerClump`, `starGrassClump`, `starCrystalClump`], pebbles: [`starPebbles`], mound: `jadeMound`, skirt: `jadeSkirt`, tint: [[255, 252, 225], [120, 170, 200]], pools: { sand: $a, stone: J, path: J, water: ao } }, vo = { on: [A.GRASS2, A.MOSS], clumps: [`demonCrystalClump`, `bloodShardClump`], pebbles: [`plumPebbles`, `moonPebbles`], tint: [[255, 240, 250], [140, 90, 160]], pools: { stone: eo, path: eo, water: oo } }, yo = { [A.WATER]: null, [A.GRASS]: null, [A.GRASS2]: null, [A.MOSS]: null, [A.PATH]: null }, bo = { on: [A.STONE], clumps: [`mossCrack`, `petalScatter`, `wornStones`], pebbles: [] }, xo = [[255, 246, 225], [170, 120, 100]], So = { tree: [`tree1`, `tree2`], pine: [`pine1`, `pine2`], rock: [`rock1`, `rock3`, `rock2`], dead: [`deadtree`] }, Co = { ghostLamp: { x: 0.12, y: 0.72, color: 8042751, r: 2.2 }, soulBrazier: { x: 0, y: 0.8, color: 9423103, r: 2.4 }, ghostGate: { x: 0, y: 0.92, color: 10467583, r: 3 }, ghostWillow: { x: 0.15, y: 0.5, color: 10471679, r: 2 } }, Y = { plains: { ...So, ground: { moss: `grass2` }, shore: { p: 0.22, keys: [`reeds`, `tuft`, `reeds`] }, rim: { moss: [36, 92, 46] }, props: [`waterwheel`, `shrine`, `signpost`, `waspNest`, `burrow`, `wallow`, `teaStall`, `sunflowers`, `logPile`, `haystack`], stand: [`shrub`, `mushroom`, `sunflowers`, `reeds`], ground2: Ga, woodBridge: true }, town: { ...So, tree: [`blossom`, `tree1`, `blossom`], ground2: { ...Ga, pools: { stone: xo }, also: bo }, ground: { stone: `cobble` }, props: [`stallRed`, `stallBlue`, `fountain`, `stoneLion`, `lanternString`, `crates`, `noticeBoard`, `pavilion`, `incense`], glow: { lanternString: { x: 0, y: 0.62, color: 16751184, r: 2.6 }, incense: { x: 0, y: 0.7, color: 16760944, r: 1.4 }, daoHoaDinh: { x: 0, y: 0.55, color: 16752704, r: 5 } } }, forest: { ...So, tree: [`tree1`, `paleTree`, `tree1`], rock: [`vineRock`], ground2: Ga, ground: { stone: `cobble` }, decor: { [A.MOSS]: { p: 0.14, keys: [`fernSmall`, `mushroom`, `leaves`, `tuft`] }, [A.GRASS2]: { p: 0.14, keys: [`tuft`, `fernSmall`, `clover`, `leaves`] } }, stand: [`fernSmall`, `mushroom`, `shrub`], props: [`ancientTree`, `foxShrine`, `mossLantern`, `hollowLog`, `fernSmall`, `shroomRing`, `paleTree`, `vineRock`, `foxFire`], glow: { foxFire: { x: 0, y: 0.62, color: 9427199, r: 2.2 }, mossLantern: { x: 0, y: 0.62, color: 16765056, r: 1.8 }, foxShrine: { x: 0, y: 0.5, color: 16752752, r: 1.8 } } }, dongPhu: { tree: [`blossom`, `tree1`, `peachTree`], pine: [`pine1`, `rockPine`], rock: [`rock3`, `boulders`], dead: [`deadtree`], ground: { water: `jadeCloud`, void: `jadeCloud`, marsh: `water`, moss: `grass2`, stone: `cobble`, path: `cobble`, bridge: `cobble` }, decor: { [A.GRASS2]: { p: 0.14, keys: [`tuft`, `clover`, `wildflower`, `flowers`] }, [A.GRASS]: { p: 0.08, keys: [`tuft`, `clover`, `wildflower`] }, [A.MARSH]: { p: 0.15, keys: [`lilypad`, `lilypad`, `marshLotus`] } }, scale: { rockPine: 0.85, peachTree: 0.7, blossom: 0.8, mossRock: 1.1, lilypad: 1.4, marshLotus: 1.2 }, stand: [`shrub`, `bush`], shore: { p: 0.3, keys: [`cloudBank`] }, pondShore: { p: 1.3, keys: [`mossRock`, `mossRock`, `rock3`] }, props: [`gvTerrace`, `gvPipe`, `gvSpout`, `gvBasin`, `gvLoBe`, `gvDryRack`, `gvJars`, `veinArch`, `waterfall`, `cliff`, `bamboo`, `peachTree`, `rockPine`, `baguaPlate`, `twinLantern`, `craneStatue`, `osmanthusTree`], fx: `petals` }, mountain: { tree: [`pine1`, `rockPine`, `pine2`], pine: [`pine1`, `pine2`, `rockPine`], rock: [`boulders`], dead: [`deadtree`], ground2: Ka, ground: { grass2: `mtnGrass`, sand: `mtnRock`, grass: `mtnGrass`, moss: `grass2` }, rim: { grass2: [40, 84, 80], sand: [88, 100, 128], grass: [40, 84, 80], moss: [36, 92, 46] }, decor: { [A.SAND]: { p: 0.1, keys: [`pebbles`, `rubble`, `pebbles`, `tuft`] }, [A.GRASS2]: { p: 0.14, keys: [`tuft`, `pebbles`, `clover`, `wildflower`, `tuft`, `shrub`] }, [A.MOSS]: { p: 0.14, keys: [`tuft`, `clover`, `wildflower`, `flowers`] }, [A.GRASS]: { p: 0.1, keys: [`tuft`, `pebbles`] } }, scale: { rockPine: 0.85 }, stand: [`shrub`, `mushroom`], roadside: { p: 0.2, keys: [`pebbles`, `rubble`, `tuft`] }, props: [`cliff`, `spire`, `boulders`, `stairs`, `waterfall`, `rockPine`, `throne`, `monkeyStatue`, `ropeBridge`] }, swamp: { tree: [`mangrove`, `mossTree`], pine: [`mangrove`], rock: [`stump`], dead: [`mossTree`, `deadtree`, `deadtree`], ground2: Ya, filter: { moss: `hue-rotate(-100deg) saturate(.7) brightness(.86)`, mud: `hue-rotate(-90deg) saturate(.7) brightness(1.3)`, marsh: `hue-rotate(-40deg) brightness(1.75) saturate(.42)` }, rim: { moss: [120, 44, 70], mud: [112, 64, 108], marsh: [120, 56, 112] }, decor: { [A.MUD]: { p: 0.11, keys: [`redShroom`, `swampBones`, `pebbles`, `leaves`, `reeds`, `leaves`] }, [A.MOSS]: { p: 0.13, keys: [`redShroom`, `mushroom`, `leaves`, `pebbles`, `tuft`] }, [A.MARSH]: { p: 0.07, keys: [`marshLotus`, `lilypad`] } }, scale: { mangrove: 0.8, mossTree: 0.85, redShroom: 0.6, swampBones: 0.8, reeds: 0.9 }, shore: { p: 0.2, keys: [`reeds`, `marshLotus`] }, roadside: { p: 0.2, keys: [`leaves`, `redShroom`, `pebbles`] }, stand: [`redShroom`, `mushroom`, `shrub`, `reeds`], props: [`mangrove`, `log`, `redShroom`, `swampBones`, `bloodPool`, `stump`, `swampShrine`, `marshLotus`, `mossTree`], glow: { swampShrine: { x: 0, y: 0.45, color: 16747114, r: 1.8 } } }, tomb: { ...So, rock: [`urns`], ground2: co, ground: { tomb: `tombFloor`, void: `uwSoil`, stone: `jailFloor` }, pillar: `brokenPillar`, decor: { [A.TOMB]: { p: 0.06, keys: [`rubble`, `pebbles`, `rubble`, `pebbles`, `bones`] }, [A.STONE]: { p: 0.03, keys: [`pebbles`, `rubble`] } }, props: [`guardianLion`, `tombGate`, `purpleBrazier`, `coffin`, `brokenPillar`, `urns`, `runeCircle`, `warriorStatue`, `altar`], glow: { purpleBrazier: { x: 0, y: 0.86, color: 13144319, r: 2.4 }, altar: { x: 0, y: 0.6, color: 16760944, r: 1.4 }, tombGate: { x: 0, y: 0.35, color: 13144319, r: 2.8 }, redLanternPost: { x: 0.2, y: 0.55, color: 16756848, r: 2.4 }, crystalOrb: { x: 0, y: 0.62, color: 14201087, r: 2.2 }, twinLantern: { x: 0, y: 0.5, color: 16767216, r: 2.4 }, soulBrazier: { x: 0, y: 0.8, color: 9423103, r: 2.4 }, ghostLamp: { x: 0.12, y: 0.72, color: 8042751, r: 2.2 }, bloodCrystal: { x: 0, y: 0.5, color: 16758984, r: 2 } } }, imperialTomb: { ...So, rock: [`urns`], ground2: lo, ground: { tomb: `tombFloor`, stone: `cobble`, void: `uwSoil`, sand: `path`, bridge: `heavenPath` }, filter: { tomb: `sepia(.7) saturate(1.4) brightness(1.2)`, tombwall: `sepia(.65) saturate(1.3) brightness(1.1)`, stone: `sepia(.35) brightness(1.08)`, void: `sepia(.6) saturate(1.2) brightness(1.15)`, water: `saturate(.12) brightness(1.22) contrast(1.1)` }, rim: { tomb: [150, 104, 60], sand: [140, 92, 54], water: [150, 156, 170] }, pillar: `brokenPillar`, decor: { [A.TOMB]: { p: 0.07, keys: [`rubble`, `pebbles`, `rubble`, `pebbles`, `urns`] }, [A.SAND]: { p: 0.08, keys: [`pebbles`, `rubble`] } }, stand: [`urns`], scale: { urns: 0.55 }, props: [`stoneLion`, `tombGate`, `redLanternPost`, `coffin`, `brokenPillar`, `urns`, `runeCircle`, `warriorStatue`, `altar`, `spearRack`, `warDrum`, `goldBanner`], glow: { redLanternPost: { x: 0.2, y: 0.55, color: 16756848, r: 2.4 }, altar: { x: 0, y: 0.6, color: 16760944, r: 1.4 }, tombGate: { x: 0, y: 0.35, color: 16760944, r: 2.8 }, goldBanner: { x: 0, y: 0.3, color: 16769168, r: 1.8 }, goldPile: { x: 0, y: 0.4, color: 16769162, r: 1.6 }, jadeDisc: { x: 0, y: 0.6, color: 12120264, r: 1.4 } }, fx: `dust` }, underworld: { tree: [`ghostWillow`], pine: [`ghostWillow`], rock: [`graves`], dead: [`ghostWillow`], ground2: uo, ground: { tomb: `uwSoil`, water: `uwWater`, stone: `tombFloor`, void: `tombFloor`, bridge: `tombFloor` }, filter: { tomb: `saturate(.55) brightness(1.15)` }, pillar: `brokenPillar`, decor: { [A.TOMB]: { p: 0.05, keys: [`bones`, `spiderLily`, `spiderLily`, `pebbles`] }, [A.WATER]: { p: 0.1, keys: [`spiritLotus`] } }, stand: [`spiderLily`], props: [`spiderLily`, `ghostLamp`, `bridgeDark`, `bones`, `soulBrazier`, `graves`, `ghostWillow`, `ghostGate`, `spiritLotus`, `runeCircle`], glow: Co, fx: `souls` }, jungle: { tree: [`tree1`, `bamboo`, `tree1`, `fern`], pine: [`bamboo`, `fern`, `bigleaf`], rock: [`guJar`], dead: [`stump`], ground2: qa, ground: { grass2: `jungleFloor`, moss: `jungleFloor`, path: `jungleEarth`, stone: `jungleEarth` }, rim: { grass2: [28, 80, 48], moss: [28, 80, 48], path: [122, 64, 40] }, decor: { [A.GRASS2]: { p: 0.12, keys: [`bigleaf`, `glowShroom`, `leaves`, `tuft`, `fern`] }, [A.MOSS]: { p: 0.12, keys: [`bigleaf`, `glowShroom`, `leaves`, `tuft`] }, [A.GRASS]: { p: 0.1, keys: [`tuft`, `bigleaf`, `leaves`] } }, roadside: { p: 0.25, keys: [`leaves`, `tuft`, `glowShroom`, `tuft`] }, stand: [`bigleaf`, `glowShroom`, `fern`, `shrub`, `mushroom`], props: [`banyan`, `fern`, `bigleaf`, `stiltHut`, `totem`, `glowShroom`, `bamboo`, `tribalBanner`, `guJar`], glow: { glowShroom: { x: 0, y: 0.4, color: 13146879, r: 1.4 } }, fx: `fireflies` }, snow: { tree: [`snowPine`, `snowPine`, `rockPine`], pine: [`snowPine`, `rockPine`], rock: [`snowBoulder`, `boulders`], dead: [`iceSpire`], ground2: Ja, ground: { grass: `snowField`, grass2: `snowField`, moss: `snowField`, sand: `frostRock`, path: `snowPath`, stone: `iceFloor`, water: `iceSheet`, bridge: `snowPath` }, rim: { grass: [168, 192, 220], grass2: [168, 192, 220], moss: [168, 192, 220], sand: [104, 126, 164], path: [186, 204, 226], stone: [120, 156, 200], water: [120, 170, 214] }, decor: { [A.SAND]: { p: 0.06, keys: [`pebbles`, `rubble`] }, [A.GRASS2]: { p: 0.05, keys: [`pebbles`] } }, roadside: { p: 0.15, keys: [`pebbles`, `rubble`] }, props: [`snowHut`, `fortGate`, `campfire`, `snowPine`, `iceSpire`, `snowBoulder`, `cliff`, `spire`, `boulders`, `rockPine`], glow: { campfire: { x: 0, y: 0.5, color: 16752720, r: 2.4 }, snowHut: { x: -0.2, y: 0.4, color: 16760944, r: 2 } }, fx: `snow` }, iceCourt: { ...So, rock: [`iceSpire`], ground2: fo, ground: { tomb: `iceFloor`, stone: `moonTile`, void: `iceSheet`, water: `iceSheet`, tombwall: `iceWall`, bridge: `moonTile`, moss: `snowField` }, rim: { moss: [168, 192, 220] }, pillar: `frostLantern`, decor: { [A.TOMB]: { p: 0.08, keys: [`pebbles`, `rubble`, `pebbles`, `snowBoulder`] }, [A.MOSS]: { p: 0.12, keys: [`pebbles`, `snowBoulder`, `rubble`, `pebbles`] } }, stand: [`snowBoulder`], scale: { iceSpire: 0.6, snowBoulder: 0.42 }, props: [`frostLantern`, `iceGate`, `iceThrone`, `warriorStatue`, `runeCircle`, `altar`, `brokenPillar`, `iceSpire`, `snowBoulder`, `frozenImmortal`], glow: { frostLantern: { x: 0, y: 0.62, color: 10475775, r: 2.4 }, iceThrone: { x: 0, y: 0.5, color: 12117247, r: 2.6 }, iceGate: { x: 0, y: 0.4, color: 10475775, r: 3 } }, fx: `snow` }, sky: { tree: [`skyPine`, `skyPine`, `blossom`], pine: [`skyPine`], rock: [`cloudBank`], dead: [`cloudBank`], ground2: { ...Ga, pools: { stone: J, path: J, sand: J, water: [[255, 255, 250], [200, 190, 150]] } }, ground: { water: `cloudSea`, grass: `skyMoss`, grass2: `skyMoss`, moss: `grass`, stone: `marbleFloor`, path: `marbleFloor`, bridge: `marbleFloor`, sand: `marbleFloor` }, rim: { grass: [150, 196, 150], grass2: [150, 196, 150], moss: [96, 160, 90], stone: [214, 196, 150], path: [214, 196, 150], bridge: [214, 196, 150] }, decor: { [A.GRASS2]: { p: 0.18, keys: [`clover`, `tuft`, `wildflower`, `flowers`, `tuft`, `shrub`, `bush`] }, [A.MOSS]: { p: 0.18, keys: [`tuft`, `clover`, `wildflower`, `flowers`, `bush`] } }, stand: [`shrub`, `mushroom`, `bush`, `spiderLily`], shore: { p: 0.3, keys: [`cloudBank`] }, scale: { skyPine: 0.62, blossom: 0.9, cloudBank: 0.5 }, props: [`skyPine`, `cloudBank`, `brokenGate`, `jadeBridge`, `cloudLotus`, `goldBanner`, `craneStatue`, `pavilion`, `lanternString`, `incense`], glow: { goldBanner: { x: 0, y: 0.3, color: 16769168, r: 1.8 }, lanternString: { x: 0, y: 0.62, color: 16767120, r: 2.6 }, incense: { x: 0, y: 0.7, color: 16760944, r: 1.4 }, brokenGate: { x: 0, y: 0.5, color: 16769168, r: 3 } }, fx: `clouds` }, thunder: { tree: [`deadtree`, `giantSword`, `deadtree`], pine: [`deadtree`], rock: [`boulders`, `boulders`, `rock3`, `ruinWall`], dead: [`deadtree`], ground2: po, ground: { grass: `scorched`, grass2: `scorched`, moss: `scorched`, sand: `voidRock`, path: `stormStone`, stone: `stormStone` }, filter: { grass: `brightness(1.3) saturate(1.1)`, grass2: `brightness(1.3) saturate(1.1)`, moss: `brightness(1.3) saturate(1.1)` }, rim: { grass: [178, 102, 60], grass2: [178, 102, 60], moss: [178, 102, 60], sand: [130, 120, 176], path: [176, 160, 200], stone: [176, 160, 200] }, decor: { [A.GRASS2]: { p: 0.13, keys: [`rubble`, `pebbles`, `rubble`, `tuft`, `pebbles`] }, [A.GRASS]: { p: 0.1, keys: [`rubble`, `pebbles`] }, [A.SAND]: { p: 0.1, keys: [`pebbles`, `rubble`, `pebbles`, `bones`] } }, scale: { giantSword: 0.5, ruinWall: 0.7, boulders: 0.9 }, roadside: { p: 0.15, keys: [`rubble`, `pebbles`] }, props: [`thunderRod`, `stormAltar`, `giantSword`, `crater`, `ruinWall`, `boulders`, `runeCircle`], glow: { thunderRod: { x: 0, y: 0.9, color: 16773258, r: 2.6 }, stormAltar: { x: 0, y: 0.5, color: 14203135, r: 2.6 } }, fx: `storm` }, storm: { tree: [`stormSpire`, `wreckedSword`, `stormSpire`], pine: [`stormSpire`], rock: [`stormBank`], dead: [`dragonRibs`], ground2: mo, ground: { water: `stormSea`, grass: `stormTurf`, grass2: `stormTurf`, moss: `voidTurf`, stone: `stormStone`, path: `stormStone`, bridge: `stormStone`, sand: `stormStone` }, rim: { grass: [150, 170, 196], grass2: [150, 170, 196], moss: [150, 170, 196], stone: [176, 160, 200], path: [176, 160, 200], bridge: [176, 160, 200] }, decor: { [A.GRASS2]: { p: 0.16, keys: [`pebbles`, `tuft`, `clover`, `rubble`, `tuft`] }, [A.MOSS]: { p: 0.15, keys: [`pebbles`, `tuft`, `spiritLotus`] } }, scale: { stormSpire: 0.55, wreckedSword: 0.6, stormBank: 0.5, dragonRibs: 0.6, spiritLotus: 0.7 }, shore: { p: 0.3, keys: [`stormBank`] }, props: [`stormSpire`, `wreckedSword`, `failedArch`, `dragonRibs`, `soulLantern`, `stormBank`, `trialStairs`, `thunderTotem`, `phiThangGate`, `pavilion`, `lanternString`], glow: { soulLantern: { x: 0, y: 0.62, color: 14205183, r: 2.4 }, stormSpire: { x: 0, y: 0.7, color: 16773258, r: 2.4 }, thunderTotem: { x: 0, y: 0.6, color: 13674751, r: 2 }, phiThangGate: { x: 0, y: 0.5, color: 16773808, r: 3.2 }, lanternString: { x: 0, y: 0.62, color: 16767120, r: 2.6 }, trialStairs: { x: 0, y: 0.8, color: 16773258, r: 1.8 } }, fx: `storm` }, heaven: { tree: [`starTree`, `starTree`, `peachTree`], pine: [`starTree`], rock: [`starPillar`, `biaFragment`], dead: [`starPillar`], pillar: `starPillar`, ground2: go, ground: { water: `heavenSea`, void: `heavenSea`, grass: `starTurf`, grass2: `starTurf`, moss: `skyMoss`, stone: `heavenFloor`, path: `heavenPath`, bridge: `heavenPath`, sand: `heavenFloor`, tombwall: `heavenWall` }, rim: { grass: [210, 214, 150], grass2: [210, 214, 150], moss: [210, 214, 150], stone: [226, 206, 150], path: [200, 214, 226], bridge: [200, 214, 226] }, decor: { [A.GRASS2]: { p: 0.16, keys: [`clover`, `tuft`, `wildflower`, `flowers`, `starLotus`, `bush`] }, [A.MOSS]: { p: 0.16, keys: [`tuft`, `wildflower`, `flowers`, `clover`, `bush`] } }, scale: { starTree: 0.55, peachTree: 0.6, starPillar: 0.55, biaFragment: 0.7, cloudBank: 0.45, starLotus: 0.32 }, shore: { p: 0.3, keys: [`cloudBank`] }, stand: [`starLotus`, `shrub`, `bush`], props: [`biaMonument`, `biaFragment`, `starPillar`, `ascendStairs`, `starLotus`, `heavenGate`, `starTree`, `cloudAltar`, `moonLantern`, `goldBanner`], glow: { biaMonument: { x: 0, y: 0.5, color: 11065599, r: 3.4 }, biaFragment: { x: 0, y: 0.6, color: 11065599, r: 2 }, starPillar: { x: 0, y: 0.9, color: 16771488, r: 2.4 }, heavenGate: { x: 0, y: 0.5, color: 16773808, r: 3.2 }, moonLantern: { x: 0, y: 0.85, color: 16771488, r: 2.6 }, starTree: { x: 0, y: 0.7, color: 16771488, r: 2.2 }, goldBanner: { x: 0, y: 0.3, color: 16769168, r: 1.8 } }, fx: `clouds` }, void: { tree: [`starTree`, `starTree`, `driftPalace`], pine: [`starTree`], rock: [`fallenPillar`, `brokenPillar`], dead: [`starWhaleRibs`], pillar: `brokenPillar`, ground2: { on: [A.GRASS2, A.MOSS], clumps: [`starGrassClump`, `starCrystalClump`], pebbles: [`starPebbles`], tint: [[250, 245, 255], [110, 100, 200]], pools: { stone: J, path: J, sand: $a, water: ao } }, ground: { water: `voidSea`, void: `voidSea`, grass: `voidTurf`, grass2: `voidTurf`, moss: `starSand`, stone: `ruinMarble`, path: `heavenPath`, bridge: `heavenPath`, sand: `voidRock`, tombwall: `heavenWall` }, rim: { grass: [196, 190, 226], grass2: [196, 190, 226], moss: [196, 190, 226], stone: [214, 196, 150], path: [200, 214, 226], bridge: [200, 214, 226] }, decor: { [A.GRASS2]: { p: 0.15, keys: [`pebbles`, `rubble`, `clover`, `tuft`, `spiritLotus`] }, [A.MOSS]: { p: 0.12, keys: [`pebbles`, `spiritLotus`, `rubble`] } }, scale: { starTree: 0.55, driftPalace: 0.55, fallenPillar: 0.75, brokenPillar: 0.7, cloudBank: 0.42, starWhaleRibs: 0.6, spiritLotus: 0.7 }, shore: { p: 0.26, keys: [`cloudBank`, `fallenPillar`] }, stand: [`spiritLotus`], roadside: { p: 0.14, keys: [`rubble`, `pebbles`, `tuft`] }, props: [`voidLamp`, `driftPalace`, `fallenPillar`, `starWhaleRibs`, `chaosGate`, `brokenPillar`, `starPillar`, `starTree`], glow: { voidLamp: { x: 0, y: 0.82, color: 16771488, r: 3 }, chaosGate: { x: 0, y: 0.45, color: 15257855, r: 3.2 }, moonLantern: { x: 0, y: 0.85, color: 16771488, r: 2.6 }, soulLantern: { x: 0, y: 0.62, color: 14205183, r: 2.4 }, starPillar: { x: 0, y: 0.9, color: 13154559, r: 2.2 }, starTree: { x: 0, y: 0.7, color: 14207231, r: 2 }, heavenGate: { x: 0, y: 0.5, color: 15259903, r: 3.2 } }, fx: `clouds` }, chaos: { tree: [`starTree`, `ghostWillow`], pine: [`ghostWillow`], rock: [`chaosLotus`, `starPillar`], dead: [`ghostWillow`], pillar: `starPillar`, ground2: { ...go, on: [A.GRASS2], clumps: [`starFlowerClump`, `starCrystalClump`], mound: void 0, skirt: void 0, pools: { moss: Xa, tomb: Xa, marsh: so, stone: J, path: J, water: [[255, 255, 245], [240, 160, 170]] }, also: { on: [A.MOSS], clumps: [`lilyClump`, `ghostLilyClump`], pebbles: [] } }, ground: { water: `heavenSea`, marsh: `uwWater`, void: `uwWater`, grass: `starTurf`, grass2: `starTurf`, moss: `uwSoil`, stone: `heavenFloor`, tomb: `tombFloor`, path: `heavenPath`, bridge: `heavenPath`, sand: `heavenFloor` }, rim: { grass: [210, 214, 150], grass2: [210, 214, 150], moss: [112, 88, 150], stone: [226, 206, 150], tomb: [120, 96, 160], path: [200, 214, 226], bridge: [200, 214, 226], marsh: [96, 80, 150] }, decor: { [A.GRASS2]: { p: 0.15, keys: [`clover`, `tuft`, `wildflower`, `flowers`] }, [A.MOSS]: { p: 0.15, keys: [`spiderLily`, `bones`, `pebbles`, `spiderLily`] }, [A.WATER]: { p: 0.03, keys: [`chaosLotus`] } }, scale: { starTree: 0.55, ghostWillow: 0.6, chaosLotus: 0.42, starPillar: 0.55, spiderLily: 0.75, spiritLotus: 0.7 }, shore: { p: 0.22, keys: [`chaosLotus`, `spiritLotus`] }, stand: [`spiderLily`, `chaosLotus`], props: [`yinYangAltar`, `chaosLotus`, `twinLantern`, `sealedDemonBanner`, `chaosGate`, `starPillar`, `starTree`, `spiderLily`, `ghostWillow`], glow: { twinLantern: { x: 0, y: 0.5, color: 16767216, r: 2.6 }, chaosGate: { x: 0, y: 0.45, color: 15257855, r: 3.2 }, moonLantern: { x: 0, y: 0.85, color: 16771488, r: 2.6 }, starPillar: { x: 0, y: 0.9, color: 16771488, r: 2.4 }, heavenGate: { x: 0, y: 0.5, color: 16773808, r: 3.2 }, ...Co }, fx: `souls` }, rift: { tree: [`tree1`, `paleTree`, `tree2`, `deadtree`], pine: [`paleTree`], rock: [`upsideRock`, `boulders`], dead: [`deadtree`], pillar: `brokenPillar`, ground2: { ...Ga, clumps: [`pinkGrassClump`, `lilyClump`, `petalLeaves`], mound: `sageMound`, skirt: `treeSkirt`, pools: { water: oo, stone: to } }, ground: { water: `riftSky`, void: `riftSky`, grass: `redGrass`, grass2: `redGrass`, moss: `moss`, ash: `scorched`, sand: `path`, stone: `cobble`, path: `path`, bridge: `bridge` }, decor: { [A.GRASS]: { p: 0.16, keys: [`tuft`, `spiderLily`, `pebbles`, `wildflower`, `tuft`, `bush`] }, [A.GRASS2]: { p: 0.16, keys: [`tuft`, `wildflower`, `clover`, `rubble`, `bush`] }, [A.MOSS]: { p: 0.15, keys: [`tuft`, `flowers`, `clover`, `bush`] }, [A.ASH]: { p: 0.08, keys: [`rubble`, `bones`] } }, scale: { upsideRock: 0.5, boulders: 0.8, paleTree: 0.7, cloudBank: 0.42, spiderLily: 0.75 }, shore: { p: 0.24, keys: [`cloudBank`, `boulders`] }, stand: [`shrub`, `mushroom`, `bush`, `spiderLily`], roadside: { p: 0.2, keys: [`tuft`, `rubble`, `pebbles`, `wildflower`] }, props: [`teaStall`, `cottageRuin`, `floatingMeadow`, `upsideRock`, `riftCrack`, `moonHowlRock`, `mirrorPool`, `brokenPillar`, `fallenPillar`, `spiderLily`, `ghostWillow`, `moonLantern`], glow: { moonLantern: { x: 0, y: 0.85, color: 16763040, r: 2.6 }, teaStall: { x: 0, y: 0.6, color: 16769184, r: 2.4 } }, fx: `embers` }, bloodcity: { tree: [`paleTree`, `ghostWillow`, `blossom`], pine: [`ghostWillow`], rock: [`brokenRoof`, `urns`, `guardianLion`], dead: [`deadtree`], pillar: `redLanternPost`, ground2: { on: [A.GRASS2], clumps: [`lilyClump`, `pinkGrassClump`, `petalLeaves`], pebbles: [`pebbleGroup`], pools: { stone: to, path: to, tomb: J, water: oo }, also: { on: [A.STONE], clumps: [`petalLeaves`, `mossCrack`], pebbles: [] } }, ground: { water: `riftSky`, void: `riftSky`, grass2: `redGrass`, stone: `cityStone`, tomb: `marbleFloor`, ash: `ash`, path: `cityStone`, bridge: `bridge` }, decor: { [A.STONE]: { p: 0.05, keys: [`rubble`, `pebbles`, `leaves`] }, [A.GRASS2]: { p: 0.16, keys: [`tuft`, `rubble`, `spiderLily`, `clover`, `tuft`] } }, scale: { paleTree: 0.75, ghostWillow: 0.62, blossom: 0.9, brokenRoof: 0.75, urns: 0.9, guardianLion: 0.85, cloudBank: 0.42, spiderLily: 0.75 }, shore: { p: 0.22, keys: [`cloudBank`] }, stand: [`spiderLily`, `shrub`], roadside: { p: 0.16, keys: [`rubble`, `pebbles`, `tuft`] }, props: [`cityGate`, `moonAltar`, `redLanternPost`, `brokenRoof`, `ruin1`, `ruin2`, `urns`, `lanternString`, `guardianLion`, `bannerRed`, `brokenPillar`], glow: { moonLantern: { x: 0, y: 0.85, color: 16761008, r: 2.6 }, lanternString: { x: 0, y: 0.5, color: 16756880, r: 2.2 }, redLanternPost: { x: 0.2, y: 0.55, color: 16756880, r: 2.4 }, moonAltar: { x: 0, y: 0.6, color: 16763072, r: 3 } }, fx: `souls` }, jail: { tree: [`stormSpire`, `thunderRod`], pine: [`stormSpire`], rock: [`chainPillar`, `stormBank`], dead: [`stormBank`], pillar: `chainPillar`, ground2: mo, ground: { water: `stormSea`, void: `stormSea`, grass: `stormTurf`, grass2: `stormTurf`, moss: `voidTurf`, stone: `jailFloor`, path: `stormStone`, bridge: `stormStone`, sand: `stormStone` }, rim: { grass: [150, 170, 196], grass2: [150, 170, 196], moss: [150, 170, 196], stone: [176, 160, 200], path: [176, 160, 200], bridge: [176, 160, 200] }, decor: { [A.GRASS2]: { p: 0.15, keys: [`pebbles`, `rubble`, `tuft`, `clover`] }, [A.MOSS]: { p: 0.12, keys: [`pebbles`, `rubble`, `spiritLotus`] } }, scale: { stormSpire: 0.55, thunderRod: 0.6, chainPillar: 0.6, stormBank: 0.48, spiritLotus: 0.7 }, shore: { p: 0.28, keys: [`stormBank`] }, props: [`thunderCell`, `prisonGate`, `chainPillar`, `ledgerDesk`, `cloudStep`, `thunderRod`, `thunderTotem`, `stormSpire`, `soulLantern`, `runeCircle`], glow: { thunderCell: { x: 0, y: 0.5, color: 14203135, r: 2.4 }, thunderRod: { x: 0, y: 0.9, color: 16773258, r: 2.6 }, thunderTotem: { x: 0, y: 0.6, color: 13674751, r: 2 }, soulLantern: { x: 0, y: 0.62, color: 14205183, r: 2.4 }, stormSpire: { x: 0, y: 0.7, color: 16773258, r: 2.4 } }, fx: `storm` }, abyss: { tree: [`deadtree`, `deadtree`, `wreckedSword`], pine: [`deadtree`], rock: [`boulders`, `rock3`], dead: [`deadtree`], pillar: `soulBrazier`, ground2: ho, ground: { water: `lavaSea`, void: `lavaSea`, grass2: `emberRock`, ash: `emberRock`, stone: `stormStone`, tomb: `tombFloor`, path: `stormStone`, bridge: `stormStone` }, filter: { ash: `saturate(.55) brightness(1.12)` }, rim: { ash: [176, 112, 84] }, decor: { [A.GRASS2]: { p: 0.12, keys: [`rubble`, `pebbles`, `rubble`, `bones`] }, [A.ASH]: { p: 0.1, keys: [`bones`, `rubble`, `pebbles`] } }, scale: { wreckedSword: 0.6, boulders: 0.85, emberPit: 0.7 }, shore: { p: 0.2, keys: [`emberPit`, `rubble`] }, roadside: { p: 0.12, keys: [`rubble`, `pebbles`] }, props: [`fireThrone`, `heartLamp`, `emberPit`, `teaFire`, `soulBrazier`, `purpleBrazier`, `giantSword`, `wreckedSword`, `runeCircle`], glow: { heartLamp: { x: 0, y: 0.6, color: 16769184, r: 2.6 }, teaFire: { x: 0, y: 0.7, color: 16756832, r: 2.2 }, emberPit: { x: 0, y: 0.5, color: 16752736, r: 2.4 }, soulBrazier: { x: 0, y: 0.8, color: 16756848, r: 2.6 }, purpleBrazier: { x: 0, y: 0.8, color: 16752736, r: 2.4 }, campfire: { x: 0, y: 0.7, color: 16756832, r: 2.6 } }, fx: `embers` }, gate: { tree: [`peachTree`, `skyPine`, `peachTree`], pine: [`skyPine`], rock: [`cloudBank`, `brokenGatePillar`], dead: [`paleTree`], pillar: `brokenGatePillar`, ground2: { ...go, clumps: [`starFlowerClump`, `cloudLotusClump`, `flowerClumpA`], pools: { stone: J, path: J, sand: J, water: [[255, 255, 255], [140, 200, 180]] } }, ground: { water: `jadeCloud`, void: `jadeCloud`, grass: `skyMoss`, grass2: `skyMoss`, moss: `grass`, stone: `jadeTile`, path: `heavenPath`, bridge: `heavenPath`, sand: `jadeTile` }, decor: { [A.GRASS2]: { p: 0.18, keys: [`clover`, `tuft`, `flowers`, `wildflower`, `shrub`, `bush`] }, [A.MOSS]: { p: 0.16, keys: [`tuft`, `clover`, `flowers`, `bush`] } }, stand: [`shrub`, `mushroom`, `bush`, `spiderLily`], scale: { peachTree: 0.62, skyPine: 0.6, cloudBank: 0.48, brokenGatePillar: 0.5 }, shore: { p: 0.3, keys: [`cloudBank`] }, props: [`brokenGatePillar`, `peachTree`, `jadeWall`, `guardPost`, `craneNest`, `skyPine`, `craneStatue`, `cloudLotus`, `cloudAltar`, `jadeBridge`, `goldBanner`, `heavenGate`, `stoneLion`, `warriorStatue`], glow: { heavenGate: { x: 0, y: 0.5, color: 16773808, r: 3.2 }, goldBanner: { x: 0, y: 0.3, color: 16769168, r: 1.8 }, guardPost: { x: 0, y: 0.55, color: 16771488, r: 2.2 } }, fx: `petals` }, starriver: { tree: [`starTree`], pine: [`starTree`], rock: [`starSandDune`, `starPillar`], dead: [`starWhaleRibs`], pillar: `starPillar`, ground2: _o, ground: { water: `voidSea`, void: `voidSea`, grass2: `starTurf`, grass: `starTurf`, sand: `starSand`, stone: `heavenFloor`, path: `heavenPath`, bridge: `heavenPath` }, decor: { [A.SAND]: { p: 0.1, keys: [`pebbles`, `starLotus`, `pebbles`] }, [A.GRASS2]: { p: 0.15, keys: [`clover`, `tuft`, `wildflower`, `spiritLotus`] } }, scale: { starTree: 0.55, starSandDune: 0.75, starPillar: 0.55, starLotus: 0.35, spiritLotus: 0.75, starWhaleRibs: 0.6 }, shore: { p: 0.24, keys: [`starLotus`, `spiritLotus`] }, stand: [`starLotus`, `spiritLotus`], props: [`magpieBridge`, `starSandDune`, `strandedBoat`, `weavingLoom`, `starTree`, `starLotus`, `starPillar`, `starWhaleRibs`, `moonLantern`, `runeCircle`], glow: { moonLantern: { x: 0, y: 0.85, color: 16771488, r: 2.6 }, starPillar: { x: 0, y: 0.9, color: 13162751, r: 2.2 }, starTree: { x: 0, y: 0.7, color: 14739711, r: 2 } }, fx: `clouds` }, moonpalace: { tree: [`osmanthusTree`, `osmanthusTree`, `snowPine`], pine: [`snowPine`], rock: [`iceSpire`, `snowBoulder`], dead: [`paleTree`], pillar: `iceSpire`, ground2: { ...vo, clumps: [`moonFlowerClump`, `snowClumpB`], pebbles: [`moonPebbles`], mound: `snowMound`, skirt: `snowSkirt`, tint: [[255, 252, 240], [140, 150, 210]], pools: { stone: eo, path: eo, water: ao } }, ground: { water: `voidSea`, void: `voidSea`, grass: `moonFrost`, grass2: `moonFrost`, moss: `snowField`, stone: `moonTile`, path: `snowPath`, bridge: `heavenPath`, sand: `moonTile` }, decor: { [A.GRASS2]: { p: 0.15, keys: [`pebbles`, `tuft`, `spiritLotus`, `clover`] }, [A.MOSS]: { p: 0.1, keys: [`pebbles`, `rubble`] } }, scale: { osmanthusTree: 0.6, snowPine: 0.52, iceSpire: 0.5, snowBoulder: 0.75, cloudBank: 0.45, spiritLotus: 0.7 }, shore: { p: 0.26, keys: [`cloudBank`] }, stand: [`spiritLotus`], props: [`osmanthusTree`, `frozenImmortal`, `medicineMortar`, `moonPavilion`, `moonGate`, `iceSpire`, `frostLantern`, `starLotus`, `moonLantern`, `runeCircle`], glow: { frostLantern: { x: 0, y: 0.7, color: 14215423, r: 2.6 }, moonLantern: { x: 0, y: 0.85, color: 16771488, r: 2.6 }, moonGate: { x: 0, y: 0.5, color: 16773824, r: 3 }, moonPavilion: { x: 0, y: 0.45, color: 16771488, r: 2.6 } }, fx: `snow` }, moonheart: { tree: [`bloodCrystal`], pine: [`bloodCrystal`], rock: [`moonShard`, `bloodCrystal`], dead: [`axeStump`], pillar: `threadPost`, ground2: { ...vo, clumps: [`bloodShardClump`, `lilyClump`], pebbles: [`moonPebbles`], tint: [[255, 245, 250], [170, 110, 170]] }, ground: { water: `roseMoon`, void: `roseMoon`, grass2: `moonFrost`, moss: `starSand`, stone: `moonTile`, tomb: `moonTile`, path: `heavenPath`, bridge: `heavenPath` }, decor: { [A.MOSS]: { p: 0.16, keys: [`spiderLily`, `pebbles`, `spiderLily`, `bones`] }, [A.GRASS2]: { p: 0.15, keys: [`pebbles`, `spiderLily`, `flowers`, `tuft`] } }, scale: { bloodCrystal: 0.55, moonShard: 0.5, axeStump: 0.8, cloudBank: 0.42, spiderLily: 0.75 }, shore: { p: 0.24, keys: [`cloudBank`, `spiderLily`] }, stand: [`spiderLily`], props: [`bloodCrystal`, `threadPost`, `axeStump`, `moonShard`, `spiderLily`, `moonLantern`, `starLotus`, `runeCircle`], glow: { moonLantern: { x: 0, y: 0.85, color: 16763088, r: 2.6 }, bloodCrystal: { x: 0, y: 0.5, color: 16758984, r: 2.4 }, moonShard: { x: 0, y: 0.5, color: 16765152, r: 2.6 } }, fx: `souls` }, nv1: { tree: [`nvRiftCrystal`], pine: [`nvRiftCrystal`], rock: [`cloudBank`], dead: [`nvChainPost`], pillar: `nvChainPost`, ground2: { ...vo, clumps: [`demonCrystalClump`], pools: { ...vo.pools, water: io } }, ground: { water: `stormSea`, void: `stormSea`, grass2: `starSand`, moss: `starSand`, stone: `moonTile`, path: `moonTile`, sand: `starSand` }, filter: { water: `hue-rotate(25deg) saturate(1.1)`, void: `hue-rotate(25deg) saturate(1.1)`, grass2: `saturate(1.6) brightness(.8) hue-rotate(10deg)`, moss: `saturate(1.6) brightness(.8) hue-rotate(10deg)` }, skyBridge: true, decor: yo, roadside: null, cliff: [`nvCliff1`, `nvCliff2`, `nvCliff3`, `nvCliff4`], scale: { nvRiftCrystal: 0.55, cloudBank: 0.45 }, shore: { p: 0.1, keys: [`cloudBank`] }, props: [`nvRiftCrystal`, `nvChainPost`, `nvBrokenGate`, `nvDemonBanner`, `cloudBank`, `nvChainBridge`], glow: { nvRiftCrystal: { x: 0, y: 0.5, color: 14731519, r: 2.4 } }, fx: `clouds` }, nv2: { tree: [`nvCoralCrystal`], pine: [`nvCoralCrystal`], rock: [`nvCoralCrystal`], dead: [`nvMooringPost`], pillar: `nvMooringPost`, ground2: { ...vo, on: [A.SAND, A.GRASS2], clumps: [`shellClump`, `demonCrystalClump`], pools: { ...vo.pools, sand: J } }, ground: { water: `nvPlumSea`, void: `nvPlumSea`, sand: `starSand`, grass: `starSand`, grass2: `moonFrost`, stone: `moonTile`, path: `moonTile`, bridge: `moonTile` }, filter: { sand: `hue-rotate(120deg) saturate(.8) brightness(1.08)`, grass: `hue-rotate(120deg) saturate(.8) brightness(1.08)` }, decor: yo, roadside: null, scale: { nvCoralCrystal: 0.55 }, props: [`nvCoralCrystal`, `nvSunkenBell`, `nvMooringPost`, `nvLanternBoat`], glow: { nvCoralCrystal: { x: 0, y: 0.5, color: 16763104, r: 2.4 }, nvLanternBoat: { x: 0, y: 0.5, color: 16767136, r: 2.4 } }, fx: `bubbles` }, nv3: { tree: [`nvGroundRift`], pine: [`nvGroundRift`], rock: [`nvGroundRift`], dead: [`nvBedCrossbow`], pillar: `nvWarDrum`, ground2: { ...vo, clumps: [`demonCrystalClump`], pools: { ...vo.pools, water: ao } }, ground: { water: `voidSea`, void: `voidSea`, grass2: `starSand`, moss: `moonFrost`, stone: `moonTile`, path: `moonTile`, bridge: `moonTile`, sand: `voidRock` }, filter: { water: `hue-rotate(30deg) saturate(1.05) brightness(.78)`, void: `hue-rotate(30deg) saturate(1.05) brightness(.78)` }, decor: yo, roadside: null, scale: { nvGroundRift: 0.5 }, props: [`nvFortWall`, `nvWarDrum`, `nvBedCrossbow`, `nvGroundRift`], fx: `battle` }, battlefield: { tree: [`deadtree`, `tree1`], pine: [`pine2`], rock: [`boulders`], dead: [`deadtree`], ground2: { ...Ga, clumps: [`arrowsStuck`, `charTuft`, `flowerClumpA`], pools: { grass2: no, stone: to } }, ground: { grass2: `scorched`, stone: `cobble` }, rim: { grass2: [110, 76, 52] }, decor: { [A.GRASS]: { p: 0.1, keys: [`tuft`, `rubble`, `pebbles`] }, [A.GRASS2]: { p: 0.08, keys: [`rubble`, `pebbles`] } }, roadside: { p: 0.2, keys: [`rubble`, `pebbles`, `tuft`] }, props: [`giantSword`, `bannerRed`, `bannerBlue`, `tent`, `warDrum`, `catapult`, `spearRack`, `crater`, `ruinWall`, `boulders`], fx: `battle` }, village: { ...So, tree: [`tree1`, `blossom`, `tree1`, `pine2`], ground2: Ga, props: [`cottage`, `cottageRuin`, `well`, `cart`, `haystack`, `lampPost`, `gate`, `scarecrow`], decor: { [A.ASH]: { p: 0.16, keys: [`rubble`, `pebbles`, `rubble`, `leaves`] }, [A.GRASS]: { p: 0.07, keys: [`tuft`, `clover`, `wildflower`] }, [A.GRASS2]: { p: 0.12, keys: [`shrub`, `tuft`, `mushroom`, `leaves`] } }, roadside: { p: 0.12, keys: [`pebbles`, `rubble`, `tuft`] }, fx: `embers`, filter: { ash: `brightness(1.25) saturate(.35) sepia(.2)` }, rim: { ash: [104, 96, 88] }, ground: { bridge: `path` }, woodBridge: true, glow: { lampPost: { x: 0.28, y: 0.55, color: 16752704, r: 2.2 }, cottage: { x: -0.2, y: 0.32, color: 16760928, r: 2.4 }, gate: { x: 0, y: 0.62, color: 16751184, r: 2.6 }, cottageRuin: { x: 0.05, y: 0.18, color: 16742960, r: 1.4 }, incense: { x: 0, y: 0.7, color: 16760944, r: 1.4 } } } };
Y.warField = { ...Y.battlefield, tree: [`deadtree`, `stump`], pine: [`deadtree`], rock: [`rock2`, `boulders`, `rock2`], dead: [`deadtree`, `stump`], rampart: true, ground2: { on: [A.GRASS, A.GRASS2], clumps: [`dryTuft`, `arrowsStuck`, `charPlanks`], pebbles: [`pebbleGroup`], mound: `burntMound`, skirt: `burntSkirt`, fringeV: `dryTuft`, sideH: 0.6, pools: { grass: [[255, 245, 210], [190, 140, 90]], grass2: no, stone: to } }, ground: { grass: `sand`, grass2: `scorched`, stone: `cobble` }, decor: { [A.GRASS]: { p: 0.08, keys: [`rubble`, `pebbles`, `rubble`, `bones`] }, [A.GRASS2]: { p: 0.08, keys: [`rubble`, `pebbles`] } }, roadside: { p: 0.16, keys: [`rubble`, `pebbles`] } }, Y.tinhVucField = { ...Y.starriver, shore: { p: 0.18, keys: [`starLotus`, `spiritLotus`] } };
var wo = { rampartPier: { x: 0, y: 0.94, color: 12124120, r: 1.8 }, rampartTower: { x: 0, y: 0.5, color: 16767392, r: 2 }, jadeBrazier: { x: 0, y: 0.7, color: 12124120, r: 2.4 }, veinCrystal: { x: 0, y: 0.5, color: 12124120, r: 1.8 }, veinShrine: { x: 0, y: 0.35, color: 12124120, r: 2.4 }, veinHall: { x: 0, y: 0.32, color: 16769704, r: 3.2 }, veinTree: { x: 0, y: 0.6, color: 12124120, r: 2.6 }, redLanternPost: { x: 0.12, y: 0.62, color: 16756848, r: 1.8 } }, To = { tree: [`tree1`, `blossom`, `tree1`, `peachTree`], pine: [`pine1`, `pine2`] };
Y.diaMachCamp = { ...Y.plains, ...To, rampart: true, glow: wo, fx: `fireflies` }, Y.diaMachTown = { ...Y.town, ...To, rampart: true, glow: { ...Y.town.glow, ...wo } }, Y.diaMachCity = { ...Y.gate, ...To, ground: { ...Y.gate.ground, stone: `marbleFloor`, sand: `marbleFloor`, path: `path` }, rim: { stone: [196, 170, 112] }, rampart: true, glow: { ...Y.gate.glow, ...wo }, scale: { ...Y.gate.scale, peachTree: 0.7 } }, Y.dongPhu.ground2 = { ...Ga, pools: { stone: xo, path: xo, water: [[255, 255, 255], [150, 200, 180]] } };
var X = Y.dongPhu;
Y.dongPhuDao = { ...X, tree: [`blossom`, `peachTree`, `blossom`], ground: { ...X.ground, grass: `skyMoss`, grass2: `roseMoon`, water: `riftSky`, void: `riftSky` }, filter: { grass2: `saturate(.7) brightness(1.08)` }, swap: { osmanthusTree: `blossom`, bamboo: `blossom`, rockPine: `peachTree` }, scale: { ...X.scale, blossom: 1.3 }, ground2: { ...X.ground2, clumps: [`petalScatter`, `flowerClumpB`, `cloudLotusClump`], pools: { ...X.ground2.pools, grass2: [[255, 240, 245], [220, 130, 160]], water: oo } }, decor: { [A.GRASS2]: { p: 0.12, keys: [`flowers`, `wildflower`, `tuft`] }, [A.GRASS]: { p: 0.08, keys: [`flowers`, `wildflower`] } }, fx: `petals` }, Y.dongPhuTuyet = { ...X, tree: [`snowPine`, `snowPlum`], pine: [`snowPine`], rock: [`snowBoulder`], dead: [`snowPine`], ground: { ...X.ground, grass: `snowField`, grass2: `iceFloor`, moss: `snowField`, stone: `stone`, path: `snowPath`, bridge: `snowPath`, sand: `iceSheet`, water: `cloudSea`, void: `cloudSea` }, scale: { ...X.scale, snowPine: 0.8, snowPlum: 1.1, frostLantern: 0.9, iceSpire: 0.6, snowBoulder: 0.8 }, glow: { frostLantern: { x: 0, y: 0.72, color: 10475775, r: 2 } }, props: [...X.props, `snowPlum`, `snowPine`, `snowBoulder`, `frostLantern`, `iceSpire`], pondShore: void 0, swap: { gvPlot: `gvPlotSnow` }, fenceWall: `snowTerraceH`, steam: [`vfx/gvSteam1`, `vfx/gvSteam2`, `vfx/gvSteam3`], ground2: { ...Ja, on: [A.GRASS], pools: { grass2: Qa, stone: Qa, path: Qa, sand: Qa, water: [[255, 255, 250], [200, 190, 150]] } }, decor: { [A.GRASS]: { p: 0.03, keys: [`pebbles`] }, [A.GRASS2]: null, [A.SAND]: null, [A.STONE]: null, [A.PATH]: null }, fx: `snow` }, Y.dongPhuThu = { ...X, tree: [`mapleTree`, `mapleTree`, `mapleTree`, `goldBamboo`], pine: [`mapleTree`], rock: [`mapleRock`], ground: { ...X.ground, grass: `grass`, grass2: `cityStone`, moss: `skyMoss` }, filter: { grass: `saturate(.9) hue-rotate(-14deg) brightness(1.04)` }, scale: { ...X.scale, mapleTree: 1, goldBamboo: 0.9, mapleRock: 0.9 }, props: [...X.props, `mapleTree`, `mapleRock`, `goldBamboo`], ground2: { ...X.ground2, on: [A.GRASS, A.MOSS], clumps: [`mapleLeaves`, `ginkgoLeaves`, `flowerClumpA`], pools: { ...X.ground2.pools, grass2: xo } }, decor: { [A.GRASS]: { p: 0.16, keys: [`leaves`, `leaves`, `tuft`, `wildflower`] }, [A.PATH]: { p: 0.14, keys: [`leaves`] }, [A.GRASS2]: { p: 0.04, keys: [`leaves`] }, [A.MOSS]: null }, fx: `leaves` }, Y.dongPhuTinh = { ...X, tree: [`starTree`], ground: { ...X.ground, grass: `starTurf`, grass2: `heavenFloor`, moss: `skyMoss`, stone: `heavenFloor`, path: `heavenFloor`, water: `starSand`, void: `starSand` }, cliff: [`gvTinhRock1`, `gvTinhRock2`, `gvTinhRock3`, `gvTinhRock4`], skyBridge: true, ground2: { ..._o, on: [A.GRASS, A.MOSS], pools: { grass2: J, stone: J, path: J, water: $a } }, scale: { ...X.scale, starTree: 0.9, skyPine: 0.85 }, glow: { moonLantern: { x: 0, y: 0.7, color: 16771496, r: 2.2 }, starPillar: { x: 0, y: 0.92, color: 16773560, r: 1.8 } }, props: [...X.props, `starTree`, `skyPine`, `starPillar`, `moonLantern`, `starLotus`, `gvIslandRoot`], pondShore: void 0, shore: { p: 0, keys: [] }, decor: { [A.GRASS]: { p: 0.06, keys: [`wildflower`] }, [A.GRASS2]: null, [A.WATER]: null }, fx: `fireflies` }, Y.sonMon = { ...X, props: [] }, Y.sonMonSong = { ...Y.sonMon, tree: [`tree1`, `blossom`, `tree1`], woodBridge: true, decor: { ...X.decor, [A.MARSH]: null } }, Y.sonMonDao = { ...Y.sonMon, tree: [`bamboo`, `bamboo`, `tree1`], ground: { ...X.ground, water: `water` }, shore: { p: 0.08, keys: [`shellClump`] }, scale: { ...X.scale, bamboo: 0.75 } }, Y.sonMonViem = { ...Y.sonMon, tree: [`mapleTree`, `tree1`, `mapleTree`], pine: [`mapleTree`], ground: { ...X.ground, marsh: `lavaSea` }, decor: { ...X.decor, [A.MARSH]: null }, scale: { ...X.scale, mapleTree: 0.7 }, fx: `embers` }, Y.sonMonUMinh = { ...Y.sonMon, filter: { water: `hue-rotate(110deg)` }, ground2: { ...X.ground2, pools: { ...X.ground2.pools, water: $a } } }, Y.smThienCo = Y.sonMonSong, Y.smBiNgan = Y.sonMonSong, Y.smBangTam = { ...Y.dongPhuTuyet, props: [], ground: { ...Y.dongPhuTuyet.ground, marsh: `iceSheet` }, steam: void 0 }, Y.smTuLa = Y.sonMon, Y.smBatCuc = Y.sonMon;
var Eo = (e5) => Y[e5.kit ?? e5.biome] ?? So;
function Do(e5) {
  let t2 = Eo(e5), n2 = t2.ground2, r2 = /* @__PURE__ */ new Set([...t2.props ?? [], ...t2.rampart ? Wa : [], ...t2.pillar ? [t2.pillar] : [], ...t2.cliff ?? [], ...t2.fenceWall ? [t2.fenceWall] : [], ...t2.tree, ...t2.pine, ...t2.rock, ...t2.dead, ...Object.values(t2.decor ?? {}).flatMap((e6) => e6?.keys ?? []), ...t2.roadside?.keys ?? [], ...t2.shore?.keys ?? [], ...t2.pondShore?.keys ?? [], ...n2 ? [...n2.clumps, ...n2.pebbles, ...n2.also?.clumps ?? [], ...n2.also?.pebbles ?? [], n2.mound, n2.skirt, n2.fringeH, n2.fringeV, n2.bush].filter((e6) => !!e6) : []]);
  for (let n3 of e5.features) if (n3.k === `prop`) {
    r2.add(n3.key);
    let e6 = t2.swap?.[n3.key];
    e6 && r2.add(e6);
  }
  return t2.woodBridge && (r2.add(`woodBridgeV`), r2.add(`woodBridgeH`)), _t(e5) && r2.add(`bonfire`), [...r2].filter((e6) => wt(`prop/${e6}`));
}
var Oo = (e5) => {
  let t2 = Eo(e5).ground ?? {};
  return [...Object.values(t2).filter((e6) => !!e6 && wt(`ground/${e6}`)), ...[...new Set([...Fr, `void`].map((e6) => t2[e6] ?? e6))].map((e6) => `${e6}Wide`).filter((e6) => wt(`ground/${e6}`))];
};
function ko(e5, t2, n2, r2) {
  return e5 ? e5.idleTex === t2 ? r2 && (!e5.animTex || !e5.walkTex) : r2 : r2 || n2;
}
var Ao = 1024, jo = Ur > 1 && !Tt && !Ht ? kt ? 1.5 : 2 : 1, Z = jo, Mo = 2, No = 0.5 * Z, Po = { plains: `grass`, forest: `moss`, mountain: `grass2`, swamp: `mud`, village: `grass`, town: `grass`, tomb: `tomb` }, Fo = [{ m: `water` }, { m: `marsh` }, { m: `void` }, { m: `mud` }, { m: `ash` }, { m: `sand` }, { m: `grass` }, { m: `grass2` }, { m: `moss` }, { m: `path` }, { m: `tomb`, edge: 0.22 }, { m: `stone`, edge: 0.22 }, { m: `wood`, edge: 0.22 }, { m: `bridge`, edge: 0.22 }, { m: `wall`, edge: 0.5 }, { m: `tombwall`, edge: 0.5 }], Io = /* @__PURE__ */ new Set([`wall`, `tombwall`]), Lo = { ash: `brightness(1.4) saturate(0.75)` }, Ro = `brightness(0.72) saturate(0.9)`, zo = { grass: [46, 110, 52], grass2: [36, 92, 46], moss: [40, 90, 52], path: [150, 104, 60], sand: [176, 140, 84], mud: [96, 64, 44], ash: [96, 86, 120], marsh: [130, 40, 70] }, Bo = /* @__PURE__ */ new Set([`path`, `jungleEarth`]), Vo = /* @__PURE__ */ new Set([`grass`, `grass2`, `moss`]), Ho = /* @__PURE__ */ new Set([`grass`, `grass2`, `moss`, `sand`, `mud`, `ash`]), Uo = [[255, 248, 140], [44, 138, 58]], Wo = 14, Go = 9, Ko = [38, 52, 96];
function qo(e5) {
  let t2 = new Float32Array(e5.w * e5.h);
  for (let n2 = 0; n2 < e5.h; n2++) for (let r2 = 0; r2 < e5.w; r2++) {
    let i2 = 0;
    for (let t3 = -2; t3 <= 2; t3++) for (let a2 = -2; a2 <= 2; a2++) {
      let o2 = e5.tiles[Math.min(e5.h - 1, Math.max(0, n2 + t3)) * e5.w + Math.min(e5.w - 1, Math.max(0, r2 + a2))];
      (o2 === A.TREE || o2 === A.PINE) && (i2 += a2 === 0 && t3 === 0 ? 2 : 1);
    }
    t2[n2 * e5.w + r2] = Math.min(1, i2 / 8);
  }
  return t2;
}
function Jo(e5, t2) {
  let n2 = new Uint8Array(e5.w * e5.h), r2 = Qo(t2);
  for (let t3 = 0; t3 < e5.h; t3++) for (let i2 = 0; i2 < e5.w; i2++) if (!r2.some((e6) => Ae(i2, t3, e6))) for (let r3 = -1; r3 <= 1 && !n2[t3 * e5.w + i2]; r3++) for (let a2 = -1; a2 <= 1; a2++) {
    let o2 = i2 + a2, s2 = t3 + r3;
    if (o2 >= 0 && s2 >= 0 && o2 < e5.w && s2 < e5.h && e5.tiles[s2 * e5.w + o2] === A.PATH) {
      n2[t3 * e5.w + i2] = 1;
      break;
    }
  }
  return n2;
}
function Yo(e5, t2) {
  let n2 = document.createElement(`canvas`);
  n2.width = n2.height = 8;
  let r2 = n2.getContext(`2d`, { willReadFrequently: true });
  r2.imageSmoothingQuality = `high`, r2.drawImage(e5, 0, 0, 8, 8);
  let i2 = r2.getImageData(0, 0, 8, 8);
  t2 && Fi(i2.data, t2);
  let a2 = 0, o2 = 0, s2 = 0;
  for (let e6 = 0; e6 < i2.data.length; e6 += 4) a2 += i2.data[e6], o2 += i2.data[e6 + 1], s2 += i2.data[e6 + 2];
  return n2.width = n2.height = 0, [a2 / 64, o2 / 64, s2 / 64];
}
function Xo(e5, t2, n2, r2, i2, a2, o2, s2, c2) {
  let l2 = (t3, r3) => e5[(r3 * n2 + t3) * 4 + 3] >= 128, u2 = (e6) => e6 < i2 && Ho.has(Fo[e6].m), d2 = a2.map((e6) => e6 * 0.5), f2 = a2.map((e6) => e6 * 0.64), p2 = new Uint8Array(n2 * r2), m2 = false, h2 = (r3, i3, a3, o3, s3 = false) => {
    let c3 = (i3 * n2 + r3) * 4, l3 = s3 ? o3 * Math.min(1, (e5[c3 + 3] / 255 - 0.3) * 2.5) : o3;
    t2[c3 + 3] >= l3 * 255 || (t2[c3] = a3[0], t2[c3 + 1] = a3[1], t2[c3 + 2] = a3[2], t2[c3 + 3] = l3 * 255, m2 = true);
  }, g2 = (t3, r3, i3) => h2(t3, r3, Ko, i3 * Math.min(1, e5[(r3 * n2 + t3) * 4 + 3] / 255 / 0.3 + 0.25));
  for (let e6 = 0; e6 < n2; e6++) {
    let t3 = 0, a3 = false;
    l2(e6, 0) && (a3 = u2(c2(e6, -1)), t3 = a3 ? 1 : Wo);
    for (let m3 = 0; m3 < r2; m3++) {
      if (!l2(e6, m3)) {
        t3 = 0;
        let n3 = o2(e6, m3);
        a3 = u2(n3 < i2 ? n3 : c2(e6, m3 - 32));
        continue;
      }
      if (t3++, !a3 || t3 > Wo || !s2(e6, m3)) continue;
      let r3 = (t3 - 1) / Wo;
      h2(e6, m3, r3 < 0.5 ? d2 : f2, r3 < 0.85 ? 0.95 : 0.95 * (1 - (r3 - 0.85) / 0.15), true), p2[m3 * n2 + e6] = 1, t3 === 1 && (m3 >= 1 && g2(e6, m3 - 1, 0.85), m3 >= 2 && g2(e6, m3 - 2, 0.5));
    }
  }
  for (let e6 = 0; e6 < r2; e6++) for (let t3 of [1, -1]) {
    let r3 = t3 > 0 ? 0 : n2 - 1, a3 = 0, m3 = false;
    l2(r3, e6) && (a3 = Go);
    for (let _2 = r3; _2 >= 0 && _2 < n2; _2 += t3) {
      if (!l2(_2, e6)) {
        a3 = 0;
        let n3 = o2(_2, e6);
        m3 = u2(n3 < i2 ? n3 : c2(_2 - t3 * 32, e6));
        continue;
      }
      if (a3++, !m3 || a3 > Go || !s2(_2, e6) || p2[e6 * n2 + _2]) continue;
      let r4 = (a3 - 1) / Go;
      h2(_2, e6, r4 < 0.45 ? d2 : f2, r4 < 0.75 ? 0.9 : 0.9 * (1 - (r4 - 0.75) / 0.25), true), a3 === 1 && _2 - t3 >= 0 && _2 - t3 < n2 && (g2(_2 - t3, e6, 0.75), _2 - 2 * t3 >= 0 && _2 - 2 * t3 < n2 && g2(_2 - 2 * t3, e6, 0.4));
    }
  }
  for (let e6 = 0; e6 < n2; e6++) {
    let t3 = 0, a3 = false;
    for (let d3 = r2 - 1; d3 >= 0; d3--) {
      if (!l2(e6, d3)) {
        t3 = 0;
        let n3 = o2(e6, d3);
        a3 = u2(n3 < i2 ? n3 : c2(e6, d3 + 32));
        continue;
      }
      t3++, a3 && t3 <= 2 && s2(e6, d3) && !p2[d3 * n2 + e6] && h2(e6, d3, Ko, t3 === 1 ? 0.6 : 0.25);
    }
  }
  return m2;
}
var Zo = { [A.GRASS]: `grass`, [A.GRASS2]: `grass2`, [A.MOSS]: `moss`, [A.FLOWER]: `grass`, [A.PATH]: `path`, [A.SAND]: `sand`, [A.MUD]: `mud`, [A.MARSH]: `marsh`, [A.ASH]: `ash`, [A.WATER]: `water`, [A.STONE]: `stone`, [A.WOOD]: `wood`, [A.BRIDGE]: `bridge`, [A.WALL]: `wall`, [A.TOMB]: `tomb`, [A.TOMBWALL]: `tombwall`, [A.DARK]: `void`, [A.RUIN]: `ash`, [A.FENCE]: `grass` }, Qo = (e5) => e5.features.filter((e6) => e6.k === `house`), $o = (e5) => e5.features.filter((e6) => e6.k === `prop`), es = (e5) => e5 === A.WALL || e5 === A.TOMBWALL;
function ts(e5, t2, n2) {
  let r2 = (t3, n3) => t3 >= 0 && n3 >= 0 && t3 < e5.w && n3 < e5.h && es(e5.tiles[n3 * e5.w + t3]), i2 = (e6, t3) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([n3, i3]) => r2(e6 + n3, t3 + i3)).map(([n3, r3]) => [e6 + n3, t3 + r3]);
  if (!r2(t2, n2) || t2 === 0 || n2 === 0 || t2 === e5.w - 1 || n2 === e5.h - 1) return false;
  let a2 = i2(t2, n2);
  return a2.length === 0 || a2.length === 1 && i2(...a2[0]).length === 1;
}
function ns(e5, t2) {
  if (!t2.woodBridge) return [];
  let n2 = (t3, n3) => t3 < 0 || n3 < 0 || t3 >= e5.w || n3 >= e5.h ? -1 : e5.tiles[n3 * e5.w + t3], r2 = (e6, t3) => +(n2(e6, t3) === A.WATER || n2(e6, t3) === A.MARSH), i2 = new Uint8Array(e5.w * e5.h), a2 = [];
  for (let t3 = 0; t3 < i2.length; t3++) {
    if (i2[t3] || e5.tiles[t3] !== A.BRIDGE) continue;
    let o2 = { x0: e5.w, y0: e5.h, x1: -1, y1: -1, key: `woodBridgeV` }, s2 = [t3];
    for (i2[t3] = 1; s2.length; ) {
      let t4 = s2.pop(), r3 = t4 % e5.w, a3 = t4 / e5.w | 0;
      o2.x0 = Math.min(o2.x0, r3), o2.x1 = Math.max(o2.x1, r3), o2.y0 = Math.min(o2.y0, a3), o2.y1 = Math.max(o2.y1, a3);
      for (let [t5, o3] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        let c3 = (a3 + o3) * e5.w + r3 + t5;
        n2(r3 + t5, a3 + o3) === A.BRIDGE && !i2[c3] && (i2[c3] = 1, s2.push(c3));
      }
    }
    let c2 = 0, l2 = 0;
    for (let e6 = o2.y0; e6 <= o2.y1; e6++) c2 += r2(o2.x0 - 1, e6) + r2(o2.x1 + 1, e6);
    for (let e6 = o2.x0; e6 <= o2.x1; e6++) l2 += r2(e6, o2.y0 - 1) + r2(e6, o2.y1 + 1);
    c2 !== l2 && a2.push({ ...o2, key: c2 > l2 ? `woodBridgeV` : `woodBridgeH` });
  }
  return a2;
}
function rs(e5, t2, n2 = []) {
  let r2 = new Map(Fo.map((e6, t3) => [e6.m, t3])), i2 = Qo(t2), a2 = new Uint8Array(e5.w * e5.h), o2 = !!Eo(t2).rampart, s2 = !!Eo(t2).skyBridge, c2 = (e6, t3) => n2.some((n3) => Ae(e6, t3, { x: n3.x0, y: n3.y0, w: n3.x1 - n3.x0 + 1, h: n3.y1 - n3.y0 + 1 })), l2 = [], u2 = new Uint8Array(e5.w * e5.h);
  for (let n3 = 0; n3 < e5.h; n3++) for (let d2 = 0; d2 < e5.w; d2++) {
    let f2 = e5.tiles[n3 * e5.w + d2] ?? A.GRASS;
    if (f2 === A.FLOWER || f2 === A.SOLID || ts(e5, d2, n3) || o2 && es(f2)) {
      l2.push(n3 * e5.w + d2);
      continue;
    }
    let p2 = i2.find((e6) => Ae(d2, n3, e6)), m2 = p2 ? p2.ruined ? `ash` : `path` : f2 === A.ROCK && t2.biome === `mountain` ? `sand` : f2 === A.BRIDGE && (s2 || c2(d2, n3)) ? `water` : Zo[f2] ?? Po[t2.biome];
    a2[n3 * e5.w + d2] = r2.get(m2) ?? 0, u2[n3 * e5.w + d2] = 1;
  }
  for (let n3 = l2; n3.length; ) {
    let i3 = [], o3 = [];
    for (let t3 of n3) {
      let n4 = t3 % e5.w, r3 = t3 / e5.w | 0, s3 = /* @__PURE__ */ new Map(), c3 = -1, l3 = 0;
      for (let [t4, i4] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        let o4 = n4 + t4, d2 = r3 + i4;
        if (o4 < 0 || d2 < 0 || o4 >= e5.w || d2 >= e5.h || !u2[d2 * e5.w + o4]) continue;
        let f2 = a2[d2 * e5.w + o4], p2 = (s3.get(f2) ?? 0) + 1;
        s3.set(f2, p2), p2 > l3 && (l3 = p2, c3 = f2);
      }
      c3 >= 0 ? o3.push([t3, c3]) : i3.push(t3);
    }
    if (!o3.length) {
      for (let e6 of i3) a2[e6] = r2.get(Po[t2.biome]) ?? 0;
      break;
    }
    for (let [e6, t3] of o3) a2[e6] = t3, u2[e6] = 1;
    n3 = i3;
  }
  return a2;
}
var is = null;
function as() {
  if (is) return is;
  let e5 = new Float32Array(65536), t2 = (t3, n2, r2) => {
    let i2 = 256 / t3, a2 = new Float32Array(i2 * i2), o2 = r2;
    for (let e6 = 0; e6 < a2.length; e6++) o2 = o2 * 16807 % 2147483647, a2[e6] = o2 / 2147483647;
    let s2 = (e6, t4) => a2[(t4 + i2) % i2 * i2 + (e6 + i2) % i2];
    for (let r3 = 0; r3 < 256; r3++) for (let i3 = 0; i3 < 256; i3++) {
      let a3 = i3 / t3, o3 = r3 / t3, c2 = Math.floor(a3), l2 = Math.floor(o3), u2 = a3 - c2, d2 = o3 - l2, f2 = u2 * u2 * (3 - 2 * u2), p2 = d2 * d2 * (3 - 2 * d2), m2 = s2(c2, l2), h2 = s2(c2 + 1, l2), g2 = s2(c2, l2 + 1), _2 = s2(c2 + 1, l2 + 1);
      e5[r3 * 256 + i3] += n2 * (m2 + (h2 - m2) * f2 + (g2 - m2) * p2 + (m2 - h2 - g2 + _2) * f2 * p2 - 0.5);
    }
  };
  return t2(32, 0.7, 7), t2(8, 0.3, 131), is = e5;
}
var os = 24, ss = 8;
function cs(e5, t2, n2, r2, i2, a2, o2, s2 = 1, c2) {
  let l2 = new Uint8Array(c2 ? 0 : t2 * n2);
  if (!c2) for (let r3 = 0; r3 < t2 * n2; r3++) l2[r3] = e5[r3 * 4 + 3];
  let u2 = c2?.pw ?? 0, d2 = c2?.P ?? 0, f2 = c2 ? c2.src.length / 4 / u2 : 0, p2 = Math.ceil(t2 / 32), m2 = Math.ceil(n2 / 32);
  for (let h2 = 0; h2 < m2; h2++) for (let m3 = 0; m3 < p2; m3++) if (r2[(h2 + 1) * i2 + m3 + 1]) for (let r3 = h2 * 32, i3 = Math.min(n2, r3 + 32); r3 < i3; r3++) {
    let i4 = Math.min(1, r3 / os, (n2 - 1 - r3) / os), p3 = r3 / ss, h3 = p3 | 0, g2 = p3 - h3;
    for (let p4 = m3 * 32, _2 = Math.min(t2, p4 + 32); p4 < _2; p4++) {
      let m4 = c2 ? s2 : Math.min(i4, p4 / os, (t2 - 1 - p4) / os) * s2;
      if (m4 <= 0) continue;
      let _3 = p4 / ss, v2 = _3 | 0, y2 = _3 - v2, b2 = (h3 * o2 + v2) * 2, x2 = b2 + 2, S2 = b2 + o2 * 2, C2 = S2 + 2, w2 = ((a2[b2] * (1 - y2) + a2[x2] * y2) * (1 - g2) + (a2[S2] * (1 - y2) + a2[C2] * y2) * g2) * m4, ee2 = ((a2[b2 + 1] * (1 - y2) + a2[x2 + 1] * y2) * (1 - g2) + (a2[S2 + 1] * (1 - y2) + a2[C2 + 1] * y2) * g2) * m4;
      if (c2) {
        let n3 = Math.min(u2 - 1.001, Math.max(0, p4 + d2 + w2)), i5 = Math.min(f2 - 1.001, Math.max(0, r3 + d2 + ee2)), a3 = n3 | 0, o3 = i5 | 0, s3 = n3 - a3, l3 = i5 - o3, m5 = (o3 * u2 + a3) * 4 + 3, h4 = c2.src;
        e5[(r3 * t2 + p4) * 4 + 3] = (h4[m5] * (1 - s3) + h4[m5 + 4] * s3) * (1 - l3) + (h4[m5 + u2 * 4] * (1 - s3) + h4[m5 + u2 * 4 + 4] * s3) * l3;
        continue;
      }
      let te2 = Math.min(t2 - 1.001, Math.max(0, p4 + w2)), T2 = Math.min(n2 - 1.001, Math.max(0, r3 + ee2)), E2 = te2 | 0, ne2 = T2 | 0, re2 = te2 - E2, D2 = T2 - ne2, O2 = ne2 * t2 + E2;
      e5[(r3 * t2 + p4) * 4 + 3] = (l2[O2] * (1 - re2) + l2[O2 + 1] * re2) * (1 - D2) + (l2[O2 + t2] * (1 - re2) + l2[O2 + t2 + 1] * re2) * D2;
    }
  }
}
function ls(e5, t2, n2, r2, i2) {
  if (Ii) {
    e5.filter = `blur(${i2}px)`, e5.drawImage(t2, -32, -32, n2 * 32, r2 * 32), e5.filter = `none`;
    return;
  }
  let a2 = n2 * 4, o2 = r2 * 4, s2 = document.createElement(`canvas`);
  s2.width = a2, s2.height = o2;
  let c2 = s2.getContext(`2d`, { willReadFrequently: true });
  c2.imageSmoothingEnabled = true, c2.drawImage(t2, 0, 0, a2, o2);
  let l2 = c2.getImageData(0, 0, a2, o2);
  Pi(l2.data, a2, o2, i2 * 4 / 32), c2.putImageData(l2, 0, 0), e5.drawImage(s2, -32, -32, n2 * 32, r2 * 32), s2.width = s2.height = 0;
}
function us(e5, t2, n2, r2, i2, a2, o2) {
  let s2 = Ao / 32 * r2, c2 = Ao / 32 * i2, l2 = Math.min(Ao / 32, e5.w - s2), u2 = Math.min(Ao / 32, e5.h - c2), d2 = l2 * 32 + Mo, f2 = u2 * 32 + Mo, p2 = d2 * Z, m2 = f2 * Z, h2 = document.createElement(`canvas`);
  h2.width = p2, h2.height = m2;
  let g2 = h2.getContext(`2d`), _2 = document.createElement(`canvas`);
  _2.width = d2, _2.height = f2;
  let v2 = _2.getContext(`2d`, { willReadFrequently: true }), y2 = document.createElement(`canvas`);
  y2.width = p2, y2.height = m2;
  let b2 = y2.getContext(`2d`);
  g2.imageSmoothingEnabled = b2.imageSmoothingEnabled = true;
  let x2 = l2 + 2, S2 = u2 + 2, C2 = document.createElement(`canvas`);
  C2.width = x2, C2.height = S2;
  let w2 = C2.getContext(`2d`), ee2 = w2.createImageData(x2, S2), te2 = as(), T2 = (n3, r3) => t2[Math.min(e5.h - 1, Math.max(0, r3)) * e5.w + Math.min(e5.w - 1, Math.max(0, n3))], E2 = new Uint8Array(x2 * S2);
  for (let e6 = 0; e6 < S2; e6++) for (let t3 = 0; t3 < x2; t3++) E2[e6 * x2 + t3] = T2(s2 + t3 - 1, c2 + e6 - 1);
  let ne2 = Fo.findIndex((e6) => e6.m === `water`), re2 = v2.createImageData(d2, f2), D2 = re2.data, O2 = Math.ceil(d2 / 8) + 2, k2 = Math.ceil(f2 / 8) + 2, ie2 = document.createElement(`canvas`);
  ie2.width = O2, ie2.height = k2;
  let ae2 = ie2.getContext(`2d`), oe2 = ae2.createImageData(O2, k2), se2 = (e6, t3) => {
    let n3 = Math.floor(e6), r3 = Math.floor(t3), i3 = e6 - n3, a3 = t3 - r3, o3 = (r3 & 255) * 256, s3 = (r3 + 1 & 255) * 256, c3 = te2[o3 + (n3 & 255)], l3 = te2[o3 + (n3 + 1 & 255)], u3 = te2[s3 + (n3 & 255)], d3 = te2[s3 + (n3 + 1 & 255)];
    return c3 + (l3 - c3) * i3 + (u3 - c3) * a3 + (c3 - l3 - u3 + d3) * i3 * a3;
  }, ce2 = Math.ceil(d2 / ss) + 2, le2 = Math.ceil(f2 / ss) + 2, ue2 = null, de2 = () => {
    if (ue2) return ue2;
    ue2 = new Float32Array(ce2 * le2 * 2);
    for (let e6 = 0; e6 < le2; e6++) for (let t3 = 0; t3 < ce2; t3++) {
      let n3 = s2 * 32 + t3 * ss, r3 = c2 * 32 + e6 * ss, i3 = (e6 * ce2 + t3) * 2;
      ue2[i3] = Math.max(-24, Math.min(os, se2(n3 / 6 + 13, r3 / 6 + 71) * 5 * os)), ue2[i3 + 1] = Math.max(-24, Math.min(os, se2(n3 / 6 + 211, r3 / 6 + 7) * 5 * os));
    }
    return ue2;
  }, fe2 = l2 + 6, pe2 = u2 + 6, A2 = document.createElement(`canvas`), me2 = document.createElement(`canvas`), he2 = (e6) => {
    A2.width !== d2 + 128 && (A2.width = d2 + 128, A2.height = f2 + 128, me2.width = fe2, me2.height = pe2);
    let t3 = A2.getContext(`2d`, { willReadFrequently: true }), n3 = me2.getContext(`2d`), r3 = n3.createImageData(fe2, pe2), i3 = (t4, n4) => +(T2(s2 + t4 - 3, c2 + n4 - 3) >= e6);
    for (let e7 = 0; e7 < pe2; e7++) for (let t4 = 0; t4 < fe2; t4++) {
      let n4 = 0.1 * (i3(t4 - 1, e7) + i3(t4 + 1, e7) + i3(t4, e7 - 1) + i3(t4, e7 + 1));
      r3.data[(e7 * fe2 + t4) * 4 + 3] = (i3(t4, e7) ? Math.max(0.82, 0.6 + n4) : n4) * 255;
    }
    return n3.putImageData(r3, 0, 0), t3.globalCompositeOperation = `copy`, t3.imageSmoothingEnabled = true, ls(t3, me2, fe2, pe2, 13), { src: t3.getImageData(0, 0, A2.width, A2.height).data, pw: A2.width, P: 64 };
  }, ge2 = (t3, n3) => {
    let r3 = o2.shade, i3 = Math.min(e5.w - 1, Math.max(0, t3 / 32 - 0.5 + se2(t3 / 10 + 3, n3 / 10 + 9) * 4)), a3 = Math.min(e5.h - 1, Math.max(0, n3 / 32 - 0.5 + se2(t3 / 10 + 77, n3 / 10 + 41) * 4)), s3 = Math.floor(i3), c3 = Math.floor(a3), l3 = Math.min(e5.w - 1, s3 + 1), u3 = Math.min(e5.h - 1, c3 + 1), d3 = i3 - s3, f3 = a3 - c3;
    return (r3[c3 * e5.w + s3] * (1 - d3) + r3[c3 * e5.w + l3] * d3) * (1 - f3) + (r3[u3 * e5.w + s3] * (1 - d3) + r3[u3 * e5.w + l3] * d3) * f3;
  }, _e2 = (e6, t3) => {
    let n3 = o2?.pool.get(Fo[t3].m);
    for (let e7 = 0; e7 < k2; e7++) for (let r3 = 0; r3 < O2; r3++) {
      let i3 = (e7 * O2 + r3) * 4;
      if (n3) {
        let t4 = s2 * 32 + r3 * 8, a4 = c2 * 32 + e7 * 8, o3 = se2(t4 / 16 + 37, a4 / 16 + 11) * 1.5 + 0.12 - ge2(t4, a4) * 0.85 + se2(t4 / 6 + 91, a4 / 6 + 53) * 0.25, l3 = Math.min(1, Math.max(0, o3 * 0.65 + 0.5)), u3 = l3 * l3 * (3 - 2 * l3), d3 = Math.abs(2 * u3 - 1);
        for (let e8 = 0; e8 < 3; e8++) oe2.data[i3 + e8] = n3[1][e8] + (n3[0][e8] - n3[1][e8]) * u3;
        oe2.data[i3 + 3] = (0.06 + 0.18 * d3) * 255;
        continue;
      }
      let a3 = te2[(c2 * 32 / 8 + e7 + t3 * 53 & 255) * 256 + (s2 * 32 / 8 + r3 + t3 * 97 & 255)];
      oe2.data[i3] = oe2.data[i3 + 1] = oe2.data[i3 + 2] = a3 > 0 ? 255 : 0, oe2.data[i3 + 3] = Math.min(1, Math.abs(a3) * 0.3) * 255;
    }
    ae2.putImageData(oe2, 0, 0), e6.globalCompositeOperation = `source-atop`, e6.imageSmoothingEnabled = true, e6.drawImage(ie2, -4 * Z, -4 * Z, O2 * 8 * Z, k2 * 8 * Z), e6.globalCompositeOperation = `source-over`;
  }, ve2 = [...new Set(E2)].sort((e6, t3) => e6 - t3);
  ve2.forEach((t3, r3) => {
    let i3 = Fo[t3].m, l3 = o2?.organic.has(i3) ? void 0 : Fo[t3].edge, u3 = n2.get(i3);
    if (typeof u3 != `string` && u3.setTransform(new DOMMatrix([No, 0, 0, No, 0, 0])), r3 === 0) {
      g2.fillStyle = u3, g2.fillRect(0, 0, p2, m2), _e2(g2, t3);
      return;
    }
    let h3 = l3 === void 0 && !o2?.bank.get(i3), O3 = (e6, n3) => +(T2(s2 + e6 - 1, c2 + n3 - 1) >= t3);
    for (let e6 = 0; e6 < S2; e6++) for (let n3 = 0; n3 < x2; n3++) {
      let r4 = e6 * x2 + n3, i4 = 0.1 * (O3(n3 - 1, e6) + O3(n3 + 1, e6) + O3(n3, e6 - 1) + O3(n3, e6 + 1));
      ee2.data[r4 * 4 + 3] = h3 ? (O3(n3, e6) ? Math.max(0.82, 0.6 + i4) : i4) * 255 : E2[r4] >= t3 ? 255 : 0;
    }
    w2.putImageData(ee2, 0, 0);
    let k3 = (e6, n3) => T2(s2 + e6 - 1, c2 + n3 - 1) >= t3, ie3 = (e6, t4) => {
      let n3 = !k3(e6, t4);
      return k3(e6 - 1, t4) === n3 && k3(e6 + 1, t4) === n3 && k3(e6, t4 - 1) === n3 && k3(e6, t4 + 1) === n3;
    }, ae3 = new Uint8Array(x2 * S2);
    for (let e6 = 0; e6 < S2; e6++) for (let t4 = 0; t4 < x2; t4++) if (!ie3(t4, e6)) {
      for (let n3 = -1; n3 <= 1 && !ae3[e6 * x2 + t4]; n3++) for (let r4 = -1; r4 <= 1; r4++) if (k3(t4 + r4, e6 + n3) !== k3(t4, e6) && !ie3(t4 + r4, e6 + n3)) {
        ae3[e6 * x2 + t4] = 1;
        break;
      }
    }
    v2.globalCompositeOperation = `copy`, v2.imageSmoothingEnabled = true, ls(v2, C2, x2, S2, l3 === 0.5 ? 5 : o2?.bank.has(i3) ? 16 : 13);
    let oe3 = v2.getImageData(0, 0, d2, f2), le3 = oe3.data, ue3 = o2?.bank.get(i3);
    if (l3 === void 0 && !ue3) {
      let e6 = new Uint8Array((x2 + 6) * (S2 + 6)), n3 = x2 + 6;
      for (let t4 = -3; t4 < S2 + 3; t4++) for (let r5 = -3; r5 < x2 + 3; r5++) {
        let i4 = k3(r5, t4);
        e6[(t4 + 3) * n3 + r5 + 3] = +(k3(r5 - 1, t4) !== i4 || k3(r5 + 1, t4) !== i4 || k3(r5, t4 - 1) !== i4 || k3(r5, t4 + 1) !== i4);
      }
      let r4 = new Uint8Array(x2 * S2);
      for (let t4 = 1; t4 < S2 - 1; t4++) for (let i4 = 1; i4 < x2 - 1; i4++) {
        let a3 = 0;
        for (let r5 = -3; r5 <= 3 && !a3; r5++) for (let o3 = -3; o3 <= 3; o3++) if (e6[(t4 + r5 + 3) * n3 + i4 + o3 + 3]) {
          a3 = 1;
          break;
        }
        r4[t4 * x2 + i4] = a3;
      }
      cs(le3, d2, f2, r4, x2, de2(), ce2, 1, he2(t3));
    }
    let fe3 = l3 === void 0 ? void 0 : o2?.pave.get(i3);
    if (fe3) {
      let e6 = new Uint8Array(x2 * S2);
      for (let t4 = 1; t4 < S2 - 1; t4++) for (let n3 = 1; n3 < x2 - 1; n3++) {
        let r4 = false, i4 = false;
        for (let e7 = -1; e7 <= 1; e7++) for (let a3 = -1; a3 <= 1; a3++) k3(n3 + a3, t4 + e7) !== k3(n3, t4) && (r4 = true), Io.has(Fo[E2[(t4 + e7) * x2 + n3 + a3]].m) && (i4 = true);
        i4 ? ae3[t4 * x2 + n3] = 0 : e6[t4 * x2 + n3] = +r4;
      }
      cs(le3, d2, f2, e6, x2, de2(), ce2, 1 / 3);
    }
    let pe3 = (l3 === void 0 && !ue3 ? a2[i3] : void 0) ?? fe3, A3 = o2?.pool.has(i3) ? new Float32Array(x2 * S2) : null;
    if (A3) for (let e6 = 0; e6 < S2; e6++) for (let n3 = 0; n3 < x2; n3++) {
      let r4 = 1;
      for (let i4 = -1; i4 <= 1 && r4; i4++) for (let a3 = -1; a3 <= 1; a3++) {
        let l4 = T2(s2 + n3 - 1 + a3, c2 + e6 - 1 + i4);
        if (l4 < t3 && !o2.pool.has(Fo[l4].m)) {
          r4 = 0;
          break;
        }
      }
      A3[e6 * x2 + n3] = r4;
    }
    let me3 = (e6, t4) => {
      let n3 = Math.min(x2 - 1, Math.max(0, e6 / 32 + 0.5)), r4 = Math.min(S2 - 1, Math.max(0, t4 / 32 + 0.5)), i4 = n3 | 0, a3 = r4 | 0, o3 = Math.min(x2 - 1, i4 + 1), s3 = Math.min(S2 - 1, a3 + 1), c3 = n3 - i4, l4 = r4 - a3;
      return (A3[a3 * x2 + i4] * (1 - c3) + A3[a3 * x2 + o3] * c3) * (1 - l4) + (A3[s3 * x2 + i4] * (1 - c3) + A3[s3 * x2 + o3] * c3) * l4;
    }, ge3 = r3 === 1 && ve2[0] === ne2, j2 = false;
    for (let e6 = 0; e6 < f2; e6++) {
      let t4 = (e6 / 32 | 0) + 1, n3 = c2 * 32 + e6 & 255;
      for (let r4 = 0; r4 < d2; r4++) {
        let i4 = (e6 * d2 + r4) * 4 + 3, a3 = le3[i4] / 255;
        if (a3 === 0 || a3 === 1) continue;
        let o3 = te2[n3 * 256 + (s2 * 32 + r4 & 255)], u4 = l3 === void 0 ? ue3 ? a3 + o3 * 0.3 : a3 + o3 * 0.3 + se2((s2 * 32 + r4) / 6 + 101, (c2 * 32 + e6) / 6 + 57) * 0.9 : a3 + 0.5 - l3, f3 = A3 ? me3(r4, e6) : 0;
        le3[i4] = Math.min(1, Math.max(0, (u4 - 0.5) / (l3 === void 0 ? ue3 ? 0.2 : 0.14 + 0.28 * f3 : 0.04) + 0.5)) * 255;
        let p3 = t4 * x2 + (r4 / 32 | 0) + 1;
        if (pe3 && u4 >= 0.47 && ae3[p3] && f3 < 1) {
          let e7 = Math.min(1, Math.max(0, (0.66 - u4) / 0.16)) * Math.min(1, (u4 - 0.47) / 0.05) * (A3 ? 0.4 * (1 - f3) : fe3 ? 0.6 : 0.5);
          D2[i4 - 3] = pe3[0], D2[i4 - 2] = pe3[1], D2[i4 - 1] = pe3[2], D2[i4] = e7 * 255, j2 = true;
        } else if (ge3 && u4 < 0.46) {
          let e7 = Math.min(1, Math.max(0, (u4 - 0.33) / 0.06)) * Math.min(1, Math.max(0, (0.46 - u4) / 0.04)) * 0.6;
          D2[i4 - 3] = 234, D2[i4 - 2] = 252, D2[i4 - 1] = 255, D2[i4] = e7 * 255, j2 = true;
        }
      }
    }
    ue3 && (j2 = Xo(le3, D2, d2, f2, t3, ue3, (e6, t4) => E2[((t4 / 32 | 0) + 1) * x2 + (e6 / 32 | 0) + 1], (t4, n3) => o2.sunk[Math.min(e5.h - 1, c2 + (n3 / 32 | 0)) * e5.w + Math.min(e5.w - 1, s2 + (t4 / 32 | 0))] === 1, (e6, t4) => T2(s2 + Math.floor(e6 / 32), c2 + Math.floor(t4 / 32))) || j2), v2.putImageData(oe3, 0, 0), b2.globalCompositeOperation = `copy`, b2.drawImage(_2, 0, 0, p2, m2), b2.globalCompositeOperation = `source-in`, b2.fillStyle = u3, b2.fillRect(0, 0, p2, m2), _e2(b2, t3), g2.drawImage(y2, 0, 0), j2 && (v2.putImageData(re2, 0, 0), g2.drawImage(_2, 0, 0, p2, m2), D2.fill(0));
  }), g2.setTransform(Z, 0, 0, Z, 0, 0);
  for (let e6 = 0; e6 < u2; e6++) for (let t3 = 0; t3 < l2; t3++) {
    let r3 = Fo[E2[(e6 + 1) * x2 + t3 + 1]].m, i3 = Fo[E2[(e6 + 2) * x2 + t3 + 1]].m;
    if (!Io.has(r3) || Io.has(i3)) continue;
    let a3 = t3 * 32, o3 = e6 * 32, s3 = o3 + 9.6, c3 = n2.get(`${r3}:face`);
    c3 && (typeof c3 != `string` && c3.setTransform(new DOMMatrix([No / Z, 0, 0, No / Z, 0, 0])), g2.fillStyle = c3, g2.fillRect(a3, s3, 32, o3 + 32 - s3)), g2.fillStyle = `rgba(255, 255, 255, 0.22)`, g2.fillRect(a3, s3 - 2, 32, 2);
    let l3 = g2.createLinearGradient(0, o3 + 32, 0, o3 + 32 + 12);
    l3.addColorStop(0, `rgba(8, 10, 24, 0.42)`), l3.addColorStop(1, `rgba(8, 10, 24, 0)`), g2.fillStyle = l3, g2.fillRect(a3, o3 + 32, 32, 12);
  }
  g2.setTransform(1, 0, 0, 1, 0, 0);
  for (let e6 of [_2, y2, C2, ie2, A2, me2]) e6.width = e6.height = 0;
  return h2;
}
var ds = (e5, t2, n2, r2) => fs(e5, t2, n2, r2).done();
function fs(e5, t2, n2, r2 = 1 / 0) {
  let i2 = ns(t2, Eo(n2)).filter((t3) => e5.textures.exists(`prop/${t3.key}`)), a2 = rs(t2, n2, i2), o2 = /* @__PURE__ */ new Map(), s2 = document.createElement(`canvas`).getContext(`2d`), c2 = Eo(n2), l2 = [], u2 = c2.bank ?? (c2.ground2 && Bo.has(c2.ground?.path ?? `path`) ? [`path`] : []), d2 = /* @__PURE__ */ new Map(), f2 = c2.ground2 ? c2.ground2.pave ?? [`stone`] : [], p2 = /* @__PURE__ */ new Map(), m2 = {}, h2 = [];
  for (let { m: t3 } of Fo) {
    if (t3 === `void` && !c2.ground?.void) {
      o2.set(t3, `#5c5a8c`);
      continue;
    }
    let n3 = c2.ground?.[t3] ?? t3, r3 = `ground/${n3}Wide`, i3 = e5.textures.exists(r3) ? r3 : `ground/${n3}`;
    i3 === r3 && h2.push(r3);
    let a3 = e5.textures.exists(i3) ? e5.textures.get(i3).getSourceImage() : null, g3 = c2.filter?.[t3] ?? Lo[t3], _3 = (e6) => {
      let t4 = document.createElement(`canvas`);
      t4.width = a3.width, t4.height = a3.height, l2.push(t4);
      let n4 = t4.getContext(`2d`, { willReadFrequently: !Ii });
      if (Ii) n4.filter = e6, n4.drawImage(a3, 0, 0);
      else {
        n4.drawImage(a3, 0, 0);
        let r4 = n4.getImageData(0, 0, t4.width, t4.height);
        Fi(r4.data, e6), n4.putImageData(r4, 0, 0);
      }
      return s2.createPattern(t4, `repeat`);
    };
    o2.set(t3, a3 ? g3 ? _3(g3) : s2.createPattern(a3, `repeat`) : `#4a8a3c`), a3 && Io.has(t3) && o2.set(`${t3}:face`, _3(g3 ? `${g3} ${Ro}` : Ro)), a3 && u2.includes(t3) && d2.set(t3, Yo(a3, g3)), a3 && f2.includes(t3) && p2.set(t3, Yo(a3, g3).map((e6) => e6 * 0.6)), a3 && c2.ground?.[t3] && !c2.rim?.[t3] && zo[t3] && (m2[t3] = Yo(a3, g3).map((e6) => e6 * 0.62));
  }
  let g2 = document.createElement(`canvas`);
  g2.width = t2.w * 8, g2.height = t2.h * 8;
  let _2 = g2.getContext(`2d`);
  _2.imageSmoothingQuality = `high`;
  let v2 = [], y2 = c2.ground2 ? { bank: d2, shade: qo(t2), sunk: Jo(t2, n2), pave: p2, pool: new Map([...[...Vo].map((e6) => [e6, c2.ground2.tint ?? Uo]), ...Object.entries(c2.ground2.pools ?? {}).filter((e6) => !!e6[1])]), organic: new Set(c2.ground2.organic ?? []) } : void 0;
  if (y2) for (let { m: e6 } of Fo) {
    if (y2.pool.has(e6)) continue;
    let t3 = c2.ground?.[e6] ?? e6, n3 = [...y2.pool.keys()].find((e7) => (c2.ground?.[e7] ?? e7) === t3);
    n3 && y2.pool.set(e6, y2.pool.get(n3));
  }
  let b2 = [];
  for (let e6 = 0; e6 * Ao < t2.h * 32; e6++) for (let n3 = 0; n3 * Ao < t2.w * 32; n3++) b2.push([n3, e6]);
  let x2 = 0, S2 = Dt(r2, b2.length, jo, jt.touch), C2 = () => {
    if (x2 >= b2.length) return 0;
    Z = S2, No = 0.5 * S2;
    let [r3, i3] = b2[x2++], s3 = us(t2, a2, o2, r3, i3, { ...zo, ...m2, ...c2.rim }, y2), l3 = `ground:${n2.id}:${r3}:${i3}`;
    e5.textures.exists(l3) && e5.textures.remove(l3), e5.textures.addImage(l3, s3), v2.push([l3, s3]), e5.add.image(r3 * Ao, i3 * Ao, l3).setOrigin(0).setScale(1 / Z).setDepth(-100);
    let u3 = i3 * Ao, d3 = u3 + s3.height / Z, f3 = t2.h * 32;
    return u3 < Ao / 2 && e5.add.image(r3 * Ao, -d3, l3).setOrigin(0).setScale(1 / Z).setFlipY(true).setDepth(-100), d3 > f3 - Ao / 2 && e5.add.image(r3 * Ao, 2 * f3 - d3, l3).setOrigin(0).setScale(1 / Z).setFlipY(true).setDepth(-100), _2.drawImage(s3, r3 * Ao / 32 * 8, i3 * Ao / 32 * 8, s3.width / Z / 32 * 8, s3.height / Z / 32 * 8), e5.game.renderer.type === q.WEBGL && (s3.width = s3.height = 0), b2.length - x2;
  }, w2 = () => {
    for (let [t3, n3] of v2.splice(0)) e5.textures.exists(t3) && e5.textures.remove(t3), n3.width = n3.height = 0;
  }, ee2 = () => {
    for (let e6 of l2) e6.width = e6.height = 0;
    for (let t3 of h2) e5.textures.exists(t3) && e5.textures.remove(t3);
  };
  return { total: b2.length, step: C2, done: () => {
    for (; C2(); ) ;
    ee2();
    let r3 = e5.children.length, o3 = hs(e5, t2, n2, a2, i2);
    return ms(_2, e5.children.list.slice(r3), 8 / 32), { thumb: g2, occluders: o3, dispose: w2 };
  }, abort: () => {
    x2 = b2.length, w2(), ee2();
  } };
}
function Q(e5, t2, n2) {
  let r2 = e5 * 374761393 + t2 * 668265263 + n2 * 2246822519 | 0;
  return r2 = Math.imul(r2 ^ r2 >>> 13, 1274126177), ((r2 ^ r2 >>> 16) >>> 0) / 4294967296;
}
var ps = (e5, t2) => e5[Math.floor(t2 * e5.length) % e5.length];
function ms(e5, t2, n2) {
  let r2 = t2.filter((e6) => e6 instanceof q.GameObjects.Image && e6.blendMode === q.BlendModes.NORMAL && e6.visible).sort((e6, t3) => e6.depth - t3.depth);
  for (let t3 of r2) {
    let r3 = t3.frame, i2 = t3.texture.getSourceImage(), a2 = t3.displayWidth * n2, o2 = t3.displayHeight * n2;
    a2 < 0.5 || o2 < 0.5 || (e5.save(), e5.globalAlpha = t3.alpha, e5.translate(t3.x * n2, t3.y * n2), t3.rotation && e5.rotate(t3.rotation), t3.flipX && e5.scale(-1, 1), e5.drawImage(i2, r3.cutX, r3.cutY, r3.cutWidth, r3.cutHeight, -t3.originX * a2, -t3.originY * o2, a2, o2), e5.restore());
  }
}
function hs(e5, t2, n2, r2, i2 = []) {
  let a2 = [], o2 = (e6, n3) => Fo[r2[n3 * t2.w + e6]]?.edge === void 0, s2 = (e6, n3) => e6 < 0 || n3 < 0 || e6 >= t2.w || n3 >= t2.h ? -1 : t2.tiles[n3 * t2.w + e6], c2 = (e6) => e6 === A.TREE || e6 === A.PINE || e6 === A.DEADTREE || e6 === A.ROCK, l2 = Qo(n2), u2 = $o(n2), d2 = Eo(n2), f2 = (e6, t3) => l2.some((n3) => Ae(e6, t3, n3)) || u2.some((n3) => Ae(e6, t3, n3)), p2 = (t3, n3, r3, i3 = {}) => {
    if (!e5.textures.exists(`prop/${t3}`)) return;
    let o3 = (i3.scale ?? 1) / 4, s3 = e5.add.image(n3, r3, `prop/${t3}`).setOrigin(0.5, 0.96).setScale(o3).setFlipX(!!i3.flip).setDepth(i3.depth ?? r3);
    s3.depth >= 0 && s3.displayHeight > 51.2 && a2.push(s3), i3.shadow && s3.setData(`shadow`, e5.add.image(n3, r3 - 2, `p:shadow`).setScale(i3.shadow * s3.displayWidth / 32, i3.shadow * s3.displayWidth / 80).setDepth(-50).setAlpha(0.9));
  }, m2 = (e6, t3) => es(s2(e6, t3)), h2 = (e6, t3) => {
    if (!m2(e6, t3)) return null;
    let n3 = m2(e6 - 1, t3), r3 = m2(e6 + 1, t3), i3 = m2(e6, t3 - 1), a3 = m2(e6, t3 + 1);
    return (n3 || r3) && (i3 || a3) ? `corner` : +n3 + +r3 + +i3 + +a3 <= 1 ? `end` : n3 || r3 ? `h` : `v`;
  }, g2 = (t3) => e5.textures.get(`prop/${t3}`).getSourceImage(), _2 = (t3, n3, r3, i3, o3, s3, c3, l3) => {
    if (!e5.textures.exists(`prop/${t3}`)) return;
    let u3 = e5.add.image(n3, r3, `prop/${t3}`).setOrigin(s3, c3).setScale(i3, o3).setDepth(l3);
    u3.displayHeight > 51.2 && a2.push(u3);
  }, v2 = (e6, t3, n3, r3, i3) => {
    let a3 = 0;
    for (; h2(e6 - (a3 + 1) * n3, t3 - (a3 + 1) * r3) === i3; ) a3++;
    let o3 = 0;
    for (; h2(e6 + (o3 + 1) * n3, t3 + (o3 + 1) * r3) === i3; ) o3++;
    return { i: a3, len: a3 + o3 + 1 };
  }, y2 = (e6, t3) => {
    let n3 = h2(e6, t3), r3 = (t3 + 1) * 32;
    if (n3 === `corner` || n3 === `end`) {
      let t4 = n3 === `corner` ? `rampartTower` : `rampartPier`, i4 = (n3 === `corner` ? 3 : 1.45) * 32 / g2(t4).width;
      return _2(t4, (e6 + 0.5) * 32, r3 + 3, i4, i4, 0.5, 1, r3 + (n3 === `corner` ? 2 : 1));
    }
    if (n3 === `h`) {
      let n4 = g2(`rampartH`), i4 = 64 / n4.height, a4 = Math.max(1, Math.round(n4.width * i4 / 32)), { i: o4, len: s4 } = v2(e6, t3, 1, 0, `h`);
      if (o4 % a4) return;
      let c4 = o4 + a4 > s4 && s4 > a4, l4 = c4 ? e6 - (o4 + a4 - s4) : e6, u4 = o4 / a4;
      _2(u4 % 3 == 1 && !c4 ? `rampartHBanner` : `rampartH`, l4 * 32, r3 + 2, a4 * 32 / n4.width, i4, 0, 1, c4 ? r3 - 1 : r3);
      return;
    }
    let i3 = g2(`rampartV`), a3 = 43.2 / i3.width, o3 = Math.max(1, Math.round(i3.height * a3 / 32)), { i: s3, len: c3 } = v2(e6, t3, 0, 1, `v`);
    if (s3 % o3) return;
    let l3 = s3 + o3 > c3 && c3 > o3, u3 = l3 ? t3 - (s3 + o3 - c3) : t3;
    _2(`rampartV`, (e6 + 0.5) * 32, (u3 + o3 - 1.2) * 32, a3, o3 * 32 / i3.height, 0.5, 1, (t3 - s3) * 32 - (l3 ? 2 : 1));
  }, b2 = gs(t2, (e6, t3) => {
    let n3 = s2(e6, t3);
    return (n3 === A.TREE || n3 === A.PINE) && !f2(e6, t3);
  }), x2 = (e6, n3) => {
    let r3 = n3 * t2.w + e6;
    return !!d2.ground2?.bush && b2.n8[r3] <= 3 && !!b2.line[r3] && Q(e6, n3, 63) < 0.3;
  }, S2 = new Int8Array(t2.w * t2.h), C2 = (e6, n3) => {
    let r3 = s2(e6, n3), i3 = n3 * t2.w + e6;
    return r3 !== A.TREE && r3 !== A.PINE || f2(e6, n3) ? false : (S2[i3] || (S2[i3] = w2(e6, n3) && !x2(e6, n3) ? 1 : 2), S2[i3] === 1);
  }, w2 = (e6, t3) => {
    if (!C2(e6, t3 + 1)) return true;
    let n3 = !c2(s2(e6 - 1, t3)) || !c2(s2(e6 + 1, t3)) || !c2(s2(e6, t3 - 1));
    return Q(e6, t3, 1) < (n3 ? 0.3 : 0.15);
  };
  for (let r3 = 0; r3 < t2.h; r3++) for (let i3 = 0; i3 < t2.w; i3++) {
    let a3 = s2(i3, r3);
    if (f2(i3, r3)) continue;
    let l3 = Q(i3, r3, 1), u3 = Q(i3, r3, 2), m3 = Q(i3, r3, 3), h3 = !c2(s2(i3 - 1, r3)) || !c2(s2(i3 + 1, r3)) || !c2(s2(i3, r3 - 1)) || !c2(s2(i3, r3 + 1)), g3 = (i3 + 0.5 + (u3 - 0.5) * 0.35) * 32, _3 = (r3 + 0.92) * 32, v3 = m3 < 0.5, x3 = 0.86 + u3 * 0.26, S3 = (e6, t3 = 1, n3 = 0.7) => {
      let r4 = ps(e6, m3);
      p2(r4, g3, _3, { scale: x3 * t3 * (d2.scale?.[r4] ?? 1), shadow: n3 });
    }, C3 = (e6, n3) => {
      let a4 = r3 * t2.w + i3, o3 = b2.n8[a4], s3 = b2.id[a4], c3 = ps(e6, b2.size[s3] > 40 ? Math.min(0.999, Math.max(0, (ye(i3, r3, 6, 61) - 0.5) * 2.4 + 0.5)) : Q(s3, 0, 61)), l4 = e6.length > 1 && Q(i3, r3, 62) < 0.25 ? ps(e6, m3) : c3, f3 = (i3 + 0.5 + (u3 - 0.5) * 0.55) * 32, h4 = (r3 + 0.92 + (Q(i3, r3, 64) - 0.5) * 0.36) * 32, g4 = d2.ground2?.bush;
      if (g4 && o3 <= 3 && b2.line[a4] && Q(i3, r3, 63) < 0.3) {
        p2(g4, f3, h4, { scale: 0.9 + u3 * 0.25, shadow: 0.5 });
        return;
      }
      let _4 = o3 >= 6 ? 1.1 + u3 * 0.14 : o3 <= 2 ? 0.84 + u3 * 0.12 : 0.94 + u3 * 0.16;
      p2(l4, f3, h4, { scale: _4 * (d2.scale?.[l4] ?? 1), shadow: n3 });
    };
    switch (a3) {
      case A.TREE:
        w2(i3, r3) && C3(d2.tree, 0.7);
        break;
      case A.PINE:
        w2(i3, r3) && C3(d2.pine, 0.6);
        break;
      case A.DEADTREE: {
        if (i3 > 0 && r3 > 0 && i3 < t2.w - 1 && r3 < t2.h - 1) {
          S3(d2.dead, 1, 0.6);
          break;
        }
        let e6 = ps(ye(i3, r3, 4, 91) > 0.5 ? d2.tree : d2.dead, m3);
        p2(e6, (i3 + 0.5 + (u3 - 0.5) * 0.6) * 32, (r3 + 0.92 + (Q(i3, r3, 65) - 0.5) * 0.4) * 32, { scale: (0.78 + ye(i3, r3, 3, 92) * 0.5) * (d2.scale?.[e6] ?? 1), shadow: 0.6 });
        break;
      }
      case A.ROCK:
        (h3 || l3 < 0.3) && S3(d2.rock, 1.1, 0.8);
        break;
      case A.WALL:
      case A.TOMBWALL: {
        if (d2.rampart) {
          y2(i3, r3);
          break;
        }
        let n3 = d2.pillar ?? d2.rock[0];
        if (!ts(t2, i3, r3) || !e5.textures.exists(`prop/${n3}`)) break;
        p2(n3, (i3 + 0.5) * 32, _3, { scale: 166.4 / e5.textures.get(`prop/${n3}`).getSourceImage().width, shadow: 0.7 });
        break;
      }
      case A.FENCE: {
        if (d2.fenceWall) break;
        let t3 = (e6, t4) => s2(i3 + e6, r3 + t4) === A.FENCE, n3 = t3(-1, 0) || t3(1, 0), a4 = t3(0, -1) || t3(0, 1);
        if (!e5.textures.exists(`prop/fenceH`) || !e5.textures.exists(`prop/fenceEnd`)) break;
        let o3 = e5.textures.get(`prop/fenceH`).getSourceImage(), c3 = e5.textures.get(`prop/fenceEnd`).getSourceImage().width / 2, l4 = 32 / (o3.width - c3), u4 = (i3 + 0.5) * 32, f3 = (t4, n4 = 0.5) => e5.add.image(u4, _3, `prop/${t4}`).setOrigin(n4, 0.96).setScale(l4).setDepth(_3);
        t3(1, 0) && f3(`fenceH`, c3 / o3.width), t3(0, -1) && f3(`fenceV`), n3 && a4 ? f3(`fenceCorner`) : !t3(1, 0) && !t3(0, -1) && f3(`fenceEnd`);
        break;
      }
      case A.FLOWER:
        o2(i3, r3) && (!d2.ground2 || l3 < 0.35) && p2(`flowers`, (i3 + 0.15 + u3 * 0.7) * 32, (r3 + 0.35 + l3 * 0.55) * 32, { scale: x3, flip: v3, depth: -40 });
        break;
      case A.MUD:
        l3 < 0.05 && (s2(i3 + 1, r3) === A.MARSH || s2(i3 - 1, r3) === A.MARSH || s2(i3, r3 - 1) === A.MARSH) && p2(`reeds`, g3, _3, { scale: x3, flip: v3 });
        break;
      case A.GRASS:
        n2.biome === `town` && l3 < 0.012 && p2(`bush`, g3, _3, { scale: x3, shadow: 0.6 });
    }
  }
  if (d2.cliff?.length) {
    let n3 = (e6, t3) => {
      let n4 = s2(e6, t3);
      return n4 === A.WATER || n4 === A.BRIDGE;
    }, r3 = d2.cliff.length - 1, i3 = /* @__PURE__ */ new Set();
    for (let a3 = 0; a3 < t2.h - 1; a3++) for (let o3 = 0; o3 < t2.w; o3++) {
      if (n3(o3, a3) || a3 === 0 || o3 === 0 || o3 === t2.w - 1 || !n3(o3, a3 + 1)) continue;
      let s3 = 1;
      for (; s3 < 6 && n3(o3, a3 + 1 + s3); ) s3++;
      let c3 = Q(o3, a3, 21), l3 = Math.min(r3, s3 >= 5 ? c3 < 0.25 ? 3 : c3 < 0.55 ? 2 : 1 : s3 >= 3 ? +(c3 < 0.4) : 0);
      l3 === r3 && r3 > 0 && [-1, 0, 1].some((e6) => i3.has((a3 + e6) * t2.w + o3 - 1) || i3.has((a3 + e6) * t2.w + o3 + 1)) && l3--, l3 === r3 && i3.add(a3 * t2.w + o3);
      let u3 = d2.cliff[l3];
      if (!e5.textures.exists(`prop/${u3}`)) continue;
      let f3 = g2(u3), p3 = 54.4 / f3.width * (0.92 + Q(o3, a3, 24) * 0.16), m3 = Math.round(f3.height * 0.03);
      e5.add.image((o3 + 0.5) * 32, (a3 + 1) * 32 - 7 + (Q(o3, a3, 25) - 0.5) * 5, `prop/${u3}`).setOrigin(0.5, 0).setScale(p3).setCrop(0, m3, f3.width, f3.height - m3).setFlipX(Q(o3, a3, 22) < 0.5).setDepth(-34 + a3 * 0.01 + Q(o3, a3, 23) * 1e-3);
    }
  }
  if (d2.fenceWall && e5.textures.exists(`prop/${d2.fenceWall}`)) {
    let n3 = `prop/${d2.fenceWall}`, r3 = g2(d2.fenceWall), i3 = 44.8 / r3.height, a3 = r3.width * i3, o3 = Math.round(r3.width * 0.21), c3 = e5.textures.get(n3);
    c3.has(`pier`) || c3.add(`pier`, 0, 0, 0, o3, r3.height);
    for (let c4 = 0; c4 < t2.h; c4++) for (let l3 = 0; l3 < t2.w; l3++) {
      if (s2(l3, c4) !== A.FENCE || s2(l3 - 1, c4) === A.FENCE) continue;
      let t3 = 1;
      for (; s2(l3 + t3, c4) === A.FENCE; ) t3++;
      let u3 = (c4 + 1) * 32 + 4, d3 = (l3 + t3) * 32, f3 = 0;
      for (let t4 = l3 * 32; t4 < d3 - 4; t4 += a3 - o3 * i3 * 0.4, f3++) {
        let o4 = e5.add.image(t4, u3, n3, `__BASE`).setOrigin(0, 1).setScale(i3).setDepth(u3 + f3 * 0.01);
        t4 + a3 > d3 && o4.setCrop(0, 0, (d3 - t4) / i3, r3.height);
      }
      e5.add.image(d3 + o3 * i3 * 0.3, u3, n3, `pier`).setOrigin(1, 1).setScale(i3).setFlipX(true).setDepth(u3 + f3 * 0.01);
    }
  }
  let ee2 = { [A.GRASS]: { p: 0.15, keys: [`tuft`, `tuft`, `wildflower`, `clover`, `pebbles`, `shrub`] }, [A.GRASS2]: { p: 0.16, keys: [`tuft`, `clover`, `wildflower`, `shrub`] }, [A.MOSS]: { p: 0.14, keys: [`mushroom`, `leaves`, `tuft`, `clover`] }, [A.PATH]: { p: 0.07, keys: [`pebbles`, `pebbles`, `rubble`, `leaves`] }, [A.SAND]: { p: 0.06, keys: [`pebbles`, `rubble`] }, [A.ASH]: { p: 0.06, keys: [`rubble`, `pebbles`] }, [A.MUD]: { p: 0.05, keys: [`pebbles`, `leaves`] }, [A.WATER]: { p: 0.05, keys: [`lilypad`] }, ...d2.decor }, te2 = /* @__PURE__ */ new Set([A.PATH, A.SAND]), T2 = /* @__PURE__ */ new Set([A.GRASS, A.GRASS2, A.MOSS]), E2 = /* @__PURE__ */ new Set([A.GRASS, A.GRASS2, A.MOSS, A.SAND, A.ASH, A.MUD]), ne2 = d2.roadside === void 0 ? { p: 0.34, keys: [`tuft`, `wildflower`, `tuft`, `pebbles`, `clover`] } : d2.roadside, re2 = /* @__PURE__ */ new Set([...d2.ground2?.on ?? T2, ...d2.ground2?.also?.on ?? []]);
  for (let e6 = 1; e6 < t2.h - 1; e6++) for (let n3 = 1; n3 < t2.w - 1; n3++) {
    let t3 = s2(n3, e6), r3 = [s2(n3 + 1, e6), s2(n3 - 1, e6), s2(n3, e6 + 1), s2(n3, e6 - 1)], i3 = T2.has(t3) && r3.some((e7) => te2.has(e7)), a3 = d2.shore && E2.has(t3) && r3.some((e7) => e7 === A.WATER || e7 === A.DARK), o3 = !a3 && d2.pondShore && t3 === A.MARSH && r3.some((e7) => E2.has(e7)), c3 = a3 ? d2.shore : o3 ? d2.pondShore : i3 && ne2 ? ne2 : ee2[t3], l3 = d2.ground2 && !a3 && !o3 && (i3 || re2.has(t3) || te2.has(t3)) ? 0.3 : 1;
    if (!c3 || Q(n3, e6, 9) >= c3.p * l3 * (0.3 + 1.4 * ye(n3, e6, 5, 977)) || f2(n3, e6) || s2(n3, e6) === A.WATER && ![s2(n3 + 1, e6), s2(n3 - 1, e6), s2(n3, e6 + 1), s2(n3, e6 - 1)].some((e7) => e7 !== A.WATER)) continue;
    let u3 = ps(c3.keys, Q(n3, e6, 10)), m3 = (n3 + 0.2 + Q(n3, e6, 11) * 0.6) * 32, h3 = (e6 + 0.3 + Q(n3, e6, 12) * 0.6) * 32, g3 = !(d2.stand ?? [`shrub`, `mushroom`]).includes(u3);
    p2(u3, m3, h3, { scale: (0.85 + Q(n3, e6, 13) * 0.3) * (d2.scale?.[u3] ?? 1), flip: g3 && Q(n3, e6, 14) < 0.5, depth: g3 ? -40 : h3, shadow: g3 ? 0 : 0.5 });
  }
  d2.ground2 && _s(e5, t2, d2, d2.ground2, { tile: s2, taken: f2, soft: o2, put: p2, green: T2, road: te2 });
  for (let t3 of i2) {
    let n3 = e5.textures.get(`prop/${t3.key}`).getSourceImage(), r3 = t3.key === `woodBridgeV`, i3 = t3.x1 - t3.x0 + 1, a3 = t3.y1 - t3.y0 + 1, o3 = r3 ? [a3, n3.height] : [i3, n3.width], s3 = r3 ? [i3, n3.width] : [a3, n3.height], c3 = Math.max((o3[0] + 1.6) * 32 / o3[1], s3[0] * 32 * 0.9 / s3[1]), l3 = (t3.x0 + t3.x1 + 1) / 2 * 32, u3 = (t3.y0 + t3.y1 + 1) / 2 * 32;
    if (e5.add.image(l3 + 3, u3 + 7, `prop/${t3.key}`).setScale(c3).setTint(1585224).setAlpha(0.28).setDepth(-31), e5.add.image(l3, u3, `prop/${t3.key}`).setScale(c3).setDepth(-30), !r3 || !e5.textures.exists(`prop/fenceH`)) continue;
    let d3 = e5.textures.get(`prop/fenceH`).getSourceImage(), f3 = n3.width * c3, p3 = n3.height * c3, m3 = f3 * 0.095 / 51, h3 = (d3.width - 40) * m3, g3 = u3 - p3 * 0.344 - 7, _3 = f3 * 0.32;
    e5.add.image(l3 - _3 - h3, g3, `prop/fenceH`).setOrigin(40 / d3.width, 0.96).setScale(m3).setDepth(g3), e5.add.image(l3 + _3 + h3, g3, `prop/fenceH`).setOrigin(1 - 40 / d3.width, 0.96).setScale(m3).setFlipX(true).setDepth(g3);
  }
  for (let t3 of u2) {
    let n3 = d2.swap?.[t3.key], r3 = n3 && e5.textures.exists(`prop/${n3}`) ? n3 : t3.key, i3 = (t3.s ?? 1) * (r3 === t3.key ? 1 : d2.scale?.[r3] ?? 1);
    if (!e5.textures.exists(`prop/${r3}`)) continue;
    let o3 = (t3.x + t3.w / 2) * 32;
    if (t3.flat) {
      e5.add.image(o3, (t3.y + t3.h / 2) * 32, `prop/${r3}`).setScale(i3 / 4).setFlipX(!!t3.flip).setAngle(t3.rot ?? 0).setDepth(-30);
      continue;
    }
    let s3 = (t3.y + t3.h) * 32, c3 = e5.add.image(o3, s3, `prop/${r3}`).setOrigin(0.5, 0.94).setScale(i3 / 4).setFlipX(!!t3.flip).setDepth(s3);
    e5.add.image(o3, s3 - 3, `p:shadow`).setScale(c3.displayWidth / 34, c3.displayWidth / 90).setDepth(-50).setAlpha(0.8), c3.displayHeight > 51.2 && a2.push(c3);
    let l3 = d2.glow?.[r3];
    if (l3) {
      let n4 = e5.add.image(o3 + l3.x * (t3.flip ? -1 : 1) * c3.displayWidth, s3 - l3.y * c3.displayHeight, `p:fog`).setTint(l3.color).setBlendMode(q.BlendModes.ADD).setScale(l3.r * 32 / 64).setAlpha(0.32).setDepth(1e7 + 1);
      e5.tweens.add({ targets: n4, alpha: 0.2, scale: n4.scale * 0.92, duration: 900 + Q(t3.x, t3.y, 7) * 900, yoyo: true, repeat: -1, ease: `Sine.easeInOut` });
    }
  }
  for (let t3 of l2) {
    let n3 = Q(t3.x, t3.y, 5), r3 = t3.ruined ? n3 < 0.5 ? `ruin1` : `ruin2` : t3.look ?? (t3.w >= 7 ? n3 < 0.5 ? `house2` : `house4` : n3 < 0.5 ? `house1` : `house3`);
    if (!e5.textures.exists(`prop/${r3}`)) continue;
    let i3 = e5.textures.get(`prop/${r3}`).getSourceImage(), o3 = (t3.w + 0.5) * 32 / i3.width, s3 = (t3.x + t3.w / 2) * 32, c3 = (t3.y + t3.h) * 32;
    e5.add.image(s3, c3 - 6, `p:shadow`).setScale(t3.w * 1.1, 1.6).setDepth(-50).setAlpha(0.8), a2.push(e5.add.image(s3, c3, `prop/${r3}`).setOrigin(0.5, 1).setScale(o3).setDepth(c3));
  }
  return a2;
}
function gs(e5, t2) {
  let n2 = new Int32Array(e5.w * e5.h).fill(-1), r2 = new Uint8Array(e5.w * e5.h), i2 = new Uint8Array(e5.w * e5.h), a2 = (n3, r3) => n3 >= 0 && r3 >= 0 && n3 < e5.w && r3 < e5.h && t2(n3, r3), o2 = 0;
  for (let s3 = 0; s3 < e5.h; s3++) for (let c2 = 0; c2 < e5.w; c2++) {
    if (!t2(c2, s3)) continue;
    let l2 = 0;
    for (let e6 = -1; e6 <= 1; e6++) for (let t3 = -1; t3 <= 1; t3++) (t3 || e6) && a2(c2 + t3, s3 + e6) && l2++;
    r2[s3 * e5.w + c2] = l2;
    let u2 = a2(c2 - 1, s3) && a2(c2 + 1, s3), d2 = a2(c2, s3 - 1) && a2(c2, s3 + 1);
    if (i2[s3 * e5.w + c2] = +(u2 && !(a2(c2, s3 - 1) && a2(c2, s3 + 1)) || d2 && !(a2(c2 - 1, s3) && a2(c2 + 1, s3))), n2[s3 * e5.w + c2] >= 0) continue;
    let f2 = o2++;
    for (let t3 = [[c2, s3]]; t3.length; ) {
      let [r3, i3] = t3.pop();
      !a2(r3, i3) || n2[i3 * e5.w + r3] >= 0 || (n2[i3 * e5.w + r3] = f2, t3.push([r3 + 1, i3], [r3 - 1, i3], [r3, i3 + 1], [r3, i3 - 1]));
    }
  }
  let s2 = new Int32Array(o2);
  for (let e6 of n2) e6 >= 0 && s2[e6]++;
  return { id: n2, n8: r2, line: i2, size: s2 };
}
function _s(e5, t2, n2, r2, i2) {
  let { tile: a2, taken: o2, soft: s2, put: c2, green: l2, road: u2 } = i2, d2 = new Set(r2.on ?? [...l2, A.FLOWER]), f2 = (t3) => !!t3 && e5.textures.exists(`prop/${t3}`), p2 = (t3, n3, r3, i3, a3, o3, s3, c3, l3 = false) => e5.add.image(n3, r3, `prop/${t3}`).setOrigin(o3, s3).setScale(i3, a3).setFlipX(l3).setDepth(c3), m2 = (t3) => e5.textures.get(`prop/${t3}`).getSourceImage().width, h2 = (t3) => e5.textures.get(`prop/${t3}`).getSourceImage().height, g2 = (e6, t3) => {
    let n3 = a2(e6, t3);
    return (n3 === A.TREE || n3 === A.PINE) && !o2(e6, t3);
  }, _2 = new Uint8Array(t2.w * t2.h);
  if (f2(r2.mound) || f2(r2.skirt)) for (let e6 = 0; e6 < t2.h; e6++) for (let n3 = 0; n3 < t2.w; n3++) {
    if (_2[e6 * t2.w + n3] || !g2(n3, e6)) continue;
    let i3 = [];
    _2[e6 * t2.w + n3] = 1;
    for (let r3 = [[n3, e6]]; r3.length; ) {
      let [e7, n4] = r3.pop();
      i3.push([e7, n4]);
      for (let [i4, a3] of [[e7 + 1, n4], [e7 - 1, n4], [e7, n4 + 1], [e7, n4 - 1]]) i4 < 0 || a3 < 0 || i4 >= t2.w || a3 >= t2.h || _2[a3 * t2.w + i4] || !g2(i4, a3) || (_2[a3 * t2.w + i4] = 1, r3.push([i4, a3]));
    }
    let o3 = i3.map((e7) => e7[0]), s3 = i3.map((e7) => e7[1]), c3 = Math.min(...o3), l3 = Math.max(...o3), v3 = Math.min(...s3), y3 = Math.max(...s3), b3 = l3 - c3 + 1, x3 = y3 - v3 + 1, S2 = (e7, t3) => d2.has(a2(e7, t3)) || u2.has(a2(e7, t3));
    if (i3.length <= 4 && b3 <= 2 && x3 <= 2 && f2(r2.mound) && S2(c3, y3 + 1)) {
      let e7 = (b3 + 1.3) * 32 / m2(r2.mound), t3 = Math.min(e7, (x3 + 0.9) * 32 / h2(r2.mound));
      p2(r2.mound, (c3 + b3 / 2) * 32, (y3 + 1.3) * 32, e7, t3, 0.5, 1, -55 + y3 * 1e-3, Q(c3, v3, 51) < 0.5);
    } else if (f2(r2.skirt)) for (let [e7, t3] of i3) {
      if (g2(e7, t3 + 1) || !S2(e7, t3 + 1)) continue;
      let n4 = 49.6 / m2(r2.skirt) * (0.92 + Q(e7, t3, 52) * 0.16);
      p2(r2.skirt, (e7 + 0.5 + (Q(e7, t3, 53) - 0.5) * 0.2) * 32, (t3 + 1) * 32 + 4, n4, n4, 0.5, 0.7, -55 + t3 * 1e-3 + Q(e7, t3, 54) * 5e-4, Q(e7, t3, 55) < 0.5);
    }
  }
  let v2 = /* @__PURE__ */ new Set(), y2 = (e6, n3, r3) => {
    for (let i3 = -r3; i3 <= r3; i3++) for (let a3 = -r3; a3 <= r3; a3++) if (v2.has((n3 + i3) * t2.w + e6 + a3)) return true;
    return false;
  }, b2 = (e6, t3) => [a2(e6 + 1, t3), a2(e6 - 1, t3), a2(e6, t3 + 1), a2(e6, t3 - 1)].some((e7) => u2.has(e7));
  if (r2.clumps.some(f2)) for (let e6 = 1; e6 < t2.h - 1; e6++) for (let i3 = 1; i3 < t2.w - 1; i3++) {
    let l3 = a2(i3, e6);
    if (!d2.has(l3) || o2(i3, e6) || !s2(i3, e6) && !r2.on || b2(i3, e6)) continue;
    let u3 = l3 === A.FLOWER ? 0.3 : 0.04 * (0.3 + 1.6 * ye(i3, e6, 7, 555));
    if (Q(i3, e6, 31) >= u3 || y2(i3, e6, 2)) continue;
    v2.add(e6 * t2.w + i3);
    let f3 = ps(r2.clumps, (ye(i3, e6, 9, 77) + Q(i3, e6, 30) * 0.6) % 1);
    c2(f3, (i3 + 0.25 + Q(i3, e6, 32) * 0.5) * 32, (e6 + 0.45 + Q(i3, e6, 33) * 0.4) * 32, { scale: (0.9 + Q(i3, e6, 34) * 0.25) * (n2.scale?.[f3] ?? 1), flip: Q(i3, e6, 35) < 0.5, depth: -40 });
  }
  if (r2.pebbles.some(f2)) for (let e6 = 1; e6 < t2.h - 1; e6++) for (let n3 = 1; n3 < t2.w - 1; n3++) {
    let i3 = a2(n3, e6), u3 = i3 === A.PATH && l2.has(a2(n3, e6 - 1));
    o2(n3, e6) || !(u3 ? Q(n3, e6, 36) < 0.1 : d2.has(i3) && i3 !== A.FLOWER && (s2(n3, e6) || r2.on) && Q(n3, e6, 36) < 0.012) || y2(n3, e6, 2) || (v2.add(e6 * t2.w + n3), c2(ps(r2.pebbles, Q(n3, e6, 37)), (n3 + 0.25 + Q(n3, e6, 38) * 0.5) * 32, u3 ? e6 * 32 + 17 + Q(n3, e6, 39) * 5 : (e6 + 0.5 + Q(n3, e6, 39) * 0.3) * 32, { scale: 0.9 + Q(n3, e6, 40) * 0.2, flip: Q(n3, e6, 41) < 0.5, depth: -39 }));
  }
  if (r2.also && _s(e5, t2, { ...n2, bank: [] }, r2.also, i2), !(n2.bank ?? (Bo.has(n2.ground?.path ?? `path`) ? [`path`] : [])).includes(`path`)) return;
  let x2 = (e6, t3) => l2.has(a2(e6, t3)) && !o2(e6, t3) && a2(e6, t3 + 1) === A.PATH;
  for (let e6 = 0; e6 < t2.h; e6++) for (let n3 = 0; n3 < t2.w; n3++) {
    if (!l2.has(a2(n3, e6)) || o2(n3, e6)) continue;
    let t3 = +x2(n3 - 1, e6) + +x2(n3 + 1, e6);
    if (f2(r2.fringeH) && t3 === 2 && a2(n3, e6 + 1) === A.PATH && Q(n3, e6, 42) < 0.9) {
      let i3 = 40 / m2(r2.fringeH) * (0.92 + Q(n3, e6, 43) * 0.16);
      p2(r2.fringeH, (n3 + 0.5 + (Q(n3, e6, 44) - 0.5) * (t3 === 2 ? 0.25 : 0.6)) * 32, (e6 + 1) * 32 + 3, i3, i3, 0.5, 0.8, -38, Q(n3, e6, 45) < 0.5);
    }
    for (let t4 of [1, -1]) {
      if (!f2(r2.fringeV) || a2(n3 + t4, e6) !== A.PATH || Q(n3, e6, 46 + t4) < (r2.sideH ? 0.5 : 0.1)) continue;
      let i3 = (r2.sideH ?? 1.2) * 32 / h2(r2.fringeV) * (0.92 + Q(n3, e6, 48 + t4) * 0.16);
      p2(r2.fringeV, (n3 + +(t4 > 0)) * 32, (e6 + 0.5) * 32, i3, i3, t4 > 0 ? 0.3 : 0.7, 0.5, -38, t4 < 0);
    }
  }
}
function vs(e5, t2, n2) {
  let r2 = (e6, n3) => t2.tiles[n3 * t2.w + e6] === A.MARSH, i2 = [];
  for (let e6 = 0; e6 < t2.h; e6++) for (let n3 = 0; n3 < t2.w; n3++) r2(n3, e6) && i2.push([n3, e6]);
  if (!i2.length) return [];
  let a2 = i2.filter(([e6, t3]) => r2(e6 - 1, t3) && r2(e6 + 1, t3) && r2(e6, t3 - 1) && r2(e6, t3 + 1)), o2 = a2.length ? a2 : i2, s2 = (Math.max(...i2.map((e6) => e6[1])) + 1) * 32, c2 = 20 / i2.length, l2 = 0.3;
  return n2.filter((t3) => e5.textures.exists(t3)).map((t3, n3) => {
    let r3 = e5.textures.get(t3).getSourceImage().height * l2 / 2;
    return e5.add.particles(0, 0, t3, { emitZone: { type: `random`, source: { getRandomPoint: (e6) => {
      let [t4, n4] = o2[Math.floor(Math.random() * o2.length)];
      e6.x = (t4 + Math.random()) * 32, e6.y = (n4 + Math.random()) * 32 - r3;
    } } }, lifespan: { min: 2800, max: 3600 }, speedY: { min: -9, max: -5 }, speedX: { min: -2, max: 2 }, scale: { start: l2, end: 0.42 }, alpha: { values: [0, 0.85, 0.6, 0] }, frequency: [1e3, 1200, 800][n3 % 3] * c2 }).setDepth(s2);
  });
}
var ys = `lordPlinth`, bs = 1.6, xs = [[0, 38, 70, 66], [0.3, 104, 150, 134], [0.65, 196, 218, 200], [0.88, 236, 244, 230], [1, 255, 255, 248]];
function Ss(e5, t2) {
  let n2 = `statue/${t2}`;
  if (e5.textures.exists(n2)) return n2;
  let r2 = e5.textures.getFrame(t2, 0), i2 = document.createElement(`canvas`);
  i2.width = r2.cutWidth, i2.height = r2.cutHeight;
  let a2 = i2.getContext(`2d`, { willReadFrequently: true });
  a2.drawImage(r2.source.image, r2.cutX, r2.cutY, r2.cutWidth, r2.cutHeight, 0, 0, r2.cutWidth, r2.cutHeight);
  let o2 = a2.getImageData(0, 0, i2.width, i2.height), s2 = 0;
  for (; s2 < i2.height - 1 && !o2.data.subarray(s2 * i2.width * 4, (s2 + 1) * i2.width * 4).some((e6, t3) => t3 % 4 == 3 && e6 > 8); ) s2++;
  s2 && (o2 = a2.getImageData(0, s2, i2.width, i2.height - s2), i2.height -= s2);
  let c2 = o2.data;
  for (let e6 = 0; e6 < c2.length; e6 += 4) {
    if (!c2[e6 + 3]) continue;
    let t3 = Math.min(1, Math.max(0, ((0.299 * c2[e6] + 0.587 * c2[e6 + 1] + 0.114 * c2[e6 + 2]) / 255 - 0.5) * 1.15 + 0.55)), n3 = 1;
    for (; n3 < xs.length - 1 && xs[n3][0] < t3; ) n3++;
    let r3 = xs[n3 - 1], i3 = xs[n3], a3 = (t3 - r3[0]) / (i3[0] - r3[0]);
    for (let t4 = 1; t4 <= 3; t4++) c2[e6 + t4 - 1] = r3[t4] + (i3[t4] - r3[t4]) * a3;
  }
  return a2.putImageData(o2, 0, 0), e5.textures.addImage(n2, i2), n2;
}
var Cs = class {
  v = null;
  key = ``;
  loc = ``;
  made = /* @__PURE__ */ new Set();
  x;
  y;
  top;
  scene;
  need;
  id;
  constructor(e5, t2, n2, r2) {
    this.scene = e5, this.need = n2, this.id = r2;
    let i2 = e5.textures.get(`prop/${ys}`).getSourceImage().height / 4 * (t2.s ?? 1);
    this.x = (t2.x + t2.w / 2) * 32, this.y = (t2.y + t2.h) * 32 + 1, this.top = i2 * 0.8099999999999999 + 1;
  }
  build(e5, t2, n2) {
    let r2 = `prop/lordPearl`, i2 = 1.6;
    if (!e5 && !this.need(r2)) return false;
    if (e5) {
      let t3 = Kr(this.scene, e5);
      if (!t3 && !this.need(e5)) return false;
      if (t3 || this.scene.textures.exists(e5)) r2 = Ss(this.scene, t3 ? `big/${e5}` : e5), this.made.add(r2), t3 && this.made.add(`big/${e5}`), i2 = bs * (t3 ? 1 / 2.5 : 1);
      else if (!this.need(r2)) return false;
    }
    this.v?.destroy();
    let a2 = new oi(this.scene, { id: this.id, kind: `npc`, texture: r2, frames: false, shrink: i2, x: this.x / 32, y: this.y / 32, ...t2 });
    return a2.local = true, a2.showBar = false, a2.frozen = true, a2.perch = this.top, n2 && a2.setHonor(...n2), this.v = a2, this.loc = F.locale, true;
  }
  put(e5, t2, n2, r2) {
    if (e5 !== this.key) {
      this.build(t2, n2, r2) && (this.key = e5);
      return;
    }
    this.v && this.loc !== F.locale && (this.v.setLabel(n2.name, n2.sub, n2.nameColor), r2 && this.v.setHonor(...r2), this.loc = F.locale);
  }
  destroy() {
    this.v?.destroy(), this.v = null;
    let e5 = Ir(this.scene);
    for (let t2 of this.made) this.scene.textures.exists(t2) && !e5.has(t2) && this.scene.textures.remove(t2);
    this.made.clear();
  }
}, ws = class e2 extends Cs {
  static of(t2, n2, r2) {
    let i2 = n2.features.find((e5) => e5.k === `prop` && e5.key === ys && !e5.tag);
    return i2 && i2.k === `prop` && t2.textures.exists(`prop/${ys}`) ? new e2(t2, i2, r2, `lordStatue`) : null;
  }
  sync(e5, t2, n2) {
    let r2 = e5.lord ? e5.lordLook : void 0, i2 = r2 && p[r2.sect] ? r2.sect : ``, a2 = e5.lord ? e5.tags.find((e6) => e6.terr === `toLong`)?.guild ?? `` : ``, o2 = e5.lord ? `${e5.lord}|${a2}|${i2}|${r2?.gender}|${r2?.realm}` : `-`, s2 = e5.lord ? { name: e5.lord, sub: `⟨${a2} · ${V.territoryShort(`toLong`)}⟩`, nameColor: `#ffe06a`, glow: 16773296 } : { name: I(`ui.siege.statuePlace`), sub: I(`ui.siege.perk.statueEmpty`), nameColor: `#d8f5e6`, glow: 10481860 };
    this.put(o2, i2 && r2 ? kr(i2, r2.gender, r2.realm) : ``, s2, e5.lord ? [I(`ui.sword.src.lord`), `longMachChiChu`] : void 0), this.v?.update(t2, n2);
  }
}, Ts = class e3 {
  list;
  static of(t2, n2, r2) {
    if (!t2.textures.exists(`prop/${ys}`)) return null;
    let i2 = n2.features.flatMap((e5) => e5.k === `prop` && e5.key === ys && e5.tag && ht.includes(e5.tag) ? [{ k: e5.tag, s: new Es(t2, e5, r2, `honor-${e5.tag}`) }] : []);
    return i2.length ? new e3(i2) : null;
  }
  constructor(e5) {
    this.list = e5;
  }
  sync(e5, t2, n2) {
    for (let r2 of this.list) r2.s.sync(r2.k, e5.find((e6) => e6.k === r2.k), t2, n2);
  }
  destroy() {
    for (let e5 of this.list) e5.s.destroy();
  }
}, Es = class extends Cs {
  sync(e5, t2, n2, r2) {
    let i2 = t2 && p[t2.sect] ? t2.sect : ``, a2 = t2 ? `${t2.name}|${i2}|${t2.gender}|${t2.realm}` : `-`, o2 = t2 ? { name: t2.name, sub: I(`ui.statue.${e5}`), nameColor: `#ffe06a`, glow: 16773296 } : { name: I(`ui.statue.empty`), sub: I(`ui.statue.${e5}`), nameColor: `#d8f5e6`, glow: 10481860 };
    this.put(a2, i2 && t2 ? kr(i2, t2.gender, t2.realm) : ``, o2), this.v?.update(n2, r2);
  }
}, Ds = (e5) => [e5.spots.plots.reduce((e6, [t2]) => e6 + t2, 0) / e5.spots.plots.length, e5.spots.plots.reduce((e6, [, t2]) => e6 + t2, 0) / e5.spots.plots.length], Os = [0, 700, 420, 260, 150], ks = [0, 1500, 1150, 900, 700], As = 1 / 4, $ = be.plotScale, js = As * $, Ms = 2 * $, Ns = 1.5 * $, Ps = { linhDien: `gvBia`, danPhong: `gvDanPhong`, ngocTuyen: `gvNgocTuyen`, tinhThat: `gvTinhThat`, hoVien: `gvHoVien` }, Fs = [`prop/gvBug`, `prop/gvDry`, `vfx/gvTaKhi`], Is = `#1b2550`, Ls = 16765498, Rs = 0.96, zs = 0.8, Bs = 0.675 * zs, Vs = class e4 {
  scene;
  need;
  plots = Array(12).fill(null);
  builds = /* @__PURE__ */ new Map();
  furs = [0, 1, 2].map(() => ({ img: null, key: `` }));
  buildKey = /* @__PURE__ */ new Map();
  ring;
  keys = /* @__PURE__ */ new Set();
  last = { view: null, at: 0, z: 0, sel: -2 };
  ready = false;
  decor = [];
  decorKey = ``;
  woods = be.wood.map(() => ({ img: null, key: `` }));
  courts = null;
  ghost = null;
  lay;
  fan;
  static of(t2, n2, r2, i2) {
    return n2.home ? new e4(t2, we(n2.id), r2, i2, `prop/${Eo(n2).swap?.gvPlot ?? `gvPlot`}`) : null;
  }
  wave;
  motes = null;
  mist = null;
  luLt = -1;
  bed;
  constructor(e5, t2, n2, r2, i2 = `prop/gvPlot`) {
    this.bed = i2, this.lay = t2, this.fan = Ds(t2), this.scene = e5, this.wave = r2, this.need = (...e6) => {
      for (let t3 of e6) this.keys.add(t3);
      return n2(...e6);
    }, this.ring = e5.add.graphics().setDepth(-27);
  }
  sync(e5) {
    let t2 = this.last;
    if (this.syncEdit(e5.edit ?? null), e5.view === t2.view && e5.sel === t2.sel && e5.z === t2.z && e5.now - t2.at < 1e3 && !e5.edit) return;
    if (e5.z !== t2.z) for (let t3 of this.plots) t3 && (t3.num.destroy(), t3.num = this.label(t3.stake, this.plots.indexOf(t3), e5.z));
    this.last = { view: e5.view, at: e5.now, z: e5.z, sel: e5.sel }, e5.view && (this.drawDecor(e5.edit?.list ?? e5.view.g.decor ?? []), this.drawWood(e5.view.g.wood ?? [], e5.now));
    let n2 = e5.view?.g.lv;
    if (n2) for (let e6 of C) this.building(e6, n2[e6]);
    n2 && this.linhUanFx(E(w(n2))), n2 && this.mistFx(E(w(n2)), e5.view.g.plots.flatMap((t3, n3) => t3 && T(t3, e5.now) === `ripe` ? [n3] : [])), n2 && this.furnaces(e5.furs ?? [0, 1, 2].map((e6) => e6 < ne(n2.danPhong) ? `idle` : `lock`));
    let r2 = true;
    if (e5.view) for (let t3 = 0; t3 < 12; t3++) r2 = this.plot(t3, e5.view.g.plots[t3] ?? null, e5.open(t3), e5.now, e5.z, e5.basket?.(t3) ?? true) && r2;
    r2 || (this.last.at = 0), this.drawRing(e5.sel), e5.view && (this.ready = true);
  }
  pickPlot(e5, t2) {
    for (let n2 = 0; n2 < 12; n2++) {
      let [r2, i2] = this.lay.spots.plots[n2];
      if (Math.abs(e5 - r2) <= Ms / 2 && Math.abs(t2 - i2) <= Ns / 2) return n2;
    }
    return null;
  }
  pickBuilding(e5, t2) {
    for (let [n2, r2] of this.builds) for (let i2 of r2) if (i2.getBounds().contains(e5 * 32, t2 * 32)) return n2;
    return null;
  }
  pickFurnace(e5, t2) {
    let n2 = this.furs.findIndex((n3) => n3.img?.getBounds().contains(e5 * 32, t2 * 32));
    return n2 >= 0 ? n2 : null;
  }
  plotRect(e5) {
    let [t2, n2] = this.lay.spots.plots[e5];
    return new q.Geom.Rectangle((t2 - Ms / 2) * 32, (n2 - Ns / 2) * 32, Ms * 32, Ns * 32);
  }
  destroy() {
    for (let e5 of this.plots) if (e5) for (let t2 of [e5.ground, e5.stake, e5.num, e5.herb, e5.mark, e5.basket, e5.glow, e5.seal]) t2?.destroy();
    this.motes?.destroy(), this.motes = null, this.mist?.destroy(), this.mist = null;
    for (let e5 of this.builds.values()) for (let t2 of e5) t2.destroy();
    for (let e5 of this.furs) e5.img?.destroy();
    for (let e5 of this.decor) e5.destroy();
    for (let e5 of this.woods) e5.img?.destroy();
    this.courts?.destroy(), this.ghost?.destroy(), this.ring.destroy(), this.plots = [], this.builds.clear();
    for (let e5 of this.keys) this.scene.textures.exists(e5) && this.scene.textures.remove(e5);
    this.keys.clear();
  }
  drawDecor(e5) {
    let t2 = e5.map((e6) => `${e6.id}@${e6.x},${e6.y}${e6.f ? `f` : ``}`).join(`|`);
    if (t2 !== this.decorKey && this.need(...new Set(e5.map((e6) => `prop/${Oe[e6.id]?.art ?? `rock3`}`)))) {
      this.decorKey !== `` && this.ready;
      for (let e6 of this.decor) e6.destroy();
      this.decor = e5.filter((e6) => Oe[e6.id]).map((e6) => this.scene.add.image(e6.x * 32, e6.y * 32, `prop/${Oe[e6.id].art}`).setOrigin(0.5, Rs).setScale(As).setFlipX(!!e6.f).setDepth(e6.y * 32)), this.decorKey = t2;
    }
  }
  pickDecor(e5, t2, n2) {
    let r2 = null, i2 = -1 / 0;
    return n2.forEach((n3, a2) => {
      let o2 = Oe[n3.id];
      if (!o2) return;
      let s2 = this.decor[a2]?.getBounds();
      (s2 ? s2.contains(e5 * 32, t2 * 32) : Math.abs(e5 - n3.x) <= o2.w / 2 && t2 <= n3.y && t2 >= n3.y - o2.h) && n3.y > i2 && (i2 = n3.y, r2 = a2);
    }), r2;
  }
  drawWood(e5, t2) {
    this.lay.spots.wood.forEach(([n2, r2], i2) => {
      let a2 = e5[i2], o2 = a2 ? `prop/gvMoc${g(a2, t2)}` : ``, s2 = this.woods[i2];
      if (s2.key === o2 || o2 && !this.need(o2)) return;
      let c2 = !!s2.img && this.ready;
      s2.img?.destroy(), s2.img = null, s2.key = o2, o2 && (s2.img = this.scene.add.image(n2 * 32, r2 * 32, o2).setOrigin(0.5, Rs).setScale(As).setDepth(r2 * 32), c2 && this.pop(s2.img));
    });
  }
  pickWood(e5, t2) {
    let n2 = this.woods.findIndex((n3) => n3.img?.getBounds().contains(e5 * 32, t2 * 32));
    return n2 >= 0 ? n2 : null;
  }
  syncEdit(e5) {
    if (!e5) {
      this.courts?.destroy(), this.courts = null, this.ghost?.destroy(), this.ghost = null;
      return;
    }
    if (!this.courts) {
      this.courts = this.scene.add.graphics().setDepth(-26);
      for (let [e6, t3, n3, r2] of this.lay.courts) this.courts.fillStyle(16774064, 0.22).fillRoundedRect(e6 * 32, t3 * 32, n3 * 32, r2 * 32, 10), this.courts.lineStyle(2.5, 16765498, 0.9).strokeRoundedRect(e6 * 32, t3 * 32, n3 * 32, r2 * 32, 10);
    }
    let t2 = e5.ghost, n2 = t2 && Oe[t2.id] ? `prop/${Oe[t2.id].art}` : ``;
    if (!t2 || !n2 || !this.need(n2)) {
      this.ghost?.destroy(), this.ghost = null;
      return;
    }
    (!this.ghost || this.ghost.texture.key !== n2) && (this.ghost?.destroy(), this.ghost = this.scene.add.image(0, 0, n2).setOrigin(0.5, Rs).setScale(As).setDepth(99997)), this.ghost.setPosition(t2.x * 32, t2.y * 32).setFlipX(!!t2.f).setAlpha(0.82).setTint(t2.ok ? 14221264 : 16751258);
  }
  building(e5, t2) {
    let n2 = `prop/${Ps[e5]}${je(t2)}`;
    if (this.buildKey.get(e5) === n2 || !this.need(n2)) return;
    let r2 = this.buildKey.has(e5);
    this.buildKey.set(e5, n2);
    for (let t3 of this.builds.get(e5) ?? []) t3.destroy();
    let i2 = (e5 === `hoVien` ? this.lay.spots.stones : [this.lay.spots.build[e5]]).map(([t3, r3], i3) => this.scene.add.image(t3 * 32, r3 * 32, n2).setOrigin(0.5, Rs).setScale(As).setFlipX(e5 === `hoVien` && i3 % 2 == 1).setDepth(r3 * 32));
    if (this.builds.set(e5, i2), r2) for (let e6 of i2) this.pop(e6), this.flash(e6.x, e6.y - e6.displayHeight * 0.45, Math.max(e6.displayWidth, 76.8), 16769162), this.wave?.(e6.x, e6.y, 57.6, 15909466, 650);
  }
  furnaces(e5) {
    e5.forEach((e6, t2) => {
      let n2 = this.furs[t2], r2 = e6 === `lock` ? `` : e6 === `done` ? `icon/lo-dan-mo` : `icon/lo-dan`;
      if (n2.key === r2 || r2 && !this.need(r2)) return;
      let i2 = !!n2.img;
      if (n2.img?.destroy(), n2.img = null, n2.key = r2, !r2) return;
      let [a2, o2] = this.lay.spots.furnaces[t2];
      n2.img = this.scene.add.image(a2 * 32, o2 * 32, r2).setOrigin(0.5, 0.97).setDepth((o2 + 0.5) * 32), n2.img.setScale(44.8 / n2.img.width), i2 && this.pop(n2.img);
    });
  }
  plot(e5, t2, n2, r2, i2, a2) {
    let [o2, s2] = this.lay.spots.plots[e5], c2 = o2 * 32, l2 = s2 * 32, u2 = t2, d2 = u2 ? T(u2, r2) : null, f2 = u2 && ee(u2, r2) ? u2.ev.k : -1, p2 = n2 || t2 ? this.bed : `prop/gvPlotWild`, m2 = t2 && d2 ? `prop/gvHerb-${t2.herb}-${d2 === `sprout` ? 0 : d2 === `grow` ? 1 : 2}` : ``, h2 = f2 >= 0 ? Fs[f2] : ``, g2 = d2 === `ripe` && a2, _2 = d2 === `ripe` && !!t2?.mut, v2 = !!t2?.tien, y2 = `${p2}|${m2}|${h2}|${g2}|${_2}|${v2}`, b2 = this.plots[e5];
    if (b2?.sig === y2) return true;
    if (!this.need(p2, `prop/gvStake`, ...m2 ? [m2] : [], ...h2 ? [h2] : [], ...g2 ? [`prop/gvBasket`] : [], ...v2 ? [`icon/tien-chung`] : [])) return false;
    if (!b2) {
      let t3 = this.scene.add.image(c2 - 0.95 * $ * 32, l2 + 0.62 * $ * 32, `prop/gvStake`).setOrigin(0.5, Rs).setScale(As * zs).setDepth(l2 + 0.62 * $ * 32);
      b2 = { ground: this.scene.add.image(c2, l2, p2).setScale(js).setDepth(-29), stake: t3, num: this.label(t3, e5, i2), herb: null, mark: null, basket: null, glow: null, seal: null, sig: `` }, this.plots[e5] = b2;
    }
    let x2 = b2.sig.split(`|`);
    b2.ground.setTexture(p2);
    let S2 = p2 === `prop/gvPlotWild`;
    b2.ground.setVisible(!S2), b2.stake.setAlpha(S2 ? 0.55 : 1), b2.num?.setAlpha(S2 ? 0.55 : 1), m2 !== x2[1] && (b2.herb?.destroy(), b2.herb = null, m2 && (b2.herb = this.scene.add.image(c2, l2 + 0.3 * $ * 32, m2).setOrigin(0.5, 0.92).setScale(js).setDepth(l2 + 0.3 * $ * 32), x2[1] !== void 0 && this.pop(b2.herb)));
    let C2 = l2 + 0.3 * $ * 32 + 1;
    return h2 !== x2[2] && (b2.mark?.destroy(), b2.mark = null, h2 === Fs[1] ? b2.mark = this.scene.add.image(c2, l2 + 0.1 * $ * 32, h2).setScale(js * 1.2).setDepth(-28) : h2 === Fs[0] ? b2.mark = this.scene.add.image(c2 + 0.38 * $ * 32, l2 + 0.2 * $ * 32, h2).setOrigin(0.5, 1).setScale(js).setDepth(C2 + 1) : h2 && (b2.mark = this.scene.add.image(c2, l2 + 0.45 * $ * 32, h2).setOrigin(0.5, 1).setScale(js).setAlpha(0.9).setDepth(C2 + 2)), b2.mark && x2[2] !== void 0 && this.pop(b2.mark)), String(g2) !== x2[3] && (b2.basket?.destroy(), b2.basket = null, g2 && (b2.basket = this.scene.add.image(c2 + 0.72 * $ * 32, l2 + 0.68 * $ * 32, `prop/gvBasket`).setOrigin(0.5, Rs).setScale(js).setDepth(l2 + 0.68 * $ * 32), x2[3] !== void 0 && this.pop(b2.basket))), String(_2) !== x2[4] && (b2.glow?.destroy(), b2.glow = null, _2 && (b2.glow = this.scene.add.image(c2, l2 + 0.15 * $ * 32, `p:glow`).setScale(2.6 * $ * 32 / 128, 1.5 * $ * 32 / 128).setTint(16766554).setAlpha(0.6).setDepth(-28.5))), String(v2) !== x2[5] && (b2.seal?.destroy(), b2.seal = null, v2 && (b2.seal = this.scene.add.image(b2.stake.x + 10.24, b2.stake.y - 26.880000000000003, `icon/tien-chung`).setDisplaySize(14.4, 14.4).setDepth(b2.stake.depth + 1))), b2.sig = y2, true;
  }
  label(e5, t2, n2) {
    return this.scene.add.text(e5.x, e5.y - Bs * 32, String(t2 + 1), { fontFamily: K(), fontStyle: `900`, fontSize: `${18 / n2}px`, color: Is, stroke: `#fff6dc`, strokeThickness: 3 / n2, resolution: 2 * n2 }).setOrigin(0.5).setDepth(e5.depth + 0.5);
  }
  drawRing(e5) {
    if (this.ring.clear(), e5 < 0 || e5 >= 12) return;
    let t2 = this.plotRect(e5);
    this.ring.fillStyle(16774064, 0.2).fillRoundedRect(t2.x - 2, t2.y + 4, t2.width + 4, t2.height - 8, 8), this.ring.lineStyle(2.5, Ls, 1).strokeRoundedRect(t2.x - 2, t2.y + 4, t2.width + 4, t2.height - 8, 8);
  }
  moment(e5, t2 = -1) {
    if (!this.ready || W()) return;
    if (e5 === `thuc`) {
      this.plots.forEach((e6, t3) => {
        let n3 = this.lay.spots.plots[t3];
        e6?.herb && n3 && this.flash(n3[0] * 32, (n3[1] - 0.35 * $) * 32, 2.2 * $ * 32, 15269856, Math.hypot(n3[0] - this.fan[0], n3[1] - this.fan[1]) * 45);
      }), this.wave?.(this.fan[0] * 32, this.fan[1] * 32, 102.4, 9429114, 700);
      return;
    }
    let n2 = this.lay.spots.plots[t2];
    if (!n2) return;
    let r2 = n2[0] * 32, i2 = n2[1] * 32;
    if (e5 === `mut`) {
      this.flash(r2, i2 - 0.4 * $ * 32, 2.2 * $ * 32, 16773280);
      let e6 = this.last.z || 1, t3 = this.scene.add.text(r2, i2 - 1.1 * $ * 32, I(`ui.gv.mutFloat`), { fontFamily: K(), fontStyle: `900`, fontSize: `${14 / e6}px`, color: `#fff2a8`, stroke: Is, strokeThickness: 5 / e6, resolution: 2 * e6 }).setOrigin(0.5, 1).setDepth(1e5);
      this.scene.tweens.add({ targets: t3, y: t3.y - 26 / e6, alpha: { from: 1, to: 0 }, duration: 1100, ease: `Quad.easeIn`, onComplete: () => t3.destroy() });
      return;
    }
    if (this.need(`vfx/gvRepel`)) {
      let e6 = this.scene.add.image(r2, i2 + 0.3 * $ * 32, `vfx/gvRepel`).setOrigin(0.5, 1).setDepth(i2 + 32).setAlpha(0);
      e6.setScale(2.2 * $ * 32 / e6.width), this.scene.tweens.add({ targets: e6, alpha: 1, duration: 110, ease: `Quad.easeOut`, yoyo: true, hold: 260, onComplete: () => e6.destroy() });
    }
    this.wave?.(r2, i2, 44.8, 9425151, 500);
    let a2 = this.lay.spots.stones.reduce((e6, t3) => Math.hypot(t3[0] - n2[0], t3[1] - n2[1]) < Math.hypot(e6[0] - n2[0], e6[1] - n2[1]) ? t3 : e6);
    this.flash(a2[0] * 32, (a2[1] - 0.6) * 32, 51.2, 12576511);
  }
  flash(e5, t2, n2, r2, i2 = 0) {
    if (!this.ready || W() || !this.scene.textures.exists(`p:glow`)) return;
    let a2 = this.scene.add.image(e5, t2, `p:glow`).setDisplaySize(n2, n2).setTint(r2).setAlpha(0).setDepth(t2 + n2 * 0.5);
    this.scene.tweens.add({ targets: a2, alpha: 0.95, duration: 90, delay: i2, ease: `Quad.easeOut`, yoyo: true, hold: 80, onComplete: () => a2.destroy() });
  }
  linhUanFx(e5) {
    if (e5 === this.luLt) return;
    let t2 = this.luLt >= 0 && e5 > this.luLt;
    this.luLt = e5, this.motes?.destroy(), this.motes = null;
    let n2 = Os[Math.min(e5, Os.length - 1)];
    if (n2 && this.scene.textures.exists(`p:sparkle`)) {
      let e6 = new q.Geom.Ellipse(this.fan[0] * 32, this.fan[1] * 32, 416, 176);
      this.motes = this.scene.add.particles(0, 0, `p:sparkle`, { emitZone: { type: `random`, source: e6 }, speedY: { min: -16, max: -6 }, speedX: { min: -3, max: 3 }, lifespan: 2600, scale: { start: 0.42, end: 0 }, alpha: { start: 1, end: 0 }, tint: [16774064, 13172696, 16777215], frequency: n2 }).setDepth(99998);
    }
    t2 && (this.flash(this.fan[0] * 32, this.fan[1] * 32, 192, 13172712), this.wave?.(this.fan[0] * 32, this.fan[1] * 32, 256, 6279336, 900));
  }
  mistLt = -1;
  mistRipe = null;
  mistBeds = [];
  mistFx(e5, t2) {
    let n2 = t2.join();
    if (n2 !== this.mistRipe && (this.mistRipe = n2, this.mistBeds = this.lay.spots.plots.flatMap(([e6, n3], r3) => Array(t2.includes(r3) ? 3 : 1).fill(new q.Geom.Ellipse(e6 * 32, (n3 - 0.45 * $) * 32, 1.7 * $ * 32, 0.7 * $ * 32)))), e5 === this.mistLt) return;
    this.mistLt = e5, this.mist?.destroy(), this.mist = null;
    let r2 = ks[Math.min(e5, ks.length - 1)];
    if (!r2 || !this.mistBeds.length || W() || !this.scene.textures.exists(`p:glow`)) return;
    let i2 = { getRandomPoint: (e6) => this.mistBeds[Math.random() * this.mistBeds.length | 0].getRandomPoint(e6) };
    this.mist = this.scene.add.particles(0, 0, `p:glow`, { emitZone: { type: `random`, source: i2 }, speedX: { min: 2, max: 6 }, speedY: { min: -2, max: 0 }, lifespan: 4500, scaleX: { start: 0.45, end: 0.75 }, scaleY: { start: 0.15, end: 0.22 }, alpha: { values: [0, 0.4, 0.3, 0] }, tint: [7332804, 9366223, 11072223], frequency: r2 }).setDepth(-28.8);
  }
  pop(e5) {
    if (!this.ready || W()) return;
    let t2 = e5.scaleX, n2 = e5.scaleY;
    e5.setScale(t2 * 0.82, n2 * 0.6), this.scene.tweens.add({ targets: e5, scaleX: t2, scaleY: n2, duration: 280, ease: `Back.easeOut` });
  }
}, Hs = 1 / 4, Us = be.plotScale, Ws = `#1b2550`, Gs = { hac: `prop/gvHac`, thuongLu: `prop/gvThuongLu`, loc: `prop/gvLoc`, yeu: `prop/gvYeu` }, Ks = 2e4, qs = 1300, Js = [1100, 2400], Ys = 850, Xs = class {
  scene;
  need;
  care = null;
  fish = null;
  evs = /* @__PURE__ */ new Map();
  label = null;
  say = () => ``;
  unLoc = Mt(() => this.label?.setText(this.say()).setFontFamily(K()));
  lay;
  constructor(e5, t2, n2) {
    this.scene = e5, this.need = t2, this.lay = n2;
  }
  get busy() {
    return !!this.care || !!this.fish;
  }
  get fishing() {
    return !!this.fish;
  }
  startCare(e5, t2, n2) {
    if (this.care || this.fish) return false;
    let [r2, i2] = this.lay.spots.plots[e5], a2 = r2 * 32, o2 = i2 * 32, s2 = { plot: e5, kind: t2, bits: [], ring: null, fill: 0, holding: false, until: performance.now() + Ks, done: n2 };
    if (t2 === 0) {
      if (!this.need(`prop/gvBug`)) return false;
      for (let t3 = 0; t3 < 3 + e5 % 3; t3++) {
        let n3 = t3 / (3 + e5 % 3) * Math.PI * 2 + e5, r3 = this.scene.add.image(a2 + Math.cos(n3) * 0.62 * Us * 32, o2 + Math.sin(n3) * 0.38 * Us * 32, `prop/gvBug`).setScale(Hs * 1.1).setDepth(o2 + 64).setFlipX(Math.cos(n3) < 0);
        W() || this.scene.tweens.add({ targets: r3, x: r3.x + (Math.random() - 0.5) * 0.5 * 32, y: r3.y + (Math.random() - 0.5) * 0.25 * 32, duration: 700 + 300 * t3, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), s2.bits.push(r3);
      }
      this.hint(a2, o2, () => I(`ui.gv.play.bug`));
    } else if (t2 === 1) s2.ring = this.scene.add.graphics().setDepth(o2 + 64), this.hint(a2, o2, () => I(`ui.gv.play.water`));
    else {
      if (!this.need(`vfx/gvTaKhi`)) return false;
      for (let e6 = 0; e6 < 3; e6++) {
        let t3 = this.scene.add.image(a2 + (e6 - 1) * 0.7 * Us * 32, o2 - e6 % 2 * 0.25 * 32, `vfx/gvTaKhi`).setOrigin(0.5, 1).setScale(Hs * 0.6).setAlpha(0.95).setDepth(o2 + 64);
        W() || this.scene.tweens.add({ targets: t3, y: t3.y - 3.84, duration: 900 + 200 * e6, yoyo: true, repeat: -1, ease: `Sine.easeInOut` }), s2.bits.push(t3);
      }
      this.hint(a2, o2, () => I(`ui.gv.play.smoke`));
    }
    return this.care = s2, true;
  }
  careHit(e5, t2) {
    let n2 = this.care;
    if (n2.kind === 1) {
      let [r3, i3] = this.lay.spots.plots[n2.plot];
      return Math.abs(e5 - r3) > 1.2 * Us + 0.3 || Math.abs(t2 - i3) > 0.9 * Us + 0.3 ? false : (n2.holding || M.sfx(`gv-water`), n2.holding = true, true);
    }
    let r2 = n2.bits.findIndex((r3) => Math.hypot(r3.x / 32 - e5, (r3.y - (n2.kind === 2 ? 9.6 : 0)) / 32 - t2) < 0.55);
    if (r2 < 0) return false;
    let i2 = n2.bits.splice(r2, 1)[0];
    return M.sfx(n2.kind === 0 ? `gv-bug` : `gv-smoke`), this.scene.tweens.killTweensOf(i2), this.flash(i2.x, i2.y, 28.8, n2.kind === 0 ? 15269840 : 15786239), this.scene.tweens.add({ targets: i2, scale: i2.scale * (n2.kind === 0 ? 1.3 : 1.6), alpha: 0, duration: 220, ease: `Quad.easeOut`, onComplete: () => i2.destroy() }), n2.bits.length || this.finishCare(true), true;
  }
  finishCare(e5) {
    let t2 = this.care;
    if (!t2) return;
    this.care = null;
    for (let e6 of t2.bits) this.scene.tweens.killTweensOf(e6), e6.destroy();
    if (t2.ring?.destroy(), this.label?.destroy(), this.label = null, !e5) return;
    let [n2, r2] = this.lay.spots.plots[t2.plot];
    this.flash(n2 * 32, (r2 - 0.3) * 32, 2.4 * Us * 32, 13172696), this.float(n2 * 32, (r2 - 0.9) * 32, I(`ui.gv.play.plus`), `#d8ffc8`), t2.done();
  }
  startFish(e5, t2) {
    if (this.care || this.fish || t2() <= 0) return false;
    let n2 = this.need(`prop/gvFishShadow`) ? this.scene.add.image(0, 0, `prop/gvFishShadow`).setScale(Hs).setAlpha(0).setDepth(-27) : this.scene.add.ellipse(0, 0, 28.8, 11.2, 2056038, 0.55).setAlpha(0).setDepth(-27);
    return this.fish = { shadow: n2, bite: 0, next: performance.now() + 300, cast: e5, left: t2 }, this.label = this.scene.add.text(this.lay.pond.x * 32, (this.lay.pond.y - this.lay.pond.ry - 0.4) * 32, ``, { fontFamily: K(), fontStyle: `900`, fontSize: `13px`, color: `#fff6d8`, stroke: Ws, strokeThickness: 4, resolution: 2 }).setOrigin(0.5, 1).setDepth(1e5), this.fishLabel(), true;
  }
  stopFish() {
    let e5 = this.fish;
    e5 && (this.fish = null, this.scene.tweens.killTweensOf(e5.shadow), e5.shadow.destroy(), this.label?.destroy(), this.label = null);
  }
  fishLabel() {
    this.say = () => I(`ui.gv.play.fishLeft`, { n: this.fish?.left() ?? 0 }), this.label?.setText(this.say());
  }
  pondAt() {
    let e5 = Math.random() * Math.PI * 2, t2 = Math.sqrt(Math.random()) * 0.7;
    return [this.lay.pond.x + Math.cos(e5) * t2 * this.lay.pond.rx, this.lay.pond.y + Math.sin(e5) * t2 * this.lay.pond.ry];
  }
  fishStep(e5) {
    let t2 = this.fish, n2 = t2.shadow;
    if (t2.left() <= 0) {
      this.stopFish();
      return;
    }
    if (t2.bite && e5 > t2.bite + Ys) {
      t2.bite = 0, t2.next = e5 + 900, this.scene.tweens.add({ targets: n2, alpha: 0, duration: 260 });
      return;
    }
    if (!t2.bite && e5 >= t2.next && n2.alpha === 0) {
      let [e6, r2] = this.pondAt(), [i2, a2] = this.pondAt(), o2 = Js[0] + Math.random() * (Js[1] - Js[0]);
      n2.setPosition(e6 * 32, r2 * 32).setScale(n2 instanceof q.GameObjects.Image ? Hs : 1).setRotation(Math.atan2(a2 - r2, i2 - e6) + Math.PI / 2), this.scene.tweens.add({ targets: n2, alpha: 0.85, duration: 300 }), this.scene.tweens.add({ targets: n2, x: i2 * 32, y: a2 * 32, duration: o2, ease: `Sine.easeInOut`, onComplete: () => {
        if (this.fish !== t2) return;
        t2.bite = performance.now();
        let e7 = n2 instanceof q.GameObjects.Image ? Hs : 1;
        this.scene.tweens.add({ targets: n2, scale: e7 * 1.35, duration: 160, yoyo: true, repeat: 1 }), M.sfx(`gv-fish-up`), this.ripple(n2.x, n2.y);
      } }), t2.next = 1 / 0;
    }
  }
  fishHit(e5, t2) {
    let n2 = this.fish, r2 = n2.shadow;
    return S(e5, t2, 0.5, this.lay) ? !n2.bite || Math.hypot(r2.x / 32 - e5, r2.y / 32 - t2) > 1.1 || (n2.bite = 0, n2.next = performance.now() + 1100, this.scene.tweens.killTweensOf(r2), r2.setAlpha(0), M.sfx(`gv-fish`), this.splash(r2.x, r2.y), this.caught = { x: r2.x, y: r2.y, at: performance.now() }, n2.cast(true), this.scene.time.delayedCall(700, () => this.fishLabel()), true) : false;
  }
  caught = null;
  splash(e5, t2) {
    this.ripple(e5, t2);
  }
  land(e5, t2) {
    let n2 = this.caught;
    if (this.caught = null, !n2 || performance.now() - n2.at > 4e3) return;
    let r2 = e5 === `camly` ? `prop/gvKoi` : `prop/gvLinhNgu`, i2 = e5 === `camly` ? `icon/cam-ly` : `icon/linh-ngu`;
    if (W() || !this.need(r2)) {
      this.fly(i2, n2.x, n2.y, t2.x, t2.y);
      return;
    }
    let a2 = this.scene.add.image(n2.x, n2.y, r2).setOrigin(0.5, 1).setScale(Hs * 1.6).setDepth(n2.y + 32);
    e5 === `camly` && this.flash(n2.x, n2.y - 25.6, 70.4, 16767400), this.scene.tweens.add({ targets: a2, y: n2.y - 35.2, duration: 300, ease: `Quad.easeOut`, yoyo: true, onComplete: () => {
      a2.destroy(), this.fly(i2, n2.x, n2.y - 12.8, t2.x, t2.y);
    } });
  }
  syncEvents(e5) {
    let t2 = new Set(e5.map((e6) => e6.i));
    for (let [e6, n2] of this.evs) t2.has(e6) || (this.scene.tweens.killTweensOf(n2.img), this.flash(n2.img.x, n2.img.y - 16, 44.8, 16774064), n2.img.destroy(), this.evs.delete(e6));
    for (let t3 of e5) {
      if (this.evs.has(t3.i) || !this.need(Gs[t3.k])) continue;
      let [e6, n2] = this.lay.ev[t3.spot], r2 = this.scene.add.image(e6 * 32, n2 * 32, Gs[t3.k]).setOrigin(0.5, 0.95).setScale(Hs).setDepth(n2 * 32);
      this.evs.set(t3.i, { e: t3, img: r2, taps: 0 }), M.sfx(`gv-ev`), W() || (r2.setScale(Hs * 0.7).setAlpha(0), this.scene.tweens.add({ targets: r2, scale: Hs, alpha: 1, duration: 320, ease: `Back.easeOut` }));
    }
  }
  pickEvent(e5, t2) {
    for (let n2 of this.evs.values()) if (Math.abs(n2.img.x / 32 - e5) < 0.8 && t2 < n2.img.y / 32 + 0.3 && t2 > n2.img.y / 32 - 1.6) return n2.e;
    return null;
  }
  tapEvent(e5) {
    let t2 = this.evs.get(e5);
    return t2 ? t2.e.k !== `yeu` || (t2.taps++, M.sfx(`gv-shoo`), W() || this.scene.tweens.add({ targets: t2.img, x: t2.img.x + (t2.taps % 2 ? 0.5 : -0.5) * 32, y: t2.img.y - 4.8, duration: 180, ease: `Quad.easeOut` }), this.float(t2.img.x, t2.img.y - 41.6, `${t2.taps}/3`, `#ffe8a8`), t2.taps >= 3) : false;
  }
  down(e5, t2) {
    return this.care ? this.careHit(e5, t2) ? true : (this.finishCare(false), false) : this.fish ? this.fishHit(e5, t2) ? true : (this.stopFish(), false) : false;
  }
  move(e5, t2, n2) {
    let r2 = this.care;
    if (r2 && r2.kind === 2 && n2 && this.careHit(e5, t2), r2 && r2.kind === 1 && r2.holding && n2) {
      let [n3, i2] = this.lay.spots.plots[r2.plot];
      r2.holding = Math.abs(e5 - n3) < 1.4 * Us + 0.4 && Math.abs(t2 - i2) < 1.1 * Us + 0.4;
    }
  }
  up() {
    this.care && (this.care.holding = false);
  }
  update(e5, t2) {
    let n2 = this.care;
    if (n2) {
      if (e5 > n2.until) {
        this.finishCare(false);
        return;
      }
      if (n2.kind === 1 && n2.ring) {
        n2.holding && (n2.fill = Math.min(1, n2.fill + t2 / qs), Math.random() < 0.35 && this.drop(n2.plot));
        let [e6, r2] = this.lay.spots.plots[n2.plot], i2 = e6 * 32, a2 = (r2 - 0.15) * 32, o2 = 19.84;
        n2.ring.clear().lineStyle(5, 1779024, 0.55).strokeCircle(i2, a2, o2).lineStyle(4, 7327999, 1).beginPath().arc(i2, a2, o2, -Math.PI / 2, -Math.PI / 2 + n2.fill * Math.PI * 2).strokePath(), n2.fill >= 1 && this.finishCare(true);
      }
    }
    this.fish && this.fishStep(e5);
  }
  fly(e5, t2, n2, r2, i2) {
    if (W() || !this.scene.textures.exists(e5)) return;
    let a2 = this.scene.add.image(t2, n2, e5).setDisplaySize(25.6, 25.6).setDepth(99999);
    this.scene.tweens.add({ targets: a2, x: r2, y: i2 - 25.6, scale: a2.scale * 0.5, duration: 520, ease: `Cubic.easeIn`, onComplete: () => a2.destroy() });
  }
  drop(e5) {
    if (W() || !this.scene.textures.exists(`p:dot`)) return;
    let [t2, n2] = this.lay.spots.plots[e5], r2 = (t2 + (Math.random() - 0.5) * 1.2 * Us) * 32, i2 = (n2 - 0.9) * 32, a2 = this.scene.add.image(r2, i2, `p:dot`).setTint(8378623).setScale(0.5).setDepth(n2 * 32 + 64);
    this.scene.tweens.add({ targets: a2, y: i2 + 25.6, alpha: 0, duration: 420, ease: `Quad.easeIn`, onComplete: () => a2.destroy() });
  }
  ripple(e5, t2) {
    if (W()) return;
    let n2 = this.scene.add.ellipse(e5, t2, 12.8, 5.12).setStrokeStyle(2, 15268863, 0.9).setDepth(-26);
    this.scene.tweens.add({ targets: n2, scaleX: 3, scaleY: 3, alpha: 0, duration: 650, ease: `Quad.easeOut`, onComplete: () => n2.destroy() });
  }
  flash(e5, t2, n2, r2) {
    if (W() || !this.scene.textures.exists(`p:glow`)) return;
    let i2 = this.scene.add.image(e5, t2, `p:glow`).setDisplaySize(n2, n2).setTint(r2).setAlpha(0).setDepth(t2 + n2 * 0.5);
    this.scene.tweens.add({ targets: i2, alpha: 0.95, duration: 90, ease: `Quad.easeOut`, yoyo: true, hold: 80, onComplete: () => i2.destroy() });
  }
  float(e5, t2, n2, r2) {
    let i2 = this.scene.add.text(e5, t2, n2, { fontFamily: K(), fontStyle: `900`, fontSize: `14px`, color: r2, stroke: Ws, strokeThickness: 5, resolution: 2 }).setOrigin(0.5, 1).setDepth(1e5);
    this.scene.tweens.add({ targets: i2, y: t2 - 26, alpha: { from: 1, to: 0 }, duration: 1e3, ease: `Quad.easeIn`, onComplete: () => i2.destroy() });
  }
  hint(e5, t2, n2) {
    this.label?.destroy(), this.say = n2, this.label = this.scene.add.text(e5, t2 - 40, n2(), { fontFamily: K(), fontStyle: `900`, fontSize: `13px`, color: `#fff6d8`, stroke: Ws, strokeThickness: 4, resolution: 2 }).setOrigin(0.5, 1).setDepth(1e5);
  }
  destroy() {
    this.unLoc(), this.finishCare(false), this.stopFish();
    for (let e5 of this.evs.values()) e5.img.destroy();
    this.evs.clear();
  }
}, Zs = (e5) => e5.endsWith(`Gac`) ? `gate` : e5.endsWith(`Luyen`) ? `train` : e5.endsWith(`Hau`) ? `attend` : void 0;
function Qs(e5, t2, n2, r2) {
  if (e5 === `gate`) return r2 > 4 && (t2.near = false), r2 > 3 || t2.near ? null : (t2.near = true, { bow: 1200, focus: false });
  if (n2 < t2.at) return null;
  let i2 = t2.n++;
  return e5 === `train` ? (t2.at = n2 + (i2 % 3 == 2 ? 2400 : 550), { atk: i2 % 3 }) : (t2.at = n2 + 6e3 + i2 * 1700 % 3e3, { bow: 1600, focus: i2 % 2 == 1 });
}
function $s(e5, t2, n2) {
  let r2 = t2.id === `envoy` ? `envoy:${n2}` : t2.id, i2 = xr(t2.id), a2 = new oi(e5, { id: `npc:${t2.id}`, kind: `npc`, texture: Cr(t2.id, n2), frames: !!i2, ...i2 && { anim: i2, atk: G(i2, `atk`), act: G(i2, `act`) }, name: V.npc(r2), sub: V.npcTitle(r2), nameColor: `#ffe08a`, x: t2.x, y: t2.y });
  return a2.labelLocale = F.locale, a2.showBar = false, a2;
}
var ec = class {
  list = [];
  clear() {
    this.list = [];
  }
  add(e5, t2, n2) {
    let r2 = xr(t2.id) ? Zs(t2.id) : void 0;
    if (!r2) return;
    let [i2, a2] = tc(r2, t2, n2);
    e5.faceTowards(i2, a2), this.list.push({ v: e5, role: r2, s: { at: 0, n: 0, near: false }, tx: i2, ty: a2 });
  }
  tick(e5, t2) {
    for (let n2 of this.list) {
      let r2 = Qs(n2.role, n2.s, e5, t2 ? Math.hypot(t2.x - n2.v.x / 32, t2.y - n2.v.y / 32) : 1 / 0);
      r2 && `atk` in r2 ? n2.v.attack(e5, n2.tx, n2.ty, { row: r2.atk, ms: 420 }) : r2 && n2.v.bow(e5, r2.bow, r2.focus ? Hr.sealHold : Hr.seal);
    }
  }
};
function tc(e5, t2, n2) {
  return (e5 === `gate` ? n2.portals.map((e6) => [e6.x + e6.w / 2, e6.y + e6.h / 2]) : e5 === `train` ? n2.features.flatMap((e6) => e6.k === `prop` && e6.key === `trainingDummy` ? [[e6.x + e6.w / 2, e6.y + e6.h / 2]] : []) : n2.npcs.filter((e6) => e6.id.startsWith(`master_`)).map((e6) => [e6.x, e6.y])).reduce((e6, n3) => Math.hypot(n3[0] - t2.x, n3[1] - t2.y) < Math.hypot(e6[0] - t2.x, e6[1] - t2.y) ? n3 : e6, [t2.x, t2.y + 50]);
}
var nc = { w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1], a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0] }, rc = 46;
function ic(e5, t2, n2, r2 = 8) {
  let i2 = Math.floor(t2), a2 = Math.floor(n2);
  if (!ue(e5, i2, a2)) return [t2, n2];
  for (let t3 = 1; t3 <= r2; t3++) for (let n3 = -t3; n3 <= t3; n3++) for (let r3 = -t3; r3 <= t3; r3++) if (Math.max(Math.abs(r3), Math.abs(n3)) === t3 && !ue(e5, i2 + r3, a2 + n3)) return [i2 + r3 + 0.5, a2 + n3 + 0.5];
  return null;
}
var ac = 0.14, oc = 0.85, sc = class {
  pos = { x: 0, y: 0 };
  epoch = 1;
  moving = false;
  keys = /* @__PURE__ */ new Set();
  stick = { x: 0, y: 0 };
  path = [];
  goal = null;
  get fighting() {
    return this.goal?.kind === `attack` || this.goal?.kind === `cast`;
  }
  lastSend = 0;
  sent = { x: 0, y: 0 };
  prediction = new MovementPrediction();
  repathAt = 0;
  portalAt = 0;
  tranMonTried = false;
  steering = false;
  manualInput = false;
  autoOffPending = false;
  wasAuto = false;
  map;
  mapId;
  q;
  onKey = (e5) => this.key(e5, true);
  offKey = (e5) => this.key(e5, false);
  clear = () => {
    this.keys.clear(), this.stick = { x: 0, y: 0 };
  };
  constructor(e5, t2, n2) {
    this.mapId = e5, this.map = mn(e5), this.q = n2, this.pos = { ...t2 }, this.sent = { ...t2 }, window.addEventListener(`keydown`, this.onKey), window.addEventListener(`keyup`, this.offKey), window.addEventListener(`blur`, this.clear);
  }
  destroy() {
    window.removeEventListener(`keydown`, this.onKey), window.removeEventListener(`keyup`, this.offKey), window.removeEventListener(`blur`, this.clear);
  }
  key(e5, t2) {
    let n2 = e5.target;
    if (t2 && n2 && (n2.tagName === `INPUT` || n2.tagName === `TEXTAREA`)) return;
    let r2 = e5.key.toLowerCase();
    nc[r2] && (t2 ? (this.keys.add(r2), e5.preventDefault()) : this.keys.delete(r2));
  }
  setStick(e5, t2) {
    let n2 = Math.hypot(e5, t2);
    this.stick = n2 > 1 ? { x: e5 / n2, y: t2 / n2 } : { x: e5, y: t2 };
  }
  get stickOn() {
    return Math.hypot(this.stick.x, this.stick.y) > ac;
  }
  get speed() {
    let modifier = 0;
    for (let effect of this.activeEffects()) {
      let def = le[effect.id];
      modifier += (def?.mods?.speedPct ?? 0) * (def?.perStack ? effect.stacks ?? 1 : 1);
    }
    return Math.max(0, Math.min(30, (L.stats?.speed ?? 4.6) * (1 + modifier)));
  }
  get sect() {
    return L.sect;
  }
  blocked() {
    return !!L.casting || this.activeEffects().some((effect) => le[effect.id]?.stun || le[effect.id]?.root);
  }
  activeEffects() {
    let now = Pt(), effects = L.effects ?? [];
    return (Array.isArray(effects) ? effects : Object.values(effects)).filter((effect) => effect && (effect.until ?? effect.ends ?? 0) > now);
  }
  get awaitingMove() {
    // Older servers publish position patches without individual input replies.
    // Waiting for those replies would keep auto combat at the last manual pose.
    return this.q.moveAck?.() === true && this.prediction.pending;
  }
  acknowledge(packet) {
    if (!Number.isFinite(packet.x) || !Number.isFinite(packet.y)
      || !this.prediction.canAcknowledge(packet.s)
      || packet.e !== void 0 && packet.e !== this.epoch) return false;
    Number.isFinite(packet.now) && syncServerClock(packet.now);
    let position = this.prediction.acknowledge(packet, (from, step) => {
      this.pos = { ...from };
      if (L.hp <= 0 || this.blocked()) return this.pos;
      let distance = Math.hypot(step.dx, step.dy), budget = this.speed * step.seconds;
      let scale = distance > 0 ? Math.min(1, budget / distance) : 0;
      this.moveBy(step.dx * scale, step.dy * scale);
      return { ...this.pos };
    });
    if (!position) return false;
    this.pos = position;
    if (!this.prediction.pending) this.sent = { ...position };
    return true;
  }
  correct(e5) {
    if (!Number.isFinite(e5.x) || !Number.isFinite(e5.y)) return false;
    if (e5.s !== void 0 && (!this.prediction.canAcknowledge(e5.s)
      || e5.e !== void 0 && e5.e !== this.epoch)) return false;
    Number.isFinite(e5.now) && syncServerClock(e5.now);
    if (Object.hasOwn(e5, `effects`)) {
      let entries = Array.isArray(e5.effects) ? e5.effects.map((effect) => [effect?.id, effect]) : Object.entries(e5.effects ?? {});
      L.effects = entries.filter(([, effect]) => effect && typeof effect === `object`).map(([id, effect]) => ({ ...effect, id: effect.id ?? id, until: effect.until ?? effect.ends ?? 0, ends: effect.ends ?? effect.until ?? 0, stacks: effect.stacks ?? 1 }));
    }
    Number.isFinite(e5.speed) && (L.stats = { ...L.stats, speed: e5.speed });
    let teleport = e5.teleport === true || e5.k === `blink` || e5.k === `teleport`;
    if (e5.s !== void 0 && !teleport) {
      this.acknowledge(e5);
      e5.reason === `body_collision` && (this.path = [], this.stuck = true, this.repathAt = performance.now() + 200);
    } else {
      this.prediction.reset();
      this.pos = { x: e5.x, y: e5.y }, this.sent = { ...this.pos }, this.path = [], this.repathAt = 0, this.moving = false;
      teleport && e5.e === void 0 && this.epoch++;
    }
    Number.isSafeInteger(e5.e) && (this.epoch = e5.e);
    return true;
  }
  manual() {
    L.auto && (this.autoOffPending = true, U(`auto`, { on: false }));
  }
  cancelCombat() {
    let target = B.target && B.target.kind !== `npc`, active = !!L.auto || this.fighting || target;
    this.manual(), this.stop();
    if (active) {
      target && (B.target = null);
      U(`target`, { id: null });
    }
  }
  takeOver() {
    (this.autoNav || B.autoPath) && (this.autoNav = false, B.autoPath = ``, B.autoMap = null);
  }
  moveTo(e5, t2, n2 = false, r2 = false, i2) {
    this.cancelCombat(), n2 || this.takeOver(), this.autoNav = n2;
    let a2 = ic(this.map, e5, t2);
    if (!a2) {
      this.stop(), B.hint = I(`ui.hint.noReach`);
      return;
    }
    this.goal = { kind: `point`, x: a2[0], y: a2[1], fight: r2, hunt: i2 }, this.path = [], this.repathAt = 0;
  }
  pickAt = 0;
  selectTarget(e5) {
    B.target = { id: e5, kind: `monster` }, U(`target`, { id: e5 }), this.pickAt = performance.now(), L.auto && (this.takeOver(), this.stop());
  }
  attack(e5) {
    this.selectTarget(e5), (!L.auto || this.autoOffPending) && (this.takeOver(), this.goal = { kind: `attack`, id: e5 }, this.repathAt = 0);
  }
  talk(e5, t2 = false) {
    this.cancelCombat(), t2 || this.takeOver(), this.autoNav = t2, this.goal = { kind: `npc`, id: e5 }, this.repathAt = 0;
  }
  autoNav = false;
  get pathing() {
    return this.autoNav && (this.goal?.kind === `point` || this.goal?.kind === `npc`);
  }
  get dest() {
    return this.goal?.kind === `point` ? this.goal : null;
  }
  castSkill(e5) {
    let t2 = ir(e5);
    if (!t2) return;
    if (t2.basic) {
      this.strike();
      return;
    }
    if (t2.needTarget && this.cantHit()) return;
    let n2 = B.target && this.q.monsterPos(B.target.id) ? B.target.id : void 0;
    if (t2.needTarget && !n2) {
      if (n2 = this.seekTarget(t2.range + 3) ?? void 0, !n2) {
        B.hint = I(`ui.hint.noTargetTap`);
        return;
      }
      this.selectTarget(n2);
    }
    if (!t2.needTarget) {
      U(`cast`, t2.ally && n2 ? { id: e5, target: n2 } : { id: e5 });
      return;
    }
    let r2 = this.q.monsterPos(n2);
    if (r2) {
      if (m(this.pos, r2) <= t2.range - 0.2 && !Mn(this.pos)) {
        this.flush(true), U(`cast`, { id: e5, target: n2 }), this.goal = { kind: `attack`, id: n2 };
        return;
      }
      this.goal = { kind: `cast`, skill: e5, id: n2 }, this.repathAt = 0;
    }
  }
  strike() {
    if (this.cantHit()) return;
    let e5 = (B.target && this.q.monsterPos(B.target.id) ? B.target.id : null) ?? this.seekTarget(Math.max(8, p[this.sect].attack.range + 3));
    if (!e5) {
      B.hint = I(`ui.hint.noTargetTap`);
      return;
    }
    this.attack(e5);
  }
  cantHit() {
    let e5 = B.target;
    return !e5 || !this.q.stranger(e5.id) ? false : (B.hint = !Dn() && !yn() ? I(`ui.pk.noPk`) : !hn() && (L.pk?.mode ?? `peace`) === `peace` ? I(`ui.hint.pkPeace`, { mode: I(`ui.pk.mode.peace`) }) : I(`ui.hint.pkCant`), true);
  }
  seekTarget(e5) {
    return this.q.nearestMonster(this.pos, e5);
  }
  stop() {
    this.goal = null, this.path = [];
  }
  stuck = false;
  planPath(e5, t2) {
    let n2 = ve(this.map, this.pos.x, this.pos.y, e5, t2, 8e3);
    this.path = n2 ? n2.length ? this.stuck ? n2 : fe(this.map, this.pos.x, this.pos.y, n2) : [[e5, t2]] : [], this.stuck = false, n2 && this.path.length && this.path[this.path.length - 1] && [e5, t2].every(Number.isFinite) && !this.isBlockedAt(e5, t2) && (this.path[this.path.length - 1] = [e5, t2]);
  }
  isBlockedAt(e5, t2) {
    return terrainBodyBlocked(this.map, e5, t2, PLAYER_BODY_RADIUS);
  }
  moveBy(dx, dy) {
    // Short terrain steps also prevent crossing a wall after a long frame.
    let steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 0.2));
    for (let step = 0; step < steps; step++) {
      let [x, y] = Ce(this.map, this.pos.x, this.pos.y, dx / steps, dy / steps, PLAYER_BODY_RADIUS);
      let next = this.q.resolveMove?.(this.pos, { x, y }) ?? { x, y };
      if (Math.hypot(next.x - this.pos.x, next.y - this.pos.y) < 1e-8) break;
      this.pos.x = next.x, this.pos.y = next.y;
    }
  }
  update(e5, t2) {
    e5 = Math.max(0, Math.min(0.24, e5));
    let manualInput = !!(this.keys.size || this.stickOn);
    manualInput && !this.manualInput && this.cancelCombat(), this.manualInput = manualInput;
    !L.auto && (this.autoOffPending = false);
    if (L.auto && !this.wasAuto && !this.autoOffPending && (this.pathing ? this.manual() : this.stop()), this.wasAuto = !!L.auto, L.auto) {
      let e6 = this.goal?.kind === `point` || this.goal?.kind === `npc`, t3 = !!(this.keys.size || this.stickOn || e6), n3 = this.q.serverPos();
      if (!t3) {
        this.steering || this.prediction.steps.length ? (this.steering = false, this.flush(true, t2)) : !this.awaitingMove && n3 && (this.pos = { ...n3 }, this.sent = { ...n3 }), this.moving = false, this.hint();
        return;
      }
      n3 && !this.awaitingMove && !this.steering && !this.pathing && (this.pos = { ...n3 }, this.sent = { ...n3 }), this.steering = true;
    } else this.steering = false;
    let n2 = L.hp !== void 0 && L.hp <= 0, r2 = this.pos.x, i2 = this.pos.y;
    if (!n2 && !this.blocked()) {
      let n3 = 0, r3 = 0, i3 = 1;
      for (let e6 of this.keys) {
        let t3 = nc[e6];
        t3 && (n3 += t3[0], r3 += t3[1]);
      }
      if (!n3 && !r3 && this.stickOn && (n3 = this.stick.x, r3 = this.stick.y, i3 = Math.min(1, Math.hypot(n3, r3) / oc)), n3 || r3) {
        this.path = [], this.goal = null, this.takeOver();
        let t3 = Math.hypot(n3, r3), a3 = this.speed * e5 * i3;
        this.moveBy(n3 / t3 * a3, r3 / t3 * a3);
      } else this.reach = 1 / 0, this.pursue(t2), this.follow(Math.min(this.speed * e5, this.reach), t2);
    }
    let a2 = cn(this.mapId);
    if (a2) {
      let e6 = vt(a2, this.pos);
      e6 !== this.pos && (this.pos = { ...e6 });
    }
    this.prediction.track(this.pos.x - r2, this.pos.y - i2, e5);
    this.moving = Math.hypot(this.pos.x - r2, this.pos.y - i2) > 5e-4, t2 - this.lastSend >= rc && this.flush(false, t2), this.checkPortal(t2), this.hint();
  }
  pursue(e5) {
    let t2 = this.goal;
    if (!t2) return;
    if (t2.kind === `point`) {
      if (!this.path.length && e5 >= this.repathAt) {
        if (m(this.pos, t2) < 0.3) {
          t2.fight && (this.flush(true), U(`auto`, t2.hunt ? { on: true, hunt: t2.hunt } : { on: true })), this.goal = null;
          return;
        }
        this.repathAt = e5 + 1e3, this.planPath(t2.x, t2.y), this.path.length || (this.goal = null, B.hint = I(`ui.hint.noRoute`));
      }
      return;
    }
    let n2 = t2.kind === `npc` ? this.q.npcPos(t2.id) : this.q.monsterPos(t2.id ?? ``);
    if (!n2) {
      this.goal = null;
      return;
    }
    let r2 = m(this.pos, n2), i2 = t2.kind === `npc` ? tt : t2.kind === `cast` ? (ir(t2.skill)?.range ?? 0) - 0.3 : p[this.sect].attack.range - 0.25, a2 = t2.kind !== `npc` && Mn(this.pos);
    if (r2 <= i2 && !a2) {
      if (this.path = [], t2.kind === `npc`) {
        if (this.autoNav && nn()) return;
        this.goal = null, lr(t2.id);
      } else t2.kind === `cast` && t2.id && (this.flush(true), U(`cast`, { id: t2.skill, target: t2.id }), this.goal = { kind: `attack`, id: t2.id });
      return;
    }
    if (t2.kind !== `npc` && (this.reach = a2 ? 1 / 0 : r2 - i2), t2.kind !== `npc` && r2 < 4 && pe(this.map, this.pos.x, this.pos.y, n2.x, n2.y, 0.32)) this.path = [[n2.x, n2.y]];
    else if (e5 >= this.repathAt) {
      this.repathAt = e5 + 350;
      let r3 = t2.kind === `npc` ? [n2.x, n2.y] : xe(this.map, n2.x, n2.y, this.pos.x, this.pos.y);
      r3 && this.planPath(r3[0], r3[1]);
    }
  }
  reach = 1 / 0;
  follow(e5, now = performance.now()) {
    for (; e5 > 0 && this.path.length; ) {
      let t2 = this.path[0];
      if (!t2) {
        this.path = [];
        break;
      }
      let [n2, r2] = t2, i2 = n2 - this.pos.x, a2 = r2 - this.pos.y, o2 = Math.hypot(i2, a2);
      if (o2 < 1e-8) {
        this.path.shift();
        continue;
      }
      let distance = Math.min(o2, e5), targetX = this.pos.x + i2 / o2 * distance, targetY = this.pos.y + a2 / o2 * distance;
      this.moveBy(i2 / o2 * distance, a2 / o2 * distance);
      if (Math.hypot(this.pos.x - targetX, this.pos.y - targetY) > 1e-5) {
        this.path = [], this.stuck = true, this.repathAt = now + 200;
        break;
      }
      e5 -= distance;
      o2 <= distance + 1e-8 && this.path.shift();
    }
  }
  flush(e5, t2 = performance.now()) {
    // Coalesce tiny steps while moving, but commit the final unsent step at
    // rest. Otherwise prediction can wait forever after the last waypoint.
    if (!e5 && Math.hypot(this.pos.x - this.sent.x, this.pos.y - this.sent.y) < 0.01
      && (this.moving || !this.prediction.steps.length)) return true;
    this.lastSend = t2;
    let sequence = this.prediction.sequence + 1;
    if (U(`pos`, { x: +this.pos.x.toFixed(3), y: +this.pos.y.toFixed(3), e: this.epoch, s: sequence }, e5 ? { reliable: true } : void 0) === false) return false;
    this.prediction.sent(sequence, this.pos.x, this.pos.y);
    this.sent = { ...this.pos };
    return true;
  }
  checkPortal(e5) {
    let t2 = De[this.mapId], n2 = t2 ? ot(t2, this.sect) : [], r2 = n2.findIndex((e6) => Ae(this.pos.x, this.pos.y, e6)), i2 = n2[r2], a2 = i2?.to === Ne;
    if (a2 || (this.tranMonTried = false, er.stepOffGate && (er.stepOffGate = false)), !(!i2 || e5 < this.portalAt || a2 && (this.tranMonTried || er.stepOffGate))) {
      if (this.portalAt = e5 + 1500, !cr(i2)) {
        B.hint = pr(i2);
        return;
      }
      this.tranMonTried = a2, this.flush(true), U(`portal`, { index: r2 });
    }
  }
  hint() {
    let e5 = ``, t2 = 2.6;
    for (let n2 of De[this.mapId]?.npcs ?? []) {
      let r2 = m(this.pos, n2);
      r2 < t2 && (t2 = r2, e5 = this.q.npcDown(n2.id) ? I(`ui.hint.talkFarewell`, { name: Bn(n2.id, this.sect) }) : I(`ui.hint.talkTo`, { name: Bn(n2.id, this.sect) }));
    }
    e5 !== B.hint && (e5 || B.hint.startsWith(`F  `)) && (B.hint = e5);
  }
  interact() {
    let e5 = null, t2 = 2.6;
    for (let n2 of De[this.mapId]?.npcs ?? []) {
      let r2 = m(this.pos, n2);
      r2 < t2 && (t2 = r2, e5 = n2.id);
    }
    e5 && lr(e5);
  }
}, cc = { "prop/coTieu": 0.76, "prop/coTieuGiao": 0.5 }, lc = { post: [[-1.6, -2.3, 1.2, 0.5], [-0.8, 0.5, 1.2, 1.5]], dinh: [...Ve.dinh, [-2.4, -3.6, 2.4, -1.8]], stop: [[-2.2, -3.95, 2.2, 1.2]] };
function uc(e5, t2, n2, r2 = true) {
  let { posts: i2, dinh: a2 } = Ie(t2), o2 = [...t2.stations, t2.len].map((e6) => Re(t2, e6)), s2 = [...i2.flatMap((e6) => lc.post.map((t3) => [e6, t3])), ...lc.dinh.map((e6) => [a2, e6]), ...o2.flatMap((e6) => lc.stop.map((t3) => [e6, t3]))], c2 = n2.filter((e6) => {
    let t3 = e6;
    if (!t3.visible || !t3.texture?.key.startsWith(`prop/`) || t3.displayHeight >= 51.2) return false;
    let n3 = t3.x / 32, r3 = t3.y / 32;
    return s2.some(([e7, [t4, i3, a3, o3]]) => n3 >= e7.x + t4 && n3 <= e7.x + a3 && r3 >= e7.y + i3 && r3 <= e7.y + o3);
  }), l2 = [...c2, ...c2.map((e6) => e6.getData(`shadow`)).filter((e6) => !!e6)];
  for (let e6 of l2) e6.setVisible(false);
  let u2 = (t3, n3, i3, a3) => {
    let o3 = e5.add.image(t3 * 32, n3 * 32, i3).setOrigin(cc[i3], 0.95).setDepth(n3 * 32), s3 = a3 / o3.height;
    return r2 ? (o3.setScale(s3 * 0.3), e5.tweens.add({ targets: o3, scale: s3, duration: 420, ease: `Back.easeOut` })) : o3.setScale(s3), o3;
  }, d2 = i2.map((e6) => u2(e6.x, e6.y, `prop/coTieu`, 72)), f2 = u2(a2.x, a2.y, `prop/coTieuGiao`, 120);
  return { posts: d2, dinh: f2, destroy() {
    for (let e6 of l2) e6.active && e6.setVisible(true);
    for (let e6 of [...d2, f2]) e6.destroy();
  } };
}
var dc = { phone: 0.42, tablet: 0.44 };
function fc(e5, t2, n2, r2) {
  let i2 = dc[e5];
  return i2 && n2 > t2 ? (0.5 - i2) * n2 / r2 : 0;
}
var pc = { phone: [260, 270], tablet: [110, 250] };
function mc(e5, t2, n2, r2, i2) {
  let a2 = pc[e5];
  return a2 && n2 > t2 ? [a2[0] * i2 / r2, a2[1] * i2 / r2] : [0, 0];
}
function hc(e5, t2, n2, r2) {
  let i2 = [...t2].filter((t3) => Math.abs(t3.x - e5.x) < t3.hw + e5.hw), a2 = 0;
  for (let t3 = 0; t3 < 4; t3++) {
    let t4 = a2;
    for (let r3 of i2) e5.bot - a2 > r3.top && e5.top - a2 < r3.bot && (t4 = Math.max(t4, e5.bot - r3.top + n2));
    if (t4 === a2 || (a2 = Math.min(r2, t4), a2 === r2)) break;
  }
  return a2;
}
function gc(e5, t2, n2, r2) {
  let i2 = e5.plateHalfW(), a2 = e5.plateLift, o2 = [];
  if (i2 && e5.c.visible) for (let n3 of t2) {
    let t3 = n3 === e5 || !n3.c.visible ? 0 : n3.plateHalfW();
    t3 && Math.abs(n3.x - e5.x) < t3 + i2 && o2.push({ x: n3.x, hw: t3, top: n3.y + n3.plateTop(true), bot: n3.y + n3.plateBottom() });
  }
  let s2 = o2.length ? hc({ x: e5.x, hw: i2, top: e5.y + e5.plateTop(true) + a2, bot: e5.y + e5.plateBottom() + a2 }, o2, 2 / n2, 70 / n2) : 0;
  e5.liftPlate(Math.abs(s2 - a2) < 0.5 ? s2 : a2 + (s2 - a2) * (1 - Math.exp(-r2 / 70)));
}
var _c = /^(char|anim|walk|atk|atkv|act|idle|back|mob|pet|puppet|npc)\//, vc = new Set(Object.values(ri).flat()), yc = /^(big|cutin|phap)\//, bc = 3e4, xc = 2e4, Sc = /* @__PURE__ */ new Set([Qe.MEDITATE, Qe.BREAKTHROUGH, Qe.TRIBULATION]), Cc = 160, wc = 100, Tc = 1500, Ec = 2e4, Dc = 5e3, Oc = /^(char|anim|walk|atk|atkv|act|idle)\//, kc = /^(walk|atk|atkv|act)\//, Ac = `*effect-icons`, jc = 10, Mc = /^(title\/|vfx\/(sigil|aura|gearAura|lotusSeat|breakthroughAura|stormCloud|goldenCore|miniSword|spiritChild|immortalRibbon|cloudPuff|titleCrest|sunMandorla|thunderHalo|moonDisk|haloDisk|vcBeetle|ltMountainSeal|ltKimThan|ltIronCloth|[a-z]+Orb$|[a-zA-Z]+Disk$))/;
function Nc(e5) {
  let t2 = ``, n2 = 0;
  return e5.forEach((e6, r2) => {
    let i2 = le[r2];
    if (i2?.kind !== `debuff`) return;
    let a2 = (i2.mods?.speedPct ?? 0) * (i2.perStack ? e6.stacks : 1), o2 = i2.stun ? 4 : i2.root ? 3 : i2.silence ? 2 : +(a2 <= -0.15);
    o2 > n2 && (n2 = o2, t2 = r2);
  }), t2;
}
var Pc = 1e3, Fc = 0.85, Ic = { lg_lyMoUyen: [`lgLotusAnim`, `lyMoUyen`], lg_tuyetKy: [`lgThunderAnim`, `tuyetKy`], lg_tieuPham: [`lgSoulAnim`, `tieuPham`], lg_vuongLam: [`lgSealAnim`, `vuongLam`] }, Lc = [-40, -10];
function Rc(e5) {
  let [t2 = ``, , n2 = `0`, r2 = ``, ...i2] = e5.split(`:`);
  return { name: i2.join(`:`) || (r2 === `${t2}-evo` ? V.petEvo(t2) : V.companion(t2)), sub: `★`.repeat(Math.max(0, Math.min(5, Number(n2) || 0))) };
}
var zc = 420, Bc = class extends q.Scene {
  mapId = ``;
  def;
  room = null;
  views = /* @__PURE__ */ new Map();
  npcs = /* @__PURE__ */ new Map();
  npcView(e5) {
    return this.npcs.get(e5);
  }
  drills = new ec();
  zones;
  vucPress;
  autoHead;
  chatHeads;
  drops;
  pickAsk = /* @__PURE__ */ new Map();
  pickWant = ``;
  thiSpawn = /* @__PURE__ */ new Map();
  kingReveal = /* @__PURE__ */ new Map();
  corpses = /* @__PURE__ */ new Map();
  fires = /* @__PURE__ */ new Map();
  altars = /* @__PURE__ */ new Map();
  sparRings = /* @__PURE__ */ new Map();
  ctrl;
  fx;
  markShown = /* @__PURE__ */ new Set();
  markLast = -1 / 0;
  markRoot = null;
  markList = [];
  markEnds = /* @__PURE__ */ new WeakMap();
  ring;
  eliteRing;
  tideField = null;
  overlay;
  lastLive = 0;
  seenScratch = /* @__PURE__ */ new Set();
  lastMarkers = 0;
  occluders = [];
  disposeGround = () => {
  };
  statue = null;
  honors = null;
  garden = null;
  play = null;
  gvPress = null;
  goDo = null;
  evAt = 0;
  editCam = ``;
  themeId = ``;
  lay = we(re);
  groundObjs = [];
  airFx = null;
  steamFx = [];
  ghostA = 0;
  covering = /* @__PURE__ */ new Set();
  fading = /* @__PURE__ */ new Set();
  ghost = null;
  hiddenAt = 0;
  hidden = false;
  mates = /* @__PURE__ */ new Set();
  selfId = ``;
  patchAt = 0;
  bodyIndex = new ActorBodyIndex();
  bodyIndexAt = -1 / 0;
  actorSync = { patch: -1, at: -1 / 0, near: 0, locale: ``, names: true, lite: false, target: void 0, focus: void 0, war: null, siege: null };
  onActorArt = (e5) => {
    (_c.test(e5) || e5.startsWith(`phap/`) || e5.startsWith(`vfx/thSword`) || vc.has(e5)) && (this.actorSync.at = -1 / 0);
  };
  post = null;
  postRequested = false;
  fpsAt = 0;
  lowFps = 0;
  statics = [];
  cullKey = ``;
  followers = /* @__PURE__ */ new Map();
  lunges = /* @__PURE__ */ new Map();
  bossPads = [];
  gateFx = null;
  gateAt = 0;
  padAt = 0;
  padAsk = 0;
  constructor() {
    super(`world`);
  }
  init(e5) {
    this.mapId = e5.mapId, this.def = oe(De, this.mapId, `bản đồ`), this.lay = we(this.mapId), this.views = /* @__PURE__ */ new Map(), this.npcs = /* @__PURE__ */ new Map(), this.zones = new _a(this), this.vucPress = new va(this), this.autoHead = new Ca(this), this.chatHeads = new Pa(this), this.drops = new Va(this), this.followers = /* @__PURE__ */ new Map(), this.lunges = /* @__PURE__ */ new Map();
    this.bodyIndex = new ActorBodyIndex(), this.bodyIndexAt = -1 / 0;
  }
  preload() {
    startupDiagnostics.mark("world-requested");
    R.loadPct = 0, performance.mark(`map:preload`), this.load.on(`progress`, (e6) => {
      R.loadPct = e6 * Fc;
    }), this.load.once(q.Loader.Events.COMPLETE, () => { performance.mark(`map:loaded`); startupDiagnostics.mark("world-assets-ready"); }), wr(this), this.load.on(q.Loader.Events.FILE_LOAD_ERROR, (e6) => {
      this.failed.has(e6.key) || console.error(`[tranh] tải hỏng ${e6.key} ← ${String(e6.url)}`), this.failed.add(e6.key), this.onActorArt(e6.key);
    });
    let e5 = L.sect ?? `thaiHu`, t2 = or.room?.state, n2 = this.selfKeys(), r2 = new Set(n2.filter((e6) => !kc.test(e6))), i2 = br(this), a2 = (e6) => Rr(e6);
    this.later = [...n2.filter((e6) => kc.test(e6)), ...i2.filter(a2), Ac, ...i2.filter((e6) => !a2(e6) && Mc.test(e6)), ...i2.filter((e6) => !a2(e6) && !Mc.test(e6))];
    for (let t3 of this.def.npcs) if (nt(t3.id, e5)) {
      r2.add(Cr(t3.id, e5));
      let n3 = xr(t3.id);
      if (n3) for (let e6 of [n3, G(n3, `idle`), G(n3, `atk`), G(n3, `act`)]) r2.add(e6);
    }
    for (let e6 of this.def.spawns) r2.add(Dr(e6.monster));
    t2?.monsters?.forEach((e6) => r2.add(Dr(e6.kind)));
    for (let e6 of Eo(this.def).steam ?? []) r2.add(e6);
    for (let e6 of Er(this.def)) r2.add(`prop/${e6}`);
    for (let e6 of r2) wt(e6) && Mr(this, e6);
    for (let e6 of Do(this.def)) this.load.image(`prop/${e6}`, Ct(`prop/${e6}`));
    for (let e6 of Oo(this.def)) this.load.image(`ground/${e6}`, Ct(`ground/${e6}`));
  }
  selfKeys() {
    if (!L.appearance) return [];
    let e5 = L.sect ?? `thaiHu`, t2 = L.cos?.on.outfit, n2 = qr(e5, L.appearance.gender, L.realm ?? 0, t2), r2 = kr(e5, L.appearance.gender, L.realm ?? 0, t2), i2 = [r2, Pr(r2), n2, Nr(n2), G(n2, `idle`), G(n2, `atk`), G(n2, `atkv`), G(n2, `act`)];
    if (e5 === `tuLa` && Tr(L.appearance.gender, L.realm ?? 0)) {
      let n3 = qr(e5, L.appearance.gender, L.realm ?? 0, t2, true);
      i2.push(kr(e5, L.appearance.gender, L.realm ?? 0, t2, true), n3, Nr(n3), G(n3, `atk`), G(n3, `atkv`), G(n3, `act`));
    }
    return e5 === `bangTam` && i2.push(`vfx/btFreezeAnim`, `vfx/btShatterAnim`, `vfx/basicBangTamAnim`), e5 === `viemHoang` && i2.push(`vfx/vhPhoenixAnim`, `vfx/vhShieldAnim`, `vfx/fireSeal`, `vfx/vhTalisman`), e5 === `viemHoang` && (L.skills?.vh_hoaLien ?? 0) * 2 >= (te.vh_hoaLien?.maxLevel ?? 20) && i2.push(`vfx/vhRingAnim`), e5 === `thaiHu` && L.root?.variant === `loi` && i2.push(`vfx/thLoiCrescentAnim`, `vfx/hitLoiAnim`, `vfx/thunderHalo`), e5 === `thanhTruc` && i2.push(`vfx/ttRing`, `vfx/ttLeaf`, `vfx/ttLeafMark`), e5 === `hacGiao` && i2.push(`vfx/hgThrustAnim`, `vfx/basicHacGiaoAnim`, `vfx/hgPuddle`), e5 === `minhDuc` && i2.push(`vfx/mdStrokeAnim`, `vfx/basicMinhDucAnim`, `vfx/mdInkMark`, `vfx/mdInkDrop`, `vfx/mdBreakAnim`), e5 === `thaiAm` && i2.push(`vfx/tmOrbitAnim`, `vfx/tmHitAnim`, `vfx/basicThaiAmAnim`, `vfx/tmOrbitMark`, `vfx/tmVeilAnim`), i2.push(...ri[e5] ?? []), i2;
  }
  groundJob = null;
  create() {
    if (this.def.home) {
      let e6 = dr()?.g.theme ?? `thanhSon`;
      this.themeId = this.kitKeys(this.themedDef(e6)).every((e7) => !wt(e7) || this.textures.exists(e7)) ? e6 : ce;
    }
    ei(this);
    let e5 = new Set(this.children.list);
    this.groundJob = { b: fs(this, rt(this.mapId), this.themedDef(), this.targetZoom()), before: e5 };
    let t2 = () => {
      this.groundJob?.b.abort(), this.groundJob = null;
    };
    this.events.once(q.Scenes.Events.SHUTDOWN, t2), this.events.once(q.Scenes.Events.DESTROY, t2);
  }
  stepGround() {
    let e5 = this.groundJob, t2 = performance.now(), n2;
    do
      n2 = e5.b.step();
    while (n2 && performance.now() - t2 < 30);
    R.loadPct = Fc + 0.15000000000000002 * (1 - n2 / e5.b.total), !n2 && (this.groundJob = null, this.build(e5.b.done(), e5.before));
  }
  build(e5, t2) {
    Vc.delete(z), Vc.delete(Ft), this.room = or.room, this.selfId = this.room?.sessionId ?? ``;
    let n2 = () => {
      this.patchAt = Ua(this.patchAt, performance.now());
      let e6 = this.state();
      e6?.players.forEach((e7, t3) => {
        let n3 = this.views.get(t3);
        this.pushActorSample(n3, e7, this.patchAt, performance.now());
      }), e6?.monsters?.forEach((e7, t3) => this.pushActorSample(this.views.get(t3), e7, this.patchAt, performance.now()));
    }, r2 = this.room;
    const offMotion = r2?.onMessage(`motion`, (batch) => {
      const now = performance.now();
      for (const p2 of Array.isArray(batch) ? batch : [batch]) {
        if (p2.id === this.selfId) continue;
        const v2 = this.views.get(p2.id);
        if (!v2 || v2.local) continue;
        v2.motionAt = now;
        v2.push(p2.x, p2.y, now);
      }
    });
    const offMoveAck = r2?.onMessage(`moveAck`, (packet) => this.acknowledgeActor(packet));
    const offAutoState = r2?.onMessage(`me`, (packet) => {
      packet?.auto === false && this.ctrl && (this.ctrl.autoOffPending = false);
    });
    r2?.onStateChange(n2), this.load.on(q.Loader.Events.FILE_COMPLETE, this.onActorArt), Lt.scene = this, this.time.addEvent({ delay: 5e3, loop: true, callback: () => Sr(this, Br()) }), this.time.addEvent({ delay: Ot ? 5e3 : 15e3, loop: true, callback: () => {
      this.sweepActors(Wr()), this.sweepLazy();
    } });
    let i2 = this.cameras.main;
    this.fitCamera(), this.scale.on(`resize`, this.onResize), this.game.renderer.on(q.Renderer.Events.RESTORE_WEBGL, this.onRestore), this.groundObjs = this.children.list.filter((e6) => !t2.has(e6)), this.disposeGround = e5.dispose, Ft.base = e5.thumb, this.occluders = e5.occluders, this.ghost = null, this.covering.clear(), this.fading.clear(), this.statics = this.children.list.flatMap((e6) => {
      let t3 = e6;
      if (!t3.visible || t3.scrollFactorX !== 1 || !t3.getBounds) return [];
      let n3 = t3.getBounds();
      return [{ o: t3, on: true, x0: n3.x, y0: n3.y, x1: n3.right, y1: n3.bottom }];
    }), this.cullKey = ``, this.statue = ws.of(this, this.def, (...e6) => this.need(...e6)), this.honors = Ts.of(this, this.def, (...e6) => this.need(...e6)), this.garden = Vs.of(this, this.def, (...e6) => this.need(...e6), (e6, t3, n3, r3, i3) => this.fx.ring(e6, t3, n3, r3, i3)), this.play = this.garden ? new Xs(this, (...e6) => this.need(...e6), this.lay) : null, i2.setRoundPixels(false).setBackgroundColor(`#cfe0fa`), this.ring = this.add.graphics().setDepth(-6), this.eliteRing = this.add.graphics().setDepth(-6), this.fx = new gi(this, () => this.views, () => this.ctrl ? this.ctrl.pos : null, () => this.npcs.values()), this.fx.petSkin = (e6) => ct(this.state()?.players.get(e6)?.pet);
    let a2 = (e6, t3, n3) => this.fx.gain(this.selfId, e6, t3, n3);
    this.tideField = new TideFieldView(this, (tran) => `${I(`ui.tide.variant.tran`)} · ${Math.round(tran.prog * 100)}% · ${I(`ui.span.seconds`, { n: tran.left })}`);
    o.fn = a2, this.syncPostFx(), this.buildNpcs(), this.buildPortals(), this.buildBossPads(), this.buildAmbient();
    let s2 = this.state()?.players.get(this.selfId);
    this.ctrl = new sc(this.mapId, s2 ? { x: s2.x, y: s2.y } : { x: this.def.spawn[0], y: this.def.spawn[1] }, { monsterPos: (e6) => {
      let t3 = this.state(), n3 = t3?.players.get(e6), r3 = t3?.monsters?.get(e6) ?? (n3 && this.foe(e6, n3) ? n3 : void 0);
      return r3 && r3.hp > 0 ? { x: r3.x, y: r3.y } : null;
    }, stranger: (e6) => {
      let t3 = this.state()?.players.get(e6);
      return !!t3 && t3.hp > 0 && e6 !== this.selfId && !this.foe(e6, t3) && !Qt(L.name).has(t3.name) && (!t3.guild || t3.guild !== $t.guild?.name);
    }, nearestMonster: (e6, t3) => {
      let n3 = null, r3 = t3, i3 = this.state();
      return i3?.monsters?.forEach((t4, i4) => {
        if (t4.hp > 0 && !wn.msg && !this.ownStruct(i4, t4.kind)) {
          let a3 = m(e6, t4);
          a3 < r3 && (r3 = a3, n3 = i4);
        }
      }), (an() || On() || En() || fn() || this.def.duel || wn.msg) && i3?.players.forEach((t4, i4) => {
        if (this.foe(i4, t4)) {
          let a3 = m(e6, t4);
          a3 < r3 && (r3 = a3, n3 = i4);
        }
      }), n3;
    }, serverPos: () => {
      let e6 = this.state()?.players.get(this.selfId);
      return e6 ? { x: e6.x, y: e6.y } : null;
    }, moveAck: () => this.room?.capabilities?.moveAck === true, npcPos: (e6) => this.def.npcs.find((t3) => t3.id === e6) ?? null, npcDown: (e6) => !!this.npcs.get(e6)?.dead, resolveMove: (from, to) => this.resolveBodyMove(from, to) }), queueMicrotask(ar), mr.fx = (e6) => {
      e6.some((e7) => e7.k === `hit` && e7.to === this.selfId && !e7.dot || (e7.k === `atk` || e7.k === `cast`) && e7.from === this.selfId) && (z.combatAt = Date.now());
      for (let t3 of e6) t3.k === `tele` && this.noteTele(t3), t3.k === `hit` && t3.from === this.selfId && t3.to && this.hitAt.set(t3.to, performance.now()), t3.k === `pet` ? this.lunge(t3.from, t3.to, !!t3.ally) : t3.k === `puppet` ? this.puppetLunge(t3.from, t3.to, t3.i) : t3.k === `puppetUp` || t3.k === `puppetBreak` ? this.puppetPop(t3) : t3.k === `hit` && t3.to && t3.to === B.target?.id && !t3.dot ? (z.hitId = t3.to, z.hitAt = performance.now()) : t3.k === `hurt` && t3.id === B.target?.id ? (z.hitId = t3.id, z.hitAt = performance.now()) : L.auto && (t3.k === `atk` || t3.k === `cast`) && t3.from === this.selfId && t3.to && t3.to !== this.selfId && B.target?.id !== t3.to && this.views.has(t3.to) && B.target?.kind !== `player` && performance.now() - this.ctrl.pickAt > Pc && (B.target = { id: t3.to, kind: `monster` });
      this.fx.play(e6, this.selfId);
    }, z.previewSkin = (e6) => {
      let t3 = Ic[e6], n3 = this.views.get(this.selfId), r3 = We(e6);
      if (!t3 || !n3 || !r3) return;
      let i3 = Date.now(), a3 = () => {
        if (!this.need(`vfx/${t3[0]}`, `vfx/phapBand`, `cutin/${t3[1]}`) && Date.now() - i3 < 4e3) {
          this.time.delayedCall(200, a3);
          return;
        }
        let o2 = r3.needTarget || r3.shape.kind !== `circle` || r3.shape.at === `target` ? B.target && this.views.get(B.target.id) : void 0, s3 = (o2 ? o2.x : n3.x) / 32 + (!o2 && r3.shape.kind === `circle` && r3.shape.at === `target` ? 3 : 0), c3 = (o2 ? o2.y : n3.y) / 32;
        this.fx.play([{ k: `cast`, from: this.selfId, skill: e6, to: o2 ? B.target.id : void 0, x: s3, y: c3, dir: 0, skin: 1 }], this.selfId);
      };
      a3();
    }, mr.correct = (e6) => {
      this.correctActor(e6);
    }, this.input.on(`pointerdown`, (e6) => this.click(e6)), this.input.on(`pointermove`, (e6) => {
      this.play?.busy && this.play.move(e6.worldX / 32, e6.worldY / 32, e6.isDown);
      let t3 = _r.edit;
      t3?.hold && (t3.at = rr(e6.worldX / 32, e6.worldY / 32));
    }), this.input.on(`pointerup`, () => {
      this.play?.up(), this.plotRelease();
    });
    let c2 = () => {
      this.tideField?.destroy(), this.tideField = null;
      this.disposeGround(), this.disposeGround = () => {
      }, this.statue?.destroy(), this.statue = null, this.honors?.destroy(), this.honors = null, this.garden?.destroy(), this.garden = null, _r.sel = -1, _r.edit = null, z.gvAt = null, this.play?.destroy(), this.play = null, this.goDo = null, this.gvPress?.timer.remove(), this.gvPress = null;
      for (let e7 of this.statics) e7.on || e7.o.destroy();
      this.statics = [];
      let e6 = /* @__PURE__ */ new Set([...zr.map((e7) => `prop/${e7}`), ...Fr.map((e7) => `ground/${e7}`)]);
      for (let t4 of new Set(this.def.home ? ke.flatMap((e7) => this.kitKeys(this.themedDef(e7.id))) : this.kitKeys(this.def))) !e6.has(t4) && this.textures.exists(t4) && this.textures.remove(t4);
      let t3 = /* @__PURE__ */ new Set([...this.selfKeys(), ...li(this.game, this), ...Ir(this, this)]);
      for (let e7 of Object.keys(this.textures.list)) (_c.test(e7) || yc.test(e7)) && !t3.has(e7) && this.textures.remove(e7);
      Sr(this, 0, 0, this), o.fn === a2 && (o.fn = null), this.fx.destroy(), this.ctrl.destroy(), r2?.onStateChange.remove(n2), offMotion?.(), offMoveAck?.(), offAutoState?.(), this.load.off(q.Loader.Events.FILE_COMPLETE, this.onActorArt), this.scale.off(`resize`, this.onResize), this.game.renderer.off(q.Renderer.Events.RESTORE_WEBGL, this.onRestore), this.post = null, this.postRequested = false, hr(), M.intensity(0), Lt.scene === this && (Lt.scene = null);
    };
    this.events.once(q.Scenes.Events.SHUTDOWN, c2), this.events.once(q.Scenes.Events.DESTROY, c2), this.game.events.once(q.Core.Events.POST_RENDER, () => {
      if (Lt.scene !== this) return;
      let e6 = [`hud`, `hudTop`].map((e7) => this.game.scene.getScene(e7)?.ready);
      Promise.all(e6).then(() => {
        Lt.scene === this && this.sys.isActive() && this.game.events.once(q.Core.Events.POST_RENDER, () => {
          Lt.scene === this && (R.worldReady = true, this.shownAt = performance.now(), performance.mark(`map:ready`), startupDiagnostics.mark("first-playable"), xt(), this.def.duel && U(`arenaReady`, {}));
        });
      });
    }), this.time.delayedCall(1500, () => M.warm());
  }
  onResize = () => {
    this.fitCamera();
  };
  onRestore = () => {
    R.epoch++;
  };
  syncPostFx() {
    let e5 = N.bloom;
    if (e5 === this.postRequested) return;
    if (this.postRequested = e5, this.lowFps = 0, !e5) {
      this.removePostFx();
      return;
    }
    if (this.game.renderer.type !== q.WEBGL || this.scale.width * this.scale.height > 4e6) return;
    let t2 = this.cameras.main.filters;
    if (!t2) return;
    let n2 = t2.external.addVignette(0.5, 0.5, 0.74, 0.26, 1779024), r2 = q.Actions.AddEffectBloom(this.cameras.main, { threshold: 0.72, blurRadius: 8, blurSteps: 4, blurQuality: 1, blendAmount: 0.32 });
    this.post = { bloom: r2[0]?.parallelFilters ?? null, vig: n2 };
  }
  removePostFx() {
    if (!this.post) return;
    let e5 = this.cameras.main.filters.external;
    this.post.bloom && e5.remove(this.post.bloom), this.post.vig && e5.remove(this.post.vig), this.post = null;
  }
  cullStatics() {
    let e5 = this.cameras.main.worldView, t2 = Math.floor(e5.x / 96), n2 = Math.floor(e5.y / 96), r2 = Math.ceil(e5.right / 96), i2 = Math.ceil(e5.bottom / 96), a2 = `${t2},${n2},${r2},${i2}`;
    if (a2 === this.cullKey) return;
    this.cullKey = a2;
    let o2 = t2 * 96, s2 = n2 * 96, c2 = r2 * 96, l2 = i2 * 96, u2 = this.children, d2 = u2.list, f2 = /* @__PURE__ */ new Set(), p2 = [];
    for (let e6 of this.statics) {
      let t3 = e6.x1 > o2 && e6.x0 < c2 && e6.y1 > s2 && e6.y0 < l2;
      t3 !== e6.on && (e6.on = t3, t3 ? p2.push(e6.o) : f2.add(e6.o));
    }
    if (f2.size || p2.length) {
      if (f2.size) {
        let e6 = 0;
        for (let t3 of d2) f2.has(t3) || (d2[e6++] = t3);
        d2.length = e6;
        for (let e7 of f2) e7.displayList = null, e7.emit(q.GameObjects.Events.REMOVED_FROM_SCENE, e7, this), this.events.emit(q.Scenes.Events.REMOVED_FROM_SCENE, e7, this);
      }
      for (let e6 of p2) d2.push(e6), e6.displayList = u2, e6.emit(q.GameObjects.Events.ADDED_TO_SCENE, e6, this), this.events.emit(q.Scenes.Events.ADDED_TO_SCENE, e6, this);
      u2.queueDepthSort();
    }
  }
  camK = 0;
  targetZoom() {
    // Use the short edge so rotating a phone keeps actors at a readable size;
    // the saved camera/UI multipliers and map bounds still control the result.
    let e5 = this.scale.width / Ur, t2 = Nt.max, n2 = jt.touch ? Math.max(1.3, Math.min(1.6, 0.16 * Math.min(e5, t2) ** 0.35)) : e5 >= 1100 ? 2 : e5 >= 700 ? 1.5 : 1.25, r2 = Math.max(e5 / (this.def.w * 32), t2 / (this.def.h * 32), e5 / ((ie.x - 6) * 2 * 32), t2 / ((ie.y - 6) * 2 * 32));
    return Math.max(n2 * Kt() * N.camZoom, r2) * Ur;
  }
  fitCamera() {
    if (this.editCam) return;
    let e5 = this.cameras.main, t2 = N.camZoom, n2 = this.targetZoom(), [r2, i2] = mc(jt.dev, this.scale.width, this.scale.height, n2, Ur);
    e5.setBounds(0, -r2, this.def.w * 32, this.def.h * 32 + r2 + i2), this.viewWH = { w: Math.ceil(this.scale.width / n2 / 32 / 2), h: Math.ceil(this.scale.height / n2 / 32 / 2) }, this.sendView();
    let a2 = this.camK && t2 !== this.camK;
    if (this.camK = t2, a2) {
      e5.zoomTo(n2, 260, `Sine.easeInOut`, true, (e6, t3) => {
        t3 >= 1 && this.relabel();
      });
      return;
    }
    e5.zoomEffect.isRunning && e5.zoomEffect.destination === n2 || (e5.zoomEffect.reset(), e5.setZoom(n2), this.relabel());
  }
  labelZ = 0;
  portalLabels = [];
  portalLocale = ``;
  portalFx = [];
  portalKey = ``;
  portalSig = () => {
    let e5 = this.mapId === ae.map ? this.def.portals.find((e6) => e6.to === Ne) : void 0;
    return `${L.quests?.done.length ?? 0}|${L.realm ?? 0}|${L.layer ?? 1}|${e5 ? cr(e5) : ``}`;
  };
  portalText(e5, t2, n2) {
    let r2 = `⟶ ${V.mapPortal(this.mapId, t2, n2)}`;
    return e5.to === `tranMon` ? `${r2}
${I(`ui.pk.tip`, { mode: I(`ui.pk.mode.guild`) })}` : r2;
  }
  relabel() {
    let e5 = Or(this.cameras.main), t2 = this.labelZ;
    if (this.labelZ = e5, !(!t2 || Math.abs(e5 / t2 - 1) < 0.01)) {
      this.actorSync.at = -1 / 0;
      for (let e6 of this.views.values()) e6.destroy();
      this.views.clear();
      for (let e6 of this.followers.values()) e6.pet?.v.destroy(), e6.ally?.v.destroy(), e6.puppets?.forEach((e7) => e7.v.destroy());
      this.followers.clear(), this.lunges.clear();
      for (let e6 of this.npcs.values()) e6.destroy();
      this.npcs.clear(), this.buildNpcs();
      for (let n2 of [...this.portalLabels, ...this.bossPads.map((e6) => e6.label)]) n2.setScale(n2.scale * (t2 / e5));
      this.gateFx && (this.tweens.killTweensOf(this.gateFx.ring), this.gateFx.parts.destroy(), this.gateFx.ring.destroy(), this.gateFx.label.destroy(), this.gateFx = null, this.gateAt = 0);
    }
  }
  state() {
    return this.room?.state;
  }
  failed = /* @__PURE__ */ new Set();
  later = [];
  shownAt = 0;
  redeco = false;
  redecoAt = 0;
  streamLater(e5) {
    if (this.redeco && e5 - this.redecoAt > 1e3) {
      this.redeco = false, this.redecoAt = e5;
      for (let e6 of this.views.values()) e6.c.visible && e6.redecorate();
    }
    if (!this.later.length || !this.shownAt || this.load.isLoading()) return;
    let t2 = this.later.splice(0, jc);
    for (let e6 of t2) e6 === Ac ? Qr(this) : wt(e6) && Mr(this, e6);
    this.load.once(q.Loader.Events.COMPLETE, () => {
      this.redeco = true;
    }), this.load.start();
  }
  need(...e5) {
    let t2 = true;
    for (let n2 of e5) wt(n2) && !this.textures.exists(n2) && !this.failed.has(n2) && (t2 = false, Mr(this, n2));
    return !t2 && !this.load.isLoading() && this.load.start(), t2;
  }
  actorKeep() {
    let e5 = new Set(this.selfKeys()), t2 = (t3, n2) => {
      for (let r2 of [n2.idleTex, n2.animTex, n2.walkTex, n2.backKey, ...n2.extraKeys]) {
        if (!r2 || (e5.add(r2), !t3)) continue;
        let n3 = this.texUsers.get(r2);
        n3 ? n3.add(t3) : this.texUsers.set(r2, /* @__PURE__ */ new Set([t3]));
      }
    };
    return this.views.forEach((e6, n2) => t2(n2, e6)), this.npcs.forEach((e6) => t2(``, e6)), this.followers.forEach((e6, n2) => {
      e6.pet && t2(n2, e6.pet.v), e6.ally && t2(n2, e6.ally.v), e6.puppets?.forEach((e7) => t2(n2, e7.v));
    }), e5;
  }
  texUsers = /* @__PURE__ */ new Map();
  reuseDist(e5) {
    let t2 = this.state(), n2 = t2?.players.get(this.selfId), r2 = this.texUsers.get(e5);
    if (!t2 || !n2 || !r2) return 1 / 0;
    let i2 = 1 / 0;
    for (let e6 of r2) {
      let a2 = t2.players.get(e6) ?? t2.monsters?.get(e6);
      a2 ? i2 = Math.min(i2, (a2.x - n2.x) ** 2 + (a2.y - n2.y) ** 2) : r2.delete(e6);
    }
    return i2;
  }
  actorSeen = /* @__PURE__ */ new Map();
  lazyMine = [];
  lazySeen = /* @__PURE__ */ new Map();
  sweepLazy() {
    let e5 = Ir(this);
    for (let t2 of li(this.game)) e5.add(t2);
    for (let t2 of Vr(Object.keys(this.textures.list).filter((e6) => yc.test(e6)), (t3) => e5.has(t3) || this.lazyMine.includes(t3), this.lazySeen, performance.now(), bc)) this.textures.remove(t2);
  }
  sweepActors(e5) {
    let t2 = performance.now(), n2 = this.actorKeep();
    for (let e6 of Ir(this)) n2.add(e6);
    for (let e6 of li(this.game)) n2.add(e6);
    let r2 = [], i2 = 0;
    for (let e6 of Object.keys(this.textures.list)) {
      if (!_c.test(e6)) continue;
      if (n2.has(e6)) {
        this.actorSeen.set(e6, t2);
        continue;
      }
      let a3 = this.textures.get(e6).source[0], o2 = (a3?.width ?? 0) * (a3?.height ?? 0) * 4;
      i2 += o2, r2.push({ key: e6, bytes: o2, at: this.actorSeen.get(e6) ?? t2 }), this.actorSeen.has(e6) || this.actorSeen.set(e6, t2);
    }
    if (i2 <= e5) return;
    let a2 = new Map(r2.map((e6) => [e6.key, this.reuseDist(e6.key)]));
    for (let n3 of r2.sort((e6, t3) => a2.get(t3.key) - a2.get(e6.key) || e6.at - t3.at)) {
      if (i2 <= e5) break;
      t2 - n3.at < (Ot ? 1e4 : 6e4) || (this.textures.remove(n3.key), this.actorSeen.delete(n3.key), this.texUsers.delete(n3.key), i2 -= n3.bytes);
    }
  }
  textureFor(e5, t2 = false) {
    return kr(p[e5.sect] ? e5.sect : `thaiHu`, et(e5.look).gender, e5.realm ?? 0, e5.outfit, t2);
  }
  buildNpcs() {
    let e5 = L.sect;
    this.drills.clear();
    for (let t2 of this.def.npcs) {
      if (!nt(t2.id, e5)) continue;
      let n2 = $s(this, t2, e5);
      this.npcs.set(t2.id, n2), this.drills.add(n2, t2, this.def);
    }
  }
  buildPortals() {
    this.portalLabels = [], this.portalFx = [], this.portalLocale = F.locale;
    let e5 = Or(this.cameras.main), t2 = L.sect;
    for (let [n2, r2] of ot(this.def, t2).entries()) {
      let i2 = (r2.x + r2.w / 2) * 32, a2 = (r2.y + r2.h / 2) * 32, o2 = this.add.particles(i2, a2, `p:dot`, { emitZone: Zr(new q.Geom.Rectangle(-r2.w * 32 / 2, -r2.h * 32 / 2, r2.w * 32, r2.h * 32)), speedY: { min: -30, max: -10 }, lifespan: 1400, scale: { start: 0.5, end: 0 }, alpha: { start: 0.7, end: 0 }, tint: [9095423, 11832575, 16777215], blendMode: `ADD`, frequency: 60 }).setDepth(a2), s2 = this.add.text(i2, (r2.y - 0.3) * 32, this.portalText(r2, n2, t2), { fontFamily: K(), fontStyle: `900`, fontSize: `${13 / e5}px`, color: `#ffffff`, stroke: `#1b2550`, strokeThickness: 4 / e5, resolution: 2 * e5, align: `center` }).setOrigin(0.5, 1).setShadow(0, 1.5 / e5, `#1b2550`, 0, true, true).setDepth(1e5), c2 = cr(r2);
      c2 || (o2.stop(), s2.setAlpha(0.6)), this.portalLabels.push(s2), this.portalFx.push({ p: r2, fx: o2, label: s2, open: c2 });
    }
    this.portalKey = this.portalSig();
  }
  syncPortals() {
    let e5 = this.portalSig();
    if (e5 !== this.portalKey) {
      this.portalKey = e5;
      for (let e6 of this.portalFx) {
        if (!e6.fx.active) continue;
        let t2 = cr(e6.p);
        if (t2 !== e6.open) {
          if (e6.open = t2, !t2) {
            e6.fx.stop(), e6.label.setAlpha(0.6);
            continue;
          }
          if (e6.fx.start(), W()) {
            e6.label.setAlpha(1);
            continue;
          }
          e6.fx.setAlpha(0), this.tweens.add({ targets: [e6.fx, e6.label], alpha: 1, duration: 400 });
        }
      }
    }
  }
  syncStaticLabels() {
    for (let [e5, t2] of this.npcs) if (t2.labelLocale !== F.locale) {
      let n2 = e5 === `envoy` ? `envoy:${L.sect}` : e5;
      t2.setLabel(V.npc(n2), V.npcTitle(n2)), t2.labelLocale = F.locale;
    }
    if (this.portalLocale !== F.locale) {
      for (let [e5, t2] of this.portalFx.entries()) t2.label.setText(this.portalText(t2.p, e5, L.sect)).setFontFamily(K());
      this.portalLocale = F.locale;
    }
    this.syncPortals();
  }
  buildBossPads() {
    let e5 = Or(this.cameras.main);
    this.bossPads = this.def.spawns.filter((e6) => j[e6.monster]?.boss).map((t2) => ({ id: t2.monster, label: this.add.text((t2.x + t2.w / 2) * 32, (t2.y + t2.h / 2) * 32, ``, { fontFamily: K(), fontStyle: `900`, fontSize: `${13 / e5}px`, color: `#ffe6dc`, stroke: `#5a1e14`, strokeThickness: 4 / e5, resolution: 2 * e5, align: `center` }).setOrigin(0.5).setDepth(1e5).setVisible(false) })), this.padAt = this.padAsk = 0, this.bossPads.length && U(`bossList`, {});
  }
  tickBossPads(e5, t2) {
    if (!this.bossPads.length || t2 < this.padAt) return;
    this.padAt = t2 + 1e3;
    let n2 = Pt();
    for (let r2 of this.bossPads) {
      let i2 = false;
      e5.monsters?.forEach((e6) => {
        e6.kind === r2.id && e6.hp > 0 && (i2 = true);
      });
      let a2 = gr.list.find((e6) => e6.id === r2.id && e6.map === this.mapId), o2 = a2 && !i2 ? a2.respawnAt - n2 : 0;
      !i2 && o2 <= 0 && t2 > this.padAsk && !(a2?.event && Zt.line > 1) && (this.padAsk = t2 + 5e3, U(`bossList`, {})), r2.label.setVisible(!i2 && !!a2), !i2 && a2 && r2.label.setText(`${V.monster(r2.id)}
${o2 > 0 ? I(a2.event ? `ui.boss.upSoon` : `ui.boss.respawnIn`, { time: Cn(o2 / 1e3) }) : I(`ui.boss.soon`)}`).setFontFamily(K());
    }
  }
  nvTier = 0;
  nvAtMs = 0;
  tickNvTier(e5, t2) {
    if (!this.def.outland || t2 < this.nvAtMs) return;
    this.nvAtMs = t2 + 500;
    let n2 = e5.players.get(this.selfId);
    if (!n2) return;
    let r2 = ft(this.def, n2.x, n2.y);
    if (this.nvTier && r2 !== this.nvTier) {
      let e6 = j[this.def.spawns.find((e7) => e7.nv === r2)?.monster ?? ``]?.level, t3 = An(ut(r2, e6)), n3 = L.power ?? 0, i2 = V.item(Ze), a2 = 0;
      for (let t4 = r2 + 1; t4 <= 10 && !a2; t4++) dt(n3, t4, e6) && (a2 = t4);
      let o2 = n3 < ut(r2, e6) ? I(`ui.map.nvOverSub`, { n: t3 }) : dt(n3, r2, e6) ? I(`ui.map.nvPower`, { n: t3 }) : a2 ? I(`ui.map.nvEasySub`, { item: i2, k: a2 }) : I(`ui.map.nvEasyNone`, { item: i2 });
      B.mapTitle = { name: I(`ui.map.nvEnter`, { k: r2 }), subtitle: o2, level: V.map(this.def.id), at: Date.now() };
    }
    this.nvTier = r2;
  }
  tickLangGate(e5) {
    if (e5 < this.gateAt) return;
    this.gateAt = e5 + 500;
    let t2 = De[this.mapId]?.hoangLang ? ur.msg?.gate : void 0, n2 = t2 && t2.endsAt > Pt() ? `${t2.x},${t2.y},${t2.endsAt}` : ``;
    if (this.gateFx?.key === n2) {
      n2 && this.gateFx.loc !== F.locale && (this.gateFx.loc = F.locale, this.gateFx.label.setText(`⟶ ${I(`ui.hoangLang.card.vault`)}`).setFontFamily(K()));
      return;
    }
    if (this.gateFx &&= (this.tweens.killTweensOf(this.gateFx.ring), this.gateFx.parts.destroy(), this.gateFx.ring.destroy(), this.gateFx.label.destroy(), null), !t2 || !n2) return;
    let r2 = Or(this.cameras.main), i2 = t2.x * 32, a2 = t2.y * 32, o2 = this.add.graphics({ x: i2, y: a2 }).setDepth(a2 - 64);
    o2.fillStyle(16762954, 0.38).fillEllipse(0, 0, 102.4, 51.2), o2.lineStyle(4, 14258714, 0.95).strokeEllipse(0, 0, 102.4, 51.2), o2.lineStyle(2, 16773560, 0.95).strokeEllipse(0, 0, 73.6, 36.8), this.tweens.add({ targets: o2, alpha: { from: 1, to: 0.45 }, scale: { from: 1, to: 1.08 }, duration: 900, yoyo: true, repeat: -1, ease: `Sine.easeInOut` });
    let s2 = this.add.particles(i2, a2, `p:dot`, { emitZone: Zr(new q.Geom.Ellipse(0, 0, 96, 44.8)), speedY: { min: -90, max: -40 }, speedX: { min: -8, max: 8 }, lifespan: 1600, scale: { start: 1, end: 0 }, alpha: { start: 1, end: 0 }, tint: [16766042, 16757575, 16774344], blendMode: `ADD`, frequency: 22 }).setDepth(a2), c2 = this.add.text(i2, a2 - 83.2, `⟶ ${I(`ui.hoangLang.card.vault`)}`, { fontFamily: K(), fontStyle: `900`, fontSize: `${13 / r2}px`, color: `#fff4c8`, stroke: `#5a3a10`, strokeThickness: 4 / r2, resolution: 2 * r2 }).setOrigin(0.5, 1).setShadow(0, 1.5 / r2, `#5a3a10`, 0, true, true).setDepth(1e5);
    this.gateFx = { key: n2, parts: s2, ring: o2, label: c2, loc: F.locale };
  }
  themedDef(e5 = this.themeId) {
    let t2 = this.def.id === `dongPhu` ? ge[e5] : void 0;
    return t2 && !t2.map ? { ...this.def, kit: t2.kit, ambient: t2.ambient } : this.def;
  }
  kitKeys(e5) {
    return [...Do(e5).map((e6) => `prop/${e6}`), ...Oo(e5).map((e6) => `ground/${e6}`)];
  }
  retheme(e5) {
    this.themeId = e5;
    let t2 = new Set(this.groundObjs);
    for (let e6 of this.statics) t2.has(e6.o) && e6.o.destroy();
    for (let e6 of this.groundObjs) e6.destroy();
    this.statics = this.statics.filter((e6) => !t2.has(e6.o)), this.disposeGround();
    let n2 = new Set(this.children.list), r2 = rt(this.mapId), i2 = ds(this, r2, this.themedDef(), this.targetZoom());
    this.groundObjs = this.children.list.filter((e6) => !n2.has(e6)), this.disposeGround = i2.dispose, Ft.base = i2.thumb, this.occluders = i2.occluders, this.ghost?.destroy(), this.ghost = null, this.covering.clear(), this.fading.clear();
    for (let e6 of this.groundObjs) {
      let t3 = e6;
      if (t3.visible && t3.scrollFactorX === 1 && t3.getBounds) {
        let e7 = t3.getBounds();
        this.statics.push({ o: t3, on: true, x0: e7.x, y0: e7.y, x1: e7.right, y1: e7.bottom });
      }
    }
    this.cullKey = ``, this.overlay?.destroy(), this.overlay = void 0, this.airFx?.destroy(), this.airFx = null;
    for (let e6 of this.steamFx) e6.destroy();
    this.buildAmbient();
  }
  buildAmbient() {
    this.buildAir(this.themedDef());
    let e5 = this.children.list.at(-1);
    this.airFx = e5 instanceof q.GameObjects.Particles.ParticleEmitter ? e5 : null;
    this.worldAmbience?.destroy();
    this.worldAmbience = new WorldAmbience(this, {
      layout: rt(this.mapId),
      definition: this.themedDef(),
      kit: Eo(this.themedDef()),
      props: this.groundObjs,
      tileKinds: A,
      settings: () => ({ calm: N.calm, lite: mi.lite || !!N.slow || N.fps === `30` }),
    });
  }
  buildAir(e5) {
    let t2 = e5.ambient;
    if (t2) {
      let n3 = e5.w * 32, r3 = e5.h * 32;
      this.overlay = this.add.rectangle(-n3, -r3, 3 * n3, 3 * r3).setFillStyle(parseInt(t2.color.slice(1), 16), t2.alpha).setBlendMode(q.BlendModes.MULTIPLY).setOrigin(0).setDepth(1e7);
    }
    let n2 = Eo(e5).steam;
    this.steamFx = n2 ? vs(this, rt(this.mapId), n2) : [];
    let { zone: r2, k: i2 } = this.viewZone(160);
    switch (Eo(e5).fx ?? { village: `embers`, forest: `fog`, swamp: `bubbles`, tomb: `dust`, plains: `petals`, town: `petals`, mountain: `wind` }[e5.biome]) {
      case `souls`:
        this.add.particles(0, 0, `p:dot`, { emitZone: r2, speedY: { min: -18, max: -6 }, speedX: { min: -4, max: 4 }, lifespan: 3600, scale: { start: 0.7, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: [10471679, 13152511, 9433328], blendMode: `ADD`, frequency: 36 * i2 }).setDepth(1e6 + 1);
        break;
      case `fireflies`:
        this.add.particles(0, 0, `p:dot`, { emitZone: r2, speedX: { min: -7, max: 7 }, speedY: { min: -7, max: 7 }, lifespan: 3200, scale: { start: 0.2, end: 0.55 }, alpha: { start: 0, end: 0.9, ease: `Sine.easeInOut` }, tint: [14199039, 10479871, 15794074], blendMode: `ADD`, frequency: 55 * i2 }).setDepth(1e6 + 1);
        break;
      case `battle`:
        this.add.particles(0, 0, `p:dot`, { emitZone: r2, speedX: { min: 12, max: 30 }, speedY: { min: -14, max: -4 }, lifespan: 3600, scale: { start: 0.5, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: [16742970, 16756832, 12101832], blendMode: `ADD`, frequency: 40 * i2 }).setDepth(1e6 + 1);
        break;
      case `embers`:
        this.add.particles(0, 0, `p:dot`, { emitZone: r2, speedY: { min: -40, max: -15 }, speedX: { min: -8, max: 8 }, lifespan: 3200, scale: { start: 0.6, end: 0 }, alpha: { start: 1, end: 0 }, tint: [16738858, 16752704, 12593690], blendMode: `ADD`, frequency: 14 * i2 }).setDepth(1e6 + 1);
        break;
      case `fog`:
        this.add.particles(0, 0, `p:fog`, { emitZone: r2, speedX: { min: 4, max: 14 }, lifespan: 8e3, scale: { min: 1.5, max: 3.5 }, alpha: { start: 0.18, end: 0 }, tint: 16447728, frequency: 90 * i2 }).setDepth(1e6);
        break;
      case `bubbles`:
        this.add.particles(0, 0, `p:dot`, { emitZone: r2, speedY: { min: -12, max: -4 }, lifespan: 1800, scale: { start: 0.2, end: 0.45 }, alpha: { start: 0.6, end: 0 }, tint: [10496570, 6953514], frequency: 50 * i2 }).setDepth(1e6);
        break;
      case `dust`:
        this.add.particles(0, 0, `p:px`, { emitZone: r2, speedX: { min: -5, max: 5 }, speedY: { min: -5, max: 5 }, lifespan: 4e3, alpha: { start: 0.5, end: 0 }, tint: 12101832, frequency: 30 * i2 }).setDepth(1e6);
        break;
      case `leaves`:
        this.add.particles(0, 0, `p:petal`, { emitZone: r2, speedX: { min: 14, max: 30 }, speedY: { min: 8, max: 18 }, rotate: { min: 0, max: 360 }, lifespan: 5600, scale: { min: 0.9, max: 1.4 }, alpha: { start: 0.85, end: 0 }, tint: [15900746, 14837818, 16173146], frequency: 130 * i2 }).setDepth(1e6);
        break;
      case `petals`:
        this.add.particles(0, 0, `p:petal`, { emitZone: r2, speedX: { min: 10, max: 25 }, speedY: { min: 4, max: 12 }, rotate: { min: 0, max: 360 }, lifespan: 6e3, alpha: { start: 0.7, end: 0 }, tint: [16765152, 16777215], frequency: 160 * i2 }).setDepth(1e6);
        break;
      case `snow`:
        this.add.particles(0, 0, `p:dot`, { emitZone: r2, speedY: { min: 14, max: 30 }, speedX: { min: -10, max: 10 }, lifespan: 5200, scale: { start: 0.35, end: 0.2 }, alpha: { start: 0.9, end: 0 }, tint: 16777215, frequency: 35 * i2 }).setDepth(1e6);
        break;
      case `clouds`:
        this.add.particles(0, 0, `p:fog`, { emitZone: r2, speedX: { min: 6, max: 16 }, lifespan: 9e3, scale: { min: 2, max: 4 }, alpha: { start: 0.2, end: 0 }, tint: 16773584, frequency: 110 * i2 }).setDepth(1e6);
        break;
      case `storm`:
        this.add.particles(0, 0, `p:spark`, { emitZone: r2, speedX: { min: -30, max: 30 }, speedY: { min: -20, max: 20 }, lifespan: 700, scale: { start: 0.55, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: [16773258, 14203135, 16777215], blendMode: `ADD`, frequency: 70 * i2 }).setDepth(1e6);
        break;
      case `wind`:
        this.add.particles(0, 0, `p:px`, { emitZone: r2, speedX: { min: 40, max: 80 }, lifespan: 2e3, scaleX: 3, alpha: { start: 0.25, end: 0 }, tint: 14737648, frequency: 40 * i2 }).setDepth(1e6);
    }
  }
  viewZone(e5) {
    let t2 = this.cameras.main, n2 = this.def.w * 32, r2 = this.def.h * 32, i2 = this.scale.width / t2.zoom, a2 = this.scale.height / t2.zoom, o2 = { getRandomPoint: (o3) => {
      let s3 = t2.worldView, c2 = s3.width || i2, l2 = s3.height || a2, u2 = s3.width ? s3.x : t2.scrollX, d2 = s3.height ? s3.y : t2.scrollY;
      return o3.x = Math.max(0, Math.min(n2, u2 - e5 + Math.random() * (c2 + 2 * e5))), o3.y = Math.max(0, Math.min(r2, d2 - e5 + Math.random() * (l2 + 2 * e5))), o3;
    } }, s2 = Math.min(n2, i2 + 2 * e5) * Math.min(r2, a2 + 2 * e5);
    return { zone: { type: `random`, source: o2 }, k: Math.max(1, n2 * r2 / s2) };
  }
  click(e5) {
    document.activeElement?.blur?.();
    let t2 = e5.worldX / 32, n2 = e5.worldY / 32;
    if (_r.edit && this.garden) {
      this.editTap(t2, n2);
      return;
    }
    for (let e6 of this.def.npcs) if (Math.hypot(e6.x - t2, e6.y - 0.6 - n2) < 0.9) {
      this.ctrl.talk(e6.id);
      return;
    }
    if (this.garden && dr()) {
      if (this.goDo = null, this.play?.down(t2, n2)) return;
      let r3 = dr().name === L.name, i3 = r3 ? this.play?.pickEvent(t2, n2) : null;
      if (i3) {
        let [e6, t3] = this.lay.ev[i3.spot];
        this.walkDo(e6, t3 + 0.9, () => m(this.ctrl.pos, { x: e6, y: t3 }) < 1.8, () => {
          this.play?.tapEvent(i3.i) && U(`gvEvent`, { i: i3.i });
        });
        return;
      }
      let a3 = r3 ? this.garden.pickFurnace(t2, n2) : null;
      if (a3 !== null) {
        this.furnaceTap(a3);
        return;
      }
      let o2 = r3 ? this.garden.pickWood(t2, n2) : null;
      if (o2 !== null) {
        this.woodTap(o2);
        return;
      }
      let s2 = this.garden.pickPlot(t2, n2);
      if (s2 !== null) {
        e5.rightButtonDown() ? fr(s2, this.ctrl.pos) : this.gvPress = { plot: s2, timer: this.time.delayedCall(zc, () => {
          this.gvPress?.plot === s2 && (this.gvPress = null, fr(s2, this.ctrl.pos));
        }) };
        return;
      }
      let c2 = this.garden.pickBuilding(t2, n2);
      if (c2 && fr(c2, this.ctrl.pos)) return;
      if (r3 && S(t2, n2, 0.3, this.lay)) {
        this.fishGo(t2, n2);
        return;
      }
      if (k(t2, n2, this.lay)) {
        this.sitGo();
        return;
      }
    }
    let r2 = this.drops.near({ x: t2, y: n2 + 0.35 }, 0.8);
    if (r2) {
      this.pickWant = r2.id, this.ctrl.moveTo(r2.x, r2.y);
      return;
    }
    let i2 = ``, a2 = 1.1;
    if (this.state()?.monsters?.forEach((e6, r3) => {
      if (e6.hp <= 0 || wn.msg || this.ownStruct(r3, e6.kind)) return;
      let o2 = j[e6.kind]?.scale ?? 1, s2 = Math.hypot(e6.x - t2, e6.y - 0.5 * o2 - n2) - (o2 - 1) * 0.8;
      s2 < a2 && (a2 = s2, i2 = r3);
    }), this.state()?.players.forEach((e6, r3) => {
      if (!this.foe(r3, e6)) return;
      let o2 = Math.hypot(e6.x - t2, e6.y - 0.6 - n2);
      o2 < 0.9 && o2 < a2 && (a2 = o2, i2 = r3);
    }), i2) {
      this.ctrl.attack(i2);
      return;
    }
    for (let [e6, r3] of this.followers) if (e6 !== this.selfId && r3.puppets) for (let i3 of r3.puppets.values()) {
      if (Math.hypot(i3.v.x / 32 - t2, i3.v.y / 32 - 0.5 - n2) > 0.6) continue;
      let r4 = this.state()?.players.get(e6);
      if (!r4) break;
      if (r4.hp > 0 && this.foe(e6, r4)) {
        this.ctrl.attack(e6);
        return;
      }
      if (yn()) break;
      B.target = { id: e6, kind: `player` };
      return;
    }
    if (yn() || this.state()?.players.forEach((e6, r3) => {
      r3 !== this.selfId && Math.hypot(e6.x - t2, e6.y - 0.6 - n2) < 0.7 && (i2 = r3);
    }), i2) {
      B.target = { id: i2, kind: `player` };
      return;
    }
    B.target?.kind === `player` && (B.target = null), this.ctrl.moveTo(t2, n2);
  }
  cycleTarget() {
    let e5 = [], t2 = this.cameras.main.worldView, n2 = (e6) => t2.contains(e6.x * 32, e6.y * 32);
    if (this.state()?.monsters?.forEach((t3, r3) => {
      if (t3.hp > 0 && !wn.msg && n2(t3) && !this.ownStruct(r3, t3.kind)) {
        let n3 = m(this.ctrl.pos, t3);
        n3 < 12 && e5.push([r3, n3]);
      }
    }), this.state()?.players.forEach((t3, r3) => {
      if (r3 !== this.selfId && t3.hp > 0 && this.foe(r3, t3) && n2(t3)) {
        let n3 = m(this.ctrl.pos, t3);
        n3 < 12 && e5.push([r3, n3]);
      }
    }), e5.sort((e6, t3) => e6[1] - t3[1]), !e5.length) {
      B.hint = I(`ui.hint.noTarget`);
      return;
    }
    let r2 = e5.findIndex(([e6]) => e6 === B.target?.id), i2 = he(e5, (r2 + 1) % e5.length, `mục tiêu kế tiếp`)[0];
    this.ctrl.selectTarget(i2);
  }
  look = { x: 0, y: 0 };
  followY() {
    let e5 = this.cameras.main;
    return this.look.y - fc(jt.dev, e5.width, e5.height, e5.zoom);
  }
  lifted = null;
  declutterTarget(e5) {
    let t2 = B.target ? this.views.get(B.target.id) : void 0;
    this.lifted && this.lifted !== t2 && (this.views.get(this.lifted.id) === this.lifted && this.lifted.liftPlate(0), this.lifted = null), t2 && (this.lifted = t2, gc(t2, this.views.values(), Or(this.cameras.main), e5));
  }
  update(e5, t2) {
    if (this.groundJob) {
      this.stepGround();
      return;
    }
    if (this.room !== or.room) return;
    this.syncPostFx();
    let n2 = this.state();
    if (!n2 || !this.ctrl) return;
    let r2 = performance.now();
    this.tideField?.sync(R.instance ? null : localTide.msg, Pt(), this.mapId, Zt.line);
    this.cullStatics();
    try {
      this.statue?.sync(xn.hold, r2, t2);
    } catch (e6) {
      Ti(e6);
    }
    try {
      this.honors?.sync($n.list, r2, t2);
    } catch (e6) {
      Ti(e6);
    }
    if (this.garden && this.syncGarden(), this.play && (this.play.update(r2, t2), this.stepGoDo(r2)), this.garden && this.syncEditCam(), this.post && e5 - this.fpsAt > 2e3) {
      this.fpsAt = e5;
      let t3 = this.game.loop.actualFps;
      t3 < 36 && ++this.lowFps >= 3 ? this.removePostFx() : t3 >= 45 && (this.lowFps = 0);
    }
    this.ctrl.update(t2 / 1e3, r2), this.tickBossPads(n2, r2), this.tickLangGate(r2), this.tickNvTier(n2, r2), this.eliteRing.clear(), this.streamLater(r2), this.markNear(n2, r2);
    let i2 = this.actorSync, a2 = F.locale, o2 = N.names, s2 = B.target?.id, c2 = this.focused;
    (i2.patch !== this.patchAt || r2 - i2.at >= wc || i2.near !== this.nearAt || i2.locale !== a2 || i2.names !== o2 || i2.lite !== mi.lite || i2.target !== s2 || i2.focus !== c2 || i2.war !== Ln.msg || i2.siege !== xn.msg) && (this.actorSync = { patch: this.patchAt, at: r2, near: this.nearAt, locale: a2, names: o2, lite: mi.lite, target: s2, focus: c2, war: Ln.msg, siege: xn.msg }, this.syncActors(n2, r2, a2));
    for (let e6 of this.views.values()) try {
      this.stepActor(e6, n2, r2, o2);
    } catch (e7) {
      Ti(e7);
    }
    this.syncCartRing(n2), this.syncTvPosts();
    for (let e6 of this.views.values()) try {
      e6.update(r2, t2);
    } catch (e7) {
      Ti(e7);
    }
    try {
      this.declutterTarget(t2);
    } catch (e6) {
      Ti(e6);
    }
    try {
      this.autoHead.sync(this.views.get(this.selfId));
    } catch (e6) {
      Ti(e6);
    }
    try {
      this.chatHeads.sync(n2.players, this.views, r2);
    } catch (e6) {
      Ti(e6);
    }
    this.footDust(r2);
    let l2 = this.views.get(this.selfId);
    if (l2) {
      let e6 = l2.ride && l2.moving ? 1 : 0, n3 = 1 - Math.exp(-t2 / 520);
      this.look.x += (-Math.cos(l2.heading) * 34 * e6 - this.look.x) * n3, this.look.y += (-Math.sin(l2.heading) * 24 * e6 - this.look.y) * n3;
      let r3 = 1 - Math.exp(-t2 / 84);
      this.cameras.main.setFollowOffset(this.look.x, this.followY()).setLerp(r3, r3);
    }
    try {
      this.fx.update();
    } catch (e6) {
      Ti(e6);
    }
    this.syncFollowers(n2, r2, t2), this.syncStaticLabels(), this.drills.tick(r2, this.ctrl?.pos);
    for (let e6 of this.npcs.values()) try {
      e6.update(r2, t2);
    } catch (e7) {
      Ti(e7);
    }
    if (this.syncZones(n2, r2), this.syncSiegeRuins(), this.drawTargetRing(), this.xray(e5), e5 - this.lastMarkers > 400) {
      this.lastMarkers = e5;
      for (let [e6, t3] of this.npcs) {
        let n3 = nt(e6, L.sect)?.downAfter;
        t3.dead = !!n3 && !!L.quests?.done.includes(n3), t3.setMarker(t3.dead ? `` : Yr(e6));
      }
    }
    e5 - this.lastLive > 120 && (this.lastLive = e5, this.publish(n2));
  }
  syncActors(e5, t2, n2) {
    let r2 = Xe(L), i2 = this.seenScratch;
    i2.clear();
    let a2 = an(), o2 = En(), s2 = On() || o2 || fn();
    e5.players.forEach(Ci((e6, r3) => {
      i2.add(r3);
      let c3 = this.views.get(r3);
      c3?.far && t2 - c3.nearAt > (Ot ? Dc : Ec) && (c3.destroy(), this.views.delete(r3), c3 = void 0);
      let l2 = e6.sect === `tuLa` && e6.effects.has(`maThan`);
      if (!c3 || !c3.far && (c3.srcLook !== e6.look || c3.srcSect !== e6.sect || c3.srcRealm !== (e6.realm ?? 0) || c3.srcOutfit !== e6.outfit || c3.srcMa !== l2)) {
        if (!c3 && r3 !== this.selfId && this.crowded && !this.nearOk(r3, e6, t2)) return;
        let n3 = this.textureFor(e6, l2), i3 = et(e6.look), a3 = p[e6.sect] ? e6.sect : `thaiHu`, o3 = qr(a3, i3.gender, e6.realm ?? 0, e6.outfit, l2), s3 = Nr(o3), u2 = this.need(n3, o3, s3);
        if (ko(c3, n3, !c3 && this.need(n3), u2)) {
          let i4 = Ot && r3 !== this.selfId, a4 = { texture: n3, anim: o3, walk: s3, atk: G(o3, `atk`), atkv: i4 ? `` : G(o3, `atkv`), act: i4 ? `` : G(o3, `act`), idle: i4 ? `` : void 0, shrink: l2 && n3.includes(`-ma-`) ? qe : 1 };
          if (c3) c3.reskin(a4);
          else {
            let n4 = r3 === this.selfId;
            c3 = new oi(this, { id: r3, kind: `player`, ...a4, frames: true, name: e6.name, nameColor: n4 ? `#ffe06a` : `#ffffff`, x: e6.x, y: e6.y }), c3.local = n4, c3.nearAt = t2, c3.ghost = !n4 && N.otherFx === `name` && !this.fullBody(r3, e6, t2), this.views.set(r3, c3), n4 && this.cameras.main.startFollow(c3.c, false, 0.18, 0.18, this.look.x, this.followY());
          }
        }
        c3?.idleTex === n3 && u2 && (c3.srcLook = e6.look, c3.srcSect = e6.sect, c3.srcRealm = e6.realm ?? 0, c3.srcOutfit = e6.outfit, c3.srcMa = l2);
      }
      if (!c3) return;
      c3.fxs = e6.fxs ?? ``;
      let f2 = c3.far || c3.ghost ? `` : e6.back ?? ``, m2 = c3.far || c3.ghost ? 0 : e6.ml ?? 0;
      if (c3.cosKey !== `${f2}|${m2}` && c3.setCos(f2, m2), c3.setHalo(e6.sect === `thaiHu` && !c3.far && !c3.ghost ? e6.realm ?? 0 : -1), c3.halo?.setSpin(e6.effects.has(`nhanKiem`)), c3.setPresence(e6.sect !== `thaiHu` && p[e6.sect] ? e6.sect : ``), c3.sect = e6.sect ?? ``, c3.presence instanceof ti) c3.presence.setLevel(e6.effects.has(`maThan`) ? 1 : r3 === this.selfId ? (L.maKhi ?? 0) / 100 : 0);
      else if (c3.presence instanceof si) c3.presence.setCount(e6.effects.get(`lienKich`)?.stacks ?? 0);
      else if (c3.presence instanceof _i) c3.presence.setStage(e6.effects.get(`longUy`)?.stacks ?? 0, e6.effects.has(`hoaLong`));
      else if (c3.presence instanceof yi) c3.presence.setStage(e6.effects.get(`haoNhienKhi`)?.stacks ?? 0, e6.effects.has(`mdKhiCa`), e6.action === Qe.MEDITATE);
      else if (c3.presence instanceof bi) {
        let t3 = Se.find((t4) => e6.effects.has(t4)) ?? `tmNon`;
        c3.presence.nu = et(e6.look).gender === `nu`, c3.presence.setPhase(t3, e6.effects.has(`tmDinh`), this.time.now) && r3 === this.selfId && M.tmPhase(Se.indexOf(t3));
      }
      let h2 = Xe(e6), g2 = r3 === this.selfId ? `#ffe06a` : c3.foeFocus || gn(e6) || pn(e6.guild) || jn(e6, this.mates, o2) || bn(e6.guild) ? `#ff8a8a` : a2 || s2 ? `#8ec8ff` : e6.pk === 2 ? `#ff6a6a` : e6.pk === 1 ? `#d9a2ff` : on(e6.guild) ? `#ffb05a` : this.mates.has(e6.name) ? `#7ee8b0` : `#ffffff`, _2 = Fn(e6.guild), v2 = `${e6.guild}|${_2?.terr ?? ``}|${e6.gem ?? ``}|${e6.grk ?? 0}`, y2 = c3.foeFocus ? Nc(e6.effects) : ``, b2 = a2 ? e6.wr ?? 0 : 0, x2 = e6.bot ? I(`ui.arena.bot`) : e6.name;
      if (c3.labelLocale !== n2 || c3.labelLevel !== h2 || c3.name !== e6.name || c3.labelSect !== e6.sect || c3.labelTone !== g2 || c3.labelGuild !== v2 || c3.labelAway !== !!e6.away || c3.labelCc !== y2 || c3.labelWr !== b2) {
        c3.labelLocale = n2, c3.labelLevel = h2, c3.name = e6.name, c3.labelSect = e6.sect, c3.labelTone = g2, c3.labelGuild = v2, c3.labelAway = !!e6.away, c3.labelCc = y2, c3.labelWr = b2;
        let t3 = d[Math.min(d.length - 1, e6.realm ?? 0)]?.color ?? `#ffffff`;
        y2 ? c3.setLabel(x2, I(`ui.target.cc`, { cc: { $: `effect`, id: y2 } }), g2, { color: le[y2]?.color ?? `#ffe060`, glow: false }) : b2 ? c3.setLabel(x2, `${V.warRank(b2)} · ${Vn(h2)}`, g2, { color: b2 >= 4 ? `#ffd23a` : t3, glow: b2 >= 4 }) : c3.setLabel(x2, `${zn(e6.sect)} · ${Vn(h2)}${e6.away ? ` · ${I(`ui.away.tag`)}` : ``}`, g2, { color: t3, glow: (e6.realm ?? 0) >= 2 }, e6.guild ? { text: `${e6.grk ? `${I(`ui.guildRank.${e6.grk - 1}`)} · ` : ``}${e6.guild}${_2 ? ` · ${V.territoryShort(_2.terr)}` : ``}`, emblem: e6.gem ?? `` } : void 0);
      }
      if (t2 - c3.decoAt > 250) {
        c3.decoAt = t2, c3.setTitle(e6.partner && !c3.far ? I(`ui.partner.tag`, { name: e6.partner }) : ``);
        let n3 = e6.title && !c3.far ? _e[e6.title] : void 0;
        if (n3 ? c3.setHonor(V.title(n3.id), n3.id) : c3.setHonor(_n(e6.name) ? I(`ui.sword.src.lord`) : ``, `longMachChiChu`), c3.setBadge(ui(e6.realm ?? 0)), c3.setCrown(yr(e6.name).length > 0), c3.setVip(e6.vip ?? 0), c3.setFlag(e6.vf ? sn(this.textures, e6.vf) : null), pi(this, c3, e6.realm ?? 0, e6.layer ?? 1, e6.outfit, e6.rootFx, r3 === this.selfId, e6.gear ?? 0, e6.spirit ?? ``, e6.back ?? ``, e6.body ?? 0, e6.ml ?? 0), r3 === this.selfId) {
          fi.rootFx = e6.rootFx ?? ``, fi.gear = e6.gear ?? 0, fi.body = e6.body ?? 0;
          let t3 = [];
          L.tuLuyen?.nt?.on && t3.push(`phap/${L.tuLuyen.nt.on}`, `phap/hu-${L.tuLuyen.nt.on}`, `vfx/phapBand`, `vfx/${ai(L.tuLuyen.nt.on)}`);
          for (let e7 of L.hotbar ?? []) {
            let n4 = e7?.t === `skill` ? Ic[e7.id] : void 0;
            n4 && t3.push(`vfx/${n4[0]}`, `vfx/phapBand`, `cutin/${n4[1]}`);
          }
          t3.length && this.need(...t3), this.lazyMine = t3;
        }
      }
      c3.setRide(lt(e6.ride, e6.pet) || (e6.ride ?? ``), t2);
      let S2 = ``, C2 = 16777215, w2 = 1;
      e6.effects.forEach((e7, t3) => {
        let n3 = u(t3);
        n3 && (S2 = `phap/hu-${n3}`, w2 = e7.stacks, C2 = parseInt((le[t3]?.color ?? `#ffffff`).slice(1), 16));
      }), c3.setForm(S2 && (!mi.lite && !c3.far || r3 === this.selfId) && this.need(S2) ? S2 : ``, C2, t2, w2, r3 === this.selfId), c3.rideEvent && (this.fx.rideFx(c3, c3.rideEvent === `up`), c3.rideEvent = ``), c3.setLabelVisible(N.names), c3.setHp(e6.hp, e6.maxHp), c3.dead = e6.action === `dead`;
    })), this.structsOf !== xn.msg && (this.structsOf = xn.msg, this.structs = xn.msg?.room ? new Map(xn.msg.room.structs.map((e6) => [e6.uid, e6])) : null);
    let c2 = this.structs;
    e5.monsters?.forEach(Ci((e6, t3) => {
      i2.add(t3);
      let a3 = this.views.get(t3), o3 = j[e6.kind], s3 = rn(e6.kind), l2 = ln(e6.kind), u2 = !!o3?.elite || !!l2 && $e[e6.kind][0] !== `binh`, d2 = o3?.siege && o3.siege !== `guard` ? c2?.get(t3) : void 0, f2 = d2 ? Rn(d2, e6.kind) : s3 ? un(e6.kind, s3) : ``;
      if (!a3) {
        if (!this.need(f2 || Dr(e6.kind))) return;
        let n3 = this.mobLevel(o3);
        a3 = new oi(this, { id: t3, kind: `monster`, monster: o3, texture: f2 || Dr(e6.kind), frames: false, name: o3 ? V.monster(o3.id) : e6.kind, scale: o3?.scale ?? 1, gait: Xr(o3), shrink: di(o3), glow: o3?.rare ? 16773800 : u2 ? 16763194 : o3?.champ ? 8045823 : void 0, boss: !!o3?.boss || o3?.siege === `gate` || o3?.siege === `pillar` || !!o3?.cart || !!o3?.ward || !!s3 || e6.kind === `warTuongChinh` || e6.kind === `warTuongTa`, sub: o3?.boss ? V.bossTitle(o3.id) : o3?.rare ? I(`ui.fx.rareSub`, { level: Vn(n3) }) : u2 ? I(`ui.fx.eliteSub`, { level: Vn(n3) }) : Vn(n3), nameColor: l2 ? l2 === `ally` ? `#8ec8ff` : `#ff8a8a` : o3?.boss ? `#ff7a5a` : o3?.rare ? `#fff2a8` : o3?.elite ? `#ffd23a` : o3?.champ ? `#8fd0ff` : ci(r2, n3), x: e6.x, y: e6.y }), o3?.boss && ni(this, a3), this.views.set(t3, a3);
      }
      let p2 = a3.labelLocale !== n2, m2 = this.mobLevel(o3);
      if (p2 || a3.labelLevel !== m2) {
        a3.labelLevel = m2;
        let t4 = o3?.boss ? V.bossTitle(o3.id) : o3?.rare ? I(`ui.fx.rareSub`, { level: Vn(m2) }) : u2 ? I(`ui.fx.eliteSub`, { level: Vn(m2) }) : Vn(m2);
        a3.setLabel(o3 ? V.monster(o3.id) : e6.kind, t4);
      }
      if (a3.setHp(e6.hp, e6.maxHp), d2) {
        this.need(f2) && a3.setStill(f2, Nn(d2.key) === `e`);
        let e7 = vn(d2.owner), t4 = e7 === `npc` ? I(`ui.siege.guardName`) : e7 === `ally` ? I(`ui.siege.ours`) : xn.msg?.room?.guilds.find((e8) => e8.gid === d2.owner)?.name ?? ``;
        a3.setLabel(V.monster(o3.id), t4, e7 === `ally` ? `#9ef0c0` : e7 === `foe` ? `#ff8a8a` : `#f4ead2`);
      }
      if (s3) {
        this.need(f2) && a3.setStill(f2, false);
        let e7 = In(s3);
        a3.setLabel(V.monster(o3.id), s3.owner ? Pn(s3.owner) : I(`ui.war.flagFree`), e7 === `ally` ? `#9ef0c0` : e7 === `foe` ? `#ff8a8a` : `#f4ead2`);
      }
      if (l2 && a3.setLabel(Tn() ? I(`ui.xwar.troop.${$e[e6.kind]?.[0] ?? `binh`}`) : V.monster(o3.id), Pn(o3.warSide), l2 === `ally` ? `#8ec8ff` : `#ff8a8a`), o3?.cart) {
        let n3 = e6.hp / Math.max(1, e6.maxHp), r3 = n3 <= 0.4 ? `${Dr(e6.kind)}-crack` : Dr(e6.kind);
        this.need(r3) && a3.setTex(r3), n3 <= 0.4 && this.need(`${Dr(e6.kind)}-broken`);
        let i3 = dn(), s4 = !!i3 && i3.gid === $t.guild?.id;
        this.carts.set(t3, { kind: e6.kind, hp: n3, x: a3.x, y: a3.y, h: a3.bodyH, sx: a3.spr.scaleX, flip: a3.spr.flipX, tex: a3.spr.texture.key, map: R.mapId, st: i3?.st ?? 0 }), a3.setLabel(V.monster(o3.id), i3 ? `«${i3.guild}»` : ``, s4 ? `#9ef0c0` : `#ff8a8a`);
      }
      if (o3?.ward) {
        let t4 = e6.hp / Math.max(1, e6.maxHp) <= 0.5 ? `${Dr(e6.kind)}-crack` : Dr(e6.kind);
        this.need(t4) && a3.setTex(t4), this.need(`${Dr(e6.kind)}-broken`);
      }
      a3.labelLocale = n2, a3.setLabelVisible(N.names && (B.target?.id === t3 || !!o3?.boss || u2 || !!o3?.rare || !!o3?.champ || !!d2 || !!o3?.cart || !!s3));
    }));
    for (let [e6, t3] of this.views) if (!i2.has(e6)) {
      let n3 = this.carts.get(e6);
      n3 && (this.cartGone({ ...n3, x: t3.x, y: t3.y, h: t3.bodyH, sx: t3.spr.scaleX, flip: t3.spr.flipX, tex: t3.spr.texture.key }), this.carts.delete(e6)), t3.destroy(), this.views.delete(e6);
    }
  }
  resolveBodyMove(from, to) {
    if (this.bodyIndexAt !== this.patchAt) {
      let bodies = [], state = this.state();
      state?.players?.forEach((player, id) => {
        id !== this.selfId && player.hp > 0 && player.action !== `dead` && bodies.push({ id, x: player.x, y: player.y, radius: PLAYER_BODY_RADIUS });
      });
      state?.monsters?.forEach((monster, id) => {
        monster.hp > 0 && bodies.push({ id, x: monster.x, y: monster.y, radius: actorBodyRadius(!!j[monster.kind]?.boss) });
      });
      this.bodyIndex.rebuild(bodies), this.bodyIndexAt = this.patchAt;
    }
    return resolveActorMovement({ fromX: from.x, fromY: from.y, toX: to.x, toY: to.y, radius: PLAYER_BODY_RADIUS,
      bodies: this.bodyIndex.nearby(from.x, from.y, to.x, to.y, PLAYER_BODY_RADIUS, this.selfId),
      canOccupy: (x, y) => !terrainBodyBlocked(this.ctrl.map, x, y, PLAYER_BODY_RADIUS) });
  }
  correctActor(packet) {
    if (!this.ctrl.correct(packet)) return;
    let player = this.state()?.players.get(this.selfId);
    if (player) player.x = packet.x, player.y = packet.y;
    let view = this.views.get(this.selfId);
    if (!view) return;
    let position = this.ctrl.pos, distance = Math.hypot(view.x / 32 - position.x, view.y / 32 - position.y);
    packet.teleport === true || packet.k === `blink` || packet.k === `teleport` || distance > 4 ? view.snap(position.x, position.y) : view.glide(position.x, position.y);
  }
  acknowledgeActor(packet) {
    if (!this.ctrl) return;
    let previous = { ...this.ctrl.pos };
    if (!this.ctrl.acknowledge(packet)) return;
    // This position is committed by the server. It also prevents auto combat
    // handing control back to the room's older, tick-batched position sample.
    let player = this.state()?.players.get(this.selfId);
    if (player) player.x = packet.x, player.y = packet.y;
    let view = this.views.get(this.selfId), position = this.ctrl.pos;
    if (view && Math.hypot(position.x - previous.x, position.y - previous.y) > 0.001) {
      Math.hypot(position.x - previous.x, position.y - previous.y) > 4 ? view.snap(position.x, position.y) : view.glide(position.x, position.y);
    }
  }
  pushActorSample(view, actor, at, now) {
    if (!view || view.local || view.sampleAt === at || view.motionAt && now - view.motionAt < 250) return;
    view.sampleAt = at, view.push(actor.x, actor.y, at);
  }
  stepActor(e5, t2, n2, r2) {
    if (e5.kind === `player`) {
      let i3 = t2.players.get(e5.id);
      if (!i3) return;
      if (e5.labelVisible !== r2 && e5.setLabelVisible(r2), e5.id === this.selfId) {
        let t3 = !L.auto || this.ctrl.steering || this.ctrl.awaitingMove;
        if (e5.local !== t3) {
          let target = t3 ? this.ctrl.pos : i3;
          Math.hypot(e5.x / 32 - target.x, e5.y / 32 - target.y) > 4 ? e5.snap(target.x, target.y) : e5.glide(target.x, target.y);
          e5.sampleAt = void 0;
        }
        e5.local = t3, e5.self = true, t3 ? (e5.x = this.ctrl.pos.x * 32, e5.y = this.ctrl.pos.y * 32, this.ctrl.moving && (e5.moving = true)) : this.pushActorSample(e5, i3, this.patchAt || n2, n2);
        let r3 = B.target ? this.views.get(B.target.id) : void 0, a2 = !!r3 && !r3.dead && Math.hypot(r3.x - e5.x, r3.y - e5.y) < 192;
        e5.engaged = !!(L.auto || this.ctrl.fighting) && a2, a2 && !e5.moving && n2 >= e5.attackUntil && n2 >= e5.castUntil && e5.faceTowards(r3.x / 32, r3.y / 32);
      } else this.pushActorSample(e5, i3, this.patchAt || n2, n2);
      (i3.action === Qe.CAST || i3.action === Qe.MEDITATE || i3.action === Qe.BREAKTHROUGH || i3.action === Qe.TRIBULATION) && (e5.castUntil = n2 + 100), this.effectsOn(e5, i3, i3.action, n2);
      return;
    }
    let i2 = t2.monsters?.get(e5.id);
    if (i2) {
      if (this.pushActorSample(e5, i2, this.patchAt || n2, n2), i2.hp > 0 && e5.c.visible) {
        let t3 = j[i2.kind];
        (t3?.elite || t3?.warSide && $e[i2.kind][0] !== `binh` || t3?.rare || t3?.champ) && this.drawEliteRing(e5, n2, !!t3?.rare, !!t3?.champ);
      }
      this.effectsOn(e5, i2, i2.action, n2);
    }
  }
  xray(e5) {
    let t2 = this.views.get(this.selfId);
    if (!t2) return;
    if (e5 - this.hiddenAt > 150) {
      this.hiddenAt = e5;
      let n3 = t2.spr.getBounds(), r2 = new q.Geom.Rectangle(n3.x + n3.width * 0.3, n3.y + n3.height * 0.2, n3.width * 0.4, n3.height * 0.6);
      this.covering.clear();
      for (let e6 of this.occluders) {
        if (e6.depth <= t2.c.depth || Math.abs(e6.x - t2.x) > e6.displayWidth || Math.abs(e6.y - t2.y) > e6.displayHeight + n3.height) continue;
        let i2 = e6.getBounds();
        q.Geom.Rectangle.Overlaps(r2, new q.Geom.Rectangle(i2.x + i2.width * 0.12, i2.y + i2.height * 0.1, i2.width * 0.76, i2.height * 0.8)) && this.covering.add(e6);
      }
      this.hidden = this.covering.size > 0;
    }
    for (let e6 of this.covering) this.fading.add(e6);
    for (let e6 of this.fading) {
      let t3 = this.covering.has(e6) ? 0.45 : 1;
      e6.alpha === t3 ? t3 === 1 && this.fading.delete(e6) : e6.setAlpha(Math.abs(e6.alpha - t3) < 0.02 ? t3 : e6.alpha + (t3 - e6.alpha) * 0.18);
    }
    if (this.ghostA += ((this.hidden ? 0.22 : 0) - this.ghostA) * 0.16, this.ghostA < 0.02) {
      this.ghostA = 0, this.ghost?.setVisible(false);
      return;
    }
    this.ghost ??= this.add.sprite(0, 0, t2.spr.texture.key).setOrigin(0.5, 1).setDepth(1e7).setTint(4164863).setTintMode(q.TintModes.FILL);
    let n2 = t2.spr.getWorldTransformMatrix();
    this.ghost.setVisible(true).setAlpha(this.ghostA).setTexture(t2.spr.texture.key, t2.spr.frame.name).setFlipX(t2.spr.flipX).setPosition(n2.tx, n2.ty).setScale(t2.spr.scaleX, t2.spr.scaleY).setAngle(t2.spr.angle);
  }
  footDust(e5) {
    for (let t2 of this.views.values()) if (!(t2.dead || t2.floats || t2.kind === `npc` || !t2.c.visible)) {
      if (t2.justLanded) {
        t2.justLanded = false, this.fx.dustPuff(t2.x, t2.y, true);
        continue;
      }
      t2.lift > 1 || t2.moving && t2.speedPx > 0.09 && e5 - t2.lastDustAt > 170 && (t2.lastDustAt = e5, this.fx.dustPuff(t2.x + (Math.random() - 0.5) * 6, t2.y));
    }
  }
  nearAt = 0;
  nearBuf = new Float64Array(160);
  hitAt = /* @__PURE__ */ new Map();
  crowded = false;
  viewWH = { w: 0, h: 0 };
  sentNear = 0;
  shownN() {
    let e5 = Ot ? at.tight : jt.touch ? at.touch : at.desk;
    return Ht ? Math.min(e5, 10) : e5;
  }
  sendView() {
    this.viewWH.w && (this.sentNear = this.shownN(), U(`view`, { ...this.viewWH, near: this.sentNear }));
  }
  markNear(e5, t2) {
    if (t2 - this.nearAt < 250) return;
    this.nearAt = t2;
    let n2 = this.shownN();
    n2 !== this.sentNear && this.sendView();
    let r2 = this.views.get(this.selfId), i2 = e5.players.get(this.selfId), a2 = [];
    for (let e6 of this.views.values()) e6.kind === `player` && e6 !== r2 && a2.push(e6);
    let o2 = N.otherFx === `name`;
    for (let n3 of a2) n3.ghost = o2 && !this.fullBody(n3.id, e5.players.get(n3.id), t2);
    let s2 = [];
    i2 && e5.players.size > n2 && e5.players.forEach((e6, t3) => s2.push({ id: t3, x: e6.x, y: e6.y }));
    let c2 = i2 && s2.length ? it(i2.x, i2.y, s2, n2, this.nearBuf) : null;
    this.crowded = !!c2, this.nearCell = c2, this.nearMine = i2 ?? null;
    for (let [e6, n3] of this.hitAt) t2 - n3 > Tc * 2 && this.hitAt.delete(e6);
    if (this.nearKeep = null, !c2) {
      for (let e6 of a2) e6.far = false, e6.nearAt = t2;
      return;
    }
    Ot && i2 && (this.nearKeep = this.keepNear(e5, n2, t2, i2));
    for (let n3 of a2) this.nearOk(n3.id, e5.players.get(n3.id), t2) ? (n3.far = false, n3.nearAt = t2) : t2 - n3.nearAt > Tc && (n3.far = true);
  }
  nearCell = null;
  nearMine = null;
  nearKeep = null;
  nearOk(e5, t2, n2) {
    return this.nearKeep ? this.nearKeep.has(e5) || e5 === B.target?.id : this.nearRank(e5, t2, n2) >= 0;
  }
  fullBody(e5, t2, n2) {
    return e5 === B.target?.id || !!t2 && this.mates.has(t2.name) || !!L.foes?.includes(e5) || n2 - (this.hitAt.get(e5) ?? -1 / 0) < Tc * 2;
  }
  nearRank(e5, t2, n2) {
    let r2 = this.nearMine;
    return !this.nearCell || !r2 || e5 === B.target?.id ? 0 : t2 && this.mates.has(t2.name) ? 1 : L.foes?.includes(e5) || n2 - (this.hitAt.get(e5) ?? -1 / 0) < Tc * 2 ? 2 : t2 && Ye(t2, r2) ? 3 : this.nearCell.has(e5) ? 4 : r2.guild && t2?.guild === r2.guild ? 5 : -1;
  }
  keepNear(e5, t2, n2, r2) {
    let i2 = 0;
    for (let [e6, t3] of Object.entries(this.textures.list)) Oc.test(e6) && (i2 += (t3.source[0]?.width ?? 0) * (t3.source[0]?.height ?? 0) * 4);
    let a2 = i2 > (Ht ? 64 : 96) << 20, o2 = [];
    return e5.players.forEach((e6, t3) => {
      let i3 = t3 === this.selfId ? -1 : this.nearRank(t3, e6, n2), s2 = i3 <= 1 ? i3 : this.views.get(t3)?.far === false ? 2 : 3 + i3;
      i3 >= 0 && (!a2 || s2 <= 2) && o2.push({ id: t3, k: s2, d: (e6.x - r2.x) ** 2 + (e6.y - r2.y) ** 2 });
    }), o2.length > t2 || a2 ? new Set(o2.sort((e6, t3) => e6.k - t3.k || e6.d - t3.d).slice(0, t2).map((e6) => e6.id)) : null;
  }
  effectsOn(e5, t2, n2, r2) {
    if (!e5.c.visible || t2.effects.size === 0 && e5.auraKey === n2 && !Sc.has(n2)) return;
    let i2 = e5.effectState;
    i2.sync(t2.effects, this.patchAt, n2, e5.far || e5.ghost, e5.kind === `player`), e5.setEffects(i2.icons, i2.iconKey), t2.effects.size && !e5.far && !e5.ghost && e5.id !== this.selfId && this.markCue(e5, t2), this.drawAura(e5, t2, n2, r2, e5.far || e5.ghost);
  }
  markCue(e5, t2) {
    let n2 = performance.now();
    if (n2 - this.markLast < xc || this.markShown.has(e5.id) || !this.fx.ownHitRecent(e5.id, 600)) return;
    let r2 = L.root ?? void 0;
    r2 !== this.markRoot && (this.markRoot = r2, this.markList = r2 ? [f(r2), st(r2)].filter((e6) => !!e6) : []);
    for (let r3 of this.markList) {
      let i2 = t2.effects.get(r3.effect), a2 = this.markEnds.get(e5);
      if (i2 && (this.markEnds.set(e5, i2.ends), a2 !== i2.ends)) {
        this.markShown.size > 400 && this.markShown.clear(), this.markShown.add(e5.id), this.markLast = n2, this.fx.markCue(e5, I(`ui.root.markTag`, { label: V.mark(r3) }));
        return;
      }
    }
  }
  drawAura(e5, t2, n2, r2, i2 = false) {
    let a2 = e5.effectState.key, o2 = (e6) => !i2 && t2.effects.has(e6), s2 = o2(`bangKet`);
    s2 !== e5.frozen && (e5.frozen = s2, s2 ? this.fx.freezeIn(e5) : this.fx.melt(e5));
    let c2 = o2(`hatTung`);
    if (c2 !== e5.airborne && (e5.airborne = c2, c2 && (e5.launchUp(r2, q.Math.Clamp(t2.effects.get(`hatTung`).ends - Pt(), 200, 1200)), this.fx.launchDust(e5))), !i2 && r2 - e5.lastFxAt > Cc) {
      e5.lastFxAt = r2;
      let t3 = (Math.random() - 0.5) * 14;
      o2(`burn`) ? this.fx.burst(e5.x + t3, e5.y - 10, void 0, 1, 25, 520, `ember`, 8, { gravity: -40, ambient: true }) : o2(`poison`) && this.fx.burst(e5.x + t3, e5.y - 10, void 0, 1, 20, 600, `drop`, 7, { gravity: -30, ambient: true }), (n2 === Qe.MEDITATE || n2 === Qe.BREAKTHROUGH) && this.fx.burst(e5.x + t3 * 1.6, e5.y - 6, n2 === Qe.MEDITATE ? 13627135 : 16773808, 1, 12, 1300, `spark`, 7, { gravity: -26, ambient: true });
    }
    if (e5.auraKey === a2 && !Sc.has(n2)) return;
    e5.auraKey = a2, hi(this, e5, o2, (e6) => t2.effects.get(e6)?.stacks ?? 0), this.fx.stage(e5, n2);
    let l2 = s2 ? 10476799 : o2(`slow`) || o2(`hanKhi`) ? 11059455 : o2(`poison`) ? 13168816 : o2(`diamond`) ? 16771232 : o2(`maThan`) && !e5.idleTex.includes(`-ma-`) ? 16747120 : null;
    l2 && !e5.spr.isTinted ? e5.spr.setTint(l2) : !l2 && e5.spr.isTinted && e5.spr.tintMode !== q.TintModes.FILL && e5.spr.clearTint();
  }
  zoneSide(e5, t2) {
    if (t2.hostile) return `foe`;
    if (!t2.owner) return;
    if (t2.owner === this.selfId) return `ally`;
    let n2 = e5.players.get(t2.owner);
    return n2 ? this.mates.has(n2.name) ? `ally` : this.foe(t2.owner, n2) ? `foe` : void 0 : void 0;
  }
  syncZones(e5, t2) {
    let n2 = this.seenScratch, r2 = [];
    n2.clear();
    let i2 = [];
    e5.zones.forEach((e6, a2) => {
      if (n2.add(a2), e6.fx.startsWith(`drop|`) || e6.fx.startsWith(`bao|`)) {
        i2.push([a2, e6]);
        return;
      }
      if (e6.fx === `bonfire`) {
        this.syncFire(a2, e6, t2);
        return;
      }
      if (e6.fx.startsWith(`corpse|`)) {
        this.syncCorpse(a2, e6);
        return;
      }
      if (Je(e6.fx)) {
        this.syncAltar(a2, e6, t2);
        return;
      }
      if (e6.fx === `spar`) {
        this.syncSpar(a2, e6, t2);
        return;
      }
      r2.push([a2, e6]);
    }), this.zones.sync(r2, t2, (t3) => this.zoneSide(e5, t3)), this.vucPress.sync(r2), this.syncDrops(i2);
    for (let [e6, t3] of this.sparRings) n2.has(e6) || (t3.e.stop(), this.tweens.add({ targets: t3.g, alpha: 0, duration: 600, onComplete: () => t3.g.destroy() }), this.time.delayedCall(1e3, () => t3.e.destroy()), this.sparRings.delete(e6));
    for (let [e6, t3] of this.altars) n2.has(e6) || (t3.e.stop(), this.tweens.add({ targets: [t3.img, t3.floor, t3.ring].filter(Boolean), alpha: 0, duration: 600, onComplete: () => {
      t3.img?.destroy(), t3.floor?.destroy(), t3.ring.destroy();
    } }), t3.img && this.tweens.add({ targets: t3.img, scaleY: t3.img.scaleY * 0.6, duration: 600, ease: `Quad.easeIn` }), this.time.delayedCall(1500, () => t3.e.destroy()), this.altars.delete(e6));
    for (let [e6, t3] of this.corpses) n2.has(e6) || (t3.e.stop(), this.tweens.add({ targets: [t3.img, t3.glow].filter(Boolean), alpha: 0, duration: 380, onComplete: () => {
      t3.img?.destroy(), t3.glow.destroy();
    } }), this.time.delayedCall(900, () => t3.e.destroy()), this.corpses.delete(e6));
    for (let [e6, t3] of this.fires) n2.has(e6) || (t3.e.stop(), this.tweens.add({ targets: [t3.img, t3.glow, t3.ring].filter(Boolean), alpha: 0, duration: 700, onComplete: () => {
      t3.img?.destroy(), t3.glow.destroy(), t3.ring.destroy();
    } }), this.time.delayedCall(1200, () => t3.e.destroy()), this.fires.delete(e6));
  }
  dropOpen(e5) {
    return mt(e5, this.selfId, Pt());
  }
  baoOpen() {
    let e5 = Xe(L);
    return e5 >= He.minLevel && !Fe(e5, R.mapId) && Ue(L, `tongVanBao`, Pt()) < He.baoPerDay;
  }
  syncDrops(e5) {
    if (this.drops.sync(e5, (e6) => this.dropOpen(e6), () => this.baoOpen()), !e5.length || (L.hp ?? 0) <= 0) return;
    let t2 = performance.now(), n2 = this.ctrl.pos;
    for (let [r2, i2] of e5) {
      if (Math.hypot(i2.x - n2.x, i2.y - n2.y) > 1.6 || (this.pickAsk.get(r2) ?? 0) > t2) continue;
      let e6 = gt(i2.fx), a2 = !e6 && ze(i2.fx);
      if (e6 || a2) {
        if (!(e6 ? this.dropOpen(e6) : this.baoOpen())) {
          if (this.pickWant !== r2) continue;
          this.pickWant = ``;
        }
        this.pickAsk.set(r2, t2 + 1500), U(`pickDrop`, { id: r2 });
      }
    }
    if (this.pickAsk.size > 32) for (let [e6, n3] of this.pickAsk) n3 < t2 && this.pickAsk.delete(e6);
  }
  zoneShown(e5, t2, n2, r2, i2) {
    let a2 = this.cameras.main.worldView, o2 = t2 > a2.x - 96 && t2 < a2.right + 96 && n2 > a2.y - 96 && n2 < a2.bottom + 192;
    if (e5.on === o2) return o2;
    e5.on = o2;
    for (let e6 of r2) e6?.setVisible(o2);
    return i2.setVisible(o2), o2 ? i2.resume() : i2.pause(), o2;
  }
  syncCorpse(e5, t2) {
    let n2 = this.corpses.get(e5);
    if (n2) {
      this.zoneShown(n2, t2.x * 32, t2.y * 32, [n2.img, n2.glow], n2.e), !n2.fading && t2.ends - Pt() < 3e3 && (n2.fading = true, n2.img && this.tweens.add({ targets: n2.img, alpha: 0.5, duration: 600 }), this.tweens.add({ targets: n2.glow, alpha: 0.2, duration: 600 }), n2.e.frequency *= 2.5);
      return;
    }
    let r2 = t2.x * 32, i2 = t2.y * 32, a2 = t2.fx.endsWith(`|2`), o2 = `vfx/ntCorpse${a2 ? 2 : 1}`, s2 = this.need(o2) && this.textures.exists(o2) ? this.add.image(r2, i2 + 4, o2).setOrigin(0.5, 0.78).setDepth(-6) : null;
    if (s2) {
      let e6 = 32 * (a2 ? 1.5 : 1.05) / s2.width;
      s2.setScale(e6, e6 * 0.2), this.tweens.add({ targets: s2, scaleY: e6, duration: 260, ease: `Back.easeOut` });
    }
    let c2 = this.add.image(r2, i2, `p:glow`).setTint(6279344).setAlpha(0).setDepth(-7);
    c2.setScale(32 * (a2 ? 2 : 1.4) / c2.width, 32 * (a2 ? 1 : 0.7) / c2.height), this.tweens.add({ targets: c2, alpha: 0.45, duration: 300 });
    let l2 = this.add.particles(r2, i2 - 4, `p:fog`, { speedY: { min: -26, max: -12 }, speedX: { min: -5, max: 5 }, lifespan: { min: 900, max: 1500 }, scale: { start: 0.18, end: 0.05 }, alpha: { start: 0.5, end: 0 }, tint: [6279344, 12579040], frequency: a2 ? 260 : 420, emitZone: Zr(new q.Geom.Circle(0, 0, 8)) }).setDepth(i2 + 1);
    this.corpses.set(e5, { img: s2, glow: c2, e: l2 });
  }
  syncFire(e5, t2, n2) {
    let r2 = t2.x * 32, i2 = t2.y * 32, a2 = this.fires.get(e5);
    if (!a2) {
      let t3 = this.add.graphics().setDepth(-7).fillStyle(16756832, 0.16).fillEllipse(r2, i2 + 6.4, 102.4, 48).fillStyle(16765056, 0.14).fillEllipse(r2, i2 + 6.4, 60.8, 28.8), n3 = this.add.image(r2, i2 - 9.6, `p:fog`).setTint(16752704).setBlendMode(q.BlendModes.ADD).setDepth(i2 - 1);
      n3.setScale(96 / n3.width);
      let o3 = this.textures.exists(`prop/bonfire`) ? this.add.image(r2, i2 + 11.2, `prop/bonfire`).setOrigin(0.5, 0.96).setDepth(i2) : null, s2 = o3 ? 54.4 / o3.width : 1, c2 = this.add.particles(r2, i2 - 16, `p:spark`, { speedY: { min: -46, max: -18 }, speedX: { min: -10, max: 10 }, lifespan: { min: 700, max: 1300 }, scale: { start: 0.55, end: 0 }, alpha: { start: 0.95, end: 0 }, tint: [16773280, 16756800, 16742954], blendMode: `ADD`, frequency: 110, emitZone: Zr(new q.Geom.Circle(0, 0, 9.6)) }).setDepth(i2 + 1);
      c2.explode(22, 0, 0), o3 && (o3.setScale(s2 * 0.25), this.tweens.add({ targets: o3, scale: s2, duration: 420, ease: `Back.easeOut` })), t3.setAlpha(0), this.tweens.add({ targets: t3, alpha: 1, duration: 500 }), this.cameras.main.worldView.contains(r2, i2) && M.sfx(`cast`, { el: `hoa`, gain: 0.5 }), a2 = { img: o3, glow: n3, ring: t3, e: c2 }, this.fires.set(e5, a2);
    }
    if (!this.zoneShown(a2, r2, i2, [a2.img, a2.glow, a2.ring], a2.e)) return;
    let o2 = 0.5 + 0.3 * Math.sin(n2 / 170) + 0.2 * Math.sin(n2 / 53 + 1.3);
    a2.glow.setAlpha(0.35 + 0.25 * o2);
  }
  syncAltar(e5, t2, n2) {
    let r2 = t2.x * 32, i2 = t2.y * 32, a2 = this.altars.get(e5);
    a2 || (a2 = { img: null, floor: null, r: 0, ring: this.add.graphics().setDepth(-7), e: this.add.particles(r2, i2, `p:petal`, { emitZone: Zr(new q.Geom.Circle(0, 0, t2.r * 32 * 0.85)), speedY: { min: -16, max: -5 }, speedX: { min: -6, max: 6 }, rotate: { min: 0, max: 360 }, lifespan: 1500, scale: { start: 0.6, end: 0 }, alpha: { start: 0.8, end: 0 }, tint: [13777454, 16765562, 15909466], frequency: 150 }).setDepth(i2 + 2), fx: ``, pulse: n2 + 1e3 }, this.altars.set(e5, a2));
    let o2 = `vfx/${ua[t2.fx]?.floor}`;
    if (!a2.floor && this.textures.exists(o2) && (a2.floor = this.add.image(r2, i2, o2).setDepth(-6).setAlpha(0).setVisible(a2.on !== false), a2.ring.clear()), this.zoneShown(a2, r2, i2, [a2.img, a2.floor, a2.ring], a2.e)) {
      if (a2.floor && a2.r !== t2.r) {
        let e6 = t2.r * 2 * 32 * 1.08 / a2.floor.width;
        a2.r || (a2.floor.setScale(e6 * 0.35), this.tweens.add({ targets: a2.floor, alpha: 0.85, duration: 300 })), this.tweens.add({ targets: a2.floor, scale: e6, duration: 420, ease: `Back.easeOut` }), a2.r = t2.r;
      }
      if (a2.fx !== t2.fx) {
        let e6 = `vfx/${t2.fx}`, n3 = Number(t2.fx.slice(-1)) || 1;
        if (this.textures.exists(e6)) {
          a2.img ??= this.add.image(r2, i2 + 11.2, e6).setOrigin(0.5, 0.92).setDepth(i2), a2.img.setTexture(e6);
          let t3 = 32 * (1.2 + 0.4 * n3) / a2.img.width;
          a2.img.setScale(t3 * 0.3), this.tweens.add({ targets: a2.img, scale: t3, duration: 420, ease: `Back.easeOut` });
        }
        a2.fx = t2.fx, a2.e.clearEmitZones(), a2.e.addEmitZone(Zr(new q.Geom.Circle(0, 0, t2.r * 32 * 0.85)));
      }
      a2.floor ? n2 >= a2.pulse && (a2.pulse = n2 + 1e3, this.tweens.add({ targets: a2.floor, alpha: { from: 1, to: 0.85 }, duration: 650, ease: `Quad.easeOut` })) : a2.ring.clear().fillStyle(15909466, 0.12).fillEllipse(r2, i2, t2.r * 2 * 32, t2.r * 2 * 32 * 0.62);
    }
  }
  cartRing = null;
  carts = /* @__PURE__ */ new Map();
  cartGone(e5) {
    let t2 = Be(e5.map), n2 = t2 ? Re(t2, t2.len) : null, r2 = e5.hp <= 0.02, i2 = !r2 && !!n2 && e5.st >= He.stations && Math.hypot(e5.x / 32 - n2.x, e5.y / 32 - n2.y) <= 1.5;
    if (r2) {
      this.fx.cartEnd(e5.x, e5.y, e5.h, true);
      let t3 = `${Dr(e5.kind)}-broken`;
      if (!this.textures.exists(t3)) return;
      let n3 = this.add.image(e5.x, e5.y, t3).setOrigin(0.5, 1).setScale(e5.sx).setFlipX(e5.flip).setDepth(e5.y).setAlpha(0);
      this.tweens.add({ targets: n3, alpha: 1, delay: 80, duration: 120 }), this.tweens.add({ targets: n3, alpha: 0, delay: 5e3, duration: 800, onComplete: () => n3.destroy() });
      return;
    }
    if (!this.textures.exists(e5.tex)) return;
    let a2 = this.add.image(e5.x, e5.y, e5.tex).setOrigin(0.5, 1).setScale(e5.sx).setFlipX(e5.flip).setDepth(e5.y), o2 = i2 && t2 ? Ie(t2).dinh : null, s2 = o2 ? o2.x * 32 - e5.x : 0, c2 = o2 ? o2.y * 32 - e5.y : 0, l2 = Math.hypot(s2, c2) || 1;
    this.tweens.add({ targets: a2, alpha: 0, x: e5.x + s2 / l2 * 32 * 0.35 * !!o2, y: e5.y + c2 / l2 * 32 * 0.35 * !!o2, scale: e5.sx * (i2 ? 0.92 : 1), duration: i2 ? 420 : 320, ease: `Quad.easeIn`, onComplete: () => a2.destroy() }), i2 && this.fx.cartEnd(e5.x, e5.y, e5.h, false);
  }
  tvPosts = null;
  syncTvPosts() {
    let e5 = dn(), t2 = e5 ? `${e5.map}.${e5.gid}` : ``;
    if (this.tvPosts && this.tvPosts.key !== t2) {
      let e6 = this.tvPosts.p.dinh;
      this.occluders = this.occluders.filter((t3) => t3 !== e6), this.covering.delete(e6), this.fading.delete(e6), this.tvPosts.p.destroy(), this.tvPosts = null;
    }
    if (e5) {
      if (!this.tvPosts) {
        let n2 = Be(e5.map);
        if (!n2 || !this.need(`prop/coTieu`, `prop/coTieuGiao`)) return;
        this.tvPosts = { key: t2, p: uc(this, n2, this.statics.map((e6) => e6.o)) }, this.occluders.push(this.tvPosts.p.dinh);
      }
      this.tvPosts.p.posts.forEach((t3, n2) => t3.setAlpha(n2 < e5.st ? 0.55 : 1));
    }
  }
  syncCartRing(e5) {
    let t2 = dn(), n2;
    if (t2?.phase === `go` && e5.monsters?.forEach((e6, t3) => {
      !n2 && e6.hp > 0 && j[e6.kind]?.cart && (n2 = this.views.get(t3));
    }), !n2) {
      this.cartRing?.setVisible(false);
      return;
    }
    if (!this.cartRing) {
      let e6 = He.zoneR * 32, t3 = Math.ceil(e6 * 2 + 32), n3 = t3 / 2;
      if (!this.textures.exists(`tv:ring`)) {
        let r2 = this.make.graphics({}, false);
        r2.fillStyle(16757370, 0.04).fillCircle(n3, n3, e6), r2.lineStyle(22.4, 15892572, 0.1).strokeCircle(n3, n3, e6), r2.lineStyle(8, 15892572, 0.22).strokeCircle(n3, n3, e6), r2.lineStyle(3, 14243130, 0.85).strokeCircle(n3, n3, e6), r2.lineStyle(2, 16760970, 0.8);
        for (let t4 = 0; t4 < 24; t4++) {
          let i2 = t4 / 24 * Math.PI * 2;
          r2.beginPath(), r2.arc(n3, n3, e6 - 5.12, i2, i2 + 0.08), r2.strokePath();
        }
        r2.generateTexture(`tv:ring`, t3, t3), r2.destroy();
      }
      this.cartRing = this.add.image(0, 0, `tv:ring`).setDepth(-7);
    }
    this.cartRing.setVisible(true).setPosition(n2.x, n2.y);
  }
  syncSpar(e5, t2, n2) {
    let r2 = t2.x * 32, i2 = t2.y * 32, a2 = t2.r * 32, o2 = this.sparRings.get(e5);
    if (!o2) {
      let t3 = this.add.graphics().setDepth(-7), s3 = new q.Geom.Circle(0, 0, a2), c3 = this.add.particles(r2, i2, `p:spark`, { emitZone: { type: `edge`, source: s3, quantity: 4, yoyo: false }, speedY: { min: -40, max: -16 }, lifespan: { min: 600, max: 1100 }, scale: { start: 0.5, end: 0 }, alpha: { start: 0.9, end: 0 }, tint: [16773280, 16760896], blendMode: `ADD`, frequency: 140 }).setDepth(i2);
      c3.explode(28, 0, 0), o2 = { g: t3, e: c3, born: n2 }, this.sparRings.set(e5, o2), this.cameras.main.worldView.contains(r2, i2) && M.sfx(`whoosh`, { gain: 0.7 });
    }
    let s2 = q.Math.Easing.Back.Out(Math.min(1, (n2 - o2.born) / 520)), c2 = a2 * Math.max(0.05, s2), l2 = !!(wn.msg && Math.abs(wn.msg.x - t2.x) < 0.01 && Math.abs(wn.msg.y - t2.y) < 0.01 ? wn.msg : null)?.outAt && Math.sin(n2 / 90) > 0, u2 = 0.5 + 0.5 * Math.sin(n2 / 420), d2 = l2 ? 16730682 : 16761370, f2 = o2.g.clear();
    f2.fillStyle(16771488, 0.07 + 0.03 * u2).fillCircle(r2, i2, c2), f2.lineStyle(19.2, d2, 0.16 + 0.08 * u2).strokeCircle(r2, i2, c2), f2.lineStyle(7.04, d2, 0.32).strokeCircle(r2, i2, c2), f2.lineStyle(4, d2, 0.95).strokeCircle(r2, i2, c2), f2.lineStyle(1.5, l2 ? 16765128 : 12071466, 0.75).strokeCircle(r2, i2, c2 - 8.96);
    let p2 = n2 / 6e3, m2 = c2 - 4.48;
    f2.lineStyle(2, d2, 0.7);
    for (let e6 = 0; e6 < 24; e6++) {
      let t3 = p2 + e6 / 24 * Math.PI * 2;
      f2.beginPath(), f2.arc(r2, i2, m2, t3, t3 + 0.07), f2.strokePath();
    }
    for (let e6 = 0; e6 < 4; e6++) {
      let t3 = e6 / 4 * Math.PI * 2 + Math.PI / 4;
      f2.fillStyle(16774336, 0.85).fillCircle(r2 + Math.cos(t3) * c2, i2 + Math.sin(t3) * c2, 4 + 1.5 * u2);
    }
  }
  drawEliteRing(e5, t2, n2 = false, r2 = false) {
    let i2 = 34 * e5.baseScale, a2 = 0.5 + 0.5 * Math.sin(t2 / (n2 ? 240 : 420));
    if (n2) {
      this.eliteRing.fillStyle(16773800, 0.32 + 0.2 * a2).fillEllipse(e5.x, e5.y - 1, i2 * 1.7, i2 * 0.7), this.eliteRing.lineStyle(3, 16777215, 0.7 + 0.3 * a2).strokeEllipse(e5.x, e5.y - 1, i2 * 1.7, i2 * 0.7), this.eliteRing.lineStyle(2, 16761370, 0.9).strokeEllipse(e5.x, e5.y - 1, i2 * 1.45, i2 * 0.58);
      return;
    }
    this.eliteRing.fillStyle(r2 ? 8045823 : 16765498, 0.16 + 0.1 * a2).fillEllipse(e5.x, e5.y - 1, i2 * 1.25, i2 * 0.5), this.eliteRing.lineStyle(2, r2 ? 3841279 : 16758810, 0.75 + 0.2 * a2).strokeEllipse(e5.x, e5.y - 1, i2 * 1.25, i2 * 0.5);
  }
  walkDo(e5, t2, n2, r2) {
    if (n2()) {
      r2();
      return;
    }
    this.ctrl.moveTo(e5, t2), this.goDo = { near: n2, f: r2, until: performance.now() + 8e3 };
  }
  stepGoDo(e5) {
    let t2 = this.goDo;
    t2 && (t2.near() ? (this.goDo = null, t2.f()) : e5 > t2.until && (this.goDo = null, B.hint = I(`ui.gv.g.tooFar`)));
  }
  plotRelease() {
    let e5 = this.gvPress;
    e5 && (e5.timer.remove(), this.gvPress = null, this.plotAct(e5.plot));
  }
  plotAct(e5) {
    let t2 = dr();
    if (!t2 || !this.play) return;
    let n2 = t2.name === L.name, r2 = Pt(), i2 = t2.g.plots[e5] ?? null, [a2, o2] = this.lay.spots.plots[e5], s2 = () => m(this.ctrl.pos, { x: a2, y: o2 }), c2 = o2 + 1.1, l2 = (t3) => this.walkDo(a2, c2, () => s2() <= 1.8, () => {
      _r.sel = -1, this.play?.startCare(e5, t3, () => U(`gvCare`, { plot: e5 }));
    });
    if (!vr(t2, e5)) {
      fr(e5, this.ctrl.pos);
      return;
    }
    if (!n2) {
      i2 && ee(sr(i2), r2) && !Gn(t2, e5, r2).care ? l2(i2.ev.k) : fr(e5, this.ctrl.pos);
      return;
    }
    if (!i2) {
      fr(e5, this.ctrl.pos);
      return;
    }
    if (r2 >= i2.ripe) {
      this.walkDo(a2, c2, () => s2() <= 1.8, () => {
        U(`gvHarvest`, { plot: e5 });
        let t3 = this.views.get(this.selfId);
        t3 && this.play?.fly(`prop/gvHerb-${i2.herb}-2`, a2 * 32, (o2 - 0.3) * 32, t3.x, t3.y);
      });
      return;
    }
    if (ee(sr(i2), r2)) {
      l2(i2.ev.k);
      return;
    }
    fr(e5, this.ctrl.pos);
  }
  furnaceTap(e5) {
    let t2 = L.gv?.fur[e5];
    if (!t2 || Pt() < t2.ends) {
      qn(`danPhong`, void 0, e5);
      return;
    }
    let [n2, r2] = this.lay.spots.furnaces[e5];
    this.walkDo(n2, r2 + 1, () => m(this.ctrl.pos, { x: n2, y: r2 }) < 2.2, () => U(`gvTake`, {}));
  }
  woodTap(e5) {
    let t2 = dr()?.g.wood?.[e5];
    if (!t2) return;
    if (Pt() < t2.ripe) {
      B.hint = I(`ui.gv.wood.wait`, { time: At(t2.ripe) });
      return;
    }
    let [n2, r2] = this.lay.spots.wood[e5];
    this.walkDo(n2, r2 + 0.8, () => m(this.ctrl.pos, { x: n2, y: r2 }) < 2.2, () => {
      U(`gvWood`, { i: e5 });
      let t3 = this.views.get(this.selfId);
      t3 && this.play?.fly(`icon/linh-moc`, n2 * 32, (r2 - 1.2) * 32, t3.x, t3.y);
    });
  }
  editTap(e5, t2) {
    let n2 = _r.edit;
    if (n2.hold) {
      let r3 = { ...n2.hold, ...rr(e5, t2) }, i3 = Zn(r3);
      if (n2.at = { x: r3.x, y: r3.y }, i3) {
        M.sfx(`error`, { gain: 0.5 }), B.hint = I(`ui.gv.edit.why.${i3}`);
        return;
      }
      M.sfx(`gv-place`), n2.list = [...n2.list, r3], n2.hold = null, n2.at = null;
      return;
    }
    let r2 = this.garden.pickDecor(e5, t2, n2.list);
    if (r2 === null) return;
    let i2 = n2.list[r2];
    M.sfx(`gv-place`, { gain: 0.6 }), n2.list = n2.list.filter((e6, t3) => t3 !== r2), n2.hold = i2.f ? { id: i2.id, f: 1 } : { id: i2.id }, n2.at = { x: i2.x, y: i2.y };
  }
  syncEditCam() {
    let e5 = _r.edit, t2 = this.cameras.main, n2 = e5 ? document.querySelector(`[data-gv="decorEdit"]`)?.getBoundingClientRect() : void 0, r2 = e5 ? `${e5.court}|${this.scale.width}x${this.scale.height}|${Math.round(n2?.top ?? 0)}` : ``;
    if (r2 === this.editCam) return;
    let i2 = this.editCam;
    if (this.editCam = r2, !e5) {
      let e6 = this.views.get(this.selfId);
      e6 && t2.startFollow(e6.c, false, 0.18, 0.18, this.look.x, this.followY()), this.camK = 0, this.fitCamera();
      return;
    }
    i2 || t2.stopFollow();
    let [a2, o2, s2, c2] = this.lay.courts[e5.court % this.lay.courts.length], l2 = this.scale.width, u2 = n2 ? Math.min(this.scale.height, n2.top * Ur) : this.scale.height, d2 = Math.min(l2 / ((s2 + 2) * 32), u2 / ((c2 + 3.5) * 32), 2.5 * Ur), f2 = (a2 + s2 / 2) * 32, p2 = (o2 + c2 / 2 - 0.75) * 32 + (this.scale.height - u2) / 2 / d2;
    t2.setBounds(0, 0, this.def.w * 32, this.def.h * 32 + (this.scale.height - u2) / d2), t2.zoomTo(d2, 300, `Sine.easeInOut`, true), t2.pan(f2, p2, 300, `Sine.easeInOut`, true);
  }
  snapshotGarden() {
    this.game.renderer.snapshot((e5) => {
      let t2 = e5 instanceof HTMLImageElement ? e5.src : ``;
      if (!t2) return;
      let n2 = document.createElement(`a`);
      n2.href = t2, n2.download = `dong-phu-${dr()?.name ?? `thien-kiep-luc`}.png`, n2.click(), W() || this.cameras.main.flash(180, 255, 255, 255), B.hint = I(`ui.gv.card.snapDone`);
    });
  }
  gardenFish() {
    this.play && dr()?.name === L.name && this.fishGo(this.lay.pond.x - this.lay.pond.rx * 0.5, this.lay.pond.y - this.lay.pond.ry - 0.6);
  }
  fishGo(e5, t2) {
    let n2 = () => {
      let e6 = y(L.gv?.day, x(Pt()));
      return b(L.gv?.lv.ngocTuyen ?? 1, e6.fb ?? 0) - (e6.fish ?? 0);
    };
    if (n2() <= 0) {
      B.hint = I(`ui.gv.play.fishNone`);
      return;
    }
    this.walkDo(e5, t2, () => Te(this.ctrl.pos.x, this.ctrl.pos.y, this.lay), () => {
      this.ctrl.stop(), this.play?.startFish(() => U(`gvFish`, {}), n2);
    });
  }
  sitGo() {
    let e5 = (e6, t3) => {
      let n3 = false;
      return this.state()?.players.forEach((r3, i2) => {
        i2 !== this.selfId && Math.hypot(r3.x - e6, r3.y - t3) < 0.5 && (n3 = true);
      }), n3;
    }, t2 = [...this.lay.spots.seats].filter(([t3, n3]) => !e5(t3, n3)).sort((e6, t3) => m(this.ctrl.pos, { x: e6[0], y: e6[1] }) - m(this.ctrl.pos, { x: t3[0], y: t3[1] }))[0];
    if (!t2) {
      B.hint = I(`ui.gv.play.seatsFull`);
      return;
    }
    let [n2, r2] = t2;
    this.walkDo(n2, r2, () => m(this.ctrl.pos, { x: n2, y: r2 }) < 0.45, () => {
      this.state()?.players.get(this.selfId)?.action !== `meditate` && U(`meditate`, { toggle: true });
    });
  }
  gardenMoment(e5, t2 = -1) {
    this.garden?.moment(e5, t2);
  }
  gardenFishLand(e5) {
    let t2 = this.views.get(this.selfId);
    t2 && this.play?.land(e5, { x: t2.x, y: t2.y });
  }
  syncGarden() {
    let e5 = dr(), t2 = this.cameras.main, n2 = Pt(), r2 = !!e5 && e5.name !== L.name, i2 = !r2 && L.gv ? [0, 1, 2].map((e6) => e6 >= ne(L.gv.lv.danPhong) ? `lock` : L.gv.fur[e6] && n2 >= L.gv.fur[e6].ends ? `done` : `idle`) : void 0, a2 = _r.edit, o2 = a2?.hold && a2.at ? { ...a2.hold, ...a2.at, ok: !Zn({ ...a2.hold, ...a2.at }) } : null;
    this.garden.sync({ view: e5, now: n2, open: (t3) => vr(e5, t3), sel: _r.sel, z: Or(t2), basket: r2 ? (t3) => !Gn(e5, t3, n2).steal : void 0, furs: i2, edit: a2 ? { list: a2.list, ghost: o2 } : null });
    let s2 = e5 ? e5.g.theme ?? `thanhSon` : this.themeId;
    if (s2 !== this.themeId && O(s2) === this.mapId && this.need(...this.kitKeys(this.themedDef(s2))) && this.retheme(s2), this.play && n2 - this.evAt > 1e3) {
      this.evAt = n2;
      let t3 = y(L.gv?.day, x(n2));
      this.play.syncEvents(e5 && !r2 ? _(Pe(e5.aid, x(n2), D(n2)), n2, t3.ev ?? 0) : []);
    }
    let c2 = _r.sel;
    if (c2 < 0) {
      z.gvAt && (z.gvAt = null);
      return;
    }
    let [l2, u2] = this.lay.spots.plots[c2];
    if (Math.hypot(this.ctrl.pos.x - l2, this.ctrl.pos.y - u2) > Math.max(3, _r.selD + 1)) {
      _r.sel = -1;
      return;
    }
    let d2 = this.garden.plotRect(c2), f2 = t2.worldView, p2 = this.scale.canvasBounds, m2 = Math.round(p2.x + (d2.x - f2.x) / f2.width * p2.width), h2 = Math.round(p2.y + (d2.y - f2.y) / f2.height * p2.height), g2 = Math.round(d2.width / f2.width * p2.width), v2 = Math.round(d2.height / f2.height * p2.height), b2 = z.gvAt;
    (!b2 || Math.abs(b2.x - m2) >= 1 || Math.abs(b2.y - h2) >= 1 || Math.abs(b2.w - g2) >= 1 || Math.abs(b2.h - v2) >= 1) && (z.gvAt = { x: m2, y: h2, w: g2, h: v2 });
  }
  focused;
  drawTargetRing() {
    this.ring.clear();
    let e5 = this.ctrl.dest;
    if (e5) {
      let t3 = e5.x * 32, n3 = e5.y * 32, r3 = performance.now() / 900 % 1, i3 = 1 - r3 * 0.6;
      this.ring.lineStyle(2, 16765498, 1 - r3).strokeEllipse(t3, n3, 30 * i3, 12 * i3), this.ring.lineStyle(2, 16765498, 0.9).strokeEllipse(t3, n3, 12, 5).fillStyle(16765498, 1).fillEllipse(t3, n3, 4, 2);
    }
    let t2 = B.target ? this.views.get(B.target.id) : void 0;
    B.target && !t2 && B.target.kind !== `npc` && !(B.target.kind === `player` && this.state()?.players.has(B.target.id)) && (B.target = null);
    let n2 = t2 && B.target && t2.kind === `player` ? this.state()?.players.get(B.target.id) : void 0, r2 = !!n2 && (n2.hp > 0 ? this.foe(B.target.id, n2) : z.target?.id === B.target.id && !!z.target.foe);
    if (this.focused !== (r2 ? t2 : void 0) && (this.focused && (this.focused.foeFocus = false), this.focused = r2 ? t2 : void 0, t2 && r2 && (t2.foeFocus = true)), n2 && !r2 && n2.hp > 0 && yn()) {
      B.target = null;
      return;
    }
    if (!t2) return;
    let i2 = 30 * t2.baseScale * (r2 ? 1.3 : 1), a2 = t2.kind === `monster` || r2 ? 14700602 : 10475712, o2 = performance.now() / 600;
    if (r2 && !W()) {
      let e6 = performance.now() / 1100 % 1, n3 = 1.1 + 0.35 * e6;
      this.ring.lineStyle(2, a2, 0.75 * (1 - e6)).strokeEllipse(t2.x, t2.y - 1, i2 * n3, i2 * 0.4 * n3);
    }
    (r2 || t2.kind === `monster`) && this.ring.lineStyle(6, 1779024, 0.45).strokeEllipse(t2.x, t2.y - 1, i2, i2 * 0.4), this.ring.lineStyle(r2 ? 3 : 2, a2, 0.9).strokeEllipse(t2.x, t2.y - 1, i2, i2 * 0.4);
    for (let e6 = 0; e6 < 4; e6++) {
      let n3 = o2 + e6 * Math.PI / 2;
      this.ring.fillStyle(a2, 1).fillCircle(t2.x + Math.cos(n3) * i2 / 2, t2.y - 1 + Math.sin(n3) * i2 * 0.2, 1.6);
    }
  }
  foe(e5, t2) {
    return e5 !== this.selfId && Sn(e5, t2, this.ctrl ? this.ctrl.pos : null, this.mates);
  }
  ruins = /* @__PURE__ */ new Map();
  structsOf = null;
  structs = null;
  syncSiegeRuins() {
    let e5 = xn.msg?.room;
    if (!e5 && !this.ruins.size) return;
    let t2 = /* @__PURE__ */ new Set();
    for (let n2 of e5?.structs ?? []) {
      if (n2.hp > 0 || n2.kind !== `gate` && n2.kind !== `tower`) continue;
      let e6 = n2.kind === `gate` ? Nn(n2.key) : null, r2 = n2.kind === `gate` ? `mob/siegeGate${e6 ? `-side` : ``}-broken` : `mob/siegeTower-broken`, i2 = `${n2.kind}:${n2.key}`;
      t2.add(i2), !this.ruins.has(i2) && this.need(r2) && this.ruins.set(i2, this.add.image(n2.x * 32, n2.y * 32, r2).setOrigin(0.5, 1).setScale(1 / 4).setFlipX(e6 === `e`).setDepth(n2.y * 32 - 1));
    }
    for (let [e6, n2] of this.ruins) t2.has(e6) || (n2.destroy(), this.ruins.delete(e6));
  }
  ownStruct(e5, t2) {
    if (j[t2]?.cart) {
      let e6 = dn();
      return !e6 || e6.phase === `rally` || e6.gid === $t.guild?.id;
    }
    if (j[t2]?.ward) return true;
    let n2 = ln(t2);
    if (n2) return n2 === `ally`;
    let r2 = rn(t2);
    if (r2) return !!r2.owner && r2.owner === kn();
    if (!j[t2]?.siege) return false;
    let i2 = xn.msg?.room?.structs.find((t3) => t3.uid === e5);
    return !!i2 && vn(i2.owner) === `ally`;
  }
  makePet(e5, t2, n2) {
    let [r2 = ``, i2 = `1`, a2 = `0`, o2 = ``] = t2.split(`:`), s2 = Ee[r2], c2 = jr(o2, r2);
    if (!s2 || !this.need(c2)) return null;
    let l2 = Math.max(0, Math.min(5, Number(a2) || 0)), u2 = c2.startsWith(`pet/`), d2 = o2.startsWith(`skin-`) ? o2.slice(5).replace(/-s\d+$/, ``) : ``, f2 = c2 === `pet/${r2}-evo` || !!de[d2]?.human, { name: p2, sub: m2 } = Rc(t2), h2 = new oi(this, { id: `pet:${e5}`, kind: `monster`, texture: c2, frames: false, name: p2, nameColor: se[+i2]?.color || `#ffffff`, shrink: (u2 ? 1 : s2.size) * (1 + (f2 ? 0.02 : 0.04) * l2), gait: vi(c2, j[s2.art]), x: (n2.x + Lc[0]) / 32, y: (n2.y + Lc[1]) / 32, ...l2 >= 3 ? { glow: l2 >= 5 ? 16765498 : 16771232 } : {} });
    return l2 && h2.setLabel(p2, m2, void 0, { color: `#ffd23a`, glow: false }), h2.labelLocale = F.locale, h2.showBar = false, h2.local = true, d2 && ii(this, h2, d2, e5 === L.name), h2;
  }
  makeAlly(e5, t2, n2) {
    let [r2 = ``, i2 = `thaiHu`, a2 = `nu`] = t2.split(`|`), o2 = p[i2] ? i2 : `thaiHu`, s2 = a2 === `nam` ? `nam` : `nu`, c2 = Nr(qr(o2, s2));
    if (!this.need(kr(o2, s2), qr(o2, s2), c2)) return null;
    let l2 = Ot && e5 !== this.selfId, u2 = new oi(this, { id: `ally:${e5}`, kind: `player`, texture: kr(o2, s2), anim: qr(o2, s2), walk: c2, atk: G(qr(o2, s2), `atk`), atkv: l2 ? `` : G(qr(o2, s2), `atkv`), act: l2 ? `` : G(qr(o2, s2), `act`), idle: l2 ? `` : void 0, frames: true, name: I(`ui.ally.illusion`, { name: r2 }), nameColor: `#bfe3ff`, fade: 0.72, tint: 13624575, x: n2.x / 32 + 0.9, y: n2.y / 32 + 0.2 });
    return u2.labelLocale = F.locale, u2.showBar = false, u2.local = true, u2;
  }
  followSeen = /* @__PURE__ */ new Set();
  syncFollowers(e5, t2, n2) {
    let r2 = this.followSeen;
    r2.clear(), e5.players.forEach((e6, i2) => {
      let a2 = this.views.get(i2);
      if (!a2) return;
      r2.add(i2);
      let o2 = this.followers.get(i2);
      o2 || this.followers.set(i2, o2 = {});
      let s2 = a2.dead || a2.far || a2.ghost, c2 = !!lt(e6.ride, e6.pet), l2 = s2 || c2 ? `` : e6.pet ?? ``, u2 = s2 ? `` : e6.ally ?? ``, d2 = o2.morph !== void 0 && o2.morph !== c2 && !s2;
      if (o2.morph = c2, d2 && c2 && this.fx.petMorph(o2.pet?.v ?? a2, a2, true), (o2.pet?.key ?? ``) !== l2) {
        o2.pet && this.lunges.delete(o2.pet.v), o2.pet?.v.destroy();
        let e7 = l2 ? this.makePet(i2, l2, a2) : null;
        o2.pet = e7 ? { key: l2, v: e7 } : void 0;
      }
      if ((o2.ally?.key ?? ``) !== u2) {
        o2.ally && this.lunges.delete(o2.ally.v), o2.ally?.v.destroy();
        let e7 = u2 ? this.makeAlly(i2, u2, a2) : null;
        o2.ally = e7 ? { key: u2, v: e7 } : void 0;
      }
      if (o2.pet && o2.pet.v.labelLocale !== F.locale) {
        let { name: e7, sub: t3 } = Rc(l2);
        o2.pet.v.setLabel(e7, t3, void 0, { color: `#ffd23a`, glow: false }), o2.pet.v.labelLocale = F.locale;
      }
      o2.ally && o2.ally.v.labelLocale !== F.locale && (o2.ally.v.setLabel(I(`ui.ally.illusion`, { name: u2.split(`|`)[0] ?? `` })), o2.ally.v.labelLocale = F.locale), o2.pet && this.follow(o2.pet.v, a2, Lc[0], Lc[1], a2.local, t2, n2), d2 && !c2 && o2.pet && this.fx.petMorph(o2.pet.v, a2, false), o2.ally && this.follow(o2.ally.v, a2, 26, 6, true, t2, n2), this.syncPuppets(i2, o2, a2.dead || !a2.local && (mi.lite || mi.hide || a2.far) ? `` : e6.puppets ?? ``, a2, t2, n2);
    });
    for (let [e6, t3] of this.followers) r2.has(e6) || (t3.pet && this.lunges.delete(t3.pet.v), t3.pet?.v.destroy(), t3.ally && this.lunges.delete(t3.ally.v), t3.ally?.v.destroy(), t3.puppets?.forEach((e7) => {
      this.lunges.delete(e7.v), e7.v.destroy();
    }), this.followers.delete(e6));
  }
  follow(e5, t2, n2, r2, i2, a2, o2) {
    let s2 = this.lunges.get(e5);
    s2 && a2 >= s2.until && this.lunges.delete(e5);
    let c2 = s2 && a2 < s2.until ? s2.x : t2.x + n2, l2 = s2 && a2 < s2.until ? s2.y : t2.y + r2;
    Math.hypot(c2 - e5.x, l2 - e5.y) > 256 && (e5.x = c2, e5.y = l2);
    let u2 = 1 - Math.exp(-o2 / (s2 ? 70 : 160));
    e5.x += (c2 - e5.x) * u2, e5.y += (l2 - e5.y) * u2, e5.setLabelVisible(N.names && i2);
    try {
      e5.update(a2, o2);
    } catch (e6) {
      Ti(e6);
    }
  }
  makePuppet(e5, t2, n2, r2, i2) {
    let a2 = Ar(t2, n2);
    if (!this.need(a2)) return null;
    let o2 = this.thiSpawn.get(`${e5}:${i2}`);
    this.thiSpawn.delete(`${e5}:${i2}`);
    let [s2, c2] = o2 ? [o2.x - r2.x, o2.y - r2.y] : Mi(t2) ? [r2.flip ? 18 : -18, -4] : Ni[Ke[t2].slot], l2 = new oi(this, { id: `puppet:${e5}:${t2}:${i2}`, kind: `monster`, texture: a2, frames: false, name: V.puppet(t2), nameColor: `#f2c98a`, shrink: (a2.startsWith(`puppet/`) ? 1 : 0.8) * (t2 === `thiNo` ? 0.82 : 1), gait: $r[ji[t2]], x: (r2.x + s2) / 32, y: (r2.y + c2) / 32 });
    return l2.local = true, l2.labelLocale = F.locale, l2.setLabelVisible(false), l2;
  }
  syncPuppets(e5, t2, n2, r2, i2, a2) {
    if (!n2 && !t2.puppets?.size) return;
    let o2 = (e6) => Ke[e6.kind].multi ? `${e6.kind}#${e6.id}` : e6.kind;
    if (t2.parsed?.tag !== n2) {
      let e6 = Ai(n2);
      t2.parsed = { tag: n2, want: e6, keys: new Set(e6.map(o2)) };
    }
    let { want: s2, keys: c2 } = t2.parsed, l2 = t2.puppets ??= /* @__PURE__ */ new Map();
    for (let [e6, t3] of l2) c2.has(e6) || (this.lunges.delete(t3.v), t3.v.destroy(), l2.delete(e6));
    let u2 = s2.filter((e6) => Mi(e6.kind));
    if (u2.length) {
      let e6 = t2.trail ??= [], n3 = e6[0];
      (!n3 || Math.hypot(r2.x - n3.x, r2.y - n3.y) > 5) && (e6.unshift({ x: r2.x, y: r2.y }), e6.length = Math.min(e6.length, 4 + u2.length * 5));
    } else t2.trail = void 0;
    let d2 = 0;
    for (let n3 of s2) {
      let s3 = `${n3.kind}${n3.tier}`, c3 = o2(n3), u3 = l2.get(c3);
      if (u3 && u3.key !== s3 && (this.lunges.delete(u3.v), u3.v.destroy(), l2.delete(c3), u3 = void 0), !u3) {
        let t3 = this.makePuppet(e5, n3.kind, n3.tier, r2, n3.id);
        if (!t3) continue;
        l2.set(c3, u3 = { key: s3, kind: n3.kind, id: n3.id, v: t3 });
      }
      if (u3.v.labelLocale !== F.locale && (u3.v.setLabel(V.puppet(n3.kind)), u3.v.labelLocale = F.locale), u3.v.setHp(n3.hp * 100, 100), n3.kind === `thiVuong`) {
        let t3 = this.kingReveal.get(e5);
        t3 !== void 0 && (i2 < t3 ? u3.v.c.setAlpha(0) : (u3.v.c.setAlpha(1), this.kingReveal.delete(e5), this.fx.thiLand(u3.v, true)));
      }
      if (Mi(n3.kind)) {
        let e6 = t2.trail, n4 = (d2 + 1) * 4, o3 = e6[Math.min(e6.length - 1, n4)], s4 = e6.length > n4 ? o3 : { x: r2.x + (r2.flip ? 1 : -1) * (d2 + 1) * 20, y: r2.y - 3 };
        this.follow(u3.v, r2, s4.x - r2.x, s4.y - r2.y, false, i2, a2), d2++;
        continue;
      }
      let [f2, p2] = Ni[Ke[n3.kind].slot];
      this.follow(u3.v, r2, f2, p2, false, i2, a2);
    }
  }
  puppetEntry(e5, t2) {
    for (let n2 of this.followers.get(e5)?.puppets?.values() ?? []) if (n2.id === t2) return n2;
  }
  puppetView(e5, t2) {
    return this.puppetEntry(e5, t2)?.v;
  }
  puppetLunge(e5, t2, n2) {
    let r2 = this.puppetEntry(e5, n2), i2 = this.views.get(t2), a2 = r2?.v, o2 = r2?.kind;
    if (!a2 || !i2 || !o2) return;
    let s2 = performance.now(), c2 = Ke[o2].windupMs, l2 = this.views.get(e5);
    if (Mi(o2)) {
      let e6 = n2 * 2.399 % (Math.PI * 2), t3 = o2 === `thiVuong` ? 26 : 16, r3 = Math.hypot(i2.x - a2.x, i2.y - a2.y) > 12;
      r3 && a2.launchUp(s2, c2 + 60), a2.attack(s2 + (r3 ? c2 : 0), i2.x / 32, i2.y / 32), this.lunges.set(a2, { x: i2.x + Math.cos(e6) * t3, y: i2.y + Math.sin(e6) * t3 * 0.55 + 2, until: s2 + c2 + Ke[o2].intervalMs + 200 }), r3 && this.time.delayedCall(c2, () => this.fx.thiLand(a2, o2 === `thiVuong`));
      return;
    }
    if (a2.attack(s2, i2.x / 32, i2.y / 32), l2 && this.fx.thread(l2, a2), o2 === `hac`) {
      this.fx.projectile(a2.x, a2.y - 18, i2.x, i2.y - 10, `mechBolt`, c2);
      return;
    }
    let u2 = Math.atan2(i2.y - a2.y, i2.x - a2.x), d2 = o2 === `ngu` ? 30 : -14;
    this.lunges.set(a2, { x: i2.x + Math.cos(u2) * d2, y: i2.y + Math.sin(u2) * d2 + 2, until: s2 + c2 + (o2 === `ngu` ? 260 : 120) });
  }
  puppetPop(e5) {
    let t2 = this.views.get(e5.from), n2 = this.puppetView(e5.from, e5.i);
    if (!t2 || t2.far && !t2.local) return;
    if (e5.i >= 4) {
      if (e5.k === `puppetUp`) {
        let r3 = e5.i === 6, i3 = t2.x + (t2.flip ? 1 : -1) * 20, a3 = t2.y - 3;
        r3 && (this.kingReveal.set(e5.from, this.time.now + 420), n2?.c.setAlpha(0), n2 || this.thiSpawn.set(`${e5.from}:${e5.i}`, { x: i3, y: a3 }));
        let o3 = e5.x === void 0 ? n2?.x ?? (r3 ? i3 : t2.x) : e5.x * 32, s2 = e5.y === void 0 ? n2?.y ?? (r3 ? a3 : t2.y) : e5.y * 32;
        n2 && e5.x !== void 0 ? (n2.x = o3, n2.y = s2) : !n2 && e5.x !== void 0 && (this.thiSpawn.set(`${e5.from}:${e5.i}`, { x: o3, y: s2 }), this.thiSpawn.size > 64 && this.thiSpawn.delete(this.thiSpawn.keys().next().value)), this.fx.thiRise(o3, s2, n2, e5.i === 6);
      } else this.fx.thiFall(n2?.x ?? t2.x, n2?.y ?? t2.y, !e5.quiet);
      return;
    }
    let r2 = Ni[e5.i];
    if (!r2) return;
    let i2 = n2?.x ?? t2.x + r2[0], a2 = n2?.y ?? t2.y + r2[1], o2 = performance.now();
    e5.k === `puppetUp` ? (this.fx.anim(`tcSummonAnim`, i2, a2 + 8, { size: e5.i === 3 ? 150 : 96, fps: 22, oy: 1, depth: a2 - 1 }) || this.fx.ring(i2, a2, 22, 15249482, 380), this.fx.burst(i2, a2 - 10, 6287584, 8, 70, 420, `shard`, 7), n2?.punch(o2, 0.8)) : e5.quiet ? this.fx.burst(i2, a2 - 10, 16052194, 6, 40, 480, `wisp`, 7) : (this.fx.anim(`tcBreakAnim`, i2, a2 - 16, { size: e5.i === 3 ? 120 : 76, fps: 22, depth: a2 + 20 }), this.fx.burst(i2, a2 - 8, 15249482, 8, 110, 520, `chip`, 8, { gravity: 320, spin: true }), this.fx.burst(i2, a2 - 8, 6287584, 6, 90, 420, `shard`, 6, { gravity: 260 }), this.fx.ring(i2, a2, 26, 15249482, 360));
  }
  lunge(e5, t2, n2) {
    let r2 = this.followers.get(e5), i2 = n2 ? r2?.ally?.v : r2?.pet?.v, a2 = this.views.get(t2);
    if (!i2 || !a2) return;
    let o2 = performance.now(), s2 = i2.x < a2.x ? -1 : 1;
    this.lunges.set(i2, { x: a2.x + s2 * 14, y: a2.y + 2, until: o2 + 280 }), i2.attack(o2, a2.x / 32, a2.y / 32);
  }
  mobLevel(e5) {
    return De[this.mapId]?.contest && tr() || Qn() || Xn() || (e5?.worldBoss ? Le(e5, Pt()) : e5?.level ?? 0);
  }
  miniN = 0;
  vucEyes = /* @__PURE__ */ new Map();
  vucHold = { ends: 0, ms: 0, at: 0 };
  floorRing = null;
  noteTele(e5) {
    let t2 = Date.now(), n2 = t2 + e5.ms;
    if (e5.eye && e5.from) {
      let r2 = this.vucEyes.get(e5.from);
      r2 && r2.until > t2 ? r2.pts.push({ x: e5.x, y: e5.y }) : this.vucEyes.set(e5.from, { pts: [{ x: e5.x, y: e5.y }], until: n2 });
    } else !e5.from && this.def.vault?.floor && e5.shape.kind === `circle` && (this.floorRing = { x: e5.x, y: e5.y, r: e5.shape.radius, until: n2 });
  }
  lkTier() {
    this.fx.lkTier(this.selfId);
  }
  publishMech(e5) {
    let t2 = Date.now(), n2 = this.ctrl.pos, r2 = this.floorRing && this.floorRing.until > t2 ? this.floorRing : this.floorRing = null, i2 = !!r2 && m(n2, r2) <= r2.r;
    z.floorWarn !== i2 && (z.floorWarn = i2);
    let a2 = L.trial?.mon ? e5.monsters?.get(L.trial.mon) : void 0, o2 = a2 ? Math.round(a2.hp / Math.max(1, a2.maxHp) * 100) / 100 : -1;
    z.trialHp !== o2 && (z.trialHp = o2);
    let s2 = null, c2 = 20;
    e5.monsters?.forEach((e6, t3) => {
      if (e6.hp <= 0) return;
      let r3 = e6.effects.get(`yvVuc`), i3 = e6.effects.get(`yvKhien`), a3 = m(n2, e6);
      (r3 || i3) && a3 < c2 && (c2 = a3, s2 = { id: t3, kind: e6.kind, hp: e6.hp / Math.max(1, e6.maxHp), vuc: r3, khien: i3 });
    });
    let l2 = s2 ? j[s2.kind] : void 0;
    if (!s2 || !l2) {
      this.vucHold.ends = 0, Hc(z, `mech`, null);
      return;
    }
    if (s2.vuc) {
      let n3 = this.vucEyes.get(s2.id), r3 = n3 && n3.until > t2 ? n3.pts : [], i3 = [];
      e5.players.forEach((e6) => {
        e6.hp > 0 && i3.push(e6);
      });
      let a3 = r3.map((e6) => i3.some((t3) => Math.hypot(t3.x - e6.x, t3.y - e6.y) <= Me)), o3 = this.vucHold;
      o3.ends !== s2.vuc.ends && (o3.ends = s2.vuc.ends, o3.ms = 0, o3.at = t2), a3.length && a3.every(Boolean) && (o3.ms = Math.min(v, o3.ms + t2 - o3.at)), o3.at = t2, Hc(z, `mech`, { kind: `vuc`, boss: s2.kind, ends: s2.vuc.ends, eyes: a3, hold: Math.round(o3.ms / v * 20) / 20 });
    } else Hc(z, `mech`, { kind: `khien`, boss: s2.kind, ends: s2.khien.ends, el: me(l2, s2.hp) });
  }
  toaRing = null;
  toaWhy = `alone`;
  toaWon = ``;
  publishToa(e5) {
    let t2 = this.def.vault, n2 = t2?.path ? Kn.msg : null, r2 = null, i2 = ``, a2 = 3;
    n2 && e5.monsters?.forEach((e6, t3) => {
      e6.kind === `tinhToa` && e6.hp > 0 && (r2 = { id: t3, x: e6.x, y: e6.y });
    });
    let o2 = r2;
    o2 && e5.monsters?.forEach((e6) => {
      let t3 = j[e6.kind];
      if (e6.hp <= 0 || !t3 || t3.ward || t3.elite || t3.boss) return;
      let n3 = m(o2, e6);
      n3 <= a2 && (a2 = n3, i2 = e6.kind);
    }), n2 && z.toaBite !== i2 && (z.toaBite = i2);
    let s2 = n2?.toa?.blocked, c2 = o2 ? this.views.get(o2.id) : void 0, l2 = !!c2 && s2 === `mob` && n2?.phase === `wave`;
    if (n2 && n2.phase === `wave` && s2 !== this.toaWhy && (s2 === `mob` ? M.sfx(`tkieu-block`, { gain: 0.8 }) : !s2 && this.toaWhy && M.sfx(`tkieu-toa`, { gain: 0.7 })), this.toaWhy = n2 ? s2 : `alone`, l2 && !this.toaRing && this.textures.exists(`vfx/tkieu-block`)) {
      let e6 = this.toaRing = this.add.image(c2.x, c2.y, `vfx/tkieu-block`).setDepth(-5);
      e6.setScale(192 / e6.width), this.tweens.add({ targets: e6, alpha: { from: 0.55, to: 1 }, yoyo: true, repeat: -1, duration: 700 });
    }
    if (this.toaRing && (!l2 || !c2) ? (this.tweens.killTweensOf(this.toaRing), this.toaRing.destroy(), this.toaRing = null) : this.toaRing && c2 && this.toaRing.setPosition(c2.x, c2.y), n2?.phase === `won` && this.toaWon !== n2.id) {
      this.toaWon = n2.id, M.sfx(`tkieu-bridge`);
      let e6 = this.def.features.find((e7) => e7.k === `prop` && e7.key === `magpieBridge`), r3 = t2.path.at(-1), i3 = e6 ? e6.x + e6.w / 2 : r3[0], a3 = e6 ? e6.y + e6.h : r3[1];
      if (this.textures.exists(`vfx/tkieu-bridge`)) {
        let t3 = this.add.image(i3 * 32, a3 * 32, `vfx/tkieu-bridge`).setOrigin(0.5, 0.9).setDepth(a3 * 32 + 1).setAlpha(0), n3 = (e6 ? e6.w + 2 : 8) * 32 / t3.width;
        t3.setScale(n3 * 0.6), this.tweens.add({ targets: t3, alpha: 1, scale: n3, duration: 1500, ease: `Back.Out` });
      }
    }
  }
  publish(e5) {
    z.pathing = this.ctrl.pathing, Hc(z, `target`, B.target && B.target.kind !== `npc` ? ((t3) => {
      let n3 = e5.monsters?.get(t3);
      if (n3) {
        let e6 = j[n3.kind];
        return { id: t3, kind: `monster`, type: n3.kind, name: e6 ? V.monster(n3.kind) : n3.kind, level: this.mobLevel(e6), hp: n3.hp, maxHp: n3.maxHp, boss: !!e6?.boss, elite: !!e6?.elite, rare: !!e6?.rare, title: e6?.boss ? V.bossTitle(n3.kind) : void 0, element: e6?.element, action: n3.action, effects: Uc(n3) };
      }
      let r3 = e5.players.get(t3);
      return r3 ? { id: t3, kind: `player`, name: r3.bot ? I(`ui.arena.bot`) : r3.name, guild: r3.guild, level: Xe(r3), realm: r3.realm, layer: r3.layer, sect: r3.sect, gender: et(r3.look).gender, avatar: r3.avatar, hp: r3.hp, maxHp: r3.maxHp, action: r3.action, effects: Uc(r3), foe: r3.hp > 0 ? this.foe(t3, r3) : z.target?.id === t3 && !!z.target.foe } : null;
    })(B.target.id) : null);
    let t2 = null, n2 = 18;
    e5.monsters?.forEach((e6) => {
      if (!j[e6.kind]?.boss || e6.hp <= 0) return;
      let r3 = m(this.ctrl.pos, e6);
      r3 < n2 && (e6.hp < e6.maxHp || r3 < 9) && (n2 = r3, t2 = e6.kind);
    }), M.intensity(+!!t2, t2), this.publishMech(e5), this.publishToa(e5), z.action = e5.players.get(this.selfId)?.action ?? ``, z.ride = e5.players.get(this.selfId)?.ride ?? ``;
    let r2 = this.ctrl.dest;
    Hc(Ft, `dest`, r2 ? { x: r2.x, y: r2.y } : null), this.mates = Qt(L.name);
    let i2 = [], a2 = [], o2 = [];
    e5.players.forEach((e6, t3) => {
      if (t3 === this.selfId) return;
      let n3 = this.mates.has(e6.name);
      a2.push({ x: e6.x, y: e6.y, mate: n3 });
      let r3 = m(this.ctrl.pos, e6);
      (r3 <= 16 || n3) && i2.push({ name: e6.name, sect: e6.sect, realm: e6.realm ?? 0, layer: e6.layer ?? 1, look: e6.look, avatar: e6.avatar, frame: e6.frame, outfit: e6.outfit, x: e6.x, y: e6.y, d: r3, mate: n3 });
    }), i2.sort((e6, t3) => e6.d - t3.d), Hc(Ft, `partyNear`, i2.filter((e6) => e6.mate).map(({ name: e6, d: t3 }) => ({ name: e6, d: t3 }))), Hc(Ft, `near`, i2.slice(0, 12)), Hc(Ft, `looks`, i2.map(({ name: e6, avatar: t3, frame: n3, outfit: r3 }) => ({ name: e6, avatar: t3, frame: n3, outfit: r3 })).sort((e6, t3) => e6.name < t3.name ? -1 : 1)), !(++this.miniN % 3) && (Hc(Ft, `me`, { x: this.ctrl.pos.x, y: this.ctrl.pos.y }), e5.monsters?.forEach((e6) => {
      e6.hp > 0 && o2.push({ x: e6.x, y: e6.y, boss: !!j[e6.kind]?.boss || !!j[e6.kind]?.cart || !!j[e6.kind]?.ward, elite: !!j[e6.kind]?.elite, rare: !!j[e6.kind]?.rare });
    }), Hc(Ft, `players`, a2), Hc(Ft, `monsters`, o2));
  }
}, Vc = /* @__PURE__ */ new WeakMap();
function Hc(e5, t2, n2) {
  let r2 = Vc.get(e5);
  r2 || Vc.set(e5, r2 = /* @__PURE__ */ new Map());
  let i2 = JSON.stringify(n2);
  r2.get(t2) !== i2 && (r2.set(t2, i2), e5[t2] = n2);
}
function Uc(e5) {
  let t2 = [];
  return e5.effects.forEach((e6, n2) => t2.push({ id: n2, stacks: e6.stacks, ends: e6.ends })), t2;
}
var Wc = Object.assign({ "./ActAlert.ts": () => P(() => import("../hud/ActivityAlertBannerHud.js"), []), "./ArtDownload.ts": () => P(() => import("../windows/ArtDownload.js"), []), "./AutoStatus.ts": () => P(() => import("../hud/AutoStatus.js"), []), "./BetterGear.ts": () => P(() => import("../windows/BetterGearPromptWindow.js"), []), "./BtPill.ts": () => P(() => import("../hud/BreakthroughPillHud.js"), []), "./BuffBar.ts": () => P(() => import("../windows/BuffBar.js"), []), "./CastBar.ts": () => P(() => import("../hud/CastBar.js"), []), "./Changelog.ts": () => P(() => import("../windows/ChangelogWindow.js"), []), "./ChatBar.ts": () => P(() => import("../hud/ChatBar.js"), []), "./ChatSheet.ts": () => P(() => import("../windows/ChatSheet.js"), []), "./Dialogue.ts": () => P(() => import("../windows/Dialogue.js"), []), "./EventPopup.ts": () => P(() => import("../windows/EventPopup.js"), []), "./FirstPay.ts": () => P(() => import("../windows/FirstPay.js"), []), "./GamotaLink.ts": () => P(() => import("../windows/GamotaLink.js"), []), "./GamotaNudge.ts": () => P(() => import("../windows/GamotaNudge.js"), []), "./Guide.ts": () => P(() => import("../windows/Guide.js"), []), "./Gv.ts": () => P(() => import("../windows/Gv.js"), []), "./Hotbar.ts": () => P(() => import("../windows/Hotbar.js"), []), "./Invites.ts": () => P(() => import("../windows/Invites.js"), []), "./LiveopsBar.ts": () => P(() => import("../windows/LiveopsBar.js"), []), "./MenuBar.ts": () => P(() => import("../hud/MainActionMenuBarHud.js"), []), "./Minimap.ts": () => P(() => import("../windows/Minimap.js"), []), "./Notices.ts": () => P(() => import("../windows/Notices.js"), []), "./Offer.ts": () => P(() => import("../windows/Offer.js"), []), "./Overlays.ts": () => P(() => import("../windows/Overlays.js"), []), "./PlayerFrame.ts": () => P(() => import("../windows/PlayerFrame.js"), []), "./PlayerMenu.ts": () => P(() => import("../windows/PlayerMenu.js"), []), "./Proclaim.ts": () => P(() => import("../windows/Proclaim.js"), []), "./QuizCard.ts": () => P(() => import("../windows/QuizCard.js"), []), "./Ranks.ts": () => P(() => import("../windows/Ranks.js"), []), "./Results.ts": () => P(() => import("../windows/Results.js"), []), "./RewardReveal.ts": () => P(() => import("../windows/RewardReveal.js"), []), "./Saver.ts": () => P(() => import("../windows/Saver.js"), []), "./Side.ts": () => P(() => import("../windows/Side.js"), []), "./SparCountdown.ts": () => P(() => import("../windows/SparCountdown.js"), []), "./Stick.ts": () => P(() => import("../hud/Stick.js"), []), "./Target.ts": () => P(() => import("../windows/Target.js"), []), "./autoMode.ts": () => P(() => import("../hud/autoMode.v2.js"), []) }), Gc = null;
function Kc() {
  return Gc ??= Promise.all(Object.keys(Wc).sort().map((e5) => Wc[e5]().then((e6) => [...e6.block ? [e6.block] : [], ...e6.blocks ?? []], (t2) => (console.error(`[hud] khối ${e5} không nạp được`, t2), [])))).then((e5) => e5.flat());
}
var qc = [`ui/hud-a-pf-slim`, `ui/hud-a-medal`, `ui/hud-a-medal-row`, `ui/hud-a-mm`, `ui/hud-a-tab-off`, `ui/hud-a-tab-on`, `ui/hud-a-qcard-win`, `ui/hud-a-qseal`, `ui/hud-a-row-win`, `ui/hud-a-tg-win`, `ui/hud-rank-head`, `ui/hud-rank-paper`], Jc = () => Promise.all(qc.filter(wt).map((e5) => bt(Ct(e5)))).then(() => {
});
Jc();
var Yc = Kc(), Xc = class extends q.Scene {
  resolveReady;
  ready = new Promise((e5) => {
    this.resolveReady = e5;
  });
  blocks = [];
  faded = /* @__PURE__ */ new WeakSet();
  fadeA = /* @__PURE__ */ new WeakMap();
  stop = null;
  defs = null;
  byDef = /* @__PURE__ */ new Map();
  queue = [];
  built = null;
  top;
  constructor(e5 = `hud`, t2 = false) {
    super({ key: e5, active: false }), this.top = t2;
  }
  create() {
    this.cameras.main.setScroll(0, 0);
    let e5 = ``, t2 = N.hubMist;
    this.stop = Ri(() => {
      let n3 = `${jt.dev}|${jt.narrow}|${jt.short}|${Wt()}|${Ut()}|${zt.n}`, r3 = N.hubMist;
      if (n3 === e5 && r3 === t2) return;
      let i3 = n3 !== e5;
      e5 = n3, t2 = r3, this.defs && (i3 ? this.rebuild() : this.reskin());
    }), Promise.all([Yc, Wi]).then(async ([e6]) => {
      await Jc(), this.defs = e6, this.sys.isActive() && (this.rebuild(), this.resolveReady());
    });
    let n2 = [], r2 = () => {
      Li();
      for (let e6 of this.blocks) e6.root.dirty();
    }, i2 = () => {
      Li(), this.defs && zi() !== this.built ? this.rebuild() : r2();
    }, a2 = () => {
      r2();
      for (let e6 of n2) e6.remove();
      n2 = [this.time.delayedCall(350, i2), this.time.delayedCall(1200, i2)];
    };
    if (this.scale.on(`resize`, a2), addEventListener(`orientationchange`, a2), this.events.once(q.Scenes.Events.DESTROY, () => removeEventListener(`orientationchange`, a2)), !this.top) {
      let e6 = wi(this.game);
      this.events.once(q.Scenes.Events.DESTROY, e6);
    }
    if (this.top) {
      let e6 = () => {
        let e7 = this.game.scene.getScenes(true), t3 = e7[e7.length - 1];
        t3 && t3 !== this && t3.sys.settings.key !== `loading` && (this.game.scene.bringToTop(this), this.game.scene.getScene(`loading`) && this.game.scene.bringToTop(`loading`));
      };
      this.game.events.on(q.Core.Events.POST_STEP, e6), this.events.once(q.Scenes.Events.SHUTDOWN, () => this.game.events.off(q.Core.Events.POST_STEP, e6));
    }
    this.events.once(q.Scenes.Events.SHUTDOWN, () => this.teardown()), this.events.once(q.Scenes.Events.DESTROY, () => this.teardown());
  }
  rebuild() {
    Vi();
    for (let e5 of this.blocks) e5.destroy();
    this.blocks = [], this.byDef.clear(), this.queue = [], this.built = zi();
    for (let e5 of this.defs ?? []) if (Ki(e5.id) && e5.layer === `top` === this.top) {
      let t2 = this.makeBlock(e5);
      this.byDef.set(e5, t2), this.blocks.push(...t2);
    }
  }
  makeBlock(e5) {
    try {
      return [e5.make(this)].flat();
    } catch (e6) {
      return Ti(e6), [];
    }
  }
  reskin() {
    Vi(), this.queue = [...this.byDef.keys()].filter((e5) => e5.mist);
  }
  reskinNext() {
    let e5 = this.queue.shift();
    if (!e5) return;
    let t2 = this.byDef.get(e5) ?? [], n2 = t2.length ? this.blocks.indexOf(t2[0]) : -1;
    for (let e6 of t2) e6.destroy();
    this.blocks = this.blocks.filter((e6) => !t2.includes(e6));
    let r2 = this.makeBlock(e5);
    this.byDef.set(e5, r2), this.blocks.splice(n2 < 0 ? this.blocks.length : n2, 0, ...r2);
  }
  teardown() {
    this.stop?.(), this.stop = null, Vi();
    for (let e5 of this.blocks) e5.destroy();
    this.blocks = [], this.byDef.clear(), this.queue = [];
  }
  update(e5, t2) {
    this.reskinNext();
    let n2 = jt.narrow && nn(), r2 = !!B.dialog, i2 = !!_r.edit;
    for (let e6 of this.blocks) {
      if (n2 && e6.hideIn?.includes(`covered`)) {
        e6.root.gate = false;
        continue;
      }
      let a2 = !!e6.hideIn && (r2 && e6.hideIn.includes(`story`) || i2 && e6.hideIn.includes(`decor`));
      a2 !== this.faded.has(e6) && this.fade(e6, a2);
      let o2 = this.fadeA.get(e6)?.a ?? 1, s2 = this.top || e6.root === Zi.keep ? o2 : o2 * Zi.a;
      e6.root.holder.alpha !== s2 && e6.root.holder.setAlpha(s2), e6.root.gate = !a2 || o2 > 0.01;
      try {
        e6.root.layout(), e6.tick?.(t2), e6.root.layout();
      } catch (e7) {
        Ti(e7);
      }
    }
    this.scrollCams(t2);
  }
  scrollCams(e5) {
    let t2 = Yi(this);
    if (!t2 || !t2.scrollers.length) return;
    let n2 = -1 / 0, r2 = new Set(Ui(this).map((e6) => e6[0]));
    for (let e6 of t2.scrollers) e6.c.active && !r2.has(Xi(e6)) && (n2 = Math.max(n2, Xi(e6).depth));
    for (let e6 of this.children.list) {
      let r3 = e6.cameraFilter;
      if (r3 !== ~t2.top.id && r3 !== ~t2.main.id) continue;
      let i2 = (e6.depth ?? 0) > n2 ? t2.top : t2.main;
      r3 !== ~i2.id && t2.give(e6, i2);
    }
    t2.tick(e5);
  }
  fade(e5, t2) {
    t2 ? this.faded.add(e5) : this.faded.delete(e5);
    let n2 = this.fadeA.get(e5) ?? { a: 1 };
    if (this.fadeA.set(e5, n2), this.tweens.killTweensOf(n2), W()) {
      n2.a = +!t2;
      return;
    }
    this.tweens.add({ targets: n2, a: +!t2, duration: 250 });
  }
}, Zc = class extends Xc {
  constructor() {
    super(`hudTop`, true);
  }
}, Qc = [`BatchHandlerQuad`, `BatchHandlerQuadSingle`, `BatchHandlerTileSprite`, `BatchHandlerTriFlat`, `BatchHandlerStrip`];
function $c(e5) {
  let t2 = e5.renderer;
  if (!(t2 instanceof q.Renderer.WebGL.WebGLRenderer) || !t2.parallelShaderCompileExtension) return;
  let n2 = e5.config, r2 = n2.skipUnreadyShaders;
  n2.skipUnreadyShaders = true;
  try {
    for (let e6 of Qc) {
      let n3 = t2.renderNodes.getNode(e6), r3 = n3?.programManager;
      if (!r3) continue;
      let i2 = e6 === `BatchHandlerTileSprite` ? r3.getAddition(`TexCoordFrameWrap`) : void 0, a2 = i2?.disable;
      i2 && (i2.disable = false);
      for (let t3 = e6 === `BatchHandlerQuad` ? n3.maxTexturesPerBatch ?? 1 : 1; t3 >= 1; t3--) e6 === `BatchHandlerQuad` && n3.finalizeTextureCount?.(t3), r3.getCurrentProgramSuite();
      i2 && (i2.disable = a2);
    }
  } finally {
    n2.skipUnreadyShaders = r2;
  }
}
var el = new Map(Object.entries(Object.assign({ "./Activity.ts": () => P(() => import("../windows/ActivityWindow.js"), []), "./Arena.ts": () => P(() => import("../windows/ArenaWindow.js"), []), "./Avatar.ts": () => P(() => import("../windows/Avatar.js"), []), "./Bosses.ts": () => P(() => import("../windows/WorldBossesWindow.js"), []), "./Character.ts": () => P(() => import("../windows/characterEntry.js"), []), "./Codex.ts": () => P(() => import("../windows/EncyclopediaCodexWindow.js"), []), "./Companion.ts": () => P(() => import("../windows/CompanionPetWindow.js"), []), "./Events.ts": () => P(() => import("../windows/SpecialEventsWindow.js"), []), "./Friends.ts": () => P(() => import("../windows/FriendsAndSocialWindow.js"), []), "./GiaVien.ts": () => P(() => import("../windows/HomesteadCaveWindow.js"), []), "./Guild.ts": () => P(() => import("../windows/SectGuildWindow.js"), []), "./GuildEvents.ts": () => P(() => import("../windows/GuildEvents.js"), []), "./Inspect.ts": () => P(() => import("../shared/inspectEntry.js"), []), "./Inventory.ts": () => P(() => import("../windows/InventoryBagWindow.js"), []), "./Jade.ts": () => P(() => import("../windows/Jade.js"), []), "./KyDuyen.ts": () => P(() => import("../shared/entry.js"), []), "./KyNgo.ts": () => P(() => import("../windows/KyNgo.js"), []), "./Mail.ts": () => P(() => import("../windows/MailboxWindow.js"), []), "./Map.ts": () => P(() => import("../windows/Map.js"), []), "./Market.ts": () => P(() => import("../windows/MarketAuctionWindow.js"), []), "./MenhLuan.ts": () => P(() => import("../windows/DestinyWheelWindow.js"), []), "./Npc.ts": () => P(() => import("../windows/NpcDialogAndSmithWindow.js"), []), "./Quests.ts": () => P(() => import("../windows/Quests.js"), []), "./Race.ts": () => P(() => import("../windows/Race.js"), []), "./Rank.ts": () => P(() => import("../shared/rankEntry.js"), []), "./Settings.ts": () => P(() => import("../windows/SystemSettingsWindow.js"), []), "./Skills.ts": () => P(() => import("../windows/MartialSkillsWindow.js"), []), "./Sword.ts": () => P(() => import("../windows/FlyingSwordWindow.js"), []), "./ThiDau.ts": () => P(() => import("../windows/SectTournamentWindow.js"), []), "./ThuCu.ts": () => P(() => import("../windows/PetEquipmentWindow.js"), []), "./TinhVuc.ts": () => P(() => import("../windows/StarRealmWarWindow.js"), []), "./Topup.ts": () => P(() => import("../windows/TopupAndVipWindow.js"), []), "./Trade.ts": () => P(() => import("../windows/PlayerTradeWindow.js"), []), "./Treasure.ts": () => P(() => import("../windows/TreasureGachaWindow.js"), []), "./TuLuyen.ts": () => P(() => import("../windows/CultivationSystemsWindow.js"), []), "./Welfare.ts": () => P(() => import("../windows/WelfareAndGiftcodeWindow.js"), []), "./nameBreak.ts": () => P(() => import("../shared/nameBreak.js"), []) })).map(([e5, t2]) => {
  let n2 = e5.slice(2).replace(/\/index\.ts$|\.ts$/g, ``);
  return [n2[0].toLowerCase() + n2.slice(1), t2];
})), tl = /* @__PURE__ */ new Map();
function nl(e5) {
  let t2 = el.get(e5);
  if (!t2) return Promise.resolve(null);
  let n2 = tl.get(e5);
  return n2 || (n2 = t2().then((t3) => [t3.win, ...t3.wins ?? []].find((t4) => t4?.id === e5) ?? null, (t3) => {
    throw tl.delete(e5), t3;
  }), tl.set(e5, n2)), n2;
}
function rl(e5) {
  const kdGame = e5;
  let kdDispose;
  let t2 = new Wn(), r2 = /* @__PURE__ */ new Set(), i2 = false, a2 = ea(e5, () => [...t2.values()].filter((def) => def.id !== `kyDuyen` && def.id !== `character` && def.id !== `rank` && def.id !== `inspect`)), o2 = /* @__PURE__ */ new Map(), s2 = (e6) => {
    r2.delete(e6), clearTimeout(o2.get(e6)), o2.delete(e6);
  }, c2 = (e6) => e6 === `npc` ? !!B.npc : !!B.windows[e6], l2 = (e6) => ({ id: e6, title: () => I(`ui.loading.loading`), ...e6 === `npc` ? { open: () => !!B.npc, sig: () => `${B.npc?.id}|${B.npc?.kind}`, close: () => {
    B.npc = null;
  } } : {}, make: (t3) => {
    t3.body.content.add(new $i(t3.root, {}, { rows: 4 })), u2(e6);
  } }), u2 = (n2) => {
    r2.has(n2) || (r2.add(n2), nl(n2).then((e6) => {
      if (s2(n2), !i2) {
        if (!e6) throw Error(`Không có cửa sổ ${n2}`);
        if (e6.mountModern && !kdDispose) kdDispose = e6.mountModern(kdGame);
        t2.set(n2, e6);
      }
    }).catch((r3) => {
      if (s2(n2), i2) return;
      console.error(`[hud] cửa sổ ${n2} không nạp được`, r3);
      let a3 = e5.scene.getScene(`win:${n2}`)?.win;
      a3 ? a3.crash(r3) : !t2.has(n2) && c2(n2) && t2.set(n2, l2(n2));
    }));
  }, d2 = Ri(() => {
    let e6 = Object.keys(B.windows).filter((e7) => B.windows[e7]);
    B.npc && e6.push(`npc`), n(() => {
      for (let n2 of e6) Gi(n2) && !t2.has(n2) && !o2.has(n2) && (u2(n2), r2.has(n2) && o2.set(n2, setTimeout(() => {
        o2.delete(n2), !i2 && !t2.has(n2) && c2(n2) && t2.set(n2, l2(n2));
      }, 250)));
    });
  }), f2 = typeof requestIdleCallback == `function` ? requestIdleCallback(() => {
    pt();
    for (let e6 of [`inventory`, `character`]) Gi(e6) && nl(e6).catch(() => {
    });
  }) : void 0;
  return () => {
    kdDispose?.();
    i2 = true, f2 !== void 0 && cancelIdleCallback(f2), d2(), a2();
    for (let e6 of o2.values()) clearTimeout(e6);
  };
}
var il = [`map`, `world`, `sect`, `party`, `guild`, `whisper`];
function al() {
  sa.mount();
  let e5 = sa.born, t2 = jt.narrow;
  r(() => {
    jt.narrow !== t2 && (t2 = jt.narrow, sa.open = false);
  }), r(() => {
    if (!sa.open) return;
    let t3 = Math.max(e5, Yn.lines.at(-1)?.time ?? 0), n2 = Yn.tab;
    for (let e6 of il) (n2 === `all` || n2 === e6) && (sa.seen[e6] = t3);
  });
  let i2 = () => queueMicrotask(() => {
    oa.focus ? oa.focus() : oa.pending = true;
  });
  r(() => {
    Yn.wantFocus && (Yn.wantFocus = 0, sa.open = true, i2());
  }), r(() => {
    let e6 = c.errors;
    n(() => ca(e6));
  }), r(() => {
    let e6 = Yn.lines.at(-1);
    n(() => la(e6));
  }), r(() => {
    !sa.open && nr.rec && Jn(false);
  });
  let a2 = (e6) => {
    if (e6.key !== `Escape` || !sa.open) return;
    let t3 = e6.target;
    t3?.tagName !== `INPUT` && t3?.tagName !== `TEXTAREA` && (B.dialog || B.npc || B.playerMenu || en.pinned || Hi() || Object.values(B.windows).some(Boolean) || (sa.open = false));
  };
  return r(() => (addEventListener(`keydown`, a2, true), () => removeEventListener(`keydown`, a2, true))), { focus: () => {
    sa.open = true, i2();
  } };
}
function ol() {
  return t(() => {
    let e5 = al();
    r(() => {
      Wt();
      let e6 = requestAnimationFrame(() => {
        let e7 = document.createElement(`div`);
        e7.style.cssText = `position:fixed;inset:0;zoom:var(--ui-scale);visibility:hidden;pointer-events:none`, document.body.append(e7), Gt(e7), e7.remove();
      });
      return () => cancelAnimationFrame(e6);
    }), r(() => (Un(), Hn)), r(() => Bi()), r(() => {
      if (!B.hint || B.hint.startsWith(`F  `)) return;
      let e6 = setTimeout(() => B.hint = ``, 2500);
      return () => clearTimeout(e6);
    });
    let t2 = (e6) => e6 instanceof Element && e6 !== document.body && !!e6.closest(`.win, .pop, .menu.panel, [role="dialog"]`);
    function n2(n3) {
      let r2 = n3.target;
      if (r2.tagName === `INPUT` || r2.tagName === `TEXTAREA` || r2.tagName === `SELECT` || B.dialog || n3.ctrlKey || n3.metaKey || n3.altKey) return;
      let i3 = n3.key.toLowerCase(), a2 = ia.indexOf(i3);
      if (a2 >= 0) {
        na(a2);
        return;
      }
      switch (i3) {
        case `escape`:
          tn() || (B.target = null, U(`target`, { id: null }));
          break;
        case `enter`:
          t2(r2) || (n3.preventDefault(), e5.focus());
          break;
        case `tab`:
          t2(r2) || (n3.preventDefault(), Lt.scene?.cycleTarget());
          break;
        case `f`:
          Lt.scene?.ctrl.interact();
          break;
        case `r`:
          ra();
          break;
        case `t`:
          aa();
          break;
        case `b`:
          H(`tuLuyen`);
          break;
        case "`":
          U(`phapTuong`, {});
          break;
        case `c`:
          H(`character`);
          break;
        case `k`:
          H(`skills`);
          break;
        case `i`:
          H(`inventory`);
          break;
        case `l`:
          H(`quests`);
          break;
        case `m`:
          H(`map`);
          break;
        case `o`:
          H(`settings`);
          break;
        case `j`:
          H(`bosses`);
          break;
        case `u`:
          H(`market`);
          break;
        case `n`:
          H(`mail`);
          break;
        case `g`:
          H(`guild`);
          break;
        case `h`:
          H(`rank`);
          break;
        case `y`:
          H(`friends`);
          break;
        case `p`:
          H(`welfare`);
          break;
        case `v`:
          H(`treasure`);
          break;
        case `z`:
          H(`topup`);
          break;
        case `x`:
          H(`activity`);
          break;
        case `e`:
          H(`companion`);
          break;
        case `q`:
          H(`arena`);
          break;
        case `f1`:
          n3.preventDefault(), H(`codex`);
          break;
        case ` `:
          r2.tagName !== `BUTTON` && (n3.preventDefault(), ta());
      }
    }
    let i2 = (e6) => {
      e6.target?.closest?.(`input, textarea`) || e6.preventDefault();
    };
    r(() => (addEventListener(`keydown`, n2), addEventListener(`contextmenu`, i2), () => {
      removeEventListener(`keydown`, n2), removeEventListener(`contextmenu`, i2);
    }));
  });
}
var sl = q.Loader.FileTypes.ImageFile.prototype;
if (!sl.__decodePatched) {
  sl.__decodePatched = true;
  let e5 = sl.onProcessComplete;
  sl.onProcessComplete = function() {
    let t2 = this.data;
    if (!this.decoded && t2 instanceof HTMLImageElement && typeof t2.decode == `function`) {
      this.decoded = true, t2.decode().then(() => e5.call(this), () => e5.call(this));
      return;
    }
    e5.call(this);
  };
}
var cl = q.GameObjects.GameObject.prototype, ll = cl.removeFromDisplayList;
cl.removeFromDisplayList = function() {
  return this.displayList ? ll.call(this) : this;
};
var ul = /* @__PURE__ */ new WeakMap();
q.Renderer.WebGL.Wrappers.WebGLBufferWrapper.prototype.update = function(e5, t2 = 0) {
  let n2 = this.renderer.gl, r2 = e5 ?? this.dataBuffer.byteLength - t2;
  if (this.bind(), t2 === 0) {
    n2.bufferData(this.bufferType, this.viewU8.subarray(0, r2), this.bufferUsage), this.webGLBuffer && ul.set(this.webGLBuffer, r2);
    return;
  }
  this.webGLBuffer && (ul.get(this.webGLBuffer) ?? this.dataBuffer.byteLength) < t2 + r2 && (n2.bufferData(this.bufferType, this.dataBuffer.byteLength, this.bufferUsage), ul.delete(this.webGLBuffer)), n2.bufferSubData(this.bufferType, t2, this.viewU8.subarray(t2, t2 + r2));
};
function dl(e5) {
  let o2 = document.createElement(`div`);
  o2.className = `game`, qi(`boot`) && (o2.style.visibility = `hidden`), e5.prepend(o2);
  let c2 = null, u2 = t(() => {
    r(() => R.screen === `game` ? n(ol) : void 0), r(() => {
      Yt.game && (o2.style.visibility = ``, Jt());
    });
    let e6 = false;
    r(() => {
      e6 = nn();
    }), r(() => {
      R.screen === `game` && Xt(Vt(B.windows, B.z, B.npc?.kind));
    }), r(() => {
      let u4 = () => [Math.max(1, o2.clientWidth) * Ur, Math.max(1, o2.clientHeight) * Ur], [d2, f2] = u4(), p2 = new q.Game({ type: q.WEBGL, parent: o2, antialias: true, antialiasGL: false, backgroundColor: `#cfe0fa`, scale: { mode: q.Scale.NONE, width: d2, height: f2, zoom: 1 / Ur }, render: { autoMobileTextures: false, maxTextures: Ot ? 8 : -1, skipUnreadyShaders: true }, loader: { crossOrigin: `anonymous`, ...Ot ? { maxParallelDownloads: 8 } : {} }, scene: [], input: { mouse: { preventDefaultWheel: false } }, audio: { noAudio: true }, images: { missing: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=` } });
      c2 = p2, qt(p2);
      let m2 = p2.config.skipUnreadyShaders;
      p2.config.skipUnreadyShaders = false;
      let h2 = t(() => {
        r(() => {
          R.worldReady && (p2.config.skipUnreadyShaders = m2);
        });
      }), g2 = setTimeout(() => {
        p2.renderer && $c(p2);
      }, 1500), _2 = performance.now(), saverPointer = null, v2 = (e7) => {
        if (!e7.isTrusted) return;
        if (e7.type === `pointermove`) {
          if (e7.pointerType !== `mouse`) return;
          let p3 = saverPointer;
          if (p3 && Math.hypot(e7.clientX - p3.x, e7.clientY - p3.y) < 4) return;
          saverPointer = { x: e7.clientX, y: e7.clientY };
        }
        _2 = performance.now();
        let t2 = e7.type === `keydown` || e7.type === `wheel` || e7.type === `pointermove` && e7.pointerType === `mouse`;
        i.on && t2 && (a(), e7.type === `keydown` && e7.stopImmediatePropagation());
      }, y2 = [`pointerdown`, `pointermove`, `keydown`, `wheel`];
      for (let e7 of y2) window.addEventListener(e7, v2, { capture: true, passive: true });
      let b2 = 0, x2 = 0, S2 = 0, C2 = 0, w2 = () => {
        if (!R.worldReady) return 30;
        let t2 = performance.now(), n2 = t2 - _2;
        if (i.on) return n2 < 1500 ? 30 : 2;
        if (N.fps === `native`) return 0;
        let r2 = t2 - Ei(p2);
        let scene = Lt.scene, self = scene?.views.get(scene.selfId);
        return N.fps === `30` ? Si(r2) : N.fps === `auto` ? xi({ narrow: jt.narrow, viewing: e6, auto: !!L.auto, moving: !!(scene?.ctrl?.moving || self?.moving), combat: !!scene?.ctrl?.fighting || Date.now() - z.combatAt < 3e3, idle: n2, hot: t2 < x2, uiPressAge: r2 }) : 60;
      }, ee2 = p2.loop.start.bind(p2.loop);
      p2.loop.start = (e7) => ee2(Di(e7, w2, () => Rt.n++));
      let te2 = Rt.n, T2 = performance.now(), E2 = new Bt(), ne2 = () => {
        E2.pause(), te2 = Rt.n, T2 = performance.now(), b2 = 0, C2 = 0, S2 = 0;
      };
      document.addEventListener(`visibilitychange`, ne2);
      let re2 = null, D2 = false, O2 = () => {
        document.visibilityState === `visible` && (!re2 || re2.released) && navigator.wakeLock?.request(`screen`).then((e7) => {
          D2 ? e7.release() : re2 = e7;
        }, () => {
        });
      };
      O2(), document.addEventListener(`visibilitychange`, O2);
      let k2 = setInterval(() => {
        // Browser background throttling is not evidence that this device is
        // too slow. Sample only foreground frames; visibility resets baselines.
        if (document.visibilityState !== `visible`) return;
        let e7 = performance.now(), t2 = p2.renderer?.drawingContextPool;
        t2 && t2.maxPoolSize !== 16 && (t2.setMaxPoolSize(16), t2.prune());
        let n2 = t2 ? t2.agePool.filter((e8) => Date.now() - e8.lastUsed > 1e4).length : 0;
        t2 && n2 && (t2.maxPoolSize = t2.agePool.length - n2, t2.prune(), t2.maxPoolSize = 16), It.fps = Math.round((Rt.n - te2) * 1e3 / (e7 - T2)), te2 = Rt.n, T2 = e7, N.fps === `auto` && R.worldReady && It.fps > 0 && e7 >= x2 && w2() === 60 && (It.fps < 45 ? ++b2 >= 20 && (x2 = e7 + 12e4, b2 = 0) : b2 = 0), Ur > 2 && R.worldReady && It.fps > 0 && w2() === 30 && It.fps < 26 ? ++C2 >= 20 && (Gr(), p2.scale.zoom = 1 / Ur, p2.scale.resize(...u4()), zt.n++) : C2 = 0, !N.slow && N.fps === `auto` && N.otherFx === `auto` && R.worldReady && It.fps > 0 && w2() === 30 && It.fps < 22 ? ++S2 >= 60 && (Et(), l(I(`ui.settings.slowAuto`))) : S2 = 0, i.on ? (!N.saver || !L.auto || !R.worldReady) && a() : N.saver && L.auto && R.worldReady && e7 - _2 > 18e4 && s(), It.target = w2();
        let r2 = E2.sample(e7, It.fps, R.mapId, R.worldReady && document.visibilityState === `visible`, () => Lt.scene?.views.size ?? 0);
        r2 && St(`perf_fps_low`, { ...r2 });
      }, 500), ie2 = new ResizeObserver(() => {
        let [e7, t2] = u4();
        (e7 !== p2.scale.width || t2 !== p2.scale.height) && p2.scale.resize(e7, t2);
      });
      ie2.observe(o2);
      let ae2 = () => p2.scale.updateBounds();
      addEventListener(`scroll`, ae2, { passive: true }), visualViewport?.addEventListener(`scroll`, ae2), visualViewport?.addEventListener(`resize`, ae2);
      let oe2 = () => {
      }, se2 = false;
      return Ji && r(() => {
        R.worldReady && !se2 && (se2 = true, oe2 = n(() => rl(p2)));
      }), qi(`boot`) && p2.scene.add(`loading`, Qi, true), () => {
        h2(), clearTimeout(g2), a(), oe2(), clearInterval(k2), document.removeEventListener(`visibilitychange`, ne2), document.removeEventListener(`visibilitychange`, O2), D2 = true, re2?.release().catch(() => {
        }), ie2.disconnect(), removeEventListener(`scroll`, ae2), visualViewport?.removeEventListener(`scroll`, ae2), visualViewport?.removeEventListener(`resize`, ae2);
        for (let e7 of y2) window.removeEventListener(e7, v2, { capture: true });
        p2.destroy(true), c2 = null, Yt.game = false;
      };
    });
    let u3 = ``;
    r(() => {
      let e7 = R.mapId, t2 = `${e7}:${R.epoch}`, n2 = R.screen === `game`;
      c2 && n2 && u3 !== t2 && (u3 = t2, R.worldReady = false, c2.scene.getScene(`world`) && c2.scene.remove(`world`), c2.scene.add(`world`, Bc, true, { mapId: e7 }), Ji && (c2.scene.getScene(`hud`) ? c2.scene.bringToTop(`hud`) : c2.scene.add(`hud`, Xc, true), c2.scene.getScene(`hudTop`) ? c2.scene.bringToTop(`hudTop`) : c2.scene.add(`hudTop`, Zc, true)));
    });
  });
  return () => {
    u2(), o2.remove();
  };
}
export { dl as mountGame };
