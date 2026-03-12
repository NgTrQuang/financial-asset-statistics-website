# Module: API Service

## Purpose

Unified data-fetching entry point that routes asset requests to dedicated provider modules and manages an in-memory cache.

## Main Features

- Defines the list of supported assets (`ASSETS`)
- Routes each asset type to the correct provider
- Checks two-layer cache (memory + localStorage) before fetching (24h TTL)
- Returns normalized `AssetSeries` for all asset types

## Data Model

### Asset Definition

```js
{
  id: string,           // unique key e.g. "bitcoin"
  label: string,        // display name e.g. "Bitcoin (BTC)"
  type: string,         // "crypto" | "commodity" | "stock" | "forex"
  coinId?: string,      // used when type === "crypto"
  symbol?: string,      // used when type === "commodity" or "stock"
  fromSymbol?: string,  // used when type === "forex"
  toSymbol?: string,    // used when type === "forex"
}
```

### AssetPricePoint

```js
{
  date: string,       // "YYYY-MM-DD"
  timestamp: number,  // Unix seconds
  price: number,      // closing price
}
```

### AssetSeries

```js
{
  asset: string,              // asset id
  currency: string,           // quote currency e.g. "usd"
  points: AssetPricePoint[],  // sorted ascending by date
}
```

## Providers

| Provider | API | Assets | Key required? |
|---|---|---|---|
| `coingeckoProvider.js` | CoinGecko | BTC, ETH, SOL, BNB, XRP, ADA, DOGE, AVAX, DOT, LINK, POL (11) | No |
| `alphaVantageProvider.js` | AlphaVantage | Gold, Silver, SPY, QQQ, DIA, USO (6) | Yes (`VITE_ALPHAVANTAGE_KEY`) |
| `frankfurterProvider.js` | Frankfurter (ECB) | EUR, GBP, CHF, CAD, AUD, NZD, JPY, KRW, SGD, HKD, CNY, INR, BRL, MXN, SEK, NOK, TRY vs USD (17) | No |
| `realtimeService.js` | CoinGecko + Frankfurter | Crypto + Forex live prices, no AV calls (28 assets) | No |

## Main Flow

1. `App.jsx` calls `fetchAssetHistory(asset, startDate, endDate)`.
2. `api.js` builds cache key `asset:start:end` and checks `cache.js`.
3. On cache hit: return cached `AssetSeries` immediately.
4. On cache miss: route to the correct provider based on `asset.type`.
5. Provider fetches from external API and returns normalized `AssetSeries`.
6. Result is stored in cache and returned to `App.jsx`.
7. `App.jsx` unwraps `series.points` and passes to `calculateStatistics` and `ChartContainer`.

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_ALPHAVANTAGE_KEY` | AlphaVantage API key (defaults to `demo` if not set) |
