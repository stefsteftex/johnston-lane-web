import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { PageHead } from "@/components/seo/Parts";
import { DESTINATIONS, NOTES } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/notes"], path: "/notes" });

export default function Notes() {
  return (
    <>
      <PageHead eyebrow="The journal" title="Journal" lead="Small things our hosts wrote down so you don't have to find them out.">
        <Link href="/guide" className="btn btn-ink mt-8">Read The Guide</Link>
      </PageHead>
      {DESTINATIONS.map((d) => {
        const notes = NOTES[d.slug] ?? [];
        if (!notes.length) return null;
        return (
          <section key={d.slug} className="wrap mt-20" aria-labelledby={`ed-${d.slug}`}>
            <h2 id={`ed-${d.slug}`} className="display border-b border-brass/50 pb-4 text-[clamp(2.2rem,4.5vw,3.8rem)]"><Link href={`/destinations/${d.slug}`} className="hover:text-brass-deep">{d.name}</Link></h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {notes.map((n) => (
                <li key={n.text} className="flex min-h-72 flex-col bg-stone/50 p-7">
                  <p className="smallcaps text-brass-deep">{n.label}</p>
                  <p className="display mt-4 flex-1 text-3xl leading-snug">{n.text}</p>
                  <p className="mt-5 text-olive">{n.to ? <Link href={n.to} className="link">{n.place}</Link> : n.place}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <div className="pb-28" />
    </>
  );
}
