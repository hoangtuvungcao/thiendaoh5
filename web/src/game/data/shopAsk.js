// Thiên Kiếp Lục — src/game/data/shopAsk.js
import { Qs as e } from "./maps.js";
import { l as t } from "./liveops.js";
import { _ as n, d as r } from "../core/i18nTranslator.js";
import { t as i } from "./vietnameseDisplayNames.js";
import "./shared.js";
import { o as a, qo as o } from "../network/net.js";
import { Q as s, tt as c } from "../ui/canvasFlexLayoutNode.js";
import { c as l, s as u } from "../ui/pop.js";
import { F as d, k as f } from "../ui/window.js";
import { A as p, D as m, E as h, H as g, I as _, M as v, O as y, R as b, S as x, V as S, _ as C, a as w, h as T, ii as E, j as D, m as O, s as k, u as A, x as j, z as M } from "./itemsAndEquipmentCatalog.js";
import { s as N } from "../shared/liveops.js";
function P(a2, o2, v2, w2, D2, P2 = 1) {
  let F2 = y(v2, w2), I2 = _(v2), L = I2?.qty === 1, R = m(v2), z = h(v2, w2), B = d(a2, o2, { title: v2.kin ? `${x(v2)} · ${n(`ui.treasure.days`, { n: O(v2) })}` : g(v2), icon: L ? void 0 : j(v2), item: L ? I2.id : void 0, price: p(v2), cur: F2, have: k(F2), qty: Math.min(z, Math.max(1, P2)), max: z, confirmLabel: n(`ui.treasure.buy`), lackLabel: n(F2 === `khoa` ? `ui.win.welfare` : `ui.liveops.topup`), onlack: () => {
    l(), C(F2);
  }, onconfirm: (e2) => {
    u(B), D2.buy(v2, e2, F2);
  }, body: (a3, o3, l2, u2) => {
    if (I2) {
      e[I2.id]?.desc && a3.add(f(o3, u2, i.itemDesc(I2.id), c.body));
      for (let e2 of E(I2.id)?.uses ?? []) a3.add(f(o3, u2, e2, c.title));
    }
    if (L || a3.add(new N(o3, {}, T(v2), 30, () => u2, { bound: !R && (F2 !== `ngoc` || !!v2.gv), times: l2 })), v2.ramp) {
      let e2 = S(v2);
      e2 && e2.step + 1 < t.length && a3.add(f(o3, u2, n(`ui.treasure.rampNext`, { left: b(v2), mult: r(t[e2.step + 1]) }), c.warn));
    }
    let d2 = A(v2);
    d2 && a3.add(f(o3, u2, d2, c.body)), v2.passLv && a3.add(f(o3, u2, n(`ui.treasure.passLv`, { n: v2.passLv }), c.body)), v2.event && a3.add(f(o3, u2, i.event(v2.event), s.blue500)), v2.stock && a3.add(f(o3, u2, n(`ui.treasure.shared`, { left: M(v2), total: v2.stock.n }), c.warn)), a3.add(f(o3, u2, R ? n(`ui.topup.itemPackGet`, { n: (I2?.qty ?? 0) * l2, item: i.item(I2?.id ?? ``) }) : v2.gv ? n(`ui.treasure.noteBound`) : n(F2 === `ngoc` ? `ui.treasure.noteNgoc` : F2 === `phieu` ? `ui.treasure.notePhieu` : `ui.treasure.noteKhoa`))), w2 === `khoa` && F2 !== `khoa` && a3.add(f(o3, u2, n(`ui.treasure.payForced`, { want: n(`ui.money.${w2}`), cur: n(`ui.money.${F2}`) }), c.down));
  } });
  return B;
}
var F = new w();
function I(e2, t2, n2, r2 = 0) {
  let i2 = v(n2);
  return i2 ? (o.shop.loaded || a(`shopInfo`, {}), P(e2, t2, i2, D(i2), F, Math.ceil(Math.max(1, r2) / (_(i2)?.qty ?? 1))), true) : false;
}
export { I as n, P as t };
