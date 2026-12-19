"use client";

import Link from "next/link";
import { LivingPhoto } from "./LivingPhoto";
import type { Home } from "@/data/homes";
import { money, specs } from "@/lib/format";
import { Tilt } from "./motion";


export function HomeCard({ home, query = "", active = false, onHover, large = false, wide = false }: { home: Home; query?: string; active?: boolean; onHover?: (slug: string | null) => void; large?: boolean; wide?: boolean }) {
  return (
    <Link href={`/stays/${home.slug}${query}`} className="group block" onMouseEnter={() => onHover?.(home.slug)} onMouseLeave={() => onHover?.(null)} onFocus={() => onHover?.(home.slug)} onBlur={() => onHover?.(null)}>
      <Tilt className={`lift overflow-hidden bg-stone transition-shadow duration-500 ${active ? "ring-2 ring-brass" : ""}`}>
        <div className={large ? "aspect-[4/5]" : wide ? "aspect-[16/10]" : "aspect-[4/3]"}>
          <LivingPhoto src={home.photos[0]?.replace("/w_1200,", large ? "/w_1200," : "/w_800,")} alt={`${home.name}, ${home.place}`} className="h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] group-hover:scale-[1.07]" />
        </div>
        {home.tags[0] && <span className="smallcaps absolute left-4 top-4 bg-night/70 px-3 py-1.5 text-ivory backdrop-blur">{home.tags[0]}</span>}
      </Tilt>
      <div className="flex items-baseline justify-between gap-4 pt-5">
        <h3 className={`display ${large ? "text-5xl" : wide ? "text-4xl" : "text-[1.75rem]"}`}><span className="link">{home.name}</span></h3>
        {home.from != null && <p className="shrink-0 text-[0.95rem]">from {money(home.from)}</p>}
      </div>
      <p className="mt-1 text-[0.95rem] text-olive">{home.place}</p>
      <p className="mt-1 text-[0.95rem] text-olive">{specs(home)}</p>
    </Link>
  );
}
