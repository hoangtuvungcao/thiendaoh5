// Thiên Kiếp Lục — src/game/core/revive.js
import { vt as e } from "../data/activityDrops.js";
var t = `revive`, n = (e2) => Math.min(30, 5 * (Math.max(0, e2) + 1)), r = (e2, t2) => e2 < 3 && t2.khoa >= n(e2) ? `khoa` : `ngoc`, i = (n2, r2) => e(n2, t, r2);
export { i, n, r, t };
