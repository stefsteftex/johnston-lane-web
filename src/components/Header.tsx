"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PHONES } from "@/data/site";
import { Logo } from "./Logo";

const NAV = [
  { href: "/stays", label: "Residences" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "Our story" },
  { href: "/team", label: "Team" },
  { href: "/guide", label: "Guide" },
  { href: "/owners", label: "For owners" },
];

export function Header() {
  const path = usePathname();
  const overPhoto = path === "/" || path === "/welcome" || path === "/about" || path === "/terms" || path === "/privacy" || /^\/destinations\/[^/]+$/.test(path); // Town and amenity pages below a destination open on plain ivory.
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    const first = requestAnimationFrame(on);
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(first); window.removeEventListener("scroll", on); };
  }, []);
  const clear = overPhoto && !scrolled && !open;
  // The home page keeps a solid black bar, so the logo and menu always read clearly over the photographs.
  const black = path === "/" && !open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ${black ? "bg-night text-ivory shadow-[0_1px_0_rgb(156_122_69/0.45)]" : clear ? "text-ivory" : "bg-ivory/85 text-ink shadow-[0_1px_0_rgb(156_122_69/0.35)] backdrop-blur-md"}`}>
      <div className="wrap flex h-24 items-center justify-between gap-6">
        <Link href="/" className="shrink-0"><Logo onPhoto={clear || black} /></Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex 2xl:gap-9">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}
              className="group relative whitespace-nowrap py-2 text-[0.78rem] tracking-[0.14em] uppercase">
              {n.label}
              <span aria-hidden="true" className={`sheen absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-500 ${path.startsWith(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <Link href="/owners/portal" className="hidden text-[0.95rem] hover:text-brass-light 2xl:inline">Owner portal</Link>
          <a href={`tel:${PHONES.reservations.tel}`} className="hidden whitespace-nowrap text-[0.95rem] 2xl:inline">{PHONES.reservations.display}</a>
          <Link href="/stays" className={`btn hidden whitespace-nowrap sm:inline-flex ${black ? "btn-brass" : clear ? "btn-glass" : "btn-ink"}`}>Find a stay</Link>
          <button type="button" className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] xl:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <span className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <div id="mobile-nav" hidden={!open} className="max-h-[calc(100svh-6rem)] overflow-y-auto border-t border-brass/30 bg-ivory text-ink xl:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-4">
          {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="display border-b border-ink/10 py-4 text-3xl">{n.label}</Link>)}
          <Link href="/owners/portal" onClick={() => setOpen(false)} className="display border-b border-ink/10 py-4 text-3xl">Owner portal</Link>
          <a href={`tel:${PHONES.reservations.tel}`} className="py-5">Reservations {PHONES.reservations.display}</a>
        </nav>
      </div>
    </header>
  );
}
