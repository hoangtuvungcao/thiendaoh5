// Thiên Kiếp Lục — src/game/windows/Saver.js
import "../core/rolldownRuntime.js";
import { f as e, m as t } from "../core/toastNoticeStore.js";
import { n } from "../data/artIndex.js";
import { p as r } from "../core/settings.js";
import { S as i, _ as a, v as o } from "../core/i18nTranslator.js";
import { r as s } from "../core/gameSessionStore.js";
import { t as c } from "../network/connDiag.js";
import { h as ee } from "../engine/tex.js";
import { at as te, nt as l } from "../hud/BossDamageRankingHud.js";
import { t as u } from "../data/vietnameseDisplayNames.js";
import { a as ne } from "../core/indexClient.js";
import { d as re } from "../hud/PartyAndTargetFramesHud.js";
import { S as ie, u as ae } from "../core/assets.js";
import { t as d } from "../engine/phaser.js";
import { Q as f, b as p, i as m, r as h, rt as g } from "../ui/canvasFlexLayoutNode.js";
import { n as oe, r as se } from "../ui/parts.js";
import { D as ce, I as _, M as le } from "../ui/layout.js";
import { M as v, S as ue } from "../ui/pop.js";
import { r as y } from "../ui/scroll.js";
import { ui as de } from "../data/itemsAndEquipmentCatalog.js";
import { r as fe } from "../data/reward.js";
import { a as pe } from "../core/hudSurface.js";
import { t as me } from "../ui/scrim.js";
import { o as he } from "../data/cultivationFormulasCatalog.js";
import { t as b } from "./BattleResultsWindow.js";
d();
var ge = { r: 40, feather: 36, fill: `rgba(0,0,0,0.4)` }, _e = { r: g.x2, fill: `rgba(14,16,48,0.32)`, border: [1, `rgba(255,255,255,0.3)`] }, ve = { r: g.sm, fill: [[0, `#4d6f92`], [1, `#33507a`]] }, ye = { r: g.pill, fill: `rgba(0,0,0,0)`, border: [1.5, `#4f5b6e`] }, x = (e2, t2 = `#ffffff`, n2 = 4) => ({ px: e2, weight: 800, color: t2, halo: f.navy900, stroke: n2, shadowY: 0 }), S = !r && !c;
function be(e2) {
  let t2 = null, n2 = null, r2 = false;
  return (i2) => {
    i2 !== r2 && (r2 = i2, e2.sys?.game?.scene?.getScene(`hud`)?.sys?.setVisible(!i2));
    let a2 = e2.sys?.game?.scene?.getScene(`world`) ?? null, o2 = a2?.sys.isActive() ? a2.cameras.main : null;
    if (!i2 || !o2?.filters) {
      t2 && n2?.filters && (n2.filters.external.remove(t2), p(n2.scene)), t2 = null, n2 = null;
      return;
    }
    S && n2 !== o2 && (t2 = o2.filters.external.addBlur(0, 2, 2, 1), n2 = o2);
  };
}
function xe(e2) {
  let t2 = /* @__PURE__ */ new Set();
  return (n2) => {
    if (n2) {
      for (let n3 of e2.sys?.game?.scene?.getScenes(true) ?? []) n3.sys.settings.key.startsWith(`win:`) && n3.sys.settings.visible && (n3.sys.setVisible(false), t2.add(n3));
      return;
    }
    for (let e3 of t2) e3.sys?.settings && !e3.sys.isSleeping() && e3.sys.setVisible(true);
    t2.clear();
  };
}
function C(r2) {
  let c2 = o.narrow, d2 = o.short, p2 = c2 && !d2, g2 = o.touch, S2 = new le(r2, { depth: 170, place: () => [0, 0] }), C2 = S2.top.add(new me(S2, `dusk`));
  C2.shown = false, g2 ? C2.c.on(`pointerup`, (e2) => {
    !e2.wasCanceled && e2.getDistance() <= 8 * ae && t();
  }) : C2.c.on(`pointerdown`, t);
  let w2 = C2.inner, T = !c2 && !d2, E = C2.box.add(new h(S2, { dir: `col`, align: `center`, justify: p2 ? `start` : d2 ? `between` : `center`, gap: p2 ? 8 : d2 ? 0 : T ? 24 : 14, pad: T ? [0, 0, 84, 0] : 0 })), D = p2 ? E.add(new y(S2, { grow: 1, shrink: 1 }, { fade: false, content: { dir: `col`, align: `center`, justify: `center`, gap: 32 } })) : null, O = (D?.content ?? E).add(new h(S2, { dir: `col`, align: `center`, gap: d2 ? 2 : T ? 6 : 4 })), k = Math.round(Math.max(76, Math.min(d2 ? 84 : p2 ? 230 : 280, w2.h * (d2 ? 0.24 : p2 ? 0.2 : 0.33)))), A = O.add(new h(S2, { w: k, h: Math.round(k * 0.82) })), j = null, Se = A.add(new ue(S2, { abs: { x: 0, y: 0 }, w: k, h: k }, (e2, t2, n2, r3) => {
    j && e2.drawImage(j, 0, 0, n2, r3);
  }));
  ee(n(`ui/saver-seal`), (e2) => {
    j = e2, Se.update(`1`);
  });
  let M = s.sect && s.appearance?.gender ? ie(s.sect, s.appearance.gender, s.realm ?? 0, re(`outfit`)) : ``;
  if (M) {
    let e2 = Math.round(k * 1.1), t2 = A.add(new he(S2, {}, M, e2));
    t2.lay.abs = { x: (k - t2.lay.w) / 2, y: k * 0.85 - e2 };
  }
  let N = O.add(new v(S2, { pad: [d2 ? 0 : 6, 0, 0, 0] }, x(d2 ? Math.round(S2.fs(`x3`) * 1.1) : S2.fs(`x3`), `#ffffff`, 5), 1.15, 0, a(`ui.saver.title`))), P = O.add(new v(S2, {}, { ...x(S2.fs(d2 ? `sm` : `md`), `#ffffff`, 3.5), align: `center` }, 1.35, 0, a(`ui.saver.note`)));
  P.shown = !d2;
  let F = O.add(new v(S2, { pad: [d2 ? 0 : T ? 52 : 4, 0, 0, 0] }, x(S2.fs(d2 ? `sm` : `md`), f.sky100, 3.5), 1.3, 0, ``)), I = O.add(new h(S2, p2 ? { dir: `col`, align: `center`, gap: 8, pad: [8, 0, 0, 0] } : { dir: `row`, align: `start`, gap: d2 ? 16 : 64, pad: [d2 ? 2 : T ? 0 : 10, 0, 0, 0] })), L = b(S2, ``, a(`ui.saver.time`), true), R = b(S2, ``, a(`ui.money.tuVi`), false), z = b(S2, ``, a(`ui.money.linhThach`), false);
  for (let e2 of [L, R, z]) e2.label.style({ color: `#ffffff` });
  if (p2) {
    let e2 = I.add(new h(S2, { dir: `row`, align: `start`, gap: 22 }));
    e2.add(L.col), e2.add(R.col), I.add(z.col);
  } else for (let e2 of [L, R, z]) I.add(e2.col);
  let B = p2 ? new h(S2, { dir: `col`, align: `center`, gap: 10 }) : new m(S2, { dir: `col`, align: `center`, gap: d2 ? 5 : 12, pad: d2 ? [10, 28] : [12, 48, 14, 48] }, `saver-mist`, ge);
  p2 || E.add(B);
  let V = (D?.content ?? B).add(new h(S2, { dir: `col`, align: `center`, gap: T ? 10 : 6 }));
  D && D.content.add(B);
  let Ce = V.add(new v(S2, {}, { ...x(S2.fs(d2 ? `sm` : `md`), `#ffffff`, 3.5), align: `center` }, 1.3, 0, a(`ui.saver.lootCap`))), H = p2 ? V.add(new m(S2, { dir: `row`, align: `center`, pad: [8, 6, 6, 6] }, `saver-band`, _e)) : null, U = H ? H.add(new y(S2, { grow: 1, shrink: 1 }, { axis: `x`, bar: true, content: { dir: `row`, align: `start`, gap: 0 } })) : null, W = H ? H.add(new v(S2, {}, x(S2.fs(`x3`), `#ffffff`, 4), 1, 0, `›`)) : null, G = U?.content ?? V.add(new de(S2, {}, { gap: 4, rowGap: 8, justify: `center`, align: `start`, size: `fit` })), K = V.add(new v(S2, {}, { ...x(S2.fs(`sm`), pe, 3), align: `center` }, 1.4, 0, a(`ui.saver.lootNone`))), q = B.add(new h(S2, { dir: `row`, align: `center`, gap: T ? 10 : 8, pad: [d2 ? 0 : 4, 0, 0, 0] })), J = new se(S2, d2 ? 18 : T ? 27 : 28, `khi-huyet`);
  T || q.add(J);
  let we = q.add(new v(S2, {}, x(S2.fs(d2 ? `sm` : `md`), `#ffffff`, 3.5), 1.2, 0, a(`ui.saver.hp`)));
  T && q.add(J);
  let Y = new oe(S2, { w: p2 ? 0 : d2 ? 200 : 335, ...p2 ? { grow: 1, shrink: 1 } : {}, h: d2 ? 10 : T ? 19 : 15 }, `hp`, false, true);
  T ? q.add(new m(S2, { pad: 1.5 }, `saver-hp-rim`, ye)).add(Y) : q.add(Y);
  let Te = q.add(new v(S2, {}, x(S2.fs(d2 ? `sm` : `md`), `#ffffff`, 3.5), 1.2, 0, ``)), Ee = d2 ? 34 : T ? 88 : 68, X = T ? 108 : 0, De = (e2) => e2.map((e3) => {
    let t2 = new fe(S2, {}, e3, Ee);
    if (!X) return t2;
    t2.slot.slotFont(S2.fs(`sm`)), T && e3.qty > 1 && (t2.slot.count = ``, t2.add(new m(S2, { abs: { r: 4, b: 4 }, pad: [0, 5] }, `saver-qty`, ve)).add(new v(S2, {}, { px: S2.fs(`sm`), weight: 900, color: `#ffffff` }, 1.15, 0, String(e3.qty))));
    let n2 = new h(S2, { dir: `col`, align: `center`, gap: T ? 6 : 3, w: X });
    return n2.add(t2), n2.add(new v(S2, {}, { ...x(S2.fs(`sm`), `#ffffff`, 3.5), align: `center` }, 1.15, 2, u.item(e3.id))).setWrap(X - 4), n2;
  }), Oe = g2 ? `ui.saver.tap` : `ui.saver.wakeMouse`, ke = B.add(new v(S2, {}, { ...x(S2.fs(`md`), `#ffffff`, 3.5), align: `center` }, 1.3, 0, a(Oe))), Z = ``, Q = () => {
    let e2 = C2.inner;
    if (E.lay.w = e2.w, E.lay.h = e2.h, O.lay.pad = [Math.round(k * 0.25) + (p2 ? 4 : 0), 0, 0, 0], p2) {
      O.lay.w = e2.w, N.setWrap(e2.w - 8), F.setWrap(e2.w - 8), D.lay.w = e2.w, V.lay.w = e2.w, H.lay.w = Math.round(e2.w * 0.94);
      let t2 = H.lay.w - 12;
      X = Math.floor(t2 / Math.max(3, Math.min(5, Math.floor(t2 / 88)))), W.lay.abs = { x: H.lay.w - 10, y: Math.round(Ee * ce() * 0.5) - 4 }, q.lay.w = Math.round(e2.w * 0.86), ke.setWrap(e2.w - 8);
    }
    P.setWrap(Math.min(p2 ? 340 : T ? 900 : 620, e2.w - 24)), Ce.setWrap(p2 ? e2.w - 8 : 0), K.setWrap(p2 ? e2.w - 8 : 0), B.lay.w = Math.min(p2 ? e2.w : 880, e2.w), p2 || (G.lay.w = B.lay.w - (d2 ? 24 : 40)), Z = ``, S2.dirty();
  };
  Q(), r2.scale.on(`resize`, Q);
  let Ae = be(r2), $ = xe(r2), je = [_(() => {
    N.text = a(`ui.saver.title`), P.text = a(`ui.saver.note`), Ce.text = a(`ui.saver.lootCap`), K.text = a(`ui.saver.lootNone`), L.label.text = a(`ui.saver.time`), R.label.text = a(`ui.money.tuVi`), z.label.text = a(`ui.money.linhThach`), we.text = a(`ui.saver.hp`), ke.text = a(Oe);
  }), _(() => {
    let t2 = e.on;
    t2 !== C2.shown && (C2.shown = t2, Ae(t2), $(t2), t2 && C2.fadeIn(), S2.dirty());
  }), _(() => {
    if (!e.on) return;
    ne.sec, $(true), F.text = `${s.name ?? ``} · ${u.realmAt(s.realm ?? 0, s.layer)}`, L.val.text = te((Date.now() - e.since) / 1e3), R.val.text = `+${l(e.xp)}`, z.val.text = `+${l(e.stone)}`;
    let t2 = s.stats?.maxHp ?? 0, n2 = t2 ? (s.hp ?? 0) / t2 : 0;
    if (Y.value = n2, Te.text = `${Math.round(n2 * 100)}%`, W && U) {
      let e2 = U.max > 2 && U.pos < U.max - 4;
      e2 !== W.shown && (W.shown = e2, S2.dirty());
    }
    let r3 = `${i.locale}|${e.loot.map((e2) => `${e2.id}:${e2.qty}`).join(`,`)}`;
    if (r3 !== Z) {
      Z = r3, G.clear();
      for (let t3 of De(e.loot.slice(-(d2 ? 6 : 7)))) G.add(t3);
      (H ?? G).shown = e.loot.length > 0, K.shown = !e.loot.length, S2.dirty();
    }
  })];
  return { root: S2, destroy: () => {
    for (let e2 of je) e2();
    Ae(false), $(false), r2.scale.off(`resize`, Q), S2.destroy();
  } };
}
var w = { id: `saver`, layer: `top`, make: C };
export { w as block };
