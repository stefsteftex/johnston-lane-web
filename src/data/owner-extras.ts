import { slugify } from "./homes";
import { CASES, OWNER_FAQ, type Case } from "./owners";

export const OWNER_PORTAL_URL = "https://southernsandspropertymanagementgroupllc.guestyowners.com/login";
export const OWNERS_EMAIL = "owners@southernsandspmg.com";

export const caseSlug = (c: Case) => slugify(c.name);
export const findCase = (slug: string) => CASES.find((c) => caseSlug(c) === slug);
export const k = (n: number, plus?: boolean) => `$${n}K${plus ? "+" : ""}`;

const FEE_Q = "What does management cost?";
export const FEE_ANSWER = OWNER_FAQ.find(([q]) => q === FEE_Q)?.[1] ?? "";
export const PRICING_FAQ = OWNER_FAQ.filter(([q]) => [FEE_Q, "How do you increase revenue on Airbnb and Vrbo?", "Which amenities earn the most?", "How do I get started?"].includes(q));

/**
 * Revenue projector figures.
 *
 * Every number here comes from the four published case studies in owners.ts, divided by each home's bedrooms:
 *   Breezy Days          5 BR  $157K  = $31K a bedroom
 *   Beachfront Elegance  4 BR  $188K  = $47K a bedroom
 *   Pelican's Island     4 BR  $205K  = $51K a bedroom
 *   Emerald Isle         5 BR  $300K+ = $60K a bedroom
 * All four are in Crystal Beach, so that is the only market with a range. Add a market here only with
 * figures from Revenue Management; the page asks for a free projection wherever a market has none.
 */
export type ProjectorMarket = { key: string; name: string; perBedroom: [number, number] | null; bedrooms: [number, number] };
export const PROJECTOR_MARKETS: ProjectorMarket[] = [
  { key: "crystal-beach", name: "Crystal Beach", perBedroom: [31_000, 60_000], bedrooms: [3, 6] },
  { key: "galveston", name: "Galveston", perBedroom: null, bedrooms: [1, 8] },
  { key: "jamaica-beach", name: "Jamaica Beach", perBedroom: null, bedrooms: [1, 8] },
  { key: "smoky-mountains", name: "Smoky Mountains", perBedroom: null, bedrooms: [1, 8] },
  { key: "broken-bow", name: "Broken Bow", perBedroom: null, bedrooms: [1, 8] },
];

/**
 * What moves a home toward the top of its range. The list and its order are the company's own answer to
 * "Which amenities earn the most?". The weights place a home within the published range; they are not dollar promises.
 */
export type Upgrade = { key: string; name: string; weight: number; tip: string };
export const UPGRADES: Upgrade[] = [
  { key: "pool", name: "Private pool", weight: 0.22, tip: "A private pool is one of the two amenities that earn the most." },
  { key: "tub", name: "Hot tub", weight: 0.18, tip: "A hot tub earns year-round, not only in summer." },
  { key: "games", name: "Adult game room", weight: 0.16, tip: "A game room with a pool table, air hockey or arcade gives groups a reason to choose your home." },
  { key: "play", name: "Putt-putt, bowling or mega chess", weight: 0.1, tip: "A signature activity such as putt-putt makes the listing stand out in search." },
  { key: "outdoor", name: "Outdoor entertaining space", weight: 0.1, tip: "A fire pit lounge or outdoor TV space extends the hours guests spend at the home." },
  { key: "pets", name: "Pet-friendly setup", weight: 0.06, tip: "Welcoming dogs opens your calendar to guests many homes turn away." },
  { key: "design", name: "Distinctive high-end design", weight: 0.1, tip: "Design that photographs well commands premium rates." },
];
export const BASE_POSITION = 0.08;
