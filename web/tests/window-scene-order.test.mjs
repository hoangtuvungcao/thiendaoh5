import assert from "node:assert/strict";
import test from "node:test";
import { syncWindowSceneOrder } from "../src/game/ui/windowSceneOrder.js";

function scene(key, sleeping = false) {
  return { sleeping, sys: { settings: { key }, isSleeping() { return this.owner.sleeping; } } };
}

function manager(keys) {
  const state = {
    scenes: keys.map(key => typeof key === "string" ? scene(key) : key),
    moves: [],
    getScene(key) { return this.scenes.find(item => item.sys.settings.key === key); },
    bringToTop(key) {
      this.moves.push(key);
      const item = this.getScene(key);
      this.scenes.splice(this.scenes.indexOf(item), 1);
      this.scenes.push(item);
    },
    keys() { return this.scenes.map(item => item.sys.settings.key); }
  };
  for (const item of state.scenes) item.sys.owner = item;
  return state;
}

test("legacy and modern windows share global z order below HUD and loading", () => {
  const state = manager(["loading", "win:rank", "world", "hudTop", "win:inventory", "win:character"]);
  assert.equal(syncWindowSceneOrder(state, { rank: 3, inventory: 1, character: 2 }), true);
  assert.deepEqual(state.keys(), ["world", "win:inventory", "win:character", "win:rank", "hudTop", "loading"]);
  state.moves.length = 0;
  for (let frame = 0; frame < 120; frame++) {
    assert.equal(syncWindowSceneOrder(state, { rank: 3, inventory: 1, character: 2 }), false);
  }
  assert.deepEqual(state.moves, [], "idle frames do not move any scenes");
});

test("changing z order repairs the suffix even when scene identities stay the same", () => {
  const state = manager(["world", "win:inventory", "win:rank", "hudTop", "loading"]);
  const z = { inventory: 1, rank: 2 };
  assert.equal(syncWindowSceneOrder(state, z), false);
  z.inventory = 3;
  assert.equal(syncWindowSceneOrder(state, z), true);
  assert.deepEqual(state.keys(), ["world", "win:rank", "win:inventory", "hudTop", "loading"]);
  assert.equal(syncWindowSceneOrder(state, z), false);
});

test("a background scene added above open windows is moved below the full shared suffix", () => {
  const state = manager(["world", "win:rank", "win:inventory", "hudTop", "loading", "new-world"]);
  syncWindowSceneOrder(state, { rank: 1, inventory: 2 });
  assert.deepEqual(state.keys(), ["world", "new-world", "win:rank", "win:inventory", "hudTop", "loading"]);
});

test("closing windows remain ordered until sleeping and wake restores their global position", () => {
  const state = manager(["world", "win:inventory", "win:rank", "hudTop", "loading"]);
  const rank = state.getScene("win:rank"), z = { inventory: 1, rank: 2 };
  rank.closing = true;
  assert.equal(syncWindowSceneOrder(state, z), false, "a fading window remains awake");
  rank.sleeping = true;
  assert.equal(syncWindowSceneOrder(state, z), true);
  assert.deepEqual(state.keys(), ["world", "win:rank", "win:inventory", "hudTop", "loading"]);
  assert.equal(syncWindowSceneOrder(state, z), false);
  rank.sleeping = false;
  rank.closing = false;
  assert.equal(syncWindowSceneOrder(state, z), true);
  assert.deepEqual(state.keys(), ["world", "win:inventory", "win:rank", "hudTop", "loading"]);
});

test("replacement scenes and missing overlays do not leave stale ordering state", () => {
  const state = manager(["world", "win:rank", "hudTop", "loading"]);
  const replacement = scene("win:rank");
  replacement.sys.owner = replacement;
  state.scenes = state.scenes.filter(item => item.sys.settings.key !== "win:rank" && item.sys.settings.key !== "loading");
  state.scenes.push(replacement);
  syncWindowSceneOrder(state, {});
  assert.deepEqual(state.keys(), ["world", "win:rank", "hudTop"]);
  assert.equal(state.getScene("win:rank"), replacement);
  assert.equal(syncWindowSceneOrder(state, {}), false);
});

test("equal and unset z values preserve the current window order", () => {
  const state = manager(["loading", "world", "win:inventory", "win:rank", "win:character"]);
  syncWindowSceneOrder(state);
  assert.deepEqual(state.keys(), ["world", "win:inventory", "win:rank", "win:character", "loading"]);
  state.moves.length = 0;
  assert.equal(syncWindowSceneOrder(state), false);
  assert.deepEqual(state.moves, []);
});

test("HUD and loading retain order after all windows are closed", () => {
  const sleeping = scene("win:rank", true);
  const state = manager(["loading", "hudTop", "world", sleeping]);
  syncWindowSceneOrder(state, { rank: 2 });
  assert.deepEqual(state.keys(), ["world", "win:rank", "hudTop", "loading"]);
  assert.equal(syncWindowSceneOrder(state), false);
  assert.equal(syncWindowSceneOrder(manager(["world", sleeping])), false);
});
