# Changelog

## v1.6.0 – 2026-03-12

Expanded asset coverage: 8 new cryptos, 10 new forex pairs. Bug fixes.

- **New crypto (CoinGecko, free)**: BNB, XRP, Cardano (ADA), Dogecoin (DOGE), Avalanche (AVAX), Polkadot (DOT), Chainlink (LINK), Polygon (POL) — total **11 crypto**
- **New forex (Frankfurter/ECB, free)**: CAD, SEK, NOK, MXN, BRL, INR, KRW, SGD, HKD, TRY — total **17 forex pairs**
- **Total assets: 34** (11 crypto + 6 commodity/stock + 17 forex)
- **Bug fix**: `AssetSelector` `GROUP_ORDER` had `'gold'` instead of `'commodity'` — Commodity group was not rendering; fixed to `'commodity'`
- **Bug fix (v1.5.0 regression)**: `realtimeService.js` was calling AlphaVantage `GLOBAL_QUOTE` for 6 symbols on every poll → exhausted free quota. Removed all AV calls from realtime service; ticker now only polls CoinGecko + Frankfurter (both unlimited free)
- **`REALTIME_SUPPORTED_TYPES`**: exported constant `Set(['crypto', 'forex'])` used by `RealtimeTicker` to filter which assets to display; ticker auto-hides when only AlphaVantage assets are selected
- Updated `realtimeService.js`: 11 crypto IDs + 17 forex bases; 2 batch requests total per poll
- Updated docs: `providers.md`, `api-service.md`, `user-guide.md`

---

## v1.5.0 – 2026-03-12

Phase 4: mobile layout, realtime price ticker, Oil/NASDAQ/Dow Jones assets.

- **Mobile layout**: comprehensive responsive CSS at 768px and 480px breakpoints
  - `query-top-row` stacks vertically, `fetch-btn` full-width
  - `asset-tags` scrolls horizontally (no wrap) on small screens, hidden scrollbar
  - `chart-header` stacks to column, `chart-controls` full-width
  - `stats-section` collapses to 1-column grid
  - `chart-wrapper` height: 260px (768px) → 220px (480px)
- **Realtime price ticker**: `src/services/realtimeService.js` + `src/components/RealtimeTicker.jsx`
  - Polls every 30 seconds; shows current price + 24h % change per asset
  - Crypto via CoinGecko `simple/price` (batch, free); Forex via Frankfurter `latest` (batch, free); Commodity/Stock via AlphaVantage `GLOBAL_QUOTE`
  - Displays selected assets (or all 16 if none selected)
  - Ticker bar horizontally scrollable on mobile
- **New assets**: NASDAQ (QQQ), Dow Jones (DIA), Oil WTI (USO) — `TIME_SERIES_DAILY` via AlphaVantage — **16 total assets**
- **Ticker CSS**: `.ticker-bar`, `.ticker-item`, `.ticker-label`, `.ticker-price`, `.ticker-change` styles added to `index.css`
- Updated docs: `providers.md`, `api-service.md`, `user-guide.md`, `roadmap.md`

---

## v1.4.0 – 2026-03-12

Phase 3 (partial): new assets, Max Drawdown stat, Moving Average overlay.

- **Silver (XAG/USD)**: added as `commodity` type, uses `GOLD_SILVER_HISTORY` with `symbol=SILVER`
- **GBP/USD (Anh)** and **CHF/USD (Thụy Sĩ)**: added as `forex` type via Frankfurter/ECB — 13 total assets
- **`fetchGoldHistory` → `fetchCommodityHistory`**: refactored `alphaVantageProvider.js` to accept `(assetId, symbol, start, end)`, supports both `GOLD` and `SILVER`
- **Max Drawdown**: added `calculateMaxDrawdown(prices)` to `statistics.js`; displayed as red badge in `StatisticsPanel`
- **Moving Average overlay**: added `computeMA(values, period)` to `ChartContainer`; **No MA / MA7 / MA30** toggle renders dashed lines per asset in same color
- **`.chart-controls`** CSS wrapper groups the two toggle sets in chart header
- Asset type `"gold"` renamed to `"commodity"` throughout `api.js`, `api-service.md`, `providers.md`
- Updated docs: `providers.md`, `api-service.md`, `statistics.md`, `user-guide.md`, `roadmap.md`

