import assert from "node:assert/strict";
import test from "node:test";
import { csvText, integer, adminItemQuantity, parseStarterItems, orderState, parseGiftItems, communityUrl, communityConfigPayload, rowKey, sepayConfigDraft, sepayConfigPayload, sepayWebhookEndpoint } from "../src/admin/adminUtils.js";

test("admin numbers reject fractions, NaN, negative grants and unsafe integers", () => {
  assert.equal(integer("42", "Số lượng", 1, 100), 42);
  for (const value of ["bad", 0, -1, 1.5, 101, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => integer(value, "Số lượng", 1, 100));
  }
});

test("gift item input validates catalog identity and positive quantity", () => {
  const items = [{ id: "hoiKhiDan" }, { id: "ngungThanDan" }];
  assert.deepEqual(parseGiftItems("hoiKhiDan:20, ngungThanDan:1", items), [{ id: "hoiKhiDan", qty: 20 }, { id: "ngungThanDan", qty: 1 }]);
  assert.deepEqual(parseGiftItems("", items), []);
  assert.deepEqual(parseGiftItems("hoiKhiDan:10000", items), [{ id: "hoiKhiDan", qty: 10000 }]);
  for (const value of ["missing:5", "hoiKhiDan:-1", "hoiKhiDan:0", "hoiKhiDan:1.5", "hoiKhiDan:10001", "hoiKhiDan:2:3"]) assert.throws(() => parseGiftItems(value, items));
});

test("community links allow blank to hide and require safe HTTPS destinations", () => {
  assert.deepEqual(communityConfigPayload({ zalo_url: " https://zalo.me/g/example ", discord_url: "" }), {
    zalo_url: "https://zalo.me/g/example",
    discord_url: "",
  });
  for (const value of ["javascript:alert(1)", "//discord.gg/example", "http://discord.gg/example", "https://user:pass@example.com", "x".repeat(2049)]) {
    assert.throws(() => communityUrl(value), /HTTPS|hợp lệ|ký tự/);
  }
});

test("admin grants and starter items share the authoritative 10,000 item cap", () => {
  assert.equal(adminItemQuantity("10000"), 10000);
  assert.equal(adminItemQuantity(1), 1);
  for (const qty of [0, -1, 1.5, 10001, Infinity, "bad"]) assert.throws(() => adminItemQuantity(qty));
  const catalog = [{ id: "hoiKhiDan" }];
  assert.deepEqual(parseStarterItems('[{"id":"hoiKhiDan","qty":10000}]', catalog), [{ id: "hoiKhiDan", qty: 10000 }]);
  assert.deepEqual(parseStarterItems("[]", catalog), []);
  for (const value of ['{}', 'null', '[null]', 'invalid', '[{"id":"missing","qty":1}]', '[{"id":"hoiKhiDan","qty":10001}]', '[{"id":"hoiKhiDan","qty":"2"}]']) assert.throws(() => parseStarterItems(value, catalog));
  assert.equal(integer(1000000, "Linh thạch"), 1000000, "resource currencies retain their existing limits");
});

test("payment state honors expiry and delivered orders remain completed", () => {
  assert.equal(orderState({ status: "pending", expires_at: 200 }, 100), "pending");
  assert.equal(orderState({ status: "pending", expires_at: 100 }, 100), "expired");
  assert.equal(orderState({ status: "paid", delivered: true, expires_at: 0 }, 100), "delivered");
  assert.equal(orderState({ status: "paid", expires_at: 200 }, 100), "paid");
});

test("SePay drafts whitelist public fields with the same defaults as the server", () => {
  const defaults = sepayConfigDraft();
  assert.equal(defaults.topupMultiplier, 1);
  assert.equal(defaults.firstTopupMultiplier, 2);
  assert.equal(defaults.authMode, "hmac");
  const draft = sepayConfigDraft({ ...defaults, secret: "must-not-read-back", hasSecret: true, webhookPath: "/private", lastWebhookStatus: "paid", authMode: "api_key" });
  assert.deepEqual(Object.keys(draft), ["enabled", "bank", "account", "subAccount", "prefix", "memoPrefix", "topupMultiplier", "firstTopupMultiplier", "authMode"]);
  assert.equal(draft.authMode, "api_key");
  assert.ok(!JSON.stringify(draft).includes("must-not-read-back"));
});

