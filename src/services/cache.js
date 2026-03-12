/**
 * Two-layer cache for asset price history:
 *   1. In-memory Map  – fastest, lost on page reload
 *   2. localStorage   – persists across reloads, same 24h TTL
 *
 * Cache key format: "asset:start:end"
 * Example:         "bitcoin:2025-01-01:2026-01-01"
 * localStorage key prefix: "fasw:" (Financial Asset Statistics Website)
 *
 * Cache durations:
 *   - historical queries : 24 hours
 *   - realtime price     : 30 seconds (not used yet)
 */

const HISTORICAL_TTL_MS = 24 * 60 * 60 * 1000
const LS_PREFIX = 'fasw:'
const memCache = new Map()

/**
 * Build a cache key from asset id, start, and end dates.
 * @param {string} assetId
 * @param {string} start - YYYY-MM-DD
 * @param {string} end   - YYYY-MM-DD
 * @returns {string}
 */
export function buildCacheKey(assetId, start, end) {
  return `${assetId}:${start}:${end}`
}

/**
 * Read an entry from the cache (memory first, then localStorage).
 * Returns null if the entry does not exist or has expired.
 * @param {string} key
 * @returns {any|null}
 */
export function cacheGet(key) {
  let entry = memCache.get(key)

  if (!entry) {
    try {
      const raw = localStorage.getItem(LS_PREFIX + key)
      if (raw) {
        entry = JSON.parse(raw)
        if (entry) memCache.set(key, entry)
      }
    } catch (_) {}
  }

  if (!entry) return null

  if (Date.now() - entry.storedAt > entry.ttl) {
    memCache.delete(key)
    try { localStorage.removeItem(LS_PREFIX + key) } catch (_) {}
    return null
  }

  return entry.value
}

/**
 * Write an entry to both memory cache and localStorage.
 * @param {string} key
 * @param {any} value
 * @param {number} [ttl=HISTORICAL_TTL_MS] - time-to-live in ms
 */
export function cacheSet(key, value, ttl = HISTORICAL_TTL_MS) {
  const entry = { value, storedAt: Date.now(), ttl }
  memCache.set(key, entry)
  try {
    localStorage.setItem(LS_PREFIX + key, JSON.stringify(entry))
  } catch (_) {}
}

/**
 * Remove a single entry from both memory and localStorage.
 * @param {string} key
 */
export function cacheDelete(key) {
  memCache.delete(key)
  try { localStorage.removeItem(LS_PREFIX + key) } catch (_) {}
}

/**
 * Clear all entries from both memory and localStorage (fasw: prefix only).
 */
export function cacheClear() {
  memCache.clear()
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(LS_PREFIX))
      .forEach((k) => localStorage.removeItem(k))
  } catch (_) {}
}
