# User Guide

## Overview

The Financial Asset Statistics website lets you view historical price data and statistics for cryptocurrencies, gold, stocks, and forex pairs.

---

## How to Use

### Step 1 – Select a Date Range

- Click the **Start Date** field and pick the beginning of the period you want to analyze.
- Click the **End Date** field and pick the end of the period.
- The date range can span days, months, or years.

### Step 2 – Select Assets

- Click one or more asset buttons in the **Assets** row.
- A highlighted (blue) button means the asset is selected.
- You can select multiple assets at the same time to compare them.

Available assets:

**Crypto (CoinGecko — free, no key)**

| Asset | Ticker |
|---|---|
| Bitcoin | BTC |
| Ethereum | ETH |
| Solana | SOL |
| BNB | BNB |
| XRP | XRP |
| Cardano | ADA |
| Dogecoin | DOGE |
| Avalanche | AVAX |
| Polkadot | DOT |
| Chainlink | LINK |
| Polygon | POL |

**Commodity & Stock (AlphaVantage — requires API key)**

| Asset | Symbol |
|---|---|
| Gold (XAU/USD) | GOLD |
| Silver (XAG/USD) | SILVER |
| S&P 500 | SPY |
| NASDAQ | QQQ |
| Dow Jones | DIA |
| Oil WTI | USO |

**Forex (Frankfurter/ECB — free, no key)**

| Pair | Region |
|---|---|
| EUR/USD | Âu |
| GBP/USD | Anh |
| CHF/USD | Thụy Sĩ |
| CAD/USD | Canada |
| AUD/USD | Úc |
| NZD/USD | New Zealand |
| JPY/USD | Nhật |
| KRW/USD | Hàn Quốc |
| SGD/USD | Singapore |
| HKD/USD | Hồng Kông |
| CNY/USD | Trung Quốc |
| INR/USD | Ấn Độ |
| BRL/USD | Brazil |
| MXN/USD | Mexico |
| SEK/USD | Thụy Điển |
| NOK/USD | Na Uy |
| TRY/USD | Thổ Nhĩ Kỳ |

### Step 3 – Live Price Ticker

At the top of the page, a **realtime ticker bar** shows the current price and 24-hour change for your selected assets (or all assets if none are selected). Prices refresh automatically every 30 seconds.

- **Crypto**: 24h % change is shown in green (positive) or red (negative)
- **Forex**: current mid-market rate from ECB — 24h change not available
- **Commodity/Stock**: current price from AlphaVantage GLOBAL_QUOTE

### Step 4 – Show Statistics

- Click the **Show Statistics** button.
- The application will fetch historical data and display:
  - A **price history line chart** for all selected assets.
  - A **statistics card** for each asset showing:
    - Price change (%)
    - Highest price
    - Lowest price
    - Average price
    - Volatility (standard deviation)
    - Max Drawdown (largest peak-to-trough decline in the period)

### Step 5 – Switch Chart Mode

Above the chart, use the **Price / % Return** toggle:

- **Price** — shows absolute price in USD (default)
- **% Return** — normalizes all assets to % change from the first day, making it easy to compare assets with very different price scales (e.g. Bitcoin vs EUR/USD)

### Step 6 – Moving Average Overlay

Use the **No MA / MA7 / MA30** toggle to overlay a Simple Moving Average on the chart:

- **No MA** — shows raw price line only (default)
- **MA7** — overlays a 7-day moving average as a dashed line (short-term trend)
- **MA30** — overlays a 30-day moving average as a dashed line (medium-term trend)

### Step 7 – Export Data

- After results are shown, click the **Export CSV** button.
- A `.csv` file will be downloaded containing all selected asset prices by date.
- The file can be opened in Excel, Google Sheets, or used in Python/data analysis.

---

## Notes

- **Crypto** data is provided by **CoinGecko** — no account or API key needed.
- **Forex** data is provided by **Frankfurter (ECB)** — no account or API key needed, no rate limit. Historical data from 1999.
- **Gold, Silver, and Stocks (SPY, QQQ, DIA, USO)** data is provided by **AlphaVantage** — free API key required. Limit: ~25 historical requests/day. Realtime prices for these assets are **not** shown in the ticker to protect quota.
- If you see a rate limit error for any AlphaVantage asset, only those assets will show an error — Crypto (11 assets) and Forex (17 pairs) will still display normally.
- **Realtime ticker** shows live prices for Crypto and Forex only (free, unlimited APIs).
- Repeated queries for the same asset and date range are served from cache — no extra API call within 24 hours, even after page reload.
- The date range defaults to the last 365 days when the app opens.
