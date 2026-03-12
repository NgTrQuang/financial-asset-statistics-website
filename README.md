# Financial Asset Statistics Website

A free web application to analyze historical price data for cryptocurrencies, gold, stocks, and forex.

## Features

- Select a date range (start date / end date)
- Choose one or multiple assets (Bitcoin, Ethereum, Solana, Gold, S&P500, EUR/USD)
- Fetch historical price data from free public APIs
- Line chart showing price history for all selected assets
- Statistics per asset: price change %, highest, lowest, average, volatility

## Tech Stack

- React 18 + Vite 5
- Chart.js 4
- CoinGecko API (crypto – no key required)
- AlphaVantage API (gold, stocks, forex – free key required)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and add your AlphaVantage API key:

```bash
cp .env.example .env
```

Get a free key at: https://www.alphavantage.co/support/#api-key

```
VITE_ALPHAVANTAGE_KEY=your_api_key_here
```

> Note: CoinGecko (crypto data) does not require an API key.

### 3. Run locally

```bash
npm run dev
```

Open http://localhost:5173

### 4. Build for production

```bash
npm run build
```

## Deployment

See [docs/deployment/deployment.md](docs/deployment/deployment.md) for Vercel and Cloudflare Pages instructions.

## Documentation

| Document | Path |
|---|---|
| Project overview | docs/project/overview.md |
| Architecture | docs/project/architecture.md |
| API contracts | docs/api/endpoints.md |
| API service module | docs/modules/api-service/api-service.md |
| Statistics module | docs/modules/statistics/statistics.md |
| Deployment guide | docs/deployment/deployment.md |
| Roadmap | docs/roadmap/roadmap.md |
| Changelog | docs/changelog/CHANGELOG.md |
| User guide | docs/user-guide/user-guide.md |
