import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Eyebrow, Faq, OwnerClose, PageHead } from "@/components/seo/Parts";
import { COMPARE, MGMT_FAQ, MGMT_SUMMARY, ONBOARDING, OWNER_MARKETS, SERVICES, SYSTEM } from "@/data/owners";
import { SITE_URL } from "@/data/site";
import { absolute, breadcrumbSchema, faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/owners/management"], path: "/owners/management" });
const crumbs = [{ name: "Home", path: "/" }, { name: "Owners", path: "/owners" }, { name: "Property management", path: "/owners/management" }];
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Full-service vacation rental property management",
  serviceType: "Short-term rental property management",
  description: MGMT_SUMMARY,
  url: absolute("/owners/management"),
  provider: { "@type": "Organization", name: "Johnston Lane", url: SITE_URL },
  areaServed: ["Galveston, TX", "Crystal Beach, TX", "Smoky Mountains, TN"].map((name) => ({ "@type": "Place", name })),
  hasOfferCatalog: { "@type": "OfferCatalog", name: "What management includes", itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.lead } })) },
};
const hair = "border-t border-brass/50";
const h2 = "display text-[clamp(2.2rem,4.5vw,3.8rem)]";

export default function Management() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), serviceSchema, faqSchema(MGMT_FAQ)]} />
      <PageHead crumbs={crumbs} eyebrow="Property management" title="Full-service vacation rental management." lead={MGMT_SUMMARY}>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/owners#estimate" className="btn btn-ink">Get a free estimate</Link>
          <Link href="/owners/pricing" className="btn btn-line">Fees &amp; pricing</Link>
        </div>
        <nav aria-label="On this page" className="mt-14">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 border-y border-brass/50 py-4">
            {[...SERVICES.map((s) => [s.id, s.title] as const), ["system", "How we operate"] as const, ["onboarding", "Getting started"] as const, ["compare", "Self-managed or managed"] as const, ["faq", "Questions"] as const].map(([id, t]) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center text-[0.9rem] text-olive hover:text-ink">{t}</a></li>
            ))}
          </ul>
        </nav>
      </PageHead>
      <section aria-labelledby="included-h" className="wrap mt-24">
        <h2 id="included-h" className={h2}>What management includes.</h2>
        <div className="mt-10">
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`${hair} grid scroll-mt-28 gap-6 py-10 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-12`}>
              <div><h3 id={`${s.id}-h`} className="display text-3xl md:text-4xl">{s.title}</h3><p className="mt-3 text-olive">{s.lead}</p></div>
              <ul className="grid gap-3 sm:grid-cols-2">{s.items.map((i) => <li key={i} className="border-l border-brass pl-4">{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section id="system" aria-labelledby="system-h" className={`wrap ${hair} mt-12 scroll-mt-28 pt-16`}>
        <Eyebrow>How we operate</Eyebrow>
        <h2 id="system-h" className={`${h2} mt-4 max-w-[22ch]`}>The system before the software.</h2>
        <p className="mt-6 max-w-3xl text-olive">Johnston Lane is run as a professional company with defined departments and a written standard for each one. The operating approach comes from Stefan Hollands, our VP of Strategy &amp; Operations, who has more than 20 years of short-term rental operating experience and advises other managers through <a href="https://shorttermconsulting.com/" className="link">Short Term Consulting</a>.</p>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {SYSTEM.map(([t, d], i) => <li key={t} className="bg-stone/50 p-7"><p className="display text-5xl sheen-text">0{i + 1}</p><h3 className="smallcaps mt-4">{t}</h3><p className="mt-3 text-olive">{d}</p></li>)}
        </ol>
      </section>
      <section id="onboarding" aria-labelledby="onb-h" className={`wrap ${hair} mt-24 scroll-mt-28 pt-16`}>
        <h2 id="onb-h" className={h2}>Getting started.</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {ONBOARDING.map(([t, d], i) => <li key={t} className={`${hair} pt-5`}><p className="smallcaps text-brass-deep">Step 0{i + 1}</p><h3 className="display mt-2 text-3xl">{t}</h3><p className="mt-3 text-olive">{d}</p></li>)}
        </ol>
      </section>
      <section id="compare" aria-labelledby="cmp-h" className={`wrap ${hair} mt-24 scroll-mt-28 pt-16`}>
        <h2 id="cmp-h" className={h2}>Self-managed or managed.</h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">Self-managing a vacation rental compared with Johnston Lane management</caption>
            <thead><tr className="border-b border-brass/50"><th scope="col" className="smallcaps py-3 pr-4"><span className="sr-only">Area</span></th><th scope="col" className="smallcaps py-3 pr-4 text-olive">Self-managed</th><th scope="col" className="smallcaps py-3 text-brass-deep">With Johnston Lane</th></tr></thead>
            <tbody>{COMPARE.map(([k, a, b]) => <tr key={k} className="border-b border-ink/10"><th scope="row" className="py-4 pr-4 font-normal">{k}</th><td className="py-4 pr-4 text-olive">{a}</td><td className="py-4">{b}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="mk-h" className={`wrap ${hair} mt-24 pt-16`}>
        <h2 id="mk-h" className={h2}>Markets we manage.</h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {Object.values(OWNER_MARKETS).map((m) => <li key={m.slug}><Link href={`/owners/${m.slug}`} className="link inline-flex min-h-11 items-center">{m.label.replace(/^the /, "The ")}</Link></li>)}
          <li><Link href="/owners/case-studies" className="link inline-flex min-h-11 items-center">Case studies</Link></li>
        </ul>
      </section>
      <Faq items={MGMT_FAQ} title="Property management questions." />
      <OwnerClose />
    </>
  );
}
