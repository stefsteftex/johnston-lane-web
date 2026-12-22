"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LivingPhoto } from "./LivingPhoto";
import { Rise } from "./motion";
import { SearchBar } from "./SearchBar";

type Slide = { src: string; name: string; place: string };

/** Full-height opening: residence photographs that drift and dissolve into one another behind the search. */
export function Hero({ slides, places }: { slides: Slide[]; places: string[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [reduce, slides.length]);
  const slide = slides[i];
  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[34rem] flex-col justify-end overflow-hidden bg-night text-ivory">
      <motion.div aria-hidden="true" className="absolute inset-0" style={reduce ? undefined : { y }}>
        <AnimatePresence>
          {slide && (
            <motion.div key={slide.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 2.2, ease: "easeInOut" }}>
              <div className="breathe h-full w-full"><LivingPhoto src={slide.src} alt={`${slide.name}, ${slide.place}`} eager motion={{ surge: true }} className="h-full w-full" /></div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_18_16/0.55)_0%,rgb(18_18_16/0.1)_32%,rgb(18_18_16/0.35)_62%,rgb(18_18_16/0.92)_100%)]" />
      </motion.div>
      <motion.div className="wrap relative pb-3 pt-28 md:pb-5" style={reduce ? undefined : { opacity: fade }}>
        <Rise as="h1" lines={["Life slows down", "on Johnston Lane."]} className="display text-[clamp(2.5rem,min(7.4vw,10.5svh),7.25rem)]" delay={0.2} />
        <motion.p className="mt-[2.2svh] max-w-xl text-[clamp(1rem,2.3svh,1.25rem)] text-mist" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }}>
          Your portal for Private Residential Rentals on the Gulf Coast, in the Smoky Mountains and Broken Bow.
        </motion.p>
        <motion.div className="mt-[4.5svh]" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.9 }}>
          <SearchBar places={places} />
        </motion.div>
        {slide && slides.length > 1 && (
          <div className="mt-3 flex items-center justify-between gap-6 text-sm text-mist">
            <p aria-live="polite">{slide.name}, {slide.place}</p>
            <div className="flex gap-2" role="group" aria-label="Choose photograph">
              {slides.map((s, k) => (
                <button key={s.src} type="button" aria-label={`Show ${s.name}`} aria-pressed={k === i} onClick={() => setI(k)} className="flex h-11 items-center">
                  <span className={`block h-px transition-all duration-700 ${k === i ? "w-14 bg-brass-light" : "w-7 bg-ivory/40"}`} />
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
