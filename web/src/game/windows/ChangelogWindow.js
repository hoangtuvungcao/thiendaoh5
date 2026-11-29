// Thiên Kiếp Lục — src/game/windows/ChangelogWindow.js
import { U as e } from "../core/client.js";
import { _ as t, v as n } from "../core/i18nTranslator.js";
import { t as r } from "../core/version.v2.js";
import { t as i } from "../core/brands.js";
import { Q as a, a as o, ct as s, dt as c, i as l, n as u, r as d, rt as f, tt as p } from "../ui/canvasFlexLayoutNode.js";
import { I as m, v as h } from "../ui/layout.js";
import { S as g } from "../ui/pop.js";
import { M as _, S as v, b as y, l as b, t as x } from "../ui/canvasButtonsAndInputs.js";
import { nt as S } from "../ui/window.js";
import { gi as C } from "../data/itemsAndEquipmentCatalog.js";
import { t as w } from "../ui/modal.js";
import { i as T, n as E, r as D, t as ee, a as HasDiscord } from "../core/community.js";
import { a as O, c as k, i as A, n as j, o as M, r as N, s as P, u as F } from "../core/changelog.js";
function I(e2, t2, n2, r2) {
  let a2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="128" height="128" fill="${r2}">${i[t2] ?? ``}</svg>`;
  return new o(e2, { w: n2, h: n2 }).src(`ic:brand-${t2}:${r2}`, `data:image/svg+xml;base64,${btoa(a2)}`);
}
function L(e2, t2) {
  let r2 = n.narrow, i2 = r2 ? 44 : S(66, e2), o2 = r2 ? 36 : S(52, e2), s2 = new d(e2, { w: i2, h: o2, shrink: 0, dir: `col`, align: `center`, justify: `end`, pad: [0, 0, r2 ? 3 : 5, 0] });
  return s2.add(new g(e2, { abs: { x: 0, y: 0 }, w: i2, h: o2 }, (e3, t3, n2, r3) => {
    let i3 = 6 * t3, o3 = r3 * 0.3;
    e3.save(), e3.shadowColor = c(0.22), e3.shadowBlur = 3 * t3, e3.shadowOffsetY = 1.5 * t3, e3.fillStyle = `#ffffff`, e3.beginPath(), e3.roundRect(0, 2 * t3, n2, r3 - 3 * t3, i3), e3.fill(), e3.restore(), e3.fillStyle = `#e45a4c`, e3.beginPath(), e3.roundRect(0, 2 * t3, n2, o3, [i3, i3, 0, 0]), e3.fill(), e3.strokeStyle = a.sky400, e3.lineWidth = 1 * t3, e3.beginPath(), e3.roundRect(0.5 * t3, 2.5 * t3, n2 - t3, r3 - 4 * t3, i3), e3.stroke(), e3.fillStyle = `#7a8aa8`;
    for (let r4 of [n2 * 0.3, n2 * 0.7]) e3.beginPath(), e3.roundRect(r4 - 1.5 * t3, 0, 3 * t3, o3 * 0.7, 1.5 * t3), e3.fill();
  })), s2.add(new u(e2, {}, { px: e2.fs(`sm`), weight: 900, color: a.navy900 }, t2)), s2;
}
var R = (e2) => new g(e2, { h: 2 }, (e3, t2, n2) => {
  e3.fillStyle = a.sky400;
  for (let r2 = 0; r2 < n2; r2 += 6 * t2) e3.beginPath(), e3.arc(r2 + t2, t2, t2 * 0.9, 0, Math.PI * 2), e3.fill();
});
function z(i2) {
  let o2 = n.short, g2 = new w(i2, { title: t(`ui.changelog.title`), icon: `firecracker`, medal: true, onClose: M, size: (e2, t2) => ({ w: Math.min(n.narrow ? 580 : 760, e2), maxH: t2 * 0.86 }), pad: o2 ? [8, 14] : [14, 18], footPad: o2 ? [6, 12, 8, 12] : [10, 14, 14, 14] }), z2 = g2.root, B2 = g2.body.content;
  B2.lay.gap = 4;
  let V = g2.foot;
  V.lay.dir = o2 ? `row` : `col`, V.lay.align = o2 ? `center` : `stretch`, V.lay.justify = o2 ? `between` : `start`, V.lay.gap = 8;
  let H = V.add(new d(z2, { dir: `row`, align: `center`, gap: 6 })), U = y(z2, n.ctl), W = [];
  const renderCommunityButtons = () => {
    H.clear();
    W = [...T() ? [[`zalo`, E]] : [], ...HasDiscord() ? [[`discord`, ee]] : []];
    for (let [e2, t2] of W) H.add(new x(z2, {}, { size: n.ctl, variant: `soft`, round: true }, () => D(t2()))).add(I(z2, e2, h(n.ctl === `sm` ? 16 : 20), a.navy800));
  };
  renderCommunityButtons();
  window.addEventListener("tkl-community-config-updated", renderCommunityButtons);
  let G = o2 ? null : H.add(new C(z2, { shrink: 1 }, { px: z2.fs(`xs`), weight: 500, color: p.sub }, t(`ui.changelog.communityTip`), 1.3));
  V.add(new d(z2, { dir: `row`, justify: `end` })).add(new x(z2, {}, { size: n.ctl, variant: `line`, text: t(`ui.changelog.close`) }, M));
  let K = () => G?.wrapTo((g2.panel.lay.w ?? 580) - 2 - 28 - W.length * (U + 6)), q = {}, J = null, Y = {}, te = s(a.gold500, 70, a.navy800), X = n.narrow, ne = X ? _(z2, 26, 36) : 38, re = X ? 2 : 6, Z = (e2) => S(e2, z2);
  function Q() {
    B2.clear();
    let e2 = (g2.panel.lay.w ?? 580) - 2 - (o2 ? 28 : 36);
    B2.add(new C(z2, {}, { px: z2.fs(`xs`), weight: 500, color: p.sub }, r.match(/.{1,24}/g).join(`
`))).wrapTo(e2), O().forEach((r2, i3) => {
      let o3 = B2.add(new d(z2, { dir: `col`, align: `stretch` }));
      i3 > 0 && o3.add(R(z2));
      let s2 = !!q[r2.date], m2 = P(r2), h2 = o3.add(new d(z2, { dir: `row`, align: `center`, gap: X ? 8 : Z(14), minH: X ? 44 : Z(46), pad: [X ? 3 : Z(4), 4] }));
      h2.onTap(() => {
        q[r2.date] = !q[r2.date], Q();
      }), h2.add(L(z2, N(r2.date))), h2.add(new u(z2, { grow: 1, shrink: 1 }, { px: z2.fs(`sm`), weight: 700, color: p.body }, A(m2[0] ?? ``)[0])), k(r2.date) && h2.add(new l(z2, { dir: `row`, align: `center`, pad: X ? [1, 9] : [2, 12], shrink: 0 }, `cl-new`, { r: f.pill, fill: [[0, `#f27a72`], [1, `#e04a4a`]], drop: [[1, 2, c(0.18)]] })).add(new u(z2, {}, { px: z2.fs(`xs`), weight: 800, color: `#ffffff` }, t(`ui.changelog.new`)));
      let g3 = h2.add(new b(z2, { w: 14, h: 14, shrink: 0 }, v(z2.scene, a.navy800, z2.k)));
      if (g3.c.setAngle(s2 ? 90 : 0), g3.lay.dx = s2 ? 12 : 0, !s2) return;
      let _2 = o3.add(new d(z2, { dir: `col`, align: `stretch`, gap: 2, pad: [0, 4, 6, X ? 12 : 20] }));
      (Y[r2.date] ? m2 : m2.slice(0, 6)).forEach((t2, n2) => {
        let [i4, o4] = A(t2), s3 = `${r2.date}#${n2}`, c2 = J === s3, l2 = _2.add(new d(z2, { dir: `row`, align: `center`, gap: 8, minH: ne, pad: [re, 0] }));
        if (l2.add(new u(z2, { shrink: 0 }, { px: z2.fs(`xs`), weight: 900, color: a.navy800 }, `◆`)), l2.add(new C(z2, { grow: 1, shrink: 1 }, { px: z2.fs(`sm`), weight: 800, color: p.title }, i4, 1.35)).wrapTo(e2 - (X ? 60 : 80)), o4) {
          let e3 = l2.add(new b(z2, { w: 12, h: 12, shrink: 0 }, v(z2.scene, te, z2.k)));
          e3.c.setAngle(c2 ? 90 : 0), e3.lay.dx = c2 ? 12 : 0, l2.onTap(() => {
            J = J === s3 ? null : s3, Q();
          });
        }
        o4 && c2 && _2.add(new d(z2, { pad: [0, 0, 8, 18] })).add(new C(z2, {}, { px: z2.fs(`sm`), weight: 500, color: p.body }, o4, 1.45)).wrapTo(e2 - (X ? 40 : 60));
      }), m2.length > 6 && _2.add(new d(z2, { dir: `row`, pad: [6, 0, 0, 0] })).add(new x(z2, {}, { size: n.row, variant: `line`, arrow: Y[r2.date] ? void 0 : `right`, text: Y[r2.date] ? t(`ui.changelog.less`) : t(`ui.changelog.more`, { n: m2.length - 6 }) }, () => {
        Y[r2.date] = !Y[r2.date], Q();
      }));
    });
  }
  let $ = false, ie = m(() => {
    let t2 = j.open, n2 = O()[0];
    n2 && P(n2), e(() => {
      t2 && !$ && (q = F(), J = null, Y = {}), $ = t2, g2.show(t2), t2 && (K(), Q());
    });
  });
  return { root: z2, destroy: () => {
    window.removeEventListener("tkl-community-config-updated", renderCommunityButtons), ie(), g2.destroy();
  } };
}
var B = { id: `changelog`, layer: `top`, make: z };
export { B as block };
