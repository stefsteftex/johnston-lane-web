import { SAMPLE_HOMES } from "./homes.ts";
import { RETIRED } from "./inventory.ts";
import { SITE_URL } from "./site.ts";

/**
 * Permanent redirects, so old links and search rankings carry over.
 * 1. southernsandspmg.com: each old page goes to its match here. These start working once that domain is added to the
 *    Vercel project, and do nothing before then.
 * 2. The earlier johnstonlane.com site: addresses it used that are not pages here.
 */
export type Redirect = { source: string; destination: string; permanent: true; has?: { type: "host"; value: string }[] };

const OLD_HOST = "(?:www\\.)?southernsandspmg\\.com";
const old = (source: string, path: string): Redirect => ({ source, destination: `${SITE_URL}${path === "/" ? "" : path}`, permanent: true, has: [{ type: "host", value: OLD_HOST }] });
const here = (source: string, destination: string): Redirect => ({ source, destination, permanent: true });

/** Old house pages were the name with everything but letters and digits removed. Matching ignores upper and lower case. */
export const oldSlug = (name: string) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** Old house pages that did not follow that pattern, taken from the old site's alphabetical property list on Dec 22, 2026. */
export const ODD_HOMES: Record<string, string> = {
  "1106879": "23-yards-to-the-sea", "1075689": "coral-breeze", "1109379": "daybreak", "1087222": "sand-drift-serenity", "1120423": "tranquil-turtle",
  BeachsideRamada: "beachfront-ramada", "Beyond-The-Sea": "beyond-the-sea", "Casa-Blanca": "casa-blanca", "Dark-Horse": "dark-horse", "do-hideaway": "do-hideaway",
  "family-tides": "family-tides", "salt\\+light": "salt-light", sandsinmyboots: "sand-in-my-boots", "sanddriftdreamin'": "sanddrift-dreamin",
  "Texas-Music-House": "texas-music-house", thenoenmoon: "the-neon-moon", "webeachchillin'": "we-beachillin", "wildest-dreams": "wildest-dreams",
};
/** Old house pages for homes that are not in the current collection. */
const GONE_HOMES = ["1121218", "1177687", "bearcove", "Marysol", "seahorsecottage", "SeasTheDay", "TheIslandPearl", ...[...RETIRED].map((slug) => slug.replaceAll("-", ""))];

const GALVESTON = "/destinations/gulf-coast/galveston";
const CRYSTAL_BEACH = "/destinations/gulf-coast/crystal-beach";
const JAMAICA_BEACH = "/destinations/gulf-coast/jamaica-beach";
const SMOKIES = "/destinations/smoky-mountains";

export const OLD_PAGES: [string, string][] = [
  ["/city/galveston", GALVESTON], ["/galveston", GALVESTON], ["/galveston/:path*", GALVESTON],
  ["/city/crystal-beach", CRYSTAL_BEACH], ["/crystal-beach", CRYSTAL_BEACH], ["/crystal-beach/:path*", CRYSTAL_BEACH],
  ["/city/jamaica-beach", JAMAICA_BEACH], ["/jamaica-beach", JAMAICA_BEACH],
  ["/city/smokey-mountains", SMOKIES], ["/city/smoky-mountains", SMOKIES],
  ["/city/:path*", "/destinations"],
  ["/experiences/galveston/:path*", GALVESTON], ["/experiences/crystal-beach/:path*", CRYSTAL_BEACH], ["/experiences/:path*", "/guide"], ["/favorite-activities", "/guide"],
  ["/browse-by-amenity/pet-friendly-vacation-rentals", `${GALVESTON}/pet-friendly`], ["/browse-by-amenity/private-pool", `${GALVESTON}/private-pool`],
  ["/browse-by-amenity/hot-tub", `${GALVESTON}/hot-tub`], ["/browse-by-amenity/beachfront", `${GALVESTON}/beachfront`], ["/browse-by-amenity/bayfront", `${GALVESTON}/bayfront`],
  ["/browse-by-amenity/:path*", "/stays"], ["/luxury", "/stays"], ["/vacation-rental-search", "/stays"], ["/search-results", "/stays"],
  ["/alphabetical-property-list", "/stays"], ["/alphabetical-web-list", "/stays"], ["/favorites", "/stays"], ["/property-info", "/stays"], ["/gallery", "/stays"], ["/checkout", "/stays"],
  ["/about-us", "/about"], ["/contact", "/about"], ["/contact-us", "/about"], ["/testimonials", "/about"], ["/client-testimonials", "/about"],
  ["/property-management", "/owners/management"], ["/services/:path*", "/owners/management"], ["/case-study", "/owners/case-studies"], ["/referral-program", "/owners/pricing"],
  ["/concierge-services", "/guide"], ["/our-5-step-enhanced-cleaning-process", "/about"],
  ["/privacy-policy", "/privacy"], ["/cookie-policy", "/privacy"], ["/terms-conditions", "/terms"], ["/terms-and-conditions", "/terms"],
  ["/policies", "/terms"], ["/faq-policy", "/terms"], ["/cancellation-refund-policy", "/terms"],
];

export const oldSiteRedirects = (): Redirect[] => [
  ...Object.entries(ODD_HOMES).map(([from, slug]) => old(`/${from}`, `/stays/${slug}`)),
  ...GONE_HOMES.map((from) => old(`/${from}`, "/stays")),
  ...SAMPLE_HOMES.map((h) => old(`/${oldSlug(h.name)}`, `/stays/${h.slug}`)),
  ...OLD_PAGES.map(([from, to]) => old(from, to)),
  // Anything else lands on the home page rather than a dead end.
  old("/:path*", "/"),
];

export const siteRedirects = (): Redirect[] => [
  ...[...RETIRED].map((slug) => here(`/stays/${slug}`, "/stays")),
  here("/owners/galveston", "/owners/management"), here("/owners/crystal-beach", "/owners/management"), here("/owners/smoky-mountains", "/owners/management"),
  here("/the-lane", "/destinations"), here("/itinerary", "/guide"), here("/editions", "/destinations"), here("/editions/:path*", "/destinations"),
  here("/account", "/stays"), here("/auth", "/stays"), here("/saved", "/stays"), here("/trips", "/stays"), here("/trips/:path*", "/stays"),
  here("/booking-confirmation", "/stays"), here("/booking-status", "/stays"), here("/guesty-search.html", "/stays"),
  here("/brand", "/about"), here("/brand-directions", "/about"),
];

export const allRedirects = (): Redirect[] => [...oldSiteRedirects(), ...siteRedirects()];
