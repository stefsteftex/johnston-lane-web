import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingBox } from "@/components/BookingBox";
import { HomeMap } from "@/components/Maps";
import { DrawRule } from "@/components/motion";
import { Lightbox, PhotoTile } from "@/components/stay/Lightbox";
import { StayBar, StayHero, type Neighbor } from "@/components/stay/StayChrome";
import { HomeCard } from "@/components/HomeCard";
import { LivingPhoto } from "@/components/LivingPhoto";
import type { Home } from "@/data/homes";
import { SITE_URL } from "@/data/site";
import { storyFor } from "@/data/stories";
import { specs } from "@/lib/format";
import { getCatalog, getHome } from "@/lib/guesty/listings";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { home } = await getHome(slug);
  if (!home) return { title: "Residence not found" };
  const description = (home.description ?? storyFor(home).lead).replace(/\s+/g, " ").slice(0, 158);
  const image = home.photos[0]?.replace(/\/w_\d+,/, "/w_1200,");
  return {
    title: `${home.name}, ${home.place}`,
    description,
    alternates: { canonical: `/stays/${home.slug}` },
    openGraph: { title: `${home.name}, ${home.place}`, description, url: `/stays/${home.slug}`, ...(image ? { images: [{ url: image, width: 1200, alt: `${home.name}, ${home.place}` }] } : {}) },
  };
}

const neighbor = (h: Home): Neighbor => ({ slug: h.slug, name: h.name, town: h.town, specs: specs(h), photo: h.photos[0] ?? null, tags: h.tags });

