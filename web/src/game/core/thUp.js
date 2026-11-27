// Thiên Kiếp Lục — src/game/core/thUp.js
import { u as e } from "./toastNoticeStore.js";
import { $c as t, Ia as n, m as r } from "../data/maps.js";
import { Gn as i, Qn as a, Vn as o, Wn as s, Xn as c, Yn as l, Zn as u } from "../data/activityDrops.js";
import { _ as d, d as f, v as p } from "./i18nTranslator.js";
import { r as m } from "./gameSessionStore.js";
import { d as h } from "./windowManagerStore.js";
import { tt as g } from "../hud/BossDamageRankingHud.js";
import { a as _ } from "../data/shared.js";
import { a as v } from "./indexClient.js";
import { o as y, qo as b } from "../network/net.js";
import { Q as x, ct as S, dt as C, i as w, n as T, r as E, rt as D, tt as O, ut as k } from "../ui/canvasFlexLayoutNode.js";
import { r as A } from "../ui/parts.js";
import { M as j, S as M, c as N } from "../ui/pop.js";
import { i as P } from "../ui/canvasButtonsAndInputs.js";
import { Dt as F, f as I } from "../ui/window.js";
import { i as L } from "../ui/mauPick.js";
function R(e2, t2) {
  let n2 = Math.round(t2 * 0.62), r2 = Math.max(4, Math.round(t2 * 0.2));
  return new M(e2, { w: n2, h: r2 }, (e3, t3, n3, r3) => {
    let i2 = r3 / 2;
    e3.fillStyle = x.navy800;
    for (let t4 of [i2, n3 / 2, n3 - i2]) e3.beginPath(), e3.arc(t4, r3 / 2, i2 * 0.92, 0, Math.PI * 2), e3.fill();
  }, 0, () => `qdots${n2}x${r2}`);
}
function z(e2, t2, n2 = 24, r2 = {}, i2 = `medal`, a2 = 1.6) {
  if (i2 !== `medal`) {
    let o3 = i2 === `pill`, s2 = o3 ? Math.round(n2 * a2) : n2, c2 = t2 !== `…`, l2 = new E(e2, { w: s2, h: n2, dir: `row`, align: `center`, justify: `center`, shrink: 0, ...r2 });
    return l2.add(new M(e2, { abs: { x: 0, y: 0 }, w: s2, h: n2 }, (e3, t3, n3, r3) => {
      let i3 = r3 / 2;
      if (o3) {
        e3.fillStyle = `rgba(44,68,116,0.26)`, e3.beginPath(), e3.roundRect(0, 1.5 * t3, n3, r3, i3), e3.fill();
        let a3 = e3.createLinearGradient(0, 0, 0, r3);
        a3.addColorStop(0, `#ffffff`), a3.addColorStop(1, c2 ? `#fde3a6` : `#dbe6f6`), e3.fillStyle = a3, e3.beginPath(), e3.roundRect(0, 0, n3, r3, i3), e3.fill();
        return;
      }
      e3.fillStyle = c2 ? `#fde9ba` : `#e6eefa`, e3.beginPath(), e3.arc(n3 / 2, r3 / 2, i3, 0, Math.PI * 2), e3.fill();
    }, o3 ? 2 : 0, () => `qmark-${i2}${c2 ? `g` : `b`}${s2}x${n2}`)), l2.add(t2 === `…` ? R(e2, n2 * (o3 ? 1.15 : 0.9)) : new T(e2, {}, { px: e2.fs(`xs`) * n2 / 24, weight: 900, color: x.gold800 }, t2)), l2;
  }
  let o2 = new I(e2, r2, { size: n2, tone: t2 === `…` ? `blue` : `gold` });
  return o2.icon.shown = false, o2.add(t2 === `…` ? R(e2, n2) : new T(e2, {}, { px: e2.fs(`xs`), weight: 800, color: x.gold900 }, t2)), o2;
}
var B = () => {
  let e2 = l(m, n(v.sec)), t2 = e2?.task, r2 = e2?.q ?? 0, i2 = t2 ? a(r2) : void 0;
  return !e2 || !t2 || i2 === void 0 ? null : { o: t2, q: r2, step: e2.step, price: i2, via: b.wallet.khoa >= i2 ? `khoa` : `ngoc`, late: c(v.sec, r2 + 1, _(m)) };
};
function V(n2, a2, c2, l2, v2 = false) {
  let M2 = n2.add(new E(a2, { dir: `col`, align: `stretch`, gap: 4 }));
  F(M2, () => {
    let e2 = B();
    return e2 ? `${e2.step}|${e2.q}|${JSON.stringify(e2.o)}|${e2.price}|${e2.via}|${e2.late}` : ``;
  }, () => {
    let n3 = B();
    if (!n3) return;
    let { o: F2, q: I2, step: R2, price: z2, via: V2, late: H } = n3, U = o[I2 + 1], W = V2 === `khoa`, G = (e2, t2 = false) => M2.add(new j(a2, {}, { px: a2.fs(t2 ? `xs` : `sm`), weight: t2 ? 500 : 700, color: t2 ? O.sub : O.body }, 1.35, 0, e2)).setWrap(c2);
    if (H) {
      G(d(`msg.th.upLate`, { min: u(I2 + 1, _(m)) / 6e4 }), true);
      return;
    }
    let K = F2.kind === `kill` && !!r[F2.monster]?.elite, q = s(F2, I2 + 1), J = F2.kind === `kill` ? g(d(K ? `ui.th.upTask.elite` : `ui.th.upTask.kill`, { n: f(F2.count) })) : ``, Y = g(q ? d(K ? `ui.th.upTask.elite` : `ui.th.upTask.kill`, { n: f(K ? U.elite : i(I2 + 1, _(m))) }) : d(I2 + 1 >= 2 ? `ui.th.upTask.swap` : `ui.th.upTask.same`)), X = p.narrow, Z = Math.floor((c2 - (X ? 30 : 38)) / 2);
    if (v2) {
      let e2 = Math.min(X ? 50 : 54, Math.floor((c2 - 24) / 5)), t2 = M2.add(new E(a2, { dir: `row`, align: `center`, gap: 6, pad: [2, 0] }));
      o.forEach((n4, r2) => {
        let [i2, s2] = L(r2 === I2), c3 = t2.add(new w(a2, { w: e2, h: X ? 56 : 60, dir: `col`, align: `center`, justify: `center`, gap: 2 }, i2, s2));
        c3.add(new A(a2, X ? 28 : 34, `th-gem-${o[r2].id}`)), c3.add(new T(a2, {}, { px: a2.fs(p.short ? `sm` : `xs`), weight: 800, color: x.ink900 }, d(`ui.th.q.${r2}`)));
      }), G(d(`ui.th.upLine`, { q: d(`ui.th.q.${I2 + 1}`), from: f(o[I2].k), k: f(U.k) }));
    } else {
      let e2 = M2.add(new E(a2, { dir: `row`, align: `center`, justify: `center`, gap: X ? 6 : 10, pad: [4, 0] })), n4 = (n5, r2, i2) => {
        let s2 = t(n5).color, c3 = e2.add(new w(a2, { dir: `col`, align: `center`, gap: 2, pad: X ? [6, 6] : [8, 8], w: Z }, `th-q${n5}-${i2}`, { r: D.lg, fill: [[0, `#ffffff`], [1, S(s2, 14, `#ffffff`)]], border: [i2 ? 2 : 1.5, S(s2, i2 ? 70 : 45, `#ffffff`)], drop: i2 ? [[0, 8, k(s2, 0.45)]] : [[2, 3, C(0.12)]] }));
        c3.add(new T(a2, {}, { px: a2.fs(`md`), weight: 900, color: S(s2, 75, x.navy900) }, d(`ui.th.q.${n5}`))), c3.add(new T(a2, {}, { px: a2.fs(`sm`), weight: 800, color: O.value }, `×${f(o[n5].k)} ${d(`ui.money.tuVi`).toLocaleLowerCase()}`)), r2 && c3.add(new j(a2, {}, { px: a2.fs(`xs`), weight: 700, color: O.body, align: `center` }, 1.3, 0, r2)).setWrap(Z - 12);
      };
      n4(I2, J, false), e2.add(new T(a2, {}, { px: a2.fs(`lg`), weight: 900, color: x.gold600 }, `→`)), n4(I2 + 1, Y, true);
    }
    l2 || M2.add(new E(a2, { dir: `row`, justify: `center`, pad: [4, 0, 0, 0] })).add(new P(a2, p.narrow ? {} : { minW: v2 ? 210 : 240 }, { size: p.short ? p.row : p.ctl, variant: `gold`, icon: W ? `ngoc-khoa` : `tien-ngoc`, text: d(`ui.th.up`, { n: f(z2) }), confirm: d(W ? `ui.th.upConfirmKhoa` : `ui.th.upConfirm`, { n: f(z2) }) }, () => {
      let t2 = b.wallet[V2];
      if (N(), t2 < z2) {
        e(d(`ui.uses.lack`, { n: f(z2 - t2) }), `error`), h(`topup`, true);
        return;
      }
      y(`thUp`, { q: I2, step: R2, pay: V2 });
    }));
  });
}
export { z as n, V as t };
