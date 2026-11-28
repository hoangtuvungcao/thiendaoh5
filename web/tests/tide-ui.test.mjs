import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { tideView, TideFieldView } from '../src/game/core/tideView.js';

const now = 100000;
const snapshot = () => ({
  phase: 'live', startsAt: 50000, endsAt: now + 60000, variant: 'tran',
  map: 'field', line: 2, pts: 25, rank: 2, top: [{ name: 'DaoHuu', pts: 40 }],
  tranDone: 1,
  tran: { x: 12, y: 18, r: 3, endsAt: now + 20500, hold: 3500, holdMs: 10000 },
});

test('Tide countdowns use server deadlines and hold progress never advances locally', () => {
  const message = snapshot();
  const first = tideView(message, now, 'field', 2);
  assert.equal(first.tran.left, 21);
  assert.equal(first.tran.prog, 0.35);
  assert.equal(first.pts, 25);
  const later = tideView(message, now + 1000, 'field', 2);
  assert.equal(later.tran.left, 20);
  assert.equal(later.tran.prog, 0.35, 'the client does not invent hold credit');
  assert.equal(message.tran.left, undefined, 'normalizing the HUD cannot mutate the packet');
  assert.equal(tideView(message, message.tran.endsAt, 'field', 2).tran, null);
  assert.equal(tideView(message, message.endsAt, 'field', 2), null);
  assert.equal(tideView({ ...message, phase: 'idle' }, now, 'field', 2), null);
});

test('Tide objectives and bosses are hidden after a map or line change', () => {
  const message = { ...snapshot(), leader: {
    id: 'tide:leader:1', kind: 'yeuVuong', hp: 60, maxHp: 100,
    x: 14, y: 19, endsAt: now + 10000, flee: true,
  } };
  for (const [map, line] of [['otherField', 2], ['field', 1]]) {
    const view = tideView(message, now, map, line);
    assert.equal(view.tran, null);
    assert.equal(view.leader, null);
    assert.equal(view.pts, 25, 'round totals remain available');
  }
  const view = tideView(message, now, 'field', 2);
  assert.equal(view.leader.pct, 0.6);
  assert.equal(view.leader.left, 10);
  assert.equal(tideView(message, now + 10000, 'field', 2).leader, null);
  assert.equal(tideView({ ...message, leader: { ...message.leader, hp: 0 } }, now, 'field', 2).leader, null);
});

test('malformed objective data cannot render NaN progress or an invalid circle', () => {
  const message = snapshot();
  for (const value of [NaN, Infinity, undefined]) {
    assert.equal(tideView({ ...message, tran: { ...message.tran, x: value } }, now, 'field', 2).tran, null);
  }
  assert.equal(tideView({ ...message, tran: { ...message.tran, hold: -5 } }, now, 'field', 2).tran.prog, 0);
  assert.equal(tideView({ ...message, tran: { ...message.tran, hold: 15000 } }, now, 'field', 2).tran.prog, 1);
  assert.equal(tideView({ ...message, tran: { ...message.tran, hold: NaN, prog: NaN } }, now, 'field', 2).tran.prog, 0);
});

function fieldFixture() {
  const objects = [], draws = [];
  const make = () => {
    const object = { destroyed: false, clears: 0 };
    for (const method of ['setDepth', 'fillStyle', 'lineStyle', 'beginPath', 'strokePath', 'setOrigin'])
      object[method] = () => object;
    for (const method of ['fillCircle', 'strokeCircle', 'arc'])
      object[method] = (...args) => { draws.push([method, ...args]); return object; };
    object.clear = () => { object.clears++; return object; };
    object.setPosition = (x, y) => { object.position = [x, y]; return object; };
    object.setText = (text) => { object.text = text; return object; };
    object.destroy = () => { object.destroyed = true; };
    objects.push(object);
    return object;
  };
  const scene = { add: { graphics: make, text: make } };
  const field = new TideFieldView(scene, (tran) => `${tran.left}s ${Math.round(tran.prog * 100)}%`);
  return { field, objects, draws };
}

