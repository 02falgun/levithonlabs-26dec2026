export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
}

const MAX_TRACKED_KEYS = 2000;
const memoryStore = new Map<string, number[]>();

function pruneMemoryStore(now: number, maxWindowMs: number) {
  const cutoff = now - maxWindowMs;
  for (const [key, timestamps] of memoryStore) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      memoryStore.delete(key);
    } else if (active.length !== timestamps.length) {
      memoryStore.set(key, active);
    }
  }

  while (memoryStore.size > MAX_TRACKED_KEYS) {
    const oldestKey = memoryStore.keys().next().value;
    if (!oldestKey) break;
    memoryStore.delete(oldestKey);
  }
}

function checkMemoryRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;

  if (memoryStore.size >= MAX_TRACKED_KEYS) {
    pruneMemoryStore(now, windowMs);
  }

  const timestamps = (memoryStore.get(key) ?? []).filter(
    (ts) => ts > windowStart,
  );

  if (timestamps.length >= limit) {
    const oldestActive = timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldestActive + windowMs - now) / 1000),
    );
    memoryStore.set(key, timestamps);
    return { allowed: false, limit, remaining: 0, retryAfterSec };
  }

  timestamps.push(now);
  memoryStore.set(key, timestamps);
  return {
    allowed: true,
    limit,
    remaining: Math.max(0, limit - timestamps.length),
    retryAfterSec: 0,
  };
}

/**
 * Distributed fixed-window limiter via Upstash Redis REST API (zero dependencies).
 * Falls back cleanly to the bounded in-memory sliding-window limiter if Upstash
 * is not configured or temporarily unreachable.
 */
async function checkUpstashRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token || !/^https:\/\//i.test(url)) return null;

  const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
  const redisKey = `rl:${key}`;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, windowSec, "NX"],
        ["TTL", redisKey],
      ]),
      signal: AbortSignal.timeout(2500),
    });

    if (!res.ok) return null;
    const payload = (await res.json()) as Array<{ result?: number }>;
    const count = Number(payload?.[0]?.result ?? 0);
    const ttl = Math.max(1, Number(payload?.[2]?.result ?? windowSec));

    if (!Number.isFinite(count) || count <= 0) return null;

    if (count > limit) {
      return { allowed: false, limit, remaining: 0, retryAfterSec: ttl };
    }

    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - count),
      retryAfterSec: 0,
    };
  } catch {
    return null;
  }
}

export async function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const distributed = await checkUpstashRateLimit(key, limit, windowMs);
  if (distributed) return distributed;
  return checkMemoryRateLimit(key, limit, windowMs);
}
