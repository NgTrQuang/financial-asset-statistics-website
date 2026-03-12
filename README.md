# 📊 Financial Asset Statistics — Tra cứu giá tài sản tài chính miễn phí!

> *"Bạn có muốn biết Bitcoin tăng bao nhiêu % trong 6 tháng qua? Vàng đang ở đâu so với đầu năm? EUR/USD biến động thế nào? — Tất cả trong 1 ứng dụng, hoàn toàn miễn phí!"*

## 🌐 Truy cập ngay tại đây

> ### 👉 [https://financial-asset-statistics-website-eight.vercel.app/](https://financial-asset-statistics-website-eight.vercel.app/)
> *Mở trên điện thoại hoặc máy tính — không cần cài đặt, không cần đăng ký!*

---

## 🎉 Giới thiệu

Mình vừa hoàn thành **Financial Asset Statistics** — một web app phân tích giá lịch sử của các tài sản tài chính phổ biến nhất thế giới. Không cần đăng ký, không cần tài khoản, không mất một đồng nào. Chỉ cần click vào link trên và dùng thôi! 🚀

---

## ✨ Ứng dụng có gì hay?

### 📡 Giá realtime — cập nhật mỗi 30 giây
Thanh ticker ngay đầu trang hiển thị **giá live** của tất cả crypto và forex bạn đang theo dõi — kèm % thay đổi 24h. Xanh là tăng 🟢, đỏ là giảm 🔴.

### 📅 Tra cứu lịch sử theo khoảng thời gian tùy chọn
Chọn ngày bắt đầu và ngày kết thúc bất kỳ → ứng dụng tự động kéo dữ liệu giá lịch sử về ngay lập tức.

### 📈 Biểu đồ đường so sánh nhiều tài sản cùng lúc
Chọn nhiều tài sản → biểu đồ tự vẽ đường giá của tất cả trên cùng 1 canvas. So sánh Bitcoin vs Ethereum vs Vàng vs EUR/USD cùng một khoảng thời gian — cực kỳ trực quan!

Hai chế độ hiển thị:
- **Absolute** — giá gốc tính bằng USD
- **Normalized** — chuẩn hoá về 100% để so sánh % tăng/giảm công bằng giữa các tài sản

### 🧮 Thống kê chi tiết cho từng tài sản
Sau khi fetch dữ liệu, mỗi tài sản sẽ có một card thống kê riêng hiển thị:

| Chỉ số | Ý nghĩa |
|---|---|
| 📊 Price Change | % thay đổi giá từ đầu đến cuối kỳ |
| 🔺 Highest Price | Giá cao nhất trong kỳ |
| 🔻 Lowest Price | Giá thấp nhất trong kỳ |
| ➗ Average Price | Giá trung bình cả kỳ |
| 〰️ Volatility (σ) | Độ biến động (độ lệch chuẩn) |
| 📉 Max Drawdown | Mức sụt giảm tối đa từ đỉnh xuống đáy |

### 💾 Xuất dữ liệu ra CSV
Muốn phân tích thêm trên Excel? Nhấn **↓ Export CSV** — toàn bộ dữ liệu giá lịch sử được tải về ngay!

---

## 🗂️ Hỗ trợ 34 tài sản tài chính

### 🟡 Crypto (11 đồng)
`Bitcoin` · `Ethereum` · `Solana` · `BNB` · `XRP` · `Cardano` · `Dogecoin` · `Avalanche` · `Polkadot` · `Chainlink` · `Polygon`

### 🟡 Hàng hóa & Chỉ số (6 tài sản)
`Vàng (XAU/USD)` · `Bạc (XAG/USD)` · `S&P 500 (SPY)` · `NASDAQ (QQQ)` · `Dow Jones (DIA)` · `Dầu WTI (USO)`

### 🔵 Cổ phiếu — tích hợp AlphaVantage miễn phí

### 🟢 Forex (17 cặp tiền)
`EUR/USD` · `GBP/USD` · `AUD/USD` · `NZD/USD` · `JPY/USD` · `CNY/USD` · `CHF/USD` · `CAD/USD` · `SEK/USD` · `NOK/USD` · `MXN/USD` · `BRL/USD` · `INR/USD` · `KRW/USD` · `SGD/USD` · `HKD/USD` · `TRY/USD`

