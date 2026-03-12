# Module: Statistics

## Purpose

Computes price statistics from a normalized price series.

## Main Features

- Percent price change over the selected period
- Highest price (max)
- Lowest price (min)
- Average price
- Volatility (standard deviation)
- Max Drawdown (largest peak-to-trough decline, %)

## Data Model

### Input

```js
Array<{ date: string, timestamp: number, price: number }>
```

### Output

```js
{
  changePercent: number,  // % change from first to last price
  max: number,            // highest price in range
  min: number,            // lowest price in range
  average: number,        // arithmetic mean
  volatility: number,     // population standard deviation
  maxDrawdown: number,    // largest peak-to-trough decline in %
}
```

## Functions

| Function | Description |
|---|---|
| `calculateChange(prices)` | Percent change: `(last - first) / first * 100` |
| `calculateMax(prices)` | `Math.max` of all prices |
| `calculateMin(prices)` | `Math.min` of all prices |
| `calculateAverage(prices)` | Sum / count |
| `calculateVolatility(prices)` | Population standard deviation |
| `calculateMaxDrawdown(prices)` | Largest peak-to-trough decline as % |
| `calculateStatistics(prices)` | Returns all metrics as a single object |

## Main Flow

1. `App.jsx` receives `AssetSeries` from `api.js`, unwraps `series.points` (type `AssetPricePoint[]`).
2. Calls `calculateStatistics(prices)` for each selected asset.
3. Results are passed to `StatisticsPanel` for display.
