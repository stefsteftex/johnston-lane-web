import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { PageHead } from "@/components/seo/Parts";
import { CONCIERGE, GUIDES } from "@/data/guide";
import { PHONES } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/guide"], path: "/guide" });

const tel = (p: string) => `tel:+1${p.replace(/\D/g, "")}`;
const h2 = "display text-[clamp(2.2rem,4.5vw,3.8rem)]";

export default function Guide() {
  return (
    <>
      <PageHead eyebrow="Local guides" title="The Guide." lead={<>What our hosts tell their own friends. For the small things, read the <Link href="/notes" className="link">Journal</Link>.</>}>
        <nav aria-label="Places" className="mt-10">
          <ul className="flex flex-wrap gap-2">{GUIDES.map((g) => <li key={g.key}><a href={`#${g.key}`} className="inline-flex min-h-11 items-center px-5 text-[0.9rem] ring-1 ring-ink/20 hover:ring-brass">{g.name}</a></li>)}</ul>
        </nav>
      </PageHead>
      {GUIDES.map((g) => (
        <section key={g.key} id={g.key} aria-labelledby={`${g.key}-h`} className="wrap mt-20 scroll-mt-28 border-t border-brass/50 pt-12">
          <h2 id={`${g.key}-h`} className={h2}>{g.name}</h2>
          <p className="mt-4 max-w-3xl text-2xl">{g.intro}</p>
          <div className={`mt-10 grid gap-10 ${g.eat && g.do ? "lg:grid-cols-2" : ""}`}>
            {g.eat && (
              <div>
                <h3 className="display text-4xl">Eat</h3>
                <ul className="mt-4 divide-y divide-ink/10">
                  {g.eat.map((p) => (
                    <li key={p.name}>
                      <a href={tel(p.phone)} className="grid min-h-11 gap-1 py-3 hover:text-brass-deep sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4" aria-label={`Call ${p.name}, ${p.addr}, ${p.phone}`}>
                        <span><span className="block">{p.name}</span><span className="block text-[0.9rem] text-olive">{p.addr}</span></span>
                        <span className="text-[0.9rem] text-brass-deep">{p.phone}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="space-y-10">
              {g.do && <div><h3 className="display text-4xl">Do</h3><ul className="mt-4 space-y-3">{g.do.map((d) => <li key={d} className="border-b border-ink/10 pb-3 text-olive">{d}</li>)}</ul></div>}
              {g.know && <div><h3 className="display text-4xl">Know</h3><p className="mt-4 text-olive">{g.know}</p></div>}
            </div>
          </div>
          {g.events && (
            <div className="mt-12">
              <h3 className="display text-4xl">The year on the peninsula.</h3>
              <ol className="mt-8 space-y-6 border-l border-brass/60 pl-8">
                {g.events.map(([when, t, d]) => <li key={t}><p className="smallcaps text-brass-deep">{when}</p><p className="mt-1">{t}</p>{d && <p className="mt-1 text-olive">{d}</p>}</li>)}
              </ol>
            </div>
          )}
        </section>
      ))}
      <section id="ferry" aria-labelledby="ferry-h" className="wrap mt-20 scroll-mt-28 border-t border-brass/50 pt-12">
        <p className="smallcaps text-brass-deep">Galveston to Bolivar</p>
        <h2 id="ferry-h" className={`${h2} mt-3`}>Take the ferry.</h2>
        <p className="mt-4 text-olive">The Galveston–Port Bolivar ferry is free and runs 24 hours a day.</p>
        <dl className="mt-10 grid gap-px bg-brass/40 sm:grid-cols-2 lg:grid-cols-4">
          {[["Cost", "Free"], ["Hours", "24/7"], ["Crossing", "15–20 min"], ["Reservations", "None"]].map(([k, v]) => <div key={k} className="bg-ivory p-8"><dt className="smallcaps text-olive">{k}</dt><dd className="display mt-3 text-6xl sheen-text">{v}</dd></div>)}
        </dl>
        <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-olive">
          <li>First come, first served. Walkers and cyclists are welcome.</li>
          <li>Plan extra time on weekends, holidays and in summer.</li>
          <li>Check wait times with <a href="https://www.txdot.gov/discover/ferry-boat-schedules/galveston-port-bolivar-ferry.html" target="_blank" rel="noopener noreferrer" className="link">TxDOT<span className="sr-only"> (opens in new tab)</span></a> before you go.</li>
        </ul>
      </section>
      <section id="concierge" aria-labelledby="concierge-h" className="wrap mt-20 scroll-mt-28 border-t border-brass/50 pb-28 pt-12">
        <p className="smallcaps text-brass-deep">Any hour</p>
        <h2 id="concierge-h" className={`${h2} mt-3`}>24/7 concierge.</h2>
        <p className="mt-4 text-olive">For homes in Crystal Beach and across the Bolivar Peninsula. Ask us for pricing.</p>
        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {CONCIERGE.map(([t, d]) => (
            <li key={t} className="flex flex-col justify-between border-t border-brass/50 pt-6">
              <div><h3 className="display text-3xl">{t}</h3><p className="mt-3 text-olive">{d}</p></div>
              <a href={`tel:${PHONES.reservations.tel}`} className="link mt-5 self-start text-[0.9rem]" aria-label={`Request ${t.toLowerCase()} for my stay`}>Request for my stay</a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`tel:${PHONES.reservations.tel}`} className="btn btn-ink">Guests: {PHONES.reservations.display}</a>
          <a href={`sms:${PHONES.reservations.tel}`} className="btn btn-line">Text us</a>
        </div>
      </section>
    </>
  );
}
