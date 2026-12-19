// Team, phone lines and destinations carried over from the Lovable site on Dec 19, 2026.
// Keep the team list exactly as the owner supplied it.
import { guestyPhoto, LISTING_PHOTO } from "./homes";

/**
 * Team portraits load from this site's own /public folder (public/team/...). johnstonlane.com now serves this site,
 * so the old Lovable addresses no longer exist. NEXT_PUBLIC_ASSET_BASE can point somewhere else if the files live elsewhere.
 */
const ASSET_BASE = process.env.NEXT_PUBLIC_ASSET_BASE ?? "";
export const asset = (path: string) => (path.startsWith("http") ? path : `${ASSET_BASE}${path}`);

/** A home's photograph from Guesty's image host, by slug and position in its gallery. */
const homePhoto = (slug: string, n = 0, width = 2000) => { const p = LISTING_PHOTO(slug, n); return p ? guestyPhoto(p.listingId, p.photoId, width) : ""; };

export const PHONES = {
  reservations: { label: "Reservations", display: "(409) 255-0360", tel: "+14092550360" },
  support: { label: "Homeowner Support", display: "(409) 407-5020", tel: "+14094075020" },
  sales: { label: "Sales", display: "(409) 255-0822", tel: "+14092550822" },
} as const;
export const RESERVATIONS_EMAIL = "reservations@johnstonlane.com";
export const SITE_URL = "https://johnstonlane.com";

export type DestinationInfo = { slug: string; name: "Gulf Coast" | "Smoky Mountains" | "Broken Bow"; places: string; line: string; photo: string; center: [number, number]; zoom: number; motion?: PhotoTuning };
// Destination photographs are real homes in each place, served by Guesty, so they cannot break when a domain moves.
export const DESTINATIONS: DestinationInfo[] = [
  { slug: "gulf-coast", name: "Gulf Coast", places: "Galveston, Crystal Beach, Jamaica Beach", line: "Beach homes in Galveston, Crystal Beach and Jamaica Beach.", photo: homePhoto("23-yards-to-the-sea"), center: [-94.8, 29.33], zoom: 9.2 },
  { slug: "smoky-mountains", name: "Smoky Mountains", places: "Pigeon Forge, Gatlinburg", line: "Mountain lodges around Pigeon Forge and Gatlinburg.", photo: homePhoto("clouds-and-mountains-lodge"), center: [-83.55, 35.79], zoom: 9.5, motion: { speed: 0.5, strength: 0.6, reverse: true, glide: true } },
  { slug: "broken-bow", name: "Broken Bow", places: "Hochatown, Broken Bow Lake", line: "Cabins near Hochatown and Broken Bow Lake.", photo: homePhoto("inspiration-point"), center: [-94.75, 34.15], zoom: 10, motion: { glide: true, speed: 0.5 } },
];

/**
 * Homes in the moving photo strip on the home page, in order. Picked by hand so every frame is a clean lead photograph:
 * no collages, lettering or map pins. Swap any slug here to change the strip.
 */
export const FILMSTRIP = [
  "bay-dream-believer", "58-steps-to-the-sea", "peachtree-cottage", "the-smoky-mountain-megalodge", "chiquita-bay", "breezy-days",
  "emerald-isle", "coral-breeze", "inspiration-point", "dunes-delight", "moes-bahama-mama", "kokomo",
];

/** Destination residence counts are shown only from this many up; a lone home reads as thin rather than exclusive. */
export const MIN_COUNT_SHOWN = 5;

export type Dept = { key: string; name: string; sub: string };
export const DEPTS: Dept[] = [
  { key: "leadership", name: "Leadership", sub: "Partners & directors" },
  { key: "desk", name: "Homeowner Support", sub: "Owner contact" },
  { key: "porch", name: "Guest Experience", sub: "Before, during and after a stay" },
  { key: "field", name: "Field Operations", sub: "Area Managers & Field Ops" },
  { key: "record", name: "Finance", sub: "Finance & Revenue" },
  { key: "growth", name: "Growth", sub: "Sales, training, marketing" },
  { key: "onboarding", name: "Onboarding", sub: "New homes" },
];

export type Person = { name: string; title: string; dept: string; email: string; market: string; role: string; bio: string; photo?: string };
const p = (name: string, title: string, dept: string, user: string, market: string, role: string, bio: string): Person =>
  ({ name, title, dept, email: `${user}@southernsandspmg.com`, market, role, bio: bio || "Details to follow.", ...(PHOTOS[name] ? { photo: asset(PHOTOS[name] as string) } : {}) });
