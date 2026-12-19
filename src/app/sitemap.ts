import type { MetadataRoute } from "next";
import { SAMPLE_HOMES } from "@/data/homes";
import { indexablePaths } from "@/data/routes";
import { getCatalog } from "@/lib/guesty/listings";
import { absolute } from "@/lib/seo";

export const revalidate = 3600;

/** Every indexable page on the primary host: no redirects, no noindex pages, no query strings. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { homes } = await getCatalog();
  const slugs = [...new Set([...SAMPLE_HOMES.map((h) => h.slug), ...homes.map((h) => h.slug)])];
  return indexablePaths(slugs).map((path) => ({ url: absolute(path) }));
}
