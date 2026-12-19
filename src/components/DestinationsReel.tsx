"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MIN_COUNT_SHOWN, type DestinationInfo } from "@/data/site";
import { LivingPhoto } from "./LivingPhoto";

type Item = DestinationInfo & { count: number };

/**
 * On larger screens the page holds still while the three destinations glide past sideways.
 * Phones get the three as a plain stack: a sideways reel there costs a long scroll for little.
 */
export function DestinationsReel({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${((items.length - 1) / items.length) * 100}%`]);
  const bar = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const heading = (
    <div className="wrap flex items-end justify-between gap-6 pb-6 pt-24 md:pt-28">
      <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">Three places to stay.</h2>
      <Link href="/destinations" className="link pb-1 text-[0.95rem]">All destinations</Link>
    </div>
  );
  const stacked = (
    <section className={`bg-night pb-20 text-ivory ${reduce ? "" : "md:hidden"}`} aria-label="Destinations">
      {heading}
      <div className="wrap grid gap-6 md:grid-cols-3">{items.map((d) => <Panel key={d.slug} d={d} stacked />)}</div>
    </section>
  );
  if (reduce) return stacked;
  return (
    <>
      {stacked}
      <section ref={ref} className="relative hidden bg-night text-ivory md:block" style={{ height: `${items.length * 75}vh` }} aria-label="Destinations">
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
          {heading}
          <motion.div className="flex flex-1" style={{ x, width: `${items.length * 100}%` }}>
            {items.map((d) => <div key={d.slug} className="h-full px-5 pb-10" style={{ width: `${100 / items.length}%` }}><Panel d={d} /></div>)}
          </motion.div>
          <div className="wrap pb-8"><div className="h-px bg-ivory/15"><motion.div className="sheen h-px origin-left" style={{ scaleX: bar }} /></div></div>
        </div>
      </section>
    </>
  );
}

function Panel({ d, stacked = false }: { d: Item; stacked?: boolean }) {
  const showCount = d.count >= MIN_COUNT_SHOWN;
  return (
    <Link href={`/destinations/${d.slug}`} className={`group relative block overflow-hidden ${stacked ? "aspect-[4/5]" : "mx-auto h-full w-[min(100%,84rem)]"}`}>
      <div className="absolute inset-0 transition-transform duration-[2000ms] ease-out group-hover:scale-105"><LivingPhoto src={d.photo} alt={`${d.name}: ${d.places}`} motion={d.motion} eager={!stacked} className="h-full w-full" /></div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(18_18_16/0.85))]" />
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 p-7 md:p-12">
        <div>
          <h3 className={`display ${stacked ? "text-5xl" : "text-[clamp(2.6rem,7vw,7rem)]"}`}>{d.name}</h3>
          <p className="mt-2 max-w-md text-lg text-ivory/85">{d.line}</p>
        </div>
        {showCount && <p className="text-right"><span className="display block text-6xl sheen-text">{d.count}</span><span className="text-[0.95rem] text-ivory/80">residences</span></p>}
      </div>
    </Link>
  );
}
