import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Faq, OwnerClose, PageHead } from "@/components/seo/Parts";
import { FEE_ANSWER, PILLARS, PRICING_FAQ, REFERRAL } from "@/data/owners";
import { breadcrumbSchema, faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/owners/pricing"], path: "/owners/pricing" });
const crumbs = [{ name: "Home", path: "/" }, { name: "Owners", path: "/owners" }, { name: "Fees & pricing", path: "/owners/pricing" }];
const row = "grid gap-2 border-t border-brass/50 py-6 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8";

export default function Pricing() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(PRICING_FAQ)]} />
      <PageHead crumbs={crumbs} eyebrow="Property management" title="Fees and pricing." />
      <dl className="wrap mt-12 max-w-4xl border-b border-brass/50">
        <div className={row}><dt className="smallcaps">Galveston</dt><dd className="text-olive">{FEE_ANSWER}</dd></div>
        <div className={row}><dt className="smallcaps">Crystal Beach &amp; the Smoky Mountains</dt><dd className="text-olive">Management pricing for these markets is available from our owner team. Ask for a free property analysis and revenue estimate for your home.</dd></div>
        <div className={row}><dt className="smallcaps">Realtor referrals</dt><dd className="text-olive">{REFERRAL["Realtors"]}</dd></div>
      </dl>
      <section aria-labelledby="inc-h" className="wrap mt-20 border-t border-brass/50 pt-12">
        <h2 id="inc-h" className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">What management includes</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">{PILLARS.map(([t, d]) => <li key={t}><h3 className="smallcaps">{t}</h3><p className="mt-2 text-olive">{d}</p></li>)}</ul>
        <Link href="/owners/management" className="link mt-8 inline-block">See everything management includes</Link>
      </section>
      <Faq items={PRICING_FAQ} />
      <p className="wrap mt-10"><Link href="/owners#referral" className="link inline-flex min-h-11 items-center">Referral program</Link></p>
      <OwnerClose />
    </>
  );
}
