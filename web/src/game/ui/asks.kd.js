// Thiên Kiếp Lục — src/game/ui/asks.kd.js
import { gn as e, ln as t, tn as n } from "../data/nguyenThan.kd.js";
import { Qs as r, dg as i, kg as a, sn as o } from "../data/maps.kd.js";
import { Br as s } from "../data/tongVan.kd.js";
import { Na as c, Pa as l, Rc as u, nc as d, oc as f, pl as p } from "../data/tinhVuc.kd.js";
import { Cr as m, br as h } from "../data/activityDrops.kd.js";
import { v as g } from "../data/tuTam.kd.js";
import { _, d as v, v as y } from "../core/t.kd.js";
import { c as ee, i as te, r as b } from "../core/session.js";
import { f as x, o as ne, p as re } from "../core/windows.kd.js";
import { t as S } from "../data/names.kd.js";
import "../data/shared.kd.js";
import { g as C, h as w, n as ie } from "../data/reward.kd.js";
import { o as T } from "../network/net.kd.js";
import { I as ae, Z as E, et as D, i as O, n as k, r as A, st as j } from "./node.kd.js";
import { M, c as N, s as P } from "./pop.kd.js";
import { t as oe } from "./portrait.kd.js";
import { T as se, _ as F } from "./controls.kd.js";
import { D as I, Dt as L, E as ce, Lt as R, P as z, _ as le, _t as B, a as ue, c as de, it as V, k as H, rt as U } from "./window.kd.js";
import { Cr as W, M as G, Q as K, Y as fe, br as pe, kr as me, li as he, q as ge, t as _e, ui as ve, xi as ye } from "../data/item.kd.js";
import { v as be } from "./tipModel.kd.js";
import { i as q } from "./mauPick.kd.js";
import { p as J } from "../core/mau.kd.js";
import { t as xe } from "../core/forge.kd.js";
import { s as Y } from "./bag.kd.js";
import { t as Se } from "./chipPick.kd.js";
function Ce(e2, t2) {
  let n2 = ee(`tangBaoDo`), r2 = Math.max(1, Math.min(20, Math.floor(n2 / 5)));
  z(e2, t2, { width: 300, item: g, title: _(`ui.item.treasureFuseMany`), confirmLabel: _(`ui.item.treasureFuseMany`), qty: r2, max: r2, body: (e3, t3, r3, i2) => {
    e3.add(I(t3, i2, _(`ui.item.treasureFuseUse`, { n: r3 * 5, item: { $: `item`, id: `tangBaoDo` }, have: n2 }), E.ink700));
  }, onconfirm: (e3) => {
    N(), T(`treasureFuse`, { n: e3 });
  } });
}
function we(e2, t2, n2) {
  let a2 = re.npc?.id, o2 = r[n2.id];
  if (!a2) return;
  let s2 = (e3) => T(`sell`, { npc: a2, uid: n2.uid, qty: e3 });
  if (n2.qty <= 1 && !(o2?.kind === `gear` && ((n2.plus ?? 0) > 0 || (n2.q ?? 0) >= Te))) return s2(n2.qty);
  let c2 = i[n2.q ?? 0];
  z(e2, t2, { width: 340, inst: n2, title: _(`ui.item.sell`), confirmLabel: _(`ui.item.sell`), qty: n2.qty, max: n2.qty, price: u({ ...n2, qty: 1 }), cur: `linhThach`, r2: { sub: () => [S.item(n2.id), c2 ? j(c2.color, 72, E.navy900) : E.ink900], okText: (e3) => `${_(`ui.item.sell`)} ${v(e3)}`, okPrice: true, cancel: false, qtyHead: true, okW: 0.61, zoom: Z() }, body: (e3, t3, r2, i2) => {
    (n2.plus ?? 0) > 0 && e3.add(I(t3, i2, _(`ui.item.sellPlus`, { n: n2.plus }), E.danger, { weight: 700 }));
  }, onconfirm: (e3) => {
    s2(e3), N();
  } });
}
var Te = 3;
function Ee(e2, t2, n2) {
  let r2 = p(n2).length > 0;
  z(e2, t2, { width: 340, inst: n2, title: _(`ui.item.destroyTitle`), danger: true, confirmLabel: _(`ui.item.destroy`), qty: n2.qty, max: n2.qty, blocked: r2, why: r2 ? _(`ui.item.destroyGemmed`) : void 0, r2: { okText: (e3) => `${_(`ui.item.destroy`)} ${v(e3)}` }, body: (e3, t3, i2, a2) => {
    let o2 = e3.add(new A(t3, { dir: `row`, align: `start`, gap: 6 }));
    o2.add(new A(t3, { pad: [2, 0, 0, 0] })).add(J(t3, y.narrow ? 16 : 18)), o2.add(I(t3, a2 - 26, r2 ? _(`ui.item.destroyGemmed`) : _(`ui.item.destroyLose`, { n: i2, item: { $: `item`, id: n2.id } }), E.danger, { weight: 800, px: t3.fs(y.narrow ? `sm` : `md`) }));
  }, onconfirm: (e3) => {
    T(`destroy`, { uid: n2.uid, qty: e3 }), N();
  } });
}
function X(e2, t2, n2) {
  if (n2.on || (b.bagExtra ?? 0) >= 40) return;
  let r2 = b.bagExtra ?? 0, i2 = d(r2), a2 = pe(), o2 = w.wallet.khoa >= i2 ? `khoa` : `ngoc`, s2 = () => `${w.walletLoaded}|${w.wallet.khoa}|${w.wallet.ngoc}|${b.bagExtra ?? 0}`, c2 = s2(), l2 = !y.short, u2 = z(e2, t2, { ...l2 && { width: 380 }, icon: `knapsack`, title: l2 ? _(`ui.item.expandTitle2`, { step: 8 }) : _(`ui.item.expandTitle`, { step: 8, size: a2 + 8 }), price: i2, cur: o2, have: w.wallet[o2], confirmLabel: _(`ui.item.expand`), r2: { sub: () => [_(`ui.item.expandSub`, { size: a2 + 8, next: v(d(r2 + 8)), max: a2 + 40 - r2 }), E.ink500], subLite: true, okPrice: true, cancel: false, zoom: Z() }, lackSrc: { src: [...l2 ? [] : [{ icon: `cut-diamond`, text: `${_(`ui.money.ngoc`)} · ${_(`ui.win.topup`)}`, run: () => x(`topup`, true) }], { icon: `present`, text: `${_(`ui.money.khoa`)} · ${_(`ui.win.welfare`)}`, run: () => x(`welfare`, true) }] }, body: (i3, o3, f2, p2) => {
    l2 || i3.add(I(o3, p2, _(`ui.item.expandNote`, { next: v(d(r2 + 8)), max: a2 + 40 - r2 }), E.ink500)), L(i3, () => {
      s2() !== c2 && (P(u2), (b.bagExtra ?? 0) === r2 && X(e2, t2, n2));
    });
  }, onconfirm: () => {
    n2.run(() => T(`bagExpand`, {}), { until: () => (b.bagExtra ?? 0) > r2 }), N();
  } });
}
function De(e2, t2, n2) {
  let r2 = Math.min(n2.qty, 999), a2 = i[n2.q ?? 0];
  z(e2, t2, { width: 340, inst: n2, title: _(`ui.item.use`), confirmLabel: _(`ui.item.use`), qty: r2, max: r2, r2: { sub: () => [S.item(n2.id), a2 ? j(a2.color, 72, E.navy900) : E.ink900], okText: (e3) => `${_(`ui.item.use`)} ${v(e3)}`, cancel: false, qtyHead: true, okW: 0.61, zoom: Z() }, onconfirm: (e3) => {
    me(n2, e3), N();
  } });
}
function Oe(e2, t2, n2) {
  Y(e2, t2, { width: 400, wrapActions: true, item: () => m, medal: () => r.chuyenMonLenh?.icon ?? `scroll-quill`, title: () => _(`ui.item.sectSwapTitle`), confirmLabel: () => _(`ui.item.sectSwapEnter`), body: (e3, t3, n3) => {
    Q(e3, t3, n3, _(`ui.item.sectSwapNote`), true);
  }, onconfirm: () => {
    T(`changeSect`, { uid: n2.uid }), N();
  } });
}
function ke(e2, t2) {
  let n2 = m, i2 = () => b.inventory?.find((e3) => e3.id === n2 && e3.qty > 0), a2 = () => f(b.inventory ?? [], n2), o2 = () => f(b.overflow ?? [], n2), s2 = () => G(n2) ? `${_(`ui.kit.quickBuy`)} · ${_(`ui.win.treasure`)}` : _(`ui.win.treasure`), c2 = Y(e2, t2, { width: y.narrow ? 400 : 390, zoom: Z(), wrapActions: true, item: () => n2, medal: () => r[n2]?.icon ?? `scroll-quill`, title: () => _(`ui.item.sectSwapTitle`), confirmLabel: () => i2() ? _(`ui.item.sectSwapEnter`) : o2() ? _(`ui.item.openOverflow`) : s2(), body: (e3, t3, i3) => {
    Q(e3, t3, i3, _(`ui.item.sectSwapNote`), true);
    let l2 = a2(), u2 = o2();
    if (l2) e3.add(new ue(t3, {}, { item: n2, have: l2, need: 1 }));
    else {
      let a3 = e3.add(new A(t3, { dir: `row`, align: `center`, gap: 8 })), o3 = U(y.narrow ? 30 : 40);
      a3.add(new R(t3, r[n2]?.icon ?? `scroll-quill`, o3));
      let c3 = { $: `item`, id: n2 }, l3 = u2 ? _(`ui.item.sectSwapOverflow`, { item: c3, n: v(u2) }) : _(`ui.why.need`, { item: c3, n: 1, have: 0 });
      if (a3.add(I(t3, i3 - o3 - 8, l3, u2 ? D.warn : D.down, { px: t3.fs(`lg`), weight: 700 })), !u2) {
        let r2 = ce(t3, fe(n2), [s2()], i3);
        r2.kids.length && (e3.add(le(t3, _(`ui.kit.goFind`))), e3.add(r2));
      }
    }
    L(e3, () => {
      (a2() !== l2 || o2() !== u2) && queueMicrotask(() => {
        c2.root.holder.active && c2.refresh();
      });
    });
  }, onconfirm: () => {
    let r2 = i2();
    r2 ? (T(`changeSect`, { uid: r2.uid }), P(c2.root)) : o2() ? (P(c2.root), ne()) : G(n2) ? H(e2, t2, n2, 1) : (N(), ge(n2, () => C(`pill`)));
  } });
}
var Z = () => y.narrow ? void 0 : 1;
function Q(e2, t2, n2, r2, i2) {
  let a2 = r2.split(/[.;。；]\s*/).map((e3) => e3.trim()).filter(Boolean).map((e3) => e3.charAt(0).toLocaleUpperCase() + e3.slice(1)), o2 = y.narrow && !y.short ? ae(t2, 17) : V(t2, y.short ? 13.5 : 17);
  a2.forEach((n3, r3) => {
    let s2 = i2 && r3 === a2.length - 1 && a2.length > 1, c2 = e2.add(new A(t2, { dir: `row`, align: `start`, gap: 8 }));
    c2.add(new A(t2, { pad: [Math.round(o2 * 0.2), 0, 0, 0] })).add(s2 ? J(t2, Math.round(o2 * 0.62)) : new k(t2, {}, { px: Math.round(o2 * 0.8), weight: 900, color: E.gold500 }, `◆`)), c2.add(new B(t2, { grow: 1, shrink: 1, w: 0 }, { px: o2, weight: s2 ? 800 : 600, color: s2 ? D.down : D.title }, n3, 1.35));
  }), a2.length || e2.add(I(t2, n2, r2, E.ink700));
}
function $(e2, t2, n2, r2, i2, a2, o2, s2, c2 = 14) {
  if (s2) {
    let l3 = new O(e2, { w: t2, h: s2, dir: `col`, align: `center`, justify: `center`, gap: 2, shrink: 0 }, ...q(i2));
    return n2 && l3.add(new R(e2, n2, Math.round(s2 * 0.58))), l3.add(new M(e2, { maxW: t2 - 8 }, { px: V(e2, c2), weight: 800, color: a2 ?? E.ink900 }, 1.2, 1, r2)), l3.onTap(o2), l3;
  }
  let l2 = new A(e2, { dir: `col`, align: `center`, gap: 4 }), u2 = l2.add(new O(e2, { w: t2, h: t2, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, ...q(i2)));
  return n2 && u2.add(new R(e2, n2, Math.round(t2 * 0.66))), l2.add(new M(e2, { maxW: t2 + 4 }, { px: V(e2, y.short ? 11 : 14), weight: 800, color: a2 ?? E.ink900 }, 1.2, 1, r2)), l2.onTap(o2), l2;
}
function Ae(i2, a2, o2, s2) {
  let u2 = b.root, d2 = [...u2?.elements ?? [], ...u2?.song ? [u2.song.el] : []], f2 = c.filter((e2) => !d2.includes(e2)), p2 = !!(u2 && e(u2)), m2 = (s2 && f2.includes(s2) ? s2 : f2[0]) ?? `kim`, h2 = p2 ? null : false, g2 = () => u2 ? u2.elements[+!!h2] : void 0, v2 = Y(i2, a2, { width: 440, item: () => l, medal: () => r.tayCanDan?.icon ?? `linh-can`, bare: !y.short, zoom: Z(), sub: y.short ? void 0 : () => S.item(l), title: () => _(`ui.item.rootSwapTitle`), danger: () => true, blocked: () => h2 === null || !h2 && !!u2?.variant, why: () => _(h2 === null ? `ui.item.rootSwapPickRoot` : p2 ? `ui.item.rootSwapMutatedMain` : `ui.item.rootSwapMutated`), confirmLabel: () => _(p2 && h2 !== null ? h2 ? `ui.item.rootSwapGoSub` : `ui.item.rootSwapGoMain` : `ui.item.rootSwapGo`, { el: S.element(m2) }), body: (e2, r2, i3) => {
    p2 && e2.add(ye(r2, _(`ui.item.rootSwapWhich`))), p2 && e2.add(new Se(r2, {}, { value: h2 === null ? void 0 : h2 ? `sub` : `main`, width: () => i3, options: [[`main`, _(`ui.item.rootSwapMain`), `linh-can`], [`sub`, _(`ui.item.rootSwapSub`), `song-can`]] }, (e3) => {
      h2 = e3 === `sub`, v2.refresh();
    }));
    let a3 = y.narrow, o3 = a3 ? 8 : 10, s3 = Math.floor(Math.min(y.short ? a3 ? 76 : 84 : U(a3 ? 76 : 72), (i3 - o3 * 3) / 4)), c2 = e2.add(new A(r2, { dir: `row`, align: `start`, gap: o3 }));
    for (let e3 of f2) c2.add($(r2, s3, be[e3], S.element(e3), e3 === m2, j(n[e3].color, 70, E.navy900), () => {
      m2 = e3, v2.refresh();
    }, a3 && !y.short ? U(63) : void 0, 18));
    let l2 = g2();
    p2 && h2 !== null && l2 && u2 && e2.add(I(r2, i3, _(`ui.item.rootSwapLose`, { el: S.element(l2), root: _(h2 ? `ui.item.rootSwapSub` : `ui.item.rootSwapMain`).toLowerCase(), p: t(u2, l2), to: 20 }), E.danger)), !h2 && u2?.variant ? e2.add(I(r2, i3, _(p2 ? `ui.item.rootSwapMutatedMain` : `ui.item.rootSwapMutated`), E.ink500)) : Q(e2, r2, i3, _(`ui.item.rootSwapNote`), true);
  }, onconfirm: () => {
    h2 !== null && (T(`changeRoot`, h2 ? { uid: o2.uid, el: m2, sub: h2 } : { uid: o2.uid, el: m2 }), N());
  } });
}
function je(e2, t2, n2, i2) {
  let a2 = b.inventory?.find((e3) => e3.id === n2);
  if (a2) return i2(a2);
  z(e2, t2, { width: 300, item: n2, title: S.item(n2), blocked: true, why: _(`ui.tl.pillNeed`, { item: S.item(n2) }), lackSrc: K(n2, () => C(`pill`)), body: (e3, t3, i3, a3) => {
    r[n2]?.desc && e3.add(I(t3, a3, S.itemDesc(n2), E.ink700));
  }, onconfirm: () => {
  } });
}
function Me(e2, t2, n2) {
  let i2 = b.appearance?.gender === `nu` ? `nu` : `nam`, a2 = i2 === `nu` ? `nam` : `nu`, o2 = _(`ui.create.gender.${a2}`).toLowerCase();
  Y(e2, t2, { width: y.narrow ? 440 : 320, zoom: Z(), item: () => h, medal: () => r.amDuongDan?.icon ?? `yin-yang`, title: () => _(`ui.char.genderSwap`), confirmLabel: () => _(`ui.item.use`), body: (e3, t3, n3) => {
    let r2 = Z() ?? se(), s2 = U(y.narrow ? 108 : 105) / r2, c2 = e3.add(new A(t3, { dir: `row`, align: `start`, justify: `center`, gap: U(y.narrow ? 18 : 22) / r2 })), l2 = (e4) => {
      let n4 = new A(t3, { dir: `col`, align: `center`, gap: U(4) });
      return n4.add(new oe(t3, {}, { name: b.name, sect: b.sect, gender: e4, realm: b.realm, size: s2, ring: `none`, tone: `gold` })), n4.add(new k(t3, {}, { px: V(t3, y.narrow ? 16 : 20), weight: 900, color: D.title }, _(`ui.create.gender.${e4}`))), n4;
    };
    c2.add(l2(i2)), c2.add(new A(t3, { h: s2, dir: `row`, align: `center` })).add(new xe(t3, { w: U(34) / r2, h: U(26) / r2 }, `right`, `fat`)), c2.add(l2(a2)), Q(e3, t3, n3, _(`ui.item.genderSwapConfirm`, { gender: o2, item: { $: `item`, id: h } }), true);
  }, onconfirm: () => {
    T(`useItem`, { uid: n2.uid }), N();
  } });
}
function Ne(e2, t2, n2) {
  let i2 = te(), c2 = r[n2.id]?.box;
  if (!i2 || !c2) return;
  let l2 = s(n2.id, i2), u2 = l2[0];
  if (!u2) return;
  let d2 = u2, f2 = () => W(n2.id, d2), p2 = Y(e2, t2, { width: 460, item: () => f2().pick ?? n2.id, medal: () => r[n2.id]?.icon ?? `present`, bare: !y.short, zoom: Z(), sub: y.short ? void 0 : () => S.item(n2.id), solo: { icon: r[n2.id]?.icon ?? `present` }, title: () => _(`ui.item.boxTitle`), confirmLabel: () => _(`ui.item.openBox`), danger: () => !!f2().low, twice: () => f2().low ? _(`ui.item.boxOpenAnyway`) : void 0, body: (e3, t3, r2) => {
    let s2 = f2(), u3 = y.narrow;
    if (l2.length > 1) {
      let i3 = l2.length === 8 ? 4 : u3 ? 3 : Math.min(6, l2.length), a2 = Math.floor(u3 ? (r2 - 6 * (i3 - 1)) / i3 : Math.min(64, (r2 - 6 * (i3 - 1)) / i3 - 4)), o2 = e3.add(l2.length === 8 ? new de(t3, { w: r2 }, { cols: i3, gap: 6, rowGap: 8 }) : new ve(t3, { w: r2 }, 6, 8));
      for (let e4 of l2) {
        let r3 = W(n2.id, e4).pick;
        o2.add($(t3, a2, r3 ? he({ uid: ``, id: r3, qty: 1 }).icon : void 0, S.slot(e4), e4 === d2, void 0, () => {
          d2 = e4, p2.refresh();
        }, u3 ? U(58) : void 0, i3 === 4 ? 12 : 14));
      }
    }
    if (s2.pick && s2.q) {
      let n3 = e3.add(new A(t3, { dir: `row`, align: `center`, gap: 12, pad: [4, 0] })), r3 = n3.add(new _e(t3, {}, { size: u3 ? U(50) : 64, compare: false, noPin: true }));
      r3.item = { uid: `box-${s2.pick}`, id: s2.pick, qty: 1, q: s2.qi };
      let i3 = n3.add(new A(t3, { dir: `col`, align: `start`, gap: 4, grow: 1, shrink: 1, w: 0 }));
      i3.add(new B(t3, {}, { px: V(t3, y.short ? 19 : 23), weight: 800, color: j(s2.q.color, 72, E.navy900) }, S.item(s2.pick), 1.2)), i3.add(new F(t3, {}, { text: S.rarity(s2.qi), color: s2.q.color, solid: true }));
    }
    a(d2, o(i2), i2.legacyGearSlots) || Q(e3, t3, r2, S.slotLock(d2), true), s2.low && Q(e3, t3, r2, _(`ui.item.boxBelow`, { req: S.levelShort(s2.low.req), me: S.levelShort(o(i2)) }), true), s2.next ? Q(e3, t3, r2, s2.soon === null ? _(`ui.item.boxNext`, { level: S.levelShort(s2.next.at), item: S.item(s2.next.id) }) : _(`ui.item.boxSoon`, { n: v(s2.soon), item: S.item(s2.next.id) }), false) : c2.tier ? s2.low && typeof c2.set == `string` && Q(e3, t3, r2, _(`ui.item.boxPkUp`), false) : Q(e3, t3, r2, _(`ui.item.boxNote`), false);
  }, onconfirm: () => {
    ie(), T(`openBox`, { uid: n2.uid, slot: d2 }), N();
  } });
}
export { Ce as a, Ae as c, Oe as d, De as f, X as i, ke as l, Ne as n, Me as o, Ee as r, je as s, Z as t, we as u };
