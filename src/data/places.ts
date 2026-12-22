// Destination, town and amenity landing pages, ported from the Lovable site (src/data/destinations.ts, src/data/amenities.ts).
// Copy is owner-supplied; every number is computed from the carried-over home list, so pages and the sitemap
// do not change shape when Guesty is slow or unconfigured.
import { SAMPLE_HOMES, TAG_LIST, slugify, type Home } from "./homes.ts";
import { PHONES } from "./site.ts";
import { clip155, firstFit, fitTitle } from "../lib/seo.ts";

export const HOMES = SAMPLE_HOMES;
export const GULF_TOWNS = ["Galveston", "Crystal Beach", "Jamaica Beach"];
export const TOWN_SLUGS = GULF_TOWNS.map(slugify);
export const townName = (slug: string) => GULF_TOWNS.find((t) => slugify(t) === slug);

/** Open destinations, with the places line the Lovable site used in titles and descriptions. */
export const EDITIONS = [
  { slug: "gulf-coast", name: "Gulf Coast", places: "Galveston · Crystal Beach · Bolivar", where: "the Gulf Coast" },
  { slug: "smoky-mountains", name: "Smoky Mountains", places: "Pigeon Forge · Gatlinburg · Blue Ridge", where: "the Smoky Mountains" },
  { slug: "broken-bow", name: "Broken Bow", places: "Hochatown · Broken Bow Lake", where: "Broken Bow" },
] as const;
export type Edition = (typeof EDITIONS)[number];
export const findEdition = (slug: string) => EDITIONS.find((e) => e.slug === slug);
export const editionSlug = (name: string) => EDITIONS.find((e) => e.name === name)?.slug ?? slugify(name);

type TownCopy = { title: string; h1: string; intro: string; about: string[]; good: string[] };
const HELP = "Help is available 24/7 by phone or text.";
export const TOWN_COPY: Record<string, TownCopy> = {
  Galveston: { title: "Galveston Vacation Rentals & Beach Houses | Johnston Lane", h1: "Galveston vacation rentals",
    intro: "Galveston is a barrier island on the Texas Gulf Coast, about 50 miles southeast of Houston. Our homes run from the Seawall to the quiet West End, close to the beach, the bay and the historic Strand downtown.",
    about: [
      "Choose the Gulf side for the beach, or the bay side for the water behind the island. The homes are listed below from the largest to the smallest, so a big family group can start at the top and a couple can start at the bottom.",
      "Downtown is the place for an afternoon off the sand: the Strand has historic shopping and dining, and the Pleasure Pier puts rides and midway games out over the Gulf. Moody Gardens and Schlitterbahn are the easy answers for a day with children.",
      "Every home is looked after by our own Galveston team. Check-in is from 4 PM and check-out is by 10 AM, the lead guest must be 25 or older, and quiet hours run from 10 PM to 8 AM.",
    ],
    good: ["The 1877 tall ship Elissa is docked downtown at the Texas Seaport Museum.", "Every home is inspected by our Galveston Area Manager before you arrive.", HELP] },
  "Crystal Beach": { title: "Crystal Beach & Bolivar Peninsula Vacation Rentals | Johnston Lane", h1: "Crystal Beach vacation rentals on the Bolivar Peninsula",
    intro: "Crystal Beach sits on the Bolivar Peninsula, across the bay from Galveston Island. Most guests arrive on the free Galveston–Port Bolivar ferry, or by road from High Island along Highway 87.",
    about: [
      "People come to Crystal Beach for wide beaches, birding and easy days. Highway 87 runs the length of the peninsula, with the restaurants and shops along it and the beach a short way off.",
      "Families tend to split the day between the sand and the water parks, and birders head for Bolivar Flats. When you want a town evening, take the ferry across to Galveston.",
      "Our Crystal Beach homes suit big groups especially well, and they are listed below from the largest to the smallest. Check-in is from 4 PM and check-out is by 10 AM, the lead guest must be 25 or older, and quiet hours run from 10 PM to 8 AM.",
    ],
    good: ["The Galveston–Port Bolivar ferry is free and runs around the clock; waits can be long on summer weekends.", "Our Crystal Beach Area Manager looks after these homes in person.", HELP] },
  "Jamaica Beach": { title: "Jamaica Beach, TX Vacation Rentals | Johnston Lane", h1: "Jamaica Beach vacation rentals",
    intro: "Jamaica Beach is a small city on the West End of Galveston Island, with homes on the canals and the bay as well as near the Gulf beach.",
    about: [
      "It is a quieter base than the Seawall. You have the Gulf beach on one side and the canals and bay on the other, and downtown Galveston is close enough for dinner or an afternoon on the Strand.",
      "We look after a small number of homes here, so if your dates are taken, our West End and Galveston homes are the natural next place to look. Check-in is from 4 PM and check-out is by 10 AM, and the lead guest must be 25 or older.",
    ],
    good: ["Jamaica Beach is on the West End of Galveston Island, about a 20-minute drive from downtown Galveston.", HELP] },
};

