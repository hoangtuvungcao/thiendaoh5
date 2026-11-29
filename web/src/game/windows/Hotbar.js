// Thiên Kiếp Lục — src/game/windows/Hotbar.js
import "../core/rolldownRuntime.js";
import { Kh as e, Qs as t, Vh as n } from "../data/maps.js";
import { R as r } from "../data/contentRef.js";
import { Ei as i, Ii as a } from "../data/tinhVuc.js";
import { h as o } from "../hud/PkModeSelectorHud.js";
import { o as s, s as c } from "../core/settings.js";
import { _ as l, d as u, v as d } from "../core/i18nTranslator.js";
import { c as f, r as p, u as m } from "../core/gameSessionStore.js";
import { o as h } from "../core/phaserSceneBridge.js";
import { d as g, f as _, u as ee } from "../core/windowManagerStore.js";
import { a as te } from "../data/shared.js";
import { a as v } from "../core/indexClient.js";
import { Ka as y, Ot as b, Wa as ne, a as re, fa as x, o as ie, uo as ae } from "../network/net.js";
import { u as oe } from "../core/assets.js";
import { t as S } from "../engine/phaser.js";
import { Q as C, i as w, n as T, r as E, rt as D, z as se } from "../ui/canvasFlexLayoutNode.js";
import { n as O, r as ce } from "../ui/parts.js";
import { a as le } from "../engine/puppets.js";
import { D as ue, I as k, M as A, _ as j, a as de, h as M, i as fe, o as N, r as P, u as pe } from "../ui/layout.js";
import { _ as F, g as me, i as I, k as he } from "../ui/pop.js";
import { f as ge, i as _e, p as ve, r as ye, t as be, y as xe } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as Se } from "../hud/SkillShortcutBarHud.js";
import { t as L } from "../core/coach.js";
import { r as R } from "../hud/AutoCombatStatusHud.js";
import { i as Ce, t as z } from "../core/gem.js";
S();
var [B, we] = N.r, Te = [[N.c, N.c, N.big], ...[180, 225, 270].map((e2) => [...M(B, e2), N.slot]), ...[180, 210, 240, 270].map((e2) => [...M(we, e2), N.slot])], Ee = [...M(P.r, 270), N.quick], De = [...M(P.r, P.pager), N.quick], Oe = [[49, 49, 70], [122, 49, 50], [101, 101, 50], [49, 122, 50], [178, 49, 50], [161, 114, 50], [114, 161, 50], [49, 178, 50]], ke = [49, 231, 50], Ae = [231, 49, 50];
function je(e2, t2, n2) {
  return t2.add(new E(e2, { abs: { x: 0, b: -3 }, w: n2, dir: `row`, justify: `center` })).add(new T(e2, {}, { px: e2.fs(`micro`), weight: 900, color: `#ffffff`, halo: C.navy900 }));
}
function mobileHotbarState(entries, page2, editable) {
  const onPage = (slot) => slot < 4 || (slot < 8 ? !page2 : page2);
  const setup = editable ? Array.from({ length: 12 }, (_, slot) => slot).find((slot) => onPage(slot) && !entries[slot]) : void 0;
  return { setup, shown: Array.from({ length: 12 }, (_, slot) => onPage(slot) && (!!entries[slot] || slot === setup)), pager: editable && (page2 || entries.slice(4).some(Boolean)) };
}
function progressBarTop(root, height, barHeight, dockBottom) {
  let hitPadding = d.touch ? Math.max(0, (26 * se() / root.k - barHeight) / 2) : 0;
  return height - dockBottom - barHeight - hitPadding;
}
function V(S2) {
  let M2 = d.narrow, N2 = d.short, B2 = d.short ? 34 : d.narrow ? 44 : 52, V2 = d.narrow ? 3 : 6, H2 = B2 * ue(), U = [], Me = [], W = /* @__PURE__ */ new Set(), Ne = () => (p.hotbar ?? []).map((e2) => e2?.t === `skill` ? ne(e2.id) ?? null : null);
  function Pe(e2, r2) {
    let s2 = p.hotbar?.[e2];
    if (!s2) return { frac: 0, text: `` };
    let c2 = 0, l2 = 1, d2 = m();
    if (s2.t === `skill`) {
      let t2 = r2[e2];
      if (!t2) return { frac: 0, text: `` };
      let a2 = p.cooldowns?.[s2.id] ?? 0, o2 = p.cooldowns?.[i.gcd] ?? 0;
      a2 > d2 ? (c2 = a2, l2 = n(t2, p.stats?.cdr ?? 0)) : o2 > d2 && !t2.basic && (c2 = o2, l2 = 300);
    } else {
      let e3 = t[s2.id]?.use?.hpPct ? i.hpPot : t[s2.id]?.use?.mpPct ? i.mpPot : i.item(s2.id);
      c2 = p.cooldowns?.[e3] ?? 0;
      let n2 = c2 - d2;
      n2 > 2e3 ? W.add(e3) : n2 <= 0 && W.delete(e3), l2 = W.has(e3) ? o : a;
    }
    let f2 = c2 - d2;
    if (f2 <= 0) return { frac: 0, text: `` };
    let h2 = Me[e2] ??= { end: 0, left: 0 };
    h2.end !== c2 && (h2.end = c2, h2.left = Math.max(1, f2));
    let g2 = f2 / 1e3;
    return { frac: Math.min(1, f2 / l2), text: g2 > 0.05 && l2 !== 300 ? g2 >= 10 ? String(Math.ceil(g2)) : u(Math.round(g2 * 10) / 10) : `` };
  }
  let Fe = (t2, n2) => {
    let r2 = p.hotbar?.[t2];
    if (r2?.t !== `skill`) return false;
    let i2 = n2[t2];
    return !!i2 && (!y(r2.id) || (p.mp ?? 0) < e(i2, y(r2.id), te(p)));
  }, Ie = (e2, t2) => {
    let n2 = p.hotbar?.[e2], r2 = n2 ? n2.t === `skill` ? ye(n2.id) : be(n2.id) : null;
    r2 ? me(S2, I(t2), r2) : F(S2, I(t2), ``, l(d.touch ? `ui.hotbar.tapEmpty` : `ui.hotbar.drop`));
  }, Le = () => {
    _.skillTab = `bar`, g(`skills`, true);
  };
  function Re(e2, t2, n2, r2, i2, a2) {
    let o2 = new he(e2, n2, r2, false, i2, a2);
    if (d.touch && M2) {
      o2.setupMark = o2.add(new T(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, { px: 24 * se(), weight: 800, color: C.navy700, align: `center` }, `+`));
      o2.setupMark.shown = false;
    }
    return o2.cdRole(M2 && t2 === 0 ? e2.fs(`xl`) : e2.fs(`lg`)), !d.touch && ve[t2] && o2.add(new w(e2, { abs: { x: -2, y: -2 }, minW: 17, h: 17, pad: [0, 4], dir: `row`, justify: `center`, align: `center` }, `hot-key`, { r: D.md, fill: C.navy800 })).add(new T(e2, {}, { px: Ce(e2, 13), weight: 800, color: `#ffffff` }, ve[t2])), o2.onTap(() => p.hotbar?.[t2] ? ge(t2) : Le(), () => Ie(t2, o2)), o2.onRight(() => {
      p.hotbar?.[t2] && ie(`hotbar`, { slot: t2, entry: null });
    }), o2.dragData = () => p.hotbar?.[t2] ? `hotbar:${t2}` : ``, o2.onDrop = (e3) => _e(t2, e3), o2.sound = false, U[t2] = o2, o2;
  }
  let G = [], K, q = [], J, Y = null;
  if (M2) {
    let e2 = N2 ? Oe : Te, t2 = N2 ? ke : Ee, n2 = N2 ? 281 : de, r2 = N2 ? 251 : fe, i2 = new A(S2, { depth: 20, place: (e3, t3) => [e3 - j().edgeR - n2, t3 - j().dockBottom - (N2 ? 0 : 14) - r2], lay: { w: n2, h: r2 } });
    J = i2;
    let a2 = (e3) => e3 * i2.k / se(), o2 = N2 ? 53 : P.r - we, u2 = a2(Math.min(o2, 2 * (N2 ? 182 : P.r) * Math.sin(Math.PI / 20))), d2 = (t3) => Math.min(o2, ...e2.slice(1).filter((e3, n3) => n3 + 1 !== t3).map(([n3, r3]) => Math.hypot(n3 - e2[t3][0], r3 - e2[t3][1]))), f2 = (t3, n3) => {
      let [r3, o3, s2] = e2[t3], c2 = Re(i2, n3, { abs: { r: r3 - s2 / 2, b: o3 - s2 / 2 } }, s2, `round`, 1);
      return t3 ? (c2.tapRound = 1, c2.tapFloor = false, c2.tapMin = a2(d2(t3))) : c2.tapRound = 1, c2;
    };
    for (let e3 = 0; e3 < 12; e3++) i2.top.add(f2(e3 < 8 ? e3 : e3 - 4, e3));
    let p2 = i2.top.add(new z(i2, t2[2], `cycle`));
    p2.lay.abs = { r: t2[0] - t2[2] / 2, b: t2[1] - t2[2] / 2 }, N2 ? (p2.halo = true, p2.tapRound = 44) : p2.disc = true, p2.tapRound ||= 1, p2.tapFloor = false, p2.tapMin = u2, p2.onTap(() => h.scene?.cycleTarget(), () => F(S2, I(p2), l(`ui.keys.target`)));
    let m2 = () => {
    };
    {
      let [e3, t3, n3] = N2 ? Ae : De, r3 = i2.top.add(new z(i2, n3, `hud-skill-page`));
      r3.lay.abs = { r: e3 - n3 / 2, b: t3 - n3 / 2 }, N2 ? (r3.halo = true, r3.tapRound = 44) : r3.disc = true, r3.tapRound ||= 1, r3.tapFloor = false, r3.tapMin = u2, Y = r3;
      let a3 = je(i2, r3, n3);
      r3.onTap(() => {
        c.hotbarPage2 = !c.hotbarPage2, s();
      }, () => F(S2, I(r3), c.hotbarPage2 ? l(`ui.hotbar.page1`) : l(`ui.hotbar.page2`))), m2 = k(() => {
        a3.text = c.hotbarPage2 ? `○●` : `●○`;
      });
    }
    let g2 = new A(S2, { depth: 19, place: (e3, t3, n3, r3) => [N2 ? pe(e3, n3) : j().edge, progressBarTop(g2, t3, r3, j().dockBottom)], lay: {} });
    K = g2.top.add(new O(g2, { h: 12, w: 100 }, `tv`, true));
    let _2 = () => {
      K.lay.w = N2 ? j().chatW : S2.scale.width / g2.k - j().edge - j().edgeR, g2.dirty();
    };
    _2(), S2.scale.on(`resize`, _2), b.set(`hotbar`, () => L(S2, i2.top)), G.push({ root: i2, hideIn: [`story`, `decor`, `covered`], destroy: () => {
      m2(), b.delete(`hotbar`), i2.destroy();
    } }), G.push({ root: g2, hideIn: [`story`, `decor`, `covered`], tick: (e3) => K.tick(e3), destroy: () => {
      S2.scale.off(`resize`, _2), g2.destroy();
    } });
  } else {
    let e2 = new A(S2, { depth: 20, place: (e3, t3, n3, r3) => [(e3 - n3) / 2, t3 - j().dockBottom - r3], lay: { dir: `col`, gap: V2, align: `start` } }), t2 = e2.top.add(new E(e2, { dir: `row`, gap: 4, align: `center` })), n2 = 8 * H2 + 28, r2 = t2.add(new E(e2, { dir: `row`, gap: 4, w: n2, justify: `center` })), i2 = t2.add(new E(e2, { dir: `row`, gap: 4, w: n2, justify: `center` }));
    q = [r2, i2];
    for (let t3 = 0; t3 < 12; t3++) Re(e2, t3, {}, B2, `gem`);
    for (let e3 = 0; e3 < 12; e3++) (e3 < 8 ? r2 : i2).add(U[e3]);
    t2.add(new E(e2, { w: 6, h: 1 }));
    let a2 = t2.add(new z(e2, B2, `cycle`, `Tab`));
    a2.onTap(() => h.scene?.cycleTarget(), () => F(S2, I(a2), l(`ui.keys.target`)));
    let o2 = d.dev === `tablet`, u2 = o2 ? B2 : 32, f2 = t2.add(new z(e2, u2, `hud-skill-page`));
    f2.lay.abs = { r: -(u2 + 6), y: (H2 - u2) / 2 }, o2 && (f2.tapRound = 44), J = e2, Y = f2;
    let p2 = je(e2, f2, u2);
    f2.onTap(() => {
      c.hotbarPage2 = !c.hotbarPage2, s();
    }, () => F(S2, I(f2), c.hotbarPage2 ? l(`ui.hotbar.page1`) : l(`ui.hotbar.page2`))), K = e2.top.add(new O(e2, { h: 12, w: 8 * H2 + B2 + 6 + 8 * V2 }, `tv`, true)), G.push({ root: e2, hideIn: [`story`, `decor`, `covered`], tick: (e3) => {
      K.tick(e3);
    }, destroy: () => e2.destroy() });
    let m2 = k(() => {
      let e3 = c.hotbarPage2;
      r2.shown = !e3, i2.shown = e3, p2.text = e3 ? `○●` : `●○`;
    });
    b.set(`hotbar`, () => L(S2, e2.top)), G[0].destroy = () => {
      m2(), b.delete(`hotbar`), e2.destroy();
    };
  }
  K.onTap(() => {
    x(p).ready && ee(`canhGioi`);
  }, () => {
    let e2 = x(p);
    F(S2, I(K), e2.label);
  }), N2 || K.label?.style({ px: Ce(J, d.narrow ? 11.5 : d.touch ? 13 : 15), stroke: 4 }), K.tapFloor = !M2, K.tapMin = 26;
  let X = [], ze = [k(() => {
    X = Ne();
    const setup = d.touch && M2 ? mobileHotbarState(p.hotbar ?? [], c.hotbarPage2, ae(`skills`)).setup : void 0;
    for (let e2 = 0; e2 < 12; e2++) {
      let n2 = U[e2];
      if (!n2) continue;
      let r2 = p.hotbar?.[e2] ?? null, i2 = X[e2] ?? null;
      n2.setIcon(i2 ? i2.icon : r2 ? t[r2.id]?.icon ?? `` : ``, i2 ? i2.type === `ultimate` ? C.gold300 : void 0 : xe.consumable), n2.tint = i2?.type === `ultimate` ? C.gold500 : void 0, n2.count = r2?.t === `item` ? String(f(r2.id)) : ``;
      if (n2.setupMark) n2.setupMark.shown = e2 === setup;
    }
  }), k(() => {
    v.now;
    let e2 = p.sect === `nguThi` ? re.room : null, t2 = e2 ? le(e2.state?.players?.get(e2.sessionId)?.puppets ?? ``, p.skills, !!p.effects?.some((e3) => e3.id === `vanThi` && e3.ends > v.now)) : ``, n2 = _.connection === `lost`;
    for (let e3 = 0; e3 < 12; e3++) {
      let i2 = U[e3];
      if (!i2) continue;
      let a2 = Pe(e3, X), o2 = p.hotbar?.[e3];
      i2.sweep = a2.frac, i2.cd = a2.text, t2 && X[e3]?.raise && (i2.count = t2);
      let s2 = n2 || Fe(e3, X);
      i2.dim = s2, i2.halo = o2?.t === `skill` && r(o2.id)?.type === `ultimate` && (p.cooldowns?.[o2.id] ?? 0) <= v.now && !s2;
    }
  }), k(() => {
    let e2 = ae(`skills`), t2 = c.hotbarPage2;
    const compact = d.touch && M2 ? mobileHotbarState(p.hotbar ?? [], t2, e2) : null;
    for (let n2 = 0; n2 < 12; n2++) {
      let r2 = !M2 || n2 < 4 || (n2 < 8 ? !t2 : t2);
      U[n2].shown = compact ? compact.shown[n2] : r2 && (e2 || !!p.hotbar?.[n2]);
    }
    Y && (Y.shown = compact ? compact.pager : e2), q[0] && (q[0].lay.justify = e2 ? `center` : `end`), J.dirty();
  }), k(() => {
    let e2 = x(p);
    K.value = e2.value, K.label && (K.label.text = e2.short), K.pulse = e2.ready;
  })], Be = 0, Z = new A(S2, { depth: 21, place: (e2, t2, n2, r2) => {
    let i2 = j(), a2 = !d.narrow && S2.scale.width / oe > 760 && S2.scale.width / oe <= 1160 ? 34 : 0, o2 = Math.max(d.narrow ? Math.max(i2.dockClear, Se.landTop) + 14 : i2.dockClear + a2, R() > 0 ? R() + 6 : 0);
    return [(e2 - n2) / 2, t2 - o2 - r2];
  } }), Q = d.narrow, $ = Z.top.add(new w(Z, { pad: Q ? [5, 14, 5, 6] : [7, 20, 7, 8], gap: Q ? 6 : 10, dir: `row`, align: `center`, justify: `center` }, `hint-face`, { r: D.pill, inset: [[2, `#ffffff`]], fill: [[0, `#ffffff`], [1, C.sky200]], drop: [[3, 0, `rgba(20,30,60,0.3)`]] })), Ve = $.add(new w(Z, { w: Q ? 24 : 32, h: Q ? 24 : 32, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `hint-key`, { r: D.md, fill: [[0, C.navy700], [1, C.navy900]], inset: [[0.5, `rgba(255,255,255,0.22)`]], drop: [[2, 0, `rgba(20,30,60,0.3)`]] }));
  Ve.add(new T(Z, {}, { px: Z.fs(d.short ? `xs` : `md`), weight: 800, color: `#ffffff` }, `F`));
  let He = $.add(new ce(Z, Q ? 24 : 30, `chat-bubble`)), Ue = $.add(new T(Z, {}, { px: Z.fs(`md`), weight: 800, color: C.navy900 }));
  $.onTap(() => {
    d.touch && _.hint?.startsWith(`F  `) && h.scene?.ctrl.interact();
  }), ze.push(k(() => {
    let e2 = _.hint ?? ``;
    Z.shown = !!e2, d.narrow && (Se.landTop, Z.dirty());
    let t2 = e2.startsWith(`F  `);
    Ve.shown = t2 && !d.touch, He.shown = t2 && d.touch, Ue.text = t2 ? e2.slice(3) : e2;
  })), b.set(`talk`, () => L(S2, Z.top)), G.push({ root: Z, hideIn: [`story`, `covered`], tick: () => {
    Z.shown && R() !== Be && (Be = R(), Z.dirty());
  }, destroy: () => {
    b.delete(`talk`), Z.destroy();
  } });
  let We = G[0], Ge = We.destroy;
  return We.destroy = () => {
    for (let e2 of ze) e2();
    Ge();
  }, G;
}
var H = { id: `hotbar`, make: V, mist: true };
export { H as block, V as hotbar };
