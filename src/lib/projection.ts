import type { ProjectionMarket } from "../data/projection-markets.ts";

/**
 * The projection model, following the Southern Sands Proposal Studio: a home's occupancy and nightly rate for an
 * established year are spread across the twelve months using the market's own monthly pattern.
 *
 * The Studio has a person set each home's occupancy and rate. For an instant result these are estimated instead,
 * and every assumption used for that estimate is in ASSUMPTIONS below so it can be reviewed and changed.
 */
export const ASSUMPTIONS = {
  // How nightly rate climbs with bedrooms, as a share of the way from a one-bedroom home to the market's
  // five-plus-bedroom figure. The shape comes from the one market in the Studio with figures for every size.
  bedroomStep: [0, 0.107, 0.278, 0.481, 1] as const,
  // A one-bedroom home's nightly rate as a share of the market average (same source).
  oneBedroomShare: 0.63,
  // Each bedroom past five adds this share to the five-plus figure, up to eight bedrooms.
  extraBedroom: 0.08,
  // The Studio's scenario settings.
  conservative: { occ: 0.84, adr: 0.89 },
  strong: { occ: 1.14, adr: 1.1 },
  firstYear: 0.85,
  // A home with every amenity on our list is projected at the strong case; a home with none at the market level.
  maxOccupancy: 90,
};

const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const r100 = (n: number) => Math.round(n / 100) * 100;
const r1000 = (n: number) => Math.round(n / 1000) * 1000;

export type Scenario = { rent: number; nights: number; occupancy: number; rate: number };
export type Projection = {
  base: Scenario; conservative: Scenario; strong: Scenario;
  firstYear: [number, number];
  monthly: number[]; highMonths: number[]; highShare: number; lowMonths: number[];
  rateLow: { month: number; rate: number }; rateHigh: { month: number; rate: number };
};

function spread(market: ProjectionMarket, occupancy: number, rate: number) {
  const occS = market.monthly.map(([o]) => o), adrS = market.monthly.map(([, a]) => a);
  const baseOcc = occS.reduce((s, v, i) => s + v * DAYS[i]!, 0) / 365;
  const nights = occS.map((v, i) => (Math.min(95, (v * occupancy) / baseOcc) / 100) * DAYS[i]!);
  const total = nights.reduce((a, b) => a + b, 0);
  const raw = nights.reduce((s, n, i) => s + n * adrS[i]!, 0);
  const k = (rate * total) / raw;
  const adr = adrS.map((v) => v * k);
  const rev = nights.map((n, i) => n * adr[i]!);
  return { nights: total, adr, rev, rent: rev.reduce((a, b) => a + b, 0) };
}

/** amenityScore runs from 0 (none of the amenities that earn most) to 1 (all of them). */
export function projectHome(market: ProjectionMarket, bedrooms: number, amenityScore: number): Projection {
  const A = ASSUMPTIONS;
  const b = Math.max(1, Math.min(8, Math.round(bedrooms)));
  const t = A.bedroomStep[Math.min(b, 5) - 1]!;
  const small = market.adr * A.oneBedroomShare;
  const extra = 1 + Math.max(0, b - 5) * A.extraBedroom;
  const marketRate = (small + (market.bigAdr - small) * t) * extra;
  const marketOcc = market.occ + (market.bigOcc - market.occ) * t;
  const a = Math.max(0, Math.min(1, amenityScore));
  const occ = Math.min(A.maxOccupancy, marketOcc * (1 + a * (A.strong.occ - 1)));
  const rate = marketRate * (1 + a * (A.strong.adr - 1));

  const run = (o: number, r: number): Scenario & { s: ReturnType<typeof spread> } => {
    const s = spread(market, o, r);
    return { s, rent: r100(s.rent), nights: Math.round(s.nights), occupancy: Math.round(o), rate: Math.round(r / 5) * 5 };
  };
  const base = run(occ, rate);
  const cons = run(occ * A.conservative.occ, rate * A.conservative.adr);
  const strong = run(Math.min(A.maxOccupancy, occ * A.strong.occ), rate * A.strong.adr);
  const scale = base.rent / base.s.rent;
  const monthly = base.s.rev.map((v) => v * scale);
  const order = monthly.map((_, i) => i).sort((x, y) => monthly[y]! - monthly[x]!);
  const highMonths = order.slice(0, 5).sort((x, y) => x - y);
  const lo = base.s.adr.indexOf(Math.min(...base.s.adr)), hi = base.s.adr.indexOf(Math.max(...base.s.adr));
  const strip = ({ rent, nights, occupancy, rate: r }: Scenario): Scenario => ({ rent, nights, occupancy, rate: r });
  return {
    base: strip(base), conservative: strip(cons), strong: strip(strong),
    firstYear: [r1000(base.rent * (A.firstYear - 0.02)), r1000(base.rent * (A.firstYear + 0.02))],
    monthly, highMonths, highShare: highMonths.reduce((s, i) => s + monthly[i]!, 0) / base.rent, lowMonths: order.slice(10).sort((x, y) => x - y),
    rateLow: { month: lo, rate: Math.round(base.s.adr[lo]! / 5) * 5 }, rateHigh: { month: hi, rate: Math.round(base.s.adr[hi]! / 5) * 5 },
  };
}
