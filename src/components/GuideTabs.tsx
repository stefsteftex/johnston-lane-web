"use client";

import { useState } from "react";
import { GUIDES } from "@/data/guide";

const tel = (p: string) => `tel:+1${p.replace(/\D/g, "")}`;

/** One place at a time: where to eat, what to do, what to know, and the year's events. */
export function GuideTabs() {
  const [tab, setTab] = useState(GUIDES[0]!.key);
  const g = GUIDES.find((x) => x.key === tab) ?? GUIDES[0]!;
  return (
    <div>
      <div role="tablist" aria-label="Places" className="flex flex-wrap gap-2">
        {GUIDES.map((x) => (
          <button key={x.key} role="tab" type="button" id={`tab-${x.key}`} aria-selected={tab === x.key} aria-controls={`panel-${x.key}`} onClick={() => setTab(x.key)}
            className={`min-h-11 px-5 text-[0.95rem] transition-colors duration-300 ${tab === x.key ? "bg-ink text-ivory" : "ring-1 ring-ink/20 hover:ring-brass"}`}>{x.name}</button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${g.key}`} aria-labelledby={`tab-${g.key}`} key={g.key} className="mt-10">
        <p className="display max-w-3xl text-[clamp(1.8rem,3.4vw,2.8rem)] leading-snug">{g.intro}</p>
        {!g.eat && !g.do && <p className="mt-6 text-olive">Details to follow.</p>}
        <div className={`mt-12 grid gap-12 ${g.eat && g.do ? "lg:grid-cols-2" : ""}`}>
          {g.eat && (
            <article className="border-t border-brass/60 pt-6">
              <h2 className="display text-4xl">Where to eat</h2>
              <ul className="mt-6 divide-y divide-ink/10">
                {g.eat.map((p) => (
                  <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                    <span><span className="block text-xl">{p.name}</span><span className="text-olive">{p.addr}</span></span>
                    {p.phone && <a className="link" href={tel(p.phone)}>{p.phone}</a>}
                  </li>
                ))}
              </ul>
            </article>
          )}
          {g.do && (
            <article className="border-t border-brass/60 pt-6">
              <h2 className="display text-4xl">What to do</h2>
              <ul className="mt-6 space-y-3">{g.do.map((d) => <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-5 shrink-0 bg-brass" />{d}</li>)}</ul>
            </article>
          )}
        </div>
        {g.know && <p className="lift mt-12 max-w-3xl bg-stone/70 p-7 text-lg">{g.know}</p>}
        {g.events && (
          <div className="mt-16">
            <h2 className="display text-4xl">Through the year</h2>
            <ol className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
              {g.events.map(([when, title, text]) => (
                <li key={title} className="border-t border-ink/15 pt-4"><p className="text-brass-deep">{when}</p><p className="display mt-1 text-2xl">{title}</p>{text && <p className="mt-1 text-olive">{text}</p>}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
