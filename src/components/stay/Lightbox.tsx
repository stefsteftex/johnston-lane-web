"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "../Photo";

const EVENT = "jl:photos";
/** Open the photograph viewer at a given picture, from anywhere on the page. */
export const openPhotos = (at = 0) => window.dispatchEvent(new CustomEvent(EVENT, { detail: at }));

/** Full-screen photographs: arrows, swipe, Escape, and a strip of every picture along the bottom. */
export function Lightbox({ photos, name }: { photos: string[]; name: string }) {
  const [at, setAt] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const step = useCallback((d: number) => setAt((v) => (v === null ? v : (v + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const open = (e: Event) => { back.current = document.activeElement as HTMLElement | null; setAt(Math.max(0, Math.min(photos.length - 1, (e as CustomEvent<number>).detail ?? 0))); };
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, [photos.length]);

  useEffect(() => {
    if (at === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setAt(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); back.current?.focus?.(); };
  }, [at, step]);

  useEffect(() => { strip.current?.querySelector<HTMLElement>(`[data-i="${at}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); }, [at]);

  const big = (u: string) => u.replace(/\/w_\d+,/, "/w_2000,");
  const thumb = (u: string) => u.replace(/\/w_\d+,/, "/w_300,");
  return (
    <AnimatePresence>
      {at !== null && photos[at] && (
        <motion.div role="dialog" aria-modal="true" aria-label={`Photographs of ${name}`} className="fixed inset-0 z-[80] flex flex-col bg-night text-ivory"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="text-[0.95rem]"><span className="display mr-3 text-2xl">{name}</span><span className="text-mist">{at + 1} of {photos.length}</span></p>
            <button type="button" autoFocus onClick={() => setAt(null)} className="btn btn-glass min-h-11">Close</button>
          </div>
          <div className="relative flex-1"
            onTouchStart={(e) => { touch.current = e.touches[0]?.clientX ?? null; }}
            onTouchEnd={(e) => { const x = e.changedTouches[0]?.clientX; if (touch.current != null && x != null && Math.abs(x - touch.current) > 40) step(x < touch.current ? 1 : -1); touch.current = null; }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img key={photos[at]} src={big(photos[at]!)} alt={`${name}, photograph ${at + 1}`} className="absolute inset-0 h-full w-full object-contain"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
            </AnimatePresence>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="absolute left-3 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center bg-night/50 text-3xl ring-1 ring-ivory/25 backdrop-blur hover:bg-night/80 md:left-6">‹</button>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="absolute right-3 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center bg-night/50 text-3xl ring-1 ring-ivory/25 backdrop-blur hover:bg-night/80 md:right-6">›</button>
          </div>
          <div ref={strip} className="rail flex gap-2 overflow-x-auto px-5 py-4 md:px-8" role="group" aria-label="All photographs">
            {photos.map((p, i) => (
              <button key={p} data-i={i} type="button" onClick={() => setAt(i)} aria-label={`Photograph ${i + 1}`} aria-current={i === at}
                className={`h-16 w-24 shrink-0 overflow-hidden transition-opacity ${i === at ? "opacity-100 ring-2 ring-brass-light" : "opacity-50 hover:opacity-90"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(p)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A photograph tile that opens the viewer at its own place. */
export function PhotoTile({ src, index, alt, className = "" }: { src: string; index: number; alt: string; className?: string }) {
  return (
    <button type="button" onClick={() => openPhotos(index)} className={`group relative block overflow-hidden bg-stone ${className}`} aria-label={`Open ${alt}`}>
      <Photo src={src} alt="" className="h-full w-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] group-hover:scale-[1.04]" />
    </button>
  );
}
