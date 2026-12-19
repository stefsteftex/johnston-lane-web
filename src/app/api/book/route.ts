import { NextResponse } from "next/server";
import { z } from "zod";
import { GuestyError, guestyConfigured } from "@/lib/guesty/auth";
import { book, bookSchema } from "@/lib/guesty/booking";

export const dynamic = "force-dynamic";

// Only a GuestyPay token reaches this route. Card numbers never touch our server.
const schema = bookSchema.and(z.object({ shownTotal: z.number().positive() }));

export async function POST(request: Request) {
  if (!guestyConfigured()) return NextResponse.json({ error: "Online booking opens once Guesty is connected." }, { status: 503 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please complete every field and accept the terms." }, { status: 400 });
  try {
    const { shownTotal, ...input } = parsed.data;
    return NextResponse.json({ receipt: await book(input, shownTotal) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof GuestyError ? error.message : "We could not confirm the booking. Please call us before trying again." }, { status: 502 });
  }
}
