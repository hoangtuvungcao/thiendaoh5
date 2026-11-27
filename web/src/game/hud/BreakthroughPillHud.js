// Thiên Kiếp Lục — src/game/hud/BreakthroughPillHud.js
import { U as e } from "../core/client.js";
import { Ht as t } from "../data/nguyenThan.js";
import { Qs as n, Xt as r } from "../data/maps.js";
import { ic as i } from "../data/tinhVuc.js";
import { In as a, zn as o } from "../data/activityDrops.js";
import { n as s, o as c } from "../data/artIndex.js";
import { _ as l, d as u, v as d } from "../core/i18nTranslator.js";
import { r as f } from "../core/gameSessionStore.js";
import { d as p } from "../core/responsiveUiScaler.js";
import { u as m } from "../core/windowManagerStore.js";
import { t as h } from "../data/vietnameseDisplayNames.js";
import { a as g, l as ee } from "../data/shared.js";
import { ai as _, ii as v, oi as y, si as b } from "../network/net.js";
import "../core/assets.js";
import { Q as te, a as x, at as ne, i as re, n as S, ot as C, r as w, rt as T, tt as E, z as D } from "../ui/canvasFlexLayoutNode.js";
import { I as O } from "../ui/layout.js";
import { F as k, M as A, d as j, k as ie, n as ae } from "../ui/pop.js";
import { a as oe } from "../ui/scroll.js";
import { t as M } from "../ui/canvasButtonsAndInputs.js";
import { A as N, E as se, zt as ce } from "../ui/window.js";
import { r as le } from "../core/art.js";
import { t as ue } from "../data/money.js";
import { a as de } from "../data/reward.js";
import { t as P } from "../ui/modal.js";
import { t as F } from "../engine/aura.js";
var I = `trucCoDan`, L = (e2) => `${Math.round(e2 * 100)}%`;
function R(R2) {
  let z2 = d.short, B = d.narrow && !z2, V = (e2) => Math.round(e2 * D() * p() / H.root.k), H = new P(R2, { title: l(`ui.btPill.title`), icon: n[I]?.icon, onClose: _, size: (e2, t2) => ({ w: Math.min(B ? e2 * 0.9 : z2 ? 600 : 740, e2), maxH: t2 * 0.94 }), pad: [0, 0, 4, 0], footPad: z2 ? [4, 14, 10, 14] : [8, 16, 16, 16] });
  H.title.shown = false;
  let U = H.root, W = H.body.content.add(new w(U, { dir: `col`, align: `stretch`, gap: B ? 8 : 10 }));
  H.panel.cloudIf = () => false;
  let G = B ? V(83) : z2 ? 70 : 135, K = Math.round(G * 0.62), q = (e2) => {
    c(`ui/paper-cloud`) && H.foot.add(new x(U, { abs: e2 ? { x: -2, b: -12 } : { r: -2, b: -12 }, w: G, h: K }).src(`ui:ui/paper-cloud`, s(`ui/paper-cloud`))).img.setFlipX(e2);
  };
  q(true), q(false), B || H.foot.add(new w(U, { grow: 1 }));
  let J = H.foot.add(new M(U, B ? { grow: 1, basis0: true } : {}, { size: z2 ? `md` : `lg`, variant: `line`, icon: `lightning-helix`, text: l(`ui.bt.go`) }, () => {
    _(), m(`canhGioi`);
  })), Y = H.foot.add(new M(U, B ? { grow: 1, basis0: true } : { minW: z2 ? 240 : 289 }, { size: `lg`, variant: `gold`, icon: `footprint`, text: l(`ui.btPill.go`), ...z2 ? { iconSize: 24, dims: { h: 42, minW: 240, pad: [0, 26] }, px: U.fs(`xl`) } : {} }, y));
  B || H.foot.add(new w(U, { grow: 1 }));
  let X = a[I], Z = () => {
    W.clear();
    let e2 = (H.panel.lay.w ?? 740) - 2, a2 = Math.round(e2 * (B ? 0.62 : z2 ? 0.32 : 0.37)), d2 = Math.round(a2 * 0.24), p2 = W.add(new w(U, { w: e2, h: a2, shrink: 0 })), m2 = c(`art/trucco-stage`);
    p2.add(new le(U, { abs: { x: 0, y: 0 }, w: e2, h: a2 }, s(m2 ? `art/trucco-stage` : `art/win-alchemy`), { corners: [T.lg, T.lg, 0, 0], focus: m2 ? [0.5, 0.55] : [0.49, 0.6] })), p2.add(new re(U, { abs: { x: 0, y: a2 - d2 }, w: e2, h: d2 }, `bt-fade`, { r: 0, fill: [[0, `rgba(255,255,255,0)`], [1, `#ffffff`]] }));
    let v2 = Math.round(a2 * (z2 ? 0.62 : B ? 0.5 : 0.56)), y2 = Math.round(v2 * 1.6), b2 = Math.round(e2 * (B ? 0.5 : 0.52)), x2 = Math.round(a2 * (z2 ? 0.45 : B ? 0.4 : 0.42));
    p2.add(new F(U, { abs: { x: Math.round(b2 - y2 / 2), y: Math.round(x2 - y2 / 2) } }, y2)), p2.add(new ce(U, n[I]?.icon || `potion-ball`, v2)).lay.abs = { x: Math.round(b2 - v2 / 2), y: Math.round(x2 - v2 / 2) };
    let D2 = p2.add(new w(U, { abs: { x: 0, y: 0 }, w: e2, dir: `col`, align: `start`, gap: 0, pad: [B ? 8 : 12, 52, 0, 16] }));
    D2.add(new A(U, {}, k(z2 ? U.fs(`x2`) * 1.1 : U.fs(`x2`), `#ffffff`, 5), 1.15, 1, l(`ui.btPill.title`))), D2.add(new A(U, {}, k(U.fs(`lg`), te.gold200, 4), 1.2, 1, ee({ realm: 0, layer: 9 })));
    let O2 = z2 ? 30 : B ? V(32) : 37, M2 = p2.add(new ae(U, { abs: { r: 12, y: 12 }, w: O2, h: O2 }, _));
    M2.clear(), M2.add(j(U, Math.round(O2 * 0.42)));
    let P2 = f.chance || r(1, 0), G2 = n[I]?.breakthrough?.bonus ?? 0, K2 = W.add(new w(U, { dir: `row`, align: `center`, justify: `center`, gap: 10, pad: [0, 12] })), q2 = z2 ? U.fs(`x2`) : 0;
    K2.add(new S(U, { shrink: 1 }, { px: q2 || U.fs(`md`), weight: 800, color: E.body, maxLines: 1 }, l(`ui.btPill.odds`, { realm: l(`ui.realm.1`) }))), K2.add(new S(U, { shrink: 0 }, { px: q2 || U.fs(`lg`), weight: 900, color: E.sub }, L(P2))), K2.add(new S(U, { shrink: 0 }, { px: q2 || U.fs(`lg`), weight: 900, color: E.sub }, `→`)), K2.add(new S(U, { shrink: 0 }, { px: z2 ? U.fs(`x3`) * 1.2 : U.fs(`x2`), weight: 900, color: ne(P2, Math.min(t, P2 + G2)) }, L(Math.min(t, P2 + G2)))), W.add(new A(U, { pad: [0, 14] }, { px: U.fs(z2 ? `lg` : `md`), weight: 700, color: E.body, align: `center` }, 1.3, 2, l(`ui.btPill.where`, { npc: h.npc(`danSu`), map: h.map(`lacPhong`) }))).setWrap(e2 - 28);
    let J2 = W.add(new w(U, { dir: `row`, align: `start`, justify: `center`, gap: B ? V(22) : z2 ? 44 : 64, pad: [2, 0, 0, 0] })), Y2 = B ? V(82) : z2 ? 60 : 110, Z2 = f.inventory ?? [], Q2 = U.fs(z2 ? `x2` : `lg`), $2 = (e3, t2, n2, r2) => {
      let i2 = J2.add(new w(U, { dir: `col`, align: `center`, gap: 4 })), a3 = i2.add(new ie(U, {}, Y2));
      a3.setIcon(e3), de([a3], 1.5);
      let o2 = i2.add(new w(U, { dir: `row`, align: `center`, gap: 4 }));
      o2.add(new S(U, {}, { px: Q2, weight: 900, color: C(t2, n2) }, u(t2))), o2.add(new S(U, {}, { px: Q2, weight: 800, color: E.sub }, `/ ${u(n2)}`)), t2 < n2 && a3.onTap(() => r2(a3));
    };
    for (let e3 of X?.mats ?? []) $2(n[e3.item]?.icon ?? e3.item, i(Z2, e3.item), e3.qty, (t2) => se(R2, t2, e3.item, e3.qty - i(Z2, e3.item)));
    if (X) {
      let e3 = o(X, g(f)), t2 = f.linhThach ?? 0;
      $2(ue.linhThach, t2, e3, (n2) => N(R2, oe(n2), t2, e3));
    }
    U.dirty();
  }, Q, $ = () => {
    clearTimeout(Q), Q = b($);
  }, fe = [O($), O(() => {
    let t2 = v.open, n2 = l(`ui.btPill.go`), i2 = `${l(`ui.bt.go`)} · ${L(f.chance || r(1, 0))}`;
    f.inventory, f.linhThach, f.chance, l(`ui.btPill.title`), e(() => {
      Y.set({ text: n2 }), J.set({ text: i2 }), t2 && Z(), H.show(t2);
    });
  })];
  return { root: U, destroy: () => {
    clearTimeout(Q), fe.forEach((e2) => e2()), H.destroy();
  } };
}
var z = { id: `btPill`, layer: `top`, make: R };
export { z as block };
