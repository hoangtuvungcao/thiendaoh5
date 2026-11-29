import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const friends = readFileSync(new URL('../src/game/core/friends.js', import.meta.url), 'utf8');
const companion = readFileSync(new URL('../src/game/data/companion.v2.js', import.meta.url), 'utf8');
const net = readFileSync(new URL('../src/game/network/net.js', import.meta.url), 'utf8');

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === '{') depth++;
    if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1);
  }
  assert.fail(`unterminated ${marker}`);
}

test('the actual native mentor selector resolves server master/pupil role rows', () => {
  const E = { friends: [{ name: 'Master', mentor: 'master', realm: 2, layer: 2 }] };
  const w = { level: 10, mentor: { got: 0, cd: 0 } };
  const context = { E, w, O: (ch) => ch.level, g: 17, _: 18, j: { now: 1 }, J: () => 19 };
  vm.runInNewContext(`${block(friends, 'function Y()')};globalThis.select=Y;`, context);
  assert.equal(context.select().master.name, 'Master');
  E.friends = [{ name: 'Pupil', mentor: 'pupil', realm: 1, layer: 2 }];
  w.level = 19;
  assert.equal(context.select().pupils[0].name, 'Pupil');
  E.friends = [{ name: 'Pupil', realm: 1, layer: 2 }];
  assert.equal(context.select().pupils.length, 0, 'leaving must remove role from refreshed friends packet');
});

test('the native bounty wait finishes only after the mine board row arrives', () => {
  const expression = friends.match(/ge = (\(e2\) => \(E\.bounties \?\? \[\]\)\.some\(\(t2\) => t2\.mine && t2\.name === e2\))/)?.[1];
  assert.ok(expression);
  const E = { bounties: [] };
  const context = { E };
  vm.runInNewContext(`globalThis.posted=${expression};`, context);
  assert.equal(context.posted('Beta'), false);
  E.bounties = [{ mine: false, name: 'Beta' }];
  assert.equal(context.posted('Beta'), false);
  E.bounties = [{ mine: true, name: 'Beta' }];
  assert.equal(context.posted('Beta'), true);
  assert.match(net, /bounties:\s*\(e2\)\s*=>\s*\w+\(e2\.list\)/);
});

test('the native partner daily selector consumes canonical day state and resets tomorrow', () => {
  const expression = companion.match(/bn = (\(e2, t2\) => e2\.partnerDay\?\.day === t2 \? e2\.partnerDay : \{ day: t2, gift: false, kills: 0, done: false \})/)?.[1];
  assert.ok(expression);
  const context = {};
  vm.runInNewContext(`globalThis.select=${expression};`, context);
  const day = { day: '2026-11-29', gift: true, kills: 30, done: true };
  assert.equal(context.select({ partnerDay: day }, '2026-11-29'), day);
  assert.equal(context.select({ partnerDay: day }, '2026-11-30').kills, 0);
  assert.equal(context.select({ partnerDay: day }, '2026-11-30').done, false);
  assert.match(companion, /xn = \{ kills: 30, love: 30, stones: 2 \}/);
});
