"use client";

import { AnimatePresence, motion } from "motion/react";
import { LivingPhoto } from "./LivingPhoto";
import { useCallback, useEffect, useState } from "react";

/** A lead photograph with four beside it; any of them opens the full-screen viewer. */
export function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [at, setAt] = useState<number | null>(null);
  const step = useCallback((d: number) => setAt((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);
  useEffect(() => {
    if (at === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [at, step]);
  const small = (u: string) => u.replace("/w_1200,", "/w_800,");
  return (
    <>
      <div className="grid gap-2 md:grid-cols-[2fr_1fr_1fr] md:grid-rows-2">
        <button type="button" onClick={() => setAt(0)} className="group overflow-hidden md:row-span-2" aria-label={`Open photographs of ${name}`}>
          <LivingPhoto src={photos[0]} alt={`${name}, main photograph`} eager className="aspect-[4/3] h-full w-full transition-transform duration-[1600ms] group-hover:scale-105" />
        </button>
        {photos.slice(1, 5).map((p, i) => (
          <button key={p} type="button" onClick={() => setAt(i + 1)} className="group relative hidden overflow-hidden md:block" aria-label={`Open photograph ${i + 2} of ${name}`}>
            <LivingPhoto src={small(p)} alt={`${name}, photograph ${i + 2}`} className="aspect-[4/3] h-full w-full transition-transform duration-[1600ms] group-hover:scale-105" />
            {i === 3 && photos.length > 5 && <span className="absolute inset-0 flex items-center justify-center bg-night/55 text-ivory">All {photos.length} photographs</span>}
          </button>
        ))}
      </div>
      {photos.length > 1 && <button type="button" onClick={() => setAt(0)} className="link mt-4 text-[0.95rem] md:hidden">All {photos.length} photographs</button>}
      <AnimatePresence>
        {at !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label={`Photographs of ${name}`} className="fixed inset-0 z-[70] flex flex-col bg-night/97 text-ivory"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            <div className="flex items-center justify-between px-6 py-4">
              <p className="text-[0.95rem] text-mist">{at + 1} of {photos.length}</p>
              <button type="button" autoFocus onClick={() => setAt(null)} className="btn btn-glass">Close</button>
            </div>
            <div className="relative flex-1">
              <AnimatePresence mode="wait">
                <motion.img key={photos[at]} src={photos[at]} alt={`${name}, photograph ${at + 1}`} className="absolute inset-0 h-full w-full object-contain"
                  initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="absolute left-0 top-0 h-full w-1/4 text-left text-4xl opacity-60 hover:opacity-100"><span className="pl-6">‹</span></button>
              <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="absolute right-0 top-0 h-full w-1/4 text-right text-4xl opacity-60 hover:opacity-100"><span className="pr-6">›</span></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
