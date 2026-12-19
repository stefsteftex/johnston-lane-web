import type { Metadata } from "next";
import { Counter, DrawRule, Rise } from "@/components/motion";
import { PHONES } from "@/data/site";

export const metadata: Metadata = { title: "For owners", description: "Johnston Lane manages private residences for the people who own them. Talk to the team about your home.", alternates: { canonical: "/owners" } };

export default function OwnersPage() {
  return (
    <>
      <section className="bg-ink pb-28 pt-44 text-ivory">
        <div className="wrap">
          <Rise as="h1" lines={["Your home,", "run by owners."]} className="display text-[clamp(3.2rem,9vw,8rem)]" />
          <p className="mt-8 max-w-2xl text-xl text-mist">Jason Johnston and Mark Lane started by managing their own beach houses. Every home since joined because its owner asked.</p>
        </div>
      </section>
      <section className="wrap grid gap-14 py-28 md:grid-cols-2 md:items-end">
        <div>
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">What the first home did.</h2>
          <DrawRule className="mt-8" />
          <p className="mt-8 max-w-lg text-xl text-olive">Breezy Days in Crystal Beach earned about $40,000 a year. After around $25,000 in upgrades it brought in more than $158,000 within a year.</p>
        </div>
        <dl className="flex gap-14">
          <div><dd className="display text-7xl text-olive"><Counter to={40} prefix="$" suffix="K" /></dd><dt className="mt-2 text-olive">a year, before</dt></div>
          <div><dd className="display text-7xl sheen-text"><Counter to={158} prefix="$" suffix="K+" /></dd><dt className="mt-2 text-olive">in year one</dt></div>
        </dl>
      </section>
      <section id="estimate" className="bg-stone/60 py-28">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <Rise lines={["Ask what your", "home could earn."]} className="display text-[clamp(2.6rem,6vw,5rem)]" />
          <div className="self-end">
            <p className="text-xl text-olive">Call Sales and a person will walk you through an estimate for your home.</p>
            <a href={`tel:${PHONES.sales.tel}`} className="btn btn-brass sheen mt-8">Call {PHONES.sales.display}</a>
          </div>
        </div>
      </section>
    </>
  );
}
