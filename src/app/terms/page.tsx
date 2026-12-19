import Link from "next/link";
import { STATIC_META } from "@/data/meta";
import { Contents, Inline, Table } from "@/components/seo/Legal";
import { Faq, PageHead } from "@/components/seo/Parts";
import { ACKNOWLEDGMENT, AGREEMENT_TITLE, SHORT_VERSION, parseAgreement, type Block } from "@/data/terms";
import { GUESTS_EMAIL, PHONES } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ ...STATIC_META["/terms"], path: "/terms" });

const titleCase = (t: string) => t.toLowerCase().replace(/(^|\s)(\w)/g, (m) => m.toUpperCase()).replace(/\bAnd\b/g, "and").replace(/\bOf\b/g, "of").replace(/\bThe\b(?!^)/g, "the").replace(/\bTo\b/g, "to");

function BlockView({ b }: { b: Block }) {
  switch (b.k) {
    case "p": return <p><Inline text={b.text} /></p>;
    case "h3": return <h3 className="smallcaps pt-4 text-brass-deep">{b.text}</h3>;
    case "ul": return <ul className="list-disc space-y-3 pl-6 marker:text-brass">{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>;
    case "warn": return <div className="p-6 ring-2 ring-brass"><Inline text={b.text} /></div>;
    case "init": return <p className="smallcaps inline-flex min-h-8 items-center px-3 text-brass-deep ring-1 ring-brass/60">Initialed at signing</p>;
    case "table": return <Table head={b.head} rows={b.rows} />;
    default: return null;
  }
}

// Guest help answers and the cancellation policy, carried over from the Lovable GuestHelp component.
const HELP: [string, string][] = [
  ["Who can book?", "Guests 25 or older who agree to the rental terms."],
  ["How do payments work?", "A 50% deposit at booking and the balance before arrival, usually 30 days before. Door codes are sent only once the stay is paid in full."],
  ["Can I bring my dog?", "Many homes are pet friendly. Up to 2 dogs with approval, at $25 per dog per night."],
  ["Are the homes family friendly?", "Yes."],
  ["What are check-in and check-out times?", "Check-in is 4:00 PM and check-out is 10:00 AM, with contactless entry by smart lock or lockbox."],
  ["Who do I call for help?", `We're here 24/7: ${PHONES.reservations.display} or ${GUESTS_EMAIL}.`],
  ["Is the home cleaned before I arrive?", "Every home is cleaned and inspected before arrival."],
  ["Why trust Johnston Lane?", "Thousands of 5-star reviews and a 4.95+ average rating."],
];
const SPLIT = [
  { w: "Booked well ahead? Take your time.", r: "100% back", n: "Cancel 31 or more days before check-in and every dollar comes back when you book direct with us." },
  { w: "Booked closer in and instantly unsure? Sleep on it.", r: "24 hours", n: "Booked 15 to 30 days before check-in: you have 24 hours from the moment your booking reaches us to change your mind, no penalty." },
  { w: "After that, the home is yours.", r: "No refund", n: "From 30 days before check-in, we hold the residence for you alone and turn other guests away. The same goes for bookings made fewer than 15 days before check-in." },
  { w: "No-show, early exit or stay ended", r: "No refund", n: "" },
];

export default function Terms() {
  const { welcome, sections } = parseAgreement();
  return (
    <>
      <PageHead eyebrow={AGREEMENT_TITLE} title="The fine print." lead={<>Every guest signs this agreement before arrival. Questions: <a href={`tel:${PHONES.reservations.tel}`} className="link">{PHONES.reservations.display}</a> or <a href={`mailto:${GUESTS_EMAIL}`} className="link">{GUESTS_EMAIL}</a>, 24/7. How we handle your information: <Link href="/privacy" className="link">Privacy policy</Link>.</>} />
      <section aria-labelledby="short-h" className="wrap mt-14">
        <h2 id="short-h" className="smallcaps text-brass-deep">The short version</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{SHORT_VERSION.map(([t, d]) => <li key={t} className="bg-stone/50 p-5"><p className="smallcaps">{t}</p><p className="mt-2 text-[0.95rem] text-olive">{d}</p></li>)}</ul>
      </section>
      <Faq id="help" title="Guest help." items={HELP} />
      <section id="policies" aria-labelledby="policies-h" className="wrap mt-20 scroll-mt-28 border-t border-brass/50 pt-12">
        <p className="smallcaps text-brass-deep">Cancellation policy</p>
        <h2 id="policies-h" className="display mt-3 text-[clamp(2.2rem,4.5vw,3.8rem)]">Second thoughts? We planned for those.</h2>
        <p className="mt-4 max-w-2xl text-olive">Booking a getaway is exciting. Then you remember the dog sitter, the work trip, and your sister&apos;s wedding. It happens, so every direct booking with Johnston Lane comes with a way out.</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{SPLIT.map((s) => <li key={s.w} className="border-t-4 border-brass bg-stone/50 p-5"><p className="smallcaps text-olive">{s.w}</p><p className="display mt-2 text-4xl">{s.r}</p>{s.n && <p className="mt-1 text-[0.95rem] text-olive">{s.n}</p>}</li>)}</ol>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="bg-stone/50 p-6"><h3 className="smallcaps">Mandatory evacuation</h3><p className="mt-3 text-olive">A pro-rated refund or credit. Voluntary evacuations, watches, warnings and forecasts don&apos;t qualify.</p></article>
          <article className="bg-stone/50 p-6"><h3 className="smallcaps">If the home can&apos;t host you</h3><p className="mt-3 text-olive">A comparable home or a refund for unused nights.</p></article>
          <article className="bg-stone/50 p-6"><h3 className="smallcaps">Trip insurance</h3><p className="mt-3 text-olive">Strongly recommended: <a href="https://www.insuremytrip.com" target="_blank" rel="noopener noreferrer" className="link">InsureMyTrip</a> or <a href="https://www.withfaye.com" target="_blank" rel="noopener noreferrer" className="link">Faye</a>.</p></article>
          <article className="bg-stone/50 p-6"><h3 className="smallcaps">Booked somewhere else?</h3><p className="mt-3 text-olive">If you reserved through Airbnb, Vrbo or another site, their cancellation policy applies to your stay.</p></article>
        </div>
        <p className="mt-6 text-olive">The full agreement follows below.</p>
      </section>
      <div className="wrap mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 pb-28 lg:grid-cols-[300px_minmax(0,1fr)]">
        <Contents sections={sections.map((s) => ({ ...s, title: titleCase(s.title) }))} />
        <article id="agreement" className="max-w-3xl space-y-14 text-olive">
          <aside aria-label="Welcome" className="space-y-4 bg-stone/50 p-8">
            {welcome.lines.map((l) => <p key={l}><Inline text={l} /></p>)}
            <ul className="list-disc space-y-2 pl-6 marker:text-brass">{welcome.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </aside>
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-32 space-y-5">
              <h2 id={`${s.id}-h`} className="display text-[clamp(2.2rem,4.5vw,3.6rem)] text-ink"><span className="text-brass">{String(s.n).padStart(2, "0")}</span> {s.title}</h2>
              {s.blocks.map((b, i) => <BlockView key={i} b={b} />)}
            </section>
          ))}
          <section aria-labelledby="ack-h" className="space-y-4 bg-stone/50 p-8">
            <h2 id="ack-h" className="smallcaps text-brass-deep">Guest Acknowledgment and Electronic Signature</h2>
            <p>{ACKNOWLEDGMENT.replace(/^Guest Acknowledgment and Electronic Signature\.\s*/, "")}</p>
            <p className="text-ink">You sign this agreement electronically after booking, with initials on Sections 5, 7, 10 and 14. Your door codes arrive once it is signed.</p>
          </section>
        </article>
      </div>
    </>
  );
}
