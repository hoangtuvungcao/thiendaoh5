// Thiên Kiếp Lục — src/game/windows/GamotaLink.js
import { U as e } from "../core/client.js";
import { _ as t, v as n } from "../core/i18nTranslator.js";
import { a as r } from "../screens/LoginAndServerGateScreen.js";
import { b as i, x as a, r as gamotaConfig } from "../screens/gamota.js";
import { d as o, f as s } from "../core/windowManagerStore.js";
import "../data/shared.js";
import { uo as c } from "../network/net.js";
import { r as l, tt as u } from "../ui/canvasFlexLayoutNode.js";
import { I as d } from "../ui/layout.js";
import { t as f } from "../ui/canvasButtonsAndInputs.js";
import "../ui/window.js";
import { gi as p } from "../data/itemsAndEquipmentCatalog.js";
import { a as m, i as h } from "../data/reward.js";
import { t as g } from "../ui/modal.js";
function _(_2) {
  let v2 = n.short, gift = gamotaConfig.linkGift === true, y = () => o(`gamotaLink`, false), b = new g(_2, { title: t(gift ? `ui.gamota.linkTitle` : `ui.settings.gamotaLink`), icon: `linked-rings`, medal: true, onClose: y, size: (e2, t2) => ({ w: Math.min(420, e2), maxH: t2 * 0.86 }), pad: v2 ? [8, 14] : [14, 18], footPad: v2 ? [6, 12, 8, 12] : [10, 14, 14, 14] }), x = b.root, S = b.body.content;
  S.lay.gap = v2 ? 8 : 12;
  let C = () => !r.account.startsWith(`gm_`), bodyKey = () => gift ? C() ? `ui.gamota.nudgeBody` : `ui.gamota.linkBody` : `ui.settings.gamotaLinkSub`, w = S.add(new p(x, {}, { px: x.fs(`sm`), weight: 500, color: u.body }, t(bodyKey()), 1.45));
  if (gift) {
    let T = S.add(new l(x, { dir: `row`, justify: `center`, pad: [4, 0] })).add(new h(x, {}, { khoa: 100 }, v2 ? 44 : 60));
    m(T.cells);
  }
  let E = false;
  b.foot.lay.justify = `center`;
  let D = b.foot.add(new f(x, { grow: 1 }, { size: v2 ? `md` : `lg`, variant: `gold`, icon: `linked-rings`, text: t(gift ? `ui.gamota.linkGo` : `ui.settings.gamotaLink`) }, () => {
    E || (E = true, D.set({ busy: true }), (!gift || C() ? i() : a()).finally(() => {
      E = false, D.set({ busy: false });
    }));
  })), O = () => {
    w.wrapTo((b.panel.lay.w ?? 420) - 2 - (v2 ? 28 : 36)), x.dirty();
  };
  O(), _2.scale.on(`resize`, O);
  let k = [d(() => {
    let n2 = t(gift ? `ui.gamota.linkTitle` : `ui.settings.gamotaLink`), r2 = t(bodyKey()), i2 = t(gift ? `ui.gamota.linkGo` : `ui.settings.gamotaLink`);
    e(() => {
      b.setTitle(n2), w.text = r2, D.set({ text: i2 }), O();
    });
  }), d(() => {
    let t2 = !!s.windows.gamotaLink, n2 = c(`gamotaLink`);
    e(() => {
      t2 && !n2 && y(), b.show(t2 && n2), t2 && n2 && O();
    });
  })];
  return { root: x, destroy: () => {
    _2.scale.off(`resize`, O), k.forEach((e2) => e2()), b.destroy();
  } };
}
var v = { id: `gamotaLink`, layer: `top`, make: _ };
export { v as block };
