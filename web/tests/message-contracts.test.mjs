import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const netSource = readFileSync(new URL('../src/game/network/net.js', import.meta.url), 'utf8');
const socialSource = readFileSync(new URL('../src/game/hud/social.js', import.meta.url), 'utf8');

function functionSource(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, `expected frontend handler ${marker}`);
  const open = source.indexOf('{', start);
  assert.notEqual(open, -1, `expected handler body for ${marker}`);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated handler ${marker}`);
}

function loadHandler(source, marker, name, globals = {}) {
  const context = { ...globals };
  vm.runInNewContext(`${functionSource(source, marker)}\nglobalThis.__handler = ${name};`, context);
  return { handler: context.__handler, context };
}

test('market replies route by an explicit boolean, including empty mine results', () => {
  const ed = {
    search: { rows: [], total: 0, page: 0, loaded: false },
    mine: { rows: [], total: 0, page: 0, loaded: false },
  };
  const { handler } = loadHandler(netSource, 'function nd(e2)', 'nd', { ed });
  const publicRows = [{ id: 'p1' }];
  const ownRows = [];

  handler({ rows: publicRows, total: 1, page: 0, mine: false });
  assert.equal(ed.search.loaded, true);
  assert.deepEqual(ed.search.rows, publicRows);
  assert.equal(ed.mine.loaded, false);

  handler({ rows: ownRows, total: 0, page: 0, mine: true });
  assert.equal(ed.mine.loaded, true);
  assert.deepEqual(ed.mine.rows, ownRows);
  assert.equal(ed.search.rows.length, 1);

  handler({ rows: [{ id: 'bad-legacy-envelope' }], total: 1, page: 0, mine: [] });
  assert.equal(ed.search.rows[0].id, 'bad-legacy-envelope', 'a listings array is not the mine-query flag');
  assert.equal(ed.mine.rows.length, 0);
});

test('mail replies expose unread count and replace the list when supplied', () => {
  const ed = { mail: { unread: 0, list: [{ id: 'old' }], loaded: false } };
  const { handler } = loadHandler(netSource, 'function rd(e2)', 'rd', { ed, A: { on: false } });
  const messages = [{ id: 'm1', read: false }, { id: 'm2', read: true }];

  handler({ unread: 1, list: messages });
  assert.equal(ed.mail.unread, 1);
  assert.equal(ed.mail.loaded, true);
  assert.deepEqual(ed.mail.list, messages);

  handler({ unread: 0 });
  assert.equal(ed.mail.unread, 0);
  assert.deepEqual(ed.mail.list, messages, 'omitting list is a count-only update');
});

test('garden envelope is retained as a named view with account id and garden state', () => {
  const view = { name: 'TestDao', aid: '41', g: { plots: [null], lv: { linhDien: 2 }, decor: [], log: [], fur: [] } };
  const z = { mine: null, view: null, at: 0, field: false, wantEdit: 0 };
  const { handler } = loadHandler(netSource, 'Lc = (e2) => {', 'Lc', {
    z,
    T: { name: 'TestDao' },
    D: { mapId: 'smThaiHu' },
    Fe: () => false,
    O: () => 1234,
  });

  handler(view);
  assert.equal(z.mine, view);
  assert.equal(z.view, view);
  assert.equal(z.at, 1234);
  assert.deepEqual(z.view.g, view.g);
  assert.equal(z.view.aid, '41');
});

test('rank rows retain the public value field used by the rank UI', () => {
  const state = { rank: {}, rankMe: {} };
  const { handler } = loadHandler(socialSource, 'function f(e2)', 'f', {
    o: state,
    d: (kind, sect, cross) => `${cross ? 'x:' : ''}${kind === 'sect' ? `sect:${sect}` : kind}`,
  });
  const row = { rank: 1, name: 'TopDao', value: 12345 };

  handler({ kind: 'power', rows: [row], me: { pos: 2, value: 9000 } });
  assert.deepEqual(state.rank.power, [row]);
  assert.equal(state.rank.power[0].value, 12345);
  assert.equal(state.rank.power[0].val, undefined);
  assert.deepEqual(state.rankMe.power, { pos: 2, value: 9000 });
});

test('event rank replies retain server scope and history metadata', () => {
  const R = { ranks: {} };
  const { handler } = loadHandler(netSource, 'Ec = (e2) => {', 'Ec', { R });
  const rows = [{ pos: 1, name: 'DaoHuu', value: 9 }];
  handler({ ev: 'localRace', at: 123, rows, cuts: [9], n: 1, me: { pos: 1, v: 9 },
    scope: 'local', r: 100, recorded: true, settled: false });
  assert.equal(R.ranks.localRace.scope, 'local');
  assert.equal(R.ranks.localRace.recorded, true);
  assert.equal(R.ranks.localRace.r, 100);
  assert.equal(R.ranks.localRace.settled, false);
  assert.deepEqual(R.ranks.localRace.rows, rows);
  handler({ ev: 'unrecorded', rows: [], scope: 'local', recorded: false });
  assert.equal(R.ranks.unrecorded.recorded, false);
});
