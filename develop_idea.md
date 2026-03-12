# Develop Ideas — Financial Asset Statistics Website

> Tài liệu này phân tích trạng thái hiện tại của ứng dụng, đánh giá những gì đã có,
> lý do cần nâng cấp, và đề xuất cải tiến theo từng giai đoạn.

---

## 1. Trạng thái hiện tại (Phase 1 — Hoàn thành)

### 1.1 Những gì đang hoạt động

| Tính năng | Trạng thái | Ghi chú |
|---|---|---|
| Chọn ngày bắt đầu / kết thúc | ✅ | DatePicker component |
| Chọn nhiều assets cùng lúc | ✅ | Grouped toggle chips |
| Biểu đồ đường lịch sử giá | ✅ | Chart.js, multi-dataset |
| Thống kê: change%, max, min, avg, volatility | ✅ | statistics.js |
| Crypto: BTC, ETH, SOL | ✅ | CoinGecko — không cần key, không giới hạn |
| Forex: EUR, AUD, NZD, JPY, CNY vs USD | ✅ | Frankfurter/ECB — không cần key, không giới hạn |
| Gold (XAU/USD) | ✅ | AlphaVantage GOLD_SILVER_HISTORY |
| S&P 500 (SPY) | ✅ | AlphaVantage TIME_SERIES_DAILY |
| Cache in-memory 24h | ✅ | cache.js, key: asset:start:end |
| Provider pattern | ✅ | 3 providers độc lập |
| Unified data schema | ✅ | AssetSeries { asset, currency, points[] } |
| Dark theme UI | ✅ | CSS custom properties |
| Tài liệu đầy đủ | ✅ | docs/ theo DOCUMENTATION_RULES.md |

### 1.2 Giới hạn hiện tại (cần nhận biết)

| Giới hạn | Nguyên nhân | Ảnh hưởng |
|---|---|---|
| AlphaVantage ~25 req/ngày | Free tier | Gold + SPY bị rate-limit nếu fetch nhiều lần/ngày |
| Cache chỉ tồn tại trong RAM | Không dùng localStorage | Xóa khi reload trang → tốn thêm API call |
| Lỗi một asset làm hỏng toàn bộ | `Promise.all` fail-fast | Nếu Gold lỗi, các asset khác cũng không hiển thị |
| Y-axis dùng $ cho tất cả | Không phân biệt đơn vị | JPY/USD (~0.0065) và BTC (~$80k) không so được trực quan |
| Không có giá trị mặc định ngày | User phải nhập tay | UX kém, dễ quên chọn ngày |
| Chart không tự động cập nhật khi bỏ chọn asset | Phải bấm lại "Show Statistics" | Trải nghiệm không liền mạch |
| Chỉ có 1 kiểu biểu đồ (line) | Chưa có normalized return | Khó so sánh tài sản có giá trị khác nhau nhiều |

---

## 2. Tại sao cần nâng cấp

### 2.1 Vấn đề UX nghiêm trọng nhất

**A. Không có default date range**
- Hiện tại: user mở app → 2 ô ngày trống → phải nhập tay trước khi làm gì
- Hậu quả: trải nghiệm đầu tiên kém, khả năng cao user không biết cần nhập gì
- Fix: pre-fill `startDate = daysAgo(365)`, `endDate = today()` trong `useState`

**B. Lỗi một asset phá hỏng toàn bộ**
- Hiện tại: `Promise.all([...])` — nếu 1 asset lỗi (ví dụ Gold rate-limit) thì tất cả assets đều không hiển thị, kể cả Bitcoin đã fetch thành công
- Hậu quả: user mất dữ liệu hợp lệ vì lỗi không liên quan
- Fix: dùng `Promise.allSettled()` + hiển thị từng asset độc lập, asset nào lỗi thì show error card riêng

