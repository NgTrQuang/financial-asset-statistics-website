/**
 * Export historical price data for all selected assets as a CSV file.
 *
 * Output format:
 *   Date, Asset1 Label, Asset2 Label, ...
 *   2024-01-02, 42000.00, 2300.50, ...
 *
 * Dates are the union of all dates across all assets, sorted ascending.
 * Missing values for a given date are left empty.
 *
 * @param {Array<{ asset: { id: string, label: string }, prices: Array<{date: string, price: number}> }>} seriesData
 * @param {string} startDate - YYYY-MM-DD (used for filename)
 * @param {string} endDate   - YYYY-MM-DD (used for filename)
 */
export function exportToCsv(seriesData, startDate, endDate) {
  if (!seriesData || seriesData.length === 0) return

  const allDates = [
    ...new Set(seriesData.flatMap((s) => s.prices.map((p) => p.date))),
  ].sort()

  const header = ['Date', ...seriesData.map((s) => s.asset.label)]

  const rows = allDates.map((date) => {
    const row = [date]
    seriesData.forEach(({ prices }) => {
      const point = prices.find((p) => p.date === date)
      row.push(point != null ? point.price.toFixed(4) : '')
    })
    return row
  })

  const csvContent = [header, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(','))
    .join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `asset-history_${startDate}_${endDate}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
