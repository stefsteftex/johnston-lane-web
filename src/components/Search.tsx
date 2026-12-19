"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { TAG_LIST, type Home } from "@/data/homes";
import { HomeCard } from "./HomeCard";
import type { Bounds } from "./MapView";
import { SearchBar } from "./SearchBar";

// The map library loads only when the map is actually shown.
const MapView = dynamic(() => import("./MapView"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-stone" /> });

type Props = { homes: Home[]; places: string[]; initial: { place?: string; checkIn?: string; checkOut?: string; guests?: string }; live: boolean; datesApplied: boolean };

export function Search({ homes, places, initial, live, datesApplied }: Props) {
  const [tags, setTags] = useState<string[]>([]);
  const [beds, setBeds] = useState(0);
  const [hovered, setHovered] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [follow, setFollow] = useState(false);
  const [bounds, setBounds] = useState<Bounds | null>(null);
  const [shown, setShown] = useState(24);

  const filtered = useMemo(() => homes.filter((h) => h.bedrooms >= beds && tags.every((t) => h.tags.includes(t))), [homes, tags, beds]);
  const list = useMemo(() => !follow || !bounds ? filtered : filtered.filter((h) => h.lat != null && h.lng != null && h.lng >= bounds.west && h.lng <= bounds.east && h.lat >= bounds.south && h.lat <= bounds.north), [filtered, follow, bounds]);
  const query = initial.checkIn && initial.checkOut ? `?checkIn=${initial.checkIn}&checkOut=${initial.checkOut}&guests=${initial.guests ?? "2"}` : "";
  const chip = (on: boolean) => `min-h-11 px-4 text-[0.85rem] transition-colors duration-300 ${on ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`;

  return (
    <div className="pt-24">
      <div className="wrap py-8">
        <SearchBar places={places} initial={initial} tone="plain" />
        <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filters">
          {TAG_LIST.map((t) => <button key={t} type="button" aria-pressed={tags.includes(t)} className={chip(tags.includes(t))} onClick={() => { setTags((v) => v.includes(t) ? v.filter((x) => x !== t) : [...v, t]); setShown(24); }}>{t}</button>)}
          <label className="ml-auto flex items-center gap-3 text-[0.9rem]">Bedrooms
            <select value={beds} onChange={(e) => { setBeds(Number(e.target.value)); setShown(24); }} className="min-h-11 bg-transparent px-2 ring-1 ring-ink/20">
              {[0, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n ? `${n}+` : "Any"}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-5 text-[0.95rem] text-olive" aria-live="polite">
          {list.length} {list.length === 1 ? "residence" : "residences"}{initial.place ? ` in ${initial.place}` : ""}{datesApplied ? " free for your dates" : ""}.
          {!live && " Live prices and availability appear once Guesty is connected."}
          {live && initial.checkIn && !datesApplied && " We could not check availability just now, so every residence is shown."}
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[55%_45%]">
        <div className={`wrap pb-24 lg:mx-0 lg:w-auto lg:pl-[max(1.25rem,calc((100vw-84rem)/2))] lg:pr-8 ${showMap ? "hidden lg:block" : ""}`}>
          {list.length === 0 ? (
            <div className="border-t border-brass/40 py-16">
              <p className="display text-4xl">Nothing matches yet.</p>
              <p className="mt-3 text-olive">Remove a filter, widen the dates, or move the map to another area.</p>
            </div>
          ) : (
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {list.slice(0, shown).map((h) => (
                  <motion.li key={h.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.45 }}>
                    <HomeCard home={h} query={query} active={hovered === h.slug} onHover={setHovered} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
          {shown < list.length && <button type="button" className="btn btn-line mt-16" onClick={() => setShown((n) => n + 24)}>Show more residences</button>}
        </div>
        <div className={`${showMap ? "block" : "hidden"} h-[calc(100svh-6rem)] lg:sticky lg:top-24 lg:block`}>
          <div className="relative h-full">
            {/* On phones the map loads only after the guest asks for it. */}
            <div className="hidden h-full lg:block"><MapView homes={filtered} hovered={hovered} query={query} onBounds={setBounds} /></div>
            {showMap && <div className="h-full lg:hidden"><MapView homes={filtered} hovered={hovered} query={query} onBounds={setBounds} /></div>}
            <label className="absolute left-4 top-4 flex min-h-11 cursor-pointer items-center gap-3 bg-ivory/95 px-4 text-[0.85rem] shadow-lg">
              <input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} className="h-4 w-4 accent-[#9c7a45]" />Search as I move the map
            </label>
          </div>
        </div>
      </div>
      <button type="button" onClick={() => setShowMap((v) => !v)} className="btn btn-ink fixed bottom-6 left-1/2 z-40 -translate-x-1/2 shadow-2xl lg:hidden">{showMap ? "Show list" : "Show map"}</button>
    </div>
  );
}