**C. Chart không thể so sánh trực quan giữa tài sản có giá khác nhau**
- Hiện tại: BTC (~$80,000) và CNY/USD (~$0.14) trên cùng 1 trục Y → CNY/USD gần như thành đường thẳng phẳng
- Hậu quả: biểu đồ multi-asset kém ý nghĩa khi chọn assets có đơn vị giá khác xa nhau
- Fix: thêm "Normalized % Return" chart (tất cả assets bắt đầu từ 0%, hiển thị % thay đổi so với ngày đầu)

### 2.2 Vấn đề kỹ thuật

**D. Cache không persist qua reload**
- Hiện tại: cache.js dùng `Map` trong memory → reload trang = mất cache
- Hậu quả: AlphaVantage quota bị tiêu mỗi lần reload (25 req/ngày hết nhanh)
- Fix: persist cache vào `localStorage` với serialization JSON, giữ TTL logic

**E. Không có loading state per-asset**
- Hiện tại: 1 `loading` boolean cho toàn bộ → không biết asset nào đang chờ
- Fix: `loadingMap: { [assetId]: boolean }` → mỗi asset có skeleton riêng

---

## 3. Đề xuất cải tiến theo giai đoạn

### Phase 2 — Enhancements ✅ Đã triển khai

#### 2.1 ✅ Default date range

**Cần thay đổi:** `App.jsx`

```js
// Trước
const [startDate, setStartDate] = useState('')
const [endDate, setEndDate] = useState('')

// Sau
const [startDate, setStartDate] = useState(daysAgo(365))
const [endDate, setEndDate] = useState(today())
```

**Tại sao:** Ngay khi mở app, user thấy dữ liệu sẵn sàng để fetch, không cần phải
tìm hiểu UI. Đây là tiêu chuẩn của mọi ứng dụng tài chính (TradingView, Yahoo Finance).

---

#### 2.2 ✅ Per-asset error handling với `Promise.allSettled`

**Cần thay đổi:** `App.jsx`

```js
// Trước: Promise.all → lỗi 1 asset = mất tất cả
const results = await Promise.all(
  selectedAssets.map(asset => fetchAssetHistory(asset, startDate, endDate))
)

// Sau: Promise.allSettled → lỗi 1 asset không ảnh hưởng asset khác
const settled = await Promise.allSettled(
  selectedAssets.map(asset => fetchAssetHistory(asset, startDate, endDate))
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
    errors.push({ asset, message: result.reason.message })
  }
})
```

**Tại sao:** Khi Gold bị rate-limit, Bitcoin và EUR/USD vẫn hiển thị được. Đây là
behavior đúng theo UX — chỉ báo lỗi cho asset bị lỗi, không ảnh hưởng asset khác.

---

#### 2.3 ✅ localStorage cache (persist qua reload)

**Cần tạo file mới hoặc mở rộng:** `services/cache.js`

```js
// Thêm localStorage persistence
export function cacheSet(key, value, ttl = HISTORICAL_TTL_MS) {
  const entry = { value, storedAt: Date.now(), ttl }
  cache.set(key, entry)
  try {
    localStorage.setItem(`fasw:${key}`, JSON.stringify(entry))
  } catch (_) {}
}

export function cacheGet(key) {
  // Check memory first
  let entry = cache.get(key)
  // Fall back to localStorage
  if (!entry) {
    try {
      const raw = localStorage.getItem(`fasw:${key}`)
      if (raw) entry = JSON.parse(raw)
    } catch (_) {}
  }
  if (!entry) return null
  if (Date.now() - entry.storedAt > entry.ttl) {
    cache.delete(key)
    localStorage.removeItem(`fasw:${key}`)
    return null
  }
  return entry.value
}
```

**Tại sao:** Với AlphaVantage chỉ có 25 req/ngày, mỗi lần reload trang là tốn thêm
1-2 request cho Gold và SPY. localStorage cache giúp tiết kiệm toàn bộ quota sau lần
fetch đầu tiên trong ngày.

---

#### 2.4 ✅ Normalized % Return Chart

**Cần thêm vào:** `ChartContainer.jsx` + toggle button trong UI

