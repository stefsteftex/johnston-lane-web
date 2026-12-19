import { RAW_HOMES, RETIRED } from "./inventory";

/**
 * Permanent redirects from the old Southern Sands site (southernsandspmg.com, built by Streamline) to the matching
 * Johnston Lane pages, so the old site's search ranking and every old link carry over. They apply once that domain
 * is added to this Vercel project. Old house addresses were the name with everything but letters and digits removed:
 * /beachfrontelegance/ became /stays/beachfront-elegance.
 */
const OLD_HOSTS = "(?:www\\.)?southernsandspmg\\.com";
const slug = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const oldSlug = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

const TOWNS: Record<string, string> = {
  "crystal-beach": "Crystal Beach", galveston: "Galveston", "jamaica-beach": "Jamaica Beach", "bolivar-peninsula": "Crystal Beach",
  "pigeon-forge": "Smoky Mountains", gatlinburg: "Smoky Mountains", sevierville: "Smoky Mountains", "broken-bow": "Broken Bow", hochatown: "Broken Bow",
};

type Redirect = { source: string; destination: string; permanent: true; has: { type: "host"; value: string }[] };
// Destinations are full addresses on johnstonlane.com: a bare path would keep the visitor on the old domain.
const NEW_SITE = "https://johnstonlane.com";
const on = (source: string, destination: string): Redirect => ({ source, destination: `${NEW_SITE}${destination}`, permanent: true, has: [{ type: "host", value: OLD_HOSTS }] });

export function legacyRedirects(): Redirect[] {
  const seen = new Set<string>();
  const homes = RAW_HOMES.split(";").flatMap((row) => {
    const name = row.trim().split("|")[0] ?? "";
    const from = oldSlug(name), to = slug(name);
    if (!name || !from || seen.has(from)) return [];
    seen.add(from);
    return [on(`/${from}`, RETIRED.has(to) ? "/stays" : `/stays/${to}`)];
  });
  const towns = Object.entries(TOWNS).map(([path, place]) => on(`/city/${path}`, `/stays?place=${encodeURIComponent(place)}`));
  return [
    ...homes,
    ...towns,
    on("/city/:any*", "/stays"),
    on("/contact", "/about"),
    on("/about-us", "/about"),
    on("/owners", "/owners"),
    on("/owner-login", "/owners/portal"),
    // Anything else on the old site lands on the home page rather than a dead end.
    on("/:path*", "/"),
  ];
}
