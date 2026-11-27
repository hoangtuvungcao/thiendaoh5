// Thiên Kiếp Lục — src/game/hud/VirtualJoystickHud.js
import { r as e } from "../core/rolldownRuntime.js";
import { v as t } from "../core/i18nTranslator.js";
import { Dt as n, wo as r } from "../network/net.js";
import { n as i } from "../engine/motion.js";
import { t as a } from "../engine/phaser.js";
import { Q as o, dt as s, i as c, p as l, r as u, rt as d } from "../ui/canvasFlexLayoutNode.js";
import { A as f, I as p, M as m, _ as h, j as g, k as _ } from "../ui/layout.js";
import { t as v } from "./SkillShortcutBarHud.js";
import { t as y } from "../core/coach.js";
var b = e(a(), 1), x = { r: d.pill, border: [1, o.navy800], inset: [[2, `rgba(255,255,255,0.85)`], [1, `rgba(111,136,184,0.2)`]], fill: `rgba(238,242,250,0.45)`, drop: [[3, 0, s(0.3)], [6, 16, `rgba(0,0,0,0.22)`]] }, S = (e2) => ({ r: d.pill, border: [1, o.navy800], inset: [[2, `rgba(255,255,255,0.85)`]], radial: { cx: 0.5, cy: 0.32, stops: e2 ? [[0, o.gold100], [1, o.gold400]] : [[0, `#ffffff`], [1, o.sky300]] }, drop: [[3, 0, s(0.3)], [4, 10, s(0.2)]] });
function C(e2) {
  e2.input.manager.pointersTotal < 3 && e2.input.addPointer(3 - e2.input.manager.pointersTotal);
  let a2 = t.dev === `phone`, o2 = new m(e2, { depth: 24, place: (e3, t2) => [h().stickLeft, t2 - (a2 ? Math.max(h().stickBottom, v.landTop + 4) : h().stickBottom) - 148], lay: { w: 148, h: 148 } }), s2 = a2 ? p(() => {
    v.landTop, o2.dirty();
  }) : () => {
  }, d2 = o2.top.add(new u(o2, { abs: { x: 0, y: 0 }, w: 148, h: 148 })), C2 = d2.add(new c(o2, { abs: { x: 18, y: 18 }, w: 112, h: 112 }, `stick-base`, x));
  C2.c.setAlpha(0.8);
  let w2 = d2.add(new c(o2, { abs: { x: 48, y: 48 }, w: 52, h: 52 }, `stick-knob`, S(false))), T2 = -1, E = 0, D = 0, O = (e3, t2) => {
    w2.lay.dx = e3, w2.lay.dy = t2, w2.c.setPosition(Math.round((w2.x + e3) * o2.k), Math.round((w2.y + t2) * o2.k));
  }, k = (t2) => {
    w2.setSkin(t2 ? `stick-knob-on` : `stick-knob`, S(t2)), e2.tweens.killTweensOf(C2.c), i() ? C2.c.setAlpha(t2 ? 1 : 0.8) : e2.tweens.add({ targets: C2.c, alpha: t2 ? 1 : 0.8, duration: 150 });
  }, A = (t2) => {
    l(e2.game);
    let n2 = _(t2.x - E, t2.y - D, o2.k);
    O(n2.x, n2.y);
  }, j = () => {
    T2 !== -1 && (T2 = -1, O(0, 0), k(false), f());
  };
  d2.c.setInteractive(new b.Geom.Rectangle(0, 0, 1, 1), b.Geom.Rectangle.Contains), d2.c.on(`pointerdown`, (e3, t2, n2, r2) => {
    r2.stopPropagation(), T2 === -1 && (T2 = e3.id, E = e3.x, D = e3.y, k(true), A(e3));
  });
  let M = (e3) => {
    e3.id === T2 && A(e3);
  }, N = (t2) => {
    t2.id === T2 && (l(e2.game), j());
  };
  e2.input.on(`pointermove`, M), e2.input.on(`pointerup`, N), e2.input.on(`pointerupoutside`, N), o2.dirty();
  let P = document.documentElement, F = p(() => {
    let e3 = g();
    e3 ? P.dataset.stick = `` : delete P.dataset.stick, d2.shown = e3 && !r.edit, d2.shown || j();
  });
  return n.set(`move`, () => y(e2, d2)), { root: o2, hideIn: [`covered`], tick: () => {
    T2 !== -1 && !e2.input.manager.pointers.some((e3) => e3.id === T2 && e3.isDown) && j();
  }, destroy: () => {
    F(), s2(), j(), e2.input.off(`pointermove`, M), e2.input.off(`pointerup`, N), e2.input.off(`pointerupoutside`, N), delete P.dataset.stick, e2.tweens.killTweensOf(C2.c), n.delete(`move`), o2.destroy();
  } };
}
var w = () => t.narrow && g() ? 156 : 0, T = { id: `stick`, make: C };
export { C as n, w as r, T as t };
