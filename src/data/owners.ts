// Owner pages, carried over word for word from the Lovable site (src/data/owners.ts, owner-management.ts, owner-markets.ts).
// Every fact comes from the owner's own copy and live home counts; nothing new is claimed.
import { SAMPLE_HOMES, slugify } from "./homes.ts";
import { TEAM, type Person } from "./site.ts";
import { clip155, fitTitle } from "../lib/seo.ts";

export const PILLARS = [
  ["Revenue-driven management", "Smart pricing that maximizes your income. Real-time market data and pricing tools set your rates, maximizing both occupancy and nightly revenue year-round.", "var(--teal)"],
  ["Hands-on property care", "Proactive maintenance and quality control. Our local team is involved in the day-to-day care of your home: routine inspections, coordinated maintenance and cleaning, issues caught early.", "var(--gold)"],
  ["Seamless guest experience", "Better reviews and stronger performance. We manage every step from booking to check-out. Prompt communication and fast problem resolution lead to better reviews, repeat bookings and stronger long-term results.", "var(--sage)"],
] as const;

export type Case = { name: string; place: string; before?: number; after: number; plus?: boolean; note: string; text: string };
export const CASES: Case[] = [
  { name: "Breezy Days", place: "Crystal Beach", before: 45, after: 157, note: "", text: "Previously underperforming with another management company. We led a full design and amenity upgrade, optimized it for Airbnb, and implemented dynamic pricing and listing optimization." },
  { name: "Beachfront Elegance", place: "Crystal Beach", before: 100, after: 188, note: "", text: "Strong potential but underused. We added a custom putt-putt course and turf backyard, a swim spa and fire-pit lounge, a statement mural and swing, and an outdoor entertainment space with TV." },
  { name: "Pelican's Island", place: "Crystal Beach", before: 125, after: 205, note: "", text: "After the switch from previous management: a hot tub and fire-pit gathering space, a modern coastal interior, and high-performing Airbnb amenities." },
  { name: "Emerald Isle", place: "Crystal Beach", after: 300, plus: true, note: "New build · year one", text: "Built from the ground up with our guidance on layout, bedroom count, guest capacity, luxury amenities and design that commands premium rates." },
];

export const OWNER_QUOTES = [
  ["C. Webb", "As an owner of a beach house that Southern Sands manages, I'm impressed with the revenue they are able to generate and the upkeep of the house. I've been with 3 management companies over the years and they are producing 27% more in revenue than previous years!"],
  ["Danny T.", "I didn't realize how much revenue we were leaving on the table until we made the switch. Within five months, our property has already surpassed the full-year performance we saw with our previous manager."],
  ["Robert V.", "Their team is professional, proactive, and handles every detail, from bookings to maintenance, with ease. My home stays in great condition, and they've significantly improved my rental performance."],
  ["Olivia A.", "We saw an immediate difference after switching. Their approach to pricing, marketing, and overall strategy completely changed the performance of our property. Revenue is up, bookings are stronger."],
  ["Kayla T.", "They understand what drives bookings, what guests want, and how to position a property to stand out. We trust them completely with our home, and the results have backed that up."],
  ["John S.", "It's completely hands-off for us, yet performing better than ever. We couldn't ask for a better management partner."],
] as const;

