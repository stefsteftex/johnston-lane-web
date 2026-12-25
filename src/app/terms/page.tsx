import type { Metadata } from "next";
import { staticMeta } from "@/data/meta";
import { CancellationPolicy } from "@/components/CancellationPolicy";
import { LegalBlock, Rich } from "@/components/LegalBlocks";
import { ACKNOWLEDGMENT, AGREEMENT_TITLE, SHORT_VERSION, parseAgreement } from "@/data/terms";

export const metadata: Metadata = staticMeta("/terms");

// Sections take turns between three paper tones so a long agreement reads as chapters, not one sheet.
const TONES = ["bg-white/70", "bg-stone/70", "bg-[#ece3d2]"];

export default function TermsPage() {
  const { welcome, sections } = parseAgreement();
  return (
    <>
      <section className="bg-night pb-20 pt-44 text-ivory">
        <div className="wrap">
          <p className="text-brass-light">Guest terms</p>
          <h1 className="display mt-3 max-w-5xl text-[clamp(2.4rem,5vw,4.4rem)]">{AGREEMENT_TITLE}</h1>
          <h2 className="mt-14 text-mist">The short version</h2>
          <dl className="mt-5 grid gap-px bg-brass/40 sm:grid-cols-2 lg:grid-cols-4">
            {SHORT_VERSION.map(([big, small]) => <div key={big} className="bg-ink p-6"><dt className="display text-2xl sheen-text">{big}</dt><dd className="mt-1 text-mist">{small}</dd></div>)}
          </dl>
        </div>
      </section>

      {(welcome.lines.length > 0 || welcome.items.length > 0) && (
        <section className="bg-olive py-14 text-ivory">
          <div className="wrap max-w-[80ch]">
            {welcome.lines.map((l) => <p key={l} className="my-2 text-lg"><Rich text={l} /></p>)}
            {welcome.items.length > 0 && <ul className="mt-4 space-y-2">{welcome.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-brass-light" /><span><Rich text={i} /></span></li>)}</ul>}
          </div>
        </section>
      )}

      <CancellationPolicy />

      <div className="wrap grid gap-14 py-20 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="sticky top-32 max-h-[75vh] space-y-2 overflow-y-auto border-l border-brass/60 pl-5 text-[0.9rem] text-olive">
            {sections.map((s) => <li key={s.id}><a className="hover:text-brass-deep" href={`#${s.id}`}>{s.n}. {s.title}</a></li>)}
          </ol>
        </nav>
        <article className="min-w-0 max-w-[78ch] space-y-6">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className={`scroll-mt-32 border-l-2 border-brass p-7 md:p-9 ${TONES[i % TONES.length]}`}>
              <h2 className="display flex items-baseline gap-4 text-3xl"><span className="text-5xl text-brass">{s.n}</span>{s.title}</h2>
              {s.blocks.map((b, k) => <LegalBlock key={k} b={b} />)}
            </section>
          ))}
        </article>
      </div>

      <section className="bg-ink py-20 text-ivory">
        <div className="wrap max-w-[80ch]">
          <h2 className="display text-3xl">Guest acknowledgment and electronic signature</h2>
          <p className="mt-5 text-mist">{ACKNOWLEDGMENT.replace(/^Guest Acknowledgment and Electronic Signature\.\s*/, "")}</p>
        </div>
      </section>
    </>
  );
}
