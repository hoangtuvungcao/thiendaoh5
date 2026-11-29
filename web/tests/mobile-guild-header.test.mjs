import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const guild = read('windows/GuildEvents.js');
const stageSource = read('shared/stage.js');
const layout = read('ui/canvasFlexLayoutNode.js');
const pop = read('ui/pop.js');
const windows = read('ui/window.js');

function block(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  let depth = 0;
  for (let index = source.indexOf('{', start); index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;
const glyphWidth = (text, size) => [...String(text)].reduce((width, char) => width + size * (/\s/u.test(char) ? 0.29 : /[ilI1]/u.test(char) ? 0.32 : 0.58), 0);
const normalSubtitle = 'Lần tới 13:30 · sau 23 phút';
const longSubtitle = 'Sự kiện liên máy chủ tiếp theo bắt đầu lúc 13:30 · Còn 23 phút để toàn bộ thành viên trong tông môn chuẩn bị tham chiến và nhận phần thưởng';

function mount({ width = 390, ratio = 2, scale = 0.81, live = false, contest = 'thanTuong', subtitle = normalSubtitle, touch = true, narrow = true, short = false } = {}) {
  const device = { touch, narrow, short };
  const root = { k: ratio * scale, tz: 1, dirty() {}, fs: () => 14 * ratio };
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.x = this.y = this.w = this.h = this.mw = this.mh = 0;
      this.tapMin = this.tapRound = this.pressAt = 0; this.tapFloor = true;
      this.c = { x: 0, y: 0, getWorldTransformMatrix: () => ({ a: 1, b: 0, c: 0, d: 1 }) };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    remove(child) { this.kids.splice(this.kids.indexOf(child), 1); child.parent = null; }
    clear() { for (const child of [...this.kids]) this.remove(child); }
    paint() { this.syncHit(); }
    placeY(value) { this.restY = value; this.c.y = Math.round(value * this.k); }
    setSkin() {}
    src() {}
    onTap(action) {
      this.action = action;
      this.c.input = { hitArea: { setTo(x, y, width, height) { Object.assign(this, { x, y, width, height }); } } };
      return this;
    }
  }
  // Only raster text and texture/tooltip primitives are substituted. The native
  // ci/ni/ri/oi/Vr, qn, wrapping, flex and syncHit run unchanged below.
  class RasterText extends Node {
    constructor(root, lay, style, text = '') {
      super(root, lay); this.st = { ...style }; this.fontPx = style.px; this._text = text;
      this.t = { getWrappedText: (value) => String(value).split('\n').flatMap((line) => {
        const limit = this.st.wrap ? this.st.wrap * this.k : Infinity;
        const rows = [''];
        for (const char of line) {
          if (rows.at(-1) && glyphWidth(rows.at(-1) + char, this.fontPx) > limit) rows.push('');
          rows[rows.length - 1] += char;
        }
        return rows;
      }) };
    }
    get text() { return this._text; }
    set text(value) { this._text = value; }
    get boxW() { return Math.max(0, ...String(this.text).split('\n').map((line) => glyphWidth(line, this.fontPx))); }
    style(value) { Object.assign(this.st, value); this.fontPx = this.st.px; }
    fontSizePx() { return this.fontPx; }
    intrinsic() { return [this.boxW / this.k, this.fontPx * 1.25 / this.k]; }
  }
  class Icon extends Node {
    constructor(root, size) { super(root, { w: size, h: size, shrink: 0 }); }
  }
  class Tooltip extends Node {
    constructor(root, lay) {
      super(root, lay);
      this.add(new Node(root)).add(new RasterText(root, {}, { px: 14 * ratio }, '?'));
      this.onTap(() => {});
    }
  }
  const colors = new Proxy({}, { get: (_target, name) => name });
  const message = { phase: live ? 'live' : 'idle', startsAt: 100000, endsAt: 200000, bosses: [] };
  const state = { open: live, tier: 0, why: '', times: [], board: [], def: { allLevels: false, bosses: Array.from({ length: 6 }, (_, index) => ({ monster: `boss${index}` })) } };
  const units = (_root, value) => value / scale;
  const fontUnits = (_root, value) => value * ratio * 1.3;
  const translate = (key) => key === 'ui.contest.nextDot' ? subtitle : key === 'ui.contest.live' ? 'Đang diễn ra · 04:32' : key;
  const context = {
    Node, RasterText, Tooltip, Icon, ratio, scale, device, units, fontUnits, performance: { now: () => 0 },
    pt: pads, Ht: RasterText, j: device, V: Node, z: Node, B: RasterText, Tt: Node, Ct: Node,
    uiDensity: () => ratio, R: colors, H: { pill: 99 }, F: { sec: 0, now: 0 }, I: { msg: { [contest]: message } },
    N: { guild: { name: 'Tông môn' } }, Z: () => state, k: translate, ut: () => 'Thần Tướng Trấn Ma',
    Y: (_node, callback) => callback(), J: (node, _key, callback) => { if (node.lay.abs) callback(); },
    Le: () => '13:30', ot: () => '23 phút', Ke: () => '04:32', ir: () => [], L: () => {},
    zn: () => [0, 0, 0, 0], Vn: units, Kn: (controller, node) => {
      let x = node.x, y = node.y;
      for (let parent = node.parent; parent && parent !== controller.body.content; parent = parent.parent) { x += parent.x; y += parent.y; }
      return [x, y];
    },
    Un: (px) => ({ px, halo: '#111', stroke: 2 }), Gn: () => ({}), dt: () => 'Phòng 1 · 20–39', kn: () => {},
    yt: Icon, X: class extends Icon { constructor(root, _key, size) { super(root, size); } },
    P: { bossShort: (id) => `Thần Tướng ${id.slice(-1)}` }, O: () => false, Pe: (key) => key,
    _t: () => '', it: () => true, Xr: (host) => host.add(new Node(root, { h: 20 / scale })),
    Kr: () => '', ai: () => new Node(root), ii: () => new Node(root), $r: () => {},
  };
  vm.runInNewContext(`
    ${block(layout, 'function $e(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.hit = (() => { const s = device, Be = () => ratio, dt = {}, ft = {}; return { ${block(layout, '  syncHit() {')} }; })();
    globalThis.qn = (() => { const p = Node, R = units, L = fontUnits; return ${block(stageSource, 'K=class extends p{').replace('K=', '')}; })();
    globalThis.W = (() => { const O = RasterText, w = () => ratio, ae = value => value; return ${block(pop, 'N = class extends O {').replace('N = ', '')}; })();
    globalThis.G = ${block(pop, 'function P(e2, t2, n2, r2 = 0.8)').replace('function P(', 'function(')};
    globalThis.Yt = (() => { const Vt = Tooltip, D = device, nt = () => ratio, F = Node, ci = (_root, size) => size, N = {}, Yt = {}; return ${block(windows, 'di = class extends Vt {').replace('di = ', '')}; })();
    var ${block(guild, 'Ar = class extends V {')};
    ${['function guildContestPortraitStage(', 'function ei(', 'function ni(', 'function ri(', 'function Vr(', 'function oi(', 'function ci('].map((marker) => block(guild, marker)).join('\n')}
    globalThis.mountContest = ci;
  `, context);
  Object.assign(Node.prototype, context.flex, context.hit);
  const content = new Node(root, { dir: 'col', align: 'stretch' });
  content.add(new Node(root, { h: 50 / scale }));
  const page = content.add(new Node(root, { dir: 'col', align: 'stretch' }));
  let currentWidth = width;
  const controller = { root, inner: () => (currentWidth - 32) / scale, body: { content }, crash(error) { throw error; } };
  context.mountContest(controller, page, contest, {});
  const stage = page.kids[0];
  const arrange = (nextWidth = currentWidth) => {
    // ci reconstructs its stage on the actual responsive mode change. This
    // fixture varies its mounted allocation to cover repeated native passes.
    currentWidth = nextWidth;
    content.lay.w = (nextWidth - 32) / scale;
    for (let pass = 0; pass < 4; pass++) { content.measure(); content.arrange(0, 0, content.mw, content.mh); }
  };
  arrange();
  const bounds = (node) => {
    let x = 0, y = 0;
    for (let cursor = node; cursor; cursor = cursor.parent) { x += cursor.x; y += cursor.y; }
    return { x: x * scale, y: y * scale, w: node.w * scale, h: node.h * scale };
  };
  const help = stage.header?.kids.at(-1).kids.at(-1).kids[0] ?? stage.spots.find((spot) => spot.n.kids.some((child) => child instanceof context.Yt))?.n.kids.at(-1);
  const hitBounds = () => {
    const box = bounds(help), hit = help.c.input.hitArea;
    return { x: box.x + hit.x / ratio, y: box.y + hit.y / ratio, w: hit.width / ratio, h: hit.height / ratio };
  };
  return { stage, page, content, root, bounds, hitBounds, help, arrange, Node, context, scale, ratio };
}

function contained(inner, outer, label) {
  const epsilon = 0.02;
  assert.ok(inner.x >= outer.x - epsilon && inner.x + inner.w <= outer.x + outer.w + epsilon, `${label} horizontal: ${JSON.stringify({ inner, outer })}`);
  assert.ok(inner.y >= outer.y - epsilon && inner.y + inner.h <= outer.y + outer.h + epsilon, `${label} vertical: ${JSON.stringify({ inner, outer })}`);
}

test('portrait guild headers reserve measured subtitle, room and full native 44px help without overlap', () => {
  for (const width of [320, 390, 430]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    for (const subtitle of [normalSubtitle, longSubtitle]) for (const live of [false, true]) {
      const { stage, page, bounds, hitBounds, help } = mount({ width, ratio, scale, subtitle, live });
      const [title, status, controls] = stage.header.kids;
      const titleBox = bounds(title), statusBox = bounds(status), controlsBox = bounds(controls), hit = hitBounds();
      assert.ok(statusBox.y >= titleBox.y + titleBox.h + 3.99, 'title and status keep physical 4px flow gap');
      assert.ok(hit.y >= statusBox.y + statusBox.h + 3.99, 'status never overlaps the full help touch area');
      assert.ok(controlsBox.y >= statusBox.y + statusBox.h + 3.99, 'room/help row follows the measured complete subtitle');
      assert.ok(hit.w >= 44 && hit.h >= 44);
      assert.ok(Math.abs(bounds(help).w - 28) < 0.02, 'native visual help remains 28px');
      for (const [label, box] of [['title', titleBox], ['status', statusBox], ['controls', controlsBox], ['help hit', hit]]) contained(box, bounds(stage), label);
      for (const spot of stage.spots) {
        if (spot.n === stage.header) continue;
        const box = bounds(spot.n);
        assert.ok(box.y >= controlsBox.y + controlsBox.h + 3.99, 'actual oi/Vr boss groups remain below the complete header');
        contained(box, bounds(stage), 'native boss group');
      }
      assert.ok(bounds(page.kids[1]).y >= bounds(stage).y + bounds(stage).h - 0.02, 'body starts after the expanded stage');
    }
  }
});

test('native guild header remains above background and settles without cumulative spot movement', () => {
  for (const contest of ['tienMinh', 'thanTuong']) for (const live of [false, true]) {
    const { stage, bounds, arrange } = mount({ contest, live, subtitle: longSubtitle });
    assert.equal(stage.kids.indexOf(stage.header), 1, 'opaque art background is attached before the header');
    const before = { height: stage.dh, spots: stage.spots.map((spot) => spot.y), header: bounds(stage.header) };
    for (let pass = 0; pass < 8; pass++) arrange();
    assert.deepEqual({ height: stage.dh, spots: stage.spots.map((spot) => spot.y), header: bounds(stage.header) }, before);
    const baseHeight = contest === 'thanTuong' ? live ? 318 : 257 : live ? 251.3 : 196;
    const added = stage.dh - baseHeight;
    assert.ok(added > 0);
    for (const spot of stage.spots) if (spot.n !== stage.header) assert.ok(Math.abs(spot.y - stage.headerYs.get(spot) - added) < 0.001, 'lower figure spots shift by the exact added stage height');
  }
});

test('idle guild subtitle wraps completely and the same native stack regrows after text changes', () => {
  const { stage, arrange, bounds } = mount({ width: 320 });
  const before = stage.dh;
  stage.headerStatus.text = longSubtitle.repeat(2);
  arrange();
  assert.ok(stage.headerStatus.rows > 2);
  assert.ok(stage.dh > before);
  const status = bounds(stage.headerStatus), controls = bounds(stage.header.kids.at(-1));
  assert.ok(status.y + status.h + 3.99 <= controls.y);
  stage.headerStatus.text = normalSubtitle;
  arrange();
  assert.ok(Math.abs(stage.dh - before) < 0.001, 'shorter subsequent subtitle releases the extra reservation');
});

test('pointer and landscape guild paths retain the existing fixed art-stage allocations', () => {
  for (const options of [{ touch: false }, { short: true }, { narrow: false }]) for (const live of [false, true]) {
    const { stage, help, bounds } = mount({ ...options, live });
    assert.equal(stage.header, undefined);
    assert.equal(stage.dh, live ? 318 : 257);
    const room = stage.spots.find((spot) => spot.n.kids.includes(help));
    assert.equal(room.y, live ? 63 : 56);
    assert.ok(Math.abs(bounds(help).w - (options.short || options.narrow === false ? 26 : 28)) < 0.02, 'original native icon size is retained');
  }
  assert.match(guild, /j\.touch && j\.narrow && !j\.short \? guildContestPortraitStage/);
});
