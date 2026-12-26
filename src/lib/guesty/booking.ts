import "server-only";
import { z } from "zod";
import { store } from "../store";
import { GuestyError } from "./auth";
import { guesty } from "./client";
import { summarizeQuote, type QuoteSummary, type RawQuote } from "./policy";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const staySchema = z.object({
  listingId: z.string().regex(/^[a-f\d]{24}$/i),
  checkIn: isoDate, checkOut: isoDate,
  guests: z.number().int().min(1).max(60),
}).refine((s) => s.checkOut > s.checkIn, "Choose a departure after the arrival.");
export type Stay = z.infer<typeof staySchema>;

export const guestSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30),
});
export const bookSchema = z.object({
  quoteId: z.string().min(1).max(200),
  planId: z.string().min(1).max(200),
  ccToken: z.string().min(1).max(1000),
  accepted: z.literal(true),
  guest: guestSchema,
});

/** A live price for the dates. Never cached. */
export async function makeQuote(stay: Stay): Promise<QuoteSummary> {
  const raw = await guesty<RawQuote>("/reservations/quotes", "POST", {
    listingId: stay.listingId, checkInDateLocalized: stay.checkIn, checkOutDateLocalized: stay.checkOut, guestsCount: stay.guests,
  });
  const quote = summarizeQuote(raw);
  if (!quote) throw new GuestyError("We could not confirm the full price. Please try again or call us.");
  return quote;
}

/** The GuestyPay provider the card form must use for this listing. */
export async function paymentProvider(listingId: string) {
  const provider = await guesty<{ _id?: string; providerType?: string; paymentProcessorName?: string }>(`/listings/${listingId}/payment-provider`);
  if (!provider._id || !/guesty/i.test(`${provider.providerType ?? ""} ${provider.paymentProcessorName ?? ""}`)) {
    throw new GuestyError("Online card payment is not set up for this residence. Please call us to book.");
  }
  return provider._id;
}

/**
 * Instant booking from a quote. The price is read back from Guesty first, so the guest is never
 * charged a figure that differs from the one on screen, and each quote can be submitted once.
 */
export async function book(input: z.infer<typeof bookSchema>, shownTotal: number) {
  const current = summarizeQuote(await guesty<RawQuote>(`/reservations/quotes/${encodeURIComponent(input.quoteId)}`), input.planId);
  if (!current || Date.parse(current.expiresAt) <= Date.now()) throw new GuestyError("This price has expired. Please check the dates again.");
  if (Math.abs(current.total - shownTotal) > 0.005) throw new GuestyError("The price changed while you were checking out. Please review the new total.");
  if (!(await store.claim(`guesty:submitted:${input.quoteId}`, 86_400))) {
    throw new GuestyError("This booking was already submitted. Please call us before trying again.");
  }
  const guard = `guesty:submitted:${input.quoteId}`;
  let result: { status?: string; confirmationCode?: string; _id?: string };
  try {
    result = await guesty(`/reservations/quotes/${encodeURIComponent(input.quoteId)}/instant`, "POST", {
      ratePlanId: input.planId, ccToken: input.ccToken, guest: input.guest,
      policy: { termsAndConditions: { isAccepted: true, dateOfAcceptance: new Date().toISOString() }, marketing: { isAccepted: false } },
    });
  } catch (error) {
    // A clear refusal, such as a declined card, booked nothing: let the guest try again with another card.
    // When the outcome is unknown the guard stays, so a second attempt can never book the stay twice.
    if (error instanceof GuestyError && error.definite) await store.del(guard).catch(() => {});
    throw error;
  }
  if (result.status !== "confirmed") throw new GuestyError("We could not confirm the booking. Please call us before trying again.");
  return { code: result.confirmationCode ?? result._id ?? "", total: current.total, currency: current.currency };
}
