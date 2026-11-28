import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import { purchaseRequestId, shopEntryAvailable, shopAvailabilityMessage } from "../src/game/core/shopPurchase.js";

const items = readFileSync(new URL("../src/game/data/itemsAndEquipmentCatalog.js", import.meta.url), "utf8");
const kd = readFileSync(new URL("../src/game/core/kd.kd.js", import.meta.url), "utf8");
const net = readFileSync(new URL("../src/game/network/net.js", import.meta.url), "utf8");

function method(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1);
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  assert.fail("Method was not closed");
}

test("shop availability fails closed until the server publishes supported entries", () => {
  for (const shop of [undefined, {}, { loaded: true }, { availableIds: null }, { availableIds: "hoPhu" }]) {
    assert.equal(shopEntryAvailable(shop, "hoPhu"), false);
  }
  assert.equal(shopEntryAvailable({ availableIds: ["hoPhu"] }, "hoPhu"), true);
  assert.equal(shopEntryAvailable({ availableIds: ["hoPhu"] }, "quyTruongThanh"), false);
  assert.equal(shopEntryAvailable({ availableIds: [null] }, null), false);
});

test("new purchase confirmations have distinct IDs compatible with durable receipts", () => {
  const ids = new Set(Array.from({ length: 100 }, purchaseRequestId));
  assert.equal(ids.size, 100);
  for (const id of ids) assert.match(id, /^[A-Za-z0-9_-]{8,96}$/);
});

test("the native availability notice explains both supported and locked catalog counts", () => {
  const availableIds = Array.from({ length: 226 }, (_, n) => `entry-${n}`);
  const message = shopAvailabilityMessage({ availableIds, unavailableCount: 245 });
  assert.match(message, /226 mặt hàng/);
  assert.match(message, /245 gói khác/);
  assert.match(message, /chưa đủ quy tắc quyền lợi/);
  assert.match(message, /chưa thể mua/);
  for (const shop of [undefined, {}, { availableIds }, { availableIds, unavailableCount: 0 }, { availableIds, unavailableCount: -1 }, { availableIds, unavailableCount: 1.5 }]) {
    assert.equal(shopAvailabilityMessage(shop), "");
  }
});

test("the native catalog filters unsupported products including dynamic packs", () => {
  const context = {
    z: { sec: 0 }, Bm: () => null, qm: () => [{ id: "pack:unsupported" }],
    It: [
      { id: "hoPhu", tab: "gear", give: {}, vip: 0 },
      { id: "unsupported", tab: "gear", give: {}, vip: 0 },
    ],
    V: { shop: { availableIds: ["hoPhu"], buys: {} }, geoOff: [] },
    A: {}, xi: () => true, Hm: () => true, kn: () => 100,
    oi: () => 0, fh: () => true, ph: () => false, ai: () => false,
    Vm: () => false, shopEntryAvailable,
  };
  vm.runInNewContext(`${method(items, "function Ym(e2)")}\nglobalThis.shelf = Ym;`, context);
  assert.deepEqual(Array.from(context.shelf("gear"), (entry) => entry.id), ["hoPhu"]);
  context.V.shop = {};
  assert.equal(context.shelf("gear").length, 0);
});

test("native purchase retries reuse one ID and the next confirmation receives another", () => {
  const sends = [], retries = [];
  let nextId = 0;
  const context = {
    oh: () => 0, gh: () => 1000, Gm: () => null, es: () => {},
    purchaseRequestId: () => `request-${++nextId}`,
    B: (kind, data) => sends.push({ kind, data }),
  };
  vm.runInNewContext(`globalThis.buy = function ${method(items, "buy(e2, t2, n2)")};`, context);
  const model = { p: { run: (retry) => { retries.push(retry); retry(); } } };
  context.buy.call(model, { id: "hoPhu" }, 2, "khoa");
  retries[0]();
  context.buy.call(model, { id: "hoPhu" }, 2, "khoa");
  assert.equal(sends[0].kind, "shopBuy");
  assert.equal(sends[0].data.requestId, sends[1].data.requestId);
  assert.notEqual(sends[0].data.requestId, sends[2].data.requestId);
  assert.equal(sends[0].data.qty, 2);
});

test("native Kỳ Duyên token purchases reuse an ID across retry callbacks", () => {
  const sends = [], retries = [];
  let nextId = 0;
  const context = {
    k: { wallet: { khoa: 1000 }, shop: { buys: {} } },
    b: { sfx() {} }, a() { assert.fail("unexpected insufficient funds"); }, C: () => "",
    purchaseRequestId: () => `kd-token-${++nextId}`,
    M: (kind, data) => sends.push({ kind, data }),
  };
  vm.runInNewContext(`globalThis.buy = function ${method(kd, "buy(e2 = 1)")};`, context);
  const model = { khoa: { KE: { id: "kdThiemKhoa", price: 20 }, left: 5 },
    buyP: { run: (retry) => { retries.push(retry); retry(); } } };
  context.buy.call(model, 2);
  retries[0]();
  context.buy.call(model, 1);
  assert.equal(sends[0].data.requestId, sends[1].data.requestId);
  assert.notEqual(sends[0].data.requestId, sends[2].data.requestId);
  assert.equal(sends[0].data.pay, "khoa");
  assert.equal(sends[0].data.qty, 2);
});

test("topup ticket purchases preserve an ID for a repeated send callback", () => {
  const sends = [], retries = [];
  let nextId = 0;
  const context = {
    purchaseRequestId: () => `topup-ticket-${++nextId}`,
    Xp: { run: (send) => { retries.push(send); send(); return true; } },
    yp() {},
    $: (kind, data) => sends.push({ kind, data }),
  };
  vm.runInNewContext(`${method(net, "Zp = (e2, t2) =>")}\nglobalThis.buy = Zp;`, context);
  assert.equal(context.buy("p100", () => false), true);
  retries[0]();
  context.buy("p100", () => false);
  assert.equal(sends[0].kind, "shopBuy");
  assert.equal(sends[0].data.requestId, sends[1].data.requestId);
  assert.notEqual(sends[0].data.requestId, sends[2].data.requestId);
  assert.equal(sends[0].data.entry, "p100");
  assert.equal(sends[0].data.pay, "phieu");
  assert.equal(sends[0].data.qty, 1);
});

test("limited offers preserve an ID for a repeated send callback", () => {
  const sends = [], retries = [];
  let nextId = 0;
  const context = {
    T: { welfare: { offers: [] } },
    Ht: () => false,
    purchaseRequestId: () => `limited-offer-${++nextId}`,
    Vm: { on: false, run: (send) => { retries.push(send); send(); } },
    Nm() {}, km: (entry) => entry.pay[0],
    $: (kind, data) => sends.push({ kind, data }),
  };
  vm.runInNewContext(`${method(net, "function Hm(e2)")}\nglobalThis.buy = Hm;`, context);
  const offer = { k: "starter", e: { id: "starter-1", pay: ["ngoc"] } };
  context.buy(offer);
  retries[0]();
  context.buy(offer);
  assert.equal(sends[0].kind, "shopBuy");
  assert.equal(sends[0].data.requestId, sends[1].data.requestId);
  assert.notEqual(sends[0].data.requestId, sends[2].data.requestId);
  assert.equal(sends[0].data.entry, "starter-1");
  assert.equal(sends[0].data.pay, "ngoc");
  assert.equal(sends[0].data.qty, 1);
});
