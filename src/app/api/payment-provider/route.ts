import { NextResponse } from "next/server";
import { GuestyError, guestyConfigured } from "@/lib/guesty/auth";
import { paymentProvider } from "@/lib/guesty/booking";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const listingId = new URL(request.url).searchParams.get("listingId") ?? "";
  if (!guestyConfigured() || !/^[a-f\d]{24}$/i.test(listingId)) return NextResponse.json({ error: "Card payment is not available yet." }, { status: 503 });
  try {
    return NextResponse.json({ providerId: await paymentProvider(listingId) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof GuestyError ? error.message : "Card payment is not available. Please call us." }, { status: 502 });
  }
}
