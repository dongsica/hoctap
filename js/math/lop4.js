// Hàm sinh đề Toán lớp 4.
import { chon, nhap } from './index.js';
import { TEN, so, chonSo, chonPS, gon, ucln } from './chung.js';

// Phân số tối giản bé hơn 1.
function phanSo(r, mauMax = 9) {
  const b = r.so(2, mauMax);
  for (;;) {
    const a = r.so(1, b - 1);
    if (ucln(a, b) === 1) return [a, b];
  }
}

export const hamSinh = {
  giaTriChuSo(r) {
    // Chỉ hỏi chữ số khác 0 xuất hiện đúng một lần; không có thì đổi số khác.
    let cs, n, motLan;
    do {
      n = r.so(1000000, 999999999);
      cs = String(n);
      motLan = [...cs].map((c, k) => k).filter(k => cs[k] !== '0' && cs.indexOf(cs[k]) === cs.lastIndexOf(cs[k]));
    } while (!motLan.length);
    const i = r.lay(motLan);
    const kq = Number(cs[i]) * 10 ** (cs.length - 1 - i);
    return {
      cauHoi: `Trong số ${so(n)}, chữ số ${cs[i]} có giá trị là bao nhiêu?`,
      ...chonSo(r, kq, [kq * 10, kq / 10, Number(cs[i]), kq * 100].filter(Number.isInteger)),
      giaiThich: `Giá trị của chữ số phụ thuộc hàng của nó. Ở đây là ${so(kq)}.`
    };
  },
  chanLe(r) {
    const chan = r() < 0.5, mot = () => r.so(500, 4999) * 2 + (chan ? 1 : 0);
    const dung = r.so(500, 4999) * 2 + (chan ? 0 : 1);
    return {
      cauHoi: `Số nào là số ${chan ? 'chẵn' : 'lẻ'}?`,
      ...chonSo(r, dung, [mot(), mot(), mot(), dung + 1, dung - 1]),
      giaiThich: 'Số chẵn tận cùng là 0, 2, 4, 6, 8; số lẻ tận cùng là 1, 3, 5, 7, 9.'
    };
  },
  lamTronLon(r) {
    const n = r.so(100000, 999999), [ten, he] = r.lay([['nghìn', 1000], ['chục nghìn', 10000], ['trăm nghìn', 100000]]);
    const kq = Math.round(n / he) * he;
    return {
      cauHoi: `Làm tròn số ${so(n)} đến hàng ${ten}.`,
      ...chonSo(r, kq, [Math.floor(n / he) * he, Math.ceil(n / he) * he, kq + he, kq - he]),
      giaiThich: `Xét chữ số ngay sau hàng ${ten}: từ 5 trở lên thì làm tròn lên. Được ${so(kq)}.`
    };
  },
  congTruNhieuChuSo(r) {
    const a = r.so(200000, 900000), cong = r() < 0.5, b = r.so(10000, cong ? 999999 - a : a - 1);
    const kq = cong ? a + b : a - b;
    return { cauHoi: `${so(a)} ${cong ? '+' : '−'} ${so(b)} = ?`, ...nhap(kq), giaiThich: `Đặt tính thẳng hàng, tính từ phải sang trái: ${so(kq)}.` };
  },
  trungBinhCong(r) {
    const n = r.so(3, 4), tb = r.so(12, 80), ds = [];
    let du = tb * n;
    for (let i = 0; i < n - 1; i++) {
      const x = tb + r.so(-9, 9);
      ds.push(x);
      du -= x;
    }
    ds.push(du);
    if (du <= 0) return hamSinh.trungBinhCong(r);
    return { cauHoi: `Tìm số trung bình cộng của: ${ds.join('; ')}.`, ...nhap(tb), giaiThich: `Cộng lại rồi chia cho ${n}: ${tb * n} : ${n} = ${tb}.` };
  },
  nhanHaiChuSo(r) {
    const a = r.so(24, 999), b = r.so(11, 99);
    return { cauHoi: `${a} × ${b} = ?`, ...nhap(a * b), giaiThich: `${a} × ${b % 10} và ${a} × ${b - (b % 10)} rồi cộng lại: ${so(a * b)}.` };
  },
  chiaHaiChuSo(r) {
    const b = r.so(11, 49), q = r.so(12, 99);
    return { cauHoi: `${so(b * q)} : ${b} = ?`, ...nhap(q), giaiThich: `Thử lại: ${q} × ${b} = ${so(b * q)}.` };
  },
  bieuThucChu(r) {
    const a = r.so(3, 30), b = r.so(2, 9), m = r.so(10, 90), k = r.so(0, 2);
    const [bt, kq] = [[`${m} + a × b`, m + a * b], ['(a + b) × 5', (a + b) * 5], [`a × b − ${b}`, a * b - b]][k];
    return { cauHoi: `Với a = ${a}, b = ${b} thì giá trị của biểu thức ${bt} là bao nhiêu?`, ...nhap(kq), giaiThich: `Thay a = ${a}, b = ${b} rồi tính theo thứ tự: được ${kq}.` };
  },
  tinhThuanTien(r) {
    const [x, y] = r.lay([[25, 4], [50, 2], [125, 8], [5, 20]]), a = r.so(12, 99);
    return { cauHoi: `Tính thuận tiện: ${x} × ${a} × ${y} = ?`, ...nhap(x * a * y), giaiThich: `Nhóm ${x} × ${y} = ${x * y} trước, rồi nhân với ${a}: ${so(x * y * a)}.` };
  },
  tongHieu(r) {
    const be = r.so(10, 200), hieu = r.so(4, 80), lon = be + hieu, tong = be + lon, hoiLon = r() < 0.5;
    return {
      cauHoi: `Tổng hai số là ${tong}, hiệu hai số là ${hieu}. Số ${hoiLon ? 'lớn' : 'bé'} là số nào?`,
      ...nhap(hoiLon ? lon : be),
      giaiThich: hoiLon ? `Số lớn = (tổng + hiệu) : 2 = ${lon}.` : `Số bé = (tổng − hiệu) : 2 = ${be}.`
    };
  },
  rutVeDonVi(r) {
    const n = r.so(3, 8), k = r.so(2, 8), m = k >= n ? k + 1 : k, moi = r.so(4, 15);
    return {
      cauHoi: `${n} thùng như nhau đựng ${n * moi} l dầu. Hỏi ${m} thùng như thế đựng bao nhiêu lít dầu?`,
      ...nhap(m * moi),
      giaiThich: `1 thùng: ${n * moi} : ${n} = ${moi} l. ${m} thùng: ${moi} × ${m} = ${m * moi} l.`
    };
  },
  goc(r) {
    const soDo = r.lay([30, 45, 60, 90, 90, 120, 140, 160, 180]);
    const ten = soDo < 90 ? 'Góc nhọn' : soDo === 90 ? 'Góc vuông' : soDo < 180 ? 'Góc tù' : 'Góc bẹt';
    return {
      cauHoi: `Góc ${soDo}° trong hình là góc gì?`,
      hinh: { loai: 'goc', soDo },
      ...chon(r, ten, ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt']),
      giaiThich: 'Góc nhọn bé hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và bé hơn 180°, góc bẹt bằng 180°.'
    };
  },
  vuongGocSongSong(r) {
    const [c1, c2, dung] = r.lay([['AB', 'DC', 'Song song'], ['AD', 'BC', 'Song song'], ['AB', 'AD', 'Vuông góc'], ['BC', 'DC', 'Vuông góc'], ['AB', 'BC', 'Vuông góc'], ['AD', 'DC', 'Vuông góc']]);
    return {
      cauHoi: `Hình chữ nhật ABCD (đọc tên đỉnh theo vòng): hai cạnh ${c1} và ${c2} thế nào với nhau?`,
      ...chon(r, dung, ['Song song', 'Vuông góc']),
      giaiThich: 'Trong hình chữ nhật, hai cạnh đối diện song song, hai cạnh kề nhau vuông góc.'
    };
  },
  doiKhoiLuong(r) {
    const [lon, nho, he] = r.lay([['yến', 'kg', 10], ['tạ', 'kg', 100], ['tấn', 'kg', 1000], ['tấn', 'tạ', 10], ['tạ', 'yến', 10]]);
    const n = r.so(2, 30);
    return { cauHoi: `${n} ${lon} = … ${nho}`, ...nhap(n * he), giaiThich: `1 ${lon} = ${he} ${nho}, nên ${n} ${lon} = ${so(n * he)} ${nho}.` };
  },
  doiDienTich(r) {
    const [lon, nho] = r.lay([['dm²', 'cm²'], ['m²', 'dm²'], ['cm²', 'mm²']]), n = r.so(2, 50);
    return { cauHoi: `${n} ${lon} = … ${nho}`, ...nhap(n * 100), giaiThich: `Hai đơn vị diện tích liền nhau hơn kém nhau 100 lần: ${so(n * 100)} ${nho}.` };
  },
  theKi(r) {
    const nam = r.so(1, 20) * 100 + r.so(1, 99), tk = Math.floor(nam / 100) + 1;
    return { cauHoi: `Năm ${nam} thuộc thế kỉ thứ mấy?`, ...nhap(tk), giaiThich: `Thế kỉ thứ ${tk} từ năm ${(tk - 1) * 100 + 1} đến năm ${tk * 100}.` };
  },
  bieuDoCot(r) {
    const ten = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], tb = r.so(20, 60), d = r.so(1, 9), e = r.so(1, 9);
    const gia = r.tron([tb - d, tb + d, tb - e, tb + e]);
    return {
      cauHoi: 'Biểu đồ số quyển sách thư viện cho mượn. Trung bình mỗi ngày cho mượn bao nhiêu quyển?',
      hinh: { loai: 'cot', ten, gia },
      ...nhap(tb),
      giaiThich: `(${gia.join(' + ')}) : 4 = ${tb} (quyển).`
    };
  },
  rutGon(r) {
    const [a, b] = phanSo(r), k = r.so(2, 9);
    return {
      cauHoi: `Rút gọn phân số ${a * k}/${b * k} được phân số tối giản nào?`,
      ...chonPS(r, [a, b], [[a + 1, b], [a, b + 1], [b, a], [a + 1, b + 1]]),
      giaiThich: `Chia cả tử và mẫu cho ${k}: được ${a}/${b}.`
    };
  },
  soSanhPhanSo(r) {
    const [a, b] = phanSo(r), [c, d] = r() < 0.2 ? [a, b] : phanSo(r), k = r.so(2, 3);
    const x = [c * k, d * k];
    const dau = a * x[1] > x[0] * b ? '>' : a * x[1] < x[0] * b ? '<' : '=';
    return {
      cauHoi: `Điền dấu >, < hoặc =: ${a}/${b} … ${x[0]}/${x[1]}`,
      ...chon(r, dau, ['>', '<', '=']),
      giaiThich: `Quy đồng mẫu số rồi so tử số: ${a * x[1]}/${b * x[1]} ${dau} ${x[0] * b}/${x[1] * b}.`
    };
  },
  congTruPhanSo(r) {
    let [a, b] = phanSo(r), [c, d] = phanSo(r);
    const cong = r() < 0.5;
    if (!cong && a * d < c * b) [a, b, c, d] = [c, d, a, b];
    if (!cong && a * d === c * b) return hamSinh.congTruPhanSo(r);
    const tu = cong ? a * d + c * b : a * d - c * b, kq = gon(tu, b * d);
    return {
      cauHoi: `${a}/${b} ${cong ? '+' : '−'} ${c}/${d} = ?`,
      ...chonPS(r, kq, [gon(a + c, b + d), [kq[0] + 1, kq[1]], [kq[0], kq[1] + 1], [kq[1], kq[0]]]),
      giaiThich: `Quy đồng mẫu số ${b * d}, rồi ${cong ? 'cộng' : 'trừ'} tử số: ${tu}/${b * d} = ${kq[0]}/${kq[1]}.`
    };
  },
  nhanChiaPhanSo(r) {
    const [a, b] = phanSo(r), [c, d] = phanSo(r), nhan = r() < 0.5;
    const [tu, mau] = nhan ? [a * c, b * d] : [a * d, b * c], kq = gon(tu, mau);
    return {
      cauHoi: `${a}/${b} ${nhan ? '×' : ':'} ${c}/${d} = ?`,
      ...chonPS(r, kq, [gon(...(nhan ? [a * d, b * c] : [a * c, b * d])), [kq[1], kq[0]], [kq[0] + 1, kq[1]], [kq[0], kq[1] + 1]]),
      giaiThich: nhan ? `Nhân tử với tử, mẫu với mẫu: ${tu}/${mau} = ${kq[0]}/${kq[1]}.` : `Chia là nhân với phân số đảo ngược ${d}/${c}: được ${kq[0]}/${kq[1]}.`
    };
  },
  phanSoCuaSo(r) {
    const [a, b] = phanSo(r), k = r.so(3, 20), ten = r.lay(TEN);
    return {
      cauHoi: `${ten} có ${b * k} viên bi, trong đó ${a}/${b} số bi là bi xanh. Hỏi có bao nhiêu viên bi xanh?`,
      ...nhap(a * k),
      giaiThich: `${b * k} × ${a}/${b} = ${a * k} (viên).`
    };
  },
  binhHanhThoi(r) {
    const [de, dung, giai] = r.lay([
      ['Hình nào có bốn cạnh bằng nhau và các cạnh đối song song?', 'Hình thoi', 'Hình thoi có bốn cạnh bằng nhau.'],
      ['Hình nào có hai cặp cạnh đối song song và bằng nhau, hai cạnh kề không bằng nhau, không có góc vuông?', 'Hình bình hành', 'Hình bình hành có các cạnh đối song song và bằng nhau.'],
      ['Hình nào có ba cạnh?', 'Hình tam giác', 'Tam giác có ba cạnh, ba đỉnh.']
    ]);
    return { cauHoi: de, ...chon(r, dung, ['Hình thoi', 'Hình bình hành', 'Hình tam giác', 'Hình tròn']), giaiThich: giai };
  }
};