Thay vì 1 trục Y chung (giá tuyệt đối), normalize tất cả về % thay đổi so với điểm đầu:

```js
// Normalize: điểm đầu = 0%, các điểm sau = % thay đổi so với điểm đầu
const normalizeToPercent = (prices) => {
  if (!prices || prices.length === 0) return []
  const base = prices[0].price
  return prices.map(p => ({ ...p, price: ((p.price - base) / base) * 100 }))
}
```

**Tại sao:** Đây là cách duy nhất để so sánh BTC ($80k) vs CNY/USD ($0.14) vs
Gold ($2000) trên cùng 1 biểu đồ một cách có ý nghĩa. Tất cả ứng dụng phân tích
tài chính chuyên nghiệp đều có chế độ "% Return" bên cạnh "Price".

---

#### 2.5 ✅ Export CSV

**Cần tạo:** `utils/export.js` + button trong UI

```js
export function exportToCsv(seriesData) {
  // Merge tất cả assets vào 1 bảng
  const allDates = [...new Set(seriesData.flatMap(s => s.prices.map(p => p.date)))].sort()
  const header = ['Date', ...seriesData.map(s => s.asset.label)]
  const rows = allDates.map(date => {
    const row = [date]
    seriesData.forEach(({ prices }) => {
      const point = prices.find(p => p.date === date)
      row.push(point ? point.price.toFixed(4) : '')
    })
    return row
  })
  const csv = [header, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `asset-history-${new Date().toISOString().slice(0,10)}.csv`
  a.click()
}
```

**Tại sao:** Feature phổ biến nhất được yêu cầu trong ứng dụng tài chính. Cho phép
user phân tích tiếp trong Excel/Python mà không cần scrape lại.

---

### Phase 3 — Advanced Features ✅ Triển khai một phần

#### 3.1 ✅ Thêm tài sản: Silver, GBP, CHF

| Asset | Symbol | API | Endpoint |
|---|---|---|---|
| Silver | SILVER | AlphaVantage | GOLD_SILVER_HISTORY |
| Dầu thô (WTI) | WTI | AlphaVantage | BRENT_AND_WTI_CRUDE_OIL_PRICES |
| NASDAQ | QQQ | AlphaVantage | TIME_SERIES_DAILY |
| Dow Jones | DIA | AlphaVantage | TIME_SERIES_DAILY |
| GBP/USD | GBP | Frankfurter | FX time series |
| CHF/USD | CHF | Frankfurter | FX time series |

> **Đã triển khai:** Silver, GBP, CHF đã được thêm (v1.4.0). `fetchGoldHistory` → `fetchCommodityHistory(id, symbol)` tổng quát hóa cho cả Gold và Silver.
> Dầu thô và ETF vẫn để lại cho Phase 4 (cần kiểm tra free tier `BRENT_AND_WTI_CRUDE_OIL_PRICES`).

---

#### 3.2 ✅ Thống kê nâng cao (partial)

| Metric | Mô tả | Lý do thêm |
|---|---|---|
| ✅ **Moving Average (MA7, MA30)** | Trung bình động 7 và 30 ngày | Giúp nhìn trend, phổ biến trong kỹ thuật phân tích |
| ✅ **Maximum Drawdown** | % sụt giảm lớn nhất từ đỉnh xuống đáy | Đo rủi ro thực tế tốt hơn volatility thô |
| **Sharpe Ratio** | Tỷ lệ lợi nhuận/rủi ro (cần risk-free rate) | Tiêu chuẩn đánh giá hiệu quả đầu tư |
| **Correlation matrix** | Hệ số tương quan giữa các assets | Ứng dụng phân bổ danh mục, đa dạng hóa rủi ro |

```js
// Ví dụ: Maximum Drawdown
export function calculateMaxDrawdown(prices) {
  let maxPrice = -Infinity
  let maxDrawdown = 0
  for (const { price } of prices) {
    if (price > maxPrice) maxPrice = price
    const drawdown = (maxPrice - price) / maxPrice
    if (drawdown > maxDrawdown) maxDrawdown = drawdown
  }
  return maxDrawdown * 100
}
```

