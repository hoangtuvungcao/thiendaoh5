// Public indexes include optimizations that are absent from some installations.
// A half-size spritesheet needs its own frame geometry; serving the full image
// under its filename corrupts animations. Atlases also require matching JSON.
export function constrainArtVariants(small, atlas, large, inventory) {
  const available = new Set(inventory);
  const pair = (key, suffix) => available.has(`${key}.${suffix}.webp`)
    && available.has(`${key}.${suffix}.json`);
  for (const key of atlas) if (!pair(key, 'a')) atlas.delete(key);
  for (const key of small) {
    if (!available.has(`${key}.s.webp`) || (atlas.has(key) && !pair(key, 'as'))) small.delete(key);
  }
  for (const key of large) if (!available.has(`${key}.big.webp`)) large.delete(key);
}

export function constrainBundledArtVariants(small, atlas, large) {
  if (typeof __TKL_ASSET_VARIANTS__ !== 'undefined') {
    constrainArtVariants(small, atlas, large, __TKL_ASSET_VARIANTS__);
  }
}

// Motion JSON adds head tracking to an otherwise complete character sheet.
// Existing loaders already use their ordinary sprite placement when absent.
export function constrainHeadMotion(heads, inventory) {
  const available = new Set(inventory);
  for (const key of heads) if (!available.has(key)) heads.delete(key);
}

export function constrainBundledHeadMotion(heads) {
  if (typeof __TKL_HEAD_MOTION__ !== 'undefined') {
    constrainHeadMotion(heads, __TKL_HEAD_MOTION__);
  }
}
