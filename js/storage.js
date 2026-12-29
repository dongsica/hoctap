// Tiến độ lưu trong localStorage. File sao lưu có cùng định dạng.
const KHOA = 'on-bai-v1';

// Tháng 8–12 là học kì 1, còn lại coi là học kì 2. Bố mẹ đổi được.
export const moi = () => ({ phienBan: 1, lop: 2, hinh: '', vietTay: false, tuDocDe: null, gioiHan: 0, docSai: [], tocDo: [], muc: 1, hocKi: new Date().getMonth() >= 7 ? 1 : 2, tatTieng: false, toi: false, ten: '', daBatDau: false, daHuongDan: false, sao: 0, soPhien: 0, ngayHoc: '', onLai: [], thongKe: {}, cauTuThem: [], daKiemTra: [], chang: { toan: 0, tiengViet: 0, tiengAnh: 0 }, nhatKy: [] });

// Mỗi bé một khoá riêng; bé đầu tiên dùng khoá cũ để không mất tiến độ.
const KHOA_BE = 'on-bai-be';
const khoaCua = id => (id ? `${KHOA}-${id}` : KHOA);

export function dsBe() {
  try {
    const x = JSON.parse(localStorage.getItem(KHOA_BE));
    if (Array.isArray(x.ds) && x.ds.every(Number.isInteger) && x.ds.includes(x.chon)) return x;
  } catch { /* chưa có thì tạo */ }
  return { chon: 0, ds: [0] };
}
const ghiBe = x => localStorage.setItem(KHOA_BE, JSON.stringify(x));
export const TOI_DA_BE = 5;
export const HINH_BE = ['🐶', '🐱', '🐰', '🐼', '🦁', '🐸', '🐵', '🐧', '🦊', '🐘'];

// Tên, hình và lớp để hiện ở màn chọn bé. xong = đã cài đặt.
export function theBe(id) {
  const i = dsBe().ds.indexOf(id);
  let d = {};
  try { d = JSON.parse(localStorage.getItem(khoaCua(id))) || {}; } catch { /* hồ sơ trống */ }
  return { id, ten: String(d.ten || `Bé ${i + 1}`), hinh: HINH_BE.includes(d.hinh) ? d.hinh : HINH_BE[Math.max(0, i) % HINH_BE.length], lop: [1, 2, 3, 4, 5].includes(d.lop) ? d.lop : 2, xong: !!d.daBatDau };
}
export const tenBe = id => theBe(id).ten;
export function chonBe(id) {
  const x = dsBe();
  if (x.ds.includes(id)) ghiBe({ ...x, chon: id });
}
export function themBe() {
  const x = dsBe(), id = Math.max(...x.ds) + 1;
  if (x.ds.length >= TOI_DA_BE) return false;
  ghiBe({ chon: id, ds: [...x.ds, id] });
  return true;
}
export function xoaBe(id) {
  const x = dsBe();
  if (x.ds.length < 2 || !x.ds.includes(id)) return;
  localStorage.removeItem(khoaCua(id));
  const ds = x.ds.filter(k => k !== id);
  ghiBe({ chon: x.chon === id ? ds[0] : x.chon, ds });
}

const laChuoi = x => typeof x === 'string';
const laSo = x => Number.isFinite(x);
const laDoiTuong = x => x !== null && typeof x === 'object' && !Array.isArray(x);

