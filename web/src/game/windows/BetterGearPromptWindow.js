// Thiên Kiếp Lục — src/game/windows/BetterGearPromptWindow.js
import "../core/rolldownRuntime.js";
import { $ as e, G as t, U as n, q as r } from "../core/client.js";
import { Fc as i, Pc as a, Qs as o, lg as s, sn as c } from "../data/maps.js";
import { nc as l } from "../data/tinhVuc.js";
import { Ir as u } from "../data/activityDrops.js";
import { _ as d, d as f, v as p } from "../core/i18nTranslator.js";
import { r as m } from "../core/gameSessionStore.js";
import { t as ee } from "../core/art.v2.js";
import { f as h } from "../core/windowManagerStore.js";
import { t as te } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { Et as g, Ft as _, It as v, Mt as y, Nt as b, Ot as x, Pt as ne, o as S, wo as re } from "../network/net.js";
import { n as ie } from "../engine/motion.js";
import { h as ae } from "../hud/PartyAndTargetFramesHud.js";
import { t as C } from "../engine/phaser.js";
import { Q as w, U as oe, a as T, ct as E, i as D, n as O, r as k, rt as A } from "../ui/canvasFlexLayoutNode.js";
import { r as j } from "../ui/parts.js";
import { D as se, I as ce, M as le, _ as ue } from "../ui/layout.js";
import { d as de, k as fe, n as pe } from "../ui/pop.js";
import { t as M } from "../ui/canvasButtonsAndInputs.js";
import { i as me } from "../data/itemsAndEquipmentCatalog.js";
import { w as he, y as ge } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as _e } from "../hud/SkillShortcutBarHud.js";
import { t as N } from "../core/ornament.js";
import { t as ve } from "../core/ringed.js";
import { t as ye } from "../core/coach.js";
import { r as be } from "../ui/actionGuide.js";
import { t as xe } from "../ui/beckon.js";
import { t as Se } from "../ui/button.js";
C();
var P = 15e3;
function F(e2) {
  let t2 = a(e2.id) ? `jade` : o[e2.id]?.slot, { sect: r2, equipment: s2, stats: d2 } = m;
  if (!t2 || !r2 || !s2 || !d2) return 0;
  let f2 = s2[t2]?.id;
  return i(f2) && o[e2.id]?.set !== o[f2]?.set ? 0 : n(() => {
    let n2 = m;
    return l(e2, r2, c(n2), n2.legacyGearSlots) ? 0 : u({ ...n2, equipment: { ...s2, [t2]: e2 } }) - u(n2);
  });
}
function Ce(i2 = () => false) {
  let a2 = e({ offer: null }), s2 = null, c2 = [];
  function l2(e2) {
    let t2 = null;
    c2 = c2.filter((t3) => e2.some((e3) => e3.uid === t3));
    for (let n2 of c2) {
      let r2 = e2.find((e3) => e3.uid === n2), i3 = F(r2);
      i3 > 0 && (!t2 || i3 > t2.gain) && (t2 = { item: r2, gain: i3 });
    }
    return t2 && (c2 = c2.filter((e3) => e3 !== t2.item.uid)), t2;
  }
  let u2 = () => {
    a2.offer = m.inventory ? l2(m.inventory) : null;
  };
  return { get offer() {
    return a2.offer;
  }, dismiss: u2, stop: t(() => {
    r(() => {
      let e2 = m.inventory;
      if (m.realm, m.layer, m.legacyGearSlots, !e2) return;
      if (!s2) {
        s2 = new Set(e2.map((e3) => e3.uid));
        return;
      }
      for (let t3 of e2) s2.has(t3.uid) || (s2.add(t3.uid), o[t3.id]?.slot && c2.push(t3.uid));
      let t2 = n(() => a2.offer);
      (!t2 || !e2.some((e3) => e3.uid === t2.item.uid)) && (a2.offer = l2(e2));
    }), r(() => {
      let e2 = a2.offer;
      if (!e2 || h.dialog || i2()) return;
      e2.item.uid;
      let t2 = setTimeout(u2, P);
      return () => clearTimeout(t2);
    });
  }) };
}
var I = N(A.lg + 1);
function L(e2) {
  let t2 = p.narrow, r2 = t2 && !p.short, i2 = new le(e2, { depth: 26, place: (e3, t3, n2, i3) => {
    let a3 = ue();
    return r2 ? [e3 - a3.edgeR - n2 - 10, t3 - a3.dockClear - 30 - i3] : [(e3 - n2) / 2, t3 - (p.short ? Math.max(a3.dockClear, _e.landTop) + 60 : a3.dockClear + 110) - i3];
  } }), a2 = i2.top.add(new k(i2, {})), c2 = a2.add(new ve(i2, { dir: `row`, align: `center`, gap: t2 ? 8 : 18, pad: t2 ? [7, 9] : [16, 22, 16, 16] }, `better-card2`, I, 0));
  x.set(`better`, () => ye(e2, c2));
  let l2 = (t2 ? 48 : 86) * se(), u2 = c2.add(new k(i2, { w: l2, h: l2, shrink: 0 })), C2 = u2.add(new D(i2, { abs: { x: 0, y: 0 }, w: l2, h: l2 }, `better-glow`, null)), N2 = u2.add(new T(i2, { abs: { x: 0, y: 0 }, w: l2, h: l2 })), P2 = u2.add(new T(i2, { abs: { x: 4, y: 4 }, w: l2 - 8, h: l2 - 8 })), F2 = u2.add(new j(i2, Math.round(l2 * 0.62), ``)), L2 = u2.add(new fe(i2, { abs: { x: 0, y: 0 } }, t2 ? 48 : 86)), R2 = u2.add(new O(i2, { abs: { x: 3, y: 3 } }, { px: p.short ? Math.max(i2.fs(`xs`), 12 * oe() * i2.tz) : i2.fs(`xs`), weight: 900, color: w.gold200, halo: w.navy900, stroke: 3, shadowY: 0 }));
  u2.add(new D(i2, { abs: { x: l2 - (t2 ? 15 : 19), y: l2 - (t2 ? 15 : 19) }, w: t2 ? 18 : 22, h: t2 ? 18 : 22, dir: `row`, align: `center`, justify: `center` }, `better-up`, { r: A.pill, fill: [[0, `#5fd08d`], [1, `#2f9e5f`]], border: [2, `#ffffff`] })).add(new O(i2, {}, { px: i2.fs(`micro`), weight: 900, color: `#ffffff` }, `▲`)), u2.onTap(() => {
    let t3 = X.offer;
    t3 && me(e2, u2, { item: t3.item, compare: true });
  });
  let z = c2.add(new k(i2, { dir: `col`, gap: t2 ? 2 : 4, align: `start`, shrink: 1 })), we = z.add(new D(i2, { pad: [1, 10], dir: `row`, align: `center` }, `better-tag`, { r: A.pill, fill: `#eef1f6` })), B = !t2 || p.short, Te = we.add(new O(i2, { maxW: B ? 200 : 118 }, { px: i2.fs(`xs`), weight: 700, color: w.ink500 }, d(`ui.gear.better`))), V = z.add(new O(i2, { maxW: B ? 240 : 128 }, { px: i2.fs(`md`), weight: 800, color: w.ink900 })), H = z.add(new D(i2, { pad: [1, 10], dir: `row`, align: `center`, shrink: 0 }, `better-gain`, { r: A.pill, fill: `#e3f6e8` })).add(new O(i2, { shrink: 0 }, { px: i2.fs(p.short ? `xs` : `sm`), weight: 800, color: `#1d7a4a` })), U = t2 && !r2, W = c2.add(new k(i2, { dir: U ? `row` : `col`, gap: U ? 4 : t2 ? 6 : 8, align: U ? `center` : `stretch`, shrink: 0 })), G = new ae(), K = new M(i2, { grow: 1 }, { variant: `gold`, size: p.ctl, icon: `chest-armor`, text: d(`ui.gear.wear`) }, () => {
    let e3 = X.offer;
    e3 && G.run(() => S(`equip`, { uid: e3.item.uid }), { until: () => Object.values(m.equipment ?? {}).some((t3) => t3?.uid === e3.item.uid), then: (e4) => {
      e4 && Y(`complete`);
    } });
  });
  be(K, `wear`, () => b() && !G.on);
  let q = W.add(new xe(i2, { justify: `center` }, K)), J = false, Y = (e3) => {
    J &&= (e3 === `complete` ? (_(), q.set(false)) : y(), false);
  }, X = Ce(v), Z = U ? W.add(new Se(i2, {}, `soft`, p.ctl)) : W.add(new M(i2, {}, { variant: `line`, size: p.ctl, icon: `hourglass`, text: d(`ui.gear.later`) }, () => {
    Y(`skip`), X.dismiss();
  }));
  U ? (Z.add(de(i2)), Z.onTap(() => {
    Y(`skip`), X.dismiss();
  })) : a2.add(new pe(i2, { abs: { r: -8, y: -8 } }, () => {
    Y(`skip`), X.dismiss();
  }));
  let Q = null, Ee = () => {
    if (Q?.remove(), Q = null, ie()) return;
    let t3 = { p: 0 }, n2 = r2 ? 12 : 14, o2 = i2.k, s2 = (e3) => {
      let t4 = 0.96 + 0.04 * e3;
      a2.c.setAlpha(e3).setScale(t4).setPosition(Math.round((a2.x + (1 - t4) * a2.w / 2) * o2), Math.round((a2.y + (1 - t4) * a2.h / 2 + n2 * (1 - e3)) * o2));
    };
    s2(0), Q = e2.tweens.add({ targets: t3, p: 1, duration: 350, ease: `Cubic.easeOut`, onUpdate: () => s2(t3.p), onComplete: () => s2(1) });
  }, $ = ``, De = ce(() => {
    Te.text = d(`ui.gear.better`), K.label.text = d(`ui.gear.wear`), U || (Z.label.text = d(`ui.gear.later`));
    let e3 = X.offer, t3 = !!e3 && !h.dialog && !re.edit && !v();
    if (t3 && !a2.shown && Ee(), a2.shown = t3, n(() => {
      g.on !== t3 && (g.on = t3);
    }), !e3) {
      $ = ``;
      return;
    }
    if (t3 && b()) {
      let e4 = !J;
      e4 && (J = true, ne()), q.set(true), e4 && q.pulse();
    } else q.set(false);
    if (V.text = te.item(e3.item.id), e3.item.uid === $) {
      H.text = d(`ui.gear.power`, { n: f(e3.gain) });
      return;
    }
    $ = e3.item.uid;
    let r3 = e3.item, c3 = o[r3.id], p2 = c3?.kind === `gear` ? s[r3.q ?? c3.fixedRarity ?? 0] : null, m2 = p2?.color ?? (c3 ? ge[c3.kind] : void 0), _2 = he(r3), y2 = c3?.icon ?? ``, x2 = y2 ? ee.tile(y2) : null;
    V.style({ color: p2 ? E(p2.color, 85, w.ink900) : w.ink900 }), H.text = d(`ui.gear.power`, { n: f(e3.gain) }), R2.text = r3.plus ? `+${r3.plus}` : ``, R2.shown = !!r3.plus;
    let S2 = p2 === s.at(-1);
    C2.setSkin(S2 ? `better-glow-${p2.color}` : `better-glow`, S2 ? { r: A.md, fill: `rgba(255,255,255,0.01)`, drop: [[0, 10, `${p2.color}b3`]] } : null), _2 ? (L2.shown = false, N2.shown = true, N2.src(`plate:${r3.q ?? c3?.fixedRarity ?? 0}`, _2), P2.shown = !!x2, F2.shown = !x2, x2 ? P2.src(`ic:${y2}`, x2) : (u2.remove(F2), F2 = u2.add(new j(i2, Math.round(l2 * 0.62), y2, m2 ? E(m2, 55, w.ink900) : w.ink700)), F2.lay.abs = { x: (l2 - Math.round(l2 * 0.62)) / 2, y: (l2 - Math.round(l2 * 0.62)) / 2 }, u2.c.bringToTop(R2.c))) : (N2.shown = P2.shown = F2.shown = false, L2.shown = true, L2.setIcon(y2, m2 ? E(m2, 55, w.ink900) : void 0), L2.tint = p2?.color);
  });
  return { root: i2, hideIn: [`covered`], destroy: () => {
    g.on = false, x.delete(`better`), De(), X.stop(), G.done(), Q?.remove(), i2.destroy();
  } };
}
var R = { id: `better`, make: L };
export { L as betterGear, R as block };
