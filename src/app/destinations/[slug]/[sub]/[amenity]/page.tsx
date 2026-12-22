import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AmenityBody } from "@/components/seo/PlacePages";
import { AMENITY_PAGES, amenityDescription, amenityPage, amenityTitle, findAmenity, findScope } from "@/data/places";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string; sub: string; amenity: string }> };

/** /destinations/gulf-coast/<town>/<amenity>. */
export function generateStaticParams() {
  return AMENITY_PAGES.filter((p) => p.scope.kind === "town").map((p) => ({ slug: "gulf-coast", sub: p.scope.slug, amenity: p.amenity.slug }));
}

const resolve = (slug: string, sub: string, amenity: string) => (slug === "gulf-coast" ? amenityPage(findScope("town", sub), findAmenity(amenity)) : undefined);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub, amenity } = await params;
  const p = resolve(slug, sub, amenity);
  return p ? pageMeta({ title: amenityTitle(p), description: amenityDescription(p), path: p.path }) : {};
}

export default async function Page({ params }: Props) {
  const { slug, sub, amenity } = await params;
  const p = resolve(slug, sub, amenity);
  if (!p) notFound();
  return <AmenityBody p={p} />;
}
