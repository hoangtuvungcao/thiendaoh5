// Thiên Kiếp Lục — src/game/hud/MinimapNpcMarkersHud.js
import { V as e, at as t } from "../core/client.js";
import { Ia as n, t as r } from "../data/maps.js";
import { t as i } from "../core/gameSessionStore.js";
import { a } from "../core/indexClient.js";
import { Qa as o } from "../network/net.js";
var s = t(() => n(a.sec)), c = { key: ``, map: /* @__PURE__ */ new Map() }, l = t(() => {
  e(s);
  let t2 = (r[i.mapId]?.npcs ?? []).map((e2) => [e2.id, o(e2.id)]), n2 = t2.map(([e2, t3]) => `${e2}:${t3}`).join(`|`);
  return n2 !== c.key && (c = { key: n2, map: new Map(t2) }), c.map;
}), u = (t2) => e(l).get(t2) ?? o(t2);
export { u as t };
