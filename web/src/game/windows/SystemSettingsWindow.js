// Thiên Kiếp Lục — src/game/windows/SystemSettingsWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { u as n } from "../core/toastNoticeStore.js";
import { f as r, p as i, x as a } from "../data/contentRef.js";
import { a as o, r as s, s as c } from "../core/settings.js";
import { S as l, _ as u, b as d, d as f, v as p } from "../core/i18nTranslator.js";
import { r as m } from "../core/gameSessionStore.js";
import { n as h } from "../core/phaserSceneBridge.js";
import { g, h as _ } from "../core/responsiveUiScaler.js";
import { b as ee, c as te, g as v, m as ne } from "../screens/gamota.js";
import { n as b } from "../core/worldEntryBoot.js";
import { a as x, i as S, n as C, r as w } from "../core/orientation.js";
import { n as T, t as E } from "../core/pwa.js";
import { d as re, f as ie } from "../core/windowManagerStore.js";
import { t as ae } from "../data/vietnameseDisplayNames.js";
import { a as oe } from "../data/shared.js";
import { Jt as D, Zt as O, en as k, mi as se, qo as ce } from "../network/net.js";
import { i as le } from "../hud/PartyAndTargetFramesHud.js";
import { t as A } from "../engine/phaser.js";
import { Q as ue, ct as de, i as fe, n as j, r as M, rt as pe, tt as N } from "../ui/canvasFlexLayoutNode.js";
import { r as me } from "../ui/parts.js";
import { I as he, v as ge } from "../ui/layout.js";
import { M as _e, S as ve, c as ye } from "../ui/pop.js";
import { a as be, r as xe } from "../ui/scroll.js";
import { t as Se } from "../ui/portrait.js";
import { O as Ce, T as we, _ as Te, f as Ee, g as De, i as Oe, t as P } from "../ui/canvasButtonsAndInputs.js";
import { F as ke, K as Ae, _t as je, k as Me, zt as Ne } from "../ui/window.js";
import { di as Pe, mi as F, xi as Fe } from "../data/itemsAndEquipmentCatalog.js";
import { _ as Ie, g as Le, m as Re } from "../ui/itemAndSkillTooltipBuilder.js";
import { i as ze, n as Be, r as Ve, t as He, a as HasDiscord } from "../core/community.js";
import { communityVisibilityKey } from "../core/communityLinks.js";
import { d as Ue, l as We, t as Ge } from "../core/changelog.js";
import { n as Ke, r as qe } from "../core/nav.js";
import { a as Je, c as Ye, d as I, l as Xe, n as L, o as Ze, r as R, s as z, u as B } from "../hud/autoCfg.js";
import { C as Qe, D as $e, E as et, O as tt, S as nt, T as rt, _ as it, a as at, b as ot, c as st, d as ct, f as lt, g as ut, h as dt, i as ft, l as pt, m as mt, n as ht, o as gt, p as _t, r as vt, s as yt, t as bt, u as xt, v as St, x as Ct, y as wt } from "../core/userSettingsStore.js";
import { t as Tt } from "../core/password.js";
import { t as Et } from "./CharacterEquipmentWindow.js";
import { t as V } from "../ui/chipPick.js";
import { a as Dt, c as H, d as Ot, i as kt, l as U, n as W, o as At, r as jt, s as Mt, t as Nt, u as Pt } from "../shared/parts.v2.js";
import { o as Ft, t as It } from "../core/info.js";
import { u as settingsPixelRatio } from "../core/assets.js";
import { touchUnits } from "../ui/touchUiMetrics.js";

function reservePortraitSettingsSwitch(row, control) {
  if (!p.touch || !p.narrow || p.short || !(control instanceof Pe)) return control;
  const slot = touchUnits(row.root, 44, settingsPixelRatio);
  control.lay.h = Math.max(control.lay.h ?? 0, slot);
  control.lay.minH = Math.max(control.lay.minH ?? 0, slot);
  control.lay.minW = Math.max(control.lay.minW ?? 0, slot);
  control.tapFloor = true;
  control.tapMin = Math.max(control.tapMin ?? 0, 44);
  row.lay.minH = Math.max(row.lay.minH ?? 0, slot);
  return control;
}

