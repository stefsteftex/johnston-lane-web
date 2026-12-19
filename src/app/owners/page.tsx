import type { Metadata } from "next";
import Link from "next/link";
import { Cinema } from "@/components/Moving";
import { Counter, DrawRule, Rise } from "@/components/motion";
import { EstimateForm, Faq } from "@/components/OwnerParts";
import { caseSlug, k } from "@/data/owner-extras";
import { CASES, OWNER_FAQ, OWNER_QUOTES, PILLARS, REFERRAL } from "@/data/owners";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;
export const metadata: Metadata = { title: "For owners", description: "Owner-founded vacation rental management in Galveston, Crystal Beach and the Smoky Mountains. Get an instant rental projection.", alternates: { canonical: "/owners" } };

export default async function OwnersPage() {
  const { homes } = await getCatalog();
  const photo = homes.find((h) => h.slug === "breezy-days")?.photos[0];
  return (
    <>
      <Cinema src={photo} alt="Breezy Days, a beachfront home in Crystal Beach" height="min-h-[88svh]">
        <Rise as="h1" lines={["Your home,", "run by owners."]} className="display text-[clamp(3.2rem,9vw,8rem)]" />
        <p className="mt-6 max-w-2xl text-xl text-mist">Jason Johnston and Mark Lane started by managing their own beach houses. Every home since joined because its owner asked.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/owners/projector" className="btn btn-brass">Get an instant rental projection</Link>
          <Link href="/owners/management" className="btn btn-glass">What we do</Link>
        </div>
      </Cinema>

      <section className="wrap py-28">
        <div className="grid gap-12 md:grid-cols-3">
          {PILLARS.map(([title, text]) => (
            <div key={title} className="border-t border-brass/60 pt-6">
              <h2 className="display text-4xl">{title}</h2>
              <p className="mt-4 text-olive">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-28 text-ivory">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Rise lines={["Annual revenue,", "before and after."]} className="display text-[clamp(2.6rem,6vw,5rem)]" />
            <Link href="/owners/case-studies" className="btn btn-glass">All case studies</Link>
          </div>
          <ul className="mt-14 grid gap-px bg-ivory/15 md:grid-cols-2 lg:grid-cols-4">
            {CASES.map((c) => (
              <li key={c.name} className="bg-ink">
                <Link href={`/owners/case-studies/${caseSlug(c)}`} className="group block h-full p-7 transition-colors duration-500 hover:bg-night">
                  <p className="text-mist">{c.place}</p>
                  <h3 className="display mt-1 text-3xl">{c.name}</h3>
                  {c.before !== undefined && <p className="mt-8 text-mist">from {k(c.before)}</p>}
                  <p className={`display text-6xl sheen-text ${c.before === undefined ? "mt-8" : ""}`}><Counter to={c.after} prefix="$" suffix={c.plus ? "K+" : "K"} /></p>
                  {c.note && <p className="mt-2 text-[0.9rem] text-mist">{c.note.replace(" · ", ", ")}</p>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-28">
        <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">What owners say</h2>
        <DrawRule className="mt-8" />
        <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {OWNER_QUOTES.map(([name, quote]) => (
            <figure key={name}>
              <blockquote className="display text-2xl leading-snug">“{quote}”</blockquote>
              <figcaption className="mt-4 text-brass-deep">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="estimate" className="bg-stone/60 py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Questions owners ask</h2>
            <div className="mt-10"><Faq items={OWNER_FAQ} /></div>
          </div>
          <EstimateForm />
        </div>
      </section>

      <section className="wrap py-28">
        <h2 className="display text-[clamp(2.4rem,5vw,4.2rem)]">Refer a home</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-3">
          {Object.entries(REFERRAL).map(([who, text]) => (
            <div key={who} className="border-t border-brass/60 pt-6"><h3 className="display text-3xl">{who}</h3><p className="mt-3 text-olive">{text}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
