// Pure rules for Guesty's limits, kept free of imports so they can be tested on their own.

/** Guesty documents three token renewals per 24 hours. Build to the lower figure. */
export const TOKEN_REQUESTS_PER_DAY = 3;
export const DAY_MS = 86_400_000;
/** Refresh this long before the token expires. */
export const REFRESH_MARGIN_MS = 5 * 60_000;

export type TokenState = { token: string; expiresAt: number } | null;

export function tokenUsable(state: TokenState, now: number) {
  return Boolean(state && state.token && state.expiresAt - REFRESH_MARGIN_MS > now);
}

/** Request times inside the last 24 hours. */
export function recentRequests(times: number[], now: number) {
  return times.filter((t) => now - t < DAY_MS);
}

/** May this instance ask Guesty for a new token right now? */
export function mayRequestToken(times: number[], now: number) {
  return recentRequests(times, now).length < TOKEN_REQUESTS_PER_DAY;
}

/** How long to wait after a 429, from Guesty's own headers where present. */
export function retryDelay(headers: { get(name: string): string | null }, attempt: number, now: number) {
  const retry = headers.get("retry-after");
  if (retry) {
    const seconds = Number(retry);
    return Math.max(0, Number.isFinite(seconds) ? seconds * 1000 : Date.parse(retry) - now);
  }
  return Math.min(8000, 1000 * 2 ** attempt);
}

type Money = { fareAccommodationAdjusted?: number; fareAccommodation?: number; fareCleaning?: number; totalTaxes?: number; subTotalPrice?: number; hostPayout?: number; currency?: string; invoiceItems?: { title?: string; amount?: number }[] };
export type RawQuote = { _id?: string; expiresAt?: string; rates?: { ratePlans?: { _id?: string; money?: Money; ratePlan?: { _id?: string; money?: Money } }[] } };
export type QuoteSummary = { id: string; planId: string; expiresAt: string; nightly: number; cleaning: number; taxes: number; other: number; total: number; currency: string; lines: { title: string; amount: number }[] };

/**
 * Turns Guesty's quote into the figures a guest sees. Guesty's guide names hostPayout as the amount the guest is charged,
 * so that is the total. Without it the total is every invoice line, since the subtotal leaves out added taxes.
 */
export function summarizeQuote(raw: RawQuote, planId?: string): QuoteSummary | null {
  const plans = raw.rates?.ratePlans ?? [];
  const plan = planId ? plans.find((p) => (p.ratePlan?._id ?? p._id) === planId) : plans[0];
  const m = plan?.ratePlan?.money ?? plan?.money;
  const id = plan?.ratePlan?._id ?? plan?._id;
  if (!raw._id || !raw.expiresAt || !id || !m || !m.currency || !Number.isFinite(m.subTotalPrice)) return null;
  const nightly = m.fareAccommodationAdjusted ?? m.fareAccommodation ?? 0;
  const cleaning = m.fareCleaning ?? 0;
  const taxes = m.totalTaxes ?? 0;
  const items = (m.invoiceItems ?? []).filter((i) => Number.isFinite(i.amount));
  const sum = items.length ? items.reduce((s, i) => s + (i.amount ?? 0), 0) : (m.subTotalPrice ?? 0) + taxes;
  const total = Math.round((Number.isFinite(m.hostPayout) && m.hostPayout! > 0 ? m.hostPayout! : sum) * 100) / 100;
  return {
    id: raw._id, planId: id, expiresAt: raw.expiresAt, nightly, cleaning, taxes,
    other: Math.round((total - nightly - cleaning - taxes) * 100) / 100,
    total, currency: m.currency,
    lines: items.map((i) => ({ title: i.title ?? "Fee", amount: i.amount ?? 0 })),
  };
}