export const EDITION_TITLES: Record<string, string> = {
  "gulf-coast": "Gulf Coast Vacation Rentals: Galveston, Crystal Beach & Jamaica Beach | Johnston Lane",
  "smoky-mountains": "Smoky Mountains Cabin Rentals in Pigeon Forge & Gatlinburg | Johnston Lane",
  "broken-bow": "Broken Bow & Hochatown Cabin Rentals | Johnston Lane",
};

export const bySize = (homes: Home[]) => [...homes].sort((a, b) => b.bedrooms - a.bedrooms || b.sleeps - a.sleeps || a.name.localeCompare(b.name));
export const townHomes = (town: string) => bySize(HOMES.filter((h) => h.town === town && h.destination === "Gulf Coast"));
export const editionHomes = (name: string) => bySize(HOMES.filter((h) => h.destination === name));

export type Facts = { count: number; minBeds: number; maxBeds: number; maxSleeps: number; tags: { tag: string; count: number }[] };
export const facts = (homes: Home[]): Facts => ({
  count: homes.length,
  minBeds: homes.length ? Math.min(...homes.map((h) => h.bedrooms)) : 0,
  maxBeds: homes.length ? Math.max(...homes.map((h) => h.bedrooms)) : 0,
  maxSleeps: homes.length ? Math.max(...homes.map((h) => h.sleeps)) : 0,
  tags: TAG_LIST.map((tag) => ({ tag, count: homes.filter((h) => h.tags.includes(tag)).length })).filter((t) => t.count > 0),
});

export const describe = (count: number, where: string, f: Facts) => {
  const top = [...f.tags].sort((a, b) => b.count - a.count).slice(0, 3).map((t) => `${t.count} ${t.tag.toLowerCase()}`).join(", ");
  return clip155(`${count} hand-picked vacation rentals in ${where}${top ? `: ${top}` : ""}. Book direct with a local, owner-founded team.`);
};

const PETS = "Up to two dogs are welcome with our written approval before arrival, at $25 per dog per night. Tell us each dog's breed and weight when you ask. Service animals are not pets and have no pet fee.";
const BOOK = `Open a home and choose your dates, or call Reservations at ${PHONES.reservations.display}.`;

export const townFaq = (town: string, homes: Home[]): [string, string][] => {
  const pets = homes.filter((h) => h.tags.includes("Pet friendly")).map((h) => h.name);
  const tagged = (tag: string, words: string): [string, string][] => {
    const names = homes.filter((h) => h.tags.includes(tag)).map((h) => h.name);
    return names.length ? [[`Which ${town} rentals ${words}?`, `${names.join(", ")}.`]] : [];
  };
  const big = homes[0];
  return [
    [`How many vacation rentals does Johnston Lane have in ${town}?`, `${homes.length} ${homes.length === 1 ? "home" : "homes"} in ${town} right now.`],
    [`Which ${town} rentals are pet friendly?`, pets.length ? `${pets.join(", ")}. If you have your eye on another home, ask us before you book.` : `None of our ${town} homes is listed as pet friendly right now.`],
    [`What is the largest rental in ${town}?`, big ? `${big.name}: ${big.bedrooms} bedrooms, sleeps ${big.sleeps}.` : "Details to follow."],
    ...tagged("Beachfront", "are beachfront"),
    ...tagged("Private pool", "have a private pool"),
    ["Can I bring my dog?", PETS],
    ["What time are check-in and check-out?", "Check-in is from 4 PM and check-out is by 10 AM. Early check-in and late check-out depend on the day, so ask us first."],
    ["How do I book?", BOOK],
  ];
};

