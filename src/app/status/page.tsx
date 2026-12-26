import type { Metadata } from "next";
import { redis } from "@/lib/redis";
import { guestyConfigured, tokenStatus } from "@/lib/guesty/auth";
import { getCatalog } from "@/lib/guesty/listings";

export const metadata: Metadata = { title: "Site status", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Check = { name: string; ok: boolean; detail: string };
const has = (name: string) => Boolean((process.env[name] ?? "").trim());
/** Error text with any web address or long token-like run removed, so nothing secret can reach the page. */
const safe = (error: unknown) => (error instanceof Error ? error.message : String(error)).replace(/https?:\/\/\S+/g, "[address]").replace(/[A-Za-z0-9_\-=]{24,}/g, "[hidden]").slice(0, 200);
const within = <T,>(work: Promise<T>, ms: number) => Promise.race([work, new Promise<never>((_, no) => setTimeout(() => no(new Error(`No answer within ${ms / 1000} seconds`)), ms))]);

/** A plain health page for the people who run the site. It shows whether each service answers, never a key or token. */
async function runChecks() {
  const checks: Check[] = [];
  const urlName = has("UPSTASH_REDIS_REST_URL") ? "UPSTASH_REDIS_REST_URL" : has("KV_REST_API_URL") ? "KV_REST_API_URL" : "";
  const tokenName = has("UPSTASH_REDIS_REST_TOKEN") ? "UPSTASH_REDIS_REST_TOKEN" : has("KV_REST_API_TOKEN") ? "KV_REST_API_TOKEN" : "";
  checks.push({ name: "Store settings", ok: Boolean(urlName && tokenName), detail: urlName && tokenName ? `${urlName} and ${tokenName} are set` : `Missing: ${[!urlName && "UPSTASH_REDIS_REST_URL", !tokenName && "UPSTASH_REDIS_REST_TOKEN"].filter(Boolean).join(", ")}` });

  const rawUrl = (process.env[urlName] ?? "").trim(), rawToken = (process.env[tokenName] ?? "").trim();
  let host = "";
  try { const u = new URL(rawUrl); host = u.protocol === "https:" ? u.hostname : ""; } catch { /* reported below */ }
  if (urlName) {
    const quoted = /^["']|["']$/.test(rawUrl) || /^["']|["']$/.test(rawToken);
    const swapped = /^https?:/i.test(rawToken);
    checks.push({ name: "Store address", ok: Boolean(host) && host.endsWith(".upstash.io") && !quoted && !swapped,
      detail: swapped ? "The token box holds a web address. The two values look swapped." : quoted ? "A value has quote marks around it. Remove them." : host ? `Points at ${host}` : rawUrl.startsWith("redis") ? "The address starts with redis://. It must be the REST address that starts with https://" : "The address is not a valid https:// address" });
  }

  let storeOk = false;
  if (redis) {
    try {
      const started = Date.now();
      await within(redis.set("status:ping", started, { ex: 300 }), 6000);
      const back = await within(redis.get<number>("status:ping"), 6000);
      storeOk = back === started;
      checks.push({ name: "Store answers", ok: storeOk, detail: storeOk ? `Wrote and read a test value in ${Date.now() - started} ms` : "The test value did not come back" });
    } catch (error) { checks.push({ name: "Store answers", ok: false, detail: safe(error) }); }
  } else checks.push({ name: "Store answers", ok: false, detail: "Not tried: the store settings are missing" });

  const keys = guestyConfigured();
  checks.push({ name: "Guesty keys", ok: keys, detail: keys ? "GUESTY_CLIENT_ID and GUESTY_CLIENT_SECRET are set" : `Missing: ${["GUESTY_CLIENT_ID", "GUESTY_CLIENT_SECRET"].filter((n) => !has(n)).join(", ")}` });
  if (keys && storeOk) {
    try {
      const { homes, live } = await within(getCatalog(), 25_000);
      const t = await tokenStatus();
      checks.push({ name: "Guesty sign-in", ok: t.held, detail: t.held ? `Token held until ${new Date(t.expiresAt!).toISOString()}. Token requests in the last 24 hours: ${t.requestsToday} of 3` : t.backoff ? `Guesty refused the keys (answer ${t.backoff}). The site waits before asking again.` : `No token held. Token requests in the last 24 hours: ${t.requestsToday} of 3` });
      const priced = homes.filter((h) => h.from != null).length, located = homes.filter((h) => h.lat != null).length, pictured = homes.filter((h) => h.photos.length).length;
      checks.push({ name: "Guesty listings", ok: live, detail: live ? `${homes.length} homes live from Guesty: ${priced} with a price, ${pictured} with photos, ${located} with a map position` : `Guesty gave no listings. Showing the ${homes.length} carried-over homes.` });
    } catch (error) { checks.push({ name: "Guesty listings", ok: false, detail: safe(error) }); }
  } else checks.push({ name: "Guesty listings", ok: false, detail: keys ? "Not tried: the store must answer first" : "Not tried: the Guesty keys are missing" });

  checks.push({ name: "Email (Resend)", ok: has("RESEND_API_KEY"), detail: has("RESEND_API_KEY") ? "RESEND_API_KEY is set" : "Missing: RESEND_API_KEY" });
  checks.push({ name: "Google Maps", ok: has("NEXT_PUBLIC_GOOGLE_MAPS_KEY"), detail: has("NEXT_PUBLIC_GOOGLE_MAPS_KEY") ? `Key is set. Map ID: ${has("NEXT_PUBLIC_GOOGLE_MAP_ID") ? "set" : "not set (Google's demo style is used)"}` : "Missing: NEXT_PUBLIC_GOOGLE_MAPS_KEY" });

  return { checks, at: new Date().toISOString() };
}

export default async function StatusPage() {
  const { checks, at } = await runChecks();
  const all = checks.every((c) => c.ok);
  return (
    <div className="wrap pb-24 pt-40">
      <h1 className="display text-5xl">Site status</h1>
      <p className="mt-4 text-olive">{all ? "Everything answers." : "Some items need attention."} Checked {at}. Build {(process.env.VERCEL_GIT_COMMIT_SHA ?? "local").slice(0, 7)}, {process.env.VERCEL_ENV ?? "local"}.</p>
      <ul className="mt-10 max-w-3xl divide-y divide-brass/40 border-y border-brass/40">
        {checks.map((c) => (
          <li key={c.name} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-4">
            <span className="w-44 font-medium">{c.name}</span>
            <span className={c.ok ? "w-28 text-olive" : "w-28 font-medium text-red-800"}>{c.ok ? "OK" : "NEEDS FIXING"}</span>
            <span className="min-w-0 flex-1 break-words text-olive">{c.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
