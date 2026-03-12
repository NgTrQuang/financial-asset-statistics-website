import React, { useRef, useEffect, useState } from 'react'
import {
  Chart,
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  TimeScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

Chart.register(
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  TimeScale,
  Tooltip,
  Legend,
  Filler,
)

const COLORS = [
  '#4f6ef7',
  '#34d399',
  '#fbbf24',
  '#f87171',
  '#a78bfa',
  '#38bdf8',
]

/**
 * Normalize a price series to % return from the first data point.
 * @param {Array<{date: string, price: number}>} prices
 * @returns {Array<{date: string, price: number}>}
 */
function toReturnSeries(prices) {
  if (!prices || prices.length === 0) return []
  const base = prices[0].price
  if (base === 0) return prices
  return prices.map((p) => ({ ...p, price: ((p.price - base) / base) * 100 }))
}

/**
 * Compute a Simple Moving Average series aligned to the same date array.
 * Returns null for positions where there are fewer than `period` preceding values.
 * @param {number[]} values - ordered price values (null allowed)
 * @param {number} period
 * @returns {(number|null)[]}
 */
function computeMA(values, period) {
  return values.map((_, i) => {
    const slice = values.slice(Math.max(0, i - period + 1), i + 1).filter((v) => v !== null)
    if (slice.length < period) return null
    return slice.reduce((s, v) => s + v, 0) / slice.length
  })
}

/**
 * ChartContainer – renders a multi-asset line chart using Chart.js.
 * Supports two modes:
 *   - "price"  : absolute price in USD
 *   - "return" : % change from the first data point (normalized, comparable across assets)
 * Supports Moving Average overlay: off / MA7 / MA30 (dashed lines per asset).
 *
 * @param {{ seriesData: Array<{ asset: object, prices: Array<{date: string, price: number}> }> }} props
 */
function ChartContainer({ seriesData }) {
  const canvasRef = useRef(null)
  const chartRef = useRef(null)
  const [mode, setMode] = useState('price')
  const [maMode, setMaMode] = useState('off')

  useEffect(() => {
    if (!canvasRef.current || !seriesData || seriesData.length === 0) return

    const isReturn = mode === 'return'
    const maPeriod = maMode === 'ma7' ? 7 : maMode === 'ma30' ? 30 : null

    const displayData = seriesData.map(({ asset, prices }) => ({
      asset,
      prices: isReturn ? toReturnSeries(prices) : prices,
    }))

    const allDates = [
      ...new Set(displayData.flatMap((s) => s.prices.map((p) => p.date))),
    ].sort()

    const datasets = []

    displayData.forEach(({ asset, prices }, idx) => {
      const priceMap = Object.fromEntries(prices.map((p) => [p.date, p.price]))
      const color = COLORS[idx % COLORS.length]
      const priceValues = allDates.map((d) => priceMap[d] ?? null)

      datasets.push({
        label: asset.label,
        data: priceValues,
        borderColor: color,
        backgroundColor: color + '18',
        borderWidth: 2,
        pointRadius: allDates.length > 90 ? 0 : 3,
        pointHoverRadius: 5,
        tension: 0.3,
        fill: false,
        spanGaps: true,
      })

      if (maPeriod) {
        const maValues = computeMA(priceValues, maPeriod)
        datasets.push({
          label: `${asset.label} MA${maPeriod}`,
          data: maValues,
          borderColor: color,
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderDash: [5, 4],
          pointRadius: 0,
          pointHoverRadius: 0,
          tension: 0.3,
          fill: false,
          spanGaps: true,
        })
      }
    })

    if (chartRef.current) {
      chartRef.current.destroy()
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: { labels: allDates, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            labels: { color: '#e8eaf6', font: { size: 12 } },
          },
          tooltip: {
            backgroundColor: '#1a1d27',
            borderColor: '#2e3250',
            borderWidth: 1,
            titleColor: '#8b90b8',
            bodyColor: '#e8eaf6',
            callbacks: {
              label: (ctx) => {
                const val = ctx.parsed.y
                if (val === null) return null
                if (isReturn) {
                  const sign = val >= 0 ? '+' : ''
                  return ` ${ctx.dataset.label}: ${sign}${val.toFixed(2)}%`
                }
                return ` ${ctx.dataset.label}: $${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
              },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: '#8b90b8', maxTicksLimit: 10, font: { size: 11 } },
            grid: { color: '#2e3250' },
          },
          y: {
            ticks: {
              color: '#8b90b8',
              font: { size: 11 },
              callback: (val) =>
                isReturn
                  ? (val >= 0 ? '+' : '') + val.toFixed(1) + '%'
                  : '$' + val.toLocaleString('en-US', { maximumFractionDigits: 2 }),
            },
            grid: { color: '#2e3250' },
          },
        },
      },
    })

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy()
        chartRef.current = null
      }
    }
  }, [seriesData, mode, maMode])

  const chartTitle = mode === 'price' ? 'Price History' : '% Return (Normalized)'

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h2>{chartTitle}</h2>
        <div className="chart-controls">
          <div className="chart-mode-toggle">
            <button
              className={`mode-btn${mode === 'price' ? ' active' : ''}`}
              onClick={() => setMode('price')}
              type="button"
            >
              Price
            </button>
            <button
              className={`mode-btn${mode === 'return' ? ' active' : ''}`}
              onClick={() => setMode('return')}
              type="button"
            >
              % Return
            </button>
          </div>
          <div className="chart-mode-toggle">
            <button
              className={`mode-btn${maMode === 'off' ? ' active' : ''}`}
              onClick={() => setMaMode('off')}
              type="button"
            >
              No MA
            </button>
            <button
              className={`mode-btn${maMode === 'ma7' ? ' active' : ''}`}
              onClick={() => setMaMode('ma7')}
              type="button"
            >
              MA7
            </button>
            <button
              className={`mode-btn${maMode === 'ma30' ? ' active' : ''}`}
              onClick={() => setMaMode('ma30')}
              type="button"
            >
              MA30
            </button>
          </div>
        </div>
      </div>
      <div className="chart-wrapper">
        <canvas ref={canvasRef} />
      </div>
    </div>
  )
}

export default ChartContainer