export const OWNER_FAQ = [
  ["How much can my vacation rental make?", "It depends on location, size, amenities and demand. In Galveston, Crystal Beach and the Smoky Mountains, professionally managed homes can earn significantly more. We offer free revenue projections built from real market data."],
  ["How do you increase revenue on Airbnb and Vrbo?", "PriceLabs revenue management, SEO-optimized titles, professional photography, high-converting descriptions and daily market data, plus free, data-based advice on which amenities to add."],
  ["Why do owners earn less without a professional manager?", "Pricing without live data, unoptimized listings, slower replies and an inconsistent guest experience. Our 4.95+ rating matters because platforms rank high-rated listings higher; a drop of just 0.2 in rating can cost $10,000+ a year."],
  ["What does management cost?", "Full-service management is typically around 20% in the Galveston market, covering revenue management, marketing, guest communication and operations."],
  ["Can you help me buy, design or scale a portfolio?", "Yes, through our in-house real estate team and partners: acquisition strategy, design and furnishing guidance, contractors, loan officers, cost segregation and bonus depreciation specialists, and insurance partners."],
  ["How do you market my home?", "On Airbnb, Vrbo and direct booking, with SEO-driven listings and pricing strategy."],
  ["Which amenities earn the most?", "Private pools and hot tubs; game rooms (pool tables, air hockey, arcade); bowling, putt-putt and mega chess; outdoor entertaining; pet-friendly setups; and distinctive high-end design. We recommend upgrades for free."],
  ["Who handles cleaning, maintenance and guest issues?", "Professional cleaning teams, inspections and trusted vendors. Guests are answered fast."],
  ["Can I still use my home?", "Yes. The Owner Portal shows bookings and statements and lets you block personal dates."],
  ["How do I get started?", "Ask for a free property analysis and revenue estimate."],
] as const;

export const REFERRAL = {
  Realtors: "$750 – $2,000 for every signed property referral ($750 for smaller condos, up to $2,000 for premium homes), plus revenue projections to help close deals, buyer leads from our network, and preferred partner status.",
  Vendors: "Cash bonus for every referral that signs; more work as the book grows; preferred vendor status; featured on our site and social.",
  Homeowners: "Cash bonus toward management fees or services, or cash out; priority service and owner-only offers.",
} as Record<string, string>;

// Full-service property management page (Lovable owner-management.ts). No new figures, fees or guarantees.

export const MGMT_TITLE = "Full-Service Vacation Rental Property Management | Johnston Lane";
export const MGMT_DESCRIPTION = "What full-service short-term rental management with Johnston Lane includes: pricing, listings, guests, cleaning, maintenance and owner reporting.";
export const MGMT_SUMMARY = "Johnston Lane is a local, owner-founded short-term rental management company for homes in Galveston, Crystal Beach and the Smoky Mountains. We run the whole rental for you: revenue management and pricing, listings on Airbnb, Vrbo and direct booking, guest communication, cleaning, maintenance, inspections and owner reporting, each run to a written standard.";

export type Service = { id: string; title: string; lead: string; items: string[] };
export const SERVICES: Service[] = [
  { id: "revenue", title: "Revenue management and pricing", lead: "Rates follow the market every day, so the calendar earns on both occupancy and nightly rate.",
    items: ["PriceLabs dynamic pricing tuned to your home and market", "Daily market data on demand, events and seasons", "Free, data-based advice on which amenities to add"] },
  { id: "listings", title: "Listings and distribution", lead: "Your home is presented to earn the click and the booking.",
    items: ["Listings on Airbnb, Vrbo and direct booking", "Professional photography", "SEO-optimized titles and high-converting descriptions", "A residence page on johnstonlane.com"] },
  { id: "guests", title: "Guest experience", lead: "We manage every step from booking to check-out.",
    items: ["Prompt replies to every enquiry and booking", "Guest screening and clear house rules", "Fast problem resolution during the stay", "Review management that protects the 4.95+ portfolio rating"] },
  { id: "care", title: "Housekeeping, maintenance and inspections", lead: "Our local team is involved in the day-to-day care of your home.",
    items: ["Professional cleaning teams on written housekeeping standards", "Routine inspections, with issues caught early", "Coordinated maintenance through trusted vendors", "Upgrade and design guidance when the home needs it"] },
  { id: "reporting", title: "Owner reporting and the Owner Portal", lead: "You see what your home is doing, and you stay in control of it.",
    items: ["Owner Portal with bookings and statements", "Block personal dates whenever you want to use the home", "A yearly owner's report on your home's performance", "A dedicated Homeowner Support team"] },
  { id: "growth", title: "Buying, designing and scaling", lead: "For owners adding a home or building a portfolio.",
    items: ["Acquisition strategy with our in-house real estate team", "Design and furnishing guidance", "Introductions to contractors, loan officers and insurance partners", "Cost segregation and bonus depreciation specialists"] },
];

