// Thiên Kiếp Lục — src/game/ui/actionGuide.kd.js
import { Vh as e, sn as t } from "../data/maps.kd.js";
import { h as n } from "../data/traits.kd.js";
import { ga as r, la as i } from "../data/activityDrops.kd.js";
import { _ as a } from "../core/t.kd.js";
import { r as o } from "../core/session.js";
import { p as s } from "../core/windows.kd.js";
import "../data/shared.kd.js";
import { Gt as c, Lt as l } from "../network/net.kd.js";
import { m as u } from "./pop.kd.js";
import { a as d, l as f, u as p } from "./scroll.kd.js";
import { at as m } from "../data/item.kd.js";
var h = { attrAdd: `attrAction`, attrSave: `attrAction`, skillPick: `skillAction`, skillUp: `skillAction`, questSkillPick: `questSkillAction`, questSkillLearn: `questSkillAction`, tpCustom: `tamPhapAction`, tpNode: `tamPhapAction`, tpAdd: `tamPhapAction`, tpSave: `tamPhapAction`, cpPick: `congPhapAction`, cpLearn: `congPhapAction`, lcRefine: `linhCanAction`, lcFind: `linhCanAction`, origin: null, turnIn: null, wear: null }, g = /* @__PURE__ */ new Set();
function _(n2) {
  if (!o.name || l(n2) || t(o) > 13) return false;
  switch (n2) {
    case `attrAction`:
      return !!o.quests?.done.includes(`p_huyetLang`) && !m() && (o.attrFree ?? 0) > 0;
    case `skillAction`: {
      let t2 = o.sect && e(o.sect)?.id;
      return !!t2 && (o.skills?.[t2] ?? 1) === 1;
    }
    case `questSkillAction`:
      return true;
    case `tamPhapAction`:
      return !r(i(o.tamPhap));
    case `congPhapAction`:
      return !Object.keys(o.tuLuyen?.cp?.lv ?? {}).length;
    case `linhCanAction`:
      return !!o.root;
  }
}
function v(e2) {
  o.name && t(o) <= 13 && !l(e2) && c(n(e2));
}
function y(e2, t2, n2 = () => true) {
  let r2 = { node: e2, cue: t2, ready: n2 };
  return g.add(r2), e2.c.once(`destroy`, () => g.delete(r2)), e2;
}
function b() {
  if (s.npc || s.playerMenu || s.connection !== `ok`) return null;
  let e2 = u(), t2 = Object.keys(s.windows).reduce((e3, t3) => s.windows[t3] && (!e3 || (s.z[t3] ?? 0) > (s.z[e3] ?? 0)) ? t3 : e3, null);
  for (let { node: n2, cue: r2, ready: i2 } of g) {
    let o2 = h[r2];
    if (!n2.c.active) continue;
    let c2 = n2.scene;
    if (o2) {
      if (s.dialog || c2.sys.settings.key !== `win:${t2}` || !_(o2)) continue;
    } else if (r2 === `wear` ? t2 || s.dialog : !s.dialog) continue;
    if (!i2() || e2 && n2.root !== e2) continue;
    let l2 = true;
    for (let e3 = n2; e3; e3 = e3.parent ?? f(e3) ?? null) if (!e3.shown || !e3.c.visible) {
      l2 = false;
      break;
    }
    let u2 = p(n2);
    if (!l2 || !u2.visible || u2.alpha < 0.85) continue;
    let m2 = d(n2);
    if (m2.w < 8 || m2.h < 8) continue;
    let g2 = c2.game.canvas.getBoundingClientRect(), v2 = g2.width / c2.scale.width, y2 = g2.height / c2.scale.height;
    return { cue: r2, hint: o2, target: new DOMRect(g2.left + m2.x * v2, g2.top + m2.y * y2, m2.w * v2, m2.h * y2), title: a(`ui.guide.action.${r2}`), round: r2 === `skillPick` || r2 === `questSkillPick` || r2 === `tpNode` || r2 === `origin` };
  }
  return null;
}
export { _ as i, v as n, y as r, b as t };
