// Thiên Kiếp Lục — src/game/core/divine.js
import { Op as e } from "../data/maps.js";
import { Wt as t } from "../data/companion.v2.js";
import { _ as n, d as r } from "./i18nTranslator.js";
import "../data/shared.js";
function i(i2, a) {
  let o = Math.max(0, Math.min(4, a - 1));
  switch (i2) {
    case `lietDiem`:
      return n(`ui.companion.god.perk.lietDiem`, { hit: r(e.lietDiem.hit[o]), r: e.lietDiem.range, pct: r(e.lietDiem.splash[o] * 100) });
    case `hanBang`:
      return n(`ui.companion.god.perk.hanBang`, { s: r(e.hanBang.rootMs[o] / 1e3), cd: e.hanBang.gapMs / 1e3 });
    case `hoChu`:
      return n(`ui.companion.god.perk.hoChu`, { pct: r(Math.round((t(`hoChu`, 3).shieldPct + e.hoChu.shield[o]) * 1e4) / 100) });
    case `hapHuyet`:
      return n(`ui.companion.god.perk.hapHuyet`, { hit: r(e.hapHuyet.hit[o]), cd: e.hapHuyet.gapMs / 1e3 });
  }
}
export { i as t };
