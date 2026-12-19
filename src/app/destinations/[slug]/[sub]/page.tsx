import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AmenityBody, TownBody } from "@/components/seo/PlacePages";
import { AMENITY_PAGES, TOWN_COPY, TOWN_SLUGS, amenityDescription, amenityPage, amenityTitle, findAmenity, findScope, townDescription, townName, townTitle, type AmenityPage } from "@/data/places";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string; sub: string }> };

/** /destinations/gulf-coast/<town> and /destinations/<destination>/<amenity>. */
export function generateStaticParams() {
  return [
    ...TOWN_SLUGS.map((sub) => ({ slug: "gulf-coast", sub })),
    ...AMENITY_PAGES.filter((p) => p.scope.kind === "edition").map((p) => ({ slug: p.scope.slug, sub: p.amenity.slug })),
  ];
}

type Resolved = { town: string } | { page: AmenityPage } | null;
function resolve(slug: string, sub: string): Resolved {
  const town = slug === "gulf-coast" ? townName(sub) : undefined;
  if (town && TOWN_COPY[town]) return { town };
  const page = amenityPage(findScope("edition", slug), findAmenity(sub));
  return page ? { page } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub } = await params;
  const r = resolve(slug, sub);
  if (!r) return {};
  if ("town" in r) return pageMeta({ title: townTitle(r.town), description: townDescription(r.town), path: `/destinations/gulf-coast/${sub}` });
  return pageMeta({ title: amenityTitle(r.page), description: amenityDescription(r.page), path: r.page.path });
}

export default async function Page({ params }: Props) {
  const { slug, sub } = await params;
  const r = resolve(slug, sub);
  if (!r) notFound();
  return "town" in r ? <TownBody slug={sub} town={r.town} /> : <AmenityBody p={r.page} />;
}
