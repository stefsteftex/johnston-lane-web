import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EstimateForm } from "@/components/seo/EstimateForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseTeaser, Faq, OwnerClose, PageHead, SalesLine } from "@/components/seo/Parts";
import { OWNER_MARKET_SLUGS, OWNER_QUOTES, PILLARS, areaManager, caseSlug, findOwnerMarket, marketCases, marketFaq, marketHomes, ownerMarketDescription, ownerMarketTitle } from "@/data/owners";
import { breadcrumbSchema, faqSchema, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ market: string }> };

export function generateStaticParams() {
  return OWNER_MARKET_SLUGS.map((market) => ({ market }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = findOwnerMarket((await params).market);
  return m ? pageMeta({ title: ownerMarketTitle(m), description: ownerMarketDescription(m), path: `/owners/${m.slug}` }) : {};
}

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("");

export default async function MarketPage({ params }: Props) {
  const m = findOwnerMarket((await params).market);
  if (!m) notFound();
  const homes = marketHomes(m);
  const mgr = areaManager(m);
  const cases = marketCases(m);
  const label = m.label.replace(/^the /, "The ");
  const crumbs = [{ name: "Home", path: "/" }, { name: "Owners", path: "/owners" }, { name: m.label, path: `/owners/${m.slug}` }];
  const seeThem = m.destination.town ? `/destinations/gulf-coast/${m.destination.town}` : `/destinations/${m.destination.edition}`;
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(marketFaq(m))]} />
      <PageHead crumbs={crumbs.map((c, i) => (i === 2 ? { ...c, name: label } : c))} eyebrow={`Property management · ${m.edition}`} title={`Vacation rental management in ${m.label}.`} />
      <section className="wrap mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <div>
          <ul className="space-y-6">{PILLARS.map(([t, text]) => <li key={t} className="border-t border-brass/50 pt-5"><h2 className="smallcaps">{t}</h2><p className="mt-2 text-olive">{text}</p></li>)}</ul>
          <p className="mt-10 border-y border-brass/50 py-6 text-xl">
            Johnston Lane manages {homes.length} {homes.length === 1 ? "home" : "homes"} in {m.label} today. <Link href={seeThem} className="link">See them</Link>
          </p>
        </div>
        <div id="estimate" className="scroll-mt-28"><EstimateForm /><SalesLine /></div>
      </section>
      {mgr && (
        <section aria-labelledby="mgr-h" className="wrap mt-20 border-t border-brass/50 pt-12">
          <h2 id="mgr-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Your area manager</h2>
          <div className="mt-8 grid max-w-2xl grid-cols-[96px_minmax(0,1fr)] gap-6">
            <div aria-hidden="true" className="display flex aspect-[4/5] w-24 items-center justify-center bg-stone text-3xl sheen-text">{initials(mgr.name)}</div>
            <div className="min-w-0"><p className="display text-3xl">{mgr.name}</p><p className="smallcaps mt-1 text-olive">{mgr.title}</p><p className="mt-4 text-olive">{mgr.bio}</p></div>
          </div>
        </section>
      )}
      {cases.length > 0 && (
        <section aria-labelledby="cases-h" className="wrap mt-20 border-t border-brass/50 pt-12">
          <h2 id="cases-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Case studies in {m.label}</h2>
          <p className="mt-4 text-olive">Annual gross revenue, before and after.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">{cases.map((c) => <CaseTeaser key={c.name} c={c} slug={caseSlug(c)} />)}</div>
        </section>
      )}
      <section aria-labelledby="quotes-h" className="wrap mt-20 border-t border-brass/50 pt-12">
        <h2 id="quotes-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">Owners, in their words</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">{OWNER_QUOTES.map(([who, q]) => <figure key={who}><blockquote className="display text-2xl leading-snug">“{q}”</blockquote><figcaption className="smallcaps mt-3 text-olive">{who} · Homeowner</figcaption></figure>)}</div>
      </section>
      <Faq items={marketFaq(m)} />
      <p className="wrap mt-10 flex flex-wrap gap-x-8"><Link href="/owners/pricing" className="link inline-flex min-h-11 items-center">Fees &amp; pricing</Link><Link href="/owners/case-studies" className="link inline-flex min-h-11 items-center">All case studies</Link><Link href="/owners/management" className="link inline-flex min-h-11 items-center">What management includes</Link></p>
      <OwnerClose />
    </>
  );
}
