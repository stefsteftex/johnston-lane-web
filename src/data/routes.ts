// Every indexable address, for the sitemap, llms.txt and tests. Built from the same data the pages use.
import { SAMPLE_HOMES } from "./homes.ts";
import { COMING_SOON } from "./site.ts";
import { AMENITY_PAGES, EDITIONS, TOWN_SLUGS } from "./places.ts";
import { CASE_SLUGS, OWNER_MARKET_SLUGS } from "./owners.ts";

export const STATIC_PATHS = [
  "/", "/stays", "/destinations", "/about", "/team", "/welcome", "/guide", "/notes", "/the-lane",
  "/owners", "/owners/management", "/owners/pricing", "/owners/case-studies", "/privacy", "/terms",
];

/** Indexable pages whose shape does not depend on Guesty. Homes come from the carried-over list. */
export function indexablePaths(homeSlugs: string[] = SAMPLE_HOMES.map((h) => h.slug)): string[] {
  return [...new Set([
    ...STATIC_PATHS,
    ...EDITIONS.map((e) => `/destinations/${e.slug}`),
    ...COMING_SOON.map((d) => `/destinations/${d.slug}`),
    ...TOWN_SLUGS.map((t) => `/destinations/gulf-coast/${t}`),
    ...AMENITY_PAGES.map((p) => p.path),
    ...OWNER_MARKET_SLUGS.map((m) => `/owners/${m}`),
    ...CASE_SLUGS.map((c) => `/owners/case-studies/${c}`),
    ...homeSlugs.map((s) => `/stays/${s}`),
  ])];
}
