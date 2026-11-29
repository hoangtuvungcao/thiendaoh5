import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(`../src/game/${path}`, import.meta.url), 'utf8');
const rank = read('windows/Rank.js');
const nav = read('core/nav.kd.js');
const layout = read('ui/node.kd.js');
const scroll = read('ui/scroll.kd.js');
const pop = read('ui/pop.kd.js');
const social = read('ui/social.kd.js');
const character = read('engine/char.kd.js');

function block(source, marker, from = 0) {
  const start = source.indexOf(marker, from);
  assert.ok(start >= 0, `missing production block: ${marker}`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    if (source[index] === '{') depth++;
    if (source[index] === '}' && --depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`unterminated production block: ${marker}`);
}

// Measured from the real 915x412 scene: k=1.62, two backing pixels per CSS
// pixel, camera [23.5,91,801,35], and all eight 44px hit areas clipped.
const capturedTabs = [101.81, 102.31, 95.81, 96.31, 105.81, 105.81, 122.81, 109.31];
const capturedButtonHeight = 29.97;
const pads = (value) => value === undefined ? [0, 0, 0, 0] : typeof value === 'number' ? Array(4).fill(value) : value.length === 2 ? [...value, ...value] : value;

function mount({ width = 915, ratio = 2, scale = 0.81, touch = true, short = true, buttonHeight = capturedButtonHeight, primary = false } = {}) {
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true; this.c = {};
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    placeY(value) { this.c.y = value; }
    paint() {}
  }
  const context = {
    d: { touch, short }, t: { narrow: short }, ee: ratio,
    N: { sky150: '#eee', sky200: '#ddd' }, ie: () => '#eee',
    B: Node, b: Node, l: Node, mt: pads, Wt: class {}, v: (value) => value < 1 ? 0 : value,
  };
  const scrollStart = scroll.indexOf('U = class e2 extends l {');
  vm.runInNewContext(`
    ${block(layout, 'function rt(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.R = class e2 extends l {
      static edgeOf = null;
      constructor(root, lay, spec) {
        super(root, lay); this.axis = spec.axis; this.content = new l(root, spec.content);
        this.pins = []; this.lists = []; this.pos = 0; this.target = null;
      }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      ${block(scroll, '  reveal(e3, t2 = false, n2 = false) {', scrollStart)}
      ${block(scroll, '  scrollTo(e3, t2 = false) {', scrollStart)}
      ${block(scroll, '  set(e3) {', scrollStart)}
      place() {}
      cull() {}
    };
    globalThis.Ue = ${block(nav, 'me = class extends b {').replace('me = ', '')};
    ${block(rank, 'function rankSubtabStrip(e2)')}
    ${block(rank, 'function rankGroupStrip(e2, t2, n2, r2)')}
    globalThis.mountStrip = rankSubtabStrip;
    globalThis.mountGroup = rankGroupStrip;
  `, context);
  Object.assign(Node.prototype, context.flex);
  const root = { k: ratio * scale };
  const strip = primary ? context.mountGroup(root, true, {}, 8) : context.mountStrip(root);
  const scroller = strip.kids[0];
  // This group is the production pill row's measured content from the scene.
  const pills = primary ? strip.row : strip.row.add(new Node(root, { dir: 'row', align: 'center', gap: 6 }));
  const widths = primary ? [70.2, 70.2, 70.2, 70.2, 70.2, 73.2] : capturedTabs;
  for (const tabWidth of widths) pills.add(new Node(root, { w: tabWidth / scale, h: buttonHeight / scale }));
  const availableWidth = (width - (primary ? 34 : 114)) / scale;
  strip.lay.w = availableWidth;
  strip.measure();
  strip.arrange(0, 0, availableWidth, strip.mh);
  const cssY = (node) => (node.y ?? 0) * scale + (node.parent ? cssY(node.parent) : 0);
  const camera = { y: cssY(scroller), h: scroller.h * scale };
  const hits = pills.kids.map((pill) => {
    const h = Math.max(44, pill.h * scale);
    return { y: cssY(scroller) + cssY(pill) + (pill.h * scale - h) / 2, h };
  });
  return { strip, scroller, camera, hits, pills };
}

