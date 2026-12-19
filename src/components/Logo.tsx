/** J|L monogram with the letter-spaced wordmark. Colour follows the surrounding text. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-4" aria-label="Johnston Lane">
      <span aria-hidden="true" className="display flex items-center text-[1.7rem] leading-none">
        J<span className="sheen mx-[0.28em] inline-block h-[1.35em] w-px" />L
      </span>
      {!compact && <span aria-hidden="true" className="wordmark hidden text-[0.82rem] sm:inline">Johnston Lane</span>}
    </span>
  );
}
