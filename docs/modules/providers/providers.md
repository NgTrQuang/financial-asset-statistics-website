# Module: Providers

## Purpose

Each provider is a dedicated module responsible for fetching raw data from one external API and normalizing it into the standard `AssetSeries` schema.

## Provider Files

| File | API | Assets | Key required? |
|---|---|---|---|
| `coingeckoProvider.js` | CoinGecko | BTC, ETH, SOL, BNB, XRP, ADA, DOGE, AVAX, DOT, LINK, POL (11) | No |
| `alphaVantageProvider.js` | AlphaVantage | Gold, Silver, SPY, QQQ, DIA, USO (6) | Yes |
| `frankfurterProvider.js` | Frankfurter (ECB) | EUR, GBP, CHF, CAD, AUD, NZD, JPY, KRW, SGD, HKD, CNY, INR, BRL, MXN, SEK, NOK, TRY vs USD (17) | No |
| `realtimeService.js` | CoinGecko + Frankfurter | Crypto + Forex live prices — **no AV calls** | No |

## Interface Contract

Each provider implements a `fetchHistory` function:

```js
async function fetchHistory(asset, ...params, start, end)
```

Return format:

```js
AssetSeries {
  asset: string      // asset id
  currency: string   // quote currency e.g. "usd"
  points: AssetPricePoint[]
}

AssetPricePoint {
  date: string       // YYYY-MM-DD
  timestamp: number  // Unix timestamp in seconds
  price: number      // closing price
}
```

## coingeckoProvider.js

- Calls `GET /coins/{id}/market_chart/range?vs_currency=usd&from=TS&to=TS`
- Deduplicates by date (CoinGecko returns hourly points for short ranges)
- No API key required

## alphaVantageProvider.js

Exports two functions:

| Function | Endpoint | Used for |
|---|---|---|
| `fetchCommodityHistory(id, symbol, start, end)` | `GOLD_SILVER_HISTORY` | Gold (`GOLD`) and Silver (`SILVER`) |
| `fetchStockHistory(id, symbol, start, end)` | `TIME_SERIES_DAILY` | SPY, QQQ, DIA, USO |

- Requires `VITE_ALPHAVANTAGE_KEY` environment variable
- Handles `Note`, `Information`, and `Error Message` response keys for error/rate-limit detection
- Filters NaN prices
- Free tier limit: ~25 requests/day

## frankfurterProvider.js

Exports one function:

| Function | Endpoint | Used for |
|---|---|---|
| `fetchForexHistory(id, from, to, start, end)` | `GET /{start}..{end}?base=X&symbols=Y` | All forex pairs |

- No API key required
- No rate limit
- Data sourced from the European Central Bank (ECB)
- Historical data from 1999-01-04
- Supported pairs (17): EUR, GBP, CHF, CAD, AUD, NZD, JPY, KRW, SGD, HKD, CNY, INR, BRL, MXN, SEK, NOK, TRY vs USD

## realtimeService.js

Standalone polling service for current prices (no date range needed).

| Function | Description |
|---|---|
| `fetchAllRealtimePrices()` | Returns `Record<assetId, {price, change24h}>` for all assets |

- Crypto (11): CoinGecko `GET /simple/price` — single batch request, 24h % change included
- Forex (17): Frankfurter `GET /latest?base=USD` — single batch request, no 24h change
- AlphaVantage assets intentionally excluded to protect the ~25 req/day free quota
- Used by `RealtimeTicker` component with 30-second polling interval
- Ticker auto-hides if only AlphaVantage assets are selected
- RUB/USD not available (ECB stopped publishing after March 2022)
