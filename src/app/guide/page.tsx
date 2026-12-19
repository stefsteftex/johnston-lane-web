import type { Metadata } from "next";
import Link from "next/link";
import { GuideTabs } from "@/components/GuideTabs";
import { Rise } from "@/components/motion";
import { CONCIERGE } from "@/data/guide";
import { PHONES } from "@/data/site";

export const metadata: Metadata = { title: "Local guides", description: "Local guides for Galveston, Crystal Beach, the Smoky Mountains and Broken Bow: where to eat, what to do, and concierge services.", alternates: { canonical: "/guide" } };

export default function GuidePage() {
  return (
    <div className="pt-24">
      <section className="wrap py-20 md:py-24">
        <Rise as="h1" lines={["The Guide."]} className="display text-[clamp(3rem,8vw,7rem)]" />
        <p className="mt-6 max-w-2xl text-xl text-olive">What our hosts tell their own friends. For the small things, read the <Link className="link" href="/notes">Journal</Link>.</p>
        <div className="mt-14"><GuideTabs /></div>
      </section>
      <section className="bg-ink py-28 text-ivory">
        <div className="wrap">
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Concierge</h2>
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {CONCIERGE.map(([title, text]) => <li key={title} className="border-t border-brass/60 pt-5"><h3 className="display text-3xl">{title}</h3><p className="mt-2 text-mist">{text}</p></li>)}
          </ul>
          <a href={`tel:${PHONES.reservations.tel}`} className="btn btn-brass mt-14">Call {PHONES.reservations.display}</a>
        </div>
      </section>
    </div>
  );
}
