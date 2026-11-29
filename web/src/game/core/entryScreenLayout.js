// Entry scenes use canvas backing pixels for text and scaled layout units for
// boxes. Express touch controls in CSS pixels so DPR/UI scaling cannot shrink
// the login, language and character creation actions below finger size.
export function entryTouchUnits(cssPixels, layoutScale, pixelRatio = 1, current = 0) {
  return Math.max(current, cssPixels * pixelRatio / Math.max(0.01, layoutScale));
}

export function entryTouchFont(cssPixels, pixelRatio = 1, current = 0) {
  return Math.max(current, cssPixels * pixelRatio);
}

export function fitEntryMenu({ width, height, anchor, menuWidth, contentHeight, safe = {}, gap = 8 }) {
  const left = (safe.l ?? 0) + gap;
  const top = (safe.t ?? 0) + gap;
  const availableWidth = Math.max(1, width - left - (safe.r ?? 0) - gap);
  const availableHeight = Math.max(1, height - top - (safe.b ?? 0) - gap);
  const w = Math.min(menuWidth, availableWidth);
  const h = Math.min(contentHeight, availableHeight);
  return {
    x: Math.max(left, Math.min(anchor.x + anchor.w - w, width - (safe.r ?? 0) - gap - w)),
    y: Math.max(top, Math.min(anchor.y + anchor.h + gap, height - (safe.b ?? 0) - gap - h)),
    w, h,
  };
}
