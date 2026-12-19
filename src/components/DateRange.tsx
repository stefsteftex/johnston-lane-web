"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

/** Dates are kept as YYYY-MM-DD strings in the guest's own calendar, never converted through UTC. */
const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const todayIso = () => { const t = new Date(); return iso(t.getFullYear(), t.getMonth(), t.getDate()); };
const parse = (s: string) => { const [y, m, d] = s.split("-").map(Number); return { y: y!, m: m! - 1, d: d! }; };
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["S", "M", "T", "W", "T", "F", "S"];

/** "Mar 14" for a date string, or the placeholder. */
export const shortDate = (s: string, empty = "Add date") => { if (!s) return empty; const { m, d } = parse(s); return `${SHORT[m]} ${d}`; };
export const nightsBetween = (a: string, b: string) => (a && b && b > a ? Math.round((Date.UTC(...ymd(b)) - Date.UTC(...ymd(a))) / 86_400_000) : 0);
function ymd(s: string): [number, number, number] { const { y, m, d } = parse(s); return [y, m, d]; }

type Props = {
  checkIn: string; checkOut: string; onChange: (checkIn: string, checkOut: string) => void;
  tone?: "glass" | "plain"; className?: string; labelClass?: string; valueClass?: string;
  /** Which edge the calendar lines up with: "right" for a box at the right of the page. */
  align?: "left" | "right";
};

/** Arrive and depart in one control: a calendar that opens beneath, two months wide on larger screens. */
export function DateRange({ checkIn, checkOut, onChange, className = "", labelClass = "", valueClass = "", align = "left" }: Props) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState("");
  const start = checkIn ? parse(checkIn) : parse(todayIso());
  const [view, setView] = useState({ y: start.y, m: start.m });
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const today = todayIso();

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", key); };
  }, [open]);

  const pick = (day: string) => {
    // First tap sets arrival; the second sets departure. Tapping before the arrival starts again from there.
    if (!checkIn || checkOut || day <= checkIn) { onChange(day, ""); return; }
    onChange(checkIn, day);
    setOpen(false);
  };
  const shift = (n: number) => setView((v) => { const m = v.m + n; return { y: v.y + Math.floor(m / 12), m: ((m % 12) + 12) % 12 }; });
  const nights = nightsBetween(checkIn, checkOut);
  const end = checkOut || (checkIn && hover > checkIn ? hover : "");

  return (
    <div ref={box} className={`relative ${className}`}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="grid w-full grid-cols-2 text-left">
        <span className="block pr-3"><span className={labelClass}>Arrive</span><span className={`block ${valueClass} ${checkIn ? "" : "opacity-60"}`}>{shortDate(checkIn)}</span></span>
        <span className="block pl-3"><span className={labelClass}>Depart</span><span className={`block ${valueClass} ${checkOut ? "" : "opacity-60"}`}>{shortDate(checkOut)}</span></span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id={id} role="dialog" aria-label="Choose your dates"
            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}
            className={`absolute top-full z-50 mt-3 w-[min(88vw,22rem)] bg-ivory p-5 text-ink shadow-[0_30px_60px_-24px_rgb(18_18_16/0.55)] ring-1 ring-brass/40 md:w-[42rem] ${align === "right" ? "right-0" : "left-0"}`}>
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => shift(-1)} aria-label="Previous month" className="flex h-10 w-10 items-center justify-center hover:text-brass-deep">‹</button>
              <p className="text-[0.95rem]" aria-live="polite">
                {!checkIn ? "Choose your arrival" : !checkOut ? "Now your departure" : `${nights} ${nights === 1 ? "night" : "nights"}`}
              </p>
              <button type="button" onClick={() => shift(1)} aria-label="Next month" className="flex h-10 w-10 items-center justify-center hover:text-brass-deep">›</button>
            </div>
            <div className="mt-3 grid gap-8 md:grid-cols-2">
              {[0, 1].map((k) => {
                const m = view.m + k, y = view.y + Math.floor(m / 12), mm = m % 12;
                const first = new Date(y, mm, 1).getDay();
                const count = new Date(y, mm + 1, 0).getDate();
                return (
                  <div key={k} className={k === 1 ? "hidden md:block" : ""}>
                    <p className="display text-center text-2xl">{MONTHS[mm]} {y}</p>
                    <div className="mt-3 grid grid-cols-7 text-center text-[0.7rem] tracking-[0.12em] text-olive" aria-hidden="true">{DAYS.map((d, i) => <span key={i}>{d}</span>)}</div>
                    <div className="mt-1 grid grid-cols-7" onMouseLeave={() => setHover("")}>
                      {Array.from({ length: first }, (_, i) => <span key={`b${i}`} />)}
                      {Array.from({ length: count }, (_, i) => {
                        const day = iso(y, mm, i + 1);
                        const past = day < today;
                        const edge = day === checkIn || day === end;
                        const between = checkIn && end && day > checkIn && day < end;
                        return (
                          <button key={day} type="button" disabled={past} onClick={() => pick(day)} onMouseEnter={() => setHover(day)}
                            aria-label={`${MONTHS[mm]} ${i + 1}, ${y}`} aria-pressed={edge}
                            className={`h-10 text-[0.92rem] transition-colors ${past ? "text-ink/25" : edge ? "bg-ink text-ivory" : between ? "bg-brass/15" : "hover:bg-brass/10"}`}>
                            {i + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
              <button type="button" className="link text-[0.9rem]" onClick={() => onChange("", "")}>Clear dates</button>
              <button type="button" className="btn btn-line min-h-10 px-5" onClick={() => setOpen(false)}>Done</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** A number chosen with minus and plus buttons, for guests. */
export function Stepper({ value, onChange, min = 1, max = 40, label, labelClass = "", valueClass = "" }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string; labelClass?: string; valueClass?: string }) {
  const btn = "flex h-9 w-9 shrink-0 items-center justify-center ring-1 ring-current/30 transition-opacity disabled:opacity-30";
  return (
    <div role="group" aria-label={label}>
      <span className={labelClass}>{label}</span>
      <div className="mt-1 flex items-center gap-3">
        <button type="button" className={btn} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <span className={`min-w-[2ch] text-center tabular-nums ${valueClass}`} aria-live="polite">{value}</span>
        <button type="button" className={btn} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
    </div>
  );
}
