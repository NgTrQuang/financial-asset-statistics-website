import React, { useState, useEffect, useRef } from 'react'
import { fetchAllRealtimePrices, REALTIME_SUPPORTED_TYPES } from '../services/realtimeService.js'
import { ASSETS } from '../services/api.js'

const POLL_INTERVAL_MS = 30_000

/**
 * Format a price for display, adapting decimal places to the asset's scale.
 * @param {number|null} price
 * @returns {string}
 */
function formatPrice(price) {
  if (price == null) return '—'
  if (price >= 1000) return '$' + price.toLocaleString('en-US', { maximumFractionDigits: 2 })
  if (price >= 1) return '$' + price.toFixed(4)
  return '$' + price.toFixed(6)
}

/**
 * RealtimeTicker – polls realtime prices every 30 seconds and displays a
 * compact ticker bar above the main chart/stats area.
 *
 * Only assets currently selected by the user are shown, falling back to all
 * assets if none are selected.
 *
 * @param {{ selectedAssets: Array<{id: string, label: string}> }} props
 */
function RealtimeTicker({ selectedAssets }) {
  const [prices, setPrices] = useState({})
  const [loading, setLoading] = useState(true)
  const timerRef = useRef(null)

  const realtimeAssets = (selectedAssets && selectedAssets.length > 0 ? selectedAssets : ASSETS)
    .filter((a) => REALTIME_SUPPORTED_TYPES.has(a.type))

  const poll = async () => {
    const data = await fetchAllRealtimePrices()
    setPrices(data)
    setLoading(false)
  }

  useEffect(() => {
    poll()
    timerRef.current = setInterval(poll, POLL_INTERVAL_MS)
    return () => clearInterval(timerRef.current)
  }, [])

  if (realtimeAssets.length === 0) return null

  return (
    <div className="ticker-bar" title="Live prices (Crypto & Forex) · refreshes every 30s">
      <div className="ticker-live-badge">
        <span className="ticker-live-dot"></span>
        <span className="ticker-live-text">Live</span>
      </div>
      <div className="ticker-scroll">
        {loading && <span className="ticker-loading">Loading live prices…</span>}
        {!loading && realtimeAssets.map(({ id, label }) => {
          const entry = prices[id]
          const price = entry?.price ?? null
          const change = entry?.change24h ?? null
          const changeClass = change == null ? '' : change >= 0 ? 'positive' : 'negative'
          const changeStr = change == null
            ? ''
            : (change >= 0 ? '+' : '') + change.toFixed(2) + '%'

          return (
            <div key={id} className="ticker-item">
              <span className="ticker-label">{label}</span>
              <span className="ticker-price">{formatPrice(price)}</span>
              {changeStr && (
                <span className={`ticker-change ${changeClass}`}>{changeStr}</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RealtimeTicker