---

## v1.3.0 – 2026-03-12

Phase 2 enhancements: UX fixes, localStorage cache, normalized chart, CSV export.

- **Default date range**: `startDate` pre-filled to `daysAgo(365)`, `endDate` to `today()` on app load
- **Per-asset error handling**: replaced `Promise.all` with `Promise.allSettled` — each asset fetches and fails independently; successful assets display even if one fails
- **localStorage cache**: extended `cache.js` to persist entries to `localStorage` (prefix `fasw:`); cache survives page reload, protecting AlphaVantage quota
- **Normalized % Return chart**: added `Price / % Return` toggle to `ChartContainer`; "% Return" mode normalizes all assets to % change from first data point for cross-asset comparison
- **Export CSV**: created `utils/export.js`; "Export CSV" button downloads `asset-history_{start}_{end}.csv` with all selected asset prices
- Updated `index.css`: added styles for `.chart-header`, `.chart-mode-toggle`, `.mode-btn`, `.export-btn`, `.results-actions`, `.asset-errors`
- Updated docs: `cache.md`, `user-guide.md`, `roadmap.md`

---

## v1.2.0 – 2026-03-09

Frankfurter/ECB forex migration + 4 new forex pairs + grouped UI.

- Replaced AlphaVantage `FX_DAILY` with **Frankfurter (ECB)** for all forex pairs
  - No API key required, no rate limit, historical data from 1999
  - Created `services/providers/frankfurterProvider.js`
- Added 4 new forex pairs: AUD/USD (Úc), NZD/USD (NZ), JPY/USD (Nhật), CNY/USD (TQ)
- Removed RUB/USD — ECB stopped publishing RUB rates after March 2022
- Updated `AssetSelector` to grouped layout (Crypto / Commodity / Stock / Forex sections)
- Updated `App.jsx` layout: DatePicker + button in top row, AssetSelector below
- Updated `api.js`: removed `alphaVantageProvider.fetchForexHistory` import; forex now routes to `frankfurterProvider`
- Updated all docs: overview, architecture, api-service, providers, user-guide, roadmap, endpoints

---

## v1.1.0 – 2026-03-09

Provider pattern, unified data schema, and caching layer.

- Refactored API layer into dedicated providers (§15)
  - `services/providers/coingeckoProvider.js` – CoinGecko crypto data
  - `services/providers/alphaVantageProvider.js` – Gold, Stocks, Forex
- Fixed Gold endpoint: switched from `TIME_SERIES_DAILY/XAUUSD` to `GOLD_SILVER_HISTORY/GOLD`
- Fixed Forex asset definition: explicit `fromSymbol`/`toSymbol` fields
- Unified data schema `AssetPricePoint { date, timestamp, price }` and `AssetSeries { asset, currency, points }` (§13)
- Added caching layer `services/cache.js`: key `asset:start:end`, 24h TTL (§16)
- Added rate-limit detection for both `Note` and `Information` keys in AlphaVantage responses
- Updated `App.jsx` to unwrap `series.points` from `AssetSeries`
- Updated `AssetSelector` type labels: crypto / commodity / stock / forex
- Added docs: `modules/providers/providers.md`, `modules/cache/cache.md`

---

## v1.0.0 – 2026-03-09

Initial release.

- Project setup with React 18 + Vite 5
- DatePicker component for start/end date input
- AssetSelector component (toggle chips) for crypto, gold, stocks, forex
- CoinGecko API integration for Bitcoin, Ethereum, Solana
- AlphaVantage API integration for Gold (XAU/USD), S&P500 (SPY), EUR/USD
- Unified api.js service layer with normalized output format
- statistics.js module: changePercent, max, min, average, volatility
- date.js utility: timestamp conversion, date formatting helpers
- ChartContainer: multi-asset line chart with Chart.js 4
- StatisticsPanel: per-asset statistics display
- Dark theme UI with CSS custom properties
- docs/ structure following DOCUMENTATION_RULES.md
