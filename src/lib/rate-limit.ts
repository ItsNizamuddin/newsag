// Simple in-memory limiter. Counts are per server process and reset on restart,
// so on serverless hosts it slows abuse down but is not a hard limit.
const hits = new Map<string, number[]>();

/** Records a hit and returns true, or returns false when `key` already had `max` hits within `windowMs`. */
export function allow(key: string, max: number, windowMs: number) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const ok = recent.length < max;
  if (ok) recent.push(now);
  hits.set(key, recent);
  return ok;
}
