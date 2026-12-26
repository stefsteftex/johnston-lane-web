import "server-only";
import { accessToken, GuestyError } from "./auth";
import { retryDelay } from "./policy";

const API = "https://booking.guesty.com/api";
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** One call to the Booking Engine API, with a single token refresh on 401 and a bounded wait on 429. */
export async function guesty<T>(path: string, method: "GET" | "POST" = "GET", body?: unknown): Promise<T> {
  let token = await accessToken();
  let refreshed = false;
  for (let attempt = 0; attempt < 4; attempt++) {
    let response: Response;
    try {
      response = await fetch(`${API}${path}`, {
        method, cache: "no-store", signal: AbortSignal.timeout(25_000),
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json", "Content-Type": "application/json" },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
    } catch {
      throw new GuestyError(method === "POST" ? "We could not confirm the result. Please call us before trying again." : "Guesty is not responding. Please try again.");
    }
    if (response.status === 401 && !refreshed) { token = await accessToken(true); refreshed = true; continue; }
    if (response.status === 429 && attempt < 3) {
      const wait = retryDelay(response.headers, attempt, Date.now());
      if (!Number.isFinite(wait) || wait > 15_000) throw new GuestyError("Guesty is busy. Please try again shortly.");
      await pause(wait);
      continue;
    }
    if (!response.ok) {
      console.warn("Guesty request failed", { path: path.split("?")[0], status: response.status });
      if (response.status === 402) throw new GuestyError("The card was declined. Please check the details or use another card.", true);
      if (response.status === 409 || response.status === 422) throw new GuestyError("Those dates or that price are no longer available. Please check the dates again.", true);
      // Other 4xx answers are clear refusals. A 5xx answer leaves the outcome unknown.
      throw new GuestyError("Guesty is temporarily unavailable. Please try again or call us.", response.status >= 400 && response.status < 500);
    }
    return (await response.json()) as T;
  }
  throw new GuestyError("Guesty is busy. Please try again shortly.");
}
