// Thiên Kiếp Lục — src/game/data/money.js
import { _ as e, d as t } from "../core/i18nTranslator.js";
import { nt as n, rt as r } from "../hud/BossDamageRankingHud.js";
var i = { linhThach: `gems`, ngoc: `tien-ngoc`, khoa: `ngoc-khoa`, phieu: `kim-phieu`, ltThuong: `linh-thach-thuong` }, a = { sm: 14, md: 18, lg: 24 }, o = (e2, n2 = false) => n2 ? r(e2) : t(e2), s = (t2, n2) => n2 ?? e(`ui.money.${t2}`), c = (e2) => Math.abs(e2) >= 1e6 ? n(e2) : t(e2), l = (...t2) => {
  let n2 = t2.find(([, e2, t3]) => e2 < t3);
  return n2 ? e(`ui.kit.lackN`, { n: c(n2[2] - n2[1]), item: n2[0] }) : ``;
};
export { c as a, l as i, a as n, o, s as r, i as t };
