// The asset inventory is injected from the files present at build time. Some
// legacy art indexes list desktop or .s variants absent from this installation.
export const loginSects = ['bangTam', 'batCuc', 'biNgan', 'hacGiao', 'miAnh', 'minhDuc', 'nguThi', 'thaiAm', 'thaiHu', 'thanhTruc', 'thienCo', 'tinhLien', 'tuLa', 'uMinh', 'vanCo', 'viemHoang'];

export function resolveScreenArtKey(key, available) {
  if (!/^art\/(?:load-|out-|login(?:$|[.-]))/.test(key)) return key;
  if (available.has(key)) return key;
  const full = key.replace(/\.s$/, '');
  const base = full.replace(/-(?:m|land)$/, '');
  return [full, base, `${base}-land`, `${base}-m`, 'art/login', 'art/login-m']
    .find((candidate) => available.has(candidate)) || '';
}

export function selectScreenArt(base, w, h, lite, available) {
  const tall = w < h;
  const ratio = w / Math.max(1, h);
  const preferred = tall ? `${base}-m` : ratio >= 1.95 || h <= 500 ? `${base}-land` : base;
  const key = resolveScreenArtKey(preferred, available);
  const responsive = /-(?:land|m)$/.test(key);
  const focus = key.includes('art/load-') ? responsive ? [.5, .5] : [tall && w <= 760 ? .64 : .42, .5] : [.5, .3];
  if (/^art\/load-.+-m$/.test(key) && ratio < .75) {
    const visible = ratio / .75;
    focus[0] = Math.max(0, Math.min(1, .5 + (.46 - .5) / (1 - visible)));
  }
  const resource = lite && available.has(`${key}.s`) ? `${key}.s` : key;
  return { key, focus, still: responsive, url: resource ? `/assets/${resource}.webp` : '' };
}

let bundledScreenArt;
export function resolveBundledScreenArt(key) {
  if (!/^art\/(?:load-|out-|login(?:$|[.-]))/.test(key)) return key;
  bundledScreenArt ||= new Set(typeof __TKL_SCREEN_ART__ === 'undefined' ? [] : __TKL_SCREEN_ART__);
  return resolveScreenArtKey(key, bundledScreenArt);
}
