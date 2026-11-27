// Thiên Kiếp Lục — src/game/windows/RewardReveal.js
import "../core/rolldownRuntime.js";
import { U as e } from "../core/client.js";
import { _ as t, d as n, v as r } from "../core/i18nTranslator.js";
import { lt as i } from "../hud/BossDamageRankingHud.js";
import { ei as a, ni as o, ri as s } from "../network/net.js";
import { n as c, t as l } from "../engine/motion.js";
import { t as u } from "../engine/phaser.js";
import { Q as d, n as f, r as p } from "../ui/canvasFlexLayoutNode.js";
import { I as m } from "../ui/layout.js";
import { D as h, M as g, P as _, S as v, _ as y, i as b, k as x, l as S, m as C } from "../ui/pop.js";
import { P as w } from "../ui/canvasButtonsAndInputs.js";
import { t as T } from "../data/itemsAndEquipmentCatalog.js";
import { t as E } from "../data/money.js";
import { r as D } from "../ui/scrim.js";
import { n as O } from "../core/moment.js";
u();
var k = 10, A = 12;
function j(u2) {
  let j2 = s(), { root: M2, scrim: N } = D(u2, `strong`);
  M2.shown = false;
  let P = null, F = null;
  N.c.on(`pointerup`, () => {
    o.open && a();
  });
  let I = (e2) => {
    !o.open || e2.key !== `Escape` && e2.key !== `Enter` && e2.key !== ` ` || (e2.preventDefault(), e2.stopPropagation(), e2.key === `Escape` && C() ? S() : a());
  };
  addEventListener(`keydown`, I, { capture: true });
  let L = h(() => !!o.open), R = () => {
    removeEventListener(`keydown`, I, { capture: true }), L();
  };
  function z(e2) {
    N.box.clear();
    let a2 = N.inner, o2 = r.narrow && !r.short, s2 = N.box.add(new p(M2, { dir: `col`, align: `center`, gap: 0 })), m2 = o2 ? a2.w - 4 : Math.min(980, a2.w * 0.66), h2 = Math.min(e2.gains.length, 6) || 1, S2 = Math.max(40, Math.min(o2 ? 72 : 108, Math.floor((m2 - (h2 - 1) * k) / h2))), C2 = S2 + 4, D2 = r.short, j3 = D2 ? Math.round(S2 * 0.28) : M2.fs(`sm`), P2 = Math.ceil(e2.gains.length / Math.ceil(e2.gains.length / h2)) || 1, I2 = s2.add(new v(M2, { abs: { x: 0, y: 0 }, w: 360, h: 360 }, (e3, t2, n2) => {
      let r2 = n2 / 2, i2 = e3.createRadialGradient(r2, r2, 0, r2, r2, r2);
      i2.addColorStop(0, `rgba(255,246,216,0.8)`), i2.addColorStop(0.4, `rgba(255,227,154,0.28)`), i2.addColorStop(0.66, `rgba(255,227,154,0)`), e3.fillStyle = i2, e3.fillRect(0, 0, n2, n2);
    }));
    I2.c.setAlpha(0);
    let L2 = s2.add(new O(M2, { abs: { x: 0, y: 0 } }, { size: 140, border: 3, color: d.gold300 })), R2 = M2.fs(`x3`), z2 = a2.w - 24, B2 = s2.add(new g(M2, { pad: [0, 0, 8, 0] }, { px: R2, weight: 900, color: `#ffffff`, halo: d.navy900, stroke: 4, shadowY: 2, align: `center` }, 1.15, 2, e2.title || t(`ui.reward.title`)));
    B2.setWrap(z2), _(B2, R2, z2, 0.7);
    let V2 = Math.round(S2 * 0.3), H = s2.add(new p(M2, { dir: `col`, align: `center`, pad: [V2, 0, V2, 0] })).add(new p(M2, { dir: `col`, align: `center`, gap: A })), U = [];
    for (let r2 = 0; r2 < e2.gains.length; r2 += P2) {
      let a3 = H.add(new p(M2, { dir: `row`, gap: k, align: `start` }));
      for (let o3 of e2.gains.slice(r2, r2 + P2)) {
        let e3 = a3.add(new p(M2, { dir: `col`, align: `center`, w: C2 }));
        if (`item` in o3) {
          let t2 = e3.add(new T(M2, {}, { size: S2 }));
          t2.item = o3.item, t2.slotFont(j3);
        } else {
          let r3 = e3.add(new x(M2, {}, S2, false, `plain`));
          r3.setIcon(E[o3.cur]), r3.count = i(o3.qty), r3.slotFont(j3);
          let a4 = `${n(o3.qty)} ${t(`ui.money.${o3.cur}`)}`;
          r3.onTap(() => y(u2, b(r3), ``, a4));
        }
        U.push(e3);
      }
    }
    let W = s2.add(new p(M2, { dir: `row`, align: `center`, pad: [10, 0, 0, 0] }));
    return W.add(new f(M2, {}, { px: M2.fs(D2 ? `lg` : `md`), weight: 800, color: `#ffffff`, halo: d.navy900, stroke: 3.5, shadowY: 1 }, r.touch ? t(`ui.reward.tap`) : t(`ui.reward.click`))), F = () => {
      if (N.fadeIn(), w(B2, 380, 0.6, 0, `Cubic.easeOut`), U.forEach((e4, t2) => w(e4, 340, 0.6, 180 + t2 * 80, `Cubic.easeOut`)), L2.fire(180, 1e3), c()) {
        W.c.setAlpha(1);
        return;
      }
      W.c.setAlpha(0), u2.tweens.add({ targets: W.c, alpha: 1, duration: 300, delay: 800 });
      let e3 = { f: 0 };
      u2.tweens.add({ targets: e3, f: 1, duration: l.moment, delay: 120, ease: `Cubic.easeOut`, onUpdate: () => {
        let t2 = e3.f, n2 = 0.3 + 0.9 * t2;
        I2.c.setAlpha(t2 < 0.25 ? t2 / 0.25 : 1 - (t2 - 0.25) / 0.75).setScale(n2), I2.lay.dx = 360 * (1 - n2) / 2, I2.lay.dy = 360 * (1 - n2) / 2, M2.dirty();
      } });
    }, () => {
      let e3 = B2.y - s2.y + B2.h / 2;
      I2.lay.abs = { x: s2.w / 2 - 180, y: e3 - 180 }, L2.lay.abs = { x: s2.w / 2 - 182, y: e3 - 182 }, M2.dirty();
    };
  }
  let B = null, V = m(() => {
    let t2 = o.open;
    e(() => {
      t2 !== P && (P = t2, M2.shown = !!t2, t2 ? (B = z(t2), M2.layout(true), B(), M2.dirty()) : (N.box.clear(), B = null));
    });
  });
  return { root: M2, tick: () => {
    if (F) {
      let e2 = F;
      F = null, B?.(), M2.layout(true), e2();
    }
  }, destroy: () => {
    V(), j2(), R(), M2.destroy();
  } };
}
var M = { id: `reward`, layer: `top`, make: j };
export { M as block, j as rewardReveal };
