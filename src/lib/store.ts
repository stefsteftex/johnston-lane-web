import { Redis } from "@upstash/redis";

/**
 * Small key-value store shared by every server instance (Upstash Redis or Vercel KV).
 * It holds the Guesty access token, the listing catalogue and one-use booking guards.
 * Without credentials it falls back to this process's memory, which is only safe for local development.
 */
export interface Store {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown, ttlSeconds: number): Promise<void>;
  /** Sets the key only if it is absent. Returns true when this caller won. */
  claim(key: string, ttlSeconds: number): Promise<boolean>;
  del(key: string): Promise<void>;
}

const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
export const sharedStoreConfigured = Boolean(url && token);

function redisStore(): Store {
  const redis = new Redis({ url: url!, token: token! });
  return {
    get: async <T,>(key: string) => (await redis.get<T>(key)) ?? null,
    set: async (key, value, ttl) => { await redis.set(key, value, { ex: ttl }); },
    claim: async (key, ttl) => (await redis.set(key, 1, { nx: true, ex: ttl })) === "OK",
    del: async (key) => { await redis.del(key); },
  };
}

function memoryStore(): Store {
  const data = new Map<string, { value: unknown; until: number }>();
  const live = (key: string) => {
    const hit = data.get(key);
    if (hit && hit.until > Date.now()) return hit;
    data.delete(key);
    return null;
  };
  return {
    get: async <T,>(key: string) => (live(key)?.value as T | undefined) ?? null,
    set: async (key, value, ttl) => { data.set(key, { value, until: Date.now() + ttl * 1000 }); },
    claim: async (key, ttl) => { if (live(key)) return false; data.set(key, { value: 1, until: Date.now() + ttl * 1000 }); return true; },
    del: async (key) => { data.delete(key); },
  };
}

const globalStore = globalThis as unknown as { __jlStore?: Store };
export const store: Store = (globalStore.__jlStore ??= sharedStoreConfigured ? redisStore() : memoryStore());
