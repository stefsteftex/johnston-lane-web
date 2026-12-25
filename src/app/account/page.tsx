import type { Metadata } from "next";
import Link from "next/link";
import { AccountPanel, SignIn } from "@/components/AccountPanel";
import { Rise } from "@/components/motion";
import { PHONES } from "@/data/site";
import { accountsReady, getAccount } from "@/lib/account/server";
import { getCatalog } from "@/lib/guesty/listings";

export const metadata: Metadata = { title: "Guest account", description: "Sign in to your Johnston Lane guest account, see your saved homes, or delete your account.", robots: { index: false }, alternates: { canonical: "/account" } };
export const dynamic = "force-dynamic";

const PRIVACY_EMAIL = "guests@southernsandspmg.com"; // The address the privacy policy gives for data requests.

export default async function AccountPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { save } = await searchParams;
  const ready = accountsReady();
  let account = null, failed = false;
  try { account = await getAccount(); } catch (error) { failed = true; console.warn("Account page could not read the store", error instanceof Error ? error.message : error); }
  const homes = account?.saved.length ? (await getCatalog()).homes.filter((h) => account.saved.includes(h.slug)).map((h) => ({ slug: h.slug, name: h.name, place: h.place })) : [];
  return (
    <div className="wrap pb-24 pt-40">
      <p className="text-brass-deep">For our guests</p>
      <Rise as="h1" lines={["Your account."]} className="display mt-4 text-[clamp(3rem,8vw,7rem)]" />
      <div className="mt-10">
        {!ready ? <p className="max-w-xl text-lg text-olive">Online guest accounts are not open yet. You do not need one to <Link href="/stays" className="link">find a stay</Link>.</p>
          : failed ? <p role="alert" className="max-w-xl text-lg text-olive">We cannot open accounts right now. Please try again in a few minutes.</p>
          : account ? <AccountPanel key={account.email} email={account.email} name={account.name} homes={homes} />
          : <SignIn save={typeof save === "string" && /^[a-z0-9-]{1,120}$/.test(save) ? save : undefined} />}
      </div>
      <section aria-labelledby="data-h" className="mt-16 max-w-2xl border-t border-brass/60 pt-8">
        <h2 id="data-h" className="display text-3xl">Your information</h2>
        <p className="mt-4 text-olive">To see, correct or delete the information we hold about you, including an account from our earlier website, email <a href={`mailto:${PRIVACY_EMAIL}`} className="link break-all">{PRIVACY_EMAIL}</a> or call <a href={`tel:${PHONES.reservations.tel}`} className="link whitespace-nowrap">{PHONES.reservations.display}</a>. Our <Link href="/privacy" className="link">privacy policy</Link> explains your rights.</p>
      </section>
    </div>
  );
}
