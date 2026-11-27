// Thiên Kiếp Lục — src/game/windows/LiveopsBar.js
import { U as e } from "../core/client.js";
import { S as t, _ as n, v as r } from "../core/i18nTranslator.js";
import { d as i, f as a } from "../core/windowManagerStore.js";
import { an as o, in as s, on as c, rn as l, sn as u, un as d, xn as f } from "../network/net.js";
import { r as p } from "../ui/canvasFlexLayoutNode.js";
import { I as m, M as h, _ as g, w as _ } from "../ui/layout.js";
import { r as v, t as y } from "../core/gem.js";
var b = () => parseFloat(document.documentElement.style.getPropertyValue(`--hud-world-h`)) || (r.dev === `tablet` ? 122 : 106);
function x(x2) {
  let S2 = f(), C = r.narrow, w = r.mid && !C, T = b(), E = new h(x2, { depth: 24, place: (e2, t2, n2) => [e2 - g().edgeR - n2, w ? 244 + T + (r.dev === `tablet` ? 22 : 14) : 244], lay: { dir: `col`, gap: 6, align: `end`, pad: [4, 2, 8, 2] } }), D = /* @__PURE__ */ new Map(), O = [];
  function k() {
    for (let e3 of O) e3();
    if (O = [], D.clear(), E.top.clear(), C) return;
    let e2 = s().live, t2 = c(), a2 = ([t3, r2, a3, o3], s2 = E.top) => {
      let c2 = () => l(a3, o3), u2 = s2.add(new y(E, e2, r2).on(() => i(t3), () => [``, c2()]).caption(n(`ui.menu.caption.${t3}`), { width: e2 + (w ? 20 : 14) }));
      return D.set(t3, u2), O.push(v(t3, u2, () => E.layout())), u2;
    }, o2 = t2.filter(([e3]) => u().has(e3)), d2 = r.dev === `desktop` ? Math.ceil(o2.length / 2) : o2.length;
    for (let e3 = 0; e3 < o2.length; e3 += d2) {
      let t3 = E.top.add(new p(E, { dir: `row`, align: `start`, gap: w ? 20 : 14 }));
      for (let n2 of o2.slice(e3, e3 + d2)) a2(n2, t3);
    }
  }
  let A = ``, j = [m(() => {
    let n2 = `${c().map((e2) => e2[0]).join()}|${s().live}|${t.locale}|${d.deskOpen}`;
    n2 !== A && (A = n2, e(() => {
      k(), M();
    }));
  }), m(() => M())];
  function M() {
    for (let [e2] of c()) {
      let t2 = o(e2), n2 = !!a.windows[e2], r2 = D.get(e2);
      r2 && (r2.state = { selected: n2 }, r2.count = t2);
    }
  }
  return { root: E, hideIn: [`story`, `decor`, `covered`], tick: () => {
    if (_(`ops`, C ? null : E.area()), !w) return;
    let e2 = b();
    e2 !== T && (T = e2, E.dirty()), _(`live`, E.area());
  }, destroy: () => {
    _(`live`, null), _(`ops`, null);
    for (let e2 of j) e2();
    S2();
    for (let e2 of O) e2();
    E.destroy();
  } };
}
var S = { id: `live`, make: x, mist: true };
export { S as block, x as liveopsBar };
