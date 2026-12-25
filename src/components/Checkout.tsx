"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PHONES } from "@/data/site";
import { loadGuestyPay } from "@/lib/guesty-pay";
import type { QuoteSummary } from "@/lib/guesty/policy";
import { fmt } from "@/lib/format";

type Props = { listingId: string; name: string; place: string; checkIn: string; checkOut: string; guests: number };
const nice = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" });

export function Checkout({ listingId, name, place, checkIn, checkOut, guests }: Props) {
  const [quote, setQuote] = useState<QuoteSummary | null>(null);
  const [error, setError] = useState("");
  const [cardReady, setCardReady] = useState(false);
  const [cardValid, setCardValid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<{ code: string; total: number; currency: string } | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      try {
        const [q, p] = await Promise.all([
          fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ listingId, checkIn, checkOut, guests }) }),
          fetch(`/api/payment-provider?listingId=${listingId}`),
        ]);
        const quoteBody = await q.json(), providerBody = await p.json();
        if (!q.ok) throw new Error(quoteBody.error);
        if (!p.ok) throw new Error(providerBody.error);
        setQuote(quoteBody.quote);
        const sdk = await loadGuestyPay();
        await sdk.render({ containerId: "guesty-card", providerId: providerBody.providerId, paymentMethod: "card", onStatusChange: setCardValid });
        setCardReady(true);
      } catch (e) {
        setError(e instanceof Error && e.message ? e.message : "Checkout is not available right now.");
      }
    })();
    return () => { window.guestyTokenization?.destroy(); };
  }, [listingId, checkIn, checkOut, guests]);

  async function submit(form: HTMLFormElement) {
    if (!quote) return;
    const f = new FormData(form);
    const guest = { firstName: String(f.get("firstName")), lastName: String(f.get("lastName")), email: String(f.get("email")), phone: String(f.get("phone")) };
    setBusy(true); setError("");
    try {
      const sdk = await loadGuestyPay();
      const token = await sdk.submit({ amount: quote.total, currency: quote.currency, listingId, quoteId: quote.id, guest, apiVersion: "v3", method: "verify" });
      if (!token._id) throw new Error("The card could not be verified. Please check the details.");
      const res = await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ quoteId: quote.id, planId: quote.planId, ccToken: token._id, accepted: true, guest, shownTotal: quote.total }) });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      setReceipt(body.receipt);
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "We could not confirm the booking. Please call us before trying again.");
    } finally { setBusy(false); }
  }

  if (receipt) {
    return (
      <div className="wrap max-w-3xl py-24 text-center">
        <p className="smallcaps text-brass-deep">Booked</p>
        <h1 className="display mt-4 text-[clamp(3rem,7vw,6rem)]">{name} is yours.</h1>
        <p className="mt-6 text-xl text-olive">{nice(checkIn)} to {nice(checkOut)}. Confirmation {receipt.code}. Total {fmt(receipt.total, receipt.currency)}.</p>
        <p className="mt-3 text-olive">A confirmation email is on its way.</p>
        <Link href="/stays" className="btn btn-line mt-10">Back to residences</Link>
      </div>
    );
  }
  return (
    <div className="wrap grid gap-14 py-16 lg:grid-cols-[1fr_24rem]">
      <form onSubmit={(e) => { e.preventDefault(); void submit(e.currentTarget); }} className="max-w-2xl">
        <h1 className="display text-[clamp(2.6rem,6vw,4.5rem)]">Book {name}</h1>
        <h2 className="display mt-12 text-3xl">Lead guest</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <label><span className="smallcaps text-olive">First name</span><input name="firstName" required autoComplete="given-name" className="field" /></label>
          <label><span className="smallcaps text-olive">Last name</span><input name="lastName" required autoComplete="family-name" className="field" /></label>
          <label><span className="smallcaps text-olive">Email</span><input name="email" type="email" required autoComplete="email" className="field" /></label>
          <label><span className="smallcaps text-olive">Phone</span><input name="phone" type="tel" required autoComplete="tel" className="field" /></label>
        </div>
        <h2 className="display mt-12 text-3xl">Card</h2>
        <p className="mt-2 text-[0.95rem] text-olive">Card details go straight to GuestyPay. They never pass through this site.</p>
        <div id="guesty-card" className="mt-6 min-h-[12rem] bg-white/70 p-4 ring-1 ring-ink/15" />
        {!cardReady && !error && <p className="mt-3 text-[0.95rem] text-olive">Loading the secure card form.</p>}
        <label className="mt-8 flex items-start gap-3 text-[0.95rem]"><input type="checkbox" required className="mt-1.5 h-4 w-4 accent-[#9c7a45]" /><span>The lead guest is 25 or older and accepts the rental terms and cancellation policy.</span></label>
        <p className="mt-3 text-[0.95rem] text-olive">Full refund if you cancel 31 or more days before arrival. Booking 15 to 30 days out? You have 24 hours to change your mind. <a className="link" href="/terms#policies" target="_blank" rel="noopener noreferrer">Read the policy<span className="sr-only"> (opens in a new tab)</span></a></p>
        {error && <p role="alert" className="mt-6 text-[#8a2f1d]">{error} Reservations: <a className="link" href={`tel:${PHONES.reservations.tel}`}>{PHONES.reservations.display}</a>.</p>}
        <button type="submit" disabled={!quote || !cardReady || !cardValid || busy} className="btn btn-brass mt-8 disabled:opacity-40">{busy ? "Confirming" : quote ? `Pay ${fmt(quote.total, quote.currency)} and book` : "Pay and book"}</button>
      </form>
      <aside className="lift h-fit bg-white/70 p-7 ring-1 ring-brass/40 lg:sticky lg:top-28" aria-label="Your stay">
        <h2 className="display text-3xl">{name}</h2>
        <p className="text-olive">{place}</p>
        <dl className="mt-6 space-y-2 text-[0.95rem]">
          <div className="flex justify-between"><dt className="text-olive">Arrive</dt><dd>{nice(checkIn)}</dd></div>
          <div className="flex justify-between"><dt className="text-olive">Depart</dt><dd>{nice(checkOut)}</dd></div>
          <div className="flex justify-between"><dt className="text-olive">Guests</dt><dd>{guests}</dd></div>
          {quote && <>
            <div className="flex justify-between border-t border-ink/10 pt-3"><dt className="text-olive">Stay</dt><dd>{fmt(quote.nightly, quote.currency)}</dd></div>
            {quote.cleaning > 0 && <div className="flex justify-between"><dt className="text-olive">Cleaning</dt><dd>{fmt(quote.cleaning, quote.currency)}</dd></div>}
            {quote.other > 0 && <div className="flex justify-between"><dt className="text-olive">Fees</dt><dd>{fmt(quote.other, quote.currency)}</dd></div>}
            {quote.taxes > 0 && <div className="flex justify-between"><dt className="text-olive">Taxes</dt><dd>{fmt(quote.taxes, quote.currency)}</dd></div>}
            <div className="flex items-baseline justify-between border-t border-brass/50 pt-3"><dt>Total</dt><dd className="display text-4xl">{fmt(quote.total, quote.currency)}</dd></div>
          </>}
        </dl>
      </aside>
    </div>
  );
}