var G = e(A(), 1), Lt = class {
  m = new L();
  stops = [];
  timer = null;
  gone = false;
  constructor(e2, t2, n2 = {}) {
    let o2 = t2, s2 = this.m, l2 = s2.cfg, d2 = n2.tone ?? ue.rose500, f2 = !!n2.below, h2 = !!n2.mau, g2 = h2 && Pt(), _2 = e2.add(new M(o2, { dir: `col`, align: `stretch`, gap: h2 ? 6 : 10 })), ee2 = h2 ? g2 ? H(o2, 22) : 24 : f2 ? 22 : 30, te2 = null, v2 = () => {
      te2?.done(), te2 = null;
    }, ne2 = (e3, t3, n3, r2) => {
      let i2 = g2 && r2.pair, a2 = new W(o2, { minH: g2 ? H(o2, 28) : 30, pad: g2 ? i2 ? [H(o2, 2), H(o2, 3), H(o2, 2), H(o2, 3)] : [H(o2, 2), H(o2, 8), H(o2, 2), H(o2, 8)] : [2, 0, 2, 0], ...i2 && { gap: H(o2, 5) } }, { title: t3, sub: r2.sub, tip: r2.tip, icon: r2.icon, iconSize: i2 ? H(o2, 17) : ee2, below: g2 && r2.wide && !(n3 instanceof F) });
      return a2.title.style({ px: U(o2, i2 ? 9.6 : g2 ? 10.1 : 12.5) }), a2.sub.style({ px: U(o2, g2 ? 9 : 10.6) }), r2.pair ? (te2 ||= e3.rows.add(new jt(o2, e3.sepColor, true)), te2.addRow(a2)) : (v2(), e3.rows.add(a2)), a2.ctl(n3), reservePortraitSettingsSwitch(a2, n3), a2;
    }, y2 = (e3, t3) => {
      if (e3 instanceof je) {
        e3.set(t3);
        return;
      }
      t3.title !== void 0 && (e3.title.text = t3.title, e3.title.shown = !!t3.title), t3.sub !== void 0 && (e3.sub.text = t3.sub, e3.sub.shown = !!t3.sub.trim());
    }, b2 = (e3, t3, n3, r2 = false) => new Ae(o2, g2 ? { gap: H(o2, 3) } : {}, r2 && !g2 ? e3.map(([e4, t4]) => [e4, t4]) : e3, t3, n3, { size: `sm`, wrap: g2, fit: g2 ? r2 ? { px: U(o2, 11), h: H(o2, 27), pad: H(o2, 8), icon: H(o2, 15), gap: H(o2, 4), w: H(o2, 100) } : { px: U(o2, 9.6), h: H(o2, 24.5), pad: H(o2, 6), icon: H(o2, 13), gap: H(o2, 3), w: H(o2, 48) } : r2 ? { px: U(o2, 12.5), h: 30, pad: 12, w: 80 } : { px: U(o2, 10.6), h: 25, pad: 7, icon: 17, gap: 3, w: 40 } }), x2 = (e3, t3, n3, r2 = {}) => {
      if (h2) return ne2(e3, t3, n3, r2);
      let i2 = r2.tip, a2 = new je(o2, {}, { title: t3, sub: r2.sub, tip: i2 ? () => i2 : void 0, icon: r2.icon, iconSize: ee2 });
      if (f2 && r2.wide) {
        let t4 = e3.rows.add(new It(o2, 0, d2));
        return t4.lay.dir = `col`, t4.lay.align = `stretch`, t4.lay.pad = [4, 0, 5, 0], t4.add(a2), t4.add(n3), a2;
      }
      return e3.rows.add(a2).trail.add(n3), reservePortraitSettingsSwitch(a2, n3), n3 instanceof V && (a2.trail.lay.maxWPct = 0.62), a2;
    }, S2 = () => {
      this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => {
        this.timer = null, s2.flush();
      }, 400);
    }, C2 = (e3, t3) => {
      l2[e3] = t3, S2();
    }, w2 = (e3, t3) => {
      if (!h2) return _2.add(new Ee(o2, {}, { label: e3, icon: t3, tone: d2, bare: true }));
      v2();
      let n3 = _2.add(new M(o2, { dir: `col`, align: `stretch` }));
      return Ot(n3, e3), n3.add(new Ee(o2, {}, { tone: d2, bare: true }));
    }, T2 = (e3, t3) => {
      let n3 = new Pe(o2, {}, { text: ``, checked: e3, ...g2 && { k: H(o2, 37.5) / 46 } }, t3);
      return h2 && (n3.kids.at(-1).shown = false), h2 && g2 && (n3.tapFloor = false, n3.tapMin = 28), n3;
    }, E2 = w2(u(`ui.grind.card.recover`), `sinh-khi`), oe2 = new F(o2, {}, { text: ``, value: l2.hp, min: r.hp[0], max: r.hp[1], step: 5 }, (e3) => C2(`hp`, e3)), D2 = x2(E2, ``, oe2, { wide: true, icon: `heart-plus` }), O2 = new F(o2, {}, { text: ``, value: l2.mp, min: r.mp[0], max: r.mp[1], step: 5 }, (e3) => C2(`mp`, e3)), k2 = x2(E2, ``, O2, { wide: true, icon: `water-drop` }), se2 = T2(l2.buy, (e3) => C2(`buy`, e3));
    x2(E2, u(`ui.grind.buy`), se2, { tip: [u(`ui.grind.buy`), u(`ui.grind.buy.sub`)], icon: `shopping-bag` });
    let ce2 = h2 ? b2(Ye(), l2.buyHp, (e3) => C2(`buyHp`, e3)) : new V(o2, {}, { options: Ye(), value: l2.buyHp }, (e3) => C2(`buyHp`, e3));
    x2(E2, u(`ui.grind.buyHp`), ce2, { sub: u(`ui.grind.buyHp.sub`), tip: [u(`ui.grind.buyHp`), u(`ui.grind.buyHp.tip`)], wide: true, icon: `mortar` });
    let le2 = Object.keys(i).map((e3, t3) => {
      let n3 = T2(l2[e3], (t4) => C2(e3, t4)), r2 = { item: ae.item(i[e3]) };
      return x2(E2, u(`ui.grind.autoUse`, r2), n3, { tip: [u(`ui.grind.autoUse`, r2), u(`ui.grind.autoUse.sub`, r2)], icon: [`sparkles`, `flame`][t3] ?? `sparkles`, pair: g2 }), [e3, n3];
    }), A2 = w2(u(`ui.grind.card.fight`), `crossed-swords`), de2 = h2 ? b2(B(), l2.prio, (e3) => C2(`prio`, e3)) : new V(o2, {}, { options: B(), value: l2.prio }, (e3) => C2(`prio`, e3));
    x2(A2, u(`ui.grind.prio`), de2, { tip: [u(`ui.grind.prio`), u(`ui.grind.prio.sub`)], wide: true, icon: `flag-objective` });
    let fe2 = new F(o2, {}, { text: ``, value: l2.radius, min: r.radius[0], max: r.radius[1] }, (e3) => C2(`radius`, e3)), j2 = x2(A2, ``, fe2, { wide: true, icon: `compass` }), pe2 = T2(l2.elites, (e3) => C2(`elites`, e3)), N2 = h2 && !g2;
    x2(A2, u(`ui.grind.elites`), pe2, { icon: `crowned-skull`, pair: N2 });
    let me2 = T2(l2.low, (e3) => C2(`low`, e3));
    x2(A2, u(`ui.grind.lowHp`), me2, { tip: [u(`ui.grind.lowHp`), u(`ui.grind.lowHp.sub`)], icon: `heart-beats`, pair: N2 });
    let ge2 = T2(l2.resume, (e3) => C2(`resume`, e3));
    x2(A2, u(`ui.grind.resume`), ge2, { icon: `cycle`, pair: N2 });
    let _e2 = new M(o2, { dir: `row`, align: `center` }), ve2 = x2(A2, u(`ui.grind.away`), _e2, { sub: ` `, icon: `moon`, pair: N2 });
    f2 && !h2 && (ve2.lay.pad = [5, ve2.lay.pad[1]]);
    let ye2 = null, be2 = null, xe2 = (e3) => {
      c.autoParty = e3;
    }, Se2 = h2 ? b2(R().map(([e3, t3, n3]) => [e3, t3, n3.icon]), c.autoParty, xe2, true) : new De(o2, {}, { items: R(), value: c.autoParty, variant: `seg`, size: `sm`, fill: true }, xe2);
    x2(A2, u(`ui.settings.autoParty`), Se2, { tip: [u(`ui.settings.autoParty`), u(`ui.settings.autoParty.sub`)], wide: true, icon: `three-friends` });
    let Ce2 = w2(u(`ui.grind.card.bag`), `knapsack`), we2 = T2(l2.stopFull, (e3) => C2(`stopFull`, e3));
    x2(Ce2, u(`ui.grind.stopFull`), we2, { tip: [u(`ui.grind.stopFull`), u(`ui.grind.stopFull.sub`)], icon: `knapsack` });
    let Te2 = new V(o2, {}, { options: I(), value: String(l2.salvage) }, (e3) => C2(`salvage`, Number(e3))), Oe2 = x2(Ce2, u(`ui.grind.autoSalvage`), Te2, { sub: ` `, wide: true, tip: [u(`ui.grind.autoSalvage`), u(`ui.grind.note`)], icon: `anvil-impact` }), ke2 = new V(o2, {}, { options: I(), value: String(l2.sell) }, (e3) => C2(`sell`, Number(e3))), Me2 = x2(Ce2, u(`ui.grind.autoSell`), ke2, { sub: ` `, wide: true, tip: [u(`ui.grind.autoSell`), u(`ui.grind.note`)], icon: `two-coins` }), Ne2 = (e3) => e3 ? u(`ui.grind.belowRarity`, { name: ae.rarity(e3) }) : ``, Fe2 = w2(u(`ui.grind.card.skills`), `spell-book`), Ie2 = T2(l2.pt, (e3) => C2(`pt`, e3));
    x2(Fe2, u(`ui.grind.autoPt`), Ie2, { sub: u(`ui.grind.autoPt.sub`), tip: [u(`ui.grind.autoPt`), u(`ui.grind.autoPt.sub`)], icon: `sun-priest` });
    let Le2 = new P(o2, {}, { size: p.row, variant: `soft`, icon: `crossed-swords`, text: u(`ui.grind.autoSkills.go`) }, () => {
      ie.skillTab = `bar`, re(`skills`, true);
    }), Re2 = x2(Fe2, u(`ui.grind.autoSkills`), Le2, { sub: ` `, tip: [u(`ui.grind.autoSkills`), u(`ui.loadout.autoHelp`)], icon: `lightning-helix` });
    if (v2(), !h2) for (let e3 of [E2, A2, Ce2]) Ft(e3);
    this.stops.push(he(() => {
      oe2.value = l2.hp, O2.value = l2.mp, fe2.value = l2.radius, se2.checked = l2.buy, pe2.checked = l2.elites, ge2.checked = l2.resume, we2.checked = l2.stopFull, Ie2.checked = l2.pt, me2.checked = l2.low;
      for (let [e4, t4] of le2) t4.checked = l2[e4];
      de2.value = l2.prio, ce2.value = l2.buyHp, Te2.value = String(l2.salvage), ke2.value = String(l2.sell), de2 instanceof V && (de2.options = B()), ce2 instanceof V && (ce2.options = Ye()), Te2.options = I(), ke2.options = I(), y2(Oe2, { sub: Ne2(l2.salvage) }), y2(Me2, { sub: Ne2(l2.sell) }), Se2.value = c.autoParty, y2(D2, { title: u(`ui.grind.hp`, { n: l2.hp }) }), y2(k2, { title: `${u(`ui.grind.mp`, { n: l2.mp })}${l2.mp ? `` : u(`ui.grind.mpOff`)}` }), y2(j2, { title: u(`ui.grind.radius`, { n: l2.radius }) });
      let e3 = Je() <= 0 && !Xe();
      y2(ve2, { sub: Ze() }), e3 !== be2 && (be2 = e3, _e2.clear(), ye2 = null, e3 ? _e2.add(new P(o2, {}, { size: p.row, variant: `soft`, icon: `treasure-pavilion`, text: u(`ui.grind.awayBuy`) }, z)) : ye2 = _e2.add(T2(l2.away, (e4) => C2(`away`, e4)))), ye2 && (ye2.checked = l2.away);
      let t3 = a(m.hotbar ?? [], []).length;
      y2(Re2, { sub: u(`ui.grind.autoSkills.sub`, { on: a(m.hotbar ?? [], l2.skills).length, all: t3 }) });
    })), this.stops.push(he(() => {
      s2.ack();
    })), _2.c.once(G.GameObjects.Events.DESTROY, () => this.destroy());
  }
  saved() {
    return this.m.saved();
  }
  isDefault() {
    return this.m.isDefault();
  }
  reset() {
    this.m.reset();
  }
  destroy() {
    this.gone || (this.gone = true, this.timer && clearTimeout(this.timer), this.m.flush(), this.stops.forEach((e2) => e2()), this.stops = []);
  }
}, Rt = { id: `settings`, title: () => u(`ui.win.settings`), icon: `cog`, width: 760, placement: `hud`, phoneFrame: 634, make: Gt, get maxHeight() {
  return p.touch ? 580 : void 0;
} }, zt = (e2) => ue[bt[e2].replace(`-`, ``)] ?? ue.sky700, Bt = (e2) => e2, Vt = { names: `person`, damageNumbers: `sword-clash`, targetPlate: `heart-beats`, shake: `mountains`, calm: `meditation`, bloom: `sun`, saver: `moon`, sharp: `magnifying-glass`, hubMist: `feather`, fullscreen: `portal`, mute: `cancel`, voice: `microphone`, vaWhisper: `chat-bubble`, vaParty: `three-friends`, vaGuild: `pagoda`, vaMap: `treasure-map`, vaSect: `yin-yang`, vaWorld: `world`, actAlert: `calendar`, offerPop: `shop`, proclaim: `scroll-unfurled`, notify: `smartphone` }, Ht = { "ui.keys.move": `footprint`, "ui.keys.attack": `crossed-swords`, "ui.hotbar.aria": `lightning-helix`, "ui.keys.target": `flag-objective`, "ui.keys.talk": `chat-bubble`, "ui.auto.on": `auto-repair`, "ui.keys.meditate": `meditation`, "ui.win.tuLuyen": `lotus`, "ui.pt.key": `sun-priest`, "ui.menu.ride": `sprint`, "ui.win.character": `person`, "ui.win.quests": `scroll-quill`, "ui.win.bosses": `crowned-skull`, "ui.win.guild": `pagoda`, "ui.win.companion": `heart-plus`, "ui.win.welfare": `present`, "ui.win.codex": `open-book`, "ui.chat.aria": `chat-bubble`, "ui.keys.esc": `exit-door` }, Ut = Object.fromEntries([...O, ...k, ...D].map((e2) => [e2[2], e2[1]])), Wt = { events: `calendar`, gvRipe: `falling-leaf`, gvSteal: `footprint`, offer: `shop`, pass: `scroll-unfurled`, card: `moon` };
function Gt(e2) {
  let r2 = e2.root, i2 = p.narrow, a2 = p.short, D2 = i2 && !a2;
  e2.onDispose(tt());
  let O2 = ft(), k2 = rt.lab;
  k2 && (O2.open = k2.form, O2.rn.name = k2.name);
  let A2 = ``, he2 = false, je2 = false;
  e2.onDispose(() => {
    he2 = true;
  });
  let F2 = e2.body.content.add(D2 ? new M(r2, { dir: `col`, align: `stretch`, gap: H(r2, 4) }) : new Et(r2, { dir: `row`, align: a2 ? `stretch` : `start`, gap: i2 ? 8 : Mt() ? 15 : 14 }, () => e2.bodyMax(), true)), Je2 = F2.add(new M(r2, { dir: `col`, align: `stretch`, shrink: 0 }));
  D2 && e2.body.pin(Je2);
  let Ye2 = null, I2 = ``, Xe2 = false, L2 = D2 ? null : F2.add(new xe(r2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 6, pad: [0, Mt() ? 0 : 6, 4, 0] }, max: () => e2.bodyMax() })), Ze2 = L2 ? L2.content : F2.add(new M(r2, { dir: `col`, align: `stretch`, gap: 6 })), R2 = Mt(), z2 = Pt();
  (R2 || z2) && (e2.foot.lay.pad = R2 ? [6, 14, 18, 20] : [H(r2, 9), H(r2, 9.7), H(r2, 7), H(r2, 8.7)]);
  let B2 = e2.foot.add(new fe(r2, { abs: { x: 0, y: 0 }, w: 1, h: R2 ? 1.5 : 1 }, `set-foot-rule`, { r: 0, fill: kt }));
  B2.shown = R2 || z2;
  let bt2 = R2 ? 16 : H(r2, 8.3), V2 = (e3) => {
    let t2 = e3.kids.at(-1);
    return t2 && (R2 || z2) && (t2.shown = false), e3;
  }, Ft2 = z2 ? H(r2, 37.5) / 46 : R2 ? H(r2, 51) / 46 : 1, It2 = e2.foot.add(new M(r2, { dir: `row`, align: `center`, gap: R2 ? 7 : z2 ? H(r2, 4) : 4, shrink: 1 }));
  It2.add(new me(r2, R2 ? 20 : z2 ? H(r2, 15) : ge(12), `check-mark`));
  let Rt2 = It2.add(new j(r2, { shrink: 1 }, { px: R2 ? U(r2, 16.5) : z2 ? U(r2, 11.4) : r2.fs(`xs`), weight: R2 || z2 ? 800 : 500, color: N.up }, u(`ui.settings.savedLocal`))), Gt2 = e2.foot.add(new M(r2, { grow: 1 })), Kt = null, K = [], q = gt()[0], qt = ``, Jt = (e3, t2, n2, i3, a3) => (R2 ? (e3.lay.w = t2, e3.lay.h = n2) : z2 && (e3.lay.w = H(r2, i3), e3.lay.h = H(r2, a3)), e3), Yt = (e3) => e3.id === `notify` && (R2 || z2) ? [`actAlert`, `offerPop`, `proclaim`, `pushOff`] : e3.reset, Xt = () => Jt(e2.foot.add(new Oe(r2, {}, { size: p.ctl, variant: `line`, icon: `cycle`, text: u(`ui.settings.reset`), reason: u(`ui.settings.resetNone`), confirm: u(`ui.settings.resetSure`, { cat: q.label }) }, () => {
    q.id === `auto` ? Kt?.reset() : o(Yt(q));
  })), 214.5, 38, 118, 26), Zt = () => Jt(e2.foot.add(new Oe(r2, {}, { size: p.ctl, variant: `line`, icon: `exit-door`, text: u(`ui.settings.logout`), confirm: u(`ui.settings.logoutSure`) }, () => void b())), 223, 32, 118, 26), Qt = null, $t = l.locale, en = false, J = [], Y = /* @__PURE__ */ new Map(), tn = l.locale, nn = ``, rn = Ze2;
  e2.onDispose(() => {
    for (let e3 of Y.values()) e3.auto?.destroy();
  });
  function an(n2 = false) {
    K = gt(), q = K.find((e3) => e3.id === rt.cat) ?? K[0];
    let i3 = q.id === `account` ? `${O2.open}|${E.installed}|${v()}|${le(m.name) ?? ``}` : ``, o2 = [q.id, l.locale, K.map((e3) => e3.id).join(), q.id === `notify` ? `${c.notify}|${ut().join()}` : ``, i3, communityVisibilityKey(ze(), HasDiscord())].join(`#`);
    if (o2 === qt && !n2) return;
    let s2 = !qt.startsWith(`${q.id}#`);
    qt = o2, t(() => {
      if ($t !== l.locale || s2) {
        $t = l.locale, Rt2.text = u(q.id === `auto` ? `ui.settings.autoSaved` : `ui.settings.savedLocal`), Qt && e2.foot.remove(Qt);
        let t3 = ct(q) || (R2 || z2) && (q.id === `keys` || q.id === `notify`);
        Qt = q.id === `account` ? Zt() : t3 ? Xt() : null, Gt2.shown = !!Qt;
      }
      let t2 = `${l.locale}|${K.map((e3) => e3.id).join()}`;
      if (t2 !== I2 || !Ye2) {
        I2 = t2, Je2.clear();
        let e3 = (e4) => {
          rt.cat = e4;
        }, n3 = D2 ? new De(r2, {}, { items: K.map((e4) => [e4.id, e4.short ?? e4.label, { icon: e4.icon }]), value: q.id, variant: `folder`, rule: false }, e3) : null;
        Ye2 = n3 ? Je2.add(n3) : Je2.add(new qe(r2, a2 ? { grow: 1, shrink: 1 } : Mt() ? { minW: 163, w: 163 } : {}, { items: K.map((e4) => [e4.id, e4.short ?? e4.label, e4.icon]), value: q.id, fill: a2, ...Mt() && { wrap: true, big: true, fit: { s: 38, h: 47.5, ix: -2, tx: 47, fs: U(r2, 17), sub: U(r2, 12), lh: 1.2, gap: 2.5 } } }, e3));
      }
      Ye2.value = q.id, Xe2 = a2 && !ht.includes(q.id);
      let i4 = L2 ?? e2.body, c2 = (e3) => {
        e3.auto?.destroy(), Ze2.remove(e3.n);
      };
      if (tn !== l.locale) {
        tn = l.locale;
        for (let e3 of Y.values()) c2(e3);
        Y.clear();
      }
      let d2 = Y.get(nn);
      d2 && nn !== q.id && (d2.pos = i4.pos, d2.n.shown = false);
      let f2 = Y.get(q.id);
      if (f2 && (f2.key !== o2 || n2) && (c2(f2), Y.delete(q.id), f2 = void 0), f2) f2.n.shown = true, J = f2.syncs, Kt = f2.auto, s2 && i4.restore(f2.pos);
      else {
        rn = Ze2.add(new M(r2, { dir: `col`, align: `stretch`, gap: 6 })), J = [], cn = [], Kt = null, pn(q);
        for (let e3 of cn) e3.done();
        Y.set(q.id, { n: rn, syncs: J, auto: Kt, pos: 0, key: o2 }), s2 && i4.toStart();
      }
      nn = q.id, en = (R2 || z2) && q.id !== `auto` && q.id !== `keys` && q.id !== `account`, r2.dirty();
    });
  }
  let X = (e3) => {
    let t2 = null;
    if (e3.label) {
      let n2 = Ot(rn, e3.label);
      R2 && q.id === `account` && (n2.lay.pad = [2, 0, 1, 5]), e3.aside && (t2 = n2.add(new M(r2, { dir: `row`, align: `center`, gap: 6 })));
    }
    return Object.assign(rn.add(new Ee(r2, {}, { tone: zt(q.id), bare: true })), { side: t2 });
  }, Z = D2 ? H(r2, 24) : 30, on = (e3, t2, n2 = false) => t2 ? e3.rows.add(new jt(r2, e3.sepColor, n2)) : null, sn = (e3, t2, n2) => t2 ? t2.addRow(n2) : e3.rows.add(n2), cn = [], ln = (e3) => {
    let t2 = e3.rows.kids.at(-1);
    if (t2 instanceof jt) return t2;
    let n2 = e3.rows.add(new jt(r2, e3.sepColor));
    return cn.push(n2), n2;
  }, un = (e3) => typeof e3 == `string` ? [e3, void 0] : e3, Q = (e3) => [u(e3), u(`${e3}.hint`)];
  function $(e3, t2, n2, i3, a3, o2 = ln(e3)) {
    let [s2, l2] = un(t2), u2 = sn(e3, o2, new W(r2, {}, { title: s2, sub: l2, tip: i3 ? [s2, i3] : void 0, icon: Vt[n2], iconSize: Z })), d2 = u2.ctl(V2(new Pe(r2, {}, { text: ``, checked: c[n2], ...(z2 || R2) && { k: Ft2 } }, (e4) => {
      c[n2] = e4, a3?.();
    })));
    reservePortraitSettingsSwitch(u2, d2);
    return J.push(() => {
      d2.checked = c[n2];
    }), u2;
  }
  function dn(e3, t2, n2, i3, a3, o2, s2) {
    let [c2, l2] = un(t2), u2 = e3.rows.add(new W(r2, {}, { title: c2, sub: l2, tip: n2 ? [c2, n2] : void 0, below: D2, icon: s2, iconSize: Z })), d2 = p.short || p.dev === `tablet` ? void 0 : Pt() ? { px: U(r2, 10.7), h: H(r2, 21.7), pad: H(r2, 13), icon: H(r2, 14), w: H(r2, 48) } : { px: U(r2, 14.2), h: 31.5, pad: 9, icon: 21, w: 45 }, f2 = !!d2 && Mt(), m2 = (e4) => new Ae(r2, Pt() ? { gap: H(r2, 6) } : {}, i3.map(([t3, n3, r3]) => [t3, n3, f2 && t3 === e4 ? void 0 : r3?.icon]), e4, o2, { size: `sm`, ...d2 && { fit: d2 } }), h2 = a3(), g2 = u2.ctl(m2(h2)), _2 = f2 && i3.some(([, , e4]) => e4?.icon);
    J.push(() => {
      let e4 = a3();
      e4 !== h2 && (h2 = e4, _2 ? (u2.trail.remove(g2), g2 = u2.ctl(m2(e4))) : g2.value = e4);
    });
  }
  function fn(e3, t2, n2, i3 = null) {
    let [a3, o2] = un(t2), s2 = sn(e3, i3, new W(r2, {}, { title: a3, sub: o2, value: n2.num(), below: D2, icon: n2.icon, iconSize: Z })), c2 = s2.ctl(new At(r2, {}, { value: n2.get(), min: n2.min, max: n2.max, step: n2.step, fill: D2 }, n2.set));
    J.push(() => {
      c2.value = n2.get(), s2.num = n2.num(), n2.muted && (s2.muted = n2.muted());
    });
  }
  function pn(e3) {
    switch (e3.id) {
      case `graphics`: {
        let e4 = X({ label: u(`ui.settings.grp.screen`), icon: `crossed-swords` });
        dn(e4, Q(`ui.settings.others`), u(`ui.settings.others.sub`), Bt(_t()), () => c.otherFx, (e5) => {
          c.otherFx = e5;
        }, `three-friends`), $(e4, Q(`ui.settings.names`), `names`, u(`ui.settings.names.sub`)), $(e4, u(`ui.settings.damageNumbers`), `damageNumbers`), $(e4, Q(`ui.settings.targetPlate`), `targetPlate`, u(`ui.settings.targetPlate.sub`)), $(e4, u(`ui.settings.shake`), `shake`), $(e4, Q(`ui.settings.calm`), `calm`, u(`ui.settings.calm.sub`));
        let t2 = X({ label: u(`ui.settings.grp.perf`), icon: `hourglass`, aside: true }), i3 = t2.side.add(new j(r2, {}, R2 || z2 ? { px: U(r2, R2 ? 14 : 9.5), weight: 800, color: Dt } : { px: r2.fs(`xs`), weight: 500, color: N.body }));
        J.push(() => {
          i3.shown = !!h.fps, i3.text = h.fps ? u(`ui.settings.fpsNow`, { n: h.fps }) : ``;
        }), dn(t2, Q(`ui.settings.quality`), u(`ui.settings.quality.sub`), Bt(St()), it, at, `sparkles`), dn(t2, Q(`ui.settings.fps`), u(`ui.settings.fps.sub`), Bt(pt()), () => c.fps, (e5) => {
          c.fps = e5;
        }, `sands-of-time`), $(t2, Q(`ui.settings.bloom`), `bloom`, u(`ui.settings.bloom.sub`)), $(t2, Q(`ui.settings.saver`), `saver`, u(`ui.settings.saver.sub`)), devicePixelRatio > 2 && $(t2, Q(`ui.settings.sharp`), `sharp`, u(`ui.settings.sharp.sub`), () => n(u(`ui.settings.sharp.later`), `info`));
        break;
      }
      case `ui`: {
        let e4 = X({ label: u(`ui.settings.grp.display`), icon: `world` }), t2 = e4.rows.add(new W(r2, {}, { title: u(`ui.language`), below: D2 && !z2, icon: `world`, iconSize: Z })), n2 = R2 ? { lay: { minW: 145, minH: 33 }, wrap: { w: 100, lines: 1, px: U(r2, 15) } } : z2 ? { lay: { minW: H(r2, 126), minH: H(r2, 21) }, wrap: { w: H(r2, 80), lines: 1, px: U(r2, 10.8) } } : null, i3 = t2.ctl(new Ke(r2, n2?.lay ?? {}, { options: d, value: l.locale, label: u(`ui.language`), ...n2 && { wrap: n2.wrap } }, (e5) => dt(e5, () => {
          i3.value = l.locale;
        })));
        J.push(() => {
          t2.sub.text = l.loading ? u(`ui.kit.loading`) : ``, t2.sub.shown = l.loading;
        }), mn(e4), $(e4, Q(`ui.settings.hubMist`), `hubMist`, u(`ui.settings.hubMist.sub`)), fn(e4, u(`ui.settings.textSpeed`), { get: () => c.textSpeed, set: (e5) => {
          c.textSpeed = e5;
        }, min: 15, max: 120, num: () => u(`ui.settings.textSpeed.unit`, { n: c.textSpeed }), icon: `chat-bubble` });
        let a3 = X({ label: u(`ui.settings.grp.control`), icon: `hand` });
        w() && dn(a3, u(`ui.settings.orient`), u(`ui.settings.orient.sub`), Bt([[`land`, u(`ui.settings.orient.land`), { icon: `smartphone`, turn: -90 }], [`port`, u(`ui.settings.orient.port`), { icon: `smartphone` }]]), () => c.orient ?? `land`, (e5) => S(e5), `smartphone`), C() && $(a3, Q(`ui.settings.fullscreen`), `fullscreen`, void 0, () => x(c.fullscreen), null), dn(a3, Q(`ui.settings.joystick`), u(`ui.settings.joystick.sub`), Bt(lt()), () => c.joystick, (e5) => {
          c.joystick = e5;
        }, `compass`);
        break;
      }
      case `sound`: {
        let e4 = X({ label: u(`ui.settings.grp.volume`), icon: `drum` });
        fn(e4, u(`ui.settings.music`), { get: () => c.musicVol, set: (e5) => {
          c.musicVol = e5;
        }, min: 0, max: 1, step: 0.05, num: () => mt(c.musicVol), muted: () => c.mute, icon: `drum` }), fn(e4, u(`ui.settings.sfx`), { get: () => c.sfxVol, set: (e5) => {
          c.sfxVol = e5;
        }, min: 0, max: 1, step: 0.05, num: () => mt(c.sfxVol), muted: () => c.mute, icon: `speaker` }), $(e4, u(`ui.settings.mute`), `mute`);
        let t2 = X({ label: u(`ui.settings.grp.voice`), icon: `chat-bubble` });
        $(t2, Q(`ui.settings.voice.mic`), `voice`, u(`ui.settings.voice.mic.sub`)), fn(t2, u(`ui.settings.voice.vol`), { get: () => c.voiceVol, set: (e5) => {
          c.voiceVol = e5;
        }, min: 0, max: 1, step: 0.05, num: () => mt(c.voiceVol), muted: () => c.mute, icon: `speaker` });
        let n2 = X({ label: u(`ui.settings.grp.voiceAuto`), icon: `chat-bubble` }), r3 = on(n2, true);
        for (let [e5, t3] of vt) $(n2, u(`ui.chat.ch.${t3}`), e5, u(`ui.settings.voice.auto.sub`), void 0, r3);
        r3?.done();
        break;
      }
      case `auto`: {
        let e4 = Kt = new Lt(rn, r2, { tone: zt(`auto`), below: D2, mau: R2 || z2 });
        J.push(() => {
          It2.shown = e4.saved();
        });
        break;
      }
      case `keys`:
        for (let e4 of Re) {
          let t2 = X({ label: u(e4.label), icon: e4.icon }), n2 = on(t2, true, R2);
          for (let [t3, i3] of e4.rows) {
            let e5 = t3.split(` · `), a3 = R2 && e5.length > 1 && e5.length === i3.length;
            for (let [t4, o2] of a3 ? e5.map((e6, t5) => [[e6], [i3[t5]]]) : [[e5, i3]]) {
              let e6 = n2.addRow(new W(r2, R2 ? { minH: 33, pad: [1, 0, 2, 0] } : {}, { title: Ie(o2, u), icon: (a3 ? Ut[o2[0]] : void 0) ?? Ht[o2[0]] ?? Ut[o2[0]], iconSize: Z })), i4 = t4.flatMap((e7) => Le(e7, u)), s2 = i4.filter((e7) => e7.kbd), c2 = i4.filter((e7) => !e7.kbd), l2 = R2 && c2.length ? e6.ctl(new M(r2, { dir: `col`, align: `end`, gap: 2 })) : null, d2 = l2 ? l2.add(new M(r2, { dir: `row`, align: `center`, gap: 6 })) : null;
              for (let t5 of s2) {
                let n3 = new Nt(r2, t5.text);
                d2 ? d2.add(n3) : e6.ctl(n3);
              }
              for (let t5 of c2) {
                let n3 = new j(r2, {}, { px: R2 ? U(r2, 12) : r2.fs(`xs`), weight: 500, color: R2 ? Dt : N.body }, t5.text);
                l2 ? l2.add(n3) : e6.ctl(n3);
              }
            }
          }
          n2.done();
        }
        break;
      case `notify`: {
        let e4 = X({ label: u(`ui.settings.grp.inGame`), icon: `ringing-bell` });
        $(e4, Q(`ui.settings.actAlert`), `actAlert`, u(`ui.settings.actAlert.sub`)), $(e4, Q(`ui.settings.offerPop`), `offerPop`, u(`ui.settings.offerPop.sub`)), $(e4, Q(`ui.settings.proclaim`), `proclaim`, u(`ui.settings.proclaim.sub`));
        let t2 = X({ label: u(`ui.settings.grp.outGame`), icon: `smartphone` }), n2 = $(t2, Q(`ui.settings.notify.row`), `notify`, u(`ui.settings.notify.what`), () => void et(), null);
        if (!c.notify && (R2 || z2)) {
          let e5 = new j(r2, {}, { px: U(r2, R2 ? 12 : 9.7), weight: 500, color: Dt }, u(`ui.settings.push.pickHint`));
          z2 ? (n2.title.parent.add(e5), n2.lay.minH = void 0) : t2.rows.add(new M(r2, { pad: [8, 0, 4, 22] })).add(e5);
        }
        let i3 = c.notify ? `` : u(`ui.settings.push.needOn`, { row: u(`ui.settings.notify.row`) });
        for (let e5 of ut()) {
          let n3 = u(`ui.settings.push.${e5}`), a3 = [e5 === `events` ? u(`ui.settings.push.events.sub`) : ``, i3].filter(Boolean).join(`
`), o2 = ln(t2).addRow(new W(r2, {}, { title: n3, tip: a3 ? [n3, a3] : void 0, icon: Wt[e5], iconSize: Z })), s2 = o2.ctl(V2(new Pe(r2, {}, { text: ``, checked: !c.pushOff.includes(e5), disabled: !c.notify, reason: i3, ...(z2 || R2) && { k: Ft2 } }, () => $e(e5))));
          reservePortraitSettingsSwitch(o2, s2);
          o2.muted = !c.notify, J.push(() => {
            s2.checked = !c.pushOff.includes(e5);
          });
        }
        break;
      }
      case `account`:
        je2 || (je2 = true, Qe().then((e4) => {
          A2 = e4, e4 && !he2 && q.id === `account` && an(true);
        })), _n();
    }
  }
  function mn(t2) {
    let [n2, i3] = _(), a3 = null, o2 = t2.rows.add(new W(r2, {}, { title: u(`ui.settings.uiScale`), value: mt(g()), below: D2, icon: `upgrade`, iconSize: Z })), s2 = o2.ctl(new At(r2, {}, { value: c.uiScale, min: n2, max: i3, step: 0.05, fill: D2 }, (e3) => {
      a3 = e3, o2.num = mt(Math.min(i3, Math.max(n2, e3)));
    })), l2 = () => {
      if (a3 === null) return;
      let e3 = a3;
      a3 = null, c.uiScale = e3;
    };
    e2.scene.input.on(G.Input.Events.POINTER_UP, l2), e2.scene.input.on(G.Input.Events.POINTER_UP_OUTSIDE, l2), s2.c.once(G.GameObjects.Events.DESTROY, () => {
      l2(), e2.scene.input?.off(G.Input.Events.POINTER_UP, l2), e2.scene.input?.off(G.Input.Events.POINTER_UP_OUTSIDE, l2);
    }), J.push(() => {
      a3 === null && (s2.value = c.uiScale, o2.num = mt(g()));
    });
  }
  function hn(t2) {
    let n2 = O2.rn.name.trim(), r3 = ce.wallet.ngoc, i3 = t2 > 0 && r3 < t2;
    Ce(e2.scene, { x: e2.scene.scale.width / 2, y: e2.scene.scale.height / 2, w: 0, h: 0 }, (a3, o2, s2) => {
      let c2 = we(e2.scene, R2 ? 422 : 265) - 28, l2 = (e3) => R2 ? e3 : H(s2, e3);
      a3.lay.gap = l2(R2 ? 6 : 5), a3.lay.align = `center`;
      let d2 = l2(R2 ? 56 : 58);
      a3.add(new M(s2, { w: d2, h: d2, shrink: 0 })).add(new Se(s2, { abs: { x: 0, y: 0 } }, { name: m.name, sect: m.sect, gender: m.appearance?.gender ?? `nam`, realm: m.realm ?? 0, size: d2, ring: `realm` })), a3.add(new _e(s2, {}, { px: U(s2, R2 ? 20 : 14.6), weight: 800, color: N.title, align: `center` }, 1.2, 2, u(`ui.settings.rename.confirm`, { name: n2 }))).setWrap(c2);
      let p2 = () => a3.add(new fe(s2, { w: c2, h: R2 ? 1.5 : 1 }, `set-ask-rule`, { r: 0, fill: kt }));
      if (z2 && p2(), a3.add(new j(s2, {}, { px: U(s2, R2 ? 15.5 : 12), weight: 600, color: Dt }, wt(ot()))), p2(), t2 > 0) {
        let e3 = a3.add(new M(s2, { dir: `row`, align: `center`, gap: l2(6) }));
        e3.add(new j(s2, {}, { px: U(s2, R2 ? 15.5 : 12), weight: 600, color: Dt }, u(`ui.settings.rename.have`))), e3.add(new Ne(s2, `tien-ngoc`, l2(R2 ? 22 : 17))), e3.add(new j(s2, {}, { px: U(s2, R2 ? 17 : 13), weight: 800, color: i3 ? N.down : N.title }, f(r3)));
      }
      o2.lay.justify = `center`, o2.lay.gap = l2(R2 ? 27 : 10);
      let h2 = o2.add(new P(s2, {}, { size: `lg`, variant: `line`, text: u(`ui.kit.cancel`) }, () => ye())), g2 = u(`ui.settings.rename.go`), _2 = f(t2), ee2 = o2.add(new P(s2, {}, { size: `lg`, variant: `gold`, ...t2 > 0 && !i3 && { icon: `tien-ngoc` }, text: i3 ? u(`ui.liveops.topup`) : t2 > 0 ? R2 ? `${_2}  ${g2}` : `${g2} ${_2}` : g2 }, () => {
        if (i3) {
          ye(), re(`topup`, true);
          return;
        }
        ee2.set({ busy: true }), st(O2).then(() => {
          O2.rn.busy || ee2.set({ busy: false });
        });
      }));
      for (let [e3, t3] of [[h2, R2 ? 154 : 110], [ee2, R2 ? 183 : 120]]) e3.lay.w = l2(t3), e3.lay.h = l2(R2 ? 43 : 31);
    }, { width: R2 ? 422 : H(e2.root, 265), place: `center`, cloud: false, pad: R2 ? [12, 14, 4, 14] : [H(e2.root, 9), 14, 2, 14] });
  }
  let gn = () => new ve(r2, { w: 12, h: 12, shrink: 0 }, (e3, t2, n2, r3) => {
    let i3 = 4 * t2;
    e3.strokeStyle = de(ue.sky700, 70, ue.navy800), e3.lineWidth = 2.5 * t2, e3.lineCap = `square`, e3.beginPath(), e3.moveTo(n2 / 2 - i3, r3 / 2 + i3 / 2), e3.lineTo(n2 / 2, r3 / 2 - i3 / 2), e3.lineTo(n2 / 2 + i3, r3 / 2 + i3 / 2), e3.stroke();
  });
  function _n() {
    R2 && (rn.lay.gap = 2);
    let t2 = X({ label: u(`ui.settings.grp.char`), icon: `person` }), n2 = t2.rows.add(new W(r2, R2 ? { minH: 50, pad: [2, 0, 2, 0] } : {}, { title: m.name }));
    n2.bar = false, (R2 || z2) && n2.title.style({ px: U(r2, R2 ? 16 : 11.5) });
    let a3 = z2 ? H(r2, 40) : R2 ? 50 : i2 ? 40 : 48, o2 = a3 * (le(m.name) ? 0.5 : R2 || z2 ? 0.04 : 0.18), s2 = a3 + o2 * 2, c2 = n2.add(new M(r2, { w: s2, h: s2, shrink: 0 }));
    c2.add(new Se(r2, { abs: { x: o2, y: o2 } }, { name: m.name, sect: m.sect, gender: m.appearance?.gender ?? `nam`, realm: m.realm ?? 0, size: a3, ring: `realm` })), n2.kids.splice(n2.kids.indexOf(c2), 1), n2.kids.splice(1, 0, c2);
    let l2 = n2.title.parent.add(new M(r2, { dir: `row`, align: `center`, gap: 3 })), d2 = (e3) => l2.add(new j(r2, { shrink: 1 }, { px: R2 ? U(r2, 12.5) : z2 ? U(r2, 9.7) : r2.fs(`xs`), weight: 500, color: R2 || z2 ? Dt : N.sub }, e3));
    d2(`${m.sect ? `${ae.sect(m.sect)} · ` : ``}${ae.level(oe(m))}${A2 ? ` · ` : ``}`), A2 && (l2.add(new me(r2, ge(12), `world`)), d2(A2));
    let f2 = O2.open === `rename`, h2 = t2.rows.add(new W(r2, {}, { title: u(`ui.settings.grp.rename`), chevron: !(f2 && (R2 || z2)), highlight: f2, sub: nt(), icon: R2 || z2 ? `feather` : void 0, iconSize: Z }, () => {
      O2.open = f2 ? `` : `rename`;
    }));
    if (f2 && (R2 || z2) && (h2.add(gn()), h2.bar = false), J.push(() => {
      h2.sub.text = nt(ot());
    }), f2) {
      let n3 = t2.rows.add(new M(r2, { dir: `row`, align: `center`, gap: R2 ? 26 : z2 ? H(r2, 9) : 8, pad: R2 ? [2, 34, 4, 43] : z2 ? [H(r2, 2), H(r2, 5), H(r2, 6), H(r2, 29)] : [4, 0, 10, 0] })), i3 = new P(r2, {}, { size: p.ctl, variant: `gold`, text: u(`ui.settings.rename.go`) });
      R2 ? (i3.lay.w = 99, i3.lay.h = 32) : z2 && (i3.lay.w = H(r2, 79), i3.lay.h = H(r2, 26));
      let a4 = () => {
        if (!O2.rn.name.trim() || ot().readyAt || O2.rn.busy || !Ct(O2)) return;
        let t3 = ot();
        if (R2 || z2) {
          hn(t3.cost);
          return;
        }
        ke(e2.scene, be(i3), { title: u(`ui.settings.rename.confirm`, { name: O2.rn.name.trim() }), icon: `person`, price: t3.cost || void 0, cur: `ngoc`, have: ce.wallet.ngoc, confirmLabel: u(`ui.settings.rename.go`), lackLabel: u(`ui.liveops.topup`), onlack: () => re(`topup`, true), body: (e3, n4, r3, i4) => {
          e3.add(Me(n4, i4, wt(t3), N.body));
        }, onconfirm: () => void st(O2) });
      };
      n3.add(new Fe(r2, { grow: 1, shrink: 1 }, { ...(R2 || z2) && { h: R2 ? 26 : H(r2, 22) }, ...z2 && { px: U(r2, 11) }, icon: `feather`, placeholder: u(`ui.settings.rename.ph`), maxlength: 24, value: O2.rn.name, onInput: (e3) => {
        O2.rn.name = e3;
      }, onEnter: a4 })), n3.add(i3).press(a4), k2?.ask && (k2.ask = false, e2.scene.time.delayedCall(400, a4)), J.push(() => {
        let e3 = ot();
        i3.set({ busy: O2.rn.busy, disabled: !O2.rn.name.trim() || !!e3.readyAt, reason: e3.readyAt ? nt(e3) : u(`ui.settings.rename.need`) });
      });
    }
    let g2 = X({ label: u(`ui.settings.account`), icon: `padlock` });
    if (te()) {
      let e3 = xt(), t3 = v();
      g2.rows.add(new W(r2, {}, { title: u(e3 || t3 ? `ui.settings.gamota` : `ui.settings.gamotaLink`), sub: u(t3 ? `ui.settings.gamotaSub` : `ui.settings.gamotaLinkSub`), chevron: true }, () => {
        t3 ? ne() : ee();
      })).trail.add(new Te(r2, {}, { text: u(t3 ? `ui.settings.linkedYes` : `ui.settings.linkedNo`), tone: t3 ? `success` : `warn`, soft: true }));
    }
    let _2 = !xt();
    if (_2 && g2.rows.add(new W(r2, {}, { title: u(`ui.settings.password`), chevron: true, highlight: O2.open === `pw`, icon: R2 || z2 ? `padlock` : void 0, iconSize: Z }, () => {
      O2.open = O2.open === `pw` ? `` : `pw`;
    })), _2 && O2.open === `pw`) {
      let e3 = g2.rows.add(new M(r2, D2 ? { dir: `col`, align: `stretch`, gap: 8, pad: [4, 0, 10, 0] } : { dir: `row`, align: `center`, gap: 8, pad: [4, 0, 10, 0] })), t3 = (t4, n4) => e3.add(new Tt(r2, D2 ? {} : { grow: 1, shrink: 1, w: 0 }, { icon: `padlock`, placeholder: u(t4), maxlength: 72, value: O2.pw[n4], onInput: (e4) => {
        O2.pw[n4] = e4;
      } }));
      t3(`ui.settings.pw.old`, `old`), t3(`ui.settings.pw.new`, `next`), t3(`ui.settings.pw.again`, `again`);
      let n3 = e3.add(new P(r2, {}, { size: p.ctl, variant: `gold`, text: u(`ui.settings.pw.go`) }, () => void yt(O2)));
      J.push(() => {
        n3.set({ busy: O2.pw.busy, disabled: !O2.pw.old || !O2.pw.next, reason: u(`ui.settings.pw.need`) });
      });
    }
    let b2 = X({ label: u(`ui.settings.grp.more`), icon: `scroll-unfurled` }), x2 = (e3) => R2 || z2 ? { icon: e3, iconSize: Z } : {};
    b2.rows.add(new W(r2, {}, { title: u(`ui.notice.title`), chevron: true, ...x2(`scroll-unfurled`) }, () => {
      ie.windows.settings = false, se();
    }));
    let S2 = b2.rows.add(new W(r2, {}, { title: u(`ui.changelog.title`), chevron: true, ...x2(`paper-lantern`) }, () => {
      ie.windows.settings = false, Ue();
    })), C2 = S2.trail.add(new Te(r2, {}, R2 || z2 ? { text: u(`ui.changelog.new`), solid: true, color: `#e2554b` } : { text: u(`ui.changelog.new`), tone: `accent` }));
    if (R2) {
      let e3 = S2.title.parent;
      e3.lay.grow = 0, S2.trail.lay.grow = 1, S2.trail.kids.splice(S2.trail.kids.indexOf(C2), 1), C2.parent = null, S2.trail.c.remove(C2.c, false), S2.add(C2), S2.kids.splice(S2.kids.indexOf(C2), 1), S2.kids.splice(S2.kids.indexOf(e3) + 1, 0, C2);
    }
    if (C2.c.setAlpha(+!!Ge()), J.push(() => {
      C2.c.setAlpha(+!!Ge());
    }), We(), !E.installed) {
      let e3 = b2.rows.add(new W(r2, {}, { title: u(`ui.pwa.title`), tip: [u(`ui.pwa.title`), u(`ui.pwa.tip`)], ...x2(`smartphone`) })).ctl(new M(r2, { dir: `col`, align: `start`, gap: 4, maxW: 320 })), t3 = e3.add(new P(r2, {}, { size: p.row, variant: `line`, icon: `smartphone`, ...p.short && { iconSize: 20 }, text: u(`ui.pwa.install`) }));
      R2 ? (t3.lay.w = 133, t3.lay.h = 27) : z2 && (t3.lay.w = H(r2, 107), t3.lay.h = H(r2, 23));
      let n3 = e3.add(new fe(r2, { pad: [6, 10] }, `set-pwa-hint`, { r: pe.md, fill: `rgba(255,255,255,0.95)`, drop: [[2, 6, `rgba(0,0,0,0.15)`]] })), i3 = n3.add(Me(r2, 300, ``, N.body));
      n3.shown = false, t3.press(() => void T().then((e4) => {
        i3.text = e4 ?? ``, n3.shown = !!e4;
      }));
    }
    let w2 = X({ label: u(`ui.settings.grp.community`), icon: `chat-bubble` });
    if (ze() && w2.rows.add(new W(r2, {}, { icon: `zalo`, title: u(`ui.changelog.zaloJoin`), chevron: true, ...x2(`zalo`) }, () => Ve(Be()))), HasDiscord() && w2.rows.add(new W(r2, {}, { icon: `discord`, title: u(`ui.changelog.discordJoin`), chevron: true, ...x2(`discord`) }, () => Ve(He()))), R2) for (let e3 of [g2, b2, w2]) for (let t3 of e3.rows.kids) t3 instanceof W && !t3.sub.shown && (t3.lay.minH = 32, t3.lay.pad = [1, 6, 1, 6]);
  }
  e2.watch(() => {
    an();
    for (let e3 of J) e3();
    q.id !== `auto` && (It2.shown = en), q.id !== `account` && Qt?.set({ disabled: q.id === `auto` ? Kt?.isDefault() ?? true : s(Yt(q)) });
  });
  let vn = () => {
    let t2 = Xe2 && L2 ? e2.bodyMax() : void 0;
    L2 && L2.lay.minH !== t2 && (L2.lay.minH = t2, r2.dirty());
    let n2 = Math.max(1, e2.foot.w - bt2 * 2);
    B2.shown && Math.abs((B2.lay.w ?? 0) - n2) > 0.5 && (B2.lay.w = n2, B2.lay.abs = { x: bt2, y: 0 }, B2.measure(), r2.dirty());
  };
  e2.scene.events.on(G.Scenes.Events.PRE_UPDATE, vn), e2.onDispose(() => e2.scene.events.off(G.Scenes.Events.PRE_UPDATE, vn));
}
export { Rt as win };
