# Implementation: Financial Asset Statistics Website

## 1. Goal

Build a free web application that allows users to:

* Select a **start date** and **end date**
* Choose one or multiple **financial assets**
* Automatically fetch historical price data
* Generate statistics and charts

Supported asset types:

* Cryptocurrencies (Bitcoin, Ethereum, etc.)
* Gold (XAU/USD)
* Stocks
* Forex

The system must rely primarily on **free APIs**.

---

# 2. System Architecture

```
User Browser
     │
     │ HTTP Request
     ▼
Frontend (React)
     │
     │ Fetch API
     ▼
Financial Data APIs
     │
     ▼
Processed Data → Charts + Statistics
```

Components:

Frontend:

* React
* Chart.js

External APIs:

* CoinGecko (crypto)
* AlphaVantage (gold / forex / stocks)
* Yahoo Finance (optional unified source)

Hosting:

* Vercel or Cloudflare Pages

---

# 3. Core Features

## 3.1 Date Range Query

User inputs:

* start_date
* end_date

Example UI:

```
[Start Date]  [End Date]
[Asset Selector]
[Show Statistics]
```

---

# 3.2 Asset Selection

Allow selecting assets such as:

* Bitcoin
* Ethereum
* Gold
* S&P500

Asset config example:

```
assets = {
  bitcoin: "bitcoin",
  ethereum: "ethereum",
  gold: "XAUUSD"
}
```

---

# 4. Data Sources

## 4.1 Crypto Data (CoinGecko)

Endpoint:

```
GET /coins/{id}/market_chart/range
```

Example request:

```
https://api.coingecko.com/api/v3/coins/bitcoin/market_chart/range
?vs_currency=usd
&from=TIMESTAMP
&to=TIMESTAMP
```

Response structure:

```
{
  "prices": [
    [timestamp, price],
    [timestamp, price]
  ]
}
```

---

## 4.2 Gold / Stock Data (AlphaVantage)

Example endpoint:

```
https://www.alphavantage.co/query
?function=TIME_SERIES_DAILY
&symbol=XAUUSD
&apikey=API_KEY
```

Free tier limit:

* ~25 requests per day

---

# 5. Data Processing

After fetching price history, compute statistics.

Input:

```
priceSeries = [
 { date, price }
]
```

Metrics to compute:

### Price Change

```
percent_change = (last_price - first_price) / first_price * 100
```

### Highest Price

```
max_price = Math.max(...prices)
```

### Lowest Price

```
min_price = Math.min(...prices)
```

### Average Price

```
avg_price = sum(prices) / prices.length
```

### Volatility (Optional)

Standard deviation of price series.

---

# 6. Chart Rendering

Use Chart.js for visualization.

Chart type:

* Line chart

Example:

```
new Chart(ctx, {
 type: 'line',
 data: {
   labels: dates,
   datasets: [{
     label: assetName,
     data: prices
   }]
 }
})
```

Multiple assets can be rendered in the same chart.

---

# 7. UI Components

Required components:

## DatePicker

Inputs:

* start_date
* end_date

## AssetSelector

Dropdown or multi-select list.

## StatisticsPanel

Display:

* price change %
* highest price
* lowest price
* average price

## ChartContainer

Renders historical price chart.

---

# 8. Project Folder Structure

```
project-root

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

/public

package.json
```

---

# 9. API Service Layer

Create a unified API wrapper.

Example:

```
fetchCryptoHistory(asset, start, end)
fetchGoldHistory(start, end)
```

Responsibilities:

* convert dates → timestamps
* call API
* normalize response format

Normalized output format:

```
[
 { date, price }
]
```

---

# 10. Statistics Module

statistics.js

Functions:

```
calculateChange(prices)
calculateMax(prices)
calculateMin(prices)
calculateAverage(prices)
calculateVolatility(prices)
```

Return object:

```
{
 changePercent,
 max,
 min,
 average,
 volatility
}
```

---

# 11. Future Improvements

Potential advanced features:

* Portfolio tracker
* Asset comparison
* Bitcoin vs Gold ratio
* Export CSV
* Caching API results
* Dark mode
* Realtime price updates

---

# 12. Deployment

Free deployment options:

Vercel

Steps:

1. Push project to GitHub
2. Connect repository to Vercel
3. Auto deploy

