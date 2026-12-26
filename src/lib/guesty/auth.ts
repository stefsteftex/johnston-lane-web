import "server-only";
import { store, sharedStoreConfigured } from "../store";
import { DAY_MS, mayRequestToken, recentRequests, tokenUsable, type TokenState } from "./policy";

export class GuestyError extends Error {
  /** definite: Guesty answered with a clear refusal, so nothing was booked or charged and the guest may safely try again. */
  constructor(message: string, readonly definite = false) { super(message); }
}

const TOKEN_URL = "https://booking.guesty.com/oauth2/token";
const TOKEN_KEY = "guesty:token";
const TIMES_KEY = "guesty:token-requests";
const LOCK_KEY = "guesty:token-lock";
const BACKOFF_KEY = "guesty:token-backoff";

const id = () => (process.env.GUESTY_CLIENT_ID ?? "").trim();
const secret = () => (process.env.GUESTY_CLIENT_SECRET ?? "").trim();
export const guestyConfigured = () => Boolean(id() && secret());

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
let local: TokenState = null;

/**
 * One access token, shared by every server instance.
 * Guesty allows very few token requests a day, so: the token lives in the shared store, only one
 * instance may refresh at a time, every request to Guesty's token endpoint is counted, and a refusal
 * starts a back-off rather than a retry.
 */
export async function accessToken(force = false): Promise<string> {
  if (!guestyConfigured()) throw new GuestyError("Guesty keys are not set.");
  if (process.env.VERCEL_ENV === "production" && !sharedStoreConfigured) {
    throw new GuestyError("The shared token store is not set up, so live booking is switched off.");
  }
  for (let attempt = 0; attempt < 20; attempt++) {
    const now = Date.now();
    if (!force && tokenUsable(local, now)) return local!.token;
    const saved = await store.get<TokenState>(TOKEN_KEY);
    if (!force && tokenUsable(saved, now)) { local = saved; return saved!.token; }
    if (await store.get(BACKOFF_KEY)) throw new GuestyError("Guesty refused a token request recently. Waiting before trying again.");
    if (!(await store.claim(LOCK_KEY, 30))) { await pause(500); force = false; continue; }
    try {
      const times = recentRequests((await store.get<number[]>(TIMES_KEY)) ?? [], now);
      if (!mayRequestToken(times, now)) throw new GuestyError("Today's Guesty token allowance is used up.");
      await store.set(TIMES_KEY, [...times, now], DAY_MS / 1000);
      const response = await fetch(TOKEN_URL, {
        method: "POST", cache: "no-store", signal: AbortSignal.timeout(20_000),
        headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ grant_type: "client_credentials", scope: "booking_engine:api", client_id: id(), client_secret: secret() }),
      });
      if (!response.ok) {
        // Never retry blindly: each attempt spends one of the day's few requests.
        await store.set(BACKOFF_KEY, response.status, response.status === 429 ? 15 * 60 : 6 * 3600);
        console.warn("Guesty token request failed", { status: response.status });
        throw new GuestyError("Guesty did not issue an access token.");
      }
      const body = (await response.json()) as { access_token?: string; expires_in?: number };
      if (!body.access_token) throw new GuestyError("Guesty did not issue an access token.");
      const seconds = Math.min(body.expires_in ?? 86_400, 86_400);
      local = { token: body.access_token, expiresAt: now + seconds * 1000 };
      await store.set(TOKEN_KEY, local, seconds);
      return local.token;
    } finally {
      await store.del(LOCK_KEY);
    }
  }
  throw new GuestyError("Guesty is busy. Try again in a moment.");
}

/** What the shared store holds about the token. Reads only: it never asks Guesty for a token. */
export async function tokenStatus() {
  const now = Date.now();
  const [saved, backoff, times] = await Promise.all([store.get<TokenState>(TOKEN_KEY), store.get<number>(BACKOFF_KEY), store.get<number[]>(TIMES_KEY)]);
  return { held: tokenUsable(saved, now), expiresAt: saved?.expiresAt ?? null, backoff: backoff ?? null, requestsToday: recentRequests(times ?? [], now).length };
}
