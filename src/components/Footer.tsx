import Link from "next/link";
import { PHONES, RESERVATIONS_EMAIL } from "@/data/site";
import { accountsReady } from "@/lib/account/server";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-night text-ivory">
      <div className="hairline" />
      <div className="wrap grid gap-12 py-20 md:grid-cols-[1.2fr_1.5fr_1fr]">
        <div>
          <Logo />
          <p className="display mt-8 max-w-[18ch] text-4xl text-mist">Your portal for private residential rentals.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 text-[0.95rem]">
          <div className="flex flex-col gap-3">
            <Link href="/stays" className="hover:text-brass-light">Residences</Link>
            <Link href="/destinations" className="hover:text-brass-light">Destinations</Link>
            <Link href="/guide" className="hover:text-brass-light">Local guides</Link>
            <Link href="/notes" className="hover:text-brass-light">Journal</Link>
            <Link href="/about" className="hover:text-brass-light">Our story</Link>
            <Link href="/team" className="hover:text-brass-light">Team</Link>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/owners" className="hover:text-brass-light">For owners</Link>
            <Link href="/owners/projector" className="hover:text-brass-light">Instant Property Rental Projection</Link>
            <Link href="/owners/portal" className="hover:text-brass-light">Owner portal</Link>
            {accountsReady() && <Link href="/account" className="hover:text-brass-light">Guest account</Link>}
            <Link href="/terms" className="hover:text-brass-light">Guest agreement</Link>
            <Link href="/privacy" className="hover:text-brass-light">Privacy</Link>
          </div>
        </nav>
        <ul className="flex flex-col gap-3 text-[0.95rem]">
          {Object.values(PHONES).map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="hover:text-brass-light">{p.label} {p.display}</a></li>)}
          <li><a href={`mailto:${RESERVATIONS_EMAIL}`} className="break-all hover:text-brass-light">{RESERVATIONS_EMAIL}</a></li>
          <li className="text-mist">Galveston, TX 77554</li>
        </ul>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-ivory/10 py-6 text-sm text-mist">
        <p>Johnston Lane, <Link href="/welcome" className="hover:text-brass-light">formerly Southern Sands</Link>.</p>
        <p>Founded by Jason Johnston and Mark Lane.</p>
      </div>
    </footer>
  );
}
