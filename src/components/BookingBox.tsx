"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PHONES } from "@/data/site";
import { fmt } from "@/lib/format";
import { DateRange, nightsBetween, Stepper } from "./DateRange";
import type { QuoteSummary } from "@/lib/guesty/policy";

/** Sticky box on a residence page. Asks Guesty for a live price each time the dates change. */
export function BookingBox({ listingId, slug, name, maxGuests, live, initial }: { listingId: string | null; slug: string; name: string; maxGuests: number; live: boolean; initial: { checkIn?: string; checkOut?: string; guests?: string } }) {
  const [checkIn, setCheckIn] = useState(initial.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initial.checkOut ?? "");
  const [guests, setGuests] = useState(Number(initial.guests) || 2);
  const [result, setResult] = useState<{ key: string; quote?: QuoteSummary; error?: string }>({ key: "" });
  const run = useRef(0);
  const ready = Boolean(live && listingId && checkIn && checkOut && checkOut > checkIn);
  const key = `${checkIn}|${checkOut}|${guests}`;

  useEffect(() => {
    if (!ready) return;
    const id = ++run.current;
    // A short pause so typing a date does not send a request per keystroke.
    const t = setTimeout(async () => {
      let next: { key: string; quote?: QuoteSummary; error?: string };
      try {
        const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ listingId, checkIn, checkOut, guests }) });
        const body = await res.json();
        next = res.ok ? { key, quote: body.quote } : { key, error: body.error ?? "We could not get a price." };
      } catch { next = { key, error: "We could not reach the booking service. Please try again." }; }
      if (id === run.current) setResult(next);
    }, 450);
    return () => clearTimeout(t);
  }, [ready, listingId, checkIn, checkOut, guests, key]);

  // A price is shown only for the dates it was quoted for.
  const current = ready && result.key === key;
  const quote = current ? result.quote ?? null : null;
  const error = current ? result.error ?? "" : "";
  const busy = ready && !current;
  const nights = ready ? nightsBetween(checkIn, checkOut) : 0;
  return (
    <aside id="book" aria-label={`Book ${name}`} className="lift scroll-mt-44 bg-white/75 p-7 ring-1 ring-brass/40 backdrop-blur lg:sticky lg:top-44">
      <h2 className="display text-3xl">Check your dates</h2>
      <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
        <div className="py-4"><DateRange checkIn={checkIn} checkOut={checkOut} onChange={(a, b) => { setCheckIn(a); setCheckOut(b); }} align="right" labelClass="smallcaps block text-olive" valueClass="mt-1 text-[1.05rem]" /></div>
        <div className="py-4"><Stepper label="Guests" value={guests} onChange={setGuests} max={maxGuests || 40} labelClass="smallcaps block text-olive" valueClass="text-[1.05rem]" /></div>
      </div>
      <div className="mt-6 min-h-[7rem]" aria-live="polite">
        {!live && <p className="text-[0.95rem] text-olive">Live prices appear here once Guesty is connected. Until then, call Reservations at <a className="link" href={`tel:${PHONES.reservations.tel}`}>{PHONES.reservations.display}</a>.</p>}
        {live && !ready && <p className="text-[0.95rem] text-olive">Choose arrival and departure to see the full price, with every fee and tax.</p>}
        {busy && <p className="text-[0.95rem] text-olive">Checking the price with Guesty.</p>}
        {error && <p role="alert" className="text-[0.95rem] text-[#8a2f1d]">{error}</p>}
        <AnimatePresence>
          {quote && !busy && (
            <motion.dl initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5 }} className="overflow-hidden text-[0.95rem]">
              <Row label={`${nights} ${nights === 1 ? "night" : "nights"}`} value={fmt(quote.nightly, quote.currency)} />
              {quote.cleaning > 0 && <Row label="Cleaning" value={fmt(quote.cleaning, quote.currency)} />}
              {quote.other > 0 && <Row label="Fees" value={fmt(quote.other, quote.currency)} />}
              {quote.taxes > 0 && <Row label="Taxes" value={fmt(quote.taxes, quote.currency)} />}
              <div className="mt-3 flex items-baseline justify-between border-t border-brass/50 pt-3"><dt>Total</dt><dd className="display text-4xl">{fmt(quote.total, quote.currency)}</dd></div>
            </motion.dl>
          )}
        </AnimatePresence>
      </div>
      {quote && !busy
        ? <Link href={`/checkout?slug=${slug}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`} className="btn btn-brass mt-6 w-full">Book these dates</Link>
        : <button type="button" disabled className="btn mt-6 w-full">Book these dates</button>}
      <p className="mt-4 text-sm text-olive">Booking is confirmed straight away. The lead guest must be 25 or older.</p>
    </aside>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between py-1.5"><dt className="text-olive">{label}</dt><dd>{value}</dd></div>;
}