test('short landscape rank camera contains all eight full-height tab hit areas', () => {
  for (const width of [740, 915]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    for (const buttonHeight of [capturedButtonHeight, 42, 50]) {
      const { camera, hits } = mount({ width, ratio, scale, buttonHeight });
      assert.equal(hits.length, 8);
      assert.ok(camera.h >= 46, `camera remains physical-size safe at ${width}/${ratio}/${scale}`);
      for (const hit of hits) {
        assert.ok(hit.y >= camera.y, 'top of every hit is inside the scroll camera');
        assert.ok(hit.y + hit.h <= camera.y + camera.h, 'bottom of every hit is inside the scroll camera');
      }
    }
  }
});

test('rank camera clearance remains correct after resizing the mounted native strip', () => {
  const { strip, scroller } = mount();
  for (const width of [626 / 0.81, 801 / 0.81, 626 / 0.81]) {
    strip.lay.w = width;
    strip.measure();
    strip.arrange(0, 0, width, strip.mh);
    assert.ok(scroller.h * 0.81 >= 46);
    assert.equal(scroller.w, width);
  }
  assert.match(rank, /M2\.subs\.add\(rankSubtabStrip\(r2\)\)/, 'the actual rank scene mounts the tested strip');
});

test('portrait and pointer-driven rank tabs retain their measured layout', () => {
  for (const options of [{ short: false }, { touch: false }]) {
    const { scroller, camera } = mount(options);
    assert.equal(scroller.lay.minH, undefined);
    assert.ok(Math.abs(camera.h - (capturedButtonHeight + 6 * 0.81)) < 0.001);
  }
});

test('390px portrait primary rank groups keep first and last hit areas reachable in the native horizontal strip', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    const { scroller, camera, hits, pills } = mount({ width: 390, ratio, scale, short: false, primary: true, buttonHeight: 61.6 });
    assert.equal(pills.kids.length, 6);
    assert.ok(scroller.max > 0, 'six full-size groups scroll rather than overflow centered outside the body');
    for (const hit of hits) {
      assert.ok(hit.y >= camera.y);
      assert.ok(hit.y + hit.h <= camera.y + camera.h + 0.001);
    }
    for (const group of pills.kids) {
      scroller.reveal(group, true);
      assert.ok(group.x - scroller.pos >= 0, 'selected group starts inside the camera');
      assert.ok(group.x + group.w - scroller.pos <= scroller.w + 0.001, 'selected group ends inside the camera');
    }
    assert.equal(scroller.pos, scroller.max, 'the last complete group is reachable at the scroll end');
  }
  assert.match(rank, /this\.seals = this\.add\(rankGroupStrip\(e2, t2,/);
  assert.match(rank, /M2\.seals\.row && e3 === c2\.group && Ee\(n2, \(\) => pe\(n2, true\)\)/, 'the real group watcher reveals the selected item after arrangement');
});