test("SePay validates settings and preserves a saved secret when the password is blank", () => {
  const draft = { ...sepayConfigDraft(), enabled: true, bank: " MBBank ", account: " VA_123-45 ", subAccount: " SUB.1 ", prefix: " kp ", memoPrefix: " NAP ", topupMultiplier: "3", firstTopupMultiplier: "2" };
  const kept = sepayConfigPayload(draft, "   ", true);
  assert.equal(kept.bank, "MBBank");
  assert.equal(kept.account, "VA_123-45");
  assert.equal(kept.prefix, "KP");
  assert.equal(kept.topupMultiplier, 3);
  assert.equal(kept.firstTopupMultiplier, 2);
  assert.equal(Object.hasOwn(kept, "secret"), false);
  assert.equal(sepayConfigPayload(draft, "  rotation-only-key  ").secret, "rotation-only-key");
  assert.throws(() => sepayConfigPayload(draft, "", false), /ngân hàng, số tài khoản và khóa/);
  assert.throws(() => sepayConfigPayload({ ...draft, account: "" }, "rotation-only-key"));
  assert.throws(() => sepayConfigPayload({ ...draft, bank: "" }, "rotation-only-key"));
  assert.doesNotThrow(() => sepayConfigPayload({ ...sepayConfigDraft(), enabled: false }));
});

test("SePay rejects invalid bank identifiers, secrets and multiplier boundaries before saving", () => {
  const draft = { ...sepayConfigDraft(), bank: "MBBank", account: "123456", enabled: true };
  for (const invalid of [
    { bank: "Ngân hàng" }, { bank: "B".repeat(65) }, { account: "12 34" }, { subAccount: "a/b" },
    { prefix: "1KP" }, { prefix: "KP2" }, { prefix: "K_P" }, { prefix: "A".repeat(9) }, { memoPrefix: "x\ny" },
    { memoPrefix: "x".repeat(65) }, { authMode: "query" }, { topupMultiplier: "" },
    { topupMultiplier: "NaN" }, { topupMultiplier: Infinity }, { topupMultiplier: 0 },
    { topupMultiplier: 1.5 }, { firstTopupMultiplier: 1001 },
  ]) assert.throws(() => sepayConfigPayload({ ...draft, ...invalid }, "test-only-secret"), JSON.stringify(invalid));
  for (const secret of ["short", "s".repeat(513), "eight\ncharacters"]) assert.throws(() => sepayConfigPayload(draft, secret));
  assert.doesNotThrow(() => sepayConfigPayload({ ...draft, topupMultiplier: 1, firstTopupMultiplier: 1000 }, "test-only-secret"));
});

test("SePay webhook URLs stay on the admin origin without credentials or secret queries", () => {
  const endpoint = sepayWebhookEndpoint("https://user:password@game.example/admin?secret=hidden#private");
  assert.deepEqual(endpoint, { url: "https://game.example/api/payments/sepay/webhook", publicHttps: true });
  for (const path of ["https://evil.invalid/hook", "//evil.invalid/hook", "/api/payments/sepay/webhook?secret=hidden", "/api/payments/../admin"]) {
    assert.equal(sepayWebhookEndpoint("https://game.example", path).url, endpoint.url);
  }
  assert.equal(sepayWebhookEndpoint("https://game.example:8443", "/api/payments/custom-hook").url, "https://game.example:8443/api/payments/custom-hook");
  for (const origin of ["http://game.example", "https://localhost", "https://admin.localhost", "https://game.local", "https://127.0.0.1", "https://10.2.3.4", "https://192.168.1.2", "https://172.31.5.9", "https://169.254.1.2", "https://100.64.1.2", "https://[::1]", "https://[fd00::1]", "https://[fe80::1]", "https://[::ffff:127.0.0.1]"]) {
    assert.equal(sepayWebhookEndpoint(origin).publicHttps, false, origin);
  }
  assert.equal(sepayWebhookEndpoint("https://[2001:4860:4860::8888]").publicHttps, true);
});

test("CSV escapes quotes/newlines and neutralizes spreadsheet formulas", () => {
  const text = csvText([{ name: '=HYPERLINK("https://invalid")', note: "line1\nline2" }], [{ key: "name", label: "Tên" }, { key: "note", label: "Ghi chú" }]);
  assert.match(text, /^\uFEFF"Tên","Ghi chú"\r\n/);
  assert.match(text, /"'=HYPERLINK\(""https:\/\/invalid""\)"/);
  assert.match(text, /"line1\nline2"/);
  assert.equal(rowKey({ account_id: 15 }), "15");
  for (const value of [" =1+1", "\t+SUM(1)", "\rformula", "\n@SUM(1)"]) {
    const output = csvText([{ value }], [{ key: "value", label: "V" }]);
    assert.ok(output.split("\r\n")[1].startsWith('"\''));
  }
});
