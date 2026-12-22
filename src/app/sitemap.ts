import type { MetadataRoute } from "next";
import { pagePaths } from "@/data/routes";
import { getCatalog } from "@/lib/guesty/listings";
import { absolute } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { homes } = await getCatalog();
  return [...pagePaths(), ...homes.map((h) => `/stays/${h.slug}`)].map((path) => ({ url: absolute(path) }));
}
