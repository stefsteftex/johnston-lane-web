"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { LivingPhoto } from "../LivingPhoto";
import { Photo } from "../Photo";
import { Rise } from "../motion";
import { openPhotos } from "./Lightbox";

/** Another residence in the same destination, as the page needs it for moving between houses. */
export type Neighbor = { slug: string; name: string; town: string; specs: string; photo: string | null; tags: string[] };
type Basics = { name: string; place: string; town: string; destination: string; specs: string; tags: string[]; photos: string[] };

const thumb = (u: string | null, w = 400) => (u ? u.replace(/\/w_\d+,/, `/w_${w},`) : null);

/** The opening of a residence page: the house full-bleed, its name, and the way to the next house. */
export function StayHero({ home, prev, next, query, position }: { home: Basics; prev: Neighbor | null; next: Neighbor | null; query: string; position: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section ref={ref} id="top" className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden bg-night text-ivory md:min-h-[92svh]">
      <motion.div aria-hidden="true" className="absolute inset-0" style={reduce ? undefined : { y }}>
        <div className="breathe h-full w-full"><LivingPhoto src={home.photos[0]?.replace(/\/w_\d+,/, "/w_2000,")} alt="" eager motion={{ surge: true }} className="h-full w-full" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_18_16/0.5)_0%,rgb(18_18_16/0.05)_30%,rgb(18_18_16/0.35)_60%,rgb(18_18_16/0.92)_100%)]" />
      </motion.div>
      <div className="wrap relative pb-24 pt-36 md:pb-12">
        <nav aria-label="Breadcrumb" className="text-[0.95rem] text-ivory/80">
          <Link href="/stays" className="hover:text-ivory">Residences</Link><span className="mx-2 opacity-60">/</span>
          <Link href={`/stays?place=${encodeURIComponent(home.destination)}`} className="hover:text-ivory">{home.destination}</Link><span className="mx-2 opacity-60">/</span>
          <Link href={`/stays?place=${encodeURIComponent(home.town)}`} className="hover:text-ivory">{home.town}</Link>
        </nav>
        <div className="mt-4 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Rise as="h1" lines={[home.name]} className="display text-[clamp(3rem,8vw,7.5rem)] [text-shadow:0_2px_30px_rgb(0_0_0/0.45)]" />
            <p className="mt-4 text-lg font-normal text-ivory/90 md:text-xl">{home.place}<span className="mx-3 text-brass-light">·</span>{home.specs}</p>
            {home.tags.length > 0 && <p className="mt-2 text-[0.95rem] text-brass-light">{home.tags.join("  ·  ")}</p>}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#book" className="btn btn-brass">Check dates</a>
              {home.photos.length > 1 && <button type="button" onClick={() => openPhotos(0)} className="btn btn-glass">View all {home.photos.length} photos</button>}
            </div>
          </div>
          {(prev || next) && (
            <div className="hidden gap-3 lg:flex" aria-label="Other residences">
              {prev && <NeighborCard n={prev} dir="prev" query={query} />}
              {next && <NeighborCard n={next} dir="next" query={query} />}
            </div>
          )}
        </div>
        <p className="mt-6 hidden text-sm text-ivory/60 lg:block">{position}. Use the ← and → keys to move between houses.</p>
      </div>
    </section>
  );
}

function NeighborCard({ n, dir, query }: { n: Neighbor; dir: "prev" | "next"; query: string }) {
  return (
    <Link href={`/stays/${n.slug}${query}`} className="group flex w-60 items-center gap-4 bg-night/45 p-3 ring-1 ring-ivory/20 backdrop-blur-md transition-colors hover:bg-night/70" aria-label={`${dir === "prev" ? "Previous" : "Next"} residence: ${n.name}`}>
      <span className="h-16 w-20 shrink-0 overflow-hidden bg-ink">
        <Photo src={thumb(n.photo, 300)} alt="" className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.8rem] text-ivory/70">{dir === "prev" ? "← Previous" : "Next →"}</span>
        <span className="display block truncate text-xl">{n.name}</span>
      </span>
    </Link>
  );
}

/**
 * Moving between houses without scrolling back: a slim bar that appears once the opening photograph has passed
 * (at the bottom on phones, within reach of a thumb), previous and next, the arrow keys, and a panel listing every
 * residence in the destination.
 */
