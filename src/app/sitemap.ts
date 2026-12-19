import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { homes } = await getCatalog();
  const pages = ["", "/stays", "/destinations", "/about", "/team", "/owners", "/welcome"].map((p) => ({ url: `${SITE_URL}${p}` }));
  return [...pages, ...homes.map((h) => ({ url: `${SITE_URL}/stays/${h.slug}` }))];
}