export const townTitle = (town: string) => fitTitle(TOWN_COPY[town]?.title ?? `${town} vacation rentals | Johnston Lane`);
export const townDescription = (town: string) => describe(townHomes(town).length, `${town}, TX`, facts(townHomes(town)));
/** The Gulf Coast title is too long for search results whole, so the town list shortens before anything else changes. */
export const editionTitle = (e: Edition) => {
  const t = fitTitle(EDITION_TITLES[e.slug] ?? `${e.name} vacation rentals | Johnston Lane`);
  return firstFit(t, t.replace(", Crystal Beach & Jamaica Beach", " & Crystal Beach").replace("Rentals: Galveston", "Rentals in Galveston"));
};
export const editionDescription = (e: Edition) => describe(editionHomes(e.name).length, e.places.replaceAll(" · ", ", "), facts(editionHomes(e.name)));

// Amenity pages (town or open destination × tag). A page exists only at MIN_HOMES or more.
export const MIN_HOMES = 3;
const TAG_CODES: Record<string, string> = { Beachfront: "bf", Bayfront: "bay", "Pet friendly": "pet", "Private pool": "pool", "Hot tub": "tub" };
type Amenity = { slug: string; label: string; code: string; title: string; h1: (where: string) => string; noun: string };
const WORDS: Record<string, Omit<Amenity, "slug" | "label" | "code">> = {
  pet: { title: "Pet-Friendly Vacation Rentals", h1: (w) => `Pet-friendly vacation rentals in ${w}.`, noun: "pet-friendly" },
  bf: { title: "Beachfront Vacation Rentals", h1: (w) => `Beachfront vacation rentals in ${w}.`, noun: "beachfront" },
  bay: { title: "Bayfront Vacation Rentals", h1: (w) => `Bayfront vacation rentals in ${w}.`, noun: "bayfront" },
  pool: { title: "Vacation Rentals with a Private Pool", h1: (w) => `Vacation rentals with a private pool in ${w}.`, noun: "private-pool" },
  tub: { title: "Vacation Rentals with a Hot Tub", h1: (w) => `Vacation rentals with a hot tub in ${w}.`, noun: "hot-tub" },
};
export const AMENITIES: Amenity[] = TAG_LIST.flatMap((label) => {
  const code = TAG_CODES[label] ?? "";
  const w = WORDS[code];
  return w ? [{ slug: slugify(label.replace("Pet friendly", "Pet-friendly")), label, code, ...w }] : [];
});
export const findAmenity = (slug: string) => AMENITIES.find((a) => a.slug === slug);
export const amenityForLabel = (label: string) => AMENITIES.find((a) => a.label === label);

export type Scope = { kind: "town" | "edition"; slug: string; name: string; where: string; edition: string };
const AMENITY_EDITIONS = ["smoky-mountains", "broken-bow"];
export const SCOPES: Scope[] = [
  ...GULF_TOWNS.map((t): Scope => ({ kind: "town", slug: slugify(t), name: t, where: t, edition: "Gulf Coast" })),
  ...EDITIONS.filter((e) => AMENITY_EDITIONS.includes(e.slug)).map((e): Scope => ({ kind: "edition", slug: e.slug, name: e.name, where: e.name === "Smoky Mountains" ? "the Smoky Mountains" : e.name, edition: e.name })),
];
export const findScope = (kind: Scope["kind"], slug: string) => SCOPES.find((s) => s.kind === kind && s.slug === slug);

