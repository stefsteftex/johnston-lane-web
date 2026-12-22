import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cinema } from "@/components/Moving";
import { Counter, Rise } from "@/components/motion";
import { EstimateForm } from "@/components/OwnerParts";
import { caseSlug, findCase, k } from "@/data/owner-extras";
import { CASES } from "@/data/owners";
import { getCatalog } from "@/lib/guesty/listings";

export const revalidate = 3600;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return CASES.map((c) => ({ slug: caseSlug(c) })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = findCase((await params).slug);
  if (!c) return { title: "Case study not found" };
  return pageMeta({ title: `${c.name} Case Study, ${c.place} | Johnston Lane`, description: `${c.name} in ${c.place}: ${c.before !== undefined ? `annual gross revenue from ${k(c.before)} to ${k(c.after, c.plus)}` : `${k(c.after, c.plus)} in annual gross revenue, year one`} with Johnston Lane.`, path: `/owners/case-studies/${caseSlug(c)}` });
}

export default async function CasePage({ params }: Props) {
  const c = findCase((await params).slug);
  if (!c) notFound();
  const { homes } = await getCatalog();
  const home = homes.find((h) => h.slug === caseSlug(c));
  return (
    <>
      <Cinema src={home?.photos[0]} alt={`${c.name}, ${c.place}`} height="min-h-[80svh]">
        <p className="text-mist">{c.place}{c.note ? `. ${c.note.replace(" · ", ", ")}` : ""}</p>
        <Rise as="h1" lines={[c.name]} className="display text-[clamp(3rem,9vw,8rem)]" />
      </Cinema>
      <section className="wrap grid gap-14 py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <dl className="flex flex-wrap gap-x-16 gap-y-8">
            {c.before !== undefined && <div><dd className="display text-7xl text-olive"><Counter to={c.before} prefix="$" suffix="K" /></dd><dt className="mt-1 text-olive">a year, before</dt></div>}
            <div><dd className="display text-7xl sheen-text"><Counter to={c.after} prefix="$" suffix={c.plus ? "K+" : "K"} /></dd><dt className="mt-1 text-olive">{c.before !== undefined ? "a year, with Johnston Lane" : "in year one"}</dt></div>
          </dl>
          <p className="mt-12 max-w-[60ch] text-xl text-olive">{c.text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            {home && <Link href={`/stays/${home.slug}`} className="btn btn-line">See the residence</Link>}
            <Link href="/owners/projector" className="btn btn-ink">Get an instant rental projection</Link>
          </div>
          <p className="mt-10 text-sm text-olive">Figures are annual gross revenue.</p>
        </div>
        <EstimateForm />
      </section>
    </>
  );
}
