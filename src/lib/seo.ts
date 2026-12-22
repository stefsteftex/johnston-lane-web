// Titles, descriptions, canonical URLs and JSON-LD, ported from the Lovable site (src/data/site.ts pageHead,
// src/lib/schema.ts, src/data/destinations.ts). Built only from existing site data; never invent facts.
// Kept free of Next and "@/" imports so the rules can be tested with node --test.
import type { Metadata } from "next";
import type { Home } from "../data/homes.ts";
import { PHONES, RESERVATIONS_EMAIL, SITE_URL } from "../data/site.ts";

export const BRAND = "Johnston Lane";
export const SUFFIX = ` | ${BRAND}`;
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

/** Absolute URL on the primary host, never with a trailing slash (the home page is the bare host, as Next.js writes it). */
export const absolute = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** The site-wide share image from app/opengraph-image.tsx, named explicitly because a page's own openGraph replaces the inherited one. */
export const DEFAULT_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Johnston Lane: private residential rentals on the Gulf Coast, in the Smoky Mountains and Broken Bow" };

/** Drop " | Johnston Lane" when the full title is too long (the Lovable rule, tightened from 65 to 60 characters). */
export const fitTitle = (title: string, max = TITLE_MAX) => (title.length > max ? title.replace(/ \| Johnston Lane$/, "") : title);

/** Cut at a word boundary to at most 155 characters (Lovable destinations.ts). */
export const clip155 = (text: string) => {
  if (text.length <= 155) return text;
  const cut = text.slice(0, 154);
  const sp = cut.lastIndexOf(" ");
  return `${cut.slice(0, sp).replace(/[\s,;:.]+$/, "")}…`;
};

/** Cut at a word boundary to at most max characters (Lovable schema.ts). */
export const clip = (text: string, max = 155) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return `${(sp > 40 ? cut.slice(0, sp) : cut).replace(/[\s,;:.—-]+$/, "")}…`;
};

type MetaInput = { title: string; description: string; path: string; image?: { url: string; alt: string } | undefined; noindex?: boolean };

/**
 * Metadata for one page: the exact title (no template), description, self-referencing canonical, Open Graph and Twitter.
 * Without an image the site-wide opengraph-image applies.
 */
export function pageMeta({ title, description, path, image, noindex }: MetaInput): Metadata {
  const url = absolute(path);
  const images = image ? [{ url: image.url, alt: image.alt }] : [DEFAULT_IMAGE];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: BRAND, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

type Json = Record<string, unknown>;

export const organizationSchema = (): Json => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: BRAND,
  alternateName: "Southern Sands Property Management Group",
  url: SITE_URL,
  image: absolute("/opengraph-image"),
  email: RESERVATIONS_EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Galveston", addressRegion: "TX", postalCode: "77554", addressCountry: "US" },
  logo: `${SITE_URL}/brand/svg/johnston-lane-lockup-ink.svg`,
  telephone: PHONES.reservations.tel,
  contactPoint: ([["reservations", "reservations"], ["support", "customer support"], ["sales", "sales"]] as const).map(([key, contactType]) => ({ "@type": "ContactPoint", telephone: PHONES[key].tel, contactType, areaServed: "US", availableLanguage: "English" })),
  // Add sameAs with the Google Business Profile address once it exists.
  areaServed: ["Galveston, TX", "Crystal Beach, TX", "Jamaica Beach, TX", "Pigeon Forge, TN", "Broken Bow, OK"].map((name) => ({ "@type": "Place", name })),
});

const region = (home: Home) => (home.destination === "Smoky Mountains" ? "TN" : home.destination === "Broken Bow" ? "OK" : "TX");

export const vacationRentalSchema = (home: Home, opts: { description: string; images: string[]; beds?: string[] | undefined; bathrooms?: number | undefined }): Json => ({
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: home.name,
  identifier: home.listingId ?? home.slug,
  url: absolute(`/stays/${home.slug}`),
  description: opts.description,
  ...(opts.images.length ? { image: opts.images } : {}),
  address: { "@type": "PostalAddress", addressLocality: home.town || home.destination, addressRegion: region(home), addressCountry: "US" },
  containsPlace: {
    "@type": "Accommodation",
    ...(home.bedrooms ? { numberOfBedrooms: home.bedrooms } : {}),
    ...(opts.bathrooms ? { numberOfBathroomsTotal: opts.bathrooms } : {}),
    ...(home.sleeps ? { occupancy: { "@type": "QuantitativeValue", maxValue: home.sleeps } } : {}),
    ...(opts.beds?.length ? { bed: opts.beds.map((name) => ({ "@type": "BedDetails", name })) } : {}),
  },
  ...(home.tags.length ? { amenityFeature: home.tags.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })) } : {}),
});

export type Crumb = { name: string; path: string };
export const breadcrumbSchema = (items: Crumb[]): Json => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
});

export const faqSchema = (faqs: readonly (readonly [string, string])[]): Json => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const itemListSchema = (homes: Pick<Home, "name" | "slug">[]): Json => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  numberOfItems: homes.length,
  itemListElement: homes.map((home, i) => ({ "@type": "ListItem", position: i + 1, name: home.name, url: absolute(`/stays/${home.slug}`) })),
});

/** The first candidate that fits in TITLE_MAX characters, else the last (shortest) one. */
export const firstFit = (...candidates: string[]) => candidates.find((c) => c.length <= TITLE_MAX) ?? candidates[candidates.length - 1]!;

/**
 * "Kokomo | 3BR Home in Galveston, TX | Johnston Lane" (the Lovable format). Long names step down by dropping words only:
 * the suffix, then the state, then the kind, then the bedroom count.
 */
export const homeTitle = (home: Home) => {
  const state = home.destination === "Smoky Mountains" ? "TN" : home.destination === "Broken Bow" ? "OK" : "TX";
  const kind = home.destination === "Smoky Mountains" ? "Cabin in the Smoky Mountains" : home.destination === "Broken Bow" ? "Cabin in Broken Bow"
    : `${home.tags.includes("Beachfront") ? "Beachfront " : home.tags.includes("Bayfront") ? "Bayfront " : ""}Home in ${home.town || "the Gulf Coast"}`;
  const where = home.destination === "Gulf Coast" ? home.town || "the Gulf Coast" : home.destination === "Smoky Mountains" ? "the Smoky Mountains" : "Broken Bow";
  const base = `${home.name} | ${home.bedrooms}BR ${kind}`;
  return firstFit(`${base}, ${state}${SUFFIX}`, `${base}, ${state}`, base, `${home.name} | ${home.bedrooms}BR in ${where}`, `${home.name}, ${where}`, home.name);
};

/** The home's own intro line when there is one, else its facts. */
export const homeDescription = (home: Home, tag?: string) =>
  clip(tag ?? `${home.name}: ${home.bedrooms}-bedroom home in ${home.place}, sleeps ${home.sleeps}.${home.tags.length ? ` ${home.tags.join(", ")}.` : ""}`);
