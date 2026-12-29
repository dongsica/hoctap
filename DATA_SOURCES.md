# Nguồn dữ liệu

## Chương trình học

- Văn bản: Chương trình giáo dục phổ thông môn Toán, ban hành kèm Thông tư 32/2018/TT-BGDĐT (Bộ Giáo dục và Đào tạo).
- Bản đã đọc (trang bên thứ ba, lớp 2, truy cập 2026-12-29):
  https://navi.edu.vn/thu-vien/wp-content/uploads/2024/08/chuong-trinh-moi-gdpt-2018-mon-toan-lop-2.pdf
- Dùng để: xác định dạng bài; trường `yeuCauCanDat` trong `data/toan/lop-2.json` là bản rút gọn.
- Tiếng Việt lớp 2 (bản tóm lược, truy cập 2026-12-29):
  https://lophocnguvan.com/chuong-trinh-giao-duc-pho-thong-2018-mon-ngu-van/
- Làm quen tiếng Anh lớp 1–2 (trích, có lược bớt, truy cập 2026-12-29):
  https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-lam-quen-tieng-anh-lop-1-va-lop-2-1398
- Câu Tiếng Việt và Tiếng Anh nằm trong `tools/tao-noi-dung.js`, tự soạn.
- **Chưa làm:** đối chiếu bản công báo gốc và các Thông tư 20/2021, 13/2022, 17/2025, 101/2026.

## Câu hỏi, lời giải, hình vẽ, icon

Tự soạn hoặc sinh bằng mã trong repo. Không chép sách giáo khoa, sách bài tập, trang đề thi.
Chưa được giáo viên duyệt nên mang trạng thái `chua_kiem_tra`.

## Thành phần giao diện

Lucian UX/UI Prompt, giấy phép MIT, © 2026 Seokwoooo, https://lucianlabs.dev/uxui-prompt/
Đã dùng và chỉnh lại: #025, #042, #044, #197, #425, #435, #436, #013, #015, #041, #093, #214, #386, #416, #417, #480, và file token màu (`css/tokens.css`).

## Chương trình đã tham khảo cho lớp 3–5

Chỉ đọc được bản tóm tắt trên trang của bên thứ ba (hoatieu.vn), chưa đối chiếu với văn bản gốc Thông tư 32/2018/TT-BGDĐT:

- https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-toan-161480
- https://hoatieu.vn/tai-lieu/yeu-cau-can-dat-mon-toan-lop-4-chuong-trinh-2018-224392
- https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-tong-the-mon-ngu-van-161474
- https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-mon-tieng-anh-1399

Câu hỏi đều tự soạn, không chép từ các trang này, và chưa được người duyệt.

## Lớp 1

Đọc phần lớp 1 trên bản sao của bên thứ ba, chưa đối chiếu văn bản gốc: các trang Toán và Ngữ văn ở mục trên, và
https://hoatieu.vn/chuong-trinh-giao-duc-pho-thong-lam-quen-tieng-anh-lop-1-va-lop-2-1398

## Hình SVG (lưu trong icons/)

| Bộ | Dùng làm | Tác giả | Giấy phép | Nguồn |
|---|---|---|---|---|
| Fluent Emoji (bản Color) | hình minh hoạ, `icons/e/` | Microsoft Corporation | MIT | https://github.com/microsoft/fluentui-emoji |
| Lucide | icon nút và menu, `icons/ui/` | Lucide Icons and Contributors | ISC | https://lucide.dev |

Tên file trong `icons/e/` là mã Unicode của emoji. Toàn văn giấy phép: `icons/LICENSE-fluent.txt`, `icons/LICENSE-lucide.txt`.

## Font

Roboto, và Playwrite VN (chữ tập viết; TypeTogether, Veronika Burian, José Scaglione; https://github.com/googlefonts/Playwrite). Cả hai giấy phép SIL Open Font License 1.1, tải từ Google Fonts (fonts.googleapis.com) khi mở app.

## Dữ liệu ngoài

### Tatoeba (câu Anh – Việt)
- Trang: https://tatoeba.org, tải ngày 2026-12-29 từ https://downloads.tatoeba.org/exports/per_language/
- Tác giả: cộng đồng đóng góp Tatoeba. Giấy phép: CC BY 2.0 FR (https://creativecommons.org/licenses/by/2.0/fr/).
- Dùng: bài "Đọc và viết câu" lớp 3–5. Mã từng câu nằm trong 	ools/cau-tatoeba.js.
- Thay đổi: chỉ chọn một phần câu, ghép thành câu hỏi chọn nghĩa và xếp từ. Chưa có giáo viên duyệt.

### New Dolch List (chỉ dùng để lọc)
- Browne, C. và Culligan, B., CC BY-SA 4.0, https://www.newgeneralservicelist.com/new-dolch-list
- Dùng để chọn câu có từ quen thuộc. Danh sách không được đóng gói vào app.

OpenMoji chưa được tải về. Biểu tượng cảm xúc trong app là ký tự Unicode,
hiển thị bằng phông chữ của máy người dùng.

## Ảnh thật trong “Bé nhận biết”

Wikimedia Commons; chỉ nhận ảnh thuộc phạm vi công cộng, CC0, CC BY, CC BY-SA. Đã thu nhỏ.
Tác giả, giấy phép, trang gốc của từng ảnh: `assets/nhan-biet/NGUON.md` (tự sinh bởi `tools/tai-anh.js`).