/** How the company is run, adapted from Stef's operating approach at shorttermconsulting.com. */
export const SYSTEM: [string, string][] = [
  ["Workflow design", "Every repeating process, from the guest cycle to owner communication, maintenance and turnover, has clear steps, owners and triggers."],
  ["Clear accountability", "Roles, handoffs and escalation paths are written down. Every task has an owner and a next step, so nothing falls between people."],
  ["Practical automation", "Once the system is sound, we automate where it earns its place: work our team actually uses and that compounds over time."],
];

export const ONBOARDING: [string, string][] = [
  ["Free analysis", "Tell us about your home. We send a revenue estimate built from real market data."],
  ["Walk the home", "We visit, review amenities and design, and recommend upgrades that pay for themselves."],
  ["Set up", "Photography, listings, pricing and housekeeping are prepared to the written standard."],
  ["Go live", "Bookings open, guests are answered fast, and your Owner Portal shows every stay and statement."],
];

export const COMPARE: [string, string, string][] = [
  ["Pricing", "Set by hand, often without live market data", "PriceLabs dynamic pricing with daily market data"],
  ["Listings", "Written once and rarely updated", "Professional photos and SEO-optimized listings"],
  ["Guest replies", "When you have time", "Prompt, every day of the stay"],
  ["Cleaning and repairs", "Found and booked by you", "Professional teams, inspections and trusted vendors"],
  ["Reviews", "Uneven, which lowers search ranking", "Managed to a 4.95+ portfolio rating"],
  ["Your time", "Hands-on, every booking", "Hands-off, with an Owner Portal"],
];

const pick = (qs: string[]) => OWNER_FAQ.filter(([q]) => qs.includes(q)).map(([q, a]) => [q, a] as [string, string]);
export const MGMT_FAQ: [string, string][] = [
  ["What does a short-term rental property manager do?", "A short-term rental manager runs the rental for the owner: pricing, listings, guest communication, cleaning, maintenance, inspections and owner reporting. With Johnston Lane, each of these is run by a defined team to a written standard."],
  ["What is included in full-service vacation rental management?", "Revenue management and pricing, listings on Airbnb, Vrbo and direct booking, professional photography, guest communication, cleaning, maintenance, inspections, review management and an Owner Portal with bookings and statements."],
  ["Which areas does Johnston Lane manage homes in?", "Galveston and Crystal Beach on the Texas Gulf Coast, and the Smoky Mountains in Tennessee."],
  ...pick(["What does management cost?", "Why do owners earn less without a professional manager?", "Can I still use my home?", "How do I get started?"]),
];


type FaqItem = readonly [string, string];
export type OwnerMarket = { slug: string; label: string; edition: string; state: string; towns: string[]; areas: string[]; destination: { edition: string; town?: string } };
const STATE: Record<string, string> = { "Gulf Coast": "TX", "Smoky Mountains": "TN" };
const def = (m: Omit<OwnerMarket, "state">): OwnerMarket => ({ ...m, state: STATE[m.edition] ?? "" });
export const OWNER_MARKETS: Record<string, OwnerMarket> = {
  galveston: def({ slug: "galveston", label: "Galveston", edition: "Gulf Coast", towns: ["Galveston"], areas: ["Galveston"], destination: { edition: "gulf-coast", town: "galveston" } }),
  "crystal-beach": def({ slug: "crystal-beach", label: "Crystal Beach & Bolivar Peninsula", edition: "Gulf Coast", towns: ["Crystal Beach"], areas: ["Crystal Beach", "Bolivar"], destination: { edition: "gulf-coast", town: "crystal-beach" } }),
  "smoky-mountains": def({ slug: "smoky-mountains", label: "the Smoky Mountains", edition: "Smoky Mountains", towns: ["Smoky Mountains"], areas: ["Pigeon Forge", "Smokies"], destination: { edition: "smoky-mountains" } }),
};
export const OWNER_MARKET_SLUGS = Object.keys(OWNER_MARKETS);
export const findOwnerMarket = (slug: string): OwnerMarket | undefined => OWNER_MARKETS[slug];
/** Owner market for a destination town or edition slug; undefined when none matches. */
export const ownerMarketFor = (town?: string, edition?: string) =>
  Object.values(OWNER_MARKETS).find((m) => (town ? m.towns.includes(town) : m.destination.edition === edition && !m.destination.town));
