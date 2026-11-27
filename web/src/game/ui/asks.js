// Thiên Kiếp Lục — src/game/ui/asks.js
import { bagExpansionCost as localBagConfirmCost } from "../plugins/bagRules.js";
import { gn as e, ln as t, tn as n } from "../data/nguyenThan.js";
import { Dg as r, Qs as i, lg as a, sn as o } from "../data/maps.js";
import { Ic as s, Ma as c, Na as l, ec as u, ul as d } from "../data/tinhVuc.js";
import { Cr as f, br as p } from "../data/activityDrops.js";
import { S as m } from "../data/liveops.js";
import { v as h } from "../data/tuTam.js";
import { _ as g, d as _, v } from "../core/i18nTranslator.js";
import { c as y, i as ee, r as b } from "../core/gameSessionStore.js";
import { d as x, f as te } from "../core/windowManagerStore.js";
import { t as S } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { Jo as C, o as w, qo as T, ti as ne } from "../network/net.js";
import { Q as E, ct as D, i as O, n as k, r as A, tt as j } from "./canvasFlexLayoutNode.js";
import { M, c as N, s as re } from "./pop.js";
import { t as ie } from "./portrait.js";
import { D as ae, _ as oe } from "./canvasButtonsAndInputs.js";
import { F as P, O as F, at as I, b as se, c as ce, d as le, it as L, j as R, k as z, kt as B, yt as V, zt as H } from "./window.js";
import { Dr as U, M as W, Q as ue, Y as de, bi as fe, ci as pe, li as me, q as he, t as ge, vr as _e, xr as G } from "../data/itemsAndEquipmentCatalog.js";
import { v as ve } from "./itemAndSkillTooltipBuilder.js";
import { i as K } from "./mauPick.js";
import { p as q } from "../core/mau.js";
import { t as ye } from "../core/forge.js";
import { s as J } from "./bag.js";
import { t as be } from "./chipPick.js";
function xe(e2, t2) {
  let n2 = y(`tangBaoDo`), r2 = Math.max(1, Math.min(20, Math.floor(n2 / 5)));
  P(e2, t2, { width: 300, item: h, title: g(`ui.item.treasureFuseMany`), confirmLabel: g(`ui.item.treasureFuseMany`), qty: r2, max: r2, body: (e3, t3, r3, i2) => {
    e3.add(z(t3, i2, g(`ui.item.treasureFuseUse`, { n: r3 * 5, item: { $: `item`, id: `tangBaoDo` }, have: n2 }), E.ink700));
  }, onconfirm: (e3) => {
    N(), w(`treasureFuse`, { n: e3 });
  } });
}
function Se(e2, t2, n2) {
  let r2 = te.npc?.id, o2 = i[n2.id];
  if (!r2) return;
  let c2 = (e3) => w(`sell`, { npc: r2, uid: n2.uid, qty: e3 });
  if (n2.qty <= 1 && !(o2?.kind === `gear` && ((n2.plus ?? 0) > 0 || (n2.q ?? 0) >= Ce))) return c2(n2.qty);
  let l2 = a[n2.q ?? 0];
  P(e2, t2, { width: 340, inst: n2, title: g(`ui.item.sell`), confirmLabel: g(`ui.item.sell`), qty: n2.qty, max: n2.qty, price: s({ ...n2, qty: 1 }), cur: `linhThach`, r2: { sub: () => [S.item(n2.id), l2 ? D(l2.color, 72, E.navy900) : E.ink900], okText: (e3) => `${g(`ui.item.sell`)} ${_(e3)}`, okPrice: true, cancel: false, qtyHead: true, okW: 0.61, zoom: Z() }, body: (e3, t3, r3, i2) => {
    (n2.plus ?? 0) > 0 && e3.add(z(t3, i2, g(`ui.item.sellPlus`, { n: n2.plus }), E.danger, { weight: 700 }));
  }, onconfirm: (e3) => {
    c2(e3), N();
  } });
}
var Ce = 3;
function we(e2, t2, n2) {
  let r2 = d(n2).length > 0;
  P(e2, t2, { width: 340, inst: n2, title: g(`ui.item.destroyTitle`), danger: true, confirmLabel: g(`ui.item.destroy`), qty: n2.qty, max: n2.qty, blocked: r2, why: r2 ? g(`ui.item.destroyGemmed`) : void 0, r2: { okText: (e3) => `${g(`ui.item.destroy`)} ${_(e3)}` }, body: (e3, t3, i2, a2) => {
    let o2 = e3.add(new A(t3, { dir: `row`, align: `start`, gap: 6 }));
    o2.add(new A(t3, { pad: [2, 0, 0, 0] })).add(q(t3, v.narrow ? 16 : 18)), o2.add(z(t3, a2 - 26, r2 ? g(`ui.item.destroyGemmed`) : g(`ui.item.destroyLose`, { n: i2, item: { $: `item`, id: n2.id } }), E.danger, { weight: 800, px: t3.fs(v.narrow ? `sm` : `md`) }));
  }, onconfirm: (e3) => {
    w(`destroy`, { uid: n2.uid, qty: e3 }), N();
  } });
}
function Y(e2, t2, n2) {
  if (n2.on || _e() >= 240) return;
  let r2 = b.bagExtra ?? 0, i2 = localBagConfirmCost(r2), a2 = _e(), o2 = T.wallet.khoa >= i2 ? `khoa` : `ngoc`, s2 = () => `${T.walletLoaded}|${T.wallet.khoa}|${T.wallet.ngoc}|${b.bagExtra ?? 0}`, c2 = s2(), l2 = !v.short, d2 = P(e2, t2, { ...l2 && { width: 380 }, icon: `knapsack`, title: l2 ? g(`ui.item.expandTitle2`, { step: 8 }) : g(`ui.item.expandTitle`, { step: 8, size: a2 + 8 }), price: i2, cur: o2, have: T.wallet[o2], confirmLabel: g(`ui.item.expand`), r2: { sub: () => [g(`ui.item.expandSub`, { size: a2 + 8, next: _(localBagConfirmCost(r2 + 8)), max: 240 }), E.ink500], subLite: true, okPrice: true, cancel: false, zoom: Z() }, lackSrc: { src: [...l2 ? [] : [{ icon: `cut-diamond`, text: `${g(`ui.money.ngoc`)} · ${g(`ui.win.topup`)}`, run: () => x(`topup`, true) }], { icon: `present`, text: `${g(`ui.money.khoa`)} · ${g(`ui.win.welfare`)}`, run: () => x(`welfare`, true) }] }, body: (i3, o3, f2, p2) => {
    l2 || i3.add(z(o3, p2, g(`ui.item.expandNote`, { next: _(localBagConfirmCost(r2 + 8)), max: 240 }), E.ink500)), B(i3, () => {
      s2() !== c2 && (re(d2), (b.bagExtra ?? 0) === r2 && Y(e2, t2, n2));
    });
  }, onconfirm: () => {
    n2.run(() => w(`bagExpand`, {}), { until: () => (b.bagExtra ?? 0) > r2 }), N();
  } });
}
function Te(e2, t2, n2) {
  let r2 = Math.min(n2.qty, 999), i2 = a[n2.q ?? 0];
  P(e2, t2, { width: 340, inst: n2, title: g(`ui.item.use`), confirmLabel: g(`ui.item.use`), qty: r2, max: r2, r2: { sub: () => [S.item(n2.id), i2 ? D(i2.color, 72, E.navy900) : E.ink900], okText: (e3) => `${g(`ui.item.use`)} ${_(e3)}`, cancel: false, qtyHead: true, okW: 0.61, zoom: Z() }, onconfirm: (e3) => {
    U(n2, e3), N();
  } });
}
function Ee(e2, t2, n2) {
  J(e2, t2, { width: 400, item: () => f, medal: () => i.chuyenMonLenh?.icon ?? `scroll-quill`, title: () => g(`ui.item.sectSwapTitle`), confirmLabel: () => g(`ui.item.sectSwapEnter`), body: (e3, t3, n3) => {
    Q(e3, t3, n3, g(`ui.item.sectSwapNote`), true);
  }, onconfirm: () => {
    w(`changeSect`, { uid: n2.uid }), N();
  } });
}
function X(e2, t2) {
  let n2 = f, r2 = () => b.inventory?.find((e3) => e3.id === n2), a2 = () => (b.inventory ?? []).reduce((e3, t3) => e3 + (t3.id === n2 ? t3.qty : 0), 0), o2 = () => W(n2) ? `${g(`ui.kit.quickBuy`)} · ${g(`ui.win.treasure`)}` : g(`ui.win.treasure`), s2 = J(e2, t2, { width: v.narrow ? 400 : 390, zoom: Z(), item: () => n2, medal: () => i[n2]?.icon ?? `scroll-quill`, title: () => g(`ui.item.sectSwapTitle`), confirmLabel: () => r2() ? g(`ui.item.sectSwapEnter`) : o2(), body: (r3, c2, l2) => {
    Q(r3, c2, l2, g(`ui.item.sectSwapNote`), true);
    let u2 = a2();
    if (u2) r3.add(new ce(c2, {}, { item: n2, have: u2, need: 1, go: () => R(e2, t2, n2, 1) }));
    else {
      let e3 = r3.add(new A(c2, { dir: `row`, align: `center`, gap: 8 })), t3 = L(v.narrow ? 30 : 40);
      e3.add(new H(c2, i[n2]?.icon ?? `scroll-quill`, t3)), e3.add(z(c2, l2 - t3 - 8, g(`ui.why.need`, { item: S.item(n2), n: 1, have: 0 }), E.danger, { px: c2.fs(v.narrow ? `xl` : `lg`), weight: 700 }));
      let a3 = F(c2, de(n2), [o2()], l2);
      a3.kids.length && (r3.add(se(c2, g(`ui.kit.goFind`))), r3.add(a3));
    }
    B(r3, () => {
      a2() !== u2 && queueMicrotask(() => s2.refresh());
    });
  }, onconfirm: () => {
    let i2 = r2();
    i2 ? (w(`changeSect`, { uid: i2.uid }), N()) : W(n2) ? R(e2, t2, n2, 1) : (N(), he(n2, () => C(`pill`)));
  } });
}
var Z = () => v.narrow ? void 0 : 1;
function Q(e2, t2, n2, r2, i2) {
  let a2 = r2.split(/[.;。；]\s*/).map((e3) => e3.trim()).filter(Boolean).map((e3) => e3.charAt(0).toLocaleUpperCase() + e3.slice(1)), o2 = I(t2, v.short ? 13.5 : 17);
  a2.forEach((n3, r3) => {
    let s2 = i2 && r3 === a2.length - 1 && a2.length > 1, c2 = e2.add(new A(t2, { dir: `row`, align: `start`, gap: 8 }));
    c2.add(new A(t2, { pad: [Math.round(o2 * 0.2), 0, 0, 0] })).add(s2 ? q(t2, Math.round(o2 * 0.62)) : new k(t2, {}, { px: Math.round(o2 * 0.8), weight: 900, color: E.gold500 }, `◆`)), c2.add(new V(t2, { grow: 1, shrink: 1, w: 0 }, { px: o2, weight: s2 ? 800 : 600, color: s2 ? j.down : j.title }, n3, 1.35));
  }), a2.length || e2.add(z(t2, n2, r2, E.ink700));
}
function $(e2, t2, n2, r2, i2, a2, o2, s2, c2 = 14) {
  if (s2) {
    let l3 = new O(e2, { w: t2, h: s2, dir: `col`, align: `center`, justify: `center`, gap: 2, shrink: 0 }, ...K(i2));
    return n2 && l3.add(new H(e2, n2, Math.round(s2 * 0.58))), l3.add(new M(e2, { maxW: t2 - 8 }, { px: I(e2, c2), weight: 800, color: a2 ?? E.ink900 }, 1.2, 1, r2)), l3.onTap(o2), l3;
  }
  let l2 = new A(e2, { dir: `col`, align: `center`, gap: 4 }), u2 = l2.add(new O(e2, { w: t2, h: t2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, ...K(i2)));
  return n2 && u2.add(new H(e2, n2, Math.round(t2 * 0.66))), l2.add(new M(e2, { maxW: t2 + 4 }, { px: I(e2, v.short ? 11 : 14), weight: 800, color: a2 ?? E.ink900 }, 1.2, 1, r2)), l2.onTap(o2), l2;
}
function De(r2, a2, o2, s2) {
  let u2 = b.root, d2 = [...u2?.elements ?? [], ...u2?.song ? [u2.song.el] : []], f2 = c.filter((e2) => !d2.includes(e2)), p2 = !!(u2 && e(u2)), m2 = (s2 && f2.includes(s2) ? s2 : f2[0]) ?? `kim`, h2 = p2 ? null : false, _2 = () => u2 ? u2.elements[+!!h2] : void 0, y2 = J(r2, a2, { width: 440, item: () => l, medal: () => i.tayCanDan?.icon ?? `linh-can`, bare: !v.short, zoom: Z(), sub: v.short ? void 0 : () => S.item(l), title: () => g(`ui.item.rootSwapTitle`), danger: () => true, blocked: () => h2 === null || !h2 && !!u2?.variant, why: () => g(h2 === null ? `ui.item.rootSwapPickRoot` : p2 ? `ui.item.rootSwapMutatedMain` : `ui.item.rootSwapMutated`), confirmLabel: () => g(p2 && h2 !== null ? h2 ? `ui.item.rootSwapGoSub` : `ui.item.rootSwapGoMain` : `ui.item.rootSwapGo`, { el: S.element(m2) }), body: (e2, r3, i2) => {
    p2 && e2.add(fe(r3, g(`ui.item.rootSwapWhich`))), p2 && e2.add(new be(r3, {}, { value: h2 === null ? void 0 : h2 ? `sub` : `main`, width: () => i2, options: [[`main`, g(`ui.item.rootSwapMain`), `linh-can`], [`sub`, g(`ui.item.rootSwapSub`), `song-can`]] }, (e3) => {
      h2 = e3 === `sub`, y2.refresh();
    }));
    let a3 = v.narrow, o3 = a3 ? 8 : 10, s3 = Math.floor(Math.min(v.short ? a3 ? 76 : 84 : L(a3 ? 76 : 72), (i2 - o3 * 3) / 4)), c2 = e2.add(new A(r3, { dir: `row`, align: `start`, gap: o3 }));
    for (let e3 of f2) c2.add($(r3, s3, ve[e3], S.element(e3), e3 === m2, D(n[e3].color, 70, E.navy900), () => {
      m2 = e3, y2.refresh();
    }, a3 && !v.short ? L(63) : void 0, 18));
    let l2 = _2();
    p2 && h2 !== null && l2 && u2 && e2.add(z(r3, i2, g(`ui.item.rootSwapLose`, { el: S.element(l2), root: g(h2 ? `ui.item.rootSwapSub` : `ui.item.rootSwapMain`).toLowerCase(), p: t(u2, l2), to: 20 }), E.danger)), !h2 && u2?.variant ? e2.add(z(r3, i2, g(p2 ? `ui.item.rootSwapMutatedMain` : `ui.item.rootSwapMutated`), E.ink500)) : Q(e2, r3, i2, g(`ui.item.rootSwapNote`), true);
  }, onconfirm: () => {
    h2 !== null && (w(`changeRoot`, h2 ? { uid: o2.uid, el: m2, sub: h2 } : { uid: o2.uid, el: m2 }), N());
  } });
}
function Oe(e2, t2, n2, r2) {
  let a2 = b.inventory?.find((e3) => e3.id === n2);
  if (a2) return r2(a2);
  P(e2, t2, { width: 300, item: n2, title: S.item(n2), blocked: true, why: g(`ui.tl.pillNeed`, { item: S.item(n2) }), lackSrc: ue(n2, () => C(`pill`)), body: (e3, t3, r3, a3) => {
    i[n2]?.desc && e3.add(z(t3, a3, S.itemDesc(n2), E.ink700));
  }, onconfirm: () => {
  } });
}
function ke(e2, t2, n2) {
  let r2 = b.appearance?.gender === `nu` ? `nu` : `nam`, a2 = r2 === `nu` ? `nam` : `nu`, o2 = g(`ui.create.gender.${a2}`).toLowerCase();
  J(e2, t2, { width: v.narrow ? 440 : 320, zoom: Z(), item: () => p, medal: () => i.amDuongDan?.icon ?? `yin-yang`, title: () => g(`ui.char.genderSwap`), confirmLabel: () => g(`ui.item.use`), body: (e3, t3, n3) => {
    let i2 = Z() ?? ae(), s2 = L(v.narrow ? 108 : 105) / i2, c2 = e3.add(new A(t3, { dir: `row`, align: `start`, justify: `center`, gap: L(v.narrow ? 18 : 22) / i2 })), l2 = (e4) => {
      let n4 = new A(t3, { dir: `col`, align: `center`, gap: L(4) });
      return n4.add(new ie(t3, {}, { name: b.name, sect: b.sect, gender: e4, realm: b.realm, size: s2, ring: `none`, tone: `gold` })), n4.add(new k(t3, {}, { px: I(t3, v.narrow ? 16 : 20), weight: 900, color: j.title }, g(`ui.create.gender.${e4}`))), n4;
    };
    c2.add(l2(r2)), c2.add(new A(t3, { h: s2, dir: `row`, align: `center` })).add(new ye(t3, { w: L(34) / i2, h: L(26) / i2 }, `right`, `fat`)), c2.add(l2(a2)), Q(e3, t3, n3, g(`ui.item.genderSwapConfirm`, { gender: o2, item: { $: `item`, id: p } }), true);
  }, onconfirm: () => {
    w(`useItem`, { uid: n2.uid }), N();
  } });
}
function Ae(e2, t2, n2) {
  let a2 = ee(), s2 = i[n2.id]?.box;
  if (!a2 || !s2) return;
  let c2 = m(n2.id, a2), l2 = c2[0];
  if (!l2) return;
  let u2 = l2, d2 = () => G(n2.id, u2), f2 = J(e2, t2, { width: 460, item: () => d2().pick ?? n2.id, medal: () => i[n2.id]?.icon ?? `present`, bare: !v.short, zoom: Z(), sub: v.short ? void 0 : () => S.item(n2.id), solo: { icon: i[n2.id]?.icon ?? `present` }, title: () => g(`ui.item.boxTitle`), confirmLabel: () => g(`ui.item.openBox`), danger: () => !!d2().low, twice: () => d2().low ? g(`ui.item.boxOpenAnyway`) : void 0, body: (e3, t3, i2) => {
    let l3 = d2(), p2 = v.narrow;
    if (c2.length > 1) {
      let r2 = c2.length === 8 ? 4 : p2 ? 3 : Math.min(6, c2.length), a3 = Math.floor(p2 ? (i2 - 6 * (r2 - 1)) / r2 : Math.min(64, (i2 - 6 * (r2 - 1)) / r2 - 4)), o2 = e3.add(c2.length === 8 ? new le(t3, { w: i2 }, { cols: r2, gap: 6, rowGap: 8 }) : new me(t3, { w: i2 }, 6, 8));
      for (let e4 of c2) {
        let i3 = G(n2.id, e4).pick;
        o2.add($(t3, a3, i3 ? pe({ uid: ``, id: i3, qty: 1 }).icon : void 0, S.slot(e4), e4 === u2, void 0, () => {
          u2 = e4, f2.refresh();
        }, p2 ? L(58) : void 0, r2 === 4 ? 12 : 14));
      }
    }
    if (l3.pick && l3.q) {
      let n3 = e3.add(new A(t3, { dir: `row`, align: `center`, gap: 12, pad: [4, 0] })), r2 = n3.add(new ge(t3, {}, { size: p2 ? L(50) : 64, compare: false, noPin: true }));
      r2.item = { uid: `box-${l3.pick}`, id: l3.pick, qty: 1, q: l3.qi };
      let i3 = n3.add(new A(t3, { dir: `col`, align: `start`, gap: 4, grow: 1, shrink: 1, w: 0 }));
      i3.add(new V(t3, {}, { px: I(t3, v.short ? 19 : 23), weight: 800, color: D(l3.q.color, 72, E.navy900) }, S.item(l3.pick), 1.2)), i3.add(new oe(t3, {}, { text: S.rarity(l3.qi), color: l3.q.color, solid: true }));
    }
    r(u2, o(a2), a2.legacyGearSlots) || Q(e3, t3, i2, S.slotLock(u2), true), l3.low && Q(e3, t3, i2, g(`ui.item.boxBelow`, { req: S.levelShort(l3.low.req), me: S.levelShort(o(a2)) }), true), l3.next ? Q(e3, t3, i2, l3.soon === null ? g(`ui.item.boxNext`, { level: S.levelShort(l3.next.at), item: S.item(l3.next.id) }) : g(`ui.item.boxSoon`, { n: _(l3.soon), item: S.item(l3.next.id) }), false) : s2.tier ? l3.low && typeof s2.set == `string` && Q(e3, t3, i2, g(`ui.item.boxPkUp`), false) : Q(e3, t3, i2, g(`ui.item.boxNote`), false);
  }, onconfirm: () => {
    ne(), w(`openBox`, { uid: n2.uid, slot: u2 }), N();
  } });
}
export { xe as a, De as c, Ee as d, Te as f, Y as i, X as l, Ae as n, ke as o, we as r, Oe as s, Z as t, Se as u };
