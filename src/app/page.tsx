import Link from "next/link";
import { LivingPhoto } from "@/components/LivingPhoto";
import { residences } from "@/lib/format";
import { DestinationsReel } from "@/components/DestinationsReel";
import { ComingSoon } from "@/components/ComingSoon";
import { Hero } from "@/components/Hero";
import { HomeCard } from "@/components/HomeCard";
import { Counter, DrawRule, Parallax, Rise } from "@/components/motion";
import { Cinema, Filmstrip } from "@/components/Moving";
import { COMING_SOON, DESTINATIONS, FILMSTRIP } from "@/data/site";
import { getCatalog, getFeatured } from "@/lib/guesty/listings";

export const revalidate = 3600;

export default async function HomePage() {
  const [{ homes }, featured] = await Promise.all([getCatalog(), getFeatured()]);
  const slides = featured.filter((h) => h.photos[0]).map((h) => ({ src: h.photos[0]!, name: h.name, place: h.place }));
  const reel = DESTINATIONS.map((d) => ({ ...d, count: homes.filter((h) => h.destination === d.name).length }));
  const pick = (slug: string, n = 0) => homes.find((h) => h.slug === slug)?.photos[n];
  // A hand-picked strip (FILMSTRIP in data/site.ts), so every frame is a clean lead photograph.
  const frames = FILMSTRIP.flatMap((slug) => { const h = homes.find((x) => x.slug === slug && x.photos[0]); return h ? [{ src: h.photos[0]!, label: `${h.name}, ${h.town}`, href: `/stays/${h.slug}` }] : []; });
  const breezy = homes.find((h) => h.slug === "breezy-days");
  return (
    <>
      <Hero slides={slides} places={DESTINATIONS.map((d) => d.name)} />

      <section className="wrap grid gap-10 py-28 md:grid-cols-[1fr_1.2fr] md:items-end md:py-40">
        <Rise lines={["Every home here", "was chosen by", "its owner."]} className="display text-[clamp(2.6rem,5.5vw,5rem)]" />
        <div className="max-w-xl md:pb-3">
          <p className="text-xl text-olive">Johnston Lane began with one beach house in Galveston. It grew one residence at a time, each added because an owner asked us to look after it. Nothing was acquired.</p>
          <Link href="/about" className="link mt-8 inline-block text-[0.95rem]">Read our story</Link>
        </div>
      </section>

      <Filmstrip frames={frames} />

      <DestinationsReel items={reel} />

      <ComingSoon places={COMING_SOON} />

      <section className="wrap py-28 md:py-40" aria-labelledby="featured-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Rise lines={["Start with", "one of these."]} className="display text-[clamp(2.4rem,5vw,4.5rem)]" />
          <Link href="/stays" className="btn btn-line">See all {residences(homes.length)}</Link>
        </div>
        <h2 id="featured-h" className="sr-only">Featured residences</h2>
        <DrawRule className="mt-10" />
        {/* One large and two beside it, rather than a third row of three equal cards. */}
        <div className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-[1.35fr_1fr]">
          {featured[0] && <div className="md:row-span-2"><HomeCard home={featured[0]} large /></div>}
          {featured.slice(1, 3).map((h) => <div key={h.slug}><HomeCard home={h} wide /></div>)}
        </div>
      </section>

      <Cinema src={pick("the-elissa-house", 1) ?? pick("the-elissa-house")} alt="The Elissa House in Galveston" height="min-h-[85svh]">
        <p className="display max-w-3xl text-[clamp(2.2rem,5vw,4.5rem)]">The Elissa House, Galveston</p>
        <Link href="/stays/the-elissa-house" className="btn btn-glass mt-8">See this residence</Link>
      </Cinema>

      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="wrap grid gap-14 py-28 md:grid-cols-2 md:items-center md:py-40">
          <div>
            <Rise lines={["One house earned", "almost four times", "as much in a year."]} className="display text-[clamp(2.4rem,5vw,4.5rem)]" />
            <p className="mt-8 max-w-lg text-xl text-mist">Breezy Days in Crystal Beach was the first home the partners bought together. It earned about $40,000 a year. After around $25,000 in upgrades it brought in more than $158,000.</p>
            <dl className="mt-12 flex gap-14">
              <div className="flex flex-col-reverse"><dt className="mt-2 text-[0.95rem] text-mist">a year, before</dt><dd className="display text-6xl text-mist"><Counter to={40} prefix="$" suffix="K" /></dd></div>
              <div className="flex flex-col-reverse"><dt className="mt-2 text-[0.95rem] text-mist">in year one</dt><dd className="display text-6xl sheen-text"><Counter to={158} prefix="$" suffix="K+" /></dd></div>
            </dl>
            <Link href="/owners" className="btn btn-brass mt-12">Own a home? Talk to us</Link>
          </div>
          <Parallax amount={40}>
            <figure>
              <div className="lift aspect-[4/5] overflow-hidden"><LivingPhoto src={breezy?.photos[0]} alt="Breezy Days, a beachfront home in Crystal Beach" className="h-full w-full" /></div>
              <figcaption className="mt-3 text-sm text-mist">Breezy Days, Crystal Beach</figcaption>
            </figure>
          </Parallax>
        </div>
      </section>

      <Cinema src={pick("clouds-and-mountains-lodge", 1) ?? pick("clouds-and-mountains-lodge")} alt="Clouds and Mountains Lodge in the Smoky Mountains" align="center" scrim>
        <div className="text-center">
          <Rise lines={["Find the dates.", "We will have it ready."]} className="display mx-auto text-[clamp(2.8rem,7vw,6.5rem)]" />
          <Link href="/stays" className="btn btn-brass mt-12">Find a stay</Link>
        </div>
      </Cinema>
    </>
  );
}