Result:

Public analytics website for financial asset statistics.

---

# 13. Unified Data Schema (API Contract)

All external API responses must be normalized before being used by UI components.

Standard internal format:

```
AssetPricePoint {
  date: string   // ISO date (YYYY-MM-DD)
  timestamp: number
  price: number
}
```

Normalized dataset:

```
AssetSeries {
  asset: string
  currency: string
  points: AssetPricePoint[]
}
```

Example:

```
{
  asset: "bitcoin",
  currency: "usd",
  points: [
    { date:"2026-01-01", timestamp:1704067200, price:42000 },
    { date:"2026-01-02", timestamp:1704153600, price:42310 }
  ]
}
```

Benefits:

* decouples UI from external API formats
* supports multiple providers
* simplifies statistics calculation

---

# 14. Backend API Contract (Optional BFF Layer)

Although the app can call APIs directly, a small backend proxy (BFF) is recommended.

Endpoint:

```
GET /api/assets/history
```

Query parameters:

```
asset=bitcoin
start=2025-12-31
end=2026-03-01
currency=usd
```

Response:

```
{
  asset: "bitcoin",
  currency: "usd",
  series: [
    { date:"2025-12-31", price:87508 },
    { date:"2026-01-01", price:88000 }
  ],
  statistics: {
    changePercent: -12.3,
    max: 91000,
    min: 65000,
    average: 78000
  }
}
```

Responsibilities of backend:

* unify multiple financial APIs
* cache responses
* avoid API rate limits
* secure API keys

Recommended stack:

* Node.js
* Express / Fastify

---

# 15. Data Normalization Layer

Each provider requires a parser.

Example structure:

```
/services/providers

  coingeckoProvider.js
  alphaVantageProvider.js
  yahooFinanceProvider.js
```

Each provider must implement:

```
fetchHistory(asset,start,end)
```

Return format:

```
AssetSeries
```

Example pseudo code:

```
async function fetchHistory(asset,start,end){

 const raw = await fetchAPI()

 return normalize(raw)

}
```

---

# 16. Caching Strategy

Financial history rarely changes.

Add caching layer:

```
Cache Key:
asset:start:end
```

Example:

```
bitcoin:2025-12-31:2026-03-01
```

Recommended cache duration:

* historical queries: 24 hours
* realtime price: 30 seconds

Possible cache storage:

* memory cache
* Redis

---

# 17. AI Agent Task Breakdown

To allow an AI coding agent to build the project reliably, tasks should be executed in the following order.

Step 1 — Initialize Project

Tasks:

* create React project
* install dependencies

```
npm create vite
npm install chart.js axios
```

---

Step 2 — Implement API Service

Create file:

```
/services/api.js
```

Responsibilities:

* convert dates to timestamps
* call CoinGecko API
* return normalized data

---

Step 3 — Implement Statistics Module

File:

```
/services/statistics.js
```

Functions:

```
calculateChange()
calculateMax()
calculateMin()
calculateAverage()
calculateVolatility()
```

---

Step 4 — Build UI Components

Components:

```
DatePicker
AssetSelector
StatisticsPanel
ChartContainer
```

Each component must be independent.

---

Step 5 — Integrate Data Flow

Flow:

```
User Input
 → Fetch API
 → Normalize Data
 → Compute Statistics
 → Render Chart
```

---

Step 6 — Multi Asset Comparison

Allow multiple datasets:

```
datasets:[
 {label:"Bitcoin",data:[]},
 {label:"Gold",data:[]}
]
```

---

Step 7 — Optimize Performance

Add:

* caching
* loading states
* error handling

---

# 18. Future Advanced Analytics

Possible extensions:

Advanced statistics:

* Sharpe Ratio
* Maximum Drawdown
* Moving Average (MA)
* RSI

Advanced charts:

* candlestick charts
* asset correlation matrix

Portfolio tools:

* portfolio performance tracking
* asset allocation chart

---

# 19. Security Considerations

Do not expose API keys in frontend.

Use:

```
server-side proxy
```

or environment variables.

---

# 20. Expected Final Result

A public web application where users can:

1. Select date range
2. Select assets
3. View price history charts
4. View statistical analysis

Comparable to a lightweight version of TradingView analytics focused on historical performance.
