// Bounded in-memory sliding-window IP rate limiter for the waitlist API endpoint.

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 10_000;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

const requestBuckets = new Map<string, number[]>();

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstHop = forwarded.split(",")[0]?.trim();
    if (firstHop) return firstHop;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp && realIp.length > 0 ? realIp : "unknown";
}

function pruneExpiredBuckets(nowMs: number): void {
  const cutoff = nowMs - WINDOW_MS;
  for (const [ip, timestamps] of requestBuckets) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      requestBuckets.delete(ip);
    } else if (active.length !== timestamps.length) {
      requestBuckets.set(ip, active);
    }
  }
}

export function checkWaitlistRateLimit(
  clientIp: string,
  nowMs: number = Date.now(),
): RateLimitResult {
  const cutoff = nowMs - WINDOW_MS;
  const existing = requestBuckets.get(clientIp) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= MAX_REQUESTS_PER_WINDOW) {
    requestBuckets.set(clientIp, active);
    const oldestActive = active[0] ?? nowMs;
    const retryAfterSec = Math.max(1, Math.ceil((oldestActive + WINDOW_MS - nowMs) / 1000));
    return { allowed: false, retryAfterSec };
  }

  if (!requestBuckets.has(clientIp) && requestBuckets.size >= MAX_TRACKED_IPS) {
    pruneExpiredBuckets(nowMs);
    while (requestBuckets.size >= MAX_TRACKED_IPS) {
      const oldestKey = requestBuckets.keys().next().value;
      if (oldestKey === undefined) break;
      requestBuckets.delete(oldestKey);
    }
  }

  active.push(nowMs);
  requestBuckets.set(clientIp, active);
  return { allowed: true, retryAfterSec: 0 };
}

export function resetWaitlistRateLimiter(): void {
  requestBuckets.clear();
}
