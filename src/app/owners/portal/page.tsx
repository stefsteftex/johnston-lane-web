import Link from "next/link";
import { PageHead } from "@/components/seo/Parts";
import { OWNERS_EMAIL, PHONES } from "@/data/site";
import { pageMeta } from "@/lib/seo";

// Utility page for current owners: reachable, never indexed (as on the Lovable site).
export const metadata = pageMeta({ title: "Owner portal | Johnston Lane", description: "Owner portal access and homeowner support at Johnston Lane.", path: "/owners/portal", noindex: true });

export default function OwnerPortal() {
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Owners", path: "/owners" }, { name: "Owner portal", path: "/owners/portal" }]} eyebrow="For our homeowners" title="Owner portal." lead="A dedicated place for Johnston Lane homeowners. Sign in to your Guesty owner portal below." />
      <section className="wrap mt-12 grid gap-12 pb-24 lg:grid-cols-2">
        <div className="bg-stone/60 p-8">
          <p className="smallcaps text-brass-deep">Portal access</p>
          <h2 className="display mt-5 text-5xl">Welcome back.</h2>
          <p className="mt-5 text-olive">Sign in to your Guesty owner portal. Please contact us if you need assistance with your home.</p>
          <a href="https://southernsandspropertymanagementgroupllc.guestyowners.com/login" className="btn btn-ink mt-8">Owner portal</a>
          <h3 className="smallcaps mt-10">Homeowner Support</h3>
          <p className="mt-3"><a href={`tel:${PHONES.support.tel}`} className="link">{PHONES.support.display}</a></p>
          <p className="mt-2"><a href={`mailto:${OWNERS_EMAIL}`} className="link break-all">{OWNERS_EMAIL}</a></p>
        </div>
        <div className="self-end">
          <h2 className="display text-3xl">Not yet part of Johnston Lane?</h2>
          <p className="mt-3 text-olive">Explore property management with our team.</p>
          <Link href="/owners" className="btn btn-line mt-6">Property management</Link>
        </div>
      </section>
    </>
  );
}
