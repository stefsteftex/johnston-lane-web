import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/archivo";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import { HL_PIECES, HL_PURPOSE, HL_TRUST } from "@/data/hollands";

export const metadata: Metadata = {
  title: { absolute: "Hollands Atelier | The Verge collection" },
  description: "Two stones, set level in silver. Four pieces for anyone, worn every day and kept for good.",
  robots: { index: false },
};

const serif = "font-[family-name:var(--font-hl-serif)] font-light";
const btnSolid = "hl-cap inline-flex min-h-[3.4rem] items-center bg-hl-ink px-8 text-hl-bone transition-colors hover:bg-hl-emerald hover:text-hl-bone";
const btnLine = "hl-cap inline-flex min-h-[3.4rem] items-center border border-hl-ink px-7 transition-colors hover:border-hl-emerald hover:text-hl-emerald";

/** A picture still to come. Square, flat, labelled with the shot it needs. */
function Slot({ label, className, tone = "bg-[#e2d8c8] text-[#625a4c]" }: { label: string; className: string; tone?: string }) {
  return <div role="img" aria-label={label} className={`flex items-center justify-center p-6 text-center text-sm ${tone} ${className}`}>{label}</div>;
}

export default function HollandsPage() {
  return (
    <div className="bg-hl-bone font-[family-name:var(--font-hl-sans)] font-normal text-hl-ink antialiased [&_a]:no-underline">
      <p className="hl-cap bg-hl-dark px-4 py-[11px] text-center text-[0.6875rem] text-[#e9e1d4]">The Founding 100 · early access opens [DATE]</p>

      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-hl-rule px-6 py-6 md:px-12">
        <nav aria-label="Shop" className="hl-cap order-2 flex flex-[1_1_280px] gap-[30px] md:order-1">
          <a href="#shop" className="hover:text-hl-emerald">Shop</a>
          <a href="#story" className="hover:text-hl-emerald">The Twin Mark</a>
          <a href="#gift" className="hover:text-hl-emerald">Gifts</a>
        </nav>
        <Link href="/hollands" className="order-1 mx-auto flex flex-col items-center gap-1 md:order-2 md:mx-0" aria-label="Hollands Atelier, Texas">
          <span className={`${serif} text-[1.875rem] font-normal tracking-[0.22em]`}>HOLLANDS</span>
          <span className="text-[10px] tracking-[0.4em] text-hl-muted">ATELIER · TEXAS</span>
        </Link>
        <nav aria-label="Account" className="hl-cap order-3 flex flex-[1_1_280px] justify-end gap-[30px]">
          <a href="#" className="hover:text-hl-emerald">Search</a>
          <a href="#" className="hover:text-hl-emerald">Account</a>
          <a href="#" className="hover:text-hl-emerald">Bag (0)</a>
        </nav>
      </header>

      <section className="flex flex-wrap items-stretch">
        <div className="flex flex-[5_1_440px] flex-col justify-between gap-12 px-6 pb-[72px] pt-16 md:px-12 md:pt-24">
          <div className="flex flex-col gap-7">
            <p className="hl-cap text-hl-emerald">The Verge collection</p>
            <h1 className={`${serif} text-[clamp(3rem,6vw,4.75rem)] leading-none tracking-[-0.01em]`}>Made for the one <em>beside</em> you.</h1>
            <p className="max-w-[440px] text-lg leading-[1.65] text-hl-body">Two stones, set level in silver. Neither sits above the other. Four pieces for anyone, worn every day and kept for good.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a href="#shop" className={btnSolid}>Shop the collection</a>
            <a href="#story" className={btnLine}>Why two stones</a>
          </div>
        </div>
        <Slot label="Two hands, two people, the same Signet. Warm window light." className="min-h-[480px] flex-[7_1_560px] md:min-h-[760px]" />
      </section>

      <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] border-y border-hl-rule text-sm text-hl-body">
        {HL_TRUST.map((t) => (
          <li key={t.strong} className="border-hl-rule px-6 py-[22px] md:border-r md:px-12 md:last:border-r-0">
            <span className="font-semibold text-hl-ink">{t.strong}</span>{t.rest}
          </li>
        ))}
      </ul>

      <section id="story" className="flex flex-wrap bg-hl-dark text-hl-bone">
        <Slot label="Macro: black spinel and emerald, level with the silver" className="min-h-[420px] flex-[1_1_520px] md:min-h-[620px]" tone="bg-[#3a322b] text-[#b5a895]" />
        <div className="flex flex-[1_1_460px] flex-col justify-center gap-[26px] px-6 py-20 md:px-16 md:py-24">
          <p className="hl-cap text-hl-gold">The Twin Mark</p>
          <h2 className={`${serif} text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.05]`}>One dark, one bright. <em>Equal.</em></h2>
          <p className="max-w-[480px] text-[1.0625rem] leading-[1.7] text-[#ddd5c8]">A black spinel and a green emerald sit side by side, level with the metal. It stands for the people we stand beside: a partner, a brother, a best friend, the one who was there from the start.</p>
          <dl className="flex gap-10 border-t border-[#4a4038] pt-[18px] text-sm text-[#c9c0b2]">
            <div className="flex flex-col gap-1"><dt className={`${serif} text-[1.375rem] text-hl-bone`}>Black spinel</dt><dd>[what it stands for]</dd></div>
            <div className="flex flex-col gap-1"><dt className={`${serif} text-[1.375rem] text-hl-bone`}>Lab-grown emerald</dt><dd>[what it stands for]</dd></div>
          </dl>
        </div>
      </section>

      <section id="shop" className="flex flex-col gap-12 px-6 py-20 md:px-12 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className={`${serif} text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.05]`}>The Verge collection</h2>
          <p className="max-w-[400px] leading-[1.6] text-hl-body">Four pieces, one mark. Sized for every hand, wrist and ear.</p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-7">
          {HL_PIECES.map((name) => (
            <li key={name}>
              <a href="#" className="group flex flex-col gap-3.5">
                <Slot label={name} className="aspect-[4/5] transition-opacity group-hover:opacity-85" tone="bg-hl-sand text-[#625a4c]" />
                <span className={`${serif} text-2xl group-hover:text-hl-emerald`}>{name}</span>
                <span className="text-sm text-hl-muted">Silver or vermeil · [PRICE]</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="gift" className="mx-6 flex flex-wrap bg-hl-sand md:mx-12">
        <div className="flex flex-[1_1_440px] flex-col justify-center gap-[22px] px-6 py-16 md:px-14 md:py-20">
          <p className="hl-cap text-hl-emerald">The launch set</p>
          <h2 className={`${serif} text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.05]`}>Wear one. <em>Give one.</em></h2>
          <p className="max-w-[440px] text-[1.0625rem] leading-[1.65] text-hl-body">Two pieces in one box, one for you and one for the person beside you. [SET PRICE]</p>
          <a href="#" className={`${btnSolid} self-start`}>Build a set</a>
        </div>
        <Slot label="Open gift box, two pieces nested, linen and ribbon" className="min-h-[360px] flex-[1_1_520px] md:min-h-[520px]" tone="bg-[#d9ccb8] text-[#5f5547]" />
      </section>

      <section className="flex flex-col items-center gap-7 px-6 py-24 text-center md:px-12 md:py-32">
        <blockquote className={`${serif} max-w-[900px] text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.3]`}>“{HL_PURPOSE}”</blockquote>
        <p className="hl-cap text-hl-muted">[Founder name], founder</p>
      </section>

      <section className="flex flex-wrap items-end justify-between gap-10 border-t border-hl-rule px-6 py-20 md:px-12">
        <div className="flex max-w-[560px] flex-col gap-3">
          <h2 className={`${serif} text-[clamp(2rem,3.4vw,2.75rem)]`}>Join the Founding 100</h2>
          <p className="leading-[1.6] text-hl-body">The first hundred get the collection before anyone else, each piece numbered.</p>
        </div>
        <form className="flex flex-[0_1_540px] flex-wrap" aria-label="Join the Founding 100">
          <label htmlFor="hl-email" className="sr-only">Email address</label>
          <input id="hl-email" type="email" autoComplete="email" placeholder="Email address" className="min-h-14 flex-[1_1_280px] border border-hl-ink bg-[#fbf8f3] px-[18px] text-[0.9375rem] placeholder:text-hl-muted" />
          <button type="button" className="hl-cap min-h-14 bg-hl-ink px-[30px] text-hl-bone transition-colors hover:bg-hl-emerald">Join</button>
        </form>
      </section>

      <footer className="flex flex-wrap justify-between gap-6 bg-hl-dark px-6 py-14 text-sm text-[#c9c0b2] md:px-12">
        <span className={`${serif} text-[1.375rem] font-normal tracking-[0.22em] text-hl-bone`}>HOLLANDS</span>
        <span>Care · Sizing · Shipping · Contact</span>
        <span>Instagram · Pinterest</span>
      </footer>
    </div>
  );
}
