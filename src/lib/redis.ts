import { Redis } from "@upstash/redis";

// Upstash Redis client. Reads UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
// (or the KV_REST_API_* pair that Vercel's Upstash integration sets).
// Null when the settings are absent, so local development still runs.
const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

export const redis: Redis | null = url && token ? new Redis({ url, token }) : null;
