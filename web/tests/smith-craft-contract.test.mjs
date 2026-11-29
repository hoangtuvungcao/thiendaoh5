import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const net = readFileSync(new URL('../src/game/network/net.js', import.meta.url), 'utf8');
const windowSource = readFileSync(new URL('../src/game/windows/NpcDialogAndSmithWindow.js', import.meta.url), 'utf8');
const server = readFileSync(new URL('../../src/systems/inventory_smith.rs', import.meta.url), 'utf8');

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, `missing native source ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated source ${marker}`);
}

function nativeFlow(character = { smithSerial: 7 }) {
  const registration = net.match(/smithResult:\s*(\(e2\)\s*=>\s*(\w+)\(e2\))/);
  assert.ok(registration, 'native network registry must accept smithResult');
  const receiver = registration[2];
  const receiveSource = block(net, `${receiver} = (e2) => {`);
  const store = receiveSource.match(/\b(\w+)\.result\s*=/)?.[1];
  assert.ok(store, 'receiver must update the result store');
  const imported = windowSource.match(/\b(\w+) as Un\b[^\n]*from "\.\.\/network\/net\.js"/)?.[1];
  assert.ok(imported, 'smith window must import its native network store');
  assert.match(net, new RegExp(`\\b${store} as ${imported}\\b`));
  const state = { result: null };
  const context = { M: character, Un: state, [store]: state };
  vm.runInNewContext(`var ${receiveSource}; globalThis.receive = ${registration[1]};\n${block(windowSource, 'function jc(e2, t2, n2)')}\nglobalThis.start = jc;`, context);
  const sends = [], sounds = [], model = { made: [] };
  let waiting;
  model.smithing = { run(send, options) { waiting = options; send(); } };
  context.t2 = model;
  context.Ut = { sfx: (sound) => sounds.push(sound) };
  vm.runInNewContext(`globalThis.showMade = ${block(windowSource, '(e3) => {\n          t2.made = e3')};`, context);
  context.start(model, (at) => sends.push(at), context.showMade);
  return { ...context, context, model, sends, sounds, waiting, character };
}

test('native smithResult receiver completes the actual smith UI only for its correlated result', () => {
  const flow = nativeFlow();
  assert.deepEqual(flow.sends, [7]);
  assert.equal(flow.waiting.until(), false);
  flow.receive({ at: 6, ok: true, made: [{ uid: 'stale' }] });
  assert.equal(flow.waiting.until(), false);
  const made = [{ id: 'wp_thaiHu_3', uid: 'server-owned', aff: [['patk', 12]] }];
  flow.character.smithSerial = 8;
  flow.receive({ at: 7, ok: true, made });
  assert.equal(flow.waiting.until(), true);
  flow.waiting.then(false);
  assert.equal(flow.model.made.length, 0, 'cancelled wait cannot publish output');
  flow.waiting.then(true);
  assert.equal(flow.model.made, made);
  assert.deepEqual(flow.sounds, ['forge-ok']);
});

test('native failed smith results release the wait without showing invented gear', () => {
  const flow = nativeFlow({});
  assert.deepEqual(flow.sends, [0], 'legacy character without a serial starts at zero');
  flow.receive({ at: 0, ok: false, made: [], error: 'Không đủ nguyên liệu.' });
  assert.equal(flow.waiting.until(), true);
  flow.waiting.then(true);
  assert.equal(flow.model.made.length, 0);
  assert.deepEqual(flow.sounds, []);
});

test('a previously received result cannot satisfy a new craft wait', () => {
  const flow = nativeFlow();
  flow.receive({ at: 7, ok: true, made: [] });
  let second;
  flow.start({ smithing: { run(_send, options) { second = options; } } }, () => {}, () => {});
  assert.equal(second.until(), false, 'result identity must change after the request');
  flow.receive({ at: 7, ok: true });
  assert.equal(second.until(), true);
  second.then(true);
});

test('the actual transfer callback finishes only after its correlated durable smithResult', () => {
  for (const ok of [true, false]) {
    const flow = nativeFlow();
    let waiting;
    const model = { transferred: null, donor: 'owned-donor', transferStat: 'patk',
      smithing: { run(send, options) { waiting = options; send(); } } };
    flow.context.n2 = model;
    flow.context.e2 = { uid: 'owned-target' };
    vm.runInNewContext(`globalThis.transferDone = ${block(windowSource, '() => {\n          n2.transferred')};`, flow.context);
    const serials = [];
    flow.start(model, (at) => serials.push(at), flow.context.transferDone);
    assert.deepEqual(serials, [7]);
    flow.receive({ at: 6, ok: true, made: [] });
    assert.equal(waiting.until(), false);
    flow.character.smithSerial = ok ? 8 : 7;
    flow.receive({ at: 7, ok, made: [] });
    assert.equal(waiting.until(), true, 'both success and failure release the pending action');
    waiting.then(true);
    assert.equal(model.transferred, ok ? 'owned-target' : null);
    assert.equal(model.donor, ok ? null : 'owned-donor');
    assert.equal(model.transferStat, ok ? undefined : 'patk');
    assert.deepEqual(flow.sounds, ok ? ['forge-ok'] : []);
  }
});

test('the backend emits the exact event consumed by the public network registry', () => {
  const start = server.indexOf('if msg_type == "smithCraft"');
  const end = server.indexOf('if msg_type == "buyUse"', start);
  assert.ok(start >= 0 && end > start);
  const craftHandler = server.slice(start, end);
  assert.equal((craftHandler.match(/send_room_msg\(\s*tx,\s*"smithResult"/g) ?? []).length, 2);
  assert.doesNotMatch(craftHandler, /send_room_msg\(\s*tx,\s*"smithCraft"/);
});
