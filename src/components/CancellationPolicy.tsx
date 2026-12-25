const STEPS: { when: string; refund: string; note?: string }[] = [
  { when: "Booked well ahead? Take your time.", refund: "100% back", note: "Cancel 31 or more days before check-in and every dollar comes back when you book direct with us." },
  { when: "Booked closer in and instantly unsure? Sleep on it.", refund: "24 hours", note: "Booked 15 to 30 days before check-in: you have 24 hours from the moment your booking reaches us to change your mind, no penalty." },
  { when: "After that, the home is yours.", refund: "No refund", note: "From 30 days before check-in, we hold the residence for you alone and turn other guests away. The same goes for bookings made fewer than 15 days before check-in." },
  { when: "No-show, early exit or stay ended", refund: "No refund" },
];

/** The cancellation policy in plain words. The agreement in src/data/terms.ts, Section 5, is the version that binds. */
export function CancellationPolicy() {
  return (
    <section id="policies" className="scroll-mt-32 pt-20">
      <div className="wrap">
        <p className="text-brass-deep">Cancellation policy</p>
        <h2 className="display mt-3 text-[clamp(2.2rem,4.5vw,3.8rem)]">Second thoughts? We planned for those.</h2>
        <p className="mt-5 max-w-2xl text-lg text-olive">Booking a getaway is exciting. Then you remember the dog sitter, the work trip, and your sister&apos;s wedding. It happens, so every direct booking with Johnston Lane comes with a way out.</p>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => <li key={s.when} className="border-t-2 border-brass bg-white/70 p-6"><p className="text-olive">{s.when}</p><p className="display mt-2 text-4xl">{s.refund}</p>{s.note && <p className="mt-2 text-[0.95rem] text-olive">{s.note}</p>}</li>)}
        </ol>
        <p className="mt-6 max-w-2xl text-olive">Booked somewhere else? If you reserved through Airbnb, Vrbo or another site, their cancellation policy applies to your stay. The full agreement follows below.</p>
      </div>
    </section>
  );
}
