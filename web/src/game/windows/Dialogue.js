// Thiên Kiếp Lục — src/game/windows/Dialogue.js
const __vite__mapDeps = () => [];
import { $ as e, G as t, U as n, V as r, at as i, q as a, rt as o, tt as s } from "../core/client.js";
import { Xo as c, Yo as l } from "../data/tongVan.js";
import { Nl as u, Rl as d, Tl as f } from "../data/tinhVuc.js";
import { n as p } from "../data/artIndex.js";
import { s as m } from "../core/settings.js";
import { t as h } from "../core/preloadHelper.v3.js";
import { _ as g, v as _ } from "../core/i18nTranslator.js";
import { r as v } from "../core/gameSessionStore.js";
import { c as y, d as ee } from "../core/responsiveUiScaler.js";
import { f as b } from "../core/windowManagerStore.js";
import { lt as x } from "../hud/BossDamageRankingHud.js";
import { t as te } from "../data/vietnameseDisplayNames.js";
import { p as S, r as C } from "../data/shared.js";
import { $a as w, Ya as ne, Za as re, ao as T, eo as E, no as D, oo as ie, ro as ae, so as O } from "../network/net.js";
import { n as oe } from "../engine/motion.js";
import { L as k, S as se } from "../core/assets.js";
import { P as ce, Q as A, U as le, a as ue, ct as de, i as fe, n as j, r as M, tt as pe, z as dialogueDensity } from "../ui/canvasFlexLayoutNode.js";
import { I as me, M as he, _ as ge } from "../ui/layout.js";
import { M as _e, S as ve, _ as ye, k as be, t as xe } from "../ui/pop.js";
import { a as Se, r as DialogueScroll } from "../ui/scroll.js";
import { h as Ce, o as we, r as Te } from "../engine/fx.js";
import { F as Ee, b as De, t as N } from "../ui/canvasButtonsAndInputs.js";
import { nt as Oe, z as ke } from "../ui/window.js";
import { ui as Ae } from "../data/itemsAndEquipmentCatalog.js";
import { T as je } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as P, i as Me } from "../data/reward.js";
import { n as Ne } from "../ui/mauPick.js";
import { r as Pe } from "../ui/actionGuide.js";
import { t as Fe } from "../ui/beckon.js";
import { n as Ie } from "../ui/plate.js";
import { t as F } from "../core/questRewards.js";
import { a as Le, c as I, d as L, f as Re, i as ze, l as Be, n as Ve, o as He, r as Ue, s as We, t as Ge, u as Ke } from "../core/text.js";
var R = false, z = [[`ui.story.shop`, `shopping-bag`], [`ui.story.smithBuy`, `shopping-bag`], [`ui.story.weddingShop`, `shopping-bag`], [`ui.story.smith`, `anvil-impact`], [`ui.story.alchemy`, `mortar`, `ui.story.alchemyTip`], [`ui.story.teleport`, `portal`], [`ui.lfgGoal.war`, `crossed-swords`], [`ui.story.vault`, `castle`, `ui.story.vaultTip`], [`ui.story.tower`, `pagoda`, `ui.story.towerTip`], [`ui.story.bank`, `locked-chest`, `ui.story.bankTip`], [`ui.story.wedding`, ``, `ui.story.weddingTip`]], qe = (e2) => z.find(([t2]) => g(t2) === e2), Je = (e2) => qe(e2)?.[1] || (e2.startsWith(g(`ui.story.exchange`, { token: `` })) ? `swap-bag` : void 0), B = (e2, t2) => e2.length > 0 && e2.length === t2.length && e2[0].text === t2[0].text && e2.at(-1).text === t2.at(-1).text, V = class {
  #e = i(() => b.dialog);
  get d() {
    return r(this.#e);
  }
  set d(e2) {
    s(this.#e, e2);
  }
  #t = i(() => ({ name: v.name ?? ``, sect: v.sect ?? `thaiHu`, gender: v.appearance?.gender ?? `nam` }));
  get ctx() {
    return r(this.#t);
  }
  set ctx(e2) {
    s(this.#t, e2);
  }
  #n = i(() => this.d ? this.d.lines[this.d.index] ?? null : null);
  get line() {
    return r(this.#n);
  }
  set line(e2) {
    s(this.#n, e2);
  }
  #r = i(() => this.line ? this.line.who === `npc` ? this.d.npc ?? `narrator` : this.line.who : `narrator`);
  get who() {
    return r(this.#r);
  }
  set who(e2) {
    s(this.#r, e2);
  }
  #i = i(() => this.line ? C(this.line, this.ctx) : ``);
  get full() {
    return r(this.#i);
  }
  set full(e2) {
    s(this.#i, e2);
  }
  #a = i(() => this.line ? S(this.line.who, this.ctx, this.d?.npc) : ``);
  get name() {
    return r(this.#a);
  }
  set name(e2) {
    s(this.#a, e2);
  }
  #o = i(() => !!this.d && this.d.index >= this.d.lines.length - 1);
  get last() {
    return r(this.#o);
  }
  set last(e2) {
    s(this.#o, e2);
  }
  #s = i(() => {
    let e2 = this.who, t2 = this.ctx;
    if (e2 === `narrator`) return null;
    if (e2 === `me`) return v.appearance ? se(t2.sect, v.appearance.gender, v.realm ?? 0) : null;
    let n2 = e2 === `master` ? `master_${t2.sect}` : e2;
    return d(n2, t2.sect) ? k(n2, t2.sect) : null;
  });
  get figure() {
    return r(this.#s);
  }
  set figure(e2) {
    s(this.#s, e2);
  }
  #c = o(false);
  get hold() {
    return r(this.#c);
  }
  set hold(e2) {
    s(this.#c, e2, true);
  }
  #l = o(0);
  get shown() {
    return r(this.#l);
  }
  set shown(e2) {
    s(this.#l, e2, true);
  }
  #u = o(e(R));
  get auto() {
    return r(this.#u);
  }
  set auto(e2) {
    s(this.#u, e2, true);
  }
  #d = i(() => !!this.d && this.d.choices.length > 0 && !this.d.choices.some((e2) => e2.kind === `primary`));
  get svcOnly() {
    return r(this.#d);
  }
  set svcOnly(e2) {
    s(this.#d, e2);
  }
  #f = i(() => this.last && this.shown >= this.full.length);
  get said() {
    return r(this.#f);
  }
  set said(e2) {
    s(this.#f, e2);
  }
  #p = i(() => !!this.d && (!!this.d.origin || this.d.choices.some((e2) => e2.beckon)));
  get guidedChoice() {
    return r(this.#p);
  }
  set guidedChoice(e2) {
    s(this.#p, e2);
  }
  #m = i(() => !!this.d && this.d.choices.length > 0 && (this.svcOnly || this.said) && (!this.d.origin || E()));
  get choosing() {
    return r(this.#m);
  }
  set choosing(e2) {
    s(this.#m, e2);
  }
  #h = i(() => {
    let e2 = this.d;
    if (e2 && e2.choices.some((e3) => e3.kind === `primary`)) return f.find((t2) => B(D(t2.offer), e2.lines) || B(D(t2.complete), e2.lines)) ?? (e2.npc ? w(e2.npc).available.find((t2) => e2.choices.some((e3) => e3.label === g(`ui.story.acceptNamed`, { name: te.quest(t2.id) }))) : void 0);
  });
  get quest() {
    return r(this.#h);
  }
  set quest(e2) {
    s(this.#h, e2);
  }
  #g = i(() => this.quest ? F(this.quest, this.ctx.sect, v) : []);
  get rewards() {
    return r(this.#g);
  }
  set rewards(e2) {
    s(this.#g, e2);
  }
  #_ = i(() => this.quest ? u(this.quest, { realm: v.realm ?? 0, layer: v.layer ?? 1, tuVi: v.tuVi ?? 0, dq: v.dq, quests: v.quests }) : 0);
  get tv() {
    return r(this.#_);
  }
  set tv(e2) {
    s(this.#_, e2);
  }
  amount = (e2) => e2.count ?? (e2.icon === `lotus` && this.tv ? x(this.tv) : e2.icon === `two-coins` && this.quest?.rewards.linhThach ? x(this.quest.rewards.linhThach) : void 0);
  constructor() {
    a(() => {
      let e2 = b.mapTitle ? b.mapTitle.at + 2800 - Date.now() : 0;
      if (e2 <= 0) {
        this.hold = false;
        return;
      }
      this.hold = true;
      let t2 = setTimeout(() => this.hold = false, e2);
      return () => clearTimeout(t2);
    }), a(() => {
      if (this.full, this.hold) return;
      if (this.d?.origin && this.line?.who === `narrator`) {
        this.shown = this.full.length;
        return;
      }
      this.shown = 0;
      let e2 = Math.max(8, m.textSpeed), t2 = setInterval(() => {
        this.shown += 2, this.shown >= this.full.length && clearInterval(t2);
      }, 1e3 / e2 * 2);
      return () => clearInterval(t2);
    }), a(() => {
      R = this.auto;
    }), a(() => {
      let e2 = this.line;
      this.hold || n(() => this.tutSee(e2));
    }), a(() => {
      let e2 = this.d;
      if (!this.auto || !e2 || this.guidedChoice || this.hold || this.shown < this.full.length || this.last && e2.choices.length) return;
      let t2 = setTimeout(this.advance, 700 + this.full.length * 20);
      return () => clearTimeout(t2);
    });
  }
  tut = null;
  tutLine = null;
  tutSee(e2) {
    let t2 = e2 && re(e2);
    if (t2 !== this.tutLine) {
      if (this.tutLine = t2, this.tut && t2 === this.tut.end) {
        this.tut.read = true;
        return;
      }
      (!e2 || O(e2)) && (this.tut && T(this.tut, this.tut.read ? `complete` : `skip`), this.tut = e2 && ie(e2));
    }
  }
  advance = () => {
    let e2 = this.d;
    if (e2) {
      if (this.shown < this.full.length) {
        this.shown = this.full.length;
        return;
      }
      if (!this.last) {
        e2.index++;
        return;
      }
      e2.choices.length || (b.dialog = null);
    }
  };
  skip = () => {
    let e2 = this.d;
    if (e2 && !this.guidedChoice) {
      if (this.tut && !this.tut.read && (T(this.tut, `skip`), this.tut = null), !this.last) e2.index = e2.lines.length - 1;
      else if (this.shown >= this.full.length && !e2.choices.length) {
        b.dialog = null;
        return;
      }
      queueMicrotask(() => this.shown = this.full.length);
    }
  };
  choose = (e2, t2) => {
    (!this.d?.origin || !this.d.originBusy && E()) && (this.d?.origin || (b.dialog = null), e2(t2));
  };
  key = (e2) => {
    let t2 = this.d;
    if (!t2 || this.hold) return;
    let n2 = e2.target;
    if (n2 && (n2.tagName === `INPUT` || n2.tagName === `TEXTAREA` || n2.tagName === `SELECT` || n2.isContentEditable)) return;
    if (e2.key === ` ` || e2.key === `Enter`) {
      e2.preventDefault(), e2.stopPropagation(), this.said && t2.choices.length ? this.choosing && t2.choices.length === 1 && this.choose(t2.choices[0].run) : this.advance();
      return;
    }
    if (e2.key === `Escape`) {
      e2.stopPropagation(), b.dialog = null;
      return;
    }
    let r2 = Number(e2.key), i2 = t2.choices[r2 - 1];
    this.choosing && i2 && r2 >= 1 && r2 <= Math.min(9, t2.choices.length) && (e2.preventDefault(), e2.stopPropagation(), this.choose(i2.run));
  };
};
function Ye() {
  let e2, n2 = t(() => {
    e2 = new V();
  });
  return { m: e2, stop: n2 };
}
var H = 0.62, Xe = { thuSinh: `255,232,178`, thoSan: `160,226,160`, duocDong: `255,206,176`, coNhi: `160,178,255`, theGia: `214,176,255` }, Ze = class extends M {
  stageK = 1.5;
  pic;
  halo;
  dots;
  cur = ``;
  arrows = [];
  controls = [];
  mau;
  next;
  constructor(e2, t2) {
    super(e2, { dir: `col`, align: `center`, gap: 10 }), t2 && (this.stageK = t2.stageK), this.mau = !!t2;
    let n2 = t2?.arrow ?? (_.narrow ? 44 : 46), r2 = (t3) => {
      let r3 = new ke(e2, {}, t3, () => ne(t3 === `left` ? -1 : 1), { size: n2, tone: `cream`, glyph: `tri` });
      return this.controls.push(r3), r3;
    }, i2 = this.add(new M(e2, { dir: `row`, align: `center`, gap: t2?.gap ?? (_.narrow ? 24 : 28) }));
    this.arrows.push(i2.add(r2(`left`)));
    let a2 = i2.add(new M(e2, {}));
    this.halo = a2.add(new ve(e2, { abs: { x: 0, y: 0 } }, (e3, n3, r3, i3) => {
      e3.save(), e3.translate(r3 / 2, i3 * 0.5), e3.scale(1, i3 / r3);
      let a3 = e3.createRadialGradient(0, 0, 0, 0, 0, r3 * 0.5), o3 = t2 && this.cur ? Xe[this.cur] : `255,236,180`, s3 = t2?.glow ?? 0.42;
      a3.addColorStop(0, `rgba(${o3},${s3})`), a3.addColorStop(0.55, `rgba(${o3},${s3 * 0.4})`), a3.addColorStop(1, `rgba(${o3},0)`), e3.fillStyle = a3, e3.beginPath(), e3.arc(0, 0, r3 * 0.5, 0, Math.PI * 2), e3.fill(), e3.restore();
    })), this.halo.maxRasterK = 1, this.pic = a2.add(new ue(e2, { abs: { x: 0, y: 0 } })), L(a2), this.next = new Fe(e2, {}, Pe(r2(`right`), `origin`, () => !E()), true), this.arrows.push(i2.add(this.next));
    let o2 = _.narrow ? 17 : 16, s2 = this.add(new M(e2, { dir: `row`, gap: t2?.dotGap ?? 12, align: `center` }));
    this.dots = c.map((t3) => s2.add(new ve(e2, { w: o2, h: o2 }, (e3, n3, r3, i3) => {
      let a3 = t3 === this.cur, o3 = (a3 ? r3 / 2 : r3 * 0.38) - n3;
      e3.beginPath(), e3.arc(r3 / 2, i3 / 2, o3, 0, Math.PI * 2), e3.fillStyle = a3 ? A.gold400 : `rgba(255,255,255,0.85)`, e3.fill(), e3.lineWidth = n3, e3.strokeStyle = a3 ? A.gold700 : `rgba(10,14,30,0.35)`, e3.stroke();
    })));
  }
  size(e2) {
    let t2 = e2 * H, n2 = this.pic.parent, r2 = this.stageK;
    n2.lay.w = t2 * r2, n2.lay.h = e2, this.pic.lay.w = t2, this.pic.lay.h = e2, this.pic.lay.abs = { x: t2 * (r2 - 1) / 2, y: 0 }, this.halo.lay.w = t2 * 1.5, this.halo.lay.h = e2, this.halo.lay.abs = { x: t2 * (r2 - 1.5) / 2, y: 0 };
    for (let t3 of this.arrows) t3.lay.dy = this.mau ? e2 * 0.1 : 0;
  }
  beckon(e2) {
    let t2 = this.next.on;
    this.next.set(e2), e2 && !t2 && this.next.pulse();
  }
  setBusy(e2) {
    for (let t2 of this.controls) t2.state(!e2);
  }
  set(e2, t2) {
    let n2 = `origin/pick-${e2}${t2 ? `-nu` : ``}`;
    if (this.pic.src(`origin:${n2}`, p(n2)), e2 === this.cur) {
      this.halo.update(e2);
      return;
    }
    this.cur = e2, this.halo.update(e2);
    for (let t3 of this.dots) t3.update(e2);
  }
}, Qe = class extends M {
  plate;
  cur = ``;
  cell;
  constructor(e2, t2 = 0) {
    super(e2, { dir: `row`, justify: `center` }), this.cell = t2;
    let n2 = _.narrow;
    this.plate = this.add(t2 ? new M(e2, { dir: `row`, align: `center` }) : Ie(e2, { dir: `row`, align: `center`, gap: n2 ? 10 : 12, pad: n2 ? [8, 8] : [8, 10] }, `plate`)), L(this.plate);
  }
  set(e2) {
    if (e2 === this.cur) return;
    this.cur = e2;
    let t2 = this.root, n2 = l[e2], r2 = _.narrow;
    this.plate.clear();
    let i2 = this.cell, a2 = this.plate.add(new Me(t2, { gap: i2 ? Math.round(i2 * 0.2) : r2 ? 14 : 12 }, { items: n2.items, linhThach: n2.linhThach }, i2 || (r2 ? 88 : 72), { bound: false, exact: !!i2 }));
    i2 || P(a2.cells), t2.dirty();
  }
}, $e = we(0.2, 0.8, 0.2, 1), et = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--safe-bottom`)) || 0) / y();
function dialogueMobileFrame(root, width, height) {
  let unit = dialogueDensity() / root.k, style = getComputedStyle(document.documentElement), inset = (side) => (parseFloat(style.getPropertyValue(`--safe-${side}`)) || 0) * unit, left = inset(`left`) + 8 * unit, right = inset(`right`) + 8 * unit, top = inset(`top`) + 8 * unit, bottom = inset(`bottom`) + 8 * unit;
  return { unit, left, right, top, bottom, width: Math.max(1, width - left - right), height: Math.max(1, height - top - bottom), tap: 44 * unit };
}
function dialogueTouchButton(button, frame) {
  if (frame) button.lay.minH = Math.max(button.lay.minH ?? 0, frame.tap), button.lay.minW = Math.max(button.lay.minW ?? 0, frame.tap), button.tapMin = 44;
  return button;
}
function U(e2) {
  let { m: t2, stop: r2 } = Ye();
  ae.sectSwap = (t3) => {
    let n2 = e2.game.scene.getScene(`hudTop`) ?? e2;
    h(() => import("../shared/asks.js").then((e3) => e3.askSectSwap(n2, t3 ?? { x: n2.scale.width / 2, y: n2.scale.height / 2, w: 0, h: 0 })), []);
  };
  let i2 = _.narrow, a2 = _.short, o2 = _.touch, mobileDialogue = o2 && i2, s2 = i2 && !a2, c2 = new he(e2, { depth: 150, place: () => [0, 0] }), mobileFrame = mobileDialogue ? dialogueMobileFrame(c2, e2.scale.width / c2.k, e2.scale.height / c2.k) : null, mobileFont = (size, floor = 14) => mobileDialogue ? Math.max(size, floor * dialogueDensity()) : size, l2 = c2.top.add(new Le(c2, {})), u2 = c2.k, d2 = mobileFont(c2.fs(`lg`), 16), f2 = l2.add(new I(c2, { abs: { x: 0, y: 0 } }, Re(e2, `ui:dlg-veil`, 256, [[0, `rgba(10,14,30,0)`], [0.45, `rgba(10,14,30,0)`], [1, `rgba(10,14,30,0.55)`]]))), p2 = l2.add(new I(c2, { abs: { x: 0, y: 0 } }, `__WHITE`));
  p2.im.setTint(658974).setAlpha(0.55);
  for (let e3 of [f2, p2]) L(e3, () => t2.advance());
  let m2 = Re(e2, `ui:dlg-bar2`, 128, [[0, `rgba(255,252,243,0.95)`], [0.78, `rgba(255,252,243,0.95)`], [1, `rgba(255,252,243,0)`]], (e3, t3, n2) => {
    e3.fillStyle = `rgba(242,177,52,0.6)`, e3.fillRect(0, Math.round(n2 * 0.78) - 2, t3, 2);
  }), v2 = Re(e2, `ui:dlg-bar-navy`, 64, [[0, `rgba(24,31,84,0.97)`], [0.72, `rgba(24,31,84,0.97)`], [1, `rgba(24,31,84,0)`]], (e3, t3, n2) => {
    e3.fillStyle = `rgba(122,140,226,0.55)`, e3.fillRect(0, Math.round(n2 * 0.72) - 3, t3, 3);
  }), y2 = l2.add(new I(c2, { abs: { x: 0, y: 0 } }, m2)), b2 = l2.add(new I(c2, { abs: { x: 0, b: 0 } }, m2));
  b2.im.setFlipY(true);
  let x2 = [new Te(y2), new Te(b2)], npcScroll = mobileDialogue ? l2.add(new DialogueScroll(c2, { abs: { x: 0, b: 0 } }, { contain: true, gutter: false, max: () => mobileFrame.height, content: { dir: `col`, align: `stretch` } })) : null, S2 = (npcScroll?.content ?? l2).add(new He(c2, { ...mobileDialogue ? {} : { abs: { x: 0, b: 0 } }, dir: `col`, align: `stretch` })), C2 = S2.add(new He(c2, { dir: `col`, align: `center`, gap: mobileDialogue ? 8 * mobileFrame.unit : 0 }));
  L(C2);
  let w2 = C2.add(new I(c2, { abs: { x: 0, y: 0 } }, `__WHITE`)), re2 = C2.add(new I(c2, { abs: { x: 0, y: 23 }, h: 2.5 }, tt(e2)));
  C2.before = (t3, n2) => {
    w2.lay.w = t3, w2.lay.h = n2, w2.key = nt(e2, Math.max(4, Math.round(n2 * u2)), 24 / Math.max(1, n2), 1 / Math.max(1, n2)), w2.measure(), re2.lay.w = t3, re2.measure();
  };
  let T2 = C2.add(new He(c2, { dir: mobileDialogue ? `col` : `row`, align: mobileDialogue ? `stretch` : `start`, gap: i2 ? 8 : 16 })), D2 = a2 ? 190 : 360, ie2 = a2 ? 190 : 320, O2 = T2.add(new He(c2, s2 ? { abs: { x: 0, y: 0 }, w: 170, h: 0 } : { w: D2, h: 0, shrink: 0 })), k2 = null, se2 = 0;
  O2.before = (e3, t3) => {
    k2 && (k2.measure(), k2.lay.abs = { x: s2 ? (e3 - k2.mw) / 2 : Math.min((ie2 - k2.mw) / 2, D2 + 10 - k2.mw - Math.max(0, k2.dx)), y: (s2 ? t3 + 30 : se2 + 12) - k2.mh });
  };
  let ue2 = T2.add(new M(c2, { dir: `col`, pad: [4, 0, 0, 0], grow: 1, shrink: 1, align: `stretch` })), de2 = i2 ? 30 : 42, ve2 = i2 ? 34 : 48, we2 = 23 - (de2 + 4) - ve2 / 2, ke2 = ue2.add(new We(c2, { abs: { x: -6 - (s2 ? 0 : D2 - ie2), y: we2 } }, ``, { px: mobileFont(c2.fs(`xl`), 16), h: ve2, icon: i2 ? 18 : 26 })), P2 = _.short, Me2 = P2 ? d2 * 1.05 : d2, Ie2 = 1.5, F2 = ue2.add(new M(c2, { pad: [0, i2 ? 4 : 22, i2 ? 20 : 26, 0], minH: Me2 * Ie2 * (i2 ? 3 : 2) / u2 + (i2 ? 20 : 26), justify: `start` })), R2 = F2.add(new Ge(c2, {}, { px: Me2, weight: 800, color: A.ink900, lh: Ie2 })), z2 = F2.add(new M(c2, { abs: { r: 4, b: 0 }, dir: `row`, align: `center`, gap: 6 }));
  o2 || z2.add(Be(c2, `Space`)), z2.add(new j(c2, {}, { px: mobileFont(c2.fs(P2 ? `md` : `xs`), 12), weight: 600, italic: true, color: pe.sub }, g(o2 ? `ui.dialogue.tapNext` : `ui.dialogue.clickNext`)));
  let qe2 = z2.add(new j(c2, {}, { px: c2.fs(`lg`), weight: 900, color: `#e9a92a`, halo: `#a0701c`, stroke: 2, shadowY: 0 }, `▼`));
  F2.onTap(() => t2.advance());
  let B2 = T2.add(new M(c2, { dir: mobileDialogue ? `row` : `col`, gap: i2 ? 8 : 12, align: `stretch`, shrink: 0 })), V2 = { minW: i2 ? 100 : 160 }, H2 = P2 ? { skin: Ne, dims: { h: 38, minW: 100, pad: [0, 10] }, px: mobileFont(c2.fs(`lg`) * 1.05), iconSize: 20 } : mobileDialogue ? { px: mobileFont(c2.fs(`lg`)) } : {}, Xe2 = B2.add(new N(c2, V2, { variant: `line`, size: _.ctl, icon: `auto-repair`, text: g(`ui.dialogue.auto`), ...H2 }, () => {
    t2.auto = !t2.auto;
  }));
  Ke(c2, Xe2, `auto`), Ke(c2, B2.add(new N(c2, V2, { variant: `line`, size: _.ctl, icon: `plain-arrow`, arrow: `right`, text: g(`ui.dialogue.skip`), ...H2 }, () => t2.skip())), `skip`), T2.before = (e3, t3) => {
    se2 = t3, B2.lay.dy = mobileDialogue ? 0 : Math.max(0, (t3 - B2.mh) / 2 - (i2 ? 10 : 6));
  };
  for (let button of B2.kids) dialogueTouchButton(button, mobileFrame);
  let U2 = (mobileDialogue ? C2 : S2).add(new M(c2, { ...mobileDialogue ? {} : { abs: { r: 0, b: 0 } }, dir: `col`, gap: mobileDialogue ? 8 * mobileFrame.unit : o2 ? 4 : 8, align: i2 ? `stretch` : `end` })), W2 = 360;
  L(U2), S2.before = (e3, t3) => {
    mobileDialogue || (U2.lay.abs = { r: U2.lay.abs?.r ?? 16, b: t3 + (s2 ? 64 : 8) });
  };
  let narratorRoom = mobileFrame?.height, narratorScroll = mobileDialogue ? l2.add(new DialogueScroll(c2, { abs: { x: 0, b: 0 } }, { contain: true, gutter: false, max: () => narratorRoom, content: { dir: `col`, align: `stretch` } })) : null, G = (narratorScroll?.content ?? l2).add(new M(c2, { ...mobileDialogue ? {} : { abs: { x: 0, b: 0 } }, dir: `col`, align: `stretch`, gap: mobileDialogue ? 8 * mobileFrame.unit : 14 })), K = !a2, rt = i2 && !a2, it = (e3, t3 = e3) => {
    let n2 = i2 ? t3 : e3;
    return (rt ? n2 * le() / ee() : n2 * le() * c2.tz) * ce(n2);
  }, q = (e3, t3 = e3) => {
    let n2 = i2 ? t3 : e3;
    return rt ? Oe(n2, c2) / ee() : Oe(n2, c2);
  }, at = { stroke: [5, `#141b3c`], shadows: [[2, 0, `#141b3c`], [3, 6, `rgba(20,27,60,0.35)`]] }, ot = false, J = G.add(new Ze(c2, mobileDialogue ? { arrow: mobileFrame.tap, gap: 8 * mobileFrame.unit, dotGap: 12 * mobileFrame.unit, stageK: 1.23, glow: 0.85 } : K ? { arrow: q(51, 38), gap: q(22, 8), dotGap: q(18, 12), stageK: 1.23, glow: 0.85 } : void 0)), st = G.add(new j(c2, {}, { px: mobileFont(c2.fs(`sm`), 12), weight: 700, color: `#ffffff`, halo: A.navy900, stroke: 4, shadowY: 2 }, ``)), ct = G.add(new M(c2, { dir: `col`, align: `stretch`, gap: mobileDialogue ? 4 * mobileFrame.unit : 10, pad: i2 ? [4, 8] : [6, 20] }));
  for (let button of J.controls) dialogueTouchButton(button, mobileFrame);
  ct.add(new ze(c2, { pad: [2, i2 ? 40 : 160] }, true));
  let lt = ct.add(new Ge(c2, {}, { px: mobileFont(c2.fs(`xl`), 16), weight: 700, italic: true, color: `#ffffff`, align: `center`, lh: 1.6, ...Ve }));
  ct.add(new ze(c2, { pad: [2, i2 ? 40 : 160] }, true)), ct.onTap(() => t2.advance());
  let ut = G.add(new Ge(c2, {}, K ? { px: mobileFont(it(25.5, 15.2)), weight: 800, color: `#ffd24d`, align: `center`, lh: 1.35, ...at } : { px: mobileFont(c2.fs(`md`)), weight: 600, italic: true, color: `#ffe39a`, align: `center`, lh: 1.5, ...Ve })), dt = G.add(new Qe(c2, mobileDialogue ? 44 * mobileFrame.unit : K ? q(68, 53) : 0)), Y = G.add(new M(c2, { dir: `row`, justify: `center`, align: `center`, gap: 6 }));
  o2 || Y.add(Be(c2, `Space`)), Y.add(new j(c2, {}, { px: mobileFont(c2.fs(`sm`), 12), weight: 700, color: `#ffffff`, halo: A.navy900, stroke: 4, shadowY: 2 }, `${g(o2 ? `ui.dialogue.tapNext` : `ui.dialogue.clickNext`)} ▼`)), Y.onTap(() => t2.advance()), dialogueTouchButton(Y, mobileFrame);
  let X = G.add(new M(c2, { dir: `col`, gap: o2 ? 4 : 6, align: `center` }));
  L(X);
  let Z = l2.add(new M(c2, { abs: { r: 16, b: 0 }, dir: `row`, gap: 6 }));
  L(Z);
  let ft = Z.add(new N(c2, V2, { variant: `line`, size: _.ctl, icon: `auto-repair`, text: g(`ui.dialogue.auto`), ...H2 }, () => {
    t2.auto = !t2.auto;
  }));
  Z.add(new N(c2, V2, { variant: `line`, size: _.ctl, icon: `plain-arrow`, arrow: `right`, text: g(`ui.dialogue.skip`), ...H2 }, () => t2.skip()));
  for (let button of Z.kids) dialogueTouchButton(button, mobileFrame);
  l2.pre = (e3, t3) => {
    for (let n3 of [f2, p2]) n3.lay.w = e3, n3.lay.h = t3;
    Z.measure();
    if (mobileDialogue) {
      mobileFrame = dialogueMobileFrame(c2, e3, t3);
      let frame = mobileFrame, pad = 12 * frame.unit, textWidth = frame.width - 2 * pad, controlsHeight = Z.shown ? Z.mh + 8 * frame.unit : 0;
      npcScroll.lay.w = S2.lay.w = frame.width, npcScroll.lay.abs = { x: frame.left, b: frame.bottom }, C2.lay.pad = [de2, pad, 12 * frame.unit, pad], T2.lay.w = textWidth, ke2.lay.maxW = textWidth, W2 = textWidth, U2.lay.w = W2, R2.setWrap(Math.max(1, textWidth - 4));
      narratorRoom = Math.max(1, frame.height - controlsHeight), narratorScroll.lay.w = G.lay.w = frame.width, narratorScroll.lay.abs = { x: frame.left, b: frame.bottom + controlsHeight }, J.size(Math.min((a2 ? 90 : 180) * frame.unit, frame.height * (a2 ? 0.28 : 0.32))), ut.setWrap(frame.width - 16 * frame.unit), lt.setWrap(frame.width - 16 * frame.unit), Z.lay.abs = { r: frame.right, b: frame.bottom };
      for (let bar of [y2, b2]) bar.lay.w = e3, bar.lay.h = 12 * frame.unit;
      return;
    }
    let n2 = ot && K, r3 = Z.mh, o3 = n2 ? q(13, 9) : Math.max(t3 * (i2 ? 0.11 : 0.09), r3 + 20 + et());
    for (let t4 of [y2, b2]) t4.lay.w = e3, t4.lay.h = o3;
    S2.lay.w = e3;
    let c3 = ge(), l3 = i2 ? c3.edge + 16 : 0, u3 = i2 ? c3.edgeR + 16 : 0;
    C2.lay.pad = [de2, u3, 10 + et(), l3];
    let d3 = i2 ? e3 - l3 - u3 : Math.min(1360, e3 - 64);
    T2.lay.w = d3, W2 = i2 ? Math.min(320, e3 - l3 - u3) : Math.min(380, e3 - 32), i2 ? (U2.lay.maxW = W2, U2.lay.minW = Math.min(160, W2)) : U2.lay.w = W2, U2.lay.abs = { r: i2 ? u3 : Math.max(16, (e3 - d3) / 2), b: U2.lay.abs?.b ?? 0 }, B2.measure();
    let m3 = i2 ? 8 : 16, h2 = T2.lay.w - (!s2 && O2.shown ? (O2.lay.w ?? 0) + m3 : 0) - (B2.shown ? B2.mw + m3 : 0);
    R2.setWrap(h2 - (i2 ? 16 : 22));
    let g2 = i2 ? Math.min(720, e3 - 20) : Math.min(1100, e3 - 120);
    G.lay.w = g2, G.lay.abs = { x: (e3 - g2) / 2, b: n2 ? Math.min(q(95, 109), t3 * 0.13) : t3 * (J.shown ? a2 ? 0.1 : 0.16 : 0.36) }, J.size(n2 ? Math.min(q(349, 329), t3 * (i2 ? 0.39 : 0.43)) : Math.max(a2 ? 96 : 120, Math.min(360, t3 * (a2 ? 0.3 : 0.32)))), ut.setWrap(g2 - (i2 ? 16 : 40)), Z.lay.abs = { r: i2 ? u3 : Math.max(16, (e3 - d3) / 2), b: n2 ? q(52, 41) : et() + (o3 - et() - r3) / 2 }, lt.setWrap(g2 - (i2 ? 16 : 40));
  };
  let pt = (t3, n2) => t3.onTap(() => ye(e2, Se(t3), n2.label));
  function mt(e3) {
    let n2 = mobileFrame?.tap ?? (i2 ? 32 : 38), r3 = new fe(c2, { dir: `col`, align: `stretch`, gap: 6, pad: [8, 10, 10, 10] }, `pop-face`, xe);
    r3.add(new j(c2, {}, { px: mobileFont(c2.fs(`sm`), 12), weight: 800, color: pe.sub }, g(`ui.quest.rewards`)));
    let a3 = r3.add(new Ae(c2, {}, { width: () => e3 - 20, gap: 6, rowGap: 6, size: `fit` }));
    for (let e4 of t2.rewards) {
      let r4 = a3.add(new be(c2, {}, n2));
      r4.setIcon(e4.icon), e4.color?.startsWith(`#`) && (r4.tint = e4.color), r4.plate = je(e4.q), r4.count = String(t2.amount(e4) ?? ``), pt(r4, e4);
    }
    return r3;
  }
  let ht, mobileChoice;
  function gt(e3) {
    J.setBusy(e3), st.text = g(e3 ? `ui.kit.loading` : `ui.story.originChoose`), st.c.setAlpha(e3 || E() ? 1 : 0), ht?.set({ busy: e3 });
  }
  function _t(e3, t3, n2, r3 = false) {
    let i3 = vt(e3, t3, n2, r3);
    if (!e3.beckon) return i3;
    Pe(i3, `turnIn`);
    let a3 = new Fe(c2, {}, i3);
    return a3.set(true), a3.pulse(), a3;
  }
  function vt(e3, n2, r3, a3 = false) {
    let s3 = e3.kind === `primary`, l3 = s3 ? void 0 : Je(e3.label), d3 = i2 ? `md` : `lg`, f3 = n2 < 9 && !o2, p3 = a3 && s3, m3 = !i2 && !p3, h2 = p3 ? Math.min(i2 ? 333 : 345, r3) : m3 ? s3 ? Math.min(270, r3) : r3 : i2 ? Math.min(s3 ? 170 : 220, r3) : 0, g2 = p3 && K ? { dims: { h: q(61, 38), minW: Math.min(q(486, 319), r3), pad: [0, q(26, 14)] }, px: it(24, 15) } : P2 ? p3 ? { dims: { h: 56, minW: Math.min(333, r3), pad: [0, 26] }, px: c2.fs(`x2`) } : { iconSize: s3 ? 22 : void 0, dims: { h: s3 ? 42 : 40, pad: [0, 14], minW: Math.min(s3 ? 170 : 220, r3) }, px: c2.fs(`x2`) * (s3 ? 1 : 0.9) } : {}, _2 = new N(c2, h2 ? { minW: h2 } : {}, { variant: s3 ? `gold` : `line`, size: d3, icon: s3 && !p3 ? `plain-arrow` : l3, arrow: s3 && !p3 ? `right` : void 0, text: e3.label, ...g2, ...mobileDialogue ? { px: mobileFont(g2.px ?? c2.fs(d3)) } : {} }, () => t2.choose(e3.run, Se(_2)));
    p3 && (ht = _2), p3 && i2 && (_2.tapMin = 44), dialogueTouchButton(_2, mobileFrame), mobileDialogue && s3 && !mobileChoice && (mobileChoice = _2);
    let v3 = mobileFont(P2 ? c2.fs(`x2`) : c2.fs(d3)), y3 = P2 ? p3 ? 28 : 14 : d3 === `lg` ? 22 : i2 ? 11 : 14, ee2 = r3 - y3 * 2 - (l3 ? _2.icon.lay.w + 6 : 0) - (f3 ? m3 ? 40 : 22 : 0);
    if (Ce(e3.label, v3, 700) / u2 > ee2) {
      _2.label.shown = false;
      let t3 = _2.add(new _e(c2, { shrink: 1 }, { px: v3, weight: 700, color: s3 ? A.gold900 : A.ink900, align: `center` }, 1.3, 0, e3.label));
      t3.setWrap(ee2), t3.t.setAlign(`center`), delete _2.lay.h, _2.lay.minH = Math.max(De(c2, d3), mobileFrame?.tap ?? 0), _2.lay.pad = [(i2 ? 0 : 6) + 1, y3];
    }
    return f3 && _2.add(Be(c2, (t2.d?.choices.length ?? 0) === 1 ? `Space` : String(n2 + 1), p3 && K && !i2 ? it(15) : void 0)), _2;
  }
  function yt(e3) {
    U2.clear(), X.clear(), npcScroll?.toStart(), narratorScroll?.toStart(), ht = mobileChoice = void 0;
    let n2 = t2.d;
    if (!n2 || !t2.choosing) return;
    if (!e3) {
      i2 || (U2.lay.align = n2.choices.length + +!!t2.rewards.length > 1 ? `stretch` : `end`), t2.rewards.length && U2.add(mt(W2)), n2.choices.forEach((e4, t3) => U2.add(_t(e4, t3, W2)));
      return;
    }
    let r3 = G.lay.w ?? 720;
    t2.rewards.length && X.add(new M(c2, { dir: `row`, justify: `center` })).add(mt(Math.min(360, r3)));
    let a3 = !!n2.origin;
    if (o2) {
      let e4 = X.add(new M(c2, { dir: `col`, gap: 4, align: `stretch`, minW: Math.min(160, r3) }));
      n2.choices.forEach((t3, n3) => e4.add(_t(t3, n3, r3, a3)));
      return;
    }
    let s3 = X.add(new M(c2, { dir: `row`, gap: 6, justify: `center` }));
    n2.choices.forEach((e4, t3) => s3.add(_t(e4, t3, r3, a3)));
  }
  let bt = ``, xt = ``, St = false, Ct = false, wt = true, Tt = 1 / 0, Q = { band: false, bars: false, bust: false, more: false }, Et = [me(() => {
    let e3 = t2.d, r3 = !!(e3 && t2.line && !t2.hold), a3 = t2.who === `narrator`, o3 = r3 && !a3 && !mobileDialogue ? t2.figure ?? `` : ``, l3 = !(t2.svcOnly && (e3?.lines.length ?? 0) <= 1) && !t2.guidedChoice, u3 = `${r3}|${a3}|${t2.name}|${t2.who}|${t2.choosing}|${e3?.choices.map((e4) => `${e4.kind}:${e4.label}`).join(`¦`) ?? ``}|${t2.rewards.map((e4) => `${e4.icon}:${t2.amount(e4) ?? ``}`).join()}|${l3}|${a3 ? e3?.origin ?? `` : ``}`;
    n(() => {
      if (c2.shown = r3, o3 !== xt && (xt = o3, k2 &&= (O2.remove(k2), k2.destroy(), null), o3 && (k2 = O2.add(new Ue(c2, { abs: { x: 0, y: 0 } }, o3, i2 ? 330 : 540, 0.62, t2.who === `me`)), Q.bust = true), O2.shown = !!o3, ke2.lay.abs = { x: s2 && o3 ? 150 : -6, y: we2 }), u3 === bt) return;
      bt = u3, f2.shown = !a3, p2.shown = a3, y2.shown = b2.shown = a3, S2.shown = !a3, G.shown = a3, npcScroll && (npcScroll.shown = !a3), narratorScroll && (narratorScroll.shown = a3);
      let n2 = a3 && r3 ? e3?.origin : void 0;
      if (J.shown = ut.shown = dt.shown = st.shown = !!n2, n2 && (J.set(n2, t2.ctx.gender === `nu`), ut.text = te.originPerk(n2), ut.reveal(1 / 0), dt.set(n2), J.beckon(!E())), lt.restyle(n2 && K ? { px: mobileFont(it(19.5, 14.4), 16), italic: false, weight: 800, lh: 1.5, ...at } : { px: mobileFont(P2 ? c2.fs(`x2`) : c2.fs(n2 ? `lg` : `xl`), 16), italic: true, weight: 700, lh: 1.6, ...Ve }), !!n2 !== ot) {
        ot = !!n2, p2.im.setTint(n2 && K ? 1185855 : 658974).setAlpha(n2 && K ? 0.64 : 0.55);
        for (let e4 of [y2, b2]) e4.key = n2 && K ? v2 : m2;
      }
      ke2.shown = !!t2.name, ke2.set(t2.name, t2.who === `me` ? `person` : `chat-bubble`), B2.shown = l3, Z.shown = a3 && l3, Y.shown = !t2.choosing && (!n2 || !t2.last), c2.layout(true), yt(a3), n2 && gt(!!e3?.originBusy), r3 && !a3 && (!St || Ct) && (Q.band = true), r3 && a3 && (!St || !Ct) && (Q.bars = true), St = r3, Ct = a3;
    });
  }), me(() => {
    let e3 = !!t2.d?.originBusy;
    n(() => {
      ot && gt(e3);
    });
  }), me(() => {
    let e3 = t2.full, r3 = t2.shown, i3 = t2.choosing;
    n(() => {
      R2.text = e3, lt.text = e3, Tt = r3;
      let t3 = r3 >= e3.length;
      z2.shown = t3 && !i3, Y.c.setAlpha(+!!t3), z2.shown && !wt && (Q.more = true), wt = z2.shown;
    });
  }), me(() => {
    let e3 = t2.auto;
    n(() => {
      Xe2.set({ selected: e3 }), ft.set({ selected: e3 });
    });
  })];
  addEventListener(`keydown`, t2.key, { capture: true });
  let Dt = (e3) => {
    t2.d?.origin && t2.who === `narrator` && (e3.key === `ArrowLeft` || e3.key === `ArrowRight`) && (e3.preventDefault(), ne(e3.key === `ArrowLeft` ? -1 : 1));
  };
  addEventListener(`keydown`, Dt);
  let $ = null;
  return { root: c2, tick: () => {
    for (let e3 of x2) e3.tick();
    if (c2.shown) {
      if (mobileChoice && t2.choosing) (G.shown ? narratorScroll : npcScroll)?.reveal(mobileChoice), mobileChoice = void 0;
      if ((G.shown ? lt : R2).reveal(Tt), Q.band && (Q.band = false, Ee(C2, 0, 30, 300)), Q.bust && k2 && (Q.bust = false, Ee(k2, -16, 0, 350)), Q.bars) {
        Q.bars = false;
        let e3 = y2.lay.h ?? 0;
        x2[0].play(400, (t3) => ({ dy: -e3 * (1 - $e(t3)) })), x2[1].play(400, (t3) => ({ dy: e3 * (1 - $e(t3)) }));
      }
      if (Q.more && (Q.more = false, $?.remove(), $ = null, !oe())) {
        let t3 = qe2.t.y;
        $ = e2.tweens.add({ targets: qe2.t, y: t3 + 3 * u2, duration: 900, yoyo: true, repeat: 3, ease: `Sine.easeInOut` });
      }
    }
  }, destroy: () => {
    removeEventListener(`keydown`, t2.key, { capture: true }), removeEventListener(`keydown`, Dt);
    for (let e3 of Et) e3();
    r2(), $?.remove(), c2.destroy();
  } };
}
function tt(e2) {
  let t2 = `ui:dlg-gold`;
  if (!e2.textures.exists(t2)) {
    let n2 = e2.textures.createCanvas(t2, 256, 1), r2 = n2.context, i2 = r2.createLinearGradient(0, 0, 256, 0);
    i2.addColorStop(0, `rgba(226,182,78,0)`), i2.addColorStop(0.08, `#e2b64e`), i2.addColorStop(0.92, `#e2b64e`), i2.addColorStop(1, `rgba(226,182,78,0)`), r2.fillStyle = i2, r2.fillRect(0, 0, 256, 1), n2.refresh();
  }
  return t2;
}
function nt(e2, t2, n2, r2) {
  let i2 = de(A.gold100, 30, `#ffffff`), a2 = de(A.gold100, 55, `#ffffff`), o2 = (e3, t3) => `rgba(${parseInt(e3.slice(1, 3), 16)},${parseInt(e3.slice(3, 5), 16)},${parseInt(e3.slice(5, 7), 16)},${t3})`;
  return Re(e2, `ui:dlg-band2@${t2}`, t2, [[0, o2(i2, 0)], [Math.min(1, n2 * 0.7), o2(i2, 0.55)], [Math.min(1, n2), o2(i2, 0.97)], [1, o2(a2, 0.98)]], (e3, t3, n3) => {
    e3.fillStyle = `rgba(242,177,52,0.5)`, e3.fillRect(0, n3 - Math.max(1, Math.round(r2 * n3)), t3, Math.max(1, Math.round(r2 * n3)));
  });
}
var W = { id: `dialogue`, layer: `top`, make: U };
export { W as block, U as dialogue };
