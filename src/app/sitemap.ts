import type { MetadataRoute } from "next";
import { COMING_SOON, DESTINATIONS, SITE_URL } from "@/data/site";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { homes } = await getCatalog();
  const pages = ["", "/stays", "/destinations", "/about", "/team", "/owners", "/welcome"].map((p) => ({ url: `${SITE_URL}${p}` }));
  return [...pages, ...[...DESTINATIONS, ...COMING_SOON].map((d) => ({ url: `${SITE_URL}/destinations/${d.slug}` })), ...homes.map((h) => ({ url: `${SITE_URL}/stays/${h.slug}` }))];
}
