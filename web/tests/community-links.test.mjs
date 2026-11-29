import assert from "node:assert/strict";
import test from "node:test";
import { communityVisibilityKey, fetchCommunityLinks, safeCommunityUrl } from "../src/game/core/communityLinks.js";

test("community links are validated fail-closed before opening", () => {
  assert.equal(safeCommunityUrl("https://discord.gg/example"), "https://discord.gg/example");
  for (const value of ["", "http://discord.gg/example", "javascript:alert(1)", "//discord.gg/example", "https://user:pass@example.com", " https://discord.gg/example", `https://example.com/${"x".repeat(2048)}`]) {
    assert.equal(safeCommunityUrl(value), "", value);
  }
});

test("settings visibility cache key changes when optional community links arrive", () => {
  assert.equal(communityVisibilityKey(false, false), "0|0");
  assert.notEqual(communityVisibilityKey(false, false), communityVisibilityKey(true, false));
  assert.notEqual(communityVisibilityKey(true, false), communityVisibilityKey(true, true));
});

test("configured destinations remain readable after asynchronous config loading", async () => {
  let finishRequest;
  const pending = fetchCommunityLinks(() => new Promise((resolve) => { finishRequest = resolve; }));
  assert.equal(typeof finishRequest, "function");
  finishRequest({
    ok: true,
    json: async () => ({
      zalo_url: "https://zalo.me/g/configured",
      discord_url: "https://discord.gg/configured",
      rates: { secret: "not part of the projection" },
    }),
  });
  assert.deepEqual(await pending, {
    zalo: "https://zalo.me/g/configured",
    discord: "https://discord.gg/configured",
  });
});

test("failed or unsafe public configuration hides community buttons", async () => {
  assert.deepEqual(await fetchCommunityLinks(async () => ({ ok: false })), { zalo: "", discord: "" });
  assert.deepEqual(await fetchCommunityLinks(async () => ({ ok: true, json: async () => ({ zalo_url: "javascript:alert(1)", discord_url: "http://discord.gg/no" }) })), { zalo: "", discord: "" });
});
