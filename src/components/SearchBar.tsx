"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DateRange, shortDate, Stepper } from "./DateRange";

/**
 * Where, when and how many. Sends the guest to the residences page with the choices applied.
 * With `collapsible`, phones see one "Find a stay" bar that opens the full form, so the opening photograph
 * and headline keep the first screen.
 */
export function SearchBar({ places, initial = {}, tone = "glass", collapsible = false }: { places: string[]; initial?: { place?: string; checkIn?: string; checkOut?: string; guests?: string }; tone?: "glass" | "plain"; collapsible?: boolean }) {
  const router = useRouter();
  const [place, setPlace] = useState(initial.place ?? "");
  const [checkIn, setCheckIn] = useState(initial.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initial.checkOut ?? "");
  const [guests, setGuests] = useState(Number(initial.guests) || 2);
  const [open, setOpen] = useState(!collapsible);
  const glass = tone === "glass";
  const label = `smallcaps block ${glass ? "text-mist" : "text-olive"}`;
  const value = `mt-1 text-[1.05rem] ${glass ? "text-ivory" : "text-ink"}`;
  const cell = `px-5 py-4 transition-colors focus-within:bg-white/5 ${glass ? "border-ivory/15" : "border-ink/10"}`;
  const shell = glass ? "bg-night/60 text-ivory shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] ring-1 ring-ivory/20 backdrop-blur-xl" : "bg-white/60 ring-1 ring-brass/40";

  const summary = [place || "Any destination", checkIn && checkOut ? `${shortDate(checkIn)} – ${shortDate(checkOut)}` : "Any dates", `${guests} guests`].join(" · ");

  return (
    <>
      {collapsible && !open && (
        <button type="button" onClick={() => setOpen(true)} className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:hidden ${shell}`} aria-expanded={false}>
          <span><span className={label}>Find a stay</span><span className="mt-1 block text-[0.95rem] text-mist">{summary}</span></span>
          <span aria-hidden="true" className="btn btn-brass min-h-11 px-5">Search</span>
        </button>
      )}
      <form role="search" aria-label="Find a residence"
        onSubmit={(e) => {
          e.preventDefault();
          const q = new URLSearchParams();
          if (place) q.set("place", place);
          if (checkIn && checkOut && checkOut > checkIn) { q.set("checkIn", checkIn); q.set("checkOut", checkOut); }
          q.set("guests", String(guests));
          router.push(`/stays?${q}`);
        }}
        className={`${open ? "flex" : "hidden md:flex"} flex-col md:flex-row md:items-stretch ${shell}`}>
        <label className={`${cell} relative md:flex-1 md:border-r`}>
          <span className={label}>Where</span>
          <select value={place} onChange={(e) => setPlace(e.target.value)} style={{ colorScheme: glass ? "dark" : "light" }} className={`${value} w-full appearance-none bg-transparent pr-6 outline-none`}>
            <option value="" className="text-ink">Any destination</option>
            {places.map((p) => <option key={p} value={p} className="text-ink">{p}</option>)}
          </select>
          <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute bottom-6 right-5 h-2 w-3 opacity-70"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
        </label>
        <div className={`${cell} border-t md:flex-[1.4] md:border-t-0 md:border-r`}>
          <DateRange checkIn={checkIn} checkOut={checkOut} onChange={(a, b) => { setCheckIn(a); setCheckOut(b); }} tone={tone} labelClass={label} valueClass={value} />
        </div>
        <div className={`${cell} border-t md:border-t-0`}>
          <Stepper label="Guests" value={guests} onChange={setGuests} max={60} labelClass={label} valueClass={value.replace("mt-1 ", "")} />
        </div>
        <button type="submit" className="btn btn-brass min-h-[4.25rem] md:px-10">Search</button>
      </form>
    </>
  );
}
