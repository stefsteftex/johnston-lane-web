import Link from "next/link";
import { LivingPhoto } from "./LivingPhoto";
import type { ComingSoon as Place } from "@/data/site";
import { Rise, Unveil } from "./motion";

/** Places opening next: three tall photographs, each with an engraved "Coming soon" plate. */
export function ComingSoon({ places }: { places: Place[] }) {
  return (
    <section className="bg-night py-28 text-ivory md:py-36" aria-labelledby="coming-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Rise lines={["Opening next."]} className="display text-[clamp(2.6rem,6vw,5.5rem)]" />
          <p id="coming-h" className="max-w-sm text-mist">Austin, Blue Ridge and Nashville are coming soon to Johnston Lane.</p>
        </div>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {places.map((p, i) => (
            <li key={p.slug} className={i === 1 ? "md:mt-16" : ""}>
              <Link href={`/destinations/${p.slug}`} className="group block">
                <Unveil className="lift relative aspect-[3/4]">
                  <LivingPhoto src={p.photo} alt={`${p.name}, ${p.region}`} motion={p.motion} className="h-full w-full scale-105 transition-transform duration-[2600ms] ease-out group-hover:scale-[1.18]" />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_18_16/0.15),rgb(18_18_16/0.05)_45%,rgb(18_18_16/0.85))]" />
                  <span className="plaque absolute left-5 top-5">Coming soon</span>
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <span className="display block text-[clamp(2.4rem,4vw,3.6rem)]">{p.name}</span>
                    <span className="text-mist">{p.region}</span>
                  </span>
                </Unveil>
              </Link>
              <p className="mt-3 text-xs text-mist/70">Photograph by <a className="underline" href={`${p.credit.url}?utm_source=johnston_lane&utm_medium=referral`} target="_blank" rel="noopener noreferrer">{p.credit.name}</a> on Unsplash</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
