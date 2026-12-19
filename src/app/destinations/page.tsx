import type { Metadata } from "next";
import { LivingPhoto } from "@/components/LivingPhoto";
import Link from "next/link";
import { residences } from "@/lib/format";
import { Parallax, Rise, Unveil } from "@/components/motion";
import { ComingSoon } from "@/components/ComingSoon";
import { COMING_SOON, DESTINATIONS } from "@/data/site";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Destinations", description: "Where Johnston Lane keeps residences: the Texas Gulf Coast, the Smoky Mountains and Broken Bow.", alternates: { canonical: "/destinations" } };

export default async function DestinationsPage() {
  const { homes } = await getCatalog();
  return (
    <>
      <section className="wrap pb-16 pt-44"><Rise as="h1" lines={["Three places", "to stay."]} className="display text-[clamp(3.2rem,9vw,8rem)]" /></section>
      {DESTINATIONS.map((d, i) => {
        const count = homes.filter((h) => h.destination === d.name).length;
        return (
          <section key={d.slug} className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:gap-20 md:py-24">
            <Parallax amount={36} className={i % 2 ? "md:order-2" : ""}>
              <Link href={`/destinations/${d.slug}`} className="group block">
                <Unveil className="lift aspect-[5/4]" from={i % 2 ? "left" : "bottom"}><LivingPhoto src={d.photo} alt={`${d.name}: ${d.places}`} motion={d.motion} className="h-full w-full transition-transform duration-[1800ms] group-hover:scale-105" /></Unveil>
              </Link>
            </Parallax>
            <div>
              <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">{d.name}</h2>
              <p className="mt-3 text-brass-deep">{d.places}</p>
              <p className="mt-5 max-w-md text-xl text-olive">{d.line}</p>
              <Link href={`/stays?place=${encodeURIComponent(d.name)}`} className="btn btn-brass mt-9">See {residences(count)}</Link>
              <Link href={`/destinations/${d.slug}`} className="link ml-6 text-[0.95rem]">About {d.name}</Link>
            </div>
          </section>
        );
      })}
      <div className="mt-16"><ComingSoon places={COMING_SOON} /></div>
    </>
  );
}
