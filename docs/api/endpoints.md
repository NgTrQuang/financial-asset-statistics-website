# API Endpoints

## External APIs Used

This project consumes two external free-tier APIs. There is no custom backend.

---

## CoinGecko (Crypto)

Base URL: `https://api.coingecko.com/api/v3`

### GET /coins/{id}/market_chart/range

Fetches historical market chart data for a cryptocurrency.

**Parameters:**

| Parameter | Type | Required | Description |
|---|---|---|---|
| id | path | yes | Coin id e.g. `bitcoin`, `ethereum`, `solana` |
| vs_currency | query | yes | Quote currency, always `usd` |
| from | query | yes | Unix timestamp (seconds) – start of range |
| to | query | yes | Unix timestamp (seconds) – end of range |

**Example Request:**

```
GET https://api.coingecko.com/api/v3/coins/bitcoin/market_chart/range
  ?vs_currency=usd
  &from=1672531200
  &to=1704067200
```

**Response:**

```json
{
  "prices": [
    [1672531200000, 16547.23],
    [1672617600000, 16622.58]
  ]
}
```

**Authentication:** None required (public free tier, rate-limited).

---

## AlphaVantage (Gold / Stocks)

Base URL: `https://www.alphavantage.co/query`

API key must be provided via the `VITE_ALPHAVANTAGE_KEY` environment variable.

### TIME_SERIES_DAILY – Stocks

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| function | query | `TIME_SERIES_DAILY` |
| symbol | query | Ticker symbol e.g. `SPY` |
| outputsize | query | `full` for full history |
| apikey | query | Your AlphaVantage API key |

**Example Request:**

```
GET https://www.alphavantage.co/query
  ?function=TIME_SERIES_DAILY
  &symbol=SPY
  &outputsize=full
  &apikey=YOUR_KEY
```

**Response:**

```json
{
  "Time Series (Daily)": {
    "2024-01-02": {
      "1. open": "469.97",
      "2. high": "473.52",
      "3. low": "469.04",
      "4. close": "471.18",
      "5. volume": "68000000"
    }
  }
}
```

Close price is read from key `"4. close"`.

---

### GOLD_SILVER_HISTORY – Gold

**Parameters:**

| Parameter | Type | Description |
|---|---|---|
| function | query | `GOLD_SILVER_HISTORY` |
| symbol | query | `GOLD` or `XAU` |
| interval | query | `daily` |
| apikey | query | Your AlphaVantage API key |

**Example Request:**

```
GET https://www.alphavantage.co/query
  ?function=GOLD_SILVER_HISTORY
  &symbol=GOLD
  &interval=daily
  &apikey=YOUR_KEY
```

**Response:**

```json
{
  "data": [
    { "date": "2024-01-02", "value": "2063.45" },
    { "date": "2024-01-03", "value": "2044.07" }
  ]
}
```

> ⚠️ Note: Gold does **not** use `TIME_SERIES_DAILY`. The `XAUUSD` symbol is not supported by the stock time series endpoint. Use `GOLD_SILVER_HISTORY` with `symbol=GOLD` instead.

---

## Frankfurter (Forex)

Base URL: `https://api.frankfurter.dev/v1`

**No API key required. No rate limit.** Data sourced from the European Central Bank (ECB).

Historical data available from 1999-01-04.

### GET /{start}..{end} — Forex Time Series

**Parameters:**

| Parameter | Type | Description |
|---|---|
---|
| start | path | Start date YYYY-MM-DD |
| end | path | End date YYYY-MM-DD |
| base | query | Base currency e.g. `EUR` |
| symbols | query | Target currency e.g. `USD` |

**Example Request:**

```
GET https://api.frankfurter.dev/v1/2024-01-01..2024-03-01?base=EUR&symbols=USD
```

**Response:**

```json
{
  "base": "EUR",
  "start_date": "2024-01-02",
  "end_date": "2024-03-01",
  "rates": {
    "2024-01-02": { "USD": 1.0956 },
    "2024-01-03": { "USD": 1.0919 }
  }
}
```

Price is read from `rates[date][toSymbol]`.

**Supported forex pairs in this project:**

| Asset ID | base | symbols | Country |
|---|---|---|---|
| eurusd | EUR | USD | Germany / EU |
| audusd | AUD | USD | Australia |
| nzdusd | NZD | USD | New Zealand |
| jpyusd | JPY | USD | Japan |
| cnyusd | CNY | USD | China |

> ℹ️ RUB/USD removed: ECB stopped publishing RUB exchange rates after March 2022.

---

## Normalized Output Format

Both API adapters normalize their response to a common format used by `statistics.js` and `ChartContainer`:

```js
[
  { date: "2024-01-01", price: 42000.00 },
  { date: "2024-01-02", price: 43100.50 },
]
```
