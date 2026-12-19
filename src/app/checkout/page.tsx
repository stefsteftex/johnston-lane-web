import type { Metadata } from "next";
import Link from "next/link";
import { Checkout } from "@/components/Checkout";
import { PHONES } from "@/data/site";
import { getHome } from "@/lib/guesty/listings";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const checkIn = one("checkIn"), checkOut = one("checkOut"), guests = Math.max(1, Number(one("guests")) || 2);
  const { home, live } = await getHome(one("slug"));
  const valid = home?.listingId && live && DATE.test(checkIn) && DATE.test(checkOut) && checkOut > checkIn;
  return (
    <div className="pt-24">
      {valid
        ? <Checkout listingId={home.listingId!} name={home.name} place={home.place} checkIn={checkIn} checkOut={checkOut} guests={guests} />
        : (
          <div className="wrap max-w-2xl py-24">
            <h1 className="display text-5xl">Checkout is not ready for this stay.</h1>
            <p className="mt-5 text-olive">Choose a residence and dates first, or call Reservations at <a className="link" href={`tel:${PHONES.reservations.tel}`}>{PHONES.reservations.display}</a>.</p>
            <Link href="/stays" className="btn btn-brass mt-8">Find a stay</Link>
          </div>
        )}
    </div>
  );
}
