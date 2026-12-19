import { STATIC_META } from "@/data/meta";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseTeaser, OwnerClose, PageHead } from "@/components/seo/Parts";
import { CASES, caseSlug } from "@/data/owners";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/owners/case-studies"], path: "/owners/case-studies" });
const crumbs = [{ name: "Home", path: "/" }, { name: "Owners", path: "/owners" }, { name: "Case studies", path: "/owners/case-studies" }];

export default function CasesIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHead crumbs={crumbs} eyebrow="Property management" title="Case studies." lead="Annual gross revenue, before and after." />
      <div className="wrap mt-12 grid gap-6 md:grid-cols-2">{CASES.map((c) => <CaseTeaser key={c.name} c={c} slug={caseSlug(c)} />)}</div>
      <OwnerClose />
    </>
  );
}
