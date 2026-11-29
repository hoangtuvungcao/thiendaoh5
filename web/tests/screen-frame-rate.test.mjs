import assert from 'node:assert/strict';
import test from 'node:test';
import { createScreenFrameRate } from '../src/game/engine/screenFrameRate.js';

function fixture() {
  let now = 0;
  const rate = createScreenFrameRate(now);
  return { rate, sample(fps, { active = true, visible = true, ms = 500 } = {}) {
    for (let frame = 0; frame < fps * ms / 1000; frame++) rate.frame();
    rate.sample(now += ms, active, visible);
  } };
}

test('initial decoding and texture uploads do not permanently lower selector FPS', () => {
  const f = fixture();
  for (let i = 0; i < 3; i++) f.sample(10);
  for (let i = 0; i < 30; i++) f.sample(60);
  assert.equal(f.rate.target, 60);
});

test('sustained slow rendering falls back, then probes 60 FPS after stable recovery', () => {
  const f = fixture();
  for (let i = 0; i < 8; i++) f.sample(20);
  assert.equal(f.rate.target, 30);
  for (let i = 0; i < 12; i++) f.sample(30);
  assert.equal(f.rate.target, 30, 'avoid oscillating immediately after a fallback');
  for (let i = 0; i < 8; i++) f.sample(30);
  assert.equal(f.rate.target, 60, 'loading must not lock the whole screen to 30 FPS');
});

test('a device still struggling at 30 FPS does not repeatedly probe a higher rate', () => {
  const f = fixture();
  for (let i = 0; i < 60; i++) f.sample(15);
  assert.equal(f.rate.target, 30);
});

test('hidden tabs and boot frames do not contaminate foreground measurements', () => {
  for (const state of [{ visible: false }, { active: false }]) {
    const f = fixture();
    for (let i = 0; i < 7; i++) f.sample(20);
    f.sample(0, { ...state, ms: 120000 });
    for (let i = 0; i < 10; i++) f.sample(60);
    assert.equal(f.rate.target, 60);
  }
});
