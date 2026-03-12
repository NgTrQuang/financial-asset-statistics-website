import React from 'react'

/**
 * Format a number as USD currency string.
 * @param {number} value
 * @returns {string}
 */
function formatCurrency(value) {
  if (typeof value !== 'number' || isNaN(value)) return '—'
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/**
 * Format a percentage value.
 * @param {number} value
 * @returns {string}
 */
function formatPercent(value) {
  if (typeof value !== 'number' || isNaN(value)) return '—'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

/**
 * StatisticsPanel – displays computed statistics for a single asset.
 * @param {{ assetName: string, stats: { changePercent: number, max: number, min: number, average: number, volatility: number, maxDrawdown: number } }} props
 */
function StatisticsPanel({ assetName, stats }) {
  const { changePercent, max, min, average, volatility, maxDrawdown } = stats
  const changeClass = changePercent >= 0 ? 'positive' : 'negative'

  return (
    <div className="statistics-panel">
      <h3>{assetName}</h3>
      <div className="stat-grid">
        <div className="stat-item">
          <span className="stat-label">Price Change</span>
          <span className={`stat-value ${changeClass}`}>{formatPercent(changePercent)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Highest Price</span>
          <span className="stat-value">{formatCurrency(max)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Lowest Price</span>
          <span className="stat-value">{formatCurrency(min)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Average Price</span>
          <span className="stat-value">{formatCurrency(average)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Volatility (σ)</span>
          <span className="stat-value">{formatCurrency(volatility)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Max Drawdown</span>
          <span className="stat-value negative">{maxDrawdown != null ? `-${maxDrawdown.toFixed(2)}%` : '—'}</span>
        </div>
      </div>
    </div>
  )
}

export default StatisticsPanel
