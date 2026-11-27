// Thiên Kiếp Lục — src/game/ui/pct.js
import { S as e, f as t } from "../core/i18nTranslator.js";
var n = (e2) => t(Math.round(e2 * 100)), r = (e2) => t(Math.round(e2 * 1e3) / 10), i = (e2) => {
  let n2 = Math.round(e2 * 1e3) / 10;
  return n2 === 0 ? t(0) : `${n2 < 0 ? `−` : `+`}${t(Math.abs(n2))}`;
}, a = /* @__PURE__ */ new Map(), o = (t2) => {
  let n2 = a.get(e.locale);
  return n2 || a.set(e.locale, n2 = new Intl.NumberFormat(e.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })), `${n2.format(t2 * 100)}%`;
}, s = (e2) => `${e2 < 0 ? `−` : `+`}${o(Math.abs(e2))}`;
export { s as a, i, r as n, o as r, n as t };
