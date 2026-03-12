# System Architecture

## Technology Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Build Tool | Vite 5 |
| Charting | Chart.js 4 |
| Styling | Plain CSS (dark theme) |
| Hosting | Vercel / Cloudflare Pages |

## Data Flow

```
User Browser
     │
     │  React UI (DatePicker, AssetSelector)
     ▼
App.jsx (state management + orchestration)
     │
     │  fetchAssetHistory(asset, start, end)
     ▼
api.js (routing + cache check)
     │
     ├── cache.js (in-memory, 24h TTL)  ← cache hit: return immediately
     │
     ├── coingeckoProvider.js   →  CoinGecko API   →  crypto
     ├── alphaVantageProvider.js →  AlphaVantage API →  gold / stocks
     └── frankfurterProvider.js →  Frankfurter/ECB  →  forex
     │
     │  AssetSeries { asset, currency, points: AssetPricePoint[] }
     ▼
statistics.js (calculateStatistics)
     │
     ▼
ChartContainer (Chart.js line chart)
StatisticsPanel (change %, max, min, avg, volatility)
```

## Folder Structure

```
/src
  /components
    DatePicker.jsx
    AssetSelector.jsx
    ChartContainer.jsx
    StatisticsPanel.jsx
  /services
    api.js              ← unified entry point + routing
    cache.js            ← in-memory TTL cache
    statistics.js
    /providers
      coingeckoProvider.js
      alphaVantageProvider.js
      frankfurterProvider.js
  /utils
    date.js
  App.jsx
  main.jsx
  index.css
/public
/docs
  /api
    endpoints.md
  /project
    overview.md
    architecture.md
  /modules
    /api-service
    /cache
    /providers
    /statistics
  /roadmap
  /changelog
  /deployment
  /user-guide
  /versions
index.html
vite.config.js
package.json
.env.example
```
