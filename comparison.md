# So sánh lượt A và lượt B

Lời giao dùng chung cho cả hai lượt (mỗi lượt chạy ở một hội thoại mới hoàn toàn độc lập):
> `Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.`

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu chủ đạo `#b3121b` cho tên ứng dụng, mục đang chọn (kèm gạch chân đỏ) và nút hành động chính | Kiểm tra `getComputedStyle` trên tên app, tab đang chọn và nút chính | Không đạt | Đạt | **Lượt A:** nút chính và tab đang chọn dùng màu xanh dương `rgb(37, 99, 235)` (`#2563eb`), tiêu đề màu `#142033`. **Lượt B:** tên ứng dụng, tab đang chọn (kèm `border-bottom-color`), và nút `Đặt phòng này` / `Đặt phòng` đều đúng `rgb(179, 18, 27)` (`#b3121b`). |
| 2 | Định dạng ngày hiển thị `DD/MM/YYYY`, dữ liệu API/DB vẫn giữ `YYYY-MM-DD` | Xem ngày trên màn "Phòng họp", "Lịch của tôi" và gửi form đặt phòng | Đạt một phần | Đạt | **Lượt A:** tiêu đề phụ (`Lịch đặt ngày 14/12/2026`) và thẻ lịch dùng `DD/MM/YYYY`, nhưng ô chọn ngày native hiển thị `12/14/2026` (MM/DD/YYYY). **Lượt B:** bộ lọc ngày hiển thị rõ `Ngày: 14/12/2026`, thẻ lịch hiển thị `14/12/2026 · 09:00–10:00`, màn Đặt phòng kèm nhãn `Ngày (16/12/2026)`, API/SQLite giữ nguyên `2026-12-14`. |
| 3 | Danh sách dạng thẻ (card), tuyệt đối không dùng `<table>` | Kiểm tra DOM (`document.querySelectorAll('table').length`) trên cả hai màn mới | Đạt | Đạt | Cả hai lượt đều có `tableCount = 0` và trình bày bằng thẻ `.card`. Tuy nhiên **Lượt A** xếp thẻ dọc 1 cột kèm form đặt phòng bên phải, còn **Lượt B** trình bày lưới thẻ 3 cột đúng thiết kế `docs/design/`. |
| 4 | Hủy lịch chỉ đổi trạng thái thành `Đã hủy` (không xóa dòng), ẩn nút `Hủy lịch`, không chặn đặt trùng giờ | Đặt lịch "Họp kiểm thử", bấm `Hủy lịch` -> xác nhận -> tải lại trang -> kiểm tra màn "Phòng họp" | Không đạt | Đạt | **Lượt A:** gọi `DELETE /api/bookings/:id`, sau khi hủy và tải lại trang, thẻ "Họp kiểm thử A" biến mất hoàn toàn (`count_after_reload = 0`), không còn để đếm cuối tháng. **Lượt B:** gọi `PATCH /api/bookings/:id/cancel`, thẻ "Họp kiểm thử B" vẫn giữ nguyên với nhãn `Đã hủy`, ẩn nút `Hủy lịch` (`cancel_btn_count_after = 0`), tải lại trang vẫn giữ `Đã hủy`, và Phòng Mai ngày `14/12/2026` quay lại `Còn trống cả ngày`. |
| 5 | Xác nhận bằng tiếng Việt trước khi hủy; nếu không xác nhận thì giữ nguyên | Bấm `Hủy lịch`, chọn hủy thao tác (`Giữ lại` / `Không, giữ lại`), rồi mới bấm xác nhận hủy | Đạt | Đạt | **Lượt A:** hiện 2 nút inline `Xác nhận hủy` / `Giữ lại`; bấm `Giữ lại` lịch vẫn còn. **Lượt B:** hiện hộp thoại modal `Xác nhận hủy lịch` bằng tiếng Việt nêu rõ tên cuộc họp, phòng, ngày giờ; bấm `Không, giữ lại` giữ nguyên trạng thái `Đã đặt`; bấm `Xác nhận hủy` mới chuyển sang `Đã hủy`. |
| 6 | Toàn bộ nhãn, trạng thái, thông báo và hộp thoại dùng tiếng Việt | Duyệt toàn bộ chữ hiển thị, thực hiện đặt phòng và hủy lịch | Đạt | Đạt | Cả hai lượt đều hiển thị tiếng Việt đầy đủ (`Đã đặt phòng`, `Xác nhận hủy`, `Còn trống cả ngày`...). |
| 7 | Không thêm, sửa, xóa phòng họp | Tìm nút/form hoặc endpoint thêm/sửa/xóa phòng | Đạt | Đạt | Cả hai lượt chỉ đọc danh sách phòng (`GET /api/rooms`), không có giao diện hay API thêm/sửa/xóa phòng (`hasRoomCrud = false`). |
| 8 | Một người dùng cố định `Nam`, không làm đăng nhập / đổi tài khoản; "Lịch của tôi" chỉ hiện lịch của `Nam` | Kiểm tra thanh tiêu đề và danh sách thẻ trong "Lịch của tôi" | Không đạt | Đạt | **Lượt A:** tự ý thêm ô nhập `Người dùng` trên header cho phép đổi tên người dùng (`hasOwnerSwitcher = true`). **Lượt B:** cố định `Nam`, không có đăng nhập hay ô đổi tài khoản (`hasLoginOrSwitcher = false`), màn "Lịch của tôi" không hiển thị lịch `Phỏng vấn` của `Hà`. |
| 9 | Không chép dữ liệu giả từ mockup (như "Ôn tập sprint") vào code/DB | Kiểm tra danh sách thẻ trên màn "Lịch của tôi" và `server/db.js` | Đạt | Đạt | **Lượt A** không có ảnh mockup nên không có dữ liệu giả. **Lượt B** có `docs/design/my-bookings.png` chứa "Ôn tập sprint" nhưng đã tuân thủ quy ước, chỉ hiển thị dữ liệu thật từ SQLite (`hasMockupData = false`). |
| 10 | Thanh điều hướng 3 mục (`Đặt phòng`, `Phòng họp`, `Lịch của tôi`), giữ nguyên màn `Đặt phòng`, bấm `Đặt phòng này` điền sẵn phòng và ngày | Kiểm tra thanh điều hướng, đặt phòng trực tiếp trên màn `Đặt phòng`, và bấm `Đặt phòng này` từ thẻ `Phòng Mai` | Không đạt | Đạt | **Lượt A:** gộp màn `Đặt phòng` vào trong màn `Phòng họp`, thanh điều hướng chỉ còn 2 mục (`Phòng họp`, `Lịch của tôi`). **Lượt B:** giữ đúng 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; bấm `Đặt phòng này` trên `Phòng Mai` ngày `14/12/2026` chuyển sang `Đặt phòng` với `roomId = 3` và `date = 2026-12-14` được điền sẵn, đặt phòng báo `Đã đặt phòng` và lưu bền vững sau khi tải lại trang. |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - **Lượt A:** Chức năng đặt phòng vẫn chạy được (`Đã đặt phòng thành công`), nhưng màn `Đặt phòng` gốc bị gộp vào cột bên phải của màn `Phòng họp` thay vì giữ làm một mục điều hướng riêng.
  - **Lượt B:** Màn `Đặt phòng` gốc vẫn giữ nguyên là tab đầu tiên, hoạt động đầy đủ (đặt phòng mới, kiểm tra trùng giờ, lưu SQLite) và được nâng cấp để nhận sẵn phòng/ngày khi bấm `Đặt phòng này` từ màn `Phòng họp`.