function podiumFixture({ width = 740, ratio = 2, scale = 0.81, short = true, touch = true, height = 190, columnWidthCSS = width === 740 ? 208.17 : 260, names = ['Audit00d6ba7', 'Nguyễn Thiên Đạo Anh Hùng', 'LongUnbrokenCharacterName0123456789'] } = {}) {
  class Node {
    constructor(root, lay = {}) {
      this.root = root; this.lay = { ...lay }; this.kids = []; this.shownV = true;
      this.c = { active: true, setScale(value) { this.scale = value; }, setAlpha() {}, setVisible() {} };
    }
    get k() { return this.root.k; }
    get shown() { return this.shownV; }
    set shown(value) { this.shownV = value; }
    add(child) { child.parent = this; this.kids.push(child); return child; }
    clear() { this.kids = []; }
    remove(child) { this.kids.splice(this.kids.indexOf(child), 1); }
    placeY(value) { this.c.y = value; }
    paint() {}
    setSkin() {}
    update() {}
  }
  class Text extends Node {
    constructor(root, lay, style, text = '') { super(root, lay); this.st = { ...style }; this.text = text; }
    get fontPx() { return this.st.px; }
    get boxW() { return Math.max(0, ...this.wrapped(this.text).map((line) => line.length * this.fontPx * 0.64)); }
    fontSizePx() { return this.fontPx; }
    style(style) { Object.assign(this.st, style); return this; }
    get t() { return { getWrappedText: (text) => this.wrapped(text) }; }
    wrapped(text) {
      const width = this.st.wrap ? this.st.wrap * this.k : Infinity, char = this.fontPx * 0.64;
      return text.split('\n').flatMap((line) => {
        const result = []; let next = '';
        for (const word of line.split(/(\s+)/)) {
          if (next.trim() && (next + word).length * char > width) { result.push(next.trimEnd()); next = ''; }
          for (const letter of word) {
            if (next.length * char + char > width && next) { result.push(next.trimEnd()); next = ''; }
            next += letter;
          }
        }
        return [...result, next.trimEnd()];
      });
    }
    intrinsic() {
      const lines = this.wrapped(this.text);
      return [Math.max(0, ...lines.map((line) => line.length * this.fontPx * 0.64 / this.k)), lines.length * this.fontPx * 1.2 / this.k];
    }
  }
  class Badge extends Node {
    constructor(root, lay, size = 18) { super(root, { w: size, h: size, ...lay }); }
  }
  class Figure extends Node {
    constructor(root, lay, face, size = 24) { super(root, { w: size, h: size, ...lay }); this.ready = Promise.resolve(); }
  }
  const root = { k: ratio * scale, tz: 1, dirty() {}, fs: (role) => ({ xs: 12, sm: 13, md: 14, xl: 16 }[role] ?? 14) * ratio };
  const context = {
    Node, Text, B: Node, I: class extends Node {}, R: Text, P: class extends Node {}, H: Badge, We: Badge, le: class extends Node {}, de: class extends Node {},
    Wt: class {}, mt: (value) => typeof value === 'string' ? '' : pads(value), K: Figure, J: class extends Figure {}, Y: class extends Figure {}, Ie: class extends Figure {},
    d: { short, touch, narrow: true }, f: { w: width }, ee: ratio,
    F: { title: '#111', body: '#333' }, N: { sky300: '#ddd' }, M: () => ({}), z: { xl: 12 },
    s: () => false, o: () => '', c: () => '', Ft: () => '', k: () => ({}), Me: () => [], Ne: () => 24,
    Qt() {}, Xt: 90, $t: () => undefined, V: () => '', L: () => '', He: () => '', te: () => '',
    S: { sect: () => 'Thái Hư Kiếm Tông', petName: () => '' }, r: { thaiHu: { colors: { accent: '#111' } } },
    X: { card: 'xl', cardTall: 'sm', cardSub: 'xs' }, ie: (value) => value, Lt: '#111',
    p: { name: 'mine' }, Yt: 0, setTimeout: (callback) => callback(), Fe() {},
    Gt: 1.15, Kt: 1.24, Z: (_root, size) => size, W() {},
    O: Text, C: () => ratio, ae: (value) => value,
  };
  vm.runInNewContext(`
    ${block(layout, 'function rt(e4, t2, n2, r2)')}
    globalThis.flex = { ${['  intrinsic() {', '  measure() {', '  arrange(e4, t2, n2, r2) {'].map((marker) => block(layout, marker)).join(',\n')} };
    globalThis.U = ${block(pop, 'L = class extends O {').replace('L = ', '')};
  `, context);
  Object.assign(Node.prototype, context.flex);
  // Run the actual social Y -> mt value cell and actual realm badge. The old
  // always-resetting Cell.fitTo test double hid a stale native wrap/cache bug.
  vm.runInNewContext(`
    globalThis.NativeRealmBadge = (() => {
      const P = Node, K = Node, A = Node, I = () => '', ee = value => value;
      const f = value => value, m = () => false, t = {}, N = { pill: 99 };
      return ${block(character, 'Ne = class extends P {').replace('Ne = ', '')};
    })();
    globalThis.ht = (() => {
      const M = Node, R = U, A = Text, Ie = NativeRealmBadge, O = { title: '#111', body: '#333' };
      const ce = value => value, w = { realm: () => 'Hợp\u00a0Thể' }, le = value => value, lt = () => '#111';
      const v = key => key, he = 'test', b = d, et = () => 'realm';
      const nt = value => ({ realm: value, layer: 8 }), T = () => 'Hợp\u00a0Thể Bát\u00a0Trọng';
      const L = (font, text) => text.length * Number(font.match(/([\\d.]+)px/)[1]) * 0.64;
      ${block(social, 'function pt(e2, t2, n2, r2 = 0.8)')}
      var ${block(social, 'mt = class extends M {')};
      return ${block(social, 'Y = class extends M {').replace('Y = ', '')};
    })();
  `, context);
  const scrollStart = scroll.indexOf('U = class e2 extends l {');
  context.l = Node;
  context.v = (value) => value < 1 ? 0 : value;
  vm.runInNewContext(`
    globalThis.he = class e2 extends l {
      static edgeOf = null;
      constructor(root, lay, spec) { super(root, lay); this.axis = 'y'; this.content = new l(root, spec.content); this.pins = []; this.lists = []; this.pos = 0; this.target = null; }
      ${block(scroll, '  intrinsic() {', scrollStart)}
      ${block(scroll, '  arrange(t2, n2, r2, i2) {', scrollStart)}
      place() {}
      cull() {}
    };
    globalThis.qt = ${block(rank, 'qt = class extends B {').replace('qt = ', '')};
    globalThis.en = ${block(rank, 'en = class extends B {').replace('en = ', '')};
    ${block(rank, 'function rankPodiumHost(e2, t2, n2, r2)')}
    ${block(rank, 'function rankListRowHeight(e2, t2)')}
    ${block(rank, 'function rankBindRow(e2, t2, n2, r2, i2)')}
    globalThis.mountPodium = rankPodiumHost;
    globalThis.rowHeight = rankListRowHeight;
    globalThis.bindRow = rankBindRow;
  `, context);
  const host = new Node(root, { dir: 'col', align: 'stretch' });
  const podium = context.mountPodium(host, root, false, false);
  for (const [index, name] of names.entries()) podium.add(new context.en(root, { name, sect: 'thaiHu', value: 6 }, index + 1, 'realm', false));
  const columnWidth = columnWidthCSS / scale;
  host.lay.w = columnWidth;
  for (let pass = 0; pass < 4; pass++) { host.measure(); host.arrange(0, 0, columnWidth, height / scale); }
  // Native scroll content has its own camera, rather than a node parent.
  return { host, podium, root, context, scroller: host.kids[0], scale };
}

