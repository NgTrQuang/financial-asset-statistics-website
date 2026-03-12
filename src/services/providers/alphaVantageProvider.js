import { dateToTimestamp } from '../../utils/date.js'

const ALPHAVANTAGE_BASE = 'https://www.alphavantage.co/query'
const ALPHAVANTAGE_KEY = import.meta.env.VITE_ALPHAVANTAGE_KEY || 'demo'

/**
 * Check AlphaVantage response for error / rate-limit payloads.
 * @param {object} data
 * @param {string} label
 */
function checkErrors(data, label) {
  if (data['Note'] || data['Information']) {
    throw new Error(
      `AlphaVantage rate limit reached for ${label}. ` +
      `Free tier allows ~25 requests/day. Please wait or upgrade your API key.`
    )
  }
  if (data['Error Message']) {
    throw new Error(`AlphaVantage error for ${label}: ${data['Error Message']}`)
  }
}

/**
 * Fetch historical commodity price data (GOLD_SILVER_HISTORY endpoint).
 * Supports GOLD and SILVER via the `symbol` parameter.
 * Response: { data: [ { date: "YYYY-MM-DD", value: "1234.56" } ] }
 * @param {string} assetId - asset id e.g. "gold" | "silver"
 * @param {string} symbol  - "GOLD" | "SILVER"
 * @param {string} start   - YYYY-MM-DD
 * @param {string} end     - YYYY-MM-DD
 * @returns {Promise<import('../api.js').AssetSeries>}
 */
export async function fetchCommodityHistory(assetId, symbol, start, end) {
  const label = symbol.charAt(0) + symbol.slice(1).toLowerCase()
  const url =
    `${ALPHAVANTAGE_BASE}?function=GOLD_SILVER_HISTORY` +
    `&symbol=${symbol}&interval=daily&apikey=${ALPHAVANTAGE_KEY}`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`AlphaVantage API error ${res.status} for ${label}: ${res.statusText}`)
  }
  const data = await res.json()
  checkErrors(data, label)

  if (!data.data || !Array.isArray(data.data)) {
    throw new Error(`No ${label} price data returned from AlphaVantage. Check your API key.`)
  }

  const startMs = new Date(start).getTime()
  const endMs = new Date(end).getTime()

  const points = data.data
    .filter(({ date }) => {
      const ms = new Date(date).getTime()
      return ms >= startMs && ms <= endMs
    })
    .map(({ date, value }) => ({
      date,
      timestamp: dateToTimestamp(date),
      price: parseFloat(value),
    }))
    .filter(({ price }) => !isNaN(price))
    .sort((a, b) => a.timestamp - b.timestamp)

  if (points.length === 0) {
    throw new Error(`No ${label} data found for the selected date range.`)
  }

  return { asset: assetId, currency: 'usd', points }
}

/**
 * Fetch historical stock data (TIME_SERIES_DAILY endpoint).
 * Response: { "Time Series (Daily)": { "YYYY-MM-DD": { "4. close": "471.18" } } }
 * @param {string} assetId   - asset id e.g. "sp500"
 * @param {string} symbol    - ticker e.g. "SPY"
 * @param {string} start     - YYYY-MM-DD
 * @param {string} end       - YYYY-MM-DD
 * @returns {Promise<import('../api.js').AssetSeries>}
 */
export async function fetchStockHistory(assetId, symbol, start, end) {
  const url =
    `${ALPHAVANTAGE_BASE}?function=TIME_SERIES_DAILY` +
    `&symbol=${symbol}&outputsize=full&apikey=${ALPHAVANTAGE_KEY}`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`AlphaVantage API error ${res.status} for ${symbol}: ${res.statusText}`)
  }
  const data = await res.json()
  checkErrors(data, symbol)

  const series = data['Time Series (Daily)']
  if (!series) {
    throw new Error(`No time series returned for ${symbol}. Check your API key.`)
  }

  const startMs = new Date(start).getTime()
  const endMs = new Date(end).getTime()

  const points = Object.entries(series)
    .filter(([date]) => {
      const ms = new Date(date).getTime()
      return ms >= startMs && ms <= endMs
    })
    .map(([date, values]) => ({
      date,
      timestamp: dateToTimestamp(date),
      price: parseFloat(values['4. close']),
    }))
    .filter(({ price }) => !isNaN(price))
    .sort((a, b) => a.timestamp - b.timestamp)

  if (points.length === 0) {
    throw new Error(`No data found for ${symbol} in the selected date range.`)
  }

  return { asset: assetId, currency: 'usd', points }
}
