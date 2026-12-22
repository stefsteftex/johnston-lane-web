import Link from "next/link";
import type { ReactNode } from "react";
import { HomeCard } from "@/components/HomeCard";
import type { Home } from "@/data/homes";
import { amenityForLabel, amenityPage, pagesFor, type AmenityPage, type Facts, type Scope } from "@/data/places";

/** Visible breadcrumb trail; the last item is the current page. */
export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9rem] text-olive">
      <ol className="flex flex-wrap gap-x-2">
        {items.map((c, i) => (
          <li key={c.path} className="flex gap-2">
            {i < items.length - 1 ? <><Link href={c.path} className="link">{c.name}</Link><span aria-hidden="true">/</span></> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="smallcaps text-brass-deep">{children}</p>;
}

/** Page header below the fixed site header: eyebrow, the page's only H1, optional lead. */
export function PageHead({ eyebrow, title, lead, crumbs, children }: { eyebrow?: ReactNode; title: string; lead?: ReactNode; crumbs?: { name: string; path: string }[]; children?: ReactNode }) {
  return (
    <section className="wrap pt-36 md:pt-40">
      {crumbs && <Crumbs items={crumbs} />}
      <div className={crumbs ? "mt-12" : ""}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="display mt-4 max-w-[20ch] text-[clamp(3rem,7vw,6rem)]">{title}</h1>
        {lead && <p className="mt-6 max-w-[60ch] text-xl text-olive">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

const chip = "inline-flex min-h-11 items-center px-4 text-[0.85rem] ring-1 ring-brass/60 transition-colors hover:bg-ink hover:text-ivory";

export function AmenityLink({ p, children }: { p: AmenityPage; children: ReactNode }) {
  return <Link href={p.path} className={chip}>{children}</Link>;
}

/** "Browse by amenity": only amenity pages that exist. */
export function AmenityRow({ scope }: { scope: Scope | undefined }) {
  const pages = pagesFor(scope);
  if (!pages.length) return null;
  return (
    <section aria-labelledby="amenity-h" className="mt-10">
      <h2 id="amenity-h" className="smallcaps text-olive">Browse by amenity</h2>
      <ul className="mt-4 flex flex-wrap gap-2">{pages.map((p) => <li key={p.path}><AmenityLink p={p}>{p.amenity.label} · {p.homes.length}</AmenityLink></li>)}</ul>
    </section>
  );
}

export function FactsLine({ f, town, edition, scope }: { f: Facts; town?: string; edition?: string; scope?: Scope | undefined }) {
  const beds = f.minBeds === f.maxBeds ? `${f.maxBeds} bedrooms` : `${f.minBeds}–${f.maxBeds} bedrooms`;
  const place = town ?? edition ?? "";
  return (
    <div className="mt-10 border-y border-brass/50 py-6">
      <p className="smallcaps text-olive">{f.count} {f.count === 1 ? "home" : "homes"} · {beds} · Sleeps up to {f.maxSleeps}</p>
      {f.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Amenities">
          {f.tags.map((t) => {
            const page = amenityPage(scope, amenityForLabel(t.tag));
            return <li key={t.tag}>{page ? <Link href={page.path} className={chip}>{t.tag} · {t.count}</Link> : <Link href={`/stays?place=${encodeURIComponent(place)}`} className={chip}>{t.tag} · {t.count}</Link>}</li>;
          })}
        </ul>
      )}
    </div>
  );
}

export function HomesGrid({ homes, title }: { homes: Home[]; title: string }) {
  return (
    <section aria-labelledby="homes-h" className="wrap mt-20">
      <h2 id="homes-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">{title}</h2>
      <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{homes.map((h) => <HomeCard key={h.slug} home={h} />)}</div>
    </section>
  );
}

/** Questions and answers, open in the HTML so every answer is readable without script. */
export function Faq({ items, title = "Questions", id = "faq" }: { items: readonly (readonly [string, string])[]; title?: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="wrap mt-20 scroll-mt-28 border-t border-brass/50 pt-12">
      <h2 id={`${id}-h`} className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">{title}</h2>
      <div className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
        {items.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg">{q}<span aria-hidden="true" className="text-brass transition-transform duration-300 group-open:rotate-45">+</span></summary>
            <p className="mt-3 max-w-[70ch] text-olive">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function OwnerCta({ place }: { place: string }) {
  return (
    <section className="mt-24 bg-ink py-20 text-ivory">
      <div className="wrap grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <p className="display text-[clamp(2rem,4vw,3rem)] leading-tight">Own a home in {place}? See what it could earn with Johnston Lane.</p>
        <Link href="/owners/projector" className="btn btn-brass">Get a rental projection</Link>
      </div>
    </section>
  );
}

/** A plain list under a section heading, used for the local facts on town and residence pages. */
export function DetailList({ id, title, items }: { id: string; title: string; items: readonly string[] }) {
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="display text-4xl">{title}</h2>
      <ul className="mt-5 grid gap-x-10 gap-y-4 border-t border-brass/50 pt-7 sm:grid-cols-2">
        {items.map((text) => <li key={text} className="flex gap-3 text-olive"><span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-brass" /><span>{text}</span></li>)}
      </ul>
    </section>
  );
}
