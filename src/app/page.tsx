import Link from "next/link";
import { DestinationsReel } from "@/components/DestinationsReel";
import { Hero } from "@/components/Hero";
import { HomeCard } from "@/components/HomeCard";
import { Counter, DrawRule, Parallax, Rise, Unveil } from "@/components/motion";
import { Photo } from "@/components/Photo";
import { DESTINATIONS } from "@/data/site";
import { getCatalog, getFeatured } from "@/lib/guesty/listings";

export const revalidate = 3600;

export default async function HomePage() {
  const [{ homes }, featured] = await Promise.all([getCatalog(), getFeatured()]);
  const slides = featured.filter((h) => h.photos[0]).map((h) => ({ src: h.photos[0]!, name: h.name, place: h.place }));
  const reel = DESTINATIONS.map((d) => ({ ...d, count: homes.filter((h) => h.destination === d.name).length }));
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

      <DestinationsReel items={reel} />

      <section className="wrap py-28 md:py-40" aria-labelledby="featured-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Rise lines={["Three residences", "to begin with."]} className="display text-[clamp(2.4rem,5vw,4.5rem)]" />
          <Link href="/stays" className="btn btn-line">See all {homes.length} residences</Link>
        </div>
        <h2 id="featured-h" className="sr-only">Featured residences</h2>
        <DrawRule className="mt-10" />
        <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-3">
          {featured.map((h, i) => <div key={h.slug} className={i === 1 ? "md:mt-24" : ""}><HomeCard home={h} large /></div>)}
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink text-ivory">
        <div className="wrap grid gap-14 py-28 md:grid-cols-2 md:items-center md:py-40">
          <div>
            <Rise lines={["One house earned", "almost four times", "as much in a year."]} className="display text-[clamp(2.4rem,5vw,4.5rem)]" />
            <p className="mt-8 max-w-lg text-xl text-mist">Breezy Days in Crystal Beach was the first home the partners bought together. It earned about $40,000 a year. After around $25,000 in upgrades it brought in more than $158,000.</p>
            <dl className="mt-12 flex gap-14">
              <div><dd className="display text-6xl text-mist"><Counter to={40} prefix="$" suffix="K" /></dd><dt className="mt-2 text-[0.95rem] text-mist">a year, before</dt></div>
              <div><dd className="display text-6xl sheen-text"><Counter to={158} prefix="$" suffix="K+" /></dd><dt className="mt-2 text-[0.95rem] text-mist">in year one</dt></div>
            </dl>
            <Link href="/owners" className="btn btn-brass sheen mt-12">Own a home? Talk to us</Link>
          </div>
          <Parallax amount={40}>
            <Unveil className="lift aspect-[4/5]"><Photo src={breezy?.photos[0]} alt="Breezy Days, a beachfront home in Crystal Beach" className="h-full w-full" /></Unveil>
          </Parallax>
        </div>
      </section>

      <section className="wrap py-28 text-center md:py-40">
        <Rise lines={["Find the dates.", "We will have it ready."]} className="display mx-auto text-[clamp(2.6rem,6vw,5.5rem)]" />
        <Link href="/stays" className="btn btn-ink mt-12">Find a stay</Link>
      </section>
    </>
  );
}