const inScope = (s: Scope, h: Home) => (s.kind === "town" ? h.destination === "Gulf Coast" && h.town === s.name : h.destination === s.name);
export const amenityHomes = (scope: Scope, label: string) => bySize(HOMES.filter((h) => inScope(scope, h) && h.tags.includes(label)));
const stateOf = (homes: Home[]) => homes[0]?.place.split(", ").pop() ?? "";

export type AmenityPage = { scope: Scope; amenity: Amenity; homes: Home[]; path: string };
export const amenityPage = (scope: Scope | undefined, amenity: Amenity | undefined): AmenityPage | undefined => {
  if (!scope || !amenity) return undefined;
  const homes = amenityHomes(scope, amenity.label);
  if (homes.length < MIN_HOMES) return undefined;
  const path = scope.kind === "town" ? `/destinations/gulf-coast/${scope.slug}/${amenity.slug}` : `/destinations/${scope.slug}/${amenity.slug}`;
  return { scope, amenity, homes, path };
};
export const AMENITY_PAGES: AmenityPage[] = SCOPES.flatMap((s) => AMENITIES.flatMap((a) => { const p = amenityPage(s, a); return p ? [p] : []; }));
export const pagesFor = (scope: Scope | undefined) => AMENITY_PAGES.filter((p) => p.scope === scope);
/** Amenity page for a home's tag chip, when one exists. */
export const pageForHome = (home: Home, label: string) => AMENITY_PAGES.find((p) => p.amenity.label === label && inScope(p.scope, home));

export const amenityAdj = (a: Amenity) => (a.code === "pet" ? "pet-friendly" : a.label.toLowerCase());
export const amenityTitle = (p: AmenityPage) => firstFit(fitTitle(`${p.amenity.title} in ${p.scope.where}, ${stateOf(p.homes)} | Johnston Lane`), `${p.amenity.title} in ${p.scope.where}`);
export const amenityH1 = (p: AmenityPage) => p.amenity.h1(p.scope.where);
const homesWord = (n: number) => `${n} ${n === 1 ? "home" : "homes"}`;
export const amenityDescription = (p: AmenityPage) => {
  const beds = p.homes.map((h) => h.bedrooms);
  return clip155(`${homesWord(p.homes.length)} listed as ${amenityAdj(p.amenity)} in ${p.scope.where}, ${stateOf(p.homes)}: ${Math.min(...beds)}–${Math.max(...beds)} bedrooms, sleeping up to ${Math.max(...p.homes.map((h) => h.sleeps))}. Book direct with Johnston Lane.`);
};
export const amenityFaq = (p: AmenityPage): [string, string][] => {
  const n = p.amenity.noun.replace("-", " ");
  const q = p.amenity.code === "pool" || p.amenity.code === "tub" ? `homes with a ${n}` : `${p.amenity.noun} homes`;
  const big = p.homes[0];
  return [
    [`How many ${q} does Johnston Lane manage in ${p.scope.where}?`, `${homesWord(p.homes.length)} in ${p.scope.where} right now.`],
    ...(big ? [["Which is the largest of them?", `${big.name}: ${big.bedrooms} bedrooms, sleeps ${big.sleeps}.`] as [string, string]] : []),
    ...(p.amenity.code === "pet" ? [
      ["How many dogs can I bring, and what does it cost?", PETS] as [string, string],
      ["What are the rules for dogs?", "Keep dogs supervised, off the beds and furniture, and on a leash outdoors. Do not leave them alone in the home for more than 4 hours, and pick up after them right away."] as [string, string],
    ] : []),
    ["How do I book?", BOOK],
  ];
};
/** Opening line of an amenity page: what the list below it is. */
export const amenityLead = (p: AmenityPage) => {
  const all = `${homesWord(p.homes.length)} in ${p.scope.where}, listed from the largest to the smallest.`;
  return p.amenity.code === "pet" ? `${all} Bring up to two dogs, with our approval before you arrive.` : all;
};
