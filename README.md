# Bài tập Session 06 — Đặt phòng họp (`app-b`)

So sánh kết quả khi giao cùng một yêu cầu cho AI Agent trước (`app-a`, không có quy ước) và sau (`app-b`, có `AGENTS.md` + `docs/design/` + `.agents/rules/`).

## Chạy ứng dụng

```bash
npm install
npm run server   # API tại http://localhost:5191
npm run dev      # Web tại http://localhost:5190
```

## Tài liệu quy ước & đối chiếu

- [AGENTS.md](./AGENTS.md) — Quy ước nghiệp vụ, dữ liệu và phạm vi dự án
- [.agents/rules/ui-conventions.md](./.agents/rules/ui-conventions.md) — Quy ước giao diện kích hoạt theo glob (`src/**/*.jsx`, `src/**/*.css`, `index.html`)
- [docs/design/](./docs/design/) — Ảnh thiết kế tham khảo (`rooms.png`, `my-bookings.png`)
- [comparison.md](./comparison.md) — Bảng so sánh chi tiết 10 quyết định giữa Lượt A và Lượt B (kèm kết quả phần nâng cao)

## So sánh ảnh màn hình (Lượt A vs Lượt B)

### Màn Phòng họp
![So sánh màn Phòng họp](./docs/screenshots/compare-rooms.png)

### Màn Lịch của tôi
![So sánh màn Lịch của tôi](./docs/screenshots/compare-my-bookings.png)