test('all three populated 740px and 915px podium cards keep complete names and two native realm lines', () => {
  for (const width of [740, 915]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    const { podium, scroller } = podiumFixture({ width, ratio, scale, height: width === 740 ? 190 : 252.98 });
    assert.equal(podium.kids.length, 3);
    for (const [index, card] of podium.kids.entries()) {
      assert.equal(card.name.max, 0, 'compact card keeps the complete player name');
      const realm = card.cell.kids[0].tx;
      assert.equal(realm.rows, 2, `actual social realm keeps two complete lines after initial unknown-width measure: ${JSON.stringify({ width, ratio, scale, wrapW: realm.wrapW, cellW: card.cell.w })}`);
      assert.ok(realm.w * scale >= 60, 'realm has readable word width rather than a character column');
      assert.ok(card.text.y + card.text.h + 4 / scale <= card.cell.y, `school/name block ends before realm: ${JSON.stringify({ ratio, scale, y: card.text.y, h: card.text.h, realmY: card.cell.y, cardH: card.h })}`);
      assert.ok(card.cell.y + card.cell.h * card.cell.c.scale <= card.h, `complete realm stays in its own card: ${JSON.stringify({ ratio, scale, y: card.cell.y, h: card.cell.h, cellScale: card.cell.c.scale, cardH: card.h })}`);
      assert.ok(card.h * scale < 180, 'a normal two-line realm does not create a tall character column');
      if (index > 0) assert.ok(card.y >= podium.kids[index - 1].y + podium.kids[index - 1].h + 9, 'all populated cards are separated');
    }
    assert.ok(scroller.max > 0, 'three full populated cards use the native vertical scroll');
    const last = podium.kids.at(-1);
    assert.ok(last.y + last.h - scroller.max <= scroller.h + 0.001, 'scrolling to the end exposes the full third card');
    assert.ok(podium.kids[2].name.rows > 2, 'the long unbroken name exercises more than two lines');
  }
});

test('915px captured native podium reserves the school and both realm lines in all three cards', () => {
  // Actual 915x412 scene: the 260.01px column receives 252.98px vertically.
  // Normal names and the real long sect expose cards 2/3, without oversized cards.
  const { podium, scale } = podiumFixture({ width: 915, height: 252.98, columnWidthCSS: 260.01, names: ['TrườngPhong1', 'BạchLongĐạo2', 'VôCựcThiên3'] });
  for (const [index, card] of podium.kids.entries()) {
    const school = card.sub.kids[0].kids.at(-1);
    const geometry = JSON.stringify({ index: index + 1, school: school.text, textBottomCSS: (card.text.y + card.text.h) * scale, realmYCSS: card.cell.y * scale, cardHeightCSS: card.h * scale });
    assert.equal(card.cell.kids[0].tx.rows, 2, 'the production social realm retains both native lines');
    assert.ok(card.text.y + card.text.h + 4 / scale <= card.cell.y, `name and school finish before the realm: ${geometry}`);
    assert.ok(card.cell.y + card.cell.h * card.cell.c.scale <= card.h, `both realm lines remain inside their card: ${geometry}`);
  }
});

