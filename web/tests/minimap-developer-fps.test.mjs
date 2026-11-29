import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const minimap = source('windows/Minimap.js');
const hooks = source('plugins/customHooks.js');

function developerGate(environment) {
  const context = { environment };
  vm.runInNewContext(`${hooks.replace('import.meta.env', 'environment').replace(/^export /gm, '')}\nglobalThis.enabled = developerToolsEnabled;`, context);
  return context.enabled;
}

function connectionUpdates(environment) {
  const callbacks = [], networkPing = { text: '— ms' }, We = { text: '' };
  let fps = 60, reads = 0, redraws = 0;
  const context = {
    developerToolsEnabled: developerGate(environment),
    m: { get fps() { reads++; return fps; } },
    We, d2: { dirty() { redraws++; } }, pingConnection: {},
    startPing(update) { callbacks.push(update); return networkPing; },
    j(update) { callbacks.push(update); },
  };
  // Run the two production update paths without mounting unrelated canvas UI.
  const start = minimap.indexOf('  const networkPing = startPing(');
  const end = minimap.indexOf('}, pingConnection);', start);
  assert.ok(start >= 0 && end > start, 'native ping subscription is present');
  const reactive = minimap.match(/j\(\(\) => \{\n    We\.text = [^\n]+\n  \}\)/g);
  assert.equal(reactive?.length, 1, 'one reactive connection label updater');
  vm.runInNewContext(`${minimap.slice(start, end + '}, pingConnection);'.length)}\n${reactive[0]};`, context);
  assert.equal(callbacks.length, 2, 'ping callback and reactive updater are both exercised');
  return {
    callbacks, networkPing, We,
    setFps(value) { fps = value; },
    get reads() { return reads; },
    get redraws() { return redraws; },
  };
}

test('player minimap keeps live ping without displaying or subscribing to developer FPS', () => {
  assert.match(minimap, /import \{ developerToolsEnabled \} from "\.\.\/plugins\/customHooks\.js";/);
  for (const environment of [
    {},
    { DEV: true },
    { DEV: false, VITE_IN_GAME_ADMIN_TOOLS: 'true' },
    { DEV: true, VITE_IN_GAME_ADMIN_TOOLS: 'false' },
  ]) {
    const view = connectionUpdates(environment);
    for (const ping of ['— ms', '28 ms', '>3000 ms', '— ms']) {
      view.networkPing.text = ping;
      for (const update of view.callbacks) {
        update();
        assert.equal(view.We.text, ping, 'both update paths show the complete current ping');
        assert.doesNotMatch(view.We.text, /FPS/);
      }
    }
    assert.equal(view.reads, 0, 'normal player UI never reads reactive FPS');
    assert.equal(view.redraws, 8, 'network changes still request a HUD redraw');
  }
});

test('explicit development opt-in retains FPS and live ping in both minimap updates', () => {
  const view = connectionUpdates({ DEV: true, VITE_IN_GAME_ADMIN_TOOLS: 'true' });
  for (const [fps, ping] of [[60, '18 ms'], [42, '>3000 ms']]) {
    view.setFps(fps);
    view.networkPing.text = ping;
    for (const update of view.callbacks) {
      update();
      assert.equal(view.We.text, `${fps} FPS  ${ping}`);
    }
  }
  assert.equal(view.reads, 4);
  assert.equal(view.redraws, 4);
});
