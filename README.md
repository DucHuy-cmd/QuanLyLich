# Lịch Ôn Thi HK1 — UTC2 Planner (17/12/2026 – 19/01/2027)

Web App (PWA) quản lý lịch ôn thi cuối kỳ 5 học phần (Toán rời rạc, OOP, Tư tưởng Hồ Chí Minh, Thiết kế Web, Kiến trúc & tổ chức máy tính) cùng lịch Tiếng Anh và Gọi NY.

## Tính năng chính
- **Hôm nay & Ngay bây giờ:** Highlight ca đang diễn ra, đếm ngược thời gian ca hiện tại và countdown tới môn thi gần nhất.
- **Tick hoàn thành & Bấm giờ giải đề:** Đồng hồ đếm ngược có chuông báo hết giờ và lưu kết quả.
- **Sổ tay lỗi sai & Hàng chờ Cần bù:** Ghi nhanh điểm số/lỗi sai theo môn và gom các việc chưa kịp làm để bù sau.
- **Nhắc nhở đa kênh:** Thông báo trình duyệt + âm thanh + xuất file `.ics` đưa lên Google Calendar / Apple Calendar.

## Chạy local
```bash
npm install
npm run dev
```

## Build production (Vercel)
- Build Command: `npm run build`
- Output Directory: `dist`
