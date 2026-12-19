/**
 * Asserts the lead-form limiter does the two things it was changed to do on
 * 19 Dec 2026: keep separate callers in separate buckets, and forget old ones.
 *
 * The bug it guards against: every request reaches the function from Netlify's
 * us-east-1 proxy, so keying on the IP alone made this one global bucket and
 * the sixth real lead in any minute got a 429.
 */
import assert from 'node:assert/strict'
import { rateLimited, MAX_PER_WINDOW, WINDOW_MS, bucketCount } from '../lib/rate-limit'

const t0 = 1_000_000

// Two customers behind the same proxy address never share a bucket.
for (let i = 0; i < MAX_PER_WINDOW; i++) {
  assert.equal(rateLimited('3.87.125.19|+12145550001', t0 + i), false, `caller A request ${i + 1}`)
}
assert.equal(
  rateLimited('3.87.125.19|+12145550002', t0),
  false,
  'a second customer on the same proxy IP must not inherit the first one\u2019s count',
)

// A genuine repeat submitter is still limited.
assert.equal(rateLimited('3.87.125.19|+12145550001', t0 + 10), true, `request ${MAX_PER_WINDOW + 1} must be limited`)

// ...and is free again once the window has passed.
assert.equal(rateLimited('3.87.125.19|+12145550001', t0 + WINDOW_MS + 1), false, 'window must expire')

// Stale buckets are evicted rather than accumulating for the life of the instance.
for (let i = 0; i < 50; i++) rateLimited(`3.87.125.19|+1214555${String(i).padStart(4, '0')}`, t0)
const grown = bucketCount()
assert.ok(grown > 10, `expected many live buckets, got ${grown}`)
// Far enough ahead that every bucket above is outside the window. (At 2x the
// window the t0+WINDOW_MS+1 bucket is still live by 1ms, which is correct and
// cost this assertion a round.)
rateLimited('eviction-probe', t0 + WINDOW_MS * 3)
assert.equal(bucketCount(), 1, `expected only the probe to survive, got ${bucketCount()}`)

console.log(`Rate limiter valid: separate callers isolated, ${MAX_PER_WINDOW}/window enforced, stale buckets evicted.`)
