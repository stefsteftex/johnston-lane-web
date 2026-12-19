import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { HomeCard } from "@/components/HomeCard";
import { PageHead } from "@/components/seo/Parts";
import { GUIDES } from "@/data/guide";
import { FEATURED_SLUGS, type Home } from "@/data/homes";
import { EDITIONS, HOMES, editionHomes } from "@/data/places";
import { COMING_SOON, NEW_HOMES, NOTES } from "@/data/site";
import { withLive } from "@/lib/live-homes";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({ ...STATIC_META["/the-lane"], path: "/the-lane" });

// Stops built only from existing site data and copy (Lovable src/data/lane.ts). Nothing here is new information.
type Stop = { id: string; name: string; eyebrow: string; places?: string; meta?: string; text: string; list?: string[]; homes: Home[]; cta: string; to: string };
const GUIDE_KEYS: Record<string, string[]> = { "gulf-coast": ["galveston", "crystal-beach"], "smoky-mountains": ["smokies"], "broken-bow": ["bow"] };
const guideText = (slug: string) => (GUIDE_KEYS[slug] ?? []).flatMap((k) => { const g = GUIDES.find((x) => x.key === k); return g ? [g.intro] : []; }).join(" ");
const count = (n: number) => `${n} ${n === 1 ? "residence" : "residences"}`;
const pick = (name: string) => {
  const lead = FEATURED_SLUGS.flatMap((s) => HOMES.filter((h) => h.slug === s && h.destination === name));
  return [...lead, ...editionHomes(name).filter((h) => !lead.includes(h))].filter((h) => h.photos.length).slice(0, 3);
};

function stops(): Stop[] {
  const fresh = NEW_HOMES.flatMap((n) => HOMES.filter((h) => h.slug === n.slug));
  const journal = Object.values(NOTES).flat().flatMap((n) => HOMES.filter((h) => n.to === `/stays/${h.slug}`));
  return [
    ...EDITIONS.map((e): Stop => {
      const n = editionHomes(e.name).length;
      return { id: e.slug, name: e.name, eyebrow: "Destination", places: e.places, ...(n > 0 ? { meta: count(n) } : {}), text: guideText(e.slug), homes: pick(e.name), cta: `View ${e.name} residences`, to: `/destinations/${e.slug}` };
    }),
    ...(fresh.length ? [{ id: "new", name: "New on the Lane", eyebrow: "Newly added", meta: count(fresh.length), text: "The newest residences in the collection.", homes: fresh.slice(0, 3), cta: "See what is new", to: `/stays/${fresh[0]!.slug}` }] : []),
    { id: "guide", name: "The Guide", eyebrow: "Local guides", text: "What our hosts tell their own friends.", list: GUIDES.map((g) => g.name), homes: [], cta: "Open The Guide", to: "/guide" },
    { id: "journal", name: "The Journal", eyebrow: "The journal", text: "Small things our hosts wrote down so you don't have to find them out.", homes: journal.slice(0, 3), cta: "Read the Journal", to: "/notes" },
    { id: "owners", name: "Owners", eyebrow: "Property management", text: "We started as owners. We manage your home the way we wanted ours managed: data-driven pricing, hands-on care and guests answered fast.", homes: [], cta: "Property management", to: "/owners" },
    ...(COMING_SOON.length ? [{ id: "coming-soon", name: "Coming soon", eyebrow: "Not yet open", text: "One standard, kept the same way in every place we open.", list: COMING_SOON.map((c) => c.name), homes: [], cta: "See open destinations", to: "/destinations" }] : []),
  ];
}

export default async function TheLane() {
  const list = await Promise.all(stops().map(async (s) => ({ ...s, homes: await withLive(s.homes) })));
  return (
    <>
      <PageHead title="The Lane" lead="A map of Johnston Lane. Choose a stop to see what is there.">
        <nav aria-label="Stops" className="mt-10">
          <ol className="flex flex-wrap items-center gap-2">
            {list.map((s, i) => <li key={s.id} className="flex items-center gap-2">{i > 0 && <span aria-hidden="true" className="h-px w-6 bg-brass" />}<a href={`#${s.id}`} className="inline-flex min-h-11 items-center px-4 text-[0.9rem] ring-1 ring-brass/60 hover:bg-ink hover:text-ivory">{s.name}</a></li>)}
          </ol>
        </nav>
      </PageHead>
      <section className="wrap pb-28 pt-20" aria-labelledby="stops-h">
        <h2 id="stops-h" className="display text-[clamp(2.4rem,5vw,4.2rem)]">Stops along the Lane</h2>
        <ol className="mt-12">
          {list.map((s, i) => (
            <li key={s.id} id={s.id} className="grid scroll-mt-28 gap-8 border-t border-brass/50 py-14 lg:grid-cols-[18rem_minmax(0,1fr)]">
              <div>
                <p className="smallcaps text-brass-deep">Stop {String(i + 1).padStart(2, "0")} · {s.eyebrow}</p>
                <h3 className="display mt-2 text-5xl">{s.name}</h3>
                {s.places && <p className="mt-2 text-olive">{s.places}</p>}
                {s.meta && <p className="smallcaps mt-3">{s.meta}</p>}
              </div>
              <div>
                {s.text && <p className="max-w-[60ch] text-xl text-olive">{s.text}</p>}
                {s.list && <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">{s.list.map((x) => <li key={x} className="flex items-center gap-2"><span aria-hidden="true" className="h-px w-5 bg-brass" />{x}</li>)}</ul>}
                {s.homes.length > 0 && <div className="mt-8 grid gap-8 md:grid-cols-3">{s.homes.map((h) => <HomeCard key={h.slug} home={h} />)}</div>}
                <Link href={s.to} className="btn btn-line mt-8">{s.cta}</Link>
              </div>
            </li>
          ))}
        </ol>
        <Link href="/stays" className="btn btn-ink mt-6">All residences</Link>
      </section>
    </>
  );
}
