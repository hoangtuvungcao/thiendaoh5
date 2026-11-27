// Thiên Kiếp Lục — src/game/windows/MailboxWindow.js
import "../core/rolldownRuntime.js";
import { $ as e, U as t } from "../core/client.js";
import { _ as n, h as r } from "../core/toastNoticeStore.js";
import { a as i, i as a } from "../data/tinhVuc.js";
import { n as o, o as s } from "../data/artIndex.js";
import { _ as c, t as l, v as u } from "../core/i18nTranslator.js";
import { d, u as f } from "../core/responsiveUiScaler.js";
import { d as p } from "../core/windowManagerStore.js";
import "../data/shared.js";
import { a as m } from "../core/indexClient.js";
import { o as h, ti as g, uo as _, xa as v } from "../network/net.js";
import { h as y } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as b } from "../engine/phaser.js";
import { F as x, L as S, Q as C, R as ee, U as w, dt as te, i as T, n as E, r as D, rt as O, tt as k } from "../ui/canvasFlexLayoutNode.js";
import { r as A } from "../ui/parts.js";
import { D as j, v as ne } from "../ui/layout.js";
import { M, N as re, S as ie } from "../ui/pop.js";
import { d as ae, r as N } from "../ui/scroll.js";
import { _ as oe, c as se, i as ce, m as le, o as ue, t as P, y as F } from "../ui/canvasButtonsAndInputs.js";
import { K as de, Q as I, dt as fe, it as pe, m as me, yt as he } from "../ui/window.js";
import { li as ge } from "../data/itemsAndEquipmentCatalog.js";
import { i as L } from "../data/reward.js";
import { n as _e } from "../ui/bar.js";
import { t as ve } from "../ui/card.js";
import { t as ye } from "../core/seal.js";
import { t as be } from "../shared/ctx.js";
import { t as xe } from "./CharacterEquipmentWindow.js";
b();
var R = (e2) => e2.subjectI18n ? r({ text: e2.subject, i18n: e2.subjectI18n }) : e2.subject, Se = (e2) => e2.bodyI18n ? r({ text: e2.body, i18n: e2.bodyI18n }) : e2.body;
function z(e2) {
  let t2 = e2.senderKey ?? e2.from;
  return t2 === `msg.sender.market` || t2 === `Thương Hội` ? { icon: `two-coins`, tone: `gold` } : t2 === `msg.sender.afk` || t2 === `Ủy Thác` ? { icon: `hourglass`, tone: `blue` } : t2 === `msg.sender.vault` || t2 === `Bí Cảnh Sứ` ? { icon: `castle`, tone: `blue` } : t2 === `msg.sender.war` || t2 === `Chiến Sứ` ? { icon: `crossed-swords`, tone: `blue` } : t2 === `msg.sender.arena` ? { icon: `sword-clash`, tone: `blue` } : t2 === `msg.sender.event` || t2 === `Hệ thống` ? { icon: `present`, tone: `gold` } : t2 === `msg.sender.tower` ? { icon: `pagoda`, tone: `blue` } : t2 === `msg.sender.admin` || t2 === `Quản trị` ? { icon: `wax-seal`, tone: `gold` } : t2 === `msg.sender.siege` || t2 === `Hộ Mạch Sứ Giả` ? { icon: `dia-mach`, tone: `blue` } : t2 === `msg.sender.thiDau` || t2 === `Chưởng Môn Sứ` ? { icon: `crossed-swords`, tone: `blue` } : { icon: `envelope`, tone: `blue` };
}
var B = (e2) => e2.items.length > 0 || e2.linhThach > 0 || (e2.khoa ?? 0) > 0 || (e2.ltThuong ?? 0) > 0 || (e2.tuVi ?? 0) > 0 || !!e2.buff, V = (e2) => B(e2) && !e2.claimed, H = (e2, t2 = m.sec) => Math.max(0, Math.ceil((e2 - t2) / 864e5)), Ce = (e2, t2 = m.sec) => H(e2.expires, t2) <= 2, U = (e2, t2) => (t2 === `gift` && e2.length > 12 ? e2.filter(V) : [...e2]).sort((a2, b2) => Number(V(b2)) - Number(V(a2)) || (b2.at ?? 0) - (a2.at ?? 0)), W = (e2) => e2.filter(V), G = (e2) => e2.filter((e3) => !V(e3)), we = (e2) => e2 >= 90, Te = class {
  del = new y();
  takeAll = new y();
  sweep = new y();
  leave;
  constructor(e2 = () => {
  }) {
    this.leave = e2;
  }
  claim(e2) {
    g(), h(`mailClaim`, { id: e2 });
  }
  remove(e2) {
    this.del.run(() => {
      h(`mailDelete`, { id: e2 }), this.leave();
    }, { until: () => !v.mail.list.some((t2) => t2.id === e2) });
  }
  clean() {
    let e2 = G(v.mail.list).map((e3) => e3.id);
    e2.length && this.sweep.run(() => {
      h(`mailDelete`, { id: e2[0], more: e2.slice(1) }), this.leave();
    }, { until: () => !v.mail.list.some((t2) => e2.includes(t2.id)) });
  }
  claimAll() {
    let e2 = W(v.mail.list).length;
    this.takeAll.run(() => {
      g(c(`ui.mail.claimAll`)), h(`mailClaimAll`, {});
    }, { until: () => W(v.mail.list).length !== e2 });
  }
  done() {
    this.del.done(), this.takeAll.done(), this.sweep.done();
  }
}, K = class extends D {
  fit;
  constructor(e2, t2, n2) {
    super(e2, t2), this.fit = n2;
  }
  intrinsic() {
    return this.fit(), super.intrinsic();
  }
};
function q(e2, t2, n2) {
  let r2 = n2 * t2 - e2.t.getTextMetrics().fontSize;
  Math.abs(e2.t.lineSpacing - r2) > 0.05 && e2.t.setLineSpacing(r2);
}
var J = (e2) => l(m.sec, e2), Y = () => u.dev === `phone`, X = (e2, t2) => S(e2, t2) ?? (Y() ? pe(t2, e2) / f() : t2), Z = (e2, t2) => ee(t2, e2) ?? (Y() ? t2 * w() / d() : u.short ? t2 * w() * e2.tz : t2 * e2.k) * x(t2), Ee = 14935532, De = /* @__PURE__ */ new WeakMap();
function Q(e2, t2, n2) {
  let r2 = `${e2.text}|${Math.round(n2)}|${t2}`, i2 = De.get(e2);
  if (i2 && i2[0] === r2) return i2[1];
  e2.setWrap(0);
  let a2 = re(e2, t2, n2 - 2, 0.8);
  return e2.t.width / e2.k > n2 && F(e2, n2), De.set(e2, [r2, a2]), a2;
}
var Oe = (e2) => e2.items.length + +!!e2.linhThach + +!!e2.khoa + +!!e2.ltThuong + +!!e2.tuVi;
function ke(e2, t2) {
  let n2 = { items: e2.items.slice(0, t2), linhThach: 0 }, r2 = t2 - (n2.items?.length ?? 0);
  return r2 > 0 && e2.khoa && (n2.khoa = e2.khoa, r2--), r2 > 0 && e2.ltThuong && (n2.ltThuong = e2.ltThuong, r2--), r2 > 0 && e2.tuVi && (n2.tuVi = e2.tuVi, r2--), r2 > 0 && e2.linhThach && (n2.linhThach = e2.linhThach, r2--), n2;
}
var Ae = (e2) => V(e2) ? `present` : e2.claimed ? `scroll-unfurled` : z(e2).icon, $ = { r: O.pill, fill: [[0, `#ffffff`], [1, C.sky100]], drop: [[1, 3, te(0.12)]] }, je = class extends D {
  constructor(e2, t2, n2, r2, i2, a2, o2 = 99) {
    super(e2, { dir: `row`, align: `center`, ...t2 });
    let s2 = Oe(n2), c2 = s2 > o2 ? o2 - 1 : s2, l2 = r2 * j(), u2 = this.add(new L(e2, { gap: i2 }, ke(n2, c2), r2, { exact: true, onclaim: a2 }));
    if (Y()) for (let e3 of u2.cells) e3.tapMin = 40;
    if (s2 > o2) {
      let t3 = this.add(new T(e2, { w: l2, h: l2, align: `center`, justify: `center`, dx: i2, shrink: 0 }, `mail-more-${l2 < 44 ? 1.5 : 2}`, { r: O.md, fill: [[0, `#ffffff`], [1, C.sky100]], border: [l2 < 44 ? 1.5 : 2, C.sky400] }));
      t3.add(new E(e2, {}, { px: Math.round(l2 * 0.36 * e2.k), weight: 800, color: C.gold800 }, `+${s2 - c2}`)), a2 && (t3.onTap(a2), Y() && (t3.tapMin = 40));
    }
  }
}, Me = class extends ve {
  id = 0;
  glyph;
  subj;
  meta;
  when;
  tag;
  tray;
  trayKey = ``;
  got;
  onClaim;
  lines = null;
  last = false;
  tint = null;
  sel = false;
  constructor(e2, t2, n2, r2) {
    super(e2, {}, { variant: Y() ? `hud` : `tile` }, () => n2(this.id)), this.onClaim = r2;
    let i2 = u.narrow, a2 = Y(), o2 = u.short, s2 = !i2 && !o2, l2 = a2 ? Math.round(X(e2, 31.4)) : s2 ? 50 : i2 ? 44 : 48, d2 = a2 ? Z(e2, 9.5) : s2 ? Z(e2, 12.5) : e2.fs(o2 ? `lg` : `md`), f2 = a2 ? Z(e2, 8.2) : s2 ? Z(e2, 11.7) : e2.fs(o2 ? `sm` : `xs`);
    if (a2) {
      this.lay.pad = [X(e2, 4), X(e2, 4), X(e2, 4), X(e2, 6)], this.lay.minH = X(e2, 40);
      let t3 = () => this.scene.add.rectangle(0, 0, 1, 1, Ee).setOrigin(0, 0);
      this.lines = [t3(), t3()];
      for (let e3 of this.lines) this.c.addAt(e3, 0);
      this.tint = this.scene.add.rectangle(0, 0, 1, 1, 16643026).setOrigin(0, 0).setVisible(false), this.c.addAt(this.tint, 0);
    } else s2 && (this.lay.pad = [10, 10, 10, 6], this.lay.minH = 71);
    let p2 = this.lay.pad ?? [0, 12, 0, 12], m2 = a2 ? X(e2, 8.5) : 10, h2 = this.body.add(new K(e2, { dir: `row`, gap: a2 ? X(e2, 8.5) : 10, align: `center`, pad: a2 ? [1, 2] : [2, 2] }, () => {
      this.tray.measure(), this.got.measure();
      let e3 = this.tray.shown ? this.tray.mw + m2 : this.got.shown ? this.got.mw + m2 : 0, n3 = t2() - (p2[1] ?? 12) - (p2[3] ?? 12) - 4 - l2 - m2 - e3;
      a2 ? q(this.subj, Q(this.subj, d2, n3), 1.25) : (F(this.subj, n3), q(this.subj, d2, 1.25)), this.meta.setWrap(n3), this.when.setWrap(n3);
    })), g2 = h2.add(new T(e2, { w: l2, h: l2, align: `center`, justify: `center`, shrink: 0 }, `mail-seal`, $));
    this.glyph = g2.add(new A(e2, Math.round(l2 * 0.7)));
    let _2 = h2.add(new D(e2, { dir: `col`, gap: a2 ? 1 : 2, grow: 1, shrink: 1, align: `stretch` }));
    this.subj = _2.add(new M(e2, {}, { px: d2, weight: 800, color: k.title }, 1.25, 2));
    let v2 = _2.add(new ge(e2, {}, 4, 2));
    this.meta = v2.add(new M(e2, { shrink: 1 }, { px: f2, weight: 500, color: k.sub }, 1.45, 2)), this.when = v2.add(new M(e2, { shrink: 1 }, { px: f2, weight: 500, color: k.sub }, 1.45, 2)), this.tag = v2.add(new oe(e2, { shrink: 0 }, { text: ``, tone: `danger`, icon: `hourglass` })), this.tray = h2.add(new D(e2, { dir: `row`, align: `center`, shrink: 0 })), this.got = h2.add(new E(e2, { shrink: 0, pad: [0, a2 ? 4 : 8, 0, 0] }, { px: a2 ? Z(e2, 9.5) : s2 ? Z(e2, 13.5) : e2.fs(`sm`), weight: 600, color: k.up, italic: !a2 }, c(`ui.welfare.got`)));
  }
  bind(e2, t2) {
    this.id = e2.id, this.glyph.name(Ae(e2)), this.glyph.img.setAlpha(e2.claimed ? 0.5 : 1), this.subj.text = R(e2), this.subj.style({ color: e2.claimed ? k.sub : k.title }), this.meta.text = `${n(e2)} ·`, this.when.text = J(e2.at);
    let r2 = V(e2), i2 = Ce(e2) && r2;
    this.tag.shown = i2, i2 && (this.tag.tx.text = c(`ui.mail.keepDays`, { n: H(e2.expires) }));
    let a2 = r2 ? `${e2.id}|${e2.items.length}|${e2.linhThach}|${e2.khoa ?? 0}|${e2.ltThuong ?? 0}|${e2.tuVi ?? 0}` : ``;
    if (a2 !== this.trayKey && (this.trayKey = a2, this.tray.clear(), r2)) {
      let t3 = Y(), n2 = u.short, r3 = t3 ? X(this.root, 27) : n2 ? 24 : 35, i3 = t3 ? X(this.root, 6) : n2 ? 3 : 5;
      this.tray.add(new je(this.root, {}, e2, r3 / j(), i3, () => this.onClaim(e2.id), n2 ? 2 : 3));
    }
    return this.tray.shown = r2, this.got.shown = e2.claimed && B(e2), this.set({ selected: t2 }), this.sel = t2, this.tint?.setVisible(t2), this;
  }
  arrange(e2, t2, n2, r2) {
    if (super.arrange(e2, t2, n2, r2), !this.lines) return;
    let i2 = this.k, a2 = Math.max(1, Math.round(i2)), o2 = Math.round(n2 * i2);
    this.tint?.setSize(o2, Math.round(r2 * i2)).setVisible(this.sel), this.lines[0].setSize(o2, a2).setPosition(0, 0), this.lines[1].setSize(o2, a2).setPosition(0, Math.round(r2 * i2) - a2).setVisible(this.last);
  }
}, Ne = class extends K {
  paper;
  stamp = null;
  subj;
  from;
  when;
  keep;
  get titleNode() {
    return this.subj;
  }
  letter;
  letterBox;
  sign;
  att;
  rewards;
  side;
  cellsN = 0;
  banner = null;
  cell;
  gap;
  seal;
  key = ``;
  narrow = u.narrow;
  onClaim;
  mob;
  colW = 0;
  sPx = 0;
  pad = [0, 0, 0, 0];
  constructor(e2, t2, n2 = false, r2 = () => {
  }) {
    let i2 = u.narrow, a2 = n2 && i2 && !u.short, l2 = !n2 && !u.short, d2 = l2 ? [9, 11, 10, 11] : a2 ? [X(e2, 12), X(e2, 15), X(e2, 10), X(e2, 15)] : i2 ? [12, 12, 14, 12] : [16, 20, 18, 20], f2 = l2 ? Z(e2, 23) : a2 ? Z(e2, 12) : e2.fs(u.short ? `lg` : `xl`), p2 = l2 ? Z(e2, 15.5) : a2 ? Z(e2, 10.5) : e2.fs(`md`), m2 = l2 ? 41 : i2 ? 34 : 44;
    super(e2, { dir: `col`, align: `stretch`, gap: l2 ? 7 : a2 ? X(e2, 4) : i2 ? 6 : 8, pad: d2 }, () => {
      let e3 = t2() - d2[1] - d2[3];
      a2 ? q(this.subj, Q(this.subj, f2, this.colW || e3), 1.2) : (F(this.subj, e3), q(this.subj, f2, 1.2)), this.letter.setWrap(e3), q(this.letter, p2, l2 ? 1.55 : 1.45);
    }), this.onClaim = r2, this.cell = l2 ? 60 : a2 ? X(e2, 47) : 0, this.gap = l2 ? 11 : a2 ? X(e2, 12.6) : i2 ? 8 : 12, this.paper = this.add(new ie(e2, { abs: { x: 0, y: 0 } }, (e3, t3, r3, i3) => {
      n2 && (e3.fillStyle = C.gold100, e3.beginPath(), e3.roundRect(0, 0, r3, i3, O.md * t3), e3.fill());
    }, 12)), this.mob = a2, this.pad = d2, this.sPx = f2, l2 && (this.banner = new be(e2, { h: 114, dir: `col` })).back(new me(e2, {}, { url: s(`art/win-mail`) ? o(`art/win-mail`) : ``, r: 10, focus: [0.5, 0.5] })), this.subj = this.add(new M(e2, {}, { px: f2, weight: 800, color: k.title }, 1.2));
    let h2 = this.add(new D(e2, { dir: `row`, gap: a2 ? X(e2, 10) : 10, align: `center` }));
    if (!a2) {
      let t3 = h2.add(new T(e2, { w: m2, h: m2, align: `center`, justify: `center`, shrink: 0 }, `mail-seal`, $));
      this.stamp = t3.add(new A(e2, Math.round(m2 * 0.7)));
    }
    let g2 = h2.add(new D(e2, { dir: a2 ? `row` : `col`, gap: a2 ? 3 : 1, shrink: 1, align: a2 ? `center` : `stretch`, ...a2 ? {} : { grow: 1 } }));
    this.from = g2.add(new E(e2, { shrink: 1 }, { px: l2 ? Z(e2, 15) : a2 ? Z(e2, 9.2) : e2.fs(`sm`), weight: a2 ? 600 : 800, color: a2 ? k.sub : k.title })), this.when = g2.add(new E(e2, {}, { px: l2 ? Z(e2, 13) : a2 ? Z(e2, 9.2) : e2.fs(`xs`), weight: 500, color: k.sub })), this.keep = fe(e2, `live`, a2 ? { fs: `sm`, icon: 18 } : {}), h2.add(this.keep.seal), this.letterBox = this.add(new D(e2, { dir: `col`, align: `stretch`, pad: [a2 ? 0 : 2, 0, 0, 0] })), this.letter = this.letterBox.add(new M(e2, {}, { px: p2, weight: 500, color: k.title }, 1.55));
    let _2 = this.add(new D(e2, { dir: `row`, justify: a2 ? `start` : `end` }));
    this.sign = _2.add(new M(e2, {}, { px: l2 ? Z(e2, 15) : a2 ? Z(e2, 10) : e2.fs(`md`), weight: 700, italic: true, color: C.gold800 })), this.att = this.add(new D(e2, { dir: `col`, align: `stretch`, gap: l2 ? 10 : a2 ? X(e2, 8) : i2 ? 6 : 10, pad: [l2 ? 2 : 4, 0, 0, l2 ? 20 : 0] })), a2 ? I(this.att, c(`ui.mail.attach`), void 0, { px: Z(e2, 10), pip: X(e2, 8) }) : l2 ? I(this.att, c(`ui.mail.attach`), void 0, { px: Z(e2, 15), pip: 12 }) : I(this.att, c(`ui.mail.attach`));
    let v2 = this.att.add(new D(e2, { dir: `row`, align: `center`, gap: 8, pad: [0, 0, 0, l2 ? 6 : a2 ? X(e2, 8) : 0] }));
    this.rewards = v2.add(new D(e2, { dir: `col`, align: `start`, gap: 4, grow: 1, shrink: 1 })), this.side = v2.add(new D(e2, { dir: `row`, align: `center`, shrink: 0 })), this.seal = this.add(new ye(e2, { abs: { r: 14, b: 12 } }, c(`ui.welfare.got`).split(` `), 56));
  }
  set(e2) {
    this.stamp?.name(z(e2).icon), this.subj.text = R(e2), this.from.text = n(e2), this.when.text = this.mob ? `· ${J(e2.at)}` : J(e2.at), this.keep.text.text = c(`ui.mail.keepDays`, { n: H(e2.expires) });
    let t2 = Se(e2);
    this.letterBox.shown = !!t2, this.letter.text = t2, this.sign.text = `— ${n(e2)}`;
    let r2 = B(e2), o2 = `${e2.id}|${e2.claimed}|${e2.items.length}|${e2.linhThach}|${e2.khoa ?? 0}|${e2.ltThuong ?? 0}|${e2.tuVi ?? 0}|${!!e2.buff}`;
    if (this.att.shown = r2, this.rewards.c.setAlpha(e2.claimed ? 0.6 : 1), r2 && o2 !== this.key) {
      this.key = o2, this.rewards.clear();
      let t3 = e2.id, n2 = V(e2) ? () => this.onClaim(t3) : void 0, r3 = this.cell ? this.cell / j() : this.narrow ? 54 : 72, s2 = this.rewards.add(new je(this.root, {}, e2, r3, this.gap, n2));
      this.cellsN = s2.kids.filter((e3) => e3 instanceof L).reduce((e3, t4) => e3 + t4.cells.length, 0), e2.buff?.tinhVuc && this.rewards.add(new M(this.root, {}, { px: this.root.fs(`xs`), weight: 700, color: C.purple600 }, 1.45, 0, c(`ui.tv.mailBuff`, { pct: Math.round(i * 100), h: Math.round(a / 36e5) })));
    }
    return this.seal.shown = e2.claimed && r2, this;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = Math.round(n2 - this.pad[1] - this.pad[3]);
    this.mob && n2 > 0 && i2 !== this.colW && (this.colW = i2, q(this.subj, Q(this.subj, this.sPx, i2), 1.2), this.root.dirty()), this.paper.lay.w = n2, this.paper.lay.h = r2, this.paper.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function Pe(e2) {
  let t2 = !Y() && !u.short, n2 = Y(), r2 = new D(e2, { dir: `row`, gap: t2 ? 6 : 4, align: `center`, ...t2 ? { pad: [4, 0, 0, 25] } : n2 ? { pad: [0, 0, X(e2, 4), X(e2, 15)] } : {} });
  r2.add(new A(e2, t2 ? 18 : ne(14), `knapsack`)), r2.add(new M(e2, { shrink: 1 }, { px: t2 ? Z(e2, 14) : n2 ? Z(e2, 9.2) : e2.fs(`xs`), weight: 500, color: k.body }, 1.45, 0, c(`ui.mail.needSpace`)));
  let i2 = r2.add(new se(e2, {}, c(`ui.win.mail`), [[`knapsack`, c(`ui.mail.claimNote`)]]));
  return n2 && (i2.tapMin = 40), r2;
}
function Fe() {
  return e({ view: `all`, sel: null, open: false });
}
var Ie = { id: `mail`, title: () => c(`ui.win.mail`), icon: `envelope`, width: 920, get art() {
  return u.narrow && !u.short ? `art/win-mail` : void 0;
}, make: Le };
function Le(e2) {
  let n2 = e2.root, r2 = Fe();
  e2.onBack(() => !u.narrow || u.short || !r2.open || !v.mail.loaded || !U(v.mail.list, r2.view).length ? false : (r2.open = false, true));
  let i2 = new Te(() => {
    r2.open = false;
  });
  e2.onDispose(() => i2.done()), e2.onOpen(() => h(`mailList`, {}));
  let a2 = u.dev === `phone`, o2 = e2.body.content.add(a2 ? new D(n2, { dir: `col`, align: `stretch` }) : new xe(n2, { dir: `col`, align: `stretch` }, (t2) => v.mail.loaded && v.mail.list.length ? u.short ? e2.bodyMax(o2) : Math.min(e2.bodyMax(o2), t2) : t2)), s2 = ``, l2 = null;
  e2.watch(() => {
    let a3 = v.mail.loaded ? v.mail.list.length ? `list` : `empty:${_(`market`)}` : `load`;
    a3 !== s2 && t(() => {
      if (s2 = a3, o2.clear(), l2?.drop(), l2 = null, a3 === `load`) o2.add(new le(n2, {}, { rows: 4, avatar: true, retry: () => h(`mailList`, {}) }));
      else if (a3 === `list`) l2 = new Re(e2, o2, r2, i2);
      else {
        let e3 = o2.add(new ue(n2, {}, { glyph: `envelope`, title: c(`ui.mail.empty`), hint: c(`ui.mail.emptyHint`) })), t2 = _(`market`);
        e3.act.add(new P(n2, {}, { size: u.ctl, variant: `line`, icon: t2 ? `two-coins` : `present`, text: c(t2 ? `ui.win.market` : `ui.win.welfare`) }, () => p(t2 ? `market` : `welfare`, true)));
      }
    }), l2?.sync();
  });
}
var Re = class {
  w;
  st;
  acts;
  oneCol = u.dev === `phone` && !u.short;
  grid;
  nav;
  navSc = null;
  pills;
  pillsKey = ``;
  rows = /* @__PURE__ */ new Map();
  empty;
  article;
  articleSc = null;
  letter;
  note;
  foot;
  navW;
  inlineOrigin = null;
  constructor(e2, t2, n2, r2) {
    this.w = e2, this.st = n2, this.acts = r2;
    let i2 = e2.root, a2 = u.narrow, o2 = u.short, s2 = this.oneCol;
    this.navW = o2 ? 300 : 358;
    let l2 = !s2 && !o2, d2 = l2 ? 12 : a2 ? 10 : 16;
    this.grid = t2.add(new D(i2, { dir: s2 ? `col` : `row`, align: `stretch`, gap: d2, grow: 1, shrink: 1 }));
    let f2 = { dir: `col`, align: `stretch`, gap: s2 ? 0 : l2 ? 10 : a2 ? 6 : 8 };
    s2 ? this.nav = this.grid.add(new D(i2, f2)) : (this.navSc = this.grid.add(new N(i2, { w: this.navW, grow: 0, shrink: 0 }, { content: { ...f2, pad: l2 ? [2, 2, 6, 2] : [2, 4, 6, 2] }, gutter: !l2 })), this.nav = this.navSc.content), this.pills = this.nav.add(new D(i2, { dir: `col`, align: `stretch`, pad: [0, 0, s2 ? X(i2, 5) : 2, 0] })), this.empty = this.nav.add(new ue(i2, {}, { glyph: `envelope`, title: c(`ui.mail.giftCount`, { n: 0 }) })), this.empty.act.add(new P(i2, {}, { size: u.ctl, variant: `line`, text: c(`ui.kind.all`) }, () => {
      n2.view = `all`;
    })), s2 ? this.article = this.nav.add(new D(i2, { dir: `col`, align: `stretch`, gap: 6 })) : (this.articleSc = this.grid.add(new N(i2, { grow: 1, shrink: 1, w: 0 }, { content: { dir: `col`, align: `stretch`, gap: l2 ? 0 : 6, pad: l2 ? [0, 0, 6, 0] : [2, 6, 6, 2] }, gutter: !l2 })), this.article = this.articleSc.content);
    let p2 = new Ne(i2, () => s2 ? e2.inner() : e2.inner() - this.navW - d2 - (l2 ? 0 : 8), s2, (e3) => this.claimOne(e3));
    p2.banner && this.article.add(p2.banner), this.letter = this.article.add(p2), this.note = (s2 ? this.letter : this.article).add(Pe(i2));
    let m2 = e2.foot.add(new D(i2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), h2 = m2.add(new D(i2, { dir: `row`, align: `center`, gap: 6 })), g2 = h2.add(new D(i2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), _2 = a2 && !o2, v2 = g2.add(new M(i2, {}, { px: l2 ? Z(i2, 13.5) : s2 ? Z(i2, 10.5) : i2.fs(`sm`), weight: 800, color: k.title }, 1.25)), y2 = g2.add(new _e(i2, l2 || s2 ? {} : { w: a2 ? 120 : 190 }, `tv`, a2 ? 6 : 8)), b2 = m2.add(new he(i2, {}, { px: i2.fs(`xs`), weight: 500, color: k.warn }, ``, 1.25)), x2 = h2.add(new ce(i2, {}, { size: u.ctl, variant: `line`, icon: `broom`, ..._2 ? { round: true } : { text: c(`ui.mail.clean`) }, tip: c(`ui.mail.cleanTip`), confirm: ``, ...l2 ? { dims: { h: 37.5, minW: 161 } } : {} }, () => r2.clean())), S2 = (s2 ? this.letter : h2).add(new D(i2, s2 ? { dir: `row`, justify: `end` } : { dir: `row` })), C2 = h2.add(new P(i2, {}, { size: u.ctl, variant: `gold`, icon: `present`, text: c(`ui.mail.claimAll`), dot: true, ...l2 ? { dims: { h: 37.5, minW: 164 } } : {} }, () => r2.claimAll()));
    s2 && (x2.tapMin = 40, C2.tapMin = 40), this.foot = { box: m2, n: v2, bar: y2, sub: b2, clean: x2, act: S2, actKey: ``, all: C2 };
  }
  listW = () => this.oneCol ? this.w.inner() : this.navW - (u.short ? 14 : 4);
  sync() {
    let e2 = this.st, t2 = v.mail.list, n2 = this.oneCol, r2 = this.w.root, i2 = U(t2, e2.view), a2 = i2.find((t3) => t3.id === e2.sel) ?? i2[0] ?? null, o2 = n2 ? e2.open && !!a2 : !!a2, s2 = W(t2), l2 = G(t2), d2 = `${t2.length}|${s2.length}|${e2.view}`;
    if (d2 !== this.pillsKey) {
      this.pillsKey = d2, this.pills.clear();
      let i3 = u.short;
      this.pills.add(new de(r2, i3 ? { w: this.listW() } : {}, [[`all`, `${c(`ui.kind.all`)} ${t2.length}`, i3 ? void 0 : `envelope`], [`gift`, `${c(`ui.welfare.hasGift`)} ${s2.length}`, i3 ? void 0 : `present`]], e2.view, (t3) => {
        n2 && (e2.open = false), e2.view = t3;
      }, { size: i3 ? `sm` : u.dev === `tablet` ? `md` : `lg`, wrap: i3, ...this.oneCol ? { fit: { px: Z(r2, 9.5), h: X(r2, 24.5), w: X(r2, 129.6) } } : !u.narrow && !i3 && u.dev !== `tablet` ? { fit: { px: Z(r2, 13), h: 36, w: 106 } } : {} }));
    }
    this.empty.shown = i2.length === 0, this.navSc?.keyed(e2.view);
    let f2 = /* @__PURE__ */ new Set(), p2 = 2;
    i2.forEach((e3, t3) => {
      f2.add(e3.id);
      let s3 = this.rows.get(e3.id);
      s3 || (s3 = new Me(r2, this.listW, (e4) => this.openLetter(e4), (e4) => this.claimOne(e4)), this.rows.set(e3.id, s3)), this.place(s3, p2++), s3.last = t3 === i2.length - 1, s3.bind(e3, o2 && a2?.id === e3.id), n2 && o2 && a2?.id === e3.id && this.place(this.article, p2++);
    });
    for (let [e3, t3] of this.rows) f2.has(e3) || (this.rows.delete(e3), this.nav.remove(t3));
    this.article.shown = o2, this.articleSc && (this.articleSc.shown = !!a2, this.articleSc.keyed(a2?.id)), a2 && (this.letter.set(a2), this.note.shown = V(a2)), n2 ? (this.w.body.keyed(e2.view), !o2 && this.inlineOrigin && (this.inlineOrigin.view === e2.view && this.w.body.restore(this.inlineOrigin.pos), this.inlineOrigin = null)) : this.w.body.keyed(`${e2.view}:${a2?.id}`), this.syncFoot(t2, o2 ? a2 : null, s2.length, l2.length);
  }
  openLetter(e2) {
    let { st: t2, w: n2 } = this;
    if (this.oneCol && t2.open && t2.sel === e2) {
      t2.open = false;
      return;
    }
    t2.sel = e2, t2.open = true, this.oneCol && (this.inlineOrigin = { pos: n2.body.pos, view: t2.view }, n2.scene.events.once(`postupdate`, () => {
      let r2 = this.letter.titleNode;
      r2.c.active && t2.open && t2.sel === e2 && ae(r2).h < r2.h * r2.k - 1 && n2.body.reveal(r2, true, true);
    }));
  }
  place(e2, t2) {
    let n2 = this.nav.kids;
    e2.parent !== this.nav && this.nav.add(e2);
    let r2 = n2.indexOf(e2), i2 = Math.min(t2, n2.length - 1);
    r2 !== i2 && (n2.splice(r2, 1), n2.splice(i2, 0, e2), this.w.root.dirty());
  }
  syncFoot(e2, t2, n2, r2) {
    let i2 = this.foot, a2 = we(e2.length);
    i2.n.text = c(`ui.mail.count`, { n: e2.length, max: 100 }), i2.n.style({ color: a2 ? k.warn : k.title }), i2.bar.value = e2.length / 100, i2.sub.shown = a2, i2.sub.text = a2 ? c(`ui.mail.nearFull`) : ``, i2.clean.shown = r2 > 1, i2.clean.confirm = c(`ui.mail.cleanSure`, { n: r2 }), i2.clean.set({ busy: this.acts.sweep.on });
    let o2 = !t2 || V(t2) ? `` : `d${t2.id}`;
    if (o2 !== i2.actKey && (i2.actKey = o2, i2.act.clear(), o2)) {
      let e3 = t2.id;
      i2.act.add(new P(this.w.root, {}, { size: u.ctl, variant: `line`, icon: `trash-can`, tip: c(`ui.mail.delete`) }, () => this.acts.remove(e3)));
    }
    let s2 = i2.act.kids[0];
    s2 instanceof P && s2.set({ busy: this.acts.del.on }), i2.act.shown = !!s2, i2.all.shown = n2 > 0, i2.all.set({ busy: this.acts.takeAll.on, text: `${c(`ui.mail.claimAll`)} (${n2})` }), this.oneCol && (i2.all.lay.h = X(this.w.root, 30), i2.clean.lay.w = i2.clean.lay.h = X(this.w.root, 30));
  }
  claiming = /* @__PURE__ */ new Map();
  claimOne(e2) {
    let t2 = Date.now();
    (this.claiming.get(e2) ?? 0) > t2 || !v.mail.list.some((t3) => t3.id === e2 && V(t3)) || (this.claiming.set(e2, t2 + 2500), this.acts.claim(e2));
  }
  drop() {
    this.w.foot.remove(this.foot.box), this.navSc ? this.w.body.unpin(this.navSc) : this.w.body.unpin(this.nav);
  }
};
export { Ie as win };