export const marketHomes = (m: OwnerMarket) => SAMPLE_HOMES.filter((h) => h.destination === m.edition && m.towns.includes(h.town));
/** Area manager: the field team member whose market or title names one of the market's areas. */
export const areaManager = (m: OwnerMarket): Person | undefined =>
  TEAM.find((p) => p.dept === "field" && /Area Manager/.test(p.title) && m.areas.some((a) => p.market === a || p.title.includes(a)));
export const marketCases = (m: OwnerMarket) => CASES.filter((c) => m.towns.includes(c.place));

const FEE_Q = "What does management cost?";
const PRICING_Q = "How do you increase revenue on Airbnb and Vrbo?";
/** General FAQ for every market; the fee answer only where OWNER_FAQ attributes it (Galveston). */
export const marketFaq = (m: OwnerMarket): [string, string][] =>
  OWNER_FAQ.filter(([q, a]) => q !== FEE_Q || a.includes(m.label)).map(([q, a]) => [q, a]);
export const PRICING_FAQ: [string, string][] = OWNER_FAQ.filter(([q]) => [FEE_Q, PRICING_Q, "Which amenities earn the most?", "How do I get started?"].includes(q)).map(([q, a]) => [q, a]);
export const FEE_ANSWER = OWNER_FAQ.find(([q]) => q === FEE_Q)?.[1] ?? "";
export type { FaqItem };

const titleLabel = (m: OwnerMarket) => (m.slug === "crystal-beach" ? "Crystal Beach & Bolivar" : m.label);
export const ownerMarketTitle = (m: OwnerMarket) => fitTitle(`Vacation Rental Management in ${titleLabel(m)}${m.state ? `, ${m.state}` : ""} | Johnston Lane`);
export const ownerMarketDescription = (m: OwnerMarket) =>
  clip155(`Full-service vacation rental management in ${m.label} from a local, owner-founded team. ${marketHomes(m).length} homes managed there today. Ask for a free estimate.`);

// Case studies
export const caseSlug = (c: Case) => slugify(c.name);
export const CASE_SLUGS = CASES.map(caseSlug);
export const findCase = (slug: string) => CASES.find((c) => caseSlug(c) === slug);
export const k = (n: number, plus?: boolean) => `$${n}K${plus ? "+" : ""}`;
export const caseResult = (c: Case) => (c.before !== undefined ? `${k(c.before)}→${k(c.after, c.plus)}` : `${k(c.after, c.plus)} Year One`);
export const caseTitle = (c: Case) => fitTitle(`${c.name} Case Study: ${caseResult(c)} in ${c.place} | Johnston Lane`);
export const caseDescription = (c: Case) =>
  clip155(c.before !== undefined ? `${c.name} in ${c.place}: annual gross revenue from ${k(c.before)} to ${k(c.after, c.plus)} with Johnston Lane. ${c.text}` : `${c.name} in ${c.place}: ${k(c.after, c.plus)} in annual gross revenue, year one. ${c.text}`);
export const caseHome = (c: Case) => SAMPLE_HOMES.find((h) => h.slug === caseSlug(c));
export const caseMarket = (c: Case) => Object.values(OWNER_MARKETS).find((m) => m.towns.includes(c.place));
