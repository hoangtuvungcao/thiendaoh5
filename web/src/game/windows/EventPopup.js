// Thiên Kiếp Lục — src/game/windows/EventPopup.js
import { U as e } from "../core/client.js";
import { _ as t } from "../core/i18nTranslator.js";
import { di as n, fi as r, hi as i, li as a, pa as o, pi as s, ui as c } from "../network/net.js";
import { I as l } from "../ui/layout.js";
import { t as u } from "../core/notice.js";
function d(d2) {
  let f2 = u(d2, { list: () => c.all ? s() : null, value: () => c.pick, onPick: (e2) => {
    c.pick = e2;
  }, ondeal: n, go: (e2) => e2?.go ? { text: t(`ui.notice.go`), run: () => r(e2.go, e2.fest ? o(e2.fest) : e2.event) } : null, onClose: a }), p, m = () => {
    clearTimeout(p), p = i(m);
  }, h = [l(m), l(() => {
    let t2 = c.all ? s() : null, n2 = c.board;
    t2?.[0] && !t2.some((e2) => e2.id === c.pick) && e(() => {
      c.pick = t2[0].id;
    }), c.pick, e(() => f2.sync(n2));
  })];
  return { root: f2.root, destroy: () => {
    clearTimeout(p), h.forEach((e2) => e2()), f2.destroy();
  } };
}
var f = { id: `eventPopup`, layer: `top`, make: d };
export { f as block };
