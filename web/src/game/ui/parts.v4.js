// Thiên Kiếp Lục — src/game/ui/parts.v4.js
import { U as e } from "../core/client.js";
import "../core/i18nTranslator.js";
import "../engine/tex.js";
import { Q as t } from "./canvasFlexLayoutNode.js";
import "./parts.js";
import { I as n } from "./layout.js";
import "./pop.js";
import "./canvasButtonsAndInputs.js";
import "../data/itemsAndEquipmentCatalog.js";
import "./prettyText.js";
var r = { halo: t.navy900, stroke: 3.5, shadowY: 2 };
function i(t2, r2) {
  let i2 = t2();
  return r2(i2), n(() => {
    let n2 = t2();
    n2 !== i2 && (i2 = n2, e(() => r2(n2)));
  });
}
t.gold200, t.gold400, t.gold500, t.jade400, t.jade700;
var a = (e2, n2 = 700, i2 = false) => ({ px: e2, weight: n2, color: i2 ? t.gold200 : `#ffffff`, ...r });
export { i as n, a as r, r as t };
