// Thiên Kiếp Lục — src/game/windows/GamotaNudge.js
import { $ as e, U as t } from "../core/client.js";
import { t as n } from "../data/maps.js";
import { _ as r, v as i } from "../core/i18nTranslator.js";
import { r as a, s as o, t as s } from "../core/gameSessionStore.js";
import { i as c, n as l } from "../core/store.js";
import { a as u } from "../screens/LoginAndServerGateScreen.js";
import { T as d, b as f, c as p, l as m, r as h, w as g } from "../screens/gamota.js";
import { f as _ } from "../core/windowManagerStore.js";
import { a as v } from "../data/shared.js";
import { Rt as y, Xa as b, ci as x } from "../network/net.js";
import { tt as S } from "../ui/canvasFlexLayoutNode.js";
import { I as C } from "../ui/layout.js";
import { t as w } from "../ui/canvasButtonsAndInputs.js";
import { gi as T } from "../data/itemsAndEquipmentCatalog.js";
import { t as E } from "../ui/modal.js";
var D = e({ open: false }), O = false;
o(() => {
  D.open = false, O = false;
});
function k(e2) {
  if (D.open || O || h.linkGift !== true || !u.on || !a.quests || !g({ here: h.cfg && p(), account: u.account, linked: m(), seen: l(d(u.account)) === `1` }) || x() || _.dialog || _.npc || Object.values(_.windows).some(Boolean) || v(a) < 3 || y()) return;
  let t2 = n[s.mapId];
  if (!(!t2 || t2.vault || t2.war || t2.instanced)) {
    if (b()) return setTimeout(e2, 600);
    D.open = true;
  }
}
function A() {
  O = true, D.open = false;
}
function j() {
  c(d(u.account), `1`), A();
}
function M() {
  j(), f();
}
function N(e2) {
  let n2 = i.short, a2 = new E(e2, { title: r(`ui.gamota.nudgeTitle`), icon: `linked-rings`, onClose: A, size: (e3, t2) => ({ w: Math.min(420, e3), maxH: t2 * 0.86 }), pad: n2 ? [8, 14] : [14, 18], footPad: n2 ? [6, 12, 8, 12] : [10, 14, 14, 14] }), o2 = a2.root, s2 = a2.body.content.add(new T(o2, {}, { px: o2.fs(`sm`), weight: 500, color: S.body }, r(`ui.gamota.nudgeBody`), 1.45)), c2 = a2.foot.add(new w(o2, {}, { size: i.ctl, variant: `line`, text: r(`ui.gamota.later`) }, j)), l2 = a2.foot.add(new w(o2, {}, { size: i.ctl, variant: `gold`, text: r(`ui.settings.gamotaLink`) }, M)), u2 = () => {
    s2.wrapTo((a2.panel.lay.w ?? 420) - 2 - (n2 ? 28 : 36)), o2.dirty();
  };
  u2(), e2.scale.on(`resize`, u2);
  let d2, f2 = () => {
    clearTimeout(d2), d2 = k(f2);
  }, p2 = [C(f2), C(() => {
    let e3 = r(`ui.gamota.nudgeTitle`), n3 = r(`ui.gamota.nudgeBody`), i2 = r(`ui.gamota.later`), o3 = r(`ui.settings.gamotaLink`);
    t(() => {
      a2.setTitle(e3), s2.text = n3, c2.set({ text: i2 }), l2.set({ text: o3 }), u2();
    });
  }), C(() => {
    let e3 = D.open;
    t(() => {
      a2.show(e3), e3 && u2();
    });
  })];
  return { root: o2, destroy: () => {
    clearTimeout(d2), e2.scale.off(`resize`, u2), p2.forEach((e3) => e3()), a2.destroy();
  } };
}
var P = { id: `gamotaNudge`, layer: `top`, make: N };
export { P as block };
