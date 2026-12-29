# Ôn bài cùng Mầm

Web app để bố mẹ học cùng con. Miễn phí, phi thương mại, không đăng nhập, không quảng cáo, không theo dõi.
Hiện có **lớp 1 đến lớp 5**. Lần đầu mở app sẽ vào trang bắt đầu (tên bé, lớp, học kì, cách học), sau đó trang nhà chỉ dẫn từng nút.

| Lớp | Toán (dạng tự sinh đề) | Tiếng Việt (câu) | Tiếng Anh (câu) |
|---|---|---|---|
| 1 | 21 | 53 | 93 |
| 2 | 37 | 94 | 155 |
| 3 | 23 | 54 | 76 |
| 4 | 23 | 47 | 82 |
| 5 | 21 | 49 | 82 |

Toàn bộ câu hỏi chưa được người duyệt.

## Trong app có gì

- Buổi học 10 câu theo ba môn, câu sai hỏi lại sau 1, 3, 7 ngày.
- **Ba mức Dễ, Vừa, Khó** theo từng lớp (mặc định Dễ), đổi ở trang nhà hoặc trang trò chơi. Ở buổi học, mức Dễ bớt còn 3 đáp án và Toán lấy số nhỏ hơn. Các con số chỉnh trong `js/muc.js`.
- Trò chơi chia theo môn: ghép phép tính, bảng cửu chương, tập viết số; tập viết chữ (chữ viết tay, có ô li), ghép từ trái nghĩa, xếp câu; ghép từ, xếp từ, thẻ từ tiếng Anh.
- Tối đa **5 hồ sơ** trên một máy, mỗi con một lớp; mở app là vào màn “Ai đang học?”, chạm hình của bé và chỉ thấy bài của lớp đó (đổi lớp trong phần Bố mẹ).
- Câu trả lời bằng số: bé viết tay từng chữ số (đọc ngay trên máy) hoặc bấm số.
- Phần Bố mẹ khoá bằng mã 4 số; quên mã thì giải một phép nhân hai chữ số để đặt lại. Đây chỉ để ngăn trẻ nghịch, không phải bảo mật.
- Bản đồ học, vườn của Mầm, nhãn dán, báo cáo 7 ngày và in phiếu bài tập ra giấy cho bố mẹ.

- **Tập đọc**: bài tự soạn theo ba mức và ca dao; nghe đọc mẫu (nếu máy có giọng tiếng Việt), bố mẹ chạm đánh dấu tiếng đọc sai để đọc lại sau 1, 3, 7 ngày, đo tiếng/phút (không hiện đồng hồ), câu hỏi đọc hiểu, ẩn dần chữ để học thuộc. Bài đọc nằm trong `js/doc/bai.js`, **chưa được người duyệt**.
- Đọc to đề và đáp án: nút “Đọc đề”; lớp 1 tự đọc (bật tắt trong Cài đặt).
- Làm thử 10 câu để gợi ý mức lúc bắt đầu; hai buổi liền rất tốt hoặc quá khó thì gợi ý đổi mức.
- Bố mẹ giới hạn 1–3 buổi mỗi ngày cho từng bé.

- **Bé nhận biết** (lớp 1–2): ảnh thật con vật, quả, rau củ, đồ vật, xe cộ; chạm nghe tên Việt hoặc Anh, chơi đố tìm. Ảnh từ Wikimedia Commons, tải bằng `node tools/tai-anh.js`, nguồn từng ảnh ở `assets/nhan-biet/NGUON.md`.

Phần tập tô chưa hướng dẫn thứ tự nét.

## Chạy thử trên máy

Cần [Node.js](https://nodejs.org) 22 trở lên.

```powershell
npm start
```

Mở http://localhost:8766. Không mở trực tiếp file `index.html` vì trình duyệt sẽ chặn. Trên Windows chỉ cần bấm đúp `Mo-app.bat`.

```powershell
npm test
```

## Đưa lên GitHub Pages (không cần cài Git)

1. Đăng nhập [github.com](https://github.com), bấm **+** > **New repository**, đặt tên `on-bai`, chọn **Public**, bấm **Create repository**.
2. Đưa file lên bằng [GitHub Desktop](https://desktop.github.com): **File** > **Clone repository** (chọn `on-bai`), chép **mọi thứ bên trong** thư mục `on-bai` vào thư mục vừa tải về, rồi bấm **Commit to main** và **Push origin**. (Kéo thả trên web chỉ nhận tối đa 100 file một lần, app này có nhiều hơn.)
3. Vào **Settings** > **Pages**. Ở **Build and deployment**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Đợi vài phút. Địa chỉ app là `https://dongsica.github.io/hoctap/`.
5. Trước khi công bố, sửa `[Tên tác giả]` trong `LICENSE` và `LICENSE-CONTENT`.

File `.nojekyll` là file ẩn trên một số máy; thiếu nó app này vẫn chạy.

## Cài lên điện thoại

- Android (Chrome): menu ⋮ > **Thêm vào màn hình chính**.
- iPhone (Safari): nút Chia sẻ > **Thêm vào MH chính**.

Mở app một lần khi có mạng, sau đó dùng được khi mất mạng.

## Sửa nội dung

- Câu hỏi Toán được sinh tự động. Danh sách dạng, yêu cầu cần đạt, gợi ý phụ huynh nằm trong `data/toan/lop-*.json`. Lớp 3–5 sửa trong `tools/tao-toan-345.js` rồi chạy lại.
- Câu Tiếng Việt, Tiếng Anh: sửa trong `tools/tao-noi-dung.js` (lớp 2) hoặc `tools/noi-dung-lop*.js`, rồi chạy `node tools/tao-noi-dung.js`.
- Phần nghe dùng giọng đọc có sẵn trên máy. Khi mất mạng, một số máy không có giọng tiếng Anh; app sẽ nhờ bố mẹ đọc giúp.
- Khi một dạng đã được người lớn kiểm tra, đổi `"trangThai"` thành `"da_kiem_tra"`.
  Chạy lại `tools/tao-du-lieu.js` sẽ ghi đè các sửa đổi trong file JSON.
- Thêm file mới vào app thì chạy `node tools/tao-sw.js`. Thêm emoji mới thì chạy `node tools/tai-icon.js` trước (cần mạng).

## Chưa làm được trên màn hình

Vẽ đoạn thẳng, gấp cắt ghép hình, cân đong đo thật, và thực hành trải nghiệm. Bố mẹ làm cùng con ngoài đời.

## Giấy phép

- Mã nguồn: MIT (`LICENSE`).
- Học liệu tự soạn: CC BY-SA 4.0 (`LICENSE-CONTENT`).
- Icon: Fluent Emoji (MIT), Lucide (ISC). Font: Roboto, Playwrite VN (OFL).
- Nguồn: `DATA_SOURCES.md`.
- Một phần trò chơi do DeepSeek (qua opencode) viết, đã được rà lại và chạy test.
