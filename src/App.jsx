import React, { useState } from 'react'
import DatePicker from './components/DatePicker.jsx'
import AssetSelector from './components/AssetSelector.jsx'
import ChartContainer from './components/ChartContainer.jsx'
import StatisticsPanel from './components/StatisticsPanel.jsx'
import RealtimeTicker from './components/RealtimeTicker.jsx'
import { fetchAssetHistory } from './services/api.js'
import { calculateStatistics } from './services/statistics.js'
import { exportToCsv } from './utils/export.js'
import { today, daysAgo } from './utils/date.js'

function App() {
  const [startDate, setStartDate] = useState(daysAgo(365))
  const [endDate, setEndDate] = useState(today())
  const [selectedAssets, setSelectedAssets] = useState([])
  const [seriesData, setSeriesData] = useState([])
  const [statsMap, setStatsMap] = useState({})
  const [assetErrors, setAssetErrors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFetch = async () => {
    setError('')
    setAssetErrors([])
    if (!startDate || !endDate) {
      setError('Please select both start date and end date.')
      return
    }
    if (selectedAssets.length === 0) {
      setError('Please select at least one asset.')
      return
    }
    if (new Date(startDate) >= new Date(endDate)) {
      setError('Start date must be before end date.')
      return
    }

    setLoading(true)
    setSeriesData([])
    setStatsMap({})

    const settled = await Promise.allSettled(
      selectedAssets.map((asset) => fetchAssetHistory(asset, startDate, endDate))
    )

    const newSeriesData = []
    const newStatsMap = {}
    const errors = []

    settled.forEach((result, idx) => {
      const asset = selectedAssets[idx]
      if (result.status === 'fulfilled') {
        const prices = result.value.points
        newSeriesData.push({ asset, prices })
        newStatsMap[asset.id] = calculateStatistics(prices)
      } else {
        errors.push({ asset, message: result.reason?.message || 'Failed to fetch data.' })
      }
    })

    setSeriesData(newSeriesData)
    setStatsMap(newStatsMap)
    setAssetErrors(errors)
    setLoading(false)
  }

  const handleExport = () => {
    exportToCsv(seriesData, startDate, endDate)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-badge">
          <span className="header-badge-dot"></span>
          Live Market Data
        </div>
        <h1>Financial Asset Statistics</h1>
        <p className="app-subtitle">Analyze historical price data for crypto, commodities, stocks &amp; forex</p>
      </header>

      <main className="app-main">
        <RealtimeTicker selectedAssets={selectedAssets} />
        <section className="query-section">
          <div className="query-top-row">
            <DatePicker
              startDate={startDate}
              endDate={endDate}
              onStartChange={setStartDate}
              onEndChange={setEndDate}
            />
            <button
              className={`fetch-btn${loading ? ' loading' : ''}`}
              onClick={handleFetch}
              disabled={loading}
            >
              {loading ? 'Fetching…' : 'Show Statistics'}
            </button>
          </div>
          <div className="query-divider" />
          <AssetSelector
            selectedAssets={selectedAssets}
            onSelectionChange={setSelectedAssets}
          />
          {error && <p className="error-message">{error}</p>}
          {assetErrors.length > 0 && (
            <div className="asset-errors">
              {assetErrors.map(({ asset, message }) => (
                <p key={asset.id} className="error-message">
                  <strong>{asset.label}:</strong> {message}
                </p>
              ))}
            </div>
          )}
        </section>

        {seriesData.length > 0 && (
          <>
            <section className="chart-section">
              <ChartContainer seriesData={seriesData} />
            </section>
            <div className="results-actions">
              <span className="results-title">{seriesData.length} asset{seriesData.length > 1 ? 's' : ''} · {startDate} → {endDate}</span>
              <button className="export-btn" onClick={handleExport}>
                ↓ Export CSV
              </button>
            </div>
            <section className="stats-section">
              {seriesData.map(({ asset }) => (
                statsMap[asset.id] && (
                  <StatisticsPanel
                    key={asset.id}
                    assetName={asset.label}
                    stats={statsMap[asset.id]}
                  />
                )
              ))}
            </section>
          </>
        )}
      </main>

      <footer className="app-footer">
        <p className="footer-disclaimer">
          <span className="footer-disclaimer-icon">⚠️</span>
          <span>
            <strong>Miễn trừ trách nhiệm:</strong> Ứng dụng này được xây dựng vì mục đích <strong>học tập và nghiên cứu công nghệ</strong>.
            Tất cả dữ liệu giá, biểu đồ và thống kê <strong>không phải lời khuyên đầu tư tài chính</strong> dưới bất kỳ hình thức nào.
            Mọi quyết định đầu tư đều hoàn toàn thuộc trách nhiệm của người dùng.
          </span>
        </p>
      </footer>
    </div>
  )
}

export default App
