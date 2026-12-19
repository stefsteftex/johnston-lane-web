import type { Metadata } from "next";
import Link from "next/link";
import { Rise } from "@/components/motion";
import { OWNERS_EMAIL, OWNER_PORTAL_URL } from "@/data/owner-extras";
import { PHONES } from "@/data/site";

export const metadata: Metadata = { title: "Owner portal", description: "Owner portal access and homeowner support at Johnston Lane.", robots: { index: false }, alternates: { canonical: "/owners/portal" } };

export default function PortalPage() {
  return (
    <section className="wrap grid gap-14 py-24 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <Rise as="h1" lines={["Owner portal."]} className="display text-[clamp(3rem,8vw,7rem)]" />
        <p className="mt-6 max-w-xl text-xl text-olive">A dedicated place for Johnston Lane homeowners. Sign in to your Guesty owner portal to see bookings and statements and to block personal dates.</p>
        <p className="mt-10 border-t border-brass/60 pt-6 text-olive">Not yet part of Johnston Lane? <Link className="link" href="/owners">Explore property management with our team.</Link></p>
      </div>
      <div className="lift bg-ink p-8 text-ivory md:p-10">
        <h2 className="display text-5xl">Welcome back.</h2>
        <p className="mt-4 text-mist">Sign in to your Guesty owner portal. Please contact us if you need help with your home.</p>
        <a href={OWNER_PORTAL_URL} className="btn btn-brass mt-8 w-full">Sign in to the owner portal</a>
        <div className="mt-10 border-t border-ivory/15 pt-6">
          <h3 className="text-brass-light">Homeowner Support</h3>
          <p className="mt-3"><a className="link" href={`tel:${PHONES.support.tel}`}>{PHONES.support.display}</a></p>
          <p className="mt-2"><a className="link break-all" href={`mailto:${OWNERS_EMAIL}`}>{OWNERS_EMAIL}</a></p>
        </div>
      </div>
    </section>
  );
}
