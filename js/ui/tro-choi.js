// Trang chọn trò chơi và công cụ học, chia theo ba môn.
import { hinh } from './hinh.js';
import { thanhMuc, ganMuc } from '../tro/chung.js';

export const NHOM = [['toan', 'Toán'], ['tiengViet', 'Tiếng Việt'], ['tiengAnh', 'Tiếng Anh']];
export const TRO = [
  { mon: 'toan', id: 'ghep-cap', kieu: 'toan', ten: 'Ghép phép tính', mo: 'Tìm phép tính và kết quả', hinh: '🧩', mau: '#7B61FF' },
  { mon: 'toan', id: 'cuu-chuong', ten: 'Bảng cửu chương', mo: 'Xem và luyện nhân, chia', hinh: '🔢', mau: '#F26B21', lop: [2, 3, 4, 5] },
  { mon: 'toan', id: 'tap-to', kieu: 'so', ten: 'Tập viết số', mo: 'Tô số 0 đến 9 trên ô li', hinh: '✍', mau: '#119C72', lop: [1, 2] },
  { mon: 'tiengViet', id: 'danh-van', ten: 'Đánh vần, chọn hình', mo: 'Ba cấp, tới từ ghép', hinh: '🔤', mau: '#7B61FF', lop: [1, 2] },
  { mon: 'tiengViet', id: 'chinh-ta', ten: 'Luyện chính tả', mo: 'c/k, g/gh, ng/ngh, ch/tr…', hinh: '✍', mau: '#c97700', lop: [1, 2, 3] },
  { mon: 'tiengViet', id: 'luyen-noi', ten: 'Luyện nói', mo: 'Nghe mẫu, ghi âm, nghe lại', hinh: '🎤', mau: '#D93A55' },
  { mon: 'tiengViet', id: 'nhan-biet', ten: 'Bé nhận biết', mo: 'Xem ảnh, nghe tên, đố tìm', hinh: '🐶', mau: '#2F7BE0', lop: [1, 2] },
  { mon: 'tiengViet', id: 'tap-to', kieu: 'chu', ten: 'Tập viết chữ', mo: 'Tô chữ viết tay trên ô li', hinh: '✍', mau: '#119C72', lop: [1, 2] },
  { mon: 'tiengViet', id: 'ghep-cap', kieu: 'traiNghia', ten: 'Ghép từ trái nghĩa', mo: 'Tìm hai từ ngược nghĩa', hinh: '🧩', mau: '#D93A55', lop: [2, 3, 4, 5] },
  { mon: 'tiengViet', id: 'xep-chu', kieu: 'vi', ten: 'Xếp câu', mo: 'Xếp các tiếng thành câu', hinh: '🔤', mau: '#c97700' },
  { mon: 'tiengAnh', id: 'ghep-cap', kieu: 'anhHinh', ten: 'Ghép từ tiếng Anh', mo: 'Ghép từ với hình, với nghĩa', hinh: '🧩', mau: '#2F7BE0' },
  { mon: 'tiengAnh', id: 'xep-chu', kieu: 'en', ten: 'Xếp từ tiếng Anh', mo: 'Xếp chữ cái thành từ', hinh: '🔤', mau: '#7B61FF' },
  { mon: 'tiengAnh', id: 'the-tu', ten: 'Thẻ từ vựng', mo: 'Lật thẻ, nghe từ', hinh: '🃏', mau: '#119C72' },
  // In phiếu nằm ở trang bố mẹ, không hiện cho bé.
  { id: 'in-phieu', ten: 'In phiếu bài tập', hinh: '🖨', an: true }
];

export function trangTroChoi(app) {
  const the = t => `<a class="the-to" href="#/tro/${t.id}${t.kieu ? '/' + t.kieu : ''}" style="--m:${t.mau}">
    ${hinh(t.hinh, 'bieu-tuong')}<b>${t.ten}</b><small>${t.mo}</small></a>`;
  app.goc.innerHTML = `
    <div class="ux">
      <h1>Trò chơi</h1>
      <p class="mo">Chơi để nhớ bài lâu hơn.</p>
      ${thanhMuc(app.tienDo)}
      ${NHOM.map(([mon, ten]) => `<h2 class="nhom-mon">${ten}</h2>
      <div class="luoi-the">${TRO.filter(t => t.mon === mon && (!t.lop || t.lop.includes(app.tienDo.lop))).map(the).join('')}</div>`).join('')}
    </div>`;
  ganMuc(app, () => trangTroChoi(app));
}
