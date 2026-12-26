"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const today = () => new Date().toISOString().slice(0, 10);

/** Where, when and how many. Sends the guest to the residences page with the choices applied. */
export function SearchBar({ places, initial = {}, tone = "glass" }: { places: string[]; initial?: { place?: string; checkIn?: string; checkOut?: string; guests?: string }; tone?: "glass" | "plain" }) {
  const router = useRouter();
  const [place, setPlace] = useState(initial.place ?? "");
  const [checkIn, setCheckIn] = useState(initial.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initial.checkOut ?? "");
  const [guests, setGuests] = useState(initial.guests ?? "2");
  const glass = tone === "glass";
  const label = `smallcaps block ${glass ? "text-mist" : "text-olive"}`;
  const input = `mt-1 w-full bg-transparent text-[1.05rem] outline-none ${glass ? "text-ivory" : "text-ink"}`;
  const scheme = { colorScheme: glass ? "dark" : "light" } as const;
  const cell = `min-w-0 flex-1 px-4 py-3 md:px-5 md:py-4 transition-colors focus-within:bg-white/5 ${glass ? "border-ivory/15" : "border-ink/10"}`;
  return (
    <form role="search" aria-label="Find a residence" action="/stays" method="get"
      onSubmit={(e) => {
        e.preventDefault();
        // Read from the form itself, so choices made before the page finished loading are kept.
        // The form also works as a plain link to /stays if the script has not loaded at all.
        const f = new FormData(e.currentTarget), val = (k: string) => String(f.get(k) ?? "").trim();
        const q = new URLSearchParams();
        if (val("place")) q.set("place", val("place"));
        if (val("checkIn") && val("checkOut") > val("checkIn")) { q.set("checkIn", val("checkIn")); q.set("checkOut", val("checkOut")); }
        if (val("guests")) q.set("guests", val("guests"));
        router.push(`/stays?${q}`);
      }}
      className={`grid grid-cols-2 md:flex md:flex-row md:items-stretch ${glass ? "bg-night/55 text-ivory shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] ring-1 ring-ivory/20 backdrop-blur-xl" : "bg-white/60 ring-1 ring-brass/40"}`}>
      <label className={`${cell} col-span-2 md:border-r`}>
        <span className={label}>Where</span>
        <select name="place" value={place} onChange={(e) => setPlace(e.target.value)} style={scheme} className={`${input} appearance-none`}>
          <option value="" className="text-ink">Any destination</option>
          {places.map((p) => <option key={p} value={p} className="text-ink">{p}</option>)}
        </select>
      </label>
      <label className={`${cell} border-r border-t md:border-t-0`}>
        <span className={label}>Arrive</span>
        <input type="date" name="checkIn" required={Boolean(checkOut)} min={today()} value={checkIn} onChange={(e) => { setCheckIn(e.target.value); if (checkOut && checkOut <= e.target.value) setCheckOut(""); }} style={scheme} className={input} />
      </label>
      <label className={`${cell} border-t md:border-t-0 md:border-r`}>
        <span className={label}>Depart</span>
        <input type="date" name="checkOut" required={Boolean(checkIn)} min={checkIn || today()} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} style={scheme} className={input} />
      </label>
      <label className={`${cell} border-r border-t md:max-w-[9rem] md:border-r-0 md:border-t-0`}>
        <span className={label}>Guests</span>
        <input type="number" name="guests" min={1} max={40} value={guests} onChange={(e) => setGuests(e.target.value)} style={scheme} className={input} />
      </label>
      <button type="submit" className="btn btn-brass min-h-[3.75rem] md:min-h-[4.25rem] md:px-10">Search</button>
    </form>
  );
}
