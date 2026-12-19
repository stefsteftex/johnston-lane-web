import type { Metadata } from "next";
import Link from "next/link";
import { LivingPhoto } from "@/components/LivingPhoto";
import { Rise } from "@/components/motion";
import { caseSlug, k } from "@/data/owner-extras";
import { CASES } from "@/data/owners";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Case studies", description: "Annual gross revenue before and after Johnston Lane management, home by home.", alternates: { canonical: "/owners/case-studies" } };

export default async function CasesPage() {
  const { homes } = await getCatalog();
  return (
    <section className="wrap py-20 md:py-28">
      <Rise as="h1" lines={["Case studies."]} className="display text-[clamp(3rem,8vw,7rem)]" />
      <p className="mt-6 text-xl text-olive">Annual gross revenue, before and after.</p>
      <ul className="mt-16 grid gap-x-12 gap-y-20 md:grid-cols-2">
        {CASES.map((c) => (
          <li key={c.name}>
            <Link href={`/owners/case-studies/${caseSlug(c)}`} className="group block">
              <LivingPhoto src={homes.find((h) => h.slug === caseSlug(c))?.photos[0]} alt={`${c.name}, ${c.place}`} className="lift aspect-[3/2] transition-transform duration-700 group-hover:-translate-y-1" />
              <div className="mt-6 flex items-end justify-between gap-6">
                <div><h2 className="display text-4xl"><span className="link">{c.name}</span></h2><p className="text-olive">{c.place}{c.note ? `. ${c.note.replace(" · ", ", ")}` : ""}</p></div>
                <p className="text-right">{c.before !== undefined && <span className="block text-olive">from {k(c.before)}</span>}<span className="display text-5xl sheen-text">{k(c.after, c.plus)}</span></p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
