// Thiên Kiếp Lục — src/game/windows/TreasureGachaWindow.js
import { $ as e, U as t } from "../core/client.js";
import { shopAvailabilityMessage } from "../core/shopPurchase.js";
import { As as n, io as r, lg as i, sn as a } from "../data/maps.js";
import { o } from "../data/traits.js";
import { wt as s } from "../data/liveops.js";
import { t as c } from "../shared/validate.js";
import { o as l } from "../network/track.js";
import { n as u, o as d } from "../data/artIndex.js";
import { S as f, _ as p, d as m, f as h, v as g } from "../core/i18nTranslator.js";
import { i as _, r as v, u as ee } from "../core/gameSessionStore.js";
import { t as y } from "../screens/screenView.js";
import { d as b, f as x } from "../core/windowManagerStore.js";
import { nt as S } from "../hud/BossDamageRankingHud.js";
import "../data/shared.js";
import { a as te } from "../core/indexClient.js";
import { $r as ne, Qr as C, Xr as re, Yo as ie, Zr as ae, a as oe, o as se, qo as w } from "../network/net.js";
import { u as treasurePixelRatio } from "../core/assets.js";
import { Q as T, dt as ce, i as E, n as D, r as O, rt as k, tt as A } from "../ui/canvasFlexLayoutNode.js";
import { r as le } from "../ui/parts.js";
import { F as ue, M as j, c as M } from "../ui/pop.js";
import { a as de, c as fe, r as pe } from "../ui/scroll.js";
import { S as me, j as he, l as ge, m as _e, o as N, t as P } from "../ui/canvasButtonsAndInputs.js";
import { F as ve, I as ye, K as be, Ot as F, Q as I, U as xe, V as Se, Y as Ce, at as we, d as Te, et as Ee, it as De, jt as L, k as R, m as z, ot as Oe, v as B, yt as V, zt as ke } from "../ui/window.js";
import { F as Ae, G as je, I as H, N as Me, P as Ne, X as U, _ as W, a as Pe, b as Fe, g as Ie, m as G, o as K, v as Le, yi as Re } from "../data/itemsAndEquipmentCatalog.js";
import { t as ze } from "../data/money.js";
import { i as q } from "../ui/mauPick.js";
import { t as Be } from "../data/collection.js";
import { n as Ve } from "../ui/plate.js";
import { u as J } from "../engine/char.js";
import { r as He } from "../core/nav.js";
import { t as Ue } from "../data/shopAsk.js";
import { t as We } from "./CharacterEquipmentWindow.js";
import { l as Ge } from "../shared/parts.v4.js";
import { n as Ke, r as qe, t as Y } from "../shared/ware.js";
import { touchUnits } from "../ui/touchUiMetrics.js";

function reserveMobileTreasureSidebar(nav) {
  if (!g.touch || !g.narrow) return nav;
  for (const row of nav.btns) {
    row.lay.minH = touchUnits(nav.root, 44, treasurePixelRatio, row.lay.minH ?? 0);
    row.tapFloor = true;
    row.tapMin = Math.max(row.tapMin ?? 0, 44);
  }
  return nav;
}

