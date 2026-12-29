// Hàm sinh đề Toán lớp 5. Số thập phân tính bằng số nguyên để không sai số.
import { chon, nhap } from './index.js';
import { so, tp, chonSo, chonPS, gon } from './chung.js';

// Ba đáp án sai gần đáp án đúng (lệch dấu phẩy hoặc lệch một hàng).
const chonTP = (r, v, d, them = []) => chonSo(r, v, [...them, v * 10, Math.round(v / 10), v + 10 ** d, v + 1, v - 1], x => tp(x, d));
const pham = (r, min, max) => { let v; do v = r.so(min, max); while (v % 10 === 0); return v; };

export const hamSinh = {
  phanSoThapPhan(r) {
    const mau = r.lay([10, 100, 1000]), tu = pham(r, 1, mau - 1), d = String(mau).length - 1;
    return {
      cauHoi: `Phân số ${tu}/${mau} viết thành số thập phân là:`,
      ...chonTP(r, tu, d, [tu * 100]),
      giaiThich: `Mẫu số có ${d} chữ số 0 nên có ${d} chữ số ở phần thập phân: ${tp(tu, d)}.`
    };
  },
  honSo(r) {
    const n = r.so(1, 9), mau = r.so(3, 9), tu = r.so(1, mau - 1), kq = n * mau + tu;
    return {
      cauHoi: `Hỗn số “${n} và ${tu}/${mau}” viết thành phân số là:`,
      ...chonPS(r, [kq, mau], [[n * tu + mau, mau], [n + tu, mau], [kq + 1, mau], [kq, mau + 1]]),
      giaiThich: `${n} × ${mau} + ${tu} = ${kq}, giữ nguyên mẫu số: ${kq}/${mau}.`
    };
  },
  hangThapPhan(r) {
    const cs = r.tron([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), v = Number(cs.join(''));
    const i = r.so(0, 4), ten = ['trăm', 'chục', 'đơn vị', 'phần mười', 'phần trăm'];
    return {
      cauHoi: `Trong số ${tp(v, 2)}, chữ số ${cs[i]} thuộc hàng nào?`,
      ...chon(r, ten[i], r.tron(ten.filter(x => x !== ten[i])).slice(0, 3)),
      giaiThich: 'Sau dấu phẩy lần lượt là hàng phần mười, hàng phần trăm.'
    };
  },
  soSanhThapPhan(r) {
    const n = r.so(1, 99), a = n * 100 + r.so(1, 99), b = r.lay([a, n * 100 + r.so(1, 9) * 10, n * 100 + r.so(1, 9), a + 100]);
    const dau = a > b ? '>' : a < b ? '<' : '=';
    return { cauHoi: `Điền dấu >, < hoặc =: ${tp(a, 2)} … ${tp(b, 2)}`, ...chon(r, dau, ['>', '<', '=']), giaiThich: 'So phần nguyên trước, rồi đến hàng phần mười, hàng phần trăm.' };
  },
  lamTronThapPhan(r) {
    const v = pham(r, 1001, 9999), muoi = r() < 0.5, he = muoi ? 10 : 100, kq = Math.round(v / he);
    return {
      cauHoi: `Làm tròn ${tp(v, 2)} đến ${muoi ? 'hàng phần mười' : 'số tự nhiên gần nhất'}.`,
      ...chonSo(r, kq, [Math.floor(v / he), Math.ceil(v / he), kq + 1, kq - 1], x => tp(x, muoi ? 1 : 0)),
      giaiThich: `Xét chữ số ngay sau hàng cần làm tròn: từ 5 trở lên thì tăng 1. Được ${tp(kq, muoi ? 1 : 0)}.`
    };
  },
  congTruThapPhan(r) {
    const a = pham(r, 1000, 9000), cong = r() < 0.5, b = r.so(11, cong ? 999 : Math.floor(a / 10) - 1);
    const kq = cong ? a + b * 10 : a - b * 10;
    return {
      cauHoi: `${tp(a, 2)} ${cong ? '+' : '−'} ${tp(b, 1)} = ?`,
      ...chonTP(r, kq, 2, [cong ? a + b : a - b]),
      giaiThich: `Đặt các dấu phẩy thẳng cột rồi ${cong ? 'cộng' : 'trừ'}: ${tp(kq, 2)}.`
    };
  },
  nhanThapPhan(r) {
    const a = pham(r, 12, 999), b = r.so(2, 9);
    return { cauHoi: `${tp(a, 1)} × ${b} = ?`, ...chonTP(r, a * b, 1), giaiThich: `Nhân như số tự nhiên rồi tách 1 chữ số thập phân: ${tp(a * b, 1)}.` };
  },
  chiaThapPhan(r) {
    const q = pham(r, 12, 499), b = r.so(2, 9);
    return { cauHoi: `${tp(q * b, 1)} : ${b} = ?`, ...chonTP(r, q, 1), giaiThich: `Chia phần nguyên, viết dấu phẩy, rồi chia tiếp. Thử lại: ${tp(q, 1)} × ${b} = ${tp(q * b, 1)}.` };
  },
  nhanNham(r) {
    const v = pham(r, 101, 9999), [he, nhan] = r.lay([['10', true], ['100', true], ['0,1', true], ['0,01', true], ['10', false], ['100', false]]);
    // v là số có 2 chữ số thập phân; kq tính theo phần chục nghìn.
    const goc = v * 100;
    const kq = { '10': nhan ? goc * 10 : goc / 10, '100': nhan ? goc * 100 : goc / 100, '0,1': goc / 10, '0,01': goc / 100 }[he];
    return {
      cauHoi: `Tính nhẩm: ${tp(v, 2)} ${nhan ? '×' : ':'} ${he} = ?`,
      ...chonSo(r, kq, [kq * 10, kq / 10, kq * 100, kq / 100].filter(Number.isInteger), x => tp(x, 4)),
      giaiThich: `Chỉ cần dời dấu phẩy. Kết quả là ${tp(kq, 4)}.`
    };
  },
  tongTiSo(r) {
    const a = r.so(1, 4), b = r.so(a + 1, 7), k = r.so(3, 20), tong = (a + b) * k, hoiLon = r() < 0.5;
    return {
      cauHoi: `Tổng hai số là ${tong}, tỉ số của số bé và số lớn là ${a}/${b}. Tìm số ${hoiLon ? 'lớn' : 'bé'}.`,
      ...nhap(hoiLon ? b * k : a * k),
      giaiThich: `Tổng số phần: ${a} + ${b} = ${a + b}. Một phần: ${tong} : ${a + b} = ${k}. Số ${hoiLon ? 'lớn' : 'bé'}: ${k} × ${hoiLon ? b : a} = ${hoiLon ? b * k : a * k}.`
    };
  },
  tiSoPhanTram(r) {
    const tong = r.lay([20, 25, 40, 50, 200]), pt = r.so(1, 19) * 5, nu = (tong * pt) / 100;
    if (!Number.isInteger(nu)) return hamSinh.tiSoPhanTram(r);
    return {
      cauHoi: `Một nhóm có ${tong} bạn, trong đó ${nu} bạn nữ. Số bạn nữ chiếm bao nhiêu phần trăm? (nhập số)`,
      ...nhap(pt),
      giaiThich: `${nu} : ${tong} × 100 = ${pt}, tức ${pt}%.`
    };
  },
  phanTramCuaSo(r) {
    const pt = r.so(1, 19) * 5, n = r.so(1, 30) * 20;
    return { cauHoi: `${pt}% của ${n} là bao nhiêu?`, ...nhap((n * pt) / 100), giaiThich: `${n} : 100 × ${pt} = ${(n * pt) / 100}.` };
  },
  tamGiacThang(r) {
    const thang = r() < 0.5, h = r.so(2, 12) * 2, a = r.so(6, 20), b = r.so(2, a - 1);
    const kq = thang ? ((a + b) * h) / 2 : (a * h) / 2;
    return {
      cauHoi: thang ? `Hình thang có hai đáy ${a} cm và ${b} cm, chiều cao ${h} cm. Diện tích là bao nhiêu cm²?` : `Tam giác có đáy ${a} cm, chiều cao ${h} cm. Diện tích là bao nhiêu cm²?`,
      ...nhap(kq),
      giaiThich: thang ? `(${a} + ${b}) × ${h} : 2 = ${kq}.` : `${a} × ${h} : 2 = ${kq}.`
    };
  },
  hinhTron(r) {
    const bk = r.so(2, 20), dienTich = r() < 0.5, kq = dienTich ? 314 * bk * bk : 628 * bk;
    return {
      cauHoi: `Hình tròn bán kính ${bk} cm. ${dienTich ? 'Diện tích' : 'Chu vi'} là bao nhiêu ${dienTich ? 'cm²' : 'cm'}? (lấy π = 3,14)`,
      ...chonTP(r, kq, 2, [dienTich ? 628 * bk : 314 * bk * bk, 314 * bk]),
      giaiThich: dienTich ? `3,14 × ${bk} × ${bk} = ${tp(kq, 2)}.` : `3,14 × ${bk} × 2 = ${tp(kq, 2)}.`
    };
  },
  theTich(r) {
    const lap = r() < 0.4, a = r.so(3, 12), b = lap ? a : r.so(2, 10), c = lap ? a : r.so(2, 10);
    return {
      cauHoi: lap ? `Hình lập phương cạnh ${a} cm có thể tích bao nhiêu cm³?` : `Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm có thể tích bao nhiêu cm³?`,
      ...nhap(a * b * c),
      giaiThich: `Nhân ba kích thước: ${a} × ${b} × ${c} = ${so(a * b * c)}.`
    };
  },
  xungQuanh(r) {
    const a = r.so(5, 20), b = r.so(2, a - 1), c = r.so(2, 12);
    return {
      cauHoi: `Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm. Diện tích xung quanh là bao nhiêu cm²?`,
      ...nhap(2 * (a + b) * c),
      giaiThich: `Chu vi đáy × chiều cao: (${a} + ${b}) × 2 × ${c} = ${2 * (a + b) * c}.`
    };
  },
  doiTheTich(r) {
    const [lon, nho] = r.lay([['m³', 'dm³'], ['dm³', 'cm³']]), n = r.so(2, 90);
    return { cauHoi: `${n} ${lon} = … ${nho}`, ...nhap(n * 1000), giaiThich: `Hai đơn vị thể tích liền nhau hơn kém nhau 1000 lần: ${so(n * 1000)} ${nho}.` };
  },
  chuyenDong(r) {
    const v = r.so(4, 12) * 5, t = r.so(2, 6), s = v * t, k = r.so(0, 2);
    const [de, kq, giai] = [
      [`Ô tô đi ${s} km hết ${t} giờ. Vận tốc là bao nhiêu km/giờ?`, v, `Vận tốc = quãng đường : thời gian = ${s} : ${t} = ${v}.`],
      [`Xe đi với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường là bao nhiêu ki-lô-mét?`, s, `Quãng đường = vận tốc × thời gian = ${v} × ${t} = ${s}.`],
      [`Quãng đường ${s} km, xe đi với vận tốc ${v} km/giờ. Đi hết mấy giờ?`, t, `Thời gian = quãng đường : vận tốc = ${s} : ${v} = ${t}.`]
    ][k];
    return { cauHoi: de, ...nhap(kq), giaiThich: giai };
  },
  tiLeBanDo(r) {
    const he = r.lay([1000, 10000, 100000]), cm = r.so(2, 9), m = (cm * he) / 100;
    return {
      cauHoi: `Trên bản đồ tỉ lệ 1 : ${so(he)}, đoạn đường dài ${cm} cm. Độ dài thật là bao nhiêu mét?`,
      ...nhap(m),
      giaiThich: `${cm} × ${so(he)} = ${so(cm * he)} (cm) = ${so(m)} (m).`
    };
  },
  bieuDoQuat(r) {
    const ten = ['Bóng đá', 'Bơi', 'Cầu lông', 'Cờ vua'], gia = r.tron(r.lay([[40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 20, 15], [50, 25, 15, 10]]));
    const tong = r.lay([40, 60, 100, 200]), i = r.so(0, 3);
    return {
      cauHoi: `Biểu đồ môn thể thao yêu thích của ${tong} học sinh. Có bao nhiêu bạn thích ${ten[i].toLowerCase()}?`,
      hinh: { loai: 'quat', ten, gia },
      ...nhap((tong * gia[i]) / 100),
      giaiThich: `${ten[i]} chiếm ${gia[i]}%: ${tong} × ${gia[i]} : 100 = ${(tong * gia[i]) / 100}.`
    };
  },
  tiSoTungXu(r) {
    const n = r.lay([5, 10, 20]), k = r.so(1, n - 1), ngua = r() < 0.5;
    return {
      cauHoi: `Tung đồng xu ${n} lần, có ${k} lần mặt ${ngua ? 'ngửa' : 'sấp'}. Tỉ số của số lần mặt ${ngua ? 'ngửa' : 'sấp'} và số lần tung là:`,
      ...chonPS(r, [k, n], [[n - k, n], [k, n + k], [n, k], gon(k + 1, n)]),
      giaiThich: `Số lần xuất hiện chia cho tổng số lần tung: ${k}/${n}.`
    };
  }
};
