# Cầu qua môn

Trang học đang để trống. Đã ngắt dịch vụ tài khoản và chat. Chỉ kết nối lại sau khi cấu hình máy chủ mới hoặc xác nhận đã xoá dữ liệu trên máy chủ cũ.

## Thêm môn

Khai báo trong `study-data.js` một mã phiên bản mới, categories (id, title, icon), primary (thứ tự mã chủ đề), lessons, sources, axes, practice và orders. Dùng mã bài và mã câu riêng cho từng môn.

- Bài học có id, cat, title, source "course", focus, sections (cặp tiêu đề và nội dung), refs, qs, cases và previousKey (mặc định []).
- Câu hỏi có credit, question, options (4 lựa chọn), answer (0–3), explanation, axis, group, fast và family. Câu tình huống trong practice có thêm lesson là mã bài. Ca tự luận có stem, parts và draftKey.
- Chế độ thi cũ trong study-lab.js dùng 6 nhóm, mỗi nhóm 20 câu thi và 10 câu ngày. Kiểm tra lại quy mô đề theo ngân hàng khi thêm môn mới.
- Đồng bộ phiên bản tài nguyên trong index.html và sw.js. Chỉ đăng nội dung được phép công khai. Giữ tài liệu cá nhân trên thiết bị.

GitHub Pages triển khai từ main.
