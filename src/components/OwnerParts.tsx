"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { OWNERS_EMAIL, OWNER_PORTAL_URL } from "@/data/owner-extras";
import { PHONES } from "@/data/site";

const LINKS = [
  { href: "/owners", label: "Overview" },
  { href: "/owners/management", label: "What we do" },
  { href: "/owners/projector", label: "Instant projection" },
  { href: "/owners/case-studies", label: "Case studies" },
  { href: "/owners/pricing", label: "Pricing" },
];

/** The owner section's own menu, with the portal sign-in always one click away. */
export function OwnerNav() {
  const path = usePathname();
  return (
    <nav aria-label="For owners" className="sticky top-24 z-30 border-b border-brass/40 bg-ivory/90 backdrop-blur-md">
      <div className="wrap flex items-center gap-2 overflow-x-auto py-3">
        {LINKS.map((l) => {
          const on = l.href === "/owners" ? path === "/owners" : path.startsWith(l.href);
          return <Link key={l.href} href={l.href} aria-current={on ? "page" : undefined} className={`shrink-0 px-4 py-2 text-[0.9rem] transition-colors ${on ? "bg-ink text-ivory" : "hover:text-brass-deep"}`}>{l.label}</Link>;
        })}
        <a href={OWNER_PORTAL_URL} className="btn btn-line ml-auto min-h-10 shrink-0 px-5">Owner portal sign in</a>
      </div>
    </nav>
  );
}

export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl">
            {q}<span aria-hidden="true" className="text-2xl text-brass transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-4 max-w-[70ch] text-olive">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Asks Sales for a free projection. Opens the visitor's own email with the details filled in; nothing is stored. */
export function EstimateForm({ context = "" }: { context?: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form aria-label="Ask for a free revenue projection" className="lift space-y-5 bg-white/70 p-7 ring-1 ring-brass/40"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const g = (key: string) => String(f.get(key) ?? "");
        const body = encodeURIComponent(`Name: ${g("name")}\nEmail: ${g("email")}\nPhone: ${g("phone")}\nProperty: ${g("address")}\n${context ? `\n${context}\n` : ""}\n${g("message")}`);
        window.location.href = `mailto:${OWNERS_EMAIL}?subject=${encodeURIComponent("Revenue projection request")}&body=${body}`;
        setSent(true);
      }}>
      <h3 className="display text-3xl">Free revenue projection</h3>
      <label className="block"><span className="smallcaps text-olive">Name</span><input name="name" required autoComplete="name" className="field" /></label>
      <label className="block"><span className="smallcaps text-olive">Email</span><input name="email" type="email" required autoComplete="email" className="field" /></label>
      <label className="block"><span className="smallcaps text-olive">Phone</span><input name="phone" type="tel" autoComplete="tel" className="field" /></label>
      <label className="block"><span className="smallcaps text-olive">Property address</span><input name="address" autoComplete="street-address" className="field" /></label>
      <label className="block"><span className="smallcaps text-olive">Anything we should know</span><textarea name="message" rows={3} className="field" /></label>
      <button type="submit" className="btn btn-brass w-full">Send my request</button>
      {sent && <p role="status" className="text-[0.95rem] text-brass-deep">Your email app should open with the request ready to send.</p>}
      <p className="text-sm text-olive">Or call Sales at <a className="link" href={`tel:${PHONES.sales.tel}`}>{PHONES.sales.display}</a>.</p>
    </form>
  );
}