function Je() {
  return e({ tab: `hot`, pay: `ngoc`, days: 7 });
}
function Ye(e2, r2, l2, u2, d2, f2) {
  let y2 = e2.root, b2 = g.short, se2 = Math.min(...o.map((e3) => e3.mult)) / 100, j2 = Math.max(...o.map((e3) => e3.mult)) / 100, fe2 = r2.add(new We(y2, { dir: `col`, align: `stretch` }, (e3) => Math.max(e3, u2()))), pe2 = fe2.add(new O(y2, { dir: `col`, align: `stretch` }));
  pe2.add(new _e(y2, {}, { rows: 4, retry: ae }));
  let he2 = fe2.add(new O(y2, { dir: `col`, align: `stretch`, gap: b2 ? 6 : 8, grow: 1 })), N2 = g.narrow || l2() < 420, be2 = b2 ? 170 : N2 ? 236 : 196, F2 = g.narrow && !b2, L2 = (e3) => Oe(y2, e3), z2 = (e3) => De(e3, y2), B2 = he2.add(new Be(y2, { dir: `col`, align: `stretch`, gap: b2 ? 2 : 3, minH: F2 ? De(250, y2) : be2, grow: +!F2, pad: N2 ? [10, 12, 12, 12] : b2 ? [8, 12, 8, 12] : [10, 22, 10, 20] }));
  B2.add(new J(y2, { abs: { x: 0, y: 0 } }, ye(2), i[2]?.color));
  let Ae2 = B2.add(new O(y2, { dir: `row`, align: `center`, gap: 8 }));
  Ae2.add(new D(y2, {}, { ...ue(b2 ? y2.fs(`md`) : F2 ? L2(19) : N2 ? y2.fs(`lg`) : we(y2, 28), `#ffffff`, 5), weight: 900 }, p(`ui.ltExchange.title`))), Ae2.add(new xe(y2, {}, p(`ui.ltExchange.title`), () => [[`gems`, p(`ui.ltExchange.rule`)], [`vip-crown`, p(`ui.ltExchange.vipSub`)]], b2 ? 22 : 26));
  let je2 = B2.add(new O(y2, { dir: `row`, align: `center`, gap: 8 })), H2 = je2.add(new O(y2, {})), Me2 = je2.add(new V(y2, { shrink: 1 }, ue(b2 ? y2.fs(`xs`) : F2 ? L2(10) : y2.fs(`sm`), T.gold200, 3), ``, 1.25)), Ne2 = ``, Pe2 = B2.add(new O(y2, { dir: `row`, align: `center`, gap: N2 ? 6 : 14, grow: 1 }));
  Pe2.add(new O(y2, N2 ? { dir: `col`, align: `center`, justify: `center`, w: F2 ? z2(118) : 100, shrink: 0 } : { dir: `col`, align: `center`, justify: `center`, grow: 0.42, shrink: 1, w: 0, basis0: true })).add(new ke(y2, `gems`, b2 ? 84 : F2 ? z2(112) : N2 ? 96 : 120));
  let Fe2 = Pe2.add(new O(y2, { dir: `col`, align: `center`, justify: `center`, gap: b2 ? 3 : 6, grow: N2 ? 1 : 0.58, shrink: 1, w: 0, basis0: true })), Ie2 = Ce(Fe2, { value: ``, cap: p(`ui.money.linhThach`), size: b2 ? `md` : `lg`, align: `center` }), G2 = F2 ? B2.add(new O(y2, { dir: `col`, align: `stretch`, gap: 4 })) : Fe2, K2 = G2.add(Ve(y2, { dir: `row`, align: `center`, justify: `center`, gap: 6, pad: b2 ? [2, 10] : [4, 14] })), Re2 = K2.add(new D(y2, { shrink: 1 }, { px: b2 ? y2.fs(`xs`) : F2 ? L2(10.5) : y2.fs(`sm`), weight: 700, color: A.sub }, p(`ui.ltExchange.result`))), He2 = K2.add(new D(y2, {}, { px: b2 ? y2.fs(`sm`) : F2 ? L2(12) : y2.fs(`md`), weight: 900, color: A.value }, ``)), Ue2 = K2.add(new E(y2, { dir: `row`, align: `center`, pad: [1, 7] }, `ltx-mult`, { r: k.pill, fill: [[0, T.rose500], [1, T.rose600]], drop: [[1, 0, ce(0.2)]] })).add(new D(y2, {}, { px: y2.fs(`sm`), weight: 900, color: `#ffffff` }, ``)), Ge2 = G2.add(new P(y2, { pad: [b2 ? 2 : 4, 0, 0, 0] }, { size: b2 || N2 ? g.ctl : `lg`, variant: `gold`, text: p(`ui.ltExchange.confirm`), ...b2 || F2 || N2 ? {} : { dims: { minW: 230 } } }, Z)), Ke2 = G2.add(new V(y2, {}, { ...ue(F2 ? L2(10) : y2.fs(`xs`), `#ffffff`, 3), align: `center` }, ``, 1.3)), qe2 = G2.add(new V(y2, {}, { ...ue(F2 ? L2(10) : y2.fs(`xs`), `#ffffff`, 3), align: `center` }, p(`ui.ltExchange.reset`), 1.3)), Y2 = l2() >= 520, Je2 = he2.add(new O(y2, { dir: Y2 ? `row` : `col`, align: Y2 ? `start` : `stretch`, gap: Y2 ? 22 : 10, shrink: 0 })), Ye2 = Y2 ? { grow: 1, shrink: 1, w: 0, basis0: true } : {}, Xe2 = Je2.add(new O(y2, { dir: `col`, align: `stretch`, gap: 6, ...Ye2 }));
  I(Xe2, p(`ui.ltExchange.rates`), F2 ? 13.5 : void 0);
  let Ze2 = Xe2.add(new Te(y2, {}, { cols: o.length, gap: b2 ? 6 : 8, stretch: true, width: () => Y2 ? (l2() - 22) / 2 : l2() })), Qe2 = Math.max(...o.map((e3) => e3.mult)), $e2 = o.map((e3) => {
    let [t2, n2] = q(e3.mult === Qe2), r3 = Ze2.add(new E(y2, { dir: `col`, align: `center`, gap: 1, pad: b2 ? [3, 0] : [4, 0, 4, 0] }, t2, n2));
    b2 || r3.add(new ke(y2, `gems`, F2 ? z2(20) : g.narrow ? 20 : 22)), r3.add(new D(y2, {}, { px: F2 ? L2(14) : g.narrow ? y2.fs(`md`) : we(y2, 18), weight: 900, color: e3.mult > 100 ? T.navy900 : T.ink900 }, `×${m(e3.mult / 100)}`));
    let i2 = r3.add(new D(y2, {}, { px: F2 ? L2(10.5) : y2.fs(`sm`), weight: 800, color: A.value }, ``));
    return r3.add(new D(y2, {}, { px: F2 ? L2(9.5) : y2.fs(`xs`), weight: 700, color: A.sub }, h(e3.weight))), i2;
  }), X2 = n.length - 1, et = Xe2.add(new E(y2, { dir: `row`, align: `center`, gap: 8, pad: g.narrow ? [4, 10, 4, 6] : [5, 12, 5, 8] }, `mau-chip`, Se));
  et.add(new le(y2, F2 ? z2(18) : g.narrow ? 22 : 26, `vip-crown`));
  let tt = et.add(new V(y2, { grow: 1, shrink: 1 }, { px: F2 ? L2(11) : g.narrow ? y2.fs(`xs`) : y2.fs(`sm`), weight: 700, color: T.ink900 }, ``, 1.3));
  et.add(new ge(y2, { w: 12, h: 12, shrink: 0 }, me(e2.scene, T.navy800, y2.k))), et.onTap(() => Le(Math.min(X2, ie() + 1)));
  let nt = Je2.add(new O(y2, { dir: `col`, align: `stretch`, gap: 2, ...Ye2 }));
  I(nt, `${p(`ui.money.linhThach`)} · ${p(`ui.itemInfo.from`)}`, F2 ? 13.5 : void 0);
  let rt = [];
  for (let e3 of U().src.filter((e4) => e4.icon !== `treasure-pavilion`)) {
    let t2 = nt.add(new O(y2, { dir: `row`, align: `center`, gap: 10 }));
    t2.add(new E(y2, { w: b2 ? 30 : F2 ? z2(32) : 36, h: b2 ? 30 : F2 ? z2(32) : 36, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `ltx-src-disc`, { r: k.pill, fill: [[0, `#ffffff`], [1, T.sky100]], drop: [[2, 0, ce(0.14)]] })).add(new le(y2, b2 ? 20 : F2 ? z2(24) : 26, e3.icon)), t2.add(new V(y2, { grow: 1, shrink: 1 }, { px: F2 ? L2(12) : g.narrow ? y2.fs(`sm`) : we(y2, 15), weight: 700, color: A.title }, e3.text, 1.3)), e3.run && rt.push(t2.add(new P(y2, { shrink: 0 }, { size: g.row, variant: `line`, text: p(`ui.npc.go`) }, e3.run)));
  }
  function Z() {
    let t2 = C.view;
    if (C.pending) {
      ne();
      return;
    }
    if (!t2) {
      ae();
      return;
    }
    if (t2.used >= t2.cap) {
      f2();
      return;
    }
    let n2 = d2() === `khoa` ? `khoa` : `ngoc`, r3 = w.wallet[n2];
    if (r3 < t2.price) {
      W(n2);
      return;
    }
    ve(e2.scene, de(Ge2), { title: p(`ui.ltExchange.title`), icon: `gems`, price: t2.price, cur: n2, have: r3, confirmLabel: p(`ui.ltExchange.confirm`), body: (e3, n3, r4, i2) => {
      e3.add(R(n3, i2, p(`ui.ltExchange.range`, { min: m(t2.base * se2), max: m(t2.base * j2), cur: p(`ui.money.linhThach`) }), A.title, { weight: 700 }));
    }, onconfirm: () => {
      M(), re(n2);
    } });
  }
  let Q = ``;
  return e2.watch(() => {
    let e3 = C.view, n2 = C.result, r3 = C.pending, i2 = r3?.pay ?? (d2() === `khoa` ? `khoa` : `ngoc`), l3 = w.wallet[i2], u3 = ee(), f3 = v.linhThach ?? 0;
    te.sec, C.revision, x.connection;
    let h2 = _(), ne2 = `${h2 ? a(h2) : 0}:${ie()}`;
    e3 && !r3 && (e3.day !== s(`day`, u3) || Q && Q !== ne2) && t(ae), Q = ne2, t(() => {
      if (pe2.shown = !e3, he2.shown = !!e3, !e3) return;
      let t2 = f3 + e3.base * j2 > c, a2 = p(i2 === `khoa` ? `ui.money.khoa` : `ui.money.ngoc`);
      Ie2.value.text = `${S(e3.base * se2)} – ${S(e3.base * j2)}`;
      let s2 = Math.max(0, e3.cap - e3.used);
      Me2.text = p(`ui.ltExchange.left`, { left: s2, cap: e3.cap }), `${s2}/${e3.cap}` !== Ne2 && (Ne2 = `${s2}/${e3.cap}`, H2.clear(), H2.add(Ee(y2, s2, e3.cap, b2 ? 12 : g.narrow ? 14 : 20, 10))), qe2.text = p(`ui.ltExchange.reset`), Re2.text = p(`ui.ltExchange.result`), Ie2.cap.text = p(`ui.money.linhThach`);
      for (let e4 of rt) e4.set({ text: p(`ui.npc.go`) });
      o.forEach((t3, n3) => {
        $e2[n3].text = S(e3.base * t3.mult / 100);
      }), tt.text = p(`ui.ltExchange.vipValue`, { n: e3.cap }), K2.shown = !!n2, n2 && (He2.text = m(n2.total), Ue2.text = `×${m(n2.mult / 100)}`);
      let u4 = e3.used >= e3.cap, d3 = !oe.room || x.connection !== `ok`, h3 = !!r3 && Date.now() - C.pendingAt < 1200;
      Ke2.shown = !!r3 || t2 || l3 < e3.price || d3, Ke2.text = r3 ? p(`ui.ltExchange.pendingWallet`, { cur: p(r3.pay === `khoa` ? `ui.money.khoa` : `ui.money.ngoc`) }) : t2 ? p(`ui.ltExchange.full`) : d3 ? p(`ui.conn.retrying`) : p(`ui.ltExchange.lack`, { n: m(Math.max(0, e3.price - l3)), cur: a2 }), Ke2.style({ color: t2 || !r3 && l3 < e3.price ? T.rose200 : `#ffffff` }), Ge2.set({ icon: r3 || u4 || l3 < e3.price ? `` : ze[i2], text: r3 ? p(`ui.ltExchange.retry`) : u4 ? p(`ui.ltExchange.unlimited`) : l3 < e3.price ? p(i2 === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`) : p(`ui.ltExchange.actionPay`, { n: m(e3.price), cur: a2 }), busy: h3, disabled: d3 || !r3 && !u4 && t2, reason: d3 ? p(`ui.conn.retrying`) : t2 ? p(`ui.ltExchange.full`) : void 0 });
    });
  }), fe2;
}
var Xe = [[`hot`, `limit`, `pack`, `vip`], [`card`, `mat`, `pill`, `ltExchange`], [`gear`, `pet`, `sword`, `avatar`, `home`]], Ze = [`hot`, `grow`, `look`], Qe = { id: `treasure`, title: () => p(`ui.win.treasure`), icon: `shop`, width: 920, phoneFrame: 634, get tall() {
  return g.dev === `tablet`;
}, get maxHeight() {
  return g.dev === `tablet` ? 760 : void 0;
}, make: X }, $e = class extends O {
  tx;
  at = -1;
  constructor(e2, t2) {
    super(e2, { dir: `row`, align: `center`, justify: `end`, gap: 8, grow: 1, shrink: 1 }), this.tx = this.add(new j(e2, { shrink: 1 }, { px: t2, weight: 800, color: A.down, align: `right` }, 1.3, 2));
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.kids[1], a2 = Math.max(40, n2 - (i2 ? i2.mw + 8 : 0));
    Math.abs(a2 - this.at) > 0.5 && (this.at = a2, this.tx.setWrap(a2), Re(this)), super.arrange(e2, t2, n2, r2);
  }
};
function X(e2) {
  let n2 = e2.root, i2 = Je(), a2 = new Pe();
  e2.onDispose(() => a2.done()), e2.onOpen(() => {
    se(`shopInfo`, {}), se(`walletGet`, {}), ae();
  }), e2.onOpen(() => {
    se(`shopInfo`, {});
    i2.tab === `ltExchange` && ae();
  }, 1e4), e2.watch(() => {
    let e3 = C.focus, n3 = w.geoOff.includes(`ltExchange`);
    t(() => {
      e3 && (n3 || (i2.tab = `ltExchange`), C.focus = false), n3 && i2.tab === `ltExchange` && (i2.tab = `hot`);
    });
  }), e2.watch(() => {
    let e3 = w.shopView;
    e3 && t(() => {
      i2.tab = e3, w.shopView = ``;
    });
  }), e2.watch(() => {
    let e3 = i2.tab;
    t(() => l(`shop_view`, { shop_tab: e3, source_screen: y(`tran_bao_cac`) }));
  });
  let o2 = g.short, s2 = g.narrow, c2 = s2 && !o2, m2 = e2.body.content, h2 = !o2 && d(`art/win-treasure`);
  h2 && (m2.lay.pad = c2 ? [0, 5, 10, 5] : [0, 14, 14, 14]);
  const shopNotice = m2.add(new V(n2, { shrink: 0 }, { px: n2.fs(`xs`), weight: 600, color: A.sub }, ``, 1.3));
  e2.watch(() => {
    const message = shopAvailabilityMessage(w.shop);
    t(() => { shopNotice.text = message; shopNotice.shown = !!message; });
  });
  let _2 = Ge(e2, 760), v2 = _2 <= 560 && !c2, ee2 = c2 ? Math.min(1, _2 / 595) : 1, x2 = (e3) => c2 ? e3 / 0.6075 * ee2 : e3, S2 = (e3) => qe(n2, c2 ? e3 * ee2 : e3), ne2 = [`ngoc`, `khoa`, `phieu`], re2 = (e3, t2, r2, a3 = {}) => {
    let s3 = t2 && !o2, l2 = e3.add(new O(n2, { dir: `row`, align: s3 && c2 ? `end` : `center`, gap: s3 && c2 ? x2(4.7) : 10, ...a3 })), u2 = s3 ? { ...ue(S2(c2 ? 14.1 : 16.8), `#ffffff`, 3), weight: 800 } : { px: n2.fs(`xs`), weight: 500, color: A.sub }, d2 = s3 && c2 ? l2.add(new O(n2, { dir: `col`, align: `center`, gap: x2(1) })) : l2;
    d2.add(new D(n2, {}, u2, p(`ui.treasure.payLabel`)));
    let f2 = s3 && !c2 ? l2.add(new O(n2, { dir: `row`, align: `center`, gap: 6, dx: 3.5 })) : d2, m3 = r2 ? null : f2.add(new D(n2, { shrink: 1 }, { ...u2, ...s3 ? { color: T.gold200 } : { weight: 800, color: A.title } }, p(`ui.money.${i2.pay}`))), h3 = o2 ? { px: n2.fs(`xs`), h: 24, pad: 8, gap: 4, icon: 16 } : c2 ? { px: S2(11.2), h: x2(18), pad: x2(r2 ? 4 : 3.5), gap: x2(2.5), icon: x2(11) } : { px: S2(10.8), h: 30, pad: r2 ? 9.5 : 8, gap: 6, icon: 16 }, g2 = f2.add(new be(n2, { shrink: 0, gap: c2 ? x2(3.6) : 11 }, ne2.map((e4) => [e4, r2 ? p(`ui.money.${e4}`) : ``, ze[e4]]), i2.pay, (e4) => {
      i2.pay = e4;
    }, { size: `sm`, look: `soft`, r: c2 ? k.xl : k.lg, fit: h3, iconNode: (e4, t3) => new ke(n2, e4, t3) })), _3 = l2.add(new xe(n2, {}, p(`ui.treasure.payLabel`), [[`tien-ngoc`, p(`ui.treasure.noteNgoc`)], [`ngoc-khoa`, p(`ui.treasure.noteKhoa`)]], o2 ? 24 : c2 ? Math.round(x2(22.7)) : 30));
    return c2 && (_3.tapMin = 40), { row: l2, sync: () => {
      g2.value = i2.pay, m3 && (m3.text = p(`ui.money.${i2.pay}`));
    } };
  }, ie2 = (t2, n3, r2, i3 = {}) => {
    let a3 = re2(t2, n3, true, i3);
    return a3.row.measure(), a3.row.mw > r2 && (t2.remove(a3.row), a3 = re2(t2, n3, false, i3)), e2.watch(a3.sync), a3.row;
  }, oe2 = { pay: () => i2.pay, picSize: o2 ? 56 : s2 ? 60 : 72, slim: v2, k: ee2, busy: (e3) => a2.busy(e3), goVip: Le, ask: (e3, t2) => ct(e3, t2), ...h2 && { days: () => i2.days, dense: true } }, ce2 = `art/win-treasure-tam-${c2 ? `m` : `d`}`, E2 = d(ce2) ? ce2 : `art/win-treasure`, le2 = c2 ? { pic: { cx: x2(132), y: x2(40.4), s: x2(86) }, x: x2(178.7), maxW: x2(186), nameY: x2(56.3), limY: x2(76.5), limDx: x2(3.6), btnY: x2(87.4), btnDx: x2(1.8), name: S2(20.8), lim: S2(13.6), num: S2(19), btn: { w: x2(89.5), h: x2(24.5), icon: x2(16), gap: x2(5) } } : { pic: { cx: 107, y: 28, s: 135 }, x: 176, maxW: 250, nameY: 71.6, limY: 108.75, limDx: 11.5, btnY: 127.5, btnDx: 13, name: S2(30), lim: S2(18), num: S2(26), btn: { w: 137, h: 37.5, icon: 23, gap: 10 } }, j2 = null, M2 = null, me2 = ``, ge2 = (e3, t2) => {
    let r2 = e3.add(new Be(n2, { h: c2 ? x2(130) + 2 * Math.max(0, he(n2, `xs`) - x2(18)) : x2(185), shrink: 0 })), i3 = c2 ? [5, 5] : [0, 14], a3 = r2.arrange.bind(r2);
    return r2.arrange = (e4, t3, n3, r3) => {
      j2 && (j2.lay.w = n3 + i3[0] + i3[1], j2.lay.h = r3), a3(e4 - i3[0], t3, n3 + i3[0] + i3[1], r3);
    }, r2.add(new z(n2, { abs: { x: 0, y: 0 } }, { url: u(E2), focus: [0.5, 0.5], key: `tbc-front-${c2 ? `m` : `d`}` })), j2 = r2.add(new Y(n2, le2, oe2)), j2.shown = false, c2 || ie2(r2, true, t2, { abs: { r: 7, y: 10 } }), ve2 = r2.add(new O(n2, { abs: c2 ? { x: x2(6), b: x2(6) } : { x: 14, b: 12 } })), r2;
  }, ve2 = null, ye2 = h2 && c2 ? ge2(m2, _2 - 12) : null;
  ye2 && ie2(m2, false, _2 - 12, { justify: `center`, pad: [4, 0, 0, 0] });
  let I2 = m2.add(new We(n2, v2 ? { dir: `col`, align: `stretch`, gap: 8 } : { dir: `row`, align: `stretch`, gap: c2 ? 1 : h2 ? 0 : 12, ...c2 && { pad: [7.5, 0, 0, 0] } }, () => e2.bodyMax(I2))), Se2 = v2 ? 0 : c2 ? 1 : h2 ? 0 : 12, Ce2 = [...w.geoOff.includes(`ltExchange`) ? [] : [[`ltExchange`, p(`ui.ltExchange.title`), `gems`]], ...r.map((e3) => [e3.id, p(`ui.treasure.tab.${e3.id}`), K[e3.id] ?? `shop`])], we2 = (e3) => {
    let t2 = Xe.flat().indexOf(e3);
    return t2 < 0 ? 99 : t2;
  }, Ee2 = [...Ce2].sort((e3, t2) => we2(e3[0]) - we2(t2[0])), De2 = {};
  Xe.forEach((e3, t2) => {
    let n3 = e3.find((e4) => Ee2.some((t3) => t3[0] === e4));
    n3 && (De2[n3] = p(`ui.treasure.group.${Ze[t2]}`));
  });
  let R2, Oe2 = 0;
  if (v2) R2 = I2.add(new He(n2, {}, { items: Ee2, value: i2.tab, row: true }, (e3) => {
    i2.tab = e3;
  }));
  else {
    let e3 = I2.add(new pe(n2, { w: o2 ? 120 : 164, grow: 0, shrink: 0 }, { gutter: false, content: { dir: `col`, align: `stretch`, pad: [c2 ? 5 : h2 ? 8 : 0, 6, 0, 0] } }));
    R2 = e3.content.add(new He(n2, h2 && !c2 ? { minW: 165 } : {}, { items: Ee2, value: i2.tab, heads: De2, wrap: true, ...h2 && !c2 && { fit: { s: 34, h: 37.5, ix: 4, tx: 49, fs: n2.fs(`md`), sub: n2.fs(`xs`), lh: 1.2, gap: 4.8 } } }, (e4) => {
      i2.tab = e4;
    }));
    reserveMobileTreasureSidebar(R2), R2.measure(), Oe2 = e3.lay.w = o2 ? Math.min(Math.round(_2 * 0.18), Math.ceil(R2.mw) + 6) : Math.min(180, Math.max(h2 && !c2 ? 0 : 164, Math.ceil(R2.mw) + 6));
  }
  e2.watch(() => {
    R2.value = i2.tab;
  });
  let V2 = c2 ? [2, 8, 4, 2] : h2 ? [2, 2, 4, 16] : [2, 8, 2, 2], U2 = () => (e2.inner() > 40 ? e2.inner() : _2) - (v2 ? 0 : Oe2 + Se2) - V2[1] - V2[3], W2 = h2 && !c2 ? I2.add(new O(n2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0, gap: 12 })) : null, q2 = W2 ? ge2(W2, U2() + V2[1] + V2[3] - 40) : ye2, Ve2 = (W2 ?? I2).add(new pe(n2, { grow: 1, shrink: 1, ...v2 || W2 ? { h: 0 } : { w: 0 } }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: V2 } })), J2 = Ve2.content, Qe2 = o2 || !h2 ? ie2(J2, false, U2()) : null, X2 = J2.add(new O(n2, { dir: `col`, align: `stretch` })), et = !o2 && (v2 || g.narrow || U2() < 362), tt = (e3) => o2 ? { cols: 4, gap: 8, width: U2 } : c2 ? { cols: 2, gap: 10, rowGap: 9, width: U2 } : et ? { cols: 2, gap: 12, rowGap: 22, width: U2 } : { min: e3 === `card` ? 150 : 124, gap: 12, rowGap: h2 ? 14 : 22, width: U2 }, nt = Ye(e2, J2, U2, () => Math.max(80, e2.bodyMax(I2) - (v2 ? R2.mh + 8 : 0) - (W2 && q2 ? q2.mh + 12 : 0) - (Qe2 ? Qe2.mh + 10 : 0) - (c2 ? 6 : 0) - 4), () => i2.pay, () => {
    i2.tab = `hot`;
  }), rt = ``, Z = /* @__PURE__ */ new Map(), Q = null;
  e2.watch(() => {
    let r2 = i2.tab, o3 = w.shop.loaded, s3 = o3 && r2 !== `ltExchange` ? Me(r2) : [], l2 = w.shopItem ? s3.find((e3) => H(e3)?.id === w.shopItem) : void 0;
    if (l2 && !l2.pay.includes(i2.pay)) {
      t(() => {
        i2.pay = l2.pay[0];
      });
      return;
    }
    let u2 = s3.filter((e3) => e3.pay.includes(i2.pay)), d2 = je(u2);
    te.sec, w.wallet, w.shop.buys, i2.pay, i2.days, a2.p.on, a2.id, w.shopItem, f.locale, t(() => {
      let t2 = r2 === `ltExchange` ? `exchange` : o3 ? u2.length ? `shelf` : `empty:${r2}:${s3.length ? i2.pay : ``}` : `load`, a3 = j2 && t2 === `shelf` && r2 !== `card` && d2.length > 1 ? d2[0] : null, l3 = a3 ? d2.slice(1) : d2;
      if (t2 !== rt) {
        if (rt = t2, X2.clear(), X2.shown = t2 !== `shelf` && t2 !== `exchange`, nt.shown = t2 === `exchange`, t2 === `load`) X2.add(new _e(n2, {}, { rows: 4, retry: () => se(`shopInfo`, {}) }));
        else if (t2 !== `shelf` && t2 !== `exchange`) {
          let e3 = Fe(r2 === `ltExchange` ? `hot` : r2), t3 = [`ngoc`, `khoa`, `phieu`].filter((e4) => e4 !== i2.pay && s3.some((t4) => t4.pay.includes(e4))), a4 = X2.add(new N(n2, {}, t3.length ? { glyph: ze[i2.pay], title: p(`ui.treasure.emptyPay`, { cur: p(`ui.money.${i2.pay}`) }) } : { glyph: `treasure-pavilion`, title: p(e3 ? `ui.treasure.homeLocked` : `ui.treasure.empty`), hint: e3 ? void 0 : p(r2 === `avatar` ? `ui.treasure.emptyAvatar` : `ui.treasure.emptyHint`) }));
          if (t3.length) for (let e4 of t3) a4.act.add(new P(n2, {}, { size: g.ctl, variant: `line`, icon: ze[e4], text: p(`ui.money.${e4}`) }, () => {
            i2.pay = e4;
          }));
          else r2 === `avatar` ? a4.act.add(new P(n2, {}, { size: g.ctl, variant: `line`, icon: `person`, text: p(`ui.win.avatar`) }, () => b(`avatar`, true))) : r2 !== `hot` && a4.act.add(new P(n2, {}, { size: g.ctl, variant: `line`, icon: `flame`, text: p(`ui.treasure.goHot`) }, () => {
            i2.tab = `hot`;
          }));
        }
      }
      let m3 = t2 === `shelf` ? Z.get(r2) ?? null : null;
      if (Q && Q !== m3 && (Q.pos = Ve2.pos, Q.grid.shown = false), t2 === `shelf`) {
        let t3 = m3;
        if (t3) Z.delete(r2), Z.set(r2, t3);
        else {
          t3 = { grid: J2.add(new Te(n2, {}, tt(r2))), cards: [], keys: ``, pos: 0 }, Z.set(r2, t3);
          for (let [e3, n3] of Z) {
            if (Z.size <= L()) break;
            n3 !== t3 && (Z.delete(e3), J2.remove(n3.grid));
          }
        }
        let i3 = `${f.locale}|${l3.map((e3) => e3.key).join(`,`)}`, o4 = t3.grid;
        i3 !== t3.keys && (t3.keys = i3, o4.clear(), t3.cards = l3.map((e3) => o4.add(new Ke(n2, e3, oe2))));
        let s4 = Q !== t3;
        s4 && (o4.shown = true, t3.pos ? Ve2.restore(t3.pos) : Ve2.toStart()), Q = t3;
        let c3 = t3.cards;
        for (let e3 of c3) e3.sync();
        let u3 = w.shopItem, d3 = u3 ? c3.find((e3) => H(e3.ware.list[0])?.id === u3) : void 0;
        if (u3 && a3 && H(a3.list[0])?.id === u3) {
          w.shopItem = ``;
          let t4 = j2;
          e2.scene.events.once(`postupdate`, () => {
            t4.c.active && ct(a3.list[0], t4);
          });
        }
        let p2 = () => F(d3, () => {
          fe(d3, true), e2.scene.events.once(`postupdate`, () => {
            d3.c.active && ct(d3.ware.list[0], d3);
          });
        });
        u3 && (w.shopItem = ``, d3 && (s4 ? e2.scene.events.once(`postupdate`, () => {
          d3.c.active && p2();
        }) : p2()));
      } else Q = null;
      if (j2) {
        j2.set(a3), j2.sync();
        let e3 = x2(c2 ? a3 ? 130 : 74 : a3 ? 185 : 103);
        q2 && Math.abs((q2.lay.h ?? 0) - e3) > 0.5 && (q2.lay.h = e3, Re(q2));
      }
      if (ve2) {
        let e3 = r2 === `card` && t2 === `shelf` ? d2.find((e4) => e4.list.length > 1) : void 0, a4 = e3 ? e3.list.map(G) : [], o4 = `${a4.join(`,`)}|${f.locale}`;
        if (o4 !== me2 && (me2 = o4, ve2.clear(), M2 = null, a4.length)) {
          a4.includes(i2.days) || (i2.days = a4[0]);
          let e4 = c2 ? { px: S2(11.2), h: x2(18), pad: x2(4), gap: x2(2.5) } : { px: S2(10.8), h: 30, pad: 9.5, gap: 6 };
          M2 = ve2.add(new be(n2, { gap: c2 ? x2(4.3) : 11 }, a4.map((e5) => [String(e5), p(`ui.treasure.days`, { n: e5 }), `hourglass`]), String(i2.days), (e5) => {
            i2.days = +e5;
          }, { size: `sm`, look: `soft`, r: c2 ? k.xl : k.lg, fit: { ...e4, icon: c2 ? x2(11.5) : 16 } }));
        }
        M2 && (M2.value = String(i2.days));
      }
      st(u2);
    });
  });
  let it = e2.foot;
  it.lay.gap = 8, it.add(new B(n2, c2 ? { gap: 12, pad: [0, 0, 0, 4] } : {}, o2 ? { plus: { variant: `line` } } : { plus: { variant: `line`, px: qe(n2, c2 ? 13 : 15), dims: c2 ? { h: 43, w: 44 } : { h: 24, w: 26 } }, numPx: qe(n2, c2 ? 13 : 14.5), ...c2 && { gapIn: 7 } }));
  let $ = it.add(new $e(n2, o2 ? n2.fs(`xs`) : qe(n2, c2 ? 10.1 : 11.3))), at = $.tx;
  at.tapMin = 40, at.onTap(() => {
    ot === `ngoc` && b(`topup`, true);
  }), at.shown = !v2;
  let ot = ``;
  function st(e3) {
    let t2 = Ae(e3, i2.pay);
    $.shown = !!t2.short && w.walletLoaded, t2.short && $.shown && (at.text = Ne(t2), t2.short !== ot && (ot = t2.short, $.kids.length > 1 && $.remove($.kids[1]), t2.short === `khoa` && $.add(new P(n2, { shrink: 0 }, { size: g.ctl, variant: `line`, icon: `present`, text: p(`ui.win.welfare`) }, () => b(`welfare`, true)))));
  }
  function ct(t2, n3) {
    if (t2.fund) {
      Ie(t2.id);
      return;
    }
    Ue(e2.scene, de(n3), t2, i2.pay, a2);
  }
}
export { Qe as win };
