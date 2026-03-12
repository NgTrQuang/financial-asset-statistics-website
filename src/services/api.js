import { fetchHistory as cgFetchHistory } from './providers/coingeckoProvider.js'
import {
  fetchCommodityHistory,
  fetchStockHistory,
} from './providers/alphaVantageProvider.js'
import { fetchForexHistory } from './providers/frankfurterProvider.js'
import { buildCacheKey, cacheGet, cacheSet } from './cache.js'

/**
 * @typedef {{ date: string, timestamp: number, price: number }} AssetPricePoint
 * @typedef {{ asset: string, currency: string, points: AssetPricePoint[] }} AssetSeries
 */

/**
 * Supported asset definitions.
 * type: 'crypto' | 'stock' | 'commodity' | 'forex'
 *
 * Forex data source: Frankfurter (ECB) — no API key, no rate limit.
 * Commodity + Stock data source: AlphaVantage — requires VITE_ALPHAVANTAGE_KEY.
 * Crypto data source: CoinGecko — no API key required.
 *
 * Note: RUB/USD removed — ECB stopped publishing RUB rates after March 2022.
 */
export const ASSETS = [
  { id: 'bitcoin',   label: 'Bitcoin (BTC)',   type: 'crypto', coinId: 'bitcoin' },
  { id: 'ethereum',  label: 'Ethereum (ETH)',  type: 'crypto', coinId: 'ethereum' },
  { id: 'solana',    label: 'Solana (SOL)',    type: 'crypto', coinId: 'solana' },
  { id: 'bnb',       label: 'BNB (BNB)',       type: 'crypto', coinId: 'binancecoin' },
  { id: 'xrp',       label: 'XRP (XRP)',       type: 'crypto', coinId: 'ripple' },
  { id: 'cardano',   label: 'Cardano (ADA)',   type: 'crypto', coinId: 'cardano' },
  { id: 'dogecoin',  label: 'Dogecoin (DOGE)', type: 'crypto', coinId: 'dogecoin' },
  { id: 'avalanche', label: 'Avalanche (AVAX)',type: 'crypto', coinId: 'avalanche-2' },
  { id: 'polkadot',  label: 'Polkadot (DOT)',  type: 'crypto', coinId: 'polkadot' },
  { id: 'chainlink', label: 'Chainlink (LINK)',type: 'crypto', coinId: 'chainlink' },
  { id: 'polygon',   label: 'Polygon (POL)',   type: 'crypto', coinId: 'matic-network' },
  { id: 'gold',      label: 'Gold (XAU/USD)',  type: 'commodity', symbol: 'GOLD' },
  { id: 'silver',    label: 'Silver (XAG/USD)',type: 'commodity', symbol: 'SILVER' },
  { id: 'sp500',     label: 'S&P 500 (SPY)',   type: 'stock',     symbol: 'SPY' },
  { id: 'nasdaq',    label: 'NASDAQ (QQQ)',    type: 'stock',     symbol: 'QQQ' },
  { id: 'dowjones',  label: 'Dow Jones (DIA)', type: 'stock',     symbol: 'DIA' },
  { id: 'oil',       label: 'Oil WTI (USO)',   type: 'stock',     symbol: 'USO' },
  { id: 'eurusd',    label: 'EUR/USD (Đức)',   type: 'forex',  fromSymbol: 'EUR', toSymbol: 'USD' },
  { id: 'audusd',    label: 'AUD/USD (Úc)',    type: 'forex',  fromSymbol: 'AUD', toSymbol: 'USD' },
  { id: 'nzdusd',    label: 'NZD/USD (NZ)',    type: 'forex',  fromSymbol: 'NZD', toSymbol: 'USD' },
  { id: 'jpyusd',    label: 'JPY/USD (Nhật)',  type: 'forex',  fromSymbol: 'JPY', toSymbol: 'USD' },
  { id: 'cnyusd',    label: 'CNY/USD (TQ)',    type: 'forex',  fromSymbol: 'CNY', toSymbol: 'USD' },
  { id: 'gbpusd',    label: 'GBP/USD (Anh)',      type: 'forex', fromSymbol: 'GBP', toSymbol: 'USD' },
  { id: 'chfusd',    label: 'CHF/USD (Thụy Sĩ)',  type: 'forex', fromSymbol: 'CHF', toSymbol: 'USD' },
  { id: 'cadusd',    label: 'CAD/USD (Canada)',    type: 'forex', fromSymbol: 'CAD', toSymbol: 'USD' },
  { id: 'sekusd',    label: 'SEK/USD (Thụy Điển)',type: 'forex', fromSymbol: 'SEK', toSymbol: 'USD' },
  { id: 'nokusd',    label: 'NOK/USD (Na Uy)',     type: 'forex', fromSymbol: 'NOK', toSymbol: 'USD' },
  { id: 'mxnusd',    label: 'MXN/USD (Mexico)',    type: 'forex', fromSymbol: 'MXN', toSymbol: 'USD' },
  { id: 'brlusd',    label: 'BRL/USD (Brazil)',    type: 'forex', fromSymbol: 'BRL', toSymbol: 'USD' },
  { id: 'inrusd',    label: 'INR/USD (Ấn Độ)',     type: 'forex', fromSymbol: 'INR', toSymbol: 'USD' },
  { id: 'krwusd',    label: 'KRW/USD (Hàn Quốc)',  type: 'forex', fromSymbol: 'KRW', toSymbol: 'USD' },
  { id: 'sgdusd',    label: 'SGD/USD (Singapore)', type: 'forex', fromSymbol: 'SGD', toSymbol: 'USD' },
  { id: 'hkdusd',    label: 'HKD/USD (Hồng Kông)', type: 'forex', fromSymbol: 'HKD', toSymbol: 'USD' },
  { id: 'tryusd',    label: 'TRY/USD (Thổ Nhĩ Kỳ)',type: 'forex', fromSymbol: 'TRY', toSymbol: 'USD' },
]

/**
 * Unified entry point: fetch historical price data for any supported asset.
 * Results are cached in memory with a 24-hour TTL (key: asset:start:end).
 *
 * @param {{ id: string, type: string, coinId?: string, symbol?: string, fromSymbol?: string, toSymbol?: string, label?: string }} asset
 * @param {string} startDate - YYYY-MM-DD
 * @param {string} endDate   - YYYY-MM-DD
 * @returns {Promise<AssetSeries>}
 */
export async function fetchAssetHistory(asset, startDate, endDate) {
  const cacheKey = buildCacheKey(asset.id, startDate, endDate)
  const cached = cacheGet(cacheKey)
  if (cached) return cached

  let series
  switch (asset.type) {
    case 'crypto':
      series = await cgFetchHistory(asset.id, asset.coinId, startDate, endDate)
      break
    case 'commodity':
      series = await fetchCommodityHistory(asset.id, asset.symbol, startDate, endDate)
      break
    case 'forex':
      series = await fetchForexHistory(asset.id, asset.fromSymbol, asset.toSymbol, startDate, endDate)
      break
    case 'stock':
      series = await fetchStockHistory(asset.id, asset.symbol, startDate, endDate)
      break
    default:
      throw new Error(`Unknown asset type: ${asset.type}`)
  }

  cacheSet(cacheKey, series)
  return series
}
