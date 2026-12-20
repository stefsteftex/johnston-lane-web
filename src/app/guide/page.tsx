import type { Metadata } from "next";
import Link from "next/link";
import { GuideTabs } from "@/components/GuideTabs";
import { Rise } from "@/components/motion";
import { CONCIERGE } from "@/data/guide";
import { SAMPLE_HOMES } from "@/data/homes";
import { PHONES } from "@/data/site";

export const metadata: Metadata = { title: "Local guides", description: "Local guides for Galveston, Crystal Beach, the Smoky Mountains and Broken Bow: where to eat, what to do, and concierge services.", alternates: { canonical: "/guide" } };

const photo = (slug: string, k = 0) => SAMPLE_HOMES.find((h) => h.slug === slug)?.photos[k];
// One of our own residences stands for each place.
const PHOTOS = { galveston: photo("the-elissa-house"), "crystal-beach": photo("beachfront-elegance"), smokies: photo("clouds-and-mountains-lodge"), bow: photo("inspiration-point", 2) };

export default function GuidePage() {
  return (
    <div className="pt-24">
      <section className="wrap pb-14 pt-16 md:pb-16 md:pt-20">
        <Rise as="h1" lines={["The Guide."]} className="display text-[clamp(3rem,8vw,7rem)]" />
        <p className="mt-5 max-w-2xl text-xl text-olive">What our hosts tell their own friends. For the small things, read the <Link className="link" href="/notes">Journal</Link>.</p>
      </section>
      <GuideTabs photos={PHOTOS} />
      <section className="bg-ink py-28 text-ivory">
        <div className="wrap">
          <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Concierge</h2>
          <p className="mt-4 max-w-2xl text-mist">Tell us what would make the stay, and we will arrange it before you arrive.</p>
          <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {CONCIERGE.map(([title, text]) => <li key={title} className="border-t border-brass/60 pt-5"><h3 className="display text-3xl">{title}</h3><p className="mt-2 text-mist">{text}</p></li>)}
          </ul>
          <a href={`tel:${PHONES.reservations.tel}`} className="btn btn-brass mt-14">Call {PHONES.reservations.display}</a>
        </div>
      </section>
    </div>
  );
}
