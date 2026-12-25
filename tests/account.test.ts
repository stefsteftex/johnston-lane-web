import assert from "node:assert/strict";
import { test } from "node:test";
import { accountId, codeHash, codeMatches, newCode, sameOrigin, sessionKey } from "../src/lib/account/rules.ts";

test("one guest is one account, however the email is typed, and the email is not in the key", () => {
  assert.equal(accountId(" Guest@Example.com "), accountId("guest@example.com"));
  assert.ok(!accountId("guest@example.com").includes("guest"));
});

test("codes are six digits and only the right one matches", () => {
  for (let i = 0; i < 200; i++) assert.match(newCode(), /^\d{6}$/);
  const hash = codeHash("012345", "salt");
  assert.equal(codeMatches("012345", "salt", hash), true);
  assert.equal(codeMatches("012346", "salt", hash), false);
  assert.equal(codeMatches("012345", "other", hash), false);
  assert.ok(!sessionKey("token").includes("token"));
});

test("only our own pages may change an account", () => {
  assert.equal(sameOrigin("https://johnstonlane.com", "johnstonlane.com"), true);
  assert.equal(sameOrigin("https://evil.example", "johnstonlane.com"), false);
  assert.equal(sameOrigin(null, "johnstonlane.com"), false);
  assert.equal(sameOrigin("null", "johnstonlane.com"), false);
});