const PHOTOS: Record<string, string> = { "Stefan Hollands": "/team/stef-hollands.jpg", "Mark Lane": "/team/mark-lane.png", "Jason Johnston": "/team/jason-johnston.png" };
export const TEAM: Person[] = [
  p("Jason Johnston", "Managing Partner", "leadership", "jason", "All destinations", "Co-author", "Spent more than 20 years in oil and gas. When oil prices hit historic lows, he and his wife Danielle bought their first beach home, Kokomo, in Galveston's Terramar neighborhood, and it started everything. A licensed Realtor with an engineer's eye for numbers, he has raised his family on the Island for over a decade."),
  p("Mark Lane", "Managing Partner", "leadership", "mark", "All destinations", "Co-author", "An experienced lender who knows financing and investment inside out. He grew up in the Houston area and went to Texas A&M. His first deal with Jason was Breezy Days in Crystal Beach, which went from about $40,000 a year to more than $158,000 within a year of their upgrades."),
  p("Stefan Hollands", "VP of Strategy & Operations", "leadership", "stef", "All destinations", "Editor", "Brought in by Jason and Mark to build the processes, tools and training that let the company scale. He designs the standard every home is held to, runs the tech behind it, and leads Homeowner Support."),
  p("Melisa Martin", "Director of Operations", "leadership", "melisa", "All destinations", "Head keeper", "Joined alongside Stef to rebuild how the company runs day to day. She leads Field Operations and Guest Experience, and signs off every home before its first guest."),
  p("Kelly Crowder", "Head of Financial Operations", "record", "kelly", "All destinations", "Keeper of the ledger", "Keeps the books honest: owner statements, expenses, payouts and every reconciliation, so owners always know exactly where their money went."),
  p("Milo", "Revenue Manager", "record", "owners", "All destinations", "Rate reader", "Owns revenue management. Reads the market every day, sets rates for each home, and builds the revenue estimates new owners see before they sign."),
  p("Damien Cromwell", "Onboarding Manager", "onboarding", "damien", "All destinations", "First pages", "Guides each new home from signed agreement to first guest: setup, photos, listings and the checklist that makes it ready."),
  p("Lori Gerlach", "Owner Onboarding", "onboarding", "lori", "All destinations", "First pages", "Welcomes new homeowners and walks them through every step of getting their home onto the platform."),
  p("Laurel Lewis", "Homeowner Support Lead", "desk", "laurel", "All destinations", "Desk lead", "Leads Homeowner Support, the owner's single point of contact for anything scheduled or written. If an owner has a question, Laurel's desk has the answer or finds it."),
  p("Sam Worthington", "Guest Experience Lead", "porch", "sam", "All destinations", "Porch lead", "Leads the Guest Experience team, the people guests talk to before, during and after every stay."),
  p("Aharon Fay", "Guest Experience Manager", "porch", "aharon", "All destinations", "Porch keeper", "Joined the Guest Experience team in November 2026. Covers the day shift so every guest hears back from a real person within minutes."),
  p("Jacie Crowder", "Guest Experience Manager", "porch", "jacie", "All destinations", "Porch keeper", "Joined the Guest Experience team in November 2026. Handles guest questions, early check-ins and the small fixes that make a stay go right."),
  p("Kyle Sims", "Area Manager · Galveston", "field", "kyle", "Galveston", "Field keeper", "The company's eyes and hands in Galveston. Visits the homes in person, checks the details, and handles anything a guest or owner needs on the ground."),
  p("Claudia Salgado", "Area Manager · Crystal Beach", "field", "claudia", "Crystal Beach", "Field keeper", "Area Manager for Crystal Beach and the Bolivar Peninsula. Knows every home on her route and keeps them guest-ready between stays."),
  p("Kathleen Bennett", "Area Manager · Smokies (Pigeon Forge)", "field", "kathleen", "Pigeon Forge", "Field keeper", "Area Manager for Pigeon Forge and the Smokies. Looks after the mountain homes in person, from hot tubs to winter roads."),
  p("Dusti LaRoe", "Field Operations Manager", "field", "dusti", "All destinations", "Field lead", "Field Operations Manager. Inspects homes before guests arrive so problems get caught by us, not by them."),
  p("Talia Lockard", "Director of Sales", "growth", "talia", "All destinations", "New editions", "Leads sales and the growth into new destinations. Coaches the sales team and approves every new home that joins the collection."),
  p("James Dorn", "Property Acquisitions Manager", "growth", "james", "All destinations", "Scout", "Finds new homes for the collection. Talks with owners about what their property could earn and what working with us looks like."),
  p("Jason Russell", "Homeowner Sales", "growth", "jason.russell", "All destinations", "Scout", "Homeowner sales. Meets owners where they are and helps them decide if their home is right for us."),
  p("Jordan Speer", "Homeowner Sales", "growth", "jordan", "All destinations", "Scout", "Homeowner sales. Walks owners through revenue projections and the onboarding path, start to finish."),
  p("Marc Nicholson", "Training", "growth", "marc", "All destinations", "Teacher", "Writes the training. Turns how we work into the guides and courses every new team member learns from."),
  p("Amber", "Marketing", "growth", "rentals", "All destinations", "Storyteller", "Tells the story of each home in photos and words, from listings to social posts."),
];