function cauHopLe(c) {
  if (!laDoiTuong(c) || !laChuoi(c.id) || !laChuoi(c.dang) || !laChuoi(c.cauHoi)) return false;
  if (c.hinh !== undefined && !laDoiTuong(c.hinh)) return false;
  // "lech" là mảng ở hình đa giác nhưng là số ở tờ lịch.
  const phaiLaMang = ['ds', 'to', 'hang', 'bong', 'canh', 'ten', 'gia', ...(c.hinh?.loai === 'daGiac' ? ['lech'] : [])];
  if (c.hinh && phaiLaMang.some(k => c.hinh[k] !== undefined && !Array.isArray(c.hinh[k]))) return false;
  if (['noi', 'bai', 'emoji', 'mon'].some(k => c[k] !== undefined && !laChuoi(c[k]))) return false;
  if (c.lop !== undefined && !laSo(c.lop)) return false;
  if (c.kieu === 'so') return laSo(c.dapAn);
  return c.kieu === 'chon' && Array.isArray(c.luaChon) && c.luaChon.every(laChuoi) && Number.isInteger(c.dapAn) && c.dapAn >= 0 && c.dapAn < c.luaChon.length;
}

// Ném lỗi nếu file không đúng định dạng.
export function kiemTraSaoLuu(d) {
  const loi = () => { throw new Error('File sao lưu không đúng định dạng.'); };
  if (!laDoiTuong(d) || d.phienBan !== 1) loi();
  const kq = { ...moi(), ...d };
  if (![1, 2, 3, 4, 5].includes(kq.lop) || ![1, 2, 3].includes(kq.muc) || ![kq.sao, kq.soPhien].every(laSo) || !laChuoi(kq.ngayHoc)) loi();
  if (!Array.isArray(kq.onLai) || !kq.onLai.every(x => laDoiTuong(x) && laChuoi(x.id) && laChuoi(x.henNgay) && laSo(x.buoc) && cauHopLe(x.cau))) loi();
  if (![1, 2].includes(kq.hocKi) || typeof kq.tatTieng !== 'boolean' || typeof kq.toi !== 'boolean' || !laChuoi(kq.ten) || !laChuoi(kq.hinh) || kq.hinh.length > 8 || kq.ten.length > 30 || typeof kq.daBatDau !== 'boolean' || typeof kq.daHuongDan !== 'boolean') loi();
  if (!laDoiTuong(kq.thongKe) || !Object.values(kq.thongKe).every(t => laDoiTuong(t) && laSo(t.dung) && laSo(t.sai))) loi();
  if (!Array.isArray(kq.cauTuThem) || !kq.cauTuThem.every(c => laDoiTuong(c) && [c.id, c.cauHoi, c.dapAn, c.giaiThich].every(laChuoi) && Array.isArray(c.sai) && c.sai.every(laChuoi) && (c.lop === undefined || laSo(c.lop)))) loi();
  if (!Array.isArray(kq.daKiemTra) || !kq.daKiemTra.every(laChuoi)) loi();
  if (!laDoiTuong(kq.chang) || !Object.values(kq.chang).every(laSo)) loi();
  if (!Array.isArray(kq.nhatKy) || !kq.nhatKy.every(x => laDoiTuong(x) && laChuoi(x.ngay) && laChuoi(x.mon) && laSo(x.dung) && laSo(x.tong))) loi();
  if (![null, true, false].includes(kq.tuDocDe) || ![0, 1, 2, 3].includes(kq.gioiHan)) loi();
  if (!Array.isArray(kq.docSai) || !kq.docSai.every(x => laDoiTuong(x) && laChuoi(x.tu) && laChuoi(x.hen) && laSo(x.buoc))) loi();
  if (!Array.isArray(kq.tocDo) || !kq.tocDo.every(x => laDoiTuong(x) && laChuoi(x.ngay) && laChuoi(x.bai) && laSo(x.tocDo))) loi();
  return kq;
}

export function doc() {
  const khoa = khoaCua(dsBe().chon);
  const tho = localStorage.getItem(khoa);
  if (!tho) return moi();
  try {
    return kiemTraSaoLuu(JSON.parse(tho));
  } catch {
    localStorage.setItem(khoa + '-hong', tho); // giữ lại để còn cứu được
    return moi();
  }
}

export function ghi(d) {
  try {
    localStorage.setItem(khoaCua(dsBe().chon), JSON.stringify(d));
    return true;
  } catch {
    return false;
  }
}
