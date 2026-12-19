/**
 * Crude in-memory request limiter.
 *
 * Lives here rather than in the route so it can be asserted against directly;
 * see scripts/validate-rate-limit.ts. Swap for a shared store if the site ever
 * runs multi-instance — each instance keeps its own map.
 */
const recent = new Map<string, number[]>()
export const WINDOW_MS = 60_000
export const MAX_PER_WINDOW = 5

export function rateLimited(key: string, now = Date.now()): boolean {
  // Evict buckets that can no longer limit anything. Without this the map holds
  // one entry per key for the life of the instance, and the keys are now phone
  // numbers rather than the handful of proxy addresses it used to see.
  for (const [k, times] of recent) {
    if (!times.some((t) => now - t < WINDOW_MS)) recent.delete(k)
  }
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(key, hits)
  return hits.length > MAX_PER_WINDOW
}

/** Test seam: the number of live buckets. */
export const bucketCount = () => recent.size
