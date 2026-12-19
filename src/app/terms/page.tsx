import type { Metadata } from "next";
import { LegalBlock } from "@/components/LegalBlocks";
import { ACKNOWLEDGMENT, AGREEMENT_TITLE, SHORT_VERSION, parseAgreement } from "@/data/terms";

export const metadata: Metadata = { title: "Guest rental agreement", description: "The Johnston Lane guest rental agreement and guest terms.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  const { welcome, sections } = parseAgreement();
  return (
    <div className="wrap grid gap-14 pb-28 pt-44 lg:grid-cols-[16rem_1fr]">
      <nav aria-label="Sections" className="hidden lg:block">
        <ol className="sticky top-32 max-h-[75vh] space-y-2 overflow-y-auto text-[0.9rem] text-olive">
          {sections.map((s) => <li key={s.id}><a className="hover:text-brass-deep" href={`#${s.id}`}>{s.n}. {s.title}</a></li>)}
        </ol>
      </nav>
      <article className="max-w-[72ch]">
        <h1 className="display text-[clamp(2.4rem,5vw,4rem)]">{AGREEMENT_TITLE}</h1>
        <dl className="mt-12 grid gap-px bg-ink/10 sm:grid-cols-2">
          {SHORT_VERSION.map(([big, small]) => <div key={big} className="bg-ivory p-5"><dt className="display text-2xl">{big}</dt><dd className="text-olive">{small}</dd></div>)}
        </dl>
        {(welcome.lines.length > 0 || welcome.items.length > 0) && (
          <div className="lift mt-12 bg-stone/70 p-7">
            {welcome.lines.map((l) => <p key={l} className="my-2">{l}</p>)}
            {welcome.items.length > 0 && <ul className="mt-3 space-y-2">{welcome.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-brass" /><span>{i}</span></li>)}</ul>}
          </div>
        )}
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-14 scroll-mt-32 border-t border-brass/60 pt-6">
            <h2 className="display text-3xl">{s.n}. {s.title}</h2>
            {s.blocks.map((b, i) => <LegalBlock key={i} b={b} />)}
          </section>
        ))}
        <section className="mt-14 border-t border-brass/60 pt-6">
          <h2 className="display text-3xl">Guest acknowledgment and electronic signature</h2>
          <p className="my-4">{ACKNOWLEDGMENT.replace(/^Guest Acknowledgment and Electronic Signature\.\s*/, "")}</p>
        </section>
      </article>
    </div>
  );
}