export default async function StayPage({ params, searchParams }: Props) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const { home, live } = await getHome(slug);
  if (!home) notFound();
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const { homes } = await getCatalog();

  // Houses in the same destination, town by town and then by name. Previous and next wrap around,
  // so a guest can keep going without ever reaching a dead end.
  const ring = homes.filter((h) => h.destination === home.destination).sort((a, b) => a.town.localeCompare(b.town) || a.name.localeCompare(b.name));
  const at = ring.findIndex((h) => h.slug === home.slug);
  const prev = ring.length > 1 ? ring[(at - 1 + ring.length) % ring.length]! : null;
  const next = ring.length > 1 ? ring[(at + 1) % ring.length]! : null;
  const sameTown = ring.filter((h) => h.town === home.town);
  const position = `${sameTown.findIndex((h) => h.slug === home.slug) + 1} of ${sameTown.length} in ${home.town}`;
  // Dates and guests travel with the guest from house to house.
  const checkIn = one("checkIn"), checkOut = one("checkOut"), guests = one("guests");
  const query = checkIn && checkOut ? `?${new URLSearchParams({ checkIn, checkOut, ...(guests ? { guests } : {}) })}` : "";

  const story = storyFor(home);
  const basics = { name: home.name, place: home.place, town: home.town, destination: home.destination, specs: specs(home), tags: home.tags, photos: home.photos };
  const rest = home.photos.slice(1);
  const nearby = sameTown.filter((h) => h.slug !== home.slug && h.photos.length).slice(0, 8);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VacationRental",
        name: home.name,
        url: `${SITE_URL}/stays/${home.slug}`,
        description: home.description ?? story.lead,
        image: home.photos.slice(0, 8),
        address: { "@type": "PostalAddress", addressLocality: home.town === "Smoky Mountains" ? undefined : home.town, addressRegion: home.place.split(", ")[1], addressCountry: "US" },
        ...(home.lat != null && home.lng != null && !home.approximate ? { geo: { "@type": "GeoCoordinates", latitude: home.lat, longitude: home.lng } } : {}),
        containsPlace: { "@type": "Accommodation", numberOfBedrooms: home.bedrooms || undefined, numberOfBathroomsTotal: home.bathrooms ?? undefined, occupancy: home.sleeps ? { "@type": "QuantitativeValue", maxValue: home.sleeps } : undefined },
        petsAllowed: home.tags.includes("Pet friendly") || undefined,
        brand: { "@type": "Brand", name: "Johnston Lane" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Residences", item: `${SITE_URL}/stays` },
          { "@type": "ListItem", position: 2, name: home.destination, item: `${SITE_URL}/stays?place=${encodeURIComponent(home.destination)}` },
          { "@type": "ListItem", position: 3, name: home.name, item: `${SITE_URL}/stays/${home.slug}` },
        ],
      },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <StayHero home={basics} prev={prev && neighbor(prev)} next={next && neighbor(next)} query={query} position={position} />
      <StayBar home={basics} prev={prev && neighbor(prev)} next={next && neighbor(next)} query={query} neighbors={ring.map(neighbor)} current={home.slug} />
      <Lightbox photos={home.photos} name={home.name} />

      {/* On phones: the story, then the booking box, then the rest. On larger screens the box stays beside everything. */}
      <div className="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-[1fr_25rem] lg:gap-x-20">
        <div className="min-w-0 lg:col-start-1">
          {/* The stay, told as a day there. */}
          <section id="stay" className="scroll-mt-44" aria-labelledby="stay-h">
            <h2 id="stay-h" className="sr-only">The stay</h2>
            <p className="display max-w-[30ch] text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.15]">{story.lead}</p>
            <ol className="mt-14 border-t border-brass/40">
              {story.moments.map((m) => (
                <li key={m.when} className="grid gap-2 border-b border-ink/10 py-7 sm:grid-cols-[9rem_1fr] sm:gap-8">
                  <p className="display text-2xl text-brass-deep">{m.when}</p>
                  <p className="max-w-[60ch] text-lg leading-relaxed">{m.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <BookingBox listingId={home.listingId} slug={home.slug} name={home.name} maxGuests={home.sleeps} live={live} initial={{ checkIn, checkOut, guests }} />
        </div>

        <div className="min-w-0 lg:col-start-1">
          {rest.length > 0 && (
            <section id="photos" className="scroll-mt-44" aria-labelledby="photos-h">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2 id="photos-h" className="display text-[clamp(2.2rem,4vw,3.4rem)]">Around the house</h2>
                <p className="text-[0.95rem] text-olive">{home.photos.length} photographs</p>
              </div>
              <Mosaic photos={rest} name={home.name} />
            </section>
          )}

          <section id="house" className="mt-24 scroll-mt-44" aria-labelledby="house-h">
            <h2 id="house-h" className="display text-[clamp(2.2rem,4vw,3.4rem)]">The house</h2>
            <DrawRule className="mt-5" />
            <dl className="mt-8 grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-4">
              {home.bedrooms > 0 && <Fact label="Bedrooms" value={String(home.bedrooms)} />}
              {home.bathrooms != null && <Fact label="Bathrooms" value={String(home.bathrooms)} />}
              {home.sleeps > 0 && <Fact label="Sleeps" value={String(home.sleeps)} />}
              <Fact label="Check-in" value="4 PM" note="Check-out 10 AM" />
            </dl>
            {home.tags.length > 0 && <p className="mt-10 text-lg">{home.tags.join(" · ")}</p>}

            {home.description && (
              <div className="mt-12">
                <h3 className="display text-3xl">From the listing</h3>
                <div className="mt-5 max-w-[64ch] space-y-5 text-olive">{home.description.split(/\n{2,}/).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
              </div>
            )}

            {home.amenities.length > 0 && (
              <details className="group mt-12">
                <summary className="flex cursor-pointer list-none items-center justify-between border-y border-ink/10 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="display text-3xl">Everything here</span>
                  <span className="text-[0.95rem] text-olive"><span className="group-open:hidden">Show all {home.amenities.length}</span><span className="hidden group-open:inline">Hide</span></span>
                </summary>
                <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2 md:grid-cols-3">{home.amenities.map((a) => <li key={a} className="border-b border-ink/10 pb-3 text-[0.95rem]">{a}</li>)}</ul>
              </details>
            )}

            <h3 className="display mt-12 text-3xl">House rules</h3>
            <ul className="mt-5 grid gap-3 text-[0.98rem] text-olive sm:grid-cols-2">
              <li>Check-in from 4 PM, check-out by 10 AM.</li>
              <li>Quiet hours 10 PM to 8 AM.</li>
              <li>The lead guest must be 25 or older.</li>
              <li>Up to two dogs with approval, $25 per dog per night.</li>
            </ul>
          </section>
        </div>
      </div>

      <section id="where" className="wrap scroll-mt-44 pb-24" aria-labelledby="where-h">
        <h2 id="where-h" className="display text-[clamp(2.2rem,4vw,3.4rem)]">Where it is</h2>
        <p className="mt-3 max-w-2xl text-olive">{home.approximate ? `${home.name} is in ${home.place}. The ring shows the area; the exact address comes with your booking confirmation.` : `${home.name}, ${home.place}.`}</p>
        <div className="mt-8"><HomeMap home={home} /></div>
      </section>

      {next && (
        <Link href={`/stays/${next.slug}${query}`} className="group relative block overflow-hidden bg-night text-ivory" aria-label={`Next residence: ${next.name}`}>
          <div className="absolute inset-0 transition-transform duration-[2400ms] ease-out group-hover:scale-105"><LivingPhoto src={next.photos[0]?.replace(/\/w_\d+,/, "/w_2000,")} alt="" className="h-full w-full" /></div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(18_18_16/0.85),rgb(18_18_16/0.35)_60%,rgb(18_18_16/0.15))]" />
          <div className="wrap relative flex min-h-[60svh] flex-col justify-end py-16 md:py-20">
            <p className="text-[0.95rem] text-ivory/80">Next residence</p>
            <p className="display mt-3 text-[clamp(2.8rem,7vw,6.5rem)]">{next.name}</p>
            <p className="mt-3 text-lg text-ivory/85">{next.place} · {specs(next)}</p>
            <span className="btn btn-glass mt-8 self-start">See this house →</span>
          </div>
        </Link>
      )}

      {nearby.length > 0 && (
        <section className="bg-stone/60 py-20" aria-labelledby="nearby-h">
          <div className="wrap flex items-end justify-between gap-6">
            <h2 id="nearby-h" className="display text-[clamp(2.2rem,4vw,3.4rem)]">Also in {home.town}</h2>
            <Link href={`/stays?place=${encodeURIComponent(home.town)}`} className="link text-[0.95rem]">See all {sameTown.length}</Link>
          </div>
          <ul className="rail mt-10 flex gap-6 overflow-x-auto px-[max(1.25rem,calc((100vw-84rem)/2))] scroll-px-[max(1.25rem,calc((100vw-84rem)/2))] pb-4">
            {nearby.map((h) => <li key={h.slug} className="w-[78vw] shrink-0 sm:w-[22rem]"><HomeCard home={h} query={query} /></li>)}
          </ul>
        </section>
      )}
    </article>
  );
}

function Fact({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="mt-1 text-[0.95rem] text-olive">{label}{note && <span className="block text-[0.85rem]">{note}</span>}</dt>
      <dd className="display text-5xl">{value}</dd>
    </div>
  );
}

/** Photographs in an editorial grid: wide, tall and square in a repeating rhythm rather than a uniform wall. */
function Mosaic({ photos, name }: { photos: string[]; name: string }) {
  const SPANS = ["md:col-span-4 md:row-span-2", "md:col-span-2 md:row-span-2", "md:col-span-2 md:row-span-1", "md:col-span-2 md:row-span-1", "md:col-span-2 md:row-span-1", "md:col-span-3 md:row-span-2", "md:col-span-3 md:row-span-2"];
  return (
    <div className="mt-8 grid auto-rows-[9rem] grid-cols-2 gap-2 md:auto-rows-[11rem] md:grid-cols-6">
      {photos.map((p, i) => (
        <PhotoTile key={p} src={p.replace(/\/w_\d+,/, i % SPANS.length === 0 ? "/w_1400," : "/w_900,")} index={i + 1} alt={`photograph ${i + 2} of ${name}`}
          className={`${i % 3 === 0 ? "col-span-2 row-span-2" : i === photos.length - 1 && i % 3 === 1 ? "col-span-2" : ""} ${SPANS[i % SPANS.length]}`} />
      ))}
    </div>
  );
}