test('the field circle reuses its objects and disappears on expiry or map travel', () => {
  const f = fieldFixture(), message = snapshot();
  f.field.sync(message, now, 'field', 2);
  assert.deepEqual(f.draws[0], ['fillCircle', 12 * 32, 18 * 32, 3 * 32]);
  assert.equal(f.objects[1].text, '21s 35%');
  f.field.sync(message, now + 1000, 'field', 2);
  assert.equal(f.objects.length, 2);
  assert.equal(f.objects[0].clears, 1, 'a countdown tick does not redraw the circle');
  assert.equal(f.objects[1].text, '20s 35%');
  f.field.sync(message, now + 1000, 'field', 1);
  assert.ok(f.objects.every((object) => object.destroyed));
  f.field.sync(message, now + 1000, 'field', 2);
  assert.equal(f.objects.length, 4);
  f.field.sync(message, message.tran.endsAt, 'field', 2);
  assert.ok(f.objects.every((object) => object.destroyed));
});

function activityCard(message, line = 2) {
  const source = readFileSync(new URL('../src/game/data/itemsAndEquipmentCatalog.js', import.meta.url), 'utf8');
  const start = source.indexOf('function Ud() {');
  const end = source.indexOf('\nfunction Wd()', start);
  assert.ok(start >= 0 && end > start);
  const moves = [];
  const context = {
    A: {}, Ga: () => 9, xa: {}, j: { mapId: 'field', instance: '' }, to: {},
    Kt: { minLevel: 100 }, z: { sec: now }, Nt: { field: {} }, Pr: () => true,
    vo: { msg: message }, localTideView: tideView, localTideLines: { line },
    Rr: [{ pts: 20 }, { pts: 60 }, { pts: 120 }], I: (end, at) => Math.ceil((end - at) / 1000),
    E: (key, args = {}) => `${key}:${JSON.stringify(args)}`, D: String, L: (value) => value,
    Wr: () => { throw new Error('the server-provided variant must be used'); },
    Aa: (secs) => `${secs}s`, R: { monster: (kind) => `Monster ${kind}` },
    $o: (target) => moves.push(target), Xd: () => null, jd: () => false,
  };
  vm.runInNewContext(`${source.slice(start, end)};globalThis.cards = Ud();`, context);
  return { card: context.cards.find((card) => card.key === 'tide'), moves };
}

test('the activity HUD consumes hold milliseconds, server variant and circle destination', () => {
  const { card, moves } = activityCard(snapshot());
  assert.match(card.title, /variant\.tran/);
  assert.match(card.sub, /"secs":21/);
  assert.equal(card.stats.find((stat) => stat.icon === 'flag-objective').value, '35%');
  card.go.run();
  assert.equal(moves[0].map, 'field');
  assert.equal(moves[0].x, 12);
  assert.equal(moves[0].y, 18);
});

test('the activity HUD exposes the active event boss and its server destination', () => {
  const message = { ...snapshot(), variant: 'flee', tran: null, leader: {
    id: 'tide:leader:1', kind: 'yeuVuong', hp: 60, maxHp: 100,
    x: 14, y: 19, endsAt: now + 10000, flee: true,
  } };
  const { card, moves } = activityCard(message);
  assert.match(card.title, /variant\.flee/);
  assert.match(card.sub, /Monster yeuVuong · 60% · 10s/);
  card.go.run();
  assert.equal(moves[0].x, 14);
  assert.equal(moves[0].y, 19);
  assert.equal(activityCard({ ...message, endsAt: now }).card, undefined);
  const stale = activityCard(message, 1).card;
  assert.doesNotMatch(stale.sub, /Monster yeuVuong/);
  assert.equal(stale.go.icon, 'wolf-howl');
});