---

#### 3.3 Realtime price ticker

- Polling mỗi 30 giây cho giá hiện tại (không cần historical)
- CoinGecko: `GET /simple/price?ids=bitcoin&vs_currencies=usd` — hoàn toàn free
- AlphaVantage: `GLOBAL_QUOTE` endpoint — 5 req/phút free tier
- Frankfurter: `GET /latest?base=EUR&symbols=USD` — không giới hạn

---

#### 3.4 Mobile layout

Hiện tại UI chưa được tối ưu cho màn hình nhỏ:
- Chart chiều cao cố định → cần `aspect-ratio` responsive
- Asset chips → cần scroll ngang hoặc collapse trên mobile
- Statistics grid → cần chuyển từ grid sang stack trên màn hình < 480px

---

## 4. Thứ tự triển khai

| Trạng thái | Item | Effort | Impact |
|---|---|---|---|
| ✅ | Default date range | 5 phút | Rất cao — fix UX đầu tiên |
| ✅ | Per-asset error (`allSettled`) | 30 phút | Cao — fix bug nghiêm trọng |
| ✅ | localStorage cache | 1 giờ | Cao — tiết kiệm AlphaVantage quota |
| ✅ | Normalized % return chart | 2 giờ | Cao — tính năng phân tích cốt lõi |
| ✅ | Export CSV | 1 giờ | Trung bình — được yêu cầu nhiều |
| ✅ | Thêm Silver, GBP, CHF | 30 phút | Trung bình — mở rộng coverage |
| ✅ | Moving Average overlay (MA7/MA30) | 2 giờ | Trung bình — nâng cấp chart |
| ✅ | Max Drawdown stat | 1 giờ | Trung bình — nâng cấp statistics |
| ✅ | Mobile layout | 3 giờ | Tùy người dùng |
| ✅ | Realtime ticker (30s polling) | 4 giờ | Tùy nhu cầu |
| ✅ | Oil (USO), NASDAQ (QQQ), Dow Jones (DIA) | 2 giờ | Trung bình — mở rộng coverage |
| 🟢 Tiếp theo | Dark/light mode toggle | 2 giờ | UX nâng cao |
| 🟢 Tiếp theo | Sharpe Ratio / Correlation matrix | 3 giờ | Phân tích chuyên sâu |
| 🟢 Tiếp theo | User watchlists (localStorage) | 3 giờ | Personalization |

---

## 5. Tóm tắt

**Phase 1 → Phase 4 + v1.6.0 đã hoàn thành.** Ứng dụng hiện tại (v1.6.0):
- **34 assets**: 11 crypto (CoinGecko) + 6 commodity/stock (AlphaVantage) + 17 forex (Frankfurter)
- **3 API providers** (historical) + **realtimeService.js** (Crypto + Forex live prices, no AV calls)
- Two-layer cache (memory + localStorage, TTL 24h, prefix `fasw:`)
- Per-asset error handling (`Promise.allSettled`)
- Normalized % Return chart toggle + Moving Average overlay (MA7/MA30)
- Max Drawdown statistic
- Export CSV
- Realtime ticker bar (30s polling, CoinGecko batch + Frankfurter batch — 2 requests only)
- Mobile-responsive layout (768px + 480px breakpoints)
- AlphaVantage quota protected: no realtime polling for commodity/stock assets
- Provider pattern, unified schema, đầy đủ tài liệu

**Bước tiếp theo (Phase 5)** theo thứ tự ưu tiên:

1. **Dark/light mode toggle** — CSS variable swap, persist to localStorage
2. **Sharpe Ratio** — thêm vào `statistics.js` (cần risk-free rate input)
3. **Correlation matrix** — bảng hệ số tương quan giữa các assets được chọn
4. **User watchlists** — lưu danh sách assets yêu thích vào localStorage
