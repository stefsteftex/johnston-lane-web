import { redis } from "./redis";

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

export const sharedStoreConfigured = redis !== null;

function redisStore(client: NonNullable<typeof redis>): Store {
  return {
    get: async <T,>(key: string) => (await client.get<T>(key)) ?? null,
    set: async (key, value, ttl) => { await client.set(key, value, { ex: ttl }); },
    claim: async (key, ttl) => (await client.set(key, 1, { nx: true, ex: ttl })) === "OK",
    del: async (key) => { await client.del(key); },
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
export const store: Store = (globalStore.__jlStore ??= redis ? redisStore(redis) : memoryStore());
