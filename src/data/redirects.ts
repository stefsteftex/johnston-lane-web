// Permanent redirects for addresses the Lovable site used that this build does not serve as pages.
// Used by next.config.ts and checked by tests/seo.test.ts. Never point a redirect at the apex host.
import { RETIRED } from "./inventory.ts";

export type Redirect = { source: string; destination: string; permanent: true };
const r = (source: string, destination: string): Redirect => ({ source, destination, permanent: true });

/** Homes retired from the rental program; their old pages go to the collection. */
export const RETIRED_HOME_REDIRECTS: Redirect[] = [...RETIRED].map((slug) => r(`/stays/${slug}`, "/stays"));

export const REDIRECTS: Redirect[] = [
  ...RETIRED_HOME_REDIRECTS,
  // The AI itinerary planner was not rebuilt; The Guide carries the same local knowledge.
  r("/itinerary", "/guide"),
  // Old edition pages became destinations.
  r("/editions", "/destinations"),
  r("/editions/:path*", "/destinations"),
  // Private or utility pages of the old site (all noindex there). Accounts, saved homes and trips are not part of this build.
  r("/account", "/stays"),
  r("/auth", "/stays"),
  r("/saved", "/stays"),
  r("/trips", "/stays"),
  r("/trips/:path*", "/stays"),
  r("/booking-confirmation", "/stays"),
  r("/booking-status", "/stays"),
  r("/brand", "/about"),
  r("/brand-directions", "/about"),
  r("/guesty-search.html", "/stays"),
];
