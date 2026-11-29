// Canvas layout coordinates vary with pixel density and the saved UI scale.
// Reserve the visible space as well as the hit area in CSS pixels.
export function touchUnits(root, cssPixels, density, current = 0) {
  return Math.max(current, cssPixels * density / root.k);
}

export function touchFont(cssPixels, density, current = 0) {
  return Math.max(current, cssPixels * density);
}

const fontFloors = { micro: 10, microSm: 10, xs: 12, sm: 13, md: 14, lg: 15, xl: 16, x2: 18, x3: 22 };

export function touchRoleFont(role, density, current = 0) {
  return touchFont(fontFloors[role] ?? 14, density, current);
}
