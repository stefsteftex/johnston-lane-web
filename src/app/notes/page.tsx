import type { Metadata } from "next";
import Link from "next/link";
import { Rise } from "@/components/motion";
import { DESTINATIONS, NOTES } from "@/data/site";

export const metadata: Metadata = { title: "Journal", description: "Notes from the Johnston Lane team on each destination.", alternates: { canonical: "/notes" } };

export default function NotesPage() {
  return (
    <section className="wrap pb-28 pt-44">
      <Rise as="h1" lines={["Journal."]} className="display text-[clamp(3rem,8vw,7rem)]" />
      <p className="mt-6 max-w-2xl text-xl text-olive">Small things our team has learned about each place.</p>
      <div className="mt-16 space-y-20">
        {DESTINATIONS.map((d) => {
          const list = NOTES[d.slug] ?? [];
          return (
            <article key={d.slug} className="grid gap-8 border-t border-brass/60 pt-8 lg:grid-cols-[1fr_2fr]">
              <h2 className="display text-4xl"><Link className="link" href={`/destinations/${d.slug}`}>{d.name}</Link></h2>
              {list.length ? (
                <ul className="space-y-8">{list.map((n) => (
                  <li key={n.text}>
                    <p className="text-brass-deep">{n.label}. {n.place}</p>
                    <p className="display mt-1 text-2xl leading-snug">{n.text}</p>
                    {n.to && <Link className="link mt-2 inline-block" href={n.to}>See the residence</Link>}
                  </li>
                ))}</ul>
              ) : <p className="text-olive">Details to follow.</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
