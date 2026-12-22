import Link from "next/link";
import { amenityAdj, amenityFaq, amenityH1, amenityLead, facts, findScope, pagesFor, TOWN_COPY, TOWN_SLUGS, townFaq, townHomes, townName, type AmenityPage } from "@/data/places";
import { AreaMap } from "@/components/Maps";
import { GUIDES } from "@/data/guide";
import { breadcrumbSchema, faqSchema, itemListSchema } from "@/lib/seo";
import { withLive } from "@/lib/live-homes";
import { JsonLd } from "./JsonLd";
import { AmenityLink, DetailList, Faq, FactsLine, HomesGrid, OwnerCta, PageHead } from "./Parts";

export function townCrumbs(slug: string, town: string) {
  return [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }, { name: "Gulf Coast", path: "/destinations/gulf-coast" }, { name: town, path: `/destinations/gulf-coast/${slug}` }];
}

export async function TownBody({ slug, town }: { slug: string; town: string }) {
  const copy = TOWN_COPY[town]!;
  const homes = townHomes(town);
  const scope = findScope("town", slug);
  const faq = townFaq(town, homes);
  const crumbs = townCrumbs(slug, town);
  const live = await withLive(homes);
  const guide = GUIDES.find((g) => g.key === slug);
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), itemListSchema(homes), faqSchema(faq)]} />
      <PageHead crumbs={crumbs} eyebrow={`${town}, TX · Gulf Coast`} title={copy.h1} lead={copy.intro}>
        <FactsLine f={facts(homes)} town={town} scope={scope} />
      </PageHead>
      <section aria-labelledby="about-h" className="wrap mt-20">
        <h2 id="about-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Staying in {town}</h2>
        <div className="mt-8 max-w-[68ch] space-y-5 text-lg text-olive">{copy.about.map((text) => <p key={text}>{text}</p>)}</div>
      </section>
      <section aria-labelledby="map-h" className="wrap mt-20">
        <h2 id="map-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Where our {town} homes are</h2>
        <p className="mt-3 max-w-2xl text-olive">Choose a pin to see the home.</p>
        <div className="mt-8"><AreaMap homes={live} /></div>
      </section>
      <HomesGrid homes={live} title={`${town} residences`} />
      {guide && (
        <div className="wrap mt-6">
          {guide.do && <DetailList id="do-h" title={`Things to do in ${town}`} items={guide.do} />}
          {guide.eat && <DetailList id="eat-h" title={`Where to eat in ${town}`} items={guide.eat.map((e) => `${e.name}, ${e.addr}. ${e.phone}`)} />}
          {guide.events && <DetailList id="events-h" title="Through the year" items={guide.events.map(([when, name, note]) => `${when}: ${name}. ${note}`.trim())} />}
        </div>
      )}
      <section aria-labelledby="good-h" className="wrap mt-20 border-t border-brass/50 pt-12">
        <h2 id="good-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Good to know</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">{copy.good.map((g) => <li key={g} className="flex gap-3 text-olive"><span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-brass" /><span>{g}</span></li>)}</ul>
      </section>
      <Faq items={faq} />
      <section aria-labelledby="nearby-h" className="wrap mt-20 border-t border-brass/50 pt-12">
        <h2 id="nearby-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Nearby</h2>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {TOWN_SLUGS.filter((t) => t !== slug).map((t) => <li key={t}><Link href={`/destinations/gulf-coast/${t}`} className="link inline-flex min-h-11 items-center">{townName(t)} vacation rentals</Link></li>)}
          <li><Link href="/guide" className="link inline-flex min-h-11 items-center">Local guides</Link></li>
        </ul>
      </section>
      <OwnerCta place={town} />
    </>
  );
}

export function amenityCrumbs(p: AmenityPage) {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations" }];
  if (p.scope.kind === "town") crumbs.push({ name: "Gulf Coast", path: "/destinations/gulf-coast" }, { name: p.scope.name, path: `/destinations/gulf-coast/${p.scope.slug}` });
  else crumbs.push({ name: p.scope.name, path: `/destinations/${p.scope.slug}` });
  crumbs.push({ name: p.amenity.label, path: p.path });
  return crumbs;
}

export async function AmenityBody({ p }: { p: AmenityPage }) {
  const { scope, amenity, homes } = p;
  const adj = amenityAdj(amenity);
  const others = pagesFor(scope).filter((o) => o.path !== p.path);
  const crumbs = amenityCrumbs(p);
  const faq = amenityFaq(p);
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), itemListSchema(homes), faqSchema(faq)]} />
      <PageHead crumbs={crumbs} eyebrow={`${homes[0]?.place ?? scope.name} · ${amenity.label}`} title={amenityH1(p)} lead={amenityLead(p)}>
        <FactsLine f={{ ...facts(homes), tags: [] }} {...(scope.kind === "town" ? { town: scope.name } : { edition: scope.name })} />
      </PageHead>
      <HomesGrid homes={await withLive(homes)} title={`${adj.charAt(0).toUpperCase()}${adj.slice(1)} residences in ${scope.where}`} />
      <Faq items={faq} />
      {others.length > 0 && (
        <section aria-labelledby="more-h" className="wrap mt-20 border-t border-brass/50 pt-12">
          <h2 id="more-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">More in {scope.where}</h2>
          <ul className="mt-8 flex flex-wrap gap-2">{others.map((o) => <li key={o.path}><AmenityLink p={o}>{o.amenity.label} · {o.homes.length}</AmenityLink></li>)}</ul>
        </section>
      )}
      <OwnerCta place={scope.kind === "town" ? scope.name : scope.where} />
    </>
  );
}
