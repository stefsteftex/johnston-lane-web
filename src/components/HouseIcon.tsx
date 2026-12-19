/** A small house, drawn in the current text colour. */
export function HouseIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor"><path d="M12 2.6 1.8 11.4h2.7V21h5.6v-6h3.8v6h5.6v-9.6h2.7L12 2.6Z" /></svg>;
}
