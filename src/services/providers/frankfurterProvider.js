import { dateToTimestamp } from '../../utils/date.js'

const FRANKFURTER_BASE = 'https://api.frankfurter.dev/v1'

/**
 * Fetch historical forex data from the Frankfurter API (European Central Bank).
 * No API key required. No rate limit.
 *
 * Endpoint: GET /v1/{start}..{end}?base={from}&symbols={to}
 * Response: { rates: { "YYYY-MM-DD": { "USD": 1.09 } } }
 *
 * Supported currencies (ECB): AUD, CAD, CHF, CNY, EUR, GBP, HKD, HUF, IDR,
 * ILS, INR, ISK, JPY, KRW, MXN, MYR, NOK, NZD, PHP, PLN, RON, SEK, SGD,
 * THB, TRY, USD, ZAR (30+ total, no RUB since 2022).
 *
 * Historical data available from 1999-01-04.
 *
 * @param {string} assetId    - asset id e.g. "eurusd"
 * @param {string} fromSymbol - base currency e.g. "EUR"
 * @param {string} toSymbol   - quote currency e.g. "USD"
 * @param {string} start      - YYYY-MM-DD
 * @param {string} end        - YYYY-MM-DD
 * @returns {Promise<import('../api.js').AssetSeries>}
 */
export async function fetchForexHistory(assetId, fromSymbol, toSymbol, start, end) {
  const label = `${fromSymbol}/${toSymbol}`
  const url =
    `${FRANKFURTER_BASE}/${start}..${end}` +
    `?base=${fromSymbol}&symbols=${toSymbol}`

  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`Frankfurter API error ${res.status} for ${label}: ${body || res.statusText}`)
  }
  const data = await res.json()

  if (!data.rates || Object.keys(data.rates).length === 0) {
    throw new Error(`No ${label} data found for the selected date range (Frankfurter/ECB).`)
  }

  const points = Object.entries(data.rates)
    .map(([date, rateObj]) => ({
      date,
      timestamp: dateToTimestamp(date),
      price: rateObj[toSymbol] ?? null,
    }))
    .filter(({ price }) => price !== null && !isNaN(price))
    .sort((a, b) => a.timestamp - b.timestamp)

  if (points.length === 0) {
    throw new Error(`No valid ${label} data points returned from Frankfurter.`)
  }

  return { asset: assetId, currency: toSymbol.toLowerCase(), points }
}
