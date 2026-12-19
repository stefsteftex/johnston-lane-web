import type { Metadata } from "next";
import { STATIC_META } from "@/data/meta";
import { Search } from "@/components/Search";
import { DESTINATIONS } from "@/data/site";
import { availableListingIds, getCatalog } from "@/lib/guesty/listings";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ ...STATIC_META["/stays"], path: "/stays" });

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export default async function StaysPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const place = one("place"), checkIn = one("checkIn"), checkOut = one("checkOut");
  const guests = String(Math.min(60, Math.max(1, Number(one("guests")) || 2)));
  const { homes, live } = await getCatalog();

  let list = place ? homes.filter((h) => h.destination === place || h.town === place) : homes;
  list = list.filter((h) => !h.sleeps || h.sleeps >= Number(guests));
  let datesApplied = false;
  if (live && checkIn && checkOut && DATE.test(checkIn) && DATE.test(checkOut) && checkOut > checkIn) {
    // Availability is always asked of Guesty live. If Guesty cannot answer, show everything rather than an empty page.
    const ids = await availableListingIds(checkIn, checkOut, Number(guests)).catch(() => null);
    if (ids) { list = list.filter((h) => h.listingId && ids.has(h.listingId)); datesApplied = true; }
  }
  return (
    <>
      <section className="wrap pt-36">
        <h1 className="display text-[clamp(3rem,7vw,6rem)]">The collection</h1>
        <p className="mt-4 text-xl text-olive">{homes.length} private residences on the Gulf Coast, in the Smoky Mountains and Broken Bow.</p>
      </section>
      <Search homes={list} places={DESTINATIONS.map((d) => d.name)} live={live} datesApplied={datesApplied} initial={{ place, checkIn, checkOut, guests }} />
    </>
  );
}
