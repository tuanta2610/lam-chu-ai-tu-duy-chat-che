# Website tập huấn "Làm chủ Trí tuệ nhân tạo bằng Tư duy Toán học"

Website tĩnh (HTML/CSS/JS thuần, không cần build) cho buổi tập huấn sinh viên Khoa Toán – Tin học, 13/12/2026.

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Trang chủ: tài liệu tải về, lịch trình 150 phút, 4 trạm thực hành, quy tắc, tài nguyên |
| `ly-thuyet.html` | Mở đầu (quy trình 5 bước của tư duy toán học) và tóm tắt 4 chuyên đề |
| `tram-1.html` … `tram-4.html` | 4 trạm thực hành (prompt chép sẵn, bảng chấm tự tính, checklist, quiz tình huống, trình tạo câu khai báo) |
| `la-ban.html` | Hướng dẫn La bàn B–Đ–N–T và phiếu La bàn điền trực tuyến (lưu trên trình duyệt, chép / in kết quả) |
| `thu-vien-prompt.html` | Thư viện prompt có tìm kiếm và lọc |
| `cong-cu.html` | Bảng công cụ AI theo nhóm, có tìm kiếm và lọc |
| `assets/` | `style.css`, `app.js` (header/nav dùng chung song ngữ, nút chép, chọn hình nền, các công cụ tương tác) |
| `files/` | Slide PPTX và PDF, phiếu La bàn DOCX, Tài liệu học viên DOCX |
| `en/` | Bản tiếng Anh của 9 trang (cùng tên file). Tiếng Việt là mặc định ở gốc; nút **VI / EN** ở thanh trên cùng chuyển qua lại, giữ nguyên trang đang xem |
| `assets/bg/` | 4 hình nền SVG chủ đề Toán – AI: `neural`, `formulas`, `loss`, `matrix`. Người xem chọn bằng nút radio ở khung đầu mỗi trang; lựa chọn lưu trong trình duyệt |

## Xem thử trên máy

```bash
cd website
python3 -m http.server 8765
```

Mở http://127.0.0.1:8765

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `lam-chu-ai-tu-duy-chat-che`).
2. Đẩy toàn bộ nội dung thư mục `website/` lên nhánh `main` (file `index.html` nằm ở gốc repo).
3. Vào **Settings → Pages → Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
4. Sau 1–2 phút, site có địa chỉ `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

File `.nojekyll` đã có sẵn để GitHub Pages phục vụ nguyên trạng các file.

## Khi sửa nội dung

- Sửa trang tiếng Việt thì sửa luôn trang cùng tên trong `en/` (trong `en/`, đường dẫn tới tài nguyên là `../assets/` và `../files/`).
- Sau khi sửa `style.css` hoặc `app.js`, tăng số `?v=` trong thẻ `<link>`/`<script>` của mọi trang để trình duyệt tải bản mới.
