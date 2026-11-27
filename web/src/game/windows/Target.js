// Thiên Kiếp Lục — src/game/windows/Target.js
import "../core/rolldownRuntime.js";
import { U as e } from "../core/client.js";
import { fm as t } from "../data/maps.js";
import { _ as n, v as r, y as i } from "../core/i18nTranslator.js";
import { o as a } from "../core/phaserSceneBridge.js";
import { o } from "../core/responsiveUiScaler.js";
import { f as s } from "../core/windowManagerStore.js";
import { nt as c } from "../hud/BossDamageRankingHud.js";
import { t as l } from "../data/vietnameseDisplayNames.js";
import { c as u, n as d } from "../data/shared.js";
import { n as f } from "../engine/motion.js";
import { i as p } from "../hud/PartyAndTargetFramesHud.js";
import { t as m } from "../engine/phaser.js";
import { $ as h, Q as g, U as ee, X as _, Y as v, Z as y, ct as b, i as te, n as x, r as S, rt as C, z as ne } from "../ui/canvasFlexLayoutNode.js";
import { c as w, i as T, n as re, r as E } from "../ui/parts.js";
import { I as ie, M as ae, O as oe, _ as D, d as O, l as k, p as A, v as j } from "../ui/layout.js";
import { _ as se, g as M, i as N } from "../ui/pop.js";
import { S as P, b as F, h as ce, l as le, n as ue, o as I, t as de, u as L, x as fe, y as pe } from "../ui/portrait.js";
import { a as me, n as R, s as z } from "../ui/itemAndSkillTooltipBuilder.js";
import { n as he, r as B, t as ge } from "../core/target.js";
import { a as V, l as H, o as _e, s as ve } from "../core/hubSurface.js";
import { i as U } from "../core/gem.js";
import { t as ye } from "../core/vucFlag.js";
import { i as be, l as W } from "../core/playerActs.js";
m();
var xe = (e2) => !e2 || e2 === `var(--text)` ? `#ffffff` : e2 === `var(--rose-600)` ? g.rose600 : e2;
function Se() {
  let e2 = null;
  return (t2) => {
    t2 && !e2 && (e2 = document.createElement(`i`), e2.className = `target-plate`, e2.hidden = true, document.body.append(e2)), !t2 && e2 && (e2.remove(), e2 = null);
  };
}
var G = null;
function Ce(e2, t2, n2) {
  G ??= document.createElement(`canvas`).getContext(`2d`), G.font = `700 ${t2}px ${h}`;
  let r2 = 1, i2 = ``;
  for (let t3 of e2.split(` `)) {
    let e3 = i2 ? `${i2} ${t3}` : t3;
    i2 && G.measureText(e3).width > n2 ? (r2++, i2 = t3) : i2 = e3;
  }
  return r2;
}
function K(e2) {
  let i2 = r.narrow, o2 = r.short ? 50 : i2 ? 56 : r.dev === `tablet` ? 58 : 86, s2 = new ae(e2, { depth: 30, lay: { dir: `col`, align: `stretch`, pad: [0, 0, 0, o2 / 2] }, place: (e3) => {
    let t2 = oe(e3), n2 = s2.top, a2 = r.dev === `tablet` || i2 && !r.short ? o2 / 2 : 0, l3 = r.dev === `tablet` ? e3 - D().cornerR - D().minimapW - 8 - t2.x - a2 : t2.w - a2, d2 = Math.max(t2.w - a2, Math.min(l3, o2 / 2 + u2.mw));
    if (i2 && !r.short && p2.w > 0) {
      let e4 = Math.floor(p2.w - (m2.shown ? m2.w + 3 : 0) - (_2.shown ? _2.w + 3 : 0)), t3 = `${e4}|${h2.text}`;
      t3 !== c2 && (c2 = t3, h2.style({ px: s2.fs(Ce(h2.text, s2.fs(`lg`), (e4 - 4) * s2.k) <= 2 ? `lg` : `md`), wrap: e4, maxLines: 2 }));
    } else i2 && !r.short && s2.shown && !p2.w && s2.dirty();
    return n2.lay.w !== d2 && (n2.lay.w = d2, n2.measure()), me2.lay.abs = { x: -o2 / 2, y: (n2.mh - o2) / 2 }, z2.lay.abs = { x: o2 + (i2 ? 4.5 : 5.5), y: n2.mh + 2 }, [t2.x + a2, t2.y + (r.short ? 11 : 0)];
  } }), c2 = ``, l2 = (e3) => e3 * ee() * s2.tz / s2.k, u2 = s2.top.add(new te(s2, { dir: `col`, align: `stretch`, gap: 2, pad: i2 ? [1.5, 5.5, 2.5, 6] : [2.5, 7.5, 3.5, o2 / 2 + 5.5] }, `target-boss-bare`, null)), p2 = u2.add(new S(s2, { dir: `row`, align: i2 && !r.short ? `start` : `center`, gap: 3 })), m2 = p2.add(new E(s2, j(14), `crown`, `#d98a00`, true)), h2 = p2.add(new x(s2, {}, { px: s2.fs(r.dev === `tablet` || i2 && !r.short ? `lg` : `xl`), weight: 700, color: `#ffffff`, halo: g.navy900 })), _2 = p2.add(new S(s2, { dir: `row`, justify: `center`, align: `center`, w: l2(14), h: l2(12) })), ne2 = _2.add(new x(s2, {}, { px: s2.fs(`xs`), weight: 800, color: g.rose600 })), T2 = u2.add(new S(s2, { dir: `row`, align: `center`, gap: 4, pad: [1, 0] })), k2 = !i2 && r.dev !== `tablet`, A2 = T2.add(new re(s2, { h: r.short ? 17 : i2 ? 22 : k2 ? 33 : 24, grow: 1 }, `boss`, !r.short));
  A2.label?.style({ px: U(s2, k2 ? 22 : 12), stroke: 3.5 });
  let P2 = r.short ? fe(s2, T2, { px: s2.fs(`xs`), weight: 900, color: `#ffffff`, halo: g.navy900, stroke: 3.5 }) : null, F2 = T2.add(new re(s2, { h: i2 ? 12 : 14, grow: 1 }, `hp`)), ce2 = T2.add(new E(s2, j(r.short ? 14 : k2 ? 26 : 18), `flame`, `#e0453a`, true)), le2 = T2.add(new x(s2, {}, { px: r.short ? s2.fs(`xs`) : U(s2, k2 ? 24 : 13), weight: 900, color: `#ffffff`, halo: g.navy900, stroke: 3.5 })), ue2 = u2.add(new x(s2, {}, k2 ? { px: U(s2, 19), weight: 800, color: `#ffffff`, halo: g.navy900, stroke: 3.5, shadowY: 0 } : { px: s2.fs(i2 ? `xs` : `sm`), weight: 700, color: `#ffffff`, halo: g.navy900, stroke: 2.5, shadowY: 0 })), I2 = u2.add(new te(s2, { h: 5 }, `sysbar5`, { r: C.sm, border: [1, g.navy800], fill: [[0, g.navy900], [1, `#2f3d62`]], drop: [[1, 0, `rgba(255,255,255,0.7)`]] })), L2 = v(e2, `tp-cast-run`, { r: C.sm - 1, h: 3, fill: y.cast.map((e3, t2) => [t2 === 0 ? 0 : t2 === 1 ? 0.55 : 1, e3]), gloss: [0.45, `rgba(255,255,255,0.45)`, `rgba(255,255,255,0.12)`] }, s2.k), pe2 = e2.add.nineslice(0, 0, L2.key, void 0, 10, L2.h, L2.l, L2.r, 0, 0).setOrigin(0, 0);
  I2.c.add(pe2);
  let me2 = s2.top.add(new de(s2, { abs: { x: -o2 / 2, y: 0 } }, { size: o2 })), z2 = s2.top.add(new S(s2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, gap: 2 })), ge2 = l2(i2 ? 26 : k2 ? 38 : 30), V2 = Array.from({ length: 4 }, () => {
    let t2 = z2.add(new te(s2, { w: ge2, h: ge2, dir: `row`, justify: `center`, align: `center` }, `tp-fx-tile`, { r: C.sm + 1, border: [1.5, `rgba(120,140,190,0.55)`], fill: [[0, `rgba(28,40,78,0.72)`], [1, `rgba(18,26,52,0.82)`]] })), n2 = { p: t2, ic: t2.add(new E(s2, i2 ? j(r.touch ? 22 : 20) : Math.round(ge2 * 0.86))), n: t2.add(new x(s2, { abs: { r: -2, b: -3 } }, { px: s2.fs(`microSm`), weight: 900, color: `#ffffff`, halo: g.navy900, stroke: 2.5, shadowY: 0 })), id: ``, stacks: 0, ends: 0, icon: `` };
    return t2.onTap(() => {
      if (!n2.id) return;
      let r2 = R(n2.id, n2.stacks, n2.ends);
      r2 && M(e2, N(t2), r2);
    }), n2;
  }), H2 = z2.add(new S(s2, { w: 4 })), _e2 = z2.add(new x(s2, {}, { px: k2 ? U(s2, 19.5) : s2.fs(`xs`), weight: 800, color: `#ffffff`, halo: g.navy900, stroke: 3.5 }));
  u2.onTap(() => a.scene?.cycleTarget());
  let ve2 = ``;
  _2.onTap(() => se(e2, N(_2), ``, ve2));
  let ye2 = ``;
  m2.onTap(() => {
    ye2 && se(e2, N(m2), ``, ye2);
  }), ce2.onTap(() => se(e2, N(ce2), ``, n(`ui.boss.enraged`)));
  let be2 = Se(), W2 = ``, G2 = ``, K2 = ie(() => {
    let n2 = he();
    if (s2.shown = !!n2, be2(!!n2), !n2) {
      W2 = ``, G2 = ``;
      return;
    }
    let i3 = B(n2, r.narrow);
    if (n2.id !== W2 && (W2 = n2.id, f() || (s2.top.c.setAlpha(0), e2.tweens.killTweensOf(s2.top.c), e2.tweens.add({ targets: s2.top.c, alpha: 1, duration: 140 }))), me2.set(i3.foe ? { name: n2.name, sect: n2.sect, gender: n2.gender, realm: n2.realm ?? 0, size: o2, edge: i3.elColor } : { mob: n2.type, size: o2, tone: n2.boss || i3.rank ? `gold` : `navy`, edge: i3.elColor }), m2.shown = !!i3.rank, i3.rank && (m2.name(i3.rank.icon), ye2 = i3.rank.tip), h2.text = n2.name, h2.style(n2.boss ? { color: b(g.gold200, 50, g.gold300), halo: b(g.rose700, 60, g.navy950) } : { color: b(xe(i3.nameColor), 45, `#ffffff`), halo: g.navy900 }), _2.shown = i3.edge !== 1, ne2.text = i3.edge > 1 ? `▲` : `▼`, ne2.style({ color: i3.edge > 1 ? g.up : g.rose600 }), ve2 = i3.elTip, A2.shown = !!n2.boss, F2.shown = !n2.boss, n2.boss) {
      let e3 = w(n2.hp, n2.maxHp, i3.layer);
      A2.value = e3.pct, A2.layers(e3.left, e3.total, i3.ticks), A2.pulse = i3.enraged;
      let t2 = `${Math.max(+(n2.hp > 0), Math.round(e3.pct * 100))} %`;
      A2.label && (A2.label.text = t2), P2 && (P2.text = t2);
    } else F2.value = n2.hp / (n2.maxHp || 1), F2.pulse = i3.enraged;
    P2 && (P2.shown = !!n2.boss), ce2.shown = i3.enraged, le2.shown = !!i3.layersLeft, le2.text = `×${i3.layersLeft}`, ue2.shown = !i3.casting, I2.shown = i3.casting, ue2.text = d(n2.level), ue2.style({ color: i3.lvlColor ? i3.lvlColor : `#ffffff` }), u2.c.setAlpha(i3.dead ? 0.75 : 1), me2.c.setAlpha(i3.dead ? 0.75 : 1);
    let a2 = i3.fx.slice(0, i3.fxMax);
    V2.forEach((e3, n3) => {
      let r2 = a2[n3];
      if (e3.p.shown = !!r2, !r2) {
        e3.id = ``;
        return;
      }
      let i4 = t[r2.id];
      e3.id = r2.id, e3.stacks = r2.stacks, e3.ends = r2.ends, e3.icon !== `${i4.icon}|${i4.color}` && (e3.icon = `${i4.icon}|${i4.color}`, e3.ic.name(i4.icon, i4.color)), e3.n.text = r2.stacks > 1 ? String(r2.stacks) : ``, e3.n.shown = r2.stacks > 1;
    }), _e2.shown = H2.shown = i3.fx.length > i3.fxMax, _e2.text = `+${i3.fx.length - i3.fxMax}`, z2.shown = a2.length > 0, n2.id !== G2 && (G2 = n2.id, s2.dirty());
  }), q2 = 0, J2 = 0;
  return { root: s2, hideIn: [`story`, `decor`, `covered`], tick: (e3) => {
    if (O(`top`) !== J2 && (J2 = O(`top`), s2.dirty()), A2.tick(e3), F2.tick(e3), I2.shown && s2.shown) {
      q2 = (q2 + e3) % 2800;
      let t2 = q2 < 1400 ? q2 / 1400 : 2 - q2 / 1400, n2 = 0.5 - Math.cos(t2 * Math.PI) / 2, r2 = s2.k, i3 = I2.w - 2;
      pe2.setSize(Math.max(L2.l + L2.r, Math.round(i3 * 0.35 * r2)), L2.h).setPosition(Math.round((1 + i3 * 0.65 * n2) * r2), Math.round(r2));
    }
  }, destroy: () => {
    K2(), be2(false), e2.tweens.killTweensOf(s2.top.c), s2.destroy();
  } };
}
function q(t2) {
  let a2 = r.narrow, d2 = r.short, f2 = d2 ? 66 : a2 ? 54 : r.dev === `tablet` ? 84 : 87, m2 = a2 || d2 || r.dev === `tablet` ? f2 : 92, h2 = pe(m2), ee2 = a2 ? 0 : Math.round(f2 * 0.85), v2 = o(), y2 = 0, b2 = new ae(t2, { depth: 30, lay: { dir: `col`, align: `stretch` }, cluster: true, place: (e2) => {
    let t3 = e2 * v2, n2 = r.dev === `phone`, i2 = oe(t3), o2 = r.dev === `tablet`, s2 = o2 ? D().cornerL + D().sideW + 14 : D().cornerL + D().face + (r.dev === `desktop` || r.short ? 14 : 8), c2 = t3 - D().cornerR - D().minimapW - 8 - s2, l2 = r.dev === `desktop` ? D().edgeTop + 68 : r.short ? Math.max(D().bandTop, O(`top`) + 4) + 11 : o2 ? k() + 4 : D().edgeTop;
    if (r.dev === `desktop`) {
      let e3 = A(t3, l2, l2 + (b2.top.mh || 90) * v2, 8)[1];
      e3 < t3 && ((e3 - s2) / v2 >= Math.max(320, Ve) ? c2 = Math.min(c2, e3 - s2) : l2 = O(`rail`) + 8);
    }
    let u2 = n2 ? i2.w : d2 ? 236 : Math.max(a2 ? 236 : 320, Math.min(a2 ? 340 : 386, c2 / v2)), p2 = He(u2, n2 ? i2.w : Math.max(u2, c2 / v2));
    b2.top.lay.w !== p2 && (b2.top.lay.w = p2, b2.top.measure());
    let m3 = (a2 ? 0 : Math.round(f2 * 0.08)) + (R2.mh + M2[0] - M2[2]) / 2 - (a2 ? 0 : 3), h3 = y2 ? Math.max(0, y2 - m3 + 1 / b2.k) : 0;
    return n2 ? [i2.x, Math.max(i2.y, h3)] : [s2 / v2, Math.max(l2 / v2, h3)];
  } }), w2 = a2 ? 2 : Math.round(f2 * 0.15), E2 = a2 && !d2 && i.w < 380, j2 = a2 && !d2, M2 = a2 ? [5, j2 ? 6 : 10, 5, w2] : d2 ? [5, 12, 5, w2] : [6, 16, 6, w2];
  b2.top.lay.pad = [a2 ? 0 : Math.round(f2 * 0.08), 0, Math.round(f2 * 0.1), 0];
  let R2 = b2.top.add(new ce(b2, { dir: `row`, align: `center`, gap: j2 ? 4 : a2 ? 6 : 8, pad: M2, minH: ee2 }, `pfSlimF`, V()));
  R2.plateLeft = Math.round(w2 + f2 / 2 - f2 * 0.56);
  let he2 = Math.max(ee2 - M2[0] - M2[2], f2 * 0.7), B2 = R2.add(new S(b2, { w: f2, h: he2 })), U2 = he2 / 2 - (a2 ? 0 : 3), xe2 = B2.add(new de(b2, { abs: { x: (f2 - h2) / 2, y: U2 - h2 / 2 } }, { size: h2, ring: `none`, bare: true, under: true, bust: le, motion: true, motionPriority: 1 })), Se2 = B2.add(F(b2, m2, f2 / 2, U2)), G2 = R2.add(new S(b2, { dir: `col`, align: `stretch`, gap: a2 ? 2 : 3, grow: 1, shrink: 1 })), Ce2 = G2.add(new S(b2, { dir: `row`, align: `center`, gap: 6 })), K2 = a2 ? `md` : `xl`, q2 = Ce2.add(new x(b2, { shrink: 0 }, { px: b2.fs(K2), weight: 800, ...H() })), J2 = Ce2.add(new ye(b2, Math.max(8, Math.round(b2.fs(K2) / b2.k * 0.72)))), Y = G2.add(new S(b2, { dir: `row`, align: `center`, gap: 4 })), we = Y.add(new x(b2, { shrink: 1 }, { px: b2.fs(a2 ? `xs` : `lg`), weight: 800, ...H() })), Te = G2.add(new S(b2, { dir: `row`, align: `center`, gap: a2 ? 4 : 6 })), Ee = Te.add(new re(b2, { h: a2 ? d2 ? 12 : 10 : 13, grow: 1 }, `hp`, false, !V())), De = a2 ? fe(b2, Te, { px: b2.fs(`xs`), weight: 800, ...H() }) : Te.add(new x(b2, { abs: { x: 0, y: 0 } }, { px: b2.fs(`xs`), weight: 800, ...H() })), X = R2.add(new S(b2, { dir: `col`, align: `end`, gap: a2 ? 3 : 4, shrink: 0 })), Z = X.add(new T(b2, a2 ? {} : { h: 24 }, a2 ? `xs` : `sm`));
  Z.dark(V());
  let Oe = !a2 && !d2 && r.dev !== `tablet`, ke = E2 ? 3 : d2 ? 15 : a2 ? 8 : Oe ? 3 : 8, Ae = X.add(new S(b2, { dir: `row`, align: `center`, gap: ke, dy: a2 || d2 ? 0 : Oe ? 8 : 5, dx: Oe ? 2 : 0 })), je = E2 ? 24 : d2 ? 44 : a2 ? 33 : r.touch ? 32 : 36, Me = () => Ae.add(new te(b2, { w: je, h: je, dir: `row`, align: `center`, justify: `center` }, _e(`tf-round-b2`), V() ? { r: C.pill, fill: `rgba(0,0,0,0.272)` } : { ..._(C.pill), border: [1.5, `#dcdfe8`] })), Ne = Me();
  Ne.add(new L(b2, Math.round(je * 0.6), V() ? `#ffffff` : g.navy800));
  let Pe = Me();
  if (Pe.add(new I(b2, Math.round(je * 0.56), V() ? `#ffffff` : g.navy800)), a2 && !E2) for (let e2 of [Ne, Pe]) e2.tapFloor = false, e2.tapMin = d2 ? 32 : 27;
  let Q = a2 ? [[`md`, `xs`], [`xs`, d2 ? `microSm` : `xs`]] : [[`xl`, `lg`], [`lg`, `md`], [`md`, `sm`], [`md`, `xs`]], Fe = ``, Ie = ``, Le = ``, Re = ``, ze = 0, Be = false, Ve = 0, He = (e2, t3) => {
    let n2 = `${e2}|${t3}|${q2.text}|${J2.shown}|${Fe}|${Be}|${Le}`;
    if (n2 === Re) return ze;
    Re = n2, Z.shown = Be, B2.measure(), X.measure();
    let r2 = M2[1] + M2[3] + B2.mw + X.mw + (R2.lay.gap ?? 0) * 2, i2 = ([e3, t4], n3) => (q2.style({ px: b2.fs(e3) }), we.style({ px: b2.fs(t4) }), we.text = n3, Y.shown = !d2 && !!n3, q2.measure(), Y.measure(), Math.max(q2.mw + (J2.shown ? 6 + J2.lay.w : 0), Y.shown ? Y.mw : 0, d2 ? 132 : a2 ? 60 : 120)), o2 = 0;
    for (let t4 of Q) if (o2 = i2(t4, Fe), t4 === Q[0] && r2 + o2 !== Ve && (Ve = r2 + o2, b2.dirty()), o2 <= e2 - r2) break;
    return o2 > e2 - r2 && Ie !== Fe && (o2 = i2(Q[Q.length - 1], Ie)), r2 + o2 > t3 && (o2 = i2(Q[Q.length - 1], ``)), r2 + o2 > t3 && Z.shown && (Z.shown = false, X.measure(), r2 = M2[1] + M2[3] + B2.mw + X.mw + (R2.lay.gap ?? 0) * 2), ze = Math.min(t3, Math.max(e2, r2 + o2)), q2.lay.shrink = +(r2 + q2.mw + (J2.shown ? 6 + J2.lay.w : 0) > ze), b2.top.measure(), ze;
  }, $ = ``, Ue = 0, We = 0;
  Ne.onTap(() => {
    $ && me($);
  }, () => se(t2, N(Ne), ``, n(`ui.target.inspectTip`, { name: $ })));
  let Ge = (e2, n2) => {
    let r2 = N(e2), i2 = t2.scale.canvasBounds, a3 = ne();
    return { x: i2.x + (n2 ? r2.x : r2.x + r2.w / 2) / a3, y: i2.y + (n2 ? r2.y + r2.h + 6 : r2.y + r2.h / 2) / a3 };
  };
  Pe.onTap(() => {
    $ && (s.playerMenu = { name: $, ...Ge(Pe, true), list: true });
  }), R2.onTap(() => {
    $ && (s.playerMenu = { name: $, ...Ge(R2, false) });
  });
  let Ke = [ie(() => {
    let t3 = ge();
    if (b2.shown = !!t3, !t3) {
      $ = ``;
      return;
    }
    t3.name !== $ && !W(t3.name) && e(() => z(t3.name)), $ = t3.name;
    let n2 = !!p(t3.name), r2 = n2 ? m2 : h2;
    Se2.shown = !n2, xe2.lay.abs = { x: (f2 - r2) / 2, y: U2 - r2 / 2 }, xe2.set({ name: t3.name, sect: t3.sect, gender: t3.gender, realm: t3.realm ?? 0, size: r2, ring: `none`, bare: true, under: true, bust: le, motion: true, motionPriority: 1 });
    let i2 = p(t3.name), a3 = t3.name;
    i2 ? ue(i2, r2).then((e2) => {
      if (!e2 || $ !== a3 || p(a3) !== i2 || !B2.c.active) return;
      let t4 = Math.max(f2, Math.ceil(f2 / 2 + e2.ext.r + 2 + 1 / b2.k - (R2.lay.gap ?? 0)));
      (B2.lay.w !== t4 || y2 !== e2.ext.t) && (y2 = e2.ext.t, B2.lay.w = t4, Re = ``, b2.dirty());
    }) : (y2 = 0, B2.lay.w !== f2 && (B2.lay.w = f2, Re = ``, b2.dirty())), q2.text = t3.name;
    let o2 = u(t3.realm ?? 0);
    Fe = l.realmAt(o2, t3.layer), Ie = l.realm(o2), we.style({ color: V() ? ve() : g.ink700 }), J2.set(W(t3.name)?.vuc);
    let s2 = be(t3.name);
    Be = !!s2, Z.shown = Be, Le = s2 ? c(s2) : ``, s2 && (Z.value = Le), Ee.value = Ue = t3.hp / (t3.maxHp || 1), De.text = `${Math.ceil(t3.hp / (t3.maxHp || 1) * 100)} %`, b2.dirty();
  })];
  return { root: b2, hideIn: [`covered`], tick: (e2) => {
    O(`top`) !== We && (We = O(`top`), b2.dirty()), Ee.tick(e2), a2 || P(Ee, De, Ee.w ? Ue : 0, H().color);
  }, destroy: () => {
    for (let e2 of Ke) e2();
    b2.destroy();
  } };
}
var J = { id: `target`, make: (e2) => [K(e2), q(e2)], mist: true };
export { J as block, q as targetFrame, K as targetPlate };
