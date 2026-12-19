"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { BASE_POSITION, PROJECTOR_MARKETS, UPGRADES } from "@/data/owner-extras";
import { EstimateForm } from "./OwnerParts";

const usd = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Math.round(n / 1000) * 1000);

/** A range of annual gross revenue for a home, and what would move it toward the top of that range. */
export function Projector() {
  const reduce = useReducedMotion();
  const [marketKey, setMarketKey] = useState(PROJECTOR_MARKETS[0]!.key);
  const [bedrooms, setBedrooms] = useState(4);
  const [have, setHave] = useState<string[]>([]);
  const market = PROJECTOR_MARKETS.find((m) => m.key === marketKey)!;
  const inRange = bedrooms >= market.bedrooms[0] && bedrooms <= market.bedrooms[1];
  const result = useMemo(() => {
    if (!market.perBedroom || !inRange) return null;
    const low = market.perBedroom[0] * bedrooms, high = market.perBedroom[1] * bedrooms;
    const position = Math.min(1, BASE_POSITION + UPGRADES.filter((u) => have.includes(u.key)).reduce((s, u) => s + u.weight, 0));
    // The likely band is a slice of the full range, centred on where the home's amenities place it.
    const centre = low + (high - low) * position, half = (high - low) * 0.12;
    return { low, high, position, likelyLow: Math.max(low, centre - half), likelyHigh: Math.min(high, centre + half) };
  }, [market, bedrooms, have, inRange]);
  const missing = UPGRADES.filter((u) => !have.includes(u.key));
  const summary = `Market: ${market.name}\nBedrooms: ${bedrooms}\nAmenities: ${UPGRADES.filter((u) => have.includes(u.key)).map((u) => u.name).join(", ") || "none listed"}${result ? `\nProjector range shown: ${usd(result.likelyLow)} to ${usd(result.likelyHigh)}` : ""}`;

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
      <form className="space-y-9" onSubmit={(e) => e.preventDefault()} aria-label="About your home">
        <fieldset>
          <legend className="display text-3xl">Where is the home?</legend>
          <div className="mt-5 flex flex-wrap gap-2">
            {PROJECTOR_MARKETS.map((m) => (
              <button key={m.key} type="button" aria-pressed={marketKey === m.key} onClick={() => setMarketKey(m.key)}
                className={`min-h-11 px-5 text-[0.95rem] transition-colors duration-300 ${marketKey === m.key ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`}>{m.name}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="display text-3xl">How many bedrooms?</legend>
          <div className="mt-5 flex items-center gap-6">
            <input type="range" min={1} max={8} value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} aria-label="Bedrooms" className="h-1 w-full max-w-sm accent-[#9c7a45]" />
            <output className="display w-16 text-5xl">{bedrooms}</output>
          </div>
        </fieldset>
        <fieldset>
          <legend className="display text-3xl">What does it already have?</legend>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {UPGRADES.map((u) => {
              const on = have.includes(u.key);
              return (
                <label key={u.key} className={`flex min-h-12 cursor-pointer items-center gap-3 px-4 transition-colors duration-300 ${on ? "bg-ink text-ivory" : "ring-1 ring-ink/15 hover:ring-brass"}`}>
                  <input type="checkbox" checked={on} onChange={() => setHave((v) => on ? v.filter((x) => x !== u.key) : [...v, u.key])} className="h-4 w-4 accent-[#cdb07a]" />{u.name}
                </label>
              );
            })}
          </div>
        </fieldset>
      </form>

      <div aria-live="polite">
        {result ? (
          <div className="lift bg-ink p-8 text-ivory md:p-10">
            <p className="text-mist">Projected annual gross revenue</p>
            <p className="display mt-3 text-[clamp(2.6rem,5.5vw,4.6rem)] sheen-text">{usd(result.likelyLow)} to {usd(result.likelyHigh)}</p>
            <div className="mt-10">
              <div className="relative h-3 bg-ivory/15">
                <motion.div className="sheen absolute inset-y-0" initial={false}
                  animate={{ left: `${((result.likelyLow - result.low) / (result.high - result.low)) * 100}%`, width: `${((result.likelyHigh - result.likelyLow) / (result.high - result.low)) * 100}%` }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 18 }} />
              </div>
              <div className="mt-3 flex justify-between text-[0.9rem] text-mist"><span>{usd(result.low)}</span><span>{usd(result.high)}</span></div>
              <p className="mt-1 text-[0.9rem] text-mist">The full range for a {bedrooms}-bedroom home in {market.name}. The gold band is where yours sits today.</p>
            </div>
            {missing.length > 0 ? (
              <>
                <h3 className="display mt-10 text-3xl">What would move you higher</h3>
                <ul className="mt-5 space-y-4">
                  {missing.slice(0, 4).map((u) => (
                    <li key={u.key} className="flex gap-4 border-t border-ivory/15 pt-4">
                      <span aria-hidden="true" className="display text-3xl leading-none text-brass-light">+</span>
                      <span><span className="block">{u.name}</span><span className="text-[0.95rem] text-mist">{u.tip}</span></span>
                    </li>
                  ))}
                </ul>
              </>
            ) : <p className="mt-10 text-mist">Your home already has every amenity on our list. The rest comes from pricing, photography and how the stay is run.</p>}
            <p className="mt-10 border-t border-ivory/15 pt-6 text-sm text-mist">
              This range comes from our four published case studies in Crystal Beach, taken per bedroom. It is a guide, not a guarantee, and it is gross revenue before management and channel fees. Your free projection is built for your address from live market data.
            </p>
          </div>
        ) : (
          <div className="lift bg-stone/70 p-8 md:p-10">
            <h3 className="display text-4xl">{market.perBedroom ? `We do not have published results for a ${bedrooms}-bedroom home.` : `We have not published results for ${market.name} yet.`}</h3>
            <p className="mt-4 text-olive">Rather than guess, we will build your projection by hand from live market data for your address. It is free.</p>
          </div>
        )}
        <div className="mt-8"><EstimateForm context={summary} /></div>
      </div>
    </div>
  );
}
