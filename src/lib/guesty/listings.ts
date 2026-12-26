import "server-only";
import { store } from "../store";
import { FEATURED_SLUGS, SAMPLE_HOMES, SLUG_BY_LISTING, slugify, type Destination, type Home } from "@/data/homes";
import { guestyConfigured } from "./auth";
import { guesty } from "./client";

type RawListing = {
  _id: string; title?: string; nickname?: string;
  address?: { city?: string; state?: string; full?: string; lat?: number; lng?: number };
  publicDescription?: { summary?: string; space?: string };
  prices?: { basePrice?: number; currency?: string };
  accommodates?: number; bedrooms?: number; bathrooms?: number;
  amenities?: string[]; tags?: string[];
  pictures?: { original?: string; large?: string; regular?: string }[];
};
type Page = { results?: RawListing[]; pagination?: { cursor?: { next?: string } } };

const CATALOG_KEY = "guesty:catalog:v1";
const CATALOG_TTL = 3600;
let memo: { homes: Home[]; until: number } | null = null;

function destinationOf(state?: string): Destination {
  if (state && /^(tn|tennessee|ga|georgia)$/i.test(state.trim())) return "Smoky Mountains";
  if (state && /^(ok|oklahoma)$/i.test(state.trim())) return "Broken Bow";
  return "Gulf Coast";
}

function toHome(raw: RawListing): Home {
  const name = (raw.title ?? raw.nickname ?? "Residence").replace(/\s*\(\d+\)\s*$/, "");
  const slug = SLUG_BY_LISTING[raw._id] ?? slugify(name);
  const known = SAMPLE_HOMES.find((h) => h.slug === slug);
  const lat = Number.isFinite(raw.address?.lat) ? raw.address!.lat! : null;
  const lng = Number.isFinite(raw.address?.lng) ? raw.address!.lng! : null;
  const photos = (raw.pictures ?? []).flatMap((p) => { const u = p.original ?? p.large ?? p.regular; return u?.startsWith("https://") ? [u] : []; }).slice(0, 24);
  return {
    slug, name,
    bedrooms: raw.bedrooms ?? known?.bedrooms ?? 0,
    bathrooms: raw.bathrooms ?? null,
    sleeps: raw.accommodates ?? known?.sleeps ?? 0,
    town: known?.town ?? raw.address?.city ?? "",
    place: known?.place ?? [raw.address?.city, raw.address?.state].filter(Boolean).join(", "),
    destination: known?.destination ?? destinationOf(raw.address?.state),
    tags: known?.tags ?? [],
    listingId: raw._id,
    photos: photos.length ? photos : known?.photos ?? [],
    description: raw.publicDescription?.summary?.trim() || null,
    amenities: raw.amenities ?? [],
    lat, lng, approximate: false,
    from: Number.isFinite(raw.prices?.basePrice) ? raw.prices!.basePrice! : null,
  };
}

/** Every listing, read page by page. Guesty pages with a cursor, 100 at a time. */
async function fetchCatalog(): Promise<Home[]> {
  const homes: Home[] = [];
  let cursor = "";
  for (let page = 0; page < 20; page++) {
    const query = new URLSearchParams({ limit: "100", ...(cursor ? { cursor } : {}) });
    const result = await guesty<Page>(`/listings?${query}`);
    homes.push(...(result.results ?? []).map(toHome));
    cursor = result.pagination?.cursor?.next ?? "";
    if (!cursor) break;
  }
  return homes.sort((a, b) => a.name.localeCompare(b.name));
}

export type Catalog = { homes: Home[]; live: boolean };

/** The catalogue guests browse. Live from Guesty and refreshed hourly; the carried-over list when keys are absent or Guesty is down. */
export async function getCatalog(): Promise<Catalog> {
  if (!guestyConfigured()) return { homes: SAMPLE_HOMES, live: false };
  if (memo && memo.until > Date.now()) return { homes: memo.homes, live: true };
  try {
    let homes = await store.get<Home[]>(CATALOG_KEY);
    if (!homes?.length) {
      homes = await fetchCatalog();
      if (homes.length) await store.set(CATALOG_KEY, homes, CATALOG_TTL);
    }
    if (!homes.length) return { homes: SAMPLE_HOMES, live: false };
    // Fifteen minutes in this instance's memory keeps reads of the shared store, and its data allowance, low.
    memo = { homes, until: Date.now() + 15 * 60_000 };
    return { homes, live: true };
  } catch (error) {
    console.warn("Catalogue fell back to the carried-over list", error instanceof Error ? error.message : error);
    return { homes: SAMPLE_HOMES, live: false };
  }
}

export async function getHome(slug: string) {
  const { homes, live } = await getCatalog();
  return { home: homes.find((h) => h.slug === slug) ?? null, live };
}

export async function getFeatured() {
  const { homes } = await getCatalog();
  const picked = FEATURED_SLUGS.flatMap((s) => homes.find((h) => h.slug === s) ?? []);
  return picked.length ? picked : homes.filter((h) => h.photos.length).slice(0, 3);
}

/** Listing IDs free for the dates and party size. Always live. Null when Guesty is not connected. */
export async function availableListingIds(checkIn: string, checkOut: string, guests: number): Promise<Set<string> | null> {
  if (!guestyConfigured()) return null;
  const ids = new Set<string>();
  let cursor = "";
  for (let page = 0; page < 20; page++) {
    const query = new URLSearchParams({ checkIn, checkOut, minOccupancy: String(guests), limit: "100", ...(cursor ? { cursor } : {}) });
    const result = await guesty<Page>(`/listings?${query}`);
    for (const l of result.results ?? []) ids.add(l._id);
    cursor = result.pagination?.cursor?.next ?? "";
    if (!cursor) break;
  }
  return ids;
}
