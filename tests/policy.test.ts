import assert from "node:assert/strict";
import { test } from "node:test";
import { DAY_MS, mayRequestToken, retryDelay, summarizeQuote, tokenUsable } from "../src/lib/guesty/policy.ts";

const now = 1_800_000_000_000;

test("a token is reused until five minutes before it expires", () => {
  assert.equal(tokenUsable({ token: "t", expiresAt: now + 6 * 60_000 }, now), true);
  assert.equal(tokenUsable({ token: "t", expiresAt: now + 4 * 60_000 }, now), false);
  assert.equal(tokenUsable(null, now), false);
});

test("no more than three token requests in any 24 hours", () => {
  assert.equal(mayRequestToken([now - 1000, now - 2000], now), true);
  assert.equal(mayRequestToken([now - 1000, now - 2000, now - 3000], now), false);
  assert.equal(mayRequestToken([now - DAY_MS - 1, now - 2000, now - 3000], now), true);
});

test("a 429 waits for the time Guesty names", () => {
  const headers = (v: string | null) => ({ get: () => v });
  assert.equal(retryDelay(headers("3"), 0, now), 3000);
  assert.equal(retryDelay(headers(null), 2, now), 4000);
});

test("the guest total is every invoice line, not the subtotal", () => {
  const quote = summarizeQuote({ _id: "q1", expiresAt: "2030-01-01T00:00:00Z", rates: { ratePlans: [{ ratePlan: { _id: "p1", money: {
    fareAccommodation: 1000, fareCleaning: 200, totalTaxes: 150, subTotalPrice: 1200, currency: "USD",
    invoiceItems: [{ title: "Stay", amount: 1000 }, { title: "Cleaning", amount: 200 }, { title: "Tax", amount: 150 }, { title: "Resort fee", amount: 50 }],
  } } }] } });
  assert.ok(quote);
  assert.equal(quote.total, 1400);
  assert.equal(quote.other, 50);
  assert.equal(quote.planId, "p1");
});

test("an incomplete quote is refused rather than guessed", () => {
  assert.equal(summarizeQuote({ _id: "q1", rates: { ratePlans: [] } }), null);
});

test("Guesty's hostPayout is the guest total when it is given", () => {
  const q = summarizeQuote({ _id: "q1", expiresAt: "2030-01-01T00:00:00Z", rates: { ratePlans: [{ _id: "p1", money: {
    fareAccommodation: 1000, fareCleaning: 200, totalTaxes: 150, subTotalPrice: 1200, hostPayout: 1410.5, currency: "USD",
    invoiceItems: [{ title: "Stay", amount: 1000 }, { title: "Cleaning", amount: 200 }, { title: "Tax", amount: 150 }],
  } }] } });
  assert.equal(q?.total, 1410.5);
  assert.equal(q?.planId, "p1");
  assert.equal(q?.other, 60.5);
});
