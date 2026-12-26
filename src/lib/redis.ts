import { Redis } from "@upstash/redis";

// Upstash Redis client. Reads UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
// (or the KV_REST_API_* pair that Vercel's Upstash integration sets).
// JL_REDIS_REST_URL and JL_REDIS_REST_TOKEN win when set: they are typed in by hand, for when the pair an integration
// manages is out of date and cannot be edited.
// Null when the settings are absent, so local development still runs.
const pick = (...names: string[]) => names.map((n) => (process.env[n] ?? "").trim()).find(Boolean);
export const STORE_URL_NAMES = ["JL_REDIS_REST_URL", "UPSTASH_REDIS_REST_URL", "KV_REST_API_URL"];
export const STORE_TOKEN_NAMES = ["JL_REDIS_REST_TOKEN", "UPSTASH_REDIS_REST_TOKEN", "KV_REST_API_TOKEN"];
const url = pick(...STORE_URL_NAMES);
const token = pick(...STORE_TOKEN_NAMES);

export const redis: Redis | null = url && token ? new Redis({ url, token }) : null;
