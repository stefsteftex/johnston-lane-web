import type { Metadata } from "next";
import Link from "next/link";
import { Rise } from "@/components/motion";
import { OWNERS_EMAIL, OWNER_PORTAL_URL } from "@/data/owner-extras";
import { PHONES } from "@/data/site";

export const metadata: Metadata = { title: "Owner portal", description: "Owner portal access and homeowner support at Johnston Lane.", robots: { index: false }, alternates: { canonical: "/owners/portal" } };

// Wording and order follow the owner portal page on johnstonlane.com.
export default function PortalPage() {
  return (
    <div className="wrap pb-20 pt-8">
      <nav aria-label="Breadcrumb" className="text-[0.9rem] text-olive">
        <Link href="/" className="link">Home</Link> / <Link href="/owners" className="link">Owners</Link> / <span aria-current="page">Owner portal</span>
      </nav>

      <section aria-labelledby="owner-portal-heading" className="grid gap-12 pt-16 md:pt-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div className="min-w-0">
          <p className="text-brass-deep">For our homeowners</p>
          <Rise as="h1" lines={["Owner portal."]} className="display mt-4 text-[clamp(3rem,8vw,7rem)]" />
          <p className="mt-8 max-w-xl text-xl text-olive">A dedicated place for Johnston Lane homeowners. Sign in to your Guesty owner portal below.</p>
          <div className="mt-12 border-t border-brass/60 pt-6">
            <p className="text-brass-deep">A personal point of contact</p>
            <p className="mt-4 max-w-xl text-olive">Our homeowner support team is here to help.</p>
          </div>
        </div>

        <div className="lift min-w-0 bg-ink p-6 text-ivory sm:p-10">
          <p className="text-brass-light">Portal access</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Welcome back.</h2>
          <p className="mt-5 text-mist">Sign in to your Guesty owner portal. Please contact us if you need assistance with your home.</p>
          <a href={OWNER_PORTAL_URL} className="btn btn-brass mt-8 w-full">Owner portal</a>
          <div className="mt-8 border-t border-ivory/15 pt-6">
            <h3 className="text-brass-light">Homeowner Support</h3>
            <a href={`tel:${PHONES.support.tel}`} className="link mt-3 inline-flex min-h-11 items-center">{PHONES.support.display}</a>
            <p><a href={`mailto:${OWNERS_EMAIL}`} className="link inline-block min-h-11 break-all py-2">{OWNERS_EMAIL}</a></p>
          </div>
        </div>
      </section>

      <section aria-labelledby="new-owner-heading" className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-brass/60 pt-8 md:mt-24 md:flex-row md:items-center">
        <div className="min-w-0">
          <h2 id="new-owner-heading" className="display text-3xl">Not yet part of Johnston Lane?</h2>
          <p className="mt-3 text-olive">Explore property management with our team.</p>
        </div>
        <Link href="/owners" className="btn btn-line shrink-0">Property management</Link>
      </section>
    </div>
  );
}
