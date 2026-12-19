import type { Metadata } from "next";
import Link from "next/link";
import { Rise } from "@/components/motion";
import { EstimateForm, Faq } from "@/components/OwnerParts";
import { FEE_ANSWER, PRICING_FAQ } from "@/data/owner-extras";
import { PILLARS, REFERRAL } from "@/data/owners";

export const metadata: Metadata = { title: "Management pricing", description: "What vacation rental management with Johnston Lane costs and what it covers.", alternates: { canonical: "/owners/pricing" } };

export default function PricingPage() {
  return (
    <>
      <section className="wrap py-20 md:py-28">
        <Rise as="h1" lines={["What management", "costs."]} className="display text-[clamp(3rem,8vw,7rem)]" />
        <p className="display mt-10 max-w-4xl text-[clamp(1.8rem,3.4vw,2.8rem)] leading-snug">{FEE_ANSWER}</p>
        <Link href="/owners/projector" className="btn btn-brass mt-10">Get an instant rental projection</Link>
      </section>
      <section className="bg-ink py-28 text-ivory">
        <div className="wrap grid gap-12 md:grid-cols-3">
          {PILLARS.map(([title, text]) => <div key={title} className="border-t border-brass/60 pt-6"><h2 className="display text-4xl">{title}</h2><p className="mt-4 text-mist">{text}</p></div>)}
        </div>
      </section>
      <section className="wrap grid gap-14 py-28 lg:grid-cols-[1.2fr_1fr]">
        <div><h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Pricing questions</h2><div className="mt-10"><Faq items={PRICING_FAQ} /></div></div>
        <EstimateForm />
      </section>
      <section className="bg-stone/60 py-28">
        <div className="wrap">
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Referral rewards</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">{Object.entries(REFERRAL).map(([who, text]) => <div key={who} className="border-t border-brass/60 pt-6"><h3 className="display text-3xl">{who}</h3><p className="mt-3 text-olive">{text}</p></div>)}</div>
        </div>
      </section>
    </>
  );
}
