import { dateToTimestamp, timestampToDate } from '../../utils/date.js'

const COINGECKO_BASE = 'https://api.coingecko.com/api/v3'

/**
 * Fetch historical price data from CoinGecko and normalize to AssetSeries.
 * @param {string} asset     - asset id e.g. "bitcoin"
 * @param {string} coinId    - CoinGecko coin id e.g. "bitcoin"
 * @param {string} start     - YYYY-MM-DD
 * @param {string} end       - YYYY-MM-DD
 * @returns {Promise<import('../api.js').AssetSeries>}
 */
export async function fetchHistory(asset, coinId, start, end) {
  const from = dateToTimestamp(start)
  const to = dateToTimestamp(end) + 86400

  const url =
    `${COINGECKO_BASE}/coins/${coinId}/market_chart/range` +
    `?vs_currency=usd&from=${from}&to=${to}`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`CoinGecko API error ${res.status} for ${coinId}: ${res.statusText}`)
  }
  const data = await res.json()

  if (!data.prices || data.prices.length === 0) {
    throw new Error(`No price data returned for ${coinId}.`)
  }

  const seen = new Set()
  const points = []
  for (const [ts, price] of data.prices) {
    const date = timestampToDate(ts)
    if (!seen.has(date)) {
      seen.add(date)
      points.push({ date, timestamp: Math.floor(ts / 1000), price })
    }
  }

  return { asset, currency: 'usd', points }
}
