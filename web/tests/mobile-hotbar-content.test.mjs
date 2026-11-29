import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/windows/Hotbar.js', import.meta.url), 'utf8');
const begin = source.indexOf('function mobileHotbarState('), end = source.indexOf('\nfunction progressBarTop(', begin);
const context = {};
vm.runInNewContext(`${source.slice(begin, end)}\nglobalThis.state = mobileHotbarState;`, context);
const state = (entries, page2 = false, editable = true) => context.state(entries, page2, editable);
const visible = (value) => Array.from(value.shown).flatMap((shown, index) => shown ? [index] : []);

test('new mobile characters get a single skills setup target instead of seven empty circles', () => {
  const basic = [{ t: 'skill', id: 'basic' }];
  const result = state(basic);
  assert.deepEqual(visible(result), [0, 1]);
  assert.equal(result.setup, 1);
  assert.equal(result.pager, false);
  assert.deepEqual(visible(state([])), [0], 'an entirely empty hotbar can still open skills');
  assert.deepEqual(visible(state([], false, false)), [], 'locked skills do not expose an empty editor');
});

test('both mobile skill pages retain assigned skills and items and share the first four slots', () => {
  const entries = Array.from({ length: 12 }, (_, index) => ({ t: index % 2 ? 'item' : 'skill', id: String(index) }));
  assert.deepEqual(visible(state(entries)), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(visible(state(entries, true)), [0, 1, 2, 3, 8, 9, 10, 11]);
  assert.equal(state(entries).setup, undefined);
  assert.equal(state(entries).pager, true);
  assert.equal(state(entries, true).pager, true);
  delete entries[6];
  delete entries[9];
  assert.equal(state(entries).setup, 6);
  assert.equal(state(entries, true).setup, 9);
});

test('a saved second page always keeps the return control even after removing its last skill', () => {
  const basic = [{ t: 'skill', id: 'basic' }];
  assert.equal(state(basic, true).pager, true);
  assert.deepEqual(visible(state(basic, true)), [0, 1]);
  const assigned = [...basic];
  assigned[10] = { t: 'item', id: 'potion' };
  assert.equal(state(assigned).pager, true, 'an assigned second-page item makes page switching available');
  assert.ok(visible(state(assigned, true)).includes(10));
  assert.equal(state(basic, false).pager, false);
});
