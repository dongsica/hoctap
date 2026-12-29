// Hàm sinh đề Toán lớp 1. Học kì 1: trong phạm vi 10; học kì 2: đến 100, không nhớ.
import { chon, nhap, docSo } from './index.js';

const VAT = [['🍎', 'quả táo'], ['🌼', 'bông hoa'], ['⭐', 'ngôi sao'], ['🐟', 'con cá'], ['🎈', 'quả bóng']];
const CON = [['🐱', 'mèo'], ['🐶', 'chó'], ['🐰', 'thỏ'], ['🐷', 'lợn'], ['🦆', 'vịt']];
const TEN = ['An', 'Bình', 'Chi', 'Hà', 'Lan', 'Nam'];
const THU = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'];
const HINH = { vuong: 'Hình vuông', tron: 'Hình tròn', tamGiac: 'Hình tam giác', chuNhat: 'Hình chữ nhật' };
const dauCua = (a, b) => (a > b ? '>' : a < b ? '<' : '=');

export const hamSinh = {
  dem10(r) {
    const [icon, ten] = r.lay(VAT), n = r.so(1, 10);
    return { cauHoi: `Có bao nhiêu ${ten}?`, hinh: { loai: 'nhom', ds: Array(n).fill(icon) }, ...nhap(n), giaiThich: `Chỉ tay đếm từng cái: có ${n} ${ten}.` };
  },
  soSanh10(r) {
    const a = r.so(0, 10), b = r() < 0.2 ? a : r.so(0, 10);
    return { cauHoi: `Điền dấu >, < hoặc =: ${a} … ${b}`, ...chon(r, dauCua(a, b), ['>', '<', '=']), giaiThich: `${a} ${dauCua(a, b)} ${b}. Đầu nhọn của dấu chỉ vào số bé.` };
  },
  cong10(r) {
    const a = r.so(1, 8), b = r.so(1, 10 - a);
    return { cauHoi: `${a} + ${b} = ?`, ...nhap(a + b), giaiThich: `Giơ ${a} ngón tay, giơ thêm ${b} ngón, đếm được ${a + b}.` };
  },
  tru10(r) {
    const a = r.so(2, 10), b = r.so(1, a);
    return { cauHoi: `${a} − ${b} = ?`, ...nhap(a - b), giaiThich: `Có ${a}, bớt đi ${b} thì còn ${a - b}.` };
  },
  tachGop(r) {
    const tong = r.so(3, 10), a = r.so(1, tong - 1);
    return { cauHoi: `${tong} gồm ${a} và mấy?`, hinh: { loai: 'tachGop', tong, a }, ...nhap(tong - a), giaiThich: `Gộp ${a} và ${tong - a} được ${tong}.` };
  },
  lonBe10(r) {
    const ds = r.khacNhau(4, 0, 10), lon = r() < 0.5, kq = lon ? Math.max(...ds) : Math.min(...ds);
    return { cauHoi: `Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${ds.join(', ')} là số nào?`, ...chon(r, kq, ds), giaiThich: `Khi đếm từ 0 đến 10, trong các số đã cho, số ${kq} được đếm ${lon ? 'sau' : 'trước'} cùng.` };
  },
  hinhPhang(r) {
    const k = r.lay(Object.keys(HINH));
    return { cauHoi: 'Đây là hình gì?', hinh: { loai: 'hinh1', kieu: k }, ...chon(r, HINH[k], Object.values(HINH)), giaiThich: 'Tam giác có 3 cạnh; hình vuông có 4 cạnh bằng nhau; hình chữ nhật có hai cạnh dài, hai cạnh ngắn; hình tròn không có góc.' };
  },
  khoiHop(r) {
    const k = r.lay(['lapPhuong', 'hop']);
    const ten = k === 'lapPhuong' ? 'Khối lập phương' : 'Khối hộp chữ nhật';
    return { cauHoi: 'Đây là khối gì?', hinh: { loai: 'khoi', kieu: k }, ...chon(r, ten, ['Khối lập phương', 'Khối hộp chữ nhật']), giaiThich: 'Khối lập phương có các mặt đều vuông như nhau; khối hộp chữ nhật thì dài hơn.' };
  },
  viTri(r) {
    const ds = r.tron(CON).slice(0, 3), k = r.so(0, 2);
    const hoi = ['bên trái', 'ở giữa', 'bên phải'][k];
    return {
      cauHoi: `Con nào đứng ${hoi}?`, hinh: { loai: 'nhom', ds: ds.map(x => x[0]) },
      ...chon(r, `Con ${ds[k][1]}`, ds.map(x => `Con ${x[1]}`)),
      giaiThich: `Nhìn theo tay của con: ${hoi} là con ${ds[k][1]}.`
    };
  },
  daiNgan(r) {
    const [a, b] = r.khacNhau(2, 3, 10), dai = r() < 0.5;
    const dung = (a > b) === dai ? 'Băng màu tím' : 'Băng màu cam';
    return {
      cauHoi: `Băng giấy nào ${dai ? 'dài' : 'ngắn'} hơn?`, hinh: { loai: 'bangGiay', a, b },
      ...chon(r, dung, ['Băng màu tím', 'Băng màu cam']),
      giaiThich: 'Đặt hai băng giấy bằng một đầu rồi nhìn đầu còn lại.'
    };
  },
  chucDonVi(r) {
    const c = r.so(1, 9), d = r.so(0, 9), n = c * 10 + d;
    return { cauHoi: `${c} chục và ${d} đơn vị là số mấy?`, hinh: { loai: 'chucDonVi', chuc: c, donVi: d }, ...nhap(n), giaiThich: `${c} chục là ${c * 10}, thêm ${d} đơn vị được ${n}.` };
  },
  docSo100(r) {
    const n = r.so(11, 99);
    if (r() < 0.5) return { cauHoi: `Viết số: “${docSo(n)}”.`, ...nhap(n), giaiThich: `“${docSo(n)}” viết là ${n}.` };
    const sai = [...new Set([n + 1, n - 1, n + 10, n - 10, Number([...String(n)].reverse().join(''))])].filter(x => x !== n && x > 9 && x < 100).slice(0, 3);
    return { cauHoi: `Số ${n} đọc là gì?`, ...chon(r, docSo(n), sai.map(docSo)), giaiThich: `${n} đọc là “${docSo(n)}”.` };
  },
  soSanh100(r) {
    const a = r.so(10, 99), b = r.lay([a, r.so(10, 99), r.so(10, 99)]);
    return { cauHoi: `Điền dấu >, < hoặc =: ${a} … ${b}`, ...chon(r, dauCua(a, b), ['>', '<', '=']), giaiThich: `So chữ số hàng chục trước, rồi đến hàng đơn vị: ${a} ${dauCua(a, b)} ${b}.` };
  },
  cong100(r) {
    const a = r.so(1, 8) * 10 + r.so(0, 8), b = r.so(0, 8 - Math.floor(a / 10)) * 10 + r.so(1, 9 - (a % 10));
    return { cauHoi: `${a} + ${b} = ?`, ...nhap(a + b), giaiThich: `Cộng đơn vị với đơn vị, chục với chục: ${a} + ${b} = ${a + b}.` };
  },
  tru100(r) {
    const a = r.so(2, 9) * 10 + r.so(1, 9), b = r.so(0, Math.floor(a / 10) - 1) * 10 + r.so(1, a % 10);
    return { cauHoi: `${a} − ${b} = ?`, ...nhap(a - b), giaiThich: `Trừ đơn vị với đơn vị, chục với chục: ${a} − ${b} = ${a - b}.` };
  },
  tronChuc(r) {
    const cong = r() < 0.5, x = r.so(2, 8), y = cong ? r.so(1, 10 - x) : r.so(1, x);
    const kq = (cong ? x + y : x - y) * 10;
    return { cauHoi: `${x * 10} ${cong ? '+' : '−'} ${y * 10} = ?`, ...nhap(kq), giaiThich: `${x} chục ${cong ? '+' : '−'} ${y} chục = ${kq / 10} chục.` };
  },
  haiDau(r) {
    const a = r.so(1, 5), b = r.so(1, 4), tru = r() < 0.5, c = r.so(1, tru ? a + b : 10 - a - b);
    const kq = tru ? a + b - c : a + b + c;
    return { cauHoi: `${a} + ${b} ${tru ? '−' : '+'} ${c} = ?`, ...nhap(kq), giaiThich: `Tính từ trái sang: ${a} + ${b} = ${a + b}, rồi ${a + b} ${tru ? '−' : '+'} ${c} = ${kq}.` };
  },
  loiVan(r) {
    const ten = r.lay(TEN), [, vat] = r.lay(VAT), them = r() < 0.5;
    const a = r.so(3, 8), b = them ? r.so(1, 10 - a) : r.so(1, a - 1), kq = them ? a + b : a - b;
    return {
      cauHoi: `${ten} có ${a} ${vat}. ${them ? `${ten} được thêm ${b} ${vat}` : `${ten} cho bạn ${b} ${vat}`}. ${ten} có mấy ${vat}?`,
      ...nhap(kq), giaiThich: `${them ? 'Thêm thì cộng' : 'Cho đi thì trừ'}: ${a} ${them ? '+' : '−'} ${b} = ${kq}.`
    };
  },
  doDaiCm(r) {
    const dai = r.so(2, 12);
    return { cauHoi: 'Băng giấy dài mấy xăng-ti-mét?', hinh: { loai: 'thuoc', dai }, ...nhap(dai), giaiThich: `Băng giấy bắt đầu ở vạch 0, kết thúc ở vạch ${dai}: dài ${dai} cm.` };
  },
  gioDung(r) {
    const gio = r.so(1, 12);
    return {
      cauHoi: 'Đồng hồ chỉ mấy giờ?', hinh: { loai: 'dongHo', gio, phut: 0 },
      ...chon(r, `${gio} giờ`, [`${gio % 12 + 1} giờ`, `${(gio + 10) % 12 + 1} giờ`, `${(gio + 5) % 12 + 1} giờ`]),
      giaiThich: `Kim dài chỉ số 12, kim ngắn chỉ số ${gio}: đó là ${gio} giờ.`
    };
  },
  tuanLe(r) {
    const i = r.so(0, 6), sau = r() < 0.5, kq = THU[(i + (sau ? 1 : 6)) % 7];
    const hoa = x => x[0].toUpperCase() + x.slice(1);
    return {
      cauHoi: `Ngày liền ${sau ? 'sau' : 'trước'} ${THU[i]} là thứ mấy?`,
      ...chon(r, hoa(kq), r.tron(THU.filter((x, k) => x !== kq && k !== i)).slice(0, 2).map(hoa)),
      giaiThich: `Một tuần có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.`
    };
  }
};
