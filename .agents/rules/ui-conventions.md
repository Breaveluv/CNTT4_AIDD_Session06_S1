---
trigger: glob
globs:
  - "src/**/*.jsx"
  - "src/**/*.css"
  - "index.html"
description: Quy ước giao diện người dùng (màu thương hiệu #b3121b, ngày DD/MM/YYYY, thẻ card, tiếng Việt, điều hướng 3 mục)
---

# Quy ước giao diện (UI Conventions)

Tham khảo bố cục và giao diện trực quan tại `docs/design/rooms.png` và `docs/design/my-bookings.png`. Áp dụng cho mọi thay đổi giao diện trong `src/`:

1. **Màu chủ đạo `#b3121b`:** Dùng màu đỏ `#b3121b` cho tên ứng dụng trên thanh điều hướng, mục điều hướng hoặc bộ lọc đang chọn, và các nút hành động chính (như "Đặt phòng", "Đặt phòng này").
2. **Định dạng ngày `DD/MM/YYYY`:** Mọi ngày hiển thị cho người dùng trên giao diện phải có dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu gửi qua API vẫn giữ dạng ISO `YYYY-MM-DD`.
3. **Danh sách dạng thẻ (card), không dùng bảng:** Mọi danh sách (màn "Phòng họp", màn "Lịch của tôi") trình bày bằng lưới thẻ (card) dễ xem trên điện thoại, tuyệt đối không dùng `<table>`.
4. **Toàn bộ nhãn và thông báo bằng tiếng Việt:** Mọi nhãn giao diện, trạng thái (`Đã đặt`, `Đã hủy`, `Còn trống cả ngày`), thông báo lỗi/thành công và hộp thoại xác nhận phải viết bằng tiếng Việt.
5. **Thanh điều hướng 3 mục & giữ nguyên màn "Đặt phòng":** Thanh điều hướng trên cùng gồm đúng 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. Màn "Đặt phòng" hiện có phải tiếp tục hoạt động bình thường; bấm "Đặt phòng này" ở màn "Phòng họp" chuyển sang đặt đúng phòng và ngày đang chọn.
