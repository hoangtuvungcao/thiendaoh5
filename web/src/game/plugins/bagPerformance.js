// Thiên Kiếp Lục — src/game/plugins/bagPerformance.js
function equal(a, b) {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && equal(a[key], b[key]));
}
export function reuseInventory(previous, incoming) {
  if (!Array.isArray(previous) || !Array.isArray(incoming)) return incoming;
  const byUid = new Map(previous.filter((item) => item?.uid).map((item) => [item.uid, item]));
  let unchanged = previous.length === incoming.length;
  const next = incoming.map((item, index) => {
    const old = item?.uid ? byUid.get(item.uid) : void 0;
    const value = old && equal(old, item) ? old : item;
    unchanged &&= value === previous[index];
    return value;
  });
  return unchanged ? previous : next;
}
export function updateItemCountOnly(view, item, format) {
  const key = JSON.stringify([item && Object.fromEntries(Object.entries(item).filter(([key2]) => key2 !== "qty")), !!view.o.still, !!view.o.worn, view.o.emptyLock]);
  const same = view.bagVisualKey === key;
  view.bagVisualKey = key;
  if (!same) return false;
  view.it = item;
  const count = !view.o.still && item?.qty > 1 ? format(item.qty) : "";
  if (view.st.count !== count) {
    view.count = count;
    if (view.hover) view.unhover();
  }
  return true;
}
