import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import test from 'node:test';
import { WorldAmbience, ambienceProfile, createLiquidMarkers, sceneryWind } from '../src/game/engine/worldAmbience.js';

class Graphics {
  constructor() { this.commands = []; this.visible = true; this.destroyed = false; }
  clear() { this.commands = []; return this; }
  setDepth(depth) { this.depth = depth; return this; }
  setVisible(visible) { this.visible = visible; return this; }
  setAlpha(alpha) { this.alpha = alpha; return this; }
  destroy() { this.destroyed = true; }
}
for (const method of ['fillStyle', 'lineStyle', 'fillEllipse', 'strokeEllipse', 'lineBetween', 'fillTriangle', 'fillCircle']) {
  Graphics.prototype[method] = function(...args) { this.commands.push([method, ...args]); return this; };
}

function prop(key, x = 100, y = 150, rotation = 0) {
  return {
    texture: { key: `prop/${key}` }, x, y, rotation, depth: y,
    active: true, visible: true, alpha: 1, blendMode: 0,
    getBounds() { return { x: x - 32, y: y - 90, width: 64, height: 96, right: x + 32, bottom: y + 6 }; },
  };
}

function fixture({ props = [], layout = { w: 0, h: 0, tiles: [] }, kit = {}, settings = {} } = {}) {
  const made = [];
  const scene = {
    events: new EventEmitter(),
    add: { graphics() { const graphics = new Graphics(); made.push(graphics); return graphics; } },
    cameras: { main: { zoom: 1, worldView: { x: 0, y: 0, width: 400, height: 300 } } },
    scale: { width: 400, height: 300 },
  };
  const ambience = new WorldAmbience(scene, { props, layout, kit, settings: () => settings });
  return { scene, ambience, made, settings, tick: at => scene.events.emit('update', at, 16) };
}

test('wind only targets flexible scenery, leaving architecture, ice and dead wood fixed', () => {
  for (const key of ['tree1', 'bamboo', 'blossom', 'fernSmall', 'bannerRed', 'reedClump']) assert.ok(ambienceProfile(key)?.wind, key);
  for (const key of ['house1', 'cottage', 'smThaiHuHall', 'cliff', 'deadtree', 'iceSpire', 'rampartHBanner', 'waterwheel', 'craneStatue', 'cloudBank']) assert.equal(ambienceProfile(key), null, key);
  for (const key of ['waterfall', 'fountain', 'campfire', 'jadeBrazier', 'incense', 'twinLantern']) {
    const profile = ambienceProfile(key);
    assert.ok(profile?.source, key);
    assert.equal(profile.wind, undefined, `${key} stays anchored while its water/fire/light moves`);
  }
});

test('pond markers follow real water terrain and do not animate cloud sea, ice or lava as ponds', () => {
  const layout = { w: 12, h: 12, tiles: Array(144).fill(4) };
  const liquid = createLiquidMarkers(layout);
  assert.ok(liquid.length > 20);
  assert.deepEqual(createLiquidMarkers(layout), liquid, 'the same map has stable ripple locations');
  for (const water of ['iceSheet', 'cloudSea', 'jadeCloud', 'lava', 'moonVoid']) assert.deepEqual(createLiquidMarkers(layout, { ground: { water } }), [], water);
  const mixed = { w: 12, h: 12, tiles: Array.from({ length: 144 }, (_, index) => index % 2 ? 13 : 3) };
  const pond = createLiquidMarkers(mixed, { ground: { water: 'jadeCloud', marsh: 'water' } });
  assert.ok(pond.length > 10);
  for (const marker of pond) assert.equal(mixed.tiles[Math.floor(marker.y / 32) * mixed.w + Math.floor(marker.x / 32)], 13);
});

test('wind is continuous at display frame rates and depends only on world time', () => {
  for (const time of [0, 1000, 10000, 1e7]) {
    const pose = sceneryWind(time, 123, 456, 0.33);
    assert.ok(Math.abs(pose) < 1);
    assert.ok(Math.abs(sceneryWind(time + 16, 123, 456, 0.33) - pose) < 0.02);
    assert.equal(sceneryWind(time, 123, 456, 0.33), pose);
  }
});

test('scenery animation keeps foot positions and building transforms unchanged', () => {
  const tree = prop('tree1', 100, 150, 0.03), building = prop('cottage', 200, 200, 0.07);
  const f = fixture({ props: [tree, building] });
  f.tick(700);
  assert.notEqual(tree.rotation, 0.03);
  assert.deepEqual([tree.x, tree.y], [100, 150]);
  assert.deepEqual([building.x, building.y, building.rotation], [200, 200, 0.07]);
  f.ambience.destroy();
  assert.equal(tree.rotation, 0.03);
});

