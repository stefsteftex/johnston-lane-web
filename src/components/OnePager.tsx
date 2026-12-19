"use client";

import { useEffect, useState } from "react";
import { caseSlug, k } from "@/data/owner-extras";
import { CASES } from "@/data/owners";
import { PHONES } from "@/data/site";
import type { Projection } from "@/lib/projection";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const kUsd = (n: number) => `$${Math.round(n / 1000)}K`;
const list = (idx: number[]) => idx.map((i) => FULL[i]).join(", ").replace(/, ([^,]*)$/, " and $1");
const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export type OnePagerHome = { name: string; address: string; marketName: string; bedrooms: number; bathrooms: number; have: string[]; tips: { name: string; tip: string }[]; source: string };

/** An aerial view of the address, when the map service is switched on. Null until it loads, or when it cannot be found. */
function useAerial(address: string, marketName: string) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!TOKEN) return;
    let live = true;
    fetch(`https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(`${address}, ${marketName}`)}&country=us&limit=1&access_token=${TOKEN}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const c = j?.features?.[0]?.geometry?.coordinates as [number, number] | undefined;
        if (live && c) setUrl(`https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/${c[0]},${c[1]},16.5,0/1200x460@2x?access_token=${TOKEN}`);
      })
      .catch(() => {});
    return () => { live = false; };
  }, [address, marketName]);
  return url;
}

function Chart({ p }: { p: Projection }) {
  const W = 720, H = 210, top = 26, bot = 30, max = Math.max(...p.monthly) * 1.08, bw = W / 12;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Projected rent by month" className="block h-auto w-full">
      <line x1="0" x2={W} y1={H - bot} y2={H - bot} stroke="#cfc6b6" />
      {p.monthly.map((v, i) => {
        const h = ((H - top - bot) * v) / max, x = i * bw + bw * 0.2, y = H - bot - h, hi = p.highMonths.includes(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw * 0.6} height={h} fill={hi ? "#9c7a45" : "#d8cdb8"} />
            <text x={i * bw + bw / 2} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="600" fill="#1c1b18">{`$${(v / 1000).toFixed(1)}K`}</text>
            <text x={i * bw + bw / 2} y={H - 10} textAnchor="middle" fontSize="11.5" fill="#5d5f4a">{MONTHS[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** The owner's one-page projection: made to be read on screen, printed, or saved as a PDF. */
export function OnePager({ home, p }: { home: OnePagerHome; p: Projection }) {
  const aerial = useAerial(home.address, home.marketName);
  const [photo, setPhoto] = useState<string | null>(null);
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);
  const picture = photo ?? aerial;
  const today = new Date();
  const b = p.base;
  return (
    <div>
      <div className="no-print mx-auto mb-5 flex max-w-[52rem] flex-wrap items-center gap-3">
        <button type="button" className="btn btn-brass" onClick={() => window.print()}>Save or print as PDF</button>
        <label className="btn btn-line cursor-pointer">
          Add a photo of your home
          <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
        </label>
        <span className="text-sm text-olive">Your photo stays on this device. It is only placed on your page.</span>
      </div>

      <article className="onepager lift mx-auto max-w-[52rem] bg-white text-ink">
        <div className="flex items-center justify-between gap-6 bg-night px-8 py-5 text-ivory">
          <p className="display text-2xl tracking-[0.18em]">J<span className="mx-2 text-brass-light">|</span>L<span className="ml-4 text-base tracking-[0.3em]">JOHNSTON LANE</span></p>
          <p className="text-right text-[0.8rem] text-mist">Instant Property Rental Projection<br />{FULL[today.getMonth()]} {today.getFullYear()}</p>
        </div>

        <div className="relative flex min-h-[13rem] items-end bg-[linear-gradient(140deg,#2a2924,#121210)] px-8 py-6 text-ivory">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {picture && <img src={picture} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          {picture && <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_18_16/0.05),rgb(18_18_16/0.8))]" />}
          <div className="relative">
            <p className="text-[0.85rem] text-brass-light">Prepared for {home.name}</p>
            <h2 className="display mt-1 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight">{home.address}</h2>
            <p className="mt-1 text-[0.95rem] text-mist">{home.bedrooms} bedroom, {home.bathrooms} bath, {home.marketName}</p>
          </div>
        </div>

        <div className="grid gap-6 px-8 pt-7 sm:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="text-[0.85rem] text-brass-deep">Projected yearly rent, established year</p>
            <p className="display text-[clamp(3rem,7vw,4.6rem)] leading-none">{usd(b.rent)}</p>
            <p className="mt-2 text-olive">Realistic range {usd(p.conservative.rent)} to {usd(p.strong.rent)}</p>
          </div>
          <dl className="grid grid-cols-2 gap-px self-start bg-brass/40 text-[0.9rem]">
            <div className="bg-ivory p-3"><dt className="text-olive">Nights booked</dt><dd className="display text-2xl">about {b.nights}</dd><dd className="text-olive">{b.occupancy}% occupancy</dd></div>
            <div className="bg-ivory p-3"><dt className="text-olive">Average night</dt><dd className="display text-2xl">about {usd(b.rate)}</dd><dd className="text-olive">{usd(p.rateLow.rate)} in {MONTHS[p.rateLow.month]} to {usd(p.rateHigh.rate)} in {MONTHS[p.rateHigh.month]}</dd></div>
            <div className="bg-ivory p-3"><dt className="text-olive">First year</dt><dd className="display text-2xl">{kUsd(p.firstYear[0])} to {kUsd(p.firstYear[1])}</dd><dd className="text-olive">while a new listing builds reviews</dd></div>
            <div className="bg-ivory p-3"><dt className="text-olive">High season</dt><dd className="display text-2xl">{Math.round(p.highShare * 100)}% of the year</dd><dd className="text-olive">{p.highMonths.map((i) => MONTHS[i]).join(", ")}</dd></div>
          </dl>
        </div>

        <div className="px-8 pt-6">
          <h3 className="text-[0.85rem] text-brass-deep">When it earns: projected rent by month, high season in gold</h3>
          <div className="mt-2"><Chart p={p} /></div>
          <p className="text-[0.85rem] text-olive">The quietest months are {list(p.lowMonths)}. Pricing and minimum stays matter most in the gold months.</p>
        </div>

        <div className="grid gap-8 px-8 pt-6 sm:grid-cols-2">
          <div>
            <h3 className="display text-2xl">{home.tips.length ? "What would move you higher" : "Your home is set up to earn"}</h3>
            {home.tips.length ? (
              <ul className="mt-3 space-y-3 text-[0.92rem]">
                {home.tips.slice(0, 3).map((t) => <li key={t.name} className="border-t border-ink/10 pt-3"><span className="font-medium">{t.name}.</span> <span className="text-olive">{t.tip}</span></li>)}
              </ul>
            ) : <p className="mt-3 text-[0.92rem] text-olive">It already has every amenity on our list. The rest comes from pricing, photography and how each stay is run.</p>}
            {home.have.length > 0 && <p className="mt-4 text-[0.85rem] text-olive">Counted in this projection: {home.have.join(", ")}.</p>}
          </div>
          <div>
            <h3 className="display text-2xl">Results for other owners</h3>
            <table className="mt-3 w-full text-left text-[0.92rem]">
              <thead><tr className="text-olive"><th scope="col" className="pb-2 font-normal">Home</th><th scope="col" className="pb-2 text-right font-normal">Before</th><th scope="col" className="pb-2 text-right font-normal">With us</th></tr></thead>
              <tbody>
                {CASES.filter((c) => c.before !== undefined).slice(0, 3).map((c) => (
                  <tr key={caseSlug(c)} className="border-t border-ink/10"><td className="py-2">{c.name}<span className="block text-[0.8rem] text-olive">{c.place}</span></td><td className="py-2 text-right text-olive">{k(c.before!)}</td><td className="display py-2 text-right text-xl">{k(c.after, c.plus)}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[0.8rem] text-olive">Annual gross revenue, before and after Johnston Lane management.</p>
          </div>
        </div>

        <div className="mx-8 mt-7 flex flex-wrap items-center justify-between gap-4 bg-ink px-6 py-5 text-ivory">
          <p className="display text-2xl">Next step: a walkthrough of your home and our full pricing plan.</p>
          <p className="text-brass-light">Sales {PHONES.sales.display}</p>
        </div>

        <p className="px-8 pb-7 pt-4 text-[0.75rem] leading-relaxed text-olive">
          This is a projection, not a guarantee. It is yearly nightly rent before management and channel fees, cleaning fees, taxes and owner costs. It is built from {home.source},
          for a home of this size in {home.marketName}, adjusted for the amenities you listed. A full proposal for your address includes pricing by season, costs and what you keep.
        </p>
      </article>
    </div>
  );
}
