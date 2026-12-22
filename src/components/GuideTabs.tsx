"use client";

import { useRef, useState } from "react";
import { GUIDES } from "@/data/guide";
import { LivingPhoto } from "./LivingPhoto";

const tel = (p: string) => `tel:+1${p.replace(/\D/g, "")}`;

/** One place at a time. The place names stay pinned under the menu while the guest reads down the page. */
export function GuideTabs({ photos }: { photos: Record<string, string | undefined> }) {
  const [tab, setTab] = useState(GUIDES[0]!.key);
  const top = useRef<HTMLDivElement>(null);
  const choose = (key: string) => {
    setTab(key);
    // If the guest has read down the page, bring the new place back to its start.
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 170, behavior: "smooth" });
  };
  return (
    <div ref={top}>
      <div className="sticky top-24 z-30 border-y border-brass/40 bg-ivory/90 backdrop-blur-md">
        <div role="tablist" aria-label="Places" className="wrap flex gap-2 overflow-x-auto py-3">
          {GUIDES.map((x) => (
            <button key={x.key} role="tab" type="button" id={`tab-${x.key}`} aria-selected={tab === x.key} aria-controls={`panel-${x.key}`} onClick={() => choose(x.key)}
              className={`min-h-11 shrink-0 px-5 text-[0.95rem] transition-colors duration-300 ${tab === x.key ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`}>{x.name}</button>
          ))}
        </div>
      </div>

      {/* Every place is in the page for search engines and find-in-page; only the chosen one shows. */}
      {GUIDES.map((g) => (
        <div role="tabpanel" id={`panel-${g.key}`} aria-labelledby={`tab-${g.key}`} key={g.key} hidden={g.key !== tab}>
          <div className="relative flex min-h-[46svh] items-end overflow-hidden bg-night text-ivory">
            {g.key === tab && photos[g.key] && <div className="absolute inset-0"><LivingPhoto src={photos[g.key]} alt={`One of our homes in ${g.name}`} className="h-full w-full" /></div>}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_18_16/0.1),rgb(18_18_16/0.78))]" />
            <div className="wrap relative py-12">
              <h2 className="display text-[clamp(2.8rem,6vw,5.2rem)] leading-none">{g.name}</h2>
              <p className="display mt-4 max-w-3xl text-[clamp(1.4rem,2.6vw,2.2rem)] leading-snug text-ivory/90">{g.intro}</p>
            </div>
          </div>

          <div className="wrap py-20 md:py-24">
            {!g.eat && !g.do && <p className="text-xl text-olive">Our hosts are writing this guide now. Details to follow.</p>}

            {g.eat && (
              <section aria-labelledby={`eat-${g.key}`}>
                <h3 id={`eat-${g.key}`} className="display text-[clamp(2.2rem,4vw,3.4rem)]">Where to eat</h3>
                <ul className="mt-10 grid border-l border-t border-brass/40 sm:grid-cols-2 lg:grid-cols-3">
                  {g.eat.map((p) => (
                    <li key={p.name} className="flex flex-col border-b border-r border-brass/40 p-7 transition-colors duration-500 hover:bg-white/60">
                      <span className="display text-[1.7rem] leading-tight">{p.name}</span>
                      <span className="mt-2 text-olive">{p.addr}</span>
                      {p.phone && <a className="link mt-5 self-start text-[0.95rem]" href={tel(p.phone)}>{p.phone}</a>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {g.do && (
              <section aria-labelledby={`do-${g.key}`} className={g.eat ? "mt-24" : ""}>
                <h3 id={`do-${g.key}`} className="display text-[clamp(2.2rem,4vw,3.4rem)]">What to do</h3>
                <ul className="mt-10 grid gap-x-16 gap-y-6 md:grid-cols-2">
                  {g.do.map((d) => <li key={d} className="flex gap-4 border-t border-ink/10 pt-5 text-lg leading-relaxed"><span aria-hidden="true" className="mt-3.5 h-px w-6 shrink-0 bg-brass" />{d}</li>)}
                </ul>
              </section>
            )}

            {g.know && (
              <p className="mt-20 flex gap-5 bg-olive p-8 text-lg text-ivory md:p-10">
                <span aria-hidden="true" className="display text-4xl leading-none text-brass-light">i</span>
                <span>{g.know}</span>
              </p>
            )}

            {g.events && (
              <section aria-labelledby={`ev-${g.key}`} className="mt-24">
                <h3 id={`ev-${g.key}`} className="display text-[clamp(2.2rem,4vw,3.4rem)]">Through the year</h3>
                <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                  {g.events.map(([when, title, text]) => (
                    <li key={title} className="border-t border-brass/60 pt-5">
                      <p className="text-[0.9rem] text-brass-deep">{when}</p>
                      <p className="display mt-1 text-[1.7rem] leading-tight">{title}</p>
                      {text && <p className="mt-2 text-olive">{text}</p>}
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
