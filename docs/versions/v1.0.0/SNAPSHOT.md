# Version Snapshot – v1.0.0

Release Date: 2026-03-09

---

## System Architecture

- Frontend-only React 18 application built with Vite 5.
- No backend server. All data is fetched directly from external APIs in the browser.
- Chart rendering via Chart.js 4.
- Hosted on Vercel or Cloudflare Pages.

## Features

- Date range query (start date / end date)
- Multi-asset selection via toggle chips
- Historical price data for: Bitcoin, Ethereum, Solana, Gold, S&P500, EUR/USD
- Line chart showing historical prices (multiple assets on same chart)
- Statistics per asset: price change %, highest, lowest, average, volatility (σ)

## API

- CoinGecko `/coins/{id}/market_chart/range` – no key required
- AlphaVantage `TIME_SERIES_DAILY` and `FX_DAILY` – free API key required

See: `docs/api/endpoints.md`

## Database

Not applicable. No database in this version. Data is fetched live from external APIs on each request.

## Deployment

- Build command: `npm run build`
- Output: `dist/`
- Environment variable: `VITE_ALPHAVANTAGE_KEY`

See: `docs/deployment/deployment.md`

## File Structure

```
/src
  /components
    DatePicker.jsx
    AssetSelector.jsx
    ChartContainer.jsx
    StatisticsPanel.jsx
  /services
    api.js
    statistics.js
  /utils
    date.js
  App.jsx
  main.jsx
  index.css
/docs
  /project
    overview.md
    architecture.md
  /api
    endpoints.md
  /modules
    /api-service
      api-service.md
    /statistics
      statistics.md
  /deployment
    deployment.md
  /roadmap
    roadmap.md
  /changelog
    CHANGELOG.md
  /versions
    /v1.0.0
      SNAPSHOT.md
  /user-guide
    user-guide.md
index.html
vite.config.js
package.json
.env.example
```
