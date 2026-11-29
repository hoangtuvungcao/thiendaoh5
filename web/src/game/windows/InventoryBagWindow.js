// Thiên Kiếp Lục — src/game/windows/InventoryBagWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { $ as t, U as n } from "../core/client.js";
import { Qs as r, lg as i } from "../data/maps.js";
import { Ic as a, bc as o, ul as s } from "../data/tinhVuc.js";
import { S as c, _ as l, v as u, y as d } from "../core/i18nTranslator.js";
import { r as f } from "../core/gameSessionStore.js";
import { d as p, u as m } from "../core/responsiveUiScaler.js";
import { f as h } from "../core/windowManagerStore.js";
import { t as g } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { fo as _, o as v, qo as y, ti as b } from "../network/net.js";
import { h as x } from "../hud/PartyAndTargetFramesHud.js";
import { t as S } from "../engine/phaser.js";
import { F as C, L as ee, Q as w, R as te, U as T, ct as ne, dt as re, i as E, n as D, r as O, rt as ie, tt as k, z as inventoryDensity } from "../ui/canvasFlexLayoutNode.js";
import { D as ae } from "../ui/layout.js";
import { _ as oe, c as se, s as ce } from "../ui/pop.js";
import { a as A, c as le, r as ue } from "../ui/scroll.js";
import { M as de, g as fe, o as pe, t as j } from "../ui/canvasButtonsAndInputs.js";
import { $ as me, Ht as he, K as ge, Q as _e, Rt as M, U as N, at as P, it as F, k as ve, yt as ye, zt as be } from "../ui/window.js";
import { Er as xe, Qr as Se, Tr as Ce, _r as I, bi as L, br as R, hr as we, i as Te, mr as Ee, ot as De, t as z, ui as B, vr as V, wr as Oe, yr as ke } from "../data/itemsAndEquipmentCatalog.js";
import { t as H } from "../data/money.js";
import { a as U } from "../data/reward.js";
import { t as Ae } from "../ui/bar.js";
import { n as je } from "../ui/plate.js";
import { a as W, i as Me, n as G, s as Ne, t as Pe } from "../ui/bag.js";
import { a as Fe, c as Ie, d as Le, f as Re, i as ze, n as Be, r as Ve, t as He, u as Ue } from "../ui/asks.js";
import { t as We } from "../core/ltThuong.js";
import { t as Ge } from "../data/tuTam.v2.js";
var Ke = e(S(), 1), qe = () => i.slice(1, 5).map((e3, t2) => [String(t2 + 1), g.rarity(t2 + 1), void 0, e3.color]), Je = (e3) => {
  let t2 = r[e3.id];
  return !!t2 && t2.kind === `gear` && !t2.unique && t2.fixedRarity === void 0 && !s(e3).length;
}, Ye = (e3) => Je(e3) && !r[e3.id].set && !e3.locked && !(e3.plus ?? 0), Xe = (e3) => e3.filter((e4) => Je(e4) && (e4.q ?? 0) >= 4), Ze = (e3, t2, n2) => e3.filter((e4) => t2.has(e4.uid) || Ye(e4) && (e4.q ?? 0) < Number(n2)), Qe = (e3) => e3.reduce((e4, t2) => e4 + a(t2), 0);
function $e(e3, t2) {
  for (let n2 = 0; n2 < e3.length; n2 += 64) {
    let r2 = e3.slice(n2, n2 + 64).map((e4) => e4.uid);
    v(`sellMany`, { uids: r2, force: r2.filter((e4) => t2.has(e4)) });
  }
}
var et = (e3, t2) => t2 ? l(`ui.grind.sellCountHigh`, { n: e3, k: t2, name: g.rarity(4) }) : l(`ui.grind.sellCount`, { n: e3 });
function tt(e3, t2 = {}) {
  let n2 = new j(e3, {}, { size: u.row, variant: `soft`, icon: `two-coins`, text: l(`ui.grind.quickSell`), ...t2 }, () => nt(n2));
  return n2;
}
function nt(e3) {
  let t2 = `2`, n2 = /* @__PURE__ */ new Set(), r2 = 0, i2 = null, a2 = () => {
    r2 = i2?.pos ?? 0, c2.refresh();
  }, o2 = () => f.inventory ?? [], s2 = () => Ze(o2(), n2, t2), c2 = Ne(e3.scene, A(e3), { width: 360, zoom: He(), medal: () => `two-coins`, title: () => l(`ui.grind.quickSell`), confirmLabel: () => et(s2().length, n2.size), ...!u.short && { bare: true, solo: { price: () => Qe(s2()) }, help: () => [l(`ui.grind.quickSell`), [l(`ui.grind.sellSkip`)]] }, blocked: () => !s2().length, why: () => l(`ui.grind.sellNone`, { name: g.rarity(Number(t2)) }), body: (e4, d2, f2) => {
    let p2 = s2(), m2 = p2.filter((e5) => !n2.has(e5.uid)), h2 = Xe(o2()), _2 = u.narrow, v2 = _2 ? u.short ? 36 : 48 : 42, y2 = !u.short, b2 = e4.add(new O(d2, { dir: `row`, align: `center`, justify: `between`, gap: 8 }));
    b2.add(L(d2, l(`ui.grind.belowGear`, { name: g.rarity(Number(t2)) }))), y2 || b2.add(new N(d2, {}, l(`ui.grind.quickSell`), [l(`ui.grind.sellSkip`)], _2 ? 24 : 26));
    let x2 = qe().map(([e5, t3]) => [e5, t3]), S2 = e4.add(new ge(d2, {}, x2, t2, (e5) => {
      t2 = e5, c2.refresh();
    }, y2 ? { size: `sm`, fit: { px: d2.fs(_2 ? `lg` : `md`), h: F(_2 ? 26 : 34), w: Math.floor((f2 - 18) / 4), pad: 4 } } : { size: `sm` }));
    if (y2 && S2.kids.forEach((e5, t3) => {
      let n3 = qe()[t3]?.[3], r3 = e5.kids.find((e6) => e6 instanceof D);
      n3 && r3 && r3.style({ color: ne(n3, 72, w.navy900) });
    }), y2 && p2.length && e4.add(L(d2, l(`ui.grind.sellWill`))), p2.length) {
      if (m2.length) {
        let t3 = e4.add(new B(d2, {}, { width: () => f2, gap: 5 })), n3 = [];
        for (let e5 of m2.slice(0, 12)) {
          let r3 = t3.add(new z(d2, {}, { size: v2, still: true }));
          r3.item = e5, n3.push(r3);
        }
        U(n3, 1.5), m2.length > 12 && t3.add(new O(d2, { pad: [0, 0, 0, 4] })).add(new D(d2, {}, { px: d2.fs(`xs`), weight: 500, color: k.body }, l(`ui.grind.sellMore`, { n: m2.length - 12 })));
      }
      if (!y2) {
        let t3 = e4.add(je(d2, {}, `ribbon`)).add(new O(d2, { dir: `row`, align: `center`, gap: 8 }));
        t3.add(L(d2, l(`ui.grind.sellGain`))), t3.add(new he(d2, {}, { amount: Qe(p2), size: _2 ? `md` : `lg` }));
      }
    } else e4.add(ve(d2, f2, l(`ui.grind.sellNone`, { name: g.rarity(Number(t2)) }), w.ink700));
    if (h2.length) {
      let t3 = n2.size === h2.length;
      _e(e4, l(`ui.grind.sellHigh`, { name: g.rarity(4) })), e4.add(new O(d2, { dir: `row`, align: `center`, justify: `end`, gap: 8 })).add(new j(d2, {}, { size: u.row, variant: `line`, icon: t3 ? `cancel` : `check-mark`, text: l(t3 ? `ui.grind.sellHighNone` : `ui.grind.sellHighAll`) }, () => {
        n2 = t3 ? /* @__PURE__ */ new Set() : new Set(h2.map((e5) => e5.uid)), a2();
      }));
      let o3 = ae(), s3 = e4.add(new ue(d2, {}, { max: () => (v2 * 2 + 5) * o3 + 12 }));
      i2 = s3, r2 && s3.restore(r2);
      let c3 = s3.content.add(new B(d2, { pad: [3, 3, 3, 0] }, { width: () => f2 - 3, gap: 5 })), p3 = [];
      for (let e5 of h2) {
        let t4 = c3.add(new Pe(d2, v2, { noPin: true, onselect: () => {
          let t5 = new Set(n2);
          t5.delete(e5.uid) || t5.add(e5.uid), n2 = t5, a2();
        } }));
        t4.cell.item = e5, t4.cell.selected = n2.has(e5.uid), t4.check = n2.has(e5.uid), p3.push(t4.cell);
      }
      U(p3, 1.5);
    }
  }, onconfirm: () => {
    $e(s2(), n2), se();
  } });
}
function rt() {
  return t({ tab: `all`, sel: null });
}
var it = (e3) => r[e3.id]?.kind !== `quest` && !o(e3.id) && !e3.locked && !s(e3).length, K = (e3) => r[e3.id]?.kind === `gear`, at = { id: `inventory`, title: () => l(`ui.win.inventory`), icon: `knapsack`, width: 440, side: `right`, hugTabs: true, layoutAfterWatch: true, make: ht }, ot = () => !u.touch && !h.windows.character && h.npc?.kind !== `shop`, st = 920, ct = 14, lt = { quests: `scroll-unfurled`, bosses: `crowned-skull`, treasure: `treasure-pavilion`, activity: `drum` }, q = () => u.dev === `phone`, J = (e3, t2) => ee(e3, t2) ?? (q() ? F(t2, e3) / m() : t2), Y = (e3, t2) => te(t2, e3) ?? (q() ? t2 * T() / p() : u.short ? t2 * T() * e3.tz : t2 * e3.k) * C(t2), ut = `#0d1433`, X = `#e3e7f1`, dt = { key: `inv-sell-gold`, spec: { r: ie.lg, fill: [[0, `#fff6dc`], [0.48, `#ffecbc`], [0.56, `#fdd27c`], [1, `#ffc65a`]], inset: [[1, `rgba(255,255,255,0.7)`]], drop: [[1, 4, re(0.16)]] } }, Z = () => q() ? { head: 18, toGrid: 7.6, between: 9.8, top: 4 } : !u.touch && !u.short ? { head: 26, toGrid: 10.6, between: 11.8, top: 1 } : { head: 24, toGrid: 8, between: 14, top: 2 }, Q = { m: { cell: 41, tabH: 29, tabPx: 9.5, tabIcon: 14.5, tabL: 7, tabR: 8.5, tabIg: 3, tabGap: 3, pip: 11.5, headPx: 13, headGap: 9.4, rule: 2.5, ruleInk: `#d0d8e6`, headL: 3.6, cellGap: 3.4, pic: 18, num: 13.5, wGap: 12, exch: 25, exchIcon: 17, sepW: 1.5, sepH: 23.5, railW: 68, railH: 12, cap: 14, capGap: 5, plus: 26, plusPx: 16, ftGap: 4.5, ftRow: 7, btnH: 34, btnPx: 13, btnIcon: 26, btnPad: 8, btnIg: 5, btnGap: 6.5, help: 31, k: 1 }, d: { tabH: 43.5, tabPx: 17.5, tabIcon: 26, tabL: 20, tabR: 21, tabIg: 14, tabGap: 13.5, pip: 15, headPx: 20, headGap: 11, rule: 3, ruleInk: X, headL: 2.5, cellGap: 4, pic: 28.5, num: 16.5, wGap: 12, exch: 37, exchIcon: 24, sepW: 2, sepH: 18, railW: 96, railH: 12, cap: 16.5, capGap: 5, plus: 37, plusPx: 20, ftGap: 8, ftRow: 8, btnH: 42, btnPx: 16, btnIcon: 30, btnPad: 10, btnIg: 6, btnGap: 9.75, help: 38, k: 0.94 } }, $ = () => q() ? Q.m : !u.touch && !u.short ? Q.d : null, ft = `#dcdee5`, pt = { pip: 11, headPx: 14, headGap: 10, rule: 2.5, ruleInk: X, headL: 4 }, mt = class extends O {
  lbl;
  constructor(e3) {
    let t2 = $() ?? pt, n2 = Z();
    super(e3, { dir: `row`, align: `center`, gap: J(e3, t2.headGap), h: J(e3, n2.head), pad: [0, 0, 0, J(e3, t2.headL)] }), this.add(me(e3, J(e3, t2.pip))), this.lbl = this.add(new D(e3, { shrink: 1 }, { px: Y(e3, t2.headPx), weight: 800, color: ut }, ``)), this.add(new E(e3, { grow: 1, h: J(e3, t2.rule), minW: 12 }, `inv-sec-rule${t2.ruleInk}`, { r: 2, fill: t2.ruleInk }));
  }
};
function ht(e3) {
  let t2 = e3.root, r2 = rt(), i2 = new Ee(), a2 = new x(), o2 = new x();
  e3.onDispose(() => {
    a2.done(), o2.done(), i2.flush();
  });
  let s2 = () => u.dev === `tablet` ? 600 : ot() ? st : 440;
  e3.o.width = n(s2), e3.watch(() => {
    let n2 = s2();
    e3.o.width !== n2 && (e3.o.width = n2, t2.dirty());
  });
  let c2 = new gt(e3, r2, i2);
  e3.body.content.add(c2.hold);
  let l2 = new yt(e3, a2, o2);
  e3.watch(() => {
    c2.hold.prepare(), i2.load(), c2.sync();
  }), e3.watch(() => l2.sync()), e3.watch(() => {
    h.windows.inventory && h.inventoryOverflow && (h.inventoryOverflow = false, queueMicrotask(() => {
      h.windows.inventory && e3.frame.c.active && (t2.layout(), l2.openOver());
    }));
  }), e3.watch(() => c2.select());
  let d2 = xe();
  d2 && (r2.tab = `all`, r2.sel = d2, c2.aim = d2);
}
var gt = class e2 {
  hold;
  w;
  st;
  seen;
  tabs;
  secs = [];
  gap = 4;
  emptyOver;
  emptyKey = ``;
  bagWrap = null;
  ask;
  aim = null;
  constructor(e3, t2, n2) {
    this.w = e3, this.st = t2, this.seen = n2, this.hold = new _t(e3.root, this);
    let r2 = e3.scene, i2 = (e4) => {
      let t3 = this.cells().find((t4) => t4.cell.item?.uid === e4);
      return t3 ? A(t3) : { x: r2.scale.width / 2, y: r2.scale.height / 2, w: 0, h: 0 };
    };
    this.ask = { seal: (e4) => Ge(r2, i2(e4.uid), e4), box: (e4) => Be(r2, i2(e4.uid), e4), use: (e4) => Re(r2, i2(e4.uid), e4), fuse: (e4) => Fe(r2, i2(e4.uid)), swap: (e4) => Le(r2, i2(e4.uid), e4), root: (e4) => Ie(r2, i2(e4.uid), e4), sell: (e4) => Ue(r2, i2(e4.uid), e4), destroy: (e4) => Ve(r2, i2(e4.uid), e4), bank: (e4) => Se(`put`, e4.uid, e4.qty) };
  }
  cells() {
    return this.secs.flatMap((e3) => e3.grid.cells);
  }
  bagW() {
    return this.w.inner();
  }
  fit(e3) {
    let root = this.w.root, minimum = u.touch ? 44 * inventoryDensity() / root.k : 0;
    if (q()) {
      let t3 = W(Math.max(minimum, J(root, Q.m.cell)), this.gap)(e3), n3 = V();
      return { cols: n3 ? Math.ceil(n3 / Math.ceil(n3 / t3.cols)) : t3.cols, size: Math.min(t3.size, Math.max(minimum, J(root, Q.m.cell) * 1.15)) };
    }
    if (!u.touch) return Me(ot() ? ct : 8, 4)(e3);
    let t2 = !u.narrow, n2 = W(Math.max(minimum, de(root, 33, 44) + (t2 ? 20 : 6)), t2 ? 6 : 4)(e3), r2 = V();
    return { cols: r2 ? Math.ceil(r2 / Math.ceil(r2 / n2.cols)) : n2.cols, size: n2.size };
  }
  groups(e3) {
    let t2 = this.st.tab;
    if (t2 !== `all`) return e3.length ? [[R().find((e4) => e4[0] === t2)?.[1] ?? ``, [...e3]]] : [];
    let n2 = e3.filter(K);
    return [[l(`ui.item.groupUse`), e3.filter((e4) => !K(e4))], [l(`ui.kind.gear`), n2]].filter((e4) => e4[1].length);
  }
  static spread(e3, t2, n2) {
    let r2 = t2;
    return e3.map((t3, i2) => {
      let a2 = i2 === e3.length - 1 ? r2 : Math.min(r2, (n2 - t3 % n2) % n2);
      return r2 -= a2, a2;
    });
  }
  build() {
    let e3 = this.w.root, t2 = this.hold, r2 = Z(), i2 = this.secs.length > 0;
    this.tabs && this.w.body.unpin(this.tabs), t2.clear(), this.emptyKey = ``, this.bagWrap = null, this.secs = [], t2.lay = { dir: `col`, align: `stretch`, gap: J(e3, r2.top) }, this.tabs = t2.add(new fe(e3, {}, { items: R(), value: this.st.tab, size: `sm`, rule: false }, (e4) => {
      this.st.tab = e4;
    })), this.w.body.pin(this.tabs);
    let a2 = this.bagWrap = t2.add(new O(e3, { dir: `col`, align: `stretch` }));
    this.gap = q() ? J(e3, Q.m.cellGap) : u.touch && !u.narrow ? 6 : 4;
    for (let t3 = 0; t3 < 2; t3++) {
      let n2 = a2.add(new O(e3, { h: t3 ? J(e3, r2.between) : 0 })), i3 = a2.add(new mt(e3)), o2 = a2.add(new O(e3, { h: J(e3, r2.toGrid) })), s2 = a2.add(new G(e3, {}, { width: () => this.bagW(), fit: (e4) => this.fit(e4), gap: this.gap, center: true, keepCells: true, make: (t4) => {
        let n3 = new Pe(e3, t4, { k: 1, compare: true });
        return q() && (n3.tapFloor = n3.cell.tapFloor = false), n3;
      } }));
      this.secs.push({ gap: n2, head: i3, mid: o2, grid: s2 });
    }
    this.emptyOver = a2.add(new O(e3, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, justify: `center` })), i2 && n(() => this.sync());
  }
  tabFit() {
    let e3 = $(), t2 = this.w.root;
    if (!e3 || q() || !u.narrow) return;
    let n2 = this.tabs.kids[0]?.content?.kids ?? [], r2 = J(t2, e3.tabH), i2 = Y(t2, e3.tabPx), a2 = J(t2, e3.tabIcon), o2 = J(t2, e3.tabIg), s2 = J(t2, e3.tabGap);
    this.tabs.gapX = s2;
    let c2 = J(t2, e3.tabL), l2 = J(t2, e3.tabR);
    for (let e4 of n2) e4.lay.minH !== r2 && (e4.lay.minH = r2, t2.dirty()), e4.tx?.style({ px: i2 });
    for (let e4 of n2) e4.fitMau?.(c2, l2, o2, a2);
  }
  sync() {
    let t2 = this.st, r2 = ke(t2.tab), i2 = f.inventory ?? [], a2 = V(), o2 = Math.max(0, a2 - i2.length);
    this.seen.seen, this.tabs.items = R(), this.tabs.value = t2.tab, this.tabFit();
    let s2 = n(() => t2.sel);
    f.sect, f.equipment, f.power, f.realm, f.layer, f.legacyGearSlots;
    let d2 = new Set(n(() => [...De().values()].map((e3) => e3.it.uid))), p2 = I(), m2 = (e3, n2) => {
      e3.cell.item !== n2 && (e3.cell.item = n2, e3.cell.set(n2 ? { drag: `item:${n2.uid}`, onselect: () => {
        t2.sel = n2.uid, this.seen.look(n2.uid);
      }, onuse: () => Ce(n2, this.ask), actions: () => Oe(n2, this.ask) } : { drag: ``, onselect: void 0, onuse: void 0, actions: void 0 })), e3.cell.better = !!n2 && d2.has(n2.uid), e3.fresh = !!n2 && this.seen.isNew(n2.uid), e3.coin = p2 && !!n2 && it(n2), e3.cell.selected = !!n2 && s2 === n2.uid;
    }, h2 = Math.max(1, this.fit(this.bagW()).cols), g2 = this.groups(r2), v2 = e2.spread(g2.map((e3) => e3[1].length), o2, h2), y2 = t2.tab === `all` ? 0 : this.allRows(h2).reduce((e3, t3) => e3 + t3, 0) * h2;
    this.secs.forEach((e3, t3) => {
      let n2 = g2[t3], r3 = !!n2;
      if (e3.gap.shown = r3 && t3 > 0, e3.head.shown = r3, e3.mid.shown = r3, e3.grid.shown = r3, !n2) {
        e3.grid.sync(0, () => {
        });
        return;
      }
      e3.head.lbl.text !== n2[0] && (e3.head.lbl.text = n2[0]), e3.grid.sync(Math.max(n2[1].length + v2[t3], y2), (e4, t4) => m2(e4, n2[1][t4] ?? null));
    });
    let b2 = this.aim ? this.cells().find((e3) => e3.cell.item?.uid === this.aim) : void 0;
    b2 && (this.aim = null, this.w.scene.events.once(Ke.default.Scenes.Events.POST_UPDATE, () => {
      let e3 = b2.cell.item;
      b2.c.active && e3 && (le(b2, true), Te(this.w.scene, b2.cell, { item: e3, actions: Oe(e3, this.ask) }));
    }));
    let x2 = we[t2.tab], S2 = r2.length ? `` : `${t2.tab}|${x2}|${c.locale}`;
    if (S2 !== this.emptyKey) {
      this.emptyKey = S2, this.emptyOver.clear();
      let e3 = R().find((e4) => e4[0] === t2.tab)?.[2].icon, n2 = t2.tab === `quest` ? l(`ui.item.emptyHint.quest`) : t2.tab === `material` ? l(`ui.item.emptyHint.material`) : l(`ui.item.emptyHint`);
      if (S2 && !u.short) {
        let t3 = this.w.root, r3 = (e4) => Y(t3, e4), i3 = q(), a3 = (e4) => J(t3, e4), o3 = this.emptyOver.add(new O(t3, { dir: `col`, align: `center`, gap: a3(i3 ? 5 : 8), w: this.bagW() }));
        e3 && o3.add(new be(t3, e3, a3(i3 ? 87 : 150))), o3.add(new D(t3, {}, { px: r3(i3 ? 19 : 31), weight: 900, color: k.title }, l(`ui.item.emptyTab`))), o3.add(new ye(t3, { maxW: this.bagW() - 16 }, { px: r3(i3 ? 13 : 18), weight: 500, color: k.sub, align: `center` }, n2, 1.3));
        let s3 = o3.add(new j(t3, { shrink: 0 }, { size: u.ctl, variant: `line`, icon: lt[x2] ?? `compass`, text: l(`ui.win.${x2}`), px: r3(i3 ? 16 : 21), iconSize: a3(i3 ? 22 : 34), dims: { minW: a3(i3 ? 133 : 212), h: a3(i3 ? 37 : 50) } }, () => _(x2)));
        s3.lay.h = a3(i3 ? 37 : 50), o3.lay.pad = [a3(i3 ? 4 : 10), 0, 0, 0];
      } else S2 && this.emptyOver.add(new pe(this.w.root, { w: u.short ? Math.min(this.bagW() * 0.92, 320) : 280 }, { icon: e3, title: l(`ui.item.emptyTab`), hint: n2 })).act.add(new j(this.w.root, {}, { size: u.ctl, variant: `line`, icon: `compass`, text: l(`ui.win.${x2}`) }, () => _(x2)));
    }
    this.emptyOver.shown = !!S2;
  }
  fullH() {
    let e3 = this.w.root, t2 = Z(), { cols: n2, size: r2 } = this.fit(this.bagW());
    return this.allRows(Math.max(1, n2)).reduce((n3, i2, a2) => n3 + (a2 ? J(e3, t2.between) : 0) + J(e3, t2.head) + J(e3, t2.toGrid) + (i2 ? i2 * r2 + (i2 - 1) * this.gap : 0), 0);
  }
  allRows(t2) {
    let n2 = f.inventory ?? [], r2 = Math.max(0, V() - n2.length), i2 = n2.filter(K).length, a2 = [n2.length - i2, i2].filter(Boolean), o2 = a2.length ? a2 : [0], s2 = e2.spread(o2, r2, t2);
    return o2.map((e3, n3) => Math.ceil((e3 + s2[n3]) / t2));
  }
  select() {
    let e3 = this.st.sel;
    for (let t2 of this.cells()) t2.cell.selected = !!t2.cell.item && t2.cell.item.uid === e3;
  }
  placeEmpty() {
    let e3 = this.bagWrap;
    if (!e3) return;
    let t2 = Math.min(this.fullH(), this.w.bodyMax(e3));
    e3.lay.minH !== t2 && (e3.lay.minH = t2), this.emptyOver.lay.w = this.bagW(), this.emptyOver.lay.h = t2;
    let n2 = this.emptyOver.kids[0];
    this.emptyOver.lay.justify = n2 && n2.mh > t2 ? `start` : `center`;
  }
}, _t = class extends O {
  v;
  key = ``;
  constructor(e3, t2) {
    super(e3, {}), this.v = t2;
  }
  prepare() {
    let e3 = `${u.touch}|${u.narrow}`;
    e3 !== this.key && (this.key = e3, this.v.build());
  }
  intrinsic() {
    return n(() => this.prepare()), this.v.placeEmpty(), super.intrinsic();
  }
};
function vt(e3) {
  let t2 = [], n2 = /* @__PURE__ */ new Map();
  for (let i2 of e3) {
    if ((r[i2.id]?.stack ?? 1) <= 1) {
      t2.push(i2);
      continue;
    }
    let e4 = `${i2.id}|${+!!i2.bound}`, a2 = n2.get(e4);
    a2 === void 0 ? (n2.set(e4, t2.length), t2.push(i2)) : t2[a2] = { ...t2[a2], qty: t2[a2].qty + i2.qty };
  }
  return t2;
}
var yt = class {
  w;
  sortP;
  takeP;
  expanding = new x();
  bal;
  capRow;
  bar;
  capL;
  expand;
  over;
  overAsk = null;
  overOf = [];
  sort;
  sell;
  bank;
  helpHost;
  help = null;
  helpKey = ``;
  constructor(e3, t2, n2) {
    this.w = e3, this.sortP = t2, this.takeP = n2, e3.onDispose(() => this.expanding.done());
    let r2 = e3.root, i2 = u.narrow, a2 = $(), o2 = q(), s2 = o2 && d.w <= 360, c2 = (e4) => J(r2, e4 * (a2?.k ?? 1)), p2 = (e4) => Y(r2, e4 * (a2?.k ?? 1)), m2 = e3.foot.add(new B(r2, { grow: 1, shrink: 1 }, { width: () => e3.inner(), gap: a2 ? c2(a2.ftGap) : i2 ? 10 : 14, rowGap: a2 ? c2(a2.ftRow) : i2 ? 6 : 8, endLast: true, ...o2 ? { justify: `between` } : {} })), g2 = m2.add(new B(r2, {}, { width: () => e3.inner(), size: `shrink`, align: `center`, gap: a2 ? c2(a2.wGap) : i2 ? 14 : 10, rowGap: 6 })), _2 = a2 ? c2(a2.pic) : void 0;
    this.bal = [g2.add(new M(r2, {}, { flat: true, glyph: H.linhThach, label: l(`ui.money.linhThach`), amount: 0, pic: _2, tip: [l(`ui.money.linhThach`), l(`ui.money.ltTip`)] })), g2.add(new M(r2, {}, { flat: true, glyph: H.ngoc, label: l(`ui.money.ngoc`), amount: 0, pic: _2, tip: [l(`ui.money.ngoc`), l(`ui.money.ngocTip`)] })), g2.add(new M(r2, {}, { flat: true, glyph: H.khoa, label: l(`ui.money.khoa`), amount: 0, pic: _2, tip: [l(`ui.money.khoa`), l(`ui.money.khoaTip`)] }))];
    let y2 = g2.add(new We(r2, {}, a2 ? { pic: _2, go: c2(a2.exch), goIcon: c2(a2.exchIcon) } : {}));
    for (let e4 of [...this.bal, y2]) e4.numPx(a2 ? p2(a2.num) : u.short ? P(r2, 15) : r2.fs(`lg`));
    a2 && !s2 && m2.add(new E(r2, { w: c2(a2.sepW), h: c2(a2.sepH) }, `inv-foot-sep`, { r: 1, fill: ft }));
    let b2 = s2 ? m2.add(new B(r2, {}, { width: () => e3.inner(), gap: 6, justify: `between` })) : m2;
    this.capRow = b2.add(new O(r2, { dir: `row`, align: `center`, gap: a2 ? c2(a2.capGap) : 6 })), this.capRow.onTap(() => oe(e3.scene, A(this.capRow), ``, l(`ui.item.capacity`, { n: (f.inventory ?? []).length, max: V() }))), this.capRow.sound = false, this.bar = this.capRow.add(new Ae(r2, { w: a2 ? c2(a2.railW) : i2 ? 72 : 84 }, a2 ? c2(a2.railH) : i2 ? 10 : 14)), this.capL = this.capRow.add(new D(r2, {}, { px: a2 ? p2(a2.cap) : u.short ? P(r2, 15) : r2.fs(`lg`), weight: 800, color: k.title }, ``)), this.expand = this.capRow.add(new j(r2, a2 ? { w: c2(a2.plus), h: c2(a2.plus) } : {}, { size: u.row, variant: `line`, round: true, text: `+`, tip: l(`ui.item.expand`), ...a2 ? { px: p2(a2.plusPx) } : {} }, () => {
      v(`walletGet`, {}), ze(e3.scene, A(this.expand), this.expanding);
    }));
    let x2 = m2.add(o2 ? new B(r2, {}, { width: () => e3.inner(), gap: c2(Q.m.btnGap), rowGap: c2(Q.m.btnGap) }) : i2 ? new B(r2, {}, { width: () => e3.inner() - 16, gap: 6, rowGap: 6, justify: `end` }) : new B(r2, {}, { width: () => e3.inner(), gap: a2 ? c2(a2.btnGap) : 6, rowGap: 6, justify: `end`, size: `fit`, align: `center` }));
    this.helpHost = s2 ? b2 : x2;
    let S2 = a2 ? { variant: `line`, px: p2(a2.btnPx), iconSize: c2(a2.btnIcon), dims: { h: this.btnH(), pad: [0, c2(a2.btnPad)], gap: c2(a2.btnIg) } } : u.short ? { variant: `line`, px: P(r2, 14) } : { variant: `line`, size: u.ctl }, C2 = o2 ? { grow: 1 } : {};
    this.over = x2.add(new j(r2, {}, { size: u.row, icon: `swap-bag`, text: ``, ...S2 }, () => this.openOver())), this.sell = x2.add(tt(r2, { ...S2, skin: dt })), Object.assign(this.sell.lay, C2), this.sort = x2.add(new j(r2, C2, { size: u.row, icon: `sap-xep`, text: l(`ui.item.sort`), tip: l(`ui.item.sortTip`), ...S2 }, () => this.sortP.run(() => v(`sortBag`, {})))), this.bank = x2.add(new j(r2, C2, { size: u.row, icon: `locked-chest`, text: l(`ui.item.bank`), ...S2 }, () => {
      h.npc = { id: `thuKho`, kind: `bank` }, h.windows.inventory = false;
    }));
  }
  btnH() {
    let e3 = $();
    return e3 ? J(this.w.root, e3.btnH * e3.k) : 0;
  }
  openOver() {
    if (!f.overflow?.length || this.overAsk?.root.holder.active) return;
    let e3 = () => V() - (f.inventory ?? []).length, t2 = () => f.overflow ?? [];
    this.overAsk = Ne(this.w.scene, A(this.over), { width: 420, zoom: He(), wrapActions: true, medal: () => `swap-bag`, bare: !u.short, solo: u.short ? void 0 : { icon: `knapsack` }, title: () => l(`ui.item.overflow`, { n: t2().length }), confirmLabel: () => l(`ui.item.claimOverflow`), blocked: () => e3() <= 0 || this.takeP.on, why: () => l(`ui.item.overflowFull`), help: () => [l(`ui.item.overflow`, { n: t2().length }), [l(`ui.item.overflowNote`)]], body: (n2, r2, i2) => {
      let a2 = (f.inventory ?? []).length, o2 = V();
      if (n2.add(new O(r2, { dir: `row`, justify: `center` })).add(new D(r2, {}, { px: r2.fs(`md`), weight: 800, color: e3() <= 0 ? k.down : k.title }, l(`ui.item.overflowFree`, { n: t2().length, free: Math.max(0, e3()) }))), u.short) {
        let t3 = n2.add(new Ae(r2, {}, u.narrow ? 10 : 14));
        t3.value = o2 ? a2 / o2 : 0, e3() <= 0 && (t3.fill = [w.rose200, w.danger]);
      }
      let s2 = vt(t2()), c2 = i2 - 8, d2 = W((u.narrow && !u.short ? 41 : 52) * ae(), 6), { size: p2 } = d2(c2), m2 = n2.add(new ue(r2, {}, { max: () => (p2 + 6) * 3.5 })).content.add(new G(r2, { pad: [0, 8, 0, 0] }, { width: () => c2, fit: d2, gap: 6, make: (e4) => new z(r2, {}, { size: e4, k: 1, compare: true }) }));
      m2.sync(s2.length, (e4, t3) => {
        e4.item = s2[t3];
      }), U(m2.cells, 1.5);
    }, onconfirm: () => {
      let e4 = t2().length;
      this.takeP.run(() => {
        b(), v(`claimOverflow`, {});
      }, { until: () => (f.overflow?.length ?? 0) < e4 }), se();
    } });
  }
  sync() {
    let e3 = this.w.root, t2 = (f.inventory ?? []).length, n2 = V(), r2 = n2 - t2, i2 = f.bagExtra ?? 0;
    [[`linhThach`, `ltTip`, f.linhThach ?? 0], [`ngoc`, `ngocTip`, y.wallet.ngoc], [`khoa`, `khoaTip`, y.wallet.khoa]].forEach(([e4, t3, n3], r3) => this.bal[r3].set({ amount: n3, label: l(`ui.money.${e4}`), tip: [l(`ui.money.${e4}`), l(`ui.money.${t3}`)], wait: e4 !== `linhThach` && !y.walletLoaded })), this.bar.value = n2 ? t2 / n2 : 0, this.bar.fill = r2 <= 0 ? [w.rose200, w.danger] : r2 <= 5 ? [w.gold300, w.warn] : [w.gold200, w.gold400], this.capL.text = `${t2}/${n2}`, this.capL.style({ color: r2 <= 0 ? k.down : r2 <= 5 ? k.warn : k.title });
    let a2 = f.overflow ?? [];
    this.over.shown = a2.length > 0, this.over.set({ text: l(`ui.item.overflow`, { n: a2.length }), busy: this.takeP.on });
    let o2 = this.overAsk;
    o2 && a2 !== this.overOf && (o2.root.holder.active ? a2.length ? o2.refresh() : ce(o2.root) : this.overAsk = null), this.overOf = a2;
    let s2 = n2 >= 240;
    this.expand.set({ tip: l(`ui.item.expand`), busy: this.expanding.on, disabled: s2, reason: s2 ? l(`ui.item.expandMax`, { max: n2 }) : `` }), this.sort.set({ text: l(`ui.item.sort`), tip: l(`ui.item.sortTip`), busy: this.sortP.on }), this.sell.set({ text: l(`ui.grind.quickSell`) }), this.bank.set({ text: l(`ui.item.bank`) });
    let c2 = this.btnH();
    if (c2) for (let e4 of [this.over, this.sell, this.sort, this.bank]) e4.lay.h = c2;
    let d2 = I(), p2 = [l(`ui.item.help.tap`), l(`ui.item.help.drag`), ...u.touch ? [] : [l(`ui.item.help.mouse`)], ...d2 ? [l(`ui.item.help.shop`)] : [], l(`ui.item.expandTip`, { step: 8, max: 240 })], m2 = p2.join(`|`);
    if (m2 !== this.helpKey) {
      this.helpKey = m2, this.help && this.helpHost.remove(this.help);
      let t3 = $();
      this.help = this.helpHost.add(new N(e3, {}, l(`ui.win.inventory`), p2, t3 ? J(e3, t3.help * t3.k) : u.narrow ? 28 : u.dev === `tablet` ? 30 : 32));
    }
  }
};
export { at as win };