test('camera culling restores outgoing trees and suspends outgoing source graphics', () => {
  const tree = prop('tree1'), fire = prop('campfire', 200, 200), distant = prop('bamboo', 3000, 3000);
  const f = fixture({ props: [tree, fire, distant] });
  f.tick(1000);
  assert.notEqual(tree.rotation, 0);
  assert.equal(distant.rotation, 0);
  const fireGraphic = [...f.ambience.drawings.values()][0];
  assert.ok(fireGraphic.visible);
  Object.assign(f.scene.cameras.main.worldView, { x: 2800, y: 2800 });
  f.tick(1100);
  assert.equal(tree.rotation, 0);
  assert.notEqual(distant.rotation, 0);
  assert.equal(fireGraphic.visible, false);
});

test('reduced motion immediately clears decorations, restores poses, and can resume', () => {
  const tree = prop('blossom'), fire = prop('campfire', 200, 180);
  const f = fixture({ props: [tree, fire] });
  f.tick(1300);
  assert.notEqual(tree.rotation, 0);
  assert.ok(f.ambience.leaves.visible);
  f.settings.calm = true;
  f.tick(1301);
  assert.equal(tree.rotation, 0);
  assert.ok(f.made.every(graphic => !graphic.visible && graphic.commands.length === 0));
  f.settings.calm = false;
  f.tick(1302);
  assert.notEqual(tree.rotation, 0);
  assert.ok(f.ambience.leaves.visible);
  assert.ok([...f.ambience.drawings.values()].every(graphic => graphic.visible));
});

test('detail budgets bound active wind, ripples and source effects on dense maps', () => {
  const props = Array.from({ length: 200 }, (_, index) => prop('fernSmall', 100 + index % 20, 100 + index % 15));
  props.push(...Array.from({ length: 30 }, (_, index) => prop('lantern', 200 + index, 200)));
  const f = fixture({ props, layout: { w: 20, h: 20, tiles: Array(400).fill(4) } });
  f.tick(1000);
  assert.equal(f.ambience.activeWind.length, 144);
  assert.equal(f.ambience.sources.length, 20);
  assert.ok(f.ambience.liquids.length <= 88);
  f.settings.lite = true;
  f.tick(1100);
  assert.equal(f.ambience.activeWind.length, 56);
  assert.equal(f.ambience.sources.length, 8);
  assert.ok(f.ambience.liquids.length <= 28);
  assert.equal([...f.ambience.drawings.values()].filter(graphic => graphic.visible).length, 8);
});

test('reuses graphics over time and redraws vectors at a bounded rate', () => {
  const f = fixture({ props: [prop('fountain'), prop('incense', 210, 180), prop('jadeBrazier', 300, 200)] });
  f.tick(0);
  const count = f.made.length;
  const commands = f.made.map(graphic => graphic.commands);
  f.tick(8);
  assert.deepEqual(f.made.map(graphic => graphic.commands), commands, '144 Hz need not redraw every vector');
  for (let at = 40; at <= 4000; at += 40) f.tick(at);
  assert.equal(f.made.length, count, 'there is no emitter or graphics allocation in the steady update loop');
  for (const graphic of f.made) for (const command of graphic.commands) {
    for (const argument of command.slice(1)) assert.ok(Number.isFinite(argument), command.join(','));
  }
});

test('water highlights remain inside their liquid tile and behind bridges/actors', () => {
  const f = fixture({ layout: { w: 8, h: 8, tiles: Array(64).fill(4) } });
  f.tick(1300);
  assert.equal(f.ambience.water.depth, -35);
  const ellipses = f.ambience.water.commands.filter(command => command[0] === 'strokeEllipse');
  assert.equal(ellipses.length, f.ambience.liquids.length);
  ellipses.forEach(([method, x, y, width, height], index) => {
    const tile = f.ambience.liquids[index];
    assert.ok(x - width / 2 >= tile.left && x + width / 2 <= tile.right);
    assert.ok(y - height / 2 >= tile.top && y + height / 2 <= tile.bottom);
  });
});

test('scene shutdown restores scenery and removes all effects and callbacks once', () => {
  const tree = prop('tree1', 100, 150, 0.02);
  const f = fixture({ props: [tree, prop('campfire')] });
  f.tick(1600);
  f.scene.events.emit('shutdown');
  assert.equal(tree.rotation, 0.02);
  assert.ok(f.made.every(graphic => graphic.destroyed));
  for (const event of ['update', 'shutdown', 'destroy']) assert.equal(f.scene.events.listenerCount(event), 0);
  f.scene.events.emit('destroy');
  f.ambience.destroy();
  f.tick(1700);
  assert.equal(tree.rotation, 0.02);
});
