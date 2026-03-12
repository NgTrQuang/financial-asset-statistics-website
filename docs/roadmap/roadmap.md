# Development Roadmap

## Phase 1 – MVP ✅ Complete

- [x] Date range selector
- [x] Asset selector (grouped by type: crypto, commodity, stock, forex)
- [x] CoinGecko integration (Bitcoin, Ethereum, Solana)
- [x] AlphaVantage integration (Gold/XAU, S&P500/SPY)
- [x] Frankfurter/ECB integration (EUR, AUD, NZD, JPY, CNY vs USD) — no key, no limit
- [x] Provider pattern: `coingeckoProvider`, `alphaVantageProvider`, `frankfurterProvider`
- [x] Unified data schema: `AssetSeries { asset, currency, points: AssetPricePoint[] }`
- [x] In-memory cache layer (24h TTL, key: `asset:start:end`)
- [x] Multi-asset line chart (Chart.js)
- [x] Statistics panel: change %, max, min, average, volatility
- [x] Dark theme UI
- [x] Full documentation structure

## Phase 2 – Enhancements ✅ Complete

- [x] Default date range pre-filled on load (last 365 days)
- [x] Per-asset error handling — `Promise.allSettled`, each asset fails independently
- [x] localStorage cache — cache persists across page reloads (prefix `fasw:`)
- [x] Normalized % return chart — Price / % Return toggle on ChartContainer
- [x] Export data as CSV — `utils/export.js`, downloads `asset-history_start_end.csv`
- [ ] Bitcoin vs Gold ratio view
- [ ] Loading skeleton / progress indicator per asset

## Phase 3 – Advanced Features ✅ Complete

- [x] Silver (XAG/USD) — `GOLD_SILVER_HISTORY/SILVER` via AlphaVantage
- [x] GBP/USD (Anh) — Frankfurter/ECB
- [x] CHF/USD (Thụy Sĩ) — Frankfurter/ECB
- [x] Max Drawdown statistic — `calculateMaxDrawdown` in `statistics.js`
- [x] Moving Average overlay — MA7 / MA30 dashed lines on `ChartContainer`

## Phase 4 – Polish & Realtime ✅ Complete

- [x] Mobile-optimized layout — responsive breakpoints 768px + 480px, scrollable asset chips, stacked stats
- [x] Realtime price ticker — `realtimeService.js` + `RealtimeTicker` component, 30s polling
- [x] NASDAQ (QQQ), Dow Jones (DIA), Oil WTI (USO) — `TIME_SERIES_DAILY` via AlphaVantage — **16 total assets**

## Phase 5 – Future

- [ ] Dark / light mode toggle
- [ ] User-saved watchlists (localStorage)
- [ ] Sharpe Ratio, Correlation matrix statistics
- [ ] PWA / offline support
