# Project Overview

## Goal

A free web application that allows users to analyze historical financial asset price data.

## Core Capabilities

- Select a start date and end date
- Choose one or multiple financial assets
- Automatically fetch historical price data from free public APIs
- Display statistics and a line chart for the selected period

## Supported Asset Types

- Cryptocurrencies (Bitcoin, Ethereum, Solana) — **CoinGecko**
- Gold (XAU/USD) — **AlphaVantage**
- Stocks (S&P 500 / SPY) — **AlphaVantage**
- Forex (EUR, AUD, NZD, JPY, CNY vs USD) — **Frankfurter / ECB**

## System Modules

| Module | Responsibility |
|---|---|
| DatePicker | User input for date range |
| AssetSelector | User selection of one or multiple assets |
| ChartContainer | Line chart rendering via Chart.js |
| StatisticsPanel | Displays computed price statistics |
| api.js | Unified data-fetching entry point + routing |
| cache.js | In-memory 24h TTL cache (key: asset:start:end) |
| providers/coingeckoProvider.js | CoinGecko adapter |
| providers/alphaVantageProvider.js | AlphaVantage adapter (Gold, SPY) |
| providers/frankfurterProvider.js | Frankfurter/ECB adapter (Forex) |
| statistics.js | Price statistics computation |
| date.js | Date/timestamp utility functions |
