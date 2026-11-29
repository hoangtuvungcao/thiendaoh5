// Thiên Kiếp Lục — src/game/windows/PetEquipmentWindow.js
import { U as e } from "../core/client.js";
import { u as t } from "../core/toastNoticeStore.js";
import { Qs as n, _n as r, ap as i, bp as a, cp as o, yp as s } from "../data/maps.js";
import { Ms as c, Ns as l, Xo as u } from "../data/tinhVuc.js";
import { Tn as d, an as f, bn as p, cn as ee, dn as te, fn as m, gn as ne, in as h, mn as g, on as _, pn as v, xn as y, yn as b } from "../data/companion.v2.js";
import { v as re } from "../network/track.js";
import { n as x } from "../data/artIndex.js";
import { S, _ as C, d as w, f as ie, g as T, p as ae, v as oe } from "../core/i18nTranslator.js";
import { c as E, r as D } from "../core/gameSessionStore.js";
import { d as se, f as ce, u as le } from "../core/windowManagerStore.js";
import { nt as ue } from "../hud/BossDamageRankingHud.js";
import { t as de } from "../data/vietnameseDisplayNames.js";
import { a as O, n as k } from "../data/shared.js";
import { Jo as fe, a as pe, fo as me, o as he, uo as ge } from "../network/net.js";
import { n as _e } from "../engine/motion.js";
import { h as ve } from "../hud/PartyAndTargetFramesHud.js";
import { B as ye } from "../core/assets.js";
import { Q as A, ct as be, i as j, n as M, ot as xe, r as N, rt as P, tt as Se } from "../ui/canvasFlexLayoutNode.js";
import { r as Ce } from "../ui/parts.js";
import { N as we, S as Te, _ as Ee, k as De } from "../ui/pop.js";
import { a as Oe } from "../ui/scroll.js";
import { O as F, P as ke, g as Ae, i as je, n as Me, t as I } from "../ui/canvasButtonsAndInputs.js";
import { At as Ne, Dt as L, J as Pe, Mt as Fe, U as Ie, _ as Le, _t as R, d as Re, kt as ze, t as Be, yt as Ve } from "../ui/window.js";
import { J as He, li as Ue } from "../data/itemsAndEquipmentCatalog.js";
import { t as z } from "../core/art.js";
import { T as B } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as We, r as Ge } from "../ui/mauPick.js";
import { r as Ke, v as V } from "../data/cultivationFormulasCatalog.js";
import { c as qe } from "../engine/char.js";
import { a as Je, f as Ye, g as Xe, h as H, x as Ze, y as U } from "../data/companion.js";
import { i as Qe } from "../core/forge.js";
import { $ as $e, A as et, D as tt, E as nt, M as rt, N as it, O as at, P as ot, T as st, Y as W, b as G, c as ct, d as lt, f as ut, g as dt, h as ft, j as pt, k as K, l as mt, m as ht, o as gt, p as _t, s as vt, u as q, v as yt, w as bt, x as J } from "../shared/upA.js";
import { a as xt, c as St, i as Ct, o as wt, r as Tt, s as Et } from "../core/soPage.js";
import { t as Dt } from "../core/ml.js";
import { r as Ot } from "../shared/locked.js";
import { a as kt, c as At, d as Y, f as jt, g as X, h as Mt, i as Z, l as Q, n as Nt, o as Pt, p as Ft, r as It, s as Lt, t as Rt, u as $ } from "../shared/state.js";
import { n as zt } from "../shared/tabs.js";
var Bt = { id: `thuCu`, title: () => C(`ui.win.thuCu`), icon: `thu-cu-linh-hoan`, width: 760, phoneH: 0.9, phoneFrame: 634, get tall() {
  return K();
}, get maxHeight() {
  return K() ? 680 : void 0;
}, make: nn }, Vt = (e2) => be(H(e2), 55, A.ink900), Ht = () => {
  fe(`mat`);
}, Ut = (e2, t2) => new Ve(e2, {}, { px: J(e2, 14, 10.5), weight: 600, color: mt }, t2, 1.35), Wt = { petPow: `claw-slashes`, petSpd: `run` }, Gt = (e2, t2) => ({ name: kt(e2), val: Pt(e2, t2), r: e2.r, red: b(e2), icon: Dt(e2.k) ?? Wt[e2.k] });
function Kt(e2, t2, n2) {
  let r2 = new N(e2, { dir: `col`, align: `stretch`, gap: G(e2, 2, 2) });
  r2.add(new M(e2, { pad: [0, G(e2, 24, 24), G(e2, 6, 4), 0] }, { px: J(e2, 20, 15), weight: 800, color: q }, C(`ui.tc.road`, { slot: Y(t2) })));
  for (let i2 = 1; i2 <= 5; i2++) {
    let a2 = n2?.q === i2, o2 = !!n2 && i2 < n2.q, s2 = r2.add(new j(e2, { dir: `row`, align: `center`, gap: G(e2, 10, 8), minH: G(e2, 40, 34), pad: [G(e2, 3, 2), G(e2, 8, 6)] }, a2 ? `tc-road-on` : ``, a2 ? { r: P.lg, fill: [[0, `#fff6dc`], [1, `#fdebb8`]] } : null));
    s2.add(new z(e2, { w: G(e2, 26, 22), h: G(e2, 26, 22) }, x(`icon/${$(t2)}`))), s2.add(new j(e2, { dir: `row`, align: `center`, justify: `center`, h: G(e2, 22, 18), minW: G(e2, 52, 44), pad: [0, G(e2, 8, 6)] }, `mau-odds-${H(W(i2))}`, { r: P.pill, fill: H(W(i2)) })).add(new M(e2, {}, { px: J(e2, 14, 11.5), weight: 800, color: `#ffffff` }, Q(i2)));
    let c2 = s2.add(new N(e2, { dir: `col`, align: `start`, gap: 0, grow: 1, shrink: 1 })), l2 = c2.add(new N(e2, { dir: `row`, align: `center`, gap: G(e2, 14, 10) }));
    l2.add(new M(e2, { shrink: 1 }, { px: J(e2, 15, 12.5), weight: 800, color: q }, At(t2, i2))), l2.add(new M(e2, { shrink: 0 }, { px: J(e2, 15, 12.5), weight: 600, color: q }, C(`ui.ml.linesN`, { n: y(i2) }))), !a2 && !o2 && i2 > 1 && n2 && c2.add(new M(e2, { shrink: 1 }, { px: J(e2, 12.5, 10.5), weight: 600, color: mt }, C(`ui.tc.feedNeed`, { n: w(m[i2 - 1]) }))), a2 ? s2.add(Zt(e2, C(`ui.tc.worn`), `gold`)) : o2 && s2.add(new Ce(e2, G(e2, 22, 18), `check-mark`));
  }
  return r2;
}
function qt(e2, t2, n2) {
  let r2 = new R(e2, {}, { icon: $(t2), title: C(`ui.tc.road`, { slot: Y(t2) }), value: n2 ? Q(n2.q) : ``, chevron: true }, () => F(e2.scene, Oe(r2), (e3) => {
    e3.add(Kt(e3.root, t2, n2));
  }, { width: 360 }));
  return r2;
}
var Jt = (e2, t2, n2) => F(e2.scene, Oe(e2), (e3) => {
  e3.add(Kt(e3.root, t2, n2));
}, { width: 380 });
function Yt(e2, t2, n2, r2) {
  let i2 = new N(e2, { dir: `row`, align: `center`, gap: G(e2, 5, 3), shrink: 0 });
  return i2.add(new j(e2, { dir: `row`, align: `center`, justify: `center`, h: G(e2, 16, 16), pad: [0, G(e2, 6, 6)] }, `mau-odds-${n2}`, { r: P.pill, fill: n2 })).add(new M(e2, {}, { px: J(e2, 11.5, 12), weight: 800, color: `#ffffff` }, t2)), i2.add(new M(e2, {}, { px: J(e2, 13.5, 15), weight: 800, color: q }, r2)), i2;
}
var Xt = { force: `paw`, maxHpPct: Dt(`maxHpPct`) ?? `paw`, pow: `claw-slashes`, spd: `run` };
function Zt(e2, t2, n2) {
  let r2 = n2 === `gold` ? [[0, `#ffe68f`], [1, `#f7b93a`]] : n2 === `cream` ? [[0, `#fff8e2`], [1, `#ffe2a6`]] : [[0, `#ffffff`], [1, `#e8f0fa`]], i2 = new j(e2, { dir: `row`, align: `center`, justify: `center`, h: G(e2, 27, 18), pad: [0, G(e2, 11, 7)] }, `tc-mpill-${n2}`, { r: P.pill, fill: r2, drop: [[1, 3, `rgba(20,30,60,0.22)`]] });
  return i2.add(new M(e2, {}, { px: J(e2, 16.5, 12), weight: 800, color: q }, t2)), i2;
}
function Qt(e2, t2) {
  let o2 = (e3) => te.slice(0, e3).map((e4) => [C(`ui.tc.main.${ee[e4].k}`, { v: `` }).trim(), T(Math.round(ee[e4].v * (u[5] ?? 0) * 1e3) / 10)]), s2 = _.map((e3) => ({ k: e3, r: 100 })).sort((e3, t3) => Math.abs(p(t3, 5)) - Math.abs(p(e3, 5))).slice(0, 3).map((e3) => [kt(e3), Pt(e3, 5)]), c2 = Q(5), l2 = h.thuong;
  if (e2 === `lock`) {
    let e3 = O(D), t3 = (e4) => (t4) => new qe(t4, {}, r(e4).realm, 20);
    return { icon: $(`linhHoan`), lock: true, kicker: C(`ui.tl.lock.kicker`), name: C(`ui.win.thuCu`), sub: C(`ui.tc.lockedSub`), gains: { cap: C(`ui.tc.lock.gainMain`, { q: c2 }), lines: o2(3) }, gate: { cap: C(`ui.tl.lock.gate`), rows: [{ lead: t3(e3), text: C(`ui.tl.lock.now`, { realm: k(e3) }) }, { lead: t3(15), text: C(`ui.tl.lock.need`, { realm: k(15) }), tone: `need` }] } };
  }
  return { icon: $(t2), lead: (e3) => new N(e3, { w: 0, h: 0 }), kicker: C(`ui.tc.lock.kicker`), name: C(`ui.tc.tab.${e2}`), sub: C(e2 === `wash` ? `ui.tc.lock.washSub` : `ui.tc.lock.bagSub`, { n: 40 }), gains: e2 === `wash` ? { cap: C(`ui.tc.lock.gainLines`, { q: c2 }), lines: s2 } : { cap: C(`ui.tc.lock.gainMain`, { q: c2 }), lines: o2(3) }, extra: { cap: C(`ui.tc.lock.need`), build: (e3, t3) => {
    e3.add(dt(t3, ``, 0, 1)), e3.add(new M(t3, { pad: [G(t3, 8, 6), 0, G(t3, 2, 2), 0] }, { px: J(t3, 18, 14), weight: 800, color: `#a35a12` }, C(`ui.tc.lock.ways`)));
    for (let [r2, o3] of [[a, l2.phien], [i, l2.tinh]]) {
      let i2 = E(r2), a2 = e3.add(new j(t3, { dir: `row`, align: `center`, gap: G(t3, 10, 8), h: G(t3, 38, 32), pad: [0, G(t3, 12, 10)] }, `tc-way-row`, { r: P.lg, fill: [[0, `#ffffff`], [1, `#eef3fa`]], drop: [[1, 3, `rgba(20,30,60,0.14)`]] }));
      a2.add(new Ce(t3, G(t3, 26, 20), n[r2]?.icon ?? `anvil-impact`)), a2.add(new M(t3, { grow: 1, shrink: 1 }, { px: J(t3, 16, 12.5), weight: 800, color: q }, de.item(r2)));
      let s3 = a2.add(new N(t3, { dir: `row`, align: `center`, shrink: 0 }));
      s3.add(new M(t3, {}, { px: J(t3, 16, 12.5), weight: 800, color: xe(i2, o3) }, w(i2))), s3.add(new M(t3, {}, { px: J(t3, 16, 12.5), weight: 800, color: Se.sub }, `/${w(o3)}`)), a2.add(new M(t3, { shrink: 0 }, { px: J(t3, 18, 14), weight: 800, color: Se.link }, `›`)), a2.onTap(() => Ze(r2, He(r2, Ht))(a2));
    }
  } } };
}
var $t = (e2, t2, n2) => {
  t2.add(V(e2)), t2.add(new I(e2, { shrink: 0 }, { size: `md`, variant: `line`, icon: `anvil-impact`, text: C(`ui.tc.lock.goForge`), dims: { h: G(e2, 46, 38), minW: G(e2, 180, 130), pad: [0, G(e2, 16, 12)] }, px: J(e2, 18, 14) }, n2)), t2.add(V(e2));
};
function en(e2, t2, n2, r2) {
  let i2 = Math.round(n2.big ? G(e2, 135, 80) : G(e2, 75, 50)), a2 = new N(e2, { dir: `col`, align: `center`, gap: -Math.round(G(e2, 3, 2)) }), o2 = a2.add(new De(e2, {}, i2));
  o2.plate = B(t2.q), o2.tint = H(W(t2.q));
  let s2 = n2.selected;
  typeof s2 == `function` ? ze(o2, () => {
    o2.selected = s2();
  }) : o2.selected = s2, n2.worn && (o2.mark = `check-mark`), U(o2, x(`icon/${$(t2.slot)}`), 0.82), n2.fresh && o2.add(new Le(e2, { abs: { r: -2, y: -4 }, pad: [0, 4] }, `gold`, C(`ui.item.new`))), o2.onTap(() => r2(a2));
  let c2 = t2.lines.filter(b).length;
  return c2 && o2.add(new M(e2, { abs: n2.worn ? { x: 4, y: 2 } : { r: 4, y: 2 } }, { px: J(e2, 17, 12), weight: 900, color: A.danger, halo: `#ffffff`, stroke: 3, shadowY: 0 }, String(c2))), a2.add(new j(e2, { dir: `row`, align: `center`, justify: `center`, h: G(e2, 26, 17), pad: [0, G(e2, 10, 6)] }, `tc-cell-n`, { r: P.pill, fill: A.navy800, drop: [[1, 2, `rgba(20,30,60,0.25)`]] })).add(new M(e2, {}, { px: J(e2, 16.5, 11), weight: 800, color: `#ffffff` }, C(`ui.ml.linesN`, { n: t2.lines.length }))), a2;
}
var tn = wt(A.jade500);
function petEquipmentEmptyStage(e2, t2) {
  if (!oe.touch || !et()) return () => {};
  let n2 = e2.hFn, r2 = null;
  e2.hFn = () => {
    if (!t2() || !r2?.c.active) return n2();
    // The caption wraps during arrangement, after the art's first measure.
    r2.measure();
    return Math.max(n2(), (r2.lay.abs?.y ?? 0) + r2.mh + G(e2.root, 0, 4));
  };
  return (t3) => {
    r2 = t3, e2.root.dirty();
  };
}
function nn(r2) {
  let p2 = r2.root, h2 = new Rt(), y2 = h2.ui, b2 = new ve(), w2 = (e2) => r2.crash(e2);
  r2.onDispose(() => b2.done()), Nt.slot && (y2.slot = Nt.slot, Nt.slot = ``), Nt.tab ? (y2.tab = Nt.tab, Nt.tab = ``) : h2.pend && (y2.tab = `wash`);
  let D2 = (e2, t2) => {
    let n2 = t2;
    return JSON.stringify([e2, { ...t2, ...n2.uids ? { uids: [...n2.uids].sort() } : {}, ...n2.locks ? { locks: [...n2.locks].sort((e3, t3) => e3 - t3) } : {} }]);
  }, O2 = (e2, n2) => {
    if (b2.on) return;
    if (ce.connection !== `ok` || !pe.room) {
      t(C(`ui.api.offline`), `error`);
      return;
    }
    let r3 = h2.st, i2 = n2, a2 = i2.uid ?? i2.dst, o2 = new Set(r3?.list.map((e3) => e3.uid)), s2 = r3?.list.find((e3) => e3.uid === a2), c2 = !!a2 && Z(r3, a2), l2 = () => false;
    switch (e2) {
      case `tcForge`:
        l2 = () => h2.list.some((e3) => !o2.has(e3.uid) && e3.slot === i2.slot);
        break;
      case `tcEquip`:
        l2 = () => !!a2 && Z(h2.st, a2) !== c2;
        break;
      case `tcWash`:
        l2 = () => h2.pend?.uid === a2;
        break;
      case `tcKeep`:
        l2 = () => !!r3?.pend && !h2.pend;
        break;
      case `tcSalvage`:
        l2 = () => !!i2.uids?.length && i2.uids.every((e3) => !h2.list.some((t2) => t2.uid === e3));
        break;
      case `tcFeed`:
        l2 = () => {
          let e3 = h2.list.find((e4) => e4.uid === a2);
          return !!e3 && (e3.q !== s2?.q || (e3.f ?? 0) !== (s2?.f ?? 0));
        };
    }
    b2.run(() => he(e2, n2), { key: D2(e2, n2), until: l2 });
  }, k2 = (e2, t2, n2 = {}) => (ze(e2, () => {
    let r3 = b2.at(t2()), i2 = b2.on && !r3, a2 = ce.connection !== `ok`;
    e2.set({ busy: r3, disabled: a2 || i2 || n2.disabled, reason: a2 ? C(`ui.api.offline`) : i2 ? C(`ui.kit.loadLate`) : n2.reason });
  }), e2), fe2 = oe.dev === `tablet`, xe2 = oe.dev === `phone` || fe2 && r2.inner() < 700, De2 = Be(), F2 = r2.body.content.add(new Tt(p2, { dir: `col`, align: `stretch` }, { tint: tn, edge: () => [De2[3], De2[0], De2[1], 0] }));
  r2.body.pin(F2);
  let Le2 = F2.add(new N(p2, { dir: `col`, align: `stretch` }));
  L(Le2, () => `${h2.open}|${!!h2.list.length}`, () => {
    if (F2.shown = h2.open, !h2.open) return;
    let e2 = Le2.add(new Ae(p2, {}, { items: Ft(h2.list.length, !!h2.pend), value: y2.tab }, (e3) => {
      y2.tab = e3;
    }));
    ze(e2, () => {
      e2.items = Ft(h2.list.length, !!h2.pend), e2.value = y2.tab;
    }, w2);
  }, w2);
  let R2 = pt(r2, () => F2.shown ? F2.mh : 0, { sw: 345, band: () => G(p2, 0, 244), so: true }), { stage: B2, info: qe2 } = R2, U2 = et(), K2 = R2.infoW, wt2 = () => h2.pet ? St(h2.pet) : tn, Dt2 = B2.tl.add(new vt(p2, { white: true, tint: tn, h: G(p2, 39, 28), padX: G(p2, 12, 10), px: [J(p2, 17, 11.5), J(p2, 22, 14)], label: C(`ui.power.title`), icon: G(p2, 30, 20) }));
  let reserveEmptyStage = petEquipmentEmptyStage(B2, () => !h2.pet);
  Dt2.icon.add(new Ce(p2, G(p2, 30, 20), `broadsword`)), B2.tl.lay.justify = `center`, B2.plate.shown = false;
  let Bt2 = B2.plate;
  ze(B2, () => {
    R2.retint(wt2()), F2.setTint(wt2());
    let e2 = h2.pet, t2 = JSON.stringify(h2.st?.on ?? {}), n2 = te.map((e3) => Mt(h2.st, e3)?.q ?? 0).join(`,`), r3 = y2.slot, i2 = y2.tab;
    B2.art(JSON.stringify([e2?.sp, e2?.look, e2?.evo, e2?.apt, e2?.name, t2, n2, r3, i2, h2.sel?.q, S.locale]), (t3, n3, a2) => {
      let s2 = (e3, t4) => G(p2, e3, t4), c2 = xe2 || R2.short ? 0 : R2.pd[2], l2 = a2 + R2.top + c2, u2 = wt2(), d2 = R2.short ? Math.min(1, l2 / s2(502, 0)) : 1, f2 = (e3, t4) => s2(e3, t4) * d2, ee2 = Math.max(0.7, d2), m2 = R2.cx(n3), ne2 = xe2 ? n3 + R2.pd[1] + R2.pd[3] : n3 + R2.pd[3], g2 = m2 - ne2 / 2, _2 = -R2.top, v2 = t3.add(new N(p2, { abs: { x: g2 + s2(8, 52), y: _2 + f2(19, 0) }, w: ne2 - 2 * s2(8, 52), dir: `col`, align: `stretch`, gap: f2(1, -6.5) }));
      if (Et(p2, v2, e2 ? de.petName(e2) : C(`ui.tc.noPet`), u2, J(p2, 33, 26) * ee2, { orn: `bell`, knot: f2(55, 43) }), Bt2 = v2, e2) {
        let t4 = v2.add(new N(p2, { dir: `row`, justify: `center` })).add(U2 ? new N(p2, { dir: `row`, align: `center`, gap: s2(0, 7) }) : new j(p2, { dir: `row`, align: `center`, gap: s2(10, 0), h: f2(30, 0), pad: [0, s2(14, 0)] }, `so-sub-${u2.tag}`, { r: P.pill, fill: u2.tag })), n4 = H(o[e2.apt]?.color);
        t4.add(new j(p2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, h: s2(22, 15.5), pad: [0, s2(10, 8)] }, `so-apt-${n4}`, { r: P.pill, fill: be(n4, 45, `#ffffff`) })).add(new M(p2, {}, { px: J(p2, 16, 12), weight: 800, color: be(n4, 28, A.ink900) }, ae({ $: `petApt`, id: e2.apt }))), t4.add(new M(p2, { shrink: 1 }, { px: J(p2, 18, 13.5) * ee2, weight: 800, color: U2 ? A.ink700 : u2.ink }, `${Y(r3)} · ${h2.sel ? Q(h2.sel.q) : C(`ui.tc.empty`)}`));
      }
      let b3 = Math.round(U2 ? s2(0, 175) : Math.min(ne2 * 0.964, l2 - f2(120, 0) - f2(25, 0))), S2 = _2 + (U2 ? s2(0, 55) : f2(120, 0)), w3 = S2 + b3 / 2, ie2 = t3.add(new Ct(p2, b3, u2, Math.round(b3 * (U2 ? 0.17 : 0.13)), e2 && xt(e2.apt)));
      if (ie2.lay.abs = { x: m2 - b3 / 2, y: S2 }, e2) {
        let t4 = Math.round(b3 * (U2 ? 0.8 : 0.76));
        ie2.body.add(new Qe(p2, 1.5)).add(new z(p2, { w: t4, h: t4 }, ye(e2, true), { pos: [0.5, 1] }));
      } else {
        let e3 = R2.short, n4 = Math.round(e3 ? b3 * 0.36 : f2(130, 70)), r4 = e3 ? w3 - b3 * 0.16 : w3 - f2(40, 28);
        t3.add(new Ke(p2, {}, n4, { name: ``, icon: `fox-tail`, on: false })).at(m2, r4);
        let i3 = t3.add(new N(p2, { abs: { x: m2 - b3 * 0.42, y: r4 + n4 / 2 + (e3 ? b3 * 0.03 : s2(10, 3)) }, w: b3 * 0.84, dir: `col`, align: `center`, gap: s2(8, 3) }));
        e3 || i3.add(new Ve(p2, { w: b3 * 0.84 }, { px: J(p2, 15, 10.5), weight: 700, color: Se.body, align: `center` }, C(`ui.tc.noPetSub`), 1.2)), i3.add(new I(p2, {}, { size: `md`, variant: `line`, icon: `paw-heart`, text: C(`ui.win.companion`), dims: { h: s2(36, 26), pad: [0, s2(14, 9)] }, px: J(p2, 16, 11.5) }, () => se(`companion`))), reserveEmptyStage(i3);
      }
      let T2 = Math.round(f2(79, 61)), oe2 = U2 ? ne2 / 2 - s2(0, 76) : b3 * 0.377, E2 = U2 ? [-0.27, 0.14] : [-0.26, 0.34];
      te.forEach((n4, a3) => {
        let o2 = Mt(h2.st, n4), c3 = r3 === n4, l3 = m2 + (a3 < 2 ? -oe2 : oe2), u3 = w3 + b3 * E2[a3 % 2], d3 = t3.add(new N(p2, { abs: { x: l3 - T2 / 2 - s2(20, 12), y: u3 - T2 / 2 }, w: T2 + 2 * s2(20, 12), dir: `col`, align: `center`, gap: -Math.round(T2 * 0.12) })), f3 = d3.add(new Pe(p2, {}, { size: T2, face: c3 ? `gold` : `sky`, node: new z(p2, { w: T2 * 0.72, h: T2 * 0.72 }, x(`icon/${$(n4)}`)), ring: c3 ? `gold` : `silver`, sel: c3 }));
        o2 || f3.kids[0]?.kids[1]?.c.setAlpha(0.45), U2 && c3 && e2 && (i2 === `forge` || o2) && d3.add(Zt(p2, C(i2 === `forge` ? `ui.tc.forging` : `ui.smith.worn`), `gold`)), d3.onTap(() => {
          re.sfx(`click`, { gain: 0.5 }), y2.slot = n4;
        });
      }), B2.tl.lay.abs = { x: g2, y: S2 + b3 - (Dt2.lay.h ?? 0) / 2 }, B2.tl.lay.w = ne2;
      let D3 = s2(98, 48);
      if (nt(t3, u2, D3, U2 ? g2 + ne2 - D3 - 2 : g2 + 2, U2 ? _2 + s2(0, 5) : a2 + c2 - Math.round(D3 * 0.62) - 4, !U2), !xe2) {
        let e3 = R2.short ? 10 : ot(p2, 9);
        t3.add(tt(p2, n3 + e3 / 2, _2 + s2(12, 0), a2 + c2 - _2 - s2(12, 0) - s2(20, 0)));
      }
    }), Dt2.shown = h2.open && !!h2.pet && !!h2.st && h2.pw + h2.cmp > 0, Dt2.set(ue(h2.pw + h2.cmp), h2.cmp || void 0, ue);
  }, w2);
  let Wt2 = (e2, t2) => {
    if (e2 >= 5) return nn2(e2);
    re.sfx(t2 ? `forge-ok` : `claim`), Ye(B2.fx, B2.w, B2.h, { color: W(e2), flash: t2 ? { box: [0.1, 0.18, 0.1, 0.26], mixW: 40, ms: 1080, shape: `ml` } : void 0, wave: t2 ? { x: 0.32, y: 0.3, w: 0.36, border: 4, ms: 1200, delay: 50 } : { x: 0.38, y: 0.36, w: 0.24, border: 3, ms: 1200, delay: 50 } }), r2.scene.events.once(`postupdate`, () => {
      Bt2.c.active && ke(Bt2, 600, 0.85, 150, `Back.easeOut`);
    });
  }, nn2 = (e2) => {
    let t2 = B2.w, n2 = B2.h, i2 = W(e2), a2 = h2.list.find((t3) => y2.fresh.includes(t3.uid) && t3.q >= e2)?.slot ?? y2.slot;
    re.sfx(`kd-rare`);
    let o2 = B2.fx.add(new N(p2, { abs: { x: 0, y: n2 * 0.18 }, w: t2, dir: `col`, align: `center`, gap: 4 })), s2 = Math.round(Math.min(t2, n2) * 0.34);
    o2.add(new z(p2, { w: s2, h: s2 }, x(`icon/${$(a2)}`))), o2.add(new M(p2, {}, { px: p2.fs(`x2`), weight: 800, color: `#ffffff`, halo: A.navy900, align: `center` }, C(`ui.tc.qMoment`, { q: Q(e2) })));
    let c2 = () => {
      o2.parent && o2.parent.remove(o2), o2.destroy();
    };
    if (_e()) {
      r2.scene.time.delayedCall(1200, c2);
      return;
    }
    o2.c.setAlpha(0), Ye(B2.fx, t2, n2, { color: i2, wave: { x: 0.42, y: 0.4, w: 0.16, border: 2, ms: 420 } }), r2.scene.time.delayedCall(420, () => {
      o2.c.active && (re.sfx(`forge-ok`), Ye(B2.fx, t2, n2, { color: i2, flash: { box: [0.05, 0.1, 0.05, 0.18], mixW: 55, ms: 900, shape: `ml` }, wave: { x: 0.28, y: 0.26, w: 0.44, border: 5, ms: 900 } }), o2.c.setAlpha(1), ke(o2, 360, 0.6, 0, `Back.easeOut`), r2.scene.tweens.add({ targets: o2.c, alpha: 0, delay: 520, duration: 360, onComplete: c2 }));
    });
  }, rn = -1;
  r2.watch(() => {
    let t2 = h2.list.length;
    e(() => {
      if (rn >= 0 && t2 > rn) {
        let e2 = h2.list.slice(rn), t3 = e2.reduce((e3, t4) => X(t4) > X(e3) ? t4 : e3);
        y2.fresh = e2.map((e3) => e3.uid), Wt2(t3.q, t3.q >= 4);
      }
      rn = t2;
    });
  }), r2.watch(() => {
    let t2 = y2.washUid, n2 = h2.list, r3 = h2.pend?.uid ?? h2.sel?.uid ?? null;
    (!t2 || !n2.some((e2) => e2.uid === t2)) && e(() => {
      y2.washUid = r3, y2.locks = [];
    });
  }), r2.watch(() => {
    let t2 = h2.sel?.uid;
    !h2.pend && t2 && t2 !== e(() => y2.washUid) && e(() => {
      y2.washUid = t2, y2.locks = [];
    });
  }), r2.watch(() => {
    let t2 = new Set(h2.list.map((e2) => e2.uid)), n2 = y2.sel, r3 = y2.fresh;
    n2.some((e2) => !t2.has(e2)) && e(() => {
      y2.sel = n2.filter((e2) => t2.has(e2));
    }), r3.some((e2) => !t2.has(e2)) && e(() => {
      y2.fresh = r3.filter((e2) => t2.has(e2));
    });
  }), r2.watch(() => {
    let t2 = y2.slot;
    e(() => {
      !y2.multi && y2.sel.length && !h2.list.some((e2) => y2.sel.includes(e2.uid) && e2.slot === t2) && (y2.sel = []);
    });
  });
  let an = (e2, t2) => {
    let n2 = Qt(t2, y2.slot);
    Ot(e2, p2, U2 ? { ...n2, center: J(p2, 0, 23), gains: n2.gains && { ...n2.gains, lines: n2.gains.lines.slice(0, h2.pet ? 3 : 2) } } : n2);
  }, on = null;
  L(qe2, () => String(h2.open), () => {
    on &&= (R2.host.foot.remove(on), null);
    let e2 = qe2.add(new N(p2, { dir: `col`, align: `stretch`, gap: G(p2, 14, 9), grow: 1 }));
    if (!h2.open) {
      let t2 = on = R2.host.foot.add(new lt(p2, R2, true));
      Ot(e2, p2, Qt(`lock`, y2.slot)), t2.add(V(p2)), ge(`activity`) && t2.add(new I(p2, {}, { size: oe.ctl, variant: `line`, icon: `calendar`, text: C(`ui.road.title`) }, () => {
        ce.activityTab = `roadmap`, me(`activity`, true);
      })), t2.add(new I(p2, {}, { size: oe.ctl, variant: `gold`, icon: `lightning-helix`, text: C(`ui.tl.goRealm`) }, () => le(`canhGioi`))), R2.host.syncFoot();
      return;
    }
    Fe(e2, () => y2.tab, (e3, t2) => ({ forge: sn, wash: fn, bag: hn })[t2](e3, Ne(R2.host, e3, new lt(p2, R2, true))), { sc: r2.body, fail: w2 });
  }, w2);
  function sn(e2, t2) {
    let r3 = e2.add(new N(p2, { dir: `row`, align: `center`, gap: G(p2, 12, 8) }));
    L(r3, () => JSON.stringify([y2.slot, h2.sel?.q, S.locale]), () => {
      let e3 = h2.sel, t3 = G(p2, 58, 35);
      r3.add(new Pe(p2, { shrink: 0 }, { size: t3, face: `gold`, ring: `gold`, node: new z(p2, { w: t3 * 0.72, h: t3 * 0.72 }, x(`icon/${$(y2.slot)}`)) }));
      let n2 = r3.add(new N(p2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0 }));
      n2.add(new M(p2, {}, { px: J(p2, 13.5, 10), weight: 600, color: q }, C(`ui.tc.forgeFor`, { slot: Y(y2.slot) }))), n2.add(new M(p2, {}, { px: J(p2, 18, 13.5), weight: 800, color: e3 ? Vt(W(e3.q)) : q }, e3 ? `${Y(y2.slot)} · ${Q(e3.q)}` : Y(y2.slot))), n2.add(new Ve(p2, {}, { px: J(p2, 13, 9.5), weight: 500, color: mt }, C(`ui.tc.pickHint`), 1.2)), r3.add(new Ie(p2, { shrink: 0 }, C(`ui.tc.tab.forge`), [[`anvil-impact`, C(`ui.tc.forgeNote`)], [`than-thu-tinh`, C(`ui.tc.topNote`)]], G(p2, 28.5, 22)));
    }, w2);
    let o2 = e2.add(new N(p2, { dir: `row`, align: `center`, gap: G(p2, 10, 8) })), c2 = [[`thuong`, C(`ui.tc.kind.thuong`), n[a]?.icon], [`thuongPham`, C(`ui.tc.kind.thuongPham`), n[s]?.icon]], l2 = c2.map(([e3, t3, n2]) => o2.add(new I(p2, { grow: 1 }, { size: `md`, variant: `soft`, skin: We(y2.kind === e3), ink: A.ink900, icon: n2, iconSize: G(p2, 22, 15), text: t3, dims: { h: G(p2, 33, 24), pad: [0, G(p2, 12, 6)], gap: G(p2, 6, 5) }, px: J(p2, 13, 11) }, () => {
      y2.kind = e3;
    })));
    ze(o2, () => {
      l2.forEach((e3, t3) => e3.set({ skin: We(y2.kind === c2[t3][0]) }));
    });
    let u2 = e2.add(new N(p2, { dir: `col`, align: `stretch`, gap: G(p2, 8, 5) }));
    L(u2, () => JSON.stringify([y2.kind, y2.slot, h2.st?.fp, h2.st?.tp, h2.list.length, h2.sel?.uid, h2.sel?.lines, y2.fresh, h2.pet?.sp ?? ``, E(a), E(i), E(s)]), () => {
      let e3 = It(h2.st, y2.kind, E), t3 = u2.add(new N(p2, { dir: `row`, align: U2 ? `start` : `center`, justify: `between`, gap: G(p2, 6, 4) })), n2 = (e4, t4) => Ge(p2, Q(t4), H(W(t4)), ie(e4), { pill: J(p2, 11.5, 9.5), pct: J(p2, 13.5, 11), pad: [G(p2, 0.5, 0.5), G(p2, 6, 4)], minW: G(p2, 38, 36), gap: G(p2, 2, 1) });
      e3.odds.forEach((e4, r5) => {
        e4 > 0 && t3.add(U2 ? n2(e4, r5) : Yt(p2, Q(r5), H(W(r5)), ie(e4)));
      }), U2 || (t3.measure(), t3.mw > K2() && (u2.remove(t3), t3 = u2.add(new N(p2, { dir: `row`, align: `start`, gap: G(p2, 6, 4) })), u2.kids.splice(u2.kids.indexOf(t3), 1), u2.kids.unshift(t3), e3.odds.forEach((e4, r5) => {
        e4 > 0 && t3.add(n2(e4, r5));
      })));
      let r4 = y2.kind === `thuong` ? f : 30, i2 = u2.add(new Je(p2, {}, { px: J(p2, 13, 10), weight: 800, color: q }, A.gold500, { h: G(p2, 10, 4) }));
      if (i2.lay.gap = G(p2, 7, 5), i2.set(r4 - e3.pityLeft, r4, y2.kind === `thuong` ? C(`ui.tc.pityThien`, { n: e3.pityLeft }) : C(`ui.tc.pityTop`, { n: e3.pityLeft })), u2.add(new Ve(p2, {}, { px: J(p2, 11, 9), weight: 600, color: mt }, `${C(`ui.tc.capLine`, { main: At(y2.slot, 5) })} · ${C(`ui.tc.bagCount`, { n: h2.list.length, max: 40 })}`, 1.2)), h2.sel && !y2.fresh.length ? (u2.add(cn(h2.sel)), u2.add(ln(y2.slot, h2.sel))) : y2.fresh.length || (u2.add(Ut(p2, C(`ui.tc.slotEmpty`, { slot: Y(y2.slot) }))), u2.add(ln(y2.slot))), y2.fresh.length) {
        let e4 = h2.list.filter((e5) => y2.fresh.includes(e5.uid)).sort((e5, t5) => X(t5) - X(e5)), t4 = e4.find((e5) => e5.slot === y2.slot && !Z(h2.st, e5.uid)), n3 = h2.sel;
        u2.add(un(C(`ui.tc.justMade`)));
        let r5 = u2.add(new N(p2, { dir: `row`, align: `center`, gap: G(p2, 18, 10) })), i3 = r5.add(new Re(p2, { grow: 1, shrink: 1 }, { min: G(p2, 90, 64), gap: G(p2, 10, 6), rowGap: 8, stretch: false, width: () => K2() - G(p2, 150, 100) }));
        for (let t5 of e4) i3.add(en(p2, t5, { selected: false, worn: Z(h2.st, t5.uid), fresh: true, big: e4.length <= 2 }, () => {
          y2.multi = false, y2.sel = [t5.uid], y2.slot = t5.slot, y2.tab = `bag`;
        }));
        t4 && (!n3 || X(t4) > X(n3)) && r5.add(k2(new I(p2, { shrink: 0 }, { size: `md`, variant: `line`, text: C(`ui.tc.wearNow`), dims: { h: G(p2, 44, 32), pad: [0, G(p2, 20, 12)] }, px: J(p2, 18, 13) }, () => O2(`tcEquip`, { uid: t4.uid })), () => D2(`tcEquip`, { uid: t4.uid })));
      }
    }, w2), L(t2, () => JSON.stringify([y2.kind, y2.slot, h2.list.length, E(a), E(i), E(s), S.locale]), () => {
      let e3 = It(h2.st, y2.kind, E), n2 = gt, r4 = [[a, e3.phien, e3.fc.phien], [i, e3.tinh, e3.fc.tinh], [s, e3.than, e3.fc.than]].filter(([, , e4]) => e4 > 0);
      r4.forEach(([e4, r5, i2], a2) => t2.add(st(p2, n2, a2, e4, r5, i2, Ze(e4, He(e4, Ht))))), U2 || t2.add(new Ie(p2, { shrink: 0 }, de.item(a), r4.flatMap(([e4]) => $e(e4)), G(p2, n2.coin[0], n2.coin[1]))), t2.add(V(p2));
      let o3 = (e4) => () => D2(`tcForge`, { slot: y2.slot, kind: y2.kind, n: e4 });
      if (e3.n >= 2) {
        let r5 = e3.n;
        t2.add(k2(bt(p2, n2, false, C(`ui.tc.forgeN`, { n: r5 }), () => O2(`tcForge`, { slot: y2.slot, kind: y2.kind, n: r5 })), o3(r5)));
      }
      let c3 = r4.find(([, e4, t3]) => e4 < t3), l3 = bt(p2, n2, true, C(`ui.tc.forge`), () => {
        c3 ? Ze(c3[0], He(c3[0], Ht))(l3) : O2(`tcForge`, { slot: y2.slot, kind: y2.kind, n: 1 });
      });
      t2.add(k2(l3, o3(1), { disabled: !e3.room, reason: e3.room ? void 0 : e3.why }));
    }, w2);
  }
  function cn(e2) {
    let t2 = new N(p2, { dir: `col`, align: `stretch`, gap: 0 }), n2 = Vt(W(e2.q));
    t2.add(new N(p2, { dir: `col`, align: `stretch`, pad: [0, 0, G(p2, 6, 3), 0] })).add(at(p2, [Y(e2.slot), Q(e2.q), C(`ui.tc.worn`)].join(` · `), h2.pet ? St(h2.pet) : tn, { px: J(p2, 17, 11.6), h: G(p2, 27, 16), icon: U2 ? $(e2.slot) : void 0, rule: U2, ...U2 && { bare: true, color: n2 } })), t2.add(new M(p2, { pad: [0, 0, G(p2, 2, 1), 0] }, { px: J(p2, 15, 11), weight: 800, color: n2 }, At(e2.slot, e2.q)));
    let r3 = { px: J(p2, 13, 9.3), vpx: J(p2, 13.5, 10), ic: G(p2, 17, 11), h: G(p2, 27, 17), rule: false, tone: q, bar: [G(p2, 41, 28), G(p2, 5, 3.5)] };
    for (let n3 of e2.lines) t2.add(_t(p2, Gt(n3, e2.q), r3));
    return t2;
  }
  function ln(e2, t2) {
    let n2 = new N(p2, { dir: `row`, align: `start`, justify: `between`, pad: [G(p2, 6, 0), G(p2, 44, 4), 0, G(p2, 44, 4)] }), r3 = Math.round(G(p2, 42, 40)), i2 = t2?.q ?? 0;
    for (let a3 = 1; a3 <= 5; a3++) {
      let o3 = i2 === a3, s2 = a3 < i2;
      n2.add(new Pe(p2, { shrink: 0 }, { size: r3, face: o3 ? `gold` : `sky`, node: new z(p2, { w: r3 * 0.7, h: r3 * 0.7 }, x(`icon/${$(e2)}`)), ring: a3 > i2 ? `silver` : `gold`, lock: a3 > i2 && !!t2, done: s2, sel: o3, label: Q(a3), labelOn: o3, labelPx: J(p2, 13, 12), labelPad: [G(p2, 1, 0.5), G(p2, 8, 6)] }));
    }
    let a2 = G(p2, 44, 4), o2 = n2.arrange.bind(n2);
    return n2.arrange = (e3, t3, r4, i3) => {
      let s2 = Math.max(0, Math.min(a2, (r4 - n2.kids.reduce((e4, t4) => e4 + (t4.shown ? t4.mw : 0), 0)) / 2));
      n2.lay.pad = [G(p2, 6, 0), s2, 0, s2], o2(e3, t3, r4, i3);
    }, n2.onTap(() => Jt(n2, e2, t2)), n2;
  }
  function un(e2) {
    let t2 = new N(p2, { dir: `row`, align: `center`, gap: G(p2, 12, 8) });
    return t2.add(new M(p2, { shrink: 0 }, { px: J(p2, 24, 15.2), weight: 800, color: `#a35a12` }, e2)), t2.add(dn(`#d9a54a`)), t2;
  }
  function dn(e2) {
    return new Te(p2, { grow: 1, h: 2, minW: 12 }, (t2, n2, r3, i2) => {
      let a2 = t2.createLinearGradient(0, 0, r3, 0);
      a2.addColorStop(0, be(e2, 55, `#ffffff`)), a2.addColorStop(1, `rgba(255,255,255,0)`), t2.fillStyle = a2, t2.fillRect(0, 0, r3, i2);
    });
  }
  function fn(e2, t2) {
    U2 && (e2.lay.gap = G(p2, 0, 6));
    let n2 = (e3) => {
      let t3 = h2.washInst?.lines.length ?? 0, n3 = y2.locks;
      y2.locks = n3.includes(e3) ? n3.filter((t4) => t4 !== e3) : n3.length + 1 < t3 ? [...n3, e3] : n3;
    };
    L(e2, () => JSON.stringify([h2.list.length, !!h2.pet, y2.washUid, h2.washInst?.lines, h2.washInst?.wt, h2.washInst?.wn, h2.pend, y2.locks, h2.st?.wp, S.locale]), () => {
      let t3 = h2.washInst, i2 = h2.pend;
      if (!t3) {
        an(e2, `wash`), fe2 && !xe2 && e2.add(Kt(p2, y2.slot));
        return;
      }
      let a2 = Vt(W(t3.q)), o2 = Z(h2.st, t3.uid), s2 = e2.add(new N(p2, { dir: `row`, align: `center`, gap: G(p2, 10, 8) })), f2 = i2 ? J(p2, 27, 16.6) : J(p2, 20, 14.4), te2 = s2.add(new M(p2, { grow: 1, shrink: 1 }, { px: f2, weight: 800, color: a2 }, [C(`ui.tc.tab.wash`), Y(t3.slot), Q(t3.q), ...o2 && !i2 ? [C(`ui.tc.worn`)] : []].join(` · `)));
      if (we(te2, f2, K2() - G(p2, 48, 36), 0.72), s2.add(new Ie(p2, { shrink: 0 }, C(`ui.tc.tab.wash`), [[`linh-thu-tinh`, C(`ui.tc.washNote`, { n: g, red: 95 })], [`linh-thu-tinh`, `${C(`ui.jade.wash.rule4`, { n: v })} ${C(`ui.ml.wishCost`)}`], [`padlock`, C(`ui.tc.lockHint`)], `${C(`ui.tc.linePool`, { q: Q(t3.q) })}: ${_.map((e3) => `${kt({ k: e3, r: 100 })} ${Pt({ k: e3, r: 100 }, t3.q)}`).join(` · `)}`], G(p2, 34, 25))), i2) e2.add(yt(p2, t3.lines.map((e3) => Gt(e3, t3.q)), i2.lines.map((e3) => Gt(e3, t3.q)), [C(`ui.lt.ph.old`), C(`ui.tc.newLines`)], K2));
      else {
        let i3 = ee[t3.slot], a3 = T(Math.round(i3.v * (u[t3.q] ?? 0) * 1e3) / 10), o3 = C(`ui.tc.main.${i3.k}`, { v: `` }).trim(), s3 = e2.add(new N(p2, { dir: `row`, align: `center`, gap: G(p2, 14, 10) }));
        U2 ? (s3.add(new z(p2, { w: G(p2, 0, 21.7), h: G(p2, 0, 21.7) }, x(`icon/${$(t3.slot)}`))), s3.add(new M(p2, {}, { px: J(p2, 0, 16.6), weight: 800, color: q }, At(t3.slot, t3.q)))) : (s3.add(new Ce(p2, G(p2, 34, 0), Xt[i3.k] ?? `paw`)), s3.add(new M(p2, {}, { px: J(p2, 27, 0), weight: 800, color: q }, o3)), s3.add(new M(p2, {}, { px: J(p2, 30, 0), weight: 800, color: ct }, a3)));
        let c2 = e2.add(new N(p2, { dir: `col`, align: `stretch`, gap: 0 }));
        t3.lines.forEach((e3, i4) => c2.add(rt(p2, Gt(e3, t3.q), { on: y2.locks.includes(i4), toggle: () => n2(i4) }, true, () => Ee(r2.scene, Oe(c2), C(`ui.ml.rTip`, { red: 95 })), K2())));
      }
      let m2 = e2.add(new Je(p2, {}, { px: J(p2, 18, 14.4), weight: 800, color: q }, A.gold500, { h: G(p2, 13.5, 8) }));
      if (m2.lay.gap = G(p2, 9, 4), m2.set(h2.st?.wp ?? 0, g, C(`ui.tc.washPity`, { n: g - (h2.st?.wp ?? 0) })), !i2) {
        let n3 = t3.wt, r3 = c(t3, y2.locks);
        e2.add(it(p2, void 0, C(`ui.jade.wash.wish`), n3 ? kt({ k: n3, r: 100 }) : ``, () => zt(e2, n3, _, (e3) => kt({ k: e3, r: 100 }), v, (e3) => he(`tcWashWish`, { uid: t3.uid, key: e3 }), `linh-thu-tinh`)));
        let i3 = l(t3.wn, d(y2.locks.length), v);
        n3 && !r3 ? e2.add(new Je(p2, {}, { px: J(p2, 15, 12), weight: 700, color: q })).set(v - i3, v, C(`ui.jade.wash.pity`, { n: i3, stat: kt({ k: n3, r: 100 }) })) : r3 && e2.add(Ut(p2, C(`ui.jade.wash.wishHeld`)));
      }
    }, w2), L(t2, () => JSON.stringify([!!h2.washInst, !!h2.pend, y2.locks.length, E(i), S.locale]), () => {
      if (!h2.washInst) {
        $t(p2, t2, () => {
          y2.tab = `forge`;
        });
        return;
      }
      if (h2.pend) {
        let e4 = (e5) => k2(new I(p2, { shrink: 0 }, { size: `md`, variant: e5 ? `line` : `gold`, text: C(e5 ? `ui.tc.keepOld` : `ui.tc.takeNew`), dims: { h: ht(p2, 60, 38), minW: e5 ? G(p2, 160, 110) : G(p2, 172, 141) }, px: ft(p2, 22.5, 17.3) }, () => O2(`tcKeep`, { keep: e5 })), () => D2(`tcKeep`, { keep: e5 }));
        t2.add(V(p2)), t2.add(e4(true)), t2.add(e4(false)), t2.add(V(p2));
        return;
      }
      let e3 = E(i), n3 = d(y2.locks.length), r3 = () => D2(`tcWash`, { uid: y2.washUid, locks: y2.locks });
      t2.add(V(p2));
      let a2 = ut(p2, { w: [304, 231], h: [70, 50], px: [24, 16.6], cpx: [21, 14.4], ic: [26, 18] }, { variant: `gold`, text: C(`ui.tc.wash`), costs: [{ item: i, have: e3, need: n3 }], isBusy: () => b2.at(r3()) }, () => {
        e3 < n3 ? Ze(i, He(i, Ht))(a2) : O2(`tcWash`, { uid: y2.washUid, locks: y2.locks });
      });
      t2.add(k2(a2, r3)), t2.add(V(p2));
    }, w2);
  }
  let pn = (e2) => ({ size: `md`, variant: e2 ? `gold` : `line`, dims: { h: ht(p2, 64, 45), pad: [0, G(p2, 12, 10)] }, px: ft(p2, 18, 14.4) });
  function mn(e2, t2, n2) {
    let r3 = new N(p2, { dir: `col`, align: `stretch`, gap: 0, pad: [G(p2, 10, 6), 0, 0, 0] }), i2 = r3.add(new N(p2, { dir: `row`, align: `center`, gap: G(p2, 12, 8), pad: [0, 0, G(p2, 6, 4), 0] }));
    i2.add(new z(p2, { w: G(p2, 40, 30), h: G(p2, 40, 30) }, x(`icon/${$(e2.slot)}`)));
    let a2 = i2.add(new N(p2, { dir: `col`, align: `start`, gap: 0, shrink: 1 }));
    a2.add(new M(p2, {}, { px: J(p2, 22.5, 16), weight: 800, color: Vt(W(e2.q)) }, `${Y(e2.slot)} · ${Q(e2.q)}`)), n2 && a2.add(new M(p2, {}, { px: J(p2, 16.5, 12.5), weight: 600, color: mt }, t2 ? C(`ui.smith.worn`) : C(`ui.tc.vsWorn`, { item: `${Y(n2.slot)} · ${Q(n2.q)}` })));
    let o2 = { px: J(p2, 18, 13.7), ic: G(p2, 22.5, 16.6), h: G(p2, 27, 20), rule: false }, s2 = ee[e2.slot], c2 = T(Math.round(s2.v * (u[e2.q] ?? 0) * 1e3) / 10), l2 = C(`ui.tc.main.${s2.k}`, { v: `` }).trim(), d2 = (t3, r4) => n2 && n2.uid !== e2.uid ? Math.sign(t3 - r4) : 0;
    return r3.add(_t(p2, { icon: Xt[s2.k], name: l2, val: c2, vs: d2(e2.q, n2?.q ?? 0) }, o2)), e2.lines.forEach((t3, i3) => r3.add(_t(p2, { ...Gt(t3, e2.q), vs: d2(t3.r, n2?.lines[i3]?.r ?? 0) }, o2))), r3;
  }
  function hn(e2, t2) {
    L(e2, () => JSON.stringify([h2.list, !!h2.pet, h2.st?.on, h2.pend?.uid, y2.fresh, y2.slot, y2.multi]), () => {
      if (!h2.list.length) {
        an(e2, `bag`), fe2 && !xe2 && e2.add(Kt(p2, y2.slot));
        return;
      }
      let t3 = y2.multi, n2 = h2.list.filter((e3) => e3.slot === y2.slot), r3 = e2.add(new Ue(p2, {}, G(p2, 12, 9), 6));
      if (r3.add(new M(p2, {}, { px: J(p2, 18, 13.7), weight: 800, color: q }, t3 ? C(`ui.tc.bagCount`, { n: h2.list.length, max: 40 }) : C(`ui.tc.slotCount`, { slot: Y(y2.slot), n: n2.length }))), r3.add(new Ie(p2, {}, C(`ui.tc.tab.bag`), [[$(`linhHoan`), C(`ui.tc.bagNote`, { a: m[1], b: m[2], c: m[3], d: m[4] })]], G(p2, 30, 23))), r3.add(new I(p2, {}, { size: `md`, variant: t3 ? `soft` : `line`, selected: t3, icon: `checklist`, text: C(`ui.tc.multi`), dims: { h: G(p2, 34, 27), pad: [0, G(p2, 12, 10)] }, px: J(p2, 16.5, 13), iconSize: G(p2, 24, 19) }, () => {
        y2.multi = !y2.multi, y2.sel = [];
      })), t3) for (let e3 of [2, 3]) {
        let t4 = Lt(h2.st, e3);
        if (!t4.length) continue;
        let n3 = r3.add(new Me(p2, {}, { text: C(`ui.tc.pickLow`, { q: Q(e3) }) }, () => {
          y2.sel = t4;
        }));
        ze(n3, () => {
          n3.set({ on: t4.length === y2.sel.length && t4.every((e4) => y2.sel.includes(e4)) });
        }, w2);
      }
      let i2 = h2.sel;
      if (i2 && e2.add(i2.q >= 5 ? Ut(p2, C(`ui.tc.feedMax`)) : dt(p2, C(`ui.tc.feedLabel`, { slot: Y(i2.slot) }), i2.f ?? 0, m[i2.q])), !t3 && !n2.length) {
        e2.add(Ut(p2, C(`ui.tc.slotNone`, { slot: Y(y2.slot) }))), e2.add(qt(p2, y2.slot));
        return;
      }
      let a2 = e2.add(new Re(p2, {}, { min: G(p2, 92, 70), gap: G(p2, 14, 10), rowGap: G(p2, 10, 8), stretch: false, width: K2 })), o2 = t3 ? [...h2.list].sort((e3, t4) => te.indexOf(e3.slot) - te.indexOf(t4.slot) || X(t4) - X(e3)) : [...n2].sort((e3, t4) => Number(Z(h2.st, t4.uid)) - Number(Z(h2.st, e3.uid)) || X(t4) - X(e3));
      for (let e3 of o2) a2.add(en(p2, e3, { selected: () => y2.sel.includes(e3.uid), worn: Z(h2.st, e3.uid), fresh: y2.fresh.includes(e3.uid) }, () => {
        if (t3) {
          y2.sel = y2.sel.includes(e3.uid) ? y2.sel.filter((t4) => t4 !== e3.uid) : [...y2.sel, e3.uid];
          return;
        }
        y2.sel = [e3.uid];
      }));
      if (!t3) {
        let t4 = e2.add(new N(p2, { dir: `col`, align: `stretch` }));
        L(t4, () => y2.sel.length === 1 ? y2.sel[0] : ``, () => {
          let e3 = y2.sel.length === 1 ? n2.find((e4) => e4.uid === y2.sel[0]) : void 0, r4 = e3 ?? i2;
          r4 ? t4.add(mn(r4, Z(h2.st, r4.uid), i2)) : e3 || t4.add(Ut(p2, C(`ui.tc.bagHint`)));
        }, w2);
      }
    }, w2), L(t2, () => JSON.stringify([y2.sel, y2.multi, y2.slot, h2.st?.on, h2.pend?.uid, h2.sel?.uid, h2.sel?.q, !h2.list.length]), () => {
      if (!h2.list.length) {
        $t(p2, t2, () => {
          y2.tab = `forge`;
        });
        return;
      }
      let e3 = h2.list.filter((e4) => y2.sel.includes(e4.uid));
      if (!y2.multi) {
        let n3 = e3.find((e4) => e4.slot === y2.slot) ?? h2.sel;
        if (!n3) return;
        let r4 = Z(h2.st, n3.uid);
        t2.add(V(p2)), t2.add(new I(p2, { shrink: 0 }, { ...pn(false), text: C(`ui.tc.washThis`) }, () => {
          y2.washUid = n3.uid, y2.locks = [], y2.tab = `wash`;
        })), t2.add(k2(new I(p2, { shrink: 0 }, { ...pn(!r4), text: C(r4 ? `ui.tc.unequip` : `ui.tc.equip`) }, () => O2(`tcEquip`, { uid: n3.uid })), () => D2(`tcEquip`, { uid: n3.uid })));
        return;
      }
      if (!e3.length) return;
      let n2 = jt(h2.st, e3), r3 = h2.sel;
      if (t2.add(new M(p2, { shrink: 0 }, { px: J(p2, 16.5, 13), weight: 600, color: mt }, C(`ui.tc.selN`, { n: y2.sel.length }))), t2.add(V(p2)), !n2.spare.length) return;
      let i2 = n2.spare.map((e4) => e4.uid), a2 = r3 && ne(r3, h2.pend?.uid), o2 = r3 ? a2 === `max` ? C(`ui.tc.feedMax`) : a2 === `pending` ? C(`ui.tc.feedPend`) : void 0 : C(`ui.tc.feedNoDst`, { slot: Y(y2.slot) }), s2 = () => O2(`tcSalvage`, { uids: i2 }), c2 = () => O2(`tcFeed`, { dst: r3.uid, uids: i2 }), l2 = C(`ui.tc.sure`, { n: n2.spare.length }), u2 = { ...pn(false), text: C(`ui.tc.salvage`, { qty: n2.salvage }) }, d2 = { ...pn(true), text: C(`ui.tc.feedInto`, { slot: Y(y2.slot), pts: n2.feed }), disabled: !!o2, reason: o2 };
      t2.add(k2(n2.precious ? new je(p2, {}, { ...u2, confirm: l2 }, s2) : Xe(new I(p2, {}, u2, s2)), () => D2(`tcSalvage`, { uids: i2 }))), t2.add(k2(n2.precious ? new je(p2, {}, { ...d2, confirm: l2 }, c2) : Xe(new I(p2, {}, d2, c2)), () => D2(`tcFeed`, { dst: r3?.uid, uids: i2 }), d2));
    }, w2);
  }
}
export { Bt as win };
