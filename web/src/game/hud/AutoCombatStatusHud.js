// Thiên Kiếp Lục — src/game/hud/AutoCombatStatusHud.js
import { r as e } from "../core/rolldownRuntime.js";
import { _ as t, v as n } from "../core/i18nTranslator.js";
import { r } from "../core/gameSessionStore.js";
import { i } from "../core/phaserSceneBridge.js";
import { f as a } from "../core/windowManagerStore.js";
import { at as o, bt as s, wo as c, yt as l } from "../network/net.js";
import { n as u } from "../engine/motion.js";
import { t as d } from "../engine/phaser.js";
import { Q as f, dt as p, n as m, r as h, rt as g, tt as _ } from "../ui/canvasFlexLayoutNode.js";
import { r as v } from "../ui/parts.js";
import { I as y, M as b, _ as x, j as S, v as C } from "../ui/layout.js";
import { c as w, i as T, m as E } from "../ui/pop.js";
import { t as D } from "../ui/canvasButtonsAndInputs.js";
import { F as O, k } from "../ui/window.js";
import { t as A } from "./SkillShortcutBarHud.js";
import { t as j } from "../core/ringed.js";
import { r as M } from "./VirtualJoystickHud.js";
var N = e(d(), 1), P = { r: g.pill, inset: [[2, `#ffffff`]], fill: [[0, `#ffffff`], [1, f.sky200]], drop: [[3, 0, p(0.3)]] };
function F(e2, t2, n2) {
  let r2 = `ui:auto-shine${t2}x${n2}`;
  if (e2.textures.exists(r2)) return r2;
  let i2 = e2.textures.createCanvas(r2, t2, n2), a2 = i2.context, o2 = 105 * Math.PI / 180, s2 = Math.sin(o2), c2 = -Math.cos(o2), l2 = Math.abs(t2 * s2) + Math.abs(n2 * c2), u2 = a2.createLinearGradient(t2 / 2 - s2 * l2 / 2, n2 / 2 - c2 * l2 / 2, t2 / 2 + s2 * l2 / 2, n2 / 2 + c2 * l2 / 2);
  return u2.addColorStop(0.35, `rgba(255,255,255,0)`), u2.addColorStop(0.5, `rgba(255,255,255,0.75)`), u2.addColorStop(0.65, `rgba(255,255,255,0)`), a2.fillStyle = u2, a2.fillRect(0, 0, t2, n2), i2.refresh(), r2;
}
function I() {
  let e2 = x(), t2 = n.short, r2 = n.narrow && !t2;
  return t2 ? Math.max(e2.dockClear, A.landTop) + 10 : r2 ? Math.max(e2.chatBottom + M() + 84, A.landTop + 10) : e2.dockClear + 44;
}
var L = 0, R = () => L, z = (e2, t2) => n.narrow || !S() ? (e2 - t2) / 2 : Math.max((e2 - t2) / 2, x().stickLeft + 130 + 8);
function B(e2) {
  let d2 = n.narrow, p2 = n.short, g2 = new b(e2, { depth: 51, place: (e3, t2, n2, r2) => {
    let i2 = I();
    return L = r2 > 0 ? i2 + r2 : 0, [z(e3, n2), t2 - i2 - r2];
  } }), x2 = p2 ? 260 : d2 ? 320 : 400, S2 = d2 ? 5 : 8, A2 = g2.top.add(new j(g2, { dir: `row`, align: `center`, gap: d2 ? S2 : 12, pad: d2 ? [3, 4, 3, 6] : [6, 7, 6, 12], maxW: x2 }, `auto-walk`, P, 1)), M2 = A2.add(new h(g2, { dir: `row`, align: `center`, gap: d2 ? S2 : 10, shrink: 1, grow: 1 }));
  M2.onTap(o);
  let R2 = d2 ? C(22) : 34, B2 = M2.add(new h(g2, { w: R2, h: R2, shrink: 0 })).add(new v(g2, R2, `footprint`)), V2 = M2.add(new h(g2, { dir: `col`, align: `stretch`, shrink: 1 })), H = V2.add(new m(g2, {}, { px: g2.fs(`xs`), weight: 700, color: _.sub }, t(`ui.auto.path`))), U = V2.add(new m(g2, { shrink: 1 }, { px: g2.fs(`md`), weight: 800, color: f.navy900 })), W = A2.add(new D(g2, { shrink: 0 }, { variant: `gold`, size: n.row, icon: `portal`, text: t(`ui.auto.tpNow`) }, () => K())), G = null;
  function K() {
    let n2 = (a.autoMap ? l(a.autoMap) : null) ?? 0;
    if (n2 <= (r.linhThach ?? 0)) {
      s();
      return;
    }
    G = O(e2, T(W), { icon: `portal`, title: t(`ui.auto.tpTitle`, { name: a.autoPath }), price: n2, cur: `linhThach`, have: r.linhThach ?? 0, confirmLabel: t(`ui.auto.tpNow`), body: (e3, n3, r2, i2) => {
      e3.add(k(n3, i2, t(`ui.auto.tpNote`)));
    }, onconfirm: () => {
      w(), s();
    } });
  }
  let q = [], J = e2.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setVisible(false);
  A2.c.add(J);
  let Y = () => {
    for (let e3 of q.splice(0)) e3.remove();
    B2.img.setAngle(0), J.setVisible(false);
  }, X = (e3, t2, n2 = 0) => {
    let r2 = g2.k;
    e3.c.setScale(t2).setPosition(Math.round((e3.x + (e3.lay.dx ?? 0) + (1 - t2) * e3.w / 2) * r2), Math.round((e3.y + (e3.lay.dy ?? 0) + (1 - t2) * e3.h / 2 + n2) * r2));
  }, Z = () => {
    if (Y(), u()) return;
    if (!d2) {
      let t3 = { v: 0 };
      q.push(e2.tweens.add({ targets: t3, v: 1, duration: 300, ease: `Cubic.easeOut`, onUpdate: () => {
        A2.c.setAlpha(t3.v), X(A2, 0.92 + 0.08 * t3.v, 8 * (1 - t3.v));
      }, onComplete: () => {
        A2.c.setAlpha(1), X(A2, 1);
      } }));
    }
    let t2 = { p: 0 };
    q.push(e2.tweens.add({ targets: t2, p: 1, duration: 2400, repeat: 3, ease: (e3) => e3 < 0.4 ? 0 : N.Math.Easing.Sine.InOut((e3 - 0.4) / 0.6), onUpdate: () => {
      let n3 = g2.k, r2 = Math.round(A2.w * n3), i2 = Math.round(A2.h * n3), a2 = i2 / 2;
      if (r2 < 4 || i2 < 4) return;
      let o2 = F(e2, r2, i2);
      J.texture.key !== o2 && J.setTexture(o2);
      let s2 = Math.round(-r2 + t2.p * 2 * r2), c2 = Math.max(a2, s2), l2 = Math.min(r2 - a2, s2 + r2);
      J.setVisible(l2 > c2).setPosition(s2, 0).setCrop(c2 - s2, 0, Math.max(0, l2 - c2), i2);
    }, onComplete: () => J.setVisible(false) }));
    let n2 = { v: 0 };
    q.push(e2.tweens.add({ targets: n2, v: 1, duration: 500, yoyo: true, repeat: 3, ease: `Sine.easeInOut`, onUpdate: () => {
      B2.img.setAngle(-8 * n2.v), B2.img.y = Math.round((B2.h / 2 - 2 * n2.v) * g2.k);
    }, onComplete: () => {
      B2.img.setAngle(0);
    } }));
  }, Q = false, $ = -1, ee = y(() => {
    H.text = t(`ui.auto.path`), W.set({ text: t(`ui.auto.tpNow`) });
    let e3 = !r.auto && i.pathing && !!a.autoPath && !c.edit;
    A2.shown = e3, e3 && (U.text = a.autoPath, W.shown = !!a.autoMap && l(a.autoMap) !== null), !e3 && G && E() === G && w(), e3 !== Q && (Q = e3, Q ? Z() : Y());
    let n2 = I();
    n2 !== $ && ($ = n2, g2.dirty());
  });
  return { root: g2, hideIn: [`covered`], destroy: () => {
    L = 0, ee(), Y(), G && E() === G && w(), J.destroy(), g2.destroy();
  } };
}
var V = { id: `auto`, make: B };
export { z as a, V as i, B as n, R as r, I as t };
