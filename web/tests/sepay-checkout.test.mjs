import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source = readFileSync(new URL('../src/game/plugins/sepayWindow.js', import.meta.url), 'utf8')
  .replace(/^import .*;\n/gm, '')
  .replace(/^export /gm, '') + '\nglobalThis.checkout = sepayWindow;';
const settle = () => new Promise(resolve => setImmediate(resolve));
const pendingOrder = (extra = {}) => ({
  code: 'KP0123456789ABCDEF', status: 'pending', delivered: false,
  bank: 'Vietcombank', account: '123456789', memo: 'KP0123456789ABCDEF',
  amount: 20000, phieu: 60, bonusPhieu: 60, expiresAt: Date.now() + 900000,
  qr: true, ...extra,
});

function fixture(fetch, viewportWidth = 1440) {
  const nodes = [], timers = new Map(), copied = [], revoked = [], calls = [];
  let counter = 0, dispose;
  class Node {
    constructor(root, layout, config, value) { this.children = []; this.layout = layout; this.shown = true; this.text = value || ''; this.options = config || {}; this.textStyle = typeof config === 'object' ? config : {}; nodes.push(this); }
    add(node) { this.children.push(node); return node; }
    style(value) { Object.assign(this.textStyle, value); }
    arrange(x, y, width, height) { this.bounds = { x, y, width, height }; }
    set(value) { Object.assign(this.options, value); }
    src(key, url) { this.image = { key, url }; }
  }
  class Button extends Node {
    constructor(root, layout, config, callback) { super(root, layout, config); this.callback = callback; }
  }
  const context = {
    sessionToken: { get: () => 'fixture-player-token' }, serverTarget: { url: '' },
    Column: Node, Text: Node, Panel: Node, Picture: Node, CurrencyReward: Node, Button,
    ink: {}, viewport: { narrow: false }, player: { wallet: {} }, openWindow() {}, send() {},
    Date, Math, String, Number, Set, AbortController,
    URL: { createObjectURL: () => 'blob:fixture-qr', revokeObjectURL: value => revoked.push(value) },
    setTimeout(callback, delay) { const id = ++counter; timers.set(id, { callback, delay }); return id; },
    clearTimeout(id) { timers.delete(id); },
    setInterval(callback, delay) { const id = ++counter; timers.set(id, { callback, delay, interval: true }); return id; },
    clearInterval(id) { timers.delete(id); },
    navigator: { clipboard: { writeText: async value => copied.push(value) } },
    document: { hidden: false }, window: { innerWidth: viewportWidth },
    fetch: async (url, options) => { calls.push({ url, options }); return fetch(url, options); },
  };
  vm.runInNewContext(source, context);
  context.checkout.make({
    root: { fs: () => 14 }, body: { content: new Node() }, foot: new Node(),
    inner: () => 600, onDispose(callback) { dispose = callback; },
  });
  return { nodes, timers, copied, revoked, calls, dispose: () => dispose(),
    button: label => nodes.find(node => node instanceof Button && node.options.text === label),
    text: () => nodes.map(node => node.text).join('\n'),
  };
}
const json = data => ({ ok: true, json: async () => structuredClone(data) });
const png = () => ({ ok: true, blob: async () => ({ type: 'image/png' }) });

test('checkout keeps authenticated requests scoped and copies the actual virtual receiving account', async () => {
  const f = fixture(async url => url.endsWith('/qr') ? png() : json(pendingOrder({ account: 'VA987654321', bankAccount: '123456789', subAccount: 'VA987654321' })));
  await settle();
  assert.match(f.text(), /Tài khoản nhận \/ VA: VA987654321/);
  assert.match(f.text(), /Tài khoản chính: 123456789/);
  await f.button('Chép số tài khoản').callback();
  assert.deepEqual(f.copied, ['VA987654321']);
  for (const { url, options } of f.calls) {
    assert(url.startsWith('/api/payments/sepay/orders'));
    assert.equal(options.headers.Authorization, 'Bearer fixture-player-token');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    assert.equal(options.cache, 'no-store');
  }
  assert(f.nodes.some(node => node.image?.url === 'blob:fixture-qr'));
  f.dispose();
  assert.deepEqual(f.revoked, ['blob:fixture-qr']);
  assert.equal(f.timers.size, 0);
});

