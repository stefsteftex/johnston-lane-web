import assert from "node:assert/strict";
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { SAMPLE_HOMES } from "../src/data/homes.ts";
import { RETIRED } from "../src/data/inventory.ts";
import { STATIC_META } from "../src/data/meta.ts";
import { CASES, OWNER_MARKETS, caseDescription, caseTitle, ownerMarketDescription, ownerMarketTitle } from "../src/data/owners.ts";
import { AMENITY_PAGES, EDITIONS, TOWN_SLUGS, amenityDescription, amenityTitle, editionDescription, editionTitle, townDescription, townName, townTitle } from "../src/data/places.ts";
import { REDIRECTS } from "../src/data/redirects.ts";
import { indexablePaths } from "../src/data/routes.ts";
import { SITE_URL } from "../src/data/site.ts";
import { getDetail } from "../src/data/home-details/index.ts";
import { DESCRIPTION_MAX, TITLE_MAX, absolute, breadcrumbSchema, homeDescription, homeTitle, organizationSchema, vacationRentalSchema } from "../src/lib/seo.ts";

// The old Lovable sitemap (src/lib/sitemap-entries.ts on Dec 17-19, 2026): static routes, open destinations, Gulf Coast towns,
// amenity pages, owner markets, case studies and every active home.
const OLD_STATIC = ["/", "/about", "/destinations", "/guide", "/itinerary", "/notes", "/owners", "/owners/management", "/owners/pricing", "/owners/case-studies", "/privacy", "/stays", "/team", "/terms", "/the-lane"];
const OLD_PLACES = [
  "/destinations/gulf-coast", "/destinations/smoky-mountains", "/destinations/broken-bow",
  "/destinations/gulf-coast/galveston", "/destinations/gulf-coast/crystal-beach", "/destinations/gulf-coast/jamaica-beach",
  ...["beachfront", "bayfront", "pet-friendly", "private-pool", "hot-tub"].map((a) => `/destinations/gulf-coast/galveston/${a}`),
  ...["beachfront", "pet-friendly", "private-pool", "hot-tub"].map((a) => `/destinations/gulf-coast/crystal-beach/${a}`),
  "/destinations/smoky-mountains/private-pool",
];
const OLD_OWNERS = ["/owners/galveston", "/owners/crystal-beach", "/owners/smoky-mountains", ...["breezy-days", "beachfront-elegance", "pelicans-island", "emerald-isle"].map((s) => `/owners/case-studies/${s}`)];
const OLD_SITEMAP = [...OLD_STATIC, ...OLD_PLACES, ...OLD_OWNERS, ...SAMPLE_HOMES.map((h) => `/stays/${h.slug}`)];
const OLD_PRIVATE = ["/account", "/auth", "/saved", "/trips", "/trips/abc123", "/booking-confirmation", "/booking-status", "/brand", "/brand-directions", "/editions", "/editions/gulf-coast"];

const redirectFor = (path: string) => REDIRECTS.find((r) => r.source === path || (r.source.endsWith("/:path*") && path.startsWith(r.source.slice(0, -"/:path*".length) + "/")));

/** App Router patterns from src/app: every folder with a page.tsx or route.ts. */
function routePatterns(dir = join(import.meta.dirname, "../src/app"), prefix = ""): RegExp[] {
  const out: RegExp[] = [];
  if (existsSync(join(dir, "page.tsx")) || existsSync(join(dir, "route.ts"))) {
    out.push(new RegExp(`^${(prefix || "/").replace(/\[[^\]]+\]/g, "[^/]+").replace(/\./g, "\\.")}$`));
  }
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && !e.name.startsWith("_") && e.name !== "api") out.push(...routePatterns(join(dir, e.name), `${prefix}/${e.name}`));
  }
  return out;
}
const PATTERNS = routePatterns();
const hasPage = (path: string) => PATTERNS.some((p) => p.test(path));

test("the old sitemap had 185 addresses", () => {
  assert.equal(OLD_SITEMAP.length, 185);
  assert.equal(new Set(OLD_SITEMAP).size, 185);
});

test("every old Lovable sitemap address is a page here or a permanent redirect", () => {
  const pages = new Set(indexablePaths());
  for (const path of OLD_SITEMAP) {
    const ok = pages.has(path) || Boolean(redirectFor(path));
    assert.ok(ok, `${path} would 404`);
  }
  assert.ok(pages.has("/llms.txt") || hasPage("/llms.txt"), "/llms.txt is served");
});

test("every indexable address has an app route", () => {
  for (const path of indexablePaths()) assert.ok(hasPage(path), `no route for ${path}`);
});

test("old private pages redirect to a public page instead of 404", () => {
  const pages = new Set(indexablePaths());
  for (const path of OLD_PRIVATE) {
    const r = redirectFor(path);
    assert.ok(r, `${path} has no redirect`);
    assert.ok(pages.has(r.destination), `${path} redirects to ${r.destination}, which is not indexable`);
  }
});

