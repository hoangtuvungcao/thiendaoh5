// Thiên Kiếp Lục — src/game/windows/ArtDownload.js
import { C as e } from "../data/artIndex.js";
import { _ as t, d as n, v as r } from "../core/i18nTranslator.js";
import { a as i, i as a, o, s, t as c } from "../core/assetDownload.js";
import { Q as l, i as u, n as d, r as f, tt as p } from "../ui/canvasFlexLayoutNode.js";
import { r as m } from "../ui/parts.js";
import { I as h, M as g, _ } from "../ui/layout.js";
import { S as v, n as ee, t as y } from "../ui/pop.js";
import { t as b } from "../ui/canvasButtonsAndInputs.js";
import { J as x, V as te, yt as S } from "../ui/window.js";
import { t as C } from "../ui/bar.js";
import { n as ne } from "../ui/scrim.js";
import { a as w, r as T, t as E } from "../hud/AutoCombatStatusHud.js";
import { r as D } from "../hud/SkillCastBarHud.js";
var O = (e2, t2 = `#ffffff`) => ({ px: e2, weight: 900, color: t2, halo: l.navy950, stroke: r.narrow ? 3.5 : 4, shadowY: 1.5 }), re = { combat: `portal`, world: `mountains` }, k = (e2) => new v(e2, { h: 2 }, (e3, t2, n2) => {
  e3.fillStyle = l.sky400;
  for (let r2 = 0; r2 < n2; r2 += 6 * t2) e3.beginPath(), e3.arc(r2 + t2, t2, t2 * 0.9, 0, Math.PI * 2), e3.fill();
}), A = (e2, t2, n2, r2) => new m(e2, Math.round(t2 * 0.62), n2, r2, true), j = () => Math.max(r.dev === `phone` ? E() : Math.max(_().dockClear + 10, D() + 6), T() + 6);
function M(_2) {
  let v2 = r.narrow, T2 = new g(_2, { depth: 56, place: (e2, t2, n2, r2) => [Math.round(Math.max(8, Math.min(w(e2, n2), e2 - n2 - 8))), Math.round(t2 - j() - r2)], lay: { dir: `col`, align: `center`, gap: 6 } }), E2 = false, D2 = v2 ? 300 : 420, M2 = T2.top.add(new u(T2, { dir: `col`, align: `stretch`, gap: v2 ? 8 : 10, pad: v2 ? [10, 12, 12, 12] : [14, 18, 16, 18], w: D2 }, `pop-face`, y));
  M2.shown = false;
  let N2 = M2.add(new f(T2, { dir: `row`, align: `center`, gap: v2 ? 8 : 12, pad: [0, 30, 0, 0] })), P = r.short ? 50 : v2 ? 40 : 48;
  N2.add(new x(T2, {}, { size: P, node: A(T2, P, `cloud-download`, l.navy800) }));
  let F = N2.add(new f(T2, { dir: `col`, align: `start`, gap: 0, grow: 1, shrink: 1 })), I = F.add(new d(T2, {}, { px: T2.fs(`lg`), weight: 800, color: p.title }, t(`ui.assets.title`))), ie = F.add(new d(T2, {}, { px: T2.fs(`x2`), weight: 900, color: l.gold700, halo: `#ffffff`, stroke: 2 })), L = F.add(new d(T2, {}, { px: T2.fs(r.short ? `sm` : `xs`), weight: 700, color: p.sub }));
  M2.add(new ee(T2, { abs: { r: v2 ? 8 : 10, y: v2 ? 8 : 10 } }, () => X(false))), M2.add(k(T2));
  let R = e.map((e2) => {
    let n2 = M2.add(new f(T2, { dir: `row`, align: `center`, gap: v2 ? 8 : 10 }));
    n2.add(new m(T2, v2 ? 30 : 36, re[e2] ?? `portal`));
    let r2 = n2.add(new f(T2, { dir: `col`, align: `stretch`, gap: 4, grow: 1, shrink: 1 })), i2 = r2.add(new f(T2, { dir: `row`, align: `center`, justify: `between`, gap: 8 }));
    return { id: e2, name: i2.add(new d(T2, { shrink: 1 }, { px: T2.fs(`md`), weight: 800, color: p.title }, t(`ui.assets.pack.${e2}`))), pct: i2.add(new d(T2, {}, { px: T2.fs(`md`), weight: 900, color: p.title })), bar: r2.add(new C(T2, {}, v2 ? 10 : 12)) };
  });
  M2.add(k(T2));
  let z = M2.add(new u(T2, { dir: `row`, align: `center`, gap: 8, pad: v2 ? [3, 10, 3, 5] : [5, 12, 5, 8] }, `mau-chip`, te));
  z.add(new m(T2, 22, `falling-leaf`));
  let ae = z.add(new S(T2, { shrink: 1 }, { px: T2.fs(r.short ? `sm` : `xs`), weight: 700, color: p.body }, t(`ui.assets.note`), 1.3)), oe = M2.add(new f(T2, { dir: `row`, justify: `end` })).add(new b(T2, {}, { variant: `line`, size: r.ctl, icon: `pause-button`, text: t(`ui.assets.pause`), fit: [t(`ui.assets.resume`)] }, () => {
    o(), Z();
  })), B = T2.top.add(new f(T2, { dir: `row`, align: `center`, gap: v2 ? 6 : 8, pad: v2 ? [4, 6, 4, 4] : [5, 8, 5, 5] }));
  B.shown = false;
  let V = v2 ? 34 : 40, H = A(T2, V, `cloud-download`, l.navy800), U = B.add(new x(T2, {}, { size: V, node: H })), W = B.add(new f(T2, { dir: `col`, align: `stretch`, gap: v2 ? 3 : 5, minW: v2 ? 140 : 180 })), G = W.add(new f(T2, { dir: `row`, align: `center`, justify: `between`, gap: 8 })), K = G.add(new d(T2, { shrink: 1 }, O(T2.fs(`md`)), t(`ui.assets.title`))), q = G.add(new d(T2, {}, O(T2.fs(`md`), `#ffd84a`))), J = G.add(new b(T2, {}, { variant: `gold`, size: `xs`, text: t(`ui.assets.now`) }, () => i(true))), Y = W.add(new C(T2, {}, v2 ? 8 : 10));
  B.onTap(() => {
    c.blocked ? i(true) : !c.active && c.failed > 0 ? a() : X(!E2);
  });
  function X(e2) {
    E2 !== e2 && (E2 = e2, M2.shown = e2, T2.dirty());
  }
  function Z() {
    I.text = t(`ui.assets.title`), ae.text = t(`ui.assets.note`), J.set({ text: t(`ui.assets.now`) });
    for (let e3 of R) e3.name.text = t(`ui.assets.pack.${e3.id}`);
    let e2 = c.active, r2 = c.blocked, i2 = !e2 && !r2 && c.failed > 0;
    if (B.shown = e2 || r2 || i2, !B.shown) {
      X(false);
      return;
    }
    if (H.name(i2 ? `cycle` : `cloud-download`, i2 ? l.rose600 : l.navy800), U.set({ ring: i2 ? `silver` : `gold` }), J.shown = r2, q.shown = !r2, r2) {
      K.text = t(`ui.assets.title`), q.text = t(`ui.assets.now`), Y.shown = false, X(false);
      return;
    }
    if (i2) {
      K.text = t(`ui.assets.error`), q.text = ``, Y.shown = false, X(false);
      return;
    }
    Y.shown = true;
    let a2 = c.finished, o2 = c.paused ? c.pauseReason : ``, u2 = t(a2 ? `ui.assets.done` : o2 === `offline` ? `ui.assets.wait` : o2 ? `ui.assets.paused` : `ui.assets.title`);
    K.text = u2;
    let d2 = s(c.files, c.doneFiles);
    q.text = `${Math.round(d2 * 100)}%`, Y.value = d2, I.text = u2, ie.text = `${Math.round(d2 * 100)}%`, L.text = t(`ui.assets.files`, { done: n(c.doneFiles), total: n(c.files) });
    for (let e3 of R) {
      let t2 = c.packs[e3.id], n2 = t2 ? s(t2.files, t2.doneFiles) : 0;
      e3.bar.value = n2, e3.pct.text = `${Math.round(n2 * 100)}%`, e3.name.c.setAlpha(t2 && t2.doneFiles >= t2.files ? 0.55 : 1);
    }
    oe.set({ text: t(o2 ? `ui.assets.resume` : `ui.assets.pause`), icon: o2 ? `play-button` : `pause-button` }), a2 && X(false);
  }
  let se = ne(() => E2, () => X(false)), ce = (e2) => {
    for (let t2 = e2; t2; t2 = t2.parentContainer) if (t2 === T2.holder) return true;
    return false;
  }, Q = (e2, t2) => {
    E2 && !t2.some(ce) && X(false);
  };
  _2.input.on(`pointerdown`, Q);
  let le = h(Z), $ = -1;
  return { root: T2, hideIn: [`covered`, `story`, `decor`], tick: () => {
    let e2 = j();
    e2 !== $ && ($ = e2, T2.dirty());
  }, destroy: () => {
    le(), se(), _2.input.off(`pointerdown`, Q), T2.destroy();
  } };
}
var N = { id: `artDownload`, make: M };
export { M as artDownload, N as block };
