import type { Metadata } from "next";
import { LegalBlock } from "@/components/LegalBlocks";
import { PRIVACY_DATES, PRIVACY_TITLE, parsePrivacy } from "@/data/privacy";

export const metadata: Metadata = { title: "Privacy policy", description: "How Johnston Lane collects, uses and protects personal information.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  const sections = parsePrivacy();
  return (
    <article className="wrap max-w-[80ch] pb-28 pt-44">
      <p className="text-brass-deep">{PRIVACY_TITLE}</p>
      <h1 className="display mt-3 text-[clamp(2.6rem,6vw,5rem)]">Privacy policy</h1>
      <p className="mt-4 text-olive">{PRIVACY_DATES.replace(" · ", ". ")}</p>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mt-14 scroll-mt-32 border-t border-brass/60 pt-6">
          <h2 className="display text-3xl">{s.n}. {s.title}</h2>
          {s.blocks.map((b, i) => <LegalBlock key={i} b={b} />)}
        </section>
      ))}
    </article>
  );
}
