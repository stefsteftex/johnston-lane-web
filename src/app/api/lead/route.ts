import { NextResponse } from "next/server";
import { z } from "zod";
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
  projection: z.string().max(120).optional(),
});

/**
 * Keeps an owner's projection request. It is saved to the Upstash list "owner-leads" (newest first) and, when
 * LEAD_WEBHOOK_URL is set, also posted there as JSON (a Zoho Flow, Zapier or CRM web hook).
 * Answers saved: false when neither is set up, so the page can hand the request to the visitor's email instead.
 */
export async function POST(request: Request) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  const lead = { ...parsed.data, receivedAt: new Date().toISOString(), source: "instant-projection" };
  let saved = false;
  if (redis) {
    try { await redis.lpush("owner-leads", JSON.stringify(lead)); saved = true; } catch { /* fall through to the web hook */ }
  }
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
      if (res.ok) saved = true;
    } catch { /* reported through saved */ }
  }
  return NextResponse.json({ saved }, { headers: { "Cache-Control": "no-store" } });
}