test("retired homes redirect permanently to /stays and are not listed", () => {
  assert.equal(RETIRED.size, 15);
  const pages = new Set(indexablePaths());
  for (const slug of RETIRED) {
    const r = redirectFor(`/stays/${slug}`);
    assert.deepEqual(r, { source: `/stays/${slug}`, destination: "/stays", permanent: true });
    assert.ok(!pages.has(`/stays/${slug}`));
  }
});

test("no redirect, canonical, sitemap entry or schema URL uses the apex host", () => {
  assert.equal(SITE_URL, "https://www.johnstonlane.com");
  const apex = /^https?:\/\/johnstonlane\.com/;
  for (const r of REDIRECTS) {
    assert.ok(r.destination.startsWith("/"), `${r.source} must redirect on this host`);
    assert.ok(!r.destination.includes("johnstonlane.com"));
  }
  for (const path of indexablePaths()) {
    const url = absolute(path);
    assert.ok(url.startsWith(SITE_URL), url);
    assert.ok(!apex.test(url), url);
    assert.ok(!url.endsWith("/"), `${url} has a trailing slash`);
  }
  const org = JSON.stringify(organizationSchema());
  assert.ok(!/"https?:\/\/johnstonlane\.com/.test(org));
  assert.ok(!/"https?:\/\/johnstonlane\.com/.test(JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }]))));
});

test("sitemap has no redirecting or private addresses", () => {
  const paths = indexablePaths();
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.ok(!redirectFor(path), `${path} redirects`);
    assert.ok(!/^\/(checkout|api|owners\/portal)/.test(path), `${path} is not indexable`);
  }
});

function checkMeta(entries: [string, { title: string; description: string }][]) {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const [path, { title, description }] of entries) {
    assert.ok(title.length > 0 && title.length <= TITLE_MAX, `${path} title is ${title.length} characters: ${title}`);
    assert.ok(description.length >= 50 && description.length <= DESCRIPTION_MAX, `${path} description is ${description.length} characters`);
    assert.ok(!titles.has(title), `${path} repeats the title of ${titles.get(title)}`);
    assert.ok(!descriptions.has(description), `${path} repeats the description of ${descriptions.get(description)}`);
    titles.set(title, path);
    descriptions.set(description, path);
  }
}

test("static pages have unique titles of at most 60 characters and descriptions of at most 160", () => {
  checkMeta(Object.entries(STATIC_META));
  for (const path of Object.keys(STATIC_META)) assert.ok(indexablePaths().includes(path), `${path} missing from sitemap`);
});

test("destination, town, amenity, owner and case pages have unique, short titles and descriptions", () => {
  checkMeta([
    ...Object.entries(STATIC_META),
    ...EDITIONS.map((e): [string, { title: string; description: string }] => [`/destinations/${e.slug}`, { title: editionTitle(e), description: editionDescription(e) }]),
    ...TOWN_SLUGS.map((t): [string, { title: string; description: string }] => [t, { title: townTitle(townName(t)!), description: townDescription(townName(t)!) }]),
    ...AMENITY_PAGES.map((p): [string, { title: string; description: string }] => [p.path, { title: amenityTitle(p), description: amenityDescription(p) }]),
    ...Object.values(OWNER_MARKETS).map((m): [string, { title: string; description: string }] => [m.slug, { title: ownerMarketTitle(m), description: ownerMarketDescription(m) }]),
    ...CASES.map((c): [string, { title: string; description: string }] => [c.name, { title: caseTitle(c), description: caseDescription(c) }]),
  ]);
});

test("every home has a unique title of at most 60 characters and a description of at most 160", () => {
  const titles = new Set<string>();
  for (const h of SAMPLE_HOMES) {
    const title = homeTitle(h);
    const description = homeDescription(h, getDetail(h.slug)?.tag);
    assert.ok(title.length <= TITLE_MAX, `${h.slug}: ${title}`);
    assert.ok(title.startsWith(h.name), title);
    assert.ok(description.length <= DESCRIPTION_MAX, h.slug);
    assert.ok(!titles.has(title), title);
    titles.add(title);
  }
});

test("structured data is valid JSON with the expected types", () => {
  const home = SAMPLE_HOMES.find((h) => h.slug === "beachfront-elegance")!;
  const rental = JSON.parse(JSON.stringify(vacationRentalSchema(home, { description: "x", images: home.photos, beds: ["Queen"], bathrooms: 3.5 })));
  assert.equal(rental["@type"], "VacationRental");
  assert.equal(rental.url, `${SITE_URL}/stays/beachfront-elegance`);
  assert.equal(rental.containsPlace["@type"], "Accommodation");
  const org = organizationSchema() as { contactPoint: { telephone: string }[]; url: string; sameAs: unknown[] };
  assert.deepEqual(org.contactPoint.map((c) => c.telephone), ["+14092550360", "+14094075020", "+14092550822"]);
  assert.equal(org.url, SITE_URL);
  assert.deepEqual(org.sameAs, []);
});
