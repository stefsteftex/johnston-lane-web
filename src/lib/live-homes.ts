import "server-only";
import type { Home } from "@/data/homes";
import { getCatalog } from "./guesty/listings";

/** The same homes, with Guesty's live photos and prices when connected; the carried-over records otherwise. */
export async function withLive(homes: Home[]): Promise<Home[]> {
  const { homes: catalog } = await getCatalog();
  const bySlug = new Map(catalog.map((h) => [h.slug, h]));
  return homes.map((h) => bySlug.get(h.slug) ?? h);
}
