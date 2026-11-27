// Thiên Kiếp Lục — src/game/windows/Proclaim.js
import { makeTopupProclaim } from "../plugins/topupProclaim.js";
import { t as e } from "../data/maps.js";
import { v as t } from "../network/track.js";
import { n, o as r } from "../data/artIndex.js";
import { s as i } from "../core/settings.js";
import { _ as a, v as o, w as s } from "../core/i18nTranslator.js";
import { t as c } from "../core/gameSessionStore.js";
import { i as l } from "../core/phaserSceneBridge.js";
import { m as ee } from "../engine/tex.js";
import "../data/shared.js";
import { Q as te, X as u } from "../network/net.js";
import { n as d, t as f } from "../engine/motion.js";
import { Q as p, i as m, n as ne, r as h, rt as g, ut as _ } from "../ui/canvasFlexLayoutNode.js";
import { r as re } from "../ui/parts.js";
import { M as ie, _ as v, b as y, d as b, p as x } from "../ui/layout.js";
import { S as ae } from "../ui/pop.js";
import { t as oe } from "../ui/portrait.js";
import { I as se, t as ce } from "../ui/canvasButtonsAndInputs.js";
import { a as S } from "../ui/itemAndSkillTooltipBuilder.js";
import { r as le } from "../hud/SkillShortcutBarHud.js";
import { n as C } from "../hud/WorldChatBarHud.js";
import { f as ue } from "../data/companion.js";
var w = { file: `proclaim/scroll`, key: `ui:proclaim-scroll`, h: 200, l: 210, r: 70, cx: 103, cy: 100, hole: 88, text: 178, silk: 34 }, de = { r: g.md, fill: [[0, `#e4572e`], [0.55, `#c2321b`], [1, `#8f1d10`]], inset: [[1.5, p.powerRim]], drop: [[3, 0, `rgba(90,20,5,0.35)`]] }, T = (e2) => e2.i18n?.k.startsWith(`msg.vip.`) ? p.gold400 : e2.i18n?.k === `msg.first.announce` ? `#b48cff` : e2.i18n?.k.startsWith(`msg.tvh.`) ? p.tvSys : p.gold200, fe = () => {
  let t2 = e[c.mapId];
  return !!c.instance || !!l.target?.boss || !!t2 && (!!t2.war || !!t2.duel || !!t2.contest || !!t2.siege || t2.hoangLang !== void 0 || !!t2.instanced);
}, E = () => o.dev === `phone`, D = () => Math.max(v().bandTop, b(`side`) + 8), O = (e2, t2) => {
  let n2 = v();
  if (E() && !o.short) {
    let r3 = D(), [i3, a2] = y(e2, [n2.edge, Math.min(e2 - n2.edgeR, x(e2, r3, r3 + t2, 8)[1])]);
    return { l: i3, r: a2, w: a2 - i3 };
  }
  if (E()) {
    let r3 = D(), i3 = n2.edge, a2 = Math.min(e2 - n2.edgeR, x(e2, r3, r3 + t2, 8)[1]);
    return { l: i3, r: a2, w: a2 - i3 };
  }
  let r2 = n2.edge + n2.face + 12, i2 = e2 - n2.edge - n2.minimapW - 12;
  return { l: r2, r: i2, w: i2 - r2 };
}, pe = 280, k = 680, me = 400, A = 420, he = 260, j = 16;
function M(e2) {
  let c2 = o.short, l2 = o.narrow, y2 = !l2 && !o.mid, x2 = l2 || o.dev === `tablet` ? 44 : 66, E2 = x2 / w.hole, M2 = w.h * E2, N2 = new ie(e2, { depth: 55, place: (e3, t2, n2) => {
    let r2 = O(e3, M2), i2 = v();
    return [Math.min(Math.max((e3 - n2) / 2, r2.l), r2.r - n2), c2 ? i2.bandTop + 4 : l2 ? D() : y2 ? Math.max(i2.edgeTop + 80, b(`rail`) + 8) : i2.edgeTop + 2];
  } }), P = r(w.file), F = { w: k, h: M2, dir: `row`, align: `center`, gap: 8, pad: [0, w.r * E2 + 6, 0, w.text * E2] }, I = N2.top.add(P ? new h(N2, F) : new m(N2, F, `proclaim`, de));
  I.shown = false;
  let L = p.gold400, R = P ? I.add(new ae(N2, { abs: { x: 0, y: 0 }, w: k, h: M2 }, (e3, t2, n2, r2) => {
    let i2 = w.silk * E2 * t2, a2 = w.cx * E2 * t2, o2 = w.cy * E2 * t2, s2 = x2 * t2 * 1.3, c3 = L === p.tvSys ? p.tvSysCore : L;
    e3.save(), e3.shadowColor = _(L, 0.95), e3.shadowBlur = j * t2, e3.fillStyle = _(c3, 0.9), e3.beginPath(), e3.roundRect(w.l * E2 * t2 * 0.25, i2, n2 - (w.l * 0.25 + w.r * 0.5) * E2 * t2, r2 - 2 * i2, 6 * t2), e3.fill(), e3.restore();
    let l3 = e3.createRadialGradient(a2, o2, 0, a2, o2, s2);
    l3.addColorStop(0, _(c3, 0.85)), l3.addColorStop(1, _(L, 0)), e3.fillStyle = l3, e3.beginPath(), e3.arc(a2, o2, s2, 0, Math.PI * 2), e3.fill();
  }, j)) : null, z = { x: w.cx * E2 - x2 / 2, y: w.cy * E2 - x2 / 2 }, B = I.add(new oe(N2, { abs: z }, { size: x2, ring: `none`, noFrame: true })), V = I.add(new re(N2, x2 * 0.8, `war-drum`));
  V.lay.abs = { x: z.x + x2 * 0.1, y: z.y + x2 * 0.1 };
  let H = I.add(new h(N2, { dir: `col`, align: `start`, gap: 1, grow: 1, shrink: 1 })), ge = H.add(new m(N2, { dir: `row`, align: `center`, pad: l2 ? [0, 8] : [1, 10] }, `proclaim-seal`, { r: g.pill, fill: [[0, `#fff1a8`], [0.5, `#f4c13c`], [1, `#d99a1c`]], border: [1.5, `#8a5a00`], drop: [[1, 2, `rgba(60,10,10,0.35)`]] })).add(new ne(N2, {}, { px: N2.fs(`xs`), weight: 900, color: p.navy900 }, a(`ui.chat.loud3`))), U = H.add(new se(N2, {}, { px: N2.fs(`md`), lh: 1.2, lines: 3, halo: p.powerLabelInk, pretty: true })), W = I.add(new ce(N2, { shrink: 0 }, { variant: `line`, size: o.ctl, icon: `magnifying-glass`, text: a(`ui.target.inspect`) })), G = [B, V, H, W], K = null;
  P && ee(e2, w.key, n(w.file)).then((t2) => {
    t2 && I.c.active && (K = e2.add.nineslice(0, 0, w.key, void 0, w.l + w.r, w.h, w.l, w.r, 0, 0).setOrigin(0, 0), I.c.addAt(K, +!!R), q(+!!X));
  });
  let q = (e3) => {
    let t2 = N2.k, n2 = w.l + w.r + Math.max(0, I.w / E2 - w.l - w.r) * e3;
    K?.setScale(E2 * t2).setSize(n2, w.h);
    let r2 = Math.min(1, Math.max(0, (e3 - 0.8) / 0.2));
    R?.c.setAlpha(e3).setScale(Math.min(1, n2 * E2 / Math.max(1, I.w)), 1), H.c.setAlpha(r2), W.c.setAlpha(Math.min(1, Math.max(0, (e3 - 0.95) / 0.05)));
    for (let t3 of [B, V]) t3.c.setAlpha(Math.min(1, e3 * 3));
  }, J = null, Y = (t2, n2, r2, i2) => {
    if (J?.stop(), J = null, d()) {
      q(n2), i2?.();
      return;
    }
    let a2 = { u: t2 };
    J = e2.tweens.add({ targets: a2, u: n2, duration: r2, ease: n2 > t2 ? `Cubic.easeOut` : `Quad.easeIn`, onUpdate: () => q(a2.u), onComplete: () => {
      J = null, q(n2), i2?.();
    } });
  }, X = null, Z = 0, Q = false, $ = false, _e = () => {
    if (X = null, $ = true, !K) {
      e2.tweens.add({ targets: I.c, alpha: 0, duration: f.win, onComplete: () => {
        $ = false, X || (I.shown = false), I.c.setAlpha(1);
      } });
      return;
    }
    Y(1, 0, he, () => {
      $ = false, X || (I.shown = false);
    });
  }, ve = (t2, n2) => {
    let r2 = O(e2.scale.width / N2.k, M2);
    if (r2.w < pe) return false;
    let i2 = Math.min(k, r2.w), a2 = i2 >= me;
    X = t2, Z = n2 + te, Q = true;
    let o2 = t2.who, s2 = t2.names?.[0];
    B.shown = !!o2, V.shown = !o2, o2 && B.set({ name: o2.name, sect: t2.sect, gender: o2.gender, realm: o2.realm, size: x2, ring: `none`, noFrame: true }), U.set(C(t2, `#ffffff`).map((e3) => e3.color === `#ffffff` ? e3 : { ...e3, color: p.powerLabel })), I.lay.w = i2, U.lay.maxW = i2 - w.text * E2 - w.r * E2 - 14 - (a2 ? 64 : 0), L = T(t2), R && (R.lay.w = i2, R.update(`${L}|${i2}`)), W.shown = a2 && !!s2, s2 && W.press(() => S(s2)), I.onTap(() => s2 && !a2 ? S(s2) : le()), I.c.setAlpha(1), I.shown = true;
    for (let e3 of G) e3.c.setAlpha(0);
    return R?.c.setAlpha(+!K), N2.layout(), true;
  }, topup = makeTopupProclaim(e2, N2, { Column: h, Text: ne, Button: ce, loadTexture: ee, inspect: S, region: () => O(e2.scale.width / N2.k, M2).w, reduceMotion: d }), ye = s(() => {
    ge.text = a(`ui.chat.loud3`), W.set({ text: a(`ui.target.inspect`) }), X && U.set(C(X, `#ffffff`).map((e3) => e3.color === `#ffffff` ? e3 : { ...e3, color: p.powerLabel }));
  });
  return { root: N2, hideIn: [`story`, `decor`, `covered`], tick: () => {
    let n2 = Date.now();
    topup.tick(n2);
    if (topup.active) return;
    if (X) {
      if (Q) {
        Q = false;
        let n3 = I.w, r3 = X;
        if (t.sfx(`stinger`), K) Y(0, 1, A);
        else for (let e3 of G) e3.c.setAlpha(1);
        e2.time.delayedCall(K && !d() ? A * 0.7 : 0, () => {
          X === r3 && ue(I, n3, M2, { color: T(r3), flash: { box: [w.text * E2 / n3, w.silk * E2 / M2, w.r * E2 / n3, w.silk * E2 / M2], mixW: 55, ms: f.moment }, wave: { x: z.x / n3, y: z.y / M2, w: x2 / n3, border: 3, ms: f.moment, delay: 40 } });
        });
      }
      n2 >= Z && _e();
      return;
    }
    if ($) return;
    if (!i.proclaim) {
      u.reset();
      return;
    }
    if (fe()) return;
    let r2 = u.take(n2);
    r2 && (topup.show(r2, n2) || ve(r2, n2));
  }, destroy: () => {
    topup.destroy();
    ye(), J?.stop(), J = null, X = null, e2.tweens.killTweensOf(I.c), N2.destroy();
  } };
}
var N = { id: `proclaim`, make: M };
export { N as block, M as proclaim };
