import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseFigures, OwnerClose, PageHead } from "@/components/seo/Parts";
import { CASE_SLUGS, caseDescription, caseHome, caseMarket, caseTitle, findCase } from "@/data/owners";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = findCase(slug);
  return c ? pageMeta({ title: caseTitle(c), description: caseDescription(c), path: `/owners/case-studies/${slug}` }) : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = findCase(slug);
  if (!c) notFound();
  const home = caseHome(c);
  const market = caseMarket(c);
  const crumbs = [{ name: "Home", path: "/" }, { name: "Owners", path: "/owners" }, { name: "Case studies", path: "/owners/case-studies" }, { name: c.name, path: `/owners/case-studies/${slug}` }];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHead crumbs={crumbs} eyebrow={`${c.place}${c.note ? ` · ${c.note}` : ""}`} title={c.name} lead={`Annual gross revenue${c.before !== undefined ? ", before and after." : "."}`} />
      <article className="wrap max-w-3xl">
        <CaseFigures c={c} />
        <h2 className="display mt-12 text-[clamp(2.2rem,4.5vw,3.8rem)]">What changed</h2>
        <p className="mt-4 text-xl text-olive">{c.text}</p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-brass/50 pt-6">
          {home && <li><Link href={`/stays/${home.slug}`} className="link inline-flex min-h-11 items-center">See {home.name}</Link></li>}
          {market && <li><Link href={`/owners/${market.slug}`} className="link inline-flex min-h-11 items-center">Management in {market.label}</Link></li>}
          <li><Link href="/owners/case-studies" className="link inline-flex min-h-11 items-center">All case studies</Link></li>
        </ul>
      </article>
      <OwnerClose />
    </>
  );
}
