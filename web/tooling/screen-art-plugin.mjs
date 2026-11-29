import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loginSects, resolveScreenArtKey, selectScreenArt } from '../src/game/shared/screenArt.js';

export function screenArtInventory(root) {
  return readdirSync(join(root, 'assets/art'))
    .filter((name) => /^(?:load-|out-|login(?:[.-]|$)).*\.webp$/.test(name))
    .map((name) => `art/${name.slice(0, -5)}`).sort();
}

export function assetVariantInventory(root) {
  const keys = [];
  const visit = (relative) => {
    for (const entry of readdirSync(join(root, 'assets', relative), { withFileTypes: true })) {
      const path = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isDirectory()) visit(path);
      else if (/\.(?:s|as?|big)\.(?:webp|json)$/.test(entry.name)) keys.push(path);
    }
  };
  visit('');
  return keys.sort();
}

export function headMotionInventory(root) {
  return readdirSync(join(root, 'assets/head'))
    .filter((name) => /^[\w-]+\.json$/.test(name))
    .map((name) => name.slice(0, -5)).sort();
}

export function ambientAudioInventory(root) {
  return readdirSync(join(root, 'assets/amb'), { withFileTypes: true })
    .filter((entry) => entry.isFile() && /^[\w-]+\.mp3$/.test(entry.name))
    .map((entry) => entry.name.slice(0, -4)).sort();
}

export function screenArtBootstrap(keys) {
  return `window.__loginSects=${JSON.stringify(loginSects)};window.__screenArt=(function(){const available=new Set(${JSON.stringify(keys)});const resolveScreenArtKey=${resolveScreenArtKey.toString()};const selectScreenArt=${selectScreenArt.toString()};return function(base,w,h,lite){return selectScreenArt(base,w,h,lite,available);};})();`;
}

export function screenArtPlugin(keys) {
  return {
    name: 'tkl-screen-art-inventory',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace('<!--tkl-screen-art-bootstrap-->', `<script>${screenArtBootstrap(keys)}</script>`);
      }
    }
  };
}
