// Hàm sinh đề Toán lớp 3.
import { chon, nhap } from './index.js';
import { TEN, so, chonSo } from './chung.js';

const VAT = ['quyển vở', 'viên bi', 'bông hoa', 'cái bánh', 'quả cam', 'nhãn vở'];

export const hamSinh = {
  bangNhan(r) {
    const a = r.so(3, 9), b = r.so(2, 10);
    return { cauHoi: `${a} × ${b} = ?`, ...nhap(a * b), giaiThich: `Bảng nhân ${a}: ${a} × ${b} = ${a * b}.` };
  },
  bangChia(r) {
    const a = r.so(3, 9), b = r.so(2, 10);
    return { cauHoi: `${a * b} : ${a} = ?`, ...nhap(b), giaiThich: `Vì ${a} × ${b} = ${a * b} nên ${a * b} : ${a} = ${b}.` };
  },
  chiaDu(r) {
    const chia = r.so(3, 9), thuong = r.so(2, 9), du = r.so(1, chia - 1), bi = chia * thuong + du;
    return { cauHoi: `${bi} : ${chia} có số dư là bao nhiêu?`, ...nhap(du), giaiThich: `${bi} = ${chia} × ${thuong} + ${du}. Số dư luôn bé hơn số chia.` };
  },
  nhanMotChuSo(r) {
    const b = r.so(2, 9), a = r.so(12, Math.floor(999 / b));
    return { cauHoi: `${a} × ${b} = ?`, ...nhap(a * b), giaiThich: `Đặt tính, nhân lần lượt từ hàng đơn vị: ${a} × ${b} = ${a * b}.` };
  },
  chiaMotChuSo(r) {
    const b = r.so(2, 9), q = r.so(12, Math.floor(999 / b));
    return { cauHoi: `${b * q} : ${b} = ?`, ...nhap(q), giaiThich: `Chia từ hàng cao nhất. Thử lại: ${q} × ${b} = ${b * q}.` };
  },
  timThanhPhan(r) {
    const a = r.so(3, 9), x = r.so(3, 12), k = r.so(0, 3);
    const b = r.so(10, 90), y = r.so(10, 90);
    const [de, kq, giai] = [
      [`? × ${a} = ${x * a}`, x, `Lấy tích chia cho thừa số đã biết: ${x * a} : ${a} = ${x}.`],
      [`? : ${a} = ${x}`, x * a, `Lấy thương nhân số chia: ${x} × ${a} = ${x * a}.`],
      [`? + ${b} = ${y + b}`, y, `Lấy tổng trừ số hạng đã biết: ${y + b} − ${b} = ${y}.`],
      [`? − ${b} = ${y}`, y + b, `Lấy hiệu cộng số trừ: ${y} + ${b} = ${y + b}.`]
    ][k];
    return { cauHoi: `Tìm số thích hợp: ${de}`, ...nhap(kq), giaiThich: giai };
  },
  bieuThuc(r) {
    const a = r.so(10, 90), b = r.so(2, 9), c = r.so(2, 9), k = r.so(0, 2);
    const [de, kq, giai] = [
      [`${a} + ${b} × ${c}`, a + b * c, 'Nhân trước, cộng sau.'],
      [`${a + b * c} − ${b} × ${c}`, a, 'Nhân trước, trừ sau.'],
      [`(${a} + ${b}) × ${c}`, (a + b) * c, 'Tính trong ngoặc trước.']
    ][k];
    return { cauHoi: `Tính: ${de} = ?`, ...nhap(kq), giaiThich: `${giai} Kết quả là ${kq}.` };
  },
  gapGiam(r) {
    const k = r.so(2, 9), n = r.so(3, 12), gap = r() < 0.5;
    const a = gap ? n : n * k, kq = gap ? n * k : n;
    return {
      cauHoi: `${gap ? 'Gấp lên' : 'Giảm đi'} ${k} lần là ${gap ? 'nhân' : 'chia'} ${k}. ${a} ${gap ? '×' : ':'} ${k} = ?`,
      ...nhap(kq),
      giaiThich: `${gap ? 'Gấp lên' : 'Giảm đi'} một số lần thì ${gap ? 'nhân' : 'chia'}: ${a} ${gap ? '×' : ':'} ${k} = ${kq}.`
    };
  },
  motPhan(r) {
    const n = r.so(2, 9), q = r.so(2, 9), vat = r.lay(VAT);
    return { cauHoi: `Tìm 1/${n} của ${n * q} ${vat}. ${n * q} : ${n} = ?`, ...nhap(q), giaiThich: `Chia thành ${n} phần bằng nhau, lấy 1 phần: ${n * q} : ${n} = ${q}.` };
  },
  hinhPhanSo(r) {
    const mau = r.so(2, 8);
    return {
      cauHoi: 'Đã tô màu một phần mấy hình?',
      hinh: { loai: 'phanSo', tu: 1, mau },
      ...chon(r, `1/${mau}`, [`1/${mau + 1}`, `1/${mau === 2 ? 4 : mau - 1}`, `1/${mau + 2}`]),
      giaiThich: `Hình chia thành ${mau} phần bằng nhau, tô 1 phần, viết là 1/${mau}.`
    };
  },
  doiDoLuong(r) {
    const [lon, nho, he] = r.lay([['cm', 'mm', 10], ['m', 'cm', 100], ['kg', 'g', 1000], ['l', 'ml', 1000], ['km', 'm', 1000], ['giờ', 'phút', 60]]);
    const n = r.so(1, 9);
    return { cauHoi: `${n} ${lon} = … ${nho}`, ...nhap(n * he), giaiThich: `1 ${lon} = ${he} ${nho}, nên ${n} ${lon} = ${so(n * he)} ${nho}.` };
  },
  gocVuong(r) {
    const soDo = r.lay([90, 90, 45, 60, 120, 140]);
    return {
      cauHoi: 'Góc trong hình là góc vuông hay góc không vuông?',
      hinh: { loai: 'goc', soDo },
      ...chon(r, soDo === 90 ? 'Góc vuông' : 'Góc không vuông', ['Góc vuông', 'Góc không vuông']),
      giaiThich: 'Đặt góc vuông của êke vào: khít cả hai cạnh thì là góc vuông.'
    };
  },
  giaiHaiBuoc(r) {
    const ten = r.lay(TEN), vat = r.lay(VAT), moi = r.so(3, 9), hop = r.so(3, 9), bot = r.so(2, moi * hop - 2);
    return {
      cauHoi: `${ten} có ${hop} hộp, mỗi hộp ${moi} ${vat}. ${ten} cho bạn ${bot} ${vat}. Hỏi còn lại bao nhiêu ${vat}?`,
      ...nhap(moi * hop - bot),
      giaiThich: `Bước 1: ${moi} × ${hop} = ${moi * hop}. Bước 2: ${moi * hop} − ${bot} = ${moi * hop - bot}.`
    };
  },
  cauTaoSo(r) {
    const c = [r.so(1, 9), r.so(1, 9), r.so(0, 9), r.so(1, 9), r.so(1, 9)];
    const n = Number(c.join(''));
    const phan = c.map((x, i) => x * 10 ** (4 - i)).filter(Boolean);
    return { cauHoi: `Viết số: ${phan.map(so).join(' + ')} = ?`, ...nhap(n), giaiThich: `Ghép các hàng chục nghìn, nghìn, trăm, chục, đơn vị được ${so(n)}.` };
  },
  soSanhLon(r) {
    const ds = r.khacNhau(4, 10000, 99999), lon = r() < 0.5, kq = lon ? Math.max(...ds) : Math.min(...ds);
    return {
      cauHoi: `Số ${lon ? 'lớn' : 'bé'} nhất trong các số ${ds.map(so).join('; ')} là:`,
      ...chon(r, so(kq), ds.map(so)),
      giaiThich: `So từ hàng cao nhất trước. Số ${lon ? 'lớn' : 'bé'} nhất là ${so(kq)}.`
    };
  },
  lamTron(r) {
    const [ten, he] = r.lay([['chục', 10], ['trăm', 100], ['nghìn', 1000]]);
    const n = r.so(1000, 9999), kq = Math.round(n / he) * he;
    return {
      cauHoi: `Làm tròn số ${n} đến hàng ${ten} được số nào?`,
      ...chonSo(r, kq, [Math.floor(n / he) * he, Math.ceil(n / he) * he, kq + he, kq - he]),
      giaiThich: `Xét chữ số ngay sau hàng ${ten}: từ 5 trở lên thì làm tròn lên, ngược lại làm tròn xuống. Được ${so(kq)}.`
    };
  },
  congTruLon(r) {
    const a = r.so(20000, 90000), cong = r() < 0.5, b = cong ? r.so(1000, 99999 - a) : r.so(1000, a - 1);
    const kq = cong ? a + b : a - b;
    return { cauHoi: `${so(a)} ${cong ? '+' : '−'} ${so(b)} = ?`, ...nhap(kq), giaiThich: `Đặt tính thẳng hàng, tính từ phải sang trái: được ${so(kq)}.` };
  },
  chuVi(r) {
    const vuong = r() < 0.4, a = r.so(5, 30), b = vuong ? a : r.so(2, a - 1);
    const kq = 2 * (a + b);
    return {
      cauHoi: vuong ? `Hình vuông cạnh ${a} cm có chu vi bao nhiêu xăng-ti-mét?` : `Hình chữ nhật dài ${a} cm, rộng ${b} cm có chu vi bao nhiêu xăng-ti-mét?`,
      ...nhap(kq),
      giaiThich: vuong ? `Chu vi hình vuông = cạnh × 4 = ${a} × 4 = ${kq} (cm).` : `Chu vi hình chữ nhật = (dài + rộng) × 2 = (${a} + ${b}) × 2 = ${kq} (cm).`
    };
  },
  dienTich(r) {
    const vuong = r() < 0.4, a = r.so(4, 9), b = vuong ? a : r.so(2, a - 1);
    return {
      cauHoi: vuong ? `Hình vuông cạnh ${a} cm có diện tích bao nhiêu xăng-ti-mét vuông?` : `Hình chữ nhật dài ${a} cm, rộng ${b} cm có diện tích bao nhiêu xăng-ti-mét vuông?`,
      ...nhap(a * b),
      giaiThich: vuong ? `Diện tích hình vuông = cạnh × cạnh = ${a} × ${a} = ${a * b} (cm²).` : `Diện tích hình chữ nhật = dài × rộng = ${a} × ${b} = ${a * b} (cm²).`
    };
  },
  xemGio(r) {
    const gio = r.so(1, 12), phut = r.so(1, 11) * 5;
    const ghi = (g, p) => `${g} giờ ${p} phút`;
    return {
      cauHoi: 'Đồng hồ chỉ mấy giờ?',
      hinh: { loai: 'dongHo', gio, phut },
      ...chon(r, ghi(gio, phut), [ghi(gio % 12 + 1, phut), ghi(gio, (phut + 5) % 60), ghi(gio, (phut + 30) % 60)]),
      giaiThich: `Kim dài chỉ số ${phut / 5} là ${phut} phút; kim ngắn đã qua số ${gio}.`
    };
  },
  muaHang(r) {
    const gia = r.so(3, 9) * 1000, n = r.so(2, 5), dua = 50000, vat = r.lay(['quyển vở', 'cái bút', 'gói bánh']);
    const thoi = dua - gia * n;
    return {
      cauHoi: `Mỗi ${vat} giá ${so(gia)} đồng. Mua ${n} ${vat}, đưa tờ ${so(dua)} đồng thì được trả lại bao nhiêu đồng?`,
      ...nhap(thoi),
      giaiThich: `Tiền mua: ${so(gia)} × ${n} = ${so(gia * n)}. Trả lại: ${so(dua)} − ${so(gia * n)} = ${so(thoi)} (đồng).`
    };
  },
  bangSoLieu(r) {
    const ten = ['Lớp 3A', 'Lớp 3B', 'Lớp 3C', 'Lớp 3D'], gia = r.khacNhau(4, 12, 40), k = r.so(0, 2);
    const hinh = { loai: 'cot', ten, gia };
    const dau = 'Biểu đồ số cây mỗi lớp trồng được. ';
    if (k === 0) {
      const i = r.so(0, 3);
      return { cauHoi: `${dau}${ten[i]} trồng được bao nhiêu cây?`, hinh, ...nhap(gia[i]), giaiThich: `Cột ${ten[i]} ghi ${gia[i]}.` };
    }
    if (k === 1) {
      const t = ten[gia.indexOf(Math.max(...gia))];
      return { cauHoi: `${dau}Lớp nào trồng được nhiều cây nhất?`, hinh, ...chon(r, t, ten), giaiThich: `Cột của ${t} cao nhất.` };
    }
    const tong = gia.reduce((a, b) => a + b, 0);
    return { cauHoi: `${dau}Cả bốn lớp trồng được bao nhiêu cây?`, hinh, ...nhap(tong), giaiThich: `${gia.join(' + ')} = ${tong} (cây).` };
  },
  dongXu(r) {
    const k = r.lay([['Tung một đồng xu. Khả năng đồng xu hiện mặt sấp hoặc mặt ngửa là thế nào?', 'Chắc chắn', 'Đồng xu chỉ có hai mặt sấp và ngửa.'],
      ['Tung một đồng xu. Khả năng đồng xu hiện mặt ngửa là thế nào?', 'Có thể', 'Có thể ra ngửa, cũng có thể ra sấp.'],
      ['Gieo một con xúc xắc 6 mặt. Khả năng xuất hiện mặt 7 chấm là thế nào?', 'Không thể', 'Xúc xắc chỉ có từ 1 đến 6 chấm.'],
      ['Gieo một con xúc xắc 6 mặt. Khả năng xuất hiện mặt 6 chấm là thế nào?', 'Có thể', '6 là một trong sáu mặt, có thể ra hoặc không.']]);
    return { cauHoi: k[0], ...chon(r, k[1], ['Chắc chắn', 'Có thể', 'Không thể']), giaiThich: k[2] };
  }
};
