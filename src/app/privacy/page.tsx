import type { Metadata } from "next";
import { LegalBlock } from "@/components/LegalBlocks";
import { PRIVACY_DATES, PRIVACY_TITLE, parsePrivacy } from "@/data/privacy";

export const metadata: Metadata = { title: "Privacy policy", description: "How Johnston Lane collects, uses and protects personal information.", alternates: { canonical: "/privacy" } };

const TONES = ["bg-white/70", "bg-stone/70", "bg-[#ece3d2]"];

export default function PrivacyPage() {
  const sections = parsePrivacy();
  return (
    <>
      <section className="bg-night pb-16 pt-44 text-ivory">
        <div className="wrap">
          <p className="text-brass-light">{PRIVACY_TITLE}</p>
          <h1 className="display mt-3 text-[clamp(2.6rem,6vw,5rem)]">Privacy policy</h1>
          <p className="mt-4 text-mist">{PRIVACY_DATES.replace(" · ", ". ")}</p>
        </div>
      </section>
      <article className="wrap max-w-[84ch] space-y-6 py-20">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className={`scroll-mt-32 border-l-2 border-brass p-7 md:p-9 ${TONES[i % TONES.length]}`}>
            <h2 className="display flex items-baseline gap-4 text-3xl"><span className="text-5xl text-brass">{s.n}</span>{s.title}</h2>
            {s.blocks.map((b, k) => <LegalBlock key={k} b={b} />)}
          </section>
        ))}
      </article>
    </>
  );
}
