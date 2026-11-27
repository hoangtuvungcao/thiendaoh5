// Thiên Kiếp Lục — src/game/core/windows.kd.js
export {
  a,
  s as c,
  u as d,
  d as f,
  i,
  c as l,
  p as m,
  n,
  f as p,
  r,
  o as s,
  t,
  l as u
} from "./windowManagerStore.js";
import { f as ui, d as openWindow } from "./windowManagerStore.js";
export function o() {
  ui.inventoryOverflow = true;
  openWindow("inventory", true);
}
