import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { SAMPLE_HOMES } from "../src/data/homes.ts";
import { agrees, detailFor } from "../src/data/home-details/index.ts";
import { STATIC_META } from "../src/data/meta.ts";
import { AMENITY_PAGES, EDITIONS, TOWN_COPY, TOWN_SLUGS, amenityDescription, amenityTitle, editionDescription, editionTitle, townDescription, townFaq, townHomes, townName, townTitle } from "../src/data/places.ts";
import { GUIDES } from "../src/data/guide.ts";
import { OLD_PAGES, oldSiteRedirects, siteRedirects, type Redirect } from "../src/data/redirects.ts";
import { pagePaths } from "../src/data/routes.ts";
import { SITE_URL } from "../src/data/site.ts";
import { DESCRIPTION_MAX, TITLE_MAX, homeDescription, homeTitle, organizationSchema, vacationRentalSchema } from "../src/lib/seo.ts";
import { NOT_CARRIED_OVER, OLD_HOME_PATHS } from "./old-site-homes.ts";

const pages = new Set([...pagePaths(), ...SAMPLE_HOMES.map((h) => `/stays/${h.slug}`)]);
/** The first matching redirect, read the way Next.js reads it: in order and ignoring case. */
const match = (list: Redirect[], path: string) => list.find((r) => {
  const pattern = r.source.replace("\\+", "+");
  const wild = pattern.endsWith("/:path*") ? pattern.slice(0, -"/:path*".length).toLowerCase() : null;
  const p = path.toLowerCase();
  return wild === null ? pattern.toLowerCase() === p : p === wild || p.startsWith(`${wild}/`);
});
const target = (r: Redirect) => r.destination.replace(SITE_URL, "") || "/";

test("every page address has an app route and appears once", () => {
  const app = join(import.meta.dirname, "../src/app");
  assert.equal(new Set(pagePaths()).size, pagePaths().length);
  for (const path of Object.keys(STATIC_META)) assert.ok(existsSync(join(app, path, "page.tsx")), path);
});

test("every old Southern Sands house address goes to that house, or to all homes when it is not here", () => {
  const list = oldSiteRedirects();
  for (const path of OLD_HOME_PATHS) {
    const r = match(list, `/${path}`)!;
    const to = target(r);
    assert.ok(pages.has(to), `${path} goes to ${to}, which is not a page`);
    assert.equal(to === "/stays", NOT_CARRIED_OVER.includes(path), `${path} goes to ${to}`);
  }
});

test("other redirects end on a real page and never chain", () => {
  for (const [from, to] of OLD_PAGES) assert.ok(pages.has(to), `${from} goes to ${to}`);
  for (const r of siteRedirects()) {
    assert.ok(pages.has(r.destination), r.source);
    assert.ok(!pages.has(r.source), `${r.source} hides a page`);
    assert.ok(!match(siteRedirects(), r.destination), r.source);
  }
});

test("titles and descriptions are short enough and never repeat", () => {
  const entries: [string, string, string][] = [
    ...Object.entries(STATIC_META).map(([path, m]): [string, string, string] => [path, m.title, m.description]),
    ...EDITIONS.map((e): [string, string, string] => [e.slug, editionTitle(e), editionDescription(e)]),
    ...TOWN_SLUGS.map((t): [string, string, string] => [t, townTitle(townName(t)!), townDescription(townName(t)!)]),
    ...AMENITY_PAGES.map((p): [string, string, string] => [p.path, amenityTitle(p), amenityDescription(p)]),
    ...SAMPLE_HOMES.map((h): [string, string, string] => [h.slug, homeTitle(h), homeDescription(h, detailFor(h)?.tag)]),
  ];
  for (const [path, title, description] of entries) {
    assert.ok(title.length <= TITLE_MAX, `${path}: ${title.length} characters`);
    assert.ok(description.length >= 40 && description.length <= DESCRIPTION_MAX, `${path}: ${description.length} characters`);
  }
  for (const i of [1, 2] as const) {
    const seen = entries.map((e) => e[i]);
    assert.deepEqual(seen.filter((v, k) => seen.indexOf(v) !== k), []);
  }
});

test("the Galveston and Crystal Beach pages carry more than 500 words of their own", () => {
  for (const slug of ["galveston", "crystal-beach"]) {
    const town = townName(slug)!;
    const copy = TOWN_COPY[town]!;
    const guide = GUIDES.find((g) => g.key === slug)!;
    const text = [copy.intro, ...copy.about, ...copy.good, ...townFaq(town, townHomes(town)).flat(), ...(guide.do ?? []), ...(guide.eat ?? []).flatMap((e) => [e.name, e.addr])].join(" ");
    assert.ok(text.split(/\s+/).length > 500, `${town}: ${text.split(/\s+/).length} words`);
  }
});

test("carried-over home text never contradicts the bedroom or guest count", () => {
  assert.equal(agrees({ bedrooms: 5, sleeps: 22 }, "This 4-bedroom retreat"), false);
  assert.equal(agrees({ bedrooms: 5, sleeps: 22 }, "Five bedrooms, sleeps up to 22"), true);
  for (const h of SAMPLE_HOMES) {
    const d = detailFor(h);
    for (const line of [d?.tag, d?.ab, ...(d?.hl ?? [])]) if (line) assert.ok(agrees(h, line), `${h.slug}: ${line}`);
  }
});

test("structured data names the business and each rental", () => {
  const org = organizationSchema() as { "@type": string[]; telephone: string; address: { addressLocality: string } };
  assert.ok(org["@type"].includes("LocalBusiness"));
  assert.equal(org.telephone, "+14092550360");
  assert.equal(org.address.addressLocality, "Galveston");
  const home = SAMPLE_HOMES[0]!;
  const rental = vacationRentalSchema(home, { description: "x", images: home.photos }) as { "@type": string; url: string };
  assert.equal(rental["@type"], "VacationRental");
  assert.equal(rental.url, `${SITE_URL}/stays/${home.slug}`);
});

test("no town page repeats a question", () => {
  for (const slug of TOWN_SLUGS) {
    const questions = townFaq(townName(slug)!, townHomes(townName(slug)!)).map(([q]) => q);
    assert.equal(new Set(questions).size, questions.length, `${slug}: ${questions.join(" | ")}`);
  }
});
