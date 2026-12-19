"use client";

import Link from "next/link";
import { LivingPhoto } from "./LivingPhoto";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { Chapter } from "@/data/story";
import { Parallax, Unveil } from "./motion";

/** Eight chapters down a brass line that fills as the reader moves through them. */
// Each chapter sits on its own band of colour, so the story reads as a sequence of rooms rather than one long sheet.
const BANDS = [
  { bg: "", dark: false }, { bg: "bg-stone/70", dark: false }, { bg: "bg-olive text-ivory", dark: true }, { bg: "bg-[#ece3d2]", dark: false },
  { bg: "", dark: false }, { bg: "bg-ink text-ivory", dark: true }, { bg: "bg-stone/70", dark: false }, { bg: "bg-[#3d4a4f] text-ivory", dark: true },
];

export function Story({ chapters, photos }: { chapters: Chapter[]; photos: Record<string, string | undefined> }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <ol ref={ref} className="relative overflow-hidden" aria-label="Our story, in eight chapters">
      <div aria-hidden="true" className="absolute bottom-0 left-3 top-0 w-px bg-ink/10 md:left-1/2">
        <motion.div className="sheen h-full w-px origin-top" style={{ scaleY: reduce ? 1 : fill }} />
      </div>
      {chapters.map((c, i) => {
        const flip = i % 2 === 1;
        const photo = c.photoSlug ? photos[c.photoSlug] : undefined;
        const band = BANDS[i % BANDS.length]!;
        return (
          <li key={c.title} className={`relative ${band.bg}`}>
          <div className="wrap relative grid gap-8 py-16 pl-12 md:grid-cols-2 md:gap-24 md:py-28 md:pl-7">
            <span aria-hidden="true" className="absolute left-3 top-[4.6rem] h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-brass md:left-1/2 md:top-[8rem]" />
            <motion.div className={flip ? "md:order-2" : "md:text-right"}
              initial={reduce ? false : { opacity: 0, x: flip ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-20% 0px" }} transition={{ duration: 1, ease: [0.22, 0.8, 0.2, 1] }}>
              <p className={`display text-7xl md:text-8xl ${band.dark ? "text-brass-light/70" : "text-brass/45"}`}>{i + 1}</p>
              <h3 className="display -mt-3 text-[clamp(2.2rem,4vw,3.6rem)]">{c.title}</h3>
              <div className={`mt-5 max-w-[46ch] space-y-4 ${band.dark ? "text-mist" : "text-olive"} ${flip ? "" : "md:ml-auto"}`}>{c.text.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}</div>
            </motion.div>
            <div className={flip ? "md:order-1" : ""}>
              {photo && c.photoSlug && (
                <Parallax amount={30}>
                  <Link href={`/stays/${c.photoSlug}`} className="group block">
                    <Unveil className="lift aspect-[4/3]" from="left"><LivingPhoto src={photo} alt={c.photoAlt ?? c.title} className="h-full w-full transition-transform duration-[1600ms] group-hover:scale-105" /></Unveil>
                    <span className="link mt-4 inline-block text-[0.95rem]">Stay here</span>
                  </Link>
                </Parallax>
              )}
              {!photo && (
                <Unveil className={`lift flex aspect-[4/3] items-end p-8 ${band.dark ? "bg-[linear-gradient(140deg,#f3e2b4,#b9954f_55%,#8a6a34)] text-ink" : "bg-[linear-gradient(140deg,#2a2924,#121210)] text-ivory"}`} from="left">
                  <p className={`display text-[clamp(2.4rem,4.6vw,4.2rem)] leading-none ${band.dark ? "" : "sheen-text"}`}>{c.title}</p>
                </Unveil>
              )}
            </div>
          </div>
          </li>
        );
      })}
    </ol>
  );
}
