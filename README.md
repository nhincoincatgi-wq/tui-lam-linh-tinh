# Cầu qua môn

Giai đoạn 2 · Giải phẫu chi dưới. Đã ngắt dịch vụ tài khoản và chat. Chỉ kết nối lại sau khi cấu hình máy chủ mới hoặc xác nhận đã xoá dữ liệu trên máy chủ cũ.

## Tiến độ ngày 20/12/2026

- Lộ trình 7 ngày trong anatomy.js. Ngày 1 đã có ba phần, ghi chú, tự kiểm tra và sáu câu trắc nghiệm. Nguồn là Giải phẫu chi dưới 2026, trang 5–10. Chỉ đăng nội dung tự biên soạn.
- Trình duyệt lưu phần đang mở, dấu hoàn thành, ghi chú và kết quả. Giữ nguyên lower-limb-v1 và mã câu khi thêm bài. Đổi phiên bản cache trong sw.js và đồng bộ đường dẫn trong index.html, app.js.
- Ngày 2 trong anatomy-day2.js (gp02), trang 11–16. Bốn phần về cơ, mạch và thần kinh vùng mông, bốn câu tự nhớ lại và năm câu trắc nghiệm. Mỗi ngày có ghi chú và tiến độ riêng. Chạy node tests/progress.cjs ở thư mục gốc để kiểm tra.
- Bước tiếp theo là đùi trước và đùi trong, trang 17–29 (gp03). Chưa tích hợp 3D. Không đưa ảnh riêng, tài liệu gốc hoặc đường dẫn cá nhân vào repo.
- Kiểm tra bố cục bằng tests/layout.html ở hai chiều rộng 390 và 1366 px.

## Khung học cũ khi mở rộng sang môn khác

Khai báo trong `study-data.js` một mã phiên bản mới, categories (id, title, icon), primary (thứ tự mã chủ đề), lessons, sources, axes, practice và orders. Dùng mã bài và mã câu riêng cho từng môn.

- Bài học có id, cat, title, source "course", focus, sections (cặp tiêu đề và nội dung), refs, qs, cases và previousKey (mặc định []).
- Câu hỏi có credit, question, options (4 lựa chọn), answer (0–3), explanation, axis, group, fast và family. Câu tình huống trong practice có thêm lesson là mã bài. Ca tự luận có stem, parts và draftKey.
- Chế độ thi cũ trong study-lab.js dùng 6 nhóm, mỗi nhóm 20 câu thi và 10 câu ngày. Kiểm tra lại quy mô đề theo ngân hàng khi thêm môn mới.
- Đồng bộ phiên bản tài nguyên trong index.html và sw.js. Chỉ đăng nội dung được phép công khai. Giữ tài liệu cá nhân trên thiết bị.

GitHub Pages triển khai từ main.

## Nhận diện ngày 1 và 2 · 20/12/2026

Từ trang chủ hoặc trong bài học, chọn Ảnh thực hành hay Mô hình 3D. 18 lượt chỉ điểm trên 9 bản ảnh đã xử lý và 9 cấu trúc 3D. Bấm Enter hoặc Xem đáp án để tự đối chiếu. Vị trí được nhớ riêng theo ngày và chế độ trên trình duyệt. Không lưu câu đoán. Chỉ tải lưới khi mở 3D. Xem atlas/LICENSE.md để biết nguồn và giấy phép. Đọc bộ ảnh JSON từ thiết bị trong bộ nhớ của thẻ. Không đưa PDF hay ảnh vào bản phát hành.

Kiểm tra tại tests/layout.html trên cả hai kích thước, chuyển ngày, thử hiện/ẩn, đổi lượt, xoay và tách mô hình. Chỉ thêm mốc khi đối chiếu rõ vị trí trên ảnh và tên trong bài giảng.
