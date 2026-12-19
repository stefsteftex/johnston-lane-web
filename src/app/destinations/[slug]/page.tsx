import type { Metadata } from "next";
import Link from "next/link";
import { residences } from "@/lib/format";
import { notFound } from "next/navigation";
import { HomeCard } from "@/components/HomeCard";
import { Cinema, Filmstrip } from "@/components/Moving";
import { Counter, DrawRule, Rise } from "@/components/motion";
import { slugify, TAG_LIST } from "@/data/homes";
import { COMING_SOON, DESTINATIONS, NOTES, PHONES, RESERVATIONS_EMAIL } from "@/data/site";
import { editionDescription, editionHomes, editionTitle, facts, findEdition, findScope, TOWN_SLUGS, townName } from "@/data/places";
import { ownerMarketFor } from "@/data/owners";
import { AmenityRow, FactsLine, OwnerCta } from "@/components/seo/Parts";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { withLive } from "@/lib/live-homes";

export const revalidate = 3600;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...DESTINATIONS, ...COMING_SOON].map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const open = findEdition(slug);
  const soon = COMING_SOON.find((d) => d.slug === slug);
  if (open) return pageMeta({ title: editionTitle(open), description: editionDescription(open), path: `/destinations/${slug}` });
  if (soon) return pageMeta({ title: `${soon.name}, ${soon.region}: Coming Soon | Johnston Lane`, description: `Johnston Lane is coming soon to ${soon.name}, ${soon.region}. Ask to hear when it opens, or talk to Sales about your home there.`, path: `/destinations/${slug}`, image: { url: soon.photo, alt: `${soon.name}, ${soon.region}` } });
  return {};
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const soon = COMING_SOON.find((d) => d.slug === slug);
  if (soon) {
    const subject = encodeURIComponent(`Tell me when ${soon.name} opens`);
    return (
      <>
        <Cinema src={soon.photo} alt={`${soon.name}, ${soon.region}`} height="min-h-[100svh]">
          <span className="plaque">Coming soon</span>
          <Rise as="h1" lines={[soon.name]} className="display mt-6 text-[clamp(4rem,14vw,13rem)]" />
          <p className="mt-2 text-2xl text-mist">{soon.region}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={`mailto:${RESERVATIONS_EMAIL}?subject=${subject}`} className="btn btn-brass">Tell me when it opens</a>
            <Link href="/stays" className="btn btn-glass">See where you can stay now</Link>
          </div>
        </Cinema>
        <section className="wrap grid gap-10 py-28 md:grid-cols-2 md:items-end">
          <Rise lines={[`Own a home in`, `${soon.name}?`]} className="display text-[clamp(2.6rem,6vw,5rem)]" />
          <div>
            <p className="text-xl text-olive">Every Johnston Lane residence joined because its owner asked. If yours is in {soon.name}, talk to Sales about being among the first.</p>
            <a href={`tel:${PHONES.sales.tel}`} className="btn btn-ink mt-8">Call Sales {PHONES.sales.display}</a>
          </div>
        </section>
        <p className="wrap pb-16 text-xs text-olive">Photograph by <a className="underline" href={`${soon.credit.url}?utm_source=johnston_lane&utm_medium=referral`} target="_blank" rel="noopener noreferrer">{soon.credit.name}</a> on Unsplash</p>
      </>
    );
  }

  const d = DESTINATIONS.find((x) => x.slug === slug);
  const edition = findEdition(slug);
  if (!d || !edition) notFound();
  // The carried-over list decides which homes belong here (as on the Lovable site); Guesty supplies live photos and prices.
  const here = await withLive(editionHomes(d.name));
  const scope = findScope("edition", slug);
  const withPhotos = here.filter((h) => h.photos.length);
  const towns = [...new Set(here.map((h) => h.town))].map((t) => ({ town: t, homes: here.filter((h) => h.town === t) })).sort((a, b) => b.homes.length - a.homes.length);
  const tags = TAG_LIST.map((t) => ({ tag: t, count: here.filter((h) => h.tags.includes(t)).length })).filter((t) => t.count > 0);
  const largest = [...here].sort((a, b) => b.sleeps - a.sleeps)[0];
  const frames = withPhotos.slice(0, 12).map((h) => ({ src: h.photos[0]!.replace("/w_1200,", "/w_1200,"), label: h.name, href: `/stays/${h.slug}` }));
  const notes = NOTES[d.slug] ?? [];
  const q = `/stays?place=${encodeURIComponent(d.name)}`;
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: d.name, path: `/destinations/${slug}` }])} />
      <Cinema src={d.photo} alt={`${d.name}: ${d.places}`} height="min-h-[100svh]">
        <p className="smallcaps text-mist">{edition.places}</p>
        <Rise as="h1" lines={[d.name, "vacation rentals"]} className="display mt-4 text-[clamp(3.2rem,9vw,8.5rem)]" />
        <p className="mt-3 max-w-xl text-2xl text-mist">{d.line}</p>
        <Link href={q} className="btn btn-brass mt-10">See {residences(here.length)}</Link>
      </Cinema>

      <section className="wrap pt-20">
        <FactsLine f={facts(here)} edition={d.name} scope={scope} />
        <AmenityRow scope={scope} />
        {d.name === "Gulf Coast" && <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3" aria-label="Towns">{TOWN_SLUGS.map((t) => <li key={t}><Link href={`/destinations/gulf-coast/${t}`} className="link inline-flex min-h-11 items-center">{townName(t)} vacation rentals</Link></li>)}</ul>}
      </section>

      <section className="wrap py-24 md:py-32">
        <dl className="grid gap-10 sm:grid-cols-3">
          <div><dd className="display text-[clamp(4rem,9vw,8rem)] sheen-text"><Counter to={here.length} /></dd><dt className="text-olive">{here.length === 1 ? "residence" : "residences"}</dt></div>
          <div><dd className="display text-[clamp(4rem,9vw,8rem)] sheen-text"><Counter to={towns.length} /></dd><dt className="text-olive">{towns.length === 1 ? "area" : "towns"}</dt></div>
          {largest && <div><dd className="display text-[clamp(4rem,9vw,8rem)] sheen-text"><Counter to={largest.sleeps} /></dd><dt className="text-olive">guests in the largest, <Link className="link" href={`/stays/${largest.slug}`}>{largest.name}</Link></dt></div>}
        </dl>
      </section>

      {frames.length > 3 && <Filmstrip frames={frames} />}

      {towns.length > 1 && (
        <section className="wrap py-24 md:py-32" aria-labelledby="towns-h">
          <h2 id="towns-h" className="display text-[clamp(2.4rem,5vw,4.5rem)]">Town by town</h2>
          <DrawRule className="mt-8" />
          <div className="mt-14 space-y-24">
            {towns.map((t) => (
              <div key={t.town}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h3 className="display text-5xl">{t.town}</h3>
                  <Link href={TOWN_SLUGS.includes(slugify(t.town)) ? `/destinations/gulf-coast/${slugify(t.town)}` : `/stays?place=${encodeURIComponent(t.town)}`} className="btn btn-line">All {t.homes.length} in {t.town}</Link>
                </div>
                <div className="mt-10 grid gap-10 md:grid-cols-3">{t.homes.filter((h) => h.photos.length).slice(0, 3).map((h) => <HomeCard key={h.slug} home={h} />)}</div>
              </div>
            ))}
          </div>
        </section>
      )}
      {towns.length === 1 && (
        <section className="wrap py-24 md:py-32">
          <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">Residences in {d.name}</h2>
          <DrawRule className="mt-8" />
          <div className="mt-14 grid gap-10 md:grid-cols-3">{withPhotos.slice(0, 6).map((h) => <HomeCard key={h.slug} home={h} />)}</div>
        </section>
      )}

      {tags.length > 0 && (
        <section className="bg-stone/60 py-24">
          <div className="wrap">
            <h2 className="display text-[clamp(2.2rem,4vw,3.6rem)]">What you can ask for</h2>
            <ul className="mt-10 grid gap-px bg-brass/40 sm:grid-cols-2 lg:grid-cols-5">
              {tags.map((t) => <li key={t.tag} className="bg-ivory p-8"><p className="display text-6xl sheen-text">{t.count}</p><p className="mt-2">{t.tag}</p></li>)}
            </ul>
          </div>
        </section>
      )}

      {notes.length > 0 && (
        <section className="bg-ink py-28 text-ivory">
          <div className="wrap">
            <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">Notes from the people who keep them</h2>
            <ul className="mt-14 grid gap-12 md:grid-cols-3">
              {notes.map((n) => (
                <li key={n.text} className="border-t border-brass/60 pt-6">
                  <p className="text-[0.9rem] text-brass-light">{n.label}</p>
                  <p className="display mt-4 text-3xl leading-snug">{n.text}</p>
                  <p className="mt-5 text-mist">{n.to ? <Link className="link" href={n.to}>{n.place}</Link> : n.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="wrap py-24" aria-labelledby="all-h">
        <h2 id="all-h" className="display text-[clamp(2.2rem,4vw,3.6rem)]">Every residence in {d.name}</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {here.map((h) => <li key={h.slug} className="border-b border-ink/10 pb-3"><Link href={`/stays/${h.slug}`} className="link">{h.name}</Link><span className="text-[0.9rem] text-olive"> · {h.bedrooms} bedrooms, sleeps {h.sleeps}</span></li>)}
        </ul>
      </section>

      {withPhotos[1] && (
        <Cinema src={withPhotos[1].photos[1] ?? withPhotos[1].photos[0]} alt={`${withPhotos[1].name}, ${withPhotos[1].place}`} height="min-h-[80svh]" align="center">
          <div className="text-center">
            <Rise lines={["Choose the dates.", "We will have it ready."]} className="display mx-auto text-[clamp(2.6rem,6vw,5.5rem)]" />
            <Link href={q} className="btn btn-brass mt-10">Find a stay in {d.name}</Link>
          </div>
        </Cinema>
      )}
      <OwnerCta place={d.name === "Gulf Coast" ? "the Gulf Coast" : d.name === "Smoky Mountains" ? "the Smoky Mountains" : d.name} market={ownerMarketFor(undefined, slug)?.slug} />
    </>
  );
}