---

## 🛠️ Công nghệ sử dụng

- ⚛️ **React 18 + Vite 5** — UI nhanh, hot reload mượt
- 📊 **Chart.js 4** — biểu đồ đẹp, responsive
- 🌐 **CoinGecko API** — dữ liệu crypto, không cần API key
- 📈 **AlphaVantage API** — vàng, bạc, cổ phiếu, ETF (free key)
- 💱 **Frankfurter / ECB API** — tỷ giá forex chính thức từ ngân hàng ECB, không cần key
- 💾 Cache 2 lớp (in-memory + localStorage, TTL 24h) — không spam API

---

## 🚀 Cách chạy trên máy cá nhân

### Bước 1 — Cài dependencies
```bash
npm install
```

### Bước 2 — Tạo file môi trường
```bash
cp .env.example .env
```
Lấy API key miễn phí tại: https://www.alphavantage.co/support/#api-key

```env
VITE_ALPHAVANTAGE_KEY=your_api_key_here
```

> 💡 CoinGecko và Frankfurter không cần API key — chạy được ngay!

### Bước 3 — Khởi động
```bash
npm run dev
```
Mở http://localhost:5173 trên trình duyệt là xong ✅

### Bước 4 — Build production
```bash
npm run build
```

---

## 📖 Hướng dẫn sử dụng nhanh

```
1. Chọn ngày bắt đầu và ngày kết thúc
2. Tick chọn 1 hoặc nhiều tài sản muốn phân tích
3. Nhấn "Show Statistics"
4. Xem biểu đồ → chuyển Absolute / Normalized để so sánh
5. Cuộn xuống xem card thống kê từng tài sản
6. Nhấn "↓ Export CSV" nếu muốn lưu dữ liệu
```

---

## 📁 Tài liệu dự án

| Tài liệu | Đường dẫn |
|---|---|
| Tổng quan dự án | `docs/project/overview.md` |
| Kiến trúc hệ thống | `docs/project/architecture.md` |
| API contracts | `docs/api/endpoints.md` |
| Module API service | `docs/modules/api-service/api-service.md` |
| Module thống kê | `docs/modules/statistics/statistics.md` |
| Hướng dẫn deployment | `docs/deployment/deployment.md` |
| Roadmap | `docs/roadmap/roadmap.md` |
| Changelog | `docs/changelog/CHANGELOG.md` |
| Hướng dẫn người dùng | `docs/user-guide/user-guide.md` |

---

> 💬 *Nếu bạn thấy hữu ích, hãy ⭐ star repo và chia sẻ cho bạn bè nhé!*
> Mọi góp ý hoặc báo lỗi vui lòng mở Issue trên GitHub. Cảm ơn bạn đã ghé thăm! 🙏

---

## ⚠️ Tuyên bố miễn trừ trách nhiệm

> **Ứng dụng này được xây dựng hoàn toàn vì mục đích học tập và nghiên cứu công nghệ** — nhằm thực hành tích hợp API, xây dựng giao diện React, và xử lý dữ liệu tài chính trong môi trường lập trình.
>
> Tất cả dữ liệu giá, biểu đồ và số liệu thống kê được hiển thị trong ứng dụng **không phải là lời khuyên đầu tư tài chính**, không phải tư vấn mua/bán tài sản, và không phải tài liệu đầu tư dưới bất kỳ hình thức nào.
>
> **Mọi quyết định đầu tư tài chính** dựa trên dữ liệu từ ứng dụng này đều **hoàn toàn thuộc trách nhiệm của người dùng**. Tác giả và dự án không chịu bất kỳ trách nhiệm pháp lý hay tài chính nào phát sinh từ việc sử dụng ứng dụng này cho mục đích đầu tư.
>
> *Đầu tư tài chính luôn tiềm ẩn rủi ro. Hãy tham khảo chuyên gia tài chính được cấp phép trước khi đưa ra bất kỳ quyết định đầu tư nào.*