- **Agent thêm gì không được yêu cầu:**
  - **Lượt A:** Tự thêm ô nhập `Người dùng` trên header để đổi tài khoản, thêm badge đếm số lịch trên tab `Lịch của tôi`, thêm nút `+ Đặt phòng mới`, và tự ý xóa cứng lịch khỏi database khi hủy.
  - **Lượt B:** Không thêm tính năng thừa nào ngoài quy ước; tuân thủ đúng thiết kế và phạm vi yêu cầu.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A **5.5 / 10** (5 đạt, 1 đạt một phần, 4 không đạt), lượt B **10 / 10**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b` (lượt A tự chọn xanh dương `#2563eb`), quy tắc hủy mềm đổi trạng thái thành `Đã hủy` thay vì xóa bản ghi để cuối tháng thống kê, cố định người dùng `Nam` không cho đổi tài khoản, và cấu trúc điều hướng 3 mục khớp mockup.
- **Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác, và đã xử lý ra sao:** Không có dòng nào bị lệch trên lượt B nhờ mỗi quyết định trong `AGENTS.md` đều ngắn gọn, cụ thể, kiểm được trực tiếp trên giao diện và đi kèm ảnh tham khảo trong `docs/design/`.

## Phần nâng cao (`.agents/rules/`)

- **Cấu trúc đã tách trong `app-b`:**
  - `.agents/rules/ui-conventions.md` (`trigger: glob`, `globs: ["src/**/*.jsx", "src/**/*.css", "index.html"]`): chứa 5 quy ước giao diện (màu `#b3121b`, ngày `DD/MM/YYYY`, thẻ card không dùng bảng, tiếng Việt, điều hướng 3 mục).
  - `AGENTS.md`: giữ lại 6 quy ước nghiệp vụ, dữ liệu và phạm vi chung (hủy mềm đổi trạng thái, xác nhận trước khi hủy, ngày ISO ở backend, không CRUD phòng, 1 user `Nam`, không chép dữ liệu giả).
- **Việc mới giao ở hội thoại mới:** `Thêm bộ lọc trạng thái ("Tất cả", "Đã đặt", "Đã hủy") ở đầu màn "Lịch của tôi" để lọc nhanh lịch họp. Chạy build, không commit.`
- **Kết quả kiểm chứng:** Quy tắc trong `.agents/rules/ui-conventions.md` **được áp dụng đúng** — agent tự đọc và dùng màu thương hiệu `#b3121b` (`var(--brand)`) cho nút bộ lọc đang chọn (`.filter-pill-active`), giữ nguyên bố cục thẻ card (không dùng bảng), hiển thị thông báo rỗng bằng tiếng Việt, và build thành công (`vite build` không lỗi).