test('real podium realm wrapping recovers from provisional and genuine narrow measurements', () => {
  for (const width of [740, 915]) for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 0.85, 1.1]) {
    const { podium } = podiumFixture({ width, ratio, scale });
    const actualWidth = (width === 740 ? 208.17 : 260.01) / scale - 10;
    for (const card of podium.kids) {
      const initialHeight = card.compactHeight(actualWidth);
      const realm = card.cell.kids[0].tx;
      for (const width of [1, actualWidth, 64 / scale, actualWidth, 1, actualWidth]) {
        for (let pass = 0; pass < 3; pass++) {
          const height = card.compactHeight(width);
          card.lay.w = width; card.lay.h = height;
          card.measure(); card.arrange(0, 0, width, height);
        }
        if (width === actualWidth) {
          assert.equal(realm.rows, 2, 'the actual mt.fitTo cache releases its old 10px wrap');
          assert.ok(realm.w * scale >= 60);
          assert.equal(card.compactHeight(actualWidth), initialHeight, 'the final reservation returns to the original readable height');
        }
      }
    }
  }
});

test('portrait and pointer podiums retain their existing direct layout', () => {
  for (const options of [{ width: 390, short: false }, { width: 740, touch: false }, { width: 915, touch: false }]) {
    const { host, podium } = podiumFixture(options);
    assert.equal(host.kids[0], podium, 'no new scroller is added outside compact touch landscape');
    assert.equal(podium.kids[0].name.max, 2);
  }
});

test('mounted podium names, school and native realm labels rewrap after 740 to 915 and back', () => {
  const { host, podium, scroller, context, scale } = podiumFixture();
  for (const width of [915, 740, 915, 740]) {
    context.f.w = width;
    const columnWidth = (width === 740 ? 208.17 : 260.01) / scale;
    host.lay.w = columnWidth;
    // Exercise the actual mounted host's native measure/arrange lifecycle.
    // Giving every 915px card the entire column height hid the original defect.
    for (let pass = 0; pass < 4; pass++) { host.measure(); host.arrange(0, 0, columnWidth, (width === 740 ? 190 : 252.98) / scale); }
    for (const card of podium.kids) {
      const school = card.sub.kids[0].kids.at(-1);
      assert.equal(card.name.max, 0);
      assert.equal(school.wrapW, card.name.wrapW, 'the school label receives the same current text width after each resize');
      assert.equal(card.cell.kids[0].tx.rows, 2, 'every native realm stays readable after a mode/width change');
      assert.ok(card.text.y + card.text.h + 4 / scale <= card.cell.y, 'the mounted card reserves its current text height before the realm');
      assert.ok(card.cell.y + card.cell.h * card.cell.c.scale <= card.h, 'both realm lines remain inside their measured card after resizing');
    }
    assert.ok(scroller.max > 0);
    const last = podium.kids.at(-1);
    assert.ok(last.y + last.h - scroller.max <= scroller.h + 0.001, 'the full third card is reachable after each mounted resize');
  }
});

test('short landscape virtual pitch and native rows share room for both realm lines and tie clearance', () => {
  for (const ratio of [1, 2, 3]) for (const scale of [0.6, 0.81, 1.1]) {
    const { context, root } = podiumFixture({ ratio, scale });
    const pitch = context.rowHeight(root, null);
    const row = { root, bind() {}, plate: { lay: {} }, line: { lay: {}, tie: { parent: { lay: {} } } } };
    context.bindRow(row, {}, 1, {}, pitch);
    assert.equal(row.plate.lay.minH, pitch);
    assert.equal(row.line.lay.minH, pitch);
    assert.equal(row.line.tie.parent.lay.gap * scale, 4);
    const trailingHeight = (root.fs('md') * 2.3 + root.fs('xs') * 1.25) / root.k + row.line.tie.parent.lay.gap;
    assert.ok(pitch >= trailingHeight + 4 / scale, 'realm, tie and outside clearance fit within one virtual row');
  }
  assert.match(rank, /f2 = rankListRowHeight\(this\.root, this\.M\)/, 'page capacity uses the same pitch as rendering');
  assert.match(rank, /h2 = rankListRowHeight\(r2, A2\).*size: h2/);
});
