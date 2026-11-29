import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/windows/Hotbar.js', import.meta.url), 'utf8');
const helper = source.slice(source.indexOf('function progressBarTop('), source.indexOf('\nfunction V('));

function placement(scale, density, { short, touch, bottom }) {
  const root = { k: scale * density };
  const dockBottom = (short ? 6 : 4) + bottom / scale;
  const context = {
    d: { touch }, se: () => density, S2: {}, N2: short,
    j: () => ({ edge: 6, dockBottom }), pe: (width, barWidth) => (width - barWidth) / 2,
    A: class { constructor(scene, opts) { Object.assign(this, root, { opts }); } },
  };
  vm.runInNewContext(helper, context);
  const start = source.indexOf('    let g2 = new A('), end = source.indexOf('\n    K = ', start);
  vm.runInNewContext(`${source.slice(start, end)};globalThis.root=g2;`, context);
  return { root: context.root, dockBottom };
}

test('mobile progress target stays completely above its safe bottom margin', () => {
  for (const scale of [0.55, 0.65, 0.765, 0.85, 0.9, 1.1]) {
    for (const density of [1, 2, 3]) {
      for (const [width, height, short] of [[740, 360, true], [844, 390, true], [915, 412, true], [390, 844, false]]) {
        for (const bottom of [0, 12, 21, 34]) {
          const { root, dockBottom } = placement(scale, density, { short, touch: true, bottom });
          const barHeight = 12;
          const [x, y] = root.opts.place(width / scale, height / scale, 200, barHeight);
          const hitBottom = (y + barHeight / 2) * scale + Math.max(26, barHeight * scale) / 2;
          assert.ok(hitBottom <= height - bottom + 1e-8, 'the expanded 26px target cannot enter the home indicator inset');
          assert.ok(Math.abs(hitBottom - (height - dockBottom * scale)) < 1e-8, 'native dock spacing remains outside the complete hit target');
          assert.equal(x, short ? (width / scale - 200) / 2 : 6, 'horizontal placement stays unchanged');
        }
      }
    }
  }
});

test('mouse progress placement retains its original position', () => {
  const scale = 0.9, { root, dockBottom } = placement(scale, 2, { short: true, touch: false, bottom: 21 });
  const [, y] = root.opts.place(740 / scale, 360 / scale, 200, 12);
  assert.equal(y, 360 / scale - dockBottom - 12);
});

test('a progress bar already taller than its hit floor needs no extra gap', () => {
  const scale = 0.9, { root, dockBottom } = placement(scale, 3, { short: true, touch: true, bottom: 0 });
  const [, y] = root.opts.place(740 / scale, 360 / scale, 200, 40);
  assert.equal(y, 360 / scale - dockBottom - 40);
});
