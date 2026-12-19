import assert from "node:assert/strict";
import { test } from "node:test";
import { PROJECTION_MARKETS } from "../src/data/projection-markets.ts";
import { projectHome } from "../src/lib/projection.ts";

const crystal = PROJECTION_MARKETS.find((m) => m.key === "crystal-beach")!;

test("the twelve months add up to the year", () => {
  const p = projectHome(crystal, 4, 0.5);
  assert.ok(Math.abs(p.monthly.reduce((a, b) => a + b, 0) - p.base.rent) < 1);
});

test("a five-bedroom home with no extras matches the market's own five-plus figures", () => {
  const p = projectHome(crystal, 5, 0);
  assert.equal(p.base.occupancy, crystal.bigOcc);
  assert.equal(p.base.rate, Math.round(crystal.bigAdr / 5) * 5);
});

test("more bedrooms and more amenities never project less", () => {
  for (const m of PROJECTION_MARKETS) {
    for (let b = 1; b < 8; b++) assert.ok(projectHome(m, b + 1, 0.3).base.rent >= projectHome(m, b, 0.3).base.rent, `${m.key} ${b}`);
    assert.ok(projectHome(m, 4, 1).base.rent > projectHome(m, 4, 0).base.rent);
  }
});

test("conservative is below base and strong is above", () => {
  const p = projectHome(crystal, 3, 0.2);
  assert.ok(p.conservative.rent < p.base.rent && p.base.rent < p.strong.rent);
  assert.ok(p.firstYear[0] < p.firstYear[1] && p.firstYear[1] < p.base.rent);
});
