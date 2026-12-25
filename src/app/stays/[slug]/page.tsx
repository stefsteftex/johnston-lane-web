import { HomeMap } from "@/components/Maps";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingBox } from "@/components/BookingBox";
import { Gallery } from "@/components/Gallery";
import { HomeCard } from "@/components/HomeCard";
import { SaveHome } from "@/components/SaveHome";
import { accountsReady } from "@/lib/account/server";
import { specs } from "@/lib/format";
import { DrawRule, Rise } from "@/components/motion";
import { JsonLd } from "@/components/seo/JsonLd";
import { AmenityLink, Crumbs, DetailList } from "@/components/seo/Parts";
import { slugify, type Home } from "@/data/homes";
import { detailFor } from "@/data/home-details";
import { editionSlug, GULF_TOWNS, pageForHome } from "@/data/places";
import { getCatalog, getHome } from "@/lib/guesty/listings";
import { breadcrumbSchema, homeDescription, homeTitle, pageMeta, vacationRentalSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

const crumbsFor = (home: Home) => [
  { name: "Home", path: "/" },
  { name: "Residences", path: "/stays" },
  { name: home.destination, path: `/destinations/${editionSlug(home.destination)}` },
  ...(home.destination === "Gulf Coast" && GULF_TOWNS.includes(home.town) ? [{ name: home.town, path: `/destinations/gulf-coast/${slugify(home.town)}` }] : []),
  { name: home.name, path: `/stays/${home.slug}` },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { home } = await getHome(slug);
  if (!home) return { title: "Residence not found", robots: { index: false } };
  const photo = home.photos[0];
  return pageMeta({ title: homeTitle(home), description: homeDescription(home, detailFor(home)?.tag), path: `/stays/${home.slug}`, ...(photo ? { image: { url: photo, alt: `${home.name}, ${home.place}` } } : {}) });
}

export default async function StayPage({ params, searchParams }: Props) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const { home, live } = await getHome(slug);
  if (!home) notFound();
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const { homes } = await getCatalog();
  const detail = detailFor(home);
  const crumbs = crumbsFor(home);
  // Guesty's own description comes first; the carried-over text fills in until it arrives.
  const about = home.description ? home.description.split(/\n{2,}/) : [detail?.tag, detail?.ab].flatMap((t) => t ?? []);
  const nearby = homes.filter((h) => h.town === home.town && h.slug !== home.slug && h.photos.length).slice(0, 3);
  return (
    <article className="pt-28">
      <JsonLd data={[vacationRentalSchema(home, { description: homeDescription(home, detail?.tag), images: home.photos.slice(0, 8), beds: detail?.beds, bathrooms: home.bathrooms ?? undefined }), breadcrumbSchema(crumbs)]} />
      <div className="wrap">
        <Crumbs items={crumbs} />
        <Rise as="h1" lines={[home.name]} className="display mt-4 text-[clamp(3rem,8vw,7rem)]" />
        <p className="mt-3 text-xl text-olive">{home.place}. {specs(home)}.</p>
        {accountsReady() && <SaveHome slug={home.slug} name={home.name} />}
        <div className="mt-10"><Gallery photos={home.photos} name={home.name} /></div>
      </div>
      <div className="wrap grid gap-14 py-20 lg:grid-cols-[1fr_24rem]">
        <div>
          {home.tags.length > 0 && <ul className="flex flex-wrap gap-2" aria-label="Highlights">{home.tags.map((t) => { const page = pageForHome(home, t); return <li key={t}>{page ? <AmenityLink p={page}>{t}</AmenityLink> : <span className="inline-flex min-h-11 items-center px-4 text-[0.85rem] ring-1 ring-brass/60">{t}</span>}</li>; })}</ul>}
          <h2 className="display mt-10 text-4xl">About this residence</h2>
          <DrawRule className="mt-5" />
          <div className="mt-7 max-w-[62ch] space-y-5 text-olive">
            {about.length ? about.map((p) => <p key={p.slice(0, 40)}>{p}</p>) : <p>Details to follow.</p>}
          </div>
          {detail?.beds && <DetailList id="beds" title="Where everyone sleeps" items={detail.beds} />}
          {detail?.hl && <DetailList id="highlights" title="Highlights" items={detail.hl} />}
          {detail?.nb && <DetailList id="nearby-places" title="Nearby" items={detail.nb} />}
          {detail?.no && <DetailList id="know" title="Good to know" items={detail.no} />}
          {home.amenities.length > 0 && (
            <>
              <h2 className="display mt-14 text-4xl">What is here</h2>
              <DrawRule className="mt-5" />
              <ul className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-2 md:grid-cols-3">{home.amenities.slice(0, 36).map((a) => <li key={a} className="border-b border-ink/10 pb-3 text-[0.95rem]">{a}</li>)}</ul>
            </>
          )}
          <h2 className="display mt-14 text-4xl">House rules</h2>
          <DrawRule className="mt-5" />
          <ul className="mt-7 grid gap-3 text-[0.95rem] text-olive sm:grid-cols-2">
            <li>Check-in from 4 PM, check-out by 10 AM.</li>
            <li>Quiet hours 10 PM to 8 AM.</li>
            <li>The lead guest must be 25 or older.</li>
            <li>Up to two dogs with approval, $25 per dog per night.</li>
          </ul>
        </div>
        <BookingBox listingId={home.listingId} slug={home.slug} name={home.name} maxGuests={home.sleeps} live={live} initial={{ checkIn: one("checkIn"), checkOut: one("checkOut"), guests: one("guests") }} />
      </div>
      <section className="wrap pb-24" aria-labelledby="where-h">
        <h2 id="where-h" className="display text-[clamp(2rem,4vw,3.2rem)]">Where it is</h2>
        <p className="mt-3 max-w-2xl text-olive">{home.approximate ? `${home.name} is in ${home.place}. The ring shows the area; the exact address is sent with your booking confirmation.` : `${home.name}, ${home.place}.`}</p>
        <div className="mt-8"><HomeMap home={home} /></div>
      </section>
      {nearby.length > 0 && (
        <section className="bg-stone/60 py-24" aria-labelledby="nearby-h">
          <div className="wrap">
            <h2 id="nearby-h" className="display text-[clamp(2.2rem,4vw,3.5rem)]">Also in {home.town}</h2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">{nearby.map((h) => <HomeCard key={h.slug} home={h} />)}</div>
          </div>
        </section>
      )}
    </article>
  );
}
