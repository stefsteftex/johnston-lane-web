import type { Metadata } from "next";
import Link from "next/link";
import { DrawRule, Rise } from "@/components/motion";
import { EstimateForm, Faq } from "@/components/OwnerParts";
import { COMPARE, MGMT_DESCRIPTION, MGMT_FAQ, MGMT_SUMMARY, ONBOARDING, SERVICES, SYSTEM } from "@/data/owner-management";

export const metadata: Metadata = { title: "Full-service property management", description: MGMT_DESCRIPTION, alternates: { canonical: "/owners/management" } };

export default function ManagementPage() {
  return (
    <>
      <section className="wrap py-20 md:py-28">
        <Rise as="h1" lines={["We run the", "whole rental."]} className="display text-[clamp(3rem,8vw,7rem)]" />
        <p className="mt-8 max-w-3xl text-xl text-olive">{MGMT_SUMMARY}</p>
      </section>
      <section className="wrap pb-28">
        <div className="grid gap-x-14 gap-y-16 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="border-t border-brass/60 pt-6">
              <h2 className="display text-4xl">{s.title}</h2>
              <p className="mt-3 text-xl text-olive">{s.lead}</p>
              <ul className="mt-6 space-y-2">{s.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-brass" />{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-ink py-28 text-ivory">
        <div className="wrap">
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">From first call to first guest</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {ONBOARDING.map(([title, text], i) => (
              <li key={title} className="border-t border-brass/60 pt-6">
                <p className="display text-6xl sheen-text">{i + 1}</p>
                <h3 className="display mt-3 text-3xl">{title}</h3>
                <p className="mt-3 text-mist">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap py-28">
        <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Managing it yourself, or with us</h2>
        <DrawRule className="mt-8" />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left">
            <thead><tr className="text-brass-deep"><th scope="col" className="py-4 pr-6 font-normal"><span className="sr-only">Area</span></th><th scope="col" className="py-4 pr-6 font-normal">On your own</th><th scope="col" className="py-4 font-normal">With Johnston Lane</th></tr></thead>
            <tbody>{COMPARE.map(([area, alone, withUs]) => (
              <tr key={area} className="border-t border-ink/10"><th scope="row" className="display py-5 pr-6 text-2xl font-light">{area}</th><td className="py-5 pr-6 text-olive">{alone}</td><td className="py-5">{withUs}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      <section className="bg-stone/60 py-28">
        <div className="wrap">
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">How the company is run</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-3">{SYSTEM.map(([title, text]) => <div key={title} className="border-t border-brass/60 pt-6"><h3 className="display text-3xl">{title}</h3><p className="mt-3 text-olive">{text}</p></div>)}</div>
        </div>
      </section>
      <section className="wrap grid gap-14 py-28 lg:grid-cols-[1.2fr_1fr]">
        <div><h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Common questions</h2><div className="mt-10"><Faq items={MGMT_FAQ} /></div>
          <Link href="/owners/projector" className="btn btn-brass mt-10">Get an instant rental projection</Link></div>
        <EstimateForm />
      </section>
    </>
  );
}
