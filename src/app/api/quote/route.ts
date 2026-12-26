import { NextResponse } from "next/server";
import { GuestyError, guestyConfigured } from "@/lib/guesty/auth";
import { makeQuote, staySchema } from "@/lib/guesty/booking";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!guestyConfigured()) return NextResponse.json({ error: "Live prices appear once Guesty is connected." }, { status: 503 });
  const parsed = staySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues.find((i) => i.path.length === 0)?.message ?? "Please check the dates and the number of guests." }, { status: 400 });
  try {
    return NextResponse.json({ quote: await makeQuote(parsed.data) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof GuestyError ? error.message : "We could not get a price. Please try again." }, { status: 502 });
  }
}