export function StayBar({ home, prev, next, query, neighbors, current }: { home: Basics; prev: Neighbor | null; next: Neighbor | null; query: string; neighbors: Neighbor[]; current: string }) {
  const router = useRouter();
  const [shown, setShown] = useState(false);
  const [drawer, setDrawer] = useState(false);

  // Room under the footer for the bar that sits along the bottom on phones.
  useEffect(() => {
    document.documentElement.classList.add("has-staybar");
    return () => document.documentElement.classList.remove("has-staybar");
  }, []);

  useEffect(() => {
    const top = document.getElementById("top");
    if (!top) return;
    const io = new IntersectionObserver(([e]) => setShown(!e?.isIntersecting), { rootMargin: "-120px 0px 0px 0px" });
    io.observe(top);
    return () => io.disconnect();
  }, []);

  // ← and → move between houses, unless someone is typing, a dialog is open or a modifier key is held.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || drawer) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      if (e.key === "ArrowRight" && next) router.push(`/stays/${next.slug}${query}`);
      if (e.key === "ArrowLeft" && prev) router.push(`/stays/${prev.slug}${query}`);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [prev, next, query, router, drawer]);

  const arrow = "flex h-11 w-11 shrink-0 items-center justify-center ring-1 ring-ink/15 transition-colors hover:ring-brass disabled:opacity-30";
  return (
    <>
      {/* Larger screens: under the site header. */}
      <div className={`fixed inset-x-0 top-24 z-40 hidden border-b border-brass/30 bg-ivory/92 backdrop-blur-md transition-[transform,opacity] duration-500 md:block ${shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`} aria-hidden={!shown}>
        <div className="wrap flex h-16 items-center gap-6">
          <div className="min-w-0 flex-1">
            <p className="display truncate text-2xl leading-tight">{home.name}</p>
            <p className="truncate text-[0.85rem] text-olive">{home.place} · {home.specs}</p>
          </div>
          <nav aria-label="On this page" className="hidden items-center gap-6 text-[0.9rem] xl:flex">
            <a href="#stay" className="link">The stay</a><a href="#photos" className="link">Photos</a><a href="#house" className="link">The house</a><a href="#where" className="link">Location</a>
          </nav>
          <div className="flex items-center gap-2">
            {prev ? <Link href={`/stays/${prev.slug}${query}`} className={arrow} aria-label={`Previous residence: ${prev.name}`} title={prev.name}>←</Link> : <span className={`${arrow} opacity-30`} aria-hidden="true">←</span>}
            <button type="button" onClick={() => setDrawer(true)} className="min-h-11 px-4 text-[0.9rem] ring-1 ring-ink/15 hover:ring-brass">All in {home.destination}</button>
            {next ? <Link href={`/stays/${next.slug}${query}`} className={arrow} aria-label={`Next residence: ${next.name}`} title={next.name}>→</Link> : <span className={`${arrow} opacity-30`} aria-hidden="true">→</span>}
          </div>
          <a href="#book" className="btn btn-brass min-h-11">Check dates</a>
        </div>
      </div>

      {/* Phones: a bar along the bottom, always within reach. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brass/30 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        <div className="flex h-16 items-center gap-2 px-3">
          {prev ? <Link href={`/stays/${prev.slug}${query}`} className={arrow} aria-label={`Previous residence: ${prev.name}`}>←</Link> : <span className={`${arrow} opacity-30`} aria-hidden="true">←</span>}
          <button type="button" onClick={() => setDrawer(true)} className="min-h-11 min-w-0 flex-1 truncate px-2 text-[0.9rem] ring-1 ring-ink/15">Browse {home.town}</button>
          {next ? <Link href={`/stays/${next.slug}${query}`} className={arrow} aria-label={`Next residence: ${next.name}`}>→</Link> : <span className={`${arrow} opacity-30`} aria-hidden="true">→</span>}
          <a href="#book" className="btn btn-brass min-h-11 px-4">Dates</a>
        </div>
      </div>

      <Browse open={drawer} onClose={() => setDrawer(false)} neighbors={neighbors} current={current} town={home.town} destination={home.destination} query={query} />
    </>
  );
}

/** Every residence in the destination, filterable by town and name, one tap from any house. */
function Browse({ open, onClose, neighbors, current, town, destination, query }: { open: boolean; onClose: () => void; neighbors: Neighbor[]; current: string; town: string; destination: string; query: string }) {
  const towns = useMemo(() => [...new Set(neighbors.map((n) => n.town))], [neighbors]);
  const [where, setWhere] = useState(towns.length > 1 ? town : "");
  const [text, setText] = useState("");
  const list = neighbors.filter((n) => (!where || n.town === where) && (!text || n.name.toLowerCase().includes(text.toLowerCase())));
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    // Bring the current house into view in the list.
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView({ block: "center" }));
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [open, onClose]);

  const chip = (on: boolean) => `min-h-10 px-3 text-[0.85rem] transition-colors ${on ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`;
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[75]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          <button type="button" aria-label="Close" className="absolute inset-0 bg-night/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={`Residences in ${destination}`}
            className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-ivory shadow-[0_0_80px_rgb(18_18_16/0.4)]"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease: [0.22, 0.8, 0.2, 1] }}>
            <div className="border-b border-brass/30 p-6">
              <div className="flex items-center justify-between">
                <p className="display text-3xl">{destination}</p>
                <button type="button" autoFocus onClick={onClose} className="btn btn-line min-h-10 px-4">Close</button>
              </div>
              <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Find a house by name" aria-label="Find a house by name" className="field mt-5" />
              {towns.length > 1 && (
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Town">
                  <button type="button" aria-pressed={!where} className={chip(!where)} onClick={() => setWhere("")}>All</button>
                  {towns.map((t) => <button key={t} type="button" aria-pressed={where === t} className={chip(where === t)} onClick={() => setWhere(t)}>{t}</button>)}
                </div>
              )}
              <p className="mt-4 text-[0.9rem] text-olive" aria-live="polite">{list.length} {list.length === 1 ? "residence" : "residences"}</p>
            </div>
            <ul className="flex-1 overflow-y-auto p-3">
              {list.map((n) => (
                <li key={n.slug}>
                  <Link href={`/stays/${n.slug}${query}`} onClick={onClose} aria-current={n.slug === current ? "page" : undefined}
                    className={`flex items-center gap-4 p-3 transition-colors ${n.slug === current ? "bg-stone" : "hover:bg-stone/60"}`}>
                    <span className="h-16 w-24 shrink-0 overflow-hidden bg-stone">
                      <Photo src={thumb(n.photo, 300)} alt="" className="h-full w-full" />
                    </span>
                    <span className="min-w-0">
                      <span className="display block truncate text-2xl leading-tight">{n.name}</span>
                      <span className="block truncate text-[0.85rem] text-olive">{n.town} · {n.specs}</span>
                    </span>
                  </Link>
                </li>
              ))}
              {list.length === 0 && <li className="p-6 text-olive">No house by that name here.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
