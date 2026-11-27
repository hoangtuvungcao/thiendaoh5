// Thiên Kiếp Lục — src/game/screens/crash.js
import { r as e } from "../core/rolldownRuntime.js";
import { _ as t, v as n } from "../core/i18nTranslator.js";
import { n as r } from "../core/clientHotReload.js";
import { n as i } from "../engine/motion.js";
import { t as a } from "../engine/phaser.js";
import { i as o, n as s, r as c, rt as l, tt as u } from "../ui/canvasFlexLayoutNode.js";
import { M as d } from "../ui/layout.js";
import { M as f, t as p } from "../ui/pop.js";
import { t as m, y as h } from "../ui/canvasButtonsAndInputs.js";
import { i as g, s as _ } from "./CharacterCreationScreen.js";
import { t as v } from "../ui/backdrop.js";
var y = e(a(), 1), b = { error: null };
function x(e2) {
  let a2 = new v(e2, { art: `art/out-dao`, veil: `none`, narrowFocus: [0.5, 0.2] }, 0), x2 = new d(e2, { screen: true, depth: 10, place: () => [0, 0], lay: {} }), S2 = x2.top, C = x2.k, w = () => e2.scale.width / C, T = () => e2.scale.height / C, E = b.error, D = !!b.geo, O = E instanceof Error ? (E.stack ?? ``).split(`
`).filter((e3) => /^\s*at\s|@/.test(e3)).slice(0, 3).map((e3) => e3.trim().replace(location.origin, ``)).join(`
`) : ``, k = E instanceof Error ? `${E.name}: ${E.message}${O && `
${O}`}` : String(E ?? ``), A = n.narrow, j = () => Math.min(A ? 360 : 583, w() - 32), M = S2.add(new o(x2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: A ? 8 : 12, pad: A ? [12, 18, 20, 18] : [16, 28, 26, 28] }, `crash-card`, p));
  M.add(_(x2, D ? A ? 84 : 112 : n.short ? 72 : A ? 104 : 150, D ? `server-gate` : `icon/scroll-torn`));
  let N = M.add(new c(x2, { dir: `row`, align: `center`, gap: 4, dy: A ? -10 : -14 })), P = A ? 18 : 24;
  N.add(g(x2, P)), N.add(new o(x2, { dir: `row`, align: `center`, h: A ? 30 : 37, pad: [0, A ? 14 : 20] }, D ? `crash-tag-geo` : `crash-tag`, { r: l.pill, fill: D ? [[0, `#5fc3d6`], [1, `#2b8fae`]] : [[0, `#f0675e`], [1, `#c8322f`]], inset: [[1, `rgba(255,255,255,0.45)`]], drop: [[2, 3, `rgba(20,30,60,0.25)`]] })).add(new s(x2, {}, { px: x2.fs(A ? `md` : `lg`), weight: 800, color: `#ffffff` }, t(D ? `ui.geo.section` : `ui.crash.section`))), N.add(g(x2, P, true)), M.add(new s(x2, {}, { px: n.short ? x2.fs(`x2`) * 1.15 : x2.fs(`x2`), weight: 800, color: u.title, align: `center` }, t(D ? `ui.geo.title` : `ui.crash.title`)));
  let F = M.add(new f(x2, {}, { px: x2.fs(`lg`), weight: 600, color: u.body, align: `center` }, 1.45, 0, t(D ? `ui.geo.note` : `ui.crash.noteReload`))), I = M.add(new c(x2, { dir: `col`, align: `center`, gap: A ? 8 : 12, pad: [A ? 4 : 6, 0, 0, 0] })), L = I.add(new m(x2, {}, { variant: `gold`, icon: `cycle`, text: t(`ui.crash.reload`), ...n.short ? { iconSize: 22, dims: { h: 48 }, px: x2.fs(`xl`) } : { size: `lg` } }, () => r())), R = I.add(new m(x2, { minW: A ? 180 : 270 }, { variant: `line`, size: n.ctl, text: `${t(`ui.crash.details`)} ›`, ...n.short ? { dims: { h: 40, minW: 180, pad: [0, 22] }, px: x2.fs(`md`) } : {} }, () => {
    z.shown = !z.shown, x2.dirty();
  }));
  R.shown = !D, L.shown = !D, I.shown = !D;
  let z = M.add(new f(x2, {}, { px: x2.fs(`xs`), weight: 700, color: u.down, align: `left` }, 1.4, 8, k));
  z.shown = false;
  function B() {
    let e3 = w(), t2 = T(), n2 = j();
    S2.lay.w = e3, S2.lay.h = t2, M.lay.w = n2, L.lay.w = Math.min(A ? n2 - 40 : 428, n2 - 40), h(F, n2 - (A ? 36 : 120)), z.setWrap(n2 - 56), M.measure(), M.lay.abs = { x: (e3 - n2) / 2, y: Math.max(16, (t2 - M.mh) / 2) }, a2.resize(), x2.dirty();
  }
  B();
  let V = [];
  if (!i()) {
    x2.holder.setAlpha(0), V.push(e2.tweens.add({ targets: x2.holder, alpha: 1, duration: 200 })), M.lay.dy = 10;
    let t2 = { a: 0 };
    V.push(e2.tweens.add({ targets: t2, a: 1, duration: 260, ease: `Cubic.easeOut`, onUpdate: () => {
      M.lay.dy = 10 * (1 - t2.a), x2.dirty();
    } }));
  }
  let H = () => B();
  e2.scale.on(`resize`, H);
  let U = () => {
    x2.layout();
  };
  return e2.events.on(y.Scenes.Events.UPDATE, U), () => {
    for (let e3 of V) e3.remove();
    e2.scale.off(`resize`, H), e2.events.off(y.Scenes.Events.UPDATE, U), a2.destroy(), x2.destroy();
  };
}
var S = { id: `crash`, make: x };
export { b as crashHooks, S as screen };
