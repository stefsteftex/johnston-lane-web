"use client";

import { useEffect, useState } from "react";
import { OWNERS_EMAIL, UPGRADES } from "@/data/owner-extras";
import { PROJECTION_MARKETS } from "@/data/projection-markets";
import { projectHome, type Projection } from "@/lib/projection";
import { OnePager } from "./OnePager";
import { PHONES } from "@/data/site";

const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Math.round(n / 1000) * 1000);

type Details = { name: string; email: string; phone: string; address: string; market: string; bedrooms: number; bathrooms: number; amenities: string[] };
const TOTAL = UPGRADES.reduce((t, u) => t + u.weight, 0);

function project(d: Details): Projection | null {
  const market = PROJECTION_MARKETS.find((m) => m.key === d.market);
  if (!market) return null;
  const score = UPGRADES.filter((u) => d.amenities.includes(u.key)).reduce((t, u) => t + u.weight, 0) / TOTAL;
  return projectHome(market, d.bedrooms, score);
}

/** Instant Property Rental Projection: the owner's details and the home's, then a projection made for that address. */
export function Projector() {
  const [amenities, setAmenities] = useState<string[]>([]);
  const [market, setMarket] = useState(PROJECTION_MARKETS[0]!.key);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ details: Details; range: Projection | null; saved: boolean; emailed: boolean } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const details: Details = { name: g("name"), email: g("email"), phone: g("phone"), address: g("address"), market, bedrooms: Number(g("bedrooms")), bathrooms: Number(g("bathrooms")), amenities };
    const range = project(details);
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...details, projection: range ? `${usd(range.base.rent)} (range ${usd(range.conservative.rent)} to ${usd(range.strong.rent)})` : undefined }) });
      const body = (await res.json().catch(() => ({}))) as { saved?: boolean; emailed?: boolean; error?: string };
      if (res.status === 400) { setError(body.error ?? "Please check the form."); return; }
      setDone({ details, range, saved: res.ok && body.saved === true, emailed: res.ok && body.emailed === true });
    } catch {
      setDone({ details, range, saved: false, emailed: false });
    } finally { setBusy(false); }
  }

  // Bring the finished projection to the top of the screen.
  useEffect(() => { if (done) window.scrollTo({ top: 0 }); }, [done]);

  if (done) {
    const { details: d, range: r, saved, emailed } = done;
    const marketName = PROJECTION_MARKETS.find((m) => m.key === d.market)?.name ?? "";
    const missing = UPGRADES.filter((u) => !d.amenities.includes(u.key));
    const mail = `mailto:${OWNERS_EMAIL}?subject=${encodeURIComponent("Instant Property Rental Projection request")}&body=${encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nProperty: ${d.address}\nArea: ${marketName}\nBedrooms: ${d.bedrooms}\nBathrooms: ${d.bathrooms}\nAmenities: ${UPGRADES.filter((u) => d.amenities.includes(u.key)).map((u) => u.name).join(", ") || "none listed"}${r ? `\nProjection shown: ${usd(r.base.rent)} (range ${usd(r.conservative.rent)} to ${usd(r.strong.rent)})` : ""}`)}`;
    const market = PROJECTION_MARKETS.find((m) => m.key === d.market);
    return (
      <div aria-live="polite" className="mt-6 print:mt-0">
        {r && market && (
          <OnePager p={r} home={{ name: d.name, address: d.address, marketName: market.name, bedrooms: d.bedrooms, bathrooms: d.bathrooms, source: market.source,
            have: UPGRADES.filter((u) => d.amenities.includes(u.key)).map((u) => u.name.toLowerCase()), tips: missing.map((u) => ({ name: u.name, tip: u.tip })) }} />
        )}
        <div className="no-print mx-auto mt-8 max-w-[52rem] border-t border-brass/60 pt-6">
          {emailed ? <p>We have emailed this projection to {d.email}. Our Sales team will follow up with a full proposal for your address.</p>
            : saved ? <p>We have your details. Our Sales team will follow up with a full proposal for your address.</p>
            : <><p>One more step: send us your details so our Sales team can follow up with a full proposal.</p><a href={mail} className="btn btn-brass mt-5">Email my details</a></>}
          <p className="mt-4 text-olive">Or call Sales at <a className="link" href={`tel:${PHONES.sales.tel}`}>{PHONES.sales.display}</a>.</p>
          <button type="button" onClick={() => setDone(null)} className="btn btn-line mt-8">Project another home</button>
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
            {PROJECTION_MARKETS.map((m) => (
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
