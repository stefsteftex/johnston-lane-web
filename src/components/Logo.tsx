/** J|L monogram with the letter-spaced wordmark. Colour follows the surrounding text. */
export function Logo({ compact = false, onPhoto = false }: { compact?: boolean; onPhoto?: boolean }) {
  // Over a photograph the mark needs its own shadow to stay readable.
  const shadow = onPhoto ? "[text-shadow:0_1px_2px_rgb(0_0_0/0.7),0_4px_22px_rgb(0_0_0/0.6)]" : "";
  return (
    <span className={`inline-flex items-center gap-5 ${shadow}`} aria-label="Johnston Lane">
      <span aria-hidden="true" className="flex items-center font-[family-name:var(--font-display)] text-[2.6rem] leading-none font-medium">
        J<span className="sheen mx-[0.26em] inline-block h-[1.3em] w-[2px] shadow-[0_0_10px_rgb(0_0_0/0.35)]" />L
      </span>
      {!compact && <span aria-hidden="true" className="wordmark hidden text-[1.12rem] font-semibold sm:inline">Johnston Lane</span>}
    </span>
  );
}
