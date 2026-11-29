// Optional ambient recordings are not installed for every public biome.
// The build inventories real files; unbundled source retains the shipped village.
const available = new Set(typeof __TKL_AMBIENT_AUDIO__ !== 'undefined'
  ? __TKL_AMBIENT_AUDIO__ : ['village']);

export function hasBundledAmbientAudio(key) {
  return available.has(key);
}
