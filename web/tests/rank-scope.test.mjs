import assert from "node:assert/strict";
import test from "node:test";
import { rankScopeNotice } from "../src/game/data/rankScope.js";

test("local rank boards are not presented as cross-server competitions", () => {
  assert.match(rankScopeNotice({ scope: "local", recorded: true }, "live"), /không phải liên máy chủ/);
  assert.match(rankScopeNotice({ scope: "local", recorded: true }, "done"), /trên máy chủ này/);
  assert.equal(rankScopeNotice(undefined, "live"), "");
  assert.equal(rankScopeNotice({ scope: "cross" }, "live"), "");
});

test("unrecorded history never promises reconstructed standings or rewards", () => {
  const notice = rankScopeNotice({ scope: "local", recorded: false }, "done");
  assert.match(notice, /Chưa có bản ghi/);
  assert.match(notice, /không suy lại kết quả hay phát thưởng/);
  assert.doesNotMatch(rankScopeNotice({ scope: "local", recorded: false }, "soon"), /Chưa có bản ghi/);
});
