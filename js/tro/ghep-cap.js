// Trò Ghép cặp: lật hai thẻ để tìm cặp giống nhau.
import { dauTrang, tronMang, tuVung, thuongSao, themMuc } from './chung.js';
import { thongSo, mucCua } from '../muc.js';
import { esc } from '../ui/dom.js';
import { hinh } from '../ui/hinh.js';
import { ICON } from '../ui/icons.js';
import { docTiengAnh, chuong } from '../sound.js';

const KIEU = [
  ['anhHinh', 'Từ + hình', 'Từ tiếng Anh và hình', 'Tìm cặp: từ tiếng Anh và hình của nó.'],
  ['anhViet', 'Từ + nghĩa', 'Từ tiếng Anh và nghĩa tiếng Việt', 'Tìm cặp: từ tiếng Anh và nghĩa tiếng Việt.'],
  ['toan', 'Phép tính', 'Phép tính và kết quả', 'Tìm cặp: phép tính và kết quả.'],
  ['traiNghia', 'Trái nghĩa', 'Từ trái nghĩa', 'Tìm cặp: hai từ trái nghĩa nhau. (Chưa kiểm tra)']
];
const NHOM = [['anhHinh', 'anhViet'], ['toan'], ['traiNghia']];
const TEN_NHOM = ['Ghép từ tiếng Anh', 'Ghép phép tính', 'Ghép từ trái nghĩa'];

// Tự soạn, CHƯA ĐƯỢC NGƯỜI DUYỆT. Lớp 1–2 dùng nhóm đầu, lớp 3–5 nhóm sau.
const TRAI_NGHIA = [
  'to-nhỏ cao-thấp dài-ngắn nóng-lạnh ngày-đêm vui-buồn trắng-đen già-trẻ nhanh-chậm trên-dưới trong-ngoài đóng-mở',
  'chăm chỉ-lười biếng;dũng cảm-nhút nhát;rộng rãi-chật hẹp;đoàn kết-chia rẽ;thật thà-gian dối;ồn ào-yên tĩnh;hiền lành-hung dữ;cẩn thận-cẩu thả;sạch sẽ-bẩn thỉu;thành công-thất bại;giàu có-nghèo khó'
];

function taoBoToan(lop, ngauNhien, { soCap = 6, toan } = {}) {
  const ds = [];
  const them = (a, dau, b, kq) => ds.push({ chu: `${a} ${dau} ${b}`, kq });
  const bang = toan ? toan.bang : (lop >= 3 ? [2, 3, 4, 5, 6, 7, 8, 9] : null);
  if (bang) {
    for (const a of bang) for (let b = 2; b <= 9; b++) them(a, '×', b, a * b);
  } else {
    const gioiHan = toan?.gioiHan || (lop === 2 ? 100 : 10);
    for (let a = 1; a < gioiHan; a++) for (let b = 1; a + b <= gioiHan; b++) them(a, '+', b, a + b);
    for (let a = 2; a <= gioiHan; a++) for (let b = 1; b < a; b++) them(a, '-', b, a - b);
  }
  const daKq = new Set(), chon = [];
  for (const pt of tronMang(ds, ngauNhien)) {
    if (daKq.has(pt.kq)) continue;
    daKq.add(pt.kq);
    chon.push({ id: chon.length, kieu: 'toan', trai: { loai: 'toan', chu: pt.chu },
      phai: { loai: 'so', chu: String(pt.kq) }, ketQua: pt.kq });
    if (chon.length === soCap) break;
  }
  return chon;
}

