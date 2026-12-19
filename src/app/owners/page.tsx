import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { Counter, DrawRule, Rise } from "@/components/motion";
import { EstimateForm } from "@/components/seo/EstimateForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseTeaser, Faq } from "@/components/seo/Parts";
import { CASES, OWNER_FAQ, OWNER_MARKETS, OWNER_QUOTES, PILLARS, REFERRAL, caseSlug } from "@/data/owners";
import { OWNERS_EMAIL, PENDING, PHONES } from "@/data/site";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/owners"], path: "/owners" });

const h2 = "display text-[clamp(2.4rem,5vw,4.2rem)]";
const REPORT: [string, string][] = [
  ["Annual gross revenue, before Johnston Lane", "$100K"],
  ["Annual gross revenue, with Johnston Lane", "$188K"],
  ["Portfolio guest rating", "4.95+"],
  ["Occupancy and nightly rate", PENDING],
];

export default function OwnersPage() {
  return (
    <>
      <JsonLd data={faqSchema(OWNER_FAQ)} />
      <section className="bg-ink pb-28 pt-44 text-ivory">
        <div className="wrap">
          <p className="smallcaps text-brass-light">Property management</p>
          <Rise as="h1" lines={["Your home,", "run by owners."]} className="display mt-4 text-[clamp(3.2rem,9vw,8rem)]" />
          <p className="mt-8 max-w-2xl text-xl text-mist">We started as owners. We manage your home the way we wanted ours managed: data-driven pricing, hands-on care and guests answered fast. <Link href="/owners/management" className="link">See what management includes</Link>.</p>
          <dl className="mt-12 grid max-w-3xl gap-8 sm:grid-cols-3">
            <div><dd className="display text-6xl sheen-text">4.95+</dd><dt className="mt-2 text-mist">Portfolio rating</dt></div>
            <div><dd className="display text-6xl sheen-text"><Counter to={150} suffix="+" /></dd><dt className="mt-2 text-mist">Homes, grown without acquisitions</dt></div>
            <div><dd className="display text-6xl sheen-text">1,000s</dd><dt className="mt-2 text-mist">Of 5-star reviews</dt></div>
          </dl>
        </div>
      </section>

      <section id="estimate" className="wrap grid scroll-mt-28 gap-14 py-28 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <div>
          <h2 className={h2}>Local expertise. Professional systems. Proven results.</h2>
          <DrawRule className="mt-8" />
          <ul className="mt-10 space-y-8">{PILLARS.map(([t, d]) => <li key={t}><h3 className="smallcaps">{t}</h3><p className="mt-2 max-w-xl text-olive">{d}</p></li>)}</ul>
          <p className="mt-10 text-olive">Prefer to talk? Call {PHONES.sales.label} at <a href={`tel:${PHONES.sales.tel}`} className="link">{PHONES.sales.display}</a>.</p>
        </div>
        <EstimateForm />
      </section>

      <section className="wrap" aria-labelledby="markets-h">
        <h2 id="markets-h" className={h2}>Markets we manage</h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-y border-brass/50 py-5">
          {Object.values(OWNER_MARKETS).map((m) => <li key={m.slug}><Link href={`/owners/${m.slug}`} className="link inline-flex min-h-11 items-center">{m.label.replace(/^the /, "The ")}</Link></li>)}
          <li><Link href="/owners/management" className="link inline-flex min-h-11 items-center">What management includes</Link></li>
          <li><Link href="/owners/case-studies" className="link inline-flex min-h-11 items-center">Case studies</Link></li>
          <li><Link href="/owners/pricing" className="link inline-flex min-h-11 items-center">Fees &amp; pricing</Link></li>
        </ul>
      </section>

      <section className="wrap grid gap-14 py-28 md:grid-cols-2 md:items-end">
        <div>
          <h2 className={h2}>What the first home did.</h2>
          <DrawRule className="mt-8" />
          <p className="mt-8 max-w-lg text-xl text-olive">Breezy Days in Crystal Beach earned about $40,000 a year. After around $25,000 in upgrades it brought in more than $158,000 within a year.</p>
        </div>
        <dl className="flex gap-14">
          <div><dd className="display text-7xl text-olive"><Counter to={40} prefix="$" suffix="K" /></dd><dt className="mt-2 text-olive">a year, before</dt></div>
          <div><dd className="display text-7xl sheen-text"><Counter to={158} prefix="$" suffix="K+" /></dd><dt className="mt-2 text-olive">in year one</dt></div>
        </dl>
      </section>

      <section id="results" className="wrap scroll-mt-28 pb-28" aria-labelledby="results-h">
        <p className="smallcaps text-brass-deep">Case studies</p>
        <h2 id="results-h" className={`${h2} mt-3`}>The results.</h2>
        <p className="mt-4 text-olive">Annual gross revenue, before and after.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">{CASES.map((c) => <CaseTeaser key={c.name} c={c} slug={caseSlug(c)} />)}</div>
      </section>

      <section id="report" className="bg-stone/60 py-28" aria-labelledby="report-h">
        <div className="wrap">
          <p className="smallcaps text-brass-deep">What owners receive</p>
          <h2 id="report-h" className={`${h2} mt-3`}>The owner&apos;s report.</h2>
          <p className="mt-4 max-w-2xl text-olive">A sample of the yearly report every owner gets, filled in with one home&apos;s published case-study figures.</p>
          <article className="lift mx-auto mt-12 max-w-3xl bg-ivory">
            <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-brass p-8">
              <div><p className="smallcaps text-olive">Sample report · Residence No. 3690</p><h3 className="display mt-2 text-5xl">Beachfront Elegance</h3></div>
              <p className="smallcaps text-olive">Crystal Beach, TX</p>
            </header>
            <dl className="divide-y divide-ink/10 px-8">
              {REPORT.map(([k, v]) => <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-4"><dt>{k}</dt><dd className={v === PENDING ? "italic text-olive" : "display text-4xl"}>{v}</dd></div>)}
            </dl>
            <p className="smallcaps border-t border-ink/10 p-8 text-olive">Added: putt-putt course, turf yard, swim spa, fire-pit lounge, mural and swing, outdoor TV space.</p>
          </article>
        </div>
      </section>

      <section className="wrap py-28" aria-labelledby="quotes-h">
        <p className="smallcaps text-brass-deep">Owner reviews</p>
        <h2 id="quotes-h" className={`${h2} mt-3`}>In their words.</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">{OWNER_QUOTES.map(([who, q]) => <figure key={who}><blockquote className="display text-2xl leading-snug">“{q}”</blockquote><figcaption className="smallcaps mt-3 text-olive">{who} · Homeowner</figcaption></figure>)}</div>
      </section>

      <Faq items={OWNER_FAQ} title="Owner questions." />

      <section id="referral" className="wrap scroll-mt-28 py-28" aria-labelledby="referral-h">
        <p className="smallcaps text-brass-deep">Referral program</p>
        <h2 id="referral-h" className={`${h2} mt-3`}>Refer a home.</h2>
        <p className="mt-4 text-olive">Know an owner who deserves better? Send them our way.</p>
        <dl className="mt-10 grid gap-6 md:grid-cols-3">{Object.entries(REFERRAL).map(([who, text]) => <div key={who} className="bg-stone/50 p-7"><dt className="smallcaps">{who}</dt><dd className="mt-3 text-olive">{text}</dd></div>)}</dl>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {[["Submit", "Send us the owner's name and the home."], ["We connect", "We reach out and walk the home."], ["Home goes live", "We onboard it to the written standard."], ["You get paid", "Your bonus arrives within 30 days of onboarding."]].map(([t, d], i) => (
            <li key={t} className="border-t border-brass/50 pt-5"><p className="display text-6xl sheen-text">0{i + 1}</p><h3 className="smallcaps mt-4">{t}</h3><p className="mt-2 text-olive">{d}</p></li>
          ))}
        </ol>
        <a href={`mailto:${OWNERS_EMAIL}?subject=Referral`} className="btn btn-ink mt-10">Submit a referral</a>
      </section>

      <section className="bg-stone/60 py-28">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <Rise lines={["Ask what your", "home could earn."]} className="display text-[clamp(2.6rem,6vw,5rem)]" />
          <div className="self-end">
            <p className="text-xl text-olive">Call Sales and a person will walk you through an estimate for your home. Already an owner? <Link href="/owners/portal" className="link">Owner portal</Link>.</p>
            <a href={`tel:${PHONES.sales.tel}`} className="btn btn-brass mt-8">Call {PHONES.sales.display}</a>
          </div>
        </div>
      </section>
    </>
  );
}
