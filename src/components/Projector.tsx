"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { BASE_POSITION, OWNERS_EMAIL, PROJECTOR_MARKETS, UPGRADES } from "@/data/owner-extras";
import { PHONES } from "@/data/site";

const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Math.round(n / 1000) * 1000);

type Details = { name: string; email: string; phone: string; address: string; market: string; bedrooms: number; bathrooms: number; amenities: string[] };
type Range = { low: number; high: number; likelyLow: number; likelyHigh: number };

function project(d: Details): Range | null {
  const market = PROJECTOR_MARKETS.find((m) => m.key === d.market);
  if (!market?.perBedroom || d.bedrooms < market.bedrooms[0] || d.bedrooms > market.bedrooms[1]) return null;
  const low = market.perBedroom[0] * d.bedrooms, high = market.perBedroom[1] * d.bedrooms;
  const position = Math.min(1, BASE_POSITION + UPGRADES.filter((u) => d.amenities.includes(u.key)).reduce((s, u) => s + u.weight, 0));
  // The likely band is a slice of the full range, centred on where the home's amenities place it.
  const centre = low + (high - low) * position, half = (high - low) * 0.12;
  return { low, high, likelyLow: Math.max(low, centre - half), likelyHigh: Math.min(high, centre + half) };
}

/** Instant Property Rental Projection: the owner's details and the home's, then a projection made for that address. */
export function Projector() {
  const reduce = useReducedMotion();
  const [amenities, setAmenities] = useState<string[]>([]);
  const [market, setMarket] = useState(PROJECTOR_MARKETS[0]!.key);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ details: Details; range: Range | null; saved: boolean } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const details: Details = { name: g("name"), email: g("email"), phone: g("phone"), address: g("address"), market, bedrooms: Number(g("bedrooms")), bathrooms: Number(g("bathrooms")), amenities };
    const range = project(details);
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...details, projection: range ? `${usd(range.likelyLow)} to ${usd(range.likelyHigh)}` : undefined }) });
      const body = (await res.json().catch(() => ({}))) as { saved?: boolean; error?: string };
      if (res.status === 400) { setError(body.error ?? "Please check the form."); return; }
      setDone({ details, range, saved: res.ok && body.saved === true });
    } catch {
      setDone({ details, range, saved: false });
    } finally { setBusy(false); }
  }

  // Bring the finished projection to the top of the screen.
  useEffect(() => { if (done) window.scrollTo({ top: 0 }); }, [done]);

  if (done) {
    const { details: d, range: r, saved } = done;
    const marketName = PROJECTOR_MARKETS.find((m) => m.key === d.market)?.name ?? "";
    const missing = UPGRADES.filter((u) => !d.amenities.includes(u.key));
    const mail = `mailto:${OWNERS_EMAIL}?subject=${encodeURIComponent("Instant Property Rental Projection request")}&body=${encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nProperty: ${d.address}\nArea: ${marketName}\nBedrooms: ${d.bedrooms}\nBathrooms: ${d.bathrooms}\nAmenities: ${UPGRADES.filter((u) => d.amenities.includes(u.key)).map((u) => u.name).join(", ") || "none listed"}${r ? `\nProjection shown: ${usd(r.likelyLow)} to ${usd(r.likelyHigh)}` : ""}`)}`;
    return (
      <div aria-live="polite" className="lift mx-auto mt-10 max-w-4xl bg-ink p-8 text-ivory md:p-12">
        <p className="text-mist">{d.name.split(" ")[0]}, here is the projection for</p>
        <h2 className="display mt-2 text-[clamp(1.8rem,3.6vw,3rem)]">{d.address}</h2>
        <p className="mt-2 text-mist">{d.bedrooms} bedroom, {d.bathrooms} bath, {marketName}</p>
        {r ? (
          <>
            <p className="mt-10 text-mist">Projected annual gross revenue</p>
            <p className="display mt-2 text-[clamp(2.6rem,6vw,5rem)] sheen-text">{usd(r.likelyLow)} to {usd(r.likelyHigh)}</p>
            <div className="mt-8">
              <div className="relative h-3 bg-ivory/15">
                <motion.div className="sheen absolute inset-y-0" initial={reduce ? false : { left: "0%", width: "0%" }}
                  animate={{ left: `${((r.likelyLow - r.low) / (r.high - r.low)) * 100}%`, width: `${((r.likelyHigh - r.likelyLow) / (r.high - r.low)) * 100}%` }}
                  transition={reduce ? { duration: 0 } : { duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }} />
              </div>
              <div className="mt-3 flex justify-between text-[0.9rem] text-mist"><span>{usd(r.low)}</span><span>{usd(r.high)}</span></div>
              <p className="mt-1 text-[0.9rem] text-mist">The full range for a {d.bedrooms}-bedroom home in {marketName}. The gold band is where yours sits today.</p>
            </div>
            {missing.length > 0 ? (
              <>
                <h3 className="display mt-12 text-3xl">What would move you toward the top</h3>
                <ul className="mt-5 space-y-4">
                  {missing.slice(0, 4).map((u) => (
                    <li key={u.key} className="flex gap-4 border-t border-ivory/15 pt-4">
                      <span aria-hidden="true" className="display text-3xl leading-none text-brass-light">+</span>
                      <span><span className="block">{u.name}</span><span className="text-[0.95rem] text-mist">{u.tip}</span></span>
                    </li>
                  ))}
                </ul>
              </>
            ) : <p className="mt-12 text-mist">Your home already has every amenity on our list. The rest comes from pricing, photography and how the stay is run.</p>}
            <p className="mt-10 border-t border-ivory/15 pt-6 text-sm text-mist">This range comes from our published case studies in {marketName}, taken per bedroom. It is a guide, not a guarantee, and it is gross revenue before management and channel fees.</p>
          </>
        ) : (
          <p className="display mt-10 text-3xl leading-snug">We have not published results for a home like this yet, so rather than guess, our team will build your projection by hand from live market data. It is free.</p>
        )}
        <div className="mt-10 border-t border-ivory/15 pt-6">
          {saved ? <p>We have your details. Our Sales team will follow up with a full projection for your address.</p>
            : <><p>One more step: send us your details so our Sales team can follow up with a full projection.</p><a href={mail} className="btn btn-brass mt-5">Email my details</a></>}
          <p className="mt-4 text-mist">Or call Sales at <a className="link" href={`tel:${PHONES.sales.tel}`}>{PHONES.sales.display}</a>.</p>
          <button type="button" onClick={() => setDone(null)} className="btn btn-glass mt-8">Project another home</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-5xl gap-14 lg:grid-cols-2" aria-label="Instant Property Rental Projection">
      <fieldset className="space-y-5">
        <legend className="display text-3xl">About you</legend>
        <label className="block pt-4"><span className="smallcaps text-olive">Name</span><input name="name" required minLength={2} autoComplete="name" className="field" /></label>
        <label className="block"><span className="smallcaps text-olive">Email</span><input name="email" type="email" required autoComplete="email" className="field" /></label>
        <label className="block"><span className="smallcaps text-olive">Phone number</span><input name="phone" type="tel" required minLength={7} autoComplete="tel" className="field" /></label>
      </fieldset>
      <fieldset className="space-y-5">
        <legend className="display text-3xl">About the property</legend>
        <label className="block pt-4"><span className="smallcaps text-olive">Property address</span><input name="address" required minLength={5} autoComplete="street-address" className="field" /></label>
        <div>
          <span className="smallcaps text-olive">Area</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {PROJECTOR_MARKETS.map((m) => (
              <button key={m.key} type="button" aria-pressed={market === m.key} onClick={() => setMarket(m.key)}
                className={`min-h-11 px-4 text-[0.95rem] transition-colors duration-300 ${market === m.key ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`}>{m.name}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <label className="block"><span className="smallcaps text-olive">Bedrooms</span>
            <select name="bedrooms" defaultValue="4" className="field">{Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}</select></label>
          <label className="block"><span className="smallcaps text-olive">Bathrooms</span>
            <select name="bathrooms" defaultValue="3" className="field">{Array.from({ length: 19 }, (_, i) => 1 + i / 2).map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        </div>
      </fieldset>
      <fieldset className="lg:col-span-2">
        <legend className="display text-3xl">Amenities the home has</legend>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {UPGRADES.map((u) => {
            const on = amenities.includes(u.key);
            return (
              <label key={u.key} className={`flex min-h-12 cursor-pointer items-center gap-3 px-4 transition-colors duration-300 ${on ? "bg-ink text-ivory" : "ring-1 ring-ink/15 hover:ring-brass"}`}>
                <input type="checkbox" checked={on} onChange={() => setAmenities((v) => on ? v.filter((x) => x !== u.key) : [...v, u.key])} className="h-4 w-4 accent-[#cdb07a]" />{u.name}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="lg:col-span-2">
        {error && <p role="alert" className="mb-4 text-[0.95rem] text-red-800">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-brass w-full sm:w-auto">{busy ? "Working on it" : "Get my instant projection"}</button>
        <p className="mt-4 max-w-2xl text-sm text-olive">We use your details to prepare your projection and to follow up about managing your home. See our <a className="link" href="/privacy">privacy policy</a>.</p>
      </div>
    </form>
  );
}