// Tạo tối đa 6 cặp cho một ván. dsTu là danh sách từ vựng [{ en, vi, hinh, lop? }].
// kieu: 'anhHinh' (từ và hình) | 'anhViet' (từ và nghĩa) | 'toan' (phép tính và kết quả).
export function taoBo(kieu, lop, dsTu = [], ngauNhien = Math.random, cap = {}) {
  const soCap = cap.soCap || 6;
  if (kieu === 'traiNghia') {
    const ds = lop >= 3 ? TRAI_NGHIA[1].split(';') : TRAI_NGHIA[0].split(' ');
    return tronMang(ds, ngauNhien).slice(0, soCap).map((c, id) => {
      const [a, b] = c.split('-');
      return { id, kieu, trai: { loai: 'vi2', chu: a }, phai: { loai: 'vi2', chu: b }, ketQua: b };
    });
  }
  const ma = String(kieu).toLowerCase();
  const k = ['anhviet', 'nghia', '2'].includes(ma) ? 'anhViet'
    : ['toan', 'pheptinh', '3'].includes(ma) ? 'toan' : 'anhHinh';
  if (k === 'toan') return taoBoToan(lop, ngauNhien, cap);
  const ds = Array.isArray(dsTu) ? dsTu.filter(w => w && typeof w.en === 'string' && w.en.trim()) : [];
  const coLop = ds.some(w => Number.isInteger(w.lop));
  const daEn = new Set(), daKq = new Set(), chon = [];
  const them = nguon => {
    for (const w of tronMang(nguon, ngauNhien)) {
      if (chon.length === soCap) return;
      const raw = k === 'anhHinh' ? w.hinh : w.vi;
      if (typeof raw !== 'string' || !raw.trim()) continue;
      const en = w.en.trim(), kq = raw.trim();
      const khoaEn = en.toLowerCase(), khoaKq = kq.toLowerCase();
      if (daEn.has(khoaEn) || daKq.has(khoaKq)) continue;
      daEn.add(khoaEn); daKq.add(khoaKq);
      chon.push({ en, kq });
    }
  };
  if (k === 'anhViet') them(coLop ? ds.filter(w => w.lop === lop) : ds);
  else {
    const coHinh = ds.filter(w => typeof w.hinh === 'string' && w.hinh.trim());
    if (!coLop) them(coHinh);
    else {
      them(coHinh.filter(w => w.lop === lop));
      if (chon.length < soCap) them(coHinh.filter(w => w.lop < lop));
    }
  }
  return chon.map(({ en, kq }, i) => k === 'anhHinh'
    ? { id: i, kieu: k, trai: { loai: 'en', chu: en }, phai: { loai: 'hinh', chu: kq, hinh: kq }, ketQua: kq }
    : { id: i, kieu: k, trai: { loai: 'en', chu: en }, phai: { loai: 'vi', chu: kq }, ketQua: kq });
}