export const ROLES = [
  { title: "Onboarding Manager", where: "Remote, Texas-based preferred", url: "https://southernsandspmg.zohorecruit.com/jobs/Careers/864732000000728064/Onboarding-Manager?source=CareerSite" },
  { title: "Executive Assistant & Bookkeeping Specialist", where: "Remote USA or Houston", url: "https://southernsandspmg.zohorecruit.com/jobs/Careers/864732000000734059/Executive-Assistant-Bookkeeping-Specialist?source=CareerSite" },
  { title: "Reservation Specialist", where: "Remote", url: "https://southernsandspmg.zohorecruit.com/jobs/Careers/864732000000614101/Reservation-Specialist?source=CareerSite" },
  { title: "Area Manager", where: "Gatlinburg / Pigeon Forge, TN", url: "https://southernsandspmg.zohorecruit.com/jobs/Careers/864732000000614072/Area-Manager?source=CareerSite" },
];
export const ALL_ROLES_URL = "https://southernsandspmg.zohorecruit.com/jobs/Careers/";

/** Places opening next. Owner-named Dec 19, 2026. No dates or home counts until the owner supplies them. */
export type ComingSoon = { slug: string; name: string; region: string; photo: string; credit: { name: string; url: string }; motion?: PhotoTuning };
export type PhotoTuning = { speed?: number; strength?: number; reverse?: boolean; surge?: boolean; glide?: boolean; car?: { from: [number, number]; to: [number, number]; width: [number, number] }; still?: number[][] };
const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;
export const COMING_SOON: ComingSoon[] = [
  { slug: "austin", name: "Austin", region: "Texas", photo: unsplash("photo-1588993608283-7f0eda4438be"), credit: { name: "Mitchell Kmetz", url: "https://unsplash.com/@mitchkmetz" },
    // The inbound lane of the Congress Avenue bridge, from the near end to where it meets the trees.
    motion: { glide: true, strength: 0.6, still: [[0, 0.17, 1, 1], [0.34, 0, 0.45, 1]], car: { from: [0.499, 0.9], to: [0.483, 0.6], width: [0.066, 0.026] } } },
  { slug: "blue-ridge", name: "Blue Ridge", region: "Georgia", photo: unsplash("photo-1646815211054-533d51d8ac27"), credit: { name: "Sean Foster", url: "https://unsplash.com/@fosterious" }, motion: { glide: true, speed: 0.5 } },
  { slug: "nashville", name: "Nashville", region: "Tennessee", photo: unsplash("photo-1556033681-83abea291a96"), credit: { name: "Tanner Boriack", url: "https://unsplash.com/@tannerboriack" }, motion: { glide: true, strength: 0.6, still: [[0, 0.27, 1, 1]] } },
];

/** Notes from the team, carried over word for word from the Lovable site. */
export type Note = { place: string; text: string; label: string; to?: string };
export const NOTES: Record<string, Note[]> = {
  "gulf-coast": [
    { place: "Crystal Beach, 7:40 a.m.", text: "The outdoor shower runs hot in under a minute. We checked.", label: "Inspector's note" },
    { place: "Beachfront Elegance, Crystal Beach", text: "The SwimSpa is heated year-round: a pool at noon, a hot tub after sunset. The sand starts at the back gate.", label: "Host's note", to: "/stays/beachfront-elegance" },
    { place: "The Elissa House, Galveston", text: "The 1877 tall ship Elissa is docked downtown, about 25 minutes east. Go early, before the Strand fills up.", label: "Local note", to: "/stays/the-elissa-house" },
  ],
  "smoky-mountains": [
    { place: "Pigeon Forge, 6:50 a.m.", text: "14 steps up to the front door. Worth every one, but bring light bags.", label: "Inspector's note" },
    { place: "Clouds and Mountains Lodge", text: "Mornings here often start inside the clouds. Give the fog an hour to lift before you head down to the Parkway.", label: "Host's note", to: "/stays/clouds-and-mountains-lodge" },
  ],
  "broken-bow": [
    { place: "Hochatown, 5:30 p.m.", text: "The fire pit faces west. Light it twenty minutes before sunset.", label: "Host's note" },
  ],
};
