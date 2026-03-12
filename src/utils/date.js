/**
 * Convert a date string (YYYY-MM-DD) to a Unix timestamp in seconds.
 * @param {string} dateStr - ISO date string e.g. "2023-01-01"
 * @returns {number} Unix timestamp in seconds
 */
export function dateToTimestamp(dateStr) {
  return Math.floor(new Date(dateStr).getTime() / 1000)
}

/**
 * Convert a Unix timestamp (ms or s) to a YYYY-MM-DD string.
 * @param {number} ts - timestamp (auto-detects ms vs s)
 * @returns {string} formatted date string
 */
export function timestampToDate(ts) {
  const ms = ts > 1e10 ? ts : ts * 1000
  const d = new Date(ms)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Format a date string for display.
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {string} human-readable date
 */
export function formatDisplayDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Return today's date as YYYY-MM-DD string.
 * @returns {string}
 */
export function today() {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Return a date N days ago as YYYY-MM-DD string.
 * @param {number} days
 * @returns {string}
 */
export function daysAgo(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}
