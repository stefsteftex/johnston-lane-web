// Full-service property management page. Facts come from owners.ts, site.ts and Stef's own
// Short Term Consulting site (shorttermconsulting.com); no new figures, fees or guarantees.
import { OWNER_FAQ } from "./owners.ts";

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
