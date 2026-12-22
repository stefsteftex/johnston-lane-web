// Every indexable address except the residences, which the sitemap takes from the live catalogue.
import { AMENITY_PAGES, EDITIONS, TOWN_SLUGS } from "./places.ts";
import { STATIC_META } from "./meta.ts";
import { CASES } from "./owners.ts";
import { slugify } from "./homes.ts";
import { COMING_SOON } from "./site.ts";

export const pagePaths = (): string[] => [
  ...Object.keys(STATIC_META),
  ...CASES.map((c) => `/owners/case-studies/${slugify(c.name)}`),
  ...EDITIONS.map((e) => `/destinations/${e.slug}`),
  ...COMING_SOON.map((d) => `/destinations/${d.slug}`),
  ...TOWN_SLUGS.map((t) => `/destinations/gulf-coast/${t}`),
  ...AMENITY_PAGES.map((p) => p.path),
];
