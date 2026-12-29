import { esc } from './dom.js';

export function trangNguon({ goc }) {
  goc.innerHTML = `
    <p><a href="#/">← Trang đầu</a></p>
    <h1>Nguồn và giấy phép</h1>
    <div class="the">
      <h2>Chương trình học</h2>
      <p>Lớp 1 đến lớp 5, theo Chương trình giáo dục phổ thông ban hành kèm Thông tư 32/2018/TT-BGDĐT.
      Đối chiếu qua trang bên thứ ba: Toán (navi.edu.vn), Tiếng Việt (lophocnguvan.com, bản tóm lược),
      Làm quen tiếng Anh (hoatieu.vn). Lớp 1 đối chiếu qua hoatieu.vn (toàn văn phần lớp 1 trên trang đó). Riêng lớp 3–5 chỉ đối chiếu qua bản tóm tắt trên hoatieu.vn.
      Chưa đối chiếu bản công báo gốc và các thông tư sửa đổi.</p>
    </div>
    <div class="the">
      <h2>Câu hỏi và hình vẽ</h2>
      <p>Tự soạn, không chép sách giáo khoa, sách bài tập hay đề thi. Giấy phép CC BY-SA 4.0.</p>
      <p>Giọng đọc tiếng Anh do máy của bạn cung cấp. Biểu tượng cảm xúc do phông chữ trên máy hiển thị, ứng dụng không kèm theo bộ hình nào.</p>
    </div>
    <div class="the">
      <h2>Câu Anh – Việt</h2>
      <p>Bài “Đọc và viết câu” lớp 3–5 dùng câu từ <a href="https://tatoeba.org">Tatoeba</a>, giấy phép <a href="https://creativecommons.org/licenses/by/2.0/fr/">CC BY 2.0 FR</a>. Đã chọn lọc, chưa có giáo viên duyệt.</p>
    </div>
    <div class="the">
      <h2>Mã nguồn</h2>
      <p>Giấy phép MIT.</p>
      <p>Hình minh hoạ: <a href="https://github.com/microsoft/fluentui-emoji">Fluent Emoji</a> của Microsoft, giấy phép MIT. Icon nút: <a href="https://lucide.dev">Lucide</a>, giấy phép ISC.</p>
      <p>Một số thành phần giao diện lấy từ <a href="https://lucianlabs.dev/uxui-prompt/">Lucian UX/UI Prompt</a>, giấy phép MIT, © 2026 Seokwoooo.</p>
    </div>
    <div class="the">
      <h2>Ảnh trong “Bé nhận biết”</h2>
      <p>Ảnh từ <a href="https://commons.wikimedia.org">Wikimedia Commons</a>, đã thu nhỏ; mỗi ảnh giữ giấy phép riêng.</p>
      <details><summary>Tác giả và giấy phép từng ảnh</summary><ul id="nguon-anh"></ul></details>
    </div>
    <p class="mo">Ứng dụng không quảng cáo, không theo dõi, không gửi tiến độ học đi đâu. Font Roboto và chữ tập viết <a href="https://github.com/googlefonts/Playwrite">Playwrite VN</a> của TypeTogether (giấy phép SIL OFL) được tải từ Google Fonts, nên Google nhận được địa chỉ mạng của máy khi tải font.</p>`;
  fetch('data/nhan-biet.json').then(r => r.json()).then(ds => {
    const ul = goc.querySelector('#nguon-anh');
    if (ul) ul.innerHTML = ds.map(x => `<li>${esc(x.vi)}: <a href="${esc(x.trang)}">${esc(x.tacGia)}</a>, ${esc(x.giayPhep)}</li>`).join('');
  });
}
