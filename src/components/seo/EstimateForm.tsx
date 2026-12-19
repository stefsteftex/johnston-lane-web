"use client";

import { useState } from "react";
import { OWNERS_EMAIL } from "@/data/site";

/** Free revenue estimate: opens the owner's email app with the request ready to send (as on the Lovable site). */
export function EstimateForm() {
  const [sent, setSent] = useState(false);
  return (
    <form aria-label="Get a revenue estimate" className="space-y-5 bg-stone/60 p-7" onSubmit={(e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const g = (key: string) => String(f.get(key) ?? "");
      const body = encodeURIComponent(`Name: ${g("name")}\nEmail: ${g("email")}\nPhone: ${g("phone")}\nProperty: ${g("address")}\n\n${g("message")}`);
      window.location.href = `mailto:${OWNERS_EMAIL}?subject=${encodeURIComponent("Revenue estimate request")}&body=${body}`;
      setSent(true);
    }}>
      <p className="smallcaps">Free revenue estimate</p>
      <label className="block text-[0.9rem] text-olive">Name *<input name="name" required autoComplete="name" className="field" /></label>
      <label className="block text-[0.9rem] text-olive">Email *<input name="email" type="email" required autoComplete="email" className="field" /></label>
      <label className="block text-[0.9rem] text-olive">Phone<input name="phone" type="tel" autoComplete="tel" className="field" /></label>
      <label className="block text-[0.9rem] text-olive">Property address<input name="address" autoComplete="street-address" className="field" /></label>
      <label className="block text-[0.9rem] text-olive">Message<textarea name="message" rows={3} className="field" /></label>
      <button type="submit" className="btn btn-ink w-full">Get my estimate</button>
      {sent && <p role="status" className="text-brass-deep">Your email app should open with your request ready to send.</p>}
    </form>
  );
}
