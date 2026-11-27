// Thiên Kiếp Lục — src/game/hud/lines.kd.js
import "../core/client.kd.js";
import "../ui/lines.kd.js";
import { l as e } from "../core/session.js";
import { a as t, r as n } from "../core/store.kd.js";
var r = e(() => ({ line: 0, list: null, cross: null })), i = (e2) => {
  r.line = e2.line, e2.list && (r.list = e2.list, r.cross = e2.cross ?? null);
}, a = `tkl_line`, o = (e2, n2) => {
  n2 && t(a, { map: e2, line: n2, at: Date.now() });
};
function s(e2) {
  let t2 = n(a, {});
  return t2.map === e2 && t2.line && Date.now() - (t2.at ?? 0) < 18e5 ? t2.line : 0;
}
export { i, o as n, s as r, r as t };
