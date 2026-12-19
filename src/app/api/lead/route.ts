import { NextResponse } from "next/server";
import { z } from "zod";
import { OWNERS_EMAIL, UPGRADES } from "@/data/owner-extras";
import { PROJECTION_MARKETS } from "@/data/projection-markets";
import { PHONES, SITE_URL } from "@/data/site";
import { projectHome } from "@/lib/projection";
import { projectionEmail } from "@/lib/projection-email";
import { redis } from "@/lib/redis";

export const dynamic = "force-dynamic";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z.string().trim().min(7, "Please enter a phone number.").max(40),
  address: z.string().trim().min(5, "Please enter the property address.").max(300),
  market: z.string().trim().max(60),
  bedrooms: z.number().int().min(1).max(20),
  bathrooms: z.number().min(1).max(20),
  amenities: z.array(z.string().max(60)).max(20),
  projection: z.string().max(160).optional(),
});

/**
 * Keeps an owner's projection request and emails them their projection.
 * - Email: sent through Resend when RESEND_API_KEY is set, from RESEND_FROM, with a blind copy to Homeowner Support.
 *   The figures in the email are worked out here on the server, not taken from the browser.
 * - Saved to the Upstash list "owner-leads" (newest first) when Upstash is set up.
 * - Posted as JSON to LEAD_WEBHOOK_URL when that is set (Zoho Flow, Zapier or a CRM web hook).
 * Answers saved: false when none of these worked, so the page can hand the request to the visitor's own email instead.
 */
export async function POST(request: Request) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  const d = parsed.data;
  const lead = { ...d, receivedAt: new Date().toISOString(), source: "instant-projection" };
  let saved = false, emailed = false;

  const key = process.env.RESEND_API_KEY;
  const market = PROJECTION_MARKETS.find((m) => m.key === d.market);
  if (key && market) {
    const total = UPGRADES.reduce((t, u) => t + u.weight, 0);
    const score = UPGRADES.filter((u) => d.amenities.includes(u.key)).reduce((t, u) => t + u.weight, 0) / total;
    const { subject, html } = projectionEmail({
      name: d.name, address: d.address, marketName: market.name, bedrooms: d.bedrooms, bathrooms: d.bathrooms, source: market.source,
      tips: UPGRADES.filter((u) => !d.amenities.includes(u.key)).map((u) => ({ name: u.name, tip: u.tip })), salesPhone: PHONES.sales.display, siteUrl: SITE_URL,
    }, projectHome(market, d.bedrooms, score));
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(10000),
        body: JSON.stringify({ from: process.env.RESEND_FROM || "Johnston Lane <projections@johnstonlane.com>", to: [d.email], bcc: [OWNERS_EMAIL], reply_to: OWNERS_EMAIL, subject, html }),
      });
      // The blind copy puts the request in front of Homeowner Support, so a sent email also counts as kept.
      if (res.ok) { emailed = true; saved = true; }
    } catch { /* reported through emailed */ }
  }
  if (redis) {
    try { await redis.lpush("owner-leads", JSON.stringify({ ...lead, emailed })); saved = true; } catch { /* fall through to the web hook */ }
  }
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, emailed }), signal: AbortSignal.timeout(8000) });
      if (res.ok) saved = true;
    } catch { /* reported through saved */ }
  }
  return NextResponse.json({ saved, emailed }, { headers: { "Cache-Control": "no-store" } });
}
