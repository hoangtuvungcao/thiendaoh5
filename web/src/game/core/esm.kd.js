// Thiên Kiếp Lục — src/game/core/esm.kd.js
const __vite__mapDeps = () => [];
import { r as e } from "./dist.kd.js";
import { t } from "./preloadHelper.kd.js";
var n = e(`App`, { web: () => t(() => import("../shared/web.kd.js").then((e2) => new e2.AppWeb()), []) });
export { n as t };
