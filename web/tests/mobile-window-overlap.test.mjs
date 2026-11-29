import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const rank = read('windows/Rank.js');
const character = read('windows/Character.js');
const layout = read('ui/node.kd.js');

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

function rankStyle({ ratio = 2, scale = 0.85, textScale = 1, short = false, phone = true, portrait = true } = {}) {
  const root = { k: ratio * scale, fs: () => 12.5 * ratio * textScale };
  const context = {
    d: { short }, s: () => true, wt: () => phone, Lt: '#141a4a', ee: ratio,
    Z: (_root, size) => size,
    Q: (_root, size) => Math.max(14, size) * ratio * textScale,
  };
  vm.runInNewContext(`${block(rank, 'function zt(e2, t2)')}\nglobalThis.result = zt;`, context);
  return { root, style: context.result(root, portrait) };
}

test('portrait rank row pitch contains the realm lines and tie text at every density and text scale', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.85, 1.1]) for (const textScale of [1, 1.3, 1.6]) {
    const { root, style } = rankStyle({ ratio, scale, textScale });
    const trailingHeight = (style.row.val * 2.3 + root.fs('xs') * 1.2) / root.k + 1;
    assert.ok(style.row.rh >= trailingHeight + 4, `row pitch must contain both realm lines and the tie label: ${ratio}/${scale}/${textScale}`);
    assert.ok(style.row.rh * scale >= 56, 'the phone row also keeps its readable physical height');
    const secondRowTop = style.row.rh + style.gap;
    const firstTextTop = (style.row.rh - trailingHeight) / 2;
    assert.ok(firstTextTop + trailingHeight < secondRowTop, 'first row text ends before the next row');
  }
  // Both the virtual list and its row renderer use this same measured pitch.
  assert.match(rank, /h2 = rankListRowHeight\(r2, A2\)/);
  assert.match(rank, /size: h2/);
  assert.match(rank, /mau: \{ \.\.\.A2\.row \}/);
});

test('rank retains its wide and short layouts', () => {
  assert.equal(rankStyle({ portrait: false }).style.row.rh, 43.3);
  assert.equal(rankStyle({ short: true }).style, null);
  assert.equal(rankStyle({ phone: false }).style, null);
});

function stageFixture({ height = 600, naturalHeight = 356 } = {}) {
  class Node {
    constructor(root, lay = {}) { this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = {}; }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    placeY(value) { this.c.y = value; }
    paint() {}
  }
  const root = { k: 1.7, dirty() {} };
  const context = {
    F: Node, R: Node, Wt: class {},
    mt: (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value,
  };
  const start = character.indexOf('var jt = 0.48, Mt = class extends F {');
  const end = character.indexOf('\nfunction Nt()', start);
  assert.ok(start >= 0 && end > start);
  vm.runInNewContext(`${block(layout, 'function rt(e4, t2, n2, r2)')}\nglobalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };\n${character.slice(start, end)}\nglobalThis.Stage = Mt;`, context);
  Object.assign(Node.prototype, context.flex);
  const page = new context.Stage(root, { body: 0.45, minStage: 350 });
  page.bar.add(new Node(root, { h: 44 }));
  // This is the natural minimum of the real showcase (name, gear, power, tools).
  const showcase = page.stage.add(new Node(root, { h: naturalHeight }));
  page.scroll({});
  const arrange = (nextHeight = height) => page.arrange(0, 0, 400, nextHeight);
  arrange();
  return { page, showcase, arrange };
}

test('character attributes start after the measured stage footer across resizing', () => {
  for (const height of [600, 740, 900]) for (const naturalHeight of [300, 356, 420]) {
    const { page, showcase, arrange } = stageFixture({ height, naturalHeight });
    const assertLayout = () => {
      assert.ok(page.stage.h >= showcase.mh, 'stage contains the entire showcase footer');
      assert.equal(page.body.y, page.stage.y + page.stage.h, 'attributes start below the stage');
      assert.ok(page.body.y >= page.stage.y + showcase.mh, 'the power footer cannot enter the attributes viewport');
      assert.ok(page.body.h >= 0);
    };
    assertLayout();
    showcase.lay.h += 32;
    arrange(height + 40);
    assertLayout();
    page.showStage(false);
    arrange();
    assert.equal(page.body.y, page.bar.mh, 'other character tabs reclaim the stage height');
    assert.equal(page.stage.shown, false);
  }
});
