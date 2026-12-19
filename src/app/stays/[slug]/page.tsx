import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingBox } from "@/components/BookingBox";
import { Gallery } from "@/components/Gallery";
import { HomeCard } from "@/components/HomeCard";
import { DrawRule, Rise } from "@/components/motion";
import { JsonLd } from "@/components/seo/JsonLd";
import { AmenityLink, Crumbs } from "@/components/seo/Parts";
import { BE } from "@/data/beachfront-elegance";
import { getDetail, TIPS } from "@/data/home-details";
import { slugify, type Home } from "@/data/homes";
import { editionSlug, GULF_TOWNS, pageForHome } from "@/data/places";
import { isNewHome, PENDING, PHONES } from "@/data/site";
import { getCatalog, getHome } from "@/lib/guesty/listings";
import { breadcrumbSchema, homeDescription, homeTitle, pageMeta, vacationRentalSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

const FULL = "beachfront-elegance";
const townPage = (home: Home) => home.destination === "Gulf Coast" && GULF_TOWNS.includes(home.town);
const crumbsFor = (home: Home) => [
  { name: "Home", path: "/" },
  { name: "Stays", path: "/stays" },
  { name: home.destination, path: `/destinations/${editionSlug(home.destination)}` },
  ...(townPage(home) ? [{ name: home.town, path: `/destinations/gulf-coast/${slugify(home.town)}` }] : []),
  { name: home.name, path: `/stays/${home.slug}` },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { home } = await getHome(slug);
  if (!home) return { title: "Residence not found", robots: { index: false } };
  const photo = home.photos[0];
  return pageMeta({ title: homeTitle(home), description: homeDescription(home, getDetail(home.slug)?.tag), path: `/stays/${home.slug}`, image: photo ? { url: photo, alt: `${home.name}, ${home.place}` } : undefined });
}

const h2 = "display text-[clamp(2.2rem,4.5vw,3.5rem)]";

function DetailList({ id, title, items }: { id: string; title: string; items: string[] }) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className={h2}>{title}</h2>
      <DrawRule className="mt-5" />
      <ul className="mt-7 grid gap-x-10 gap-y-4 sm:grid-cols-2">{items.map((text, i) => <li key={`${text}-${i}`} className="flex gap-3 text-olive"><span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-brass" /><span>{text}</span></li>)}</ul>
    </section>
  );
}

/** Built only from the home's own data: town, rooms, sleeps and its amenity tags (as on the Lovable site). */
function AtAGlance({ home, baths }: { home: Home; baths: number | undefined }) {
  const edition = <Link href={`/destinations/${editionSlug(home.destination)}`} className="link">{home.destination}</Link>;
  const where = townPage(home)
    ? <Link href={`/destinations/gulf-coast/${slugify(home.town)}`} className="link">{home.town}</Link>
    : <>{home.town && home.town !== home.destination ? `${home.town}, ` : ""}{edition}</>;
  const rooms = [home.bedrooms ? `${home.bedrooms} ${home.bedrooms === 1 ? "bedroom" : "bedrooms"}` : "", baths !== undefined && !Number.isNaN(baths) ? `${baths} ${baths === 1 ? "bathroom" : "bathrooms"}` : ""].filter(Boolean).join(" and ");
  const tags = home.tags.map((t) => ({ t, page: pageForHome(home, t) }));
  return (
    <section aria-labelledby="glance" className="mt-10 max-w-3xl">
      <h2 id="glance" className="smallcaps text-olive">At a glance</h2>
      <p className="mt-3 text-olive">
        {home.name} is in {where}{townPage(home) && <>, on the {edition}</>}.
        {rooms && ` It has ${rooms}`}{home.sleeps ? `${rooms ? " and" : " It"} sleeps ${home.sleeps}.` : rooms ? "." : ""}
        {tags.length > 0 && <> Listed as {tags.map(({ t, page }, i) => <span key={t}>{i > 0 && (i === tags.length - 1 ? " and " : ", ")}{page ? <Link href={page.path} className="link">{t.toLowerCase()}</Link> : t.toLowerCase()}</span>)}.</>}
      </p>
    </section>
  );
}

export default async function StayPage({ params, searchParams }: Props) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const { home, live } = await getHome(slug);
  if (!home) notFound();
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const { homes } = await getCatalog();
  const nearby = homes.filter((h) => h.town === home.town && h.slug !== home.slug && h.photos.length).slice(0, 3);
  const detail = getDetail(home.slug);
  const full = home.slug === FULL;
  const baths = full ? Number.parseFloat(BE.baths) : detail?.ba ?? home.bathrooms ?? undefined;
  const specs = [`${home.bedrooms} BR`, ...(full ? [BE.baths] : baths !== undefined ? [`${baths} BA`] : []), `Sleeps ${home.sleeps}`].join(" · ");
  const description = homeDescription(home, detail?.tag);
  const about = full ? BE.description : home.description ? home.description.split(/\n{2,}/) : [detail?.ab ?? PENDING];
  const tip = TIPS[home.slug];
  const crumbs = crumbsFor(home);
  return (
    <article className="pt-32">
      <JsonLd data={[
        vacationRentalSchema(home, { description, images: home.photos.slice(0, 8), beds: detail?.beds, bathrooms: baths }),
        breadcrumbSchema(crumbs),
      ]} />
      <div className="wrap">
        <Crumbs items={crumbs} />
        <p className="smallcaps mt-8 text-brass-deep">{isNewHome(home.slug) ? "New on the Lane · " : ""}{home.destination} · {full ? "Crystal Beach, TX · Bolivar Peninsula" : home.place}</p>
        <Rise as="h1" lines={[home.name]} className="display mt-4 text-[clamp(3rem,8vw,7rem)]" />
        {home.slug === "the-elissa-house" && <p className="mt-3 text-[0.95rem] italic text-olive">Formerly Oceanfront Oasis</p>}
        <p className="mt-3 text-xl text-olive">{home.place}. {specs}.</p>
        <div className="mt-10"><Gallery photos={home.photos} name={home.name} /></div>
      </div>
      <div className="wrap grid gap-14 py-20 lg:grid-cols-[1fr_24rem]">
        <div className="min-w-0">
          {home.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Highlights">
              {home.tags.map((t) => { const page = pageForHome(home, t); return <li key={t}>{page ? <AmenityLink p={page}>{t}</AmenityLink> : <span className="inline-flex min-h-11 items-center px-4 text-[0.85rem] ring-1 ring-brass/60">{t}</span>}</li>; })}
            </ul>
          )}
          {detail?.tag && <p className="display mt-10 max-w-4xl text-[1.9rem] leading-snug">{detail.tag}</p>}
          <AtAGlance home={home} baths={baths} />

          <h2 className={`${h2} mt-14`}>About the residence</h2>
          <DrawRule className="mt-5" />
          <div className="mt-7 max-w-[62ch] space-y-5 text-olive">{about.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
          {tip && <p className="mt-8 border-l border-brass pl-4 text-olive"><span className="smallcaps block text-brass-deep">Host&apos;s note</span>{tip}</p>}

          {full && <DetailList id="highlights" title="Highlights" items={BE.highlights} />}
          {full && <DetailList id="sleeping" title="Sleeping arrangements" items={BE.rooms.map(([t, d]) => `${t}: ${d}`)} />}
          {full && (
            <section aria-labelledby="amen" className="mt-14">
              <h2 id="amen" className={h2}>Everything in the house.</h2>
              <DrawRule className="mt-5" />
              <div className="mt-7 grid gap-10 sm:grid-cols-2">
                {Object.entries(BE.amenities).map(([group, items]) => (
                  <div key={group}><h3 className="smallcaps text-brass-deep">{group}</h3><ul className="mt-3 space-y-2 text-[0.95rem] text-olive">{items.map((a) => <li key={a}>{a}</li>)}</ul></div>
                ))}
              </div>
            </section>
          )}
          {!full && detail?.beds && <DetailList id="sleeping" title="Sleeping arrangements" items={detail.beds} />}
          {!full && detail?.hl && <DetailList id="highlights" title="Highlights" items={detail.hl} />}
          {detail?.nb && (
            <section aria-labelledby="nearby-places" className="mt-14">
              <h2 id="nearby-places" className={h2}>Nearby</h2>
              <DrawRule className="mt-5" />
              <ul className="mt-7 divide-y divide-ink/10">{detail.nb.map((text) => {
                const dash = text.search(/[—–]/); const place = dash >= 0 ? text.slice(0, dash).trim() : text; const time = dash >= 0 ? text.slice(dash + 1).trim() : "";
                return <li key={text} className="flex flex-wrap justify-between gap-x-5 gap-y-1 py-4 text-olive"><span>{place}</span>{time && <span className="text-[0.9rem] text-brass-deep">{time}</span>}</li>;
              })}</ul>
            </section>
          )}
          {detail?.pf && (
            <section aria-labelledby="good-for" className="mt-14">
              <h2 id="good-for" className={h2}>Good for</h2>
              <DrawRule className="mt-5" />
              <ul className="mt-7 flex flex-wrap gap-2">{detail.pf.map((text) => <li key={text} className="px-3 py-2 text-[0.9rem] text-olive ring-1 ring-ink/15">{text}</li>)}</ul>
            </section>
          )}
          {detail?.no && <DetailList id="things-to-know" title="Things to know" items={detail.no} />}
          {home.amenities.length > 0 && (
            <>
              <h2 className={`${h2} mt-14`}>What is here</h2>
              <DrawRule className="mt-5" />
              <ul className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-2 md:grid-cols-3">{home.amenities.slice(0, 36).map((a) => <li key={a} className="border-b border-ink/10 pb-3 text-[0.95rem]">{a}</li>)}</ul>
            </>
          )}
          <h2 className={`${h2} mt-14`}>House times</h2>
          <DrawRule className="mt-5" />
          <dl className="mt-7 grid gap-6 sm:grid-cols-4">
            {[["Arrive", "4 PM"], ["Depart", "10 AM"], ["Quiet hours", "10 PM–8 AM"], ["Help", "24/7"]].map(([k, v]) => <div key={k}><dt className="smallcaps text-olive">{k}</dt><dd className="display mt-2 text-4xl">{v}</dd></div>)}
          </dl>
          <ul className="mt-8 grid gap-3 text-[0.95rem] text-olive sm:grid-cols-2">
            <li>The lead guest must be 25 or older.</li>
            <li>Up to two dogs with approval, $25 per dog per night.</li>
          </ul>
          <p className="mt-6 text-olive">At checkout, four tasks: start the dishes, gather used towels, take out the trash, lock the door. Need help any hour? Call or text <a href={`tel:${PHONES.reservations.tel}`} className="link">{PHONES.reservations.display}</a>. <Link href="/terms" className="link">Rental terms</Link>.</p>
        </div>
        <BookingBox listingId={home.listingId} slug={home.slug} name={home.name} maxGuests={home.sleeps} live={live} initial={{ checkIn: one("checkIn"), checkOut: one("checkOut"), guests: one("guests") }} />
      </div>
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
