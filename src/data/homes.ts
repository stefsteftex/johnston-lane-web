import { LISTING_IDS, PHOTO_IDS, RAW_HOMES, RETIRED } from "./inventory";

export type Destination = "Gulf Coast" | "Smoky Mountains" | "Broken Bow";
export type Home = {
  slug: string;
  name: string;
  bedrooms: number;
  bathrooms: number | null;
  sleeps: number;
  town: string;
  place: string;
  destination: Destination;
  tags: string[];
  listingId: string | null;
  photos: string[];
  /** Null until Guesty supplies it. Never invented. */
  description: string | null;
  amenities: string[];
  /** Live coordinates come from Guesty. Without keys, homes sit at their town's centre, spread slightly so pins do not stack. */
  lat: number | null;
  lng: number | null;
  approximate: boolean;
  from: number | null;
};

const TAGS: Record<string, string> = { bf: "Beachfront", bay: "Bayfront", pet: "Pet friendly", pool: "Private pool", tub: "Hot tub" };
export const TAG_LIST = Object.values(TAGS);
const TOWNS: Record<string, { town: string; place: string; destination: Destination; lat: number; lng: number }> = {
  G: { town: "Galveston", place: "Galveston, TX", destination: "Gulf Coast", lat: 29.2466, lng: -94.8891 },
  C: { town: "Crystal Beach", place: "Crystal Beach, TX", destination: "Gulf Coast", lat: 29.4569, lng: -94.6338 },
  J: { town: "Jamaica Beach", place: "Jamaica Beach, TX", destination: "Gulf Coast", lat: 29.1897, lng: -94.9796 },
  S: { town: "Smoky Mountains", place: "Smoky Mountains, TN", destination: "Smoky Mountains", lat: 35.7884, lng: -83.5543 },
  B: { town: "Broken Bow", place: "Broken Bow, OK", destination: "Broken Bow", lat: 34.1487, lng: -94.7527 },
};
export const TOWN_LIST = Object.values(TOWNS).map((t) => t.town);

export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const IMAGE_HOST = "https://assets.guesty.com/image/upload";
const IMAGE_FOLDER = "listing_images_s3/production/property-photos/37a2d9d5523e85c39b1520df59e1668567d595845193dac6";
/** A resized copy from Guesty's image host. */
export const guestyPhoto = (listingId: string, photoId: string, width = 1200) =>
  `${IMAGE_HOST}/w_${width},c_limit,f_auto,q_auto/${IMAGE_FOLDER}/${listingId}/${photoId}`;

// Small deterministic offset so sample pins fan out around the town centre.
function spread(slug: string) {
  let h = 2166136261;
  for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const a = ((h >>> 0) % 360) * (Math.PI / 180);
  const r = 0.004 + (((h >>> 9) % 100) / 100) * 0.03;
  return { dLat: Math.sin(a) * r, dLng: Math.cos(a) * r * 1.6 };
}

export const SAMPLE_HOMES: Home[] = RAW_HOMES.split(";").flatMap((row) => {
  const [name = "", br = "0", sl = "0", code = "", tags = ""] = row.trim().split("|");
  const slug = slugify(name);
  const t = TOWNS[code];
  if (!name || !t || RETIRED.has(slug)) return [];
  const listingId = LISTING_IDS[slug] ?? null;
  const { dLat, dLng } = spread(slug);
  return [{
    slug, name, bedrooms: Number(br), bathrooms: null, sleeps: Number(sl),
    town: t.town, place: t.place, destination: t.destination,
    tags: tags ? tags.split(",").map((k) => TAGS[k] ?? k) : [],
    listingId,
    photos: listingId ? (PHOTO_IDS[listingId] ?? []).map((id) => guestyPhoto(listingId, id)) : [],
    description: null, amenities: [],
    lat: t.lat + dLat, lng: t.lng + dLng, approximate: true, from: null,
  }];
});

/** The Guesty listing and photo IDs behind a home's nth photograph, from the carried-over inventory. */
export const LISTING_PHOTO = (slug: string, n = 0) => {
  const listingId = LISTING_IDS[slug];
  const photoId = listingId ? PHOTO_IDS[listingId]?.[n] : undefined;
  return listingId && photoId ? { listingId, photoId } : null;
};

export const FEATURED_SLUGS = ["beachfront-elegance", "the-elissa-house", "clouds-and-mountains-lodge"];
export const SLUG_BY_LISTING = Object.fromEntries(Object.entries(LISTING_IDS).map(([slug, id]) => [id, slug]));