export function trang(app, chonKieu) {
  const nhom = Math.max(0, NHOM.findIndex(n => n.includes(chonKieu))), cacKieu = NHOM[nhom];
  const goc = app.goc;
  goc.innerHTML = `<div class="ux tro tro-ghep-cap">${dauTrang(TEN_NHOM[nhom])}
    <div class="the ghep-khung">
      <p class="ghep-dan">Lật hai thẻ để tìm cặp giống nhau nhé!</p>
      <div class="ghep-kieu" ${cacKieu.length < 2 ? 'hidden' : ''} role="group" aria-label="Chọn kiểu chơi">
        ${KIEU.filter(k => cacKieu.includes(k[0])).map(([ma, nhan, dayDu]) => `<button type="button" class="nut ghep-chon" data-kieu="${ma}" aria-label="${dayDu}" aria-pressed="false">${nhan}</button>`).join('')}
      </div>
      <p class="ghep-mota" id="ghep-mota"></p>
      <div class="ghep-bang" id="ghep-bang" role="group" aria-label="Các thẻ trong ván"></div>
      <div class="ghep-thang" id="ghep-thang" role="status" aria-live="polite"></div>
    </div>
  </div>`;
  const bang = goc.querySelector('#ghep-bang'), thang = goc.querySelector('#ghep-thang');
  const mota = goc.querySelector('#ghep-mota'), nutKieu = [...goc.querySelectorAll('.ghep-chon')];
  let kieu = cacKieu[0], dsThe = [], dangMo = [], khoa = false, xong = false, hen = 0, phien = 0;

  // Lấy từ cho kiểu đang chọn; lớp ít hơn 6 từ có hình thì kèm các lớp thấp hơn.
  function dsTuChoi(k) {
    const lop = app.tienDo.lop;
    if (k === 'toan') return [];
    const hienTai = tuVung(app.dsDang, lop).map(t => ({ ...t, lop }));
    if (k === 'anhViet') return hienTai;
    if (new Set(hienTai.filter(t => t.hinh).map(t => t.hinh.trim())).size >= 6) return hienTai;
    const ds = [...hienTai];
    for (let l = lop - 1; l >= 1; l--) ds.push(...tuVung(app.dsDang, l).map(t => ({ ...t, lop: l })));
    return ds;
  }

  const noiDungThe = c => c.loai === 'hinh' ? hinh(c.chu, 'ghep-anh') : `<span class="ghep-chu">${esc(c.chu)}</span>`;
  const moTaThe = c => c.loai === 'hinh' ? 'hình minh hoạ' : c.loai === 'en' ? `từ ${c.chu}`
    : c.loai === 'vi' ? `nghĩa ${c.chu}` : c.loai === 'vi2' ? `từ ${c.chu}` : c.loai === 'toan' ? `phép tính ${c.chu}` : `kết quả ${c.chu}`;

  function capNhatThe() {
    bang.querySelectorAll('.ghep-the').forEach((nut, i) => {
      const c = dsThe[i];
      nut.classList.toggle('mo', !!(c.mo || c.khop));
      nut.classList.toggle('khop', c.khop);
      nut.classList.toggle('sai', !!c.sai);
      nut.setAttribute('aria-disabled', String(!!c.khop));
      nut.setAttribute('aria-label', c.khop ? `Đã ghép: ${moTaThe(c)}` : c.mo ? `Thẻ: ${moTaThe(c)}` : 'Lật thẻ');
    });
  }

  function veBang() {
    bang.innerHTML = dsThe.map((c, i) => `
      <button type="button" class="ghep-the" data-i="${i}" aria-label="Lật thẻ">
        <span class="ghep-loi">
          <span class="ghep-mat ghep-sau" aria-hidden="true">${ICON.the}</span>
          <span class="ghep-mat ghep-truoc" aria-hidden="true">${noiDungThe(c)}</span>
        </span>
      </button>`).join('');
    capNhatThe();
  }

  function ketThuc() {
    xong = true;
    thuongSao(app, 2);
    thang.innerHTML = `
      <div class="the ghep-mung">
        <p class="ghep-khen"><strong>Bé giỏi quá!</strong> Bé đã tìm hết ${dsThe.length / 2} cặp rồi!</p>
        <p class="ghep-sao">Bé được thưởng thêm <strong>2 ngôi sao</strong>.</p>
        <button type="button" class="nut chinh ghep-lai">${ICON.lamLai} Chơi lại</button>
      </div>`;
    thang.querySelector('.ghep-lai').addEventListener('click', () => batDau(kieu));
  }

  function lat(i) {
    const c = dsThe[i];
    if (!c || khoa || xong || c.khop || c.mo) return;
    c.mo = true;
    if (c.loai === 'en') docTiengAnh(c.chu);
    dangMo.push(i);
    capNhatThe();
    if (dangMo.length < 2) return;
    const [a, b] = dangMo;
    if (dsThe[a].cap === dsThe[b].cap) {
      dsThe[a].khop = dsThe[b].khop = true;
      dangMo = [];
      if (!app.tienDo.tatTieng) chuong(true);
      capNhatThe();
      if (dsThe.every(x => x.khop)) ketThuc();
      return;
    }
    dsThe[a].sai = dsThe[b].sai = true;
    khoa = true;
    capNhatThe();
    if (!app.tienDo.tatTieng) chuong(false);
    const token = phien, haiThe = [a, b];
    hen = setTimeout(() => {
      if (!bang.isConnected || token !== phien) return;
      for (const j of haiThe) if (dsThe[j]) { dsThe[j].mo = false; dsThe[j].sai = false; }
      dangMo = []; khoa = false;
      capNhatThe();
    }, 800);
  }

  function batDau(k = kieu) {
    clearTimeout(hen); phien++; kieu = k;
    nutKieu.forEach(n => n.setAttribute('aria-pressed', String(n.dataset.kieu === kieu)));
    mota.textContent = KIEU.find(x => x[0] === kieu)[3];
    const cap = thongSo(app.tienDo.lop, mucCua(app.tienDo));
    const dsCap = taoBo(kieu, app.tienDo.lop, dsTuChoi(kieu), Math.random, cap);
    thang.innerHTML = '';
    dangMo = []; khoa = false; xong = false;
    if (dsCap.length < cap.soCap) {
      dsThe = [];
      bang.innerHTML = '<p class="ghep-trong">Chưa đủ từ để chơi kiểu này. Bé thử kiểu khác nhé!</p>';
      return;
    }
    dsThe = tronMang(dsCap.flatMap(c => [{ ...c.trai, cap: c.id }, { ...c.phai, cap: c.id }]), Math.random)
      .map(c => ({ ...c, mo: false, khop: false, sai: false }));
    veBang();
  }

  nutKieu.forEach(n => n.addEventListener('click', () => {
    const k = n.dataset.kieu;
    if (k === kieu && !xong && dsThe.length) return;
    batDau(k);
  }));
  bang.addEventListener('click', e => {
    const nut = e.target.closest('.ghep-the');
    if (nut && bang.contains(nut)) lat(Number(nut.dataset.i));
  });
  themMuc(app, () => trang(app, cacKieu[0]));
  batDau(cacKieu[0]);
}
