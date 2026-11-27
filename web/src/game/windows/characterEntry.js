// Thiên Kiếp Lục — src/game/windows/characterEntry.js
import { win as modernWin } from "./Character.kd.js";
import { mountModern } from "../ui/modernWindowHost.js";
export { modernWin };
export const win = { ...modernWin, open: () => false, mountModern };