test('failed QR retains transfer details and manual checking retries the QR without a second order', async () => {
  let qrRequests = 0;
  const f = fixture(async (url, options) => {
    if (url.endsWith('/qr')) return ++qrRequests === 1 ? { ok: false, json: async () => ({}) } : png();
    return json(pendingOrder());
  });
  await settle();
  assert.match(f.text(), /Chưa tải được QR/);
  assert.match(f.text(), /Số tài khoản: 123456789/);
  assert.equal(f.button('Chép nội dung').shown, true);
  await f.button('Kiểm tra thanh toán').callback();
  await settle();
  assert.equal(qrRequests, 2);
  assert.equal(f.calls.filter(call => call.options.method === 'POST').length, 1);
  assert(f.nodes.some(node => node.image?.url === 'blob:fixture-qr'));
  f.dispose();
});

test('closing checkout aborts its request and ignores a late create response', async () => {
  let complete;
  const f = fixture(() => new Promise(resolve => { complete = resolve; }));
  await settle();
  const signal = f.calls[0].options.signal;
  f.dispose();
  assert.equal(signal.aborted, true);
  complete(json(pendingOrder()));
  await settle();
  assert.equal(f.calls.length, 1);
  assert.equal(f.timers.size, 0);
  assert.doesNotMatch(f.text(), /Số tài khoản: 123456789/);
});

test('expiry hides the QR and prevents showing an expired code as payable', async () => {
  const f = fixture(async () => json(pendingOrder({ expiresAt: Date.now() - 1000 })));
  await settle();
  assert.match(f.text(), /Đã hết thời gian chuyển khoản/);
  assert.match(f.text(), /Không chuyển thêm tiền vào mã này/);
  assert.equal(f.calls.filter(call => call.url.endsWith('/qr')).length, 0);
  f.dispose();
});

test('phone checkout stacks transfer details below QR even if the game viewport has not refreshed', async () => {
  const f = fixture(async url => url.endsWith('/qr') ? png() : json(pendingOrder()), 390);
  await settle();
  const qr = f.nodes.find(node => node.options === 'sepay-qr');
  const qrHost = f.nodes.find(node => node.children.includes(qr));
  const main = f.nodes.find(node => node.children.includes(qrHost));
  assert.equal(main.layout.dir, 'col');
  assert.equal(main.layout.align, 'stretch');
  assert.equal(qrHost.layout.align, 'center');
  const bank = f.nodes.find(node => typeof node.text === 'string' && node.text.startsWith('Ngân hàng:'));
  const info = f.nodes.find(node => node.children.includes(bank));
  assert.equal(info.layout.w, undefined, 'a width captured before the game resize must not push transfer details offscreen');
  bank.arrange(0, 0, 300, 20);
  assert.equal(bank.textStyle.wrap, 300);
  bank.arrange(0, 0, 180, 40);
  assert.equal(bank.textStyle.wrap, 180, 'text wraps to the width actually assigned after resize');
  f.dispose();
});

test('a failed create can be retried and successful payment stops automatic polling', async () => {
  let attempts = 0;
  const f = fixture(async () => ++attempts === 1
    ? { ok: false, json: async () => ({ error: 'Dịch vụ tạm bận' }) }
    : json(pendingOrder({ status: 'paid', delivered: true, qr: false })));
  await settle();
  assert.match(f.text(), /Dịch vụ tạm bận/);
  await f.button('Thử tạo lại đơn').callback();
  await settle();
  assert.match(f.text(), /Thanh toán thành công/);
  assert.equal([...f.timers.values()].filter(timer => !timer.interval).length, 0);
  assert.equal(f.calls.length, 2);
  f.dispose();
});
