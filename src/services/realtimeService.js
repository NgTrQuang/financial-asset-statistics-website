/**
 * Realtime price service — fetches current prices without needing a date range.
 *
 * Sources (rate-limit safe only):
 *   - Crypto : CoinGecko  GET /simple/price  — no key, no rate limit
 *   - Forex  : Frankfurter GET /latest        — no key, no rate limit
 *
 * AlphaVantage (Commodity/Stock) is intentionally excluded from realtime
 * polling to avoid consuming the ~25 requests/day free-tier quota.
 * Historical data for those assets still uses the cached AlphaVantage endpoints.
 *
 * @typedef {{ price: number|null, change24h: number|null }} TickerEntry
 */

const CG_BASE = 'https://api.coingecko.com/api/v3'
const FR_BASE = 'https://api.frankfurter.dev/v1'

const CRYPTO_IDS = {
  bitcoin:   'bitcoin',
  ethereum:  'ethereum',
  solana:    'solana',
  bnb:       'binancecoin',
  xrp:       'ripple',
  cardano:   'cardano',
  dogecoin:  'dogecoin',
  avalanche: 'avalanche-2',
  polkadot:  'polkadot',
  chainlink: 'chainlink',
  polygon:   'matic-network',
}

const FOREX_BASES = {
  eurusd: 'EUR',
  audusd: 'AUD',
  nzdusd: 'NZD',
  jpyusd: 'JPY',
  cnyusd: 'CNY',
  gbpusd: 'GBP',
  chfusd: 'CHF',
  cadusd: 'CAD',
  sekusd: 'SEK',
  nokusd: 'NOK',
  mxnusd: 'MXN',
  brlusd: 'BRL',
  inrusd: 'INR',
  krwusd: 'KRW',
  sgdusd: 'SGD',
  hkdusd: 'HKD',
  tryusd: 'TRY',
}

/**
 * Fetch current prices for all crypto assets in one CoinGecko request.
 * @returns {Promise<Record<string, TickerEntry>>}
 */
async function fetchCryptoPrices() {
  const ids = Object.values(CRYPTO_IDS).join(',')
  const url = `${CG_BASE}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
  const res = await fetch(url)
  if (!res.ok) return {}
  const data = await res.json()
  const result = {}
  for (const [assetId, coinId] of Object.entries(CRYPTO_IDS)) {
    const entry = data[coinId]
    if (entry) {
      result[assetId] = {
        price: entry.usd ?? null,
        change24h: entry.usd_24h_change ?? null,
      }
    }
  }
  return result
}

/**
 * Fetch current prices for all forex pairs in one Frankfurter request.
 * @returns {Promise<Record<string, TickerEntry>>}
 */
async function fetchForexPrices() {
  const symbols = [...new Set(Object.values(FOREX_BASES))].join(',')
  const url = `${FR_BASE}/latest?base=USD&symbols=${symbols}`
  const res = await fetch(url)
  if (!res.ok) return {}
  const data = await res.json()
  if (!data.rates) return {}
  const result = {}
  for (const [assetId, base] of Object.entries(FOREX_BASES)) {
    const rate = data.rates[base]
    if (rate != null) {
      result[assetId] = {
        price: +(1 / rate).toFixed(6),
        change24h: null,
      }
    }
  }
  return result
}

/**
 * Fetch all realtime prices in parallel (CoinGecko + Frankfurter only).
 * Commodity and Stock assets are not included — use historical fetch instead.
 * @returns {Promise<Record<string, TickerEntry>>}
 */
export async function fetchAllRealtimePrices() {
  const [cryptoResult, forexResult] = await Promise.allSettled([
    fetchCryptoPrices(),
    fetchForexPrices(),
  ])

  const result = {}
  if (cryptoResult.status === 'fulfilled') Object.assign(result, cryptoResult.value)
  if (forexResult.status === 'fulfilled') Object.assign(result, forexResult.value)
  return result
}

/**
 * Asset types that have realtime price support.
 * Used by RealtimeTicker to filter which assets to display.
 */
export const REALTIME_SUPPORTED_TYPES = new Set(['crypto', 'forex'])
