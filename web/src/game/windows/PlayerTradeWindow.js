// Thiên Kiếp Lục — src/game/windows/PlayerTradeWindow.js
import { Qs as e } from "../data/maps.js";
import { Wc as t } from "../data/tinhVuc.js";
import { n } from "../core/trade.js";
import { n as r, r as i } from "../data/artIndex.js";
import { _ as a, d as o, v as s } from "../core/i18nTranslator.js";
import { r as c } from "../core/gameSessionStore.js";
import { u as l } from "../core/responsiveUiScaler.js";
import { d as u } from "../core/windowManagerStore.js";
import { at as d } from "../hud/BossDamageRankingHud.js";
import { t as f } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as p } from "../core/indexClient.js";
import { _ as m, o as h, qo as g, v as _ } from "../network/net.js";
import { d as v, f as y, h as b, m as x } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { L as S, P as C, Q as w, R as T, U as E, dt as D, i as O, n as k, r as A, rt as j, tt as M } from "../ui/canvasFlexLayoutNode.js";
import { r as ee } from "../ui/parts.js";
import { D as N } from "../ui/layout.js";
import { M as P, S as F, _ as te, c as I, y as L } from "../ui/pop.js";
import { a as R } from "../ui/scroll.js";
import { O as z, T as B, t as V } from "../ui/canvasButtonsAndInputs.js";
import { Jt as H, Qt as U, d as W, it as G, zt as ne } from "../ui/window.js";
import { hi as re, t as K, xi as ie } from "../data/itemsAndEquipmentCatalog.js";
import { t as ae } from "../core/art.js";
import { t as oe } from "../data/money.js";
import { a as se } from "../data/reward.js";
import { l as ce } from "../engine/char.js";
import { l as le } from "../core/playerActs.js";
import { r as q } from "../shared/stage.v3.js";
var ue = { id: `trade`, title: () => a(`ui.win.trade`), icon: `swap-bag`, width: 920, bleed: true, close: () => {
  _.state && h(`tradeCancel`, {}), m(null);
}, sig: () => _.state?.theirs.name ?? ``, make: ye }, J = (e2, t2) => t2 * E() * e2.tz * C(t2), Y = () => s.dev === `phone`, X = (e2, t2) => T(t2, e2) ?? J(e2, Y() ? t2 / (l() * 0.9) : t2 * e2.k / E()), Z = (e2, t2) => S(e2, t2) ?? (Y() ? G(t2 / l(), e2) : t2), Q = (e2, t2, n2) => Z(e2, Y() ? n2 : t2), $ = (e2, t2, n2) => X(e2, Y() ? n2 : t2);
function de(e2) {
  let t2 = e2.root, n2 = e2.inner(), r2 = N(), i2 = Y();
  if (i2) {
    let e3 = Z(t2, 17), a3 = Z(t2, 6.5);
    return { stacked: i2, cell: Math.min(Z(t2, 55), (n2 - 2 * e3 - 3 * a3) / 4) / r2, gap: a3, vgap: a3, pad: e3, sideW: n2 - 2 * e3, centerW: 0, bandH: Z(t2, 166) };
  }
  let a2 = s.short, o2 = s.dev === `tablet`, c2 = a2 ? 48 : 90, l2 = a2 ? 6 : 9, u2 = Math.floor((n2 - 28 - c2) / 2);
  return { stacked: i2, cell: Math.min(a2 ? 52 : o2 ? 64 : 77, Math.floor((u2 - 3 * l2) / 4 / r2)), gap: l2, vgap: l2, pad: 14, sideW: u2, centerW: c2, bandH: a2 ? 150 : o2 ? 210 : s.mid ? 236 : 274 };
}
function fe(e2, t2) {
  if (e2 === `mine`) return y();
  let n2 = le(t2.name);
  return n2 ? x(n2) : t2.sect ? x({ sect: t2.sect, gender: t2.gender, realm: t2.realm, layer: t2.layer, outfit: t2.outfit }) : null;
}
var pe = (e2, t2, n2) => (r2, i2, a2) => {
  if (r2.save(), r2.globalCompositeOperation = `destination-in`, t2 > e2) {
    let n3 = r2.createLinearGradient(i2 * e2, 0, i2 * t2, 0);
    n3.addColorStop(0, `#000`), n3.addColorStop(1, `rgba(0,0,0,0)`), r2.fillStyle = n3, r2.fillRect(0, 0, i2, a2);
  }
  if (n2) {
    let e3 = r2.createLinearGradient(0, a2 * (1 - n2), 0, a2);
    e3.addColorStop(0, `#000`), e3.addColorStop(1, `rgba(0,0,0,0.25)`), r2.fillStyle = e3, r2.fillRect(0, 0, i2, a2);
  }
  r2.restore();
}, me = class extends F {
  constructor(e2, t2) {
    super(e2, { w: t2, h: t2, shrink: 0 }, (e3, t3, n2, r2) => {
      let i2 = n2 / 2, a2 = r2 / 2, o2 = Math.min(n2, r2) / 2, s2 = o2 * 0.66, c2 = o2 * 0.34, l2 = (n3, r3, o3, l3, u2) => {
        let d2 = e3.createLinearGradient(0, a2 - s2 - c2, 0, a2 + s2 + c2);
        d2.addColorStop(0, o3), d2.addColorStop(1, l3);
        let f2 = i2 + s2 * Math.cos(r3), p2 = a2 + s2 * Math.sin(r3), m2 = -Math.sin(r3), h2 = Math.cos(r3), g2 = Math.cos(r3), _2 = Math.sin(r3), v2 = c2 * 1.3, y2 = c2 * 1, b2 = () => {
          e3.beginPath(), e3.moveTo(f2 + m2 * v2, p2 + h2 * v2), e3.lineTo(f2 + g2 * y2, p2 + _2 * y2), e3.lineTo(f2 - g2 * y2, p2 - _2 * y2), e3.closePath();
        };
        e3.lineCap = `butt`, e3.lineJoin = `round`, e3.strokeStyle = u2, e3.lineWidth = c2 + 2.4 * t3, e3.beginPath(), e3.arc(i2, a2, s2, n3, r3), e3.stroke(), e3.lineWidth = 2.4 * t3, b2(), e3.stroke(), e3.lineWidth = c2, e3.strokeStyle = d2, e3.beginPath(), e3.arc(i2, a2, s2, n3, r3 + 0.02), e3.stroke(), e3.fillStyle = d2, b2(), e3.fill();
      };
      l2(Math.PI * 1.06, Math.PI * 1.76, `#5bb4f5`, `#2f86dc`, `#2367b4`), l2(Math.PI * 0.06, Math.PI * 0.76, `#ffd04a`, `#f5a51f`, `#c9800f`);
    }), this.update(`swap|${t2}`);
  }
}, he = (e2, t2) => new F(e2, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, (e3, t3, n2, r2) => {
  let i2 = n2 / 2, a2 = r2 / 2, o2 = Math.min(n2, r2) / 2 - 4 * t3;
  e3.save(), e3.shadowColor = `rgba(20,40,80,0.28)`, e3.shadowBlur = 6 * t3, e3.shadowOffsetY = 2 * t3;
  let s2 = e3.createLinearGradient(0, a2 - o2, 0, a2 + o2);
  s2.addColorStop(0, `#ffffff`), s2.addColorStop(0.7, `#fbfdff`), s2.addColorStop(1, `#e6eef8`), e3.fillStyle = s2, e3.beginPath(), e3.arc(i2, a2, o2, 0, Math.PI * 2), e3.fill(), e3.restore(), e3.strokeStyle = `rgba(160,180,210,0.55)`, e3.lineWidth = 1.2 * t3, e3.beginPath(), e3.arc(i2, a2, o2 - 0.6 * t3, 0, Math.PI * 2), e3.stroke();
}, 6), ge = { choosing: { key: `tr-st-choosing`, ink: w.ink700, spec: { r: j.pill, fill: [[0, `#ffffff`], [0.6, `#f6f8fc`], [1, `#e3e9f3`]], inset: [[1, `rgba(255,255,255,0.8)`]], drop: [[1.5, 3, D(0.16)]] } }, locked: { key: `tr-st-locked`, ink: w.navy900, spec: { r: j.pill, fill: [[0, `#e1effc`], [0.5, `#bed7f3`], [1, `#aacaf3`]], inset: [[1, `rgba(255,255,255,0.7)`]], drop: [[1.5, 3, D(0.16)]] } }, confirmed: { key: `tr-st-confirmed`, ink: w.jade900, spec: { r: j.pill, fill: [[0, `#dafbe0`], [0.5, `#b0e8c1`], [1, `#9ae4b4`]], inset: [[1, `rgba(255,255,255,0.7)`]], drop: [[1.5, 3, D(0.16)]] } } }, _e = class extends A {
  place = null;
  arrange(e2, t2, n2, r2) {
    this.place?.(n2, r2), super.arrange(e2, t2, n2, r2);
  }
}, ve = class {
  art;
  hero;
  heroH;
  ident;
  status;
  tray;
  lt;
  cells = [];
  plus = [];
  grid;
  ltV;
  stKey = ``;
  w;
  who;
  constructor(e2, t2, n2, r2) {
    this.w = e2, this.who = t2;
    let o2 = e2.root, c2 = t2 === `mine`, l2 = r2.cell * N(), u2 = s.short, d2 = r2.stacked, f2 = c2 ? v(`bg`) : le(n2.name)?.bg;
    this.art = new L(o2, { abs: { x: 0, y: 0 } }, i(f2, n2.sect), { focus: [0.5, 0.42], ...d2 ? { overlay: c2 ? pe(0.8, 1, 0.06) : pe(0, 0, 0.06) } : {} }), U.add(this.art);
    let p2 = fe(t2, n2), m2 = r2.bandH * (d2 ? 0.66 : 0.835);
    (p2?.back || p2?.ml) && (m2 *= 0.86), this.heroH = m2 = Math.round(m2);
    let h2 = this.art;
    this.hero = p2 ? new H(o2, { abs: { x: 0, y: 0 } }, p2, m2, c2 ? 1 : 3, void 0, { cosmeticsOnly: true, frame: () => [h2, 0, 0, h2.w, h2.h] }) : null, this.ident = new A(o2, { dir: `col`, align: d2 ? c2 ? `start` : `end` : `center`, gap: Q(o2, 4, 2) });
    let g2 = d2 ? Z(o2, 165) : r2.sideW * 0.5;
    this.ident.add(new P(o2, { shrink: 1 }, q(u2 ? o2.fs(`x2`) : $(o2, 29, 17)), 1.15, 1, n2.name)).setWrap(g2), this.ident.add(new ce(o2, { shrink: 1, gap: Q(o2, 6, 4) }, { realm: n2.realm ?? 0, layer: n2.layer, onArt: true, px: u2 ? o2.fs(`sm`) : $(o2, 15.8, 11), mark: u2 ? 16 : Q(o2, 22, 13) })).tx.style({ ...q(u2 ? o2.fs(`sm`) : $(o2, 15.8, 11)), align: `left` }), this.status = new A(o2, { dir: `row`, shrink: 0 });
    let _2 = 4 * l2 + 3 * r2.gap, y2 = d2 ? Z(o2, 3.6) : 0, b2 = this.tray = new A(o2, { dir: `col`, align: d2 ? `start` : `center`, gap: 0, w: d2 ? _2 + 2 * y2 : r2.sideW });
    d2 && (b2.add(new P(o2, {}, { px: X(o2, 16), weight: 800, color: M.title }, 1.2, 1, c2 ? a(`ui.trade.youGive`) : a(`ui.trade.theyGive`, { name: n2.name }))).setWrap(_2), b2.add(new A(o2, { h: Z(o2, 8) })));
    let x2 = this.grid = new W(o2, { w: _2 }, { cols: 4, gap: r2.gap, rowGap: r2.vgap, stretch: false });
    for (let e3 = 0; e3 < 8; e3++) {
      let e4 = x2.add(new A(o2, { w: l2, h: l2, dir: `row`, align: `center`, justify: `center` }));
      e4.tradeSide = t2;
      let n3 = e4.add(new K(o2, { abs: { x: 0, y: 0 } }, { size: r2.cell, compare: !c2 }));
      this.cells.push(n3), c2 && this.plus.push(e4.add(new k(o2, {}, { px: u2 ? o2.fs(`xl`) : $(o2, 26, 18), weight: 800, color: M.off }, `+`)));
    }
    b2.add(new A(o2, { dir: `row`, justify: `center`, pad: [0, 0, 0, y2] })).add(x2), d2 || b2.add(new A(o2, { h: Q(o2, 16, 6) }));
    let S2 = this.lt = new A(o2, { dir: `row`, align: `center`, justify: `center`, gap: Q(o2, 10, 4), pad: d2 ? 0 : [0, 6] });
    if (d2 || b2.add(S2), S2.tradeSide = t2, S2.tradeLt = true, S2.add(new ne(o2, oe.ltThuong, u2 ? 26 : Q(o2, 34, 20))), this.ltV = S2.add(new P(o2, {}, { px: u2 ? o2.fs(`lg`) : $(o2, 21, 15), weight: 800, color: M.value }, 1.1, 1, `0`)), c2) {
      let e3 = u2 ? 26 : Q(o2, 34, 31);
      S2.add(new V(o2, { w: e3, h: e3 }, { size: s.row, variant: `line`, round: true, icon: `feather`, iconSize: e3 * 0.62, tip: a(`ui.trade.ltEdit`) }, () => this.askLt(S2))), S2.onTap(() => this.askLt(S2));
    } else S2.onTap(() => te(e2.scene, R(S2), a(`ui.money.ltThuong`)));
    this.sync(n2);
  }
  sync(e2) {
    let t2 = this.who === `mine`;
    for (let n3 = 0; n3 < 8; n3++) {
      let r3 = e2.items[n3] ?? null, i2 = this.cells[n3];
      (i2.item?.uid !== r3?.uid || i2.item?.qty !== r3?.qty) && (i2.item = r3), t2 && i2.set({ actions: r3 ? [{ label: a(`ui.trade.take`), icon: `cross-mark`, inline: true, run: () => h(`tradeTake`, { uid: r3.uid }) }] : void 0, onselect: r3 ? void 0 : () => this.pick() });
      let o2 = this.plus[n3];
      o2 && (o2.shown = !r3), t2 && (i2.selected = !r3 && e2.items.length === n3);
    }
    this.ltV.text = o(e2.lt);
    let n2 = e2.confirmed ? `confirmed` : e2.locked ? `locked` : `choosing`, r2 = `${n2}|${a(`ui.trade.${n2}`)}`;
    if (r2 !== this.stKey) {
      this.stKey = r2, this.status.clear();
      let e3 = this.w.root, t3 = s.short, i2 = ge[n2];
      this.status.add(new O(e3, { dir: `row`, align: `center`, justify: `center`, h: t3 ? 24 : Q(e3, 37.5, 22.5), minW: t3 ? 0 : Q(e3, 127, 76.5), pad: [0, t3 ? 10 : Q(e3, 16, 9)] }, i2.key, i2.spec)).add(new k(e3, {}, { px: t3 ? e3.fs(`xs`) : $(e3, 19, 12), weight: 800, color: i2.ink }, a(`ui.trade.${n2}`)));
    }
  }
  pick() {
    let e2 = this.grid, n2 = _.state;
    if (!n2) return;
    let i2 = new Set(n2.mine.items.map((e3) => e3.uid)), d2 = (c.inventory ?? []).filter((e3) => t(e3) && !i2.has(e3.uid)), f2 = this.w.scene;
    z(f2, R(e2), (t2, n3, i3) => {
      let c2 = B(f2, 380) - 28;
      t2.lay.gap = 10;
      let p2 = t2.add(new A(i3, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] })), m2 = s.narrow && !s.short, h2 = (e3) => J(i3, e3 / l()), g2 = (e3, t3) => m2 ? h2(t3) : J(i3, e3), _2 = m2 ? G(44, i3) : 48;
      p2.add(new O(i3, { w: _2, h: _2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `tr-pick-disc`, { r: j.pill, fill: [[0, `#ffffff`], [1, w.sky100]], drop: [[2, 0, D(0.16)]] })).add(new ae(i3, { w: _2 * 0.74, h: _2 * 0.74 }, r(`icon/tui-gam-vang`))), p2.add(new P(i3, { shrink: 1 }, { px: g2(18.7, 15.3), weight: 800, color: M.title }, 1.25, 1, a(`ui.trade.pick`))), d2.length && p2.add(new k(i3, {}, { px: g2(15.8, 11.8), weight: 700, color: M.sub }, a(`ui.chat.itemsN`, { n: o(d2.length) })));
      let v2 = () => {
        let e3 = t2.add(new A(i3, { dir: `row`, align: `start`, gap: 6 }));
        e3.add(new ee(i3, 16, `padlock`)), e3.add(new P(i3, { shrink: 1 }, { px: g2(13.6, 9), weight: 600, color: M.sub }, 1.4, 0, a(`ui.trade.noneShort`))).setWrap(c2 - 22);
      };
      if (!d2.length) {
        p2.shown = false;
        let e3 = t2.add(new A(i3, { dir: `col`, align: `center`, gap: m2 ? 6 : 8, pad: [m2 ? 4 : 8, 0, 0, 0] })), n4 = m2 ? Math.round(G(72, i3)) : 88, o2 = e3.add(new A(i3, { w: n4 * 2.4, h: n4 * 1.1 }));
        o2.add(new F(i3, { abs: { x: 0, y: 0 }, w: n4 * 2.4, h: n4 * 1.1 }, (e4, t3, n5, r2) => {
          let i4 = e4.createRadialGradient(n5 / 2, r2 * 0.6, 0, n5 / 2, r2 * 0.6, n5 * 0.45);
          i4.addColorStop(0, `rgba(255,236,170,0.85)`), i4.addColorStop(1, `rgba(255,244,214,0)`), e4.fillStyle = i4, e4.fillRect(0, 0, n5, r2);
        })), o2.add(new ae(i3, { abs: { x: n4 * 0.7, y: 0 }, w: n4, h: n4 }, r(`icon/tui-gam-vang`))), e3.add(new P(i3, {}, { px: g2(21.8, 15.6), weight: 900, color: M.title, align: `center` }, 1.3, 0, a(`ui.trade.noneTitle`))).setWrap(c2 - 4), v2(), t2.add(new A(i3, { dir: `row`, justify: `center`, pad: [m2 ? 4 : 8, 0, 0, 0] })).add(new V(i3, {}, { size: s.ctl, variant: `line`, icon: `knapsack`, text: a(`ui.char.openBag`), ...m2 ? { dims: { h: G(34, i3), minW: G(190, i3) }, px: h2(13.9) } : { dims: { h: 44, minW: 237 }, px: J(i3, 22.5) } }, () => {
          I(), u(`inventory`, true);
        }));
        return;
      }
      let y2 = m2 ? G(8, i3) : 10, b2 = Math.floor((c2 - y2 * 4) / 5 / N()), x2 = t2.add(new W(i3, { w: c2 }, { cols: 5, gap: y2, stretch: false }));
      for (let t3 of d2) {
        let n4 = x2.add(new K(i3, {}, { size: b2, noPin: true, compare: false, onselect: () => this.put(t3, e2) }));
        n4.item = t3, se([n4], 1.5);
      }
      v2();
    }, { width: 380, place: `down` });
  }
  put(t2, n2) {
    if (I(), (e[t2.id]?.stack ?? 1) <= 1 || t2.qty <= 1) {
      h(`tradePut`, { uid: t2.uid, qty: 1 });
      return;
    }
    let r2 = Math.min(t2.qty, 9999), i2 = r2;
    z(this.w.scene, R(n2), (e2, n3, c2) => {
      let u2 = s.narrow && !s.short, d2 = (e3, t3) => u2 ? J(c2, t3 / l()) : J(c2, e3), p2 = (e3, t3) => u2 ? G(t3, c2) : e3;
      e2.lay.gap = p2(12, 10), e2.add(new k(c2, {}, { px: d2(16.5, 15.3), weight: 800, color: M.title }, a(`ui.trade.pick`)));
      let m2 = e2.add(new A(c2, { dir: `row`, align: `center`, gap: p2(16, 12) })), g2 = m2.add(new K(c2, {}, { size: p2(72, 54) / N(), compare: false, noPin: true }));
      g2.item = t2;
      let _2 = m2.add(new A(c2, { dir: `col`, align: `start`, gap: p2(6, 4), grow: 1, shrink: 1, w: 0 }));
      _2.add(new P(c2, {}, { px: d2(17.3, 14), weight: 800, color: M.title }, 1.25, 2, f.item(t2.id))), _2.add(new k(c2, {}, { px: d2(15, 12.5), weight: 500, color: M.body }, a(`ui.bank.haveN`, { n: o(t2.qty) })));
      let v2 = e2.add(new A(c2, { dir: `row`, align: `center`, gap: p2(8, 6) })), y2 = v2.add(new re(c2, {}, { value: i2, min: 1, max: r2 }, (e3) => {
        i2 = e3;
      }));
      v2.add(new A(c2, { w: p2(4, 2) })), v2.add(new V(c2, {}, { size: s.ctl, variant: `line`, text: `1` }, () => {
        y2.value = 1, i2 = 1;
      })), v2.add(new V(c2, {}, { size: s.ctl, variant: `line`, text: a(`ui.kit.max`) }, () => {
        y2.value = r2, i2 = r2;
      })), e2.add(new A(c2, { dir: `row`, justify: `center`, pad: [p2(4, 4), 0, 0, 0] })).add(new V(c2, { h: p2(41, 38) }, { size: `lg`, variant: `gold`, text: a(`ui.trade.put`), dims: { w: p2(210, 258) }, px: d2(19.5, 16) }, () => {
        I(), h(`tradePut`, { uid: t2.uid, qty: i2 });
      }));
    }, { width: 360, place: `down` });
  }
  askLt(e2) {
    let t2 = _.state;
    if (!t2) return;
    let r2 = g.wallet.ltThuong ?? 0, i2 = Math.min(r2, n), c2 = Math.min(i2, t2.mine.lt);
    z(this.w.scene, R(e2), (e3, t3, n2) => {
      let u2 = s.narrow && !s.short, d2 = (e4, t4) => u2 ? J(n2, t4 / l()) : J(n2, e4), f2 = (e4, t4) => u2 ? G(t4, n2) : e4;
      e3.lay.gap = f2(12, 10), e3.add(new k(n2, {}, { px: d2(18.7, 15.3), weight: 800, color: M.title }, a(`ui.trade.ltTitle`)));
      let p2 = e3.add(new A(n2, { dir: `row`, align: `center`, justify: `center`, gap: f2(14, 10) }));
      p2.add(new ne(n2, oe.ltThuong, f2(45, 26)));
      let m2 = p2.add(new ie(n2, { w: f2(232, 144) }, { h: f2(35, 29), padX: f2(14, 10), px: d2(24, 17.5), weight: 800, numeric: true, selectAll: true, value: o(c2), barLabel: a(`ui.trade.ltTitle`), disabled: i2 < 1, onInput: (e4) => {
        let t4 = Number(e4.replace(/\D/g, ``));
        Number.isFinite(t4) && (c2 = Math.min(i2, t4));
      }, onBlur: () => {
        m2.value = o(c2);
      } })), g2 = (e4) => {
        c2 = Math.max(0, Math.min(i2, e4)), m2.value = o(c2);
      }, v2 = e3.add(new A(n2, { dir: `row`, align: `center`, justify: `center`, gap: f2(10, 8) }));
      for (let [e4, t4] of [[`+${o(1e3)}`, () => g2(c2 + 1e3)], [`+${o(1e4)}`, () => g2(c2 + 1e4)], [a(`ui.kit.max`), () => g2(i2)]]) v2.add(new V(n2, { h: f2(35, 24) }, { size: s.ctl, variant: `line`, text: e4, dims: { w: f2(101, 76) }, px: d2(16.5, 12.5), disabled: i2 < 1 }, t4));
      e3.add(new A(n2, { dir: `row`, justify: `center` })).add(new k(n2, {}, { px: d2(13.5, 11.5), weight: 500, color: M.sub }, i2 < 1 ? a(`ui.ltThuong.none`) : a(`ui.trade.ltNote`, { n: o(r2) }))), e3.add(new A(n2, { dir: `row`, justify: `center` })).add(new V(n2, { h: f2(41, 34) }, { size: `lg`, variant: `gold`, text: a(`ui.trade.ltSet`), dims: { w: f2(202, 153) }, px: d2(19.5, 16), disabled: i2 < 1, reason: a(`ui.ltThuong.none`) }, () => {
        I(), c2 !== _.state?.mine.lt && h(`tradeLt`, { amount: c2 });
      }));
    }, { width: 370, place: `down` });
  }
};
function ye(e2) {
  let t2 = e2.root, n2 = _.state;
  if (!n2) return;
  let r2 = de(e2), i2 = e2.body.content, o2 = s.short, c2 = r2.stacked, l2 = new ve(e2, `mine`, n2.mine, r2), u2 = new ve(e2, `theirs`, n2.theirs, r2), f2 = i2.add(new _e(t2, { h: r2.bandH, shrink: 0 }));
  f2.add(u2.art), f2.add(l2.art);
  for (let e3 of [l2, u2]) e3.hero && f2.add(e3.hero), f2.add(e3.ident), f2.add(e3.status);
  let m2 = o2 ? 84 : Q(t2, 117, 47), g2 = f2.add(new A(t2, { abs: { x: 0, y: 0 }, w: m2, h: m2 }));
  g2.add(he(t2, m2));
  let v2 = g2.add(new me(t2, o2 ? 46 : Q(t2, 70, 31)));
  v2.lay.abs = { x: (m2 - v2.lay.w) / 2, y: c2 ? (m2 - v2.lay.w) / 2 : m2 * 0.5 - Q(t2, 19, 0) - v2.lay.w / 2 };
  let y2 = f2.add(new A(t2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: 4, minH: c2 ? 0 : 26 }));
  c2 || y2.add(new ee(t2, o2 ? 18 : 26, `hourglass`));
  let x2 = y2.add(new P(t2, {}, c2 ? q(X(t2, 17)) : { px: o2 ? t2.fs(`md`) : X(t2, 20), weight: 800, color: M.title }, 1.1, 1, ``)), S2 = (t3) => t3.onTap(() => {
    let n3 = _.state;
    n3 && te(e2.scene, R(t3), a(`ui.trade.timer`, { time: d((n3.until - p.sec) / 1e3) }));
  });
  S2(g2), c2 && S2(y2);
  let C2 = i2.add(new A(t2, c2 ? { dir: `col`, align: `center`, pad: [Z(t2, 10), r2.pad, Z(t2, 4), r2.pad] } : { dir: `row`, align: `start`, pad: [o2 ? 10 : 20, r2.pad, o2 ? 6 : 12, r2.pad] }));
  c2 ? (C2.add(u2.tray), C2.add(new A(t2, { pad: [Z(t2, 8), 0, Z(t2, 6), 0], dir: `col`, align: `stretch`, w: r2.sideW })).add(new O(t2, { h: Math.max(1, Z(t2, 1.5)) }, `tr-line`, { r: 1, fill: `#dfe9f1` })), C2.add(l2.tray)) : (C2.add(l2.tray), C2.add(new A(t2, { w: r2.centerW, shrink: 0 })), C2.add(u2.tray)), f2.place = (e3, n3) => {
    let r3 = c2 ? 0 : o2 ? 3 : 4.5, i3 = e3 / 2, a2 = (e4, t3, n4, r4, i4) => {
      e4.lay.abs = { x: t3, y: n4 }, e4.lay.w = r4, e4.lay.h = i4, e4.measure();
    };
    c2 ? (a2(l2.art, 0, 0, e3 * 0.56, n3), a2(u2.art, e3 * 0.44, 0, e3 * 0.56, n3)) : (a2(l2.art, 0, 0, i3 - r3 / 2, n3), a2(u2.art, i3 + r3 / 2, 0, e3 - i3 - r3 / 2, n3));
    let s2 = c2 ? e3 : i3 - r3 / 2;
    for (let [e4, t3] of [[l2, c2 ? 0.25 : 0.284], [u2, c2 ? 0.77 : 0.369]]) {
      if (!e4.hero) continue;
      let a3 = e4.heroH, o3 = (c2 || e4 === l2 ? 0 : i3 + r3 / 2) + s2 * t3, u3 = n3 * (c2 ? 0.7 : 0.9);
      e4.hero.lay.abs = { x: o3 - a3 * 0.475, y: u3 - a3 * 1.02 };
    }
    if (c2) {
      let e4 = Z(t2, 12);
      for (let [r4, i4] of [[l2, true], [u2, false]]) {
        r4.ident.measure(), r4.status.measure();
        let a3 = n3 - Z(t2, 6) - r4.status.mh, o3 = a3 - Z(t2, 5) - r4.ident.mh;
        r4.ident.lay.abs = i4 ? { x: e4, y: o3 } : { r: e4, y: o3 }, r4.status.lay.abs = i4 ? { x: e4, y: a3 } : { r: e4, y: a3 };
      }
    } else for (let [e4, t3, a3] of [[l2, 0.64, 50], [u2, 0.745, 15]]) {
      e4.ident.measure(), e4.status.measure();
      let c3 = e4 === l2 ? 0 : i3 + r3 / 2, u3 = n3 * 0.92 - e4.status.mh, d3 = o2 ? Math.max(4, u3 - e4.ident.mh - 6) : n3 * 0.38;
      e4.ident.lay.abs = { x: Math.max(c3 + 8, c3 + s2 * t3 - e4.ident.mw / 2), y: d3 }, e4.status.lay.abs = { x: c3 + s2 - (o2 ? 10 : a3) - e4.status.mw, y: u3 };
    }
    let d2 = n3 * (c2 ? 0.42 : 0.55);
    g2.lay.abs = { x: i3 - m2 / 2, y: d2 - m2 / 2 }, y2.measure(), y2.lay.abs = { x: i3 - y2.mw / 2, y: c2 ? d2 + m2 / 2 + 1 : d2 + (o2 ? 14 : 28) - y2.mh / 2 };
  };
  let w2 = e2.inner(), T2 = e2.foot.add(new A(t2, { dir: `col`, align: `stretch`, gap: Q(t2, 10, 8), grow: 1 }));
  if (T2.add(new O(t2, { h: Math.max(1, Q(t2, 1.5, 1.5)) }, `tr-line`, { r: 1, fill: `#dfe9f1` })), c2) {
    let e3 = T2.add(new W(t2, {}, { cols: 2, gap: 8, width: () => w2 }));
    for (let [r3, i3] of [[l2, a(`ui.trade.youGive`)], [u2, a(`ui.trade.theyGive`, { name: n2.theirs.name })]]) {
      let n3 = e3.add(new A(t2, { dir: `col`, align: `stretch`, gap: 2 }));
      n3.add(new P(t2, {}, { px: t2.fs(`sm`), weight: 700, color: M.body, align: `center` }, 1.2, 1, i3)).setWrap((w2 - 8) / 2), r3.lt.lay.minH = Q(t2, 34, 31), n3.add(r3.lt);
    }
  }
  let E2 = T2.add(new A(t2, c2 ? { dir: `col`, align: `stretch`, gap: Z(t2, 9), pad: [0, 0, Z(t2, 3), 0] } : { dir: `row`, align: `center`, gap: 16, pad: [0, 0, 0, o2 ? 0 : 12] })), D2 = E2.add(new A(t2, { dir: `row`, align: `center`, justify: c2 ? `center` : `start`, gap: Q(t2, 10, 5), ...c2 ? {} : { grow: 1, shrink: 1 } })), k2 = D2.add(new ee(t2, o2 ? 18 : Q(t2, 28, 16), `hourglass`)), j2 = D2.add(new P(t2, { shrink: 1 }, { px: o2 ? t2.fs(`sm`) : $(t2, 15, 11.4), weight: 500, color: M.body, ...c2 ? { align: `center` } : {} }, 1.35, 2, a(`ui.trade.hint`)));
  j2.setWrap(c2 ? w2 - 2 * r2.pad : w2 - (o2 ? 300 : 475));
  let N2 = E2.add(new A(t2, { dir: `row`, align: `center`, justify: `center`, gap: Q(t2, 16, 14) })), F2 = new b();
  e2.onDispose(() => F2.done());
  let I2 = () => {
    let e3 = _.state?.mine.locked;
    F2.run(() => h(`tradeLock`, {}), { until: () => _.state?.mine.locked !== e3 });
  }, L2 = (e3, n3) => o2 ? {} : { h: Q(t2, e3, n3) }, z2 = (e3, n3, r3, i3) => o2 ? {} : { dims: { w: Q(t2, e3, n3), pad: [0, 16] }, px: $(t2, ...r3), ...i3 ? { iconSize: Q(t2, ...i3) } : {} }, B2 = N2.add(new V(t2, L2(37.5, 40), { size: s.ctl, variant: `line`, icon: `padlock`, text: a(`ui.trade.unlock`), ...z2(168, 165, [16, 14], [24, 18]) }, I2)), H2 = N2.add(new V(t2, L2(39, 38), { size: `lg`, variant: `gold`, icon: `padlock`, text: a(`ui.trade.lock`), ...z2(251, 207, [21, 16], [24, 18]) }, I2)), U2 = N2.add(new V(t2, L2(38, 40), { size: `lg`, variant: `gold`, text: a(`ui.trade.confirm`), ...z2(217, 164, [21, 16]) }, () => h(`tradeConfirm`, {}))), G2 = -1;
  e2.watch(() => {
    let e3 = _.state;
    if (!e3) return;
    l2.sync(e3.mine), u2.sync(e3.theirs);
    let n3 = e3.mine, r3 = e3.theirs, i3 = n3.locked && r3.locked, s2 = n3.locked && !r3.locked || n3.confirmed && !r3.confirmed;
    H2.shown = !n3.locked, H2.set({ busy: F2.on }), B2.shown = n3.locked && !n3.confirmed, B2.set({ busy: F2.on }), U2.shown = i3 && !n3.confirmed;
    let d2 = n3.locked && !U2.shown ? 1 : 0;
    d2 !== G2 && !o2 && (G2 = d2, B2.set({ dims: { w: Q(t2, d2 ? 183 : 168, 165), pad: [0, 16] } })), k2.shown = s2, D2.lay.justify = c2 || n3.confirmed && !r3.confirmed ? `center` : `start`, j2.text = n3.confirmed && !r3.confirmed ? a(`ui.trade.waitThem`, { name: r3.name }) : r3.confirmed && !n3.confirmed ? a(`ui.trade.theyConfirmed`, { name: r3.name }) : n3.locked && !r3.locked ? a(`ui.trade.waitLock`, { name: r3.name }) : a(`ui.trade.hint`);
  }), e2.watch(() => {
    let e3 = _.state;
    p.sec, e3 && (x2.text = d((e3.until - p.sec) / 1e3));
  });
}
export { ue as win };
