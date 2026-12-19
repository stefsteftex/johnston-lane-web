import type { Metadata } from "next";
import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { Counter, DrawRule, Rise } from "@/components/motion";
import { Cinema } from "@/components/Moving";
import { Story } from "@/components/Story";
import { PHONES, RESERVATIONS_EMAIL } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { CHAPTERS, PARTNERS, VALUES } from "@/data/story";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;
export const metadata: Metadata = pageMeta({ ...STATIC_META["/about"], path: "/about" });

export default async function AboutPage() {
  const { homes } = await getCatalog();
  const photos = Object.fromEntries(CHAPTERS.flatMap((c) => (c.photoSlug ? [[c.photoSlug, homes.find((h) => h.slug === c.photoSlug)?.photos[0]]] : [])));
  return (
    <>
      <Cinema src={homes.find((h) => h.slug === "kokomo")?.photos[0] ?? photos["breezy-days"]} alt="Kokomo, the first beach house, in Galveston" height="min-h-[100svh]">
        <Rise as="h1" lines={["Built by owners.", "For owners."]} className="display text-[clamp(3.4rem,10vw,9rem)]" />
        <p className="mt-8 max-w-2xl text-xl text-mist">This started with one beach house and a spreadsheet. Here is how it became Johnston Lane.</p>
      </Cinema>
      <section className="wrap py-10" aria-labelledby="story-h">
        <h2 id="story-h" className="sr-only">How it started</h2>
        <Story chapters={CHAPTERS} photos={photos} />
      </section>
      <section className="bg-night py-28 text-ivory">
        <div className="wrap grid gap-12 md:grid-cols-3">
          <div><p className="display text-[clamp(4rem,9vw,8rem)] sheen-text"><Counter to={150} suffix="+" /></p><p className="mt-2 text-mist">homes, from one</p></div>
          <div><p className="display text-[clamp(4rem,9vw,8rem)] sheen-text"><Counter to={3} /></p><p className="mt-2 text-mist">destinations open</p></div>
          <div><p className="display text-[clamp(4rem,9vw,8rem)] sheen-text"><Counter to={0} /></p><p className="mt-2 text-mist">acquisitions</p></div>
        </div>
      </section>
      <section className="wrap py-28">
        <Rise lines={["The partners."]} className="display text-[clamp(2.6rem,6vw,5rem)]" />
        <DrawRule className="mt-8" />
        <div className="mt-14 grid gap-16 md:grid-cols-2">
          {PARTNERS.map((p) => (
            <article key={p.name} className="grid gap-8 sm:grid-cols-[11rem_1fr]">
              <div role="img" aria-label={`${p.name}, Managing Partner`} className="lift flex aspect-[4/5] w-full items-center justify-center bg-[linear-gradient(150deg,#e4dccd,#cfc3aa)]"><span aria-hidden="true" className="display text-7xl sheen-text">{p.name.split(" ").map((w) => w[0]).join("")}</span></div>
              <div>
                <h3 className="display text-5xl">{p.name}</h3>
                <p className="mt-2 text-[0.95rem] text-brass-deep">Managing Partner</p>
                <blockquote className="mt-5 text-olive">“{p.quote}”</blockquote>
              </div>
            </article>
          ))}
        </div>
        <Link href="/team" className="btn btn-line mt-14">Meet the whole team</Link>
      </section>
      <section className="wrap pb-28">
        <h2 className="display text-[clamp(2.2rem,4vw,3.5rem)]">What we stand on</h2>
        <ul className="mt-10 grid gap-px bg-brass/40 md:grid-cols-3">
          {VALUES.map((v) => <li key={v} className="display bg-ivory p-10 text-3xl">{v}</li>)}
        </ul>
      </section>
      <section id="contact" className="bg-stone/60 py-28">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <Rise lines={["Talk to", "a person."]} className="display text-[clamp(2.8rem,7vw,6rem)]" />
          <ul className="space-y-4 self-end text-xl">
            <li><a className="link" href={`tel:${PHONES.reservations.tel}`}>Reservations {PHONES.reservations.display}</a></li>
            <li><a className="link" href={`tel:${PHONES.support.tel}`}>Homeowner Support {PHONES.support.display}</a></li>
            <li><a className="link break-all" href={`mailto:${RESERVATIONS_EMAIL}`}>{RESERVATIONS_EMAIL}</a></li>
            <li className="text-olive">Galveston, TX 77554</li>
          </ul>
        </div>
      </section>
    </>
  );
}
