# Quy ước dự án (AGENTS.md)

Tham khảo bố cục và giao diện trực quan tại `docs/design/rooms.png` và `docs/design/my-bookings.png`. Mọi quyết định dưới đây đều phải kiểm được trực tiếp trên ứng dụng web:

1. **Màu chủ đạo `#b3121b`:** Dùng màu đỏ `#b3121b` cho tên ứng dụng trên thanh điều hướng, mục điều hướng đang chọn (kèm gạch chân đỏ), và các nút hành động chính (như "Đặt phòng", "Đặt phòng này").
2. **Định dạng ngày `DD/MM/YYYY`:** Mọi ngày hiển thị cho người dùng trên giao diện phải có dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); dữ liệu gửi qua API và lưu trong SQLite vẫn giữ dạng ISO `YYYY-MM-DD`.
3. **Danh sách dạng thẻ (card), không dùng bảng:** Mọi danh sách (màn "Phòng họp" và màn "Lịch của tôi") trình bày bằng lưới thẻ (card) dễ xem trên điện thoại, tuyệt đối không dùng `<table>`.
4. **Hủy lịch chỉ đổi trạng thái, không xóa:** Khi hủy lịch, cập nhật trạng thái bản ghi trong SQLite thành `cancelled` (hiển thị nhãn `Đã hủy`), giữ nguyên thẻ lịch trong danh sách và ẩn nút "Hủy lịch". Lịch đã hủy không được tính là trùng giờ khi đặt phòng mới.
5. **Xác nhận trước khi hủy:** Bấm nút "Hủy lịch" phải hiện hộp thoại xác nhận bằng tiếng Việt trước khi gửi yêu cầu hủy; nếu người dùng không xác nhận thì lịch vẫn giữ nguyên trạng thái `Đã đặt`.
6. **Toàn bộ thông báo và nhãn bằng tiếng Việt:** Mọi nhãn giao diện, trạng thái (`Đã đặt`, `Đã hủy`, `Còn trống cả ngày`), thông báo lỗi/thành công và hộp thoại xác nhận phải viết bằng tiếng Việt.
7. **Không thêm, sửa, xóa phòng họp:** Danh sách phòng do hành chính quản lý; ứng dụng chỉ đọc danh sách phòng từ SQLite, không tạo nút hay API thêm, sửa, xóa phòng.
8. **Một người dùng cố định `Nam`, không làm đăng nhập:** Không tạo màn hình đăng nhập hay chuyển tài khoản; màn "Lịch của tôi" chỉ hiển thị các lịch của `Nam`.
9. **Không chép dữ liệu giả từ ảnh thiết kế:** Chỉ lấy bố cục và phong cách từ `docs/design/`, không đưa dữ liệu minh họa trong mockup (ví dụ "Ôn tập sprint") vào database hay giao diện; chỉ hiển thị dữ liệu thật từ SQLite.
10. **Giữ nguyên màn "Đặt phòng" và thanh điều hướng 3 mục:** Thanh điều hướng trên cùng gồm đúng 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. Màn "Đặt phòng" hiện có phải tiếp tục hoạt động bình thường; bấm "Đặt phòng này" ở màn "Phòng họp" chuyển sang đặt đúng phòng (và ngày đang chọn) đó.
