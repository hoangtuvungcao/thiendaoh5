// Thiên Kiếp Lục — src/game/plugins/bagRules.js
export const BAG_MAX = 240;
export const BAG_STEP = 8;
export function bagExpansionCost(extra = 0) {
  const tier = Math.round(Math.max(0, extra) / BAG_STEP);
  return tier < 5 ? 100 * 2 ** tier : 2e3;
}
export function bagSlots(data, vipSlots = 0) {
  return Math.min(BAG_MAX, 64 + Math.min(176, Math.max(0, data.bagExtra ?? 0)) + Math.max(0, vipSlots));
}
