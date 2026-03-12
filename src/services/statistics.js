/**
 * Calculate percent change between first and last price.
 * @param {Array<{date: string, timestamp: number, price: number}>} prices
 * @returns {number}
 */
export function calculateChange(prices) {
  if (!prices || prices.length < 2) return 0
  const first = prices[0].price
  const last = prices[prices.length - 1].price
  return ((last - first) / first) * 100
}

/**
 * Return the highest price in the series.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {number}
 */
export function calculateMax(prices) {
  if (!prices || prices.length === 0) return 0
  return Math.max(...prices.map((p) => p.price))
}

/**
 * Return the lowest price in the series.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {number}
 */
export function calculateMin(prices) {
  if (!prices || prices.length === 0) return 0
  return Math.min(...prices.map((p) => p.price))
}

/**
 * Return the average price of the series.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {number}
 */
export function calculateAverage(prices) {
  if (!prices || prices.length === 0) return 0
  const sum = prices.reduce((acc, p) => acc + p.price, 0)
  return sum / prices.length
}

/**
 * Return the standard deviation (volatility) of the price series.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {number}
 */
export function calculateVolatility(prices) {
  if (!prices || prices.length < 2) return 0
  const avg = calculateAverage(prices)
  const squaredDiffs = prices.map((p) => Math.pow(p.price - avg, 2))
  const variance = squaredDiffs.reduce((acc, d) => acc + d, 0) / prices.length
  return Math.sqrt(variance)
}

/**
 * Return the maximum drawdown (peak-to-trough decline) as a percentage.
 * Max drawdown = largest drop from any historical peak to a subsequent trough.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {number} percentage (positive number, e.g. 35.5 means -35.5% drawdown)
 */
export function calculateMaxDrawdown(prices) {
  if (!prices || prices.length < 2) return 0
  let maxPrice = prices[0].price
  let maxDrawdown = 0
  for (const { price } of prices) {
    if (price > maxPrice) maxPrice = price
    const drawdown = (maxPrice - price) / maxPrice
    if (drawdown > maxDrawdown) maxDrawdown = drawdown
  }
  return maxDrawdown * 100
}

/**
 * Compute all statistics for a price series.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {{ changePercent: number, max: number, min: number, average: number, volatility: number, maxDrawdown: number }}
 */
export function calculateStatistics(prices) {
  return {
    changePercent: calculateChange(prices),
    max: calculateMax(prices),
    min: calculateMin(prices),
    average: calculateAverage(prices),
    volatility: calculateVolatility(prices),
    maxDrawdown: calculateMaxDrawdown(prices),
  }
}
