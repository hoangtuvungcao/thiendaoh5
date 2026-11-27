// A retry of the same confirmation keeps its ID; a new confirmation gets one.
export function purchaseRequestId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `shop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

export function shopEntryAvailable(shop, id) {
  return typeof id === "string" && Array.isArray(shop?.availableIds)
    && shop.availableIds.includes(id);
}

export function shopAvailabilityMessage(shop) {
  if (!Array.isArray(shop?.availableIds) || !Number.isSafeInteger(shop.unavailableCount)
    || shop.unavailableCount <= 0) return "";
  return `Hiện mở bán ${shop.availableIds.length} mặt hàng. ${shop.unavailableCount} gói khác đang tạm khóa do chưa đủ quy tắc quyền lợi; các gói này chưa thể mua.`;
}
