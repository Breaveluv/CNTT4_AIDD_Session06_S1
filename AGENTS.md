# Quy ước dự án (AGENTS.md)

Các quy ước về giao diện (màu sắc, bố cục thẻ, định dạng ngày hiển thị, điều hướng, tiếng Việt) đã được tách sang `.agents/rules/ui-conventions.md` (tự động kích hoạt khi chỉnh sửa `src/**/*.jsx`, `src/**/*.css`, `index.html`).

Các quyết định về nghiệp vụ, dữ liệu và phạm vi áp dụng chung cho toàn dự án:

1. **Hủy lịch chỉ đổi trạng thái, không xóa:** Khi hủy lịch, cập nhật trạng thái bản ghi trong SQLite thành `cancelled` (hiển thị nhãn `Đã hủy`), giữ nguyên thẻ lịch trong danh sách và ẩn nút "Hủy lịch". Lịch đã hủy không được tính là trùng giờ khi đặt phòng mới.
2. **Xác nhận trước khi hủy:** Bấm nút "Hủy lịch" phải hiện hộp thoại xác nhận bằng tiếng Việt trước khi gửi yêu cầu hủy; nếu người dùng không xác nhận thì lịch vẫn giữ nguyên trạng thái `Đã đặt`.
3. **Dữ liệu ngày chuẩn ISO ở backend:** API và SQLite luôn lưu và trao đổi ngày theo định dạng `YYYY-MM-DD`.
4. **Không thêm, sửa, xóa phòng họp:** Danh sách phòng do hành chính quản lý; ứng dụng chỉ đọc danh sách phòng từ SQLite, không tạo nút hay API thêm, sửa, xóa phòng.
5. **Một người dùng cố định `Nam`, không làm đăng nhập:** Không tạo màn hình đăng nhập hay chuyển tài khoản; màn "Lịch của tôi" chỉ hiển thị các lịch của `Nam`.
6. **Không chép dữ liệu giả từ ảnh thiết kế:** Chỉ lấy bố cục và phong cách từ `docs/design/`, không đưa dữ liệu minh họa trong mockup (ví dụ "Ôn tập sprint") vào database hay giao diện; chỉ hiển thị dữ liệu thật từ SQLite.
