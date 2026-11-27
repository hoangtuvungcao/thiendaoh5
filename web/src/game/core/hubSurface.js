// Thiên Kiếp Lục — src/game/core/hubSurface.js
import { s as e } from "./settings.js";
import { G as t, Q as n } from "../ui/canvasFlexLayoutNode.js";
import { a as r, i, n as a, o, r as s, s as c, t as l } from "./hudSurface.js";
var u = () => e.hubMist, d = (e2) => u() ? `${e2}:m` : e2, f = (({ inset: e2, ...t2 }) => t2)(t.hud), p = () => u() ? i : f, m = `#172a64`, h = () => u() ? c : { color: m }, g = () => u() ? r : n.ink700, _ = () => u() ? s : n.gold700, v = () => u() ? o : n.success, y = () => u() ? a : n.danger, b = () => u() ? l : n.navy700;
export { u as a, v as c, _ as i, h as l, y as n, d as o, p as r, g as s, b as t };
